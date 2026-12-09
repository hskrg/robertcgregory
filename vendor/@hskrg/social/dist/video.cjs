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

// src/video/inter-font-data.ts
var inter_font_data_exports = {};
__export(inter_font_data_exports, {
  INTER_BOLD_TTF_BYTES: () => INTER_BOLD_TTF_BYTES,
  INTER_BOLD_TTF_GZIP_HEX: () => INTER_BOLD_TTF_GZIP_HEX,
  INTER_BOLD_TTF_SHA256: () => INTER_BOLD_TTF_SHA256
});
var INTER_BOLD_TTF_BYTES, INTER_BOLD_TTF_SHA256, INTER_BOLD_TTF_GZIP_HEX;
var init_inter_font_data = __esm({
  "src/video/inter-font-data.ts"() {
    "use strict";
    INTER_BOLD_TTF_BYTES = 420428;
    INTER_BOLD_TTF_SHA256 = "288316099b1e0a47a4716d159098005eef7c0066921f34e3200393dbdb01947f";
    INTER_BOLD_TTF_GZIP_HEX = "1f8b0800000000000213ecbd0b9c4dd5fb3fbef6da6badbdf79931c66d460c66e69c993973ce993362468c31eed790cb24155221496e218424e496849890724d884948ee49121212ea53ba7c1092e496a4d9ff673dfbcccc1973310ce9f3fdff66bdf67b3ffb5997bdf65aeb79d6f3ecd9eb2ca210424a003012dcb841c34693ef9dd08810250c18818d5bddd7b6e9e4c51f13c29d44e978b471dbfbeb197de772a23c1e48c823edee6b1b5f25bcecdb6f13656b1728a5f3e34f3fda67dd9aa1d5e07a1b215d3d8f0fec1ffec2e5fad38878a83994c9baf579e2e9c7e2b5178878b8152141814f3cfa4c1fc8170cf10de0ac3fd17370b7f7a7dfd78dd098b3446d39a27bd747bb24dcd33f82f081325db5eec008090fbb0cd78be1dad1fde9fe83ba47673c09d7bb09893bdab3f7e38f96a8fe5c67c217a4c3f589a71f1dd4a7d8f3c52711be3f0dd287f77af4e9ae41e1959c70bd96106d549fdecff43f34f39e8d847f934cc808dea75fd73edd4dfb10229eec00e97f230aa12488e09fba1be837e17817b82b9410a2286595f1801395d70167298701bf51fe04fc8b36210a6d46e7032ea40b0117d34f0177d13d807be93ec083f428e0717a15304385f46a33b53de0c36a17c027d4018083d4218043d56180cfabd301d354c8a51e5721979aa19ad0a494e9803666030c648180255934a093b900e39817b032ab0a588dd500acc99a03b6642d015bb154c076ac37605fd617f019d61f70207b1670301b013892c1d3b1590c9e9aa5b3f7013f603b0077b3ff02fecc4e02fec2ce029e63e7002f70e868ae72a80f2fc68b0106f360c092bc1460191e0a7817af0818c363003ddc03e8e5770356e5504f5e9d57074ce2b5006bf3ba804d7953c07bf9bd80f7f1fb005bf336800ff207011fe60f0376e74f02f6e2f02cfc4d3e0f70317f8728a2acb80bd02eec8031a21e6043d118b0ad806717ed4567c0c7c4338003c520c0516234e07831017092980c385f2c007c5bc8d2368a2d805bc556c06de213c05d6217e017e20bc02fc521c0efc4778027058c608d6a82285a3bad1d606f6d1ce0046d22e0546d2ae06bda6b80cb34181bda67da4ec07d1a8c0ded4bed4bc053da65c03fb53f89aa73bd1b51f42775b8977e443f02f893fe33f04fe9a781fe5dff9d28063182008b1bc5896adc6594033acca800186e44023a0c686d23d68051615435a09d8d7b0c6867a39601ed6cd431ea00d633ea0336341a023635a0cd8d16460bc0fb0c6873a3b5d11ab0add116f001e301c0870d6879a3b7d10f7098f102e08bc64b80e30c7852e3556329e02a03468bb1db80916fec330e007e6d7c0df89d710cf0a40d46af2dd53690a8b6c1b61180936dc700ffb4c153db4c1b8cf0002d4003ac145009d019007a28c015006326a076406da206d409809a07340f807a06b40a68456840db00a861406a402ac4760ae804f84800f432ca3221a0b748497925a4749711a7c42fe2b4f8559c8116fd2fdcfd55db14db54db34db6bb6e9b674db07b68db6ffdafe84d23a11a927c34912b1416845669245a43de94cba933e641019412613d6a051f354d2eff1c1fd7a92814ff4ebfa1419d8f3d1febdc816c21fef037a6ee4535dfbf5229310373cfd68bfa748dad34f3dfd14198b252b6415d64f01cdcbf07ab9efbcd2775ee33baff39d3791fd70967a5180065508e81f620045493a01ed0667495f508ea3fa527c684855067c15391ccae2905f233a94afd6af9b1a4ed6b4b8af39609bfb5a0062e9566a5f1ed3c4b6541cad206730b48862af170ff26f7f281946b95d381b0006ba24a7ac1d46bf3d3cf21220896b2e63ab0d059c52e502e096c6d3ad3ef9f321ebfcac134b67587715ce8abdbb1d34857dba3d09b019c6689167fc43560ec5ca113b0aaffa47a53ae6454d769475a442a8e8e81cf56d7483a87e4055747473d4f385872c8cdee0380da93a470701c73f34890a77b484006708491084a38fa365f4f0ac12866451d9e539a2331c2e08a3203c04b953e190579d1dcb1c931c951deb1c3b1cd51cc98e838e3419a2d664e59f8741d6b87376884ac27a605db00e49182feb37cfd199d0b61be413dfdfbefd37a43ea94372fc99eb735c7d42aef3679ecdc5b908c7823c523e6e6ecfc53b908b9396e36a22b9a93f73401ebcf985cc9b5e88349ff9d14b72c767fc92479ef1883f5da7e4f5e416fc992b6e69c95145a88a9b542cc273ccbfc97c236e57cbde82bef9eb3af18b7ce714333107bfb9b92d8fd46966e36b38fbb2a8ed399fdfdc9ddf98b3a40e5ba862e67836e3cd4e1917cd7d660a5e3d796d9b422e486fce3067faae7b2326207682e347a41a993b4c9c4fcc66b96e5cf61f6bf45e37d03fab7de79a70dcacae699445d5cc4d15a47764ebcb116049707e63d6ac9a07efa21fbd3c8ff8cdf96909736aa69e3527669c80e38fbc25c992c6cce730dbc867374fe653c3ed59e517cbbcd7b52328e3481ef9e4c869e2777da830b27d0ba553f67ab4df53a61774ffa2d525af1161c94f41bd5640799bcc4d457efeac11677e691eb29e4fca6ffeda3333c61a09e617882fe691ae73a1ee9f627e9771f276cc093737c7f94b5511ca2b5fd4def897cc5d870ad29885c87fec36d56bf52d2be9c93bdf03e657fe76b079ee9f1c1bb757bb16b20edb329fffa6ed3f7f4bc79ec53d7c6bc7fd4d9473ea8673fc7c53f739fcef1b0d85f3e5cc1d776cd4fdf4afd1b2397df0b505a65d68ae2ce24c55f4fa5efc17b4d9f95bd3cfb74fdfe77cb351c8be6f73e3bebed4993ebb2d4759e0cba5dd489dd0bbbb49f9374b14ce4fba2323e5eb1c57fffd076e79cf2d2cebaedbdc3abd734a731eefec66dd82bb1cc92fc6dff7c494e36eb0649f07649e29721d3f37bf2a8cfd91e545ff86f8477e7265bd1fb96e693f162ad5a89b789edf0b8cae92fde6c2b4e7ed9be79cc70bad291bdef231fafc751204dffc7b2073cb2da9e1fe3c781fdda0f75221eff7b898e3934257a563febafe9ff76dcc2faf9b622e1c8905a65873d377cf6a4df3d7223fc967b7af2dccf76edb5b8e7cfdcd2cba9dd54e99f26f69b5dbe76f67cd063c971d192a6b629eced3d20bbf4e897f5ce37315bfd1d12ebd6ef36ce16cb6dc2d9557ef5dfb66216f9b4bea5ef9d639abfdfd6a60fe903923e25be21105cdad325f2edbc6999566d20df6d042ff59f57aef24b3a52bd77f074390fb4d9147ccb22297b0a188f9df2864badc9aa6dcada9c1edd1bf79e4f9b0c0d8bd79d974e6ecbc74467eb3d9bfaf05aef73fbadb5703734ffeb3fe0dfc05dfc6faff70c7fbf0ccbf601cfd72cb8a52928ecaaf636c33e5b732493f485a7ebf049c59c83920bf75b1b5b73d24bf7849da0dc77ee068e2a4f84d9cd5fe348adbdeb2ad258af825e324d12016eca324d02d495b09a96983f30e38f660399430714a40ebc92f9708b74db64d231a7ef714488a251d4c3a91f456d2a2a46549df26ad4cfa29696dd22608db9276cabbf1eff811febd7645ff5cdfa3efbbc1efa0cac0dd2fc331050e989792e6c0b1000e98639396f8cee9be9afbd5deafe62409ec80a46fb07d48d271bca630ab53fc3a29804c273a994b3e21d3c8a7e424f950b129e3c8b7ca4465bed24159a89c51fa2b67952bca26f54ff52fe53366b05465376fc01bd0b2063104bdcb286b54a3e1c6306321ad6dec34f6d0ee44e1a7c1f755840673b9a23d00f3a9c25f05c954c454b8af22c6911a12618e5578b4e443ec08c4f5986b05f291265184ca72c45ee052bed25c01e575020ae2819a0814e4821403205d537399b80f6c1c2ae69b87c40af318a64b83daac24aa4cc78fc0f1bd5993a8628ab94e4c352f8a34b09c54b116d27f08c73af310e150b3566289f939701702772170171201f75ecf77c2b107ef3c40fb1bce26d452f0fae679dec43ccea79a3ff3fd1927f9971913c5efe0b3087586391fee3b80bf6b12a8454d7e199e443e5f5e794e621e0dee9106f790b55e21043edb7ab8571adc2b0d62eb9ba721df69dedc1c0125cf87922742ca4642cb584f0cbec25cc1bf83fb1d81e37b7300e44dd3ae9803f4cfe1d803c73e682703ee3082ef82147be0fc059c0fe2d38cd032e06c9a2374f9be2910cad907e5ec8372f6091bb454001cc5e0088623d4bc08e5ee8372f741b9fba0dc7da418b6f54a733694ff0e943f11ca7f07ca9f08e5cb3aae84565b01f77907ee3311eef38e2efde120be179e621f1cdf991fc3fd3e86fb7d2c7b1ccaff5857cdf93a83e373a0f7c0b1cffcd80836e71b256064156701e64ab8e793bc111c2be1d8092dbcc7aca925c2bd6ac0918cf7ec04f7ac09f7ab69739a2b6db1e6ca803a301e8221c708c8d188ef863efd1cfbb5113f0eedad43bb1b701433f7c3b3ee1725804e87fac06883921a41498d74c843ee56c69386ca04d2109f3b06cef1d0fa95e1b81b8eea705d138e64386ac1d3a598765e17cef5a02deac3b9211c8de168024753389a41fcbd706e0ef12de1bc10ca4887bc2bcd4e7c239c77c2f51ea8890d7a35008e20a043e11c0623aa026928ece4134d210db55ad0c62970d406ba0e1c75e1a807477d38e4137482f3df106f9a2b02da9086a0059a91a6a42d688247c858d00673c9bb2491ac20db483d65a03290b4575e565e270f2ab39479a41be883b7492fda8ca692beb41b1d4d86d239742e998ddf5dbf4517d37432576da236214bf09beaa5f84df53af579750ad9c8aab02a641f4b65a9643ffb95fd4abee4e57839728057e015c957f87df2215e99df4d0ee397c9dfe097c9ff11b122967c2bdcc24dbe135ee12547440d9144be170f8987c88fa283e8407e128f8847c87f450ff114398a5f051fd7a846c92f5a5fad2f39ad3da33d437ed5066a03c919ed056d24f94d5bae2d27bf6be95a3a39a7add25691f3da666d0bb9a09dd5ce924bda25ed32f9432fa6172357f460bd14f94b0fd1cb12538fd71314aab7d3db29bafea0de4131f447f4479562fa50fd4525589faf2f54caea2bf4154a79fd7dfd7d254c5fafaf572ae81bf58d4a45431842a964041a414ab8116bc42a76f90db0e2304619a3952863aaf19a1263bc69bca9b88cd5c61ac56dac33d62971c6466393e235b6185b94caf29b5ee56e63bf714049302e1997947b6cc22694ea309bf45767b0006e871684d6e3b5780aafcf1bf246bc096fca5bf091fc453e8a8fe663f9783e81bfcc5fe5aff1853c9dafe46bf9877c1d5fcf37f28ff936be93efe2bbf9e77c0fff821fb4662c7e8c1fe7bff233fc377e96ffce2ff04bfc0ffe17bfcaffe6194211aa6042084de8f0703611200245311124824509112ac24405d1428c13d3c57cf1b6582c5688b5e243b14eecd502b440cdae39b444ad8696acd5d252b4da5a1dadae564fabaf75d2ae687f6b199aa9137db7355bda9cb6585b555b42409d80364a8dc46ad786aae70027df4ca87a1930b96a46024bb0250427f64c0849084b4cce8a1f94332444fad1ce4492e04d4848484aa893d028a179429bc451c01b948b3b28a17d22c93b24744a2c9967989d5748b8529490e8489c6e85842e99945fe89c383cff90d023a14fa248140903255e1302f30865e1195c8915e119eb250cc53e2a993032b149c2d8c496099312a625a626cc4c7c28e1ad844509cb125642589bb029615bc2ce84bd090713bb257c9bf053c289843389fd122e4009c3f11ed5aee993cc36c4d6ca7a46eb59b26bee5fc3c9502b07d42ab3c4927005f502ae852e68e38ac093692a03af72e278e08c076a36e8c71e70d4f4e9c724b0933e215dc0523a44ba92af15830c54ea82967c5b19ae0c27df298b954fc911e5b072986428df28bf1153f98b5654ca503badabd4a0ed697ba5bdd49bca83f43dba52194c57d1edca7372a58a3249ae5451a6a8216a63659ada566dab6c57a7aad3954fd534f54b65977a5cbd4c35f5aa7a9596932b4f6879760fbb8786b186ac21ad205789d08a720508adcc4bf152f46ea95b6915b91e835615312286264a1d4aab8978114fef914d43ab8b9aa226ad216a8bda3449b417ed694da94f69b2e82c3ad35aa29be84653444fd193d6167d441f5a47ea565a57e39aa08de42a0bda44ebadf5a64da586a5cdb467b567e9bdda306d186dae3daf3d4f5b682f6a2fd296da4bda4bf43e6d99b68cb6923a97b6d6566bab691b6dbdb69eb6d5366a1b69aaf691f611bd5ffb44fb84b6d3b96ea30f48cd4b3bea77e961f451dda1bb68573d51af457bea0df4467480de4c6f4b07492d4c47ea8fe9dde818bdaffe2c9da08fd227d229fa54fd353a4b4fd3e7d039fa223d9d2ed457ebab69bafea1be9ebea76fd637d355fa567d2b5dad7fa26fa76bf4cff45d74adfe8bfe0b5d6f380c07dd20576bd08d5247d3cd466fa337dd624c3766d08f8cd78dd7e9c7c63c631edd267534fd44ea68baddf8d8d84677189f1a9fd29dc64fc651bacb38699ca47b8cd3c669fa8571c63843f71abf1bbfd37dc679e33cdd6ffc69fc49bf34ae1a57e90123c3c8a05fd9c0eca6076daa4da587e42a0b7a38a045400bfa358cbdb17024c3f8ab4b9ac0386c03a13e49251d48031891ef921630577f4266934f612cbeaf14574a934b4a59189157e588541e564628e3c18e9fa8bcae3c21e7706500cce187956172ed94f21e8ece7d303a9b2817e5ac4ecbcb314aa3e9a31062e8e3109c305e27d058fa329d4cefa353e87cda56cef6b42bccf62b216e15fd94f69523988e9623988e936bad20c7717a95cea4196a63fa9e7aafda9efe25d75aa986b40bd452d22e5023e52a2b354aaeb2526bc9f1ad8e97e35b7d43aeb552e7c8b556ea5b72acab6fcb5556ea62568ddda36e6475595d75b31cf7ea16d69435553f62f7b27bd5ad729595fa316bcd5aabdba495a17e22d75aa9dbd9403650fd41aeac527f9472a2fe295753b100769165303b57b9cae2a4e430af5c3bc5e2a5fcb0ca527ed8ddd2366155a46dc212e4da2996c8bd3c9e5593160aabce937832ab21658c25838cd561297285136b2f1e137dd9a39aaa09d657ca091b0072d2870dd4fa69cfb241da606d181b0e123296bd0852f12e7b595ba1ad66af681f68ebd9749087ed6c965c8dc416822404b2557a90ee621b748fde8e7d0d23be1b67fa93fa7bbca4be4a5fc31f96639a7792639a3f2ac7347f4c8e69feb81cd3bc2b8ce9d3bcbb5cabc47b18e58c727cb05ca5c487c8f5497ca8b444f80839d6f90b72acf317e53a243e4aae37e2a3e57a233e06467f5ffe9231da18cdc71b2f192ff109c66bc60c3e514a027fc59865cce2938d378c37f8abc65bc65b7c0ac8c6023ed55863ace1d3a584f0195242789a94103e132464079f2d5726f1397265129f677c677cc7e71bdf1bdff3052039c7f8422939fc1de357e357bec438679ce34b8d8bc645beccf8c3f893bf6bfc6dfccdd36dd446f97b366e03afcca6db74be4aca0c5f2d6586af017999064707d4d9ef928771fde012908ae14a499487c1280fa3e42a42650a4ac25eb98a50390b32d099a6d0c720dc4fbbc0286e87e37e388efb9138eea7c9d585f4351cf1ab71c47f88237e3d8ef89d38e27f94235e75e388af8123be3e8ef83638e2efc711ffb45c57a8aec3b1be0fc7fa97725da1fa0d8ef8ffe088ff56ae2b547f97eb0ad50b725da17a49ae2b54afb09aacbe9a216580695206980e32d01c7c73900118d9ad61fc07cad1cf82e51a43e6926b0c9947ae31645e290950ca2cb60cd2a6b3f759672915ac0b4ac540b9c6904d926b0cd9ab728d219bc12e809ca471b978693e4acb022eb88d2d4499598232b354ae3764cb78195e862de7a13c94ad00f9a9c8d2516656cbf5866c0dcacc3ab9d290ad972b0dd966b9d2906d952b0dd9c772a521db26571ab24fe44a43f6a95c69c876a0747d26d712b25d722d21fb1965ec945c45c8cecb55849ccbf5835c97eb076140cc170b7831b97e9017171bc5465e526c169b7929b98a909796ab087919b98a9087ca5584bcac5c3fc8ef922b07793929abbc925c39c8c3e5ca415e53ae1ce4b5e4ca419e22570ef2da72e5207f58ae1ce41de5ca41de49ca2a7f44ae19e4bde49a41be57ae191455e56a419120654fdc23654f3492b2271acb1582a2a9116d448be65202450b2981a2a59440d14aae0a14ade5aa40d1564aa34895d228ee97d228dac9d57fe201b9fa4f3c2c57ff89cec6abc6aba22b781033443790c905e2296391b1543c6bac323e10c34002778817a4ef20264ba91353a5d48919723da048939226e64a4913f3a4a489f920697f8a0552c6c43b52c6c41290315d2c956b03c50ab91e50a4cbf580e23d296f62959437b15aae01146be4ba3ff101fdc61354d4e0622e9b2bd815e20a73d57145ba9c99fcd88c7ce36feacfe585a3bd2bc1b5cd95042535723577b571b5cf8a1e2383ab9375ce2fb866c2d1c5d5c3d5c735d035d435d235d63509f9d3640c84ead70faeb75c8b5ccb5c2b5d6b5d9ba02e3b91b7d7751063abdcbae026ae6f5d3fb94eb8ceb82eb8ae581cbf580158ba28c11de869977770bb0037b84bbacbba2be2b50339e58a16dc957d54832286f02285ee9e253716dcd53c2910faff03a18127dd0aeee44cea06c310cf10773d893719a2af1fdc4d00e518ec50a8127bb95b7a1e73a7ba1f7277767773f774f7730f720f778f728f774f764f77cf76cff32c702f762f77af72af02cd50c5bdcebdc5bdddb3c6bddbbddf7dd87dc47dd47dca7dd67dc97dd5433d7a0ecd9343f221e4949fdc23de1add9972ec3f3633c74676afe7ec97dced6cb585ffa85c92c7b37bb0561de06edda1945e7e312910d3c0d30cf8adb0566320d56370d51defd70b0e994a3ed50838267aa640f96970ccf12cf02ce11fb8a38b1a624ac6948da918e38871c5548ea966ff298b1f5840bcc70a31c931f5f0dcc43330a6a567a05f08719fbb9910930a474ffb4f310fc574760e711d71ad8be916d33333165726578ce9e79e58b8e0e99233c40ccaa6a3af3869cca898f1319363a6c79098d931f36286475ff174b9960b693bc910b3d83ae71ddc4b20c57e38963b5bc5ac8a5917b3c5191db33d6637c68e95319066c4f543cce198233147634ec59c8db91473d54925cfa93b8330768a7ff0f4c9199ca59de5e03c346770efc927f4cf112467c8ad0bce06ce7067b4d3e3ace2acee4cb1387eb1cd00d37207672b673bf79cbc83b3833b23cf50a528c1f9983516dcd5fd83a7875f607907e71838ba3b7b39fb3b87e0f508c971a7e40e8e22fe3927fa886a4509ee063238a758e71cebf1b34335679a330d57e5df74f0789d0bdccd1cc9ce398e64199c0b1cc9ee66ee6f7207e712e712ff1a7adeca5debc8a0fc82bb95bb95ffb533dd775ee31ee31e03f75ce01f9c1bdc0bacfae41ddc4b9c5b9d3b9c7b9c07dc4b720647b2679a679af31be737f2ec9996a3c66d72d7d8f9433e6d7b4b83bb9df3b8bb9d159ca79da7a17fd3316c80909e4758937f709e735e96f99c19983b67d89a47e86085589649dd5890ad146b2bc2487ecc33d6fd1884eeeeeeb1c112338327c917865e3fc486806eec952b0c896d1f1b06c119eb8d4d884d8aad13db28b6796c9bd8c85c9cf61e1ba4eee409f384c47689ede1097667789adf7888ede3697363a1306de4697f632176a00ceecb10b2666268c784d8a1b1233d4ef71cfb89d8b1eee8d84930a766c44e93337eecccd8b76217c52eb39f89fd367665ecdad84db10763cfc46e8bdd69bf10bb17e86f637f8a3d019c0bb1575cc4255c81ae92aeb2ae8aa0225cf62bae545765573557b2aba5ab9bab9e83b89a0095ea7ac8d519ae7bbafab906b986bb46b9c6bb26bba6bb66c36c17ed1ee29ae708742d765d72ed772d8763bf6b956b9d6b8b43207dd5b5ddb51b29190e3b02817fc475d475ca5dda7516f25d82f3d518e1a6ee70776908ba3bc851122919ca39ca025f5a0c30abc24c9806338ed45b4b50aed6a01cf8db4cf0fcd2c6c9b64ab22c8d4c6bc09a9d33e7df9cb3a335db65ce6c79ce61993352f60c8473c9c44c2bc17f7ef0e9739ffe95ba36a7ee044de9d37d59faeb1a5d924b4758b29f5b761ff39333cbba0099c9a9af65ab61405d9187f49e83f609068b638827c413e61ee1f13aea7912fce2a5ee2eb027205f887b0794d2079e768f3b03620e78bc30a3fce03eee3e0dfd711924b1071cb2dd3a796c9e60792768c748b893d3e3957794f78467a8e3a80c74654f2390c43672fe43c9e904fdd8037a6f203ce148cf58cf2468bb7ad076332383c487eef0886e11d5dc4118c26588780829eb2a282239a29e8fdf24a2898f07e7889611a9569a889e11fd2206450c8f1815313e6272c425887f08f99d316db75cf1326e5ec4f488d911f3bc1efb1978004fc462fb05798eaf2343c42a08cb2502bd0e388d22b6446c8fd81ddfc80a715b60ece0b88a2c1db1df5d25e2b0751d71c4cf4ea92231e268c4a9885399d71167dd2991411197ec6d22ae4652d73c57bf481dc6538a2c078e7210c223a3e3a6cb10590582c777ae9e172fde1bef8d4c81d000cecde06825395688ec600f8b7c2cb27b64afc8fe91432247448e896c17d921de7b2d17d23a232746fe0038058e1d18d222f744ee80ab3978b520de09a10b5c7f13f943e41247d9c874fbda989e916b2237446e85f83d910722bf81d81fdc3fd89360ccc873a40c91c7ed4e7ba4fb87c8d378754ec6445e8eccb033bbcd1e6c0f710db287418cd3eeb527c8bcf646f63a7040f0667833eccdedcdf1dc2666b737233ec9de3e3e4906770789f64ef62e706e6eef61ef13df3c33c4cdb60fb40f051c0a6164dceccc109f609f0461ac63947d527c82e4b887d8bfb52f43ed81f3947d9a9cabe42129fb4c19637f2ba79eb12fb22fcace01d7cb7c390eda57dad7da37d9b7d977daf762ca83b27ca4beb5ff0463ec84fd8c738c1c61f62bee21de1407910704e108f4821682ab928eb271f3a42f26110e47dc3c19e4d9e1f236f036705486a39aa4e09cecec6e51d216c35f6e4ac5df816ae248b5ecb3cc33c6b6cc69bbc9d4800fc1d139deebe816ef75af71f4c4d0cf31c8bd263ec131dc312a3e41066f33c72a08d31deb1ce31dabbccde07a32e276e0cd76cc732c762c87f8758e2d8eedde66715b1cfb1dbbe1d81fb7253380f638ee3eee380a78d971d87124f30a0e393b1e8fd2817fcaa2813aebb884b42f38ae46512b5554b9a8a0a8d251e5e2c33c073d07a33c9e83f16151e151d19957519ef83019175505f8d52d1aa894a80692b64254334bf747b58a6a27cff13dac206798e83612f12a5806c88fe7a80ed6392b38a34680d60b9121ea3138ba5b5751bde09c19422446f58f1a123524eb3a04f285c4b78f4a8b1a1335256a221c73e048035c10775586a874084b7ce735511ba236801ec5101a161a16b5d5d3286a07843d703e60f1a34e8746467de32c0df803d2a74316c8e02c17b220f32aeab8a44223253a4b479d8e3a1775392a03e4b94b68647c97e8c8e8484947b3503c678768dfb5e784efda161d1c1d121d963b267e60fcc068704ea3bdd109f10343c36288acaf0cf161deb45038bc69d14999bcb84bf13dbc3f44d7c96c7768f946b2dde521a9e8e63226ba4d66df5821ba7d74fbec1c70edcb917780f207467781a347741fc0a1d143e3c3e216cb103d327a24e058794098143d2d6eb16720c42c97217a66f44c8970bce5e3c0397a51f4b2b85571aba2574a446aadefbc296e5d6688dee63bef8ca81cbd37fa0ce0c1e81318be8d3e11515986ccb3a4a27fcaa4b338102bf3c9168bbe205bcd6abd90f4ccb69341f2427ded6ab575f415ef37569cd5f29e69f1ed6304ccaf8b6202f15d930c153d8b3c8bbc97e55b27ef65cfb698269e6d80c9f27d534c6549e17535e4d593b1312d6352631e8ad90ffcbd32c4748be90c4737497bc3dd436216c7f48430286678d6db1df9c6a75f2ecee298e5f2fd8d373c664bccf698edde14d0e7eddc43e267c6ec87e3b0b7830cf149de063147ac3735a0dbc2e3ebc49c750e89b9e46d101f5c9820dfecf85d87c487c8773cce2049f985b01b0b526a4223a57c5d1ba48cf962c3ad205b3e674f65f75866ffc447de58f04e9101456b892c07958b7c0304c15bda5b3afb89bde9decbdead323853203470368b5bee6ce59d02b2b026ee94b35ddc3c670777b8f3b1b8e9d2bef1368036066bc7d9dfd9cbd9cb9b22dfb938c7c07984738c73a2738a33cd39c7b9c0b9c499ee5ce3dc90e9c94b9fddf983f338f8c7e0e13a336259ac2d36383604bcbb4c6f2e873f17db49fa71b17dc01302af07c2d8d849b1d332fd1c9f8f03fe8dcfbbc9dbbf915e0dfa387096b4f471ea49efc69b0176dc10f071c643180e9ece64f475a47f63f93ba3809e0c3ecb7038a6232d83e45a5ed051d759d76cb0c116a3ff7316bd9fab703ee2da82be8f8c3feb3a2cbd1fe09df505c93d05c725d755f07d74699549eb246eb637256e9ea50f43c3509fac8a5b87366d69a867393846783dd2d3896f04dec815f04552c0cf3800de05586d7124dee96e17ef942549af20beb9bb3bd828bde22a820dd1df677f8c708f91b642dc3cf71479b8d360f69f937366772f80b97c89b4ebe3caa28fb5c3dbccbd07e6e00371c9607d5916bdb4e92ffbac7a069679a63d1f89b63c5af1d27e8feb171a29fde94c5def69133fd0d31eb44ba7b854d0bd5d7c3327d8f5a84141577a86ca435af871ab3c93726ab788cad2def7bc055a689967a567ad6713e8959da04b60f6f67c0b73ed4f52dae226fbee75c673216e5dc8926b25c973258ec489b8c0b8927165e32ac639e25c7195e3aac525c7d58b6b12d73264495c6adc43719de3bac5f58ceb0757835042ad596778dca8b8f171930bee2fb458b6c7ed8edb1f7738ee08e89eb0b8a3f1ede34ec59d8dbb1477d54bbdba370864ad34485bb8b71c1ce1de68e933802556056ca5eade14a4c13e82be6ce56d079aed316f776f2f6f7fef10ef084831c63b11655aeaf639de05de25209fe9de35de0ddeadf1edbd3bbc7bbc07bcdf84a4cb19cc7bdc7bda7b0ea43a03cacc006d24ad15166f43ed869a29be874fa738c18a4f006b18fc14b082dbc4b78fef142ffba70fcccc43e347c68f8d9f04611ae49819b226fe2d42490365bc32811075863a835016c002888a5f1f33fcfa58f0787e37d178024f2036fcfa3880d7e4b54920afcbeb9112bc116f494af11ebc0709e33d794f5281f7e2bd4845de97f72595f848fe3209e733f80ce2e133f99b248ecfe57349553e9f2f22097c315f4caaf3257c09a9c1e577dd497c257f9f24f3b57c2349e19bf966d2407e852bbff3e6fb48637e901f24f7f1eff8f7a415ff91ff48daf2a3fc3849e527f82fe4017e865f260ff3bf0427dd842e82485ff9d52d19244245281922bfbd25cf89baa2151926ee17edc8cba29f7891bc22c6880964ae98242691b7c5ab620a592c5e13d3c91291265e27cbc49b622e592e168a45e43d912ed2c9fb62ad58475669ba16483ed0c23507d9a0256a89e423ad8656836cd592b5fae463ad93d689ecd2aee884ecd6559d912ff5ddfa3ef295fea5fe15f98f116c849223b6505b28392ebfe3253fcb2f79c949fc15e15f029a053423a703da04b421bf42dfbc867d531efb261efb4687bea940dcbc22f45030f65022f4503cf1e257e215b09f82b19faa413f2543afd4e2b5c85d3c85a7408fd6869eab033d579784f27ad07f95a0ff1a917b7863de18384d785348d98c37831e92bf741dca9bf3e690a6056f01bdd2127afa6eec69037bdac09e36a08f4713858fe56361dc8ce713807e197a5dc55e2f0bbd3e9338f82c3e0be8d97c36d06ff03748493e87cf8171f3268c899238264ac198980ff402be00e8857c218cb345304a0c1c25068e120346c90a529ba7c35861305656426bace5ebe15e1bf806e2e21b61dca838625418313b4910dfc577c148ddcd3f27c5f81ebe07385ff02f80b317c6930dc753208e270dc71387f17414f0388caa6230aa4e90487e929f24767e8a9f02fa171867761867bfc3335ee017e02e97f81f40ffc53388222010557eff0db42e0c1222bfff262544a008047e31518c3845108ccb001897c1409780d11982a3b3048cce30c2440518a3093046eb1121ea8b06244634140d493dd14834064e13d194448866e25ea09b8be62445b4102d48926829ee034e2b18d955706447c1c87e965031480c2215c5603104e8e7c473400f1543811e2686915a62b8184e6a88e7410628c8c058c071621c2854f9abe3e5501eeaa23c84833cbc466a8ae92015d5412ad220f675908dca281ba55136a251363c281b65e4b7ec44915fb3034ad9d0513674908d64c05a5a0a09d06a839c309413a65dd1ae104dfb4bbb4ab8f6b7f63709d232b40c12a8999a4982740252148852640329da4d8ac92fe089a67fa1ef255cdf0772a5815c7d49caea5f81747190ae12c46694344a92e24629a31489354a1ba5812e6394013a0464af38ca1e07d97392001b982d84a1045abfe3ada30406a3043290c0d7510255da957625c5510eaba21c6a28871e94c3e228872a6a4a1d654f45d95351f6caa0ec85a3eca5a0ec3951f6caf286bc21c44a094c44098cc35f992f8312188e12e844092c8b12988412580935ab825247f918fe924ff6381fc7c7012d2590f2897ca24f0e399fc2a790ca288da5511a2ba234964669ac8872580225b004ca5e09943d1d25ad164a9a8a92e6e2ef836e5640de36409952d2dca8a11594375e08790bf0933703e4ed28cc2dc7f83128215bdec250de2aa0bc85a1bc554079a3fc1c3fef933ace2ff28b404bd9a3fc32687d4b02293705f1c92117545082ab31606473217c32590a6532186592a34c3a502675944907ca642994c96094c94a28932afe767f15944c1b4aa61d25b336ca647994491bca6432ca647594499b6823da9050912a5201a54c3294c67228870ce5b026cae13d28870ce590a11cde8d721822268a9741e65f1193492c4ae35d629a98067c2993355026ab89196206f1a2349644698c44698cd7140df491564c2b0e7218ac952014a5514369d4501a3594461da551d51ed01e200928932acaa48132290a94c9003f9934502605caa48132595a3fa01f200a4aa6d00fe9878840f90c40f98c42f98c41f98c42f98c41f98c46f91438376a28991c255343c92c8e92a912e5ef31d0128ad253ae7755e42f32287fbfa895037c41fb0938e5901f85fce94807202d7ffdc7f73bf474a9dc9141d90a234ea12a8c0b45899123458916a0bb944318bbc687badc6b03cb09911c3a0cec0c89e5817310d31c649d64991295ad4853a46310a3110f21ae411c88e890486648fc7b292f0b982e5119c8f703aec2341f6169c3900e41fa088776a5f2f7af143543222b2591bf80b808f11d8cfd18ebdc099ff74dc43598de8ed804d18b782fa6ef8e38024bf804d3cf46cecf78dfaa58da69c430c9d170df002d0e391fa94301df43bc17f1a38cdd928378af44a19b9780deadf6067aa4a4c51388334c9843f908c457f18eef611d26230e42fe58e42f46ce4b58b72711e7e2ddf723ce47cebb886f63fae5483f851882784496a61643fc1b39fdc926ac15d4991cc59aef96b5254725821695779c8238011147915209f33644ec8a580f7118c696f1952c755271cc751e69dc2940eb8d380d7108f25721eec6f1d94bf63e3f8bb1fd10672062c9da4c2c0dd3f3337897207cd224c4fbb0373720fe88f829e25144ec2f7617e6c291a356c7726a21b6c13a6c413c86b813f10422470cc312b09e3c1939bfd013502b2251ef8538157110e27489e214a6f900730da4206b9a8ecf8252296a6399d89efc116c811138debe47fe46eb89940fa1557749be98435d50f396f40dc025ac16a43c277b4d2dc72a409a07914e666b01eb4a9ab6443c277b532d673e2dd3200d16894c2369da52a21e83b5fa42b1caec0ef77d816e057e67e48f94a837c2e74ac627ba249f457890df1ed30cc627c267d16b61ca044cf92ba644b9e33b10ef971c863a8a7553a0e62ab630eb85b1bb652e750cf69140fe04ab65909e857c1c87e24b4cbf044b78929497f324a699215b890d91eda6a134296bb1866f218d5a42b8115b6169516a2af09761dea1c87762c9969ea98be840ac866950eed876442bd767187b1c4797d56b96c45d42ba04d2cf205d124bc66751b7225ec5581c096a4d4c83d2c4a6624d50630b6c2b816386a3dcf18ef82c58438acfc522111b23a25e529f407c1ed3cc411a35a16a4910a6e7989e633ff266568f200ec794a82155cc4b5722a256618988989e5b63fb5b447c226e8d5ed4997c1be65a8db81711a55845cdc0fe83cf85fd2efa62fa85183b1a632d3d9c8a8863406b8d4f8de995c7918fda9b7c9bf10070ac31332963a29c47300dd64d398229ad922d3d89da55a990f104702e48a4a80d14d41ecad20cb0b3288e55ba09737541fa69ac553c72b04c5619d1ea91f7110f23e218e0f874ec0fa4f179d570e458b392a5ed713c50ec77da16119f8b3d876db20fd3a0ec280f20ee93b2af5c445c821afb47c4cd8821885be86bd0265b605c28ca7ad400b390ff35e20ed4f62760f650e8c712c909e42f45ac82f83de21eccfb38d29b90b6eeb20a7109ce6e3f226e460c41dcf2f731795fd42db390f335e20e9c594efcfdbbbcaf447202f94b11ab207e8fb807f33e8ef426a4adf25749649f639bd490da89bf866dd50e5b7812a2354b2e4144b9e038d7f057105f36ff96be02d2384371d403aca535db22e2d8e338ef709c77781a228e2e3e0a4b18853d750511e7478af3118b461a350c7d1dfb0be73ba5544655c0501c69d60c8e52a63e8a7423a4031171f65470dea1ad3212806343fa6bc474446b0ce32852508329a1c8a98ff43c44d43614db472d8634b60f1d9871bfdc1f0dd35876510744d47b2a6a218a3a8dfe861c9c61e949c46f704cd640fa20c6a2ad4551cf709c2928cea414db50b5a4bea9653d22077b4aa9887c4bef9d97ed49ad76407b43455dad587261c95d73e463ab2a8ba5aea6c37196fc4b7b5ef682f626629a44fdb02c591b8af416e477943a5cda1540bf2235b9a4d56a12d95cc4ed88cb103fc3d8e3688724cbbc8033246209eb31b6a4bc17e00ca9e191f313c676424e27acc9509917d0a2650d87616d87620d0763aebff12e23101722672be2552c6da8ac2ded87743fbce3648c0d423a48de0bb0233eef0cc43444f98c35f159ea210e459c2a5110c428c4004427debd216247bc57125ae0cf2246ca3a2b11b26440f914f3b0342c81b5c0fa3c89f802a68f90350194b5ea86a5cdf5f1a156ca492ced0496764296a6be897957e1dd23111b237a109be15d86630927b0e413d89b5ecc35c7c797cf3b095b6312def16b49b392185b0173f546ba07e65a8b29d7fadaf079291dc82986ad771e6b7e1e3965f05e65b09e65307d19d9776a88ccc512b16e5843fe01e2b788d883fc7b8cad8a772c236bc8b761dd5ec19e7a4596c64a619a3ac89f81fc19d8c233b026b3918f25d33731f64de4e353d365c85986b5aa809c33385ace60fdcf60396730cd6ff88cc531cddf58f3686c9f68991ed07a6a0b6509a7913e8363f534a6f91ac7c95388967d3e1f4b3b8de59fc6561a89cf82cf4e9762094b31b695f41f690bad39621789d2c704744b440fb4a5f440e92328d12da45fa94e957c75aaf42ed5a9c87f09cb198de58cc67246cb94800e4459da682c6d0cfab356bb5d1147004b2076c5d8ae98be2ba6ef86f7ed8aa575457ff63d110c988ed81e7191456b0765ac443a104b1888bef040abfe4cb6f973e8a596c0f156024778096c4fcb0b0ec55a85c8fb024a2f7b0c3e571f0bb1ccfb30254aae8232ab58ed8ce35609c131395fa6511761cb2cc25cc31007e0b3f4c7faf4c7a7eb8ffcfef874fde53b246a79d3ebb1e6eb31763d724621baf1ee9fa147ff19d6f3334c5317d3d7453a11d33cc2c13b509e46ba81e6458cc21a7a11a3a47ec6ded98c250fc75a0dc75a0dc7d29ec7da6eb2bc7b1f5f729e90a8625fa85df049bbe2935abdd6c687b2e4a790ee89b99ec2329fc2bb3c85795df27d18dd81b2b0037ba131a66f2c53b278944a4b42ef46b4b4dffb8887113721fe07632f238d12a486638f7c85fc572d1acbdf899c46c8d980b80339f83643bd88380af9df209e448e61e979acff50ac7f4d6c9338eb8d078ec910e4bf81ad310063ef473a00697c7fa2e22852ab23e76d890c47236d85d89f87491b12efb5047134e24ac434c46988d311c7e1783bc88f4a3b137115ff13f8f788d6f2fd80a4957e486f46ba8e3825ed5249932362ad7c7ba01980c72c941c3a0b537e8db8034b2b8ef457889d1017630917c54b722f57e4ecc1943d90de847804f17dc4abb264e530e251c4e388ab94a6b2b6ca5c595b492bfd90de8c741d9a246b2b697284eab2b6f441594f49d35998e66bc41d584e71a4bf42ec84b818f35e540ee19eb392b30753f6407a13e211c4f711afca9295c38847118f23be015eb8a2cc411c8e3819710ae21bd80bd61c37054720f2f96a2b3df2d11ed08e488efab01c2d62166ae94a38ba1af0dab87fabccfb0ea26503ac467a318e4f9ca3398e07feb27517c45710b17cfe22e27844b44618da271c67768e6346ec437a00c6b6457a18e2f3882f21e2f8e738baf818c4b188a8eb383e111fe2b3d366200e461c22d167770d41fb6a085a47331091f6d94843d0fe198c3804ad8e21680374c4197f08cef2437046b6e677a47df3f2109c792dec88b3ed109c6187e06c28cb3c834f172d69c0211231ef794c731ad39c467a29961c84773f6121a66c8192de02dfa0b6906f5c690b94d02b022d55f9fe13662b4997401ab51f204794e9bba266784f5b8b7390c0596630a2bc4b096ba6907c981d046a578173811d51a0e617a8db1151b7d445ba817c5f0e188cda58deb19b4f0373445926de1d34304714a86f3922d218db18e9c6488fc6fb8ec634a3f12e21b26d018b2306630f0ec69e92ad7712dbb611d23310cf4b849e92f437883b10f7217f14e63d819c2e58cf0178af10c4fe887511bb636c75a4bfc25c984649c25a2dc4a77b186bde0739ed650bab4138ea8a593618b6ed67f85c75adb90fe7c110897429a6790d71b385383eb758b61993739635e3a759882d3319697c1f4e9b61997d307d076951a8b5adf911cb1966cd2c96f568cd2f38860dcb6eb46c42cb2ab366228c1d849c7dd68c83b65c239cad66207e83b80fede751485fc06734d106307db3b3ace7fd88ad10adf7f0361c1bef58b312f2bb23bf0bcebf03708ec6f90b6a6ed924e5b12fca635f94c7be90741bcc851626ad87a5ad46ce50c4a6d628427e3b6c9f084c69f947e72d0bdfd20c96ff6559f8c80fc6191fad08dadc9a4f314d7fe4044bf9521721ff205a3baba4a5040816a6720069d4901425572903cf48bb9e96bbbd0ee8fce418f21ce991e397473377e62c93cf2f93e6ff8bd52f16f2b74d0bbb7368ee3d02dc7ef52bf41e02f81bdfa591fa8f8f53367bdfb96bf6c33c64ed5387e7a37217cbdcbf102ef7c0bb762714f37841bf246eae374f5a7be0f9aeb1a5f2dcc5c9f7cbfc85db170f537ee73b2715b49784dfce6169f9ed6b91ffaf94e7fdbbf9e66f397e51fdbabf8a5eb8bd2e72ee2a61a6e5f855f9e81bca5e21f76ffce7b76342662b1666cf84bcdb35efdf92f7df07d8b797e7e2ec5f4a37a7f9c720b53cc76f3e2fc9dcf935f713147e17d06bf66e597edddd3e36e7b53b025eedc33a55b4f6e3320fcbdd7b6064af301f319b417d38f4d68fb96b6876f2fd46fd0053be75ae98736f64f38cdc53d6fa257cb9b3acdcedd1fa657cdf7e452bb26428b3bc19e64cb3b7ff9e98323fe0607977dcab64074aa47fdf34f36b2fff1d6679e65e02e629624322ceda15c5fc1dee98fdebe53c475b16cf1af9b1e61f79f4c126b94f41969c9cce431f9cbf91dd0ab2762cc81c89c56ffb4e1d33fee19fce2eac2e2fd21e7632b7d56ad688f9e79fe966f72ecff76f98efdcf25fd24fe1a0b78aa3d43acda316c74f9bafc65fe6cec995fd51298b5702cbc8da171874c744d0cd4e12e1274f7bf2dac3257bcf8102fe8afbceb5fcf7bd201eebfefe7d93635f1e6ed90da0edec396559ea24bcf70a7f1d91b76e455df99eef99468056cfb1037aa665927b1f851bfadd7f7b41b344ceb167869be930173d025465eb1e19737cbbb19534879907fdf72186989cf380cfee01bdbfd81c8a943d0f3b290f0d670ec81889fb7f8fc87b8f94ccf930afbd22486b5f5f97cc57be3bc368d90cba3edeec21e7137917f3c98c8b3287f91af697a5bfbfce6c1bcbda81796733c4c93aad83dc9b7d3a22307bc7eeec3b649cc8d9bae61898d7c667eea497472bacf78d9489e694cc99d88ccf442532731718a8a5b5cff5ec4cdd94ada3fcf79bce1ce7d027e3f31f0819593b1158fd987bc7eaebeacacff2b76472de21ef9d3f80f6d5efc6f6d02cc22e425185b7450bf157a5507ec5f59fe7c982f6f8c9b6b6afd9e3f1dcb5bbe514fe9972cad3f5edf9c2ec41749bf6cb1871c7ee9c5b4e87998fe76f239b0b32f76fbb769eb9357b72ddec6ea9fedeab9f8f976933d7f41b5fb9777a1b90a59dee583f5cf7f9f2d8f9307bcfc2ebec83dcb170fb265e53faa822d7f9f79bc85358bbb0e19d91a7fceb97ff2ed8b7ca3fb955fb6c17be7ed9e3cabc9483bfadd0be49c7ebdcfb1fdfc11bedd4e57e768b9f45673e061eed7a7fdbf6dab6c191b5bcc0b7070558aa39754f5ef680e9cced25fbecbdeb8ca2a2db46ff982edb5ba854d7ee121aece73f8dbf25f5d89f9f1d5234bb295f1d612fa4bd6727efdde49dd3aef77eaf107f1d6f4c5fc899d77a7f77ed7383872a2525cd5fc6f3b31232df005e6f6ecf6c274bc6aef1c6ce65ef1f27cf32a5d9cafc39d79e72adaf27a7b7e02ff33dc43f6553b62ee408d9914506e6115bb087d2d02ff7bfc732da9e2dc999bba89b2dc1b31e94dfb8052d9f732c5db38bb7d900df9dd6ccdc613ee3625e3ad2ef7f1e8f99f3cd87cd0639e611890c736fcf4bd3e4f6a8af6b97cfcfe6e596a27fc3ee91b75263c9b72f77b86a250b3313e4de11dbdc9efdce2cb73ce518090d6fcd7edad79fd5727af2f9efb55d909d51c8f711cb6fd6debd7eae3cf706bdeefb72f380efbdd38a6cab11df321a703e88ef59fd535bef1f03b218b170ec433b71a225b7f82e6d69ce3b980fe5f64064493722957e693bfadd3f33f6d80d9772eddf0377589e1e28a49ebafdff772fec5fc322c6677b6c15ccabd7c46c96727a539252e136789d1572e5ce77176bebbf19f8cee4afc2e8f23cff1b3c20f36d9bfcbf46de77b8f59e74febadc9c69ae33f7c8ffca66bdabad99652d2c4569be9087af149c55aafc5fe9d35082f58ed99efbfd83fc8222f7d398952cbd92af46863b40cdd665dfbd207b2fe76c62be689e3597e39bf49732fdbd4cbbc19c90f31d09c4acf0973e5f1ce48612ac672a9bdb47843b687e57bbad67caf8e23acf54d1dc0d35fbb93036ac393be7ff3fac37ba663bf95fed5c69bf2ae4286897a985328ee4f14cbf1561eebb993fa9b3c291ea9e2b6e1dc9febfe68b593e85c5f57bffa034b8596fa040bf6f392139fe37dfdd8f1a9655934cf4af7341adff4ffcbfb9283ae226ea57e0174f23fef516f8a23c78436feb3715d7abd13eeb0d63fe73503ef97667e5cee7db1c82ff9bcef35d7ace6f73ae8df5eda99edf7f880a6fe799830b9a936e77abff83bddaba88f96be769f1f5fa1ff0685767b77466ef824550c01bd6ec770179688bdc9ceeff80efed9fea13fc5a48be1139827ed0fa1b1f6598db7a631798f98ec6ff0e7996b2ab10753b9cbf5d5e887a16ea9b44bf3439be49fc87ffaa90ffb1bf9cff31ba26ee8b0273fe659ecfe9dd989b7ce7ad7ea93ebc6e0d36e5f0e2b3b8e687d979f10be6ecab6f114fe65b0ef14f692e83e3747e29b252fe9a0fff73df798dcf069f6f667fb7b13d57ea28ebdd44ee989cf6b2ffd7c5e6f63cbf1eca2f6f54def5cb3f458eb71ddbcd89192748317322ca7931e03d93871734a270d6919947ccb5daaa70965521befa5891772dadb197d31eccfc06e566fe3256dc4ced6ec7fc5fb4ef5cfc73e72ee99fb71b7d9a3bc7fc5a88afd8f3efa7fdd65bff3b69c55bb390ff97dd457ba6ff9939e3cb42a4f9aa20db25fb7bb13b3c2a47ddb2a262ee44fd8ab656e8f6f91f05ad15ba4eceefacf514b7a4f56a16f9d9a28a588528f3e24d9451fe8e8a7747f27fefefba7d702be6dcfce6dfff755dfe2facf588ff4b83d31c6c0eb33c577398a4504b0f2b30872f16538ecd33c5f29c77b8e9ba0dcbafccebd5d1f767cf5fffe67e5f6fbd1bfc17f6d0e19cb3daedfacef27ff2ef5fbaf62ecfbe9878fbeff13fa06ffecc717997efb81d7f250a519b227deb46fedf5fc17d1754a8322adce008fae9ff35fb1df90b2c44dfe47eaf3fe296ac30bb931a6bfdb594d928236b0d528eb501592b84acff821446e3dfb8bf9beff7d1d7fbfaff4ef583f70ef6dd8002e2b2e607b3c69d194fff7ff9fbd76aec5b303fe1b7e517e57f54b2ff272429ffaf84f27ee3984f79bdff05fd354e7ecd9091e35735cc81ffe363f0151f919cb76f780bef50b4bfe43bd43e27725caa85ceb7ab50294afb31aae54a129a2b4f91bea6c3553d8bfe278665b7ffbfd7cfb79aeeffd49cf84fffcff686ea764b7e03ed8efe352cc0f76e4db2bf2b6b5880b79e79553b17b775566c7f12ac14f3ff4a2dd72fcf742491f9be15a8734dca8659f5bbf64d5cc77fc23abc556fad6fc25f29d2ef12fccbc65ee6faa846b7eaed8f59f6ffbd58b8719ba280bcfb6f437d8edd50ea6559d4d142a5b7de415aebb9b46bad31688b42fd47f6462ca6cc7535becba8c2eb88427cc5dcf1663448d1d648de191df00fc9c20dfd2e8bf97116b5d28f6dbb8df59b788d85107ddbee749bbe6e32e7fe1fd19ab7747df7756dd86012ff8f3d59016bba6eaabc9a77bcb30afc2dd57c735dffb7546fb1edf6efb2c56ec9fc54e8f6b9f596b8f97d8ecb3285d5cc39be852f936fb2727ebade96476c4001797d76c1cdfcfedebf44fba5e16f4ada73d473451ebfe49696eff5baebe908d35e705979e43802c70f37f138ce5bde3eeb6fb136b8e5567c4116ec8dac52b85373ee0daff809ce83baa5be7a017fadffd156ba9c7316bb4eeaac99cdef77bc49cedf00ce91fe406e4b37fb1b2973df1dfea2b5205dfe6f1bcdbffe1f7c9770f426f35df77f96e883962a30895fecf5d7a215f9493ffc9feea75ffe0595a0e47538e4378573c90e329dec24a7c826c5a61c20df2b07e9fdca12fa0004177d10829b3e4c1fa71eda8d8ea689f4253a8ede4f27d097697bfa0a9d057173e8e7b43bfd821ea269f46b7a9ecea517e955ba8166a81adda61aaa8dee5103d5d274af1aa236a15fabcdd42e70fd84faac1aa30e569f53ababc3d4556a4df580fab5fa8cfa1ff53270af325d9dc16c2c485dc08259b0fa0e73b3caea125685d554d3592d564b5dc7eab066ea7ad682b554b7b336ec1975071bc006a8a7d86c365bfd85cd6173d4d36c2e5ba4feca16b3f7d5f36c353baa9aec382fcde279082fc73af1305e913dce63780cebc6e3f9ddec099ec013580f5e9d57674ff19a3c85f5e475795dd68737e24d595f7e2fbf970de02d784b3690f7e03dd820de93f76483792fde8b0de17d795ff61c1fc95f6643f90c3e838de533f99b6c1c9fcbe7b257f87cbe884de68bf962368d2fe14bd86b7c054f67d3f94afe3e4be36bf94636936fe69bd95bfc63be8dcde53bf93e369f1fe407d952fe1dff9e2de33ff21fd90a7e941f67e9fc04ff85bdcfcff0cbec03fe97e06cabd04510fb5c048b12ec80081515d841e11471ec3b112faab0ff8a44519dfd2c92441df68ba82f1ab073a28568c12e88d6a235bb28da8ab6ec92b85f0c657f88e7c58bbc921823c672874817e93c46d3b540eed4c235078fd312b5445e45aba1d5e055b564ad3e4fd01ed0daf364ad93d689a768a7b453bcb6765abbcceb685774c25be8aade84a7ea2df537f94c7daebe909fd657e82bf9effa2a7d35bfa8afd7d7f33ff44dfa567e59dfa67fc6ffd677e9fb84aa7fa97f256cfa2ffa6951cc200611c50d6a04896023d8802733c28c301165841be122da883562458c51cda8269c461da38e88351a1a0d85cb686c34166ea38d912a3cc6c3c6c322dee8647412958dde461f71b7d1cfe827aa1ac38cd122c178c998286a19af18af88fac6abc6aba28131d598211a1aaf1b334533e30d638e686ecc37e68b96c64263a9b8cf78d7582eda19ab8c55a2bdb1c658271e3436189b4427e323639778d4d867ec133d8d83c641f1b471d2b8207a19978dcb62882dd4162a9eb3396db162a8adaa2d410c0fa81350478c086816d04cbc10d03ca0b91819d026a0ad789150e54f90cc3a8493baa409514853d29630924a0603fd1c04858c22e300c7430823132028e46590640692bc1de84f419e43419ee55ed49f93bd40ef235f027d807c05f441f235d0ff81104a8e926380272028e4248450d00172a7439b12445c4a71a5b4dc174a29438a2b214a22d0d5946a244cb947a903745d652061cab3ca30b9579ff23cd02314a895325e9940ca281315b943f9cbcaeba49432539909f42c653e94b350791b70b1f22931941dca4e5241d9a5ec2391ca7ee51029ad1c568e9320e517e534e06fca6f8067952ba49cf2172d47345a9e96272a0da39140db695d42693d5a8f28b401957b1336a35d80d395762555a59e02fa25fa12f1d0b174acdcf1918e037a3c7d59ee2e46e54e6093e9abc099426741ca397481dc3d9d2e243a5d44df26822ea6e9c0798fbe4f4ad055740db1d30fe85aa03fa41f42ec3aba01e88d7413f037d38f80de4ab79287e9c7f463e06ca3db81f329dd41c2e8677427a4df4577016737dd0db19fd3cf81fe827e01b1fbe9578007e921b94318fd0ef0083d422ad1efe951a08fd16390f738fd0de8b3f43cd017e855a033a8495495a80ad155aa1a40db541b095303d4d24087a8cd0855ef559b03dd426d4114b5a5da0ae8d66a1be0b755db01fda0fa2011ea436a17a09f5007904075a0fa2ca4045d0cfc61ea58c071ea14b937ad3a1dee32439d413aa969eafb40af525741ae03ea016253bf52bf225c3da81e02fab0fa358900ddfd03e08fea5152493da6fe01fccbea65487355fd1be80ca693f2cc6036a2b00016401c2c900512c68258107040cb035d929524cd41d7bb4905e66171723753164f12586556999406ed5f85b46055198c46568d5503fe3dec1ec8559d55074e0d56037225b124e0d464358193cc924971982760c4b2baac2ed0f5587da01bb0064037648d806ecc1a43394d18c81a6bca9a42de66ac19d0cd590bb96f3a6b099cb6ac2d949cca5221d7fdac37a1ac0feb4354d697f5250fb27eac1f4966cfb0674820ebcffa938a721e027a201b01f40bec05f2241bc95e87f430339110393301c2cc04b8982d037c97bd4beab3156c05112c9dbd0f2957b15550e66ab61aeeb586ad01fe076c07f03f633b81b38bed229dd96ef65f528c1d6547898d1d63c7c87dec383b01694eb29390fe143b45dcec17769a5462bfb25f21d719761e622fb00b107b91fd01b197198c252e7f064670852b8472ca55528933ce800f7f44e7820bd29a6b5c271a377800f0037920a42fc68b91123c8817073a980713372fc14b406c495e12ca29c54b015d9a972681bc0c0f013a949705fe5dbc3ca40fe361c4c62bf00aa40dafc82b92aa720e2665e41c4ca2e4ec0b744d9e0c588bd722493c85a790467226264d793d5e8fd4e20d7943e037e28dc863bc316f4cdaf2a6bc29709af1669012e66948d99c3787942d780bd285b7e42d4943fe147f8ac4f0a7f9d380bd796f4098b34930ccd9a349493e86bf04f4583e96dcc5c7f171408fe713803f914f04fa65fe32f0a7f029a49d9cdd490d98dd67927a7c169f05f46c3e1be837f81ba41a9fc3e7907bf89bfc4da061ee077a3e9f0ff402be00e8857c213ce3dbfc6db8fb3bfc1dc0a57c29e00abe8274e5e93c1d9e7a255f495af2f7f9fb70dfb57c03dc7723df485a49fb0038601f006727df49aaf05d7c1789e3bbf9e7c4cbf7f03dc0f9827f019cbd7c1f8995d603d0603d9068b01e8e92707e8c1f83128ef3e390fe043f41eaf093fc24a9cb4ff15340ffc27f01fa0cff1d9efa1c3f0f292ff00b70af8bfc22d097f81fc0bfcc2f03fd17cf00da14e0d10b4528e42e4105055a158c9484212380d68541aa0b9b082089225004429a62a218692c82441089024b2518e812a204a40915a190a6ac284f2a8b3011461a8a0aa2022923ecc24e3a801de324f12256b889537884873c20e2441cd05ee1053e04f290a82c2a938ee26e510538554502b91b2c9e4448534d5403fa1e710fd0d54575a06b881ae451b084924837912c924933514bd4224f88149142ba8bdaa236709a88a6a4b66823da909a2255a402de2fda9106e201f100b95f3c28fa9200d14f3c4bca8ac16208491143c550a0878be1e471693f010df613e038318eb497561449d5144d2165b4625a7112ac056b254849694b1187b4a50093b564c05a5a0a89d26a6bf521e503da03e4116957010d7615616057c15ca09dd5ce9252daefda79a02f681789aa5dd22e9140ed0fed0f22b4cbda65e05fd1ae9068ed2fed2a09d7fed6fe2655b40c2d83c469a666922a3ad1098903cb8c91589deb36c2f5003d90287a31bd18617a900ef3be5e462f0374885e16e8bbf47224542fafdb8176e82ee0bb752fd0f17a15524aafaa2790e27aa25e8b187a8a9e422ae8b5f5ba2452afa7d727a5f5067a2312a437d69b90726005b6259a9eaadf0f79dbe91d08d53bea1d8947efa47702fa11fd51e03fa63f464ae88feb5d885defaa7703fa09fd0912a677d7bb13a13fa9f784344feba07bf5befab3906b90fe1cd043f51124507f417f11d28cd227125d7f597f99d8f449fa6412a1bfaa4f2195f4a9fa6bc099aecf20e5f534fd0dc83b479f03e5bfa92f843257e82b00d3f57478d2f7f4f7e01957ea2ba1feabf455c05fadaf060e58ab906b93be09eeb859df02f4567d2bd0dbf46d2444ff44df0ef4a7fa0ea03fd33f037a97be0b70b7be9b78f5cff53d245aff42df4bc2f57dfa3ea0bfd4bf2435f403fa0112ac7fa57f05fc43fa21c0d3fa69a248ab9730b07a39d0c210a494a11906d0360334b01168049240a398518c0823c880d9132ce31224d6286594224d8c32461940b092c9bdd23e26c5a57d0c696a19b5481858c9603b19f58cfa9017ac64e0b731da40996d8db6a4be916aa402072c6688058b19b0b7d19b70a38f016d2eed66e00c3386439a178c17014719a3a09ea38dd17097978c97486963ac01169731de180f38c1980079271a600d1a930cb0bba4854d2a18538c29906b9a310df035e335c83bdd984182c0e67e1dd2cc346642396f186f40ec1c630ed0607f032e32de863a2c3616431dde319602fdaef12ee0726339dc052c7262038b7c0d3cdd07c6079066adf12170361a9b80f391013d657c6c7c02f4a7c6a740ef3076904ac667c667c0d969ec82fb82ed0ee9bf320e42ec77c677c03f69c8bef8d5380b75feddf81de873c605a809d8f44491363d0997363d71489b9edc256d7ae290363da92a6d7aa2834ddf869409681bd0166c6c4a23c0b24f86e9b616d8f71adaf765c0be6f4d2a9236101858fa6d814e251d80ee483a9110f208d8fd1a58fd6301c781ad9f00b6fe741209f6fe0cb0d7979265449077211423cb21a868fd5740bbbf025afc15d0d6af80b67e05b4f22ba07daf837d5f969455ee52224925c5aed8c122af0396bd01967d03b0e61b2a0dc9c34a236500d003c1d6d7d0d67783ad3f1c38cf83c51f85167f285afc4dd1e20f058b3f0decf8d7c1ee2f83767f69b0fbdf26c5c0e25f0c777c477987745096281f01bd55d94eee563e054f40474fc0859e402c780207c0c73808fe4018f803bf9140f401ece80350f401e2c007a8087425f004e2c013f08057e0a5f180778357a08257002358bebd2051f461fa30e94c1fa58f9310f40a14f9f68238e8043a0170229d08e5bc0c5e4163f40a1a83573019f8af826f40c137984222e8543a1538d3c04f88003f613ef01780b7a082b7b008386f83b71085de02456fc1406fc183de82e1e72d18e82d78c05bd80ab4f4133ce02780174477647908067a081ef4100cf0100e021e02dfa01cfa06e5d037a0e01b7c0ff451f010a2b23c84e340ff067ec23d3e3f417a0854951f36abaa027e4204f80902389aaa9128d5009f41a0cf40d540b5146069f01c0cf01cee028bbf9c5a8e3ca59657c11a569b812fe1005fa215d0add5d6504e1bf0221ce045b4857252c197b0a90fa80f4009edd5f6c0917e0545bfc2867e4530fa1565c0af1802777c0ebc8b28f02e86013d5c1d4ee2d4e7c1c710e063bc06f59c0e9ec683e8693c099e463a70de53df03ceca2c7f23c0cfdf08407fc389fe8613fd8d18f0378e41f9c7d59f21f6847a02ea79123c9000f4401ce881048007a280b54d1925514c056f2484d9c01b2986de48659f37528c15239acf1b917e880bfc100f29c3e29817524a6fa4367a2361e88da480379240cab244f049caf8bc11e98704faf921b5c103019dcbea83ef511b7d0f8535bac6dfe8c85a64f91b9d581bd6064a965e870bbc0e982f593bf03a8aa3d75106bd8e6ee8753c8a5e4730fa1b0a7a17e5d1bb288fde4579f42ecaa377c1d972b69c0cf6f33114f02ed680e790ed5728e857f442bfa204fa1501e0511c87f27f068fc2861ec53de851c4804771069ee837f61b9476969d25e5d8efec77e09c03efa21c78171781be043e86001fe332d0ff1f77ef021f4575feff9f9debd9dc0821d9dd4042369b8088088888c8ad886ca488c82022a2a48ad412be888884a2528da888b81204c49422525144b42c46502496520b5ed02a5aa554d02aa2a58888881411d9fffb9cdd408268b597dfeffbff31aff7ccceececb93ee73ccf677673f8d2fa92d787ac43bcfecafa8ad787adc3a4f9b5f535578e5847b892408d185a8da46935e2d36ae424ad46ced46ac4d46ac4408db8a80869fb799d66a7f16e3a9aa4abd6247ead497c6812224bd448335e2b1d62d8017448577448902b21d4c8a9a8917c3edbdc6ece15a549d2b52619a935496fad49ae469374103fb33ba24cce574f07b9aef4c978ad4fced3faa49fd627adb53e896a4d72add62451bb1f9aa49f562351ad43aed33a648c7a7648a43ed61ecb7e9c3d8ebdd221395a8734d33a2447eb90b0d621395a8734d33a2447eb90b05620655a810cd10aa44c2b90215a81f4d10ae41cad40fa6805728e56207db40239472b9033ec25f612f25d6a2f65bfcc5ec65e2990895a81b4d60aa4a356203928903a727c161df213ad43c25a87e4681d12d63aa487d62167691dd24deb901e5a879ca575c8e95a879ca5754807f51413edb10335d25eab911cad46ba6935e269353258ab114fab91c15a8d34d36a2447ab91b05623395a8d34d36a2447ab91665a8de4683512d66a2447ab9166988ccd6ba546fa6a3572b6562361ad462ed66ae40cad462ed66aa4af5623676b35d25dab91d65a8d8c45879c2cba386d9db662a0730a6aa48b56233fd56a64103aa4a3b81005721a2aa2133a64200aa40bf728ed31486b8f6bb4eaa874ba3bddc524ad3d866bedf173ad3d266bed31dce9edf41637a867b462a87a462b26a867b462807a46cb5ee9908bb40e19e50c438764691d92ef4c76268b0bb41ac9776e746ee4b5d224f95a8de46b3592af75c895ae74d3d01ee96e062a22ec46785de296f25aa9918e5a8d74d46aa4a35623676835d25a3de515fdb51a69add5480435b25b84dc4fdc4f4491fb29ca24a895492ecae433d11c65b25f18ee17e89334ad4fb2d12707d1274a9974d0caa4bd56263db432394b2b931e5a999ca595c9e90d94499e56262d51264d88c2b3653354442e2aa5b3562911ad4f0a259b08c996b28858bf5ea59c224e91edd02a41ad5572b556c944ab744721f4903dc469b227ba456addd256eb9693b56e29d0ba2543eb9612ad5b0c74cb5094c025e8169fd62da55ab7146bdd6268dde2d7baa51dbae567bcae572c15281fa5580c14cb643e7b3d8a254d2b96ec068ac5d48a255d2b96365ab19ca4154bba562c01ad584cad58fc289607c87d31bac5d1bac5d5baa5b0816e2968a0587c5ab1185ab1f8e4ef512c86562c2d1a289616df502cddb462e9a0154b7bad583a68c552a6154b8e562cede5c7f263caa314cbb95ab144502c8608116298c4d636ea25a8d54b2eeac515cd512f441dfe74344c9ad630d968982c2275a55e4ef7e7f873444fad6186f973fdb9bc564a66983fe00ff25ae9194b3df517795ad5646a5593ab9efa139747fd51d2547a265beb99e65acfd85acf180df44c76033d63683d93869ea922b55bfcb750f25b5135a76855d352ab9a4cad6a0afc77faef4ca99a96a89a182954a367f2b49e69eb9fe39f237a693dd352eb994cad6732b4922968a0640ab49229f03fec4773a2679692fba3fe6594e431f44c73ad677c0df44cbad6333ead67d2b49e49f7aff1af11a7fa9ff53fcba794b6f1696d63686de3f33f8fb631b4b639496b1b1fda66a3e8ec7f198513d20a275d7d3b415ebbfd9f50f2cffcfb44815632ed51326dc4196927a3675a6b3d13d67aa6a3d633bdb59e31b59e692d7c3d1e47a108fbaacc99ff37b6f4b6dfd8b6698edfa6347b28d3c9d89415ced894e99c684b2f4d2fcd9b1d283ff1bbdfbe9d3db069e8e85928bde53fff4456597aa87ecb5cfacd2d7b64701d94e53f9bdc5aec0df5ca98ff43cb55bf65cc3f416bfc77b6571b6ddbf2669f32bbb073deecc25d6d9e6bb9a87559deecbcd9a52d8b67e5cd3e56ffefbf656ecbde9c5d9331aae196b5ba7ecb3bd8bc4fdec1e4167a56a1b6fa2bdfdcd2279c68cb58fbc3b6dce74f7435f3c80936a7c1fe3bb7f4f9df67cb74ce7d71e054acb64b030b9ea2b66665df2f856fdf3226a5b6b51993729fcf7af7586d739fcf3cd2e4c009ea3c5f6d4dcb8b8686b3d30f6271a5eabc4946d1d0e69bf4ab6e4d46875f6d325abda7de559bba3ff939de9f57ff2a7ddab12d636dfa34ec372d393ab3dbf1aa7ea485ea47acdabe61f19428507eb4d497a7979ea09fa8675ebbbc76ff6e5bfdb3966c7816199ad9576dda46fa9e68cb28a8afd3f7db5236d3fe9f5bd5b76ccf31873e97f95c7a6de34d5dcb9894df4d1dbf6dcb98a43fc9bc9ab4bb635bc71d05d332f6a76fcb74dab649dfd67579e63635f2d3360736e9f9cd51efe41dcc1a9bb639d957994eda6665d1a97652f3f7fccc6dfa75ef1fbe65b44fdb9ec6a7d3b69d686bfa5046eff475dfb665cdc6c395d6f7578b72fae4c8f71bb1e4f903b726eb8f5903796a6b4f59bd1a1d6b93a8f7d5aba67b689323c9d7196bd376a6edccd06554afb4a5ad4d1ee991f9395d4fef9fc6fd69fbd377a50f49dbcf31436d9913d596de31b9ef9055d239ed50daa1746410cc4ade93beeba429eadde4467e1d5367a333872b321ecf789cfd74bd6dcfd8de2a37bd3cfd21c519bb55ba39b393b9d4e793b3fbe2dbf8f4acf49cd4b62bd7c818fcdfd8eaf3555bc67eb591eb2c5ae0e8a63c2b56362d394764f6d5edac6bd1a8768da30bfc5aa3888134542aa919f738ffa7ecfc9b7eeb98af3ae67b1ace45f533fad111305fcfbd7a966a5a5e3f4b2a1b3936bf1dfb5c039fa0eda9d1ccd068ac1f1bdb6adca64f69f82e394c6a30a76ecb5aad6b373f998bce6d9db6f575c9637dff674ca7b5b7139d9ca86d69cdf4966cdb728d53fba9f2f1fe4c6dd533d53daab5d4a6e78457d3dbe6cdd6b9ce4f6fab5b7f9bbaa2da8b8869b52a11fbf90dc6cc34ce662a7be78a9a8f8e9574feb157196ace79aebee532b7b12563b0d52a2f5ddaedda4a94b5ef57630c3b7184cf714595f0594d138bf57eb0f0d919898b85cf784e78fa4a9dde97e92bc9ebd3d8ff490ce4ce7b12719542a2465f8f726577e2797d25ae7e7190a81086f1ac881abfe73d83f7e28e437a86ca8d7cefe2d52d891a6b3e9f57d7aaf84425af3a706d5722c6273e4cd4f1a92a61f81e4ec47d4b4855a5329854d47d1db9afaf4acff797448df13a3530554953d72b85c9a7aaf85415e5ac13667dfe944e9d71cd7e17fe9ae8cee75269e9929be225719ef189e8e46f2ece1396f11435a0358c3f88a85d2c5aa1025ee20aef538756dc131596bd315169bf9aa874bf8604795b56135df6fa1ce3fa9e2aeea9e29e2aeea9e29ea6897bad9e89ade4fc9eff644a6591cf084a5693aa7905575691f36f93b993ce07c2f2516adf7bf03e6cd79f4a9670f4b11292720752562d5a63abbf64b0688b31b4c518d556d629a9bcbc540b0cd66d62d5b772aa2f6a743a712b9ea8b49e4a74a784315df7f31ad4fd3c61eb2baa7d8ebfdaca777fa282342b48b382abad84cd7d9dcc3b85b07e437bd5db83438fc7b1824a6b39ac206f7adfce55eff81624ee24953b29c72afaa8d2ea94d8a4edca695832bb35b5dc9da8d5257468b1a86ec70f138bb95a491e354e914eed7eeca1de26fe9aa8e05dd537e5421ae989b819e27ed5f60fd3261f26e2aafdf96c55f28ee3ebd3d09a74ddfcba3ddf218d77f9ec5f958527eadc4389c5f28ff02a280bf51b2bc51d94f00efaec0efaf50e632dfc015e1177c82b6194b843f8ebedd1de44795ea7fc5890341335d24ad4f8b3a129bde3d76d706d22d6a81d7ad176fda1be3d54b94658dd48af27e9096a7eaaae9f6a9b987d901ad03e229d724575cb295bfa2dac3d6653944ddb1ee58b52be68a3bbbd06777bf5772b2b3ce1dd0dd39ef883ee1efd4fef3ebe24de37eece686401efd08bef42034ba0bf2ae8af0afaab82feaa1099628618e8eb22061a2fc08bf01abc01cc80c69bf0961868a689814e8918287f2606fa7b3233aa4fc5f8548c4fc5f8548c4fc5f8548c4fc5f8548c4fc5f8548c4fc5f8548c4fc544e6f123db7e92fe7c839efa136c66c47c48a90f2abb3bf28583c53a412caac9376cf79da333db37ec98fad551bf3aea5727d5ff6a9aad3ead2ce45f4ea129759da3e600ea3b87facea1be73a8ef1cea3b87facea1be73a8ef1c353f50e7396a8ea0de73a8f71c355750f739a47211fd532eee13d7c332582eeef3f9c51da47a9faf2bf4845e7097b8cf58431fa7fc0af3be6ad9a8ebe33339cab3580b1275d642f8353c088be121a066d612580a8fc232780c1e577d2fee92eba9d10bf022b5ca6934536dc242b006dae566dae566dae5e6faf14f7bdcccc8ac60642acbb99976b99976b999515ac128ad1001e3094a590b4fc2d3b01a540dea52b5f81dac4bd5869e30d673dc00cfc3cbf047ac38130b1e093f85ab6021ad15f0e52562be5fc102b81f16c203b0087e0d0fc262781896c023cc153de06ce80b431231793a744ec4d45ce1bf1dee65ce5029d790720d29d790720d29d790720d29d790720d29d790720d29d790720d29d790720d29ab79ab86946b48b986946b48b986946b48b94604497931292f26e5c5a4bc98941793f262525e4cca8b497931292f26e5c5a4bc98941793f262525e4cca8b4979b17b31b3e9e9d039b198d41793fa62525fac538f937a9cd4e3a41e27f538a9c7493d4eea71528f937abcded3917a9cd4e3a41e27f538a9c7493d4eea71528f937a9cd4e3a41e27f52d8ccbbfc0dbb015b60163458fdbbf361ebbbe0f6007e0c97d1fc1c7c02ce3fb140b6366975128c377cc83fbb0b8fc7fa5cdebbdf9f16d4f1d4edcfe2a9731e432865cc690cb187219432e63c8650cb98c219731e432e668bcf0c8b198815cc690cb187219432e63c8650cb98c219731e432865cc690cb987fbd2e2a8afbfe75d1735773f859a2c60c4208e602bd65de97e86092a2f9b7449d99a0677d60809b586e49989f2827de88592b8e7ca163c138731f9190bd9df9eec34439e3bb9cf92e465d321219e4749fd12c712eb9fddc18c08c73310c872b60148c06468f5197784acfa62d1331f342521f8a8fbd47471bdd49b5c6fe1baf77273ad8fb890f527189bf37b914e8f8e23f30361ac6258dc609314aa3b15278c2b8e0dac4687b1adc0177420c9e84dfc187b0933aecd2d1568dbd8ff3cfe10b380889c468478001363889d16e26644193c468f96662b468f90d1f776d621539ae22c755e4b88a1c5791e32a725c759cef5b458eabc8711539ae22c755e4b88a1c5791e32a725c458eabeafd2239af22e755e4bc8a9c5789a213e4bc909c1792f342725e48ce0bc97921392f3c2ee785e4bc909c1792f342727e949c1792f342725e48ce0bc979a193469fa64332f785e4be90dc1792fbc213e6be94dc9792fb52725f4aee4bc97d29b92f3d2ef7a5e4be94dc9792fb52725f4aee4bc97d29b92f25f7a5e4be94dcebc8bd8edce3e4be94dc9792fb52725f4aeeff091b6e1c159cd0968f8f0eb46d877d79a293ef57b000ee8785f0002c825fc383b0181e8625f088e864f580b3a12f0c119d4e18ad5d2c3ae988ed74d149768606919bff64f4dbed70afe8248aff5333f77746640dfaff84337c892f0d8f837dd21b715f26643177fdfbbd124f298ef877f44a9cb689d33671da26ae7ba5e407455c4f104dd7c293f034ac86355007cfc2ef601dfc1ed6c306781e5e863f422a4a238ef154a4462ce311cb78c4321eb18c274a1bc55bd7d2d2d3e00eb813627a7e56ad5fc7f8a86b640b49a51c678cd43146ea1823754ad53046ea1823758c913ac6489d9e13af4fbce7dc002bc408c6481d63a48e3152777cd4cf98a96336fe4fdacccb1c5f8363b653779cedd48fde3af7087623be254a38e53feef3dec1e7bd0bcaf7bd4f3b2afff701ec68e4072b69bb9769bb9769abc1ee57cc3187b54d0da6cd06cbd778bd49dbd660f916c73f27e269cc43e2d4ff58694f6411f535a8b78a63de5b5944f9f7b2083c7c434bd03ddfa8d4c6bb8945df5af2f7796f3b7c003b40d5e4486239b5596e09f08101265860830327a8a1f5716291b53bb1c836c084ef8849e43d89457236cc4b2c97f72596fb5f4c2cfab74badfaa08e52d751ea3a4a5d47a9eb28751da5aea3d47594ba8e52d7fd074a5d47a9eb74a9db379a85663013349e89bcffd84cf402bcd860467aede8ace4a1523d54aa874af550a89e9aa550a8df9ca97e969cad50ac9ee8705cc9a3c7953cfa6f955c3d1d695cfa28a58f3628fd51e54be9a3943e4ae9a3943e9a2a7df404a58fa64a1f151dff8576ff612af60fbafd8f29d963edaf15ed3f69ff6883f63fa67a93ed1fd5ed7fdaf79e5b8e70aee617d1608e31c1021b1c3de7c4b1edf8bf3143c61acd8cf3e0beef31439e692c11c27804d473de6738a69ef51a2ff17a237c087be133d8079f0b615e02d7c30d7023fc026e829ba10a6e81a9702bdc06b7c334b803a6e363e3f014fc1df6ebff125dd81990054d201f9a430b982d847af6e7fe4308391a485b92b6246d7f26f48173e052288709b0149e26d16e289a4a144d258aa612455389a2a944d154a2682a513495289a4a144d258aa612455389a2a9f4bd88df7c0936c216ceff026fc356d806efc0bbf057780fde87edf001ec800fe123f81876c3a7894aab2928057b9656b19528a64af51d817521e7431295a8a44a5452a5eca5fd6e257eb712bf5b8962aa443155fab1055453257eb8123f5ce9ff84f33d807ff7efc567f43c6ef6adfa8ed9b78ad9b78ad9b78ad9b7eadfb15066df2a66df2a66df2a66dfaa7fcb628925999dabbe8fe532735769eb1d40ff96d3bfe5f46f39fd5b4eff96d3bfe5f46f39fd5b4eff96d3bfe5f46f39fd5b4eff96d3bf71fa374effc67dc4433ee221df9bf0166c863fc396e4f300fabd867eafa1df6be8f71afabd867eafa1df6be8f71afabd867eafa1df6be8f71afabd867eafa1df6be8f71afdbdc129b45a47d4b1faeee02cfdbca79cfe2fa7ffcbe97ff5cca79cfe2fa7ffcbe9ffb8ec43fc7e8e8ee16bb0831aeca046d6ea274de5d842b9ff0e5edfa39f0995630f35d8438d7f3ed750eb7ed439b611c736e2d8461cdb88fbf771ed73202217e737b29387e97b3cae89c73d6a2f73783d17ee053c25765367d6c02f613efc0a16c0fdb0101e8045f06b781016c343a0d25e028fc052781496c163f038fc06960371b5b9029e805a209a6a3073fe4bb18c6d3788ce4e1409dcc628bb1d88e824119d9c0e44757206dc054477f5b14dfa004697f7af3cd7c3ce1660670bb0b305be9713337cafc01fe155780d36c1eb8919e69bd47633fc19b021f3235dfb1a7327fc1d760136656253e627b007b02d732f7c06fbe073d80f5fc001f8071c86afb50dc6b1c105d8de8246cf1a2fe47cc8b16fb12c6cd82ed0cfbaf4b3476c7181fc516286ec0d67c3ddbc37079851e4bdfa5958f2d9e43d8905eaf9a47f25d756c333f03a7cc2f53df029ec4d2c10971c6f7b3a4afcdf6a7fffcd28f53f619f278866b5ad0e37a8b541ad8d67003f66e0c70c3489819f303e037489812e312f81ebe106b8117e0137c1cd5005b7c054b815289149894c4a645222931259d7625bb41eb65369fd9de37efd1cafcece00f48cadbe81ce87e6d0423f71da8a86da8a86da6a4fd73a6a2b3a6aab7d37af676b9dbad55ecd9172db6ba00e9ed5da6aabfd078eebb566dd6aefe4b82bf9cd3c1a6b2b1a6babbd5febacade8acade8acade8acad8e4f6badad68adad68adad0ee5426b6d456b6d456b6d75ff41cb8d06ea29a9a7bc55ebafad7ef498bf0f9c039742394c00acc8ff74a22eed74e84c4b5f7d9c3d57a7ecb91a7bae6e60cfd5d87335f65c8d3d5763cfd5d87335f65c8d3d5763cfd5d87335f65c8d3d5763cfd5d87335f65c8d3d5763cfd5d87335f65c8d3d5763cfd5d87335f65c8d3d5763cfd5d87335f65c8d3d5763cfd5d87335f65c8d3d5763cfd5ff75ad6827aaff8f29e4db12d58c8d6ac6463563a39ab151cdd8a8666c543336aa191bd5c7eb53a5aa53e3a35a5c2b8c444c98eab70460ab6fec413d6997eadb6a488374c8804cc88226900d4d21079a412ee4a96fab200821f5b41e9a430bf54c1d0aa12514a9e790500c11f5f40b4aa115b48693a00da86fccdbc229d00e4e85f6d0013ac269d0094e87ce7006748133a12b9c05dda03bf4809ed00b7e04bd13315f5a22c3970e19900959fab9ec77eb98b712b1a31ef920af4ff4ac84f6fabedf6838cc390e738e4bd95dcaeb524e493f48fa41aad98f7e90f483a41ffcd7c05d40ba69b44f1aed93ae9e1e56fe2bdf3de291abf0c85578e42a3c721c8f1cc723c7f1c8713c721c8f1cc723c789fe2a88fe2a88fe2a88fe2a88fe2a88fe2a88fe2a88fe2a88fe2a88fe2a88fe2a88fe2a88fe2a88fe2a88fe2a88fe2a88fe2a88fe2af0ec7578f63a3c7b9db945fb953a732b6c8377e05df82bbc078c093c7f9d6e6566383c7f1d9ebf0ecf5f87e7afc3f3d7e1f9ebf0fc7578fe3a3c7f1d9ebfce543339b31f9ebf0ecf5f87e7afc3f3d7e1f9ebf0fc1578fe2a3c7f55a3ef5d2fe47c08c71df45201bd114ac49d7cc00a9c16fadb47fd9d2c11401511409c08204e04102722ad2022ad2022ad201aa89333a11a66017e9bc8a08ec8a0eee877b9c4f4eafb5ca2d40aa2d40a22843a22843a22843abf7a3aff09efef814f616fa24aad8fa67effa47ead04280fc6665ca85f2fa13c189b71c6669cb119676cc6199b71c6669cb119676cc6199b71c6669cb119676cc6199b71c6665c28a5400d199b71c6669cb119676cc6199b71c6669cb119676cc6199b71c6669cb119676cc6199b71c6669cb119676cc6199b71c6669cb119676cc6199b71c6669cb119676cc6199b71c6669cb119676cc6199b71c6261a1bba02b13f6333ced88c3336e38ccd386333ced88c3336e3277a3aff2f5a790d565e8395d7f888ff7d9fc13ef81cf6c3177000fe0107e14b38c458475d31bee38c65f50bac18965383e5d41c6739ea3bd1985dcbd8dec8f155d89410f6ebf04ea203aaaf0363be03633bced88e33b6d5f7d94ae97570bfe698c0aacc849016d0bf8cf9b854bf2da27f19f371c67c43ebab91e772de4fabc10ea8c10ea8c00efeec84f0378593f5fc10d79676978e436bb4b52de735713296558365d5605935cc1d71e68e3873475c2c355a8856c613500b4fc2d3b01ad6401d3c0bbf8375f07b48fe2aa295b1019e8797e18f700412a29569800916d8e080fabb6fa9fef61bd2210332210b9a403634851c6806b9701e0c808170010c02fd77df70110c85e170295c0623a01c7e0297c3153012ae8451b052b4b2c6c354b8156e83db611adc01d3e14e98017701fec8ba1b664235cc827b6036cc81b9702fcc83fba0067e092b80f6b4684f8bf6b4684f8bf6b49e01dad4a24d2ddad4fa2dac05dad6a26d2ddad67a0efe00b4af45fb5ab4aff502bc081fc1df6027ec814f612f7c06fbe07338085fc221f80a0ec3d740df6064ad6cfac4a60fec34a01f6cfac0a6dd6ddadcce8300502e773f7c215a49da4ffe14ae82ab611c5c03b4a39c0cd7c30d70232c04ea23a983a4ec92b2cb9700fbf0939f9ffcfc8381cffa97c023f0282c83c7e037401bf8f9bc9f3afbdf82cda29558c13c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c58cb3c489f426b3809dac0c9d0164e8176702ab4870ed0114e834e703a748633a00b9c095de12ce806dda107f4845ef023e89da8fd179fe95430e75530e755e0d92bf0ec1578f60a3c7b059ebd02cf5e8167aff0bdc1fcf8277813886b7c9be1cfb0255186c72fc3e397e1f1cbf0f86578fc323c7e191ebf0c8f5f86c72fc3e397e1f1cbf0f86578fc323c7e191ebf0c8f5f86c72f63bead62bead62bead62bead62bead62bead62bead62bead62bead62bead62bead62bead65beadd5bf193e054fdd018fad7e77d9453f27ac68f09ca8c23a976b17721cc2f92d785f6c82b9b396b9b396b9b396b9b396b9b3b6c173a40a3c77059ebb02cf5d21fb309f9e037d136578f0323c7819736b15736b95acd5bfbe2a672ead4d3d5f52f3692df36945ea195319debbcc3f9febf81fff623dc7d632c75630c75630c75630c756f8f771fd73d84f7c9630507c68a29881663612fa39530c5d143389ed4d34b389663689f14d627c13cd6ca2994d3fa4034acd24e63789f94d627e331b9a420e34835c380fd0bbe640b80006c18530042e82a1301c5070e66530025072e64fe072b80246c295300ae650b6b9800741a7c5887c63e8b4183a2d864e8ba1d362e8b4183a2d864e8ba1d362e8b4183a2d864e8ba1d362e8b4183a2d864e8ba1d362e8b4183a2d864e8ba1d362e8b4183a2d864e8ba1d362e8b4183a2d864e8ba1d36226f191351e50a3166ad442755ba86e0b5d65a1ab2ca5bad156d60cb80bd058167198451c66118759c4611691b7859ab688c72ce2318b78cc9a07f7410dfc1296c30a78026a017d66a16c2d62338bd8cc427d5ba86f0bf56dfd16d602facd5a07bf87e700456ea1c8ad0df03cbc002f0271ac451c6b11c75ac4b11631ab45cc6a11b35ac4ac1631ab45cc6aa1f7ac2fe1107c05c4ac968a59b1170b7bb1b10f7465ccc626ec34c02e6c6cc0a6ffed3c0880fae5509f44a51de5f86318a0bfbbffe6ef79926aa452ffaee7b75a8bae226ac9206ac9206ae94ed4d25dff42eafd44156aa5cafe007680facdcfcec442fbef892df62e8e1f7364a47fafdf01b9890e289d7b513af736fc2d904bacee7ea1bff3efee7e95a8720f3302cd4406115186bc9af8791c5c03d8819c0ca825895a92376aed1b43fbc6d0be31b46f0ced1b43fbc6d0be31b46f0ced1b93f495a47f24fd22e917f912bcac7f15d39d08aabb7c8dfc36c1ebbc7e33b14abec5eb3f137fd3c67eda98e82a83e82ac33f98d794c1bf041e814761193c06bf01ecc04f3e7efaddff16a073d282892a34764c1862835e7549881f8b72d15ddcc0e6893b454c0cd62ba60e152f8957c414f1ba78535489cde26d719bd8263ee08e8fc44e718f5e1375aecfefeb2beed5eb21bdeefbb9ef269f5ad174295797f97eef0bfa5ef0bde9ebe0db6c34f7f554ab13f9a61a25c650dfedc630e312df33c6a5c6285f9d5a7fc8b741ad3fe4fbd0b8cb88f976aa35487dbbd40a43beddc642e361df27c652e38fbe2ff44aca2d8cbf181f18a5c687c61ea3835ad7c7384bafaadcd338620a23aa56f431fae9b595cfd76b2b5fa0d6ef3186a9957b8ccbccfee62063865aadc7b8c71c625e6ccc362f314719f3cc49e624e341b51e8fb158adc4633c6cde6cde6b2c31ef335718bf556bed187f56ab301b6fab95758cf7cc8fcc83c647e661cb677c6999568691b0b2aca6a65fad8b63665aa75a1dcd2cb5fe8d996375b1ba9bb97a5de6e67a5de6166a3d1bb3b575a1758d799275ad35c1ec6b4db46e31cbacf9d67c73885ea3f922bd46f350bd46f3c57a8de6117a8de60ab5de8cf94beb13db672eb06ddb6f3e61a7dbb9e65376c00e9aebd47a2de6736abd16f30f764bbbc85c6f17dbc5e6f3765bbbadf9825aa3c57cd1ee69f7325f526bb1982fab5558cc57d49a2be6ab6acd15f335b5e68ab949adb962be6e4fb3ef34dfb063f6dde666fb1efb1e738b7daf7daff917b5b68af9b6bdc0bedfdcaa565231df516ba898efda0fdb4bccbfaa7553ccf7d5ba29e676b5628af9815ac7d9dca1d671363f52eba398bbd5fa28e627f646fb65f353fb55fb75f333b50e8af9855a07c53ca0d64131bfb477d81f9a87d46acee661fb13fb134bd8fbec2f2c9f5ad7c462ca710ccb716cc7b5d2d49a2556a65aadc4ca72424e81d5c429728aac5c6798f3732b4fadfc619da1d6fcb0ce546b7e585dd59a1f564fb5da87d55badf3619da356f8b0cad40a1fd6b96aed66ab9f5acfc31ae4ee76f7589efb99fb853544add2615da2d66eb62e95a64cb346ca4cd9c41aa3d6dbb0ae56eb015ae3640b798a75ad3c5d76b7a6ca9eb29f75971c284758f7c99fc81bad47e42d7296b55ece910f586faa159fadf7e513b2d6fa48adf86ced542b5258bbd48acfd6c76ac5676baf5a73c23a20ff285fb7fe21df946f5987d5aa12d611bfe1b7ac84dff5a7db865a25c276d52a11b6df9fefcfb7d3fd2dfc057686bfb5bfb59da55683b09ba87520ec6cb50e84dd54adfb6ce7a8551fec3cb5e2b31d502b3dd821b5e2b39daf567cb6236ae506bb8d7faeff3efb64b5d6b37daa5aebd9eea05668b04f536b3ddb9dd45acff6596a2506bbbbff29ff33760fb5d6b3dddbff7bff0bf639fe97fc2fdbfdd59a0af6f96a4d057ba05af1d9be40ad0e675faad654b02f53abc3d923d46a0af64fd4dfa9da57a8d514ec916a3505fb4ab5e2b33dcab7509c2da2a20f9c037d416deaff5d3c17fac11050bf51180a17c330b80486c3a570198cd0bf61888a9fc0e570058c842b41fdbdc74fe12af8198c860a1803ff0363e16a1807d7c078b81626c07530112a6112fc1c26c3f57023dc06b7c334b803a6c39d7017fc1a1e84c5f0103c0c4be011580a8fea5f8a44c563f038fc0696431c56c013500b4fc24a58054fc1d3b01a9e81355007cfc26f612dfc0ed681fa5b3bf5b7787f80f5b0019e87976023bc0cafc0ebf006fc0936c39f610bfc0576c22e11f535816c680a39d00c7221004108413e348716500085d0128a200cc5108112288556d01a4e82367032b48553a01d9c0aeda1037484d3a0139c0e9de10c3853ffba26ea3b0bba4177e8013da117fc087a03fde6a3df7cf49bef06a0ef7c53e0175005b7c054b815e8531f7deaa34f7df4a98f3ef5d1a7be1940bffa62305f440d6cd6c05e0decd5c05e0decd5c05e8d1f039f31b8dfe07e83fb8dbba11a16c203b008b00f03fb30b00f03fb30b00f03bb30b00b03bb30b00b03bb30b00b03bb30b00b6385fe4d4dd4a09f0cfac9a08f8cb7612b6c8377e0aff01ebc0fdb85677cc071077c047f03fad4f83bd0afc6c7b05bff0d63d4d8039fc27ef8020ec03fe0207c0987e02b382ca2a6001f9c0f8c0b93f6356923933a9bd4d9a4ce2675366702f53667c13d301be6c05cb817e6c17d5003bf04dad5fc152c80fb81f632692f93f632692f93f632692f93f632692f93f164329e4cdacda4dd4cdacda4dd4cdacda4dd4cdacda4dd4cdacd643c998c2793f164f9210db2005bb3b0350bbbb2b02b0bbbb2b0290b5bb2b01d8b7eb6989b2cfad9a29f2dfad8ea0f0380fadb3660c3369fb1f98c8dfdd92bd42abefa975751171b7449c7659e7349cb252d97b9caa5dd5ddadda5dd5ddaddfd0cf6c1e7409bcb74c800ca28197f92f127197f92f127197f92f127197f92f127197f9271271977927c25e34e32ee24e34e32ee24e34e32ee24634b525f497d25634b32b74ae656c9bc29993725f3a6646e94cc8d92b95132374ac683643c48c683643c486c5bd2d792be96f4b5a4af257d24e923491f49fa48d247923e92f491a4fd25f397a4be7e034cb08076f3bb2081fef0534ff537b47eeae0ef028c273fe5f33346fd370163d4cf18f53346fd94c14ffe7ef2f663637e6ccc8ffdf899d7fccc6b7eecdb8f7dfbb16fbfca97b6f5d3a6e9f459fa60b89031bcfcff49cfa37ec1f7bfd9fbfca73c4fdeff02efa37e1df97fd103f998297dcc943e664ae2a8a88f51e86314fae87b1f7defa3ef7df4bb8f7ef73df25ff0584bf12effcc5b35fcb5e84aee57bf6e7c4affeef5f85f8e26ffba7dadfefd6bc35f907adff90bd257f4ef6093bf223dee17a43fc04b46ff2b5e324d78ff8a87fcdedea947ca439dddc04bf5fd764f650d49fefde8b779abd42f6d4fecb12efe5fe4b5680bd9f95bbc97fa95f095c293a3f4ef9d8ffd5af878afb6f03fe8b54e4e79ac9ec2fb4eaf75fbb778ae7bbfa7f74a792ea3379ecbc37379782e0fcfe531577a782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9e4b3d91f2f42fe7efe2f86b781016c343f0302c8147801907cfa57ea3eee1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e4fa8354f9875f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b946e0b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e9bf4a3853ffb6dfc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e7f2f05c1e9ecbc37379782e0fcfe5e1b93c3c9787e71a81e71a81e71a81e71a81e71a81e71a81e71a81e71a81e71a81e71a81e71a81e71a61b410edf05e1edecbc37b79782f0fefe5e1bd3cbc9787f7f2f05e1edecbc37b79782f0fefe5e1bd3cbc9787f7f2f05e1edecbc37b79782f2fe5bd3cbc9787f7f2f05e1edecbc37b79782f0fefe51de7bda229ef75e2bf7b487aafe3fffe21b95a4563ef55ff171c7a158b94f78a1eff171c782f0fefe5e1bd3cbc9787f7f2f05e1edecbc37b79782f0fefe5a5349e87f7f2f05e1edecbc37b79782f0fefe5e1bd3cbc975a95c5c37b79782f0fefe5e1bd3cbc9787f7f2f05e1edecbc37b79782f0fefe5194768f38468671a6082053638e082043fe0a9cc748e19900959d004b2a129e44033c885f360009c8f671cc8f102180417c210b80886c270b8142e8311500e3f81cbe10a180957c228608ec1bb7a78570fefeae15d3dbcab8777f5f0ae1eded5c3bb7a78570fefea992b453b3cac8787f5f0b01e1ed6c3c37a78580f0febe1613d3cac8787f5f0b023f0b01e1e76041ed6c3c37a78d81178580f0febe1613d3cac8787f5f0b01e1e7684359ef4a7c2ad701bdc0ed3e00e980e77c20cb80b627037cc846a9805f7c06c980373e15e9807f7410dfc1256c013500b4fc2d3b01a9e81355007cfc26f612dfc0ed6c1efe139f803ac870df03cbc002fc247f037d8097be053d80b9fc13ef81c0ec2977008be82c3f035602f16f6626327367661a70176a1230eecc0c606ec3c0800731711884704e211817844209e4d598942eaff62c9230af188423ca2108f28c4230af188424610857844211e51884714e211857844211e51884714e2b9fb453bf70bc0a689463ca2118f68c4231af188463ca2118f68c4231af188463ca2118f68c4231af188463ca2118f68c4231af188463ca2118f68c4231af188463ca2118f68c4231af188463ca2911144232388463ca2118f68c4231af18846bc5434a2d79c69108d288ded118d7844231ed18827af16ede438b806b01f3919ae871be04648462b1ed18a47b4e211ad78442b1ed18a47b4e211ad78442b9ea4af25fd2be95749bfca97e065a0bd88623ca2188f28c6238af188623ca2188f28c6f3d3577efa8a68c6239a194134a3ff3a8c68c6f30fe63a75f3532ea21a8fa8c623aaf1886a3ca21a8fa86604518d4754e311d57844351e518d47543382a8c6f32fe1738fc0a3b00c1e83df00b6e8a7ac7e6c8fc8c723f2f1fc6ff17a33307711017944409e5f959dfe2502f288803c2220359ffd33edfee3445cf487f3d45fa7c0f930102e8041e0c160b810feffa9f337689d7f37e59f09d5300bd44a6cb3610ecc05b55ec93cb80ffe9f7f269088fd2f7826b0e17b3f13383b11f7f58173a02f44a10cce857e800dfbb0611f36ecc3867dd8b00f1bf661c33e6cd8870dfbb0611f36ec1b0217c150b81886c125301c2e85cb600494c34fe072b80246c295300a7e0a57c1cf603454c018f81f180b57c338b806c6c3b53001ae8389500993e0bb9e75dcc4fb37c3f77de671f459c70ffcede552f2781496c163f038fc0696431c56c013500b4fc24a58054fc1d3b01a9e81355007cfc26f612dfc0ed6c1efe139f803ac870df03cbca0ffe6a8dcf7126c4c9413bdfe379ebd44bfc7b39730d16b98e8354cc41a26620d13b1868958c344ac6122d530916a9848354c841a26420d13a18689503710a16e20420d139d86894e37109d6e203add4074ba81e874c3ffed672b44a751a2d328d16994e8344a741a253a8d129d46894ea344a751a253f50c6603d16994e8344a741a253a8d129d46894ea344a751a2d328d16994e8344a741a253a4d7eab31102e804180e6263a8d129d46894ea344a751a2d328d16994e8344a741a253a8d129d46894ea344a751a2d328d1e90fff768479d57c33516e6e863fc387f011fc0d76c2df61177c0cbbe113d8039fc25ef80cf6c1e7b01fbe8003f00f380c5f27ca8f3e5fca48c4f533a66cfd3be3eed629bc57ffbca9839868754a2c6ef4dca90bd7cee45ef5fce92ceeedc66bfd1c2a11b37a264a92cfa2787df45954a2e6e8b3a873f9ac7a1ec59cd6e899d440fdf76fe5fa57f0f845bd8a217302d17394e8394af41c257a8e123d47899ea344cf51a2e728d17394e8394af41c257a8e123d47899ea344cf514b3d439b0373e15e9807f7410dfc12181b44cf51a2e7a8a5be0dc27f113d47899ea344cf51a2e728d17394e8394af41c257a8e123d47899ea344cf51a2e728d17394e8394af41c257a8e123d47ad1dd4e343da0c3b278a8e124547ad5d2802ec9a483a4a241d25928e12494789a4a3d617bc7700fe01d838517594a83a4a541d25aa8e12554789aaa344d551a2ea285175d4567fd79fae9fe385ed6c3182c83a4a641d25b28e125947ed8244b9bb2b11ffcee7748c2f22e4c6cfeb3213f1ef7c6697c7fb3ff4b95d299f6905ade124680327435bf8c633bdd46fcdcfe0bd2e809dc9ae70166067b23bf4809efaef21cbbfe5d95f98283b4c941d26cadef08d677ec46044d951a2ec28517694283b4a941d25ca8e126547e5dda43b07e6c2bdb09074fed933427c887e4e88ef20fa8e127d4789bea344df51a2ef28d177f219a248c4bff33922fd4a049e7a9e9888a59e276ed0cf1307a79e298eff96e78ab7a57e7b7fa2678bf724cafdc483feb9faef9463fa39e3fdbc26ee232a8f12954789caa344e551a2f2a87f25f7af8667007b27428f12a11f7b36f93ad7dfe2b8f904cf29998bfccc457ee6223f73d1d1e79617aa1581851069e255111246dfb201437ccf8ebd62e238df3a31dcf7a26f936f8bef3ddf4edf5edf414318d2c8364246d868c3d6d1e86af436db18fd8c75c620639871b9b1c2180de3613254c174980535b00896c26aee7fd1d8646c31deb322c64e63af71d01e650aaba329cd6c336486cd366647b3abd9dbec6785cc41e630f37273b439de9c6c5699d3cd59668db9c85c6aae30579bebcc17cd4de616f33d73a7b9d73c68094b5ad9e2e42bae183bd1baec4ab59f78e515d7fdd49c71e595578fb7aaae9cd4f1347316fb4ee63cf6a79b0bd877361f647f86b9947d177339fb33cd95ecbb9a6bd89f65aebb72d2691dcde7d99f66bec2be93f906fbd3cd2dec3b9bef8e1a5bf1336bd4a871d75c6deeb86ac215575ab3c65e73e5587397deefd5fb03e32aaf9e601ebe66c2a871d6d8f19c58c675aa6cf2ba8a71575959d75dd7f1342b977d27ab39fbd3ad30fbce566bf66758edd877b13ab13fd3eacabeabd5ebbaca91d7597dafab1c7f9dd57fa24a6dd00d3f9d708d35140f20ac4ec23ce7ec2161ebb6f32f1810b6b60cbee0fcb0dd4ef7afafa0bdfa8ff7842f7820796e0f178e3afaa724cfe54cf53fa7085ff60ebdd484cf7e2a796e0f4d1eb31e4f5d7f3c75bd2c796c929b4a2f3b999e5d9e7abffdd1a37e1feb4fbeff50f29c99b8fe3c795c973c3a56ea78307974dba58ed39247997a5f364f1d07a78e6353f578e3683992e7bb52e71353f9a68e99e352e55b963c5a331b1feda5c9fb32dee628c93f923ce2e992c719dca78ecb92f7a5a7ea993e3579cc4ab56bd6fe54fb8c4be53f3d954feafe609b543953fd922152e7d352e9cd4c1e73fb278f7965c96328957e7dffdadd52c77ea9e3d0d47154f2e88e4f1ed352f99a1352f9ac4fdd3738797486362e8ff951eafac6d4796fdd9e86d5955841bdb2ecf6762ffb2a7b326752d8f63c47fdef6d6bec57d4dda2bd54f51f200fb33f9fd9d52706fa33d85fe0577633c85fc0def397b21fec5735b9d0df99fd107f0ff617f9fbb21fea1fc0fe62f5ffbf8a61fecbd85fa2536ea6f7597a9fa9f7197a9fa3f73df5fe1cbd6feaaa3eefebaa1a47753b94b9aa37ce7595cdf473c7b0ffb13b9a7d7ff72af6e7e94f75d7fb1e7adf4bef7fa4ea2d92fd63882ea29b3ef6167d542b880ea2a3385d74e6b5c348b3756bf8453ae799225704985d9b8b02d152844544948ad6a28d682b92b6dd336b41d68aacf5595bb276371199879ae43659943da5e96d59194dda34792a7b6ed385592d9bf468f24af6e34d57670ecaead86450569fcccbb3863419d5647bf6faacabb2263799dce460f6b6a66f3489656765efcf2e6d9ad17477d3d21ca799913523bb5bd31e39e1662d7365f6a0a64372ba35eb96db3afbaaa6637386341b9adb57884482b2a83a1994dad2e57675c9d3287b0665cf124d44b6684abb36a31e21914f3d5a509342ea52446d8aa94f09356a453a27512b95e2493f20c5bcff429a81ff429ac1ef91a62f7f109ff0e5d792a62f7f9c785bef33d9f7221ff6ee02f65393e7f93700a3369f9197df457fd697df09b0c47c46693eb698cf68cf6714e447f4b991df872b46fe44611833d0a5467e9530f1b277a14d4d9d675b3e2da847f2ac20ff72eddb7df9e38595df29bf4b7e3772362893e5849c7c05676385954c8388ca08ad6eb137bf6b8bbd5c0fb71896f419cddf23858edaee835cf1b518c9b5575323e194d43dcf0aa3f9f6fc0c7d2d5fddd59c19343449dfa9ae9daaaee5cf8040ea9367eb2b9321a3c11595d67861369fd77c5e689dbeda42d75d8633c237856f2a9850b0b160638b8f3a1ce2ea2821f39be7cb16466867686de8b9d0e6d036ca3d5248fbc7f6254e1fe73ae72ee721778efb3af53a22a43fd79fe7cff137f337f567ebffbdcdc8efcfbdfdede14e5fa7d2b9db59e2ce75dfe06a3fae0eb02f737eecdce0cc761e73e7b96f72b58cabe7db239c01ce2f9c7b9de5ee7dee5b5cedcbd58176b933c8b9c5f9a553ebd6b89b553f71f53cfb52e75c67b233cb79d4bdd7fd93ae9b119c19a28f43fd789d3cbf2d44cb86baa6ce7df4ad953f5f6dc1e4cc5c98ba6f68f050aa954e4b5de98f2f4f5ee994fa6c5761e79727b7e074fd4e51caeb6fa3559333fc99aad50b266a8c8289cd7beb9c7d05f46968492abde43dd863b075eaca59c974429b85133a5cbff1ae7aaf98d69d29d28d3bcd3bcd19e65d66ccbcdb9c695613abdd836e364223194ff7891af14b315ffc4a2c10f78b85e201b148fe58e512ec2d7c017c683059baaedcbf466418b5c6eaf4f38ddf19cf1b1b79fd02f1e20bc60be90353a51824dcd0a4635b6091fe6c49eadd4e42868635dc02499fdc8a363b2c324f544ab9583e846e48b6d53ee10f1df72fd047a77052ea8e4d222d78e0f82d10d6f79c4c0d668926c6a744b69f19fb8ccf8dfdc617c601e31fc641e34be390f195fc356ac508be19ecdbfcaa937689ccbcd5c17e27deb86ba468ea2c761e761e71963acb9cc79ddf38716785f384f394f3b4f38cb3da59e53ce9ace4be6edc37c38939339d6ae71e678e33d799e7dce7d438f73b0b9d45ce03ce0267bef32b4a365134739a3b2dbe4f9acdb345a1bbcbfdd8dded7ee2ee713f75f7ba9fb9fbdccfddfdee17ee01f58b7c372185fbb57b445ad2943e69b887dcaf9c5f3b6bdc2fddc3a930869dcf5061830a795498a14209158e08a3b0009d7c1ee3ec7cc6cfa5f665f60846d1b98cb9018ca5c98cbc5f30a26631feee655c3dea3ce62c6774ddcb58bc8f31f627f74df72d35d2425d988377898fc56ef189d8233e157bc567629ff85cec175f8803e21fe2a0f8521c125f89c3e26b71442498867d3ec367fa2c9fed737cae4ffafcb2bf5c431b6e12254689516ab4325a1b27a1704e36da1aa718ed8c53d5ffe38dde39cde8649c6e7436ce30ba1867a27ece32ba19dd8d1e464fa397f123a3b771b65122e7cb5fc9052a7c120dfef9fc8dced21a9da5373acb687496d9e82cabd159934667d98dce9a363acb6974d6acd1596ea3b3bc06274670b938d95c693e6bbe6e6e309f32ff60ae329f31ff683e8de67ad97c0dfdf57bf3b7e6ef506175e62be65af34fe61af30df355f33973bdf93ccaec2573a3f9825c221f914be5a372997c4c3e2e7f23970ba3e855718a33ccb9c419ee5cea5ce68c70ca9d9f38973b5738239d2b9d51ce4f9dab9c9f39a39d0a678cf33fce58e76a679c738d33deb9d699e04c7426393f77ae776e74a6383739373b55ce54e756e736e77667ba33cdb983b42790f649ea7fc475da3aa738ed9c539df6ea7fc0754e733a39a73b9dd5ff7deb9ce97475ce72ba39dd9d1e4e4fa797f323a7b773b6738e1375ca9c7e4e7fe73ce77c67a07381e339839d0b9d21cec5fa7fb7359a6f13edff5d4bfbf659c1fcb9305a963193ff1773505e31e90d0b7b8bd3ed25f62344ea8fdacbecc7ecc7eddfd9ebecdfdbcfa9bf0eb237d8cfdb2fd82fda2fd9dbed2fed43f657f661fb6bfb88fa9f8c1d9f63a8ffbfd8b19d0c37ec16bb11f5fff4baaddcd6ee496e1bf764f734b7bddbc1ede8b6754f71dbb9a7925747d1397df0ffa1dc7c252345cf801170026981ac404e2010681e681988045a07da06da073a05ba04ba057a05fa04ca02fd03030383034303c303e5819181ab026302e3021302930237046e0a4c0d4c0bcc08cc0ccc0ecc0bcc0f2c0c3c1858125816581e7823501b782ab026b036f05ce0f9c0c6c0ab5cd91c783bf06e607be0a3c0aec01ee18b6c27ff7f96ce3f4925b02f70207028702468049d605a302b98130c049b075b06fb0423c1d6c1b6c1f6c14ec12ec16ec15e5c29230e18181c4c7c303c584ee4d151f4547f6566ffc83edbee639f63abfff9fb5c5bfd6fdfefd8efdaefd3c63becfbed85f662fb21fb01fbd7ba5f549fa8be79927ed96d7f62efb13fb5f7da9fa9ffdddade6f7fa1fe4f6bfba093fe5dbde37ce6ec73be16467829f95f600fb23d7bb07da13dc4bec81e6a5f6c0f63861f65ffd41e6d57a0157f668fb1ffc71e675f638fb5afb6c7dbd7da3fb12fb7afb047da57da13ecebec8976a53dc9feb93dd9bedebec1bed19e62ffc2bec9aeb26fb1a7dab7dab7d9b7abff8bdc9e6edfa9fe07723b66df6cdf6dcfb4abed592aa228452f3627762e99998c6c4a6ee21c555baab55cf13ad1a7605c6057b06ff0a1d0b8d09416cb027b42ef866634af0aec0bb50eed093e9e3faf6049e040a853b07ffec0fc3742470ad242bd82834235c1a1f93b434b0ade0d1c0a5e165c195a197aaec5dbaa8ff2b3f25b069f6dde2e3832d43fff727a6c7dfeb2c240302d3434383a7f42fedafcdb0a7a844606c7e5b70f4ecc3f12da14bc41f5282533496365009d1d4c7a0b75e5c1d083815d4444878f5e99159a1578972b7b53577c25a8d6fc69cccf9d23cb535786ebb831e972cf50b17ffec8888ab489e94a9291a62f32592b0c237f504997a3b1262aa4a4f4e8a77ccdb3b8d6ae413abc22b63242bb02ab8fdd15785c3f3df1051e6a70ad0668e7c0ac06d76e03d476604a836bea9c5205461f2b6b685a00551f301ae46b05e7ab2d8fa8356f4faade56709adaf2501379ef1dbd36416d79e884bc37eadb2742ff87ae12662037905b3c33d58a8343838bd15b21a2ccc8d1583b84160af58a34688108ea2dd436794c5db3e92dbde5110fe78d4ce562070e26b73ce2d7bcc147af6e4f6e79c4f4797d8e96f24db5850fd3d36f62816beaf30fae1566706d706d718396a4c4bee05261e40d2d9e79ac8df27a17d37fc1d9bc3ff9e8553330313031af334efcc5066d67329f95e751a7dcd58daef60bf4cbcbe5ead206571d66c4d4968b22c89d962ab1c3ac99da72e9addc8947af1bf55b2ead917bac35f625b770737a729ff085b7d4d731f0b6b098dbd8c2eb8ed59259c217784e98b9e373c787971eab67eeb0f02cad0752afea4b9fdb3bb777989a076881f0b116b0f226a82d1745d5ecf986f693375c6db944e4cd5636bade476db9d879b3071b5c77f3da1edb9a31be9add94aa999b977d6c6b368c77c6d4bf937be0d8d60c8dde6c68ea1d1548ed1076de8ee456b4f158fd9a4d2e5ac1bb1b85d96c72f2757d0d9b95372b2f9ac77b2bb84bbfaab7bfdc99c9add94042b9ed0d4a6de74e4c6ecdbaf1ceab8dde199edc9aa1d072d61c7dc728ec2fce75af71c7bbd7ba13dcebdc896ea53bc9fdb93bd9bddebdc1bdd19de2fec2bdc9bdd9ad726f71a7bab7bab7b9b7bbd3dc3bdce9ee9dee0cf72e37e6deedce74abdd59ee3dee6c2289b947e3f15fbaf3dd5fb90bd8ee7717ba0fb88bdc5fbb8bdd878e3b7bd05dea3eea3eec2e711fd1af96b98fa9bae78ccc19d9723ef6b4f2d8eb7a0b6d36ab7ecbc1e29aee6868bdcd26d66f39b440d3571bbd37ac7ecb612c343d36168c822da29ffbb8fb1b77b91b7757b84fb8b5ee93ee4a7795fb94fbb4bbda7dc65de3d6b9cfbabf75d7babf73d7b9bf779f73ffe0ae7737b8cfbb2fb82fba2fb91bdd97dd57dc3fbaafbaafb99bdcd7dd37ead588fb67778bfb17f76db6adee36f71df75df7afeefbeef6e3cede733f72ffe67ee0ee703fd4af76ba7f57f694b3e4d8d614ff957da8a185e64c3fb635c512b2b7377a77ccb1ad6917dedd78f45d5fe111511eb88c18673411ce44e292aae07ee2921851490d31c9438165a1d2e0e1c00a62926789485e0cbc1ab2026f863218b3ef118fec665c1fc4cf594422d9c42105c4206d82ed430350d6a342e3435342d34373438b428f8756073b1393f426221910da844f6d1fea4a5c322c581e1c151c131c1f9c149c129c1a9c1e9c195a1fea13ca0dce0d1530cb2f0a2e093e1eda1dac0d1dca97c1d5cc87eb831b839b829b83db82db833b837b88ea8f883f9ce809c2bf1b2bfbbbfcbb7a2ff9dcecbb62ee133d6df8775595ddffa86e1e7e5439f73daa9d2b8faae7bb8feae7254715f4b1317bd46ee58f51c05ab9ca07d4d389e4d3906f6a37a5928b76883dd29552a64947da325d66c84c99259bc8a632473693d93257e6f985fcb1df2783322403325f36972d64815c411ee7c901f27cb9c66fc842bf295bca221996c57e4b4664896c25dbca36b2549e2c4ff1dbb29d3c55b6f73bb2a33c4d76909de4e9b2b33c4376935d645779963c53f694dd650fd94bfe48f69667cb73641fd9574665993c57f69303e5057290f4e46079a1ac91bf4cd5ec7e39445e2487ca8be530395c5e2a2f939750dbdd72842c9797cb2be44fe44879a51c25af923f953f931ffb5d5921c7f8a5fc1f39562ef2fb75bb5c2dc7f9d3e43572bc9c207f2e2be5b572929cec4f97d7cb1be48dfe0c7993bc594e91bf9055fe4c3955de2a6ff167e9965c2c6f9377cadbe51d72ba9c26637286bceb04ad7bb79c29abe52c395bde23e7c8b9f25e394fde27d7cbe7e506f917b945be2db7c9adf20df927f9aa5a9740be26ff2c37c937e52bce834e9ddc2977c9bfcb77fd4de427729ddc23df92efc8bfcaf7e4fb72bbfc40ee901fca8fe4dfe47e79481e945fcb03f21ff22bf985fc527e2af7cacfe43ef9b93c2213f2303dbcdd778e13fa677d8ccd7c6bffcac2fabe553debe437ecdb64cffa66ff1fedd9fa7efd58f569b247ebfbf3f8de4cf6a539ee585f9ab726fbf23fd3938cd713abb3ff9a26936fa40f967f427337d45c2752dfd7625358d377e8acbbebad4c7e92d45bdf47936b6bfcd76c9149dbbc5eef27a9bd8fb8a088f8bf6813bc0144d3459b618b7ad78eabbdf399da1befe9fbf3b1e6f53afef2f9da711f7aa268a73a53df8ea8ff0959efbf646ffa669963cd5bd43bbe7cf5e922144d91ca6f012c54d7d51a39daabfaf4b7873ef76af539aece32eea9cf5d97e04ef6963dc7bed7becf56918c459a67fbbe3203ea75f27e39825449a568bc2e8be1fb4ae77c36f71845238b46b31f5da473b19f1466d1b8a249454a3119ca1a54d9b1a1f264598c3b845d34aa6860d1d0a2f2a27efaca13c22d9a5a34a1e886a2e14557155d5e3456e5a0d67b11c27ed5fe933a132629fc88f3b3ed73781db5fb09477daf4dfa2beda7f4d399e7b0ba2ff5b5ddd8dd97f6d7ae74fdaabff53534be73b633c199e12c26367c415feb650f72ce71263a31e761a2c517f5b53ef6854e3fe77ae71e6719b1e3cbfa5ad4bec839cf99e2cc757e432cf9477dad9f3dccb9c0a9726a9c27882c37e96b67db839d32e7e74eb5b394c873a32ab75a2348fddf19e6745d0b5aa0e583fad5dd629e10cc4a79224dd58e5656ff8f86badba7ef56df87990d3fcd78be557d33269a9e703caad1a89e97ec55e34ddd75c227e64f3a2b9d55fab9f96ae719f50db4f184f1b4f18cb1ced860bc64bc6cbc66bc6ebc69bce5341779e1ec70fba22d45fb8b1e2a5a5b34b12856d48ffe0a17756e79b828abe52b2db7b55cd1726dcb9a960fb55436d9ccb9f3844ff3e73bbf7216e867fa0f388b9c67454ee1bec2c32d9d96d92d9bb72c6dd9be65d7c2dac23585cf156e2c7ca3f0edc2ed85bb0a6f2abc8d9a5bc67bc607eaff29313ee4f5df8c3dc256b3a0c8e43da92dc1a72dc1a72dc1a76aaf2cda56ff9737adc0ebbdf65ef6c9b6f0893cea596b3ca9ebbac6a8a3beeba9f10bc68bd47a23f5fea3f16a7ddd556d8c274cfb7bb472eba22945d38a6615cda78d9617ad2e7aaee895a2cd45ef15eda2d58e846538275c106e1dee18ee16ee1b1e181e161e191e1b9e14ae2aea5cd4a3a86fd180a22145973112c6d2ba6d8adaab5afbbe3282d43adf682e0a8d02a34014e13d068b30efd962039b102f883f53c26de2ef22074f962fc2f8b115a2589c727c2ee119e1b9e185e1a5e1daf0b3e1e7c39bc26f877784f7840f161bc519c581e27071dbe2cec5bd8afb150f2ebeacf8aae2f1c53714df563cb3b8269c46b99b8723e1b6e14ec4b1a7146d2fda5d74202cb89e1b6e196e13ee14ee112e0b0f0a0f0f8f0a8f0b4f0e4f0dc7c2f3c28bc2cbc22bc36bc32f86df086f0b7f14de1b3e546c156715878a23c5ed8abb14f72eaa2d5a430b6d2c7aa3e8eda2c7b575cf311903668df9a4b0f052315d4f65914f30273c6d3c2d5c7aeb19c6c63a639d70e8af0dc2a6bf5e12e9f4d8cbd8c56bc66b42d26baf0b3f3df7269f7d8bfe4b739a63bf6abe2c1473c4fdbe6c5f0b5f07df54df6ce32fc6df8d0366a639c21c67de6adead6618e697d7ec4df6ebf61bf69fe8d91d58e933cedfd3827cbea97191319cdeb8ccb89cdc7f6afc947cef30a6938bfaf63a4bcfa2d9c69f8d77448ef157e32b916f0e31878a2ee6707394384b8fdcbe8cdcd9a2cc7cd37c530c33379b7f1197985bcdbf8911e6dfcd7f8831e661f36b717d72862fda058ca4a23d80e516ed83fd70000ec221c0bfd023be30b34898fa852d60160c4b60660867401664430ee40273783804cda1005a42182280ce0ca3b7c36da02de071c2eda1237482ce80360b7705f46ab807f482ded007fa42193002c3fd6100a0f4c2e8def06018024361180c87cba01c2e8791300ad08d613c45780c8c057c48181f139e00136152f2f9499879313c056e822a980ab7c134980e332006336116a8e72e73611ee019c3f8b5309e31cc3c115e040fc243b024f96c27bc0c1e87e5b0026a61253c05ab610d3c0b6b611d3c07ebe179c07384f1d9e157006f1fc61b84f1f661bc7d78b3e81a3e5cec146717372f2e2d6e5fdcb5b84ff180824505cb0a5616ac2d78b1e08d826d051f15ec2d385468156615860a2385ed0abb14f62eec5f38a4b0bc7074e184c22985d30a6715ce2f7ca87079e16ae6ca570a3717bec74cb9bff008237a77787fc1f882c9055505d30b6615d484b7148c22c76f8cfd82f6055d0bfa140c28185a7079c1988289053771ffec8205054b0a5614ac29585ff06ac19682ed05bb0b0e148ac2b4c2dcc296856d0a3b15f6282c2b1c5438bc7054e1b8c2c985530b63e109e11bc2535b1c29700ab20a02052d0b5a87c7b6c03e4558cf94ccc6fa29fa457847f5ddd479f848f5fdd7143ca5f20c73f109ca23fd06afa99ecd54e33bd5d3893f2a0ffa036ccf10ee37e743ed33c2da67946a9fd14aadd3274e15463880ed1bccc611f611ecdd601e63c60db7271f23dc991c0ce6cfdeec7b63d106f3db00f60394152befa2f78bf5fe01bd5fa8f70fe9fdaf85a9d2210d33dc35dc8b516186fb84fb31124c9502d66f8687862f5316cfddefebfd4abd7f4aef57eb3869a1fd883ebe6f6f577397f3992b92f192bd44ef97e9fd521d095d600f2312bad4be54a4d93fb167897461879d7006f37688f16dab7db894f9bb23afd987bb3063f7e1758f64b91897b6da33835fcef8b3d51e9f318171e6a87df8a6f06d58d02ccea687676249f399dd9770b630fc10b3fc8af0538c0487d97e4d781dd6f50ab6ee843762659b99f9b7877772f61e1e6077785ff860f8086707180146b1c41be40a07ef93835768c968682b5cbc431b4645e7e26ec5bd8bcb38efc1f8e8573cb07848f1f0e2cb391f8a771a593cba785cf1c4e21b381f5f3ca9784af1d4e2e9f8aab99ccf289e553caf7841f183c54b8b9773fe50f1b2e215c54f153f5bfc5cf18b3ad232d2fb0991de3f7d72fab942162f2f5e59bca6785df1f3c5af14bf51bc852bfa58fc6ef18ee25dc57b8b0f70451f8b0f478c888c644572854c1e23cd23e148eb48bb4827e14f1e235d23bd227d23fd23832243b9d62f32303224323c7279e4aac8d8c884c864ae8d898c8f4c8a4c894c8d4c8fcc8ccc8dcc176991832522128bcc8ed44416461e8a2c8bac883cc5d52591c723b591d591b591f5918d914d91cd916d223db22db23db233b227b23f72a84494382519253925cce7c29f8a7c57a762dfcf1d2132227b230722874b8c12599255925bd2bc245cd2baa45d49275ac14fecf20056f36b65afe8b68789f89fc4025d52582bd2d52a8a2287c8f920b15cba932ec244cff9c415d925bd223b22bbbe2de592aea49da6567a246d95834fe760e91c6c9d83d43964e81c9ae91c72750ec53a074624f6fbbdc73251594fd19e117081e8401c7fa7e8e8be40347f1aa938a8d0c729c5efec97a8d576c6518efda563539f0c2783fa84ddd384d202a71065f531fae3ddafc29fcf36161271a89542df338e98b61930cf333d3cf9cff0e073f0dc5bccf7cd8fcc23df1a0d2af59b8c0683f44d6e49414929edd23952108944da44da473a47ba457a47ca2203228323c322e59151f5162182c75f3966239145dfb406112ad952f25ec9ce92bd25074bc589eda2a425b9b72de958d2a5a447491f3e11a03c91923625ed4b3a97742be95d525632a06470c9b092f2925125634ac6974c2a995232b5647ac9cc92b925f34b168916ad56b67ab6d5fa56afb47ab3d5b6563b5aed6eb5bfe4a19265252b4a9e2a79b6e4b992174b5e2d79b3e46dcaf151c9ee927d25074b8e945aa5697caed1675a1d6e6db5ce689d4b89df2dd951b28b321f28395c6a94cad2acd2dcd2e6a5e1d2d6a5ed4a3b8916a5a2d429cd28cd290d95b62c2d2d6d5bdab1b44b698fd23ea5fd4a07960e291d5e7a79e955a5634b27944e2ebda9f4b6d219a5b34ae7952ee073634ac7974e2a9d523ab5747ae9ccd2b9a5f34b17952e297dbcb4b67475e9dad2f5a51b4b37956e2edd56babd7467e99ed2fda5875a89568e30dc5d7e423af7633f73adbbdbcfece07ee2476bb97bfca85ef753bffdff11f71e605214ddc27fa5aedeea81254a9eee995d66912020a22022a820a04810105049124451111451cc0101133928a222511004751c13b0eb620e801191344b06613067e43ba74ed357dfd7fbdee7b9cfffff7df0fcaa66673a9e3a75cea9d3d5dd507e6360497da9063fa12fd3f5a1bc5c3780b29f6e08657fdd08ca011afc8a1ea8c18be8c11af4cffdd6b8f0798886dee67e67f2a0fcde18f866a83e0d3eff60609ca787eb33a0bc4ab780f26a0d7dc7fdd1c4e0f3087d267cfec99483cfd768f046eecf06c63aee2f261fbeb9569f05e575ba359423f5d9505eafdb40394ab78572b43e07473d795ba0dc91f725fa90bcafa0dc95b70dca3d795ba15cee5c09e5b3ce70288b9d51b0e5e3a62a8c299939093e1f3395a1fcd354816f94a904a53415a1e4a61ade4281f30e9dc1799ba1fcd5b901cadf9c1ba1fcdd1903e51fce4d50fee9dc0c47c29d5ba114ce6d504ae77628957307948e732794e59cbba07c5ac3f857bfa65f873dfe6a2a40f947dee74ceabeba9eae01f515ba69de70a887e9daba39d457ead3754db058bb9c2bf236423dc4fd3d6f13537a1044f94df206c3a7f1ce33baa773157cbadf59a67b3957c3a757f453cea0bc8f980323fe8530323d17ec850323fdc530466de77487cf63616c3c599fef5c0c9f6f8698648aeee0f480cfe3203a99a63b393de1f36d30729ea12f74c05f4204b312a297cece25f0f94e184dcfd65d9cdef0f92e1857cfd15d9d3ef0f96e18613faad13b3b308a98ef0c747fcbdbc0b4be1746dc4f384bf4c5ce50f8eb3e187d83b7d73d9c61f0d724188fcf738ee93ece58f86b028cd0e73ac7f525383b5d4f84d1fae39ae9dece381c8ffc7b06c4e9ec7406eb8b763766ed6e3e66e45805b084cfc2f22f3a2fb2eaf80c5d56c38e8a6bdae8a2b6b3c7d9c3e2ce61b08d3e58e272ac25e6dd582b7d4c1f63a063ac401fd2300ef17a7910a97b833d88c1bd711e44ddde54ef31289ff2c0ce7b0bbdc5502ef39e8572b50763362fed415ce3adf1d64259e2bd01e57a0f62626fa3072372afcc83d8c7dbeded8672afb717caef3d881cbddf3d18d778c7bde38cc7540cc634e01c604413f36230a689558c5582b26aec2428fd188c5e62891858f1582a9682b21edec5106b1a3b15cab6b1b650f68ac1a8237675ec6a2847c746dbd1ffd9ec5c7601ebc506b207d823ec69f616f778055e93d7e58df8b9f629d477f347ec73a8dfe51ff04ff897fc9b7fb4f717fce53ac60c678eb3d2590532c65ce73727b29cfa01f06ae5dd5a6e6db78edbcc3d0df68ed16af9ffe118daf3f3e1384e1cc5b2ff3a0ef0555545f0177ff548e8b1708e29faaca3a1d7aa296b81e73ae1b766ff97e7522763ee0bef1e80e3f8ff4b0e2772be911c6c96f75894dffdab54126e2a944ca77f39a239ffcf8f49b020cac114b038c87d28ab874f1c6717da0cdd0890ff23ec1a3145bcc0ae1569f1329b2a5e15ebd84ccca0b1b9d026efb1f99847630bc5c762077b065a28c732e20ff1077b0b5aaa177b5bf69697f1b8ec27c7f20268abdbf8d9f20e39899f83adc62fc26c08ef0eadf70bbf561e53797c9abac4a9c59fc0a7748b21ae76b5186a5c932f86991666a4b8ce2c31ef89c566a3d9077b163683827337636c36cb4369b29910551d64af82541f60dbf8c37c21efc717f31c1f03baf51b5f277f95bff3f79451bdf8874edc69256a60a6569c814ff0167d4192f3c4a5f85c6e3144c3904f0cd56bf45a314c17eb62315cbfa14bc555fa5dfdae18a1dfd71f896bf426bd595cef72978b9bdde66e0b718bdbda6d236e77dbbb1789bbdc6e6e2f31c9ede30e14930d335acc3135cc19e2497387592cd69af7cd0681f7ee0cf87bd6e6bf89d6b680640f8a9facf6978fa2b6fea0ff2341aaf7c947fec7e8edbf66709d88e3f06ac68bff90153a310bed3f5cd5389137e2ccbfd0efe50ff0aff26ff06ff727f853fdb9fe22ff39ff15bfd4ffd0ffc2cffa87fc1ffc3f83bca0725027280a9a06ad82f641d7a06f3038b836181bdc1d3c18cc0c9e0c9e095e08d6046f079b82af823d412ef825216084572d9180115d731865768291653f18b78d82f1f87818a53d9a5890580123b31218897d96d8913800a3af7fcb3bc0686a5072048ca4ee84f1d37418352d81b1d26bc937931b6004b42b7938f953012bf060a4e343ecdaaca035c4addd613c33b46064c12d109d3e5c301b22d3e50569884adf2df80462d07d302ef8ad50c198a006c4998d20ee3ca7f0c2c25e105f5e557803c496130aa7425cb9a8f0b9c257207afcb0f00b881c0f15fe0051631ec47c75200a6c5ab755ddf610ebf5ad3b18e2bcb175ef86186f66dd27eb3e0391dc9aba6f4314f755dd3d10c1fd9212a972a96aa944aa41aa79aa4daa53aa47aa5feacad4a8d4ada9f1a9c9a947530b522b52995449ea7d884377a40ea4be83285417552caa5554b7a87151cba2f38a2e2aea5d34a86844d198a23b8b26154d2f9a57b4a46875bc41bc59bc55fcbcf885f11ef1cbe283e323e237c46f8ddf1b7f303e3d3e37be20befcdf72d4dfc57ff385eff995fd5a7e81dfc06fe6b7f2cf8b578ed788fbf1bad003cfa6ecbe1dd578765413b3a39a3a7c2e9fcb1a580bd3d066793bd92c2fd996ce36a378911df974b5239f1e76e4d3d38e7c2eb719c57ef65ac0009b39bdd2664e478066b7611350b7d944d0edf3d903a0db9dd8834e7788731ec26c0c7bd8b904e296c94e5f884ca6e876ba1d9baa3be80e0ce21cdd894dd79d7567364377d3ddd84c8891c6b0591011ddcc66432c348ecdc167e1b34721b6b99b3d06d1d3c36c2ec44a53d8e310254d63f320269ac99e80a8e751f62444578bd953104b3dc3e64314b59c3d0d31d34ab600a2a2e7d942f741f741b608b33e6cb13bc59dc296bad3dde9ec19f75df75db60cb3406cb9fb91fb115be16e7237b195f6dac87336c7bdca66c157e7f5cfebcf5eb4d701d279f7e43dcc3236f75d0a3623c724abc04e62b5c1029ec7dab1aeac0febcb86b02bd968760b7b884d079b82b33016b3256c29b4c8bbec136895837636c64fec776ec0de54018b13e73e2fe2f5c0f234e3a7f1f3786f7e291fc887f271608926f0897c12d8a3197c269fcde7f0a7f87cbe92bfc433fc65fe0a7f9d17f312fe367f9f6fe49bf8c7fc53fe19dfc677f02cff8effc88f43581c13e54479912fea89c6d12c8d0ea2a3e82efa89fe62b81829c689bbc543e05ba68a39e259b142ac045b97162fd9ab337875628bd8061a71507c2d0e8b1fc0f6fd227e95522ab07f156525595d36948d657379a6ec0676f00a39580e015b78bd1c2547cb1be48d6013c7cbfbe5a4705ec77439532e900be522b9583e2357c895f245b946ae95ebec5c8e3764a97c476e909be516b943ee94bbe46eb95f1e91df28a55cf5a47a45bdfa17fb89fe16ade4ced04eee75f6597bb84d6fd7bbf53e7d501f356f7955bdea5e33ef41ef21ef618823a779cf43a4b8ce2bf6bef672de51ef1bef3b88077ff07ef47e8ee5c54c2cc0382f5617e2bca68cf376f69eb7ffdcc2f3fe43eb56895a16dbf5dcbfb52cb5ebd4ffabed7aa2553fb62d4aed79a235ffb52da925affd4b4bde13b6e4ff37edd8f93fcc7ec699cf38031aafc4e35578bc1a8fb39ffffb39cf77fda7abf1740d3ebcd2bcf86f33ecd3ce4b369bf5aaf39af3bab3c659ebac83f86d27ead27f9c317042c78ed2dc017bcdd773636e3988edf2dd0a6e45b7925bd9ade256754f72abb9d5dd1a6e4dab8bff2b4d7457c07875a47b3d94d789fd30eedd6b8ab074f3f04ab7cb9994d59c1d6ec2fe95b063edc7a19ce3cc8372aefd3cc37e9e85f7ab387bed157f9cf556f1c4df761e0063155c18793b47dceab66c1095bfb90dede786f6f3c9b6ac0fa3c16fc2fa18d415ed1295ecb747703b2009d80e4803b600712eaceb16b935c2dfcbd9fa1bb72653583b4728eb6cff33a6dc46e1728dc2bd34b27b3912d6bfb975c3f5a93e66eb63e1dfc7e0ef534e6c37faf45bf8e958f4ddb1f0bb63d172c7a2e58e45cbe1a7dfec753d618f8d85f7c2727b5d5d46b3244efc72e21bbcd799ffdbaffff5dd7f9d2f9df349cc89fefaeb1a7ffd96d9d907ffb4d4dfbfc73b5bf97fb3e4bffec2f0eefcff76e97fff8d41a4cfffc31afff4abbdb7f63faef5cfbfe38882ff0f6bfe774b30d78046a66d998152625e22acd3614ddfa7c3efd3e1f7e9f0fb4cf87d26fc3e03df7b367f8d5b3af1291d7d3af16b3afa351dfd9a8e7ecd44bf66a25f4f6c391d6d391d6d391d6d391d6d391d6d391d6d391d6d391d6d391d6d39136d39136d39136d39136d39136d39136d39136d39136d3963b79cb296a0282c51a254a7c33a13d6c5615d12d6a550d70ba576e2533afa94893e15479f4aa24f27d64d47eba6a375d3d1bae968dd74b46e3a5a3713ad9b89d6cd44eb66a27533d1ba9968dde268dde268dde268dde268dde268dde268dd9268dd9268dd9268dd9268dd9268dd9268ddd268ddd268ddd268ddd268ddd268dd52bbee4aeb3b9eb3e52a5baeb6e5f3b67cc196695bbe64cb8c2d5fb6e52bb67cd596afd9f2755baeb1e55a5baeb365b12d4b6cf9862d4b6db9de966fdaf22d5bbe6dcb776cf9ae2ddfb3e5fbb6fcc0961fdaf2235b6eb0e5465b6eb2e5c7b6fcc4969fdaf2335b7e6ecb2f6cb9d9965fda728b2dbfb2e5565b6eb3e5765beeb0e54e5b96d972972db3b6dc67cbfdb6dc6dcb3db6dc6bcb03b63c684bcc6e5fe78eb6e50db6bcd196636c79932dc7daf2665bde62cb71b6bcd596b7d9f2765bde61cb3b6d79972defb6e53db6bcd796f7d972bc2defb7e5045b4eb4e5245b3e60cb076df9902d1fb6e523b69c6ccb29b69c6acb69b69c6ecb19b69c69cb59b69c6dcb39b67cd4968fd972ae2d1fb7e53c5b3e61cb276df9942de7dbf2695b2eb4e5225b2eb0e533b65c66cbc5b65c62cba5b65c6ecb676d59dec619f961893687ea745867a0ae10da96139fd2d1a713bfa6a35fd3d1afe9e8d74cf46b26fa15edc3119c35e7cd82b85f78d3780ccae97c1813fa90a881df8ba9f8bd9862cb6fa07c52b6c25f9d0bf0b37329960caf9d1c62781de508bf053ff371766bd00b748e432fd047f9a7f61bd06a6faa48daed277079f109ee51e0af336457fc5e76c325e517b8aedc8cebca5df69bddb8aec26b48875403fc8cf9606f1a8c606019d69e8958159eb27b2fb2fbaa87df8b0ef6c83bdacf9d7019013dda7b5cbc65bf019b10ab2d85ddafb47b51f66821f2d30779253c2a5ed96eb38afdbeaaddcb20fbcd15507ecd07c332b3f9107ba643ed32a5f6d7f5f6d737edaf6fd95fdfb67bdc825b165fe196c5562b876df6fbedb86579ba3d12bcb2f5b56c81ebca96560e675a39acb2bfaeb6bf3e6f7f7dc1fefaa2954067f8662ebbd8b6c845b645baa06c617c875242a9ce60bd6dd9c77ed3d7ae7529ee975d8647c52e87cf0e5b68d75a64975c6c975c62975c6a650e5a1de3fc43ab271fd973dc60cf7723feca3759c97f6ce5f0adfdfe3bfbcdf756923fd8b57eb4bffe64db028f70aec0237f52d8d617ddac3e74b7ad76b195d2e5b6ec67bfe96f6535c0ae3bd04a72101eb392562b142ea31c5c5e69dc8ec2eb8847559e3dc7a9f6bcc01a7833618c8be735c39ef54c7ba6b3acc4665b1dae658fbc36fe6a48979278843c6e8f3cb03a90c0fdf227ad9eccc3b3e04fd8737cca2e3fdf2ef9b45d72012e2966d9f39a8d7b1773ecb980b5898d158fd9b39b6bcffd71db2396d92597dbef9fb54baeb067bdd2f69de750fe6295d596adb8a4dc66f561bbd58d2db88cdc613579a7d5992cf6627e8f3da37bedd1de678f136cac3eccc1c67ac7f9047bcc13ed313f60657bc8eefd803daa8356cefbed9194d996fada1ecf11bb640ecf4ef6b37bc7d6392807d8be8cad73580ec2edcb2becf10cb6c733d41ef9bd7699fbecf2f7a0f4e478bbccfd76990976998976cb93ac5e9d627b50637b164dec5934b56771aad5c066f6f84fb3c7dfdccafc74bbaeb6bda39c3db6f2765ff976bf15acc42ada3d56b27bac6cf758c5ae35c22e7f8d95edb5f6d846da75afb3eb5e6fd71a65d702cf18ab27c133c6127cb23db62956c3a75a7d986e8f739a3dce19f60867da23041d8825f95776f9a3688bb86d47becd9ee94e7b4659bb6499b51ebbecb96fb79a695b96cf62521f827a3693de0c389a43f688ffc06dc9fd5603beb6477fd49ee737f658bfb5f6e23b2b91c3b82d79c49e49ce5af9d77049f1ba6def3556ffd256db32b8bc586bf5729dd55d6bd1c41b563fd0d21d16ebb18d05445ade8fec03dc0efbd0f6a58f6c7f7bc75a0db41139b611b7c336d91ef8311e2dfbc4f6c32f709bccda7a663d01fb0cb7cc3ec72db3f7d146b377e15ca7c25607d93d5c61f730d8ee6188ddc350bbed6176db57daad0eb77bb8ca6e6fb4ddf60d763f37da63b9daee6184ddc335d6728eb4d6ef7adc9bb8dacac36a82b09a20865b795c6b25719d95c448db23aeb7de649495c738db2f6eb512bacd4a0e229f584301914fac9180c827768a80c827d6588cb692bbc14aee466b0321a6f2f60a88a9bc3d62acb51837dbf31e03e73d1dcef5265b7fcdc6620d6771b3fd3bc7ae055d3802df5f67eb437cb9d59f67ad76adb07a65ed067fce6ad12aab45abf1f8f9f3d6328007f17ee72f5a3d2cb15af786d5bab4d5db57ad9578cd5a09d08e98e16bf0a8f85adb531eb3fa656d977cdc6adc4cab7db3ac96cdb35a865671a67c12f725d136fe2ee75b3d5d69b5f239ab954fdb9e0576d2fb41a2f7f951a2f7f95ea2f7f9592eb19664a9b524e87d8c5c66bdf6727b0c68217f9170a6b1a6fc25ab234778867485bf8c359cc52bf6efaff93a90510ebe2f465981ce385697b4d525d7ea92b2ba21ad46e5d9b808c6dab14216b3da55ce6a5779ab5727598daa66350a3d4203666d0bab64f5aab2d5ab2a560f3166a8c13bd876e968dba5936d9776b645ceb3ad73816d970b6dbb74b62dd2de7a9c4b6d8b5c665be422db225d6c4b75b3edd2ddb64b4fab8715edf6ffb01aabacc6d6b21a18b37a5bcdf6f2ea702405a28addd731abc355adf6e65bbdad64f5d6b11aeb5a8dcdb31a8b1268ccff84f264c1a0ac2f3894bd04ce076c20a4d57c94cc0f02ecaaf793f0ac6e5b0988f2f6d86aa204646dab2d75acb6c4adb6d4b07a52ddea8c6fb525b0da92b07a52d3469b8dad9e34b17ad2148f4d9e8ac7269be1b1c9d3f0d864d2ea4f81d5abba565b52565b8aac46411c183b559e6cad5d7d3c42d9c0ea4c43f83e251b61bf93a760bfc3279cd9be5623ec6b35c3be562bec6b75a09e09bfc76dfd35f3b186df2b90deb18a504f03d95e4edbe1fd683bbc3f6d870fa0edf08b433ded61f5f108ef15ae7749a89fbdb106ade8437d9bf7a5beed266df62769b33f5896d8b2144aca0425c34c5032cc04515d1cd625614dcba7c3e5d3e1f2e970f974b87c3a5c3e1d2e9f0997cf84cb67c2e533e1f29970f94cb87c71b87c71b87c71b87c71b87c71b87c71b87c49b87c49b87c49b87c49b87c49b87c49b87c69b87c69b87c69b87c69b87c69b87c292c5f1065b80aa20c574194e13af1a938fa54127d3ab16e3a5a371dad9b8ed64d47eba6a375d3d1ba9968dd4cb46e265a3713ad9b89d6cd44eb1647eb1647eb1647eb1647eb1647eb1647eb9644eb9644eb9644eb9644eb9644eb9644eb9646eb9646eb9646eb9646eb9646eb9e90733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92733a92732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692732692737124e7e248cec5919c8b23391747722e8ee45c1cc9b93892737124e7e248cec5919c8b23391747722e8ee45c1cc9b93892737124e7e248cec5919c8b23391747722e8ee45c1cc9b93892737124e7e248cec5919c8b23391747722e8ee45c1cc9b93892737124e7e248cec5919c8b23399744722e89e45c12c9b92492734924e79248ce25919c4b22399744722e89e45c12c9b92492734924e79248ce25919c4b22399744722e89e45c12c9b92492734924e79248ce25919c4b22399744722e89e45c12c9b92492734924e79248ce25919c4b22399744722e89e45c12c9b92492736924e7d248cea5919c4b23399746722e8de45c1ac9b93492736924e7d248cea5919c4b23399746722e8de45c1ac9b93492736924e7d248cea5919c4b23399746722e8de45c1ac9b93492736924e7d248cea5919c4b23399746722e8de45c1ac9b93492736924e7d248cea5919cf153a97d32766718473b8c39a7a98fe0efb9548b8fd83af1143e3a3acf3ec795a92cf38ef7604f1fb7cf52857f3d7a76e9c9e6e3138add923f2b33e696f01c63fc29fc4d0d70f0495709fbb46b153e6fa82e7daed6cf5ea5c5bf25f3ecdfaa5a4b587317c72ba7f8c4983bd90ade89af17bdc46d62bc982a1649253d594e569055e449b2b62c9427cb46b2a56c2707cbebe55879977c503e2c9f969be576f993fc4d8d534fa8e34e93fcb671162f1faf1d6f17bf20de25de3dde23de377e797c587c5e7c7efcf5f8e6f8fef8c1f88ffee34185e0a4201ed40bda06e7075d823ec1a5c1e541ffe08e6062b02a48076f069f065b83a3f6fede58a25ee292449fc4c0c4e8c4e4c4bcc4aac44bf68e289c7bf74d92276552274db24ab27ab22059946c986c9c6c963c2bd925393079577242f281e463c9e5c9e7932f255f4f6e4a7e92fc2cb933b937b93f79a84014e8820a05950b6a15f8050d0bce28e85430a86058c1a3854e618dc27a850d0bef2e9c58f850e1c6ba8575afaabbb1eea1d482d4f2d48ba997536b536fa4de497d90da98da973a5ac48a7451eba22b8a86155d5334bf5e957ad5ebf5ae37b4dea47a47ebfd56bf4a83960d75c32a0deb34acdbe8f646779d72bc718d254f2d3dbeac71966563d986d90bb3ddb2fdb203b223b277672766a76567671766d7663fcceecbfe58a6cbbcb20a6555ca6a941594d52d6b50d6a2ececb2de6503ca8694ad2fdb5956b6eb9d5d5feeda9673735eae72ae6aae7a2e953b3fd731373a373e3725f7586e5e6e49ee93dc17b91db9b29fd6ff79fcf8717bed3801baf31cbf90bf257a8b3bc504315d2c91fa6f6d5c046ddc429e273bc821728cbc558e87369e2c17ca6df21bf9abfc43ddade6ffad8d3b421b778336ee0d6d3c386ce3e2f897f103f143f13ffc27828a418d20119c1c9c13740aba876d3c30b83b9814ac0e32c1dbc117c1f6e03b7bd773c54413dbc6a31263125313f313cf275e49ac496cb56dcca08d1ddbc6d5923eb47183a88dbb270725ef83369e9a5c965c9d7c31f95ad8c6789719b5b1036d5ce96f6d3cb46056a184364e456dbc01da7850dd0cb4f17c68e3175299d46ba992d49ba9f7a33676c2361ef19736be1bdaf8c7b08d2bff631b8b6cb96ca36ce76cf76c7f68e36bb2f7642765a767e7641765dfcd6ecb7e0f6d6ccaca95552aab5e96b46ddcb0ac65599bb23eb68d3f298346def5eeae2d399e33b972b68de3b92268e34eb91b721373537373734fe496e63ecd7d99db19b63167fff8cf9d28b7bbe3ddfbdc3be587f0d728f74af76cf752fd2dfd7a6cebbf2e7ffcdd9ffe387cfde1a187fb1cd8c3d8812cb01b28031e39f0f081fb193b3c193888cbee1d51366cef50c6761fdb95d87bcdaec9bb1ed9f530637b60d93daf9ed8de9e238cedfbd12e7df7be59ffbab7839b0f7ebff78bbda0a17b7f3b884f6264bb0eeffd6aef969d97edd9b27702ecf301f8e574e0a6bd2f42397fef597bdbec6dbff7c1bdf7eebd7aeff03d3e6cbf0ae0ede1bb7fd9bd72f7aaddd3763f68f7da0a3875f717bb3fdebd01f67fcaee06bb5eddf554d953d9bf3dd9b66ce4ce4fcb6e2fbba0ac5359b9ecc1ecbeddebb2f3b241b6cecea33b0f64bd5d01633bccf66bb75db0ade9b6eedb3a6cd9fbf96ddbcfd93c7ec8ce2bc60dda59af6362566247f267c60ac0021796afbb23954ab5602c3518005bdce0b2fa7b711ff577d6df56ffb3fa9fd6df5074156345703e753fabab535deb8f2e2a2caa57143e85b7ea5355df3de9ba932657af5dbd0efe5de74da0b44e2f28673256b128561edb9767c53c919607d457ce2ffa3cdd550fd613dcf3fed6da6dfef2b9a5dbdaed00757777acbbc3cdba87dd5cde0153f0d7e5cd67c017215f86df41ed6924d69ebe29f7b775cac1b7e5ee04de2fb7af3c2b0f1ea57c23a055797cc63c2bbfbafc0be5f795ff33bf4e7eddfc93f39b9e582bbfb12d1b511d7ddb008063ccbfd0fed5f7dff5177fa15ffff25d9bfcf6b45ef8f7df6490df32bf557eebfcf3f2dbffeb7affb0f546ec7ffc970f3a935feb5fff0a8ff8b2fc7e7f5bb63730e05fd61f903f22ffdabf7d736dfe54289fb49fa1cc5f40dfeb6f9d19ce47ce4a27ae3739d39c0f71cebc8e39df39db21cedae1acfac719f66576cefc37ce119cedf7bfbafbe429e705e769ed69577ff5bfba6b73a1b3da59041af99d33cbf19d84f39c1338cf6b5f6fd3f9ba8673486b5d5e677575e727fb2ce52fe51c5dc7d9abf7eb76baa6f3b57e43afd5a5cedcf04d0b0a62943c7636ebcc06b12bd86036847dc03e641fb1774c1d7e0aefc03b429cd28e9fe7fcc0dbf3e5fc59be82afe45f2923c78a8afc0fa1442d1113d54420ba88abc508718d186e9f44b246a4d525e0ed6acb3a322e6bc8eace8fb2a67c4cce958fcb99f290b840ee6731518595e3c7587951955d24bab22ea21beb2abab36ee262d65b5c6e6a89de6ca8b8960d13d7b12bc548365c5ccfae12a3d854318b4d13b3d9743187cd108fb28562195b269e611b44866d146bd926b18e7d2c4ad827e20553577cc463e2135e516c313d782d7180d71607791d71c81489fd3c29ca7863598e3791e5795399cf5bc83c7e81f4f98532e09d65828f959df83db21fbf57f6e7f7c9017cb21cc1a7c86bf019457c9abc8ecf93f7f027e4bda6bebc9b3f2767f155721e5f2d9fe0cfcb27f90bf229fea29ccf3f945bf956f935dfc6bf55927fa714ff5e39e211d18e753035447bd3c0f4673dd885e222d68f5d626a8b4bcd59ec561398387bd049b229aaa158c4be64eff1eae24bb1cbf434a7f033648cdfc8cf97b5ccc9e6127e9bec621af1c7e44dc6376de5ad7ca1b99c2fe6cbe46c55cf34e45be401fe8b3c6e12a6c09c6f3a38e738ed4d3f739119696e3263cdcd660c1b208698142f145f987afc1c5995e50bc93e156ff08b6492a7e5d3fc25b98067e442feb25cc45f918bc5fdac8228c72a8a0aac8d48b0c962269b291ee395c457bc8b2ce05d65a1499a76e2535393f51757b059622e7bce34e6a7ca0acc88eaacad48f261b215ab243c56595466578bd16c84b8817d264ad9e7623def26ebf2ee32c5c7cb81fc7e3988bf2a97f0d7e4523e5d8ee44fcafb4ca1e9ce1689e5a689b8cc343503f9cf106e5711e5d935e2467eb12ce23d643dde539ecc7bc9fa7cbb3c2cf64923ef10ef9841e60ad6985d2c3af302be445eadb839d50c66e7f3774c33364e5cc5cb89f7f85db2277f58f6e6bbe54151dbb4302dc5f9a68fe823fa9ad6e61c73ae1aab6e86b8fb16f1ae98612e10f3d41e73a6582c168885e255f5b8d820768bbd628fe92599e4e23844f32e4479e7cb0b4c6fd357f63197cabef23279a91c26af945799b3cdc5a60d44f5b7c947cdb5e63af9b9fc4afe228f2961ce33edcd85a69be96a5ab9da0c51378927cc28bceb4a1c933d4c67d3450c1643cd007399bc534c331dcd5033cc74124bc452ddd8dca69bea96e67673ab19a7cfd66d9dadceb6d819ce07b1d36367c75ac75ac45a7a0dbd46de295e03bd43ef8db5f2f679fbbd03b136b1b36267c69ac59ac74ef39a7ba7791dbcc6dea95e535da677eb3dfa80dea9b7785dbc8bbc42dd4c9fa9db785dbd8ede055e67ef42af9377d03be49dee9de16cf49a782dbc96de995e2bef2cafb577b6d7c66be6b5f5cef1cef5cef3da79edbdf3f5d7fa1066dcf5116fa637cd9beacdf666e96fbcb9dee35eca2be26dcc7ef389f9d47ce6ece7e5f556bd8f1538fbd8ed6c35fb8aef5555d53c189375529e8ab1dbf8af6c952ac7b6f01aac35afcfdbaaf2fc4a95cf6f5715f852be4755e49b552555996de5fb541f3546dd0763a557546f354a8d5637a81bd53dea5e35573d6e36aa956693f9583d27cf52abd46a95562fa98c7a59bd27f7aa0fd487ea49f5aa6cad5e531f990fcc66f3a53a59d5570dd4fb668bf9c2bc6f3e375f99ada2a7f88c5f6fb679f5584fde40bd683e341f990d6c029ba87a993b5557fe283bc00ef27cd5517552e79a7bf89966826ac99aaa46aca3b9433561f7aba6aa196fc95ba9d3d419bc217b9d8f36f79afbcc7873bf3a53b53213d559ea6c759e6aa7daabf355077581ba50751675d45eb54fed5787c43dea6b7544e5cc32f58dfa51fda27e931dd471d95df47298fcdee1728fa31ced18c773ca39e59d9853d9a9e25415f78afbc4d36689535d8e111f880fc5e74e45a792986f9e35cbe50f8e63269915e601a78279d0ac340f99e7ccc3669579c4ac3693cdf3668a79c14c352faa16b2bdeae9d431d34cda4c97179a45e63dafae37cebbd5bbcdbbddbbc3bbd9bb859fad8e9ac54e3ebf555ea44e5107ccdde619759173923a551d3633cc4bbc9afa4e3557dff393d40fec59f53b5ba9fe505d9c6aaa9b53c3cc341933cbbc6c669b57cc1cf32affdc91aab55353b5715cd5d6c953e788d5aabb53cb3c6a5e338f99b9e67575bafad63cae7e62cbd531b642fd69e69935fc64f5abf8839d2ae2ac99f0d939a2804d12e3d5c566ad79c2ac334f9a62f39429513d9cdafc2cf3066f6d4af90db2231f63d6f39bcc9b66be790bc6613fcadf60ccfdbbfcd93c6dde367799a566817947355607f9178e300bcdbbfa64fb968353f569fa0cfb3e8341fa6a7c63823980f70b7ba5de7a6fadf7a6f796f7b6f78ef7ae7785f79ef7bef781f7a1f791b7c1dbe86df2067b43bca1de30ef63ef136facb7d3cb7a65de2e5655d464e7890eac9de8c8da8b4eacbbe8c1fa887eacafe8cf2e1503d8656220bb5c0c62d78a31ec3a71131b29c6b2ebc5cd6c94b8853d24a6b2d9e271b6583ccb9688156ca958c91688a7d833e239f6be7899bd2b5ee295c5565e456ce355c5761e175f735f1ce68138c21322c75352f02229793da9783359919f262bf1e6b2323f5d56e197c806bcb76cc8fbc846bcaf3c85df22bbf271b21b9f20afe013e5603e490ee10fc8a17c86bc9ecf94a3f82c399acf9637f039f246fe941ccfe7cbfbf9d372025f2027f2d7e5337c8d5cc6d7cae57c9d7c9617cb15fc3df9057f5f6ee61fc96d7c83dcce37ca2d7c93dcc13f963bf9a77217ff4ceee63be411fe83d2fc47e5f29f549e582527c9accc8993c41473259f6b86b393443eab262ab1eac2613584cb6a8a3c564b18565b685687ffc9e282315f701608c112fc381b2dc6b11bc4adec46711b1b236e6737893bd8587127bb59dcc56e1177b32fc49b6cb3788b5f2a1bf3cb64137eb96ccafbc953797fd98c0f90a7f181b2391f244fe757c833f860d9820f912df95079262f912bf91bf2395e2a57f1f572357f533ecfdf922ff0b7e58b7ca73ccab3f21b5e26bfe5bbe477e6347395696eae36a79b11aaafba545da62e57fd547f35400dfcdbfbadeab306ec79f6027b91a5d94b2cc35e66afa8a7d47cf5b45aa016aa456ab15ac2b6b1ed6c07dbc9b2ac8ced62bbf921b5416d549bd4c7ea13f5a9fa4c7dae4e52d554755543d554b5546d55470d32dbd5dd66877ad8ec544b4d56b633bbd47ab35b7d61f6da37aa9dcece602d584b76266ba51e5193d51435554d53d3d50c3593ad616bd93a56cc4ad81bac94ad579bd5976a8bfa4a6d55dbd476b543f92a5009955405aa50d5552935525dcf1ab246ec14d6849de5dd6bf679f77853bc87d52c355bcd518faac7d87d6c3c7b95bdc6def4c67b13bc49ea19b54c2d3765ea59b582ed617bd93eb6dfbbdf9be83da0de546fa9b7cd1ef5bc7a41bda3dee55ff3c3fc08cff13becbd308fa85d6a371fc947a9b8aaa28abcc9de7d5ec24b3a2fd96b4e2f7b815760ef8dc5bb62e9fed84f759e36ce2bceeb5e5527ebecf4aae8eff5c7fa13e733e773e70be74b678bf39557d139e01cf4aa39339dc7bd93bc1a5e65af9257c1794d3fe0cc7716388f3a8f39b39de93a8e77fc7835bdea5e2dafb6d7d3abe3c53d5f9fab9bfcedfd2697e8deba8f7dcb49f37f7cb7ca043d514fb26f58e9abfbe92bf5f5e6463d307a4bcb707c3f8b77b1d3d469e6b4721a3aa73b8d9d7a4e4ba781738618e6d475ea3ba739cd9d939d264e23e714e754a7c84939054e0ba7d039d369edf5f0d6796bdcebdc91fa73fd99cb7545fe107f5057d6557425fd9edea037ea625da2d7eb37f55bfa6dfd8e7e57bfaf3fd01fea8ff41acf986b3ccf8bb9796e2db7bc5bdbade6c6a37b9206bbc3dc2b744ac574d2f93e7ceef802b7a77b89dbcbede3f67707b883dc81eee9ee996e0bf72c4b73183d9fe1b6b2b4773be822b78d6bdc7cb7ba5bceade4d614af846fa1da242f91973bbbc2fbf486e872f63d4af87e187a930dbec7e62a3dd2bea906df48f34fcf6ffca76748eef20ec7ba7b47f05ea9d8c5f6d9e8e193d1edb3c2f129e1e133c29dddcce347450df9877cc0fbd5cdb2b7f92231493c201eb4cfa09eacb7bb4bdd17ddbdeea1bfbcb1e96bfbcea6136f6cfadefd25d613dfd2e4fe81ef6dc2f737e571efb7d800f7d7d845b1ab632362d7e489d88db13136bbccba6e0a47ab53fffa92209b61b4d8dc52927066405d40381fd9b771599c95617e1a70e2f62d5c168ddb2e229c69f6dd5a16fbdec893ed7bb498f304d40d081db3ef9ab338df41dd8870b6db77cb599c17a16e4c383ba06e4238aba06e6adf93c61c7c33e469f6c9e8cc3917ea33ecdbcd98733ed4ad08a70ceab308079f38df9a700ee3db1a0907dfc7d186b07779b5259c39509f43c0281ddf6947e05d3fe785e0dfed422e00da87f402ce0f19087408c1e7ce760c7904e814f274b8fe05f6ee68c62e24ec1ba63a13f63d511711bc26d45d088e6dd295e028cb6e04c763eb4ef09ba1be98e0f846841e04bf1bea9e047f243c6e803f0ef52504c7f74cf42638be9fa20fc13f80ba2fc1f14ac6a504c79cd4650447d95e4ee053b6583fc27901eafe8483e73e80d05e282f40e383de0611fa2ba8af20f8ef500f2604b6c11042a0cc8612028f7d1821ae843a049f25cb8613623ad4571102f33a5713e279a847106223d4d7106233d4d71202df5b721d21fe847a2421f1cdbad71312df8e388a90d886a30989ed70032151de3712128f6b0c21c7417d1321b13f8e25e46750df4c4894f32d84443d1f47c87d50df4a483cb6db086721d4b713ce6aa8ef209c45f66a92c5f905eaf984fe2ed44bc0de97b980707ca817120eda8f458483efb0594c3801d44b0807e5b994d0b8ee3384de06f53242e31bd19613ba06d4cf12ce21a857101adfb0fa1ca1f17d6aab088d6db19ad0d5a17e9e70f09d8aa867604b34f6c334a1516e2f1112fb7886d098c57d9970300ffc0aa1f743fd2aa1b19fbf4668ec83af13ced750af21f41b50af2534d6eb088d57128b09672ed425007e873ab33e04af03be1922435bf096bd0392b1b743ceb64f842350afb04f7e10f615b4b91bc2bf3786e0729b0883e7f831c1d1d662bf059de2689b3e27389ee31704c7feb599707e80fa4b82a38ddb02401b726cb7ed04c77eba8350f8bc959d8444fdcd1202efe92d2338be1d691721f0dc77130273b77b0881fe622f21b04fed2304ead87e42a02d3c0080be08ecc75f1302fb14dafa1c7cc6763b4a08d4856f0885b6e25b42a28ea1dec3b9cada50ff4848d4c99f08893af633e1e0efbf1012f5e15700ec937c0cea3f0839132fda1012f5f94f42a0ad3f4ec8fde15b1699bda394deb608882ae15b17d1e7940bdfbe881c0bdfc2a8ec5b89e96d8c80a81abe9551877ec22544577a93a17d9b61177a8f2122ba918fb17ea62bbdc31011ddc31758970b7d4979425c4c6f2fb46f30ec4d3e091197d39b0b11538bde5b8888def4d642fbe6c2a1f4ce42445c4b6f2cb46f2d1c46ef2b44c475f8a22102ed35af4e8891f89227026d37fa3f445c8f2f9925d08ef3da8418852f4a2718c43c3c4e8859f8a0718241acc20342cc66e1e383e1fbe9f8723142807de00504033bcc0b09f128f95deb7bc10ef21421c096f12202ed1aaf4708b077fc6402fb27af4f08b03bbc01817d953724c45af2e5d69f6fa2be8a08b023bc3161fb701342802de14d09ecd3fc544280fde3cd0883c77b1a2120aee3cd43b0cd4f2704ae7b4608b6670b42405fe72d098371c3992128fb568480fec7cf0ac176684d8883509f1d826dd28610d017785bc2a0ccce21c47e8a5d2c49b241882823db64694c360891a8a7e78734215b8648d4d98e21289b4e8444fdbd3004cfaf3321b17f5c14027d93772124ea4bd7105ca71b215177ba87e0362e2624ea518f10b07bbc272171ffbd42ee012e2124c443bc77c8bd401f42426cc4fb86dc075c4a488893f865219381cb0909f10aef173205e84f48885df88010ec0b0309897d705008f6852b08897d707008be01750821f1988786403ccf8711128ff94ac2a05e0f2724c496fcaa10f0d9fc6a42621f1c1102fe9b5f4348dcd7b521e0cbf97584c47d8d0c01bfceaf2724c46c7c5408eaf96842429cc96f0801dfcf6f2424c4347c4c08f8497e1321b786ed846ca5581991e03ff82d21e8e7c685809fe0b7120a6df16d21e037f8ed8442db7c47c8f71473230aedf45d847884e26f44b40b75e21e1a27583d004c8db0ed0181fa3e9e306833ee270cb6f304c2c6f413093b7e984408d4e907088cbff983848def1f220cf6d9870971298d07107356a8679329a6b4ba059820d427c0c4431dc2f11f6e7b3ae160ff9d41305c6f26a1d0cecd2204c48e7c3661638b39047b0fea4743d00f3c46085c662e2176d15805313d437d05cc29a18e3e11dab2270919a3d95716d48bf921683b9e2624dab40584419bbd903028ab4521d8de8b098976620961d0662f0d798cc64e88445d5b46189f6226c4a0fd7b96c0375af01521b8cf9584b93cec3fcf85fb5c15b22cec2700be2fc0f60d40d50bfb03601a867d00411b9e2624daea97422076e11942422cc25f260cdab157089c81c021fee510431994d5eb8483367b0de1a07eae250cead83ac2a0ee151306fb30fa2a887b0dca643d61b04fbe45e03890bf4d08b43def102645e34f0bfae1f7088171eafb84a947e352cb39613f0724c61a1f110cedff064260ffdd48b04fa1de440888e1f9c72117d1f81691a8cf9f86a02c3f2324eacee72128d32f08897ab43924436363442e0cdb634b28efaf08b928b4415b43d96f2324b6fb764260bfdf41308cbf761202fd6096c0e7e6f03242e032bb08cc71f0dd84c0f6dd4330ecdf7b09817d741fc1f0f37e42a03e1f08c1f8ee2021f0d80f85605ff89a90a8338743d0771e2124b65d8e3028cfa3846947f902447c1ada59c0d40c6deb77942fb0f61410e8af7e2018da921f0981b6e12702c78afc67c2340e75fd97303efa9590289fdf087c4624e617107cda258e4fec18a56d187303028ff9cf10f481c709d98a524308c3d89787406c2d04c12a93ce592ad398c78e7b30efe084800f139ab039083704fc99c82370cc264c4869b80f8fc66f385eb2ac279db07a01f18a284f488803453e81b10bea072253343643d0c7884a841c181e6b65f237382641e4201a6fd83107d80671122197d0380d417b619f1a0a48b089a20681be41d424e4481aef2168a3456d42a2cfab43188cb9e384c163f609cc3be038d0b29c741a314da89d2cf8ae9202c2401c280a0983e7559740fd1029029b4314110ccfb55e08caef64c2e683ea87801f110d088cff444342e2361a11180b8a530889db6a4c605c289a1012b7dd94c018519c4a48dc4733c2f6ffd30809fd4a340fc1f1f0e984449d388390107f881621604305c4ef02e276836dd78ac01cab388bc0fca0681d0231ad389bc0f18f6843a09f136d09897a7b0ea150d7cf25cca9949b43cc608a6f10cc87621c6363193c9ef30983e7d781c01c96e81882b9b94e048e4571cc6c798ff27d888da53a13b227c53a36de7998f20288ec4d63603b0ede4de35e441ea4b1aea5368d6f05b4954179f50cc163ec45983e34a6157d42fa12a635c54ca86be61c1a0f0bf0810a624ad19f50785e03080531a5181802fe4c0c0a9941760d31789e8343e6912f4414e644861206da520c0b594cb94ecc798805a1ec9057292782288893c48810f47fd784eca631b9652f8dc32d7b68ec8d985e34dec6b1b59dee3e3ae478689b309fe985fd01e36db459630889b6e12642a23cc71212cff166c2a05c6f210cca751c2151ceb71206657c1b2171993b09897dfc2e42e2321853432c2d512ef7121265711f6150afc71306db7c0261da508ed8be730cb7378990b8cf070809f1a880185760cc8cf27a98909f534c8f48f089623221c1df88298444ff3195508272d088392f6c7bc0b4271f8c980b296781986e94a7404c57ca4d20a615e5231057939f46cc10f2858842d93f1ef244a84f18278f0aff463ea63cb805620b7b670382c73c9f9068c79e264ce750cf304ec67eb6306430c5f416d4d3258441dd5f4a98cb282782c83b296f629916da718c8db1ff435c2c201e36b89d9584417b007e5dac0ab7bd9ad08d29778f98db28f78168b4a92f12ba25e5fe1003e334f112616ea55c0c6250ef5e2634eac92b846e1bf625f0690ec467e2752286b6760d816fe6c3dc0d123b9df235480cb7534cc45a53be0663cc588bd07fbfc998877ee32dc2437ff236a17784b61bd07b437b01c45a857610f6e9a1fdff9088b5a1fc0e123b2bece740ec4cba9e81c4d0de6e2262cdc3b60762a7510e08f19a531c8678f8fd67848776fa73c26b4cf137e29d4ad74810af298dd3105d46f9238c1335da99ad848638526c2334c6afdb09bd25d43fc043bdda497817d17517c42ba47c10a29bd13810d16786b60cd06d42fb05785d43bb06781d437f09781750be09f13a530e0bf12ea4bc15e275a25c958098d6c3efd0ef421ceb61fbe60807e57a94f0d09f630c0b318587edfb0be1e171fe4af6d26b4b3614d1182b7342c37ea4203cb00b52121af62115a18f509e1af166929d45bc6994c342bca9140720de6cb2cb88378bf265883783625f44c339c92a843787ec35e23d4a7970c47b8c6277441fa5f806d1df504c83f18b07b64636223cb02f12ce5f429ff3c0be48b0711262000f6d34e6e7c04e78605f24e696c0af78e05fe4181a2b7b29ba668060aed0beed11edff7eb2c518d7984fc87620ce7eb2d708e6a9e57842839ec9fb090ded2d2710786d5b4e241cfc7e1281d7c6e403045e4f920f120cc7660f1336b73599c0f1929c42288883e55442e1b94f23f09aba9c4ee0b55ebc9e87d7049447b93004afcfd977fecd0ec72473c26b53abc8df20aa1c5d57b0d716a08fc8b904e6c4e5e3045edbc63c9acda5d5a7dc99cd9fb5a57c19a2ca538ecce6c9aea4bc18a2f2691c6bc7b2b7d318155115685c6ac7a64b692c6ac7a37b28d64754458aef111ceb4ab4eb60cf158e1f96130cdbe25902c7967205a130d7b99250d8fecf110afcb45c45283c8fd584025b2c9f2714c40c126cbc041bae302ec11c06d86d85be1f97037bad504eaf1106faa97c9d50b84fb0d912f3156007e53a42e1fe8b43c07e4ab0d5126cb5c263015b2dc13e2bcca1bc4d28b0c1f29d10d407b0cd12be536097e5fb8442d97f40283826bcafc782edf511a1f01837107877a1dc48185c0f8f0fecb341d97e42d781d5c91473200af7f3056150373613788f88dc46185c663b61703decb738be46ddfe8ec078577e4fa0ad973f1036dffa2361707b3f111ef6fb5f099c43207f23f07a86fc83502f52dc83b925f3218daf70acc026500c64e945b954c4dc49f9534b57ca99dabc29f6018d8fdea56b7d2a8fc06b5178ad11fb9302dbae6221e7529f41cc3da4f7085eb7405d47cc04d26f4b4bd26304e798a0ee5ac096a9ca04cedb5055087307f5790bd87c7512c1c0d6a86a21b89dea2160ff550d02afa3a89a045e3b51b542c0cfaada211057a83a045e13527102af372b9fc07cb782b1afc2b12dc4b80a6cb382f1acc2734c11066c9c2a0a398bf28396b34987ecf9816d56a784e7714178dc4d69ecad4e0d8f0b745b350f013fa54e2730ceb6c78a802f532d42591e098f03c79b680b5a857c131e0702faa45a87fc121e13023aa4da10e82b54db10d021750e21bb876d7c2e8dcdec399c4797d3553b02f558b5271cd039753e21c176a90e84a342bd011cd4af4e240307750ae200057181837a7411e1a06e415ca2201e77502ff0382ea63186ea41607cac7a126649a8df80539dae3723e8ebd07ea1fdc3184ef52530ae5230865110233ba88f9713187fab7e84011baafa136639de4b4c605f55030907fbcd20c2806f535710066dee60c2809f53430807fbc050c280cf53c3088376f94ac2c098470d270cdae8ab08037e515d4d18b4d72308036321750d61d0765f4b18f09dea3ac2a01d1f4918f4a3d713e605b2e988419f3a9a30604fd40d21a86b3712b23df90f4b4f1af3204e1d1a872306fcb1ba9930691a8723663a8dcf11896d7e376116912f410cdaf47b09af2ef927057dcbc3f550be204b0fb7fd2081d73bd54321102fa9870903be533d423868872613f67ad21442a2ae4d0dc17e392d04edde74c2e031ce200cf85b353304d79d453868936687603f9e1302f19e7a9430b88dc708f312f94b04afc163bec0f21dc53496e6e48f2dd8bfe61378fd5e3d1d827ab880c0793c6a61c8efc02282a15e2d0e413fb12404fbd652c2c163782604fa9b5a46386847971306cff959c280ff572b08338b7c3c625e26bf8e98d9e4cb110331825a4d1894cbf384c1b8e1050273fae8c3104792efb7a0cd7a8970d0966742d06ebd4c382ec52b96b6e4fb11278ffcbd05edd9eb048e63d59a10b42b6b09077dc33ac260bb151306d787f844417c62b00d4b0983db5b1f8276facd10f0f7ea2dc260bbbe1d02be5cbd43e01c2cf56ec8318a6f109c83857186e54f8a6f10833af12161d650ec82e05c07b52104e203b59110d8d69b08863af93181b95df50981f33bd5a704e679d56704cec5549f1398cf555f100cfbdf6602733aeacb10b0cb6a0b6150965f110675772b6150aedb0883f1f176c2a08c7710066265b5933028ef6c08dafb32c2419fbd8bc039106a3761dea09c1d82f321ac1f050cb6d53e02af55abfd84ec18f6f30374ad5a1d24ccfad0ef1ea2ebd6d6d702e6cdb03f03667ee8770183ed9c23303eb336e828c570d6077f43b19ad5896f299eb3fd1c63c1dfc3be8db1e0cf617f06ccd3a1cfc638f084de0006c65dea67c22c0d7d396016846d0f987742bf8e340e6dc1efe1f9fd41e03533ab738023423d03ccc2d0f7630c097ae93421707ff96d0907648ee11162c07fc4cb13067c46bc366140cef17684861828de91d0a0ab71f0fb71f0fb1a62d778174283ed8d772334e86abc3ba1211e8af72034f4af786f42430c14077f1e073fae21d6895f4e6868f7f86042833f8e0f2134f8cb38f8db38f8590d7e313e8fd030768bcf2734c467f1d7090dfa1f2f260ce8471c74310e7ae161fd26e1819ec7a1ede3d0673dfcee7dc203df1f87fe1ac7dc0efc1687be15c7bc0d1ed766c2837e18877e13c77c08f8fbf801c28375e207090ffc681c74300e3ae0e136a0dde298d380be8197647c7b733cd49cc06b3cbe2070ceb42f09ccf5fb8ac0f9d3be4360dedfd704cea5f65d02af01f87904ce69f60d81f97adf23705eb21f2330ffee9723708eb25f9ec05cbc9f4fe07c65bf02817979bf22817397fd4a04e6e8fdca04ce63f6ab1098aff7ab123827d83f89c07cb75f8dc0f9c17e750273df7e0d02e70afb3509cc83fbb5089c37ecd7263027eed721700eb11f27303feefb0483d8c20f08cc29fb0902dfb2e52709ccf9fa0504cecdf50b09ccadfa75099ca7eba708ccb7fa4504ced9f5eb11987bf54f26701eb05f9fc01cb1df80c079bd7e430273b47e238281fef9a7109857f51b133877d56f42601ed66f4ae07c41ff540273857e3302e70efaa7119837f49b13388fd03f9dc01ca27f068173fefc1604e6effc9604cefff3cf24309fe7b722702ea07f1681393ebf3581f302fdb309ccf7f96d089cf3e7b7253067e79f43e0fc3fff5c02f377fe7904ce05f4db1198cbf3db13383fcf3f9f90a8831d089cabe7772424ea632702e7edf91710126575218173f8fcce04e6f2fc8b089c67e6772124b6555702e79cf9dd0889edd69dc0f967fec504e6f2fc1e04ce45f37b1212dbb3178173a4fc4b0889dbee4de07c29bf0f21713f7d099cabe45f4a48b04bfe6504ce5bf22f27303fe8f723700e93df9fc07ca13f80c0f94cfe4042821df5071138dfc8bf82c0dca23f98c0b947fe1042629f1a4ae03c247f1821c15ff857123827c91f4e48f01dfe5504ce4ff2af26248c3dfc1104ce2bf2af2130ffe85f4be01c23ff3a027391fe4802e71bf9d7139897f4471138f7c81f4d608ed2bf81c03937fe8d04e6d8fc3104cebff16f2230efe68f25702e8e7f33813938ff1602e7e5f8e308ccc7f9b7123847c7bf8dc0dc9c7f3b81f36cfc3b08cc31f9771238e7c6bf8bc07c937f3781f36cfc7b08cc3df9f71238e7c6bf8fc03c943f9ec0f937fefd848458cd9f40e05c1c7f2221210ef32711382fc77f8090e8771e24705e8eff1021210ef31f26708e8eff08212126f327133887c69f4248ecef53099c53e24f2330e7e44f27707e893f83c03c943f93c0b926fe2c027352fe6c02af51f97308cc2ffb8f12126247ff3142a23d994be0fc09ff7102af17fa4f1006f5f14902e7bdf94f110675733ec170dda7099cdbe12f2018faa28504cee7f017110cfdd26202e79df84b08863e6a2981f34efc670886fe6a19817350fce50443dff52c81f351fc1504433fb692c0b92cfe7304439fb68ac03934fe6a020337ff79024305ff0502030aff4502e7d3f86982a1ad7e89c0b9357e86c0fbd9fc97099c97e3bf42e0bd37feab045e57f65f23f03e1cff7502af31fb6b08bc27c75f4be0f5667f1d81f7e7f8c584c0fe5142e0bd3afe1b84c0be524ae07d3bfe7a02af55fb6f12780f8fff1681d7adfdb709bc9fc77f87c0ebd8febb04de8fe1bf47e0f542ff7d02efcdf03f20f0daa1ff21817385fd8f0889fe760381f386fd8d8444dfbb89c039c4fec784443ffc0981f389fd4f09893ef93302e716fb9f1312fdd71704ce33f6371312fdd79704ce39f6b71012fdd75704ce3ff6b71212fdd73602e722fbdb0989fe7c0781f392fd9d045e5ff2b304ce51f6cb08bce6e4ef2270beb2bf9b90e8f3f710380fd1df4be0b5077f1fc1b10df713781dc23f40e09c45ff2081d724fc4304ce5ff4bf26f0fa847f98e0d8464708bc56e1e7089ce3e81f25f0da85ff0d81f31dfd6f0989fafe1d8173fbfcef0989ebfd40e03c3fff470273f9fe4f04cef9f37f2630bfefff42e0fc3fff570273fdfe6f84c136fa9d30e8dffe200cb6d131c2a0affb9330d846c70933c2764316b894bb0cc02e0415e87ed100e298007342d0a702b029419cee370ba07f06987f06bb1f402c1934a1fbb502d0b900f37960d70268bfa02ddd5f14403c15605c04b15700b14fd085e6940710a7047d286f125c4ae03cc5e07202e72906fd099ca7180c24709e62003a170ca7dc4480dbba9e72f7c1280273a6c168c280fe05371098130c6e240ce8623086c0bc5e701361a0bd82b104e6b0829b0903ed15dc42e075d0601c61a05d825b09ccd704b71106f435b89dc01c47700761405f033c8e8994cf0dc0af0453e85ed8007c573087728b01f899e029ba272d00ff102ca5fc4800b63c5845d70f02d0d7204d79db006c67f032e56103b097c16b748f6ef03a81f7df066b08bc9f36584b78e0d783758481fe1314131ef8fea084f0e0f88237080f65057d297893729401e87df00ee52203b07301e69a203e08c0b6051fd07d77c18704de17177c4478a83f1b080f62856023e1a13cc09e059f50de30f89430d02f0294e366ca1506609382ad748f59b09df020fe0876101ec837d84978106704d87ebb288f16ec260cae8beca5bc6180e7bf9ff26801ea5f381736384ce0fd0001d88300ec8007f14a7094f0b0bda04f063f508e29807e1cfc4cb9a4e01702ef7f087e25f09e87e03702af0905bf13785d2af883c0eb3dc131c2835827f893f0ee0b6ffb8631b206db91807e9a80b8c0832f139509077c6aa20ae1807e24607c9580fee1808e24aa111e74fc4475c283b16502fa7802620407da2d01314102fcbf03be2401fe3e01bae6403b2502c281f648e0fe607caac166240a0807f42e514838a07389ba8487fb4f110eb443a288704056897a8487c7db84d0602b13604f12e0af341e03f8a704d83307fc5602ec5702ec8c03ed9f6849782803f00d09bc671cda2d7116e1e1b9b6261c88f31267130ec467893684077249b4253c94c1398487b23c97f040be89f3080fec63a21de1401f4bb42734e858e27cc281fe9ae8403810c32560fc9700dbe7401f495c4038105f262e241c884d139d090dfa9080315f02eca4037d35d195f0a06d12dd080fdb0dec6702c6771eb6550fc283715d0281719c87edd68770a0cf2406121a7434318ad0787ea3098db21f436838d604d8c204d8408dc708f62f01b64ec33125c0ce25c0a669d84702fa430262220dc791b88bd0d04e89bb090d3637710fa171db606b12a0bf1ab69b184f68d86e02fa6d026c8006bb99807e9b00596ad86e02fa5802ec8d86df12d0c712d00f346e632aa1c16725a6111ae29cc4744243bc9d984168f00d89998401bb9f9845689407b601c4f01a6292c45c42835f49a07e601e0ffc63623ee1e1393e4d38a89b0b0807757321e180fe2516110ed8dec462c2419d5d423810cb2596120eeafe338483babc8c70608c9f584e38103b259e25709e686205e160df5a4938f5a1865827b10a9f710cf5f38403fe39f10281f9d604c42509b0074e23a85f221ce86389570807fbe5ab8483fdf535c2c1febd8670a0ef25d6120ef6f5758483fdaf9870b0cf95101eeae656c2c365b7111e6e0f6c76026cb50be3eac401c2c36d7c4378bbc3c75ae0dc2ab0fd4949b8305e483a8486f835a9090df62169081797ad4278d06792d50817b695ac4e68b01b499fc07ba8920181f75625c1be25d1be811d4816101aec40b288c0f9044968a724b4b3aba06e4cb8104b259b110c74377916a1c10626bb101aec67b23ba1c15f2641b792988b061b9b84fe9bec059f410e49e8634988f735c41549888992f88c05b0cfc9818406192621d64942bf33102325ef233c94c178c25c0335f4af24f421cf83fa0142435b24a7122ed8f0e434c2057b929c4eb8e5a19e41b8e00f9233091765398b70c15e25a11f25a11fb92813d0df24e8ad8b7285f824097ae8426c9f7c9170a1af25d3840bfa9c7c897021164a82ae25c16fb870cec94d840b7e2ef909e1627b7d46b860ab93a03b49f0212ec48049f0e349f0e32ef4fde47ec245191f225c9071812034b46d814368d0f3024de0bc93820a8486f62ea84468d08382ca8403bea9a016a1a10f16f88406bd29684868e8170567100ee8704127c2c167d70e221c88ed0b606c53003270209e28005916801c5db035057308176c4ac1a3840bb6a650122ee848a1225cd091428770416f0a6b102ee853618a70c1071482ce1682bd71219e2e6c48b860330bef26dcde504f245cb0ab850f112ec4e5851b08178ebb7023e182fed52d243c90735df8ad2eb4830b7da72ec419757119b0bd750f112ee85c0ace2d05e7e182af4d2d271cd0c3d40b840b7632f522e1823d496508179ff2fb32e1425f4abd46d8ef5f27ecf76b08177c506a2de1825d4d95102eb447ea0dc2055b9d7a93b0dfbf45d8efdf265cf0eba977087cae6fea7d42832c531f10f8fcdfd446c285d822b58f70c086a68e12ee35d12376980bbebf08daaa08f4cd055b50d49a70413f8aae205cf0b945c30817628222f04345b00d0fec79d17cc28575ea55215cb035f5aa132ed8ff7abd091762917a430917628a7ad0cef526511bd53b4a78f950ff48b86037eafd44b8f8fdcf848bdbfe8570cb41fd2be142dfa8f71be1427c52bf0ae142ecd1a025e1822f6ca80917ec7043e8430d711988a51ad621dc6ba1ae4bb870ae8d6e2734c8a2d15d04dedf75ca712206fad3b806e1809f5ef214e141ccb0f43861609cb6ac31e1958f1e5fc15c88c5b26003b2f85c0ae86359389f6c437af64416fc62f642babf28db99c0b9e3d98b089cff9ded42e0dcee6c5742804e64bb1138273b0bfd21db8fe61367fb1312fa69760021c1966747101262ab2cb46d16dac601ddc842ac94c579ad102b64a1adb260931ddcef74c281314516ec7116e787401fccce261cb0b1593c1f8c43a06db28b088de707314816b6a7c1666521eec8e2f35bc08664c1566721aed0d0c7b31053642196d078bccf111afa737615a161fc92057b9e057bae2176cc427fcde29c7cf031d934a141afb22f111a7c5f16fa6e16e7e143dc967d85d0703e59e81b597c060b9e07f4dd2c3e6b05cf03c68f5918276a88c3b2db080de793dd4e683c0fb0f959b0f91acf234b68b02359181f66710e399e07d8dc2cf8028dc7be8fd02837b0dd59d0f318b45f99263c18df9519c283315e9947c4a00dcb407665d00f3c18f395552062e047ca40efcb30ae8018a50cfa4619e8a107db2e033f51067ec3837d94d5253ce83f650d080ffa4f19e85a19d82d17cebd0cfa4719d83917ceab0cec4e19d80f17daa60c6c4a19f65fb03b6560bbcbc01fba707e65a03765a03f2e9c4fd91042c3b6cad6130ec41265e027cbd027828f2b2b2362e00bcae0fc77c1f6f2c0f6ec0239ef82f1531ee8e7ae2d00c8390fe490e304faac9c20f0fd153949e07d9e3945e07d803987c079a2394de0dceb9c4b78a0873943b8d04e398fc0e7e0e4ca11783f760efa67ae12ddab93ab4ce0bd37b9aa04defb91ab4ee0bd0439883972299adb9d03a39ac3fc12e85fae23e1408c91037b9a83718d03b62f7703a141877237122ee84f6e0ce1e2f66f225cd09bdc58c2059b9083fe998371890bba91bb9d70515630f6c981bd71c18fe7c03ee5605ce2c2d82a771fe1823ee4c6132eb47b6e2211837e97c3f39c02df834dcb41fc9583d82906be3b3797f0f0fbc78918b4776e1ee1a23c9f00a02fc7a0efe7f01c703ec0ef507f4ac4c04ee5203eca41bc1cbb1a6a68e71cf49918d8d8dc4e220fdb16db03750364f1d37a42430cf9e771c22bc7f8b74d2c4c5780ba29007ed25d01750b006c959b867a8485e96a505f6361fa24c67fe96e61ae07750f0b732b308f77fa7390fcc53d8749e6b22a2cce0a591376266bcbdab18e7cee39b19a3c569e5f5495c778e7ceab4feedef79ca9cc75b4766f609c55adc2ab0e3f895729aa262a57aa527938ab94e2150b2a551cce0a92bc427e4185e12c9fd5ac915f73388bd7ae11ef538bd7a8c76b57af517b38ab7e32f7eb54f787b33a758df83fcc7d79605445f270f7bb6632936b663233b993c94c32e406420887c000020209971c862331a820020ac821775001590109b7b2de17ac822088172a1e782f2ab280bbabebeeaaab404074d703326fbeeaeef7debc997913f8fdf789814c4fbd7e55d5d555d5d5d5d5a2295b9c8a24641624f3cd48f0623e5fe0a7a27c94c7e5e74d451c4a4ce212a7a22464b52459a792196019479ce746321b8667055a084aa2496afeff06a7fa40438f1e1d3bfa7cb9b966b3200c1a38e0eafefdfa067af4e9d1a777afab7a76ecdeb17bb79aaed55daa3a77f255fa2a2bcacb4a4b8a3bf88b0a73bdb9de024f7e5e4e765666badbe5343bcc0ebb2d35253929d16a49104c82093e154b19a5d863f3609bc7467ebcceaaea2aa7b79a777aaabd35d51e6715fdadda4fffae220d4e9ec0d0df4ca4d569832f78f2f35b7004b75736e3807c18070e07e07f1c3879523e7cea140e3443d3860df2e159b30e37cb879b9b317c7db8391090af377f7d11911b377033f9bb1920dba07d79df8078f8ebc023f0ebf5f07ff070e011f8a739f0f523c14033ff3539924972d4c4f7c563206da9a82c509c8405521340401c16c8f94a34b64ee4398cc79143ee09660033d96c36c99a515a85e96d37bcc3e32fe2fc1267ea84837803679177df1e3c7fdbab787eb9ef1a7fe1d505e2b18b1578bcfc143778d51c6cd9fe80fccb2c140ab1f79aeee38ac87618365936a0a5782e4ad8c7712fe1b97bab4bc3302b5518e91cfa8dc1e068986d1acc19ecbb2ccc69fccde5602c1bb1370ecc4f0c06a6eeefe4c4b8da6efe8ffaacd50bed29c8bc8fe3f7a69047298c3c52bca43deb67cfc2f2ad89ecfc6a7d4fd2706cc5dde3bc7f9386e3667c752c0c798f784cc531aaff307d9be2d167dea8c19c43cb190c1f1fa6159f88336e617e9f4523e2c03cadf5138a3b6edb3598167c3c1626d84ae4571b931ee42405e5438f703b7df6c4ef43d8b3bf0f8933e65b555a6278724a1bdb525c644c8b0ea6ec0a60cae3c2bcabc15418c110ba549c418ea89c6af4d935dcf7f10aa106efee80075e16bfe22b80191d17e688065362044369d8a4d140e5f84a6880f194c833f0b958f9ac8eddc5d0e8d0736cec42cf29ef19496ab08a176061c995202c59eec46f28106fd069496040ad4982f85702731581b94bdea9c0ecd4608692b53ac0f8412b92336092e5ee4b3b194d0c4a81d9acc07c4c61561ac22c5460f65198558630db14984f28cc6a2318693facd40086d40104987b861e52600ee9603e3255d07e780ab366e8e30acce3ff177d7279bd1422b1d4f7a50c0546b2ac5bf38bc2c35f180fc19be914ea0730eb412fa683573320d02fcd968c059348ae8a46dc2ab38533f1182313be1989e2d8ba042c49a8919ca41a8786a5a6229495999a9e9a0e8fa7d8c87f76ab35bb14f3d402791d5e1e6c91bb06dc8c2262894c85a62a7f91b062193e02d648fef8b905cf4db94d7e8ed827f3d5f28eb52979a960984a7169edb6f21469bdbcfce2cf787cf07b2e5d7e4a3ce63a76e955fc6cf7f97d88a55af5c30fab2aa90cdc46fc3cb0934524851368bcf84084b48575ac4e46af9cbfeddbc191b23d2cc7c89ff01dad3ea2ca331f29cfb23d2ccf14d68fc272cd47cab56cd7cb358126e73835f9e6f53207b03af9a6b02feae43c1a5627e7a888c83936c113a45272942c03ac4ede69bfafe8e43eaa5fbddc43bf20f7a45f5abd364afe015627ff9413e774f380d7cf03e0afce86247c477635c18f527da344e409e49a413a49b5245451c773e01155128f08be4ab4d90473bae20e314f88d75ca1f3cc07fa8e3841dc27aaff13ec8490e27b99de84fe53c0d35f3e746f29b8f3152801619c3007bee5cd1c78b866504f66692a2998793d75c79020888d1613278ae3c46159814af2004ac0cd57f8447d00568cc487d5a692cd66b5e610fc9de0c3aa3fe0d6d9bc9db8bb444bb08e5b1e5cc11d6cf3c9951b5bf1fca1e2b1a0bce577796d104f961fe27a9113f44c8e4d6f523dd18be9097e9191ac03cc360de6b450640c43e7502faa37481e401bf0c88632612dd43dd0d58c79817aa83c475600a2484b2a039530288d12565c55af27073cf6343b3c97ea3159dda555364f6797334d32397339f847f2167a3a83c75fe4f55457b15fbcabb9e1fffbf5fedb476f9934f79b9df2216c5ebd78f5edf28f1726df79fbf45fc563a79ebefbb1cc14e1ba876f9dffcaf44b378f99b4e8b39bc78f9c0238531ca99fd257f135a651ba781d5dabe51e840e1dcc4cea8ff03a7f64b53c4f0f23b5a2cf626052c8be18d5437d4b897ded17fa8ffc770623ff9dce6c9e9c2f919a018670ac0ccd7fc18a4509d70edd9b0a025604fce3248e9f038b295190c4a926cc712a0b05013722cac1ac805f0184655cbb9054a0ca4a8a7c84e5f0ca4c4f795502ac0f1cd55dba5645f11c64aac0e9c4319ceffcd1496e5598f7c17bfbacc1bf47f25f281efcc233114320fc6571a7b66331e34065a72f95c988cf304b1a4267c5cde277607f7a06ba218e87958dd80cb4f1a2b00cf13c6e028a2612da5093844939ae61186566b89db694a4c40413cac13926abab542cf071d55decbeaace82cbed292af21600712e20a5c62349026f7f4f7eff8583b8c73bbbb07daf4bfec8b9af79cf8993cf2edfefc2d5b6c7e4d6b40378ec4f3fe3710796b63ebd708d2cb7fe7469cda27b2f6c65f849b3a50741678d0a0c4fc6984bb170802308bb6812055333329165f53232d3458e9f06b2afa20cc6b2c9aca20c23919795e176396c495640db8ffd091168bbed9ece6e27415c72dada21e0c8f66c3c744220bdcc39a8773b748cc656db295e28e928cfd5d303fc6f9027127e833c0fa632ff007e342483ac62b042b222cf744ca84e18acaccddae8dcc1bab91305033e6fcf3830db3598167cf6b2fd6c32ea87e0acc2806f4a71d6f0b26bb887951607fdf61337836fe34125e8dac08824f065900373a6345055f91886508021e488be6a3663499456c1587302e6a692ed5052f81d4690e7c52618d0492228af221f74e5f1da7d697618baec52b1a6481dba9a2a938b489d1f6b03e62df083eba48c229e3fe28977c8e00deadff3d0d055cf11019c209fe850aa8ddba131c37ba5e04277fa9e13435fff752c9ed44606d1bafffbdead4f2d1ad0769b998e9eed55cece37f3309c6b3fa673671cf06e9d3677448113440e6c0e0f742dd3660ca583cae4246c38777067c1ee4ce300675f91dfe3021aec44011448264fd7ae3eee8b7771f7170ecaefbeb34b3eb717f04d7b5e9139b7fcb1ed31ec10bf3b20ffe9a79fe55d3079762e5a8339226c0bff70612bf36794f90df37d30b5af649f601ae8410bd8d70e8142821b515ad45668ce2546649e081cb2608b08287ac0fa295862553f719b82ffe56c5fe3fe7bf6c8afc8fd3f3ef9d597278e8ac7f6cbfbbfff417e7e3f367d7fe9e27f984d27bab715dee940d9680d53b9b9126852e0d31cd158d50edddb11a0f21428a1390e1810c08184707300501440a89a89f1bb3e461fd707c05dcece74a5010e0e4f519529ac8c15e62b6a58af7daf5188fb57f0bf44f7320aa9ce5589a4eaf62b4628d3ade2343a4f46b3b98456c5d87206b35d8369c1dd6261602d388dda3c15e6e698753ad8453d0cd8c58f0d600ac230a0287f201550697baf88fe37a2977f1fac3c3b5879368de47e519b3a9aa41f5817fc0ba934267cc3da499fbc2cbe176e97bc4abb9fb523e001d96d80b942ecceadf09c155506ca88b616885f06fe5863d81f933075c76845742bf5c24cd62ce2a5685ed86afedb602dd71c6ce60e12976bfbeff29aa08697702be57d238b79a1a762f45834cc693ce57230c09b27e3c0dca7c16c006d4861b8689849dabb5ad12b71fad9a4f5b319bd1b0766bb06d382c7c6c2c8238547e87836529eef2027620d68d96440cb9c289e9c0d7d168796a7b57e4246bc951bc8f86a383c402a86aacfd2f8087dd6da805e35ee3f0c6379cd0846ee15ee9f8ecb4e2ab35827b3abe55a3d8c740e2da1730247cc898630cfa92db345f03e6a1e46bcb3058f8bed2f8ac75b41df188fe14a1d5e0b0d61eed6f1a914edbc1c9fac655700531e17e65d0da6c20886d0aed245626a4476341ed835dcc30a07d625a17ec2ad60f31dc88db2d0ba0359d844b66492409357c2921373b39270024a58956ce5c4442c994469aa05132dcd636a81c0f2379a9905ca82551f87b99557fc407d203b0d745666469a3bcded72123d6f53ff4bb1e681bfe0b579c053a8727a79d025e4c7e480059dc3e1b5e17e353f718f767da2eb233fdc8c73e43fcee0a4e0be9af537cb7fb5cc98fffaebe2b14387145df3ba508a6f96b70737e005f21aaad7481d8b319a5ee3c9ca1a7c18559b018e8a8a1b87a2f51ab679aa3dca8f30a62d8b3b006aad393884ac8b83a0f1f182a03a56d45f6fa4f389d4233907eff3a3465a4b9c44f916d0281f8e88bb901a26e7c50b146e058b8c5c7a43817a43170f13689ca191d6e3962c77d1f802c691b1b7390c869c5fd4e220d8303ed7486a976af18f6898a50a4c8a2ece170df3800253a68b77e860420f90fc642983e23c90d2bf2e3427f48b82f52f1afd57caa768fe5eb91db912fddf8e6e576ce204c0310115078a626da208a23e8e14440280041bdd62cad459c3d5fcf1e024ae29f830b184d7ff1e24278c7068bf5c47fbb4a3aa4047e84a20d784c0728927d101612a8d08307f0f1844bceb26715801f4ed2890c0abe6ab890b5dadbd23d55350d7d93fb05a7d95bc65bcdcf883a9b8935443df394c7e5ba17502b5516b143d591b432b39b7514a69ad08940265bcb0529b2d989e3f6574637a9b954ab094a99b2642695b19f778f061ae894d91477e27e13c650dfb10f8e1f9a877a027f8df122cd2b5157ad422d6a4ae08b3b374ae783ece37c75bc6dae9a2a2da43dc443eeb33f99dbd2fe29eefecc4a97b9cf287f94f2c79f68b13fb1f3e28c887b8194fc95fa5bd8cc79ebd80af3bd8fccf4dd31785506bab2cefbceffb57de91ffb34df1c7258eaeffd651dddb9fdb2d1f65bc928f2abc223033a5cda8148d098c4a01bd996a55d7bc665130376b8b5d33387566d3d4a8456f824aa2bfa8d057909f9d99ee4eb32713324b71a925824c97e1bad798e2ebf70cc9c70326f44d2f730decdd1ee5651d30a7ac7e1f886181ba267988ceb175cadab5c6705dfa109d3feb9438f1757160b66b302df87b83b56b01910d06437de01f0d71d81417070d06fcc5dfe2c04cd2605a0d645f95cf02b4ec853c2c8824ee940146d17f39592559179388312c6d07d2641ac7c09560477dc08d516e4e847c17e08284cbc9b7cdcb2773dcef87e463fba205fce4c1070e98c8307f54689ff28291883fbde1fbb6eff035373c383142c6b75d56c6cbd11f03299a8c978091e715ee545ea9b85b542e555dc1130909e3d86316955b5918d1bc86c8a9528ecbadff87a912c53ca3b912878946b325cccd2859dd7605f365db15cc976d57305fb6c5992fdbae60be6cbb82f9b22dee7c216be4dba94fe50ff8e0b3c063612a39093cb64e8261e5c7f1066b44edcf6adc895b833bcb47830bc0323ec58dbf58c12d0eae64be3fe917de4d6eb9932c0fecd77c00f1768af7a30a7f0b8d6c7e04cca6b830db35981665ef1c47aded351c28cc29a33505f4739f06b341c93988f4cf3b46f4b3195ff3fb354a3fd7503e72d4bf2ba671173789508158f3a245e090554453817d1cb67253cd5892c6d6f1ea1e01b8ce6911be7312f8ced8e95578ebad56392d827b20152f205c968f2e5a843bab3ce7d6081feeb9f40d61b990bd079be5dfc8cf9e27c8b8ca75745cd35075a033987b8e5c5b46cc1ac29c80a78a98e7f3491c8a1c7820276c24a958a2ce09782726534e2956bd13ed0ff827fcccce1d065403169f28e3aeba28dcd7c1954c007e7f497e9bf1ecb064a7b18b47691ec84052754f69efa4c985c93a8054a264726802ef1f25a1f2400902370a8bf47e39a1d1247182904fd9e6a17b5e492889f1cb6cca067e7974389a5e0fbe40d9441104d7e55207c21c861a7b4fe8ac7939bc2703ddcf545f3e6189a4b084ae73eaa9d29acca91661e85e1fc0f98ce0388e69b8c98a3dc8023b63e205de243447814743d653d3e172da53692a97d9248902cac019cc74a0eaea305169ea48b89074c345f994c6ffaae5b36e5b8c3b61f9af6938f5d73b825b80ceaddc2d6d9e1577ddb5821b1edcf7bbfc9326e3d4ef7e54f5d7a59fa9bffee8e5d635d27fe9bae6d1f6d635a604ba8e78b4bd758d790183696f5d63fea302d3cebac67ca702d3cebac6fcb00213675d43713e44f7711f25f71d68f90b38327fc1f439ddbf7d94d422d2f66d7178df96ac8fa497e9fae8d1cbad8fae88dfd1e344f69075fca77bd3b7e9c681d38f836cd78f0385bd5b371e1c8ed8c7d68f07812575c98cf34a0056372e045674c5cb2f0158ddf8d07edbe2e59900ac6e9c68bf99f1f24d8036dd78d17ebbc6cb3b0158ddb851d86171f24f56cb769d8d22fbeeadaa2ec22fc178f12823e0e2b0b2826351051ef136deea2ea5c9962fc99f90e591784c1b3ffe57aaf3c84d4b267484dce20172426a746ca636e608b331f2e3d1362644eaed6fa5b12406734656e287badc37525febefacffb14091b5dfb705c80c32b4b780e628858ec8b5dc124acf1116fb0ae546dbbb10c9d77989da5606732634c4c8b672637430a791351a2644ee65381086b16c0c0d8e8121b53796d0589c864f0c0cb9dfa21ff551184c6ba8310686d4ea5848fd2df6aecda15b62704e9147e2d32aede06fec38cac684dc11f72ef513d8b32da14b97a56593012d24b7bdbb8e2767e5f93163486a93aca0b15bd64f283434064fa24b3ed7bd6b6b2876bf7189dc031f098f23e07c31c66f690efdcedd42740539c5c2c68cc82ce88e23aacee1bb519d73a43d9d7325b2497421df9deaa123edd9017e189dcf47dab303c22106d39e1d10fea9c0b4630784f7149876ec80f08d02d38e1d1030d52b47dab303423ad52747e2da812b90cf2b927352a348a6f6e4c8e5ecc9958c6db44c5c7eac41f70d21b5b2e87aa03850447c2eae117c97b17564b732eeae110b1ad138d6102cca97f8abe44b580cf2a782c1b60e418a0bed97befbb412c79b1e23671486ea40067326343346072af82930a003c745e8403444aed57d4f74cef7317387e1b24d833983ec3173301ae6343a763918cb46648b03b35287cf777160266930adc81f076693f6aecda8732c8c3c927f49a59dec4d91db1ab567b76bcfb6a0b72e4bcba6585a42ff88e2c9d9506fe331a43af0b4b27fe5b8ecbbb6a2770c68e9a11f47c0f99d98712471f75e542f9dc62fc6d74be228aa074e2b79b1867a493acc60c83d73f1f492f4ad02d3185f2f491f2a3057c7d74bd2f70acce4f87a4912a85e3a4d6a5ac5d34b5236d54ba7b9adc67ae9ca64e6f2b2172275cb3fa67ae9b4a697ae8ab30f7015d54ba7e97d8cf1f4923a8725f2ce2bd10da097ae0e9d158a681e5e69a003c23cc763ae19294b2b345950e3b0c9491633aca46cd826b290523589adaa2ba83481abf95efe1fee34adbefe665c21ff96f6f33fc74d9c7eebad3304d7a5f3fffa99e107ef120b887cd2dbbb498ce2c518be117c884fafc058fbe136742fd344f7aa672e149c3989c0447f56622feb69fe6551c00b880b02acd26b310dbe083c074b4672a51a4994b4bb809c0c1a7ae1bb76ad818530fc6f22e117b1d3ad43f04c3c2ff839d74bde26d7bf2b1e93a7c9bb876d1d8f9f0d2e6edbcfddfd5779ac929fb09ecc2772a3388d35bda1ad39d6535a5394580b67186bd1c148a7f1db86b116ad7f1a6b3960b01f3c4f0f23b5e2f44818e009916b92f3904cf65412b0c8d1046d51e044120d60bb91f9753426e0a1fb35c928d96657a3016cf3a28af1c76bc35fcab772ef3c839fc6b704cf71a5c09f3ecf08a72e061fe726054b833cb72478b7129310bf2563496e62a0b18a326d7cde14ff8bec647c6ca94909665e529270c7b2245c1ac781efedd936c19a4ec7a70a77f5b94d4592491b2207fe71364e5c7343affa2af9416eaadc220f781156ea7770c9f38b467d919fd7455edff6776ee8117991ca6b2a23295a2e474fc04d4479816c96be0136f97a907e453a4424dab4977b9c2422779778ec52a92e57a3271dbb0cc58e990cc6ae80bc83c150d918187e56ca51dbad95e4e64e65bf5a83a7637d55cc3aa38dc010bd429ff53318eaf74c54f3d828ac9604a0e49feafa055df488810cf58a78f746b42e263781dc03b18ececd8c51c44798ebfe4ad1415f693a88dc2b720f8389ccb9911ba4be920f297873ef09aba82d6d21371cb0f190c85ea78fc44bf3d24c7c78ca8a02cfaba3e243be4c5ba6ba8be8c8e5dcbdb91a0789e67481f99bcc99780f5fc1f973392748c8f19f528a8a6db60e4529e7f009f9cfa288336a3adb7f9543976c9dba6572a200d232ba72fb7323473cb7bd23f7ecc50aee8d6e7bde6fb8f1c35dd5c1bedc1b554f1cb971fcdbcf740bf66563269da3e3ed63e3cd3d6e349f0166bb0a6369e1361acd6742a70e66b3c1581c36fd498521b13c7129d2faa732ecbbfc67659e6d049eba902fe0b14b9ca1167421972d5dd582d8e5721715d1e8240636ba5c848da3f1c9b2864e662bee263f238f2e1e38b8c29c089c4b1efcdcbc5bbf1ccc7d047c7bb6ffb2fb26adfe77bfe0b5aa5edb487c335cc67c336c31d47d1b293fcb14ddf7abd1fc21f833183a7f7e4206cf826eed7ad9fecfc485d9aef5d382ff63a87f351cd87e83a1fed5c190fd00a3f915d1cf46dc3d727eb17d6f3a5e1ed431509e9ec8119d8c788405c4d72ae1129e1f476226c26424084dc2b0325bbaa34084a582b6e96d30825ea7ba056e389426fd86b8f1a0ce97df464aec7b1be0e7459d0395e9491c26277b30d99ce76b051a8e25588ed36fcbfbd26d196c5b5e097c577b55b43c7a64ab088efc468264b18a98fcbe0e5f51c3f2261d621162b8e717826684dce706b26c2287c0d811c59e5f47a4df83860152a9822993e48476a15a03d378b064a23e80b8517e3fd15c317860893c467e0677b39a3b3696e1937834b7bbdfbf574fba6f59ffe0687871f5e02f6f9df7dc602e5a26bb29f2961347de36a93096cdb8571c98495a3fadb8531c98fbb47e36a079067b2b87a51cf55df42c5e2f92fb641d40aa6e1af547f5463714f9b94cd5dda6e354779731dd2d6530dd2d25d0dc58b21ff6b1f81d385459749741dbd7a519af4d8a0f694bc5c8ed4ccdb2652598500a4e91223773690a2bcf52570b24702d79e711f9c88b2fe29e47dec53d5e7c517ef7dd3d9f7fbe67f7f1e35a86fa0179d7cf3fcbcf1cc029c11f2fc8a11fcfcbe17ce18f297ffa2afcd91e73f68ac1ac54614047396272e71a426f8a1f4ba90c06f4705ff4b046ef71e931948b4ad0f4a17b73e96e078f048917a62149c24d641a4cac33c3a25e4bd6c80af83410b2eea7702806ac3e90919f8751912faf24bf24dd9de6b025279a502ece8ddcfaaeead43997abea4c7d70c9e46a8777a2503570e8ec4999d872dbf8f1538db82899a5cc83ef4c99244c96ff7320929d1a9fb6697c3a83fb18f02912e634872e0703faaf771c98495a3fad30ff8d613669fd6cc68d97c5e70b6c8a33fe617c3619e1238f2472ad8dff647293b1daaee289fcac5d872fdf0e2e67d1f438b83cade112c201639ac8f96c05e61c7a20e60c77148cb5083be3bc6bbbd64f0b3e7fd977b5e20bc6fd909892027321debbcc9f6bf8f854183e6e3fd60675ccdb79d76b463060a7b5b1a2745d88c9258f1ef3ad2a5d383e3ea5b8dfe5f0b1965d014c795c987735980a231842978a333d17de5bc961bd10f74c35d54ff49901edce473d4cbc79ad8389cbafe3548f0e88af478106d0975a3fc663f3a69e4ea66b75b8c7cc29721e04b3f360b5a1b3d269b03f7edc97dc91a18b8f449ee31d0a7067485c0be0f2e2edf785ce9a90d2579778fb7ca1b3e65b190cb947da787f0f60362930efc5dbd703983b149867e3ede701cc5605e643e37d3cf920e10739a7adc8f53a797d28f2a436afb3d12e9443ce5b6aab7fc55a77a93361f5bc4f35b8486e8cb232dd39e9394e872d95596cb339d662639a4524619242e48ab5d9c1d7b9df5c1fed78e0633c65c747aea0d9f5718cf5e69b0e7ff861dbb90f0f1ffef0ff3096d13270c5369f3e731b8afb99f6715b441fbc162f03db0f86e0459a9b9a8516b0133e1e62d8455e982a612d3335811ccbd56582972389e339694e023609a2689a431e3145e6b292433f5a227896c3819123cb91e94ad3cad298901ddb49eea3471d83f0a1126c6386bf8af71c97dfdcbb0ff739296c08d62a477cd31f7eebeb7fbc76100ffbe65b3cfca092078e4dfc3b677efbe50c52cf5409ffa467a29d341208cb0e587f902c702d935759313a1d2949e47c74914762d191ce2e97720ad4163e723be04fe7962effe919f9e7bfaf5db56adddfc4632bfebd69f33f97cb19dc97eb67cdfe831607f9279df30b9435e042a3b34600b35d85d1cee06a30803bb997f03f807b2a4876af408f9c6c3b2ff089091c16ac16e02faf65e7906b6d0835f9941a0fa1262b23dd050fa6967824938e1a93dbe427146137230828abf1afa354cd99d178f7ac6113e4ffe2c0ccc0aab57ffbbb37ef064adedabf06368fd96d9733f84f77f59b33fb0fb249bc5f3b3b7613e0e7048f71323b3be681c9c683cccc4122a02662901d053796d3c281cc142830e42c6b1ca0fa00b91b231b4870229083a22ab335533ba1ab8e8ac1b1b025eae8c89f9063616c8ce8b1307598c8b130f9001b2a6d1ce89a608196c3d242e2ed7801de6ba427a99f7c37d5390ee4437303893e1727f2f614d03b5cedd0bd16e0420102ea447e0e2d1541ceba29098e3015264baadfec2540c088e676a0ea03305dc84165671a55560eec30c52e2f4c0e8f5fe23deeae614719863552672d9d7152fef7e225e7b138a3ba3b759477579547e8ac77e5cf27cb17eeefc4a5dddbfbd545cc51b6b275815c27dd4973b8cbd0032c0bca9e8b253e09060ffc7b8e941a106ab368a310d958cfc00b6059c03799048ee7d9c2806b82819e4456d4783250dd44ce0b1611454d57107c138a0f581f70167810ea50e4292b28039cf23b14fabc0956928dce4e053b256fbecde605192928a20751bb762529a255d5989cdee4586ea8f8a7ee035d65eec004799bb5e6e4d67bbedd3971d2ae6f566fff4b8d55bef7cd175e7975cfbbef8bc77e7fa953b1c09fb2c32273f4f435733fc3e94f3c865d9fccbd67eadf2e15e3d47f7c89edf27fff7d5abea49ddf74d19c342789469bc9dc546b53e94efe4b5a812aa7233599a6a7b93c2616a8ea8cc824a5c1685b55beaa7364ecbea719f792f7c8dffcf8776c5fbd16f48efcebdfefffa26bf0552e2d7896b7fe6bf61de19c2017d53dcd8aeeb9d3e0ec5401c193c1d0f8d356a3672d9bd061c33392fafecf865a63ec1183795aeb27a4ec1fc6f6b35d8369c1b30dcf5a6a785298b506e7280186ae599a95b8f15a1637462768dc5885d51c2d25aea5eb1760cf47f60b56e25e799398654a466ed0bd056850e06a8c45be20931340b8b160c1080bb56e9793e7872462349823f1a255f01899d0605c00649c72c655c0c30b4085a5a54b52762936312d0c03ccfb1d3473b3b3bba6b086af72c0486398bf7efe70d553cfc368f79677cbe7df9ef7ee3df2516e4087c25cf9b0a7f1f0546ff1df70b717c64b8f7e57f6f37374fcb1dcb6c5cedf163c2b1ee3570e9b712988df15e55e9e97efeea1c9e42b5447e7a07e813e30c5b02dd96a163881ab25098712169a459e838f346e2d21d354046dd238988642232cec85e1a06aed76bb3bdf2ce5963a3c8240cd484d158f3d7e93d7e127f12e8f8b164858cdf5c0293869c5b4318bfef22f2cca3f2f5df265ebd3f20e927f88f99fe72e947f158fe1b6639bdfeb31ef69f988bc63f76e7cf577c113bc1f9f68ba83e24b6a3277a5fb7619e8c61780b758cdc8cf9680ab18f1189173e84a9a8159c939ce026f855c643e4ec24a4e722c4c7d003acf70d3221b369872365b024d4fa689b30613efe92d5b62a7debd7fe73a7ccb1d31987d188d099d16be073d5942cf9c0b221605903062e1b86530fd15ad46f61fc3f51a72b333335c696649e051092ea1ca3ddfc78e9a136deef7171581d9230a4c391540b4bbdb4d0a5408dc2e30746f48b8d8fce4e2455b562f7ae2b5132dc1c79efce50f9cfc8579cd9c79cbef6b5cbdf4c3f9f267ae5f5b67cf9e36a66e546e71c591c7567f386bf607778d9fdc34f4da516e4fceccdd4b3ffa99ce7f8a3f9ddbea998a353131ba2818cb46f47e2c8cdc40f8c060e879d36aa3fe41bf183d5ba07f1674d31addb3dbb5675bf04283677b849fa530cb63e2d5ac9f936aff563fee14ee9fae59d9d99f7cf44c4cec91f6afe24075cd72a26b145c8cf7a8149900ff621d8a95110e836cd09a1e98d4f4c0589591889a1e1dfc855eb7d36e03ff342c23442a6a6a54936ff2f4e6aa1417cf24495a7d0c81db2cff287f36ffc3a5ab1b3734cf9bb3c62c7fc1fde197271f0bb69c78ed8945abb72c5afca419174bf21bae9f3f5aba7b668ec73deadaa14d93c7dff5c1ec591fae7eec484571eea8ba31d366cf6efd558b412f86f9994df0074581dc265254a1961c901378ae39ec58b30237a2b6eb998db20b0a3c1dbcec4c0071e59cb82bc158f0c00cec5cddc5ebadc69e02a76df58fffe6ee97d76ff96685fcb9fccb071f84427b717779dd0ec1f7f9dfcecbc3d3aedebbfec4b9ff7e7a7c1f5eb7fdd25b6c0f584ca435213d815c8158d7086792e65692329022ad2c401716b6a1c29b7277f9a8f09760f05229b9c198e68236907e607c772872db573baf9948e5768722b77f8991bda1605375cf82dc6ed43dbb5d7bb605af3278b647f8590a734f6cee0ad82c1d0cd8ac330630bd22fad9884e45efc5a06980cf52ba5f3e8c79ec19226855f050e6d05d99484f3d53f98e6b8ef9b23e90c436d33dc4d5d2bc73a7ea964ffbe8243f877078c51aea7f532e2f2685a430a99b255ae978158117cc61627a303d86887023193f848787078d542b55060d7fc25f15316a30f6721d1dfb54726e2119d04d01fdcfd5ea32d1e85c12612e3591b99464a5a9f33c4ac5a924528fc15564b968d469764afc32798bdc8d4847f781fece01b90ef712870683175feed8c1f4959dce81a1a14a31517a1cded9f4624a22e6611503362a9194ce6047a94db46a0ad91fd08e432be5af72e8c9e978dfd707c8263eacda688282dd6ccd2e75d33396f470b487875ff9cf703fb91bdf347ecdf893f2a1bbe4a3af7ec6b5722f073ffb2c287fda36e19ff2b0f019e344baaed9a19c6338238ea1e74d7c018ff24edd26064629c9d60449242b0c251186ee5f85336140959c7b453e7b3feeb46bddda5db8f30ef9acf39eff3dcebfd736eace5dbbeee4f7b4757ffc7ff7a8ef9238e93194853a052adc2040c40bc6c24add6b45f5b50e7b2a7b7116ce92625faced054423f06a26b6340c8f4122f3e03b0d3759da2e325488af47e8a67377a7120f74c7ee3b45c19cc6a72e0763d9885d7160eed36036a059b1fb571466a5f6ae73e84c9c7e266930adb82c0ecc26ed5d9b0dce7c31989f180cadff7a87214fbe40ff30d8671b49e4457dd67a033e6bf4ac65533c3ed038fb4e25a63f27262f93c19cd260ce5c01cc4f5700733e1e8c8edeb3a87f9c71795aeb2784d30df6ccfb8579c2c697e9604ebf1ea9d5c3c0f89e33dc33d7f7b31167c6d6cb88a2eb023a678cb3f9b806f3a32a277ce41a4affae16fc412c3e5163ba157f6034a612476176b537472260e2cc353d4c3bef5aa9f5633847e41e44c768fdc4d085b8d0afd04f26dd2fcf23d6c1621279de0cda2781475325166b484850cb3f913be9d3dd346d04fe4bf3d12a83d8e905e543cb3f5557471cb063fa49ca7ce201f9cc4b2fcb67eedfb70f77e66ea1e7ecb6ee5abb6e273f62cf36d042a09db6ede1ee0c2e233f7b96112d155bab51c2e1149670a656224a4ca7995ab0be72b8eceeaef61a8707733d83bfe06bcff9ae292a1a50f01d1e2973e2b160a759f2c56ddbb1309bfbe462058aa8458ddf5778783186875acd6106137bde91e169ce063c7349fe52668ac4f38029d83096c0a41df8cc45b9b6f4749abf44b175b9c13b75847f21b5268bfc9264e2f19bf22c5cb7dbedb7a795641cc4bd5ec82849b3fbddbbf130f936f98977d3f25393735d478026efd4d3b7df7e7a2af765d03be5fb3973be9fc27d79b182bb3872fff593f68f0e4a8c46733695a58fd83ce286c7d21809239de1465c16e6346f8b03739ff6ae0d7857cc7c6430db3598161e19f19cf05307c3c5f0bc8adcf9073c7713ffc891046b76c30c273772dbd3ed34c309638f9bb1ba86a432aabcaee2dc72069efc7897de39b9812e4fe1f1720e97226ffda44b4d4e4eb7ea13dc45eed4c5114b7b5db56cc4c560a7b620ee36fcc69aae370d97df67b693e241e939a6c8c79f63e86130f7693046391b55f2612981e6ce1d53f22547b0fee511747eaaedd7f0c7c2efa5becb316daeeca43eab37900fece08d660bb8a2e9763a5b6c3a01c436ae3e780adfd4965de9729667fd17df18fc27d7917f4cee5875438f9e3774c69fb635043f8577744548ea207e0bce57cf8085a46e722247dd3a920591c85ea6bac5a92c4eab73865f703b5379b2baf0e02adc9b63f99ca028bae26178850d3b7bef3c34e1ea6bc697caebe5cf40b417e14fa65c2f78bf4f2fec1f7c29f83ad72f5c8f772795c3538a8e3d6924877a18b01dce3830f769301bd06d46b20a3093b477b5e2d238fd6cd7fa69c1ef5e0e1fd0f92e433db393cabcdacf473136289aaeadf8fd38ef5aa9bdeb1c3a1d753e9d433680d947e347e9a86ba0ca050a8ba4e026a8ba1ff3e86645f72b0b53078b071187db6eb350a5cfae46f05457f11ed0611e5ef4527912f7c9dfc93fc99fcae7e40f4fbd846fda05530bdff8823ce195ec7297b34cf8e34372e7e0a75c477cf421dc55fe90fc3cd4b9a97b8f2615772ad3a7d4dc77d33292fb0e76f4443bb9ef5732965a2d6fe8eb6cfc330b097e06c32f8f7f1e21a14481b933fe590373033947804f7107e39c2360386fd270de6c90a37805f2276f8639d99b9c230098adca0ef00ce3730457c64bf0693539a4e75d1ea6fa85dc31fc358d915606ca68c811540c574b97a36afd45be9164023263e744ce01b60154f15663503364370a562958228976b006be9d9b5838ba6cd07d83e40c6166f039fff8cadaadb5f8c48bfc98aaa9553c0ebed4f64acdad35022635a4e8bba9dcffa8ccf92d31bc6230db5518983f2be3c068fd5836a1e39785d9680423f720bcd0bd6b45cc5c9d25cfd3c348ade8db181b364baea33ccd273b976998e31348f45649ab146a2947d9710cb5146444d523e06f647aa5c788d3a4c600f737925cd9f68e31cfc3d99531dc97d7d1b44a952f2a3d6087e6a0b722da25da8ed16cb9563843eb14f70bf449069a5212c01372035de918c8d01345e989083cb8d2c866b75942993893061e0a2a041af122f4e40a34f62009b5135b962cb8fbe129b3b96f8399c294a07562cb82e9d37b0feb9f5727d7f6b961d60d7d9e112a7e7fe6d2f3399367dd18705e48b281cebb3a745a28146680975b8e160dddeb2616cb67b7f102cea6c190acf04712aaab6720e9e46000d95d6bac936886042faac55ab2c35fd1cc5cf6bda8ee493a3df918e5977bcab3325d692949280fe7b15d491aaa263149252859d8d5478392364fb55792fc641c9339169ec42f3d72fc8ec3b76e583e61f4b85bec726b29c6afdef1c51af91b4bf163fe692bed23c77bae9dd2e8daf5d4d2f5fd2cc97935e2a06143bb56b43c52fbf43dc1941dc36ef87c51fdc224478a9038b07fdffef4ac0cf040f2c2185ea2f1b7d34ace276bcf53db2d9bd1b670bbe946b5ddda01ddcfda41fec3f07e064fe78127a6b675741fc56a1f51eda323da476aed25fa760d77c9b2693e326cdfa86b1fa3f52f594b17221dee2a7c118137c2dc0047c95ab6d0b8bd3ca27d94d65eb1d01047e9ece3faf62c0df70d9feafbc9d5dacf1dd3c3fbb4716ac1fe304dc20cd6aea3868b19875cedd9565c6c88db99054638135f430f5fa5e116ba43072ffea0c9562bb90996e2365618a7e206e37923d753d7cf6eadffbde4749b41fb16744ac79337b47e0ad476d2bf06ef67f0faf7045bc3bc2177c9a07febde63d3e83e3794e5c234877e12ae17e646e8896c2c20a21c30d313f091573faa7a42a71d1aeb54cd3089a37a82e7eb75da21e2ebb87a02d322eb12d103ca3e854896d83461de59d5b5abbb00bee8cdb1bd0daef591cf17a87ac2861d257288e8099c4df5c42a07d313c2dc484551be91280aee42b4a2d08d27f04d52ce27b5ab23a26518f1a45dba04fab61c75437dd0fea17b0b804d694e3008a92960100a7d9c24966224919c88d8e6049a15411ef1593036935af7e2542bac63f826e26234b2bb449a4c89aa36ae340643612812c7083f511fc8c3a8f7553dba77edd2b1a2d85f909f9b43763d93ac607cca71795258555755e915b59b6d333a9d6cf751191558483ad49c92aed56a5adcfbcf9e5af7cd9d6f4f1c3d76baa2bcff39b5ef733337b6ae0df2e2fa59c3e7646057817ce9cf7ff83c50f3cfe79f9db5a871c8b4bbb184ff2a2dba79fa3250ebcb1fbc66a2a2d29b7bf55fd2f6c6e8b56bfaf7756e7fb961f49849f8d7ebfa0fb87a513d4e9ab162953666d2253207b93c3607f1b1703b99cb4a3b3d01abb69331a6ed1c1a196a15ee853173a102f4e2d0bd99c07e4b2216b19d594856b34769e1e95c201f38f6a1be9e3d91418b95912cf84625ab9097228afee4e800a8e50ce71ed2a1f4c0d4a8af534b9e19c1903a3f24473137db5d905e4072e4124cc8855dac04224b67a19bc1ec10bd3799abd1e5c773e9cd47172efd6449c3b2ba342b2e914f263a872fe36e5fba64eefcc54b1c2b317ee50d72dd5a43d9a14b8fed2f9fd8ebc24bdbb71f7c65f3e6439467944794975ec586dea66bcf53db617e7c126e27b682b5830dfd8cb583ce0ec3fb193cd5ddd7c5d8d0e83e8ad53ea2da4747b48fd4da4bf4ed61dcc1ffdd63d8be51d7be4ed77f29daa7c3ddabe14ee1af10f732b58fa8f6f288f6515a7b85be5d7b27d8d0bf225d7b96da6ed960d2b5137ba7b4d34b3835789f466b0b6e0cd344ec0469d7d1c2c5d092ab3ddb8aaf37948933e83943be6e8d80afd2da437a783a7fbd8a0d7d5bc16dacf09a8a1bb56d8feafad9adf5b397d4da3168df42cebd6af8bfa1f553a0b6075bc3b4d3fbd63275fdd8347ccea13b151bd92abc4c63c605e84e454f58b008ce33f3a4950f8a7dcca4739eee322af91daa62c0aa62a0735eff3d5d1b44ce79fd944f4d26c5bd7453bec8efa59b9f5574879fe4fb514f5a9bf23f4d5836dc992c7f81cb12d2ea96372e39baf88ea35fce5bbc68fedca5cb1cbd2794ef178f053f2d6b083487d01bafc8a195170e6ddef4eac1eddb5fa27cc08c5ee0433f9af7303db498ab64b2c1552a31159527e9c887d66bba5382851b4979cc523f80ba5479520094aadbafb0aa6982a550a37220089b54c614190151ee441f1dcacc003f2237c397e9b3a7b2e267281da72744f0c779790ef193831fc6e5d137f201632631fa0f8a5f230f58fc871881f624cc73c9e02c39153ed0fcc7c8462c0a11fc207ed1448dd47a637e440319f2c35b801118f6726f7956863d35d102fcf0604f043fba8095d02a625669c921918c393771e970678afcd5abfb2704dce5ce81bdc5b4ba658d4b8f2e5978f46f0b962cbe63deb2e5c09db2e78527fef8885207f37fa513fb2c6f7bf5a5d0ca7387366d7cf5e0b66d4c8ea88c485fa97244ee3e44af903b25f1de57d4fa06cda08774b206307363f450b33c4f0f037ae254546e1e8c87dca0cdd101817ee1e9693813e924237c9c8087b53fcd6c979d6609f2f178d32cf88c696ebc798630e89bd3c254f03fe89e78467aa295e4391084c39e806e33de95964aec7e16ce1223ecbee0168bb40c5feaa1717377fd6fe5caffed7a0f5bf2e51f1c33c7ddb164c91de366d9b13b5ffec5d582f9677763a1e5bddd5dc6ddf4daf6ad6f4c1b5fb5ef23ea0f010fa7d2f84c077475a06f1216516686c3962a7222897ef1b55af23eb9f0a59186c008572751777f0229a550e825d9b785c576bf89e47f385424dd8e2a1e1c14b1c8cf87fd483f0f0014f31fb6def730201ce8b964cd1f6ebcd329ff905a7cd49da1a2fc41a0e79a9bfeec74ddb1446ec0af05b0e310c1df8a67cbd3ca9f9cdd654865f02191126195a771af73d70baf6d3fa0f2f733311f95a0c18181a9b00ab1601edb602e76f067650a228dced022ded3d44ceb46469d966555e8cdcb713a68815935cb4ae33b738ddd26ca7cb7db157718a68de7366cc9bfca2db8ca1cdd7ca91dac52fc41c99d799324fc43103ad53c985f10313ed42e36107981793044c9453229760be488dadd218a8fd660d40e7ecb83ba769fd6de4242de06f09b5478f25eadddcfde1bfd1eea570f89fdacfad951f653e767eb5dec68fba98c4a94631db69ff17de62b75996d462e73c68aa30b971c5dd2082eb30597c95fa438872dc373962dbd7dfea2c57a9799eb78b1627ff984ded4677e7553d8671613a8be1ac3ec273e10633f47ca756223f0a40055a0d1819169e01bf0601df2b1803d2c7048638692a4c4dc88ba67dbd2348638d9c462883e2f46251dbc15be0aa0d4654b09d78e26494c4096379a58af53cd88c73a8a8523f2fd0940e48408c285ee839c65ee4070ac423a497cc2c5406f140be6b38c78ae25cc0665dcc59ba36ca40314491a6813700f708e6a23231b85783652196c66f98438365295084168cf466667a5bbece4f444d846ead9146129db5d5125503b49cb46c75d58614e3595972646aeb0c27323ca8fc2693a3f0a3e087a3f2a1c526e87270640863c09fb51ec5670e049d88f8a109deacbcd94e007fc0df1e70aaefd2666b2f044b748d7d13a0b95a827ba2930391d6602cc64311bfce98ee45752120599c45a2d793a726224e82686c9c46ae34e40c30a7d1855579516fb2a0b2bf372b2329d8e242bf262af8586d98bfc267f61b5d1f420bf814fa49f1b5889737429f21709e756ee2edfb70e5ba498c9525efea70f0eb57da150cead0e94975477ec5425378c1cdcf2dc89f76266cd3ef3ce158bd770cd2a37e4a38535dd2a0a7d1d0541d121e7a51c447508a99b23dca25ba37ca5ea164b0b3a13e353d1b55d58ff807eaf8b5ddb814fa583019f6a9f014c411886e6af8e53faef15d1ff46f450cc7d5480674207b28fcf9ee565d1aaea04f3734cefe1692c893f31371dccb0097330f224ea921dd166d62231a42d416b631f45e5637dbd72aac883c83e2eb952816f12694ccc6ae6600690cb4379f5ae32328dca6300910eacce8acde6c887085ac5711f529fd102a10ce72aa4a41469f057f068a053f829a43c243682b5ab8ffb0cd05f1f48f7c1ba955903e06f4181cd5954682b48b4e6947aaab13a7b6324dee3c44e8fb35027f06222571a1ccd66729441b005ffc7e5fefeae22e407b8e713da5af6478bb6bcf69d6043c2f9afb479aeca03b96f8cca835f9107f031c4454c2ee461a677402ebaa27e78d5d0bd0ee05d6a87028e138bad1ce66c98b7f0aa1c90766b443b6b32e99a8838903eba23f0fa386c694ec4093ce213503322f5d349cc540425288a8d7549d86261f153badd686e42667393591593fec61d20ab557d1e5d495704ef41baae0424b4df15f568487f74cd3729a2bbc080767a424a47a646565e3c7e3f446432bbd520d4fbaa9a7eddfa01ebbb963091f11524932b98d40327644bb25df1a157a3d270bd5f5f9943d86abfbb71d686f59b67e321f2602379e22579da831f4dde2e5f7a7cc30f9b537f52e46a78f7def36636dcf925becbd2f6808178fd55ee9198b2f4c529abdf9b39eee199b85c1534aa9b1ac3be17f233df0bf49b096d0f0d6467bfa80f46af911ec8eebe24feea025887b9512e39c100cb3cba0e13e8d5905323bc4cddda20272b23dd9e9a9c0406d38ddda62883a98f982b01726ee133bfad5c79e1f18de7d69180f8ece1b3d3716ab11c9203f8afd6f937cf58e25a8bb97db00ad84842df6bd6f6ef5b75ef4e6effcce6958a4fbd80c6fda6b0b8dff7c4c712a86fbe00e64d1e2a82754e05ba2e3026094b2823ddc193430f603b6b13ac9cc98c39dec4ddcc16706493802de0785e110b582f8b13c461f9f90895971577c82fca2ff279a0d3bcc202a7dd9f68cd8a59cb0181914bb91aba6be0a8f1bab0a9aae8b54757ac055abb55373fb769de7d724563568e4aefdbfd7aadfff8da9494194b12baf75b2ae0476a6eb3c0c2eee3abb1f402a13e01df264fec0d2c907f14290f605927f4398b57de2cdf73681e3efae0648d1f5e851f2406799fb6f6d0b79f26c70662dbc166ad0fb7d318e4142506f9840e3e4f83dfacc52c49bb4f6b6fc17d149b3892c890da6ebd891b6bf8de4dfaf76aed9274f655a46bafd2e0436883b606d3f56f790005c3f034aeccdedba0c73fdc6e794d6d07dbadf5436d774baced966bf530d2397493816fd0a0e38f9fe1a3e713f820faf7b4e0be06f1e548de6c55ced6b0769bc69b733720435a4b518b617b599cf6f288f6515a7b85da4e70d6f0f13319d1e1ce47e34ed7b8530ce52e521ea3e66d3cf9025d5417fa49b85d98abd345e081903805ac0084a99a066ad416bff496da585d84957815dd43ad660a886ce961a696b8a1cffcba8ae9222e487551867ca118637c582eb2ce9b3663893077ad2cefdb2db7e99551b00e9411a2b1aba3e0c7a44ae928050d08584c1823d030989c75cf074b67234777888a69509331b3e8291692d23c4d69a90f58595dd2422fab3cd945174e71da8e7eb263d0bcecae8e2e3903ba09079e7fde95f02fd1d2b7e7a5b1f0ee34787716bcdb8d9a0296145814a4625e54df4db6dba8526ba82357d0f0e4ee0fb223adde409b054a93141a9866f02d3b6be346ee422fad064a728de85d2adeeaaaea08fc9cdcb9d3f25f8e1cf974c7a0b9d95dedd504cb866fdb56f30bbf1dab215b0bb836c3a0be05b83ad08480c50aebdc44d0c92aae59eacab58116ba6b2437c88531cdd0a253d1dfb183560ee4207892fc6a866514869b7f90ff42b95863efa2e2a76325cd65a3352c2d809f8bf092e187f9302f35fc447a30490009a9af3361491a27515e02866059a6197ccb784952e71d3e2fe36555041f299224447fea9d773edde1bb3a273137f7eaee9c29f83b63a2493c2b01968034627ce4f7019e76c2c76879cb0acb9bba7f50af5ec747f8a8485ecc778c8f76642738b23a9b31d8357fb2c337203b311738c849c18b84817acc687c9a8cb1e904cce57b94355967fcbc9243f7bc16c3ae93fe00f85318580f99b9e4f0b3d02e71ab9e279faf62f30afa5a45736a6ebf2ae21df03cc0c579079d17148fd50a1ef7c6c2001effa278ac56f098a2f8df0385f5e0039178d463cc5fb56661934042d23c596e914fa2f2a99e0194204ee261fe3483a72934119eb24405ba6a1947afd2a4979c3529f7832ac0741d439e40ed3c501fc8d2c5b672d25da9c9892459a10017b025bccf5fe852aa2cb2aa0eda9168b20b9e069deac314b38f855021e69cb367ceb9db9d77df3dcb8e2e26019ce6e16949d87fefffb62b511b79e003775c533972da6d47af9e33ffa7975f93d9bef833db3eb881dbb36beb96032f6fd8f4acca2f71baf8352a47ddd194c00d055812bd5890b2b099b18cc4964de072f1c435a75ef9c43a70bb15a22dd864d2139dc088aeac20418b8aee95ddfd859e3c8d66e56eb376698e0c595d39f9662d7e75192ee882583745b383dace81e2f5203f45dc4656cb9a9b16aa536aa4d4693e03c818b5911b151fec61146ecfd3da37a3c3ba769fd6de8247e8dab7a9edd6f930b58dfadf14d1bfd60e3ee1f5e176eafb6d547cbf035427760d5d10ea68ee643bf7533646dd4f999599914eb668e8fd7d79382f26d2ecd1ed0e78e9014689bbeeb15ffeb0f1d7ad2bfe724f92fc59c1e659772d9b77d32ddcfbf8873bff95f2078cf7bd84f1aac6676f5ff8e8966d8f8f1bfcc523db4ecc51f0fbbbf02d2a451b03c929cabe462a16795ea935534e2ed6230577e2dcabd71871f124999b97b9882ff281fa4046f8b2ca8cf4345be46595ba0d921a5524ddedd27fff22f32d532704d2cb9cfd4b9ca9625c56f41f3d15830cf2c36f29ab8ce209e84761093dcbea0ff8401591051c5dec08821228e459bd29afc34b4e7dd3fb7c49bc8f06fc88f1a4394ccfcac77151a79d4bf67c2e7f3ebdf1fa85dceae042f158f0e0cc055f1f0976e736dd3c7fb1a28fc1ffa5f7e4700fb1bbe976b2bb507e6378b076ba773e87c6feb116fbc7a15fe53a8aab1f8d0d5c9b83b9049ed85c8c305f0b8b7f3316124470f524895eae96d0841212fcc4ae7998ae201721161389f3e4913b23d3c915700e3ba99d29223ff65b4d4453f8ab99a26064391517c6432d9a42b2d799caa74da273bf3b21553ebe660d2ec21ef91f947e2cd7d961ba1777e21380e8db820b85d70f5c7ffd01f943c68af94afd59c2f7c5a00773c9693a6293138014268bea46e644ddf6aba00e422138053497db16b52f1d3b20da4e74a72717ee39261f57c745b703fde3cdb3f4e343f0021e13bc3aa06b0323d2c147cc000d9d8fc10629bc166b55479196df909a80e14ad885b2d9a42669fb0a72b248a505cae00eb883d96acc60232aa2391c454a3487a3086a7b9bd5226e0e9d354da031d327a8e17d2185e4cdd766917f25acd653ca51b3cc8526899a625a348a334524a3796280e8a57204522bde5aa846d8eb19203284abaf0f3831cacbcdca48b3939a6dcc362b5a4f49f676b2dd73851964eadb6d20847624da3f3f33bda96931cc366f927fd7b23d7f99dc73c57db80ccbff486bfdebd7d3e61176c0bc7bef8659ff78573e3bff3abc00dfbd6c59302427d1b15d2b2c111a60ae5ff382480b2ab1ac541799e2f574ca4f6615a2e8067f56c015d1841a291cb8d12f4629036a54b593e6fc08b2f5d7914e86b2190dd72fc227b9d5172bb821640670ef05673261031f1a74c16f602ff2d172c665aa949331ab694de293d020e81a14ff89a5d40b58c9a9a71e2cd94ba7a1982c72ab20f3f8c369f79120f5816452e00de53b8a8a9c5e7647b942024be1ac56b237c347f6f9639d762ddef3f9e4ab1c85f6ec4135373f3b654663e322a0b3815b78dbfcaf8fe045fd2a05ee5b51eabd6d95fc0a114b2099d158279e001a8bd1230c79978d24b102594094e00739ec80912402adf08568f045bd2a8024694009802bbbee93d8ad8626d5552c642ea2925d100f8eca5f91cf939f93e5742491c9598c8bcdcacee765d8a0d475107bcadb8cf9d16b6087aabe74bbb32e1e5b2e95752a369db25f89ce0798a504869cb36130968da11e3177a444c36c8a85413329cc760da625147b0e9ae4d4e8f0d172fbf4772b3c44fbb94f83d9206f8e3943d62c778ce86733fa20f2ce5225374707033ed4a1d87bc614fe4804063ecf01c857a95ff73cb59d2d3f22d596e067615ed33bf31099ca9c7acfa976671e093937e332a1e1d263eaba883f09cfb0be4cdcf31cdd030bc1b7dc1a1a77a1ed40df76dafe24b4afa53121d67e46de41db5f81f6d934e6f43ccbfd0b3968fb1b722d375fc3b588e04a6f604a8fca40d260850606ab83d2f39ddc9fb524ba3f90187f688ee22dcfd1fafb9af083faad0ca733a13eda5a7088d62e49e4a626027f27b4ff290c0f32c6ee0efc2fb4d7503f97f5d31a1a4ddb0f41fbadd4ef66f09b432c37949747e2af543ac83d786fa170bb0e77d24e47cfe0dd9b947727427b858e86b3f274da7e10dae7d33827830f8502ace612d0fc7e9836cbd60becdd73e41ef8f568be81f4ff1c3b0e681e810d8f8306a53b8b163a2a375059b36ab246dc95c9cc6278bccac95d5848794921a2aed5cb71f93fdeead561686f90bc696fee3cdb37a0dc7d079a73097dd77b481dc903ca29c303ea9813188afb7b6c4f82c06026f73ac82bedcf78fec49779e05d03ff1da9691fe61da96c4f660a5955715988cdbf3278fe1f9427fa7bdbea2f736f1b89ea789c5e5b95b3ec9d77b8fdefbcf33377c7cf3f07efa1f5c3289f5fd56857e73a87b2e4918205de958ab2485d4492fb8249e1b9692c1b5ea7e731ca703b6cca0db722a9d16356f6f0c1e3623b509e648e27ee86c4ce23acd8ff3c7ee1915bc09d10e45f85214f761959da0777f377f7c923ffb868d9fdfcd76df99f8c7ff406dc5054daa16830ab8d40f1a1787eaaac3587b03905e3c1e4fabd883915ddaecabb21bdf1dbc93a42199baf51eca830ff7a07ad095112f05b2d265ea0a573944b7ceaf567ff1351a2dda1ddf154a55ef004dad2866fc513008117e587e5f7c78ac7dabec27be4ace06afc7e937c3fd2bde76be446dd02d5a4601ed9587739edc98292f8475d0fea2ad7eb8b3c9082034e7df02c9c60aa21a079bd9178e8dcddc4487c285f0a08ddc0af934aeec1d5aa8e1376501b7952b1917d62ed5f240cd18f863652eb9fdac81eb1760b6c9b0e066cdb8331675a13c017f5811c27a2c181043a3ec037c51fb5d3c151f275114d4bc90ad8d54f5c23fb9a78328911c3479c512fe35e8d4df0c9c7edf226f949fc983c1837e16e6385868b157c813c0a7fcb2d94bb35e1a9daf8513c7c010f9313561081432be97be6875f215d4e428406e85d3f228a6dbe92fb6c61c1a6bbcf36740e08bd8af2f06b16cf3c17be337489dacef41cc812bdfbccade4b1845601cc4eed5993755ee826756dc7dd4d6baa96063a5881df89402657ab1ecb46937955732498041e25e12441adeaa59583c53fc8db7019abf74afc3ce91ab5ae2bd34f0940d647b4f6750ed14fc918168e64754e978e681ad257a56d54c2f2b0a4b5177a6ca09f724b31dd36508e547576137617526fd40d4aaa8affe80bf9f89c479e19f1c8c2b20eb8ec8be0a5d28ae26e1857751cc795044f70250f2c1ab5e65a09cf081695575d55999f5b496ad7cc075db184d635cb2655cd6d0912cf73343d8a2779ce9884e29b9172770ebbcf6e02cb1c4eb4984d44738ae1ec275dae932ebf89b3afdc5d46f29b705965e59fde3f249fed53515cddb16317258d49fceee2de0492b7848769d94a9a1fb68ae6fbd0f114bfc2777123141f7844785e7243e8bcfc3aeebcec2417103953e545fae1a216ffe6ed341fea6be51eb1759a5ff06a588ec0d6ff18e373fd57eec1d590ba024cc732187a8fd8e878351ae19979e03369fd12d8987eef967b71cfeadebd31d437a6b69e72c72e4a2171a9248cb4b8942aa7e3c808d1fb0653708aa02c9f3541754b12fef89947715961797a96a5327d9469f31661efa5855d3b0afcdfcca9ca3d64f08e0d94f7e78bc85d65b7a759d94cb2b27a93e4fb7fb3efa792efa7af8fbcef14bee7497d553f779ed4170788793feb7aa0f381c0bc416bfe14a315014b0236613796e8ae1b498c2ab298395e48e090c823e5d21793299c522d4d46ca96910f7862e2b1695aec0361b0fa404e5e1e4679c5791d7c0524c0c0aac283f5cfc5b92c145ea4ec2301a76a9c6a4eab5b59f6556b91ef1abc74d7e1edb3fb8ecfc665fbf61556a4675a3aa65f5bf5eca33555451d6bcab9ea8737ae7ca27b27bc3b58c39d38ad7075f316ecf8644079ffaaa2a26e98dd93acc8f6f9f8b24dc699caf6f9b8b23d532ea0f72d531822db5d15d986fe996c9f8f906db0516178ba9f536628dbb750d93ecf649bc0b42fdba812647b4eb85f80bd2fa6dfc320dbdfebdebd31b434a61e996213605df7b5ea43f00f820d52ef19acbfcc3d836077f005a1a16dc339cd0791fe2cdc863c6842c0ca63010c98190b78282bb8e362678a699da9fa3a3329dec2aafc66d257916fd56396da97f50132453cc8e375c01faf2dc19a43de4d53f7dd919146dd2fcdd89558bee7c6e3b595476e7fe023f9f8d4a1636e90bf6aaa1b3e4368f862d1ac4b2b16bd773098ccbddc3069c675c111dc9ba39aa6df149ca8c51d290da56859c091ab8b37f2b55eb0540a2d7924e82335994d1c89b289387a2388548227df10305393199b4c8d06502c0e5f58909f939d95a985289538bc6188520bca457020559cd2000e9a6b408f30a5f2f14826a8a1caca48a2c30c69db2ebf4df5dd79a0bf411d4324448e211b19e57cf8643a96f4ce884cf50be254b0b19c4cc67212361c43f034fc64aefb232376ba5fa43fcb3f58cbf7dcf4796dc777e6deff112e9b3274ec645c30990ee2a5c754acb99f82830845dcde601f4211f7041dc3064a4321f18579525e1a68e0f15049e0d8e631b1ae981e21224333c14464bb10153a2886850cc1aacb2008de814dfc53621c1c719904de583b685e7a4c6e50e6a0f467ba0e9195b3ce1b50b8dda7b6c37aa259d529443e593bbd9371458c4f4b63fac20ce44057bf40aabd127f96c4eeec489d62f5ea6e0a89ad928f31db2cd1b155b7c1464b9650f9ec8a88887ec37fe635eb02f98a2fbf98c4657891e50285e3fbe268c0d18366069253618ee5816f968fc19cd48683ab2c17b33e1cbca6b933747ee52325ed233abead82d06b1672b298ed6107054ccc8bacf6464f24a0ab4a3b5621bc0c9e250bf7ab14e2b09f399f92769b8e56e5f084b267b10468ca454d81643ba6570e72ecca414653560c4de1f23859813c4392c210f5818422afcd51a8afa1634809a9a033bf73e9a0ea282ae42d1358e11ceeb7681a60eed33378522de0ef431dd1aa80939ce8c8c19c58288185a06eaa242884f89008ca50e49a63085217fe74add4410333a24c074a63c1251df273d35de414439215f9b0cfac4ff53724d4c00116fea53ac051c45756eefa407587b5acfeb4a8d19453c7c478c738f434d98b02bee4105925150448649cd9045556c9a516c44ed6b3431a44cb4fd6c9aa5221201c0f8f04a1b29ae14e73a426532f2907e7105975844d8027c6daa50e68a08bf21e91d35055f4c271fd54bc2dc8cb6f87f73d49de9b70a76e7e7a95f949f6d6a76aebf7c524ff4f69ff01df60046fd9849e32ece70c7a5ad7eed3e05b94330864fdaef56f1ce3a6eb771d8c716c5aee15d1cf46b42bd6cf01b93e4862341407729faf528f4638a3c54e1e017be1246b6f5bf8eed988e88c13398def9e2d2aa2578436e3aeb8a87a940784c3237f2c7f513daa80e761215e71ed96ab07ac9d808f5d7a0c1f27bfaf1b2f97a9e7ab4e0bdb40aea2eea26cbc92bb28b5c484d853ad7377feb272e52f3bd9df772c5a74c71d0b176a07145be4b6ddcfcac196b36f6ddafce69b9b37bda5e4326e237147dec5721c7f09e7386ea3badbc574f76cb5fd18e0bd566db7d252340a3d9f8963511e784f770cdd5b38e2ba1732b088c94e6706bdc5bb9e36929d4eccaf8ca9bba1aba841bf8f2cab117d3a90d4a1f117e6977a4a9d69f6d494d89c8d8e9d3a77ea5c45e64f757515bd7ad265ccaaffedc4a238605fcfaaf3336f1c3ccc806738a9e2c37d0db7996b4fde15c1ba308fbc0a2f88dc3f888cdaf5672d75ed11673ab79118bf02df8a9ed7c1e769f09bd16b06fd48d2173721c3fec3674047125953dbad53147f82b66beff5b3f698f787df73f603fd7baab4f784d043e17652734291a573bf21a3766bd15c7d3f3ead1ffd59d6303ca95d315cd77ea3d6ff057d3fa646ad7f5f44fb8d1add0d7abac2ed96d7d476d04b1a9fa85e1a6e98f7ace7f15643dc487ef32386ed6571dacb23da4769ed156a3bc14d7baf9fc98e0ec7e8fce6cf286c668cfce9dbf5f2aa6b673491f37d744eff4ae77400778d33ab9d30ab6b106f924cbc44b209139aac3821a1a1ce9c0c0b244b13b25894d3be6cbe27d1b99c88d5cc0692035aad3d6e214f618b748baea3761e2ebcccc313e33f1ce8defe73911a28e25972f8c65f5e46b450ef5e57f5e8d6b54b55a7cab24079205a27a5fc1f7592a380e57a7bd9a67755e79a2a496a5f519daeaaed99999189efe2ea87560de99edd495ac14dbcacf6120696949417dc34bba464c494d99a7c81fe66321057f68fe964b088ea7e45bac2b24bfc0bf2bdc15cb9c8f60194f6ce5afb9df819c3f6bbf00ec3f6bbd11786ed2b15bf23ba7d551cf8d511f0613cd72975f5557a54bd3204236d5e30dbadde5129209e13f8a97a8ba5bb158858f1ec4c724b72aacbe652eea834b6e4f4724ae5c851842d9fb620592e4c5e7037fe2265c1d4a9f3636dfad6f9f3b7e2a7e66ed8d0de5818da79d30324f793d1ce4de1bdcc9e03d0609aa79387fa04ae8ab93ab23eeaeac8b4348cd2f2d272492843b908d24c2e9f60f74092730c5d682d55f54f21b90892168c7355718d4f9d59bae48727f973c156fcb23c8873b49d3c3864468f9eb70edd72698775c7c54dfffeeb89efbefd96db3a7ed375d6eb368f67758612e686f1e6bf13de465a2d11a52ed88c80858715581a269763850b7aa126e6e011af42b98e8e5c583841b9750a457b1e9130f581b47437528a13901cf9a2429b996c38936277e15a235e5681c4a19bddcdd89fac951a5941cb8f9c560a8e80938a0ee96a8dd0fa235cb356718443ab80aec34057262a41b707dc24c256529ccd8b42ba3d85e7445b2a0712a82d4968c52220b2a00e2957ee1551fc7d3c5d92d02f94c41c7f2c088dda74282ac887b7659614da4ca628f2946b271989cad593ea3585fe55d89f42cace2c39baa4be76f2cc5b464c2255692cb87f53d745f36f5fba6c4e59e18d7a7a1ffae19ab9d72df35292f94973ebd7339a931784c753a943302250a7ee6e266389cbc340be7e7b33a2e08252ddc4c4aa9b780b90523d8044a38afcec86418751599db8c3a76d8526c41fc581dab6a8dcce702a6bb197a9ce51b5e89328dcee53db410f6f09b7d3f93c14a9f55ed4fa777728d5ee1c609239cc2a3f920f3ca7d6b58a5ca8362a01579696a5acd795a08a220b0620f581947437137b6751612aa911833db1652aaa3d11b529ee958f5b228f8ea6607ff0b45a94a2811b137944f4505bb3ae1005a553bc11c69fd4181812189489053e0be6b303c69fa31599408ed54bb6b4f137e9ea0a2815055835019f1f303793b89601e611c2e0acba0c19d2a1fde303ee32e7a0de423be48433ef07ea096335446ea0798765a4be060dd1a9854472b180f36821912cdac847362ae35940e965e319a7c208abaf517ff95224f5818c020f56eee0ccce54aa91e4e3fcb8d548aa75dbb17a46bd2f3f404a694c8ca85bc84268c16bd5330aac14c9c45e11050ccbf48548580d43655f224798896c681a2bb2990c14230b2de89d80d190ac40720289c6288dbc5a8bd34eaf255256f258d96d08270b31edae7cc1f6f06dc8e6f3a98b7c6715dbfa2d5277150a12f35a1aaa2ad2ea3c37af161ade9e3add22ff574ab8f3e6e0dd5a4c93e29985ae090cb0627249208f3312c12bc8642561303998cc3787ab162124d4ab25a50534922ef4932d6681a7572749caa6771422115be07a9cc2514ae1b80ebb646d5f3c140aed61bc04dd325ad9b7ef1052721d434a7e3b2a0c5de0de02bb1fe6b70530e7e9263d307a7056b8218124c46afcd602818ceb2cbeac34927d0195eb74572092df98d593f616f86d4ac88b7b4bfe2a4cdc3d24ea4f88c28984286e09c113f8bd15f0cc25b5bb1301232b2c47b86c9824396a099ef0482bc2aed5eececa20e13670507271ae7269587555140a6ab51d6036d7263f22e8d0c1a542f74145ec2eb1f97abc2e3d369fe69512fc60922f16a6838fe80de49b411e60a6619ae7a06604531ef958b69a8785f6b46c576eb17c7cdac801a569fd2a571e5bc4fd695abda98d378d7a7ebd3a27b8bfd0be8b0345e45ede047a9e4eb5848dba5b3452508acfa79ed1a49bae4e45a2171e5bd9b16f5ac9c09137735fac7f7e94896f33d54f0b8e65b2dc4065d9414eb146ce2e721a0f86be59209f5621b2275eafd084b991ec6023195549f1182284d71b358f44e206e8a792dca0e50be450db389ad946b49fb677910bc2f24bf66083cc87ad06f8491abc64d9f49392d319d5cfd9502e859f06edc5347ec1e0433f23dd7b7d2abca5053d4edbe7ca3df4f3c6d212fa2926164961682c65b492a7003058925a4d28628786e0f58b3c4fdf9fd41a1a1b7dd7118d4b2ea73941f4ee6193e1ddc3f511770fb3ebce6d4eedee61585f9ab087f786ef3b6fe6842fcf9fc492fcf2372fbd3efd86a65bde141a3e79e6dff5f27578897c373772c8c041b54a6d69ddfbbb05aa4d74d50fc892323ee2544e4dd6e7af97980e4d4a4228c99994969a0c8f58e9015c2553c9e1c12450efe5552c9a71f64bdfe041f2c593e7bffcfecd5b9a6e982e34c8770302d7d5fffb994fb824f9cbda410387806c0d83354b47ba27d12950e14c1378903a5cab9e6b6d64fba95a8dbd0cb73dd52492cd03e5c23b7f21db19f0fb7dd55d48e1fa709537b75ba06798aefa50fe3d07bb4b5f187bc38637e5d73177fcbdb379f22ff6eb470db9b1eff00f70a0f95fae67ffd8f18f7d3b8fc9edd0efd2a3af3c764f65f7c17d3a97f44cedd0b7f5d62727d2f9384caea37856a2a1816b143cfda089ca815915b44e5604ce6a350fdd8615466525453e85824a5ca9ec56d92e4b01282c554be117c124b44bcac6a5370e1a565945f4d65578573b5415dc5559229db231da1a286dd584b6a242421dc9a322d73f804a0069d48ee2e86b6c68271f2670c3e841504fba8b6e7057e36a566dc39fcb85b33e8afc7cd1958c56978e55837ae45d35217f7cc7f513af6b9e5cb2a773ea65464f1a3d26a74bd68325a3872d1d843bf41fd7ee58c23ca6324775c654c52f2f3568972c1b6f613a43e18f0a6f7940893544c36fd2e00bf4f0d20f4aad7a06efd3fa69c1590a7c8f303c8dcbe4c6e81efaac69aefaac350f3787fba4b1448a8335bf1685fbd4dee5677d62e59d467dd375c754e5aeccd34205c843216a61557abc124839278873d85599d4a3414ae9787e325983f1245247a2843e1da8c0e165c6b08142058c6b6e0fae9e9da02944856505b6e20292cfec20d606444534296b51b50e7d17fdcdba373a7ffcec38e6e4d70fb74c1dbd370ffbdd72f0ef1bbe5afee0131f0c0fdc3864645312efddf6fc2b8f5eead721774ce7feeb6c0fbd34f1c95be76ff37448ed59d2b94f5d8d7a6faef033bdf7b726d02511f34c3b9328d034b5c8e6447665ae49d2aecc2d41253e8fcf53ee6327ea9503c0643ded64d55c9584755ab6a74a73ab6dab977d73ff7de7efbb7dcac667169e58fbf6e61be7df356bdef0114db73635dd210c6e7ef9c609fbefbefda99c54cbd13fdef962d32fb78cad9f7976ceb06b6fbd6de2a57fd1fb3bcf0aad806b67342660217786646144eb0490a3672e35103091cd5f4e75de32755f5007eefff1f6de815115ddfff09ddbb6a56d369b4d4f369b640929908ed4a59784a242209484d091de5be890d04be85504a5499722458a4ab182820a3e365051baa8a092ece49d33b7ec4dc1e7f9fefe78799e08999dbbf7cc99995366cef91c5986d15200a6943a5111c13607b1df82a43c40a93248800f6b0d88e040de47c739b36414a2642e23bd312b8d06bd89bf41ccd5999f4f89a815d1b05b5ec39bf75f7e2d313bb2cf4bd9854d7af66ce24872f46dd7be0f1f5af6331ffae3afdd764f6ed2ad65f384f866cd7327e4aefd282ae427efc8c64deb65376ed5b7fd0b1d9bb54969dd219f8cf1838adfd89f85418c0f53cb15ebc11880a99acbc0a195c64c89f3f7e3442945401379f6014aecefdfc89c90d62769d7416150d9f7830cfc4d5faf6deba53c31f2fd1f92ef0f84f33e8dcd25f0c25c089be0619e959caf3e129b640c05b325ce5fc5a3d0be51aa546e66dffc6c8099bc38b56fd2ce43ebd74382cccfee4f95b7b3393f23237e2ae57165b365848648a6a1eb05428248040203a59a596e2e43e42e129919020dfde7a5eb68220cfa303a5da1ae839356a0b53a20bcd5422f969dce38b34c409a4a972d901076de9614b827cceb0990f299449a8fe3c2173d70cf1b1cbfa8493240bd519a642a9befbecac8b9741dd8f7087d56b01b03087d48a2ad124d95b203fc7ce5dc0051e0192bb2cad7fe19d5081359ddeb470841095f7e39cc9ce857b737eeb07d35f74822a33c6b94c87f172ed18016b3fb090d26a8fd448bf31269c208c5108fc1a0ae52dd631eea1675d4664388447a685eba4f7a155a8cee4bafc0010c5bb1ade21eb79b7c37e03dbee4ea681659bd188c747a09e59053268221c3d10fae346800373428868a233a220cae087ce4b10366a39c7d4d837b3d64d414e4eb9abb37e9c012649228ac9bbcfb8353f89e8c57687db1edb27d5fb28c4cf31afd8e599317a08e7199f592e21c291c4f6341ef8a5bc918d29926cc3e974f22f2369121787310d9291f1fa630c48299cb1858136b30cd203cf2d699bc071b45166029f502c55cf1423024e4a36056366478fd739ea1906505ede5e70554fdf13c97030a5cd4cbac93542b2ec6a14482a881a3e9285dbe497156da387479809c8fd324ea4b36834d669d88025539ca1f79e5408b963b076c3f20f1ae5e42d34e8de73ed9b9ecebe97afca3cfe0bce1c5ba0f3e58b375dc97f85ecb416dba39131bcc0cac9f91587ffb56b6b1bce02f3448cd98b1ed4d24940e3e3de3a5c1075f4b4b9cbf684cdf1dfd91233dad4e88fd05588331f829fb353f5c9215c45062f592ef476445b1c701d4488dae7c355901b939e9a0ae9c6ac40b44a537af242af0b59fd9544550b80fff8c9f22a3465645c059844656e944dd5c9391a828420ecf0c04f44db1408fe464618dd48a6022c2c3e8c60072bc4c9152e1548de882e2a919ea2c58ab88304972b05f9efe4c21eedee96d1207b7511c937cf6636110b13f2649f9f7fd9558e8dfb806627f86b62388a53dcab4916299db28f89801381ac6263f4bec27d0c4d2b3ec87ba64567e96f86e118417520caf51c54fa9ef7996f6995acd960ac0e3b47d886ff643b53e66dc887b41f33da5159f568d3ba9f88cd213abf659862f4af4b0323d34def237762399277f29ff5e9d278ee7e656c60dd2cc8d3fe30f93a2200755d22744974cfd8c2a313211bb0e56d1247c035023d4bfcf663f21ef0d05cf0ec1e9131191707ec0a2b964ef93f733333c783b1085d6478a42032d627540089a468754d31f6b6c49d6bd447fc01aa0c4f8382e5ed3680fa0c3a33aa4b36d7633e5e77c693d6429b1d5bf71de743dcc97d7c3bc6aeb6106590f1b3dcf8a77f2e49c43e02d5d0ff395dc826aeb0162b4d567e97ae8586dae5f22eb41d387ac8743d5e2ad6f91f560d47c4f69c5abd5d6c3564a4facda67195e5bc37af85dce8dcf97b002cc34e72094fccd4b77ed209e2d1c0de2a44908bc5ae2cd26b7d2f032f848adee660635ebe34dd3142cc822564953a0814c44aeb2484e959f8492f04f7c9dbd3e6aa23c244c6ffd75c274694e088df41e7185748f8894b98276b3d22e3e2c92cf452b7e17a2855cb2d656cbb71481649905d3f3c450e51781a5b714465a92078a718cd48c51a85c9227482d3d5ff573b8f7f27c240832233c85782c8809b2f99b7d255e84a2505d355ea897f3557872d17eaf7b4e75b6d8bfbad9b39f577957600e3d37e3cbc9fc853023b30fd4edd4ed68b0858508dc50f8079c9fe4d16657b0747c0284f27d289c1505deea0139160ecf6774d77595bb319a5e123c570813e2b0475b1c545d582a4529a7911d29872f3bcd3350c2a41e3dc7a384ce89d37e488b9bd5b05e512d3878730f193b7acc187655f9772fdedb9fdfba6107f787d43ef85de847c60035b6871e21441b9508e248935ee47803c73246a23ce08a8570d9689462bd29e899a3a61e3463ce685424589ecb5ab93237441a7b41d215e837a747bb542dcd2df4db41f93f7ddfd5bd7b5122da4696e955dc6b6841c124f69dc5ee2b640a7e38bf6e317a0d17c0cfe2fe3043dab5e990d726c4bdecacb1fd2e1a5453bbb154896784767ac6b7428e933aa5e91fa9f65fc95cd2b4ef55db57217d0ddf2f8a37143af18bfc3ec81f96fb6f006ca31ae859a1a587c649497bf121a7192f8d2d92daef3da7fdf7e7b43f92dbc756a1f3fe552d3fd3547a2a147ee2667c91423fad6d6b906425ab8dd9ccd1f6111f322535c6756abfa79479ab7a5c67159a1f4fd38ea5b74adb6f72cc1cc555d07ce772d4a7fa7babf07935eaae7ca7104ddb57575d2795da35eb4adb5ee57bcc72bb2c2325da40464aed35d126e566f093e9bd4c8ccbaed5008a57214b783332cbc79f95131778b6e83efe0d250eefdb77384ac48fcc7f7cc5bee11e3e6cecd8616ca9bbc7577f50fac83b28dd873df1c054263ca232218009074bc5a8d45e3670cc405132510c069a7fdf0b8e39428303ada46f80bcbb4db40433311f790721aae6adbd133f7a48c8a31b7b2bddd8f94028d9d813befae38faf2678b6753fa058a53552a195ecb98b328f2b8dc113a35ca5bd5469276b6d325d17879f1b433ca6d2b3641f7cce68be335469372eabd0b4d3b529b5df6319757f68dfb5aca2a2fafea8f2ecef6ccddff9a8527b84dafe507d57fd4aefaa31c6baca7cab71db5578b51a759375f923aacb83e13c1e34379c795551c6ca7254d56c300a16ab2d488f9aadb4302fd9eff5685f656d828aed6fc27e5ffda1d026efadf35562d6953d74fedfc65be959cd78b5edd278d576b3dc2ee7af54e30f91dfc3b5ed692adf2ab4fca47ae3b0ac374e6ae6aeb7daff37459f103d3045993b46671ac4f6d37cff5eb5ff2ab9868cd46e56e9a944a766cd3c9eaaac8d1cedda2032786a35791349fc8fbdf4fec7ee8a1091272cde73b7e8c57805d18c403bb25b6841f52c8b1da193b81f6a72ca467c85d8a013a801eecbe7bb4f65afedd0614d0edba26c6bf5ef061b57ca9f902f8eb5df8d909d8b03bf5fc7d911e78f36e07327839c66ffd8a0e3f87db4096e86d916d2b7bb4ff1d2fd21fd7eca8f6b123ffa49e38e247b622f1df7b54ad8c055c62deea3f7ca4e574c88afc87164e472dea2063a8178c8e6a020ea856947ef61834a351a8c8fa2068501756db634db0014d0cf9a16644d0e2c444df0617cb9c8ea0cb0d40a209a09f7edf5e5d4c95f15a04db86fc19745455f927f956d45fbdb1ceed6ed486bfca2342e711f953752bdf365ccaf4c8d3443d61b251650785885a71a9ab55cf5b057255fe887dae1f385d6ba814033bed7d79a6e0b4cb616e2736415a4109a2d01946642df26896adc176d92a886f9c62f4a54a3fdca7c10ba1d2adda568494dede23db4b4c6f6bb6c274d7b8cfa3dcbd926cabc8a92dd745dce8b6b586def4bcfee559f5d25d700af4dd60ae8551b13e77258bc7588af310304a03282fc697008e19d4de2531660303825f6e96aa341781f6ad13f22233838236a306a8c7790a93f5d1499191c941659c43666a30ed41b9691313ceb80fb1bf785ab9943d3d387665e05da280d745c37e5bb9f44c6d31e2ab713fd728df1b493f18ab41d3136e2771ce1fb9231a6baea4498a1621d437146a4c8e7148a15df4714589e4fa3274d914ca43dd66a8fd5e943132c884b66e97503199405d9912582a5fe03dcca1175fcfa9d90a8dab59b351b58d2b7ce526442c9b8d72f41f6a4f8a64d0715f7a9b30cff85f33911ed4b4930dd75f6c92392fc4179056e97146fbc1353d00d0560b3e40746e25cfe20e573b82bc44b449c87cd447114b21d1c41368adb93650b249cd54a14ea134c6c19db63ac518f7b826c89f2f37706bd4f644b6cda999d0d07e1b1b70cc12f746ec817ba4fb55dde2e7b791b2268224a5e35d3b541de4b79785be2e103951ee10de107c6c9d4752549f7051c728407d960db68830ae538124261b0332d8687cd9305718272a0984e972611e8ac4a38373ec4fed282f1bd5ada12adad92cd61824c6d54f591f0f96dfa2cce367fc17189c96d28e5ded54724ddcb2b7c0c611c70f314e56b34c069768e4131ca10c70c129573a342b0c7c242c157046b2cd861364ad658259a3932fb9c9d482f3b2738e4b5cdafdc8e7fd5d2fbe3ae1125a8c958547b326a301f6f793f50a29d7dbade1de521982d584ff6c15af859df4ca25c91bd300f0e791e406f77a9a99dd85f2b3ded5467de9675e62e4dff18b5ff72d452d3be576d5fc53ca9f1bdf79855aa2e384865c66d5966acac2e33aad0b61ab5d27ca7595953e2c3419a31d27d795bd32f527d7e2573e47f185b95b55a8d0e626fc8f9eaa0e70e8a7ab2a7d28fc19662287a0d24547851dc6f350e0b7e650ae45ff38ec85b0de99c7164fd6a152c3d6be6f3c88c8f2316fdebf8dd5336bb2f99e5f3f83cfa4ffae95d0d060977a5892e7b956d21cd2f51bbb7a4bd96c230422fc033e05f90ceca90ae3a4608edb354e94374587635ec3aa9cf1af57b6e30c7abf551782df3d034106d5679426c27460f71573a5e2b673c968b9ed1fbfb53cbc54cf62b113166748a68b0c6bf3f2632a5279ac97e8b7dd0efee002cc55b4d24df194eb1b5eab812218e0bd1f043f84c0a85a705bbe46042e95629da1c4d9505145fc990aaf44c649deebbdc4cf7df6ce851769ffef78beebefadfe9fccadf4fc68225fc65e648454b392eafa56c974cc47ff2bda4b341a82b865851bec38543b330014138e1284685fd82abdc02469efe50f8982faef153158e3ed51c4d91a0105c96d83d74a7065aad5c9f86edddaf2af423fef5b7f09fc3db765187f1c9fe59128dbd84de84c670a6b5ab05f0490f76231258a2638400a29584ca3c9371c9d45226b40a25793a2c3626c01c2d21942974404048a0062884a85d87cad13663763649cf6d64cf8ee9df704ab305a73ad76eec52891b3a7378275bc06776c7b2ed2de2a5f9c4edf9a75417d1584d961310e2ad48408152b08e5c7e8d9ea6526abb5609d6b1987dbc8c06bd48f4ac52b221ca9ca1619a1aa7c977c76bdc259e99afdf323031480a1c5409c46b95204d652dd0bd2e6302a0144d7b8cd24ee49ebd86fea271857c9654b5bd546927724fb3d6e07baac9bd89789cb60f914f73abc5a70196d749e173c68770d14991616860985a7887829cd10d116337c7d9fde8a581dd6c4b55021dcc769426c5643866a1f4ef0e3d9d3efde9a1eff0c7e4df2553a7967c277c8e1fa0099fcc9cf5c978fc311b858aba759f29c75de493f72a38256c016ceb645076759007a7444f3c075a6599381fddf165e173775902798aa5b2e52cc5c2d281c5277936e4b1641aacd11b5c59fa3dc47305682c5e6f4b00acad583b72a4b0022a61b972235b80bff402a02c375702f940f915f7858f85db349797e28eeb91c0f0acc0ab80e3e99a84a00ca64358184d098a0c8b8c08d7a6f71af4d4518630eb98b4541e321178ae52353b7b066725c2f8d831d4e0fc0554ffd8317ce1c2beab57f7edbd760dbde5fe33e030cafdfd0fd4f5f061bceb8f3ff09b8791affbb7c7b8e2b747987de9d22542eb2832345f79fc26a691ab3ec3536a85813a245ff924b7a7bb549458a1d7034a94dea437114b43c7eb448132c6008c81c52eff8ce237970de7e7965de2eebbddfc176eb77bcbdf7f4bf3258c21efd381af07e13b544e26d3fa1e75a85ba26374c43411f4c13290afdd2c8cc19fba27c0ac3d4be6bfa01347f7ed50f25d76f24b189c4241005a8085e63828f56da94c4bf648e33a541a8731612fa484c0f71369422c1ba2ec80607bb493583a36ab8e683e484c1a8a8638fbd7add3cf898ff073b071d3fcd4a175ff7c5a6f5ad69a03ac70138d717673c6e53a51fb5fdd425c5edd7f86b9eb0f4914dd8c34ffc7c44b62286325ef72006d64560379068e47000101820ea0a434a2604954e8b1424729ad3cd06c0e3483192e64c449f39e45680b94a65e67054c60987733dd291cba88afecd983ea5e44311750ca9e3df8f205fccdde77df459f91ffb49d673c8492ce9d4349878cf3c8bff1d573e7f055f26f3487ebe9fde3e9d33f721dcb5fa7ff90e6457c8df03294897545eb90c0d190f5c122717f2416d6613b98cd0101e4c74faf8f808409a088cc0ed0494f72288053633643188b925ec53f9ec1df9cc1b736a3c4c6a5d351ccb4d2c6640777bb8dbf58a3c7c568b27e0d4ab88d76e25e5bdec9e5b9eee5dbf9dc77b6103a88c72efc48f68e037c97e84033c73334948a97f78d54e94584a803693a1d8c23ce6c7352a691059811a7dd2d3a19245ddd3136731f34fbcab123a8c9a7975193236f5f46b3dd4766aefae2adc35fae9cf5b45e0a0a3df301cad8bf1f7ff4c119fc734abda7687ed4173b2efdfcf3a51d5f44e10992cc24f241fc9dd0e8e4fda10a3d919acf2a2654ec9735f47e15bbf47fed974dfafd213ca6fdfc00b3cb38abec8cdceb8c2c83491f9d5efeae58da6776d94eb9cf4e4f1ffd78a90fbb82f69923f5612bf7d920f7799bf6995b639f19729f4db44f718d7d36cb7d4ed23e2535f5d19dd0b5a6347f45fbcccb3e25f739a5e9f3b92e99f67944fbcccfde26f7d926df95ce86b52906431fe634e5e3e28a1e154fe5d13ff5f011fb6bf9c8380db739bb869fac969fd85fcb4fda3753c35756cb57ecafe52b13077c453ac36dfe75293e92addc57c35ff85efe030d9fd92a7d357ca67df769f85db5af86dfb4efc71abe57e9abe53b1ddbaf1afeb35afe93be1afed3ef6534f3c07ae681c9c7feb037891d0e092464fcac99cae102a2efbe26b22316704d03a9d399c3d32a421c92f1f1286e4d2fa18313b6aa143190ee9f05e69124d1c03ca2014d80006ba53977703dc016ac9d897f61b327bcdaefd0983107fb6f9ec8b6c3bfce5c7318bfffc927f8bdc3ec9bef20df97bcdcf8dd14f71b333f9940ec8337dc29a8b1dbeb45fcdb3b9f921e875123294e15b07308ff22c1bf27343228c2174104540ec4dd480723e9b496501de54824362e264dd487805310e789bcb1592cda62e13a64669be0cf235bfad61662a2da250ed898f9cee9d495236a75b4c709b5bd9da9def80abac31e6dc9a37b26f3a0c5380cfd67e6543fe303c43b23dc1db0459213ba303ab7b5d0c97f97134221f5956ac9be52b7ca7e10b1671ae356c2ebb4764638783c161094b2c793ab866c16b21d12e3fcfde0f0c242714369122745b86ccc66596046d252c96c34463d5037d415f574dfee33e4bd6daf5fb2d479d9b52ec2dea87194f079790587caf67c859fb499b8ba747664cef8e30bf1b916c3e2db65c70f93ce26c036fb96e2dd5ae18680b408c40a1aa868e6289a305000090376ce93b160b29b698629645d11ed0f01bcbc23d62e993df612eeaa3b1f35be8944fcec267e17f90f9f3e7d387e484c03bcee9b8f3fffebf1983e3d472a76a1881903b50b69201e188764f051601bda51073800e17521b25de8b10dd9c3284ab60f5122be4663803af16f0266a0616a7bc8731f7d0ba2a7db0c873166e3b3e20e8a0919087919100ec7702f036022380a51ed014186e10bc848edb0ae208e0d927020f8d26cd04194611ab0dc6e966ec1c83fec9cc8662f4aeddcc82f95f73d85af96b94fb325b87ea47f677c966d143bf7b7f3ecf8b204f77bc805bf73d771c97ff015bac6d3884cce23b458994c579a1f50026067c4d0204e2f37d068d0719422403eb3ab3836341094fcc7a48b04a4330947d6e141ad4d33f3dfbd8edaa20938077d8457e2d39fe02b1fe0a3782dba865d68127a692361d63c76a2bb69f903b6977b1bfc7066f61cb411dea5e1b3fad3c03bbe2ef5cb5be904ba96fb56dce7898dcc8a4253257e5a5842d74a92abb68e029591569e433c4d2e2164c34aa6eb8466b500d93ac23f0df8adc35c428c20b403bde27ec826e0d5b80999344a50829b638b20334f7acf62f29e00091b19de6380ca1b3cd9fa03897f0acb43cea6896eaf93966680c52c33c9cf085c4a53df68756438a4ba18acdfde18148906e1296837e1d2f5867b7be0cf51720ffe155cc10e76372a7fccb6bb79d37d9450b486d281b70880d319c8a4bb52946c1a4610259f89e3b901d2b021c4c32ecae18031660891d0ebc2d4610732363fc6ee4ccd04ffd74e18103f14ed46afe0c03b644cf833fc179ab19c650f94e25fc98bd7b283dc5d23f1f507f80e7ef7debbdb779d74ef5264e324428b997a6ec44591962e6c9842c1b35acc8c1fb1feec22d93369108d0e87b16669bd8a8eec5aed5e4ef069ca3dc29fe2ae19d6711faf73777c6f2f170816bb7bde3dfccf104986c9be112ba211f4f7127c56c8066c4ad3cb747db446d25aa6673e742dd772c57a89706e9003329a92c5f5e615a1413a040405d8052230ec905054eda818794f69dfc9c7ec7e80fa6cafdf3a382c277d15ca733f749dda8ebc6ad7c9e4b3f0d219bff6ef7367161a55d671c90ac97edf29be28d626030e24f67082ab5690cde24fa61e41dc26849023a62b758908410cc5463133e6204e6723567b0c4336782cb1d979f88760359b63886f67e6cd7eec59fc1d3e8b5c289ab851d1b07bf17728d3bd017fd8edac0d754156f2bf2e4167ce04e137f13df2bf376d67f90be57fd546dd510fb79d33d4c66fe0ed2acfeec29e9279d68a4f91741c3eab9b4065510f29093382219e45673d9498960aa54451144ab137431715c0ccf11085dab75217c6d343c26b94e415fc31e8c2132c19765962a671f0df6c7e091eca16a2d457bdf1b7659ff0d79f3d2b8f256e5a98fb73e4e2af4bf9894234dd7344427a2316f94b18cf2c64bab2cc604e9a572a22110381be268308380d008a02f1df1a105db9b60bbb6cf3c3392865c1f22e2b1aa254fc69ce6ed677e03707d165dcba649e33929df52c999d582f45b9df3c2b9ca332a891cc2fbd92df0774b1b41de94c2dd0e38a1db2d6dd219fb381bc885768f7472ce34d1c233607eeb521f111c0a3a36848961dd5443b2d5522e3b4e9e422555c30a11d7f3abfb4f38a46f8324ac979937b8fd08e53d071a0dd3d0d042aa55dda9be24ef27e1bf8e656f27e2ffa7e9df27e38daa7f5c4355404c8d1d2f4bedd866c7a4a096fae444886e419f15b1ea0507c79f6b2cecb1ae2cbb81eff0716dbede036ddc37fe35cb4b2783e21681bf8efb877568ac40f5d5f428f09f42a0fca4d7ab1d09bd06017a85635fb893a7abaa3fe8f0866b413d526b239f59f18e1f3b20470e3f92f9e252beb59cfd2f96926cd8fd896da0f30f697e53325a2d1d46c43b0183c160455ea4442f91217cbd7e61be8ef471ef089b31339190c8b15121fa5332662c899653b229b7d1f99f6572c5c58b1dffd3e21ce3475d1a2a964e9ba9f8cfbb274cd7f26f2d7dd653876e6d8a193813e42c7554a5f2b7a3e715e0855ed9b72d9be8977c5919502376dfc40c9c82072b4b76469787b432664b4392e0a6427d2d0434c1d9920f476757ab88b1231643d20891846e18bfe55f25eb8f3a9efca82cc6b1dc3ea062ac7934459d2aaf67a5965861272431da1d11161e49160739c3dc06ed4856a85b84411ef50a4b9874fb5b25f02b1fe393212ea165430843c3c2ad33ae6c3b5fc4d649cba78f1d4671dcfbdc9856b1837eb0e7e3684bdaa504cf9a43f44f750b884c28a8c64be7572de68142d20d9db0081ef440058ad44a6875bc3820269cc109947b04d248d47ffa7e59e4a67094a62e703df141eba277027242e12eefdcefa28f4b157dd491eda882027fa6831b1bda3e0ec9711893014f9190c9c20217606686224e1f8e80a0995b1523e3b40dcc4c1b96f4810603b415a824147b61ae023e8e8895d9c53ae186e57caf5da3333d5233cf6eb77f0fdd7cc283de870f1daf336f723d63bf4dd9525076df8a3c003c87ff7fbe885a387f1c580d58f17ce9979e6ec3f078fcd9cbde3c15438c3fb1def3e2cadbd8afbba7f08dd80f7315ccadc02ac1a4e24961e85eb26938f502c2dc929d5a58a83cabdf14a1f007e885281bd63a9f4953b33b46f9e2bb032ae8dd912e730c3ba215662a6e73c12bc342718415ad807f4f67f824ea3b8c3e7a523c9f3c7f057a7add7f165fed4de6bd7f6eebb760dcca08f50f82ae55c723d8abbe29e432443bc723e49c64804307f82d606a0fe8308754572207d076cda81d47920bb2c8a9e09d9990e3e3e3e569f80e838227fc032b44b262ca4fb31697664a694d9f913f8f26ff827bc0f359a310fd930db125ffecfa212e4cf06b8efb32d336facfb0619dc2fa08f268eba456553c512be42b2fda96c7a91f99e91dbf547a84cf091daf955545e837db3525d4f2c31e458b29e748228e844584f828ef7d49d8c954a31aaeb293c2c24082a009a7d294cad673d29675a4a428bceae94a4b78b22cff95fc4978e1c45f5dfdf85fc0f04e28f6c074b56be1b4616fd23dbf9b5c5876d28c3bc153f500f83a73ed8317be6b183ff9c3d3373cec2c7abe97acaafb8a7f727742732f59815d27af28a0f64795d6de23c500419cfaf22abd4a98b6204860c483758f12c632534e842443c6c1853a82ba17a17c6d3436280d23bcf65434c7aaa3326228c3883645f893c9388122526c401c290cc0933cca53f64faa8102470daa7c2ec6b4efcc4ed3d4ee6fde7c923fcfa693824df7bede787b92ff61cb7b06cfb8eb2451be658c3ea2fe8d0b5fd27b84dc9e625c3872f1e69ad1dd3fe08ca7d0c8cc28ff1e37b187b0d46a6d57b105a3cffe9eb87f0b74350a0fd716c389adeee97c5451b771417dda43191f7c553f4dc328199977dc09b30a70e11cc64cca31962c32332fb7a04174bc4097b853118e805973cff4624f3aa2e3c61a04578ffb747f25ca1904e1d1b13150965c301e0d868204c732087495e394e1a406da7672ccab6d52e1e644f6621192aed30be71dac69d3c884453624ae0dba8f69977917d4b190ef964f5d4d7235196753ffecdfd03fb35db61edc84d1f07ac43d19f1e38d934b57923f307c8b1f110bef0d18963ef4d1ebae2d60c6ee4a03d03df977415f1f30438b70a223b022ab0722c22a27586eaebb0ac76583a652744868704fbfb797b19f5c4980a42417a651fd4244f2d769a3ccede3c876f6ee66482f107d6fdc86fc7fba8c1b103f8fdfdee3899ee43a83e257448e9ad1947f1cec7f7f1eee3ec028960d92ffd1470f0856cd50ff99edee5343de243431ca5952f95450783992a053b08572b95464aac88d29e779478f5d1f4a421138a1cd143233b78d6bcf0c2b1cd39d164f5e2297892bb0c7546c37cf85947f7e1df1b352c7b8d48c345d2b94fc5127111c81ac0bf0359c30e9531567f853821c2d924b08f2c00329d4356021472b5210302cc04009919ccd3cb26f24c6fa643b43dde694f8a4e8a73d2545d9da6b4bc8c089216473e736641baae2d5692eaf25ee24eec78f5d2ecc76fbcfa60ce988f8b072d4ff073cec9c59f045eeefd4af4a5bd4887cf4f989d3122b7684a9150d4a51817df3f8a9f94ce7bfceaaa070bba6474d9da7ae3c2c18d92b6a68f2c7ef6e1fec5b9a5ddde9a37ff6d691c02d4e8b532b1cc7c9721d6dfd78b17682548ab94e02123956749d7ae1c247864a8092061dacf39ae8ee76e3643015c4e51d1cd6ae822258240f95b3351e544ec12474ca7af52f0d762e7c8ff7d584b06dd2d52a0726616db6bd3fdd9731ebc3a7b4b576b16b22dde886f370b7879eb55739b49bda62e9e3f317f7a8e6fd072c4efdb8fb8a5dd17b44591eecfdc9fa1f4f6eb06b0adb997d6141edcbce950ff0d1d14ec3dc207b8a3e573657cc41c4d7baada3e0bbd5563fb6cb4adc6f639cccd1adbe732fb6b6c2f7e4eff126d7fdd42b57d1ef2a9b17d3e4aad715c8b918237ebaff97ea7e136aa5f797ccff95c1de7733e57c7fb9ccfd5713fe7f3e2fff27c89f67975bc9ecf557e3ce7f3ca7c8954f9b29239ef69877820a95d7cc09cd0d0e3a8f67d95f809d810d273d2e7fff25ce5f565963f17c5879318cd73e62acfc99fcb587ccba90d9a28454ef082152e5f7388cae739811f4c653ae99ade9e2832c9e4a9436fbed3d80e605c4265746260260625828199e830e88300838f515010644b1fb2962c35c0200084a2ef0fabbe993c6bdcdc5d932ecf1cbf28e6972153c7f61bd6bcd7d0a13d7a8f9884f385157f2234e4ccd4694ba2e3b66f98737144614ff74176d9d8befdc67e38b06b6ebfc1dddd7b7a4fa6f17ff93406d9074ecdbd759e38a1141a2794464fc0885f19e44f6309ccda532633ba823b568a71ee88f3d1007ebd26ce79305ea3caec625a7ba736450a95e22454e32859836d4d6453542494458dac1d55dbdfcfd75b270240955e924d445cc764251309156387e84c7ab919c102bf2aa15a0f7dedf779c8f7db575e2f4049a8f9b457f74e2edad06bcff0923fb60c9e3d7bf02bb3670715dddb7eff676340465ebbe96b1ed649acdb3c2aa0e8cb0ddbef15fd31afb474eddad2d27914f785e8c5045a33b685ab294597248472ce38280690a3a0812af85a5995042c945d8e080b0da6e7fbf1285ea70e002edfa9d689b2a8e02e69ca68c04011883fd2b6f4e739a3a78d1e32fd9b8568690bfca76fdfdcfc81037b6ed83070c48861830bfc90c1f14b40fbe503ba2d8a8a98d565e0f26c7c2db561cb9c8cf466c73b3569d82ebb639d2dbb649c131803dd0763e4f51f4ce704dabbd31a19f1e04febe0e61bd630cb09f48047a97da4c2d9c098e29d0e3b14932663b2208b9c3958694c7000c87906e301c54c635d8b6fd2314dbb5e82bc912f7e72a0c7c011c3862c1833695e8f01037bf6a83c9eaf31782c9fb3298d61406f1ddf7a0c46a71913c5f01f23e3b1dce76b29f314124c1c1007a25e0862e93c11738005d7895ec8c99049ea98603c665f1f2fbd48e749ceb18f0d0cac0e42a28bf5b757daa56cd2f55fa391c1af60f0b01123066edcd873e0a05e5dfbf8e127cdd1d245df4c1f3a7ada98b93f07ecda52a76376bb864d3a1d6f969e91d3b2612a4acc5e3eb0cbac88a845dd062c6faf60c7dfe7f33df3e14d91a5e5dba3c11e647c460302ef990f9da0ce079d81ca54729a11a8b3e26087104bff09f2435e25d729a5736eddefd97340ff9ef326a2b1f3870e1d31a067004a4661a4479c965cb6574718c6b1adc7df8231c9fc17cd84f64c26dfd523090962a2338e23ec4e433a5e449c2e9d986464fb10278ae2c33070baa0230e20ab63002846295dee01c7434cdd3ab56b293bc8c78bc9449906a51a8656443e7f9a785b961a2a278c9c363d7c45662eccc6f2e7cfd839e4157827ccd5d8e2f44b8bea88566c58959314280dba86295c3a67e85b078de2fe8050cd3e4b55f7d92c157fa872fb6c34b2c6f639ccbe1ada45e3dc22a6c6fec5cfe95f5254f3be5f8c684413d16f37b932228b6320d6c4e6c742b5c7caa191c96aa16e2936298689a9676e406f85695ca45c1410d084b2e0480a829f00f186ec711a27c9d66fdbf9fb32d7d4fc45754667b57bd385ef739df1a13e531bcc19d370d71e7c7367f3f42b677b6dde356c4b46cf18bdf1e1bb78c4b88d939b0feab570e775054792d6e8207b21a752fd9e40d5ea4d81c1d40142d3a40a5ab4498629ced27ea8d4f1d1ffd73a3e57f1d52a757ccad6f0196a1d1fa089f273962c47bb68da53d5f659e8548dedb3d19e1adbe730776b6c9fcb1cafb1bdf839fd4bb4fda9fd354bb6cb6c35b6cf470d6a1cd762345f6ef7d77c7f9ce1b64e1dddbf7c4e47f92f9fd3d1fecbe774d4fff279f17f79bea4f2f3ea7895cf2937fee573ca15cdf73baa7c4eb9e3f99cda9df0b9483f7ffe7374b568f86d56f82d3e64666b9e33577e4efa548eaffb95df21dc95efe76ac05bcfac1c5e69f10788cf209b35c03fd01268d44352ac5ef1f054c0750971dd62f7e7ecc4c56367ed7c5a5cfc74e7cebf8a8bffda891186ad46fec2417b5193afc77f8d9aecdd8bcf917fe0737bff40db7177763cdaaed488247664e51a91299e1a91752ad588d4ff0f3522b986e50fb435222b8e92774cd0f521fc91ce03bae0ff306add42caef0d54fe3dbb2dd79226edb496b4d45fad252df54f55fbcf6acfd4d83ebb91f43d1f556a272bb882ca838a7555dae756b455fb976ada8b35fdc769da4be4fe3b69ddc585ea7be7ed94defb31699fad699fffb14467b32ae35d1c22f57f87b48fa07ed506b9167a6fa9763aaddf794769576ba73722ed0f7506b5ff029c26d59127edb48ebcdc5fa923ff3a695fa86baef65f54d142ca35a8b82d0c12ee3176a69b8485670ab7f8eb4404505c39a1ea6fe059e4491d20d63eb33d07d0d519809860967e278bb70e986619808d6b922ae6d58e07c7230d39e3e2744a28120a0ccc52e2df95a48d48f486d1daa76764cbe8912fac38df1075b2f76f1dd3d23eacfefc7319c3839dfe7e51b6537cdfd85ca755bce5edbf6053f9a2aec9befa6fbc2d0b36a3cc76cbb2b397b7759f92744f477c93f722fa310110ff6d44257a11931fee1e45462c566d7e8faa9471ee245599c024a4d99de6f034bd3e4c519631545982d3424c7ba22b75a26cf1dbe9d9bca4332d896d07fe88cba69c19d863db80b716e1a3dc2b1b3ebe31bdf84f7c6ff12a24b600bd79a4b9f3ca91e275ad4dfaf4577a4c181be473fb0b2fbffc219d0aef0e1a744ed59d3115fff0ffd0b8fe2c57ba95e28f4918e8108e93229d38b23a56de9370dca8628fc1ada9676fdae5b2e8ea1ee5bbbfb90a7f897fd8c37f7e4a2a446a7b99ec54b65b793137f9a79fdc9f64a6f0dc9774bf6a6a1040ed847aae0c33a2b0a53288611645d9a7622b83167b22aea63500b2e60322ad9190891117a393fc62a5328458231cfdccdf776ffda34483413f71fcd8e9d3703e77f60032ae5c849fbd7dc03d4f419e5f5d7ae2f0dab527180dc63cecc703b2debe5663fb6c44cf482baec8d8f3b49de246b72bef25c54c96f792efcd896dc5f72763a63988d45f546d2b8f9358c9b68a6422d363e32ad956328e176fd37887748d346f95dd78d793b9739fecba888c51f88e6558d7894545139beffa1adf5cd7ba49f1dfb416c6c5bde95dfbbfb376f59b07761e946b5209668a99100e518022a473d20bd394f60af0b6a22e826dfee19670b21c74a02c3cc78152cd0ad997d07876ec5820e7e94e7613de3c6c0aa16be2a44913274e9e1cb814a13d7b2a16ff94797ef18a7b0bb879c756959e3e5dbaea988c21c823420fc57bf225c69d1fc443e47048de521ab2e80af532c9abd31ff98beaeaa417f90aec137b79e721fc2af7006f01a4a5da297dfcb6ad675bdebfeffe02e0957cbc3d79e0342fedb0262fdca0e68bdf5eff3fe01968f0009e813dadb6a7aaedb3d0e11adb67a3d76b6c9fc3dcaab17d2e73b0c6f6e2e7f42fd1f607bd21b7cf8328ec1adae7a3b41ac7b518cdd4b43f075be2b979fc2a3f8d0b2af1f37979f9cdd5ef5fc4ec516a1d105f722c13c6c4c1f9bed1c0f228dc8f5ec779ceb369e204ad639a06f15031d190e0101a62b598453d94718f8b915c149b28c5bfa74bb7657e9016a35e93b12b4f625cdc7de7b83e2ff559b8e2ed4fd6fc380d9fc73f6c5ed5bb7b7632ce478bbcd6e1ad250f7645df0edb3fb3f4843f6bd8fbc312f70efc373e67c663d9197ea7de98bfbba833d4c2c1f9c23ee13b39f7c1e56a445583dec8c24d33470fe94d0616242f44086780d248133a84870706863bc21d911181618161fe10e616e8e7a50ff71cc21319ac94e230db91996e3a64ae54e40ed9249180ef201bd97a7854a5ba6da3f112a5360e1e2b44bb73a1f6913b97dd4dabb729be96182b0c22fa22c1554ba0ae15efb123415ce90a189d2e4dd7c16cb198c90fcd84806306c97e031a29ba8a1f4374067b06dfc1d751dcfc65286ef93ce4c4d7f1aff8eb00148342d874f7c76fade5e7974d58fb16fc1bdfc6dfe0d1924f5af19bd89dc8845a70f211077765390cb10710c7ced050d44754d5564c7468486000c06b18f44c2d54cb733c9809177cacd52f2dd54c6404fc95ce3aedd219a1836227b2de533e9c903daa1e4a19bce2ad2dc87fd3d1d50350ddac5139133e9cba7c5d44c47abff1bfec5cf8c7f1d4a9f8db77f1f788ffe30f5c8eece751cca494637f2ede757bfca6b9c51be533644237b5c53e9664021ba7694f55db67b14b6a6c9fcd4eabb17d0e3a5963fb5cb4a0c6f6e2e7f42fd1f6a7b6e4c7b24cb85363fb7cd6abc6712d66bb2b67e39aef771a6eb3ad2b8fef399fabe37ccee7ea789ff3b93aeee77c5efc5f9e2fd13eaf8ed7f3b9ca8fe77caef2857ebfa3dae795f803398312dfa4cfffe5b9caebc5ac3c273e449d35cf99ab3e277d0ef10bb8157f87ead23026d115ef65a0555272a402c7d4d0e0956ccd609bc9a8d78112156478d9b82c8b14d00bc9ee0122a706c0b35bb79f67db2dc49d512a32a300948e5f9a1e6f47ef6c8b8c6edc3002b72a993f6236d9a301c43bc4e53f3ccc9e59b7781efaae4961ad66cd6af755cffb97121b1aea15357335b142a0b1a7f807c7083c27bc4203c63c07ffb5980e8e6824d7270a0df6f1361aa064b174072ebbac9970e494460c7e1f5627d5290aac76f63f7af3d3c52f2c7a7a7ae80be81e7aeba392fdf93ebab0a237fb4d383b72c19f9bc7ce9e3e66fc82b9410b90fe947d1b327f5ae4ad4fcddcbbc8d7d46ecf8636333a4dbbb5624bd9b23b5b57aed8ba73f9a2ed8456a801f012bd23b1315112eeb106e77aa0276e9ae25c8b523822c344458404c1b93279cedbaed3d9945a04f2e1a527b65fc5ba9e81befef8d19c89a53b7eb88cff445ecdb2b39be13f3f68f3629776eff1f99b97759f6c356d1cb964eb4f8db31ab73adc3823a3a15a739e9ba2a9592fe58246cbf1fe6a2ea84ec905e5a6e0147c8dcf7f58be8ccf579e178a181de4c0c141c35c3541315abeccf7e427ea3cf989ec10e4277d138a70ff49bf8cdac9ffe04e1cc5ede17fa1f53487548ca9688544539b001955bda29594db41d6492d7c5cb0d373038a121b0065ad72aa641344ffbf6413101fab56d7ba19a18608aee31e7ccbddae00edc31f9abceae0e36ca67ddd9551686cf972f787a835fccece5d70f81f0507453c43ebe012cbc30bd2cb019407e991282071200dfc8c6e0f290534ea53ce2530cbd904904b9026250fd82ba714d4468bf004d415c5a7a18454540b75c313d102fc1afe4f5dfc455dfc35db820dc1ada1e61b3aeebeed3e85dec66de047c639c167759184a6385aab57676a250ca0b4b6ab78ccfd407c8d24a6832b3b4e5a933547f20d5622f99c5522f9a22242438202e1928d46f225a12439e84889e4ab7aae6e57f79c82d5cefa2dfe7038427128af79ebdc5e2fe5e5b5c9cb6ed2a40b8b7f4223cfcf987a6af0cc3e738bc77de69bbfa56f46d336998d5b1d6ade30b365e38cbeebbbbdbcac67e16493e0bb7440e1ea5c752d53ec4f1313e10a85942a1914299aa238d8899762b6f84150090d7373487ce68bf05503ae8751a21e9d27232f750fe7f3dda3d8a59e38e817e8b9c8438af34fed58c2c7969c97facead1487a9c61c8ce8ff290763064aec821aa2423c0aadc01bf0ad317c3eae872eb9bf747f8c76e26e929df529bf8d624a52ac1590d33ede2cdf16c255c866935f06b9587605083989bc8a261e28790f94f34e39615c7a697dd417af7df3dd2b6f4e299cb467d9abd27bb121ebd9eacd7f37fc306a5ec188f5e4fd121ff887741dfd26ad232e4319bf60a0b8760d5cf54cc8b3e47564c9933daa1358dd401e492b9f5516be846c47173e4da2a12466a459d3686a1527e58800811b9c77501efe0035c06f7cd6744317a0efe24585331f7d24f1868806a12b95b1b4ca8b760e201584295098a34c840fe323bd1dd24220dc59b3df02d8f6d25c8c46a57823be35165fe3a6ded44e0737557a274fc861fcb4f91fd1d5f23ffc40d0d494ff416cf280988c163182851b84afe15b3ede17de7ad4f4d5452c57b6951b898fe3cfcb64ace6b38285cac327d2ba636f2bedfc133a1f4fe4f968a8c6e757809f6a18a5ac5ff11d781e7e87e7f9656a5df149b4df48759d07c1f7c1eff4fb0ad4f95d4bdabd69856d865182b5e59a0c5aae7a33de52c6037095ca79354b0ced41afb1d9f826196901c87c9c8776dc2c9f4d965a3d2af869ed2fa08788c4a6aec61c4444c878dff44699422446834d62970abf43d05b3c8591d0829c03fa3dcd7ef0d47d57ffe7c7f9cb05df810494885e43894ab177b631d001449525aa75decf0a59946f23e5fd6e54f7fb204267e55cfc68259eb6465dc7c30c8f8471c3dcaaba8eae2144e760b4541395f881b769fe4e04e394fdc028ad1fe8d4fa8171e007c6081d22230303239d914e7b5460446084e207eafecd0fa4e169e009d2345276ee4ebc6409de8992a4bff15594943bb1499389782afdcbe30f0ec0eb35fe6096bb6efeb6fefddfe8edaecb5ee9fd46fffedbf225395c1be7f0f1649061506321d0e2e70d785090820165b0723ca681349582329556f0c87cc83486a1302989452d7e11e77472b0430167c642e518bba97d4b1f4b83a046ad63eaccfa085f24baf83caa77f63ccac4e7ae348cff18e7f83c100d2d5bd5ea947d05ef6693d9ba782bca775fc15b07aca9bf65afa21bf91f60cd4b986164cd3bd5b917a1dd9423b7b757da61ee59a5bd35eaa9ae898ed48e26f2c7441c4fbf4ab93aafc0d445abb93ab05ae95d069c48d161aaa88e6aa6ceb47f70194a1c30b4531748a7ac958b9a5ffe0c4dc173fb74b2b021655b5117bd51a6e711d02988329d99eadeee0874423bcdd1998faf4ad613beaa60a1125ba590ea4a252725fa7fc84921221965a048f293f88c5815e5cb60397323cbb62afcd131941e836c6bb456eb600d20ed46884ea89cf311adcdf930994c16937fb43946caf990aa0f48191fb21181f6fcf4ed3fff7cebfe0d25fef462efde2f72e8dadedd5f127d7d04ffa743d3962f4a7621e88330b9ee568d3930d1da1c984a55b7bc623c3930eafb91f27aa21b7ea6ef7f84127fee5458d80934c33620819b8a574b24c832f84fca0713ad077c886fa3d0c55fa358f5a1747793ed3097e18d48afe3f5030d22641dcbaa8a585bca44582cc4660db5840406006c7d8cdd2ce77658240c58abdd5a039d5f23279a8097fcf4dddf5a666d3b09e5034e6ea5046f2312a932cf086d9fabb42964d1d498ff7f681b8b17d5401be1670c61620349d7f9917f0a26f60b655de902e8be0b6616651fb0416d626a7ca87932d195f36442a538e468462f203d408a30cfede9721081ac1738e0c0737b41182c437c63ab05c66fa60c306af26e342b38167c63f0d212d15a9478e3cb274fbe7497e141ecfb37b66fbf41744f57b40b0f3db363fb697401d77f38763223d76eeb476cf4089891000bcbf1342689ad1693e4f4c42451cb3c28d04c8bc2e869f09b4ea79472ab9c5e130bd1e0925e609b7d889f4621a3ffa4c2e1457e783dea672e1a5230d1421b2fed8423c2c08f0ed6cd1bb26cec91110b06e4d6dd7b515104300f1577c5cd84ce00e2e16e94e6c10e061851da905723d5438aa699327282551ca74422c7d6d011f26cec727746eaec8a57fbc9b34043359c35f42593423404c3848558a302a3c0d4f48f8b36d32c1c6a667a46ed204c7198632b97973e198d42bea323def903fe29f204fb05bd9698448c13dcfaca5fcab0dd5771ab2f9552f084075164ff44ca32e7f97937aa9d20a7b7c56af26e888283034835ed26308d8fc43fbdfd133e8ec4af1e7dc772f8275ae80faa0ca29d50e6cffd0772d0327fd47e7a8d6f45de1f0a3ad78fbc5da9adc4504c1a86a13790fd3d84a8be792813e220d6b0c34ecd36c95d7344ebac92fda696d7121dc85d7fca9ccbaf86e16b6c194ea935abdba093e3e63f5a835fbbb972e9ef5b8931fa100f69f7f2f8cf17aebe3b47b6e97ed5a5129a8241ea13ddd2965003653200c2873ae4d14afe25951c71a06d90138e69c03fb1ab9b88a7ef170e4f1a3801b1c7e68d93ac29eed771fb91cfda0e3bf1afefd599de67fa54dc5632ae70cba137b6753aba453e1bbecb0f54f6909789e5d8b05056e0d96af1974e4ffc659c74e2650db0f8fbf918749e3da404b72b976b9e9422622f48d759f2edda53cbc482214566d40faff72b1a5e38c99f36aa96d4c5bd7573072c187164ecb22179750f7e24ddb389a584ceda4c2654854b829b7007e274f1312c60d4857a7e1368265112cd24e2191dc7eb067bc600d63819842693a85a17c6d3431eb2369328b56ead387b4450a08f37dc9b31b5516dead44731f42ad52a5fdfa5a9990fd299948a29e7142d9a3c22f61e7e1bef5b82774d5c78fc339e6bd466e48519b3de1fd1bb93d55ab77f52cf966fb6df5bb2e144f38e394d9be4b40e44f5901e9873ffdccad78eb7d8d96fc6d9a143de9932f0701b1469fbd26e4bc940a9f1737bbd5438203777965c2bebac30819eff00520631a53bc3ecb1057a1d0b9685d69ca996914d4b25a8f9d88e0cf6ce2768194adaec83bf2ddffd0d59cbee69b09a201f9b1bf950d69115778593648ee09666dad190607ac0937dc08b4c859361f590b7a4a3c94722241fe9f5344bc729dd991b947ca55ad053cf7233fe5bd73c5730a45800ba99c51fb0f2748095476c63235d8b8c93cc415a40a02d53aa1aa759894812f0dce947f8bb80b3e76fbcd83b0a05dd58fe70b19b13968cea382a18f9c6e30aec425f9bc60d1e5a1488bcef8857dfe93752f8dc5d547ea6f3fc45cd9ba62ddcc9be356cc65c29bf074fe43fe5f3391de4f7e045c492648825b9483e8793f0223fa73e22f1853970dd72d41ac6d1ed79ad83688fa19e11e024a7593269dcb20ea1ed78126af2c86b47cb8a2523d2cdf86b6259de60539fdc4b293f0d7e51978a2cfe577103614a1293cee4b8da9ac93bea84b13c979c146e20f3ee046c1a2863cec14116244a718899c6b044e6b1625f5ad85c065587d828262ed4620e974a440164189c56d9cc4ef9fa2723cd1ac142caa0d34c63c3799d55baf3737212ec0e3bf4777c5344f1ba59fd7bbef3e5f4ef974f5cfded1416dfd00dce6b3df5c3f1f8f193dea386f59bd82dff950f8ef8fcf943bf115e68812df9fcd66967c7791d3b66187fb6a84381175e680e1fb677ead947de47d071efbeed5a760c43a9a88b574f57eb8ed21938e1e9408ad3e60084a00828f71160f1f3f532202f095181c96d2f570d9100da4238932dc19e412345e8300269f94f27a11e62c2755685fe8cd537c68dbbb17ac2c17be1f88edf4baea69d7d912de2ee5b13ba75effea6f7ea7f5edbfa6cb5f79bbb7ddedf92deb6c0c7ddc7b74f4edaeb177d77a34decdae04333671c82398f20f48da5581c8d5d0da0201cc504d1c3e51b3b882c6d400721d2d5646429888e207415e463296b80bc0dcdfeb42a16f874698039269d1600be51461a42dd1e3f420df1c1eff157281e7f85afe273a8093e57860f93557a826de54e3a38e220a08590bf58b9761e713ff9f3c2af4c2d66d2517f33cbd27428b0466a317068a91f2dd033593d2b2964a9e23d9c24187a1b91c1d0d540ed0c00acd04311c0ffd237cf05884eb518a77f8c19ea355bec26329cb48c94d44ca7d39191e68ccb945505d98b361b199e2d90688c549a58283af25fcee3bd36aed01b8a6eaf3c8d0c11f897885d23061213671e9e2e722f36403f6521dbeb5b70c7f60fdfddbae9a729d7df4e3c3d7de4c177cf752a08c9aa576fcd6669cc6d703e37440c20ab648dcb2714898211b10cd44b834a746172897b6a24e6cbd5d28874a4c8c6b242e881c01403c0db28f8048a92f3cc40cf43da7e008ec188bc200ed676f574c893b02f1c8c23d661b6901f8384946c16b5a52ca1f25c46ba060fca6ae56a5f47ef1f8a6d55cbc7dcc8bf45daeeddd78fd7c98b8db424395a77e2eb7f553ef3cc45c17097d7bdd49a9bfe55cf93ef79197fe485d6ad650cdfe115f7298e6638c4ef878542261f8df92082c807718156221c02085700df1060dd19a8bccde5d2b33a4f4db070263ccd3f989652b7665975f003fbde2e42ba36d945ba8cac0cf263665df7c89fb5fb880ffc3afefe548fb519dbc81fe1f3b3edbe6a3ba1cdd5b6ee27dcad3bb7f0bb3b8d7a7675da17a9e353bf484311744ff7227e21e00506110bb0a5ab9901e944130bf5270702782add3a0319a3515f40148282fc89187b6468b0a6d2211d17a4777ac1459c5dda389e52724415e8024551bd1fe2c6e287a8253e89af7c41feb0cd0efc3307a1927f70536428995a341d3f6423fbfc75e1c25f7dfe624f4dbb3e6fe9d5317f8def5f584cf95abfe2be60a4f9cd5d5c2fc522a3210ee98dbe44f6fa11ff9dcf21d6949e22d442051362ee2af41b0a1983a1a78a48db8b9e4727328910916f0e30fbc7c27fbd61ebebec5066d0aeb36b506919a7232b8d88e22cf257269396aa6086f1ed5be35832a3ebdae34f63b68d2a5c143fa6e307a3eee1b7b2ae3698c572a71baccd441deefdbc6b74d292c251db62b8cb9b88c713bd75eed436118f9b374356f756474c5ceca60a1434ef8fa876d34b60ef90ed9043656cb6ab8d51a0b1ec906cae83eabab42e3b5125680e23422eba6ea041cf02427057f89ba7c02f3c2d804964afd91c6df627d6bc518c20a37200963db2da9193fa5b59a08ec97f758e401b9f9db921f8f461133a8d0f616ff477ef4936cc64a0f74246f5c2bf35e42e657d55c7972fbcb4f82d87e0fec69bed7ca853f34b59ae671fb7ce271411a12f78531c5013202081f7570015a2721584475a1792a13a41af570047e503493d5dd99288050c54c11ba7e3cf707dfe5c5913bedfb3f2d5dc2bcfd0f067cf689efe6fba7f68ee2c8037eab849421d38f96572c9fb67ca3a299e49667abb7af97be938e4a30788172209bc1983d1db3090f1f5a5e67d6e7b9354b0d2e22770409a19198d5d8d1d6ad70e0f6798dac9b5939312e26bc5c540144bb49dc6e004c302a1de40000853b3675df336622c403576f297c813ff0041a16bbb95021811d7c9e1b07e3f9ffc414f7f457cadb5c50815af8bc7ffdc3d8e0e238473dee93e38180f446bebee39c55e289d588a461e3c531a1e19195e7a621fdeca750bb547854dc47fd76b8c368e1b47e6be31c3886d29261ce1b408e5ba898283d25c52e1c7410adf15056c6124c02bf25f2354e23243b63280c638cccafd8bf009ce6579bc12b73c8e2f5fbf8e5206b306b4ccfd1bf73aae70f762732ee0c9ec3622b993dd9fc30fc83691e29688848e48c2732793c0d461d298bf8ea624d3e04009b93a2dc8d7dbc41b886aea1ae0efa7e351085134bc40b7a335d862d613afcb58e0e3c51a8db9d441e8aa56936ef8df1f501a0c05d26b0c79ea77fc3fbd99e888ccba75636218a66e5addb4a4c484daf1b5629c31ceb858b206a220a231225c92e114d541f9132a15d084d927d624fd212a5605dda7c0fb282dcb6eb7a565d9c807c8614b8b25ffd655ac883ef2c31bf8e29eebfbf0c537be3f12bd62d008143c1ce58d42c12351f7612864a4fb9b77edb8ac7c8ffd5cf4dd693159c83dacae4ff9d03ade75f9e42d33b6b84bd9e1f043fe49247e4fe507ff3003fee01f8e1c79ebadcaf6475d66d551a275882e97ed8f5486d86c8c17f10e783da2f7fec43b3722e405d685ac697bb637913edebd7d90b777576f602e3c84bc9819ff87a7f25c10ce5d97a9939810ef047e52cb84ac4abb6f65dba466fba4261b857f7d937ed512ae8a99c2a12db8bf8056e3e16c255ba5c7d2e54bdba8d64a57f25bb2d65ee12836c0258acd14ca44331d5d399180059fe3e7c3728cb7af89e80c861be4656479838e25ae0c453ecc6d0f0556bb8a1dc2c288b48d0e8b86e501e5442aad103319a12583ae04ab0384055911e47f1632d42cc1eeb4c74ac1de4d91f80b5af600e9bfa8bf61d054bc7782fbe968bc7ff22b1b5f40dee8cd2c62669ac3eb47866785b29b96b3afbb7b2edf5e8a37a0fef053ba7dfbf6e57d6e4c9efc7521d5e787887e7c81e8471bd9955f641f309399ce6474a241d451fd81d8d12664608c82c138103256195660067a9191d06abe3dab147787d0f62ccdd3a07dfee7c75df5a4270d33feaf8f92ed181c1c049bd019678f0c0f0baa135cc76c8df68ff5f3866adb7651492b25ffb2133b283d33cb916147d1228593900e38c9a624463bd81bc20beef4f0f0577af41ac5a32c531976ff558122834bf812f7f95639912cfec8ebe1dddbff4404ad2e9bc49e6c948b7e0b6f13ed6ad5aacb9577cfec487831fa129b9ee08a3cfed1c90d091dec9f7e5a2f3ba33104a04493ff3ca038cb0e6247a431f5983eae82bac860cca23504acfe01de26c160f6d5730c19f5203f1fa2932cc459a672c80b69844f5212c364a427a525a5c5d78a8db1478587912fad2e6c02e56abdb45e30920e08643d447f4364f338893212d2a0cea22d301091b545dc2d44347c9cf0a0458b167837be4234fca529e40fea825e4609e885f2c43fa262a396736cdd11fc955abe1138ca121fc4092c7b20212498e70e95ee2cc521e836fc907fb251ee1fe0075f486ff042dbda19b92f04bb82892519fb729dc4ce4e9c5eaf417d29af274bd84c7c63d0c9b59876aed68075161140861e13ce326228e09243342431797988e810191eeee575809fdd57294c4f1de35a4ed0c001567320b1152a81697b3c62bb04a92d7b9202444bb23fbf8bbfddba0bc51e9fb8eab7f516fc61e8ccde6cd315b86cd7c435278ea080592b39fccb07c7bccea0f6377f411ddf311d7ddb67ee97f37a8cf3c36d4ebc8d1f6ff27e1b5de2beb0b8bffe1a5bfcb6cda0636a26ac1417111ba30e93c9cc7305a624d78aa3e7974909c4480bb15939e2e813d9ea47f64cbcb2e2e15289e34711eb4cc7406a28c8c82abba496b62f5ffcfcae7934ab249e89f7770698d3fc2d0154a773b438b613654a28308e68a7ce9115e7d4e92c0a80b62d2b4b1768cb4288ac85388444486be47f7a795089057f64b2e367137658255ca153e1e1e9bdeb756addba7797253b0085282c34b56f56c7562df117f8e7262fa3d026b82de2b69c4b1117e1df9b7fb5b4597af94161deb8858f57b33b0ffb45fdc4236b4fd4fe5700dc615fe7dff28dbc895b970fabebcbad4d2a7f9fcbf1ae606e8eda2f611465115e6e20fe7a2c549480d51105ab239278457c78d5d5412c9b690c2b565f1c50f8ca064b43f7bca5014cf1613da70cdf1ec7dfbfb103d98f4d5cf7e7a600fc91ffd24183965a5086dff2a73b27ae7eeb3059122750fb5f7e451d4e781d7bdb6bf68f1b5f99eb5b9ee43b67c8acdbeb7c604d5cb3e2ebdffe2de3434d2272b60e33532edf1b0e873ff1c4008ff332e989eb417cbb50da2a5469cd53f04e6068790a62404f1a28a3640b87bac2d58369b503e3f93ccf6588098c8bab4d219891ec8e58a55315dea1059a52532e6c64a7a451f128f8e69bb2a2fb8d46ed4705a104e7515cb1e65dfce981fd28f5bd35883b1687afdb0f4fde7a65527fe25a05cdeb9ad0997be991e8bb206f5ed0981e711bbf1c71047579fc18753d36fac6c6b829331f559cfd3181edb0a17317ab8c41ea4575695d57924d711125c797f163a4501c292d827abb5d990e6673b08dd65f923d5cbbead74a3911bcf7a54b97f0a71f913fb81e7f0ebfc0476ce8b8f6c5f51ddde56861a7952f6de8b8f24534dbedc67f1396bd88f34df9649f3a982ca635f33253c02c712df4f3660d9c9781150c7ae4850a90de2b0379ebed88f116731862b5ce25847b918f061327513e56614c2639b5decfc812c7a550e47d38b2f0da33dede9e5f7c914ed743d7a16d9b9818c4f4ead12db763fb362fb77db965b386f563b262b252ebd6ae15190e45ef7502603999e5bac470d060236b12029fa02e40a684e61420b9f5a2886ac81142e08ffa6748203e3a7380a0b9228a95e7184e32d096d5c78f6e6c9cd97866b3f4aeeb5ba0f0d41437ea716825feebc0dc234d5336084195138c9e7d5f6f4adeaa753d2eef4f4c117572b6d13f1d43ea4565351dd7a85ec0f6250bf7fab2cb4c9101376c31de57f67067f0811b89b7f0e123bd9bb6ec8947574f4be2021bf5443eb79336ff328d2bdf1f7a4849529a670b6d5c7f6c615b6a974eab9825be21407ad942693b78d7760058872d80de2686cabfebe4dfe53d638713f56223d1a8aca1ab4063faf510415fd05e8484305aad3856db87d1e9f2dacb1d91b69f745296c024c04199bfc511e03051ef5fbe40d0406c66700ea42095d8d53d64cbe23f79a9f6a0fa859b0bf0d5c2e65df310fe76fcd7a853efb6ad06e12f50aca9f69ac18dfbc6e50accc5a0d0ce2737ba9bb0eff579b97f4f77db2df816976c2eccedd5cfdd96cf2f69d42d32ecb27496bf9238579fd033eb50a8341d43cff079327e7a7e4cfc3d611a2df8244ae5d50481eb4d462ffb3d09557b8aa254bb13820baaf4ce73f9f9f8f884fa8458ecfe6687250a8ec42cf6545af881e20fdb258446a9c4ace858c9ba3f3e83f00d54bf036e8fbf460790131d6ed51439cf7cc4e79fdf8f17a0f12d9a952f63ef60a1413bf65bb763fffb30c773882c5843efdaa25ce1567f882fa169109af28581562b852fb7d37a7b34d0c4460cb7387fba2f02c90e10d6e06f101a55806f148e263c46336ead44ce55b7a6bfb9ebdb3aee2d6c61f2f7bbdedc7106398e47badd51c7f1b7a71919d7efae21889e17cca0e7050379a9a6e21242d302d29e08315db111a11cd225c2d5390decd23110ae3bd800a127620118f89295464f0ebaf21de26b995383cce638ff683f23ac168799ee4587a45e20a38cd8f534db0db4106c7238f2f6b7dae1a4fed1aeb088f0d05d0d9a1cbfc6b62cf3dbca75cefde19d5d6161e1e1bb4efe807f703560f7a337380ef740fdebec9ef5d93f8f1e193bdf5d700f356eb86711cb2edadb189ffc63f6be948a8a8a47c4a75b016363e6d7a375a52a2ee246722c4d237a032290f1b7e2cb891c24bc676288155687e9e5ea5e3b9e359a7c90ce088140889deb45f48b500c31072623320d648c066f56271a7583c9d00907f2800334b04b645e0c0901732c2e3686b8702151215161a1e4bb8393e05cc44704fd0b873869d614c9fab6cae9290eab9c9d84e8b989d92148bfb2f9381e7d35f1c95febc6745ed56bec4f3be3a68c9a8ec71167663b8a787140fe8913c2e7274e5cdf31676b882fdfedd5e1e34f0c39c1b5c5c3f8012f759f8447a2959fa1492c5e64ead7a95d1feac329e38528b5bacc5297d14424bd19194d504b8ba2f8f180fac68ef4d6b330b6518c890cd7447c112f2fb5be81c1c014e804562eaf95044fb073e90362f17feb4f7c16e2e526d7ae056048b426a739821aee3ec44c53b89346af403c0cd24150a995ab16384f9cf91f51f88457275efc8032e8cecd89aff645fa92292563f06f8ffbcc1a33e42f894327ce045c5ea33069e74fdea74e9c40470675e935f9b341dd5f1c406dadfb828ed82926a291215a524e51ed290b45b9ccb4b71714bff2b279db88a2322193e8815da1ff8d259a271db2e9ad01feec217c1b5f400d50300a410df005fcf382952b17cc5fb9220095a257c8ff56e221780d266eb81b199f3c455ef88f274ff053b2b57a1121f740a919240a50d040caec502c013952112e8d204e912c9658f601be6cc46fa2b6b468d0f9c7c8f68b74be4ef6c07a32ae30380b43c474a6f1b5e41bb91934de55329860eb8259d595972fa46a39fc9d500d8d960c92a5badd736b2ceaa0d24c11ebd77fd8ec7ec413ff66eefdf59befcf6eba63dd4d76fc37e851df15ddfb8d291ab6fcab71a32ecc7c79eb078bbe339549f206e8d9003535842634be6d34622bb6cbd901dbe5f836192bffff12dfded313dfdeeb39f1eda6ff5b7c3bcfaed85ab69c4569fcb257862f5a396bc18261f32714162e66f1d7ec92c76bd6dd9ebea168dbee525c1130e2c2cccefd47f5e839eec7e1dd73870ce83afdfde1234f8f9db623c8643db970faf9515467f597cf7f8d8c2f64677bc1ad1b8df220fb02418902b87bd3540d339918c6e46bf2210f18e1ba4d0fb52b3288074bfd5a7396d981acfdd91168fa8913f83fa2171e850c8fb9ebe5494ff15fc8f0949ded9e2fc5b8f722bcdc48de1bcdb475b5b2214ef437b314b24c61a44818295246cae7be94913a85916121e05dcb6c8c46d1faea6c8470240b91e95c9a677db063d73d5ac8a3dafc828291cb568c6e3e251a3f6ccd15bb27c4e96b6dea5d7275f2c27f02465d98de75d8caf113d66426d6e57cca714966ab69df2e5dfdeb5c05d7e918c5aac971b50d469cae2add3a42b78ef3e081e75659011161d2c1804c7a0c8a313c8774c875af4cfcd275bf2de450bc40885f5a3aa65911213e652a1fe29ee024d417165f9bbce8ef4ad4b3fee595c897e409ff05adbf92049c0f20730c37eb323e2e0feb591cec9132100aa572dd1e8518676c54923d29d80670cb463d13892215f265972550c6c665ad1acad57428293878cfe8ab3bfaac443ec756dc5ae08baf5926745bb1de98fae1e4d957262efa67fbf095cb47b41ddfa2f9d8809c5d28e8936768e099d1e72777ec51c17c5338a2e8c6a23577e7febe7ef4c8f56d27b56d3bb98de4b3f03da95c8a75458bf4ec4fa96798aba92e09a2c90ed525d3683d40333ac80e7527f3667729ffb1b1bc82294b966ac6f1d7297f128807d2d2d5cca66761a3eb91945d3558c136e9a9c13621bc494a04eea4a524662565111e25d813ccbe1eeec8b9bf1995435c241dc26b73c5b44802ecfa1d18afe85cda63c2cae2bbab57dd2b593d366f79d795d8bd63f4e2e5c3472c5b34a660ea94c2c2294501c34e4feab569b0af21f8edc9638e0c1a7464cce4b7830dbe8337f59a747ad8ad49857da74fefdb7b32bb71745ede88e1ddf3464bebe02e590777c83893611d982070445dc450798e430207c081f4bead67a5dd07238d774625db9383022198892c63cd3a9096b17f864354d14c6d11ac52334f4131a5032c5af1e3025f94ec3f3e6fc50663da0793e75e86f91f098b03ffbea7edf896cdc766b71dd76279e0d80b533ae523f6dbc291455f2f5a7dbf98ccf06e7ce79332bcf62cfba4eda4766d26b66d3d297bd43a059746d19916628967b852adfe664ecae07daef60c0af4b2785bfe457b3a51a013d1751d509306ad8327b856a1922679f357d6a847df9f5a5ed6e03d4e788168d3b364cd0e23937083e2f7d3383646ca2f819be4c1d4b5ae54b5d4df6e814b64b0aea96ec8228b7757cade7cafa2d3d1505238abde1ff38702883f5270738901d3c6d53210f1821f48f1aa629546796aa4932a56019c0760afe9a402c8614dda492ea79929eba355af3d2b1550ba6ef9c0e18b962edd8a3ab997703fe11ea5d727ac225a68d8f9395dfb8c195ab0f063d4c158fe1d1eca8f3c3f79c1a7a308ad8aeef185886a24e5d8c88769c440d311ab9ee87e59f928c11e72c495dd1f226d40f148f78f92f6e9cfd64171eeefd0ab28f0ec597c53523dff1f6fef011855b1050cdf995bb66453369b464248369b02041248480fb0e9bd41480825f412404a48e8887401a505b0a0881054b0a182208a0d15516c58b0ebb33dc213103b90bdf9cf997b77b34936eafbbef7fdcf1792b967ca99337366ce3933734e8a81ec97c7b2fd475dff94b833a1e803444f04c5a71dae7f33d882c16e744f50eff6f8f912f5d2a78741a7c57012ce1e06891a99b7eb93cf253b7e6b1a3b918c2283e4e5e6e2be1bde6ddcf8d3ee591b37ce9a79db6d3e8bfeb5a7f1e27622dbce18dce7bcb3e5ceef56fcd434af7edbb679f54dca1a0deb19fac277e04895d79d1490ad6b476f8c7a2ceb1a47a22e32440dd4ad30a2b3ab8c798063ed44f941f92c591d8638366cbc72cfac4d9b66cddcb449fc8121b94d2634c90592941b03747c47e5b1bf964b8d9e7fc159a1462f33fcd05df2f7305ea1c04f3d48a8fc8dfc3d71937f937f75c14a6d94da64196385a1770961af9d87ecf2281b4376763dbe030f197d8d4ae45f452e454bc013e456269a923c92f807ff36caa63722fee01cef1d1e81fe49e2506f4c8f83febeced219adcce711c031f68b24667e81e979003fccd2593e981e0de9732c7f8e0dd3b743fe3d0c9e9b89e91a80bfcfe0793794fc17217f0ba4f36db886b5d3176fa2c31ae663f4fabb35ccdfd7e0edeedd2da5ed4b58a8d1c715bd2df2cd836f23b7a48f764df6e717da7483dfa57fa4dae4679c68cfee49e2431c07efa2f480eb1730f7781647d8c1b7b08c1995e8c1ce2b198ec3a2018f8e735ffabc85f024ef0f7e225bcf6028802e9540871718dd8aae76a47b31a3fbcd007f94a54b42591ae08f32ba96b274b2dc489ee3fe4534e29b6d4d373c957b86373c1db1dca6b75d222f138c38f1e50b8eb410cd45621a4a7dd9f602fd41d103e80f6afcbde9dc8390e77b2e0aa1dc092517bf973342dd874f4026cccdef75b481389c873aa3141c58fe0fa0566f072eedd563fe07e516faa2d41f70ba57c6f404482f66e93dbd70de0743fa05484770354f07f764574c944708813804220e8188368429f65b66b50273c0cd7302c832751d32d5a8dea244aea2c6aa0b31fa9923594c6016ed076f285a8c180e98892d785397295928b8e03a425fd8f45ec3f03a3fbfbae10def6d5a5219366ecc987161954be49694c70e3f3673aa40bc84a9331e3ffc58cab753667d9a346d78805f40e5b4a44f6629ef85a15f3c0ffd08e7c63f8d4e55787b3f8210550e51e5f0babb3805751254096bd14068c60ef06ca2d973411f6af05df904961d7ae2a13889f4f63386b029674a88533a91849719719d4e60175c7dfcfce3d1fa83dd9a801d183d1a3bb0f1bd86318d74c1d886f7e4966fa6cefa0450efe117307c5ad2a733a77e0b7d7b7cce1422ff4ca6cc856ea6b0313baf8e8924de67b68f59214bdfcff8fbc1b63c18d34d04c7b496d3e24ca9b58ff704802d66b03dbd3ac38201f682b48997c4a99c8b72403f844deb023baf9423888fabf60a19ecfe1b9d6024835ce2ff4dbfe034e253dc51c53f20c9a073f97ff3e389f26db55262359480baeee44c4293b003faf9e3cf5c87f4a53795740aa4ef85f4e5af3aa6afb07433f783b0817f11d23fa9695f6183b015d257597a27374cd8255442fae72f31bd9bbc2f6ca5c8efbfb0f4062e4768061955127f55e09c8fb055d80ee9dfbe6c6f6f05a47f67f52de59a84c3820fa4ff60f046325f38caa740fa4f96be466f1306e07a22b9d528e50f0a4d625fe8fb8f6d3f73bb94beefb2f7dd0ebbd4f66617d87180f524d8ef1508a18757d8e9df0ebbd205d64c9643ffaba1ce9fdabee2ee50a077287536738f081bc428805db5c3881db6936b013afd07603fb77dd909b69bce10b6f27500fba50b6c03f739d0ef4f80fddab51cf7b0b055ec03b0dfec30de0ebb933b0d7d7007d8ef80cb6605cfcd0a6c29e903343e04b03fa0dc2e05a6d2a5914a40efb300fb13604d4a7b4df6f6be87b1bb04b4377cc7deaeb65d84dde33bce02ba6a2abe60c07b2f463f0da562442f7f5ea0667c915d1cd4e91be8b278de80992dedda1a937359c882b18a3b2fe56f253481732ef696a5ba8357631699207150ffe8d090a0404f773c0a72e1685a15b834f85a211efe3099a324c94454e77a717c92f32b86acdd5f2dba6369faf0c947972c7ca476e6e89a1bbdcc370a067f25bf32bae2ec52f96bc3e0a10bc6dfb4ba3c76687e566679bcdf9c93f3d71eae2c7e68ca8c87278fdb3b7efaa14cabfc55d2aa823b5bcae5b62943d3c94092a5ed5f933662327d29316458fca0bce2217113d5d865722d5fefe48f8369c6354c331e4ddbfd7160180a1348f63cf974aded473eea7eb95694ae5f57ce360eb65da206169fdc13fdba08440d1eaa06334559642c2d05a58173d3099ea2270b462eb9f9479b7833cfab6766489fb7fd4896dfa6d249934a4b274f261ff3d75b25d9b7b6a8b8b6b6b8487dc30c6d09180b3e5244795823365125d6d241791b35080b180eeccda7808ad3246c9b6d73e35c2360329b9c1178c68ff8fbed531190b72102c2766c1c91b0b72fbd053284bdfd3bd4f6cb00af1ef01d7dc6638476d55e091239a8cbe2cd4e764b511426a01f99b142696808a7ba8e47a3b2c5bb2fbb34c9b6a24417463edc8b9cb125ebfa570dce1a33a3b860be207f4d577fb27aebe7cb174dabae580bd897422fc81b012bb65745464f2b281d533b7aebf363c71fb979c5c38307cd9c15205b3ad215f0d736b17edda1f44b5862ff2ead73fade84dfa1bf13e44542b4308ff57766d1e12860a848ec2c4625679163f04184bdabe31c779f47630c164b978c58239dda9e5f04b6f2714d1d2664b4df12f2a0aafe82144b30290f20198de8af409decd1338af31b04124ad77cb2ca411d657ce98e6ea943be68a78e32b6be2c5e543fb4fa0844e05898788e286f42892071ccc9a6fd7c192fcba1756cac581a66e6b8de91e67e61fda078a8c5bbb7b70e8fc313f8788deb41f6a09d06f960da27bc465b9a3fbfa0a04194bfe3579f5fb5e5f365aba766e6052d28983cb9007ec8736eb4e015518859585239b676ec96e76a271e5dbef6d8903eb95599bef2c049050593f0c73e6e51306ed897c6a32089b3470b51ca932245bf86fe70ed97f2b11fcc073debdc683c8e0cef9a135fc0f053da0b60584adf6efaee6bb224b91ec221b4d310be95f6a9a0d540dff30b1a05120c7d5fbde533e7be4f9942f7b9d98eb5f77df349e7be9377a0df1327b2be1358235ae8cb2077797101565fa710a1f830ba2cc087c222671ae4ed8d1ed9f030c4dbdf1c490f66361611ff826949b15387c92d2b56d37107c83452b078b77c587e6ad76af90ff9bd67cf91536c2dcd82fa47b3fa7b8198ea2204a917e715800720a6446f3c73a151663f6f347e69b2864f89499a964ffc8a1b32d7dc2cb73c4f628976e52e5242ca772f968fc9771df8461efc1eb6f134b4b107dad060cc55ac1d86621a47619dad66fb9380c69cb276b710c0322623fa458df77d9a5c387d5a6ed1647f777dcd77ce75b9a1ff4ffbfb449492f16e0a8c29a5a45a751d4b6899aa2ae3ff506a26ac4e33ab9bee818a03a07a7afd4bdb13df410b36d8bab9a9507f99035765ce4ce3f03d20d285e1ca75c615cf1141059c7afa3469915bbe13977df7e7739c535d0aae766f568e3a41c8c73a61e2a190df1957a5567bcdafbda6d44dcbbea465ac7aa8e536d03770eca2406f0ae9f5bfd59bfccd51aadea4e8170ebd09b8be8bdec48f9e73746d5ecdec80803923f3d61e9db36a64f8d40913a6868f5c25b70457ee5bd3ae3aadd95719ecd09d7a0c6fd79d8056fc20e84be4ff1bdd29928bf4f6ff0bdd49e9885d77f2a05357d6844f9930614a78cdcad94fafc99bb8942e9f98b7e66987f614e06fd79eb07fedea13f64ff51b57a939259ee60673f9245311debc2d442ff8102aa5122d4d239c5600510f3f8a1d3faab25e3f746bab97047d9d3d9a625589015d9bd089ec0ca084c36b406e8af739f579523c270a7a41d4e3c9c77f5134028a0e762eaaeb5894e87474825ab29b4aac899dcb432989ea6a3809726b253aa3bd3ee78235353556f3d02184cbce1c923f343f39316e40749fc80873081ec9e834dc6032d81dad7fa1e1d4e8e51d6e8e131c81c5a29c2cf22cbe18708b6a0ca4e116354807be9811f838a35d501522e5b7e5b2efbf248f90c44f48cdcf2b873fbd73e2bd1edaa07b176c7871caec57564dbc3dd8edede8d87185bbe48fbe96f7c8b793c5a46ee90743ca8ae45f4efdbaacb17ef97cb9f24bf200e94742c8933fafbc209f3efea0fccb9ef2eaa2b1cbbfd9d9f4af15b949536d6307241f3b758a44ec9397cb87e4fdf2edf181ef860fa5bb8965ebb29d0b6e7e4095cbf2606d477df7de2efa6e16c04633d89e2eb0a701b687c1eeeb029b0ab03206bbbf0bec36d0af953af7bb2a07fc87b0e62eb0dab658cd29691faf110fc0dcfe4cd17f3e4328e5fc80d302d9bde3103c77f170a3bc81224f72d394fb2a9e7a8ab679bcaa2ed69478b953f535083e617079b118efa8e34b050b6cb9f1ec07df2fc483f061613f0480f4c9c1f2c783bf1dfc76d4d9016f459e85bf481ff8e7adc8b762df8a3a3b58ae26bd07c81f9346791369fc8658be55fe92377d2b7ff18dbc8956138b12ebf482b84bf809f4b1783cfdc4983bb0eef40a3048b03e9a436067814daad8cf8392c250817205f6b0771d0c9511e184eb1f1d1e1f116f32a22225a9d16d34518a1e951495e4afded0f2d7f8f9f9c3b2e9af8962e675e7b3233fdeadeef9d2b51b370c4c4a4fd8beb1a9f8d8e429c78b776cbe33218d90c4815b36af2b7d61c68297e6cf7f69c1c297ebeb5ff6c91abc66f3ad454f4d9efe6c71d3e6a6e4c14353766dde55fcccb4494f166edabc7e48ce738daf2f5df67a43c3ebcb96bedea8e84d3ddb42794e0a80a5d2dfeac336783c435dc0ce9878e596030175939343e556f2b514704d2bfd89e52ecba154af79127281be85e538524d558589b0e75d8ef2e8b5502f7fa779f2f7d9baed48e30fe50be45f4ccfd27061d61086079964dff6f92a5a2a088246d0781bbdd85e6a46ef4b66e387c4801e1ae1678fad50ba682ba14fb9e8037e588b9838f741443f65ad722811c8d75f4b7f5ed32a7b25b9c4c7d12ffe491f7ccd097c9c6d14fde2a79f943639720966c23f2d2b70ad5c7bd95c6a16bee3bdfe69d9ef6e4ce4bdae5c71b4abfde7ed6ab93feded02cfaa65a9243ecdea3a40bcf9087e3b689aa833635535cc1f0a6a045c05e160a9f5249ebc9b1a17dde90a0af97ee4b6eaea6d236bb655556d23de55db95bf6a466eaf82f16daf3788791868671118fd1a07a750aec2e885167daf206390d29624756dcbf9cca943bb351963c664648c1dcbda57be43fbfbc664e2f74cf58deb6be4535ea267fee9184bb617e9193bad5b8981f7e3ef0444a5a7802471208192561a480cf436f9047cddce3d24a4f1d7392d6750fbc95e4e88c02e1c5fcd5c4ac0848606ca743aa0a641a7785bd3122d2e08118a726436461941f2cc7eedc71f5f237ffc7ce4a1ef5f7de5bbd6c7f6514fdb5568a319da2851db1860ed0fd2198a364c64e498a8cc9aa0ce4dc0b2646fc2ac7a3f25c67823dd2debc81fd08c9c70e4217ed877afbcfa3d7dc276957ab2bebe406278916f00648d281c11e68f7481d18b4a018c015fa0b9b6137c83ed04ee19742e1fc78fe7d156ca75b29572742ec85c083bd205964b9b61de3701eca8ab725aa5dcd35d6007c8413e42e803b0e300eb68bf6b873d6387396c89afd17a5ee227000c830fdca994bb5381b592fdbc9f100bb067bbd4b99d588534613bc09eb397a3f672cd002b61b0935d602f90d778513000ecf98eed21aff153691fb6e6f5b0fa51876589bd81b4cf4013ec68078e9f1d095967d9762873b0bd5ce413d2e46cd7fa98bd8227242edb04dbe48191a4df717b2d847b839f4afef3776df366be2584987bd98b417fa01c7f1fb35131ffc8e259d5c73ee0c4b338d5e21becfb1be423c7f7cbecfb9becfb9b448931b9486ee45fe2fec5ce86de6767436f923b6f78763a1b520fac58fe05a495fb869d67bd7fc34b3dcff272f8cd180efd39cffa6362efe6955b305c29cc56b4efa147a0f3678f937ed815ac0ff2f3f730bcce31bcce215e504f23df444efeed9898f9c604625aca37d1a1b697187e508eff91d5f701abef031a6bff2e0539be4729df112ed4dae1dac22ef028058ef9a4db3be1d56dff4ebeb5949810a58ef87ccceaf9b80b3e1fb3763e56f1f958f51d399b9f4176fc57730b26c993d92432839f41a7dbee64770af9193cbbe72b7ec6eafe8cb4b1b617ca8de4867a2679aef39924da30da2ec1629903ea6da0d5dfbeeb28f73394c35ddee91d025bc2aa542391a9dd0ca4d83135a3a19e48f14bd6c72fe9230c8f2fc5910e3bebe30eb846812bdf41df8da6ec3b9e56c20ad4f90cf420f706e5452d8d6265bf5072f1a79433d02fec67a0a71c67a0ff6d7ea011f555cf4ccf2967a69cf75f9c991ea4fe94e7e7f00ab67d159ad2beededf341d0a7f90a9c8f51e07cccff597b304635dc56be8f6005fd7ff0d378cf9843fd3b0ca3b53b98a5468d24d469ded458f58ac9dd1ba74e048a90845c94e7906d642830f7c6ade463f2b1dc5beeadd8eea19dc0ff413b49ac9d22b2119a1842b6c9739c9bc1fb08dc5641867622c50b6c2e5c201f2a31afe1fb15f6bd857d6fc1ef80d7039c49b85fd80152aaf49486e2fe9f408cc497181fe06fd88ae85172fe0ff29afc95fc83bbfc83fc2f655ebf05655e57cb4804ca102882c584d75b45fab4ad90bf41cecbe9a027f6f02081c42ca72a670fcf7029c211e15ee6a3006462f45944f1a27f2193cbd07ca54a2cc60066df4b20be22fc87cf8f9e016ca6d33b5b45fe06bdfd4f12f09ffd6ecd17e55357bbd4dbdb1aa19144562f57d885965a2dfa3de8a188fc0911f01ffc32fb0a4700efbb6d53f91b4a0372cbc566b7fdff912fb41eb97a55c1fd55ee07e110ff2293e763adfdd07f270fa2d034a726d8294699807e2040b09744c7c9053ea1c0665ee5bf6f0de2bfffa1b5957c75e38642cb57395fe190b0953371df29dea2cc1c3e559c2ba29b1cbc913a5d83ae7338907ca6d91dd1288f1b4321a3b0f6aff3e13bfe5057593874f3d29e6fc03faacfda9b65c1273dba751d32e2f069d83c460f395c590d9a37bc9d5c1f30fd1614dc087c218c6e0693e2f165303a49d39049155748c548b99aea2b5a2a7e961f1d491eb6fd52e1fb5eebb737de7df7c6b7adef4195c7b861c271a1124698f9910225074f23d0022ab2476c35626927436204ce1b74b0e00bba59b2bc82ac94c92af9e66164c34f6483bcf0277921d2ff24795f78929efba77aca93ad6ef41c8a72087d98cb115e132640abc007283bc322104508b0a83f20e82e3f223f72820c971f3d412a49e533f2a364780e269f81e4f0e7e487c988e7e447e54794bb8e27391fe149613b3b130be2b6171d0ec421911021eca7c67136a61c4a6995cbf430747190af17c76bd858d4390a74c8850e2bbb66100466fd64d944a102462c10945198be8ab6e274fca653bb1f21b5ef557c64fbdf4816723d7fca94fcbcc993f3f077ee9429f4eccf3fcf21f64fad9f92c905399327e7144c76e2d915403b4f6e6ad1e15ed80b605af40009b2f5344e420f389a49f8d4929d72622fc29d33d85d3e4a1a8d54cd4992661c2b01cba59fc1c071064f83a787bb6342e899fd539d0ebeeceaa3ef3364854c6e9657c9f24a60fa9d1709d7c65d6c6bb335db79fe5eae493827f8703db878ae4579c31f833b383aa8ade388015091083f83d3e8751a7ca3c3e97512b31fea26babb519d4637ccee4ac34044e01c91bfc59db8e9757a37dd2dac1e91d5c375aec5cd5e0bc7eab016dacf701cd5705a49236935edd5712e6be3ba540683dc0b5f1005c607c60f8c8dee1315899170f10551789877789807924971bfc4ee8946c5fb318b2333d7f8f3dd42ee7df4b6c2c682d8acb09421a4853cb9397b51f980444bb295b420a0303653013cb1257b71456c0202e8fab75f484e8bb25496bf7e26c11a155c384ceefbd6c9a4f428f3f0f2d3671232227a16b0f8bf7790f9c2793e05309c8ef29bb2f40571f8d0a4c6692c083f119de9137e5850fbab6fc9412e96bd9d46ec2d37e4556ce4f6cee3a2c124c0c86ebb293db62d675979746a64422669919ebaad6045514c62c4a06c4a76befd51725e44d4b0eab73f4acfec135e3a1a168907b883c2fd625f90557e84663ade2b790b60af33d8a52eb067b8e3c211b1272f8997b9cef74ada6157bac05e25cb612fa9863a7feaa227beca3d221c12a30076b58b2e788cfb17acaddf02ec67806d51605b14d8493a437892af03d82f5dca3dcc7d0eebdf9f00fbb50bec24f7b0f0a4883aeb6f7698e3cec933dc69e8833bc07e0758c73b27f7923ec0738700f6879d2e8e3b27775009e6c25980fd0930a73b2730dce749b0309ef700392957f17ce3cf3353ccbcceb24590d50f21745d67801219b2fd0a05db3ef849b6067e030926e427d993d9a6da7af0efb0153b8ae9137fbd67e074c2d788fc3bad03fffd6f84ee25eb042de812ee5c8c35da40a8c8b197d89db7b32ad1c96bbe373bc3e3d96307c575324fe438e6a8de0b7d800f24ebc8aa773e2051f2271fbc23dfccf6a6bd30d9b5cc5f7cba35c587501d87f102d52d7b5a0741a0ca2e0838a28e281ef870bf36abadda5beed07a3b060a16ab369e23fc391222ffeb9c6c3bb71130215c0e1fc3ef151f07a949a59748141785845bcbe2742eb09f2922d119fb917850ff2c7c0e89ff8dc4fffb45f717f918bad2b6821c958b947d772fbd8d47ddd8883758ec1efeed3edd38e5299b939a6be48cec2497983451111149fe7c3c9fe48fc66813f9dc7479022172db84cba617bd2f8f6b6b1b77d99bde467adef7d0f2e587ee233de5efee3bb47cf943f7c9ec0cf618f7bdf08870092a1c688d71d1ae2bd5d2de788449c4c645683cc25f143511269aee2d7fd9888e0b1710b3f77fbc897981fc22b136ca5f7a7f4f26bdf6e63d7bde7c9d4c92f79c7e73cf3d6fbe26dfcb313f5b13c828e147f10710ac2cdc402e95ab6354ad1d807e808a0d1a745f2b88f416751fa8831d40a79574759c16d63ead30cd4db14fba31fba49ed927c3c37d7d08979a3c282e7c60f8c06874f612111ce463f1b5b8e930f43b1e43e1b8b013513c06c543431f0fdad9909f1465c1cbfbcabb537fe28805ffc0e2737b478dda7b6ef1a2f7f78e1eb5f7fdc50b4fcd6f38b560c1a98686535f548ede483445b363a3a6cbc76b7af5ef1f3c8a8c1abdf7fd4598d7fefbae869717b2dc58e6c0d1a33460f488c412bf77885774df3e11c06b0fb5b5480f815e8334c9e026338a8064236925510b5b25ee9437abb150ea1c4fa3349c8e6a74752e0882e4183a3835252961606cff7e7da29c89615089814f8198c35fe6dc819dcc099d09425403afbfc5116d332e31295eb942c1c3a4baf8c1c2851f10bffbee237ef8977cf1bea6ab5bb65c6d62ffcab639cfd54f7e68b6e103c3546bf5d2a5d5d67186f7dd661c985cffdc1cff4ec5585597ec25f15fea5dffecdc91bb6a53f29754572dcd4faedd553de759ae0badc6009db41a51a3156f017a694489d1498774d2711aad4e83134880befdd7749294e7527f4b23851ab0cd3a3d99b328376cfe9644349acc79b67ef281996e1f186a33aa962eadca980a7fce7e6872fdb3ff8846f39e9d53bdab36397f6955f592fc94da5d23e73e8b3ce64ca3182e891b691de14640bc102585b1d479843ef0711e21e1eaf40a7df48c3e3a27c642ea84c784c7f48f8e8af83fa15094ca52f884dbce537f4b9905a46cd53df7af5f332667c890ecb17f4f8afdf49d2df3e7df7a8e4c4a1938301965df61fc09e12558630d9c0f9765b5bac162023b54b15eab1378d823b975122cdea248aaf13761be068958c6e225f8b8fb289157d4a046de6e52206c5fe8edce648a875fbc3dfe2fbf68d9ea7bd7afdbb366a92d6e1f39b38f3f4106c96769003ad4b25d20f1f25be4d0ecd97215c3e7a8f084781eaa8ce35e39e6a6e579d010d4db50fd389d5ed2ebea992e30578b23a1d77128f6520a42b04643c71b4437c09b6a683988e47da04c7fa58c74cb3f2b648d71caaf973437ff4d0190b383313a6c9fa888f0b0505f93d1cb3dce230e0902f430ba23411cd4b0f0463402c6fb38e29900433019d4d7820ce1efe7efafc435a9dbb3763d10ab70999c337de1bae8817d06f6ea9b3eba8c92b93327cd5b17dea78a27e96955131bf9130e1a023d4982fca638a6ac97b947907f4f49eb3e3a2d636cf58888e0b858bdc6bdc69a3f12d705186f711f7b836302817898b54cafa1a06550f5ce124c7acac3ee2180be58edc6dec47a1a3c74ee9014cb7c7c50e3f2e9e1c38eb40d26831a78c7a17d794941284f295eb37cf1269232fea88fc5fbd2c56456cb89132d364f9c03f4cc9acf11ffd953a6cf99ad0c3f74a66a36be07041c7f6771287a7221dc24ebf8100dd569f50235e8dc89a807895e148a3ddcdc2590f9457e9d86e2219556c769a77106bd68a8e6ec6ecf0c06f4fd6d10cb314845af60534f93c3ab200bd6e0eded6d327a4a3d4164883725f1f1fe49f1bcc912a5b144593466473f22e2a3c823dfacf8f0d8733bebeb779e7cbd69c58a1bfdbee927c79011e78e1e25fbb7e5633f6c6d32e1efbd576e957f7cecb159b3a063ab673dfbde539cd21fe12dc6637e5ca89dcb34b08f8b180e47ab216c79e1d8e4e2c6e925c67a1a8e715968af1efeee7eeebe5e7fc565308534b874a0afd104c5a1c158e0b8753889c8988f67ad23eb665656c6a5a5c65776653d1a70cb84911397cf1e1a5b3b70a872b7877f5ab82c7e080d86704d5637d80b40fc213a3dba7608623ca5d1eab59a7ae00bad5e77b3d4de0b740359c3dc34282c021fca90a7587efd2dffac80ca52c13d8354fffbee211e21f6debb77eebd2818bdcc71b0f75ac2d0210fc6766cef3cad927f279a1f3c6ef69cb66aed24afe5da86aefd07a9dc8b78be35eebefde3a64e63fd9fcffbf0a9e2e7cc4293c2a48cffeadcd72e47499dce7e9dae9393f313f78d1fbf6fe2c4fbc78fbf7fe2d051a3865a6b6a785f0289490898048037480d7eb50ead419c92e9ed7c29e889bdb8686e897219ca60317ac11e15c4825f07b5278185f18e156609b05f265b5c22b130993c7acf5889f7997ab683389e5faac2f19de24abc40ef1b1a42b890e8d0e8c01ebe260f038b7fe0ae44fd54af42638408e6514971e063c107c478be9d60bf0b4c26ae3c38eeee9ac6c95b72ab3c3e0e7bbba9f6d1d95f69435659aa66f92de89b53514a6fbf79f99859f11a7d8fdec28cc4dee69b96a62d9f647ba331bd60ffc88c911ede926e506cec00c5469309fd3f04fdc731717abfb8d8e955dd4a3c55ea3416ee7f7306fffbfa5333669c5abff69599335f593b61d2c48913274da2b7dff4f2ca55a766cd3ab56ae5cb371dbf7dd64db7dd76d3acdb153cf2e80512a74965f6bb32e5229b2fc7e3b4e0699de0a4900459031ddfbb188f6bacdeae6ebec332e97ccdb8fce359b1b9390306e4e6d20b7c40eb057e56766c4c4e76ec802c453f2a83cf20fdc2ce3de3a8c89ee3da471d1d97a176a4f8fb56ff6657e1a23ac0c738c1c7e0acf04585067dc0d529ca15af9a798f594ce1781b14d777bc63aaf80a805137320986449e7f4bd7637ee5fcdbcf93acb4b412e1a41ccd07ac1e5abc73aded3af9575641a9aa310bd9b00e7ab0bba74ede43c6757a42edc179449a8dca136a8bd171070ed4f48a2355cd5f37347cdd4c6cc2059b75c987ebd7bdbf145f5263fdeb31f623ab1f6fe2600850bc0baec6e573783f8b342b1e90980ea344358136c8e29f496bf3bf1a1afed55c75443cb7f4fd75eb3f5c425f54ef3abe2fc48817b8442e175f6987f4a254482322458550e48b39d0c4048a923506a905c91a5d1ab45f4a1d8301bf62632ce69e813e26adc42592448d720dc529b4598462654db21b5bed5ed17dfcfc45f5998a822befc762a380ec806ce6e74f879cfcb6a7cd7354754975e550f9daac15b7cea263477ffbe233e742affb14971655d4e41069c6928d75644ac54daf7806640ee2c5e482cb3d32e2444d7696fcfef17b63f22aac83d3f2fd67f56d9e347d319fb46dca032f3cb1b77f615156bab5b0c7cc3e7bc64d5f2e0a71fb2a67dd37929e75f34e8a1930aae7143763526ce2e820660319ce3da3592da471112043e7a387411011b98c58204b00012215132dc5bbad0227d6698800c4abc10705ecc6a5402b089797939e9a38085db7f9781bf45c0489d0e1dd99443f9088d85ae3083f8316ba28b6bed82705afb80d4fc4573d8af54e4c64ca05e4526d7b3464edabb91101862063ced9352bde59b6ec9d156b4fe744f87b041b33ceac5ff1eef2e5ef669179e54366c405457a18e28cd173ace5f3c44032b73c734e5fbf684348cc8099d6f2b9422a99690d0ff2ece99571d3e2b34b979d5d3c636858b05788d7e0598bcf2e5b7a76893cb4e4a6849880fede9e89c63ea9b38b8a66a7f7f68df3e817dd3f71169b47fb988ffa1fb86058c34bad45e8a11f8f512811b83e401ec1f12257c2d332c58629f23cb3dee35412f98a905e848b0cef151d12ede7e3ee26095c3009d622b1e2fc159f846c3d46e7767e54a1117b461e29f9aaefc8132223e986c71ac24fdc3274fed081c3b64c7c8148ebc92d570eecb9b062c1a7a716cfbda97ec11cef3ac163ce434f06067e1019f5b2bcfbf7d437e4770fde7a65b7dfaeef6eb94276af342ddb7decae863e3568b7957f162b996c93624d84e58eb8e9051e1f3ec3cc2fb6df2212945b44821a7b8d67b633dcd07d8ca2d4235af4352be77366e24bc4ca1b59b4da7650d86dd392afe5a0d0cbbbe8d7f4bdbbaeda0e65dbee627cfe99dc26e631ff2151ecac8070eb048c86aab480dcce13a72bec527b1446314ffeccf6a5fc9978ee5a7ff1c2f500e97da8afed6dd9c2bb4be95c00f6017ddbc352caf32c50214ac484f2754e37ca04f546998fb7bb9b46442ffc180edbc4d8393e2ec1e8c4bfbe461f696e9f11e15eb183d6bff3cac0cafe3dfc722d2b5f972d1a5d8bfe2ee1c7b39fb8e9bfe5c5a61bfc6bef2bfedb846fa05f5ab43b11e58db6124d9912ec21a54a0f71bde4d9e57f2da7351abd590f55735a02356d26c32fcb39adcfb7d05fe444e1e0f5182a5c617c3ab1ed6d314cd80c3b68b81255dbcbd31d46041085010b02f106234678103c4fc5a593af535c78d5084409ef40494570cf3e513dc383c3fbf511a580687fe50e2853e395eb9f6830422e8d60daadf2805d034b95af74b8b479704ecd7def2d9c76a2b0b9ecc090bc9afbde5d50f75c219933fcd66189f298927bc881923123369693b8f2e6c213d317be735f4dcee0e6e20345cf4d5ff8de9e51798337576ca8ac2d954727ac21fb61be0cdb30bc56d993814ac22aa01b4a8f81567f9d56c30b0ee3235efdf236b2ab5f44091f091393ec06f86e796a1bb7e2bd73efd10bf4a2cdcf1640fa91e7c8737236d699cbd7d39f451978b52f77a2e8f040d8363d8d5ea0268581020c229788ef189dbf802e8252179aa44330de9648ea39f52cafac043dc57313057cc158ceb6e181ec2016b2c10e724bb7f9ace15db3c0b652ace6c3d78ee578c5dcea8feb42afbe217d15690da625ae0b7abbbca6886b915de4b58ee25af28c5bef6c1c579d342026c3eddd1e0f6da8bd73d4479ab451c9c37be4f54a1d98c0d78f1a3775ac56f2ea29060407f60cce999b3c3641ceaf99b43da66f82ce8dd758fc8302d978cce317f255d271e60fa3deaad7c126c93321b5e87030c6e783ce1496a86b1aeb344a9ec4a9d32c70104b779b0dfaecec47036362a0270db5cfcc44196f8cefc6db4762759dafdbf71724af99b5b96b2a2b563f9095979765cdcbe31766c6cce4d3e5d7622bd2362fabdf9cf958696e5e59595e76395b772af9797c30cc097fe44f5f1fbd4e50c31c3151b44c89aa25288382feddd8fae04ffc45c740282b83dd4888c12ec8d9a75e7df5a9cd4f78bfd7634a467171c60cdf777d1ee1e71dddbefdc8e25931338b2a2aca66f79bbd9cd1b512e89ad24e5737987746577455d15108c677a22befa0abcb6c1de88aca3d08d2ed746d7f8b608c5724fe246769bab1784dc588d5b9b533bda40bdfbbf9ce1080a6d6acdc5ca0ebe6fa659bd32a62496aeb2b3363321f2bcfce2b2bcfcd2d55fb55cff705ba9a60054eb326035331bae2ed74814e6bc754895a66a76f008caba73bbb856a22268d338dd540588cbe66408ebc75e4d5571fdefb9aecc90fcb9c107c3664bffc2d317a2e5ac2d73fb467e7130fdf33303d2921ba7c34d93a16c7399a5f4673a5aba0ad4fb0eaf5b0eeba612c62079555ffc0a52c9e1493e849510906992e9680ca41f62dc305b4c6eaa9c43f329a22c28c46adbe27c8fc9684f88e8170d037cefe458bb6cf881bd323c133ccab77485313bf8c7cba7fd93293e67e58ecbd83f7cb914837ba864f07ba85c01ab5deead68368587048862adef4e8cb5109c615646c8d4698807ef9cadaa324162b9177d1cf5905ce8e284766c2ee764c7559087d9906a97ec5fa9afbf60cc247052cc8640809d1eb9dc4da840457cf5724be7dbe9017d73d6f7a595f32f8ae1ede934614ad1936626dee98d946dd771fde95919b93999947d78c288d0e0a1a35373a2969ed82e55bd24be296d89a966f227b8a73f32b2af2b7039af3f8657c06f08489cb471d883d11c361f283de15b210af3856654ccf29c67efab57fe3540d0701a8e1584058d0ab1a8ed1a1e0306c49cd85af03e68d6ddc79213b35355f68919b60993898397afd64b98e4c8f4918a4ac7bcb488d46cb744335f292bfe3b17329ea1f4525381f8a513bf475d20edbbfbb500cf55d15c379171a63b3410fccc98199badcb69abe94deb76f5a5adfbee9c84f6dadb489e161007e2a57f008626e55d135988a877dd5aa405c7a70025e73426f699d6035560f0f779074023c02cce15e92be47b4094751527d1e9a3a2055b97d6ca02929ba6140764e6c6c4e8e78cd3677e498b08740143def849f3266b9306606aedcaa0306062e27f671c3cb4485383240121078683165f8a192a8a43bc26aac064594f436c1d8f560948a4fc27d3e4ae33bef82fb3922ca6d442ffff6e40068345d9ef5a1dc22dffd7de2e32a1ea406f0e0b9014ae3ec8e5e2112884d95f62b7b3841d8f53c76e0abf7677304e68474bcf5150cbaceea125e15dbb830bcd9aee3d1c16db1625261ae77cb4ab41a8c7f53ccf4db302e0c669b29dc62d4e9831167f5054dc739e7f4c7bc77bc421b33732bcd11b716d6adfe776aecc094af526207a6e2f0df5a6acdaf1d97d7304e2e270d51fdfb47c9b791f9bdfbf78f9437d9f903d6081fce8237c498cf2ebbf6efe00a45b9b74f7dfff82e73ff4389f7af1fe734fbe9f23dd9e3da27bfb286e35ad4c9ef6999937da6dc85dfd30eabb64f47dbcc99274f9d7af2f0a9538733b3b333b360aed73fbd75ebd3f8f3505561e1b0618585558afc378f36f155ac8fa118898e07edd31b55cb62f6e613cfed955d8eb17d39731856c297768c0f1b190ecb319b3fce7e10d92b3ca3b393bf79dfebbdeac631a9a1b87aa6afb45a151d0085a9cb628729624356ac7c886c77921d70ad6ee253541c93ad094682b65fa2e0a8bc3d2c63263846b5729c8225e8cd4c4110b0f3d2e803d10172d745953861c7a75c907c678d50b6e1b1338dbaefe59dea1e0c6b42d5804c651f2e1fb84ceee7b4052bf38416800c65e4caac6e307f29a76781359453146f472cc73266a629e6d94aeabc5838000a4b1a396378b89d251592fafb46aab3f91bbdeff8e490505382d15a8d53f8e6bc2c8f333aed9038f951c46514cc2509782902f5313f4023d85f2f080e954cdd7f95f5bb5dde0aeae1e30dfb50048910f59dcd2b515dcd2afeec22f6038b1feebdc9af3e3929377ae0dacf9f686adc1cbbd4776e4c1f6b58e296cfcef0f54387d40487f9f91903b5bee1db27d5c5f4ad633a4ea8c6d473ebd446262bdc44418386593fd1aa879945dd89c0db0de521f8249a6258055cd49013c838890904c083e578d52d44d151d46c5d73c0aa6334459a304430ae14f14c3800eced91d2225924bd55ff5ebedcecef162e454715854f5c5f5d2daddfbc5fbee8ed45b4fc5e83e7e819247c3f1be385b0165c8339081c6a444b030b0ec0c610b40e91aa9444b18f45a707c1cfcea146fbdb5314fcf0652a59ca968394025c1c02a0eaf593c91df29db01af42537d956c3f2c0e6d520587fa6439b06e683184f998a711a15316f26c5cc9b09acde0146411f104d48bcc98f997c4cf18464cb3ffd566feae1e616e03df7aa7c05e789fcc980492929936349946d35d4dd17d6dc47a1ee5e680708f494d0a15c315b6e8b4a4420a8badaa26fe88000d848f1e420de5f6921a9fd0fde12a58405d210eea39f933c7abab9877a659c1dec156a700bf448f9fd934b15063f906d0c1588c3d9b44505054b93cf9e4d5f945fb834e9ac6df5e9e0c903064c0e3ecdfa9bc6d6db6b301f22ad16933bdabb1c5db66f5a90d19ff3f70ef066ec6172c2094f9f545cd23e7af397a13e615e468b5fd6e5f73eb95ce91be6e919e25b0e7b563e491819926d89c80c1929bf2e3f3bbf576698c51a325fa137bd9d9fc3da0fb386b823bd957b3245b8a4b0d026157ca925c0c72400394c49fe7e89895151ce74c75935a184ef531ea395e48bbfcdf3f6d61a827c965f954f87edd83c813e721f0d12610ad29be54f62c72526d7c6c06054163562dbf3813ebf40db6e78731aa30212b684d85f7d1495389e4516dbbdfc8519c31811ec3e2a7dcdbef3c968f918ad954f93027ed902325c7c7cadfc9c70989d4bd5f377492fb3b3cb1265c7f6b76f34851d371a94afbabc6665ea8da98b8fc32e7b109e6c8078dafacaa79fbe72ead34f5e696e3ec0d77f79e68dafbe3e73e6cb93172f5dbaa8fa2d75e0833eff461db3bbfc532e833a10c0a6158f3b351c5310ba3f4b52d1ebec18b0337a51bc5f9429b2139281ffb28cfa2a2cb603aa6352e43bfd479369be974642ab73607c507fd47029c7ecee17ffa9e0c3fc84ab828f45939044535af4e7df45f9872ebef9d5656cee4d84fa23a17e37aee4a8e22255398f307194b9c09884b970b0f02802843a5455aa9dbca8da3d65283b48bb1f55c2bc0f5af0528d91a49b97266aabb6f43c058d5907463c3b3abdf515f44d077c57006311c8ad3aaab8275704df60e59ca1deeeeca7b0dd497931bb571dccee55777265de29177b51aa64a0ccbd479d33b8a6c6ea0e0503b9c0a830ef285c664c4edece2df681537c9dd793c943d3cad306177cf9ea7d0fbf16b172430501e5ee00e1faa7870f1814db7ff996dbe6c54e5a5098ac3dc6683a1ee6d874e8573f6eddd108e6c25c4139e6ef3c9917b6fbb166fcd0af4b01f5468ba3a053761606bc93eff37ea49f4eb502385de371f27d8e5db54703f355dfd67e35e5b199e4321936c45a56913d73665a514e5a7af9d7931e987aef2b73aa17364c7992afcf6c2c0deb3b20aa77fcda81bd23a37b871537586f9f9155add11a6a8b0be70d55697013ccab5edc61abbedd47ae626c0be724811724181aecc55c4ee404e8280b6f05833515ef94b3e8b628c64474c84b6eee26b335b6733ef4e84a9db223dfb24d9395c3dbd6beae7df176a156125be7c444953edfcc7a6c1ab9220d4bcf281a5632f72379343d2e7f35b669c4aca780300b4ac27bc7c5f44bddb44c3ad1fc249f3ebb60787d1ab43719e6fa16a007fa801f6dd5b7fb8057d7c44eaee0d96466129b3f93363a805591cdd4c54fbcbedd4fbc2fa06db4f0be93c95612d9d8f895d6ed07deb68ff6b0b534af5cd94c82e4cb3a3657ed787972771d25ea79a481911d905ecbb17010ec39c23cbc092b906a943e84f1e8389808e56afcbb707b66baf62ff25a2d1db2b1a01a5d72d528f696ce2e88e3f1890393a4a0639349c5a7f233843bbb74e9274aa77ed67dfd35f40bfa738b3aef42b9255637279ff70a9923bb737d5fd8eea3d96ec475b0a812ced05ec0291b9b411d9ce4879250bbd52da9c3b5b9287492af89b7f31af979e643e3c8f764787276554d765481dfd901b44e2e0dd4f82e285bb5f75dbe3eaba1202a7ac8a084c1a1c1a9e4d889d7a2d3b72e58ddaceea773606d09e2a2b82547bd996b79a56f51dd79982f74f230cf3a17e1c8a9ee6af6121df2d5587b04f7249cc5dc332a38cadfd7cbc3e006a27a1009d2b5db159daf503a3ae7500831c0de6f939e5dfccdf169f78ed35ed4e7c4d48cd4f6d859bdfcee738732ababb2068f85ed95af2f3cbaf7cc85fc4579213d964d1a5cb875f6867d8f5ae306660e4918348453efb6cce3adcc5e1482baa2ea4f1ab867addda9b4c40eab6a1c7e9b79e50624a81721be21cc63339a1bdb1d09a0d06447b7a3027b6eecc3b3d2065dfd4cbe18521ab1f2d0f803d33347546558ababf979a9cb27e7adb2128b7cd2cb6ff5d2daf5798f650c8ccbc8881b9881874bc0473e6c9fb61e55446665548c7649aad02e3d07c10447e98270d3d42fcaed76c575be1ecf3c14b96a07b95d1e404fc9a8e6dd223d7dc276b32abf2c85f1477f7189dc9ca7fd34b47d8309ede241bfd0c9833e1b7bdc36458188758eac1d32d45883fa45e33592b801d189fd1215b7715e1eb8343a0dbb6b27fb52774ef6c98ff38ed42d1b913f69dcfea9539ac74fc94d189f3ee3c8bccc11d5566bd5888ce49292e4a4926250dc6666e4d71b7486ba0ceb94b4f4294333a7c3c8a58c18903173e89ee4be7d1212faf44d2663e3c323060e8c088fb7cf8dd9c00fafaafca0b8d8b7f343779ef63b337b8413b3dbf9402dd181db9df8c1cf4775caefc40ff63d4351f755eef065e6d328bb0a4b3e98ca5821b77f4db586b1c2eb87273fbbe49ba7868ee1f9aaa1992347f2b30b17e79b83564c1a52b075f6cac74a8eed7dfd3fe4256bc2406b26cc36b5cfcb801f4e317e186c4d557d97e381234c7de001185860693cb357eda602ed8e1dd401e42dc48e7407ffe5e46cedc3335313ae7e4abc7a1559563e3cfe81e99955559943ababa453698c1de42fc9504f9f354bc7aecf7f1cb8360358c28afbca267a89ba497f701eae7cc4f9fb509ce77829299ec55ac4456453ffb284770a0b82acc9ef3c217c32eaf433d9b7cadf2ecede78a8e10a142aa097c819a8cfb33b9f70b063f8a3b06b1a421306d1a87825765041b235a8a0f09d41e5fd6b46d24b0d8736652d22c11bb28fbf3e6af18d45ec0d13d47b05eafda77ee0f4ed7ee0ee2023972ea597047db36d4833d63505ea3ae9a8ebeffdb4e9dbfdb44d59ba940082cdf4e5e61bbf635d3bf8f37cac140712753f7c3445445addfe140530631eda68470f6d680c6411e5958d92acbe72e5e4952bfcf90f9ff810feafd88c760a7bf95871d4dfbda9d4abfe48626d53c551274e28bc7697e0c9478bff61ef6c3bf806558eb769115fdaf9852d0e88fac2f62ebadd369b6e173c4f9c2096679e417f1cf2cbf46752ca6ba4288ebb518eefc5e9f11be58ef7e2f3e4d37c15d502bcb74b78a5fc121fcccaf7b1c34947f8693e8595efdb4df997f9beac7cb44b78b47c96e6d20c80f7735dbfed033e9d95efdf0dfe67f90cd67e8ccbf20027357424c0635d956f6bb57dabc207745b7f2eab7fe05fd48ff0b8eee0c2aba40ce0f1ddc1f90cd6bf41ddd0f765b5ff09aef1b37dcb573178a26bfa033c85c193baeb1f2d2023009eecb2fd51d0bec4f04f71098f964fc2d43e0ff0d46efa771afa5700f03497f041d0ffe90c9eee12de17e8f728830f76094f63f443f810d7f5dbbee0e730f85097f0f9d0ff5f18dcea125e0bfdbf8b7a033cc325fddae1997638ef0c9f03f52bfc91e5b2fe89008f64f06c97f009d0bf02567f8e4bf878687f3a83e7760bbf89d59fe7123e19eadfc2e0f92efbd70e2f7059fe1647fd85ddd26f0ec3afa81bfabdc45b59f96297f00a68df87c14bbaad7f29abbfd425fd6be5e7a17d5f809775d3fe5968df04f07297f04df260ea46f3005ee1b2fd02793039c3e0c35cc2ef00f815061fee123e05e02719bcd2257c475b141f4b56017c844bf8ceb69ff858ee10c0ab5cc2ef6a1bc74793341e1f8977e91f47e4b9b0190db5fbc7617eb071a7aaeee01fc70caaa13c57e0de69e530fa1ddba7b2dbfea0bff139cce6186dedddd5a858dd4dd4948e263b2f4b98d187dc7be0c89103cd479e3a70cb2d2b759f9e3dfbf9176f9efdf42199505996018b2c68eb3a6b0bed89f1d6018e1822ddb5da25824887568d0e4321b4bda7f9d8b1e603c79e7e6095e7cbbdb25e088e59a9fbfc8d37bff8f28d373e7f80703569f2d6f04632c72cdf18cef6767c94fd399fde357620330b768e1da8d804c9e76fea8e3fc8a7b7be4277dc766c39ab07a3f39de10777133749b106778e9b14ef64efb305d40d34e42f0b3e48a70d18f0e0e841ada714d903b89c3e06b40ae46a3ad8fb82ecf6bece86baeabfb6e355e3598bb319af53d0c24e66bc6a123ea87f46fffec92f3fb86a4bb379c6ec54326433f189cbef3d60506cbff96b374c8bac59337588be598941f707fd0870ed8b5e18235cc721ecce1857ed220a615fd2d711bccba5254e7d59a718e2d044b069d8b6d1f41d21bbdf80a19983478e1c601dd4b75f2e799954dd367cddbdd5b92f3cab8b9f906b0a8eebdd27797b729f8898c8d0dcbad4cd13b247e975fefb666d50fbf005cc8760aec89aef4b04d1538953d5c5504689930d4eb190299df0f7c3b71c1e062d1461d7d35447925dad631abb756cf3cae7a4f7a49c3e714387e48c68960fd0927f172cc81d73a76ef6ac1efed1f111051befd0376f7c9764cecb2ebd29d57e1790fe047876898fe8caf4d54d7cc4a40412ef6cf72a26596d1327bea4717b7cee7db4bfedfcfeb973f713ab7cd60055dadbf3447e556362a165ca3920164ad8ae0362252598e279df788735aa587ef6d7d34f4e9d7a9235f4ade1e79fa12d36dfa7b7fd4e3f867642f17eb5bf37e52523e910c7b03bdb527597e88b685852a7cf5f1b96eeaede544e4e536bef41b9f929fea93e8fc592ebf27e7f8dc7d8f4b96b0feb87cccc08ef939d9292e7e3994cee687ecb1cd7d478f33e75cdfc1ce67b4fae37b7ccaa3701c923892851f5195fb86232aaefde6254fd0f2d4b4a18d85ec1840b0f0beeddab77809fd1d3dda0d7723d494f8543f029b37252dead654923f9917b92164fb78edd3361e5031e67dd52c2728b753d16e54d5b7d787b525e4ed2a03c5ec8d599abef5fb9f9d4a4a6a9e6d05be6a4e76d9bb7ea81dd45c9494545f18386b33eff4e9b617cbca0d7c9d6049d4bbb921a080cd0f636e20536634fef9e80ae86f3225eed012a92604eb8ba0fb1a0e4f691d38e9e7c3776e04d1b1f5939c86a1d149791a14f5f3a7ef91ee223bf6658b178edeedd3949c9d9d949c93938674092a5b7b335dc822e66d090e46c2d721965d197cc23f9f22db4523e4ab7ebee7fd0365339ebc231fd0ac63498ebc325e01b36d558f4172620e866745fbc983a30b66f42744284a5579f903e5e1ec8fb3aa7681c9ded3f5def6b76b0ff6c1bbfab7a62467251d9ad55951b2a4a12074f1d79c7b8c48cecf841d91949fdd2d3fac7a4a6e986ccc8c86f70d7bbd70d193a25357df290a1d3ddf58686828c1943b6a5c50e484f1f109b46262745f74d4c88ee9baceef3bfc29c2d607376e151bd6afb8960d3154f3161477165d099a846e2fb3bc38f3d5f87e9ea0b1cc95643c774ed6af7494a54ec613c3e72b0d360e52d0fbabfe9961c9e53ac0d5c92337df5c1db1397de943d664f6d621ee5f35212f3720c3bebc22cabe70c2e689ab7e21025bdaa9ad76c7d753279a2343ebea23829a948e933fcd3cce7714618d5446bbc62fb7136fb2811ec94a875266fc2f5f0f70e3605bbbbe9b49c91183b1a7d4c2ac21d4c3ef53065e3128e9c7ca77dcec65bad7c5efab271d9b756c897482accda75bbefc94eb6cf5a9cb7f5dc227a843efb5fd92bd01194b3bd22f3dd77f7bdfbeea20feffee083bb3f843a67915cfa18b9f80ffd3fd1c76ccf938bcdcd8aad6221f71c3d4ce7fd5ff9045b48536ca769ca73fbf6119ffbef57fa39abed4972827fa25bbb965b17bbd6acde39fd8f0ccd0c481e78e46eb2ab9ad9b5be69ccdcf0d0bcab50a83fd4b714eafb6bbb1620e5dfc1aed53f2ec53f6be891fe39bd4b4a4a1b0eaeb736925eb7669d385dddf8c722e55d55db55720ff0f73ff76fe89d565e9e965a5eee59969a565696965ac6ea1927bf427671478036bdfeda3f233a0f1d97f75313e4ff49665e23b999f235b283e0bda2606ba0c0e4482855c0b0e11832e1118c605140b0769b292073bf6558a9cecf92525831346364a37c6d6c6865baa9302dbdb8ba6af9e34a8cfa369eece46e40ff40c29704aa0aa9e83d1a58b786c54961be6486b119a7f761eba57f02bbe49a6036fa5836874d5a4b342db6050da61bb2ed37d047b2e9edf437f133d0473642f15d8a3e427739f4952c805f67f04d7638ef0c2fa7bbc8e7e23980df66871367f850809f11df07f8ed2ee17974177d8cd5bfd925bc08daff88c1b7740bff82b5bfd525bc18eaff89c1b7b9ec5f3b7cbbcbf2d3e96df463066f720947fa7dcef0dbe1b2fe6c28dfcccaef74094f81f66f67f05dddd6ff15abff0e97f4cfa61ba1fdaf007e6737edef82f6bf00f85d2ee1f5bc073d225600fc6e97edcfe23fa78f09b7007cb74bf8427e183d2c6a007e8fcbfa67d17c7242427dfa5e97e5fb037c2983efe90a479ea613c83d7c034c67d7feb2db199bb8626c3ac1c1d9c0d76432d9c58ff8e77c0df9afa29b25c07326994576f0f3014f5814e97c15cff98e7e6c26756427fa3d96f671188e48814f6de7138e13611e70510a9f80d0bd814e0150677a403ee9e5f67cf09be583fc9b051f17f941ded1bc237e06f936daf3f3292cff16e19a92bfc37894b7fd215d7759ff1621dc45fd7950ff6956ff6647fd716afeabdde0bfda65fddbf82617f96187d704b1fab738f2b72af9856857f5b7fd2edd70597f93607189ffef9ad75de2df24fce40a1fc8bfdd253e4dc20917f98b21ff6986cf3647fd03d5fc57baa1ff4f2ef1dfe1727ca703fd1f64f99b1cf5f754f3bfe99afe1a4f97f5ef1256b9a4e71fd22f2ef3dfe1121fd0af359b5cd2e70ee1916ef03fe412ff3b5ce29f02f8287cb2cb51bfaf929f7fd525febf7643cf3b5de20ffdd52576cd8f69cc0fe536a265b9d33a247227da7ed04c152fc2be6ee1a250b3e0ce29f740fab913c90df4270905504ea7253a8cb0c24f4083d198120f8231560ca29ee7b8f19cdd05ea80bf2c63c0e0b66a493d51ca5907b92882aed25839ae9b623535d6e8a4c43ebdc3c3512a1e929e9895943520a677429f84f0a8f0a8c8889e81de169345cfa4644fbbaae350729869a3cb179ec4133ecefe4e0f9feb920e29c93c635b61f1b6e9f06fd1b61b8d4e895799c5727ed6c0d89cccf8786132fb232e2e70d4ce9ad2513b478dda55535ab3ab868f704ac39fadbfa18d937f79545269e2d8da84d2a451ad9fb5ffcd1443181bfd64756c12409bcce3467093b85f95f1893311bd1708e57aa10e847377a290cecd8dc52512c794f818bc79249951e3493d44e7514afc9b9246a2d1543bca4369758cada92e0b621016569afb8bc2306269d55505f969a98989116cd46ac7544daa9e545e9a3fa26044a635352f2d2f312531253929a65f78424482f308faba1c41f33f1cd388bf18d3bf1861ba1313dba7b1c49f0bbb0cb7f4a83accd7c2fe66e0ffc934b8b77de42183eb19a1c3f9e03ed1311ff2608fa9017dac915b4dfc9439911c400cbe442206a90e5d331b3da99b9eb8cde0dcdd3513b43030634a02bd7a78f88b7a3d37c14fe72398a8b7c67966a4ff6d793ff460e8540bab439d5d566b37c5b55a98215807f73755c02c295ab8a06efae85125c5f9f949ea4cb979d982d50b57cf9d3dbdb1ae71e2f851d3464fab1c565c5352935f945f5458601d92989794d775d604fdc359f3bf9f47e60e2943f08cad453091666e85b9736df7ff668a4943b206c6e4fedd5cfb1fcdbcf6bf609f896dfb5133167df4bb59d9eeb2814f65bb4b8a50ddba0476179e1c6f5da2fabcaf6cbba18d12af7291521fee1796378ce54d137e685da3788a6ffb053dc55328b446f13d5a0972c7bb2eca24083b3a95a18e32b96dffd1bc2ffe07ca447197589951ac4c1fe169c0c91b2595b64b58c68e1c2bf3a3e639176552fea2cc41e1475a285960c5bbc8ec1287841ff9b39046bb4404f35314c82b960d9e5936982c5f867eb9d0e109f349643199f1877e76fe2009b11d3e379318841f49927c862429fbf8fdd046266be33f2cfd21a405c94225fd75165b5a2ffcc95f95823849bf15057b4c8b0f431adf7d59d0e2ce7cb2833681bf419fd00a1a2a89a853f408c013ab90e0004b0f8bf31b309dd451c73077f337d93b64e4c82143aaabc972fc63f0c891f04775f51048087f56a5a78f18919e5ed5f9b7a26b0bbff233b14ffaed4abc7691f2b59211fa7899a5f78ad1f45bb105d297587aac7081f7944220bf123b6412a47d95b484e955c24fe44d291cd2db54f8217aabf428a477766aaf49a5d135e1598d4ef5f99dc5462a5964ee166a30ea1fbb27c46ebe20b978cad38aee1c746b155fb3c464e6c56ee844d79889c772b90e6933b8ba9a16a97f88e7709c3f01aa54562ad461bf01df1fe55a3a8deb07f8decdf0cf902b684fce0fd2bb99ae9824879107db36fe13fdcecc27d510ff3d5060ba7c278b8da1ced9ff2ae6cbc14dc4ef1d655e621df639f98feb20bcd944e6bc4dfc36a99550ac833fa5f24a1cab250ad903aa61d3759cc80b7c37263c7b8d18a68d6cbf4a420eae6f26869976be5170b4cfa17fee2f98d919bfb59d145b9e7f5ed1c9edf3d2c7e1750c63c1d6a0b51163b9d66188eb8954a29cc00d239cb7d1cb030f0f441edf69691cde5b153f301665fb501ca2d1cd43c7e486869869333f77ac75544ed860cd3ebe41a483e213a3576c1c143fe1e64d6c5ecba9e4cdb6d94483f3fa5aa122ab5f2bb4db0c5a3fb69d9749db3c90047a31fc4c22468dc37ea2735f1da7a376afa96856447f670932a91eb2c332704bf6d867879424cc1f361cfd6eaee7386db9f83dac19c19c998be5b6a28f08ad8ec713b362c5237e943bd1ba1141d20a759c6420b08668a6313771ecd14c55891e9f5255e305d86817391125d8f2753a5528b4e7aeb1865bc27af57237705cdfde61b196d85ee65ee6d0103f1f43b07b30b3259b8c1eec003a9e300f07c462646edc12229df76734e976d863d7dfa0a30df21fb6660f71faecbdd564e4de9b66df5755759f3c8cae969fcf2d29c92b282a11cfddf843d05d8f11c41b37e887a476dfb4aca9fb6b6bf74fc55ff2d70f3e48ce4d1a96356cfcf86159c3272a7776da7ed4f5c238cf923f93c70bf88dca77a09f56fcdcf17d03ff28fb0e7415378be7a84414db0ae8cbe2eb9a9f29fa0a807cfa6b68d164f10e7f14cf8a3fd04892a1c48b216fd06130dab00dd2616cb429b7bfed47e18450ca05c2aa6eb50e36f7a2a2e08b4e7df04117c85878b2899155292fc2dac16e4c33f70c2c0e7ccfa0d090204b4f8bc5a7b74523054647f8e27186ddad3092d16c64e71c44923446b33132524819f6d2f4b9a776548edefde2944dffded87a31755b59ed8bf237c5db06d398a42daf4d8f1f3a72f79b0df3dfbc7be46dbfde33403e1e979ecacf225989f205129aa0bc2b7fa3ed98b40f86dc07ef1a7869083274313e652df421a4a0b381dddc07edc52221fee82b0add8bf9c2321ae5e7e7efcfdf678ba61f1db898ba3737656502bfa8f5d684952979fb135b0ae887f4c3e696d41583f4de57bcf5092b932e28edea4e88e3ff47ed7e78a0456957da7a6dae53bb1fecefdaee119f067112a7c5f78f84385ad5ba68d5e8636f95a09f257e9fad37fdf8809c6d6cb9ec4f9e2ba61fd3f3fbe5ac2b72b6522fd07112e78e717db578a4af56ec4ef80217f75a39bcd66af436fa0830d6ac63788eec0ffff8abedb4f1a36e3c5f5a2e585b1fb2296db5fdbbb4ec82cca9e37604e8f77fd29e5b77ed49f57f3e505aae19796d6bd7f60807f3e463fb3cf1f110d9dd1693372585ca9142477ff1e62846b928f43106d3d89c608ef3f38f8c8c8a4a22027fa025717f1e8c55ebadfc2218abdcbda9170fd08f0a9a2f24ad4c60433568456a4bb32ddadeaeee27fb3cf9bf695713646ff7da5c69abd26ecb01fa61a776f7dbfaa9ed1ef139649f275a7676022badeb568dde4aab04da2349c4f8fe03e4e4653fe34539eb017abeb8993c77859cdc6feb63af17e8a88e9bbbc402341bdc28af54ccb3f77dd3ba3660f466e316c5c2c344c13f48497ac0d6fa8090515e7ae3243f5a061a16ef972f9495febb8d35c6da02dafd4fdad2f478c0766dab666479e99f0f48f56dd8af0e6d71d7db7e152709b5304ef1d60118f5c6cb8de2151203a1053c5e2659d799bbe02f1fcec76c14a480e824a383a1898644e21fbec6eb02958f959daaec3fce42a71db2dd6d290835f88e1284cb3e6e218561b6bb0fd16996f1fdab5f2b908f2a3cf135e050c070e86fedeb0122a25e042ea0c53aec2e7a3c63cfa9901f10050a0c1eebc54b3da2232cc641385f34248a38268e5870d9c7105268b1ed3e44a7868feb3fe2e532f969811f458a0a5eabee3fde62bb0bbe871586b8f95c666dc3be5120cc50fa0f7d27f83c4ee97f21ebffdace8476ee3f0ba8a04c5598407ef84782512cb8612385652f8fe83f2e1c7b3bc5521862f011841bad0a05e8d443b6bb140a9022360680c3248603f41ffa4e380f768d47c7dc9331bf5e1d43a1abfd67ee4960554d8285ceb1bc5ebfec6b082db0288d8ceb5f79aa8c14dc9005413eaaf49f0d497bffdf68bb00736d0017817e9ecc813e1e1ae6d2115815fd7a1446f8f9f25d17d8909e299445676d5fd71dfc4a1c4c6c5fe8e7d846d303cdc795855e98aab0f0f166e082d1cdc715d6be71b7b2f81f0fa0cdb419f2e2e2cf18fb78b36d8c6d4cf331c6eb6c3738a6aea317dc13ff7fc45bf3882bbcffacfceff0a66cfd5778db8477674c5eee18a018f95bab1148a1886f1decc1899d838562d9326f1f3f078ffb6bd86600988bc8ed1ae4f41b9fda0e287b82d01779fdcf7af1f7f2d2eb522930bdbc5fd91b90f1cbca4a4b155c8086ff0f70d1d71eb0fdb9c38e8b666edb01faf16ffd74e9e5a5bfbfe81217184f500e1bc4cbc0037e56938f1768864462cef9f07e14417d8b104d94bac2d8f95ef30693512ea4de32c8cdfb276fb7c4958917f81ef4435bb45dae68ade73727ac4ac907b9c2beff7e07ed9cebd80e6ebc556a3b3a9ae4af32b29dbd92a4065b5f5b3f686745026b276155e205fa8cb3fcc26f6ead776a87b2fe04b07602f06687370bac216914577d28b003338f576f26f9fafa06f806f8fb190576c1d4d1ac3f212a2e2886d36b57da67d6e803c71257c1ccb2bd2796f22b6985ed71fbf454266de2fefc9455ad4730222ef4d9764d3269428057a4a74c1c8b6de7e8a34ac82827eada5be767c3043e0e3475f366a485a90f93bff99914a0b6d1e836e89694679a6dd794d6f2ecac8dcca0b2884219c6da0c33bbdcaabd5de2b870bc8583cb3a0a90a11abc2fc61787a30ca4fa05757aff83aa6459a2393cc52173d999d77119547561e35ab8e4c737343535d4d6eebcb06edd859dad7b5d089a4d0df3775c59fdedd66ddfac56454ec0e238e0bad48eab0596e430d878c37b812c836e15158102af41d5319da09a7378fc1c648e4c62b83aad29cac5af785fd5215efbc2231e0049665f7ecacac4d6bd3b5ad6ae6dd9316edcfca6a6f9fcf88455c940b80bcded42d6ea6fb66dfd76f5951df31b9a9cc51e8cf9caf9821cfb022f69b45d62be030c64cee701a67301f306b9fa2580e95dc1a04e84b9b982419d08337486c17ee90bb212e2e2ee0a06eb1fe2e2e102e60db21bd6e9e90a067522cccb150cea4498d1059e3900bb1d607edc580536d60906eb1fc2fc5dc0ec75062875d20e7d877208ebd105f635d72c16881ebc4663828139acd47a58b1697ecdbd02b01880e1a9e22b0aec1505761d609318ccd705ac196058a777c73a61fe9de6c64b770a1f83762a3d25f218eb9285ea3b7d9a54d2cbafb716d2c6d3f293f4e2e9d632451f28e5c68ba784b7597c3f81c5f77344f7d3101a7086cc9337bf4eea49fd19793399fbbabc75fc693207ffd842e6414ade0649766fad6d9f0663d752ce135d68b0257481179160a136937acd92d62cf1dcb577ed77dc38cd7fa418c8eb6bf506be29b49b51286c27925f743c21f5fc49fe3929e6da39cc3fa72d577a43ba8dc5efa68823f0bcf4c6b503d2e813fc3e5e59473e6ccbd5c4a879588c6f7f23f950aa39a1c96d1d8315b7e327e28d500104a8822ea6349ee7455e04590ab1d6f10c6ddbb73498f642e4c5dcd665fc1aac0bf0ff91e12f72e156337afe750eefa9989e59d836e810af7428c2ccfa74f27aa49066fb067bd6c2e3f5d8f6be899cf6a8c04309d63fdea876b1a5751aebe5f522c162bbcc88d4de572c03a38c65fc8d3a1e3a7c7d0b7f1794c06edbae5023f586f5c70af8feaad086f3c65859b0cc1672aa2c2bf044a8737ef73d8ebdfb2ed36a38cec3a0f1d67a63f427ec89067ba2a3f1268bf3a5542bff29ffe98d67cfbb5d5a90366c585a6a458574dbb506da485a5aa70c4b4d1b3e3c2d751834d31e6f26807987216bd1f6b880704aa418be9b48312ea3c0b88cf502183ac7b4f9eb78f5f88ad739508df40f03d5fc6d509abf0f430358bd08b2c076f61ec7dfeac3047ab4942eb0db4861f6c51bcdc617c573ec250e75caafe1fa5aa3540fc5d39cb42001eff9c394c3485dac1251ad0423c7434537fcf9b65682d5b5f06d6c0ed9eb74e3829c68354da15535a3951a90dec340383f9321c8234823706e448fb4328781a4106f06e140b244e0b68bdef2cce8dfccc78f3c74e182c05d84f1efc33f1ee8e111d85a01ffaa9fb80b2d1e81ed9f95fbd5edb8f82a2fb1d58bd5d338e55e35460645acd8f5ea719203abe0407f3f6fa3c1d7c357c14ceb123333e0c49b1354043b61d74a3c3cf836051967146980ed42a007eff93a62da1d8e7639183de0038e683daf661e651147812b0bf0235ccf20bf90801010a50dae7124663be94cececd2eceb4c4162c7adb78aac03477a90fa332af6f1083c73062989776a03b45ed209c0567a8ac798c53a5eebd53aa8b537ff31bdd03a807f973fc7e2abb5e7d3b0d8a4ee56bda7bb9b4e032b898085227452848ef26fc8157205799c7f4f1e290f238f918794dffc59b95aae2607e905f6f5d012b98a1c228f5d97e491e421f2d812e52bce31e776b447b17a58a7741a074eab6dcb6c0df4363b6ead31f456db22db62e6dbbb338e26ce1f666a08ee18bd7a0606f8f978b31300bcb1aa459c937452928e8a49511afc21f063821f1a843d208f2f71ee00796829e24f0ecad5cf3fff42ebfc175e38497f3871e2f9e7e187a422f272d512ec923cecba01bb240f5ba27c7df1c5e79fc71f52f7ec8b2ffe7fdc7d776054c5f6f09db96d7753379b4d6f9b4db2f49290227501092d093d104821482fa10529a10405e9553ae2a329d89187a0a83c1b8a0d145150b1a288d2040b0ad9c977cedcbb9b4db251dfeff77dff7c68dad97367cecc9d396dce9c73fbf6d1975f065a4dc2c1ea81ea67ca7c7ec215cf63799a0a2d853421536827ac702e6dd2d89122c952d3644ae4c43860a4f6586a126cf1d4cf24e7085220c1da0963dcd5ec0c4409360689dc971f40282c7313ded532f9f999060b26935f8999f899fcfa6465b569d3aa55b36658f523ab5d56bbb677b5c96c939991de2aad555a6aeb662d9bb56cd1dcbb1a4888a2679dd0bdf9aa7ecfc093500184beec00b18f5ff07b26981d3c2d3d3afce177297bd8c621a460e3b0a11b87c28fa1ce4232ccd979d830ba961d2f276d6f5f9f4eda4ea73bca49bbe9770eb337e1af3776574593a3e22172b42a7a37d909cf0cdb5450b0091a28788a3fdad939ccf529695bcede2c8716cae9c3d8047b937feb87b9c85d1fef867f552f93a32c1bcf586ae6d9bd1adc737d9f73415c6c741488cff848d8946121b029c3cdd420582dd46890f1a610cab94a1330160308cd4a81faf133c8310a9102547f5116f015188c46c360c16030960412a3c1d8a759b3468d9292121288a04d68a3a68d9a3669acc53925d813ec89366d72837c4cee7f39a1e4b7ffc13cb207fef9f4c17edc5c7d49dd2cdf84d94b46c90393d12b96e8875809f1d151a87bc924250573a683d1c4bf878581914a3232b0c0842a27c337e0ffe152842b7468bbf605c37efc71d8c811c32efd386c68fbf605ae309add2c36be4597e7bab1dbec76d7e7b39bc5c4368ba057865ebd3ca4a06dbb21c3870f69dfb660c8956b05ac98f6683a7346938ea49bcbd555ecda6446b956abbe8646e5df019aae579f20dfddfbec88dfcfd5da841dd59bf771b4faa6ba1bf42123ea22a0edf4321ab00e8536112116cc974f8805d3e5db88456ae1faec33d739baf783d374b7ebb373643e2ba70f90d5f401d71c36cd3507e6b5a63d0b7aec82642af4b284f8fb61b3068acd82dc1a8cadd3121e4bdf27242cc48206614d37245cccb489a22d5cacdba1ebb32f065f60d7870c6457bf2ba8db3b2d7e98287b881ffb6d0fbbcdcf8b81793653b241d38b7546a16e8d87097a290018bc2228e6108917042058146297785c7c93c55565d14af1cdaab6ae4a5aa9f92b6ada0910da385b0327127b616d558a37bab0a42a21d260bd72b584aa87bf9fc9083a23ef40ade9c0815a481af1f463fc85fcf60b0ba9e9ee906b015d48aea25cdac516e87d9a0433c8d97ecebc20912abdd095071b57c182de26e23e75331a44236c5949e25b562af1239241eaa382da6ae5b5f9d0c3a29a54a00a89023d41f3cf2259581203d37b1192860e5b7a1f8b77d3279e7025720a990528657ea0982d4052d942d77c728d8588e9a4925c65963bb736f1e93c5bfd95f223acd77642b6d04f2804122708b39df7caa8c0074962d0b8e0f04051b260d92f898e095129c1b2d926621c13e66f154d203e0af82f26a1d4104a61e0fd06f4efd1bd437b224c183f6eeca87b4a8a86e4f72f1c509897d3bd5f8f7e5d9cedb33b646766a4b66ad2c8911c1f1b198155638009b523ed2214cfbdb28cb4b474bb77092e6b9a771528bbddea95e437253ddd6e0da4fcc85a9305b276f3d78e6221cd23216c35c9ee006aa78d8bb60d1bb6ad68fd7aed67f14385af176e2b2ec63f8ad7add37e166f2b7c9d146e2fee30687dbb8103c5fdf0adddba4155a7d693811d1010be0e21ed07b139afbf6ee34f17bd41f0e7d6c2c2adc56bd76a3fa1ad378a7863f01100b1d181edd70e6cdf7e2021f87d6dfb81e2c4b5ed070cd0e23ae0a7ebc73774ff1e3d25ef93bfe6f630b71db17a3d70b4b2bdb48c4edecbd2e9a93db4ccb57e0f795bf3d39161f23ebd9e468ad3ce0bdfca3e4c4545518c8a311c9575bd45e4eb9e565d9ba48fc93077cbe4956bd7341fb5bc8ffee9450b970cb2b8d7b5deb56e2f7997feb9c7b59e96ed61995c2f1e0df87fc8770bb120e75a49925ef399d7dd6804442526448b588bc36e8b17859ed15abeb9da1f4bde1f07fcf5d3417ffd74f05f3f1df2d74f5bfefa69eb5f3f1df6d74f47fcf5d3917ff574830f16d4fcd326deeeae6ca21db88d53892c0872414dd91259e80fbdf9f1e2033aaa2483718075b83c8f489e47c046d09ec0d7d6d453ece41f3d12a0ddcdd41ff96b8282fefbe683ff8be643fefbe62dff45f3d6ffbef9b0ffa2f988ffbef9c87fdcfc7fd5b2d77a2b708627271121a95572ab5a356d94bfab692372cf5db277651bfad6b8a55bcab1b24df32e7ea72278659b8fd5f6ed5c5953e9603a649a2b3c6b40448fd876ad33e8f30dd4b871b5a2ef4c76eda743266ff1ae76037a8f20a8e5bc16951f567ac74baa0aaf7e35a6ee01a520a076a0e7eb52f1a832ddc6633192e1db513a86ce229fbbb6b996d164fabcab87f4cd8d3bb1d7e1fb0d4d17f1ee077411f4b20bbcb2163f12c0942062892a630a6cb18fc1008a8b9f01bad37b33406f697a6fa87b1f255fd09974344b762d25dbe9f3d7a50b37eec4e3b908152e81403f0afdc400bfbddbd939017442bb2d56a412faf979ad3bac105bc96f0983dd298d13b0f056819e1f5224fd04213e0e9e8eb187363263ec0f49f77892ecdcbb94a6f0d01fee5302254405b9219ede4e02de9f3efd7df6cbf66dece6c9f21b64e9c5952bbf5fbaf4fbaae534fd4d72723f6b0d7351fe3ebb8908ef9597bf4702b7adf87ed9d28b2b567ebf8cbd0848acf57e728acb3b3e0635136ca3bb9c19047d12bc1a00c5a3639d7ef401f8a23e0cc8b6c84a7453233587354cb743fc8505911b1b88f85a597daae77fb2481c457e243fb26dcaec77d9ad4d75495ef2e50a432d3abb3a9dfe04d422ac8e9703fa562fa00ebd3e98fb0053cf8ef38ab0d2525212213a2adc1a1408ef389ec46bfe28b7ef2ed34c883990df19e604a7712fe2e9edece6fbe5935e27e206bc7d77ff27f3965c5c09f45c8701dce4c46d2286f766a964340b67e1a4c2b0e2cb252b2e2e5df6fd0a4e3e74fa341aa0b03624f861451faa552f000d5aa69104f04c350dfbe5788926499042d02fc7555074cc1119d4060749c64d2b8beb5d31f43bb9ecf6ef52f49def992477ddc5fe607fec2412abda490cc4b08bddc1625ddc85c784eabd4464aebd44a87e84b988f84835d008fbc418d8008daaf877341a0d1a8d6edf21f759139b874058ab47e5327ad1157567a1144d5c4cbcf33d995143df4e5645a49dec0ff934d613fb915453a1aac88bc06a612f7a9981ce25b09f07e8fe4c8bd0d699e9a1d264f4fb1b2a7d7a388dd443e412e5bddbb1d2ed3b8af8004cdf2d9d3ca34e9eee01ad2aaa33799a4ff401e16365847c89fbc95b3a9b71eb89d489b7c0b270b48f884b5211911630e764588116d83436f303f41abd763b45fe845e120597e0ba4adab237353d54d8a3e6c2984d5823856af9e1059ec2a4a78f0c87fc84139817371293092fe1970e5ff445dc7ae2236c1aadb853b687efb355e4eb9fabba7af761c01366ad0fcafba03d6bae740fd68b8e82150aedf3b019de7e5a4deb573d4dd30faaf47aabef41db79eeb6559804035ab57855bca73bd347ad7000209eb7adb56c2672d19dc93f89fbc88d3d780ee26a45a6b3708d6641cd5504ad5da4176759e7579889b3019af96cdbdd244bebaf560da32d38cdabef4c13ffe5a65950f3dc6d1bb8d4806f392a9e7ec07c3cd000cd446b1a69ae2af8495a476e40d353ab4aa5d5641a100ded565f524af95c243863f90aa91f9104ffb4d3699bc8df9c34934590a9a4ea7d29894c8d2037c580cb55062edbaad527a40fb9cd9be54cd7221929a790af0cba18cb3b8af5a2ae54156ddb10b34576bf41906fe8566accdfe17d55f3abd65daee633b2e61a5b237e50d54a97a5b5fa5378449cece98ff0fe04e8af4e9493d65fa856523299af46820587a4f655f3c5fbc8cdf5d0d9f46b642af0cf48ad33ee8b90a62b8142184a53dc4d7e26cd178149ab8d049610af9009325092c4c178e62f95806415a53e5aa5306ba859ff17e2afc4738f825e5cdd8e59b7d2d378d28b5de4277289adfe06fe5dfb1afe4931e4260b3cfaf9cacfd9d724017e1ce5b4549f96a6831d188655d69080c526fee2a03f95f04306032ff83898c760961839bbc1c4416e12cc7e4002bcce74bd5fb3962609bf6c74050b23d3b0f36b480699d682dc44024802fb9a13408408d7343fc5305c08af7bfe15e08765f244aedb61fe6f90628280475082801218a6505e7b8915b2ddac7ad52a2c654cf65eba44f690224256ad62d56c0f2b724dc30f8ac81ef8602f20681fec6685972eb12240a8d6eb37d7d0d0f26fcec7222388906c8f6819d952234f2bc4e09b3c476a525248487a1b4a9392ec891248716b684888f4f7645f7a938c264dcecf9a759e7dc2b6bdf926dbca3ef97cf6eccf491332e6ef87f41e471cfde69b640c698a8fb18fd95668641b36a28dd7e9da6d7acfd042081022ffe68c2b3810cfb80223832355490820fe7cbc29fc94269547c0e05952ba39c36e4bb49ac348dbdbb70d5be65456ceb935d470288ec4dfca4920aedde48e61d36d808daf587832de70281ec0f13c06409f77aaa813f8df3a5df0f7c45a9fa7e0e7201329dde213de19c58e0f784f3add277c20bdec135e2286fa842f13337dc257d1c53ee1bbe87a9ff0e3d2145f7062121d3ee141f4944f78244640fb8027918f7dc29bd1fb7cc23bd3393ee133e91f3ee1f3a96ffa2be9759ff055f4864ff8767ac1277c3fdde5137ec2f77c927731fac907fc34ddee137e8eeef109ff99fee00b2e77a05ff88477141ff609ef24faf98477a6577dc2bbd0033ee15d7dcfa7dc8dfeee139e2d76f009ef4e7ff309efd1403b3de9199ff05ee2269ff0debef7919c439ff109cf15a37cc2f31a803f28a5fb846f1687f9843f456fd5871355feb77840b85f303c4bc981fbddf1477571aed023c2260d675343385745f96f717ea6e784cd88430f6cd62e4989b5e44b3b61a0b39ffb4c5325b28148464c8ba8f81323558c63fc34a1e3c7858e890b9d56ad50ecb46ad7aa5ddbbbb232c1d64c4b6ded2d8402fe0742c8c2359534d48eccff2b81d4dd758e36ba4d1bb9cefd2f45139569cb6bb4a5ebc36bae0f7dcceb2fee7925bee7350ded7a9898bab951ff5f4870d10116d5ff66d21e3d213e74e27f3b5fadf749b9fb7caec15fe9d9da73e503e737378ed8008ea0aa51e4679ff0e806e03134ce575faa817ccae3ffa857bc615d9c00b2e76f715249b590a3e1e43484934615a19f86d3cf8de3d62b5250afe07ac45a9ff0cef45b9ff09e74824ff840fab04f78892e07eac297892d7dc257d1a53ee19b69994ff82ebacc27fc38f0111f70d02fbafa8407d1877cc223c50c9ff024f29e4f78333adb27bc339dea133e93feec133e1f4b13f98057eaf2b92e7c15bde413be9d7ee613be5fd71febc24ff89e4fd02f86fb849fd6f591baf073749b4ff8cff44b5f70d02fcef88477d4e56d5d78275dcfad0bef4cbff709ef420ff98477a5177dc2bbe97a4a5d78b6d8c627bc3bbde213dea381767a529feb07f48b353ee1bd7def47d02fdef109cf15cd3ee1790dc01f949af9846f16fbfb843fa5eb65b5e05cbfd8574fbfa88b73857e504f77a88b73f51fe0fc0c36415dfdc2db9e4bf6d22fc634a85f0ce6fa4509d72ffa4445a19917951c950c52ce96101f171b13ed6df405fcb5d1e7a549f83400c5aa1a15c1a72d483eaa91fc3ec7fc0b3d594ff67b8f3916653f10ed2dfbff2f58b318a0e47340415c7cfb1e4b354a651f63f8b5ee187ce0fce6c6111bc0e132d9272f0499ec1b1e8319bdeaf70532f9837af2b62e4e00d9f6b738a954a82793ebe2a411573d995cec5a263f8cf7cd85559cce3fc9cd3af0cdb5e04b008ef7d853f01e3b87bfea864bed383c5287f7f4e0afe7f0663afc370f3c8cc32b75b8261306413b97f8fd77373d2bb41a0f00df8ef8a02f69f06c2d97a36b197992c3bfc67817f54f97e0c6a7e339fcba06cff2c0a50a69224d011b426b67148797bb9689b1d224800fd4f0ab35fc3cc06fc5f1c7e8f8dabc8542fbefc863013e5b830bcb3dfd3ec4e1cbb4768669bede1940e783d5f70bc1b0474c3539527b1f88eb3bc4e9e74e953a0c5325057ba57cc447fb151c6a207feae3f63ebd8dd6c48c1e79ed9d035dcb86260c686fe991d5b657fe803f919607d811f2277112d5205457dd19aad76518eac90b079f53abd45470689f63b601210464528807ef59429ea717b507a8b009f053001f7312b770360de4be60335e681725d8e5221de72e225a843989b58cc449c932904e526a92a0d813f1ce93e89d3ee6c28e07cbfae78d2aca6e16e35f3ae6dd5e2347f6ea3972243bd2f6b31d132695f4ee5914de6bbc43dc774fcf9ef7e017d0be5c1c2dc9f2752145ade6f35f4d0d7c4ccbc522805f14520c38ef307284c324023e7101be196beff28cc038ffbdb8dbba40275b20fdb489067344513dd4229de468b331a5fe31cdb28b46e5f52f5b2f5f2f6f34be574451afde259326ecf88cb75f04ed5fac9703579f90c28673e0be5fab65b16846a371bd238a7aea2d0b75dbf69a757dd11412bdedfa934c8e3ebcde6b62c522cf8446f41ed708dfa97bbe306f98dd99901088e732397633253d79a2229e4e187b6892948cd727ebf721d77fb5afed585fd6afcfc8a2eca6317ea5635ceffd151133ea9084ef10d6ad8b3845155f9d8f750b9f4b3271e2bac5cf097fcb80577bddea0f60ae0dd6553ea13ea8e7da70983690bb49393c75817cf4672f788a92e749b99ecf89a754f13cb3d9f3cc7a62fffb67784e8f39da3380fbad308f9463ee0eaae17af27e18d67b706e0b0b341cb10e8e573bd0a78643bc70903ee46f35383c2b0c756785d1728e4855bc9dce3ace58de8ee8d5ce12d655aae2edb87126f07644af763027c906de4e4f1de7326f8778b703348fe33803759ccc7a34435ff238de971b67747d9a819e323eef25dabc0b8fe8f33e88cfbbbb4fcf43fa38cb78df25dabc57338d3e5a8bbe5a38d05efd3160df9c3e0f0ea78fd499d361bc9d653a4eef7aede07c3dcc7156e9383ff89cafe91c6797be5616f8a2b916ce05f2b12f9ae5e99c660f4e5d9aabff031bfd3edece71ad2fb6a76e5f1c67a1e19c07e757f6888623d6a287bce8d5ce85eadbf5e859c4ba92e7393d6e9c5bf5e71068f6e8109ce683be706af4098ed3b6deb8aa10472dd2750e87864354e56a7521d015e2c1f52c426d0cca351c0349d2daa5eb7ccda9728df7edc1f1b50ee4f5bc9d663a7d177dbe1b8feea3e1d46ba71870dec3f58ef97e389fe9a8aff76b0df2199e2388f7dd595f3b5beaf1198e837c46c7b92d6cabc767eab6037dd6dbb39cbe9a7c443a5db5f72ce29c5176034eb78671383dcf7bda61c45a8f1edc5bdf707a66d6e257b4cebe09e338953ace149f7cc6a35b729c65bef80cb453a4eb9f0e0d07d78ef0095f3b6e5c0fb344ddb4fa27e992e190a69b42bb378527eaed598ec3e973effd59f5d6c52058b71e1d97e3ccadb72e388ebb1d4edf5ca44f6fcff7daee0d73e3cf9fd9aeb7bbb85edfbd61dcfe7c6e3c38f5d776f56579106f67bfbebea6d4e74d8883fc42c7f95598569f5f405f83785f9e76b4be689dbebcdaf9dd573b7570fe681067bd07e7f63fa0e70279cb17df51285fcb8f358cc3fb7ac2d38e8b34abd797473e93130df16594f386183ecfef6af3431eab37cf75712ed0ea7aef14fa32c4f0be3c38f5fa4a83b5f11c6fe7b4fe2e66d4ebab2ece05f25efdbe00673fc739a7b733d917cdb5702e90e3be6896f7739add3827ead13c05f8c1d7bc9d9f759c45f5da9902fbe46bde8e1b67417d1eeb91c79b1b94c76009880f709c9f741d6242bd71711c2e23359c5fab27d57bef75dbb920bc5abf2fd6557c80cb480f4e3d9aef8671252bf130ae3b9aceeaa13dae9e7ea6e1da75dc14d3fa7b7d62eab9f37f025c45c7550cdf7ee00557e33cf0dba77de163ab2982a74fb48b11eed59b378fadacbe2abda0bc02367817b78e2a1cd5fc0f47ddba7925b4f302b7d3dd38d3eab5d30f68188334d05e3a0db95a5d46687f056f7f903e8f3fd56bbf1fb4bf82b73fc8adafd56f1f7066e2fcd1d1baceb95ac7ed586fae9196999c96d1dafc5dd26b44d682f3673dfdcfc47942b8579bdefd87c29a89564136d225fa38969383fa9a39e8a1315b5acddb5fafb7df87d78e3d007b642eae373c03e1badd867aeb76661d9c0bd53fd55b93f81ee6f279d271487ebd3539173e39c06938c8c77ee1ba56bff610e88e333d70a481fb72aa9f43b83ad203ff9569f1007341473ce8c14fc1763855376acf0cc715593ff2650dae69fb6b7acfd0fe4956acd3f3562d7a9e62c574ae07eef09b50eda83e44b4cff988aa0f79d50eed5ae357d2ec967ae3060d419c87798dd1c70438ef93fb698e864373749c0a18d3336e3f141fcdb57afaeaafac2bcd449d83fbaa1c1a0ed757073628d3a16fe57d3e16a6bd77bac04db7f2be345983739ebfc017dd52053eabf9baf09d7ac6ecf18135f0ae71dd6ec63d2186e97b62878e9beb734f6ce6fd84697be2f79a3db119798a0ebffd8717dc83efb59fb14f4e5758adbeeaeed50fe57cc0896a1887f77bb7a75f56ee7ed7c5c08fb0dfde7abf5a0e617cbfb11c3e50830bbb397c1ef0698f4f90bfd39febcd13c7917fd49f7568384451aeaa8237a6e64b04ba5aa9656e5fa2e106ea9e1eb853872b869b395ef89cae313abd5a7c461ecc81c727c9e720a61e5d1cc7f3ac43c3217a1b75d625d04cdf5183355f26e7216f1193ce434c6e1e5507e78210abe1102f1c58df1e9f28c7a9a8bf26ab6f4a7c6ff2ca28b05688fe6e108ebc4287ff2ad6eccfb952b106e7fa86b19e0e59f7d9df45df6dfe510b1ee781df6ea0af0b64787dfa416f49e4eb6f53c338bcfd4cbd7dd00f859779fbf1d0fe53bcfd33fab39dea3d1b0f043dcde7e79cc64b05ed6cb52efc02ede86e53799ab7a9eb51b49e9d2c34013e30873ffb8d36e767f4bad6b5e0484f53bdcd7ce9590ebfa8e15f157cc011ff6ecfb89ee5345c6cd05e9e057d697b4ce76324813f3b0b9e8de5cfea7c8cc4fbe4452b5017a2765d173a558b6f89f570ed1edcf57833a2215cae3f283a2e8c53156af40a5c1f3afcb6c90beec1c7368b6b740c2ee3edb5faf2e649f351e6e138518e7949bb3afc9abec6f580a5fafe695d4f0fa8acfe539745d71b9445b0466bce3e783b8d7dcaa2f15c165dd7f803e2fcb52caa3e043ce021ce0396e97c624b3d3e31b70ece85eaebf5f804d2e73923e1f4e5f8d843d7f5b579487b37d5eebd0b70bea735f8afb466efcee1ebe890aebf57fbe013b59ffd9dfa6ef38f5af0380ffc76037df9929f357ce278c338bcfd4cbd7de4132f09c23ff367fe139f9e708fdbee91fae9bc73623d3f11d87c86028ed34ab7414ff86a47e27e22d9ed6f8af2e9abd4fc61590dda9735fea6c9b5fc56a217ce60c059c5e9e9a9e314fab42f8b38ce5d3a4eef7a38b097e4448ed341c719e88b66e523758e902261fe0987705c8ed6e740ad47d73fb10f7381ef4fe7fc61b1b6662f7af8acf21f844b97759eaec5f5f6aabe217ecde15735fc2d825b1fd164a4744d830b75f426e3ebb5f42cd41346225c0ed1e0afd7b4d387c3150dfe93072effaa28428aec87e3a607a51e3a5d47ddf5c9e4523e778df4b91b526ffd1daafe53d3f9a5edde3affdfec5ba307fee5464d57ef05ed7c8b70bd9daf580b0e3f0cf00ab5ab07fe4df5dd3edbf96ae35fb6afc3bb7af6d837c2931c7e504c22b7a562113828bcd924ed8c494cf2d4e0432e7d9bb4f5d4a4e7f7eaebd4a4c78b4307490fcf1daa83ec75fe8c1f9e31c2dce3459551fa9d1bfd513fc1640eb16121758b56a2129a08b61d6c32f751d2837dc15edfb03e1c9a7b89bdcf69441aa4649a8234124e29bdacf3facbfa9ae37d729c930de3c0c0fb035dbc1de0f5efd327f95cbc2f0fe1e7ba4fc193bfe9f7dd9a391b4bee4af2f9b93ca5b7ac9581f7517dc122da44bc8d74dc4aba84b10f612ace89b7ab14d6883462e7b43b0e98672e52be28c40989eeac5458e35d2b632bcd479c52e8a530579024b9042f1c0f96f3e261f6e213e3136d09f05c9c3da48901268c608a884c77d177d5a6a7ab0fe51789ad3c65c603cdf33b742d1c9fd373bac4bea6f77f7affdaf3f3668d19dc8f9d01d2de8958b03e3fa5e9989e7985c5c3d61e2b1a7e68fe82273ab49930318265e8f4e25c513bb92d1669eb02e4b95613cdaeaf0bea9e6f9ef329c569c772ea04e37af0c29d304abf518c4952cde644734882e217d394d813cc7865cb1a9a862bc6466e27b32f488f47e73661cfc35b7f9da491bbd99be1ebc50df08ef4f7253dea795faaf6be38fc13e8fb0e7570f827dadb165f15cc985ff113fdd8537cd5636f20973d02ed2886f75fe67f435fdadf275ff67c0e6349c1cfb1b5ea97ebad1dfe0cc739d9300ed07244ba832babfa658daeea97ff82ae83e429721bf4133e0ef89d8f43daa29ddf92a7f407a42d7a8c118991fe940ef11a2d78c3ba9d338bf272c38305c9a0e5a6d2ca84a8a2c2cb84180cb854b54bd65e0bd6c893d5daf87fc91658b8312484949310d7fb589345fa9304b05ff0eb53ad6c48bd7e1dce24ac748cb7cef01e2abcf43a957ccce660febaf115c3976c176db405bb4642e803f89d6d3f388f04bafb6943f85d16771f143816e72cd3a42a3153edcaf3f0c6083d9cddbc2a8c501315144918ef8f77dc55a5c4007666be9a171909cb5f888c898c898ed212f3d62e3fa2c5a5fb283d22eae99ee85827962049a08f88530b3b17f01224b47c0331b83a1083d2bf458b5629532a5a341f3c752e7bfc12fcc332e540b7f815c8103de7df3fadd742dcf72d6388e1dfc45033ebc83f57c19faff236ffae960db4b08ab4d19ed6d694fe2ccca376a7e5a074d5c81487c0d718c857cef5b49ff210e92aae3958265785245c73d255f79abbaaabbc92bbbe13ff456b4fed5fbf3da26aed09d17fd18ec6a77ba9fdab1769cfb35edaf3ac97f63cfccd9f67bdf4e7995bf566baaee8996fae0dd48c57e0e3d5d6aabc557f1f7e98ff57a2fc3ae960fc09736890617bc8ff607ba4d57e43ff266acd4bc22fe83b9af5934c5ccff940b7837a0a5ef60bd8260f1c6cc87e590576d0abd57df9a7f5ead8b8651e690beff1fdfafb03ff665dc5aff8f3dfba9fa7357570a8e090dea55dd5323e0f7d7a1f08ef3bc469f51405af916c242fda19d570b1f00267882f7167b1695791df21d9ecbb6a81a449ef9274f62ed94cfcd9af5aff23a58be20ad52918047fe454da7d5919b35221eba8848e1609fc3aa950739bd4681404a3bfd1dfcf048fa921212a0f41cab459899da42763de9e716b5613997d75917d4d0cc4aaa87bf6a8ec228952077f0b768e3052192aae301c12f14452e09a9ae0d6d4f8da88029e725e1da9af8d74672a679c98518eb34c8d87e19cfcd5d2d07985684913e9c7447575240679ee8de7a52ae408a490cf00bc9f28658a78de704ec413419d16d19b96489d169c9f60a193b3bd3643aa3b0b9848161b1503ce10d73bf2a5bc80009c9f80e080e0a040ef593269b3946615ed62ba2773ddedcaf9dfbade7291973412d5915bb6a8ec0e9155d7168d75018d911e1a7ff749e3ffd5f912d32ceef9321cb931b7e1f9fae32f6889aba145e179da88300677b428f21bff345ffc4b5a80120f3d3b5c2f930a7d72e2fef52fd797dab4d4d0b25ec4d3d37ab4c03a1ba12c16930d4f8868a9faa05518219bc56435b38656208d5349f81e83dd05c4937ce1ef6875009d6928972eb85eeec8b9907cead8b1053fc23fdecf1ee94771b47ab72e23a7f73e9000bbdc06d2900b4611cb5171592909a361bf89a5b8908a71c7ff0d4e21c92b70daffc7e294b8c9f659d1cbf59226f17e4c6b93d174fef2b4b4d205cbc9346d4c30b7fa9880cf313dfe76a3775cae318854d7816fae055f0270afb85c809f74c3bde372019eefc1f78acb3506a198d0e15e71b980ffa81e97bbd13b2e17e05bf578d78dde71b9001fe8867bc7e51a834ceef8db8dde71b9c6a06c0fdc3b2e17da99e6867bc7e51a83fcdd71b91bbde372013f4b8fcbdde81d976b0cc279d2fbf58acb35068dd3ecbc5540e7d2ea79b05eb3356961a96bb80dc39513592b0906068cf2cac582d8afc0e9efcbae4b4fb386da57250cafbcf3a56be394e9a137ee5cd563175f27a7351dfc9cfeb77885ebfaf037c8d2937a9cf572719888f9c0538ca17c1ca134aa16dc6138597d4eda42f8136edd99abccdeba33c68e0e23a7795e60b4497108f41e37f5226cc55ab413ab3dd16a4de33629390d4629182876f9f4867511ec4d723749d3fac7f6b05fec5f93dfeeee6af5170393a65b45fa4ce6d33cb4897818a9974d444ebbed217856b785eacc013f273286e11cc08b40ffd85580070ae1fcdebc9ee158a8315b517c289ad98a951acd41801b60339b555e400eaf4878120c3ad2c2b46c824bc4b3aea155cf54af5851fd4c5555e5b2659555f269173b3dedd4ca959fccfa832c2b2a9827b8fd7326ccc1c7e318f15e91fc96a09fe3ca8735782eac31bf99df6a3a4105d0fb95fc2ea7b7a5b319263507b3658c5e2f4bcccfc5daca9cf4c1425e505050785058a2d99c92a0fa4537b5d59462c00b1ec4acd76390be729d79a67af9f2ea676eb9868b1fb3776fddb770e17db33f5eb9e2837292ecbad39c1c9d5b50b4f42fe822e88f93de02dbbcb990e7ec8d29bf480e68439248a54a41951559552ad1d05125799c9e8589809d0e4a66a901645091904784268d1dc9b6f8b89888b0504b70a0d09c3437fa69a9ca310d587a4d8ac7709b3b4f634d4d89d48c4c5b20a59b1e61d5eb1fdf3377fb82efb76eb9b18ab2cfe9aa11c3672e9bb87cf9c20d2bcbc6af95481a5d772774eaf1052b5eb4fa45ec9b5f7e6c4ad91b0b068f9e903fb4ecc28cc26153470d5cf8e6643ed6d130d66818ab2205ddc6b9471fe81e186384102f7474b6c33b2954443d4c9015cce04da9540acb451f97ea1e575c4c546448700066709685081261d04645d3d3b571a8b60c9e871d6fa84a161b4fe6446f1c65e79e948c7e1feead782c81bd13fa0c09de779cb43bf2387b7b8b2b557cede1552f866e26916f1cfde487d9131ffca6f230db7fe30a7bfc059abd66ff4ea0a837eb2eb702da135073b410510a0d802542f1a560be210c66035b703ed71cb542e884f02a8aa5725e1373627222b73f336d9e5c58763bca7d58efc41ac6f365f17459bd49bafaef79f7acce39b9eb61f2882b449ac822775c59b48b7d77f469f6d3deb195ff1af9e4a4e73ff98aacf327f44b9616e8ff10abdefb12fbe2d195da7d754e27c62c1a13d0e7647a50b8543b9e000d62c049e763e9ecec88e5a142fd29af4f2852998a72254c3eec5969be8737e0a6e5e1eca59c29250809c97673941df740b2c2f37cf1045a999e11d953143d8b5626f4f428bbfccc0becc2aec55776b00869922b84ecddb1f354ceaa7b161c54c7feebf7958f12fb4b7b0979c83f90bcff2563fe6cf257e4ecf3939e1cb97301df0b952c473a07ebc48e7c3231263a1493a8f5d4d2f0b87d54429e3d2445e43c3e2309e61797b18daf6fc91aaa223fa1929c9e24c0cc3b94ab7f9046f75d9bb480bdbbe2f79db748934786dcc3583b768e6493329be32271fed073c9ce291787f6ae7871ece79f7fb9b7d553b3cfb357df6af25b27227fd97358f87d3aafa9bea28ce27bf7b87687947672c30d4f225c93ebc4243dc0e12b80d774d2e012be9b75e484eb0fedddb8fef0c4af5d316938cdb4679548cea7c6b162e532cc8155481296688904cda144a671b160a548b24cc05ac989e630b116ac40438e81a5484b152ce8c9fd79da55905cf7bd9604e4c8f09e1149f08552e00c1684c484e848a0c09a92c2b935da5baa3990f2f79f1e2c601d9a64a2730fb3c65394cbecdcb6a63b3fbfff4376760719413a3c5c954362ef6cd9f77adf79498e85d96fef954fffb152b1dc5db53aa3b8dd63a4fdf959248f4c1fd261a1abebd88f6e354e106727db2f7fe1f17d7bc547fa4d13deaafe528f1af952afbfd91a98e8bd307f41c0555a399b07117e6742405f94887c9d8b2050cd876b9ec0e0e0e088e0707b8a2d4441c9e7b0c0fa4d9550fa48769eeb57cb5b4b82befc8d0610d333204497570bcfb8de20a9c4346fd5aa79e2a60af2aaebb7199facdffcf92cb9ad6b2b4b5e583e718ea0e5d4bf22fd04ef2c5698a2bd04530832b81c0b21bda29d26f8212180badf5138e7e4680873ef2e4f59872c2fda19aded42602e3a43f4fab4c06926284703393f8c25b18a9bcb735d0164b9c615d339b3c72b7c127d621f03dd2a9d9888423ae684b40c4feeee38fcd10656153af387c7c4afaa6cec67124c0b077716a55f8dc6d3c75d7bf75f9ac9d7e128b64b3ea064817d18893ee340f4f6e5a8042ce807048c58918531c0ad75d959cbbf1e196e31c36341364cac88934dd0c10e6a7982848e6262256e692f8d64b1dfb11324e34f787b8e2d0ba9ff9dabb766cd9d35f716db253ee87a4fc91afded278fbe915e9516202d2733868f9ca1c9ccddb01f412f801d325a9fef2868209e271b8b76ffa150cf7c5b79adedfc5cb4d28411aa42f5d98ed4e13090c1ee0fdd73ed67375bec56bb25d1e01787cc0f6f0bf13211b8e6bd7ec5a139f8c7e2f8f427661d3e4a1a0dc91e3c2a52228d0ab2fb8f8a224dd98d80f4eda3cb1e797860f1dbbf498dee9c9b5c7c779b46cdb5df3aa549f7df6e31b373affe30e78fb262b93baca360b0a8f491f9630ab818738048441c1bfe49dd7feaa30be1590fb98ba930d7ad2b87718b34572f39ebf9a0c01920085111d04370a49ddf09b372d61962c52c0f32ba9c8075ead54c54f259ebfbfb3d47c2767cc866b12bec3dd2864491f0b4fbca072d6e219f4e8c8cddc83e3bd7e613b696fd3088fda296dfde36964c3e9f35f5f94959adf13d2d63c3a58f603c16a19fd384a4abbc44a146761837f924a2af9fc11e1615a52d29d8349e3de0feb0e088dd1c620f96411e6935311255beb4f4fca6d247ecf4fcf24515ec63d2b4eb86be2bbe5fca86cbaf4e1e937367907c3a2d3179c2bb6bf8da1e0bfbf526d0d558c844c998a4825d111b482581e6280478b1240bd238742c17724639022828a279cd9a5021ad5593cc6699f6c4f050a341684c1ba34a42b49cd78e74ed20c49d3e5b57bfb8f69569e57956c3ddca177f80ee882d5fd1a9d35b3f0febdfaf605df5bef07dac7a5d41fffe05d74e7469b76c7578f9ca55d3c3cb972d175fe830be4bf7c0ebe4ed97266e6ed1f6d9f26de7a64d3dbb75c6c1762d364f7cf904b91ed8a3f384f6551533a6cf9c796ff96c98f741207fba707e94e54c8f429f570e7a2b08aa2f38e930c185b9c855b80a3358caa3424cb4c51c18e067146229e72b846b2fee8560f3e4080fa538e3e4d4b8814313630b86169610f6e9bc734b1fbf32e7d053ec2de2ca5bdc7f877359c9843e8bde2a7bf0f6b61d2fb2efd2d825e2e2fb7638f0f543a8170a36671ce1f7f338bfc3f4f3a8767b72cfc3c2e469256d442a624fb1a7d97e6a205da9512ab9b30bd333828c7811707b6832b60dcfd34003781f8be0ddee955f034d33d21966d6aa2e6957f470cb473ab09623c98ca3d65001f62c88b336214999e181d46ae56a0cbe97c7178d797c14fbe1c7bdbf2c79990cfa2e61c5d90a3263ec3de553e8af671b6f78f3de8bd5c27aa23cddf13a19f745ecaf114bfe786dc28a87cac74cdf8c6bab0be8badf025d21429c5e45493083f84605925b48e34134a36cc21a30ee6b9aa116dc9496b8d038782c24c51e82476d466a237aee753efbe184785554a26027906e24d7756fcbf7164c7b71f2e417a73572b0e5c4d1213fbf43e741b0de5d7de9813bc113974f3a3265f20b9355fada9df03ebd7be7e6f6eedd07e709f40f7934ac1187b042d73212e20d2ae8131690542158630fb58c5a30d019dd3c275e10250a464aa55b61e4db94942a32e5238a76daeb63a0853558c3d3c65de00ce467fe8ea4e4e4c65ccb4c33b711801d85134fe67947a6fbbd704d5a5336cc4b48e4cd9d247f393b74ecdba5d7b6f77ba6dbc0d6d3ef9ab1a8e48176cb4948ead20133478b1fff4ea2d795b199e1979f5efe4e597cccc5d0e829234ac73a5e24ed53321e995dd5b4269e489a48151e4f44b5786969a21026240a7bb55aeb26130c1d2bcd73e9a2fd4124ce7ff1e348ae4c6159c602fe568552e29630bd0f240142ac17020a491d4b710b7d9bc03f9165be334b7ce060b6e78870b488c213231283038d065511c248986611a5a438ec562e61f9712ccfc9ebf05e2bbf14ceef6bf5636749139335777ef1dc5373679ffc62c6dc8a7bcbe7cdb774286cfe6fa9f8a566c5ceca6ae13f4759f5e21b2f6dd870f4f0962dcfe37c748275d213e6a389d0865716c644884273bb3550c245cd8566297a434b3c032812f3521a37494eb2a32164d1724f876bdf55ad4a968a153a3cd77a3391490298b8edd194d30fa6ad1b35f25f83f3778f1eb53a636364bb187bfb5e77497256d181556b0e0cef28d2fce2d4d876e4d3546b5c0c6857a2fd40fba259f3e7cd2eec70203aa5f998a18a61f83b45b3e7ce9b55f4ee0449ba7f540acb1ad624382121b811e7112358b6940a63b2f13c8f928c5637b7468930bfe635e0dc7325b99482311a1511660d0936c26e10802fa938f19ae9cc77a8b9b685cd6b5c85d1e1fdc6101249e67e58f9e477d3a67ff7f8b20f6610f603291936b4203666e87bf93dca0f8e5ef7c736f2e5b63fd78f796551dee4e16bbbb3c4eeab416705d9b954da0534c60aad847b9e8be5ccd29d575c9630077da520a2ae3b1f361827932f1ce4b19a18b5d545c3634161a4075b82ed676cd4b85113f789295ad50ece113dcc1e1384dbe368b8a80b022b0a31cdb29512aace9247c34775d8fada9c1ff7efffa962e20bd303235b544cb33f9672cfd005234a3b07c698078e6ece965e09edde6a0e31ed09dde75abdf8fa8ed06567968450c794c9c9220d1df260c10b2b42a7ee4856c47c4d36f705fedd0dc61dae657d96f46a9f989155062186653d24a966a378b64844041122e223e262a28203fd4043c67c56faf6d05948a62d3d44e0fb030766d1249b95c66ef9aae386f4d5dd66ac0a74b5877dfdcde397e72cbed52360f8f8fc0972e894017b3a672c98361f0449c26656b5c7b1e5d73574dff0156565415aeccc4966170394f6149815a7bf1f2b96c628ed8568e06b99ce3621a8af45fa8912898ec2aa289e2a43808a2ef971c81e4768efac5972525222d76d14cfe5f470739b9a9d6335cb2a49d172b6234f14a39a3fb9f8e997df7ebc65cb0fde6835b0796458b67d2131ad6643b2d25ab5ce68dca213bbd5a3dfb28a85fb8d92f5bd4ffd4c1744f9c13b699f3c43ba454b52aba4e416599948f322d64fdaa3588528b070c73803ad406200ec2af41888399a673f4e01350217d238d8209c9f17f372b4fafe8806bb53c0ecf5f2b81ac49a8f0b9c4131d16054a6c4a424252503a78f6a6a71af3273685a2aea475cc1e6f24ef6f02e256c1108b6a92f4f59959c66cb75fcfbadbbda4d7d7132d9d17ef090765d06924152e5e4e7cbca9e9f7c67f423c69f8cca07c7c5d0e0b2e71d20e472727be5e67ae2c1a472e0ef8bf9fbc9adfe491903eb2b59682e7477de9d9218156a09f05764a3481cd128b072041158822879e8e79ccdb3ce88d0b4717c6c789839c864109249b2aab3e0f4f4646d4525739f54b8bee6c23521a606528bac09323a74fdb555f4f7902523fb4c8d64371a13f2fa4724ac59554c9b8e1647705a429fd60be6c6b71517ffdc872507cc183d637ed8dcaaffc4958f9fd4d599ba62ffc72fa5fc7b8b51792634faf12d86c7aad750bf1e6367ef98a1f929ee61b3a493184f258305cd566a7e61b6d27376c43f57ecd4a17dcebd46aff248742f3cf4d7c17af8432a86394a150a9cf911b01e22432815fdc0ba4e208a6c4fb4898222a34f0c9637b04edd1956e0718615d5b8f24a71ce5ab76cda383ccc6a310719559c35ae3727b6a05ad282f01a3f191e1f5a513b53c35530ab2c0e8fc7323583b6edbf6ff9c0771ebfef74aeb87ae60132c0b55efc8e8d59f0dcf0469be66fe8753657ecb063405be7d231ed8b58bf94be1503efdb3a242b2c6c58c55932c2efd62936c4df34f3e5e9f7e44fdd31a57d36b1d396dd9a24364f8dd1fdb030376fc398e385194e3f13acfc6003f795f53ee080e59fec769909b53d66059ac70cd70667ba8975f1245ee5cfe37d2fc0bd60c18a7f6825633673cc4eaf6a79f7b8a297a99d12a26fad968376f31e56bdb1f4c443ac4cbcea5a457277ac59bbb26cec5a95b491d7dd66b3a69cb87ff4e1f981fe64eb975526b6fbecfce21153eec95f747c128e6d1ceb2625c3d81a69713bb290225210df39b0ce814850d190af12147ddc01ce5f2367b1a5625e48137b480b2e212c4094a696793850a62dd4a3a2f2a8307889c9b69de2627678d996b29766540c2ee999532993a8c91f3fb4e674f9dbe7c68d7b08a370da4bc54fb1ef131e9d3072d180e8e8ecc699199d0b86ec9f3468cba825bb9b8466b51ff5f465ee0f041ddf06ba74238ca58808a7a8f4badd946e1100fac770346506e3328b89b25a4c2ab0a146c481568c4d37dab5aacf0e47527a9b245c6fb27b5585eb8a088d3cf92e69b6882a05c3d7bdc28e11fad1892bf1ecf790e1fd7b8decdce7eddd0fff5175e28834e0ceea45edd307c524b5fd6dd7d1dd4b5bded5b3536a932c73a384950bb7bf2af00ce1e27ef980a00a41c2442dab4c12da5db00dd44a23516151a8fc88442c3110edcc819b5fb06e3c68063dd4688c075f472a7046f0ba1541063d0bbe5ebbc2c41d74769e8fdcfd53dcff399bf899d813bfcb075c47c976368a66576d76bd401e66236877f75d36aef7aed77422b00653ffb73663475a6332eaa1816e8bf1a58a0143ed714387f61d2bb24b74eea9054f7d3fed8927d847348d0c58995f98b7b260508f190747aebbb5b5f065f66d6bb687a6d5a22b49e8e2ec64074e047429b2242b52a5117728417ffc1858ba6aa9a0aa9a3fb326d4334948b28738d01305f31487676b562d397743a45ac5c74fb28f3efc70a92f6a49c7234b961cf9cd27c1f1bcbef115c9217787f55ad2fb400c57d578015d055e95a2564a3c300bfd0ab0c354551e818c52e65cc31b0d03dcd0f10da3aa41428794a5298e23021d522423c501dc93e718b7f11ce3a17192a756972d0e0694015395979e392d6fe74ed2fcd8b1f481c503d2a79f5ef3d0d932122d761cd6aa6f21699eda213e61d0eaf2d66731a8e86c5af6a0ac569d46f62bdd945fb67f70dbbb63db61bc8136ff34c5d887fb622708135c1fe8beec0ff473861130ee545e13a58db335d1de1156432154130d32e10725682a6876387c8f11621c899646dc1b6bd6753224dee13e39d12c3e333dfdec3353bf7ff28153332989108b870e1b0aaaf3d0f5f26976b615fbfa3f2bb6feb17eccb145b9934a57775bd173753115bdd68c4e8fc433a1e15a01655827a230d74319ac658d9e089d1e9bd94b0bf668f478ce119e66266f1c3c5047950fed3de01932a41589ff4fe1f63fd68dfecfe2bcb2d235d985594bc6195d78195c98cb72a418d039e2854e4e635c4478083fd7d06a1c99b95e3ed57dbe51e24e3e5573e401a082e7124392f1d02333ddebcc83a7fb51e14b90d36139b77128bf127a6973af7cf6f19f9f7ef2dd92ed6c1c9bfcf297a5892fecfc24eff0dc4dbd9cfb5f7b6eff53cb07bd75999dc83ddfa1626d51bff4f15e3a6c8a62d7de71f514d754fd1d4fd5df31c6b13f0632c41fab17f278484f050e6ef4177007ea608a73e92ff89bcd2178d20bbaac398d705f0eaf96f064114927135821d9cc36b2b385ec8c54ccda92375d675c27c92bcc09ed635ff1d517e5b1f265d0468bb5490a494908b362f50f55810d1f809efee8ba400ac0020ddd9fbf608c151f4ef874eafe89c128d80054f05c54f3c6220f6706d353d5eb2385675a551070996e9d4d84c508b24e04eae54d5183bbc6774b9c72d7aca73bfc6719e96d1bd53da99b6d52db65afa697453a428213c25f62af929d52c4d2d676bf20e5db809061233b3ed0bc6aebe0164186f30196e50f938c5e6b7bf75ed7d3f5923488fb5f58377928ec9944a1c2699140b18a95412683b9a09861a94a395a2084034434703ba5523bcf9065b7d6811e6b3cdef0e8df3598de48eeb3f81acc02a7c99c98940c569fea17db148f41c251e152f9f19e97b7c57d6cb984c488ab081bfdd0891242d6550bfbeeffacd7e78913ba942d5f56f12ca8603fb1ef602fae44ed2a64fe4b93d77c726fdedd47939b2c2c2f9b8f6a57d55b9a4d243f08ebdf0a1ae52acd27c2cfb4a222ea9f69d58215783b50f899568997e3cce331b6e1a15681e750cb074e8133343c4c10e262c292c393f164cb916c36784eb6dc250edb84f075904c5233cde95edb5e7e907d3caeeddb4f3dfeedb4a9df3d55f64c7b12e95a9adf3aa26b6a7e417c4aa1547c5b909e6eeaba58b800acf998fd44dad83f6b6ed5bc16a4038b892bda56183368e50081d71ebfa2bc0af360119aa06d6b42469f2360a4ae2ca1e017358db984eb056404e52991f3b00e79b23d213e262ab489b509d660c66ae478c44ff8d93752efd078679b90a470245a7b89a0477a7c67e2737f92a2c3838eedf87df4e8df771c1b448e90a23f0f9e2922bd0665979076a4383bbf77d11969e21e76fe95053f3c78e6cc833f2c788524edb936f568d9b42df3361f3bb669fe96696547a77af83d8c2301f7a73f2f7b8735e9c56958480a0fc7f503fd921a7b00c55c9286c5cfd01b442b701a1d89218e445de5f41606da89bfc73581231e013261cca02143e2e2860e291906b25aac3ef9f885e9e5dfed5bfcc11c32a7d7a0a16bfb27e66e1a3173c467573754ef4c7cf8cefa518778fcda56562ef783fd170a9c3f092cf58044acb51da84a06e42ebd0fb4e02901f9e6d18f54fc849ac0d5824391569e490ed60c1e01a10053b8a2d38212b346301e9086c3dada7aeb43e2387d8bfc7e9a7dbae8d40c7a3d3b7fa0ebb7fcecec7c9a10719b04dac854b62681ddbc137187dd4c60f3c8fdd68517c975d786b8550b22e6ac63bf45cc5f1d4727c4afe1bcb16ff515faa62208c1c2fd9a3b2848c1c9f4f354f189f68270298cbb285c9334a83aa354113556edae7bc82d5d0eabfd311621d1ef52e4f27825cdbb575070188f61308428dcc203ef6a0ec1fa92884e618fa59326ec7b43e379fd23d25412272a65d2a2dbc2c2ec3e8aa09f2d16cb0b14abd05468237ce28cc2ccab7ea036342326359e28a608222be104d8598ea64581224851d054bad958712e28c72a01259ab33993491901bcae0819005f50c3241c1aba2d5abb1f055478c644d431358df87ed0d9d2d39deea2f17ad6d7130505cee0b4d62d9a9b4353929393ece6603fbf787e0121ddedbae12e6b6f6f7607aab31c2c50833c48412851485312f3e58b4d731245477a6e01f9f2c5c63909c4dc3cae4f7e8b15bd2a5765eeda45bbb3ef4886b349b1dc9dfd52f4e2eb7e86ef8d3dbadfe9fac2eb7eeaf792dcbb6b8a392062e8ee8934e86cd5f374aaeb469734ed5c04ef8ebf227f0df206384f1418f1d14452fcb8870706c4775f61aec8f57b834a755b9e4f541197e98942228ccd921c6a3682dc4045da8e9e1bf47070cf0d2ad5dc6165d53d85f4890fe5b290a6c1ad4a86ed796edbb617ff3dcc19dedc9add512afe26c6f5db7445fa2666df46daef9bec87769acf89529356d99cce35d5d7a4ed525be8ef0e2fa9f99c8118804b6a2530e10f01ffd081eeaa9bcdc12c520c02c83e4535282a58dd8241900cfc088f2f5f4ddf7633228d6739dcfa360616e3958e86d163fefb3e9c4debe253d4eb3178517fd00b1bab39fa27255a92ed787fc588cb27d9624737808ab7ad6a8af0267ba473a2422dec97d4c7c4d75c7fc6d8efcd7ef9c3d2d38fcff96a1571486307140d2929e8d28f9c0c20e5972f3f6f8923e26b4f8cdb57da7dd3cc80acccbe5d3af789d3f661bc20c80741e70a10c2843467ab007e24076a5cad308a02ef308ac0c0c0b040ab3d490ba3b06018859e7412832874dabe79ed22b9f9fd177ffef985eb3a69f67ddfd2d2beb4d7487280ed39f3d4e39f88efb1eeecf3bcceddfa711a42c1c62f97c7822c692dfca2a96f29202744308760d729d36031e204cb12e5536c340ac34d9ab9af17fe6cedc156956930a91e5c0369f841d42a52bdba3156feb32781398872ad87f83b2cd11f9148dd27f0d54613a15172a2cd6ac110665e011b6bc22590783fb78b4233e36c19757c1360d14976509c43c3dc0e0cf4b4d0d00387b76d23cd6868f7be1ffc1cc6ae050c1fd06b6497bc13a433fbe5339676b15d57da72f0c8b5af3eb263d743b4c377c4c47e0f7c764b48465ea7d4a6ed8292db5fdd77549ce3ba92ddad4d5aff98a4f83d1559f01e26814cff4109e567e2e39cfe760544484c003f13d7586974eda3f162efa3f168673486e493c535385e9f1638c39b3521fad93988598b41151a9346dc0718e6f3e83ca5ded1795a9db3f3e767adeeddeee59b857dfb0d5bc77687edae5e5fd8af5fe1cd97db765f3e2b326cce8ae5156173972d13f792c2f2fe43422fd053efce792435e3e9390f7d3c71e2991d739ece4c7d64f6db1fd20ba143facf187a7d7ed9e4050b2697cd07bd6046f515157d4e762155e82cacd124a425368aaa62bbb6cd9b498aea67a08282fa6a5d2851bcce47d1e2358094d2a2da4b4062a143941277ec89bd1e063ff673a3e95128819d3a24273bec16f83fc9847cc17d2a6ad5e56d8dd60a0b48538e6477449e160f24a76770d5c9aca952aa6ddcab8b072f4d653702d3d6942c7a75dcb8571e18b22495344b5b3a64f12b636f2fb4170ecc2e898e29e93ab358ea4f4aeeed5a121b53923d6058126d13fa48f5da8e5923a63bbbafad7e24f40922acea9845ceb3a4ac8eabab9f081dba7e70e7b6e4f1b6ce238f84ae3bd2a92d1b709773f07ad4b566b0e1aa0df4456d4eb76adbcf6209a62ad1672f91b8e714a1b43654b7021270b24829580184b8e7135d2a45b92622cbc3340d53dbbe1c8f3480568077893b75c8ca68ddb24923ccb8cbe7d78fdbaa75e634332dbcb6c2e93093bf9c5d313d75e9106d524bd6a4596e06a4ad2a8259d5a6dcd5b9c1b965c329cdeae89ed51e9d2bca3bde8d73ca27dcc5c4330dce2ecaccfb406a87f133eb36ced626ac4a9783fc1bcc48ee80e10e8f92da415a583a2fc91666576a8e627007a233491730d6fbca4f2dfde8f74d5bd99929a386f518b09b1e5cfad6846fdedefc56143b4c7e98347ae8f8f7f4fbedfda562aa481705dd4f207f0efb27004fbffcb9f3454057b33ba6473b27d082ad2971877d04080158c18f7b0c92f1a68c7645d46625f2e755236898ab809d21cd24bbebc7ebd70fd117aa1e449bf3a0abab26c7a6c322fb4d3e28f80b91c25467a051c233ea3073a0a8ca6eee152b6a49fef1be00e8f47e46459465b50497ca6015f917ff049064818ea9f32970f00050a20222032223c2b15c6a7010ba3842cc2121fee8beb258d2e07fd12ec2ffd1b4e677e2748ede3eb6d3fbbbf7cf98b56feffbde7fc807d907a415fb8834771d26bdd861daab6a133b4d5ae0285dcf73480feddd82a8a6bf80ae6c11f29d263f984e7f5eab571b55944c28de45e26a85e6122fce15745115810759b006c679216932c969329b9312cd9a0bc06643f193e15155d534ab9d5c6367f63e1af8e981c67d12a4c4cc0762ce7e21f9bfb0f7493ff5a2b1f405ed5e40f525e93f3cc67b1a26801026c17bef067f5b30bade645445995f7e948531fc866caee8b9b96f11bcea25729e66d78b69a20ea95ddf91bb55b18f0eb0d31f7e485a1c20cde57b5eb8932f3d8e5f2f4c867fd0df3a9057db9526a0c34439c343cc446c38d0477207fa08e8daa156fdf414237dee1ff5e83decf2773bafdd7f98dcfdf1f0c5971f9c31ae74da243dd0e7876a1ee773952c20fe5dbecd7c857df9ceb0b50fdf3bb17ca3b6eeb2588e9c02fa9305a8c872a6237327b5e37c0a6a5c11a568c90b42746468bc351e2721c56ee12e084bb8a56ea48fc53b7a23f30dd397a42b1bd4fdad1d5360f42f4d0b0b633fffd03e7f5087ce430aa462d7f8547ae24edfffec293b3279f20b9345fad3edcb39bd73f3f2727be7fc7f61ab13a102c6f0158ca1b556411c038864ceddf1dccd6d9512c191929c1415c10fd55a93d678a896ac97a3e6f36ae5d3096c0e6336f8d1239fe474fd120a7e469f9c30b5496646d7c7b6dad233d253e79e7fecb1cf2b52dbb449b76d7fbceb5d59cda67fd66d4c5abf751bf2bb8ced70c1e6702ed85ddefe81193d7bce78a07df9ee054e87ed4287719df337aceb9736a69b1e17dc14e88ec3684e1061cf69bc39fa39cdf3a3cb35cdfcc66195f00316f780301ad8db0eabfd298f068e8e0a0b0df45764218ec4e1094c32a85366af92ef1804ac1b9a6863d25ef9a5644a882d34a1f3ccacadb3e77cba7ad5b9d96073167f414a2693cecb65f1a3d0881737b2d50f1f1f36ecf8c3f4902b673256d47d810d971e8571605c6ad72331667f11b65b8eeec8e302866a1140baa7c4aa99433592478b3d3ddcc81c99c82f1ed544134a2a462e59bc960d399fbabc70e56b231f65c7bf067618117af8abc6c57d7a16458ad7db75597e6b6f9be3ecb7673bfe2ab33b5fb5fae13f6d06ae1c94910a3426821cda2e1581491788f933fcb5132c505fc1e81acbcd181eeccb5990a7cabc82579130ced061532d69dcdf9b4826920d64367ba60b7bb4d3c28fe2db4447a54a4577f67cfa297969e60793679cd77de1b361dff37c040d7ac1fd043fcee3342fb8cdf31f7992ec22cdd81956c2dddf0564df9ddde404cb42e7b7263fabe1d7386c3bca8c5c845731c001486088e98dc7097111e608338a6f301d2c6118619589de5c33a8cce8b5b6a3fb1ac32b2ac93bdb635a98435a456d26efb1f3061adbc3b6bbea115b768ca842f73d065c9934f1ca40f23c10f1425f565179a58875272f14fd30fbde3ff35877cd7780d7f1802615e336b5f402823656fd76973e9d787d8d17a1c6f23733d8bfc4ab6ca738edca95aad51abf9cc972c4496439e81e7118771b0a12d7c2e3e2f93e86491c0748924cc1ee84fd2d17a02bbb146dd17e44888d8e080f090e0c301930f04df547ef272ea1302d7244bb1284cb9ed834fe4e4e2e3c7a0f297d66c6b3afd0f0e0b2dc9939331c7bc85dec8dbe3db2fb91e5e30e8c8f9f7574fcb98323bb0f2c58903e9459cd9d7b0dd4e2241eabbe4af1fe81223fc8c7ff097c5b2ebf00f2b455ef038df1808112dd97c6252dffd37d770ca4ab5796043c9125cb0fc92fdcee0e0d40dbff868928875f538c33bec0fb7433309711e6cb04f85c0d7e41cf97297ccacf621cac4a303f4bc8814fddf908aaf4339999b0944b40efb108dd9dc6603f784794fb2e51350856644dd591d06dcebd793a08cc541da4c55f82280a0d35e38d7758a7046491c526da5ab726a22d5d856f16da9eb052924a5ca5a4cd5af61e934ad949caa4e1eced35f2c1aa24f17c55b2f8f9ed3cf8994488f869950328a2c264ba4a1c2d1fe0be8576ce2c034618e488442b03ae12edb2a02409c3f1dd57087981814440df823908ad63580c0124c01010868eb4342b28e222e7d2c4aaaba7e42bb6f6fcfa757f1cecdaf3187b7b4b97ce1d9dd0a1fd06b9c9ce359adb6dda4e32fb589b668e4cfefe0690fef455a0255218e50cc55a48043814563da25220d67586296b89da14004165162bf901bc380a9ee5326f217a05136a7d88790a60b2799010726422f62b38929c640f499403a29b5ad2b953348d5f1170c736a5e38f012d3246363edf2a35213e74a863d6145b5196832eff36a43b0daa3ad138cbef0dd13867e3cad42ce863350ca7af1a0c3be51e674824cc5714c62702edc1f0cd7d3c14832157606ee3f110ec4b8ad164f3b9aa5541784c56fd8fb503e80a0cbe3526d92df09f1210a35f030023d2ae5f22c15f38c4ca4333c7254fcc9eb79e7c413a754ded62f98c4c9e691b119a90d8a699fcd3ee8cf66b7733991c1e59d0d8eefa549cbe698e417add980163e842efa7c130ef4128ff5aff535f75eb5a2ee985352ee985b88843b4cde5c9f25301cb5873470744e1c4eb336fe7e67197d0d60930df4f25248eead008265af5c399fe6266fb6e7c5de01dd662d05965219ec7afd112ec2601e5958dabaab2209bcd928ad72490b582b235949d924fbbee34954feb39e28af91dbc79786eaafc44c6f8a83ff00af6a1e108aa5fb6f02fbedfdfd2fad6e18adfb48d9e7badf26a6c534ad3db7cd477dd0ae44f52a02757dd37f837e6ec77d70a912f5245e859eb3e9542b4dcbf5aeeb607ddb9db4c1b30094f9d3e781e72fecc69418f17577360ae6c2897a28127931c7ee524812f37b9142dba14392f29c99268b19b5535962788d1346d1e82a3ffd4cc684d2b59425a4f1c31623c69f9ce88492475c98feb261fead0e9f9b20d3f2c2267c53b55f2cc7915b3f1e7afda8f9d9f4fe993d7276fcae7489f15e8c3779722658fe077c4aa2f900ff51a041feafc11697e9ac7b8cf71fadb12a862301a701fe881b4892623e5d98a14618c6030c8a598f92a21d7a38ea5e07a6be28dc43f361878a84932869ad83cda590ab2d3102d9c3d05fdb8969444b39f8ae68d4dbf20a9dfa074f0eb50e6b48c100c14743bfc547909bb3bf2cd55f7fedb469aa51c64eca183ec9bc361dfb253a4f5b7d62324fee066221e49619f261e9eb5fa78a45872e3958373e6a56c3a377d334978d7b51e56e5aaf748e2d6699f3e94326fc173afea77e430ff3d6822a17847ce0c63c0e819181b51b8529490abcaa2a8aff6007f8fca6250a335bd48b40323b08b169b23853a14aab6262eb2969ad8535b47df1ab7e134e96e4deae148be3b112f6590932c15bfe8da4ed38869cb36f6fb14ed9eb8fa1f6e17c6a08d14c903994d4400d31c25fe583f2308cf845c838242c986ba0d5849de26a23fce216673f25063e37a0e71d3042fbc2f89256ba81f7b72eba85be337b0671e66bfb053e2eba487d5deb31127afea98d8a58644fc4258a729c46feb56f6db144d3fc178b375402b56d14b75b6a418a62189c8e50d06aef224e41a71c2441b2a3db131801809562bd06a31c1824f33b70949c63b2b215633bf9dc46d5a3cfb2169165be53512c826ca1dd97862fe997d386bca58f6d3a829b3c859f51a8b235dbe227e32dde52a11d9af5fb36364e0cc05aec3b4d78299ec49b135795670dfb937fc09f4c50b76acf207d2dc88579744619ce0e7a7799f1372f1bab4a4bf527b22e0c6c744711a714d06c064026999ba2eda20b1f45206db864b4f6ce69366c335164bba3c34d17518d65dc9dfd13d8e39a5966a85d042c814729c3d5b015b03cd42a23961564a7ac29e54546531ea908b416107792c8e7187222678ae8ba490bc962d5b66b6cc08b1242526b56b976052e3c0e6d4ee147a1cc7dc6fae6ac5b03c710ce9fa6f369ea906f3f97c89128784cd9fb172e3c21f1fead82e73e85d83361f79ed89ce650bd62fddb075d6e46915ec3712f1f0c3bfb1b78fb037e4d32fbfb8e048ab26071eb8efd8d8f4c6ed7a461c4c7865f3a68d134b4797f47d6cc2802105f45fab579bd80f24d2e4ce69b98bf367b387df7ec579fa00ced3af08c5f5f372b27cd3e758338dd7a051c58b4a133d66b758e2b55f640e376d23ed341ecf0a398fd7eb41017c5735d3efc8324f9d91576aeed1a2eca14d3df4ece7bcfd5cadbff53a107ed3881f9ba5b5c56679f24abfa2bc84fd497d795bddc570b7ece1b58614bc1bedc965faa03b97a969035deba3fec92b4a06f62765f0b6ba49463da7eb2b7222e7e91d38bca75ef354cba1bac69d43d5b4b6c11caa6b3cfdae6d3087ea1a770e5568a77e0e552df7e91a77ee53c0296c20afe91a775e53c06928afe99aba794d81ae3a794d414ee9b216b84eba3315e30fc2513f066d59c0a3585990c6a28191c0bda636191593582136026301cd66234ada74d8c9e19a0d9809bf5a91577aa2971e2113597f32624f9b8eb171ce368f92a1ac1f19c9f690336cd3a93699b1b159e99fb07f916fe8537be87db7fbceebd07e7edfdbaef97b5c0348569f919919a3fab013f4292d461ae81c265f121284bb9d9de3f851ac4045b0abe54a4152b5435477928a643c1f524a0445b1297960bec544474584e9065c024930a8614d934105c07c029a18b479457a237fb2280a3d34e3ecfe11cf90662fee21c6fd16f6ae79cfacdd6f1cdf79ef9e50d28a7d4c535f5a32ec00111e394fdaec9afee5bf26cc3cffd6a9339347bb369392e1b3fe898ea0e79dafc05cd5d20fb8e6949f841fdd6b51acc0fcc21a1cf4369e0fa5fa4fc477c3b97d36bd3a5bdf77d95e39ffe762ae6c9e3b16f680f096574e59bb1bae5c16f679e0bb39fc678d06d249f3a5575f515681dd9d80a7b371e8c1cde14e8c44fdb2b202dc5f48d1029fc3c33018d764e0278b7c7a65af1bcbb57fd155301a77ec6bd2343fafef209232a84f5e3e69faf5b1a5cf356f7630f4e2317ad2d57ec8d8b143e81b9e9fa9c72ece9c306126a7eb2765a034117895b1f781007e066b34a926a38a2113a00f4df3f7a32a969955051e32518a2ee0441e553e02cfba52443c830de767b05e0fc2f82affd193e877caf8874fc28ed11e17b4a79d6dffea41fe88c964280589efa8f7301ee662169c1421252931219e6b79892189e6006f35cfc603e952dc5a9e165bacaf6e553ac25eb42c2cee5f1e4862fcd89fe71fbab43c78075e577e3864e5c52d6b3e5ba0b2ef02ca0a8a165ae8caa3b3168d1c7aec4ac5e7eb590ba998b5587b6ed6b86395fdc72d98a19fdd4bdb616d048112021a794498c5c42f48c18ea4b03e44b4f46dfc6c254808325badb21ad9d42662409b1d4f5c4594fd4463190e872a4e2b77c4bc18db783a3b47f69034f2a86ba82d2324b84d42f7041b1962bcabedf9f3edee32b27d52f19dddd414d0aa514aab80338b97e83ad372a0235cbb4d97009c2b2e9a52d984469e980326141564ca83d813730daa4824375de14238574aac56e461b568b3689367b378d32897ce70446b342ebe8473465a9c0552f721a966739b841ef1486adbbbce9f6fdb164825f7b01d60b0bd429db549067ac6035f58033447824e9ae14c53c1905108de6554402f2695eeb8c9446fed38265ad7f6ac56ae1de3d1347c822e285bba97fa642516dbf8d3c7d849a982bdf7dcbbecc2b8d1a1ecbb98e2a964c156f6c1918f4e98c91d26859e3875e4c8f461ac822c1e38e7081d4f5275fd533dcef7bb1def0e07a2a72147100d8aaee4994c9a929798eb077aa897929720242065389ba1a82f63e851a6ecd1f17c12491f4e6fc69ec479a40bd969690e7bf7d81becdbb1a3c3d8f7d125402da87fcb07ce6d4618703b6624b79818fae1716fa2c79134a0f96e562c9e53ec42139062239c25cd88d110cb7d7afe260ae6d662c1281b1783c54ec1bc1fcbf30bc3aee23b5a2985896e84513342a91fc158fdbca64d89d034ad696aeb562d9a3776242746f02b4381fe265568429a04a85ad2372d13536a7a1bbb2d5dff614bad0920003510335a594577f646f2ed9ca3e3c71e99d979f36676e7ca9a356c0599f1facd71f9a32a6e9dca9a3cb3c5a235ab8982891dbf62c579ab4b86afce9b34f1f2e4f157b66d1d591e93b078d4fa837dfb5c518f3ffeb80abbe3ff50f71ee051555bdff8d9a7ce4cea6432993492cc4c92494821c924194a2a8140422085400884964248406909bd84128a522d14454014441029f6c2b58b5ebc7614d4cb15f5f55a40c57605327bbebdf63967322958deef7effe7f9ab71664e5d7bedb6ea6fc549ee3a26628c309dc87867d4da10fcbbb0860b604910c54b07e4eb8a097f3e058c348a2f4ee434e641a55ec124be91d62b2856e43a8951e42cb0b5b2b1dab9f2be83d629f51d26d1ba15223fa7cbef58f84de3f217769c92f7a18e536e996d92f00cbc430895dfc1e67b60a147aa58e844ff7f4eddf3f85232fe64ac7290bffc981e39746e8cf53015635db7b50bc67a98fbb95bbb60ac87a918ebbaad9e18eb50b745d90f2f2bd8fbf23e19a662af93e7c8d886147b9dec3b7e4c905ce7dc435da042876da4441392c1a648f645bd3fec8cc1a640837f903e482b317ec84fd91959c5c5af264b036013272fd26ccba15fdbdb7f3d24ffbf69812f8ef15db0069df75bd0d8383f681be21e3a8af86ddb70c7d187b073dba5edf3e76f47075bb66ef5c4870f53f1e1755bbbe0c387a9f8f0baad5df0e1c3547c78ddd62ef8f061ddf1e1092f9ea6b201ad1b42faeaf76546cb9f9519ed2033da64995132a346c4939561484344464848465413cac1ef601783f2f1df9646668604db2397e2175136bab61a5d3cdeffa68c8c9b1dc771e46a2cbe9739333d7d66e67be81a2d9a8df7f175a4bf8201218e53e5458a6d26c03ec03375aab868a36e8460c66431d8f4a2149a10a3a76918722f794a879c2ffeec958fda7f7e70cbc774b79c31eee6b5edb33e70fe1d55c5a17e9f1c41c26d749b3c71effec7151bdf0422036a99f83ca8d30b365c374a5df2484800e9471340b48c16d64f5113aaa0d3c1df3aee7de744f63ee74440a19bfc9bf365d916864702ce23a36712f2e2fcfd743cb5bb83e391678bc057933c120c89fda8a746cfe883f4bc269822d57399b06b68599b0149fa75285548bdb918dd845a9defb1d9f81f5f3c834b5e15dec54df8e8a8ede3d143ce251d8fe0913b5038dbfe311e2bc70350fd84e669d1dc750eb26dda20bb05b1004a465db3e972ae0dcc820c900e4dc600bd9f0f6c19001b246964d82025d326239ded8ea5c69e7f165fdeaf47e9a647563cf4e1070fb79d0cc467828ea380075f46031f7f0c9f0edc7ee5d6c51baeff7819b11b163d7079d9a3f8c19f7ec4871ff5b03d2a7aa970013dcb962958e5659e3a16cd297a43b9664e8f6b947c1356d456b8eb4675c06f6e879c2342ce9fe1a7310666e8633e341d458e050da0d5be61eca752ff543f4e311acb071dea411932d2c01842cd164143642304a602b078bb9d69089dc76f05e6a70fd871d4d61a1c1ba08f0d7e1a0dc4f55c41ff6f672dc7f796ec18356ae70876c8f5fd841e3abfc9580f83b1aef7e7a11a3b15c6a8c3d621e7aaf36a8f180dbede1a9109436182dc1b36cfd04e3987585e9bd8c17fc7bf462153c0ecaa854b972e1c7bb3017f1d8574af1dfaa5bdfd97a03327ece39b9edbbef3544355fad1d3ea9a44f3d0a15e1fa5c7c60ccd1b4c845c810d0986902022934908520e9a54db8a43f6d52ae3a54f3862ace6705b1f5b50a0bf2f593509951a8de7aac9770629ca864ddeb3903cdbf220d0f6e069a48bc25f1b6ea27457cd0e40a628fceb1947498983fcb9d7d1d347d3ab1a4eeddcfe5cd378fb8933e8a592cccc12f8833674f294b641ef4fda40560fa4b601c96df0e4708f3674725af3079ceed286dfe3fad36a1b7ae73e7aaeb30d80693789fb92acd3bdae3fa974fdb1775f7f0ceef5a78d9be67c951de87c95481bcc25fcfc2567307de6489a8be50bf1103e08f014c1aa0df9fa4500f70919912027a6024ffaa151d4f42768c200f70c297a0988ffdcd0275fc0cf4c84a0a329280dcdc013d1763c720559d88fe1e144eacb47cf39df73be45f7defdae4bfcd322644bd888a4f7799e2e0471621892e343fd95786a8e11215c9ed12a31a092446de39923d50d3a03a961bbf1bd5ec671542a7474bb21e4af3c3f2f86b0591259a9a9973b3aafa391b9117d10939692d837dad2c716613319fd7dc9580947e13a32569012781dc5e833fcc148e186a4118d992675f467a423cfa0ecdfdefe71d117fbf07ff0773b90ef23279e1df3707bee1dd5e1b76cad5d397bf6bc59788e7d7adf9ce29cdc82e9dcdde8dafb1b3e5a8126a2b1d98843735edebbb0784da5317c4efbda2b33e7cc59bd7ace3fd91083c116159d9a27db5197923eb840736193416f89b100d04210cdc1077f1acff288e2edd00991ee4eb824f321aeaf35d04647804994dce1e41966a328670a25d384471a31929929e821c35092c420fe3daf61496b3ebfedce8b2b50386a995473d3c6775b3e3979ec1f81e9b8ad263e158270b8fed70cba31b77f387fc9f98d3ffc3063f9929b2bc26fff787de4339f5c7c0d7fc3695994d836283f7aca46b90d135d97241f327603890443e6b40e21017c12444f1485369d86ac430c3f99f4169f3a12dc31f2aa4dbacb686418635f635f39138adc1e18181dadf722b30519ad41c60056752bb15cacc39a21b8413232ccee782f9be4734b1efbfd1b4b0ea7f43bbce4951f113b78233a1e1d3561f4f06a34a87af8e80951d1fca4b78f3c812fe27fcd6a6898850c28fcc5136fbf3df5e1cadd8f6e5e7beedcdacd8fee1ef3f014f0bd933d6c1fc591784389110ed41229203a4cafe1393284c842c59528b68a20cf53a4c15c38198d7c49987c82ed71a25a89220ef6d8b6205db55624eb1f9fc1ab3690708ff320e7f593af62e46bc0650d4b005cc3f47a49b51c0010c3c444a71ba3d325323ecc0e2edd23802808dc019202756754638910622770d55986383ddb6742ecf28d0ef4dbbf178d29f08f37f49968597d6b3a8e5bc46e2b71f0dc079276cabd53f153ecddfb9ddb8a1d2cff8146d3785f35b23a37c358d88fa3f9a7290e4f1af8a7c22868229c584b6b029075ad4985a774f0a3ac96c4be96346b9a2dd95f241b36b2025c0d999be91919a999019eb16636b28347b00852bc33ddb835417cd57768caec6ff12f68c9d70f1cfa66f1cc7776bc784bf8ce655b8e8dc25595750928ae6edc8abac43a1ced48094e475bd09a3e08853c8c3477acbfb23762db17edab6eb92d387ccc2dec5da878f1f088b275a31f5a1e316cf10846c9cbfa915b47ed20e979a980d80b50f590393199f682a846cd90e5986cff1044eaeb43c44580a901812c86acf672e431e13bf94ec470335894d84a64c7ff38f2e5bc96ff3902dfa64ff1422d78a3d7844fbfdb7a754fe4eeabdbbe434beadf1bd72eeb1e5f0923a91d712cd515ae0137a9ee71894fa0c7e729c743dc32956c8f5ca51c1fa3d46bbaca36d3e377539de49aacdfd17a500ba45ab51e94d718fcb187cea3d62985e778d489a2c71f558e8fecad4e94f8e55daaeef483389ebef70df97a2245026ff7e10074d1750bd1fb1c27c4fa2179893e48b674a9f8042c148481ed1f1cb54c3962bcc00e4ab43d9eb0f684c80c4110806137bac7319a583be182c12a19f5c1a370406df5a947cc64ca2e17651d5c791f913dbfa47b5f0dbb985b2cbe4944f9602612f1238e6be510ffaecae7720fe57325cd32d1f776d9d21e9785fdb9a799ffdcd3fad18541b94c029b1664dcb9af1768ee016204223d35795c46a65db5fb51447cac867ff24c8600198799acb0c186609d86d1233d0dcb710f5675da51253a5055a2d1e5e62766cf7abcb9f9f159373fd63cb502e1ed3535a8198d9d3c790cbb78c6470fac7de0ecb46967c9c7c7cdcf6c5eb7652d7a7be3dab5bdf893c86fee3f9dd8bbcc2b2af62e193899eee336f9389c877a56f2798de481d9fb9a729fe213276c794dfd2d9da03882afc9f70b57d5e3da1fdcc76df27138afe9af9ef7eed7e3bc4d3e0fd7e916a874483f7bd0f1ae424797f80af9b7b48f3eef5d858eafd4e3da7fb98fdbe4e3940e9b3bf663107d4e48afb11f102bd244f959e9e6db77f4fa68fa7b26e1f763623413cb9ebc06737d9b627f984bf8fea57c9cd67cdef603b542800791cccc6d6c18e3be4ed4dfe03a9b721d582faae4fba8374cbdef5cb7fb24ee7d7a1f9cef43da7584aca722f73e86dfa475e240b89e7bff9afcc415ca1367a9f637cd49f9bcf2c637640af867e5dfe26ff2f5e2bfd5eb7517fef07a9b7c3dfcd65ae5fbb50637fd077ad07fd14d3fe12edf42e9bf784db58d4da6efbba8bcef7e85fe3b54db99e6961ee76df2794acfdb0afdcfa9f6215adb4184da0e6a7d768ae7524c7f97b92ef3b7407c3e3bc6c5a835acf959e43ca66beaed649c540aff43f84076de1b047bd778067bdbac01b16625d23bc0ac047abbe153789a004da1cdef444926a45db179d08e276f5de383dff7dbd8f1e82b287407ba1d7f7dfa3860677e897f99fdd69695e77fdab27adb57eb8fe0573f6c3b875f39bcfa0b42d751bc53b8896280e7e7e5589000b55e68fe084fb44cb14d42228084d6a93076356ed17f228dd8b232d6588bc166d56b00d30ea29e4519b59aba193b0d49460a91e2c810aaf0d981eb4b5fc6dfdcb11385bcf848c7163ffc81d7868d4fde8e066c5d53ba3a9d653a76a28d617d8ea081e7da3e44838eb4fffbce555b7f3abf6acb9b735233ff4679b99690f42fe12451e1d2f3745a119656e40ec474279157c949e48a1c500549e4810190444eeb192113686453d02914875efec0d9802f38ebb905389317aeff8adefacc398395ed1e93d1dbfcebdc64268089caeb43cb9ead255a00e2aa154b1a87caad81567f5e84fa0ec9442af66525abec84e25f7fc7306cd3f2a9cb4a12fcdeb6b45f7ce8c8c575e86d5b7d5162415178fd132d2d4f40fe2d1ecd8e936085111f917894966070e86d0ea4475b5e7bed180ac55f627c5a78edd5a3f8f2d505f87bd92e7b1fb34a5826c44165056618b3226fe9d0210579b939a29fff80fe8e747b9ae8e39d949810678b25728fbf9faf37c79b89101f16aa057051d61b317c09e3cff8f0fe3e8d5e5a810387074795581de2250895aff345dede7e93f5c8cfafda7bd4b0c2c1f9d95983066666a4a6f44bee1b1f131d18a8a7fff907403e89d524d98cd60cc946f400bbcd61221bbfc324d9851b1cbfe1f5cb168d692cdf56515fb1607e797dc5b6f2c6f256e7cd8bc64ef73c36bda215152d1ed350b9b9b2ae62fefc8a3af2a561f442543d7a6ae9dc7965f5659b4aebcbe7ce29ab2fddd4e308fad7e8a915adad15f5651bcb1a46b7b6543494c9b2e402e787dc25d72e460318b61a05279741ed107a3d9fe8f214ba84b322423a6763a35ff90a55fe1d557df9960e5fc15fa217710e0a0d96f1ff83b9956cabdc971ce94b840c12c7d910b712bf7eed8d1387df64eb580933785e2d0ac65fddcc7d2fbfdfc1ef16778a06226fa53fe627891c53d43994e95c9ba4a2d430a85ac9ba216257f5a3b1163a9e63a3ad169e6810d1b2675f4cd985379e7a096fdfb068346986e3c02328ffb7427e7769e5e8510da31717142c1eadc45db32696e3667192708188237d95ba8f7dddf8751097cda1a1ac28d03a648c59f891fb413c0fe1448c593c2f5f2f9e5770ec04e621265778538864bcc8c8b492b13908a28f449e25d79351c6481a9670d44b0b26541d1278a14449096f62c1f306190444421204be1afc566419e485f268f99f648a0a6e237a09221317492846b51c110dc9f33bcaecfcce797c67c51350b2f4041a80063e8c4fa3010fe357515e4dc9889a9a1125351d49e4db84f1252535e85b542d1fac46ee6f671e22ef751cc57f479947f1ebf8f58750c6f1acf2f2acec8a8a6ce51357e55454e40c2a2be319e50b11ea1ec4adec303e81cc583f66f888e349a44b03196aa8044d4bb149514495108fc38c225c4fa643aa3acf47e0bdb4bc9fe0a7f7a708e256cedcc57436ec8d2751e2aea2fafa22f247de3813fd58575454077f30b6b049dce9dac8f840e54e2f1dd8498b3d0612ab08f01a1102c03948118e8ab63982787b5ab4c344b68069f86d3cbf75d13434eeb7ffa0a6e6e993f0446cdab960da8009131dd366ef95e577571bf721fb2a278964c476fc2c8f8b8e9fddf886a98486dbc5404243183329cf272438400f9468e4ac9628ca16c0e042446e06b40881c8c593c08e0cf9760a6c6727c9f4c2f2ea3c839f2f6282027dc3fcc264eac51ed4a368de24b967073715bf8517b42e6c246df9153537354dc235f80d948af64f6c9c8e775efd153fd8b8b015adf76c9fd481f6cda9cf9c347e60fdc25d502f8cc7dbf81c900f45af7a882df3621a3b04c50f2828f1454bd019612fb79ecc82a4bcbe3e08965c162055495318b271c871104d4abe0ec7945b63ac14dd035124a464d66d0fa09ba6d0b735fb6473cdbedb3617972c7234153e7973c5aead1b86142ee2229ee93f25ab2c3b3dfea58195596559e9742dc1414a7fdbf2a2e5fe2e920b5556d34c92a9b0b275e97021aa0b93a61195f9c0a4e94d78fb7f7ec607a72f9a87d6b5ec9bdd9039b12a7b5acb6eba5ebdc6e8f89ff818d2be8cbc34798f11395ede5d409b2911901b28ae131e4ede31e4e2b074077074df01f89fae1d3f74f4323a7ae8f8f5ebe4db25f2e51abaf7c47d477ff8e1e87d27be397ee0e19f7e7af8c0711873dfe1286ebb749289158e839c261c471be958dc822e7319ec3f19517884ebf19bb05e8fa770a7e82e2a31fda9769b04e50fa16b1a816c96ab82c0173023706c6fd53c41bd85b27250b48d3bd551c93dd451b96b17fe75fb763ad6c7301f73ab084d90a3189f17dbc7e0c781ada9049638a6bdbbe8101714ab87407a480331b9219a1d0e64369838b7492d3d165d6b471cfe2c27f596a9b55b938bf057885fe3c7ea8dbe4141de7aee73f40fa76e7d7d6afda449f58953ee622f63fb50bcc09a14101415690a48a67d46b8c3bf25e410bac8b83004e8654c43da65c8cfbde331345824c4c8420c3e2748319cd510e310e89f9dfce6c67f80128af1074f3ffa6f7c6e18eaf7263e3b0a253c7be21b943c928bc33b1f6a7b083f8f36930fd47c68d56154889b0f2f57ea5a35a3e3201f0b1f87033dadb8087dedba9f302573c4f11435c787ae8876581103c0c64e5642f5285d0add993e1a5382c0990de8ebc9f8dbf335f8009a20db84bee7d6f323c8b82c1d713c8d0259a915cc14c4546a9ea32111fd0439e14f51efdd95cedc6721d9d24ccb196ba0be10c5330661d60c707f721e94b90cd9eb1a7df006d4e233690684ef3ef4ef79a8e5cb23f81f9fce9bfa7ed5b2efd1d65f7785dff5eb56b5f6d44ce1188de9cfccb31b03c97aef45a196991b2d72908645dd296664164439c42c5d014fd39b954ad0b64c05ad1d82fdd1be0d4fe5b78e1ab721d88682eef8696b79de9eb8d4aadbc6652cfdc71ded2d058b473615f082d7d61f6f6f3e357453426b6ef5ed55d7ff5977689a4a9f54255693bddb9e97e247c6a7197c1d25568bde1f760d281b5acdc895189b14581f8e2d8f898fb152f137508551560814f4dd8fc448554bfeb164c353835b4702851d9797fe63b19b5efe2c3a4c28012a473517f05cd43d1daf2abf816a7e3714ae649ad95c6ea63088c86a363a7bc379a464ecb14c3b7881e793a668184da01eaa1a505b14b21b4c0e831d9195fdb3737bbc74fbcfe22fd85cb60317daede869274fdb7e8c2de2fe260c20b78a64a1a0b21b99e2826412b8bf755ce1fc70ffd454f41a5b84024f23e3fbbb75ba1d4c8ffb44b8cf9011e3b0c5907b8fa1d369697800e7c7169ddda1d3ed7e1f7f7b5abea7471bd84e9993d66650daa00f74b781b34954006577ecd779ed3987225e43e16c2e7ac66ec743d90ea50dbb98bbd876369fac6ce5f05cd9411bcc00a0cb1ccf72af74712e0dcb33010ee6da9e67645f6d678e215060c830030651c62e74e9ce97d0a6471ffde927facee5cef3ec5dae27ff4a7f70727f70a8f0b51db3b49a59db5f759e47ffc2976263512036431e2ff26397a1d364c045d1671a3d48042695eafd59e56106b214cf64f5ceefd1e927151e4c233c9809b538e9bd7d4508d313aa782a6212d21ac12c0fcbbbc09676cb1aa5d419edb49d901b8f7eb8f3ce97eeb8839d79e0c9071f7cf2802c13a3c32c277cc5da402626da23959df9fb943adea7d45a84f75151006cc1fc1814217cc18a5e59f477263b1f15f18b90a423fb96f30d595672bee1ae25b80f8fe55e772dede4a75c2b96536bc522999f524080ca4f418db247fbeedc751dfffd19fcda9a4d9bb4f873d4472bcb5fbbf836ae408cf6dcf3a8c19f6c778dbcbcccf29dcbec0df63cd8ef002a822b708e650f3bc70afd8e1dfbe5e1877b1d0322a5194eb553f810753cbbc700403858614c2f7f6df3abdb6769b4b3e81030a3a09818fc0d95a1c833f7ba5ef0988f31e4f5301fd9bdce4fd868fc7c7c3cca739e3fb9ead15beb349a29ddeff19c8b827109ca898bc32fb2d1cef3b74cd168ea6e7d7415e1cb24e76576baeb59229d87310328e5c90cf5ee7280e100165a815a68796aa185e82693d13f4c1f26473681b8a9d8badd15ff14c3ac1b4c00d50d5f5058b860f8f0f9c386cd1fdeafa0a05fcae002e7e59ca6fcbce9b9b9d3f3f29b7296e42627e6e62626e7ca3ad74bcc0f6c3d6b4310ad6ce9e015599a77eb6467f84bdc65d10a116f7de1f7dfc9ef4bf05b771d0ad3318d780237dbb580ec81c9b4455646609150cd2335255110502dd8785085c51a60b152814c1e468a9b1228b7a5ab455e33d9171fce6e2a183c7664a6d57e2cbb79486675555a74c606efa285c3fac6a72468862f2eee9bd04fae13c5cf618b45d00447c9eb0fe01f98c822d06d0162e4e52708ce74597f1879f5f172a702aac3450f8bcf7e74e82b7e0edaf2c827bff72ed2ce39dd9528f95d0c79570fedaac7bb1099fa663dbae52b74889ff3c923788e52030bdbd962d7e96eefa3b4cf660022019eca4ea14d2a0b83b0653a5dbb9de8b56d76b2e4ec7ffe2b6c47775c7ce477de05b4cf66c0cb0cdca28f64e477c9a25bb713bdbd0b9098f5fbbf7a1edb1fb98867caf112f9dc78d7339d7b06bc2b986e045ddfc6c82f33c97b447bf733bded1902592e6859f53c54fd823376e89933782d5aece6273788b6b1cce3bd9461b3e55eaca210325368910ad8ab2095b9e799de7a104a9d1ab941cec617f067c7d01dff03ef3b844bb8979943646da883f73d26d0605ff9b511448ee1d8d932323045ace1aa206c095ec1c1cbc341d069a728c13d4fcb2d27cb5b4097969bac44f090b89771ec079fe2d750ff4fcfda4ebd8d9251f25b1e7b7516e1d8e8cebd3a44ee63d01538a60aba809b427172ca005e463149753fd51be71dd0d16458edbae3a53bef7aecf2e5c7e83ba7138e9d104e126e25d1b5c1428da9f2fca43c8519c8a2d21e0c8510960cf6043e8b3f134e5e1bc5bf70a5dbf312e9f3cc7490b7774e32ba2a97f5f23832c3d813ce27c8ce481ef73dff12d3e57912934a9f174b8185b82a553aa74c07d077a6b4478b651a552ae507736f7cff9fffc2733364723b9ffb9fcbdc9bff257abb3c979dfa1d0b369bb9fc52f67ef118914dc44774d4266c73102d99a8c8446fbeb2e2ee5dcbefbe7be95d3b97dfc5af58b1e3aeb6ddbb96ddb5abed6eca43d727a82f3b9b1bcaf8ab7daca57bb13f0b75118ae97a55cdb8ed00d131aa20c5d962c0daa08031c7da2c2cdae3179c3e2022b4afa53c71c2b4fe2636e8ecf8faf585e2e980a092551554a764377125c2d364af814a45308c00070b4afd428d0a224540107d67deb89c8310ab8fb688a0f276d6c6d55be5a2b9b0e348ec0aae6840d188c1458d1fce6e7ff59e697baa11bfbe7fc1f4b1e575b8a339eca955279e1db561828a65c8bd287cc384108d055036b52c2b18783204695111a80b0100178002099e5786da15a9bf9507d5ca1c191c44942b907342508824cad88019a23523cda157ac6bac2417ef4599ea9ece9ef8edcb09f58de35e7bfcc8ab5f5e2c9b360b7f3cb932b65f5ae26be7e3b4477cd08317be7de7a537f19ba5d31a4bbe63bf2a7c756e69d6b009f2f8de8c8f08eb89262e8181d70bd63bd93243561e8ea33386ce6904d3dd442d73ed3dce7499ed6248026c1fb0ca6efe810bfd011f41179d4e0cd8f80d2e97705c0407cd153967a89fecd2990b365741941a354820434327006f7805a1d50be9742aae8682e89aa27a82fec27db63f775f4dd7fb88f0a5de02957b58bea9e7ad9e3780bf3c50764159a0e280d11260d3ebbdbd2201d14c4fc6b0232356563c651f94c928026a9f51fe5738def1d0f6cf9723b4e2b3ede7b01e7fe4376efcb49908cd9cc6553adf411fe1d8afbf41f72d3abbf1e8c6f7179c79b366ecbac663d36f4568cd37dbbf798a105849c6de36fe69269489002b18d443f54734309083a243003f4a842d751228791855c228bd3e263a9696ea42264f102a05b75636f9404a217bf6b69c435357bcb374e93b2ba61ccadd56da58302b7f73c374e7bb9ca3e37576d9f60105735f686d7d7e6ec1c01dc307d567d5acc45b5e91fd4337318c182dbc4bedce61346e192a410a605d1634348cb3993ac94419234cef2ff08c22daca96662af86b89e06f272aa7a7b119797cbfc8336f75300b2b172ca81cb36001f706f9df18f20352d3b9430b2ae178e5828e5fe9597282613bd6f00fe0b5e2e734a6f114dd8541ce55238993e43ad573194964448969233bb4c8cc0248218e07bbb82852db08042c22b13c4cb6a727f6bc895973c37bf2ecee5ad864da8b12d48d61c8fc5fcefcce5d649879455b822c7a4b342d4e4a576f77c5287b46a6d502f2323005469835d6d619aaebfc30788463f4b435ab0a51d988bded37d5af41debabd3a9fc274bb2d32c6e1c57f1d1a37a1a4627264c94034a2b1a1f6624a4e98f1d3b4a8e0487300d5dd3a56f0fbf106f1538a9b5d4457f41c3d196701d432e3115702a437d2daf3d56a703107ab5c5848901160503522138802252f8ff89c5899661a960eeb3e6797d738e7eeb5dbd1e6a54bdaf14e4da1637cd2a8b09bdffe7b6a5a722abf7fefac80a5fbef5c929f36286b9c351f557a27a467513a9d19fc49e7d7d2e374ccd9299d71aa59aba78ac930d4aa05a34c50d54bbd552f73519e16ce4ff77aa7c5c7a52094121f97267ee43cc7c66db426255bacc9c9c09756c297db095f7cfe94eed69bab40e1834da9df4b4634686eca324ffacfd9deb605a12d6dab366e5c9593969a9b9d9eceefdfb3d87bf1be7d8bbd17dcdb362ecf3b7ffcf87cef7c2205a38e5bf8437899f811d977c7d091ed4db743d9b4192c5b1e402e207481e05c4bc9aa00c70f40be56039a2bd938f9467a12f6b68aea27f40116835950ed1232ecb35d2f2a802bceaf07368e9dbe17551486eddfc07f3fac79012ac7c76ad3d04ae739424f3be1cf52c29f30e60159be0ca748bf347d782e1935bc305be557e7de584bf7c60a32b72c3402584d36fe83cba1abdd57725086e9469756d36a4c21c141817e3eb46a5c180aeb3226e57964553a41cef0b48ba273cbda35ededb3966f4f4ace8e47b69cb834b41d6de0f7df37dfb775ff924956c7e401be5913e3ade3e7c2d858ca1fc0eba4d3143fed6eb9f5318086a3255a6fa081e505321a680504cf239c5cff002eb45055b94a9d5d12cd9da9962b4472220be28347509744312bc0ad0306d2467721491e9c5400950845a4c303c2c1e04e5aec8ffc356a8b6395169b14041d5b10d9b3d4e157d33cbf754665c6fe5bbdc28a3543fa840fcdb4a7f207d0de85bae577f747911ddf0eb2c4ae4459af0fac1ea253c7e049bc8cb45bcf64d3199106c3ce17813c44e5321a1444ad0010064f9189782aedeb197d80d560017433792ecaa1c956a5e4af55ef8c1f30616cf37e5bf2e0b0bdd269fc41c1bc95f8553430cb9184db3830cf5d3fcf9f744590f116a5ce46b03085d3cc44887613a864dc2407be4d1601ca862d2503dc6831449bddab6a67e94a786926f8c12819993215f68e9b0636f41f131c56953da609ed43e5b6146f761f2a1b1e76ef3a71d7b0c47e7d536f5a889f40c5759121c620fc38f962c76bd938429fd397f0a69cd0e7cba451fa6c5ea0b68a88e2d350b592fc357928411605725fd628631546d84d843a5cee15692cec73ef062ffbc830f1fc3d822601dfc1c60dca2743228e3f8c964b90273384be678044a6b686d661068776bb24b200d14abaa3912abbb0d1007033622b54acce00ab8586d3c86fb62a05fbac1619f49d08a34ba63a227d2d031f2c2fbf57fc743e76e5890b7c9f45fcfcb56ba99cd9319fb4758b78e17f639375663cf7c0042faf710f3ec79f6413f1899c1c54ea7c9f3c732d79e6bde4996ebbaa4ee2a9cfb604c0c3c082039f0c9a0c2210522cab0101016e7d0730c50c569b643570ce81e3ab1fdafbc0d1dac9470fee132fecde8dbfc7ff73f0200a437aa0dfe9e3fc0897b9d692be52f42aa85820dcb8abd2c84052bb4a00002dc9a8f454102e0bb70eebb36f3de9299fd015f7f8247e8b0e660d46944fd72f1379e4aa308309666ae89aed43246c58b361f10b1358daacd9444822227835c84a5c2d95c12bc0312ddb637b39599da7b3400f5a28da2b6dba1dd6319b3d484e6680759c1ec974c6dc89126246b1f7a2b5d3538ac3d29b9a56df83e263acf1c28ca8c492dada30535a6ba939219a6cead73fe7f7bb3289ec04d92083986f285ffc831127a445b31a2986f05e03b5238d54d2a758c4734524782328494ac466568b240d2b35e910d434ab261f1a662af2217731aa2895dee336462bb1da6a000b837b1b7bbd372f8351908fffd27d642330236660ff8cf494e4be7196a8c888b01093d10079735e92c0d890cdd7638bf690b6d25569cba44a2f4ad947d42975c53aec324c341e51b9c41a3461e4e886d56dc34b8bf7ad9d7953ee90bac5abf0dd0173e286058f0a9d8bb70d05512c3e47abbdef344a49eb97c2ef1f9c195f0c4259c44810cafa671079e7a6f0a87131b94800c9ac6f98792e917bb2a9ac7dfd3dd22fd9a45fa2986466207390f68b2ff4cb002469c94497a05792baf68a4661134b19d5a4f3662100ac1a3e25c2212f16ac71614485eae4ec9fba85f0d442b8eac848ed176f33275b92bbf0340a45f9f4ced3cc6e3ced2e097908b4b1b85fe97c73d0841222d4ae2c44a5257bda6fba297768c3aa4d9bdbb2edf69c2c7bda3bc3ede971917159be5a7e7fbea36f91272bf72ff45eb4b7ad2adf7b7035919cf2c6b50343e3c3cc5486bcfe0a998f3f105ef661e298d394935e717dc8e826d34bc32a5a42b25c66772ea391c888466d2c4403cd82706c39e18893242a0103661827a9633ba9e75d68cd8d6f2273412de6abdc40d61909323e59f6c6b7d1aa12d1a02744ebf5505582b21ad0a97be736e1b4a7aa70f28ec3973fd1894461a8e8e46ddd9a7b0b819d31995ec23cd4ec3c6bb484d93a39da50fbf000555b603b26111974b7f437a22b98553f4f00591f8d10d640567f1af8e3d64b153d8106a044c746c7bbf73ac07036d23acbb26c121b6bf0c83ecc707aa7d5edad4125ab2a96eddbbab038abcfb287f4b9fdf273f3b3b2874ac316042d7a7c8e75e296f2dba6cfd914535987dfd2078fc84e2f6c1eed415f1fa62f9347e9cb0822f44550fac2c34243008912697f87ce84e8a44e3a83c02206d1f05d88b54936470f8a2797dc6cab1990df49b54fdfd0b9f113625ef324ddd87f5076caa03d93dce4c7e604670f4a0dc4a73ddad0ca7d82378a5fd3363c26cb9630c04cc148e42c6656801a2f825a45592032269ce17b39532ddf680523ae287062934629b8ec190620d13080b0bcbe64291039a836f6871757e78544464005ab88be917d434340d22652671fd447eb31f995b2638091a9caa080beaf0f143988d275cba0731ccb628b420b13f27243862435af5cd96c2f0ad16ede5f1b9bec1b3164c00007f74962dfba306b4e469ff02874ef02afa57bac51fd9d975a17a1b2d0e0f3f671055e2099824cd240fa7eaba4612298f5b4e7755071289c16799793abe24059044d1e51b1ac1172d47811404bdd963b09c9a2773c5c8aa0d6fd1f5d5b9d6704d4e69060484bd5690923225084a6bbf2477476da62933c13c10164243ac7caa57b11dabdf097c03ddad4d4823434303fd5ee3d07f987aee20fad6f5e3ea3fda5b8c891c973edc3bcb423675e891c48dbb99dc84927a537196f75066a3582222741d63457e5e1ee728b4ade8cb721c0d0691a7638ec12c84a448c7166f6d9fcc4ab9f3eb1d9b14f7a1317580f5ec44f7d9279900b2772527fa2739f93fe949f1c81c6d87fdf3ee974c7b794cef7099d7324d1c317d0bb7fa557e78a1ecfc1757b84d4156c2596fdd61d91e479ef90e779ab7e478dc0caad968543b916274be30bf401d45512a62e905041d5ca8174ed9c7fe7ab7b57ce6bdbfbb2d080ee753e8426e1fda806dfcf56c23b9e20ef382c7e41f4ba0a45c7869c6f59c736ba3d9ceeb29fd4c91842469887e2c374ea3ddd156c55e751950de7884e057bbd780f51b0f131545e9b8657804601f44c22f4dc4edaac552d1e549db8b144ac65b401fa4e89d8005a1f34bbc3f5e3fefd3fde2b8978076a228d6ec23b4883d98e45e4f96de4f9c1643d1f46df90452461de17c982302d5a29a3dff76edf0e0b31e801e7910946c16e2d1b0a4929952c01ce39c864a44b40a64dc5ef73ce1a73efb559ebea72e391e87540cba3c7aa6d49fd62aa85e56fb095b5955353034a136334b9de92d7609f989215b6a8f038c28b5384d6a9e2474c902ab353dd53271be3095bd6528761b552649361cbc994e3544ed8dc053108359c6a6b776a46f49b3074ccd2bcccc5f7dd5658141dd1275574d486c74cadec5f12f60fa25799d263432203e4be58cbdf8fe78a9f3156e6aabc2a5b68196928de80e6d2a8e2d9ee3120701c05bb069c29810373470c358eb82f667961f9ef5c1d4b8d23f46abeed8f2fb7fd8587ffe9e7d27431ad25a0af39204e75e123c8d0540db456b5ac51901a5748950ee7072871f898794b9a6e5eb747a8888a8f1fd23073dd8c452bb7a3dcf8326178a0c54f3fa264d8b469230bfa840445fa048e1a3162d2c2820433e86576d2c7d5d239c68f49a17d1c037aad9650c7ca59a49d0aed545068cb63acfeee2eb6ead5ea6c942ee77bfb5a2705c51945adc9373a99e89a53274f93b8253c1b6d91fbf30ef2ae99643c699941f45d291a79e7e468b81c58da1b3d5db16e2f1ba4f507747ad920501396738467e238c43bd169ec22ebd66454bc62127e8cccb11a2273ee216b4a289139efe9dccffd754844517d584e0c36b060d20fa38758cf43ca0e1e09f35be410d99405960a2cf04944165e029350392d9323caf6a4dfb98cecdbe16180a21016171e6732fac936db5014aaed61ab849d3ac89eaa38ebc06e94e6007baeba6be7cd5888d08299c90526dd1614a3617d02a203a7588387f9e4103120bb7f6a3ffed0ae85dae5f7c75bf3f1e67c6ebe961b1b97b42cc9cbeb4cdae421dabc4a902567709f91fd7a3f63207ca9a43d5024921d3b90e821bea0f496d0d831289f290a8cd804f9b714e2a25b802b6262a3a322fa84998cfe7ede3a28a4e9de7d1508297970da8c00806de82c86ea4ef1373ae7deb4313379c3ca39d1232d7bd11e3671586656be3dd99a94929618972ded6f989a511992b4bea9c5107899fd60f662e7be3e8ef8dcd4967e19d1e9990e80707d04bf88da8587a9ad18ea6d0d6546138172167384b66b5f040a8f1422c385365f6f226349468937b6850607718126ad2950db16e0afe3345ec88baa0da4a7d612d92f32bc4f64930f12fc90c40b52530832862153a0d1d4a4475a03b954ebd5443d77d59d78e537cf6c6e6a6ca8ab9d32a9664275d598ca8ab2512347140d2b1c32382f377bd080fe99e969a9fd9212fac6c5465bcd910116f95fff2849d123aceab4a6e99e564f4369d75f066b6c6fe794fb3ccf09eab94cf95ca6c73967726b6b5d43cb5c94dc3f2399ad99df525fbfa035694066e2f5e12dadb5f5ad2d49e4b8772b6aadaf9bdf92ec7024f2fb5a5a1a6ae7cf41fd1c99fdae3d380fb5d437b4b6901fc9a2757e6b7d7dcb3c7226a35fc7bf5a514b435dcb1cb80cbf387ac68cd1713939fccfa39b9a46c765655fffb862e6cc0a5b6e1e77ce7da4fca619a36db9b9e862795353b92d3bdb069f715959ec17ca01e8e3abb816cd125e255b9f96f125a33698f49285b13155b48f4b62a203388e8d354719684d384994e39eb9482df469099897a8f5d63318926edb21218181217d42fa8487050607060719c98895fb03c2ca10e7b01bc83787806c8e181311654c1c6783d0465b8c49e2388741ba5e8a0fa37afea137ea02ee4616bcdb0f8dc1da692c1a59d8b167d826ef1563bc97d515391387a1e469dcde5d05671ad0c1c5b543363aa7a0c45afc345b52b851b718b5d5fbde55782d104df1c50f8b64fe55e07dd7c5c17faff7e5c6a1e183f10753e435d3c6ef77f908989198f9f24a66a4b9c910d4ae04b7500f4415d3195723031f84b9afa11245d74bf242e5c27dbd9dacae7e1c4a28f292ac937166a3d561b6d97f72befd3862d3d8c784a8e53fcca4b42509c1ae6c319031aab122b40245b5db530072019829d9728bd5101d25488a540602b9e2a0b1ca0b8268b5762499c66dcbebdf3c60ce9a4d39c9836e7b6a6188b0a76f7060d4f49b63fd3353060da2fc70d60a6144269945d6a610d92e23c0965144cecd0f4092e277b265d82513f639f20a9f2384bdb4edbe99f2bd2de4de39f4de507aaf1f472328e8cd81ee9b89ae69b3e3390f5666b12f09175e1a3af33eb02bbe47da1a45da6a6272e8bd76595025eb6611f87d6080c9d1978aac4a6575c418f43a8d8c5020a883cc6e84b55149a1b42a7a5a50105e7cf0b194e298c4e6b2d4b11b77ad9db4b49f254bd8b3363230382125d33fb6b625352420541e13defc019756fc9cb1a0da4e3f901db24fc10f2409a228017ca8d20d3c20b7081243542951a311ab1951d4d4ea9046d4a84ea1748f5b05496cfbb3f782849521dfcbb4fdd59ba106486ef79be98dd5d41653c5f070372040883a72377dae4e83748df4390c7d4c5e5ee713b4a2b6f3093c2368e156223c488cf6771e51ad02925a188b392a3202b04803cc0a20a9123c9cd9297c41652f59cfb6132e034429d9e43a8eccf05b3f77f2addbd168b232de7187d02f3d297e3b5ad33867bdef8cbde247e76bdb6e9a38a2206952bffcf49886168456349ca3fa86cbd56116587c4ed43392f8ddf5c54ade731cd78476f2ef2049fcda75451826c78b0ac3dcf1c465fc05d42ea691bd4f91d9dce9476056a9a66586691c59b95c16ce6ca1f05c345ad02ac33d928f2863e0321f9fe6baf424a4e12f54e40d5c7ff8f0ffd7cf57bdca3d6d43bce2eb06ff9ac0817f57507128a232d2cd30892842251a877f439aa48cda661ffec2e1c3eb07e655d03822f20ef625fa0e3d33559e25d1d405807a690be4ca72e580f602a7aa698007f89a69c84a23bd46a4edadcef36718bdbf9fafd26ca9d766c75839bbbbe92867ffdc5fd5f6fba21c85b62f14daeabbd0d60b1f4445e08ca2a7c8419e9c12dcbee5ceb800ea8605da3a5926f5ca3220cf836d68c5fe79bfaabc030255fe712685c6c64e1a65b75337fe91c9cbc90c34ab0c24efafe6c1be0a2ee4ae1c0cf4f565185fbd2f2155e1a2a6572e82ebcacdc56591bfcef360227e51a53151a1b1b90b8d3df90834ca8c34ab8c14c8391e4ccd028384ae9c34d1523a94c64e6e6a7ae526cd7ae8e4e6494aa89b998450b2bd92fe7e42ba9509248bcc583ae247806802d1aa44c967752ca3e19966c800103580b8a5d5d2c5523bd50b9145addc68448cd162b480cc1d620a800ab83a8d44680a4481de9de02c7479b2aa31dee061475df889becaab298c8a8c620f70736af2ab875a72c4fd6c0b3e4a585c9b41582c6e4e4db1c7cd5f999252b360152e734fd83f43bf04f44b8c462b699a182d21bd9a218d20f48b5ab13c88d01f15d9272c34d86809b2fc05fab9ae33bd57fa1752cea7d735fb74a3dfbd167048c75fe59f91b44aec94e24797854335f7a99126084e95789183fc27089ff20c9ed2fb6b348aadccca993d23a6cc1edfb9c18f2c437e78794e55554e7655153b42f922bc8b1cce1fc66465555666658d513fe95aafd2c68aa28c9333858ce9615201e1751493f83bdcd692dd4194aaa188bb38d55be3c58992586e3103afe362cd8996c4f05063545054576efbfcee68b941abd8e9ddf84ef433326e3272c68dcb217f6819b4927c112b92935362672f494eaa9ab3146f1c9b9535d6f38ffad12fa12ad1ea61dbec16baaff7673dd95c757219f225f738c89e7896bfc4f2a2951575d7e81ef90051b427917d5314bfa3e6141dff1b77450ca379eacaaec2d1182588c341cc54403d0453ba8f370865de261f9324304403f4881aeab5f5681f6d67551569a7dc60feb7b1722f8e553f69fd58fe0774468c867a76b27fbe97846cf98d5c2f6f44b143a64c193264ea54fe87f17979e3e18fdc52c0ffcccd20fcd23066facc1e3806e6804e638c3903d991d16c43c3f17564fe1299f1b5cdfccf128ac3e72465dfed7cde9fcd43426efce7e16e8067d1da89e28c9889fc579c9f18496696622354eb93a961514ab41662bc29e03664d9089e593676d9a1638744c7c76b774f3836b568f8d4e31376f35f8dde54955b59995bb5693479401d7f985d2f1efd7f99d733bf645971f1b29211f0ff1169858569e48f3f5cd8327c58ebd0a1adc386b714de428e0d1d4a8ecbfcac2763f343c24f2fa650de7d00c33188aa9b7368865e15e38e6708a3967c666df7e3d58f992d1e163547a68ca02a4aa8f5e4482fd3be7db3eb58326fd607ed1a71733a79f2ab681d17c89d63744c04e5824114588602e642e7e9181dab3615da47134933b8c0b431e9b7c72671e74e0fbd7d4d7259fece29af31ffdd67e158ee6b578bf013d1d4956709bcc7b3b48c567d16471f95c3666c8c282bb9a34fb45ef869fcb30f1796e5cfba633e61d0253c896d242b9f41958c2099230a3a9ae1e676caa13c4f650fbe1682a0f80ad8d5d528d01b5d539de743a3710202f4d166352ccaa01aa5ac0ebb51a26895d64b2b52e2e2526a62e609931ae72ec39316f4319bc3fe99384ea828ab81e2294c3e2e67c3992026405d69fce9bc04988f5e81187cbc980014d075de3b28baa21ae750d47a7b491eea533aa6c868d3e7c5ccc6e5b31a0a97270545576614fbe8761b23e89a5780b3b919ae999ca4bb9d61ae16c97ac1d522552fb8fe866bae2b9c7f81acaf9194ae40eaa58004f0f91ee51469279039fd8573cc01f641fe856b278452f9fe2ad78baea744ff3f79ffb08ec4cddc59d1ffea497194ac977af127f017e2e05ef28ec8709fd3995d04f550d95225ef487523789ce92dfb05d1dac6666387177bfe397c883f81b6e159172f521d6a9c7334fec6d58fec8855d79fbb3a04f8c23e7975889a5fd77117e6f113ae538ccd6b6047d2d52d48f21ae8bcf5eaed727ee7d52d4a7ee7d5dbe51b50c7fb58c2cb5cbbfe5fe5a1399ff9377a104b9f9ec437cb7cff88df8c3f1707317d9827e4753ec840d6355ab6942d3106b25c319d4cb29e1fca0ad41305494d60970553b96298255a751fc838a257306b7bbd20e20f1ef13b7783a6ac474c6888de0fd672f03f7bc6dc828f9ee61952a424f0e393f50212109d57fba404662eca888c8c493d8eb29b0b924aa233e7c745a51ccd9ac15ff6d2cccd9ee5654fd60e5f322232604e4e159792e03d7c5131c35dbfc8b7e3afa5df14e49902ca9bfe6483d21241b3c923fb91102a420e02e0ad82e00cb11ba2549e9c181d1d2d2744ead4c80d8f8448492694d639f5409bd17b7cc7831ece6e1e9a376654a6c58e8ea2eca6c18eea2a7bb41daf1b5f3262d2c4921113268c289938b1a4b8467ccbab68715142426ab2d7f025c57dfba6e05903479767659597b33b0696970dca2e2b93e3617ee33f7621f165b27a24a9b1df3d5ad2cc786924af6a1d12190d5109a03299544b243d2fa922b16f1ca1dd6209807659fcbd3ddad54b9ea7b1f7c3b8e2d8ba69f96346665ad28f66371538c655a547db954356bb7ac89a2ebeacad591d1d1d67d3644dcb898e8e3f2bff8cd50c9c9663b5c6d3b1bbc779ce35d4b598e86054cb7e1cf275a80317801b23401860d16cd24241803d5110e8de274c61045680243c595a80f3b035763d5d9d076e1f7d803b9d15596d0ebb64b6d94d92d561761af67cf8e19e3bd1bfefbce7dcb97bb6e320e7b9f7dedabaf5adf76e8339bcd7791ed7b94e90d1d28772394023d7449520618a99ef8fd41875ab5eca70988c36e72bebf67e7e718ff33cf2deb8edf4e96db7ca6bc700fe33d770e95d24e912afdfc2ee52f09476a96bae33989fe3bc22fc42dadf97be27f246712e81fa407f779c8b48453fb99ab6dd79a566d9b29aa48c8c247e2e9a59317aded4018971fd19b62390bf155f20f2ad0f13c24c91572203ec86b0af1096cd65dc5a41578025b21b2a97f06d37ba064a97468333a293b9b220247b13506c67d83ebef0c1e0512387bc8b5edc7fff0bce5f504df1881a84c68f2cae115ec818559ade7ee8107e073093065694d3f5f390f30a5ee53add99eb863c72dd9cfaa6952b67ac5addbc6655f36ae74fcdcb57ce58ddd6d4b66afa2acaef5da4df4eb95e60245dff8e08d91ed6b1991c3b498f0de830c8c7aebfe53ccf44926336dd80eb9514d5cfe16c6764b92c933f8c8aa8acf827ec5750da27d0031221ad4b45f34c9003a95cc81fa6d2df2db22448f7e355fc8744e627aa976e1bf36f7964b8fe2de30575ec707e8aa7b91e637c190ba5c1e409cee22ddb9c8dee4108ecb1d925994352c799390722eff799eeb527e2e0ccf22993719fdb926b073f792abf3679f3a0bbeea0318abfe01057a8eb98b2362a3a2de0220480af19e282a14030233489886759be1a8a07d112b03cab02707566bec47606691b033b8b8bc60476a2720b1edfafff8a56d7665447455467d4ad5e539b312e32727c46dd2af44e565a5a4e4e5a5a163e38303d2d2b0bbe5d1cb328362a2a767165c5fc18b201ccaf88cfcbed9b989f9f189f979390949707bcdac7efc133c4e564c777cf218ea5f58169557025dd10b1a5d42fa1ce21bb64e7ac0eabd37077d6d50577e75d15971fc0afdc07e3e5599cc2dee3da49e6ece3ae0fae1e51e4a423ea9cedf8926f674f0b9789fcf6473a8b9faf9756049e06a83a0b67898e8db5d9298a134d63e0e34eb898e3b3cdefc7b4bd7fe0c0072b2cef251dc3eff3ed79cd2b722d130a864c30571d90fd0fd7c7087d894000395c6e8c90ee7838dde42cbdd19c416e7bf7d02118f363f04232eea288fcf70491ff4629ed1ae596ff9ee4cf701f0ad7c96aa1c429415409a2f1fa3e88ac7bc0d56a462d13ee76e9a765a4d9dd5ca5611bde9c22985a2d891ce9f08eb17bc28e6caa43a1280f6521ef71e5b3fcf7fa3eb17609fe08bf8e3fc07862f13cfe4cf2ec45fec1c1fea9fd53e7cd832f290aafa7115e03ee6f1ca5e946788b066b67cf52cc45919a2728fa1d7bfa3dcbf20f0f1c3abb2cfafda41328f1ab2f51e2717e9a79fc9021e3cde30ecc987140eed7279d1f72ebc85ea461aa692c91468925d27bb8ccba2967534009ebf48775d5d0e4938a3bcc4d1c6006d9ec025bf9f947d76e126e3bff39b23b3fbc63f9b677642c11fe824e1233198a25c25f814ff621f95318c75f016c110d4f7e4743dff157546c912b4a5d72f90ba77c2183709fa0673f97ea3d713ea86393f4ea5fc3f9003b25fbb9f3d46b4baf3c21bcf5b7bf6d40def86746a5599ad09366a0156866c27e87567a3f7648135c5be4fb71b17c3f2e96ef27bfe9fdb858b95ffec22a5f602d4be357b966898c629fabebdce9c2288079352fb288e6f6336aa90a56b6d643fe633503e65b7a8d8cf8d579092d261c1a1c18e0ce4c93548618ac48f2841b8cedfcee6c7ee33ff88b2b134a4a26d48c2899c05e211b5ec9840920e431f80ccaf829bb6274d6a0b2b23d3965e5d9834a4be598f10ad2862d376803823610118790c8011e626f6d20a7e11a483e60d09f6c8319393cb6694fc8c48edb5e4785f8b367d1c45123c693bd7ac4a889cec00964c7ae291e3981278dc06706678d1e9d35b0bcfc9eecf2b29c41a56564febcee7c1f0f743dcea4a9eb535a30d17a8aba2798a7245b588506418e5d09f4658d8111e40f3e211cc841145c5a2d809a5b1c6af497d4f17ad2dcb42115a86fffbe498392c87fb38d736e4545e6b8d000f3d011d1c60893977570c4f290b04149e151fede1aadc627343428c85bab09f09eaa1b9c14152c6a4441e244534470844ed2093e52901f9dfb8bf8bdae42310b723f1f6129b68c49887198f09753703efeb1f6a898756fc7ce7d53e93af9227f06ffec8933a2ff2fe17e2064361115f56dfc23ea3f061d00466f3928af4dc3f833aed13ddfd95d33a6aa6429c5ffe8aa18cb277ad529cd06abad63183bf8ef3fad11c61dc26736c1fb24f23ea9c7fbfe0bb82d08e099a40ee975d68117ac82261eda4478fa30795f8308961e25174b43cd8a344189b401562a16b0a8a0153d43ba38b3c901cd903a96be897493a6a0ba8defce6f8187df730f3eb37bb7aa279f716dfd5fbfc300efe0cc36e9fa471b51edc45aa47d13bfbf74519797a06b57f8b7186fe11a99c56a4c0344f8822f8ba628819b08d5c29655414379d448538359f44802ca307b3b1725eeadbfefc577514169692e172754e4151c6c4f2f2b4b27ef78937fd3f51579872f9349df91208348aaae35ea8aaa85058fa950cda61c24fdf9bad56dd1463621b7e114af7a678a7319671d32b234efc317f9b7d09a43f0a6f683641cdccaefe4a284efc89e68a5ef0a96d52024751ae7348c4635ce1904a31423d8326212d85f9e73ce73ce7b96bd227cf763d0a80f3f1c15f23d8cab29bc800709af13d9299d3e2fde9fda90a9edab5750ca6ec62f39422c0656040512d36907e317febc74ccf020307ecd115ebf59357e15f9e8ee31f681f7de46d6a6d9aecd641754657a1a74c1ab98579d63b627648d642682a2d9e0dc6c47c6ea83e9f8f2d8b9fbf157f7a320c8abc31ad77ad74b448e56ec0bdea4053e2c9996a620a8b346f3fe19a809036593a83d915633772fd096188bd53d0c04bbe4d6b255d80dab85283dbe0f4d4ecc0fb1e5679bc333bcd76827d5f6afab49299d383ffb72a85f94d91c1f3f6e456cec00bbbc5694f1adf810d129a3993d9df11d911291dd115563040d4b1519f8743b56957a26d1141b03ca104002397f836b659588826848e43ae906d741f502c444458486049b600782b1c344a36877f8629a83acf1a02bc96da5512d109f6a547d1ba6a020e7b5fe283a2179fc20846a4b4b469b7cac81036d91e58dd38b8a2a03fdacfcf7f9e644ae35b12a6fccf4d2b1e91103cc116859e3d8d153cb8bfbc7c8fc18c92fc78f498b190b3398f6912392f478148d1bf5f763892e75e3f08188f0e020b26f5a9045e8ea02a05ba52f4b2dd1e9eec412e833e7e88285230e2dddf4c488c55b86f61fbc69eab8dcacb1c56959b6d0e0a1c26dc9d346cfdd7270fbdcddf559018b8c43db664d9b38247778866192de48696de74ed11ced38e629a0f5091f6fb256082a1e42a21bb003721b96936d1f09b3ddd0186ecb712dec381024132e632874bb8717005ffe063779406efca91b481feb02622c017df541eee446a508a82d2823dde688fd9d14ee57f83ef62993f80145fa690d3d72b91bf9074285e8a4fe83ab515c9438d4b0abb16b62f7c819341efe005eade475eff4c8eb06a68585b2bce007658020afdbe34897bc6e58963df3ba41db95a8b62b92ad80a8bbddf2bac96986c85954b594af63e0aaeabcc0003dc3849820af9b90e31f0319bbaaf1d9ae57d3e82430753a82945c3ac918d4b1e8def4d137b5b6cc4c2d0ef55edc3f39a5ff90f03efc49ce882ff6bf7bb96ee15e64b364b5a07179ba82f1d9af6493362fe1f7e3355df11fbc883caf430aca8d0a1a4dba8d6f24bb2f4383c4697482a0e23f28b508bbe33f98e5f5a613fec02a274c39172c5a8d1a34431c556925e1b32ad7eed8623a9d9a96dc8fdfbf7dd1e0d4ecacaad89c3db30c8befffda2bc13e08c6f17b905b2d9d23ebe26239b7c70f09bc3fe20435692f8690c7f1b3198113e4384249a421d055f0c93153685c6d19044af302dffe079755e7f9c94842315010ba4ba6b4956648677a069a1b71ecd8fbababd1824941717a5617e4139b0839d3c3d193f3ed531a949073652d7d94b46304195f09cc24da8ed164d913e2cd7dc02514a523a4980c5e12d94520694d2881c033c25528684e34a8e5645f1638327510642a2fa75919558c1b69d21062328418dcf6336a6bb51965a337f9462897cdaef6345346e7373292329d1da5d9fd24d13f947eec338454e4a4891ae5639f3e44fc6748f230341c45194dc9c3918b41893181c67e45a8c812149c548cfe832f20331947c9dc57f816328ef44c2493455b07d5c488caab4720b5cb7a3e4f453e102e68a14216951b02428303220d9131b1822ad339dc739cea0f36c94053c6d4e8f38ee4b6c19bdb566ddeb2323e66f91b397684d272b388669efcf7110bbc17efbb7791f7e23dba97d1c0b183bd736b681228c53939cc3d871f132fd2b9bd439edb10f5e7e74b981f6860055e0bf5ba606e93239cc7916af9c248006690d4aa73b4179ae050a707c9426b015689a8fb658c1beef98ff01a82d436cb480099a65832a7ed72aeacf3ac82d7b051d789d7205e54f01af045ced803afe108f7149d376e2fb586acb4415ab23f19c91427e2042d2d0804b22cddab14c4dde8e8d8c04ed3968ce3228f77a3526cde21273e2623b4608a21d6807441be15ad938df106ce181a9328fe2b5d19fa85ce9953a649fc2231c60a395c648ccc133f628ccc404a4f3f2f428f3fad755a62445c918ce95de511d94e53decbd3f4064ba03b8fcaa1c294643a64580b18231d912ba3f6a1d131c9defb37780d6c0cd0afe093cf38aa296449781060966415b22f12b9fd1a9983bf121abcd5da535a0aaa864a68ec2e88eef48b5bcb91b3e702f401016ef40a001785ac5b8efcd771e790ba05b543eed9dc3ea3b97d8bf8117e0855e243689cf31c9a800fd0c04a9ee212ad911e27232f8e496772d1c0ce3c105d2ef2d291b5c88b25434ff921901fd5f2c2e6004fb244f65b725ce745e18774cc2c0d12b548e245a9a9135348a7a32cd34d657448070218f809337bdeceacf9537727a92fa76eecbf787b5eb6c79d82ce8bc220e91418a43fbe1f7c7b01d9831c19f6d4e8e8681918c9ed5cea2d555f0546f22cc8d0a568834716f4595389a37cdaea5585a34af6b4cfa85f8b34de7b754928353e3e2d2d3e3e157f9b16db3735b5af2d156514a6a7d922a2fb7bf15f85daba8028d9064799d87b2cc949d6e8a4a468053408d7a7470447460590fe9e45f6d44da4bf7d68a5533b33828eb43c11aa9f8000d4a4468b68e568112d8d16d1b89184a08225a4b578220ae97aa2d8f4c8a337dcc88ad4b672ebd6956d9b36b565a7a565e7dad367dae36ce9f6b8383bbe8c52e3faa6a4f48d4fe9823d5495af620fb143ac495ddac9701dedfc21bc88b4cf9f8ee89b7be0115924001410912036dd1899c8da79d18d318a20e13dda4af328dd09ef2a5051900254e4599223460677a14818ceff19d838b6692f2a1b16b67f037e10a5d9e2d348c7a691c52fc59600c04f09b614febb4205d8c88eda9ce7d8473d7b957c529fcf3b442e3c250e4392aeb0a33fef25dbba792fb70dff5fb8807dde75e4ffceaefcfc5973db07f71f7c7f790cb52bfffb7f50c2495c60193fb860bc79dcc1e6e603325e97c6f9a34bef7a1ef21c54790d18077647e023d97c5808dff41235108fc77889925713a3d188b53a246ac48a84785b8cd5421db65d7cb6f23ca2abba5b5514f51e7e5a8fc31d8f1d5dd390590d5ed963685d83e2a9cd6a1aa21e5bdb904fe17cf13fb5a3db2ca457bcc62eb1586cf88a2673ca208b25ceaaab5c6ab1c651de4ee4ef71cd943611de265c7f98ad547c9a956a6d8feb7ece0f992dae671911aad7c85abe972890d923b272f66f31d9648b3ca0672449f293fc02833b6d5231904a635251daaffba1bbf034f6fe5ff017afde131e76ff2bf833e7873b6a6ab63fb6f8107a0dff9a9b8b74b83fedd778feacabbff401e9d7be79367f3fea35534c16be6e006a7098cc97318e8239d19480a0ec84a70bcde42cf7797fcaa717a7bee7fdbccfbb53fff5e9d4f77cf8b33fafdd3f7bd67d6b7ff969ed819b6fba7fcdcfb4ce89d8ce7eae39c749ba53e4d12d72ec086a716333bbcf7b4deafdbc90c07e2e7ccd88e265fafb147f899d44b19cbf09a4d8cfe4773dfdfd2d85665d4cc4b2146ee35fced106fc43b39e4b7116a384efbfe7363aeb645fe76af2bc786ea3875d04b6766a17918b757822c0760ba9a18f240f8dc76ba17e319bf33d3ec16dc427e598d90bdc15a99ec65386316d32706430c36be86ada28b122bc602a04574e62d462aabd9faf0120c808f7a92e6199f43a44b163c28283213833382c382c34c4334413ac0d370ccf84e8eb1e219a78cdd22b4ff217ba87a0a2c59d3e0f25960af51e4b457465fe0376981441edf9a572eb8d1e4545948ad99358a868e33eee21d409e07603eb3de0307a2030824b8666b07629f7e33c852c4a04a814b177aff349771468675f4428be85154a5f88ea5b35bc04ef9d0a21cc4090d217bd9eaf018223c4aed551aae5e0677a1d105d9d17fa3bf89140bde14611d0f7384f1576ef0ddaa2e77bc403ffff678c7176432f636ce5135796fece1803b556d0730e698ad26f1934e69c3299eaf760b00490a9b1cca83fe076cc8d22b33f779e62914a8fa45008cebd9b7b86289331fd00ff353789f03b9009661a646e4730201972a2d4c8f0ac066c86d3a81240c712a23cbdf10535681461294d4f0836069b82ba069beb6496f612680e9ec8cdb910546e66efe7664fcc1b4f83cab916fcd8d22b4ff05fdbd3331396df62b74f5d710b9a45d9d939563434327eeb6372e8b2dc8830498d60e651bb56d0701cc74f8580072838a5e4d6dce8921aa84965f63c4b8e9293346082aba597f2909a9f171664d46919468eabf7f7d506ea02e560691d54f082820d4437b9e1cc40d7da967fe63ced5cd76376d4efdc29e1eb48909c8bbb0f26c80f102bb82b747ffa51dd7f388ffd47397f1b39ffddef9c87fbbfededbcbaceb1a2ee72b7ebbfeff57a650c91ebafd03155276ad9f5d28f740ea7fe6e4c766f91f79e53ae6b2cf6e25dbb162fdab56b91bd60707a46fe6051bb697ae3a64d8dd337adc94d4bcdcb4b4dcb95f73f252f80cc9788bcb0de7058d4da420683993b6b46becb20a100bf0eb41fe62f716fd07b252686ee9ea1f2c25145178ec954a4ec1a74623598e18ffdf8c30751a4f3f8bb3390b7fc3ce4507de997d86279ffa7b2d6717c372e77bd8b24f19b0ee9ea31659f39e68ed9b880b7bb025d5b9950a82b6624ab1711b0e4c108051d04790d13c8501590501e2de78f4b629f04418d9b0f52bd40eeb09deb176617a4f71f3c17650f481fd2b2bebefff8c8c81a47fdead969d9a08b64a7356f4d8c894dd84af9379fff99cb14ed64859aaed496a1c1306b79ea53936b4cc8e01e6172ee71807c5e0d9361e81678c39bc8bcf1eb1efa8f20b64a8d3623d22efaa07e5fcd89c6e145d38fd5ec15ed63b655e75755e5576f1b03fc9c8f755ca6ab888c4717d9a78314fe05b9637b13710abee06a24fbf81dd7dfba3a5c393fdc7d7e208e21fcdd4bce175c7fdaf58512a5f5855b8f30e3587cddb55fc6eff6f92fc42b8b2109ee586533fbd1f3f8208e454bf19a77dea1ba84913f83ff295ea5317dcd238e0782ea063d4d814404305f03e242a7ea26aaaa1bbd480010911b5e559d670255d668f00df10b0143172fe7ad89f24453478c28bae19fc1ddb160fff3efe6978e2a388b5eb8774c45cd8891e310aae2cf1c5a632f2db5af3c8282c764668f2a1b94554ae3ee7ec5d9ae082a37dd76fd91ee7213e1f7c7dca738550c6624af8c8e71723c9e53e0bec6a3c5018c8e0992730c8a3d730c803ac8c900df8bd1e81494fc82af5f55f30b4ef7c89382df783077c5d540e820e3f86ab112f35dec5ea7ee25f370b02c7753bade25f3701e9d87df76a4f69c874c3dff333a47733972461c0ff8dfe67140e77be6702c3a59447338ead978fee7362587c37900d7b8163097c89c8bcb8b017b8446b6fc833e459f0b9daa186bd3adf4a93176c50a9821cf77bcebc2b1bd51832dc6d8c0dc6997f0fb0f3d29e8cef06cf668c8c57802d7301be8f353f292c048e023e3b9740b72e394203777a177d2130659cf77177917f71ebfd0901f1863b40cc6354f1d4189f8fdb23c963fa323caafd3e2fc1167b99e667ca11d1e98a8ee70090f20d468b91d82fc6c783498149c96c782a388e0901439eae642fc4b9f486e3e51a2eb5d2ee708be15ebc4be641c0decb8a0c4811e25c7ee27c7208e3f0f669cd740e742f99cb308f358e37a0a62fb3b3eb9ba45e9df2d9d7a1a6e653f77d949ff5f56c70bf2182fd7f78a09ae9ba500a8837a7daf14209f9702dc3af11ee15fae426927dd2b52fe52ad25a29f724a6dc1a73bc671873ac6890b77ed42513b7702dd061ceefcdc7584d09dd5f1cad5d30a5da7dd74673a8fa322d723726da9aba2725e74cfb7f9cef7f0ddae0fc8f93b3b0c57e3957910efde5f7ec03b5c6b5cdb88c437202fd31b41794e8195b81e11fe107804eefaa0408a2da995441e30a64c74f1b0aa6bb50a2749576f63a0d3b916adc82e58777bcbe2a2a2c5f3ee583724ab0def589a9333777d71f1fab939398b11d098800ee1cfd82710e4b8afe938a8d43f3ae8b18697e0cf5d13e8f9f65efa66375eed9ae16aa67db3dbd5acace1cdeebed94d3858e83afa7fdb3763b9c31d63f19e679e417e4f3f0d7bc383fc377883f8f20de2988d33d7ac99b57a4df3ead533dbf94bcd6dab67ac5e35b36dd58c55542e8ae3cfb005520b95fdc9ce62a205516538e9269520662ca2756295c33d704aaaf37cbba1aa132106711e1647fbdf5121fec235b6a0b062f4d02163e4c82e36326b54e9a0ac9123818e7afe4bee56a982cacd83f2facb623320dd72e0866823af5cc35079974882d4edcf73e520e67a0ab8922ce0ca99809eca086adab219099015f829ba0de4d9ec71e344e9befb24fc250a95868ecccc1c097f308eebc5f1dcad9a5739c92baaa71d85b40ff2fb0e4acf116e4195cdc1000d21c9518eaaef562343766b3cb0b88d81fefee00e0d8c3446fa1bfc0d017a39dd4fd1e6baa4fa710ebbc4dd28ddef81dbaebd51df6bca1f5bf8d65b788867de1fa155f88dddaf3947c605e8757f9256bdbfb7b79a94e8ede7ede7eba3689e625731b8279d8a287cfeb66bff98ac88c3c26fb734346cd8d0d0700bab27f4cdce4949c9813f99be2d44466f95262b39c4f36425c94cd4389a27cc49a29247fc7fc87b0ff02aaa77ed7bb5999d103a84048114083d0442e835107aefbdd7d07bafd2a508222008d2115150ba8022dd82284a519a82a080821d502024ef6f66ef8480a89cfff9ce7baeeb7be1ba3365adf53cf753d69a5933b367fe32d9fb973aee7c2fcfbffec8f8efe67dfaefa6b14f9c0b264f6753e6b58fce0b7b342a53a6516a38df85f5daadec808854f3dd9047e6bbce055ac7bcbf9deffe4385ff70be9b85d1e5c9365678b0f711ab54c9152b9cb1c3eea1967abe74f3ab8073458fc1ac65ca8d43a57447e7fe996e9836ad93485922723b57f452df88703eec5aa07ea5ca75eb56ae5c4fca172f7eece9125dad7a3192f82823b2e39bf6e6139d81f9b4d3df667bef5cb9a798ce9dee89c277d3a467aab305f714337912109caa865bd0dd99a6b8c3d9d348719e2b727aaeb7cf3e9c1df825f7db543f0ad6ce15bed43f0c7ecfb946f04993392d2b376d5ab9e5eca67296f78a8b12adb029c067d354af4dceb9b551c6616309e72b297f6b52d0c30a8f59f41432bcdf40c0968c0f8df13cc918e7d51b5bbbbcd2764b27d79857ac9d6fff6a3e693adb6bcc9c268e31c21b9f13fa194f636c89100d63eba55070d2d3321eab97f0b303d8e3677aa7629326e5d7cfb9c3c342723e131c1498256344a68887acd23e815596275ea5d9de79599b4df8bcd35b6d97968c6d5b3334cc7d0540fb58f7d50b6bf45073a2c96cef2fb467379173a3a2a2f30d1c5324aae5a0310eff3873565f70afd7a4152562a3937fb96e70a070deb926a608cd11a7a5fb155fb2449b86fefefe69fdd36609777ef0f54ce1941fb4bb2fd848f5a3f6c5ceb5ddb3be1fb69f4e8ebda36fdcff37fa9ccb7da9f4fde25ce77ba2be3ebeeb51dd7778d5791ff8cee37cf7ddb82fbd45f778af6ee76b1bce433ca6b3f3388cfbfe40b7967304fefb6aad63fdc373670ef7fe022e8560ded4338c544465f1a5b10141b367776925231e121e1c38b56aa7a2e22167e75c2097a8195b2dd947dab914ecf391c7680f872ddb793731334c8f4777b1fc95f6e82669fc733ce3bc7adc19f3fc73a5c905ab340c3b0fddf6c4244a456f56e57635431901dd1c724640378792797eede6cfd8a8a89603c73aa76a2bcc7239d5cef52fd7759c53a24c317ac5d592549f90f8acf79cb9913d5597f63ba53d697ef9876b58211c27f279efd9246e541d92ae38d76844d6bbfb7de79ffb53e686e37594fcca947bba6fd7ea3ce365c7b5c1a69c374fc653c9dbd693fcd472f25745fe72be2784fb8065ea4fe8c46421191d996b82d726ae7204cb7489bfbbc2a598ac2fc9b3ccb503443e57f213fd14200202937f4e24a354fefc3141212a4866cd5cb6441abf046dc2f3a5d5978a2cdbd7b17193ae7b9714f17e3ef0863cedced753bd17a0ce13de0b90e5e1bc7d5a89e6c5174444eb1b876bbe3829aa51e5053d8e78bf89a8e6e89a9e8c1c81fbb8f7acd3f87e93e3bca22ecce987cefbf39d701ae737492993dfe4c976b8af0a63efdfd4f1feac3f5804e70d0f4af9da4996e447146cf7b311290f3379966c9bbf6da71c3eec4abd5635a48c6a121b63acdfa72e3eb17dd79cf7c2cfca717d9bedee34b272416fdc17fbb867f77d5f3283f3032a1ff750e7b943e73798de6fe3f5723f37d9da3d383b8f0537747edae1d6708e834faed2faed0299f23e7c845ce64979de2af9f379be8f9de99a5f9812959a46d56a55efbba14365ede5135fd861fd5eb8e2a88ebb9bf54d9c7c36fcbd39bb066ceeb9c4bddf482e777373f986c8fd845cee6786c948e6d04fff1b34e72b4e32729f5d28b1aedcf1ef736924f8be8ffcdff94dac0c693e664cf388a245234c0bd9af65ebc1238b46e48e74e6c3bedf76dace7cd8b1e7c17519c9fcf6e9edb1bcf60c486c293778e78fce7baeafdae79877a43c616c4bba643d674ce4909a86f37a3ff71b2fa697fb2ba38e1c4d9d375e35cc1d1e1ac29c2c7396c04c99320624bf312e86e130dc7d15b3fb7a43f7d3d3be97fd95664396ce733f7485acb948c52d6adf6f795449cf0a5db4c4f2cc7357a821e547d8e77efef957ffeefddab52b5bf4f0e18295dbb5ab107958561cc5a8515437d379ad138c24e99dafb9a775beff538f7986986af92e4c3a0fbfb674bec5d7c979a6b59110fe7ebeeb92b6f35dc12c31324ffe3c9ed231f99c4bc545ef24497926fafba8b6b38222d2a70bd5cdd4f80793468cf8b9c2c4aa559ec573c14907cc69f77d10bedfd404e597411b1798820b2a77b77ef07e5fbe80daa8fed0f9fe659c669eed7c6cbc803aae368e1eed8e316ab16eaefd9faedd34da2d1ee4fc6c454c91936479d398e220e74b81a91e064869902926d394b7e52475fc41b4ef1ba489fb5511f113676fa1ce2fcebd2f6bf0cec0c34583943bed9e603c94a764b88eefd6446e7b2b71bf8cfde9c109da176775f7d3b577aefbea192de4f474c9cdddeff1ee975b44ecbfd8ea81ba0ed7538c8cb668303171a270753752b5c429ce038bc716f5fe9cde792b84eff946155edf7dd38873c5bda068e05c694f436eba57da3dced53cef57014a3aef9df0d8f69106d533642b1f34b9178756fb6062a3f45f196b519953bfbd7f4c88143b3738efd6742e7fba6f7ff67ee9335c3520c1b5c739de3b2f04955d132fa493d35bd0e0fb0d6edbdfe42bfa77b59fb321f79a63f2ef4e03fee177a7ce2f279cb78cfa5e15fee86f2664bd3635c7552bd5a64eaec846916de2c6d62bddb2664853f94af576ed23f214aa5ab16bdb8808f7f9f5a413669199fd688ebed34b9fef15d5ce7468e772c39126de74a02784c786381d3877fde4af6fe2f0060fafdd635f4c26ef43111365a49c27234d8784797ae0fdd5ceb897b4099f8c351d543eb515b19e803e49f9930633fa49b92b69b0f777df62a32a2ea7730ea79d5cf9c7b1c81d57a79fb75a279cd5f95d9ef5653379d67adb7b3dd5cff9d4cedf5f17f65d4fcd1293c97d5f74f265e1f3f2a569e5633284678eae64bd9df0d94bcb02b62953c1f71df2c6493fdaaf99be229fcae3f04f53df94497a1dfe0afeaffbf8c7263d6fc2f462dfdd3c37d984fb1201a553bf53a7b3fb4e9dc6ee43dbd972678e08b709a495e9e11b9ef394c8ecbbf262f2c8a17d46ce9d3b72f4f32f7df7f54b77e6bd98787fc3609961f2c001539f1b7e47e69afac39225d79c6fb793492aadf5937bcd2c32b660ca5316edea279f24399fb67cc203153159c2b3a4bebab03b9b0ccab6ba41d7ae0d1a74eb66f4fd07665907f7451d759d8778c4747a6c5d771cf5deb99261f57dafbf75fa73f2cb6fc3bd89106ed5bd5f4146abceb2b875e27e61735a8847e7cf39c421ef5cb380f3c0be65063bbdd47d5edcfb058b54f7699c2f5878679c59dc7befdefa0feb791e99787ae7a5a1de5a72e2df558b2d985ce35f153b4f790632ae67734ee3ff65da9d7a92917afa1d986a92f1c82c3c79a2a1c57973512ff374f13dd7d1d1fb64eb939fdb28f534cf6dfcc3631b7e7fffd886f3bcb0f6546cd9b2a27315a990b3022ae5faa19fb9d8dcfb58440ae4009935f1a63b77f0be9b54d969260bdfb6f31e51b6a7a46c7feb6e4f4dde76de93c9f6b494ed48777bbabbed7b7722db331edb7ecedd2e662ecb8e767669a799e377c77765fb8edb171ffded772167dee0fbdd774a6f68c1a9d65f7ff1edfeda9b49acf378c8c9b77f1d97ead7de52ac33b754cd7fbd5fee3c53a7c3b3c8a1c765d02c734b164dfcfcbfd2d6b9d7be6e960c3aee6b4adbc8c4c62a97c828328b3ace6f499c2feb3af7a4bcf79c337bbf11efdeca642ecad9215991c977bfeae13e4ef59ddf137a6ce7178526e5f181475fa55565d8caba1564e9464d6b65cb9fb14aded1898d87748f1b1999316fb312c9afd272bea97d25b1b1eea5ae939f85630b04a3297bea7b64debb638e4ee78e48da00e79b968e42f7e98e4a163d44a5d7293a7f1836bfd5fc37df9cdfba79bb17d7ce6f5f3b305f66df3bbceaf56adaa4e7822f16bf9798f86aaf3ab5521830cebafa03c4338efe20b406ff9dfec02c01699c6f06a4185cc9a03fbd796872ad612fc6afdbbd2ebe45c371b3c735ac952d5fa62a790739ea9b0d6ad6b4f7d261cf6e1dd92cae46319f72e7fd652d54ceff1bb1a83decc5ba5564ae46cd6a130bc7252d0674ab31242a63de86256ba7f74f8e8588263732ca5cf0c91b9b3bf95d6aca79959af7256a5e3fa44f9bfc43529faabcceafcdbdbfd9936586cdaf5956760c8d6f5a2b5f7e9ff53546c7ddeefdda94127582bc3e4f2a889e2055e8bfe8f32c4ff279b161f35bce7c7966cbf935078c1b58a39613f1085769c37ecd5b0d7d7dfc9cfde39b55a9119d3ade2d9433514d2ff2c5e649ebda18e07c19eb3123fd3dceef7c75f2809cd76327fbb252f7fe8565812205e29f717e24db2fb145fdd1712b270df4c5d46b1b676fff93b635ee55b7669be93d87bfd22dae74d59814db129eb55452057b34e78d35bccf50fcb77ed76e071796259d0728129e55efecb73e7e2b71c6476e9edc3b27f724dd5643feeddcca77532fe0de776ac8eeddee5c632e738db8a79f6bccddbedd795663d583fb899d92de74c7dfa2b191c2f7c5d39ea9eefd3bdffe924fbaade83c032203634a26ac92fb124f2f7a705f6e4bac2f73cf9b979484dc84c439496b38038b4af07bd0c53bea3fe892f24ccaf8078989c393de43ebc3abffa95e6ee1bbfaffe8232725c34b3a9f8c7fb0c37914e9c083c4195ba725c63af73091b52a4596efb73eee6cdc7d2b7347f73d488fc9723e3fcfff840d079c279b1e24cafdd3b6ce709ec94fcc93b837e988f799fc07cff9783f97f22e2c63da275af62a11e8eaf2fe6efa89ef5c0a148199827dbcdd33c654537fe7d0fdc014cf9137625eaf3c617922669bf6f3f264ce51bf4d54938af342b3e4aed7a258bdaade71a3b89aac9740fedfaf1112d7e2baa79a7cec98705ff81ba51a98f88773864c2565a06aa0a2be93cdbf737f1f7b483732db539567929974237948fac9ef13efbabac3c9a938bd1c539cf364e7555bad53bda5d7882ecafda87013e7ae40ca5da24019e879d25d22f7c7b4aa499df8867923f2a97d7a4a9f3a3d1ae4cf1fa1f7eae96a6e8998528527cc2c11131d3d6196ab7b8d392e8fd82f097fe7791ae7d580751e7bcfa6735dce7b596e4de30a0b73c598e33307ad8aac1139b5e9f864bf757a7abf45b97e7be4dc6892cbc3b9f450b56a4085071d3354b82d3c7eeee33e57da2f28ee5b8ebebbed41d3acaffb5d73dce2be83cb1b37e1d99f98992c187a77dbedbb948b47ff058cb262652db399fe765744ff2fa320e73b8ded92a28167a5a8eb39025e071f8abaf6772041d47d5837698bb3b463c580d4329eb6bd5fd4a3b0ea8ae98f60b8c8601f17c553b66f880e4f8196eef20331dd5397b62c9f043babc89aa69d98eec05c786a0cfe2fd4fd3bf47796763b51cf6e8f3f06e39b4ba2ae9fc5f207967eeccb9df4b253fe97b65b1d246df32e85f31bd00e4f85ac4f07eb1ebef907d8c3889db38cf16efbf98344efba67b4a8e719830df3b02151d4f5cf03b0c53f1fdb55411bca2a27bdecd473ebff4b5da78eaa8c9de39d65d226f096ba21d2b13c026e38652c67fbb693c007eccb00c6f9f60781036c770263d52831d169a3f7897a8e3cbd5fd4d5a7d11307e2417dd047d435d3c10a51d72b2f29494f4d7ad9dbc6cb437f26eafc6748ba987adb428fb50c1fa401454156509cd837003de0965c2f5b52376b9aa897bc6d36896a0e185aaba5ac1f20064f8027085941ac1ff76e9b694f425242cafa1911644e8aacf616da0efd67d8d99f1649db9ea69e5f359685c8c3d4a8f8d8f6ff242a3e01be324f7b72bb23f1194a6e7e439eda2c6fb2f4c7bf85127726d779925cbf08fa5551fc9f8cea628ebd8d7189759b7e6f97a65e31ea54a1ec69504bcc7263da4564b62a8ae6ff657c46db96e4de3fe143d1cb6a218f3fb2ef3cedce80f3ffc338f357d89992fe487d7cf1abfff7b0ae8b9864e0d718bbb16ffb2cc7a51aa294b3fc571c12999ca5e72dc62a67c931ccbf15684bdce7e20b5f3d7b40e282e43a562331f0a9d0460c32ebe8b7ffbb98987adb53eb515801a2f1ff222602e92e3deefa23303b446317b77dcb7fc093e4db7581ff93cbfc57807cdea55f6eef3e73f87f15f5752ef1a92e2ab2aa2f387efdccf22596ac7bfc591e141329afe02ea9e3e92cb25ae9e1ed608a6ff93760bc2f65fe00f7f1a98ba43fc11fc9db9e73dea53512996345565ff9382f443f5f9be50fdbc3a7b0180c269a96ce7ad26ab00eec01fb7cd8042e3975584e02b7c0bb6c6b2fdc7d69c14eb69bfbe40d63fb535f5b1f9cfd49abd13358078848a75c6f12391cf8644cf2b5f9d4e162d6a646d2a447b785bfb3f471fac9a7639ab3ad2f0a7fdd2769b85e9c5c2ea275c1643b5dee0ea6b8e716db89cd1f22abae03ae80efd837ca453f9d25799dfaa3445196fb5df9d7f173fdbf476adf3ab0cbbb3e5ffff8fe27c1938fd885b17e9d58a7c6778f6dff4fe2bb27e03f94e5b946bf1d4adf5ce01d23ccb762dae36343eabeacabe25f17496fb2cceb40dd7331f1619928014a52671fcb5ebe7d43bd48bac379e04417634483ff1075adaa1cc32a70de99477ca47e22471c5c079c67e99d496bec9fdd7d11c9657a86afcea3c8a47e4afa5ced27877cd06d52d607fb964dd4fea4cb6075ea3cb06a02dbdb8f9f266f9e80a1ff56c7d5f118cc3d2f5cbdf71e6efb30e409fbfe02e67c4fc4d3b435c744686ad89ffc3b18070a3d82cf391ffe9cfdc0daed5dfe77603dcf79820feebe97c14231f269c1b9c324b3817cfa95730fce2dad8962903b379b2dfa7af2720e9a9f73a52a2c7b70beeaa027e7ac633967615ee99f81e52d96995946811a9489a4c9ff56c791c7b8d3d1da48bd4e9cebb0b4ae884a5611e60b703177982ffc46ddd922c6ef34e75985445777feb11f3c0f929c7364b87eee6e47db6f09e75d01d33d4b91b381785e061b5c4cf71440c7f7cc057263c75ad65bd3a63edbbfc249bbf3ff967e2dddf3e0c29c4b4df7f778af09f875c0e6508e5309e88e145ded8ce8f99a79dcc78c0573feefc05cf2e5dc97ac0fa7ef3b78c3b71c0e973718bff2b21c9eb2efafa841dbffac8f3e352c233af88e453b7dcbd5bee394b3fe3158926af91a38465955967bbdc7afa48a600f586b0dc7de11a2a1954b443c3a0e277d66b6e19792d813f8c4feff1fc1ee8acc24fcc8f1da76fcf93f082b567420a68dcd2b8cb52b929174d7aa2d0ad83f88429e228c0ff9998f27fbf6757017fc88fd994127ec3eed05e75b59ed097006e64fca8a838dde75179c07387e622ed8d83443ee3551c8aaecdb7f9cba7edea5fd0dc7f56758dfc5be7ed41fca321ff281678e88f07477cf8f1bd8bfb8c7ad30c3b9a2678af79cd9de894d9b69e3477dfa88f995f188f9a07bae3c4f8458394507bd4dd4b20a88fed6cfa2bd355a9433f3d96e25eaf9e5a29fed162dec7851c9af31fd96baee5cec7bb1d5ce20723bd79852aebf7d06982f066c46e7f7623ce7a40b98af4ef1ef469fce269e373f24fd9c723daf3b3a87a02b0d3a1d3863472fd19d58b7b7b2a2a7383158cfb224325977eb7712fd1cfe6ebd1f28076cb7035bc044d011540583405b3007b4f6ad27d76be6ab33de81ca27ca80f85428a3c3c47ad019e4f22dbff42d9fb8df8a9455bc108b1fc35a1f1682a5e039dfd2291b038681bbff61bba57015c920e71aebbda22ee7a21bac78b1c1597aa2c406335a34645c6fc87a43d63b33d634049db5111b401cd8e9430f17fbc56cd0c32f1c7f3f5ae791322b5a64b38339b7c92172aabbe227b5539c76d6f57b62b6716e6e458a1a7eeedb7685d01f8b753ebc0f12cc45311fac657ddfe3f5ffa9ae1a2bd6b9d8298e9adea0895867aa80ac62a46a08c68aa66c3755c5c530d3590cb3e789617efb9843a4da564af43752f4571bc508b0c10f1bc9f30dce7a0adef39625af93a7ad415dab16b9548b657ff12af804ecf6e1880f6f83bde00ddfd2297b05bcf41fb6f9521f1782f165a503e615d5cd28b1d2ea4a9b7aa2b3a791782d1956a868626500b74413bb16f109018c63cc8b86e89de4f40d51551e1535f556e27fd4c574339b63e719d1d46a2b565b3f8897ecdce2bc0e4ffa94ed29cc21bb704caba7bb8a1afa7531480f14cd5836d3634433d55d14466e33640d4226484ad07dbceb5669eab25fcf73eb0f72daa8492c5b8836aa04ed9cb265a204c7ca427a9c28afd7701ede038e7fc015a8d7c500e6b95df49be4e8fba21371ef84dddd5c7ccc38fc09f59683eee4fb5996be6dd54ccc02b5c14ba0bb3e2416e8c36221cb25ff7fb041be9538509715d5744511a78a8846ea1951997e57536717751983eaea6862e520a78867bb1af38c6aea8828cbdca35af2b6cec79cf919d157e71723e435d11714519c8f818ea00f78feff860efa6b234f3ad1c82fb3a8e6a9c43240d4b40fb3af9d739f80edb4a2a6e70bce2b03388f2dc1fe1b22de538b6569f029757e12f1f63551d629f31f4dfd30b1272044ec499f53ecf16c1245fd168b667e79403ec694b4a286bac938d84fbcce7295da234e9bfb328dbd43a6213e71c6624c9f4cdfea2bdaebb9a2ab6a2026a91ba2ab53661d9169d40fe2a6ca29aa303439afbc709efe5ce5c34ab0dea92f44c219f99d102eaa321eb7a3cfce76bfc52d8c6f0c642c719e4f13b2993bd6b9db4e5d579253877364ff6162885f4731c43d87beeb3bcfef20d678568ba369f688a38143c5d1e475cf6a29d2ec912270a814c9eb769cb8072ef970cfa9975e78eb3b4b7cedc2be0cbe1247fdabbbd8f5b4f21f97975a97034f06f18127936cc039f960bff662b0678518004ebbdb1d526d9710b1a9c6aefd8fc36f8ce8fb08668bad2ea2c44b296827f6b8f844ac4a86679ff8d21e04af6474e05815451d805dd793e1bf47bc09f678ce715e725d4cf30b16477d3896bcf41466bd3b6d811528563920c7825da415b18f2cff5f8363f7ff8348be9f9a7c3fcdb977e5de9771cea5d7faae0d8ef2ce099ceb48ce7520f71ace7ee7996cce3d368a693e2c3273c54c076afa43246f3bcbbfbd479ffa7eb8ef7ef693ee15bbe7e5a9eedfaaca49fbbc70efad4e79784f3029e12ff7f5feee1e5921dffdacd4f7a41ebfc794fa9ed13fdde739ef1de39e78ff26f5fd18dfbd13c7ef8fdf57fdbb7b1ca9ef17245f137cfcfaba73cddcbd167e3f6933f11ae1bb863d56154eda0e7678d7ddebd2eef56727bebe6bc1639c6bbf7fb94efb77d740af7baf59faae2f8e73f0a4eb85eaa7a42bc9d7fcfeed7a9bbb7eec6fae5fa5beee947cede86feeb760cb78e77ec2c3ebd5ccf1f763ff7e6cdfffefd7e7dcf50bdedc72aebf38d7819c795c720eb9cf6338d7bc36e0abd6cc159c981d16f59d3974cafcf9ba7bbfa6813bc71deace8debc2637bb21ed6eb38d72b52eba6ff6c7d1c9cc76f55abc52667be93bc8ff37a6f793ecec71e8753fe99cc990ccee1067344ce493f9de3c3d66470be9093e3fc1cce1972baf7190ec281ed64196e791f915f7fcff91d3077e4333e64f7c1bb7ddf0bce37ba38e0dc608d83a7185726a61a57263e36aecce17c632673ba1438dbc970b6ad4a627a4090f7b9177c32c65d3af1692e7aa0bbab3581feea60a26848df9d68dfe05c24062e2bc4ac3447181b068b5e4e9fb63f2496cd445f3b5074f72c75e70caf5aad999bb614f1e625d19cfd9d3cf5c43b567e31c5cec41c7b0f3624dfd79b262a9b05a28b55403cc7b29133cf30cef5b302628a9b1363447d776eefa085bbec40eef6b2fb62af8779bdd35769efe225313865ddc16231d695b7053dc345a8733dd1ba2c1a7be2c56baece1f980364138dac1da23be7738eed736d4dbfd9c77a73d1cfb3480c73809c49ce351fbb313a7b713e9f49845879f1df56d1cf2a285eb01a8b32aebc16620c75fb5a1dc56eb357e476aee3b8d777024556cee74738736fd5497cc139f13667ecf03fc91cf20b314067114df505f1bc6a2aaabad74f5390f4817bce77cff79cc00def7514b7ef301e7a4eb0ef2d11488ebb63a6e7676292494cf41f45dbf9a2977bed37a3884e738f76ce7594e4f6be31d4b93eea8cfb6eff4c62bf73dd35557f75fba9af8fbae3ef7bb4475fea6b5fa9af7579d262ef1ad6dfc1876cc3a937e758134d2b51cdb93ee75c5f72fbf70edf35c0e4ebf07e22abd3f7dd6b5ac4fc2f6341ea7134d598e08e6b5bd8f781eff996e4e7bc58ba31b7a973031d4e9b1dbeb6f5d8e7943973db5662aca78f686f078b11ceb63e452eccf15dabbd9f32f6ed74f5265f6f7c83f1b18d58e980d8b54b7e1ec9de8b1fcbf88e5d65f0f908119d7627ebf9bdbe631993a6878871fa71cab3681c5b5555d1d7b967694f027f92bfd3452e7c97dd3f8f080d68806f3e63df0a11c1b290df7d51c8bd97ead8b297390fc719ebaa7891716193a79b98e6cc17c8cb8eea1a799c9331a42bf9754234b48f89d2c9d72df403116e8f121bd57b6283b3dfb96e607f24a2cd5269ec6c8c01ecb3de151fc2f327bd4acc75715c64c2d6e6f4e9d9aa05e3472b31ccf1959d4e74f07ccdf1f70bd1dbf4156f3970d67508fd2a9863c855e67bac3b7a656bd1403612a54c3c7e3bef2d67fe38c6817a1f19d9c421f3b6f8181cd55f8a9eccb556a7863e47be7d2556335f7bcd959f8db9e65f31583548ba40fbd9261339954d3c0fbaeb8ba299fd82e8c77c6c0a9820c483922c878199602a18eb5dbf7f9632a630a200dbc3013e7d908efd3f822be02438c2fe0e3e3832ba8345d42bc3f21408056ffbca4781bd3e39312c17006681097d84b8bb0ddc653d3f2842791730d4ab23212d087778c8d3a25132f043239d163037d64dd9468b03673eea8063552739411470e7b2cc41396ea54186f3946a9c0fed81f3cae46e94bdef45623eb66f822ade3af78f8196e80f00adc0cb5ebbee9f03df803fc172f6adf0ce5013cac23b986556f01a58029ea7ce710a4b79f527bcc4f66d96cc8d13de0557d96eeec32eef76c22edf3c7aa56f09ee17074d28fbc8ebcbfb0759d604cca0efbfe9e574ef57f029fb66814e60be2f768d407d5f7c9d388c018e6fb78328f03a78c31baffbf77cb931c057ff73701130454fc067f733b02ce8e3b6524f0259c55e2767f56b623498cc71dcbd6ec0f1df38d711dcedc9a291130767dd856fbf5bc7d9766324babaf1f25e87d82032256c1619ef7faddf10c31d888c0991227d4239371f322604c2e50eebe745f60796137347a673fd8276275405e26a1eac23a66f8b1c0f728b9007754560c22696b59d6b1922cdfd15229d13bb07599cbee8fa29e3fd5f905bd8d593e6fe32ca9789ec091b386f29907cdec2b1b1ab03f8cef561bd3a4479bc680f5ab9cbd7449cde015ef34265122b92ed777cc57839de87c9aab598a6bfa60f7f2d163b3e944b443f875ff218e16c6367a86e268a9a1f45b00e45d739314dee13535467112f6f88e22a9ab179b428eeac9bcbe237734d3471ee8db8cf6a4431be45700ce9c738d949c4bad7be3f777eef28da738e70fe9ffa92fc51385f6c5d894fd7b9c8252275afa42bba1772728a2a8c7fd1aa655241559f6d96f8fd59a1ef9d73f889e08455f87495c896309ee5067cffb9c8f9c0e88fe1db40084d46ea4e225cb5176bf47cb89f765f70ee5c051ae8c3756aa475de8d0e9a819160192067f51940df339c8b9a5840df348c5b869ce48829b05e58b4b5686bd5027dc13c405b66568223bbb0c300726de4dac8b5f7836f85f0d07f3d8c799ca5090f3c3c8c531efaa3e782f72a955f0440a61f32fd90e9874c3f64fa2f06f4677fc60cff5f8448c31890066e69a89786b234f072de3e1200e700da0730be05cc068c3769919f16f9cecf81d26504c84c87cc74f04c0fcff4d584c85001c02903636606f667444f46e465424f26c6db4ceccfc4b96e26da66465f16ea67a17e16eccaca589495fa59a91f48fd40ea0736729eb70770085c0be0970ddbb2c12d1b9cb3615b366465834736f405c123887641e809424f106d82b037e89210c1a476303e0b465f30fe0cc69fc1e80dc69fd9715af64880beece8cb0e9767287f06993988518e1280f8e5207e39885f0e78e4207e3929cb49594ef4e5844f4ef8e4844f4ef8e4425e2eeae6a26e08bc42b02d04db423f03b78408238661d81f467cc3e01386be30f8846f068cdf79f0731e6ccd83ad79909d87f12e0fbcf220270f7222d81fc1f819c1fe08f647b03f82fd79f15d5e7c90f74321f251271f75f2213f1f3ec88fdcfcd85b00de05c8bb02e82e4059017417407701ca0ae28b82702f485941ec2d88ef0b12fb82941522ee85e05c281e907385685388dc288c6f0bb3bf306d0a23af30f20ae3f7c2e88ca42c12bf47e2f7487235927691c88bc40f91f8a1087e2842db22f02c822d45b0a508e545e05f047ba2b0270a7ba2f07114318d22a6519445a1b7287c8ae2ffa2c4a6285c8b5256143f14254f9d61a118fb8bb1bf18712806d762d8108d7dd1d8174daca389753479180dd7687c134d7f2d4eee17a74f14e7985b7c06d808e05a1cae31708d816b0c5c63e01a03d718f4c5c0b3043c4b5056827625905b02b925b1bd24b697c4f692f02f491c4b921b25a95f8afaa5b0ab14fb4b615729e497262ea5592f4d1e95466769f695615f19f2a00cb12c832d65b0a50c395586fce3502eca925b65b1ad2cb695c3b672d8568ebe588e5894834b39b894c357e5f155797c551e2ee5894379e2501e3f97c757d01615d05101b915e15891b855827b25b857a27e25ea5722a695f045257c55893695a957199e95c9f7caf8201659b117bca72555905505be55a853853a55a853853a55f06f55fc5b15ff56855b55fc5b159955b1b52ab6c6e1df38c8c4e1df38fc1b877fe3681787bfaae1af6af8ab1a32ab21b31a32abe1cb6af4d1eaf8a03a3cabe3cbeab4ab4ebbeab4ab4ebb1ab4ab41bb1a94d5c0b735b1a926b1af898e9ad4ad891f6a923735c9a95af8b636f56b53bf36f56b23bb0ebead03bf3af0ab8b8feb138ffae8af8ffefae8a88f8e06b469409b06b469808e069435805b43e435425763da34a66e63ea36a16e1362d484fd4de8474de85f4de8f34dd0df843835c596a6246f53ea36835f33da35436f7362db9cb2e6c4b639ed9ad3ae39ed5a10d316e86c01bf96e45c4b6c6f858e56e86e453c5b9127add1df1a99adc989d6f4cfd6c4b2351c5bc3b1357ada50bf0dfcdbc0bf0db2dae08f36f069039fb6e44d5b74b4a52fb525ffda22b72d72db22b71d72db21b71d72db21b71d72db23a73d3cda9327edc9a30eb4e9409b0eb4e9409b8eb4e9489b8eb4e948be38ef2fe844be7422ee9dd8d789bce884eecec4b33379d799f87426b73a5397536ed185ba5dc8ad2ee44117e2d09578764567570475c55f5db1bf2b3eeb8a5dddb0ab1b65ddb0ab1b65ddc8b56ef0e84efe75474f77f2af3bfbba13dfeef8af07f9d783f21ee8ea81ed3d69134f9d78f8c7c3219e7af1e4442fe4f62286bd88452f64f7a28ff5221ebda8d38b3abdb0b3375c7b23af37b6f6866f6ff8f5465e6f7cd41bdff786636fe2da1b797d90d707797d90d707797df0591fecee03b7bed4ed0ba7be70ea0bc7fec4be3f31ea8f8ffb63eb00e40c40ce00e40c44ce406c1b48ac06e2bb81701f08f781f01a08af81d419449d41e81a84ae41e81a04f741701f44cc07e1f741c46c10fd7430711f8c6f07236f30f206236f30f206236f30f206236f087d6308ba8782e1e4e770e40e27af872373046d47506f246d46d17e14ed4739ebb41fc5fe51b41f458c46e3a7d1e8e2745f8c21b66391330e39e3c104384e80e304ec9d00bf09f09b00bf898c4d1319472661cb2472730afe9a425f984afe4c252fa611db69ec9b860fa7e1c369f86f1afe9b86ffa6937fd3d1339d7c9b4efde9d49f4e5ca61397e9d8331d5b66207f06fc6760fb0cb8cf80fb0cb8cf80fb0cb8cf70ea20eb39643d87ace790f51cfb6612e359ec9b85ced9c89e8d7d73e038075be650670efbe6d04fe6a06b0e717d9e367391338f3c99479ecc234fe621631e75e691dbf388ef3c38bdc0bef9f8743ef5e713c31719075e243f17c07b21fe5e44f92274bdc4316c31cb25e85c42de2fc1774bf0dd127cb704df2da1cdcbf8fa65dabf4cf9cbd8fe32325e86cfcbf079995c7a99d82fc5b74be1b214b94be1b2142e4be1b2142e4b193396c27919762ec3f665d8b50cbb96a167197a96a1e31574bcc2fe5768ff0aed5fa1fd2bf86d396d96d36639ba96a36b39f62cc79e15f05d818f56d0e75750b692b8af84fb4a64ae44e64ab8af44ee2a7cb00a1b572367357256c371353a5613df35c4690dbcd6e2cbb5e85e0ba7b5d8b716dd6b295f4b9f5c47bb75c4721dfbd6912feb90f52a79f82aedd6d36e3d31588fccf5b45b4facd7d36e3dedd6e393d7f0d76b70dd005ec70f6f50e70d7cf706be7b83ed8d70df48de6da2de26eabf850fde22e7de82f766f269333edd4cae6ea6de66ea6d269f3693279bd1bf99986da15f6f61b995fcdf4a7cb622671b3ed9862fb6e18b6dd8be8d7eba0d7f6c636cdd06f76dc8de8e4ddbf1c5766cde8ecddbe1b51d5edbe1e5fc207c3b7ede8e9fb7c37b07727720770739b3037d3bf0ef0ec6911dd8b903ae3bf0c34ee4bd0dff5df0dd85cc5df0dd05df5df4a75df4a75d70de45fd5dd4df45fdddd4df8dfeddc46837b9b11b1bf660c31ef2650f7e7907f9efe2efbde8db8bbebd6cefa5ec3df6ed63df7e9607e07400790719030e527688181cc2cec3f8ed30b61cc696c3d872185b0e63cb616c3942ce1ca1dd11b81dc197efa3f37dfcf3013efe10df3bbfbeff88987e444c3f42de47e4c947e4e247e8fb08591f21eb23641da5ee51fcf231fdfd637c7a8c3cfd84769fa0f353ecff141b8ee38be38c3b9f138bcfb1fd043a4fe08f13e4c809ea9f80fb49f49dc40f27d17592189c44f62962760a4ea7c8b553f8e714f13a8dbed3703c4dbe9e46c617e8fe023bbe20265fa20f178a33f03843ddb3d87f16dd67a97f96389c45ef59da9c250e6789c359b89c45f759e2708e389c43ff39649cc3d673f8ed1cbe3c07ff73083d87cfcee3b3f3e4d479ec384f4e9d87df79e2719eb20b945da0fe05ea5fa0fe05e2f815fbbea2fe57d4ff8afa5f11bfafa8ff15f67c853d5fc1f16b387e0dc7aff1c5d7f8e26bf87c0d9f8bf0b9089f8bf0b9485e5ec42717e17411bf5ec4ff17f1ff457c7489b85dc2ae4bd87289b6df60ff37d4f9863a9769779976976977997d979d7d70bb0cb72b70bf826faf902757d8ff2dfefc96bef42dfdf53bb85c65fb2a7dfd2ab971d5d986db55caaf527e0d6ed7e0760d6ed7f0eb35f45fc3afd7f0eb35fc7a9dfdd7f1e175f45ec727d7f1c9f7f8e27b747e8ffd3f50fe03dc6fe08f1b6cdfc01f37f0c70d72e426feb8492edd44e74db67f24763fb2fc89f8fe840d3fb3fd331c7e81dbafc8fc1559bfa2ff5778fe8aee5fe1f82bfefb8d1cfc8db2dfe0f11b3c7ea3ec376cff1df9bf93d3bf138fdf69f33bb6ff8efc5bd8740b9b6ec1e336f26ee39bdbf0ba838c3bd8fe07edfe20d7fe40ce9f1cd7fec43f7fd2fffe44df5dd6ef62cf3d38de43df3dfac93d38dcc71ff7a99f40fc13884f02f179407c1e607722799c889e44fc9684ec247220698190a21ab824a45c2ca41a2bbc5f740b06c5c07521ad0242dab1e017213dce0bbda6806542fa7513d2bf2f60db9f6dffede018f816240899262b8804c84fd30e203b0df5d2bc0b2e00ea04e4041500e50143c16cb0111c06c809a04e5aeaa48547ba4642a6f703e8484f59869560b39019699709ae994b807a005e99d19519db32232b33b232a32fcb4421b3c2292b9cb2c2292b3ab3d2362b3ab3ae05f0ca7a0adc1432d0800840bd40e4056263207502911588ee6c9467a33c1bdcb321271b72b2a12f081e41ce12bd41d40d426fd02d2183d302ea07533fb819c06fc1c80cc61fc1f82d189b82911b8cbdd9e1981d8ed9597f064e39e09083b21c6ce7a42c671940fd5ce8cd05df5c94e5a22c84b210da85503f84b2103885605b08bc43901342dd106c0b857b283e0dc55fa1f82b14fb42f15718dcc3280f1f28646e629e9b98e76e059ced19007fe7de053e03c4c379b95b1ef2240f7cf2502fcf48400ee5a14e9e33e04f2123288fa03c82d8452027023911af099917d9f9f0493efc940f9df9f14bfe78409b02702e00e782c82b889d05292f84cf0ac1bf10eb859153189b23e11e09f748b847d226923691f832923645b0ad08fe2f82ffa3b0250a0e45e15b14dd45f703f815259f8ba1b31879518cb6c5d01d9d11b05d9cbac5e15e1c7931708fa15e895a8036258967297c5b9a5c2c8dde32e82a4b79596496c337e5a8539e36158843057856c48e4ac4bb32bc639119fba19055e051159f55854b55dac5c1b51af65487434d625313ffd646461ddad5c557f5d0539fed06e8694059a37942368673137834415f53b834c56ee6a0b2197db939725a905f2de0d3b21360bd15fa5ab1dd9a18b4c196b6e8698bbc76c86d4fdeb4a7ac03beea809f3b52de115f77424f67f28a799dec8c5f3a3bdbe44167fa5d67b877a64d67f475462f733bd905bd5de1d2153b99e749e679b22b7abba2a72b3674250fbb22b72bf9da8df877435777e475475e77e475275edd91d1039d3dc8c71ef8a4076d7b10e31ee4560ffcd683fcea810f7be0b71ef8a207f57ba2b3273a7ba2b3273a7bc2bf277a7bd2b627feef499fec898e9ef8a8276de2e903f16180bc8ba75e3c7e8c877f3cf9188fec78e2167feb51f4a66e6f7cd01bfe7d68df87d8f4c1af7d89735ffa5b5f64f4c3d7fdf1e500780cc0cf03a83b103e03e13e1099cce124f33439189f0d43c630380c43ee30380ca3fd30380c83c330380c47f608f68d607b049c472267247118c9f648b647319e8c421ff334398afaa3e923a3693f1a3bc7e0bf31f86c0cfe1a436e8d41df187c3e161f8d255fc712f3b1f01f0bc7b1e4d1587c3f16df8fa3dd38b88c43ce38da8e63ff38fc3c1eff8ec7a6f1948d47df78cac653361eb913289b00b709c89c40d904facc04fc3c01db27a26b22bc26a26b223227d26622b9f22c763f4b5e3f0bff67d9ff2c319cc4fa24623589ed49709e04dfc9b49d4cbca7e0b3a9e8984ad954644fc38ee9e89d8e2f9e234f9e43d74cb667e29399c89d493c66226b26719f893f66d266263e9b85cf67a17b163e9f852db3e0c36157ce264f98fbc939c4670e39fa3c32e6a27b1ef17e01ffccc7de17d1bf80382ea4ed22727711f55e028bb17b8903fcf432e3d1527cb894b82d4527732bb99cede5e85e01a715f05d894f56c26b153e5985fed5d8b9867ec0fc47ae2377d621f355e4ac87d37af2ee35e2b881beba011e1be0f83a317b9d25f319b911bf6cc4be4d70da848e3791fb167e788bf66fe1d3cdf8603332b6207b0bf9b795f2ad6c6f234edbe9233be85f3be1b5937d6fe3f35de8d88d8d7b90b787f57788e5bbd8be977a7b3956eda5de7bf8e63dfaf27bc8db872ff7216b1f71d9078f7d8c07fbe0b61f5efb89cb7efcb29f72e60c723fe5fb29df4ff901ca0f507e80f203941fa0fc00e507283f40f941ca0f527e90f283941fa4fc20e507293f48f921ca0f517e88f243941fa2fc10e587283f44f961ca0f537e98f2c3941fa6fc30e587293f4cf911ca8f507e84f223941fa1fc087de87d62f33e31f9001f7e403e7e489c3fa40df310f911fe3d4afda3c4eb63641ca37f1ea3ec13e47e8aaf8ee3b3e3c8394edc3f230f3f23073e63fd73e2ff39ed3e27f6ce7b7a4fe0b313f8f004f24f905fcc49e409749ea02f31279127293f49f949ca4f527e92f293949fa49c69863c45f929ca4f517e8af25394334f91a7e99fa789e969f2e6343c4ed3e6343c99af48e62af20bea7e01d72f90f325f67f898c2fb1fd4bda7f891d9caaca33f8e40c72cfd0fe0cedcfd0fe2c72cf911b17c8d18bf419e604f2227df2223a2f21fb12b9c57c405e62df257c78897e70095f7d438e302f90df60f737e4f437f8e21bc6986f68f70d3ebc8c6f2f537699b2cb945dc1e757c8b32be8be82de6f89c5b7e4dfb7e8fd2ee77f1f57e9db57c9f5abc4e52a365c85db556cbcc6f635385dc786eb70f99e3ef83d653f10b71fb0817983bc81ff6e5076139fdd64f923cb1f59fe44db9fa9ff33b6ff82fc5fb0873982fc159ffec67eceffe5efe8fa9deddfa9ffbbb34d1fba85ff6f517e8b78dd42ef2d62730b9db790730b7b6f61ff6dfc731bdfdf46ee6d62729b71e036f26fd3fe0e7ebf03a73be8bf439fbe434cff40de1fd4fb03fffd09873fc9d9bbd4bb4bbdbbe4e73d627b0fd9f7d97f1f3e09f89b79824c405722714d5a2c94a800e639ef0405bf0825c782c342a932e0a65066367857282b18d412caffba50691a815d420550376d04382554ba9142a50f03eccf9015b09d81fd1923c10c7049a84cac675a2654663fb040a82cd4cb0287ac94076604b40f2c06d013d8092023106e81af81fde00c806336da67a36e363866834bb6783011202bdb66f021405fb63f850a426e5001100b5a8181007d41d81b04d7a0cf0036319553c1d8188cfe60f407a33f18fdc1e80f467f30fa83d11f8cfeece8cf8efeece8cf8efeece8cf8e9fb2a33b3b3667476f0e6ccd41594e74e6c44f39d197137d39d197137db9d20274e56a06d0930b3db9d0930b3db9d0930b3d21e809414f087a429015829e10ec0cc1ce1074856067087686a02f143b43b133143b43d1198a9da1d8198ade50f486a23714bd4c2f55187672eeafc2b0330c3bc3d01f86fe30f487a13f0cfd61e80f477f38fac3d11f8efe70f487a33f1cfde1e80f477f3839921bddb94b00f4e681439e7a80fd11ec8f607f04db11dd007e88804f04f9150197bcf8202ff993971ccc8b1ff2f60553003992773b3806be050942e52357f2e1d37cd5403b301420233f1cf3c32f3f32f35f00b7842a80ac02f02b88fc82e82b884d05b1a710ba0ac1b1103c0ab1bf106d0a21a330f50ae38fc2b42b8c2f0aa3bf30fe2a8cac487c1509bf48fc1409b7487cc47c434522af089c8aa0bb087c8ae097226b013e2902df28fc1605d7287c16456e44c1210a5b8ac2b7287614c59f45b1a128be2c4aff2a4a1c8b1980bc62c8638ea298a3a862c4a218f2a291178dbc68e445232f1afba2c9b568625f3c2720eec5f17171625e7c23807f71f8c7c03f06fe31f08f817f0cfc63e01f03ff12f02f81be12e82b81be12e82b41bb12e82b495949789644674974964467497496c4be92c4b614b12d85dc52f8ac14712b45fe942266a5905d0ad9a5695f1ad9a5b1b334ed4b23bf34bc4ad3be34b696c1e765f07919da97c1e765282b433cca108fb2e46859625596b6ccb35459da96c54f65f15359da96c5e672e82f47ae9523b7cad1be1cfacb615b39fc5c0e3f97a7bc3cb9579e789727dee5196fcaa3a33cf6954747057454c03715b0a102bea9808c0ac4bd023654c0860ad850915855c4ef15b1a3225c2a12af8af8a1227ea848ae55a2bc12e59528af447925ca2bc1b3123c2bc1b332f1ac4c5965fc5b191b2ae3dfca9455266e95b121168eb1d8104bec62895d2cb18b252f63f1432c1cabe0a32af8a80a3eaa02bf2af0ab827d55b0af2abaab621f734a5595be5e95b655695b95be5e151babd23e0e1be3e017470ce3e01007bf38f8c7c1230e1e71f0882396d5e0590d7f574356357c580dfbab617f75f85527b635c8af1af8a906f26b20bf06b26bc0bf261c6a922335b1bd26f6d5c42fb5b0a7163a6ac1b5367a6be38fdae8a90de73af0ad03873af8b80e36d6613f735d5517bd7589515ddad4254675e15617ffd683733d6ca90797faacd7a74e036c6a804d0dd0d180ba0d8961437cdc10190df14d23e2dc08fb1a21a311f21b615f63ec6b8c0d8dd1df987c698caf1b23ab31751b23a3315c1aa3af31fda5093e6f425913e437414e13e434414653ec6f0a87a6f8a7297a9ac1bb193a9be1fb66f06b8e2f9a23a339755b60734bca5ba2a715fda0153a5aa1a3d505e7ade900ce6de0d3863a6df0755bfcda0ef9eda9db1e3f75407f477475844f27ea74424f27c601e6e3aa0b71ee82fcaef0e846bdeef8a207f2981f2be6c7aa27bce3e933f1e44b2ff2a617feee855f7bd33f98bfaabec4b92f7ee987ac7eeceb4fbcfab33d007903e03210bd03b16110720611cfc1f01c02e721ec1b0a9f61f863386d47e0f3118c13cc45d568f48f616c198b0f9847aaf1f0632ea89ec5d7cfc2eb59784d627d32ba26e3bbc9c4740a764dc12753e13a8d1c9a86ddccedd40c7269063a9e43e6736c3f87ce99f09fc9fa4c726e1639398bbc9a45ff9a8d3d73b07f0e6d9f47fff3c87b9edc9c0bdfb9b49f8b4fe7a2772e36cda5ee5cfc35175fcfc5ae79e89f477c5e70409bf9e4c28be4c78bf05e409c16b05c88ae85705e48dd85d45b48fb85f86521ed1762d742ec5a880f1611b745d8b008ee8bf0f722ec67aea816c1f125f2e925f27d31ed1713bbc5e85f4c1f5a8c8ec5d8b684f225c46409f597a267297297a1e71564bec2fa72fcb51c7f319f542bb06b0576ad604c5841dd15c85c41dd1570679ea956206305b15c01f795e4fc4a62c7dc53ad84e74a727415f15985bf56d176153e5b8def57d3660db15c439d35d8b296f2b5c85f4b9db5e85dc7d8f82afc5e45ff7afcb91edb37207303b1781d6e1bd1b3917a9bc8b54df8781371d844bc3661f326f269137a3621f74dec79131fbd49d99b70dd8c1d9bf1ed66f46c4607f356b519ff6cc63f9b91bb197d5bb0770b31d842bd2d9cab6ca11f6c81f316ea6ea1ee16ea6ec1475ba9b715de5be1bd95186c253fb722632bfedf8adddb90b10d3ddb28db862ee6c26a1b75b6c3613b1c7794f181b8ed60fb6dfcf636be7d1baebbe0bd0b7b779173bbd8b79bf8eec6f63de4d41e7cff0ebcdec1ee77e0fb2eb9f62ebe78d759a7ce5efcbd17beefc1ef3df4bd47df600eadf6e1a3fdf8743fdc0fc0fb00761d20af0e507690f583f8e720320e21fb10b61ec2d643f4cf43f8f1307a99d7aac3d43d02b723ec671eab8e10bf23b4791f8eefc3e103ecfd00391f62e387e875be4bff11cba3c4eb28b13acad8c6bc567dccfac7d4fb98b6c7583f46fe7c02bf4ff0db71fc759c5cfa8cedcfc959e6afea04b299a7aa9394330755a7e1f105db5f22ff4b6cfd927d67d07d069967e17796389cc7a60be8fb8aba5f23eb22765dc21fdf50ff1bf45d263e97917199fe7b050e57c89d6fd9fe96f831875357b1f71a765c27bed7e1fc03fb6f20eb26326ed2877e64ff8fc4e0477cfe33327ec6173fb3fe0b7a7f81f7afc4f35796bfe1bbdfe1f93b3ebb856ee65aea36f56fc3e10e3aeec0fd0ef2ffa04ffe413cfe40cf9fc8fe13ce7f5276177d77d1770ffbee51cedc4a31b752f7f145023624e0af047cfc80b83f40f603f43f203689c84972defa3c4568991374f3c1d9be24b45a0c4e81eb2041681d0c268265806df3a1d0ccbfb455066c06bf08ed7c3dc95e2bb487a56701f85668bf5a6006a0beff6ca199a7e980b48076011b854e8beeb4ec4f4bfb74cdc02ea1d34780a1e0a6d019aa8133426784472664663e2c7416ea646d277420f5b209b052e820ca82d9665ea4b32333073a72d03ee70500df5cf1423367d121ad0076852237147b43b13794b6a1f00ec51f6106203bbc027096e8cdbd5fe83ce888280690c9f9bfce47bd7ce8e3dc5fe78337e7fe3a1fb2f2b33f7f2c40667e643207d005a853803605292b489b826c17445721da14a25e213817426e217816867be148500f6027e7fa3a12bf476207e7f7ba087615a1bc08e545fa02e417417614b2a3901d85ac287c1d056fceeb75d14e809815a3ac18fe2e764ce8e8914217476e0c718a0903f8b704f69664bb247a4a51bf347a4a8f159af3615d867d65a95f16ff95259e9cffeab2d8560edf97c39fe5582f8f9e0a59410980fc0ae44f855b4257845745da54847b25ea54c2479c8bea4a94552e00905519ce95b12196dc882517aad0a60a65550602fc53e533a1abc2a32a7ee63c52c7c1230e6ed5d0519d7dd58963757c591dd9d5a95f1d3ed5f16f757c539d5cae01a71ac8aa81fd35b1b326fa6b21a3167eaa8ddcdaecaf83bd75c8d33af0ac8beeba70ad8bffebe29b7af8ae1eedebcd13ba3e36d7a76d7dece6dc4fd7ff53e8066c37a0bc81f37d4b11308a3e9546c40b8f50a28978d1f935a14c9f3e2ddbce3bc123e44ee70b43c69ff546eeebc79d75498b46be7525fc441bdfba16354417dfba1159c56bbe754b9412effad66df6ffe65bf78866d2f6adfb093f992cc75f84c9643901ac4ff2ada7657db56f3d9d0c93077debe9450975d9bb0ee96c7433efba143975a46f5d8942ba966f5d8b583dd8b76e4484deea5bb758ffc2b76eb37ecfb7ee11cf9810dfba1feb657cebfe22b369e25b4f23329a6ebef500f60ff5ada71591669a6f3d9d0836c9bad28bdce6a86f3d838832377deb19454eeb19df7a2691cf2ae55bcfccfe76bef52c22b335d2b79e95f599bef54051dc5a26e2c40031508c1283452fd193c80e1561a2b82826a289429868c69eee2c6b8bfe9474a75618b11c4c9bde6c75756b5711c358c6b36fb01892aa6655f6f415dd440911853c47627934f4a2b488288b8ee2ece942cdeed489a1ac89682aea83f2a964144991929a41f2be16eef610640ea034ec2935fd9bf4e66c8589ceece9f698e5bdd0e59484b16730cb6eecefc772b0e8c3be01a2077f1d3efd4054ca5a136a386bc3dcd6555cb95ede435cde8ecf87128321a29c28caff8712fa51afe8bf963b31f232abe1ca7362d2d46533548c70d9754fe1de976557b6fbb3d5ddb56f580a9f30378addddd6b5453d960dd1daddf5ec43c9f51e9110c99ec7a3100d330761a9983daaf7a12787835e9476263e7ddd92116edce27d7eae81bf1abbeb43b13e2cc5175e4f0c41a693b703d9e7f863882b2bcacdc49e9437a47dbdffa8cd43cbbbb9fda2975bbb9acbbb337eefe2ee1de6f2f2dadd84bfc37c393388b5016ed63856e6035dd9eee7e6ca3f4b091305f83b80e510d72b43dc88383247bb5e1e200ad2637bb1d6d5f557375776bc1be5ce6e7ff4c6a2a9cbc11bfba7a91386bd0e7ba734359f47eba4b6ab0afabd92fabbf5bbbb3da03fcb87beebe1fa6470aa3d8eb747a6daeecfb6d3a61e3547f8fa6457d7eeee6eaea5ce87a1be5c69cadf7e487072aa0748cee327311ae2b37ba0bbde9ce5c0bf68e9f58896216eb923b9861b01670c19ea8e91defe31d81d47e22819e8b6e94cad3051f33119035dbb9bbad6f574235584bd43dd2c1be5e6739c9b11037d11717cf5f89ea14fb4a8eb639a535bd8d47d110fff12f78af7c413fe71fc76bedb1141e6bd2936898fc407a2ab54524b232d694b8ff4931c9b64804c2bd3c9f43283cc2833c9cc328bcc2a0365361924836576f98ccc2173ca5c32448672540d97b9651e1921f3ca7c32bf2c200bca42b2b08c944564942c2a8bc968595cc6c812b2a498274bc9d2b28cc82bcbca72b2bcac202bca4ab2b2c8276389e0035945561549324e5693d5650d915fd694b5646d5947d695f5647dd94036948de81d1fe3850fc551d95836914d6533d95cb6902d652bd95ab6916d653bd95e76901d6527d95976915d6537d95df6903d65bcec257bcb3eb2afec27fbcb0172a01c2407cb2172a81c260acae172841c290ac95172b41c23fe9463e538395e4e9013e5b372929c2ca7c8a9729a9c2e67c8e7e44c5158ce92b3e51cf9bc9c2be7c917e47cf9a25c2017ca45f225b9582e912fcba572997c452e972be44ab94aae966be45ab94ebe2ad7cbd7e406f9ba7c436e949b44a47c537c2adf929be516715c1c139fc8ad729bdc2e77887b72a77c5bee92bbe51ef98e7c57ee95efc97d72bf3c200fca43f2b03c22df971fc80fe547f2a8fc581e939fc84fe571f999fc5c9e9027e529795a7e21bf9467e459794e9e9717e457f26b79515e92dfc8cbf28afc567e27afca6bf2bafc5efe206fc89ba288fc51fe247f96bf8828f9abfc4dfe2e6fc9dbf28efc43fe29ef8aa2f29ebc2f13e40399289348b0cb4a2a258a29ad8cb294ad3cca4ff933e2f7506954804aabd2a9f42a83caa832a9cc2a8bcaaa02553615a4825576f58ccaa1727234ee29de122fa85ce2a4f84c7cae4254a80a53e12ab7caa322545e954fe5570554415548155691aa888a5245553115ad8aab1855429554a5546955469555e554795541555495546515abaaa8aa2a4e5553d5550d5553d552b5551db159c4a8baaa9eaaaf1aa886aa11e77d8d4549d5443555cd5473d542b554ad546bd546b555ed547b514a75501dc57df1adeaa43aab2eaaabeaa6baab1eaaa78a17a5552fd55bf5517d553fd55f0d5003d52035580d51434519354c7c214e89d3225e0d5723d448354a8d5663d458354e8d5713d444f5ac9aa426ab296aaa9aa6a6ab19ea393553cd52b3d51cf5bc9a2bcaaa79ea05514ecd572faa056aa15aa45e12e5d562b544bdac96aa65a2827a45dc50cbc53b6a855aa956a9d56a8d5aabd6a957d57af59adaa05e576fa88d6a937a53bda536ab2da2a2daaab689ab6abbdaa176aab7d52eb55bed718e39ea1df5aedaabde53fbd47e7540f45107d52175581d51efab0f445ff5a1fa481d551f8bdeea98fa447daa8eabcf447ff5b93aa14e8a7eea943aadbe505f8a95ea8c3aabcea9f3ea82fa4a7dad2eaa4bea1b75595d51dfaaefd455754d5d57dfab1fd40d7553fda87e523fab5fd4afea37f5bbbaa56eab3bea0ff5a7ba2baaab7beabe4a500f54a24a123f891aee97eb078844ad342bda684bdba2a694daa3fdb4bf4ea303745a9d4ea7d71974469d4967d65974561d286a89219cbd0f62ec1bac8374b0ceae9fd139744e9d4b87e8501da6c3756e9d4747e8bc3a9fceaf0be882ba902eac2375111da58bea623a5ad4d6c5758c2ea14bea52bab42ea3cbea72babca8a32be88aba92b8ab2beb585d4557d571ba9aae2eeaea1abaa6aea56beb3abaaeaea7ebeb06baa16ea41beb26baa96ea69beb16ba2547ad2f752b3142b7d66d745bdd4eb777cf8f87eb0ebaa3eea43beb2ebaabeea6bbeb1ebaa78ed7bd746fdd47f7d5fd747f3d40d4d703f5203d580fd143f5303d5c34d023f4483d4a8fd663f4583d4e8fe7d879454fd013f5b37a929eaca7e8a97a9a9eae67e8e7f44c3d4bcfd673f4f37aae9ea75fd0f3f58b7a815ea817e997f462bd44bf2c1ae9a57a997e452fd72bf44aceab46ea557ab55ea3d7ea75fa55bd5ebfa637e8d7f51b7aa3dea4dfd46f714e33568c13abf466ce3e4689317a8bdeaab7e9ed7a87dea9dfd6bbf46ebd47bfa3dfd57bf57b7a9fdeaf0fe883fa903eac8fe8f7f507fa43fd913eaa3fd6c7f427fa537d5c7fa63fd727f4497d4a9fd65fe82ff5197d569f135bf4797d4134d55fe9aff5457d497f239ae9cbfa8a68aebfd5dfe9abfa9abeaebfd73fe81bfaa6fe51ffa47fd6bfe85ff56ffa777d4bdf162df41dfd87fe53df1509e23b7d4fdfd709fa814ed449c6f994d77346192d5a1a632c631b8ff133fe268d0930694d3a93de6430194d2693d96431594da0c966824cb0c96e9e31394c4ed14a3c6b729910136ac2c404315e4c34e126b7c963224c5e93cfe437054c4153c8143691a6888932454d31136d8a9b1853c29434a54c6953c69435e54c7953c15434954c65136baa98aa26ce5433d54d0d53d3d432b54d1d53d7d433f54d03d3d034328d4d13d3d43433cd4d0bd3d2b412ad4d6bd3c6b4156d4c3bd3de74301d4d27d3d974315d455bd3cd74373d4c4fd14eec31f1a697b8697a9b3ea6afe967fa9b0166a01964069b2166a81966869b1166a41965469b3166ac686fc699f1668299689e3593c43533d94c3153c58f669a996e6698e7cc4c33cbcc3673ccf366ae99675e30f3cd8b66815968169997cc62b3c4bc6c969a65e615b3dcac302bcd2ab3daac316bcd3af3aa596f5e331bccebe60db3d16c326f9ab7cc66b3c56c35dbcc76b3c3ec346f9b5d66b7d963de31ef9abde63db3cfec3707cc4173c81c3647ccfbe603f3a1f9c81c351f9b63e613f3a9396e3e133f98cfcd0973d29c32a7cd17e64b73c69c35e7cc7973c17c65be3617cd25f38db96cae986fcd77e6aab966ae9befcd0fe686b9697e343f999fcd2fe657f39bf9dddc32b7cd1df387f9d3dc35f7cc7d93601e98449364094b5acad296b12ccbb63c969fe56fa5b102acb4563a2bbd95c1ca6865b2325b59acac56a095cd0ab282adecd633560e2ba795cb0ab142ad302bdcca6de5b122acbc563e2bbf55c02a28965a85acc256a455c48ab28a5ac5ac68abb8156395b04a5aa5acd25619abac55ce2a6f55b02a5a95acca56ac55c5aa6ac559d5acea560daba655cbaa6dd5b1ea5af5acfa5603aba1d5c86a6c35b19a5acdace6560baba5d5ca6a6db5b1da5aedacf65607aba3d5c9ea6c75b1ba5addacee560faba7156ff5b27a5b7dacbe563fabbf35c01a680db2065b43aca1d6306bb835c21a698db2465b63acb1d6386bbc35c19a683d6b4db2265b53aca9d6346bba35c37ace9a69cdb2665b73ace7adb9d63ceb056bbef5a2b5c05a682d121e31452c1253c5abd64bd6626b89f5b2b5d45a66bd622db756582bad55d66a6b8db5d65a67bd6aadb75eb33658af5b6f581bad4dd69be20feb2d6bb3c822b28a406b8bc8268244b0b5556417cf881c22a7b5cdda6eedb0765a6f5bbbacddd61eeb1deb5d6baff59eb5cfda6f1db00e5a87acc3d611eb7deb03eb43eb23eba8f5b175ccfac4fad43a6e7d667d6e9db04e5aa7acd3d617d697d619ebac75ce3a6f5db0beb2beb62e5a97ac6faccbd615eb5beb3bebaa75cdba6e7d6ffd60ddb06e5a3f5a3f593f5bbf58bf5abf59bf5bb7acdbd61deb0feb4febae754ff85bf785b112c41aeb81c86d255a4962b52d6c2902445a51c95622d6d6a283e824f2d8c6b66cdbf6d87eb6bf9d46d862afc82c3a8aeba2b2c828b6da01629b9d564cb7d3d9e9ed0c76463b939dd9ce6267b503ed6c76901d6c67b79fb173d839ed5c62a7785ba41196d82e768823e2b01d6287da6176b89ddbce6347d879ed7c767ebb80c820328937ec8222975dc82e2c42c4213bd22ec279fe3eb141bc2e4245b8582016320b982bd28b9fc52f62977851ac179ded28bba85dcc8eb68bdb317609bba45dca2e6d97b1cbdae5c45a51554c12079967a4b3cb8b9962965dc1ae2866db95ecca76ac5dc5ae2a268b57c4723bceae2666d8d5c534315f2c164bc4cb62995867d710bbed9a762dbbb65dc7ae6bd7b3ebdb0dec867623bbb1ddc46e6a37b39bdb2dec96762bbbb5ddc66e6bb7b3dbdb1dec8e7627bbb3ddc5ee6a77b3bbdb3dec9e76bcddcbee6df7b1fbdafdecfef6007ba03dc81e6c0fb187dac3ece1f6087ba43dca1e6d8fb1c7dae3ecf1f6047ba2fdac3dc99e6c4fb1a7dad3ece9f60cfb397ba63dcb9e6dcfb19fb7e7daf3ec17ecf9f68bf6027ba1bdc87ec95e6c2fb15fb697dacbec57ece5f60a7ba5bdca5e6dafb1d7daebec57edf5f66be25d7b83fdbafd86bdd1de64bf69bf656fb6b7d85bed6df6767b87bdd37edbde65efb6f7d8efd8efda7bedf7ec7df67efb807dd03e641fb68fd8efdb1fd81fda1fd947ed8fed63f627f6a7f671fb33fb73fb847dd23e659fb6bfb0bfb4cfd867ed73f67971cbbe607f657f2d6e8b3bf645fb92fd8d7dd9be627f6b7f675fb5afd9d7edefed1fec1bc24fbc6fdfb47fb47fb27fb67fb17f1573c4451167ff269eb77f1767c459714e9cb76f890be22bf18d7d5b7c2d2ed977ec3fec3fedbbf63dfbbe9d603f10da4eb4933cc2233dcaa33dc663796c8fc7e3e7f1f7a4f10478d27ad279d27b3278327a3279327bb278b27a023dd93c419e604f76cf339e1c9e9c9e5c9e104fa827cc13fe7f5af90ef8368aec7f3bb634655d5229972bce9900471c23edaa02c745d2ee86102021246073772492acd822b265643b85eb5ce372bdf7debb1cae70bdf7cef5de7bef1dfe53beb31a39e6f72f9f7ff2b1e6bda96fde7bf3e6cdccce90fb9251720ed94ace25e791f3c9fdc805641b1923dbc938b990244892b8c42329922619922539922717918bc925e4fee452f200b28314489194884f0212929de432b28b5c4e76932bc895e42ab287ec2557937de41ab29f1c20d792ebc8049924d7930792079107931bc841728894498554c914a991c3649acc903ab9911c210d324be64893cc939b488b2c9045b2448e9263e43839416e260f210f250f230f278f208f248f22b7904793c790c792c791c7935bc913c849f244f224f264f214f254f234f274f20cf24cf22cf26cf21cf25cf23cf27cf202f242f222f262f212f252f232f272f20af24af22af26af21af25af23af27af206f246f226f266f216f256d226cbe414b98dbc8dbc9dbc83bc93dc4ede45de4dde43de4bde47de4f3e403e483e443e4c3e423e4a3e463e4e3e413e493e453e4d3e433e4b3e473e4fbe40be48be44ee205f265f215f255f235f27df20df24df22df26df21df25df23df273f203f243f223f263f213f253f233f27bf20bf24bf22bf26bf21bf25bf23bf277f207f247f227f267f217f257f237f27ff20ff24ff22ff26ff21ff257792bbe406395d43fb683f8dd138259452463975e8001da4437498aea5ebe87aba816ea49be819f44c7a163d9bde836ea6f7a4f7a2f7a6f7a123740bbd2f1da5e7d0adf45c7a1e3d9fde8f5e40b7d131ba9d8ed30b698226a94b3d9aa2699aa1599aa3797a11bd985e42ef4f2fa50fa03b6881166989fa34a021dd492fa3bbe8e57437bd825e49afa27be85e7a35dd47afa1fbe9017a2dbd8e4ed0497a3d7d207d107d30bd811ea48768995668954ed11a3d4ca7e90cadd31be911daa0b3748e36e93cbd89b6e8025da44bf4283d468fd313f466fa10fa50fa30fa70fa08fa48fa287a0b7d347d0c7d2c7d1c7d3cbd953e819ea44fa44fa24fa64fa14fa54fa34fa7cfa0cfa4cfa2cfa6cfa1cfa5cfa3cfa72fa02fa42fa22fa62fa12fa52fa32fa7afa0afa4afa2afa6afa1afa5afa3afa76fa06fa46fa26fa66fa16fa56dba4c4fd1dbe8dbe8dbe93be83be9edf45df4ddf43df4bdf47df4fdf403f483f443f4c3f423f4a3f463f4e3f413f493f453f4d3f433f4b3f473f4f3f40bf48bf44bf40efa65fa15fa55fa35fa75fa0dfa4dfa2dfa6dfa1dfa5dfa3dfa7dfa03fa43fa23fa63fa13fa53fa33fa73fa0bfa4bfa2bfa6bfa1bfa5bfa3bfa7bfa07fa47fa27fa67fa17fa57fa37fa77fa0ffa4ffa2ffa6ffa1ffa5f7a27bd8bf5b05eb686f5b17e1663714618658c71e6b00136c886d8305bcbd6b1f56c03dbc836b133d899ec2c7636bb07dbcceec9eec5eecdeec346d816765f36cace615bd9b9ecbc9e5fb2f3d9fdd8056c1b1b63dbd938bb90255892b9cc6329966619966539966717b18bd925ecfeec52f600b6831558919598cf0216b29dec32b68b5dce76b32bd895ec2ab687ed6557b37dec1ab69f1d60d7b2ebd8049b64d7b307b207b107b31bd841768895598555d914abb1c36c9acdb03abb911d610d36cbe65893cdb39b588b2db045b6c48eb263ec383bc16e660f610f650f630f678f608f648f62b7b047b3c7b0c7b2c7b1c7b35bd913d849f644f624f664f614f654f634f674f60cf64cf62cf66cf61cf65cf63cf67cf602f642f622f662f612f652f632f672f60af64af62af66af61af65af63af67af606f646f626f666f616f656d666cbec14bb8dbd8dbd9dbd83bd93ddcedec5decddec3decbdec7decf3ec03ec83ec43ecc3ec23eca3ec63ece3ec13ec93ec53ecd3ec33ecb3ec73ecfbec0bec8bec4ee605f665f615f655f635f67df60df64df62df66df61df65df63df673f603f643f623f663f613f653f633f67bf60bf64bf62bf66bf61bf65bf63bf677f607f647f627f667f617f657f637f67ff60ff64ff62ff66ff61ff6577b2bb780fefe56b781fefe7311ee78453ce38e70e1fe0837c880ff3b57c1d5fcf37f08d7c133f839fc9cfe267f37bf0cdfc9efc5efcdefc3e7c846fe1f7e5a3fc1cbe959fcbcfe3e7f3fbf10bf8363ec6b7f3717e214ff02477b9c7533ccd333ccb733ccf2fe217f34bf8fdf9a5fc017c072ff0222f719f073ce43bf9657c17bf9cefe657f02bf9557c0fdfcbafe6fbf8357c3f3fc0afe5d7f1093ec9afe70fe40fe20fe637f083fc102ff30aaff2295ee387f9349fe1757e233fc21b7c96cff1269fe737f1165fe08b7c891fe5c7f8717e82dfcc1fc21fca1fc61fce1fc11fc91fc56fe18fe68fe18fe58fe38fe7b7f227f093fc89fc49fcc9fc29fca9fc69fce9fc19fc99fc59fcd9fc39fcb9fc79fcf9fc05fc85fc45fcc5fc25fca5fc65fce5fc15fc95fc55fcd5fc35fcb5fc75fcf5fc0dfc8dfc4dfccdfc2dfcadbccd97f9297e1b7f1b7f3b7f077f27bf9dbf8bbf9bbf87bf97bf8fbf9f7f807f907f887f987f847f947f8c7f9c7f827f927f8a7f9a7f867f967f8e7f9e7f817f917f89dfc1bfccbfc2bfcabfc6bfcebfc1bfc9bfc5bfcdbfc3bfcbbfc7bfcf7fc07fc87fc47fcc7fc27fca7fc67fce7fc17fc97fc57fcd7fc37fcb7fc77fcfffc0ffc8ffc4ffccffc2ffcaffc6ffceffc1ffc9ffc5ffcdffc3ffcbefe477393d4eafb3c6e973fa9d98137788431de670c771069c4167c81976d63aeb9cf5ce0667a3b3c939c339d339cb39dbb987b3d9b9a7732fe7dece7d9c11678b735f67d439c7d9ea9ceb9ce79cefdccfb9c0d9e68c39db9d71e74227e1241dd7f19c949376324ed6c93979e722e762e712e7fecea5ce039c1d4ec1293a25c777022774763a9739bb9ccb9dddce15ce95ce55ce1e67af73b5b3cfb9c6d9ef1c70ae75ae73269c49e77ae781ce839c073b3738079d434ed9a9385567caa939879d6967c6a93b373a479c8633ebcc394d67deb9c969390bcea2b3e41c758e39c79d13cecdce439c873a0f731eee3cc279a4f328e716e7d1bcd0aacf4d97ab4b8b354781cde9e65ced0829cc96abade65cbc5069d58ed64801d14b73f544b2e4ebd00f74182454e8264ce8ead0cdc8502427745830a18b308510f90a398405842584810e8b285f44f922ca1733b142637ea6ccd5ef6273aeb9a012c2440e611e610161116109a18f304018eab088f245942f1674c73cd45354f5245249ddf1946f424d609843f91ccae7502e87f673683f87f673683f67da2fc5af28cf56a6cae0b34b0a8112159a41ff13e047c2e0194d66cad3e5724990e9f6176b8ba82c97754ad57aabba347bb8513bce4b53cdc572b55a9b5b441d3974b588ecba4e2fcc032fc4fd6a596808b24364e068004e0649882ce9c6fc4ab9a50949862ef56f56a50f92008a162845e341878e40eb5c3c88da11aa9542882eba509924ba9e842a254d3ce84a822e48342822be68e2416f09f496c0d212ea2d19966662c1e2526b8e04f30bf546736e00a1a574683a4c42e820214c42e820254c42e825e42fe521a5b40e319a520948cfd72424f349742988859294fe9d82b148f29c9d964c7776c9349174ddf8ce0e2f9321fae626fa768e27e3b29af1244345e3c941abaaf124dda9e4339e1ce8d46a72bbae4c57359ba830a52159fb38087673ce659d2a353f93e0bb0b7ebb8626c8d12df45f66ba972a6575a8ed87c0c1316d4744a399be60b14cc59f250e6848e8421c2ec4e1421c2ec4e1421c2ec6a08b315842fe9219ebc89747bd79d49b47be3ceacda3debcc98f7af3a6de12dd353ed55caa346ae82aac693e0bbc14dfb5586f4cd5c82e0c915dda16efeab2c5210604c6ab1988d0aaa054e8df25e4c5e4cfce56ad7644418a3f03129aaad75ab5853a98e5a1531e3a650c9d874e79e894874e79e894874ef928efa3bc8ff23e9887619b4a64fb768d279d5da6f54859824803b3515c4968d7aee956596a1fdda5ec9fd0ce5d5ddaa939258a8057320a0acbc02fa1babb4e53dd5208483030820aa6e9522e824c9c605104e523a8935a8ca05204f91114445068203faacf8feaf3a3fa7cd4275917418235cee52b47524a2b80970dc1628d273d988d000ae1c1c27918715e0a8308e646ebb110402eb6bb3c3f5f16335034e324bd62fc0acbea7b18a59ea91bcaa7d5444c1e70148c32425d821468489981ecafb97209f34b01c3ac14bfca6a38958e5f659b2e549882b948819094892fc4ae9a69368ff40573d3a82f07b6f8c0613b029010800d7a8a166cccacb96a09d417637b669ac2e6efc138dca3346b70cfcc92f09c5a4bb38df2122cac8f092e001303302261c200d3161c0917f118fbae114e0ad3520a0c4b233e6da625a49790ee231d8e47603c031f7cc1b80c301e031fe57d940f503e709d3d0b8df2c28c66fd9ed9baecf00042cbaa82d1610a033d85819e82a14007c2140c4508edc49c138666b20bc0fe4cff9ec8ce079055006ad3e84d1ad623074b5948f5ed9b69ea0a8312bdfa606b510a3dbecf529c7426becff21fe0a9b949302a0dc6a44d53604c5a35e12693e19a7d668095e2d7683ff99ad36631d492011b33a83d03c2331043c628611a1d80a9cf43fcc9427cbf22960135536706e465405e0672cb2650516900e178a5bc5023fb3527a05441dffef252ec80d4e1f8013da51c802a1f50aa1c3b203dffc1035d0a7dc09e667cb8923e28f7b308e10ec2c0bb49f867c60fcb82135970226be2c1b12c3a16203d40bab156460502743c40c743c8d118802cd2b381735d473af1ebd4b411bf4ec98d5dd735d90539b4052f3d80771e68af3c912ac23484a5bed24c5df7b3e839932ba56f2c692e884faaf64022480bd10c86802bc6f401388f072ce7711848f7849cc6f84a635ca5319ed29870c1a730403ef02b0c8a6412eef3f5aaf3fcfa150e7e1eba9a07f57948ce4df55f2f4662fff55829b8a56c182f6bcf43afc642b8cc50de2274b4e821848a18db544823f411a25c218f10aa033f37e9c3a3714d3e6353d14ec1437e8f94b5169372475545470abcdc59d396ad35ad5e99246365e5c12bd97a66c5669c6ce879202aafd94bad745f59f81465781fb46c9c0bb0c440c5c86d292623c88ba074e477084f60b06cbb30a8291d417e04457516f211548cbc15d18e53ee76a424134dbadb299d34a9415276012e1512bda84209958d1bc5cac67b62e0aeb0498aa9c29feaf0d9242754cd70c6fa2bd1ca2407a1a5a1240913423912598ca512f2e79caab592a9ae5c9de6319d6088a69264ca36796998a79c995f93f1297bb55a440895c47a3f489aa515b42004d550b96429139b3ad19c9ee99f6ac2af70535952832dade9156cad436b0d43b066af60d308d163ac4b8224389184da274d3c68c5ba23c05e4450447cd1c4a30f25f4a1040e9750af593c79585ea6a1f969a3f9d9584d8e8b8183f3e5d6e2f8e1837222e93b3c9e147ff598f833224e0ad58a1fae490588097b35bde02ca860b1d53c521b52f00a6925c37e995ff73793e89f166ae14c5be29d5eb950f5e2d3b6b7872eb8c9fee9f1852a473d02443c9c8934561969ec3f65b068cf401bf2e9d88ceca2a37e1b4a5fb88225e4f6cf48ba664e9bdcc158170c750d35669d0641e4e19d148bc3a23b8ddac242bd7b7d17c6eb7af2d5a83f8070bc5a9d9defafcbb152872ad5952ae939dd0d550652ef9a8fcd565b1e218828413b4ac50184bab01e5c59e746906606a69bca0f20ec644c19472b9d5d53bfb1bf2e183d7ca3a06b6161b15c6fa87cbc833b37aee0581293b387e1934a632982f57a328fd0835c3079051e54d703a7bd74ec88944efc88f66a74e1026bccd6a734271bf6a0cf985547aabf21ba196fd80b9752bc612f5c203bcfb40cf6797ebc31beb090709d867283153c807615321435de49132d2b84c966515c5bc54e71af8404bd4d621224293692b791a28df80ac17a29ec6f40fb136e36199b550357fd4ed516c4389a4277a0ba293036e59139cdb1be683c7a693ad738dc6163321fc4e7ec9557263e678f45702c855190022753261efb85a552bfe86535d6542ba726f4baa9574ecd55564e2e7401e5031f8a6d42e315c05b7011ef22dee80e161c410a5d4f23de4c3c25a49790ee23dd47ba8f7ef9e8177632021f1ae2a3bc8ff2c62b093ca769ad9c9a5839354f5f392510261162af586fd68a102b243038cc62cd90f5fa9bd10ac933cba66cac59339a90cac20eeaed63b11a405fd226c4149082f1104bfe9b30805af6404af9b196b293ea57a70cb40ed7176624242408c50b680bea166fd94bae6cbc652fb99208c161b8b4015cda002e6d900efb5bb22bc2a7382ac385ae354c185fd00eddc269f619f565cc5a09ed64d0eb0c249931b384597ce506a66badd9f2dc54a521fc26cc7b8b073ba64678a68b9a88b548ac2eb51a9d0c2ef656dc422eb6a8b66217238727e3c5176d26a0b31913a2d319a85116c4e7b37dd1de54e4e389ca8457b5686fb08a0acd7c9ce94091cb98891cd26ce486ca1db5f892325db125352a654509b8ebae3ca3c0285dd28bc225b5285cea1eab5d9310f65dcdceb40f3bef63f7c38741c68eb66b5c9b2c24948584b2261e92cc824901d203a49b792230e96062002686c9be25c1a825cb2395fd925196bb2ee916cef7d2e9ce77361b7157b8e1ced2694e75b41d98f5a2b8420495222863f20569d97897a31d64e5a25ef23f8a89bcfa30125610093588841a08a10e7789232257111eb9ec60a2848cf34e96b4cb4e97cc4629381e4182d2d851b3301238789b0dd931c387d83165158e590bec637a817d2c1afe62190c69e1d02bc89be535a496c30e5c2add578d96d5587ca642e7c469cb6b680b0ec5827c3e7ec25e66434942346b769652c6f930a612fba221fcddd08b9de8ac0303e482eb92120b8b139a77fd278431eabf3972985c28b330a23763bfe966bdc2be79e50adb8c697440b89f3bcbb3b3fafccdcba762fb67c41a7bcd447dcdde7aec9afaf46cb96fef4cbd6fef82668a8705721816f99ed9dab47da891c1b23f832cd81f0a615e42ec1385303321f68b42989b30447e9cb886a6a98289473d38810db1760f71121b164c3d258a6d0b3d7d7bbe093d84a9b8eab339814498376c36bbbdd87d4dc2f134be74321bdb5dae9ec0ac97c7c64c09a24dc2dfcfc22d828f907291eea256d778e606c73c5834f1986271bc9b4aa05e17f1667d815ddb946bd2410f9cf054c2a443c3b1ab9b828f92ca9bad76730a6270d33eeaf3cdfe27b89445be841b2bab73eef2ca736ef81409f81438100eb1ca0e71301c62b51dea63181166e163a07cce84a82767ceb1514f0ef5e4500f76d0420cf91007f421b684421cd487d81a0a71601f1651ae98edaf8821109b962a129baa3516cba486bdb19ab5373608a4da682ed4a628b0a4630061dcd759b0ce366cc518472219e2403ac4523fc4467008ef24c441729834ee97db7fb320b14ffcd15af7c1226a7251138e3043ac13431c6586582f8638d20c5dc374a463232e84b908b12117c26c8479930ff5e4510fce09431c558758f08738b20e4bc857cac616a5a1e9af0bf3b4ae6e9df9a9ceb07a741e583ffd3c10b4c1bb0eb1d519c226871edaf2401b0e8442cff41138ce274278dba1f940c237e959b15a931f3aac395eef6b457bfaa85dfb01623da9c7875772630bca5c2e9697c89296f2c6a5eeed53bda7ba227260e9b4d37a9cac84582784386109b15e0871f610c2870ed3a0386d7a68365c510fd60361807ab0a11d06d9bef9993a157fd3f214b64f10126b4aabce9b2b6d3b6a823f1be23021845f1be25021847f1be27021cc188a8ccd463d05d483af6ec202eac1d73721560921bec209b13f1b86c81f227f7474837c61363e6d9976cf8430c61e8c70deccb7309ae6bcd133a6deec4b9910c62f67f2c3a896502e8ff83c8c6cc1b48b787ca9913646d73393068cb167ca81be02f6c34a68b784f63c9437679429b41fa27c11e55366afc4e437938b098d3f82fa5306075d29b4878573cab84719e3bf98658bc967dc27f427652617f4a38076d366724179f8f9a922ca07e09b76c2dd849efc44e8f7074bad26903cc25c7cbeb6604e0412dabebb09ed168830dfdfa8b74ca2873085c40c7077b0da94467ca9d5aacd554f2016cd6bed146180304468d20d7925e039e09a0dd8ea1038d6bef8342b592cf19b6bade6b85a9b53e1d0c96d9424599c11a350f8be879b4b2d154317eac715c0e6ea26932ab878382e4b8960f198c4a82eba7898a8b232ac1f55e9b20691be20561a7312a8d5a76716650655e3e2e141d4a7697174adaa250e72043e805a55bca3ab54f0006ad1d4569b62e4098ccdd75af5e6946c4e315736a381aa58a5cafa166ab37593342056b1b5b946edb0246b50212d103950114bf89a495288491a92d891da221287819ae4759d4ad1e67aab6644adeb546f32596d206a83dd10e23676b586483673627e46317908101288dcdb14211746b6bc58938c1c9051b59b96ca0d493be20d4e0de0cc35170d4ce61b4bb2123a5b9f538033bbd458accf374ec8a6a7ea47eb538ab3329bc932549e9f6f358f9b2a06cb0bd5badeed95e5cb0ba2cdfac211438e21d7901371a943abe97e17c1881cecc2d646a41b912bfa4d5e4da1c91bf5041143e88e21a0d3272313bb63467456ef4cc55117114117e68578a528d42e432101d04d247292c70a4c1558ed7855ccfc539506626070b415152186b9b6da6e90ccadb394e4e04d4bf54663bdad223a6aa85b27875728e4da958ab6ee342d1bea56d8e115da4aca3ae487ebd34badda9418d09ad0649a37e76b7395a546a3b6883e7843a2e2f2dc74a3d6150d4ba60dba9b2e141c4b999dda9cac5437de690469b31d5857a9f3755a56f8009a57c8866e1aec0c251bf13b8820492183372d35a50e1eadb5845fbd56614262262236dfaacfd61c7dd6a160c80c13403a4b55acc83f646592a8a069be83ea8535264cb758181016579d5794a76a2dde316baa5ad7cbb0b254fd46ad8e25753660d1e81ab087d650f7b85a77daa0e21d70b06b38b1682cf1ceb018ec1a458e358486bac7cfda95836778c5c819ec1a36f125b91e09f1e5891e014937d127faa861af48f5e224130185787d7c6e69b6159f530154aa486bb3f38b27c48c1d2f8f2f08af375ed1415507533aa8e9e0b00ea67530a383ba0e6ed4c1111d347430ab83391d347530af839b74d0d2c1820e1675b0a483a33a38a683e33a38a1839b55c0f49c2da0e108b2a770810e1a404f8872729618a65255b403ea995d4ff6021d8a2024c8195ca2da0b90b51b40cfcf7a4e57f5eb595d11a93d05595f04a9ec96f5517458d647e25dd64746745b1f55b5523bd59ed626ddb4d223c52629d58a966a454bb5a2a55ad152ad68a956b4542b5aaa152dd58a966a454bb5a2a55ad152ad68a956b4542b5aaa152dd58a966a454bb5a2a55ad152ad68a956b4542b5aaa152dd58a966a25926a25926aa55baa1523d54a97542b1da9563a52ad744bb51249b5d22dd58a916ac548b5b242aa958e542b91542b91542bab48b5b242aa959552ad9c26d54a24d54a47aa958e540d7fa6e69ab3c31164f147a28306e8f04762e08f2ada012dfe487428822cfe4854f147d56e009b3faa7ecd1f096afea8fa2248d7a77aa772ebdee982aa772a7b877f8a4e8b7f1277e0c9aa52dabd55d93aa06cc55b816735cfa4e91b8e208b67121d344087671203cf54d10e68f14ca2431164f14ca28a67aa7603d83c53f56b9e4950f34cd5174116cf546ecd335d50f14c65eff04cd169f14ce28667aa94668ccad6016d9e191c134b1a138ddea717b8873085308d3083d094cb2134e50a08134c305a757a66403154c30b8e641ae001c51f202897448815a0071c7e513281f613a02791182a4f4db5c48c2ec6cc8db5ea624c6d9e0c45a735aaedc1ea89967004eb557de2dcb52da4bd0557f80f72df5e30a7c2d4818284741a7692bd448aa9c95aa650e18a546a8de6b141c54e05565120a1375bdc0466ef04989b48203e811573029d4c788245f5d6546d56f9c94342e22de991687440e8d4e20c101480439c80439c80a39cc0ba58ef590bb721b376aa26b798e439445d746baa36ac230e4bdd99a9d51707347ea4d6385a9f8393a14ba74b01ab2d2cd667857734c5caad56f398d43d95960dd34312b9a239375d9029ee80ca201c412b4f8eab48a5a288ca0c2bac536ed094b3734199f210761eca9687b2e5f39a9c4a73710625b251fb566481a8c8a5799d7daa794cf7309ff41852a6d0e7029a2c1486a29e767c5fd15ded3677f759fb8f76c7ed22393879110becc48c4236ae60868a5cdfc511bb505ebb9551dfedb46c37312b930b1d44dea6b0909c8de46d44d3c8a7e6a62b07ab33b5ea91010556ca8d4673f138914b8869c13f152ecd4367121a6f6951a68b58cf601f28ad3f4813b81669a69070e4119f588834c4fc08f8d84c7db126acab60e954a5791c2b2294c4de503169426f60aa5e9e6dca937b51c5908d1c3c6ed25495433672f078dfc292967e0603339349c6666a65d09ed57bab22358d50ab63d1d8a0006a191436cc8bd66acdc3f539396c171617ead3ba664f1fba88308d50d7e9e9c315d77311af0f4d4488918b0d38ec5c897c26cc20447efde58a0883a1aa90bde0bc20c09c648ae230e3fa2c468430a7d88e4b06268439f5f1a5bbfea0c52dea630b371d004f6299ea63af0ff97178e6629fd3c5219a8bfd4e178769222c222c21f4119a7a743b297df34e8449842e420f610a611a21da2fa1fd12da2fa1fd12da2fa1fd12da2fa1fd12da073b71d9c04d6540470674644047067440455219d091011d19d091c9adef6c388e6bed9e5a6b361e4dc4b0d9f103be2eda888c8a980dc9284bb431696286f4e64954e2a62569bce5225947ac17337e452cd1856a4645cc168346b11b059aa225b3c6cd3693c6b80ea5c3a2d7df30d56e3e37a493ccaa584517bcdc300c6ed481c824472dc23477e7d056155db06d29a23ad6c9446db4ad94896485f10539ad0aa81841a508f2232888a03082761ac8d9298464622f8ba05d11747904ed8ea02b22e8ca08ba2a82f644d0de08ba3a82f645d03511b43f820e44d0b511745d044d44d064045d6fa001ad96e8965248c06a95a5e141acae50446ba541d47a0a659476a20cd651c0b0944221adb41ab10706a23a030311d1c0006e0d0c53241a18264b676020c60c0c53221a1886106b6098221818866e35300c4d6660445dd44b3664d5ab3a24616187860f8b25a0dd7067ffd5348bcd23d3921932a66b9d2163729821d395432f3ad1396bc898286bc820aa7bc898ae98ebbc72d53014dded55283e63cdd848d14252690b495bd9c40ac32e93b511f551acb7cefe42d6aed26e2c9db5abccdb48b143affa2eae9326264f856071a4b2750e444c3637910a3521666b53f353c4ac8f363b353f65052a2aca31ac3747a3e4f55d9ba52a6ad3ca1d5315bb41c52ed4e7a61bf28bc26e02a29801bc70a0166e0378164121438568c563d2e4930c1dc475bb4a252c44b3d92029850c779e00b0130b3652b29092ae7d28e822633858ad9662ce42929ac6e19dabe5eca2d9b5c974359943bb4eebb6ba37acaadcb55a9525bb0b9e5da56737e6d934a66c6ea5ec32a9948dd815f8ba82a13da7cbc5750b3612d8d4d93c0dba5ab2b3a5ed96d236a969bb7b69bbb68c5d2663f72863b793b16bcbd8b565a0690756d3b4ac9531ebda29791b29da48daeeabcdc8d0a62e6bd390d55c18ba6e15b1e7ec0ee6ec6ee46c3ee4747d4393ab55613339c448b87e3535caeb3eaeb3df3f50316bad6becbaa1e82ebb2eb16b6589a1e84eb93d466c86167c9db1bc1ae7435b97ba4ad9f5253c1bd19c1faeae3ac68b36e2dbcaa96b1faa758ff1daaa633c6f8f714de3f0f4aa63dca6d9b5c9743599729b5a365b5f6da887367da01c776374e11b2df6a46ca23cdd54744d236bdfc0c8da3730cc08b4f999b2094dd99a9cb22b80f60f3557b302451be9ea88cdf5a0ab253b5bda6e296d939ab66598b66bcbd8a466ec0a3276f73276a319bbea7c5719bb9d0cb47469352db58763d6b3530a3652b2117b3c0736dda14d6ad6a621abf933746cb5c16d539eb3fb94b33994d3f50d9d58ad0a9bfd2146d1cdabda07cf1adbf21ea885cacb9cda569457b115faba6607557736edd2496349ec3b5d568664543cba8164e5c70d233b26df89198a2e075868a6d88d46e42fad4e7eae2bbbfc3ade4e2d74a3a56e34d355567e316fa161b2bbe6a26532e5d3383692b5105bc752b68ea56c0f2965cd41f2b9011bb1cb58b39340ec3261aed315f53087dd52d1467c1b09ed96d236629709ec32a19d2db4a658cfd704757ddaa962567e13a922cf5eed43c98e1a87be6b23d6000a6de724b46d5418609a88cee3156a4e2724dc71c0b33c72beb3ddbe7876b0d668d4e70da18e59c4c994ce0a4e601b74c572fc893e4c4584183f3ebb417f38204f4ee4a70398fa3a9f45a9b6a32fa7740be68b2a83e92fa63467ed6fa854ccfaae6fac2ca30e7d587f77dcb5442a10cbf7084b96ea78899c8d588aed59ae9f9bb0145b20450b0974b6c12ed10f759bad0ddd27269a4bd63d4f95a7fb3e2f2ac54188668e9878a38f3454cc9953f5b2d57b797602a63417e55daba54a14b5519dc0887815d3a86a23a32e3a4943765ac4928e38db501e1de098acaba4ac2ca32a5bb54c27656599e878e8b4329d1494b98749d1d771ec42ab2599523a2aa2442655e7ee36c950a10ea7fe0f53d092bdc6cf76aff1b3f61a3f6baff1b3f61a3f6baff1b3f61a3f6baff1b3f61a3f7bda1a3f6baff1b3f61a3f6baff1b3f61a3fdbbdc6cfda6bfcec2aebe9dc69ebe9dc694bfcdce94bfc5cf7123fb762899f3b7d899f5b75898feb70395c6d0d93715f48b28c1bafb922c5e37178e0a2609ed6339fb09aebd178ee06d754dc6469cdaecb71cb36db7f851817400a6bf6eceadfdf79732145afad2eb516ea476b6b26f7d1d96a793ebaf0940ccdf303b80beae2ce7c0ab735cdfd5edc140a423cb01206b84d18c8772016aaadfafca28350d6ce2ae5ca09f55d38ad2e2cb66a8bd519a62e76a8fb919dafbccc8310b90caf2dcc349acdf928095f3cbbf8e2d9cd9babc1b8ea9bc76b0cf8500c072789b46f429f4ea3df28901a9a6e341717cb0d6191e6057fd675a3f5b9a32b62e4b76956cc8a0c2255c44018be73a3bc5da274ac3570449eacce35ca62b85699bed220a2630df96a04a4ec39ea8b7f7d49053d4dc98b018df2621d776ecbd125ee848b0fba93053ca6850fb893395c442b98a710c151cfbcdc0836e2037617b7ee5df3de8a795d130fd40579738b12f7f442c487e63b8194b93ea1082547b5d04154d85f96f7e466e4cfacfc59c4b56437914f113d9527fbe7ebf335227f04bb3842e86b211b867c9fecfcc292989ab528833457778e55146f75a7a6f04c472a813034570acc7d307c629f34f7c2709fcac5a7efaec967ee69e113f90cf265909ec1a7f4784f22659e71cae0937c3c3c90caa09eacb9b785fce60a771e6101e50a285740b922cae19b761c8925702496c0d15722659e2284c2a77c736fcc5c75041e9a2b0b6837447a0ef59a878ed2867fb83a800196f2ccd5035c19489b7e829e8ce117ca991bd619d097315719c0ffacb97260da31ef37227fc15ccd40fe22f2e39b7e1c0926709427fa8bf2e675411fe5f182502a403f707f28159837df901f6f0ca442a49baba321cae3dd54cf37f78ef05508ae8078e0a71786b123f2a93c8d154b6be6f0989dbec82c4254904541df84d998bcff669a316126aeaa4bf6b7669a880bcd75345ce6c115ea306be27169c737f1b8d089abd46160e27191132ae6e1fa925f0c69ab392bfcf7b99a068407cd35207d43a64079140348d8569d6fa17e5ce75387401a5427403aa33c9a41853561db546a43e674d04aad71b4c651e7e1c513030a9c599a9b92a725515b88180445cda585b2368f6e328b73ee2cceb9f5655011e21c3c8bf36edc73496671949fc5517e165f9864f1394816c7f0591ccb6bd989109f2365715e9e356611ede4507f0ed75df4c31585bcbe04ea66719e9e4899cf9cf0214f0a5f06a512b8d520e6f301dba74676dc8bd1d79ce44a07b8a916e9697c7084afaa12f8aa2b91361f63a7878483b258af96a5e115e697ea560f1e1cd4c09c7ca3a37c6450705c3832d5664bd96a35a35ba637e70ecc2dcdd65ae586fa9468d84684830fa5cd38b34b0bb229b92e1cb2607cef9f7061d25c0c6d17577b5ddcf672f1de9c6be67ebc3be7e2c901d73caa86fbc62eee1fbbe6e145f38c88792f0eb7bf5d3c1ce59a179e602a5d98023734f5a33d98061717965ddc66737125d10d4d3b78c92f34f4a6f46b4562915f9d0398ef80990e98eb805901cae2613165ba1b6837389fee7ce59d4c7a03ea0331f5d53fbe99911fa22d3467a3af5112780bc9c375320f739907dbed614ef360c33dcc6d1e6cb98739ce834df730d779b0ed1ee63c0f37cb7d3c97ebc310f97889d2c7bb2a3e6e7cfa7891d2c7fb2abe6fca15119610fa0803846807f72d7ddcb7f471dfd287a1f37177d4c71b123eee61fa784bc2377341ce5c373438e68c9c790f147343cebc3da9ca173279cc05f0ae3cf37c4bd13cdd6d1ebec48d79bc3b13fae6d567c4fb26ddbca06b1ef643bec0a49b7ba5e6e6bda9076f2d61b1e1e159310f4f0579f0813cbcbceb250a83d2a12a579af6f78ef0a43cbcd4e1e1663dbe3912216ac78d770f97353df89a1e2e417ad057cf3c468bcb8e1e2e397ab8e4e8e1f2a387cb8c1e2e337ab8cce8e171320f8f9379468be1a978b8dce8e12d170f0f567978e1c6c38b531e96121e96121e5e08f3e0c978f06c3c3c12e1e112a7070fd083a7e3e123a084d14a7c8c94f0618df10ca38fe7c37d48cbc7dd6c1f77b37d3cc6e6e36eb65f8236964c798c86124641c9b4875100adf1a12d3eee55fbb857ede35eb5ef1b2d47bd7816d2c7cb293e9ed3f4a1653eb4cc8776f921ea0d512fee02fbb80bece32eb00fb7c4c7ead08756fad07a1f6b874498e0e01bac9c6401ac9c30f630aeb87aebc2bf75f18aae1b1437aeb6e133a0f66bb09d3420e64b3c80d2a86e5a750f66e36abb399b56dd5d1954db27fa1d19aba0bd75b471b55da34dabeef06c5c6d536a6d44f0ca5cf696d2ba0e2188e118c602647a7751ac4807f43e5aa521330d29446d5728ce28146c1a2ab7aa339d4db801f575b458cc4a64d8205d8940d6565af5a9692b755047001bae0a87ac55aed4e7a69624beaef38a4b94a3a95d08f94083ac50e158d1c988f5a76f1b0e76ed180e2ac6c85d19459dc290b42eb26907052a26c5c5b57ad958992f8bd5aa6a0f11adda62ab29231cb95f6ebada107eaaf48b14a506013f23dcd0a1c566b0e651f849aa950843e10df2dd1d49f34cb971184536ca38251f2bd29191464a0bb5f2f4522392925282d9fa540731193b5e9a624397d3a63e5a3f0eee0eafd86975ac4d56c7da5f1de83ce9d9b011a19fab6d366e5c6d9f71bda6d71e7bddcd57e7d629ddeae8b589e9e8be8989bebf17316774b4ca2e6a45dbe53775a2a5ec4fcf6c57bd41a9a3dee5c6e786739b56dd943dad779119333e1f7c4cf34623366c5c5c49773165bb58d6bba5801a0d63916aa108aac472cdc547acc2aee2b9b2c241f9891910fd74f7191a51fbf8c2c5370362f3ead1075b820f1b56a44952061177a2250f03063a58bdbac1460eea6398755d7192dfdd317208e015b5c3f5c572f5c441b95da623f4c37943f3357367433d67a85f56cca9b34e7da8914d46886089ab9061ec3d1e849f3cd428b7a6b5f193440ce37eb1fae814dfb9cb0da171f592153c23f197dfd8756273704e7d443708176e5cbf420347cec6fc2eacd495d3ef2e1776a5756101b06866143390d26423a541a5ee06a3f8daa160803d06386080b2016a06681ae00407b0245ff095c6092662484844181979e0a34c87518741fd75a0b1e3427847243f6d5c4ad74c141257fc370652462ccd47c972f4686baa5a754c33d1dce66565ff954e2ccc345bd22a0d1dd463556615e36da33d58e5f33535692e22f535a5361e698ac124a75d99517f563cd723fef5f6f4de7557cf70cfffe3bfde646fb2e7373dbf89ddd1d3d37f434fcf9d37c47e76d76ffa1b77fde2ce6b3b6977fd217647ff0d77fd41a7c67e25d205dcf35bf1ff753dafebbdb3f7fe77def1dfdfadf17a4b777ee2bfbf34f1f1b7c47edb77cb9a97c47f1cfb73dfb135cfb7db92f599d6e27dbabd4e7d77de11d549effc24eafd5da7debe5ba2ba6fef3b6eea6ff78c8db47b0e4c04932323bb6fef19ba7a773b7ecdf513edd4e6f6f993870e8f9c3c30d15eb3b5fc2eda437baad5d1cae62d5bda3d93ed9ed2a87f4af0b174a8b8bddd3bd61e3974787b7bcdd8e896d12ddbdb7d632353b7f56ddcd4532cb53794460e1d2a2eafd9582a2e6fed2bb5d794f61f1f690f8c0aa0549e6af7ef3d7e6acd9a35a29af696da3db7c8d853439b7a8bf71c11e068f1d486de0d226db4ddb377a23679ea8cde35aac1feb176dfb6f6a6d2846caf7d46a9840c9b47a646da1fdcdbee3ff7fa53e7f70e96826ad08e07135bda7d5b27f73d704264de7c7262a4bd77af88da2172b77312ca4d4e8e2cebdc82a2f34514b0917642a62764ce0fee9d1811dc38591e69f3bd138744cc884ce312ca48287368f3a1c9c9c9cd825bed8152b5ddb36fa2ddb35b66de22f0cdbbdbf796d0bd77976f5fdb5395396e8ff5542627a7ca93edde6d9393e8c1e4c894e8cf6871727b3b36362228e8df5a167d22a5bd136d325a6cd3d1a290802872687b3baed82d383132b54c2ac5119928bbbb59932f7fdbe450506dc72ed822124b2327474e8ab69613b1ad8243574f1cdabbb9bc6f72627472cbe4487bc73513226db3e40b48d9de26636d56da76aa678d163315e8687154a8cb68b1dc5e5339dceead0a42dae482ed6d363622a91d12ddeaefa98cc81ada3b0e4dca2c877c452d1f3bc5867a4a41f1822d91e23863dd8a34a06be9dd26482889ae1f1a094e8e96a55015b37b364b81b447360b220d9542b4a3655f37317837c5dbe788523d9b3b5db30b0d8da90edd3638d0d3178856368f6e99bc4028f1f0d8f29a35417baaec6f6faf1d13594746dac3a5cb65050210126aaf95d83e81ad55f25a272a5aab9832227850152db7d7950e8d9c3c34d25e27d8b6bdbd7e6cf7fe89e5fe297ff29cf6606df4f8f6f686b1dd574fecbe46476ede22e237a8f88d63cb3deb4b072696d7af2fb57bcbc5f6ba6d72c809d52a2e0fcb9fb5e2a7dd7b869045dfd6bd13cb927da2bfc59342c2a2d9b5176c1915c50cbc59a7cb226224cb9849d1939d82fe9d22b65b587723c2e59e9e0da3825fa576cfa5a77a7b7b95b4368df52cf7ac09f64fb4d78f164782f69050bfc151a172c59143ef3cebacde9e753d1b7a8ac5a2e4c04691d65b5ede48b7b59fb86df37d05bbce107ddcb46d7bfbccb1e55e199e25f82dc3b3c796fb64788fb1e57e196e1e5b8ec9f09e63cb7119de6b6c99c8f0de63cb5486f7195b6632dc36366af8df8e1f129c1e1d196ff73e588e96eded312bf18c28f1269db8dd4a3c374a6ce9c491b19ef6f0b6bbeda7e8d4db7557653fedfe6d11fd1b1174dd57f44f86a3a27f323c47f44f865b45ff6478aee89f0ccf13fd93e1f9a27f32bc9fe89f0c2f10fd93e1f8d8c8254a612f1c13cd9e75684418bdde432525523108c7a5ce26c6da176e6b5f28c663520c859d237723cdd1726e541af6ff31c766d97bd7887879281e488d6b272f588ef56e0a26845194bdf42cf6dc5d9ed4d8485a519e16b5e93cc1e96d8a61bb2a2d32bee78cb7a989d7bf7434b79ceadd24fb9a11fc101d589d7e3158cab9ededecd8f899976c6fe7fe775985625745f6bc1051cf195b47c647764a932058bbebe4c99da33b850d9910139fb0ba6246caf5f66eda28387c91b05d67b4cf14d9fa8539ddaab22d0ff414db4e695bede4f8e8c8c82527459d1777671b19d7f5b5e3a345937ba47d48da941d574fdcd63f121bd97c5bffb9b17b4c16a5a5e5c2688faa12a3e1a176bcb472b81e92d64ecf4afda54353a3ed98985445727fa9bc59c087a4a55b59a62c4813f67f3414321e152d8472c6e225d58aa86f954646b54d8d0b23228411130a173bad5651a32462ab24a24ffcc29276da128a7089e1c588888d9d0b5e8c5e22d874ff28a9cd557a38ba53362aa57869c442d919cde976cffe89f1914bc4842ea947e488a40ba268c7b70a6c97edbb6821aea6ed90d6a854f9075894948cb80e49076765978d887708fb312eb918b6cf2c4decdd2ce6d4914b26c79713bd1bc5b82d74a5eedbbcb72bb5b86ad9ffa94469ac7dd1b6ffa9417fac7df1b6938236a963a253779b550874bc9d102502d565a99fe76ace97858356d45d970a3a2a86cfb81879bafe706c998bb9c614f9bf54e99dffbfb458f649dab14b4685a9b2f465cb24e8dc290cf045db0c572e13d8c5dbb68c822fe84dc4825d82059bf4b017de8818e11bc6db1931ca2fbf9bf8dda2bade8d1bda59015f31d6ce8be04ac9c540b07b241413afe1d6556352a1db570a70cfd8a99e9e50007b05d02b81abc74ef5aa987d025031d7c83c3b05b05fe691c001994702d7ca3c12b86eec36610b4b029a1050af8226c76eebd571d70b48c73d50e6eb95d083643e053d58e653d00d329f820eca3603011c926d4aa02cdb944045b62981aacc739900a6641e09d4641e091c96792430ade8f20534a3e892505dd125a11b155d123aa2e8925043d125a159459784e6145d126a0a1e5f1209705e61ed1d02bc49830501b624d3155614d882986b9167518332cf92cad38b3c4745e1fb47b51e53982a715c83b2c4090dcaec378b7a90e1211a94191eaa4199e16122efa5517d0f5798cafe080dcaec8fd4a0ccfe285112196ed1a0ccf0680dca0c8f11791f10d5f75885a9ec8fd3a0ccfe780dcaecb78a92c8f0040dca0c273528333c71ec94a33cdb767cf3a9fe357d81583409333859dcd6a6b576df397b8f9bc97a7b8f58007e729f70277b9f22e63a6d36e7977b4871077b44f3e09e52f63cd27381c2d72ed229ba9f5e16bf243e46ef4d0847f443e38df883e257f517fb53f1ad31153d542cb07bed387bc7a61deb770cef7076900ff6901e47246c12093d3bbafecb8477f5f40985593ea7f7d6abc560bf7502f8f912bf9df69888c9cdcbe7c9a877d347f6f4f6efb8b5badf24c87f3bd61e8d1f8e5f1bbfbcffd2fef1f8488c0c5d707bef5d8f6df73f59ccf0fe6db1a9788feff7fc2ff1ed12804c6a0600";
  }
});

// src/video/caption-still.ts
var caption_still_exports = {};
__export(caption_still_exports, {
  INTER_FONT_FILE: () => INTER_FONT_FILE,
  bannerInkPx: () => bannerInkPx,
  burnCaptionOnStill: () => burnCaptionOnStill,
  burnCtaBannerOnStill: () => burnCtaBannerOnStill,
  ctaBannerLayout: () => ctaBannerLayout,
  endCardTextColor: () => endCardTextColor,
  interFontSource: () => interFontSource,
  loadInter: () => loadInter,
  renderCaptionOverlayPng: () => renderCaptionOverlayPng,
  renderCtaBannerOnStill: () => renderCtaBannerOnStill,
  renderTextCardPng: () => renderTextCardPng,
  requireInter: () => requireInter,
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
function interFontSource() {
  const dir = (process.env.SOCIAL_FONT_DIR || "").trim();
  return dir ? (0, import_node_path.join)(dir, INTER_FONT_FILE) : "embedded";
}
async function loadInter() {
  const source = interFontSource();
  const hit = interLoaded.get(source);
  if (hit) return hit;
  try {
    let buf;
    if (source === "embedded") {
      const data = await Promise.resolve().then(() => (init_inter_font_data(), inter_font_data_exports));
      buf = (0, import_node_zlib.gunzipSync)(Buffer.from(data.INTER_BOLD_TTF_GZIP_HEX, "hex"));
      if (buf.length !== data.INTER_BOLD_TTF_BYTES || (0, import_node_crypto.createHash)("sha256").update(buf).digest("hex") !== data.INTER_BOLD_TTF_SHA256) return null;
    } else {
      if (!(0, import_node_fs.existsSync)(source)) return null;
      buf = await (0, import_promises.readFile)(source);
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
  const resvg = new import_resvg_js.Resvg(svg, {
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
  const resvg = new import_resvg_js.Resvg(svg, {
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
  return Buffer.from(new import_resvg_js.Resvg(svg, { fitTo: { mode: "width", value: width } }).render().asPng());
}
var import_resvg_js, import_satori, import_node_crypto, import_node_fs, import_promises, import_node_path, import_node_zlib, INTER_FONT_FILE, interLoaded;
var init_caption_still = __esm({
  "src/video/caption-still.ts"() {
    "use strict";
    import_resvg_js = require("@resvg/resvg-js");
    import_satori = __toESM(require("satori"), 1);
    import_node_crypto = require("crypto");
    import_node_fs = require("fs");
    import_promises = require("fs/promises");
    import_node_path = require("path");
    import_node_zlib = require("zlib");
    init_cta();
    init_video_beats();
    INTER_FONT_FILE = "Inter-Bold.ttf";
    interLoaded = /* @__PURE__ */ new Map();
  }
});

// src/video/ffmpeg-path.ts
var ffmpeg_path_exports = {};
__export(ffmpeg_path_exports, {
  ensureFfmpegPath: () => ensureFfmpegPath,
  ffmpegAvailable: () => ffmpegAvailable,
  resolveFfmpegPath: () => resolveFfmpegPath
});
function tryFfmpegStatic(from) {
  try {
    const req = (0, import_node_module.createRequire)(from);
    const staticPath = req("ffmpeg-static");
    if (staticPath && (0, import_node_fs2.existsSync)(
      /*turbopackIgnore: true*/
      staticPath
    )) return staticPath;
    if (staticPath) {
      const pkgDir = (0, import_node_path2.dirname)(req.resolve("ffmpeg-static/package.json"));
      const bin = (0, import_node_path2.join)(pkgDir, process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg");
      if ((0, import_node_fs2.existsSync)(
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
  out.push((0, import_node_path2.join)(cwd, "bin", "ffmpeg"));
  out.push((0, import_node_path2.join)(cwd, "web", "bin", "ffmpeg"));
  out.push((0, import_node_path2.join)(cwd, "frontend", "bin", "ffmpeg"));
  out.push((0, import_node_path2.join)((0, import_node_os.tmpdir)(), "hskrg-ffmpeg"));
  out.push("/usr/bin/ffmpeg", "/usr/local/bin/ffmpeg");
  return out;
}
function resolveFromStaticPackage() {
  const cwd = process.cwd();
  for (const from of [
    (0, import_node_path2.join)(cwd, "package.json"),
    (0, import_node_path2.join)(cwd, "node_modules", "ffmpeg-static", "package.json"),
    (0, import_node_path2.join)(cwd, "web", "package.json"),
    (0, import_node_path2.join)(cwd, "frontend", "package.json")
  ]) {
    const hit = tryFfmpegStatic(from);
    if (hit) return hit;
  }
  return null;
}
function resolveFfmpegPath() {
  for (const path2 of candidatePaths()) {
    if (path2 && (0, import_node_fs2.existsSync)(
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
  const dest = (0, import_node_path2.join)((0, import_node_os.tmpdir)(), "hskrg-ffmpeg");
  if ((0, import_node_fs2.existsSync)(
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
  const binary = (0, import_node_zlib2.gunzipSync)(compressed);
  if (!binary.length) throw new Error("Downloaded ffmpeg binary was empty");
  (0, import_node_fs2.writeFileSync)(dest, binary);
  (0, import_node_fs2.chmodSync)(dest, 493);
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
var import_node_fs2, import_node_module, import_node_os, import_node_path2, import_node_zlib2, FFMPEG_RELEASE, FFMPEG_DOWNLOAD_BASE;
var init_ffmpeg_path = __esm({
  "src/video/ffmpeg-path.ts"() {
    "use strict";
    import_node_fs2 = require("fs");
    import_node_module = require("module");
    import_node_os = require("os");
    import_node_path2 = require("path");
    import_node_zlib2 = require("zlib");
    FFMPEG_RELEASE = "b6.1.1";
    FFMPEG_DOWNLOAD_BASE = "https://github.com/eugeneware/ffmpeg-static/releases/download";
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
      const req = (0, import_node_module3.createRequire)(import_node_path7.default.join(process.cwd(), "package.json"));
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
var import_node_module3, import_node_path7, DEFAULT_USD, IMAGE_USD, TEXT_USD, ELEVENLABS_USD_PER_CHAR, memory, poolPromise, tableReady;
var init_spend_cap = __esm({
  "src/ai/spend-cap.ts"() {
    "use strict";
    import_node_module3 = require("module");
    import_node_path7 = __toESM(require("path"), 1);
    DEFAULT_USD = 50;
    IMAGE_USD = 0.04;
    TEXT_USD = 0.01;
    ELEVENLABS_USD_PER_CHAR = 3e-4;
    memory = /* @__PURE__ */ new Map();
    poolPromise = null;
    tableReady = null;
  }
});

// src/video-shake-policy.ts
function videoShakeMessage(shake) {
  return `Video looks shaky (frame jitter ${shake.score.toFixed(2)} px, limit ${VIDEO_SHAKE_MAX_PX}). Generate the video again.`;
}
var VIDEO_SHAKE_MAX_PX;
var init_video_shake_policy = __esm({
  "src/video-shake-policy.ts"() {
    "use strict";
    VIDEO_SHAKE_MAX_PX = 0.5;
  }
});

// src/video/shake.ts
function sad(a, b, w, h2, dx, dy) {
  let sum = 0;
  let n = 0;
  const m = SEARCH + 1;
  for (let y = m; y < h2 - m; y += STRIDE) {
    const ra = y * w;
    const rb = (y + dy) * w + dx;
    for (let x = m; x < w - m; x += STRIDE) {
      const d2 = a[ra + x] - b[rb + x];
      sum += d2 * d2;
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
    const child = (0, import_node_child_process6.spawn)(ffmpegPath, args, { signal });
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
  const dir = await (0, import_promises9.mkdtemp)((0, import_node_path10.join)((0, import_node_os7.tmpdir)(), "shake-"));
  try {
    const file = (0, import_node_path10.join)(dir, "in.mp4");
    await (0, import_promises9.writeFile)(file, bytes);
    return await measureVideoShake(file, opts);
  } finally {
    await (0, import_promises9.rm)(dir, { recursive: true, force: true });
  }
}
var import_node_child_process6, import_promises9, import_node_os7, import_node_path10, SEARCH, STRIDE, SMOOTH, CUT_SAD;
var init_shake = __esm({
  "src/video/shake.ts"() {
    "use strict";
    import_node_child_process6 = require("child_process");
    import_promises9 = require("fs/promises");
    import_node_os7 = require("os");
    import_node_path10 = require("path");
    init_video_shake_policy();
    init_video_shake_policy();
    SEARCH = 3;
    STRIDE = 2;
    SMOOTH = 4;
    CUT_SAD = 625;
  }
});

// src/video/index.ts
var video_exports = {};
__export(video_exports, {
  AF_PANEL_MAX_UPSCALE: () => AF_PANEL_MAX_UPSCALE,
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
  LONG_SCRIPT_WORDS: () => LONG_SCRIPT_WORDS,
  LONG_TARGET_SECONDS: () => LONG_TARGET_SECONDS,
  MAX_PANEL_UPSCALE: () => MAX_PANEL_UPSCALE,
  MIN_TEXT_PX_AT_1080: () => MIN_TEXT_PX_AT_1080,
  NATURAL_WORDS_PER_SECOND: () => NATURAL_WORDS_PER_SECOND,
  OVERNIGHT_VIDEO_MAX_FAILURES: () => OVERNIGHT_VIDEO_MAX_FAILURES,
  PACE_CONTENT_BANDS: () => PACE_CONTENT_BANDS,
  PACE_FORMAT_BANDS: () => PACE_FORMAT_BANDS,
  PACE_HOOK_MAX_WPS: () => PACE_HOOK_MAX_WPS,
  PACE_HOOK_SECONDS: () => PACE_HOOK_SECONDS,
  PANEL_TARGET_TEXT_PX_AT_1080: () => PANEL_TARGET_TEXT_PX_AT_1080,
  ROB_ARCHIVE_VOICE_FILENAME: () => ROB_ARCHIVE_VOICE_FILENAME,
  ROB_ARCHIVE_VOICE_ID: () => ROB_ARCHIVE_VOICE_ID,
  ROB_HSKRG_VOICE_ID: () => ROB_HSKRG_VOICE_ID,
  ROB_LOCAL_VOICE_ID: () => ROB_LOCAL_VOICE_ID,
  SHORT_MAX_SECONDS: () => SHORT_MAX_SECONDS,
  SHORT_MAX_WORDS_PER_SECOND: () => SHORT_MAX_WORDS_PER_SECOND,
  SHORT_MIN_CONTENT_SHARE: () => SHORT_MIN_CONTENT_SHARE,
  SHORT_MIN_SCENE_SECONDS: () => SHORT_MIN_SCENE_SECONDS,
  SHORT_MIN_SECONDS: () => SHORT_MIN_SECONDS,
  SHORT_SCRIPT_HOW_TO_PASS: () => SHORT_SCRIPT_HOW_TO_PASS,
  SHORT_SCRIPT_RETRY_STEPS: () => SHORT_SCRIPT_RETRY_STEPS,
  SHORT_SCRIPT_WORDS: () => SHORT_SCRIPT_WORDS,
  SHORT_TARGET_SECONDS: () => SHORT_TARGET_SECONDS,
  SHORT_VOICE_CHARS: () => SHORT_VOICE_CHARS,
  SOCIAL_BODY_SECONDS: () => SOCIAL_BODY_SECONDS,
  SOCIAL_CONTENT_TYPES: () => SOCIAL_CONTENT_TYPES,
  SOCIAL_CTA_END_SECONDS: () => SOCIAL_CTA_END_SECONDS,
  SOCIAL_HOOK_SECONDS: () => SOCIAL_HOOK_SECONDS,
  SOCIAL_RENDER_AUDIO_MIX: () => SOCIAL_RENDER_AUDIO_MIX,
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
  VOICE_BACKFILL_TAIL_SECONDS: () => VOICE_BACKFILL_TAIL_SECONDS,
  applyVerticalLegibility: () => applyVerticalLegibility,
  approvedVideoKey: () => approvedVideoKey,
  assembleBeatSheetVideo: () => assembleBeatSheetVideo,
  assembleVerticalVideo: () => assembleVerticalVideo,
  assertRenderedDurationBand: () => assertRenderedDurationBand,
  assertShortsPreRender: () => assertShortsPreRender,
  assignBeatTimestamps: () => assignBeatTimestamps,
  atempoChain: () => atempoChain,
  backfillVoiceRecording: () => backfillVoiceRecording,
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
  classifyRenderAudio: () => classifyRenderAudio,
  clearOvernightGenerateFailures: () => clearOvernightGenerateFailures,
  coalesceIdenticalImageScenes: () => coalesceIdenticalImageScenes,
  conformVideo: () => conformVideo,
  containCropPanel: () => containCropPanel,
  contentTypeOfMeta: () => contentTypeOfMeta,
  countScriptWords: () => countScriptWords,
  coverCropPanel: () => coverCropPanel,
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
  extractVoiceTrack: () => extractVoiceTrack,
  ffmpegAvailable: () => ffmpegAvailable,
  finishRenderOutput: () => finishRenderOutput,
  focusTransformForBox: () => focusTransformForBox,
  frameOverUpscaledScenes: () => frameOverUpscaledScenes,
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
  longScriptGateFor: () => longScriptGateFor,
  longScriptRetrySteps: () => longScriptRetrySteps,
  markSocialVideoGenerating: () => markSocialVideoGenerating,
  measureSmallText: () => measureSmallText,
  measureVideoShake: () => measureVideoShake,
  measureVideoShakeBytes: () => measureVideoShakeBytes,
  motionSupersample: () => motionSupersample,
  moveDroppedTime: () => moveDroppedTime,
  moveVideoToApprovedPrefix: () => moveVideoToApprovedPrefix,
  naturalVoiceRate: () => naturalVoiceRate,
  normalizeSceneDurationsToVoiceover: () => normalizeSceneDurationsToVoiceover,
  outputScaleArgs: () => outputScaleArgs,
  overnightGenerateExhausted: () => overnightGenerateExhausted,
  overnightGenerateFailureCount: () => overnightGenerateFailureCount,
  paceOverLimitText: () => paceOverLimitText,
  padScenesToDuration: () => padScenesToDuration,
  panelCropPanel: () => panelCropPanel,
  panelFitWidth: () => panelFitWidth,
  parseFfmpegVideoSize: () => parseFfmpegVideoSize,
  parseRenderAudioProbe: () => parseRenderAudioProbe,
  parseVideoSize: () => parseVideoSize,
  pavilionStaffUiSource: () => pavilionStaffUiSource,
  placementScale: () => placementScale,
  planVerticalSource: () => planVerticalSource,
  planVideoBeats: () => planVideoBeats,
  polishVoiceoverAudio: () => polishVoiceoverAudio,
  postNeedsVideoGenerate: () => postNeedsVideoGenerate,
  postPaceBand: () => postPaceBand,
  posterFrameHash: () => posterFrameHash,
  postersAreUnique: () => postersAreUnique,
  postsNeedingOvernightVideoGenerate: () => postsNeedingOvernightVideoGenerate,
  postsNeedingVideoGenerate: () => postsNeedingVideoGenerate,
  probeMediaDurationSeconds: () => probeMediaDurationSeconds,
  probeRenderAudio: () => probeRenderAudio,
  probeSceneSize: () => probeSceneSize,
  readGrayFrame: () => readGrayFrame,
  readVoiceRecording: () => readVoiceRecording,
  recordOvernightGenerateFailure: () => recordOvernightGenerateFailure,
  recordedAudioMime: () => recordedAudioMime,
  renderCaptionOverlayPng: () => renderCaptionOverlayPng,
  renderFeatureSummary: () => renderFeatureSummary,
  renderSocialVideo: () => renderSocialVideo,
  renderSocialVideoOnce: () => renderSocialVideoOnce,
  renderStampMeta: () => renderStampMeta,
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
  sceneCropPanel: () => sceneCropPanel,
  scriptWordTarget: () => scriptWordTarget,
  shakeFromGrayFrames: () => shakeFromGrayFrames,
  shakeFromShifts: () => shakeFromShifts,
  shortLegibilityFacts: () => shortLegibilityFacts,
  shortLegibilityProblem: () => shortLegibilityProblem,
  shortOfferLabel: () => shortOfferLabel,
  shortPaceVerdict: () => shortPaceVerdict,
  shortScriptFits: () => shortScriptFits,
  shortScriptGate: () => shortScriptGate,
  shortScriptGateFor: () => shortScriptGateFor,
  shouldOvernightFillVideoSlots: () => shouldOvernightFillVideoSlots,
  snapPanelToTextGaps: () => snapPanelToTextGaps,
  socialContentTypeOf: () => socialContentTypeOf,
  socialVideoDurationIssue: () => socialVideoDurationIssue,
  socialVideoRenderHash: () => socialVideoRenderHash,
  splitCopyLines: () => splitCopyLines,
  splitVoiceoverPhrases: () => splitVoiceoverPhrases,
  spokenClauseForBeat: () => spokenClauseForBeat,
  spokenVoiceoverText: () => spokenVoiceoverText,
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
  trailingSilenceStart: () => trailingSilenceStart,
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
  voicePaceBand: () => voicePaceBand,
  voicePaceHookMax: () => voicePaceHookMax,
  voicePaceVerdict: () => voicePaceVerdict,
  voiceScriptHash: () => voiceScriptHash,
  voiceoverAudioFor: () => voiceoverAudioFor,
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
var PACE_FORMAT_BANDS = {
  /** Shorts, Reels, TikTok. */
  short: { min: 2.5, max: 3 },
  /** YouTube long-form, podcast. */
  long: { min: 2.2, max: 2.6 }
};
var PACE_CONTENT_BANDS = {
  /** Entertainment, story, fast hooks. */
  fast: { min: 2.8, max: 3.2 },
  /** Tutorial, how-to, product review, UGC demo. */
  instructional: { min: 2.4, max: 2.7 },
  /** Deep dive, education, finance / health, personal advice. */
  considered: { min: 2, max: 2.4 }
};
var SOCIAL_CONTENT_TYPES = {
  entertainment: "fast",
  story: "fast",
  "fast-hook": "fast",
  tutorial: "instructional",
  "how-to": "instructional",
  "product-review": "instructional",
  "ugc-demo": "instructional",
  "deep-dive": "considered",
  education: "considered",
  "finance-health": "considered",
  "personal-advice": "considered"
};
var PACE_HOOK_MAX_WPS = 3;
var PACE_HOOK_SECONDS = 5;
function socialContentTypeOf(v) {
  var _a;
  const k = String(v != null ? v : "").trim().toLowerCase().replace(/[\s_/]+/g, "-");
  if (!k) return null;
  if (Object.prototype.hasOwnProperty.call(SOCIAL_CONTENT_TYPES, k)) return k;
  const alias = { howto: "how-to", ugc: "ugc-demo", deepdive: "deep-dive", finance: "finance-health", health: "finance-health", "finance-and-health": "finance-health", advice: "personal-advice", "fast-hooks": "fast-hook", review: "product-review" };
  return (_a = alias[k]) != null ? _a : null;
}
function voicePaceBand(input) {
  const type = socialContentTypeOf(input.contentType);
  if (type) {
    const group = SOCIAL_CONTENT_TYPES[type];
    return __spreadProps(__spreadValues({}, PACE_CONTENT_BANDS[group]), { source: `${type} content band` });
  }
  return __spreadProps(__spreadValues({}, PACE_FORMAT_BANDS[input.form]), { source: input.form === "short" ? "short-form band (no content type stored on the post)" : "long-form band (no content type stored on the post)" });
}
function contentTypeOfMeta(meta) {
  var _a;
  const m = meta || {};
  const post = m.post && typeof m.post === "object" ? m.post : {};
  return (_a = socialContentTypeOf(post.contentType)) != null ? _a : socialContentTypeOf(m.contentType);
}
function postPaceBand(input) {
  var _a;
  return voicePaceBand({ form: input.form, contentType: (_a = socialContentTypeOf(input.contentType)) != null ? _a : contentTypeOfMeta(input.meta) });
}
function voicePaceHookMax(band) {
  return Math.max(PACE_HOOK_MAX_WPS, band.max);
}
var LONG_SCRIPT_WORDS = { min: 140, max: 220 };
var LONG_TARGET_SECONDS = { min: 60, max: 90 };
function scriptWordTarget(input) {
  const band = voicePaceBand(input);
  const targetWps = Math.round((band.min + band.max) / 2 * 100) / 100;
  const secs = input.form === "short" ? SHORT_TARGET_SECONDS : LONG_TARGET_SECONDS;
  const hard = input.form === "short" ? SHORT_SCRIPT_WORDS : LONG_SCRIPT_WORDS;
  const clamp2 = (n) => Math.max(hard.min, Math.min(hard.max, n));
  const min = clamp2(Math.round(secs.min * targetWps));
  const max = Math.max(min, clamp2(Math.round(secs.max * targetWps)));
  return { min, max, aim: Math.round((min + max) / 2), targetWps, band };
}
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
function shortScriptGateFor(script, target) {
  const gate = shortScriptGate(script);
  if (!target || !gate.ok) return gate;
  if (gate.words >= target.min && gate.words <= target.max) return gate;
  const needs = gate.words < target.min ? "lengthen" : "shorten";
  const why = `The script is ${gate.words} words; this post's pace band${target.source ? ` (${target.source})` : ""} targets ${target.min} to ${target.max}.`;
  return __spreadProps(__spreadValues({}, gate), { ok: false, needs, problems: [why], howToPass: `${SHORT_SCRIPT_HOW_TO_PASS} Write it to ${target.min} to ${target.max} words for this post's pace band.` });
}
function longScriptGateFor(script, target) {
  const text = String(script || "").trim();
  const words = countScriptWords(text);
  const t = target && target.min > 0 ? target : (() => {
    const d2 = scriptWordTarget({ form: "long" });
    return { min: d2.min, max: d2.max, source: d2.band.source };
  })();
  const estimatedSeconds = estimateSpokenSeconds(words);
  const howToPass = `A long-form voiceover is ${t.min} to ${t.max} spoken words for this post's content type${t.source ? ` (${t.source})` : ""} (${LONG_TARGET_SECONDS.min} to ${LONG_TARGET_SECONDS.max} seconds at a natural pace). Write it to that range, then make the video again. It is never re-timed.`;
  if (words >= t.min && words <= t.max) return { ok: true, words, chars: text.length, estimatedSeconds, needs: null, problems: [], howToPass };
  const needs = words < t.min ? "lengthen" : "shorten";
  const problems = [`Long-form voiceover is too ${needs === "lengthen" ? "short" : "long"}: ${words} words; this post's range is ${t.min} to ${t.max}.`];
  return { ok: false, words, chars: text.length, estimatedSeconds, needs, problems, howToPass };
}
function longScriptRetrySteps(target, needs) {
  return [
    { step: 1, label: `${needs === "shorten" ? "Rewrite the narration shorter" : "Expand the narration"} to ${target.min} to ${target.max} words (same facts)`, mode: needs === "shorten" ? "fresh-angle" : "lengthen", minWords: target.min, maxWords: target.max },
    { step: 2, label: `Rewrite the narration from a fresh angle at ${target.min} to ${target.max} words`, mode: "fresh-angle", minWords: target.min, maxWords: target.max }
  ];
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
var round = (n, d2 = 2) => Math.round(n * 10 ** d2) / 10 ** d2;
function paceOverLimitText(wps, limit = PACE_FORMAT_BANDS.short.max) {
  for (let d2 = 2; d2 <= 4; d2++) {
    const text = wps.toFixed(d2);
    if (Number(text) > limit) return { text, value: Number(text) };
  }
  return { text: `just over ${limit}`, value: Math.ceil(wps * 1e4) / 1e4 };
}
function shortPaceVerdict(input, band = PACE_FORMAT_BANDS.short) {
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
    const max = band.max;
    const ok = wps <= max;
    const over = ok ? null : paceOverLimitText(wps, max);
    out.pace = {
      ok,
      measured: over ? over.value : Math.min(round(wps), max),
      limit: max,
      reason: over ? `The voice speaks ${words} words in ${spoken.toFixed(2)}s (${over.text} words a second); the limit is ${max}.` : "OK"
    };
  }
  if (scene != null) {
    const ok = scene >= SHORT_MIN_SCENE_SECONDS;
    out.scene = { ok, measured: round(scene), limit: SHORT_MIN_SCENE_SECONDS, reason: ok ? "OK" : `A scene lasts only ${scene.toFixed(2)}s; every scene stays on screen ${SHORT_MIN_SCENE_SECONDS}s or more.` };
  }
  return out;
}
var pos = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null;
function voicePaceVerdict(input, band) {
  const limit = `${band.min} to ${band.max} words a second (${band.source})`;
  const hookW = pos(input.hookWords);
  const hookS = pos(input.hookSec);
  const bodyW = pos(input.bodyWords);
  const bodyS = pos(input.bodySec);
  const split = Boolean(hookW && hookS && bodyW && bodyS);
  const words = split ? bodyW : pos(input.words);
  const secs = split ? bodyS : pos(input.spokenSec);
  if (!words || !secs) return null;
  const raw = words / secs;
  const wps = round(raw, 3);
  const base = { measured: wps, limit, band, split };
  if (split) {
    const hookRaw = hookW / hookS;
    const hookWps = round(hookRaw, 3);
    const hookMax = voicePaceHookMax(band);
    if (hookRaw > hookMax) {
      return __spreadProps(__spreadValues({}, base), { ok: false, miss: "fast", part: "hook", reason: `The hook speaks ${hookW} words in ${hookS.toFixed(2)}s (${hookWps} words a second); a hook may run up to ${hookMax}.` });
    }
  }
  const what = split ? "The body" : "The voice";
  if (raw > band.max) return __spreadProps(__spreadValues({}, base), { ok: false, miss: "fast", part: "body", reason: `${what} speaks ${words} words in ${secs.toFixed(2)}s (${wps} words a second); the band is ${limit}: too fast.` });
  if (raw < band.min && !input.spoken && !split) {
    return __spreadProps(__spreadValues({}, base), { ok: false, miss: "slow", part: "body", unmeasured: true, reason: `The voiceover runs ${words} words in ${secs.toFixed(2)}s of audio (${wps} words a second, pauses included), under the ${band.min} floor; the spoken rate (pauses over 0.6 s excluded) was not measured, so too slow cannot be told from long pauses.` });
  }
  if (raw < band.min) return __spreadProps(__spreadValues({}, base), { ok: false, miss: "slow", part: "body", reason: `${what} speaks ${words} words in ${secs.toFixed(2)}s (${wps} words a second); the band is ${limit}: too slow.` });
  return __spreadProps(__spreadValues({}, base), { ok: true, miss: null, part: null, reason: "OK" });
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
function shortScriptFits(script, step2) {
  var _a;
  const w = countScriptWords(script);
  const min = Math.max(SHORT_SCRIPT_WORDS.min, (_a = step2 == null ? void 0 : step2.minWords) != null ? _a : SHORT_SCRIPT_WORDS.min);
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
var import_promises3 = require("fs/promises");
var import_node_path4 = require("path");
var import_node_os3 = require("os");
var import_node_crypto3 = require("crypto");
var import_node_child_process2 = require("child_process");
init_caption_still();
init_ffmpeg_path();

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
    // 720p vertical composing keeps FFmpeg + caption stills under Render starter/standard RAM.
    width: 720,
    height: 1280,
    // PLAT-933: delivered at 1080x1920 (AF standard) by one final single-thread scale pass.
    outputWidth: 1080,
    outputHeight: 1920,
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
    outputWidth: 1280,
    outputHeight: 720,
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
var import_promises2 = require("fs/promises");
var import_node_path3 = require("path");
var import_node_os2 = require("os");
var import_node_crypto2 = require("crypto");
var import_node_child_process = require("child_process");
init_caption_still();
init_ffmpeg_path();

// ../preflight/dist/index.js
var K = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var imageDirective = (set) => ({ kind: "image", set });
var IMAGE_DIRECTIVE = {
  addCaption: imageDirective({ addCaption: true }),
  refitAddCaption: imageDirective({ refit: "canvas", addCaption: true }),
  generateAddCaption: imageDirective({ source: "generate", addCaption: true }),
  refitFramed: imageDirective({ refit: "framed" }),
  gallery: imageDirective({ source: "gallery" }),
  generateExact: imageDirective({ source: "generate", exactSize: true }),
  refitCanvas: imageDirective({ refit: "canvas" }),
  galleryExact: imageDirective({ source: "gallery", exactSize: true }),
  galleryReplace: imageDirective({ source: "gallery", replace: "unconfirmed" }),
  generateReplace: imageDirective({ source: "generate", exactSize: true, replace: "unconfirmed" }),
  dropUnconfirmed: imageDirective({ drop: "unconfirmed" })
};
var step = (label, directives, blocker) => ({ label, directives, blocker });
var IMAGE_CAPTION_LADDER = [
  step("Add the caption band to the image (alt text from the nearest heading on a blog or newsletter picture)", [IMAGE_DIRECTIVE.addCaption], "missing-generator-option"),
  step("Refit the image to the canvas, then add the caption", [IMAGE_DIRECTIVE.refitAddCaption], "missing-generator-option"),
  step("Make a new image with the caption", [IMAGE_DIRECTIVE.generateAddCaption], "missing-generator-option")
];
var IMAGE_FRAMED_LADDER = [
  step("Refit to the platform canvas, framed", [IMAGE_DIRECTIVE.refitFramed], "source-material"),
  step("Pick another gallery image", [IMAGE_DIRECTIVE.gallery], "missing-asset"),
  step("Make a new image at the exact channel size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
];
var IMAGE_SIZE_LADDER = [
  step("Refit the media to the channel canvas", [IMAGE_DIRECTIVE.refitCanvas], "source-material"),
  step("Pick another gallery image at the channel size", [IMAGE_DIRECTIVE.galleryExact], "missing-asset"),
  step("Make a new image at the exact size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
];
var IMAGE_GALLERY_LADDER = [
  step("Swap the image for a confirmed pick from the brand gallery", [IMAGE_DIRECTIVE.galleryReplace], "missing-asset"),
  step("Make a new image at the exact size (Staff-made images are confirmed)", [IMAGE_DIRECTIVE.generateReplace], "missing-generator-option"),
  step("Drop the unconfirmed image so a person picks one", [IMAGE_DIRECTIVE.dropUnconfirmed], "missing-asset")
];
var d = (kind, set) => ({ kind, set });
var WRITING_DIRECTIVE = {
  footer: d("email", { repair: "footer" }),
  headers: d("email", { repair: "unsubscribe-headers" }),
  rebuild: d("email", { repair: "rebuild-footer" }),
  refreshSettings: d("email", { refresh: "settings" }),
  refreshSender: d("email", { refresh: "sender" }),
  senderCompany: d("email", { senderFallback: "company" }),
  refreshSuppression: d("publish", { refresh: "suppression" }),
  skipRecipient: d("publish", { skipRecipient: true }),
  stopRecipient: d("publish", { stopRecipient: true }),
  holdSettings: d("publish", { hold: "settings" }),
  unlink: d("link", { repair: "unlink-gone" }),
  rewrite: (target) => d("text", { repair: "rewrite", target }),
  regenerate: d("text", { repair: "regenerate", strict: true }),
  drop: (target) => d("text", { repair: "drop-sentences", target }),
  dashes: d("text", { repair: "dashes" }),
  firstPerson: d("text", { repair: "first-person-singular" }),
  mergeFallbacks: d("text", { repair: "merge-fallbacks" }),
  opener: d("text", { repair: "opener" }),
  placeholderValues: d("text", { repair: "placeholder-values" }),
  doubledWords: d("text", { repair: "doubled-words" }),
  signOff: d("text", { repair: "sign-off" }),
  subjectLength: d("text", { repair: "subject-length" })
};
var AF_MAX_UPSCALE_RATIO = 1.75;
var STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);

// src/video/render-facts.ts
var AF_PANEL_MAX_UPSCALE = AF_MAX_UPSCALE_RATIO - 0.01;
function panelFitWidth(cropW, frameW, outScale = 1) {
  const out = outScale > 0 ? outScale : 1;
  const cap = Math.floor(AF_PANEL_MAX_UPSCALE * Math.max(2, cropW) / out / 2) * 2;
  return Math.max(2, Math.min(frameW, cap));
}
var r2 = (n) => Math.max(1, Math.round(n));
function coverCropPanel(src, frame, opts = {}) {
  const z = opts.zoom && opts.zoom > 0 ? opts.zoom : 1;
  const out = opts.outScale && opts.outScale > 0 ? opts.outScale : 1;
  const s = Math.max(frame.width * z / src.width, frame.height * z / src.height);
  return __spreadValues({ srcW: r2(frame.width / s), srcH: r2(frame.height / s), slotW: r2(frame.width * out), slotH: r2(frame.height * out) }, opts.label ? { label: opts.label } : {});
}
function containCropPanel(src, frame, opts = {}) {
  const z = opts.zoom && opts.zoom > 0 ? opts.zoom : 1;
  const out = opts.outScale && opts.outScale > 0 ? opts.outScale : 1;
  const s = Math.min(frame.width / src.width, frame.height / src.height) * z;
  return __spreadValues({ srcW: r2(src.width / z), srcH: r2(src.height / z), slotW: r2(src.width * s * out), slotH: r2(src.height * s * out) }, opts.label ? { label: opts.label } : {});
}
function panelCropPanel(crop, frame, opts = {}) {
  const out = opts.outScale && opts.outScale > 0 ? opts.outScale : 1;
  const fgW = panelFitWidth(crop.w, frame.width, out);
  const fgH = Math.min(frame.height, crop.h * fgW / crop.w);
  const srcH = Math.min(crop.h, frame.height * crop.w / fgW);
  return __spreadValues({ srcW: r2(crop.w), srcH: r2(srcH), slotW: r2(fgW * out), slotH: r2(fgH * out) }, opts.label ? { label: opts.label } : {});
}
function sceneCropPanel(scene, src, opts) {
  var _a;
  const frame = { width: opts.width, height: opts.height };
  const common = { outScale: opts.outScale, label: opts.label };
  if (scene.crop && opts.isVertical) return panelCropPanel(scene.crop, frame, common);
  if (!src || !(src.width > 0) || !(src.height > 0)) return null;
  const mode = ((_a = opts.motion) == null ? void 0 : _a.mode) || "kenburns";
  if (scene.type === "image") {
    const trimmed = opts.isVertical && src.width > src.height ? { width: src.width * (1 - UI_GUTTER_FRACTION * 2), height: src.height } : src;
    if (mode === "static") return containCropPanel(trimmed, frame, common);
    return coverCropPanel(trimmed, frame, __spreadProps(__spreadValues({}, common), { zoom: mode === "kenburns" ? UI_STILL_ZOOM_END : 1 }));
  }
  if (scene.fit === "contain") return containCropPanel(src, frame, __spreadProps(__spreadValues({}, common), { zoom: mode === "kenburns" ? UI_STILL_ZOOM_END : 1 }));
  if (opts.isVertical && opts.boxblur) {
    const s = opts.width / src.width;
    const out = opts.outScale && opts.outScale > 0 ? opts.outScale : 1;
    const srcH = Math.min(src.height, opts.height / s);
    return __spreadValues({ srcW: r2(src.width), srcH: r2(srcH), slotW: r2(opts.width * out), slotH: r2(srcH * s * out) }, opts.label ? { label: opts.label } : {});
  }
  return containCropPanel(src, frame, common);
}
function renderFeatureSummary(input) {
  const ordered = ["voiceover", "end-card"];
  const applied = [...input.hasAudio ? ["voiceover"] : [], ...input.endCard ? ["end-card"] : []];
  return { featuresOrdered: ordered, featuresApplied: applied, featuresNotApplied: ordered.filter((f) => !applied.includes(f)), manifestPresent: true };
}
var SHORT_MIN_CONTENT_SHARE = 0.5;
function withEndCardText(f, endCardTextPx, planned = endCardTextPx != null) {
  if (endCardTextPx == null) return __spreadValues(__spreadProps(__spreadValues({}, f), { endCardTextPx: null }), planned ? { endCardDrawn: false } : {});
  return __spreadProps(__spreadValues({}, f), { endCardTextPx, endCardDrawn: true, minTextPx: f.minTextPx == null ? endCardTextPx : Math.min(f.minTextPx, endCardTextPx) });
}
function shortLegibilityFacts(scenes, rows) {
  const dropped = new Set(rows.filter((r) => r.plan === "drop").map((r) => r.index));
  const total = scenes.reduce((n, s) => n + Math.max(0, s.duration), 0);
  const content = scenes.map((s, i) => ({ s, i })).filter(({ s }) => !s.isTitle);
  const kept = content.filter(({ i }) => !dropped.has(i));
  const contentSeconds = Math.round(kept.reduce((n, { s }) => n + Math.max(0, s.duration), 0) * 100) / 100;
  const texts = rows.filter((r) => r.plan !== "drop" && typeof r.textPx === "number" && Number.isFinite(r.textPx)).map((r) => r.textPx);
  return {
    scenes: content.length,
    dropped: content.filter(({ i }) => dropped.has(i)).length,
    contentSeconds,
    contentShare: total > 0 ? Math.round(contentSeconds / total * 1e3) / 1e3 : 0,
    minTextPx: texts.length ? Math.min(...texts) : null
  };
}
function shortLegibilityProblem(f, minTextPx) {
  if (f.scenes > 0 && f.contentSeconds <= 0) return `every content scene (${f.scenes}) was dropped as unreadable in 9:16; only the title card would be left`;
  if (f.scenes > 0 && f.contentShare < SHORT_MIN_CONTENT_SHARE) return `only ${f.contentSeconds} s (${Math.round(f.contentShare * 100)}%) of the Short is its own content after ${f.dropped} unreadable scene(s) were dropped; at least ${Math.round(SHORT_MIN_CONTENT_SHARE * 100)}% is needed`;
  if (f.endCardDrawn === false) return "the end card's CTA text was not drawn (its font could not be loaded), so the Short ends on a card with no call to action";
  if (f.minTextPx != null && f.minTextPx < minTextPx) return `a kept scene draws its text at ${f.minTextPx}px on the 1080x1920 frame (needs ${minTextPx}px)`;
  return null;
}

// src/video/legibility.ts
var MIN_TEXT_PX_AT_1080 = 24;
var PANEL_TARGET_TEXT_PX_AT_1080 = 28;
var UI_BODY_TEXT_CSS_PX = 14;
var MAX_PANEL_UPSCALE = 2.6;
var LEGIBILITY_FRAME = { width: 1080, height: 1920 };
var SHORT_LAYOUT = SOCIAL_VIDEO_LAYOUTS["9:16"];
var SHORT_OUT_SCALE = SHORT_LAYOUT.outputWidth / SHORT_LAYOUT.width;
function panelDrawnScale(cropW) {
  const w = Math.max(2, cropW);
  return panelFitWidth(w, SHORT_LAYOUT.width, SHORT_OUT_SCALE) * SHORT_OUT_SCALE / w;
}
function panelTextPx(fontPx, cropW) {
  return round1(fontPx * panelDrawnScale(cropW));
}
var PANEL_FULL_WIDTH_MIN_CROP = (() => {
  let w = Math.ceil(SHORT_LAYOUT.outputWidth / AF_PANEL_MAX_UPSCALE / 2) * 2;
  while (panelFitWidth(w, SHORT_LAYOUT.width, SHORT_OUT_SCALE) < SHORT_LAYOUT.width) w += 2;
  return w;
})();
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
  const w = Math.min(width, Math.max(LEGIBILITY_FRAME.width * srcText / PANEL_TARGET_TEXT_PX_AT_1080, PANEL_FULL_WIDTH_MIN_CROP));
  const h2 = Math.min(height, w / aspect);
  const textPx = panelTextPx(srcText, Math.floor(w / 2) * 2);
  const upscale = panelDrawnScale(Math.floor(w / 2) * 2);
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
  var _a, _b;
  const index = "colPrefix" in frame ? frame : buildEdgeIndex(frame);
  const W = index.width;
  const H = index.height;
  const aspect = LEGIBILITY_FRAME.width / LEGIBILITY_FRAME.height;
  const srcText = UI_BODY_TEXT_CSS_PX * plan.pixelRatio;
  const measured = opts.measured || null;
  const wMax = Math.min(
    (_a = opts.maxWidth) != null ? _a : Number.POSITIVE_INFINITY,
    measured ? Math.min(W, measured.readableWidth) : Math.min(W, LEGIBILITY_FRAME.width * srcText / MIN_TEXT_PX_AT_1080)
  );
  const wTarget = measured ? W <= wMax ? W : Math.min(wMax, measured.readableWidth * (MIN_TEXT_PX_AT_1080 / PANEL_TARGET_TEXT_PX_AT_1080)) : plan.crop.w;
  const wMin = Math.min(wMax, W, PANEL_FULL_WIDTH_MIN_CROP);
  const reach = Math.round(W * ((_b = opts.searchFraction) != null ? _b : 0.15));
  const cx = plan.crop.x;
  const bandX0 = Math.max(0, cx - reach);
  const bandX1 = Math.min(W, cx + reach + Math.ceil(wMax));
  const cuts = blankCuts(index, bandX0, bandX1, Math.round((measured ? measured.fontPx : srcText) * 1.1));
  const gap = wordGapPx(measured ? measured.fontPx : srcText);
  const start = textClippedAtEdges(index, plan.crop, gap, measured == null ? void 0 : measured.fontPx);
  let best = { crop: plan.crop, score: Number.POSITIVE_INFINITY, clip: __spreadProps(__spreadValues({}, start), { clipped: true }) };
  for (let w = Math.min(Math.ceil(wMin / 4) * 4, Math.floor(wMax / 2) * 2); w <= wMax; w += 4) {
    const full = Math.min(w / aspect, H);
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
  const textPx = panelTextPx(measured ? measured.fontPx : srcText, crop.w);
  const moved = crop.x !== plan.crop.x || crop.w !== plan.crop.w || crop.y !== plan.crop.y || crop.h !== plan.crop.h;
  return { crop, textPx, clip: best.clip, moved };
}
var TEXT_RUN_TO_FONT = 1;
var TEXT_ROW_MIN_EDGES = 6;
function textLineRuns(index, x0, x1, y0 = 0, y1 = index.height, maxRun = 60) {
  const { width: W, rowPrefix } = index;
  const runs = [];
  let start = -1;
  for (let y = y0; y <= y1; y++) {
    const on = y < y1 && rowPrefix[y * (W + 1) + x1] - rowPrefix[y * (W + 1) + x0] >= TEXT_ROW_MIN_EDGES;
    if (on && start < 0) start = y;
    if (!on && start >= 0) {
      const h2 = y - start;
      if (h2 >= 5 && h2 <= maxRun) runs.push(h2);
      start = -1;
    }
  }
  return runs.sort((a, b) => a - b);
}
function measureSmallText(index, x0 = 0, x1 = index.width, maxRun = 60) {
  const runs = textLineRuns(index, x0, x1, 0, index.height, maxRun);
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
function crispText(index, opts = {}) {
  var _a, _b;
  const { width: W, height: H, rowPrefix } = index;
  const maxRun = (_a = opts.maxRun) != null ? _a : 60;
  const bands = Math.max(1, (_b = opts.bands) != null ? _b : 4);
  let best = 0;
  let fontPx = null;
  const counted = [];
  for (let b = 0; b <= bands; b++) {
    const x0 = b === bands ? 0 : Math.floor(W * b / bands);
    const x1 = b === bands ? W : Math.floor(W * (b + 1) / bands);
    const edges = (y) => rowPrefix[y * (W + 1) + x1] - rowPrefix[y * (W + 1) + x0];
    const heights = [];
    let start = -1;
    let peak = 0;
    for (let y = 0; y <= H; y++) {
      const e = y < H ? edges(y) : 0;
      const on = e >= TEXT_ROW_MIN_EDGES;
      if (on && start < 0) start = y, peak = 0;
      if (on) peak = Math.max(peak, e);
      if (!on && start >= 0) {
        const h2 = y - start;
        const limit = Math.max(EDGE_CLIP_MAX_COLS, Math.floor(peak / 10));
        const clean2 = (yy) => yy < 0 || yy >= H || edges(yy) <= limit;
        if (h2 >= 5 && h2 <= maxRun && clean2(start - 1) && clean2(y)) heights.push(h2);
        start = -1;
      }
    }
    heights.sort((p, q) => p - q);
    for (let i = 0; i < heights.length; ) {
      let j = i;
      while (j + 1 < heights.length && heights[j + 1] <= heights[i] * 1.25) j++;
      const set = heights.slice(i, j + 1);
      if (set.length >= 2) {
        best = Math.max(best, set.length);
        counted.push(...set);
        const median = set[Math.floor((set.length - 1) / 2)];
        fontPx = fontPx == null ? median : Math.min(fontPx, median);
      }
      i = j + 1;
    }
  }
  return { lines: best, heights: counted.sort((p, q) => p - q), fontPx };
}
function measureCrispText(index, opts = {}) {
  const { lines, fontPx: run2 } = crispText(index, opts);
  if (!lines || run2 == null) return null;
  const fontPx = round1(run2 / TEXT_RUN_TO_FONT);
  return { smallRunPx: run2, fontPx, readableWidth: Math.floor(LEGIBILITY_FRAME.width * fontPx / MIN_TEXT_PX_AT_1080), lines };
}
function crispTextRows(index, opts = {}) {
  var _a;
  const { width: W, height: H, rowPrefix } = index;
  const maxRun = (_a = opts.maxRun) != null ? _a : 60;
  const counted = new Set(crispText(index, opts).heights);
  if (!counted.size) return [];
  const edges = (y) => rowPrefix[y * (W + 1) + W] - rowPrefix[y * (W + 1)];
  const out = [];
  let start = -1;
  let peak = 0;
  for (let y = 0; y <= H; y++) {
    const e = y < H ? edges(y) : 0;
    const on = e >= TEXT_ROW_MIN_EDGES;
    if (on && start < 0) start = y, peak = 0;
    if (on) peak = Math.max(peak, e);
    if (!on && start >= 0) {
      const h2 = y - start;
      const limit = Math.max(EDGE_CLIP_MAX_COLS, Math.floor(peak / 10));
      const clean2 = (yy) => yy < 0 || yy >= H || edges(yy) <= limit;
      if (h2 >= 5 && h2 <= maxRun && clean2(start - 1) && clean2(y) && counted.has(h2)) out.push([start, y]);
      start = -1;
    }
  }
  return out;
}

// src/video/assemble.ts
init_caption_still();
var TWO_STILL_ZOOM = { hook: 1.12, body: 1.18, cta: 1 };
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
  var _a, _b, _c, _d, _e, _f, _g, _h;
  void opts.captions;
  void opts.padShortVoiceover;
  const w = (_a = opts.width) != null ? _a : SOCIAL_VIDEO_WIDTH;
  const h2 = (_b = opts.height) != null ? _b : SOCIAL_VIDEO_HEIGHT;
  const cta = opts.ctaEndSeconds && opts.ctaEndSeconds > 0 ? opts.ctaEndSeconds : 0;
  const total = opts.hookSeconds + opts.bodySeconds + cta;
  const vo = opts.voiceoverSeconds != null && Number.isFinite(opts.voiceoverSeconds) ? Math.max(0, opts.voiceoverSeconds) : total;
  const fps = w >= 1280 && h2 <= 720 ? 24 : 30;
  const pan = (idx, seconds, zoom, range = [0, 1]) => {
    const K2 = KEN_BURNS_SUPERSAMPLE;
    const overW = Math.round(w * zoom) * K2;
    const overH = Math.round(h2 * zoom) * K2;
    const dur = Math.max(0.1, seconds);
    return `[${idx}:v]scale=${overW}:${overH}:force_original_aspect_ratio=increase,format=yuv420p,crop=${w * K2}:${h2 * K2}:x='max(0\\,min(iw-ow\\,(iw-ow)*(${range[0]}+${(range[1] - range[0]).toFixed(4)}*t/${dur})))':y='(ih-oh)/2',scale=${w}:${h2}:flags=area,setsar=1,fps=${fps},trim=duration=${dur},setpts=PTS-STARTPTS[v${idx}]`;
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
  const workDir = input.workDir || (0, import_node_path3.join)((0, import_node_os2.tmpdir)(), `hskrg-social-vid-${(0, import_node_crypto2.randomUUID)().slice(0, 8)}`);
  await (0, import_promises2.mkdir)(workDir, { recursive: true });
  const layout = resolveSocialVideoLayout(input.aspectRatio);
  const ctaText = (input.ctaOverlayText || "").trim();
  const hookPath = (0, import_node_path3.join)(workDir, "hook.png");
  const bodyPath = (0, import_node_path3.join)(workDir, "body.png");
  const ctaPath = (0, import_node_path3.join)(workDir, "cta.png");
  const audioPath = (0, import_node_path3.join)(workDir, "voice.mp3");
  const outPath = (0, import_node_path3.join)(workDir, "out.mp4");
  await (0, import_promises2.writeFile)(hookPath, input.hookStill);
  await (0, import_promises2.writeFile)(bodyPath, input.bodyStill);
  await (0, import_promises2.unlink)(audioPath).catch(() => void 0);
  await (0, import_promises2.writeFile)(audioPath, input.voiceoverMp3);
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
    await (0, import_promises2.writeFile)(ctaPath, drawnCta.bytes);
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
  const bytes = await (0, import_promises2.readFile)(outPath);
  if (!bytes.length) throw new Error("FFmpeg produced an empty mp4");
  if (!input.keepWorkDir && !input.workDir) {
    await (0, import_promises2.rm)(workDir, { recursive: true, force: true }).catch(() => void 0);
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
function stillText(ffmpegPath, path2, bytes) {
  const size = imageSizeFromBytes(bytes);
  if (!size) return null;
  const run2 = (0, import_node_child_process.spawnSync)(ffmpegPath, ["-nostdin", "-hide_banner", "-loglevel", "error", "-i", path2, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "gray", "pipe:1"], {
    maxBuffer: size.width * size.height + 1024 * 1024,
    timeout: 3e4,
    stdio: ["ignore", "pipe", "pipe"]
  });
  const data = run2.stdout;
  if (run2.status !== 0 || !data || data.length !== size.width * size.height) return null;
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
  const round12 = (n) => Math.round(n * 10) / 10;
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
      texts.push(round12(g.fontPx * sc * frame.outScale));
      return;
    }
    const flat = win(g, 1);
    if (!fitsCentred(g, 1)) throw blocked(name, g, `${name} pan (${zoom}x)`, flat.vw);
    zooms[name] = 1;
    pans[name] = [0.5, 0.5];
    texts.push(round12(g.fontPx * flat.sc * frame.outScale));
  };
  if (geom.hook) showPan("hook", geom.hook, TWO_STILL_ZOOM.hook);
  if (geom.body) {
    showPan("body", geom.body, TWO_STILL_ZOOM.body);
    if (frame.endCard) {
      const g = geom.body;
      const flat = win(g, TWO_STILL_ZOOM.cta);
      if (!fitsCentred(g, TWO_STILL_ZOOM.cta)) throw blocked("body", g, "end card (behind the CTA)", flat.vw);
      texts.push(round12(g.fontPx * flat.sc * frame.outScale));
    }
  }
  return { pans, zooms, texts };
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
    const bytes = await (0, import_promises3.readFile)(scene.filePath);
    const hash = (0, import_node_crypto3.createHash)("sha256").update(bytes).digest("hex");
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
  const K2 = motionSupersample(opts.motion);
  const overW = Math.round(W * UI_STILL_ZOOM_END) * K2;
  const overH = Math.round(H * UI_STILL_ZOOM_END) * K2;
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
  return `${inputLabel}${contentCrop}${cover},${frameWindow},crop=${W * K2}:${H * K2}:x='${xExpr}':y='${yExpr}',scale=${W}:${H}:flags=area,setsar=1,fps=${fps},trim=duration=${dur},setpts=PTS-STARTPTS,format=yuv420p`;
}
function cropFilter(c) {
  return `crop=${c.w}:${c.h}:${c.x}:${c.y}`;
}
var PANEL_DRIFT = 0.02;
function panelPrep(i, scene, c, opts) {
  const { width: W, height: H, fps, caps } = opts;
  const K2 = KEN_BURNS_SUPERSAMPLE;
  const dur = Math.max(0.1, scene.duration);
  const fgW = panelFitWidth(c.w, W, opts.outScale) * K2;
  const fgX = Math.round((W * K2 - fgW) / 2);
  const fgH = Math.min(H * K2, Math.round(c.h * fgW / c.w / 2) * 2);
  const room = Math.max(0, H * K2 - fgH);
  const drift = Math.min(room, Math.round(H * K2 * PANEL_DRIFT));
  const y0 = Math.round((H * K2 - fgH) / 2 - drift / 2);
  const src = scene.type === "image" ? `[${i}:v]trim=duration=${dur},setpts=PTS-STARTPTS,` : `[${i}:v]trim=duration=${dur},setpts=PTS-STARTPTS,fps=${fps},`;
  const blur = caps.boxblur ? "boxblur=20:4," : "";
  return `${src}${cropFilter(c)},split=2[pf${i}][pb${i}];[pb${i}]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},${blur}lutyuv=y=val*0.45,scale=${W * K2}:${H * K2},format=yuv420p[pbg${i}];[pf${i}]scale=${fgW}:${fgH}:flags=lanczos,format=yuv420p[pfg${i}];[pbg${i}][pfg${i}]overlay=x=${fgX}:y='${y0}+${drift}*min(t/${dur.toFixed(3)},1)':eval=frame,scale=${W}:${H}:flags=area,setsar=1,fps=${fps},format=yuv420p[v${i}]`;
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
    const K2 = motionSupersample(opts.motion);
    if (caps.zoompan) {
      return `[${i}:v]trim=duration=${scene.duration},setpts=PTS-STARTPTS,fps=${fps},scale=${W * K2}:${H * K2}:force_original_aspect_ratio=decrease,pad=${W * K2}:${H * K2}:(ow-iw)/2:(oh-ih)/2,format=yuv420p,zoompan=z='min(1+${zoomDelta}*in/${frames},${zoomEnd})':d=1:x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':s=${W}x${H}:fps=${fps},setsar=1,format=yuv420p[v${i}]`;
    }
    const overW = Math.round(W * zoomEnd) * K2;
    const overH = Math.round(H * zoomEnd) * K2;
    const dur = Math.max(0.1, scene.duration);
    return `[${i}:v]trim=duration=${scene.duration},setpts=PTS-STARTPTS,fps=${fps},scale=${overW}:${overH}:force_original_aspect_ratio=decrease,pad=${overW}:${overH}:(ow-iw)/2:(oh-ih)/2,format=yuv420p,crop=${W * K2}:${H * K2}:x='(iw-ow)/2':y='(ih-oh)*(0.5-0.02*t/${dur})',scale=${W}:${H}:flags=area,setsar=1,format=yuv420p[v${i}]`;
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
    const bytes = await (0, import_promises3.readFile)(scene.filePath).catch(() => null);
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
function moveDroppedTime(scenes, kept) {
  const result = [];
  const round2 = (n) => Math.round(n * 100) / 100;
  let pending = 0;
  for (let i = 0; i < scenes.length; i++) {
    const scene = kept[i];
    if (!scene) {
      const prev = [...result].reverse().find((x) => !isTitleCardScene(x));
      if (prev) prev.duration = round2(prev.duration + scenes[i].duration);
      else pending += scenes[i].duration;
      continue;
    }
    const next = __spreadValues({}, scene);
    if (pending && !isTitleCardScene(next)) {
      next.duration = round2(next.duration + pending);
      pending = 0;
    }
    result.push(next);
  }
  if (pending) {
    const last = result[result.length - 1];
    if (last) last.duration = round2(last.duration + pending);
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
  const workDir = input.workDir || (0, import_node_path4.join)((0, import_node_os3.tmpdir)(), `hskrg-beats-${(0, import_node_crypto3.randomUUID)().slice(0, 8)}`);
  await (0, import_promises3.mkdir)(workDir, { recursive: true });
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
  const audioPath = (0, import_node_path4.join)(workDir, "voice.mp3");
  const outPath = (0, import_node_path4.join)(workDir, "out.mp4");
  await (0, import_promises3.writeFile)(audioPath, input.voiceoverMp3);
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
    outPath: (0, import_node_path4.join)(workDir, "end-card-base.png"),
    signal: input.signal,
    outScale
  }) : lastScene && lastScene.type === "image" ? await (0, import_promises3.readFile)(lastScene.filePath).catch(() => null) : null;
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
      const cardPath = (0, import_node_path4.join)(workDir, "end-card.png");
      await (0, import_promises3.writeFile)(cardPath, card);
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
      const pngPath = (0, import_node_path4.join)(workDir, `caption-s${i}-${c}.png`);
      await (0, import_promises3.writeFile)(pngPath, png);
      localCaptions.push(__spreadProps(__spreadValues({}, localCues[c]), { pngPath }));
    }
    const clipPath = (0, import_node_path4.join)(workDir, `scene-${String(i).padStart(2, "0")}.mp4`);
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
  const listPath = (0, import_node_path4.join)(workDir, "concat.txt");
  const listBody = clipPaths.map((p) => `file '${p.replace(/'/g, `'\\''`)}'`).join("\n");
  await (0, import_promises3.writeFile)(listPath, `${listBody}
`);
  const silentPath = (0, import_node_path4.join)(workDir, "silent.mp4");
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
  const bytes = await (0, import_promises3.readFile)(outPath);
  if (!bytes.length) throw new Error("FFmpeg produced an empty mp4");
  if (!input.keepWorkDir && !input.workDir) {
    await (0, import_promises3.rm)(workDir, { recursive: true, force: true }).catch(() => void 0);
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
    return await (0, import_promises3.readFile)(opts.outPath);
  } catch (e) {
    return null;
  }
}

// src/video/index.ts
init_cta();
init_ffmpeg_path();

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
  try {
    const source = env != null ? env : processEnv();
    return (source == null ? void 0 : source[SOCIAL_PRODUCTION_ENV]) === "true";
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
var import_node_crypto4 = require("crypto");
function voiceScriptHash(script) {
  return (0, import_node_crypto4.createHash)("sha256").update(String(script || "").trim()).digest("hex").slice(0, 16);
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
var import_promises7 = require("fs/promises");
var import_node_fs4 = require("fs");
var import_node_child_process4 = require("child_process");
var import_node_crypto7 = require("crypto");
var import_node_path8 = require("path");
var import_node_os5 = require("os");
var import_node_module4 = require("module");
var import_node_url = require("url");

// src/video/edge-ssml.ts
var import_node_crypto5 = require("crypto");
var import_node_fs3 = require("fs");
var import_promises4 = require("fs/promises");
var import_node_path5 = require("path");
var import_node_module2 = require("module");
var import_promises5 = require("stream/promises");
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
    typeof __filename !== "undefined" ? __filename : (0, import_node_path5.join)(process.cwd(), "package.json")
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
  await (0, import_promises4.mkdir)((0, import_node_path5.dirname)(outPath), { recursive: true });
  await (0, import_promises4.unlink)(outPath).catch(() => void 0);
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
      const requestId = (0, import_node_crypto5.randomBytes)(16).toString("hex");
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
  const stream = (0, import_node_fs3.createWriteStream)(outPath);
  stream.write(bytes);
  stream.end();
  await (0, import_promises5.finished)(stream);
  return bytes;
}

// src/video/tts.ts
init_ffmpeg_path();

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
var import_promises6 = require("fs/promises");
var import_node_path6 = require("path");
var import_node_os4 = require("os");
var import_node_crypto6 = require("crypto");
init_ffmpeg_path();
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
  await (0, import_promises6.unlink)(path2).catch(() => void 0);
}
async function polishVoiceoverAudio(input) {
  var _a, _b, _c;
  const filter = buildVoiceoverPolishFilter(input.rate);
  const outPath = ((_a = input.outPath) == null ? void 0 : _a.trim()) || (0, import_node_path6.join)((0, import_node_os4.tmpdir)(), `hskrg-social-vo-polish-${(0, import_node_crypto6.randomUUID)()}.mp3`);
  if (!polishEnabled(input.enabled)) {
    if ((_b = input.outPath) == null ? void 0 : _b.trim()) {
      await (0, import_promises6.mkdir)((0, import_node_path6.dirname)(outPath), { recursive: true });
      await unlinkQuiet(outPath);
      await (0, import_promises6.writeFile)(outPath, input.bytes);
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
  const inPath = (0, import_node_path6.join)((0, import_node_os4.tmpdir)(), `hskrg-social-vo-raw-${(0, import_node_crypto6.randomUUID)()}${ext}`);
  await (0, import_promises6.writeFile)(inPath, input.bytes);
  await (0, import_promises6.mkdir)((0, import_node_path6.dirname)(outPath), { recursive: true });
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
    await (0, import_promises6.writeFile)(outPath, input.bytes);
    return {
      bytes: input.bytes,
      path: outPath,
      mimeType: "audio/mpeg",
      polished: false,
      filter
    };
  }
  const bytes = await (0, import_promises6.readFile)(outPath);
  if (!bytes.length) {
    await (0, import_promises6.writeFile)(outPath, input.bytes);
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
    const here = (0, import_node_path8.dirname)((0, import_node_url.fileURLToPath)(import_meta.url));
    out.push((0, import_node_path8.join)(here, ".."), (0, import_node_path8.join)(here, "../.."));
  } catch (e) {
  }
  try {
    const cjsDir = typeof __dirname !== "undefined" ? __dirname : "";
    if (cjsDir) out.push((0, import_node_path8.join)(cjsDir, ".."), (0, import_node_path8.join)(cjsDir, "../.."));
  } catch (e) {
  }
  try {
    const req = (0, import_node_module4.createRequire)(
      typeof __filename !== "undefined" ? __filename : (0, import_node_path8.join)(process.cwd(), "package.json")
    );
    out.push((0, import_node_path8.dirname)(req.resolve("@hskrg/social/package.json")));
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
    ...packageRootCandidates().map((root) => (0, import_node_path8.join)(root, "assets", "voices")),
    (0, import_node_path8.join)(cwd, "vendor", "@hskrg", "social", "assets", "voices"),
    (0, import_node_path8.join)(cwd, "assets", "voices"),
    (0, import_node_path8.join)(home, "hskrg-voice-archive", "previews"),
    (0, import_node_path8.join)(home, "pavilion", "promo-videos", "voices", "elevenlabs-archive", "previews")
  ] : [];
  const fromDirs = dirs.flatMap((dir) => names.map((n) => (0, import_node_path8.join)(dir, n)));
  return [...new Set([explicit == null ? void 0 : explicit.trim(), envFile, ...fromDirs].filter(Boolean))];
}
async function firstReadable(paths) {
  for (const p of paths) {
    try {
      await (0, import_promises7.access)(p, import_node_fs4.constants.R_OK);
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
  const hash = (0, import_node_crypto7.createHash)("sha1").update(text || "").update((0, import_node_crypto7.randomUUID)()).digest("hex").slice(0, 12);
  return (0, import_node_path8.join)((0, import_node_os5.tmpdir)(), `hskrg-social-vo-${hash}.mp3`);
}
async function loadArchiveVoiceover(outPath, explicit) {
  const src = await resolveArchiveVoiceoverPath(explicit);
  if (!src) return null;
  const bytes = await (0, import_promises7.readFile)(src);
  if (!bytes.length) return null;
  await (0, import_promises7.mkdir)((0, import_node_path8.dirname)(outPath), { recursive: true });
  await (0, import_promises7.writeFile)(outPath, bytes);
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
  await (0, import_promises7.mkdir)((0, import_node_path8.dirname)(outPath), { recursive: true });
  await (0, import_promises7.unlink)(outPath).catch(() => void 0);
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
  await (0, import_promises7.unlink)(outPath).catch(() => void 0);
  const tts = new EdgeTTS({
    voice,
    lang: voice.slice(0, 5) || "en-US",
    rate,
    pitch,
    volume
  });
  await tts.ttsPromise(text, outPath);
  const bytes = await (0, import_promises7.readFile)(outPath);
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
  const work = (0, import_node_path8.join)((0, import_node_os5.tmpdir)(), `hskrg-vo-pause-${(0, import_node_crypto7.randomUUID)()}`);
  await (0, import_promises7.mkdir)(work, { recursive: true });
  const listPath = (0, import_node_path8.join)(work, "list.txt");
  const lines = [];
  try {
    for (let i = 0; i < parts.length; i++) {
      const phrasePath = (0, import_node_path8.join)(work, `p${i}.mp3`);
      await (0, import_promises7.writeFile)(phrasePath, parts[i].bytes);
      lines.push(`file '${phrasePath.replace(/'/g, "'\\''")}'`);
      const pauseMs = parts[i].pauseAfterMs;
      if (pauseMs > 0 && i < parts.length - 1) {
        const silencePath = (0, import_node_path8.join)(work, `s${i}.mp3`);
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
    await (0, import_promises7.writeFile)(listPath, `${lines.join("\n")}
`);
    await (0, import_promises7.unlink)(outPath).catch(() => void 0);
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
    return await (0, import_promises7.readFile)(outPath);
  } finally {
    for (const name of ["list.txt", ...parts.map((_, i) => `p${i}.mp3`), ...parts.map((_, i) => `s${i}.mp3`)]) {
      await (0, import_promises7.unlink)((0, import_node_path8.join)(work, name)).catch(() => void 0);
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
    await (0, import_promises7.mkdir)((0, import_node_path8.dirname)(outPath), { recursive: true });
    await (0, import_promises7.unlink)(outPath).catch(() => void 0);
    await (0, import_promises7.writeFile)(outPath, result.bytes);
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
    await (0, import_promises7.mkdir)((0, import_node_path8.dirname)(outPath), { recursive: true });
    await (0, import_promises7.unlink)(outPath).catch(() => void 0);
    await (0, import_promises7.writeFile)(outPath, bytes);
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
var SOCIAL_VIDEO_RENDER_VERSION = 3;
var SOCIAL_PACKAGE_VERSION = "1.5.115";

// src/preflight/source-types.ts
function platformRenderSourceMeta(videoUrl) {
  return { sourceType: "platform-render", sourceTypeVideoUrl: String(videoUrl || "").trim() };
}

// src/video/output.ts
var import_promises8 = require("fs/promises");
var import_node_child_process5 = require("child_process");
var import_node_os6 = require("os");
var import_node_path9 = require("path");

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
    const { resolveFfmpegPath: resolveFfmpegPath2 } = await Promise.resolve().then(() => (init_ffmpeg_path(), ffmpeg_path_exports));
    const ffmpegPath = resolveFfmpegPath2();
    const run2 = await runMediaTool(ffmpegPath, ["-hide_banner", "-i", url], { timeoutMs: 45e3, deadlineAt });
    const text = `${run2.stderr || ""}${run2.stdout || ""}`;
    const d2 = text.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
    const vs = text.match(/Stream #[^\n]*Video: (\w+)[^\n]*?, (\d{2,5})x(\d{2,5})/);
    if (!vs) return null;
    const dur = d2 ? Number(d2[1]) * 3600 + Number(d2[2]) * 60 + Number(d2[3]) : null;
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
  const run2 = await runMediaTool(ffmpegPath, ["-hide_banner", "-i", url, "-map", `0:${kind}:0`, "-c", "copy", "-f", "null", "-"], { timeoutMs: 45e3, deadlineAt });
  if (run2.code !== 0) return null;
  const all = [...`${run2.stderr || ""}`.matchAll(/time=(\d+):(\d+):(\d+(?:\.\d+)?)/g)];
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

// src/video/output.ts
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
    const child = (0, import_node_child_process5.spawn)(ffmpegPath, args, { stdio: ["ignore", "ignore", "pipe"] });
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
async function probeFile(path2) {
  const f = await measureVideoFile(path2);
  if (!f || !f.width || !f.height) return null;
  return { width: f.width, height: f.height, durationSec: f.durationSec, videoStreamSec: f.videoStreamSec, audioStreamSec: f.audioStreamSec, hasAudio: f.hasAudio, tool: f.tool };
}
async function finishRenderOutput(input) {
  const run2 = input.run || runFfmpeg;
  const probe = input.probe || probeFile;
  const dir = await (0, import_promises8.mkdtemp)((0, import_node_path9.join)((0, import_node_os6.tmpdir)(), "render-out-"));
  try {
    const inPath = (0, import_node_path9.join)(dir, "composed.mp4");
    await (0, import_promises8.writeFile)(inPath, input.bytes);
    const first = await probe(inPath);
    if (!first) throw new Error("Render blocked: the rendered file could not be measured (ffprobe / ffmpeg could not read its size).");
    const { outputWidth: w, outputHeight: h2 } = input.layout;
    if (first.width === w && first.height === h2) return { bytes: input.bytes, probe: first, scaled: false, args: [] };
    const outPath = (0, import_node_path9.join)(dir, "delivered.mp4");
    const args = outputScaleArgs(inPath, outPath, w, h2);
    await run2(input.ffmpegPath, args, input.signal);
    const bytes = await (0, import_promises8.readFile)(outPath);
    if (!bytes.length) throw new Error("Render blocked: the output scale pass produced an empty file.");
    const last = await probe(outPath);
    if (!last) throw new Error("Render blocked: the delivered file could not be measured (ffprobe / ffmpeg could not read its size).");
    if (last.width !== w || last.height !== h2) throw new Error(`Render blocked: the delivered file is ${last.width}x${last.height}, not ${w}x${h2}.`);
    return { bytes, probe: last, scaled: true, args };
  } finally {
    await (0, import_promises8.rm)(dir, { recursive: true, force: true }).catch(() => void 0);
  }
}

// src/video/render.ts
init_cta();
init_ffmpeg_path();
init_shake();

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
function longFormWordTarget(input) {
  if (input.target && input.target.min > 0 && input.target.max >= input.target.min) return { min: input.target.min, max: input.target.max };
  const t = scriptWordTarget({ form: "long", contentType: input.contentType });
  return { min: t.min, max: t.max };
}
async function expandLongFormVoiceover(cfg, input) {
  var _a, _b, _c, _d, _e, _f, _g;
  if (!cfg.openaiKey) return { ok: false, error: "Post writing is not set up (OPENAI_API_KEY)." };
  const voiceover = (input.voiceover || "").trim();
  if (!voiceover) return { ok: false, error: "voiceover is required" };
  const model = ((_a = cfg.textModel) == null ? void 0 : _a.trim()) || "gpt-4o-mini";
  const ctaOverlay = (input.ctaOverlay || "").replace(/\s+/g, " ").trim().replace(/[.!]+$/, "");
  const spokenCta = ctaOverlay || "Start your trial today";
  const range = longFormWordTarget(input);
  const currentWords = voiceover.split(/\s+/).filter(Boolean).length;
  const shorten = currentWords > range.max;
  const system = [
    shorten ? "You rewrite a YouTube long-form brand video voiceover shorter, to a full 60 to 90 second spoken script, keeping its facts." : "You expand a YouTube long-form brand video voiceover to a full 60 to 90 second spoken script.",
    'Return only JSON: {"voiceover":"","captions":""}.',
    `voiceover: ${range.min} to ${range.max} words (count them), spoken aloud. Structure: Hook \u2192 Problem \u2192 How the BRAND helps (say BRAND once) \u2192 concrete proof or walkthrough beats \u2192 spoken CTA as the final sentence.`,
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
    `CURRENT VOICEOVER (${currentWords} words; ${shorten ? "rewrite shorter" : "expand"} to ${range.min} to ${range.max}):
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
  const syncedVo = nextVo ? ensureVoiceoverEndsWithCta(nextVo, spokenCta) : "";
  const voWords = syncedVo ? syncedVo.split(/\s+/).filter(Boolean).length : 0;
  if (!syncedVo || voWords < range.min || voWords > range.max) {
    return {
      ok: false,
      error: `${shorten ? "Rewritten" : "Expanded"} voiceover was ${voWords} words; this post needs ${range.min} to ${range.max}.`
    };
  }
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
async function lengthenShortVoiceover(cfg, input, step2) {
  return polishShortVideoStoryboard(cfg, __spreadProps(__spreadValues({}, input), { mode: step2.mode, minWords: step2.minWords, maxWords: step2.maxWords }));
}

// src/video/pace-pauses.ts
var import_node_crypto8 = require("crypto");
var import_node_child_process7 = require("child_process");
var import_promises10 = require("fs/promises");
var import_node_os8 = require("os");
var import_node_path11 = require("path");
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
  const work = (0, import_node_path11.join)((0, import_node_os8.tmpdir)(), `hskrg-pace-${(0, import_node_crypto8.randomUUID)().slice(0, 8)}`);
  await (0, import_promises10.mkdir)(work, { recursive: true });
  const src = (0, import_node_path11.join)(work, "in.mp3");
  const out = (0, import_node_path11.join)(work, "out.mp3");
  try {
    await (0, import_promises10.writeFile)(src, input.bytes);
    const before = probeMediaDurationSeconds(input.ffmpegPath, src);
    const beforeWps = before > 0 ? input.words / before : 0;
    const same = { bytes: input.bytes, added: 0, beforeSeconds: before, afterSeconds: before, beforeWps, afterWps: beforeWps };
    if (!(before > 0) || beforeWps <= target || beforeWps <= 0) return same;
    const det = (0, import_node_child_process7.spawnSync)(input.ffmpegPath, ["-hide_banner", "-nostats", "-i", src, "-af", `silencedetect=noise=-32dB:d=${PACE_GAP_MIN_SECONDS}`, "-f", "null", "-"], { encoding: "utf8" });
    const plan = planPaceRetime(__spreadValues({
      words: input.words,
      audioSeconds: before,
      gaps: parseSilenceDetect(`${det.stderr || ""}`),
      targetWps: target
    }, slower ? { maxPerGap: PACE_RETIME_SLOWER.maxPerGap, maxTail: PACE_RETIME_SLOWER.maxTail } : {}));
    if (!plan.inserts.length && !(plan.slow > 0) && !(plan.tail > 0)) return same;
    const run2 = (0, import_node_child_process7.spawnSync)(
      input.ffmpegPath,
      ["-y", "-hide_banner", "-i", src, "-filter_complex", paceRetimeFilter(plan), "-map", "[out]", "-c:a", "libmp3lame", "-b:a", "192k", out],
      { encoding: "utf8" }
    );
    if (run2.status !== 0) return same;
    const after = probeMediaDurationSeconds(input.ffmpegPath, out);
    if (!(after > before)) return same;
    const afterWps = input.words / after;
    if (afterWps > ceiling && afterWps >= beforeWps) return same;
    return { bytes: await (0, import_promises10.readFile)(out), added: Math.round((after - before) * 100) / 100, slowed: plan.slow, tail: plan.tail, beforeSeconds: before, afterSeconds: after, beforeWps, afterWps };
  } catch (e) {
    return { bytes: input.bytes, added: 0, beforeSeconds: 0, afterSeconds: 0, beforeWps: 0, afterWps: 0 };
  } finally {
    await (0, import_promises10.rm)(work, { recursive: true, force: true }).catch(() => void 0);
  }
}

// src/video/render.ts
var import_promises12 = require("fs/promises");
var import_node_os10 = require("os");
var import_node_path13 = require("path");
var import_node_crypto10 = require("crypto");

// src/video/cover-frame.ts
var import_node_child_process8 = require("child_process");
var import_promises11 = require("fs/promises");
var import_node_os9 = require("os");
var import_node_path12 = require("path");
init_ffmpeg_path();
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
  const dir = await (0, import_promises11.mkdtemp)((0, import_node_path12.join)((0, import_node_os9.tmpdir)(), "cover-"));
  try {
    const src = (0, import_node_path12.join)(dir, "in.mp4");
    const out = (0, import_node_path12.join)(dir, "cover.jpg");
    await (0, import_promises11.writeFile)(src, video);
    const run2 = (0, import_node_child_process8.spawnSync)(
      /*turbopackIgnore: true*/
      ffmpeg,
      coverFrameArgs(src, out, target, atSeconds),
      { encoding: "utf8" }
    );
    if (run2.status !== 0) throw new Error(`Cover frame extraction failed: ${(run2.stderr || "").slice(-200)}`);
    return __spreadValues({ bytes: await (0, import_promises11.readFile)(out), mime: "image/jpeg" }, COVER_SIZES[target]);
  } finally {
    await (0, import_promises11.rm)(dir, { recursive: true, force: true });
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
  const { renderTextCardPng: renderTextCardPng2 } = await Promise.resolve().then(() => (init_caption_still(), caption_still_exports));
  return renderTextCardPng2({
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
var import_node_crypto9 = require("crypto");
function posterFrameHash(postId, bytes, source) {
  return (0, import_node_crypto9.createHash)("sha256").update(String(postId || "")).update("\0").update(source).update("\0").update(bytes).digest("hex");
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
      await (0, import_promises12.writeFile)(opts.outPath, bytes);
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
  const d2 = input.draft;
  const payload = JSON.stringify({
    id: input.postId || null,
    aspect: ((_a = d2 == null ? void 0 : d2.visual) == null ? void 0 : _a.aspectRatio) || "9:16",
    hook: (d2 == null ? void 0 : d2.hook) || "",
    body: (d2 == null ? void 0 : d2.body) || "",
    overlay: ((_b = d2 == null ? void 0 : d2.visual) == null ? void 0 : _b.overlayText) || "",
    storyboard: ((_c = d2 == null ? void 0 : d2.visual) == null ? void 0 : _c.storyboard) || null,
    voice: input.voice || "",
    voiceId: input.elevenLabsVoiceId || "",
    brand: input.brandName || "",
    beats: (input.beatScenes || []).map((s) => s.filePath)
  });
  return (0, import_node_crypto10.createHash)("sha256").update(payload).digest("hex").slice(0, 16);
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
      const dir = input.workDir || (0, import_node_path13.join)((0, import_node_os10.tmpdir)(), `title-${(0, import_node_crypto10.randomUUID)().slice(0, 8)}`);
      await (0, import_promises12.mkdir)(dir, { recursive: true });
      const titlePath = (0, import_node_path13.join)(dir, "title-card.png");
      await (0, import_promises12.writeFile)(titlePath, titleCard);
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
      for (const step2 of SHORT_SCRIPT_RETRY_STEPS) {
        const longer = await lengthenShortVoiceover(
          { openaiKey: input.openaiKey.trim() },
          { voiceover, captions: sb.captions, brandName: input.brandName || "Brand", topic: input.topic, offerHint: input.offerUrl || void 0, ctaOverlay: ctaSpoken },
          step2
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
init_ffmpeg_path();
async function conformVideo(bytes, action, t, ffmpegPath) {
  const { mkdtemp: mkdtemp5, readFile: readFile10, rm: rm8, writeFile: writeFile11 } = await import("fs/promises");
  const { tmpdir: tmpdir12 } = await import("os");
  const { join: join14 } = await import("path");
  const { spawn: spawn5 } = await import("child_process");
  const bin = ffmpegPath || await ensureFfmpegPath();
  const dir = await mkdtemp5(join14(tmpdir12(), "conform-"));
  try {
    const input = join14(dir, "in.mp4");
    const output = join14(dir, "out.mp4");
    await writeFile11(input, bytes);
    await new Promise((resolve, reject) => {
      const p = spawn5(
        /*turbopackIgnore: true*/
        bin,
        ffmpegConformArgs(input, output, action, t),
        { stdio: ["ignore", "ignore", "pipe"] }
      );
      let err = "";
      p.stderr.on("data", (d2) => err += String(d2));
      const timer = setTimeout(() => p.kill("SIGKILL"), 24e4);
      p.on("error", reject);
      p.on("close", (code) => {
        clearTimeout(timer);
        if (code === 0) resolve();
        else reject(new Error(`ffmpeg exited ${code}: ${err.slice(-300)}`));
      });
    });
    return await readFile10(output);
  } finally {
    await rm8(dir, { recursive: true, force: true });
  }
}

// src/video/index.ts
init_shake();

// src/video/voice-backfill.ts
var import_node_child_process9 = require("child_process");
var import_promises13 = require("fs/promises");
var import_node_os11 = require("os");
var import_node_path14 = require("path");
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
    const p = (0, import_node_child_process9.spawn)(
      /*turbopackIgnore: true*/
      ffmpegPath,
      args,
      { stdio: ["ignore", "ignore", "pipe"] }
    );
    let stderr = "";
    p.stderr.on("data", (d2) => {
      stderr += d2.toString("utf8");
      if (stderr.length > 2e5) stderr = stderr.slice(-1e5);
    });
    p.on("error", reject);
    p.on("close", (code) => resolve({ code, stderr }));
  });
}
function parseRenderAudioProbe(text) {
  const audio = [...text.matchAll(/Stream #\d+:\d+[^\n]*?: Audio: ([a-z0-9_]+)/gi)];
  const d2 = text.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  const durationSec = d2 ? Number(d2[1]) * 3600 + Number(d2[2]) * 60 + Number(d2[3]) : null;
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
  const dir = await (0, import_promises13.mkdtemp)((0, import_node_path14.join)((0, import_node_os11.tmpdir)(), "voice-backfill-"));
  try {
    const src = (0, import_node_path14.join)(dir, "render.mp4");
    const out = (0, import_node_path14.join)(dir, "voice.m4a");
    await (0, import_promises13.writeFile)(src, video);
    const probe = await probeRenderAudio(opts.ffmpegPath, src);
    if (probe.audioStreams < 1) throw new Error("The render has no audio stream.");
    const total = (_a = probe.durationSec) != null ? _a : 0;
    const stamped = opts.voiceSeconds && Number.isFinite(opts.voiceSeconds) && opts.voiceSeconds > 0 ? opts.voiceSeconds : null;
    const voiceEnd = stamped != null ? stamped : total > 0 ? await trailingSilenceStart(opts.ffmpegPath, src, total) : null;
    const cut = voiceEnd !== null && total > 0 && voiceEnd + VOICE_BACKFILL_TAIL_SECONDS < total ? Math.round((voiceEnd + VOICE_BACKFILL_TAIL_SECONDS) * 1e3) / 1e3 : null;
    const r = await runFfmpeg2(opts.ffmpegPath, ["-hide_banner", "-loglevel", "error", "-y", "-i", src, "-map", "0:a:0", "-vn", "-acodec", "copy", ...cut ? ["-t", String(cut)] : [], "-movflags", "+faststart", out]);
    if (r.code !== 0) throw new Error(`ffmpeg could not copy the audio: ${r.stderr.trim().split("\n").pop() || r.code}`);
    const bytes = await (0, import_promises13.readFile)(out);
    const got = await probeRenderAudio(opts.ffmpegPath, out);
    if (got.audioStreams !== 1 || !bytes.length) throw new Error("The copied voice track is empty.");
    return { bytes, mimeType: "audio/mp4", durationSec: (_c = (_b = got.durationSec) != null ? _b : cut) != null ? _c : total, probe };
  } finally {
    await (0, import_promises13.rm)(dir, { recursive: true, force: true }).catch(() => void 0);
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
  const dir = await (0, import_promises13.mkdtemp)((0, import_node_path14.join)((0, import_node_os11.tmpdir)(), "voice-backfill-probe-"));
  let probe;
  try {
    const p = (0, import_node_path14.join)(dir, "render.mp4");
    await (0, import_promises13.writeFile)(p, video);
    probe = await probeRenderAudio(deps.ffmpegPath, p);
  } finally {
    await (0, import_promises13.rm)(dir, { recursive: true, force: true }).catch(() => void 0);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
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
});
