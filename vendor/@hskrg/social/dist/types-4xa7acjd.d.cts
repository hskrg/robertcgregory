declare const SOCIAL_CONTRACT_VERSION = "social.v1";
declare const SOCIAL_CHANNELS: readonly ["facebook", "instagram", "youtube", "tiktok", "google_business", "linkedin"];
type SocialChannel = (typeof SOCIAL_CHANNELS)[number];
declare const SOCIAL_FORMATS: readonly ["feed", "carousel", "story", "reel", "video", "short"];
type SocialFormat = (typeof SOCIAL_FORMATS)[number];
type SocialVisibility = 'public' | 'private';
type SocialPost = {
    channel: SocialChannel;
    format: SocialFormat;
    caption: string;
    /** Viewer-facing YouTube title. Empty blocks publish. */
    title?: string;
    /** Calendar topic. A YouTube title that copies this is rejected. */
    topic?: string;
    /** Brief or pain-point text. A YouTube title that copies this is rejected. */
    brief?: string;
    /** Other queued YouTube titles in this workspace. A repeat is rejected. */
    queuedTitles?: readonly string[];
    /** YouTube tags. Hashtags in the caption are used when this is empty. */
    tags?: string[];
    /** YouTube category id. Science & Technology (28) when omitted. */
    categoryId?: string;
    /** Custom YouTube thumbnail. Separate from image posts so a video is not rejected as an image. */
    thumbnailUrl?: string;
    linkUrl?: string;
    imageUrls: string[];
    videoUrl?: string;
    /** Defaults to public. Private is only accepted where the channel supports it. */
    visibility?: SocialVisibility;
    /**
     * AI disclosure. true = media is AI-generated or synthetic (generated imagery, TTS narration).
     * Adapters that support a disclosure field send it; undefined sends nothing.
     */
    syntheticMedia?: boolean;
    /** PLAT-545: frame jitter measured on this exact video (ai_meta.videoShake). Shaky blocks Approve and send. */
    videoShake?: {
        score: number;
        shaky: boolean;
    };
    /**
     * PLAT-548: a text+image post's first image carries our on-screen caption. false = known
     * missing (blocks Approve and send); undefined = not checked.
     */
    imageOverlay?: boolean;
    /** PLAT-556: why the still's framing is off (a cover-cropped screenshot). Blocks Approve and send. */
    stillProblem?: string;
};
type MetaCredentials = {
    provider: 'meta';
    pageId: string;
    pageAccessToken: string;
    igUserId?: string;
};
type YouTubeCredentials = {
    provider: 'youtube';
    accessToken: string;
    channelId?: string;
};
type TikTokCredentials = {
    provider: 'tiktok';
    accessToken: string;
};
type GoogleBusinessCredentials = {
    provider: 'google_business';
    accessToken: string;
    accountId: string;
    locationId: string;
};
type LinkedInCredentials = {
    provider: 'linkedin';
    accessToken: string;
    organizationUrn: string;
};
type SocialCredentials = MetaCredentials | YouTubeCredentials | TikTokCredentials | GoogleBusinessCredentials | LinkedInCredentials;
type SocialProvider = SocialCredentials['provider'];
type SocialPublishResult = {
    externalId: string;
    url?: string;
    visibility: SocialVisibility;
    /**
     * PLAT-609: the post went out, but something optional did not (for example the YouTube custom
     * thumbnail could not be brought under 2 MB). Plain words; never a failed post.
     */
    warnings?: string[];
    /** PLAT-609: what the adapter changed on the way out (for example a recompressed thumbnail). */
    notes?: string[];
};
type SocialErrorCode = 'auth' | 'config' | 'validation' | 'rate_limit' | 'transient' | 'platform';
type SocialFetch = (input: string | URL, init?: RequestInit) => Promise<Response>;
type SocialContext = {
    fetch?: SocialFetch;
    sleep?: (ms: number) => Promise<void>;
};
type ResolvedSocialContext = Required<SocialContext>;
interface SocialAdapter {
    readonly channel: SocialChannel;
    publish(post: SocialPost, creds: SocialCredentials, ctx: ResolvedSocialContext): Promise<SocialPublishResult>;
    remove?(externalId: string, creds: SocialCredentials, ctx: ResolvedSocialContext): Promise<void>;
}

export { type GoogleBusinessCredentials as G, type LinkedInCredentials as L, type MetaCredentials as M, type ResolvedSocialContext as R, type SocialFetch as S, type TikTokCredentials as T, type YouTubeCredentials as Y, type SocialErrorCode as a, type SocialProvider as b, type SocialCredentials as c, type SocialContext as d, type SocialChannel as e, type SocialFormat as f, type SocialAdapter as g, type SocialPost as h, SOCIAL_CHANNELS as i, SOCIAL_CONTRACT_VERSION as j, SOCIAL_FORMATS as k, type SocialPublishResult as l, type SocialVisibility as m };
