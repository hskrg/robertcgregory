import { b as SocialPreflightPost, aP as PreflightBlocker, bt as PreflightUnsupported, bI as SocialPreflightFacts, bJ as SocialPreflightInput, aX as PreflightDirective, bK as SocialPreflightSibling } from './image-pool-C_j9vs43.cjs';
import { S as SocialVideoMotion } from './compositor-DAUvi7xl.cjs';

declare const YOUTUBE_THUMBNAIL_MAX_BYTES: number;
/** The slice of sharp this needs (`(await import('sharp')).default`). */
type ThumbnailSharpLike = (input: Buffer, options?: {
    failOn?: string;
}) => {
    rotate(): {
        resize(o: {
            width: number;
            height: number;
            fit: 'inside' | 'cover';
            withoutEnlargement: boolean;
            position?: string;
        }): {
            jpeg(o: {
                quality: number;
                mozjpeg?: boolean;
            }): {
                toBuffer(): Promise<Buffer>;
            };
        };
    };
};
type FittedThumbnail = {
    bytes: Uint8Array;
    contentType: 'image/jpeg' | 'image/png';
    /** Empty when the file was already under the limit. */
    note: string;
};
/** Content type from the bytes, then the URL. */
declare function thumbnailContentType(bytes: Uint8Array, url?: string): 'image/jpeg' | 'image/png';
/**
 * Bytes YouTube will take as a thumbnail (2 MB or less). Throws a plain message when the image
 * cannot be brought under the limit (no image encoder, or still too big at 1280x720 quality 48).
 */
declare function fitYouTubeThumbnail(input: ArrayBuffer | Uint8Array, opts?: {
    url?: string;
    maxBytes?: number;
    sharp?: ThumbnailSharpLike | null;
}): Promise<FittedThumbnail>;
/**
 * PLAT-618: the preflight seed check's 3-step remediation ladder for media.youtube-thumbnail-size.
 * Each step is a different change, tried on retries 1, 2 and 3; the check then re-measures the bytes.
 *  1. recompress: re-encode as JPEG at the same size (quality 85, then 78).
 *  2. resize: 16:9 at 1280x720 (YouTube's recommended size, never wider-than-source), quality 82, then 75.
 *  3. aggressive: 1280x720 at quality 65 down to 35; only if that is still over, 960x540 (below the
 *     1280 minimum we aim for, so the note says so).
 */
type YouTubeThumbnailStep = 1 | 2 | 3;
declare const YOUTUBE_THUMBNAIL_MIN_WIDTH = 1280;
type RemediatedThumbnail = {
    bytes: Uint8Array;
    contentType: 'image/jpeg';
    /** True when the result is at or under the limit. */
    fits: boolean;
    width: number | null;
    height: number | null;
    /** Plain words for the attempt log. */
    note: string;
};
/**
 * Apply one ladder step to the thumbnail bytes. Returns the first encode that fits, or the smallest
 * one (fits: false). Throws only when no image encoder (sharp) is available.
 */
declare function remediateYouTubeThumbnail(input: ArrayBuffer | Uint8Array, step: YouTubeThumbnailStep, opts?: {
    maxBytes?: number;
    sharp?: ThumbnailSharpLike | null;
}): Promise<RemediatedThumbnail>;
type UploadReadyThumbnail = {
    /** The bytes to send to thumbnails.set, or null: publish the video without a custom thumbnail. */
    thumb: FittedThumbnail | null;
    /** Plain words for the publish result when the thumbnail was skipped (a warning, never an error). */
    warning?: string;
};
/**
 * PLAT-609 (reopen): the publish-time thumbnail fix, for every brand, with no desk hook. Under the
 * limit the bytes go out untouched. Over it, the PLAT-618 ladder runs in memory (step 1 recompress,
 * step 2 resize to 1280x720, step 3 aggressive) and the first result under the limit is sent. When
 * nothing gets under (or no encoder is available), the result says so and the caller publishes the
 * video without the custom thumbnail. Never throws.
 */
declare function youtubeThumbnailForUpload(input: ArrayBuffer | Uint8Array, opts?: {
    url?: string;
    maxBytes?: number;
    sharp?: ThumbnailSharpLike | null;
}): Promise<UploadReadyThumbnail>;

/**
 * PLAT-618: turn preflight directives into changes on a social post.
 *
 * Text, link and schedule directives are applied here (deterministic, no paid call): word-boundary
 * title truncate, hashtag strip and caption trim, dropping sentences with banned names, UTM tags,
 * next free day. Media and rewrite directives go to the desk's generator hooks (the same calls
 * Make video, Refit, Gallery, Add caption and Write already make). A directive with no hook comes
 * back as unsupported with the reason, so the review record can say "missing generator option".
 */

type Patch = Partial<SocialPreflightPost>;
/** What a desk can do on request. Each returns the changed fields (or the whole post). */
type SocialGeneratorHooks = {
    /** Regenerate copy. field 'title' with titleMax / titleTemplate, or rewrite: 'channel-rules' | 'avoid-banned-terms'. */
    rewriteText?(post: SocialPreflightPost, opts: {
        field?: 'title' | 'caption';
        titleMax?: number;
        titleTemplate?: string;
        rewrite?: string;
        avoidTerms?: string[];
    }): Promise<Patch>;
    /**
     * Make the video again (renderSocialVideo `motion`, a scene-order seed, or a fresh script).
     * PLAT-860: `script` asks for a Short script rewrite (mode and word band, SHORT_SCRIPT_RETRY_STEPS),
     * `voiceSpeed: 'natural'` for TTS at speed 1.0, `scenes` for fewer or more scenes, `retime` to
     * re-time the same voice without a new voice call (PLAT-860c). A desk that
     * ignores them still writes a fresh script, which the writer keeps at 70 to 110 words.
     */
    renderVideo?(post: SocialPreflightPost, opts: {
        motion?: SocialVideoMotion;
        seed?: string;
        freshScript?: boolean;
        script?: {
            mode: 'lengthen' | 'more-scenes' | 'fresh-angle' | 'pauses';
            minWords: number;
            maxWords: number;
        };
        voiceSpeed?: 'natural';
        scenes?: 'fewer' | 'more';
        /**
         * PLAT-860c: re-time the EXISTING voice (same voiceover text, so no new voice characters):
         * 'pauses' = wider pauses, 'slower' = wider pauses and playback up to 3% slower. Pass it to
         * renderSocialVideo as `voiceRetime`. Never set together with `freshScript`.
         */
        retime?: 'pauses' | 'slower';
    }): Promise<Patch>;
    /** Move media to the approved public path ('approved') or upload it again ('reupload'). */
    promoteMedia?(post: SocialPreflightPost, mode: 'approved' | 'reupload'): Promise<Patch>;
    /** Copy the video to a key of its own for this post. */
    copyVideo?(post: SocialPreflightPost): Promise<Patch>;
    /** Add caption band to the first image (refit first when asked). */
    addCaption?(post: SocialPreflightPost, opts: {
        refit?: boolean;
    }): Promise<Patch>;
    /** Refit the first image: 'framed' (whole still on the brand background) or 'canvas' (exact channel size). */
    refitImage?(post: SocialPreflightPost, mode: 'framed' | 'canvas'): Promise<Patch>;
    pickGalleryImage?(post: SocialPreflightPost, opts: {
        exactSize?: boolean;
        avoid?: string;
    }): Promise<Patch>;
    /** New image (AI or composed). Off on desks that do not generate images. */
    generateImage?(post: SocialPreflightPost, opts: {
        exactSize?: boolean;
        addCaption?: boolean;
    }): Promise<Patch>;
    /** Desk-owned thumbnail fix (takes the ladder step). When given, the package ladder below is not used. */
    fixThumbnail?(post: SocialPreflightPost, opts: {
        step?: number;
        quality?: number;
        resize?: string;
        source?: string;
        aggressive?: boolean;
    }): Promise<Patch>;
    /**
     * PLAT-618 thumbnail ladder: the package re-encodes the thumbnail (sharp) for the step, and the desk
     * stores the new bytes and returns the patch (usually aiMeta with the new thumbnailUrl).
     */
    storeThumbnail?(post: SocialPreflightPost, file: {
        bytes: Uint8Array;
        contentType: 'image/jpeg';
        note: string;
    }): Promise<Patch>;
    /** Read the current thumbnail. Default: fetch(url). */
    loadThumbnail?(post: SocialPreflightPost, url: string): Promise<Uint8Array>;
    /** The image encoder for the thumbnail ladder. Default: import('sharp'); null = none. */
    thumbnailEncoder?: ThumbnailSharpLike | null;
    /** Move the post to another channel, or hold it by hand. */
    retarget?(post: SocialPreflightPost, mode: string): Promise<Patch>;
    /**
     * Switch the post to the channel's default format. PLAT-650: return { unsupported } when the
     * attached media does not fit the target format (the post then goes to review, unchanged).
     */
    conformFormat?(post: SocialPreflightPost): Promise<Patch | {
        unsupported: string;
        blocker?: PreflightBlocker;
    }>;
    /**
     * PLAT-638: find the platform post id / live link of a post that was sent ('platform' reads the
     * publish or Buffer post back, 'channel-search' looks for it on the channel). Never sends again.
     * Return aiMeta.publishProof ({ ok, externalId, url }) in the patch when found.
     */
    readBackPublish?(post: SocialPreflightPost, mode: 'platform' | 'channel-search'): Promise<Patch>;
};
type SocialApplyResult = {
    post: SocialPreflightPost;
    unsupported: PreflightUnsupported[];
    applied: string[];
    /** Facts the applier measured itself (the new thumbnail's byte size), merged over re-gathered facts. */
    facts?: Partial<SocialPreflightFacts>;
};
/** Cut at the last word boundary at or under `max`, without trailing punctuation. */
declare function truncateAtWord(text: string, max: number): string;
/**
 * PLAT-654: a title of `max` or fewer characters from the caption's first sentence (cut at a word
 * boundary when the sentence is longer), with no closing . ! or ? (YouTube titles do not end in one).
 * Reads the caption only; it never changes it. '' when the caption has no words.
 */
declare function youtubeTitleFromCaption(caption: string, max?: number): string;
/**
 * PLAT-654 (the preflight rule's new check): a code fix may shorten a post's body only as far as its
 * channel limit requires, and may drop hashtags only where the channel forbids them (Google Business).
 * Returns why the fix is refused, or null when it keeps the body. Sentence drops that a brand rule
 * asked for (banned names, another brand's terms, RCG voice) are passed as `allowSentenceDrops`.
 */
declare function socialCodeFixBodyProblem(channel: string, before: string, after: string, opts?: {
    allowSentenceDrops?: boolean;
}): string | null;
/** Remove #hashtags outside URLs. */
declare function stripHashtags(text: string): string;
/** Drop every sentence (or line) that names a banned Pavilion term. */
declare function dropBannedSentences(text: string): string;
/**
 * The first day from `startDays` on (same time of day) with no occupying post on this channel.
 * PLAT-650: the taken days come from the shared slot rule (socialChannelDaysTaken, PLAT-642), and a
 * day at or before `notBefore` (the desk passes now) is never offered.
 */
declare function nextFreeDay(post: SocialPreflightPost, siblings: readonly SocialPreflightSibling[], startDays: number, timeZone?: string, notBefore?: number): string | null;
/**
 * PLAT-650: why this directive cannot run on this desk (it needs a generator hook the desk did not
 * pass), or null when it can: the code-only directives (title truncate, hashtag strip, caption trim,
 * sentence drops, link tags, re-slot, format conversion) always can. Steps whose directives all
 * need a missing hook are skipped by the retry engine instead of spending a retry.
 */
/** Spoken words of the post's voiceover (the render stamp, else the stored script). 0 = unknown. */
declare function postScriptWords(post: SocialPreflightPost): number;
/**
 * PLAT-860c: a rewrite step marked `revoice: 'script-out-of-band'` runs only when the script is
 * outside 70 to 110 words. Inside the band the words are not the problem, so a rewrite would spend
 * voice characters for nothing: the step is refused with this reason.
 */
declare function revoiceRefusal(d: PreflightDirective, post: SocialPreflightPost): PreflightUnsupported | null;
declare function socialDirectiveSupport(d: PreflightDirective, hooks?: SocialGeneratorHooks, post?: SocialPreflightPost): PreflightUnsupported | null;
/**
 * PLAT-650: why the attached media cannot go out in `format` on this channel ('' when it fits). A
 * format conversion never strands a video on a text + image post: the post goes to review instead.
 */
declare function formatMediaMisfit(post: SocialPreflightPost, format: string): string;
/** Apply one retry's directives to the post. Never throws for a missing hook; a hook error throws. */
declare function applySocialDirectives(input: SocialPreflightInput, directives: readonly PreflightDirective[], hooks?: SocialGeneratorHooks, opts?: {
    now?: number;
}): Promise<SocialApplyResult>;

export { type FittedThumbnail as F, type RemediatedThumbnail as R, type SocialGeneratorHooks as S, type ThumbnailSharpLike as T, type UploadReadyThumbnail as U, YOUTUBE_THUMBNAIL_MAX_BYTES as Y, type SocialApplyResult as a, YOUTUBE_THUMBNAIL_MIN_WIDTH as b, type YouTubeThumbnailStep as c, applySocialDirectives as d, dropBannedSentences as e, fitYouTubeThumbnail as f, formatMediaMisfit as g, revoiceRefusal as h, socialDirectiveSupport as i, stripHashtags as j, truncateAtWord as k, youtubeTitleFromCaption as l, nextFreeDay as n, postScriptWords as p, remediateYouTubeThumbnail as r, socialCodeFixBodyProblem as s, thumbnailContentType as t, youtubeThumbnailForUpload as y };
