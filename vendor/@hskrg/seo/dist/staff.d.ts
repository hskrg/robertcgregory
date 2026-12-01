import * as react_jsx_runtime from 'react/jsx-runtime';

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
type GscPageRow = {
    page: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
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

/** Google Analytics 4, read-only (Admin API to find the property, Data API for reports). Fetch only. */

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
type GscCoverageBucket = {
    coverageState: string;
    count: number;
    urls: string[];
};
/** The stored result of one health run. */
type SeoHealthState = {
    checkedAt: string;
    alerts: SeoAlert[];
    /** Checks that could not run (missing connection, Google error). Shown, never emailed. */
    skipped: string[];
    ga4: Ga4Snapshot | null;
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

/** Each app's routes behind the shared SEO screen. Errors are thrown with a readable message. */
interface SeoStaffApi {
    load(): Promise<SeoStaffState>;
    /** Google consent URL for this brand's Search Console. */
    connectUrl(): Promise<string>;
    setProperty(siteUrl: string): Promise<SeoStaffState>;
    pull(): Promise<SeoStaffState>;
    disconnect(): Promise<SeoStaffState>;
    /** Run the Search Console and GA4 health check now. */
    checkHealth?(): Promise<SeoStaffState>;
    /**
     * Resubmit a sitemap feed to Google (same as GSC Indexing → Sitemaps → Submit).
     * Needs the full webmasters scope; reconnect once after that scope ships.
     */
    submitSitemap?(feedpath: string): Promise<SeoStaffState>;
}
/**
 * The one Staff SEO screen: connect Google Search Console, pick the property, pull the top queries.
 * `notice` and `error` carry the result of the Google consent redirect.
 */
declare function SeoStaff({ api, notice, error: initialError }: {
    api: SeoStaffApi;
    notice?: string | null;
    error?: string | null;
}): react_jsx_runtime.JSX.Element;

export { SeoStaff, type SeoStaffApi, type SeoStaffState };
