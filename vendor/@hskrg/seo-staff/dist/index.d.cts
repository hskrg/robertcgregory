import * as react_jsx_runtime from 'react/jsx-runtime';
import { ReactNode } from 'react';
import * as _hskrg_seo from '@hskrg/seo';
import { SeoLinkView, BrandFacts, AiVisibilityState, SeoFreshness, SeoRefreshPlan, SeoLinkPass, SeoContentCleanup } from '@hskrg/seo';

type SeoFixTicketStatus = 'open' | 'approved' | 'applied' | 'dismissed';
/** Mirrors @hskrg/contracts SeoFixApplyKind (desk badge + Approve gate). */
type SeoFixApplyKind = 'seo_only' | 'code_change';
type SeoFixTicketView = {
    id: string;
    title: string;
    proposedFix: string;
    url: string;
    status: SeoFixTicketStatus;
    severity?: string;
    issueId?: string;
    /** seo_only = Staff may Approve; code_change = wait for an engineer. */
    applyKind?: SeoFixApplyKind;
};
type SeoEngineView = {
    refreshedAt?: string;
    fixTickets: SeoFixTicketView[];
    /** PLAT-625: the week's Search Console link pass (preview table; rows are gsc_internal_link tickets). */
    linkPass?: _hskrg_seo.SeoLinkPass | null;
    /** PLAT-628: old blog cleanup table (rows are legacy_blog_cleanup / gsc_cannibalization tickets). */
    cleanup?: _hskrg_seo.SeoContentCleanup | null;
    clusters?: Array<{
        id: string;
        label: string;
        keywords: string[];
        gap?: boolean;
    }>;
    lastReport?: {
        period: string;
        gsc: {
            clicks: number;
            impressions: number;
            ctr: number;
        };
        auditsOpen: number;
    } | null;
};
type SeoAuditIssueView = {
    id: string;
    title: string;
    severity: 'error' | 'warning' | 'notice';
    count: number;
    urls: string[];
    howToFix?: string;
};
type SeoAuditOverviewView = {
    healthScore?: number;
    pagesCrawled?: number;
    issues: SeoAuditIssueView[];
    generatedAt?: string;
};
type SeoPsiSampleView = {
    sampledAt: string;
    url: string;
    performanceScore: number | null;
    lcpMs: number | null;
    cls: number | null;
    inpMs: number | null;
    error?: string;
};
type SeoTechnicalView = {
    overview: SeoAuditOverviewView | null;
    /** Free crawl raw counts when the brand still returns a full report. */
    reportSummary?: {
        pagesCrawled: number;
        onPageIssues: number;
        internal3xx?: number;
    } | null;
    lastPsi?: SeoPsiSampleView | null;
    dfsConfigured?: boolean;
    dfsTask?: {
        taskId: string;
        domain: string;
        pagesCrawled?: number;
        pagesInQueue?: number;
    } | null;
    notice?: string | null;
};
type SeoEngineLoadView = {
    engine: SeoEngineView | null;
    hasGsc: boolean;
    hasAudit: boolean;
    hasQueryPages?: boolean;
};
/**
 * Brand adapter over Staff SEO routes/stores.
 * Optional methods hide buttons the brand has not wired yet (AF may omit DFS/PSI).
 */
type SeoDeskApi = {
    loadTechnical(): Promise<SeoTechnicalView>;
    runFreeCrawl(opts?: {
        maxPages?: number;
    }): Promise<SeoTechnicalView>;
    samplePsi?(): Promise<{
        lastPsi: SeoPsiSampleView | null;
    }>;
    startDfsAudit?(opts?: {
        maxPages?: number;
        renderJs?: boolean;
    }): Promise<SeoTechnicalView>;
    cancelDfs?(): Promise<SeoTechnicalView>;
    loadEngine(): Promise<SeoEngineLoadView>;
    runEngine(): Promise<{
        engine: SeoEngineView;
    }>;
    setFixStatus(id: string, status: SeoFixTicketStatus): Promise<{
        engine: SeoEngineView;
        notice?: string;
    }>;
};
type SeoDeskTab = 'technical' | 'engine';

type SeoDeskExtraTab = {
    id: string;
    label: string;
    render: () => ReactNode;
};
/**
 * Shared SEO desk tabs for Technical and Engine.
 * Brands keep Rankings / Dashboard via `@hskrg/seo/staff` and pass it as an extra tab or sibling.
 */
declare function SeoDesk({ api, initialTab, extraTabs, leadingTabs, }: {
    api: SeoDeskApi;
    initialTab?: SeoDeskTab | string;
    extraTabs?: SeoDeskExtraTab[];
    /** e.g. Dashboard / Rankings rendered by the brand adapter. */
    leadingTabs?: SeoDeskExtraTab[];
}): react_jsx_runtime.JSX.Element;

/**
 * Brand adapter for full SEO desk panels (Rankings, Traffic, On-page, Competitors,
 * Backlinks, Content, Settings). Technical/Engine keep using SeoDeskApi.
 */
type SeoWorkspaceKind = 'brand' | 'client';
type SeoPaidPollPlanView = {
    plan: {
        note: string;
        cap: number;
        liveClients: number;
        overrideActive: boolean;
        enabled: boolean;
    };
    canOverride: boolean;
    overrideHow: string;
    dataForSeoConfigured?: boolean;
    paidPollLive?: boolean;
    monthSpend?: {
        month: string;
        costUsd: number;
        capUsd: number | null;
        remainingUsd: number | null;
        overCap: boolean;
    };
    cronRuns?: {
        job: string;
        at: string;
        ok: boolean;
        note?: string;
    }[];
};
type SeoWorkspaceApi = {
    /** Stable id for this workspace (brand slug or client slug). */
    workspaceId: string;
    workspaceKind: SeoWorkspaceKind;
    /** Human brand name for copy (Pavilion, Business Rocket, AuraFlux). */
    brandLabel: string;
    /** Absolute or relative URL for Settings tab / page. */
    settingsHref: string;
    /** Optional Brand kits deep link. */
    brandHref?: string;
    /** Build workspace GET URL (optional query like `?view=rankings&geo=all`). */
    workspaceUrl(query?: string): string;
    /** Optional integrations base URL builder. */
    integrationsUrl?(): string;
    /** GET workspace JSON (parsed). */
    get(opts?: {
        view?: string;
        geo?: string;
        demo?: boolean;
    }): Promise<any>;
    /** GET with raw query string; returns parsed JSON. */
    getRaw(query?: string): Promise<any>;
    /** POST `{ action, payload }` to workspace. */
    post(action: string, payload?: unknown): Promise<any>;
    /** Integrations GET/POST when the brand wires Google OAuth on a separate route. */
    integrationsGet?(): Promise<Response>;
    integrationsPost?(action: string, payload?: unknown): Promise<any>;
    /** PLAT-892: direct Google sign-in URL per tool, for brands with no integrations route. */
    connectUrl?(tool: 'gsc' | 'ga4'): Promise<string | null | undefined> | string | null | undefined;
    loadPaidPoll?(): Promise<SeoPaidPollPlanView | null>;
    loadBrandPillars?(): Promise<string[]>;
    loadBrandKit?(): Promise<{
        kit?: {
            outputJson?: any;
        };
    } | null>;
    afterGoogleConnect?(): Promise<{
        errors: string[];
    } | null>;
    createDraftReport?(input: {
        title: string;
        bodyMd: string;
    }): Promise<{
        id?: string;
        error?: string;
    }>;
};
type CreateFetchWorkspaceApiOpts = {
    workspaceId: string;
    workspaceKind: SeoWorkspaceKind;
    brandLabel: string;
    /** e.g. `/api/staff/seo/workspace` or `/api/staff/seo/workspace/br` */
    workspaceBase: string;
    /** e.g. `/api/staff/seo/integrations/br` */
    integrationsBase?: string;
    settingsHref: string;
    brandHref?: string;
    loadPaidPoll?: SeoWorkspaceApi['loadPaidPoll'];
    loadBrandPillars?: SeoWorkspaceApi['loadBrandPillars'];
    loadBrandKit?: SeoWorkspaceApi['loadBrandKit'];
    afterGoogleConnect?: SeoWorkspaceApi['afterGoogleConnect'];
    createDraftReport?: SeoWorkspaceApi['createDraftReport'];
};
/** Browser fetch adapter used by Pavilion, AuraFlux, and Business Rocket hosts. */
declare function createFetchWorkspaceApi(opts: CreateFetchWorkspaceApiOpts): SeoWorkspaceApi;

declare const SEO_DESK_TAB_IDS: readonly ["overview", "rankings", "traffic", "reports", "tickets", "settings"];
type SeoDeskShellTabId = (typeof SEO_DESK_TAB_IDS)[number];
/**
 * Full 10-tab SEO desk. Brands pass Technical/Engine adapter + workspace adapter
 * and a Dashboard render slot (usually `@hskrg/seo/staff` SeoStaff).
 */
declare function SeoDeskShell({ deskApi, workspaceApi, dashboard, initialTab, showFleetOpsHints, managed, managedNote, }: {
    deskApi: SeoDeskApi;
    workspaceApi: SeoWorkspaceApi;
    dashboard: ReactNode;
    initialTab?: string;
    /** Brand ops only. Never true on tenant / client desks. */
    showFleetOpsHints?: boolean;
    /** When false, Technical/Engine show entitlement note instead of panels. */
    managed?: boolean;
    managedNote?: string | null;
}): react_jsx_runtime.JSX.Element;

declare function ConnectionsStrip({ links, busy, onConnect, }: {
    links: SeoLinkView[];
    busy?: boolean;
    onConnect: (link: SeoLinkView) => void;
}): react_jsx_runtime.JSX.Element;

/**
 * Shared Engine desk: refresh, and the site-fix tickets with their automatic state. PLAT-1076: there is no Approve or
 * Mark applied here. A ticket is approved only by the checks (the shared preflight and the Gemini final QA on its exact
 * version) and applied by its lane, which verifies it live; a person can only dismiss one.
 */
declare function SeoEngine({ api, 
/** Brand ops desk only. Never show Grok/Rob fleet routing on tenant desks. */
showFleetOpsHints, gscLink, }: {
    api: SeoDeskApi;
    showFleetOpsHints?: boolean;
    gscLink?: SeoLinkView | null;
}): react_jsx_runtime.JSX.Element;

/** Shared Technical desk: quick crawl, optional PageSpeed, optional site audit. */
declare function SeoTechnical({ api }: {
    api: SeoDeskApi;
}): react_jsx_runtime.JSX.Element;

/**
 * Desk AI visibility tab. Reads `?view=ai-visibility` from the brand's workspace route and shows
 * the PLAT-623 buyer-question tracker. Editing and Run now appear only when the route says the
 * tracker is editable here (`aiVisibility.tracker.editable`) and then POST `buyer_questions_save`
 * / `buyer_questions_run`. Never invents rows.
 */
declare function AiVisibilityPanel({ api }: {
    api: SeoWorkspaceApi;
}): react_jsx_runtime.JSX.Element;

type BuyerQuestionActions = {
    saveQuestions?: (input: {
        questions: string[];
        facts: BrandFacts;
    }) => Promise<{
        error?: string;
    } | void>;
    runNow?: () => Promise<{
        error?: string;
    } | void>;
};
/**
 * PLAT-623: buyer-question tracker. Saved questions (up to 30), the latest run as a question x
 * engine grid with week-over-week change, the work queue (missing answers and wrong facts) and
 * every cited URL. Rows come only from stored runs; nothing is filled in by the UI.
 */
declare function BuyerQuestionPanel({ state, actions }: {
    state: AiVisibilityState;
    actions?: BuyerQuestionActions;
}): react_jsx_runtime.JSX.Element;

/**
 * PLAT-620: the workspace's SEO stage (build or refresh) with its threshold, the refresh queue
 * (non-blog pages only) and the old blog posts set aside for the cleanup card. Read only: refresh
 * drafts appear as Tickets (approved by the automatic checks, then applied by the lane).
 */
declare function RefreshPlanPanel({ plan }: {
    plan: SeoRefreshPlan | null | undefined;
}): react_jsx_runtime.JSX.Element;
/**
 * PLAT-627: refresh reminders. Non-blog pages whose sitemap lastmod is older than 90 days (pricing and
 * comparison pages 30). Read only; the dated rows also appear as `page_stale` Tickets to approve.
 */
declare function FreshnessReminders({ freshness }: {
    freshness: SeoFreshness;
}): react_jsx_runtime.JSX.Element;

/**
 * PLAT-625: the weekly Search Console link pass as a preview table (source, anchor, target, current
 * position). Nothing is edited from here: with `onSetStatus` Staff approves or dismisses each row (its
 * Engine ticket), then applies it through the Apply path (Preview first) or by hand and Marks applied.
 * Without `onSetStatus` the table is read only. Applied links are re-checked on the next pass.
 */
declare function LinkPassPanel({ pass, tickets, onSetStatus, busy, }: {
    pass: SeoLinkPass | null | undefined;
    /** Engine tickets; rows match by id. */
    tickets?: SeoFixTicketView[];
    /** PLAT-1076: only 'dismissed' is offered (approval comes from the automatic checks, never from this table). */
    onSetStatus?: (id: string, status: SeoFixTicketStatus) => void;
    busy?: boolean;
}): react_jsx_runtime.JSX.Element;

/**
 * PLAT-628: old blog posts (before the new blog creator) with words, 16-month clicks / impressions,
 * cannibalization hits and one recommendation each (keep and refresh, merge with a 301, noindex),
 * plus queries where two or more pages compete. Nothing changes from here: with `onSetStatus` Staff
 * approves or dismisses each row's Engine ticket; redirects are written as code in a PR.
 */
declare function ContentCleanupPanel({ cleanup, tickets, onSetStatus, busy, }: {
    cleanup: SeoContentCleanup | null | undefined;
    tickets?: SeoFixTicketView[];
    /** PLAT-1076: only 'dismissed' is offered (approval comes from the automatic checks, never from this table). */
    onSetStatus?: (id: string, status: SeoFixTicketStatus) => void;
    busy?: boolean;
}): react_jsx_runtime.JSX.Element;

declare function RankingsPanel({ api, gscLink, }: {
    api: SeoWorkspaceApi;
    /** Same Search Console status object as the connections strip. */
    gscLink?: SeoLinkView | null;
}): react_jsx_runtime.JSX.Element;
declare function TrafficPanel({ api, gscLink: _gscLink, }: {
    api: SeoWorkspaceApi;
    /** Reserved: same strip status as Rankings (Traffic uses GA4). */
    gscLink?: SeoLinkView | null;
}): react_jsx_runtime.JSX.Element;
declare function OnPagePanel({ api }: {
    api: SeoWorkspaceApi;
}): react_jsx_runtime.JSX.Element;
declare function CompetitorsPanel({ api }: {
    api: SeoWorkspaceApi;
}): react_jsx_runtime.JSX.Element;
declare function BacklinksPanel({ api }: {
    api: SeoWorkspaceApi;
}): react_jsx_runtime.JSX.Element;
declare function ContentPanel({ api }: {
    api: SeoWorkspaceApi;
}): react_jsx_runtime.JSX.Element;
declare function SettingsPanel({ api, showFleetOpsHints, links, }: {
    api: SeoWorkspaceApi;
    /** Platform-owner diagnostics only. Never true on tenant desks. */
    showFleetOpsHints?: boolean;
    /** Same connection strip status. Prefer this over liveGoogle alone. */
    links?: SeoLinkView[] | null;
}): react_jsx_runtime.JSX.Element;
/** Platform-owner only: spend, provider, and job-run details. Never mount on tenant desks. */
declare function DiagnosticsPanel({ api }: {
    api: SeoWorkspaceApi;
}): react_jsx_runtime.JSX.Element;

type OnPageSignals = {
    title?: string | null;
    titleLength: number;
    metaDescription?: string | null;
    metaDescriptionLength: number;
    canonical?: string | null;
    h1Count: number;
    ogTitle?: string | null;
    twitterCard?: string | null;
};
type OnPageScore = {
    score: number;
    max: number;
    passed: string[];
    failed: string[];
};
/**
 * Simple people-first checklist. No magic AI fix. PLAT-862: the rules are the @hskrg/seo on-page
 * preflight registry (the same checks the desk checklist shows); the ids stay the desk's score ids.
 */
declare function scoreOnPage(on: OnPageSignals, opts?: {
    isMoneyUrl?: boolean;
}): OnPageScore;
/**
 * Score a key URL from the last crawl. Null when the crawl has no HTML signals
 * (redirect, error, or non-HTML).
 */
declare function scoreCrawledPage(page: {
    status?: number;
    redirects?: number;
    title?: string | null;
    onPage?: OnPageSignals;
}, issue?: {
    onPage: OnPageSignals;
}): OnPageScore | null;

/** Friendly PageSpeed errors. Same Google OAuth as SEO Search Console, not a second GCP project. */
declare const PSI_ANONYMOUS_PROJECT = "583797351490";
declare const PSI_AUTH_MISSING_FRIENDLY = "PageSpeed uses the same SEO Google connection as Search Console. Connect Google on SEO \u2192 Dashboard, then Sample PageSpeed again.";
declare const PSI_QUOTA_FRIENDLY = "PageSpeed daily quota is used up for this SEO Google project. Samples pause until tomorrow UTC.";
declare function isPsiAnonymousProjectError(msg?: string | null): boolean;
declare function isPsiQuotaError(msg?: string | null): boolean;
declare function formatPsiError(msg?: string | null): string | null;

/**
 * One look for every brand Staff SEO desk. Apps set --social-accent (and optionally
 * --social-line, --social-ink, --social-muted, --social-soft) in their globals.
 */
declare const ui: {
    readonly card: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-4 space-y-3";
    readonly input: "rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-2 text-sm text-[var(--social-ink,#1a1a1a)]";
    readonly primary: "inline-flex items-center rounded-lg bg-[var(--social-accent,#0f172a)] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50";
    readonly secondary: "inline-flex items-center rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--social-ink,#1a1a1a)] hover:bg-[var(--social-soft,#f3f4f6)] disabled:opacity-50";
    readonly muted: "text-sm text-[var(--social-muted,#5a6070)]";
    readonly ink: "text-[var(--social-ink,#1a1a1a)]";
    readonly title: "text-lg font-semibold text-[var(--social-ink,#1a1a1a)]";
    readonly subtitle: "text-base font-semibold text-[var(--social-ink,#1a1a1a)]";
    readonly error: "whitespace-pre-line text-sm text-red-700";
    readonly warn: "whitespace-pre-line text-sm text-amber-800";
    readonly soft: "rounded-lg bg-[var(--social-soft,#f3f4f6)] p-3";
};

export { AiVisibilityPanel, BacklinksPanel, type BuyerQuestionActions, BuyerQuestionPanel, CompetitorsPanel, ConnectionsStrip, ContentCleanupPanel, ContentPanel, type CreateFetchWorkspaceApiOpts, DiagnosticsPanel, FreshnessReminders, LinkPassPanel, OnPagePanel, type OnPageScore, type OnPageSignals, PSI_ANONYMOUS_PROJECT, PSI_AUTH_MISSING_FRIENDLY, PSI_QUOTA_FRIENDLY, RankingsPanel, RefreshPlanPanel, SEO_DESK_TAB_IDS, type SeoAuditIssueView, type SeoAuditOverviewView, SeoDesk, type SeoDeskApi, type SeoDeskExtraTab, SeoDeskShell, type SeoDeskShellTabId, type SeoDeskTab, SeoEngine, type SeoEngineLoadView, type SeoEngineView, type SeoFixApplyKind, type SeoFixTicketStatus, type SeoFixTicketView, type SeoPaidPollPlanView, type SeoPsiSampleView, SeoTechnical, type SeoTechnicalView, type SeoWorkspaceApi, type SeoWorkspaceKind, SettingsPanel, TrafficPanel, createFetchWorkspaceApi, formatPsiError, isPsiAnonymousProjectError, isPsiQuotaError, scoreCrawledPage, scoreOnPage, ui as seoStaffUi };
