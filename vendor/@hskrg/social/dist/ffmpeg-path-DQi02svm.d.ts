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

export { ensureFfmpegPath as e, ffmpegAvailable as f, resolveFfmpegPath as r };
