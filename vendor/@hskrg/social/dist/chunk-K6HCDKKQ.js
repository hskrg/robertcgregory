import {
  stampedImageFacts
} from "./chunk-72PXCYHP.js";
import {
  estimateTextLineHeightPx,
  imageColorStats,
  isScreenshotImage,
  publicFetchCheck,
  publicPathCheck
} from "./chunk-CUFZ3ODB.js";
import {
  videoShakeFor
} from "./chunk-ZNYEEUKC.js";
import {
  countScriptWords,
  imageOverlayFromMeta,
  isTextImagePost,
  socialPostPaceBand,
  stampedPaceSplit,
  voiceoverScriptOf
} from "./chunk-H4H2ET7G.js";
import {
  OVERLAY_PNG_KEY,
  STILL_CROPPED_MESSAGE,
  STILL_UNVERIFIED_MESSAGE,
  approveCreativeProblems,
  probeRemoteMedia,
  readPngText,
  readStillFit,
  socialChannelOf,
  stillFramingProblem
} from "./chunk-VWYTJOEE.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/preflight/facts.ts
async function measureVideoFile(url, deadlineAt) {
  var _a, _b, _c, _d, _e, _f, _g;
  try {
    const ffprobe = String(typeof process !== "undefined" && ((_a = process.env) == null ? void 0 : _a.FFPROBE_PATH) || "ffprobe");
    const pr = await runMediaTool(ffprobe, ["-v", "error", "-print_format", "json", "-show_format", "-show_streams", url], { timeoutMs: 45e3, deadlineAt });
    if (pr.code === 0 && pr.stdout) {
      const j = JSON.parse(pr.stdout);
      const v = (j.streams || []).find((x) => x.codec_type === "video");
      const a = (j.streams || []).find((x) => x.codec_type === "audio");
      if (!v) return null;
      return {
        width: num(v.width),
        height: num(v.height),
        durationSec: num((_b = j.format) == null ? void 0 : _b.duration),
        codec: String(v.codec_name || ""),
        sizeBytes: num((_c = j.format) == null ? void 0 : _c.size),
        videoStreamSec: (_e = num(v.duration)) != null ? _e : num((_d = j.format) == null ? void 0 : _d.duration),
        audioStreamSec: a ? (_g = num(a.duration)) != null ? _g : num((_f = j.format) == null ? void 0 : _f.duration) : null,
        hasAudio: Boolean(a),
        tool: "ffprobe"
      };
    }
    const { resolveFfmpegPath } = await import("./ffmpeg-path-V5V73S52.js");
    const ffmpegPath = resolveFfmpegPath();
    const run = await runMediaTool(ffmpegPath, ["-hide_banner", "-i", url], { timeoutMs: 45e3, deadlineAt });
    const text = `${run.stderr || ""}${run.stdout || ""}`;
    const d = text.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
    const vs = text.match(/Stream #[^\n]*Video: (\w+)[^\n]*?, (\d{2,5})x(\d{2,5})/);
    if (!vs) return null;
    const dur = d ? Number(d[1]) * 3600 + Number(d[2]) * 60 + Number(d[3]) : null;
    const hasAudio = /Stream #[^\n]*Audio:/.test(text);
    const [videoStreamSec, audioStreamSec] = await Promise.all([
      ffmpegStreamSec(ffmpegPath, url, "v", deadlineAt),
      hasAudio ? ffmpegStreamSec(ffmpegPath, url, "a", deadlineAt) : Promise.resolve(null)
    ]);
    return { width: Number(vs[2]), height: Number(vs[3]), durationSec: dur, codec: vs[1], sizeBytes: null, videoStreamSec, audioStreamSec, hasAudio, tool: "ffmpeg" };
  } catch (e) {
    return null;
  }
}
async function ffmpegStreamSec(ffmpegPath, url, kind, deadlineAt) {
  const run = await runMediaTool(ffmpegPath, ["-hide_banner", "-i", url, "-map", `0:${kind}:0`, "-c", "copy", "-f", "null", "-"], { timeoutMs: 45e3, deadlineAt });
  if (run.code !== 0) return null;
  const all = [...`${run.stderr || ""}`.matchAll(/time=(\d+):(\d+):(\d+(?:\.\d+)?)/g)];
  const last = all[all.length - 1];
  if (!last) return null;
  return num(Number(last[1]) * 3600 + Number(last[2]) * 60 + Number(last[3]));
}
var num = (v) => {
  const n = typeof v === "number" ? v : typeof v === "string" && v.trim() ? Number(v) : NaN;
  return Number.isFinite(n) && n > 0 ? n : null;
};
async function runMediaTool(cmd, args, opts) {
  const left = opts.deadlineAt ? opts.deadlineAt - Date.now() : Infinity;
  const timeout = Math.min(opts.timeoutMs, left);
  if (!(timeout > 0)) return { code: null, stdout: "", stderr: "deadline passed" };
  const { execFile } = await import("child_process");
  return new Promise((resolve) => {
    execFile(cmd, args, { encoding: "utf8", timeout, killSignal: "SIGKILL", maxBuffer: 32 * 1024 * 1024 }, (err, stdout, stderr) => {
      const e = err;
      resolve({ code: !e ? 0 : e.killed ? null : typeof e.code === "number" ? e.code : 1, stdout: String(stdout || ""), stderr: String(stderr || "") });
    });
  });
}
async function ffmpegDuration(url, deadlineAt) {
  try {
    const { resolveFfmpegPath } = await import("./ffmpeg-path-V5V73S52.js");
    let ffmpegPath = "";
    try {
      ffmpegPath = resolveFfmpegPath();
    } catch (e) {
      return null;
    }
    const run = await runMediaTool(ffmpegPath, ["-hide_banner", "-i", url], { timeoutMs: 3e4, deadlineAt });
    const m = `${run.stderr || ""}${run.stdout || ""}`.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
    if (!m) return null;
    const sec = Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
    return sec > 0 ? sec : null;
  } catch (e) {
    return null;
  }
}
var SCENE_CUT_THRESHOLD = 0.3;
function minSceneFromCuts(cuts, durationSec) {
  if (!durationSec || durationSec <= 0) return null;
  const edges = [0, ...cuts.filter((t) => t > 0 && t < durationSec).sort((a, b) => a - b), durationSec];
  let min = Infinity;
  for (let i = 1; i < edges.length; i += 1) min = Math.min(min, edges[i] - edges[i - 1]);
  return Number.isFinite(min) ? Math.round(min * 100) / 100 : null;
}
async function measureMinSceneSec(url, durationSec, deadlineAt) {
  try {
    const { resolveFfmpegPath } = await import("./ffmpeg-path-V5V73S52.js");
    const run = await runMediaTool(resolveFfmpegPath(), ["-hide_banner", "-nostats", "-i", url, "-an", "-vf", `select='gt(scene,${SCENE_CUT_THRESHOLD})',showinfo`, "-f", "null", "-"], { timeoutMs: 9e4, deadlineAt });
    if (run.code !== 0) return null;
    const cuts = [...run.stderr.matchAll(/pts_time:\s*([0-9.]+)/g)].map((m) => Number(m[1])).filter(Number.isFinite);
    const d = durationSec != null ? durationSec : (() => {
      const m = run.stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
      return m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : null;
    })();
    return minSceneFromCuts(cuts, d);
  } catch (e) {
    return null;
  }
}
async function gatherVideoTiming(post, probes = {}) {
  var _a, _b;
  const video = String(post.videoUrl || "").trim();
  if (!video) return null;
  const meta = post.aiMeta || {};
  let durationSec = num(meta.videoDurationMs) != null ? num(meta.videoDurationMs) / 1e3 : null;
  if (durationSec == null) {
    if (probes.probeVideoDuration) durationSec = await probes.probeVideoDuration(video).catch(() => null);
    else if (probes.network !== false && /^https:\/\//i.test(video)) durationSec = await ffmpegDuration(video, probes.deadlineAt);
  }
  const script = typeof meta.voiceoverScript === "string" && meta.voiceoverScript.trim() ? meta.voiceoverScript : voiceoverScriptOf(meta);
  const words = (_a = num(meta.voiceoverWords)) != null ? _a : countScriptWords(script) || null;
  const voiceoverSec = (_b = num(meta.voiceoverSeconds)) != null ? _b : num(meta.videoVoiceoverSeconds);
  const minSceneSec = num(meta.videoMinSceneSec);
  if (durationSec == null && voiceoverSec == null && minSceneSec == null) return null;
  return __spreadValues({ durationSec, voiceoverSec, words, minSceneSec }, stampedPaceSplit(meta));
}
async function head(url, fetchImpl, bytes = 65535) {
  var _a, _b;
  try {
    const res = await fetchImpl(url, { headers: { Range: `bytes=0-${bytes}` }, credentials: "omit", redirect: "follow", signal: AbortSignal.timeout(12e3) });
    const total = (_a = res.headers.get("content-range")) == null ? void 0 : _a.split("/")[1];
    const length = Number(total || res.headers.get("content-length"));
    const contentType = String(res.headers.get("content-type") || "");
    const body = res.ok ? new Uint8Array(await res.arrayBuffer()) : null;
    if (!res.ok) await ((_b = res.body) == null ? void 0 : _b.cancel().catch(() => void 0));
    return { status: res.status, body, length: Number.isFinite(length) && length > 0 ? length : null, contentType };
  } catch (e) {
    return { status: 0, body: null, length: null, contentType: "" };
  }
}
async function measureShake(url, probes) {
  try {
    if (probes.measureVideoShake) {
      const m2 = await probes.measureVideoShake(url);
      return m2 ? { score: m2.score } : null;
    }
    const { resolveFfmpegPath } = await import("./ffmpeg-path-V5V73S52.js");
    const { measureVideoShake } = await import("./shake-M6EV3IY2.js");
    let ffmpegPath = "";
    try {
      ffmpegPath = resolveFfmpegPath();
    } catch (e) {
      return null;
    }
    const left = Math.min(6e4, probes.deadlineAt ? probes.deadlineAt - Date.now() : 6e4);
    if (!(left > 0)) return null;
    const m = await measureVideoShake(url, { ffmpegPath, signal: AbortSignal.timeout(left), maxSeconds: 95 });
    return m ? { score: m.score } : null;
  } catch (e) {
    return null;
  }
}
async function gatherInstagramFraming(post, probes = {}) {
  var _a;
  const image = String(((_a = post.imageUrls) == null ? void 0 : _a[0]) || "").trim();
  if (!image || !isTextImagePost(post)) return void 0;
  if ((socialChannelOf(post.channel) || String(post.channel || "").toLowerCase()) !== "instagram") return void 0;
  const meta = post.aiMeta || {};
  let mark = null;
  if (probes.probeStillFit) mark = await probes.probeStillFit(image).catch(() => null);
  else if (probes.network !== false && /^https:\/\//i.test(image)) {
    const h = await head(image, probes.fetchImpl || fetch);
    if (!h.body && !imageFramedFromMeta(meta, image)) return null;
    mark = h.body ? readStillFit(h.body) : null;
  }
  return instagramFramingProblem(meta, image, mark);
}
function instagramFramingProblem(meta, image, mark) {
  if (imageFramedFromMeta(meta, image)) return "";
  if (mark) return mark.screenshot && mark.fit === "cover" ? `Instagram: ${STILL_CROPPED_MESSAGE}` : "";
  if (meta.screenshot === true || meta.imageSource === "site") return `Instagram: ${STILL_UNVERIFIED_MESSAGE}`;
  return "";
}
function imageFramedFromMeta(meta, image) {
  const rec = meta.imageFit;
  return Boolean((rec == null ? void 0 : rec.url) && rec.url === image);
}
async function gatherSocialPreflightFacts(post, brand = {}, probes = {}) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const facts = {};
  const fetchImpl = probes.fetchImpl || fetch;
  const network = probes.network !== false;
  const video = String(post.videoUrl || "").trim();
  const image = String(((_a = post.imageUrls) == null ? void 0 : _a[0]) || "").trim();
  const meta = post.aiMeta || {};
  if (video) {
    const stored = videoShakeFor(meta, video);
    if (stored) facts.videoShake = { score: stored.score };
    else if (network && /^https:\/\//i.test(video)) facts.videoShake = await measureShake(video, probes);
  }
  if (brand.requireImageCaption && isTextImagePost(post) && image) {
    const known = imageOverlayFromMeta(meta, image);
    if (known !== null) facts.imageOverlay = known;
    else if (probes.probeImageOverlay) facts.imageOverlay = await probes.probeImageOverlay(image);
    else if (network && /^https:\/\//i.test(image)) {
      const h = await head(image, fetchImpl);
      facts.imageOverlay = h.body ? h.body[0] === 137 && h.body[1] === 80 ? Boolean(readPngText(h.body, OVERLAY_PNG_KEY)) : false : null;
    }
  }
  if (brand.requireFramedStills && isTextImagePost(post) && image) {
    let mark = null;
    if (probes.probeStillFit) mark = await probes.probeStillFit(image).catch(() => null);
    else if (network && /^https:\/\//i.test(image)) {
      const h = await head(image, fetchImpl);
      mark = h.body ? readStillFit(h.body) : null;
    }
    facts.stillProblem = stillFramingProblem({ aiMeta: meta, imageUrl: image, mark }) || "";
  }
  const igFraming = await gatherInstagramFraming(post, __spreadProps(__spreadValues({}, probes), { fetchImpl }));
  if (igFraming !== void 0) facts.instagramFraming = igFraming;
  const thumb = typeof meta.thumbnailUrl === "string" ? meta.thumbnailUrl : "";
  if (network && (video || ((_b = post.imageUrls) == null ? void 0 : _b.length))) {
    try {
      const creative = await approveCreativeProblems(
        { channel: post.channel, format: post.format, imageUrls: post.imageUrls, videoUrl: video || null, linkUrl: post.linkUrl || null, thumbnailUrl: thumb || null, aiMeta: meta },
        fetchImpl,
        { strict: probes.strictMedia !== false }
      );
      facts.creativeErrors = creative.errors.filter((e) => !/thumbnail/i.test(e.message)).map((e) => ({ message: e.message }));
    } catch (e) {
      facts.creativeErrors = null;
    }
    const status = {};
    const types = {};
    for (const url of [video, ...post.imageUrls || []].filter((u) => /^https:\/\//i.test(String(u)))) {
      const h = await head(url, fetchImpl, 1);
      if (h.status) {
        status[url] = h.status;
        types[url] = h.contentType;
      }
    }
    facts.mediaStatus = status;
    facts.mediaContentType = types;
  }
  if (network && image && !video && ["linkedin", "instagram", "google_business"].includes(socialChannelOf(post.channel) || String(post.channel || "").toLowerCase()) && /^https:\/\//i.test(image)) {
    const probed = probes.probeImageSize ? await probes.probeImageSize(image).catch(() => null) : await probeRemoteMedia(image, "image", fetchImpl);
    facts.imageSizes = { [image]: probed && probed.width && probed.height ? { width: probed.width, height: probed.height } : null };
  }
  if (video) facts.videoTiming = await gatherVideoTiming(post, probes);
  const wantPalette = Boolean((_c = brand.palette) == null ? void 0 : _c.length);
  const wantText = isScreenshotImage(meta);
  if (image && !video && (wantPalette || wantText) && (probes.probeImagePixels || network && /^https:\/\//i.test(image))) {
    const px = probes.probeImagePixels ? await probes.probeImagePixels(image).catch(() => null) : await decodeImagePixels(image, fetchImpl);
    if (px) {
      if (wantPalette) facts.imageColors = imageColorStats(px);
      if (wantText) {
        const lh = estimateTextLineHeightPx(px);
        facts.screenshotText = lh === null ? null : { imageWidth: px.width, lineHeightPx: lh };
      }
    }
  }
  if (video && (meta.videoWidth == null || meta.videoStreamDurations == null)) {
    const file = probes.probeVideoFile ? await probes.probeVideoFile(video).catch(() => null) : network && /^https:\/\//i.test(video) ? await measureVideoFile(video, probes.deadlineAt) : null;
    if (file) {
      facts.videoFile = file;
      if (!facts.videoTiming && file.durationSec) facts.videoTiming = { durationSec: file.durationSec, voiceoverSec: null, words: null, minSceneSec: null };
      else if (facts.videoTiming && facts.videoTiming.durationSec == null && file.durationSec) facts.videoTiming = __spreadProps(__spreadValues({}, facts.videoTiming), { durationSec: file.durationSec });
    }
  }
  if (video && facts.videoTiming && facts.videoTiming.minSceneSec == null) {
    const d = (_d = facts.videoTiming.durationSec) != null ? _d : null;
    const min = probes.probeMinScene ? await probes.probeMinScene(video, d).catch(() => null) : network && /^https:\/\//i.test(video) ? await measureMinSceneSec(video, d, probes.deadlineAt) : null;
    if (min != null) facts.videoTiming = __spreadProps(__spreadValues({}, facts.videoTiming), { minSceneSec: min });
  }
  if (video && probes.probeVoicePace && (((_e = facts.videoTiming) == null ? void 0 : _e.words) == null || ((_f = facts.videoTiming) == null ? void 0 : _f.voiceoverSec) == null || stampUnderPaceFloor(post, brand, facts.videoTiming))) {
    const pace = await probes.probeVoicePace(video).catch(() => null);
    if (pace) {
      facts.voicePace = pace;
      const split = pace.hook && pace.body ? { hookWords: pace.hook.words, hookSec: pace.hook.spokenSec, bodyWords: pace.body.words, bodySec: pace.body.spokenSec } : {};
      facts.videoTiming = __spreadValues(__spreadProps(__spreadValues({ durationSec: null, minSceneSec: null }, facts.videoTiming || {}), { words: pace.words, voiceoverSec: pace.spokenSec, spoken: true }), split);
    }
  }
  if (probes.probeImageVision && image && !video) {
    try {
      facts.imageVision = await probes.probeImageVision(post, brand);
    } catch (e) {
      facts.imageVision = null;
    }
  }
  if (network && thumb && /^https:\/\//i.test(thumb)) {
    const h = await head(thumb, fetchImpl, 1);
    facts.thumbnailBytes = h.length;
  }
  if (image && !video && probes.readImageFactsStamp !== false) {
    const stamped = stampedImageFacts(post, brand);
    if (stamped.imageSizes && ((_g = facts.imageSizes) == null ? void 0 : _g[image]) == null) facts.imageSizes = __spreadValues(__spreadValues({}, facts.imageSizes || {}), stamped.imageSizes);
    if (stamped.creativeErrors && facts.creativeErrors == null) facts.creativeErrors = stamped.creativeErrors;
    if (stamped.imageColors && facts.imageColors == null && Boolean((_h = brand.palette) == null ? void 0 : _h.length)) facts.imageColors = stamped.imageColors;
    if (stamped.screenshotText && facts.screenshotText == null && isScreenshotImage(meta)) facts.screenshotText = stamped.screenshotText;
    if (stamped.imageVision && facts.imageVision == null) facts.imageVision = stamped.imageVision;
  }
  return facts;
}
async function socialMediaPublishCheck(post, probes = {}) {
  var _a;
  const fetchImpl = probes.fetchImpl || fetch;
  const urls = [post.videoUrl, ...post.imageUrls || []].map((u) => String(u || "").trim()).filter((u) => /^https:\/\//i.test(u));
  if (!urls.length) return { ok: true };
  const mediaStatus = {};
  const mediaContentType = {};
  for (const url of urls) {
    const h = await head(url, fetchImpl, 1);
    if (h.status) {
      mediaStatus[url] = h.status;
      mediaContentType[url] = h.contentType;
    }
  }
  const checked = { id: "", channel: "", format: "", caption: "", videoUrl: post.videoUrl || void 0, imageUrls: [...post.imageUrls || []] };
  for (const check of [publicPathCheck, publicFetchCheck]) {
    const r = await check.run({ post: checked, stage: "publish", facts: { mediaStatus, mediaContentType } });
    if (r.pass) continue;
    const url = urls.find((u) => {
      var _a2;
      return (_a2 = r.reason) == null ? void 0 : _a2.includes(u.slice(0, 160));
    }) || (typeof r.measured === "string" && urls.includes(r.measured) ? r.measured : urls.find((u) => mediaStatus[u] === r.measured) || urls[0]);
    return { ok: false, reason: r.reason || "Media is not on a public path.", url, status: (_a = mediaStatus[url]) != null ? _a : null, checkId: check.id };
  }
  return { ok: true };
}
async function socialMediaPublishHoldReason(post, probes = {}) {
  const r = await socialMediaPublishCheck(post, probes);
  if (r.ok) return null;
  if (typeof r.status === "number" && r.status >= 500) return null;
  return `Held: ${r.reason} Approve the post again (it moves the video to staff-video/approved/), or make the media again.`;
}
async function decodeImagePixels(url, fetchImpl = fetch, maxWidth = 1600) {
  try {
    const res = await fetchImpl(url, { signal: AbortSignal.timeout(1e4) });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    const mod = await import("sharp").catch(() => null);
    const sharp = (mod == null ? void 0 : mod.default) || mod;
    if (typeof sharp !== "function") return null;
    const out = await sharp(buf).resize({ width: maxWidth, withoutEnlargement: true }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    return { width: out.info.width, height: out.info.height, data: new Uint8Array(out.data) };
  } catch (e) {
    return null;
  }
}
function stampUnderPaceFloor(post, brand, t) {
  var _a, _b;
  if (!t || t.spoken || !(Number(t.words) > 0) || !(Number((_a = t.voiceoverSec) != null ? _a : t.durationSec) > 0)) return false;
  const band = socialPostPaceBand(post, brand);
  return Number(t.words) / Number((_b = t.voiceoverSec) != null ? _b : t.durationSec) < band.min;
}

export {
  measureVideoFile,
  ffmpegStreamSec,
  runMediaTool,
  SCENE_CUT_THRESHOLD,
  minSceneFromCuts,
  measureMinSceneSec,
  gatherVideoTiming,
  gatherInstagramFraming,
  instagramFramingProblem,
  gatherSocialPreflightFacts,
  socialMediaPublishCheck,
  socialMediaPublishHoldReason,
  decodeImagePixels,
  stampUnderPaceFloor
};
