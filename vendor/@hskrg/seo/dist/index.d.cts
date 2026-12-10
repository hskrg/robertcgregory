import { SeoCannibalizationPage, SeoCannibalizationSeverity, SeoCannibalizationHit, SeoKeywordCluster, SeoKeywordIntent, SeoSerpFeatureFlags, SeoGeoScore, SiteAuditSeverity, SeoFixTicket, SiteAuditOverview, SeoContentBrief, SeoInternalLinkSuggestion, SeoBacklinkAlert, SeoClientReport, SeoTaskRoi } from '@hskrg/contracts';

/** Three connection states for every SEO source. No raw provider errors. */
type SeoLinkState = 'connected' | 'needs_reconnect' | 'not_connected';
type SeoLinkAction = 'connect' | 'reconnect' | 'none';
type SeoLinkId = 'gsc' | 'ga4' | 'gbp' | 'google_ads' | 'meta_ads';
type SeoLinkView = {
    id: SeoLinkId;
    label: string;
    state: SeoLinkState;
    account: string | null;
    property: string | null;
    lastPulled: string | null;
    reason: string | null;
    /** Pill text when the channel is not an OAuth connect (Buffer, Off, Not managed, Ads off, Blocked). */
    pill?: string;
    /** None hides Connect and Reconnect. */
    action?: SeoLinkAction;
};
declare function seoLinkState(input: {
    hasToken?: boolean;
    status?: string | null;
    lastError?: string | null;
    hasPulledData?: boolean;
    saved?: boolean;
    propertyMapped?: boolean;
    propertyAccessible?: boolean;
    propertyLabel?: string | null;
}): {
    state: SeoLinkState;
    reason: string | null;
};
/** Never surface parent-brand / manager wording on any desk. */
declare function publicAccountLabel(label: string | null | undefined, opts?: {
    clientDesk?: boolean;
    property?: string | null;
}): string | null;
/**
 * PLAT-892: a card never says Connected while its pull is failing or stale.
 *  - failing: the last health check recorded a failed check or refresh for that source;
 *  - stale: the last good pull is older than the source's stale days (Search Console 4, GA4 2), with a
 *    day of slack for the morning pull itself.
 * The reason shows the last good pull and the last error, in plain words.
 */
declare const SEO_PULL_STALE_DAYS: {
    readonly gsc: 4;
    readonly ga4: 2;
};
declare function seoPullProblem(input: {
    source: 'gsc' | 'ga4';
    lastPulled: string | null;
    healthSkipped?: unknown;
    now?: Date;
}): {
    reason: string;
    kind: 'failing' | 'stale';
} | null;
declare function linksFromWorkspace(json: unknown, opts?: {
    workspaceId?: string;
    now?: Date;
}): SeoLinkView[];
declare function checkSeoTableMap(expected: {
    table: string;
    columns: string[];
}, found: string[]): string[];

/**
 * Google Search Console. Fetch only: each app passes the access token; the package never reads env.
 * Full `webmasters` (not readonly) so Staff can resubmit sitemaps. Existing connects need one Switch Google account.
 */
declare const GSC_SCOPES: readonly ["https://www.googleapis.com/auth/webmasters", "openid", "email"];
type SeoFetch = (input: string | URL, init?: RequestInit) => Promise<Response>;
type GscQueryRow = {
    query: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
};
type GscSnapshot = {
    siteUrl: string;
    days: number;
    importedAt: string;
    totals: {
        clicks: number;
        impressions: number;
        queries: number;
    };
    rows: GscQueryRow[];
};
/** Properties this Google account can read. Unverified ones are left out. */
declare function listGscSites(accessToken: string, opts?: {
    fetch?: SeoFetch;
}): Promise<string[]>;
/** Top queries for one property over the last `days` days (default 28), most clicks first. */
declare function fetchGscQueries(opts: {
    accessToken: string;
    siteUrl: string;
    days?: number;
    rowLimit?: number;
    now?: Date;
    fetch?: SeoFetch;
}): Promise<GscQueryRow[]>;
type GscQueryPageApiRow = {
    query: string;
    page: string;
    clicks: number;
    impressions: number;
    position: number;
};
/**
 * Query by page rows for one property over the last `days` days (default 28), most impressions first.
 * Feeds `detectCannibalization`. Search Console caps a response at 25,000 rows; the default is 1,000.
 */
declare function fetchGscQueryPages(opts: {
    accessToken: string;
    siteUrl: string;
    days?: number;
    rowLimit?: number;
    now?: Date;
    fetch?: SeoFetch;
}): Promise<GscQueryPageApiRow[]>;
/**
 * PLAT-620: Search Console keeps 16 months of Search Analytics data. The refresh queue reads all of it.
 * One request returns at most 25,000 rows, so the history pull pages with `startRow`.
 */
declare const GSC_HISTORY_MONTHS = 16;
/** Search Console's per-request row cap. */
declare const GSC_MAX_ROWS_PER_REQUEST = 25000;
/** Start and end dates for the last `months` calendar months (UTC), ending at `now`. */
declare function gscMonthsWindow(months?: number, now?: Date): {
    startDate: string;
    endDate: string;
};
type GscQueryPageHistoryRow = {
    query: string;
    page: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
};
/**
 * Query by page rows over the last 16 months (default), paged so a large site stays within the API cap.
 * Stops at `maxRows` (default 100,000) or when a page comes back short. Most impressions first.
 */
declare function fetchGscQueryPageHistory(opts: {
    accessToken: string;
    siteUrl: string;
    months?: number;
    /** Rows per request, at most 25,000 (the API cap). */
    pageSize?: number;
    maxRows?: number;
    now?: Date;
    fetch?: SeoFetch;
}): Promise<{
    startDate: string;
    endDate: string;
    months: number;
    pages: number;
    truncated: boolean;
    rows: GscQueryPageHistoryRow[];
}>;
/** First day with Search Console impressions in the last 16 months, or null when there are none. */
declare function fetchGscFirstSeenDate(opts: {
    accessToken: string;
    siteUrl: string;
    now?: Date;
    fetch?: SeoFetch;
}): Promise<string | null>;
type GscPageRow = {
    page: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
};
/** Top pages for one property over the last `days` days (default 28), most clicks first. */
declare function fetchGscPages(opts: {
    accessToken: string;
    siteUrl: string;
    days?: number;
    rowLimit?: number;
    now?: Date;
    fetch?: SeoFetch;
}): Promise<GscPageRow[]>;
declare function gscSnapshot(siteUrl: string, rows: GscQueryRow[], days?: number, now?: Date): GscSnapshot;
/** Exact GSC property candidates for a domain (never a substring match). */
declare function gscPropertyCandidates(domain: string): string[];
/** True when siteUrl is exactly one of the domain's GSC property candidates (case-insensitive). */
declare function gscPropertyMatchesDomain(siteUrl: string, domain: string): boolean;
/** The property for a brand domain: the domain property first, then its https URL properties. */
declare function pickGscProperty(sites: string[], domain: string): string | null;
/** The signed-in Google account, for "Connected as". Needs the openid email scopes. */
declare function fetchGoogleEmail(accessToken: string, opts?: {
    fetch?: SeoFetch;
}): Promise<string | null>;

/**
 * Hide spam / adult / junk Search Console queries from Staff dashboards and reports.
 * Brand defaults plus per-workspace exclusions.
 */
/** Default phrases filtered on every workspace unless Staff clears them. */
declare const DEFAULT_GSC_QUERY_EXCLUSIONS: string[];
declare function normalizeQueryExclusions(extra?: string[] | null): string[];
declare function queryMatchesExclusion(query: string, exclusions: string[]): boolean;
declare function filterGscQueryRows<T extends {
    query: string;
}>(rows: T[] | null | undefined, extraExclusions?: string[] | null): T[];
/** Recount totals after filtering query rows. */
declare function totalsFromQueryRows(rows: {
    clicks?: number;
    impressions?: number;
}[]): {
    clicks: number;
    impressions: number;
    queries: number;
};

/**
 * PLAT-624: AI assistant referrals as their own traffic channel. Pure, client-safe (no Node APIs).
 *
 * GA4's default channel grouping files chatgpt.com, perplexity.ai and similar under Referral (or,
 * for some, Organic Search). Every HSKRG surface regroups them with this one list:
 *   - the GA4 pull (fetchGa4Snapshot) relabels those sessions "AI assistants";
 *   - brand slices send them to Staff analytics through ga4DigestTraffic;
 *   - lead / demo forms ask "what did you ask the AI?" when aiAssistantFromVisit matches.
 * Add an assistant here only. Hosts match exactly or as a parent domain (www.perplexity.ai).
 */
type AiAssistantId = 'chatgpt' | 'perplexity' | 'gemini' | 'copilot' | 'claude' | 'deepseek' | 'meta_ai' | 'grok' | 'mistral';
type AiAssistantSource = {
    id: AiAssistantId;
    label: string;
    hosts: readonly string[];
};
/** The one list of AI assistant referrers (GA4 sessionSource values, referrer hosts, utm_source). */
declare const AI_ASSISTANT_SOURCES: readonly AiAssistantSource[];
/** Channel label used wherever GA4 channel groups are shown. */
declare const AI_ASSISTANTS_CHANNEL = "AI assistants";
/** "https://www.Perplexity.ai/search?q=x" or "chatgpt.com / referral" -> "perplexity.ai" / "chatgpt.com". */
declare function sourceHost(source: string | null | undefined): string;
/** The assistant a GA4 sessionSource, referrer URL or utm_source belongs to, else null. */
declare function aiAssistantForSource(source: string | null | undefined): AiAssistantSource | null;
declare function isAiAssistantSource(source: string | null | undefined): boolean;
/** GA4 channel group after the AI regrouping: AI assistant sources become "AI assistants". */
declare function classifyChannel(source: string | null | undefined, defaultChannelGroup: string | null | undefined): string;
/** Stable dimension value for a channel label: "AI assistants" -> "ai-assistants". */
declare function channelKey(channel: string): string;
/**
 * Browser side (lead / demo forms): the assistant a visit came from, by utm_source first (ChatGPT
 * adds utm_source=chatgpt.com), then the referrer. Pass document.referrer and location.href.
 */
declare function aiAssistantFromVisit(opts: {
    referrer?: string | null;
    url?: string | null;
}): AiAssistantSource | null;
/** Optional lead / demo form field shown only when aiAssistantFromVisit matched. */
declare const AI_PROMPT_FIELD: Readonly<{
    name: "aiPrompt";
    label: "What did you ask the AI?";
    placeholder: "Optional: the question you asked";
    maxLength: 500;
}>;
type Ga4Window = {
    sessions: number;
    keyEvents: number;
};
/** The 7-day AI and channel block fetchGa4Snapshot adds (last 7 complete days vs the 7 before). */
type Ga4AiReferrals = {
    week: {
        start: string;
        end: string;
    };
    /** All sessions in the week, and in the week before. */
    site: Ga4Window;
    sitePrevious: Ga4Window;
    /** AI assistant sessions in the week, and in the week before. */
    ai: Ga4Window;
    aiPrevious: Ga4Window;
    /** One row per assistant with sessions in either week, most sessions first. */
    assistants: {
        id: AiAssistantId;
        label: string;
        sessions: number;
        keyEvents: number;
        previousSessions: number;
        previousKeyEvents: number;
    }[];
    /** Week sessions by channel (after the AI regrouping), most sessions first. */
    channels: {
        channel: string;
        sessions: number;
        keyEvents: number;
    }[];
};
/** Same shape as @hskrg/analytics DigestDimensionRow (the digest's `dimensions` field). */
type Ga4DigestDimensionRow = {
    metricId: string;
    dimension: 'channel' | 'platform';
    value: string;
    label: string;
    amount: number;
};
type Ga4DigestTraffic = {
    /** Merge into the digest's traffic block. */
    traffic: {
        siteSessions: number;
        siteKeyEvents: number;
        aiSessions: number;
        aiKeyEvents: number;
    };
    /** Append to the digest's top-level `dimensions` array. */
    dimensions: Ga4DigestDimensionRow[];
};
/** A stored snapshot older than this is not sent to Staff analytics (GA4_STALE_DAYS is 2). */
declare const GA4_DIGEST_MAX_AGE_DAYS = 3;
/**
 * Brand slices: the Staff analytics fields from a stored GA4 snapshot. null when the snapshot is
 * older than PLAT-624 (no aiReferrals block) or was pulled more than GA4_DIGEST_MAX_AGE_DAYS ago:
 * the fields are then left out, never sent as 0 or as an old week.
 * Metrics: seo.sessions / seo.key_events by channel, seo.ai_sessions / seo.ai_key_events by
 * assistant (platform). All are 7-day windows ending yesterday.
 */
declare function ga4DigestTraffic(snapshot: {
    importedAt?: string | null;
    aiReferrals?: Ga4AiReferrals | null;
} | null | undefined, opts?: {
    now?: Date;
    maxAgeDays?: number;
}): Ga4DigestTraffic | null;
/** Week-over-week change in percent, or null when the prior week had nothing. */
declare function weekOverWeekPct(current: number, previous: number): number | null;

/** Google Analytics 4, read-only (Admin API to find the property, Data API for reports). Fetch only. */

declare const GA4_SCOPES: readonly ["https://www.googleapis.com/auth/analytics.readonly"];
type Ga4Property = {
    propertyId: string;
    displayName: string;
    account: string;
    uris: string[];
};
type Ga4Totals = {
    sessions: number;
    users: number;
    keyEvents: number;
    engagementRate: number;
};
type Ga4Snapshot = {
    propertyId: string;
    days: number;
    importedAt: string;
    totals: Ga4Totals;
    previous: Ga4Totals;
    channels: {
        channel: string;
        sessions: number;
        keyEvents: number;
    }[];
    pages: {
        page: string;
        sessions: number;
        keyEvents: number;
    }[];
    daily: {
        date: string;
        sessions: number;
    }[];
    /** PLAT-624: last 7 complete days vs the 7 before, with AI assistants as their own channel. Absent on older stored snapshots. */
    aiReferrals?: Ga4AiReferrals;
};
/** GA4 properties this Google account can read, with each web stream's site URL. */
declare function listGa4Properties(accessToken: string, opts?: {
    fetch?: SeoFetch;
}): Promise<Ga4Property[]>;
/** The property whose web stream is the brand's site; else one named after the domain. Never guess from a single property. */
declare function pickGa4Property(props: Ga4Property[], domain: string): string | null;
/** PLAT-624: the 7-day AI block from the week and prior-week source rows. Pure. */
declare function aiReferralsFromRows(week: {
    start: string;
    end: string;
}, rows: {
    range: string;
    source: string;
    channelGroup: string;
    sessions: number;
    keyEvents: number;
}[]): Ga4AiReferrals;
/** Last `days` complete days vs the `days` before, plus channels, landing pages, and daily sessions. */
declare function fetchGa4Snapshot(opts: {
    accessToken: string;
    propertyId: string;
    days?: number;
    now?: Date;
    fetch?: SeoFetch;
}): Promise<Ga4Snapshot>;

/**
 * Search Console and GA4 health checks that turn into Staff alerts. Search Console's own message
 * inbox is not in Google's API, so these come from the Sitemaps, URL Inspection, and Search Analytics APIs.
 */

type GscSitemap = {
    path: string;
    lastSubmitted?: string;
    lastDownloaded?: string;
    isPending?: boolean;
    errors: number;
    warnings: number;
};
type GscInspection = {
    url: string;
    verdict: string;
    coverageState: string;
    robotsTxtState: string;
    indexingState: string;
    pageFetchState: string;
    lastCrawlTime?: string;
};
type GscDay = {
    date: string;
    clicks: number;
    impressions: number;
};
type SeoAlertSeverity = 'high' | 'medium';
type SeoAlert = {
    /** Stable across runs, so an alert is raised once and cleared when the problem is gone. */
    key: string;
    severity: SeoAlertSeverity;
    source: 'search-console' | 'analytics';
    title: string;
    detail: string;
    fix: string;
    url?: string;
};
/** Sitemaps submitted for a property, with Google's error and warning counts. */
declare function listGscSitemaps(accessToken: string, siteUrl: string, opts?: {
    fetch?: SeoFetch;
}): Promise<GscSitemap[]>;
/**
 * Submit or resubmit a sitemap feed for a property (GSC Sitemaps: submit).
 * Same call as Indexing → Sitemaps → Submit in the Search Console UI. Empty 204 on success.
 */
declare function submitGscSitemap(opts: {
    accessToken: string;
    siteUrl: string;
    /** Full sitemap URL, e.g. https://example.com/sitemap_index.xml */
    feedpath: string;
    fetch?: SeoFetch;
}): Promise<void>;
/** Default feed to submit when GSC has none yet: /sitemap.xml on the property origin or https://domain. */
declare function defaultSitemapFeedpath(siteUrlOrDomain: string): string;
/** Google's index status for one URL of the property. */
declare function inspectGscUrl(opts: {
    accessToken: string;
    siteUrl: string;
    url: string;
    fetch?: SeoFetch;
}): Promise<GscInspection>;
type GscCoverageBucket = {
    coverageState: string;
    count: number;
    urls: string[];
};
/**
 * Pseudo Page Indexing rollup: group URL Inspection results by coverageState.
 * This is the API substitute for the GSC UI Pages reason buckets (sample-based).
 */
declare function rollupCoverageStates(inspections: GscInspection[]): GscCoverageBucket[];
/** True when Google has not treated the URL as indexed (PASS with Submitted and indexed). */
declare function isNotIndexedCoverage(coverageState: string): boolean;
/**
 * One Staff pull: page rankings + Inspection sample rollup (pseudo Pages buckets).
 * Caps inspections to protect the 2,000/day property quota.
 */
declare function fetchGscIndexSample(opts: {
    accessToken: string;
    siteUrl: string;
    urls: string[];
    days?: number;
    pageLimit?: number;
    fetch?: SeoFetch;
    now?: Date;
}): Promise<{
    pages: GscPageRow[];
    coverageBuckets: GscCoverageBucket[];
    inspections: GscInspection[];
}>;
/** Clicks and impressions per day for the last `days` days (Search Console data lags about 3 days). */
declare function fetchGscDaily(opts: {
    accessToken: string;
    siteUrl: string;
    days?: number;
    now?: Date;
    fetch?: SeoFetch;
}): Promise<GscDay[]>;
/** Every problem worth a person's attention, worst first. Pure: callers fetch, store, notify. */
declare function seoAlerts(input: {
    domain: string;
    sitemaps?: GscSitemap[] | null;
    inspections?: GscInspection[] | null;
    gscDaily?: GscDay[] | null;
    ga4?: Ga4Snapshot | null;
    now?: Date;
}): SeoAlert[];
/** Alerts that are new since the last run (by key), so each one is emailed once. */
declare function newSeoAlerts(current: SeoAlert[], previousKeys: string[]): SeoAlert[];
/** The stored result of one health run. */
type SeoHealthState = {
    checkedAt: string;
    alerts: SeoAlert[];
    /** Checks that could not run (missing connection, Google error). Shown, never emailed. */
    skipped: string[];
    ga4: Ga4Snapshot | null;
};
/**
 * Home plus the given paths that load on the live site, each as its settled URL. A path that
 * redirects somewhere else is dropped, so placeholder pages do not raise index alerts.
 */
declare function liveInspectionUrls(opts: {
    origin: string;
    paths?: string[];
    max?: number;
    fetch?: SeoFetch;
}): Promise<string[]>;
/**
 * One health run: every check that has a connection. A check that fails is noted in `skipped`
 * and never thrown, so one Google error does not hide the other alerts.
 */
declare function checkSeoHealth(opts: {
    domain: string;
    gsc?: {
        accessToken: string;
        siteUrl: string;
    } | null;
    ga4?: {
        accessToken: string;
        propertyId: string;
    } | null;
    /** Pages to inspect, home first (see liveInspectionUrls). */
    urls?: string[];
    previous?: SeoHealthState | null;
    now?: Date;
    fetch?: SeoFetch;
}): Promise<{
    state: SeoHealthState;
    fresh: SeoAlert[];
}>;
/** Plain-text email for alerts that are new since the last run. */
declare function seoAlertEmail(opts: {
    brand: string;
    domain: string;
    fresh: SeoAlert[];
    link: string;
}): {
    subject: string;
    text: string;
};

/** What the Staff SEO screen shows. Each app's API returns this shape. */
type SeoStaffState = {
    /** A Google sign-in client is set on this deploy. */
    configured: boolean;
    connected: boolean;
    email: string | null;
    siteUrl: string | null;
    sites: string[];
    snapshot: GscSnapshot | null;
    /** Top pages from Search Analytics (optional until the app's pull includes them). */
    pages?: GscPageRow[] | null;
    /** Sample URL Inspection grouped by coverageState (pseudo Pages report). */
    coverageBuckets?: GscCoverageBucket[] | null;
    /** Sitemaps Google has for this property (from list / after resubmit). */
    sitemaps?: GscSitemap[] | null;
    /** The brand domain, used to pick the property after connect. */
    domain: string;
    /** Latest daily health run. Leave undefined when this app does not run health checks. */
    health?: SeoHealthState | null;
    /** GA4 property linked on connect, or null when Analytics is not linked. */
    ga4PropertyId?: string | null;
    /** Extra Search Console query phrases to hide (merged with package defaults). */
    queryExclusions?: string[] | null;
    /** When true, Google was connected before but the token needs a fresh consent. */
    needsReconnect?: boolean | null;
};

/** Tiny shared tokenizer and stemmer for the pure SEO modules. No dependencies. */
declare function stemToken(raw: string): string;
/** Lowercase word tokens, letters and digits only. */
declare function words(text: string): string[];
/** Stemmed content tokens with stopwords removed. Order is kept, duplicates are kept. */
declare function contentStems(text: string): string[];
declare function uniqueStems(text: string): Set<string>;
/** Strip tags and markdown noise down to readable text. */
declare function plainText(input: string): string;
declare function slugify(input: string): string;
/** Stable 32 bit FNV-1a hash as 8 hex chars. */
declare function hash8(input: string): string;

/** One Search Console row with both dimensions (query and page). */
type GscQueryPageRow = {
    query: string;
    page: string;
    clicks: number;
    impressions: number;
    position: number;
};
/** A page row that only knows its query. Missing numbers come from the matching query row. */
type GscPartialPageRow = {
    query: string;
    page: string;
    clicks?: number;
    impressions?: number;
    position?: number;
};
type GscQueryTotals = {
    query: string;
    clicks: number;
    impressions: number;
    position: number;
};
type CannibalizationOptions = {
    /** Each competing page needs at least this many impressions. */
    minImpressions?: number;
    /** Competing pages must rank within this many positions of the top page. */
    maxPositionGap?: number;
};
/** Join query-only rows with page rows by query, filling gaps in the page rows. */
declare function joinQueryPageRows(queries: GscQueryTotals[], pages: GscPartialPageRow[]): GscQueryPageRow[];
declare function cannibalizationSeverity(pages: SeoCannibalizationPage[]): SeoCannibalizationSeverity;
/** Queries where two or more pages compete. Largest total impressions first. */
declare function detectCannibalization(rows: GscQueryPageRow[], opts?: CannibalizationOptions): SeoCannibalizationHit[];

type ClusterKeywordInput = {
    keyword: string;
    volume?: number;
};
type ClusterUrlHint = {
    url: string;
    title: string;
};
declare function keywordIntent(keyword: string): SeoKeywordIntent;
/**
 * Heuristic keyword clusters. Keywords that share their most common stem land together.
 * A cluster is a gap when no page hint maps to it.
 */
declare function clusterKeywords(keywords: ClusterKeywordInput[], urlHints?: ClusterUrlHint[]): SeoKeywordCluster[];
/** Callback that sends a prompt to a model and returns parsed JSON. The caller owns keys and providers. */
type CompleteJson = (args: {
    system: string;
    user: string;
}) => Promise<unknown>;
/**
 * Optional model assisted clustering. No provider is called here: the caller passes `completeJson`.
 * Any bad or failed model answer falls back to the heuristic clusterer.
 */
declare function clusterKeywordsWithModel(keywords: ClusterKeywordInput[], completeJson: CompleteJson, urlHints?: ClusterUrlHint[]): Promise<SeoKeywordCluster[]>;

/**
 * DataForSEO SERP result shapes we accept: the `items` array, the `item_types` list from a
 * task result, or a whole task result carrying either.
 */
type SerpItemLike = {
    type?: string | null;
};
type SerpResultLike = {
    items?: SerpItemLike[] | null;
    item_types?: string[] | null;
};
type SerpInput = SerpItemLike[] | SerpResultLike | string[] | null | undefined;
/** Lowercase and swap spaces or hyphens for underscores. */
declare function normalizeSerpType(type: string): string;
declare function serpItemTypes(input: SerpInput): string[];
declare function normalizeSerpFeatures(query: string, input: SerpInput, capturedAt?: string): SeoSerpFeatureFlags;

/** Score a markdown or HTML page for answer engine readiness. Pure and deterministic. */
declare function scoreGeo(content: string): SeoGeoScore;

/**
 * GEO citation probe. Asks a model whether a brand shows up when someone asks a question,
 * then parses the reply with plain heuristics. No provider is called here: the caller passes
 * `completeText` and owns keys, cost, and rate limits.
 */
type GeoCitationStatus = 'cited' | 'recommended' | 'ignored' | 'unclear';
type GeoCitationProbe = {
    brand: string;
    query: string;
    status: GeoCitationStatus;
    /** The sentence from the reply that mentions the brand, or the start of the reply. */
    excerpt: string;
    /** ISO 8601 timestamp. */
    at: string;
};
/** Callback that sends a prompt to a model and returns its text reply. */
type CompleteText = (args: {
    system: string;
    user: string;
}) => Promise<string>;
type ProbeBrandCitationInput = {
    brand: string;
    query: string;
    completeText: CompleteText;
    /** Injectable clock for tests. */
    now?: string;
};
/** Heuristic parse of a model reply. Exported so Staff can re-parse stored replies. */
declare function parseBrandCitation(brand: string, reply: string): {
    status: GeoCitationStatus;
    excerpt: string;
};
declare function probeBrandCitation(input: ProbeBrandCitationInput): Promise<GeoCitationProbe>;
/** One model or vendor the Staff surface can call. The package never holds keys. */
type CitationProvider = {
    id: string;
    completeText: CompleteText;
};
type GeoCitationProbeWithProvider = GeoCitationProbe & {
    providerId: string;
};
type ProbeCitationsAcrossProvidersInput = {
    brand: string;
    query: string;
    providers: CitationProvider[];
    now?: string;
};
/** Fan-out the same question across several models. Runs providers in parallel. */
declare function probeCitationsAcrossProviders(input: ProbeCitationsAcrossProvidersInput): Promise<{
    probes: GeoCitationProbeWithProvider[];
    summary: string;
}>;

type FixTicketOptions = {
    /** Severities to include. Default: errors and warnings. */
    severities?: SiteAuditSeverity[];
    /** ISO 8601 timestamp stamped on every draft. Default: now. */
    now?: string;
    /** Cap on drafts per issue type. Default 25. */
    perIssueLimit?: number;
};
/** Same issue and URL always give the same id, so re-running an audit never duplicates a ticket. */
declare function fixTicketId(issueId: string, url: string, source?: SeoFixTicket['source']): string;
/** Draft fix tickets from a site audit overview. Drafts only: a person approves each one. */
declare function fixTicketsFromAudit(overview: SiteAuditOverview, opts?: FixTicketOptions): SeoFixTicket[];

type ContentBriefInput = {
    primaryKeyword: string;
    /** Headings (H2 and H3 text) taken from top ranking competitor pages. */
    competitorHeaders: string[];
    secondaryKeywords?: string[];
    entities?: string[];
    /** Word counts of the competitor pages, used to size the target. */
    competitorWordCounts?: number[];
    maxOutline?: number;
};
declare function targetWordCount(counts: number[] | undefined): number;
/** Headings that several competitors share, most common first. Ties keep first seen order. */
declare function commonHeaders(headers: string[], limit: number): string[];
declare function buildContentBrief(input: ContentBriefInput): SeoContentBrief;

type LinkablePage = {
    url: string;
    title: string;
    text: string;
};
type LinkDraft = {
    slug: string;
    title: string;
    text: string;
};
type InternalLinkOptions = {
    max?: number;
    /** Minimum shared topic stems before a page is suggested. */
    minShared?: number;
};
/** Longest run of the target title's words that also appears in the draft text. Falls back to the title. */
declare function pickAnchor(targetTitle: string, draftText: string): string;
/** Up to five pages the new draft should link to, best topical overlap first. */
declare function suggestInternalLinks(pages: LinkablePage[], draft: LinkDraft, opts?: InternalLinkOptions): SeoInternalLinkSuggestion[];

type ReferringDomain = {
    domain: string;
    /** A sample linking URL. */
    url?: string;
    /** Domain authority or rank from the provider, 0 to 100. */
    rank?: number;
    /** Provider spam score, 0 to 100. Higher is worse. */
    spamScore?: number;
};
type BacklinkDiffOptions = {
    /** ISO 8601 timestamp on each alert. Default: now. */
    now?: string;
    /** Spam score at or above this is toxic. Default 60. */
    toxicAt?: number;
    /** Skip new and lost alerts for domains below this rank. Default 0 (keep all). */
    minRank?: number;
};
/** Compare two snapshots of referring domains. Toxic fires once, when a domain first crosses the line. */
declare function diffBacklinks(previous: ReferringDomain[], current: ReferringDomain[], opts?: BacklinkDiffOptions): SeoBacklinkAlert[];
type CompetitorSurgeOptions = {
    now?: string;
    /** Minimum new referring domains gained. Default 10. */
    minGain?: number;
    /** Minimum growth multiple. Default 1.5. */
    ratio?: number;
};
/** Competitors whose referring domain count jumped. Inputs map competitor domain to its count. */
declare function competitorSurges(previous: Record<string, number>, current: Record<string, number>, opts?: CompetitorSurgeOptions): SeoBacklinkAlert[];

type ReportQueryRow = {
    query: string;
    clicks: number;
    impressions: number;
    position: number;
};
type RankPoint = {
    query: string;
    position: number;
};
type ClientReportInput = {
    workspaceId: string;
    period: string;
    /** Current period Search Console rows. Totals are summed from these. */
    gscRows?: ReportQueryRow[];
    /** Use instead of rows when only totals are known. */
    gscTotals?: {
        clicks: number;
        impressions: number;
    };
    /** Ranks for the previous and current period, for gained and lost counts. */
    previousRanks?: RankPoint[];
    currentRanks?: RankPoint[];
    /** Open audit issues, or the overview they come from (errors plus warnings). */
    auditsOpen?: number | SiteAuditOverview;
    citationsNote?: string;
    now?: string;
};
declare function openAuditCount(audits: number | SiteAuditOverview | undefined): number;
declare function rankMovement(previous: RankPoint[], current: RankPoint[]): {
    gained: number;
    lost: number;
};
declare function buildClientReport(input: ClientReportInput): SeoClientReport;

type WhiteLabelReportOpts = {
    /** Agency or brand name shown in the header. */
    agencyName: string;
    /** Client or workspace display name. */
    clientName: string;
    /** Optional primary brand hex for the header band (e.g. #00274d). */
    brandColor?: string;
    /** Optional logo URL. Printed reports ignore remote images that fail to load. */
    logoUrl?: string;
    /** Extra note under the summary (citations, caveats). */
    footerNote?: string;
};
/**
 * White-label HTML a Staff browser can open and Print → Save as PDF.
 * No PDF binary dependency: keeps the package free of native fonts and Chromium.
 */
declare function renderClientReportHtml(report: SeoClientReport, opts: WhiteLabelReportOpts): string;

type StagedBriefDraft = {
    /** Draft-only. Never auto-publishes. */
    status: 'draft';
    title: string;
    slug: string;
    primaryKeyword: string;
    /** Markdown body a CMS adapter can turn into HTML. */
    bodyMarkdown: string;
    /** Optional GEO score of the staged body when the caller already scored it. */
    geoScore?: number;
    notes: string;
};
type StageBriefInput = {
    brief: SeoContentBrief;
    /** Brand or site name for the draft title. */
    brandName?: string;
    /** Optional score from `scoreGeo` on a draft body. */
    geo?: SeoGeoScore;
};
/**
 * Turns a content brief into a thin outline draft for Staff review.
 * Final publishable posts must go through `@hskrg/social/ai` `writeBlogPost`
 * (blog-draft.v1 + house style). Do not treat this outline as the finished article.
 * Brand adapters (WordPress, Pavilion CMS, calendar) own the write; this stays pure.
 */
declare function stageBriefToDraft(input: StageBriefInput): StagedBriefDraft;
/** Inputs for `@hskrg/social/ai` writeBlogPost from a staged SEO brief. */
declare function writeBlogInputFromBrief(input: StageBriefInput): {
    targetQuery: string;
    facts: string;
};

type TaskRoiInput = {
    taskId: string;
    effortHours?: number;
    /** Change in monthly organic visits attributed to the task. */
    trafficDelta?: number;
};
/** Plain language ROI line from effort and traffic change. Missing inputs are named, never guessed. */
declare function taskRoi(input: TaskRoiInput): SeoTaskRoi;

/**
 * AEO/GEO schema builders for brand and client marketing pages.
 * Reuses the CFJC pattern (LocalBusiness, FAQPage, Service, BreadcrumbList;
 * HowTo only for real step-by-step procedures). FAQPage only when a visible
 * FAQ block exists and the items match it.
 */
type AeoFaqItem = {
    q: string;
    a: string;
};
type AeoPostalAddress = {
    streetAddress?: string;
    addressLocality?: string;
    addressRegion?: string;
    postalCode?: string;
    addressCountry?: string;
};
type AeoLocalBusinessInput = {
    name: string;
    url: string;
    telephone?: string;
    email?: string;
    description?: string;
    image?: string;
    priceRange?: string;
    address?: AeoPostalAddress;
    hasMap?: string;
    sameAs?: string[];
    areaServed?: Array<string | {
        '@type': string;
        name: string;
        addressRegion?: string;
        addressCountry?: string;
    }>;
    openingHoursSpecification?: Record<string, unknown> | Record<string, unknown>[];
    /** Extra Organization / LocalBusiness fields (knowsAbout, makesOffer, …). */
    extra?: Record<string, unknown>;
};
type AeoServiceInput = {
    name: string;
    description: string;
    url: string;
    providerName: string;
    providerUrl: string;
    telephone?: string;
    serviceType?: string;
    areaServed?: string | Record<string, unknown>;
};
type AeoBreadcrumbCrumb = {
    name: string;
    path: string;
};
type AeoHowToStep = {
    name: string;
    text: string;
};
/** LocalBusiness JSON-LD. Omit streetAddress until a real NAP street is confirmed. */
declare function localBusinessJsonLd(input: AeoLocalBusinessInput): Record<string, unknown>;
/**
 * FAQPage JSON-LD. Call only when a visible FAQ block renders the same items.
 * Google discontinued FAQ rich results (May 2026); keep for AI answerability.
 */
declare function faqPageJsonLd(items: AeoFaqItem[], pageUrl?: string): Record<string, unknown> | null;
declare function serviceJsonLd(input: AeoServiceInput): Record<string, unknown>;
declare function breadcrumbListJsonLd(crumbs: AeoBreadcrumbCrumb[], siteUrl: string): Record<string, unknown> | null;
/**
 * HowTo JSON-LD. Only for real procedures with ordered steps (not marketing blurbs).
 */
declare function howToJsonLd(opts: {
    name: string;
    description?: string;
    steps: AeoHowToStep[];
    url?: string;
}): Record<string, unknown> | null;
/** FCW (WordPress) draft pack: real BreadcrumbList + FAQPage + LocalBusiness for the homepage FAQ/NAP. */
type FcwAeoPackInput = {
    siteUrl?: string;
    name?: string;
    telephone?: string;
    address?: AeoPostalAddress;
    faqs: AeoFaqItem[];
};
declare function fcwHomepageAeoPack(input: FcwAeoPackInput): {
    localBusiness: Record<string, unknown>;
    faqPage: Record<string, unknown> | null;
    breadcrumbList: Record<string, unknown> | null;
    applyNotes: string[];
};

/**
 * Shared robots helpers for AEO/GEO crawl access.
 * Pattern: allow / ; disallow staff, api, portals; explicitly allow AI search bots.
 */
declare const AI_SEARCH_BOT_USER_AGENTS: readonly ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Bingbot", "Googlebot"];
/** Training / corpus crawlers to block on private apps (e.g. app.auraflux.co). */
declare const AI_TRAINING_BOT_USER_AGENTS: readonly ["GPTBot", "Google-Extended", "CCBot", "anthropic-ai", "ClaudeBot", "Bytespider"];
type RobotsRule = {
    userAgent: string | string[];
    allow?: string | string[];
    disallow?: string | string[];
};
type MarketingRobotsInput = {
    /** Canonical https origin (no trailing slash). */
    hostUrl: string;
    /** Paths bots must not crawl (staff, api, portals, thanks, …). */
    disallow: string[];
    /** When true, emit Disallow: / only (demo / private). */
    disallowAll?: boolean;
    sitemapPath?: string;
};
/** Default marketing disallow list (www.onpavilion.com pattern). */
declare function defaultMarketingDisallow(extra?: string[]): string[];
/**
 * Build Next MetadataRoute.Robots-compatible rules:
 * - one * rule with Allow: / and shared disallows
 * - one rule per AI/search bot with Allow: / and the same shared disallows
 *
 * PLAT-666: a crawler obeys only the most specific User-agent group that names it,
 * so a bot group with only "Allow: /" would let Googlebot or OAI-SearchBot into
 * /staff, /api and the brand's private paths. Every group carries the disallow list.
 */
declare function buildMarketingRobots(input: MarketingRobotsInput): {
    rules: RobotsRule[];
    sitemap?: string;
    host?: string;
};
/**
 * Private app / member host: Disallow: / for everyone, plus explicit
 * training-crawler blocks. Search bots stay blocked via Disallow: /.
 */
declare function buildAppNoIndexRobots(): {
    rules: RobotsRule[];
};
/** Historical CBHQ Disallow:/ vs marketing allow pattern (Robert approved Flippa apex crawl 2026-11-23). */
declare function communityBoardHqRobotsReport(): {
    current: string;
    proposed: ReturnType<typeof buildMarketingRobots>;
    notes: string[];
};

/**
 * Build /llms.txt and /llms-full.txt (text/plain) for AI search crawlers.
 * Keep brand facts honest. No cross-brand leakage (no Riverside on Cedar, etc.).
 */
type LlmsFaq = {
    q: string;
    a: string;
};
type LlmsUrl = {
    label: string;
    href: string;
};
/**
 * PLAT-626: one approved positioning sentence ("[category] that does [job] for [who]") and a
 * "not for" line. Used verbatim in llms.txt, homepage meta/hero and About copy.
 */
type LlmsPositioning = {
    sentence: string;
    notFor?: string;
};
type LlmsTxtInput = {
    /** Display name (e.g. Pavilion). */
    name: string;
    /** Legal entity when different (e.g. HSKRG LLC). */
    legalName?: string;
    /** Canonical marketing origin. */
    siteUrl: string;
    /** One-paragraph offer (plain text). */
    offer: string;
    /** NAP lines when applicable (phone, city/region, email). */
    nap?: string[];
    /** Positioning sentence + "not for" line, printed under the site line. */
    positioning?: LlmsPositioning;
    /** Key public URLs (path or absolute). */
    urls: LlmsUrl[];
    /** Extra URL groups after Key pages (Pricing, Comparisons, Services, Locations, Top posts…). */
    sections?: Array<{
        heading: string;
        urls: LlmsUrl[];
    }>;
    /**
     * PLAT-626: list the Markdown version of same-site pages next to each URL (`/pricing.md`,
     * `/index.md` for home). Pass a predicate to limit it to pages that serve one.
     */
    markdown?: boolean | ((path: string) => boolean);
    /** FAQs that match visible FAQ content on the site. */
    faqs?: LlmsFaq[];
    /** Optional optional sections for llms-full.txt */
    extraSections?: Array<{
        heading: string;
        body: string;
    }>;
};
/** Compact llms.txt for crawlers. */
declare function buildLlmsTxt(input: LlmsTxtInput): string;
/** Longer llms-full.txt with optional extra sections. */
declare function buildLlmsFullTxt(input: LlmsTxtInput): string;

type IndexNowPingInput = {
    host: string;
    key: string;
    keyLocation?: string;
    urlList: string[];
    /** Injectable fetch for tests. */
    fetchImpl?: typeof fetch;
};
type IndexNowPingResult = {
    ok: boolean;
    status: number;
    submitted: number;
    error?: string;
};
/** Body of the public key file (text/plain). */
declare function indexNowKeyFileBody(key: string): string;
declare function normalizeIndexNowHost(host: string): string;
/** True when value is a 32-character hex IndexNow key. */
declare function isValidIndexNowKey(value: string | null | undefined): boolean;
/**
 * Resolve IndexNow key from env only. No fallback. Empty when unset or not 32 hex.
 */
declare function resolveIndexNowKey(envValue?: string | null): string;
/**
 * POST URL list to IndexNow. Caps at 10,000 URLs per request (IndexNow limit).
 * Returns ok:false without throwing when the network fails.
 * PLAT-1067: a ping leaves our systems (a site write). It throws SeoProductionDisabledError /
 * SeoSiteWritesPausedError unless SEO_PRODUCTION_ENABLED is exactly "true" and SEO_SITE_WRITES_PAUSED exactly "false".
 */
declare function pingIndexNow(input: IndexNowPingInput): Promise<IndexNowPingResult>;
/** Stable env key name brands should set (same value published as /indexnow-key.txt). */
declare const INDEXNOW_KEY_ENV = "INDEXNOW_KEY";

/**
 * PLAT-623: buyer-question tracker. Up to 30 saved buyer questions per workspace, asked across
 * ChatGPT, Claude, Gemini, Perplexity and Google AI answers (AI Overview), scored
 * named / cited / recommended / missing, with every cited URL kept.
 *
 * No provider is called from this package and it never holds keys: the host passes an
 * `EngineAdapter` per engine (or one that says "not configured"). An engine that is not
 * configured, fails, or is skipped by the spend cap is recorded as such, never guessed.
 */
declare const BUYER_QUESTION_LIMIT = 30;
declare const BUYER_QUESTION_MAX_CHARS = 300;
type BuyerEngine = 'chatgpt' | 'claude' | 'gemini' | 'perplexity' | 'google_ai';
declare const BUYER_ENGINES: readonly BuyerEngine[];
declare function isBuyerEngine(v: unknown): v is BuyerEngine;
declare const BUYER_ENGINE_LABELS: Record<BuyerEngine, string>;
type BuyerQuestion = {
    id: string;
    text: string;
    /** Names the brand itself, so the answer is checked for wrong prices and invented features. */
    branded: boolean;
    addedAt: string;
};
/** Facts Staff enters so branded answers can be checked. Empty lists mean "no check". */
type BrandFacts = {
    /** Names the brand goes by (first is the main name). */
    names: string[];
    /** The brand's own domain, e.g. businessrocket.ai. */
    domain: string;
    /** Real list prices in dollars, e.g. [49, 99]. Any other $ amount in a branded answer is flagged. */
    prices: number[];
    /** Things the brand does NOT offer. An answer that says it does is flagged. */
    notOffered: string[];
};
/** named: brand appears in the text. cited: one of its own URLs is a source. recommended: named and endorsed. */
type BuyerAnswerStatus = 'recommended' | 'cited' | 'named' | 'missing';
/** Why a row has no score. Never scored by guess. */
type BuyerUncheckedReason = 'not_configured' | 'error' | 'skipped_cap' | 'skipped_time' | 'no_answer';
type CitedUrlKind = 'own' | 'reddit' | 'review' | 'listicle' | 'other';
type BuyerAnswerRow = {
    questionId: string;
    question: string;
    engine: BuyerEngine;
    /** null when the engine was not checked (see `unchecked`). */
    status: BuyerAnswerStatus | null;
    unchecked?: BuyerUncheckedReason;
    /** Short note for unchecked rows (error message, missing key). */
    note?: string;
    named: boolean;
    cited: boolean;
    recommended: boolean;
    excerpt: string;
    urls: string[];
    /** Branded questions only: wrong price or invented feature. */
    flags: string[];
    model?: string;
    webSearch?: boolean;
    costUsd: number;
    at: string;
};
type CitedUrl = {
    url: string;
    kind: CitedUrlKind;
    domain: string;
    firstSeen: string;
    lastSeen: string;
    /** Answers that cited it (all runs). */
    count: number;
    engines: BuyerEngine[];
    questionIds: string[];
    /** True when the brand was named in at least one answer citing this URL. */
    mentionsBrand: boolean;
};
type BuyerRunSummary = {
    id: string;
    at: string;
    trigger: 'weekly' | 'manual';
    questions: number;
    checked: number;
    unchecked: number;
    counts: Record<BuyerAnswerStatus, number>;
    costUsd: number;
    capUsd: number;
    stoppedByCap: boolean;
    engines: Array<{
        engine: BuyerEngine;
        configured: boolean;
        note?: string;
    }>;
};
/** One point of week-over-week history for a question x engine. `s` is null when not checked. */
type BuyerHistoryPoint = {
    at: string;
    s: BuyerAnswerStatus | null;
};
type BuyerQuestionState = {
    questions: BuyerQuestion[];
    facts: BrandFacts;
    /** Latest run, every row. */
    latest: BuyerAnswerRow[];
    /** Run summaries, newest first. */
    runs: BuyerRunSummary[];
    /** key `${questionId}:${engine}` -> newest first. */
    history: Record<string, BuyerHistoryPoint[]>;
    citedUrls: CitedUrl[];
};
declare const BUYER_RUNS_KEPT = 26;
declare const BUYER_HISTORY_KEPT = 12;
declare const CITED_URLS_KEPT = 300;
declare function emptyBuyerQuestionState(facts?: Partial<BrandFacts>): BuyerQuestionState;
declare function brandNamedIn(text: string, names: string[]): boolean;
/**
 * Normalise a Staff-edited list: trims, drops blanks and duplicates, keeps ids of questions whose
 * text did not change, caps at 30 and 300 characters. `branded` is detected from the brand names
 * unless the input sets it.
 */
declare function normalizeBuyerQuestions(input: Array<{
    id?: string;
    text: string;
    branded?: boolean;
    addedAt?: string;
} | string>, opts?: {
    previous?: BuyerQuestion[];
    names?: string[];
    now?: string;
}): {
    questions: BuyerQuestion[];
    dropped: number;
};
declare function hostOf(url: string): string;
/** Own page, Reddit thread, review site, listicle ("best", "top 10", "alternatives", "vs") or other. */
declare function classifyCitedUrl(url: string, ownDomain: string): CitedUrlKind;
/** Strip tracking params and fragments so the same page counts once. */
declare function canonicalUrl(url: string): string;
/** Branded answers: dollar amounts not on the brand's price list and "not offered" features said to exist. */
declare function factFlags(answer: string, facts: BrandFacts): string[];
type ScoredAnswer = Pick<BuyerAnswerRow, 'status' | 'named' | 'cited' | 'recommended' | 'excerpt' | 'urls' | 'flags'>;
/**
 * Score one engine answer. recommended > cited > named > missing:
 * - named: a brand name appears in the answer (and not only to say it is unknown)
 * - cited: one of the brand's own URLs is a source or link in the answer
 * - recommended: named in a sentence that endorses it
 * - missing: none of the above
 */
declare function scoreBuyerAnswer(input: {
    text: string;
    urls: string[];
    facts: BrandFacts;
    branded: boolean;
}): ScoredAnswer;
type EngineAnswer = {
    text: string;
    urls: string[];
    model?: string;
    webSearch?: boolean;
    /** Actual cost the provider reported, when it does. */
    costUsd?: number;
};
type EngineAdapter = {
    engine: BuyerEngine;
    configured: boolean;
    /** Why not configured, e.g. "No key: set DATAFORSEO_LOGIN". */
    note?: string;
    /** Estimated USD per question, used for the cap before the call. */
    estUsdPerCall: number;
    ask?: (question: string) => Promise<EngineAnswer>;
};
declare function notConfiguredEngine(engine: BuyerEngine, note: string): EngineAdapter;
/** Monthly estimate for a plan: questions x engines x runs a month x per-call cost. */
declare function estimateBuyerTrackerMonthlyUsd(opts: {
    questions: number;
    perCallUsd: number[];
    runsPerMonth: number;
    workspaces?: number;
}): number;
type RunBuyerQuestionsInput = {
    state: BuyerQuestionState;
    engines: EngineAdapter[];
    /** Hard cap for this run. Calls whose estimate would pass it are skipped, not guessed. */
    capUsd: number;
    trigger: 'weekly' | 'manual';
    /** Optional per-call reservation hook (monthly cap). Return false to stop. */
    reserve?: (usd: number) => Promise<boolean>;
    /** Report the actual cost against the reservation. */
    settle?: (estimateUsd: number, actualUsd: number) => Promise<void>;
    /** Parallel calls (default 3). */
    concurrency?: number;
    /** Return true to stop starting new calls (time budget). Remaining rows are "skipped_time". */
    shouldStop?: () => boolean;
    now?: string;
};
/** Ask every question on every engine within the cap. Returns the run rows and summary. */
declare function runBuyerQuestions(input: RunBuyerQuestionsInput): Promise<{
    rows: BuyerAnswerRow[];
    summary: BuyerRunSummary;
}>;
/** Fold a finished run into the stored state: latest rows, run list, history and cited URLs. */
declare function applyBuyerRun(state: BuyerQuestionState, run: {
    rows: BuyerAnswerRow[];
    summary: BuyerRunSummary;
}): BuyerQuestionState;
type BuyerWorkItem = {
    questionId: string;
    question: string;
    kind: 'missing' | 'wrong_facts';
    engines: BuyerEngine[];
    flags: string[];
    /** Weeks in a row this question has been missing on at least one of these engines. */
    weeksMissing: number;
};
/** Work queue from the latest run: missing answers, and branded answers with wrong facts. */
declare function buyerWorkQueue(state: BuyerQuestionState): BuyerWorkItem[];
/** Status last week vs this week for a question x engine, for the "change" column. */
declare function buyerWeekOverWeek(state: BuyerQuestionState, questionId: string, engine: BuyerEngine): {
    now: BuyerAnswerStatus | null;
    before: BuyerAnswerStatus | null;
};
/** DataForSEO AI Optimization "LLM Responses" path per engine (Live mode). */
declare const DFS_LLM_PATHS: Record<Exclude<BuyerEngine, 'google_ai'>, string>;
declare const DFS_SERP_AI_PATH = "/serp/google/organic/live/advanced";
/** Cheapest search-enabled model per engine (base names resolve to the latest dated version). */
declare const DFS_LLM_DEFAULT_MODELS: Record<Exclude<BuyerEngine, 'google_ai'>, string>;
declare function dfsLlmTask(engine: Exclude<BuyerEngine, 'google_ai'>, question: string, model?: string): Record<string, unknown>;
declare function dfsSerpAiTask(question: string): Record<string, unknown>;
/** Parse one DataForSEO LLM Responses task. Joins every message text and collects annotation / search URLs. */
declare function parseDfsLlmTask(task: unknown): EngineAnswer;
/**
 * Parse a DataForSEO SERP task for the Google AI Overview. No AI Overview on the page means
 * Google gave no AI answer: text is empty and the row is recorded as "no answer", not missing.
 */
declare function parseDfsSerpAiTask(task: unknown): EngineAnswer;

/**
 * Staff SEO desk: recorded AI Overview / Perplexity / ChatGPT citations, plus (PLAT-623) the
 * buyer-question tracker. Empty by default. Never invent citations in UI copy.
 */

/** PLAT-623: what the host can run right now (flag, engines with keys, caps). */
type BuyerTrackerStatus = {
    /** Off by default: runs spend money and need Rob's yes. */
    enabled: boolean;
    /** Why runs are off, shown in the panel. */
    disabledReason?: string;
    engines: Array<{
        engine: BuyerEngine;
        configured: boolean;
        note?: string;
        estUsdPerCall: number;
    }>;
    capUsdPerRun: number;
    /** Estimated cost of one full run with the saved questions. */
    estRunUsd: number;
    /** Staff may edit the question list and facts here. */
    editable: boolean;
    schedule: string;
};
type AiCitationSource = 'ai_overview' | 'perplexity' | 'chatgpt' | 'other';
type AiVisibilityCitation = {
    id: string;
    /** Exact query or prompt the citation was seen for. */
    query: string;
    source: AiCitationSource;
    /** Brand or URL that was cited. */
    citedAs: string;
    /** Honest excerpt from the AI answer (optional). */
    excerpt?: string;
    /** ISO 8601 when the citation was observed. */
    observedAt: string;
    /** Optional deep link to a screenshot or board note. */
    evidenceUrl?: string;
};
type AiVisibilityState = {
    /** Citations recorded by Staff or agents. Empty until someone adds one. */
    citations: AiVisibilityCitation[];
    /** Last time the list was refreshed from storage (ISO). */
    updatedAt: string | null;
    /** PLAT-623: saved buyer questions, latest run, history and cited URLs. */
    buyer?: BuyerQuestionState;
    tracker?: BuyerTrackerStatus;
};
declare function emptyAiVisibilityState(): AiVisibilityState;
/** UI copy helpers — never invent a citation row. */
declare const AI_VISIBILITY_EMPTY_COPY: {
    readonly title: "AI visibility";
    readonly lead: "Buyer questions asked on ChatGPT, Claude, Gemini, Perplexity and Google AI answers, scored named / cited / recommended / missing. Rows come only from real answers; an engine that was not asked shows \"not checked\".";
    readonly empty: "No citations recorded yet. Do not invent entries.";
};

/**
 * PLAT-625: the weekly Search Console internal link pass (playbook #5).
 *
 * Targets are NON-BLOG pages (service, location, product, comparison) that rank at positions 4-15
 * for a real query. The anchor is that exact query, so every link pushes a page for something people
 * already search. Sources are pages whose own best-ranking queries share topic words with the anchor
 * (old blog posts are never sources: they wait for the cleanup card).
 *
 * Rules (card acceptance):
 * - At most 5 links per target per week (links applied in the last 7 days count), 3 per source page.
 * - An exact-match anchor is used once: never twice in one pass, never again after it was applied.
 * - Staff sees the table (source, anchor, target, current position) and approves each row before any
 *   edit; rows become `gsc_internal_link` Engine tickets that go through the PLAT-598 Apply path
 *   (Preview, then Apply, or Mark applied by hand). Nothing here edits a site.
 * - Applied links are logged by the brand; the next pass re-checks each target's position for its anchor.
 *
 * Extends the existing link logic rather than replacing it: blog drafts still get sibling and cluster
 * links (PLAT-461) and the Fix gaps top-up (PLAT-615); slug-only `suggestInternalLinks` stays the
 * fallback when no Search Console rows exist. Pure: no fetch, no write.
 */

declare const SEO_LINK_PASS_VERSION: "seo-link-pass.v1";
declare const GSC_INTERNAL_LINK_ISSUE_ID = "gsc_internal_link";
type SeoLinkPassOptions = {
    /** Target position band (inclusive). Default 4-15. */
    minTargetPosition?: number;
    maxTargetPosition?: number;
    /** Links per target page per week, applied this week included. Default 5 (card: 3-5 max). */
    maxLinksPerTarget?: number;
    /** New links suggested on one source page per pass. Default 3. */
    maxLinksPerSource?: number;
    /** Target pages per pass. Default 20. */
    maxTargets?: number;
    /** Rows under this many impressions are noise. Default 10. */
    minImpressions?: number;
    /** A source's "best-ranking" queries rank at or above this position. Default 10. */
    sourceMaxPosition?: number;
    /** Best-ranking queries kept per source page. Default 8. */
    sourceQueriesPerPage?: number;
    /** Shared topic stems between the anchor (plus the target's queries) and the source's best queries. Default 1. */
    minShared?: number;
};
type SeoLinkPassRow = {
    /** Same id as the Engine ticket, so Staff approval maps one to one. */
    id: string;
    sourcePage: string;
    /** The source page's best-ranking query that matched (why this page). */
    sourceQuery: string;
    sourcePosition: number;
    /** The exact Search Console query the target ranks for. */
    anchor: string;
    targetPage: string;
    /** The target's current position for the anchor query. */
    targetPosition: number;
    targetImpressions: number;
    /** Topic words the source and the anchor share. */
    shared: string[];
};
/** One applied link, kept by the brand (bundle jsonb) so the next pass can re-check it. */
type SeoLinkLogEntry = {
    id: string;
    sourcePage: string;
    targetPage: string;
    anchor: string;
    appliedAt: string;
    positionAtApply: number | null;
    /** One check per weekly pass: the target's position for the anchor query. */
    checks: {
        at: string;
        week: string;
        position: number | null;
    }[];
};
type SeoLinkRecheck = {
    id: string;
    sourcePage: string;
    targetPage: string;
    anchor: string;
    appliedAt: string;
    positionAtApply: number | null;
    positionNow: number | null;
    /** Positive = moved up (positionAtApply - positionNow). Null when either is unknown. */
    change: number | null;
};
type SeoLinkPass = {
    version: typeof SEO_LINK_PASS_VERSION;
    computedAt: string;
    /** ISO week (YYYY-Www) the pass belongs to. */
    week: string;
    /** Where positions came from: the recent (28-day) rows, or the 16-month rows when no recent pull. */
    positions: 'recent' | 'history';
    /** False in build mode: link passes are a refresh-mode activity. */
    active: boolean;
    note: string;
    limits: Required<SeoLinkPassOptions>;
    rows: SeoLinkPassRow[];
    recheck: SeoLinkRecheck[];
    skipped: {
        anchorUsed: number;
        alreadyLinked: number;
        targetCap: number;
        noSource: number;
    };
};
declare const SEO_LINK_PASS_DEFAULTS: Required<SeoLinkPassOptions>;
/** ISO 8601 week key, e.g. 2026-W49. */
declare function isoWeekKey(d: Date): string;
/** Stable id for one source -> target link with one anchor (also the Engine ticket id). */
declare function linkPassId(sourcePage: string, targetPage: string, anchor: string): string;
/**
 * Builds the week's link suggestions. `queryPageRows` are the 16-month rows (sources and anchors);
 * `recentRows` (last 28 days of query x page rows) give current positions when present.
 */
declare function buildGscLinkPass(input: {
    queryPageRows: SeoQueryPageRow[];
    recentRows?: SeoQueryPageRow[] | null;
    classify: (url: string) => SeoPageKind;
    mode?: 'build' | 'refresh';
    /** Links applied before (the brand's log). Their anchors are never reused; pairs are not re-suggested. */
    log?: SeoLinkLogEntry[] | null;
    /** Source -> target pairs that already link (from a crawl), skipped. */
    existingLinks?: {
        from: string;
        to: string;
    }[] | null;
    now?: Date;
    options?: SeoLinkPassOptions;
}): SeoLinkPass;
/** The target's current position for each logged link's anchor query (null when it no longer shows). */
declare function recheckLinks(log: SeoLinkLogEntry[], currentRows: SeoQueryPageRow[]): SeoLinkRecheck[];
/** Writes a pass's re-checks into the log (one check per week per link). Returns a new log. */
declare function recordLinkChecks(log: SeoLinkLogEntry[] | null | undefined, pass: Pick<SeoLinkPass, 'recheck' | 'week' | 'computedAt'> | null | undefined): SeoLinkLogEntry[];
/**
 * Logs every applied `gsc_internal_link` ticket that is not in the log yet (position at apply from the
 * ticket). Tickets come from the brand's Engine; `appliedAt` is the apply / Mark applied time when known.
 */
declare function logAppliedLinks(log: SeoLinkLogEntry[] | null | undefined, tickets: {
    id: string;
    issueId: string;
    status: string;
    url: string;
    href?: string;
    anchor?: string;
    targetPosition?: number;
    appliedAt?: string;
}[], now?: Date): {
    log: SeoLinkLogEntry[];
    added: number;
};
/** An Engine ticket for one link-pass row. `anchor` and `targetPosition` ride along for Apply and the log. */
type SeoLinkPassTicket = SeoFixTicket & {
    anchor: string;
    targetPosition: number;
};
/**
 * Link-pass rows as `gsc_internal_link` Engine tickets (source gsc, href = target page). Drafts only:
 * Staff approves each one, then Apply (Preview first) or edits by hand and Marks applied.
 */
declare function linkPassTickets(pass: Pick<SeoLinkPass, 'rows' | 'active'> | null | undefined, opts?: {
    now?: string;
}): SeoLinkPassTicket[];
/** Link-pass rows in the older suggestion shape (Engine `linkSuggestions`). */
declare function linkPassSuggestions(pass: Pick<SeoLinkPass, 'rows'> | null | undefined): SeoInternalLinkSuggestion[];

/**
 * PLAT-628: thin / overlap cleanup for OLD blog posts (published before the new blog creator) and
 * Search Console cannibalization (two or more pages ranking for the same query).
 *
 * Data signal rule (Rob t1276u): old blog posts are kept out of the refresh queue and the stage
 * threshold (PLAT-620). They come here instead, and each one gets ONE recommendation:
 * - keep_refresh: the post has real demand (or real length). Keep it and improve it.
 * - merge: a stronger page already wins most of the post's queries. Move anything unique into that
 *   page, then 301 the old URL to it. The redirect is written as CODE in a PR (Next.js redirects or the
 *   site's redirects map), never set in a live CMS.
 * - noindex: thin and nobody searches for it (16 months of Search Console). Noindex it (or retire it
 *   with a 410 in a PR) after a person approves.
 *
 * Nothing here deletes, redirects or noindexes anything. Every row is a draft Engine ticket
 * (`legacy_blog_cleanup`, cannibalization rows `gsc_cannibalization`) that goes through the PLAT-598
 * approve path; Apply treats them as manual. Pure: the brand passes rows and its post list.
 */

declare const SEO_CONTENT_CLEANUP_VERSION: "seo-content-cleanup.v1";
declare const LEGACY_BLOG_CLEANUP_ISSUE_ID = "legacy_blog_cleanup";
declare const GSC_CANNIBALIZATION_ISSUE_ID = "gsc_cannibalization";
type SeoCleanupAction = 'keep_refresh' | 'merge' | 'noindex';
declare const SEO_CLEANUP_ACTION_LABELS: Record<SeoCleanupAction, string>;
type SeoCleanupThresholds = {
    /** Under this many words a post is thin. Default 600 (new posts are 1,200+). */
    thinWords: number;
    /** "Nobody searches for it": under this many impressions in the whole window. Default 100. */
    lowValueImpressions: number;
    /** ...and at most this many clicks. Default 2. */
    lowValueClicks: number;
    /** Merge when a stronger page wins at least this share of the post's impressions. Default 0.5. */
    overlapShare: number;
};
declare const SEO_CLEANUP_THRESHOLDS: SeoCleanupThresholds;
type SeoCleanupOptions = Partial<SeoCleanupThresholds> & {
    /** Query rows under this many impressions are noise for overlap. Default 5. */
    minQueryImpressions?: number;
    /** Posts kept in the table. Default 200. */
    limit?: number;
    cannibalization?: CannibalizationOptions;
    /** Cannibalization hits kept. Default 50. */
    cannibalizationLimit?: number;
};
/** One query where another page competes with the old post. */
type SeoCleanupOverlap = {
    query: string;
    otherPage: string;
    otherKind: SeoPageKind;
    otherImpressions: number;
    otherClicks: number;
    otherPosition: number;
    ownImpressions: number;
    ownPosition: number;
    /** The other page is stronger on this query (more clicks, else more impressions at a better position). */
    otherStronger: boolean;
};
type SeoCleanupRow = {
    /** Same id as the Engine ticket for this recommendation. */
    id: string;
    page: string;
    title: string | null;
    publishedAt: string | null;
    /** Body words, when the brand knows the body. */
    words: number | null;
    clicks: number;
    impressions: number;
    position: number | null;
    topQuery: string;
    /** Distinct Search Console queries the post shows for. */
    queries: number;
    /** Cannibalization: queries where another page also ranks (strongest overlap first, max 5). */
    overlaps: SeoCleanupOverlap[];
    /** Number of the post's queries where another page also ranks. */
    cannibalizationHits: number;
    /** Share of the post's impressions on queries where a stronger page ranks (0-1). */
    overlapShare: number;
    thin: boolean;
    action: SeoCleanupAction;
    /** merge only: the stronger page that gets the 301. */
    mergeInto: string | null;
    /** One plain sentence: why this action. */
    reason: string;
};
type SeoCannibalizationRow = SeoCannibalizationHit & {
    /** Page with the most clicks (then impressions) for the query: the one to keep. */
    keep: string;
    /** Page kinds, by url, so Staff sees blog vs service pages. */
    kinds: Record<string, SeoPageKind>;
    /** Same id as the Engine ticket. */
    id: string;
};
type SeoContentCleanup = {
    version: typeof SEO_CONTENT_CLEANUP_VERSION;
    computedAt: string;
    thresholds: SeoCleanupThresholds;
    rows: SeoCleanupRow[];
    counts: Record<SeoCleanupAction, number>;
    /** Queries where 2+ pages rank (any page kind), biggest first. */
    cannibalization: SeoCannibalizationRow[];
    note: string;
};
/** Words in a body (markdown or HTML): tags and markdown noise stripped first. */
declare function countWords(body: string | null | undefined): number;
/** Origin to turn a bare path into a full URL ("sc-domain:x.com" → https://x.com). */
declare function originFromSiteUrl(siteUrl: string | null | undefined): string;
/** Cleanup ticket id: the action (and merge target) is part of it, so a changed recommendation is a new ticket. */
declare function cleanupTicketId(page: string, action: SeoCleanupAction, mergeInto?: string | null): string;
declare function cannibalizationTicketId(query: string): string;
/**
 * Builds the cleanup table for old blog posts plus the cannibalization list.
 * `posts` are the brand's blog posts (the same list the classifier gets): old posts with no Search
 * Console rows are listed too when the brand marks the URL as the live one (`listed`).
 */
declare function buildContentCleanup(input: {
    /** 16-month query x page rows (any order, repeats are merged). */
    queryPageRows: SeoQueryPageRow[];
    classify: (url: string) => SeoPageKind;
    posts?: SeoBlogPostRef[] | null;
    siteUrl?: string;
    options?: SeoCleanupOptions;
    now?: Date;
}): SeoContentCleanup;
type SeoCleanupTicket = SeoFixTicket & {
    cleanupAction?: SeoCleanupAction;
    query?: string;
};
/**
 * Cleanup rows and cannibalization hits as Engine fix tickets (source gsc) for the PLAT-598 approve path.
 * Apply never acts on them by itself: redirects go into code in a PR, noindex is set by a person.
 * Caps keep the Engine's ticket list usable: merges and noindex first, then the busiest keep rows.
 */
declare function contentCleanupTickets(cleanup: Pick<SeoContentCleanup, 'rows' | 'cannibalization' | 'thresholds'> | null | undefined, opts?: {
    now?: string;
    /** Where this site's redirects live in code, e.g. "web/lib/legacy-blog-redirects.ts". */
    redirectsFile?: string;
    /** Max cleanup tickets (default 25) and cannibalization tickets (default 10). */
    limit?: number;
    cannibalizationLimit?: number;
}): SeoCleanupTicket[];
/**
 * Programmatic templates (comparison, location pages): words each page has that the template does not.
 * A 5-word shingle that appears on at least `sharedShare` of the pages is template text. A page passes
 * when it has at least `minUniqueWords` words outside template shingles (playbook #17, #18).
 */
declare function templateUniqueContent(pages: {
    url: string;
    text: string;
}[], opts?: {
    minUniqueWords?: number;
    sharedShare?: number;
    shingle?: number;
}): {
    url: string;
    words: number;
    uniqueWords: number;
    ok: boolean;
}[];

/**
 * PLAT-627: freshness signals (playbook #16, #29).
 *
 * - Visible dates: "Published <Month D, YYYY>" and "Updated <Month D, YYYY>" labels from a real
 *   content-modified date (frontmatter, CMS save, or the source file's last commit), never the build
 *   date. JSON-LD dateModified uses the same value, so the two always match.
 * - "As of <Month YYYY>" stamps for numbers quoted on a page (prices, counts).
 * - Sitemap lastmod: the newest real content date of a URL's sources; `staleContentDates` lets a
 *   brand test fail when a committed date is older than the last commit to its sources.
 * - Refresh reminders: non-blog pages not updated in 90 days (pricing and comparison pages in 30),
 *   read from the brand's own sitemap lastmod, stored on the refresh plan and turned into
 *   approve-first Engine tickets (issue `page_stale`). Nothing edits a page from here.
 *
 * Pure except `fetchSitemapPageDates`, which only reads public sitemap XML.
 */

/** `YYYY-MM-DD` (UTC day) from an ISO date, timestamp or Date; null when it is not a real date. */
declare function contentDay(value: string | Date | null | undefined): string | null;
/** "December 1, 2026" (the visible date format for Published / Updated). Empty for a bad date. */
declare function formatContentDate(value: string | Date | null | undefined): string;
/** "December 2026" (the "as of" format for quoted numbers). Empty for a bad date. */
declare function formatAsOfMonth(value: string | Date | null | undefined): string;
/** "as of December 2026" for a number quoted on a page. Empty for a bad date. */
declare function asOfLabel(value: string | Date | null | undefined): string;
/** The newest real day among the inputs (bad and missing values are skipped). */
declare function newestContentDay(...values: Array<string | Date | null | undefined>): string | null;
type SeoContentDates = {
    /** `YYYY-MM-DD`, or null when unknown. */
    published: string | null;
    /** `YYYY-MM-DD` only when the content changed on a later day than it was published; else null. */
    modified: string | null;
    publishedLabel: string;
    /** "Updated December 1, 2026", or '' when there is no later real edit. */
    updatedLabel: string;
    /** The value for JSON-LD dateModified: the modified day, else the published day. */
    dateModified: string | null;
};
/**
 * Visible labels and the JSON-LD dateModified from one pair of real dates, so the page text and the
 * structured data cannot disagree. `modified` earlier than or equal to `published` (same day) is not
 * an update. Pages with no publish date pass only `modified`.
 */
declare function contentDates(input: {
    published?: string | Date | null;
    modified?: string | Date | null;
}): SeoContentDates;
/** One committed content date and the source files it stands for (sitemap tables, page date tables). */
type SeoContentDateEntry = {
    key: string;
    date: string;
    sources: string[];
};
/**
 * Entries whose committed date is older than the last commit to their sources. `gitDay` returns the
 * author day (`git log -1 --format=%as -- <sources>`) or null when git cannot say (no repo, shallow
 * clone, untracked file); those are skipped. A brand test runs this so a content edit that forgets to
 * move its date fails before merge.
 */
declare function staleContentDates(entries: SeoContentDateEntry[], gitDay: (sources: string[]) => string | null): {
    key: string;
    date: string;
    gitDate: string;
    sources: string[];
}[];
/**
 * Commits that change a page's source without changing what it says (a date label, a refactor, a
 * vendored package) carry this marker in the message; the git check skips them, so a page date does
 * not have to move for a non-content edit.
 */
declare const CONTENT_DATE_NEUTRAL_MARKER = "[content-date-neutral]";
/**
 * `git` arguments for the author day of the last content commit to `sources` (marker commits
 * skipped). Run with `execFileSync('git', gitContentDayArgs(sources), { cwd })`; treat a shallow
 * clone (`git rev-parse --is-shallow-repository` = true) or an error as unknown.
 */
declare function gitContentDayArgs(sources: string[]): string[];
type SeoPageDate = {
    url: string;
    modifiedAt: string | null;
};
/** `<url>` rows of a urlset (loc + lastmod day) and `<sitemap>` locs of a sitemap index. */
declare function parseSitemapXml(xml: string): {
    pages: SeoPageDate[];
    sitemaps: string[];
};
/**
 * Reads `<site>/sitemap.xml` (and up to `maxSitemaps` child sitemaps of an index) and returns each
 * URL with its lastmod day. Fails soft: a blocked or missing sitemap gives `ok: false` and no pages,
 * so the plan still builds. Read only.
 */
declare function fetchSitemapPageDates(opts: {
    siteUrl: string;
    /** Default `<origin>/sitemap.xml`. */
    sitemapUrl?: string;
    fetchImpl?: typeof fetch;
    maxSitemaps?: number;
    timeoutMs?: number;
}): Promise<{
    ok: boolean;
    sitemapUrl: string;
    pages: SeoPageDate[];
    error?: string;
}>;
type SeoFreshnessKind = 'pricing' | 'comparison' | 'page';
/** Days before a non-blog page is due a refresh (Rob, 11/30 audit: 90, pricing and comparison 30). */
declare const SEO_FRESHNESS_DAYS: Record<SeoFreshnessKind, number>;
declare const SEO_FRESHNESS_KIND_LABELS: Record<SeoFreshnessKind, string>;
/** Pricing and comparison pages are refreshed every 30 days; every other non-blog page every 90. */
declare function freshnessKind(url: string): SeoFreshnessKind;
type SeoFreshnessRow = {
    page: string;
    kind: SeoFreshnessKind;
    /** Sitemap lastmod day, or null when the sitemap gives none. */
    modifiedAt: string | null;
    ageDays: number | null;
    dueDays: number;
    /** Days past due (0 on the due day); null when there is no date. */
    overdueDays: number | null;
};
type SeoFreshness = {
    computedAt: string;
    /** Where the dates came from. */
    source: 'sitemap';
    sitemapUrl: string;
    /** False when the sitemap could not be read (blocked, missing); rows is then empty. */
    ok: boolean;
    error?: string;
    /** Non-blog URLs checked. */
    checked: number;
    days: Record<SeoFreshnessKind, number>;
    /** Due or undated non-blog pages, most overdue first (undated last). */
    rows: SeoFreshnessRow[];
};
/**
 * Non-blog pages due a refresh: last modified more than 90 days ago (pricing and comparison pages
 * 30), plus pages with no lastmod at all (the sitemap should carry one). Blog posts never enter, per
 * the data signal rule; old posts go to the cleanup table instead.
 */
declare function buildFreshnessReminders(input: {
    pages: SeoPageDate[];
    classify: (url: string) => SeoPageKind;
    now?: Date;
    days?: Partial<Record<SeoFreshnessKind, number>>;
    sitemapUrl?: string;
    ok?: boolean;
    error?: string;
    limit?: number;
}): SeoFreshness;
declare const PAGE_STALE_ISSUE_ID = "page_stale";
/**
 * Refresh reminders as Engine fix tickets (source gsc, issue `page_stale`) on the PLAT-598 approve
 * path. One ticket per dated overdue page, most overdue first (default 10). The ticket asks for a
 * real refresh; the page's date moves only when its content does. Same page gives the same id.
 */
declare function freshnessTickets(freshness: SeoFreshness | null | undefined, opts?: {
    now?: string;
    limit?: number;
}): SeoFixTicket[];

/**
 * PLAT-620: refresh-first SEO. Each workspace gets a stage (build or refresh), a refresh queue of
 * non-blog pages that already rank, a list of old blog posts for the cleanup card, and a gate that
 * stops the weekly writer from creating a new post for a query a page already answers.
 *
 * Stage rule (Rob, 11/30 SEO audit):
 * - Build mode: the site is under ~3 months old in Search Console, or its NON-BLOG pages get under
 *   ~1,000 impressions a month. New narrow posts, foundations, off-site mentions.
 * - Refresh mode: everything else. Refresh non-blog pages at positions 4-20, high-impression / low-CTR
 *   pages, 8+ word and vs / alternatives queries. New posts only when no page answers a searched query.
 *
 * Data signal rule (Rob t1276u): the mode threshold and the refresh queue use NON-BLOG pages only
 * (service, location, product and comparison pages). Blog posts never enter either. Blog posts from
 * before the new blog creator are listed for the thin/overlap cleanup card instead.
 *
 * Pure: the brand passes the Search Console rows and its blog URLs; nothing here fetches or writes.
 */

declare const SEO_REFRESH_PLAN_VERSION: "seo-refresh-plan.v1";
type SeoStageMode = 'build' | 'refresh';
type SeoStageThresholds = {
    /** Below this site age (days since first Search Console impression, or launch), build mode. */
    minSiteAgeDays: number;
    /** Below this many impressions on non-blog pages in the last 28 days, build mode. */
    minMonthlyNonBlogImpressions: number;
};
declare const SEO_STAGE_THRESHOLDS: SeoStageThresholds;
/**
 * The day the new blog creator (blog-draft.v1 writer, weekly client drafts BR-111) started writing.
 * Blog posts published before it are "old blog posts" for the cleanup card. Per workspace override:
 * `newCreatorSince`.
 */
declare const NEW_BLOG_CREATOR_SINCE = "2026-10-15";
/** Path prefixes that are blog content on our sites. WordPress posts at the root come from `blogUrls`. */
declare const DEFAULT_BLOG_PATH_PREFIXES: string[];
/** 8 or more words (playbook: long, specific queries are the ones AI answers quote). */
declare const LONG_QUERY_RE: RegExp;
/**
 * Comparison queries (playbook #3): "x vs y", "x alternatives", "x compared to y", "x competitors".
 * The playbook text is not in the repo; this is the one place to change it.
 */
declare const VS_QUERY_RE: RegExp;
declare const isLongQuery: (query: string) => boolean;
declare const isVsQuery: (query: string) => boolean;
declare const isQuestionQuery: (query: string) => boolean;
type SeoPageKind = 'non_blog' | 'blog_new' | 'blog_legacy';
/** A blog post the brand knows about: its URL (or path) and, when known, when it was published. */
type SeoBlogPostRef = {
    url: string;
    publishedAt?: string | null;
    /** Written by the new blog creator. */
    newCreator?: boolean;
    /** PLAT-628: post title and body word count for the cleanup table, when the brand has the body. */
    title?: string | null;
    words?: number | null;
    /** PLAT-628: this URL is the live one; list the post in cleanup even with no Search Console rows. */
    listed?: boolean;
};
type SeoPageClassifyContext = {
    blogPathPrefixes?: string[];
    /** Every blog post the brand has (WordPress posts may live at the root, so the path alone is not enough). */
    blogPosts?: SeoBlogPostRef[];
    /** ISO date; blog posts published before it are old. Default NEW_BLOG_CREATOR_SINCE. */
    newCreatorSince?: string;
};
/** host + path without the trailing slash, lower case: the join key between GSC and the brand's lists. */
declare function seoPageKey(url: string): string;
/** Builds a page classifier once per plan (the blog list becomes a lookup). */
declare function seoPageClassifier(ctx?: SeoPageClassifyContext): (url: string) => SeoPageKind;
type SeoStage = {
    mode: SeoStageMode;
    /** One line for Staff: why this mode. */
    reason: string;
    thresholds: SeoStageThresholds;
    siteAgeDays: number | null;
    /** Impressions on non-blog pages in the last 28 days (the "per month" signal). */
    nonBlogMonthlyImpressions: number;
    /** Blog impressions in the same window, shown so Staff can see what was left out. */
    blogMonthlyImpressions: number;
};
/** Picks build or refresh mode from site age and non-blog impressions. */
declare function selectSeoStage(input: {
    /** Earliest of launch date and first Search Console impression (ISO). Unknown means "old enough". */
    firstSeenAt?: string | null;
    /** Page rows for the last 28 days (any order). */
    pageRows: {
        page: string;
        impressions: number;
    }[];
    classify: (url: string) => SeoPageKind;
    now?: Date;
    thresholds?: Partial<SeoStageThresholds>;
}): SeoStage;
type SeoRefreshReason = 'position_4_20' | 'low_ctr' | 'long_query' | 'vs_query';
declare const SEO_REFRESH_REASON_LABELS: Record<SeoRefreshReason, string>;
type SeoRefreshQueueRow = {
    page: string;
    query: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
    reasons: SeoRefreshReason[];
};
type SeoLegacyBlogRow = {
    page: string;
    clicks: number;
    impressions: number;
    position: number;
    topQuery: string;
};
type SeoRefreshQueueOptions = {
    /** Rows under this many impressions (over the whole window) are noise. Default 10. */
    minImpressions?: number;
    /** "High impressions" for the low-CTR rule. Default 200 over the window. */
    lowCtrMinImpressions?: number;
    /** Low CTR = under this share of the expected CTR for the position. Default 0.5. */
    lowCtrShare?: number;
    /** Rows kept in the queue. Default 100. */
    limit?: number;
};
/** Rough organic CTR by position (page 1 curve). Used only to call a CTR "low" for its position. */
declare function expectedCtrForPosition(position: number): number;
type SeoQueryPageRow = {
    query: string;
    page: string;
    clicks: number;
    impressions: number;
    ctr?: number;
    position: number;
};
type Row = SeoQueryPageRow;
/** Reasons a non-blog query/page row belongs in the refresh queue (empty = not queued). */
declare function refreshReasons(row: Row, opts?: SeoRefreshQueueOptions): SeoRefreshReason[];
/** Merges repeat (query, page) rows: sums clicks and impressions, impression-weights position. */
declare function mergeQueryPageRows(rows: Row[]): Row[];
/**
 * The refresh queue (non-blog pages only) and the old-blog list for the cleanup card.
 * Blog posts written by the new creator are in neither: they are not refreshed here and not cleaned up.
 */
declare function buildRefreshQueue(rows: Row[], classify: (url: string) => SeoPageKind, opts?: SeoRefreshQueueOptions): {
    queue: SeoRefreshQueueRow[];
    legacyBlog: SeoLegacyBlogRow[];
};
/** Queries some page already answers: it ranks in the top 20 for the exact query (any page, blog included). */
declare function answeredQueries(rows: Row[], maxPosition?: number): string[];
type SeoRefreshPlan = {
    version: typeof SEO_REFRESH_PLAN_VERSION;
    computedAt: string;
    siteUrl: string;
    /** The Search Console window the queue was built from (16 months by default). */
    window: {
        months: number;
        startDate: string;
        endDate: string;
        rows: number;
        truncated?: boolean;
    };
    stage: SeoStage;
    queue: SeoRefreshQueueRow[];
    /** Old blog posts (before the new creator), for the thin/overlap cleanup card. Never refreshed here. */
    legacyBlog: SeoLegacyBlogRow[];
    newCreatorSince: string;
    /** Normalized queries a page already ranks for (top 20). The writer gate reads this. */
    answered: string[];
    /** PLAT-625: this week's Search Console internal link pass (preview rows Staff approves). */
    linkPass?: SeoLinkPass;
    /** PLAT-628: old blog posts with a keep / merge / noindex recommendation, plus cannibalization hits. */
    cleanup?: SeoContentCleanup;
    /** PLAT-627: non-blog pages not updated in 90 days (pricing / comparison 30), from the sitemap lastmod. */
    freshness?: SeoFreshness;
};
/** Builds the stored plan from one 16-month query+page pull and the last 28 days of page rows. */
declare function buildSeoRefreshPlan(input: {
    siteUrl: string;
    window: {
        months?: number;
        startDate: string;
        endDate: string;
        truncated?: boolean;
    };
    queryPageRows: Row[];
    /** Page rows for the last 28 days (stage threshold). */
    pageRows28d: {
        page: string;
        impressions: number;
    }[];
    firstSeenAt?: string | null;
    classify?: SeoPageClassifyContext;
    thresholds?: Partial<SeoStageThresholds>;
    queue?: SeoRefreshQueueOptions;
    /** Cap on stored answered queries (the plan lives in a JSON bundle). Default 5,000. */
    answeredLimit?: number;
    /** PLAT-625: last 28 days of query x page rows (current positions for the link pass). */
    recentQueryPageRows?: Row[] | null;
    /** PLAT-625: links applied before (anchors never reused, positions re-checked). */
    linkLog?: SeoLinkLogEntry[] | null;
    linkPass?: SeoLinkPassOptions;
    /** PLAT-628: thin / overlap thresholds for the old-blog cleanup table. */
    cleanup?: SeoCleanupOptions;
    /** PLAT-627: the brand's sitemap URLs with their lastmod (`fetchSitemapPageDates`). Omit to skip. */
    pageDates?: {
        ok: boolean;
        sitemapUrl?: string;
        pages: SeoPageDate[];
        error?: string;
    } | null;
    freshnessDays?: Partial<Record<SeoFreshnessKind, number>>;
    now?: Date;
}): SeoRefreshPlan;
/**
 * The weekly writer's gate. Build mode (or no plan yet): every idea may become a new post.
 * Refresh mode: only queries no page answers yet; the rest belong in the refresh queue.
 */
declare function newPostAllowed(query: string, plan: Pick<SeoRefreshPlan, 'stage' | 'answered'> | null | undefined): boolean;
/** Filters content ideas through `newPostAllowed` (keeps the input order). */
declare function gateNewPostIdeas<T extends {
    query: string;
}>(ideas: T[], plan: Pick<SeoRefreshPlan, 'stage' | 'answered'> | null | undefined): T[];
type SeoPageRefreshDraft = {
    /** Draft-only. A person approves it; nothing publishes from here. */
    status: 'draft';
    page: string;
    title: string;
    h1: string;
    /** The exact searched question, used as an H2. */
    question: string;
    /**
     * Two sentences; the first carries one concrete fact from the brand kit. Empty when the kit gave no
     * fact (PLAT-1071): there is no placeholder, and the change fails closed in preflight
     * (seo.facts-sourced: not measured) instead of waiting for a person to type one.
     */
    answer: string;
    fact: string | null;
    /** True when the kit gave no fact: the refresh is held by seo.facts-sourced until the kit has one. */
    needsFact: boolean;
    /** The page's own queries the rewrite was built from (most impressions first). */
    sourceQueries: string[];
};
/** True when the text holds a concrete fact: a number, price, percentage, year or duration. */
declare function hasConcreteFact(text: string): boolean;
/**
 * Exactly two sentences and at least one concrete fact (a number, price, date or duration).
 * Preflight for refresh drafts (PLAT-618 rule: generated content hard-fails, then retries).
 */
declare function checkRefreshAnswer(answer: string): {
    ok: true;
} | {
    ok: false;
    reason: string;
};
/**
 * Draft a refresh for one queued page from its own Search Console queries: title and H1 rewritten
 * from the top queries, the exact question as an H2, and a 2-sentence answer with one concrete fact.
 * `facts` are the brand kit's approved proof and offers (kitApprovedFacts); the first one with a number is used.
 */
declare function draftPageRefresh(input: {
    page: string;
    /** Rows for this page (any reason); the page's own queries. */
    rows: {
        query: string;
        impressions: number;
        position?: number;
    }[];
    brandName?: string;
    facts?: string[];
}): SeoPageRefreshDraft;
declare const PAGE_REFRESH_ISSUE_ID = "page_refresh";
/**
 * Refresh drafts as Engine fix tickets (source gsc, issue `page_refresh`), so they go through the
 * PLAT-598 approve / Apply path. Same page always gives the same id; nothing applies on its own.
 * One ticket per page, top `limit` pages by queued impressions (default 5).
 */
declare function refreshDraftTickets(plan: Pick<SeoRefreshPlan, 'stage' | 'queue'>, opts?: {
    brandName?: string;
    facts?: string[];
    limit?: number;
    now?: string;
}): {
    tickets: SeoFixTicket[];
    drafts: SeoPageRefreshDraft[];
};

/**
 * PLAT-626: Markdown versions of public pages for AI search.
 *
 * The Markdown is converted from the page's own rendered HTML (its <main>), so the two never
 * drift: there is no second copy of the content to keep in sync. Edge-safe (no Node APIs).
 */
/** Header a brand's /md route sends when it fetches the HTML page, so the rewrite never loops. */
declare const MARKDOWN_FETCH_HEADER = "x-hskrg-markdown-fetch";
/** Content type for Markdown responses. */
declare const MARKDOWN_CONTENT_TYPE = "text/markdown; charset=utf-8";
/** `/` → `/index.md`, `/pricing` → `/pricing.md`, `/blog/x/` → `/blog/x.md`. */
declare function markdownPathFor(path: string): string;
/**
 * `/pricing.md` → `/pricing`, `/index.md` → `/`. Null for anything that is not a plain page path
 * (no `..`, no double slashes, no file extension before `.md`).
 */
declare function pagePathFromMarkdownPath(mdPath: string): string | null;
/** True when an Accept header prefers Markdown over HTML. */
declare function wantsMarkdown(accept: string | null | undefined): boolean;
/**
 * Where a request should be rewritten to serve Markdown (`/md/...` by default), or null.
 * Handles `/<path>.md` and `Accept: text/markdown` on a page path. The internal fetch header
 * always returns null so the route's own HTML fetch is never rewritten again.
 */
declare function markdownRewritePath(input: {
    pathname: string;
    accept?: string | null;
    internalFetch?: boolean;
    prefix?: string;
}): string | null;
/** `/md/index` → `/`, `/md/blog/x` → `/blog/x`. */
declare function pagePathFromRewrite(segments: string[] | undefined): string;
declare function decodeHtmlEntities(text: string): string;
/**
 * React streaming puts resolved Suspense content in `<div hidden id="S:n">` after the shell and
 * swaps it in with script. Put it back where the boundary is so the Markdown matches what a
 * visitor sees.
 */
declare function inlineStreamedBoundaries(html: string): string;
type HtmlToMarkdownOptions = {
    /** Origin used to make relative links absolute (e.g. https://www.onpavilion.com). */
    origin?: string;
};
/**
 * Convert page HTML to Markdown. Uses <main> when present (site nav, footer, forms, scripts and
 * hidden/aria-hidden elements are dropped). Text, headings, links, lists, tables and emphasis
 * come through as written; nothing is added.
 */
declare function htmlToMarkdown(html: string, opts?: HtmlToMarkdownOptions): string;
type MarkdownDocInput = {
    title?: string | null;
    url: string;
    description?: string | null;
    body: string;
};
/** Front matter (title, canonical HTML URL, description) followed by the page body. */
declare function renderMarkdownDoc(input: MarkdownDocInput): string;
/** Title, description and canonical from a page's <head>. */
declare function pageHeadFacts(html: string): {
    title: string | null;
    description: string | null;
    canonical: string | null;
};
/** Full Markdown document for a page's HTML: head facts + converted <main>. */
declare function markdownFromHtmlPage(html: string, input: {
    url: string;
    origin?: string;
}): string;
/**
 * Shared /md route body: fetch the HTML page from the same origin (with the internal header so
 * middleware does not rewrite it again) and return it as Markdown. 404 when the page is not 200
 * HTML, so an unknown path never gets a Markdown twin.
 */
declare function serveMarkdownForPage(input: {
    origin: string;
    path: string;
    fetchImpl?: typeof fetch;
    cacheControl?: string;
}): Promise<Response>;

/**
 * PLAT-1067 (SEO PR1, plan on PLAT-1062): the SEO kill switch and the site-write pause. Same shape as the
 * Social switch (@hskrg/social production-switch.ts, PLAT-960 / PLAT-876).
 *
 * SEO_PRODUCTION_ENABLED: FAIL CLOSED. SEO production (every generation and spend path: the SEO crons,
 * DataForSEO, OpenAI and Gemini calls, Search Console / GA4 data pulls and paid crawls) runs only when the
 * value is exactly "true" (lower case, nothing around it: "TRUE", " true" and "true\n" are OFF). Missing,
 * empty, any other value, or an environment that cannot be read means OFF. Deploying this stops SEO
 * production with no env change; setting the env to "true" resumes it with nothing to undo.
 *
 * SEO_SITE_WRITES_PAUSED: FAIL SAFE toward paused. Everything that LEAVES our systems (CMS / MainWP writes,
 * the Search Console sitemap submit, IndexNow pings, PR creation) is allowed only when the value is exactly
 * "false". Missing, empty, "true", "FALSE", " false", "0" or an unreadable env all mean PAUSED. So turning
 * production on later still writes nothing to a site until someone sets SEO_SITE_WRITES_PAUSED=false on purpose.
 *
 * Undo / restore stays allowed under both flags (like Social's Buffer delete): it puts back what we wrote
 * and sends nothing new, and a change made before the stop must still be reversible.
 *
 * When off or paused, every entry point returns before it claims, changes or sends anything; the deep
 * functions refuse with SeoProductionDisabledError / SeoSiteWritesPausedError as a backstop. Neither flag can
 * let anything past a check; they only stop. Browser-safe: no node imports, and `process` may be undefined.
 */
declare const SEO_PRODUCTION_ENV = "SEO_PRODUCTION_ENABLED";
/** The one log line per skipped run. */
declare const SEO_PRODUCTION_OFF_LOG = "seo production off: SEO_PRODUCTION_ENABLED not true";
/** The Staff banner text. */
declare const SEO_PRODUCTION_OFF_BANNER = "SEO production off";
/** HTTP status an SEO endpoint answers with while off or paused (so a caller can tell it from an error). */
declare const SEO_PAUSED_HTTP_STATUS = 423;
declare const SEO_PRODUCTION_OFF_CODE = "seo_production_off";
declare const SEO_SITE_WRITES_PAUSED_ENV = "SEO_SITE_WRITES_PAUSED";
/** The one log line per skipped write. */
declare const SEO_SITE_WRITES_PAUSED_LOG = "seo site writes paused: SEO_SITE_WRITES_PAUSED is not \"false\"";
declare const SEO_SITE_WRITES_PAUSED_BANNER = "SEO site writes paused";
declare const SEO_SITE_WRITES_PAUSED_CODE = "seo_site_writes_paused";
type Env = Record<string, string | undefined>;
/** True only when SEO_PRODUCTION_ENABLED is exactly "true" (no trim, no case folding). Fail closed. */
declare function isSeoProductionEnabled(env?: Env | null): boolean;
/** True unless SEO_SITE_WRITES_PAUSED is exactly "false" (no trim, no case folding). Fail safe: paused. */
declare function isSeoSiteWritesPaused(env?: Env | null): boolean;
/** Thrown by the deep generation / spend functions while SEO production is off. */
declare class SeoProductionDisabledError extends Error {
    readonly code = "seo_production_off";
    readonly paused = true;
    readonly status = 423;
    readonly banner = "SEO production off";
    constructor(where: string);
}
/** Thrown by the deep site-write functions (CMS, sitemap submit, IndexNow, PR) while site writes are paused. */
declare class SeoSiteWritesPausedError extends Error {
    readonly code = "seo_site_writes_paused";
    readonly paused = true;
    readonly siteWritesPaused = true;
    readonly status = 423;
    readonly banner = "SEO site writes paused";
    constructor(where: string);
}
declare function isSeoProductionDisabledError(err: unknown): err is SeoProductionDisabledError;
declare function isSeoSiteWritesPausedError(err: unknown): err is SeoSiteWritesPausedError;
/** Either stop error (production off or site writes paused): answer 423 with its banner, never 500. */
declare function isSeoPausedError(err: unknown): err is SeoProductionDisabledError | SeoSiteWritesPausedError;
/**
 * The gate for an entry point: false (and one log line) while SEO production is off. Use it at the very top,
 * before any read, claim, status change or vendor call: `if (!seoProductionGate('buyer-questions cron')) return ...`.
 */
declare function seoProductionGate(where: string, opts?: {
    env?: Env | null;
    log?: (line: string) => void;
}): boolean;
/** Backstop for deep generation / spend functions: throws SeoProductionDisabledError while off. */
declare function assertSeoProductionEnabled(where: string, env?: Env | null): void;
type SeoSiteWriteOpts = {
    env?: Env | null;
    /** An undo / restore of a change we made: allowed while off or paused (it sends nothing new). */
    undo?: boolean;
    log?: (line: string) => void;
};
/**
 * The gate for a site-write entry point (a ping, a sitemap submit, a CMS write, a PR): false (and one log line)
 * unless production is on AND site writes are live. An undo / restore always passes.
 */
declare function seoSiteWriteGate(where: string, opts?: SeoSiteWriteOpts): boolean;
/**
 * Backstop for deep site-write functions. Throws SeoProductionDisabledError while production is off, then
 * SeoSiteWritesPausedError while site writes are paused. An undo / restore (`{ undo: true }`) always passes.
 */
declare function assertSeoSiteWriteAllowed(where: string, opts?: Omit<SeoSiteWriteOpts, 'log'>): void;
type SeoProductionStatus = {
    seoProduction: 'on' | 'off';
    siteWrites: 'paused' | 'live';
    /** Staff banner: null only when production is on and site writes are live. */
    banner: string | null;
};
/** What a Staff page or the ops route shows (the server reads the env and sends this to the client). */
declare function seoProductionStatus(env?: Env | null): SeoProductionStatus;
/** The 423 body an SEO endpoint answers with when a stop error reaches it. */
declare function seoPausedBody(err: SeoProductionDisabledError | SeoSiteWritesPausedError): {
    error: string;
    code: string;
    paused: true;
    banner: string;
};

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

export { AI_ASSISTANTS_CHANNEL, AI_ASSISTANT_SOURCES, AI_PROMPT_FIELD, AI_SEARCH_BOT_USER_AGENTS, AI_TRAINING_BOT_USER_AGENTS, AI_VISIBILITY_EMPTY_COPY, type AeoBreadcrumbCrumb, type AeoFaqItem, type AeoHowToStep, type AeoLocalBusinessInput, type AeoPostalAddress, type AeoServiceInput, type AiAssistantId, type AiAssistantSource, type AiCitationSource, type AiVisibilityCitation, type AiVisibilityState, BUYER_ENGINES, BUYER_ENGINE_LABELS, BUYER_HISTORY_KEPT, BUYER_QUESTION_LIMIT, BUYER_QUESTION_MAX_CHARS, BUYER_RUNS_KEPT, type BacklinkDiffOptions, type BrandFacts, type BuyerAnswerRow, type BuyerAnswerStatus, type BuyerEngine, type BuyerHistoryPoint, type BuyerQuestion, type BuyerQuestionState, type BuyerRunSummary, type BuyerTrackerStatus, type BuyerUncheckedReason, type BuyerWorkItem, CITED_URLS_KEPT, CONTENT_DATE_NEUTRAL_MARKER, type CannibalizationOptions, type CitationProvider, type CitedUrl, type CitedUrlKind, type ClientReportInput, type ClusterKeywordInput, type ClusterUrlHint, type CompetitorSurgeOptions, type CompleteJson, type CompleteText, type ContentBriefInput, DEFAULT_BLOG_PATH_PREFIXES, DEFAULT_GSC_QUERY_EXCLUSIONS, DFS_LLM_DEFAULT_MODELS, DFS_LLM_PATHS, DFS_SERP_AI_PATH, type EngineAdapter, type EngineAnswer, type FcwAeoPackInput, type FixTicketOptions, GA4_DIGEST_MAX_AGE_DAYS, GA4_SCOPES, GSC_CANNIBALIZATION_ISSUE_ID, GSC_HISTORY_MONTHS, GSC_INTERNAL_LINK_ISSUE_ID, GSC_MAX_ROWS_PER_REQUEST, GSC_SCOPES, type Ga4AiReferrals, type Ga4DigestDimensionRow, type Ga4DigestTraffic, type Ga4Property, type Ga4Snapshot, type Ga4Totals, type Ga4Window, type GeoCitationProbe, type GeoCitationProbeWithProvider, type GeoCitationStatus, type GscCoverageBucket, type GscDay, type GscInspection, type GscPageRow, type GscPartialPageRow, type GscQueryPageApiRow, type GscQueryPageHistoryRow, type GscQueryPageRow, type GscQueryRow, type GscQueryTotals, type GscSitemap, type GscSnapshot, type HtmlToMarkdownOptions, INDEXNOW_KEY_ENV, type IndexNowPingInput, type IndexNowPingResult, type InternalLinkOptions, LEGACY_BLOG_CLEANUP_ISSUE_ID, LONG_QUERY_RE, type LinkDraft, type LinkablePage, type LlmsFaq, type LlmsPositioning, type LlmsTxtInput, type LlmsUrl, MARKDOWN_CONTENT_TYPE, MARKDOWN_FETCH_HEADER, type MarkdownDocInput, type MarketingRobotsInput, NEW_BLOG_CREATOR_SINCE, PAGE_REFRESH_ISSUE_ID, PAGE_STALE_ISSUE_ID, type ProbeBrandCitationInput, type ProbeCitationsAcrossProvidersInput, type RankPoint, type ReferringDomain, type ReportQueryRow, type RobotsRule, type RunBuyerQuestionsInput, SEO_CHANGE_STATES, SEO_CLEANUP_ACTION_LABELS, SEO_CLEANUP_THRESHOLDS, SEO_CONTENT_CLEANUP_VERSION, SEO_FRESHNESS_DAYS, SEO_FRESHNESS_KIND_LABELS, SEO_LINK_PASS_DEFAULTS, SEO_LINK_PASS_VERSION, SEO_PAUSED_HTTP_STATUS, SEO_PRODUCTION_ENV, SEO_PRODUCTION_OFF_BANNER, SEO_PRODUCTION_OFF_CODE, SEO_PRODUCTION_OFF_LOG, SEO_PR_LANE_MIGRATION_FILE, SEO_PR_LANE_STATES, SEO_PR_LANE_TRANSITIONS, SEO_PULL_STALE_DAYS, SEO_REFRESH_PLAN_VERSION, SEO_REFRESH_REASON_LABELS, SEO_SITE_WRITES_PAUSED_BANNER, SEO_SITE_WRITES_PAUSED_CODE, SEO_SITE_WRITES_PAUSED_ENV, SEO_SITE_WRITES_PAUSED_LOG, SEO_STAGE_THRESHOLDS, type ScoredAnswer, type SeoAlert, type SeoAlertSeverity, type SeoBlogPostRef, type SeoCannibalizationRow, type SeoChangeState, type SeoCleanupAction, type SeoCleanupOptions, type SeoCleanupOverlap, type SeoCleanupRow, type SeoCleanupThresholds, type SeoCleanupTicket, type SeoContentCleanup, type SeoContentDateEntry, type SeoContentDates, type SeoFetch, type SeoFreshness, type SeoFreshnessKind, type SeoFreshnessRow, type SeoHealthState, type SeoLegacyBlogRow, type SeoLinkAction, type SeoLinkId, type SeoLinkLogEntry, type SeoLinkPass, type SeoLinkPassOptions, type SeoLinkPassRow, type SeoLinkPassTicket, type SeoLinkRecheck, type SeoLinkState, type SeoLinkView, type SeoPageClassifyContext, type SeoPageDate, type SeoPageKind, type SeoPageRefreshDraft, SeoProductionDisabledError, type SeoProductionStatus, type SeoQueryPageRow, type SeoRefreshPlan, type SeoRefreshQueueOptions, type SeoRefreshQueueRow, type SeoRefreshReason, type SeoSiteWriteOpts, SeoSiteWritesPausedError, type SeoStaffState, type SeoStage, type SeoStageMode, type SeoStageThresholds, type SerpInput, type SerpItemLike, type SerpResultLike, type StageBriefInput, type StagedBriefDraft, type TaskRoiInput, VS_QUERY_RE, type WhiteLabelReportOpts, aiAssistantForSource, aiAssistantFromVisit, aiReferralsFromRows, answeredQueries, applyBuyerRun, asOfLabel, assertSeoProductionEnabled, assertSeoSiteWriteAllowed, brandNamedIn, breadcrumbListJsonLd, buildAppNoIndexRobots, buildClientReport, buildContentBrief, buildContentCleanup, buildFreshnessReminders, buildGscLinkPass, buildLlmsFullTxt, buildLlmsTxt, buildMarketingRobots, buildRefreshQueue, buildSeoRefreshPlan, buyerWeekOverWeek, buyerWorkQueue, cannibalizationSeverity, cannibalizationTicketId, canonicalUrl, channelKey, checkRefreshAnswer, checkSeoHealth, checkSeoTableMap, classifyChannel, classifyCitedUrl, cleanupTicketId, clusterKeywords, clusterKeywordsWithModel, commonHeaders, communityBoardHqRobotsReport, competitorSurges, contentCleanupTickets, contentDates, contentDay, contentStems, countWords, decodeHtmlEntities, defaultMarketingDisallow, defaultSitemapFeedpath, detectCannibalization, dfsLlmTask, dfsSerpAiTask, diffBacklinks, draftPageRefresh, emptyAiVisibilityState, emptyBuyerQuestionState, estimateBuyerTrackerMonthlyUsd, expectedCtrForPosition, factFlags, faqPageJsonLd, fcwHomepageAeoPack, fetchGa4Snapshot, fetchGoogleEmail, fetchGscDaily, fetchGscFirstSeenDate, fetchGscIndexSample, fetchGscPages, fetchGscQueries, fetchGscQueryPageHistory, fetchGscQueryPages, fetchSitemapPageDates, filterGscQueryRows, fixTicketId, fixTicketsFromAudit, formatAsOfMonth, formatContentDate, freshnessKind, freshnessTickets, ga4DigestTraffic, gateNewPostIdeas, gitContentDayArgs, gscMonthsWindow, gscPropertyCandidates, gscPropertyMatchesDomain, gscSnapshot, hasConcreteFact, hash8, hostOf, howToJsonLd, htmlToMarkdown, indexNowKeyFileBody, inlineStreamedBoundaries, inspectGscUrl, isAiAssistantSource, isBuyerEngine, isLongQuery, isNotIndexedCoverage, isQuestionQuery, isSeoChangeState, isSeoPausedError, isSeoProductionDisabledError, isSeoProductionEnabled, isSeoSiteWritesPaused, isSeoSiteWritesPausedError, isValidIndexNowKey, isVsQuery, isoWeekKey, joinQueryPageRows, keywordIntent, linkPassId, linkPassSuggestions, linkPassTickets, linksFromWorkspace, listGa4Properties, listGscSitemaps, listGscSites, liveInspectionUrls, localBusinessJsonLd, logAppliedLinks, markdownFromHtmlPage, markdownPathFor, markdownRewritePath, mergeQueryPageRows, newPostAllowed, newSeoAlerts, newestContentDay, normalizeBuyerQuestions, normalizeIndexNowHost, normalizeQueryExclusions, normalizeSerpFeatures, normalizeSerpType, notConfiguredEngine, openAuditCount, originFromSiteUrl, pageHeadFacts, pagePathFromMarkdownPath, pagePathFromRewrite, parseBrandCitation, parseDfsLlmTask, parseDfsSerpAiTask, parseSitemapXml, pickAnchor, pickGa4Property, pickGscProperty, pingIndexNow, plainText, probeBrandCitation, probeCitationsAcrossProviders, publicAccountLabel, queryMatchesExclusion, rankMovement, recheckLinks, recordLinkChecks, refreshDraftTickets, refreshReasons, renderClientReportHtml, renderMarkdownDoc, resolveIndexNowKey, rollupCoverageStates, runBuyerQuestions, scoreBuyerAnswer, scoreGeo, selectSeoStage, seoAlertEmail, seoAlerts, seoChangesPrLaneMigrationSql, seoLinkState, seoPageClassifier, seoPageKey, seoPausedBody, seoPrLaneMayMove, seoProductionGate, seoProductionStatus, seoPullProblem, seoSiteWriteGate, serpItemTypes, serveMarkdownForPage, serviceJsonLd, slugify, sourceHost, stageBriefToDraft, staleContentDates, stemToken, submitGscSitemap, suggestInternalLinks, targetWordCount, taskRoi, templateUniqueContent, totalsFromQueryRows, uniqueStems, wantsMarkdown, weekOverWeekPct, words, writeBlogInputFromBrief };
