/**
 * Per-brand geo hashtag lock. Kept free of OpenAI so server schedule paths can import it.
 */
/** National SaaS brands never get city/state/region tags unless local=true + serviceArea. */
type GeoHashtagMode = 'none' | 'calgary' | 'open';
type GeoHashtagPolicy = {
    mode: GeoHashtagMode;
    /** Allowed location stems when mode is calgary (matched case-insensitively inside the tag). */
    allowedStems: string[];
};
type ApplyGeoHashtagOpts = {
    brandName: string;
    network?: string | null;
    /** Explicitly local post (national brands only). Requires a real serviceArea. */
    local?: boolean;
    /** Real service-area place name when local=true (e.g. "Calgary"). */
    serviceArea?: string | null;
};
declare function geoHashtagPolicyForBrand(brandName: string): GeoHashtagPolicy;
/** True when the tag names a city, state, region, or glued region suffix. */
declare function isLocationHashtag(tag: string): boolean;
/**
 * Per-brand geo hashtag lock (schedule + write). GBP callers should pass a google network
 * (strips all) or rely on lockedHashtagsForBrand ([]).
 */
declare function applyGeoHashtagPolicy(tags: string[], opts: ApplyGeoHashtagOpts): string[];
/** Rewrite a caption/body so trailing (or inline) hashtags match the geo policy. */
declare function applyGeoHashtagsToCaption(text: string, opts: ApplyGeoHashtagOpts & {
    hashtags?: string[];
}): {
    text: string;
    hashtags: string[];
};
/** True for GBP channel names ("google_business", "Google Business Profile"). */
declare function isGbpChannel(channel?: string | null): boolean;
/**
 * Hard strip of #hashtags from GBP text. Leaves URL fragments (https://x/#top) and bare
 * numbers ("#1 choice") alone. Non-GBP channels are returned unchanged.
 */
declare function stripGbpHashtags(text: string, channel?: string | null): string;
/**
 * PLAT-543 preflight: every #word still in GBP text, outside URLs. Broader than the strip (it also
 * finds a tag glued to a word, "abc#Tag"), so text that still carries one is blocked, not sent.
 */
declare function gbpHashtagsLeft(text: string): string[];
/** The GBP text that will be sent: stripped, or null with the tags that would still go out. */
declare function gbpSendText(text: string): {
    ok: true;
    text: string;
} | {
    ok: false;
    text: string;
    tags: string[];
};
/** Plain refusal for a GBP send that still has hashtags. */
declare function gbpHashtagMessage(tags: readonly string[]): string;
/** Map Staff workspace / grok brand ids to a name the geo policy recognizes. */
declare function brandNameForGeoPolicy(workspaceOrBrand: string): string;

export { type ApplyGeoHashtagOpts as A, type GeoHashtagMode as G, type GeoHashtagPolicy as a, applyGeoHashtagPolicy as b, applyGeoHashtagsToCaption as c, brandNameForGeoPolicy as d, gbpHashtagMessage as e, gbpHashtagsLeft as f, geoHashtagPolicyForBrand as g, gbpSendText as h, isLocationHashtag as i, isGbpChannel as j, stripGbpHashtags as s };
