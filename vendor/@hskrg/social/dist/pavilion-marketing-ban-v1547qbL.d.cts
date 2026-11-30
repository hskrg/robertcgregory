import { w as SocialChannel, x as SocialFormat } from './types-DxJiau3Y.cjs';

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
/** Parse width and height from the first bytes of a PNG, JPEG, GIF, or WebP. */
declare function imageSizeFromBytes(buf: Uint8Array): {
    width: number;
    height: number;
    mime: string;
} | null;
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

/**
 * Names that must never appear in Pavilion marketing posts or footage.
 * Riverside / demo-tenant captures are allowed only on demo.onpavilion.com pages.
 * SHMS / Stone Hill (and the rest of this list) are never allowed in marketing.
 */
declare const PAVILION_MARKETING_BANNED_TERMS: readonly ["Stone Hill", "SHMS", "shmspto.org", "shmspto", "Spring Hill", "Panthers", "The Cove", "Bank of America", "Riverside", "The Perch", "Fairhaven", "Cove Digital Card"];
/** Case-insensitive matcher for any banned marketing name in a haystack. */
declare const PAVILION_MARKETING_BANNED_RE: RegExp;
type BannedTermHit = {
    term: string;
    excerpt: string;
};
/**
 * Scan filenames, URLs, alts, captions, overlay text, or OCR-able strings
 * for banned Pavilion marketing names.
 */
/**
 * Screenshots captured in the Riverside demo workspace. Every frame shows the
 * "Demo: Riverside Elementary PTO" banner, so the file path counts as a Riverside hit.
 */
declare const PAVILION_DEMO_CAPTURE_RE: RegExp;
/**
 * Pavilion Brand Staff screenshots that show internal data: Customers lists "VIP SHMS" and
 * prospect school names, Social says "by hand", SEO shows a personal inbox and analytics,
 * Home shows internal counts. Never used as marketing footage until they are recaptured.
 */
declare const PAVILION_INTERNAL_CAPTURE_RE: RegExp;
/**
 * SHMS PTO captures Rob approved as Pavilion footage (reviewed: no student names, no money, no
 * Cove or bank names on screen). Only these paths are exempt; "SHMS" anywhere else still fails.
 */
declare const PAVILION_APPROVED_SHMS_CAPTURE_RE: RegExp;
declare function findBannedPavilionMarketingTerms(text: string): BannedTermHit[];
declare function isBannedPavilionMarketingSource(text: string): boolean;
/**
 * True only for the demo tenant origin. Marketing hosts (www, staff, apex)
 * must never use Riverside / demo-tenant captures.
 */
declare function isPavilionDemoTenantHost(urlOrHost: string): boolean;

export { validateCreative as $, conformTargetFor as A, type BannedTermHit as B, CONFORM_PRESET_IDS as C, creativeCheckMessage as D, creativePresetFor as E, FEED_SAFE_ZONE as F, GBP_SQUARE_SAFE_ZONE as G, describeMeasured as H, ffmpegConformArgs as I, ffmpegConformFilter as J, findBannedPavilionMarketingTerms as K, gbp4x3Enabled as L, type MeasuredMedia as M, imageSizeFromBytes as N, isBannedPavilionMarketingSource as O, PAVILION_APPROVED_SHMS_CAPTURE_RE as P, isPavilionDemoTenantHost as Q, type Rect as R, SHORT_FORM_SAFE_ZONE as S, logoBox as T, probeRemoteMedia as U, publishCreativeProblems as V, safeBox as W, socialChannelOf as X, staffMediaSpecs as Y, staffNetworks as Z, strictSizeProblem as _, CREATIVE_OUTPUT_SAR as a, CREATIVE_PRESETS as b, type ConformMode as c, type ConformPlan as d, type ConformTarget as e, type ConformTargetResult as f, type ConformedImage as g, type CreativeAspect as h, type CreativeCheck as i, type CreativeIssue as j, type CreativeMedia as k, type CreativeOverlay as l, type CreativePreset as m, PAVILION_DEMO_CAPTURE_RE as n, PAVILION_INTERNAL_CAPTURE_RE as o, PAVILION_MARKETING_BANNED_RE as p, PAVILION_MARKETING_BANNED_TERMS as q, type ProbedMedia as r, type SafeZone as s, type SharpLike as t, type StaffMediaSpec as u, approveCreativeProblems as v, bufferCreativeProblem as w, conformImageBytes as x, conformImageForChannel as y, conformPlan as z };
