import {
  SOCIAL_CHANNEL_RULES
} from "./chunk-HC5KSW2D.js";
import {
  CREATIVE_PRESETS,
  creativePresetFor,
  imageSizeFromBytes
} from "./chunk-R2Z5DDAW.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/media-conform.ts
var NEAR = 0.02;
function describeMeasured(m) {
  const sar = m.sar && Math.abs(m.sar - 1) > 1e-6 ? m.sar : 1;
  const coded = m.codedWidth && m.codedHeight ? `${m.codedWidth}x${m.codedHeight}` : `${m.width}x${m.height}`;
  if (m.kind === "image") return `${m.width}x${m.height}`;
  return sar === 1 ? `${coded} (SAR 1:1)` : `coded ${coded}, SAR ${sar.toFixed(4)}, display ${m.width}x${m.height}`;
}
function aspectLabel(w, h) {
  const g = (a, b) => b ? g(b, a % b) : a;
  const d = g(w, h);
  return `${w / d}:${h / d}`;
}
function exactSizes(t) {
  return [{ width: t.width, height: t.height }, ...t.accept || []];
}
function conformPlan(m, t, mode = "auto") {
  if (m.kind !== t.kind) {
    return { action: "reject", reason: `${t.label} needs ${t.kind === "video" ? "a video" : "an image"}.`, canCropOrPad: false };
  }
  const squarePixels = m.kind === "image" || !m.sar || Math.abs(m.sar - 1) < 1e-6;
  const codedW = m.codedWidth || m.width;
  const codedH = m.codedHeight || m.height;
  const exact = exactSizes(t).some((s) => s.width === codedW && s.height === codedH);
  if (exact && squarePixels) return { action: "keep" };
  const ratio = m.width / m.height;
  const want = t.width / t.height;
  const off = Math.abs(ratio - want) / want;
  if (off <= NEAR) {
    return { action: "scale", note: `Scaled ${describeMeasured(m)} to ${t.width}x${t.height}${squarePixels ? "" : ", SAR 1:1"}.` };
  }
  if (mode === "crop") return { action: "crop", note: `Cropped ${describeMeasured(m)} to fill ${t.width}x${t.height}.` };
  if (mode === "pad") return { action: "pad", note: `Padded ${describeMeasured(m)} to fit ${t.width}x${t.height}.` };
  return {
    action: "reject",
    reason: `${t.label} must be exactly ${t.width}x${t.height} (${aspectLabel(t.width, t.height)}, square pixels). This file is ${describeMeasured(m)}. Choose Crop to fill or Pad to fit, or upload a file at that size.`,
    canCropOrPad: true
  };
}
function ffmpegConformFilter(action, t) {
  const { width: w, height: h } = t;
  if (action === "pad") {
    return `scale=${w}:${h}:force_original_aspect_ratio=decrease,pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1`;
  }
  if (action === "crop") return `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},setsar=1`;
  return `scale=${w}:${h},setsar=1`;
}
function ffmpegConformArgs(input, output, action, t) {
  return [
    "-hide_banner",
    "-loglevel",
    "error",
    "-y",
    "-i",
    input,
    "-vf",
    ffmpegConformFilter(action, t),
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-crf",
    "20",
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "aac",
    "-b:a",
    "128k",
    "-movflags",
    "+faststart",
    output
  ];
}
function socialChannelOf(network) {
  const n = String(network || "").trim().toLowerCase();
  if (n === "meta" || n === "facebook") return "facebook";
  if (n === "gbp" || n === "google_business" || n === "google-business") return "google_business";
  if (n === "instagram" || n === "linkedin" || n === "youtube" || n === "tiktok") return n;
  return null;
}
function staffNetworks(channelId) {
  return String(channelId || "").split("+").map((s) => s.trim()).filter(Boolean);
}
function presetsFor(input) {
  const out = [];
  for (const network of staffNetworks(input.channel)) {
    const channel = socialChannelOf(network);
    if (!channel) continue;
    const preset = creativePresetFor({ channel, format: input.format, kind: input.kind, linkUrl: input.linkUrl, env: input.env });
    if (preset && preset.verified !== false && !out.includes(preset)) out.push(preset);
  }
  return out;
}
function conformTargetFor(input) {
  const presets = presetsFor(input);
  if (!presets.length) return { ok: true, target: null, presets };
  const sizes = (p) => exactSizes(p);
  const key = (s) => `${s.width}x${s.height}`;
  let shared = sizes(presets[0]);
  for (const p of presets.slice(1)) {
    const keys = new Set(sizes(p).map(key));
    shared = shared.filter((s) => keys.has(key(s)));
  }
  if (!shared.length) {
    const each = presets.map((p) => `${p.label} ${p.width}x${p.height}`).join(", ");
    return {
      ok: false,
      presets,
      error: `These channels need different exact sizes (${each}). Split the post into one per channel so each file can match.`
    };
  }
  const preferred = presets.map((p) => ({ width: p.width, height: p.height })).find((s) => shared.some((x) => key(x) === key(s))) || shared[0];
  const label = presets.length === 1 ? presets[0].label : presets.map((p) => p.label).join(" + ");
  return {
    ok: true,
    presets,
    target: {
      kind: input.kind,
      width: preferred.width,
      height: preferred.height,
      label,
      accept: shared.filter((s) => key(s) !== key(preferred))
    }
  };
}
function strictSizeProblem(measured, target) {
  if (!target) return null;
  if (exactSizes(target).some((s) => s.width === measured.width && s.height === measured.height)) return null;
  return `${target.label} must be exactly ${target.width}x${target.height}. The attached file is ${measured.width}x${measured.height}. Use Conform in Write or upload it again so Staff conforms it.`;
}
async function conformImageBytes(sharp, bytes, action, t, png = false) {
  const img = sharp(bytes, { failOn: "error" }).rotate().resize({
    width: t.width,
    height: t.height,
    // A near miss crops at most 2% rather than stretching.
    fit: action === "pad" ? "contain" : "cover",
    position: "attention",
    background: { r: 0, g: 0, b: 0, alpha: 1 }
  });
  return png ? img.png().toBuffer() : img.jpeg({ quality: 90, mozjpeg: true }).toBuffer();
}
async function conformImageForChannel(input) {
  const size = imageSizeFromBytes(input.bytes);
  if (!size) return { ok: false, error: "That file is not a PNG, JPEG, WebP or GIF image.", canCropOrPad: false };
  const resolved = conformTargetFor({ channel: input.channel, format: input.format, kind: "image", linkUrl: input.linkUrl, env: input.env });
  if (!resolved.ok) return { ok: false, error: resolved.error, canCropOrPad: false };
  const target = resolved.target;
  if (!target) return { ok: true, bytes: input.bytes, mime: size.mime, width: size.width, height: size.height, note: "", target: null };
  const plan = conformPlan({ kind: "image", width: size.width, height: size.height }, target, input.mode || "auto");
  if (plan.action === "reject") return { ok: false, error: plan.reason, canCropOrPad: plan.canCropOrPad };
  if (plan.action === "keep" && (size.mime === "image/png" || size.mime === "image/jpeg")) {
    return { ok: true, bytes: input.bytes, mime: size.mime, width: size.width, height: size.height, note: "", target };
  }
  const action = plan.action === "keep" ? "scale" : plan.action;
  const png = size.mime === "image/png";
  const bytes = await conformImageBytes(input.sharp, input.bytes, action, target, png);
  const note = plan.action === "keep" ? `Re-encoded ${size.mime.replace("image/", "").toUpperCase()} as JPEG.` : plan.note;
  return { ok: true, bytes, mime: png ? "image/png" : "image/jpeg", width: target.width, height: target.height, note, target };
}
function captionMaxFor(channel) {
  const limits = staffNetworks(channel).map((n) => socialChannelOf(n)).filter((c) => Boolean(c)).map((c) => SOCIAL_CHANNEL_RULES[c].captionMax);
  return limits.length ? Math.min(...limits) : 0;
}
function mergedSafeZone(presets) {
  if (presets.length === 1) return presets[0].safeZone;
  const z = presets.map((p) => p.safeZone);
  return {
    top: Math.max(...z.map((s) => s.top)),
    bottom: Math.max(...z.map((s) => s.bottom)),
    left: Math.max(...z.map((s) => s.left)),
    right: Math.max(...z.map((s) => s.right)),
    note: [...new Set(z.map((s) => s.note))].join(" ")
  };
}
function staffMediaSpecs(channels, opts = {}) {
  const out = [];
  for (const c of channels) {
    for (const format of c.formats) {
      for (const kind of ["image", "video"]) {
        const resolved = conformTargetFor({ channel: c.id, format, kind, env: opts.env });
        if (!resolved.presets.length) continue;
        const base = {
          channel: c.id,
          format,
          kind,
          safeZone: mergedSafeZone(resolved.presets),
          source: [...new Set(resolved.presets.map((p) => p.source))].join(" "),
          captionMax: captionMaxFor(c.id)
        };
        if (!resolved.ok) {
          const p = resolved.presets[0];
          out.push(__spreadProps(__spreadValues({}, base), { label: resolved.presets.map((x) => x.label).join(" + "), width: p.width, height: p.height, accept: [], error: resolved.error }));
        } else if (resolved.target) {
          const t = resolved.target;
          out.push(__spreadProps(__spreadValues({}, base), { label: t.label, width: t.width, height: t.height, accept: [...t.accept || []] }));
        }
      }
    }
  }
  return out;
}
var CONFORM_PRESET_IDS = CREATIVE_PRESETS.filter((p) => p.verified !== false).map((p) => p.id);

export {
  describeMeasured,
  conformPlan,
  ffmpegConformFilter,
  ffmpegConformArgs,
  socialChannelOf,
  staffNetworks,
  conformTargetFor,
  strictSizeProblem,
  conformImageBytes,
  conformImageForChannel,
  staffMediaSpecs,
  CONFORM_PRESET_IDS
};
