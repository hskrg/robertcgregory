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
var DANGLING = /* @__PURE__ */ new Set(["to", "and", "or", "the", "a", "an", "for", "with", "of", "your", "our", "in", "on", "at", "by", "from", "that"]);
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
    const path = pathMatch[1];
    if (!short.toLowerCase().includes(host.toLowerCase())) {
      short = `${short} \u2192 ${host}${path}`;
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

export {
  wrapCtaOverlayLines,
  videoCtaOverlayText,
  videoCtaPillText,
  ensureVoiceoverEndsWithCta
};
