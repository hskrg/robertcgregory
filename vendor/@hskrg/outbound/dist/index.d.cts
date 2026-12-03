import { MarketingWriteGateInput } from '@hskrg/contracts';
export { S as StoredTrackingCheck, T as TrackingDnsRecord, g as gateOutboundLiveSend, i as isDedicatedTrackingHost, p as parseTrackingChecks, s as sendingDomainOf, a as setTrackingHost, t as trackingCheckFromLookup } from './tracking-gate-CkvqSgzA.cjs';

type BrandMessageSendPlan = {
    ok: true;
    fromEmail: string;
    source: 'manual_gmail';
    remainingToday: number;
} | {
    ok: false;
    status: 400 | 409 | 429;
    error: string;
};
declare function planBrandMessageSend(input: {
    mailboxEmail: string | null | undefined;
    mailboxStatus?: 'active' | 'paused' | 'error' | null;
    dailyCap?: number | null;
    sentToday: number;
    to: string;
}): BrandMessageSendPlan;
type BrandMessageMailbox = {
    id: string;
    email: string;
    fromName?: string;
    status?: 'active' | 'paused' | 'error' | null;
    dailyCap?: number | null;
};
type BrandMessageDeps = {
    workspaceId: string;
    /** The brand's connected mailbox. Never the signed-in user's own Gmail. */
    mailbox: BrandMessageMailbox | null;
    sentToday: (mailboxId: string) => Promise<number>;
    /** Send through the brand mailbox transport; returns the RFC Message-ID. */
    transport: (msg: {
        from: string;
        fromName?: string;
        to: string;
        subject: string;
        body: string;
        inReplyTo?: string | null;
    }) => Promise<{
        messageId: string;
    }>;
    /** Writes the one Outbound Sent log row (store.recordOutbound). */
    recordOutbound: (row: {
        workspaceId: string;
        campaignId: null;
        enrollmentId: null;
        mailboxId: string;
        messageId: string;
        inReplyTo: string | null;
        fromEmail: string;
        toEmail: string;
        subject: string;
        body: string;
        stepIndex: null;
        variantIndex: null;
        source: 'manual_gmail';
    }) => Promise<void>;
};
type BrandMessageSendResult = {
    ok: true;
    fromEmail: string;
    messageId: string;
    remainingToday: number;
} | {
    ok: false;
    status: number;
    error: string;
};
/** Gate, send from the brand mailbox, then log to Outbound Sent as manual_gmail. */
declare function sendBrandMessage(deps: BrandMessageDeps, input: {
    to: string;
    subject: string;
    body: string;
    inReplyTo?: string | null;
}): Promise<BrandMessageSendResult>;
type BrandMailItem = {
    id: string;
    direction: 'in' | 'out';
    fromEmail: string;
    toEmail: string;
    subject: string;
    body: string;
    createdAt: string;
    messageId?: string | null;
};
type BrandMailHandlerDeps = BrandMessageDeps & {
    /** Newest inbound/outbound messages on the brand mailbox. */
    listInbox: (mailboxId: string) => Promise<BrandMailItem[]>;
    /** All messages with one counterparty on the brand mailbox, oldest first. */
    listThread: (mailboxId: string, counterparty: string) => Promise<BrandMailItem[]>;
};
type BrandMailResponse = {
    status: number;
    json: Record<string, unknown>;
};
type BrandMailStore = {
    listMailboxes: (workspaceId: string | null) => Promise<{
        id: string;
        email: string;
        fromName: string;
        status: string;
        dailyCap: number;
    }[]>;
    sentTodayByMailbox: (ids: string[]) => Promise<Map<string, number>>;
    recordOutbound: BrandMessageDeps['recordOutbound'];
    listInbox: (workspaceId: string, filter: string | null, limit?: number) => Promise<{
        id: string;
        mailboxId: string;
        fromEmail: string;
        mailboxEmail: string;
        subject: string;
        body: string;
        createdAt: string;
    }[]>;
    listMailboxThread: (workspaceId: string, mailboxId: string, who: string) => Promise<BrandMailItem[]>;
};
/**
 * Wire an outbound store into handleBrandMail deps. The brand app supplies only the
 * SMTP `transport` (it owns the mailbox secret key) and its workspace id.
 */
declare function createBrandMailDeps(store: BrandMailStore, workspaceId: string, transport: BrandMessageDeps['transport']): Promise<BrandMailHandlerDeps>;
/**
 * Framework-neutral handler behind /api/staff/workspace/mail on brand Staff.
 * Reads and sends only as the brand mailbox, never session.email.
 * GET: no params = inbox; ?with=<email> = thread. POST: {to, subject, body, inReplyTo?}.
 */
declare function handleBrandMail(deps: BrandMailHandlerDeps, req: {
    method: 'GET' | 'POST';
    query?: Record<string, string | undefined>;
    body?: unknown;
}): Promise<BrandMailResponse>;

/** Signed open/click token for outbound sends (no PII). */
type OutboundTrackPayload = {
    v: 1;
    workspaceId: string;
    messageId: string;
    campaignId: string | null;
    stepIndex: number | null;
    prospectId: string | null;
    /** Bound click destination. Present on click tokens only; open tokens omit it. */
    url?: string;
};
type LinkClickStat = {
    url: string;
    count: number;
    uniqueCtr: number;
};
type OutboundStepStats = {
    stepIndex: number;
    sent: number;
    opened: number;
    clicked: number;
    uniqueClicks: number;
    unsubscribed: number;
    bounced: number;
    openRate: number;
    clickRate: number;
    uniqueClickRate: number;
    linkClicks: LinkClickStat[];
};
type OutboundCampaignMetrics = {
    campaignId: string;
    steps: OutboundStepStats[];
};
/** Slice of approved brand kit JSON used for Fill (no colors required). */
type OutboundKitSlice = {
    brandName: string;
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
        examples?: string[];
    };
    growth?: {
        ads?: {
            hooks?: string[];
        };
        smm?: {
            angles?: string[];
        };
    };
    tokens?: {
        toneKeywords?: string[];
    };
};
/**
 * PLAT-496: the shared generation input, as outbound Fill takes it.
 * Build it in the brand app with @hskrg/brand-kit buildGenerationInput + generationPromptBlock.
 */
type OutboundGenerationInput = {
    /** Kit fields, run direction, and guard lines (generationPromptBlock). */
    block: string;
    /** Banned terms and must-avoid items. A draft that uses one is refused. */
    avoidTerms?: string[];
    kitId?: string | null;
};
type OutboundFillProspect = {
    email: string;
    firstName?: string | null;
    lastName?: string | null;
    company?: string | null;
    title?: string | null;
    city?: string | null;
    website?: string | null;
    fields?: Record<string, string>;
};

/**
 * PLAT-496 follow-up: the kit id and run direction an outbound Fill used, saved on the sent email
 * (outbound_messages.generation_json in each brand). Fill returns the audit; outbound-staff keeps
 * it with the draft and sends it back with focusSend; the brand stores it with the message.
 * Pure, no I/O. Never throws.
 */
type OutboundSentGeneration = {
    kitId: string | null;
    kitUpdatedAt: string | null;
    presetId: string | null;
    desk: string;
    direction: Record<string, unknown>;
    at: string;
    /** True when Staff changed the subject or body after Fill wrote it. */
    edited?: boolean;
    warnings?: string[];
    dropped?: string[];
};
/**
 * Cleans an audit from a Staff request (untrusted). Returns null when there is nothing to save
 * (no kit id and an empty direction), so a template or hand-written email stores no audit.
 */
declare function outboundSentGeneration(raw: unknown, opts?: {
    edited?: boolean;
}): OutboundSentGeneration | null;
/** Reads the stored column back (jsonb or text). */
declare function readOutboundSentGeneration(v: unknown): OutboundSentGeneration | null;
/** The column each brand's outbound store adds (code migration, run by the brand's schema step). */
declare function outboundGenerationColumnSql(table?: string): string;

declare function buildOutboundFillMessages(input: {
    kit: OutboundKitSlice;
    prospect: OutboundFillProspect;
    valueProp: string;
    intent: string;
    intentBlock?: string;
    brandBlock?: string;
    stepIndex?: number;
    seedSubject?: string;
    seedBody?: string;
    generation?: OutboundGenerationInput | null;
    /** PLAT-618 P3b: a preflight retry (what failed and how to change it; writingRewriteLines). */
    fixLines?: string[];
}): {
    system: string;
    user: string;
};
declare function parseOutboundFillJson(raw: string): {
    subject: string;
    body: string;
} | null;
type GenerateOutboundFillResult = {
    ok: true;
    subject: string;
    body: string;
} | {
    ok: false;
    error: string;
};
/** Banned terms or must-avoid items a draft used (case-insensitive). */
declare function outboundAvoidHits(text: string, terms: string[] | undefined): string[];
declare function generateOutboundFill(input: {
    openaiKey: string;
    kit: OutboundKitSlice;
    prospect: OutboundFillProspect;
    valueProp: string;
    intent: string;
    intentBlock?: string;
    brandBlock?: string;
    stepIndex?: number;
    seedSubject?: string;
    seedBody?: string;
    model?: string;
    fetch?: typeof fetch;
    marketingGate?: MarketingWriteGateInput;
    generation?: OutboundGenerationInput | null;
    /** PLAT-618 P3b: a preflight retry (what failed and how to change it). */
    fixLines?: string[];
}): Promise<GenerateOutboundFillResult>;

declare function transparentGifBytes(): Buffer;
declare function signOutboundTrackToken(payload: OutboundTrackPayload, secret: string): string;
declare function verifyOutboundTrackToken(token: string, secret: string): OutboundTrackPayload | null;
/**
 * Wrap plain text for HTML send: newlines to br, href + bare https URLs through click tracker,
 * append open pixel. Skips unsubscribe URLs.
 */
declare function wrapOutboundTrackedHtml(opts: {
    body: string;
    openPixelUrl: string;
    clickWrap: (targetUrl: string) => string;
}): string;
declare function buildOutboundClickUrl(base: string, token: string, targetUrl: string): string;
declare function buildOutboundOpenUrl(base: string, token: string): string;
/** Normalize http(s) URLs; returns null for anything else. */
declare function httpUrlOrNull(raw: string): string | null;
/**
 * Click redirect only when the HMAC payload binds a matching http(s) URL.
 * Missing, invalid, or mismatched tokens never follow bare `u=`.
 */
declare function resolveOutboundClickRedirect(token: string, queryUrl: string, secret: string): {
    payload: OutboundTrackPayload;
    dest: string;
} | null;

declare function rate(part: number, whole: number): number;
declare function emptyOutboundStepStats(stepIndex?: number): OutboundStepStats;
declare function finalizeOutboundStepStats(s: OutboundStepStats): OutboundStepStats;
declare function enrichOutboundLinkClicks(links: Array<{
    url: string;
    count: number;
}>, sent: number): LinkClickStat[];

/** CASL helpers for Canadian cold email. Framework-neutral. */
type OutboundConsentBasis = 'express' | 'implied_published' | 'implied_ebr' | 'none';
declare function isCanadianProspect(input: {
    email?: string | null;
    country?: string | null;
    province?: string | null;
    state?: string | null;
    postalCode?: string | null;
    city?: string | null;
    fields?: Record<string, unknown> | null;
}): boolean;
declare function consentAllowsSend(input: {
    basis: OutboundConsentBasis | string | null | undefined;
    source?: string | null;
}): {
    ok: true;
} | {
    ok: false;
    reason: string;
};
declare function complianceFooterLines(input: {
    senderCompany: string;
    postalAddress: string;
    unsubscribeUrl: string;
    /** CASL: phone, email, or web contact */
    contactLine?: string | null;
    canadian?: boolean;
}): string[];

/** Link/open scanner detection for outbound engagement pulls. */
declare function isLikelyTrackBot(input: {
    userAgent?: string | null;
    sentAtMs?: number | null;
    nowMs?: number;
}): boolean;

declare function signOutboundUnsubscribeToken(workspaceId: string, email: string, secret: string): string;
/** Accepts any of the given secrets (current secret first, then grace secrets). */
declare function verifyOutboundUnsubscribeToken(token: string, secrets: readonly string[]): {
    workspaceId: string;
    email: string;
} | null;
/** RFC 2369 + RFC 8058 headers so Gmail and Yahoo show one-click unsubscribe. */
declare function outboundListUnsubscribeHeaders(url: string): Record<string, string>;

/** Production secret requirements for outbound tracking / unsubscribe. */
declare function isOutboundProductionRuntime(env?: NodeJS.ProcessEnv): boolean;
declare function requireOutboundTrackSecret(env?: NodeJS.ProcessEnv): string;
declare function requireOutboundUnsubscribeSecret(env?: NodeJS.ProcessEnv): string;

/** Monthly usage meters for Fill (OpenAI) and Places enrichment. Places stays at 0. */
type OutboundUsageMeter = 'fill' | 'places';
declare const OUTBOUND_DEFAULT_MONTHLY_CAPS: Record<OutboundUsageMeter, number>;
declare function outboundMonthKey(d?: Date): string;
declare function remainingOutboundUsage(limit: number, used: number): number;
/** Places API is banned. The cap is 0 and callers must no-op. */
declare function placesEnrichmentEnabled(): false;
declare function fillUsageLine(used: number, cap?: number): string;
declare function placesUsageLine(): string;
declare function fillCapAllows(used: number, cap?: number): {
    ok: true;
} | {
    ok: false;
    message: string;
};

/**
 * Flag Focus / outbound addresses whose mailbox domain does not match the
 * company website (or known company domain field). Free-mail inboxes always
 * pass. A creator or social profile (Kick, Twitch, YouTube, and similar) is
 * not the lead's own domain, so it is not compared.
 */
/** Registrable-ish host from an email or URL. Empty when missing / invalid. */
declare function hostFromEmailOrUrl(raw: string | null | undefined): string;
declare function isFreeMailHost(host: string): boolean;
type DomainMatchInput = {
    email: string;
    website?: string | null;
    company?: string | null;
    /** Optional explicit company domain (fields.domain, fields.website_domain, …). */
    companyDomain?: string | null;
};
type DomainMatchResult = {
    ok: true;
} | {
    ok: false;
    message: string;
    emailHost: string;
    companyHost: string;
};
/**
 * Refuse a send when the To address is on a different org domain than the
 * company site. Free-mail To addresses always pass. A platform profile passes.
 * Missing company host passes (nothing to compare).
 */
declare function focusEmailDomainMatch(input: DomainMatchInput): DomainMatchResult;
/** Focus should move to the next lead and show this reason. Never a bare 400. */
declare function focusSkipError(message: string): Error & {
    status: 422;
    action: 'skip';
};

/** Domain part of an email, lowercased. Null when the address has no @host. */
declare function emailDomain(email: string): string | null;
/**
 * True when the recipient domain publishes at least one MX record.
 * Used before Focus touch 1 so we do not burn a send on a dead domain.
 */
declare function recipientDomainHasMx(email: string, resolver?: (host: string) => Promise<unknown[]>): Promise<boolean>;

/**
 * Pavilion Focus touch 1 may go only to the PTO, PTA, or PTSA's own address.
 * School, district, county school system, city or county government, and
 * vendor inboxes are skipped.
 */
type PavilionFocusTouchInput = {
    email: string;
    website?: string | null;
    company?: string | null;
};
type PavilionFocusTouchResult = {
    ok: true;
} | {
    ok: false;
    message: string;
};
/** District, school-system, charter-network, and government mailbox hosts. */
declare function isSchoolOrGovHost(host: string): boolean;
/** The association's own inbox, not the school or a vendor. */
declare function isPtoPtaOwnAddress(email: string): boolean;
declare function pavilionFocusTouchBlock(input: PavilionFocusTouchInput): PavilionFocusTouchResult;
/**
 * Pavilion send gate. A PTO, PTA, PTSA, or free-provider address skips the
 * company-site domain check. School, district, county, .gov, .edu, .k12, and
 * vendor inboxes still fail.
 */
declare function pavilionFocusSendGate(input: PavilionFocusTouchInput & {
    companyDomain?: string | null;
}): PavilionFocusTouchResult;

/**
 * Gmail Sent sync. Our own Focus and campaign sends are already in the ledger.
 * Match those by Message-ID and skip them. If Gmail kept a different Message-ID,
 * a Focus send to the same recipient within five minutes is the same mail.
 * A manual_gmail_reply tag is only for a Sent message that answers an inbound
 * from that lead and is not already logged.
 */
declare function normalizeMessageId(id: string | null | undefined): string;
type FocusSendRef = {
    messageId?: string | null;
    toEmail?: string | null;
    sentAt?: string | Date | null;
};
declare function matchesFocusSend(input: {
    messageId?: string | null;
    toEmail?: string | null;
    sentAt?: string | Date | null;
    focusSends: FocusSendRef[];
}): boolean;
type GmailSentPlan = {
    /** Write a Sent-desk row. False when this mail is already logged. */
    record: boolean;
    /** Timeline tag. True only for a reply to an inbound from this lead. */
    tagReply: boolean;
    /** Desk source when a row is written. */
    source: 'focus' | 'manual_gmail';
};
declare function planGmailSentSync(input: {
    messageId?: string | null;
    inReplyTo?: string | null;
    references?: string[] | null;
    toEmail?: string | null;
    sentAt?: string | Date | null;
    ledgerMessageIds: string[];
    inboundMessageIdsFromLead: string[];
    /** Focus send ledger (Message-ID, or recipient plus sent time). */
    focusSends?: FocusSendRef[];
}): GmailSentPlan;

/**
 * Sent desk query. Table names are brand prefixes, never request input.
 * Date, source, status, and search are bound parameters.
 */
type SentDeskTables = {
    messages: string;
    prospects: string;
    suppressions: string;
    failures: string;
    activities: string;
    dripEvents: string | null;
    dripOptins: string | null;
    dripSteps: string | null;
};
declare function outboundSentListSql(t: SentDeskTables): string;
declare const SENT_BACKFILL_SINCE = "2026-11-01";

/**
 * Focus desk "Emails X of target" numerator.
 * Counts today's America/New_York Focus touch-1 rows from the send ledger that
 * landed as successful source=focus messages (matches Sent → Focus filter).
 * Skips failed/skipped claims, campaign follow-ups, and manual mail.
 */
type FocusVelocityTables = {
    sends: string;
    messages: string;
    activities: string;
};
/**
 * SQL: count Focus touch-1 emails for workspace $1 on the current America/New_York day.
 * Bind: [workspaceId]
 */
declare function focusTouch1EmailCountSql(t: Pick<FocusVelocityTables, 'sends' | 'messages'>): string;
/**
 * SQL: count Focus call activities for workspace $1 on the current America/New_York day.
 * Bind: [workspaceId]
 */
declare function focusCallCountSql(t: Pick<FocusVelocityTables, 'activities'>): string;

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
    /** True when the check could not measure (no ffmpeg, unreadable file). Counts as a pass. */
    skipped?: boolean;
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
    };
    run(input: I): PreflightCheckResult | Promise<PreflightCheckResult>;
    /** The exact pass criteria in plain language. */
    howToPass: string;
    /** A suggested manual fix for an operator. */
    manualFix: string;
    /** Exactly three distinct steps, tried in order on retries 1, 2 and 3. */
    ladder: readonly [PreflightLadderStep, PreflightLadderStep, PreflightLadderStep];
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
};
type PreflightRegistry<I> = {
    register(check: PreflightCheck<I>): PreflightRegistry<I>;
    get(id: string): PreflightCheck<I> | undefined;
    all(): PreflightCheck<I>[];
    /** Checks that apply to this kind and channel, in registration order. */
    forTarget(kind: PreflightKind, channel?: string): PreflightCheck<I>[];
};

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
type WritingBrandRules = {
    /** Words or names that must never appear (brand kit generation.bannedTerms, house phrases). */
    bannedTerms?: readonly string[];
    /** 'i' = first person singular only (RCG). */
    voice?: 'i' | 'we';
    /** The brand's marketing ban finder (Pavilion: findBannedPavilionMarketingTerms). */
    marketingBan?: ((text: string) => WritingBannedHit[]) | null;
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
    /** links, banned-terms, dashes, marketing-ban, merge-tags, voice. */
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

declare const OUTBOUND_PREFLIGHT_TARGET: {
    kind: "email";
    channel: string;
};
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
}): WritingBrandRules;
/** The prospect's consent refusal under CASL (null when the send is allowed). */
declare function outboundConsentRefusal(p: {
    email: string;
    country?: string | null;
    province?: string | null;
    state?: string | null;
    postalCode?: string | null;
    fields?: Record<string, unknown> | null;
    consentBasis?: string | null;
    consentSource?: string | null;
}): string | null;
type OutboundSendInput = {
    /** Stable per message: enrollment id and step, or the Focus prospect id. */
    id: string;
    title?: string;
    subject: string;
    /** The body as it would go out, footer included. */
    body: string;
    fromName: string;
    fromEmail?: string;
    to: {
        email: string;
        suppressed?: string | boolean | null;
        consentRefusal?: string | null;
    };
    settings: {
        senderCompany: string;
        postalAddress: string;
        contactLine?: string | null;
    };
    unsubscribeUrl: string;
    /** True when the mailer sets List-Unsubscribe from unsubscribeUrl (sendPlainEmail listUnsubscribeUrl). */
    listUnsubscribe?: boolean;
    canadian?: boolean;
    brand?: WritingBrandRules;
};
type OutboundSendGate = {
    ok: true;
    subject: string;
    body: string;
    fromName: string;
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
/**
 * The hard gate at every outbound send. Runs the checks, retries up to 3 times with code repairs
 * (footer, headers, dashes, first person, tag fallbacks, dropping a banned sentence), and returns
 * the copy to send, a skip (recipient rule), or a refusal with how to pass.
 */
declare function gateOutboundSend(input: OutboundSendInput, opts?: {
    now?: () => Date;
}): Promise<OutboundSendGate>;
type OutboundCopyVariant = {
    subject: string;
    body: string;
};
type OutboundCopyStep<V extends OutboundCopyVariant = OutboundCopyVariant> = {
    id?: string;
    variants: V[];
};
type OutboundCopyPreflightResult<S> = {
    ok: boolean;
    /** The steps after any code or writer repairs (same shape, extra fields kept). */
    steps: S[];
    changed: boolean;
    /** One record per step variant, keyed "step N variant M" (step and variant are 0-based). */
    records: Array<{
        key: string;
        step: number;
        variant: number;
        record: PreflightRecord;
    }>;
    /** Plain lines for the 400 body: each failing variant with how to pass. */
    problems: string[];
};
/**
 * Campaign copy preflight: each step variant is checked as a template (footer added at send).
 * Retries: code repairs, then hooks.rewrite (the desk's Fill) when given. Gone links (404/410)
 * are probed once here when `fetch` is given.
 */
declare function preflightOutboundCopy<V extends OutboundCopyVariant, S extends OutboundCopyStep<V>>(opts: {
    campaignId: string;
    campaignName?: string;
    steps: readonly S[];
    fromName?: string;
    brand?: WritingBrandRules;
    hooks?: Pick<WritingHooks, 'rewrite'>;
    fetch?: typeof fetch;
    notify?: PreflightItemNotify;
    /** An owner passes failing copy with a written reason (10+ characters). Audited on each record. */
    override?: {
        by: string;
        reason: string;
    } | null;
    /**
     * P3b: false when the desk queues a writer job for the failing variants (queueOutboundWriterJobs):
     * the job files the card if the writer cannot fix it either. Default true.
     */
    announceFailures?: boolean;
    now?: () => Date;
}): Promise<OutboundCopyPreflightResult<S>>;
/** The 400 body when copy fails at Approve or Start. */
declare function outboundCopyRefusal(result: OutboundCopyPreflightResult<unknown>): {
    error: string;
    problems: string[];
};
/** The send refusal as plain text (desk failure row, error report). */
declare function outboundSendRefusalText(gate: Extract<OutboundSendGate, {
    ok: false;
}>, item: {
    id: string;
    title?: string;
}): string;
/** The jobs table desk for outbound copy. */
declare const OUTBOUND_WRITER_DESK = "outbound";
declare function outboundCopyItemId(workspaceId: string, campaignId: string, step: number, variant: number): string;
declare function parseOutboundCopyItemId(id: string): {
    workspaceId: string;
    campaignId: string;
    step: number;
    variant: number;
} | null;
/**
 * After Approve copy refused: queue one writer job per variant that is still in review (not
 * overridden). The variant copy queued is the copy the desk saved (code repairs included).
 */
declare function queueOutboundWriterJobs<S extends OutboundCopyStep>(db: WritingJobsDb, opts: {
    workspaceId: string;
    campaignId: string;
    campaignName?: string;
    result: OutboundCopyPreflightResult<S>;
    fromName?: string;
    now?: Date;
}): Promise<WritingQueueResult[]>;
/** What the desk's Fill gets for a preflight retry (the template, what failed, how to change it). */
type OutboundFillRetry = {
    workspaceId: string;
    campaignId: string;
    step: number;
    seedSubject: string;
    seedBody: string;
    mode: 'rewrite' | 'regenerate';
    /** Lines for the writer prompt (generateOutboundFill fixLines). */
    fixLines: string[];
};
/** Wrap the desk's Fill as the preflight writer hook. */
declare function outboundFillRewrite(fill: (req: OutboundFillRetry) => Promise<{
    subject: string;
    body: string;
} | null>): NonNullable<WritingHooks['rewrite']>;
/** Put a green variant back on the campaign steps when the stored copy is still the queued copy. */
declare function applyOutboundWriterCopy<V extends OutboundCopyVariant, S extends OutboundCopyStep<V>>(steps: readonly S[], id: string, draft: Pick<WritingDraft, 'subject' | 'body'>, origin: string): S[] | null;
/** What the desk's approve hook gets when a writer retry made a variant green and it was written back. */
type OutboundWriterApproval = {
    workspaceId: string;
    campaignId: string;
    step: number;
    variant: number;
    id: string;
    /** Retries the job took (the N in "writer retry N"). */
    retries: number;
    /** The history line: "Auto-approved after preflight passed (writer retry N)". */
    note: string;
};
type OutboundWriterRunOptions = {
    rewrite: NonNullable<WritingHooks['rewrite']>;
    /** The workspace's rules (brand kit banned terms...), per item. */
    brand?: (workspaceId: string) => Promise<WritingBrandRules | undefined>;
    fetch?: typeof fetch;
    notify?: (at: {
        workspaceId: string;
        campaignId: string;
        id: string;
    }) => PreflightItemNotify | undefined;
    writeBack: (id: string, draft: WritingDraft, origin: string) => Promise<boolean>;
    /**
     * Rob's rule (12/1): an item that passes every preflight check proceeds on its own, with no
     * human review. Called only after a writer job passed AND its copy was written back (nobody
     * edited the variant since it was queued). The desk approves the campaign exactly as Approve
     * copy would (checkOutboundAutoApprove, then copyApproved) and returns whether it approved.
     * On true the item's history gets writerAutoApprovedNote(N).
     */
    approve?: (at: OutboundWriterApproval) => Promise<boolean>;
    budgetMs?: number;
    now?: () => Date;
};
/** Results of a writer run; `autoApproved` marks the item whose retry approved the campaign. */
type OutboundWriterResult = PreflightJobResult & {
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
 * The approve hook's check: the whole campaign as stored is fully green now, exactly the gate
 * Approve copy runs (every step has a subject and body; every variant passes preflight with no
 * repair left to make). Code only: no writer, no card. Already approved copy is left alone.
 */
declare function checkOutboundAutoApprove<V extends OutboundCopyVariant, S extends OutboundCopyStep<V>>(opts: {
    campaignId: string;
    campaignName?: string;
    steps: readonly S[] | null | undefined;
    approved?: boolean;
    brand?: WritingBrandRules;
    fetch?: typeof fetch;
    now?: () => Date;
}): Promise<{
    ok: true;
} | {
    ok: false;
    why: string;
}>;
/** Run queued outbound writer jobs (after() on Approve copy, and the outbound tick sweep). Never throws. */
declare function runOutboundWriterJobs(db: WritingJobsDb, ids: readonly string[], opts: OutboundWriterRunOptions): Promise<OutboundWriterResult[]>;
/** The sweep: every waiting outbound writer job. */
declare function sweepOutboundWriterJobs(db: WritingJobsDb, opts: OutboundWriterRunOptions): Promise<{
    waiting: number;
    results: OutboundWriterResult[];
}>;

export { type BrandMailHandlerDeps, type BrandMailItem, type BrandMailResponse, type BrandMessageDeps, type BrandMessageMailbox, type BrandMessageSendPlan, type BrandMessageSendResult, type DomainMatchInput, type DomainMatchResult, type FocusSendRef, type FocusVelocityTables, type GenerateOutboundFillResult, type GmailSentPlan, type LinkClickStat, OUTBOUND_DEFAULT_MONTHLY_CAPS, OUTBOUND_PREFLIGHT_TARGET, OUTBOUND_WRITER_DESK, type OutboundCampaignMetrics, type OutboundConsentBasis, type OutboundCopyPreflightResult, type OutboundCopyStep, type OutboundCopyVariant, type OutboundFillProspect, type OutboundFillRetry, type OutboundGenerationInput, type OutboundKitSlice, type OutboundSendGate, type OutboundSendInput, type OutboundSentGeneration, type OutboundStepStats, type OutboundTrackPayload, type OutboundUsageMeter, type OutboundWriterApproval, type OutboundWriterResult, type OutboundWriterRunOptions, type PavilionFocusTouchInput, type PavilionFocusTouchResult, type PreflightItemNotify, type PreflightRecord, SENT_BACKFILL_SINCE, type SentDeskTables, WRITING_JOBS_SQL, type WriterHistoryEntry, type WritingBrandRules, type WritingJobsDb, announcePreflight, applyOutboundWriterCopy, buildOutboundClickUrl, buildOutboundFillMessages, buildOutboundOpenUrl, checkOutboundAutoApprove, complianceFooterLines, consentAllowsSend, createBrandMailDeps, emailDomain, emptyOutboundStepStats, enrichOutboundLinkClicks, fillCapAllows, fillUsageLine, finalizeOutboundStepStats, focusCallCountSql, focusEmailDomainMatch, focusSkipError, focusTouch1EmailCountSql, gateOutboundSend, generateOutboundFill, handleBrandMail, hostFromEmailOrUrl, httpUrlOrNull, isCanadianProspect, isFreeMailHost, isLikelyTrackBot, isOutboundProductionRuntime, isPtoPtaOwnAddress, isSchoolOrGovHost, matchesFocusSend, memoryWritingJobsDb, normalizeMessageId, outboundAvoidHits, outboundBrandRules, outboundConsentRefusal, outboundCopyItemId, outboundCopyRefusal, outboundFillRewrite, outboundGenerationColumnSql, outboundListUnsubscribeHeaders, outboundMonthKey, outboundPreflightRegistry, outboundSendRefusalText, outboundSentGeneration, outboundSentListSql, parseOutboundCopyItemId, parseOutboundFillJson, pavilionFocusSendGate, pavilionFocusTouchBlock, placesEnrichmentEnabled, placesUsageLine, planBrandMessageSend, planGmailSentSync, preflightOutboundCopy, queueOutboundWriterJobs, rate, readOutboundSentGeneration, readWriterHistory, readWritingJob, recipientDomainHasMx, remainingOutboundUsage, requireOutboundTrackSecret, requireOutboundUnsubscribeSecret, resolveOutboundClickRedirect, runOutboundWriterJobs, sendBrandMessage, signOutboundTrackToken, signOutboundUnsubscribeToken, sweepOutboundWriterJobs, transparentGifBytes, verifyOutboundTrackToken, verifyOutboundUnsubscribeToken, wrapOutboundTrackedHtml, writerAutoApprovedNote, writingJobsReady };
