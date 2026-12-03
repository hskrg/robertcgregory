"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/schedule-entry.ts
var schedule_entry_exports = {};
__export(schedule_entry_exports, {
  BLOG_FILL_WINDOW_WEEKS: () => BLOG_FILL_WINDOW_WEEKS,
  BLOG_POSTING_HOUR: () => BLOG_POSTING_HOUR,
  BLOG_POSTING_MINUTE: () => BLOG_POSTING_MINUTE,
  BLOG_POSTING_TIME_ZONE: () => BLOG_POSTING_TIME_ZONE,
  BLOG_POSTING_WEEKDAY: () => BLOG_POSTING_WEEKDAY,
  applyBlogScheduleIntent: () => applyBlogScheduleIntent,
  blogCadenceSlotAt: () => blogCadenceSlotAt,
  blogFillOccupancy: () => blogFillOccupancy,
  blogSlotInstant: () => blogSlotInstant,
  blogSlotIso: () => blogSlotIso,
  blogTodaySlot: () => blogTodaySlot,
  blogWeekKey: () => blogWeekKey,
  blogZonedInstant: () => blogZonedInstant,
  dayKeyFromLocal: () => dayKeyFromLocal,
  formatBlogSlotWhen: () => formatBlogSlotWhen,
  isBlogScheduled: () => isBlogScheduled,
  listBlogCadenceSlots: () => listBlogCadenceSlots,
  nextBlogCadenceSlot: () => nextBlogCadenceSlot,
  nextOpenBlogSlot: () => nextOpenBlogSlot,
  normalizeBlogSlotIso: () => normalizeBlogSlotIso,
  occupiedBlogWeekKeys: () => occupiedBlogWeekKeys,
  openBlogCadenceSlots: () => openBlogCadenceSlots,
  pickBlogCadenceSlot: () => pickBlogCadenceSlot,
  snapToBlogCadenceSlot: () => snapToBlogCadenceSlot,
  toLocalInput: () => toLocalInput,
  uniqueBlogSlug: () => uniqueBlogSlug
});
module.exports = __toCommonJS(schedule_entry_exports);

// src/cadence.ts
var BLOG_POSTING_WEEKDAY = 2;
var BLOG_POSTING_HOUR = 9;
var BLOG_POSTING_MINUTE = 30;
var BLOG_POSTING_TIME_ZONE = "America/New_York";
var BLOG_FILL_WINDOW_WEEKS = 4;
var wallFormat = /* @__PURE__ */ new Map();
function wallFormatter(timeZone) {
  let f = wallFormat.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    });
    wallFormat.set(timeZone, f);
  }
  return f;
}
function wallOf(d, timeZone = BLOG_POSTING_TIME_ZONE) {
  const parts = {};
  for (const p of wallFormatter(timeZone).formatToParts(d)) {
    if (p.type !== "literal") parts[p.type] = Number(p.value);
  }
  return {
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour === 24 ? 0 : parts.hour,
    minute: parts.minute
  };
}
function blogZonedInstant(year, month, day, hour, minute, timeZone = BLOG_POSTING_TIME_ZONE) {
  const target = Date.UTC(year, month - 1, day, hour, minute);
  let guess = target;
  for (let i = 0; i < 3; i++) {
    const w = wallOf(new Date(guess), timeZone);
    const seen = Date.UTC(w.year, w.month - 1, w.day, w.hour, w.minute);
    const diff = target - seen;
    if (diff === 0) break;
    guess += diff;
  }
  return new Date(guess);
}
var pad = (n) => String(n).padStart(2, "0");
var HAS_ZONE = /(?:[zZ]|[+-]\d{2}:?\d{2})$/;
var WALL_VALUE = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::\d{2}(?:\.\d+)?)?)?$/;
function toLocalInput(value) {
  const d = typeof value === "string" ? blogSlotInstant(value) : value;
  if (Number.isNaN(d.getTime())) return "";
  const w = wallOf(d);
  return `${w.year}-${pad(w.month)}-${pad(w.day)}T${pad(w.hour)}:${pad(w.minute)}`;
}
function blogSlotInstant(value) {
  if (value instanceof Date) return new Date(value.getTime());
  const raw = String(value || "").trim();
  if (!raw) return /* @__PURE__ */ new Date(NaN);
  if (HAS_ZONE.test(raw)) return new Date(raw);
  const m = WALL_VALUE.exec(raw);
  if (!m) return new Date(raw);
  const hour = m[4] === void 0 ? BLOG_POSTING_HOUR : Number(m[4]);
  const minute = m[5] === void 0 ? BLOG_POSTING_MINUTE : Number(m[5]);
  return blogZonedInstant(Number(m[1]), Number(m[2]), Number(m[3]), hour, minute);
}
function blogSlotIso(value) {
  const d = blogSlotInstant(value);
  return Number.isNaN(d.getTime()) ? "" : d.toISOString();
}
function normalizeBlogSlotIso(value) {
  if (value == null || value === "") return null;
  const d = blogSlotInstant(value);
  if (Number.isNaN(d.getTime())) return null;
  const w = wallOf(d);
  return blogZonedInstant(w.year, w.month, w.day, BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE).toISOString();
}
function dayKeyFromLocal(localValue) {
  return localValue.slice(0, 10);
}
function weekdayOfDay(year, month, day) {
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay() || 7;
}
function calendarDay(from) {
  if (typeof from === "string") {
    const raw = from.trim();
    const m = WALL_VALUE.exec(raw);
    if (m && !HAS_ZONE.test(raw)) return [Number(m[1]), Number(m[2]), Number(m[3])];
    const w2 = wallOf(new Date(raw));
    return [w2.year, w2.month, w2.day];
  }
  const w = wallOf(from);
  return [w.year, w.month, w.day];
}
function blogWeekKey(from) {
  const [y, m, d] = calendarDay(from);
  const utc = new Date(Date.UTC(y, m - 1, d));
  const day = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((utc.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
  return `${utc.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}
function formatBlogSlotWhen(value) {
  if (value == null || value === "") return "";
  const d = blogSlotInstant(value);
  if (Number.isNaN(d.getTime())) return String(value);
  const day = new Intl.DateTimeFormat("en-US", {
    timeZone: BLOG_POSTING_TIME_ZONE,
    weekday: "short",
    month: "short",
    day: "numeric"
  }).format(d);
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: BLOG_POSTING_TIME_ZONE,
    hour: "numeric",
    minute: "2-digit"
  }).format(d);
  return `${day} \xB7 ${time} ET`;
}
function slotFor(instant) {
  const value = toLocalInput(instant);
  return {
    value,
    iso: instant.toISOString(),
    dayKey: dayKeyFromLocal(value),
    weekKey: blogWeekKey(instant),
    label: formatBlogSlotWhen(instant)
  };
}
function blogCadenceSlotAt(value) {
  const iso = normalizeBlogSlotIso(value);
  return iso ? slotFor(new Date(iso)) : null;
}
function* tuesdaySlotsAfter(now, maxDays) {
  const start = wallOf(now);
  for (let add = 0; add < maxDays; add++) {
    if (weekdayOfDay(start.year, start.month, start.day + add) !== BLOG_POSTING_WEEKDAY) continue;
    const at = blogZonedInstant(start.year, start.month, start.day + add, BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE);
    if (at.getTime() <= now.getTime()) continue;
    yield at;
  }
}
function nextBlogCadenceSlot(now = /* @__PURE__ */ new Date()) {
  for (const at of tuesdaySlotsAfter(now, 21)) return toLocalInput(at);
  const w = wallOf(now);
  return toLocalInput(blogZonedInstant(w.year, w.month, w.day + 7, BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE));
}
function snapToBlogCadenceSlot(localValue, now = /* @__PURE__ */ new Date()) {
  const parsed = localValue ? blogSlotInstant(localValue) : /* @__PURE__ */ new Date(NaN);
  if (Number.isNaN(parsed.getTime())) return nextBlogCadenceSlot(now);
  const [y, m, d] = calendarDay(localValue);
  const day = blogZonedInstant(y, m, d, BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE);
  if (weekdayOfDay(y, m, d) === BLOG_POSTING_WEEKDAY && day.getTime() > now.getTime()) {
    return toLocalInput(day);
  }
  return nextBlogCadenceSlot(day.getTime() > now.getTime() ? day : now);
}
function listBlogCadenceSlots(count = 12, now = /* @__PURE__ */ new Date()) {
  const out = [];
  for (const at of tuesdaySlotsAfter(now, Math.max(120, count * 7 + 7))) {
    if (out.length >= count) break;
    out.push(slotFor(at));
  }
  return out;
}
function blogTodaySlot(now = /* @__PURE__ */ new Date()) {
  const w = wallOf(now);
  if (weekdayOfDay(w.year, w.month, w.day) !== BLOG_POSTING_WEEKDAY) return null;
  return slotFor(blogZonedInstant(w.year, w.month, w.day, BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE));
}
function occupiedBlogWeekKeys(posts, opts) {
  const keys = /* @__PURE__ */ new Set();
  for (const p of posts) {
    if ((opts == null ? void 0 : opts.excludeId) && p.id === opts.excludeId) continue;
    if (p.archived) continue;
    if (!p.active && p.held) continue;
    if (p.scheduledAt) {
      keys.add(blogWeekKey(p.scheduledAt));
      continue;
    }
    if (p.active && p.date) keys.add(blogWeekKey(p.date));
  }
  return keys;
}
function openBlogCadenceSlots(posts, opts) {
  var _a;
  const taken = occupiedBlogWeekKeys(posts, opts);
  const keep = (opts == null ? void 0 : opts.keepLocal) ? blogWeekKey(snapToBlogCadenceSlot(opts.keepLocal, opts == null ? void 0 : opts.now)) : null;
  const open = listBlogCadenceSlots((_a = opts == null ? void 0 : opts.count) != null ? _a : 12, opts == null ? void 0 : opts.now).filter(
    (s) => !taken.has(s.weekKey) || s.weekKey === keep
  );
  const today = (opts == null ? void 0 : opts.includeToday) ? blogTodaySlot(opts == null ? void 0 : opts.now) : null;
  if (today && !taken.has(today.weekKey) && !open.some((s) => s.weekKey === today.weekKey)) return [today, ...open];
  return open;
}
function nextOpenBlogSlot(posts, opts) {
  var _a, _b;
  return (_b = openBlogCadenceSlots(posts, { count: (_a = opts == null ? void 0 : opts.count) != null ? _a : BLOG_FILL_WINDOW_WEEKS, now: opts == null ? void 0 : opts.now })[0]) != null ? _b : null;
}
function blogFillOccupancy(posts, opts) {
  var _a;
  const required = (_a = opts == null ? void 0 : opts.count) != null ? _a : BLOG_FILL_WINDOW_WEEKS;
  const window = listBlogCadenceSlots(required, opts == null ? void 0 : opts.now);
  const taken = occupiedBlogWeekKeys(posts);
  const slots = window.filter((s) => !taken.has(s.weekKey));
  return {
    required,
    filled: required - slots.length,
    open: slots.length,
    slots
  };
}
function pickBlogCadenceSlot(posts, opts) {
  var _a;
  const open = openBlogCadenceSlots(posts, {
    excludeId: opts == null ? void 0 : opts.excludeId,
    keepLocal: (opts == null ? void 0 : opts.keepLocal) || void 0,
    now: opts == null ? void 0 : opts.now
  });
  if (opts == null ? void 0 : opts.keepLocal) {
    const snapped = snapToBlogCadenceSlot(opts.keepLocal, opts == null ? void 0 : opts.now);
    if (open.some((s) => s.value === snapped)) return snapped;
  }
  return ((_a = open[0]) == null ? void 0 : _a.value) || nextBlogCadenceSlot(opts == null ? void 0 : opts.now);
}
function isBlogScheduled(post, now = /* @__PURE__ */ new Date()) {
  if (post.active) return false;
  if (!post.scheduledAt) return false;
  return blogSlotInstant(post.scheduledAt).getTime() > now.getTime();
}

// src/schedule.ts
function applyBlogScheduleIntent(opts) {
  var _a;
  const date = String(opts.date || "").trim().slice(0, 10);
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const slot = (raw2) => {
    if (raw2 == null || raw2 === "") return null;
    const iso = normalizeBlogSlotIso(raw2);
    if (!iso) return null;
    const when2 = blogSlotInstant(iso);
    return Number.isNaN(when2.getTime()) ? null : when2;
  };
  if (!opts.wantActive) {
    const when2 = slot(opts.scheduledAt);
    if (!when2 || when2.getTime() <= now.getTime()) return { active: false, scheduledAt: null, date };
    return { active: false, scheduledAt: when2.toISOString(), date: dayKeyFromLocal(toLocalInput(when2)) };
  }
  const raw = opts.scheduledAt;
  if (raw == null || raw === "") return { active: true, scheduledAt: null, date };
  const when = slot(raw);
  if (!when) return { active: true, scheduledAt: null, date };
  const day = dayKeyFromLocal(toLocalInput(when));
  if (when.getTime() > now.getTime()) {
    return { active: false, scheduledAt: when.toISOString(), date: day };
  }
  return { active: true, scheduledAt: null, date: day };
}

// src/slug.ts
function uniqueBlogSlug(base, taken, maxLength = 80) {
  const clean = String(base || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, maxLength) || "post";
  const used = new Set([...taken].map((slug) => String(slug || "").toLowerCase()));
  if (!used.has(clean)) return clean;
  for (let n = 2; n < 1e3; n++) {
    const suffix = `-${n}`;
    const candidate = `${clean.slice(0, maxLength - suffix.length).replace(/-+$/, "")}${suffix}`;
    if (!used.has(candidate)) return candidate;
  }
  return `${clean.slice(0, maxLength - 14)}-${Date.now()}`;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BLOG_FILL_WINDOW_WEEKS,
  BLOG_POSTING_HOUR,
  BLOG_POSTING_MINUTE,
  BLOG_POSTING_TIME_ZONE,
  BLOG_POSTING_WEEKDAY,
  applyBlogScheduleIntent,
  blogCadenceSlotAt,
  blogFillOccupancy,
  blogSlotInstant,
  blogSlotIso,
  blogTodaySlot,
  blogWeekKey,
  blogZonedInstant,
  dayKeyFromLocal,
  formatBlogSlotWhen,
  isBlogScheduled,
  listBlogCadenceSlots,
  nextBlogCadenceSlot,
  nextOpenBlogSlot,
  normalizeBlogSlotIso,
  occupiedBlogWeekKeys,
  openBlogCadenceSlots,
  pickBlogCadenceSlot,
  snapToBlogCadenceSlot,
  toLocalInput,
  uniqueBlogSlug
});
