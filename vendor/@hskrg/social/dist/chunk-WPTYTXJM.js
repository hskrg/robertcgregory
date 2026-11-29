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
function isBannedPavilionMarketingSource(text) {
  return findBannedPavilionMarketingTerms(text).length > 0;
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

export {
  PAVILION_MARKETING_BANNED_TERMS,
  PAVILION_MARKETING_BANNED_RE,
  PAVILION_DEMO_CAPTURE_RE,
  PAVILION_INTERNAL_CAPTURE_RE,
  PAVILION_APPROVED_SHMS_CAPTURE_RE,
  findBannedPavilionMarketingTerms,
  isBannedPavilionMarketingSource,
  isPavilionDemoTenantHost
};
