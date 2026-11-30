import { r as SocialVideoTransition, s as SocialVideoCameraMotion, S as SocialPostDraft } from './index.d-ByMELNgG.cjs';
import { B as BannedTermHit, e as ConformTarget } from './pavilion-marketing-ban-CFzFgwjj.cjs';
export { V as VIDEO_SHAKE_MAX_PX, a as videoShakeMessage } from './video-shake-policy-BOwY-KgN.cjs';
import './types-DBtTp6rW.cjs';

/**
 * Staff Generate video sets aiMeta.videoGenerating while after()/setImmediate runs.
 * If the isolate dies (OOM / timeout), that flag can stick forever and every retry
 * returns 202 without work. Timestamped locks expire so Staff can try again.
 */
/**
 * Staff aborts the render before Vercel maxDuration so the error path can write.
 * Locks older than this are treated as dead (UI + claim + clearStuck).
 * Keep at or above the Staff abort window (video route ~270s) so a live render
 * is not cleared mid-run when Queue reloads.
 */
declare const SOCIAL_VIDEO_GENERATING_STALE_MS: number;
declare function isSocialVideoGeneratingBusy(aiMeta: Record<string, unknown> | null | undefined, now?: number): boolean;
declare function markSocialVideoGenerating(aiMeta: Record<string, unknown> | null | undefined, now?: Date): Record<string, unknown>;

/**
 * Shared duration gates for Staff Generate + Approve.
 * Shorts ~15s (hard max 18s encode). YouTube long 60 to 90s.
 */
type SocialVideoDurationIssueInput = {
    durationMs?: number | null;
    aspectRatio?: string | null;
    /** Staff format: video = long, short/reel = vertical short. */
    format?: string | null;
    videoForm?: string | null;
};
/** Human error when a cut is outside the format band. Null when ok or unknown. */
declare function socialVideoDurationIssue(input: SocialVideoDurationIssueInput): string | null;
/** Throw when a just-rendered file is outside band (Generate must not save garbage). */
declare function assertRenderedDurationBand(aspect: string, durationMs: number): void;

/**
 * Pick draft/failed storyboard posts that still need Staff Generate video.
 * One Generate video per Short pack (shared videoGroupId). Prefer YouTube.
 */
type PendingVideoGeneratePost = {
    id: string;
    status: string;
    channel?: string | null;
    scheduledAt?: string | null;
    videoUrl?: string | null;
    ai?: {
        post?: {
            visual?: {
                type?: string;
            };
        };
        videoGroupId?: string | null;
        videoGenerating?: boolean;
        /** Overnight cron timeouts / hard fails; skip after OVERNIGHT_VIDEO_MAX_FAILURES. */
        overnightGenerateFailures?: number;
    } | null;
};
/** Stop retrying the same pack after this many overnight generate failures. */
declare const OVERNIGHT_VIDEO_MAX_FAILURES = 3;
/** A deadline miss can be clicked again. It is not a broken draft. */
declare function isResumableVideoTimeout(message: string | null | undefined): boolean;
/** Draft/failed storyboard posts that still need Staff Generate video. */
declare function postNeedsVideoGenerate(post: PendingVideoGeneratePost): boolean;
declare function overnightGenerateFailureCount(ai: PendingVideoGeneratePost['ai'] | Record<string, unknown> | null | undefined): number;
/** True when overnight should skip this pack and move on. */
declare function overnightGenerateExhausted(ai: PendingVideoGeneratePost['ai'] | Record<string, unknown> | null | undefined): boolean;
declare function recordOvernightGenerateFailure(aiMeta: Record<string, unknown> | null | undefined, message?: string): Record<string, unknown>;
declare function clearOvernightGenerateFailures(aiMeta: Record<string, unknown> | null | undefined): Record<string, unknown>;
/**
 * One Generate video per Short pack (shared videoGroupId).
 * Prefer YouTube when present so sibling fan-out matches Staff Generate video.
 */
declare function postsNeedingVideoGenerate<T extends PendingVideoGeneratePost>(posts: T[]): T[];
/**
 * Overnight drain queue: same as postsNeedingVideoGenerate but skips packs that
 * already hit OVERNIGHT_VIDEO_MAX_FAILURES timeouts/errors this cycle.
 */
declare function postsNeedingOvernightVideoGenerate<T extends PendingVideoGeneratePost>(posts: T[]): T[];
/** Fill open slots only when nothing is waiting on Generate video. */
declare function shouldOvernightFillVideoSlots(pendingGenerateCount: number): boolean;

/**
 * Punctuation micro-pauses for Shorts VO.
 * Edge: SSML <break>. Local clone: segment synth + silence concat.
 */
declare const VOICEOVER_PAUSE_SENTENCE_MS = 300;
declare const VOICEOVER_PAUSE_COMMA_MS = 150;
/** Extra video after spoken VO so the last word is not clipped by the cut. */
declare const SOCIAL_VIDEO_END_BUFFER_SECONDS = 0.5;
type VoiceoverPhrase = {
    text: string;
    /** Silence to append after this phrase (ms). */
    pauseAfterMs: number;
};
/**
 * Split spoken copy on punctuation so TTS can breathe between clauses.
 * Keeps the punctuation on the phrase that owns it.
 */
declare function splitVoiceoverPhrases(text: string): VoiceoverPhrase[];
/**
 * Insert SSML breaks after sentence/comma punctuation (plain text in, SSML fragments out).
 * Caller must escape non-break text separately when wrapping emphasis.
 */
declare function injectSsmlBreaksEscaped(escapedPlain: string): string;
/**
 * On-screen caption that mirrors the spoken VO (first sentences that fit).
 * Prefer captionCuesFromVoiceover for timed lower-thirds on Generate video.
 */
declare function captionsFromSpokenVoiceover(voiceover: string, maxChars?: number): string;
type CaptionCue = {
    text: string;
    startSec: number;
    endSec: number;
};
/** Soft wrap a sentence into readable caption chunks (word boundaries). */
declare function chunkCaptionLine(text: string, maxChars?: number): string[];
/**
 * Timed lower-third cues that track the full spoken VO line by line.
 * Timing is proportional to chunk length across the speakable window
 * (totalSeconds minus optional CTA mute tail).
 */
declare function captionCuesFromVoiceover(voiceover: string, totalSeconds: number, opts?: {
    maxChars?: number;
    muteLastSeconds?: number;
    maxCues?: number;
}): CaptionCue[];

/**
 * Aspect ratio + duration policy for Staff Generate video.
 *
 * 9:16 Shorts/Reels/TikTok: follow spoken VO + end buffer, hard max 60s.
 * 16:9 brand pitch: default 60s, floor 60s, hard max 90s (serverless VO budget).
 * Encode Shorts at 720x1280 and long-form at 1280x720 so Staff Generate video
 * fits serverless / 512Mi to 2Gi hosts (1080x1920 OOMs ffmpeg on small boxes).
 * Timeline length follows VO, then clamped to that policy.
 */
type SocialVideoLayoutId = '9:16' | '16:9';
type SocialVideoLayout = {
    id: SocialVideoLayoutId;
    width: number;
    height: number;
    /** Used when VO duration is unknown / zero. */
    defaultSeconds: number;
    /** Pad short VO up to this floor (reach / format norms). */
    minSeconds: number;
    /** Hard cap; null = follow full VO. */
    maxSeconds: number | null;
    /** Share of total duration for the hook still (rest is body). */
    hookShare: number;
    /** Optimal reach band (docs / Staff copy only). */
    targetSeconds: {
        min: number;
        max: number;
    };
};
declare const SOCIAL_VIDEO_LAYOUTS: Record<SocialVideoLayoutId, SocialVideoLayout>;
/** 9:16 aliases kept for existing imports. */
declare const SOCIAL_VIDEO_WIDTH: number;
declare const SOCIAL_VIDEO_HEIGHT: number;
declare const SOCIAL_HOOK_SECONDS = 3;
declare const SOCIAL_BODY_SECONDS = 12;
/** Final on-screen CTA card length for Shorts (seconds). */
declare const SOCIAL_CTA_END_SECONDS = 3;
/** Reserve the last N seconds for the CTA card when the cut is long enough. */
declare function resolveCtaEndSeconds(totalSeconds: number): number;
declare function resolveSocialVideoLayout(aspectRatio?: string | null): SocialVideoLayout;
type SocialVideoTimeline = {
    layout: SocialVideoLayout;
    width: number;
    height: number;
    totalSeconds: number;
    hookSeconds: number;
    bodySeconds: number;
    /** Final CTA card length (0 when the cut is too short). */
    ctaEndSeconds: number;
    voiceoverSeconds: number;
    /** True when timeline is longer than natural VO (floor stretch). */
    padded: boolean;
    /** Always false. Short VO is silence-padded; we never slow speech with atempo. */
    stretched: boolean;
    /** True when we truncated VO to the hard max. */
    trimmed: boolean;
};
/**
 * Pick output duration from VO length + layout policy.
 * Matches VO when it sits inside the layout floor/cap; otherwise pads or trims.
 */
declare function resolveSocialVideoTimeline(input: {
    aspectRatio?: string | null;
    voiceoverSeconds: number;
    /** Explicit total from the caller (overrides VO, still clamped). */
    totalSeconds?: number;
    /**
     * Legacy flag. Short VO is always silence-padded now (never slowed with atempo).
     */
    padShortVoiceover?: boolean;
}): SocialVideoTimeline;
/** FFmpeg scale+crop chain for a layout (force cover, then crop to exact frame). */
declare function scaleCropFilter(width: number, height: number, zoom?: number): string;

/**
 * 9:16 UI stills: capture size and Ken Burns bounds.
 * Desktop screenshots are wider than the frame. Pan stays inside the inner
 * content column (outer gutters are not traversable) and every still moves.
 */
/** Mobile/tablet viewport so Staff cards stack and fill a 9:16 frame. */
declare const UI_STILL_CAPTURE_VIEWPORT: {
    readonly width: 720;
    readonly height: 1280;
};
/** End zoom for stills. Start is 1.0. Subtle enough that titles stay readable. */
declare const UI_STILL_ZOOM_END = 1.06;
/**
 * Share of horizontal overflow the camera travels.
 * Inside the 10% to 18% band, centered, so the move does not run into the margins.
 */
declare const UI_PAN_TRAVEL = 0.14;
/** Left edge of that travel, as a fraction of overflow. 0.43 to 0.57. */
declare const UI_PAN_START: number;
/**
 * Each side of a landscape screenshot that is outer page gutter, not content.
 * Dropped before the pan so the window never starts in the empty margin.
 */
declare const UI_GUTTER_FRACTION = 0.18;
/** Vertical crop sits in the upper part of the scaled still so the subject stays above the caption. */
declare const UI_FOCAL_Y = 0.35;
declare function uiStillPanOffsets(overflow: number): {
    start: number;
    end: number;
};
/**
 * PLAT-545: Ken Burns supersampling. zoompan and crop place the window on whole input pixels, so
 * a slow zoom or pan over an input only ~6% bigger than the 720x1280 canvas hops 1 to 2 px back
 * and forth every few frames (the shaky AF TikToks). Scaling the input this many times larger
 * first makes each hop 1/4 px, which reads as smooth. Measured with shake.ts on the same still at
 * 720 wide: K=1 0.78 px RMS jitter, K=4 0.13 px. zoompan still writes straight to the canvas size,
 * so the extra cost is the bigger input scale only (about +0.4 s per 3.5 s scene).
 */
declare const KEN_BURNS_SUPERSAMPLE = 4;

/**
 * Multi-scene FFmpeg compositor for beat-sheet video.
 * Builds filter graphs programmatically (no per-video ad-hoc shell).
 * Ken Burns via scale+crop (or zoompan when available); xfade when available.
 */

declare const COMPOSITOR_XFADE_DURATION = 0.35;

type FfmpegFilterCapabilities = {
    zoompan: boolean;
    xfade: boolean;
    boxblur: boolean;
};
/** Probe ffmpeg -filters once per binary path. */
declare function detectFfmpegFilters(ffmpegPath: string): FfmpegFilterCapabilities;
/** Reset capability cache (tests). */
declare function resetFfmpegFilterCache(): void;
type CompositorSceneInput = {
    /** Absolute path to image or video file. */
    filePath: string;
    /** Original asset filename/url/alt, so the pre-render guard can see where the scene came from. */
    sourceLabel?: string;
    type: 'image' | 'video';
    duration: number;
    transition: SocialVideoTransition;
    cameraMotion: SocialVideoCameraMotion;
    /** On-screen hook for this beat. When set, it replaces proportional VO caption chunks. */
    captionText?: string;
    /**
     * contain: scale down and pad. Use for UI captures so labels are not cropped off the sides.
     * cover: fill the frame (default).
     */
    fit?: 'cover' | 'contain';
};
/**
 * Merge consecutive image scenes that share the same file bytes.
 * Prevents Ken Burns hard-resets when a brand resolver reused one still across beats.
 */
declare function coalesceIdenticalImageScenes(scenes: CompositorSceneInput[]): Promise<CompositorSceneInput[]>;
type BuildSceneFilterGraphOpts = {
    scenes: CompositorSceneInput[];
    width: number;
    height: number;
    /** true = 9:16 Shorts */
    isVertical: boolean;
    voiceoverSeconds?: number;
    captionCues?: CaptionCue[];
    /** Override detection (tests). */
    capabilities?: FfmpegFilterCapabilities;
    /** Use xfade when capability is present. Default true. */
    preferXfade?: boolean;
};
/**
 * Per-scene video prep: Ken Burns on stills; blur-pillarbox for 16:9 video in 9:16.
 */
declare function buildScenePrepFilter(sceneIndex: number, scene: CompositorSceneInput, opts: {
    width: number;
    height: number;
    isVertical: boolean;
    fps: number;
    caps: FfmpegFilterCapabilities;
}): string;
/**
 * Build a multi-scene filter_complex string. Labels [vout] and [aout].
 * Scene inputs are 0..n-1; audio is n; caption PNGs follow when cues are set.
 */
declare function buildSceneFilterGraph(opts: BuildSceneFilterGraphOpts): string;
/** One caption window per beat that supplied captionText. Times follow the scene cuts. */
declare function cuesFromSceneCaptions(scenes: Array<{
    duration: number;
    captionText?: string;
}>): CaptionCue[];
/** Sum scene durations with xfade overlap when using xfade. */
declare function beatSheetTotalSeconds(scenes: {
    duration: number;
}[], useXfade: boolean, xfadeDur?: number): number;
/**
 * Proportionally scale scene durations so joined length (with xfade overlaps)
 * equals the exact voiceover duration. Zero dead air / no early VO cutoff.
 */
declare function normalizeSceneDurationsToVoiceover<T extends {
    duration: number;
}>(scenes: T[], voiceoverSeconds: number, useXfade: boolean): T[];
/** Extend the last scene so joined duration reaches the layout floor (16:9 min 60s). */
declare function padScenesToDuration<T extends {
    duration: number;
}>(scenes: T[], targetSeconds: number, useXfade: boolean): T[];
/** Encode thread cap per scene clip (sequential path holds one scene in RAM). */
declare const COMPOSITOR_FFMPEG_THREADS = 1;
type AssembleBeatSheetVideoInput = {
    scenes: CompositorSceneInput[];
    voiceoverMp3: Buffer;
    captions: string;
    ctaOverlayText?: string | null;
    accentColor?: string | null;
    aspectRatio?: string | null;
    /** Optional CTA still (image buffer) for final scene override. */
    ctaStill?: Buffer | null;
    padShortVoiceover?: boolean;
    workDir?: string;
    keepWorkDir?: boolean;
    capabilities?: FfmpegFilterCapabilities;
    /**
     * Use xfade when the binary supports it. Ignored by the sequential encoder
     * (concat -c copy has hard cuts). Kept for API compatibility / tests.
     */
    preferXfade?: boolean;
    /**
     * Prefer zoompan Ken Burns when available. Default true off Render;
     * scale+crop on low-RAM hosts.
     */
    preferZoompan?: boolean;
    /** Aborts the ffmpeg child so a route timeout actually stops the encode. */
    signal?: AbortSignal;
    /**
     * When false, identical stills stay separate cuts so each beat keeps its caption window.
     * Default true (legacy Ken Burns continuity).
     */
    coalesceIdenticalStills?: boolean;
};
type AssembleBeatSheetVideoResult = {
    bytes: Buffer;
    mimeType: 'video/mp4';
    width: number;
    height: number;
    durationMs: number;
    path: string;
    timeline: SocialVideoTimeline;
    usedXfade: boolean;
    usedZoompan: boolean;
    /** True when scenes were encoded one-at-a-time then concat -c copy. */
    usedSequential: boolean;
};
/** Map global caption cues into a scene's local timeline. */
declare function captionCuesForSceneWindow(cues: CaptionCue[], sceneStartSec: number, sceneDuration: number): Array<{
    text: string;
    localStart: number;
    localEnd: number;
}>;
/**
 * Assemble a multi-scene beat-sheet mp4.
 *
 * Two-stage (default): encode each scene to a tiny intermediate mp4 one at a
 * time, then `ffmpeg -f concat -c copy` + mux VO. Peak RAM stays near one
 * scene (~40MB) instead of 8–12 simultaneous streams (OOM on Render standard).
 */
declare function assembleBeatSheetVideo(input: AssembleBeatSheetVideoInput): Promise<AssembleBeatSheetVideoResult>;

/**
 * Short host/path label (no scheme). Kept for callers that still want a compact
 * URL string elsewhere. Not burned into the video CTA banner: the tap uses
 * post.linkUrl on publish, and long URLs clipped in the end card.
 */
declare function shortOfferLabel(url?: string | null): string;
declare function burnCtaBannerOnStill(still: Buffer, opts: {
    ctaText: string;
    accentColor?: string;
    /** Ignored. Link tap uses post.linkUrl; do not paint URLs on the end card. */
    offerUrl?: string | null;
    width?: number;
    height?: number;
}): Promise<Buffer>;
/**
 * Full-frame transparent PNG with only the lower-third caption bar.
 * Used as a timed FFmpeg overlay so captions track spoken lines.
 */
declare function renderCaptionOverlayPng(captions: string, width?: number, height?: number): Promise<Buffer | null>;
/** Overlay a bottom caption bar on a still. Returns PNG bytes (or the original still if no text/font). */
declare function burnCaptionOnStill(still: Buffer, captions: string, width?: number, height?: number): Promise<Buffer>;

type AssembleVerticalVideoInput = {
    hookStill: Buffer;
    bodyStill: Buffer;
    voiceoverMp3: Buffer;
    /** Kept for callers. Generate video does not burn this into the picture. */
    captions: string;
    /** Closing CTA button text burned onto the final card (last ~3s). */
    ctaOverlayText?: string | null;
    /** Brand accent hex for the CTA button (e.g. #ff6600). */
    accentColor?: string | null;
    /** Offer URL shown under the CTA button. */
    offerUrl?: string | null;
    /** Draft aspect. Default 9:16 Shorts/Reels. */
    aspectRatio?: string | null;
    /**
     * When true, short archive VO is silence-padded to the floor (no atempo stretch).
     * Use for saved Rob MP3 samples.
     */
    padShortVoiceover?: boolean;
    /** Optional work directory. Created when missing; cleaned unless keepWorkDir. */
    workDir?: string;
    keepWorkDir?: boolean;
    /**
     * Explicit segment lengths. When omitted, duration follows VO clamped to the
     * layout policy (9:16 floor 15 / max 60; 16:9 floor 60 / full VO).
     */
    hookSeconds?: number;
    bodySeconds?: number;
    /** Kills the ffmpeg process when the route deadline fires. */
    signal?: AbortSignal;
};
type AssembleVerticalVideoResult = {
    bytes: Buffer;
    mimeType: 'video/mp4';
    width: number;
    height: number;
    durationMs: number;
    path: string;
    timeline: SocialVideoTimeline;
};
/**
 * Escape helpers kept for tests / callers that still quote caption text.
 * Captions are no longer passed through ffmpeg drawtext (static builds lack it).
 */
declare function escapeDrawtext(text: string): string;
/** Probe media duration in seconds via ffmpeg -i stderr. */
declare function probeMediaDurationSeconds(ffmpegPath: string, filePath: string): number;
/**
 * Build an atempo chain for rate in (0, ∞). Each filter is clamped to 0.5–2.0.
 * rate = voSeconds / totalSeconds slows speech so it fills the cut.
 */
declare function atempoChain(rate: number): string;
/**
 * Filter graph using only filters present in minimal static ffmpeg builds
 * (no drawtext, no zoompan). Body gets a mild static crop-zoom via scale+crop.
 * Short VO is silence-padded to the floor (never slowed). Long VO is trimmed.
 * Optional closing CTA still is input 2; audio is then input 3.
 */
declare function buildVerticalFilterGraph(opts: {
    captions: string;
    hookSeconds: number;
    bodySeconds: number;
    /** Final CTA card length. When > 0, expects a third video input. */
    ctaEndSeconds?: number;
    width?: number;
    height?: number;
    /** Natural VO length; when shorter than the cut, speech is silence-padded (never slowed). */
    voiceoverSeconds?: number;
    /** Legacy; short VO always pads. Kept so callers do not break. */
    padShortVoiceover?: boolean;
    /**
     * Timed caption overlays. When set, expects one transparent PNG input per cue
     * after the audio input. Labels [vout] on the final overlay.
     */
    captionCues?: CaptionCue[];
}): string;
/**
 * Stitch hook + body stills + voiceover into an H.264/AAC mp4 for the draft aspect.
 * Captions are timed PNG overlays (satori) so the lower-third tracks spoken lines.
 */
declare function assembleVerticalVideo(input: AssembleVerticalVideoInput): Promise<AssembleVerticalVideoResult>;

/** Soft-wrap CTA overlay into up to `maxLines` lines (word boundaries). */
declare function wrapCtaOverlayLines(text: string, maxLineChars?: number, maxLines?: number): string[];
/**
 * On-screen CTA copy for the final Shorts card.
 * Prefers the draft CTA (strong verb), falls back to a Book/Upgrade line.
 * Kept short enough to wrap cleanly across two lines in the accent banner.
 */
declare function videoCtaOverlayText(draft: SocialPostDraft, brandName?: string): string;
declare function videoCtaPillText(draft: SocialPostDraft, brandName?: string, offerUrl?: string | null): string;
/**
 * Append the on-screen CTA to the spoken voiceover when it is missing,
 * so TTS and the end-card banner say the same ask.
 */
declare function ensureVoiceoverEndsWithCta(voiceover: string, ctaOverlay: string): string;

/**
 * Sync resolve. Prefer SOCIAL_FFMPEG_PATH, staged bin/ffmpeg, ffmpeg-static,
 * then system paths. Does not download.
 */
declare function resolveFfmpegPath(): string;
declare function ffmpegAvailable(): boolean;
/**
 * Resolve ffmpeg, downloading a static build into /tmp when the deploy did not
 * ship a binary (common on Vercel serverless NFT). Sets SOCIAL_FFMPEG_PATH.
 */
declare function ensureFfmpegPath(): Promise<string>;

/** Unapproved renders live here. Cleanup may delete only this prefix. */
declare const UNAPPROVED_VIDEO_PREFIX = "staff-video/unapproved/";
/** Approved renders move here so a later cleanup cannot remove a live post. */
declare const APPROVED_VIDEO_PREFIX = "staff-video/approved/";
declare const UNAPPROVED_VIDEO_RETENTION_MS: number;
type VideoRetentionRecord = {
    key: string;
    /** ISO time the object was written. */
    lastModified: string;
    /** Set when Staff approved the render. Cleanup must skip these. */
    approvedAt?: string | null;
    /** Scheduled or published. Never delete, even if the key is still unapproved. */
    live?: boolean;
    /**
     * Brand stores a URL (and maybe an R2 key outside the staff-video prefixes).
     * Delete that key only when it is old, not approved, and not live.
     */
    urlOnly?: boolean;
};
type VideoObjectStore = {
    copy(fromKey: string, toKey: string): Promise<void>;
    remove(key: string): Promise<void>;
};
/** Key inside a public video URL, or null when the URL is not an R2 staff-video object. */
declare function videoObjectKey(url: string | null | undefined): string | null;
/** Approved key for an unapproved object. Null when the key is not an unapproved render. */
declare function approvedVideoKey(key: string): string | null;
declare function rewriteVideoUrl(url: string, fromKey: string, toKey: string): string;
/**
 * Keys cleanup may delete. Check by object key across all rows:
 * never delete a key that any other post still uses while scheduled, publishing,
 * published, or approved (approvedAt set).
 * URL-only rows are deleted only when `urlOnly` is set and they are still unapproved.
 */
declare function unapprovedVideoKeysToDelete(records: VideoRetentionRecord[], now?: Date): string[];
/** Copy an unapproved object to the approved prefix and remove the old key. */
declare function moveVideoToApprovedPrefix(store: VideoObjectStore, url: string): Promise<{
    url: string;
    fromKey: string;
    toKey: string;
} | null>;

type VideoShake = {
    method: 'frame-shift-v1';
    /** RMS jitter in output pixels (full-size frame). */
    score: number;
    /** 95th percentile jitter in output pixels. */
    p95: number;
    /** Frame pairs measured (cuts excluded). */
    pairs: number;
    shaky: boolean;
    at?: string;
};
/** Global shift of b relative to a, in sample pixels, or null for a cut. */
declare function frameShift(a: Uint8Array, b: Uint8Array, w: number, h: number): {
    dx: number;
    dy: number;
} | null;
/** Shake score from a sequence of per-pair shifts (null = cut), in sample pixels times `scale`. */
declare function shakeFromShifts(shifts: Array<{
    dx: number;
    dy: number;
} | null>, scale: number): VideoShake;
/** Shake score from decoded grayscale frames of one size. */
declare function shakeFromGrayFrames(frames: readonly Uint8Array[], w: number, h: number, scale: number): VideoShake;
/** Width and height of the first video stream, from ffmpeg's input banner. */
declare function parseVideoSize(banner: string): {
    width: number;
    height: number;
} | null;
/**
 * Measure a video file (or a URL ffmpeg can read). The score is in pixels of the video's own
 * width. Decodes a `sampleWidth`-wide grayscale copy (default 360). Rejects if ffmpeg cannot read it.
 */
declare function measureVideoShake(input: string, opts: {
    ffmpegPath: string;
    sampleWidth?: number;
    maxSeconds?: number;
    signal?: AbortSignal;
}): Promise<VideoShake>;
/** Measure rendered bytes (written to a temp file, removed after). */
declare function measureVideoShakeBytes(bytes: Buffer, opts: {
    ffmpegPath: string;
    sampleWidth?: number;
    signal?: AbortSignal;
}): Promise<VideoShake>;

type CoverTarget = 'youtube-long' | 'youtube-short' | 'instagram-reel';
/** YouTube long thumb 1920x1080 (min 1280x720); Shorts and Reels covers are 9:16. */
declare const COVER_SIZES: Record<CoverTarget, {
    width: number;
    height: number;
}>;
declare function coverTargetFor(channel: string, format: string): CoverTarget | null;
/** Argument list for one JPEG frame at `atSeconds`, cover-cropped to the target size. */
declare function coverFrameArgs(input: string, out: string, target: CoverTarget, atSeconds: number): string[];
/** Extract a JPEG cover from an mp4. Defaults to 1s in (past the title-card fade). */
declare function extractCoverFrame(video: Buffer, target: CoverTarget, atSeconds?: number): Promise<{
    bytes: Buffer;
    mime: 'image/jpeg';
    width: number;
    height: number;
}>;

/**
 * Opening title card for 9:16 Shorts.
 * Wraps and scales the THIS-post headline into the 1080x1920 (or 720x1280 encode)
 * safe zone so typography is never cropped or reused from a stale default.
 */
declare const TITLE_CARD_CANONICAL: {
    readonly width: 1080;
    readonly height: 1920;
};
type TitleCardSafeZone = {
    x: number;
    y: number;
    width: number;
    height: number;
};
type TitleCardLayout = {
    headline: string;
    width: number;
    height: number;
    fontSize: number;
    lines: string[];
    blockWidth: number;
    blockHeight: number;
    safe: TitleCardSafeZone;
    overflow: boolean;
};
type HeadlineSource = {
    overlayText?: string | null;
    hook?: string | null;
    caption?: string | null;
    title?: string | null;
    body?: string | null;
};
/** TikTok / Reels chrome: top status, bottom caption row, right action column. */
declare function titleCardSafeZone(width: number, height: number): TitleCardSafeZone;
/** True when the candidate headline is clearly taken from this post's copy. */
declare function headlineIsGroundedInPost(headline: string, corpus: string): boolean;
declare function toTitleCaseHeadline(text: string): string;
/**
 * Use this post's headline. A stale overlay (for example a default marketing
 * slogan) is ignored when it is not grounded in the hook, caption, title, or body.
 */
declare function headlineFromPost(input: HeadlineSource): string;
/**
 * Wrap and shrink the headline until every line sits inside the safe zone.
 * overflow is true only when even the minimum font still will not fit.
 */
declare function layoutTitleCard(headline: string, width: number, height: number): TitleCardLayout;
declare function titleCardOverflows(layout: TitleCardLayout): boolean;
/** SVG for the title card (used by the PNG renderer and tests). */
declare function titleCardSvg(layout: TitleCardLayout, opts?: {
    background?: string;
    color?: string;
    postId?: string;
}): string;
/**
 * Rasterize a title card. Uses resvg so this runs without a browser.
 * Callers should fail the render when layout.overflow is true before calling this.
 */
declare function renderTitleCardPng(layout: TitleCardLayout, opts?: {
    background?: string;
    color?: string;
    postId?: string;
}): Promise<Buffer>;

/**
 * Fail a Shorts render before TTS / ffmpeg when the title will overflow
 * or a banned name is present in source captures or OCR-able text.
 */

type PreRenderSourceRef = {
    url?: string | null;
    filePath?: string | null;
    filename?: string | null;
    alt?: string | null;
    caption?: string | null;
    /** Optional OCR / on-screen text extracted from the capture. */
    ocrText?: string | null;
};
type PreRenderValidationInput = {
    headlineSource: HeadlineSource;
    /** Encode size. Defaults to 1080x1920 logical safe zone (also valid at 720x1280). */
    width?: number;
    height?: number;
    /** Brand slug (pavilion applies the marketing name ban). */
    brand?: string | null;
    /**
     * When true, the render is for a demo.onpavilion.com page, not a marketing post.
     * Riverside may appear only in that case. SHMS / Stone Hill still fail.
     */
    demoTenant?: boolean;
    sources?: PreRenderSourceRef[];
    /** Extra haystacks (draft caption, voiceover, filenames already joined). */
    textBlobs?: string[];
};
type PreRenderValidationIssue = {
    code: 'title_overflow' | 'empty_headline' | 'banned_term';
    message: string;
    term?: string;
    excerpt?: string;
};
type PreRenderValidationResult = {
    ok: boolean;
    headline: string;
    layout: TitleCardLayout;
    issues: PreRenderValidationIssue[];
    bannedHits: BannedTermHit[];
};
declare function validateShortsPreRender(input: PreRenderValidationInput): PreRenderValidationResult;
declare function assertShortsPreRender(input: PreRenderValidationInput): PreRenderValidationResult;

type SocialVideoStillPair = {
    hookStill: Buffer;
    bodyStill: Buffer;
    hookMime?: string;
    bodyMime?: string;
};
type RenderSocialVideoInput = {
    draft: SocialPostDraft;
    /** Pre-rendered stills for the draft aspect. Required unless makeStills is provided. */
    stills?: SocialVideoStillPair;
    /** Build hook/body stills from the draft when stills are not passed. */
    makeStills?: (draft: SocialPostDraft) => Promise<SocialVideoStillPair>;
    voice?: string;
    /** Path to a saved voiceover MP3 (Rob archive). Prefer over any TTS API. */
    voiceoverFile?: string;
    /** Brand display name (spoken CTA + overlay fallback). */
    brandName?: string;
    /** Brand accent hex for the final CTA button. */
    accentColor?: string;
    /** Offer URL shown under the CTA button. */
    offerUrl?: string | null;
    /** Brand product slug for HSKRG platform TTS logging. */
    product?: string;
    /** Workspace the voice cap is counted against. */
    workspace?: string;
    /** Draft id forwarded to platform TTS logs. */
    postId?: string;
    /** Client desks use the neutral Edge voice and do not call paid TTS. */
    skipPlatform?: boolean;
    /** Client desks: never Rob archive / local clone. */
    skipLocalClone?: boolean;
    /** Optional ElevenLabs voice id override (HSKRG default when omitted). */
    elevenLabsVoiceId?: string;
    /**
     * PLAT-496: extra voice ids Rob approved for this brand (the kit voice id). Without it only the
     * Rob-HSKRG voice may narrate, as before.
     */
    allowedVoiceIds?: string[];
    /** Optional explicit segment lengths (otherwise VO + layout policy). */
    hookSeconds?: number;
    bodySeconds?: number;
    /**
     * Resolved beat-sheet scenes (file paths already on disk).
     * When set with draft.visual.storyboard.beats, uses the multi-scene compositor.
     */
    beatScenes?: CompositorSceneInput[];
    /** Keep repeated stills as separate cuts so each beat caption stays on its line. */
    coalesceIdenticalStills?: boolean;
    workDir?: string;
    keepWorkDir?: boolean;
    /** Low-RAM: disable xfade (default follows SOCIAL_VIDEO_LOW_RAM / RENDER). */
    preferXfade?: boolean;
    /** Low-RAM: disable zoompan Ken Burns. */
    preferZoompan?: boolean;
    /** When set, thin long-form VO is expanded to 140 to 220 words before TTS. */
    openaiKey?: string;
    topic?: string;
    /**
     * Keep the draft storyboard voiceover as written. Skip long-form expand and
     * Short/long word-count hard fails (used by preserve-status polish regenerates).
     */
    preserveVoiceover?: boolean;
    /** Stops TTS and kills ffmpeg when the route deadline fires. */
    signal?: AbortSignal;
    /** Source capture URLs, filenames, alts, and optional OCR text. */
    sourceRefs?: PreRenderSourceRef[];
    /** When true, Riverside may appear only for a demo.onpavilion.com render. */
    demoTenant?: boolean;
    /** Also extract a cover frame (YouTube thumb, IG Reels cover) from the render. */
    coverTarget?: CoverTarget;
    /** Channel and format of the post; picks the cover target when coverTarget is not set. */
    channel?: string;
    format?: string;
    /** PLAT-545: set false to skip the post-render shake measure (tests with fake bytes). */
    shakeCheck?: boolean;
};
type RenderSocialVideoResult = {
    bytes: Buffer;
    mimeType: 'video/mp4';
    width: number;
    height: number;
    durationMs: number;
    voice: string;
    captions: string;
    aspectRatio: string;
    /** Resolved cut: floor stretch / trim flags for Staff meta. */
    timeline: SocialVideoTimeline;
    /** True when the brand end card fills the closing seconds (timeline.ctaEndSeconds > 0). */
    endCard: boolean;
    /** House-spec metadata every render stamps onto the draft aiMeta (PLAT-274). */
    aiMeta: RenderAiMeta;
    /** Cover frame for YouTube / IG Reels. */
    cover?: {
        bytes: Buffer;
        mime: 'image/jpeg';
        width: number;
        height: number;
    };
    /** Unique poster for this post (title card). */
    posterBytes?: Buffer;
    posterHash?: string;
    headline?: string;
};
/** Metadata every render stamps onto the draft aiMeta so the creative validator can check it. */
type RenderAiMeta = {
    renderHash: string;
    videoEndCard: boolean;
    videoCaptionsBurned: boolean;
    videoWidth: number;
    videoHeight: number;
    /** PLAT-545: frame jitter measured on the rendered file (no videoUrl yet: add it when stored). */
    videoShake?: VideoShake;
};
type RenderBody = Omit<RenderSocialVideoResult, 'aiMeta'>;
/** Fail a render with no end card; stamp aiMeta from what was actually measured. */
declare function stampRender(renderHash: string, body: RenderBody): RenderSocialVideoResult;
/**
 * The house voice check, before any TTS or ffmpeg spend. Brand desks narrate with Rob-HSKRG, or a
 * kit voice Rob approved (allowedVoiceIds, PLAT-496). Client desks on Edge / local clone are exempt.
 */
declare function houseVoiceProblem(input: Pick<RenderSocialVideoInput, 'skipPlatform' | 'skipLocalClone' | 'elevenLabsVoiceId' | 'allowedVoiceIds'>): string | null;
/** Stable hash of everything that changes the rendered video for a draft. */
declare function socialVideoRenderHash(input: RenderSocialVideoInput): string;
type RenderOnceResult = {
    skipped: true;
    reason: 'skipped, already rendered';
    renderHash: string;
} | {
    skipped: false;
    renderHash: string;
    result: RenderSocialVideoResult;
};
/**
 * Render only when the draft has no good video for this render hash.
 * `existingRenderHash` is the hash stored with the draft's current video (if any).
 */
declare function renderSocialVideoOnce(input: RenderSocialVideoInput & {
    existingRenderHash?: string | null;
}, log?: (line: string) => void): Promise<RenderOnceResult>;
/**
 * Turn a video SocialPostDraft (storyboard + stills) into an mp4.
 * Aspect comes from draft.visual.aspectRatio (9:16 Shorts default, or 16:9 long-form).
 * Duration follows edge-tts VO, clamped to the layout floor/cap.
 */
declare function renderSocialVideo(input: RenderSocialVideoInput): Promise<RenderSocialVideoResult>;

/**
 * Brand Staff voiceover via HSKRG platform (platform.hskrg.com).
 * ElevenLabs API key lives only on the hskrg Vercel project.
 * Brands authenticate with the existing fleet connect secret
 * (HSKRG_GBP_CONNECT_SECRET or CRON_SECRET matching platform).
 */
/** Rob-HSKRG. The only voice id Generate video may store. */
declare const ROB_HSKRG_VOICE_ID = "FuTer9FwKXtQWNVaEkED";
/** Stored on the post when platform TTS succeeds. */
declare const HSKRG_PLATFORM_TTS_VOICE_ID = "FuTer9FwKXtQWNVaEkED";
/**
 * Platform audio is always Rob-HSKRG. A missing header or the old placeholder
 * still stores that id. Andrew and any other id are refused.
 */
declare function storedPlatformVoiceId(header: string | null | undefined, 
/** PLAT-496: extra voice ids Rob approved (a brand kit voiceId). Rob-HSKRG is always allowed. */
allowedVoiceIds?: readonly string[]): string;
declare function hskrgPlatformOrigin(): string;
/** Shared brand → platform bearer (same as GBP Connect). */
declare function hskrgPlatformConnectSecret(): string;
declare function hskrgPlatformTtsConfigured(): boolean;
type PlatformTtsInput = {
    text: string;
    voiceId?: string;
    modelId?: string;
    product?: string;
    workspace?: string;
    postId?: string;
    /** PLAT-496: approved kit voice ids the platform may answer with. */
    allowedVoiceIds?: string[];
};
type PlatformTtsResult = {
    bytes: Buffer;
    voiceId: string;
    modelId: string;
};
/**
 * POST /api/staff/social/tts on platform.hskrg.com.
 * Returns null when the brand has no connect secret (caller falls through).
 * Throws when the secret is set but the platform call fails.
 */
declare function synthesizeViaHskrgPlatform(input: PlatformTtsInput): Promise<PlatformTtsResult | null>;

/**
 * Default Edge neural voice for Staff Generate video.
 * Speaks the draft storyboard.voiceover text (never a bundled sample by default).
 * Override with SOCIAL_TTS_VOICE=en-US-AvaNeural (or any Edge Neural id).
 */
declare const DEFAULT_SOCIAL_VOICE = "en-US-AndrewNeural";
/** High-energy Shorts pace for Edge prosody. Never slow below 1.0x in assemble. */
declare const DEFAULT_SOCIAL_VOICE_RATE = "+8%";
/** Slight upward pitch for livelier Edge delivery. */
declare const DEFAULT_SOCIAL_VOICE_PITCH = "+2Hz";
/** Bundled filename for optional Rob / Bobby G archive sample (explicit opt-in only). */
declare const ROB_ARCHIVE_VOICE_FILENAME = "rob_bobby_g.mp3";
/** Stable id reported in render meta when an archive sample is used. */
declare const ROB_ARCHIVE_VOICE_ID = "archive:rob_bobby_g";
/** Voice id when SOCIAL_LOCAL_TTS_URL (mlx clone from rob_voice_sample) succeeds. */
declare const ROB_LOCAL_VOICE_ID = "local:rob_clone";

type SynthesizeVoiceoverInput = {
    /** Spoken script. Required for Edge TTS (Staff Generate path). */
    text: string;
    /** Edge neural voice id. */
    voice?: string;
    /** Prosody rate for Edge TTS, e.g. +5%. */
    rate?: string;
    /** Prosody pitch for Edge TTS, e.g. +0Hz. */
    pitch?: string;
    /** Prosody volume for Edge TTS, e.g. +0% or default. */
    volume?: string;
    /**
     * Explicit path to a saved voiceover MP3/M4A.
     * Only used when set (or SOCIAL_VOICEOVER_FILE / SOCIAL_TTS_USE_ARCHIVE=1).
     * Never auto-selected for normal Staff Generate.
     */
    voiceoverFile?: string;
    /** Force Edge even if an archive path is set. */
    forceEdge?: boolean;
    /** Skip HSKRG platform ElevenLabs (dev / offline). */
    skipPlatform?: boolean;
    /** Never use Rob local clone or archive sample (client desks). */
    skipLocalClone?: boolean;
    /** Optional ElevenLabs voice id override (platform uses HSKRG default when omitted). */
    elevenLabsVoiceId?: string;
    /**
     * PLAT-496: voice ids Rob approved besides Rob-HSKRG (a brand kit voiceId). Without it only
     * the Rob-HSKRG voice is stored, exactly as before.
     */
    allowedVoiceIds?: string[];
    /** Brand product slug forwarded to platform (businessrocket | pavilion | auraflux). */
    product?: string;
    /** Workspace the usage cap is counted against. */
    workspace?: string;
    /** Draft id, logged with the platform TTS status. */
    postId?: string;
    /** Optional destination path. When omitted, writes a unique temp file per call. */
    outPath?: string;
};
type SynthesizeVoiceoverResult = {
    bytes: Buffer;
    path: string;
    mimeType: 'audio/mpeg' | 'audio/mp4' | 'audio/wav';
    voice: string;
    rate: string;
    pitch: string;
    /** platform = HSKRG ElevenLabs; local = Rob clone; edge = Edge neural; archive = saved file. */
    provider: 'platform' | 'local' | 'archive' | 'edge';
    /** True when FFmpeg polish ran (aresample + loudnorm). */
    polished?: boolean;
};
/**
 * Candidate paths for an explicit archive sample.
 * Bundled Rob/Bobby files are listed only when SOCIAL_TTS_USE_ARCHIVE=1 (or
 * an explicit path / SOCIAL_VOICEOVER_FILE is provided).
 */
declare function resolveArchiveVoiceoverCandidates(explicit?: string): string[];
/** Resolve an explicit archived voice file, or null. */
declare function resolveArchiveVoiceoverPath(explicit?: string): Promise<string | null>;
/** Unique temp path per render so prior VO files are never reused. */
declare function uniqueVoiceoverOutPath(text?: string): string;
/**
 * Produce voiceover audio from the draft script.
 * Order: explicit archive → HSKRG platform ElevenLabs → local Rob clone → Edge AndrewNeural.
 * Brands never hold SOCIAL_ELEVENLABS_API_KEY; they call platform.hskrg.com with the fleet connect secret.
 */
declare function synthesizeVoiceover(input: SynthesizeVoiceoverInput): Promise<SynthesizeVoiceoverResult>;

/**
 * Clean Shorts VO post-process: tiny fade-in + resample + loudnorm to -16 LUFS.
 * No atempo. No silenceremove. Applies to future renders only (no re-render of old cuts).
 */
declare const VOICEOVER_PLAYBACK_RATE = 1;
/** @deprecated Kept for API compat; polish no longer time-stretches. */
declare const VOICEOVER_MAX_SILENCE_SECONDS = 0.25;
/** @deprecated Presence EQ removed from default polish (artifact risk). */
declare const VOICEOVER_PRESENCE_HZ = 4000;
declare const VOICEOVER_PRESENCE_GAIN_DB = 0;
/** Integrated loudness target (LUFS) for voiceover polish. */
declare const VOICEOVER_LOUDNORM_I = -16;
/** Soft fade-in so the first sample is not a click. */
declare const VOICEOVER_FADE_IN_SECONDS = 0.03;
/** @deprecated Lead adelay removed (double-pad caused onset issues). */
declare const VOICEOVER_START_PAD_MS = 0;
type PolishVoiceoverInput = {
    bytes: Buffer;
    /** Destination mp3 path. Unique temp path when omitted. */
    outPath?: string;
    /** Ignored; polish no longer applies atempo. Kept for callers. */
    rate?: number;
    /** Skip polish when false / SOCIAL_TTS_POLISH=0. */
    enabled?: boolean;
    /** Hint for temp input extension (.mp3 vs .wav). */
    mimeType?: 'audio/mpeg' | 'audio/wav' | 'audio/mp4';
};
type PolishVoiceoverResult = {
    bytes: Buffer;
    path: string;
    mimeType: 'audio/mpeg';
    polished: boolean;
    filter: string;
};
/**
 * FFmpeg filter: soft fade-in + 44.1 kHz resample + loudnorm to -16 LUFS.
 * Never atempo / silenceremove.
 */
declare function buildVoiceoverPolishFilter(_rate?: number): string;
/**
 * Post-process raw TTS / clone audio into clean Shorts VO.
 * No-op (returns input) when polish is disabled or ffmpeg fails (logs warn).
 */
declare function polishVoiceoverAudio(input: PolishVoiceoverInput): Promise<PolishVoiceoverResult>;

declare function escapeXmlText(value: string): string;
/**
 * Inject emphasis around key Shorts phrases. Escapes plain text segments.
 * Does not wrap speak/voice/prosody (caller owns the outer SSML shell).
 */
declare function injectVoiceoverEmphasis(text: string): string;
declare function buildEdgeVoiceoverSsml(input: {
    text: string;
    voice: string;
    rate?: string;
    pitch?: string;
    volume?: string;
    lang?: string;
}): string;
/**
 * Speak a full SSML document via Edge websocket without escaping our markup.
 * node-edge-tts ttsPromise escapes XML, so emphasis tags must use this path.
 */
declare function synthesizeEdgeSsml(ssml: string, outPath: string, opts?: {
    timeoutMs?: number;
    outputFormat?: string;
}): Promise<Buffer>;

/**
 * Beat-synced video manifest.
 * Parse Staff Write copy into 3 to 5 beats before TTS or screen capture
 * so each spoken line maps to one visual, including every named product feature.
 */
type VideoVisualType = 'ui_capture' | 'broll_motion' | 'cta_card';
interface VideoUiAction {
    action: 'click' | 'hover' | 'select' | 'scroll' | 'highlight';
    selector: string;
    value?: string;
}
interface VideoBeat {
    id: string;
    /** Spoken sentence taken from the post copy. Feature names are kept verbatim. */
    voiceoverLine: string;
    /** 3 to 6 word on-screen hook. */
    captionText: string;
    visualType: VideoVisualType;
    route?: string;
    targetSelector?: string;
    uiActions?: VideoUiAction[];
    /** Set after TTS. Sentence-weighted against the rendered voiceover duration. */
    audioStartSec?: number;
    audioEndSec?: number;
}
interface VideoSceneDefinition {
    id: string;
    label: string;
    keywords: RegExp;
    route: string;
    targetSelector: string;
    uiActions?: VideoUiAction[];
    viewport?: {
        width: number;
        height: number;
        deviceScaleFactor?: number;
    };
}
/** Phone viewport so 9:16 capture stacks UI instead of cropping a desktop layout. */
declare const VERTICAL_UI_VIEWPORT: {
    readonly width: 430;
    readonly height: 932;
    readonly deviceScaleFactor: 2;
};
type PlanVideoBeatsInput = {
    /** Staff Write copy: hook, body, and CTA. */
    writeText: string;
    /** Existing storyboard voiceover. Used only when Write copy has no feature lines. */
    voiceover?: string | null;
    cta?: string | null;
    registry?: VideoSceneDefinition[] | null;
    maxBeats?: number;
};
/** Bullets and sentences, in reading order. */
declare function splitCopyLines(text: string): string[];
/**
 * Verbatim window around a feature mention.
 * Keeps the words that name the feature. Does not paraphrase.
 */
declare function verbatimClause(sentence: string, keywords?: RegExp, maxWords?: number): string;
/**
 * Spoken beat line. Always starts at the clause opening so openings like
 * "Say goodbye to…" are not clipped to mid-sentence keyword windows.
 */
declare function spokenClauseForBeat(sentence: string, keywords?: RegExp, maxWords?: number): string;
/** 3 to 6 word caption. Prefer the feature phrase when it already fits. */
declare function captionFromLine(line: string, keywords?: RegExp): string;
/**
 * Turn Write copy into a sequential manifest.
 * Every registry feature named in the copy becomes its own ui_capture beat.
 */
declare function planVideoBeats(input: PlanVideoBeatsInput): VideoBeat[];
/** Join beat lines into the script TTS should speak. */
declare function voiceoverFromBeats(beats: VideoBeat[]): string;
/**
 * Sentence-level timing against a known voiceover duration.
 * Weight is the spoken line length, so a longer sentence holds its visual longer.
 * Call this after TTS with the probed audio duration.
 */
declare function assignBeatTimestamps<T extends {
    voiceoverLine: string;
}>(beats: T[], totalSeconds: number): Array<T & {
    audioStartSec: number;
    audioEndSec: number;
}>;
declare function logVideoBeatManifest(beats: VideoBeat[], meta?: {
    postId?: string;
    timing?: string;
}): string;
type FocusBox = {
    x: number;
    y: number;
    width: number;
    height: number;
};
type FocusViewport = {
    width: number;
    height: number;
};
/**
 * Scale around a target's center so the control stays fully inside the padded frame.
 * Scale never drops below 1, so we do not shrink a control off the sides.
 * Cap keeps type readable.
 */
declare function focusTransformForBox(box: FocusBox, viewport: FocusViewport, pad?: number): {
    scale: number;
    originX: number;
    originY: number;
};
/** Lower-middle caption inset. Stays above the bottom 20% player-control band. */
declare function captionSafeBottomPx(width: number, height: number): number;

/**
 * Feature-to-UI scenes the video planner is allowed to select.
 * AuraFlux product routes only. Brands pass their own registry into planVideoBeats.
 * Selectors are data-video-target attributes on the live app, not guessed class names.
 */

declare const AURAFLUX_VIDEO_SCENE_REGISTRY: VideoSceneDefinition[];

type PosterFrameInput = {
    postId: string;
    /** Unique title-card bytes for this post (preferred). */
    titleCard?: Buffer | null;
    /** Fallback still; mixed with postId so two posts never share a fingerprint. */
    fallback?: Buffer | null;
};
type PosterFrameResult = {
    bytes: Buffer;
    /** sha256 hex; unique per post when title card or postId is present. */
    hash: string;
    source: 'title_card' | 'post_unique_fallback';
};
declare function posterFrameHash(postId: string, bytes: Buffer, source: string): string;
/**
 * Prefer the title card (already unique to this headline / post).
 * If only a shared still is available, prefix it with the post id so the
 * stored poster fingerprint cannot collide with another post.
 */
declare function uniquePosterFrame(input: PosterFrameInput): PosterFrameResult;
declare function postersAreUnique(a: PosterFrameResult, b: PosterFrameResult): boolean;

/**
 * Re-encode a video to an exact conform target (PLAT-476): scale, crop or pad, setsar=1, H.264
 * yuv420p, AAC. Moved from the Rob Referrals desk so every Staff surface shares it. Throws on an
 * ffmpeg failure (the caller turns it into a reject). Node only.
 */

declare function conformVideo(bytes: Buffer, action: 'scale' | 'crop' | 'pad', t: Pick<ConformTarget, 'width' | 'height'>, ffmpegPath?: string): Promise<Buffer>;

export { APPROVED_VIDEO_PREFIX, AURAFLUX_VIDEO_SCENE_REGISTRY, type AssembleBeatSheetVideoInput, type AssembleBeatSheetVideoResult, type AssembleVerticalVideoInput, type AssembleVerticalVideoResult, type BuildSceneFilterGraphOpts, COMPOSITOR_FFMPEG_THREADS, COMPOSITOR_XFADE_DURATION, COVER_SIZES, type CaptionCue, type CompositorSceneInput, type CoverTarget, DEFAULT_SOCIAL_VOICE, DEFAULT_SOCIAL_VOICE_PITCH, DEFAULT_SOCIAL_VOICE_RATE, type FfmpegFilterCapabilities, type FocusBox, type FocusViewport, HSKRG_PLATFORM_TTS_VOICE_ID, type HeadlineSource, KEN_BURNS_SUPERSAMPLE, OVERNIGHT_VIDEO_MAX_FAILURES, type PendingVideoGeneratePost, type PlanVideoBeatsInput, type PlatformTtsInput, type PlatformTtsResult, type PolishVoiceoverInput, type PolishVoiceoverResult, type PosterFrameInput, type PosterFrameResult, type PreRenderSourceRef, type PreRenderValidationInput, type PreRenderValidationIssue, type PreRenderValidationResult, ROB_ARCHIVE_VOICE_FILENAME, ROB_ARCHIVE_VOICE_ID, ROB_HSKRG_VOICE_ID, ROB_LOCAL_VOICE_ID, type RenderOnceResult, type RenderSocialVideoInput, type RenderSocialVideoResult, SOCIAL_BODY_SECONDS, SOCIAL_CTA_END_SECONDS, SOCIAL_HOOK_SECONDS, SOCIAL_VIDEO_END_BUFFER_SECONDS, SOCIAL_VIDEO_GENERATING_STALE_MS, SOCIAL_VIDEO_HEIGHT, SOCIAL_VIDEO_LAYOUTS, SOCIAL_VIDEO_WIDTH, type SocialVideoDurationIssueInput, type SocialVideoLayout, type SocialVideoLayoutId, type SocialVideoStillPair, type SocialVideoTimeline, type SynthesizeVoiceoverInput, type SynthesizeVoiceoverResult, TITLE_CARD_CANONICAL, type TitleCardLayout, type TitleCardSafeZone, UI_FOCAL_Y, UI_GUTTER_FRACTION, UI_PAN_START, UI_PAN_TRAVEL, UI_STILL_CAPTURE_VIEWPORT, UI_STILL_ZOOM_END, UNAPPROVED_VIDEO_PREFIX, UNAPPROVED_VIDEO_RETENTION_MS, VERTICAL_UI_VIEWPORT, VOICEOVER_FADE_IN_SECONDS, VOICEOVER_LOUDNORM_I, VOICEOVER_MAX_SILENCE_SECONDS, VOICEOVER_PAUSE_COMMA_MS, VOICEOVER_PAUSE_SENTENCE_MS, VOICEOVER_PLAYBACK_RATE, VOICEOVER_PRESENCE_GAIN_DB, VOICEOVER_PRESENCE_HZ, VOICEOVER_START_PAD_MS, type VideoBeat, type VideoObjectStore, type VideoRetentionRecord, type VideoSceneDefinition, type VideoShake, type VideoUiAction, type VideoVisualType, type VoiceoverPhrase, approvedVideoKey, assembleBeatSheetVideo, assembleVerticalVideo, assertRenderedDurationBand, assertShortsPreRender, assignBeatTimestamps, atempoChain, beatSheetTotalSeconds, buildEdgeVoiceoverSsml, buildSceneFilterGraph, buildScenePrepFilter, buildVerticalFilterGraph, buildVoiceoverPolishFilter, burnCaptionOnStill, burnCtaBannerOnStill, captionCuesForSceneWindow, captionCuesFromVoiceover, captionFromLine, captionSafeBottomPx, captionsFromSpokenVoiceover, chunkCaptionLine, clearOvernightGenerateFailures, coalesceIdenticalImageScenes, conformVideo, coverFrameArgs, coverTargetFor, cuesFromSceneCaptions, detectFfmpegFilters, ensureFfmpegPath, ensureVoiceoverEndsWithCta, escapeDrawtext, escapeXmlText, extractCoverFrame, ffmpegAvailable, focusTransformForBox, frameShift, headlineFromPost, headlineIsGroundedInPost, houseVoiceProblem, hskrgPlatformConnectSecret, hskrgPlatformOrigin, hskrgPlatformTtsConfigured, injectSsmlBreaksEscaped, injectVoiceoverEmphasis, isResumableVideoTimeout, isSocialVideoGeneratingBusy, layoutTitleCard, logVideoBeatManifest, markSocialVideoGenerating, measureVideoShake, measureVideoShakeBytes, moveVideoToApprovedPrefix, normalizeSceneDurationsToVoiceover, overnightGenerateExhausted, overnightGenerateFailureCount, padScenesToDuration, parseVideoSize, planVideoBeats, polishVoiceoverAudio, postNeedsVideoGenerate, posterFrameHash, postersAreUnique, postsNeedingOvernightVideoGenerate, postsNeedingVideoGenerate, probeMediaDurationSeconds, recordOvernightGenerateFailure, renderCaptionOverlayPng, renderSocialVideo, renderSocialVideoOnce, renderTitleCardPng, resetFfmpegFilterCache, resolveArchiveVoiceoverCandidates, resolveArchiveVoiceoverPath, resolveCtaEndSeconds, resolveFfmpegPath, resolveSocialVideoLayout, resolveSocialVideoTimeline, rewriteVideoUrl, scaleCropFilter, shakeFromGrayFrames, shakeFromShifts, shortOfferLabel, shouldOvernightFillVideoSlots, socialVideoDurationIssue, socialVideoRenderHash, splitCopyLines, splitVoiceoverPhrases, spokenClauseForBeat, stampRender, storedPlatformVoiceId, synthesizeEdgeSsml, synthesizeViaHskrgPlatform, synthesizeVoiceover, titleCardOverflows, titleCardSafeZone, titleCardSvg, toTitleCaseHeadline, uiStillPanOffsets, unapprovedVideoKeysToDelete, uniquePosterFrame, uniqueVoiceoverOutPath, validateShortsPreRender, verbatimClause, videoCtaOverlayText, videoCtaPillText, videoObjectKey, voiceoverFromBeats, wrapCtaOverlayLines };
