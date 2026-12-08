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
type PreflightRegistry<I> = {
    register(check: PreflightCheck<I>): PreflightRegistry<I>;
    get(id: string): PreflightCheck<I> | undefined;
    all(): PreflightCheck<I>[];
    /** Checks that apply to this kind and channel, in registration order. */
    forTarget(kind: PreflightKind, channel?: string): PreflightCheck<I>[];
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

/**
 * PLAT-862 SEO desk + PLAT-802 (Google's Dec 2026 guide "Optimizing your website for generative AI
 * features on Google Search"): AEO/GEO is just SEO. These checks are registered preflight checks so
 * the SEO desk shows them as the shared checklist and the done-rule test covers them:
 *
 * Pages (one crawled page):
 * - seo.scaled-question-page: one page per AI-engine question (Google's scaled-content example).
 * - seo.thin-page: under 300 words (thin location pages).
 * - seo.proof-present: a real image or video on the page (first-hand proof).
 * - seo.no-unsourced-stats: a number claim (%, "x times", "$") with no source link in the page.
 * Site (one brand or client site):
 * - seo.local-business: LocalBusiness data present with the real name and phone (local businesses).
 * - seo.search-console: Search Console connected and pulled in the last 7 days.
 * - geo.llms-txt, geo.llms-full-txt, geo.md-mirror, geo.ai-bots-allowed, geo.sitemap, geo.home-schema:
 *   the GEO/AEO additions, measured on the public site. Google ignores llms.txt and .md mirrors (kept
 *   for other AI tools); they never count as Google progress.
 *
 * Fix the gaps never edits or deletes a site page: it suggests a consolidation target (the deeper
 * page on the same topic) or what to add, for a person to do on the site.
 * Rules: no Staff crawl or audit on FCW (site 9); never touch CFJC MainWP site 8; no site writes.
 */

type SeoGuidePage = {
    url: string;
    title?: string | null;
    h1?: string | null;
    wordCount?: number | null;
    /** Real pictures and videos on the page (not icons). Null = not measured. */
    mediaCount?: number | null;
    /** The page's visible text, when the crawl kept it (for the number-claim check). */
    text?: string | null;
    /** Outbound source links on the page (another site). Null = not measured. */
    sourceLinks?: number | null;
    noindex?: boolean;
};
declare const SEO_GUIDE_LIMITS: {
    readonly thinWords: 300;
    readonly questionPageWords: 800;
};
/** A page built around one AI-engine question: under /answers or /questions, or a question title. */
declare function isQuestionPage(p: Pick<SeoGuidePage, 'url' | 'title' | 'h1'>): boolean;
/** A location page: /locations/<place>, /areas/<place>, /service-area/<place>, /<city>-<service>. */
declare function isLocationPage(url: string): boolean;
type PageCheck = PreflightCheck<{
    page: SeoGuidePage;
}>;
declare const seoScaledQuestionCheck: PageCheck;
declare const seoThinPageCheck: PageCheck;
declare const seoProofCheck: PageCheck;
declare const seoUnsourcedStatsCheck: PageCheck;
declare const SEO_GUIDE_PAGE_CHECKS: readonly PageCheck[];
/** What a server measured on one public site (measureSeoSite). Null fields = not measured. */
type SeoSiteFacts = {
    origin: string;
    /** Why nothing was measured (FCW: no Staff crawl). */
    skipped?: string;
    llmsTxt?: {
        status: number;
        bytes: number;
    } | null;
    llmsFullTxt?: {
        status: number;
        bytes: number;
    } | null;
    /** A .md mirror of the home page or a key page (/index.md). */
    mdMirror?: {
        url: string;
        status: number;
    } | null;
    robots?: {
        status: number;
        aiSearchBotsBlocked: string[];
        hasSitemap: boolean;
    } | null;
    sitemap?: {
        status: number;
        urls: number;
    } | null;
    /** JSON-LD @types on the home page. */
    homeSchema?: string[] | null;
    /** LocalBusiness on the home page (name and phone as published). */
    localBusiness?: {
        name?: string;
        telephone?: string;
        address?: string;
    } | null;
};
type SeoSiteInput = {
    facts: SeoSiteFacts;
    /** The business is local (has a service area or storefront). */
    local?: boolean;
    /** The real name and phone to match LocalBusiness against. */
    nap?: {
        name?: string;
        telephone?: string;
    } | null;
    searchConsole?: {
        connected: boolean;
        lastPulledAt?: string | null;
    } | null;
    now?: number;
};
type SiteCheck = PreflightCheck<SeoSiteInput>;
declare const seoLocalBusinessCheck: SiteCheck;
declare const seoSearchConsoleCheck: SiteCheck;
declare const geoLlmsTxtCheck: SiteCheck;
declare const geoLlmsFullTxtCheck: SiteCheck;
declare const geoMdMirrorCheck: SiteCheck;
declare const geoSitemapCheck: SiteCheck;
declare const geoAiBotsCheck: SiteCheck;
declare const geoHomeSchemaCheck: SiteCheck;
declare const SEO_GUIDE_SITE_CHECKS: readonly SiteCheck[];
declare function seoGuidePageRegistry(): PreflightRegistry<{
    page: SeoGuidePage;
}>;
declare function seoSiteRegistry(): PreflightRegistry<SeoSiteInput>;
/**
 * The deeper page to merge a thin or one-question page into: the indexed page with the most words
 * that shares the most topic words with it (title, h1, path). Null when nothing fits.
 */
declare function suggestMergeTarget(page: SeoGuidePage, pages: readonly SeoGuidePage[]): {
    url: string;
    title: string;
    why: string;
} | null;
type SeoGuideFix = {
    /** Plain suggestions for a person to do on the site. Nothing is edited or deleted. */
    suggestions: Array<{
        checkId: string;
        text: string;
        mergeInto?: string;
    }>;
    remaining: Array<{
        id: string;
        title: string;
        howToPass: string;
    }>;
};
declare function seoGuidePageFixGaps(page: SeoGuidePage, failing: readonly string[], pages: readonly SeoGuidePage[]): SeoGuideFix;
/** Hosts the desk must never crawl or audit (FCW: Rob, PLAT-802). Matched on the hostname. */
declare const SEO_NO_CRAWL_HOSTS: readonly string[];
/**
 * Measure the GEO/AEO additions on one public site (read-only GETs of /llms.txt, /llms-full.txt,
 * /index.md, /robots.txt, /sitemap.xml and the home page). Refuses the no-crawl hosts (FCW).
 */
declare function measureSeoSite(origin: string, opts?: {
    fetch?: typeof fetch;
    timeoutMs?: number;
}): Promise<SeoSiteFacts>;

/** What a crawl measured on one page (same shape as seo-staff OnPageSignals). */
type SeoPageSignals = {
    title?: string | null;
    titleLength: number;
    metaDescription?: string | null;
    metaDescriptionLength: number;
    canonical?: string | null;
    h1Count: number;
    ogTitle?: string | null;
    twitterCard?: string | null;
};
type SeoPageInput = {
    page: SeoPageSignals;
    isMoneyUrl?: boolean;
};
declare const SEO_PAGE_TARGET: {
    kind: "page";
    channel: string;
};
/** The limits the checks use (and "what this will need" says). */
declare const SEO_PAGE_LIMITS: {
    readonly titleMin: 15;
    readonly titleMax: 60;
    readonly metaMin: 50;
    readonly metaMax: 160;
    readonly moneyTitleMin: 20;
};
type SeoCheck = PreflightCheck<SeoPageInput>;
declare const seoTitleCheck: SeoCheck;
declare const seoMetaCheck: SeoCheck;
declare const seoCanonicalCheck: SeoCheck;
declare const seoH1Check: SeoCheck;
declare const seoOpenGraphCheck: SeoCheck;
declare const seoTwitterCheck: SeoCheck;
declare const seoMoneyTitleCheck: SeoCheck;
declare const SEO_PAGE_CHECKS: readonly SeoCheck[];
/** seo-staff scoreOnPage ids, by check, so the desk score and the checklist are one rule. */
declare const SEO_SCORE_ID: Readonly<Record<string, string>>;
declare function seoPagePreflightRegistry(): PreflightRegistry<SeoPageInput>;
declare function seoPageCatalog(): PreflightCatalogEntry[];
/** Run the checks on one crawled page: the result per check (pass, fail, or skipped). */
declare function seoPageResults(input: SeoPageInput): Promise<Record<string, PreflightCheckResult>>;
/** The checklist rows for one crawled page. */
declare function seoPageChecklist(input: SeoPageInput): Promise<PreflightChecklistRow[]>;
/** "What a page needs": every on-page check in plain words. */
declare function seoPageRequirements(): PreflightRequirement[];
type SeoPageFix = {
    /** Suggested values to paste on the site (never written by the desk). */
    suggestions: Array<{
        field: 'title' | 'meta';
        value: string;
    }>;
    fixed: string[];
    applied: string[];
    remaining: Array<{
        id: string;
        title: string;
        howToPass: string;
    }>;
};
/**
 * Fix the gaps on a crawled page: only the red checks. The code steps that can run without the
 * site (a title or meta description that is too long, cut at a word to the limit) come back as
 * suggestions; everything else stays with how to pass. Never writes to the site.
 */
declare function seoPageFixGaps(input: SeoPageInput, only?: readonly string[]): Promise<SeoPageFix>;

/** The guide's page checks for one crawled page (one-question page, thin, proof, number claims). */
declare function seoGuidePageChecklist(page: SeoGuidePage): Promise<PreflightChecklistRow[]>;
/** The site checklist: LocalBusiness, Search Console and the GEO/AEO additions (llms.txt, mirrors, bots, sitemap, schema). */
declare function seoSiteChecklist(input: SeoSiteInput): Promise<PreflightChecklistRow[]>;
/** "What a site needs" for Google's AI features (and the GEO/AEO extras), in plain words. */
declare function seoSiteRequirements(): PreflightRequirement[];

export { SEO_GUIDE_LIMITS, SEO_GUIDE_PAGE_CHECKS, SEO_GUIDE_SITE_CHECKS, SEO_NO_CRAWL_HOSTS, SEO_PAGE_CHECKS, SEO_PAGE_LIMITS, SEO_PAGE_TARGET, SEO_SCORE_ID, type SeoGuideFix, type SeoGuidePage, type SeoPageFix, type SeoPageInput, type SeoPageSignals, type SeoSiteFacts, type SeoSiteInput, geoAiBotsCheck, geoHomeSchemaCheck, geoLlmsFullTxtCheck, geoLlmsTxtCheck, geoMdMirrorCheck, geoSitemapCheck, isLocationPage, isQuestionPage, measureSeoSite, seoCanonicalCheck, seoGuidePageChecklist, seoGuidePageFixGaps, seoGuidePageRegistry, seoH1Check, seoLocalBusinessCheck, seoMetaCheck, seoMoneyTitleCheck, seoOpenGraphCheck, seoPageCatalog, seoPageChecklist, seoPageFixGaps, seoPagePreflightRegistry, seoPageRequirements, seoPageResults, seoProofCheck, seoScaledQuestionCheck, seoSearchConsoleCheck, seoSiteChecklist, seoSiteRegistry, seoSiteRequirements, seoThinPageCheck, seoTitleCheck, seoTwitterCheck, seoUnsourcedStatsCheck, suggestMergeTarget };
