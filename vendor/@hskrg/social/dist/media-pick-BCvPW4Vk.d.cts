/** creator_peaks: AuraFlux creator Peaks clips (PLAT-424), one account per clip. */
type MediaSource = 'gallery' | 'flippa' | 'video' | 'stock' | 'ai' | 'creator_peaks';
/** Sources whose assets belong to the first account that used them (PLAT-424). */
declare const EXCLUSIVE_ACCOUNT_SOURCES: readonly MediaSource[];
type LedgerEntry = {
    assetKey: string;
    brand: string;
    network: string;
    account: string;
    usedAt: number;
    kind: 'image' | 'video';
    aiSubject?: string;
    source?: MediaSource;
};
declare const IMAGE_WINDOW_DAYS = 28;
declare const VIDEO_WINDOW_DAYS = 60;
declare const AI_SUBJECT_WINDOW_DAYS = 14;
/**
 * Is the asset usable for this brand/account now? Cross-brand reuse is never allowed.
 * Exclusive-account assets (exclusiveAccount, or any ledger use from an EXCLUSIVE_ACCOUNT_SOURCES
 * source such as creator_peaks) are never offered to a second account of the same brand, and come
 * back on their own account after the video window (60 days).
 */
declare function assetAllowed(ledger: LedgerEntry[], q: {
    assetKey: string;
    brand: string;
    account: string;
    kind: 'image' | 'video';
    now?: number;
    exclusiveAccount?: boolean;
}): boolean;
declare function aiSubjectAllowed(ledger: LedgerEntry[], subject: string, account: string, now?: number): boolean;
/** Keys used by other brands, for nextFeatureProofImage blockedKeys. */
declare function blockedKeysForBrand(ledger: LedgerEntry[], brand: string): string[];
type SourceWeights = Partial<Record<MediaSource, number>>;
/**
 * Weights that keep each target source at its share of picks whatever other sources an app has
 * (PLAT-424: creator_peaks at 0.3). pickSource drops missing sources and redistributes their
 * weight, which would inflate a fixed weight; this scales the target weights to the sources that
 * are actually available. Shares are 0..1; their sum is capped below 1. AI always counts as
 * available, as in pickSource.
 */
declare function weightsForShare(weights: SourceWeights, available: Iterable<MediaSource>, targetShare: Partial<Record<MediaSource, number>>): SourceWeights;
/** LinkedIn: 85% real (gallery/flippa/video), 15% AI. */
declare const LINKEDIN_WEIGHTS: SourceWeights;
declare const FEED_WEIGHTS: SourceWeights;
/**
 * Weighted pick among sources. Empty/exhausted buckets (not in `available`) are dropped and their
 * weight redistributes proportionally. AI is always the final fallback. `rand` in [0,1).
 */
declare function pickSource(network: string, available: Iterable<MediaSource>, rand?: number, weights?: SourceWeights, targetShare?: Partial<Record<MediaSource, number>>): MediaSource;

/** sha256 of the asset bytes, the ledger key for images, videos and AI images. */
declare function hashAssetKey(bytes: Uint8Array): string;
/** What a post records in ai_meta.mediaUse; the stored ledger is rebuilt from these. */
type MediaUse = {
    brand: string;
    kind: 'image' | 'video';
    /** Byte hash and siteImageKey URL for the same asset. */
    assetKeys: string[];
    source?: MediaSource;
    aiSubject?: string;
};
declare function ledgerEntriesFromUse(use: MediaUse, network: string, account: string, usedAt: number): LedgerEntry[];
/** Every ledger key this brand/account cannot use now: other brands' keys plus its own inside the window. */
declare function unavailableKeys(ledger: LedgerEntry[], brand: string, account: string, now?: number): string[];
type MediaAsset = {
    key: string;
    url?: string;
    bytes?: Uint8Array;
    kind: 'image' | 'video';
    aiSubject?: string;
};
type MediaProvider = (blockedKeys: string[]) => Promise<MediaAsset | null>;
/**
 * Pick the media for one post. A source whose provider returns nothing (or only a deduped asset)
 * is dropped and its weight redistributes; AI is always the last resort.
 */
declare function pickMedia(input: {
    brand: string;
    workspaceId: string;
    network: string;
    topic: string;
    kind: 'image' | 'video';
    ledger: LedgerEntry[];
    account?: string;
    providers: Partial<Record<MediaSource, MediaProvider>>;
    weights?: SourceWeights;
    /** PLAT-424: keep these sources at a share of picks (weightsForShare), e.g. { creator_peaks: 0.3 }. */
    targetShare?: Partial<Record<MediaSource, number>>;
    /** Sources whose assets stay on one account (default EXCLUSIVE_ACCOUNT_SOURCES: creator_peaks). */
    exclusiveSources?: readonly MediaSource[];
    rand?: () => number;
    now?: number;
}): Promise<{
    source: MediaSource;
    asset: MediaAsset | null;
}>;

export { AI_SUBJECT_WINDOW_DAYS as A, EXCLUSIVE_ACCOUNT_SOURCES as E, FEED_WEIGHTS as F, IMAGE_WINDOW_DAYS as I, type LedgerEntry as L, type MediaUse as M, type SourceWeights as S, VIDEO_WINDOW_DAYS as V, LINKEDIN_WEIGHTS as a, type MediaAsset as b, type MediaProvider as c, type MediaSource as d, aiSubjectAllowed as e, assetAllowed as f, blockedKeysForBrand as g, hashAssetKey as h, pickSource as i, ledgerEntriesFromUse as l, pickMedia as p, unavailableKeys as u, weightsForShare as w };
