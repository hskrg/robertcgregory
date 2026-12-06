import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/image-overlay.ts
var OVERLAY_TEXT_MAX = 48;
function postOverlayText(overlayText, fallback) {
  const pick = (raw) => {
    const text = String(raw || "").replace(/https?:\/\/\S+/g, "").replace(/#[\p{L}\p{N}_]+/gu, "").replace(/\s+/g, " ").trim();
    if (!text) return "";
    const first = text.split(new RegExp("(?<=[.!?])\\s"))[0] || text;
    if (first.length <= OVERLAY_TEXT_MAX) return first.replace(/[.,;:]+$/, "");
    const words = first.split(" ");
    let out = "";
    for (const w of words) {
      if ((out ? `${out} ${w}` : w).length > OVERLAY_TEXT_MAX) break;
      out = out ? `${out} ${w}` : w;
    }
    return (out || first.slice(0, OVERLAY_TEXT_MAX)).replace(/[.,;:!?-]+$/, "");
  };
  return pick(overlayText) || pick(fallback);
}
function isTextImagePost(post) {
  const fmt = String(post.format || "");
  if (String(post.videoUrl || "").trim()) return false;
  if (["video", "short", "reel", "long"].includes(fmt)) return false;
  return (post.imageUrls || []).some((u) => String(u || "").trim());
}
function imageOverlayFromMeta(aiMeta, imageUrl) {
  var _a, _b;
  const meta = aiMeta && typeof aiMeta === "object" ? aiMeta : {};
  if (meta.imageOverlayConfirmed === true) return true;
  const url = String(imageUrl || "").trim();
  const stamp = meta.imageOverlay;
  if (stamp && typeof stamp === "object" && stamp.text && url && stamp.url === url) return true;
  const post = meta.post;
  if (meta.imageSource === "ai" && ((_a = post == null ? void 0 : post.visual) == null ? void 0 : _a.type) !== "video" && String(((_b = post == null ? void 0 : post.visual) == null ? void 0 : _b.overlayText) || "").trim()) return true;
  return null;
}
var IMAGE_OVERLAY_MESSAGE = "Image has no on-screen caption text. Use New image (site or gallery) so the headline band is added, or pick an image that already shows the caption.";
var IMAGE_OVERLAY_WARNING = "No on-screen caption: add one when Add caption is available.";

// src/client-networks.ts
var CFJC_IDS = /* @__PURE__ */ new Set([
  "cashforjunkcarscalgary",
  "cash-for-junk-cars-calgary",
  "cfjc"
]);
var FCW_IDS = /* @__PURE__ */ new Set([
  "flooringclearancewarehouse",
  "flooring-clearance-warehouse",
  "fcw"
]);
var DEFAULT_TENANT_CHANNELS = [
  "facebook",
  "instagram",
  "linkedin",
  "google_business"
];
function isCfjcWorkspace(workspaceId) {
  const key = workspaceId.replace(/^www\./i, "").toLowerCase();
  if (CFJC_IDS.has(key)) return true;
  return key.includes("cashforjunk") || key.includes("cash-for-junk");
}
function isFcwWorkspace(workspaceId) {
  const key = workspaceId.replace(/^www\./i, "").toLowerCase();
  if (FCW_IDS.has(key)) return true;
  return key.includes("flooringclearance") || key.includes("flooring-clearance");
}
function draftNetworksForWorkspace(workspaceId) {
  if (isCfjcWorkspace(workspaceId)) return ["google_business"];
  if (isFcwWorkspace(workspaceId)) return ["facebook", "instagram"];
  return null;
}
function workspaceSocialChannels(workspaceId, channels) {
  const forced = draftNetworksForWorkspace(workspaceId);
  if (forced) return forced;
  if (channels && channels.length) return channels;
  return DEFAULT_TENANT_CHANNELS;
}
function coerceNetworksForWorkspace(workspaceId, networks, channels) {
  const forced = draftNetworksForWorkspace(workspaceId);
  if (forced) return [...forced];
  const allowed = new Set(workspaceSocialChannels(workspaceId, channels));
  const list = (networks || []).map((n) => n === "meta" ? "facebook" : n).filter((n) => allowed.has(n));
  return list.length ? list : [...allowed].slice(0, 1);
}

// src/ai/cadence-tz.ts
var SOCIAL_CADENCE_TIME_ZONE = "America/New_York";
var WEEKDAY_SUN0 = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6
};
function zonedParts(date, timeZone = SOCIAL_CADENCE_TIME_ZONE) {
  var _a;
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(date);
  const get = (type) => {
    var _a2, _b;
    return (_b = (_a2 = parts.find((p) => p.type === type)) == null ? void 0 : _a2.value) != null ? _b : "";
  };
  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    hour: Number(get("hour")) % 24,
    minute: Number(get("minute")) % 60,
    weekdaySun0: (_a = WEEKDAY_SUN0[get("weekday")]) != null ? _a : 0
  };
}
function dayKeyInTimeZone(date, timeZone = SOCIAL_CADENCE_TIME_ZONE) {
  const p = zonedParts(date, timeZone);
  const pad = (n) => String(n).padStart(2, "0");
  return `${p.year}-${pad(p.month)}-${pad(p.day)}`;
}
function zonedWallTime(year, month, day, hour, minute, timeZone = SOCIAL_CADENCE_TIME_ZONE) {
  let utcMs = Date.UTC(year, month - 1, day, hour, minute, 0);
  for (let i = 0; i < 4; i++) {
    const got = zonedParts(new Date(utcMs), timeZone);
    const gotAsUtc = Date.UTC(got.year, got.month - 1, got.day, got.hour, got.minute, 0);
    const wantAsUtc = Date.UTC(year, month - 1, day, hour, minute, 0);
    const delta = wantAsUtc - gotAsUtc;
    if (delta === 0) break;
    utcMs += delta;
  }
  return new Date(utcMs);
}
function addCalendarDays(year, month, day, deltaDays) {
  const utc = new Date(Date.UTC(year, month - 1, day + deltaDays));
  return { year: utc.getUTCFullYear(), month: utc.getUTCMonth() + 1, day: utc.getUTCDate() };
}
function startOfIsoWeekYmd(now, timeZone = SOCIAL_CADENCE_TIME_ZONE) {
  const p = zonedParts(now, timeZone);
  const iso = p.weekdaySun0 === 0 ? 7 : p.weekdaySun0;
  return addCalendarDays(p.year, p.month, p.day, -(iso - 1));
}
function cadenceChannelsEquivalent(a, b) {
  const left = String(a || "").trim().toLowerCase();
  const right = String(b || "").trim().toLowerCase();
  if (!left || !right) return false;
  if (left === right) return true;
  const facebookish = (x) => x === "facebook" || x === "meta";
  return facebookish(left) && facebookish(right);
}
function planChannelForNetwork(network) {
  const n = String(network || "").trim().toLowerCase();
  if (n === "meta") return "facebook";
  return n;
}
function storeNetworkForPlanChannel(planChannel, connected) {
  const plan = String(planChannel || "").trim().toLowerCase();
  if (plan === "facebook") {
    if (connected.includes("meta")) return "meta";
    if (connected.includes("facebook")) return "facebook";
  }
  if (connected.includes(plan)) return plan;
  return plan;
}

// src/ai/fill-backoff.ts
var FILL_SKIP_BACKOFF_MS = 24 * 60 * 60 * 1e3;
var FILL_SKIP_LEDGER_MAX = 30;
var FILL_SKIP_CODES = [
  "no_video_maker",
  "no_account",
  "day_held",
  "no_topic",
  "duplicate",
  "draft_failed"
];
function fillSlotKey(slot) {
  let day = slot.dayKey || "";
  if (!day && slot.scheduledAt) {
    const d = slot.scheduledAt instanceof Date ? slot.scheduledAt : new Date(slot.scheduledAt);
    if (!Number.isNaN(d.getTime())) day = dayKeyInTimeZone(d, SOCIAL_CADENCE_TIME_ZONE);
  }
  return `${day}|${[...slot.channels].map(String).join("+")}|${slot.kind || "feed"}`;
}
function stableJson(value) {
  if (value === void 0) return "null";
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (value instanceof Date) return JSON.stringify(value.toISOString());
  if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
  const obj = value;
  return `{${Object.keys(obj).sort().map((k) => `${JSON.stringify(k)}:${stableJson(obj[k])}`).join(",")}}`;
}
function fillSkipState(...parts) {
  const text = stableJson(parts);
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(36);
}
function parseFillSkipLedger(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const row of raw) {
    if (!row || typeof row !== "object") continue;
    const r = row;
    const k = typeof r.k === "string" ? r.k : "";
    const c = r.c;
    const s = typeof r.s === "string" ? r.s : "";
    const a = typeof r.a === "number" && Number.isFinite(r.a) ? r.a : NaN;
    if (!k || !FILL_SKIP_CODES.includes(c) || !Number.isFinite(a)) continue;
    out.push(__spreadValues({ k, c, s, a }, typeof r.d === "string" && r.d ? { d: r.d.slice(0, 80) } : {}));
  }
  return out;
}
function nowMs(now) {
  if (typeof now === "number") return now;
  return (now != null ? now : /* @__PURE__ */ new Date()).getTime();
}
function fillSkipActive(entry, opts) {
  const age = nowMs(opts.now) - entry.a;
  return entry.s === opts.state && age >= 0 && age < FILL_SKIP_BACKOFF_MS;
}
function partitionFillSlots(slots, ledger, opts) {
  const byKey = new Map(ledger.map((e) => [e.k, e]));
  const fresh = [];
  const waiting = [];
  for (const slot of slots) {
    const entry = byKey.get(opts.keyOf(slot));
    if (entry && fillSkipActive(entry, { now: opts.now, state: opts.stateOf(slot) })) waiting.push({ slot, entry });
    else fresh.push(slot);
  }
  return { fresh, waiting };
}
function nextFillSkipLedger(prev, opts) {
  const now = nowMs(opts.now);
  const today = dayKeyInTimeZone(new Date(now), SOCIAL_CADENCE_TIME_ZONE);
  const touched = /* @__PURE__ */ new Set([...opts.attempted, ...opts.skips.map((s) => s.k)]);
  const out = /* @__PURE__ */ new Map();
  for (const e of prev) {
    if (touched.has(e.k)) continue;
    if (now - e.a >= FILL_SKIP_BACKOFF_MS || now < e.a) continue;
    if (opts.openKeys && !opts.openKeys.has(e.k)) continue;
    out.set(e.k, e);
  }
  for (const s of opts.skips) out.set(s.k, s);
  return [...out.values()].filter((e) => (e.k.split("|")[0] || "") >= today).sort((a, b) => a.k.localeCompare(b.k)).slice(0, FILL_SKIP_LEDGER_MAX);
}
function fillSkipLedgerChanged(prev, next) {
  const sig = (list) => list.map((e) => `${e.k}#${e.c}#${e.s}`).sort().join(",");
  return sig(prev) !== sig(next);
}
function fillSkipLedgerRetried(prev, next) {
  const at = new Map(prev.map((e) => [e.k, e.a]));
  return next.some((e) => at.has(e.k) && Number(e.a) > Number(at.get(e.k)));
}
var CHANNEL_LABEL = {
  facebook: "Facebook",
  meta: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  google_business: "Google Business",
  youtube: "YouTube",
  tiktok: "TikTok"
};
function kindLabel(kind) {
  return kind === "video" ? "long video" : kind === "short" ? "short" : "post";
}
function dayLabel(dayKey) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dayKey);
  if (!m) return dayKey || "no day";
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" }).format(new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12))).replace(",", "");
}
function parseFillSlotKey(key) {
  const [dayKey = "", channels = "", kind = "feed"] = key.split("|");
  return { dayKey, channels: channels.split("+").filter(Boolean), kind };
}
var REASON = {
  no_video_maker: (c, k) => `Fill has no ${kindLabel(k)} maker for ${c}. Post it by hand, or turn this lane off.`,
  no_account: (c) => `${c} has no connected, healthy account. Connect it and Fill tries again.`,
  day_held: (c) => `another ${c} post holds the day. Move or remove it and Fill tries again.`,
  no_topic: () => "the brand kit gave no topic. Add audience pains, social angles or ad hooks.",
  duplicate: () => "the topic is already drafted that week.",
  draft_failed: () => "the writer refused the draft."
};
function fillSkipReason(entry) {
  const { dayKey, channels, kind } = parseFillSlotKey(entry.k);
  const channel = channels.map((c) => CHANNEL_LABEL[c] || c).join(" + ") || "This channel";
  const why = REASON[entry.c](channel, kind);
  const detail = entry.c === "draft_failed" && entry.d ? ` (${entry.d})` : "";
  return `${channel} ${kindLabel(kind)} ${dayLabel(dayKey)}: ${why}${detail}`;
}
function fillSkipSummary(ledger, opts) {
  var _a, _b;
  const groups = /* @__PURE__ */ new Map();
  for (const e of ledger) {
    const { dayKey, channels, kind } = parseFillSlotKey(e.k);
    const channel = channels.map((c) => CHANNEL_LABEL[c] || c).join(" + ") || "This channel";
    const key = `${channel}|${kind}|${e.c}`;
    const g = (_a = groups.get(key)) != null ? _a : { channel, kind, code: e.c, days: [], detail: e.d };
    g.days.push(dayKey);
    groups.set(key, g);
  }
  const lines = [...groups.values()].map((g) => {
    const days = [...new Set(g.days)].sort().map(dayLabel);
    const shown = days.length > 3 ? `${days.slice(0, 3).join(", ")} +${days.length - 3}` : days.join(", ");
    const detail = g.code === "draft_failed" && g.detail ? ` (${g.detail})` : "";
    return `${g.channel} ${kindLabel(g.kind)} (${shown}): ${REASON[g.code](g.channel, g.kind)}${detail}`;
  });
  const max = Math.max(1, (_b = opts == null ? void 0 : opts.max) != null ? _b : 6);
  return lines.length > max ? [...lines.slice(0, max), `${lines.length - max} more.`] : lines;
}
function entriesForRow(ledger, channel, kind) {
  return ledger.filter((e) => {
    const p = parseFillSlotKey(e.k);
    return p.kind === kind && p.channels.includes(channel);
  });
}
function withFillSkipRows(rows, ledger) {
  return rows.map((r) => {
    const hits = entriesForRow(ledger, r.channel, r.kind);
    if (!hits.length) return __spreadValues({}, r);
    const note = fillSkipSummary(hits, { max: 1 })[0] || "";
    return __spreadProps(__spreadValues({}, r), { fillSkipped: hits.length, fillSkipNote: note });
  });
}
function fillRunShouldLog(opts) {
  if (opts.drafted > 0) return true;
  if (opts.nextLedger) return fillSkipLedgerChanged(opts.prevLedger, opts.nextLedger) || fillSkipLedgerRetried(opts.prevLedger, opts.nextLedger);
  const prevAt = typeof opts.prevAt === "number" ? opts.prevAt : opts.prevAt ? Date.parse(opts.prevAt) : NaN;
  if (!Number.isFinite(prevAt)) return true;
  if (nowMs(opts.now) - prevAt >= FILL_SKIP_BACKOFF_MS) return true;
  return (opts.note || "") !== (opts.prevNote || "");
}

export {
  OVERLAY_TEXT_MAX,
  postOverlayText,
  isTextImagePost,
  imageOverlayFromMeta,
  IMAGE_OVERLAY_MESSAGE,
  IMAGE_OVERLAY_WARNING,
  isCfjcWorkspace,
  isFcwWorkspace,
  draftNetworksForWorkspace,
  workspaceSocialChannels,
  coerceNetworksForWorkspace,
  SOCIAL_CADENCE_TIME_ZONE,
  dayKeyInTimeZone,
  zonedWallTime,
  addCalendarDays,
  startOfIsoWeekYmd,
  cadenceChannelsEquivalent,
  planChannelForNetwork,
  storeNetworkForPlanChannel,
  FILL_SKIP_BACKOFF_MS,
  FILL_SKIP_LEDGER_MAX,
  FILL_SKIP_CODES,
  fillSlotKey,
  fillSkipState,
  parseFillSkipLedger,
  fillSkipActive,
  partitionFillSlots,
  nextFillSkipLedger,
  fillSkipLedgerChanged,
  fillSkipLedgerRetried,
  parseFillSlotKey,
  fillSkipReason,
  fillSkipSummary,
  withFillSkipRows,
  fillRunShouldLog
};
