import { x as SocialChannel, y as SocialFormat } from './compositor-yWKb0xGc.cjs';

/**
 * PLAT-860 (Rob 12/3: "the one thing i dont want anymore are these 12-13s videos that are crazy
 * rushed"): the Shorts pacing rule, shared by the script writer, the render queue's pre-TTS gate,
 * renderSocialVideo and preflight (video.min-duration, video.voice-pace, video.scene-readable).
 *
 * - A Short (9:16 Short, Reel, TikTok) runs about 30 to 45 seconds at the voice's natural speed
 *   (ElevenLabs speed 1.0, Edge rate +0%): about 70 to 110 spoken words.
 * - Hard rules on every Short: the rendered video is 25 seconds or longer, the voice speaks 2.8
 *   words a second or slower, and no scene is shorter than a readable minimum.
 * - The script length is checked BEFORE TTS, so voice credits are never spent on a script that
 *   would fail pace or length.
 * Long-form (16:9, 60 to 90 s, 140 to 220 words) is unchanged.
 */
/** Spoken words a Short script carries (the writer's target; the pre-TTS gate's hard band). */
declare const SHORT_SCRIPT_WORDS: {
    readonly min: 70;
    readonly max: 110;
};
/** The length a Short is written for (seconds of speech). */
declare const SHORT_TARGET_SECONDS: {
    readonly min: 30;
    readonly max: 45;
};
/** Hard floor: a Short under this many seconds fails preflight (measured on the rendered file). */
declare const SHORT_MIN_SECONDS = 25;
/** Hard cap on how fast the voice may speak (words a second over the measured voiceover). */
declare const SHORT_MAX_WORDS_PER_SECOND = 2.8;
/**
 * Natural pace of the house voice at speed 1.0 (Rob-HSKRG on ElevenLabs reads about 150 words a
 * minute). Used only to estimate a script's length before TTS; the checks use the measured audio.
 */
declare const NATURAL_WORDS_PER_SECOND = 2.5;
/** Shortest scene a viewer can read (seconds). */
declare const SHORT_MIN_SCENE_SECONDS = 1.5;
/** Hard cap for a Short's rendered length (YouTube Shorts / Reels / TikTok all take 60 s). */
declare const SHORT_MAX_SECONDS = 60;
/** ElevenLabs characters one Short spends at 70 to 110 words (1 credit a character). */
declare const SHORT_VOICE_CHARS: {
    readonly min: 450;
    readonly max: 650;
};
/** Spoken words in a script (whitespace split, empty-safe). */
declare function countScriptWords(text: string | null | undefined): number;
/** Seconds a script takes at the natural pace (estimate, before TTS). */
declare function estimateSpokenSeconds(wordsOrText: number | string | null | undefined, wordsPerSecond?: number): number;
type ShortScriptGate = {
    ok: boolean;
    words: number;
    chars: number;
    /** Seconds at the natural pace. */
    estimatedSeconds: number;
    /** 'lengthen' when the script is too short, 'shorten' when it is too long, null when it passes. */
    needs: 'lengthen' | 'shorten' | null;
    problems: string[];
    howToPass: string;
};
declare const SHORT_SCRIPT_HOW_TO_PASS: string;
/**
 * The pre-TTS gate for a Short: is the script long enough to run 25 s or more at a natural pace,
 * and short enough that nobody has to speed it up? Never calls TTS.
 */
declare function shortScriptGate(script: string | null | undefined): ShortScriptGate;
/** Is this a Short (vertical short-form), not a long-form video? */
declare function isShortVideo(input: {
    aspectRatio?: string | null;
    format?: string | null;
    videoForm?: string | null;
    channel?: string | null;
}): boolean;
type ShortPaceInput = {
    /** Spoken words in the rendered voiceover. */
    words?: number | null;
    /** Rendered video length (seconds). */
    durationSec?: number | null;
    /** Measured voiceover audio length (seconds). Pace uses this; falls back to durationSec. */
    voiceoverSec?: number | null;
    /** Shortest scene in the cut (seconds). */
    minSceneSec?: number | null;
};
type ShortPaceVerdict = {
    duration: {
        ok: boolean;
        measured: number | null;
        limit: number;
        reason: string;
    } | null;
    pace: {
        ok: boolean;
        measured: number | null;
        limit: number;
        reason: string;
    } | null;
    scene: {
        ok: boolean;
        measured: number | null;
        limit: number;
        reason: string;
    } | null;
};
/**
 * A pace over the limit, written so it never reads as equal to the limit (2.804 is "2.804", not
 * "2.80"): two decimals, or as many as it takes (up to 4) to show it is over.
 */
declare function paceOverLimitText(wps: number, limit?: number): {
    text: string;
    value: number;
};
/** The three post-render Short rules (null part = not measured). */
declare function shortPaceVerdict(input: ShortPaceInput): ShortPaceVerdict;
/** The voiceover a draft will speak, wherever the desk stores its storyboard in ai_meta. */
declare function voiceoverScriptOf(aiMeta: Record<string, unknown> | null | undefined): string;
/**
 * The three different retries when a Short's script fails the gate or a Short fails
 * video.min-duration / video.voice-pace. Each step asks the writer for something different.
 */
type ShortScriptRetryStep = {
    step: 1 | 2 | 3;
    label: string;
    mode: 'lengthen' | 'more-scenes' | 'fresh-angle';
    minWords: number;
    maxWords: number;
};
declare const SHORT_SCRIPT_RETRY_STEPS: readonly ShortScriptRetryStep[];
/** Fit a rewritten script to the band for a step (a model that overshoots never lands over max). */
declare function shortScriptFits(script: string, step?: Pick<ShortScriptRetryStep, 'minWords' | 'maxWords'>): boolean;

/**
 * Per-platform creative presets, safe zones, and the pre-publish creative validator.
 *
 * Single source of truth for "what size and format does this channel + format need".
 * Every official number cites the page it came from (see docs/CREATIVE-SIZES-AUDIT-2026-11-24.md).
 * House rules (duration bands, no burned captions, end card, logo placement) are labeled HOUSE.
 * Where a platform publishes no number, the field is left out and the comment says unknown.
 *
 * Two strengths:
 * - `stage: 'approve'` enforces the preset (pixels, aspect, house duration, safe zones, end card,
 *   no burned captions). New drafts must meet it before they can be scheduled.
 * - `stage: 'publish'` (Buffer queue, native adapters) fails only on official hard caps (type,
 *   size, platform min/max). Preset mismatches are warnings there, so posts that were already
 *   scheduled before this validator shipped are not failed. Same waiver as CREATIVE-QA-SPEC.
 */

type CreativeAspect = '1:1' | '4:5' | '9:16' | '16:9' | '1.91:1' | '4:3';
type Rect = {
    x: number;
    y: number;
    w: number;
    h: number;
};
/** Unsafe zones as fractions of the frame (0..1). Anything readable must stay out of them. */
type SafeZone = {
    top: number;
    bottom: number;
    left: number;
    right: number;
    note: string;
};
type CreativePreset = {
    id: string;
    label: string;
    channel: SocialChannel;
    formats: readonly SocialFormat[];
    kind: 'image' | 'video';
    /** Production target (what we render). */
    width: number;
    height: number;
    aspect: CreativeAspect;
    /** Other sizes we accept for this preset (for example a recorded OOM fallback). */
    accept?: ReadonlyArray<{
        width: number;
        height: number;
        note: string;
    }>;
    mimes: readonly string[];
    /** Official hard caps. Breaking one fails at every stage. */
    caps: {
        maxBytes?: number;
        minBytes?: number;
        minWidth?: number;
        minHeight?: number;
        maxWidth?: number;
        maxSide?: number;
        minDurationSec?: number;
        maxDurationSec?: number;
        minFps?: number;
        maxFps?: number;
    };
    /** HOUSE duration band for the cut (approve stage only). */
    house?: {
        minDurationSec: number;
        maxDurationSec: number;
    };
    safeZone: SafeZone;
    /** Short source note for Staff and the QA doc. */
    source: string;
    /**
     * False while Fill/Write/Generate cannot yet render this size (spec item 4c). A wrong aspect is
     * then a warning at Approve too, so Staff can still approve. File caps always block.
     */
    rendererWired?: boolean;
    /**
     * False when no official page publishes numbers for this type yet (PLAT-476). The entry exists so
     * Staff can name the type, but caps stay empty: nothing is invented.
     */
    verified?: boolean;
};
/**
 * HOUSE (PLAT-476): every stored or rendered file has square pixels. Video is re-encoded with
 * setsar=1 when it is not, so what Staff previews is what the network shows (no 1081px frames).
 */
declare const CREATIVE_OUTPUT_SAR: "1:1";
/**
 * 9:16 short-form unsafe zones. Organic help pages (TikTok, Instagram, YouTube) publish no pixels.
 * These follow the TikTok Ads Manager In-Feed safe-zone template (about 240 top, 660 bottom,
 * 120 left, right action rail from about x=780 on 1080x1920) and the Meta Reels/Stories ads guide
 * (14% top, 35% bottom, 6% sides). We take the stricter value of each edge.
 */
declare const SHORT_FORM_SAFE_ZONE: SafeZone;
/** HOUSE: modest inset for feed stills so a UI chrome change does not clip the mark. */
declare const FEED_SAFE_ZONE: SafeZone;
/** HOUSE: GBP square keeps type inside a centered 4:3 box so a live 4:3 crop cannot cut it. */
declare const GBP_SQUARE_SAFE_ZONE: SafeZone;
declare const CREATIVE_PRESETS: readonly CreativePreset[];
/** True unless SOCIAL_GBP_4X3 is explicitly off (0/false/no/off). 4:3 is the default; a 1:1 post letterboxed live. */
declare function gbp4x3Enabled(env?: Record<string, string | undefined>): boolean;
/** Pick the preset for one channel + format + media kind. */
declare function creativePresetFor(input: {
    channel: SocialChannel;
    format: SocialFormat | string;
    kind: 'image' | 'video';
    linkUrl?: string | null;
    thumbnail?: boolean;
    env?: Record<string, string | undefined>;
}): CreativePreset | null;
/** The safe box (pixels) inside which logo, headline, and end-card type must sit. */
declare function safeBox(preset: Pick<CreativePreset, 'safeZone'>, width: number, height: number): Rect;
/**
 * HOUSE logo rule: about 10% of frame width, clear space 0.5x mark height, inside the safe box.
 * Lower-left of the safe box on every format, never the bottom-left frame corner on 9:16.
 */
declare function logoBox(preset: Pick<CreativePreset, 'safeZone'>, width: number, height: number, markAspect?: number): Rect;
type CreativeOverlay = Rect & {
    kind: 'logo' | 'headline' | 'text' | 'end_card';
};
type CreativeMedia = {
    kind: 'image' | 'video';
    url?: string;
    mime?: string;
    bytes?: number;
    width?: number;
    height?: number;
    durationSec?: number;
    fps?: number;
    /** Rendered by our pipeline in this run (new render). End card and safe zones apply. */
    newRender?: boolean;
    /** Video was scheduled before the validator shipped: logo placement is waived until re-render. */
    historical?: boolean;
    hasEndCard?: boolean;
    burnedCaptions?: boolean;
    overlays?: readonly CreativeOverlay[];
};
type CreativeIssue = {
    field: 'width' | 'height' | 'aspect' | 'mime' | 'bytes' | 'duration' | 'fps' | 'safe_zone' | 'end_card' | 'captions' | 'preset';
    code: string;
    message: string;
};
type CreativeCheck = {
    ok: boolean;
    preset: CreativePreset | null;
    errors: CreativeIssue[];
    warnings: CreativeIssue[];
    /** Set when the media matched an accepted fallback size (for example 720x1280). */
    fallback?: string;
    /** Fields we could not check because the measurement was missing. */
    unchecked: string[];
};
/**
 * Validate one media file against the preset for its channel and format. Field-level issues so
 * Staff can show them. Missing measurements are listed in `unchecked`, never guessed.
 */
declare function validateCreative(input: {
    channel: SocialChannel;
    format: SocialFormat | string;
    media: CreativeMedia;
    linkUrl?: string | null;
    thumbnail?: boolean;
    stage: 'approve' | 'publish';
    env?: Record<string, string | undefined>;
    /**
     * PLAT-476 strict 1:1: at approve, any size other than the preset target or an accepted size is an
     * error (not a wrong_size warning), and a wrong aspect blocks even where the renderer is not
     * wired. Unverified presets stay warnings: they carry no cited numbers.
     */
    strict?: boolean;
}): CreativeCheck;
/** One readable line for Staff and failed-post errors. */
declare function creativeCheckMessage(check: Pick<CreativeCheck, 'errors'>): string;
type ProbedMedia = Pick<CreativeMedia, 'mime' | 'bytes' | 'width' | 'height'>;

/**
 * Probe a public media URL: one ranged GET for images (first 64 KB), HEAD for video.
 * Returns what it could read. Network trouble returns {} so callers mark the check unchecked.
 */
declare function probeRemoteMedia(url: string, kind: 'image' | 'video', fetchImpl?: typeof fetch): Promise<ProbedMedia>;
/**
 * Publish-stage check for a post's media (Buffer queue and native adapters). Probes each URL and
 * fails only on official hard caps. Preset mismatches come back as warnings.
 */
declare function publishCreativeProblems(post: {
    channel: SocialChannel;
    format: SocialFormat | string;
    imageUrls?: readonly string[];
    videoUrl?: string | null;
    thumbnailUrl?: string | null;
    linkUrl?: string | null;
}, fetchImpl?: typeof fetch): Promise<{
    errors: CreativeIssue[];
    warnings: CreativeIssue[];
}>;
/**
 * Buffer queue check: probe the one media URL and fail only on official hard caps (type, size,
 * platform min/max). Returns a readable reason or null. Preset mismatches never block Buffer.
 */
declare function bufferCreativeProblem(post: {
    channel: 'tiktok' | 'google_business' | 'facebook' | 'instagram';
    mediaUrl: string;
    mediaKind: 'image' | 'video';
}, fetchImpl?: typeof fetch): Promise<string | null>;
/**
 * Approve-stage check for a stored post row (shared store and brand Approve routes). Probes images,
 * reads video duration and aspect from ai_meta (videoDurationMs, videoAspectRatio). Returns
 * field-level errors; empty means it may be scheduled.
 */
declare function approveCreativeProblems(row: {
    channel: SocialChannel | string;
    format?: SocialFormat | string | null;
    imageUrls?: readonly string[] | null;
    videoUrl?: string | null;
    thumbnailUrl?: string | null;
    linkUrl?: string | null;
    aiMeta?: Record<string, unknown> | null;
}, fetchImpl?: typeof fetch, opts?: {
    strict?: boolean;
}): Promise<{
    errors: CreativeIssue[];
    warnings: CreativeIssue[];
}>;

/**
 * Strict 1:1 media conform for every Staff Write form (PLAT-476, Rob: "the dimensions we make map
 * 1:1 to platform publishing ... and its strict"). Moved here from the Rob Referrals desk
 * (platform lib/media/conform.ts) so the brand desks (PLAT-478 to 480) share one rule.
 *
 * The stored file is the published file: exact target pixels and square pixels (SAR 1:1). A near
 * miss (aspect within 2%) is scaled automatically. A real aspect mismatch is rejected with
 * measured versus required values unless the operator chose Crop to fill or Pad to fit. Duration
 * and file type are never "conformed": those reject.
 *
 * Targets come from CREATIVE_PRESETS (creative-specs.ts). Nothing here invents a size. Pure, apart
 * from conformImageBytes, which takes the caller's own `sharp` so this package has no native
 * dependency.
 */

type ConformMode = 'auto' | 'crop' | 'pad';
type ConformTarget = {
    kind: 'image' | 'video';
    width: number;
    height: number;
    /** Short label for messages, e.g. "TikTok 9:16 1080x1920". */
    label: string;
    /** Other exact sizes that pass as they are (e.g. 1280x720 for a long video). */
    accept?: ReadonlyArray<{
        width: number;
        height: number;
    }>;
};
type MeasuredMedia = {
    kind: 'image' | 'video';
    width: number;
    height: number;
    sar?: number;
    codedWidth?: number;
    codedHeight?: number;
};
type ConformPlan = {
    action: 'keep';
} | {
    action: 'scale' | 'crop' | 'pad';
    note: string;
} | {
    action: 'reject';
    reason: string;
    canCropOrPad: boolean;
};
/** What was measured, for messages: coded size, SAR and display size. */
declare function describeMeasured(m: MeasuredMedia): string;
declare function conformPlan(m: MeasuredMedia, t: ConformTarget, mode?: ConformMode): ConformPlan;
/** ffmpeg -vf for a plan: exact pixels, square pixels. */
declare function ffmpegConformFilter(action: 'scale' | 'crop' | 'pad', t: Pick<ConformTarget, 'width' | 'height'>): string;
declare function ffmpegConformArgs(input: string, output: string, action: 'scale' | 'crop' | 'pad', t: Pick<ConformTarget, 'width' | 'height'>): string[];
/** Staff network id to the registry channel. Brands call Facebook "meta" and GBP "gbp". */
declare function socialChannelOf(network: string): SocialChannel | null;
/** Networks inside one Staff channel id. */
declare function staffNetworks(channelId: string): string[];
type ConformTargetResult = {
    ok: true;
    target: ConformTarget | null;
    presets: CreativePreset[];
} | {
    ok: false;
    error: string;
    presets: CreativePreset[];
};
/**
 * Exact target for one Staff channel id and format. A post that goes to several networks gets the
 * size every one of them accepts exactly (for example Facebook and Instagram meet at 1080x1350).
 * When none is shared, the post has to be split; `ok: false` says so. `target: null` means the
 * registry has no verified rule for that channel and kind, so nothing is enforced.
 */
declare function conformTargetFor(input: {
    channel: string;
    format: string;
    kind: 'image' | 'video';
    linkUrl?: string | null;
    env?: Record<string, string | undefined>;
}): ConformTargetResult;
/** Approve-time strict check on measured pixels. Null when it passes or no rule applies. */
declare function strictSizeProblem(measured: {
    width: number;
    height: number;
}, target: ConformTarget | null): string | null;
/** The slice of sharp this needs. Pass `(await import('sharp')).default`. */
type SharpLike = (input: Buffer, options?: {
    failOn?: string;
}) => {
    rotate(): {
        resize(o: {
            width: number;
            height: number;
            fit: 'cover' | 'contain';
            position?: string;
            background?: {
                r: number;
                g: number;
                b: number;
                alpha: number;
            };
        }): {
            png(): {
                toBuffer(): Promise<Buffer>;
            };
            jpeg(o?: {
                quality?: number;
                mozjpeg?: boolean;
            }): {
                toBuffer(): Promise<Buffer>;
            };
        };
    };
};
/** Re-encode an image to the target as JPEG (PNG stays PNG). */
declare function conformImageBytes(sharp: SharpLike, bytes: Buffer, action: 'scale' | 'crop' | 'pad', t: Pick<ConformTarget, 'width' | 'height'>, png?: boolean, 
/** PLAT-556: pad colour (#rrggbb, the brand background). Default black. */
padColor?: string | null): Promise<Buffer>;
type ConformedImage = {
    ok: true;
    bytes: Buffer;
    mime: string;
    width: number;
    height: number;
    /** What changed, for the Staff notice. Empty when the file already matched. */
    note: string;
    target: ConformTarget | null;
} | {
    ok: false;
    error: string;
    canCropOrPad: boolean;
};
/**
 * One image for a Staff channel and format: measure it from its own bytes, then keep, scale, crop
 * or pad it to the exact registry size, or reject with measured versus required values.
 */
declare function conformImageForChannel(input: {
    bytes: Buffer;
    channel: string;
    format: string;
    mode?: ConformMode;
    linkUrl?: string | null;
    sharp: SharpLike;
    env?: Record<string, string | undefined>;
    /** PLAT-556: Pad to fit uses this brand background (#rrggbb) instead of black. */
    padColor?: string | null;
}): Promise<ConformedImage>;
type StaffMediaSpec = {
    /** Staff channel id (may join networks) and format this spec is for. */
    channel: string;
    format: string;
    kind: 'image' | 'video';
    label: string;
    width: number;
    height: number;
    accept: Array<{
        width: number;
        height: number;
    }>;
    safeZone: SafeZone;
    /** Short source note from the registry. */
    source: string;
    /** Strictest caption limit of the networks in the channel (policy.ts). */
    captionMax: number;
    /** Set when the networks in the channel cannot share one size. */
    error?: string;
};
/** Preview specs for each channel and format the desk offers. Image and video where the registry has one. */
declare function staffMediaSpecs(channels: ReadonlyArray<{
    id: string;
    formats: readonly string[];
}>, opts?: {
    env?: Record<string, string | undefined>;
}): StaffMediaSpec[];
/** Registry ids the conform reads, for tests and the QA doc. */
declare const CONFORM_PRESET_IDS: string[];

export { paceOverLimitText as $, type ShortPaceInput as A, type ShortPaceVerdict as B, CONFORM_PRESET_IDS as C, type StaffMediaSpec as D, approveCreativeProblems as E, FEED_SAFE_ZONE as F, GBP_SQUARE_SAFE_ZONE as G, bufferCreativeProblem as H, conformImageBytes as I, conformImageForChannel as J, conformPlan as K, conformTargetFor as L, type MeasuredMedia as M, NATURAL_WORDS_PER_SECOND as N, countScriptWords as O, type ProbedMedia as P, creativeCheckMessage as Q, type Rect as R, type ShortScriptRetryStep as S, creativePresetFor as T, describeMeasured as U, estimateSpokenSeconds as V, ffmpegConformArgs as W, ffmpegConformFilter as X, gbp4x3Enabled as Y, isShortVideo as Z, logoBox as _, type SharpLike as a, probeRemoteMedia as a0, publishCreativeProblems as a1, safeBox as a2, shortPaceVerdict as a3, shortScriptFits as a4, shortScriptGate as a5, socialChannelOf as a6, staffMediaSpecs as a7, staffNetworks as a8, strictSizeProblem as a9, validateCreative as aa, voiceoverScriptOf as ab, type ShortScriptGate as b, CREATIVE_OUTPUT_SAR as c, CREATIVE_PRESETS as d, type ConformMode as e, type ConformPlan as f, type ConformTarget as g, type ConformTargetResult as h, type ConformedImage as i, type CreativeAspect as j, type CreativeCheck as k, type CreativeIssue as l, type CreativeMedia as m, type CreativeOverlay as n, type CreativePreset as o, SHORT_FORM_SAFE_ZONE as p, SHORT_MAX_SECONDS as q, SHORT_MAX_WORDS_PER_SECOND as r, SHORT_MIN_SCENE_SECONDS as s, SHORT_MIN_SECONDS as t, SHORT_SCRIPT_HOW_TO_PASS as u, SHORT_SCRIPT_RETRY_STEPS as v, SHORT_SCRIPT_WORDS as w, SHORT_TARGET_SECONDS as x, SHORT_VOICE_CHARS as y, type SafeZone as z };
