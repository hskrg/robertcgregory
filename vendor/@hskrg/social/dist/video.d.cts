import { Q as SocialVideoTimeline, U as RenderCropPanel, V as RenderLegibilityFacts, X as CaptionCue, S as SocialPostDraft, Z as SocialVideoLayout, _ as RenderFeatureSummary, $ as SceneLegibilityRow, a0 as CompositorSceneInput, P as SocialVideoMotion } from './compositor-s6K3Jcsn.cjs';
export { a1 as AF_PANEL_MAX_UPSCALE, a2 as AssembleBeatSheetVideoInput, a3 as AssembleBeatSheetVideoResult, a4 as BuildSceneFilterGraphOpts, a5 as COMPOSITOR_FFMPEG_THREADS, a6 as COMPOSITOR_XFADE_DURATION, a7 as EDGE_CLIP_MAX_ROWS, a8 as EDGE_STEP, a9 as EdgeClip, aa as EdgeIndex, ab as FfmpegFilterCapabilities, ac as GrayFrame, ad as LEGIBILITY_FRAME, ae as LegibilityMode, af as LegibilityPlan, ag as MAX_PANEL_UPSCALE, ah as MIN_TEXT_PX_AT_1080, ai as MeasuredText, aj as PANEL_TARGET_TEXT_PX_AT_1080, ak as PanelCrop, al as SHORT_MIN_CONTENT_SHARE, am as SOCIAL_BODY_SECONDS, an as SOCIAL_CTA_END_SECONDS, ao as SOCIAL_HOOK_SECONDS, ap as SOCIAL_VIDEO_END_BUFFER_SECONDS, aq as SOCIAL_VIDEO_HEIGHT, ar as SOCIAL_VIDEO_LAYOUTS, as as SOCIAL_VIDEO_SUPERSAMPLE_MAX, at as SOCIAL_VIDEO_WIDTH, au as SocialVideoLayoutId, av as SourceKind, aw as TEXT_RUN_TO_FONT, ax as UI_BODY_TEXT_CSS_PX, ay as VOICEOVER_PAUSE_COMMA_MS, az as VOICEOVER_PAUSE_SENTENCE_MS, aA as VoiceoverPhrase, aB as applyVerticalLegibility, aC as assembleBeatSheetVideo, aD as beatSheetTotalSeconds, aE as buildEdgeIndex, aF as buildSceneFilterGraph, aG as buildScenePrepFilter, aH as captionCuesForSceneWindow, aI as captionCuesFromVoiceover, aJ as captionsFromSpokenVoiceover, aK as checkVerticalUiSource, aL as chunkCaptionLine, aM as coalesceIdenticalImageScenes, aN as containCropPanel, aO as coverCropPanel, aP as cuesFromSceneCaptions, aQ as detectFfmpegFilters, aR as edgeRowsAtCut, aS as frameOverUpscaledScenes, aT as imageSizeFromBytes, aU as inferUiPixelRatio, aV as injectSsmlBreaksEscaped, aW as measureSmallText, aX as motionSupersample, aY as moveDroppedTime, aZ as normalizeSceneDurationsToVoiceover, a_ as padScenesToDuration, a$ as panelCropPanel, b0 as panelFitWidth, b1 as parseFfmpegVideoSize, b2 as placementScale, b3 as planVerticalSource, b4 as probeSceneSize, b5 as readGrayFrame, b6 as renderFeatureSummary, b7 as resetFfmpegFilterCache, b8 as resolveCtaEndSeconds, b9 as resolveSocialVideoLayout, ba as resolveSocialVideoTimeline, bb as scaleCropFilter, bc as sceneCropPanel, bd as shortLegibilityFacts, be as shortLegibilityProblem, bf as snapPanelToTextGaps, bg as splitVoiceoverPhrases, bh as textClippedAtEdges, bi as textLineRuns, bj as textPxAt1080, bk as wordGapPx } from './compositor-s6K3Jcsn.cjs';
export { e as ensureFfmpegPath, f as ffmpegAvailable, r as resolveFfmpegPath } from './ffmpeg-path-DQi02svm.cjs';
import { gw as SocialVideoFile } from './checks-CPIFZCvm.cjs';
export { ad as LONG_SCRIPT_WORDS, ae as LONG_TARGET_SECONDS, ap as NATURAL_WORDS_PER_SECOND, ay as PACE_CONTENT_BANDS, az as PACE_FORMAT_BANDS, aA as PACE_HOOK_MAX_WPS, aB as PACE_HOOK_SECONDS, aM as PaceBand, aN as PaceContentGroup, aO as PaceForm, bG as SHORT_MAX_SECONDS, bH as SHORT_MAX_WORDS_PER_SECOND, bI as SHORT_MIN_SCENE_SECONDS, bJ as SHORT_MIN_SECONDS, bK as SHORT_SCRIPT_HOW_TO_PASS, bL as SHORT_SCRIPT_RETRY_STEPS, bM as SHORT_SCRIPT_WORDS, bN as SHORT_TARGET_SECONDS, bO as SHORT_VOICE_CHARS, bP as SOCIAL_CONTENT_TYPES, bT as ShortPaceInput, bU as ShortPaceVerdict, m as ShortScriptGate, S as ShortScriptRetryStep, bV as SocialContentType, c3 as VIDEO_SHAKE_MAX_PX, c5 as VoicePaceInput, c6 as VoicePaceVerdict, cZ as contentTypeOfMeta, d0 as countScriptWords, de as estimateSpokenSeconds, d$ as isShortVideo, e3 as longScriptGateFor, e4 as longScriptRetrySteps, ex as paceOverLimitText, eC as postPaceBand, fx as scriptWordTarget, fD as shortPaceVerdict, fE as shortScriptFits, fF as shortScriptGate, fG as shortScriptGateFor, fI as socialContentTypeOf, g1 as videoShakeMessage, g4 as voicePaceBand, g6 as voicePaceHookMax, g7 as voicePaceVerdict, g8 as voiceoverScriptOf } from './checks-CPIFZCvm.cjs';
import { B as BannedTermHit } from './pavilion-marketing-ban-DV4uHMdz.cjs';
import { e as ConformTarget } from './media-conform-QVag6zYT.cjs';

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
 * Short host/path label (no scheme). Kept for callers that still want a compact
 * URL string elsewhere. Not burned into the video CTA banner: the tap uses
 * post.linkUrl on publish, and long URLs clipped in the end card.
 */
declare function shortOfferLabel(url?: string | null): string;
type CtaBannerOpts = {
    ctaText: string;
    accentColor?: string;
    /** Ignored. Link tap uses post.linkUrl; do not paint URLs on the end card. */
    offerUrl?: string | null;
    width?: number;
    height?: number;
};
declare function burnCtaBannerOnStill(still: Buffer, opts: CtaBannerOpts): Promise<Buffer>;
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
    /** PLAT-923d: what each still's crop fills on the delivered frame (video.af-crop-upscale). */
    crops?: RenderCropPanel[];
    /** PLAT-876 PR-B QA r5: the cards' legibility facts (9:16; stamped as aiMeta.videoLegibility). */
    legibilityFacts?: RenderLegibilityFacts;
    /** PLAT-876 PR-B QA r7: the end card's CTA text was drawn; undefined when there is no end card. */
    endCardDrawn?: boolean;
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
    /**
     * PLAT-876 PR-B QA r7: per still, the share of the pan travel to cover, [start, end] (0..1 of iw-ow),
     * so the pan never carries a still's text past the frame edge. Default [0, 1].
     */
    pans?: {
        hook?: [number, number];
        body?: [number, number];
    };
    /** PLAT-876 PR-B QA r8: per still zoom (1 = shown whole-width, no pan). Default TWO_STILL_ZOOM. */
    zooms?: {
        hook?: number;
        body?: number;
    };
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

type SocialVoiceRecording = {
    /** sha256 (16 hex) of the stored script the render was given, trimmed. */
    sourceHash: string;
    /** The exact text the voice spoke. */
    script: string;
    voiceId: string;
    at?: string;
    /**
     * PLAT-876 S3 QA: where the recorded audio FILE is stored (the desk's audio store key or URL). A
     * re-render of the same script and voice loads this file instead of calling TTS (zero voice calls).
     */
    audioUrl?: string;
    /**
     * PLAT-876 voice backfill: the media file the audio was lifted from (the post's video when the
     * recording was taken from an existing render instead of a TTS call). Audit only.
     */
    sourceFile?: string;
};
declare function voiceScriptHash(script: string): string;
/** The stamp stored on the post (ai_meta.voiceRecording), or null. */
declare function readVoiceRecording(aiMeta: Record<string, unknown> | null | undefined): SocialVoiceRecording | null;
/**
 * The text to speak again: the recorded script when the stored script and the voice are unchanged,
 * else null (a new recording).
 */
declare function reusableVoiceScript(recorded: SocialVoiceRecording | null | undefined, storedScript: string, voiceId: string): string | null;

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
/**
 * PLAT-860: natural pace (1.0x). Shorts are never sped up; a script that does not fit is rewritten
 * (shorts-pace.ts), never read faster.
 */
declare const DEFAULT_SOCIAL_VOICE_RATE = "+0%";
/** PLAT-860: an Edge prosody rate with any speed-up removed ('+8%' becomes '+0%'; slower is kept). */
declare function naturalVoiceRate(rate: string | null | undefined): string;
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

/** What the output file measured. */
type RenderOutputProbe = Pick<SocialVideoFile, 'width' | 'height' | 'durationSec' | 'videoStreamSec' | 'audioStreamSec' | 'hasAudio' | 'tool'>;
/** The ffmpeg args of the final scale pass (single thread, lanczos, audio copied). */
declare function outputScaleArgs(inPath: string, outPath: string, width: number, height: number): string[];
type RunFfmpeg = (ffmpegPath: string, args: string[], signal?: AbortSignal) => Promise<void>;
type FinishRenderOutputInput = {
    bytes: Buffer;
    layout: Pick<SocialVideoLayout, 'id' | 'outputWidth' | 'outputHeight'>;
    ffmpegPath: string;
    signal?: AbortSignal;
    /** Tests: replace the ffmpeg run and the probe. */
    run?: RunFfmpeg;
    probe?: (path: string) => Promise<RenderOutputProbe | null>;
};
type FinishRenderOutputResult = {
    bytes: Buffer;
    /** The output file as measured (the stamp's source). */
    probe: RenderOutputProbe;
    /** true when the final scale pass ran. */
    scaled: boolean;
    /** The scale pass args (empty when it did not run). */
    args: string[];
};
/**
 * Deliver the render at the layout's output size and measure it. A file that cannot be measured, or
 * is still the wrong size after the pass, blocks the render (a guessed size is never stamped).
 */
declare function finishRenderOutput(input: FinishRenderOutputInput): Promise<FinishRenderOutputResult>;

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

type VoiceRetime = 'pauses' | 'slower';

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
/**
 * PLAT-772: the Staff screen a Pavilion marketing source shows ("Staff home", a staff-pavilion- or
 * client-staff- capture, the member hub), or null. The same rule validateShortsPreRender holds a
 * render for, so a brand can drop these stills before it picks scenes instead of failing Make video.
 */
declare function pavilionStaffUiSource(source: PreRenderSourceRef): string | null;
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
    /**
     * PLAT-860c: a preflight re-time of the SAME voiceover text ('slower' = lower pace target and more
     * pause room). The text is unchanged, so the platform serves the audio from its cache: no new
     * voice characters are spent.
     */
    voiceRetime?: VoiceRetime;
    /**
     * PLAT-876 S2: the post's content type (the writer stores it on the draft / ai_meta.post). The
     * voice re-time aims under that band's ceiling; unset = the draft's own contentType, else short-form.
     */
    contentType?: string | null;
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
    /**
     * PLAT-618: still motion for the preflight shake ladder: { supersample: 8 } (step 1),
     * { mode: 'gentle' } no zoom or pan with cuts (step 2), { mode: 'static' } framed stills (step 3).
     */
    motion?: SocialVideoMotion;
    workDir?: string;
    keepWorkDir?: boolean;
    /** Kept for callers: the sequential compositor always cuts hard (no xfade). */
    preferXfade?: boolean;
    /** false: still motion without zoompan (the crop pan path). */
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
    /**
     * Rob 12/6 (PLAT-918 / 915): the post's ai_meta.voiceRecording (readVoiceRecording). When the
     * stored script and the voice are unchanged, the recorded script is spoken verbatim (TTS cache hit,
     * no new voice characters). A changed script records again.
     */
    recordedVoice?: SocialVoiceRecording | null;
    /**
     * PLAT-876 S3 QA: the desk's store for the recorded voice AUDIO file. A re-render of the same stored
     * script and voice (recordedVoice with audioUrl) loads the stored file and makes ZERO TTS calls; a
     * first render saves the TTS audio here and stamps its key on voiceRecording.audioUrl. Unset = TTS
     * every render (the platform cache may answer it).
     */
    voiceAudio?: SocialVoiceAudioStore | null;
};
/** PLAT-876 S3 QA: where a desk keeps recorded voice audio (R2 or another store). */
type SocialVoiceAudioStore = {
    load(ref: string): Promise<Buffer | null>;
    save(bytes: Buffer, info: {
        voiceId: string;
        sourceHash: string;
        mimeType: string;
        postId?: string;
    }): Promise<string | null>;
};
/**
 * PLAT-876 S3 QA: the voice audio for a render. The recorded file when the script and voice are
 * unchanged and the desk can load it (no TTS call); otherwise TTS, and the new audio is saved to the
 * desk's store. Returns the audio and the stored file's key (for voiceRecording.audioUrl).
 */
declare function voiceoverAudioFor(opts: {
    recorded: SocialVoiceRecording | null | undefined;
    /** true when the renderer speaks the recorded script (reusableVoiceScript matched). */
    reused: boolean;
    sourceHash: string;
    voiceId: string;
    postId?: string;
    store?: SocialVoiceAudioStore | null;
    tts: () => Promise<SynthesizeVoiceoverResult>;
    outPath: string;
}): Promise<{
    audio: SynthesizeVoiceoverResult;
    audioUrl?: string;
    reusedAudio: boolean;
}>;
/** The stored recording's type from its bytes: an MP4 box (ftyp) is audio/mp4, else MP3. */
declare function recordedAudioMime(bytes: Buffer): 'audio/mp4' | 'audio/mpeg';
/**
 * PLAT-876 voice backfill (render-time fact): the shared renderer's ONLY audio input is the voiceover.
 * Both assemblers (assemble.ts buildVerticalFilterGraph, compositor.ts) map one audio input, resample
 * it and pad it with silence to the cut; nothing is mixed in (no music bed, no sound effects). Every
 * render stamps this on ai_meta.videoAudioMix, so the voice track of a render can be reused as its
 * recording. A renderer that ever adds a bed must stamp 'mixed' instead.
 */
declare const SOCIAL_RENDER_AUDIO_MIX: "voice-only";
type SocialRenderAudioMix = 'voice-only' | 'mixed';
/**
 * The exact text a render speaks for a stored script (the draft's storyboard voiceover) when no
 * recording is reused: the script with the spoken CTA line (videoCtaOverlayText) at its end, as
 * renderSocialVideoCore builds it (ctaSpoken; voice-backfill.test.ts holds the two together).
 */
declare function spokenVoiceoverText(draft: SocialPostDraft, voiceoverRaw: string, brandName?: string): string;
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
    /** PLAT-876 PR-B QA r5: what the 9:16 legibility guard did per source scene (beat renders; output only). */
    legibilityRows?: SceneLegibilityRow[];
    /** PLAT-876 PR-B QA r5: each scene's on-screen length in the final cut, seconds (beat renders). */
    sceneSeconds?: number[];
};
/** Metadata every render stamps onto the draft aiMeta so the creative validator can check it. */
type RenderAiMeta = {
    renderHash: string;
    videoEndCard: boolean;
    videoCaptionsBurned: boolean;
    /** PLAT-933: the delivered size, PROBED on the output file (videoSizeSource 'probe'). */
    videoWidth: number;
    videoHeight: number;
    /** 'probe' when the size was measured on the output file (every renderSocialVideo render). */
    videoSizeSource?: 'probe' | 'render';
    /** The draft aspect the render was laid out for ('9:16' | '16:9'). */
    videoAspectRatio?: string;
    /** PLAT-618: SOCIAL_VIDEO_RENDER_VERSION at render time. */
    videoRenderVersion: number;
    /** PLAT-876 cause log: the @hskrg/social version that rendered it. */
    videoRenderPkg?: string;
    /** PLAT-923d: the shared renderer burns no captions (placement null, video.af-captions-safe). */
    videoCaptionPlacement?: null;
    /** PLAT-923d: what the render was asked to deliver and what the file shows (video.af-features). */
    videoFeatureSummary?: RenderFeatureSummary;
    /** PLAT-923d: each scene's crop against the delivered frame (video.af-crop-upscale). */
    videoCrops?: RenderCropPanel[];
    /** PLAT-876 PR-B QA r4: what the 9:16 legibility guard did (video.scene-readable fails closed on it). */
    videoLegibility?: RenderLegibilityFacts;
    /** PLAT-923d: stream lengths probed on the output file, seconds (video.af-av-sync). */
    videoStreamDurations?: {
        v: number | null;
        a: number | null;
    };
    /** Still motion the compositor used ('zoompan' | 'crop-pan' | 'gentle' | 'static' | 'two-still'). */
    videoStillMotion?: string;
    /** PLAT-545: frame jitter measured on the rendered file (renderStampMeta binds it to the stored URL). */
    videoShake?: VideoShake & {
        videoUrl?: string;
    };
    /** PLAT-860: rendered length (ms), measured on the assembled file. */
    videoDurationMs?: number;
    /** PLAT-860: measured voiceover audio length (seconds) and its spoken words (video.voice-pace). */
    voiceoverSeconds?: number;
    voiceoverWords?: number;
    /** PLAT-860: the shortest scene in the cut (seconds), for video.scene-readable. */
    videoMinSceneSec?: number;
    /** PLAT-860: the script the voice spoke (after a pre-TTS lengthen it differs from the draft's). */
    voiceoverScript?: string;
    /** Rob 12/6: what this render's voice was recorded from (reused on re-renders of the same script). */
    voiceRecording?: SocialVoiceRecording;
    /** PLAT-876 voice backfill: what the render's audio track holds (SOCIAL_RENDER_AUDIO_MIX: voice only). */
    videoAudioMix?: SocialRenderAudioMix;
};
type RenderBody = Omit<RenderSocialVideoResult, 'aiMeta'> & {
    /** PLAT-860 timing measured during the render. */
    timing?: {
        voiceoverSeconds?: number;
        voiceoverWords?: number;
        minSceneSec?: number;
        script?: string;
    };
    voiceRecording?: SocialVoiceRecording;
    /** PLAT-933: the output file as probed. Its size and stream lengths are what gets stamped. */
    probe?: RenderOutputProbe | null;
    /** PLAT-923d: the compositor's crops against the delivered frame. */
    crops?: RenderCropPanel[] | null;
    /** PLAT-876 PR-B QA r4: what the 9:16 legibility guard did (scenes dropped, content share, smallest text). */
    legibility?: RenderLegibilityFacts | null;
    stillMotion?: string;
};
/**
 * Fail a render with no end card; stamp aiMeta from what was actually measured. PLAT-923d / PLAT-969 #3
 * (Rob's system item 4): every render stamps the AF video facts it knows (captions not burned, the
 * features it delivered, its crops, the probed stream lengths and size), never a fact it did not measure.
 */
declare function stampRender(renderHash: string, input: RenderBody): RenderSocialVideoResult;
/**
 * PLAT-923d / PLAT-969 #3: the ai_meta a desk writes for a render it stored at `videoUrl`. One helper for
 * every desk (Pavilion, BR, AF, RCG), so no desk hand-picks keys and drops a fact: the full render stamp,
 * the shake measure bound to the stored file (video.shake reads it only for that URL), and the
 * platform-render source stamp bound to the same file (socialPostSource trusts it only for that URL).
 * Spread it over the post's existing ai_meta: it keeps every key the renderer stamped and clears an
 * earlier owner-upload source (a superset of Pavilion's renderedVideoStamp, onpavilion#160).
 */
declare function renderStampMeta(rendered: Pick<RenderSocialVideoResult, 'aiMeta'>, videoUrl: string): RenderAiMeta & {
    sourceType: 'platform-render';
    sourceTypeVideoUrl: string;
    videoOrigin: 'render';
};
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

/** What the desk's render stamp says about the post's CURRENT media file. */
type RenderVoiceStamp = {
    /** The file the stamp is bound to. Must be the post's current media file. */
    file: string;
    /** The audio the renderer put on the file; the shared renderer stamps SOCIAL_RENDER_AUDIO_MIX. */
    audioMix: SocialRenderAudioMix | 'unknown';
    /** The voice id the render spoke. */
    voiceId: string;
    /** The stored script the render was given (its hash is voiceRecording.sourceHash). */
    sourceScript: string;
    /** The exact text the voice spoke (never the caption). '' = not known. */
    spokenText: string;
    /** The voice's own length in seconds, when the render stamped it (the pad after it is trimmed). */
    voiceSeconds?: number;
};
type VoiceBackfillPost = {
    id: string;
    desk: string;
    /** The post's current video file, or '' when it has none. */
    file: string;
    /** The post's stored recording (any with audioUrl is already recorded). */
    recording: SocialVoiceRecording | null;
    /** The render stamp bound to `file`, or null (not a render, or no stamp). */
    stamp: RenderVoiceStamp | null;
};
type VoiceBackfillStatus = 'voice-only' | 'mixed' | 'no-render' | 'already-recorded' | 'undecided';
type VoiceBackfillResult = {
    id: string;
    desk: string;
    status: VoiceBackfillStatus;
    /** True for mixed and undecided: the post needs one new recording. */
    needsNewRecording: boolean;
    file: string;
    /** The voice track's length (seconds) after the pad trim; the file's audio length otherwise. */
    durationSec: number | null;
    reason: string;
    /** voice-only: the recording to store on the post (audioUrl set only after --apply saved it). */
    recording?: SocialVoiceRecording;
};
type RenderAudioProbe = {
    audioStreams: number;
    /** Codec of the first audio stream ('' when none). */
    audioCodec: string;
    durationSec: number | null;
};
type RenderAudioClass = {
    kind: 'voice-only' | 'mixed' | 'undecided';
    reason: string;
};
/** Decide from the render stamp (and the probed structure) whether the file's audio is the voice alone. */
declare function classifyRenderAudio(stamp: RenderVoiceStamp | null, probe: RenderAudioProbe): RenderAudioClass;
/** Parse `ffmpeg -i` stream lines: how many audio streams, the first one's codec, and the duration. */
declare function parseRenderAudioProbe(text: string): RenderAudioProbe;
/** The stream layout of a media file on disk (ffmpeg -i: headers only, nothing decoded). */
declare function probeRenderAudio(ffmpegPath: string, filePath: string): Promise<RenderAudioProbe>;
/**
 * Where the voice ends: the start of the silence that runs to the end of the track (the renderer's
 * apad), or null when the track does not end in silence. Digital silence from apad is exact zeros
 * before AAC, so -60 dB over 0.3 s finds it without touching speech.
 */
declare function trailingSilenceStart(ffmpegPath: string, filePath: string, durationSec: number): Promise<number | null>;
/** Keep this much of the pad after the last word, so the voice's own tail is never clipped. */
declare const VOICE_BACKFILL_TAIL_SECONDS = 0.15;
/**
 * Lift the voice track from a rendered file: the first audio stream, stream-copied (no re-encode)
 * into an MP4 audio file, cut after the voice (stamped length, else the trailing silence) so the
 * renderer's pad is not kept.
 */
declare function extractVoiceTrack(video: Buffer, opts: {
    ffmpegPath: string;
    voiceSeconds?: number;
}): Promise<{
    bytes: Buffer;
    mimeType: 'audio/mp4';
    durationSec: number;
    probe: RenderAudioProbe;
}>;
type VoiceBackfillDeps = {
    ffmpegPath: string;
    /** The post's media file bytes (the desk's storage), or null when it is missing. */
    loadFile(file: string): Promise<Buffer | null>;
    /** The desk's voice audio store (the same one its renders load from). */
    store: SocialVoiceAudioStore;
    /** false = dry run: classify and measure, save nothing. */
    apply: boolean;
    now?: () => Date;
};
/**
 * One post: decide, and for a voice-only render (with apply) save its voice track to the desk store
 * and return the recording to stamp on the post. Nothing is written to the post here (the desk
 * adapter writes it, bound to the same file). Any unexpected problem throws: the runner stops.
 */
declare function backfillVoiceRecording(post: VoiceBackfillPost, deps: VoiceBackfillDeps): Promise<VoiceBackfillResult>;

export { APPROVED_VIDEO_PREFIX, AURAFLUX_VIDEO_SCENE_REGISTRY, type AssembleVerticalVideoInput, type AssembleVerticalVideoResult, COVER_SIZES, CaptionCue, CompositorSceneInput, type CoverTarget, DEFAULT_SOCIAL_VOICE, DEFAULT_SOCIAL_VOICE_PITCH, DEFAULT_SOCIAL_VOICE_RATE, type FinishRenderOutputInput, type FinishRenderOutputResult, type FocusBox, type FocusViewport, HSKRG_PLATFORM_TTS_VOICE_ID, type HeadlineSource, KEN_BURNS_SUPERSAMPLE, OVERNIGHT_VIDEO_MAX_FAILURES, type PendingVideoGeneratePost, type PlanVideoBeatsInput, type PlatformTtsInput, type PlatformTtsResult, type PolishVoiceoverInput, type PolishVoiceoverResult, type PosterFrameInput, type PosterFrameResult, type PreRenderSourceRef, type PreRenderValidationInput, type PreRenderValidationIssue, type PreRenderValidationResult, ROB_ARCHIVE_VOICE_FILENAME, ROB_ARCHIVE_VOICE_ID, ROB_HSKRG_VOICE_ID, ROB_LOCAL_VOICE_ID, type RenderAiMeta, type RenderAudioClass, type RenderAudioProbe, RenderCropPanel, RenderFeatureSummary, RenderLegibilityFacts, type RenderOnceResult, type RenderOutputProbe, type RenderSocialVideoInput, type RenderSocialVideoResult, type RenderVoiceStamp, SOCIAL_RENDER_AUDIO_MIX, SOCIAL_VIDEO_GENERATING_STALE_MS, SceneLegibilityRow, type SocialRenderAudioMix, type SocialVideoDurationIssueInput, SocialVideoLayout, SocialVideoMotion, type SocialVideoStillPair, SocialVideoTimeline, type SocialVoiceAudioStore, type SocialVoiceRecording, type SynthesizeVoiceoverInput, type SynthesizeVoiceoverResult, TITLE_CARD_CANONICAL, type TitleCardLayout, type TitleCardSafeZone, UI_FOCAL_Y, UI_GUTTER_FRACTION, UI_PAN_START, UI_PAN_TRAVEL, UI_STILL_CAPTURE_VIEWPORT, UI_STILL_ZOOM_END, UNAPPROVED_VIDEO_PREFIX, UNAPPROVED_VIDEO_RETENTION_MS, VERTICAL_UI_VIEWPORT, VOICEOVER_FADE_IN_SECONDS, VOICEOVER_LOUDNORM_I, VOICEOVER_MAX_SILENCE_SECONDS, VOICEOVER_PLAYBACK_RATE, VOICEOVER_PRESENCE_GAIN_DB, VOICEOVER_PRESENCE_HZ, VOICEOVER_START_PAD_MS, VOICE_BACKFILL_TAIL_SECONDS, type VideoBeat, type VideoObjectStore, type VideoRetentionRecord, type VideoSceneDefinition, type VideoShake, type VideoUiAction, type VideoVisualType, type VoiceBackfillDeps, type VoiceBackfillPost, type VoiceBackfillResult, type VoiceBackfillStatus, approvedVideoKey, assembleVerticalVideo, assertRenderedDurationBand, assertShortsPreRender, assignBeatTimestamps, atempoChain, backfillVoiceRecording, buildEdgeVoiceoverSsml, buildVerticalFilterGraph, buildVoiceoverPolishFilter, burnCaptionOnStill, burnCtaBannerOnStill, captionFromLine, captionSafeBottomPx, classifyRenderAudio, clearOvernightGenerateFailures, conformVideo, coverFrameArgs, coverTargetFor, ensureVoiceoverEndsWithCta, escapeDrawtext, escapeXmlText, extractCoverFrame, extractVoiceTrack, finishRenderOutput, focusTransformForBox, frameShift, headlineFromPost, headlineIsGroundedInPost, houseVoiceProblem, hskrgPlatformConnectSecret, hskrgPlatformOrigin, hskrgPlatformTtsConfigured, injectVoiceoverEmphasis, isResumableVideoTimeout, isSocialVideoGeneratingBusy, layoutTitleCard, logVideoBeatManifest, markSocialVideoGenerating, measureVideoShake, measureVideoShakeBytes, moveVideoToApprovedPrefix, naturalVoiceRate, outputScaleArgs, overnightGenerateExhausted, overnightGenerateFailureCount, parseRenderAudioProbe, parseVideoSize, pavilionStaffUiSource, planVideoBeats, polishVoiceoverAudio, postNeedsVideoGenerate, posterFrameHash, postersAreUnique, postsNeedingOvernightVideoGenerate, postsNeedingVideoGenerate, probeMediaDurationSeconds, probeRenderAudio, readVoiceRecording, recordOvernightGenerateFailure, recordedAudioMime, renderCaptionOverlayPng, renderSocialVideo, renderSocialVideoOnce, renderStampMeta, renderTitleCardPng, resolveArchiveVoiceoverCandidates, resolveArchiveVoiceoverPath, reusableVoiceScript, rewriteVideoUrl, shakeFromGrayFrames, shakeFromShifts, shortOfferLabel, shouldOvernightFillVideoSlots, socialVideoDurationIssue, socialVideoRenderHash, splitCopyLines, spokenClauseForBeat, spokenVoiceoverText, stampRender, storedPlatformVoiceId, synthesizeEdgeSsml, synthesizeViaHskrgPlatform, synthesizeVoiceover, titleCardOverflows, titleCardSafeZone, titleCardSvg, toTitleCaseHeadline, trailingSilenceStart, uiStillPanOffsets, unapprovedVideoKeysToDelete, uniquePosterFrame, uniqueVoiceoverOutPath, validateShortsPreRender, verbatimClause, videoCtaOverlayText, videoCtaPillText, videoObjectKey, voiceScriptHash, voiceoverAudioFor, voiceoverFromBeats, wrapCtaOverlayLines };
