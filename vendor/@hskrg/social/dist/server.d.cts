import { n as PreflightRecord, o as SocialPreflightPost, u as SocialPreflightBrand, bM as SocialPreflightSibling, t as SocialPreflightFacts, aL as PreflightCauseAttemptInput, g6 as SocialFactProbes, bR as StillFitMark, bS as StoredVideoShake, bN as SocialPreflightStage, aX as PreflightGate } from './checks-DxK6bWrn.cjs';
export { g7 as SocialVideoFile, g8 as VoicePaceMeasure, g9 as WHISPER_MODEL, ga as gatherInstagramFraming, gb as gatherSocialPreflightFacts, gc as gatherVideoTiming, gd as instagramFramingProblem, ge as measureMinSceneSec, gf as measureVideoFile, gg as measureVoicePace, gh as minSceneFromCuts, gi as runMediaTool, gj as socialMediaPublishCheck, gk as socialMediaPublishHoldReason, gl as voicePaceFromWords } from './checks-DxK6bWrn.cjs';
import { d$ as FinalQaDeps, g as FinalQaResult, e0 as FinalQaBrand, aY as SocialPreflightNotify, am as PreflightSocialPostOptions, F as FinalQaAsset, M as BufferSyncRow, aV as SocialPrePublishHold, D as DeskLogInput, al as PreflightCardSink, b1 as SocialSendGateResult, ao as PublishLogEntry, aS as SocialPastDueRun, a3 as DeskLogEvent, a4 as DeskLogFilter, a0 as DeskDiscrepancy, $ as DeskDailyCount, b9 as VerifiablePost, bc as VerifyLookupCreds, bd as VerifyMedia, ba as VerifierStore, P as ConnectionDirectoryRow, R as ConnectionSourceStatus, O as ConnectionDirectory } from './verify-run-BUbJowvs.cjs';
export { e1 as FINAL_QA_CHECKS, e2 as FINAL_QA_MAX_OUTPUT_TOKENS, e3 as FINAL_QA_MAX_TRIES, e4 as FINAL_QA_MODEL_TRIES, e5 as FINAL_QA_TIMEOUT_MS, e6 as FinalQaCheck, e7 as FinalQaFailure, ax as SOCIAL_BANNED_BRANDING, bt as appendFixGapsCauses, bC as bannedBrandingHits, e8 as finalQaDetail, e9 as finalQaFixDirectives, ea as finalQaPrompt, eb as makeVideoProxy, ec as openingLine, ed as openingRubricFailures, ee as parseFinalQaAnswer, ef as quoteIsVerbatim, eg as runSocialFinalQa } from './verify-run-BUbJowvs.cjs';
import { c as SocialMediaFetch, g as SocialGateSend, b as SocialPublishBlock } from './publish-gate-uhb-Qa8y.cjs';
import { M as MediaUse, L as LedgerEntry } from './media-pick-BCvPW4Vk.cjs';
import { S as SocialGeneratorHooks } from './image-pool-DAtoMJa8.cjs';
import { S as SocialAiConfig } from './cadence-plan-LAiVzMix.cjs';
export { SocialFixGapsResult, socialFixGaps, socialPostChecklist } from './checklist.cjs';
export { f as ffmpegAvailable } from './ffmpeg-path-DQi02svm.cjs';
import './account-usable-CgN3KZiX.cjs';
import './compositor-s6K3Jcsn.cjs';

/**
 * The Gemini final QA's model and prompt/answer contract version, in a module with no imports so the
 * browser-safe main entry (the cause log in preflight/cause.ts) can name them without reaching final-qa.
 */
declare const FINAL_QA_MODEL = "gemini-2.5-flash";
/** PLAT-968a / PLAT-969 #7: the prompt and answer contract, stamped on QA causes (cause.ts). */
declare const FINAL_QA_PROMPT_VERSION = "final-qa/v2";

/**
 * Queue read for Brand Staff. One SQL round trip. Does not create or alter tables.
 * Each brand passes its existing table names. Business Rocket uses its own tables.
 */
/** Output fields the queue read always returns. A brand maps each one to a real column or null. */
declare const DESK_FIELDS: {
    readonly posts: readonly ["id", "workspace_id", "channel", "format", "caption", "title", "link_url", "image_urls", "video_url", "visibility", "scheduled_at", "status", "attempts", "external_id", "external_url", "published_visibility", "error_code", "last_error", "source_ref", "created_by", "approved_by", "approved_at", "published_at", "created_at", "ai_meta"];
    readonly accounts: readonly ["id", "workspace_id", "channel", "provider", "external_id", "label", "meta", "status", "last_error", "connected_by", "updated_at", "app_key", "app_scope", "expires_at", "last_checked_at", "health"];
    readonly pending: readonly ["id", "provider", "channel", "payload_enc"];
};
type DeskTable = keyof typeof DESK_FIELDS;
type DeskColumns = {
    [T in DeskTable]: Record<string, string>;
};
type DeskTables = {
    posts: string;
    accounts: string;
    pending: string;
};
type DeskPresentColumns = {
    [T in DeskTable]: readonly string[];
};
declare function columnIsReal(mapped: string | undefined): boolean;
declare function deskSelectList(table: DeskTable, columns: DeskColumns): string;
/** Every queue field mapped to a column of the same name. */
declare function sameNameDeskColumns(): DeskColumns;
/** Replace mapped fields with null. Use this when that brand's table has no such column. */
declare function deskColumnsWithNulls(base: DeskColumns, nulls: {
    [T in DeskTable]?: readonly string[];
}): DeskColumns;
/** Column names from a brand's existing CREATE TABLE and ALTER TABLE statements. */
declare function columnsInCreateTable(sql: string, table: string): string[];
/**
 * Fail when a queue field is unmapped, or mapped to a column this brand's table does not have.
 * Call this when the brand process starts, with the columns from its schema, so a bad map
 * fails the health check instead of the live Queue page.
 */
declare function assertDeskColumns(columns: DeskColumns, present: DeskPresentColumns): void;
/**
 * Pavilion and AuraFlux queue read. The brand passes its existing table names and a column map.
 * A field the table does not have is mapped to null. Secrets (creds_enc) are not selected.
 * $1 workspace, $2 per-status post limit, $3 pending minutes.
 * Posts are capped per status (draft / scheduled / failed / published) so one bucket
 * cannot hide another. status_counts is the true DB total per bucket.
 */
declare function deskSnapshotSql(tables: DeskTables, columns?: DeskColumns): string;
/**
 * Business Rocket queue. Tables stay social_posts, social_integrations, media_assets.
 * One round trip returns posts (with their media) and connection rows. No schema setup.
 * $1 workspace, $2 post limit.
 */
declare function businessRocketQueueSql(): string;

/**
 * PLAT-876 (cohort rerun, decision (a)): the CHECK-ONLY preflight rerun on one stored post, by its
 * explicit id, at any status. It works with SOCIAL_PRODUCTION_ENABLED off.
 *
 *   1. Read the row (any status) and gather its STORED facts. No generator, no fix, no OpenAI,
 *      render or TTS call: a fact that cannot be measured stays "not measured" and fails closed.
 *   2. preflightSocialPost with retry: false and no hooks. Save the record, the media byte hashes and
 *      the 'preflight' result for the exact version.
 *   3. Only on a 100% preflight pass: the Gemini final QA (runSocialFinalQa) on that exact version,
 *      with the caller's fresh cacheSalt, so a cached verdict is never reused. Save the 'gemini-qa'
 *      result and the causes. A null answer, a throw or an HTTP error is a qa.model ERROR, never a pass.
 *   4. A fail files ONE card or system-fix link (the desk's own filer), as the final-QA loop does
 *      with no hooks.
 *
 * It NEVER approves, holds, hands off to Buffer, changes the status, writes publishApproval or
 * autoFix, or changes the content. The store adapter (CheckOnlyRerunIo) is the only thing that
 * writes, and it is only given result writes. createSocialStore wires its own adapter
 * (store.checkOnlyRerun); a brand with its own desk table (the platform) passes one.
 */

/** Hard cap of posts per call (the ops route refuses more with 400). */
declare const CHECK_ONLY_RERUN_MAX_IDS = 10;
/** Stop on the first vendor error, no retry loops: ONE model call per post (a 429 / 5xx / timeout is one call). */
declare const CHECK_ONLY_FINAL_QA_DEPS: Pick<FinalQaDeps, 'modelTries'>;
/** The row as the check-only rerun reads it. `post.aiMeta` carries the gate state (publishResults, mediaContentHashes, preflight). */
type CheckOnlyRerunRow = {
    id: string;
    workspaceId: string;
    status: string;
    post: SocialPreflightPost;
    brand: SocialPreflightBrand;
    qaBrand: FinalQaBrand;
    siblings?: readonly SocialPreflightSibling[];
    /** The desk's needs-review card filer (preflightSocialPost files the card on a fail). Omit when `fail` files it. */
    notify?: SocialPreflightNotify;
    cause?: PreflightSocialPostOptions['cause'];
    previous?: PreflightRecord | null;
};
type CheckOnlyRerunCard = 'filed' | 'already-filed' | 'none' | 'failed';
type CheckOnlyRerunFailure = {
    stage: 'preflight' | 'media' | 'gemini';
    checks: string[];
    reason: string;
    versionHash: string;
    record?: PreflightRecord;
    qa?: FinalQaResult;
};
/** The result writes the rerun may make. There is deliberately no status, approval, autoFix, content or Buffer write here. */
type CheckOnlyRerunIo = {
    load(id: string): Promise<CheckOnlyRerunRow | null>;
    /** The stored facts (and the desk's measuring probes). No generator, no OpenAI / render / TTS. */
    gatherFacts(row: CheckOnlyRerunRow): Promise<SocialPreflightFacts>;
    savePreflight(row: CheckOnlyRerunRow, record: PreflightRecord, facts: SocialPreflightFacts): Promise<void>;
    saveMediaHashes(row: CheckOnlyRerunRow, hashes: Record<string, string>): Promise<void>;
    /** Store a result ('preflight' / 'gemini-qa') for the row's CURRENT version (the adapter hashes it). */
    savePublishResult(row: CheckOnlyRerunRow, name: 'preflight' | 'gemini-qa', status: 'passed' | 'failed' | 'error', detail: string, by?: string): Promise<void>;
    appendCauses(row: CheckOnlyRerunRow, attempts: PreflightCauseAttemptInput[]): Promise<void>;
    /** ONE card or system-fix link for this fail (the desk's own filer). */
    fail(row: CheckOnlyRerunRow, f: CheckOnlyRerunFailure): Promise<CheckOnlyRerunCard>;
    /** The Gemini final QA (default runSocialFinalQa with `deps`: one model call, no retry). */
    finalQa(asset: FinalQaAsset, brand: FinalQaBrand, deps: Pick<FinalQaDeps, 'modelTries'>): Promise<FinalQaResult | null | undefined>;
    /**
     * A vendor call made while gathering facts that did not answer (the Gemini image look): its reason,
     * else ''. A vendor error stops the batch (no retry loops, no further calls).
     */
    vendorError?(row: CheckOnlyRerunRow, facts: SocialPreflightFacts): string;
    mediaFetch?: SocialMediaFetch;
};
type CheckOnlyRerunOutcome = {
    id: string;
    found: boolean;
    /** The row's status as read (never changed by the rerun). */
    status?: string;
    preflight: 'passed' | 'failed' | 'not-found' | 'not-run';
    preflightFailing: string[];
    gemini: 'passed' | 'failed' | 'error' | 'not-run';
    geminiFailures: Array<{
        check: string;
        reason: string;
    }>;
    geminiModel?: string;
    /** First 12 characters of the version hash judged. */
    version?: string;
    card: CheckOnlyRerunCard;
    /** A vendor (Gemini) error on this post: the batch stops here (runCheckOnlyRerunBatch). */
    vendorError?: boolean;
    /** Not run: the batch stopped at an earlier vendor error ('vendor error on <id>'). */
    stopped?: string;
};
/**
 * Fail closed on the model's answer: only a well-formed passed / failed / error result is read as
 * one. null, undefined, a non-object or an unknown status is a qa.model error (never a pass), and a
 * 'passed' that lists failures is not a pass either.
 */
declare function checkOnlyFinalQaResult(r: unknown): FinalQaResult;
/** The ops route body: { ids: string[] (1..10, unique), cacheSalt: string }. */
declare function parseCheckOnlyRerunBody(body: unknown): {
    ok: true;
    ids: string[];
    cacheSalt: string;
} | {
    ok: false;
    error: string;
};
/** Run the check-only rerun on one post. Throws only when the adapter itself throws on read. */
declare function runCheckOnlyRerun(io: CheckOnlyRerunIo, id: string, o: {
    cacheSalt: string;
}): Promise<CheckOnlyRerunOutcome>;
/**
 * The check-only rerun over a batch, one post at a time, STOPPING at the first vendor error (a Gemini
 * error of any kind: HTTP 401 / 403 / 429 / 5xx, a timeout, a throw, a null answer, an image look that
 * did not answer) or a run that threw. The post that hit it reports its error; every later post makes
 * no call and no write and reports not-run with `stopped`. A preflight fail or a Gemini 'failed'
 * verdict does not stop the batch.
 */
declare function runCheckOnlyRerunBatch(ids: readonly string[], run: (id: string) => Promise<CheckOnlyRerunOutcome>, o?: {
    onThrow?: (id: string, err: unknown) => void;
}): Promise<{
    results: Array<CheckOnlyRerunOutcome | (Omit<CheckOnlyRerunOutcome, 'found'> & {
        found?: boolean;
        error: string;
    })>;
    stoppedAfter?: string;
}>;

type PreflightCardEvent = {
    /** Brand slug (e.g. auraflux). */
    brand: string;
    brandLabel?: string;
    /** Desk name, e.g. Social. */
    desk: string;
    itemId: string;
    itemTitle: string;
    /** Staff link to the item (desk URL plus post id). */
    itemUrl: string;
    /** Channel (instagram, youtube...). Read from the body's "Target: ... on <channel>." line when not given. */
    channel?: string;
    /** Failing check ids. */
    checkIds: string[];
    /** Markdown: why it failed / why it can't pass automatically / what it takes to pass, per check. */
    body: string;
    event: 'failed' | 'passed' | 'overridden';
    /** Who passed or overrode it. */
    by?: string;
    /** The override reason, or what changed for a pass. */
    reason?: string;
    /**
     * Rob 12/7 (PLAT-876 S4): a Gemini fail on a post that passed preflight 100% (a preflight false
     * positive). Filed on ONE open card per brand + QA code (not the daily rolling card), one line per
     * post and version.
     */
    falsePositive?: {
        qaCode: string;
        versionHash: string;
        preflightPassed: string[];
    };
    /**
     * Rob 12/7 (a failed post never waits on a person): these failing checks used their automatic
     * fixes. Each files (or adds a line to) ONE open system-fix card per brand + check, labelled
     * global-fix: the fix goes into the generator or the check, then the item reruns the pipeline.
     */
    globalFix?: {
        checkIds: string[];
        fingerprint?: string;
    };
};
type PreflightCardResult = {
    status: 'created';
    cardId: string;
} | {
    status: 'commented';
    cardId: string;
} | {
    status: 'duplicate';
    cardId: string;
} | {
    status: 'skipped';
    reason: 'no-key' | 'test-brand' | 'no-card';
} | {
    status: 'failed';
    error: string;
};
type PreflightBoardCard = {
    id: string;
    description?: string;
    status?: string;
};
/** The minimal board client the filer uses. Tests pass a stub. */
type PreflightBoardClient = {
    /** Open (and, with includeDone, done) cards whose description has this text. */
    search(text: string, opts?: {
        includeDone?: boolean;
    }): Promise<PreflightBoardCard[]>;
    /** One card by id or key (PLAT-772), or null when it does not exist. */
    get(idOrKey: string): Promise<PreflightBoardCard | null>;
    create(card: {
        title: string;
        description: string;
        labels: string[];
    }): Promise<{
        id: string;
    }>;
    /** PATCH /api/issues/{id} with a description and/or parentIssueId. */
    update(id: string, patch: {
        description?: string;
        parentIssueId?: string;
    }): Promise<void>;
    comment(id: string, body: string): Promise<void>;
};
/** Hidden marker of the open system-fix card for one brand + check. */
declare function preflightGlobalFixMarker(brand: string, checkId: string): string;
/**
 * PLAT-876 cleanup (Rob: a held item reruns after its system fix ships): the system-fix cards behind
 * this marker. `{ doneCardIds }` (EVERY done card; the board lists newest first) when none is open;
 * null when one is open, there is none, or the board cannot be read (no HSKRG_AGENT_API_KEY = null).
 */
declare function preflightGlobalFixCardDone(marker: string, opts?: {
    config?: BoardNotifyConfig;
    client?: PreflightBoardClient;
}): Promise<{
    doneCardIds: string[];
} | null>;
/** A filer bound to one config (what a brand passes to @hskrg/social's setPreflightCardSink). */
declare function createPreflightCardFiler(config?: BoardNotifyConfig): (e: PreflightCardEvent) => Promise<PreflightCardResult>;

type BoardNotifySeverity = 'warning' | 'error' | 'info';
/** The fields of @hskrg/staff-app StaffNotification this package reads (no import needed). */
type BoardNotification = {
    id: string;
    source: string;
    severity: BoardNotifySeverity | string;
    title: string;
    href: string;
    firstSeen?: string | null;
    /** Optional desk name for the line (defaults to `source`). */
    desk?: string;
};
type BoardNotifyConfig = {
    /** Board API key. Defaults to process.env.HSKRG_AGENT_API_KEY. */
    apiKey?: string;
    /** Board base URL. Defaults to HSKRG_WORK_URL or https://hskrg-work.vercel.app. */
    baseUrl?: string;
    /** Board org (x-org-id). Default 'hskrg'. */
    org?: string;
    fetchImpl?: typeof fetch;
    /**
     * PLAT-840: parent card for the daily preflight rolling cards, a key (PLAT-772) or an issue id.
     * Defaults to process.env.PREFLIGHT_PARENT_ISSUE. Unset: cards are filed without a parent.
     */
    parentIssue?: string;
    /** Minimum time between syncs of one brand in this process. Default 5 minutes. */
    minIntervalMs?: number;
    /** A still-open alert is re-noted at most this often. Default 24 hours. */
    repeatNoteEveryMs?: number;
    /** Most changes listed in one comment; the rest are counted. Default 40. */
    maxNoteLines?: number;
};
type SyncResult = {
    status: 'skipped';
    reason: 'no-key' | 'rate-limited' | 'test-brand' | 'no-change';
} | {
    status: 'synced';
    cardId: string;
    created: boolean;
    added: number;
    reopened: number;
    resolved: number;
    muted: number;
    noted: number;
} | {
    status: 'failed';
    error: string;
};
type BoardAlert = BoardNotification & {
    brand: string;
    brandLabel?: string;
};
/**
 * Push-mode sink for alert reporters: `sink(alert)` appends or refreshes one line on the brand
 * card. Rate-limited per (brand, alert key). Never throws.
 */
declare function createBoardAlertSink(config?: BoardNotifyConfig & {
    staffOrigin?: string;
}): (alert: BoardAlert, now?: Date) => Promise<SyncResult>;
type AlertPathSelfTest = {
    status: 'ok';
    detail: string;
} | {
    status: 'not-due';
    detail: string;
} | {
    status: 'skipped';
    detail: string;
} | {
    status: 'failed';
    detail: string;
};
/**
 * PLAT-819 permanent check, part 1: once a week per brand, fire a synthetic (test) alert through the SAME
 * sink every host installs (createBoardAlertSink), read the brand's "Notifications: <Brand>" card back and
 * confirm the line is there, then check the line off. A missing key, a failed board call or a line that
 * did not land is `failed` (the caller reports it where its own alerts cannot: its cron result and logs).
 * Stateless: "due" is read from the line's last-seen time on the card itself, so a serverless host with
 * no memory still runs it about once a week. Never throws. A test brand is skipped.
 */
declare function runAlertPathSelfTest(opts: {
    brand: string;
    brandLabel: string;
    now?: Date;
    config?: BoardNotifyConfig & {
        staffOrigin?: string;
    };
    /** Run even when the last self-test is under a week old. */
    force?: boolean;
}): Promise<AlertPathSelfTest>;
type BrandCardCheck = {
    ok: boolean;
    status: 'no-open-alerts' | 'card-present' | 'card-missing' | 'unverified' | 'skipped';
    detail: string;
};
/**
 * PLAT-819 permanent check, part 2: FAILS when the brand has open Staff alerts (`openCount` above 0) and
 * no "Notifications: <Brand>" card on the board. If the board cannot be read the answer is `unverified`
 * and also not ok (a check that cannot look must not pass). Never throws.
 */
declare function checkBrandCardPresent(opts: {
    brand: string;
    openCount: number;
    config?: BoardNotifyConfig;
}): Promise<BrandCardCheck>;
/** Both checks for one brand, the shape every host puts in its cron result. */
declare function runAlertPathChecks(opts: {
    brand: string;
    brandLabel: string;
    /** Open Staff alerts for this brand, when the host can count them (omit to skip the card-present check). */
    openCount?: number;
    now?: Date;
    config?: BoardNotifyConfig & {
        staffOrigin?: string;
    };
}): Promise<{
    ok: boolean;
    selfTest: AlertPathSelfTest;
    card: BrandCardCheck | null;
}>;

/**
 * PLAT-927 QA D5 (Rob's flow rule 5), shared by every brand: scheduled rows approved BEFORE the
 * publish gate have no version-bound approval, so the gate would hold every one. Before anything is
 * claimed, the host's send cron runs each pre-gate row through its own real preflight (the same up to
 * 3 automatic fixes as a new post, media fetched and hashed, the Gemini final QA). A 100% pass is
 * stamped with its original approver and goes out as scheduled; the rest go back to Drafts (held)
 * and Staff gets ONE alert listing each post with its failing check. Bounded by the cron deadline:
 * unstarted or unfinished rows are deferred to the next run, never held on a half-finished check.
 *
 * Moved from the hskrg app (lib/social-schedule/publish-gate-backfill.ts) so brand hosts reuse it.
 */

/** Rows per cron run (the next run picks up the rest). */
declare const PUBLISH_GATE_BACKFILL_LIMIT = 25;
/**
 * The publish cron's maxDuration is 300 s (app/api/cron/publish-social-posts/route.ts) and it does more
 * after the backfill. Each row can take a fetch, a vision look and (with #222) a Gemini read, so rows
 * run 4 at a time and the backfill stops starting rows after 120 s; unstarted rows wait for the next run.
 */
declare const PUBLISH_GATE_BACKFILL_CONCURRENCY = 4;
declare const PUBLISH_GATE_BACKFILL_BUDGET_MS = 120000;
/** Rob 12/6: held drafts re-checked per run (each is a full preflight + QA). */
declare const HELD_RECHECK_LIMIT = 6;
type HeldRow = {
    id: string;
    ownerScope: string;
    network: string;
    reason: string;
};
/** A scheduled row approved before the publish gate (brand rows: ownerScope = workspace, network = channel). */
type PreGateRow = {
    id: string;
    approvedBy?: string | null;
    ownerScope?: string | null;
    network?: string | null;
};
/** The brand's own preflight outcome for one row (a 100% pass, or why not). */
type PreGateOutcome = {
    passed: boolean;
    reason?: string | null;
    deferred?: boolean;
    record?: unknown;
};
type BackfillDeps<R extends PreGateRow = PreGateRow, O extends PreGateOutcome = PreGateOutcome> = {
    listPreGateRows(limit: number): Promise<R[]>;
    /** ctx.deadlineAt: epoch ms the row's work must stop by (file measurements are killed at it). */
    runPreflight(row: R, ctx?: {
        deadlineAt: number;
    }): Promise<O>;
    stamp(row: R, approver: string, pre: O): Promise<boolean>;
    hold(row: R, reason: string, pre: O): Promise<boolean>;
    alert(held: HeldRow[]): Promise<void>;
    /**
     * Rob 12/6 (optional): drafts the gate already held get ONE re-check through the desk's existing
     * auto-repair (after the scheduled rows, with what is left of the run's time).
     */
    recheckHeld?(ctx: {
        limit: number;
        deadlineAt: number;
    }): Promise<{
        rechecked: string[];
        approved: string[];
    }>;
    /**
     * PLAT-876 cleanup (optional): held posts linked to a system-fix card rerun (preflight, Gemini,
     * Approve) once that fix shipped (createSocialStore rerunSystemFixedPosts). After recheckHeld.
     */
    rerunSystemFixed?(ctx: {
        limit: number;
        deadlineAt: number;
    }): Promise<{
        rerun: string[];
        approved: string[];
    }>;
};
declare function backfillPreGateRows<R extends PreGateRow, O extends PreGateOutcome>(deps: BackfillDeps<R, O>, opts?: {
    limit?: number;
    concurrency?: number;
    budgetMs?: number;
    now?: () => number;
    deadlineAt?: number;
    recheckLimit?: number;
}): Promise<{
    checked: number;
    passed: string[];
    held: HeldRow[];
    deferred: string[];
    rechecked: string[];
    reapproved: string[];
    systemFixRerun: string[];
    systemFixApproved: string[];
}>;
/**
 * One board card listing each held post (brand, channel, post, failing check), through the existing
 * @hskrg/board-notify preflight card filer. Throws when the card cannot be filed (the caller keeps the
 * rows as they are; the send gate still blocks them).
 */
declare function fileHeldRowsCard(held: HeldRow[], where: {
    brand: string;
    brandLabel: string;
    itemUrl: string;
    desk?: string;
}, file?: (e: PreflightCardEvent) => Promise<{
    status: string;
}>): Promise<void>;

/** A desk row for the pre-gate backfill. */
type PreGateDeskRow = {
    id: string;
    workspaceId: string;
    ownerScope: string;
    network: string;
    approvedBy: string | null;
};

/**
 * PLAT-501: advisory key for one desk's scheduled claim. Per table, so brands that share one
 * database do not block each other. Stable across instances (FNV-1a, 31-bit).
 */
declare function socialClaimLockKey(table: string): number;
type SocialQuery = (text: string, params?: unknown[]) => Promise<{
    rows: Array<Record<string, unknown>>;
    rowCount?: number | null;
}>;
/**
 * PLAT-832: a row that was handed to Buffer changed. `before` / `after` are the row around the change
 * (after is null when the row is being deleted). The brand hook withdraws or edits the Buffer post
 * (@hskrg/social syncBufferAfterChange) and saves the ai_meta patch. Returning
 * { outcome: 'already_sent' } on a delete keeps the row (Buffer already published it).
 */
type SocialBufferRow = BufferSyncRow & {
    workspaceId: string;
    channel: string;
    aiMeta: Record<string, unknown>;
};
type SocialBufferChange = {
    workspaceId: string;
    id: string;
    before: SocialBufferRow;
    after: SocialBufferRow | null;
};
type SocialStoreOptions = {
    query: SocialQuery;
    /**
     * PLAT-832: called when a row with ai_meta.bufferPostId is cancelled, deleted, held, re-drafted or
     * rescheduled / re-captioned. Errors are swallowed (the row change stands; the daily
     * buffer.reconcile retries). Omit for a desk with no Buffer login.
     */
    bufferSync?: (change: SocialBufferChange) => Promise<{
        outcome: string;
    } | void>;
    ready?: () => Promise<void>;
    tables: DeskTables & {
        library?: string;
    };
    columns: DeskColumns;
    schemaSql: string;
    encrypt: (value: unknown) => string;
    decrypt: (stored: string) => unknown;
    newId: (prefix: string) => string;
    handPostChannels?: readonly string[];
    /** Set false only in tests: skips the creative validator (it probes media URLs) on approve. */
    creativeCheck?: boolean;
    /**
     * PLAT-476 strict 1:1 at Approve: an attached file must be the exact registry size (not just
     * the right aspect). Default on. Set false only for a desk that has no Conform path yet.
     */
    strictMedia?: boolean;
    /**
     * Workspaces the scheduled publisher never sends for. Default riverside and northline (banned
     * demo brands). Tenant demo workspaces (fieldlane, cedar-grove) publish once a profile is
     * connected (PLAT-490). A real buyer's workspace id must never be on this list.
     */
    demoWorkspaces?: readonly string[];
    pendingTtlMinutes?: number;
    onPublishFailed?: (info: {
        workspaceId: string;
        id: string;
        message: string;
        code?: string;
        channel?: string;
    }) => void | Promise<void>;
    /**
     * PLAT-563: a scheduled post was held by the pre-publish check (nothing sent). Staff notification
     * hook. When omitted, onPublishFailed is called with code 'held' so the existing alert still fires.
     */
    /**
     * PLAT-545: measure frame jitter on the attached video at Approve (local ffmpeg, no paid API) and
     * store it in ai_meta.videoShake; a shaky video is refused. Defaults to creativeCheck. When
     * no ffmpeg binary is found the measure is skipped, never failed.
     */
    shakeCheck?: boolean;
    /**
     * PLAT-548: refuse Approve of a text+image post whose first image has no on-screen caption.
     * Turn on only once the brand's Staff adapter wires Add caption (api.addCaption ->
     * addCaptionToSocialPost), so an operator can always fix a hand-picked image. Off by default:
     * Staff then shows a non-blocking warning instead. Generated posts always get the band.
     */
    requireImageCaption?: boolean;
    /**
     * PLAT-548: with requireImageCaption, how the caption is found: ai_meta.imageOverlay, else the
     * PNG marker the composer writes (a ranged read, no OCR). Defaults to creativeCheck.
     */
    overlayCheck?: boolean;
    /**
     * PLAT-556: refuse Approve of a screenshot still that is cover-cropped (the file's fit record,
     * or no record on a screenshot-sourced still). Turn on with the brand's Refit / Replace image
     * wiring so a held post can always be fixed. Off by default.
     */
    requireFramedStills?: boolean;
    /**
     * PLAT-771: the brand's vision probe for the image checks (image.current-ui, image.matches-caption).
     * Omit to skip those checks (unless the brand rules set requireImageVision). PLAT-902: with a
     * probe wired a mismatch holds the post; a look that could not run does not block Approve, the
     * post is flagged for review (ai_meta.imageReviewFlag).
     */
    probeImageVision?: SocialFactProbes['probeImageVision'];
    /** Tests: replace the PNG head read used for the PLAT-556 fit record. null = no record / cannot read. */
    probeStillFit?: (imageUrl: string) => Promise<StillFitMark | null>;
    /** Tests: replace the marker read. true / false, or null when it cannot tell. */
    probeImageOverlay?: (imageUrl: string) => Promise<boolean | null>;
    /** Tests: replace the ffmpeg measure. Return null to skip. */
    measureVideoShake?: (videoUrl: string) => Promise<Omit<StoredVideoShake, 'videoUrl'> | null>;
    /**
     * PLAT-876 S3 (S2 decision, option 1): the spoken-pace measure of a video (Whisper, video/transcribe.ts
     * measureVoicePace). It runs when no voiceover was stamped, and when a stamp-only Short's rate
     * (pauses included) is under its band's floor, so the floor is judged on spoken seconds instead of
     * holding "not measured". Default: measureVoicePace with the desk's `keywordAi` OpenAI key; no key =
     * not measured (as before). null = off. Tests pass a fake.
     */
    probeVoicePace?: SocialFactProbes['probeVoicePace'] | null;
    onPublishHeld?: (info: {
        workspaceId: string;
        id: string;
        reason: string;
        channel?: string;
        hold: SocialPrePublishHold;
    }) => void | Promise<void>;
    /**
     * PLAT-928: mirror every publish-history entry (approval, preflight / QA result, change, block) to
     * the desk's Admin activity log (the brand's recordDeskEvent / createDeskLogStore().record).
     * Errors are swallowed. Omit and the history still lives on the post (ai_meta.publishHistory).
     */
    deskLog?: (input: DeskLogInput) => void | Promise<void>;
    /**
     * PLAT-924: the Gemini final QA, run after preflight is all green on the finished asset. Default
     * runSocialFinalQa with GEMINI_API_KEY (no key = 'error' = blocked). `false` only in tests of other
     * parts: the 'gemini-qa' result is then missing and the publish gate blocks every send.
     */
    finalQa?: false | ((asset: FinalQaAsset, brand: FinalQaBrand) => Promise<FinalQaResult>);
    /**
     * PLAT-927 D3: fetch for media content hashing at preflight / approve (default global fetch).
     * Unfetchable media is never a pass.
     */
    mediaFetch?: SocialMediaFetch;
    /** PLAT-927 D1: extra measured facts that fill what the shared probes left unmeasured (a brand's own probes; tests). */
    preflightFacts?: (post: SocialPreflightPost) => Promise<Partial<SocialPreflightFacts>> | Partial<SocialPreflightFacts>;
    /**
     * PLAT-927 D7 (Rob's flow): the desk's generator hooks for automatic repairs when a scheduled post
     * is held (the fix ladder, within the post's budget of 3 automatic fixes).
     */
    fixHooks?: (workspaceId: string) => SocialGeneratorHooks | undefined;
    /**
     * Rob 12/6 (PLAT-927 P1): the writer access for the automatic primary-keyword gap-fill
     * (keywordGapFillHooks: the shared keyword research, then an opening rewrite). Added to the fix
     * hooks of every automatic repair, so a post missing its keyword gets one researched before it is
     * held. null / no key = the step stays a missing generator option.
     */
    keywordAi?: (workspaceId: string) => SocialAiConfig | null | undefined | Promise<SocialAiConfig | null | undefined>;
    /**
     * PLAT-618 preflight gate. Approve refuses a post without a passing preflight record for its
     * current content (ai_meta.preflight); a stored owner override never counts. A missing or stale record
     * is checked at Approve (no retries) and stored. Default on. `false` only in tests of other parts.
     */
    preflight?: false | {
        /** Per-brand rules (allowed channels, marketing ban, UTM, caption, framed stills...). */
        brand?: SocialPreflightBrand | ((workspaceId: string) => SocialPreflightBrand);
        /** Brand slug and label for the board card, e.g. { brand: 'auraflux', brandLabel: 'AuraFlux' }. */
        notify?: (workspaceId: string, postId: string) => Omit<SocialPreflightNotify, 'sink'>;
        /** Board card filer. Default @hskrg/board-notify createPreflightCardFiler (HSKRG_AGENT_API_KEY); null = off. */
        cardSink?: PreflightCardSink | null;
        /**
         * PLAT-876 cleanup (Rob: a held post reruns after its system fix ships): the state of the
         * system-fix (global-fix) cards behind a marker. `{ doneCardIds }` (every done card) when none is
         * open; null when one is open, there is none, or the board is unknown. Default: @hskrg/board-notify
         * preflightGlobalFixCardDone (the board API, HSKRG_AGENT_API_KEY; no key = null).
         */
        systemFixCard?: (marker: string) => Promise<{
            doneCardIds: string[];
        } | null>;
    };
};
/**
 * PLAT-876 cleanup: the link between a held post and its system-fix cards (ai_meta.systemFix). One
 * entry per failing check whose ladder ends in a system fix: the check version it failed on and the
 * card marker (@hskrg/board-notify preflightGlobalFixMarker: one card per brand + check). `reruns`
 * keeps every fix the post already reran for, so a post reruns ONCE per fix, never in a loop.
 */
type SocialSystemFixLink = {
    brand: string;
    at: string;
    fingerprint: string;
    checks: Array<{
        checkId: string;
        version: number;
        marker: string;
    }>;
    reruns: string[];
    /**
     * B run (12/8): system-fix cards that were ALREADY done when the post was linked (an earlier fix for
     * the same brand + check). They are not this post's fix: never a reason to rerun it.
     */
    seen?: string[];
};
/**
 * The fixes that shipped for a link and that the post has not rerun for yet: a check whose registry
 * version moved past the one it failed on (a deploy carrying the fix), or whose card is done.
 */
declare function shippedSystemFixes(link: SocialSystemFixLink, card: (marker: string) => Promise<{
    doneCardIds: string[];
} | null>, versionOf: (checkId: string) => number | null): Promise<string[]>;
/** The done-card keys that already exist for these checks (recorded as `seen` when a post is linked). */
declare function seenSystemFixKeys(checks: SocialSystemFixLink['checks'], card: (marker: string) => Promise<{
    doneCardIds: string[];
} | null>): Promise<string[]>;
/** Never schedule a rerun post to go out within this many minutes. */
declare const SYSTEM_FIX_RERUN_LEAD_MINUTES = 30;
/**
 * QA #254 (R1): a rerun post whose slot has passed (or is about to) moves to the next open day for its
 * channel at or after now + the lead, keeping its time of day (the shared one-per-channel-per-day rule,
 * nextFreeDay). The stored time when it is still ahead; null when no day is open in 60 days.
 */
declare function systemFixRerunSlot(post: {
    id: string;
    channel: string;
    scheduledAt: string | null | undefined;
}, siblings: readonly SocialPreflightSibling[], now?: Date, timeZone?: string): string | null;
declare function readSystemFixLink(aiMeta: Record<string, unknown> | null | undefined): SocialSystemFixLink | null;
declare function assertSocialDesk(schemaSql: string, tables: DeskTables, columns: DeskColumns): void;
declare function createSocialStore(opts: SocialStoreOptions): {
    /**
     * PLAT-927 D6: the shared send entry point for this desk (gateBeforeSocialSend wired to this
     * store). Every send path (Buffer hand-off, tick, catch-up, Publish now, held-post repair) calls it
     * and sends only on ok, with the pass. `repair` is the brand's own repair (AF re-render).
     */
    gateBeforeSend(workspaceId: string, id: string, o?: {
        send?: (post: SocialPreflightPost) => SocialGateSend;
        repair?: (post: SocialPreflightPost, attempt: number) => Promise<boolean>;
        requiredResults?: readonly string[];
    }): Promise<SocialSendGateResult>;
    toPost: (r: Record<string, unknown>) => {
        id: string;
        workspaceId: string;
        channel: string;
        format: string;
        caption: string;
        title: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        visibility: string;
        scheduledAt: string;
        status: string;
        attempts: number;
        externalId: string;
        externalUrl: string;
        publishedVisibility: string;
        errorCode: string;
        lastError: string;
        sourceRef: string;
        createdBy: string;
        approvedBy: string;
        approvedAt: string | null;
        publishedAt: string | null;
        createdAt: string;
        aiMeta: Record<string, unknown> | null;
    };
    toAccount: (r: Record<string, unknown>) => {
        id: string;
        workspaceId: string;
        channel: string;
        provider: string;
        externalId: string;
        label: string;
        meta: Record<string, string>;
        status: string;
        lastError: string;
        connectedBy: string;
        updatedAt: string;
        appKey: string;
        appScope: string;
        expiresAt: string | null;
        lastCheckedAt: string | null;
        health: string;
        /** PLAT-653: when a Staff connect last saved this row (meta.connectedAt), never updated_at. */
        connectedAt: string | null;
    };
    dueFromRecord: (p: ReturnType<(r: Record<string, unknown>) => {
        id: string;
        workspaceId: string;
        channel: string;
        format: string;
        caption: string;
        title: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        visibility: string;
        scheduledAt: string;
        status: string;
        attempts: number;
        externalId: string;
        externalUrl: string;
        publishedVisibility: string;
        errorCode: string;
        lastError: string;
        sourceRef: string;
        createdBy: string;
        approvedBy: string;
        approvedAt: string | null;
        publishedAt: string | null;
        createdAt: string;
        aiMeta: Record<string, unknown> | null;
    }>) => {
        videoShake: {
            score: number;
            shaky: boolean;
        };
        tags?: string[];
        categoryId?: string;
        thumbnailUrl?: string;
        id: string;
        attempts: number;
        channel: string;
        format: string;
        caption: string;
        title: string | undefined;
        linkUrl: string | undefined;
        imageUrls: string[];
        videoUrl: string | undefined;
        visibility: string;
        aiMeta: Record<string, unknown> | null;
    } | {
        videoShake?: undefined;
        tags?: string[];
        categoryId?: string;
        thumbnailUrl?: string;
        id: string;
        attempts: number;
        channel: string;
        format: string;
        caption: string;
        title: string | undefined;
        linkUrl: string | undefined;
        imageUrls: string[];
        videoUrl: string | undefined;
        visibility: string;
        aiMeta: Record<string, unknown> | null;
    };
    /** PLAT-618: run preflight (with retries unless retry: false) and store ai_meta.preflight. */
    runSocialPreflight: (workspaceId: string, id: string, o?: {
        stage?: SocialPreflightStage;
        hooks?: SocialGeneratorHooks;
        retry?: boolean;
        skipFinalQa?: boolean;
    }) => Promise<{
        record: PreflightRecord;
        changed: boolean;
        mediaOk?: boolean;
    } | null>;
    /**
     * PLAT-876 cohort rerun: the CHECK-ONLY rerun on one post by its explicit id, at any status, with
     * the switch off: preflight on stored facts (no retries, no hooks), then Gemini on the exact version
     * with the caller's fresh cacheSalt; results, causes, the system-fix link and one card on a fail.
     * Never approves, holds, hands off or changes the status / content (check-only-rerun.ts).
     */
    checkOnlyRerun: (id: string, o: {
        cacheSalt: string;
    }) => Promise<CheckOnlyRerunOutcome>;
    /** PLAT-618: the post's stored record and whether it may be approved / published now. */
    socialPreflightStatus(workspaceId: string, id: string): Promise<{
        record: PreflightRecord | null;
        gate: PreflightGate;
    } | null>;
    loadSocialDesk(workspaceId: string, limit?: number): Promise<{
        posts: {
            id: string;
            workspaceId: string;
            channel: string;
            format: string;
            caption: string;
            title: string;
            linkUrl: string;
            imageUrls: string[];
            videoUrl: string;
            visibility: string;
            scheduledAt: string;
            status: string;
            attempts: number;
            externalId: string;
            externalUrl: string;
            publishedVisibility: string;
            errorCode: string;
            lastError: string;
            sourceRef: string;
            createdBy: string;
            approvedBy: string;
            approvedAt: string | null;
            publishedAt: string | null;
            createdAt: string;
            aiMeta: Record<string, unknown> | null;
        }[];
        accounts: {
            id: string;
            workspaceId: string;
            channel: string;
            provider: string;
            externalId: string;
            label: string;
            meta: Record<string, string>;
            status: string;
            lastError: string;
            connectedBy: string;
            updatedAt: string;
            appKey: string;
            appScope: string;
            expiresAt: string | null;
            lastCheckedAt: string | null;
            health: string;
            /** PLAT-653: when a Staff connect last saved this row (meta.connectedAt), never updated_at. */
            connectedAt: string | null;
        }[];
        pending: {
            id: string;
            provider: string;
            channel: string;
            payload: unknown;
        }[];
        statusCounts: Record<string, number>;
    }>;
    listSocialAccounts(workspaceId: string): Promise<{
        id: string;
        workspaceId: string;
        channel: string;
        provider: string;
        externalId: string;
        label: string;
        meta: Record<string, string>;
        status: string;
        lastError: string;
        connectedBy: string;
        updatedAt: string;
        appKey: string;
        appScope: string;
        expiresAt: string | null;
        lastCheckedAt: string | null;
        health: string;
        /** PLAT-653: when a Staff connect last saved this row (meta.connectedAt), never updated_at. */
        connectedAt: string | null;
    }[]>;
    getSocialAccountSecret(workspaceId: string, channel: string): Promise<{
        account: {
            id: string;
            workspaceId: string;
            channel: string;
            provider: string;
            externalId: string;
            label: string;
            meta: Record<string, string>;
            status: string;
            lastError: string;
            connectedBy: string;
            updatedAt: string;
            appKey: string;
            appScope: string;
            expiresAt: string | null;
            lastCheckedAt: string | null;
            health: string;
            /** PLAT-653: when a Staff connect last saved this row (meta.connectedAt), never updated_at. */
            connectedAt: string | null;
        };
        creds: unknown;
    } | null>;
    upsertSocialAccount(input: {
        workspaceId: string;
        channel: string;
        provider: string;
        externalId: string;
        label: string;
        creds: unknown;
        meta: Record<string, string>;
        connectedBy: string;
        appKey?: string;
        appScope?: string;
        expiresAt?: string | null;
    }): Promise<void>;
    saveSocialAccountCreds(id: string, creds: unknown, expiresAt?: string | null): Promise<void>;
    acquireRefreshLease: (id: string, ttlMs: number) => Promise<boolean>;
    releaseRefreshLease: (id: string) => Promise<void>;
    /** The lease as a RefreshLease for refreshAccountLocked (key = account id). */
    refreshLease: () => {
        acquire: (id: string, ttlMs: number) => Promise<boolean>;
        release: (id: string) => Promise<void>;
    };
    markSocialAccountError(id: string, message: string, health?: "error" | "revoked" | "expired"): Promise<void>;
    updateSocialAccountHealth(id: string, patch: {
        health: string;
        expiresAt?: string | null;
        lastError?: string;
        lastErrorHttp?: number | null;
    }): Promise<void>;
    markSocialAccountRevoked(workspaceId: string, channel: string, message: string): Promise<void>;
    deleteSocialAccount(workspaceId: string, channel: string): Promise<void>;
    saveSocialPending(input: {
        workspaceId: string;
        provider: string;
        channel: string;
        payload: unknown;
        createdBy: string;
    }): Promise<string>;
    listSocialPending(workspaceId: string): Promise<{
        id: string;
        provider: string;
        channel: string;
        payload: unknown;
    }[]>;
    getSocialPending(workspaceId: string, id: string): Promise<{
        id: string;
        provider: string;
        channel: string;
        payload: unknown;
    } | null>;
    deleteSocialPending(workspaceId: string, id: string): Promise<void>;
    listSocialPosts(workspaceId: string, limit?: number): Promise<{
        id: string;
        workspaceId: string;
        channel: string;
        format: string;
        caption: string;
        title: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        visibility: string;
        scheduledAt: string;
        status: string;
        attempts: number;
        externalId: string;
        externalUrl: string;
        publishedVisibility: string;
        errorCode: string;
        lastError: string;
        sourceRef: string;
        createdBy: string;
        approvedBy: string;
        approvedAt: string | null;
        publishedAt: string | null;
        createdAt: string;
        aiMeta: Record<string, unknown> | null;
    }[]>;
    getSocialPost(workspaceId: string, id: string): Promise<{
        id: string;
        workspaceId: string;
        channel: string;
        format: string;
        caption: string;
        title: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        visibility: string;
        scheduledAt: string;
        status: string;
        attempts: number;
        externalId: string;
        externalUrl: string;
        publishedVisibility: string;
        errorCode: string;
        lastError: string;
        sourceRef: string;
        createdBy: string;
        approvedBy: string;
        approvedAt: string | null;
        publishedAt: string | null;
        createdAt: string;
        aiMeta: Record<string, unknown> | null;
    } | null>;
    createSocialPost(workspaceId: string, input: Record<string, unknown>, createdBy: string): Promise<string>;
    updateSocialPost(workspaceId: string, id: string, input: Record<string, unknown>): Promise<boolean>;
    saveYoutubeStaffRow(workspaceId: string, id: string, row: Record<string, unknown>): Promise<boolean>;
    editSocialPostText(workspaceId: string, id: string, edits: {
        caption: string;
        scheduledAt: string;
    }, statuses: string[]): Promise<boolean>;
    /**
     * PLAT-548 Add caption: swap one image URL for its captioned copy in place (carousel order kept)
     * and save ai_meta. The original file is not touched. Draft and failed rows only (an approved
     * post may already be with Buffer; edit it back to draft first).
     */
    captionSocialPostImage(workspaceId: string, id: string, fromUrl: string, toUrl: string, aiMeta: Record<string, unknown>): Promise<boolean>;
    /**
     * PLAT-556 Refit / Replace image: swap one image URL in place (carousel order kept) and save
     * ai_meta. Draft, failed and scheduled rows; scheduled_at, caption, channel and status are not
     * touched. Refused when Buffer already holds the post (its copy would not change).
     */
    refitSocialPostImage(workspaceId: string, id: string, fromUrl: string, toUrl: string, aiMeta: Record<string, unknown>): Promise<boolean>;
    setSocialPostImage(workspaceId: string, id: string, imageUrl: string, aiMeta: Record<string, unknown>): Promise<boolean>;
    /**
     * Records which media a draft/scheduled post uses (ai_meta.mediaUse). Never touches a
     * published, publishing or removed post: the ledger is not retro-edited.
     */
    recordMediaUse(workspaceId: string, id: string, use: MediaUse): Promise<boolean>;
    /** Media ledger for a workspace, rebuilt from posts that recorded mediaUse. Read only. */
    loadMediaLedger(workspaceId: string): Promise<LedgerEntry[]>;
    /**
     * PLAT-876: store a Fix the gaps click's attempts (socialFixGaps `causeAttempts`) on the post's
     * stored record. Fix the gaps itself never saves the post; this is the one write it makes, and it
     * changes ONLY ai_meta.preflight.causes (appended, never overwritten). False when there was
     * nothing to store (no attempts, no stored record, or the post is gone). Any status.
     */
    appendSocialFixGapsCauses(workspaceId: string, id: string, attempts: readonly PreflightCauseAttemptInput[]): Promise<boolean>;
    setSocialPostAiMeta(workspaceId: string, id: string, aiMeta: Record<string, unknown>): Promise<boolean>;
    /**
     * Append one Publish now / Republish now (or other Staff action) entry to ai_meta.publishLog,
     * whatever the status (PLAT-481). Only the publishLog key is written.
     */
    logSocialPostEvent(workspaceId: string, id: string, entry: Omit<PublishLogEntry, "at"> & {
        at?: string;
    }): Promise<boolean>;
    setSocialPostVideoError(workspaceId: string, id: string, aiMeta: Record<string, unknown>, error: string): Promise<boolean>;
    reopenScheduledForNewVideo(workspaceId: string, id: string, videoUrl: string, aiMeta: Record<string, unknown>): Promise<boolean>;
    setSocialPostVideo(workspaceId: string, id: string, videoUrl: string, aiMeta: Record<string, unknown>): Promise<boolean>;
    attachSocialVideoPreservingStatus(workspaceId: string, id: string, videoUrl: string, aiMeta: Record<string, unknown>): Promise<boolean>;
    listUnpublishedSocialPosts(workspaceId: string): Promise<{
        id: string;
        workspaceId: string;
        channel: string;
        format: string;
        caption: string;
        title: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        visibility: string;
        scheduledAt: string;
        status: string;
        attempts: number;
        externalId: string;
        externalUrl: string;
        publishedVisibility: string;
        errorCode: string;
        lastError: string;
        sourceRef: string;
        createdBy: string;
        approvedBy: string;
        approvedAt: string | null;
        publishedAt: string | null;
        createdAt: string;
        aiMeta: Record<string, unknown> | null;
    }[]>;
    claimSocialVideoGenerating(workspaceId: string, id: string, aiMeta: Record<string, unknown>): Promise<boolean>;
    clearStuckSocialVideoLocks(workspaceId: string): Promise<number>;
    clearSocialPostVideo(workspaceId: string, id: string, aiMeta: Record<string, unknown>): Promise<boolean>;
    replaceSocialPostVideoUrl(workspaceId: string, id: string, fromUrl: string, toUrl: string): Promise<void>;
    clearUnapprovedSocialVideo(workspaceId: string, id: string, url: string): Promise<void>;
    listSocialVideosForRetention(workspaceId: string): Promise<{
        id: string;
        videoUrl: string;
        status: string;
        approvedAt: string | null;
        createdAt: string;
        generatedAt: string | null;
    }[]>;
    /**
     * Approve. `o.restamp` (PLAT-927 D5, the pre-gate backfill only): the same Approve checks, preflight
     * (with its automatic fixes) and Gemini QA on an already-scheduled row approved before the gate; a
     * pass stamps the version-bound approval and the row stays scheduled at its time (approved_by and
     * approved_at kept). Throws like Approve when a check fails.
     */
    approveSocialPost(workspaceId: string, id: string, email: string, o?: {
        restamp?: boolean;
    }): Promise<boolean>;
    /**
     * PLAT-927 D5: deps for the shared pre-gate backfill (backfillPreGateRows) on this desk's posts.
     * Each scheduled row with no version-bound approval is re-run through this desk's own Approve
     * (restamp): same checks, the same up to 3 automatic fixes, the Gemini QA. A pass is stamped and
     * stays scheduled; anything else goes to holdForFix: back to Drafts, the fix ladder within the post's
     * 3 automatic fixes (a 100% pass is approved again and keeps its time), else the Staff alert for that
     * post. `alert` (optional) files one extra card listing every held row first.
     */
    preGateBackfillDeps(o?: {
        alert?: (held: HeldRow[]) => Promise<void>;
    }): BackfillDeps<PreGateDeskRow, PreGateOutcome>;
    /**
     * PLAT-876 cleanup (Rob: a failing post gets a system-fix card, then reruns through the pipeline
     * after the fix ships; no human step). Held drafts linked to system-fix cards (ai_meta.systemFix)
     * rerun when a linked fix shipped: the check's registry version moved past the one it failed on
     * (a deploy carrying the fix) or its card is done (preflight.systemFixCard). Each rerun is
     * preflight with a fresh budget of automatic fixes, then the Gemini final QA, then Approve on a
     * pass (the desk's own path; a render reuses the recorded voice when the script is unchanged).
     * ONE rerun per post per fix (recorded before it runs). Paused (SOCIAL_PRODUCTION_ENABLED not
     * "true") = nothing reruns.
     */
    rerunSystemFixedPosts(o?: {
        limit?: number;
        deadlineAt?: number;
    }): Promise<{
        paused?: true;
        rerun: string[];
        approved: string[];
    }>;
    cancelSocialPost(workspaceId: string, id: string): Promise<boolean>;
    deleteSocialPostRow(workspaceId: string, id: string): Promise<boolean>;
    /**
     * One statement (PLAT-501): a transaction-scoped try-lock lets only one overlapping run claim
     * at a time (the other gets nothing back), and rows are locked in scheduled_at, id order with
     * SKIP LOCKED, so a run never waits on a desk write or another run in the opposite order
     * (the 40P01 deadlock). The lock ends with the statement; nothing is held while publishing.
     */
    claimDueSocialPosts(limit: number): Promise<{
        id: string;
        workspaceId: string;
        channel: string;
        format: string;
        caption: string;
        title: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        visibility: string;
        scheduledAt: string;
        status: string;
        attempts: number;
        externalId: string;
        externalUrl: string;
        publishedVisibility: string;
        errorCode: string;
        lastError: string;
        sourceRef: string;
        createdBy: string;
        approvedBy: string;
        approvedAt: string | null;
        publishedAt: string | null;
        createdAt: string;
        aiMeta: Record<string, unknown> | null;
    }[]>;
    /**
     * PLAT-876 (Rob 12/9): "fill open slots as the schedule works". Scheduled Facebook / Instagram /
     * LinkedIn / YouTube posts later than the grace window move to their channel's next open day
     * (planPastDueReslots: one per channel per day, successive days in their original order, never onto
     * a day another post holds), keeping content and approval; each move is logged on the post
     * (ai_meta.pastDueReslots: from, to, reason "past due at resume"). No open day in the horizon: back
     * to Drafts (never sent) with one card. Sends nothing and never calls Buffer, so it runs every tick,
     * paused or not. TikTok, Google Business (the Buffer catch-up), hand channels, demo workspaces,
     * paused YouTube and rows Buffer already holds are left alone.
     */
    reslotPastDueSocialPosts(o?: {
        now?: Date;
        graceMs?: number;
        limit?: number;
    }): Promise<SocialPastDueRun>;
    /** PLAT-501: the run's time budget ran out before this claimed post was sent. */
    releaseSocialPostClaim(id: string): Promise<boolean>;
    /**
     * PLAT-592: paused posts past their day (read only). The claim skips them, so without this they
     * sit as Overdue with no error; brands pass these rows to alertPausedOverduePosts.
     */
    listPausedOverdueSocialPosts(limit?: number): Promise<{
        id: string;
        workspaceId: string;
        channel: string;
        format: string;
        caption: string;
        title: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        visibility: string;
        scheduledAt: string;
        status: string;
        attempts: number;
        externalId: string;
        externalUrl: string;
        publishedVisibility: string;
        errorCode: string;
        lastError: string;
        sourceRef: string;
        createdBy: string;
        approvedBy: string;
        approvedAt: string | null;
        publishedAt: string | null;
        createdAt: string;
        aiMeta: Record<string, unknown> | null;
    }[]>;
    listDueGoogleBusinessPosts(limit: number): Promise<{
        id: string;
        workspaceId: string;
        channel: string;
        format: string;
        caption: string;
        title: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        visibility: string;
        scheduledAt: string;
        status: string;
        attempts: number;
        externalId: string;
        externalUrl: string;
        publishedVisibility: string;
        errorCode: string;
        lastError: string;
        sourceRef: string;
        createdBy: string;
        approvedBy: string;
        approvedAt: string | null;
        publishedAt: string | null;
        createdAt: string;
        aiMeta: Record<string, unknown> | null;
    }[]>;
    claimSocialPostForPublish(id: string): Promise<{
        id: string;
        workspaceId: string;
        channel: string;
        format: string;
        caption: string;
        title: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        visibility: string;
        scheduledAt: string;
        status: string;
        attempts: number;
        externalId: string;
        externalUrl: string;
        publishedVisibility: string;
        errorCode: string;
        lastError: string;
        sourceRef: string;
        createdBy: string;
        approvedBy: string;
        approvedAt: string | null;
        publishedAt: string | null;
        createdAt: string;
        aiMeta: Record<string, unknown> | null;
    } | null>;
    /**
     * Mark posted: the post went out (Buffer or by hand) but the row never flipped. Sets Published with
     * a posted time. Accepts scheduled, publishing, and failed rows (a Buffer GBP post can publish while
     * our row recorded "Buffer cutover is off"). Records who marked it and when in ai_meta.
     */
    markSocialPostPostedByHand(workspaceId: string, id: string, markedBy?: string): Promise<boolean>;
    countMonthlyCappedSocialPosts(workspaceId: string, now?: Date): Promise<number>;
    claimSocialPostNow(workspaceId: string, id: string, email: string): Promise<{
        id: string;
        workspaceId: string;
        channel: string;
        format: string;
        caption: string;
        title: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        visibility: string;
        scheduledAt: string;
        status: string;
        attempts: number;
        externalId: string;
        externalUrl: string;
        publishedVisibility: string;
        errorCode: string;
        lastError: string;
        sourceRef: string;
        createdBy: string;
        approvedBy: string;
        approvedAt: string | null;
        publishedAt: string | null;
        createdAt: string;
        aiMeta: Record<string, unknown> | null;
    } | null>;
    markSocialPostPublished(id: string, result: {
        externalId: string;
        url?: string;
        visibility: string;
        warnings?: string[];
        notes?: string[];
    }): Promise<void>;
    /**
     * PLAT-563: hold a scheduled (or claimed, unsent) post for an operator fix. Back to draft with the
     * approval cleared, last_error = the hold reason, ai_meta.prePublishHold = the flags. Never touches
     * a row that has a platform id. Edit, then Approve, releases it to scheduled again.
     */
    holdSocialPostForFix(id: string, hold: SocialPrePublishHold): Promise<boolean>;
    markSocialPostFailed(id: string, failure: {
        retryInMinutes: number | null;
        code: string;
        message: string;
        externalId?: string;
        httpStatus?: number | null;
        metaCode?: number | null;
        /** PLAT-563: pre-publish hold. The row is held for an operator fix, not failed. */
        hold?: SocialPrePublishHold;
        /** PLAT-638: sent but no platform post id or link: failed as Not verified, flagged for review. */
        unverified?: boolean;
        /** PLAT-927: the publish gate's block (failing check, version hash) for the history. */
        gateBlock?: SocialPublishBlock;
    }): Promise<void>;
    /**
     * PLAT-502 verifier: published rows whose scheduled (or published) time is in the window and
     * that are not Verified yet. Includes "Published (no link)" rows (no external id or url).
     */
    listPublishedForVerify(opts: {
        sinceIso: string;
        untilIso: string;
        limit: number;
    }): Promise<{
        id: string;
        workspaceId: string;
        channel: string;
        format: string;
        caption: string;
        title: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        visibility: string;
        scheduledAt: string;
        status: string;
        attempts: number;
        externalId: string;
        externalUrl: string;
        publishedVisibility: string;
        errorCode: string;
        lastError: string;
        sourceRef: string;
        createdBy: string;
        approvedBy: string;
        approvedAt: string | null;
        publishedAt: string | null;
        createdAt: string;
        aiMeta: Record<string, unknown> | null;
    }[]>;
    /** Save the verifier verdict in ai_meta.verify; a Verified row also gets its permalink. */
    saveSocialPostVerify(id: string, verdict: {
        state: string;
        reasons: string[];
        permalink: string;
        checkedAt: string;
        observed?: unknown;
    }): Promise<void>;
    /**
     * PLAT-502 false-published rollback: back to Approved (scheduled, approval kept) and not
     * published. Clears published time, external id and url and the published visibility (the
     * "Published (no link)" state), sets the republish time and bumps ai_meta.verifyRollbacks.
     */
    rollbackFalsePublished(workspaceId: string, id: string, scheduledAt: string, attempt: number): Promise<boolean>;
    /** Future scheduled times on one channel, for the next-open-slot rule. */
    listTakenSlots(workspaceId: string, channel: string): Promise<string[]>;
    failStaleSocialPublishing(): Promise<number>;
    markSocialPostRemoved(workspaceId: string, id: string): Promise<void>;
    listLibraryAssets(workspaceId: string): Promise<{
        id: string;
        name: string;
        url: string;
        kind: string;
        createdAt: string;
    }[]>;
};

declare function assertBusinessRocketDesk(schemaSql: string): void;
declare function businessRocketPostsSql(status: boolean): string;
declare function businessRocketDeletePostSql(): string;
declare function businessRocketLibrarySql(): string;
declare function businessRocketAccountsSql(): string;

/**
 * Postgres store for the desk activity log (PLAT-502). Append-only: there is no update or delete.
 * Resolving a discrepancy appends a "resolve" event that points at the problem event.
 */

type DeskLogStoreOptions = {
    query: SocialQuery;
    table?: string;
    ready?: () => Promise<void>;
};
declare function createDeskLogStore(opts: DeskLogStoreOptions): {
    table: string;
    schemaSql: string;
    append(event: DeskLogEvent): Promise<void>;
    /** Builds (redacts) and appends one event. Never throws: logging must not break a desk action. */
    record(input: DeskLogInput): Promise<DeskLogEvent | null>;
    list(filter?: DeskLogFilter & {
        limit?: number;
    }): Promise<DeskLogEvent[]>;
    get(id: string): Promise<DeskLogEvent | null>;
    /** Open discrepancies over the last `days` (default 14). */
    discrepancies(filter?: {
        workspaceId?: string;
        brand?: string;
        days?: number;
    }): Promise<DeskDiscrepancy[]>;
    dailyCounts(filter?: {
        workspaceId?: string;
        brand?: string;
        days?: number;
    }): Promise<DeskDailyCount[]>;
    /** Mark resolved with a note (required). Appends a resolve event; the problem stays in history. */
    resolve(eventId: string, note: string, actor: string): Promise<DeskLogEvent | null>;
};
type DeskLogStore = ReturnType<typeof createDeskLogStore>;

type DeskStore = Pick<ReturnType<typeof createSocialStore>, 'listPublishedForVerify' | 'saveSocialPostVerify' | 'rollbackFalsePublished' | 'listTakenSlots'>;
type DeskPost = Awaited<ReturnType<DeskStore['listPublishedForVerify']>>[number];
/** A desk row as the verifier sees it. */
declare function deskPostToVerifiable(p: DeskPost, brand?: string): VerifiablePost;
declare function createDeskVerifierStore(opts: {
    store: DeskStore;
    brand: string;
    credsFor: (post: VerifiablePost) => Promise<VerifyLookupCreds | null>;
    /** Adds width/height/hash to a media item (approved file or platform media URL). */
    mediaFingerprint?: (media: VerifyMedia) => Promise<VerifyMedia>;
    /** Daily slot time (UTC HH:MM) for the next-open-slot rule. Default 14:30 (10:30 AM ET). */
    slotTimeUtc?: (post: VerifiablePost) => string;
    now?: () => Date;
}): VerifierStore;

type AdminDeskQuery = {
    brand?: string;
    desk?: string;
    outcome?: string;
    q?: string;
    workspaceId?: string;
    days?: number;
};
/** GET payload: events, open discrepancies, daily counts and the brands seen. */
declare function adminDeskPayload(log: DeskLogStore, query: AdminDeskQuery, extra?: {
    autoRollback?: boolean;
    /**
     * PLAT-546: the brand's "who's connected where" rows (read from its own account table and
     * health columns). A loader failure never breaks the desk log; it shows as a source error.
     */
    connections?: () => Promise<{
        rows: ConnectionDirectoryRow[];
        sources?: ConnectionSourceStatus[];
    }>;
}): Promise<{
    connections?: ConnectionDirectory | undefined;
    events: DeskLogEvent[];
    discrepancies: DeskDiscrepancy[];
    counts: DeskDailyCount[];
    brands: string[];
    autoRollback: boolean | undefined;
}>;
declare function adminDeskQueryFromUrl(url: URL): AdminDeskQuery;
type AdminDeskActionResult = {
    ok: boolean;
    status: number;
    message: string;
    code?: string;
};
/**
 * POST actions on a log entry.
 * - resolve: a note is required; appends a resolve event.
 * - retry: the brand's retry (Publish now / Republish now for social, re-run for other desks).
 * - rollback: manual "Roll back and republish" for a post Staff marked published that is not
 *   live. Same plan as the worker (same New York day: now; else next open slot), no cap.
 * PLAT-966c: retry and rollback reschedule a post to "now", so both are refused (423 social_paused)
 * while social production is paused, before the post is loaded or anything is written. The gate is
 * the shared kill switch by default (`productionGate`); resolve (a note only) is never gated.
 */
declare function adminDeskAction(opts: {
    log: DeskLogStore;
    body: unknown;
    actor: string;
    /** Load the post an event is about (social desks). Null when it is not a post. */
    loadPost?: (event: DeskLogEvent) => Promise<VerifiablePost | null>;
    verifier?: Pick<VerifierStore, 'rollbackToApproved' | 'nextOpenSlot'>;
    retry?: (event: DeskLogEvent, actor: string) => Promise<{
        ok: boolean;
        message: string;
    }>;
    /** PLAT-966c: true when social production may run. Default: the shared kill switch (SOCIAL_PRODUCTION_ENABLED). */
    productionGate?: (where: string) => boolean;
}): Promise<AdminDeskActionResult>;

/**
 * PLAT-618: the notify block for preflightSocialPost on a server desk: the item's board card goes
 * through @hskrg/board-notify (HSKRG_AGENT_API_KEY, the PLAT-525 path): one rolling card per brand per
 * UTC day (PLAT-840), one comment per failed item.
 */
declare function socialPreflightNotify(input: {
    brand: string;
    brandLabel?: string;
    desk?: string;
    itemUrl?: string;
}, config?: BoardNotifyConfig): SocialPreflightNotify;

/**
 * PLAT-618: the two desk actions every brand route forwards to the shared store:
 * - runPreflight: run preflight again (with retries) on one post;
 * - overridePreflight: REMOVED (PLAT-876 S3 QA, Rob 12/7: no overrides). The action is refused with
 *   410: a held post keeps its card and is fixed in the system, never passed by hand.
 */

type PreflightStore = {
    runSocialPreflight(workspaceId: string, id: string, o?: {
        stage?: SocialPreflightStage;
        hooks?: SocialGeneratorHooks;
        retry?: boolean;
    }): Promise<{
        record: PreflightRecord;
        changed: boolean;
    } | null>;
};
type SocialPreflightActionResult = {
    ok: true;
    record: PreflightRecord;
} | {
    ok: false;
    status: number;
    error: string;
};
declare function socialPreflightAction(store: PreflightStore, input: {
    action: string;
    workspaceId: string;
    id: string;
    email: string;
    /** True only for a brand owner (the route checks the role). */
    isOwner: boolean;
    reason?: string;
    hooks?: SocialGeneratorHooks;
}): Promise<SocialPreflightActionResult | null>;

/**
 * Rob 12/7 (PLAT-876 S4): a Gemini fail is a preflight FALSE POSITIVE. Gemini only ever sees an item
 * that is 100% green on preflight, so each failing QA code means preflight passed something it should
 * not have (a missing or weak check). Every Gemini fail files one card per failing QA code, deduped:
 * once per post, version and QA code here (ai_meta.qaFalsePositive), and once per brand and QA code on the
 * board (@hskrg/board-notify keeps one open card per brand + QA code and adds one line per post and
 * version). The item itself still goes back through the pipeline (fix-gaps, preflight, Gemini).
 *
 * A qa.model error is not a fail (the look did not happen), so it never files one.
 */

type FinalQaFalsePositive = {
    /** The failing QA code (e.g. qa.correct-brand). */
    qaCode: string;
    /** The exact version Gemini judged (the version that passed preflight). */
    versionHash: string;
    /** The preflight checks that passed on that version (record.requiredPassed). */
    preflightPassed: string[];
};
/** The ai_meta key that records which QA codes already filed a false-positive card for this post. */
declare const QA_FALSE_POSITIVE_META = "qaFalsePositive";
/**
 * The QA codes of a fail that still need a card line ([] for a pass or an error). Deduped per post
 * AND version (QA 12/7): a later version of the same post failing the same code adds a line.
 */
declare function qaFalsePositiveCodes(r: Pick<FinalQaResult, 'status' | 'failures'>, aiMeta: Record<string, unknown> | null | undefined, versionHash?: string): string[];
/** The card body for one QA code: what Gemini said, the post and version, and the preflight checks that passed it. */
declare function qaFalsePositiveBody(input: {
    qaCode: string;
    reason: string;
    itemId: string;
    title: string;
    brandLabel: string;
    versionHash: string;
    preflightPassed: readonly string[];
}): string;

export { type AdminDeskActionResult, type AdminDeskQuery, type BackfillDeps, CHECK_ONLY_FINAL_QA_DEPS, CHECK_ONLY_RERUN_MAX_IDS, type CheckOnlyRerunCard, type CheckOnlyRerunFailure, type CheckOnlyRerunIo, type CheckOnlyRerunOutcome, type CheckOnlyRerunRow, DESK_FIELDS, type DeskColumns, type DeskLogStore, type DeskLogStoreOptions, type DeskPresentColumns, type DeskTable, type DeskTables, FINAL_QA_MODEL, FINAL_QA_PROMPT_VERSION, FinalQaAsset, FinalQaBrand, FinalQaDeps, type FinalQaFalsePositive, FinalQaResult, HELD_RECHECK_LIMIT, type HeldRow, PUBLISH_GATE_BACKFILL_BUDGET_MS, PUBLISH_GATE_BACKFILL_CONCURRENCY, PUBLISH_GATE_BACKFILL_LIMIT, type PreGateDeskRow, type PreGateOutcome, type PreGateRow, QA_FALSE_POSITIVE_META, SYSTEM_FIX_RERUN_LEAD_MINUTES, type SocialBufferChange, type SocialBufferRow, SocialFactProbes, type SocialPreflightActionResult, type SocialQuery, type SocialStoreOptions, type SocialSystemFixLink, adminDeskAction, adminDeskPayload, adminDeskQueryFromUrl, assertBusinessRocketDesk, assertDeskColumns, assertSocialDesk, backfillPreGateRows, businessRocketAccountsSql, businessRocketDeletePostSql, businessRocketLibrarySql, businessRocketPostsSql, businessRocketQueueSql, checkBrandCardPresent, checkOnlyFinalQaResult, columnIsReal, columnsInCreateTable, createBoardAlertSink, createDeskLogStore, createDeskVerifierStore, createPreflightCardFiler, createSocialStore, deskColumnsWithNulls, deskPostToVerifiable, deskSelectList, deskSnapshotSql, fileHeldRowsCard, parseCheckOnlyRerunBody, preflightGlobalFixCardDone, preflightGlobalFixMarker, qaFalsePositiveBody, qaFalsePositiveCodes, readSystemFixLink, runAlertPathChecks, runAlertPathSelfTest, runCheckOnlyRerun, runCheckOnlyRerunBatch, sameNameDeskColumns, seenSystemFixKeys, shippedSystemFixes, socialClaimLockKey, socialPreflightAction, socialPreflightNotify, systemFixRerunSlot };
