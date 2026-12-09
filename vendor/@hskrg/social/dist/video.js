import {
  VERTICAL_UI_VIEWPORT,
  assignBeatTimestamps,
  burnCaptionOnStill,
  burnCtaBannerOnStill,
  captionFromLine,
  captionSafeBottomPx,
  focusTransformForBox,
  logVideoBeatManifest,
  planVideoBeats,
  renderCaptionOverlayPng,
  renderCtaBannerOnStill,
  shortOfferLabel,
  splitCopyLines,
  spokenClauseForBeat,
  verbatimClause,
  voiceoverFromBeats
} from "./chunk-BQLV44BU.js";
import {
  frameShift,
  measureVideoShake,
  measureVideoShakeBytes,
  parseVideoSize,
  shakeFromGrayFrames,
  shakeFromShifts
} from "./chunk-F4VNMWBX.js";
import {
  expandLongFormVoiceover,
  lengthenShortVoiceover,
  longFormWordTarget
} from "./chunk-TDXGAGMQ.js";
import {
  ensureVoiceoverEndsWithCta,
  videoCtaOverlayText,
  videoCtaPillText,
  wrapCtaOverlayLines
} from "./chunk-KKGRVQ5E.js";
import {
  ensureFfmpegPath,
  ffmpegAvailable,
  resolveFfmpegPath
} from "./chunk-YKQB2PL4.js";
import {
  measureVideoFile
} from "./chunk-5HFSGF56.js";
import "./chunk-4WRNYAFL.js";
import "./chunk-N6E3ZEBT.js";
import {
  assertSocialProductionEnabled
} from "./chunk-TYLEMFN3.js";
import {
  APPROVED_VIDEO_PREFIX,
  SOCIAL_PACKAGE_VERSION,
  SOCIAL_VIDEO_RENDER_VERSION,
  UNAPPROVED_VIDEO_PREFIX,
  UNAPPROVED_VIDEO_RETENTION_MS,
  approvedVideoKey,
  moveVideoToApprovedPrefix,
  platformRenderSourceMeta,
  rewriteVideoUrl,
  unapprovedVideoKeysToDelete,
  videoObjectKey
} from "./chunk-PJKTVM23.js";
import {
  VIDEO_SHAKE_MAX_PX,
  videoShakeMessage
} from "./chunk-ZNYEEUKC.js";
import {
  AF_PANEL_MAX_UPSCALE,
  EDGE_CLIP_MAX_ROWS,
  EDGE_STEP,
  KEN_BURNS_SUPERSAMPLE,
  LEGIBILITY_FRAME,
  LONG_SCRIPT_WORDS,
  LONG_TARGET_SECONDS,
  MAX_PANEL_UPSCALE,
  MIN_TEXT_PX_AT_1080,
  NATURAL_WORDS_PER_SECOND,
  PACE_CONTENT_BANDS,
  PACE_FORMAT_BANDS,
  PACE_HOOK_MAX_WPS,
  PACE_HOOK_SECONDS,
  PANEL_FULL_WIDTH_MIN_CROP,
  PANEL_MAX_FILL,
  PANEL_TARGET_TEXT_PX_AT_1080,
  SHORT_MAX_SECONDS,
  SHORT_MAX_WORDS_PER_SECOND,
  SHORT_MIN_CONTENT_SHARE,
  SHORT_MIN_SCENE_SECONDS,
  SHORT_MIN_SECONDS,
  SHORT_SCRIPT_HOW_TO_PASS,
  SHORT_SCRIPT_RETRY_STEPS,
  SHORT_SCRIPT_WORDS,
  SHORT_TARGET_SECONDS,
  SHORT_VOICE_CHARS,
  SOCIAL_BODY_SECONDS,
  SOCIAL_CONTENT_TYPES,
  SOCIAL_CTA_END_SECONDS,
  SOCIAL_HOOK_SECONDS,
  SOCIAL_VIDEO_END_BUFFER_SECONDS,
  SOCIAL_VIDEO_HEIGHT,
  SOCIAL_VIDEO_LAYOUTS,
  SOCIAL_VIDEO_WIDTH,
  TEXT_RUN_TO_FONT,
  UI_BODY_TEXT_CSS_PX,
  UI_FOCAL_Y,
  UI_GUTTER_FRACTION,
  UI_PAN_START,
  UI_PAN_TRAVEL,
  UI_STILL_CAPTURE_VIEWPORT,
  UI_STILL_ZOOM_END,
  VOICEOVER_PAUSE_COMMA_MS,
  VOICEOVER_PAUSE_SENTENCE_MS,
  buildEdgeIndex,
  captionCuesFromVoiceover,
  captionsFromSpokenVoiceover,
  chunkCaptionLine,
  containCropPanel,
  contentTypeOfMeta,
  countScriptWords,
  coverCropPanel,
  crispTextRows,
  edgeRowsAtCut,
  estimateSpokenSeconds,
  imageSizeFromBytes,
  inferUiPixelRatio,
  injectSsmlBreaksEscaped,
  isShortVideo,
  longScriptGateFor,
  longScriptRetrySteps,
  measureCrispText,
  measureSmallText,
  paceOverLimitText,
  panelCropPanel,
  panelFitWidth,
  panelTextPx,
  parseFfmpegVideoSize,
  placementScale,
  planVerticalSource,
  postPaceBand,
  renderFeatureSummary,
  resolveCtaEndSeconds,
  resolveSocialVideoLayout,
  resolveSocialVideoTimeline,
  scaleCropFilter,
  sceneCropPanel,
  scriptWordTarget,
  shortLegibilityFacts,
  shortLegibilityProblem,
  shortPaceVerdict,
  shortScriptFits,
  shortScriptGate,
  shortScriptGateFor,
  snapPanelToTextGaps,
  socialContentTypeOf,
  splitVoiceoverPhrases,
  textClippedAtEdges,
  textLineRuns,
  textPxAt1080,
  uiStillPanOffsets,
  voicePaceBand,
  voicePaceHookMax,
  voicePaceVerdict,
  voiceoverScriptOf,
  withEndCardText,
  wordGapPx
} from "./chunk-H4H2ET7G.js";
import {
  findBannedPavilionMarketingTerms,
  isPavilionDemoTenantHost
} from "./chunk-WPTYTXJM.js";
import {
  brandDisplayName,
  ffmpegConformArgs
} from "./chunk-VWYTJOEE.js";
import "./chunk-OFA4A62T.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/video/generating-lock.ts
var SOCIAL_VIDEO_GENERATING_STALE_MS = 5 * 60 * 1e3;
function isSocialVideoGeneratingBusy(aiMeta, now = Date.now()) {
  if (!aiMeta || aiMeta.videoGenerating !== true) return false;
  const raw = aiMeta.videoGeneratingStartedAt;
  const started = typeof raw === "string" ? Date.parse(raw) : NaN;
  if (!Number.isFinite(started)) return false;
  return now - started < SOCIAL_VIDEO_GENERATING_STALE_MS;
}
function markSocialVideoGenerating(aiMeta, now = /* @__PURE__ */ new Date()) {
  const next = __spreadProps(__spreadValues({}, aiMeta || {}), {
    videoGenerating: true,
    videoGeneratingStartedAt: now.toISOString()
  });
  delete next.videoError;
  delete next.videoDurationMs;
  delete next.videoGeneratedAt;
  delete next.videoAspectRatio;
  delete next.videoWidth;
  delete next.videoHeight;
  delete next.videoEndCard;
  delete next.videoStretched;
  delete next.videoVoiceoverSeconds;
  return next;
}

// src/video/duration-band.ts
function isLongForm(input) {
  if (input.aspectRatio === "16:9") return true;
  if (input.aspectRatio === "9:16") return false;
  if (input.videoForm === "long") return true;
  if (input.videoForm === "short") return false;
  return (input.format || "").toLowerCase() === "video";
}
function isShortForm(input) {
  if (input.aspectRatio === "9:16") return true;
  if (input.videoForm === "short") return true;
  if (input.aspectRatio === "16:9" || input.videoForm === "long") return false;
  const f = (input.format || "").toLowerCase();
  return f === "short" || f === "reel";
}
function socialVideoDurationIssue(input) {
  if (typeof input.durationMs !== "number" || !Number.isFinite(input.durationMs)) return null;
  const sec2 = input.durationMs / 1e3;
  if (isLongForm(input)) {
    if (sec2 < 55) {
      return `Long-form cut is only ${sec2.toFixed(1)}s. Need 60 to 90s. Generate video again (do not Approve).`;
    }
    if (sec2 > 95) {
      return `Long-form cut is ${sec2.toFixed(1)}s. Cap is about 90s. Generate video again (do not Approve).`;
    }
    return null;
  }
  if (isShortForm(input)) {
    if (sec2 < SHORT_MIN_SECONDS) {
      return `Short cut is only ${sec2.toFixed(1)}s. Need 30 to 45s (at least ${SHORT_MIN_SECONDS}s) at a natural pace: lengthen the script to 70 to 110 words, then Generate video again (do not Approve).`;
    }
    if (sec2 > SHORT_MAX_SECONDS + 2) {
      return `Short cut is ${sec2.toFixed(1)}s. Need 30 to 45s (max ${SHORT_MAX_SECONDS}s). Generate video again (do not Approve).`;
    }
    return null;
  }
  return null;
}
function assertRenderedDurationBand(aspect, durationMs) {
  const issue = socialVideoDurationIssue({
    durationMs,
    aspectRatio: aspect === "16:9" || aspect === "9:16" ? aspect : aspect || null
  });
  if (issue) throw new Error(issue);
}

// src/video/pending-generate.ts
var OVERNIGHT_VIDEO_MAX_FAILURES = 3;
function isResumableVideoTimeout(message) {
  const m = String(message || "");
  return /generate video timed out/i.test(m) || /generate video hit the time limit/i.test(m) || /voice synthesis timed out/i.test(m) || /hskrg platform tts timed out/i.test(m) || /platform tts timed out/i.test(m) || /timed out after \d+s/i.test(m);
}
function postNeedsVideoGenerate(post) {
  var _a, _b, _c, _d;
  if (post.status !== "draft" && post.status !== "failed") return false;
  if (post.videoUrl) return false;
  if (((_c = (_b = (_a = post.ai) == null ? void 0 : _a.post) == null ? void 0 : _b.visual) == null ? void 0 : _c.type) !== "video") return false;
  if (((_d = post.ai) == null ? void 0 : _d.videoGenerating) === true) return false;
  return true;
}
function overnightGenerateFailureCount(ai) {
  const raw = ai && typeof ai === "object" && "overnightGenerateFailures" in ai ? ai.overnightGenerateFailures : void 0;
  const n = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}
function overnightGenerateExhausted(ai) {
  return overnightGenerateFailureCount(ai) >= OVERNIGHT_VIDEO_MAX_FAILURES;
}
function recordOvernightGenerateFailure(aiMeta, message) {
  const videoError = message || "Generate video failed";
  if (isResumableVideoTimeout(videoError)) {
    const next2 = __spreadProps(__spreadValues({}, aiMeta || {}), {
      videoGenerating: false,
      videoError
    });
    delete next2.videoGeneratingStartedAt;
    return next2;
  }
  const prev = overnightGenerateFailureCount(aiMeta);
  const next = __spreadProps(__spreadValues({}, aiMeta || {}), {
    overnightGenerateFailures: prev + 1,
    videoGenerating: false,
    videoError
  });
  delete next.videoGeneratingStartedAt;
  return next;
}
function clearOvernightGenerateFailures(aiMeta) {
  const next = __spreadValues({}, aiMeta || {});
  delete next.overnightGenerateFailures;
  delete next.videoError;
  delete next.videoGenerating;
  delete next.videoGeneratingStartedAt;
  return next;
}
function postsNeedingVideoGenerate(posts) {
  var _a;
  const rank = (p) => {
    const ch = (p.channel || "").toLowerCase();
    if (ch.includes("youtube")) return 0;
    if (ch.includes("instagram")) return 1;
    if (ch.includes("tiktok")) return 2;
    return 3;
  };
  const candidates = posts.filter(postNeedsVideoGenerate).sort((a, b) => {
    const byRank = rank(a) - rank(b);
    if (byRank) return byRank;
    return String(a.scheduledAt || "").localeCompare(String(b.scheduledAt || ""));
  });
  const seenGroups = /* @__PURE__ */ new Set();
  const out = [];
  for (const p of candidates) {
    const gid = typeof ((_a = p.ai) == null ? void 0 : _a.videoGroupId) === "string" ? p.ai.videoGroupId.trim() : "";
    if (gid) {
      if (seenGroups.has(gid)) continue;
      seenGroups.add(gid);
    }
    out.push(p);
  }
  return out;
}
function postsNeedingOvernightVideoGenerate(posts) {
  return postsNeedingVideoGenerate(posts).filter((p) => !overnightGenerateExhausted(p.ai));
}
function shouldOvernightFillVideoSlots(pendingGenerateCount) {
  return pendingGenerateCount <= 0;
}

// src/video/compositor.ts
import { mkdir as mkdir2, readFile as readFile2, rm as rm2, writeFile as writeFile2 } from "fs/promises";
import { join as join2 } from "path";
import { tmpdir as tmpdir2 } from "os";
import { createHash, randomUUID as randomUUID2 } from "crypto";
import { spawn, spawnSync as spawnSync2 } from "child_process";

// src/video/assemble.ts
import { mkdir, readFile, rm, unlink, writeFile } from "fs/promises";
import { join } from "path";
import { tmpdir } from "os";
import { randomUUID } from "crypto";
import { spawnSync } from "child_process";
var TWO_STILL_ZOOM = { hook: 1.12, body: 1.18, cta: 1 };
function escapeDrawtext(text) {
  return (text || "").replace(/\r?\n/g, " ").replace(/\\/g, "\\\\").replace(/:/g, "\\:").replace(/'/g, "\\'").replace(/%/g, "\\%").trim().slice(0, 120);
}
function probeMediaDurationSeconds(ffmpegPath, filePath) {
  const run = spawnSync(
    /*turbopackIgnore: true*/
    ffmpegPath,
    ["-i", filePath],
    { encoding: "utf8" }
  );
  const text = `${run.stderr || ""}${run.stdout || ""}`;
  const m = text.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!m) return 0;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
}
function atempoChain(rate) {
  if (!Number.isFinite(rate) || rate <= 0) return "atempo=1";
  const parts = [];
  let r = rate;
  while (r < 0.5 - 1e-9) {
    parts.push("atempo=0.5");
    r /= 0.5;
  }
  while (r > 2 + 1e-9) {
    parts.push("atempo=2.0");
    r /= 2;
  }
  if (Math.abs(r - 1) > 1e-3) parts.push(`atempo=${Number(r.toFixed(4))}`);
  return parts.length ? parts.join(",") : "atempo=1";
}
function buildVerticalFilterGraph(opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  void opts.captions;
  void opts.padShortVoiceover;
  const w = (_a = opts.width) != null ? _a : SOCIAL_VIDEO_WIDTH;
  const h = (_b = opts.height) != null ? _b : SOCIAL_VIDEO_HEIGHT;
  const cta = opts.ctaEndSeconds && opts.ctaEndSeconds > 0 ? opts.ctaEndSeconds : 0;
  const total = opts.hookSeconds + opts.bodySeconds + cta;
  const vo = opts.voiceoverSeconds != null && Number.isFinite(opts.voiceoverSeconds) ? Math.max(0, opts.voiceoverSeconds) : total;
  const fps = w >= 1280 && h <= 720 ? 24 : 30;
  const pan = (idx, seconds, zoom, range = [0, 1]) => {
    const K = KEN_BURNS_SUPERSAMPLE;
    const overW = Math.round(w * zoom) * K;
    const overH = Math.round(h * zoom) * K;
    const dur = Math.max(0.1, seconds);
    return `[${idx}:v]scale=${overW}:${overH}:force_original_aspect_ratio=increase,format=yuv420p,crop=${w * K}:${h * K}:x='max(0\\,min(iw-ow\\,(iw-ow)*(${range[0]}+${(range[1] - range[0]).toFixed(4)}*t/${dur})))':y='(ih-oh)/2',scale=${w}:${h}:flags=area,setsar=1,fps=${fps},trim=duration=${dur},setpts=PTS-STARTPTS[v${idx}]`;
  };
  const audioIdx = cta > 0 ? 3 : 2;
  let audio;
  if (vo > 0 && vo < total - 0.05) {
    audio = `[${audioIdx}:a]aresample=44100,asetpts=PTS-STARTPTS,apad=whole_dur=${total}[aout]`;
  } else if (vo > total + 0.05) {
    audio = `[${audioIdx}:a]aresample=44100,atrim=0:${total},asetpts=PTS-STARTPTS[aout]`;
  } else {
    audio = `[${audioIdx}:a]aresample=44100,asetpts=PTS-STARTPTS[aout]`;
  }
  const parts = [pan(0, opts.hookSeconds, (_d = (_c = opts.zooms) == null ? void 0 : _c.hook) != null ? _d : TWO_STILL_ZOOM.hook, (_e = opts.pans) == null ? void 0 : _e.hook), pan(1, opts.bodySeconds, (_g = (_f = opts.zooms) == null ? void 0 : _f.body) != null ? _g : TWO_STILL_ZOOM.body, (_h = opts.pans) == null ? void 0 : _h.body)];
  const cues = opts.captionCues || [];
  const baseLabel = cues.length ? "vbase" : "vout";
  if (cta > 0) {
    parts.push(pan(2, cta, TWO_STILL_ZOOM.cta), `[v0][v1][v2]concat=n=3:v=1:a=0[${baseLabel}]`);
  } else {
    parts.push(`[v0][v1]concat=n=2:v=1:a=0[${baseLabel}]`);
  }
  if (cues.length) {
    let prev = baseLabel;
    for (let i = 0; i < cues.length; i++) {
      const inputIdx = audioIdx + 1 + i;
      const cueLabel = `c${i}`;
      const outLabel = i === cues.length - 1 ? "vout" : `vo${i}`;
      const start = Math.max(0, cues[i].startSec);
      const end = Math.max(start + 0.05, cues[i].endSec);
      parts.push(
        `[${inputIdx}:v]format=rgba,setpts=PTS-STARTPTS[${cueLabel}]`,
        `[${prev}][${cueLabel}]overlay=0:0:enable='between(t\\,${start}\\,${end})'[${outLabel}]`
      );
      prev = outLabel;
    }
  }
  parts.push(audio);
  return parts.join(";");
}
async function assembleVerticalVideo(input) {
  var _a, _b, _c, _d, _e;
  if (!((_a = input.hookStill) == null ? void 0 : _a.length)) throw new Error("hookStill is required");
  if (!((_b = input.bodyStill) == null ? void 0 : _b.length)) throw new Error("bodyStill is required");
  if (!((_c = input.voiceoverMp3) == null ? void 0 : _c.length)) throw new Error("voiceoverMp3 is required");
  const workDir = input.workDir || join(tmpdir(), `hskrg-social-vid-${randomUUID().slice(0, 8)}`);
  await mkdir(workDir, { recursive: true });
  const layout = resolveSocialVideoLayout(input.aspectRatio);
  const ctaText = (input.ctaOverlayText || "").trim();
  const hookPath = join(workDir, "hook.png");
  const bodyPath = join(workDir, "body.png");
  const ctaPath = join(workDir, "cta.png");
  const audioPath = join(workDir, "voice.mp3");
  const outPath = join(workDir, "out.mp4");
  await writeFile(hookPath, input.hookStill);
  await writeFile(bodyPath, input.bodyStill);
  await unlink(audioPath).catch(() => void 0);
  await writeFile(audioPath, input.voiceoverMp3);
  const ffmpegPath = await ensureFfmpegPath();
  const voSeconds = probeMediaDurationSeconds(ffmpegPath, audioPath);
  const stillGeom = layout.id === "9:16" ? { hook: stillText(ffmpegPath, hookPath, input.hookStill), body: stillText(ffmpegPath, bodyPath, input.bodyStill) } : null;
  let timeline;
  if (input.hookSeconds != null && input.bodySeconds != null) {
    const total = input.hookSeconds + input.bodySeconds;
    timeline = resolveSocialVideoTimeline({
      aspectRatio: input.aspectRatio,
      voiceoverSeconds: voSeconds,
      totalSeconds: total,
      padShortVoiceover: input.padShortVoiceover
    });
    timeline = __spreadProps(__spreadValues({}, timeline), {
      hookSeconds: input.hookSeconds,
      bodySeconds: input.bodySeconds,
      ctaEndSeconds: 0,
      totalSeconds: Math.round((input.hookSeconds + input.bodySeconds) * 10) / 10
    });
  } else {
    timeline = resolveSocialVideoTimeline({
      aspectRatio: input.aspectRatio,
      voiceoverSeconds: voSeconds,
      padShortVoiceover: input.padShortVoiceover
    });
  }
  if (!ctaText) {
    timeline = __spreadProps(__spreadValues({}, timeline), {
      bodySeconds: Math.round((timeline.totalSeconds - timeline.hookSeconds) * 10) / 10,
      ctaEndSeconds: 0
    });
  }
  let ctaBanner = null;
  if (timeline.ctaEndSeconds > 0 && ctaText) {
    const drawnCta = await renderCtaBannerOnStill(input.bodyStill, {
      ctaText,
      accentColor: input.accentColor || void 0,
      // Tap / publish uses post.linkUrl. Do not burn the URL into the end card.
      width: layout.width,
      height: layout.height
    });
    ctaBanner = drawnCta.banner;
    await writeFile(ctaPath, drawnCta.bytes);
  }
  const shown = stillGeom ? twoStillShowings(stillGeom, { width: timeline.width, height: timeline.height, outScale: layout.outputWidth / layout.width, endCard: timeline.ctaEndSeconds > 0 && Boolean(ctaText) }) : null;
  const filter = buildVerticalFilterGraph(__spreadProps(__spreadValues({}, shown ? { pans: shown.pans, zooms: shown.zooms } : {}), {
    captions: "",
    hookSeconds: timeline.hookSeconds,
    bodySeconds: timeline.bodySeconds,
    ctaEndSeconds: timeline.ctaEndSeconds,
    width: timeline.width,
    height: timeline.height,
    voiceoverSeconds: timeline.voiceoverSeconds,
    padShortVoiceover: Boolean(input.padShortVoiceover || timeline.padded && !timeline.stretched),
    captionCues: []
  }));
  let ffmpeg;
  try {
    const mod = await import("fluent-ffmpeg");
    ffmpeg = typeof mod === "function" ? mod : mod.default;
    if (typeof ffmpeg !== "function") throw new Error("fluent-ffmpeg export missing");
  } catch (err) {
    throw new Error(
      `fluent-ffmpeg is required for video assemble. Install it as a peer of @hskrg/social. ${err instanceof Error ? err.message : ""}`.trim()
    );
  }
  await new Promise((resolve, reject) => {
    var _a2, _b2;
    if ((_a2 = input.signal) == null ? void 0 : _a2.aborted) {
      reject(new Error("Generate video timed out. Try again, or use a shorter voiceover."));
      return;
    }
    const cmd = ffmpeg();
    cmd.setFfmpegPath(ffmpegPath);
    const onAbort = () => {
      try {
        cmd.kill("SIGKILL");
      } catch (e) {
      }
      reject(new Error("Generate video timed out. Try again, or use a shorter voiceover."));
    };
    (_b2 = input.signal) == null ? void 0 : _b2.addEventListener("abort", onAbort, { once: true });
    const rate = String(layout.width >= 1280 && layout.height <= 720 ? 24 : 30);
    cmd.input(hookPath).inputOptions(["-framerate", rate, "-loop", "1", "-t", String(timeline.hookSeconds)]).input(bodyPath).inputOptions(["-framerate", rate, "-loop", "1", "-t", String(timeline.bodySeconds)]);
    if (timeline.ctaEndSeconds > 0 && ctaText) {
      cmd.input(ctaPath).inputOptions(["-framerate", rate, "-loop", "1", "-t", String(timeline.ctaEndSeconds)]);
    }
    cmd.input(audioPath);
    cmd.complexFilter(filter).outputOptions([
      "-map",
      "[vout]",
      "-map",
      "[aout]",
      "-c:v",
      "libx264",
      "-preset",
      layout.id === "16:9" ? "ultrafast" : "veryfast",
      "-crf",
      layout.id === "16:9" ? "28" : "23",
      "-tune",
      "stillimage",
      "-pix_fmt",
      "yuv420p",
      "-c:a",
      "aac",
      "-ar",
      "44100",
      "-b:a",
      layout.id === "16:9" ? "128k" : "192k",
      // Match the resolved timeline (VO length after layout floor/cap).
      "-t",
      String(timeline.totalSeconds),
      "-movflags",
      "+faststart"
    ]).output(outPath).on("end", () => {
      var _a3;
      (_a3 = input.signal) == null ? void 0 : _a3.removeEventListener("abort", onAbort);
      resolve();
    }).on("error", (err) => {
      var _a3;
      (_a3 = input.signal) == null ? void 0 : _a3.removeEventListener("abort", onAbort);
      reject(err);
    }).run();
  });
  const bytes = await readFile(outPath);
  if (!bytes.length) throw new Error("FFmpeg produced an empty mp4");
  if (!input.keepWorkDir && !input.workDir) {
    await rm(workDir, { recursive: true, force: true }).catch(() => void 0);
  }
  const frame = { width: timeline.width, height: timeline.height };
  const outScale = layout.outputWidth / layout.width;
  const crops = [];
  const hookSize = imageSizeFromBytes(input.hookStill);
  const bodySize = imageSizeFromBytes(input.bodyStill);
  if (hookSize) crops.push(coverCropPanel(hookSize, frame, { zoom: (_d = shown == null ? void 0 : shown.zooms.hook) != null ? _d : TWO_STILL_ZOOM.hook, outScale, label: "hook" }));
  if (bodySize) crops.push(coverCropPanel(bodySize, frame, { zoom: (_e = shown == null ? void 0 : shown.zooms.body) != null ? _e : TWO_STILL_ZOOM.body, outScale, label: "body" }));
  if (timeline.ctaEndSeconds > 0 && ctaText) crops.push(coverCropPanel(frame, frame, { zoom: TWO_STILL_ZOOM.cta, outScale, label: "end card" }));
  let legibilityFacts;
  if (shown) {
    const texts = shown.texts;
    const total = timeline.totalSeconds > 0 ? timeline.totalSeconds : 0;
    const body = Math.round(timeline.bodySeconds * 100) / 100;
    legibilityFacts = { scenes: 1, dropped: 0, contentSeconds: body, contentShare: total > 0 ? Math.round(body / total * 1e3) / 1e3 : 0, minTextPx: texts.length ? Math.min(...texts) : null };
    const planned = timeline.ctaEndSeconds > 0 && Boolean(ctaText);
    const banner = planned ? ctaBanner : null;
    const cta = coverCropPanel(frame, frame, { zoom: TWO_STILL_ZOOM.cta, outScale });
    legibilityFacts = withEndCardText(legibilityFacts, banner && banner.inkPx > 0 ? Math.round(banner.inkPx * (cta.slotW / cta.srcW) * 10) / 10 : null, planned);
  }
  return __spreadValues(__spreadValues({
    bytes,
    mimeType: "video/mp4",
    width: timeline.width,
    height: timeline.height,
    durationMs: Math.round(timeline.totalSeconds * 1e3),
    path: outPath,
    timeline,
    crops
  }, legibilityFacts ? { legibilityFacts } : {}), timeline.ctaEndSeconds > 0 && ctaText ? { endCardDrawn: Boolean(ctaBanner && ctaBanner.inkPx > 0) } : {});
}
function stillText(ffmpegPath, path, bytes) {
  const size = imageSizeFromBytes(bytes);
  if (!size) return null;
  const run = spawnSync(ffmpegPath, ["-nostdin", "-hide_banner", "-loglevel", "error", "-i", path, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "gray", "pipe:1"], {
    maxBuffer: size.width * size.height + 1024 * 1024,
    timeout: 3e4,
    stdio: ["ignore", "pipe", "pipe"]
  });
  const data = run.stdout;
  if (run.status !== 0 || !data || data.length !== size.width * size.height) return null;
  const gray = new Uint8Array(data.buffer, data.byteOffset, data.length);
  const index = buildEdgeIndex({ width: size.width, height: size.height, data: gray });
  const maxRun = Math.max(60, Math.round(size.height / 4));
  const m = measureCrispText(index, { maxRun });
  if (!m) return null;
  const textRows = /* @__PURE__ */ new Set();
  for (const [a, z] of crispTextRows(index, { maxRun })) for (let y = a; y < z; y++) textRows.add(y);
  let x0 = size.width;
  let x1 = -1;
  for (const y of textRows) {
    let e = 0;
    let l = size.width;
    let r = -1;
    for (let x = 0; x < size.width - 1; x++) {
      if (Math.abs(gray[y * size.width + x + 1] - gray[y * size.width + x]) >= 40) {
        e++;
        if (x < l) l = x;
        r = x + 1;
      }
    }
    if (e >= 6) {
      if (l < x0) x0 = l;
      if (r > x1) x1 = r;
    }
  }
  return x1 > x0 ? __spreadValues({ fontPx: m.fontPx, x0, x1 }, size) : null;
}
function twoStillShowings(geom, frame) {
  const M = 4;
  const texts = [];
  const pans = {};
  const zooms = { hook: TWO_STILL_ZOOM.hook, body: TWO_STILL_ZOOM.body };
  const round1 = (n) => Math.round(n * 10) / 10;
  const win = (g, zoom) => {
    const sc = Math.max(frame.width * zoom / g.width, frame.height * zoom / g.height);
    return { sc, vw: frame.width / sc };
  };
  const fitsCentred = (g, zoom) => {
    const { vw } = win(g, zoom);
    const left = (g.width - vw) / 2;
    return g.x0 >= left + M && g.x1 <= left + vw - M;
  };
  const blocked = (name, g, where, vw) => new Error(`Render blocked: the two-still ${name} still cuts its text at the frame edge in the ${where}: its lines span ${Math.round(g.x0)} to ${Math.round(g.x1)}px of a ${g.width}px still and the window shows ${Math.round(vw)}px, even at zoom 1. Use a still whose lines fit a 9:16 frame (a card, a mobile capture or a photo).`);
  const showPan = (name, g, zoom) => {
    const { sc, vw } = win(g, zoom);
    const maxP = Math.max(0, g.width - vw);
    const pa = Math.max(0, g.x1 + M - vw);
    const pb = Math.min(maxP, g.x0 - M);
    if (g.x1 - g.x0 <= vw - 2 * M && pa <= pb + 1e-6) {
      if (maxP > 0) pans[name] = [Math.round(pa / maxP * 1e3) / 1e3, Math.round(pb / maxP * 1e3) / 1e3];
      texts.push(round1(g.fontPx * sc * frame.outScale));
      return;
    }
    const flat = win(g, 1);
    if (!fitsCentred(g, 1)) throw blocked(name, g, `${name} pan (${zoom}x)`, flat.vw);
    zooms[name] = 1;
    pans[name] = [0.5, 0.5];
    texts.push(round1(g.fontPx * flat.sc * frame.outScale));
  };
  if (geom.hook) showPan("hook", geom.hook, TWO_STILL_ZOOM.hook);
  if (geom.body) {
    showPan("body", geom.body, TWO_STILL_ZOOM.body);
    if (frame.endCard) {
      const g = geom.body;
      const flat = win(g, TWO_STILL_ZOOM.cta);
      if (!fitsCentred(g, TWO_STILL_ZOOM.cta)) throw blocked("body", g, "end card (behind the CTA)", flat.vw);
      texts.push(round1(g.fontPx * flat.sc * frame.outScale));
    }
  }
  return { pans, zooms, texts };
}

// src/video/compositor.ts
var COMPOSITOR_XFADE_DURATION = 0.35;
var cachedCaps = null;
function detectFfmpegFilters(ffmpegPath) {
  if ((cachedCaps == null ? void 0 : cachedCaps.path) === ffmpegPath) return cachedCaps.caps;
  const run = spawnSync2(
    /*turbopackIgnore: true*/
    ffmpegPath,
    ["-hide_banner", "-filters"],
    {
      encoding: "utf8",
      maxBuffer: 2 * 1024 * 1024
    }
  );
  const text = `${run.stdout || ""}${run.stderr || ""}`;
  const caps = {
    zoompan: /\bzoompan\b/i.test(text),
    xfade: /\bxfade\b/i.test(text),
    boxblur: /\bboxblur\b/i.test(text)
  };
  cachedCaps = { path: ffmpegPath, caps };
  return caps;
}
function resetFfmpegFilterCache() {
  cachedCaps = null;
}
var TITLE_CARD_SCENE = /* @__PURE__ */ Symbol("hskrg.social.title-card");
function isTitleCardScene(scene) {
  return Boolean(scene && scene[TITLE_CARD_SCENE] === true);
}
async function coalesceIdenticalImageScenes(scenes) {
  if (scenes.length < 2) return scenes;
  const out = [];
  let prevHash = null;
  for (const scene of scenes) {
    if (scene.type !== "image") {
      out.push(scene);
      prevHash = null;
      continue;
    }
    const bytes = await readFile2(scene.filePath);
    const hash = createHash("sha256").update(bytes).digest("hex");
    const last = out[out.length - 1];
    if (last && last.type === "image" && prevHash === hash) {
      out[out.length - 1] = __spreadProps(__spreadValues({}, last), {
        duration: Math.round((last.duration + scene.duration) * 100) / 100
      });
      continue;
    }
    out.push(scene);
    prevHash = hash;
  }
  return out;
}
var SOCIAL_VIDEO_SUPERSAMPLE_MAX = 8;
function motionSupersample(motion) {
  const n = Math.round(Number(motion == null ? void 0 : motion.supersample));
  return Number.isFinite(n) && n >= 1 ? Math.min(n, SOCIAL_VIDEO_SUPERSAMPLE_MAX) : KEN_BURNS_SUPERSAMPLE;
}
function stillPrep(inputLabel, scene, opts) {
  var _a;
  const { width: W, height: H, fps, caps, trimGutters } = opts;
  const frames = Math.max(1, Math.round(scene.duration * fps));
  const dur = Math.max(0.1, scene.duration);
  const keep = (1 - UI_GUTTER_FRACTION * 2).toFixed(2);
  const gutter = UI_GUTTER_FRACTION.toFixed(2);
  const contentCrop = trimGutters ? `crop=w='if(gt(a\\,1)\\,iw*${keep}\\,iw)':h=ih:x='if(gt(a\\,1)\\,iw*${gutter}\\,0)':y=0,` : "";
  const mode = ((_a = opts.motion) == null ? void 0 : _a.mode) || "kenburns";
  if (mode !== "kenburns") {
    const fit = mode === "static" ? `scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2` : `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H}`;
    return `${inputLabel}${contentCrop}${fit},setsar=1,fps=${fps},trim=duration=${dur},setpts=PTS-STARTPTS,format=yuv420p`;
  }
  const K = motionSupersample(opts.motion);
  const overW = Math.round(W * UI_STILL_ZOOM_END) * K;
  const overH = Math.round(H * UI_STILL_ZOOM_END) * K;
  const cover = `scale=${overW}:${overH}:force_original_aspect_ratio=increase,format=yuv420p`;
  const pan = scene.cameraMotion === "pan-left";
  const panStart = UI_PAN_START.toFixed(2);
  const panTravel = UI_PAN_TRAVEL.toFixed(2);
  const focalY = UI_FOCAL_Y.toFixed(2);
  if (caps.zoompan) {
    const z = `min(1+${(UI_STILL_ZOOM_END - 1).toFixed(2)}*on/${frames},${UI_STILL_ZOOM_END})`;
    const x = pan ? `(iw-iw/zoom)*(${panStart}+${panTravel}*on/${frames})` : `(iw-iw/zoom)*0.5`;
    const y = `(ih-ih/zoom)*${focalY}`;
    const fx = pan ? panStart : "0.5";
    const aspectCrop = `crop=w='min(iw\\,${overW})':h='min(ih\\,${overH})':x='(iw-ow)*${fx}':y='(ih-oh)*${focalY}'`;
    return `${inputLabel}${contentCrop}${cover},${aspectCrop},zoompan=z='${z}':d=${frames}:x='${x}':y='${y}':s=${W}x${H}:fps=${fps},setsar=1,format=yuv420p`;
  }
  const xExpr = `(iw-ow)*(${panStart}+${panTravel}*t/${dur})`;
  const yExpr = `(ih-oh)*${focalY}`;
  const windowX = pan ? panStart : "0.5";
  const frameWindow = `crop=w='min(iw\\,${overW})':h='min(ih\\,${overH})':x='(iw-ow)*${windowX}':y='(ih-oh)*${focalY}'`;
  return `${inputLabel}${contentCrop}${cover},${frameWindow},crop=${W * K}:${H * K}:x='${xExpr}':y='${yExpr}',scale=${W}:${H}:flags=area,setsar=1,fps=${fps},trim=duration=${dur},setpts=PTS-STARTPTS,format=yuv420p`;
}
function cropFilter(c) {
  return `crop=${c.w}:${c.h}:${c.x}:${c.y}`;
}
var PANEL_DRIFT = 0.02;
function panelPrep(i, scene, c, opts) {
  const { width: W, height: H, fps, caps } = opts;
  const K = KEN_BURNS_SUPERSAMPLE;
  const dur = Math.max(0.1, scene.duration);
  const fgW = panelFitWidth(c.w, W, opts.outScale) * K;
  const fgX = Math.round((W * K - fgW) / 2);
  const fgH = Math.min(H * K, Math.round(c.h * fgW / c.w / 2) * 2);
  const room = Math.max(0, H * K - fgH);
  const drift = Math.min(room, Math.round(H * K * PANEL_DRIFT));
  const y0 = Math.round((H * K - fgH) / 2 - drift / 2);
  const src = scene.type === "image" ? `[${i}:v]trim=duration=${dur},setpts=PTS-STARTPTS,` : `[${i}:v]trim=duration=${dur},setpts=PTS-STARTPTS,fps=${fps},`;
  const blur = caps.boxblur ? "boxblur=20:4," : "";
  return `${src}${cropFilter(c)},split=2[pf${i}][pb${i}];[pb${i}]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},${blur}lutyuv=y=val*0.45,scale=${W * K}:${H * K},format=yuv420p[pbg${i}];[pf${i}]scale=${fgW}:${fgH}:flags=lanczos,format=yuv420p[pfg${i}];[pbg${i}][pfg${i}]overlay=x=${fgX}:y='${y0}+${drift}*min(t/${dur.toFixed(3)},1)':eval=frame,scale=${W}:${H}:flags=area,setsar=1,fps=${fps},format=yuv420p[v${i}]`;
}
function buildScenePrepFilter(sceneIndex, scene, opts) {
  var _a, _b;
  const { width: W, height: H, fps, caps, isVertical } = opts;
  const i = sceneIndex;
  const preScale = `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H}`;
  if (scene.crop && isVertical) return panelPrep(i, scene, scene.crop, { width: W, height: H, fps, caps, outScale: opts.outScale });
  if (scene.type === "image") {
    const body = stillPrep(`[${i}:v]`, scene, {
      width: W,
      height: H,
      fps,
      caps,
      trimGutters: isVertical,
      motion: opts.motion
    });
    return `${body}[v${i}]`;
  }
  if (scene.fit === "contain") {
    const frames = Math.max(1, Math.round(scene.duration * fps));
    const zoomEnd = UI_STILL_ZOOM_END;
    const zoomDelta = (zoomEnd - 1).toFixed(2);
    if (((_a = opts.motion) == null ? void 0 : _a.mode) === "gentle" || ((_b = opts.motion) == null ? void 0 : _b.mode) === "static") {
      return `[${i}:v]trim=duration=${scene.duration},setpts=PTS-STARTPTS,fps=${fps},scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p[v${i}]`;
    }
    const K = motionSupersample(opts.motion);
    if (caps.zoompan) {
      return `[${i}:v]trim=duration=${scene.duration},setpts=PTS-STARTPTS,fps=${fps},scale=${W * K}:${H * K}:force_original_aspect_ratio=decrease,pad=${W * K}:${H * K}:(ow-iw)/2:(oh-ih)/2,format=yuv420p,zoompan=z='min(1+${zoomDelta}*in/${frames},${zoomEnd})':d=1:x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':s=${W}x${H}:fps=${fps},setsar=1,format=yuv420p[v${i}]`;
    }
    const overW = Math.round(W * zoomEnd) * K;
    const overH = Math.round(H * zoomEnd) * K;
    const dur = Math.max(0.1, scene.duration);
    return `[${i}:v]trim=duration=${scene.duration},setpts=PTS-STARTPTS,fps=${fps},scale=${overW}:${overH}:force_original_aspect_ratio=decrease,pad=${overW}:${overH}:(ow-iw)/2:(oh-ih)/2,format=yuv420p,crop=${W * K}:${H * K}:x='(iw-ow)/2':y='(ih-oh)*(0.5-0.02*t/${dur})',scale=${W}:${H}:flags=area,setsar=1,format=yuv420p[v${i}]`;
  }
  if (isVertical) {
    if (caps.boxblur) {
      return `[${i}:v]trim=duration=${scene.duration},setpts=PTS-STARTPTS,fps=${fps},${preScale},split=2[bg${i}][fg${i}];[bg${i}]boxblur=10:3[bg_blur${i}];[fg${i}]scale=${W}:-2:force_original_aspect_ratio=decrease[fg_scaled${i}];[bg_blur${i}][fg_scaled${i}]overlay=(W-w)/2:(H-h)/2,setsar=1,format=yuv420p[v${i}]`;
    }
    return `[${i}:v]trim=duration=${scene.duration},setpts=PTS-STARTPTS,fps=${fps},scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p[v${i}]`;
  }
  return `[${i}:v]trim=duration=${scene.duration},setpts=PTS-STARTPTS,fps=${fps},scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p[v${i}]`;
}
function buildSceneFilterGraph(opts) {
  var _a;
  const scenes = opts.scenes;
  if (!scenes.length) throw new Error("buildSceneFilterGraph requires at least one scene");
  const W = opts.width;
  const H = opts.height;
  const fps = W >= 1280 && H <= 720 ? 24 : 30;
  const caps = opts.capabilities || { zoompan: false, xfade: false, boxblur: false };
  const useXfade = Boolean(opts.preferXfade !== false && caps.xfade && scenes.length > 1 && (((_a = opts.motion) == null ? void 0 : _a.mode) || "kenburns") === "kenburns");
  const TRANS = COMPOSITOR_XFADE_DURATION;
  const parts = [];
  for (let i = 0; i < scenes.length; i++) {
    parts.push(
      buildScenePrepFilter(i, scenes[i], {
        width: W,
        height: H,
        isVertical: opts.isVertical,
        fps,
        caps,
        motion: opts.motion,
        outScale: opts.outScale
      })
    );
  }
  const cues = opts.captionCues || [];
  const finalVideoLabel = cues.length ? "vjoined" : "vout";
  let joinedLabel = scenes.length === 1 ? finalVideoLabel : "v0";
  let cumulative = scenes[0].duration;
  if (scenes.length === 1) {
    parts.push(`[v0]setsar=1[${finalVideoLabel}]`);
    joinedLabel = finalVideoLabel;
  } else if (useXfade) {
    for (let i = 1; i < scenes.length; i++) {
      const transition = scenes[i].transition === "concat" ? "fade" : scenes[i].transition === "fade" ? "fade" : scenes[i].transition;
      const xfadeName = transition === "smoothleft" || transition === "wiperight" || transition === "slideup" || transition === "fade" ? transition : "fade";
      const offset = Math.max(0, cumulative - TRANS);
      const outLabel = i === scenes.length - 1 ? finalVideoLabel : `vx${i}`;
      parts.push(
        `[${joinedLabel}][v${i}]xfade=transition=${xfadeName}:duration=${TRANS}:offset=${offset.toFixed(2)}[${outLabel}]`
      );
      joinedLabel = outLabel;
      cumulative += scenes[i].duration - TRANS;
    }
  } else {
    const labels = scenes.map((_, i) => `[v${i}]`).join("");
    parts.push(`${labels}concat=n=${scenes.length}:v=1:a=0[${finalVideoLabel}]`);
    joinedLabel = finalVideoLabel;
    cumulative = scenes.reduce((s, sc) => s + sc.duration, 0);
  }
  const totalSeconds = useXfade ? cumulative : scenes.reduce((s, sc) => s + sc.duration, 0);
  const audioIdx = scenes.length;
  if (cues.length) {
    let prev = joinedLabel;
    for (let i = 0; i < cues.length; i++) {
      const inputIdx = audioIdx + 1 + i;
      const cueLabel = `c${i}`;
      const outLabel = i === cues.length - 1 ? "vout" : `vo${i}`;
      const start = Math.max(0, cues[i].startSec);
      const end = Math.max(start + 0.05, cues[i].endSec);
      parts.push(
        `[${inputIdx}:v]format=rgba,setpts=PTS-STARTPTS[${cueLabel}]`,
        `[${prev}][${cueLabel}]overlay=0:0:enable='between(t,${start},${end})'[${outLabel}]`
      );
      prev = outLabel;
    }
  }
  const vo = opts.voiceoverSeconds != null && Number.isFinite(opts.voiceoverSeconds) ? Math.max(0, opts.voiceoverSeconds) : totalSeconds;
  let audio;
  if (vo > 0 && vo < totalSeconds - 0.05) {
    audio = `[${audioIdx}:a]aresample=44100,asetpts=PTS-STARTPTS,apad=whole_dur=${totalSeconds}[aout]`;
  } else if (vo > totalSeconds + 0.05) {
    audio = `[${audioIdx}:a]aresample=44100,atrim=0:${totalSeconds},asetpts=PTS-STARTPTS[aout]`;
  } else {
    audio = `[${audioIdx}:a]aresample=44100,asetpts=PTS-STARTPTS[aout]`;
  }
  parts.push(audio);
  return parts.join(";");
}
function cuesFromSceneCaptions(scenes) {
  const cues = [];
  let t = 0;
  for (const scene of scenes) {
    const text = (scene.captionText || "").replace(/\s+/g, " ").trim();
    const start = Math.round(t * 100) / 100;
    const end = Math.round((t + scene.duration) * 100) / 100;
    if (text) cues.push({ text, startSec: start, endSec: end });
    t = end;
  }
  return cues;
}
function beatSheetTotalSeconds(scenes, useXfade, xfadeDur = COMPOSITOR_XFADE_DURATION) {
  if (!scenes.length) return 0;
  if (!useXfade || scenes.length === 1) {
    return Math.round(scenes.reduce((s, sc) => s + sc.duration, 0) * 10) / 10;
  }
  let total = scenes[0].duration;
  for (let i = 1; i < scenes.length; i++) {
    total += scenes[i].duration - xfadeDur;
  }
  return Math.round(Math.max(0, total) * 10) / 10;
}
function normalizeSceneDurationsToVoiceover(scenes, voiceoverSeconds, useXfade) {
  if (!scenes.length) return scenes;
  const vo = Number.isFinite(voiceoverSeconds) ? Math.max(0.5, voiceoverSeconds) : 0;
  if (vo <= 0) return scenes;
  const current = beatSheetTotalSeconds(scenes, useXfade);
  if (current < 0.05) return scenes;
  const scale = vo / current;
  const scaled = scenes.map((s) => __spreadProps(__spreadValues({}, s), {
    duration: Math.max(0.8, Math.round(s.duration * scale * 100) / 100)
  }));
  let joined = beatSheetTotalSeconds(scaled, useXfade);
  const drift = Math.round((vo - joined) * 100) / 100;
  if (Math.abs(drift) >= 0.05 && scaled.length) {
    const last = scaled[scaled.length - 1];
    scaled[scaled.length - 1] = __spreadProps(__spreadValues({}, last), {
      duration: Math.max(0.8, Math.round((last.duration + drift) * 100) / 100)
    });
    joined = beatSheetTotalSeconds(scaled, useXfade);
  }
  void joined;
  return scaled;
}
function enforceMinSceneSeconds(scenes, minSeconds) {
  if (!(minSeconds > 0) || scenes.length < 2) return scenes;
  const out = scenes.map((s) => __spreadValues({}, s));
  const eps = 1e-6;
  while (out.length > 1) {
    let i = -1;
    for (let k = 0; k < out.length; k++) {
      if (out[k].duration + eps < minSeconds && (i < 0 || out[k].duration < out[i].duration)) i = k;
    }
    if (i < 0) break;
    const prev = i > 0 ? i - 1 : -1;
    const next = i < out.length - 1 ? i + 1 : -1;
    const into = prev < 0 ? next : next < 0 ? prev : out[prev].duration <= out[next].duration ? prev : next;
    out[into] = __spreadProps(__spreadValues({}, out[into]), { duration: Math.round((out[into].duration + out[i].duration) * 100) / 100 });
    out.splice(i, 1);
  }
  return out;
}
function padScenesToDuration(scenes, targetSeconds, useXfade) {
  if (!scenes.length) return scenes;
  const target = Number.isFinite(targetSeconds) ? Math.max(0.5, targetSeconds) : 0;
  if (target <= 0) return scenes;
  const current = beatSheetTotalSeconds(scenes, useXfade);
  const deficit = Math.round((target - current) * 100) / 100;
  if (deficit < 0.05) return scenes;
  const out = scenes.map((s) => __spreadValues({}, s));
  const last = out[out.length - 1];
  out[out.length - 1] = __spreadProps(__spreadValues({}, last), {
    duration: Math.max(0.8, Math.round((last.duration + deficit) * 100) / 100)
  });
  return out;
}
function appendEndCardScene(scenes, endSeconds, cardPath, minScene = 0.8, staticCard) {
  const end = Math.round(endSeconds * 100) / 100;
  if (!(end > 0) || !scenes.length) return { scenes, endSeconds: 0 };
  const room = scenes.reduce((a, s) => a + Math.max(0, s.duration - minScene), 0);
  if (room + 1e-6 < end) return { scenes, endSeconds: 0 };
  const out = scenes.map((s) => __spreadValues({}, s));
  let left = end;
  for (let i = out.length - 1; i >= 0 && left > 1e-6; i--) {
    const take = Math.min(left, Math.max(0, out[i].duration - minScene));
    out[i].duration = Math.round((out[i].duration - take) * 100) / 100;
    left = Math.round((left - take) * 100) / 100;
  }
  const last = out[out.length - 1];
  out.push(__spreadValues(__spreadProps(__spreadValues({}, last), {
    filePath: cardPath,
    type: "image",
    duration: end,
    captionText: void 0,
    crop: void 0,
    sourceKind: "photo",
    sourceLabel: "end-card",
    fit: "cover"
  }), staticCard ? { crop: { x: 0, y: 0, w: staticCard.width, h: staticCard.height } } : {}));
  return { scenes: out, endSeconds: end };
}
async function readGrayFrame(ffmpegPath, scene, size) {
  const run = spawnSync2(
    /*turbopackIgnore: true*/
    ffmpegPath,
    ["-nostdin", "-hide_banner", "-loglevel", "error", "-i", scene.filePath, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "gray", "pipe:1"],
    { maxBuffer: size.width * size.height + 1024 * 1024, timeout: 3e4, stdio: ["ignore", "pipe", "pipe"] }
  );
  const data = run.stdout;
  if (run.status !== 0 || !data || data.length !== size.width * size.height) return null;
  return { width: size.width, height: size.height, data: new Uint8Array(data.buffer, data.byteOffset, data.length) };
}
async function probeSceneSize(ffmpegPath, scene) {
  if (scene.type === "image") {
    const bytes = await readFile2(scene.filePath).catch(() => null);
    const fromHeader = bytes ? imageSizeFromBytes(bytes) : null;
    if (fromHeader) return fromHeader;
  }
  const run = spawnSync2(
    /*turbopackIgnore: true*/
    ffmpegPath,
    ["-nostdin", "-hide_banner", "-i", scene.filePath],
    {
      encoding: "utf8",
      maxBuffer: 1024 * 1024,
      timeout: 3e4,
      stdio: ["ignore", "pipe", "pipe"]
    }
  );
  return parseFfmpegVideoSize(`${run.stderr || ""}`);
}
function moveDroppedTime(scenes, kept) {
  const result = [];
  const round = (n) => Math.round(n * 100) / 100;
  let pending = 0;
  for (let i = 0; i < scenes.length; i++) {
    const scene = kept[i];
    if (!scene) {
      const prev = [...result].reverse().find((x) => !isTitleCardScene(x));
      if (prev) prev.duration = round(prev.duration + scenes[i].duration);
      else pending += scenes[i].duration;
      continue;
    }
    const next = __spreadValues({}, scene);
    if (pending && !isTitleCardScene(next)) {
      next.duration = round(next.duration + pending);
      pending = 0;
    }
    result.push(next);
  }
  if (pending) {
    const last = result[result.length - 1];
    if (last) last.duration = round(last.duration + pending);
  }
  return result;
}
async function applyVerticalLegibility(scenes, opts) {
  const mode = opts.mode || "replace";
  if (mode === "off" || !scenes.length) return { scenes, report: [] };
  const probe = opts.probe || probeSceneSize;
  const readFrame = opts.readFrame || readGrayFrame;
  const report = [];
  const kept = [];
  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    const source = scene.sourceLabel || scene.filePath;
    const size = await probe(opts.ffmpegPath, scene);
    if (!size) {
      report.push({ index: i, source, width: null, height: null, plan: "unknown", textPx: null });
      kept.push(scene);
      continue;
    }
    const placement = scene.type === "image" ? "cover" : "contain";
    const gutterFraction = scene.type === "image" ? UI_GUTTER_FRACTION : void 0;
    const plan = planVerticalSource({
      width: size.width,
      height: size.height,
      kind: scene.sourceKind,
      placement,
      pixelRatio: scene.uiPixelRatio,
      // Clips are shown whole (no gutter trim); a panel still starts at the content column.
      gutterFraction,
      focus: scene.focus
    });
    const textPx = Number.isFinite(plan.textPx) ? plan.textPx : null;
    const drop = (row, blocked) => {
      report.push(__spreadValues(__spreadProps(__spreadValues({ index: i, source }, size), { plan: "drop" }), row));
      if (mode === "refuse") throw new Error(blocked);
      kept.push(null);
    };
    const unmarked = scene.sourceKind === void 0;
    let frameRead = false;
    let measuredText = null;
    if (scene.sourceKind === "ui" || unmarked && plan.action !== "drop") {
      const frame = await readFrame(opts.ffmpegPath, scene, size).catch(() => null);
      frameRead = Boolean(frame);
      const index = frame ? buildEdgeIndex(frame) : null;
      const measured = index ? scene.sourceKind === "ui" ? measureSmallText(index) : measureCrispText(index) : null;
      if (index && measured) measuredText = { index, measured };
    }
    if (measuredText) {
      const { index, measured } = measuredText;
      const sourceTextPx2 = measured.fontPx;
      if (unmarked && plan.action === "keep") {
        const keptWidth = size.width > size.height && gutterFraction ? size.width * (1 - gutterFraction * 2) : size.width;
        const drawn = Math.round(measured.fontPx * placementScale(keptWidth, size.height, placement) * 10) / 10;
        if (drawn >= MIN_TEXT_PX_AT_1080) {
          report.push(__spreadProps(__spreadValues({ index: i, source }, size), { plan: "keep", textPx: drawn, reason: `small text ${measured.fontPx}px measured in source`, sourceTextPx: sourceTextPx2 }));
          kept.push(scene);
          continue;
        }
      }
      const best = panelTextPx(measured.fontPx, Math.min(size.width, PANEL_FULL_WIDTH_MIN_CROP));
      if (best < MIN_TEXT_PX_AT_1080) {
        const reason = `small text is ${measured.fontPx}px in a ${size.width}x${size.height} source; drawn at most at the AF crop limit it is ${best}px (needs ${MIN_TEXT_PX_AT_1080}px)`;
        drop({ textPx: best, reason, sourceTextPx: sourceTextPx2 }, `Render blocked: ${source} is unreadable in a vertical video: ${reason}.`);
        continue;
      }
      const base = plan.action === "panel" ? plan : uiBasePanel(size, plan.pixelRatio);
      const snap = snapPanelToTextGaps(index, base, { measured });
      if (snap.clip.clipped) {
        const reason = `every readable crop cuts a line of text (small text ${measured.fontPx}px; lines wider than ${measured.readableWidth}px)`;
        drop({ textPx: snap.textPx, reason, edgeClip: snap.clip, sourceTextPx: sourceTextPx2 }, `Render blocked: ${source}: ${reason}.`);
        continue;
      }
      if (snap.textPx < MIN_TEXT_PX_AT_1080) {
        const reason = `small text ${measured.fontPx}px is drawn ${snap.textPx}px in the clean region (needs ${MIN_TEXT_PX_AT_1080}px)`;
        drop({ textPx: snap.textPx, reason, edgeClip: snap.clip, sourceTextPx: sourceTextPx2 }, `Render blocked: ${source}: ${reason}.`);
        continue;
      }
      report.push(__spreadProps(__spreadValues({ index: i, source }, size), { plan: "panel", textPx: snap.textPx, reason: `small text ${measured.fontPx}px in source`, edgeClip: snap.clip, snapped: snap.moved, sourceTextPx: sourceTextPx2 }));
      kept.push(__spreadProps(__spreadValues({}, scene), { crop: snap.crop, fit: "cover" }));
      continue;
    }
    const sourceTextPx = scene.sourceKind === "photo" || unmarked && frameRead ? void 0 : UI_BODY_TEXT_CSS_PX * plan.pixelRatio;
    const rowTextPx = scene.sourceKind !== "photo" && unmarked && frameRead ? null : textPx;
    if (plan.action === "keep") {
      report.push(__spreadValues(__spreadValues(__spreadProps(__spreadValues({ index: i, source }, size), { plan: "keep", textPx: rowTextPx }), sourceTextPx ? { sourceTextPx } : {}), unmarked && frameRead ? { reason: "no text found in source" } : {}));
      kept.push(scene);
    } else if (plan.action === "panel") {
      const frame = await readFrame(opts.ffmpegPath, scene, size).catch(() => null);
      if (frame) {
        const snap = snapPanelToTextGaps(frame, plan);
        const note = snap.clip.clipped ? `was ${plan.before}px; text still cut at the ${snap.clip.right > snap.clip.left ? "right" : "left"} edge` : `was ${plan.before}px`;
        report.push(__spreadValues(__spreadProps(__spreadValues({ index: i, source }, size), { plan: "panel", textPx: snap.textPx, reason: note, edgeClip: snap.clip, snapped: snap.moved }), sourceTextPx ? { sourceTextPx } : {}));
        if (snap.clip.clipped && mode === "refuse") {
          throw new Error(`Render blocked: every readable crop of ${source} cuts a line of text at the frame edge.`);
        }
        kept.push(__spreadProps(__spreadValues({}, scene), { crop: snap.crop, fit: "cover" }));
      } else {
        report.push(__spreadValues(__spreadProps(__spreadValues({ index: i, source }, size), { plan: "panel", textPx, reason: `was ${plan.before}px` }), sourceTextPx ? { sourceTextPx } : {}));
        kept.push(__spreadProps(__spreadValues({}, scene), { crop: plan.crop, fit: "cover" }));
      }
    } else {
      drop(__spreadValues({ textPx, reason: plan.reason }, sourceTextPx ? { sourceTextPx } : {}), `Render blocked: a source still is unreadable in a vertical video (${source}): ${plan.reason}.`);
    }
  }
  for (const row of report) if (isTitleCardScene(scenes[row.index])) row.role = "title-card";
  const result = moveDroppedTime(scenes, kept);
  if (!result.length) {
    throw new Error("Render blocked: no source still is readable in a vertical video. Use a mobile-width capture or a photo.");
  }
  return { scenes: result, report };
}
async function checkVerticalUiSource(filePath, opts = {}) {
  const ffmpegPath = opts.ffmpegPath || await ensureFfmpegPath();
  const scene = __spreadValues({
    filePath,
    type: opts.type || "image",
    duration: 1,
    transition: "fade",
    cameraMotion: "zoom-in",
    sourceKind: "ui"
  }, opts.uiPixelRatio ? { uiPixelRatio: opts.uiPixelRatio } : {});
  try {
    const { report } = await applyVerticalLegibility([scene], { ffmpegPath });
    const row = report[0] || null;
    const ok = Boolean(row && (row.plan === "panel" || row.plan === "keep"));
    return __spreadValues({ ok, row }, ok ? {} : { reason: (row == null ? void 0 : row.reason) || "not readable in 9:16" });
  } catch (err) {
    return { ok: false, row: null, reason: err instanceof Error ? err.message : String(err) };
  }
}
function uiBasePanel(size, pixelRatio) {
  const w = Math.floor(size.width / 2) * 2;
  const h = Math.min(size.height, Math.floor(w * 16 / 9 * 0.97 / 2) * 2);
  return { crop: { x: 0, y: 0, w, h }, pixelRatio };
}
var COMPOSITOR_FFMPEG_THREADS = 1;
var VIDEO_TIMEOUT_MESSAGE = "Generate video timed out. Try again, or use a shorter voiceover.";
function runFfmpegOrThrow(ffmpegPath, args, label, signal) {
  return new Promise((resolve, reject) => {
    if (signal == null ? void 0 : signal.aborted) {
      reject(new Error(VIDEO_TIMEOUT_MESSAGE));
      return;
    }
    const child = spawn(ffmpegPath, args, { stdio: ["ignore", "pipe", "pipe"] });
    let err = "";
    child.stderr.on("data", (chunk) => {
      err = `${err}${chunk}`.slice(-800);
    });
    const onAbort = () => {
      child.kill("SIGKILL");
    };
    signal == null ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
    child.on("error", (error) => {
      signal == null ? void 0 : signal.removeEventListener("abort", onAbort);
      reject(error);
    });
    child.on("close", (code) => {
      signal == null ? void 0 : signal.removeEventListener("abort", onAbort);
      if (signal == null ? void 0 : signal.aborted) {
        reject(new Error(VIDEO_TIMEOUT_MESSAGE));
        return;
      }
      if (code !== 0) {
        reject(new Error(`FFmpeg ${label} failed (exit ${code}): ${err.trim() || "no output"}`));
        return;
      }
      resolve();
    });
  });
}
function captionCuesForSceneWindow(cues, sceneStartSec, sceneDuration) {
  const sceneEnd = sceneStartSec + sceneDuration;
  const out = [];
  for (const cue of cues) {
    if (cue.endSec <= sceneStartSec || cue.startSec >= sceneEnd) continue;
    const localStart = Math.max(0, cue.startSec - sceneStartSec);
    const localEnd = Math.min(sceneDuration, cue.endSec - sceneStartSec);
    if (localEnd - localStart < 0.05) continue;
    out.push({ text: cue.text, localStart, localEnd });
  }
  return out;
}
async function encodeSceneClipSequential(opts) {
  const { scene, width: W, height: H, fps, caps, ffmpegPath, outPath, crf } = opts;
  const prep = buildScenePrepFilter(0, scene, {
    width: W,
    height: H,
    isVertical: opts.isVertical,
    fps,
    caps,
    motion: opts.motion,
    outScale: opts.outScale
  });
  const parts = [prep];
  let videoLabel = "v0";
  if (opts.localCaptions.length) {
    for (let i = 0; i < opts.localCaptions.length; i++) {
      const cue = opts.localCaptions[i];
      const inputIdx = 1 + i;
      const cueLabel = `c${i}`;
      const outLabel = i === opts.localCaptions.length - 1 ? "vout" : `vo${i}`;
      parts.push(
        `[${inputIdx}:v]format=rgba,setpts=PTS-STARTPTS[${cueLabel}]`,
        `[${videoLabel}][${cueLabel}]overlay=0:0:enable='between(t\\,${cue.localStart.toFixed(2)}\\,${cue.localEnd.toFixed(2)})'[${outLabel}]`
      );
      videoLabel = outLabel;
    }
  } else {
    parts.push(`[v0]setsar=1[vout]`);
    videoLabel = "vout";
  }
  void videoLabel;
  const args = ["-y", "-hide_banner", "-loglevel", "error"];
  if (scene.type === "image") {
    args.push("-framerate", String(fps), "-loop", "1", "-t", String(scene.duration), "-i", scene.filePath);
  } else {
    args.push("-stream_loop", "-1", "-i", scene.filePath);
  }
  for (const cap of opts.localCaptions) {
    args.push("-framerate", String(fps), "-loop", "1", "-t", String(scene.duration), "-i", cap.pngPath);
  }
  args.push(
    "-filter_complex",
    parts.join(";"),
    "-map",
    "[vout]",
    "-an",
    "-c:v",
    "libx264",
    "-threads",
    String(COMPOSITOR_FFMPEG_THREADS),
    "-preset",
    "ultrafast",
    "-x264-params",
    "rc-lookahead=10:sync-lookahead=0",
    "-crf",
    crf,
    "-pix_fmt",
    "yuv420p",
    "-r",
    String(fps),
    "-t",
    String(scene.duration),
    "-movflags",
    "+faststart",
    outPath
  );
  await runFfmpegOrThrow(ffmpegPath, args, `scene ${outPath}`, opts.signal);
}
async function assembleBeatSheetVideo(input) {
  var _a, _b, _c, _d;
  if (!((_a = input.scenes) == null ? void 0 : _a.length)) throw new Error("scenes are required");
  if (!((_b = input.voiceoverMp3) == null ? void 0 : _b.length)) throw new Error("voiceoverMp3 is required");
  const workDir = input.workDir || join2(tmpdir2(), `hskrg-beats-${randomUUID2().slice(0, 8)}`);
  await mkdir2(workDir, { recursive: true });
  const layout = resolveSocialVideoLayout(input.aspectRatio);
  const isVertical = layout.id === "9:16";
  const fps = layout.width >= 1280 && layout.height <= 720 ? 24 : 30;
  const ffmpegPath = await ensureFfmpegPath();
  const detected = input.capabilities || detectFfmpegFilters(ffmpegPath);
  const caps = __spreadProps(__spreadValues({}, detected), {
    // Sequential encode keeps peak RAM near one scene, so Ken Burns is safe on Render.
    zoompan: input.preferZoompan === false ? false : detected.zoompan,
    // Concat -c copy cannot apply xfade; force hard cuts.
    xfade: false
  });
  const preferXfade = false;
  const audioPath = join2(workDir, "voice.mp3");
  const outPath = join2(workDir, "out.mp4");
  await writeFile2(audioPath, input.voiceoverMp3);
  const voSeconds = probeMediaDurationSeconds(ffmpegPath, audioPath);
  const policy = resolveSocialVideoTimeline({
    aspectRatio: input.aspectRatio,
    voiceoverSeconds: voSeconds,
    padShortVoiceover: input.padShortVoiceover
  });
  let sourceScenes = [...input.scenes];
  let legibility = [];
  let legibilityFacts;
  if (isVertical) {
    const guarded = await applyVerticalLegibility(sourceScenes, { ffmpegPath, mode: input.legibility });
    sourceScenes = guarded.scenes;
    legibility = guarded.report;
    for (const row of legibility) {
      if (row.plan === "panel" || row.plan === "drop") {
        console.info(`[video-legibility] scene ${row.index} ${row.plan} (${row.width}x${row.height}, ${row.textPx}px at 1080; ${row.reason || ""}) ${row.source}`);
      }
    }
    sourceScenes = await frameOverUpscaledScenes(sourceScenes, { ffmpegPath, width: layout.width, height: layout.height, motion: input.motion, outScale: layout.outputWidth / layout.width, boxblur: caps.boxblur, report: legibility, mode: input.legibility });
    legibilityFacts = shortLegibilityFacts(input.scenes.map((sc) => ({ duration: sc.duration, isTitle: isTitleCardScene(sc) })), legibility);
    const problem = shortLegibilityProblem(legibilityFacts, MIN_TEXT_PX_AT_1080);
    if (problem) {
      const why = legibility.filter((r) => r.plan === "drop").map((r) => `${r.source}: ${r.reason || "unreadable"}`).join("; ");
      throw new Error(`Render blocked: ${problem}.${why ? ` Dropped: ${why.slice(0, 600)}.` : ""} Use readable sources (a mobile-width capture, a narrow content column, or a photo).`);
    }
  }
  let scenes = normalizeSceneDurationsToVoiceover(sourceScenes, voSeconds, preferXfade);
  scenes = padScenesToDuration(scenes, policy.totalSeconds, preferXfade);
  if (input.coalesceIdenticalStills !== false) {
    scenes = await coalesceIdenticalImageScenes(scenes);
  }
  const minScene = isVertical ? SHORT_MIN_SCENE_SECONDS : 0.8;
  if (isVertical) scenes = enforceMinSceneSeconds(scenes, SHORT_MIN_SCENE_SECONDS);
  const outScale = layout.outputWidth / layout.width;
  let ctaEndSeconds = 0;
  let ctaBanner = null;
  const ctaText = (input.ctaOverlayText || "").trim();
  const lastScene = scenes[scenes.length - 1];
  const lastStill = (lastScene == null ? void 0 : lastScene.crop) ? await framedSceneStill(ffmpegPath, lastScene, {
    width: layout.width,
    height: layout.height,
    fps,
    caps,
    outPath: join2(workDir, "end-card-base.png"),
    signal: input.signal,
    outScale
  }) : lastScene && lastScene.type === "image" ? await readFile2(lastScene.filePath).catch(() => null) : null;
  const cardBase = (lastStill == null ? void 0 : lastStill.length) ? lastStill : input.ctaStill;
  if (ctaText && (cardBase == null ? void 0 : cardBase.length)) {
    const want = resolveCtaEndSeconds(beatSheetTotalSeconds(scenes, preferXfade));
    if (want > 0) {
      const drawnCard = await renderCtaBannerOnStill(cardBase, {
        ctaText,
        accentColor: input.accentColor || void 0,
        width: layout.width,
        height: layout.height
      });
      const card = drawnCard.bytes;
      ctaBanner = drawnCard.banner;
      const cardPath = join2(workDir, "end-card.png");
      await writeFile2(cardPath, card);
      const carved = appendEndCardScene(
        scenes,
        want,
        cardPath,
        minScene,
        isVertical && (lastScene == null ? void 0 : lastScene.crop) ? { width: layout.width, height: layout.height } : void 0
      );
      scenes = carved.scenes;
      ctaEndSeconds = carved.endSeconds;
    }
  }
  const endCardDrawn = ctaEndSeconds > 0 ? Boolean(ctaBanner && ctaBanner.inkPx > 0) : void 0;
  if (legibilityFacts) {
    const banner = endCardDrawn ? ctaBanner : null;
    legibilityFacts = withEndCardText(legibilityFacts, banner ? Math.round(banner.inkPx * outScale * 10) / 10 : null, ctaEndSeconds > 0);
  }
  const finalTotal = beatSheetTotalSeconds(scenes, preferXfade);
  const crops = [];
  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    const size = scene.crop && isVertical ? null : await probeSceneSize(ffmpegPath, scene).catch(() => null);
    const panel = sceneCropPanel(scene, size, { width: layout.width, height: layout.height, isVertical, motion: input.motion, outScale, boxblur: caps.boxblur, label: `scene ${i + 1}` });
    if (panel) crops.push(panel);
  }
  const captionCues = [];
  const crf = layout.id === "16:9" ? "28" : "23";
  const clipPaths = [];
  let sceneStart = 0;
  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    const localCues = captionCuesForSceneWindow(captionCues, sceneStart, scene.duration);
    const localCaptions = [];
    for (let c = 0; c < localCues.length; c++) {
      const png = await renderCaptionOverlayPng(localCues[c].text, layout.width, layout.height);
      if (!png) continue;
      const pngPath = join2(workDir, `caption-s${i}-${c}.png`);
      await writeFile2(pngPath, png);
      localCaptions.push(__spreadProps(__spreadValues({}, localCues[c]), { pngPath }));
    }
    const clipPath = join2(workDir, `scene-${String(i).padStart(2, "0")}.mp4`);
    await encodeSceneClipSequential({
      ffmpegPath,
      scene,
      outPath: clipPath,
      width: layout.width,
      height: layout.height,
      isVertical,
      fps,
      caps,
      crf,
      localCaptions,
      signal: input.signal,
      motion: input.motion,
      outScale
    });
    clipPaths.push(clipPath);
    sceneStart += scene.duration;
  }
  const listPath = join2(workDir, "concat.txt");
  const listBody = clipPaths.map((p) => `file '${p.replace(/'/g, `'\\''`)}'`).join("\n");
  await writeFile2(listPath, `${listBody}
`);
  const silentPath = join2(workDir, "silent.mp4");
  await runFfmpegOrThrow(
    ffmpegPath,
    [
      "-y",
      "-hide_banner",
      "-loglevel",
      "error",
      "-f",
      "concat",
      "-safe",
      "0",
      "-i",
      listPath,
      "-c",
      "copy",
      "-movflags",
      "+faststart",
      silentPath
    ],
    "concat",
    input.signal
  );
  const needAudioPad = finalTotal > voSeconds + 0.05;
  const muxArgs = needAudioPad ? [
    "-y",
    "-hide_banner",
    "-loglevel",
    "error",
    "-i",
    silentPath,
    "-i",
    audioPath,
    "-filter_complex",
    `[1:a]aresample=44100,apad=whole_dur=${finalTotal}[a]`,
    "-map",
    "0:v",
    "-map",
    "[a]",
    "-c:v",
    "copy",
    "-c:a",
    "aac",
    "-ar",
    "44100",
    "-b:a",
    layout.id === "16:9" ? "128k" : "192k",
    "-t",
    String(finalTotal),
    "-movflags",
    "+faststart",
    outPath
  ] : [
    "-y",
    "-hide_banner",
    "-loglevel",
    "error",
    "-i",
    silentPath,
    "-i",
    audioPath,
    "-c:v",
    "copy",
    "-c:a",
    "aac",
    "-ar",
    "44100",
    "-b:a",
    layout.id === "16:9" ? "128k" : "192k",
    "-shortest",
    "-movflags",
    "+faststart",
    outPath
  ];
  await runFfmpegOrThrow(ffmpegPath, muxArgs, "mux-audio", input.signal);
  const bytes = await readFile2(outPath);
  if (!bytes.length) throw new Error("FFmpeg produced an empty mp4");
  if (!input.keepWorkDir && !input.workDir) {
    await rm2(workDir, { recursive: true, force: true }).catch(() => void 0);
  }
  const timeline = __spreadProps(__spreadValues({}, policy), {
    totalSeconds: finalTotal,
    hookSeconds: ((_c = scenes[0]) == null ? void 0 : _c.duration) || policy.hookSeconds,
    bodySeconds: Math.max(0, finalTotal - (((_d = scenes[0]) == null ? void 0 : _d.duration) || 0) - ctaEndSeconds),
    ctaEndSeconds,
    width: layout.width,
    height: layout.height
  });
  return __spreadProps(__spreadValues(__spreadValues({
    bytes,
    mimeType: "video/mp4",
    width: layout.width,
    height: layout.height,
    durationMs: Math.round(finalTotal * 1e3),
    path: outPath,
    timeline,
    usedXfade: false,
    usedZoompan: caps.zoompan,
    usedSequential: true,
    legibility
  }, legibilityFacts ? { legibilityFacts } : {}), endCardDrawn !== void 0 ? { endCardDrawn } : {}), {
    sceneSeconds: scenes.map((sc) => Math.round(sc.duration * 100) / 100),
    crops
  });
}
async function frameOverUpscaledScenes(scenes, opts) {
  var _a;
  const kept = [];
  const readFrame = opts.readFrame || readGrayFrame;
  const rowsOf = (scene) => (opts.report || []).filter((r) => r.source === (scene.sourceLabel || scene.filePath) && r.plan === "keep");
  const even = (n) => Math.max(2, Math.floor(n / 2) * 2);
  for (const scene of scenes) {
    if (scene.crop) {
      kept.push(scene);
      continue;
    }
    const size = await (opts.probe ? opts.probe(scene) : probeSceneSize(opts.ffmpegPath, scene)).catch(() => null);
    const panel = sceneCropPanel(scene, size, { width: opts.width, height: opts.height, isVertical: true, motion: opts.motion, outScale: opts.outScale, boxblur: opts.boxblur });
    const fill = panel ? Math.max(panel.slotW / panel.srcW, panel.slotH / panel.srcH) : 0;
    if (!size || fill <= AF_PANEL_MAX_UPSCALE) {
      kept.push(scene);
      continue;
    }
    let cw = Math.ceil(opts.width * opts.outScale / AF_PANEL_MAX_UPSCALE / 2) * 2;
    while (panelFitWidth(cw, opts.width, opts.outScale) < opts.width) cw += 2;
    cw = Math.min(cw, even(size.width));
    const fgW = panelFitWidth(cw, opts.width, opts.outScale);
    const ch = Math.min(even(size.height), even(cw * opts.height / fgW * PANEL_MAX_FILL));
    let crop = { x: Math.round((size.width - cw) / 2), y: Math.round((size.height - ch) / 2), w: cw, h: ch };
    const label = scene.sourceLabel || scene.filePath;
    const rows = rowsOf(scene);
    const srcText = (_a = rows.find((r) => r.sourceTextPx)) == null ? void 0 : _a.sourceTextPx;
    const dropScene = (textPx2, reason, extra = {}) => {
      for (const r of rows) Object.assign(r, __spreadValues({ plan: "drop", textPx: textPx2, reason }, extra));
      if (opts.mode === "refuse") throw new Error(`Render blocked: ${label}: ${reason}.`);
      console.info(`[video-upscale] ${label}: dropped: ${reason}`);
      kept.push(null);
    };
    let edgeClip;
    if (srcText) {
      const best = panelTextPx(srcText, cw);
      if (best < MIN_TEXT_PX_AT_1080) {
        dropScene(best, `its ${fill.toFixed(2)}x cover crop passes the AF crop limit, and framed at the limit its ${srcText}px text is ${best}px (needs ${MIN_TEXT_PX_AT_1080}px)`);
        continue;
      }
      const frame = await readFrame(opts.ffmpegPath, scene, size).catch(() => null);
      if (!frame) {
        dropScene(null, `its ${fill.toFixed(2)}x cover crop passes the AF crop limit, and its frame could not be read to place a crop that cuts no text`);
        continue;
      }
      const index = buildEdgeIndex(frame);
      const measured = { smallRunPx: srcText, fontPx: srcText, readableWidth: Math.floor(1080 * srcText / MIN_TEXT_PX_AT_1080), lines: 0 };
      const snap = snapPanelToTextGaps(index, { crop, pixelRatio: 1 }, { measured, searchFraction: 0.5, maxWidth: cw + 64 });
      if (snap.clip.clipped) {
        dropScene(snap.textPx, `its ${fill.toFixed(2)}x cover crop passes the AF crop limit, and every ${cw}px crop that fits cuts a line of text (lines wider than the readable width)`, { edgeClip: snap.clip });
        continue;
      }
      crop = snap.crop;
      edgeClip = snap.clip;
    }
    const drawn = panelCropPanel(crop, { width: opts.width, height: opts.height }, { outScale: opts.outScale });
    const scale = drawn.slotW / drawn.srcW;
    const textPx = srcText ? Math.round(srcText * scale * 10) / 10 : null;
    if (textPx != null && textPx < MIN_TEXT_PX_AT_1080) {
      dropScene(textPx, `its ${fill.toFixed(2)}x cover crop passes the AF crop limit, and framed at ${scale.toFixed(2)}x its ${srcText}px text is ${textPx}px (needs ${MIN_TEXT_PX_AT_1080}px)`);
      continue;
    }
    for (const r of rows) Object.assign(r, __spreadValues({ plan: "panel", textPx, reason: `framed at ${scale.toFixed(2)}x (its cover crop would enlarge it ${fill.toFixed(2)}x, past the AF crop limit)` }, edgeClip ? { edgeClip } : {}));
    console.info(`[video-upscale] ${label}: ${size.width}x${size.height} would fill ${fill.toFixed(2)}x; framed ${crop.w}x${crop.h} at ${scale.toFixed(2)}x${textPx != null ? `, text ${textPx}px` : ""}`);
    kept.push(__spreadProps(__spreadValues({}, scene), { crop, fit: "cover" }));
  }
  const out = moveDroppedTime(scenes, kept);
  if (!out.length) throw new Error("Render blocked: no source still is readable in a vertical video. Use a mobile-width capture or a photo.");
  return out;
}
async function framedSceneStill(ffmpegPath, scene, opts) {
  const still = __spreadProps(__spreadValues({}, scene), { duration: 0.5 });
  const prep = buildScenePrepFilter(0, still, {
    width: opts.width,
    height: opts.height,
    isVertical: true,
    fps: opts.fps,
    caps: opts.caps,
    outScale: opts.outScale
  });
  const input = scene.type === "image" ? ["-framerate", String(opts.fps), "-loop", "1", "-t", "0.5", "-i", scene.filePath] : ["-i", scene.filePath];
  try {
    await runFfmpegOrThrow(
      ffmpegPath,
      ["-y", "-hide_banner", "-loglevel", "error", ...input, "-filter_complex", prep, "-map", "[v0]", "-frames:v", "1", "-update", "1", opts.outPath],
      "end-card base",
      opts.signal
    );
    return await readFile2(opts.outPath);
  } catch (e) {
    return null;
  }
}

// src/video/voice-lock.ts
import { createHash as createHash2 } from "crypto";
function voiceScriptHash(script) {
  return createHash2("sha256").update(String(script || "").trim()).digest("hex").slice(0, 16);
}
function readVoiceRecording(aiMeta) {
  const v = (aiMeta || {}).voiceRecording;
  if (!v || typeof v !== "object") return null;
  const sourceHash = typeof v.sourceHash === "string" ? v.sourceHash : "";
  const script = typeof v.script === "string" ? v.script.trim() : "";
  const voiceId = typeof v.voiceId === "string" ? v.voiceId.trim() : "";
  if (!sourceHash || !script || !voiceId) return null;
  return __spreadValues(__spreadValues(__spreadValues({ sourceHash, script, voiceId }, typeof v.at === "string" ? { at: v.at } : {}), typeof v.audioUrl === "string" && v.audioUrl.trim() ? { audioUrl: v.audioUrl.trim() } : {}), typeof v.sourceFile === "string" && v.sourceFile.trim() ? { sourceFile: v.sourceFile.trim() } : {});
}
function reusableVoiceScript(recorded, storedScript, voiceId) {
  if (!recorded) return null;
  if (recorded.voiceId !== String(voiceId || "").trim()) return null;
  if (recorded.sourceHash !== voiceScriptHash(storedScript)) return null;
  return recorded.script;
}

// src/video/tts.ts
import { access, mkdir as mkdir5, readFile as readFile4, unlink as unlink4, writeFile as writeFile4 } from "fs/promises";
import { constants as fsConstants } from "fs";
import { spawnSync as spawnSync4 } from "child_process";
import { createHash as createHash4, randomUUID as randomUUID4 } from "crypto";
import { dirname as dirname3, join as join5 } from "path";
import { homedir, tmpdir as tmpdir4 } from "os";
import { createRequire as createRequire2 } from "module";
import { fileURLToPath } from "url";

// src/video/edge-ssml.ts
import { createHash as createHash3, randomBytes } from "crypto";
import { createWriteStream } from "fs";
import { mkdir as mkdir3, unlink as unlink2 } from "fs/promises";
import { dirname, join as join3 } from "path";
import { createRequire } from "module";
import { finished } from "stream/promises";
var EMPHASIS_PHRASES = [
  "slowing down",
  "waste your time and money",
  "waste",
  "integrated system",
  "integrated platform",
  "book a demo today",
  "book your demo today",
  "book your free demo today",
  "book a demo",
  "book your demo"
];
function escapeXmlText(value) {
  return value.replace(/[<>&"']/g, (c) => {
    switch (c) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case '"':
        return "&quot;";
      case "'":
        return "&apos;";
      default:
        return c;
    }
  });
}
function injectVoiceoverEmphasis(text) {
  const raw = (text || "").replace(/\s+/g, " ").trim();
  if (!raw) return "";
  const phrases = [...EMPHASIS_PHRASES].sort((a, b) => b.length - a.length);
  const lower = raw.toLowerCase();
  const spans = [];
  for (const phrase of phrases) {
    const needle = phrase.toLowerCase();
    let from = 0;
    while (from < lower.length) {
      const idx = lower.indexOf(needle, from);
      if (idx < 0) break;
      const end = idx + needle.length;
      const overlaps = spans.some((s) => idx < s.end && end > s.start);
      if (!overlaps) spans.push({ start: idx, end });
      from = idx + needle.length;
    }
  }
  spans.sort((a, b) => a.start - b.start);
  let out = "";
  if (!spans.length) {
    out = escapeXmlText(raw);
  } else {
    let cursor = 0;
    for (const span of spans) {
      if (span.start > cursor) out += escapeXmlText(raw.slice(cursor, span.start));
      out += `<emphasis level="strong">${escapeXmlText(raw.slice(span.start, span.end))}</emphasis>`;
      cursor = span.end;
    }
    if (cursor < raw.length) out += escapeXmlText(raw.slice(cursor));
  }
  return injectSsmlBreaksEscaped(out);
}
function buildEdgeVoiceoverSsml(input) {
  const voice = (input.voice || "en-US-AndrewNeural").trim() || "en-US-AndrewNeural";
  const lang = (input.lang || voice.slice(0, 5) || "en-US").trim() || "en-US";
  const rate = (input.rate || "+8%").trim() || "+8%";
  const pitch = (input.pitch || "+2Hz").trim() || "+2Hz";
  const volume = (input.volume || "default").trim() || "default";
  const body = injectVoiceoverEmphasis(input.text);
  return [
    `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${escapeXmlText(lang)}">`,
    `  <voice name="${escapeXmlText(voice)}">`,
    `    <prosody rate="${escapeXmlText(rate)}" pitch="${escapeXmlText(pitch)}" volume="${escapeXmlText(volume)}">`,
    `      ${body}`,
    `    </prosody>`,
    `  </voice>`,
    `</speak>`
  ].join("\n");
}
function loadEdgeDeps() {
  const req = createRequire(
    typeof __filename !== "undefined" ? __filename : join3(process.cwd(), "package.json")
  );
  let WebSocket;
  let drm;
  try {
    WebSocket = req("ws");
  } catch (e) {
    throw new Error("ws is required for Edge SSML TTS (peer of node-edge-tts)");
  }
  try {
    drm = req("node-edge-tts/dist/drm.js");
  } catch (e) {
    try {
      drm = req("node-edge-tts/dist/drm.cjs");
    } catch (e2) {
      throw new Error("node-edge-tts DRM helpers are required for Edge SSML TTS");
    }
  }
  return { WebSocket, drm };
}
async function synthesizeEdgeSsml(ssml, outPath, opts) {
  var _a;
  const doc = (ssml || "").trim();
  if (!doc) throw new Error("SSML is required");
  const { WebSocket, drm } = loadEdgeDeps();
  const timeoutMs = (_a = opts == null ? void 0 : opts.timeoutMs) != null ? _a : 6e4;
  const outputFormat = (opts == null ? void 0 : opts.outputFormat) || "audio-24khz-48kbitrate-mono-mp3";
  const token = drm.generateSecMsGecToken_V2();
  const chromiumMajor = String(drm.CHROMIUM_FULL_VERSION || "143.0.0.0").split(".")[0] || "143";
  await mkdir3(dirname(outPath), { recursive: true });
  await unlink2(outPath).catch(() => void 0);
  const chunks = [];
  await new Promise((resolve, reject) => {
    const started = Date.now();
    const ws = new WebSocket(
      `wss://api.msedgeservices.com/tts/cognitiveservices/websocket/v1?Ocp-Apim-Subscription-Key=${drm.TRUSTED_CLIENT_TOKEN}&Sec-MS-GEC=${token}&Sec-MS-GEC-Version=${drm.SEC_MS_GEC_VERSION_V2}`,
      {
        host: "speech.platform.bing.com",
        origin: "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold",
        headers: {
          Pragma: "no-cache",
          "Cache-Control": "no-cache",
          "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromiumMajor}.0.0.0 Safari/537.36 Edg/${chromiumMajor}.0.0.0`,
          "Accept-Encoding": "gzip, deflate, br, zstd",
          "Accept-Language": "en-US,en;q=0.9"
        }
      }
    );
    let settled = false;
    const finish = (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try {
        ws.terminate();
      } catch (e) {
      }
      if (err) reject(err);
      else resolve();
    };
    const timer = setTimeout(
      () => finish(new Error("Timed out waiting for Edge SSML TTS")),
      Math.max(5e3, timeoutMs - (Date.now() - started))
    );
    ws.on("error", (err) => finish(err instanceof Error ? err : new Error(String(err))));
    ws.on("close", (code) => {
      if (!settled) finish(new Error(`WebSocket closed before turn.end (code ${code})`));
    });
    ws.on("open", () => {
      ws.send(
        `Content-Type:application/json; charset=utf-8\r
Path:speech.config\r
\r
` + JSON.stringify({
          context: {
            synthesis: {
              audio: {
                metadataoptions: {
                  sentenceBoundaryEnabled: "false",
                  wordBoundaryEnabled: "false"
                },
                outputFormat
              }
            }
          }
        })
      );
      const requestId = randomBytes(16).toString("hex");
      ws.send(
        `X-RequestId:${requestId}\r
Content-Type:application/ssml+xml\r
Path:ssml\r
\r
` + doc
      );
    });
    ws.on("message", (data, isBinary) => {
      if (isBinary) {
        const buf = Buffer.isBuffer(data) ? data : Buffer.from(data);
        if (buf.length < 2) {
          finish(new Error("Invalid audio frame header"));
          return;
        }
        const payloadOffset = buf.readUInt16BE(0) + 2;
        if (payloadOffset > buf.length) {
          finish(new Error("Invalid audio frame header length"));
          return;
        }
        const audioData = buf.subarray(payloadOffset);
        if (audioData.length > 0) chunks.push(Buffer.from(audioData));
        return;
      }
      const message = data.toString();
      if (message.includes("Path:turn.end")) finish();
    });
  });
  if (!chunks.length) throw new Error("Edge SSML TTS returned no audio");
  const bytes = Buffer.concat(chunks);
  const stream = createWriteStream(outPath);
  stream.write(bytes);
  stream.end();
  await finished(stream);
  return bytes;
}

// src/video/platform-tts.ts
var ROB_HSKRG_VOICE_ID = "FuTer9FwKXtQWNVaEkED";
var HSKRG_PLATFORM_TTS_VOICE_ID = ROB_HSKRG_VOICE_ID;
function storedPlatformVoiceId(header, allowedVoiceIds) {
  const id = (header || "").trim();
  if (!id || id === "platform:elevenlabs" || id === ROB_HSKRG_VOICE_ID) return ROB_HSKRG_VOICE_ID;
  if (allowedVoiceIds == null ? void 0 : allowedVoiceIds.some((v) => v.trim() && v.trim() === id)) return id;
  throw new Error(
    "Only the Rob-HSKRG voice is allowed. Andrew, platform:elevenlabs, and an empty voice id are not stored."
  );
}
function hskrgPlatformOrigin() {
  var _a, _b, _c;
  return (((_a = process.env.HSKRG_PLATFORM_ORIGIN) == null ? void 0 : _a.trim()) || ((_b = process.env.NEXT_PUBLIC_HSKRG_PLATFORM_ORIGIN) == null ? void 0 : _b.trim()) || ((_c = process.env.HSKRG_PLATFORM_URL) == null ? void 0 : _c.trim()) || "https://platform.hskrg.com").replace(/\/$/, "");
}
function hskrgPlatformConnectSecret() {
  var _a, _b, _c, _d;
  return ((_a = process.env.HSKRG_TTS_SECRET) == null ? void 0 : _a.trim()) || ((_b = process.env.HSKRG_GBP_CONNECT_SECRET) == null ? void 0 : _b.trim()) || ((_c = process.env.HSKRG_TTS_CONNECT_SECRET) == null ? void 0 : _c.trim()) || ((_d = process.env.CRON_SECRET) == null ? void 0 : _d.trim()) || "";
}
function hskrgPlatformTtsConfigured() {
  return Boolean(hskrgPlatformConnectSecret());
}
async function synthesizeViaHskrgPlatform(input) {
  var _a, _b, _c, _d, _e;
  const secret = hskrgPlatformConnectSecret();
  if (!secret) return null;
  const text = (input.text || "").trim();
  if (!text) throw new Error("voiceover text is required");
  const origin = hskrgPlatformOrigin();
  let res;
  try {
    res = await fetch(`${origin}/api/staff/social/tts`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
        Accept: "audio/mpeg"
      },
      body: JSON.stringify({
        text,
        voiceId: ((_a = input.voiceId) == null ? void 0 : _a.trim()) || void 0,
        modelId: ((_b = input.modelId) == null ? void 0 : _b.trim()) || void 0,
        product: ((_c = input.product) == null ? void 0 : _c.trim()) || void 0,
        workspace: ((_d = input.workspace) == null ? void 0 : _d.trim()) || void 0,
        postId: ((_e = input.postId) == null ? void 0 : _e.trim()) || void 0
      }),
      signal: AbortSignal.timeout(12e4)
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const timedOut = /timeout|aborted/i.test(message);
    console.error("[hskrg/social] platform TTS response", {
      product: input.product || "",
      workspace: input.workspace || "",
      postId: input.postId || "",
      status: timedOut ? 504 : 0,
      body: message.slice(0, 500)
    });
    throw new Error(
      timedOut ? "HSKRG platform TTS timed out after 120s." : `HSKRG platform TTS failed: ${message}`
    );
  }
  if (!res.ok) {
    const detail = (await res.text().catch(() => "")).slice(0, 400);
    let message = detail;
    try {
      const json = JSON.parse(detail);
      if (json.error) message = json.error;
    } catch (e) {
    }
    console.error("[hskrg/social] platform TTS response", {
      product: input.product || "",
      workspace: input.workspace || "",
      postId: input.postId || "",
      status: res.status,
      body: message.slice(0, 500)
    });
    if (res.status === 409) {
      throw new Error(message || "Voice cap reached: awaiting Rob's approval.");
    }
    if (res.status === 429) {
      throw new Error(message || "This workspace is over its monthly voice cap.");
    }
    throw new Error(`HSKRG platform TTS ${res.status}: ${message || res.statusText}`);
  }
  const bytes = Buffer.from(await res.arrayBuffer());
  if (!bytes.length) throw new Error("HSKRG platform TTS returned empty audio");
  return {
    bytes,
    voiceId: storedPlatformVoiceId(res.headers.get("x-hskrg-tts-voice"), input.allowedVoiceIds),
    modelId: res.headers.get("x-hskrg-tts-model") || "elevenlabs"
  };
}

// src/video/voiceover-polish.ts
import { spawnSync as spawnSync3 } from "child_process";
import { mkdir as mkdir4, readFile as readFile3, unlink as unlink3, writeFile as writeFile3 } from "fs/promises";
import { dirname as dirname2, join as join4 } from "path";
import { tmpdir as tmpdir3 } from "os";
import { randomUUID as randomUUID3 } from "crypto";
var VOICEOVER_PLAYBACK_RATE = 1;
var VOICEOVER_MAX_SILENCE_SECONDS = 0.25;
var VOICEOVER_PRESENCE_HZ = 4e3;
var VOICEOVER_PRESENCE_GAIN_DB = 0;
var VOICEOVER_LOUDNORM_I = -16;
var VOICEOVER_FADE_IN_SECONDS = 0.03;
var VOICEOVER_START_PAD_MS = 0;
function buildVoiceoverPolishFilter(_rate = VOICEOVER_PLAYBACK_RATE) {
  void _rate;
  return `afade=t=in:st=0:d=${VOICEOVER_FADE_IN_SECONDS},aresample=44100,loudnorm=I=${VOICEOVER_LOUDNORM_I}:TP=-1.5:LRA=11`;
}
function polishEnabled(explicit) {
  if (explicit === false) return false;
  if (explicit === true) return true;
  const env = (process.env.SOCIAL_TTS_POLISH || "").trim().toLowerCase();
  if (env === "0" || env === "false" || env === "off" || env === "no") return false;
  return true;
}
function inputExtForMime(mime) {
  if (mime == null ? void 0 : mime.includes("wav")) return ".wav";
  return ".mp3";
}
async function unlinkQuiet(path) {
  await unlink3(path).catch(() => void 0);
}
async function polishVoiceoverAudio(input) {
  var _a, _b, _c;
  const filter = buildVoiceoverPolishFilter(input.rate);
  const outPath = ((_a = input.outPath) == null ? void 0 : _a.trim()) || join4(tmpdir3(), `hskrg-social-vo-polish-${randomUUID3()}.mp3`);
  if (!polishEnabled(input.enabled)) {
    if ((_b = input.outPath) == null ? void 0 : _b.trim()) {
      await mkdir4(dirname2(outPath), { recursive: true });
      await unlinkQuiet(outPath);
      await writeFile3(outPath, input.bytes);
    }
    return {
      bytes: input.bytes,
      path: outPath,
      mimeType: "audio/mpeg",
      polished: false,
      filter
    };
  }
  if (!((_c = input.bytes) == null ? void 0 : _c.length)) {
    throw new Error("polishVoiceoverAudio: empty input bytes");
  }
  const ffmpegPath = await ensureFfmpegPath();
  const ext = inputExtForMime(input.mimeType);
  const inPath = join4(tmpdir3(), `hskrg-social-vo-raw-${randomUUID3()}${ext}`);
  await writeFile3(inPath, input.bytes);
  await mkdir4(dirname2(outPath), { recursive: true });
  await unlinkQuiet(outPath);
  const args = [
    "-y",
    "-i",
    inPath,
    "-af",
    filter,
    "-ar",
    "44100",
    "-codec:a",
    "libmp3lame",
    "-b:a",
    "192k",
    outPath
  ];
  const run = spawnSync3(
    /*turbopackIgnore: true*/
    ffmpegPath,
    args,
    { encoding: "utf8" }
  );
  await unlinkQuiet(inPath);
  if (run.status !== 0) {
    console.warn(
      "[hskrg/social] voiceover polish failed; using raw TTS:",
      (run.stderr || run.stdout || "").slice(-400)
    );
    await writeFile3(outPath, input.bytes);
    return {
      bytes: input.bytes,
      path: outPath,
      mimeType: "audio/mpeg",
      polished: false,
      filter
    };
  }
  const bytes = await readFile3(outPath);
  if (!bytes.length) {
    await writeFile3(outPath, input.bytes);
    return {
      bytes: input.bytes,
      path: outPath,
      mimeType: "audio/mpeg",
      polished: false,
      filter
    };
  }
  return { bytes, path: outPath, mimeType: "audio/mpeg", polished: true, filter };
}

// src/video/tts.ts
var import_meta = {};
var DEFAULT_SOCIAL_VOICE = "en-US-AndrewNeural";
var DEFAULT_SOCIAL_VOICE_RATE = "+0%";
function naturalVoiceRate(rate) {
  const r = String(rate || "").trim();
  const m = /^([+-]?)(\d+(?:\.\d+)?)%$/.exec(r);
  if (!m) return DEFAULT_SOCIAL_VOICE_RATE;
  if (m[1] === "-" && Number(m[2]) > 0) return r;
  return DEFAULT_SOCIAL_VOICE_RATE;
}
var DEFAULT_SOCIAL_VOICE_PITCH = "+2Hz";
var ROB_ARCHIVE_VOICE_FILENAME = "rob_bobby_g.mp3";
var ROB_ARCHIVE_VOICE_ID = "archive:rob_bobby_g";
var ROB_LOCAL_VOICE_ID = "local:rob_clone";
function resolveEdgeVoice(input) {
  const fromEnv = (process.env.SOCIAL_TTS_VOICE || "").trim();
  return (input || fromEnv || DEFAULT_SOCIAL_VOICE).trim() || DEFAULT_SOCIAL_VOICE;
}
function mimeForPath(path) {
  const lower = path.toLowerCase();
  if (lower.endsWith(".m4a") || lower.endsWith(".mp4")) return "audio/mp4";
  if (lower.endsWith(".wav")) return "audio/wav";
  return "audio/mpeg";
}
function packageRootCandidates() {
  const out = [];
  try {
    const here = dirname3(fileURLToPath(import_meta.url));
    out.push(join5(here, ".."), join5(here, "../.."));
  } catch (e) {
  }
  try {
    const cjsDir = typeof __dirname !== "undefined" ? __dirname : "";
    if (cjsDir) out.push(join5(cjsDir, ".."), join5(cjsDir, "../.."));
  } catch (e) {
  }
  try {
    const req = createRequire2(
      typeof __filename !== "undefined" ? __filename : join5(process.cwd(), "package.json")
    );
    out.push(dirname3(req.resolve("@hskrg/social/package.json")));
  } catch (e) {
  }
  return [...new Set(out)];
}
function resolveArchiveVoiceoverCandidates(explicit) {
  const home = homedir();
  const cwd = process.cwd();
  const envFile = (process.env.SOCIAL_VOICEOVER_FILE || "").trim();
  const useBundled = (process.env.SOCIAL_TTS_USE_ARCHIVE || "").trim() === "1" || (process.env.SOCIAL_TTS_USE_ARCHIVE || "").trim().toLowerCase() === "true";
  const names = [ROB_ARCHIVE_VOICE_FILENAME, "voice_preview_bobby_g_cwn_clone.mp3"];
  const dirs = useBundled ? [
    ...packageRootCandidates().map((root) => join5(root, "assets", "voices")),
    join5(cwd, "vendor", "@hskrg", "social", "assets", "voices"),
    join5(cwd, "assets", "voices"),
    join5(home, "hskrg-voice-archive", "previews"),
    join5(home, "pavilion", "promo-videos", "voices", "elevenlabs-archive", "previews")
  ] : [];
  const fromDirs = dirs.flatMap((dir) => names.map((n) => join5(dir, n)));
  return [...new Set([explicit == null ? void 0 : explicit.trim(), envFile, ...fromDirs].filter(Boolean))];
}
async function firstReadable(paths) {
  for (const p of paths) {
    try {
      await access(p, fsConstants.R_OK);
      return p;
    } catch (e) {
    }
  }
  return null;
}
async function resolveArchiveVoiceoverPath(explicit) {
  return firstReadable(resolveArchiveVoiceoverCandidates(explicit));
}
function uniqueVoiceoverOutPath(text) {
  const hash = createHash4("sha1").update(text || "").update(randomUUID4()).digest("hex").slice(0, 12);
  return join5(tmpdir4(), `hskrg-social-vo-${hash}.mp3`);
}
async function loadArchiveVoiceover(outPath, explicit) {
  const src = await resolveArchiveVoiceoverPath(explicit);
  if (!src) return null;
  const bytes = await readFile4(src);
  if (!bytes.length) return null;
  await mkdir5(dirname3(outPath), { recursive: true });
  await writeFile4(outPath, bytes);
  return {
    bytes,
    path: outPath,
    mimeType: mimeForPath(src),
    voice: ROB_ARCHIVE_VOICE_ID,
    rate: "0%",
    pitch: "+0Hz",
    provider: "archive"
  };
}
async function synthesizeEdge(text, voice, rate, pitch, volume, outPath) {
  var _a;
  await mkdir5(dirname3(outPath), { recursive: true });
  await unlink4(outPath).catch(() => void 0);
  try {
    const ssml = buildEdgeVoiceoverSsml({ text, voice, rate, pitch, volume });
    return await synthesizeEdgeSsml(ssml, outPath);
  } catch (ssmlErr) {
    console.warn(
      "[hskrg/social] Edge SSML speaker failed; falling back to node-edge-tts:",
      ssmlErr instanceof Error ? ssmlErr.message : ssmlErr
    );
  }
  let EdgeTTS;
  try {
    const mod = await import("node-edge-tts");
    EdgeTTS = mod.EdgeTTS || ((_a = mod.default) == null ? void 0 : _a.EdgeTTS);
    if (!EdgeTTS) throw new Error("EdgeTTS export missing");
  } catch (err) {
    throw new Error(
      `node-edge-tts is required for voiceover. Install it as a peer of @hskrg/social. ${err instanceof Error ? err.message : ""}`.trim()
    );
  }
  await unlink4(outPath).catch(() => void 0);
  const tts = new EdgeTTS({
    voice,
    lang: voice.slice(0, 5) || "en-US",
    rate,
    pitch,
    volume
  });
  await tts.ttsPromise(text, outPath);
  const bytes = await readFile4(outPath);
  if (!bytes.length) {
    throw new Error("edge-tts returned an empty audio file");
  }
  return bytes;
}
function wantsArchive(input) {
  var _a;
  if (input.forceEdge || input.skipLocalClone || input.skipPlatform) return false;
  if ((process.env.SOCIAL_TTS_FORCE_EDGE || "").trim() === "1") return false;
  if ((process.env.SOCIAL_TTS_FORCE_EDGE || "").trim().toLowerCase() === "true") return false;
  if ((_a = input.voiceoverFile) == null ? void 0 : _a.trim()) return true;
  if ((process.env.SOCIAL_VOICEOVER_FILE || "").trim()) return true;
  const use = (process.env.SOCIAL_TTS_USE_ARCHIVE || "").trim();
  return use === "1" || use.toLowerCase() === "true";
}
function localTtsBaseUrl() {
  return (process.env.SOCIAL_LOCAL_TTS_URL || process.env.ROB_TTS_URL || "").trim().replace(/\/$/, "");
}
async function fetchLocalCloneBytes(text) {
  const base = localTtsBaseUrl();
  if (!base) return null;
  const token = (process.env.SOCIAL_LOCAL_TTS_TOKEN || process.env.ROB_TTS_TOKEN || "").trim();
  const headers = { "Content-Type": "application/json", Accept: "audio/mpeg" };
  if (token) headers.Authorization = `Bearer ${token}`;
  let res;
  try {
    res = await fetch(`${base}/v1/tts`, {
      method: "POST",
      headers,
      body: JSON.stringify({ text }),
      signal: AbortSignal.timeout(18e4)
    });
  } catch (err) {
    console.warn(
      "[hskrg/social] local Rob TTS unreachable; falling back:",
      err instanceof Error ? err.message : err
    );
    return null;
  }
  if (!res.ok) {
    const detail = (await res.text().catch(() => "")).slice(0, 200);
    console.warn(`[hskrg/social] local Rob TTS ${res.status}: ${detail || res.statusText}`);
    return null;
  }
  const bytes = Buffer.from(await res.arrayBuffer());
  if (!bytes.length) {
    console.warn("[hskrg/social] local Rob TTS returned empty audio");
    return null;
  }
  return bytes;
}
async function concatPhrasesWithSilence(parts, outPath) {
  if (!parts.length) return null;
  if (parts.length === 1 && parts[0].pauseAfterMs <= 0) return parts[0].bytes;
  const ffmpegPath = await ensureFfmpegPath();
  const work = join5(tmpdir4(), `hskrg-vo-pause-${randomUUID4()}`);
  await mkdir5(work, { recursive: true });
  const listPath = join5(work, "list.txt");
  const lines = [];
  try {
    for (let i = 0; i < parts.length; i++) {
      const phrasePath = join5(work, `p${i}.mp3`);
      await writeFile4(phrasePath, parts[i].bytes);
      lines.push(`file '${phrasePath.replace(/'/g, "'\\''")}'`);
      const pauseMs = parts[i].pauseAfterMs;
      if (pauseMs > 0 && i < parts.length - 1) {
        const silencePath = join5(work, `s${i}.mp3`);
        const dur = (pauseMs / 1e3).toFixed(3);
        const silence = spawnSync4(
          /*turbopackIgnore: true*/
          ffmpegPath,
          [
            "-y",
            "-f",
            "lavfi",
            "-i",
            `anullsrc=r=44100:cl=mono`,
            "-t",
            dur,
            "-c:a",
            "libmp3lame",
            "-b:a",
            "192k",
            silencePath
          ],
          { encoding: "utf8" }
        );
        if (silence.status !== 0) {
          console.warn("[hskrg/social] pause silence gen failed:", (silence.stderr || "").slice(-200));
          continue;
        }
        lines.push(`file '${silencePath.replace(/'/g, "'\\''")}'`);
      }
    }
    await writeFile4(listPath, `${lines.join("\n")}
`);
    await unlink4(outPath).catch(() => void 0);
    const concat = spawnSync4(
      /*turbopackIgnore: true*/
      ffmpegPath,
      ["-y", "-f", "concat", "-safe", "0", "-i", listPath, "-c", "copy", outPath],
      { encoding: "utf8" }
    );
    if (concat.status !== 0) {
      console.warn("[hskrg/social] pause concat failed:", (concat.stderr || "").slice(-300));
      return null;
    }
    return await readFile4(outPath);
  } finally {
    for (const name of ["list.txt", ...parts.map((_, i) => `p${i}.mp3`), ...parts.map((_, i) => `s${i}.mp3`)]) {
      await unlink4(join5(work, name)).catch(() => void 0);
    }
  }
}
async function synthesizePlatform(text, outPath, opts) {
  if (!hskrgPlatformTtsConfigured()) return null;
  const { assertProviderSpend, elevenLabsEstimateUsd } = await import("./spend-cap-F3R6R5ZW.js");
  await assertProviderSpend("elevenlabs", elevenLabsEstimateUsd(text.length));
  try {
    const result = await synthesizeViaHskrgPlatform({
      text,
      voiceId: opts == null ? void 0 : opts.voiceId,
      product: opts == null ? void 0 : opts.product,
      workspace: opts == null ? void 0 : opts.workspace,
      postId: opts == null ? void 0 : opts.postId,
      allowedVoiceIds: opts == null ? void 0 : opts.allowedVoiceIds
    });
    if (!(result == null ? void 0 : result.bytes.length)) throw new Error("HSKRG platform TTS returned empty audio");
    await mkdir5(dirname3(outPath), { recursive: true });
    await unlink4(outPath).catch(() => void 0);
    await writeFile4(outPath, result.bytes);
    return {
      bytes: result.bytes,
      path: outPath,
      mimeType: "audio/mpeg",
      voice: storedPlatformVoiceId(result.voiceId || HSKRG_PLATFORM_TTS_VOICE_ID, opts == null ? void 0 : opts.allowedVoiceIds),
      rate: "0%",
      pitch: "+0Hz",
      provider: "platform"
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[hskrg/social] platform TTS", {
      product: (opts == null ? void 0 : opts.product) || "",
      workspace: (opts == null ? void 0 : opts.workspace) || "",
      postId: (opts == null ? void 0 : opts.postId) || "",
      error: message.slice(0, 500)
    });
    throw err instanceof Error ? err : new Error(message);
  }
}
async function synthesizeLocalClone(text, outPath) {
  if (!localTtsBaseUrl()) return null;
  const phrases = splitVoiceoverPhrases(text);
  const usePhrases = phrases.length > 1;
  let bytes = null;
  if (usePhrases) {
    const parts = [];
    for (const phrase of phrases) {
      const chunk = await fetchLocalCloneBytes(phrase.text);
      if (!(chunk == null ? void 0 : chunk.length)) {
        parts.length = 0;
        break;
      }
      parts.push({ bytes: chunk, pauseAfterMs: phrase.pauseAfterMs });
    }
    if (parts.length === phrases.length) {
      bytes = await concatPhrasesWithSilence(parts, outPath);
    }
  }
  if (!(bytes == null ? void 0 : bytes.length)) {
    bytes = await fetchLocalCloneBytes(text);
    if (!(bytes == null ? void 0 : bytes.length)) return null;
    await mkdir5(dirname3(outPath), { recursive: true });
    await unlink4(outPath).catch(() => void 0);
    await writeFile4(outPath, bytes);
  }
  return {
    bytes,
    path: outPath,
    mimeType: "audio/mpeg",
    voice: ROB_LOCAL_VOICE_ID,
    rate: "0%",
    pitch: "+0Hz",
    provider: "local"
  };
}
async function synthesizeVoiceover(input) {
  var _a, _b;
  assertSocialProductionEnabled("synthesizeVoiceover");
  const text = (input.text || "").trim();
  const rate = naturalVoiceRate(input.rate || process.env.SOCIAL_TTS_RATE || DEFAULT_SOCIAL_VOICE_RATE);
  const pitch = (input.pitch || process.env.SOCIAL_TTS_PITCH || DEFAULT_SOCIAL_VOICE_PITCH).trim() || DEFAULT_SOCIAL_VOICE_PITCH;
  const volume = (input.volume || "default").trim() || "default";
  const outPath = ((_a = input.outPath) == null ? void 0 : _a.trim()) || uniqueVoiceoverOutPath(text);
  if (wantsArchive(input)) {
    const archived = await loadArchiveVoiceover(outPath, input.voiceoverFile);
    if (archived) return archived;
    if (!text) {
      throw new Error(
        `Archive voiceover file not found (SOCIAL_VOICEOVER_FILE / voiceoverFile / SOCIAL_TTS_USE_ARCHIVE).`
      );
    }
  }
  if (!text) throw new Error("voiceover text is required");
  const forceEdge = Boolean(input.forceEdge) || (process.env.SOCIAL_TTS_FORCE_EDGE || "").trim() === "1" || (process.env.SOCIAL_TTS_FORCE_EDGE || "").trim().toLowerCase() === "true";
  let raw = null;
  if (!forceEdge && !input.skipPlatform) {
    raw = await synthesizePlatform(text, outPath, {
      voiceId: input.elevenLabsVoiceId,
      product: input.product,
      workspace: input.workspace,
      postId: input.postId,
      allowedVoiceIds: input.allowedVoiceIds
    });
  }
  if (!raw && !forceEdge && !input.skipLocalClone && !input.skipPlatform) {
    raw = await synthesizeLocalClone(text, outPath);
  }
  if (!raw) {
    const allowEdge = (process.env.SOCIAL_TTS_ALLOW_EDGE || "").trim() === "1" || (process.env.SOCIAL_TTS_ALLOW_EDGE || "").trim().toLowerCase() === "true" || Boolean(input.forceEdge);
    if (!allowEdge && !input.skipPlatform) {
      throw new Error(
        "Only the Rob-HSKRG voice is allowed. Andrew, platform:elevenlabs, and an empty voice id are not stored."
      );
    }
    const voice2 = resolveEdgeVoice(input.voice);
    const bytes = await synthesizeEdge(text, voice2, rate, pitch, volume, outPath);
    raw = { bytes, path: outPath, mimeType: "audio/mpeg", voice: voice2, rate, pitch, provider: "edge" };
  }
  const polished = await polishVoiceoverAudio({
    bytes: raw.bytes,
    outPath,
    mimeType: raw.mimeType === "audio/wav" ? "audio/wav" : "audio/mpeg"
  });
  const brandPath = !forceEdge && !input.skipPlatform;
  if (brandPath && raw.provider !== "platform" && raw.provider !== "archive") {
    throw new Error(
      "Only the Rob-HSKRG voice is allowed. Andrew, platform:elevenlabs, and an empty voice id are not stored."
    );
  }
  const allowed = /* @__PURE__ */ new Set([ROB_HSKRG_VOICE_ID, ...((_b = input.allowedVoiceIds) != null ? _b : []).map((v) => v.trim()).filter(Boolean)]);
  const voice = raw.provider === "platform" ? storedPlatformVoiceId(raw.voice, input.allowedVoiceIds) : raw.voice;
  if (!voice.trim() || brandPath && raw.provider === "platform" && !allowed.has(voice)) {
    throw new Error(
      "Only the Rob-HSKRG voice is allowed. Andrew, platform:elevenlabs, and an empty voice id are not stored."
    );
  }
  return __spreadProps(__spreadValues({}, raw), {
    bytes: polished.bytes,
    path: polished.path,
    mimeType: polished.mimeType,
    voice,
    rate: raw.provider === "edge" ? rate : "+0%",
    polished: polished.polished
  });
}

// src/video/output.ts
import { mkdtemp, readFile as readFile5, rm as rm3, writeFile as writeFile5 } from "fs/promises";
import { spawn as spawn2 } from "child_process";
import { tmpdir as tmpdir5 } from "os";
import { join as join6 } from "path";
function outputScaleArgs(inPath, outPath, width, height) {
  return [
    "-y",
    "-hide_banner",
    "-loglevel",
    "error",
    "-i",
    inPath,
    "-vf",
    `scale=${width}:${height}:flags=lanczos,setsar=1`,
    "-map",
    "0:v:0",
    "-map",
    "0:a?",
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-crf",
    "20",
    "-pix_fmt",
    "yuv420p",
    // One thread: the scale pass runs alone after the compositor freed its memory (small hosts).
    "-threads",
    "1",
    "-c:a",
    "copy",
    "-movflags",
    "+faststart",
    outPath
  ];
}
function runFfmpeg(ffmpegPath, args, signal) {
  return new Promise((resolve, reject) => {
    if (signal == null ? void 0 : signal.aborted) return reject(new Error("Generate video timed out. Try again, or use a shorter voiceover."));
    const child = spawn2(ffmpegPath, args, { stdio: ["ignore", "ignore", "pipe"] });
    let err = "";
    child.stderr.on("data", (c) => void (err = `${err}${c}`.slice(-600)));
    const onAbort = () => child.kill("SIGKILL");
    signal == null ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
    child.on("error", (e) => (signal == null ? void 0 : signal.removeEventListener("abort", onAbort), reject(e)));
    child.on("close", (code) => {
      signal == null ? void 0 : signal.removeEventListener("abort", onAbort);
      if (signal == null ? void 0 : signal.aborted) return reject(new Error("Generate video timed out. Try again, or use a shorter voiceover."));
      if (code !== 0) return reject(new Error(`FFmpeg output scale failed (exit ${code}): ${err.trim() || "no output"}`));
      resolve();
    });
  });
}
async function probeFile(path) {
  const f = await measureVideoFile(path);
  if (!f || !f.width || !f.height) return null;
  return { width: f.width, height: f.height, durationSec: f.durationSec, videoStreamSec: f.videoStreamSec, audioStreamSec: f.audioStreamSec, hasAudio: f.hasAudio, tool: f.tool };
}
async function finishRenderOutput(input) {
  const run = input.run || runFfmpeg;
  const probe = input.probe || probeFile;
  const dir = await mkdtemp(join6(tmpdir5(), "render-out-"));
  try {
    const inPath = join6(dir, "composed.mp4");
    await writeFile5(inPath, input.bytes);
    const first = await probe(inPath);
    if (!first) throw new Error("Render blocked: the rendered file could not be measured (ffprobe / ffmpeg could not read its size).");
    const { outputWidth: w, outputHeight: h } = input.layout;
    if (first.width === w && first.height === h) return { bytes: input.bytes, probe: first, scaled: false, args: [] };
    const outPath = join6(dir, "delivered.mp4");
    const args = outputScaleArgs(inPath, outPath, w, h);
    await run(input.ffmpegPath, args, input.signal);
    const bytes = await readFile5(outPath);
    if (!bytes.length) throw new Error("Render blocked: the output scale pass produced an empty file.");
    const last = await probe(outPath);
    if (!last) throw new Error("Render blocked: the delivered file could not be measured (ffprobe / ffmpeg could not read its size).");
    if (last.width !== w || last.height !== h) throw new Error(`Render blocked: the delivered file is ${last.width}x${last.height}, not ${w}x${h}.`);
    return { bytes, probe: last, scaled: true, args };
  } finally {
    await rm3(dir, { recursive: true, force: true }).catch(() => void 0);
  }
}

// src/video/pace-pauses.ts
import { randomUUID as randomUUID5 } from "crypto";
import { spawnSync as spawnSync5 } from "child_process";
import { mkdir as mkdir6, readFile as readFile6, rm as rm4, writeFile as writeFile6 } from "fs/promises";
import { tmpdir as tmpdir6 } from "os";
import { join as join7 } from "path";
var PACE_PAD_TARGET_WPS = 2.7;
var PACE_PAD_MARGIN = 0.1;
var PACE_PAD_MAX_PER_GAP = 0.6;
var PACE_SLOW_MAX = 0.03;
var PACE_TAIL_MAX_SECONDS = 1;
var PACE_RETIME_SLOWER = { targetWps: 2.6, maxPerGap: 0.8, maxTail: 1.5 };
var PACE_GAP_MIN_SECONDS = 0.12;
function parseSilenceDetect(stderr) {
  const gaps = [];
  let start = null;
  for (const line of String(stderr || "").split("\n")) {
    const s = /silence_start:\s*(-?[\d.]+)/.exec(line);
    if (s) {
      start = Math.max(0, Number(s[1]));
      continue;
    }
    const e = /silence_end:\s*([\d.]+)/.exec(line);
    if (e && start != null) {
      const end = Number(e[1]);
      if (Number.isFinite(end) && end > start) gaps.push({ start, end });
      start = null;
    }
  }
  return gaps;
}
function planPauseInserts(gaps, audioSeconds, needSeconds, maxPerGap = PACE_PAD_MAX_PER_GAP) {
  if (!(needSeconds > 0)) return { inserts: [], total: 0 };
  const inner = gaps.filter((g) => g.end - g.start >= PACE_GAP_MIN_SECONDS && g.start > 0.05 && g.end < audioSeconds - 0.05);
  if (!inner.length) return { inserts: [], total: 0 };
  const ranked = [...inner].sort((a, b) => b.end - b.start - (a.end - a.start));
  const per = Math.min(maxPerGap, needSeconds / ranked.length);
  const count = per < maxPerGap ? ranked.length : Math.min(ranked.length, Math.ceil(needSeconds / maxPerGap));
  const chosen = ranked.slice(0, count);
  const each = Math.min(maxPerGap, needSeconds / chosen.length);
  const inserts = chosen.map((g) => ({ at: Math.round((g.start + g.end) / 2 * 1e3) / 1e3, add: Math.round(each * 1e3) / 1e3 })).sort((a, b) => a.at - b.at);
  return { inserts, total: Math.round(inserts.reduce((t, x) => t + x.add, 0) * 1e3) / 1e3 };
}
function pauseSpliceFilter(inserts, sampleRate = 44100) {
  const fmt = `aformat=sample_fmts=fltp:sample_rates=${sampleRate}:channel_layouts=mono`;
  const parts = [];
  const labels = [];
  let from = 0;
  inserts.forEach((ins, i) => {
    parts.push(`[0:a]atrim=start=${from}:end=${ins.at},asetpts=PTS-STARTPTS,${fmt}[a${i}]`);
    parts.push(`anullsrc=r=${sampleRate}:cl=mono,atrim=duration=${ins.add},${fmt}[z${i}]`);
    labels.push(`[a${i}]`, `[z${i}]`);
    from = ins.at;
  });
  parts.push(`[0:a]atrim=start=${from},asetpts=PTS-STARTPTS,${fmt}[a${inserts.length}]`);
  labels.push(`[a${inserts.length}]`);
  parts.push(`${labels.join("")}concat=n=${labels.length}:v=0:a=1[out]`);
  return parts.join(";");
}
function planPaceRetime(input) {
  var _a, _b, _c, _d, _e;
  const target = (_a = input.targetWps) != null ? _a : PACE_PAD_TARGET_WPS;
  const before = input.audioSeconds;
  const none = { inserts: [], gapSeconds: 0, slow: 0, tail: 0, afterSeconds: before, afterWps: before > 0 ? input.words / before : 0 };
  if (!(input.words > 0) || !(before > 0) || !(target > 0) || input.words / before <= target) return none;
  const want = input.words / target + 0.02;
  const plan = planPauseInserts(input.gaps, before, want - before, (_b = input.maxPerGap) != null ? _b : PACE_PAD_MAX_PER_GAP);
  let length = before + plan.total;
  let slow = 0;
  if (length < want - 5e-3) {
    slow = Math.min((_c = input.maxSlow) != null ? _c : PACE_SLOW_MAX, want / length - 1);
    slow = Math.max(0, Math.ceil(slow * 1e4) / 1e4);
    slow = Math.min(slow, (_d = input.maxSlow) != null ? _d : PACE_SLOW_MAX);
    length *= 1 + slow;
  }
  let tail = 0;
  if (length < want - 5e-3) {
    tail = Math.min((_e = input.maxTail) != null ? _e : PACE_TAIL_MAX_SECONDS, Math.round((want - length) * 1e3) / 1e3);
    length += tail;
  }
  return { inserts: plan.inserts, gapSeconds: plan.total, slow, tail, afterSeconds: Math.round(length * 1e3) / 1e3, afterWps: input.words / length };
}
function paceRetimeFilter(plan, sampleRate = 44100) {
  const post = [];
  if (plan.slow > 0) post.push(`atempo=${(1 / (1 + plan.slow)).toFixed(5)}`);
  if (plan.tail > 0) post.push(`apad=pad_dur=${plan.tail}`);
  if (!post.length) return pauseSpliceFilter(plan.inserts, sampleRate);
  if (!plan.inserts.length) return `[0:a]aformat=sample_fmts=fltp:sample_rates=${sampleRate}:channel_layouts=mono,${post.join(",")}[out]`;
  return `${pauseSpliceFilter(plan.inserts, sampleRate).replace(/\[out\]$/, "[spliced]")};[spliced]${post.join(",")}[out]`;
}
async function widenVoicePauses(input) {
  var _a, _b, _c, _d, _e;
  const slower = input.retime === "slower";
  const bandTarget = input.band ? Math.round((input.band.max - PACE_PAD_MARGIN * (slower ? 2 : 1)) * 100) / 100 : null;
  const target = (_b = (_a = input.targetWps) != null ? _a : bandTarget) != null ? _b : slower ? PACE_RETIME_SLOWER.targetWps : PACE_PAD_TARGET_WPS;
  const ceiling = (_e = (_d = input.maxWps) != null ? _d : (_c = input.band) == null ? void 0 : _c.max) != null ? _e : PACE_FORMAT_BANDS.short.max;
  const work = join7(tmpdir6(), `hskrg-pace-${randomUUID5().slice(0, 8)}`);
  await mkdir6(work, { recursive: true });
  const src = join7(work, "in.mp3");
  const out = join7(work, "out.mp3");
  try {
    await writeFile6(src, input.bytes);
    const before = probeMediaDurationSeconds(input.ffmpegPath, src);
    const beforeWps = before > 0 ? input.words / before : 0;
    const same = { bytes: input.bytes, added: 0, beforeSeconds: before, afterSeconds: before, beforeWps, afterWps: beforeWps };
    if (!(before > 0) || beforeWps <= target || beforeWps <= 0) return same;
    const det = spawnSync5(input.ffmpegPath, ["-hide_banner", "-nostats", "-i", src, "-af", `silencedetect=noise=-32dB:d=${PACE_GAP_MIN_SECONDS}`, "-f", "null", "-"], { encoding: "utf8" });
    const plan = planPaceRetime(__spreadValues({
      words: input.words,
      audioSeconds: before,
      gaps: parseSilenceDetect(`${det.stderr || ""}`),
      targetWps: target
    }, slower ? { maxPerGap: PACE_RETIME_SLOWER.maxPerGap, maxTail: PACE_RETIME_SLOWER.maxTail } : {}));
    if (!plan.inserts.length && !(plan.slow > 0) && !(plan.tail > 0)) return same;
    const run = spawnSync5(
      input.ffmpegPath,
      ["-y", "-hide_banner", "-i", src, "-filter_complex", paceRetimeFilter(plan), "-map", "[out]", "-c:a", "libmp3lame", "-b:a", "192k", out],
      { encoding: "utf8" }
    );
    if (run.status !== 0) return same;
    const after = probeMediaDurationSeconds(input.ffmpegPath, out);
    if (!(after > before)) return same;
    const afterWps = input.words / after;
    if (afterWps > ceiling && afterWps >= beforeWps) return same;
    return { bytes: await readFile6(out), added: Math.round((after - before) * 100) / 100, slowed: plan.slow, tail: plan.tail, beforeSeconds: before, afterSeconds: after, beforeWps, afterWps };
  } catch (e) {
    return { bytes: input.bytes, added: 0, beforeSeconds: 0, afterSeconds: 0, beforeWps: 0, afterWps: 0 };
  } finally {
    await rm4(work, { recursive: true, force: true }).catch(() => void 0);
  }
}

// src/video/render.ts
import { mkdir as mkdir7, writeFile as writeFile8 } from "fs/promises";
import { tmpdir as tmpdir8 } from "os";
import { join as join9 } from "path";
import { createHash as createHash6, randomUUID as randomUUID6 } from "crypto";

// src/video/cover-frame.ts
import { spawnSync as spawnSync6 } from "child_process";
import { mkdtemp as mkdtemp2, readFile as readFile7, rm as rm5, writeFile as writeFile7 } from "fs/promises";
import { tmpdir as tmpdir7 } from "os";
import { join as join8 } from "path";
var COVER_SIZES = {
  "youtube-long": { width: 1920, height: 1080 },
  "youtube-short": { width: 1080, height: 1920 },
  "instagram-reel": { width: 1080, height: 1920 }
};
function coverTargetFor(channel, format) {
  if (channel === "youtube") return format === "short" ? "youtube-short" : "youtube-long";
  if (channel === "instagram" && format === "reel") return "instagram-reel";
  return null;
}
function coverFrameArgs(input, out, target, atSeconds) {
  const { width, height } = COVER_SIZES[target];
  return [
    "-y",
    "-ss",
    String(Math.max(0, atSeconds)),
    "-i",
    input,
    "-frames:v",
    "1",
    "-vf",
    scaleCropFilter(width, height),
    "-q:v",
    "3",
    out
  ];
}
async function extractCoverFrame(video, target, atSeconds = 1) {
  const ffmpeg = await ensureFfmpegPath();
  const dir = await mkdtemp2(join8(tmpdir7(), "cover-"));
  try {
    const src = join8(dir, "in.mp4");
    const out = join8(dir, "cover.jpg");
    await writeFile7(src, video);
    const run = spawnSync6(
      /*turbopackIgnore: true*/
      ffmpeg,
      coverFrameArgs(src, out, target, atSeconds),
      { encoding: "utf8" }
    );
    if (run.status !== 0) throw new Error(`Cover frame extraction failed: ${(run.stderr || "").slice(-200)}`);
    return __spreadValues({ bytes: await readFile7(out), mime: "image/jpeg" }, COVER_SIZES[target]);
  } finally {
    await rm5(dir, { recursive: true, force: true });
  }
}

// src/video/title-card.ts
var TITLE_CARD_CANONICAL = { width: 1080, height: 1920 };
var AVG_CHAR = 0.62;
var LINE_HEIGHT = 1.2;
var STOP_WORDS = /* @__PURE__ */ new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "to",
  "of",
  "for",
  "your",
  "you",
  "in",
  "on",
  "with",
  "this",
  "that",
  "is",
  "are",
  "be"
]);
function titleCardSafeZone(width, height) {
  const sx = width / TITLE_CARD_CANONICAL.width;
  const sy = height / TITLE_CARD_CANONICAL.height;
  const left = Math.round(90 * sx);
  const right = Math.round(180 * sx);
  const top = Math.round(220 * sy);
  const bottom = Math.round(420 * sy);
  return {
    x: left,
    y: top,
    width: Math.max(1, width - left - right),
    height: Math.max(1, height - top - bottom)
  };
}
function measureTitleLine(text, fontSize) {
  return Math.ceil(String(text || "").length * fontSize * AVG_CHAR);
}
function wrapWords(text, maxWidth, fontSize) {
  const words = String(text || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  if (!words.length) return [];
  const lines = [];
  let line = words[0];
  for (let i = 1; i < words.length; i++) {
    const trial = `${line} ${words[i]}`;
    if (measureTitleLine(trial, fontSize) <= maxWidth) {
      line = trial;
    } else {
      lines.push(line);
      line = words[i];
    }
  }
  lines.push(line);
  return lines;
}
function significantWords(text) {
  return String(text || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
}
function normalize(text) {
  return String(text || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}
function headlineIsGroundedInPost(headline, corpus) {
  const words = significantWords(headline);
  if (!words.length) return false;
  const hay = new Set(normalize(corpus).split(/[^a-z0-9]+/).filter(Boolean));
  const hits = words.filter((w) => hay.has(w) || hay.has(`${w}s`) || hay.has(w.replace(/s$/, "")));
  return hits.length >= Math.max(1, Math.ceil(words.length * 0.5));
}
function firstClause(text) {
  const cleaned = String(text || "").replace(/\s+/g, " ").trim();
  if (!cleaned) return "";
  const clause = cleaned.split(/[.?!\n]/)[0] || cleaned;
  const words = clause.split(" ").filter(Boolean);
  if (words.length <= 10) return words.join(" ");
  const cut = words.slice(0, 8);
  const filler = /* @__PURE__ */ new Set(["in", "on", "at", "to", "of", "for", "with", "and", "or", "the", "a", "an", "your", "our", "by", "from", "that", "not", "should", "can", "is", "are", "be"]);
  while (cut.length > 3 && filler.has(cut[cut.length - 1].toLowerCase().replace(/[^a-z]/g, ""))) cut.pop();
  return cut.join(" ").replace(/[,;:]+$/, "");
}
function toTitleCaseHeadline(text) {
  const small = /* @__PURE__ */ new Set(["a", "an", "the", "and", "or", "to", "of", "for", "in", "on", "with"]);
  const words = String(text || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  return words.map((word, i) => {
    const lower = word.toLowerCase();
    if (i > 0 && i < words.length - 1 && small.has(lower)) return lower;
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }).join(" ");
}
function headlineFromPost(input) {
  const overlay = String(input.overlayText || "").replace(/\s+/g, " ").trim();
  const hook = String(input.hook || "").replace(/\s+/g, " ").trim();
  const caption = String(input.caption || "").replace(/\s+/g, " ").trim();
  const title = String(input.title || "").replace(/\s+/g, " ").trim();
  const body = String(input.body || "").replace(/\s+/g, " ").trim();
  const corpus = (hook || title ? [hook, title] : [caption, body]).filter(Boolean).join(" ");
  if (overlay && headlineIsGroundedInPost(overlay, corpus)) {
    return toTitleCaseHeadline(overlay);
  }
  if (hook) return toTitleCaseHeadline(firstClause(hook));
  if (title) return toTitleCaseHeadline(firstClause(title));
  if (caption) return toTitleCaseHeadline(firstClause(caption));
  if (body) return toTitleCaseHeadline(firstClause(body));
  return "";
}
function layoutTitleCard(headline, width, height) {
  const safe = titleCardSafeZone(width, height);
  const text = String(headline || "").replace(/\s+/g, " ").trim();
  const start = Math.round(96 * (width / TITLE_CARD_CANONICAL.width));
  const minFont = Math.max(22, Math.round(36 * (width / TITLE_CARD_CANONICAL.width)));
  let fontSize = Math.min(start, Math.max(minFont, Math.round(safe.height / 3.5)));
  let lines = [];
  let blockWidth = 0;
  let blockHeight = 0;
  let overflow = true;
  if (!text) {
    return {
      headline: "",
      width,
      height,
      fontSize: minFont,
      lines: [],
      blockWidth: 0,
      blockHeight: 0,
      safe,
      overflow: true
    };
  }
  while (fontSize >= minFont) {
    lines = wrapWords(text, safe.width, fontSize);
    blockWidth = Math.max(0, ...lines.map((line) => measureTitleLine(line, fontSize)));
    blockHeight = Math.ceil(lines.length * fontSize * LINE_HEIGHT);
    const tooManyLines = lines.length > 5;
    if (!tooManyLines && blockWidth <= safe.width && blockHeight <= safe.height) {
      overflow = false;
      break;
    }
    if (fontSize === minFont) break;
    fontSize = Math.max(minFont, fontSize - 2);
  }
  return { headline: text, width, height, fontSize, lines, blockWidth, blockHeight, safe, overflow };
}
function titleCardOverflows(layout) {
  if (!layout.headline || !layout.lines.length) return true;
  return layout.overflow;
}
function escapeXml(text) {
  return String(text || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function titleCardSvg(layout, opts) {
  const bg = (opts == null ? void 0 : opts.background) || "#111111";
  const color = (opts == null ? void 0 : opts.color) || "#ffffff";
  const { width, height, fontSize, lines, safe, blockHeight } = layout;
  const id = String((opts == null ? void 0 : opts.postId) || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(-12);
  const marker = id ? `<text x="8" y="${height - 8}" font-family="DejaVu Sans, sans-serif" font-size="8" fill="${color}" fill-opacity="0.04">${id}</text>` : "";
  const startY = safe.y + Math.max(0, (safe.height - blockHeight) / 2) + fontSize;
  const texts = lines.map((line, i) => {
    const y = startY + i * fontSize * LINE_HEIGHT;
    return `<text x="${safe.x + safe.width / 2}" y="${y}" text-anchor="middle" font-family="Inter, DejaVu Sans, sans-serif" font-weight="700" font-size="${fontSize}" fill="${color}">${escapeXml(line)}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="${bg}"/>${texts}${marker}</svg>`;
}
async function renderTitleCardPng(layout, opts) {
  const { renderTextCardPng } = await import("./caption-still-QGUBXGYK.js");
  return renderTextCardPng({
    width: layout.width,
    height: layout.height,
    lines: layout.lines,
    fontSize: layout.fontSize,
    lineHeight: LINE_HEIGHT,
    safe: layout.safe,
    background: (opts == null ? void 0 : opts.background) || "#111111",
    color: (opts == null ? void 0 : opts.color) || "#ffffff"
  });
}

// src/video/pre-render-validate.ts
var ALWAYS_BANNED_EVEN_ON_DEMO = /stone\s*hill|\bshms\b|shmspto|spring\s*hill|\bpanthers\b|bank of america|fairhaven|the\s+perch|cove digital card|\bthe cove\b/i;
var BR_BANNED_SOURCE = /staff-br-|demo-br-staff|sanitized brand staff|transform your website today|fake customers only/i;
var PAVILION_STAFF_UI_SOURCE = /staff-pavilion-|client-staff-|member-hub|\/staff(\/|\b)|staff home/i;
function sourceHaystack(source) {
  return [source.url, source.filePath, source.filename, source.alt, source.caption, source.ocrText].map((value) => String(value || "")).filter(Boolean).join("\n");
}
function pavilionStaffUiSource(source) {
  const m = PAVILION_STAFF_UI_SOURCE.exec(sourceHaystack(source));
  return m ? m[0] : null;
}
function isDemoOnlySource(source) {
  const hay = sourceHaystack(source);
  return isPavilionDemoTenantHost(source.url || "") || /demo\.onpavilion\.com/i.test(hay);
}
function validateShortsPreRender(input) {
  const width = input.width || TITLE_CARD_CANONICAL.width;
  const height = input.height || TITLE_CARD_CANONICAL.height;
  const headline = headlineFromPost(input.headlineSource);
  const layout = layoutTitleCard(headline, width, height);
  const issues = [];
  if (!headline) {
    issues.push({
      code: "empty_headline",
      message: "This post is missing a headline for the title card."
    });
  } else if (titleCardOverflows(layout)) {
    issues.push({
      code: "title_overflow",
      message: `The title card does not fit the ${width}x${height} safe zone: "${headline}".`
    });
  }
  const blobs = [
    ...input.textBlobs || [],
    input.headlineSource.overlayText || "",
    input.headlineSource.hook || "",
    input.headlineSource.caption || "",
    input.headlineSource.title || "",
    input.headlineSource.body || "",
    ...(input.sources || []).map(sourceHaystack)
  ];
  const brand = String(input.brand || "").toLowerCase();
  const bannedHits = [];
  if (brand === "pavilion" || brand === "onpavilion") {
    for (const blob of blobs) {
      for (const hit of findBannedPavilionMarketingTerms(blob)) {
        const demoOk = Boolean(input.demoTenant) && /riverside/i.test(hit.term) && !ALWAYS_BANNED_EVEN_ON_DEMO.test(hit.term);
        if (demoOk) continue;
        if (bannedHits.some((existing) => existing.term === hit.term)) continue;
        bannedHits.push(hit);
        issues.push({
          code: "banned_term",
          term: hit.term,
          excerpt: hit.excerpt,
          message: `Banned name "${hit.term}" appears in a source capture or on-screen text.`
        });
      }
    }
    if (!input.demoTenant) {
      for (const source of input.sources || []) {
        if (isDemoOnlySource(source) || /\/gallery\/riverside-/i.test(sourceHaystack(source))) {
          const already = issues.some((issue) => issue.code === "banned_term" && /riverside|demo/i.test(issue.term || issue.message));
          if (!already) {
            issues.push({
              code: "banned_term",
              term: "Riverside",
              message: `Demo-tenant or Riverside captures cannot be used in ${brandDisplayName("pavilion")} marketing posts.`
            });
          }
        }
      }
    }
  }
  if (brand === "businessrocket" || brand === "br") {
    for (const blob of blobs) {
      const m = BR_BANNED_SOURCE.exec(blob);
      if (m && !bannedHits.some((h) => h.term === m[0].toLowerCase())) {
        bannedHits.push({ term: m[0].toLowerCase(), excerpt: blob.slice(Math.max(0, m.index - 20), m.index + 60) });
        issues.push({
          code: "banned_term",
          term: m[0],
          message: `"${m[0]}" (internal Staff capture or old cover text) cannot be used in ${brandDisplayName("businessrocket")} marketing renders.`
        });
      }
    }
  }
  if (brand === "pavilion" || brand === "onpavilion") {
    for (const source of input.sources || []) {
      const m = pavilionStaffUiSource(source);
      if (m && !issues.some((i) => i.term === "Staff UI")) {
        issues.push({
          code: "banned_term",
          term: "Staff UI",
          message: `Staff screens cannot be used in ${brandDisplayName("pavilion")} marketing renders (${m}).`
        });
      }
    }
  }
  return { ok: issues.length === 0, headline, layout, issues, bannedHits };
}
function assertShortsPreRender(input) {
  const result = validateShortsPreRender(input);
  if (!result.ok) {
    const details = result.issues.map((issue) => issue.message).join(" ");
    throw new Error(`Pre-render validation failed. ${details}`);
  }
  return result;
}

// src/video/poster-frame.ts
import { createHash as createHash5 } from "crypto";
function posterFrameHash(postId, bytes, source) {
  return createHash5("sha256").update(String(postId || "")).update("\0").update(source).update("\0").update(bytes).digest("hex");
}
function uniquePosterFrame(input) {
  var _a, _b;
  const postId = String(input.postId || "").trim();
  if (!postId) throw new Error("A post id is required for a unique poster frame.");
  if ((_a = input.titleCard) == null ? void 0 : _a.length) {
    const bytes2 = Buffer.from(input.titleCard);
    return { bytes: bytes2, hash: posterFrameHash(postId, bytes2, "title_card"), source: "title_card" };
  }
  if (!((_b = input.fallback) == null ? void 0 : _b.length)) {
    throw new Error("A title card or fallback still is required for the poster frame.");
  }
  const bytes = Buffer.from(input.fallback);
  return {
    bytes,
    hash: posterFrameHash(postId, bytes, "post_unique_fallback"),
    source: "post_unique_fallback"
  };
}
function postersAreUnique(a, b) {
  return a.hash !== b.hash;
}

// src/video/render.ts
async function voiceoverAudioFor(opts) {
  var _a;
  const ref = opts.reused ? (_a = opts.recorded) == null ? void 0 : _a.audioUrl : void 0;
  if (ref && opts.store) {
    const bytes = await opts.store.load(ref).catch(() => null);
    if (bytes == null ? void 0 : bytes.length) {
      await writeFile8(opts.outPath, bytes);
      return {
        // PLAT-876 voice backfill: a recording lifted from a render is AAC in an MP4 box (audio/mp4).
        audio: { bytes, path: opts.outPath, mimeType: recordedAudioMime(bytes), voice: opts.recorded.voiceId, rate: "+0%", pitch: "+0Hz", provider: "platform" },
        audioUrl: ref,
        reusedAudio: true
      };
    }
  }
  const audio = await opts.tts();
  const saved = opts.store ? await opts.store.save(audio.bytes, { voiceId: opts.voiceId, sourceHash: opts.sourceHash, mimeType: audio.mimeType, postId: opts.postId }).catch(() => null) : null;
  return __spreadProps(__spreadValues({ audio }, saved ? { audioUrl: saved } : {}), { reusedAudio: false });
}
function recordedAudioMime(bytes) {
  return bytes.length >= 8 && bytes.subarray(4, 8).toString("latin1") === "ftyp" ? "audio/mp4" : "audio/mpeg";
}
var SOCIAL_RENDER_AUDIO_MIX = "voice-only";
function spokenVoiceoverText(draft, voiceoverRaw, brandName) {
  return ensureVoiceoverEndsWithCta(String(voiceoverRaw || "").trim(), videoCtaOverlayText(draft, brandName));
}
var sec = (n) => typeof n === "number" && Number.isFinite(n) && n > 0 ? Math.round(n * 1e3) / 1e3 : null;
function stampRender(renderHash, input) {
  const _a = input, { timing, voiceRecording, probe, crops, legibility, stillMotion } = _a, body = __objRest(_a, ["timing", "voiceRecording", "probe", "crops", "legibility", "stillMotion"]);
  if (!body.endCard) throw new Error("Render blocked: the rendered video has no end card.");
  const vo = timing == null ? void 0 : timing.voiceoverSeconds;
  const width = (probe == null ? void 0 : probe.width) || body.width;
  const height = (probe == null ? void 0 : probe.height) || body.height;
  const durationMs = (probe == null ? void 0 : probe.durationSec) ? Math.round(probe.durationSec * 1e3) : body.durationMs;
  const burned = body.captions.length > 0;
  return __spreadProps(__spreadValues({}, body), {
    width,
    height,
    aiMeta: __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadProps(__spreadValues(__spreadValues(__spreadProps(__spreadValues({
      renderHash,
      videoEndCard: body.endCard,
      videoCaptionsBurned: burned
    }, burned ? {} : { videoCaptionPlacement: null }), {
      videoWidth: width,
      videoHeight: height
    }), probe ? { videoSizeSource: "probe" } : {}), body.aspectRatio ? { videoAspectRatio: body.aspectRatio } : {}), {
      // PLAT-597 / PLAT-618: which render fix this video was made with (preflight video.render-version).
      videoRenderVersion: SOCIAL_VIDEO_RENDER_VERSION,
      videoAudioMix: SOCIAL_RENDER_AUDIO_MIX,
      videoRenderPkg: SOCIAL_PACKAGE_VERSION
    }), probe ? { videoFeatureSummary: renderFeatureSummary({ endCard: body.endCard, hasAudio: probe.hasAudio }) } : {}), (crops == null ? void 0 : crops.length) ? { videoCrops: crops.map((c) => __spreadValues({}, c)) } : {}), legibility ? { videoLegibility: __spreadValues({}, legibility) } : {}), probe && (sec(probe.videoStreamSec) != null || sec(probe.audioStreamSec) != null) ? { videoStreamDurations: { v: sec(probe.videoStreamSec), a: sec(probe.audioStreamSec) } } : {}), stillMotion ? { videoStillMotion: stillMotion } : {}), Number.isFinite(durationMs) && durationMs > 0 ? { videoDurationMs: Math.round(durationMs) } : {}), typeof vo === "number" && Number.isFinite(vo) && vo > 0 ? { voiceoverSeconds: Math.round(vo * 100) / 100 } : {}), (timing == null ? void 0 : timing.voiceoverWords) ? { voiceoverWords: timing.voiceoverWords } : {}), typeof (timing == null ? void 0 : timing.minSceneSec) === "number" && Number.isFinite(timing.minSceneSec) && timing.minSceneSec > 0 ? { videoMinSceneSec: Math.round(timing.minSceneSec * 100) / 100 } : {}), (timing == null ? void 0 : timing.script) ? { voiceoverScript: timing.script } : {}), voiceRecording ? { voiceRecording } : {})
  });
}
function renderStampMeta(rendered, videoUrl) {
  const url = String(videoUrl || "").trim();
  if (!url) throw new Error("renderStampMeta needs the stored video URL (the stamp is bound to the file).");
  const meta = __spreadValues({}, rendered.aiMeta);
  const shake = meta.videoShake;
  return __spreadProps(__spreadValues(__spreadValues(__spreadValues({}, meta), shake && Number.isFinite(shake.score) ? { videoShake: __spreadProps(__spreadValues({}, shake), { videoUrl: url }) } : {}), platformRenderSourceMeta(url)), {
    // A re-render replaces an earlier owner upload: spread over the old ai_meta, this clears
    // videoOrigin 'upload' (socialPostSource would otherwise still read the post as an upload).
    videoOrigin: "render"
  });
}
function houseVoiceProblem(input) {
  var _a, _b;
  if (input.skipPlatform || input.skipLocalClone) return null;
  const requested = (_a = input.elevenLabsVoiceId) == null ? void 0 : _a.trim();
  const approved = ((_b = input.allowedVoiceIds) != null ? _b : []).map((v) => v.trim()).filter(Boolean);
  if (requested && requested !== ROB_HSKRG_VOICE_ID && !approved.includes(requested)) {
    return `Render blocked: wrong voice ${requested}. House voice is ${ROB_HSKRG_VOICE_ID}.`;
  }
  return null;
}
function socialVideoRenderHash(input) {
  var _a, _b, _c;
  const d = input.draft;
  const payload = JSON.stringify({
    id: input.postId || null,
    aspect: ((_a = d == null ? void 0 : d.visual) == null ? void 0 : _a.aspectRatio) || "9:16",
    hook: (d == null ? void 0 : d.hook) || "",
    body: (d == null ? void 0 : d.body) || "",
    overlay: ((_b = d == null ? void 0 : d.visual) == null ? void 0 : _b.overlayText) || "",
    storyboard: ((_c = d == null ? void 0 : d.visual) == null ? void 0 : _c.storyboard) || null,
    voice: input.voice || "",
    voiceId: input.elevenLabsVoiceId || "",
    brand: input.brandName || "",
    beats: (input.beatScenes || []).map((s) => s.filePath)
  });
  return createHash6("sha256").update(payload).digest("hex").slice(0, 16);
}
async function renderSocialVideoOnce(input, log = console.log) {
  assertSocialProductionEnabled("renderSocialVideoOnce");
  const renderHash = socialVideoRenderHash(input);
  if (input.existingRenderHash && input.existingRenderHash === renderHash) {
    log(`social-video: ${input.postId || "draft"} skipped, already rendered (${renderHash})`);
    return { skipped: true, reason: "skipped, already rendered", renderHash };
  }
  return { skipped: false, renderHash, result: await renderSocialVideo(input) };
}
async function renderSocialVideo(input) {
  var _a;
  assertSocialProductionEnabled("renderSocialVideo");
  const core = await renderSocialVideoCore(input);
  let result = core;
  if (input.shakeCheck !== false) {
    try {
      const shake = await measureVideoShakeBytes(core.bytes, { ffmpegPath: await ensureFfmpegPath(), signal: input.signal });
      shake.at = (/* @__PURE__ */ new Date()).toISOString();
      if (shake.shaky) console.warn(`social-video: ${input.postId || "draft"} shaky render, jitter ${shake.score} px`);
      result = __spreadProps(__spreadValues({}, core), { aiMeta: __spreadProps(__spreadValues({}, core.aiMeta), { videoShake: shake }) });
    } catch (e) {
    }
  }
  const target = (_a = input.coverTarget) != null ? _a : input.channel ? coverTargetFor(input.channel, input.format || "") : null;
  if (!target) return result;
  return __spreadProps(__spreadValues({}, result), { cover: await extractCoverFrame(result.bytes, target) });
}
async function paceShortVoice(audio, script, layoutId, postId, retime, band) {
  var _a;
  if (layoutId !== "9:16" || !((_a = audio.bytes) == null ? void 0 : _a.length)) return audio;
  const words = countScriptWords(script);
  if (!words) return audio;
  const paced = await widenVoicePauses({ bytes: audio.bytes, words, ffmpegPath: await ensureFfmpegPath(), retime, band });
  if (!(paced.added > 0)) return audio;
  console.info(`social-video: ${postId || "draft"} voice re-timed by ${paced.added}s (${paced.beforeWps.toFixed(3)} to ${paced.afterWps.toFixed(3)} words/s${paced.slowed ? `, ${(paced.slowed * 100).toFixed(1)}% slower` : ""}${paced.tail ? `, ${paced.tail}s tail pause` : ""}), no extra TTS`);
  return __spreadProps(__spreadValues({}, audio), { bytes: paced.bytes });
}
async function renderSocialVideoCore(input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
  const draft = input.draft;
  if (!(draft == null ? void 0 : draft.visual)) throw new Error("draft.visual is required");
  if (draft.visual.type !== "video") {
    throw new Error(`draft.visual.type must be video (got ${draft.visual.type})`);
  }
  const sb = draft.visual.storyboard;
  if (!sb) throw new Error("draft.visual.storyboard is required");
  const voiceoverRaw = (sb.voiceover || "").trim();
  if (!voiceoverRaw) throw new Error("storyboard.voiceover is required");
  const aspectRatio = draft.visual.aspectRatio || "9:16";
  const layout = resolveSocialVideoLayout(aspectRatio);
  const paceBand = postPaceBand({ form: "short", contentType: input.contentType, meta: draft });
  const ctaSpoken = videoCtaOverlayText(draft, input.brandName);
  const ctaEndCard = videoCtaPillText(draft, input.brandName, input.offerUrl);
  const renderHash = socialVideoRenderHash(input);
  const voiceProblem = houseVoiceProblem(input);
  if (voiceProblem) throw new Error(voiceProblem);
  if (!ctaEndCard.trim() || !ctaSpoken.trim()) {
    throw new Error("Render blocked: the post has no end card CTA text.");
  }
  const sourceRefs = [
    ...input.sourceRefs || [],
    ...(input.beatScenes || []).map((scene) => ({ filePath: scene.filePath, filename: scene.sourceLabel }))
  ];
  const pre = assertShortsPreRender({
    headlineSource: {
      overlayText: draft.visual.overlayText,
      hook: draft.hook,
      caption: [draft.body, sb.captions, sb.voiceover].filter(Boolean).join("\n"),
      body: draft.body
    },
    width: layout.id === "9:16" ? 1080 : layout.width,
    height: layout.id === "9:16" ? 1920 : layout.height,
    brand: input.product,
    demoTenant: input.demoTenant,
    sources: sourceRefs
  });
  let titleCard = null;
  let poster;
  let beatScenes = input.beatScenes;
  if (layout.id === "9:16") {
    const cardLayout = layoutTitleCard(pre.headline, layout.width, layout.height);
    if (cardLayout.overflow) {
      throw new Error(`Pre-render validation failed. The title card does not fit the ${layout.width}x${layout.height} safe zone: "${pre.headline}".`);
    }
    titleCard = await renderTitleCardPng(cardLayout, { postId: input.postId || pre.headline });
    poster = uniquePosterFrame({
      postId: input.postId || pre.headline || "draft",
      titleCard
    });
    if (beatScenes == null ? void 0 : beatScenes.length) {
      const dir = input.workDir || join9(tmpdir8(), `title-${randomUUID6().slice(0, 8)}`);
      await mkdir7(dir, { recursive: true });
      const titlePath = join9(dir, "title-card.png");
      await writeFile8(titlePath, titleCard);
      beatScenes = [
        {
          filePath: titlePath,
          type: "image",
          duration: Math.max(2, Math.min(3, layout.hookShare ? 2.5 : 2.5)),
          transition: "fade",
          cameraMotion: "zoom-in",
          fit: "contain",
          // PLAT-876 PR-B QA r5: the internal title-card marker (no caller can set it): measured like any
          // scene, but not content, and it never takes a dropped scene's time.
          [TITLE_CARD_SCENE]: true
        },
        ...beatScenes
      ];
    }
  }
  const voiceIdForLock = (input.skipPlatform ? input.elevenLabsVoiceId : ((_a = input.elevenLabsVoiceId) == null ? void 0 : _a.trim()) || ROB_HSKRG_VOICE_ID) || "";
  const reused = reusableVoiceScript(input.recordedVoice, voiceoverRaw, voiceIdForLock);
  let voiceover = reused != null ? reused : ensureVoiceoverEndsWithCta(voiceoverRaw, ctaSpoken);
  let words = voiceover.split(/\s+/).filter(Boolean).length;
  const keepVo = Boolean(input.preserveVoiceover) || reused !== null;
  const longRange = longFormWordTarget({ contentType: input.contentType });
  if (!keepVo && layout.id === "16:9" && (words < longRange.min || words > longRange.max)) {
    const side = words < longRange.min ? "short" : "long";
    if (!((_b = input.openaiKey) == null ? void 0 : _b.trim())) {
      throw new Error(
        `Long-form voiceover is too ${side} (${words} words). This post needs ${longRange.min} to ${longRange.max} words for a 60 to 90s YouTube cut. Re-run Fill for this long slot, then Generate video again.`
      );
    }
    const expanded = await expandLongFormVoiceover(
      { openaiKey: input.openaiKey.trim() },
      {
        target: longRange,
        voiceover,
        captions: sb.captions,
        brandName: input.brandName || "Brand",
        topic: input.topic,
        offerHint: input.offerUrl || void 0,
        ctaOverlay: ctaSpoken
      }
    );
    if (!expanded.ok) {
      throw new Error(
        `Long-form voiceover is too ${side} (${words} words): ${expanded.error} Re-run Fill for this long slot, then Generate video again.`
      );
    }
    voiceover = expanded.voiceover;
    words = voiceover.split(/\s+/).filter(Boolean).length;
    if (draft.visual.storyboard) {
      draft.visual.storyboard = __spreadProps(__spreadValues({}, draft.visual.storyboard), {
        voiceover,
        captions: expanded.captions || draft.visual.storyboard.captions
      });
    }
  }
  if (layout.id === "9:16") {
    let gate = shortScriptGate(voiceover);
    if (!gate.ok && gate.needs === "lengthen" && ((_c = input.openaiKey) == null ? void 0 : _c.trim()) && reused === null) {
      for (const step of SHORT_SCRIPT_RETRY_STEPS) {
        const longer = await lengthenShortVoiceover(
          { openaiKey: input.openaiKey.trim() },
          { voiceover, captions: sb.captions, brandName: input.brandName || "Brand", topic: input.topic, offerHint: input.offerUrl || void 0, ctaOverlay: ctaSpoken },
          step
        ).catch(() => null);
        if (!(longer == null ? void 0 : longer.ok)) continue;
        const next = shortScriptGate(longer.voiceover);
        if (!next.ok) continue;
        voiceover = longer.voiceover;
        gate = next;
        if (draft.visual.storyboard) {
          draft.visual.storyboard = __spreadProps(__spreadValues({}, draft.visual.storyboard), { voiceover, captions: longer.captions || draft.visual.storyboard.captions });
        }
        break;
      }
    }
    if (!gate.ok) {
      throw new Error(`Pre-TTS gate: ${gate.problems.join(" ")} How to pass: ${gate.howToPass} No voice credits were spent.`);
    }
    words = gate.words;
  }
  const captions = "";
  const ffmpegPath = await ensureFfmpegPath();
  const deliver = (bytes) => finishRenderOutput({ bytes, layout, ffmpegPath, signal: input.signal });
  if ((_d = input.signal) == null ? void 0 : _d.aborted) {
    throw new Error("Generate video timed out. Try again, or use a shorter voiceover.");
  }
  const voice = input.voice || DEFAULT_SOCIAL_VOICE;
  const useBeats = Boolean(beatScenes == null ? void 0 : beatScenes.length);
  const ttsInput = {
    text: voiceover,
    voice,
    voiceoverFile: input.voiceoverFile,
    product: input.product,
    workspace: input.workspace,
    postId: input.postId,
    elevenLabsVoiceId: input.skipPlatform ? input.elevenLabsVoiceId : ((_e = input.elevenLabsVoiceId) == null ? void 0 : _e.trim()) || ROB_HSKRG_VOICE_ID,
    skipPlatform: input.skipPlatform,
    allowedVoiceIds: input.allowedVoiceIds,
    skipLocalClone: Boolean(input.skipLocalClone || input.skipPlatform),
    forceEdge: Boolean(input.skipPlatform || input.skipLocalClone),
    outPath: uniqueVoiceoverOutPath(voiceover)
  };
  const sourceHash = voiceScriptHash(voiceoverRaw);
  let audioUrl;
  const voiceAudio = async () => {
    const got = await voiceoverAudioFor({ recorded: input.recordedVoice, reused: reused !== null, sourceHash, voiceId: voiceIdForLock, postId: input.postId, store: input.voiceAudio, tts: () => synthesizeVoiceover(ttsInput), outPath: ttsInput.outPath });
    audioUrl = got.audioUrl;
    if (got.reusedAudio) console.info(`social-video: ${input.postId || "draft"} reused the recorded voice audio (no TTS call)`);
    return got.audio;
  };
  if (useBeats && (beatScenes == null ? void 0 : beatScenes.length)) {
    const audio2 = await paceShortVoice(await voiceAudio(), voiceover, layout.id, input.postId, input.voiceRetime, paceBand);
    const useArchivePad2 = audio2.provider === "archive" || audio2.voice === ROB_ARCHIVE_VOICE_ID;
    const assembled2 = await assembleBeatSheetVideo({
      scenes: beatScenes,
      voiceoverMp3: audio2.bytes,
      captions: "",
      ctaOverlayText: ctaEndCard,
      accentColor: input.accentColor,
      aspectRatio,
      ctaStill: ((_f = input.stills) == null ? void 0 : _f.bodyStill) || ((_g = input.stills) == null ? void 0 : _g.hookStill) || null,
      padShortVoiceover: useArchivePad2,
      workDir: input.workDir,
      keepWorkDir: input.keepWorkDir,
      preferXfade: input.preferXfade,
      preferZoompan: input.preferZoompan,
      coalesceIdenticalStills: input.coalesceIdenticalStills,
      motion: input.motion,
      signal: input.signal
    });
    assertRenderedDurationBand(layout.id, assembled2.durationMs);
    const out2 = await deliver(assembled2.bytes);
    const motionMode = ((_h = input.motion) == null ? void 0 : _h.mode) || "kenburns";
    const stamped = stampRender(renderHash, {
      bytes: out2.bytes,
      mimeType: assembled2.mimeType,
      width: out2.probe.width || SOCIAL_VIDEO_WIDTH,
      height: out2.probe.height || SOCIAL_VIDEO_HEIGHT,
      probe: out2.probe,
      crops: assembled2.crops,
      legibility: assembled2.legibilityFacts,
      stillMotion: motionMode !== "kenburns" ? motionMode : assembled2.usedZoompan ? "zoompan" : "crop-pan",
      durationMs: assembled2.durationMs,
      voice: audio2.voice,
      captions,
      aspectRatio: layout.id,
      timeline: assembled2.timeline,
      // PLAT-876 PR-B QA r7: an end card counts only when its CTA was drawn (else stampRender blocks the render).
      endCard: assembled2.timeline.ctaEndSeconds > 0 && assembled2.endCardDrawn !== false,
      posterBytes: poster == null ? void 0 : poster.bytes,
      posterHash: poster == null ? void 0 : poster.hash,
      headline: pre.headline,
      voiceRecording: __spreadValues({ sourceHash, script: voiceover, voiceId: voiceIdForLock, at: (/* @__PURE__ */ new Date()).toISOString() }, audioUrl ? { audioUrl } : {}),
      timing: {
        voiceoverSeconds: assembled2.timeline.voiceoverSeconds,
        voiceoverWords: countScriptWords(voiceover),
        minSceneSec: ((_i = assembled2.sceneSeconds) == null ? void 0 : _i.length) ? Math.min(...assembled2.sceneSeconds) : void 0,
        script: voiceover
      }
    });
    return __spreadValues(__spreadProps(__spreadValues({}, stamped), { legibilityRows: assembled2.legibility }), assembled2.sceneSeconds ? { sceneSeconds: assembled2.sceneSeconds } : {});
  }
  const audioPromise = voiceAudio().then((a) => paceShortVoice(a, voiceover, layout.id, input.postId, input.voiceRetime, paceBand));
  const stillsPromise = input.stills ? Promise.resolve(input.stills) : input.makeStills ? input.makeStills(draft) : Promise.reject(new Error("stills or makeStills is required"));
  const [stills, audio] = await Promise.all([stillsPromise, audioPromise]);
  const useArchivePad = audio.provider === "archive" || audio.voice === ROB_ARCHIVE_VOICE_ID;
  if (!((_j = stills == null ? void 0 : stills.hookStill) == null ? void 0 : _j.length) || !((_k = stills.bodyStill) == null ? void 0 : _k.length)) {
    throw new Error("hookStill and bodyStill buffers are required");
  }
  const assembled = await assembleVerticalVideo({
    hookStill: titleCard || stills.hookStill,
    bodyStill: stills.bodyStill,
    voiceoverMp3: audio.bytes,
    captions: "",
    ctaOverlayText: ctaEndCard,
    accentColor: input.accentColor,
    offerUrl: input.offerUrl,
    aspectRatio,
    padShortVoiceover: useArchivePad,
    hookSeconds: input.hookSeconds,
    bodySeconds: input.bodySeconds,
    workDir: input.workDir,
    keepWorkDir: input.keepWorkDir,
    signal: input.signal
  });
  assertRenderedDurationBand(layout.id, assembled.durationMs);
  const out = await deliver(assembled.bytes);
  return stampRender(renderHash, {
    bytes: out.bytes,
    mimeType: assembled.mimeType,
    width: out.probe.width || SOCIAL_VIDEO_WIDTH,
    height: out.probe.height || SOCIAL_VIDEO_HEIGHT,
    probe: out.probe,
    crops: assembled.crops,
    legibility: assembled.legibilityFacts,
    stillMotion: "two-still",
    durationMs: assembled.durationMs,
    voice: audio.voice,
    captions,
    aspectRatio: layout.id,
    timeline: assembled.timeline,
    // PLAT-876 PR-B QA r7: an end card counts only when its CTA was drawn (else stampRender blocks the render).
    endCard: assembled.timeline.ctaEndSeconds > 0 && assembled.endCardDrawn !== false,
    posterBytes: poster == null ? void 0 : poster.bytes,
    posterHash: poster == null ? void 0 : poster.hash,
    headline: pre.headline,
    voiceRecording: __spreadValues({ sourceHash, script: voiceover, voiceId: voiceIdForLock, at: (/* @__PURE__ */ new Date()).toISOString() }, audioUrl ? { audioUrl } : {}),
    timing: {
      voiceoverSeconds: assembled.timeline.voiceoverSeconds,
      voiceoverWords: countScriptWords(voiceover),
      minSceneSec: Math.min(...[assembled.timeline.hookSeconds, assembled.timeline.bodySeconds].filter((n) => n > 0)),
      script: voiceover
    }
  });
}

// src/video/video-scene-registry.ts
var AURAFLUX_VIDEO_SCENE_REGISTRY = [
  {
    id: "job_wizard",
    label: "Job Wizard",
    keywords: /job\s*wizard|new\s*job|create\s*(?:a\s*)?job|job\s*builder/i,
    route: "/myjobs/new",
    targetSelector: '[data-video-target="job-wizard"]',
    viewport: { width: 430, height: 932, deviceScaleFactor: 2 },
    uiActions: [
      { action: "click", selector: '[data-video-target="job-template-tiktok_clutch"]' },
      { action: "highlight", selector: '[data-video-target="job-wizard"]' }
    ]
  },
  {
    id: "plan_tiers",
    label: "Plan tiers",
    keywords: /plan\s*tiers?|creator\s*plan|agency\s*plan|managed\s*plan/i,
    route: "/myjobs/new",
    targetSelector: '[data-video-target="plan-tiers"]',
    viewport: { width: 430, height: 932, deviceScaleFactor: 2 },
    uiActions: [
      { action: "click", selector: '[data-video-target="job-template-tiktok_clutch"]' },
      { action: "click", selector: '[data-video-target="plan-tiers"]' },
      { action: "highlight", selector: '[data-video-target="plan-tiers"]' }
    ]
  },
  {
    id: "defined_portals",
    label: "Defined portals",
    keywords: /defined\s*portals?|portal\s*dropdowns?|\bportals\b/i,
    route: "/myjobs/new",
    targetSelector: '[data-video-target="portal-select"]',
    viewport: { width: 430, height: 932, deviceScaleFactor: 2 },
    uiActions: [
      { action: "click", selector: '[data-video-target="job-template-tiktok_clutch"]' },
      { action: "click", selector: '[data-video-target="portal-select"]' },
      { action: "highlight", selector: '[data-video-target="portal-select"]' }
    ]
  },
  {
    id: "live_streams",
    label: "Live streams and moments",
    keywords: /live\s*streams?|\bmoments\b|vods?|stream\s*clips?/i,
    route: "/library",
    targetSelector: '[data-video-target="stream-clips"]',
    viewport: { width: 430, height: 932, deviceScaleFactor: 2 },
    uiActions: [
      { action: "highlight", selector: '[data-video-target="stream-clips"]' }
    ]
  }
];

// src/video/conform-video.ts
async function conformVideo(bytes, action, t, ffmpegPath) {
  const { mkdtemp: mkdtemp4, readFile: readFile9, rm: rm7, writeFile: writeFile10 } = await import("fs/promises");
  const { tmpdir: tmpdir10 } = await import("os");
  const { join: join11 } = await import("path");
  const { spawn: spawn4 } = await import("child_process");
  const bin = ffmpegPath || await ensureFfmpegPath();
  const dir = await mkdtemp4(join11(tmpdir10(), "conform-"));
  try {
    const input = join11(dir, "in.mp4");
    const output = join11(dir, "out.mp4");
    await writeFile10(input, bytes);
    await new Promise((resolve, reject) => {
      const p = spawn4(
        /*turbopackIgnore: true*/
        bin,
        ffmpegConformArgs(input, output, action, t),
        { stdio: ["ignore", "ignore", "pipe"] }
      );
      let err = "";
      p.stderr.on("data", (d) => err += String(d));
      const timer = setTimeout(() => p.kill("SIGKILL"), 24e4);
      p.on("error", reject);
      p.on("close", (code) => {
        clearTimeout(timer);
        if (code === 0) resolve();
        else reject(new Error(`ffmpeg exited ${code}: ${err.slice(-300)}`));
      });
    });
    return await readFile9(output);
  } finally {
    await rm7(dir, { recursive: true, force: true });
  }
}

// src/video/voice-backfill.ts
import { spawn as spawn3 } from "child_process";
import { mkdtemp as mkdtemp3, readFile as readFile8, rm as rm6, writeFile as writeFile9 } from "fs/promises";
import { tmpdir as tmpdir9 } from "os";
import { join as join10 } from "path";
function classifyRenderAudio(stamp, probe) {
  if (!stamp) return { kind: "undecided", reason: "No render stamp for this file: it was not made by the shared renderer, so its audio cannot be confirmed as voice only." };
  if (stamp.audioMix === "mixed") return { kind: "mixed", reason: "The render stamp says the audio was mixed with non-voice audio (a music bed)." };
  if (probe.audioStreams > 1) return { kind: "mixed", reason: `The file has ${probe.audioStreams} audio streams; the renderer writes one (the voice).` };
  if (probe.audioStreams < 1) return { kind: "undecided", reason: "The file has no audio stream (no voice to keep)." };
  if (stamp.audioMix !== SOCIAL_RENDER_AUDIO_MIX) return { kind: "undecided", reason: "The render stamp does not say what the audio holds." };
  if (probe.audioCodec !== "aac") return { kind: "undecided", reason: `The audio is ${probe.audioCodec || "unknown"}, not the renderer's AAC: the file was changed after the render.` };
  if (!stamp.spokenText.trim() || !stamp.sourceScript.trim()) return { kind: "undecided", reason: "The render stamp has no spoken script; the caption is never used as the recording text." };
  if (!stamp.voiceId.trim()) return { kind: "undecided", reason: "The render stamp has no voice id." };
  return { kind: "voice-only", reason: "Shared renderer output (voice is its only audio input), one AAC audio stream." };
}
function runFfmpeg2(ffmpegPath, args) {
  return new Promise((resolve, reject) => {
    const p = spawn3(
      /*turbopackIgnore: true*/
      ffmpegPath,
      args,
      { stdio: ["ignore", "ignore", "pipe"] }
    );
    let stderr = "";
    p.stderr.on("data", (d) => {
      stderr += d.toString("utf8");
      if (stderr.length > 2e5) stderr = stderr.slice(-1e5);
    });
    p.on("error", reject);
    p.on("close", (code) => resolve({ code, stderr }));
  });
}
function parseRenderAudioProbe(text) {
  const audio = [...text.matchAll(/Stream #\d+:\d+[^\n]*?: Audio: ([a-z0-9_]+)/gi)];
  const d = text.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  const durationSec = d ? Number(d[1]) * 3600 + Number(d[2]) * 60 + Number(d[3]) : null;
  return { audioStreams: audio.length, audioCodec: audio[0] ? audio[0][1].toLowerCase() : "", durationSec: durationSec && durationSec > 0 ? durationSec : null };
}
async function probeRenderAudio(ffmpegPath, filePath) {
  const r = await runFfmpeg2(ffmpegPath, ["-hide_banner", "-i", filePath]);
  if (!/Input #0/.test(r.stderr)) throw new Error(`ffmpeg could not read ${filePath}: ${r.stderr.trim().split("\n").pop() || "no output"}`);
  return parseRenderAudioProbe(r.stderr);
}
async function trailingSilenceStart(ffmpegPath, filePath, durationSec) {
  const r = await runFfmpeg2(ffmpegPath, ["-hide_banner", "-i", filePath, "-map", "0:a:0", "-af", "silencedetect=noise=-60dB:d=0.3", "-f", "null", "-"]);
  if (r.code !== 0) throw new Error(`ffmpeg silencedetect failed: ${r.stderr.trim().split("\n").pop() || r.code}`);
  const starts = [...r.stderr.matchAll(/silence_start:\s*(-?\d+(?:\.\d+)?)/g)].map((m) => Number(m[1]));
  const ends = [...r.stderr.matchAll(/silence_end:\s*(\d+(?:\.\d+)?)/g)].map((m) => Number(m[1]));
  if (!starts.length) return null;
  const last = starts[starts.length - 1];
  const closed = ends.length >= starts.length ? ends[starts.length - 1] : null;
  if (closed !== null && closed < durationSec - 0.1) return null;
  return last > 0.5 ? last : null;
}
var VOICE_BACKFILL_TAIL_SECONDS = 0.15;
async function extractVoiceTrack(video, opts) {
  var _a, _b, _c;
  const dir = await mkdtemp3(join10(tmpdir9(), "voice-backfill-"));
  try {
    const src = join10(dir, "render.mp4");
    const out = join10(dir, "voice.m4a");
    await writeFile9(src, video);
    const probe = await probeRenderAudio(opts.ffmpegPath, src);
    if (probe.audioStreams < 1) throw new Error("The render has no audio stream.");
    const total = (_a = probe.durationSec) != null ? _a : 0;
    const stamped = opts.voiceSeconds && Number.isFinite(opts.voiceSeconds) && opts.voiceSeconds > 0 ? opts.voiceSeconds : null;
    const voiceEnd = stamped != null ? stamped : total > 0 ? await trailingSilenceStart(opts.ffmpegPath, src, total) : null;
    const cut = voiceEnd !== null && total > 0 && voiceEnd + VOICE_BACKFILL_TAIL_SECONDS < total ? Math.round((voiceEnd + VOICE_BACKFILL_TAIL_SECONDS) * 1e3) / 1e3 : null;
    const r = await runFfmpeg2(opts.ffmpegPath, ["-hide_banner", "-loglevel", "error", "-y", "-i", src, "-map", "0:a:0", "-vn", "-acodec", "copy", ...cut ? ["-t", String(cut)] : [], "-movflags", "+faststart", out]);
    if (r.code !== 0) throw new Error(`ffmpeg could not copy the audio: ${r.stderr.trim().split("\n").pop() || r.code}`);
    const bytes = await readFile8(out);
    const got = await probeRenderAudio(opts.ffmpegPath, out);
    if (got.audioStreams !== 1 || !bytes.length) throw new Error("The copied voice track is empty.");
    return { bytes, mimeType: "audio/mp4", durationSec: (_c = (_b = got.durationSec) != null ? _b : cut) != null ? _c : total, probe };
  } finally {
    await rm6(dir, { recursive: true, force: true }).catch(() => void 0);
  }
}
async function backfillVoiceRecording(post, deps) {
  var _a, _b, _c;
  const base = { id: post.id, desk: post.desk, file: post.file };
  if ((_a = post.recording) == null ? void 0 : _a.audioUrl) return __spreadProps(__spreadValues({}, base), { status: "already-recorded", needsNewRecording: false, durationSec: null, reason: `Already recorded (${post.recording.audioUrl}).` });
  if (!post.file) return __spreadProps(__spreadValues({}, base), { status: "no-render", needsNewRecording: false, durationSec: null, reason: "No video file on the post." });
  if (!post.stamp) return __spreadProps(__spreadValues({}, base), { status: "no-render", needsNewRecording: true, durationSec: null, reason: "The video is not a shared-renderer render (no render stamp for this file): its re-render needs one new recording." });
  if (post.stamp.file !== post.file) return __spreadProps(__spreadValues({}, base), { status: "undecided", needsNewRecording: true, durationSec: null, reason: "The render stamp is for another file." });
  const video = await deps.loadFile(post.file);
  if (!(video == null ? void 0 : video.length)) throw new Error(`${post.desk} ${post.id}: the video file is missing from storage (${post.file}).`);
  const dir = await mkdtemp3(join10(tmpdir9(), "voice-backfill-probe-"));
  let probe;
  try {
    const p = join10(dir, "render.mp4");
    await writeFile9(p, video);
    probe = await probeRenderAudio(deps.ffmpegPath, p);
  } finally {
    await rm6(dir, { recursive: true, force: true }).catch(() => void 0);
  }
  const c = classifyRenderAudio(post.stamp, probe);
  if (c.kind !== "voice-only") return __spreadProps(__spreadValues({}, base), { status: c.kind, needsNewRecording: true, durationSec: probe.durationSec, reason: c.reason });
  const voice = await extractVoiceTrack(video, { ffmpegPath: deps.ffmpegPath, voiceSeconds: post.stamp.voiceSeconds });
  const sourceHash = voiceScriptHash(post.stamp.sourceScript);
  const recording = {
    sourceHash,
    script: post.stamp.spokenText.trim(),
    voiceId: post.stamp.voiceId.trim(),
    at: ((_c = (_b = deps.now) == null ? void 0 : _b.call(deps)) != null ? _c : /* @__PURE__ */ new Date()).toISOString(),
    sourceFile: post.file
  };
  if (!deps.apply) return __spreadProps(__spreadValues({}, base), { status: "voice-only", needsNewRecording: false, durationSec: voice.durationSec, reason: c.reason, recording });
  const audioUrl = await deps.store.save(voice.bytes, { voiceId: recording.voiceId, sourceHash, mimeType: voice.mimeType, postId: post.id });
  if (!audioUrl) throw new Error(`${post.desk} ${post.id}: the voice store did not save the recording (no storage configured?).`);
  return __spreadProps(__spreadValues({}, base), { status: "voice-only", needsNewRecording: false, durationSec: voice.durationSec, reason: c.reason, recording: __spreadProps(__spreadValues({}, recording), { audioUrl }) });
}
export {
  AF_PANEL_MAX_UPSCALE,
  APPROVED_VIDEO_PREFIX,
  AURAFLUX_VIDEO_SCENE_REGISTRY,
  COMPOSITOR_FFMPEG_THREADS,
  COMPOSITOR_XFADE_DURATION,
  COVER_SIZES,
  DEFAULT_SOCIAL_VOICE,
  DEFAULT_SOCIAL_VOICE_PITCH,
  DEFAULT_SOCIAL_VOICE_RATE,
  EDGE_CLIP_MAX_ROWS,
  EDGE_STEP,
  HSKRG_PLATFORM_TTS_VOICE_ID,
  KEN_BURNS_SUPERSAMPLE,
  LEGIBILITY_FRAME,
  LONG_SCRIPT_WORDS,
  LONG_TARGET_SECONDS,
  MAX_PANEL_UPSCALE,
  MIN_TEXT_PX_AT_1080,
  NATURAL_WORDS_PER_SECOND,
  OVERNIGHT_VIDEO_MAX_FAILURES,
  PACE_CONTENT_BANDS,
  PACE_FORMAT_BANDS,
  PACE_HOOK_MAX_WPS,
  PACE_HOOK_SECONDS,
  PANEL_TARGET_TEXT_PX_AT_1080,
  ROB_ARCHIVE_VOICE_FILENAME,
  ROB_ARCHIVE_VOICE_ID,
  ROB_HSKRG_VOICE_ID,
  ROB_LOCAL_VOICE_ID,
  SHORT_MAX_SECONDS,
  SHORT_MAX_WORDS_PER_SECOND,
  SHORT_MIN_CONTENT_SHARE,
  SHORT_MIN_SCENE_SECONDS,
  SHORT_MIN_SECONDS,
  SHORT_SCRIPT_HOW_TO_PASS,
  SHORT_SCRIPT_RETRY_STEPS,
  SHORT_SCRIPT_WORDS,
  SHORT_TARGET_SECONDS,
  SHORT_VOICE_CHARS,
  SOCIAL_BODY_SECONDS,
  SOCIAL_CONTENT_TYPES,
  SOCIAL_CTA_END_SECONDS,
  SOCIAL_HOOK_SECONDS,
  SOCIAL_RENDER_AUDIO_MIX,
  SOCIAL_VIDEO_END_BUFFER_SECONDS,
  SOCIAL_VIDEO_GENERATING_STALE_MS,
  SOCIAL_VIDEO_HEIGHT,
  SOCIAL_VIDEO_LAYOUTS,
  SOCIAL_VIDEO_SUPERSAMPLE_MAX,
  SOCIAL_VIDEO_WIDTH,
  TEXT_RUN_TO_FONT,
  TITLE_CARD_CANONICAL,
  UI_BODY_TEXT_CSS_PX,
  UI_FOCAL_Y,
  UI_GUTTER_FRACTION,
  UI_PAN_START,
  UI_PAN_TRAVEL,
  UI_STILL_CAPTURE_VIEWPORT,
  UI_STILL_ZOOM_END,
  UNAPPROVED_VIDEO_PREFIX,
  UNAPPROVED_VIDEO_RETENTION_MS,
  VERTICAL_UI_VIEWPORT,
  VIDEO_SHAKE_MAX_PX,
  VOICEOVER_FADE_IN_SECONDS,
  VOICEOVER_LOUDNORM_I,
  VOICEOVER_MAX_SILENCE_SECONDS,
  VOICEOVER_PAUSE_COMMA_MS,
  VOICEOVER_PAUSE_SENTENCE_MS,
  VOICEOVER_PLAYBACK_RATE,
  VOICEOVER_PRESENCE_GAIN_DB,
  VOICEOVER_PRESENCE_HZ,
  VOICEOVER_START_PAD_MS,
  VOICE_BACKFILL_TAIL_SECONDS,
  applyVerticalLegibility,
  approvedVideoKey,
  assembleBeatSheetVideo,
  assembleVerticalVideo,
  assertRenderedDurationBand,
  assertShortsPreRender,
  assignBeatTimestamps,
  atempoChain,
  backfillVoiceRecording,
  beatSheetTotalSeconds,
  buildEdgeIndex,
  buildEdgeVoiceoverSsml,
  buildSceneFilterGraph,
  buildScenePrepFilter,
  buildVerticalFilterGraph,
  buildVoiceoverPolishFilter,
  burnCaptionOnStill,
  burnCtaBannerOnStill,
  captionCuesForSceneWindow,
  captionCuesFromVoiceover,
  captionFromLine,
  captionSafeBottomPx,
  captionsFromSpokenVoiceover,
  checkVerticalUiSource,
  chunkCaptionLine,
  classifyRenderAudio,
  clearOvernightGenerateFailures,
  coalesceIdenticalImageScenes,
  conformVideo,
  containCropPanel,
  contentTypeOfMeta,
  countScriptWords,
  coverCropPanel,
  coverFrameArgs,
  coverTargetFor,
  cuesFromSceneCaptions,
  detectFfmpegFilters,
  edgeRowsAtCut,
  ensureFfmpegPath,
  ensureVoiceoverEndsWithCta,
  escapeDrawtext,
  escapeXmlText,
  estimateSpokenSeconds,
  extractCoverFrame,
  extractVoiceTrack,
  ffmpegAvailable,
  finishRenderOutput,
  focusTransformForBox,
  frameOverUpscaledScenes,
  frameShift,
  headlineFromPost,
  headlineIsGroundedInPost,
  houseVoiceProblem,
  hskrgPlatformConnectSecret,
  hskrgPlatformOrigin,
  hskrgPlatformTtsConfigured,
  imageSizeFromBytes,
  inferUiPixelRatio,
  injectSsmlBreaksEscaped,
  injectVoiceoverEmphasis,
  isResumableVideoTimeout,
  isShortVideo,
  isSocialVideoGeneratingBusy,
  layoutTitleCard,
  logVideoBeatManifest,
  longScriptGateFor,
  longScriptRetrySteps,
  markSocialVideoGenerating,
  measureSmallText,
  measureVideoShake,
  measureVideoShakeBytes,
  motionSupersample,
  moveDroppedTime,
  moveVideoToApprovedPrefix,
  naturalVoiceRate,
  normalizeSceneDurationsToVoiceover,
  outputScaleArgs,
  overnightGenerateExhausted,
  overnightGenerateFailureCount,
  paceOverLimitText,
  padScenesToDuration,
  panelCropPanel,
  panelFitWidth,
  parseFfmpegVideoSize,
  parseRenderAudioProbe,
  parseVideoSize,
  pavilionStaffUiSource,
  placementScale,
  planVerticalSource,
  planVideoBeats,
  polishVoiceoverAudio,
  postNeedsVideoGenerate,
  postPaceBand,
  posterFrameHash,
  postersAreUnique,
  postsNeedingOvernightVideoGenerate,
  postsNeedingVideoGenerate,
  probeMediaDurationSeconds,
  probeRenderAudio,
  probeSceneSize,
  readGrayFrame,
  readVoiceRecording,
  recordOvernightGenerateFailure,
  recordedAudioMime,
  renderCaptionOverlayPng,
  renderFeatureSummary,
  renderSocialVideo,
  renderSocialVideoOnce,
  renderStampMeta,
  renderTitleCardPng,
  resetFfmpegFilterCache,
  resolveArchiveVoiceoverCandidates,
  resolveArchiveVoiceoverPath,
  resolveCtaEndSeconds,
  resolveFfmpegPath,
  resolveSocialVideoLayout,
  resolveSocialVideoTimeline,
  reusableVoiceScript,
  rewriteVideoUrl,
  scaleCropFilter,
  sceneCropPanel,
  scriptWordTarget,
  shakeFromGrayFrames,
  shakeFromShifts,
  shortLegibilityFacts,
  shortLegibilityProblem,
  shortOfferLabel,
  shortPaceVerdict,
  shortScriptFits,
  shortScriptGate,
  shortScriptGateFor,
  shouldOvernightFillVideoSlots,
  snapPanelToTextGaps,
  socialContentTypeOf,
  socialVideoDurationIssue,
  socialVideoRenderHash,
  splitCopyLines,
  splitVoiceoverPhrases,
  spokenClauseForBeat,
  spokenVoiceoverText,
  stampRender,
  storedPlatformVoiceId,
  synthesizeEdgeSsml,
  synthesizeViaHskrgPlatform,
  synthesizeVoiceover,
  textClippedAtEdges,
  textLineRuns,
  textPxAt1080,
  titleCardOverflows,
  titleCardSafeZone,
  titleCardSvg,
  toTitleCaseHeadline,
  trailingSilenceStart,
  uiStillPanOffsets,
  unapprovedVideoKeysToDelete,
  uniquePosterFrame,
  uniqueVoiceoverOutPath,
  validateShortsPreRender,
  verbatimClause,
  videoCtaOverlayText,
  videoCtaPillText,
  videoObjectKey,
  videoShakeMessage,
  voicePaceBand,
  voicePaceHookMax,
  voicePaceVerdict,
  voiceScriptHash,
  voiceoverAudioFor,
  voiceoverFromBeats,
  voiceoverScriptOf,
  wordGapPx,
  wrapCtaOverlayLines
};
