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
  BLOG_POSTING_WEEKDAY: () => BLOG_POSTING_WEEKDAY,
  applyBlogScheduleIntent: () => applyBlogScheduleIntent,
  blogFillOccupancy: () => blogFillOccupancy,
  blogWeekKey: () => blogWeekKey,
  dayKeyFromLocal: () => dayKeyFromLocal,
  isBlogScheduled: () => isBlogScheduled,
  listBlogCadenceSlots: () => listBlogCadenceSlots,
  nextBlogCadenceSlot: () => nextBlogCadenceSlot,
  occupiedBlogWeekKeys: () => occupiedBlogWeekKeys,
  openBlogCadenceSlots: () => openBlogCadenceSlots,
  pickBlogCadenceSlot: () => pickBlogCadenceSlot,
  snapToBlogCadenceSlot: () => snapToBlogCadenceSlot,
  toLocalInput: () => toLocalInput
});
module.exports = __toCommonJS(schedule_entry_exports);

// src/cadence.ts
var BLOG_POSTING_WEEKDAY = 2;
var BLOG_POSTING_HOUR = 9;
var BLOG_POSTING_MINUTE = 30;
var BLOG_FILL_WINDOW_WEEKS = 4;
function toLocalInput(value) {
  const d = typeof value === "string" ? new Date(value) : value;
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function dayKeyFromLocal(localValue) {
  return localValue.slice(0, 10);
}
function isoWeekday(d) {
  return d.getDay() || 7;
}
function blogWeekKey(from) {
  const d = typeof from === "string" ? new Date(from.includes("T") ? from : `${from}T12:00:00`) : new Date(from);
  const utc = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((utc.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
  return `${utc.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}
function slotLabel(d) {
  const day = d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
  const time = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  return `${day} \xB7 ${time}`;
}
function nextBlogCadenceSlot(now = /* @__PURE__ */ new Date()) {
  const start = new Date(now);
  start.setSeconds(0, 0);
  for (let add = 0; add < 21; add++) {
    const d = new Date(start);
    d.setDate(start.getDate() + add);
    d.setHours(BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE, 0, 0);
    if (d.getTime() <= now.getTime()) continue;
    if (isoWeekday(d) === BLOG_POSTING_WEEKDAY) return toLocalInput(d);
  }
  const fallback = new Date(now);
  fallback.setDate(fallback.getDate() + 7);
  fallback.setHours(BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE, 0, 0);
  return toLocalInput(fallback);
}
function snapToBlogCadenceSlot(localValue, now = /* @__PURE__ */ new Date()) {
  const parsed = localValue ? new Date(localValue) : /* @__PURE__ */ new Date(NaN);
  if (Number.isNaN(parsed.getTime())) return nextBlogCadenceSlot(now);
  const day = new Date(parsed);
  day.setHours(BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE, 0, 0);
  if (isoWeekday(day) === BLOG_POSTING_WEEKDAY && day.getTime() > now.getTime()) {
    return toLocalInput(day);
  }
  return nextBlogCadenceSlot(day.getTime() > now.getTime() ? day : now);
}
function listBlogCadenceSlots(count = 12, now = /* @__PURE__ */ new Date()) {
  const out = [];
  const cursor = new Date(now);
  cursor.setSeconds(0, 0);
  for (let add = 0; add < 120 && out.length < count; add++) {
    const d = new Date(cursor);
    d.setDate(cursor.getDate() + add);
    d.setHours(BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE, 0, 0);
    if (d.getTime() <= now.getTime()) continue;
    if (isoWeekday(d) !== BLOG_POSTING_WEEKDAY) continue;
    const value = toLocalInput(d);
    out.push({
      value,
      dayKey: dayKeyFromLocal(value),
      weekKey: blogWeekKey(d),
      label: slotLabel(d)
    });
  }
  return out;
}
function occupiedBlogWeekKeys(posts, opts) {
  const keys = /* @__PURE__ */ new Set();
  for (const p of posts) {
    if ((opts == null ? void 0 : opts.excludeId) && p.id === opts.excludeId) continue;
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
  return listBlogCadenceSlots((_a = opts == null ? void 0 : opts.count) != null ? _a : 12, opts == null ? void 0 : opts.now).filter(
    (s) => !taken.has(s.weekKey) || s.weekKey === keep
  );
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
  return new Date(post.scheduledAt).getTime() > now.getTime();
}

// src/schedule.ts
function applyBlogScheduleIntent(opts) {
  var _a, _b;
  const date = String(opts.date || "").trim().slice(0, 10);
  if (!opts.wantActive) {
    const keep = opts.scheduledAt == null || opts.scheduledAt === "" ? null : opts.scheduledAt;
    if (!keep) return { active: false, scheduledAt: null, date };
    const when2 = new Date(keep);
    if (Number.isNaN(when2.getTime()) || when2.getTime() <= ((_a = opts.now) != null ? _a : /* @__PURE__ */ new Date()).getTime()) {
      return { active: false, scheduledAt: null, date };
    }
    return { active: false, scheduledAt: when2.toISOString(), date: dayKeyFromLocal(toLocalInput(when2)) };
  }
  const raw = opts.scheduledAt;
  if (raw == null || raw === "") return { active: true, scheduledAt: null, date };
  const when = new Date(raw);
  if (Number.isNaN(when.getTime())) return { active: true, scheduledAt: null, date };
  const local = toLocalInput(when);
  const day = dayKeyFromLocal(local);
  const now = (_b = opts.now) != null ? _b : /* @__PURE__ */ new Date();
  if (when.getTime() > now.getTime()) {
    return { active: false, scheduledAt: when.toISOString(), date: day };
  }
  return { active: true, scheduledAt: null, date: day };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BLOG_FILL_WINDOW_WEEKS,
  BLOG_POSTING_HOUR,
  BLOG_POSTING_MINUTE,
  BLOG_POSTING_WEEKDAY,
  applyBlogScheduleIntent,
  blogFillOccupancy,
  blogWeekKey,
  dayKeyFromLocal,
  isBlogScheduled,
  listBlogCadenceSlots,
  nextBlogCadenceSlot,
  occupiedBlogWeekKeys,
  openBlogCadenceSlots,
  pickBlogCadenceSlot,
  snapToBlogCadenceSlot,
  toLocalInput
});
