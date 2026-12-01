import { K as SocialVideoTransition, N as SocialVideoCameraMotion } from './types-BJYExuh1.cjs';

/**
 * PLAT-545: shake limit and wording, shared by the render-time measure (video/shake.ts), the
 * Approve check in the desk store, and prePublishCheck. No Node imports here: the root entry uses it.
 */
/**
 * Above this RMS frame jitter (pixels of the video's own width) a render is shaky. Measured locally:
 * smooth reference pans 0.19 to 0.25, fixed renders 0.11 (16:9) and 0.16 (9:16), the old 9:16 AF
 * render path 0.87, the old 16:9 path 0.35 (Grok rated the live 16:9 videos not shaky).
 */
declare const VIDEO_SHAKE_MAX_PX = 0.5;
/** A stored measurement (ai_meta.videoShake). videoUrl ties it to the file it measured. */
type StoredVideoShake = {
    method: 'frame-shift-v1';
    score: number;
    p95: number;
    pairs: number;
    shaky: boolean;
    at?: string;
    videoUrl?: string;
};
declare function videoShakeMessage(shake: {
    score: number;
}): string;
/** The stored measurement for this exact video, or null (none, or it measured another file). */
declare function videoShakeFor(aiMeta: Record<string, unknown> | null | undefined, videoUrl: string | null | undefined): StoredVideoShake | null;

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
 * PLAT-617: legibility guard for app screenshots in 9:16 video (TikTok, Shorts, Reels).
 *
 * A landscape desktop screenshot shown whole in a 1080x1920 frame puts 14px UI text at about 8px,
 * which nobody can read on a phone. Before a vertical render, every source still or clip is
 * measured: how tall would its body text land at 1080x1920 with the placement the compositor
 * would use? At or above MIN_TEXT_PX_AT_1080 it stays as it is. Below that it is cropped to a
 * readable 9:16 panel (about 2x UI text) when the source has the pixels for it, or dropped and its
 * time given to a neighbouring scene when it does not.
 *
 * The model is deliberately simple: app UI body text is UI_BODY_TEXT_CSS_PX CSS pixels, and the
 * capture's device pixel ratio is given by the caller (uiPixelRatio) or inferred from its size.
 */
/** Smallest body-text height (px) we accept in a 1080x1920 frame. */
declare const MIN_TEXT_PX_AT_1080 = 24;
/** What a cropped panel aims for: about 2x 14px UI text. */
declare const PANEL_TARGET_TEXT_PX_AT_1080 = 28;
/** App UI body text in CSS px (Staff and portal cards, table rows). */
declare const UI_BODY_TEXT_CSS_PX = 14;
/** A panel may enlarge source pixels at most this much before it turns soft; beyond it the still is dropped. */
declare const MAX_PANEL_UPSCALE = 2.6;
/** Reference frame the guard measures in (encode may be 720x1280; text scales with it). */
declare const LEGIBILITY_FRAME: {
    readonly width: 1080;
    readonly height: 1920;
};
type SourceKind = 'ui' | 'photo';
type LegibilityPlacement = 'cover' | 'contain';
type PanelCrop = {
    x: number;
    y: number;
    w: number;
    h: number;
};
type LegibilityPlan = {
    action: 'keep';
    textPx: number;
    pixelRatio: number;
} | {
    action: 'panel';
    textPx: number;
    before: number;
    crop: PanelCrop;
    pixelRatio: number;
} | {
    action: 'drop';
    textPx: number;
    reason: string;
    pixelRatio: number;
};
/**
 * Device pixel ratio of a UI capture, from its pixel size when the caller does not know it.
 * Landscape: 1920-wide desktop captures are 1x; 2560+ are retina (2x).
 * Portrait: <= 600 wide is a 1x phone or narrow capture; up to 1000 is a 2x phone (390/430 CSS);
 * up to 1279 is a 3x phone; 1280 and wider is a full-page desktop capture (1x, 2x from 2560).
 */
declare function inferUiPixelRatio(width: number, height: number): number;
/** Scale from source pixels to the 1080x1920 reference frame for a placement. */
declare function placementScale(width: number, height: number, placement: LegibilityPlacement, frame?: {
    width: number;
    height: number;
}): number;
/** Body-text height (px at 1080x1920) for a source placed whole (cover or contain). */
declare function textPxAt1080(input: {
    width: number;
    height: number;
    placement: LegibilityPlacement;
    pixelRatio?: number;
    /** Landscape stills lose their page gutters first (the compositor keeps the inner column). */
    gutterFraction?: number;
}): number;
/**
 * Decide how a source is shown in a vertical frame.
 * `focus` is the centre of the region worth reading, as fractions of the source (default: the
 * middle of the content column, upper third, where page titles and first cards sit).
 */
declare function planVerticalSource(input: {
    width: number;
    height: number;
    kind?: SourceKind;
    placement: LegibilityPlacement;
    pixelRatio?: number;
    gutterFraction?: number;
    focus?: {
        x: number;
        y: number;
    };
}): LegibilityPlan;
/** Width and height of a PNG, JPEG, or WebP from its header bytes; null when unknown. */
declare function imageSizeFromBytes(buf: Uint8Array): {
    width: number;
    height: number;
} | null;
/** Width and height of the first video stream, read from `ffmpeg -i` (no ffprobe needed). */
declare function parseFfmpegVideoSize(stderr: string): {
    width: number;
    height: number;
} | null;
/**
 * PLAT-617 sub-check: text clipped at the frame edge.
 * A grayscale frame of the source; the guard reads one with ffmpeg only for panel crops.
 */
type GrayFrame = {
    width: number;
    height: number;
    data: Uint8Array;
};
/** Horizontal luminance step that counts as a glyph or UI edge (0..255). */
declare const EDGE_STEP = 40;
/** More edge rows than this at a cut means a text line is cut through mid-word. */
declare const EDGE_CLIP_MAX_ROWS = 2;
/**
 * Edge map of a gray frame with two prefix sums: down each column (for vertical cuts) and along
 * each row (for horizontal cuts), so any band count is O(1).
 */
type EdgeIndex = {
    width: number;
    height: number;
    colPrefix: Int32Array;
    rowPrefix: Int32Array;
};
declare function buildEdgeIndex(frame: GrayFrame): EdgeIndex;
/** Rows (inside y0..y1) with an edge in any of the columns around a vertical cut at `cut`. */
declare function edgeRowsAtCut(index: EdgeIndex, cut: number, y0: number, y1: number): number;
type EdgeClip = {
    left: number;
    right: number;
    top: number;
    bottom: number;
    clipped: boolean;
};
/**
 * Does this crop cut through text at any edge (including words the source itself clipped)?
 * PLAT-617b: a cut is clean only when a word-sized blank gap sits just inside it. A cut that
 * merely lands between two letters ("C|reate") showed a partial word in production, so the check
 * looks at the `gap` columns (or rows) inside each edge, not only the cut line itself.
 */
declare function textClippedAtEdges(index: EdgeIndex, crop: PanelCrop, gap?: number, fontPx?: number): EdgeClip;
/** Word-gap width (source px) for text of this size: wider than letter spacing, under a word space. */
declare function wordGapPx(fontPx: number): number;
/**
 * Choose the readable region for a panel so no edge cuts a text line. Width sets the text size
 * (between the 24px floor and the enlargement limit); height is free between PANEL_MIN_FILL and
 * PANEL_MAX_FILL of the frame, so the top and bottom can sit in blank stripes (below a full-width
 * trial banner or nav row, under a paragraph). Returns the best region and the sub-check result.
 */
declare function snapPanelToTextGaps(frame: GrayFrame | EdgeIndex, plan: {
    crop: PanelCrop;
    pixelRatio: number;
}, opts?: {
    searchFraction?: number;
    /** PLAT-617b: measured small-text line height of the source (see measureSmallTextRun). */
    measured?: MeasuredText | null;
}): {
    crop: PanelCrop;
    textPx: number;
    clip: EdgeClip;
    moved: boolean;
};
/**
 * PLAT-617b: measure the text instead of assuming 14px. Real pages carry 11-12px labels and
 * captions; a region sized for 14px body text put those at 18px in a 1080 frame.
 */
type MeasuredText = {
    /** 25th percentile of text-line heights in source px (the small text that must stay readable). */
    smallRunPx: number;
    /** Estimated font size of that text in source px. */
    fontPx: number;
    /** Widest source region that keeps that text at MIN_TEXT_PX_AT_1080 in a 1080-wide frame. */
    readableWidth: number;
    lines: number;
};
/** A text line's ink run (cap top to descender, plus antialiasing) is about its font size. */
declare const TEXT_RUN_TO_FONT = 1;
/** Heights (source px) of text-line runs inside a band, sorted. */
declare function textLineRuns(index: EdgeIndex, x0: number, x1: number, y0?: number, y1?: number): number[];
declare function measureSmallText(index: EdgeIndex, x0?: number, x1?: number): MeasuredText | null;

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
    /**
     * PLAT-617: 'ui' for app screenshots and portal captures, 'photo' for photos and AI stills.
     * Unset is measured like 'ui' (a photo passes anyway unless it is tiny).
     */
    sourceKind?: SourceKind;
    /** Device pixel ratio of a UI capture when the caller knows it (else inferred from its size). */
    uiPixelRatio?: number;
    /** Centre of the region worth reading, as fractions of the source (panel crops aim here). */
    focus?: {
        x: number;
        y: number;
    };
    /** Source-pixel crop applied before any fit or motion. Set by the legibility guard. */
    crop?: PanelCrop;
};
/**
 * Merge consecutive image scenes that share the same file bytes.
 * Prevents Ken Burns hard-resets when a brand resolver reused one still across beats.
 */
declare function coalesceIdenticalImageScenes(scenes: CompositorSceneInput[]): Promise<CompositorSceneInput[]>;
/**
 * PLAT-618: preflight remediation for shaky renders (the video.shake ladder).
 * - kenburns (default): slow zoom / pan on stills, supersampled `supersample` times.
 * - gentle: no zoom or pan; stills fill the frame and cut (ladder step 2).
 * - static: framed stills, whole image on the frame, no motion, hard cuts (ladder step 3).
 */
type SocialVideoMotion = {
    mode?: 'kenburns' | 'gentle' | 'static';
    /** Ken Burns supersample factor, 1 to 8. Default KEN_BURNS_SUPERSAMPLE (4). */
    supersample?: number;
};
declare const SOCIAL_VIDEO_SUPERSAMPLE_MAX = 8;
/** The supersample factor a motion asks for (clamped 1..8). */
declare function motionSupersample(motion?: SocialVideoMotion | null): number;
type BuildSceneFilterGraphOpts = {
    /** PLAT-618: motion for stills (default Ken Burns). */
    motion?: SocialVideoMotion;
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
    motion?: SocialVideoMotion;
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
type LegibilityMode = 'replace' | 'refuse' | 'off';
type SceneLegibilityRow = {
    index: number;
    source: string;
    width: number | null;
    height: number | null;
    plan: LegibilityPlan['action'] | 'unknown';
    textPx: number | null;
    reason?: string;
    /** Panel crops: edge rows at the left/right cut after snapping, and whether text is still cut. */
    edgeClip?: EdgeClip;
    /** True when the panel was moved or resized to stop cutting text at its edges. */
    snapped?: boolean;
};
/** First frame of a scene source as 8-bit gray (for the text-clip sub-check). Null on failure. */
declare function readGrayFrame(ffmpegPath: string, scene: CompositorSceneInput, size: {
    width: number;
    height: number;
}): Promise<GrayFrame | null>;
/** Pixel size of a scene source: header bytes for stills, `ffmpeg -i` for clips. */
declare function probeSceneSize(ffmpegPath: string, scene: CompositorSceneInput): Promise<{
    width: number;
    height: number;
} | null>;
/**
 * PLAT-617 legibility guard for 9:16. Each scene keeps its placement when its UI text lands at
 * MIN_TEXT_PX_AT_1080 or more; otherwise it gets a readable 9:16 panel crop, or (no pixels for
 * one) it is dropped and its time goes to the previous kept scene (the next one for the first).
 * mode 'refuse' throws instead of dropping. Throws when nothing legible is left.
 */
declare function applyVerticalLegibility(scenes: CompositorSceneInput[], opts: {
    ffmpegPath: string;
    mode?: LegibilityMode;
    probe?: typeof probeSceneSize;
    readFrame?: typeof readGrayFrame;
}): Promise<{
    scenes: CompositorSceneInput[];
    report: SceneLegibilityRow[];
}>;
/**
 * PLAT-617b: can this UI still or clip be shown in a 9:16 video (readable, no cut words)? Brands
 * call it before using a gallery screenshot so they can pick another source instead of having the
 * render drop the scene.
 */
declare function checkVerticalUiSource(filePath: string, opts?: {
    type?: 'image' | 'video';
    ffmpegPath?: string;
    uiPixelRatio?: number;
}): Promise<{
    ok: boolean;
    row: SceneLegibilityRow | null;
    reason?: string;
}>;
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
    /** PLAT-618: still motion (preflight shake ladder). Default Ken Burns. */
    motion?: SocialVideoMotion;
    /**
     * PLAT-617: 9:16 legibility guard. 'replace' (default) crops unreadable UI sources to a readable
     * panel or drops them; 'refuse' throws instead of dropping; 'off' skips the check.
     */
    legibility?: LegibilityMode;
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
    /** PLAT-617: what the 9:16 legibility guard did per source scene (empty for 16:9). */
    legibility: SceneLegibilityRow[];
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

export { checkVerticalUiSource as $, type AssembleBeatSheetVideoInput as A, type BuildSceneFilterGraphOpts as B, type CaptionCue as C, type SocialVideoLayoutId as D, EDGE_CLIP_MAX_ROWS as E, type FfmpegFilterCapabilities as F, type GrayFrame as G, type SourceKind as H, VOICEOVER_PAUSE_COMMA_MS as I, VOICEOVER_PAUSE_SENTENCE_MS as J, type VoiceoverPhrase as K, LEGIBILITY_FRAME as L, MAX_PANEL_UPSCALE as M, applyVerticalLegibility as N, assembleBeatSheetVideo as O, PANEL_TARGET_TEXT_PX_AT_1080 as P, beatSheetTotalSeconds as Q, buildEdgeIndex as R, type StoredVideoShake as S, TEXT_RUN_TO_FONT as T, UI_BODY_TEXT_CSS_PX as U, VIDEO_SHAKE_MAX_PX as V, buildSceneFilterGraph as W, buildScenePrepFilter as X, captionCuesForSceneWindow as Y, captionCuesFromVoiceover as Z, captionsFromSpokenVoiceover as _, videoShakeMessage as a, chunkCaptionLine as a0, coalesceIdenticalImageScenes as a1, cuesFromSceneCaptions as a2, detectFfmpegFilters as a3, edgeRowsAtCut as a4, imageSizeFromBytes as a5, inferUiPixelRatio as a6, injectSsmlBreaksEscaped as a7, measureSmallText as a8, motionSupersample as a9, normalizeSceneDurationsToVoiceover as aa, padScenesToDuration as ab, parseFfmpegVideoSize as ac, placementScale as ad, planVerticalSource as ae, probeSceneSize as af, readGrayFrame as ag, resetFfmpegFilterCache as ah, resolveCtaEndSeconds as ai, resolveSocialVideoLayout as aj, resolveSocialVideoTimeline as ak, scaleCropFilter as al, snapPanelToTextGaps as am, splitVoiceoverPhrases as an, textClippedAtEdges as ao, textLineRuns as ap, textPxAt1080 as aq, wordGapPx as ar, type SocialVideoMotion as b, type SocialVideoTimeline as c, type CompositorSceneInput as d, type AssembleBeatSheetVideoResult as e, COMPOSITOR_FFMPEG_THREADS as f, COMPOSITOR_XFADE_DURATION as g, EDGE_STEP as h, type EdgeClip as i, type EdgeIndex as j, type LegibilityMode as k, type LegibilityPlan as l, MIN_TEXT_PX_AT_1080 as m, type MeasuredText as n, type PanelCrop as o, SOCIAL_BODY_SECONDS as p, SOCIAL_CTA_END_SECONDS as q, SOCIAL_HOOK_SECONDS as r, SOCIAL_VIDEO_END_BUFFER_SECONDS as s, SOCIAL_VIDEO_HEIGHT as t, SOCIAL_VIDEO_LAYOUTS as u, videoShakeFor as v, SOCIAL_VIDEO_SUPERSAMPLE_MAX as w, SOCIAL_VIDEO_WIDTH as x, type SceneLegibilityRow as y, type SocialVideoLayout as z };
