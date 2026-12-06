import { c6 as StillFitMark, b as SocialPreflightPost, c1 as SocialPreflightBrand, a as SocialImageVision, c2 as SocialPreflightFacts, c5 as SocialVideoTiming, c4 as SocialPreflightStage, bx as PreflightRecord, bk as PreflightGate } from './image-pool-C_IpEX7H.cjs';
import { K as BufferSyncRow, aD as SocialPrePublishHold, aF as SocialPreflightNotify, ah as PreflightCardSink, ak as PublishLogEntry, a0 as DeskLogEvent, D as DeskLogInput, a1 as DeskLogFilter, Z as DeskDiscrepancy, X as DeskDailyCount, aQ as VerifiablePost, aT as VerifyLookupCreds, aU as VerifyMedia, aR as VerifierStore, N as ConnectionDirectoryRow, P as ConnectionSourceStatus, M as ConnectionDirectory } from './verify-run-CJbrrb9S.cjs';
import { S as StoredVideoShake } from './video-shake-policy-BOwY-KgN.cjs';
import { M as MediaUse, L as LedgerEntry } from './media-pick-BCvPW4Vk.cjs';
import { S as SocialGeneratorHooks } from './apply-rKNBazXH.cjs';
export { SocialFixGapsResult, socialFixGaps, socialPostChecklist } from './checklist.cjs';
import './account-usable-CgN3KZiX.cjs';
import './types-CRNs4QyS.cjs';
import './compositor-DAUvi7xl.cjs';
import './cadence-plan-DJKntKmD.cjs';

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

type SocialFactProbes = {
    fetchImpl?: typeof fetch;
    /** false skips the network and ffmpeg probes (tests). Default true. */
    network?: boolean;
    /** Replace the ffmpeg shake measure. null = could not measure. */
    measureVideoShake?: (videoUrl: string) => Promise<Omit<StoredVideoShake, 'videoUrl'> | null>;
    probeImageOverlay?: (imageUrl: string) => Promise<boolean | null>;
    probeStillFit?: (imageUrl: string) => Promise<StillFitMark | null>;
    /** PLAT-476 strict exact size (default true). */
    strictMedia?: boolean;
    /**
     * PLAT-771: look at the first image (a vision model): is it an outdated app screenshot, and does
     * it show what the caption claims? null = could not look (the image checks then skip, or fail when
     * the brand sets requireImageVision).
     */
    probeImageVision?: (post: SocialPreflightPost, brand: SocialPreflightBrand) => Promise<SocialImageVision | null>;
    /** PLAT-860: replace the ffmpeg read of the video's length (seconds; null = could not read). */
    probeVideoDuration?: (videoUrl: string) => Promise<number | null>;
};
/**
 * PLAT-860: the attached video's timing for video.min-duration / video.voice-pace /
 * video.scene-readable. The render stamp first (measured on the file when it was made), else an
 * ffmpeg read of the file's length. Spoken words: the stamp, else the stored voiceover script.
 * null = could not measure (the checks skip).
 */
declare function gatherVideoTiming(post: SocialPreflightPost, probes?: SocialFactProbes): Promise<SocialVideoTiming | null>;
/**
 * PLAT-638: is this Instagram still clipped? Every Instagram image post is measured (not only on
 * desks with the framed-still switch on): the PLAT-556 fit marker in the PNG, or the stored framed
 * refit record, says whether a screenshot was cover-cropped. undefined = not an Instagram image post.
 */
declare function gatherInstagramFraming(post: SocialPreflightPost, probes?: SocialFactProbes): Promise<string | null | undefined>;
/**
 * The Instagram framing rule (pure). A framed refit of this exact image passes; a fit marker says
 * whether a screenshot was cover-cropped; with no marker, a Staff screenshot (screenshot: true or
 * imageSource 'site') is unverified and fails, while a gallery photo passes (PLAT-556 keeps the
 * stricter gallery rule behind its own switch).
 */
declare function instagramFramingProblem(meta: Record<string, unknown>, image: string, mark: StillFitMark | null): string;
/** Measure every fact the checks for this post need. */
declare function gatherSocialPreflightFacts(post: SocialPreflightPost, brand?: SocialPreflightBrand, probes?: SocialFactProbes): Promise<SocialPreflightFacts>;
/**
 * PLAT-643: the media.public-path check at the publish stage, with a fresh status read of every
 * media URL: the last step before the platform fetches the file. Fails on a render still under
 * staff-video/unapproved/ and on any URL that does not answer 2xx (401, 403, 404, 5xx).
 * PLAT-831: media.public-fetch too: the anonymous read must be 200/206 with an image/* or video/*
 * Content-Type (a JSON error body fails). Run it right before a Buffer handoff and before a send. A URL the
 * probe could not reach at all (network error) is not counted, so a blip never holds a post; the
 * platform's own download then decides.
 */
declare function socialMediaPublishCheck(post: {
    videoUrl?: string | null;
    imageUrls?: readonly string[] | null;
}, probes?: Pick<SocialFactProbes, 'fetchImpl'>): Promise<{
    ok: true;
} | {
    ok: false;
    reason: string;
    url: string;
    status: number | null;
    checkId?: string;
}>;
/**
 * PLAT-643: socialMediaPublishCheck as a scheduler hold (SocialRunOptions.mediaCheck). Holds on a
 * render still under staff-video/unapproved/ and on 401, 403 or 404; a 5xx or a network error does
 * not hold (the send runs and the retry policy handles a passing outage).
 */
declare function socialMediaPublishHoldReason(post: {
    videoUrl?: string | null;
    imageUrls?: readonly string[] | null;
}, probes?: Pick<SocialFactProbes, 'fetchImpl'>): Promise<string | null>;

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
    onPublishHeld?: (info: {
        workspaceId: string;
        id: string;
        reason: string;
        channel?: string;
        hold: SocialPrePublishHold;
    }) => void | Promise<void>;
    /**
     * PLAT-618 preflight gate. Approve refuses a post without a passing preflight record for its
     * current content (ai_meta.preflight) unless an owner override exists; a missing or stale record
     * is checked at Approve (no retries) and stored. Default on. `false` only in tests of other parts.
     */
    preflight?: false | {
        /** Per-brand rules (allowed channels, marketing ban, UTM, caption, framed stills...). */
        brand?: SocialPreflightBrand | ((workspaceId: string) => SocialPreflightBrand);
        /** Brand slug and label for the board card, e.g. { brand: 'auraflux', brandLabel: 'AuraFlux' }. */
        notify?: (workspaceId: string, postId: string) => Omit<SocialPreflightNotify, 'sink'>;
        /** Board card filer. Default @hskrg/board-notify createPreflightCardFiler (HSKRG_AGENT_API_KEY); null = off. */
        cardSink?: PreflightCardSink | null;
    };
};
declare function assertSocialDesk(schemaSql: string, tables: DeskTables, columns: DeskColumns): void;
declare function createSocialStore(opts: SocialStoreOptions): {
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
    };
    /** PLAT-618: run preflight (with retries unless retry: false) and store ai_meta.preflight. */
    runSocialPreflight: (workspaceId: string, id: string, o?: {
        stage?: SocialPreflightStage;
        hooks?: SocialGeneratorHooks;
        retry?: boolean;
    }) => Promise<{
        record: PreflightRecord;
        changed: boolean;
    } | null>;
    /** PLAT-618: the post's stored record and whether it may be approved / published now. */
    socialPreflightStatus(workspaceId: string, id: string): Promise<{
        record: PreflightRecord | null;
        gate: PreflightGate;
    } | null>;
    /**
     * PLAT-618: an owner passes a needs-review post with a written reason. The caller must have
     * checked the owner role. Audited on the record (who, when, why) and in ai_meta.publishLog,
     * and commented on the item's board card.
     */
    overrideSocialPreflight(workspaceId: string, id: string, input: {
        by: string;
        reason: string;
    }): Promise<PreflightRecord>;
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
    approveSocialPost(workspaceId: string, id: string, email: string): Promise<boolean>;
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
};
/**
 * POST actions on a log entry.
 * - resolve: a note is required; appends a resolve event.
 * - retry: the brand's retry (Publish now / Republish now for social, re-run for other desks).
 * - rollback: manual "Roll back and republish" for a post Staff marked published that is not
 *   live. Same plan as the worker (same New York day: now; else next open slot), no cap.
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
}): Promise<AdminDeskActionResult>;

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
 * - overridePreflight: an owner passes a needs-review post with a written reason (audited).
 * The brand decides who is an owner; this refuses everyone else.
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
    overrideSocialPreflight(workspaceId: string, id: string, input: {
        by: string;
        reason: string;
    }): Promise<PreflightRecord>;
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

export { type AdminDeskActionResult, type AdminDeskQuery, DESK_FIELDS, type DeskColumns, type DeskLogStore, type DeskLogStoreOptions, type DeskPresentColumns, type DeskTable, type DeskTables, type SocialBufferChange, type SocialBufferRow, type SocialFactProbes, type SocialPreflightActionResult, type SocialQuery, type SocialStoreOptions, adminDeskAction, adminDeskPayload, adminDeskQueryFromUrl, assertBusinessRocketDesk, assertDeskColumns, assertSocialDesk, businessRocketAccountsSql, businessRocketDeletePostSql, businessRocketLibrarySql, businessRocketPostsSql, businessRocketQueueSql, columnIsReal, columnsInCreateTable, createDeskLogStore, createDeskVerifierStore, createSocialStore, deskColumnsWithNulls, deskPostToVerifiable, deskSelectList, deskSnapshotSql, gatherInstagramFraming, gatherSocialPreflightFacts, gatherVideoTiming, instagramFramingProblem, sameNameDeskColumns, socialClaimLockKey, socialMediaPublishCheck, socialMediaPublishHoldReason, socialPreflightAction, socialPreflightNotify };
