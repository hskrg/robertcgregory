import { P as PoolProspect, c as ExpertCandidate, g as RobContentSource, h as RobKit, Y as Query, W as PoolType, au as RobJobLink, av as RobOutboundEvent } from './rob-kits-B-BpJNeM.cjs';
export { w as EXPERT_PROGRAM } from './rob-kits-B-BpJNeM.cjs';
import { OutboundSendWindow } from '@hskrg/contracts';

type PoolProspectInput = Partial<Omit<PoolProspect, 'id' | 'workspaceId' | 'createdAt' | 'updatedAt'>> & Pick<PoolProspect, 'poolType' | 'companyName'>;

/**
 * source_tag is kept once set; source_tags only grows (comma list, each tag once).
 * PLAT-875: a row seen again fills in what it lacked (contact name, title, country, and an address
 * with its source page when the row had none) and never overwrites what is there, so Staff edits
 * and Verify results stay. "inserted" is true for a new row, false for one that already existed.
 */
declare const POOL_UPSERT_SQL = "insert into staff_referral_prospects\n       (id, workspace_id, pool_type, program, skill_cluster, payout_tier, company_name, company_status,\n        estimated_headcount, location, country, sole_trader, contact_name, contact_title, email,\n        email_verification_status, email_source_url, source, source_url, source_tag, source_tags, outreach_angle,\n        conspicuous_publication_source, status)\n     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$20,$21,$22,$23)\n     on conflict (workspace_id, pool_type, lower(company_name), lower(source_url)) do update set\n       contact_name = case when staff_referral_prospects.contact_name = '' then excluded.contact_name else staff_referral_prospects.contact_name end,\n       contact_title = case when staff_referral_prospects.contact_title = '' then excluded.contact_title else staff_referral_prospects.contact_title end,\n       country = case when staff_referral_prospects.country = '' then excluded.country else staff_referral_prospects.country end,\n       email_source_url = case when staff_referral_prospects.email is null and excluded.email is not null then excluded.email_source_url else staff_referral_prospects.email_source_url end,\n       email_verification_status = case when staff_referral_prospects.email is null and excluded.email is not null then excluded.email_verification_status else staff_referral_prospects.email_verification_status end,\n       status = case when staff_referral_prospects.email is null and excluded.email is not null and staff_referral_prospects.status in ('sourced', 'contact_mapped') then excluded.status\n                     when staff_referral_prospects.status = 'sourced' and excluded.status = 'contact_mapped' then excluded.status\n                     else staff_referral_prospects.status end,\n       email = coalesce(staff_referral_prospects.email, excluded.email),\n       source_tag = case when staff_referral_prospects.source_tag = '' then excluded.source_tag else staff_referral_prospects.source_tag end,\n       source_tags = case\n         when position(',' || excluded.source_tag || ',' in ',' || staff_referral_prospects.source_tags || ',') > 0\n           or excluded.source_tag = '' then staff_referral_prospects.source_tags\n         when staff_referral_prospects.source_tags = '' then excluded.source_tag\n         else staff_referral_prospects.source_tags || ',' || excluded.source_tag end,\n       updated_at = now()\n     returning (xmax = 0) as inserted";
/** Postgres unique violation: the address already belongs to another pool row (the email index). */
declare const POOL_DUPLICATE_EMAIL_CODE = "23505";
declare function poolUpsertParams(input: PoolProspectInput, id?: string): unknown[];
/**
 * Expert candidate -> pool row (PLAT-875). The person is contact_name and the organization is
 * company_name ('' when the source names none); before, the person was written to company_name
 * and every expert row had an empty contact name and country. An address is carried only when the
 * source gives the public page that shows it: it lands as public_source (status email_found) and
 * Verify (public page + MX) is what marks it verified. Nothing here guesses an address.
 */
declare function expertToPoolInput(r: ExpertCandidate): PoolProspectInput;

type MxResolver = (domain: string) => Promise<{
    exchange: string;
    priority: number;
}[]>;
declare function mxChecker(resolve?: MxResolver, timeoutMs?: number): (email: string) => Promise<boolean>;

type Env = Record<string, string | undefined>;
/** Mon to Fri, 9 AM to 5 PM Eastern (the brand default window). */
declare const ROB_OUTBOUND_WINDOW: OutboundSendWindow;
/** Full daily cap after warmup and ramp, unless ROB_REFERRALS_DAILY_CAP says lower. Never above 50. */
declare const ROB_OUTBOUND_DEFAULT_DAILY_CAP = 20;
/** The tick rides the 5 minute social publish cron. One send per tick, at least 4 minutes apart. */
declare const ROB_OUTBOUND_MIN_GAP_MS: number;
declare const ROB_OUTBOUND_MAX_SENDS_PER_TICK = 1;
declare const ROB_OUTBOUND_MAX_ATTEMPTS = 3;
declare const ROB_OUTBOUND_UNSUBSCRIBE_PATH = "/api/rob-referrals/unsubscribe";
declare const ROB_OUTBOUND_DEFAULT_ORIGIN = "https://platform.hskrg.com";
declare const ROB_OUTBOUND_SMTP: {
    readonly host: "smtp.gmail.com";
    readonly port: 465;
};
declare const ROB_OUTBOUND_IMAP: {
    readonly host: "imap.gmail.com";
    readonly port: 993;
};
type RobOutboundConfig = {
    smtpUser: string;
    smtpPassword: string;
    fromEmail: string;
    fromName: string;
    senderName: string;
    postalAddress: string;
    publicOrigin: string;
    unsubscribeSecret: string;
    maxDailyCap: number;
};
type RobOutboundReadiness = {
    ready: true;
    config: RobOutboundConfig;
    warmupDay: number;
} | {
    ready: false;
    reason: string;
    missing: string[];
    warmupDay: number | null;
};
/** Secret the unsubscribe route verifies with. Empty list when none is configured. */
declare function robUnsubscribeSecrets(env?: Env): string[];
/** Reads a Rob Referrals unsubscribe token. Tokens from other workspaces are refused. */
declare function readRobUnsubscribeToken(token: string, env?: Env): {
    email: string;
} | null;
/**
 * Every env and auth check the tick needs, in the order Rob should fix them.
 * Pure: reads only the env passed in.
 */
declare function robOutboundReadiness(now: Date, env?: Env): RobOutboundReadiness;
/**
 * Sends allowed today. Days 0 to 13 of warmup: 5. Then the brand ramp (5, then +3 a day)
 * up to the mailbox cap. Before warmup starts: 0.
 */
declare function robOutboundDailyCap(warmupDay: number | null, maxDailyCap: number): number;
declare function robUnsubscribeUrl(config: Pick<RobOutboundConfig, 'publicOrigin' | 'unsubscribeSecret'>, email: string): string;
declare function robMessageId(fromEmail?: string): string;
/** The email exactly as it goes out: the desk draft, the disclosure, then the compliance footer. */
declare function buildRobOutboundEmail(input: {
    subject: string;
    body: string;
    stepIndex: number;
    threadSubject?: string | null;
    unsubscribeUrl: string;
    postalAddress: string;
    senderName: string;
}): {
    subject: string;
    text: string;
    headers: Record<string, string>;
};
/** Copy problems a Staff reviewer must fix before approving a draft. Same rules as Check this draft. */
declare function robDraftProblems(draft: {
    subject: string;
    body: string;
    stepIndex: number;
}): string[];
type RobQueueStatus = 'draft' | 'approved' | 'sending' | 'sent' | 'failed' | 'skipped' | 'cancelled';
type RobQueueRow = {
    id: string;
    toEmail: string;
    prospectId: string;
    stepIndex: number;
    delayDays: number;
    subject: string;
    body: string;
    status: RobQueueStatus;
    attempts: number;
    approvedBy: string;
    approvedAt: string | null;
    sentAt: string | null;
    messageId: string;
    lastError: string;
    createdAt: string;
};
/** What the tick needs from the prospect pool row for the address. */
type RobProspectFacts = {
    id: string;
    country: string;
    soleTrader: boolean;
    emailVerificationStatus: string;
    conspicuousPublicationSource: string;
    status: string;
};
type RobSendResult = {
    ok: true;
    messageId: string;
} | {
    ok: false;
    error: string;
    permanent: boolean;
};
type RobOutboundTickDeps = {
    now?: Date;
    env?: Env;
    /** Reads replies and bounces before sending so a reply stops the next step. */
    syncReplies?: (config: RobOutboundConfig) => Promise<{
        replies: number;
        bounces: number;
        optOuts: number;
    }>;
    sendsToday: () => Promise<number>;
    lastSentAt: () => Promise<number | null>;
    /** Approved rows whose turn has come (step 0, or the previous step sent delay_days ago). */
    nextDue: (limit: number) => Promise<RobQueueRow[]>;
    /** Previous step of the same address, for threading. */
    threadFor: (row: RobQueueRow) => Promise<{
        messageId: string;
        subject: string;
    } | null>;
    prospectFor: (email: string) => Promise<RobProspectFacts | null>;
    /** Suppression list, a suppressed pool row, or a recorded reply. */
    isSuppressed: (email: string) => Promise<boolean>;
    /** Atomic approved to sending. False when another run took it. */
    claim: (id: string) => Promise<boolean>;
    markSkipped: (id: string, reason: string) => Promise<void>;
    /** Transient failure: back to approved, or failed after the last attempt. */
    release: (id: string, error: string, giveUp: boolean) => Promise<void>;
    markSent: (input: {
        row: RobQueueRow;
        messageId: string;
        subject: string;
        text: string;
    }) => Promise<void>;
    suppress: (email: string, reason: 'bounce' | 'reply' | 'opt_out') => Promise<void>;
    send: (msg: {
        config: RobOutboundConfig;
        to: string;
        subject: string;
        text: string;
        headers: Record<string, string>;
        messageId: string;
        inReplyTo: string | null;
    }) => Promise<RobSendResult>;
};
type RobOutboundTickResult = {
    ran: boolean;
    reason: string;
    missing: string[];
    warmupDay: number | null;
    dailyCap: number;
    sendsToday: number | null;
    sent: number;
    skipped: number;
    deferred: number;
    failed: number;
    replies: {
        replies: number;
        bounces: number;
        optOuts: number;
    } | null;
    errors: string[];
};
/**
 * One outbound tick. Order: env gate (no I/O at all when it fails), send window, reply sync,
 * daily cap, send gap, then at most one approved draft.
 */
declare function runRobOutboundTick(deps: RobOutboundTickDeps): Promise<RobOutboundTickResult>;

/**
 * ROB_REFERRALS_KITS_DIR (a folder holding referrals-kit.md and ugc-kit.md) when set, else the
 * bundled copy that ships with the deploy. A disk kit that fails to parse falls back to the bundle.
 */
declare function loadRobKit(source: RobContentSource, opts?: {
    dir?: string;
    read?: (file: string) => Promise<string>;
}): Promise<RobKit>;

/** ROB_REFERRALS_COMPANY_POSTS_PATH when set (local runs), otherwise the bundled copy that ships with the deploy. */
declare function readCompanyPostsMarkdown(): Promise<string>;

declare const JOB_LINKS_MIGRATION_NOTE = "Per-job links are not set up in the database yet (PLAT-538 migration db/rcg_referral_programs.sql).";
declare function listJobLinks(q: Query): Promise<{
    ready: boolean;
    links: RobJobLink[];
}>;
/** Save one per-job link exactly as Rob pasted it. Same program and URL twice updates the title and note. */
declare function saveJobLink(q: Query, actor: string, input: {
    program?: unknown;
    jobTitle?: unknown;
    url?: unknown;
    note?: unknown;
}, id?: string): Promise<{
    ok: true;
    link: RobJobLink;
} | {
    ok: false;
    error: string;
}>;
/** Retire or restore a per-job link. Rows are never deleted. */
declare function setJobLinkActive(q: Query, id: string, active: boolean): Promise<{
    ok: boolean;
    error?: string;
}>;
/** The outbound log (sent, reply, bounce, opt_out) by address, for the per-program counts. */
declare function listOutboundEvents(q: Query): Promise<RobOutboundEvent[]>;
declare const MAX_ASSIGN_ROWS = 200;
/**
 * Move selected pool rows to another program of the same pool type (for example micro1 experts into
 * the Mercor pool). Rows of another pool type are left alone and reported. Status, email and
 * suppression are unchanged.
 */
declare function assignProspectsProgram(q: Query, ids: unknown, poolType: PoolType, program: string): Promise<{
    ok: true;
    moved: string[];
} | {
    ok: false;
    error: string;
}>;

export { JOB_LINKS_MIGRATION_NOTE, MAX_ASSIGN_ROWS, type MxResolver, POOL_DUPLICATE_EMAIL_CODE, POOL_UPSERT_SQL, type PoolProspectInput, ROB_OUTBOUND_DEFAULT_DAILY_CAP, ROB_OUTBOUND_DEFAULT_ORIGIN, ROB_OUTBOUND_IMAP, ROB_OUTBOUND_MAX_ATTEMPTS, ROB_OUTBOUND_MAX_SENDS_PER_TICK, ROB_OUTBOUND_MIN_GAP_MS, ROB_OUTBOUND_SMTP, ROB_OUTBOUND_UNSUBSCRIBE_PATH, ROB_OUTBOUND_WINDOW, type RobOutboundConfig, type RobOutboundReadiness, type RobOutboundTickDeps, type RobOutboundTickResult, type RobProspectFacts, type RobQueueRow, type RobQueueStatus, type RobSendResult, assignProspectsProgram, buildRobOutboundEmail, expertToPoolInput, listJobLinks, listOutboundEvents, loadRobKit, mxChecker, poolUpsertParams, readCompanyPostsMarkdown, readRobUnsubscribeToken, robDraftProblems, robMessageId, robOutboundDailyCap, robOutboundReadiness, robUnsubscribeSecrets, robUnsubscribeUrl, runRobOutboundTick, saveJobLink, setJobLinkActive };
