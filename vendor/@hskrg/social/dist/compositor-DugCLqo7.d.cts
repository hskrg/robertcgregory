import { K as SocialVideoTransition, N as SocialVideoCameraMotion } from './types-DxJiau3Y.cjs';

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

export { type AssembleBeatSheetVideoInput as A, type BuildSceneFilterGraphOpts as B, type CaptionCue as C, captionCuesFromVoiceover as D, captionsFromSpokenVoiceover as E, type FfmpegFilterCapabilities as F, chunkCaptionLine as G, coalesceIdenticalImageScenes as H, cuesFromSceneCaptions as I, detectFfmpegFilters as J, injectSsmlBreaksEscaped as K, motionSupersample as L, normalizeSceneDurationsToVoiceover as M, padScenesToDuration as N, resetFfmpegFilterCache as O, resolveCtaEndSeconds as P, resolveSocialVideoLayout as Q, resolveSocialVideoTimeline as R, type StoredVideoShake as S, scaleCropFilter as T, splitVoiceoverPhrases as U, VIDEO_SHAKE_MAX_PX as V, videoShakeMessage as a, type SocialVideoMotion as b, type SocialVideoTimeline as c, type CompositorSceneInput as d, type AssembleBeatSheetVideoResult as e, COMPOSITOR_FFMPEG_THREADS as f, COMPOSITOR_XFADE_DURATION as g, SOCIAL_BODY_SECONDS as h, SOCIAL_CTA_END_SECONDS as i, SOCIAL_HOOK_SECONDS as j, SOCIAL_VIDEO_END_BUFFER_SECONDS as k, SOCIAL_VIDEO_HEIGHT as l, SOCIAL_VIDEO_LAYOUTS as m, SOCIAL_VIDEO_SUPERSAMPLE_MAX as n, SOCIAL_VIDEO_WIDTH as o, type SocialVideoLayout as p, type SocialVideoLayoutId as q, VOICEOVER_PAUSE_COMMA_MS as r, VOICEOVER_PAUSE_SENTENCE_MS as s, type VoiceoverPhrase as t, assembleBeatSheetVideo as u, videoShakeFor as v, beatSheetTotalSeconds as w, buildSceneFilterGraph as x, buildScenePrepFilter as y, captionCuesForSceneWindow as z };
