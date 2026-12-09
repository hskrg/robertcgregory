import {
  VIDEO_SHAKE_MAX_PX
} from "./chunk-ZNYEEUKC.js";

// src/video/shake.ts
import { spawn } from "child_process";
import { mkdtemp, rm, writeFile } from "fs/promises";
import { tmpdir } from "os";
import { join } from "path";
var SEARCH = 3;
var STRIDE = 2;
var SMOOTH = 4;
var CUT_SAD = 625;
function sad(a, b, w, h, dx, dy) {
  let sum = 0;
  let n = 0;
  const m = SEARCH + 1;
  for (let y = m; y < h - m; y += STRIDE) {
    const ra = y * w;
    const rb = (y + dy) * w + dx;
    for (let x = m; x < w - m; x += STRIDE) {
      const d = a[ra + x] - b[rb + x];
      sum += d * d;
      n++;
    }
  }
  return n ? sum / n : 0;
}
function subPixel(cm, c0, cp) {
  const den = cm - 2 * c0 + cp;
  if (den <= 1e-9) return 0;
  const off = (cm - cp) / (2 * den);
  return Math.max(-0.5, Math.min(0.5, off));
}
function frameShift(a, b, w, h) {
  let best = Infinity;
  let bx = 0;
  let by = 0;
  const cost = /* @__PURE__ */ new Map();
  for (let dy = -SEARCH; dy <= SEARCH; dy++) {
    for (let dx = -SEARCH; dx <= SEARCH; dx++) {
      const c = sad(a, b, w, h, dx, dy);
      cost.set(`${dx},${dy}`, c);
      if (c < best - 1e-9) {
        best = c;
        bx = dx;
        by = dy;
      }
    }
  }
  if (best > CUT_SAD) return null;
  const at = (dx, dy) => {
    var _a;
    return (_a = cost.get(`${dx},${dy}`)) != null ? _a : sad(a, b, w, h, dx, dy);
  };
  const fx = Math.abs(bx) < SEARCH ? subPixel(at(bx - 1, by), best, at(bx + 1, by)) : 0;
  const fy = Math.abs(by) < SEARCH ? subPixel(at(bx, by - 1), best, at(bx, by + 1)) : 0;
  return { dx: bx + fx, dy: by + fy };
}
function shakeFromShifts(shifts, scale) {
  const residuals = [];
  let seg = [];
  const flush = () => {
    for (let i = 0; i < seg.length; i++) {
      let sx = 0;
      let sy = 0;
      let n = 0;
      for (let j = Math.max(0, i - SMOOTH); j <= Math.min(seg.length - 1, i + SMOOTH); j++) {
        sx += seg[j].dx;
        sy += seg[j].dy;
        n++;
      }
      if (n < 3) continue;
      residuals.push(Math.hypot(seg[i].dx - sx / n, seg[i].dy - sy / n) * scale);
    }
    seg = [];
  };
  for (const s of shifts) {
    if (!s) flush();
    else seg.push(s);
  }
  flush();
  if (!residuals.length) return { method: "frame-shift-v1", score: 0, p95: 0, pairs: 0, shaky: false };
  const sorted = [...residuals].sort((x, y) => x - y);
  const kept = sorted.slice(0, Math.max(1, Math.ceil(sorted.length * 0.98)));
  const score = Math.sqrt(kept.reduce((t, r) => t + r * r, 0) / kept.length);
  const p95 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))];
  const round = (v) => Math.round(v * 1e3) / 1e3;
  return { method: "frame-shift-v1", score: round(score), p95: round(p95), pairs: residuals.length, shaky: score > VIDEO_SHAKE_MAX_PX };
}
function shakeFromGrayFrames(frames, w, h, scale) {
  const shifts = [];
  for (let i = 1; i < frames.length; i++) shifts.push(frameShift(frames[i - 1], frames[i], w, h));
  return shakeFromShifts(shifts, scale);
}
function parseVideoSize(banner) {
  const m = banner.match(/Stream #\d+:\d+[^\n]*Video:[^\n]*?\b(\d{2,5})x(\d{2,5})\b/);
  return m ? { width: Number(m[1]), height: Number(m[2]) } : null;
}
function run(ffmpegPath, args, signal) {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpegPath, args, { signal });
    const chunks = [];
    let err = "";
    child.stdout.on("data", (c) => chunks.push(c));
    child.stderr.on("data", (c) => {
      err += c.toString();
    });
    child.on("error", reject);
    child.on("close", (code) => resolve({ code, out: Buffer.concat(chunks), err }));
  });
}
async function measureVideoShake(input, opts) {
  var _a, _b;
  const probe = await run(opts.ffmpegPath, ["-hide_banner", "-i", input], opts.signal);
  const size = parseVideoSize(probe.err);
  if (!size) throw new Error("shake check: ffmpeg could not read the video size");
  const sw = Math.max(64, Math.round(((_a = opts.sampleWidth) != null ? _a : 360) / 2) * 2);
  const sh = Math.max(64, Math.round(sw * size.height / size.width / 2) * 2);
  const args = ["-hide_banner", "-loglevel", "error", "-i", input, "-t", String((_b = opts.maxSeconds) != null ? _b : 120)];
  args.push("-vf", `scale=${sw}:${sh}:flags=area,format=gray`, "-f", "rawvideo", "-pix_fmt", "gray", "pipe:1");
  const decoded = await run(opts.ffmpegPath, args, opts.signal);
  if (decoded.code !== 0) throw new Error(`shake check: ffmpeg exited ${decoded.code}: ${decoded.err.slice(0, 300)}`);
  const frameBytes = sw * sh;
  const frames = [];
  for (let off = 0; off + frameBytes <= decoded.out.length; off += frameBytes) frames.push(decoded.out.subarray(off, off + frameBytes));
  return shakeFromGrayFrames(frames, sw, sh, size.width / sw);
}
async function measureVideoShakeBytes(bytes, opts) {
  const dir = await mkdtemp(join(tmpdir(), "shake-"));
  try {
    const file = join(dir, "in.mp4");
    await writeFile(file, bytes);
    return await measureVideoShake(file, opts);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

export {
  frameShift,
  shakeFromShifts,
  shakeFromGrayFrames,
  parseVideoSize,
  measureVideoShake,
  measureVideoShakeBytes
};
