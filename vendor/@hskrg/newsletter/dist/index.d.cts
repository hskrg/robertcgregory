import { e as PreflightGenerator, f as PreflightRecord, W as WritingBrandRules, g as PreflightJobResult, b as WritingHooks, h as PreflightItemNotify, i as WritingDraft, j as PreflightCauseContext, k as WritingPreflightInput, l as WritingJobsDb, m as WritingQueueResult } from './preflight-registry-Dmdk4wo8.cjs';
export { N as NEWSLETTER_PREFLIGHT_TARGET, o as WRITING_JOBS_SQL, p as announcePreflight, q as memoryWritingJobsDb, n as newsletterBrandRules, d as newsletterPreflightRegistry, r as readWritingJob, w as writingJobsReady } from './preflight-registry-Dmdk4wo8.cjs';

type SubscriberStatus = 'subscribed' | 'unsubscribed' | 'bounced' | 'complained';
type CampaignStatus = 'active' | 'draft';
type EmailEventType = 'sent' | 'opened' | 'clicked' | 'bounced' | 'unsubscribed' | 'complained';
type DripStep = {
    stepIndex: number;
    waitDays: number;
    subject: string;
    body: string;
    /** When false the step is skipped in the drip. Default true. */
    isActive?: boolean;
    bodyHtml?: string | null;
};
type LinkClickStat = {
    url: string;
    count: number;
    /** Unique CTR vs sent for this step. */
    uniqueCtr: number;
};
type StepStats = {
    /** Stable id: `${campaignId}:${stepIndex}` */
    dripEmailId?: string;
    sent: number;
    opened: number;
    clicked: number;
    /** Distinct subscribers who clicked at least once. */
    uniqueClicks?: number;
    unsubscribed: number;
    bounced: number;
    openRate: number;
    clickRate: number;
    uniqueClickRate?: number;
    linkClicks: LinkClickStat[];
};
/** Enrollment through a drip (maps onto opt-in row + campaign). */
type DripEnrollmentStatus = 'IN_PROGRESS' | 'COMPLETED' | 'PAUSED' | 'UNSUBSCRIBED';
type DripStepHistoryItem = {
    stepIndex: number;
    dripEmailId: string;
    subject: string;
    status: 'sent' | 'opened' | 'clicked' | 'bounced' | 'unsubscribed' | 'pending' | 'skipped';
    at: string | null;
};
type SubscriberDripProgress = {
    subscriberId: string;
    campaignId: string;
    campaignName: string;
    status: DripEnrollmentStatus;
    /** 1-based display step (current or next). */
    currentStepOrder: number;
    totalSteps: number;
    currentStepSubject: string;
    currentStepIndex: number;
    lastStepSentAt: string | null;
    nextStepDueAt: string | null;
    history: DripStepHistoryItem[];
};
type CampaignMetrics = {
    campaignId: string;
    steps: StepStats[];
};
type NewsletterCampaign = {
    id: string;
    name: string;
    status: CampaignStatus;
    downloadPath: string;
    subscriberCount: number;
    steps: DripStep[];
    stepStats?: StepStats[];
};
type NewsletterSubscriber = {
    id: string;
    email: string;
    firstName: string | null;
    status: SubscriberStatus;
    optInSource: string;
    campaignId: string;
    createdAt: string;
    unsubscribedAt: string | null;
    consentAt: string | null;
    openRate: number;
    clickRate: number;
    lastActiveAt: string | null;
    /** Compact drip progress for table rows (optional until adapter fills it). */
    dripProgress?: {
        status: DripEnrollmentStatus;
        label: string;
        nextAction: string | null;
        currentStepOrder: number;
        totalSteps: number;
    } | null;
};
type NewsletterEmailEvent = {
    id: string;
    subscriberId: string;
    campaignId: string;
    stepIndex: number;
    eventType: EmailEventType;
    metadata: Record<string, unknown> | null;
    createdAt: string;
};
type OverviewMetrics = {
    totalSubscribers: number;
    activeDrips: number;
    openRate: number;
    clickRate: number;
    unsubscribeRate: number;
    bounceRate: number;
    daily: Array<{
        date: string;
        optIns: number;
        opens: number;
        clicks: number;
    }>;
};
/** Payload a brand API returns from `analytics(range)` for the Newsletter desk Analytics tab. */
type NewsletterAnalyticsData = {
    range: string;
    overview: OverviewMetrics;
    /** Same metrics for the prior period of equal length; drives KPI deltas. */
    prior?: OverviewMetrics | null;
    /** One entry per drip step, in step order. */
    steps: StepStats[];
    exportUrl?: string;
    updatedAt?: string | null;
};
type MergeContext = {
    firstName?: string | null;
    downloadUrl: string;
    auditUrl: string;
    unsubscribeUrl: string;
};
type TrackTokenPayload = {
    v: 1;
    subscriberId: string;
    campaignId: string;
    stepIndex: number;
    sentEventId?: string;
    /** Bound click destination. Present on click tokens only; open tokens omit it. */
    url?: string;
};
type SubscriberListQuery = {
    q?: string;
    status?: SubscriberStatus | 'all';
    campaignId?: string;
    from?: string;
    to?: string;
    limit?: number;
    offset?: number;
};

/** Replace {{first_name}} (alias {{firstName}}), {{download}}, {{audit}}, {{unsubscribe_link}} (alias {{unsubscribe}}). */
declare function applyMergeTags(template: string, ctx: MergeContext): string;
declare const MERGE_TAG_OPTIONS: readonly [{
    readonly tag: "{{first_name}}";
    readonly label: "First name";
}, {
    readonly tag: "{{download}}";
    readonly label: "Download URL";
}, {
    readonly tag: "{{audit}}";
    readonly label: "Audit URL";
}, {
    readonly tag: "{{unsubscribe_link}}";
    readonly label: "Unsubscribe link";
}];

/** Signed unsubscribe token. Versioned so a later rotation can reject old links. */
declare function signUnsubscribeToken(email: string, secret: string): string | null;
/**
 * Unsubscribe links signed with CRON_SECRET stay valid through this UTC instant.
 * After it, only NEWSLETTER_UNSUBSCRIBE_SECRET verifies. Signing never uses the cron secret.
 * PLAT-1101: signing moved to the dedicated secret on 2026-11-17, and CASL needs a sent email's unsubscribe link to
 * work for at least 60 days (2027-01-16 for the last cron-signed send). 2027-01-31 adds a margin.
 */
declare const CRON_UNSUBSCRIBE_GRACE_UNTIL = "2027-01-31T23:59:59.999Z";
declare function cronUnsubscribeGraceOpen(now?: Date): boolean;
/** Verify keys for unsubscribe only. The dedicated secret is always first. */
declare function unsubscribeVerifySecrets(input: {
    dedicated?: string;
    cron?: string;
    now?: Date;
}): string[];
declare function verifyUnsubscribeToken(token: string, secret: string): string | null;
declare function complianceFooter(opts: {
    legalName: string;
    postalAddress: string;
    unsubscribeUrl: string;
}): string;
declare function listUnsubscribeHeaders(unsubscribeUrl: string): Record<string, string>;
/** A public form must not put a suppressed address back on a marketing list. */
declare function publicFormMaySubscribe(status: string | null | undefined): boolean;

/** Per-client newsletter meters. Caps are supplied by the caller from br-service-plans. No prices. */
declare function newsletterUsageLine(label: 'Newsletter' | 'Drip', used: number, cap: number): string;
/** Brand workspace meter when there is no client plan cap. */
declare function newsletterOpenUsageLine(label: 'Newsletter' | 'Drip', used: number): string;
declare function newsletterCapAllows(label: 'Newsletter' | 'Drip', used: number, cap: number): {
    ok: true;
} | {
    ok: false;
    message: string;
};
/**
 * Demo workspaces must not call a model for newsletter drafts. PLAT-687: the package ships no brand's
 * demo ids; a brand passes its own named demo or listing workspaces as `demoWorkspaces` (Pavilion does).
 * `demo`, ids starting `demo-` or `hskrg-test`, and `demo.` hosts are always demo.
 */
declare function demoBlocksNewsletterDraft(input: {
    workspaceId?: string | null;
    host?: string | null;
    demoWorkspaces?: readonly string[] | null;
}): boolean;
type NewsletterStaffAlert = {
    org: string;
    workspaceId: string;
    staffUrl: string;
    title: string;
    body: string;
    fingerprint: string;
};
/** Board alert for a failed due send. Same shape as social. Never puts the board key in the body. */
declare function reportNewsletterStaffAlert(input: NewsletterStaffAlert): void;

/**
 * Resend webhooks use Svix. Unsigned or stale bodies are rejected.
 * `delivery_delayed` is not a bounce. Callers must not suppress on that type.
 */
declare function verifyResendWebhook(input: {
    rawBody: string;
    id?: string | null;
    timestamp?: string | null;
    signature?: string | null;
    secret: string;
    nowMs?: number;
}): boolean;
declare function resendEventIsBounce(type: string): boolean;
declare function resendEventIsComplaint(type: string): boolean;
/** Delayed delivery is a warning, not a bounce. */
declare function resendEventIsDeliveryDelay(type: string): boolean;

declare function transparentGifBytes(): Buffer;
/** Sign opaque track token (no PII). */
declare function signTrackToken(payload: TrackTokenPayload, secret: string): string;
declare function verifyTrackToken(token: string, secret: string): TrackTokenPayload | null;
/**
 * Wrap plain or HTML body: convert newlines to <br>, rewrite http(s) hrefs through click tracker,
 * append 1x1 open pixel. Skips unsubscribe URLs that already contain /unsubscribe.
 */
declare function wrapTrackedHtml(opts: {
    body: string;
    openPixelUrl: string;
    clickWrap: (targetUrl: string) => string;
}): string;
declare function buildClickTrackUrl(base: string, token: string, targetUrl: string): string;
declare function buildOpenTrackUrl(base: string, token: string): string;
/** Normalize http(s) URLs; returns null for anything else. */
declare function httpUrlOrNull(raw: string): string | null;
/**
 * Click redirect only when the HMAC payload binds a matching http(s) URL.
 * Missing, invalid, or mismatched tokens never follow bare `u=`.
 */
declare function resolveClickRedirect(token: string, queryUrl: string, secret: string): {
    payload: TrackTokenPayload;
    dest: string;
} | null;
declare function rate(part: number, whole: number): number;

type CsvColumnMap = {
    email: string;
    firstName?: string;
    status?: string;
    optInSource?: string;
};
/** Minimal RFC4180-ish CSV parse (quoted fields, commas, newlines). */
declare function parseCsv(text: string): {
    headers: string[];
    rows: string[][];
};
declare function mapCsvRows(headers: string[], rows: string[][], map: CsvColumnMap): Array<{
    email: string;
    firstName?: string;
    status?: string;
    optInSource?: string;
}>;
declare function serializeCsv(headers: string[], rows: Array<Record<string, string | number | null | undefined>>): string;

/** Stable id for aggregating events per drip email step. */
declare function dripEmailId(campaignId: string, stepIndex: number): string;
declare function parseDripEmailId(id: string): {
    campaignId: string;
    stepIndex: number;
} | null;
declare function emptyStepStats(): StepStats;
declare function finalizeStepStats(s: StepStats, dripId?: string): StepStats;
declare function enrichLinkClicks(links: Array<{
    url: string;
    count: number;
}>, sent: number): LinkClickStat[];
/**
 * Opt-in drip_step is the next index to send (after a send it advances).
 * Completed when next index is past the last step.
 */
declare function enrollmentStatus(input: {
    subscriberStatus: string;
    campaignActive: boolean;
    nextStepIndex: number;
    totalSteps: number;
    nextStepDueAt: string | null;
    unsubscribedAt?: string | null;
}): DripEnrollmentStatus;
declare function buildSubscriberDripProgress(input: {
    subscriberId: string;
    campaignId: string;
    campaignName: string;
    steps: DripStep[];
    nextStepIndex: number;
    nextStepDueAt: string | null;
    lastStepSentAt: string | null;
    subscriberStatus: string;
    campaignActive: boolean;
    unsubscribedAt?: string | null;
    /** Per-step best event for timeline: sent/opened/clicked/pending */
    stepOutcomes: Array<{
        stepIndex: number;
        status: DripStepHistoryItem['status'];
        at: string | null;
        subject: string;
    }>;
}): SubscriberDripProgress;
/** Format next due for Staff UI (local-ish, concise). */
declare function formatNextAction(iso: string | null, status: DripEnrollmentStatus): string | null;
declare function formatStepLabel(progress: Pick<SubscriberDripProgress, 'currentStepOrder' | 'totalSteps' | 'currentStepSubject' | 'status'>): string;

type CreateCampaignInput = {
    name: string;
    downloadPath?: string;
    steps?: DripStep[];
};
type SaveCampaignInput = {
    id: string;
    name: string;
    status: 'active' | 'draft';
    downloadPath: string;
    steps: DripStep[];
};
type UpsertSubscriberInput = {
    email: string;
    firstName?: string | null;
    status?: SubscriberStatus;
    optInSource?: string;
    campaignId: string;
};
type RecordEventInput = {
    subscriberId: string;
    campaignId: string;
    stepIndex: number;
    /** Defaults to `${campaignId}:${stepIndex}` when omitted. */
    dripEmailId?: string | null;
    eventType: EmailEventType;
    providerMessageId?: string | null;
    metadata?: Record<string, unknown> | null;
    dedupeKey?: string | null;
};
type SendTestInput = {
    campaignId: string;
    stepIndex: number;
    toEmail: string;
};
type BulkSubscriberAction = {
    ids: string[];
    action: 'unsubscribe' | 'delete' | 'resubscribe';
};
/**
 * Brand adapters implement this contract. Staff UI and cron call through brand APIs.
 */
interface NewsletterStore {
    listCampaigns(): Promise<NewsletterCampaign[]>;
    createCampaign(input: CreateCampaignInput): Promise<NewsletterCampaign>;
    saveCampaign(input: SaveCampaignInput): Promise<NewsletterCampaign>;
    getOverview(): Promise<OverviewMetrics>;
    listSubscribers(query?: SubscriberListQuery): Promise<{
        items: NewsletterSubscriber[];
        total: number;
    }>;
    getSubscriberEvents(subscriberId: string): Promise<NewsletterEmailEvent[]>;
    getSubscriberDripProgress(subscriberId: string): Promise<SubscriberDripProgress | null>;
    getCampaignMetrics(campaignId: string): Promise<CampaignMetrics>;
    upsertSubscriber(input: UpsertSubscriberInput): Promise<NewsletterSubscriber>;
    bulkSubscribers(input: BulkSubscriberAction): Promise<{
        ok: true;
        affected: number;
    }>;
    importSubscribers(rows: UpsertSubscriberInput[]): Promise<{
        imported: number;
        skipped: number;
    }>;
    exportSubscribers(query?: SubscriberListQuery): Promise<NewsletterSubscriber[]>;
    recordEvent(input: RecordEventInput): Promise<{
        id: string;
        created: boolean;
    }>;
    sendTest(input: SendTestInput): Promise<{
        ok: true;
    }>;
}

/**
 * Holdco brands. 'rcg' (robertcgregory.com, PLAT-577) is a brand with its own brand Staff and no
 * customer website builds, so only its own rcg.* modules list it.
 */
declare const MODULE_PRODUCTS: readonly ["pavilion", "businessrocket", "auraflux", "rcg"];
type ModuleProduct = (typeof MODULE_PRODUCTS)[number];

/**
 * Entitlement gate for OpenAI marketing writers.
 * Brand company Staff always may write. Customers are gated by product policy.
 */

type MarketingWriteSurface = 'blog' | 'social' | 'drip' | 'outbound' | 'ads' | 'seo-blog' | 'brand-kit';
type MarketingWriteActor = 'brand-staff' | 'customer-staff' | 'system';
type MarketingWriteGateInput = {
    product: ModuleProduct;
    actor: MarketingWriteActor;
    surface: MarketingWriteSurface;
    /** True when writing for a customer org (not the brand company site). */
    isCustomerOrg?: boolean;
    /** Customer paid the full marketing add-on. */
    fullMarketingAddOn?: boolean;
    /** Customer has an approved Brand Lite kit when Lite is required. */
    brandLiteApprovedKit?: boolean;
};

/**
 * Opt-in drip copy: shared OpenAI prompts + JSON parse for Brand Staff Fill.
 * Brands pass openaiKey and brand facts; this package never reads env.
 */

type DripCopyRole = 'immediate_value' | 'value_reframe' | 'tactical_how' | 'social_proof' | 'direct_pitch';
declare const DRIP_COPY_ROLES: readonly DripCopyRole[];
type DripCopyStepInput = {
    stepIndex: number;
    role: DripCopyRole;
    waitDays: number;
};
type DripCopyBrandInput = {
    brandName: string;
    audience: string;
    leadMagnetTitle: string;
    corePain: string;
    offerName: string;
    downloadUrlHint?: string;
    ctaLinkHint?: string;
    voiceDos?: string[];
    voiceDonts?: string[];
    positioning?: string;
    icpPains?: string[];
    offerHooks?: string[];
};
type DripKitSlice = {
    brandName?: string;
    positioning?: {
        statement?: string;
        uvp?: string;
    };
    icp?: {
        summary?: string;
        pains?: string[];
        desires?: string[];
    };
    voice?: {
        dos?: string[];
        donts?: string[];
    };
    growth?: {
        ads?: {
            hooks?: string[];
        };
        smm?: {
            angles?: string[];
        };
    };
};
type DripCopyStepResult = {
    waitDays: number;
    subject: string;
    body: string;
    role: DripCopyRole;
};
declare function dripBrandFromKit(input: {
    kit?: DripKitSlice | null;
    brandName: string;
    leadMagnetTitle: string;
    offerName: string;
    audienceFallback: string;
    corePainFallback: string;
    downloadUrlHint?: string;
    ctaLinkHint?: string;
}): DripCopyBrandInput;
declare function defaultDripCopyPlan(): DripCopyStepInput[];
declare function shortDripCopyPlan(): DripCopyStepInput[];
declare function dripCopyPlanForProduct(product: string): DripCopyStepInput[];
declare function dripSeedStubs(plan?: DripCopyStepInput[]): {
    waitDays: number;
    subject: string;
    body: string;
}[];
declare const DRIP_COPY_SYSTEM_PROMPT: string;
declare function buildDripCopyUserPrompt(input: {
    brand: DripCopyBrandInput;
    plan?: DripCopyStepInput[];
    seedSteps?: {
        subject: string;
        body: string;
        waitDays: number;
    }[];
}): string;
declare function buildDripCopyMessages(input: {
    brand: DripCopyBrandInput;
    plan?: DripCopyStepInput[];
    seedSteps?: {
        subject: string;
        body: string;
        waitDays: number;
    }[];
}): {
    system: string;
    user: string;
};
declare function parseDripCopyJson(raw: string): DripCopyStepResult[] | null;
type GenerateDripCopyResult = {
    ok: true;
    emails: DripCopyStepResult[];
} | {
    ok: false;
    error: string;
};
declare function generateDripCopy(input: {
    openaiKey: string;
    brand: DripCopyBrandInput;
    plan?: DripCopyStepInput[];
    seedSteps?: {
        subject: string;
        body: string;
        waitDays: number;
    }[];
    model?: string;
    fetch?: typeof fetch;
    marketingGate?: MarketingWriteGateInput;
}): Promise<GenerateDripCopyResult>;

type BoardAlertInput = {
    org: string;
    workspaceId: string;
    title: string;
    description: string;
    fingerprint: string;
    labels: string[];
    logTag: string;
};
/** Lowercase and strip non-alphanumerics so `a-b-c` and `abc` collapse to one key. */
declare function normalizeAlertSlug(value: string): string;
/** Test and QA tenants never file board cards. */
declare function isTestAlertWorkspace(workspaceId: string): boolean;
/** Stable fingerprint: lowercase, and the workspace slug segment normalized when it appears. */
declare function stableAlertFingerprint(fingerprint: string, workspaceId: string): string;
declare const BOARD_ALERT_SOURCE_LABEL = "source:cron";
/**
 * PLAT-525: one alert as @hskrg/board-notify's createBoardAlertSink takes it (its BoardAlert shape,
 * declared here so this package does not import board-notify's types).
 */
type BoardAlertSinkInput = {
    brand: string;
    brandLabel?: string;
    id: string;
    source: string;
    severity: 'error' | 'warning' | 'info';
    title: string;
    href: string;
    desk?: string;
};
type BoardAlertSink = (alert: BoardAlertSinkInput) => unknown;
/**
 * PLAT-525: route board alerts to the brand's "Notifications: <Brand>" card. Call once at server
 * start with `createBoardAlertSink({ staffOrigin })` from @hskrg/board-notify; pass null to clear.
 * With no sink set, fileBoardAlert keeps filing one card per fingerprint (today's behaviour).
 */
declare function setBoardAlertSink(sink: BoardAlertSink | null): void;
/** The sink line for one filed alert. Exported for tests. */
declare function boardAlertSinkInput(input: BoardAlertInput, source?: string): BoardAlertSinkInput;
/** Fire-and-forget. Never throws. A failed lookup logs and skips so a bad day cannot flood the board. */
declare function fileBoardAlert(input: BoardAlertInput, fetchImpl?: typeof fetch): Promise<'created' | 'commented' | 'skipped'>;

/** PLAT-876: this package's version, stamped on the generator in the preflight cause log. */
declare const NEWSLETTER_PACKAGE_VERSION = "1.2.15";
/**
 * PLAT-876: who writes drip copy: the desk's Fill (generateDripCopy) with its system prompt
 * (DRIP_COPY_SYSTEM_PROMPT; promptHash = the first 16 hex of its preflightHash). A desk whose copy
 * came from elsewhere passes its own generator.
 */
declare function newsletterCopyGenerator(): PreflightGenerator;
/** Who made a newsletter item, for the record's causes (brand, workspace, generator). */
type NewsletterCause = {
    brand?: string;
    workspace?: string;
    generator?: PreflightGenerator | null;
};
/** PLAT-876: the cause context for one newsletter item: the generator and writingCauseInputs (counts and flags only). */
declare function newsletterCauseContext(itemId: string, cause?: NewsletterCause): PreflightCauseContext<WritingPreflightInput>;
type NewsletterSendInput = {
    /** subscriber id or email, campaign and step. */
    id: string;
    title?: string;
    subject: string;
    /** Plain text as sent, footer included. */
    text: string;
    html?: string;
    headers?: Record<string, string>;
    fromName: string;
    to: {
        email: string;
        status?: string | null;
    };
    legalName: string;
    postalAddress: string;
    unsubscribeUrl: string;
    brand?: WritingBrandRules;
};
type NewsletterSendGate = {
    ok: true;
    subject: string;
    text: string;
    headers: Record<string, string>;
    record: PreflightRecord;
    repaired: boolean;
} | {
    ok: false;
    skip: true;
    reason: string;
    record: PreflightRecord;
} | {
    ok: false;
    skip: false;
    reason: string;
    record: PreflightRecord;
    howToPass: string[];
};
/** The hard gate at every newsletter send. */
declare function gateNewsletterSend(input: NewsletterSendInput, opts?: {
    now?: () => Date;
    /** PLAT-876: who made the copy (default the drip Fill) and the brand/workspace, for the causes. */
    cause?: NewsletterCause;
    /** PLAT-876: the message's stored record (a resend appends to its causes). */
    previous?: PreflightRecord | null;
}): Promise<NewsletterSendGate>;
type NewsletterCopyPreflightResult = {
    ok: boolean;
    steps: DripStep[];
    changed: boolean;
    records: Array<{
        stepIndex: number;
        record: PreflightRecord;
    }>;
    problems: string[];
};
/**
 * Campaign copy preflight at the approve point (Save as active). Paused steps are skipped.
 * `hooks.rewrite` is the desk's drip writer (optional); without it the writer steps are recorded
 * as a missing generator option.
 */
declare function preflightNewsletterCopy(opts: {
    campaignId: string;
    campaignName?: string;
    steps: readonly DripStep[];
    fromName?: string;
    brand?: WritingBrandRules;
    hooks?: Pick<WritingHooks, 'rewrite'>;
    fetch?: typeof fetch;
    notify?: PreflightItemNotify;
    /** P3b: false when the desk queues a writer job for failing steps (the job files the card). */
    announceFailures?: boolean;
    now?: () => Date;
    /** PLAT-876: who made the copy (default the drip Fill) and the brand/workspace, for the causes. */
    cause?: NewsletterCause;
    /** PLAT-876: each step's stored record, so a rerun appends to its causes instead of starting over. */
    previous?: (stepIndex: number) => PreflightRecord | null | undefined;
}): Promise<NewsletterCopyPreflightResult>;
/** The jobs table desk for drip copy. */
declare const NEWSLETTER_WRITER_DESK = "newsletter";
declare function newsletterCopyItemId(campaignId: string, stepIndex: number): string;
declare function parseNewsletterCopyItemId(id: string): {
    campaignId: string;
    stepIndex: number;
} | null;
/** After Save as active refused: one writer job per step still in review (not overridden). */
declare function queueNewsletterWriterJobs(db: WritingJobsDb, opts: {
    campaignId: string;
    campaignName?: string;
    result: NewsletterCopyPreflightResult;
    fromName?: string;
    now?: Date;
}): Promise<WritingQueueResult[]>;
/** Put a green step back on the campaign when the stored copy is still the queued copy (the html part is dropped: it was written for the old text). */
declare function applyNewsletterWriterCopy(steps: readonly DripStep[], id: string, draft: Pick<WritingDraft, 'subject' | 'body'>, origin: string): DripStep[] | null;
/** The prompt for one drip step retry (seed, brand, what failed). */
declare function buildDripRewriteMessages(input: {
    brandName: string;
    voiceDonts?: string[];
    seed: {
        subject: string;
        body: string;
    };
    fixLines: string[];
}): {
    system: string;
    user: string;
};
/**
 * The drip writer as the preflight writer hook: one step, OpenAI JSON mode, parsed with the drip
 * parser (house copy cleanup). `fetch` is injectable (tests never call a live model).
 */
declare function dripWriterRewrite(opts: {
    openaiKey: string;
    brandName: string;
    voiceDonts?: string[];
    model?: string;
    fetch?: typeof fetch;
}): NonNullable<WritingHooks['rewrite']>;
/** What the desk's approve hook gets when a writer retry made a drip step green and it was written back. */
type NewsletterWriterApproval = {
    campaignId: string;
    stepIndex: number;
    id: string;
    /** Retries the job took (the N in "writer retry N"). */
    retries: number;
    /** The history line: "Auto-approved after preflight passed (writer retry N)". */
    note: string;
};
type NewsletterWriterRunOptions = {
    rewrite: NonNullable<WritingHooks['rewrite']>;
    brand?: WritingBrandRules;
    fetch?: typeof fetch;
    notify?: (at: {
        campaignId: string;
        stepIndex: number;
        id: string;
    }) => PreflightItemNotify | undefined;
    writeBack: (id: string, draft: WritingDraft, origin: string) => Promise<boolean>;
    /**
     * Rob's rule (12/1): an item that passes every preflight check proceeds on its own, with no
     * human review. Called only after a writer job passed AND its copy was written back (nobody
     * edited the step since it was queued). The desk sets the draft drip active exactly as Save as
     * active would (checkNewsletterAutoActivate, then status active) and returns whether it did.
     * On true the item's history gets writerAutoApprovedNote(N).
     */
    approve?: (at: NewsletterWriterApproval) => Promise<boolean>;
    budgetMs?: number;
    now?: () => Date;
    /** PLAT-876: the brand, workspace and generator (default the drip Fill) for the causes. */
    cause?: NewsletterCause;
};
/** Results of a writer run; `autoApproved` marks the item whose retry set the drip active. */
type NewsletterWriterResult = PreflightJobResult & {
    autoApproved?: boolean;
};
/** The history line for copy a writer retry made green and that then proceeded on its own. */
declare function writerAutoApprovedNote(retries: number): string;
/** One line in an item's history (kept on its staff_preflight_jobs record). */
type WriterHistoryEntry = {
    at: string;
    event: 'auto-approved';
    note: string;
    retries: number;
};
/** The item's history lines (oldest first). */
declare function readWriterHistory(db: WritingJobsDb, id: string): Promise<WriterHistoryEntry[]>;
/**
 * The approve hook's check: the drip is still a draft and every active step as stored is fully
 * green now, exactly the gate Save as active runs, with no repair left to make. Code only: no
 * writer, no card. An active drip is left alone.
 */
declare function checkNewsletterAutoActivate(opts: {
    campaignId: string;
    campaignName?: string;
    status: string | null | undefined;
    steps: readonly DripStep[] | null | undefined;
    brand?: WritingBrandRules;
    fetch?: typeof fetch;
    now?: () => Date;
}): Promise<{
    ok: true;
} | {
    ok: false;
    why: string;
}>;
/** Run queued drip writer jobs (after() on Save as active, and the drip cron sweep). Never throws. */
declare function runNewsletterWriterJobs(db: WritingJobsDb, ids: readonly string[], opts: NewsletterWriterRunOptions): Promise<NewsletterWriterResult[]>;
/** The sweep: every waiting drip writer job. */
declare function sweepNewsletterWriterJobs(db: WritingJobsDb, opts: NewsletterWriterRunOptions): Promise<{
    waiting: number;
    results: NewsletterWriterResult[];
}>;

/**
 * PLAT-842: pure drip-health assessor for the newsletter / nurture pipeline.
 *
 * AuraFlux already had a JS version (auraflux/lib/services/nurture_health.js).
 * This canonical TypeScript version is the shared implementation; brand wrappers
 * in `businessrocket/web/lib/nurture-health.ts` and
 * `pavilion/frontend/lib/ops/nurture-health.ts` import from here.
 *
 * No DB calls — the caller queries enrollments and passes them in.
 */
type DripHealthResult = {
    ok: boolean;
    /** Active enrollments whose next_at is overdue by more than 48h. */
    stuckEnrollments: number;
    /** Active enrollments whose step_index has not changed in more than 7 days. */
    frozenSteps: number;
    lastSentAt: string | null;
    alerts: string[];
};
declare function assessDripHealth(input: {
    enrollments: Array<{
        id: string;
        status: string;
        nextAt: string;
        stepIndex: number;
        lastSentAt: string | null;
    }>;
    now?: Date;
}): DripHealthResult;

/**
 * Addresses that belong to HSKRG staff or test inboxes, not real customers.
 * Lead-form tests may still save an opt-in; they must never enter a nurture drip.
 */
declare const INTERNAL_NURTURE_DOMAINS: readonly ["auraflux.co", "businessrocket.ai", "onpavilion.com", "hskrg.com", "robertcgregory.com"];
/** True for any mailbox at an HSKRG brand domain, including plus-aliases and subdomains. */
declare function isInternalNurtureEmail(raw: string): boolean;

export { BOARD_ALERT_SOURCE_LABEL, type BoardAlertInput, type BoardAlertSink, type BoardAlertSinkInput, type BulkSubscriberAction, CRON_UNSUBSCRIBE_GRACE_UNTIL, type CampaignMetrics, type CampaignStatus, type CreateCampaignInput, type CsvColumnMap, DRIP_COPY_ROLES, DRIP_COPY_SYSTEM_PROMPT, type DripCopyBrandInput, type DripCopyRole, type DripCopyStepInput, type DripCopyStepResult, type DripEnrollmentStatus, type DripHealthResult, type DripKitSlice, type DripStep, type DripStepHistoryItem, type EmailEventType, type GenerateDripCopyResult, INTERNAL_NURTURE_DOMAINS, type LinkClickStat, MERGE_TAG_OPTIONS, type MergeContext, NEWSLETTER_PACKAGE_VERSION, NEWSLETTER_WRITER_DESK, type NewsletterAnalyticsData, type NewsletterCampaign, type NewsletterCause, type NewsletterCopyPreflightResult, type NewsletterEmailEvent, type NewsletterSendGate, type NewsletterSendInput, type NewsletterStaffAlert, type NewsletterStore, type NewsletterSubscriber, type NewsletterWriterApproval, type NewsletterWriterResult, type NewsletterWriterRunOptions, type OverviewMetrics, PreflightItemNotify, PreflightRecord, type RecordEventInput, type SaveCampaignInput, type SendTestInput, type StepStats, type SubscriberDripProgress, type SubscriberListQuery, type SubscriberStatus, type TrackTokenPayload, type UpsertSubscriberInput, type WriterHistoryEntry, WritingBrandRules, WritingJobsDb, applyMergeTags, applyNewsletterWriterCopy, assessDripHealth, boardAlertSinkInput, buildClickTrackUrl, buildDripCopyMessages, buildDripCopyUserPrompt, buildDripRewriteMessages, buildOpenTrackUrl, buildSubscriberDripProgress, checkNewsletterAutoActivate, complianceFooter, cronUnsubscribeGraceOpen, defaultDripCopyPlan, demoBlocksNewsletterDraft, dripBrandFromKit, dripCopyPlanForProduct, dripEmailId, dripSeedStubs, dripWriterRewrite, emptyStepStats, enrichLinkClicks, enrollmentStatus, fileBoardAlert, finalizeStepStats, formatNextAction, formatStepLabel, gateNewsletterSend, generateDripCopy, httpUrlOrNull, isInternalNurtureEmail, isTestAlertWorkspace, listUnsubscribeHeaders, mapCsvRows, newsletterCapAllows, newsletterCauseContext, newsletterCopyGenerator, newsletterCopyItemId, newsletterOpenUsageLine, newsletterUsageLine, normalizeAlertSlug, parseCsv, parseDripCopyJson, parseDripEmailId, parseNewsletterCopyItemId, preflightNewsletterCopy, publicFormMaySubscribe, queueNewsletterWriterJobs, rate, readWriterHistory, reportNewsletterStaffAlert, resendEventIsBounce, resendEventIsComplaint, resendEventIsDeliveryDelay, resolveClickRedirect, runNewsletterWriterJobs, serializeCsv, setBoardAlertSink, shortDripCopyPlan, signTrackToken, signUnsubscribeToken, stableAlertFingerprint, sweepNewsletterWriterJobs, transparentGifBytes, unsubscribeVerifySecrets, verifyResendWebhook, verifyTrackToken, verifyUnsubscribeToken, wrapTrackedHtml, writerAutoApprovedNote };
