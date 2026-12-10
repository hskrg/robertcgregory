import { o as SocialPreflightPost, u as SocialPreflightBrand, n as PreflightRecord } from './checks-CPIFZCvm.cjs';

/** Results that must be passed on the current version before anything is sent (PLAT-924 added the Gemini final QA). */
declare const SOCIAL_PUBLISH_REQUIRED_RESULTS: readonly string[];
/** Most history entries kept per post (oldest dropped first). */
declare const SOCIAL_PUBLISH_HISTORY_MAX = 100;
/**
 * 'overridden' (PLAT-927 D2, legacy): an owner passed it from review. PLAT-876 S3 QA (Rob 12/7: no
 * overrides): never a pass for any send; read only so old records block.
 */
type SocialPublishResultStatus = 'passed' | 'failed' | 'error' | 'overridden';
type SocialGateResultRecord = {
    status: SocialPublishResultStatus;
    versionHash: string;
    at: string;
    by?: string;
    /** Failing check id(s) or the reason, short. */
    detail?: string;
    /** PLAT-927 D3: SHA-256 of each media file's bytes this result judged (url -> hash). */
    contentHashes?: Record<string, string>;
};
type SocialPublishApproval = {
    by: string;
    at: string;
    versionHash: string;
    contentHashes?: Record<string, string>;
};
type SocialPublishHistoryEvent = 'approved' | 'result' | 'changed' | 'approval_cleared' | 'blocked' | 'sent';
type SocialPublishHistoryEntry = {
    at: string;
    event: SocialPublishHistoryEvent;
    versionHash: string;
    by?: string;
    /** For event 'result': which result (preflight, gemini-qa). */
    result?: string;
    status?: SocialPublishResultStatus;
    /** For event 'blocked': the failing check id. */
    check?: string;
    detail?: string;
};
/** What the gate needs to know about a post. Same shape preflight uses. */
type SocialGateSubject = Pick<SocialPreflightPost, 'channel' | 'caption' | 'imageUrls'> & Partial<Pick<SocialPreflightPost, 'id' | 'workspaceId' | 'format' | 'title' | 'linkUrl' | 'videoUrl'>> & {
    aiMeta?: Record<string, unknown> | null;
};
/** The exact Buffer payload text and media, when the caller is about to hand it to Buffer. */
type SocialGateSend = {
    text: string;
    mediaUrl: string;
};
/** Proof the gate passed for one version. bufferCreatePost recomputes sendHash and refuses on mismatch. */
type SocialPublishPass = {
    ok: true;
    /** PLAT-927 D3: the media bytes were fetched at send time and matched the approved content hashes. */
    contentVerified: boolean;
    versionHash: string;
    channel: string;
    /** Set when `send` was given: the hash of exactly what Buffer will get. */
    sendHash?: string;
    at: string;
};
type SocialPublishBlock = {
    ok: false;
    check: string;
    reason: string;
    versionHash: string;
};
type SocialPublishGateResult = SocialPublishPass | SocialPublishBlock;
/** The media URL as the gate compares it: trimmed, and the approved-render move treated as the same file. */
declare function normalizeGateMediaUrl(url: string | null | undefined): string;
/**
 * The version hash of a post. Deterministic: same channel, copy and media -> same hash. `mediaBytes`
 * (url -> bytes) wins over a stored content hash, which wins over the normalized URL.
 */
declare function socialVersionHash(post: SocialGateSubject, opts?: {
    mediaBytes?: Record<string, Uint8Array>;
}): string;
/**
 * PLAT-772 (g1): true when every media file of the post has a stored content hash, so its version hash
 * is bound to the bytes (not only the URLs). False for a post with no media.
 */
declare function socialVersionContentBound(post: SocialGateSubject): boolean;
/** The hash of exactly what Buffer receives (text + media URL + channel kind). */
declare function socialSendHash(channel: string, send: SocialGateSend): string;
declare function readPublishApproval(aiMeta: Record<string, unknown> | null | undefined): SocialPublishApproval | null;
declare function readPublishResults(aiMeta: Record<string, unknown> | null | undefined): Record<string, SocialGateResultRecord>;
declare function readPublishHistory(aiMeta: Record<string, unknown> | null | undefined): SocialPublishHistoryEntry[];
/** ai_meta with a history entry appended (no other change). */
declare function appendPublishHistory(aiMeta: Record<string, unknown> | null | undefined, entry: Omit<SocialPublishHistoryEntry, 'at'> & {
    at?: string;
}): Record<string, unknown>;
/** ai_meta with one result stored for a version (and the history line). */
declare function recordPublishResult(aiMeta: Record<string, unknown> | null | undefined, name: string, result: Omit<SocialGateResultRecord, 'at'> & {
    at?: string;
}): Record<string, unknown>;
/** ai_meta with the approval for this version (and the history line). */
declare function recordPublishApproval(aiMeta: Record<string, unknown> | null | undefined, approval: {
    by: string;
    versionHash: string;
    at?: string;
}): Record<string, unknown>;
/** ai_meta with the approval removed (the post changed, failed media, or was held), and the history line. */
declare function clearPublishApproval(aiMeta: Record<string, unknown> | null | undefined, why: {
    reason: string;
    versionHash: string;
    by?: string;
    at?: string;
}): Record<string, unknown>;
/**
 * After a stored post changed: when its version hash moved off the approved one, clear the approval
 * and log the change. Returns the ai_meta to save (unchanged object when nothing moved).
 */
declare function noteSocialVersionChange(before: SocialGateSubject, after: SocialGateSubject, why: {
    reason: string;
    by?: string;
    at?: string;
}): Record<string, unknown>;
/**
 * PLAT-927 D1: '' when the record lists a measured pass for every REQUIRED registry check of the
 * post's target (brand / channel / format), else why not. Records from before PLAT-927 never pass.
 */
declare function socialRequiredChecksProblem(record: PreflightRecord, post: SocialPreflightPost, brand?: SocialPreflightBrand): string;
type SocialPublishGateInput = {
    post: SocialGateSubject;
    /** About to call Buffer: the exact payload. Media becomes mandatory and the pass carries sendHash. */
    send?: SocialGateSend;
    /** Defaults to SOCIAL_PUBLISH_REQUIRED_RESULTS. Extra names may be added; none can be removed. */
    required?: readonly string[];
    mediaBytes?: Record<string, Uint8Array>;
    now?: () => Date;
    /** The brand rules (for the post's preflight kind). */
    brand?: SocialPreflightBrand;
};
/**
 * The hard gate. Never throws: an error inside it is a block (check 'gate.error').
 * Failing check ids: media.missing, media.rendering, media.failed, approval.missing, approval.stale,
 * result.<name>.missing, result.<name>.stale, result.<name>.failed, preflight.record, gate.error.
 */
declare function socialPublishGate(input: SocialPublishGateInput): SocialPublishGateResult;
/** True only for a pass from socialPublishGate whose sendHash matches this exact Buffer payload. */
declare function publishPassCovers(pass: SocialPublishPass | null | undefined, send: SocialGateSend): boolean;
/** One line for Staff alerts and the board card: "Blocked before send (approval.stale): ..." */
declare function publishBlockText(b: SocialPublishBlock): string;
type SocialMediaFetch = (url: string, init?: Record<string, unknown>) => Promise<{
    ok: boolean;
    status?: number;
    arrayBuffer(): Promise<ArrayBuffer>;
}>;
/** Fetch each media file and SHA-256 its bytes. Any file that cannot be fetched is reported (never skipped). */
declare function fetchMediaContent(urls: readonly string[], fetchImpl?: SocialMediaFetch, opts?: {
    timeoutMs?: number;
    maxBytes?: number;
}): Promise<{
    ok: true;
    hashes: Record<string, string>;
    bytes: Record<string, Uint8Array>;
} | {
    ok: false;
    url: string;
    reason: string;
}>;
/**
 * The send-time gate (PLAT-927 D3): fetch every media file, SHA-256 it, compare with the content
 * hashes stored at approve / preflight / QA, then run socialPublishGate on those bytes. Changed bytes
 * behind the same URL, or a file that cannot be fetched, is a block. This is what every send path
 * calls; the primitives (bufferCreatePost, broadcastGoogleBusinessPost) only accept its pass.
 */
declare function socialPublishGateVerified(input: SocialPublishGateInput & {
    mediaFetch?: SocialMediaFetch;
}): Promise<SocialPublishGateResult>;
/** ai_meta with the media content hashes (from fetchMediaContent) merged in. */
declare function withMediaContentHashes(aiMeta: Record<string, unknown> | null | undefined, hashes: Record<string, string>): Record<string, unknown>;

export { socialPublishGateVerified as A, socialRequiredChecksProblem as B, socialSendHash as C, socialVersionContentBound as D, socialVersionHash as E, withMediaContentHashes as F, type SocialPublishPass as S, type SocialGateSubject as a, type SocialPublishBlock as b, type SocialMediaFetch as c, SOCIAL_PUBLISH_HISTORY_MAX as d, SOCIAL_PUBLISH_REQUIRED_RESULTS as e, type SocialGateResultRecord as f, type SocialGateSend as g, type SocialPublishApproval as h, type SocialPublishGateInput as i, type SocialPublishGateResult as j, type SocialPublishHistoryEntry as k, type SocialPublishHistoryEvent as l, type SocialPublishResultStatus as m, appendPublishHistory as n, clearPublishApproval as o, fetchMediaContent as p, normalizeGateMediaUrl as q, noteSocialVersionChange as r, publishBlockText as s, publishPassCovers as t, readPublishApproval as u, readPublishHistory as v, readPublishResults as w, recordPublishApproval as x, recordPublishResult as y, socialPublishGate as z };
