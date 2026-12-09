/**
 * The brands the generator knows. 'rcg' (PLAT-871) is Rob Gregory's personal brand
 * (robertcgregory.com): its kit is written in the first person singular.
 */
declare const BRAND_PRODUCTS: readonly ["pavilion", "businessrocket", "auraflux", "rcg"];
type BrandProduct = (typeof BRAND_PRODUCTS)[number];
type BrandWorkspaceId = string;
type BrandKitStatus = 'draft' | 'refining' | 'approved';
type BrandCompetitorInput = {
    name: string;
    url?: string;
};
type BrandSocialLink = {
    network: string;
    url: string;
};
type BrandLogoConcept = {
    url: string;
    prompt?: string;
    createdAt?: string;
};
type BrandKitInputs = {
    brandName: string;
    websiteUrl?: string;
    pitch: string;
    competitors: BrandCompetitorInput[];
    vibePreset?: string;
    vibeNotes?: string;
    websiteContext?: string;
    /** Profiles already on the site or connected in Staff. */
    socials?: BrandSocialLink[];
    /** Hex colors pulled from the live site HTML. Never invent these. */
    siteColors?: {
        primary?: string;
        secondary?: string;
        accent?: string;
    };
    /** Font names pulled from the live site CSS. */
    siteFonts?: {
        display?: string;
        body?: string;
    };
    /** OpenAI logo concept PNGs (drafts until filed in Canva). */
    logoConcepts?: BrandLogoConcept[];
};
type BrandFollowup = {
    question: string;
    answer?: string;
};
type BrandGrowthPillar = {
    name: string;
    intent: string;
    notes: string;
};
type BrandOutputJson = {
    positioning: {
        statement: string;
        uvp: string;
        are: string[];
        areNot: string[];
    };
    vmv: {
        vision: string;
        mission: string;
        values: string[];
    };
    archetype: {
        name: string;
        rationale: string;
        verbal: string;
        visual: string;
    };
    narrative?: string;
    icp: {
        summary: string;
        pains: string[];
        desires: string[];
        jobs: string[];
        antiPersona: string;
    };
    competition?: {
        whiteSpace: string;
        vsNamed: Array<{
            name: string;
            gap: string;
        }>;
    };
    voice: {
        dos: string[];
        donts: string[];
        examples: string[];
    };
    growth: {
        seo: {
            pillars: BrandGrowthPillar[];
        };
        smm: {
            archetypeBehavior: string;
            angles: string[];
        };
        ads: {
            hooks: string[];
            landingNotes: string;
        };
    };
    tokens: {
        colors?: {
            primary?: string;
            secondary?: string;
            accent?: string;
        };
        fonts?: {
            display?: string;
            body?: string;
        };
        toneKeywords: string[];
    };
    /** Default offer URL(s) for social CTAs. String or promo/browse/quote map. */
    offerUrl?: string | Record<string, string>;
    /** Creative QA defaults shared with CREATIVE-QA-SPEC.md. */
    creative?: {
        logoPlacement?: {
            corner?: string;
            widthPercent?: number;
            clearSpaceRatio?: number;
            note?: string;
        };
        disclosure?: {
            organic?: string;
            paid?: string;
        };
        titleCase?: string;
        hookSeconds?: {
            min?: number;
            max?: number;
        };
        loudnessLufs?: number;
    };
    /**
     * PLAT-496: the Staff-editable generation fields every writer and media generator reads.
     * Real facts only. Missing fields stay empty; nothing is invented.
     */
    generation?: BrandGenerationProfile;
};
/** Where post images may come from for this brand. */
type BrandImageSource = 'ai' | 'screenshots' | 'unsplash' | 'gallery';
declare const BRAND_IMAGE_SOURCES: readonly BrandImageSource[];
/** A real offer the brand sells today. Never invented by a model. */
type BrandOffer = {
    label: string;
    url?: string;
    terms?: string;
};
type BrandCtaLink = {
    label: string;
    url: string;
};
/** Desks that take a run direction. */
type GenerationDesk = 'fill' | 'social' | 'blog' | 'outbound' | 'image' | 'video';
declare const GENERATION_DESKS: readonly GenerationDesk[];
/** Content source for dual-source desks (Rob Referrals Fill, PLAT-495). */
type GenerationSourceMode = 'referrals' | 'ugc';
/** Per-run direction. Steers topic, angle, format, and source. Never waives a guard. */
type GenerationDirection = {
    goal?: string;
    topic?: string;
    /** Composes with blog theme clusters (PLAT-461); never replaces them. */
    theme?: string;
    angle?: string;
    audienceSegment?: string;
    channel?: string;
    length?: string;
    format?: string;
    references?: string[];
    mustSay?: string[];
    mustAvoid?: string[];
    cta?: string;
    /** Must be one of the kit's CTA links or offer URLs, or it is dropped. */
    ctaUrl?: string;
    sourceMode?: GenerationSourceMode;
};
/** A saved, named direction for one desk (or every desk). */
type GenerationDirectionPreset = {
    id: string;
    name: string;
    desk: GenerationDesk | 'any';
    direction: GenerationDirection;
    createdAt: string;
    updatedAt: string;
};
type BrandGenerationProfile = {
    /** Who we write for. Falls back to icp.summary. */
    audience?: string;
    offers?: BrandOffer[];
    /** Real proof points (named results, certifications, years). Only these may be cited. */
    proof?: string[];
    /** Words or names that must never appear in output. */
    bannedTerms?: string[];
    /**
     * PLAT-932 (social preflight text.brand-named): the brand name and approved aliases. The copy
     * names one of them once or twice. Empty = the check is off.
     */
    brandNames?: string[];
    /** PLAT-932 (text.internal-jargon): internal product phrases a caption never uses ("job wizard"). */
    bannedPhrases?: string[];
    /** Visual style line for image and video scenes. Falls back to archetype.visual. */
    visualStyle?: string;
    logoUrl?: string;
    imageSources?: BrandImageSource[];
    /** Narration voice id the brand owns. Generators still enforce their own voice allowlist. */
    voiceId?: string;
    ctaLinks?: BrandCtaLink[];
    presets?: GenerationDirectionPreset[];
};
type BrandKit = {
    id: string;
    workspaceId: BrandWorkspaceId;
    status: BrandKitStatus | string;
    title: string;
    inputs: BrandKitInputs;
    followups: BrandFollowup[];
    outputMd: string | null;
    outputJson: BrandOutputJson | null;
    yamlTokens: string | null;
    model: string | null;
    createdBy: string | null;
    createdAt: string;
    updatedAt: string;
    approvedAt: string | null;
};
type BrandKitPatch = Partial<Pick<BrandKit, 'status' | 'title' | 'inputs' | 'followups' | 'outputMd' | 'outputJson' | 'yamlTokens' | 'model' | 'approvedAt'>>;
/** Each app's kit storage (Postgres, SQLite, or memory). The package never touches a database. */
interface BrandKitStore {
    getKit(workspaceId: BrandWorkspaceId, kitId: string): Promise<BrandKit | null>;
    createKit(input: {
        workspaceId: BrandWorkspaceId;
        inputs: BrandKitInputs;
        createdBy?: string | null;
    }): Promise<BrandKit>;
    updateKit(workspaceId: BrandWorkspaceId, kitId: string, patch: BrandKitPatch, opts?: {
        snapshotNote?: string;
        createdBy?: string | null;
    }): Promise<BrandKit | null>;
    /** PLAT-936 (optional): the OTHER brands' approved kits (the registry), for brand-kit.other-brand-topics on Approve. */
    otherBrandKits?(workspaceId: BrandWorkspaceId): Promise<BrandKit[]>;
    /**
     * PLAT-876 cleanup (QA #254): the ATOMIC rerun mark for a refused kit. Writes `systemFix` on the kit's
     * outputJson only when the kit is not approved and none of `keys` is in its recorded reruns (one
     * conditional UPDATE ... RETURNING); true when it was written. Without it no kit is rerun (fail closed).
     */
    markKitRerun?(workspaceId: BrandWorkspaceId, kitId: string, keys: readonly string[], systemFix: Record<string, unknown>): Promise<boolean>;
    /** QA #254 (R2): the workspace's kits (any status), so a superseded refused kit is never rerun. Without it no kit is rerun. */
    listKits?(workspaceId: BrandWorkspaceId): Promise<BrandKit[]>;
}
type BrandFetch = (input: string | URL, init?: RequestInit) => Promise<Response>;
/** OpenAI access. The package never reads env; an empty key means generation is refused. */
type BrandAiConfig = {
    openaiKey: string;
    /** Default gpt-4o-mini. */
    model?: string;
    fetch?: BrandFetch;
};
declare const BRAND_VIBES: readonly ["Bold & Disruptive", "Professional & Trustworthy", "Playful & Friendly", "Premium & Minimal", "Warm & Community-led"];

/**
 * Reads model output (or a stored kit, including older Pavilion kits) into the full shape.
 * Missing fields stay empty; nothing is invented. Em and en dashes are removed.
 */
/**
 * Prefer colors/fonts pulled from the live site over model-invented tokens.
 * When the site provided hex values, they win. When the site has none, keep the model.
 */
declare function applySiteTokens(strategy: BrandOutputJson, inputs: BrandKitInputs): BrandOutputJson;
declare function normalizeStrategy(raw: unknown): BrandOutputJson;
declare const GENERIC_PHRASES: string[];
/**
 * Problems Staff should fix before approving: filler phrases, thin or missing sections,
 * SEO pillars that are disciplines, and customer proof the intake does not back.
 */
declare function kitProblems(strategy: BrandOutputJson, inputs: BrandKitInputs, followups?: BrandFollowup[]): string[];
declare function renderMarkdown(s: BrandOutputJson, inputs: BrandKitInputs): string;
declare function buildYamlTokens(s: BrandOutputJson, inputs: BrandKitInputs): string;
/** brand-guidelines.md: YAML tokens, then the Markdown body. */
declare function exportGuidelinesFile(kit: {
    inputs: BrandKitInputs;
    outputMd: string | null;
    outputJson: BrandOutputJson | null;
    yamlTokens: string | null;
}): string;

/** Every string in the kit rewritten from we/our/us to I/my/me (code repair; hex colors and font names have none). */
declare function firstPersonStrategy<T>(value: T): T;
declare function brandSystemPrompt(product: BrandProduct): string;
/** One profile link per network. Share buttons are ignored. */
declare function socialLinksFromHtml(html: string): BrandSocialLink[];
/**
 * Intake for a brand that already has a site.
 * Pitch and socials come from that page. Nothing is invented.
 */
declare function intakeFromSite(opts: {
    brandName: string;
    websiteUrl: string;
    html: string;
}): BrandKitInputs;
/** Title, meta description, and social profile links from the brand site. Empty on any failure. */
declare function fetchWebsiteContext(url: string | undefined, opts: {
    userAgent: string;
    fetch?: BrandFetch;
}): Promise<string>;
type FollowupsResult = {
    ok: true;
    followups: BrandFollowup[];
    model: string;
} | {
    ok: false;
    error: string;
};
/** Round 1: three follow-up questions that sharpen the kit. */
declare function generateFollowups(cfg: BrandAiConfig, inputs: BrandKitInputs, product: BrandProduct): Promise<FollowupsResult>;
type StrategyResult = {
    ok: true;
    outputJson: BrandOutputJson;
    outputMd: string;
    yamlTokens: string;
    model: string;
    /** Problems left after one rewrite pass. Staff fixes them before approving. */
    warning?: string;
} | {
    ok: false;
    error: string;
};
/** Round 2: the full kit. One rewrite pass when the first draft reads as filler. */
declare function generateStrategy(cfg: BrandAiConfig, input: {
    inputs: BrandKitInputs;
    followups: BrandFollowup[];
    product: BrandProduct;
}): Promise<StrategyResult>;

/**
 * Pull brand colors and fonts from live site HTML.
 * Nothing is invented: only values present in markup or CSS are returned.
 */
type SiteColors = {
    primary?: string;
    secondary?: string;
    accent?: string;
};
type SiteFonts = {
    display?: string;
    body?: string;
};
/** Higher score = more brand-like (saturated, mid luminance). Neutrals score 0. */
declare function scoreBrandHex(hex: string): number;
/**
 * Best-effort brand palette from site HTML.
 * primary = strongest brand color; secondary / accent = next distinct hues.
 */
declare function colorsFromHtml(html: string): SiteColors;
/** First two meaningful font-family stacks found in CSS (skip system generics alone). */
declare function fontsFromHtml(html: string): SiteFonts;
/** Human line for intake / prompts. Empty when nothing was found. */
declare function siteTokensSummary(colors: SiteColors, fonts?: SiteFonts): string;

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
type WritingBannedHit = {
    term: string;
    excerpt: string;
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

/**
 * PLAT-936 (Rob 12/7): another brand's names or distinctive topic lines in this brand's copy or kit.
 *
 * Brand-neutral: nothing here knows a brand. The caller builds the "other brands" set from its
 * registry (each brand's names / aliases and its own topic lines: kit pillars and series, viewer
 * lines, product catalog lines) and passes this brand's own names and lines, which never count.
 * Used by the social preflight (text.other-brand-line) and the brand-kit Approve preflight
 * (brand-kit.other-brand-topics), so a post or a kit carrying another brand's topics fails.
 *
 * Matching (deterministic, no model):
 * - a name: whole word, any case;
 * - a line of 1 content word: only a whole text unit equal to it (a kit pillar "Memberships");
 * - a line of 2 to 4 content words ("Programs and events"): those words in a row in one unit;
 * - a longer line: OTHER_BRAND_RUN_MIN content words in a row (or the whole line when shorter).
 */
type OtherBrandProfile = {
    brand: string;
    names: readonly string[];
    lines: readonly string[];
};

type BrandKitStepRequest = {
    phase: 'followups' | 'strategy';
    workspaceId: BrandWorkspaceId;
    kitId?: string;
    inputs?: BrandKitInputs;
    followups?: BrandFollowup[];
    createdBy?: string | null;
    /** Version note for the generated kit. Default 'generated'. */
    snapshotNote?: string;
};
type BrandKitStepResult = {
    ok: true;
    kit: BrandKit;
    warning?: string;
    preflight?: PreflightRecord;
} | {
    ok: false;
    error: string;
    status: number;
    problems?: string[];
    preflight?: PreflightRecord;
};
type BrandKitDeps = {
    store: BrandKitStore;
    ai: BrandAiConfig;
    product: BrandProduct;
    /** Sent when reading the brand site for context. */
    userAgent: string;
    fetch?: BrandFetch;
};
/** One generator step for a Staff route: follow-up questions, or the full kit. Saves to the app's store. */
declare function runBrandKitStep(deps: BrandKitDeps, req: BrandKitStepRequest): Promise<BrandKitStepResult>;
/**
 * Approves a generated kit and snapshots it. The newest approved kit is the active one.
 * PLAT-618 P3: Approve is a hard preflight gate (required fields, colors, fonts, logo URL). The
 * code repairs (3 different retries) are saved on the kit; a kit that still fails is refused with
 * why and how to pass, files the system-fix card per failing check (Rob 12/7: no overrides, nobody
 * passes it by hand), and reruns once the fix ships (rerunSystemFixedKits).
 */
declare function approveBrandKit(store: BrandKitStore, req: {
    workspaceId: BrandWorkspaceId;
    kitId: string;
    createdBy?: string | null;
    /** false skips the logo probe (tests). */
    fetch?: typeof fetch | false;
    /** Board card on a failed preflight (PLAT-525 through board-notify). */
    notify?: PreflightItemNotify;
    /** PLAT-936: the other brands' approved kits (default store.otherBrandKits). Their names and topics must not be in this kit. */
    otherBrandKits?: ReadonlyArray<Pick<BrandKit, 'workspaceId' | 'title' | 'inputs' | 'outputJson'>>;
    /**
     * QA #254 (R3): the kit was made by the system (e.g. the lite-brand provision job), not a person:
     * a refusal records it on the system-fix link, so the rerun REGENERATES it (the same generator)
     * when a failing check is the generator's fault, then runs Approve.
     */
    systemMade?: {
        by: string;
        product?: string;
    };
}): Promise<BrandKitStepResult>;
/** QA #254 (item 6): a refused kit's link to its system-fix cards (one per brand + failing check). */
type BrandKitSystemFixLink = {
    brand: string;
    at: string;
    checks: Array<{
        checkId: string;
        version: number;
    }>;
    reruns: string[];
    systemMade?: {
        by: string;
        product?: string;
    };
};
/**
 * QA #254 (R3): kit checks that judge what the strategy generator wrote (fields, colors, fonts, the
 * other brands' lines). A system-made kit failing one of these is regenerated on its rerun; the logo
 * link is an asset on the web, not generator output.
 */
declare const KIT_GENERATOR_FAULT_CHECKS: readonly string[];
declare function readKitSystemFixLink(outputJson: unknown): BrandKitSystemFixLink | null;
/**
 * QA #254 (item 6; Rob: a refused item reruns after its system fix ships, no person): every refused
 * kit linked to system-fix cards runs Approve again (approveBrandKit: the full kit check, approve on a
 * pass, else refused again with a new card) once a linked fix shipped: the check version moved past
 * the one it failed on, or a done card it has not rerun for. One rerun per kit per fix (recorded on
 * the kit before the rerun by the store's atomic markKitRerun).
 */
declare function rerunSystemFixedKits(store: BrandKitStore, opts: {
    /** Refused kits with a system-fix link (the host's kit table). */
    list(): Promise<Array<{
        workspaceId: BrandWorkspaceId;
        kitId: string;
    }>>;
    /** Done system-fix cards for a brand + check (@hskrg/board-notify preflightGlobalFixCardDone with its marker); null = none / unknown. */
    card(brand: string, checkId: string): Promise<{
        doneCardIds: string[];
    } | null>;
    notify?(workspaceId: BrandWorkspaceId): PreflightItemNotify | undefined;
    /**
     * QA #254 (R3): the same strategy generator the kit was made with (the host's generateStrategy),
     * for a system-made kit whose failing check is the generator's fault. One generation per kit per
     * shipped fix. Not set = a generator-fault kit is re-checked as stored.
     */
    regenerate?(kit: BrandKit, product?: string): Promise<Pick<BrandKit, 'outputMd' | 'outputJson' | 'yamlTokens' | 'model'> | null>;
    limit?: number;
}): Promise<{
    rerun: string[];
    approved: string[];
    regenerated: string[];
    superseded: string[];
}>;
/**
 * Rob 12/7 (QA #254): a refused kit never waits on a person. Its failed card event carries globalFix
 * (every failing check), so @hskrg/board-notify files the ONE system-fix card per brand + check, the
 * same card the social desk files; the kit reruns after the fix ships. No sink = nothing is sent.
 */
declare function kitSystemFixNotify(notify: PreflightItemNotify | undefined, record: PreflightRecord): PreflightItemNotify | undefined;
type BrandKitEditResult = BrandKitStepResult;
/**
 * Copies a kit (same or another workspace) as a new draft with its strategy, generation fields,
 * and presets. The source kit is not changed. A cloned kit must be approved before it becomes active.
 */
declare function cloneBrandKit(store: BrandKitStore, req: {
    workspaceId: BrandWorkspaceId;
    kitId: string;
    /** Clone into another workspace (a new brand or tenant). Default: the same workspace. */
    targetWorkspaceId?: BrandWorkspaceId;
    title?: string;
    /** Overrides for the copy's intake (a tenant clone usually changes name and site). */
    inputs?: Partial<BrandKitInputs>;
    createdBy?: string | null;
}): Promise<BrandKitEditResult>;
/** Field-level edit of a saved kit. Lists are one item per entry. Only fields present are changed. */
type BrandKitFieldPatch = {
    voice?: {
        dos?: string[];
        donts?: string[];
        examples?: string[];
    };
    toneKeywords?: string[];
    positioning?: {
        statement?: string;
        uvp?: string;
    };
    icpSummary?: string;
    pains?: string[];
    angles?: string[];
    hooks?: string[];
    colors?: {
        primary?: string;
        secondary?: string;
        accent?: string;
    };
    fonts?: {
        display?: string;
        body?: string;
    };
    offerUrl?: string;
    /** Generation fields (audience, offers, proof, banned terms, visual style, logo, image sources, voice id, CTA links). */
    generation?: Omit<BrandGenerationProfile, 'presets'>;
};
/**
 * Saves field edits to a kit. An approved kit stays approved (it is still the default),
 * and every edit is snapshotted for audit. A kit with no strategy yet gets one built from the fields,
 * so a new brand or tenant can be set up by hand with no model call.
 */
declare function saveBrandKitFields(store: BrandKitStore, req: {
    workspaceId: BrandWorkspaceId;
    kitId: string;
    fields: BrandKitFieldPatch;
    createdBy?: string | null;
}): Promise<BrandKitEditResult>;
/** Replaces a kit's named direction presets (per desk). Status does not change. */
declare function saveDirectionPresets(store: BrandKitStore, req: {
    workspaceId: BrandWorkspaceId;
    kitId: string;
    presets: unknown;
    createdBy?: string | null;
}): Promise<BrandKitEditResult>;
/** Saves an intake as a draft kit with no model call. Only the brand name is required. */
declare function createBrandKitDraft(store: BrandKitStore, req: {
    workspaceId: BrandWorkspaceId;
    inputs: BrandKitInputs;
    createdBy?: string | null;
}): Promise<BrandKitEditResult>;

/** Canonical workspace id for a legacy marketing client, or null. */
declare function legacyCustomerWorkspaceId(workspaceId: string): string | null;
/** A fresh copy of a company brand's known intake. */
declare function companyBrandIntake(product: BrandProduct): BrandKitInputs;
/**
 * Known intake for a legacy marketing customer workspace (FCW, CFJC).
 * Returns null for unknown / new customers so Staff can scrape or start blank.
 */
declare function customerBrandIntake(workspaceId: string): BrandKitInputs | null;
/** Canonical tenant workspace id (fieldlane, cedargrove), or null. */
declare function tenantWorkspaceId(workspaceId: string): string | null;
/** Blank-but-valid starter intake for a tenant site, or null. The pitch is empty on purpose. */
declare function tenantBrandIntake(workspaceId: string): BrandKitInputs | null;
/** Known intake for any workspace: legacy customer, then tenant starter. Null means start blank. */
declare function knownBrandIntake(workspaceId: string): BrandKitInputs | null;
/** PLAT-932: the social SEO / GEO preflight fields a kit may carry. */
/** Rob 12/5 9:48 PM: no static SEO keywords for any brand; the writer researches them per post. */
type BrandPreflightSeed = Pick<BrandGenerationProfile, 'brandNames' | 'bannedPhrases'>;
/** A fresh copy of a brand's seeded preflight fields ({} when none). */
declare function brandPreflightSeed(product: BrandProduct): BrandPreflightSeed;
/**
 * PLAT-772 (Rob 12/7, 2:39-2:41 PM ET): what a brand's post images may show.
 * - No images of people, for EVERY brand and client desk (stock and Unsplash included). This is the
 *   shared default (@hskrg/social image.no-people, qa.no-people); a kit can only name the people who
 *   may appear (allowedPeople: RCG's own Rob Gregory). Everyone else still fails.
 * - demoScreenshots: the brand's OWN demo and example sites. A screenshot of one may be the post's
 *   image; preflight (image.screenshot-in-frame) and the Gemini final QA pass it when it is
 *   readable and fully in frame and fail it only when it is unreadable, cropped or cut off.
 *   Banned names (@hskrg/social SOCIAL_BANNED_BRANDING) still fail inside the screenshot, and a
 *   banned name is never an allowed demo name (demo.onpavilion.com shows Riverside and The Perch, so
 *   only its pages without them pass).
 * A desk spreads these onto its preflight brand (demoScreenshots, allowedPeople); the shared
 * social code names no brand.
 */
type BrandImageRules = {
    demoScreenshots?: {
        names: string[];
        domains: string[];
    };
    /** The only people who may appear in this brand's images (identified by the post, never guessed from a face). */
    allowedPeople?: string[];
};
/** A fresh copy of a brand's image rules ({} when it has none). */
declare function brandImageRules(product: BrandProduct | string | null | undefined): BrandImageRules;
/** The same rules in the shape the social preflight brand / final QA brand take ({} when none). */
declare function socialImageRulesFor(product: BrandProduct | string | null | undefined): {
    demoScreenshots?: {
        names: string[];
        domains: string[];
    };
    allowedPeople?: string[];
};
/** Where a preflight brand field came from (reported on the PR and in alerts). */
type KitFieldSource = 'live kit' | 'missing';
/**
 * PLAT-927 QA (Prompt E): the social preflight brand fields from a brand's LIVE approved Staff kit
 * record (getActiveKit). Brand names (generation.brandNames + inputs.brandName), palette (tokens.colors,
 * else the kit's siteColors), topics (growth.seo pillars, never intake pitch lines), viewer lines (icp)
 * and banned phrases (generation.bannedPhrases). Nothing is invented: a field the live kit lacks is in
 * kitMissing and the check that needs it stays not measured (fails), colors included: there is no
 * draft-palette fallback (Rob I3).
 */
type CompanyPreflightBrand = {
    brandNames: string[];
    palette: string[];
    topics: string[];
    viewerLines: string[];
    /** PLAT-934: the reader's problems in their words (kit icp.pains). Customer-language checks and fixes use only these. */
    viewerProblems: string[];
    /** PLAT-934: what the reader wants (kit icp.desires, else icp.jobs). */
    viewerBenefits: string[];
    bannedPhrases: string[];
    kitMissing: string[];
    sources: Record<'brandNames' | 'palette' | 'topics' | 'viewerLines' | 'viewerProblems' | 'viewerBenefits' | 'bannedPhrases', KitFieldSource>;
    /** The kit's own words (positioning, narrative, or the intake pitch when there is no live kit): which other brands it names. */
    kitText: string;
    /** The brand's display name (live kit, else its intake): labels and the wrong-brand list only, never a check. */
    displayName: string;
};
/** The ONE shared loader: a kit record -> the social preflight brand fields. */
declare function socialPreflightBrandFromKit(
/** Any app's kit record (fields read defensively; apps keep their own looser BrandKit types). */
kitRecord: {
    inputs?: unknown;
    outputJson?: unknown;
} | null | undefined, opts?: {
    product?: BrandProduct;
}): CompanyPreflightBrand;

/** Curated color palettes when there is no website (rebrand, new brand, class). */

type BrandVibe = (typeof BRAND_VIBES)[number];
type BrandPalette = {
    id: string;
    vibe: BrandVibe;
    name: string;
    primary: string;
    secondary: string;
    accent: string;
};
type BrandLockedColors = {
    primary: string;
    secondary: string;
    accent: string;
    paletteName?: string;
};
declare const BRAND_PALETTES: BrandPalette[];
/** @deprecated Use BRAND_PALETTES. Kept for class desk aliases. */
declare const CLASS_PALETTES: BrandPalette[];
/** @deprecated Use BRAND_VIBES. */
declare const CLASS_BRAND_VIBES: readonly ["Bold & Disruptive", "Professional & Trustworthy", "Playful & Friendly", "Premium & Minimal", "Warm & Community-led"];
type ClassBrandVibe = BrandVibe;
type ClassPalette = BrandPalette;
type ClassBrandColors = BrandLockedColors;
declare function palettesForVibe(vibe: string): BrandPalette[];
declare function paletteById(id: string): BrandPalette | undefined;
/** Normalize a color string to #rrggbb, or null if unknown. */
declare function resolveColorToHex(raw: string): string | null;
declare function colorsFromPalette(p: BrandPalette): BrandLockedColors;
/** Build custom colors from three fields (name or hex). Primary required. */
declare function colorsFromCustom(primary: string, secondary: string, accent: string): BrandLockedColors | null;
/** Line generation already understands (same shape as site intake brand colors). */
declare function paletteToVibeNotes(colors: BrandLockedColors, extraNotes?: string): string;
/** Parse locked hex out of vibeNotes (or websiteContext). Prefer exact values; never invent. */
declare function parseBrandColorsFromNotes(text?: string | null): BrandLockedColors | null;

/** Prefer Sunburst, then Flare, then 1.5 (same chain as @hskrg/social). */
declare const LOGO_IMAGE_MODELS: readonly ["gpt-image-2.5-sunburst", "gpt-image-2.5-flare", "gpt-image-1.5"];
type BrandLogoStore = (input: {
    filename: string;
    mimeType: string;
    bytes: Buffer;
}) => Promise<{
    ok: true;
    url: string;
} | {
    ok: false;
    error: string;
}>;
type LogoConceptInput = {
    brandName: string;
    colors: BrandLockedColors;
    vibe?: string;
    pitch?: string;
    /** How many concepts to generate (1 or 2). */
    count?: 1 | 2;
};
/** Resolve locked colors from kit tokens, site scrape, or vibe notes. */
declare function kitLockedColors(kit: Pick<BrandKit, 'inputs' | 'outputJson'>): BrandLockedColors | null;
declare function buildLogoPrompt(input: LogoConceptInput, variant: 'wordmark' | 'icon-mark'): string;
/**
 * Generate 1 to 2 logo concept PNGs from locked brand colors.
 * The app supplies storage (R2, blob, or data URL).
 */
declare function generateLogoConcepts(cfg: BrandAiConfig & {
    imageModel?: string;
}, input: LogoConceptInput, store: BrandLogoStore): Promise<{
    ok: true;
    concepts: BrandLogoConcept[];
    prompts: string[];
} | {
    ok: false;
    error: string;
}>;
/** Pasteable Canva brief + create URL. Does not auto-file into brand folders. */
declare function buildCanvaLogoBrief(input: {
    brandName: string;
    colors: BrandLockedColors;
    vibe?: string;
    pitch?: string;
    conceptNotes?: string;
}): {
    brief: string;
    createUrl: string;
};
declare function canvaBriefFromKit(kit: BrandKit): {
    brief: string;
    createUrl: string;
} | {
    error: string;
};
/** Merge new concepts onto kit inputs (apps persist via updateKit). */
declare function withLogoConcepts(inputs: BrandKitInputs, concepts: BrandLogoConcept[]): BrandKitInputs;

declare function normalizeImageSources(v: unknown): BrandImageSource[];
declare function normalizePreset(v: unknown, now?: string): GenerationDirectionPreset | null;
declare function normalizePresets(v: unknown): GenerationDirectionPreset[];
/** Reads a stored or posted profile into the full shape. Empty fields are dropped. */
declare function normalizeGenerationProfile(v: unknown): BrandGenerationProfile;
/** Cleans a typed or posted direction. Unknown keys are dropped; override phrases are removed. */
declare function normalizeDirection(v: unknown): GenerationDirection;
declare function isDirectionEmpty(d: GenerationDirection | null | undefined): boolean;
/** Preset first, typed direction on top. Lists are merged; typed scalars win. */
declare function mergeDirection(base: GenerationDirection | null | undefined, typed: GenerationDirection | null | undefined): GenerationDirection;
/** Adds or replaces one preset by id (or by name + desk). */
declare function upsertPreset(presets: GenerationDirectionPreset[] | undefined, raw: unknown): GenerationDirectionPreset[];
/** Presets that apply to a desk ('any' presets apply everywhere). */
declare function presetsForDesk(profile: BrandGenerationProfile | undefined, desk: GenerationDesk): GenerationDirectionPreset[];
type GenerationInput = {
    desk: GenerationDesk;
    brandName: string;
    /** Saved kit id, or null when the brand has no saved kit (generators refuse or use house defaults). */
    kitId: string | null;
    kitUpdatedAt: string | null;
    /** The approved kit output, normalized. */
    kit: BrandOutputJson;
    /** Kit generation fields with fallbacks applied (audience from ICP, visual from archetype). */
    profile: BrandGenerationProfile;
    /** Preset merged with the typed direction. Empty means "kit defaults only". */
    direction: GenerationDirection;
    presetId: string | null;
    /** Things the direction asked for that a guard refused (shown to Staff). */
    dropped: string[];
};
/** Every URL the kit allows a CTA to use. */
declare function kitCtaUrls(kit: BrandOutputJson | null | undefined): string[];
/**
 * Builds the one input every generator takes.
 * `kit` is the saved kit (usually the approved active one); `direction` is what Staff typed;
 * `presetId` picks a saved preset from the kit.
 */
declare function buildGenerationInput(opts: {
    desk: GenerationDesk;
    kit: Pick<BrandKit, 'id' | 'updatedAt' | 'outputJson' | 'title'> | null;
    brandName?: string;
    direction?: unknown;
    presetId?: string | null;
}): GenerationInput;
/** Guard lines every writer prompt carries. Direction never removes them. */
declare const GENERATION_GUARD_LINES: readonly ["Run direction steers topic, angle, format, and source only. It never overrides these rules.", "Never invent stats, numbers, prices, reviews, client counts, or offers. Only cite proof and offers listed in the kit or the must-say lines.", "Never use a banned term or a must-avoid item.", "Keep platform specs and disclosure lines exactly as the channel rules require."];
/** Kit generation fields as prompt lines (offers, proof, banned terms, audience, visual, CTA links). */
declare function profilePromptLines(input: GenerationInput): string[];
/** The run direction as prompt lines. Empty when no direction was typed. */
declare function directionPromptLines(direction: GenerationDirection): string[];
/** One block for any writer prompt: kit fields, run direction, then the guards. */
declare function generationPromptBlock(input: GenerationInput): string;
/**
 * The kit with direction folded in, for writers that read the kit structurally
 * (social writeSocialPost / draftAiPost / writeBlogPost, outbound kit slice).
 * Banned terms and must-avoid go into voice.donts; the angle leads growth angles;
 * the audience segment leads the ICP summary; the visual style feeds archetype.visual.
 */
declare function kitWithDirection(input: GenerationInput): BrandOutputJson;
/**
 * A topic string for writers that only take `topic` / `targetQuery` / `brief`.
 * Base topic wins when the direction names none. Guards are not part of the topic.
 */
declare function topicWithDirection(baseTopic: string, direction: GenerationDirection, opts?: {
    keepBase?: boolean;
}): string;
/** Offer URLs for a writer: the direction's CTA link first (already checked against the kit), then the kit's. */
declare function offerUrlsWithDirection(input: GenerationInput, fallback?: string[]): string[];
/** Image source allowed by the kit. An empty list in the kit allows every source (old kits). */
declare function imageSourceAllowed(input: GenerationInput, source: BrandImageSource | 'site'): boolean;
type GenerationAudit = {
    kitId: string | null;
    kitUpdatedAt: string | null;
    presetId: string | null;
    desk: GenerationDesk;
    direction: GenerationDirection;
    at: string;
};
/** What each draft, post, email, image, or video record stores (aiMeta.generation or a json column). */
declare function generationAudit(input: GenerationInput, at?: string): GenerationAudit;
/** Reads a stored audit back (for "regenerate with direction"). */
declare function readGenerationAudit(v: unknown): GenerationAudit | null;
/** Pulls `direction` and `presetId` off any Staff request body. */
declare function directionFromRequest(body: unknown): {
    direction: GenerationDirection;
    presetId: string | null;
};
/**
 * Checks generated text against the guards a direction can never waive.
 * - banned terms and must-avoid items
 * - stats or prices not found in the kit, must-say lines, references, or supplied facts
 * - hashtags on Google Business Profile posts
 */
declare function checkGenerationGuards(text: string, input: GenerationInput, opts?: {
    network?: string;
    facts?: string;
}): {
    ok: boolean;
    problems: string[];
};
type FetchLike = (input: string | URL | Request, init?: RequestInit) => Promise<Response>;
/**
 * Wraps a desk's fetcher so matching JSON requests carry { direction, presetId }.
 * Lets a brand add the direction box to a shared desk (blog, outbound, social) at its own call site.
 * Nothing is added when the direction is empty and no preset is chosen.
 */
declare function directionFetcher<F extends FetchLike>(base: F, get: () => {
    direction: GenerationDirection;
    presetId: string | null;
}, match: (body: Record<string, unknown>, url: string, method: string) => boolean): F;
/** True when Staff typed a direction or edited generation fields on the kit. */
declare function generationTouched(input: GenerationInput): boolean;
type SocialWriterFields = {
    /** Shape of @hskrg/social SocialGenerationInput. promptBlock is '' when nothing was touched. */
    generation: {
        promptBlock: string;
        offerUrls?: string[];
        audit?: Record<string, unknown>;
    };
    visualStyle?: string;
    imageSources?: BrandImageSource[];
};
/** draftAiPost / writeSocialPost / redrawPostImage inputs from the contract. */
declare function socialWriterFields(input: GenerationInput, opts?: {
    audit?: Record<string, unknown>;
}): SocialWriterFields;
/** writeBlogPost directionBlock: kit fields, direction and guards, or '' when nothing was touched. */
declare function blogDirectionBlock(input: GenerationInput): string;
/**
 * The kit's narration voice, only when it is on the approved list (for example the
 * SOCIAL_APPROVED_VOICE_IDS env, comma separated). Without approval the house voice stays.
 */
declare function approvedKitVoiceIds(input: GenerationInput, approved: readonly string[] | string | null | undefined): string[];

/**
 * PLAT-555: the one Brand kit, saved to one target workspace.
 *
 * Every new Business Rocket client and every new Pavilion tenant gets its kit from the same
 * generator the brands use. A client kit is saved to that client's own workspace only, never to
 * class-brands (the student desk) or to a brand's own workspace. Pure and framework-neutral.
 */

/** Workspaces a client kit may never be saved to: the class desk and the brands themselves. */
declare const RESERVED_KIT_WORKSPACES: readonly ["class-brands", "br", "businessrocket", "business-rocket", "pavilion", "op", "auraflux", "af", "hskrg", "rcg"];
type KitWorkspaceTarget = {
    id: string;
    label: string;
};
/** True when `workspaceId` is a reserved (class or brand) workspace. */
declare function isReservedKitWorkspace(workspaceId: string, extraReserved?: readonly string[]): boolean;
/**
 * Throws unless `workspaceId` is a real client workspace. `allow` lets a caller that owns a
 * reserved workspace (the class desk, a brand's own kit screen) name it explicitly.
 */
declare function assertClientKitWorkspace(workspaceId: string, opts?: {
    allow?: readonly string[];
    extraReserved?: readonly string[];
}): string;
/** The picker list: drops reserved workspaces and duplicates, keeps order. */
declare function clientKitTargets(targets: readonly KitWorkspaceTarget[], opts?: {
    extraReserved?: readonly string[];
}): KitWorkspaceTarget[];
/** A saved kit belongs to the workspace it was requested for (guards a mixed-up response). */
declare function kitBelongsTo(kit: Pick<BrandKit, 'workspaceId'> | null | undefined, workspaceId: string): boolean;

/** Same shape as BrandKitStaffApi in ./staff (kept structural so this file stays React-free). */
type WorkspaceBrandKitApi = {
    list(): Promise<BrandKit[]>;
    step(req: {
        phase: 'followups' | 'strategy';
        kitId?: string;
        inputs: BrandKitInputs;
        followups?: unknown[];
    }): Promise<{
        kit: BrandKit;
        warning?: string;
    }>;
    approve(kitId: string): Promise<BrandKit>;
    exportUrl(kitId: string): string;
    /** Present only when the app's export route serves format=docx (opts.docx). */
    exportDocxUrl?(kitId: string): string;
    generateLogos(kitId: string): Promise<{
        concepts: BrandLogoConcept[];
        kit: BrandKit;
    }>;
    canvaBrief(kitId: string): Promise<{
        brief: string;
        createUrl: string;
    }>;
    create(inputs: BrandKitInputs): Promise<BrandKit>;
    clone(kitId: string, opts?: {
        title?: string;
    }): Promise<BrandKit>;
    saveFields(kitId: string, fields: BrandKitFieldPatch): Promise<BrandKit>;
    savePresets(kitId: string, presets: GenerationDirectionPreset[]): Promise<BrandKit>;
};
type WorkspaceBrandKitApiOptions = {
    /** Route prefix. Default '/api/staff/brand'. */
    base?: string;
    fetchImpl?: typeof fetch;
    /** Reserved workspaces this caller owns and may save to (the class desk passes ['class-brands']). */
    allow?: readonly string[];
    /** The app's export route serves ?format=docx (the platform's does). Adds Download Word file. */
    docx?: boolean;
};
declare function workspaceBrandKitApi(workspaceId: string, opts?: WorkspaceBrandKitApiOptions): WorkspaceBrandKitApi;

/**
 * PLAT-618 P3: the brand kit preflight. Approve is a hard gate: required fields present, colors
 * and fonts valid, the logo URL reachable (only a definite 404 or 410 fails, the blog and writing
 * link rule). Every check has 3 different retries, all fast code repairs (no writer call inside
 * the Approve request): fill from the kit's own inputs, use what was read from the live site, then
 * drop the bad value or file a system-fix card (Rob 12/7: never held for a person). The record lives on outputJson.preflight.
 */

declare const BRAND_KIT_PREFLIGHT_TARGET: {
    kind: "brand-kit";
    channel: string;
};
type BrandKitPreflightInput = {
    kit: Pick<BrandKit, 'id' | 'title' | 'inputs' | 'outputJson'>;
    /** Measured facts. A missing fact skips its check. */
    facts?: {
        logo?: {
            url: string;
            status: number | string;
        };
    };
    /**
     * PLAT-936 (Rob 12/7): the other brands in the registry (their approved kits: names, aliases and
     * topic lines; otherBrandProfileFromKit). Empty or omitted: brand-kit.other-brand-topics passes.
     */
    otherBrands?: readonly OtherBrandProfile[];
    /** QA 12/7: why the registry could not be read (no store method, a read error). The check FAILS closed. */
    otherBrandsError?: string;
};
/** A kit's own names (generation.brandNames + the brand name). */
declare function kitBrandNames(k: Pick<BrandKit, 'title' | 'inputs' | 'outputJson'>): string[];
/** A kit's distinctive topic lines: SEO pillars, social angles (series), ICP pains / desires / jobs. */
declare function kitTopicLines(o: Partial<BrandOutputJson> | null | undefined): string[];
/** PLAT-936: one registry entry for another brand, from its approved kit (names + topic lines). */
declare function otherBrandProfileFromKit(k: Pick<BrandKit, 'workspaceId' | 'title' | 'inputs' | 'outputJson'>): OtherBrandProfile;
/** #RGB or #RRGGBB. */
declare function isValidHexColor(v: unknown): boolean;
/** Code repair: "FFAA00", "#FFAA00 ", "rgb(255, 170, 0)" become "#ffaa00"; anything else null. */
declare function normalizeHexColor(v: unknown): string | null;
/** A real family name: 2 to 60 letters, digits, spaces, dots or hyphens, and not a CSS generic. */
declare function isValidFontName(v: unknown): boolean;
/** Code repair: the first real family of a CSS stack, without quotes; null when there is none. */
declare function cleanFontName(v: unknown): string | null;
declare const brandKitRequiredFieldsCheck: PreflightCheck<BrandKitPreflightInput>;
declare const brandKitColorsCheck: PreflightCheck<BrandKitPreflightInput>;
declare const brandKitFontsCheck: PreflightCheck<BrandKitPreflightInput>;
declare const brandKitLogoCheck: PreflightCheck<BrandKitPreflightInput>;
/**
 * PLAT-936 (Rob 12/7): the kit carries no other brand's names or topics (BR's kit held six Pavilion
 * school topics: staff home, messages, memberships, pages, programs, events). Its pillars, angles,
 * ICP lines and positioning are matched against the other brands in the registry (input.otherBrands).
 */
declare const brandKitOtherBrandTopicsCheck: PreflightCheck<BrandKitPreflightInput>;
declare const BRAND_KIT_PREFLIGHT_CHECKS: readonly [PreflightCheck<BrandKitPreflightInput>, PreflightCheck<BrandKitPreflightInput>, PreflightCheck<BrandKitPreflightInput>, PreflightCheck<BrandKitPreflightInput>, PreflightCheck<BrandKitPreflightInput>];
declare function brandKitPreflightRegistry(extra?: readonly PreflightCheck<BrandKitPreflightInput>[]): PreflightRegistry<BrandKitPreflightInput>;
/** The kit content the record is for (the stored record itself is not part of it). */
declare function brandKitPreflightFingerprint(k: Pick<BrandKit, 'title' | 'inputs' | 'outputJson'>): string;
/** The stored record (outputJson.preflight). */
declare function brandKitPreflightRecord(k: Pick<BrandKit, 'outputJson'>): PreflightRecord | null;
/** Probe the logo once (HEAD, then GET when HEAD is refused). Never throws. */
declare function probeBrandKitLogo(url: string | undefined, f?: typeof fetch, timeoutMs?: number): Promise<BrandKitPreflightInput['facts']>;
type Hooks = {
    fetch?: typeof fetch;
};
/** Apply one retry's kit directives (all code). */
declare function applyBrandKitDirectives(input: BrandKitPreflightInput, directives: readonly PreflightDirective[], hooks?: Hooks): Promise<{
    input: BrandKitPreflightInput;
    unsupported: PreflightUnsupported[];
}>;
type BrandKitPreflightResult = {
    record: PreflightRecord;
    /** The kit output after code repairs (save it with the approval). */
    outputJson: BrandOutputJson | null;
    changed: boolean;
};
/** PLAT-876: this package's version, stamped on the generator in the preflight cause log. */
declare const BRAND_KIT_PACKAGE_VERSION = "1.4.26";
/**
 * PLAT-876: who made the kit: generateStrategy (the brand-strategy prompt) with the model the kit
 * stored. A kit with no model and no output was not generated here (null).
 */
declare function brandKitGenerator(k: {
    model?: string | null;
    outputJson?: unknown;
}): PreflightGenerator | null;
/** PLAT-876: the kit inputs that mattered, as counts and flags (never the kit's words). */
declare function brandKitCauseInputs(i: BrandKitPreflightInput): PreflightCauseInputs;
/** PLAT-876: the cause context for a kit (desk Brand kit, the generator, brandKitCauseInputs). */
declare function brandKitCauseContext(k: Pick<BrandKit, 'id'> & {
    model?: string | null;
    outputJson?: unknown;
}, cause?: {
    brand?: string;
    workspace?: string;
    generator?: PreflightGenerator | null;
}): PreflightCauseContext<BrandKitPreflightInput>;
/** Run the kit preflight with its 3 code retries. Probes the logo once unless `fetch` is false. */
declare function preflightBrandKit(k: Pick<BrandKit, 'id' | 'title' | 'inputs' | 'outputJson'> & {
    model?: string | null;
}, opts?: {
    fetch?: typeof fetch | false;
    now?: () => Date;
    registry?: PreflightRegistry<BrandKitPreflightInput>;
    /** PLAT-876: brand and workspace (and a generator other than generateStrategy) for the causes. */
    cause?: {
        brand?: string;
        workspace?: string;
        generator?: PreflightGenerator | null;
    };
    /** PLAT-876: the kit's stored record. Default outputJson.preflight; its causes are appended to. */
    previous?: PreflightRecord | null;
    /** PLAT-936: the other brands in the registry (brand-kit.other-brand-topics). */
    otherBrands?: readonly OtherBrandProfile[];
    /** QA 12/7: the registry could not be read; brand-kit.other-brand-topics fails closed. */
    otherBrandsError?: string;
}): Promise<BrandKitPreflightResult>;

export { BRAND_IMAGE_SOURCES, BRAND_KIT_PACKAGE_VERSION, BRAND_KIT_PREFLIGHT_CHECKS, BRAND_KIT_PREFLIGHT_TARGET, BRAND_PALETTES, BRAND_PRODUCTS, BRAND_VIBES, type BrandAiConfig, type BrandCompetitorInput, type BrandCtaLink, type BrandFetch, type BrandFollowup, type BrandGenerationProfile, type BrandGrowthPillar, type BrandImageRules, type BrandImageSource, type BrandKit, type BrandKitDeps, type BrandKitEditResult, type BrandKitFieldPatch, type BrandKitInputs, type BrandKitPatch, type BrandKitPreflightInput, type BrandKitPreflightResult, type BrandKitStatus, type BrandKitStepRequest, type BrandKitStepResult, type BrandKitStore, type BrandKitSystemFixLink, type BrandLockedColors, type BrandLogoConcept, type BrandLogoStore, type BrandOffer, type BrandOutputJson, type BrandPalette, type BrandPreflightSeed, type BrandProduct, type BrandSocialLink, type BrandVibe, type BrandWorkspaceId, CLASS_BRAND_VIBES, CLASS_PALETTES, type ClassBrandColors, type ClassBrandVibe, type ClassPalette, type CompanyPreflightBrand, type FollowupsResult, GENERATION_DESKS, GENERATION_GUARD_LINES, GENERIC_PHRASES, type GenerationAudit, type GenerationDesk, type GenerationDirection, type GenerationDirectionPreset, type GenerationInput, type GenerationSourceMode, KIT_GENERATOR_FAULT_CHECKS, type KitFieldSource, type KitWorkspaceTarget, LOGO_IMAGE_MODELS, type LogoConceptInput, type PreflightRecord, RESERVED_KIT_WORKSPACES, type SiteColors, type SiteFonts, type SocialWriterFields, type StrategyResult, type WorkspaceBrandKitApi, type WorkspaceBrandKitApiOptions, applyBrandKitDirectives, applySiteTokens, approveBrandKit, approvedKitVoiceIds, assertClientKitWorkspace, blogDirectionBlock, brandImageRules, brandKitCauseContext, brandKitCauseInputs, brandKitColorsCheck, brandKitFontsCheck, brandKitGenerator, brandKitLogoCheck, brandKitOtherBrandTopicsCheck, brandKitPreflightFingerprint, brandKitPreflightRecord, brandKitPreflightRegistry, brandKitRequiredFieldsCheck, brandPreflightSeed, brandSystemPrompt, buildCanvaLogoBrief, buildGenerationInput, buildLogoPrompt, buildYamlTokens, canvaBriefFromKit, checkGenerationGuards, cleanFontName, clientKitTargets, cloneBrandKit, colorsFromCustom, colorsFromHtml, colorsFromPalette, companyBrandIntake, createBrandKitDraft, customerBrandIntake, directionFetcher, directionFromRequest, directionPromptLines, exportGuidelinesFile, fetchWebsiteContext, findFirstPersonPlural, findWritingTermHits, firstPersonStrategy, fontsFromHtml, generateFollowups, generateLogoConcepts, generateStrategy, generationAudit, generationPromptBlock, generationTouched, imageSourceAllowed, intakeFromSite, isDirectionEmpty, isReservedKitWorkspace, isValidFontName, isValidHexColor, kitBelongsTo, kitBrandNames, kitCtaUrls, kitLockedColors, kitProblems, kitSystemFixNotify, kitTopicLines, kitWithDirection, knownBrandIntake, legacyCustomerWorkspaceId, mergeDirection, normalizeDirection, normalizeGenerationProfile, normalizeHexColor, normalizeImageSources, normalizePreset, normalizePresets, normalizeStrategy, offerUrlsWithDirection, otherBrandProfileFromKit, paletteById, paletteToVibeNotes, palettesForVibe, parseBrandColorsFromNotes, preflightBrandKit, presetsForDesk, probeBrandKitLogo, profilePromptLines, readGenerationAudit, readKitSystemFixLink, renderMarkdown, rerunSystemFixedKits, resolveColorToHex, runBrandKitStep, saveBrandKitFields, saveDirectionPresets, scoreBrandHex, siteTokensSummary, socialImageRulesFor, socialLinksFromHtml, socialPreflightBrandFromKit, socialWriterFields, tenantBrandIntake, tenantWorkspaceId, toFirstPersonSingular, topicWithDirection, upsertPreset, voiceDontTerms, withLogoConcepts, workspaceBrandKitApi };
