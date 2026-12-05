import { OutboundCampaignSettings, OutboundProspect, OutboundReplyClass, OutboundStep, OutboundEnrollmentStatus } from '@hskrg/contracts';
import { S as StoredTrackingCheck } from './tracking-gate-CkvqSgzA.cjs';

/**
 * Outbound desk table map. Brands pass physical names; the shared store never hard-codes prefixes.
 */
type OutboundQuery = (text: string, params?: unknown[]) => Promise<{
    rows: Array<Record<string, unknown>>;
    rowCount?: number | null;
}>;
type OutboundTables = {
    settings: string;
    mailboxes: string;
    prospects: string;
    campaigns: string;
    enrollments: string;
    messages: string;
    suppressions: string;
    activities: string;
    email_events: string;
    sends: string;
    send_failures: string;
    usage: string;
};
type OutboundDripTables = {
    events: string;
    optins: string;
    steps: string;
};
declare const OUTBOUND_TABLE_KEYS: readonly ["settings", "mailboxes", "prospects", "campaigns", "enrollments", "messages", "suppressions", "activities", "email_events", "sends", "send_failures", "usage"];
declare function ident(name: string): string;
/** Column names from a brand's existing CREATE TABLE and ALTER TABLE statements. */
declare function columnsInCreateTable(sql: string, table: string): string[];
/**
 * Fail when the brand table map names a table missing from schemaSql, or when a required
 * column is absent. Call at store construct / health boot.
 */
declare function assertOutboundDesk(schemaSql: string, tables: OutboundTables): void;

/**
 * Staff Outbound desk database. Brands pass their existing tables and a query client.
 * Does not create tables, rename columns, or copy rows across brands.
 */

type ProspectListPoolStats = {
    name: string;
    total: number;
    phonePending: number;
    contacted: number;
    contactableNeverEmailed: number;
    sources: {
        source: string;
        count: number;
    }[];
};
type OutboundSettings = {
    workspaceId: string;
    senderCompany: string;
    postalAddress: string;
};
type OutboundMailbox = {
    id: string;
    workspaceId: string;
    email: string;
    fromName: string;
    smtpHost: string;
    smtpPort: number;
    imapHost: string;
    imapPort: number;
    username: string;
    dailyCap: number;
    rampStartedOn: string;
    signature: string;
    status: 'active' | 'paused' | 'error';
    lastError: string | null;
    lastSentAt: string | null;
};
type OutboundMailboxSecret = OutboundMailbox & {
    secretEnc: string;
    imapLastUid: number;
    imapSentLastUid: number;
};
/**
 * PLAT-592: a pause is never silent. "Paused by <who> at <time>: <reason>" for a manual pause
 * (Staff Pause, a bot or a script). Null when nobody is named, so an old caller keeps last_error.
 */
declare function outboundPauseNote(input: {
    actor?: string | null;
    reason?: string | null;
    at?: string | null;
}): string | null;
/** Campaign settings stored as jsonb. copyApproved is Staff-only and lives on the row. */
type CampaignSettings = OutboundCampaignSettings & {
    copyApproved?: boolean; /** PLAT-592: who paused it and why. */
    pausedNote?: string;
};
type OutboundCampaign = {
    id: string;
    workspaceId: string;
    name: string;
    status: 'draft' | 'active' | 'paused';
    settings: CampaignSettings;
    steps: OutboundStep[];
    createdAt: string;
};
type OutboundCampaignStats = {
    enrolled: number;
    active: number;
    sent: number;
    replied: number;
    interested: number;
    bounced: number;
    unsubscribed: number;
};
type DueEnrollment = {
    id: string;
    workspaceId: string;
    campaignId: string;
    stepIndex: number;
    mailboxId: string | null;
    threadMessageId: string | null;
    threadSubject: string | null;
    lastSentAt: string | null;
    prospect: OutboundProspect & {
        id: string;
    };
};
type InboxMessage = {
    id: string;
    campaignId: string | null;
    campaignName: string | null;
    mailboxId: string;
    mailboxEmail: string;
    fromEmail: string;
    subject: string;
    body: string;
    classification: OutboundReplyClass | null;
    read: boolean;
    createdAt: string;
    prospectName: string | null;
    company: string | null;
};
type MailReviewItem = {
    id: string;
    email: string;
    brand: string;
    campaignName: string;
    kind: string;
    reason: string;
    suggestedEmail: string;
    /** Other address-change candidates for one-click chips. */
    suggestedAlternatives: string[];
    oooUntil: string;
    createdAt: string;
    /** True when the address is on the outbound suppression list. */
    suppressed: boolean;
    /** open | replaced | done | dismissed */
    status: string;
    resolvedBy?: string;
    resolvedAt?: string;
    /** When status was closed by Replace: the new address. */
    replacedWith?: string;
};

type OutboundStoreOptions = {
    query: OutboundQuery;
    ready?: () => Promise<void>;
    tables: OutboundTables;
    schemaSql: string;
    newId: (prefix: string) => string;
    dripTables?: OutboundDripTables | null;
    cronAllowWorkspaces?: readonly string[] | null;
    /**
     * PLAT-687: the brand's own demo or listing workspaces the outbound cron never sends from. An entry
     * ending in `*` is a prefix (`org_demo_*`). The package ships none; `demo` is always blocked.
     * Ignored when cronAllowWorkspaces is set.
     */
    cronBlockedWorkspaces?: readonly string[] | null;
    withAdvisoryLock?: <T>(key: number, fn: () => Promise<T>) => Promise<T | null>;
    /** Run fn on one pooled client inside BEGIN/COMMIT (Replace needs this). */
    withTransaction?: <T>(fn: (query: OutboundQuery) => Promise<T>) => Promise<T>;
    pushCrmSuppression?: (email: string, reason: string) => Promise<void>;
    /**
     * PLAT-502: called after each sent email and each recorded send failure or skip, so the brand
     * writes its desk log (deskStep('outbound', ...)). Errors from the hook are ignored.
     */
    onDeskEvent?: (event: OutboundDeskEvent) => Promise<void> | void;
    /**
     * PLAT-496: the messages table has generation_json (outboundGenerationColumnSql), so
     * recordOutbound saves the Fill audit with the sent email. Off by default.
     */
    generationColumn?: boolean;
};
/** One outbound step for the brand's desk log. objectId is "to:<recipient>" so a later send clears a failure. */
type OutboundDeskEvent = {
    step: 'sent' | 'failed' | 'skipped';
    workspaceId: string;
    objectId: string;
    source: string;
    request: string;
    reason?: string;
    meta: Record<string, unknown>;
};
declare function outboundDeskObjectId(toEmail: string): string;
declare function createOutboundStore(opts: OutboundStoreOptions): {
    loadSettings: (workspaceId: string) => Promise<OutboundSettings>;
    saveSettings: (s: OutboundSettings) => Promise<void>;
    loadTrackingChecks: (workspaceId: string) => Promise<Record<string, StoredTrackingCheck>>;
    saveTrackingHost: (workspaceId: string, domain: string, host: string) => Promise<string | null>;
    saveTrackingCheck: (workspaceId: string, domain: string, check: StoredTrackingCheck) => Promise<void>;
    outboundFillUsed: (workspaceId: string, now?: Date) => Promise<number>;
    bumpOutboundFill: (workspaceId: string, now?: Date) => Promise<void>;
    publicMailbox: (m: OutboundMailboxSecret) => OutboundMailbox;
    listMailboxes: (workspaceId: string | null) => Promise<OutboundMailboxSecret[]>;
    getMailbox: (workspaceId: string, id: string) => Promise<OutboundMailboxSecret | null>;
    insertMailbox: (m: Omit<OutboundMailboxSecret, "lastError" | "lastSentAt" | "imapLastUid" | "imapSentLastUid" | "status" | "rampStartedOn">) => Promise<void>;
    updateMailbox: (workspaceId: string, id: string, patch: {
        dailyCap?: number;
        status?: "active" | "paused";
        signature?: string;
        fromName?: string;
        /** PLAT-592: who paused it (Staff email or a bot id) and why. Stored in last_error; Resume clears it. */
        actor?: string;
        reason?: string;
        at?: string;
    }) => Promise<void>;
    deleteMailbox: (workspaceId: string, id: string) => Promise<void>;
    setMailboxError: (id: string, error: string | null) => Promise<void>;
    setMailboxImapUid: (id: string, uid: number) => Promise<void>;
    setMailboxSentImapUid: (id: string, uid: number) => Promise<void>;
    readSentBackfill: (id: string) => Promise<{
        uid: number;
        done: boolean;
    }>;
    saveSentBackfill: (id: string, uid: number, done: boolean) => Promise<void>;
    recordManualOutboundReply: (input: {
        workspaceId: string;
        mailboxId: string;
        toEmail: string;
        subject: string;
        body: string;
        messageId: string | null;
        inReplyTo: string | null;
        references?: string[] | null;
        sentAt?: string | null;
    }) => Promise<boolean>;
    sentTodayByMailbox: (ids: string[]) => Promise<Map<string, number>>;
    sentTodayByCampaign: (campaignId: string) => Promise<number>;
    importProspects: (workspaceId: string, listName: string, prospects: OutboundProspect[]) => Promise<number>;
    listProspectLists: (workspaceId: string) => Promise<{
        name: string;
        count: number;
        suppressed: number;
    }[]>;
    poolStats: (workspaceId: string) => Promise<ProspectListPoolStats[]>;
    listProspects: (workspaceId: string, listName: string, limit?: number) => Promise<{
        id: string;
        email: string;
        name: string;
        company: string | null;
        title: string | null;
        website: string | null;
        city: string | null;
        state: string;
        revenue: string;
        taxYear: string;
        source: string;
        emailStatus: string;
        fields: Record<string, string>;
        sortKey: number | null;
        suppressed: string | null;
    }[]>;
    moveProspects: (workspaceId: string, prospectIds: string[], listName: string) => Promise<number>;
    setProspectSort: (workspaceId: string, items: {
        id: string;
        sortKey: number | null;
    }[]) => Promise<number>;
    getProspectByEmail: (workspaceId: string, email: string) => Promise<(OutboundProspect & {
        id: string;
    }) | null>;
    defaultCampaignSettings: () => CampaignSettings;
    listCampaigns: (workspaceId: string) => Promise<(OutboundCampaign & {
        stats: OutboundCampaignStats;
    })[]>;
    getCampaign: (workspaceId: string, id: string) => Promise<OutboundCampaign | null>;
    createCampaign: (workspaceId: string, name: string, mailboxIds: string[]) => Promise<string>;
    saveCampaign: (workspaceId: string, id: string, patch: {
        name: string;
        steps: OutboundStep[];
        settings: CampaignSettings;
    }) => Promise<void>;
    setCampaignStatus: (workspaceId: string, id: string, status: OutboundCampaign["status"], by?: {
        actor?: string;
        reason?: string;
        at?: string;
    }) => Promise<void>;
    deleteCampaign: (workspaceId: string, id: string) => Promise<void>;
    enrollList: (workspaceId: string, campaignId: string, listName: string) => Promise<number>;
    countWorkspaceProspects: (workspaceId: string) => Promise<number>;
    countWorkspaceEnrollments: (workspaceId: string) => Promise<number>;
    countEnrollableInList: (workspaceId: string, campaignId: string, listName: string) => Promise<number>;
    dueEnrollments: (campaignId: string, limit: number) => Promise<DueEnrollment[]>;
    claimDueEnrollments: (campaignId: string, limit: number, tickId: string) => Promise<DueEnrollment[]>;
    closeSuppressedEnrollments: (campaignId: string) => Promise<number>;
    overdueEnrollments: (workspaceId: string, hours?: number) => Promise<{
        awaitingFirstTouch: number;
        suppressed: number;
        overdue: number;
    }>;
    claimOutboundSend: (enrollmentId: string, stepIndex: number, messageId: string, mailboxId: string) => Promise<boolean>;
    releaseOutboundSend: (enrollmentId: string, stepIndex: number) => Promise<void>;
    hasOutboundSend: (enrollmentId: string, stepIndex: number) => Promise<boolean>;
    withOutboundTickLock: <T>(fn: () => Promise<T>) => Promise<T | null>;
    bumpEnrollmentNextAt: (id: string, nextAt: Date) => Promise<void>;
    outboundReachSummary: (workspaceId: string) => Promise<Array<{
        region: string;
        crawlOk: number;
        deducedActive: number;
        pendingEmailResolve: number;
        metroTotal: number;
        /** @deprecated alias of metroTotal */
        total: number;
        /** @deprecated alias of crawlOk */
        ok: number;
        /** @deprecated alias of deducedActive */
        deduced: number;
        /** @deprecated alias of pendingEmailResolve */
        pending: number;
    }>>;
    ensureFocusEnrollment: (input: {
        workspaceId: string;
        prospectId: string;
        campaignId?: string | null;
    }) => Promise<{
        enrollmentId: string;
        campaignId: string;
    } | null>;
    mailboxAlreadyEmailedProspect: (input: {
        workspaceId: string;
        mailboxId: string;
        email: string;
    }) => Promise<boolean>;
    prospectHasFirstTouch: (input: {
        workspaceId: string;
        prospectId: string;
    }) => Promise<boolean>;
    stampFirstTouchFromSent: (input: {
        workspaceId: string;
        mailboxId: string;
        email: string;
        messageId?: string | null;
        subject?: string;
        sentAt?: string | null;
        campaignId?: string | null;
    }) => Promise<{
        prospectId: string;
        enrollmentId?: string;
        already?: boolean;
    } | null>;
    markFirstTouchSent: (input: {
        workspaceId: string;
        prospectId: string;
        mailboxId: string;
        messageId: string;
        subject: string;
    }) => Promise<{
        enrollmentId: string;
        campaignId: string;
        nextAt: string | null;
    } | null>;
    outboundCronAllowsWorkspace: (workspaceId: string) => boolean;
    activeCampaigns: () => Promise<OutboundCampaign[]>;
    recordOutbound: (input: {
        workspaceId: string;
        campaignId: string | null;
        enrollmentId: string | null;
        mailboxId: string;
        messageId: string;
        inReplyTo: string | null;
        fromEmail: string;
        toEmail: string;
        subject: string;
        body: string;
        stepIndex: number | null;
        variantIndex: number | null;
        source?: string | null;
        sentAt?: string | null;
        /** PLAT-496: Fill audit (kit id + direction), saved when the store has generationColumn. */
        generation?: unknown;
    }) => Promise<void>;
    advanceEnrollment: (input: {
        id: string;
        mailboxId: string;
        threadMessageId: string;
        threadSubject: string;
        nextStepIndex: number;
        nextAt: Date | null;
        /** When set, only advance if the enrollment is still on this step (prevents double-advance). */
        expectedStepIndex?: number;
    }) => Promise<boolean>;
    setEnrollmentStatus: (id: string, status: OutboundEnrollmentStatus) => Promise<void>;
    suppress: (workspaceId: string, email: string, reason: string) => Promise<void>;
    unsubscribeEmail: (workspaceId: string, email: string) => Promise<void>;
    matchInbound: (mailbox: OutboundMailboxSecret, input: {
        fromEmail: string;
        inReplyTo: string | null;
        candidates: string[];
        originalMessageIds?: string[];
        forBounce?: boolean;
    }) => Promise<{
        enrollmentId: string | null;
        campaignId: string | null;
        prospectEmail: string;
    } | null>;
    recordInbound: (input: {
        workspaceId: string;
        campaignId: string | null;
        enrollmentId: string | null;
        mailboxId: string;
        messageId: string | null;
        inReplyTo: string | null;
        fromEmail: string;
        toEmail: string;
        subject: string;
        body: string;
        classification: OutboundReplyClass;
    }) => Promise<boolean>;
    recordSendFailure: (input: {
        workspaceId: string;
        prospectId?: string | null;
        mailboxId?: string | null;
        toEmail?: string | null;
        company?: string | null;
        subject?: string;
        body?: string;
        source?: string;
        stepIndex?: number | null;
        reason: string;
        /** PLAT-502: a deliberate skip (suppressed, wrong domain, first touch done), not a failure. */
        skipped?: boolean;
    }) => Promise<void>;
    listSent: (input: {
        workspaceId: string;
        date: string | null;
        source?: string;
        status?: string;
        q?: string;
    }) => Promise<{
        id: string;
        sentAt: string;
        toEmail: string;
        company: string;
        subject: string;
        source: string;
        stepIndex: number;
        status: string;
        reason: string;
        prospectId: string | null;
    }[]>;
    sentDeskSummary: (workspaceId: string) => Promise<{
        mailboxes: {
            email: string;
            sentToday: number;
            cap: number;
        }[];
        failedToday: number;
    }>;
    getSent: (workspaceId: string, id: string) => Promise<{
        id: string;
        sentAt: string;
        toEmail: string;
        company: string;
        subject: string;
        body: string;
        source: string;
        stepIndex: number;
        status: string;
        reason: string;
        timeline: {
            id: string;
            at: string;
            kind: string;
            outcome: string;
            subject: string;
            notes: string;
        }[];
    } | null>;
    listInbox: (workspaceId: string, filter: string | null, limit?: number) => Promise<InboxMessage[]>;
    listMailboxThread: (workspaceId: string, mailboxId: string, counterparty: string, limit?: number) => Promise<{
        id: string;
        direction: "in" | "out";
        fromEmail: string;
        toEmail: string;
        subject: string;
        body: string;
        createdAt: string;
        messageId: string | null;
    }[]>;
    getInboundMessage: (workspaceId: string, id: string) => Promise<{
        id: string;
        mailbox_id: string;
        campaign_id: string | null;
        enrollment_id: string | null;
        message_id: string | null;
        from_email: string;
        subject: string;
    }>;
    markRead: (workspaceId: string, id: string, read: boolean) => Promise<void>;
    setClassification: (workspaceId: string, id: string, cls: OutboundReplyClass) => Promise<void>;
    suppressEverywhere: (email: string, reason: "bounce" | "deferred") => Promise<void>;
    noteMailReview: (input: {
        workspaceId: string;
        brand: string;
        campaignId?: string | null;
        email: string;
        kind: string;
        reason: string;
        suggestedEmail?: string;
        oooUntil?: string;
        source: "sync" | "backfill" | "fixture";
        sourceMessageId?: string | null;
    }) => Promise<{
        deferCount: number;
    }>;
    listMailReview: (workspaceId: string, brand: string, opts?: {
        view?: "open" | "resolved";
    }) => Promise<MailReviewItem[]>;
    forceMailReviewBackfill: (workspaceId: string, brand: string) => Promise<number>;
    listOpenReviewEmails: (workspaceId: string) => Promise<string[]>;
    applyInboundBodyToReview: (input: {
        workspaceId: string;
        brand: string;
        fromEmail: string;
        subject: string;
        text: string;
        campaignId?: string | null;
        sourceMessageId?: string | null;
    }) => Promise<void>;
    actMailReview: (workspaceId: string, id: string, action: "replace" | "suppress" | "dismiss", suggestedEmailOverride?: string, resolvedBy?: string) => Promise<{
        ok: boolean;
        error?: string;
        replacedWith?: string;
    }>;
};
type OutboundStore = ReturnType<typeof createOutboundStore>;

/**
 * Campaign-tile replied and interested must come from inbound messages, not enrollment
 * status. suppress() flips a replied enrollment to 'unsubscribed', which zeroed the tile
 * (AuraFlux Creators Peaks, 12/1: 3 replies shown as 0). Unsubscribed stays on enrollments.
 */
/** Read-only per-campaign sent / replied / interested from the messages table. $1 = workspace_id. */
declare function inboundMessageStatsSql(messagesTable: string): string;
type InboundMessageStatRow = {
    campaign_id: string;
    sent?: string | number;
    replied?: string | number;
    interested?: string | number;
};
declare function applyInboundReplyStats<T extends {
    id: string;
    stats: {
        replied: number;
        interested: number;
        sent?: number;
    };
}>(campaigns: T[] | undefined, rows: InboundMessageStatRow[] | undefined): T[];

/** Returns the CREATE TABLE IF NOT EXISTS DDL for a lease table. */
declare function LEASE_DDL_FOR(table: string): string;
/** Outbound tick route maxDuration is 300 s; the lease outlives any run that can still be alive. */
declare const OUTBOUND_TICK_LEASE_MS = 330000;
/**
 * Returns a `(name, ttlMs, fn) => Promise<T | null>` function backed by a row-based lease.
 *
 * - Returns `null` only when the lock was not acquired (contended row not yet expired).
 * - Errors from `fn()` propagate — they are never swallowed as `null`.
 * - On error or success the lease row is deleted (best-effort); if the process dies the row
 *   simply expires after `ttlMs` milliseconds.
 *
 * The DDL for the lease table is run once per process via a module-level promise per table name.
 * Callers that want to run DDL themselves can use `LEASE_DDL_FOR(table)`.
 *
 * Usage (brand store):
 * ```ts
 * withAdvisoryLock: (key, fn) => {
 *   const lock = createLeaseLock({ query, table: 'br_outbound_mailboxes' })
 *   return lock(String(key), OUTBOUND_TICK_LEASE_MS, fn)
 * }
 * ```
 */
declare function createLeaseLock({ query, table, }: {
    query: OutboundQuery;
    table: string;
}): <T>(name: string, ttlMs: number, fn: () => Promise<T>) => Promise<T | null>;

/**
 * PLAT-842: framework-agnostic, resumable IMAP sync planning utilities.
 *
 * Lifted from the Pavilion reference implementation at
 * pavilion/frontend/lib/staff/outbound/mailbox-sync.ts (onpavilion PR#104).
 *
 * What was broken: `${cursor+1}:*` fetches every message after the cursor in one
 * round trip. A large backlog never fit the tick budget; the timeout threw, the cursor
 * never advanced, and the next tick restarted the same oversized fetch indefinitely.
 *
 * The pattern here:
 *   1. `UID SEARCH ${cursor+1}:*` → list of UIDs (cheap, server-side)
 *   2. Split into batches with `chunks()`
 *   3. Fetch each batch with full source
 *   4. Save cursor after each batch (`saveInboxCursor` — brand-side SQL)
 *   5. Stop at a deadline (`stoppedAtDeadline` in `InboxSyncStats`)
 *
 * Only the pure, SQL-free functions live here. Brand implementations keep their own
 * SQL calls: `readSyncState`, `saveInboxCursor`, `saveSyncStats`, `markInboxSynced`,
 * `markSentSynced`, `noteMailboxSyncError`.
 */
/** Messages fetched with full source per round trip. Small so one slow message cannot sink a run. */
declare const IMAP_FETCH_CHUNK = 20;
/** Most messages one mailbox folder takes per tick; the rest resume next tick. */
declare const IMAP_MAX_PER_TICK = 200;
type SyncPlan = {
    kind: 'none';
} | {
    kind: 'reset';
    reason: string;
} | {
    kind: 'uids';
    uids: number[];
    pending: number;
};
/**
 * Pure: given the stored cursor and what the server reports, which UIDs to fetch this tick.
 * `pendingUids` is the UID SEARCH result for `${cursor + 1}:*` (servers include the highest UID
 * even when it is not above the cursor, so it is filtered here).
 */
declare function planUidSync(input: {
    cursor: number;
    uidNext: number;
    storedValidity: string | null;
    validity: string | null;
    pendingUids: number[];
    max?: number;
    /** Folder the stored cursor belongs to (null: written before folders were tracked). */
    storedFolder?: string | null;
    folder?: string;
}): SyncPlan;
declare function chunks<T>(list: T[], size?: number): T[][];
type InboxSyncStats = {
    at: string;
    folder: string;
    validityStored: string | null;
    validityServer: string | null;
    uidNext: number;
    cursorBefore: number;
    cursorAfter: number;
    /** Messages above the cursor on the server when the sync started. */
    aboveCursor: number;
    reset: string | null;
    fetched: number;
    /** Sources skipped after the envelope showed our own address (sent copies in All Mail). */
    ownByEnvelope: number;
    stored: number;
    skipped: Record<string, number>;
    /** Mailbox rows updated by this sync (1: one owner per account). */
    rows: number;
    stoppedAtDeadline: boolean;
};
/** Stable key identifying one IMAP account (host + username, lowercased). */
declare function accountKey(m: {
    imapHost: string | null;
    username: string;
}): string;
/**
 * Group mailbox rows by IMAP account so each login is synced once per tick.
 * The canonical row is the first non-sandbox row; sandbox workspaces never become canonical.
 */
declare function groupByAccount<M extends {
    imapHost: string | null;
    username: string;
    workspaceId: string;
}>(rows: M[], isSandbox: (workspaceId: string) => boolean): {
    canonical: M;
    others: M[];
}[];

export { type CampaignSettings, type DueEnrollment, IMAP_FETCH_CHUNK, IMAP_MAX_PER_TICK, type InboundMessageStatRow, type InboxMessage, type InboxSyncStats, LEASE_DDL_FOR, type MailReviewItem, OUTBOUND_TABLE_KEYS, OUTBOUND_TICK_LEASE_MS, type OutboundCampaign, type OutboundCampaignStats, type OutboundDeskEvent, type OutboundDripTables, type OutboundMailbox, type OutboundMailboxSecret, type OutboundQuery, type OutboundSettings, type OutboundStore, type OutboundStoreOptions, type OutboundTables, type SyncPlan, accountKey, applyInboundReplyStats, assertOutboundDesk, chunks, columnsInCreateTable, createLeaseLock, createOutboundStore, groupByAccount, ident, inboundMessageStatsSql, outboundDeskObjectId, outboundPauseNote, planUidSync };
