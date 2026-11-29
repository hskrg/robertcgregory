// src/video/ffmpeg-path.ts
import { chmodSync, existsSync, writeFileSync } from "fs";
import { createRequire } from "module";
import { tmpdir } from "os";
import { dirname, join } from "path";
import { gunzipSync } from "zlib";
var FFMPEG_RELEASE = "b6.1.1";
var FFMPEG_DOWNLOAD_BASE = "https://github.com/eugeneware/ffmpeg-static/releases/download";
function tryFfmpegStatic(from) {
  try {
    const req = createRequire(from);
    const staticPath = req("ffmpeg-static");
    if (staticPath && existsSync(
      /*turbopackIgnore: true*/
      staticPath
    )) return staticPath;
    if (staticPath) {
      const pkgDir = dirname(req.resolve("ffmpeg-static/package.json"));
      const bin = join(pkgDir, process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg");
      if (existsSync(
        /*turbopackIgnore: true*/
        bin
      )) return bin;
    }
  } catch (e) {
  }
  return null;
}
function candidatePaths() {
  const cwd = process.cwd();
  const out = [];
  const fromEnv = (process.env.SOCIAL_FFMPEG_PATH || "").trim();
  if (fromEnv) out.push(fromEnv);
  out.push(join(cwd, "bin", "ffmpeg"));
  out.push(join(cwd, "web", "bin", "ffmpeg"));
  out.push(join(cwd, "frontend", "bin", "ffmpeg"));
  out.push(join(tmpdir(), "hskrg-ffmpeg"));
  out.push("/usr/bin/ffmpeg", "/usr/local/bin/ffmpeg");
  return out;
}
function resolveFromStaticPackage() {
  const cwd = process.cwd();
  for (const from of [
    join(cwd, "package.json"),
    join(cwd, "node_modules", "ffmpeg-static", "package.json"),
    join(cwd, "web", "package.json"),
    join(cwd, "frontend", "package.json")
  ]) {
    const hit = tryFfmpegStatic(from);
    if (hit) return hit;
  }
  return null;
}
function resolveFfmpegPath() {
  for (const path of candidatePaths()) {
    if (path && existsSync(
      /*turbopackIgnore: true*/
      path
    )) return path;
  }
  const fromPkg = resolveFromStaticPackage();
  if (fromPkg) return fromPkg;
  throw new Error(
    "ffmpeg is not available. Install ffmpeg-static, or set SOCIAL_FFMPEG_PATH to a system ffmpeg binary."
  );
}
function ffmpegAvailable() {
  try {
    resolveFfmpegPath();
    return true;
  } catch (e) {
    return false;
  }
}
async function downloadFfmpegToTmp() {
  const dest = join(tmpdir(), "hskrg-ffmpeg");
  if (existsSync(
    /*turbopackIgnore: true*/
    dest
  )) return dest;
  const platform = process.platform;
  const arch = process.arch;
  const url = `${FFMPEG_DOWNLOAD_BASE}/${FFMPEG_RELEASE}/ffmpeg-${platform}-${arch}.gz`;
  const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(12e4) });
  if (!res.ok) {
    throw new Error(`Failed to download ffmpeg (${res.status}) from ${url}`);
  }
  const compressed = Buffer.from(await res.arrayBuffer());
  const binary = gunzipSync(compressed);
  if (!binary.length) throw new Error("Downloaded ffmpeg binary was empty");
  writeFileSync(dest, binary);
  chmodSync(dest, 493);
  return dest;
}
async function ensureFfmpegPath() {
  try {
    const hit = resolveFfmpegPath();
    process.env.SOCIAL_FFMPEG_PATH = hit;
    return hit;
  } catch (e) {
  }
  try {
    const downloaded = await downloadFfmpegToTmp();
    process.env.SOCIAL_FFMPEG_PATH = downloaded;
    return downloaded;
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    throw new Error(
      `ffmpeg is not available. Install ffmpeg-static, stage bin/ffmpeg in the deploy, or set SOCIAL_FFMPEG_PATH. (${detail})`
    );
  }
}

export {
  resolveFfmpegPath,
  ffmpegAvailable,
  ensureFfmpegPath
};
