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

export { type StoredVideoShake as S, VIDEO_SHAKE_MAX_PX as V, videoShakeMessage as a, videoShakeFor as v };
