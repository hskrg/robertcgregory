/**
 * Product capabilities Fill uses for company-brand social (problem → solution).
 * Customer workspaces keep kit angles; brand company workspaces prefer this catalog.
 * Mirror problem/solution lines with the human product-feature writer pack.
 */
type ProductCapabilityBrand = 'businessrocket' | 'pavilion' | 'auraflux';
type ProductCapability = {
    id: string;
    brand: ProductCapabilityBrand;
    /** Short feature name. Fill uses `capabilityTopic`, never a page or route name. */
    title: string;
    /** Internal catalog line (team language). Never copied into reader-facing posts. */
    problem: string;
    /** Internal catalog line (team language). Never copied into reader-facing posts. */
    solution: string;
    /** Path on the brand marketing site (joined with the workspace domain). */
    offerPath: string;
    /** Scene hint for AI image prompts when no site proof fits. */
    visualHint: string;
    /** Staff / portal / marketing surface label for the writer. */
    surface: string;
    /** Optional public proof image URL (marketing asset only). */
    proofImageUrl?: string;
};
/**
 * True when a short label is a page, route, or staff screen name.
 * Sentences (the reader's problem) are not labels.
 */
declare function isPageOrRouteLabel(title: string, surface?: string): boolean;
/** Stable topic string used for calendar dedupe and capability lookup. */
declare function capabilityTopic(cap: ProductCapability): string;
declare function capabilitiesForBrand(brand: ProductCapabilityBrand): ProductCapability[];
/** Capability titles that are page or route names. Analytics hides these rows. */
declare function pageRouteCapabilityTitles(): string[];
/**
 * PLAT-936: the capabilities (and so the viewer lines) of ONE post's brand, from its brand key
 * (SocialPreflightBrand.brandKey / the draft's brand id, the same key the brand-fit check uses).
 * [] when the key is not a company brand: never another brand's lines.
 */
declare function capabilitiesForBrandKey(brandKey: string | null | undefined): ProductCapability[];
/**
 * PLAT-934: of a brand kit's own viewer lines (icp.pains / icp.desires), the one that shares the most
 * words with `ref` (a capability's internal line), else the first. '' when the kit has none.
 */
declare function bestViewerLine(lines: readonly string[] | null | undefined, ref: string): string;
/** Map workspace / product slug to a capability brand, or null for customer kit-only Fill. */
declare function capabilityBrandForWorkspace(workspaceId: string): ProductCapabilityBrand | null;
declare function findCapabilityByTopic(capabilities: readonly ProductCapability[] | undefined, topic: string): ProductCapability | null;
/** Prefer offer URLs whose path matches the capability; ensure the offer path URL is allowed. */
declare function preferCapabilityOfferUrls(offerUrls: string[], domain: string, capability: ProductCapability | null | undefined): string[];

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
/**
 * The old flat cap (PLAT-860). PLAT-876 S2 (Rob 3:09 PM ET) replaced it everywhere (video.voice-pace,
 * the render re-time, shortPaceVerdict, the channel spec) with the pace bands below. No production
 * code reads it; it stays exported only for the PLAT-860 history tests.
 * @deprecated use postPaceBand() / voicePaceBand()
 */
declare const SHORT_MAX_WORDS_PER_SECOND = 2.8;
/** A words-a-second band: too slow under `min`, too fast over `max` (both inclusive). */
type PaceBand = {
    min: number;
    max: number;
};
/** Format bands (spoken words a second; pauses over 0.6 s excluded): the default when the post has no stored content type. */
declare const PACE_FORMAT_BANDS: {
    /** Shorts, Reels, TikTok. */
    readonly short: {
        readonly min: 2.5;
        readonly max: 3;
    };
    /** YouTube long-form, podcast. */
    readonly long: {
        readonly min: 2.2;
        readonly max: 2.6;
    };
};
/** Content-type groups and their bands. The writer classifies each post's type (never a manual pick, never per brand). */
declare const PACE_CONTENT_BANDS: {
    /** Entertainment, story, fast hooks. */
    readonly fast: {
        readonly min: 2.8;
        readonly max: 3.2;
    };
    /** Tutorial, how-to, product review, UGC demo. */
    readonly instructional: {
        readonly min: 2.4;
        readonly max: 2.7;
    };
    /** Deep dive, education, finance / health, personal advice. */
    readonly considered: {
        readonly min: 2;
        readonly max: 2.4;
    };
};
type PaceContentGroup = keyof typeof PACE_CONTENT_BANDS;
/** The content types the writer classifies a post as (stored as ai_meta.post.contentType), each in one group. */
declare const SOCIAL_CONTENT_TYPES: {
    readonly entertainment: "fast";
    readonly story: "fast";
    readonly 'fast-hook': "fast";
    readonly tutorial: "instructional";
    readonly 'how-to': "instructional";
    readonly 'product-review': "instructional";
    readonly 'ugc-demo': "instructional";
    readonly 'deep-dive': "considered";
    readonly education: "considered";
    readonly 'finance-health': "considered";
    readonly 'personal-advice': "considered";
};
type SocialContentType = keyof typeof SOCIAL_CONTENT_TYPES;
/** The hook (first seconds of speech) may run faster than the body, up to this. */
declare const PACE_HOOK_MAX_WPS = 3;
/** The hook is the words that start in the first 5 s of speech (Rob: "first 3-5 s"). */
declare const PACE_HOOK_SECONDS = 5;
/** A content type, read loosely ("How-to", "how to", "UGC demo" all count). null = unset or unknown. */
declare function socialContentTypeOf(v: unknown): SocialContentType | null;
/** Long-form or short-form for the pace band. */
type PaceForm = 'short' | 'long';
/**
 * The band the BODY of the voiceover is judged on: the band of the post's stored content type (the
 * more specific rule replaces the format band), else the format band.
 */
declare function voicePaceBand(input: {
    form: PaceForm;
    contentType?: unknown;
}): PaceBand & {
    source: string;
};
/**
 * PLAT-876 S2: the content type stored on a post (ai_meta.post.contentType, written by the writer's
 * keyword research beside the primary keyword; a draft carries it at its top level). null = none.
 */
declare function contentTypeOfMeta(meta: Record<string, unknown> | null | undefined): SocialContentType | null;
/**
 * PLAT-876 S2: a post's band: its stored content type (contentTypeOfMeta), else the format band.
 * Shared by video.voice-pace, shortPaceVerdict and the render's voice re-time.
 */
declare function postPaceBand(input: {
    form: PaceForm;
    meta?: Record<string, unknown> | null;
    contentType?: unknown;
}): PaceBand & {
    source: string;
};
/** The hook's ceiling: up to 3.0 words a second, never below the body's own ceiling. */
declare function voicePaceHookMax(band: PaceBand): number;
/** Long-form script band (60 to 90 s at a natural pace): the writer's and the pre-TTS gate's hard band. */
declare const LONG_SCRIPT_WORDS: {
    readonly min: 140;
    readonly max: 220;
};
/** The length a long-form cut is written for (seconds of speech). */
declare const LONG_TARGET_SECONDS: {
    readonly min: 60;
    readonly max: 90;
};
/**
 * PLAT-876 S2: the writer targets the band up front. Word count = duration x target WPS (the band's
 * middle) over the format's target length, kept inside the format's hard script band (the pre-TTS
 * gate), so the writer is never asked for a length the gate would refuse.
 */
declare function scriptWordTarget(input: {
    form: PaceForm;
    contentType?: unknown;
}): {
    min: number;
    max: number;
    aim: number;
    targetWps: number;
    band: PaceBand & {
        source: string;
    };
};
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
/**
 * PLAT-876 S3 (Lead Sniper): the pre-TTS gate against the post's own word target (scriptWordTarget for
 * its stored content type). The hard 70 to 110 band still applies; the target narrows it. No target =
 * shortScriptGate as before.
 */
declare function shortScriptGateFor(script: string | null | undefined, target?: {
    min: number;
    max: number;
    source?: string;
} | null): ShortScriptGate;
/**
 * PLAT-863: the pre-TTS gate for a long-form (16:9) narration: inside the post's word range
 * (scriptWordTarget for its stored content type; none = the format band). Never calls TTS. Same shape
 * as the Short gate, so the render queue holds both the same way.
 */
declare function longScriptGateFor(script: string | null | undefined, target?: {
    min: number;
    max: number;
    source?: string;
} | null): ShortScriptGate;
/** PLAT-863: the pre-TTS rewrites for a long narration outside its range, each written to the range. */
declare function longScriptRetrySteps(target: {
    min: number;
    max: number;
}, needs: ShortScriptGate['needs']): ShortScriptRetryStep[];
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
/**
 * The three post-render Short rules (null part = not measured). PLAT-876 S2: the pace part judges
 * the band's ceiling (`band`: the post's band, postPaceBand; default the short-form band), not the
 * old flat 2.8; video.voice-pace itself uses voicePaceVerdict (floor and hook too).
 */
declare function shortPaceVerdict(input: ShortPaceInput, band?: PaceBand): ShortPaceVerdict;
type VoicePaceInput = {
    /** Spoken words and seconds over the whole voiceover. */
    words?: number | null;
    spokenSec?: number | null;
    /** The hook (words starting in the first PACE_HOOK_SECONDS of speech), when word timings were measured. */
    hookWords?: number | null;
    hookSec?: number | null;
    /** The body (everything after the hook), when word timings were measured. */
    bodyWords?: number | null;
    bodySec?: number | null;
    /**
     * true when spokenSec is SPOKEN time (pauses over 0.6 s excluded: Whisper). false / missing = the
     * voiceover's audio length (render stamp), which includes pauses: a lower bound on the spoken rate,
     * so it proves "too fast" and "not too slow", but a rate under the floor cannot tell a slow voice
     * from long pauses (the floor is then not measured).
     */
    spoken?: boolean | null;
};
type VoicePaceVerdict = {
    ok: boolean;
    /** Body words a second (the whole voiceover when no hook split was measured). */
    measured: number;
    limit: string;
    band: PaceBand & {
        source: string;
    };
    /** 'fast' over the band, 'slow' under its floor, null when it passes. */
    miss: 'fast' | 'slow' | null;
    /** Which part missed: the hook or the body. */
    part: 'hook' | 'body' | null;
    reason: string;
    /** true when the hook was measured on its own (word timings), false when the whole voiceover was judged as body. */
    split: boolean;
    /** true when the floor could not be judged (pause-inclusive length under the floor): not measured, never a pass. */
    unmeasured?: boolean;
};
/**
 * PLAT-876 S2 (Rob 3:09 PM ET): dynamic pacing. The hook (first 5 s of speech) may run up to 3.0
 * words a second; the body is measured on its own against the band (content type, else format). With
 * no word timings (render stamp totals only) the whole voiceover is judged against the body band.
 * Too slow fails too: the band has a floor. null = words or seconds not measured.
 */
declare function voicePaceVerdict(input: VoicePaceInput, band: PaceBand & {
    source: string;
}): VoicePaceVerdict | null;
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

declare const WHISPER_MODEL = "whisper-1";
type VoicePaceMeasure = {
    /** Spoken words (Whisper's word list). */
    words: number;
    /** Spoken seconds: word spans merged across gaps up to SPOKEN_GAP_SEC. */
    spokenSec: number;
    wordsPerSecond: number;
    model: string;
    /** SHA-256 of the video file transcribed (the cache key). */
    mediaSha256: string;
    /**
     * PLAT-876 S2 dynamic pacing: the hook (words that start in the first PACE_HOOK_SECONDS of speech)
     * and the body (the rest), each with its own spoken seconds (same gap rule). Absent when the voice
     * is too short to split.
     */
    hook?: PaceSpan;
    body?: PaceSpan;
};
/** Words and spoken seconds of one part of the voiceover. */
type PaceSpan = {
    words: number;
    spokenSec: number;
};
type WhisperWord = {
    word?: string;
    start?: number;
    end?: number;
};
/** Words per second over spoken time, from Whisper verbose_json word timestamps. null = no words. */
declare function voicePaceFromWords(words: readonly WhisperWord[]): {
    words: number;
    spokenSec: number;
    wordsPerSecond: number;
    hook?: PaceSpan;
    body?: PaceSpan;
} | null;
type TranscribeDeps = {
    /** OpenAI key (OPENAI_API_KEY, the same one the platform writer uses). Empty = not measured. */
    openaiKey?: string;
    fetchImpl?: typeof fetch;
    /** Epoch ms: no download, encode or call starts after it, and running ones stop at it. */
    deadlineAt?: number;
    /** Replace the ffmpeg audio extraction (tests). Returns mp3 bytes or null. */
    extractAudio?: (video: Uint8Array, deadlineAt?: number) => Promise<Uint8Array | null>;
};
/** Measure the spoken pace of the video at `url`. null = not measured (the check fails). */
declare function measureVoicePace(url: string, deps?: TranscribeDeps): Promise<VoicePaceMeasure | null>;

/**
 * PLAT-876 Stage 2a: why each preflight failure happened, kept on the EXISTING record (social
 * ai_meta.preflight, RCG verify.publishGate.preflight, a job's record). No new table.
 *
 * One cause per check that failed in a run: the desk, brand and workspace, the item, the generator or
 * fill step that made the item (function + version + template / prompt id when known), the inputs
 * that mattered (counts and yes/no flags only, never copy or personal data), the check with its
 * measured value against the limit (from PreflightFailure), and every retry, re-check, Fix the gaps
 * and final-QA attempt: what changed and whether the check then passed. Attempts are appended across
 * runs (mergePreflightCauses); an earlier attempt is never overwritten.
 *
 * Built by buildPreflightRecord from the attempts it already has, so every engine that writes a
 * record writes its causes. It never changes a pass/fail decision.
 */

/** Who made the item. `fn` is the generator or fill step (e.g. draftAiPost, renderSocialVideo, laneReuse). */
type PreflightGenerator = {
    fn: string;
    pkg?: string;
    version?: string;
    /** Template, preset or kit id the generator used. */
    template?: string;
    /** preflightHash of the system prompt, when the generator reports it. */
    promptHash?: string;
    model?: string;
};
/** The inputs that mattered: allow-listed counts and flags, never text. */
type PreflightCauseInputs = Record<string, string | number | boolean | null>;
/** How an attempt happened: the first check, a ladder retry, a later re-check, Fix the gaps, the final QA loop. */
type PreflightCauseVia = 'create' | 'retry' | 'recheck' | 'fix-gaps' | 'final-qa';
type PreflightCauseStep = {
    via: PreflightCauseVia;
    /** Attempt or round number within its run (0 = the first check). */
    n: number;
    at: string;
    /** What this attempt changed, in plain words ("Step 2: Rewrite the opening"). */
    changed: string;
    /** Did the check pass after it? */
    passed: boolean;
    /** Measured value after the attempt (when it still failed). */
    measured?: string | number | boolean | null;
    /** Why it still failed or why the attempt could not run (200 characters, secrets stripped). */
    reason?: string;
};
type PreflightCause = {
    checkId: string;
    version: number;
    title: string;
    desk: string;
    brand: string;
    workspace: string;
    itemId: string;
    kind: PreflightKind;
    channel?: string;
    generator: PreflightGenerator | null;
    inputs: PreflightCauseInputs;
    /** The first failure (PreflightFailure measured vs limit). */
    measured: string | number | boolean | null;
    limit: string | number | null;
    reason: string;
    blocker: PreflightBlocker;
    /** When this check first failed on this item. */
    at: string;
    /** Every attempt on this check, oldest first. Appended, never overwritten. */
    attempts: PreflightCauseStep[];
};
/** What the caller knows about the item and its maker. Every field is optional. */
type PreflightCauseContext<I = unknown> = {
    desk?: string;
    brand?: string;
    workspace?: string;
    itemId?: string;
    /** The generator for the whole item, or per failing check (text vs image vs video). */
    generator?: PreflightGenerator | null | ((checkId: string, input: I) => PreflightGenerator | null);
    /** The inputs that mattered for this check, measured on the input the check saw. */
    inputs?: (input: I, checkId: string) => PreflightCauseInputs;
};
/** Upper bounds, so a record on a jsonb column stays small. */
declare const PREFLIGHT_CAUSE_MAX = 30;
declare const PREFLIGHT_CAUSE_ATTEMPTS_MAX = 20;
/**
 * Inputs are counts and flags. A string over 40 characters, or one holding an @ or a long digit run
 * (an email, a phone), is dropped: a cause never carries copy or personal data.
 */
declare function safeCauseInputs(raw: Record<string, unknown> | null | undefined): PreflightCauseInputs;
/**
 * PLAT-876 F1: a measured value (or limit) on a cause. Numbers, booleans and null are kept. A string
 * goes through the same rule as the inputs: over 40 characters, or holding an @ or a 7+ digit run (an
 * email, a phone), it is dropped to null; otherwise it is kept, secrets stripped. A cause never
 * carries an address or copy in its measured value.
 */
declare function safeCauseMeasured(v: unknown): string | number | boolean | null;
/** "fn@version" (or fn alone), for summaries. */
declare function preflightGeneratorKey(g: PreflightGenerator | null | undefined): string;
/**
 * The causes for one run, from its attempts: every check that failed in any attempt, with the
 * attempt-by-attempt steps (attempt 0 = 'create' for a first run, 'recheck' when the item already
 * had a record), each retry's ladder step for that check and whether the check passed after it.
 */
declare function preflightCausesFromAttempts<I>(opts: {
    attempts: readonly PreflightAttempt[];
    target: PreflightTarget;
    context?: PreflightCauseContext<I>;
    /** The input attempt n was checked on (for the generator and the inputs). */
    inputAt?: (n: number) => I | undefined;
    /** True when this item already had a record (attempt 0 is a re-check, not the creation check). */
    recheck?: boolean;
}): PreflightCause[];
/**
 * Join an item's earlier causes with a new run's. An earlier cause keeps its first failure, its
 * generator and its inputs (the creation facts); the new run's attempts are appended after its own.
 * A check that failed before and passes now gets one 'recheck' step that passed. Nothing earlier is
 * dropped or rewritten (beyond the size caps). Running it twice with the same run changes nothing.
 */
declare function mergePreflightCauses(previous: readonly PreflightCause[] | null | undefined, next: readonly PreflightCause[], at: string): PreflightCause[];
/** One Fix the gaps round or final-QA fix on one check, to append to a stored record. */
type PreflightCauseAttemptInput = {
    checkId: string;
    title?: string;
    version?: number;
    via: 'fix-gaps' | 'final-qa';
    n: number;
    at?: string;
    changed: string;
    passed: boolean;
    /** The failure before this attempt (used when the record has no cause for the check yet). */
    failure?: Partial<Pick<PreflightFailure, 'measured' | 'limit' | 'reason' | 'blocker'>>;
    measured?: string | number | boolean | null;
    reason?: string;
};
/**
 * Append Fix the gaps / final-QA attempts to a record's causes (creating the cause when the check
 * had none, e.g. a Gemini QA failure). Returns a new record; status, review and gates are untouched.
 */
declare function appendPreflightCauseAttempts<R extends PreflightRecord>(record: R, attempts: readonly PreflightCauseAttemptInput[], context?: Omit<PreflightCauseContext, 'generator' | 'inputs'> & {
    generator?: PreflightGenerator | null;
    inputs?: PreflightCauseInputs;
}): R;
/** Read stored causes (any shape) back; drops what is not a cause. */
declare function readPreflightCauses(raw: unknown): PreflightCause[];
/** One row of the morning report: a failing check, how often, and its most common cause. */
type PreflightCauseSummaryRow = {
    checkId: string;
    /** Items on which this check failed in the window. */
    fails: number;
    /** Most common generator ("fn@version"), with how many of the fails it made. */
    generator: string;
    generatorCount: number;
    /** Most common input ("key=value") among those fails, with its count. '' when none was recorded. */
    input: string;
    inputCount: number;
};
/**
 * The top failing checks over stored records (each record = one item; a record may be a raw jsonb
 * value). A check counts when its cause had an attempt in the window. Read-only and pure.
 */
declare function summarizePreflightCauses(records: readonly unknown[], opts?: {
    since?: string;
    top?: number;
}): PreflightCauseSummaryRow[];
/**
 * The one morning-report line for a brand: "Business Rocket: text.brand-named 12 (draftAiPost@1.3,
 * brandNamed=false 11); ...". 'none' when nothing failed in the window.
 */
declare function formatPreflightCauseLine(label: string, rows: readonly PreflightCauseSummaryRow[]): string;

/**
 * PLAT-618 @hskrg/preflight: the types every Staff preflight shares.
 *
 * A check is a pass test plus a plain-language "how to pass" and a three-step remediation ladder.
 * The runner runs checks; the retry engine applies ladder step N to each failing check on retry N,
 * asks the caller to regenerate with those directives, and checks again. After 3 failed retries the
 * item is needs_review with, per failing check: why it failed, why it cannot pass automatically,
 * and what it takes to pass.
 */

/**
 * What was produced. P1 covers social (post-text, image, video), P2 blog, P3 writing (email for
 * outbound, newsletter for drips and broadcasts, page for page copy) and the brand kit.
 */
type PreflightKind = 'post-text' | 'image' | 'video' | 'blog' | 'email' | 'newsletter' | 'page' | 'brand-kit';
/**
 * Why an item cannot pass on its own (Rob, 11/30). Every failing check and every ladder step that
 * did not fix it names one of these.
 */
type PreflightBlocker = 'source-material' | 'missing-asset' | 'channel-or-brand-rule' | 'account-or-connection' | 'missing-generator-option' | 'unknown';
declare const PREFLIGHT_BLOCKER_LABEL: Record<PreflightBlocker, string>;
/**
 * One machine-readable instruction for the generator, e.g. { kind: 'video', set: { kenBurns: 'off' } }.
 * `kind` names the part of the item it changes (video, image, text, link, schedule, post, thumbnail, publish,
 * email headers and footer, brand kit fields).
 */
type PreflightDirective = {
    kind: 'video' | 'image' | 'text' | 'link' | 'schedule' | 'post' | 'thumbnail' | 'publish' | 'email' | 'kit';
    set: Record<string, string | number | boolean>;
};
/** What the item is and where it goes. */
type PreflightTarget = {
    kind: PreflightKind;
    channel?: string;
};
/** The result of one check's pass test. `reason` is plain language, measured against the limit. */
type PreflightCheckResult = {
    pass: boolean;
    /** The measured value, e.g. 1.4 (px), 84 (characters), '1080x1080'. */
    measured?: string | number | boolean | null;
    /** The limit it was measured against, e.g. 0.5, 70, '1200x627'. */
    limit?: string | number | null;
    /** Plain words, e.g. "Frame jitter 1.40 px, limit 0.5 px." Required on a fail. */
    reason: string;
    /** Why it cannot pass on its own, when the check knows better than the ladder step. */
    blocker?: PreflightBlocker;
    /**
     * True when the check could not measure (no ffmpeg, unreadable file, missing fact). PLAT-927 D1: on a
     * `required` check this is NOT a pass: the runner records it as a failure ("not measured"). On a
     * check that is not required it still counts as a pass (the engine's original behavior).
     */
    skipped?: boolean;
    /**
     * PLAT-927 D1: the check does not apply to this item (a video check on an image post, a publish
     * proof before publish). Always a pass, required or not. Never set it for "could not measure".
     */
    notApplicable?: boolean;
    /**
     * PLAT-932: with `skipped`, the skip is a fact that was not measured (not "does not apply"). A
     * check with requireFacts fails such a skip when the run requires facts (approve and publish).
     */
    missingFact?: boolean;
};
/** One rung of a check's remediation ladder. */
type PreflightLadderStep = {
    /** Plain words for what this retry changes, e.g. "Supersample the pan 8x". */
    label: string;
    directives: PreflightDirective[];
    /** If this step still fails, the most likely blocker. */
    blocker: PreflightBlocker;
};
type PreflightCheck<I = unknown> = {
    id: string;
    version: number;
    /** Short name for the desk and the board card. */
    title: string;
    /** PLAT-862: the checklist group on the desks. Omit to derive it from the id prefix. */
    group?: 'Copy' | 'Media' | 'Channel rules' | 'Schedule' | 'Brand voice' | 'Compliance';
    appliesTo: {
        kinds: readonly PreflightKind[];
        /** Omit for every channel. */
        channels?: readonly string[];
        /**
         * PLAT-946: the source types this check applies to (how the item was made, e.g. a brand render vs
         * a finished video the owner uploaded). Omit for every source. On an item of another source the
         * check is "Not applicable: <source>" (a scoped result, never a skip). The registry needs a
         * `sourceOf` to use it (createPreflightRegistry options).
         */
        sources?: readonly string[];
    };
    run(input: I): PreflightCheckResult | Promise<PreflightCheckResult>;
    /**
     * PLAT-927 D1: a required check must MEASURE and pass. Skipped / unmeasured / missing fact is a
     * failure (it goes down the ladder like any fail). Only `notApplicable` passes without a measure.
     * Default false (blog, outbound, newsletter keep the original skip-is-pass behavior).
     */
    required?: boolean;
    /** The exact pass criteria in plain language. */
    howToPass: string;
    /** A suggested manual fix for an operator. */
    manualFix: string;
    /** Exactly three distinct steps, tried in order on retries 1, 2 and 3. */
    ladder: readonly [PreflightLadderStep, PreflightLadderStep, PreflightLadderStep];
    /**
     * PLAT-932: a missing fact (a skip with missingFact) fails "not measured" instead of skipping when
     * the run requires facts (runPreflight opts.requireFacts: the caller sets it at approve and
     * publish, never at draft).
     */
    requireFacts?: boolean;
};
/** One failing check in one attempt. */
type PreflightFailure = {
    checkId: string;
    version: number;
    title: string;
    measured: string | number | boolean | null;
    limit: string | number | null;
    reason: string;
    blocker: PreflightBlocker;
};
/** The ladder step one retry applied for one check. */
type PreflightStepApplied = {
    checkId: string;
    step: 1 | 2 | 3;
    label: string;
};
/** What the generator reports back for one directive it could not apply. */
type PreflightUnsupported = {
    directive: PreflightDirective;
    reason: string;
    blocker?: PreflightBlocker;
};
type PreflightAttempt = {
    /** 0 = the first check, 1..3 = retries. */
    n: number;
    at: string;
    directives: PreflightDirective[];
    steps: PreflightStepApplied[];
    failures: PreflightFailure[];
    /** Directives the generator could not apply, with why. */
    unsupported?: PreflightUnsupported[];
    /** The raw error when regenerate threw (secrets stripped). */
    error?: string;
};
/**
 * PLAT-650: a ladder step the engine skipped because the desk has no generator option for it (a
 * desk with no hooks still runs the code-only steps: truncate, convert format, re-slot, strip). A
 * skipped step is not a retry; it is recorded here as a missing generator option.
 */
type PreflightSkippedStep = {
    checkId: string;
    step: 1 | 2 | 3;
    label: string;
    reason: string;
    blocker: PreflightBlocker;
};
/** Rob's three parts, per failing check. */
type PreflightReviewItem = {
    checkId: string;
    version: number;
    title: string;
    /** 1. Why it failed: measured vs limit, in plain words. */
    whyFailed: string;
    measured: string | number | boolean | null;
    limit: string | number | null;
    /** 2. Why it cannot pass automatically: each retry, what it changed, why it still failed. */
    whyNotAutomatic: {
        blocker: PreflightBlocker;
        summary: string;
        retries: Array<{
            n: number;
            changed: string;
            stillFailed: string;
            blocker: PreflightBlocker;
        }>;
        /** PLAT-650: steps skipped for a missing generator option (not counted as retries). */
        skipped?: PreflightSkippedStep[];
    };
    /** 3. What it takes to pass: the exact criteria plus a suggested manual fix. */
    whatItTakes: {
        criteria: string;
        manualFix: string;
    };
};
type PreflightOverride = {
    by: string;
    at: string;
    reason: string;
    fingerprint: string;
};
type PreflightStatus = 'passed' | 'needs_review';
/** Stored on the item (social: ai_meta.preflight). */
type PreflightRecord = {
    schema: 1;
    status: PreflightStatus;
    target: PreflightTarget;
    /** Content fingerprint the record was made for. A changed item needs a new preflight. */
    fingerprint: string;
    /** id@version of every check that ran. */
    checks: string[];
    attempts: PreflightAttempt[];
    /** Per failing check (needs_review only). */
    review: PreflightReviewItem[];
    /** Plain "how to pass" lines for the failing checks (needs_review only). */
    howToPass: string[];
    at: string;
    /** An owner passed it from review with a written reason (audited). */
    override?: PreflightOverride;
    /** PLAT-650: ladder steps skipped for a missing generator option. */
    skipped?: PreflightSkippedStep[];
    /**
     * PLAT-927 D1: ids of the required checks that ran AND measured a pass. A gate compares it with
     * the registry's required checks for the target: any missing id = not passed. Absent on records
     * made before PLAT-927 (those never pass the social publish gate).
     */
    requiredPassed?: string[];
    /**
     * PLAT-876: why each check failed (generator, inputs, measured vs limit) and every retry, re-check,
     * Fix the gaps and final-QA attempt on it. Appended across runs; never used by a gate.
     */
    causes?: PreflightCause[];
};

/** Stable text for a directive list: order-free, so the same set always compares equal. */
declare function directivesKey(directives: readonly PreflightDirective[]): string;
/** Throws when a check is not a valid registry entry (id, version, 3 distinct ladder steps, texts). */
declare function assertPreflightCheck(check: PreflightCheck<never>): void;
type PreflightRegistry<I> = {
    register(check: PreflightCheck<I>): PreflightRegistry<I>;
    get(id: string): PreflightCheck<I> | undefined;
    all(): PreflightCheck<I>[];
    /** Checks that apply to this kind and channel, in registration order. */
    forTarget(kind: PreflightKind, channel?: string): PreflightCheck<I>[];
};
/**
 * PLAT-946: source types. A registry that knows each item's source (`sourceOf`) scopes a check with
 * `appliesTo.sources` to those sources; on any other source the check returns "Not applicable: <label>"
 * without running (a scoped result: it passes and counts as passed for a required check, never a skip).
 */
type PreflightRegistryOptions<I> = {
    /** The item's source type (e.g. 'render', 'owner-upload'). */
    sourceOf?: (input: I) => string;
    /** Plain words for a source type in "Not applicable: <label>" (default: the id with dashes as spaces). */
    sourceLabel?: (source: string) => string;
};
/** Does a check scoped with appliesTo.sources apply to this source? (no sources = every source) */
declare function preflightSourceApplies(check: Pick<PreflightCheck<unknown>, 'appliesTo'>, source: string | null | undefined): boolean;
/** The plain "Not applicable" reason for a check outside its source scope. */
declare function preflightSourceNotApplicableReason(source: string, label?: (s: string) => string): string;
declare function createPreflightRegistry<I>(checks?: readonly PreflightCheck<I>[], opts?: PreflightRegistryOptions<I>): PreflightRegistry<I>;

declare const PREFLIGHT_MAX_RETRIES = 3;
/** Strip bearer tokens and query secrets from a raw error before it is stored or filed. */
declare function safePreflightText(text: string, max?: number): string;
type PreflightRunResult = {
    pass: boolean;
    /** id@version of every check that ran. */
    checks: string[];
    failures: PreflightFailure[];
    /** PLAT-927 D1: required checks that measured and passed (ids). */
    requiredPassed: string[];
};
type PreflightRunOptions = {
    /**
     * PLAT-932: a check marked requireFacts fails "not measured" when its fact is missing, instead of
     * skipping. Callers set it at approve and publish; a draft run leaves it off.
     */
    requireFacts?: boolean;
};
/** Run every check that applies to the target once. A check that throws is a fail (blocker unknown). */
declare function runPreflight<I>(registry: PreflightRegistry<I>, input: I, target: PreflightTarget, opts?: PreflightRunOptions): Promise<PreflightRunResult>;
/** What the caller's regenerate returns: the new item, and any directive it could not apply. */
type PreflightRegenerateResult<I> = {
    input: I;
    unsupported?: PreflightUnsupported[];
};
type PreflightRegenerate<I> = (directives: PreflightDirective[], failures: PreflightFailure[], ctx: {
    attempt: number;
    input: I;
    steps: PreflightStepApplied[];
}) => Promise<PreflightRegenerateResult<I>>;
type PreflightRetryOptions<I> = {
    registry: PreflightRegistry<I>;
    input: I;
    target: PreflightTarget;
    /** Content fingerprint of an item (stored on the record). Defaults to '' (caller sets it). */
    fingerprint?: (input: I) => string;
    /** Make the item again with these directives. Omit to only check (no retries). */
    regenerate?: PreflightRegenerate<I>;
    /**
     * PLAT-650: can the caller apply this directive? Return why not (blocker
     * 'missing-generator-option') when it needs a generator option the caller does not have, or null.
     * A ladder step whose directives are all unsupported is skipped (recorded, not a retry), so the
     * code-only steps (truncate, convert format, re-slot, strip) still run on a desk with no generator.
     * Omit to try every step in order (the PLAT-618 behavior).
     */
    supports?: (directive: PreflightDirective, input: I) => PreflightUnsupported | null;
    maxRetries?: number;
    now?: () => Date;
    /** PLAT-932: see PreflightRunOptions.requireFacts (approve and publish). */
    requireFacts?: boolean;
    /**
     * PLAT-876: who made the item and the inputs that mattered, for the record's causes. Omit and the
     * causes still name the check, measured vs limit and every retry (generator unknown).
     */
    cause?: PreflightCauseContext<I>;
    /** PLAT-876: the item's stored record; its causes are kept and this run's attempts appended. */
    previous?: PreflightRecord | null;
};
type PreflightRetryResult<I> = {
    record: PreflightRecord;
    input: I;
};
/**
 * Pick the directives for retry `n`: ladder step n for each failing check. If that exact set was
 * already tried, move each failing check up its ladder until the set is new. Returns null when
 * every remaining combination repeats an earlier retry (the engine then stops: a retry may never
 * repeat identical directives).
 */
declare function nextDirectives<I>(registry: PreflightRegistry<I>, failures: readonly PreflightFailure[], n: number, tried: ReadonlySet<string>, usedSteps: Map<string, number>, skip?: (checkId: string, step: 1 | 2 | 3, ladderStep: PreflightLadderStep) => PreflightUnsupported | null): {
    directives: PreflightDirective[];
    steps: PreflightStepApplied[];
    key: string;
    skipped: PreflightSkippedStep[];
} | null;
/**
 * The retry engine. Check; on a fail, up to 3 retries, each applying the next ladder step per
 * failing check and calling `regenerate`. Never repeats an identical directive set. Ends passed or
 * needs_review with the full review record.
 */
declare function runPreflightWithRetries<I>(opts: PreflightRetryOptions<I>): Promise<PreflightRetryResult<I>>;
/** "Measured 1.4, limit 0.5." style tail when the reason does not already carry the numbers. */
declare function whyFailedText(f: Pick<PreflightFailure, 'reason' | 'measured' | 'limit'>): string;
declare function buildPreflightRecord<I>(opts: {
    registry: PreflightRegistry<I>;
    target: PreflightTarget;
    attempts: PreflightAttempt[];
    checks: string[];
    pass: boolean;
    fingerprint: string;
    at?: Date;
    /** PLAT-650: steps skipped for a missing generator option. */
    skipped?: readonly PreflightSkippedStep[];
    requiredPassed?: readonly string[];
    /**
     * PLAT-876: the context for the causes (generator, inputs, desk, brand) and the item's stored
     * record, whose causes are kept with this run's attempts appended. Omitted: causes are still
     * built from the attempts (generator unknown). Never changes status or review.
     */
    cause?: {
        context?: PreflightCauseContext<I>;
        inputAt?: (n: number) => I | undefined;
        previous?: PreflightRecord | null;
    };
}): PreflightRecord;

/** Shortest written reason an owner override accepts. */
declare const PREFLIGHT_OVERRIDE_REASON_MIN = 10;
/** SHA-256, hex. Pure (browser and Node), so the gate needs no crypto import. */
declare function sha256Hex(input: string | Uint8Array): string;
/**
 * PLAT-927 D3: SHA-256 hex (was FNV-1a 32-bit, which collides too easily to bind an approval to a
 * version). Every fingerprint made with the old hash is now stale, so its item is checked again.
 */
declare function preflightHash(text: string): string;
/** Read a stored record (e.g. ai_meta.preflight), or null when missing or not a record. */
declare function readPreflightRecord(raw: unknown): PreflightRecord | null;
type PreflightGate = {
    ok: true;
    via: 'passed' | 'override';
} | {
    ok: false;
    reason: string;
    stale?: boolean;
};
/**
 * May this item be approved or published? Only with a record for this exact content that passed.
 * Rob 12/7 (no overrides): a stored owner override is NEVER a pass, anywhere; it stays on the record
 * for the audit only. A failing item is fixed in the system and reruns.
 */
declare function preflightGate(record: PreflightRecord | null, fingerprint: string): PreflightGate;
/** An owner passes an item from review. Throws without a written reason. Returns the new record. */
declare function overridePreflight(record: PreflightRecord, input: {
    by: string;
    reason: string;
    fingerprint: string;
    at?: Date;
}): PreflightRecord;
/** The three parts for one check, as plain text lines (desk, board card, notifications). */
declare function reviewItemLines(item: PreflightReviewItem): string[];
/** Markdown body for the board card and alert: the item link, then the three parts per check. */
declare function renderPreflightMarkdown(record: PreflightRecord, item: {
    title: string;
    url?: string;
    id: string;
    brand?: string;
    desk?: string;
}): string;

/**
 * PLAT-618 P3: the generic per-item preflight job. The blog desk (P2) proved the shape; writing
 * (outbound, newsletters) and the brand kit reuse it from here instead of copying it again.
 *
 * - One step per call: the first check, or one retry. The caller saves the item and the job on the
 *   same row after each step, so a crash resumes where it stopped, nothing repeats, and no request
 *   has to hold a long connection.
 * - Each retry applies the next ladder step per failing check (never an identical directive set).
 * - After 3 failed retries: needs_review, and the desk's card sink files one PLAT-525 board card.
 */

/** A preflight in progress, stored on the item between steps. */
type PreflightJob = {
    schema: 1;
    /** Stable per run: the item id plus the time the run started. */
    key: string;
    stage: string;
    status: 'queued' | 'running';
    startedAt: string;
    /** Another worker holds the job until then. */
    leaseUntil?: string;
    attempts: PreflightAttempt[];
    /** Directive sets already tried (a retry never repeats one). */
    tried: string[];
    /** Highest ladder step used per check. */
    usedSteps: Record<string, number>;
    checks: string[];
    /** Why the job was started (approve, send, run, cron). */
    reason?: string;
};
declare function readPreflightJob(raw: unknown): PreflightJob | null;
declare function newPreflightJob(itemId: string, opts?: {
    stage?: string;
    reason?: string;
    now?: Date;
}): PreflightJob;
/** True when the stored job is waiting for a worker (queued, or running with an expired lease). */
declare function preflightJobWaiting(job: unknown, now?: Date): boolean;
/** Apply one retry's directives. Return the changed item and every directive it could not apply. */
type PreflightApply<I> = (input: I, directives: PreflightDirective[], failures: PreflightFailure[], attempt: number) => Promise<{
    input: I;
    unsupported: PreflightUnsupported[];
}>;
type PreflightStepOptions<I> = {
    job: PreflightJob;
    input: I;
    registry: PreflightRegistry<I>;
    target: PreflightTarget;
    apply: PreflightApply<I>;
    fingerprint: (input: I) => string;
    /** Re-measure facts (link probes) after a retry changed the item. */
    refresh?: (input: I) => Promise<I>;
    maxRetries?: number;
    now?: () => Date;
    /**
     * PLAT-876: who made the item (generator) and the inputs that mattered, for the record's causes.
     * The inputs are measured on the item as this step holds it (a job does not keep earlier versions).
     */
    cause?: PreflightCauseContext<I>;
    /**
     * PLAT-876: the item's stored record: its causes are kept and this run's attempts appended, so a
     * rerun never drops an earlier cause. runPreflightJob passes the store's record when omitted.
     */
    previous?: PreflightRecord | null;
};
type PreflightStepResult<I> = {
    job: PreflightJob;
    input: I;
    record: PreflightRecord | null;
};
/** One step: the first check, or one retry. `record` is set when the run finished. */
declare function stepPreflightJob<I>(opts: PreflightStepOptions<I>): Promise<PreflightStepResult<I>>;
/**
 * The whole run in one call, for items whose retries are all fast code repairs (the send gate,
 * the brand kit Approve). Desks with slow (writer) retries queue a job and use runPreflightJob.
 */
declare function preflightNow<I>(opts: Omit<PreflightStepOptions<I>, 'job'> & {
    itemId: string;
    stage?: string;
    retry?: boolean;
}): Promise<{
    record: PreflightRecord;
    input: I;
}>;
/** Same shape as @hskrg/social's PreflightCardSink and the blog sink, so desks pass one filer. */
type PreflightCardEvent = {
    brand: string;
    brandLabel?: string;
    desk: string;
    itemId: string;
    itemTitle: string;
    itemUrl: string;
    checkIds: string[];
    body: string;
    event: 'failed' | 'passed' | 'overridden';
    by?: string;
    reason?: string;
};
type PreflightCardSinkFn = (event: PreflightCardEvent) => unknown;
type PreflightItemNotify = {
    brand: string;
    brandLabel?: string;
    /** "Outbound", "Newsletter", "Brand kit"... */
    desk: string;
    /** The desk link for the item (desk URL plus the item id). */
    itemUrl?: string;
    sink?: PreflightCardSinkFn | null;
};
/** Send one card event. A failing sink never breaks the desk. */
declare function announcePreflight(notify: PreflightItemNotify | undefined, item: {
    id: string;
    title: string;
}, e: {
    event: 'failed' | 'passed' | 'overridden';
    record: PreflightRecord;
    by?: string;
    reason?: string;
}): Promise<void>;
/** How a desk loads and saves one item's preflight state. Saves go to the same row, never a new one. */
type PreflightJobStore<I> = {
    load(id: string): Promise<{
        input: I;
        job: unknown;
        record: unknown;
        title?: string;
    } | null>;
    /** `input` is the item after this step (save only what changed), `job` null when done. */
    save(id: string, update: {
        input: I;
        changed: boolean;
        job: PreflightJob | null;
        record?: PreflightRecord;
    }): Promise<void>;
};
type PreflightJobOptions<I> = Omit<PreflightStepOptions<I>, 'job' | 'input'> & {
    store: PreflightJobStore<I>;
    notify?: PreflightItemNotify;
    /** The desk's auto-proceed for a green item. Runs once per pass. */
    onPassed?: (input: I, record: PreflightRecord) => Promise<void>;
    /** Stop starting new steps after this long (a running step finishes). Default 200 s. */
    budgetMs?: number;
    /** How long one step may hold the job. Default 280 s. */
    leaseMs?: number;
};
type PreflightJobResult = {
    id: string;
    status: 'passed' | 'needs_review' | 'pending' | 'busy' | 'missing' | 'idle';
    retries: number;
    note: string;
};
/** Queue a fresh preflight on an item. A job another worker holds keeps going. */
declare function queuePreflightJob<I>(store: PreflightJobStore<I>, id: string, opts?: {
    stage?: string;
    reason?: string;
    now?: Date;
}): Promise<PreflightJob | null>;
/**
 * Advance one item's queued preflight one step at a time under a lease, saving after each step,
 * until it passes, goes to needs_review, or the time budget is spent (a sweep resumes it).
 */
declare function runPreflightJob<I>(id: string, opts: PreflightJobOptions<I>): Promise<PreflightJobResult>;
/**
 * PLAT-876: the stored record to append causes to. A full record, or a row whose record was reset
 * for new copy but kept its `causes` (queueWritingJob): only the causes are carried over.
 */
declare function previousForCauses(raw: unknown): PreflightRecord | null;
/** Advance every queued or stale job in `ids`, one item after another, within one time budget. */
declare function sweepPreflightJobs<I>(ids: readonly string[], opts: PreflightJobOptions<I>): Promise<PreflightJobResult[]>;
/** What a desk shows for an item: status, the three parts per failing check, a running job. */
type PreflightSummary = {
    status: 'passed' | 'needs_review' | 'running' | 'queued' | 'none';
    at?: string;
    retries: number;
    review: PreflightRecord['review'];
    howToPass: string[];
    override?: {
        by: string;
        at: string;
        reason: string;
    };
    stale?: boolean;
};
declare function preflightSummary(record: unknown, job: unknown, fingerprint?: string): PreflightSummary;

/**
 * PLAT-618 P3b: the shared image checks for everything Staff makes (social images, blog header and
 * inline pictures, newsletter images). Moved here from @hskrg/social so every desk runs the same
 * pass tests, ladders and probes:
 *
 * - image.caption-required (PLAT-548): an image that needs a caption has one. On a social
 *   text+image post that is our on-screen caption band (the PNG `hskrg:overlay` marker); on a blog
 *   or newsletter picture it is the alt text a reader and a search engine see.
 * - image.framed-still (PLAT-556): a Staff screenshot is framed on the brand background, never
 *   cover-cropped (the PNG `hskrg:fit` marker, or a stored refit record).
 * - image.exact-size: the file is exactly the target size of its slot (blog header 1200x630...).
 * - image.gallery-confirmed: the image was picked or confirmed from the brand gallery (social Fill
 *   suggestion confirmed), or comes from a source the desk confirms (its gallery, its own storage,
 *   its site, its picture library), never a hot-linked file from somewhere else.
 *
 * Each check is a factory over a `subjects` selector, so a desk maps its own item to the images it
 * shows and keeps one check id, version and ladder across desks. A fact that could not be measured
 * skips that image (as the social desks always did). No Node imports: browser and server.
 */

declare const OVERLAY_PNG_KEY = "hskrg:overlay";
/** PLAT-556: how the composer fitted the scene ({ fit, ratio, screenshot }). */
declare const FIT_PNG_KEY = "hskrg:fit";
/** Insert a tEXt chunk right after IHDR (so a short ranged read finds it). Non-PNG bytes are returned as is. */
declare function withPngText(png: Uint8Array, key: string, value: string): Uint8Array;
/** Value of a tEXt chunk before the first IDAT, or null. Works on a truncated (ranged) read. */
declare function readPngText(png: Uint8Array, key: string): string | null;
/** What the composer wrote into the PNG (FIT_PNG_KEY), or null when the file has no record. */
type StillFitMark = {
    fit: string;
    ratio?: string;
    screenshot: boolean;
};
declare function readStillFit(png: Uint8Array): StillFitMark | null;
/** The still came from a screenshot or gallery capture (UI that must not be cropped). */
declare function isScreenshotStill(aiMeta: Record<string, unknown> | null | undefined): boolean;
declare const STILL_CROPPED_MESSAGE = "Screenshot is cover-cropped, so part of the page is cut off at the edges. Use Refit to platform canvas (framed on the brand background, nothing cropped) or Replace image.";
declare const STILL_UNVERIFIED_MESSAGE = "Screenshot has no framing record, so it may be cover-cropped (cut off at the edges). Use Refit to platform canvas or Replace image.";
/**
 * Framing problem for a still, or null. `mark` is the file's own fit record (null when absent).
 * A refit or operator replace recorded for this URL (ai_meta.imageFit) always passes.
 */
declare function stillFramingProblem(input: {
    aiMeta: Record<string, unknown> | null | undefined;
    imageUrl: string;
    mark: StillFitMark | null;
}): string | null;
/** Parse width and height from the first bytes of a PNG, JPEG, GIF, or WebP. */
declare function imageSizeFromBytes(buf: Uint8Array): {
    width: number;
    height: number;
    mime: string;
} | null;
/**
 * The social rule (needsGalleryConfirm): an operator picked the image from the gallery or
 * confirmed the Fill suggestion (galleryConfirmed), or the attached image came from a gallery pick
 * (an https imageSourceUrl).
 */
declare function galleryPickConfirmed(meta: Record<string, unknown> | null | undefined): boolean;
/** Picture sources every desk's picker uses (Unsplash library, Canva brand exports, R2 public buckets). */
declare const IMAGE_PICKER_HOSTS: readonly string[];
/**
 * Is this picture from a confirmed source: a relative URL on the desk's own site, the desk's
 * hosts (site, gallery, storage), or a picker library (IMAGE_PICKER_HOSTS)? Returns why not, or ''.
 */
declare function imageSourceProblem(url: string, hosts: readonly string[]): string;
/** What one ranged read of an image says. Undefined fields were not measured. */
type PreflightImageFacts = {
    /** HTTP status (0 = unreachable). */
    status?: number;
    width?: number;
    height?: number;
    mime?: string;
    /** Our caption band marker (PNG). null = not a PNG we could read. */
    overlay?: boolean | null;
    /** The composer's fit record (PNG). null = none in the file. */
    fit?: StillFitMark | null;
};
/** One ranged GET (first 64 KB): status, pixel size, the overlay and fit markers. Never throws. */
declare function probeImage(url: string, opts?: {
    fetch?: typeof fetch;
    timeoutMs?: number;
    origin?: string;
}): Promise<PreflightImageFacts>;
/** Probe several images (de-duplicated, a few at a time). */
declare function probeImages(urls: readonly string[], opts?: {
    fetch?: typeof fetch;
    timeoutMs?: number;
    origin?: string;
    max?: number;
    concurrency?: number;
}): Promise<Record<string, PreflightImageFacts>>;
type PreflightPicture = {
    url: string;
    alt: string;
};
/** Every ![alt](url) in a markdown body, in order. */
declare function markdownPictures(markdown: string): PreflightPicture[];
/** Every <img src alt> in an HTML body, in order (tracking pixels skipped). */
declare function htmlPictures(html: string): PreflightPicture[];
/** Set the alt text of every markdown picture with this URL. */
declare function setMarkdownPictureAlt(markdown: string, url: string, alt: string): string;
/** Remove every markdown picture with this URL (and the blank line it leaves). */
declare function dropMarkdownPicture(markdown: string, url: string): string;
/** Set the alt of every <img> with this src. */
declare function setHtmlPictureAlt(html: string, url: string, alt: string): string;
/** Remove every <img> with this src. */
declare function dropHtmlPicture(html: string, url: string): string;
/** Plain alt text from nearby words: the section heading or title, trimmed to 120 characters. */
declare function altTextFrom(...candidates: Array<string | null | undefined>): string;
/**
 * One image as a check sees it. Every requirement is optional: a check only looks at subjects that
 * need it, and a measured value of null or undefined skips that subject (not measured).
 */
type PreflightImageSubject = {
    url: string;
    /** Plain words for the slot: "image", "header image", "inline picture 2". */
    label: string;
    /** The caption this slot needs: our on-screen band (social) or alt text (blog, newsletter). */
    caption?: 'overlay' | 'alt' | null;
    /** overlay: the caption band marker was found. */
    overlay?: boolean | null;
    /** alt: the alt text as stored. */
    alt?: string | null;
    /** The still must be framed (PLAT-556). */
    framed?: boolean;
    /** '' = framed, a message = what is wrong, null = not measured. */
    stillProblem?: string | null;
    /** Exact pixel size this slot needs. */
    size?: {
        width: number;
        height: number;
    } | null;
    /** The file's measured pixel size. null = not measured. */
    measured?: {
        width: number;
        height: number;
    } | null;
    /** The image must be confirmed from the gallery (or a confirmed source). */
    gallery?: boolean;
    /** true = confirmed, false = not, null = unknown (skipped). */
    confirmed?: boolean | null;
    /** Why it is not confirmed (shown in the reason). */
    confirmProblem?: string;
};
type ImageCheckOptions<I> = {
    kinds: readonly PreflightKind[];
    channels?: readonly string[];
    /** The images of this item that the checks look at. */
    subjects: (input: I) => readonly PreflightImageSubject[] | null | undefined;
};
/** The image directives desks handle (social applySocialDirectives, blog and writing appliers). */
declare const IMAGE_DIRECTIVE: {
    readonly addCaption: PreflightDirective;
    readonly refitAddCaption: PreflightDirective;
    readonly generateAddCaption: PreflightDirective;
    readonly refitFramed: PreflightDirective;
    readonly gallery: PreflightDirective;
    readonly generateExact: PreflightDirective;
    readonly refitCanvas: PreflightDirective;
    readonly galleryExact: PreflightDirective;
    readonly galleryReplace: PreflightDirective;
    readonly generateReplace: PreflightDirective;
    readonly dropUnconfirmed: PreflightDirective;
};
/** PLAT-548 caption ladder (unchanged from social v1). */
declare const IMAGE_CAPTION_LADDER: readonly [PreflightLadderStep, PreflightLadderStep, PreflightLadderStep];
/** PLAT-556 framed-still ladder (unchanged from social v1). */
declare const IMAGE_FRAMED_LADDER: readonly [PreflightLadderStep, PreflightLadderStep, PreflightLadderStep];
/** Size and aspect ladder (the social media.channel-aspect ladder). */
declare const IMAGE_SIZE_LADDER: readonly [PreflightLadderStep, PreflightLadderStep, PreflightLadderStep];
declare const IMAGE_GALLERY_LADDER: readonly [PreflightLadderStep, PreflightLadderStep, PreflightLadderStep];
/** image.caption-required (PLAT-548). */
declare function imageCaptionCheck<I>(o: ImageCheckOptions<I>): PreflightCheck<I>;
/** image.framed-still (PLAT-556). */
declare function imageFramedStillCheck<I>(o: ImageCheckOptions<I>): PreflightCheck<I>;
/** image.exact-size: the file is exactly the size of its slot. */
declare function imageExactSizeCheck<I>(o: ImageCheckOptions<I>): PreflightCheck<I>;
/** image.gallery-confirmed: picked or confirmed from the gallery, or from a confirmed source. */
declare function imageGalleryConfirmedCheck<I>(o: ImageCheckOptions<I>): PreflightCheck<I>;
/** All four shared image checks over one selector, in registry order. */
declare function imagePreflightChecks<I>(o: ImageCheckOptions<I>): PreflightCheck<I>[];
/** Image check ids (desks list them, and skip them where a stage has no images). */
declare const IMAGE_CHECK_IDS: readonly string[];
/**
 * The subject for one picture from its probe: framing from the fit marker (a framed refit record
 * on `meta` wins), the measured size, and the confirmed source.
 */
declare function pictureSubject(pic: PreflightPicture & {
    label: string;
}, facts: PreflightImageFacts | undefined, rules: {
    caption?: 'alt' | 'overlay' | null;
    framed?: boolean;
    size?: {
        width: number;
        height: number;
    } | null;
    hosts?: readonly string[] | null;
    meta?: Record<string, unknown> | null;
}): PreflightImageSubject;

/**
 * PLAT-618 P3: the writing preflight (outbound email, newsletters, page copy).
 *
 * The checks here are desk-neutral. Each desk wraps them with its own compliance logic (outbound's
 * complianceFooterLines and consent rules, the newsletter's complianceFooter and list headers) by
 * passing that logic as hooks, so nothing is forked:
 * - writing.suppression, writing.unsubscribe, writing.postal-address, writing.sender-name
 * - writing.links (only a definite 404 or 410 fails: the same rule as blog.broken-links v2)
 * - writing.banned-terms (brand kit banned terms, quoted voice don'ts, house phrases)
 * - writing.dashes (house voice rule), writing.marketing-ban (Pavilion), writing.merge-tags
 * - writing.first-person-singular (RCG: "I", never we, our or us; Rob 12/1)
 *
 * Every check has 3 different ladder steps: a deterministic code repair first, then the desk's
 * writer (targeted rewrite, regenerate) when it has one, or a second code repair.
 */

type WritingStage = 'draft' | 'approve' | 'send';
type WritingDraft = {
    id: string;
    /** Desk label for the item (campaign name, step). */
    title?: string;
    subject: string;
    /** Plain text body. At the send stage it includes the footer. */
    body: string;
    html?: string;
    headers?: Record<string, string>;
    fromName?: string;
    fromEmail?: string;
};
type WritingCompliance = {
    /** The person or brand the mail is from. */
    senderName?: string;
    /** Legal sender name in the footer. */
    senderCompany?: string;
    postalAddress?: string;
    unsubscribeUrl?: string;
    /**
     * True at the send stage: the footer (company, postal address, unsubscribe) and the
     * List-Unsubscribe headers must be on the message. Templates (approve) get them at send.
     */
    requireFooter?: boolean;
};
type WritingRecipient = {
    email: string;
    /** Suppression reason (unsubscribe, bounce, complaint, crm) or true. Falsy = not suppressed. */
    suppressed?: string | boolean | null;
    /** Recipient-level consent refusal from the desk's own rule (outbound CASL). */
    consentRefusal?: string | null;
};
type WritingBannedHit = {
    term: string;
    excerpt: string;
};
/**
 * A banned wording as plain data, so a brand can send one spec to the server gate and to a desk's
 * live checklist. `source` is a RegExp source matched as a whole word (never inside a longer word);
 * `flags` may add "i". `replace` is the rewording for this shape ($1.. are the source's groups);
 * a pattern without it only finds.
 */
type WritingBanPattern = {
    term: string;
    source: string;
    flags?: string;
    replace?: string;
};
/** The text a reader sees: no tags, links, email addresses or merge tags (a tracking token never counts). */
declare function readableWritingText(text: string): string;
/**
 * marketingBan and marketingBanRewrite built from one list of patterns (PLAT-862). The finder reads
 * the readable text only and reports each term once. The rewrite applies every pattern that has a
 * `replace`, in order, and leaves links, tags, addresses and merge tags as they are.
 */
declare function writingBanFromPatterns(patterns: readonly WritingBanPattern[] | null | undefined): {
    marketingBan: (text: string) => WritingBannedHit[];
    marketingBanRewrite: (text: string) => string;
};
type WritingBrandRules = {
    /** Words or names that must never appear (brand kit generation.bannedTerms, house phrases). */
    bannedTerms?: readonly string[];
    /** 'i' = first person singular only (RCG). */
    voice?: 'i' | 'we';
    /** The brand's marketing ban finder (Pavilion: findBannedPavilionMarketingTerms). */
    marketingBan?: ((text: string) => WritingBannedHit[]) | null;
    /**
     * The brand's own rewording for a marketingBan hit that keeps the sentence's meaning (in code, no
     * writer). Returns the text unchanged where it has no rewording. When set, the marketing-ban repair
     * rewords first and drops only the sentences that still have a hit.
     */
    marketingBanRewrite?: ((text: string) => string) | null;
    /**
     * The fewest words a body may keep after a drop-sentences repair. Set to stop a repair from
     * passing an email that lost the sentence carrying its message: a drop that would leave fewer is
     * not applied and the item is held for a person. Off when not set (only an empty body is refused).
     */
    minWordsAfterDrop?: number;
    /**
     * PLAT-814: this brand never greets "Hi there,": a filled message with no first name opens with a
     * plain "Hello," instead. Off by default ("Hi there," is a normal greeting; a bare "there," never is).
     */
    requireFirstName?: boolean;
    /** Off for desks that do not follow the house dash rule. Default on. */
    dashes?: boolean;
    /**
     * P3b: hosts whose pictures count as confirmed (the brand gallery, its storage, its site). Set to
     * turn on image.gallery-confirmed for pictures in the copy; picture libraries are always allowed.
     */
    imageHosts?: readonly string[];
};
type WritingLinkStatus = {
    url: string;
    status: number | string;
};
type WritingFacts = {
    /** Links that did not answer (probeWritingLinks). Undefined = not probed (check skipped). */
    brokenLinks?: WritingLinkStatus[];
    /** P3b: each picture's probe (probeWritingImages). Undefined = not probed (size and framing skip). */
    images?: Record<string, PreflightImageFacts>;
};
type WritingPreflightInput = {
    draft: WritingDraft;
    stage: WritingStage;
    compliance?: WritingCompliance;
    recipient?: WritingRecipient;
    brand?: WritingBrandRules;
    facts?: WritingFacts;
};
/** Banned terms the text uses (case-insensitive, word bounded, terms under 3 characters ignored). */
declare function findWritingTermHits(text: string, terms: readonly string[] | undefined): WritingBannedHit[];
/**
 * Phrases a brand kit's voice don'ts forbid word for word: anything in quotes
 * ('Don\'t say "cheap"' gives cheap). Free-text don'ts are prompt guidance, not checkable.
 */
declare function voiceDontTerms(donts: readonly string[] | undefined): string[];
/** First person plural words in the text (RCG voice: never we, our or us). Links are skipped. */
declare function findFirstPersonPlural(text: string): WritingBannedHit[];
/** Code repair: rewrite we/our/us in first person singular (I, my, me). Keeps sentence case. */
declare function toFirstPersonSingular(text: string): string;
/** House rule: no em or en dashes. Code repair: a comma instead. */
declare function replaceWritingDashes(text: string): string;
/** {{tag}}, {{tag|fallback}} and {tag} left in the text after merge. */
declare function findUnresolvedMergeTags(text: string): string[];
/** Code repair: a tag with a fallback becomes the fallback; a bare tag is removed. */
declare function fillMergeTagFallbacks(text: string): string;
/** Code repair: drop every sentence (or line) that matches. The rest of the text stays word for word. */
declare function dropSentences(text: string, match: (sentence: string) => boolean): string;
/** Every http(s) link in the text and the html hrefs. */
declare function writingLinks(draft: Pick<WritingDraft, 'body' | 'html'>): string[];
/** A link answer that proves the page is gone. Anything else (5xx, timeout, DNS) may be transient. */
declare function isGoneLink(status: number | string): boolean;
/**
 * Probe the draft's links (HEAD, then GET when HEAD is refused). Returns every link that did not
 * answer 2xx-4xx-ok; only 404 and 410 fail writing.links, the rest are warnings.
 */
declare function probeWritingLinks(draft: Pick<WritingDraft, 'body' | 'html'>, opts?: {
    fetch?: typeof fetch;
    skip?: readonly string[];
    timeoutMs?: number;
    max?: number;
}): Promise<WritingFacts>;
/** Transient link problems (5xx, timeout, DNS): never a fail, kept as warnings. */
declare function writingLinkWarnings(input: Pick<WritingPreflightInput, 'draft' | 'facts'>): WritingLinkStatus[];
declare const WRITING_DIRECTIVE: {
    readonly footer: PreflightDirective;
    readonly headers: PreflightDirective;
    readonly rebuild: PreflightDirective;
    readonly refreshSettings: PreflightDirective;
    readonly refreshSender: PreflightDirective;
    readonly senderCompany: PreflightDirective;
    readonly refreshSuppression: PreflightDirective;
    readonly skipRecipient: PreflightDirective;
    readonly stopRecipient: PreflightDirective;
    readonly holdSettings: PreflightDirective;
    readonly unlink: PreflightDirective;
    readonly rewrite: (target: string) => PreflightDirective;
    readonly regenerate: PreflightDirective;
    readonly drop: (target: string) => PreflightDirective;
    readonly dashes: PreflightDirective;
    readonly firstPerson: PreflightDirective;
    readonly mergeFallbacks: PreflightDirective;
    readonly opener: PreflightDirective;
    readonly placeholderValues: PreflightDirective;
    readonly doubledWords: PreflightDirective;
    readonly signOff: PreflightDirective;
    readonly subjectLength: PreflightDirective;
};
type WritingCheckScope = {
    kinds: readonly PreflightKind[];
    channels?: readonly string[];
};
/** Check ids that are about the recipient, not the copy. The send gate skips the recipient on these. */
declare const WRITING_RECIPIENT_CHECKS: readonly string[];
declare function writingPreflightChecks(scope: WritingCheckScope): PreflightCheck<WritingPreflightInput>[];
/** Check ids added by outreachCopyChecks, in checklist order. */
declare const OUTREACH_CHECK_IDS: readonly string[];
/**
 * The outreach checks. Templates (draft, approve) are read the way a contact with no fields gets
 * them, so a bad fallback shows before anyone is mailed; the send gate reads the filled message.
 */
declare function outreachCopyChecks(scope: WritingCheckScope): PreflightCheck<WritingPreflightInput>[];
/** Every picture in the copy (markdown body, then html), de-duplicated by URL. */
declare function writingPictures(draft: Pick<WritingDraft, 'body' | 'html'>): Array<{
    url: string;
    alt: string;
}>;
/**
 * The pictures the image checks look at. The template (draft, approve) is checked; the send stage
 * is not (the copy passed at the approve point, and a send never waits on an image probe).
 */
declare function writingImageSubjects(input: WritingPreflightInput): PreflightImageSubject[];
/** The shared image checks over the pictures in the copy (newsletters; outbound mail is plain text). */
declare function writingImageChecks(scope: WritingCheckScope): PreflightCheck<WritingPreflightInput>[];
/** Probe the pictures in the copy (status, size, framing marker). */
declare function probeWritingImages(draft: Pick<WritingDraft, 'body' | 'html'>, opts?: {
    fetch?: typeof fetch;
    origin?: string;
}): Promise<Record<string, PreflightImageFacts>>;
/** A registry of the writing checks plus any desk checks. */
declare function writingPreflightRegistry(scope: WritingCheckScope, extra?: readonly PreflightCheck<WritingPreflightInput>[]): PreflightRegistry<WritingPreflightInput>;
/** What the copy is: subject, body, html, sender. Schedule and recipient do not count. */
declare function writingPreflightFingerprint(draft: Partial<WritingDraft>): string;
type WritingRewriteRequest = {
    draft: WritingDraft;
    mode: 'rewrite' | 'regenerate';
    /** links, banned-terms, dashes, marketing-ban, merge-tags, voice, opener, placeholder-values, tracking-claim, doubled-words, sign-off, subject-length. */
    targets: string[];
    /** The failing reasons, as the writer's problem lines. */
    problems: string[];
    attempt: number;
};
/** What a desk can do on a retry. Every hook is optional; a missing one is a missing generator option. */
type WritingHooks = {
    /** The desk's compliance footer (outbound complianceFooterLines, newsletter complianceFooter). */
    footer?: (input: WritingPreflightInput) => string;
    /** The desk's List-Unsubscribe headers. */
    headers?: (input: WritingPreflightInput) => Record<string, string>;
    /** Reload settings, sender or suppression (returns the changed parts). */
    refresh?: (what: 'settings' | 'sender' | 'suppression', input: WritingPreflightInput) => Promise<Partial<WritingPreflightInput> | null>;
    /** The desk's writer (Fill, drip copy). Returns the new subject and body, or null. */
    rewrite?: (req: WritingRewriteRequest) => Promise<Pick<WritingDraft, 'subject' | 'body'> | null>;
    /** Re-probe links after the copy changed. */
    facts?: (draft: WritingDraft) => Promise<WritingFacts>;
};
/**
 * Apply one retry's directives to the draft. Code repairs run here; writer steps go to
 * hooks.rewrite (at most one writer call per retry); anything the desk cannot do is returned as
 * unsupported with why.
 */
declare function applyWritingDirectives(input: WritingPreflightInput, directives: readonly PreflightDirective[], failures: readonly PreflightFailure[], hooks?: WritingHooks, attempt?: number): Promise<{
    input: WritingPreflightInput;
    unsupported: PreflightUnsupported[];
}>;
/**
 * The inputs that mattered for a writing check, as counts and yes/no flags (never the copy, the
 * subject or an address): the stage, body and subject size, links, merge tags (and how many have no
 * fallback), a footer and unsubscribe link on the message, a first-name tag, the recipient rule
 * flags and how many banned terms the brand set.
 */
declare function writingCauseInputs(input: WritingPreflightInput, _checkId?: string): Record<string, string | number | boolean | null>;

/**
 * PLAT-814: the text rules for one-to-one outreach email (outbound). Pure functions, no imports, so
 * the checks (writing.ts outreachCopyChecks), the code repairs and the desks read the same rules.
 *
 * Every rule here is a defect that reached real prospects (12/3 fleet audit):
 * - a bare fallback opener ("there, I am assuming…") and a subject starting with it ("there - Quick question")
 * - a fallback that only makes sense as a value ("Text me at our shop line"), "your's", empty brackets
 * - a claim that we tracked the reader ("Saw you checked my last note")
 * - a doubled word or organization label ("Navy Elementary PTO PTO")
 * - a first touch with no sign-off name above the footer
 */
type OutreachHit = {
    term: string;
    excerpt: string;
};
/** The template as a contact with no fields would read it: every tag becomes its fallback. */
declare function renderOutreachFallbacks(text: string): string;
/** The body above the compliance footer (the last line that is only "--"), and the footer. */
declare function splitOutreachFooter(body: string): {
    core: string;
    footer: string;
};
/** A person's name to sign with (never empty, a placeholder, an address or the company itself). */
declare function outreachSignerName(fromName: string | null | undefined, senderCompany?: string | null): string;
/**
 * True when the body is signed by a person above the footer: one of its last lines is the sender's
 * name (or a {{sender_name}} tag in a template), or a short name on the line after a closing
 * ("Best,", "Peace,").
 */
declare function hasOutreachSignOff(body: string, opts?: {
    senderName?: string | null;
}): boolean;
/** Code repair: add "Best," and the name above the footer. Null when there is nothing to sign with. */
declare function addOutreachSignOff(body: string, opts?: {
    senderName?: string | null;
    template?: boolean;
}): string | null;
/**
 * The mailbox signature under a body, without saying the name twice: when the body already ends on
 * the signature's first line (the sender's name), that line of the signature is left out.
 */
declare function appendOutreachSignature(body: string, signature: string | null | undefined): string;
/**
 * What is wrong with the opener as the reader sees it (tags already filled, or filled with their
 * fallbacks). Empty when it reads like a person wrote it.
 */
declare function findPlaceholderOpener(subject: string, body: string, opts?: {
    requireFirstName?: boolean;
}): string[];
/** Code repair for the opener, on a template or a filled message. */
declare function repairPlaceholderOpener(subject: string, body: string, opts?: {
    requireFirstName?: boolean;
}): {
    subject: string;
    body: string;
};
/** Fallback phrases that only make sense as a value. Each one was sent to a real prospect, or is a stock placeholder. */
declare const OUTREACH_PLACEHOLDER_PHRASES: readonly string[];
/**
 * Placeholders a reader would see: a fallback that is not a value ("at our shop line"), "your's",
 * empty or bracketed blanks, a literal undefined or null; and in a template, a phone tag whose
 * fallback is not a number.
 */
declare function findPlaceholderValues(text: string): OutreachHit[];
/**
 * Code repair for the placeholders code can fix without guessing a value: "your's", a possessive
 * on a bare "your" fallback ("{{company|your}}'s" reads "your's"; it becomes "your team's"), a
 * bracketed name in the greeting (the first-name tag), and empty brackets.
 */
declare function repairPlaceholderValues(text: string): string;
/** The longest subject a template may have, read with every tag on its fallback. */
declare const OUTREACH_SUBJECT_MAX = 78;
/** Code repair: drop trailing clauses (after " / ", " - ", ": ", ", " or " | ") until the subject fits. Null when no cut makes it fit. */
declare function shortenOutreachSubject(subject: string, max?: number): string | null;
/** A sentence that tells the reader we watched them open, read or click. */
declare function findTrackingClaims(text: string): OutreachHit[];
/**
 * A word said twice in a row ("PTO PTO", "the the"), two organization labels in a row ("PTA PTO"),
 * and in a template an organization label right after the company tag (the name may already end in it).
 */
declare function findDoubledWords(text: string): OutreachHit[];
/** Code repair: keep the first of a doubled pair; drop a label that follows the company tag. */
declare function repairDoubledWords(text: string): string;

/**
 * PLAT-618 P3b: writer retries for template copy (outbound campaign steps, newsletter drip steps)
 * as queued per-item jobs.
 *
 * The send gates stay code-only and fast: a writer (outbound Fill, the drip writer) is never called
 * inside a send request. At the approve point (Approve copy, Save as active) a step whose code
 * retries could not fix it is queued here; a background run (after() or the desk's cron) walks the
 * ladder one retry per step under a lease, saving after each step, so the rewrite and regenerate
 * rungs call the writer. A green result is written back to the desk only when the desk copy is
 * still the copy that was queued (a person's edit always wins). What happens next is the desk's:
 * outbound and newsletter approve written-back green copy on their own (Rob's rule, 12/1: green
 * proceeds with no human review). A red result files one board card with the three parts.
 *
 * Storage: one row per item in `staff_preflight_jobs` (WRITING_JOBS_SQL). The table is a migration
 * a person applies; until it exists `writingJobsReady` is false and desks keep the code-only
 * behavior (the writer rungs are recorded as a missing generator option).
 *
 * Idempotent: queueing an item that is already running, or whose exact copy already ended in
 * review or passed, does nothing.
 */

/** The one table (a migration file per brand; never run from an agent session). */
declare const WRITING_JOBS_TABLE = "staff_preflight_jobs";
declare const WRITING_JOBS_SQL = "create table if not exists staff_preflight_jobs (\n  id text primary key,\n  desk text not null,\n  title text not null default '',\n  origin text not null default '',\n  draft jsonb not null,\n  job jsonb,\n  record jsonb,\n  created_at timestamptz not null default now(),\n  updated_at timestamptz not null default now()\n);\ncreate index if not exists staff_preflight_jobs_waiting on staff_preflight_jobs (desk, updated_at) where job is not null;";
/** Any pg-like client (pg Pool, a Neon wrapper): query(text, params) -> { rows }. */
type WritingJobsDb = {
    query: (text: string, params?: unknown[]) => Promise<{
        rows: Array<Record<string, unknown>>;
    }>;
};
/** True when the jobs table exists (catalog read, cached 5 minutes per client). Never runs DDL. */
declare function writingJobsReady(db: WritingJobsDb): Promise<boolean>;
/** One item the desk wants rewritten: its copy as it stands now. */
type WritingJobItem = {
    /** Stable item id, desk scoped (e.g. outbound:<workspace>:<campaign>:<step>:<variant>). */
    id: string;
    desk: string;
    title: string;
    draft: WritingDraft;
};
/** The copy fingerprint a write-back compares against (a person's edit since queueing wins). */
declare function writingOrigin(draft: Pick<WritingDraft, 'subject' | 'body' | 'html'>): string;
type WritingQueueResult = {
    id: string;
    queued: boolean;
    why: 'queued' | 'running' | 'same-copy-reviewed' | 'same-copy-passed' | 'not-ready';
};
/**
 * Queue a writer run for one item (no work happens here). Idempotent: a running job keeps going,
 * and the exact copy that already ended in review or passed is not queued again.
 */
declare function queueWritingJob(db: WritingJobsDb, item: WritingJobItem, opts?: {
    reason?: string;
    now?: Date;
}): Promise<WritingQueueResult>;
/** Item ids of a desk whose job is waiting (queued, or a lease that expired), oldest first. */
declare function waitingWritingJobs(db: WritingJobsDb, desk: string, opts?: {
    now?: Date;
    limit?: number;
}): Promise<string[]>;
/** The stored result for an item (the desk shows it): passed copy, or the review. */
declare function readWritingJob(db: WritingJobsDb, id: string): Promise<{
    draft: WritingDraft;
    job: PreflightJob | null;
    record: PreflightRecord | null;
    origin: string;
} | null>;
type WritingJobRunOptions = {
    registry: PreflightRegistry<WritingPreflightInput>;
    target: PreflightTarget;
    /** The desk's writer (outbound Fill, the drip writer). Required: this is why the job exists. */
    rewrite: NonNullable<WritingHooks['rewrite']>;
    brand?: WritingBrandRules;
    /** Probe links again after a rewrite (404/410 only fail). */
    fetch?: typeof fetch;
    /** The card sink, per item (so each card links to its own campaign). */
    notify?: PreflightItemNotify | ((id: string) => PreflightItemNotify | undefined);
    /**
     * Write green copy back to the desk. `origin` is the fingerprint of the copy that was queued:
     * write only when the desk copy still matches it (writingOrigin), and return whether it wrote.
     */
    writeBack?: (id: string, draft: WritingDraft, origin: string) => Promise<boolean>;
    budgetMs?: number;
    leaseMs?: number;
    now?: () => Date;
    /**
     * PLAT-876: who wrote the copy (the desk's generator: generateOutboundFill, generateDripCopy) and
     * the desk/brand/workspace, for the record's causes. The inputs are writingCauseInputs (counts and
     * flags) and the item is the job id. The stored record's causes are kept and appended to.
     */
    cause?: {
        desk?: string;
        brand?: string;
        workspace?: string | ((id: string) => string);
        generator?: PreflightGenerator | null;
    };
};
/**
 * Advance queued writer jobs, one item after another, within one time budget (default 200 s).
 * Each step saves on the item's row; a green item is written back through `writeBack`.
 * Never throws (a failing item is logged and the rest go on).
 */
declare function runWritingJobs(db: WritingJobsDb, ids: readonly string[], opts: WritingJobRunOptions): Promise<PreflightJobResult[]>;
/** A desk's sweep: every waiting job of `desk`, oldest first, within the budget. */
declare function sweepWritingJobs(db: WritingJobsDb, desk: string, opts: WritingJobRunOptions): Promise<{
    waiting: number;
    results: PreflightJobResult[];
}>;
/** The plain problem lines a rewrite prompt carries (the writer is told exactly what failed). */
declare function writingRewriteLines(req: {
    mode: 'rewrite' | 'regenerate';
    problems: string[];
    targets: string[];
}): string[];
/**
 * An in-memory stand-in for the jobs table (desk tests, local runs). It understands exactly the
 * statements this module sends.
 */
declare function memoryWritingJobsDb(opts?: {
    ready?: boolean;
}): WritingJobsDb & {
    rows: Map<string, Record<string, unknown>>;
};

/**
 * PLAT-862 (Rob 12/3, a requirement): the preflight checklist every producing desk shows on every
 * item, like the blog editor's "Before this can publish" card. Framework-neutral: this file turns a
 * check registry (the SAME registry the generators self-check against and preflight runs) plus the
 * item's stored record and/or a live run into rows; ./ui renders them.
 *
 * No rule text lives here: every row's words come from the registered check (title, howToPass,
 * manualFix, ladder labels) and every state from a real run (live or the stored record).
 */

/** The groups a checklist is laid out in, in this order. */
declare const PREFLIGHT_GROUPS: readonly ["Copy", "Media", "Channel rules", "Schedule", "Brand voice", "Compliance"];
type PreflightGroup = (typeof PREFLIGHT_GROUPS)[number];
/** The group a check is shown under: its own `group`, a known id, or its id prefix. Null = unknown. */
declare function preflightGroupOf(check: {
    id: string;
    group?: PreflightGroup;
}): PreflightGroup | null;
/** One registered check, as plain data a desk can render (no run function). */
type PreflightCatalogEntry = {
    id: string;
    version: number;
    title: string;
    group: PreflightGroup;
    howToPass: string;
    manualFix: string;
    kinds: readonly PreflightKind[];
    channels?: readonly string[];
    /** PLAT-946: the source types it applies to (omit = every source). */
    sources?: readonly string[];
    /** The three automatic retries, in order (what each one changes). */
    ladder: readonly string[];
};
/** The registry as plain data. Checks with no known group show under Channel rules. */
declare function preflightCatalog<I>(registry: PreflightRegistry<I> | readonly PreflightCheck<I>[]): PreflightCatalogEntry[];
/** Does this entry apply to the item (same rule as registry.forTarget)? */
declare function catalogEntryApplies(entry: Pick<PreflightCatalogEntry, 'kinds' | 'channels'>, kind: PreflightKind, channel?: string): boolean;
/**
 * pass / fail, pending = applies but not measured yet (no record, changed since, or a fact that is
 * only measured later), not_applicable = skipped because it does not apply to this item.
 */
type PreflightRowState = 'pass' | 'fail' | 'pending' | 'not_applicable';
type PreflightRetryLine = {
    n: number;
    /** What the retry changed (the ladder step label). */
    changed: string;
    /** fixed = the check passed after this retry; failed = it still failed; skipped = no generator option. */
    outcome: 'fixed' | 'failed' | 'skipped';
    reason?: string;
};
type PreflightChecklistRow = {
    id: string;
    version: number;
    title: string;
    group: PreflightGroup;
    state: PreflightRowState;
    /** Where the state came from: this browser's live run, the stored preflight, or neither. */
    source: 'live' | 'record' | 'stale-record' | 'none';
    measured: string | number | boolean | null;
    limit: string | number | null;
    /** Plain words, measured against the limit (fail), or why it is not checked yet. */
    reason: string;
    howToPass: string;
    manualFix: string;
    retries: PreflightRetryLine[];
};
type PreflightChecklistSummary = {
    total: number;
    passed: number;
    failed: number;
    pending: number;
    notApplicable: number;
    /** "14/15 passed · 1 needs fix" */
    line: string;
};
type BuildPreflightChecklistInput = {
    catalog: readonly PreflightCatalogEntry[];
    kind: PreflightKind;
    channel?: string;
    /** The item's stored record (e.g. ai_meta.preflight). */
    record?: PreflightRecord | null;
    /** The record was made for different content (fingerprint mismatch). Its results show as last check. */
    recordStale?: boolean;
    /** Results of a live run in this view, by check id (evaluatePreflightChecks). */
    live?: Readonly<Record<string, PreflightCheckResult>> | null;
    /** Include rows for checks that do not apply (state not_applicable). Default false. */
    includeNotApplicable?: boolean;
    /** Rows for checks in the record that the catalog does not list (a brand's own checks). Default true. */
    includeRecordOnly?: boolean;
};
/** The retry history for one check from a stored record: each retry, what it changed, and how it ended. */
declare function preflightRetryHistory(record: PreflightRecord | null | undefined, checkId: string): PreflightRetryLine[];
/**
 * The checklist rows for one item. State precedence: a fresh stored record (the server ran the real
 * checks with the brand's rules and measured facts), then a live run here, then a stale record's
 * fail (shown as the last check), else not checked yet.
 */
declare function buildPreflightChecklist(input: BuildPreflightChecklistInput): PreflightChecklistRow[];
/** Counts plus the collapsed line, e.g. "14/15 passed · 1 needs fix". */
declare function preflightChecklistSummary(rows: readonly PreflightChecklistRow[]): PreflightChecklistSummary;
/** Rows in group order (Copy, Media, Channel rules, Schedule, Brand voice, Compliance), fails first in each. */
declare function groupPreflightRows(rows: readonly PreflightChecklistRow[]): Array<{
    group: PreflightGroup;
    rows: PreflightChecklistRow[];
}>;
/**
 * Run every check that applies, once, keeping each check's full result (pass, fail, or skipped
 * because a fact was not measured). The desk's live view; runPreflight keeps only failures.
 */
declare function evaluatePreflightChecks<I>(registry: PreflightRegistry<I>, input: I, target: {
    kind: PreflightKind;
    channel?: string;
}): Promise<Record<string, PreflightCheckResult>>;
/** One requirement line for the "what this will need" view (before generating). */
type PreflightRequirement = {
    group: PreflightGroup;
    text: string;
};
/** Measured vs limit in plain words: "84 / 70", "1080x1350 (needs 1080x1080)". */
declare function measuredVsLimit(row: Pick<PreflightChecklistRow, 'measured' | 'limit'>): string;
/**
 * The done-rule (PLAT-862): a check is not done until a desk can show it. Every registered check needs
 * a short plain-words title, a plain-words how-to-pass and a manual fix, and a group. Returns the
 * problems (empty = every check is ready to show).
 */
declare function checklistReadinessProblems<I>(checks: readonly PreflightCheck<I>[]): string[];
/**
 * "What this will need" from the registry itself: every check that will run on this kind and
 * channel, as its plain how-to-pass line, in group order. Desks add their spec lines on top.
 */
declare function catalogRequirements(catalog: readonly PreflightCatalogEntry[], kind: PreflightKind, channel?: string): PreflightRequirement[];

/**
 * PLAT-862 "Fix the gaps for me" (the blog's Fix gaps) for any desk: only the FAILING checks, each
 * walked down its own registered ladder (step 1, then 2, then 3; a step the desk cannot run is
 * skipped), re-checked after every round. The desk's `apply` is the same applier its preflight
 * retries use (applyWritingDirectives, applySocialDirectives...). Never saves: the caller shows the
 * result for the user to approve.
 */

type PreflightFixGapsOutcome<I> = {
    input: I;
    applied: string[];
    fixed: string[];
    remaining: Array<{
        id: string;
        title: string;
        reason: string;
        howToPass: string;
    }>;
    /**
     * PLAT-876: one entry per check per round: the step tried and whether the check passed after it.
     * A caller that stores the item appends them to its record (appendPreflightCauseAttempts).
     */
    causeAttempts: PreflightCauseAttemptInput[];
};
declare function preflightFixGaps<I>(opts: {
    registry: PreflightRegistry<I>;
    input: I;
    target: (input: I) => {
        kind: PreflightKind;
        channel?: string;
    };
    /** Apply one round's directives (the desk's retry applier). */
    apply: (input: I, directives: PreflightDirective[], failures: PreflightFailure[], round: number) => Promise<{
        input: I;
        unsupported?: PreflightUnsupported[];
        applied?: string[];
    }>;
    /** Can the desk run this directive here? Default: yes. */
    supported?: (d: PreflightDirective) => boolean;
    /** Only these check ids (the red rows). Empty or omitted: every failing check. */
    only?: readonly string[];
    /** Checks never attempted here (e.g. a recipient check on a template). */
    skip?: readonly string[];
    rounds?: number;
}): Promise<PreflightFixGapsOutcome<I>>;
/** Can a writing desk run this directive with these hooks? (Code repairs always; the rest need a hook.) */
declare function writingDirectiveSupported(d: PreflightDirective, hooks?: WritingHooks): boolean;
/**
 * Fix the gaps on writing (outbound steps and Focus touches, newsletter issues, page copy): code
 * repairs everywhere (dashes, first person, merge-tag fallbacks, sentence drops, alt text, gone
 * links, sender fallback), the desk's writer and footer/header builders when it passes them.
 * Recipient checks are never attempted on copy. Never saves.
 */
declare function writingFixGaps(opts: {
    registry: PreflightRegistry<WritingPreflightInput>;
    input: WritingPreflightInput;
    target: {
        kind: PreflightKind;
        channel?: string;
    };
    hooks?: WritingHooks;
    only?: readonly string[];
}): Promise<PreflightFixGapsOutcome<WritingPreflightInput> & {
    changes: Partial<Pick<WritingPreflightInput['draft'], 'subject' | 'body' | 'fromName' | 'html'>>;
}>;

/**
 * PLAT-866: the AuraFlux customer-production video output checks, in the shared registry, so brand
 * Shorts (Business Rocket, Pavilion, RCG) and AF customer production pass the same standard.
 *
 * Pure functions over measured facts (ffprobe size, the processing manifest summary, the recorded
 * caption placement, crop source and slot sizes, measured stream durations). No ffmpeg here.
 * AF is the source of truth: every threshold below is copied exactly from auraflux at
 * AF_VIDEO_OUTPUT_SOURCE.commit (file:line beside each). Never loosen one here; change it in AF first,
 * then refresh the frozen fixtures and AF_OUTPUT_CHECK_IDS (see video-output.test.ts).
 *
 * The results keep AF's shape and wording ({ id, ok, severity, message, details }) so AF can consume
 * these functions from the vendored package with identical pass/fail.
 */
declare const AF_VIDEO_OUTPUT_SOURCE: {
    readonly repo: "hskrg/auraflux";
    readonly commit: "00538b30bd4befaf6b408424b4ebc2877cb14b2e";
};
/** lib/preflight_checks/peaks_output_checks.js:17 */
declare const AF_EXPECTED_VERTICAL: {
    readonly width: 1080;
    readonly height: 1920;
};
/** lib/preflight_checks/peaks_output_checks.js:19: bottom share of a 9:16 frame covered by platform UI. */
declare const AF_PLATFORM_UI_BOTTOM_SHARE = 0.25;
/** lib/preflight_checks/peaks_output_checks.js:21: brand lower-third bar (96 px + 10 px margin) over 1920, i.e. (96 + 10) / 1920 (a literal so bundles tree-shake it; the golden test asserts it equals AF's). */
declare const AF_NAME_BAR_BOTTOM_SHARE = 0.05520833333333333;
/** lib/preflight_checks/peaks_output_checks.js:22 */
declare const AF_NAME_BAR_MAX_SHARE = 0.07;
/** lib/content_library/vertical_crop.js:787 (cappedPanelSize compares with a 0.001 slack, :944). */
declare const AF_MAX_UPSCALE_RATIO = 1.75;
declare const AF_UPSCALE_SLACK = 0.001;
/** lib/assembly_postprocess.js:79 (_avSyncOk default tolerance, seconds). */
declare const AF_AV_SYNC_TOLERANCE_SEC = 0.25;
/** lib/peaks_output_spec.js:26: social loudness target (-14 LUFS integrated, -1 dBTP, LRA 11). Applied by AF, not measured. */
declare const AF_LOUDNORM: {
    readonly I: -14;
    readonly TP: -1;
    readonly LRA: 11;
};
/** lib/content_library/peak_overlays.js:15: AF end card length (seconds). Rendered by AF, not checked by AF. */
declare const AF_END_CARD_SEC = 1.5;
/** The check ids in AF's peaks_output_checks.js CHECKS (drift-checked against the frozen AF copy). */
declare const AF_OUTPUT_CHECK_IDS: readonly ["af.output.resolution", "af.output.features", "af.output.captions_safe"];
/** AF pipeline rules (not in CHECKS) ported as checks over the same thresholds. */
declare const AF_PIPELINE_CHECK_IDS: readonly ["af.output.crop_upscale", "af.output.av_sync"];
type AfOutputSeverity = 'blocker' | 'major' | 'minor';
type AfOutputResult = {
    id: string;
    ok: boolean;
    severity: AfOutputSeverity;
    message: string;
    details: Record<string, unknown>;
};
type AfOutputSize = {
    width: number;
    height: number;
};
/** af.output.resolution: a vertical output must be exactly 1080x1920 (peaks_output_checks.js:32-41). */
declare function checkOutputResolution(size: AfOutputSize | null | undefined, { vertical }?: {
    vertical?: boolean | null;
}): AfOutputResult;
type AfFeatureSummary = {
    featuresOrdered?: string[];
    featuresApplied?: string[];
    featuresNotApplied?: string[];
    manifestPresent?: boolean;
};
/** af.output.features: every ordered feature was applied (peaks_output_checks.js:47-57). */
declare function checkFeaturesDelivered(summary: AfFeatureSummary | null | undefined): AfOutputResult;
type AfCaptionPlacement = {
    vertical: boolean;
    bottomShare: number;
};
type AfCaptionFacts = {
    captionsOrdered?: boolean;
    captionsApplied?: boolean;
    placement?: AfCaptionPlacement | null;
    nameBarShare?: number;
};
/** af.output.captions_safe: captions present and above the platform-UI zone and the name bar (peaks_output_checks.js:66-77). */
declare function checkCaptionsSafeZone({ captionsOrdered, captionsApplied, placement, nameBarShare }?: AfCaptionFacts): AfOutputResult;
/** One cropped panel: the source crop rect size and the output slot it fills. */
type AfCropPanel = {
    srcW: number;
    srcH: number;
    slotW: number;
    slotH: number;
    label?: string;
};
/**
 * af.output.crop_upscale: no crop is scaled past 1.75x to fill its slot. Same test as AF
 * cappedPanelSize (vertical_crop.js:940-954): fill = max(slotW/srcW, slotH/srcH), sides floored at 2,
 * over when fill > 1.75 + 0.001 (where AF pads the panel instead of stretching). No panels = pass.
 */
declare function checkCropUpscale(panels: readonly AfCropPanel[] | null | undefined): AfOutputResult;
/** Measured stream durations (seconds); null when ffprobe could not read one. */
type AfStreamDurations = {
    v: number | null;
    a: number | null;
};
/**
 * af.output.av_sync: audio and video streams end within 0.25 s of each other (assembly_postprocess.js:79-83).
 * As in AF, a duration that could not be measured never blocks.
 */
declare function checkAvSync(d: AfStreamDurations | null | undefined, toleranceSec?: number): AfOutputResult;
/** Every ported check by id (AF CHECKS first, then the pipeline rules). */
declare const AF_VIDEO_OUTPUT_CHECKS: {
    readonly 'af.output.resolution': typeof checkOutputResolution;
    readonly 'af.output.features': typeof checkFeaturesDelivered;
    readonly 'af.output.captions_safe': typeof checkCaptionsSafeZone;
    readonly 'af.output.crop_upscale': typeof checkCropUpscale;
    readonly 'af.output.av_sync': typeof checkAvSync;
};

/**
 * PLAT-936 (Rob 12/7): another brand's names or distinctive topic lines in this brand's copy or kit.
 *
 * Brand-neutral: nothing here knows a brand. The caller builds the "other brands" set from its
 * registry (each brand's names / aliases and its own topic lines: kit pillars and series, viewer
 * lines, product catalog lines) and passes this brand's own names and lines, which never count.
 * Used by the social preflight (text.other-brand-line) and the brand-kit Approve preflight
 * (brand-kit.other-brand-topics), so a post or a kit carrying another brand's topics fails.
 *
 * Matching (deterministic, no model):
 * - a name: whole word, any case;
 * - a line of 1 content word: only a whole text unit equal to it (a kit pillar "Memberships");
 * - a line of 2 to 4 content words ("Programs and events"): those words in a row in one unit;
 * - a longer line: OTHER_BRAND_RUN_MIN content words in a row (or the whole line when shorter).
 */
type OtherBrandProfile = {
    brand: string;
    names: readonly string[];
    lines: readonly string[];
};
type OtherBrandHit = {
    brand: string;
    kind: 'name' | 'line';
    term: string;
    excerpt: string;
};
/** Content words in a row a long line must share with one unit before it counts as copied. */
declare const OTHER_BRAND_RUN_MIN = 6;
/** Lower-case content-word stems (the same light suffix strip the social copy checks use). */
declare function otherBrandStems(text: string): string[];
/** Text units: lines, then sentences. */
declare function otherBrandUnits(text: string): string[];
/** True when `unit` carries `line` by the rules above. */
declare function unitCarriesLine(unit: string, line: string): boolean;
/**
 * Every other-brand name or line in `text` (one hit per brand + term). This brand's own names and
 * lines never count: a line that is also one of `own.lines` (same content words) is skipped, and
 * so is a name in `own.names`.
 */
declare function findOtherBrandLines(text: string | readonly string[], others: readonly OtherBrandProfile[], own?: {
    names?: readonly string[];
    lines?: readonly string[];
}): OtherBrandHit[];

/**
 * PLAT-1072: the generic Gemini final-QA caller, extracted from @hskrg/social final-qa.ts (PLAT-924
 * to PLAT-969) so every desk (Social, SEO) asks the model the same way. Dependency-free (global fetch).
 *
 * What it keeps, exactly as Social had it:
 *   - tries: a qa.model error (empty or unreadable answer, HTTP 429 / 408 / 5xx, timeout, network)
 *     is asked again in the same run, up to MODEL_QA_DEFAULT_TRIES calls; `modelTries` lowers it
 *     (the check-only rerun passes 1: a 429 is ONE call). A non-retryable HTTP answer ends the run.
 *   - timeout: every call races MODEL_QA_TIMEOUT_MS (or the caller's).
 *   - fail-closed parse: the desk's parser returns null for anything that is not the full answer;
 *     null is an unreadable answer (qa.model error), never a pass.
 *   - version binding and cacheSalt: definitive results (passed / failed) are cached per version key
 *     plus the caller's salt; an error is never cached.
 *   - qa.model is never a pass: coerceModelQaResult reads only a well-formed result as one.
 *   - the false-positive card: a Gemini fail on an item that was 100% green on preflight files one
 *     card per QA code (qa.model is not a fail and never files one).
 *
 * The API key travels in the x-goog-api-key header, never in the URL.
 */
/** Model calls per QA run (PLAT-969 #7). */
declare const MODEL_QA_DEFAULT_TRIES = 3;
declare const MODEL_QA_TIMEOUT_MS = 45000;
/** Room for the whole JSON answer, and no thinking tokens eating it (PLAT-969 #7). */
declare const MODEL_QA_MAX_OUTPUT_TOKENS = 4096;
declare const GEMINI_QA_DEFAULT_MODEL = "gemini-2.5-flash";
type ModelQaStatus = 'passed' | 'failed' | 'error';
type ModelQaFailure<C extends string = string> = {
    check: C;
    reason: string;
};
type ModelQaResult<C extends string = string> = {
    /** passed: every check passed. failed: the model looked and found a problem. error: the look could not happen. */
    status: ModelQaStatus;
    failures: Array<ModelQaFailure<C>>;
    model: string;
    at: string;
};
type ModelQaFetch = (url: string, init?: Record<string, unknown>) => Promise<{
    ok: boolean;
    status?: number;
    headers: {
        get(name: string): string | null;
    };
    arrayBuffer(): Promise<ArrayBuffer>;
    json(): Promise<unknown>;
}>;
/** One model call: the answer text, or a qa.model error (retry: asking again may help). */
type ModelQaAnswer = {
    text: string | null;
} | {
    error: string;
    retry: boolean;
};
declare function modelQaResult<C extends string>(status: ModelQaStatus, failures: Array<ModelQaFailure<C>>, model: string, now?: () => Date): ModelQaResult<C>;
declare function withModelQaTimeout<T>(p: Promise<T>, ms: number): Promise<T>;
/** The model's API key: deps.apiKey when given (even empty), else GEMINI_API_KEY. No default key. */
declare function geminiQaApiKey(apiKey?: string): string;
/** A caller's own `ask` hook (tests or another model) as one model call, with the timeout. */
declare function askHookCaller<M>(ask: (input: {
    prompt: string;
    media: M[];
}) => Promise<string | null>, input: {
    prompt: string;
    media: M[];
}, timeoutMs: number, errorPrefix?: string): () => Promise<ModelQaAnswer>;
/** Gemini generateContent as one model call. `parts` are the inline media parts plus the prompt text part. */
declare function geminiGenerateCaller(o: {
    fetchImpl?: ModelQaFetch;
    apiKey: string;
    model: string;
    parts: Array<Record<string, unknown>>;
    timeoutMs: number;
    maxOutputTokens?: number;
    errorPrefix?: string;
}): () => Promise<ModelQaAnswer>;
/** The number of model calls for one run: modelTries clamped to 1..maxTries (default MODEL_QA_DEFAULT_TRIES). */
declare function modelQaTries(modelTries?: number, maxTries?: number): number;
/**
 * Ask until a readable answer, at most `tries` calls. `parse` is the desk's strict parser: null for
 * anything that is not the full answer (asked again). An empty answer is asked again. A
 * non-retryable error ends the run. Returns the parsed value or the qa.model reason (never a pass).
 */
declare function runModelQaTries<T>(askModel: () => Promise<ModelQaAnswer>, parse: (text: string) => T | null, o: {
    tries: number;
    unreadable?: string;
}): Promise<{
    ok: true;
    value: T;
} | {
    ok: false;
    reason: string;
}>;
/** The JSON object in a model answer (code fences and chatter around it are ignored), or null. */
declare function modelQaJson(text: unknown): Record<string, unknown> | null;
/**
 * Strict boolean answer: every key in `keys` must be a boolean or the whole answer is unreadable
 * (null). A false key is a failure with the model's reason (`reasons[key]`).
 */
declare function parseModelQaBooleans<C extends string>(j: Record<string, unknown> | null, keys: Readonly<Record<string, C>>): Array<ModelQaFailure<C>> | null;
/**
 * Fail closed on a QA answer: only a well-formed passed / failed / error result is read as one.
 * null, undefined, a non-object or an unknown status is a qa.model error (never a pass), and a
 * 'passed' that lists failures is not a pass either.
 */
declare function coerceModelQaResult(r: unknown): ModelQaResult;
/**
 * Definitive results (passed / failed) per version key; errors are never cached (PLAT-927 QA D4).
 * The key is the version hash plus the desk's scope (brand, prompt version) plus the caller's
 * cacheSalt: a rerun after a fix shipped passes a fresh salt, so the old verdict is not reused.
 */
declare function modelQaCacheKey(versionHash: string | undefined, scope: string, cacheSalt?: string): string;
type ModelQaCache<R extends {
    status: ModelQaStatus | string;
}> = {
    get(key: string): R | undefined;
    /** Stores a definitive result (never an error) under a non-empty key. */
    remember(key: string, r: R): R;
    clear(): void;
};
declare function createModelQaCache<R extends {
    status: ModelQaStatus | string;
}>(max?: number): ModelQaCache<R>;
/** The look's own failures (the model, its quote): never a preflight false positive. */
declare const MODEL_QA_NOT_A_FALSE_POSITIVE: ReadonlySet<string>;
/**
 * Rob 12/7 (PLAT-876 S4): a Gemini fail is a preflight FALSE POSITIVE (Gemini only sees items that
 * are 100% green on preflight). The QA codes of a fail that still need a card line ([] for a pass or
 * an error), deduped per item AND version through `filed` (QA code -> version hash already filed).
 */
declare function modelQaFalsePositiveCodes(r: Pick<ModelQaResult, 'status' | 'failures'>, filed: Record<string, unknown> | null | undefined, versionHash?: string): string[];
/** The false-positive card body for one QA code: what Gemini said, the item and version, and the preflight checks that passed it. */
declare function modelQaFalsePositiveBody(input: {
    desk: string;
    /** e.g. 'post' (Social), 'change' (SEO). */
    itemNoun: string;
    qaCode: string;
    reason: string;
    itemId: string;
    title: string;
    brandLabel: string;
    versionHash: string;
    preflightPassed: readonly string[];
}): string;

/**
 * PLAT-931: image.brand-palette, the rendered image's dominant / accent colors against the brand
 * kit palette (the Dec 5 Pavilion card came out in another brand's blue).
 * PLAT-929: image.screenshot-readable, an app screenshot's text is readable at feed size (the BR
 * Dec 5 FB/IG screenshot was unreadable and still passed).
 *
 * Pure color and geometry math on decoded pixels (RGBA). The pixels come from `sharp`, which the
 * package already lists as an optional peer (no new dependency); without it the facts are not
 * measured and the checks skip (the Gemini final QA still judges colors and readability, fail closed).
 */

/** CIE76 distance above which a color is "not this palette color". ~25 is a clearly different hue family. */
declare const PALETTE_MAX_DELTA_E = 25;
/** A chromatic color must cover this share of the chromatic pixels to count as a dominant / accent color. */
declare const PALETTE_MIN_SHARE = 0.12;
/** More than this share of the chromatic pixels off-palette fails the check. */
declare const PALETTE_MAX_OFF_SHARE = 0.5;
/**
 * PLAT-929 threshold: the smallest text line height, in CSS px at feed display width, that reads on
 * a phone. Feed images show about 375 CSS px wide (iPhone / most Android in the main feed). Apple's
 * smallest system text (Caption 2) is 11 pt on a ~13 px line; we allow down to 9 px (about 70 % of
 * it) because captured UI text is high contrast, and anything under that is a blur at arm's length.
 * A 1440-wide desktop screenshot with 14 px body text shows at 14 x 375 / 1440 = 3.6 px: fails.
 */
declare const FEED_DISPLAY_WIDTH_PX = 375;
declare const SCREENSHOT_MIN_FEED_TEXT_PX = 9;
type ImagePixels = {
    width: number;
    height: number;
    data: Uint8Array | Uint8ClampedArray;
};
type ColorShare = {
    hex: string;
    share: number;
    chroma: boolean;
};
type ImageColorStats = {
    colors: ColorShare[];
    chromaticShare: number;
};
declare function rgbToHex(r: number, g: number, b: number): string;
declare function hexToRgb(hex: string): [number, number, number] | null;
declare function deltaE(a: string, b: string): number;
/** Dominant colors by a 4-bit-per-channel histogram (bucket centers). Pure. */
declare function imageColorStats(px: ImagePixels, top?: number): ImageColorStats;
/**
 * '' when the image's chromatic colors are the brand's, else why not. Neutrals (white, black, gray)
 * never count. Only chromatic colors covering PALETTE_MIN_SHARE of the chromatic area are judged.
 */
declare function paletteProblem(stats: ImageColorStats, palette: readonly string[]): string;
/**
 * Median text line height in source pixels, from rows with many sharp horizontal light/dark
 * transitions (text bands). null when no text band is found. Pure.
 */
declare function estimateTextLineHeightPx(px: ImagePixels): number | null;
/** Text line height in CSS px when the image shows FEED_DISPLAY_WIDTH_PX wide. */
declare function feedTextHeightPx(lineHeightSourcePx: number, imageWidthPx: number): number;
type SocialImageColorFact = ImageColorStats | null;
type SocialScreenshotTextFact = {
    imageWidth: number;
    lineHeightPx: number;
} | null;
type SocialCheck$1 = PreflightCheck<SocialPreflightInput>;
declare const brandPaletteCheck: SocialCheck$1;
declare const screenshotReadableCheck: SocialCheck$1;
declare const VISUAL_PREFLIGHT_CHECKS: readonly SocialCheck$1[];
/** Is this image an app screenshot (as the desk recorded it)? */
declare function isScreenshotImage(meta: Record<string, unknown> | null | undefined): boolean;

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
 * PLAT-876 (PR-E QA): the ai_meta stamps that are bound to one video FILE by its URL. When a desk moves
 * the file (Approve: staff-video/unapproved/ to approved/), every one of them moves with it, or the
 * stored shake measure is ignored (videoShakeFor needs the exact URL) and measured again.
 * Each entry is a path into ai_meta whose value is the bound URL.
 */
declare const VIDEO_FILE_BOUND_STAMPS: ReadonlyArray<readonly string[]>;
/** ai_meta with every file-bound stamp on `fromUrls` moved to `toUrl` (others unchanged). */
declare function rebindVideoFileStamps(aiMeta: Record<string, unknown> | null | undefined, fromUrls: readonly string[], toUrl: string): Record<string, unknown>;
/**
 * The same move as a Postgres expression over `meta` (a jsonb expression): each bound stamp whose URL is
 * the row's old video URL (`oldUrlSql`) or `fromParam` becomes `toParam`.
 */
declare function rebindVideoFileStampsSql(meta: string, oldUrlSql: string, fromParam: string, toParam: string): string;

/**
 * PLAT-771 (AuraFlux 12/2 live finding): copy and image checks that every social desk runs.
 *
 * The AF Instagram post of 12/2 14:32Z went out with an outdated "Create a video" wizard
 * screenshot, emoji, a duplicated hashtag block, the word "viral", and a "Reels" promise while
 * Instagram publishing is still coming soon. Each of those defects is a check here (the PLAT-618
 * rule: every live defect becomes a check with a pass test, 3 different retries and a how-to-pass).
 *
 * - text.hashtag-duplicates: one hashtag used twice, or the hashtag block repeated (all brands).
 * - text.banned-words: words the brand never uses (brand.bannedWords; AuraFlux: "viral", "AI").
 * - text.emoji-policy: no emoji on channels the brand keeps emoji-free (default LinkedIn, Google
 *   Business and Facebook; brand.noEmojiChannels overrides, [] turns it off).
 * - claims.product-facts: the copy does not promote a feature the product facts list as coming soon
 *   (brand.comingSoonClaims).
 * - image.current-ui: an app screenshot shows the current UI (no retired screens). Known retired
 *   gallery files / alt text fail without the network; otherwise the desk's vision probe decides.
 * - image.matches-caption: the image shows what the caption claims (vision probe).
 * - PLAT-772 (Rob 12/7): image.screenshot-in-frame (a screenshot, e.g. of the brand's own demo
 *   site, is readable and fully in frame), image.no-banned-names (no banned name visible in the
 *   image) and image.no-people (no images of people, every brand; brand.allowedPeople are the
 *   only exceptions). Vision probe.
 *
 * Checks stay pure. The vision probe runs first into facts.imageVision (facts.ts). When the brand
 * sets requireImageVision and the probe could not run, the image checks fail (hard fail) instead of
 * skipping, so an unverified screenshot never ships.
 */

/** Channels with no emoji unless the brand says otherwise (Rob 12/2). */
declare const DEFAULT_NO_EMOJI_CHANNELS: readonly string[];
/** A coming-soon feature and the phrases that would promote it. Patterns are RegExp sources (case-insensitive). */
type ComingSoonClaim = {
    feature: string;
    patterns: readonly string[];
};
/** What the image shows, measured by the desk's vision probe (Gemini on AuraFlux). */
type SocialImageVision = {
    /** The image URL that was looked at. */
    url: string;
    /** True when the image is an app screenshot. */
    screenshot?: boolean;
    /** True when the screenshot shows a retired screen or an older UI than the current one. */
    outdatedUi: boolean;
    outdatedReason?: string;
    /** False when the image does not show what the caption claims. */
    matchesCaption: boolean;
    mismatchReason?: string;
    /** The UI version the image was compared with. */
    uiVersion?: string;
    model?: string;
    /** PLAT-772: a screenshot's text is legible at feed size (true when there is no screenshot). */
    screenshotReadable?: boolean;
    /** PLAT-772: a screenshot is fully in frame, nothing cut off at the edge (true when there is no screenshot). */
    screenshotInFrame?: boolean;
    /** PLAT-772: banned names the look saw in the image ([] none). */
    bannedNames?: string[];
    /** PLAT-772: a person other than the brand's allowed people is visible. */
    showsPerson?: boolean;
};
/** The current app UI, as the brand describes it to the vision probe and the retired-file check. */
type SocialCurrentUi = {
    /** Bumps when the app UI changes; a stored vision answer for an older version is measured again. */
    version: string;
    /** Today's main navigation, in order. */
    nav?: readonly string[];
    /** Screens, buttons and labels that no longer exist ("Create a video" wizard, "Start production"). */
    retired: readonly string[];
    /** Gallery file names (or URL fragments) known to show retired UI. */
    retiredFiles?: readonly string[];
};
/** Hashtags in the text (outside URLs), in order, as written. */
declare function hashtagsIn(text: string): string[];
/** Duplicate hashtags (case-insensitive) and whether more than one hashtag block exists. */
declare function hashtagDuplicates(text: string): {
    repeated: string[];
    blocks: number;
};
/**
 * Keep the first use of each hashtag, drop later repeats, and fold every hashtag block into one block
 * at the end. Prose is kept as written.
 */
declare function dedupeHashtags(text: string): string;
declare const hashtagDuplicatesCheck: SocialCheck;
/** Banned words found in the text (outside URLs), with a short excerpt each. Hashtags count too (#ViralShorts). */
declare function findBannedWords(text: string, words: readonly string[] | undefined): Array<{
    term: string;
    excerpt: string;
}>;
/** Drop every sentence (or hashtag) that uses one of the words. */
declare function dropSentencesWith(text: string, has: (s: string) => boolean): string;
declare const bannedWordsCheck: SocialCheck;
/** Emoji in the text (pictographs and flags; the © ® ™ marks are not counted). */
declare function findEmoji(text: string): string[];
/** Remove emoji and the spacing they leave behind. */
declare function stripEmoji(text: string): string;
declare function noEmojiChannelsOf(input: SocialPreflightInput): readonly string[];
declare const emojiPolicyCheck: SocialCheck;
/** The coming-soon claims the text makes. */
declare function findComingSoonClaims(text: string, claims: readonly ComingSoonClaim[] | undefined): Array<{
    feature: string;
    excerpt: string;
}>;
declare const productFactsCheck: SocialCheck;
/** A retired gallery file or retired-UI alt text on the post (no network). '' when none. */
declare function retiredUiMatch(post: SocialPreflightPost, ui: SocialCurrentUi | undefined): string;
declare const currentUiCheck: SocialCheck;
declare const imageMatchesCaptionCheck: SocialCheck;
/**
 * PLAT-772 (Rob 12/7): a screenshot (an app, or the brand's own demo / example site) passes when it
 * is readable and fully in frame; unreadable, cropped or cut off fails. Which demo sites count as
 * the brand's own comes from the brand kit (brand.demoScreenshots, in the vision prompt).
 */
declare const screenshotInFrameCheck: SocialCheck;
/** PLAT-772: a banned name (SOCIAL_BANNED_BRANDING plus the brand's other brands) visible in the image fails, demo screenshots included. */
declare const imageNoBannedNamesCheck: SocialCheck;
/** PLAT-772 (Rob 12/7): no images of people (stock and Unsplash included), every brand; the kit's allowedPeople are the only exceptions. */
declare const imageNoPeopleCheck: SocialCheck;
/** The writer's own hook (ai_meta.post.hook), '' when none. */
declare function writerHookOf(post: SocialPreflightPost): string;
/** Sentences of a text; bullets ("•") and line breaks also end a sentence. */
declare function copySentences(text: string): string[];
/** The first line of the caption that the reader sees ('' when none). */
declare function captionOpeningLine(post: SocialPreflightPost): string;
declare const cannedHookCheck: SocialCheck;
/** Lowercase word stems (a light suffix strip, enough to match tier / tiers, declared / declare). */
declare function copyStems(text: string, opts?: {
    keepStopwords?: boolean;
}): string[];
/** Why the opening sentence has no substance, with the measured values ([] when it is fine). */
declare function openingSubstanceProblems(post: SocialPreflightPost): {
    sentence: string;
    words: number;
    problems: string[];
};
declare const openingSubstanceCheck: SocialCheck;
/** Words in a row that match an internal catalog line before it counts as copied. */
declare const CATALOG_COPY_MIN_WORDS = 8;
type CatalogCopyHit = {
    sentence: string;
    capabilityId: string;
    field: 'problem' | 'solution';
    words: number;
};
/** PLAT-934: the post brand's own kit viewer lines (loader viewerProblems / viewerBenefits: kit icp.pains / icp.desires). */
type KitViewerLines = {
    problems: readonly string[];
    benefits: readonly string[];
};
declare function kitViewerLinesOf(input: Pick<SocialPreflightInput, 'brand'>): KitViewerLines;
/**
 * Sentences that copy a capability's internal problem / solution: 8+ words in a row (case and
 * punctuation ignored), or 8+ distinct catalog words in one sentence that the brand kit's viewer lines
 * do not use (the 12/4 body reworded the line but kept "job wizard, plan tiers, declared portals,
 * job spec"). A sentence that is a kit viewer line itself never counts.
 */
declare function findCatalogCopy(text: string, capabilities: readonly ProductCapability[], kit?: KitViewerLines): CatalogCopyHit[];
/**
 * PLAT-936: the catalog of the post's own brand only (brand.brandKey, else the post's workspace id),
 * so the check and its fix never see or write another brand's lines.
 */
declare function postBrandCapabilities(input: Pick<SocialPreflightInput, 'brand' | 'post'>): ProductCapability[];
/**
 * PLAT-968b: a kit viewer line (icp.pains / icp.desires are fragments: lower case, no period, often
 * "to ...") as a sentence that can stand where a copied sentence was: capitalized, the leading
 * infinitive "to" dropped, and the copied sentence's closing punctuation carried over.
 */
declare function viewerLineAsSentence(line: string, end?: string): string;
/**
 * Replace each copied sentence with the brand kit's closest viewer line (a problem line for a copied
 * problem, a benefit line for a copied solution). Unchanged sentences, line breaks and bullets stay.
 * PLAT-968b: the line is made a sentence (viewerLineAsSentence) so no lower-case fragment follows a
 * period and no closing period is lost, and a line already used or already in the text is never
 * written twice: the next-best line is used, else the copied sentence is dropped.
 */
declare function rewriteCatalogCopy(text: string, capabilities: readonly ProductCapability[], kit: KitViewerLines): {
    text: string;
    replaced: number;
    missing: string[];
    dropped: number;
};
declare const catalogCopyCheck: SocialCheck;
/**
 * The caption with its opening replaced by the writer's hook: leading filler lines are dropped (or
 * the first sentence when none is filler). null when there is no usable hook or nothing would change.
 */
declare function withWriterHook(post: SocialPreflightPost): string | null;
/**
 * PLAT-968b: copy that a splice broke, measured in code: the same sentence twice in a row, a
 * lower-case word right after a sentence end, or a lost period (a lower-case word followed by a
 * capitalized sentence starter, "content No more confusion"). [] when the copy is fine.
 */
declare function brokenCopyProblems(text: string): string[];
declare const brokenCopyCheck: SocialCheck;
/** PLAT-923a: the caption's first sentence ('' when none) and whether it is a question. */
declare function openingIsQuestion(post: SocialPreflightPost): {
    sentence: string;
    question: boolean;
};
declare const openingQuestionCheck: SocialCheck;
/**
 * PLAT-936 (Rob 12/7): the other brands a post is matched against. Brand-neutral: the fleet brands
 * other than the post's own (FLEET_BRAND_FIT names + their product catalog problem / solution lines)
 * when the post is a fleet brand, plus every other brand the desk's registry passes in
 * (brand.brandOtherBrands: names in `terms`, their kit pillars / angles / viewer lines in `lines`).
 */
declare function otherBrandProfilesFor(input: Pick<SocialPreflightInput, 'brand' | 'post'>): OtherBrandProfile[];
declare const otherBrandLineCheck: SocialCheck;
declare const CONTENT_PREFLIGHT_CHECKS: readonly SocialCheck[];

/**
 * PLAT-860 (Rob 12/3: "the one thing i dont want anymore are these 12-13s videos that are crazy
 * rushed"): hard checks on every Short (9:16 Short, Reel, TikTok), measured on the rendered file.
 *
 * - video.min-duration: the Short runs 25 s or more (aim 30 to 45 s).
 * - video.voice-pace: PLAT-876 S2 (Rob 3:09 PM ET) replaced the flat 2.8 cap with pace bands
 *   (video/shorts-pace.ts voicePaceBand): short-form 2.5-3.0, long-form 2.2-2.6 words a second,
 *   narrowed by the content type the writer stored on the post; the hook (first 5 s of speech) may run up to
 *   3.0 and the body is measured on its own; too slow fails as well as too fast. Long-form is
 *   checked too (its own band).
 * - video.scene-readable: no scene is on screen for less than 1.5 s.
 *
 * Each has three different retries, then the post is held with how to pass. Long-form video is
 * not checked.
 *
 * PLAT-860c (12/3): a pace or scene miss never costs a second voice call. The first two steps of
 * video.voice-pace and video.scene-readable re-time the EXISTING audio (wider pauses, up to 3%
 * slower playback, merged scenes): the voiceover text is unchanged, so no new voice characters
 * are spent. The last step may rewrite and re-voice, once, and only when the script itself is the
 * problem (outside 70 to 110 words); a script inside the band is never re-voiced for pace.
 * Facts come from the render stamp (videoDurationMs, voiceoverSeconds, voiceoverWords,
 * videoMinSceneSec) or an ffmpeg read of the file; a fact that could not be measured skips.
 */

type Check$1 = PreflightCheck<SocialPreflightInput>;
/** The measured timing of the attached video (SocialPreflightFacts.videoTiming). */
type SocialVideoTiming = {
    /** Rendered length (seconds). */
    durationSec?: number | null;
    /** Voiceover audio length (seconds). */
    voiceoverSec?: number | null;
    /** Spoken words in the voiceover. */
    words?: number | null;
    /** Shortest scene (seconds). */
    minSceneSec?: number | null;
    /**
     * PLAT-876 S2: the hook (words starting in the first 5 s of speech) and the body, each with its
     * spoken seconds, when word timings were measured (Whisper). Absent = the whole voiceover is judged.
     */
    hookWords?: number | null;
    hookSec?: number | null;
    bodyWords?: number | null;
    bodySec?: number | null;
    /** PLAT-876 S2: voiceoverSec is spoken time (pauses excluded: Whisper), not the audio length. */
    spoken?: boolean | null;
};
/** PLAT-876 S2: the hook / body split stored on a post (stamp-shaped) and whether its voiceover length is spoken time (a Whisper measure), or {}. */
declare function stampedPaceSplit(m: Record<string, unknown>): Pick<SocialVideoTiming, 'hookWords' | 'hookSec' | 'bodyWords' | 'bodySec' | 'spoken'>;
/**
 * The timing a render stamped on the post (no file read): what a retry is judged on right after
 * its re-render. null = no stamp. Same fields and order as gatherVideoTiming.
 */
declare function stampedVideoTiming(post: SocialPreflightPost): SocialVideoTiming | null;
/** Is the attached video a Short? (measured size first, then the post's format and channel) */
declare function socialPostIsShort(post: SocialPreflightPost): boolean;
/**
 * PLAT-876 S3: a post's pace band and pace word target, for the voice-pace check, the re-voice word
 * band, the too-slow re-time refusal and the Whisper trigger. The band is S2's postPaceBand (the
 * stored content type, else the format band); the form comes from the post's measured shape.
 */
declare function socialPostPaceBand(post: SocialPreflightPost, _brand?: SocialPreflightInput['brand'] | null): ReturnType<typeof postPaceBand>;
/** PLAT-876 S3: the word target a pace rewrite is written to (scriptWordTarget for the post's form and stored content type). */
declare function socialPostScriptWordTarget(post: SocialPreflightPost, _brand?: SocialPreflightInput['brand'] | null): ReturnType<typeof scriptWordTarget>;
/** Marks a rewrite step that runs only when the script is outside the 70 to 110 word band. */
declare const REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND = "script-out-of-band";
declare const minDurationCheck: Check$1;
declare const voicePaceCheck: Check$1;
declare const sceneReadableCheck: Check$1;
declare const PACE_PREFLIGHT_CHECKS: readonly Check$1[];

/**
 * PLAT-618: measure what the social checks need (server side). Each probe is the one the desk
 * already ran at Approve (PLAT-545 shake, PLAT-548 caption marker, PLAT-556 fit record, PLAT-476
 * creative validator) plus a thumbnail size and a media status read. A probe that cannot run
 * leaves its fact undefined, so that check skips instead of failing (as before).
 */

type SocialFactProbes = {
    fetchImpl?: typeof fetch;
    /** false skips the network and ffmpeg probes (tests). Default true. */
    network?: boolean;
    /** Replace the ffmpeg shake measure. null = could not measure. */
    measureVideoShake?: (videoUrl: string) => Promise<Omit<StoredVideoShake, 'videoUrl'> | null>;
    probeImageOverlay?: (imageUrl: string) => Promise<boolean | null>;
    probeStillFit?: (imageUrl: string) => Promise<StillFitMark | null>;
    /** Rob 12/6: replace the ranged read of the first image's pixel size. null = could not read. */
    probeImageSize?: (imageUrl: string) => Promise<{
        width?: number;
        height?: number;
    } | null>;
    /** PLAT-476 strict exact size (default true). */
    strictMedia?: boolean;
    /**
     * PLAT-771: look at the first image (a vision model): is it an outdated app screenshot, and does
     * it show what the caption claims? null = could not look (the image checks then skip, or fail when
     * the brand sets requireImageVision).
     */
    probeImageVision?: (post: SocialPreflightPost, brand: SocialPreflightBrand) => Promise<SocialImageVision | null>;
    /** PLAT-860: replace the ffmpeg read of the video's length (seconds; null = could not read). */
    probeVideoDuration?: (videoUrl: string) => Promise<number | null>;
    /** PLAT-931 / PLAT-929: decode the first image (default: sharp, optional peer). null = could not decode. */
    probeImagePixels?: (imageUrl: string) => Promise<ImagePixels | null>;
    /** PLAT-927 QA: replace the file measurement (ffprobe / ffmpeg) of the attached video. null = could not read. */
    probeVideoFile?: (videoUrl: string) => Promise<SocialVideoFile | null>;
    /** PLAT-927 QA (Rob E, option B): replace the ffmpeg scene-cut read (shortest scene, seconds). null = could not read. */
    probeMinScene?: (videoUrl: string, durationSec: number | null) => Promise<number | null>;
    /**
     * PLAT-927 QA (Rob F): the spoken pace from the file (Whisper, video/transcribe.ts). Only runs when
     * a caller passes it (it calls OpenAI). null = not measured (video.voice-pace fails).
     */
    probeVoicePace?: (videoUrl: string) => Promise<VoicePaceMeasure | null>;
    /**
     * PLAT-927 QA E5: epoch ms after which no new file measurement starts and running ones are killed
     * (the cron's per-post deadline). A measurement cut off by it is not measured (the check fails).
     */
    deadlineAt?: number;
    /**
     * PLAT-772 (g1): fill an image fact this run did not measure from ai_meta.imageFactsStamp, when the
     * stamp is bound to the post's current version and image (stale = not read). Default true. The
     * shared store passes false: what it stamps must be what it measured, never a re-stamp of a stamp.
     */
    readImageFactsStamp?: boolean;
};
/**
 * PLAT-927 QA (Rob 12/5): what the video FILE says, measured with ffprobe (or ffmpeg -i when no ffprobe
 * is installed): size, length, codec and per-stream lengths. A missing render stamp is a measurement
 * gap: the video checks run on this measurement instead, and hold only when the file fails.
 */
type SocialVideoFile = {
    width: number | null;
    height: number | null;
    durationSec: number | null;
    codec: string;
    sizeBytes: number | null;
    videoStreamSec: number | null;
    /** null when the file has no audio stream. */
    audioStreamSec: number | null;
    hasAudio: boolean;
    tool: 'ffprobe' | 'ffmpeg';
};
/** Measure a video file. ffprobe JSON first (FFPROBE_PATH or ffprobe on PATH), else ffmpeg -i. Never throws. */
declare function measureVideoFile(url: string, deadlineAt?: number): Promise<SocialVideoFile | null>;
/**
 * PLAT-927 QA E5: run ffmpeg / ffprobe WITHOUT blocking the event loop (child_process.execFile), killed
 * at `timeoutMs` or the deadline, whichever comes first. Resolves { code, stdout, stderr }; never throws.
 * code null = not started (deadline passed) or killed.
 */
declare function runMediaTool(cmd: string, args: string[], opts: {
    timeoutMs: number;
    deadlineAt?: number;
}): Promise<{
    code: number | null;
    stdout: string;
    stderr: string;
}>;
/** The shortest scene from cut times (seconds) and the file length. null = no length. */
declare function minSceneFromCuts(cuts: readonly number[], durationSec: number | null): number | null;
/**
 * PLAT-927 QA (Rob E, option B): the shortest scene of a video FILE, by ffmpeg scene-cut detection
 * (the existing ffmpeg tooling; async, killed at the deadline). null = could not read.
 */
declare function measureMinSceneSec(url: string, durationSec: number | null, deadlineAt?: number): Promise<number | null>;
/**
 * PLAT-860: the attached video's timing for video.min-duration / video.voice-pace /
 * video.scene-readable. The render stamp first (measured on the file when it was made), else an
 * ffmpeg read of the file's length. Spoken words: the stamp, else the stored voiceover script.
 * null = could not measure (the checks skip).
 */
declare function gatherVideoTiming(post: SocialPreflightPost, probes?: SocialFactProbes): Promise<SocialVideoTiming | null>;
/**
 * PLAT-638: is this Instagram still clipped? Every Instagram image post is measured (not only on
 * desks with the framed-still switch on): the PLAT-556 fit marker in the PNG, or the stored framed
 * refit record, says whether a screenshot was cover-cropped. undefined = not an Instagram image post.
 */
declare function gatherInstagramFraming(post: SocialPreflightPost, probes?: SocialFactProbes): Promise<string | null | undefined>;
/**
 * The Instagram framing rule (pure). A framed refit of this exact image passes; a fit marker says
 * whether a screenshot was cover-cropped; with no marker, a Staff screenshot (screenshot: true or
 * imageSource 'site') is unverified and fails, while a gallery photo passes (PLAT-556 keeps the
 * stricter gallery rule behind its own switch).
 */
declare function instagramFramingProblem(meta: Record<string, unknown>, image: string, mark: StillFitMark | null): string;
/** Measure every fact the checks for this post need. */
declare function gatherSocialPreflightFacts(post: SocialPreflightPost, brand?: SocialPreflightBrand, probes?: SocialFactProbes): Promise<SocialPreflightFacts>;
/**
 * PLAT-643: the media.public-path check at the publish stage, with a fresh status read of every
 * media URL: the last step before the platform fetches the file. Fails on a render still under
 * staff-video/unapproved/ and on any URL that does not answer 2xx (401, 403, 404, 5xx).
 * PLAT-831: media.public-fetch too: the anonymous read must be 200/206 with an image/* or video/*
 * Content-Type (a JSON error body fails). Run it right before a Buffer handoff and before a send. A URL the
 * probe could not reach at all (network error) is not counted, so a blip never holds a post; the
 * platform's own download then decides.
 */
declare function socialMediaPublishCheck(post: {
    videoUrl?: string | null;
    imageUrls?: readonly string[] | null;
}, probes?: Pick<SocialFactProbes, 'fetchImpl'>): Promise<{
    ok: true;
} | {
    ok: false;
    reason: string;
    url: string;
    status: number | null;
    checkId?: string;
}>;
/**
 * PLAT-643: socialMediaPublishCheck as a scheduler hold (SocialRunOptions.mediaCheck). Holds on a
 * render still under staff-video/unapproved/ and on 401, 403 or 404; a 5xx or a network error does
 * not hold (the send runs and the retry policy handles a passing outage).
 */
declare function socialMediaPublishHoldReason(post: {
    videoUrl?: string | null;
    imageUrls?: readonly string[] | null;
}, probes?: Pick<SocialFactProbes, 'fetchImpl'>): Promise<string | null>;

/**
 * PLAT-876 S2 (B): a caption the brand already has queued on the same channel fails. Before this the
 * rule lived only in the read-only audit (frontend/lib/ops/preflight-audit-core.ts,
 * audit.duplicate-caption); it is now a normal shared check, so Approve and Publish hold the post.
 *
 * Input fact: facts.queuedCaptions, the brand's OTHER posts the desk loaded (same workspace / owner
 * scope: the brand). The check itself narrows them, so a loader may pass a broader list:
 *   - same channel only (cross-posting one caption to Facebook and Instagram is normal);
 *   - only posts that are queued to go out: approved, scheduled, queued, publishing
 *     (DUPLICATE_CAPTION_STATUSES). Drafts and held posts do not count, so of two identical drafts the
 *     first one approved passes and the second is caught at its Approve; published and cancelled posts
 *     do not count either (not queued);
 *   - never the post itself.
 * Captions are compared normalized (normalizeQueuedCaption: case, links and whitespace ignored), the
 * same rule the audit used. Not loaded = not measured: fails at approve and publish (requireFacts).
 * At the draft stage the post is not queued yet: not applicable.
 *
 * Ladder: rewrite the caption (fresh angle), rewrite again with the brand rules, then a system-fix card (Rob 12/7: never held for a person).
 */

type Check = PreflightCheck<SocialPreflightInput>;
/** One of the brand's other posts, as the desk loaded it (facts.queuedCaptions). */
type SocialQueuedCaption = {
    id: string;
    channel: string;
    caption: string;
    status?: string | null;
};
/** Statuses that are queued to go out: the only posts a caption may collide with. */
declare const DUPLICATE_CAPTION_STATUSES: readonly string[];
/** The caption as compared: lower case, links dropped, whitespace collapsed. */
declare function normalizeQueuedCaption(caption: string | null | undefined): string;
/** The ids of the queued posts on the same channel whose caption equals this one (normalized). */
declare function duplicateCaptionIds(post: {
    id: string;
    channel: string;
    caption: string;
}, queued: readonly SocialQueuedCaption[]): string[];
declare const duplicateCaptionCheck: Check;

/** The post as the desk stores it (createSocialStore toPost shape; extra fields are ignored). */
type SocialPreflightPost = {
    id: string;
    workspaceId?: string;
    channel: string;
    format: string;
    caption: string;
    title?: string;
    linkUrl?: string;
    imageUrls: string[];
    videoUrl?: string;
    scheduledAt?: string | null;
    status?: string;
    /**
     * Rob 12/6: when the post (or its upload) was created. The 12/6 rules (spec-checks.ts, the AF
     * render-stamp checks on uploads) are not applicable to a post created before SOCIAL_SPEC_CUTOFF.
     * Missing = treated as new.
     */
    createdAt?: string | null;
    aiMeta?: Record<string, unknown> | null;
    /** YouTube tags as stored (PLAT-932 youtube.description-length counts them when set). */
    tags?: readonly string[];
};
/** Another post on the same desk (for one-per-day and shared-video). */
type SocialPreflightSibling = {
    id: string;
    channel: string;
    status: string;
    scheduledAt?: string | null;
    videoUrl?: string | null;
};
/** Per-brand rules. Everything is optional; omitted rules are off. */
type SocialPreflightBrand = {
    /** Channels this workspace posts to (Pavilion: no google_business). Omit for all. */
    allowedChannels?: readonly string[];
    /** 'pavilion': the PLAT marketing ban (the brand's list of customer and demo names). */
    marketingBan?: 'pavilion' | null;
    /**
     * Links must already carry utm_source. Default false: the scheduled publisher adds UTM tags to
     * any link without them (scheduler withPublishUtm), so only invalid or non-public links fail.
     */
    requireUtm?: boolean;
    /** PLAT-548: text+image posts must carry our on-screen caption. */
    requireImageCaption?: boolean;
    /** PLAT-556: screenshot stills must be framed, never cover-cropped. */
    requireFramedStills?: boolean;
    /**
     * PLAT-618 P3b: image+text drafts need a confirmed gallery pick (or a confirmed Fill suggestion),
     * the same rule as the desk's Approve (needsGalleryConfirm). On for desks that enforce it.
     */
    requireGalleryConfirmed?: boolean;
    /**
     * PLAT-836 source mix (Rob 12/3: "gallery, unsplash and openai generated as long as its a mix"):
     * with requireGalleryConfirmed, an image our generator made (imageSource 'ai' with its model and
     * scene prompt recorded) counts as confirmed, the same way a gallery, site or Unsplash pick does.
     * Every other image check still runs. Off by default (Pavilion keeps gallery-confirmed only).
     */
    confirmAiImages?: boolean;
    /** Desks whose YouTube title is the first caption line (Rob Referrals). */
    captionTitle?: boolean;
    /** Day boundary for one-per-channel-per-day. Default America/New_York. */
    timeZone?: string;
    /** Brand home page, for the link ladder (step 2). */
    homeUrl?: string;
    /** UTM campaign (default 'staff'). */
    utmCampaign?: string;
    /**
     * PLAT-638 brand fit: this post's fleet brand ('pavilion' | 'businessrocket' | 'auraflux'). The
     * copy must not name or target another fleet brand. Omit to turn the check off (RCG).
     */
    brandKey?: string | null;
    /** Terms this brand also uses, so they never count against it. */
    brandOwnTerms?: readonly string[];
    /**
     * PR-D (BR): capability ids this brand does not sell (kit / product facts). The catalog the checks
     * and fixes use for the post's own brand leaves them out (a shared or kit capability id).
     */
    notSoldCapabilities?: readonly string[];
    /**
     * PLAT-876 cleanup (Rob: per-brand kits, no brand names in shared code): capabilities this brand
     * sells beyond the shared catalog, from its own kit / product config (e.g. a managed desk offer).
     * Added to the post brand catalog before notSoldCapabilities filters it. The shared catalog in
     * ai/capabilities.ts never carries a brand's own-desk offers.
     */
    brandCapabilities?: readonly ProductCapability[];
    /** More names that must not appear (a client's competitors). */
    brandOtherBrands?: ReadonlyArray<{
        brand: string;
        terms: readonly string[]; /** PLAT-936: that brand's distinctive lines (kit pillars, angles, viewer lines; @hskrg/brand-kit otherBrandProfileFromKit). text.other-brand-line. */
        lines?: readonly string[];
    }>;
    /** PLAT-771: words this brand never uses (AuraFlux: viral, AI). All-caps terms match only in capitals. */
    bannedWords?: readonly string[];
    /**
     * PLAT-932 text.brand-named: the brand name and approved aliases ("AuraFlux"). The hook, body and
     * title name one of them once or twice. Omit to turn the check off.
     */
    brandNames?: readonly string[];
    /**
     * PLAT-927 / PLAT-936 (Rob 12/5 9:50 PM): from THIS brand's kit only (@hskrg/brand-kit
     * socialPreflightBrandFromKit, the one loader): the palette (kit tokens.colors), the topics (kit
     * growth.seo pillars) and viewer lines (kit icp).
     * Never another brand's capability lines.
     */
    palette?: readonly string[];
    topics?: readonly string[];
    viewerLines?: readonly string[];
    /** PLAT-934: kit icp.pains / icp.desires (loader viewerProblems / viewerBenefits): the only customer lines the catalog-copy fix writes. */
    viewerProblems?: readonly string[];
    viewerBenefits?: readonly string[];
    /** Kit fields the checks need that the brand's kit does not have (reported, never invented). */
    kitMissing?: readonly string[];
    /** PLAT-932 text.internal-jargon: internal phrases the copy never uses ("job wizard", "plan tiers"). */
    bannedPhrases?: readonly string[];
    /** PLAT-932: per-channel hashtag cap (kit maxHashtags); narrows the SOCIAL_HASHTAG_LIMITS maximum. */
    maxHashtags?: Readonly<Record<string, number>>;
    /** PLAT-771: channels with no emoji. Default LinkedIn, Google Business and Facebook; [] turns it off. */
    noEmojiChannels?: readonly string[];
    /** PLAT-771: coming-soon features (from the brand's product facts) the copy must not promote. */
    comingSoonClaims?: readonly ComingSoonClaim[];
    /** PLAT-771: the current app UI, for the outdated-screenshot check. */
    currentUi?: SocialCurrentUi;
    /** PLAT-771: image checks fail (instead of skipping) when the vision probe could not run. */
    requireImageVision?: boolean;
    /**
     * PLAT-833: feed channels whose posts must carry an image or a video (image.required-for-feed).
     * Default FEED_IMAGE_REQUIRED_CHANNELS (Facebook, Instagram, LinkedIn, Google Business).
     */
    imageRequiredChannels?: readonly string[];
    /** PLAT-833: channels where this brand explicitly allows a text-only feed post. Default none. */
    textOnlyChannels?: readonly string[];
    /** PLAT-931 / PLAT-924: the brand kit's name and logo description (palette: see above, from the kit). */
    brandName?: string;
    logo?: string;
    /**
     * PLAT-772 (Rob 12/7): the brand's own demo and example sites (@hskrg/brand-kit brandImageRules).
     * A screenshot of one may be the post's image: it counts as on-brand and passes when it is
     * readable and fully in frame. Banned names (SOCIAL_BANNED_BRANDING) still fail inside it. Omit = none.
     */
    demoScreenshots?: SocialDemoScreenshots;
    /**
     * PLAT-772 (Rob 12/7): no images of people, for every brand (stock and Unsplash included;
     * image.no-people, qa.no-people). The only people who may appear (brand kit allowedPeople: RCG's
     * Rob Gregory), counted only when the post identifies them. Omit = nobody.
     */
    allowedPeople?: readonly string[];
};
/** PLAT-772: a brand's own demo / example sites, by the names and domains shown in a screenshot. */
type SocialDemoScreenshots = {
    names: readonly string[];
    domains: readonly string[];
};
/** Measured before the checks run. undefined / null = not measured (the check is skipped). */
type SocialPreflightFacts = {
    /** PLAT-545 frame jitter (px) on the attached video. */
    videoShake?: {
        score: number;
    } | null;
    /** PLAT-548: the first image carries our on-screen caption. */
    imageOverlay?: boolean | null;
    /** PLAT-556: why the still's framing is off, '' when fine. */
    stillProblem?: string | null;
    /** PLAT-476 creative validator errors at Approve (aspect, pixels, duration, caps). */
    creativeErrors?: Array<{
        message: string;
    }> | null;
    /** YouTube thumbnail size in bytes. */
    thumbnailBytes?: number | null;
    /** HTTP status of each media URL (PLAT-609 public, readable). */
    mediaStatus?: Record<string, number> | null;
    /** PLAT-831: Content-Type of each media URL, read anonymously (no cookie, no session). */
    mediaContentType?: Record<string, string> | null;
    /**
     * PLAT-638: why an Instagram still is clipped ('' when framed). Measured for every Instagram
     * image post, whatever the brand's framed-still switch says.
     */
    instagramFraming?: string | null;
    /**
     * PLAT-638: set only after a publish call. ok false = the platform gave no post id or live link
     * (the post must not show as Published). Undefined before publish (the check skips).
     */
    publishProof?: {
        ok: boolean;
        reason?: string;
        externalId?: string;
        url?: string;
    } | null;
    /**
     * PLAT-636: set only for Republish now (republishDuplicateGuard). ok false = a network of the post
     * already has a platform id or live link, or an upload whose result was never saved. Undefined
     * otherwise (the check skips).
     */
    republishGuard?: {
        ok: boolean;
        reason?: string;
    } | null;
    /**
     * PLAT-654: the post's body (caption) as the desk stores it, before any code fix. When given,
     * post.code-fix-keeps-body checks that a code fix shortened it only as far as the channel limit
     * requires and kept its hashtags where the channel allows them. Undefined = the check skips.
     */
    storedBody?: string | null;
    /** PLAT-654: a brand-rule sentence drop ran (banned names, another brand's terms); set by the applier. */
    sentenceDropApplied?: boolean;
    /** PLAT-771: what the first image shows (vision probe). undefined / null = not measured. */
    imageVision?: SocialImageVision | null;
    /** PLAT-860: the attached video's length, voiceover length, spoken words and shortest scene. */
    videoTiming?: SocialVideoTiming | null;
    /** PLAT-931: dominant colors of the first image (decoded pixels). */
    imageColors?: SocialImageColorFact;
    /** PLAT-929: an app screenshot's text line height and image width. undefined = not a screenshot. */
    screenshotText?: SocialScreenshotTextFact;
    /** PLAT-927 QA: the attached video file as measured (ffprobe / ffmpeg) when it carries no render stamp. */
    videoFile?: SocialVideoFile | null;
    /** PLAT-927 QA (Rob F): the spoken pace measured on the file (Whisper). */
    voicePace?: VoicePaceMeasure | null;
    /**
     * Rob 12/6: the first image's pixel size (a ranged read of the file), for the per-platform size
     * checks (LinkedIn, Instagram feed width, Google Business 4:3). null / missing = not measured.
     */
    imageSizes?: Record<string, {
        width: number;
        height: number;
    } | null> | null;
    /**
     * PLAT-876 S2: the brand's other posts (same workspace / owner scope) with their captions, for
     * text.duplicate-caption. The check narrows to the same channel and the queued statuses itself.
     * undefined / null = not loaded (the check fails "not measured" at approve and publish).
     */
    queuedCaptions?: readonly SocialQueuedCaption[] | null;
    /**
     * PLAT-772 (g1): SHA-256 of each media file's bytes, fetched right before the probes measured them
     * (url -> hex). The image facts stamp is written only when these equal the hashes stored after the
     * run (hashPostMedia), so facts measured on other bytes are never bound to the new version.
     */
    measuredMediaHashes?: Record<string, string> | null;
};
/**
 * - draft: right after Write / Fill. Copy and schedule checks only; media comes later.
 * - approve: Approve and after Make video / New image. Everything.
 * - publish: Publish now. Everything, and media must already be on the approved (public) path.
 */
type SocialPreflightStage = 'draft' | 'approve' | 'publish';
type SocialPreflightInput = {
    post: SocialPreflightPost;
    stage: SocialPreflightStage;
    brand?: SocialPreflightBrand;
    siblings?: readonly SocialPreflightSibling[];
    facts?: SocialPreflightFacts;
    env?: Record<string, string | undefined>;
};
type SocialCheck = PreflightCheck<SocialPreflightInput>;
/** PLAT-833: feed channels whose posts carry an image or a video unless the brand allows text-only. */
declare const FEED_IMAGE_REQUIRED_CHANNELS: readonly string[];
/**
 * PLAT-833: the media kind this post must carry, from what it says about itself (not from what it
 * has): 'video' for a video/short/reel format, 'image' for a feed post on an image-required channel
 * or a post flagged ai_meta.needsImage, else 'post-text'.
 */
declare function socialDeclaredMediaKind(post: SocialPreflightPost, brand?: SocialPreflightBrand): PreflightKind;
/**
 * The preflight kind of a post at a stage (draft: copy only). PLAT-833: a post that must carry an
 * image (socialDeclaredMediaKind) is preflighted as 'image' even with none attached, never as
 * 'post-text', so the image checks run (and image.required-for-feed fails it).
 */
declare function socialPreflightKind(post: SocialPreflightPost, stage: SocialPreflightStage, brand?: SocialPreflightBrand): PreflightKind;
declare const channelPolicyCheck: SocialCheck;
declare const youtubeTitleCheck: SocialCheck;
declare const linkUtmCheck: SocialCheck;
declare const marketingBanCheck: SocialCheck;
declare const channelAllowedCheck: SocialCheck;
declare const onePerDayCheck: SocialCheck;
/** PLAT-643: a staff-video/unapproved/ render, plain or encoded URL. */
declare function isUnapprovedVideoUrl(url: string | null | undefined): boolean;
declare const publicPathCheck: SocialCheck;
/** PLAT-831: a Content-Type a platform can fetch as media (not a JSON error or an HTML sign-in page). */
declare function isMediaContentType(contentType: string | null | undefined, kind?: 'image' | 'video' | 'any'): boolean;
/**
 * PLAT-831: every media URL the post will publish answers an anonymous fetch (no cookie, no Staff
 * session) with 200/206 and an image/* or video/* body. Buffer (TikTok, Google Business) and the
 * networks fetch the file anonymously; a Staff-only URL (401), a missing copy (404) or a JSON error
 * body is a hard fail. Before publish, a render still under staff-video/unapproved/ that answers
 * 401/403 passes here (Approve and the handoff move it to staff-video/approved/, and this check runs
 * again at the publish stage right before the handoff or send). A URL the probe could not reach at
 * all is not measured (skipped); the publish-stage gate re-reads it.
 */
declare const publicFetchCheck: SocialCheck;
/**
 * PLAT-833: a feed post on Facebook, Instagram, LinkedIn or Google Business (the brand's
 * imageRequiredChannels), or any post flagged ai_meta.needsImage, carries an image or a video,
 * unless the brand explicitly allows text-only on that channel (textOnlyChannels). Runs for every
 * kind, so a text-only row can never pass as post-text. Draft stage skips (media comes after Write).
 */
declare const imageRequiredForFeedCheck: SocialCheck;
/**
 * PLAT-833: the kind the post declares (video format, image-required feed channel or needsImage)
 * matches what the row carries. A video-format post with no video, or an image post carrying only
 * text, fails; the record's target kind then says what the post really is.
 */
declare const targetMatchesPostCheck: SocialCheck;
declare const sharedVideoCheck: SocialCheck;
declare const shakeCheck: SocialCheck;
declare const renderVersionCheck: SocialCheck;
/** PLAT-548, shared since P3b (@hskrg/preflight image.caption-required): our caption band. */
declare const captionRequiredCheck: SocialCheck;
/** PLAT-556, shared since P3b (@hskrg/preflight image.framed-still). */
declare const framedStillCheck: SocialCheck;
/**
 * PLAT-836 source mix: the image came from our generator and says so (imageSource 'ai', the model,
 * and the scene prompt: imagePrompt on the meta or the draft's visual.imagePrompt).
 */
declare function aiImageRecorded(meta: Record<string, unknown> | null | undefined): boolean;
/**
 * PLAT-618 P3b (@hskrg/preflight image.gallery-confirmed): an AI image+text draft's image was
 * picked from the gallery or its Fill suggestion was confirmed (needsGalleryConfirm). Video posts
 * and hand-made posts (no AI post meta) do not need it.
 */
declare const galleryConfirmedCheck: SocialCheck;
declare const channelAspectCheck: SocialCheck;
declare const thumbnailSizeCheck: SocialCheck;
declare const brandFitCheck: SocialCheck;
declare const instagramFramingCheck: SocialCheck;
declare const publishPlatformIdCheck: SocialCheck;
/**
 * PLAT-636: Republish now never sends a network that is already live (or may be). The 11/30 BR
 * YouTube + TikTok Short went live on YouTube, Staff lost the id, and a second Republish would have
 * uploaded it twice. Every brand's Republish runs this before anything is queued.
 */
declare const publishNoDuplicateCheck: SocialCheck;
/**
 * PLAT-636: the refusal text for Republish now when publish.no-duplicate fails: the check id and
 * version, why, and how to pass. null when the guard passes.
 */
declare function republishNoDuplicateRefusal(guard: {
    ok: boolean;
    reason?: string;
} | null | undefined): string | null;
/**
 * PLAT-654 (regression from PLAT-650): the RCG title step replaced a one-paragraph YouTube caption
 * with its first 70 characters and lost the hashtags. A code fix may shorten the body only as far as
 * the channel's real limit requires, and may drop hashtags only where the channel forbids them
 * (Google Business). Runs when the desk passes the stored body (facts.storedBody).
 */
declare const codeFixKeepsBodyCheck: SocialCheck;
/** GBP hashtags are part of post.channel-policy (prePublishCheck); exported for the desk wording. */
declare function gbpHashtagReason(caption: string): string | null;
/**
 * PLAT-927 D1 (Rob 12/5): every social check is REQUIRED. A check that could not measure (no fact,
 * no probe, no ffmpeg, network) is a fail and goes down its ladder; only notApplicable passes
 * without a measure. A record passes only when every required check for the target measured a pass.
 */
declare const SOCIAL_PREFLIGHT_CHECKS: readonly SocialCheck[];
/** The shared social registry (built once). */
declare function socialPreflightRegistry(): PreflightRegistry<SocialPreflightInput>;

export { FEED_DISPLAY_WIDTH_PX as $, AF_AV_SYNC_TOLERANCE_SEC as A, AF_NAME_BAR_MAX_SHARE as B, AF_OUTPUT_CHECK_IDS as C, AF_PIPELINE_CHECK_IDS as D, AF_PLATFORM_UI_BOTTOM_SHARE as E, AF_UPSCALE_SLACK as F, AF_VIDEO_OUTPUT_CHECKS as G, AF_VIDEO_OUTPUT_SOURCE as H, type ImageColorStats as I, type AfCaptionFacts as J, type AfCaptionPlacement as K, type AfCropPanel as L, type AfFeatureSummary as M, type AfOutputResult as N, type AfOutputSeverity as O, type ProductCapability as P, type AfOutputSize as Q, type AfStreamDurations as R, type ShortScriptRetryStep as S, type BuildPreflightChecklistInput as T, CATALOG_COPY_MIN_WORDS as U, CONTENT_PREFLIGHT_CHECKS as V, type CatalogCopyHit as W, type ColorShare as X, type ComingSoonClaim as Y, DEFAULT_NO_EMOJI_CHANNELS as Z, DUPLICATE_CAPTION_STATUSES as _, type ProductCapabilityBrand as a, type PreflightCauseVia as a$, FEED_IMAGE_REQUIRED_CHANNELS as a0, FIT_PNG_KEY as a1, GEMINI_QA_DEFAULT_MODEL as a2, IMAGE_CAPTION_LADDER as a3, IMAGE_CHECK_IDS as a4, IMAGE_DIRECTIVE as a5, IMAGE_FRAMED_LADDER as a6, IMAGE_GALLERY_LADDER as a7, IMAGE_PICKER_HOSTS as a8, IMAGE_SIZE_LADDER as a9, PACE_HOOK_MAX_WPS as aA, PACE_HOOK_SECONDS as aB, PACE_PREFLIGHT_CHECKS as aC, PALETTE_MAX_DELTA_E as aD, PALETTE_MAX_OFF_SHARE as aE, PALETTE_MIN_SHARE as aF, PREFLIGHT_BLOCKER_LABEL as aG, PREFLIGHT_CAUSE_ATTEMPTS_MAX as aH, PREFLIGHT_CAUSE_MAX as aI, PREFLIGHT_GROUPS as aJ, PREFLIGHT_MAX_RETRIES as aK, PREFLIGHT_OVERRIDE_REASON_MIN as aL, type PaceBand as aM, type PaceContentGroup as aN, type PaceForm as aO, type PreflightApply as aP, type PreflightAttempt as aQ, type PreflightBlocker as aR, type PreflightCardEvent as aS, type PreflightCardSinkFn as aT, type PreflightCatalogEntry as aU, type PreflightCause as aV, type PreflightCauseAttemptInput as aW, type PreflightCauseContext as aX, type PreflightCauseInputs as aY, type PreflightCauseStep as aZ, type PreflightCauseSummaryRow as a_, type ImageCheckOptions as aa, type ImagePixels as ab, type KitViewerLines as ac, LONG_SCRIPT_WORDS as ad, LONG_TARGET_SECONDS as ae, MODEL_QA_DEFAULT_TRIES as af, MODEL_QA_MAX_OUTPUT_TOKENS as ag, MODEL_QA_NOT_A_FALSE_POSITIVE as ah, MODEL_QA_TIMEOUT_MS as ai, type ModelQaAnswer as aj, type ModelQaCache as ak, type ModelQaFailure as al, type ModelQaFetch as am, type ModelQaResult as an, type ModelQaStatus as ao, NATURAL_WORDS_PER_SECOND as ap, OTHER_BRAND_RUN_MIN as aq, OUTREACH_CHECK_IDS as ar, OUTREACH_PLACEHOLDER_PHRASES as as, OUTREACH_SUBJECT_MAX as at, OVERLAY_PNG_KEY as au, type OtherBrandHit as av, type OtherBrandProfile as aw, type OutreachHit as ax, PACE_CONTENT_BANDS as ay, PACE_FORMAT_BANDS as az, bestViewerLine as b, type SocialVideoTiming as b$, type PreflightCheckResult as b0, type PreflightChecklistRow as b1, type PreflightChecklistSummary as b2, type PreflightDirective as b3, type PreflightFailure as b4, type PreflightFixGapsOutcome as b5, type PreflightGate as b6, type PreflightGenerator as b7, type PreflightGroup as b8, type PreflightImageFacts as b9, type PreflightStepResult as bA, type PreflightSummary as bB, type PreflightTarget as bC, type PreflightUnsupported as bD, REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND as bE, SCREENSHOT_MIN_FEED_TEXT_PX as bF, SHORT_MAX_SECONDS as bG, SHORT_MAX_WORDS_PER_SECOND as bH, SHORT_MIN_SCENE_SECONDS as bI, SHORT_MIN_SECONDS as bJ, SHORT_SCRIPT_HOW_TO_PASS as bK, SHORT_SCRIPT_RETRY_STEPS as bL, SHORT_SCRIPT_WORDS as bM, SHORT_TARGET_SECONDS as bN, SHORT_VOICE_CHARS as bO, SOCIAL_CONTENT_TYPES as bP, SOCIAL_PREFLIGHT_CHECKS as bQ, STILL_CROPPED_MESSAGE as bR, STILL_UNVERIFIED_MESSAGE as bS, type ShortPaceInput as bT, type ShortPaceVerdict as bU, type SocialContentType as bV, type SocialImageColorFact as bW, type SocialPreflightSibling as bX, type SocialPreflightStage as bY, type SocialQueuedCaption as bZ, type SocialScreenshotTextFact as b_, type PreflightImageSubject as ba, type PreflightItemNotify as bb, type PreflightJob as bc, type PreflightJobOptions as bd, type PreflightJobResult as be, type PreflightJobStore as bf, type PreflightKind as bg, type PreflightLadderStep as bh, type PreflightOverride as bi, type PreflightPicture as bj, type PreflightRegenerate as bk, type PreflightRegenerateResult as bl, type PreflightRegistry as bm, type PreflightRegistryOptions as bn, type PreflightRequirement as bo, type PreflightRetryLine as bp, type PreflightRetryOptions as bq, type PreflightRetryResult as br, type PreflightReviewItem as bs, type PreflightRowState as bt, type PreflightRunOptions as bu, type PreflightRunResult as bv, type PreflightSkippedStep as bw, type PreflightStatus as bx, type PreflightStepApplied as by, type PreflightStepOptions as bz, capabilitiesForBrand as c, copyStems as c$, type StillFitMark as c0, type StoredVideoShake as c1, VIDEO_FILE_BOUND_STAMPS as c2, VIDEO_SHAKE_MAX_PX as c3, VISUAL_PREFLIGHT_CHECKS as c4, type VoicePaceInput as c5, type VoicePaceVerdict as c6, WRITING_DIRECTIVE as c7, WRITING_JOBS_SQL as c8, WRITING_JOBS_TABLE as c9, assertPreflightCheck as cA, bannedWordsCheck as cB, brandFitCheck as cC, brandPaletteCheck as cD, brokenCopyCheck as cE, brokenCopyProblems as cF, buildPreflightChecklist as cG, buildPreflightRecord as cH, cannedHookCheck as cI, captionOpeningLine as cJ, captionRequiredCheck as cK, catalogCopyCheck as cL, catalogEntryApplies as cM, catalogRequirements as cN, channelAllowedCheck as cO, channelAspectCheck as cP, channelPolicyCheck as cQ, checkAvSync as cR, checkCaptionsSafeZone as cS, checkCropUpscale as cT, checkFeaturesDelivered as cU, checkOutputResolution as cV, checklistReadinessProblems as cW, codeFixKeepsBodyCheck as cX, coerceModelQaResult as cY, contentTypeOfMeta as cZ, copySentences as c_, WRITING_RECIPIENT_CHECKS as ca, type WritingBanPattern as cb, type WritingBannedHit as cc, type WritingBrandRules as cd, type WritingCheckScope as ce, type WritingCompliance as cf, type WritingDraft as cg, type WritingFacts as ch, type WritingHooks as ci, type WritingJobItem as cj, type WritingJobRunOptions as ck, type WritingJobsDb as cl, type WritingLinkStatus as cm, type WritingPreflightInput as cn, type WritingQueueResult as co, type WritingRecipient as cp, type WritingRewriteRequest as cq, type WritingStage as cr, addOutreachSignOff as cs, aiImageRecorded as ct, altTextFrom as cu, announcePreflight as cv, appendOutreachSignature as cw, appendPreflightCauseAttempts as cx, applyWritingDirectives as cy, askHookCaller as cz, capabilitiesForBrandKey as d, isShortVideo as d$, countScriptWords as d0, createModelQaCache as d1, createPreflightRegistry as d2, currentUiCheck as d3, dedupeHashtags as d4, deltaE as d5, directivesKey as d6, dropHtmlPicture as d7, dropMarkdownPicture as d8, dropSentences as d9, gbpHashtagReason as dA, geminiGenerateCaller as dB, geminiQaApiKey as dC, groupPreflightRows as dD, hasOutreachSignOff as dE, hashtagDuplicates as dF, hashtagDuplicatesCheck as dG, hashtagsIn as dH, hexToRgb as dI, htmlPictures as dJ, imageCaptionCheck as dK, imageColorStats as dL, imageExactSizeCheck as dM, imageFramedStillCheck as dN, imageGalleryConfirmedCheck as dO, imageMatchesCaptionCheck as dP, imageNoBannedNamesCheck as dQ, imageNoPeopleCheck as dR, imagePreflightChecks as dS, imageRequiredForFeedCheck as dT, imageSizeFromBytes as dU, imageSourceProblem as dV, instagramFramingCheck as dW, isGoneLink as dX, isMediaContentType as dY, isScreenshotImage as dZ, isScreenshotStill as d_, dropSentencesWith as da, duplicateCaptionCheck as db, duplicateCaptionIds as dc, emojiPolicyCheck as dd, estimateSpokenSeconds as de, estimateTextLineHeightPx as df, evaluatePreflightChecks as dg, feedTextHeightPx as dh, fillMergeTagFallbacks as di, findBannedWords as dj, findCatalogCopy as dk, findComingSoonClaims as dl, findDoubledWords as dm, findEmoji as dn, findFirstPersonPlural as dp, findOtherBrandLines as dq, findPlaceholderOpener as dr, findPlaceholderValues as ds, findTrackingClaims as dt, findUnresolvedMergeTags as du, findWritingTermHits as dv, formatPreflightCauseLine as dw, framedStillCheck as dx, galleryConfirmedCheck as dy, galleryPickConfirmed as dz, capabilityBrandForWorkspace as e, queuePreflightJob as e$, isUnapprovedVideoUrl as e0, kitViewerLinesOf as e1, linkUtmCheck as e2, longScriptGateFor as e3, longScriptRetrySteps as e4, markdownPictures as e5, marketingBanCheck as e6, measuredVsLimit as e7, memoryWritingJobsDb as e8, mergePreflightCauses as e9, pictureSubject as eA, postBrandCapabilities as eB, postPaceBand as eC, preflightCatalog as eD, preflightCausesFromAttempts as eE, preflightChecklistSummary as eF, preflightFixGaps as eG, preflightGate as eH, preflightGeneratorKey as eI, preflightGroupOf as eJ, preflightHash as eK, preflightJobWaiting as eL, preflightNow as eM, preflightRetryHistory as eN, preflightSourceApplies as eO, preflightSourceNotApplicableReason as eP, preflightSummary as eQ, previousForCauses as eR, probeImage as eS, probeImages as eT, probeWritingImages as eU, probeWritingLinks as eV, productFactsCheck as eW, publicFetchCheck as eX, publicPathCheck as eY, publishNoDuplicateCheck as eZ, publishPlatformIdCheck as e_, minDurationCheck as ea, modelQaCacheKey as eb, modelQaFalsePositiveBody as ec, modelQaFalsePositiveCodes as ed, modelQaJson as ee, modelQaResult as ef, modelQaTries as eg, newPreflightJob as eh, nextDirectives as ei, noEmojiChannelsOf as ej, normalizeQueuedCaption as ek, onePerDayCheck as el, openingIsQuestion as em, openingQuestionCheck as en, openingSubstanceCheck as eo, openingSubstanceProblems as ep, otherBrandLineCheck as eq, otherBrandProfilesFor as er, otherBrandStems as es, otherBrandUnits as et, outreachCopyChecks as eu, outreachSignerName as ev, overridePreflight as ew, paceOverLimitText as ex, paletteProblem as ey, parseModelQaBooleans as ez, capabilityTopic as f, unitCarriesLine as f$, queueWritingJob as f0, readPngText as f1, readPreflightCauses as f2, readPreflightJob as f3, readPreflightRecord as f4, readStillFit as f5, readWritingJob as f6, readableWritingText as f7, rebindVideoFileStamps as f8, rebindVideoFileStampsSql as f9, sha256Hex as fA, shakeCheck as fB, sharedVideoCheck as fC, shortPaceVerdict as fD, shortScriptFits as fE, shortScriptGate as fF, shortScriptGateFor as fG, shortenOutreachSubject as fH, socialContentTypeOf as fI, socialDeclaredMediaKind as fJ, socialPostIsShort as fK, socialPostPaceBand as fL, socialPostScriptWordTarget as fM, socialPreflightKind as fN, socialPreflightRegistry as fO, splitOutreachFooter as fP, stampedPaceSplit as fQ, stampedVideoTiming as fR, stepPreflightJob as fS, stillFramingProblem as fT, stripEmoji as fU, summarizePreflightCauses as fV, sweepPreflightJobs as fW, sweepWritingJobs as fX, targetMatchesPostCheck as fY, thumbnailSizeCheck as fZ, toFirstPersonSingular as f_, renderOutreachFallbacks as fa, renderPreflightMarkdown as fb, renderVersionCheck as fc, repairDoubledWords as fd, repairPlaceholderOpener as fe, repairPlaceholderValues as ff, replaceWritingDashes as fg, republishNoDuplicateRefusal as fh, retiredUiMatch as fi, reviewItemLines as fj, rewriteCatalogCopy as fk, rgbToHex as fl, runModelQaTries as fm, runPreflight as fn, runPreflightJob as fo, runPreflightWithRetries as fp, runWritingJobs as fq, safeCauseInputs as fr, safeCauseMeasured as fs, safePreflightText as ft, sceneReadableCheck as fu, screenshotInFrameCheck as fv, screenshotReadableCheck as fw, scriptWordTarget as fx, setHtmlPictureAlt as fy, setMarkdownPictureAlt as fz, findCapabilityByTopic as g, videoShakeFor as g0, videoShakeMessage as g1, viewerLineAsSentence as g2, voiceDontTerms as g3, voicePaceBand as g4, voicePaceCheck as g5, voicePaceHookMax as g6, voicePaceVerdict as g7, voiceoverScriptOf as g8, waitingWritingJobs as g9, gatherSocialPreflightFacts as gA, gatherVideoTiming as gB, instagramFramingProblem as gC, measureMinSceneSec as gD, measureVideoFile as gE, measureVoicePace as gF, minSceneFromCuts as gG, runMediaTool as gH, socialMediaPublishCheck as gI, socialMediaPublishHoldReason as gJ, voicePaceFromWords as gK, whyFailedText as ga, withModelQaTimeout as gb, withPngText as gc, withWriterHook as gd, writerHookOf as ge, writingBanFromPatterns as gf, writingCauseInputs as gg, writingDirectiveSupported as gh, writingFixGaps as gi, writingImageChecks as gj, writingImageSubjects as gk, writingJobsReady as gl, writingLinkWarnings as gm, writingLinks as gn, writingOrigin as go, writingPictures as gp, writingPreflightChecks as gq, writingPreflightFingerprint as gr, writingPreflightRegistry as gs, writingRewriteLines as gt, youtubeTitleCheck as gu, type SocialFactProbes as gv, type SocialVideoFile as gw, type VoicePaceMeasure as gx, WHISPER_MODEL as gy, gatherInstagramFraming as gz, preferCapabilityOfferUrls as h, isPageOrRouteLabel as i, type SocialCurrentUi as j, type SocialDemoScreenshots as k, type SocialImageVision as l, type ShortScriptGate as m, type PreflightRecord as n, type SocialPreflightPost as o, pageRouteCapabilityTitles as p, type PreflightCheck as q, type SocialPreflightInput as r, type SocialCheck as s, type SocialPreflightFacts as t, type SocialPreflightBrand as u, AF_END_CARD_SEC as v, AF_EXPECTED_VERTICAL as w, AF_LOUDNORM as x, AF_MAX_UPSCALE_RATIO as y, AF_NAME_BAR_BOTTOM_SHARE as z };
