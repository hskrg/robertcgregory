"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/video/cta.ts
function wrapCtaOverlayLines(text, maxLineChars = 32, maxLines = 2) {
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
function videoCtaOverlayText(draft, brandName) {
  const raw = (draft.cta || "").replace(/\s+/g, " ").trim();
  const clipped = raw.replace(/\bhttps?:\/\/\S+/gi, "").replace(/\s+/g, " ").trim().replace(/[.!]+$/, "");
  if (clipped && /^(book|get|claim|start|save|tap|upgrade|schedule|join)\b/i.test(clipped)) {
    const words = clipped.split(" ");
    return (words.length > 14 ? words.slice(0, 14).join(" ") : clipped).trim();
  }
  void brandName;
  return "Book your demo today";
}
function endCardPhrase(words) {
  const out = words.map((w) => w.replace(/[,:;.!?]+$/, "")).filter(Boolean);
  while (out.length && DANGLING.has(out[out.length - 1].toLowerCase())) out.pop();
  return out.length >= 2 ? out.join(" ") : "Start your free trial";
}
function videoCtaPillText(draft, brandName, offerUrl) {
  const full = videoCtaOverlayText(draft, brandName);
  const words = full.split(/\s+/).filter(Boolean);
  let short = words.length <= 4 ? full : endCardPhrase(words.slice(0, 4));
  const link = String(offerUrl || "").trim();
  const hostMatch = link.match(/https?:\/\/([^/]+)/i);
  const pathMatch = link.match(/https?:\/\/[^/]+(\/pricing|\/trial|\/demo)/i);
  if (pathMatch && hostMatch) {
    const host = hostMatch[1].replace(/^www\./, "");
    const path2 = pathMatch[1];
    if (!short.toLowerCase().includes(host.toLowerCase())) {
      short = `${short} \u2192 ${host}${path2}`;
    }
  }
  void brandName;
  return short;
}
function ensureVoiceoverEndsWithCta(voiceover, ctaOverlay) {
  const vo = (voiceover || "").replace(/\s+/g, " ").trim();
  const cta = (ctaOverlay || "").replace(/\s+/g, " ").trim().replace(/[.!]+$/, "");
  if (!cta) return vo;
  if (!vo) return `${cta}!`;
  const ctaNorm = cta.toLowerCase();
  const tail = vo.slice(-Math.max(cta.length + 24, 72)).toLowerCase();
  if (tail.includes(ctaNorm) || /\bbook (your |a )?(free )?demo\b/i.test(vo.slice(-80))) {
    return /[.!?]$/.test(vo) ? vo : `${vo}!`;
  }
  const base = /[.!?]$/.test(vo) ? vo.replace(/[.!]+$/, "") : vo;
  return `${base}. ${cta}!`;
}
var DANGLING;
var init_cta = __esm({
  "src/video/cta.ts"() {
    "use strict";
    DANGLING = /* @__PURE__ */ new Set(["to", "and", "or", "the", "a", "an", "for", "with", "of", "your", "our", "in", "on", "at", "by", "from", "that"]);
  }
});

// src/video/video-beats.ts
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
var VERTICAL_UI_VIEWPORT, CTA_RE, MAX_BEATS, MIN_SPOKEN_WORDS, MAX_LINE_WORDS, MAX_VOICEOVER_WORDS, MAX_CAPTION_WORDS, MAX_SPOKEN_WORDS;
var init_video_beats = __esm({
  "src/video/video-beats.ts"() {
    "use strict";
    VERTICAL_UI_VIEWPORT = { width: 430, height: 932, deviceScaleFactor: 2 };
    CTA_RE = /^(tap|book|get|claim|start|save|comment|watch|open|try)\b/i;
    MAX_BEATS = 5;
    MIN_SPOKEN_WORDS = 70;
    MAX_LINE_WORDS = 11;
    MAX_VOICEOVER_WORDS = 24;
    MAX_CAPTION_WORDS = 14;
    MAX_SPOKEN_WORDS = 110;
  }
});

// src/video/caption-still.ts
var caption_still_exports = {};
__export(caption_still_exports, {
  burnCaptionOnStill: () => burnCaptionOnStill,
  burnCtaBannerOnStill: () => burnCtaBannerOnStill,
  endCardTextColor: () => endCardTextColor,
  loadInter: () => loadInter,
  renderCaptionOverlayPng: () => renderCaptionOverlayPng,
  renderTextCardPng: () => renderTextCardPng,
  shortOfferLabel: () => shortOfferLabel
});
function satori(...args) {
  const mod = import_satori.default;
  const fn = typeof mod === "function" ? mod : typeof (mod == null ? void 0 : mod.default) === "function" ? mod.default : null;
  if (!fn) throw new Error("satori module did not export a function");
  return fn(...args);
}
function h(type, props, ...children) {
  const flat = children.flat(Infinity).filter((c) => c !== null && c !== void 0 && c !== false);
  return { type, props: __spreadProps(__spreadValues({}, props || {}), { children: flat.length === 1 ? flat[0] : flat }) };
}
async function loadInter() {
  var _a;
  try {
    const cssRes = await fetch(
      "https://fonts.googleapis.com/css2?family=Inter:wght@700",
      { signal: AbortSignal.timeout(8e3), headers: { "User-Agent": "Mozilla/5.0" } }
    );
    const css = cssRes.ok ? await cssRes.text() : "";
    const url = (_a = css.match(/src:\s*url\(([^)]+)\)\s*format\('(?:truetype|opentype)'\)/)) == null ? void 0 : _a[1];
    if (!url) return null;
    const res = await fetch(url, { signal: AbortSignal.timeout(8e3) });
    return res.ok ? await res.arrayBuffer() : null;
  } catch (e) {
    return null;
  }
}
function shortOfferLabel(url) {
  const raw = (url || "").trim();
  if (!raw) return "";
  try {
    const u = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    const host = u.hostname.replace(/^www\./, "");
    const path2 = u.pathname === "/" ? "" : u.pathname.replace(/\/$/, "");
    return `${host}${path2}`.slice(0, 48);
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
async function burnCtaBannerOnStill(still, opts) {
  var _a, _b;
  const width = (_a = opts.width) != null ? _a : 1080;
  const height = (_b = opts.height) != null ? _b : 1920;
  const text = (opts.ctaText || "").replace(/\s+/g, " ").trim();
  if (!text) return still;
  const font = await loadInter();
  if (!font) return still;
  const accent = /^#[0-9a-fA-F]{6}$/.test(opts.accentColor || "") ? opts.accentColor : "#ffffff";
  const ink = endCardTextColor(accent);
  void opts.offerUrl;
  const mime = still[0] === 255 && still[1] === 216 ? "image/jpeg" : "image/png";
  const dataUrl = `data:${mime};base64,${still.toString("base64")}`;
  const maxLineChars = width >= 1600 ? 40 : 34;
  const lines = wrapCtaOverlayLines(text, maxLineChars, 2);
  const long = text.length > 48 || lines.length > 1;
  const titleSize = width >= 1600 ? long ? 40 : 52 : long ? 34 : 44;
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
  const resvg = new import_resvg_js.Resvg(svg, {
    fitTo: { mode: "width", value: width }
  });
  return Buffer.from(resvg.render().asPng());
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
  const font = await loadInter();
  if (!font) return null;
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
  const resvg = new import_resvg_js.Resvg(svg, {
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
  const font = await loadInter();
  if (!font) return still;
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
  const resvg = new import_resvg_js.Resvg(svg, {
    fitTo: { mode: "width", value: width }
  });
  return Buffer.from(resvg.render().asPng());
}
async function renderTextCardPng(opts) {
  const font = await loadInter();
  if (!font) return null;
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
  return Buffer.from(new import_resvg_js.Resvg(svg, { fitTo: { mode: "width", value: width } }).render().asPng());
}
var import_resvg_js, import_satori;
var init_caption_still = __esm({
  "src/video/caption-still.ts"() {
    "use strict";
    import_resvg_js = require("@resvg/resvg-js");
    import_satori = __toESM(require("satori"), 1);
    init_cta();
    init_video_beats();
  }
});

// src/ai/spend-cap.ts
var spend_cap_exports = {};
__export(spend_cap_exports, {
  ELEVENLABS_USD_PER_CHAR: () => ELEVENLABS_USD_PER_CHAR,
  assertProviderSpend: () => assertProviderSpend,
  elevenLabsEstimateUsd: () => elevenLabsEstimateUsd,
  openAiImageEstimateUsd: () => openAiImageEstimateUsd,
  openAiTextEstimateUsd: () => openAiTextEstimateUsd
});
function capFor(provider) {
  const env = provider === "elevenlabs" ? process.env.SOCIAL_ELEVENLABS_MONTHLY_USD_CAP : process.env.SOCIAL_OPENAI_MONTHLY_USD_CAP;
  const raw = Number(env);
  if (!Number.isFinite(raw) || raw < 0) return DEFAULT_USD;
  return raw;
}
function monthKey() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 7);
}
function withDatabase() {
  if (process.env.SOCIAL_SPEND_LEDGER === "memory") return false;
  return process.env.NODE_ENV === "production";
}
async function databasePool() {
  var _a;
  if (!((_a = process.env.DATABASE_URL) == null ? void 0 : _a.trim())) return null;
  if (!poolPromise) {
    poolPromise = Promise.resolve().then(() => {
      var _a2;
      const req = (0, import_node_module3.createRequire)(import_node_path6.default.join(process.cwd(), "package.json"));
      const mod = req("pg");
      return new mod.Pool({
        connectionString: process.env.DATABASE_URL,
        max: 2,
        ssl: ((_a2 = process.env.DATABASE_URL) == null ? void 0 : _a2.includes("localhost")) ? void 0 : { rejectUnauthorized: false }
      });
    }).catch(() => null);
  }
  return poolPromise;
}
async function ensureTable(pool) {
  if (!tableReady) {
    tableReady = pool.query(
      `create table if not exists hskrg_provider_spend (
           month text not null,
           provider text not null,
           usd double precision not null default 0,
           primary key (month, provider)
         )`
    ).then(() => void 0);
  }
  await tableReady;
}
async function reserveDatabase(provider, usd, cap) {
  const pool = await databasePool();
  if (!pool) throw new Error("Monthly spend tracking is not configured.");
  await ensureTable(pool);
  await pool.query(
    `insert into hskrg_provider_spend (month, provider, usd) values ($1, $2, 0)
     on conflict (month, provider) do nothing`,
    [monthKey(), provider]
  );
  const updated = await pool.query(
    `update hskrg_provider_spend
        set usd = usd + $3
      where month = $1 and provider = $2 and usd + $3 <= $4`,
    [monthKey(), provider, usd, cap]
  );
  return (updated.rowCount || 0) > 0;
}
function reserveMemory(provider, usd, cap) {
  const key = `${monthKey()}:${provider}`;
  const used = memory.get(key) || 0;
  if (used + usd > cap) return false;
  memory.set(key, used + usd);
  return true;
}
async function assertProviderSpend(provider, usd) {
  const amount = Number.isFinite(usd) && usd > 0 ? usd : 0;
  if (amount <= 0) return;
  const cap = capFor(provider);
  const allowed = withDatabase() ? await reserveDatabase(provider, amount, cap) : reserveMemory(provider, amount, cap);
  if (!allowed) throw new Error("This workspace is over its monthly generation cap.");
}
function openAiImageEstimateUsd() {
  return IMAGE_USD;
}
function openAiTextEstimateUsd() {
  return TEXT_USD;
}
function elevenLabsEstimateUsd(chars) {
  const n = Number.isFinite(chars) && chars > 0 ? chars : 0;
  return Math.max(0.01, Math.round(n * ELEVENLABS_USD_PER_CHAR * 1e4) / 1e4);
}
var import_node_module3, import_node_path6, DEFAULT_USD, IMAGE_USD, TEXT_USD, ELEVENLABS_USD_PER_CHAR, memory, poolPromise, tableReady;
var init_spend_cap = __esm({
  "src/ai/spend-cap.ts"() {
    "use strict";
    import_node_module3 = require("module");
    import_node_path6 = __toESM(require("path"), 1);
    DEFAULT_USD = 50;
    IMAGE_USD = 0.04;
    TEXT_USD = 0.01;
    ELEVENLABS_USD_PER_CHAR = 3e-4;
    memory = /* @__PURE__ */ new Map();
    poolPromise = null;
    tableReady = null;
  }
});

// src/video/index.ts
var video_exports = {};
__export(video_exports, {
  APPROVED_VIDEO_PREFIX: () => APPROVED_VIDEO_PREFIX,
  AURAFLUX_VIDEO_SCENE_REGISTRY: () => AURAFLUX_VIDEO_SCENE_REGISTRY,
  COMPOSITOR_FFMPEG_THREADS: () => COMPOSITOR_FFMPEG_THREADS,
  COMPOSITOR_XFADE_DURATION: () => COMPOSITOR_XFADE_DURATION,
  COVER_SIZES: () => COVER_SIZES,
  DEFAULT_SOCIAL_VOICE: () => DEFAULT_SOCIAL_VOICE,
  DEFAULT_SOCIAL_VOICE_PITCH: () => DEFAULT_SOCIAL_VOICE_PITCH,
  DEFAULT_SOCIAL_VOICE_RATE: () => DEFAULT_SOCIAL_VOICE_RATE,
  EDGE_CLIP_MAX_ROWS: () => EDGE_CLIP_MAX_ROWS,
  EDGE_STEP: () => EDGE_STEP,
  HSKRG_PLATFORM_TTS_VOICE_ID: () => HSKRG_PLATFORM_TTS_VOICE_ID,
  KEN_BURNS_SUPERSAMPLE: () => KEN_BURNS_SUPERSAMPLE,
  LEGIBILITY_FRAME: () => LEGIBILITY_FRAME,
  MAX_PANEL_UPSCALE: () => MAX_PANEL_UPSCALE,
  MIN_TEXT_PX_AT_1080: () => MIN_TEXT_PX_AT_1080,
  NATURAL_WORDS_PER_SECOND: () => NATURAL_WORDS_PER_SECOND,
  OVERNIGHT_VIDEO_MAX_FAILURES: () => OVERNIGHT_VIDEO_MAX_FAILURES,
  PANEL_TARGET_TEXT_PX_AT_1080: () => PANEL_TARGET_TEXT_PX_AT_1080,
  ROB_ARCHIVE_VOICE_FILENAME: () => ROB_ARCHIVE_VOICE_FILENAME,
  ROB_ARCHIVE_VOICE_ID: () => ROB_ARCHIVE_VOICE_ID,
  ROB_HSKRG_VOICE_ID: () => ROB_HSKRG_VOICE_ID,
  ROB_LOCAL_VOICE_ID: () => ROB_LOCAL_VOICE_ID,
  SHORT_MAX_SECONDS: () => SHORT_MAX_SECONDS,
  SHORT_MAX_WORDS_PER_SECOND: () => SHORT_MAX_WORDS_PER_SECOND,
  SHORT_MIN_SCENE_SECONDS: () => SHORT_MIN_SCENE_SECONDS,
  SHORT_MIN_SECONDS: () => SHORT_MIN_SECONDS,
  SHORT_SCRIPT_HOW_TO_PASS: () => SHORT_SCRIPT_HOW_TO_PASS,
  SHORT_SCRIPT_RETRY_STEPS: () => SHORT_SCRIPT_RETRY_STEPS,
  SHORT_SCRIPT_WORDS: () => SHORT_SCRIPT_WORDS,
  SHORT_TARGET_SECONDS: () => SHORT_TARGET_SECONDS,
  SHORT_VOICE_CHARS: () => SHORT_VOICE_CHARS,
  SOCIAL_BODY_SECONDS: () => SOCIAL_BODY_SECONDS,
  SOCIAL_CTA_END_SECONDS: () => SOCIAL_CTA_END_SECONDS,
  SOCIAL_HOOK_SECONDS: () => SOCIAL_HOOK_SECONDS,
  SOCIAL_VIDEO_END_BUFFER_SECONDS: () => SOCIAL_VIDEO_END_BUFFER_SECONDS,
  SOCIAL_VIDEO_GENERATING_STALE_MS: () => SOCIAL_VIDEO_GENERATING_STALE_MS,
  SOCIAL_VIDEO_HEIGHT: () => SOCIAL_VIDEO_HEIGHT,
  SOCIAL_VIDEO_LAYOUTS: () => SOCIAL_VIDEO_LAYOUTS,
  SOCIAL_VIDEO_SUPERSAMPLE_MAX: () => SOCIAL_VIDEO_SUPERSAMPLE_MAX,
  SOCIAL_VIDEO_WIDTH: () => SOCIAL_VIDEO_WIDTH,
  TEXT_RUN_TO_FONT: () => TEXT_RUN_TO_FONT,
  TITLE_CARD_CANONICAL: () => TITLE_CARD_CANONICAL,
  UI_BODY_TEXT_CSS_PX: () => UI_BODY_TEXT_CSS_PX,
  UI_FOCAL_Y: () => UI_FOCAL_Y,
  UI_GUTTER_FRACTION: () => UI_GUTTER_FRACTION,
  UI_PAN_START: () => UI_PAN_START,
  UI_PAN_TRAVEL: () => UI_PAN_TRAVEL,
  UI_STILL_CAPTURE_VIEWPORT: () => UI_STILL_CAPTURE_VIEWPORT,
  UI_STILL_ZOOM_END: () => UI_STILL_ZOOM_END,
  UNAPPROVED_VIDEO_PREFIX: () => UNAPPROVED_VIDEO_PREFIX,
  UNAPPROVED_VIDEO_RETENTION_MS: () => UNAPPROVED_VIDEO_RETENTION_MS,
  VERTICAL_UI_VIEWPORT: () => VERTICAL_UI_VIEWPORT,
  VIDEO_SHAKE_MAX_PX: () => VIDEO_SHAKE_MAX_PX,
  VOICEOVER_FADE_IN_SECONDS: () => VOICEOVER_FADE_IN_SECONDS,
  VOICEOVER_LOUDNORM_I: () => VOICEOVER_LOUDNORM_I,
  VOICEOVER_MAX_SILENCE_SECONDS: () => VOICEOVER_MAX_SILENCE_SECONDS,
  VOICEOVER_PAUSE_COMMA_MS: () => VOICEOVER_PAUSE_COMMA_MS,
  VOICEOVER_PAUSE_SENTENCE_MS: () => VOICEOVER_PAUSE_SENTENCE_MS,
  VOICEOVER_PLAYBACK_RATE: () => VOICEOVER_PLAYBACK_RATE,
  VOICEOVER_PRESENCE_GAIN_DB: () => VOICEOVER_PRESENCE_GAIN_DB,
  VOICEOVER_PRESENCE_HZ: () => VOICEOVER_PRESENCE_HZ,
  VOICEOVER_START_PAD_MS: () => VOICEOVER_START_PAD_MS,
  applyVerticalLegibility: () => applyVerticalLegibility,
  approvedVideoKey: () => approvedVideoKey,
  assembleBeatSheetVideo: () => assembleBeatSheetVideo,
  assembleVerticalVideo: () => assembleVerticalVideo,
  assertRenderedDurationBand: () => assertRenderedDurationBand,
  assertShortsPreRender: () => assertShortsPreRender,
  assignBeatTimestamps: () => assignBeatTimestamps,
  atempoChain: () => atempoChain,
  beatSheetTotalSeconds: () => beatSheetTotalSeconds,
  buildEdgeIndex: () => buildEdgeIndex,
  buildEdgeVoiceoverSsml: () => buildEdgeVoiceoverSsml,
  buildSceneFilterGraph: () => buildSceneFilterGraph,
  buildScenePrepFilter: () => buildScenePrepFilter,
  buildVerticalFilterGraph: () => buildVerticalFilterGraph,
  buildVoiceoverPolishFilter: () => buildVoiceoverPolishFilter,
  burnCaptionOnStill: () => burnCaptionOnStill,
  burnCtaBannerOnStill: () => burnCtaBannerOnStill,
  captionCuesForSceneWindow: () => captionCuesForSceneWindow,
  captionCuesFromVoiceover: () => captionCuesFromVoiceover,
  captionFromLine: () => captionFromLine,
  captionSafeBottomPx: () => captionSafeBottomPx,
  captionsFromSpokenVoiceover: () => captionsFromSpokenVoiceover,
  checkVerticalUiSource: () => checkVerticalUiSource,
  chunkCaptionLine: () => chunkCaptionLine,
  clearOvernightGenerateFailures: () => clearOvernightGenerateFailures,
  coalesceIdenticalImageScenes: () => coalesceIdenticalImageScenes,
  conformVideo: () => conformVideo,
  countScriptWords: () => countScriptWords,
  coverFrameArgs: () => coverFrameArgs,
  coverTargetFor: () => coverTargetFor,
  cuesFromSceneCaptions: () => cuesFromSceneCaptions,
  detectFfmpegFilters: () => detectFfmpegFilters,
  edgeRowsAtCut: () => edgeRowsAtCut,
  ensureFfmpegPath: () => ensureFfmpegPath,
  ensureVoiceoverEndsWithCta: () => ensureVoiceoverEndsWithCta,
  escapeDrawtext: () => escapeDrawtext,
  escapeXmlText: () => escapeXmlText,
  estimateSpokenSeconds: () => estimateSpokenSeconds,
  extractCoverFrame: () => extractCoverFrame,
  ffmpegAvailable: () => ffmpegAvailable,
  focusTransformForBox: () => focusTransformForBox,
  frameShift: () => frameShift,
  headlineFromPost: () => headlineFromPost,
  headlineIsGroundedInPost: () => headlineIsGroundedInPost,
  houseVoiceProblem: () => houseVoiceProblem,
  hskrgPlatformConnectSecret: () => hskrgPlatformConnectSecret,
  hskrgPlatformOrigin: () => hskrgPlatformOrigin,
  hskrgPlatformTtsConfigured: () => hskrgPlatformTtsConfigured,
  imageSizeFromBytes: () => imageSizeFromBytes,
  inferUiPixelRatio: () => inferUiPixelRatio,
  injectSsmlBreaksEscaped: () => injectSsmlBreaksEscaped,
  injectVoiceoverEmphasis: () => injectVoiceoverEmphasis,
  isResumableVideoTimeout: () => isResumableVideoTimeout,
  isShortVideo: () => isShortVideo,
  isSocialVideoGeneratingBusy: () => isSocialVideoGeneratingBusy,
  layoutTitleCard: () => layoutTitleCard,
  logVideoBeatManifest: () => logVideoBeatManifest,
  markSocialVideoGenerating: () => markSocialVideoGenerating,
  measureSmallText: () => measureSmallText,
  measureVideoShake: () => measureVideoShake,
  measureVideoShakeBytes: () => measureVideoShakeBytes,
  motionSupersample: () => motionSupersample,
  moveVideoToApprovedPrefix: () => moveVideoToApprovedPrefix,
  naturalVoiceRate: () => naturalVoiceRate,
  normalizeSceneDurationsToVoiceover: () => normalizeSceneDurationsToVoiceover,
  overnightGenerateExhausted: () => overnightGenerateExhausted,
  overnightGenerateFailureCount: () => overnightGenerateFailureCount,
  paceOverLimitText: () => paceOverLimitText,
  padScenesToDuration: () => padScenesToDuration,
  parseFfmpegVideoSize: () => parseFfmpegVideoSize,
  parseVideoSize: () => parseVideoSize,
  pavilionStaffUiSource: () => pavilionStaffUiSource,
  placementScale: () => placementScale,
  planVerticalSource: () => planVerticalSource,
  planVideoBeats: () => planVideoBeats,
  polishVoiceoverAudio: () => polishVoiceoverAudio,
  postNeedsVideoGenerate: () => postNeedsVideoGenerate,
  posterFrameHash: () => posterFrameHash,
  postersAreUnique: () => postersAreUnique,
  postsNeedingOvernightVideoGenerate: () => postsNeedingOvernightVideoGenerate,
  postsNeedingVideoGenerate: () => postsNeedingVideoGenerate,
  probeMediaDurationSeconds: () => probeMediaDurationSeconds,
  probeSceneSize: () => probeSceneSize,
  readGrayFrame: () => readGrayFrame,
  readVoiceRecording: () => readVoiceRecording,
  recordOvernightGenerateFailure: () => recordOvernightGenerateFailure,
  renderCaptionOverlayPng: () => renderCaptionOverlayPng,
  renderSocialVideo: () => renderSocialVideo,
  renderSocialVideoOnce: () => renderSocialVideoOnce,
  renderTitleCardPng: () => renderTitleCardPng,
  resetFfmpegFilterCache: () => resetFfmpegFilterCache,
  resolveArchiveVoiceoverCandidates: () => resolveArchiveVoiceoverCandidates,
  resolveArchiveVoiceoverPath: () => resolveArchiveVoiceoverPath,
  resolveCtaEndSeconds: () => resolveCtaEndSeconds,
  resolveFfmpegPath: () => resolveFfmpegPath,
  resolveSocialVideoLayout: () => resolveSocialVideoLayout,
  resolveSocialVideoTimeline: () => resolveSocialVideoTimeline,
  reusableVoiceScript: () => reusableVoiceScript,
  rewriteVideoUrl: () => rewriteVideoUrl,
  scaleCropFilter: () => scaleCropFilter,
  shakeFromGrayFrames: () => shakeFromGrayFrames,
  shakeFromShifts: () => shakeFromShifts,
  shortOfferLabel: () => shortOfferLabel,
  shortPaceVerdict: () => shortPaceVerdict,
  shortScriptFits: () => shortScriptFits,
  shortScriptGate: () => shortScriptGate,
  shouldOvernightFillVideoSlots: () => shouldOvernightFillVideoSlots,
  snapPanelToTextGaps: () => snapPanelToTextGaps,
  socialVideoDurationIssue: () => socialVideoDurationIssue,
  socialVideoRenderHash: () => socialVideoRenderHash,
  splitCopyLines: () => splitCopyLines,
  splitVoiceoverPhrases: () => splitVoiceoverPhrases,
  spokenClauseForBeat: () => spokenClauseForBeat,
  stampRender: () => stampRender,
  storedPlatformVoiceId: () => storedPlatformVoiceId,
  synthesizeEdgeSsml: () => synthesizeEdgeSsml,
  synthesizeViaHskrgPlatform: () => synthesizeViaHskrgPlatform,
  synthesizeVoiceover: () => synthesizeVoiceover,
  textClippedAtEdges: () => textClippedAtEdges,
  textLineRuns: () => textLineRuns,
  textPxAt1080: () => textPxAt1080,
  titleCardOverflows: () => titleCardOverflows,
  titleCardSafeZone: () => titleCardSafeZone,
  titleCardSvg: () => titleCardSvg,
  toTitleCaseHeadline: () => toTitleCaseHeadline,
  uiStillPanOffsets: () => uiStillPanOffsets,
  unapprovedVideoKeysToDelete: () => unapprovedVideoKeysToDelete,
  uniquePosterFrame: () => uniquePosterFrame,
  uniqueVoiceoverOutPath: () => uniqueVoiceoverOutPath,
  validateShortsPreRender: () => validateShortsPreRender,
  verbatimClause: () => verbatimClause,
  videoCtaOverlayText: () => videoCtaOverlayText,
  videoCtaPillText: () => videoCtaPillText,
  videoObjectKey: () => videoObjectKey,
  videoShakeMessage: () => videoShakeMessage,
  voiceScriptHash: () => voiceScriptHash,
  voiceoverFromBeats: () => voiceoverFromBeats,
  voiceoverScriptOf: () => voiceoverScriptOf,
  wordGapPx: () => wordGapPx,
  wrapCtaOverlayLines: () => wrapCtaOverlayLines
});
module.exports = __toCommonJS(video_exports);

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

// src/video/shorts-pace.ts
var SHORT_SCRIPT_WORDS = { min: 70, max: 110 };
var SHORT_TARGET_SECONDS = { min: 30, max: 45 };
var SHORT_MIN_SECONDS = 25;
var SHORT_MAX_WORDS_PER_SECOND = 2.8;
var NATURAL_WORDS_PER_SECOND = 2.5;
var SHORT_MIN_SCENE_SECONDS = 1.5;
var SHORT_MAX_SECONDS = 60;
var SHORT_VOICE_CHARS = { min: 450, max: 650 };
function countScriptWords(text) {
  const t = String(text || "").trim();
  return t ? t.split(/\s+/).filter(Boolean).length : 0;
}
function estimateSpokenSeconds(wordsOrText, wordsPerSecond = NATURAL_WORDS_PER_SECOND) {
  const words = typeof wordsOrText === "number" ? wordsOrText : countScriptWords(wordsOrText);
  if (!Number.isFinite(words) || words <= 0 || wordsPerSecond <= 0) return 0;
  return Math.round(words / wordsPerSecond * 10) / 10;
}
var SHORT_SCRIPT_HOW_TO_PASS = `A Short's voiceover is ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} spoken words (about ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} seconds at the voice's natural speed), with scenes planned to fill that time. Rewrite or lengthen the script, then make the video again.`;
function shortScriptGate(script) {
  const text = String(script || "").trim();
  const words = countScriptWords(text);
  const estimatedSeconds = estimateSpokenSeconds(words);
  const problems = [];
  let needs = null;
  if (!words) {
    problems.push("The Short has no voiceover script.");
    needs = "lengthen";
  } else if (words < SHORT_SCRIPT_WORDS.min) {
    problems.push(
      `The script is ${words} words (about ${estimatedSeconds}s at a natural pace). A Short needs ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words so it runs ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max}s without rushing.`
    );
    needs = "lengthen";
  } else if (words > SHORT_SCRIPT_WORDS.max) {
    problems.push(
      `The script is ${words} words (about ${estimatedSeconds}s). A Short carries at most ${SHORT_SCRIPT_WORDS.max} words; more would have to be rushed or run past ${SHORT_TARGET_SECONDS.max}s.`
    );
    needs = "shorten";
  }
  if (!problems.length && estimatedSeconds < SHORT_MIN_SECONDS) {
    problems.push(`The script runs about ${estimatedSeconds}s; a Short runs ${SHORT_MIN_SECONDS}s or more.`);
    needs = "lengthen";
  }
  return { ok: problems.length === 0, words, chars: text.length, estimatedSeconds, needs, problems, howToPass: SHORT_SCRIPT_HOW_TO_PASS };
}
function isShortVideo(input) {
  if (input.aspectRatio === "9:16") return true;
  if (input.aspectRatio === "16:9") return false;
  if (input.videoForm === "short") return true;
  if (input.videoForm === "long") return false;
  const f = String(input.format || "").toLowerCase();
  if (f === "short" || f === "reel" || f === "story") return true;
  if (f === "long") return false;
  if (f === "video") return String(input.channel || "").toLowerCase() !== "youtube";
  return false;
}
var round = (n, d = 2) => Math.round(n * 10 ** d) / 10 ** d;
function paceOverLimitText(wps, limit = SHORT_MAX_WORDS_PER_SECOND) {
  for (let d = 2; d <= 4; d++) {
    const text = wps.toFixed(d);
    if (Number(text) > limit) return { text, value: Number(text) };
  }
  return { text: `just over ${limit}`, value: Math.ceil(wps * 1e4) / 1e4 };
}
function shortPaceVerdict(input) {
  const dur = typeof input.durationSec === "number" && Number.isFinite(input.durationSec) && input.durationSec > 0 ? input.durationSec : null;
  const vo = typeof input.voiceoverSec === "number" && Number.isFinite(input.voiceoverSec) && input.voiceoverSec > 0 ? input.voiceoverSec : null;
  const words = typeof input.words === "number" && Number.isFinite(input.words) && input.words > 0 ? input.words : null;
  const scene = typeof input.minSceneSec === "number" && Number.isFinite(input.minSceneSec) && input.minSceneSec > 0 ? input.minSceneSec : null;
  const out = { duration: null, pace: null, scene: null };
  if (dur != null) {
    const ok = dur >= SHORT_MIN_SECONDS;
    out.duration = { ok, measured: round(dur, 1), limit: SHORT_MIN_SECONDS, reason: ok ? "OK" : `The Short is ${dur.toFixed(1)}s; a Short runs ${SHORT_MIN_SECONDS}s or more (aim ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max}s).` };
  }
  const spoken = vo != null ? vo : dur;
  if (words != null && spoken != null) {
    const wps = words / spoken;
    const ok = wps <= SHORT_MAX_WORDS_PER_SECOND;
    const over = ok ? null : paceOverLimitText(wps);
    out.pace = {
      ok,
      measured: over ? over.value : Math.min(round(wps), SHORT_MAX_WORDS_PER_SECOND),
      limit: SHORT_MAX_WORDS_PER_SECOND,
      reason: over ? `The voice speaks ${words} words in ${spoken.toFixed(2)}s (${over.text} words a second); the limit is ${SHORT_MAX_WORDS_PER_SECOND}.` : "OK"
    };
  }
  if (scene != null) {
    const ok = scene >= SHORT_MIN_SCENE_SECONDS;
    out.scene = { ok, measured: round(scene), limit: SHORT_MIN_SCENE_SECONDS, reason: ok ? "OK" : `A scene lasts only ${scene.toFixed(2)}s; every scene stays on screen ${SHORT_MIN_SCENE_SECONDS}s or more.` };
  }
  return out;
}
function voiceoverScriptOf(aiMeta) {
  var _a, _b;
  const m = aiMeta || {};
  const obj = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : void 0;
  const post = obj(m.post);
  const candidates = [obj(m.storyboard), obj(post == null ? void 0 : post.storyboard), obj((_a = obj(post == null ? void 0 : post.visual)) == null ? void 0 : _a.storyboard), obj((_b = obj(m.visual)) == null ? void 0 : _b.storyboard)];
  for (const sb of candidates) {
    const vo = typeof (sb == null ? void 0 : sb.voiceover) === "string" ? sb.voiceover.trim() : "";
    if (vo) return vo;
  }
  return typeof m.voiceover === "string" ? m.voiceover.trim() : "";
}
var SHORT_SCRIPT_RETRY_STEPS = [
  { step: 1, label: "Lengthen the script to 85 to 100 words (same idea, more detail and a fuller example)", mode: "lengthen", minWords: 85, maxWords: 100 },
  { step: 2, label: "Plan more scenes and write 90 to 110 words to fill them, natural voice speed", mode: "more-scenes", minWords: 90, maxWords: 110 },
  { step: 3, label: "Rewrite the script from a fresh angle at 80 to 100 words", mode: "fresh-angle", minWords: 80, maxWords: 100 }
];
function shortScriptFits(script, step) {
  var _a;
  const w = countScriptWords(script);
  const min = Math.max(SHORT_SCRIPT_WORDS.min, (_a = step == null ? void 0 : step.minWords) != null ? _a : SHORT_SCRIPT_WORDS.min);
  return w >= Math.min(min, SHORT_SCRIPT_WORDS.max) && w <= SHORT_SCRIPT_WORDS.max;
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
  const sec = input.durationMs / 1e3;
  if (isLongForm(input)) {
    if (sec < 55) {
      return `Long-form cut is only ${sec.toFixed(1)}s. Need 60 to 90s. Generate video again (do not Approve).`;
    }
    if (sec > 95) {
      return `Long-form cut is ${sec.toFixed(1)}s. Cap is about 90s. Generate video again (do not Approve).`;
    }
    return null;
  }
  if (isShortForm(input)) {
    if (sec < SHORT_MIN_SECONDS) {
      return `Short cut is only ${sec.toFixed(1)}s. Need 30 to 45s (at least ${SHORT_MIN_SECONDS}s) at a natural pace: lengthen the script to 70 to 110 words, then Generate video again (do not Approve).`;
    }
    if (sec > SHORT_MAX_SECONDS + 2) {
      return `Short cut is ${sec.toFixed(1)}s. Need 30 to 45s (max ${SHORT_MAX_SECONDS}s). Generate video again (do not Approve).`;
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
var import_promises2 = require("fs/promises");
var import_node_path3 = require("path");
var import_node_os3 = require("os");
var import_node_crypto2 = require("crypto");
var import_node_child_process2 = require("child_process");
init_caption_still();

// src/video/ffmpeg-path.ts
var import_node_fs = require("fs");
var import_node_module = require("module");
var import_node_os = require("os");
var import_node_path = require("path");
var import_node_zlib = require("zlib");
var FFMPEG_RELEASE = "b6.1.1";
var FFMPEG_DOWNLOAD_BASE = "https://github.com/eugeneware/ffmpeg-static/releases/download";
function tryFfmpegStatic(from) {
  try {
    const req = (0, import_node_module.createRequire)(from);
    const staticPath = req("ffmpeg-static");
    if (staticPath && (0, import_node_fs.existsSync)(
      /*turbopackIgnore: true*/
      staticPath
    )) return staticPath;
    if (staticPath) {
      const pkgDir = (0, import_node_path.dirname)(req.resolve("ffmpeg-static/package.json"));
      const bin = (0, import_node_path.join)(pkgDir, process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg");
      if ((0, import_node_fs.existsSync)(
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
  out.push((0, import_node_path.join)(cwd, "bin", "ffmpeg"));
  out.push((0, import_node_path.join)(cwd, "web", "bin", "ffmpeg"));
  out.push((0, import_node_path.join)(cwd, "frontend", "bin", "ffmpeg"));
  out.push((0, import_node_path.join)((0, import_node_os.tmpdir)(), "hskrg-ffmpeg"));
  out.push("/usr/bin/ffmpeg", "/usr/local/bin/ffmpeg");
  return out;
}
function resolveFromStaticPackage() {
  const cwd = process.cwd();
  for (const from of [
    (0, import_node_path.join)(cwd, "package.json"),
    (0, import_node_path.join)(cwd, "node_modules", "ffmpeg-static", "package.json"),
    (0, import_node_path.join)(cwd, "web", "package.json"),
    (0, import_node_path.join)(cwd, "frontend", "package.json")
  ]) {
    const hit = tryFfmpegStatic(from);
    if (hit) return hit;
  }
  return null;
}
function resolveFfmpegPath() {
  for (const path2 of candidatePaths()) {
    if (path2 && (0, import_node_fs.existsSync)(
      /*turbopackIgnore: true*/
      path2
    )) return path2;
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
  const dest = (0, import_node_path.join)((0, import_node_os.tmpdir)(), "hskrg-ffmpeg");
  if ((0, import_node_fs.existsSync)(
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
  const binary = (0, import_node_zlib.gunzipSync)(compressed);
  if (!binary.length) throw new Error("Downloaded ffmpeg binary was empty");
  (0, import_node_fs.writeFileSync)(dest, binary);
  (0, import_node_fs.chmodSync)(dest, 493);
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

// src/video/voiceover-pauses.ts
var VOICEOVER_PAUSE_SENTENCE_MS = 300;
var VOICEOVER_PAUSE_COMMA_MS = 150;
var SOCIAL_VIDEO_END_BUFFER_SECONDS = 0.5;
function splitVoiceoverPhrases(text) {
  const raw = (text || "").replace(/\s+/g, " ").trim();
  if (!raw) return [];
  const phrases = [];
  let buf = "";
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    buf += ch;
    if (ch === "." || ch === "?" || ch === "!") {
      const next = raw[i + 1];
      if (next && /[A-Za-z0-9]/.test(next)) continue;
      const trimmed = buf.trim();
      if (trimmed) {
        phrases.push({ text: trimmed, pauseAfterMs: VOICEOVER_PAUSE_SENTENCE_MS });
      }
      buf = "";
    } else if (ch === ",") {
      const trimmed = buf.trim();
      if (trimmed) {
        phrases.push({ text: trimmed, pauseAfterMs: VOICEOVER_PAUSE_COMMA_MS });
      }
      buf = "";
    }
  }
  const tail = buf.trim();
  if (tail) phrases.push({ text: tail, pauseAfterMs: 0 });
  const merged = [];
  for (const p of phrases) {
    const words = p.text.replace(/[^\w\s]/g, "").trim().split(/\s+/).filter(Boolean);
    if (merged.length && words.length === 1) {
      const prev = merged[merged.length - 1];
      merged[merged.length - 1] = {
        text: `${prev.text} ${p.text}`.replace(/\s+/g, " ").trim(),
        pauseAfterMs: Math.max(prev.pauseAfterMs, p.pauseAfterMs)
      };
    } else {
      merged.push(p);
    }
  }
  return merged;
}
function injectSsmlBreaksEscaped(escapedPlain) {
  return escapedPlain.replace(/([.!?])(\s+|$)/g, `$1<break time="${VOICEOVER_PAUSE_SENTENCE_MS}ms"/>$2`).replace(/(,)(\s+)/g, `$1<break time="${VOICEOVER_PAUSE_COMMA_MS}ms"/>$2`);
}
function captionsFromSpokenVoiceover(voiceover, maxChars = 96) {
  const raw = (voiceover || "").replace(/\s+/g, " ").trim();
  if (!raw) return "";
  const sentences = raw.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [raw];
  let out = "";
  for (const sentence of sentences) {
    const piece = sentence.trim();
    if (!piece) continue;
    const next = out ? `${out} ${piece}` : piece;
    if (next.length > maxChars) {
      if (!out) return piece.slice(0, maxChars).trim();
      break;
    }
    out = next;
    if (out.length >= 48) break;
  }
  return out || raw.slice(0, maxChars).trim();
}
function chunkCaptionLine(text, maxChars = 68) {
  const raw = (text || "").replace(/\s+/g, " ").trim();
  if (!raw) return [];
  if (raw.length <= maxChars) return [raw];
  const words = raw.split(" ");
  const chunks = [];
  let buf = "";
  for (const word of words) {
    const next = buf ? `${buf} ${word}` : word;
    if (next.length > maxChars && buf) {
      chunks.push(buf);
      buf = word;
    } else {
      buf = next;
    }
  }
  if (buf) chunks.push(buf);
  while (chunks.length > 1 && chunks[chunks.length - 1].length < 18) {
    const tail = chunks.pop();
    chunks[chunks.length - 1] = `${chunks[chunks.length - 1]} ${tail}`;
  }
  return chunks;
}
function captionCuesFromVoiceover(voiceover, totalSeconds, opts) {
  var _a, _b;
  const raw = (voiceover || "").replace(/\s+/g, " ").trim();
  const total = Number.isFinite(totalSeconds) ? Math.max(0, totalSeconds) : 0;
  if (!raw || total <= 0) return [];
  const maxChars = (_a = opts == null ? void 0 : opts.maxChars) != null ? _a : 68;
  const mute = Math.max(0, (_b = opts == null ? void 0 : opts.muteLastSeconds) != null ? _b : 0);
  const speakWindow = Math.max(0.5, total - mute);
  const maxCues = (opts == null ? void 0 : opts.maxCues) != null && Number.isFinite(opts.maxCues) ? Math.max(1, Math.floor(opts.maxCues)) : Infinity;
  const sentences = raw.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [raw];
  let chunks = sentences.flatMap((s) => chunkCaptionLine(s.trim(), maxChars)).map((t2) => t2.trim()).filter(Boolean);
  if (!chunks.length) return [];
  if (chunks.length > maxCues) {
    const head = chunks.slice(0, maxCues - 1);
    const tail = chunks.slice(maxCues - 1).join(" ");
    chunks = [...head, tail];
  }
  const weights = chunks.map((c) => Math.max(8, c.length));
  const weightSum = weights.reduce((a, b) => a + b, 0);
  const cues = [];
  let t = 0;
  for (let i = 0; i < chunks.length; i++) {
    const share = weights[i] / weightSum;
    let dur = Math.round(speakWindow * share * 100) / 100;
    if (i < chunks.length - 1) dur = Math.max(1.1, dur);
    const startSec = Math.round(t * 100) / 100;
    let endSec = Math.round((t + dur) * 100) / 100;
    if (i === chunks.length - 1) endSec = Math.round(speakWindow * 100) / 100;
    if (endSec <= startSec) endSec = Math.min(speakWindow, startSec + 1.1);
    cues.push({ text: chunks[i], startSec, endSec });
    t = endSec;
  }
  return cues;
}

// src/video/layout.ts
var SOCIAL_VIDEO_LAYOUTS = {
  "9:16": {
    id: "9:16",
    // 720p vertical keeps FFmpeg + caption stills under Render starter/standard RAM.
    width: 720,
    height: 1280,
    // PLAT-860: Shorts run 30 to 45 s at a natural pace (70 to 110 words). Preflight fails a
    // Short under 25 s (video.min-duration); the floor here only pads the CTA hold.
    defaultSeconds: 35,
    minSeconds: 12,
    // Hard Shorts/Reels/TikTok cap.
    maxSeconds: 60,
    hookShare: 0.2,
    targetSeconds: { min: 30, max: 45 }
  },
  "16:9": {
    id: "16:9",
    // 720p keeps long-form FFmpeg + caption PNGs under Vercel function RAM.
    width: 1280,
    height: 720,
    defaultSeconds: 60,
    minSeconds: 60,
    maxSeconds: 90,
    hookShare: 0.15,
    targetSeconds: { min: 60, max: 90 }
  }
};
var SOCIAL_VIDEO_WIDTH = SOCIAL_VIDEO_LAYOUTS["9:16"].width;
var SOCIAL_VIDEO_HEIGHT = SOCIAL_VIDEO_LAYOUTS["9:16"].height;
var SOCIAL_HOOK_SECONDS = 3;
var SOCIAL_BODY_SECONDS = 12;
var SOCIAL_CTA_END_SECONDS = 3;
function resolveCtaEndSeconds(totalSeconds) {
  const total = Number.isFinite(totalSeconds) ? totalSeconds : 0;
  if (total < 10) return 0;
  return Math.min(SOCIAL_CTA_END_SECONDS, Math.max(2, Math.round(total * 0.2 * 10) / 10));
}
function resolveSocialVideoLayout(aspectRatio) {
  const key = (aspectRatio || "").trim();
  if (key === "16:9") return SOCIAL_VIDEO_LAYOUTS["16:9"];
  return SOCIAL_VIDEO_LAYOUTS["9:16"];
}
function resolveSocialVideoTimeline(input) {
  void input.padShortVoiceover;
  const layout = resolveSocialVideoLayout(input.aspectRatio);
  const vo = Number.isFinite(input.voiceoverSeconds) ? Math.max(0, input.voiceoverSeconds) : 0;
  let total = input.totalSeconds && input.totalSeconds > 0 ? input.totalSeconds : vo > 0 ? (
    // 9:16: spoken length + short end buffer (breathing room, no forced 15s floor).
    layout.id === "9:16" ? vo + SOCIAL_VIDEO_END_BUFFER_SECONDS : vo
  ) : layout.defaultSeconds;
  let padded = false;
  const stretched = false;
  let trimmed = false;
  if (layout.id === "9:16" && vo > 0 && !input.totalSeconds) {
    padded = SOCIAL_VIDEO_END_BUFFER_SECONDS > 0;
  }
  if (layout.minSeconds > 0 && total < layout.minSeconds) {
    total = layout.minSeconds;
    padded = true;
  }
  if (layout.maxSeconds != null && total > layout.maxSeconds) {
    total = layout.maxSeconds;
    trimmed = vo > layout.maxSeconds;
  }
  total = Math.round(total * 10) / 10;
  let hookSeconds = Math.round(total * layout.hookShare * 10) / 10;
  if (hookSeconds < 1) hookSeconds = 1;
  if (hookSeconds > total - 1) hookSeconds = Math.max(1, total - 1);
  let ctaEndSeconds = resolveCtaEndSeconds(total);
  let bodySeconds = Math.round((total - hookSeconds - ctaEndSeconds) * 10) / 10;
  if (bodySeconds < 1) {
    ctaEndSeconds = 0;
    bodySeconds = Math.round((total - hookSeconds) * 10) / 10;
  }
  return {
    layout,
    width: layout.width,
    height: layout.height,
    totalSeconds: Math.round((hookSeconds + bodySeconds + ctaEndSeconds) * 10) / 10,
    hookSeconds,
    bodySeconds,
    ctaEndSeconds,
    voiceoverSeconds: vo,
    padded,
    stretched,
    trimmed
  };
}
function scaleCropFilter(width, height, zoom = 1) {
  const tw = Math.round(width * zoom);
  const th = Math.round(height * zoom);
  return `scale=${tw}:${th}:force_original_aspect_ratio=increase,crop=${width}:${height}`;
}

// src/video/ui-still.ts
var UI_STILL_CAPTURE_VIEWPORT = { width: 720, height: 1280 };
var UI_STILL_ZOOM_END = 1.06;
var UI_PAN_TRAVEL = 0.14;
var UI_PAN_START = (1 - UI_PAN_TRAVEL) / 2;
var UI_GUTTER_FRACTION = 0.18;
var UI_FOCAL_Y = 0.35;
function uiStillPanOffsets(overflow) {
  const span = Math.max(0, overflow);
  const inset = span * UI_GUTTER_FRACTION;
  const travel = Math.min(span * UI_PAN_TRAVEL, Math.max(0, span - inset * 2));
  const lo = inset;
  const hi = Math.max(inset, span - inset);
  const center = span / 2;
  const start = Math.min(hi, Math.max(lo, center - travel / 2));
  const end = Math.min(hi, Math.max(lo, center + travel / 2));
  return { start, end };
}
var KEN_BURNS_SUPERSAMPLE = 4;

// src/video/assemble.ts
var import_promises = require("fs/promises");
var import_node_path2 = require("path");
var import_node_os2 = require("os");
var import_node_crypto = require("crypto");
var import_node_child_process = require("child_process");
init_caption_still();
init_caption_still();
function escapeDrawtext(text) {
  return (text || "").replace(/\r?\n/g, " ").replace(/\\/g, "\\\\").replace(/:/g, "\\:").replace(/'/g, "\\'").replace(/%/g, "\\%").trim().slice(0, 120);
}
function probeMediaDurationSeconds(ffmpegPath, filePath) {
  const run2 = (0, import_node_child_process.spawnSync)(
    /*turbopackIgnore: true*/
    ffmpegPath,
    ["-i", filePath],
    { encoding: "utf8" }
  );
  const text = `${run2.stderr || ""}${run2.stdout || ""}`;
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
  var _a, _b;
  void opts.captions;
  void opts.padShortVoiceover;
  const w = (_a = opts.width) != null ? _a : SOCIAL_VIDEO_WIDTH;
  const h2 = (_b = opts.height) != null ? _b : SOCIAL_VIDEO_HEIGHT;
  const cta = opts.ctaEndSeconds && opts.ctaEndSeconds > 0 ? opts.ctaEndSeconds : 0;
  const total = opts.hookSeconds + opts.bodySeconds + cta;
  const vo = opts.voiceoverSeconds != null && Number.isFinite(opts.voiceoverSeconds) ? Math.max(0, opts.voiceoverSeconds) : total;
  const fps = w >= 1280 && h2 <= 720 ? 24 : 30;
  const pan = (idx, seconds, zoom) => {
    const K = KEN_BURNS_SUPERSAMPLE;
    const overW = Math.round(w * zoom) * K;
    const overH = Math.round(h2 * zoom) * K;
    const dur = Math.max(0.1, seconds);
    return `[${idx}:v]scale=${overW}:${overH}:force_original_aspect_ratio=increase,format=yuv420p,crop=${w * K}:${h2 * K}:x='max(0\\,min(iw-ow\\,(iw-ow)*t/${dur}))':y='(ih-oh)/2',scale=${w}:${h2}:flags=area,setsar=1,fps=${fps},trim=duration=${dur},setpts=PTS-STARTPTS[v${idx}]`;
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
  const parts = [pan(0, opts.hookSeconds, 1.12), pan(1, opts.bodySeconds, 1.18)];
  const cues = opts.captionCues || [];
  const baseLabel = cues.length ? "vbase" : "vout";
  if (cta > 0) {
    parts.push(pan(2, cta, 1.1), `[v0][v1][v2]concat=n=3:v=1:a=0[${baseLabel}]`);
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
  var _a, _b, _c;
  if (!((_a = input.hookStill) == null ? void 0 : _a.length)) throw new Error("hookStill is required");
  if (!((_b = input.bodyStill) == null ? void 0 : _b.length)) throw new Error("bodyStill is required");
  if (!((_c = input.voiceoverMp3) == null ? void 0 : _c.length)) throw new Error("voiceoverMp3 is required");
  const workDir = input.workDir || (0, import_node_path2.join)((0, import_node_os2.tmpdir)(), `hskrg-social-vid-${(0, import_node_crypto.randomUUID)().slice(0, 8)}`);
  await (0, import_promises.mkdir)(workDir, { recursive: true });
  const layout = resolveSocialVideoLayout(input.aspectRatio);
  const ctaText = (input.ctaOverlayText || "").trim();
  const hookPath = (0, import_node_path2.join)(workDir, "hook.png");
  const bodyPath = (0, import_node_path2.join)(workDir, "body.png");
  const ctaPath = (0, import_node_path2.join)(workDir, "cta.png");
  const audioPath = (0, import_node_path2.join)(workDir, "voice.mp3");
  const outPath = (0, import_node_path2.join)(workDir, "out.mp4");
  await (0, import_promises.writeFile)(hookPath, input.hookStill);
  await (0, import_promises.writeFile)(bodyPath, input.bodyStill);
  await (0, import_promises.unlink)(audioPath).catch(() => void 0);
  await (0, import_promises.writeFile)(audioPath, input.voiceoverMp3);
  const ffmpegPath = await ensureFfmpegPath();
  const voSeconds = probeMediaDurationSeconds(ffmpegPath, audioPath);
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
  if (timeline.ctaEndSeconds > 0 && ctaText) {
    const ctaStill = await burnCtaBannerOnStill(input.bodyStill, {
      ctaText,
      accentColor: input.accentColor || void 0,
      // Tap / publish uses post.linkUrl. Do not burn the URL into the end card.
      width: layout.width,
      height: layout.height
    });
    await (0, import_promises.writeFile)(ctaPath, ctaStill);
  }
  const filter = buildVerticalFilterGraph({
    captions: "",
    hookSeconds: timeline.hookSeconds,
    bodySeconds: timeline.bodySeconds,
    ctaEndSeconds: timeline.ctaEndSeconds,
    width: timeline.width,
    height: timeline.height,
    voiceoverSeconds: timeline.voiceoverSeconds,
    padShortVoiceover: Boolean(input.padShortVoiceover || timeline.padded && !timeline.stretched),
    captionCues: []
  });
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
  const bytes = await (0, import_promises.readFile)(outPath);
  if (!bytes.length) throw new Error("FFmpeg produced an empty mp4");
  if (!input.keepWorkDir && !input.workDir) {
    await (0, import_promises.rm)(workDir, { recursive: true, force: true }).catch(() => void 0);
  }
  return {
    bytes,
    mimeType: "video/mp4",
    width: timeline.width,
    height: timeline.height,
    durationMs: Math.round(timeline.totalSeconds * 1e3),
    path: outPath,
    timeline
  };
}

// src/video/legibility.ts
var MIN_TEXT_PX_AT_1080 = 24;
var PANEL_TARGET_TEXT_PX_AT_1080 = 28;
var UI_BODY_TEXT_CSS_PX = 14;
var MAX_PANEL_UPSCALE = 2.6;
var LEGIBILITY_FRAME = { width: 1080, height: 1920 };
function inferUiPixelRatio(width, height) {
  if (!(width > 0) || !(height > 0)) return 1;
  if (width > height) return width >= 2560 ? 2 : 1;
  if (width <= 600) return 1;
  if (width <= 1e3) return 2;
  if (width < 1280) return 3;
  return width >= 2560 ? 2 : 1;
}
function placementScale(width, height, placement, frame = LEGIBILITY_FRAME) {
  const sx = frame.width / width;
  const sy = frame.height / height;
  return placement === "cover" ? Math.max(sx, sy) : Math.min(sx, sy);
}
function textPxAt1080(input) {
  const ratio = input.pixelRatio || inferUiPixelRatio(input.width, input.height);
  const gutter = input.width > input.height ? Math.max(0, input.gutterFraction || 0) : 0;
  const w = input.width * (1 - gutter * 2);
  const scale = placementScale(w, input.height, input.placement);
  return round1(UI_BODY_TEXT_CSS_PX * ratio * scale);
}
function round1(n) {
  return Math.round(n * 10) / 10;
}
function clamp(n, lo, hi) {
  return Math.min(hi, Math.max(lo, n));
}
function planVerticalSource(input) {
  var _a, _b, _c, _d, _e;
  const { width, height } = input;
  const ratio = input.pixelRatio || inferUiPixelRatio(width, height);
  if (input.kind === "photo" || !(width > 0) || !(height > 0)) {
    return { action: "keep", textPx: Number.POSITIVE_INFINITY, pixelRatio: ratio };
  }
  const before = textPxAt1080({ width, height, placement: input.placement, pixelRatio: ratio, gutterFraction: input.gutterFraction });
  const keptWidth = width > height ? width * (1 - Math.max(0, input.gutterFraction || 0) * 2) : width;
  const wholeUpscale = placementScale(keptWidth, height, input.placement);
  if (wholeUpscale > MAX_PANEL_UPSCALE) {
    return {
      action: "drop",
      textPx: before,
      pixelRatio: ratio,
      reason: `a ${width}x${height} source would be enlarged ${wholeUpscale.toFixed(1)}x (limit ${MAX_PANEL_UPSCALE}x), so its text is soft`
    };
  }
  const landscapeWhole = width > height && (input.placement === "contain" || input.kind === "ui");
  if (before >= MIN_TEXT_PX_AT_1080 && !landscapeWhole) return { action: "keep", textPx: before, pixelRatio: ratio };
  const srcText = UI_BODY_TEXT_CSS_PX * ratio;
  const aspect = LEGIBILITY_FRAME.width / LEGIBILITY_FRAME.height;
  let w = LEGIBILITY_FRAME.width * srcText / PANEL_TARGET_TEXT_PX_AT_1080;
  let h2 = w / aspect;
  if (h2 > height) {
    h2 = height;
    w = h2 * aspect;
  }
  if (w > width) {
    w = width;
    h2 = w / aspect;
  }
  const textPx = round1(srcText * (LEGIBILITY_FRAME.width / w));
  const upscale = LEGIBILITY_FRAME.width / w;
  if (textPx < MIN_TEXT_PX_AT_1080) {
    return { action: "drop", textPx, pixelRatio: ratio, reason: `body text would be ${textPx}px at 1080x1920 (needs ${MIN_TEXT_PX_AT_1080}px)` };
  }
  if (upscale > MAX_PANEL_UPSCALE) {
    return {
      action: "drop",
      textPx,
      pixelRatio: ratio,
      reason: `a readable crop would enlarge a ${width}x${height} source ${upscale.toFixed(1)}x (limit ${MAX_PANEL_UPSCALE}x)`
    };
  }
  const cw = Math.floor(w / 2) * 2;
  const ch = Math.floor(h2 * 0.97 / 2) * 2;
  const columnLeft = width > height ? width * Math.max(0, ((_a = input.gutterFraction) != null ? _a : 0.18) - 0.01) : 0;
  const defaultX = width > height ? (columnLeft + cw / 2) / width : 0.5;
  const fx = clamp((_c = (_b = input.focus) == null ? void 0 : _b.x) != null ? _c : defaultX, 0, 1);
  const fy = clamp((_e = (_d = input.focus) == null ? void 0 : _d.y) != null ? _e : 0.35, 0, 1);
  const x = Math.round(clamp(width * fx - cw / 2, 0, width - cw));
  const y = Math.round(clamp(height * fy - ch / 2, 0, height - ch));
  return { action: "panel", textPx, before, crop: { x, y, w: cw, h: ch }, pixelRatio: ratio };
}
function imageSizeFromBytes(buf) {
  if (buf.length >= 24 && buf[0] === 137 && buf[1] === 80 && buf[2] === 78 && buf[3] === 71) {
    const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
    return { width: dv.getUint32(16), height: dv.getUint32(20) };
  }
  if (buf.length >= 4 && buf[0] === 255 && buf[1] === 216) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 255) {
        i++;
        continue;
      }
      const marker = buf[i + 1];
      const len = buf[i + 2] << 8 | buf[i + 3];
      if (marker >= 192 && marker <= 207 && marker !== 196 && marker !== 200 && marker !== 204) {
        return { height: buf[i + 5] << 8 | buf[i + 6], width: buf[i + 7] << 8 | buf[i + 8] };
      }
      i += 2 + len;
    }
    return null;
  }
  if (buf.length >= 30 && String.fromCharCode(...buf.slice(0, 4)) === "RIFF" && String.fromCharCode(...buf.slice(8, 12)) === "WEBP") {
    const kind = String.fromCharCode(...buf.slice(12, 16));
    if (kind === "VP8X") {
      return { width: 1 + (buf[24] | buf[25] << 8 | buf[26] << 16), height: 1 + (buf[27] | buf[28] << 8 | buf[29] << 16) };
    }
    if (kind === "VP8 ") {
      return { width: (buf[26] | buf[27] << 8) & 16383, height: (buf[28] | buf[29] << 8) & 16383 };
    }
    if (kind === "VP8L") {
      const b = buf.slice(21, 25);
      return { width: 1 + ((b[1] & 63) << 8 | b[0]), height: 1 + ((b[3] & 15) << 10 | b[2] << 2 | (b[1] & 192) >> 6) };
    }
  }
  return null;
}
function parseFfmpegVideoSize(stderr) {
  const m = /Stream #[^\n]*Video:[^\n]*?\b(\d{2,5})x(\d{2,5})\b/.exec(stderr || "");
  return m ? { width: Number(m[1]), height: Number(m[2]) } : null;
}
var EDGE_STEP = 40;
var EDGE_CLIP_MAX_ROWS = 2;
function buildEdgeIndex(frame) {
  const { width: W, height: H, data } = frame;
  const colPrefix = new Int32Array((H + 1) * W);
  const rowPrefix = new Int32Array(H * (W + 1));
  for (let y = 0; y < H; y++) {
    const row = y * W;
    const rp = y * (W + 1);
    for (let x = 0; x < W; x++) {
      const a = data[row + x];
      const b = x + 1 < W ? data[row + x + 1] : a;
      const c = x > 0 ? data[row + x - 1] : a;
      const edge = Math.abs(b - a) >= EDGE_STEP || Math.abs(a - c) >= EDGE_STEP ? 1 : 0;
      colPrefix[(y + 1) * W + x] = colPrefix[y * W + x] + edge;
      rowPrefix[rp + x + 1] = rowPrefix[rp + x] + edge;
    }
  }
  return { width: W, height: H, colPrefix, rowPrefix };
}
function edgeRowsAtCut(index, cut, y0, y1) {
  const { width: W, colPrefix } = index;
  let worst = 0;
  for (let x = cut - 2; x <= cut + 1; x++) {
    if (x < 0 || x >= W) continue;
    const n = colPrefix[y1 * W + x] - colPrefix[y0 * W + x];
    if (n > worst) worst = n;
  }
  return worst;
}
function edgeColsAtCut(index, cut, x0, x1) {
  const { width: W, height: H, rowPrefix } = index;
  let worst = 0;
  for (let y = cut - 2; y <= cut + 1; y++) {
    if (y < 0 || y >= H) continue;
    const n = rowPrefix[y * (W + 1) + x1] - rowPrefix[y * (W + 1) + x0];
    if (n > worst) worst = n;
  }
  return worst;
}
function maxColumnEdges(index, c0, c1, y0, y1) {
  const { width: W, colPrefix } = index;
  let worst = 0;
  for (let x = Math.max(0, c0); x < Math.min(W, c1); x++) {
    const n = colPrefix[y1 * W + x] - colPrefix[y0 * W + x];
    if (n > worst) worst = n;
  }
  return worst;
}
function maxRowEdges(index, r0, r1, x0, x1) {
  const { width: W, height: H, rowPrefix } = index;
  let worst = 0;
  for (let y = Math.max(0, r0); y < Math.min(H, r1); y++) {
    const n = rowPrefix[y * (W + 1) + x1] - rowPrefix[y * (W + 1) + x0];
    if (n > worst) worst = n;
  }
  return worst;
}
function textClippedAtEdges(index, crop, gap = 6, fontPx) {
  const y0 = Math.max(0, crop.y);
  const y1 = Math.min(index.height, crop.y + crop.h);
  const x0 = Math.max(0, crop.x);
  const x1 = Math.min(index.width, crop.x + crop.w);
  const g = Math.max(2, Math.round(gap));
  const gy = Math.max(2, Math.round(g / 2));
  const left = x0 <= 0 ? 0 : maxColumnEdges(index, x0, x0 + g, y0, y1);
  const right = x1 >= index.width ? 0 : maxColumnEdges(index, x1 - g, x1, y0, y1);
  const top = y0 <= 0 ? 0 : maxRowEdges(index, y0, y0 + gy, x0, x1);
  const bottom = y1 >= index.height ? 0 : maxRowEdges(index, y1 - gy, y1, x0, x1);
  const gapClipped = left > EDGE_CLIP_MAX_ROWS || right > EDGE_CLIP_MAX_ROWS || top > EDGE_CLIP_MAX_COLS || bottom > EDGE_CLIP_MAX_COLS;
  const fragment = !gapClipped && fontPx ? edgeFragmentRows(index, crop, g, fontPx) : 0;
  return { left, right, top, bottom, clipped: gapClipped || fragment > 0 };
}
function textLineSpans(index, x0, x1, y0, y1) {
  const { width: W, rowPrefix } = index;
  const spans = [];
  let start = -1;
  for (let y = y0; y <= y1; y++) {
    const on = y < y1 && rowPrefix[y * (W + 1) + x1] - rowPrefix[y * (W + 1) + x0] >= TEXT_ROW_MIN_EDGES;
    if (on && start < 0) start = y;
    if (!on && start >= 0) {
      if (y - start >= 5 && y - start <= 60) spans.push([start, y]);
      start = -1;
    }
  }
  return spans;
}
function edgeFragmentRows(index, crop, g, fontPx) {
  const { width: W, colPrefix } = index;
  const x0 = Math.max(0, crop.x);
  const x1 = Math.min(W, crop.x + crop.w);
  const y0 = Math.max(0, crop.y);
  const y1 = Math.min(index.height, crop.y + crop.h);
  const maxFragment = fontPx * 1.5;
  const ink = (x, r0, r1) => colPrefix[r1 * W + x] - colPrefix[r0 * W + x] > 0;
  const reachOut = Math.round(fontPx * 1.2);
  let bad = 0;
  for (const [r0, r1] of textLineSpans(index, x0, x1, y0, y1)) {
    if (x0 <= 0 && (ink(0, r0, r1) || ink(1, r0, r1)) || x1 >= W && (ink(W - 1, r0, r1) || ink(W - 2, r0, r1))) {
      bad++;
      continue;
    }
    let continues = false;
    for (let k = 1; k <= reachOut && !continues; k++) {
      if (x0 - k >= 0 && ink(x0 - k, r0, r1)) {
        for (let j = 0; j < reachOut * 2 && x0 + j < x1; j++) if (ink(x0 + j, r0, r1)) {
          continues = true;
          break;
        }
      }
      if (!continues && x1 - 1 + k < W && ink(x1 - 1 + k, r0, r1)) {
        for (let j = 1; j <= reachOut * 2 && x1 - j >= x0; j++) if (ink(x1 - j, r0, r1)) {
          continues = true;
          break;
        }
      }
    }
    if (continues) {
      bad++;
      continue;
    }
    for (const dir of [-1, 1]) {
      if (dir < 0 && x1 >= W || dir > 0 && x0 <= 0) continue;
      let x = dir < 0 ? x1 - 1 : x0;
      const stop = dir < 0 ? x0 : x1 - 1;
      const limit = Math.round(fontPx * 3);
      let walked = 0;
      while (x !== stop && !ink(x, r0, r1) && walked < limit) {
        x += dir;
        walked++;
      }
      if (walked >= limit || x === stop) continue;
      const islandStart = x;
      let blank = 0;
      while (x !== stop && blank < g * 2) {
        if (ink(x, r0, r1)) blank = 0;
        else blank++;
        x += dir;
      }
      const islandWidth = Math.abs(x - islandStart) - blank;
      if (blank >= g * 2 && islandWidth > 0 && islandWidth < maxFragment) {
        const rest = (() => {
          for (; x !== stop; x += dir) if (ink(x, r0, r1)) return true;
          return false;
        })();
        if (rest) bad++;
      }
    }
  }
  return bad;
}
function wordGapPx(fontPx) {
  return Math.max(4, Math.round(fontPx * 0.45));
}
var EDGE_CLIP_MAX_COLS = 2;
var PANEL_MIN_FILL = 0.8;
var PANEL_MAX_FILL = 0.97;
var MIN_PANEL_TEXT_LINES = 4;
function blankCuts(index, x0, x1, minStripe) {
  const H = index.height;
  const out = [0, H];
  let start = -1;
  for (let y = 0; y <= H; y++) {
    const blank = y < H && edgeColsAtCut(index, y, x0, x1) <= EDGE_CLIP_MAX_COLS;
    if (blank && start < 0) start = y;
    if (!blank && start >= 0) {
      const h2 = y - start;
      if (h2 >= minStripe || start === 0 || y === H) {
        const m = Math.min(4, Math.floor(h2 / 3));
        out.push(start + m, y - m);
      }
      start = -1;
    }
  }
  return [...new Set(out)].sort((p, q) => p - q);
}
function snapPanelToTextGaps(frame, plan, opts = {}) {
  var _a;
  const index = "colPrefix" in frame ? frame : buildEdgeIndex(frame);
  const W = index.width;
  const H = index.height;
  const aspect = LEGIBILITY_FRAME.width / LEGIBILITY_FRAME.height;
  const srcText = UI_BODY_TEXT_CSS_PX * plan.pixelRatio;
  const measured = opts.measured || null;
  const wMax = measured ? Math.min(W, measured.readableWidth) : Math.min(W, LEGIBILITY_FRAME.width * srcText / MIN_TEXT_PX_AT_1080);
  const wTarget = measured ? W <= wMax ? W : Math.min(wMax, measured.readableWidth * (MIN_TEXT_PX_AT_1080 / PANEL_TARGET_TEXT_PX_AT_1080)) : plan.crop.w;
  const wMin = Math.min(wMax, LEGIBILITY_FRAME.width / MAX_PANEL_UPSCALE);
  const reach = Math.round(W * ((_a = opts.searchFraction) != null ? _a : 0.15));
  const cx = plan.crop.x;
  const bandX0 = Math.max(0, cx - reach);
  const bandX1 = Math.min(W, cx + reach + Math.ceil(wMax));
  const cuts = blankCuts(index, bandX0, bandX1, Math.round((measured ? measured.fontPx : srcText) * 1.1));
  const gap = wordGapPx(measured ? measured.fontPx : srcText);
  const start = textClippedAtEdges(index, plan.crop, gap, measured == null ? void 0 : measured.fontPx);
  let best = { crop: plan.crop, score: Number.POSITIVE_INFINITY, clip: __spreadProps(__spreadValues({}, start), { clipped: true }) };
  for (let w = Math.ceil(wMin / 4) * 4; w <= wMax; w += 4) {
    const full = w / aspect;
    const hMin = full * PANEL_MIN_FILL;
    const hMax = Math.min(H, full * PANEL_MAX_FILL);
    if (hMax < hMin) continue;
    for (const top of cuts) {
      if (top > H * 0.5) break;
      let bottom = -1;
      for (const c of cuts) if (c - top >= hMin && c - top <= hMax) bottom = c;
      if (bottom < 0) bottom = Math.min(H, Math.floor(top + hMax));
      const h2 = Math.floor((bottom - top) / 2) * 2;
      if (h2 < hMin) continue;
      for (let x = bandX0; x <= Math.min(W - w, cx + reach); x += 4) {
        const crop2 = { x, y: top, w, h: h2 };
        const clip = textClippedAtEdges(index, crop2, gap, measured == null ? void 0 : measured.fontPx);
        if (clip.clipped) continue;
        const lines = textLineRuns(index, x, x + w, top, top + h2).length;
        if (lines < MIN_PANEL_TEXT_LINES) continue;
        const score = (clip.left + clip.right) * 0.5 + (1 - h2 / full) * 60 + Math.abs(w - wTarget) * 0.1 + Math.abs(x - cx) * 0.05 + top * 0.08 - Math.min(lines, 30) * 1.5;
        if (score < best.score) best = { crop: crop2, score, clip };
      }
    }
  }
  const crop = best.crop;
  const textPx = measured ? round1(measured.fontPx * (LEGIBILITY_FRAME.width / crop.w)) : round1(srcText * (LEGIBILITY_FRAME.width / crop.w));
  const moved = crop.x !== plan.crop.x || crop.w !== plan.crop.w || crop.y !== plan.crop.y || crop.h !== plan.crop.h;
  return { crop, textPx, clip: best.clip, moved };
}
var TEXT_RUN_TO_FONT = 1;
var TEXT_ROW_MIN_EDGES = 6;
function textLineRuns(index, x0, x1, y0 = 0, y1 = index.height) {
  const { width: W, rowPrefix } = index;
  const runs = [];
  let start = -1;
  for (let y = y0; y <= y1; y++) {
    const on = y < y1 && rowPrefix[y * (W + 1) + x1] - rowPrefix[y * (W + 1) + x0] >= TEXT_ROW_MIN_EDGES;
    if (on && start < 0) start = y;
    if (!on && start >= 0) {
      const h2 = y - start;
      if (h2 >= 5 && h2 <= 60) runs.push(h2);
      start = -1;
    }
  }
  return runs.sort((a, b) => a - b);
}
function measureSmallText(index, x0 = 0, x1 = index.width) {
  const runs = textLineRuns(index, x0, x1);
  if (runs.length < 3) return null;
  const smallRunPx = runs[Math.floor((runs.length - 1) * 0.25)];
  const fontPx = smallRunPx / TEXT_RUN_TO_FONT;
  return {
    smallRunPx,
    fontPx: round1(fontPx),
    readableWidth: Math.floor(LEGIBILITY_FRAME.width * fontPx / MIN_TEXT_PX_AT_1080),
    lines: runs.length
  };
}

// src/video/compositor.ts
var COMPOSITOR_XFADE_DURATION = 0.35;
var cachedCaps = null;
function detectFfmpegFilters(ffmpegPath) {
  if ((cachedCaps == null ? void 0 : cachedCaps.path) === ffmpegPath) return cachedCaps.caps;
  const run2 = (0, import_node_child_process2.spawnSync)(
    /*turbopackIgnore: true*/
    ffmpegPath,
    ["-hide_banner", "-filters"],
    {
      encoding: "utf8",
      maxBuffer: 2 * 1024 * 1024
    }
  );
  const text = `${run2.stdout || ""}${run2.stderr || ""}`;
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
    const bytes = await (0, import_promises2.readFile)(scene.filePath);
    const hash = (0, import_node_crypto2.createHash)("sha256").update(bytes).digest("hex");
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
  return `${inputLabel}${contentCrop}${cover},crop=${W * K}:${H * K}:x='${xExpr}':y='${yExpr}',scale=${W}:${H}:flags=area,setsar=1,fps=${fps},trim=duration=${dur},setpts=PTS-STARTPTS,format=yuv420p`;
}
function cropFilter(c) {
  return `crop=${c.w}:${c.h}:${c.x}:${c.y}`;
}
var PANEL_DRIFT = 0.02;
function panelPrep(i, scene, c, opts) {
  const { width: W, height: H, fps, caps } = opts;
  const K = KEN_BURNS_SUPERSAMPLE;
  const dur = Math.max(0.1, scene.duration);
  const fgW = W * K;
  const fgH = Math.min(H * K, Math.round(c.h * fgW / c.w / 2) * 2);
  const room = Math.max(0, H * K - fgH);
  const drift = Math.min(room, Math.round(H * K * PANEL_DRIFT));
  const y0 = Math.round((H * K - fgH) / 2 - drift / 2);
  const src = scene.type === "image" ? `[${i}:v]trim=duration=${dur},setpts=PTS-STARTPTS,` : `[${i}:v]trim=duration=${dur},setpts=PTS-STARTPTS,fps=${fps},`;
  const blur = caps.boxblur ? "boxblur=20:4," : "";
  return `${src}${cropFilter(c)},split=2[pf${i}][pb${i}];[pb${i}]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},${blur}lutyuv=y=val*0.45,scale=${W * K}:${H * K},format=yuv420p[pbg${i}];[pf${i}]scale=${fgW}:${fgH}:flags=lanczos,format=yuv420p[pfg${i}];[pbg${i}][pfg${i}]overlay=x=0:y='${y0}+${drift}*min(t/${dur.toFixed(3)},1)':eval=frame,scale=${W}:${H}:flags=area,setsar=1,fps=${fps},format=yuv420p[v${i}]`;
}
function buildScenePrepFilter(sceneIndex, scene, opts) {
  var _a, _b;
  const { width: W, height: H, fps, caps, isVertical } = opts;
  const i = sceneIndex;
  const preScale = `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H}`;
  if (scene.crop && isVertical) return panelPrep(i, scene, scene.crop, { width: W, height: H, fps, caps });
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
        motion: opts.motion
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
  const run2 = (0, import_node_child_process2.spawnSync)(
    /*turbopackIgnore: true*/
    ffmpegPath,
    ["-nostdin", "-hide_banner", "-loglevel", "error", "-i", scene.filePath, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "gray", "pipe:1"],
    { maxBuffer: size.width * size.height + 1024 * 1024, timeout: 3e4, stdio: ["ignore", "pipe", "pipe"] }
  );
  const data = run2.stdout;
  if (run2.status !== 0 || !data || data.length !== size.width * size.height) return null;
  return { width: size.width, height: size.height, data: new Uint8Array(data.buffer, data.byteOffset, data.length) };
}
async function probeSceneSize(ffmpegPath, scene) {
  if (scene.type === "image") {
    const bytes = await (0, import_promises2.readFile)(scene.filePath).catch(() => null);
    const fromHeader = bytes ? imageSizeFromBytes(bytes) : null;
    if (fromHeader) return fromHeader;
  }
  const run2 = (0, import_node_child_process2.spawnSync)(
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
  return parseFfmpegVideoSize(`${run2.stderr || ""}`);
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
    const plan = planVerticalSource({
      width: size.width,
      height: size.height,
      kind: scene.sourceKind,
      placement,
      pixelRatio: scene.uiPixelRatio,
      // Clips are shown whole (no gutter trim); a panel still starts at the content column.
      gutterFraction: scene.type === "image" ? UI_GUTTER_FRACTION : void 0,
      focus: scene.focus
    });
    const textPx = Number.isFinite(plan.textPx) ? plan.textPx : null;
    if (scene.sourceKind === "ui") {
      const frame = await readFrame(opts.ffmpegPath, scene, size).catch(() => null);
      const index = frame ? buildEdgeIndex(frame) : null;
      const measured = index ? measureSmallText(index) : null;
      if (index && measured) {
        const tooSmall = measured.readableWidth < LEGIBILITY_FRAME.width / MAX_PANEL_UPSCALE;
        if (tooSmall) {
          const reason = `small text is ${measured.fontPx}px in a ${size.width}x${size.height} source; it needs more than ${MAX_PANEL_UPSCALE}x to reach ${MIN_TEXT_PX_AT_1080}px`;
          report.push(__spreadProps(__spreadValues({ index: i, source }, size), { plan: "drop", textPx: null, reason }));
          if (mode === "refuse") throw new Error(`Render blocked: ${source} is unreadable in a vertical video: ${reason}.`);
          kept.push(null);
          continue;
        }
        const base = plan.action === "panel" ? plan : uiBasePanel(size, plan.pixelRatio);
        const snap = snapPanelToTextGaps(index, base, { measured });
        if (snap.clip.clipped) {
          const reason = `every readable crop cuts a line of text (small text ${measured.fontPx}px; lines wider than ${measured.readableWidth}px)`;
          report.push(__spreadProps(__spreadValues({ index: i, source }, size), { plan: "drop", textPx: snap.textPx, reason, edgeClip: snap.clip }));
          if (mode === "refuse") throw new Error(`Render blocked: ${source}: ${reason}.`);
          kept.push(null);
          continue;
        }
        report.push(__spreadProps(__spreadValues({ index: i, source }, size), { plan: "panel", textPx: snap.textPx, reason: `small text ${measured.fontPx}px in source`, edgeClip: snap.clip, snapped: snap.moved }));
        kept.push(__spreadProps(__spreadValues({}, scene), { crop: snap.crop, fit: "cover" }));
        continue;
      }
    }
    if (plan.action === "keep") {
      report.push(__spreadProps(__spreadValues({ index: i, source }, size), { plan: "keep", textPx }));
      kept.push(scene);
    } else if (plan.action === "panel") {
      const frame = await readFrame(opts.ffmpegPath, scene, size).catch(() => null);
      if (frame) {
        const snap = snapPanelToTextGaps(frame, plan);
        const note = snap.clip.clipped ? `was ${plan.before}px; text still cut at the ${snap.clip.right > snap.clip.left ? "right" : "left"} edge` : `was ${plan.before}px`;
        report.push(__spreadProps(__spreadValues({ index: i, source }, size), { plan: "panel", textPx: snap.textPx, reason: note, edgeClip: snap.clip, snapped: snap.moved }));
        if (snap.clip.clipped && mode === "refuse") {
          throw new Error(`Render blocked: every readable crop of ${source} cuts a line of text at the frame edge.`);
        }
        kept.push(__spreadProps(__spreadValues({}, scene), { crop: snap.crop, fit: "cover" }));
      } else {
        report.push(__spreadProps(__spreadValues({ index: i, source }, size), { plan: "panel", textPx, reason: `was ${plan.before}px` }));
        kept.push(__spreadProps(__spreadValues({}, scene), { crop: plan.crop, fit: "cover" }));
      }
    } else {
      report.push(__spreadProps(__spreadValues({ index: i, source }, size), { plan: "drop", textPx, reason: plan.reason }));
      if (mode === "refuse") {
        throw new Error(`Render blocked: a source still is unreadable in a vertical video (${source}): ${plan.reason}.`);
      }
      kept.push(null);
    }
  }
  const result = [];
  let pending = 0;
  for (let i = 0; i < scenes.length; i++) {
    const scene = kept[i];
    if (!scene) {
      const prev = result[result.length - 1];
      if (prev) prev.duration = Math.round((prev.duration + scenes[i].duration) * 100) / 100;
      else pending += scenes[i].duration;
      continue;
    }
    const next = __spreadValues({}, scene);
    if (pending) {
      next.duration = Math.round((next.duration + pending) * 100) / 100;
      pending = 0;
    }
    result.push(next);
  }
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
  const h2 = Math.min(size.height, Math.floor(w * 16 / 9 * 0.97 / 2) * 2);
  return { crop: { x: 0, y: 0, w, h: h2 }, pixelRatio };
}
var COMPOSITOR_FFMPEG_THREADS = 1;
var VIDEO_TIMEOUT_MESSAGE = "Generate video timed out. Try again, or use a shorter voiceover.";
function runFfmpegOrThrow(ffmpegPath, args, label, signal) {
  return new Promise((resolve, reject) => {
    if (signal == null ? void 0 : signal.aborted) {
      reject(new Error(VIDEO_TIMEOUT_MESSAGE));
      return;
    }
    const child = (0, import_node_child_process2.spawn)(ffmpegPath, args, { stdio: ["ignore", "pipe", "pipe"] });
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
    motion: opts.motion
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
  const workDir = input.workDir || (0, import_node_path3.join)((0, import_node_os3.tmpdir)(), `hskrg-beats-${(0, import_node_crypto2.randomUUID)().slice(0, 8)}`);
  await (0, import_promises2.mkdir)(workDir, { recursive: true });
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
  const audioPath = (0, import_node_path3.join)(workDir, "voice.mp3");
  const outPath = (0, import_node_path3.join)(workDir, "out.mp4");
  await (0, import_promises2.writeFile)(audioPath, input.voiceoverMp3);
  const voSeconds = probeMediaDurationSeconds(ffmpegPath, audioPath);
  const policy = resolveSocialVideoTimeline({
    aspectRatio: input.aspectRatio,
    voiceoverSeconds: voSeconds,
    padShortVoiceover: input.padShortVoiceover
  });
  let sourceScenes = [...input.scenes];
  let legibility = [];
  if (isVertical) {
    const guarded = await applyVerticalLegibility(sourceScenes, { ffmpegPath, mode: input.legibility });
    sourceScenes = guarded.scenes;
    legibility = guarded.report;
    for (const row of legibility) {
      if (row.plan === "panel" || row.plan === "drop") {
        console.info(`[video-legibility] scene ${row.index} ${row.plan} (${row.width}x${row.height}, ${row.textPx}px at 1080; ${row.reason || ""}) ${row.source}`);
      }
    }
  }
  let scenes = normalizeSceneDurationsToVoiceover(sourceScenes, voSeconds, preferXfade);
  scenes = padScenesToDuration(scenes, policy.totalSeconds, preferXfade);
  if (input.coalesceIdenticalStills !== false) {
    scenes = await coalesceIdenticalImageScenes(scenes);
  }
  const minScene = isVertical ? SHORT_MIN_SCENE_SECONDS : 0.8;
  if (isVertical) scenes = enforceMinSceneSeconds(scenes, SHORT_MIN_SCENE_SECONDS);
  let ctaEndSeconds = 0;
  const ctaText = (input.ctaOverlayText || "").trim();
  const lastScene = scenes[scenes.length - 1];
  const lastStill = (lastScene == null ? void 0 : lastScene.crop) ? await framedSceneStill(ffmpegPath, lastScene, {
    width: layout.width,
    height: layout.height,
    fps,
    caps,
    outPath: (0, import_node_path3.join)(workDir, "end-card-base.png"),
    signal: input.signal
  }) : lastScene && lastScene.type === "image" ? await (0, import_promises2.readFile)(lastScene.filePath).catch(() => null) : null;
  const cardBase = (lastStill == null ? void 0 : lastStill.length) ? lastStill : input.ctaStill;
  if (ctaText && (cardBase == null ? void 0 : cardBase.length)) {
    const want = resolveCtaEndSeconds(beatSheetTotalSeconds(scenes, preferXfade));
    if (want > 0) {
      const card = await burnCtaBannerOnStill(cardBase, {
        ctaText,
        accentColor: input.accentColor || void 0,
        width: layout.width,
        height: layout.height
      });
      const cardPath = (0, import_node_path3.join)(workDir, "end-card.png");
      await (0, import_promises2.writeFile)(cardPath, card);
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
  const finalTotal = beatSheetTotalSeconds(scenes, preferXfade);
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
      const pngPath = (0, import_node_path3.join)(workDir, `caption-s${i}-${c}.png`);
      await (0, import_promises2.writeFile)(pngPath, png);
      localCaptions.push(__spreadProps(__spreadValues({}, localCues[c]), { pngPath }));
    }
    const clipPath = (0, import_node_path3.join)(workDir, `scene-${String(i).padStart(2, "0")}.mp4`);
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
      motion: input.motion
    });
    clipPaths.push(clipPath);
    sceneStart += scene.duration;
  }
  const listPath = (0, import_node_path3.join)(workDir, "concat.txt");
  const listBody = clipPaths.map((p) => `file '${p.replace(/'/g, `'\\''`)}'`).join("\n");
  await (0, import_promises2.writeFile)(listPath, `${listBody}
`);
  const silentPath = (0, import_node_path3.join)(workDir, "silent.mp4");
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
  const bytes = await (0, import_promises2.readFile)(outPath);
  if (!bytes.length) throw new Error("FFmpeg produced an empty mp4");
  if (!input.keepWorkDir && !input.workDir) {
    await (0, import_promises2.rm)(workDir, { recursive: true, force: true }).catch(() => void 0);
  }
  const timeline = __spreadProps(__spreadValues({}, policy), {
    totalSeconds: finalTotal,
    hookSeconds: ((_c = scenes[0]) == null ? void 0 : _c.duration) || policy.hookSeconds,
    bodySeconds: Math.max(0, finalTotal - (((_d = scenes[0]) == null ? void 0 : _d.duration) || 0) - ctaEndSeconds),
    ctaEndSeconds,
    width: layout.width,
    height: layout.height
  });
  return {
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
    legibility,
    sceneSeconds: scenes.map((sc) => Math.round(sc.duration * 100) / 100)
  };
}
async function framedSceneStill(ffmpegPath, scene, opts) {
  const still = __spreadProps(__spreadValues({}, scene), { duration: 0.5 });
  const prep = buildScenePrepFilter(0, still, {
    width: opts.width,
    height: opts.height,
    isVertical: true,
    fps: opts.fps,
    caps: opts.caps
  });
  const input = scene.type === "image" ? ["-framerate", String(opts.fps), "-loop", "1", "-t", "0.5", "-i", scene.filePath] : ["-i", scene.filePath];
  try {
    await runFfmpegOrThrow(
      ffmpegPath,
      ["-y", "-hide_banner", "-loglevel", "error", ...input, "-filter_complex", prep, "-map", "[v0]", "-frames:v", "1", "-update", "1", opts.outPath],
      "end-card base",
      opts.signal
    );
    return await (0, import_promises2.readFile)(opts.outPath);
  } catch (e) {
    return null;
  }
}

// src/video/index.ts
init_cta();

// src/video/retention.ts
var UNAPPROVED_VIDEO_PREFIX = "staff-video/unapproved/";
var APPROVED_VIDEO_PREFIX = "staff-video/approved/";
var UNAPPROVED_VIDEO_RETENTION_MS = 14 * 24 * 60 * 60 * 1e3;
function videoObjectKey(url) {
  const raw = String(url || "").trim();
  if (!raw) return null;
  let path2 = raw;
  try {
    path2 = decodeURIComponent(new URL(raw).pathname);
  } catch (e) {
    try {
      path2 = decodeURIComponent(raw);
    } catch (e2) {
      path2 = raw;
    }
  }
  const at = path2.indexOf("staff-video/");
  if (at < 0) return null;
  const key = path2.slice(at).split("?")[0];
  if (key.includes("..")) return null;
  if (!/^staff-video\/(unapproved|approved)\/[a-zA-Z0-9._/-]+$/.test(key)) return null;
  return key;
}
function approvedVideoKey(key) {
  if (!key.startsWith(UNAPPROVED_VIDEO_PREFIX) || key.includes("..")) return null;
  const rest = key.slice(UNAPPROVED_VIDEO_PREFIX.length);
  if (!rest || rest.includes("..")) return null;
  return `${APPROVED_VIDEO_PREFIX}${rest}`;
}
function rewriteVideoUrl(url, fromKey, toKey) {
  const encodedFrom = fromKey.split("/").map(encodeURIComponent).join("/");
  const encodedTo = toKey.split("/").map(encodeURIComponent).join("/");
  const wholeFrom = encodeURIComponent(fromKey);
  const wholeTo = encodeURIComponent(toKey);
  if (wholeFrom !== fromKey && url.includes(wholeFrom)) return url.split(wholeFrom).join(wholeTo);
  if (url.includes(encodedFrom)) return url.split(encodedFrom).join(encodedTo);
  if (url.includes(fromKey)) return url.split(fromKey).join(toKey);
  return url;
}
function unapprovedVideoKeysToDelete(records, now = /* @__PURE__ */ new Date()) {
  const cutoff = now.getTime() - UNAPPROVED_VIDEO_RETENTION_MS;
  const protectedKeys = /* @__PURE__ */ new Set();
  for (const row of records) {
    const key = String(row.key || "").trim();
    if (!key) continue;
    if (row.live || row.approvedAt || key.startsWith(APPROVED_VIDEO_PREFIX)) {
      protectedKeys.add(key);
    }
  }
  const keys = [];
  const seen = /* @__PURE__ */ new Set();
  for (const row of records) {
    if (row.live || row.approvedAt) continue;
    const key = String(row.key || "").trim();
    if (!key || key.includes("..") || key.startsWith(APPROVED_VIDEO_PREFIX)) continue;
    if (protectedKeys.has(key) || seen.has(key)) continue;
    const written = Date.parse(row.lastModified);
    if (!Number.isFinite(written) || written >= cutoff) continue;
    const unapproved = key.startsWith(UNAPPROVED_VIDEO_PREFIX);
    if (!unapproved && !row.urlOnly) continue;
    seen.add(key);
    keys.push(key);
  }
  return keys;
}
async function moveVideoToApprovedPrefix(store2, url) {
  const fromKey = videoObjectKey(url);
  if (!fromKey) return null;
  const toKey = approvedVideoKey(fromKey);
  if (!toKey) return null;
  await store2.copy(fromKey, toKey);
  await store2.remove(fromKey);
  return { url: rewriteVideoUrl(url, fromKey, toKey), fromKey, toKey };
}

// src/production-switch.ts
var SOCIAL_PRODUCTION_ENV = "SOCIAL_PRODUCTION_ENABLED";
var SOCIAL_PAUSED_LOG = "social paused: SOCIAL_PRODUCTION_ENABLED not true";
var SOCIAL_PAUSED_CODE = "social_paused";
function processEnv() {
  try {
    return typeof process !== "undefined" && process && process.env ? process.env : void 0;
  } catch (e) {
    return void 0;
  }
}
function isSocialProductionEnabled(env) {
  var _a;
  try {
    const source = env != null ? env : processEnv();
    return String((_a = source == null ? void 0 : source[SOCIAL_PRODUCTION_ENV]) != null ? _a : "").trim().toLowerCase() === "true";
  } catch (e) {
    return false;
  }
}
var SocialProductionPausedError = class extends Error {
  constructor(where) {
    super(`${SOCIAL_PAUSED_LOG} (${where})`);
    this.code = SOCIAL_PAUSED_CODE;
    this.paused = true;
    this.name = "SocialProductionPausedError";
  }
};
function assertSocialProductionEnabled(where, env) {
  if (!isSocialProductionEnabled(env)) throw new SocialProductionPausedError(where);
}

// src/video/voice-lock.ts
var import_node_crypto3 = require("crypto");
function voiceScriptHash(script) {
  return (0, import_node_crypto3.createHash)("sha256").update(String(script || "").trim()).digest("hex").slice(0, 16);
}
function readVoiceRecording(aiMeta) {
  const v = (aiMeta || {}).voiceRecording;
  if (!v || typeof v !== "object") return null;
  const sourceHash = typeof v.sourceHash === "string" ? v.sourceHash : "";
  const script = typeof v.script === "string" ? v.script.trim() : "";
  const voiceId = typeof v.voiceId === "string" ? v.voiceId.trim() : "";
  if (!sourceHash || !script || !voiceId) return null;
  return __spreadValues({ sourceHash, script, voiceId }, typeof v.at === "string" ? { at: v.at } : {});
}
function reusableVoiceScript(recorded, storedScript, voiceId) {
  if (!recorded) return null;
  if (recorded.voiceId !== String(voiceId || "").trim()) return null;
  if (recorded.sourceHash !== voiceScriptHash(storedScript)) return null;
  return recorded.script;
}

// src/video/tts.ts
var import_promises6 = require("fs/promises");
var import_node_fs3 = require("fs");
var import_node_child_process4 = require("child_process");
var import_node_crypto6 = require("crypto");
var import_node_path7 = require("path");
var import_node_os5 = require("os");
var import_node_module4 = require("module");
var import_node_url = require("url");

// src/video/edge-ssml.ts
var import_node_crypto4 = require("crypto");
var import_node_fs2 = require("fs");
var import_promises3 = require("fs/promises");
var import_node_path4 = require("path");
var import_node_module2 = require("module");
var import_promises4 = require("stream/promises");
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
  const req = (0, import_node_module2.createRequire)(
    typeof __filename !== "undefined" ? __filename : (0, import_node_path4.join)(process.cwd(), "package.json")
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
  await (0, import_promises3.mkdir)((0, import_node_path4.dirname)(outPath), { recursive: true });
  await (0, import_promises3.unlink)(outPath).catch(() => void 0);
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
      const requestId = (0, import_node_crypto4.randomBytes)(16).toString("hex");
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
  const stream = (0, import_node_fs2.createWriteStream)(outPath);
  stream.write(bytes);
  stream.end();
  await (0, import_promises4.finished)(stream);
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
var import_node_child_process3 = require("child_process");
var import_promises5 = require("fs/promises");
var import_node_path5 = require("path");
var import_node_os4 = require("os");
var import_node_crypto5 = require("crypto");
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
async function unlinkQuiet(path2) {
  await (0, import_promises5.unlink)(path2).catch(() => void 0);
}
async function polishVoiceoverAudio(input) {
  var _a, _b, _c;
  const filter = buildVoiceoverPolishFilter(input.rate);
  const outPath = ((_a = input.outPath) == null ? void 0 : _a.trim()) || (0, import_node_path5.join)((0, import_node_os4.tmpdir)(), `hskrg-social-vo-polish-${(0, import_node_crypto5.randomUUID)()}.mp3`);
  if (!polishEnabled(input.enabled)) {
    if ((_b = input.outPath) == null ? void 0 : _b.trim()) {
      await (0, import_promises5.mkdir)((0, import_node_path5.dirname)(outPath), { recursive: true });
      await unlinkQuiet(outPath);
      await (0, import_promises5.writeFile)(outPath, input.bytes);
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
  const inPath = (0, import_node_path5.join)((0, import_node_os4.tmpdir)(), `hskrg-social-vo-raw-${(0, import_node_crypto5.randomUUID)()}${ext}`);
  await (0, import_promises5.writeFile)(inPath, input.bytes);
  await (0, import_promises5.mkdir)((0, import_node_path5.dirname)(outPath), { recursive: true });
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
  const run2 = (0, import_node_child_process3.spawnSync)(
    /*turbopackIgnore: true*/
    ffmpegPath,
    args,
    { encoding: "utf8" }
  );
  await unlinkQuiet(inPath);
  if (run2.status !== 0) {
    console.warn(
      "[hskrg/social] voiceover polish failed; using raw TTS:",
      (run2.stderr || run2.stdout || "").slice(-400)
    );
    await (0, import_promises5.writeFile)(outPath, input.bytes);
    return {
      bytes: input.bytes,
      path: outPath,
      mimeType: "audio/mpeg",
      polished: false,
      filter
    };
  }
  const bytes = await (0, import_promises5.readFile)(outPath);
  if (!bytes.length) {
    await (0, import_promises5.writeFile)(outPath, input.bytes);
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
function mimeForPath(path2) {
  const lower = path2.toLowerCase();
  if (lower.endsWith(".m4a") || lower.endsWith(".mp4")) return "audio/mp4";
  if (lower.endsWith(".wav")) return "audio/wav";
  return "audio/mpeg";
}
function packageRootCandidates() {
  const out = [];
  try {
    const here = (0, import_node_path7.dirname)((0, import_node_url.fileURLToPath)(import_meta.url));
    out.push((0, import_node_path7.join)(here, ".."), (0, import_node_path7.join)(here, "../.."));
  } catch (e) {
  }
  try {
    const cjsDir = typeof __dirname !== "undefined" ? __dirname : "";
    if (cjsDir) out.push((0, import_node_path7.join)(cjsDir, ".."), (0, import_node_path7.join)(cjsDir, "../.."));
  } catch (e) {
  }
  try {
    const req = (0, import_node_module4.createRequire)(
      typeof __filename !== "undefined" ? __filename : (0, import_node_path7.join)(process.cwd(), "package.json")
    );
    out.push((0, import_node_path7.dirname)(req.resolve("@hskrg/social/package.json")));
  } catch (e) {
  }
  return [...new Set(out)];
}
function resolveArchiveVoiceoverCandidates(explicit) {
  const home = (0, import_node_os5.homedir)();
  const cwd = process.cwd();
  const envFile = (process.env.SOCIAL_VOICEOVER_FILE || "").trim();
  const useBundled = (process.env.SOCIAL_TTS_USE_ARCHIVE || "").trim() === "1" || (process.env.SOCIAL_TTS_USE_ARCHIVE || "").trim().toLowerCase() === "true";
  const names = [ROB_ARCHIVE_VOICE_FILENAME, "voice_preview_bobby_g_cwn_clone.mp3"];
  const dirs = useBundled ? [
    ...packageRootCandidates().map((root) => (0, import_node_path7.join)(root, "assets", "voices")),
    (0, import_node_path7.join)(cwd, "vendor", "@hskrg", "social", "assets", "voices"),
    (0, import_node_path7.join)(cwd, "assets", "voices"),
    (0, import_node_path7.join)(home, "hskrg-voice-archive", "previews"),
    (0, import_node_path7.join)(home, "pavilion", "promo-videos", "voices", "elevenlabs-archive", "previews")
  ] : [];
  const fromDirs = dirs.flatMap((dir) => names.map((n) => (0, import_node_path7.join)(dir, n)));
  return [...new Set([explicit == null ? void 0 : explicit.trim(), envFile, ...fromDirs].filter(Boolean))];
}
async function firstReadable(paths) {
  for (const p of paths) {
    try {
      await (0, import_promises6.access)(p, import_node_fs3.constants.R_OK);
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
  const hash = (0, import_node_crypto6.createHash)("sha1").update(text || "").update((0, import_node_crypto6.randomUUID)()).digest("hex").slice(0, 12);
  return (0, import_node_path7.join)((0, import_node_os5.tmpdir)(), `hskrg-social-vo-${hash}.mp3`);
}
async function loadArchiveVoiceover(outPath, explicit) {
  const src = await resolveArchiveVoiceoverPath(explicit);
  if (!src) return null;
  const bytes = await (0, import_promises6.readFile)(src);
  if (!bytes.length) return null;
  await (0, import_promises6.mkdir)((0, import_node_path7.dirname)(outPath), { recursive: true });
  await (0, import_promises6.writeFile)(outPath, bytes);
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
  await (0, import_promises6.mkdir)((0, import_node_path7.dirname)(outPath), { recursive: true });
  await (0, import_promises6.unlink)(outPath).catch(() => void 0);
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
  await (0, import_promises6.unlink)(outPath).catch(() => void 0);
  const tts = new EdgeTTS({
    voice,
    lang: voice.slice(0, 5) || "en-US",
    rate,
    pitch,
    volume
  });
  await tts.ttsPromise(text, outPath);
  const bytes = await (0, import_promises6.readFile)(outPath);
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
  const work = (0, import_node_path7.join)((0, import_node_os5.tmpdir)(), `hskrg-vo-pause-${(0, import_node_crypto6.randomUUID)()}`);
  await (0, import_promises6.mkdir)(work, { recursive: true });
  const listPath = (0, import_node_path7.join)(work, "list.txt");
  const lines = [];
  try {
    for (let i = 0; i < parts.length; i++) {
      const phrasePath = (0, import_node_path7.join)(work, `p${i}.mp3`);
      await (0, import_promises6.writeFile)(phrasePath, parts[i].bytes);
      lines.push(`file '${phrasePath.replace(/'/g, "'\\''")}'`);
      const pauseMs = parts[i].pauseAfterMs;
      if (pauseMs > 0 && i < parts.length - 1) {
        const silencePath = (0, import_node_path7.join)(work, `s${i}.mp3`);
        const dur = (pauseMs / 1e3).toFixed(3);
        const silence = (0, import_node_child_process4.spawnSync)(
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
    await (0, import_promises6.writeFile)(listPath, `${lines.join("\n")}
`);
    await (0, import_promises6.unlink)(outPath).catch(() => void 0);
    const concat = (0, import_node_child_process4.spawnSync)(
      /*turbopackIgnore: true*/
      ffmpegPath,
      ["-y", "-f", "concat", "-safe", "0", "-i", listPath, "-c", "copy", outPath],
      { encoding: "utf8" }
    );
    if (concat.status !== 0) {
      console.warn("[hskrg/social] pause concat failed:", (concat.stderr || "").slice(-300));
      return null;
    }
    return await (0, import_promises6.readFile)(outPath);
  } finally {
    for (const name of ["list.txt", ...parts.map((_, i) => `p${i}.mp3`), ...parts.map((_, i) => `s${i}.mp3`)]) {
      await (0, import_promises6.unlink)((0, import_node_path7.join)(work, name)).catch(() => void 0);
    }
  }
}
async function synthesizePlatform(text, outPath, opts) {
  if (!hskrgPlatformTtsConfigured()) return null;
  const { assertProviderSpend: assertProviderSpend2, elevenLabsEstimateUsd: elevenLabsEstimateUsd2 } = await Promise.resolve().then(() => (init_spend_cap(), spend_cap_exports));
  await assertProviderSpend2("elevenlabs", elevenLabsEstimateUsd2(text.length));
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
    await (0, import_promises6.mkdir)((0, import_node_path7.dirname)(outPath), { recursive: true });
    await (0, import_promises6.unlink)(outPath).catch(() => void 0);
    await (0, import_promises6.writeFile)(outPath, result.bytes);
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
    await (0, import_promises6.mkdir)((0, import_node_path7.dirname)(outPath), { recursive: true });
    await (0, import_promises6.unlink)(outPath).catch(() => void 0);
    await (0, import_promises6.writeFile)(outPath, bytes);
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

// src/render-version.ts
var SOCIAL_VIDEO_RENDER_VERSION = 2;

// src/video/render.ts
init_cta();

// src/video/shake.ts
var import_node_child_process5 = require("child_process");
var import_promises7 = require("fs/promises");
var import_node_os6 = require("os");
var import_node_path8 = require("path");

// src/video-shake-policy.ts
var VIDEO_SHAKE_MAX_PX = 0.5;
function videoShakeMessage(shake) {
  return `Video looks shaky (frame jitter ${shake.score.toFixed(2)} px, limit ${VIDEO_SHAKE_MAX_PX}). Generate the video again.`;
}

// src/video/shake.ts
var SEARCH = 3;
var STRIDE = 2;
var SMOOTH = 4;
var CUT_SAD = 625;
function sad(a, b, w, h2, dx, dy) {
  let sum = 0;
  let n = 0;
  const m = SEARCH + 1;
  for (let y = m; y < h2 - m; y += STRIDE) {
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
function frameShift(a, b, w, h2) {
  let best = Infinity;
  let bx = 0;
  let by = 0;
  const cost = /* @__PURE__ */ new Map();
  for (let dy = -SEARCH; dy <= SEARCH; dy++) {
    for (let dx = -SEARCH; dx <= SEARCH; dx++) {
      const c = sad(a, b, w, h2, dx, dy);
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
    return (_a = cost.get(`${dx},${dy}`)) != null ? _a : sad(a, b, w, h2, dx, dy);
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
  const round2 = (v) => Math.round(v * 1e3) / 1e3;
  return { method: "frame-shift-v1", score: round2(score), p95: round2(p95), pairs: residuals.length, shaky: score > VIDEO_SHAKE_MAX_PX };
}
function shakeFromGrayFrames(frames, w, h2, scale) {
  const shifts = [];
  for (let i = 1; i < frames.length; i++) shifts.push(frameShift(frames[i - 1], frames[i], w, h2));
  return shakeFromShifts(shifts, scale);
}
function parseVideoSize(banner) {
  const m = banner.match(/Stream #\d+:\d+[^\n]*Video:[^\n]*?\b(\d{2,5})x(\d{2,5})\b/);
  return m ? { width: Number(m[1]), height: Number(m[2]) } : null;
}
function run(ffmpegPath, args, signal) {
  return new Promise((resolve, reject) => {
    const child = (0, import_node_child_process5.spawn)(ffmpegPath, args, { signal });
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
  const dir = await (0, import_promises7.mkdtemp)((0, import_node_path8.join)((0, import_node_os6.tmpdir)(), "shake-"));
  try {
    const file = (0, import_node_path8.join)(dir, "in.mp4");
    await (0, import_promises7.writeFile)(file, bytes);
    return await measureVideoShake(file, opts);
  } finally {
    await (0, import_promises7.rm)(dir, { recursive: true, force: true });
  }
}

// ../contracts/dist/chunk-ORMEWXMH.js
var __defProp2 = Object.defineProperty;
var __defProps2 = Object.defineProperties;
var __getOwnPropDescs2 = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols2 = Object.getOwnPropertySymbols;
var __hasOwnProp2 = Object.prototype.hasOwnProperty;
var __propIsEnum2 = Object.prototype.propertyIsEnumerable;
var __defNormalProp2 = (obj, key, value) => key in obj ? __defProp2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues2 = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp2.call(b, prop))
      __defNormalProp2(a, prop, b[prop]);
  if (__getOwnPropSymbols2)
    for (var prop of __getOwnPropSymbols2(b)) {
      if (__propIsEnum2.call(b, prop))
        __defNormalProp2(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps2 = (a, b) => __defProps2(a, __getOwnPropDescs2(b));

// ../contracts/dist/index.js
var PROGRAM_MODULE_CONTRACT_VERSION = "programs.v1";
var PROGRAM_MODULE_CAPABILITY = {
  catalog: "programs.catalog",
  rollingEnrollment: "programs.rolling_enrollment",
  expressCheckout: "programs.express_checkout",
  roster: "programs.roster"
};
var PROGRAM_MODULE_CONTRACTS = {
  "site.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [
      PROGRAM_MODULE_CAPABILITY.catalog,
      PROGRAM_MODULE_CAPABILITY.rollingEnrollment
    ]
  },
  "portal.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [PROGRAM_MODULE_CAPABILITY.expressCheckout]
  },
  "staff.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [PROGRAM_MODULE_CAPABILITY.roster]
  }
};
var MODULE_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MODULE_GROUPS = [
  "website",
  "portal",
  "staff",
  "commerce",
  "comms",
  "finance",
  "connect",
  "platform"
];
var PRODUCT_MODULE_IDS = [
  "site.home",
  "site.marketing_pages",
  "site.programs",
  "site.events",
  "site.fundraising",
  "site.retail",
  "site.membership_public",
  "site.signups",
  "site.surveys",
  "site.donate",
  "site.p2p",
  "site.custom_pages",
  "site.blog",
  "portal.family",
  "portal.membership",
  "portal.messages",
  "portal.community",
  "portal.raise",
  "portal.store_card",
  "portal.programs",
  "staff.membership",
  "staff.members",
  "staff.messages",
  "staff.community",
  "staff.events",
  "staff.signups",
  "staff.programs",
  "staff.cms",
  "staff.pages",
  "staff.brand",
  "staff.blog",
  "staff.comms",
  "staff.newsletter",
  "staff.retail",
  "staff.discounts",
  "staff.pos",
  "staff.finance",
  "staff.budget",
  "staff.expenses",
  "staff.timesheets",
  "staff.tax",
  "staff.check_in",
  "staff.directory_print",
  "staff.sms",
  "staff.help",
  "connect.legacyCms",
  "connect.square",
  "connect.square_ach",
  "connect.plaid",
  "connect.gmail",
  "connect.twilio",
  "platform.trial",
  "platform.fleet",
  "rcg.pool",
  "rcg.email_outbound",
  "rcg.roles",
  "rcg.community",
  "rcg.social_extras",
  "br.scheduling",
  "br.invoices",
  "br.crm_pipeline",
  "br.client_portal",
  "af.overview",
  "af.customers",
  "af.users",
  "af.support",
  "af.sms",
  "af.phone",
  "af.chat",
  "af.crm",
  "af.permissions",
  "af.site",
  "af.content",
  "af.jobs",
  "af.review",
  "af.generate",
  "af.canva"
];
var ALL = ["pavilion", "businessrocket", "auraflux"];
var PAVILION = ["pavilion"];
var PAVILION_BR = ["pavilion", "businessrocket"];
var BR = ["businessrocket"];
var AF = ["auraflux"];
var RCG = ["rcg"];
var MODULE_DEFINITIONS = [
  ["site.home", "Public home", "website", PAVILION_BR, "Visitor home and primary landing"],
  ["site.marketing_pages", "Marketing pages", "website", PAVILION_BR, "About, team, contact, legal"],
  ["site.programs", "Programs catalog", "website", PAVILION, "Enrichment and class catalog", ["website", "staff"], void 0, PROGRAM_MODULE_CONTRACTS["site.programs"]],
  ["site.events", "Events", "website", PAVILION_BR, "Public events and staff Events", ["website", "staff"]],
  ["site.fundraising", "Fundraising page", "website", PAVILION, "Public fundraising goals and sponsorships", ["website", "staff"]],
  ["site.retail", "Online store", "commerce", PAVILION, "Catalog, cart, and checkout", ["website", "staff"], ["connect.square"]],
  ["site.membership_public", "Public plans / join", "website", PAVILION_BR, "Public plans and add-ons checkout entry"],
  ["site.signups", "Public sign-up sheets", "website", PAVILION_BR, "Participant sign-up pages", ["website"], ["staff.signups"]],
  ["site.surveys", "Public surveys", "website", PAVILION_BR, "Survey forms and results", ["website", "staff"]],
  ["site.donate", "Donate", "commerce", PAVILION, "Flexible donation checkout", ["website", "portal"], ["connect.square"]],
  ["site.p2p", "Peer-to-peer fundraising", "commerce", PAVILION, "Campaign and personal share pages", ["website", "portal", "staff"], ["site.donate"]],
  ["site.custom_pages", "Custom pages builder", "website", PAVILION_BR, "Section canvas custom pages", ["website", "staff"], ["staff.pages"]],
  ["site.blog", "Public blog", "website", PAVILION_BR, "Public blog index and posts", ["website", "staff"]],
  ["portal.family", "Member portal hub", "portal", PAVILION_BR, "Signed-in home for members"],
  ["portal.membership", "Portal plans & add-ons", "portal", PAVILION_BR, "Plans, add-ons, tiers, and renewals", ["portal", "staff"], ["portal.family"]],
  ["portal.messages", "Portal inbox", "portal", PAVILION_BR, "Member inbox messages", ["portal", "staff"], ["portal.family"]],
  ["portal.community", "Community feed", "portal", PAVILION_BR, "Group activity feed", ["portal", "staff"], ["portal.family"]],
  ["portal.raise", "Portal raise / share links", "portal", PAVILION, "Family peer-to-peer share links", ["portal"], ["site.p2p", "portal.family"]],
  ["portal.store_card", "Store card / prepaid", "portal", PAVILION, "Digital store card load and spend", ["portal"], ["connect.square", "portal.family"]],
  ["portal.programs", "Portal program enroll", "portal", PAVILION, "Enroll and schedule from family login", ["portal"], ["site.programs", "portal.family"], PROGRAM_MODULE_CONTRACTS["portal.programs"]],
  ["staff.membership", "Staff plans & add-ons", "staff", PAVILION_BR, "Manage plans, add-ons, and invites"],
  ["staff.members", "Staff members lookup", "staff", PAVILION_BR, "Account search and act-as"],
  ["staff.messages", "Staff messages", "staff", PAVILION_BR, "Send portal inbox notes"],
  ["staff.community", "Staff community moderate", "staff", PAVILION_BR, "Pin and hide community posts", ["staff"], ["portal.community"]],
  ["staff.events", "Staff events", "staff", PAVILION_BR, "Create and manage events"],
  ["staff.signups", "Staff sign-up sheets", "staff", PAVILION_BR, "Shift and slot sheets"],
  ["staff.programs", "Staff programs", "staff", PAVILION, "Class roster, attendance, and curriculum", ["staff"], void 0, PROGRAM_MODULE_CONTRACTS["staff.programs"]],
  ["staff.cms", "Staff CMS / site settings", "staff", PAVILION_BR, "Page copy, navigation, and site settings", ["staff", "website"]],
  ["staff.pages", "Staff page sections", "staff", PAVILION_BR, "Live section canvas and page list"],
  ["staff.brand", "Staff brand", "staff", ALL, "Logo, colors, and fonts"],
  ["staff.blog", "Staff blog editor", "staff", PAVILION_BR, "Create and publish public posts", ["staff", "website"], ["site.blog"]],
  ["staff.comms", "Staff comms calendar", "comms", PAVILION_BR, "Communications calendar and campaigns"],
  ["staff.newsletter", "Nurture sequences", "comms", PAVILION_BR, "Opt-in welcome and follow-up emails", ["staff"], ["connect.gmail"]],
  ["staff.retail", "Staff retail", "commerce", PAVILION, "Stock, pickups, and retail operations", ["staff"], ["site.retail"]],
  ["staff.discounts", "Discount codes", "commerce", PAVILION_BR, "Named percentage discount codes"],
  ["staff.pos", "In-person POS", "commerce", PAVILION_BR, "Terminal and in-person sales", ["staff"], ["connect.square"]],
  ["staff.finance", "Staff payments", "finance", PAVILION_BR, "Payment list and refunds"],
  ["staff.budget", "Budget", "finance", PAVILION_BR, "Budget lines and bank sync", ["staff"], ["connect.plaid"]],
  ["staff.expenses", "Expenses", "finance", PAVILION_BR, "Reimbursements and expense queue"],
  ["staff.timesheets", "Timesheets", "staff", PAVILION_BR, "Contractor and team hours"],
  ["staff.tax", "Tax form helpers", "finance", PAVILION_BR, "Contractor W-9 and filing worksheets"],
  ["staff.check_in", "Tablet check-in", "staff", PAVILION_BR, "Door or appointment check-in kiosk"],
  ["staff.directory_print", "Printable directory", "staff", PAVILION_BR, "Printable contact directory"],
  ["staff.sms", "Mass SMS", "comms", PAVILION_BR, "Mass text messaging", ["staff"], ["connect.twilio"]],
  ["staff.help", "Staff help", "staff", ALL, "In-app help and knowledge base"],
  ["connect.legacyCms", "legacy CMS connector", "connect", PAVILION, "legacy CMS and members connector"],
  ["connect.square", "Square payments", "connect", PAVILION_BR, "Card checkout and point of sale"],
  ["connect.square_ach", "Square ACH", "connect", PAVILION_BR, "Bank account payment option", ["connect"], ["connect.square"]],
  ["connect.plaid", "Plaid bank sync", "connect", PAVILION_BR, "Bank feed for books"],
  ["connect.gmail", "Gmail send", "connect", ALL, "Workspace Gmail outreach"],
  ["connect.twilio", "Twilio SMS", "connect", PAVILION_BR, "SMS carrier"],
  ["platform.trial", "Shared-stack trial tenancy", "platform", PAVILION, "Host-to-organization trial tenancy"],
  ["platform.fleet", "Platform fleet console", "platform", PAVILION, "Owner console for tenants and health"],
  ["br.scheduling", "Scheduling", "staff", BR, "Appointments and availability", ["website", "portal", "staff"]],
  ["br.invoices", "Invoices", "finance", BR, "Client invoices and pay links", ["portal", "staff"], ["connect.square"]],
  ["br.crm_pipeline", "CRM pipeline", "staff", BR, "Leads and deal stages"],
  ["br.client_portal", "Client portal (legacy light)", "portal", BR, "Legacy light portal for older clients"],
  ["af.overview", "Overview", "staff", AF, "Superadmin overview on app.auraflux.co"],
  ["af.customers", "Customers", "staff", AF, "Accounts in the superadmin. Not a paying-customer list"],
  ["af.users", "All users", "staff", AF, "Users in the superadmin. None are paying customers yet"],
  ["af.support", "Support inbox", "staff", AF, "Superadmin support inbox"],
  ["af.sms", "SMS inbox", "comms", AF, "Superadmin SMS inbox"],
  ["af.phone", "Phone", "comms", AF, "Superadmin phone"],
  ["af.chat", "Chat inbox", "comms", AF, "Superadmin chat inbox"],
  ["af.crm", "CRM", "staff", AF, "Superadmin CRM"],
  ["af.permissions", "Permissions", "staff", AF, "Superadmin permissions"],
  ["af.site", "Site editor", "staff", AF, "Company site editor. Not a customer website builder"],
  ["af.content", "App content", "staff", AF, "App content in the superadmin"],
  ["af.jobs", "All jobs", "staff", AF, "Operator job list"],
  ["af.review", "Review queue", "staff", AF, "Review queue"],
  ["af.generate", "Generate video", "staff", AF, "Video generation"],
  ["af.canva", "Canva images", "staff", AF, "Canva image generation"],
  // PLAT-577: RCG brand Staff desks (owners only). Modules live in @hskrg/rcg.
  ["rcg.pool", "Expert pool", "staff", RCG, "Referral expert pool, imports and verification", ["staff"]],
  ["rcg.email_outbound", "Referral email outbound", "comms", RCG, "Referral email drafts, warmup cap and sends", ["staff"], ["rcg.pool"]],
  ["rcg.roles", "Roles", "staff", RCG, "Open roles and who to refer for them", ["staff"]],
  ["rcg.community", "Community queue", "comms", RCG, "By-hand community posting queue (forums, groups)", ["staff"]],
  ["rcg.social_extras", "Social caps and kits", "staff", RCG, "Referral social caps and Fill kits", ["staff"]]
];
function defaultSurfaces(group) {
  if (group === "website") return ["website"];
  if (group === "portal") return ["portal"];
  if (group === "connect") return ["connect"];
  if (group === "platform") return ["platform"];
  return ["staff"];
}
var MODULE_CATALOG = MODULE_DEFINITIONS.map(
  ([id, label, group, products, summary, surfaces, requires, contract]) => __spreadValues2(__spreadValues2({
    id,
    label,
    group,
    products: [...products],
    summary,
    surfaces: surfaces ? [...surfaces] : defaultSurfaces(group)
  }, requires ? { requires: [...requires] } : {}), contract ? { contract } : {})
);
var MODULE_PRESET_PAVILION_DEMO = {
  id: "pavilion-demo",
  label: "Pavilion demo",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "The Pavilion demo. Not a trial, and not a separate customer set."
};
var CUSTOMER_EXCLUDED_MODULES = ["connect.legacyCms", "platform.fleet"];
var MODULE_PRESET_PAVILION_CUSTOMER = {
  id: "pavilion-customer",
  label: "Pavilion customer",
  product: "pavilion",
  modules: MODULE_PRESET_PAVILION_DEMO.modules.filter(
    (id) => !CUSTOMER_EXCLUDED_MODULES.includes(id)
  ),
  notes: "New Pavilion customer. Everything in the demo except legacy CMS and the owner fleet console."
};
var MODULE_PRESET_DEDICATED_SCHOOL = {
  id: "dedicated-school",
  label: "Dedicated school",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Dedicated hosting for one school customer."
};
var MODULE_PRESET_BR_STARTER = {
  id: "br-starter",
  label: "Business Rocket starter",
  product: "businessrocket",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("businessrocket") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Starter features for a Business Rocket client. Not a trial."
};
var MODULE_PRESET_AF_STARTER = {
  id: "af-starter",
  label: "AuraFlux portal",
  product: "auraflux",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("auraflux") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Video production in the member portal. Not a website builder. Not a trial."
};
var MODULE_PRESET_FLIPPA_LEAD_SITE = {
  id: "flippa-lead-site",
  label: "Flippa: Local Lead Site",
  product: "businessrocket",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.custom_pages",
    "site.blog",
    "site.surveys",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.blog",
    "staff.help",
    "staff.members",
    "connect.gmail"
  ],
  notes: "App A1. Visitor site only. No member portal, trades, or school modules. Live deploy on a fresh domain."
};
var MODULE_PRESET_FLIPPA_TRADES_OS = {
  id: "flippa-trades-os",
  label: "Flippa: Field Service OS",
  product: "businessrocket",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.custom_pages",
    "site.surveys",
    "br.client_portal",
    "br.scheduling",
    "br.invoices",
    "br.crm_pipeline",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.members",
    "staff.finance",
    "staff.sms",
    "staff.check_in",
    "staff.help",
    "connect.square",
    "connect.gmail",
    "connect.twilio"
  ],
  notes: "App A2 (first Flippa listing). Site + client portal + Staff trades. No school family portal, programs, or P2P."
};
var MODULE_PRESET_FLIPPA_MEMBERSHIP = {
  id: "flippa-membership",
  label: "Flippa: Membership Portal",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.membership_public",
    "site.custom_pages",
    "portal.family",
    "portal.membership",
    "portal.messages",
    "staff.membership",
    "staff.members",
    "staff.messages",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A3. Membership site + family portal + Staff members. Club / association OS."
};
var MODULE_PRESET_FLIPPA_PROGRAMS = {
  id: "flippa-programs",
  label: "Flippa: Programs & Enrichment",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.programs",
    "site.custom_pages",
    "portal.family",
    "portal.programs",
    "staff.programs",
    "staff.timesheets",
    "staff.members",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A4. Programs catalog + portal enroll + Staff programs / timesheets."
};
var MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER = {
  id: "flippa-events-volunteer",
  label: "Flippa: Events & Volunteer",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.events",
    "site.signups",
    "site.custom_pages",
    "staff.events",
    "staff.signups",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.gmail"
  ],
  notes: "App A5. Events, public sign-up sheets, and Staff ops. Booster / nonprofit event desk."
};
var MODULE_PRESET_FLIPPA_RETAIL = {
  id: "flippa-retail",
  label: "Marketplace: Retail / Store",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.retail",
    "site.custom_pages",
    "portal.family",
    "portal.store_card",
    "staff.retail",
    "staff.pos",
    "staff.discounts",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A6. Online store, POS, discounts, and portal store card."
};
var MODULE_PRESET_FLIPPA_FUNDRAISING = {
  id: "flippa-fundraising",
  label: "Flippa: Fundraising",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.fundraising",
    "site.donate",
    "site.p2p",
    "site.custom_pages",
    "portal.family",
    "portal.raise",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.finance",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A7. Fundraising page, donate, P2P, and portal raise links."
};
var MODULE_PRESET_FLIPPA_SCHOOL_FULL = {
  id: "flippa-school-full",
  label: "Flippa: School / PTO Full Stack",
  product: "pavilion",
  modules: [...MODULE_PRESET_PAVILION_CUSTOMER.modules],
  notes: "App A8. Full pavilion-customer three surfaces (no legacy CMS, no fleet). Highest Flippa ask."
};
var MODULE_PRESET_CEDAR_GROVE = {
  id: "cedar-grove",
  label: "Cedar Grove (community portal)",
  product: "pavilion",
  modules: [...MODULE_PRESET_FLIPPA_SCHOOL_FULL.modules],
  brandPackSlug: "cedar-grove",
  notes: "Clones the Cedar Grove baseline: pages, copy, role cards, and modules. Your organization name replaces Cedar Grove."
};
var MODULE_PRESET_FIELDLANE = {
  id: "fieldlane",
  label: "Fieldlane (field service)",
  product: "businessrocket",
  modules: [...MODULE_PRESET_FLIPPA_TRADES_OS.modules],
  brandPackSlug: "fieldlane",
  notes: "Clones the Fieldlane baseline: pages, copy, role cards, and modules. Your business name replaces Fieldlane."
};
var LISTING_BASELINE_PRESETS = [
  MODULE_PRESET_CEDAR_GROVE,
  MODULE_PRESET_FIELDLANE
];
var FLIPPA_MARKETPLACE_PRESETS = [
  MODULE_PRESET_FLIPPA_LEAD_SITE,
  MODULE_PRESET_FLIPPA_TRADES_OS,
  MODULE_PRESET_FLIPPA_MEMBERSHIP,
  MODULE_PRESET_FLIPPA_PROGRAMS,
  MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER,
  MODULE_PRESET_FLIPPA_RETAIL,
  MODULE_PRESET_FLIPPA_FUNDRAISING,
  MODULE_PRESET_FLIPPA_SCHOOL_FULL
];
var MODULE_PRESETS = [
  MODULE_PRESET_PAVILION_DEMO,
  MODULE_PRESET_PAVILION_CUSTOMER,
  MODULE_PRESET_DEDICATED_SCHOOL,
  MODULE_PRESET_BR_STARTER,
  MODULE_PRESET_AF_STARTER,
  ...FLIPPA_MARKETPLACE_PRESETS,
  ...LISTING_BASELINE_PRESETS
];
var productSet = new Set(MODULE_PRODUCTS);
var moduleSet = new Set(PRODUCT_MODULE_IDS);
var groupSet = new Set(MODULE_GROUPS);
var BLOG_TITLE_BENEFIT_VERBS = ["Simplify", "Build", "Streamline", "Migrate"];
var BRIEF_IMPERATIVES = [
  "show",
  "demo",
  "demonstrate",
  "showcase",
  "teach",
  "highlight",
  "explain",
  "illustrate",
  "emphasize",
  "emphasise",
  "discuss",
  "describe",
  "educate"
];
var BRIEF_PAIN_LEADS = ["worrying", "struggling", "dealing", "inconvenient"];
var BRIEF_LEAD_RE = new RegExp(`^(?:${[...BRIEF_IMPERATIVES, ...BRIEF_PAIN_LEADS].join("|")})\\b`, "i");
var BENEFIT_VERB_RE = new RegExp(`^(?:${BLOG_TITLE_BENEFIT_VERBS.join("|")})\\b`);
var STORE_KEY = /* @__PURE__ */ Symbol.for("@hskrg/contracts/client-orgs");
function store() {
  const g = globalThis;
  let s = g[STORE_KEY];
  if (!s) {
    s = { config: { orgs: [], reservedDomainRoots: [] }, listeners: /* @__PURE__ */ new Set() };
    g[STORE_KEY] = s;
  }
  return s;
}
function cleanId(value) {
  return String(value || "").replace(/^www\./i, "").trim().toLowerCase();
}
function cleanProfile(p) {
  return __spreadProps2(__spreadValues2({}, p), {
    id: cleanId(p.id),
    aliases: (p.aliases || []).map(cleanId).filter(Boolean),
    aliasFragments: (p.aliasFragments || []).map(cleanId).filter(Boolean),
    bufferWorkspaces: (p.bufferWorkspaces || []).map(cleanId).filter(Boolean)
  });
}
function configuredClientOrgs() {
  return store().config.orgs;
}
function onClientOrgsChange(listener) {
  store().listeners.add(listener);
}
function resolveClientOrgs(clients) {
  return clients ? clients.map(cleanProfile) : configuredClientOrgs();
}
var GSC_STALE_DAYS = 4;
var GA4_STALE_DAYS = 2;
var ADS_STALE_DAYS = 2;
function def(label, unit, direction, desk, source, staleDays, window) {
  return { label, unit, direction, desk, source, staleDays, window };
}
var KPI_METRICS = {
  "seo.health_open": def("Open SEO health issues", "count", "down", "seo", "internal", null, "snapshot"),
  "seo.money_urls_indexed_pct": def("Money URLs indexed", "pct", "up", "seo", "gsc", GSC_STALE_DAYS, "snapshot"),
  "seo.organic_clicks": def("Organic clicks", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
  "seo.organic_impressions": def("Organic impressions", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
  "seo.organic_sessions": def("Organic sessions", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.posts_published": def("Blog posts published", "count", "up", "seo", "internal", null, "day"),
  "seo.referring_domains": def("Referring domains", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.top10_keywords": def("Top 10 keywords", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.keyword_briefs": def("Keyword briefs", "count", "up", "seo", "internal", null, "day"),
  "seo.fixes_applied": def("SEO fixes applied", "count", "up", "seo", "internal", null, "day"),
  "seo.backlink_wins": def("Backlink wins", "count", "up", "seo", "internal", null, "day"),
  "social.posts_published": def("Social posts published", "count", "up", "social", "internal", null, "day"),
  "ads.leads": def("Ads leads", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "outbound.replies": def("Outbound replies", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.emails_sent": def("Outbound emails sent", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.calls_made": def("Outbound calls made", "count", "up", "outbound", "outbound", null, "day")
};
var EXTRA_METRICS = {
  "funnel.opt_ins": def("Opt-ins", "count", "up", "funnel", "crm", null, "day"),
  "funnel.opt_ins_week7": def("Opt-ins (7d)", "count", "up", "funnel", "crm", null, "week7"),
  // PLAT-823: the 7-day totals brands used to send in the day fields of the same names.
  "seo.posts_published_week7": def("Blog posts published (7d)", "count", "up", "seo", "internal", null, "week7"),
  "social.posts_published_week7": def("Social posts published (7d)", "count", "up", "social", "internal", null, "week7"),
  "seo.keyword_briefs_week7": def("Keyword briefs (7d)", "count", "up", "seo", "internal", null, "week7"),
  "seo.fixes_applied_week7": def("SEO fixes applied (7d)", "count", "up", "seo", "internal", null, "week7"),
  "ads.leads_week7": def("Ads leads (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "sales.orders": def("Paid orders", "count", "up", "sales", "crm", null, "day"),
  // PLAT-624: GA4 sessions by channel (AI assistants is its own channel) and AI assistant referrals.
  "seo.sessions": def("Site sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.key_events": def("Key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.ai_sessions": def("AI assistant sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.ai_key_events": def("AI assistant key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.pageviews_day": def("Blog pageviews", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.pageviews_week7": def("Blog pageviews (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.users_day": def("Blog users", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.users_week7": def("Blog users (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.avg_engagement_sec": def("Blog avg engagement", "seconds", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.engagement_rate": def("Blog engagement rate", "ratio", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.scroll90_pct": def("Blog 90% scroll", "pct", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.cta_clicks": def("Blog CTA clicks", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.conversions": def("Blog conversions", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.gsc_clicks": def("Blog search clicks", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.gsc_impressions": def("Blog search impressions", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.gsc_avg_position": def("Blog avg search position", "position", "down", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.posts_published_day": def("Blog posts published (day)", "count", "up", "blog", "internal", null, "day"),
  "outbound.target_per_weekday": def("Outbound weekday target", "count", "neutral", "outbound", "outbound", null, "day"),
  "outbound.sent_day": def("Outbound sequence sends", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.sent_week7": def("Outbound sequence sends (7d)", "count", "up", "outbound", "outbound", null, "week7"),
  "ads.spend": def("Ads spend", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.clicks": def("Ads clicks", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversions": def("Ads conversions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.impressions": def("Ads impressions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.daily_budget": def("Ads daily budget", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.pacing_pct": def("Ads budget pacing", "pct", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.ctr": def("Ads CTR", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpc": def("Ads CPC", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpm": def("Ads CPM", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversion_rate": def("Ads conversion rate", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpa": def("Ads CPA", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversion_value": def("Ads conversion value", "usd", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.roas": def("Ads ROAS", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.frequency": def("Ads frequency", "ratio", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.reach": def("Ads reach", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.spend_week7": def("Ads spend (7d)", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.clicks_week7": def("Ads clicks (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.conversions_week7": def("Ads conversions (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.meta_spend_week7": def("Meta Ads spend (7d)", "usd", "neutral", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "ads.meta_clicks_week7": def("Meta Ads clicks (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "ads.meta_leads_week7": def("Meta Ads leads (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "nurture.sends_day": def("Nurture sends", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.delivery_rate": def("Nurture delivery rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.hard_bounces": def("Nurture hard bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.soft_bounces": def("Nurture soft bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.unique_opens": def("Nurture unique opens", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.open_rate": def("Nurture open rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.unique_clicks": def("Nurture unique clicks", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.ctr": def("Nurture CTR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.ctor": def("Nurture CTOR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.conversions": def("Nurture conversions", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.conversion_rate": def("Nurture conversion rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.attributed_revenue": def("Nurture attributed revenue", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.revenue_per_recipient": def("Nurture revenue per recipient", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.median_optin_to_conversion_hours": def("Median opt-in to conversion", "hours", "down", "nurture", "nurture", null, "day"),
  "nurture.unsubscribe_rate": def("Nurture unsubscribe rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.spam_complaint_rate": def("Nurture spam complaint rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.sends_week7": def("Nurture sends (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.opens_week7": def("Nurture opens (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.clicks_week7": def("Nurture clicks (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "meta.page_views_week7": def("Facebook page views (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_unique_week7": def("Facebook unique viewers (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_engagements_week7": def("Facebook engagements (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_views_prior": def("Facebook page views (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.page_unique_prior": def("Facebook unique viewers (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.page_engagements_prior": def("Facebook engagements (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.ig_reach_week7": def("Instagram reach (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.ig_reach_prior": def("Instagram reach (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.ig_media": def("Instagram media posted", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.ig_engagement": def("Instagram engagement", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "social_desk.scheduled": def("Social scheduled", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.drafts": def("Social drafts", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.published_day": def("Social published (day)", "count", "up", "social", "internal", null, "day"),
  "social_desk.next7": def("Social queued next 7d", "count", "up", "social", "internal", null, "snapshot"),
  "social_desk.open_slots": def("Social open slots", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.awaiting_ok": def("Social awaiting approval", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.failed": def("Social failed posts", "count", "down", "social", "internal", null, "snapshot"),
  // PLAT-570 (PLAT-468 S13): YouTube and CRM leads, brand-level first.
  // Views and watch time are what the brand's slice already reads for its YouTube row (the digest's
  // social block); subscribers is the channel's lifetime count (YouTube Data API channels.list,
  // youtube.readonly) when a slice reports it. Watch time is not in the Data API: it is reported
  // only where the brand's existing YouTube pull already has it.
  "youtube.views_day": def("YouTube views", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_day": def("YouTube watch minutes", "count", "up", "social", "youtube", null, "day"),
  "youtube.views_week7": def("YouTube views (7d)", "count", "up", "social", "youtube", null, "week7"),
  "youtube.subscribers": def("YouTube subscribers", "count", "up", "social", "youtube", null, "snapshot"),
  // PLAT-570 (S13 part 2): the rest of the same YouTube row (BR's existing YouTube Analytics pull
  // already reads likes, comments and shares for the day and the 7 days). No new API call.
  "youtube.likes_day": def("YouTube likes", "count", "up", "social", "youtube", null, "day"),
  "youtube.comments_day": def("YouTube comments", "count", "up", "social", "youtube", null, "day"),
  "youtube.shares_day": def("YouTube shares", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_week7": def("YouTube watch minutes (7d)", "count", "up", "social", "youtube", null, "week7"),
  // New lead records in the brand's own CRM store that day (not opt-ins, not ad leads).
  "crm.leads_day": def("CRM leads", "count", "up", "funnel", "crm", null, "day")
};
var METRICS = __spreadValues2(__spreadValues2({}, KPI_METRICS), EXTRA_METRICS);
var METRIC_IDS = Object.keys(METRICS);
var BANNED_MARKETING_PHRASES = [
  "Delve",
  "Game-changer",
  "Unleash",
  "In today's fast-paced world",
  "Unlock your potential"
];
var HOUSE_STYLE_SYSTEM_LINES = [
  "Write like a sharp founder emailing a peer. Direct, conversational, specific. Not a corporate marketing department.",
  "Never use em dashes or en dashes.",
  "Never invent statistics, prices, case studies, awards, client names, guarantees, dates, quotes, or offers that are not in the brand facts or kit you were given.",
  `Banned words and phrases: ${BANNED_MARKETING_PHRASES.join(", ")}, and passive academic filler.`,
  "No keyword stuffing. Prefer semantic variety after the required search-phrase placements (when a search phrase applies)."
];
var BANNED_RE = new RegExp(
  `\\b(${BANNED_MARKETING_PHRASES.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi"
);
var BR_DEMO_URL = "https://homeservicesportal.com";
var PAV_DEMO_URL = "https://communityboardhq.com";
var BR_DEMO_LINE = `Here's an example of what your new website could look like: ${BR_DEMO_URL}`;
var PAV_DEMO_LINE = `Here's an example of what your new website could look like: ${PAV_DEMO_URL}`;
var BR_COLD_BODY = `Hi {{first_name|there}},

I noticed {{company|your shop}} has been growing. Congrats.

Scaling this fast usually means the team is stuck in group texts, repetitive ops, or manual follow-up.

Business Rocket gives NoVA trade shops Public, Client, and Staff surfaces so dispatch and customer updates stop living in messy threads. Your crew stays on high-value jobs instead of chasing texts.

${BR_DEMO_LINE}

Are dispatch and customer updates still living in group texts?

Best,
{{sender_name|Rob}}`;
var AF_COLD_BODY = `Hi {{first_name|there}},

AuraFlux Peaks turns viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}.

You can try it free for 7 days. No card. If it does not save your team time that week, you walk away.

Reply yes to this email and I will send you the sign-up. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

AuraFlux Peaks handles the clip and publish path. Try it on {{company|your channel}} free for 7 days. No card, no charge.

Reply yes if you want in. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY = `Hi {{first_name|there}},

We are opening a small set of free 7-day AuraFlux Peaks trials while we finish production testing. No card. No charge for those 7 days.

You get Peaks: turn viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}. If it clearly saves your team time that week, you keep going. If not, you walk away.

Reply yes to this email and I will send you the sign-up this week. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

We are not selling hard yet. We want a few real channels on AuraFlux Peaks free for 7 days so we can finish testing with live workflows. No card, no charge.

Reply yes if you want a free 7-day trial for {{company|your channel}}. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var OP_COLD_BODY = `Hi {{first_name|there}},

When a PTO or PTA board turns over, files, forms, and parent pages often scatter across personal drives and last year's tools.

Pavilion gives {{company|your school community}} a white-labeled site, member portal, and Staff workspace that stay with the school brand. History and sign-ups survive the June transition.

Whether you are launching a new board year or replacing a patchwork of tools, we keep parents and officers on one surface.

${PAV_DEMO_LINE}

Mind if I send a short PDF on how boards keep continuity without looking like an outside vendor?

Best,
{{sender_name|Rob}}`;
var BR_BACKLINK_BODY = `Hi {{first_name|there}},

I am with Business Rocket, helping {{client_brand|our brand}} with a small editorial exchange. {{company|Your site}} covers NoVA home services and local ops in a way that fits.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our local trade ops page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|NoVA trade ops case study}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var OP_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} reaches parents and school communities that care about board continuity and fundraiser ops.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Officer Continuity Playbook page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Officer Continuity Playbook}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var AF_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} covers clipping, streaming growth, or creator ops. That is a fit for a small editorial exchange around Peaks.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Peaks resource page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Peaks vs timeline editors}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var AF_DESIGN_PARTNER_STARTER_ID = "af-peaks-trial";
var OUTBOUND_COLD_STARTERS = {
  businessrocket: [
    {
      id: "br-ops-pdf",
      label: "Ops question (customer)",
      intent: "customer",
      variants: [
        {
          subject: "Ideas for {{company|your shop}}'s operations",
          body: BR_COLD_BODY
        },
        {
          subject: "Quick ops question for {{first_name|you}}",
          body: BR_COLD_BODY
        }
      ]
    },
    {
      id: "br-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: BR_BACKLINK_BODY
        },
        {
          subject: "Link swap idea for {{company|your page}}",
          body: BR_BACKLINK_BODY
        }
      ]
    }
  ],
  auraflux: [
    {
      id: "af-creator-trial",
      label: "Free 7-day Peaks trial (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7 days on {{company|your}} Peaks workflow",
          body: AF_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial for {{company|your channel}}",
          body: AF_COLD_BODY_B
        }
      ]
    },
    {
      // PLAT-714: campaign "Creators Peaks free trial Nov 2026" (cmp_j3MSKA2GKO0n). Id kept so that
      // campaign keeps working; same 7-day, free, no-card offer as af-creator-trial.
      id: AF_DESIGN_PARTNER_STARTER_ID,
      label: "Free 7-day Peaks trial, testing pitch (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7-day Peaks trial for {{company|your}} workflow",
          body: AF_DP_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial, no card, for {{company|your channel}}",
          body: AF_DP_COLD_BODY_B
        }
      ]
    },
    {
      id: "af-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: AF_BACKLINK_BODY
        },
        {
          subject: "Peaks resource cite for {{company|your page}}",
          body: AF_BACKLINK_BODY
        }
      ]
    }
  ],
  pavilion: [
    {
      id: "op-board-pdf",
      label: "Board continuity PDF ask (customer)",
      intent: "customer",
      variants: [
        {
          subject: "Continuity for {{company|your school}}'s board year",
          body: OP_COLD_BODY
        },
        {
          subject: "Keeping {{company|your school}}'s parent site with the board",
          body: OP_COLD_BODY
        }
      ]
    },
    {
      id: "op-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: OP_BACKLINK_BODY
        },
        {
          subject: "Continuity resource cite for {{company|your page}}",
          body: OP_BACKLINK_BODY
        }
      ]
    }
  ]
};
var PAV_FU_DEFAULT = `Hi {{first_name|there}},

I know running the parent board keeps you buried, so I will keep this brief.

Did you get a chance to look over the continuity note for {{company|your school}}? It covers how files, forms, and the parent site stay with the board when officers change.

If you have 60 seconds, is that something your board would want this term? A simple yes or no is fine.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_FU_ENGAGED = `Hi {{first_name|there}},

I will keep this even shorter.

Is board continuity still on the list for {{company|your school}} this year? I can send the short playbook if that would help the officers.

A one-word reply works.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_BYE = `Hi {{first_name|there}},

I have not heard back, so I am assuming your calendar is packed or the timing is not right for {{company|your school}} right now.

I am closing this thread so I do not clutter your inbox.

If things open up later and you want to revisit how we help parent groups keep board continuity, you can reach me here.

Thanks for everything you do for the local school community.

Best,
{{sender_name|Rob}}`;
var BR_FU_DEFAULT = `Hi {{first_name|there}},

Following up on my last note. I know you're likely on a job site right now.

Business Rocket keeps dispatch, job updates and customer messages in one place, so your crew isn't chasing group texts and customers get updates without having to call.

Worth a quick look? Reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_FU_ENGAGED = `Hi {{first_name|there}},

Circling back once on dispatch at {{company|your shop}}.

When job updates and customer messages live in one place, the office stops relaying texts and customers stop calling to ask where the crew is.

If that would help, reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_BYE = `Hi {{first_name|there}},

I'll stop checking in for now. It sounds like the timing isn't right.

If dispatch and customer updates start piling up in group texts again, reply here and I'll send a quick walkthrough of Business Rocket.

Take care out there,
{{sender_name|Rob}}`;
var AF_FU_DEFAULT = `Hey {{first_name|there}},

Quick bump. The free 7-day Peaks trial is still open for {{company|your channel}} this week.

No card up front. You try the clip and publish path. Keep going only if it earns its keep.

Reply yes and I will send it over. No site link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_FU_ENGAGED = `Hey {{first_name|there}},

Saw my last note may have landed mid-edit week.

Still happy to set {{company|your channel}} up with a free 7-day AuraFlux Peaks trial. No card. Reply yes and I set you up. No checkout or pricing page in this thread.

Peace,
{{sender_name|Rob}}`;
var AF_BYE = `Hey {{first_name|there}},

I am closing the free 7-day Peaks invite for {{company|your channel}} so I do not jam your notifications.

If timing opens up later and you want to try AuraFlux free for 7 days with no card, reply here and I will send it over.

Keep crushing the edits.

Best,
{{sender_name|Rob}}`;
var OUTBOUND_BRAND_SEQUENCES = {
  pavilion: {
    brand: "pavilion",
    label: "PTO board cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 8, endHour: 21, days: [1, 2, 3, 4, 5] },
    followUpDelayDays: 3,
    goodbyeDelayDays: 8,
    steps: [
      {
        id: "pav-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.pavilion[0].variants
      },
      {
        id: "pav-fu",
        delayDays: 3,
        variants: [
          { subject: "Quick question on continuity for {{company|your school}}", body: PAV_FU_DEFAULT },
          { subject: "One question on the continuity playbook", body: PAV_FU_ENGAGED }
        ]
      },
      {
        id: "pav-bye",
        delayDays: 8,
        variants: [{ subject: "Closing this loop on {{company|your school}}", body: PAV_BYE }]
      }
    ]
  },
  businessrocket: {
    brand: "businessrocket",
    label: "Trade shop cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 6, endHour: 18, days: [1, 2, 3, 4, 5, 6] },
    followUpDelayDays: 4,
    goodbyeDelayDays: 7,
    steps: [
      {
        id: "br-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.businessrocket[0].variants
      },
      {
        id: "br-fu",
        delayDays: 4,
        variants: [
          { subject: "Following up: dispatch at {{company|your shop}}", body: BR_FU_DEFAULT },
          { subject: "One place for dispatch and customer updates", body: BR_FU_ENGAGED }
        ]
      },
      {
        id: "br-bye",
        delayDays: 7,
        variants: [{ subject: "Closing the loop", body: BR_BYE }]
      }
    ]
  },
  auraflux: {
    brand: "auraflux",
    label: "Creator free-trial cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 13, endHour: 16, days: [1, 2, 3, 4] },
    followUpDelayDays: 2,
    goodbyeDelayDays: 5,
    steps: [
      {
        id: "af-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.auraflux[0].variants
      },
      {
        id: "af-fu",
        delayDays: 2,
        variants: [
          { subject: "Free 7-day trial still open for {{company|your channel}}", body: AF_FU_DEFAULT },
          { subject: "Your free Peaks trial is still open", body: AF_FU_ENGAGED }
        ]
      },
      {
        id: "af-bye",
        delayDays: 5,
        variants: [{ subject: "Closing the free trial invite for {{company|your channel}}", body: AF_BYE }]
      }
    ]
  }
};
var MARKETING_BRAND_ORG_IDS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MARKETING_BRAND_LABELS = {
  pavilion: "Pavilion",
  businessrocket: "Business Rocket",
  auraflux: "AuraFlux",
  rcg: "RCG"
};
function scorecardClients(clients) {
  return resolveClientOrgs(clients).filter((p) => p.scorecard !== false);
}
function marketingOrgIds(clients) {
  const ids = [...MARKETING_BRAND_ORG_IDS];
  for (const p of scorecardClients(clients)) if (!ids.includes(p.id)) ids.push(p.id);
  return ids;
}
function marketingOrgLabel(orgId, clients) {
  var _a;
  const brand = MARKETING_BRAND_LABELS[orgId];
  if (brand) return brand;
  return ((_a = resolveClientOrgs(clients).find((p) => p.id === orgId)) == null ? void 0 : _a.label) || orgId;
}
var MARKETING_ORG_IDS = marketingOrgIds();
var MARKETING_ORG_LABELS = __spreadValues2({}, MARKETING_BRAND_LABELS);
function syncMarketingOrgs() {
  const ids = MARKETING_ORG_IDS;
  ids.splice(0, ids.length, ...marketingOrgIds());
  for (const key of Object.keys(MARKETING_ORG_LABELS)) delete MARKETING_ORG_LABELS[key];
  for (const id of ids) MARKETING_ORG_LABELS[id] = marketingOrgLabel(id);
}
syncMarketingOrgs();
onClientOrgsChange(syncMarketingOrgs);
var ORDER_PRODUCTS = ["pavilion", "businessrocket"];
var labelPattern = new RegExp("^(?!-)[a-z0-9-]{1,63}(?<!-)$");
var ORDER_BILLING_EVENTS = [
  "payment_failed",
  "payment_recovered",
  "cancelled",
  "reactivated"
];
var productSet2 = new Set(ORDER_PRODUCTS);
var eventSet = new Set(ORDER_BILLING_EVENTS);
var AF_LONG_FORM_MIN_SECONDS = 20 * 60;
var AF_TWITCH_AVG_STREAM_MIN_SECONDS = 60 * 60;
var NOVA_PROSPECT_COUNTIES = ["Loudoun", "Fairfax", "Prince William"];
var MIDATLANTIC_PROSPECT_COUNTIES = [
  ...NOVA_PROSPECT_COUNTIES,
  "Arlington",
  "Alexandria",
  "Fauquier",
  "Stafford",
  "Spotsylvania",
  "Fredericksburg",
  "Hanover",
  "Henrico",
  "Chesterfield",
  "Richmond",
  "James City",
  "York",
  "Hampton",
  "Newport News",
  "Norfolk",
  "Virginia Beach",
  "Chesapeake",
  "Portsmouth",
  "Suffolk",
  "Montgomery",
  "Prince George",
  "Prince George's",
  "Howard",
  "Anne Arundel",
  "Baltimore",
  "Frederick",
  "Carroll",
  "Harford",
  "Charles",
  "Calvert",
  "St. Mary",
  "St. Mary's"
];
var SITE_BUILDER_LABEL = String.fromCharCode(119, 105, 120);
var PAVILION_JUNK_EMAIL = new RegExp(
  `@(mystore\\.com|example\\.(com|org)|email\\.com|sentry\\.io|${SITE_BUILDER_LABEL}press\\.com|godaddysites\\.com|squareup\\.com|parentsquare\\.com|google\\.com|googlemail\\.com|gstatic\\.com|${SITE_BUILDER_LABEL}\\.com|squarespace\\.com|canonical\\.com|wordpress\\.com)$`,
  "i"
);
var NOISE_DOMAINS = [
  "example.com",
  "example.org",
  "domain.com",
  "email.com",
  "yourdomain.com",
  "sentry.io",
  `sentry-next.${SITE_BUILDER_LABEL}press.com`,
  `${SITE_BUILDER_LABEL}press.com`,
  `${SITE_BUILDER_LABEL}.com`,
  "squarespace.com",
  "godaddy.com",
  "schoolmessenger.com",
  "finalsite.com",
  "edlio.com",
  "blackboard.com"
];
var SEO_FIX_CODE_CHANGE_ISSUE_IDS = [
  "css_broken",
  "js_broken",
  "page_has_broken_resource",
  "image_broken",
  "slow_page",
  "page_5xx",
  "crawl_blocked"
];
var CODE_CHANGE_SET = new Set(SEO_FIX_CODE_CHANGE_ISSUE_IDS);
var ENTERPRISE_ROLES = Object.freeze({
  CUSTOMER: "customer",
  STAFF: "staff",
  SUPERADMIN: "superadmin"
});
var ENTERPRISE_ROLE_LEVEL = Object.freeze({
  customer: 1,
  staff: 2,
  superadmin: 3
});
var BRAND_STAFF_ALLOWLIST_SOURCE = Object.freeze({
  pavilion: {
    summary: "Better Auth Staff session + StaffRoles / platform_owners; company domain @onpavilion.com (and holdco @hskrg.com for break-glass).",
    domains: ["onpavilion.com", "hskrg.com"],
    envHints: [],
    stores: ["staff_roles / StaffRoles", "platform_owners"]
  },
  businessrocket: {
    summary: "Portal Staff session + isStaffEmail: STAFF_EMAIL_DOMAINS (default businessrocket.ai) or @hskrg.com, then staff_roles.active (missing row still allowed for domain match).",
    domains: ["businessrocket.ai", "hskrg.com"],
    envHints: ["STAFF_EMAIL_DOMAINS"],
    stores: ["staff_roles"]
  },
  auraflux: {
    summary: "user_profiles.role staff|superadmin, or @auraflux.co / @hskrg.com, or AURAFLUX_STAFF_EMAILS; Superadmin emails forced to superadmin only.",
    domains: ["auraflux.co", "hskrg.com"],
    envHints: ["AURAFLUX_STAFF_EMAILS", "AURAFLUX_SUPERADMIN_EMAILS (overrides Superadmin list only)"],
    stores: ["user_profiles.role"]
  },
  rcg: {
    summary: "Owners only (PLAT-577): RCG_STAFF_OWNERS in robertcgregory lib/staff/rcg-brand.ts, Google sign-in; holdco operators land only when listed there.",
    domains: ["robertcgregory.com", "hskrg.com"],
    envHints: [],
    stores: ["RCG_STAFF_OWNERS (code list)"]
  }
});

// src/creative-specs.ts
var MB = 1024 * 1024;
var GB = 1024 * MB;
var SHORT_FORM_SAFE_ZONE = {
  top: 0.125,
  bottom: 0.34,
  left: 0.11,
  right: 0.28,
  note: "Ads-template figures (TikTok In-Feed, Meta Reels). Organic help publishes no pixels."
};
var FEED_SAFE_ZONE = { top: 0.04, bottom: 0.04, left: 0.04, right: 0.04, note: "HOUSE edge inset." };
var GBP_SQUARE_SAFE_ZONE = {
  top: 0.125,
  bottom: 0.125,
  left: 0.04,
  right: 0.04,
  note: "HOUSE centered 4:3 box (a 1:1 to 4:3 center crop removes 12.5% top and bottom). Live crop unconfirmed."
};
var HOUSE_SHORT = { minDurationSec: 25, maxDurationSec: 62 };
var HOUSE_LONG = { minDurationSec: 55, maxDurationSec: 95 };
var VERTICAL_720_FALLBACK = { width: 720, height: 1280, note: "720x1280 OOM fallback (video/layout.ts)" };
var CREATIVE_PRESETS = [
  {
    id: "tiktok-video",
    label: "TikTok video",
    channel: "tiktok",
    formats: ["short", "reel"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://developers.tiktok.com/docs/en/content-posting-api-media-transfer-guide
    mimes: ["video/mp4", "video/quicktime", "video/webm"],
    caps: { maxBytes: 4 * GB, minWidth: 360, minHeight: 360, maxSide: 4096, minFps: 23, maxFps: 60, maxDurationSec: 600 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "TikTok Content Posting API media guide. 1080x1920 is the usual full-screen target, not a cited organic rule."
  },
  {
    id: "instagram-reel",
    label: "Instagram Reel",
    channel: "instagram",
    formats: ["reel", "short"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    // https://help.instagram.com/1038071743007909 (min 30 fps, min 720 px)
    mimes: ["video/mp4", "video/quicktime"],
    caps: { maxBytes: 300 * MB, minWidth: 720, maxWidth: 1920, minFps: 23, maxFps: 60, minDurationSec: 3, maxDurationSec: 900 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "Instagram Graph API Reels: MP4/MOV, 3s to 15 min, 300 MB, max width 1920."
  },
  {
    id: "instagram-story-video",
    label: "Instagram Story video",
    channel: "instagram",
    formats: ["story"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    mimes: ["video/mp4", "video/quicktime"],
    caps: { maxBytes: 100 * MB, maxWidth: 1920, minDurationSec: 3, maxDurationSec: 60 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "Instagram Graph API Stories video: 3 to 60s, 100 MB, max width 1920."
  },
  {
    id: "instagram-story-image",
    label: "Instagram Story image",
    channel: "instagram",
    formats: ["story"],
    kind: "image",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    mimes: ["image/jpeg"],
    caps: { maxBytes: 8 * MB },
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "Instagram Graph API Stories image: JPEG, 8 MB, 9:16 recommended."
  },
  {
    id: "instagram-feed",
    label: "Instagram feed image",
    channel: "instagram",
    formats: ["feed", "carousel"],
    kind: "image",
    width: 1080,
    height: 1350,
    aspect: "4:5",
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    // JPEG, 8 MB, aspect 4:5 to 1.91:1, width 320 to 1440. PNG is accepted at publish (platform
    // transcodes) but the API documents JPEG, so approve asks for JPEG on new renders.
    mimes: ["image/jpeg", "image/png"],
    caps: { maxBytes: 8 * MB, minWidth: 320, maxWidth: 1440 },
    safeZone: FEED_SAFE_ZONE,
    source: "Instagram Graph API image: JPEG, 8 MB, 4:5 to 1.91:1, width 320 to 1440."
  },
  {
    id: "youtube-short",
    label: "YouTube Short",
    channel: "youtube",
    formats: ["short"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://support.google.com/youtube/answer/15424877 (up to 3 min), /10059070 (1080p app cap)
    mimes: ["video/mp4", "video/quicktime", "video/webm"],
    caps: { maxDurationSec: 180 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "YouTube Shorts: square or vertical, up to 3 min. Shorts player safe pixels are unknown."
  },
  {
    id: "youtube-long",
    label: "YouTube video",
    channel: "youtube",
    formats: ["video", "feed"],
    kind: "video",
    width: 1920,
    height: 1080,
    aspect: "16:9",
    accept: [{ width: 1280, height: 720, note: "1280x720 RAM fallback (official 720p size)" }],
    // https://support.google.com/youtube/answer/6375112 (16:9, 1920x1080 and 1280x720 listed)
    mimes: ["video/mp4", "video/quicktime", "video/webm"],
    caps: {},
    house: HOUSE_LONG,
    safeZone: FEED_SAFE_ZONE,
    source: "YouTube upload: 16:9, 1920x1080 recommended, 1280x720 listed. Max duration not limiting here."
  },
  {
    id: "youtube-thumbnail",
    label: "YouTube thumbnail",
    channel: "youtube",
    // Selected with `thumbnail: true`, not by format.
    formats: ["video"],
    kind: "image",
    width: 1920,
    height: 1080,
    aspect: "16:9",
    accept: [
      { width: 1280, height: 720, note: "official minimum 1280x720 for the Staff check" },
      { width: 1600, height: 900, note: "current 16:9 canvas" }
    ],
    // https://support.google.com/youtube/answer/72431 (JPG/PNG, 50 MB desktop, min width 640)
    // HOUSE: Staff keeps a 2 MB cap (youtube-staff.ts) until storage allows more.
    mimes: ["image/jpeg", "image/png"],
    // Official minimum width 640. The 1280x720 floor is the existing HOUSE Staff check (youtube-staff.ts).
    caps: { maxBytes: 2 * MB, minWidth: 640 },
    safeZone: FEED_SAFE_ZONE,
    source: "YouTube thumbnail: JPG/PNG, 50 MB official, 2 MB HOUSE Staff cap, min width 640 (HOUSE 1280x720)."
  },
  {
    id: "facebook-feed",
    label: "Facebook feed image",
    channel: "facebook",
    formats: ["feed", "carousel"],
    kind: "image",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    accept: [
      { width: 1080, height: 1350, note: "4:5 option (Meta Feed ads recommend 4:5)" },
      { width: 1440, height: 1800, note: "4:5 option at the ads-guide size" }
    ],
    // https://developers.facebook.com/docs/graph-api/reference/page/photos/ (10 MB; PNG under 1 MB recommended)
    mimes: ["image/jpeg", "image/png", "image/gif", "image/bmp", "image/tiff"],
    caps: { maxBytes: 10 * MB },
    safeZone: FEED_SAFE_ZONE,
    source: "Facebook Page photos: JPEG/PNG/GIF/BMP/TIFF, 10 MB. No organic aspect rule; 1:1 and 4:5 both valid."
  },
  {
    id: "linkedin-image",
    label: "LinkedIn image",
    channel: "linkedin",
    formats: ["feed"],
    kind: "image",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    accept: [{ width: 1080, height: 1350, note: "4:5 option" }],
    // https://www.linkedin.com/help/linkedin/answer/a527229 (5 MB, min 552x276, aspect 3:1 to 4:5)
    mimes: ["image/jpeg", "image/png", "image/gif"],
    caps: { maxBytes: 5 * MB, minWidth: 552, minHeight: 276 },
    safeZone: FEED_SAFE_ZONE,
    source: "LinkedIn photo post: 5 MB, min 552x276, aspect 3:1 to 4:5."
  },
  {
    id: "linkedin-link",
    label: "LinkedIn link preview",
    channel: "linkedin",
    formats: ["feed"],
    kind: "image",
    width: 1200,
    height: 627,
    aspect: "1.91:1",
    // https://www.linkedin.com/help/linkedin/answer/a563309 and /a521928 (1.91:1, 1200x627, 5 MB)
    mimes: ["image/jpeg", "image/png"],
    caps: { maxBytes: 5 * MB, minWidth: 200 },
    safeZone: FEED_SAFE_ZONE,
    source: "LinkedIn link preview: 1.91:1 at 1200x627, 5 MB. Used when the post has a linkUrl."
  },
  {
    id: "gbp-photo",
    label: "Google Business photo",
    channel: "google_business",
    formats: ["feed"],
    kind: "image",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    // https://support.google.com/business/answer/6103862 (JPG/PNG, 10 KB to 5 MB, rec 720x720, min 250x250)
    // The posts API publishes no post aspect. A 4:3 crop is observed by third parties, not official.
    mimes: ["image/jpeg", "image/png"],
    // Official hard minimum is 250x250; 720x720 is Google's recommendation (the preset target covers it).
    caps: { maxBytes: 5 * MB, minBytes: 10 * 1024, minWidth: 250, minHeight: 250 },
    safeZone: GBP_SQUARE_SAFE_ZONE,
    source: "Google Business photos: JPG/PNG, 10 KB to 5 MB, min 250x250, 720x720 recommended."
  },
  {
    id: "gbp-photo-4x3",
    label: "Google Business photo (4:3)",
    channel: "google_business",
    formats: ["feed"],
    kind: "image",
    width: 1200,
    height: 900,
    aspect: "4:3",
    // Same official file rules as gbp-photo. 4:3 is the default (SOCIAL_GBP_4X3=0 falls back to 1:1); a 1:1 post letterboxed live.
    mimes: ["image/jpeg", "image/png"],
    caps: { maxBytes: 5 * MB, minBytes: 10 * 1024, minWidth: 250, minHeight: 250 },
    safeZone: FEED_SAFE_ZONE,
    source: "Google Business photos file rules; 4:3 canvas is the default."
  },
  // PLAT-476: listed so Staff can name these types. No official numbers were cited yet, so caps are
  // empty and verified is false. Fill them in only from the platform's own page.
  {
    id: "linkedin-video",
    label: "LinkedIn video (unverified)",
    channel: "linkedin",
    formats: ["video"],
    kind: "video",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    mimes: ["video/mp4"],
    caps: {},
    safeZone: FEED_SAFE_ZONE,
    source: "UNVERIFIED: no LinkedIn page cited yet. 1080x1080 is the HOUSE render target.",
    rendererWired: false,
    verified: false
  },
  {
    id: "facebook-reel",
    label: "Facebook Reel (unverified)",
    channel: "facebook",
    formats: ["reel", "short"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    mimes: ["video/mp4"],
    caps: {},
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "UNVERIFIED: no Facebook Reels publishing page cited yet. 1080x1920 is the HOUSE 9:16 target.",
    rendererWired: false,
    verified: false
  },
  {
    id: "gbp-video",
    label: "Google Business video (unverified)",
    channel: "google_business",
    formats: ["video"],
    kind: "video",
    width: 1920,
    height: 1080,
    aspect: "16:9",
    mimes: ["video/mp4"],
    caps: {},
    safeZone: FEED_SAFE_ZONE,
    source: "UNVERIFIED: no Google Business video page cited yet. 16:9 1920x1080 is the HOUSE target.",
    rendererWired: false,
    verified: false
  }
];

// ../brand-kit/src/known.ts
var HOUSE_TONE = "Plain words. No em or en dashes. Answer first. No invented stats or offers.";
var COMPANY_BRAND_INTAKES = {
  pavilion: {
    brandName: "Pavilion",
    websiteUrl: "https://onpavilion.com",
    pitch: [
      "Operating system for PTOs, Booster Clubs, and School Organizations.",
      "One build gives a school group its public site, a family login for parents, and Staff for volunteers.",
      "$2,000 to build. $75/mo care."
    ].join("\n"),
    competitors: [
      { name: "MemberHub", url: "https://www.memberhub.com" },
      { name: "Membership Toolkit", url: "https://www.membershiptoolkit.com" },
      { name: "Givebacks", url: "https://www.givebacks.com" }
    ],
    vibePreset: "Warm & Community-led",
    vibeNotes: HOUSE_TONE
  },
  businessrocket: {
    brandName: "Business Rocket",
    websiteUrl: "https://businessrocket.ai",
    pitch: [
      "Custom 3-surface web systems: public site, client portal, and staff dispatch, built for Northern Virginia trade contractors.",
      "Serving Loudoun, Fairfax, and Prince William.",
      "We win on one product with website, member portal, and staff portal, not on price."
    ].join("\n"),
    competitors: [{ name: "Bytes WebWorks" }, { name: "Worthey Websites" }, { name: "Occoquan Digital" }],
    vibePreset: "Professional & Trustworthy",
    vibeNotes: HOUSE_TONE
  },
  auraflux: {
    brandName: "AuraFlux",
    websiteUrl: "https://auraflux.co",
    pitch: [
      "We record your live viewers while you stream and turn the peaks into Shorts.",
      "For streamers on YouTube, Twitch, and Kick, and the agencies that run their channels.",
      "Clips publish to YouTube Shorts, TikTok, and Reels."
    ].join("\n"),
    competitors: [
      { name: "Opus Clip", url: "https://www.opus.pro" },
      { name: "Klap", url: "https://klap.app" },
      { name: "Vidyo.ai", url: "https://vidyo.ai" }
    ],
    vibePreset: "Bold & Disruptive",
    vibeNotes: HOUSE_TONE
  },
  // PLAT-871: Rob Gregory's personal brand. Only what robertcgregory.com states about him.
  rcg: {
    brandName: "Rob Gregory",
    websiteUrl: "https://robertcgregory.com",
    pitch: [
      "I am Rob Gregory, founder of HSKRG and Business Rocket.",
      "On robertcgregory.com I document AI data-training and creator platforms, how their screening works, and which projects are open.",
      "I am an independent referral partner for some of those platforms and say so wherever I link to one."
    ].join("\n"),
    competitors: [],
    vibePreset: "Professional & Trustworthy",
    vibeNotes: `${HOUSE_TONE} First person singular: I, my, me. Never we, our or us.`
  }
};
var LEGACY_CUSTOMER_INTAKES = {
  flooringclearancewarehouse: {
    brandName: "Flooring Clearance Warehouse",
    websiteUrl: "https://flooringclearancewarehouse.com",
    pitch: [
      "Calgary flooring showroom for laminate, hardwood, LVP, and clearance stock.",
      "Shop samples under real light, then buy what is on the rack.",
      "Showroom: #106, 1135-64th Ave SE. Call (403) 724-2516."
    ].join("\n"),
    competitors: [
      { name: "Flooring Superstores" },
      { name: "The Home Depot (flooring)" },
      { name: "Carpet One Floor & Home" }
    ],
    vibePreset: "Warm & Community-led",
    vibeNotes: HOUSE_TONE
  },
  cashforjunkcarscalgary: {
    brandName: "Cash for Junk Cars Calgary",
    websiteUrl: "https://cashforjunkcarscalgary.ca",
    pitch: [
      "Cash for junk and scrap cars in Calgary with free tow.",
      "High-intent local lead gen: call or form for a quote, then we pick up.",
      "Same-day removal when the car is ready."
    ].join("\n"),
    competitors: [
      { name: "CashForCars" },
      { name: "Pick-n-Pull" },
      { name: "Local scrap and tow cash buyers" }
    ],
    vibePreset: "Professional & Trustworthy",
    vibeNotes: HOUSE_TONE
  }
};
function cloneIntake(known) {
  return __spreadProps(__spreadValues({}, known), { competitors: known.competitors.map((c) => __spreadValues({}, c)) });
}
function companyBrandIntake(product) {
  return cloneIntake(COMPANY_BRAND_INTAKES[product]);
}

// ../brand-kit/src/types.ts
var BRAND_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];

// src/brand-identity.ts
function brandDisplayName(product) {
  const key = String(product || "").trim().toLowerCase();
  return BRAND_PRODUCTS.includes(key) ? companyBrandIntake(key).brandName : "";
}

// src/media-conform.ts
function ffmpegConformFilter(action, t) {
  const { width: w, height: h2 } = t;
  if (action === "pad") {
    return `scale=${w}:${h2}:force_original_aspect_ratio=decrease,pad=${w}:${h2}:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1`;
  }
  if (action === "crop") return `scale=${w}:${h2}:force_original_aspect_ratio=increase,crop=${w}:${h2},setsar=1`;
  return `scale=${w}:${h2},setsar=1`;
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
var CONFORM_PRESET_IDS = CREATIVE_PRESETS.filter((p) => p.verified !== false).map((p) => p.id);

// src/ai/openai.ts
var OPENAI = "https://api.openai.com/v1";
var AI_TIMEOUT_MS = 45e3;
function aiFetch(cfg) {
  if (cfg.fetch) return cfg.fetch;
  return (input, init) => {
    var _a;
    return fetch(input, __spreadProps(__spreadValues({}, init), { signal: (_a = init == null ? void 0 : init.signal) != null ? _a : AbortSignal.timeout(AI_TIMEOUT_MS) }));
  };
}

// src/ai/writer.ts
init_cta();
var SHAPE_BASE = `{"hook":"","body":"","cta":"","link":"","visual":{"type":"image","aspectRatio":"1:1","concept":"","overlayText":"","imagePrompt":"","videoPrompt":"","storyboard":{"hookVisual":"","bodyVisual":"","captions":"","voiceover":"","beats":{"scenes":[{"duration":3.2,"source":"canva_asset","assetId":"","cameraMotion":"zoom-in","transitionIn":"fade"}]}}},"hashtags":["#a","#b","#c"]}`;
var SHAPE_NO_TAGS = SHAPE_BASE.replace('["#a","#b","#c"]', "[]");
var dashless = (s) => typeof s === "string" ? s.replace(/\s*[\u2013\u2014]\s*/g, ", ").trim() : "";
async function expandLongFormVoiceover(cfg, input) {
  var _a, _b, _c, _d, _e, _f, _g;
  if (!cfg.openaiKey) return { ok: false, error: "Post writing is not set up (OPENAI_API_KEY)." };
  const voiceover = (input.voiceover || "").trim();
  if (!voiceover) return { ok: false, error: "voiceover is required" };
  const model = ((_a = cfg.textModel) == null ? void 0 : _a.trim()) || "gpt-4o-mini";
  const ctaOverlay = (input.ctaOverlay || "").replace(/\s+/g, " ").trim().replace(/[.!]+$/, "");
  const spokenCta = ctaOverlay || "Start your trial today";
  const system = [
    "You expand a YouTube long-form brand video voiceover to a full 60 to 90 second spoken script.",
    'Return only JSON: {"voiceover":"","captions":""}.',
    "voiceover: 140 to 220 words, spoken aloud. Structure: Hook \u2192 Problem \u2192 How the BRAND helps (say BRAND once) \u2192 concrete proof or walkthrough beats \u2192 spoken CTA as the final sentence.",
    `The FINAL sentence must be exactly this spoken CTA: "${spokenCta}!" Do not paraphrase it.`,
    "Use contractions and plain talk. No corporate filler. No invented stats, prices, or guarantees.",
    "Keep every real fact from CURRENT VOICEOVER. Add only natural elaboration, not new claims.",
    "captions: 10 to 20 words for on-screen lower third, punchy, not the full voiceover.",
    ...HOUSE_STYLE_SYSTEM_LINES
  ].join(" ");
  const user = [
    `BRAND: ${input.brandName}`,
    input.topic ? `TOPIC: ${input.topic}` : "",
    input.offerHint ? `OFFER: ${input.offerHint}` : "",
    `ON_SCREEN_CTA: ${spokenCta}`,
    ((_b = input.voiceDos) == null ? void 0 : _b.length) ? `VOICE DO: ${input.voiceDos.slice(0, 4).join("; ")}` : "",
    `CURRENT VOICEOVER (${voiceover.split(/\s+/).filter(Boolean).length} words; expand to 140 to 220):
${voiceover}`,
    ((_c = input.captions) == null ? void 0 : _c.trim()) ? `CURRENT CAPTIONS:
${input.captions.trim()}` : ""
  ].filter(Boolean).join("\n");
  let res;
  try {
    const { assertProviderSpend: assertProviderSpend2, openAiTextEstimateUsd: openAiTextEstimateUsd2 } = await Promise.resolve().then(() => (init_spend_cap(), spend_cap_exports));
    await assertProviderSpend2("openai-text", openAiTextEstimateUsd2());
    res = await aiFetch(cfg)(`${OPENAI}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${cfg.openaiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        temperature: 0.55,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user }
        ]
      })
    });
  } catch (e) {
    return { ok: false, error: "Could not reach the model to expand the voiceover." };
  }
  if (!res.ok) {
    return { ok: false, error: `OpenAI error ${res.status}: ${(await res.text().catch(() => "")).slice(0, 160)}` };
  }
  const json = await res.json();
  let raw = {};
  try {
    raw = JSON.parse(((_f = (_e = (_d = json.choices) == null ? void 0 : _d[0]) == null ? void 0 : _e.message) == null ? void 0 : _f.content) || "{}");
  } catch (e) {
    raw = {};
  }
  const nextVo = dashless(raw.voiceover);
  const nextCap = dashless(raw.captions);
  const voWords = nextVo ? nextVo.split(/\s+/).filter(Boolean).length : 0;
  if (!nextVo || voWords < 130) {
    return {
      ok: false,
      error: `Expanded voiceover was still too short (${voWords} words; need 140 to 220).`
    };
  }
  const syncedVo = ensureVoiceoverEndsWithCta(nextVo, spokenCta);
  return {
    ok: true,
    voiceover: syncedVo,
    captions: nextCap || ((_g = syncedVo.split(/[.!?]/)[0]) == null ? void 0 : _g.trim().slice(0, 96)) || syncedVo.slice(0, 96),
    model
  };
}
async function polishShortVideoStoryboard(cfg, input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  if (!cfg.openaiKey) return { ok: false, error: "Post writing is not set up (OPENAI_API_KEY)." };
  const voiceover = (input.voiceover || "").trim();
  if (!voiceover) return { ok: false, error: "voiceover is required" };
  const model = ((_a = cfg.textModel) == null ? void 0 : _a.trim()) || "gpt-4o-mini";
  const ctaOverlay = (input.ctaOverlay || "").replace(/\s+/g, " ").trim().replace(/[.!]+$/, "");
  const spokenCta = ctaOverlay || "Book your demo today";
  const minWords = Math.max(SHORT_SCRIPT_WORDS.min, Math.min(SHORT_SCRIPT_WORDS.max, Math.floor((_b = input.minWords) != null ? _b : SHORT_SCRIPT_WORDS.min)));
  const maxWords = Math.max(minWords, Math.min(SHORT_SCRIPT_WORDS.max, Math.floor((_c = input.maxWords) != null ? _c : SHORT_SCRIPT_WORDS.max)));
  const modeLine = input.mode === "lengthen" ? "The current script is too short. Keep its idea and facts and lengthen it: add a concrete example, a how-it-works step, or the result for the customer. Do not pad with filler." : input.mode === "more-scenes" ? "Plan 10 to 12 scenes of about 3 to 4 seconds each and write one or two spoken sentences for each so the voiceover fills them at a natural pace." : input.mode === "fresh-angle" ? "Write the script again from a fresh angle on the same topic (a customer story, a common mistake, or a quick how-to), keeping every fact true." : input.mode === "pauses" ? "The voice ran too fast. Rewrite in short sentences, one idea each, so the voice pauses naturally between them. Keep every fact true." : "";
  const system = [
    `You rewrite short-form ad voiceover for a 9:16 social video (${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} seconds spoken at a natural, unhurried pace).`,
    'Return only JSON: {"voiceover":"","captions":""}.',
    `voiceover: ${minWords} to ${maxWords} words (count them). It is read at natural speed (1.0), never sped up, so never write fewer than ${minWords} words. Structure: Hook \u2192 Problem \u2192 Solution \u2192 a concrete example \u2192 spoken CTA.`,
    modeLine,
    "Say the BRAND name exactly once in the solution sentence.",
    `The FINAL sentence must be exactly this spoken CTA (same words as the on-screen banner): "${spokenCta}!" Do not paraphrase it. Never end on a rhetorical question with no ask.`,
    "Use contractions and plain talk. No corporate filler (hinder, leverage, empower, seamless).",
    "No invented stats, prices, or guarantees. Stay faithful to the brand and draft facts.",
    "captions: 8 to 16 words for on-screen text, punchy, not the full voiceover.",
    ...HOUSE_STYLE_SYSTEM_LINES
  ].join(" ");
  const user = [
    `BRAND: ${input.brandName}`,
    input.topic ? `TOPIC: ${input.topic}` : "",
    input.offerHint ? `OFFER: ${input.offerHint}` : "",
    `ON_SCREEN_CTA: ${spokenCta}`,
    ((_d = input.voiceDos) == null ? void 0 : _d.length) ? `VOICE DO: ${input.voiceDos.slice(0, 4).join("; ")}` : "",
    `CURRENT VOICEOVER (${voiceover.split(/\s+/).filter(Boolean).length} words; write ${minWords} to ${maxWords}):
${voiceover}`,
    ((_e = input.captions) == null ? void 0 : _e.trim()) ? `CURRENT CAPTIONS:
${input.captions.trim()}` : ""
  ].filter(Boolean).join("\n");
  let res;
  try {
    const { assertProviderSpend: assertProviderSpend2, openAiTextEstimateUsd: openAiTextEstimateUsd2 } = await Promise.resolve().then(() => (init_spend_cap(), spend_cap_exports));
    await assertProviderSpend2("openai-text", openAiTextEstimateUsd2());
    res = await aiFetch(cfg)(`${OPENAI}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${cfg.openaiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        temperature: 0.6,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user }
        ]
      })
    });
  } catch (e) {
    return { ok: false, error: "Could not reach the model to polish the voiceover." };
  }
  if (!res.ok) {
    return { ok: false, error: `OpenAI error ${res.status}: ${(await res.text().catch(() => "")).slice(0, 160)}` };
  }
  const json = await res.json();
  let raw = {};
  try {
    raw = JSON.parse(((_h = (_g = (_f = json.choices) == null ? void 0 : _f[0]) == null ? void 0 : _g.message) == null ? void 0 : _h.content) || "{}");
  } catch (e) {
    raw = {};
  }
  const nextVo = dashless(raw.voiceover);
  const nextCap = dashless(raw.captions);
  const voWords = nextVo ? nextVo.split(/\s+/).filter(Boolean).length : 0;
  if (!nextVo || voWords < SHORT_SCRIPT_WORDS.min) {
    return { ok: false, error: `Rewritten voiceover was too short (${voWords} words; a Short needs ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max}).` };
  }
  const syncedVo = ensureVoiceoverEndsWithCta(nextVo, spokenCta);
  const syncedWords = syncedVo.split(/\s+/).filter(Boolean).length;
  if (syncedWords > SHORT_SCRIPT_WORDS.max) {
    return { ok: false, error: `Rewritten voiceover was too long (${syncedWords} words; a Short carries at most ${SHORT_SCRIPT_WORDS.max}).` };
  }
  return {
    ok: true,
    voiceover: syncedVo,
    captions: nextCap || ((_i = syncedVo.split(/[.!?]/)[0]) == null ? void 0 : _i.trim().slice(0, 80)) || syncedVo.slice(0, 80),
    model
  };
}
async function lengthenShortVoiceover(cfg, input, step) {
  return polishShortVideoStoryboard(cfg, __spreadProps(__spreadValues({}, input), { mode: step.mode, minWords: step.minWords, maxWords: step.maxWords }));
}

// src/video/pace-pauses.ts
var import_node_crypto7 = require("crypto");
var import_node_child_process6 = require("child_process");
var import_promises8 = require("fs/promises");
var import_node_os7 = require("os");
var import_node_path9 = require("path");
var PACE_PAD_TARGET_WPS = 2.7;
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
  var _a, _b;
  const slower = input.retime === "slower";
  const target = (_a = input.targetWps) != null ? _a : slower ? PACE_RETIME_SLOWER.targetWps : PACE_PAD_TARGET_WPS;
  const work = (0, import_node_path9.join)((0, import_node_os7.tmpdir)(), `hskrg-pace-${(0, import_node_crypto7.randomUUID)().slice(0, 8)}`);
  await (0, import_promises8.mkdir)(work, { recursive: true });
  const src = (0, import_node_path9.join)(work, "in.mp3");
  const out = (0, import_node_path9.join)(work, "out.mp3");
  try {
    await (0, import_promises8.writeFile)(src, input.bytes);
    const before = probeMediaDurationSeconds(input.ffmpegPath, src);
    const beforeWps = before > 0 ? input.words / before : 0;
    const same = { bytes: input.bytes, added: 0, beforeSeconds: before, afterSeconds: before, beforeWps, afterWps: beforeWps };
    if (!(before > 0) || beforeWps <= target || beforeWps <= 0) return same;
    const det = (0, import_node_child_process6.spawnSync)(input.ffmpegPath, ["-hide_banner", "-nostats", "-i", src, "-af", `silencedetect=noise=-32dB:d=${PACE_GAP_MIN_SECONDS}`, "-f", "null", "-"], { encoding: "utf8" });
    const plan = planPaceRetime(__spreadValues({
      words: input.words,
      audioSeconds: before,
      gaps: parseSilenceDetect(`${det.stderr || ""}`),
      targetWps: target
    }, slower ? { maxPerGap: PACE_RETIME_SLOWER.maxPerGap, maxTail: PACE_RETIME_SLOWER.maxTail } : {}));
    if (!plan.inserts.length && !(plan.slow > 0) && !(plan.tail > 0)) return same;
    const run2 = (0, import_node_child_process6.spawnSync)(
      input.ffmpegPath,
      ["-y", "-hide_banner", "-i", src, "-filter_complex", paceRetimeFilter(plan), "-map", "[out]", "-c:a", "libmp3lame", "-b:a", "192k", out],
      { encoding: "utf8" }
    );
    if (run2.status !== 0) return same;
    const after = probeMediaDurationSeconds(input.ffmpegPath, out);
    if (!(after > before)) return same;
    const afterWps = input.words / after;
    if (afterWps > ((_b = input.maxWps) != null ? _b : SHORT_MAX_WORDS_PER_SECOND) && afterWps >= beforeWps) return same;
    return { bytes: await (0, import_promises8.readFile)(out), added: Math.round((after - before) * 100) / 100, slowed: plan.slow, tail: plan.tail, beforeSeconds: before, afterSeconds: after, beforeWps, afterWps };
  } catch (e) {
    return { bytes: input.bytes, added: 0, beforeSeconds: 0, afterSeconds: 0, beforeWps: 0, afterWps: 0 };
  } finally {
    await (0, import_promises8.rm)(work, { recursive: true, force: true }).catch(() => void 0);
  }
}

// src/video/render.ts
var import_promises10 = require("fs/promises");
var import_node_os9 = require("os");
var import_node_path11 = require("path");
var import_node_crypto9 = require("crypto");

// src/video/cover-frame.ts
var import_node_child_process7 = require("child_process");
var import_promises9 = require("fs/promises");
var import_node_os8 = require("os");
var import_node_path10 = require("path");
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
  const dir = await (0, import_promises9.mkdtemp)((0, import_node_path10.join)((0, import_node_os8.tmpdir)(), "cover-"));
  try {
    const src = (0, import_node_path10.join)(dir, "in.mp4");
    const out = (0, import_node_path10.join)(dir, "cover.jpg");
    await (0, import_promises9.writeFile)(src, video);
    const run2 = (0, import_node_child_process7.spawnSync)(
      /*turbopackIgnore: true*/
      ffmpeg,
      coverFrameArgs(src, out, target, atSeconds),
      { encoding: "utf8" }
    );
    if (run2.status !== 0) throw new Error(`Cover frame extraction failed: ${(run2.stderr || "").slice(-200)}`);
    return __spreadValues({ bytes: await (0, import_promises9.readFile)(out), mime: "image/jpeg" }, COVER_SIZES[target]);
  } finally {
    await (0, import_promises9.rm)(dir, { recursive: true, force: true });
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
var interFontPath = null;
async function interFontFile() {
  if (!interFontPath) {
    interFontPath = (async () => {
      const { loadInter: loadInter2 } = await Promise.resolve().then(() => (init_caption_still(), caption_still_exports));
      const buf = await loadInter2();
      if (!buf) return null;
      const { writeFile: writeFile9 } = await import("fs/promises");
      const { join: join11 } = await import("path");
      const { tmpdir: tmpdir10 } = await import("os");
      const path2 = join11(tmpdir10(), "hskrg-inter-700.ttf");
      await writeFile9(path2, Buffer.from(buf));
      return path2;
    })().catch(() => null);
  }
  return interFontPath;
}
async function renderTitleCardPng(layout, opts) {
  const { renderTextCardPng: renderTextCardPng2 } = await Promise.resolve().then(() => (init_caption_still(), caption_still_exports));
  const viaSatori = await renderTextCardPng2({
    width: layout.width,
    height: layout.height,
    lines: layout.lines,
    fontSize: layout.fontSize,
    lineHeight: LINE_HEIGHT,
    safe: layout.safe,
    background: (opts == null ? void 0 : opts.background) || "#111111",
    color: (opts == null ? void 0 : opts.color) || "#ffffff"
  }).catch(() => null);
  if (viaSatori == null ? void 0 : viaSatori.length) return viaSatori;
  const { Resvg: Resvg2 } = await import("@resvg/resvg-js");
  const svg = titleCardSvg(layout, opts);
  const fontFile = await interFontFile();
  const resvg = new Resvg2(svg, {
    fitTo: { mode: "width", value: layout.width },
    font: fontFile ? { fontFiles: [fontFile], defaultFontFamily: "Inter", sansSerifFamily: "Inter", loadSystemFonts: false } : void 0
  });
  return Buffer.from(resvg.render().asPng());
}

// src/pavilion-marketing-ban.ts
var PAVILION_MARKETING_BANNED_TERMS = [
  "Stone Hill",
  "SHMS",
  "shmspto.org",
  "shmspto",
  "Spring Hill",
  "Panthers",
  "The Cove",
  "Bank of America",
  "Riverside",
  "The Perch",
  "Fairhaven",
  "Cove Digital Card"
];
var ESCAPE = /[.*+?^${}()|[\]\\]/g;
function termPattern(term) {
  return term.replace(ESCAPE, "\\$&").replace(/\s+/g, "\\s+");
}
var PAVILION_MARKETING_BANNED_RE = new RegExp(
  PAVILION_MARKETING_BANNED_TERMS.map(termPattern).join("|"),
  "i"
);
var PAVILION_DEMO_CAPTURE_RE = /\/gallery\/features\/(?:client-staff-[a-z-]+|member-hub)\.png/i;
var PAVILION_INTERNAL_CAPTURE_RE = /\/gallery\/features\/staff-pavilion-(?:home|social|customers|seo)\.png/i;
var PAVILION_APPROVED_SHMS_CAPTURE_RE = /\/gallery\/features\/shms-staff-(?:events|faq|fundraising)\.png/gi;
function findBannedPavilionMarketingTerms(text) {
  const raw = String(text || "").replace(PAVILION_APPROVED_SHMS_CAPTURE_RE, " ");
  if (!raw.trim()) return [];
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  const demo = PAVILION_DEMO_CAPTURE_RE.exec(raw);
  if (demo) {
    seen.add("riverside");
    hits.push({ term: "Riverside", excerpt: demo[0] });
  }
  const internal = PAVILION_INTERNAL_CAPTURE_RE.exec(raw);
  if (internal) {
    seen.add("shms");
    hits.push({ term: "SHMS", excerpt: internal[0] });
  }
  for (const term of PAVILION_MARKETING_BANNED_TERMS) {
    const re = new RegExp(termPattern(term), "ig");
    const match = re.exec(raw);
    if (!match) continue;
    const key = term.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const start = Math.max(0, match.index - 24);
    const excerpt = raw.slice(start, match.index + match[0].length + 24).replace(/\s+/g, " ").trim();
    hits.push({ term, excerpt });
  }
  return hits;
}
function isPavilionDemoTenantHost(urlOrHost) {
  const raw = String(urlOrHost || "").trim().toLowerCase();
  if (!raw) return false;
  try {
    const host = raw.includes("://") ? new URL(raw).hostname : raw.split("/")[0];
    return host === "demo.onpavilion.com";
  } catch (e) {
    return /(?:^|\.)demo\.onpavilion\.com(?:[:/]|$)/i.test(raw);
  }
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
      if (m && !bannedHits.some((h2) => h2.term === m[0].toLowerCase())) {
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
var import_node_crypto8 = require("crypto");
function posterFrameHash(postId, bytes, source) {
  return (0, import_node_crypto8.createHash)("sha256").update(String(postId || "")).update("\0").update(source).update("\0").update(bytes).digest("hex");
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
function stampRender(renderHash, input) {
  const _a = input, { timing, voiceRecording } = _a, body = __objRest(_a, ["timing", "voiceRecording"]);
  if (!body.endCard) throw new Error("Render blocked: the rendered video has no end card.");
  const vo = timing == null ? void 0 : timing.voiceoverSeconds;
  return __spreadProps(__spreadValues({}, body), {
    aiMeta: __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
      renderHash,
      videoEndCard: body.endCard,
      videoCaptionsBurned: body.captions.length > 0,
      videoWidth: body.width,
      videoHeight: body.height,
      // PLAT-597 / PLAT-618: which render fix this video was made with (preflight video.render-version).
      videoRenderVersion: SOCIAL_VIDEO_RENDER_VERSION
    }, Number.isFinite(body.durationMs) && body.durationMs > 0 ? { videoDurationMs: Math.round(body.durationMs) } : {}), typeof vo === "number" && Number.isFinite(vo) && vo > 0 ? { voiceoverSeconds: Math.round(vo * 100) / 100 } : {}), (timing == null ? void 0 : timing.voiceoverWords) ? { voiceoverWords: timing.voiceoverWords } : {}), typeof (timing == null ? void 0 : timing.minSceneSec) === "number" && Number.isFinite(timing.minSceneSec) && timing.minSceneSec > 0 ? { videoMinSceneSec: Math.round(timing.minSceneSec * 100) / 100 } : {}), (timing == null ? void 0 : timing.script) ? { voiceoverScript: timing.script } : {}), voiceRecording ? { voiceRecording } : {})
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
  return (0, import_node_crypto9.createHash)("sha256").update(payload).digest("hex").slice(0, 16);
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
async function paceShortVoice(audio, script, layoutId, postId, retime) {
  var _a;
  if (layoutId !== "9:16" || !((_a = audio.bytes) == null ? void 0 : _a.length)) return audio;
  const words = countScriptWords(script);
  if (!words) return audio;
  const paced = await widenVoicePauses({ bytes: audio.bytes, words, ffmpegPath: await ensureFfmpegPath(), retime });
  if (!(paced.added > 0)) return audio;
  console.info(`social-video: ${postId || "draft"} voice re-timed by ${paced.added}s (${paced.beforeWps.toFixed(3)} to ${paced.afterWps.toFixed(3)} words/s${paced.slowed ? `, ${(paced.slowed * 100).toFixed(1)}% slower` : ""}${paced.tail ? `, ${paced.tail}s tail pause` : ""}), no extra TTS`);
  return __spreadProps(__spreadValues({}, audio), { bytes: paced.bytes });
}
async function renderSocialVideoCore(input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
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
      const dir = input.workDir || (0, import_node_path11.join)((0, import_node_os9.tmpdir)(), `title-${(0, import_node_crypto9.randomUUID)().slice(0, 8)}`);
      await (0, import_promises10.mkdir)(dir, { recursive: true });
      const titlePath = (0, import_node_path11.join)(dir, "title-card.png");
      await (0, import_promises10.writeFile)(titlePath, titleCard);
      beatScenes = [
        {
          filePath: titlePath,
          type: "image",
          duration: Math.max(2, Math.min(3, layout.hookShare ? 2.5 : 2.5)),
          transition: "fade",
          cameraMotion: "zoom-in",
          fit: "contain"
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
  if (!keepVo && layout.id === "16:9" && words < 120) {
    if (!((_b = input.openaiKey) == null ? void 0 : _b.trim())) {
      throw new Error(
        `Long-form voiceover is too short (${words} words). Need about 140 to 220 words for a 60 to 90s YouTube cut. Re-run Fill for this long slot, then Generate video again.`
      );
    }
    const expanded = await expandLongFormVoiceover(
      { openaiKey: input.openaiKey.trim() },
      {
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
        `${expanded.error} Re-run Fill for this long slot, then Generate video again.`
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
  await ensureFfmpegPath();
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
  if (useBeats && (beatScenes == null ? void 0 : beatScenes.length)) {
    const audio2 = await paceShortVoice(await synthesizeVoiceover(ttsInput), voiceover, layout.id, input.postId, input.voiceRetime);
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
    return stampRender(renderHash, {
      bytes: assembled2.bytes,
      mimeType: assembled2.mimeType,
      width: assembled2.width || layout.width || SOCIAL_VIDEO_WIDTH,
      height: assembled2.height || layout.height || SOCIAL_VIDEO_HEIGHT,
      durationMs: assembled2.durationMs,
      voice: audio2.voice,
      captions,
      aspectRatio: layout.id,
      timeline: assembled2.timeline,
      endCard: assembled2.timeline.ctaEndSeconds > 0,
      posterBytes: poster == null ? void 0 : poster.bytes,
      posterHash: poster == null ? void 0 : poster.hash,
      headline: pre.headline,
      voiceRecording: { sourceHash: voiceScriptHash(voiceoverRaw), script: voiceover, voiceId: voiceIdForLock, at: (/* @__PURE__ */ new Date()).toISOString() },
      timing: {
        voiceoverSeconds: assembled2.timeline.voiceoverSeconds,
        voiceoverWords: countScriptWords(voiceover),
        minSceneSec: ((_h = assembled2.sceneSeconds) == null ? void 0 : _h.length) ? Math.min(...assembled2.sceneSeconds) : void 0,
        script: voiceover
      }
    });
  }
  const audioPromise = synthesizeVoiceover(ttsInput).then((a) => paceShortVoice(a, voiceover, layout.id, input.postId, input.voiceRetime));
  const stillsPromise = input.stills ? Promise.resolve(input.stills) : input.makeStills ? input.makeStills(draft) : Promise.reject(new Error("stills or makeStills is required"));
  const [stills, audio] = await Promise.all([stillsPromise, audioPromise]);
  const useArchivePad = audio.provider === "archive" || audio.voice === ROB_ARCHIVE_VOICE_ID;
  if (!((_i = stills == null ? void 0 : stills.hookStill) == null ? void 0 : _i.length) || !((_j = stills.bodyStill) == null ? void 0 : _j.length)) {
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
  return stampRender(renderHash, {
    bytes: assembled.bytes,
    mimeType: assembled.mimeType,
    width: assembled.width || layout.width || SOCIAL_VIDEO_WIDTH,
    height: assembled.height || layout.height || SOCIAL_VIDEO_HEIGHT,
    durationMs: assembled.durationMs,
    voice: audio.voice,
    captions,
    aspectRatio: layout.id,
    timeline: assembled.timeline,
    endCard: assembled.timeline.ctaEndSeconds > 0,
    posterBytes: poster == null ? void 0 : poster.bytes,
    posterHash: poster == null ? void 0 : poster.hash,
    headline: pre.headline,
    voiceRecording: { sourceHash: voiceScriptHash(voiceoverRaw), script: voiceover, voiceId: voiceIdForLock, at: (/* @__PURE__ */ new Date()).toISOString() },
    timing: {
      voiceoverSeconds: assembled.timeline.voiceoverSeconds,
      voiceoverWords: countScriptWords(voiceover),
      minSceneSec: Math.min(...[assembled.timeline.hookSeconds, assembled.timeline.bodySeconds].filter((n) => n > 0)),
      script: voiceover
    }
  });
}

// src/video/index.ts
init_video_beats();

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
  const { mkdtemp: mkdtemp3, readFile: readFile7, rm: rm6, writeFile: writeFile9 } = await import("fs/promises");
  const { tmpdir: tmpdir10 } = await import("os");
  const { join: join11 } = await import("path");
  const { spawn: spawn3 } = await import("child_process");
  const bin = ffmpegPath || await ensureFfmpegPath();
  const dir = await mkdtemp3(join11(tmpdir10(), "conform-"));
  try {
    const input = join11(dir, "in.mp4");
    const output = join11(dir, "out.mp4");
    await writeFile9(input, bytes);
    await new Promise((resolve, reject) => {
      const p = spawn3(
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
    return await readFile7(output);
  } finally {
    await rm6(dir, { recursive: true, force: true });
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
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
  MAX_PANEL_UPSCALE,
  MIN_TEXT_PX_AT_1080,
  NATURAL_WORDS_PER_SECOND,
  OVERNIGHT_VIDEO_MAX_FAILURES,
  PANEL_TARGET_TEXT_PX_AT_1080,
  ROB_ARCHIVE_VOICE_FILENAME,
  ROB_ARCHIVE_VOICE_ID,
  ROB_HSKRG_VOICE_ID,
  ROB_LOCAL_VOICE_ID,
  SHORT_MAX_SECONDS,
  SHORT_MAX_WORDS_PER_SECOND,
  SHORT_MIN_SCENE_SECONDS,
  SHORT_MIN_SECONDS,
  SHORT_SCRIPT_HOW_TO_PASS,
  SHORT_SCRIPT_RETRY_STEPS,
  SHORT_SCRIPT_WORDS,
  SHORT_TARGET_SECONDS,
  SHORT_VOICE_CHARS,
  SOCIAL_BODY_SECONDS,
  SOCIAL_CTA_END_SECONDS,
  SOCIAL_HOOK_SECONDS,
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
  applyVerticalLegibility,
  approvedVideoKey,
  assembleBeatSheetVideo,
  assembleVerticalVideo,
  assertRenderedDurationBand,
  assertShortsPreRender,
  assignBeatTimestamps,
  atempoChain,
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
  clearOvernightGenerateFailures,
  coalesceIdenticalImageScenes,
  conformVideo,
  countScriptWords,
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
  ffmpegAvailable,
  focusTransformForBox,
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
  markSocialVideoGenerating,
  measureSmallText,
  measureVideoShake,
  measureVideoShakeBytes,
  motionSupersample,
  moveVideoToApprovedPrefix,
  naturalVoiceRate,
  normalizeSceneDurationsToVoiceover,
  overnightGenerateExhausted,
  overnightGenerateFailureCount,
  paceOverLimitText,
  padScenesToDuration,
  parseFfmpegVideoSize,
  parseVideoSize,
  pavilionStaffUiSource,
  placementScale,
  planVerticalSource,
  planVideoBeats,
  polishVoiceoverAudio,
  postNeedsVideoGenerate,
  posterFrameHash,
  postersAreUnique,
  postsNeedingOvernightVideoGenerate,
  postsNeedingVideoGenerate,
  probeMediaDurationSeconds,
  probeSceneSize,
  readGrayFrame,
  readVoiceRecording,
  recordOvernightGenerateFailure,
  renderCaptionOverlayPng,
  renderSocialVideo,
  renderSocialVideoOnce,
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
  shakeFromGrayFrames,
  shakeFromShifts,
  shortOfferLabel,
  shortPaceVerdict,
  shortScriptFits,
  shortScriptGate,
  shouldOvernightFillVideoSlots,
  snapPanelToTextGaps,
  socialVideoDurationIssue,
  socialVideoRenderHash,
  splitCopyLines,
  splitVoiceoverPhrases,
  spokenClauseForBeat,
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
  voiceScriptHash,
  voiceoverFromBeats,
  voiceoverScriptOf,
  wordGapPx,
  wrapCtaOverlayLines
});
