import {
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/ai/media-ledger.ts
var EXCLUSIVE_ACCOUNT_SOURCES = ["creator_peaks"];
var DAY = 864e5;
var IMAGE_WINDOW_DAYS = 28;
var VIDEO_WINDOW_DAYS = 60;
var AI_SUBJECT_WINDOW_DAYS = 14;
function assetAllowed(ledger, q) {
  var _a;
  const now = (_a = q.now) != null ? _a : Date.now();
  const uses = ledger.filter((e) => e.assetKey === q.assetKey);
  const exclusive = Boolean(q.exclusiveAccount) || uses.some((e) => e.source && EXCLUSIVE_ACCOUNT_SOURCES.includes(e.source));
  const win = (exclusive || q.kind === "video" ? VIDEO_WINDOW_DAYS : IMAGE_WINDOW_DAYS) * DAY;
  return !uses.some(
    (e) => e.brand !== q.brand || exclusive && e.account !== q.account || e.account === q.account && now - e.usedAt < win
  );
}
function aiSubjectAllowed(ledger, subject, account, now = Date.now()) {
  return !ledger.some(
    (e) => e.aiSubject === subject && e.account === account && now - e.usedAt < AI_SUBJECT_WINDOW_DAYS * DAY
  );
}
function blockedKeysForBrand(ledger, brand) {
  return [...new Set(ledger.filter((e) => e.brand !== brand).map((e) => e.assetKey))];
}
function weightsForShare(weights, available, targetShare) {
  const avail = /* @__PURE__ */ new Set([...available, "ai"]);
  const targets = Object.entries(targetShare).filter(
    ([src, share]) => avail.has(src) && Number.isFinite(share) && share > 0
  );
  if (!targets.length) return __spreadValues({}, weights);
  const shareSum = Math.min(0.99, targets.reduce((t, [, n]) => t + n, 0));
  const scale = shareSum / targets.reduce((t, [, n]) => t + n, 0);
  const others = [...avail].filter((src) => !targets.some(([t]) => t === src));
  const otherTotal = others.reduce((t, src) => {
    var _a;
    return t + Math.max(0, (_a = weights[src]) != null ? _a : 0);
  }, 0);
  const out = __spreadValues({}, weights);
  for (const [src, share] of targets) {
    out[src] = otherTotal > 0 ? share * scale / (1 - shareSum) * otherTotal : share * scale;
  }
  return out;
}
var LINKEDIN_WEIGHTS = { gallery: 50, flippa: 20, video: 15, ai: 15 };
var FEED_WEIGHTS = { gallery: 45, flippa: 20, video: 15, ai: 20 };
function pickSource(network, available, rand = Math.random(), weights, targetShare) {
  const base = weights || (network.toLowerCase() === "linkedin" ? LINKEDIN_WEIGHTS : FEED_WEIGHTS);
  const avail = /* @__PURE__ */ new Set([...available, "ai"]);
  const w = targetShare ? weightsForShare(base, avail, targetShare) : base;
  const pool = [...avail].map((s) => {
    var _a;
    return [s, (_a = w[s]) != null ? _a : 0];
  }).filter(([, n]) => n > 0);
  if (!pool.length) return "ai";
  const total = pool.reduce((t, [, n]) => t + n, 0);
  let r = rand * total;
  for (const [s, n] of pool) {
    if ((r -= n) < 0) return s;
  }
  return pool[pool.length - 1][0];
}

// src/ai/media-pick.ts
import { createHash } from "crypto";
function hashAssetKey(bytes) {
  return `sha256:${createHash("sha256").update(bytes).digest("hex")}`;
}
function ledgerEntriesFromUse(use, network, account, usedAt) {
  return use.assetKeys.filter(Boolean).map((assetKey) => __spreadValues(__spreadValues({
    assetKey,
    brand: use.brand,
    network,
    account,
    usedAt,
    kind: use.kind
  }, use.aiSubject ? { aiSubject: use.aiSubject } : {}), use.source ? { source: use.source } : {}));
}
function unavailableKeys(ledger, brand, account, now) {
  const keys = new Set(blockedKeysForBrand(ledger, brand));
  for (const e of ledger) {
    if (!assetAllowed(ledger, { assetKey: e.assetKey, brand, account, kind: e.kind, now })) keys.add(e.assetKey);
  }
  return [...keys];
}
async function pickMedia(input) {
  var _a, _b, _c;
  const rand = (_a = input.rand) != null ? _a : Math.random;
  const account = (_b = input.account) != null ? _b : input.network;
  const left = new Set(Object.keys(input.providers).filter((s) => s !== "ai"));
  const blocked = blockedKeysForBrand(input.ledger, input.brand);
  const exclusiveSources = (_c = input.exclusiveSources) != null ? _c : EXCLUSIVE_ACCOUNT_SOURCES;
  const ok = (a, source) => assetAllowed(input.ledger, {
    assetKey: a.key,
    brand: input.brand,
    account,
    kind: a.kind,
    now: input.now,
    exclusiveAccount: Boolean(source && exclusiveSources.includes(source))
  }) && (!a.aiSubject || aiSubjectAllowed(input.ledger, a.aiSubject, account, input.now));
  while (left.size) {
    const source = pickSource(input.network, left, rand(), input.weights, input.targetShare);
    if (source === "ai") break;
    const asset = await input.providers[source](blocked);
    if (asset && ok(asset, source)) return { source, asset };
    left.delete(source);
  }
  const ai = input.providers.ai ? await input.providers.ai(blocked) : null;
  return { source: "ai", asset: ai && ok(ai) ? ai : null };
}

export {
  EXCLUSIVE_ACCOUNT_SOURCES,
  IMAGE_WINDOW_DAYS,
  VIDEO_WINDOW_DAYS,
  AI_SUBJECT_WINDOW_DAYS,
  assetAllowed,
  aiSubjectAllowed,
  blockedKeysForBrand,
  weightsForShare,
  LINKEDIN_WEIGHTS,
  FEED_WEIGHTS,
  pickSource,
  hashAssetKey,
  ledgerEntriesFromUse,
  unavailableKeys,
  pickMedia
};
