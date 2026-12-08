import {
  wrapCtaOverlayLines
} from "./chunk-KKGRVQ5E.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/video/caption-still.ts
import { Resvg } from "@resvg/resvg-js";
import satoriImport from "satori";
import { createHash } from "crypto";
import { existsSync } from "fs";
import { readFile } from "fs/promises";
import { join } from "path";
import { gunzipSync } from "zlib";

// src/video/video-beats.ts
var VERTICAL_UI_VIEWPORT = { width: 430, height: 932, deviceScaleFactor: 2 };
var CTA_RE = /^(tap|book|get|claim|start|save|comment|watch|open|try)\b/i;
var MAX_BEATS = 5;
var MIN_SPOKEN_WORDS = 70;
var MAX_LINE_WORDS = 11;
var MAX_VOICEOVER_WORDS = 24;
var MAX_CAPTION_WORDS = 14;
var MAX_SPOKEN_WORDS = 110;
function clean(text) {
  return (text || "").replace(/\s+/g, " ").replace(/[\u2013\u2014]/g, ",").trim();
}
function splitCopyLines(text) {
  const raw = (text || "").replace(/\r/g, "");
  const bits = raw.split(new RegExp("\\n+|(?<=[.!?])\\s+")).map((line) => clean(line.replace(/^[\s*\-•]+/, ""))).filter((line) => line.length > 1);
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const line of bits) {
    const key = line.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(line);
  }
  return out;
}
function wordCount(text) {
  return clean(text).split(" ").filter(Boolean).length;
}
function verbatimClause(sentence, keywords, maxWords = MAX_LINE_WORDS) {
  const words = clean(sentence).split(" ").filter(Boolean);
  if (!words.length) return "";
  if (words.length <= maxWords) return words.join(" ");
  if (!keywords) return words.slice(0, maxWords).join(" ");
  let at = 0;
  for (let i = 0; i < words.length; i++) {
    const window = words.slice(i, Math.min(words.length, i + 4)).join(" ");
    if (keywords.test(window) || keywords.test(words[i])) {
      at = i;
      break;
    }
  }
  const start = Math.max(0, Math.min(at, words.length - maxWords));
  return words.slice(start, start + maxWords).join(" ");
}
function spokenClauseForBeat(sentence, keywords, maxWords = MAX_VOICEOVER_WORDS) {
  const words = clean(sentence).split(" ").filter(Boolean);
  if (!words.length) return "";
  if (words.length <= maxWords) return spokenClause(words.join(" "));
  let end = maxWords;
  if (keywords) {
    for (let i = 0; i < words.length; i++) {
      const window = words.slice(i, Math.min(words.length, i + 4)).join(" ");
      if (keywords.test(window) || keywords.test(words[i])) {
        end = Math.min(words.length, Math.max(i + 3, Math.min(maxWords, words.length)));
        break;
      }
    }
  }
  return spokenClause(words.slice(0, end).join(" "));
}
function captionFromLine(line, keywords) {
  const words = clean(line).replace(/[^\p{L}\p{N}\s']/gu, "").split(" ").filter(Boolean);
  if (!words.length) return "";
  if (words.length <= MAX_CAPTION_WORDS) return words.join(" ");
  if (keywords) {
    for (let n = Math.min(8, words.length); n >= 3; n--) {
      for (let i = 0; i + n <= words.length; i++) {
        const phrase = words.slice(i, i + n).join(" ");
        if (keywords.test(phrase)) {
          const end = Math.min(words.length, Math.max(i + n, Math.min(MAX_CAPTION_WORDS, words.length)));
          return words.slice(0, end).join(" ");
        }
      }
    }
  }
  return words.slice(0, MAX_CAPTION_WORDS).join(" ");
}
function spokenWords(beats) {
  return beats.reduce((n, b) => n + wordCount(b.voiceoverLine), 0);
}
function beatFromScene(scene, line) {
  return {
    id: scene.id,
    voiceoverLine: spokenClauseForBeat(line, scene.keywords),
    captionText: captionFromLine(line, scene.keywords),
    visualType: "ui_capture",
    route: scene.route,
    targetSelector: scene.targetSelector,
    uiActions: scene.uiActions
  };
}
function matchSpan(sentence, keywords) {
  const flags = keywords.flags.includes("g") ? keywords.flags : `${keywords.flags}g`;
  const re = new RegExp(keywords.source, flags);
  const match = re.exec(sentence);
  if (!match || match.index == null || !match[0]) return null;
  return { index: match.index, text: match[0] };
}
function spokenClause(text) {
  let clause = clean(text).replace(/^[\s,;:]+/, "").replace(/[\s,;:]+$/, "");
  clause = clause.replace(/^(and|or|then|with|plus)\s+/i, (lead) => lead.trim().charAt(0).toUpperCase() + lead.trim().slice(1) + " ");
  if (!clause) return "";
  clause = clause.charAt(0).toUpperCase() + clause.slice(1);
  if (!/[.!?]$/.test(clause)) clause = `${clause}.`;
  return clause;
}
function splitFeatureClauses(sentence, scenes) {
  const cleaned = clean(sentence);
  const found = [];
  for (const scene of scenes) {
    const span = matchSpan(cleaned, scene.keywords);
    if (!span) continue;
    found.push({ scene, index: span.index, text: span.text });
  }
  found.sort((a, b) => a.index - b.index || a.text.length - b.text.length);
  const spans = found.filter((span, i) => found.findIndex((other) => other.scene.id === span.scene.id) === i);
  if (!spans.length) return [];
  if (spans.length === 1) {
    return [{ scene: spans[0].scene, clause: spokenClauseForBeat(cleaned, spans[0].scene.keywords) }];
  }
  return spans.map((span, i) => {
    const start = i === 0 ? 0 : spans[i - 1].index + spans[i - 1].text.length;
    const end = i === spans.length - 1 ? cleaned.length : span.index + span.text.length;
    let raw = cleaned.slice(start, end).trim();
    if (i < spans.length - 1) raw = raw.replace(/\s+(and|or|then|with|plus)\s*$/i, "");
    if (!span.scene.keywords.test(raw)) raw = span.text;
    const clause = spokenClauseForBeat(raw, span.scene.keywords);
    return { scene: span.scene, clause };
  });
}
function distinctFromPrevious(clause, previous, fallback) {
  if (clean(clause).toLowerCase() !== clean(previous).toLowerCase()) return clause;
  const alt = spokenClause(String(fallback || "").replace(/[_-]+/g, " "));
  if (alt && clean(alt).toLowerCase() !== clean(previous).toLowerCase()) return alt;
  return clause;
}
function brollBeat(id, line, visualType) {
  return {
    id,
    voiceoverLine: spokenClauseForBeat(line),
    captionText: captionFromLine(line),
    visualType
  };
}
function planVideoBeats(input) {
  var _a;
  const maxBeats = Math.min(MAX_BEATS, Math.max(3, input.maxBeats || MAX_BEATS));
  const registry = input.registry || [];
  const writeLines = splitCopyLines(input.writeText || "");
  const voiceLines = splitCopyLines(input.voiceover || "");
  const lines = writeLines.length ? writeLines : voiceLines;
  const pool = lines.length ? lines : voiceLines;
  const usedScenes = /* @__PURE__ */ new Set();
  const usedLines = /* @__PURE__ */ new Set();
  const features = [];
  const takeFeatures = (line) => {
    var _a2;
    const open = registry.filter((scene) => !usedScenes.has(scene.id));
    const parts = splitFeatureClauses(line, open);
    if (!parts.length) return;
    let previous = ((_a2 = features.at(-1)) == null ? void 0 : _a2.voiceoverLine) || "";
    for (const part of parts) {
      const beat = beatFromScene(part.scene, part.clause);
      beat.voiceoverLine = distinctFromPrevious(part.clause, previous, part.scene.label);
      beat.captionText = captionFromLine(part.clause, part.scene.keywords);
      features.push(beat);
      usedScenes.add(part.scene.id);
      previous = beat.voiceoverLine;
    }
    usedLines.add(line.toLowerCase());
  };
  for (const line of pool) takeFeatures(line);
  if (writeLines.length) {
    for (const line of voiceLines) takeFeatures(line);
  }
  const featureBeats = features.slice(0, maxBeats);
  const beats = [...featureBeats];
  const opener = pool.find((line) => !usedLines.has(line.toLowerCase()) && !CTA_RE.test(line));
  if (opener && beats.length < maxBeats) {
    beats.unshift(brollBeat("hook", opener, "broll_motion"));
    usedLines.add(opener.toLowerCase());
  }
  const ctaSource = clean(input.cta || "") || [...pool].reverse().find((line) => CTA_RE.test(line)) || "";
  if (ctaSource) {
    const ctaBeat = brollBeat("cta", ctaSource, "cta_card");
    const existing = beats.findIndex((b) => b.visualType === "cta_card" || b.id === "cta");
    if (existing >= 0) {
      beats.splice(existing, 1);
    } else if (beats.length >= maxBeats) {
      const drop = beats.findIndex((b) => b.visualType === "broll_motion");
      if (drop >= 0) beats.splice(drop, 1);
      else beats.pop();
    }
    beats.push(ctaBeat);
  }
  if (spokenWords(beats) < MIN_SPOKEN_WORDS) {
    for (const line of pool) {
      if (beats.length >= maxBeats) break;
      if (spokenWords(beats) >= MIN_SPOKEN_WORDS) break;
      if (usedLines.has(line.toLowerCase())) continue;
      if (beats.some((b) => b.voiceoverLine === verbatimClause(line))) continue;
      const insertAt = ((_a = beats.at(-1)) == null ? void 0 : _a.visualType) === "cta_card" ? beats.length - 1 : beats.length;
      beats.splice(insertAt, 0, brollBeat(`line-${beats.length + 1}`, line, "broll_motion"));
      usedLines.add(line.toLowerCase());
    }
  }
  if (!beats.length && pool[0]) beats.push(brollBeat("hook", pool[0], "broll_motion"));
  while (beats.length > maxBeats || spokenWords(beats) > MAX_SPOKEN_WORDS && beats.some((b) => b.visualType !== "ui_capture")) {
    if (beats.length <= 1) break;
    const drop = beats.findIndex((b) => b.visualType !== "ui_capture");
    if (drop < 0) break;
    beats.splice(drop, 1);
  }
  for (let i = 1; i < beats.length; i++) {
    if (clean(beats[i].voiceoverLine).toLowerCase() !== clean(beats[i - 1].voiceoverLine).toLowerCase()) continue;
    beats[i] = __spreadProps(__spreadValues({}, beats[i]), {
      voiceoverLine: distinctFromPrevious(beats[i].voiceoverLine, beats[i - 1].voiceoverLine, beats[i].captionText || beats[i].id)
    });
  }
  return beats;
}
function voiceoverFromBeats(beats) {
  return beats.map((b) => clean(b.voiceoverLine)).filter(Boolean).join(" ");
}
function assignBeatTimestamps(beats, totalSeconds) {
  const total = Number.isFinite(totalSeconds) ? Math.max(0, totalSeconds) : 0;
  if (!beats.length || total <= 0) {
    return beats.map((b) => __spreadProps(__spreadValues({}, b), { audioStartSec: 0, audioEndSec: 0 }));
  }
  const weights = beats.map((b) => Math.max(1, clean(b.voiceoverLine).length));
  const sum = weights.reduce((a, b) => a + b, 0);
  let t = 0;
  return beats.map((b, i) => {
    const start = Math.round(t * 100) / 100;
    const share = weights[i] / sum * total;
    const end = i === beats.length - 1 ? Math.round(total * 100) / 100 : Math.round((t + share) * 100) / 100;
    t = end;
    return __spreadProps(__spreadValues({}, b), { audioStartSec: start, audioEndSec: Math.max(end, start) });
  });
}
function logVideoBeatManifest(beats, meta) {
  const payload = {
    postId: (meta == null ? void 0 : meta.postId) || null,
    timing: (meta == null ? void 0 : meta.timing) || (beats.some((b) => b.audioEndSec != null) ? "sentence-weight" : "preview"),
    beats
  };
  const json = JSON.stringify(payload, null, 2);
  console.log(`[video-beats] manifest
${json}`);
  return json;
}
function focusTransformForBox(box, viewport, pad = 0.08) {
  const width = Math.max(1, box.width);
  const height = Math.max(1, box.height);
  const innerW = viewport.width * (1 - pad * 2);
  const innerH = viewport.height * (1 - pad * 2);
  const raw = Math.min(innerW / width, innerH / height);
  const scale = Math.max(1, Math.min(2.2, raw));
  return {
    scale: Math.round(scale * 100) / 100,
    originX: Math.round((box.x + box.width / 2) * 100) / 100,
    originY: Math.round((box.y + box.height / 2) * 100) / 100
  };
}
function captionSafeBottomPx(width, height) {
  if (height > width) return Math.round(height * 0.28);
  return Math.round(height * 0.22);
}

// src/video/caption-still.ts
function satori(...args) {
  const mod = satoriImport;
  const fn = typeof mod === "function" ? mod : typeof (mod == null ? void 0 : mod.default) === "function" ? mod.default : null;
  if (!fn) throw new Error("satori module did not export a function");
  return fn(...args);
}
function h(type, props, ...children) {
  const flat = children.flat(Infinity).filter((c) => c !== null && c !== void 0 && c !== false);
  return { type, props: __spreadProps(__spreadValues({}, props || {}), { children: flat.length === 1 ? flat[0] : flat }) };
}
var INTER_FONT_FILE = "Inter-Bold.ttf";
function interFontSource() {
  const dir = (process.env.SOCIAL_FONT_DIR || "").trim();
  return dir ? join(dir, INTER_FONT_FILE) : "embedded";
}
var interLoaded = /* @__PURE__ */ new Map();
async function loadInter() {
  const source = interFontSource();
  const hit = interLoaded.get(source);
  if (hit) return hit;
  try {
    let buf;
    if (source === "embedded") {
      const data = await import("./inter-font-data-7LPNUS7C.js");
      buf = gunzipSync(Buffer.from(data.INTER_BOLD_TTF_GZIP_HEX, "hex"));
      if (buf.length !== data.INTER_BOLD_TTF_BYTES || createHash("sha256").update(buf).digest("hex") !== data.INTER_BOLD_TTF_SHA256) return null;
    } else {
      if (!existsSync(source)) return null;
      buf = await readFile(source);
    }
    const bytes = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
    interLoaded.set(source, bytes);
    return bytes;
  } catch (e) {
    return null;
  }
}
async function requireInter() {
  const font = await loadInter();
  if (!font) throw new Error(`Render blocked: the bundled text font (${INTER_FONT_FILE}) could not be loaded (${interFontSource()}); no text card or end-card CTA is drawn without it.`);
  return font;
}
function shortOfferLabel(url) {
  const raw = (url || "").trim();
  if (!raw) return "";
  try {
    const u = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    const host = u.hostname.replace(/^www\./, "");
    const path = u.pathname === "/" ? "" : u.pathname.replace(/\/$/, "");
    return `${host}${path}`.slice(0, 48);
  } catch (e) {
    return raw.replace(/^https?:\/\//i, "").replace(/^www\./, "").slice(0, 48);
  }
}
function endCardTextColor(accent) {
  const m = /^#([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/.exec(accent);
  if (!m) return "#ffffff";
  const lin = (h2) => {
    const c = parseInt(h2, 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const lum = 0.2126 * lin(m[1]) + 0.7152 * lin(m[2]) + 0.0722 * lin(m[3]);
  return lum > 0.4 ? "#111111" : "#ffffff";
}
function ctaBannerLayout(ctaText, width = 1080, height = 1920) {
  const text = (ctaText || "").replace(/\s+/g, " ").trim();
  if (!text) return null;
  const maxLineChars = width >= 1600 ? 40 : 34;
  const lines = wrapCtaOverlayLines(text, maxLineChars, 2);
  const long = text.length > 48 || lines.length > 1;
  const fontPx = width >= 1600 ? long ? 40 : 52 : long ? 34 : 44;
  const bottom = height > width ? 160 : 96;
  const boxH = 28 * 2 + Math.round(lines.length * fontPx * 1.25 + (lines.length - 1) * 6);
  return { lines, fontPx, box: { x: 40, y: height - bottom - boxH, w: width - 80, h: boxH } };
}
async function burnCtaBannerOnStill(still, opts) {
  return (await renderCtaBannerOnStill(still, opts)).bytes;
}
async function renderCtaBannerOnStill(still, opts) {
  var _a, _b;
  const width = (_a = opts.width) != null ? _a : 1080;
  const height = (_b = opts.height) != null ? _b : 1920;
  const text = (opts.ctaText || "").replace(/\s+/g, " ").trim();
  if (!text) return { bytes: still, banner: null };
  const font = await requireInter();
  const accent = /^#[0-9a-fA-F]{6}$/.test(opts.accentColor || "") ? opts.accentColor : "#ffffff";
  const ink = endCardTextColor(accent);
  void opts.offerUrl;
  const mime = still[0] === 255 && still[1] === 216 ? "image/jpeg" : "image/png";
  const dataUrl = `data:${mime};base64,${still.toString("base64")}`;
  const banner = ctaBannerLayout(text, width, height);
  const lines = banner.lines;
  const titleSize = banner.fontPx;
  const bottom = height > width ? 160 : 96;
  const titleNodes = lines.map(
    (line, idx) => h(
      "div",
      {
        style: {
          color: ink,
          fontSize: titleSize,
          fontWeight: 700,
          fontFamily: "Inter",
          textAlign: "center",
          lineHeight: 1.25,
          display: "flex",
          marginTop: idx === 0 ? 0 : 6
        }
      },
      line
    )
  );
  const svg = await satori(
    h(
      "div",
      {
        style: {
          width,
          height,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          position: "relative"
        }
      },
      h("img", {
        src: dataUrl,
        width,
        height,
        style: {
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height,
          objectFit: "cover"
        }
      }),
      h(
        "div",
        {
          style: {
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            width: width - 80,
            margin: `0 40px ${bottom}px`,
            padding: "28px 36px",
            background: accent,
            borderRadius: 20
          }
        },
        ...titleNodes
      )
    ),
    {
      width,
      height,
      fonts: [{ name: "Inter", data: font, weight: 700, style: "normal" }]
    }
  );
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: width }
  });
  const rendered = resvg.render();
  const inkPx = bannerInkPx(rendered.pixels, rendered.width, rendered.height, banner.box);
  return { bytes: Buffer.from(rendered.asPng()), banner: __spreadProps(__spreadValues({}, banner), { inkPx }) };
}
function bannerInkPx(rgba, width, height, box) {
  const x0 = Math.max(0, Math.round(box.x + 24));
  const x1 = Math.min(width - 1, Math.round(box.x + box.w - 24));
  const y0 = Math.max(0, Math.round(box.y + 8));
  const y1 = Math.min(height, Math.round(box.y + box.h - 8));
  const gray = (x, y) => {
    const o = (y * width + x) * 4;
    return 0.299 * rgba[o] + 0.587 * rgba[o + 1] + 0.114 * rgba[o + 2];
  };
  const runs = [];
  let start = -1;
  for (let y = y0; y <= y1; y++) {
    let edges = 0;
    if (y < y1) {
      for (let x = x0; x < x1; x++) if (Math.abs(gray(x + 1, y) - gray(x, y)) >= 40) edges++;
    }
    const on = y < y1 && edges >= 6;
    if (on && start < 0) start = y;
    if (!on && start >= 0) {
      if (y - start >= 5) runs.push(y - start);
      start = -1;
    }
  }
  if (!runs.length) return 0;
  runs.sort((p, q) => p - q);
  return runs[Math.floor((runs.length - 1) / 2)];
}
function wrapCaptionLines(text, maxLineChars, maxLines = 3) {
  const words = (text || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  if (!words.length) return [];
  const lines = [];
  let i = 0;
  while (i < words.length && lines.length < maxLines) {
    const lastLine = lines.length === maxLines - 1;
    let line = words[i++];
    while (i < words.length) {
      const trial = `${line} ${words[i]}`;
      if (!lastLine && trial.length > maxLineChars) break;
      line = trial;
      i++;
    }
    if (lastLine && i < words.length) {
      line = [line, ...words.slice(i)].join(" ");
      i = words.length;
    }
    lines.push(line);
  }
  return lines;
}
async function renderCaptionOverlayPng(captions, width = 1080, height = 1920) {
  const text = (captions || "").replace(/\s+/g, " ").trim().slice(0, 220);
  if (!text) return null;
  const font = await requireInter();
  const maxLineChars = width >= 1600 ? 42 : 34;
  const lines = wrapCaptionLines(text, maxLineChars, 3);
  const fontSize = width >= 1600 ? lines.length > 2 ? 44 : 52 : lines.length > 2 ? 36 : 44;
  const bottom = captionSafeBottomPx(width, height);
  const lineNodes = lines.map(
    (line) => h(
      "div",
      {
        style: {
          color: "#ffffff",
          fontSize,
          fontWeight: 700,
          fontFamily: "Inter",
          textAlign: "center",
          lineHeight: 1.25,
          display: "flex"
        }
      },
      line
    )
  );
  const svg = await satori(
    h(
      "div",
      {
        style: {
          width,
          height,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "rgba(0,0,0,0)"
        }
      },
      h(
        "div",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            margin: `0 48px ${bottom}px`,
            padding: "24px 32px",
            background: "rgba(0,0,0,0.55)",
            borderRadius: 16
          }
        },
        ...lineNodes
      )
    ),
    {
      width,
      height,
      fonts: [{ name: "Inter", data: font, weight: 700, style: "normal" }]
    }
  );
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: width }
  });
  return Buffer.from(resvg.render().asPng());
}
async function burnCaptionOnStill(still, captions, width = 1080, height = 1920) {
  const overlay = await renderCaptionOverlayPng(captions, width, height);
  if (!overlay) return still;
  const mime = still[0] === 255 && still[1] === 216 ? "image/jpeg" : "image/png";
  const dataUrl = `data:${mime};base64,${still.toString("base64")}`;
  const overlayUrl = `data:image/png;base64,${overlay.toString("base64")}`;
  const font = await requireInter();
  const svg = await satori(
    h(
      "div",
      {
        style: {
          width,
          height,
          display: "flex",
          position: "relative"
        }
      },
      h("img", {
        src: dataUrl,
        width,
        height,
        style: {
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height,
          objectFit: "cover"
        }
      }),
      h("img", {
        src: overlayUrl,
        width,
        height,
        style: {
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height
        }
      })
    ),
    {
      width,
      height,
      fonts: [{ name: "Inter", data: font, weight: 700, style: "normal" }]
    }
  );
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: width }
  });
  return Buffer.from(resvg.render().asPng());
}
async function renderTextCardPng(opts) {
  const font = await requireInter();
  const { width, height, lines, fontSize, lineHeight, safe, background, color } = opts;
  const svg = await satori(
    h(
      "div",
      { style: { width, height, display: "flex", background, position: "relative" } },
      h(
        "div",
        {
          style: {
            position: "absolute",
            left: safe.x,
            top: safe.y,
            width: safe.width,
            height: safe.height,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center"
          }
        },
        ...lines.map(
          (line) => h(
            "div",
            {
              style: {
                color,
                fontSize,
                fontWeight: 700,
                fontFamily: "Inter",
                lineHeight,
                textAlign: "center",
                display: "flex"
              }
            },
            line
          )
        )
      )
    ),
    { width, height, fonts: [{ name: "Inter", data: font, weight: 700, style: "normal" }] }
  );
  return Buffer.from(new Resvg(svg, { fitTo: { mode: "width", value: width } }).render().asPng());
}

export {
  VERTICAL_UI_VIEWPORT,
  splitCopyLines,
  verbatimClause,
  spokenClauseForBeat,
  captionFromLine,
  planVideoBeats,
  voiceoverFromBeats,
  assignBeatTimestamps,
  logVideoBeatManifest,
  focusTransformForBox,
  captionSafeBottomPx,
  INTER_FONT_FILE,
  interFontSource,
  loadInter,
  requireInter,
  shortOfferLabel,
  endCardTextColor,
  ctaBannerLayout,
  burnCtaBannerOnStill,
  renderCtaBannerOnStill,
  bannerInkPx,
  renderCaptionOverlayPng,
  burnCaptionOnStill,
  renderTextCardPng
};
