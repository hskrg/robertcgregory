import { MarketingWriteGateInput } from '@hskrg/contracts';
export { S as StoredTrackingCheck, T as TrackingDnsRecord, g as gateOutboundLiveSend, i as isDedicatedTrackingHost, p as parseTrackingChecks, s as sendingDomainOf, a as setTrackingHost, t as trackingCheckFromLookup } from './tracking-gate-CkvqSgzA.cjs';
import { e as PreflightGenerator, f as PreflightRecord, W as WritingBrandRules, g as PreflightJobResult, b as WritingHooks, h as PreflightItemNotify, i as WritingDraft, j as PreflightCauseContext, k as WritingPreflightInput, l as WritingJobsDb, m as WritingQueueResult } from './preflight-registry-oeh1afLq.cjs';
export { O as OUTBOUND_PREFLIGHT_TARGET, n as WRITING_JOBS_SQL, p as announcePreflight, q as appendOutboundSignature, r as memoryWritingJobsDb, o as outboundBrandRules, d as outboundPreflightRegistry, s as readWritingJob, w as writingJobsReady } from './preflight-registry-oeh1afLq.cjs';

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

/**
 * PLAT-814: what the outreach preflight checks, told to the writer up front so the first draft is
 * right (opener, no placeholders, no tracking claims, company name as given, a sign-off).
 */
declare const OUTBOUND_FILL_COPY_RULES: readonly string[];
/**
 * PLAT-814: the code side of the same rules, run on every Fill draft before anyone sees it: a bare
 * fallback opener gets its greeting, a doubled word is said once, and a draft that ends without a
 * name is signed (the sender's name, or the {{sender_name}} tag for a template).
 */
declare function finishOutboundFill(draft: {
    subject: string;
    body: string;
}, opts?: {
    senderName?: string | null;
}): {
    subject: string;
    body: string;
};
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
    /** PLAT-814: the mailbox From name, when the draft is for one person (Focus). Templates leave it out. */
    senderName?: string | null;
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
    /** PLAT-814: the mailbox From name for a one-person draft; omitted, the draft ends on {{sender_name}}. */
    senderName?: string | null;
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

/** PLAT-876: this package's version, stamped on the generator in the preflight cause log. */
declare const OUTBOUND_PACKAGE_VERSION = "1.4.13";
/**
 * PLAT-876: who writes outbound copy: the desk's Fill (generateOutboundFill, the outbound-fill
 * prompt). A desk whose copy came from elsewhere passes its own generator.
 */
declare const OUTBOUND_COPY_GENERATOR: PreflightGenerator;
/** Who made an outbound item, for the record's causes (desk, brand, workspace, generator). */
type OutboundCause = {
    brand?: string;
    workspace?: string;
    generator?: PreflightGenerator | null;
};
/** PLAT-876: the cause context for one outbound item: the generator and writingCauseInputs (counts and flags only). */
declare function outboundCauseContext(itemId: string, cause?: OutboundCause): PreflightCauseContext<WritingPreflightInput>;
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
    /** PLAT-876: who made the copy (default the desk's Fill) and the brand/workspace, for the causes. */
    cause?: OutboundCause;
    /** PLAT-876: the message's stored record (a resend appends to its causes). */
    previous?: PreflightRecord | null;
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
    /**
     * P3b: false when the desk queues a writer job for the failing variants (queueOutboundWriterJobs):
     * the job files the card if the writer cannot fix it either. Default true.
     */
    announceFailures?: boolean;
    now?: () => Date;
    /** PLAT-876: who made the copy (default the desk's Fill) and the brand/workspace, for the causes. */
    cause?: OutboundCause;
    /** PLAT-876: each variant's stored record, so a rerun appends to its causes instead of starting over. */
    previous?: (at: {
        step: number;
        variant: number;
        key: string;
    }) => PreflightRecord | null | undefined;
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
    /** PLAT-876: the brand and the generator (default the desk's Fill) for the causes; the workspace comes from the item id. */
    cause?: {
        brand?: string;
        generator?: PreflightGenerator | null;
    };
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

/**
 * The SMTP / preflight From display name.
 *
 * mailbox.fromName wins when it is a real person or brand name. If it is
 * missing or looks like an email, sends fall back to Settings "Sender
 * company" (the legal footer entity). That company field is not the From
 * name and must not be overwritten to change how a message is addressed.
 */
declare const OUTBOUND_FROM_NAME_MAX = 120;
type OutboundFromNameResult = {
    ok: true;
    value: string;
} | {
    ok: false;
    error: string;
};
declare function validateOutboundFromName(raw: unknown): OutboundFromNameResult;
/** mailbox.fromName first; otherwise Sender company. Empty if both are missing. */
declare function outboundFromDisplayName(fromName: string | null | undefined, senderCompany?: string | null): string;
type MailboxFromNameSave = {
    ok: true;
    value: string;
    body: {
        action: 'updateMailbox';
        mailboxId: string;
        fromName: string;
        reason: string;
    };
} | {
    ok: false;
    error: string;
};
declare function mailboxFromNameSaveBody(mailboxId: string, fromName: string): MailboxFromNameSave;

export { type BrandMailHandlerDeps, type BrandMailItem, type BrandMailResponse, type BrandMessageDeps, type BrandMessageMailbox, type BrandMessageSendPlan, type BrandMessageSendResult, type DomainMatchInput, type DomainMatchResult, type FocusSendRef, type FocusVelocityTables, type GenerateOutboundFillResult, type GmailSentPlan, type LinkClickStat, type MailboxFromNameSave, OUTBOUND_COPY_GENERATOR, OUTBOUND_DEFAULT_MONTHLY_CAPS, OUTBOUND_FILL_COPY_RULES, OUTBOUND_FROM_NAME_MAX, OUTBOUND_PACKAGE_VERSION, OUTBOUND_WRITER_DESK, type OutboundCampaignMetrics, type OutboundCause, type OutboundConsentBasis, type OutboundCopyPreflightResult, type OutboundCopyStep, type OutboundCopyVariant, type OutboundFillProspect, type OutboundFillRetry, type OutboundFromNameResult, type OutboundGenerationInput, type OutboundKitSlice, type OutboundSendGate, type OutboundSendInput, type OutboundSentGeneration, type OutboundStepStats, type OutboundTrackPayload, type OutboundUsageMeter, type OutboundWriterApproval, type OutboundWriterResult, type OutboundWriterRunOptions, type PavilionFocusTouchInput, type PavilionFocusTouchResult, PreflightItemNotify, PreflightRecord, SENT_BACKFILL_SINCE, type SentDeskTables, type WriterHistoryEntry, WritingBrandRules, WritingJobsDb, applyOutboundWriterCopy, buildOutboundClickUrl, buildOutboundFillMessages, buildOutboundOpenUrl, checkOutboundAutoApprove, complianceFooterLines, consentAllowsSend, createBrandMailDeps, emailDomain, emptyOutboundStepStats, enrichOutboundLinkClicks, fillCapAllows, fillUsageLine, finalizeOutboundStepStats, finishOutboundFill, focusCallCountSql, focusEmailDomainMatch, focusSkipError, focusTouch1EmailCountSql, gateOutboundSend, generateOutboundFill, handleBrandMail, hostFromEmailOrUrl, httpUrlOrNull, isCanadianProspect, isFreeMailHost, isLikelyTrackBot, isOutboundProductionRuntime, isPtoPtaOwnAddress, isSchoolOrGovHost, mailboxFromNameSaveBody, matchesFocusSend, normalizeMessageId, outboundAvoidHits, outboundCauseContext, outboundConsentRefusal, outboundCopyItemId, outboundCopyRefusal, outboundFillRewrite, outboundFromDisplayName, outboundGenerationColumnSql, outboundListUnsubscribeHeaders, outboundMonthKey, outboundSendRefusalText, outboundSentGeneration, outboundSentListSql, parseOutboundCopyItemId, parseOutboundFillJson, pavilionFocusSendGate, pavilionFocusTouchBlock, placesEnrichmentEnabled, placesUsageLine, planBrandMessageSend, planGmailSentSync, preflightOutboundCopy, queueOutboundWriterJobs, rate, readOutboundSentGeneration, readWriterHistory, recipientDomainHasMx, remainingOutboundUsage, requireOutboundTrackSecret, requireOutboundUnsubscribeSecret, resolveOutboundClickRedirect, runOutboundWriterJobs, sendBrandMessage, signOutboundTrackToken, signOutboundUnsubscribeToken, sweepOutboundWriterJobs, transparentGifBytes, validateOutboundFromName, verifyOutboundTrackToken, verifyOutboundUnsubscribeToken, wrapOutboundTrackedHtml, writerAutoApprovedNote };
