import { bI as SocialContentType, s as SocialCheck, o as SocialPreflightPost, r as SocialPreflightInput, aE as PreflightBlocker, bq as PreflightUnsupported, bL as SocialPreflightFacts, aS as PreflightDirective, bM as SocialPreflightSibling, fL as voicePaceVerdict, az as PaceBand, bK as SocialPreflightBrand } from './checks-BGJ5mekC.cjs';
import { P as SocialVideoMotion } from './compositor-s6K3Jcsn.cjs';

/**
 * PLAT-932: deterministic SEO / GEO copy checks (code only: no model call grades the copy).
 *
 * - text.hashtag-count: the final caption carries the channel's hashtag range (SOCIAL_HASHTAG_LIMITS:
 *   Instagram, LinkedIn, TikTok and YouTube 3 to 5, Facebook 1 to 3, Google Business 0), capped by
 *   the brand's maxHashtags.
 * - text.hashtag-banned: no #fyp, #foryou, #foryoupage, #viral or #trending on any channel.
 * - text.hashtag-compound: no invented CamelCase hashtag of 3 or more words (#CreateVideoJob).
 * - youtube.shorts-hashtags: a YouTube Short carries #Shorts (it counts toward the 3 to 5).
 * - text.brand-named: the hook, body and title name the brand (or an approved alias) once or twice.
 * - text.primary-keyword: on YouTube, TikTok, Instagram and Facebook the first 100 characters of the
 *   caption carry one of the brand's SEO keywords (whole phrase, any case).
 * - text.internal-jargon: none of the brand's internal phrases ("job wizard", "plan tiers").
 * - text.duplicate-link: no URL appears twice in the caption.
 * - text.bullets-on-lines: every "•" bullet starts its own line.
 * - youtube.description-length: a long-form YouTube video (not a Short, 60 s or more) has a
 *   description of 200 words or more with chapter lines, and 10 or more tags when tags are stored.
 *
 * Code-only ladder steps never add a hashtag the copy did not have (except the platform's own
 * #Shorts), never invent a fact, and only remove or re-line what is there.
 */

/** Remove the hashtags `drop` says to drop (outside URLs), and tidy the spaces and empty lines left. */
declare function removeHashtags(text: string, drop: (tag: string, index: number) => boolean): string;
/** The hashtag range for the post's channel, the brand's maxHashtags narrowing the maximum. null = no rule. */
declare function hashtagRangeFor(input: SocialPreflightInput): {
    min: number;
    max: number;
} | null;
/**
 * Each hashtag once, then at most `max` hashtags (the first ones written; `keep` tags such as
 * #Shorts are kept first). Never adds a tag. Google Business (max 0) loses every hashtag.
 */
declare function capHashtags(text: string, max: number, keep?: readonly string[]): string;
declare const hashtagCountCheck: SocialCheck;
/** Engagement-bait tags banned on every channel (any case). */
declare const BANNED_HASHTAGS: readonly string[];
declare function findBannedHashtags(text: string): string[];
declare const hashtagBannedCheck: SocialCheck;
/** The words of a CamelCase hashtag (#CreateVideoJob -> Create, Video, Job). */
declare function camelWords(tag: string): string[];
/** Hashtags written as a CamelCase compound of 3+ words, except the brand's own names. */
declare function findCompoundHashtags(text: string, brandNames?: readonly string[]): string[];
declare const hashtagCompoundCheck: SocialCheck;
declare function hasShortsTag(text: string): boolean;
/** Add #Shorts to the hashtag block (or a new block), then cap the block at `max` keeping #Shorts. */
declare function addShortsTag(text: string, max: number): string;
declare const shortsHashtagCheck: SocialCheck;
declare const BRAND_NAMED_MIN = 1;
declare const BRAND_NAMED_MAX = 2;
/** How often the hook, body and title name the brand (any name or alias, hashtags and URLs not counted). */
declare function brandNameCount(post: SocialPreflightPost, names: readonly string[]): number;
declare const brandNamedCheck: SocialCheck;
declare const PRIMARY_KEYWORD_CHANNELS: readonly string[];
declare const PRIMARY_KEYWORD_WINDOW = 100;
/** The SEO keywords found in the first 100 characters of the caption (the title is not counted). */
declare function primaryKeywordsIn(caption: string, keywords: readonly string[]): string[];
/**
 * PLAT-927 (Rob 12/5 9:48 PM): keywords are researched per post by the writer, never a static brand
 * list. Stored on the post when the copy is written: ai_meta.post.primaryKeyword (shared desks) or
 * ai_meta.primaryKeyword (rows whose meta is flat, e.g. the HSKRG / RCG verify jsonb).
 */
type PostKeywords = {
    primaryKeyword: string;
    secondaryKeywords: string[];
    keywordSource?: string;
    keywordRationale?: string;
    /**
     * PLAT-876 S2 (Lead Sniper QA on #245): the post's content type, classified by the writer in the
     * same keyword research call (never a manual brand-kit pick). Sets the voice pace band.
     */
    contentType?: SocialContentType;
};
/** ai_meta with the researched keywords stored on the post (ai_meta.post.*). Pure: shared by the writer and the preflight gap-fill. */
declare function withStoredPostKeywords(aiMeta: Record<string, unknown> | null | undefined, kw: PostKeywords): Record<string, unknown>;
declare function storedPostKeywords(aiMeta: Record<string, unknown> | null | undefined): PostKeywords | null;
/**
 * PLAT-876 S2: the content type the writer stored on the post (ai_meta.post.contentType, beside the
 * primary keyword; the RCG rows keep it in verify.postKeywords, read as ai_meta.post). null = none
 * stored: video.voice-pace uses the format band (never a hold for a pick).
 */
declare function storedContentType(aiMeta: Record<string, unknown> | null | undefined): SocialContentType | null;
declare const primaryKeywordCheck: SocialCheck;
/** The brand's internal phrases found in the caption or title (whole phrase, any case). */
declare function findBannedPhrases(text: string, phrases: readonly string[] | undefined): string[];
declare const internalJargonCheck: SocialCheck;
/** URLs that appear more than once in the text. */
declare function duplicateLinks(text: string): string[];
/** Keep the first copy of each URL and remove the later ones. */
declare function dedupeLinks(text: string): string;
declare const duplicateLinkCheck: SocialCheck;
/** Bullets ("•") that do not start their own line. */
declare function inlineBullets(text: string): number;
/** Put every "•" bullet on its own line. */
declare function bulletsOnLines(text: string): string;
declare const bulletsOnLinesCheck: SocialCheck;
declare const YOUTUBE_DESCRIPTION_MIN_WORDS = 200;
declare const YOUTUBE_LONG_MIN_TAGS = 10;
declare const YOUTUBE_LONG_MIN_SECONDS = 60;
/** Words in a description (URLs, hashtags and chapter lines not counted). */
declare function descriptionWords(text: string): number;
/** YouTube chapters: 3 or more timestamp lines, the first at 0:00. */
declare function hasChapterLines(text: string): boolean;
/** The video's length in seconds (measured timing, else the render stamp). null = not known. */
declare function videoSecondsOf(input: SocialPreflightInput): number | null;
/** Chapter lines for the description from the post's own voiceover script ('' when not eligible). */
declare function chapterBlockFor(post: SocialPreflightPost, seconds: number): string;
declare const youtubeDescriptionCheck: SocialCheck;
declare const SEO_PREFLIGHT_CHECKS: readonly SocialCheck[];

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
/**
 * What a desk can do on request. Each returns the changed fields (or the whole post).
 *
 * PLAT-876 S3, the hook contract (every desk: the shared desk store, Business Rocket, RCG). A desk
 * passes the SAME hook set to every preflight run: create, Approve, the Gemini loop and the ONE send
 * gate (createSocialStore `fixHooks`, socialFixGaps / preflightSocialPost `hooks`). A missing hook
 * only skips the ladder steps that need it (recorded as a missing generator option).
 *   - rewriteText: the writer (copy). Return { unsupported } when the try made nothing usable.
 *   - renderVideo: the desk's render worker. With no `freshScript` / `script` it makes the video
 *     again on the voice already recorded for the stored script (0 new voice calls). With `script`
 *     (or `freshScript`) the WRITER rewrites the voiceover inside `script.minWords..maxWords` (for a
 *     pace step, the band of scriptWordTarget) and the render voices it once (1 voice call). The
 *     ladder sends a script only on its last 'new voice: script outside its word band' step, at
 *     most once per run (the re-voice cap in preflightSocialPost and socialFixGaps).
 *   - renderCapabilities.retime: false when the render cannot re-time a recorded voice (RCG): the
 *     re-time steps are skipped instead of re-rendering without the re-time.
 *   - image hooks (refitImage, pickGalleryImage, generateImage, addCaption): the image generator.
 */
type SocialGeneratorHooks = {
    /**
     * Regenerate copy. field 'title' with titleMax / titleTemplate, or rewrite: 'channel-rules' | 'avoid-banned-terms'.
     * PLAT-772: { unsupported } = this try made nothing usable (e.g. the rewrite did not name the brand):
     * recorded as unsupported with the reason, nothing merged, and the ladder moves on.
     */
    rewriteText?(post: SocialPreflightPost, opts: {
        field?: 'title' | 'caption';
        titleMax?: number;
        titleTemplate?: string;
        rewrite?: string;
        avoidTerms?: string[];
        keywords?: string[];
        /**
         * Rob 12/5 9:48 PM: research this post's primary keyword (and up to 3 secondary) with the writer,
         * open the caption with it, and return it in the patch's aiMeta.post (primaryKeyword,
         * secondaryKeywords, keywordSource 'writer', keywordRationale).
         */
        researchKeyword?: boolean;
    }): Promise<Patch | {
        unsupported: string;
        blocker?: PreflightBlocker;
    }>;
    /**
     * Rob 12/6 (PLAT-927 P1): the automatic primary-keyword gap-fill. Research this post's primary
     * keyword with the shared writer research (ai/keywords.ts researchPostKeywords, the clusters.ts way);
     * null = could not. Built by keywordGapFillHooks (@hskrg/social/ai); the store adds it to the fix hooks.
     */
    researchKeyword?(post: SocialPreflightPost, opts: {
        fresh?: boolean;
    }): Promise<PostKeywords | null>;
    /** The gap-fill's second half: rewrite only the opening so it carries the keyword (rewriteOpeningWithKeyword). null = could not. */
    rewriteOpening?(post: SocialPreflightPost, keyword: string): Promise<string | null>;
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
        /**
         * PLAT-876 S2 (video.voice-present): make the video again on the voice already recorded for
         * this script (ai_meta.voiceRecording / the TTS cache; remux the existing audio when the desk
         * has it). Never a new voice call. A desk that ignores it re-renders the same script, which the
         * voice lock already answers from the recording.
         */
        reuseVoice?: 'recorded';
        /**
         * PLAT-876 S3: the pace band the rewritten script is written for (a voice-pace rewrite, with
         * `script`): target words a second and the band's source. The words are in script.minWords/maxWords.
         */
        paceTarget?: {
            targetWps: number;
            band: string;
        };
    }): Promise<Patch>;
    /** PLAT-876 S3: what the desk's render can do. retime: false = the re-time steps are skipped (RCG). */
    renderCapabilities?: {
        retime?: boolean;
    };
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
/**
 * PLAT-876 S3 (Lead Sniper): a post with a stored keyword but no stored content type gets one. The
 * keyword gap-fill and the desks' rewrites reuse a stored keyword and skip research, so the type the
 * writer classifies with it (researchPostKeywords) was never asked for. One research call (the same
 * writer, no new provider); the stored primary keyword is kept, only contentType is added. Returns the
 * post with it, or null (nothing to do, or the writer gave no type). Not an automatic fix (a measure).
 */
declare function withResearchedContentType(post: SocialPreflightPost, research: ((post: SocialPreflightPost) => Promise<PostKeywords | null>) | undefined): Promise<SocialPreflightPost | null>;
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
 * PLAT-876 S3: the word band a re-voice step judges the script against. A voice-pace rewrite
 * (`wordBand: 'pace'`) uses the pace band's word target (scriptWordTarget: target seconds x target
 * words a second, for the post's form and the kit's content type); every other step the 70 to 110 band.
 */
declare function revoiceWordBand(d: PreflightDirective, post: SocialPreflightPost, brand?: SocialPreflightInput['brand']): {
    min: number;
    max: number;
    targetWps?: number;
    source?: string;
};
/**
 * PLAT-876 S3: the post's measured pace verdict against its band (the measured timing, else the render
 * stamp). null = not measured.
 */
declare function postPaceVerdict(input: Pick<SocialPreflightInput, 'post' | 'brand' | 'facts'>): ReturnType<typeof voicePaceVerdict>;
/**
 * PLAT-860c: a rewrite step marked `revoice: 'script-out-of-band'` runs only when the script is
 * outside its word band (70 to 110 words; a voice-pace step: the pace band's word target, S3). Inside
 * the band the words are not the problem, so a rewrite would spend voice characters for nothing: the
 * step is refused with this reason.
 * PLAT-876 S3 QA (Rob's rule): a measured too-SLOW voice is the exception on the pace rewrite step
 * (wordBand 'pace'): slow = rewrite to the content-type band, never re-time, and never refused for
 * being inside the word band.
 */
declare function revoiceRefusal(d: PreflightDirective, post: SocialPreflightPost, brand?: SocialPreflightInput['brand'], facts?: SocialPreflightInput['facts']): PreflightUnsupported | null;
/**
 * PLAT-876 S3 (S2 follow-up a): a re-time step marked `paceMiss: 'fast'` only helps a voice that is
 * too FAST (wider pauses slow it down). A too-slow voice is refused here, so the ladder goes on to
 * its rewrite step (the writer, targeting the band). Judged on the measured timing (facts), else the
 * render stamp on the post; not measured = not refused.
 */
declare function paceRetimeRefusal(d: PreflightDirective, input: Pick<SocialPreflightInput, 'post' | 'brand' | 'facts'>): PreflightUnsupported | null;
declare function socialDirectiveSupport(d: PreflightDirective, hooks?: SocialGeneratorHooks, post?: SocialPreflightPost, 
/** PLAT-876 S3: the brand and measured facts, for the pace band (re-voice band, too-slow re-time refusal). */
input?: Pick<SocialPreflightInput, 'brand' | 'facts'>): PreflightUnsupported | null;
/**
 * PLAT-650: why the attached media cannot go out in `format` on this channel ('' when it fits). A
 * format conversion never strands a video on a text + image post: the post goes to review instead.
 */
declare function formatMediaMisfit(post: SocialPreflightPost, format: string): string;
/** Apply one retry's directives to the post. Never throws for a missing hook; a hook error throws. */
declare function applySocialDirectives(input: SocialPreflightInput, directives: readonly PreflightDirective[], hooks?: SocialGeneratorHooks, opts?: {
    now?: number;
}): Promise<SocialApplyResult>;

/** Feed channels that take an image+text post and can share one image (X when a brand has it). */
declare const FEED_REUSE_CHANNELS: readonly string[];
type FeedLinkMode = 'inline' | 'bio' | 'button';
type FeedReuseRule = {
    channel: string;
    label: string;
    emoji: boolean;
    maxHashtags: number;
    maxChars: number;
    /** inline: the URL stays in the copy; bio: Instagram links do not click, so "Link in bio"; button: GBP's CTA carries it. */
    link: FeedLinkMode;
    /** Exact image size for the channel (null: no registry rule, the master is kept). */
    size: {
        width: number;
        height: number;
        label: string;
    } | null;
};
declare function feedReuseRule(channel: string, opts?: {
    noEmojiChannels?: readonly string[];
    linkUrl?: string | null;
    env?: Record<string, string | undefined>;
}): FeedReuseRule;
type AdaptedFeedCopy = {
    text: string;
    changes: string[];
    rule: FeedReuseRule;
};
/**
 * The copy for one channel: emoji per the brand's policy, hashtags deduped into one block and
 * capped for the channel (none on Google Business), the link handled the channel's way, and the
 * caption within the channel's length. Idempotent.
 */
declare function adaptFeedCopy(text: string, channel: string, opts?: {
    noEmojiChannels?: readonly string[];
    linkUrl?: string | null;
    env?: Record<string, string | undefined>;
}): AdaptedFeedCopy;
type FeedSlotLike = {
    channels: readonly string[];
    scheduledAt: string | Date;
    dayKey?: string;
    week?: string;
    kind?: string;
};
type FeedPack<S extends FeedSlotLike = FeedSlotLike> = {
    /** feed:<master slot key>. Stored on every member as ai_meta.feedPack.id. */
    id: string;
    master: S;
    /** Other channels, each once, reusing the master's image with their own copy and size. */
    siblings: S[];
};
declare function feedSlotKey(slot: FeedSlotLike): string;
/**
 * Group open feed slots into packs: a slot joins a pack on the same day first, else the nearest one
 * within `maxDaysApart` days (same week when both carry a week key) that has no post on its channel
 * yet. A slot on a channel that cannot share (not an image feed channel) is its own pack.
 * The master is the member on the channel most others accept as is (Instagram first).
 */
declare function planFeedPacks<S extends FeedSlotLike>(slots: readonly S[], opts?: {
    maxDaysApart?: number;
    channels?: readonly string[];
}): FeedPack<S>[];
type FeedPreflightExpectation = {
    checkId: string;
    expect: 'pass' | 'decided at --apply';
    how: string;
};
/**
 * What preflight is expected to say for one reused placement on `channel`. The reuse step shapes the
 * copy and the image to the channel's rules, so those checks are expected to pass; the vision and
 * brand-word checks read the real copy and image, so they are decided when --apply runs them.
 */
declare function expectedFeedPreflight(channel: string, opts?: {
    noEmojiChannels?: readonly string[];
    linkUrl?: string | null;
    bannedWords?: readonly string[];
    vision?: boolean;
    env?: Record<string, string | undefined>;
}): FeedPreflightExpectation[];

/** Rob-HSKRG: the only voice Make video may store (same id as video/platform-tts). */
declare const CHANNEL_SPEC_VOICE_ID = "FuTer9FwKXtQWNVaEkED";
type ChannelSpecImageSource = 'gallery' | 'screenshots' | 'ai';
/** What a brand adds to its preflight rules so a generator can make posts to spec. */
type ChannelSpecBrand = SocialPreflightBrand & {
    /** Display name (AuraFlux, Pavilion, Business Rocket). */
    name: string;
    /** Words used only sparingly, per post and per channel month (AuraFlux: viral). */
    wordRules?: readonly MonthWordRule[];
    /** Feed image sources the brand allows (kit imageSources). Default gallery and screenshots. */
    imageSources?: readonly ChannelSpecImageSource[];
    /** Sources a still may never come from, with why (Pavilion: Staff screens). Matched on URL and alt. */
    bannedSources?: ReadonlyArray<{
        pattern: RegExp;
        reason: string;
    }>;
    /** Product facts the copy may use (the writer's ground truth). */
    productFacts?: readonly string[];
    /** Things the brand does not offer, never claimed (Business Rocket: growth guarantees). */
    notOffered?: readonly string[];
    /** Extra approved voice ids (a kit voice Rob approved). Rob-HSKRG is always allowed. */
    voiceIds?: readonly string[];
    /** Feed channels whose posts must carry an image (PLAT-833 default: Facebook, Instagram, LinkedIn, Google Business). */
    imageRequiredChannels?: readonly string[];
    /** Hashtag cap per channel (default the feed copy rules: Instagram 5, Facebook and LinkedIn 3, GBP 0). */
    maxHashtags?: Readonly<Record<string, number>>;
};
type ChannelSpecMedia = {
    /** What the post must carry: an image, a video, either, or nothing required. */
    kind: 'image' | 'video' | 'either' | 'none';
    /** Exact canvas (null: the channel takes any size). */
    size: {
        width: number;
        height: number;
        label: string;
    } | null;
    aspect: string | null;
    maxWidth: number | null;
    /** YouTube long-form: a custom thumbnail (16:9, 2 MB or less) is attached. */
    thumbnailRequired: boolean;
    thumbnailMaxBytes: number | null;
    allowedSources: readonly ChannelSpecImageSource[];
    bannedSources: ReadonlyArray<{
        pattern: RegExp;
        reason: string;
    }>;
    /** Media URLs are public https (never localhost, a relative path or a bare storage key). */
    publicHttps: true;
    /** Text+image posts carry the brand caption band (PLAT-548). */
    captionBand: boolean;
    /** Screenshots are framed on the canvas, never cover-cropped (PLAT-556). */
    framedStills: boolean;
    /** Gallery picks are confirmed (PLAT-618 P3b). */
    galleryConfirmed: boolean;
    /** App screenshots show the current UI only (AuraFlux). */
    currentUiOnly: boolean;
    /** The image shows what the caption says (picked together with the caption). */
    matchCaption: true;
    /** One file per post on a channel: a video is never shared by two posts on the same channel. */
    ownVideoFile: true;
    maxShakePx: number;
    /** PLAT-931: the brand kit palette the image's main colors must match ([] = not set, check skips). */
    brandPalette: readonly string[];
    /** PLAT-929: smallest screenshot text line height at feed width (CSS px). */
    screenshotMinFeedTextPx: number;
    /** PLAT-772: a screenshot (app or demo site) is readable and fully in frame. */
    screenshotInFrame: true;
    /** PLAT-772: the brand's own demo / example sites a screenshot may show (brand kit; empty = none). */
    demoScreenshots: {
        names: readonly string[];
        domains: readonly string[];
    };
    /** PLAT-772: no banned name visible in the image. */
    noBannedNames: true;
    /** PLAT-772: no images of people, every brand. */
    noPeople: true;
    /** PLAT-772: the only people who may appear (brand kit allowedPeople; [] = nobody). */
    allowedPeople: readonly string[];
    /** PLAT-866: Shorts meet the AuraFlux customer-production video standard (@hskrg/preflight video-output). */
    afVideoStandard: true;
};
type ChannelSpecText = {
    maxChars: number;
    titleMax: number | null;
    titleRequired: boolean;
    descriptionRequired: boolean;
    maxHashtags: number;
    hashtagsOnce: true;
    oneHashtagBlock: true;
    emoji: boolean;
    link: FeedLinkMode;
    utmRequired: boolean;
    bannedWords: readonly string[];
    /**
     * PLAT-934: customer language. No canned opening hook, an opening sentence on the topic, and no
     * sentence copied from the internal capability catalog.
     */
    customerLanguage: {
        noCannedHook: true;
        openingSubstance: true;
        noCatalogCopy: true;
        openingStatement: true;
        noBrokenCopy: true;
    };
    /** Sparing words: at most once a post, never as a promise, about maxShare of the channel's month. */
    brandWords: ReadonlyArray<{
        word: string;
        maxPerPost: 1;
        maxShare: number;
        prompt: string;
        avoid: readonly string[];
    }>;
    marketingBan: 'pavilion' | null;
    brandKey: string | null;
    otherBrands: ReadonlyArray<{
        brand: string;
        terms: readonly string[];
    }>;
    productFacts: readonly string[];
    comingSoon: readonly string[];
    notOffered: readonly string[];
    /** A code fix may shorten the body only to the channel limit and keeps its hashtags. */
    keepBodyOnFix: true;
    /** PLAT-932: the channel's hashtag range (SOCIAL_HASHTAG_LIMITS, the brand cap narrowing the max). */
    hashtagRange: {
        min: number;
        max: number;
    } | null;
    /** PLAT-932: engagement-bait hashtags never used (#fyp, #foryou, #foryoupage, #viral, #trending). */
    bannedHashtags: readonly string[];
    /** PLAT-932: no invented CamelCase hashtag of 3 or more words. */
    noCompoundHashtags: true;
    /** PLAT-932: a YouTube Short carries #Shorts (counts toward the range). */
    shortsHashtag: boolean;
    /** PLAT-932: the brand name and aliases; the copy names one once or twice. */
    brandNames: readonly string[];
    /** Rob 12/5: the first 100 characters carry the post's researched primary keyword (YouTube, TikTok, Instagram, Facebook). */
    primaryKeywordRequired: boolean;
    /** PLAT-932: internal phrases the copy never uses. */
    bannedPhrases: readonly string[];
    /** PLAT-932: each URL once in the caption. */
    linksOnce: true;
    /** PLAT-932: each "•" bullet on its own line. */
    bulletsOnLines: true;
    /** PLAT-932: long-form YouTube description rule (null off YouTube). */
    youtubeDescription: {
        minWords: number;
        chapters: true;
        minTagsWhenStored: number;
    } | null;
};
type ChannelSpecVoice = {
    voiceIds: readonly string[];
    renderVersion: number;
    /**
     * PLAT-860: the Shorts pacing rule the writer is given and preflight confirms: a 70 to 110 word
     * script (30 to 45 s at natural speed 1.0), the cut 25 s or more, 2.8 words a second or slower,
     * every scene 1.5 s or more.
     */
    shortPace: {
        scriptWords: {
            min: number;
            max: number;
        };
        targetSeconds: {
            min: number;
            max: number;
        };
        minSeconds: number;
        maxWordsPerSecond: number;
        minSceneSeconds: number;
        speed: 1;
        /**
         * PLAT-876 S2 (Rob 3:09 PM ET): the pace bands video.voice-pace confirms (they replace the flat
         * maxWordsPerSecond): format bands, content-type bands (the writer-classified type stored on the
         * post picks one), and the hook's ceiling.
         */
        paceBands: {
            short: PaceBand;
            long: PaceBand;
            content: Readonly<Record<string, PaceBand>>;
            hookMaxWps: number;
            hookSeconds: number;
        };
    };
    /** PLAT-876 S2 (video.voice-present): every video carries its voiceover. */
    voiceoverRequired: true;
};
/** PLAT-860: the Shorts pacing rule as spec fields (shorts-pace.ts). */
declare const CHANNEL_SPEC_SHORT_PACE: ChannelSpecVoice['shortPace'];
type ChannelSpecRepetition = {
    /** Ideas already used on this channel (this month; all time for a video). Never written again. */
    avoidIdeas: readonly string[];
    /** Assets (image or video keys) already on this channel this month (all time for a video). */
    avoidAssets: readonly string[];
    ideaWindow: 'month';
    videoAllTime: true;
    recycleMinDays: number;
    onePerChannelPerDay: true;
    timeZone: string;
    /** PLAT-876 S2 (text.duplicate-caption): no caption repeats a queued post of the brand on the channel. */
    noQueuedDuplicateCaption: true;
};
type ChannelSpecPublish = {
    /** The brand posts to this channel. */
    allowed: boolean;
    /** A publish returns a platform id or live link, and a post is never sent twice. */
    proofRequired: true;
    noDuplicate: true;
};
type ChannelSpec = {
    brand: string;
    brandKey: string | null;
    channel: string;
    format: string;
    media: ChannelSpecMedia;
    text: ChannelSpecText;
    voice: ChannelSpecVoice;
    repetition: ChannelSpecRepetition;
    publish: ChannelSpecPublish;
    /** The brand rules the preflight checks read (the self-check runs them with this). */
    preflightBrand: SocialPreflightBrand;
};
/**
 * The spec for one brand, channel and format. `posts` (the desk's posts) fills the repetition
 * lists for `at` (the slot time): the ideas and assets already on that channel this month, plus all
 * time for a video.
 */
declare function resolveChannelSpec(brand: ChannelSpecBrand, input: {
    channel: string;
    format?: string;
    linkUrl?: string | null;
    posts?: readonly MonthFillPost[];
    at?: string | null;
    env?: Record<string, string | undefined>;
}): ChannelSpec;
/**
 * The spec as generator direction: `mustSay` lines are hard requirements, `mustAvoid` lines are the
 * banned words, sparing words, claims and the ideas already used on the channel. Brand desks pass
 * them as the run direction (references / mustAvoid), so the writer is given the rules before it
 * writes instead of preflight finding them after.
 */
declare function channelSpecPrompt(spec: ChannelSpec, opts?: {
    maxIdeas?: number;
}): {
    mustSay: string[];
    mustAvoid: string[];
};
/** PLAT-772: may the generator make an AI image for this channel? (Pavilion: never; gallery stills and screenshots only.) */
declare function specAllowsAiImages(spec: ChannelSpec): boolean;
/** Joins direction lines greedily into lines of at most maxChars (a longer single line is cut). */
declare function compactDirectionLines(lines: readonly string[], maxChars?: number): string[];
type ChannelSpecProblem = {
    checkId: string;
    field: string;
    message: string;
};
type ChannelSpecCheck = {
    ok: boolean;
    problems: ChannelSpecProblem[];
};
/**
 * The generator's self-check before it saves: the same preflight checks (run with the spec's brand
 * rules on what can be measured without a network or vision call), plus the spec's own media,
 * thumbnail, size, source, voice, sparing-word and repetition rules. A fail means "regenerate
 * differently", with the problems as the next try's must-avoid.
 */
declare function checkAgainstChannelSpec(spec: ChannelSpec, post: SocialPreflightPost, opts?: {
    imageSize?: {
        width: number;
        height: number;
    } | null;
    facts?: SocialPreflightFacts;
    siblings?: readonly SocialPreflightSibling[];
    posts?: readonly MonthFillPost[];
}): Promise<ChannelSpecCheck>;
/**
 * Copy shaped to the spec without a model call: emoji removed where the channel takes none, the
 * hashtag cap and one block, the length cap, and the channel's link mode (adaptFeedCopy). Feed
 * channels only; video copy is left to its writer.
 */
declare function shapeCopyToSpec(spec: ChannelSpec, text: string, opts?: {
    linkUrl?: string | null;
}): {
    text: string;
    changes: string[];
};
/** The self-check's problems as must-avoid lines for the next, different try. */
declare function specProblemsAsAvoid(check: ChannelSpecCheck): string[];
/**
 * Every preflight check, and the spec field that carries its rule into the generator. A check
 * missing here fails the spec coverage test: add the rule to the spec (and the generator prompt or
 * media step) first, then the check.
 */
declare const PREFLIGHT_SPEC_FIELDS: Readonly<Record<string, string>>;
/** The month filler's own holds and the spec field each one comes from. */
declare const MONTH_FILL_SPEC_FIELDS: Readonly<Record<string, string>>;
/** The spec field path exists on a resolved spec (the coverage test reads every mapped path). */
declare function channelSpecHasField(spec: ChannelSpec, path: string): boolean;
/**
 * Preflight is confirmation: a failing check on a post whose self-check passed is a spec gap (the
 * spec or the generator did not carry that rule). The month filler logs these.
 */
declare function specGaps(failedChecks: readonly string[], selfCheck: ChannelSpecCheck | null): string[];

/**
 * PLAT-836 (Rob 12/3): one idea pool per brand or client for the month fill, and the picker that
 * hands each open slot an idea its channel has not had this month.
 *
 * Why: FCW's December fill held 9 of 12 Facebook slots on month.repeat-idea. Its Fill desk picked
 * topics from the kit only (3 angles, 3 hooks, 5 pains); every one had been used by an older post
 * (cancelled ones too), so the picker cycled the same "stale" three, and the PLAT-798 fresh ideas
 * (product capabilities) are empty for a client org. Three re-drafts drew the same three again.
 *
 * Now: the pool is built from every source a brand has (kit angles, hooks and pains, its catalog of
 * products or services, its blog titles, seasonal and local angles, product capabilities), and
 * planIdeasForSlots takes the ideas already on each channel (this month, and within 90 days when
 * there is anything else) as input up front, so a fill or re-draft never draws a repeat.
 * ideaPoolCapacity reports the pool against the open slots before a fill (a shortfall goes to the
 * brand's rolling preflight card), instead of finding out as holds.
 */

type IdeaSource = 'kit' | 'catalog' | 'compare' | 'seasonal' | 'local' | 'blog' | 'capability' | 'fact';
type PoolIdea = {
    text: string;
    source: IdeaSource;
};
/** A product line or service the brand sells (FCW: laminate, LVP; CFJC: free towing). */
type IdeaCatalogItem = {
    name: string;
    kind?: 'product' | 'service';
    /** The brand's own idea lines for this item, used as written. */
    angles?: readonly string[];
};
/** The kit fields the pool reads (any brand kit shape with these fields works). */
type IdeaKitLike = {
    icp?: {
        pains?: readonly unknown[] | null;
    } | null;
    growth?: {
        smm?: {
            angles?: readonly unknown[] | null;
        } | null;
        ads?: {
            hooks?: readonly unknown[] | null;
        } | null;
    } | null;
};
type IdeaPoolSources = {
    kit?: IdeaKitLike | null;
    /** Products or services (site categories, inventory lines). */
    catalog?: readonly IdeaCatalogItem[];
    /** Published blog post titles (the brand's own site). */
    blogTitles?: readonly string[];
    /** Company brands: product capabilities (title, problem, solution). */
    capabilities?: ReadonlyArray<{
        title: string;
        problem?: string;
        solution?: string;
    }>;
    /** Extra idea lines the brand keeps (content pillars, promos). */
    facts?: readonly string[];
    /** What the brand is about in one or two words ("flooring", "junk car removal"), for seasonal and local angles. */
    noun?: string;
    /** Local angles (Calgary). */
    city?: string;
    /** YYYY-MM the fill is for (seasonal angles). */
    month?: string;
};
/**
 * An idea line as the writer should see it: no wrapping quotes, no "Simplify " prefix (a blog
 * title generator artefact), no trailing full stop. '' when it is not an idea.
 */
declare function cleanIdeaText(t: unknown): string;
/** The idea's key (the same normalisation the month repeat rule uses on a post's topic). */
declare function ideaKey(text: string): string;
/**
 * Every idea the brand has, deduped by idea key, interleaved across sources (kit, catalog,
 * seasonal, local, blog, comparisons, capabilities, facts) so the first picks are varied.
 */
declare function buildIdeaPool(src: IdeaPoolSources): PoolIdea[];
type IdeaSlot = {
    channels: readonly string[];
    scheduledAt: string | Date;
    video?: boolean;
};
/**
 * One idea per slot, in slot order. A slot never gets an idea that is
 * - in `avoid` (the re-draft's must-avoid ideas, in words),
 * - on any of its channels in the slot's month (any post that can still run: drafts count, a
 *   cancelled or failed post does not),
 * - for a video slot, any video idea that ever ran on its channels,
 * - or given to another slot on the same channel and month in this plan.
 * Ideas with no use on the channel within `recentDays` (default 90) come first; one used before
 * that window but not this month is the fallback (oldest use first). '' when nothing is left.
 */
declare function planIdeasForSlots(opts: {
    pool: ReadonlyArray<string | PoolIdea>;
    posts: readonly MonthFillPost[];
    slots: readonly IdeaSlot[];
    avoid?: readonly string[];
    timeZone?: string;
    recentDays?: number;
}): {
    ideas: string[];
    shortfall: number;
};
type IdeaCapacityRow = {
    channel: string;
    month: string;
    /** Open slots on the channel this month. */
    open: number;
    /** Pool ideas not on the channel this month (what the fill can draw on). */
    available: number;
    /** Of those, ideas not used on the channel in the last 90 days. */
    fresh: number;
    /** Open slots the pool cannot fill without a repeat. */
    shortfall: number;
};
/**
 * Before a fill: per channel and month, the open slots against the ideas the pool still has for
 * them. A row with shortfall > 0 means holds on month.repeat-idea if the fill ran as it is.
 */
declare function ideaPoolCapacity(opts: {
    pool: ReadonlyArray<string | PoolIdea>;
    posts: readonly MonthFillPost[];
    slots: readonly IdeaSlot[];
    timeZone?: string;
    recentDays?: number;
}): IdeaCapacityRow[];
/** One line per channel: "facebook 2026-12: 9 open, 41 ideas (38 not used in 90 days), short 0". */
declare function ideaCapacityLines(rows: readonly IdeaCapacityRow[]): string[];
/**
 * The rolling preflight card event (@hskrg/board-notify filePreflightCard shape) for a pool that
 * cannot fill its open slots: one item per brand and month, with how to pass.
 */
declare function ideaCapacityPreflightEvent(input: {
    brand: string;
    brandLabel?: string;
    rows: readonly IdeaCapacityRow[];
    itemUrl?: string;
}): {
    brand: string;
    brandLabel?: string;
    desk: string;
    itemId: string;
    itemTitle: string;
    itemUrl: string;
    checkIds: string[];
    body: string;
    event: 'failed';
} | null;

/**
 * PLAT-836 follow-up (Rob 12/3): "remember its a mix to use unsplash not always use it, they can use
 * gallery, unsplash and openai generated as long as its a mix".
 *
 * The image pool (image-pool.ts) rotates IMAGES. This file rotates SOURCES, so a channel's month is a
 * mix, never mostly one source:
 * - own: the brand's or client's gallery and site photos (brands: also Staff example screens of the
 *   current UI);
 * - unsplash: a credited Unsplash photo for the idea;
 * - ai: an OpenAI-generated scene (the brand's existing AI image path);
 * - recycled: a still from a past post, back on the channel only after 90 days.
 *
 * Per channel per month: count the sources of the channel's image posts so far (imageMixSourceOf over
 * ai_meta provenance), pick the next post's source from what is under-represented (no source above
 * maxShare, default half, when another source is allowed), then the best image inside that source
 * (rankImagePool: unused, least recently used, relevance, aspect fit). A source with nothing that
 * passes falls through to the next one. The channel spec wins over the mix: a forbidden source is
 * never in the order (Pavilion LinkedIn: no AI images; AuraFlux: current UI screens only).
 *
 * Every pick records `imageMixSource` on the post's ai_meta (with the existing provenance), so the mix
 * is measurable (channelImageSourceMix, imageSourceMixRows, the fill summary).
 */

type ImageMixSource = 'own' | 'unsplash' | 'ai' | 'recycled';
/** Tie-break order (own stills first when two sources are equally short). */
declare const IMAGE_MIX_SOURCES: readonly ImageMixSource[];
/** No single source above half of a channel's image posts in a month (when another is allowed). */
declare const DEFAULT_IMAGE_MIX_MAX_SHARE = 0.5;
/** Target weights: own, Unsplash and AI share evenly; recycled is a mix-in (half a share). */
declare const DEFAULT_IMAGE_MIX_WEIGHTS: Readonly<Record<ImageMixSource, number>>;
type ImageMixRule = {
    /** Highest share one source may reach on a channel's month (0 to 1). Default 0.5. */
    maxShare?: number;
    /** Relative target weights (0 drops a source from the mix). */
    weights?: Partial<Record<ImageMixSource, number>>;
    /** Only these sources (AuraFlux: own current-UI screens only). Unset: every source. */
    allowed?: readonly ImageMixSource[];
    /** Never these sources (a channel spec: Pavilion LinkedIn forbids ai). */
    forbidden?: readonly ImageMixSource[];
};
/** A brand's mix policy: a default rule plus per-channel rules (the channel rule wins field by field). */
type ImageMixPolicy = ImageMixRule & {
    channels?: Readonly<Record<string, ImageMixRule>>;
};
/** The rule for one channel (brand default merged with the channel's own; forbidden lists add up). */
declare function imageMixRuleFor(policy: ImageMixPolicy | null | undefined, channel: string): Required<Pick<ImageMixRule, 'maxShare'>> & ImageMixRule;
/** The mix source of a pool still (site, gallery and Staff screens are own stills). */
declare function mixSourceOfPool(source: PoolImageSource): ImageMixSource;
/**
 * Where a post's image came from, read from its ai_meta provenance: the explicit imageMixSource
 * first, then recycled (recycledFrom / recycledImageFrom / imagePool recycled), Unsplash (imageSource
 * or imageCredit), AI (imageSource ai or syntheticMedia), else own (gallery, screenshot, site photo).
 * null when the meta says nothing about the image.
 */
declare function imageMixSourceOf(meta: Record<string, unknown> | null | undefined): ImageMixSource | null;
/** A post's image source for the mix, or null (a video, no image, or no provenance). */
declare function postImageMixSource(post: MonthFillPost): ImageMixSource | null;
type ImageMixCounts = Record<ImageMixSource, number>;
declare function emptyMixCounts(): ImageMixCounts;
/**
 * The channel's image sources in the month of `at` (drafts, scheduled and published; not cancelled or
 * failed). `unknown` counts image posts with no provenance (left out of the balance).
 */
declare function channelImageSourceMix(posts: readonly MonthFillPost[], opts: {
    channel: string;
    at: string | Date | null | undefined;
    timeZone?: string;
    excludeIds?: readonly string[];
}): {
    month: string;
    counts: ImageMixCounts;
    total: number;
    unknown: number;
};
type ImageSourceOrder = {
    /** Sources to try, best first (forbidden and unavailable ones left out). */
    order: ImageMixSource[];
    counts: ImageMixCounts;
    total: number;
    /** Why a source is not in the order (spec-forbidden, not available here, weight 0). */
    skipped: Array<{
        source: ImageMixSource;
        reason: string;
    }>;
    maxShare: number;
};
/**
 * The order to try sources for the channel's next image post: the most under-represented against its
 * target share first; a source that would go above maxShare goes last (still a fallback, so the
 * channel never runs dry). `available`: the sources this caller can make at all (Unsplash needs a
 * key; AI needs an image maker; recycled needs past posts).
 */
declare function imageSourceOrder(input: {
    counts: ImageMixCounts;
    available: readonly ImageMixSource[];
    rule?: ImageMixRule | null;
    /** Sources the channel spec forbids here (on top of the rule's). */
    forbidden?: readonly ImageMixSource[];
}): ImageSourceOrder;
/** Spec sources for the mix: a spec that does not allow AI images forbids `ai`. */
declare function forbiddenMixSourcesForSpec(input: {
    allowAi?: boolean | null;
    allowedSources?: readonly string[] | null;
}): ImageMixSource[];
type MixCandidate = {
    source: ImageMixSource;
    image: RankedPoolImage | null;
};
type MixPickNote = {
    source: ImageMixSource;
    reason: string;
};
/**
 * The ranked candidates for one post across sources, in mix order: up to `perSource` pool stills for
 * each pool source (own, recycled, unsplash), and one `{ source: 'ai', image: null }` entry for the
 * AI maker. The caller tries them in order and falls through on a failure. Unsplash is searched
 * (lazily, once) only when the order reaches it and fewer than `need` candidates came before.
 * `notes` says why each source gave nothing (spec-forbidden, no candidates, search failed), for the
 * fill log and a flag that names the real cause.
 */
declare function imageMixCandidates(opts: RankImagePoolOpts & {
    pool: readonly PoolImage[];
    rule?: ImageMixRule | null;
    forbidden?: readonly ImageMixSource[];
    /** An AI image maker is wired for this channel. */
    ai?: boolean;
    /** Unsplash search for this post (server side); omitted = Unsplash not configured. */
    unsplash?: () => Promise<{
        ok: true;
        images: PoolImage[];
    } | {
        ok: false;
        error: string;
    }>;
    perSource?: number;
    need?: number;
}): Promise<{
    order: ImageSourceOrder;
    candidates: MixCandidate[];
    notes: MixPickNote[];
}>;
/** "own 3, unsplash 2, ai 2, recycled 1" (sources with 0 left out; "none" when empty). */
declare function mixCountsLine(counts: Partial<ImageMixCounts>): string;
type ImageSourceMixRow = {
    channel: string;
    month: string;
    counts: ImageMixCounts;
    total: number;
    unknown: number;
    /** The largest share one source has (0 to 1). */
    topShare: number;
    topSource: ImageMixSource | null;
    /** A source is above maxShare while another source is in use or allowed. */
    overShare: boolean;
};
/** Per channel per month: how the image posts split by source (the mix made measurable). */
declare function imageSourceMixRows(posts: readonly MonthFillPost[], opts?: {
    timeZone?: string;
    maxShare?: number;
    channels?: readonly string[];
    months?: readonly string[];
}): ImageSourceMixRow[];
/** "linkedin 2026-12: own 3, unsplash 2, ai 2 (top own 43%)". */
declare function imageSourceMixLines(rows: readonly ImageSourceMixRow[]): string[];

/**
 * PLAT-845 (Rob 12/3, reuse rule: "the same Short across platforms is fine, never twice on one
 * platform"): video lanes with no video maker of their own get that week's Short.
 *
 * Rob's per-channel cadence (CHANNEL_CADENCE_V2) plans video lanes no brand Fill makes:
 *   - Facebook short (Tue), LinkedIn short (Thu), Google Business short (Fri);
 *   - TikTok long video (Sat, every other week).
 * Instead of leaving them open (`no_video_maker`), each lane reuses a Short the brand already made
 * (or has queued) that week:
 *   - Facebook and LinkedIn take the video itself;
 *   - Google Business takes the Short's cover still with the Short's copy (the Business Profile API
 *     takes no video in a post);
 *   - TikTok long takes that week's long-form video (YouTube long), else a Short from this month
 *     that has never run on TikTok (TikTok's spec takes either; the week's own Short is already on
 *     the TikTok short lane, so it can never be that one).
 * A lane whose channel already ran the Short (any time) or has nothing to reuse stays open, and the
 * plan check social.cadence-lane-has-maker names it.
 *
 * PLAT-861 by-day model (Rob 12/3: "each day you post you are posting one render ... to all video
 * platforms"): a video day has ONE Short, posted the same day everywhere. The Facebook, LinkedIn
 * and Google Business Short lanes take THAT DAY's Short (no next-day or other-day reuse; a day with
 * no Short leaves the lane open unless spillDays allows a nearby one). LinkedIn posts it as NATIVE
 * video (Videos API). Google Business (2 posts a week: Mon Short cover, Thu image) takes Monday's
 * Short's cover still and copy. Separately, EVERY Short goes to the profile's photos and videos
 * once it is live (gbpProfileVideosDue / runGbpProfileVideos), whether or not a GBP post carries
 * it. Long videos are YouTube only (Rob 12/3 final); the TikTok long rule stays for old plans.
 */

type LaneSlotLike = {
    /** 'short' or 'video' (long). */
    kind: string;
    channels: readonly string[];
    scheduledAt: string | Date;
};
type LaneReuseMode = 'video' | 'cover';
/** How each no-maker lane reuses a Short. */
declare const LANE_REUSE_RULES: Readonly<Record<string, {
    kinds: readonly string[];
    mode: LaneReuseMode;
    long?: boolean;
}>>;
type LaneReusePick = {
    slot: LaneSlotLike;
    channel: string;
    mode: LaneReuseMode;
    master: MonthFillPost;
    /** videoGroupId of the master pack, or `asset:<video key>` for a made video with no group. */
    groupKey: string;
    /** Why this master (same week Short, the week's long video, a Short new to TikTok). */
    why: string;
};
type LaneReuseLeftover = {
    slot: LaneSlotLike;
    channel: string;
    reason: string;
};
/** PLAT-861: the New York calendar day (YYYY-MM-DD) of `at`. */
declare function laneDayKey(at: string | Date, timeZone?: string): string;
/** Monday (YYYY-MM-DD) of the ISO week `at` falls in, New York time. */
declare function laneWeekKey(at: string | Date, timeZone?: string): string;
/**
 * Pick a master for every open no-maker lane. Pure: the month fill creates the drafts. Masters are
 * live or drafted (a queued render counts: the lane draft gets the file when it is made).
 */
declare function planShortLaneReuse(input: {
    slots: readonly LaneSlotLike[];
    posts: readonly MonthFillPost[];
    timeZone?: string;
    /** Look this many days either side of the slot's week for a Short when the week has none (default 0). */
    spillDays?: number;
    /**
     * PLAT-861: 'day' (default, the by-day model: that day's Short only) or 'week' (PLAT-845: the
     * nearest Short that week; kept for the 11/26 cadence).
     */
    match?: 'day' | 'week';
}): {
    picks: LaneReusePick[];
    leftover: LaneReuseLeftover[];
};
/**
 * PLAT-845 fix: the format a lane post has on its channel. Facebook, LinkedIn and Google Business
 * take only feed posts (SOCIAL_CHANNEL_RULES): the Short's video goes in a feed post on FB / LI and
 * its cover still on GBP. 'short' failed post.channel-policy / spec.self-check there. TikTok: video.
 * PLAT-861: a LinkedIn feed post with a videoUrl publishes as native video (linkedinAdapter).
 */
declare function laneFormat(channel: string, mode: LaneReuseMode): 'feed' | 'video';
/** Keep lane slots inside the run's window (now, through end of day ET). */
declare function laneSlotsInWindow<S extends LaneSlotLike>(slots: readonly S[], now: Date, through: string): S[];
/** The draft a lane pick becomes (the brand's createDraft input). */
declare function laneReuseDraft(pick: LaneReusePick, opts?: {
    caption?: string;
}): {
    channel: string;
    format: 'short' | 'video' | 'feed';
    caption: string;
    title: string;
    linkUrl: string;
    imageUrls: string[];
    videoUrl: string;
    visibility: 'public';
    scheduledAt: string;
    aiMeta: Record<string, unknown>;
};
type LaneMakerProblem = {
    channel: string;
    kind: string;
    open: number;
    message: string;
};
/**
 * social.cadence-lane-has-maker: a planned lane must have a maker on the brand (its own video maker,
 * the Short reuse above, or image+text). Fails per lane that stays open, by name.
 */
declare function cadenceLaneMakerProblems(input: {
    slots: readonly LaneSlotLike[];
    hasMaker(slot: LaneSlotLike, channel: string): boolean;
    /** Lanes the Short reuse covers this run (planShortLaneReuse picks). */
    reused?: readonly {
        slot: LaneSlotLike;
        channel: string;
    }[];
}): LaneMakerProblem[];
/**
 * PLAT-845: after the render, a Google Business lane-reuse post gets its Short's cover still (the
 * master's coverUrl, thumbnailUrl or posterUrl). Returns the posts that got one.
 */
declare function attachLaneReuseCovers(store: {
    getSocialPost(workspaceId: string, id: string): Promise<MonthFillPost | null>;
    updateSocialPost?(workspaceId: string, id: string, input: Record<string, unknown>): Promise<boolean>;
}, workspaceId: string, postIds: readonly string[], coverOf?: (master: MonthFillPost) => Promise<string | null>): Promise<string[]>;
/** Recorded on the Short (the pack master) once it is on the Google Business profile, or failed. */
type GbpProfileVideoMeta = {
    videoUrl: string;
    /** Location media item name (accounts/../locations/../media/..) once uploaded. */
    mediaName?: string;
    uploadedAt?: string;
    error?: string;
    attempts?: number;
};
/** Upload attempts before a Short is left for a person (the error stays on the post). */
declare const GBP_PROFILE_VIDEO_MAX_ATTEMPTS = 3;
type GbpProfileVideoDue = {
    master: MonthFillPost;
    groupKey: string;
    videoUrl: string;
};
/**
 * PLAT-861 (Rob 12/3): every Short goes to the Google Business profile's photos and videos, with
 * or without a GBP post that day (GBP posts only 2 a week). A Short is due once it is live on its
 * home channel (published, or scheduled and its time has passed) with an https file, and no post
 * of its pack records an upload (aiMeta.gbpProfileVideo.mediaName). One per pack, YouTube first.
 * Pure; runGbpProfileVideos does the uploads.
 */
declare function gbpProfileVideosDue(input: {
    posts: readonly MonthFillPost[];
    now?: Date;
}): GbpProfileVideoDue[];
/**
 * PLAT-861: upload every due Short to the GBP profile (the brand passes the Business Profile
 * upload, uploadGoogleBusinessLocationVideo, bound to its location and token) and record the
 * result on the Short (`mark`), so a pack is uploaded once. A failure is recorded with its
 * attempt count and retried on later runs, up to GBP_PROFILE_VIDEO_MAX_ATTEMPTS.
 */
declare function runGbpProfileVideos(deps: {
    posts: readonly MonthFillPost[];
    now?: Date;
    upload(videoUrl: string): Promise<{
        name: string;
    }>;
    mark(postId: string, meta: GbpProfileVideoMeta): Promise<unknown>;
    /** Most uploads per run (default 4). */
    max?: number;
    log?(line: string): void;
}): Promise<{
    uploaded: string[];
    failed: Array<{
        id: string;
        error: string;
    }>;
}>;

type MonthFillPost = {
    id: string;
    channel: string;
    status?: string | null;
    scheduledAt?: string | Date | null;
    publishedAt?: string | Date | null;
    caption?: string | null;
    title?: string | null;
    linkUrl?: string | null;
    format?: string | null;
    videoUrl?: string | null;
    imageUrls?: readonly string[] | null;
    aiMeta?: Record<string, unknown> | null;
};
/**
 * The media a post shows: the video file, else the picked image source, else the first image. A
 * reused feed placement (ai_meta.feedPack) counts as its pack's master art, whatever size it was
 * refit or padded to, so the same image never goes on one channel twice.
 */
declare function socialAssetKey(post: MonthFillPost): string;
/**
 * PLAT-772: an image source as a match key (no protocol, www, query or case), so the same gallery
 * still matches whether it was stored on onpavilion.com or www.onpavilion.com.
 */
declare function imageSourceKey(url: unknown): string;
/** Every image source a post shows (pack master art, picked source, original, gallery pick, first image). */
declare function imageSourceKeysOf(post: MonthFillPost): string[];
type ImageSourceUse = {
    /** Image source keys a new image+text post on the channel may not use (imageSourceKey). */
    blocked: Set<string>;
    /** Per source key: when it last ran (or runs) on the channel, and how often. Any time, for rotation. */
    onChannel: Map<string, {
        lastMs: number;
        count: number;
    }>;
    /** Per source key: how many posts on any channel use it this month (spread stills across channels). */
    monthAnyChannel: Map<string, number>;
};
/**
 * PLAT-772: which image sources a new image+text post on `channel` at `at` may not use, and how the
 * rest have been used (for rotation). Blocked: any image on that channel (draft, approved, scheduled,
 * publishing or published) in the same month or within `minDays` (90, Rob 12/3: image+text comes
 * back on a platform only after 90 days), plus every source a month-fill re-draft already tried on
 * that channel that day (cancelled with ai_meta.monthFillCancel), so a retry always picks a
 * different still. Videos are not image sources. Other channels never block (cross-platform reuse).
 */
declare function imageSourcesUsedOnChannel(posts: readonly MonthFillPost[], opts: {
    channel: string;
    at: string | Date | null | undefined;
    timeZone?: string;
    minDays?: number;
    excludeIds?: readonly string[];
}): ImageSourceUse;
/**
 * PLAT-772: the stills `channel` may use at `at`, best first: never a source blocked there
 * (imageSourcesUsedOnChannel), a banned one or an `exclude`d one; then never used on the channel
 * before, else the longest ago; then the one fewest channels use this month; then catalog order.
 * The month filler and the Fill desk take the first that attaches, so the gallery rotates.
 */
declare function rankStillsForChannel<T extends {
    url: string;
    alt?: string;
}>(items: readonly T[], opts: {
    channel: string;
    at: string | Date | null | undefined;
    posts: readonly MonthFillPost[];
    timeZone?: string;
    minDays?: number;
    exclude?: readonly string[];
    banned?: (item: T) => boolean;
    excludeIds?: readonly string[];
}): T[];
/** The copy, normalized (no hashtags, links, emoji or punctuation), hashed. '' for no copy. */
declare function socialContentHash(text: string | null | undefined): string;
/** The idea: the Fill topic when there is one, else the opening line. */
declare function socialIdeaKey(post: MonthFillPost): string;
/** The idea in words (the Fill topic, else the opening line), for the generator's must-avoid list. */
declare function socialIdeaText(post: MonthFillPost): string;
/**
 * PLAT-772: the ideas a re-draft of `candidate` must not use, in words: every live idea on its own
 * channel in its month, and for a video every video idea that ever ran on that platform (a video
 * never repeats there). Newest first, deduped by idea key. The repeat rule itself is unchanged
 * (monthRepeatOnPlatform); this only tells the generator what is taken.
 */
declare function monthIdeasToAvoid(candidate: MonthFillPost, existing: readonly MonthFillPost[], opts?: {
    timeZone?: string;
    limit?: number;
}): string[];
/**
 * The first topic whose idea is not in `avoid` and not already `taken` in this run (idea keys, the
 * same normalisation as socialIdeaKey). '' when every topic is taken: the slot is left open rather
 * than drafted as a repeat.
 */
declare function pickTopicAvoiding(topics: readonly string[], avoid: readonly string[], taken?: Set<string>): string;
/**
 * PLAT-798: fresh ideas when the topic list runs out (month.redraft-none): each product feature's
 * problem and outcome, plus the brand's product facts, blog titles and peaks, as idea lines. The
 * Fill desk appends them after its own topics, so pickTopicAvoiding still skips anything used on
 * the channel; must-avoid is unchanged.
 */
declare function freshIdeaPool(sources: {
    capabilities?: ReadonlyArray<{
        title: string;
        problem?: string;
        solution?: string;
        surface?: string;
    }>;
    productFacts?: readonly string[];
    blogTitles?: readonly string[];
    peaks?: readonly string[];
    features?: readonly string[];
}): string[];
/**
 * Must-avoid lines for the generator direction (the brand-kit direction keeps at most 12 items of
 * 400 characters, and its guard matches an item literally, so the ideas go in a few long lines
 * that never appear verbatim in a post).
 */
declare function avoidIdeasDirection(avoidByChannel: Readonly<Record<string, readonly string[]>>, opts?: {
    maxLines?: number;
    maxChars?: number;
}): string[];
type MonthRepeat = {
    repeat: false;
} | {
    repeat: true;
    kind: 'asset' | 'content' | 'idea';
    otherId: string;
    reason: string;
};
/** Rob 12/3: image+text may come back on the same platform after this many days. */
declare const RECYCLE_MIN_DAYS = 90;
/** Rob 12/3: recycled image+text is a mix-in, about 1 in 4 of a channel's feed posts per month. */
declare const RECYCLE_MAX_SHARE = 0.25;
/** A Short / video post (made, or waiting for its render). Everything else is image+text. */
declare function isVideoPost(post: MonthFillPost): boolean;
/**
 * Does `candidate` repeat something already live on its own channel? Posts on other channels never
 * count (reuse across platforms is allowed). Rob 12/3: "we def cant reuse videos but image+text we
 * could mix in old posts every 90 days":
 * - a video (Short) never runs twice on one platform: the same file, copy or idea at any time;
 * - image+text: the same image or copy only once `minDays` (90) have passed since it last ran there;
 * - any post: the same image, copy or idea not twice in one month.
 */
declare function monthRepeatOnPlatform(candidate: MonthFillPost, existing: readonly MonthFillPost[], opts?: {
    timeZone?: string;
    minDays?: number;
}): MonthRepeat;
/** PLAT-905: the ideas (in words) live on other channels the same day as `candidate`, for a re-draft's must-avoid list. */
declare function dayIdeasOnOtherChannels(candidate: MonthFillPost, existing: readonly MonthFillPost[], opts?: {
    timeZone?: string;
}): string[];
/** The check id a same-day cross-channel topic hold carries (PLAT-905). */
declare const DAY_REPEAT_TOPIC_CHECK = "day.repeat-topic";
type DayTopicRepeat = {
    repeat: false;
} | {
    repeat: true;
    otherId: string;
    otherChannel: string;
    reason: string;
};
/**
 * PLAT-905 (RCG 12/4: a LinkedIn image post at 9:30 and a YouTube Short at noon, both "The Work You
 * Already Do"): is the candidate's topic already going out on ANOTHER channel the same day (brand
 * time zone) as a different asset?
 *
 * One asset a day posted to every channel of its type is the plan, not a repeat: placements of the
 * same Short pack, feed pack or lane reuse (the same file or the same pack ids) never count. What
 * is blocked is a second, separately made post on the same idea that day. The next day is free
 * (monthRepeatOnPlatform still keeps an idea off its own channel for the month).
 */
declare function dayTopicRepeatAcrossChannels(candidate: MonthFillPost, existing: readonly MonthFillPost[], opts?: {
    timeZone?: string;
}): DayTopicRepeat;
/** Engagement score of a post where the data exists (ai_meta.engagement or ai_meta.metrics), else null. */
declare function postEngagement(post: MonthFillPost): number | null;
/**
 * Every master asset is UNIQUE (newly made, fanned out the same day to every platform of its type)
 * or RECYCLED (drawn from earlier collateral instead of producing new). Stored as
 * ai_meta.assetOrigin, with ai_meta.recycledFrom = the original asset's post id when recycled.
 */
type AssetOrigin = 'unique' | 'recycled';
/** The days that must pass before collateral may be recycled (Rob 12/3: "from day 90 on"). */
declare const RECYCLE_WINDOW_DAYS = 90;
/** A post's origin: its stored label, else recycled when it points at an original, else unique. */
declare function assetOriginOf(p: Pick<MonthFillPost, 'aiMeta'>): {
    assetOrigin: AssetOrigin;
    recycledFrom?: string;
};
/**
 * PLAT-861: may `candidate` (earlier collateral) be recycled onto `channel` at `at`?
 * - Day 90 on: the brand has live posts at least RECYCLE_WINDOW_DAYS old (before then, all unique).
 * - The candidate is published and was first run at least RECYCLE_WINDOW_DAYS before `at`.
 * - Image+text: its image and copy have not run on `channel` in the last RECYCLE_WINDOW_DAYS.
 * - Video: it has NEVER run on `channel` (videos never repeat on one platform).
 */
declare function recycleEligibility(input: {
    candidate: MonthFillPost;
    channel: string;
    at: string | Date;
    posts: readonly MonthFillPost[];
    days?: number;
}): {
    ok: true;
} | {
    ok: false;
    reason: string;
};
type AssetOriginCounts = Record<'short' | 'image' | 'long', {
    unique: number;
    recycled: number;
}>;
/**
 * PLAT-861 for the calendar (PLAT-859): unique versus recycled MASTER assets by type in a month
 * (placements that reuse a master are not counted again). `month` is YYYY-MM (New York).
 */
declare function assetOriginCounts(posts: readonly MonthFillPost[], month: string, timeZone?: string): AssetOriginCounts;
/**
 * PLAT-861: unique vs recycled masters by type from planned rows (monthPlanRows): a new asset is a
 * UNIQUE master; a recycled slot is a RECYCLED one; reused placements are not masters.
 */
declare function planAssetOriginCounts(rows: readonly MonthFillRow[]): AssetOriginCounts;
/** One line for the plan output: unique vs recycled by type. */
declare function assetOriginLine(c: AssetOriginCounts): string;
type RecyclePick = {
    slot: FeedSlotLike;
    slotKey: string;
    channel: string;
    original: MonthFillPost;
    /** The root post (a recycled post points at what it was recycled from). */
    originalId: string;
    lastRunAt: string;
    daysSince: number;
    engagement: number | null;
};
type RecycleOpts = {
    minDays?: number;
    /** Share of a channel's feed posts per month (default RECYCLE_MAX_SHARE, about 1 in 4). */
    maxShare?: number;
    /** Per channel override of maxShare (a brand may set 0 to turn a channel off). */
    maxShareByChannel?: Readonly<Record<string, number>>;
    engagement?(post: MonthFillPost): number | null;
    timeZone?: string;
};
/**
 * Rob 12/3: which open image+text slots get an old published post again, on the SAME channel, as a
 * mix-in. A post qualifies once `minDays` (90) have passed since its image or copy last ran on that
 * channel; at most about `maxShare` (1 in 4) of the channel's feed posts in a month are recycled
 * (live recycled posts count). Best engagement first where the data exists, then the oldest run.
 * Videos are never recycled.
 */
declare function planRecycle(slots: readonly FeedSlotLike[], posts: readonly MonthFillPost[], opts?: RecycleOpts): RecyclePick[];
type MonthFillRow = {
    brand: string;
    channel: string;
    /** A planned slot (counted once per channel). */
    slot?: boolean;
    generated?: boolean;
    /** A new asset (image or video) is made for this placement. */
    newAsset?: boolean;
    /** The asset was made for another channel and reused here. */
    reused?: boolean;
    /** Rob 12/3: an old published image+text post (90+ days) run again on the same channel. */
    recycled?: boolean;
    /** PLAT-861: what the placement carries (planned rows): a Short, an image+text or a long video. */
    assetType?: 'short' | 'image' | 'long';
    /** PLAT-845: 'queued' = the video render is on the render queue; preflight runs when it is made. */
    outcome?: 'scheduled' | 'held' | 'error' | 'skipped' | 'planned' | 'queued';
    failedChecks?: readonly string[];
    /** PLAT-836 source mix: where the post's image came from (own, unsplash, ai, recycled). */
    imageSource?: ImageMixSource;
};
type MonthFillChannelSummary = {
    slots: number;
    generated: number;
    newAssets: number;
    reused: number;
    recycled: number;
    passed: number;
    held: number;
    errors: number;
    reasons: Array<{
        checkId: string;
        n: number;
    }>;
    /** PLAT-845: drafts waiting on the render queue (set only when there are any). */
    queued?: number;
    /** PLAT-836 source mix: image posts by source (set only when any row carries one). */
    imageSources?: Partial<Record<ImageMixSource, number>>;
};
declare function summarizeMonthFill(rows: readonly MonthFillRow[]): Record<string, Record<string, MonthFillChannelSummary>>;
declare function renderMonthFill(rows: readonly MonthFillRow[], opts: {
    applied: boolean;
    title?: string;
}): string;
/**
 * Plan rows from open cadence slots (planFillFromOpenSlots output): one row per channel per slot.
 * A pack slot (one Short for several channels) counts as reused on every channel after the first.
 * With `feedReuse`, image+text slots are grouped by planFeedPacks: the pack master is a new asset,
 * every sibling a reused placement.
 */
declare function monthPlanRows(brand: string, slots: ReadonlyArray<{
    channels: readonly string[];
    pack?: boolean;
    kind?: string;
    dayKey?: string;
    scheduledAt?: string | Date;
    week?: string;
}>, opts?: {
    feedReuse?: boolean;
    maxDaysApart?: number;
    recycledSlotKeys?: ReadonlySet<string>;
}): MonthFillRow[];
/**
 * --plan: what preflight is expected to say, per channel. Reused placements are shaped to the
 * channel's rules before preflight (see expectedFeedPreflight); vision and brand-word checks read
 * the real copy and image, so --apply decides them. Drafts already waiting in the window report
 * their stored preflight record (ai_meta.preflight).
 */
declare function renderMonthFillPreflightPlan(rows: readonly MonthFillRow[], opts?: {
    noEmojiChannels?: readonly string[];
    bannedWords?: readonly string[];
    vision?: boolean;
    waiting?: ReadonlyArray<{
        channel: string;
        aiMeta?: Record<string, unknown> | null;
    }>;
}): string;
/**
 * A word a brand allows only sparingly (AuraFlux 12/3: "viral" at most about 1 in 5 posts per
 * channel per month, never as a promise, no #viral). Counted per channel per month over live posts
 * plus what the run schedules. `prompt` and `avoid` go to the generator (the Fill desk direction).
 */
type MonthWordRule = {
    word: string;
    /** Share of a channel's posts in the month that may use the word (0.2 = 1 in 5). */
    maxShare: number;
    /** Generator guidance, for example 'Use "viral" sparingly, never as a promise.' */
    prompt: string;
    /** Phrases the generator must not write (also guarded literally by the brand writer). */
    avoid?: readonly string[];
};
declare function wordUsed(text: string | null | undefined, word: string): boolean;
/** How many posts on a channel in a month may use the word, for `total` posts there ("roughly"). */
declare function monthWordAllowance(total: number, rule: Pick<MonthWordRule, 'maxShare'>): number;
type MonthWordBudgetRow = {
    channel: string;
    month: string;
    live: number;
    planned: number;
    used: number;
    allowed: number;
    left: number;
};
/**
 * --plan: per channel and month, live posts (scheduled, publishing, published), planned slots, how
 * many live posts already use the word, and how many more may.
 */
declare function monthWordBudget(posts: readonly MonthFillPost[], planned: ReadonlyArray<{
    channel: string;
    scheduledAt?: string | Date | null;
}>, rule: MonthWordRule, opts?: {
    timeZone?: string;
}): MonthWordBudgetRow[];
declare function renderMonthWordBudget(rows: readonly MonthWordBudgetRow[], rule: MonthWordRule): string;
/** The part of a preflight record (@hskrg/preflight PreflightRecord) the month filler reads. */
type MonthFillPreflightRecord = {
    status: string;
    review?: Array<{
        checkId: string;
        title?: string;
        whyFailed?: string;
        whatItTakes?: {
            criteria?: string;
            manualFix?: string;
        };
    }>;
    howToPass?: string[];
};
/**
 * The hold note for a failed preflight: per failing check, what is wrong, then how to pass. The
 * how-to-pass line alone reads like a pass ("Render version current: The video was made with the
 * current render version."), so it never stands on its own.
 */
declare function preflightHoldReason(record: MonthFillPreflightRecord | null | undefined): string;
/** The desk store calls the month filler needs (createSocialStore shape). */
type MonthFillStore = {
    listSocialPosts(workspaceId: string, limit?: number): Promise<MonthFillPost[]>;
    getSocialPost(workspaceId: string, id: string): Promise<MonthFillPost | null>;
    runSocialPreflight(workspaceId: string, id: string, o: {
        stage: 'approve';
        hooks?: unknown;
    }): Promise<{
        record: MonthFillPreflightRecord;
    } | null>;
    approveSocialPost(workspaceId: string, id: string, by: string): Promise<boolean>;
    setSocialPostAiMeta(workspaceId: string, id: string, meta: Record<string, unknown>): Promise<unknown>;
    /** Optional: lets a word over its monthly share be dropped from the copy instead of holding the post. */
    updateSocialPost?(workspaceId: string, id: string, input: Record<string, unknown>): Promise<boolean>;
    /** Optional: frees a held repeat's slot so it can be drafted again (redraftRepeats). */
    cancelSocialPost?(workspaceId: string, id: string): Promise<boolean>;
};
type MonthFillRunDeps = {
    brand: string;
    workspaceId: string;
    /** Last day (YYYY-MM-DD, brand time zone). */
    through: string;
    store: MonthFillStore;
    /**
     * The brand's Fill desk (generation.desk 'fill'), one chunk per call. `skipSlotKeys` (feedSlotKey /
     * fillSlotKey) are open image slots it must leave alone: feed reuse fills them from a pack master.
     */
    fill(opts: {
        mediaKind: 'image' | 'video';
        sprint: true;
        through: string;
        cursor?: number;
        skipSlotKeys?: readonly string[];
        /** Generator guidance from wordRules (the brand passes it as its Fill direction). */
        guidance?: {
            prompts: string[];
            mustAvoid: string[];
        };
        /**
         * PLAT-772 re-draft of a held repeat: per channel, the ideas (in words) already used there this
         * month, plus every video idea that ever ran there for a Short. The Fill desk picks a topic that
         * is not among them (pickTopicAvoiding) and leaves the slot open when none is left.
         */
        avoidIdeas?: Record<string, string[]>;
        /**
         * PLAT-798: per channel, the channel spec as generator direction (hard requirements and
         * must-avoid lines, channelSpecPrompt). The brand passes it into the writer before it writes.
         */
        channelRules?: Record<string, {
            mustSay: string[];
            mustAvoid: string[];
        }>;
        /** PLAT-798: re-draft with no topic left: propose fresh ideas (freshIdeaPool) past the topic list. */
        freshIdeas?: boolean;
        /**
         * PLAT-836: the brand's whole idea pool (buildIdeaPool), on every pass. The Fill desk gives each
         * open slot an idea with planIdeasForSlots (its channel's ideas this month, and within 90 days
         * when anything else is left, are excluded up front), instead of cycling a short topic list.
         */
        ideaPool?: readonly string[];
        /**
         * PLAT-772: 1 on the first pass. 2 and 3 retry the open slots the desk refused (skipped) earlier
         * in this run: the brand tries them now, with no backoff from an earlier run or chunk, and with
         * different media (the next stills in its rotation, attempt - 1 sets on).
         */
        attempt?: number;
    }): Promise<{
        drafted?: number;
        skipped?: number;
        done?: boolean;
        cursor?: number;
        note?: string;
    }>;
    /** Image+text reuse across feed channels (Rob 12/3). Without it every feed slot gets its own image. */
    feedReuse?: MonthFeedReuseDeps;
    /**
     * PLAT-836: the brand's idea pool (buildIdeaPool over its kit, catalog, blog, seasonal and local
     * angles). With it the fill reports capacity per channel before it drafts (ideaPoolCapacity) and
     * passes the pool to every Fill desk call (ideaPool).
     */
    ideaPool?(): Promise<ReadonlyArray<string | PoolIdea>>;
    /** PLAT-836: the open slots the capacity check counts (default feedReuse.slots: image+text). */
    ideaSlots?(): Promise<IdeaSlot[]>;
    /** PLAT-836: a channel whose pool is short of its open slots (the brand files its rolling preflight card). */
    onIdeaShortfall?(rows: IdeaCapacityRow[]): unknown;
    /**
     * PLAT-836 follow-up: the image counterpart (imagePoolCapacity over the brand's image pool and
     * open image+text slots). Logged before drafting; a row with shortfall > 0 goes to onImageShortfall.
     */
    imageCapacity?(): Promise<ImageCapacityRow[]>;
    /** PLAT-836 follow-up: a channel whose image pool is short (the brand files month.image-capacity). */
    onImageShortfall?(rows: ImageCapacityRow[]): unknown;
    /**
     * PLAT-772: open image slots the Fill desk refused in this run (no image could be made, writer
     * refused, duplicate topic) are tried again in the same run, up to this many more times (default 2,
     * at most 2), each with `attempt` raised so the brand picks different stills and fresh ideas.
     */
    retryRefusedSlots?: number;
    /**
     * Rob 12/3: mix old published image+text posts (90+ days since they last ran there) back into
     * their own channel, about 1 in 4 feed slots a month. Off without it. Videos are never recycled.
     */
    recycle?: MonthRecycleDeps;
    /** Words the brand uses only sparingly, counted per channel per month (AuraFlux: viral). */
    wordRules?: readonly MonthWordRule[];
    /**
     * PLAT-772: size every image+text placement (pack masters, fresh drafts, waiting drafts, recycled
     * and reused posts) to its channel's exact canvas before preflight: kept when it already fits,
     * a screenshot or gallery still refit (framed on the canvas, never cover-cropped), any other image
     * padded (conformReusedFeedImage). Defaults to feedReuse.conformImage. Preflight's own vision
     * checks (image.matches-caption, image.current-ui) then read the sized file.
     */
    conformFeedImage?(id: string): Promise<{
        ok: boolean;
        error?: string;
        action?: string;
    }>;
    /**
     * PLAT-772: a draft held as a month repeat (month.repeat-idea / -asset / -content) is cancelled and
     * its slot drafted again by the Fill desk with the ideas already used as must-avoid, up to this
     * many different times (at most 3) before it is held. Needs store.cancelSocialPost. 0 / unset: off.
     */
    redraftRepeats?: number;
    /**
     * PLAT-772: a draft whose video remake fails a hard guard (Staff screens in a marketing render, a
     * voice other than Rob-HSKRG, a pre-render validation fail) or whose video is older than the
     * current render version is cancelled with that reason (ai_meta.monthFillCancel) and its slot
     * drafted fresh by the Fill desk, up to this many times (at most 3), each time avoiding the ideas
     * already tried there. Needs store.cancelSocialPost. 0 / unset: off.
     */
    redraftFailedRemakes?: number;
    /**
     * PLAT-772: feed channels whose image+text drafts must carry an image (PLAT-833 default: the spec's
     * imageRequiredChannels, else Facebook, Instagram, LinkedIn and Google Business). A
     * draft there with neither image nor video gets its feed pack master's image, else ensureImage (a
     * still generated or picked for that post), else it is held as media.required. Never sent text-only.
     */
    imageRequiredChannels?: readonly string[];
    /**
     * Give a draft on an image-required channel an image (the brand's gallery pick or image generator).
     * PLAT-772: `excludeSources` are the image sources the channel may not use at the slot
     * (imageSourcesUsedOnChannel: this month, within 90 days, and stills a re-draft already tried), so
     * the brand rotates through its gallery. `replace` swaps an image the draft already has (a month
     * repeat, or an AI image on a channel whose spec allows only gallery stills and screenshots);
     * `allowAi` is false when the channel spec does not allow AI images.
     */
    ensureImage?(post: MonthFillPost, opts?: {
        excludeSources?: readonly string[];
        replace?: boolean;
        reason?: string;
        allowAi?: boolean;
    }): Promise<{
        ok: boolean;
        error?: string;
    }>;
    /**
     * PLAT-798: the brand's channel spec rules. With it the Fill desk gets each channel's spec as
     * direction (channelRules), every draft is self-checked against its spec before preflight (a fail
     * is re-drafted differently, up to redraftRepeats times, with the problems as must-avoid), and a
     * preflight fail on a draft that passed its self-check is logged as a spec gap.
     */
    spec?: ChannelSpecBrand;
    /** PLAT-798: attach a YouTube thumbnail (16:9, 2 MB or less) when the spec needs one and the draft has none. */
    makeThumbnail?(post: MonthFillPost): Promise<{
        ok: boolean;
        error?: string;
    }>;
    /** Make video for a draft that needs one; pack siblings get the same file (the desk's Make video). */
    renderVideo?(id: string): Promise<{
        ok: boolean;
        error?: string;
    }>;
    /**
     * PLAT-845: put the render on the shared render queue instead of making it inline (renders are
     * slow; the fill moves on). Called once per pack with the master and its siblings; the drafts come
     * back `queued` and the queue worker runs their preflight when the file is made
     * (finishRenderedPosts). Wins over renderVideo when both are set.
     */
    enqueueRender?(master: MonthFillPost, siblings: readonly MonthFillPost[]): Promise<{
        ok: boolean;
        jobId?: string;
        error?: string;
    }>;
    /**
     * PLAT-845: video lanes the brand has no maker for (Facebook / LinkedIn / Google Business short,
     * TikTok long) reuse that week's Short (planShortLaneReuse): the video on Facebook and LinkedIn,
     * the cover still on Google Business, the week's long video (else a Short new to TikTok) on
     * TikTok long. Never the same video twice on one platform.
     */
    laneReuse?: {
        /** Open video slots with no maker on this brand, through the date. */
        slots(): Promise<LaneSlotLike[]>;
        /** Create the lane draft (format short / video for the video, feed for a cover still). */
        createDraft(input: Omit<Parameters<MonthFeedReuseDeps['createDraft']>[0], 'format'> & {
            format: 'feed' | 'short' | 'video';
        }): Promise<{
            id: string;
        } | null>;
        /** Optional own copy for the lane (the brand writer). '' / null keeps the Short's copy, adapted. */
        writeCopy?(input: {
            channel: string;
            master: MonthFillPost;
        }): Promise<string | null>;
        noEmojiChannels?: readonly string[];
        /** Days either side of the week to look for a Short when the week has none (default 0). */
        spillDays?: number;
        /** PLAT-861: 'day' (default: that day's Short, the by-day model) or 'week' (11/26 cadence). */
        match?: 'day' | 'week';
    };
    /**
     * PLAT-845 finish mode (the render queue worker): no Fill, no reuse, no renders; the given drafts
     * (their video now made) get the repeat check, spec check, preflight with the 3 retries and
     * approve on pass, like any fill draft. Re-drafts are off in this mode.
     */
    finishOnly?: readonly string[];
    /** The desk's preflight retry hooks (3 different retries). */
    hooks?(): unknown;
    /** Extra Approve checks the desk route runs (for example a clipped picture). '' = fine. */
    approveProblem?(post: MonthFillPost): string;
    /** Hand an approved post to Buffer when its channel is on Buffer (goes through the send gate). */
    handoff?(post: MonthFillPost): Promise<{
        sent?: boolean;
        held?: boolean;
        reason?: string;
    } | unknown>;
    approver?: string;
    timeZone?: string;
    maxChunks?: number;
    /**
     * Also take drafts already sitting in the window (made by an earlier Fill, not yet approved): they
     * hold their slots, so they get the same repeat check, preflight retries and approve-on-pass.
     */
    includeWaitingDrafts?: boolean;
    now?: Date;
    log?(line: string): void;
};
type MonthFeedReuseDeps = {
    /** Open image+text slots through the date (the Fill desk's own planner: planFillFromOpenSlots mediaKind 'image'). */
    slots(): Promise<FeedSlotLike[]>;
    /** Create the reused placement as a Draft (the desk store's createSocialPost). */
    createDraft(input: {
        channel: string;
        format: 'feed';
        caption: string;
        title: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        visibility: 'public';
        scheduledAt: string;
        aiMeta: Record<string, unknown>;
    }): Promise<{
        id: string;
    } | null>;
    /** Give the placement its channel's exact size from the master (conformReusedFeedImage). */
    conformImage(id: string): Promise<{
        ok: boolean;
        error?: string;
        action?: string;
    }>;
    /**
     * Optional: write the channel's own copy about the master's point and image (the brand writer
     * with its guards). '' or null keeps the master copy. adaptFeedCopy always runs after it.
     */
    writeCopy?(input: {
        channel: string;
        topic: string;
        master: MonthFillPost;
        slot: FeedSlotLike;
    }): Promise<string | null>;
    noEmojiChannels?: readonly string[];
    maxDaysApart?: number;
};
type MonthRecycleDeps = RecycleOpts & {
    /** Open image+text slots (default feedReuse.slots). */
    slots?(): Promise<FeedSlotLike[]>;
    /** Create the recycled post as a Draft (default feedReuse.createDraft). */
    createDraft?: MonthFeedReuseDeps['createDraft'];
    /** Optional light copy refresh (same point, same image). '' or null keeps the original copy. */
    refreshCopy?(input: {
        channel: string;
        original: MonthFillPost;
        slot: FeedSlotLike;
    }): Promise<string | null>;
    noEmojiChannels?: readonly string[];
};
type MonthFillDetail = MonthFillRow & {
    id: string;
    scheduledAt?: string | null;
    reason?: string;
    feedPackId?: string;
    /** PLAT-772: the held repeat this draft replaced, and which re-draft (1 to 3) made it. */
    redraftOf?: string;
    redraftAttempt?: number;
    /** PLAT-798: preflight checks that failed although the self-check against the spec passed. */
    specGaps?: string[];
};
/** PLAT-772: a Make video error from a hard guard. Making the same draft again fails the same way. */
declare const HARD_REMAKE_GUARD: RegExp;
/**
 * Fill every open slot through `through` with the brand's Fill desk, then for each new draft: make
 * its video (once per pack; siblings reuse it), refuse a repeat on its own channel this month, size
 * an image+text placement to its channel, run preflight with the 3 different retries, and approve
 * only a pass. A fail stays a Draft with its record (why it failed, how to pass). With
 * `redraftRepeats`, a held repeat is drafted again (up to 3 different ideas) before it is held.
 * Returns one row per slot.
 */
declare function runMonthFill(deps: MonthFillRunDeps): Promise<MonthFillDetail[]>;
/**
 * PLAT-845: the render queue's finish step. The drafts (a pack whose video is now made, and its
 * lane-reuse placements) go through the month fill's own checks: repeat on the platform, the spec
 * self-check, preflight with the 3 different retries, approve only a pass, then the Buffer handoff.
 * Nothing is drafted or rendered.
 */
declare function finishRenderedPosts(deps: MonthFillRunDeps, postIds: readonly string[]): Promise<MonthFillDetail[]>;

declare const UNSPLASH_NOT_CONFIGURED = "Unsplash is not configured in this environment.";
type UnsplashOrientation = 'squarish' | 'portrait' | 'landscape';
type UnsplashImageSpec = {
    role: 'media' | 'cover';
    width: number;
    height: number;
    orientation: UnsplashOrientation;
    label: string;
};
/** Orientation Unsplash should favour for a target size. */
declare function unsplashOrientation(width: number, height: number): UnsplashOrientation;
type UnsplashSpecResult = {
    ok: true;
    spec: UnsplashImageSpec;
} | {
    ok: false;
    error: string;
};
/**
 * Picked-image size for a brand Staff post: the exact registry image size for the channel (for a
 * joined channel, the size every network accepts). Image posts only; brand video posts get their
 * frames from Make video.
 */
declare function unsplashImageSpec(input: {
    channel: string;
    format: string;
    linkUrl?: string | null;
}): UnsplashSpecResult;
/** Unsplash asks apps to put utm_source=<app name>&utm_medium=referral on photographer and photo links. */
declare function unsplashUtm(url: string, utmSource: string): string;
declare function unsplashSearchUrl(query: string, orientation: UnsplashOrientation, page?: number): string;
/** The photo at exactly the spec size, attention-weighted crop, as JPG. No text is added. */
declare function unsplashCropUrl(rawUrl: string, spec: Pick<UnsplashImageSpec, 'width' | 'height'>): string;
/** What the client sees for one result. No key, no API URL that needs the key. */
type UnsplashResult = {
    id: string;
    thumb: string;
    width: number;
    height: number;
    alt: string;
    photographer: string;
    profileUrl: string;
    photoUrl: string;
};
declare function mapUnsplashResults(json: unknown, utmSource: string): UnsplashResult[];
/** One photo by id, for the pick step (raw URL and download_location stay on the server). */
declare function unsplashPhotoUrl(id: string): string | null;
declare function pickedUnsplashPhoto(json: unknown, utmSource: string): {
    raw: string;
    downloadLocation: string;
    result: UnsplashResult;
} | null;
/** Plain message for an Unsplash HTTP status. Never includes the key or the request URL. */
declare function unsplashErrorMessage(status: number): string;
/** Saved with the post (PLAT-475): who took the photo and where it came from. */
type ImageCredit = {
    source: 'unsplash';
    photoId: string;
    photographer: string;
    profileUrl: string;
    photoUrl: string;
};
declare function readImageCredit(value: unknown): ImageCredit | null;
/** The caption only changes when the operator ticks Add photo credit. */
declare function withPhotoCredit(caption: string, credit: ImageCredit | null, add: boolean): string;
type Fetch = typeof fetch;
type UnsplashCallError = {
    ok: false;
    status: number;
    error: string;
};
/** Search (server only). The key goes in the Authorization header and nowhere else. */
declare function unsplashSearch(input: {
    key: string;
    query: string;
    spec: UnsplashImageSpec;
    page?: number;
    utmSource: string;
    fetchImpl?: Fetch;
}): Promise<{
    ok: true;
    results: UnsplashResult[];
} | UnsplashCallError>;
/**
 * Pick (server only): read the photo, hit its download_location once (Unsplash download tracking;
 * a failure there warns but does not block), and download it cropped to the spec. The caller
 * stores the bytes with its own media store after its strict conform.
 */
declare function unsplashPick(input: {
    key: string;
    photoId: string;
    spec: UnsplashImageSpec;
    utmSource: string;
    fetchImpl?: Fetch;
    /** Called once per pick with whether tracking succeeded. Never given the key or a URL. */
    onTracked?: (info: {
        photoId: string;
        ok: boolean;
    }) => void;
}): Promise<{
    ok: true;
    bytes: Buffer;
    credit: ImageCredit;
    warning?: string;
} | UnsplashCallError>;

type PoolImageSource = 'site' | 'gallery' | 'staff_screenshot' | 'recycled' | 'unsplash';
type PoolImage = {
    /** The source still (https). Its imageSourceKey is what the 90-day rule matches. */
    url: string;
    alt: string;
    source: PoolImageSource;
    /** Words the still is about (alt, page path, gallery keywords, the Unsplash query). */
    keywords: string[];
    width?: number;
    height?: number;
    /** The page the still was found on (site photos, screenshots). */
    page?: string;
    /** A UI screen with its own text: framed on the canvas, never cover-cropped. */
    hasOwnText?: boolean;
    /**
     * What the post's ai_meta carries when it gets this still (imageSource, imageSourceUrl, imageAlt,
     * galleryUrl, imageCredit, sitePage, recycledImageFrom, imagePool). image.gallery-confirmed
     * passes on the https imageSourceUrl.
     */
    provenance: Record<string, unknown>;
    /** Unsplash only (server side): the photo id for unsplashPick, which tracks the download. */
    unsplash?: {
        photoId: string;
        downloadLocation: string;
        raw: string;
        query: string;
    };
    /** Recycled only: the post it last ran on. */
    recycledFrom?: {
        postId: string;
        channel: string;
        at: string | null;
    };
};
/** Lower-case content words (3+ letters, simple plural folded, no stop words). */
declare function poolWords(text: unknown): string[];
/**
 * PLAT-900 / 901: words that say nothing about what a picture should show. "The Work You Already
 * Do" is all of these, which is how an unused gym photo was attached to it (RCG LinkedIn, 12/4).
 * They never count as a match between a still and a caption, and never make a stock search.
 */
declare const GENERIC_POOL_WORDS: ReadonlySet<string>;
/** The words of a text that can describe a picture (poolWords without generic words and numbers). */
declare function poolContentWords(text: unknown): string[];
/** A gallery catalog item (galleryCatalogFor) as a pool still. Staff and portal screens are screenshots. */
declare function poolImageFromGallery(item: {
    url: string;
    alt?: string;
    page?: string;
    group?: string;
    keywords?: readonly string[];
}): PoolImage | null;
/** One cached site photo (site-image-crawl) as a pool still. */
declare function poolImageFromSite(img: {
    url: string;
    alt?: string;
    page?: string;
    width?: number;
    height?: number;
    crawledAt?: string;
}): PoolImage | null;
/**
 * Stills from the workspace's own past image+text posts (Rob: "recycle past images used for previous
 * posts"). Only the source still a post was built from (imageSourceUrl, galleryUrl or
 * imageOriginalUrl), never its finished picture (that carries the old headline). Videos never.
 * Newest use first, one item per still, with the post's provenance and topic words.
 */
declare function recycledPoolImages(posts: readonly MonthFillPost[]): PoolImage[];
/**
 * The Unsplash search for a post: the brand's industry, then the content words of its title, then
 * content words from its caption BODY, then the city when not already named. "Junk car removal" +
 * Calgary gives "junk car removal calgary"; at most 8 words (Unsplash matches better short).
 *
 * PLAT-901: the query used to come from the title alone, so "The Work You Already Do" searched
 * "work already" and got a gym. Generic words (GENERIC_POOL_WORDS) are never search words. Body
 * words fill in what the title does not say: the ones used most, longer words first on a tie. When a
 * title or body was given and neither has a content word, the query is refused ('' is returned)
 * rather than sent as generic words or as the industry alone.
 */
declare function unsplashQueryForPost(input: {
    topic?: string | null;
    body?: string | null;
    industry?: string | null;
    city?: string | null;
}): string;
/** PLAT-901: true when a search string says nothing a picture could show (empty or only generic words). */
declare function isGenericImageQuery(query: unknown): boolean;
/**
 * Unsplash search results as pool stills (server side). The still's URL is the photo's hotlinkable
 * images.unsplash.com raw URL (Unsplash API guidelines: use their URLs; the pick then hits the
 * download_location once through unsplashPick). The credit (photographer, profile and photo links
 * with utm_source) is stored as provenance (imageCredit).
 */
declare function poolImagesFromUnsplash(json: unknown, input: {
    utmSource: string;
    query: string;
}): PoolImage[];
/** Search Unsplash for pool stills (server only; the key goes in the header and nowhere else). */
declare function unsplashPoolSearch(input: {
    key: string;
    query: string;
    orientation: UnsplashOrientation;
    utmSource: string;
    page?: number;
    fetchImpl?: typeof fetch;
}): Promise<{
    ok: true;
    images: PoolImage[];
} | {
    ok: false;
    error: string;
}>;
type ImagePoolKind = 'brand' | 'client';
type ImagePoolSources = {
    kind: ImagePoolKind;
    /** Brands: the gallery catalog (site, demo and Staff example screens). Clients: their client_site shots. */
    gallery?: ReadonlyArray<{
        url: string;
        alt?: string;
        page?: string;
        group?: string;
        keywords?: readonly string[];
    }>;
    /** The brand's or client's cached public site photos (site-image-crawl). */
    sitePhotos?: ReadonlyArray<{
        url: string;
        alt?: string;
        page?: string;
        width?: number;
        height?: number;
        crawledAt?: string;
    }>;
    /** The workspace's posts (clients: their past stills are recycled). */
    posts?: readonly MonthFillPost[];
    /** Stills already fetched from Unsplash for this run (poolImagesFromUnsplash). */
    unsplash?: readonly PoolImage[];
    /**
     * Matched on URL, alt and page: never in the pool (Pavilion: Staff-internal screens; AuraFlux:
     * screens older than the current UI). The channel spec's bannedSources.
     */
    bannedSources?: ReadonlyArray<{
        pattern: RegExp;
        reason?: string;
    }>;
    /** Clients recycle their own past stills (default on for clients, off for brands). */
    recycle?: boolean;
};
/** Every still a brand or client may use, deduped by imageSourceKey, own stills first. */
declare function buildImagePool(src: ImagePoolSources): PoolImage[];
/** The channel's feed canvas (spec registry), or null when it takes any size. */
declare function channelCanvas(channel: string): {
    width: number;
    height: number;
} | null;
/** 0 to 1: how well a still fits a canvas. Refit frames any still; a close aspect and no upscale read best. Unknown size: 0.5. */
declare function poolAspectFit(img: Pick<PoolImage, 'width' | 'height'>, canvas: {
    width: number;
    height: number;
} | null): number;
/** How many of the idea's words the still is about. */
declare function poolRelevance(img: Pick<PoolImage, 'keywords'>, topic: string | null | undefined): number;
/**
 * PLAT-900: a word's stem for matching a caption to a picture: "towing" and "tow", "flooring" and
 * "floors", "recorded" and "recording" are the same subject. Light on purpose (endings only), so
 * unrelated words do not collapse together.
 */
declare function poolStem(word: string): string;
/** PLAT-900: sources that are not the brand's own pictures, so they must be about the caption. */
declare const RELEVANCE_FLOOR_SOURCES: ReadonlySet<PoolImageSource>;
/**
 * PLAT-900 relevance floor. A stock or recycled still may be used only when its keywords share a
 * content word with the caption BODY (the title alone when no body was given); a stock photo is
 * judged by its own description, never by the words it was searched with. Returns null when
 * the still may be used, else why not. With no caption at all there is nothing to judge, so the
 * still is allowed (plan-time capacity counts with no ideas yet). The brand's own stills are not
 * floored: they are the brand's pictures whatever the caption says.
 */
declare function poolRelevanceProblem(img: Pick<PoolImage, 'keywords' | 'source'> & {
    alt?: string;
}, caption: {
    topic?: string | null;
    body?: string | null;
}): string | null;
type RankedPoolImage = PoolImage & {
    rank: {
        unused: boolean;
        lastUsedAt: string | null;
        relevance: number;
        fit: number;
        channelsThisMonth: number;
    };
};
type RankImagePoolOpts = {
    channel: string;
    at: string | Date | null | undefined;
    posts: readonly MonthFillPost[];
    /** The post's idea or caption (relevance). */
    topic?: string | null;
    /** PLAT-900: the caption body. Stock and recycled stills must match its content words. */
    body?: string | null;
    /** PLAT-900: false turns the relevance floor off (default on). */
    relevanceFloor?: boolean;
    /** PLAT-900: called for each still the relevance floor left out, with the reason. */
    onRelevanceSkip?: (img: PoolImage, reason: string) => void;
    timeZone?: string;
    minDays?: number;
    /** Image source URLs or keys this pick may not use (a still a retry already tried). */
    exclude?: readonly string[];
    /** false: no still whose provenance is an AI image (a channel whose spec allows only real stills). */
    allowAi?: boolean;
    /** Sources the channel may not take (bannedSources at pick time). */
    bannedSources?: ReadonlyArray<{
        pattern: RegExp;
        reason?: string;
    }>;
    /** Post ids not to count as uses (the draft being re-imaged). */
    excludeIds?: readonly string[];
};
/** The pool for one slot, best first (see the file header). Blocked stills are left out. */
declare function rankImagePool(pool: readonly PoolImage[], opts: RankImagePoolOpts): RankedPoolImage[];
/** The ai_meta a post gets with a pool still (on top of its own meta). */
declare function poolImageMeta(img: PoolImage, at?: Date): Record<string, unknown>;
type ImageSlot = {
    channel: string;
    scheduledAt: string | Date;
    topic?: string | null;
    /** PLAT-900: the caption body, when it is already written. */
    body?: string | null;
};
/**
 * `source` is set when the plan balances sources (opts.mix): 'ai' and a stock 'unsplash' pick have no
 * pool still (image null): the AI maker or an Unsplash search fills them at draft time.
 */
type ImageSlotPick = {
    slot: ImageSlot;
    image: RankedPoolImage | null;
    source?: ImageMixSource;
};
/** Source balancing for planImagesForSlots / imagePoolCapacity (PLAT-836 source mix). */
type ImagePlanMix = {
    policy?: ImageMixPolicy | null;
    /** Unsplash can be searched at draft time (a key is set on the deploy that runs the fill). */
    stock?: boolean;
    /** The channel has an AI image maker and its spec allows AI images. */
    ai?: (channel: string) => boolean;
    /** Sources the channel spec forbids (on top of the policy's). */
    forbidden?: (channel: string) => readonly ImageMixSource[];
};
/**
 * One still per slot, in slot order, each pick counted as a use for the next slots (so two slots
 * on one channel this month never get the same still, and stills spread across channels).
 */
declare function planImagesForSlots(opts: {
    pool: readonly PoolImage[];
    posts: readonly MonthFillPost[];
    slots: readonly ImageSlot[];
    timeZone?: string;
    minDays?: number;
    allowAi?: (channel: string) => boolean | undefined;
    bannedSources?: RankImagePoolOpts['bannedSources'];
    /** PLAT-836 source mix: pick each slot's source from what its channel is short of this month. */
    mix?: ImagePlanMix;
}): {
    picks: ImageSlotPick[];
    shortfall: number;
};
type ImageCapacityRow = {
    channel: string;
    month: string;
    /** Open image+text slots on the channel this month. */
    open: number;
    /** Distinct stills the channel may use at its first open slot (own stills, no stock). */
    available: number;
    /** Of those, stills never used on the channel. */
    fresh: number;
    /** Available stills by source. */
    bySource: Partial<Record<PoolImageSource, number>>;
    /** Open slots the own stills cannot fill without a repeat. */
    ownShortfall: number;
    /** Unsplash fills the rest when it is on (a fresh query per post). */
    stock: boolean;
    /** Open slots left with no still at all. */
    shortfall: number;
    /** PLAT-836 source mix (with opts.mix): the channel's image sources this month so far. */
    mix?: ImageMixCounts;
    /** PLAT-836 source mix: the sources the balanced plan gives the open slots. */
    plannedMix?: ImageMixCounts;
};
/**
 * Before a fill: per channel and month, the distinct stills available against the open image+text
 * slots (the image counterpart of ideaPoolCapacity). `stock` true when Unsplash is configured: a
 * slot the own stills cannot fill gets a fresh Unsplash photo for its idea.
 */
declare function imagePoolCapacity(opts: {
    pool: readonly PoolImage[];
    posts: readonly MonthFillPost[];
    slots: readonly ImageSlot[];
    stock?: boolean;
    timeZone?: string;
    minDays?: number;
    allowAi?: (channel: string) => boolean | undefined;
    bannedSources?: RankImagePoolOpts['bannedSources'];
    /** PLAT-836 source mix: add the month's mix so far and the balanced plan per channel. */
    mix?: ImagePlanMix;
}): ImageCapacityRow[];
/** "google_business 2026-12: 4 open, 9 stills (7 never used there; site 5, recycled 4), own short 0, Unsplash on, short 0". */
declare function imageCapacityLines(rows: readonly ImageCapacityRow[]): string[];
/** The rolling preflight card event for a pool that cannot give every open slot a still (month.image-capacity). */
declare function imageCapacityPreflightEvent(input: {
    brand: string;
    brandLabel?: string;
    rows: readonly ImageCapacityRow[];
    itemUrl?: string;
}): {
    brand: string;
    brandLabel?: string;
    desk: string;
    itemId: string;
    itemTitle: string;
    itemUrl: string;
    checkIds: string[];
    body: string;
    event: 'failed';
} | null;

export { type ImageSlot as $, type AdaptedFeedCopy as A, BANNED_HASHTAGS as B, CHANNEL_SPEC_SHORT_PACE as C, DAY_REPEAT_TOPIC_CHECK as D, type GbpProfileVideoDue as E, FEED_REUSE_CHANNELS as F, GBP_PROFILE_VIDEO_MAX_ATTEMPTS as G, type GbpProfileVideoMeta as H, HARD_REMAKE_GUARD as I, IMAGE_MIX_SOURCES as J, type IdeaCapacityRow as K, type IdeaCatalogItem as L, type IdeaKitLike as M, type IdeaPoolSources as N, type IdeaSlot as O, type PostKeywords as P, type IdeaSource as Q, type ImageCapacityRow as R, type SocialGeneratorHooks as S, type ImageCredit as T, type ImageMixCounts as U, type ImageMixPolicy as V, type ImageMixRule as W, type ImageMixSource as X, type ImagePlanMix as Y, type ImagePoolKind as Z, type ImagePoolSources as _, type PoolImage as a, brandNameCount as a$, type ImageSlotPick as a0, type ImageSourceMixRow as a1, type ImageSourceOrder as a2, type ImageSourceUse as a3, LANE_REUSE_RULES as a4, type LaneMakerProblem as a5, type LaneReuseLeftover as a6, type LaneReuseMode as a7, type LaneReusePick as a8, type LaneSlotLike as a9, type RecycleOpts as aA, type RecyclePick as aB, type RemediatedThumbnail as aC, SEO_PREFLIGHT_CHECKS as aD, type SocialApplyResult as aE, type ThumbnailSharpLike as aF, UNSPLASH_NOT_CONFIGURED as aG, type UnsplashCallError as aH, type UnsplashImageSpec as aI, type UnsplashOrientation as aJ, type UnsplashResult as aK, type UnsplashSpecResult as aL, type UploadReadyThumbnail as aM, YOUTUBE_DESCRIPTION_MIN_WORDS as aN, YOUTUBE_LONG_MIN_SECONDS as aO, YOUTUBE_LONG_MIN_TAGS as aP, YOUTUBE_THUMBNAIL_MAX_BYTES as aQ, YOUTUBE_THUMBNAIL_MIN_WIDTH as aR, type YouTubeThumbnailStep as aS, adaptFeedCopy as aT, addShortsTag as aU, applySocialDirectives as aV, assetOriginCounts as aW, assetOriginLine as aX, assetOriginOf as aY, attachLaneReuseCovers as aZ, avoidIdeasDirection as a_, MONTH_FILL_SPEC_FIELDS as aa, type MixCandidate as ab, type MixPickNote as ac, type MonthFeedReuseDeps as ad, type MonthFillChannelSummary as ae, type MonthFillDetail as af, type MonthFillPost as ag, type MonthFillPreflightRecord as ah, type MonthFillRow as ai, type MonthFillRunDeps as aj, type MonthFillStore as ak, type MonthRecycleDeps as al, type MonthRepeat as am, type MonthWordBudgetRow as an, type MonthWordRule as ao, PREFLIGHT_SPEC_FIELDS as ap, PRIMARY_KEYWORD_CHANNELS as aq, PRIMARY_KEYWORD_WINDOW as ar, type PoolIdea as as, type PoolImageSource as at, RECYCLE_MAX_SHARE as au, RECYCLE_MIN_DAYS as av, RECYCLE_WINDOW_DAYS as aw, RELEVANCE_FLOOR_SOURCES as ax, type RankImagePoolOpts as ay, type RankedPoolImage as az, type AssetOrigin as b, laneFormat as b$, brandNamedCheck as b0, buildIdeaPool as b1, buildImagePool as b2, bulletsOnLines as b3, bulletsOnLinesCheck as b4, cadenceLaneMakerProblems as b5, camelWords as b6, capHashtags as b7, channelCanvas as b8, channelImageSourceMix as b9, hasChapterLines as bA, hasShortsTag as bB, hashtagBannedCheck as bC, hashtagCompoundCheck as bD, hashtagCountCheck as bE, hashtagRangeFor as bF, ideaCapacityLines as bG, ideaCapacityPreflightEvent as bH, ideaKey as bI, ideaPoolCapacity as bJ, imageCapacityLines as bK, imageCapacityPreflightEvent as bL, imageMixCandidates as bM, imageMixRuleFor as bN, imageMixSourceOf as bO, imagePoolCapacity as bP, imageSourceKey as bQ, imageSourceKeysOf as bR, imageSourceMixLines as bS, imageSourceMixRows as bT, imageSourceOrder as bU, imageSourcesUsedOnChannel as bV, inlineBullets as bW, internalJargonCheck as bX, isGenericImageQuery as bY, isVideoPost as bZ, laneDayKey as b_, channelSpecHasField as ba, channelSpecPrompt as bb, chapterBlockFor as bc, checkAgainstChannelSpec as bd, cleanIdeaText as be, compactDirectionLines as bf, dayIdeasOnOtherChannels as bg, dayTopicRepeatAcrossChannels as bh, dedupeLinks as bi, descriptionWords as bj, dropBannedSentences as bk, duplicateLinkCheck as bl, duplicateLinks as bm, emptyMixCounts as bn, expectedFeedPreflight as bo, feedReuseRule as bp, feedSlotKey as bq, findBannedHashtags as br, findBannedPhrases as bs, findCompoundHashtags as bt, finishRenderedPosts as bu, fitYouTubeThumbnail as bv, forbiddenMixSourcesForSpec as bw, formatMediaMisfit as bx, freshIdeaPool as by, gbpProfileVideosDue as bz, type AssetOriginCounts as c, specProblemsAsAvoid as c$, laneReuseDraft as c0, laneSlotsInWindow as c1, laneWeekKey as c2, mapUnsplashResults as c3, mixCountsLine as c4, mixSourceOfPool as c5, monthIdeasToAvoid as c6, monthPlanRows as c7, monthRepeatOnPlatform as c8, monthWordAllowance as c9, primaryKeywordCheck as cA, primaryKeywordsIn as cB, rankImagePool as cC, rankStillsForChannel as cD, readImageCredit as cE, recycleEligibility as cF, recycledPoolImages as cG, remediateYouTubeThumbnail as cH, removeHashtags as cI, renderMonthFill as cJ, renderMonthFillPreflightPlan as cK, renderMonthWordBudget as cL, resolveChannelSpec as cM, revoiceRefusal as cN, revoiceWordBand as cO, runGbpProfileVideos as cP, runMonthFill as cQ, shapeCopyToSpec as cR, shortsHashtagCheck as cS, socialAssetKey as cT, socialCodeFixBodyProblem as cU, socialContentHash as cV, socialDirectiveSupport as cW, socialIdeaKey as cX, socialIdeaText as cY, specAllowsAiImages as cZ, specGaps as c_, monthWordBudget as ca, nextFreeDay as cb, paceRetimeRefusal as cc, pickTopicAvoiding as cd, pickedUnsplashPhoto as ce, planAssetOriginCounts as cf, planFeedPacks as cg, planIdeasForSlots as ch, planImagesForSlots as ci, planRecycle as cj, planShortLaneReuse as ck, poolAspectFit as cl, poolContentWords as cm, poolImageFromGallery as cn, poolImageFromSite as co, poolImageMeta as cp, poolImagesFromUnsplash as cq, poolRelevance as cr, poolRelevanceProblem as cs, poolStem as ct, poolWords as cu, postEngagement as cv, postImageMixSource as cw, postPaceVerdict as cx, postScriptWords as cy, preflightHoldReason as cz, BRAND_NAMED_MAX as d, storedContentType as d0, storedPostKeywords as d1, stripHashtags as d2, summarizeMonthFill as d3, thumbnailContentType as d4, truncateAtWord as d5, unsplashCropUrl as d6, unsplashErrorMessage as d7, unsplashImageSpec as d8, unsplashOrientation as d9, unsplashPhotoUrl as da, unsplashPick as db, unsplashPoolSearch as dc, unsplashQueryForPost as dd, unsplashSearch as de, unsplashSearchUrl as df, unsplashUtm as dg, videoSecondsOf as dh, withPhotoCredit as di, withResearchedContentType as dj, withStoredPostKeywords as dk, wordUsed as dl, youtubeDescriptionCheck as dm, youtubeThumbnailForUpload as dn, youtubeTitleFromCaption as dp, BRAND_NAMED_MIN as e, CHANNEL_SPEC_VOICE_ID as f, type ChannelSpec as g, type ChannelSpecBrand as h, type ChannelSpecCheck as i, type ChannelSpecImageSource as j, type ChannelSpecMedia as k, type ChannelSpecProblem as l, type ChannelSpecPublish as m, type ChannelSpecRepetition as n, type ChannelSpecText as o, type ChannelSpecVoice as p, DEFAULT_IMAGE_MIX_MAX_SHARE as q, DEFAULT_IMAGE_MIX_WEIGHTS as r, type DayTopicRepeat as s, type FeedLinkMode as t, type FeedPack as u, type FeedPreflightExpectation as v, type FeedReuseRule as w, type FeedSlotLike as x, type FittedThumbnail as y, GENERIC_POOL_WORDS as z };
