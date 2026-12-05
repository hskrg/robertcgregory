"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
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

// src/index.ts
var src_exports = {};
__export(src_exports, {
  ANALYTICS_DESK: () => ANALYTICS_DESK,
  APPS: () => APPS,
  AURAFLUX_JOBS_DESK: () => AURAFLUX_JOBS_DESK,
  AURAFLUX_STAFF: () => AURAFLUX_STAFF,
  BLOG_DESK: () => BLOG_DESK,
  BUSINESS_ROCKET_STAFF: () => BUSINESS_ROCKET_STAFF,
  DEFAULT_HSKRG_ORIGIN: () => DEFAULT_HSKRG_ORIGIN,
  HOLDCO_BRAND_IDS: () => HOLDCO_BRAND_IDS,
  HOLDCO_BRAND_LABELS: () => HOLDCO_BRAND_LABELS,
  MUTE_NOTE_MAX: () => MUTE_NOTE_MAX,
  MUTE_NOTE_MIN: () => MUTE_NOTE_MIN,
  PAVILION_STAFF: () => PAVILION_STAFF,
  RCG_DEFAULT_MODULES: () => RCG_DEFAULT_MODULES,
  RCG_MODULE_DESK: () => RCG_MODULE_DESK,
  RCG_STAFF: () => RCG_STAFF,
  STAFF_ANALYTICS_HREF: () => STAFF_ANALYTICS_HREF,
  STAFF_BAR: () => STAFF_BAR,
  STAFF_BAR_DESKS: () => STAFF_BAR_DESKS,
  STAFF_COMMS_LABELS: () => STAFF_COMMS_LABELS,
  STAFF_COMMS_PATHS: () => STAFF_COMMS_PATHS,
  STAFF_FONT_SCALE_DEFAULT: () => STAFF_FONT_SCALE_DEFAULT,
  STAFF_FONT_SCALE_VAR: () => STAFF_FONT_SCALE_VAR,
  STAFF_HOME: () => STAFF_HOME,
  STAFF_HOME_HREF: () => STAFF_HOME_HREF,
  STAFF_SHELL_BRANDS: () => STAFF_SHELL_BRANDS,
  STAFF_SHELL_CSS: () => STAFF_SHELL_CSS,
  STAFF_SHELL_STYLE_ID: () => STAFF_SHELL_STYLE_ID,
  STAFF_TEXT_FLOOR_REM: () => STAFF_TEXT_FLOOR_REM,
  STAFF_TYPE_SCALE_CSS: () => STAFF_TYPE_SCALE_CSS,
  STAFF_TYPE_SCALE_STYLE_ID: () => STAFF_TYPE_SCALE_STYLE_ID,
  activeMuteFor: () => activeMuteFor,
  activeStaffDeskId: () => activeStaffDeskId,
  applyStaffNotificationMutes: () => applyStaffNotificationMutes,
  buildStaffShell: () => buildStaffShell,
  createStaffNotificationMute: () => createStaffNotificationMute,
  cronFailureNotifications: () => cronFailureNotifications,
  deskDiscrepancyNotifications: () => deskDiscrepancyNotifications,
  deskMorningReportLines: () => deskMorningReportLines,
  galleryLowNotifications: () => galleryLowNotifications,
  holdcoBrandSwitcherItems: () => holdcoBrandSwitcherItems,
  isExternalHref: () => isExternalHref,
  locateStaffDesk: () => locateStaffDesk,
  marketingDeskLinks: () => marketingDeskLinks,
  marketingSiteApplies: () => marketingSiteApplies,
  muteIsCurrent: () => muteIsCurrent,
  normalizeAlertText: () => normalizeAlertText,
  portalApplies: () => portalApplies,
  rcgStaffBrand: () => rcgStaffBrand,
  seoAlertNotifications: () => seoAlertNotifications,
  shouldPingStaffNotification: () => shouldPingStaffNotification,
  socialGuardrailNotifications: () => socialGuardrailNotifications,
  sortStaffNotifications: () => sortStaffNotifications,
  staffAlertBannerText: () => staffAlertBannerText,
  staffAlertBannerWithMutes: () => staffAlertBannerWithMutes,
  staffHome: () => staffHome,
  staffNotificationFingerprint: () => staffNotificationFingerprint,
  staffShellThemeVars: () => staffShellThemeVars,
  validateMuteInput: () => validateMuteInput,
  visibleStaffBar: () => visibleStaffBar
});
module.exports = __toCommonJS(src_exports);

// src/comms-labels.ts
var STAFF_COMMS_LABELS = {
  /** Cold outreach (Focus touch 1 and follow-ups). */
  outboundSequences: "Outbound sequences",
  /** Opt-in drips (welcome + follow-ups after a form signup). Replaces Newsletter / Drip. */
  nurtureSequences: "Nurture sequences",
  /** Trigger-based flows (opened, clicked, replied, booked, purchased). */
  automations: "Automations",
  /** One-off sends to a list. */
  broadcasts: "Broadcasts",
  /** Live brand mailbox: inbox, threads, reply, one-off compose. */
  messages: "Messages"
};
var STAFF_COMMS_PATHS = {
  outboundSequences: "/staff/outbound-sequences",
  nurtureSequences: "/staff/nurture-sequences",
  /** Brand mailbox inbox and one-off compose. */
  messages: "/staff/messages",
  /** Legacy paths kept as aliases. */
  outboundLegacy: "/staff/outbound",
  newsletterLegacy: "/staff/newsletter"
};

// src/notifications.ts
var clip = (s, n) => s.length > n ? `${s.slice(0, n - 1).trimEnd()}\u2026` : s;
function seoAlertNotifications(opts) {
  return opts.alerts.map((a) => {
    var _a;
    return {
      id: `seo:${opts.workspaceId}:${a.key}`,
      source: "seo",
      brand: opts.brand,
      severity: a.severity === "high" ? "error" : "warning",
      title: clip(`SEO: ${a.title}`, 220),
      href: opts.href,
      firstSeen: (_a = opts.checkedAt) != null ? _a : null,
      resolved: false
    };
  });
}
function cronFailureNotifications(opts) {
  return opts.runs.filter((r) => !r.ok).map((r) => {
    const name = r.lane ? `${r.lane}/${r.job}` : r.job;
    return {
      id: `cron:${name}`,
      source: "cron",
      brand: opts.brand,
      severity: "error",
      title: clip(`Cron ${name} failed${r.note ? `: ${r.note}` : ""}`, 220),
      href: opts.href,
      firstSeen: r.at,
      resolved: false
    };
  });
}
function socialGuardrailNotifications(opts) {
  var _a, _b;
  const since = ((_a = opts.now) != null ? _a : Date.now()) - ((_b = opts.days) != null ? _b : 7) * 864e5;
  return opts.events.filter((e) => Date.parse(e.createdAt) >= since).map((e) => ({
    id: `social:${opts.workspaceId}:${e.id}`,
    source: "social",
    brand: opts.brand,
    severity: e.severity === "critical" || e.severity === "error" ? "error" : "warning",
    title: clip(`Social guardrail: ${e.message}`, 220),
    href: opts.href,
    firstSeen: e.createdAt,
    resolved: false
  }));
}
function galleryLowNotifications(opts) {
  return opts.summaries.filter((s) => s.low.length > 0).map((s) => ({
    id: `gallery:${s.brand}`,
    source: "gallery",
    brand: s.brand,
    severity: "warning",
    title: clip(`Gallery low: ${s.low.join(", ")}. Run the gallery capture or add assets.`, 220),
    href: opts.href,
    firstSeen: null,
    resolved: false
  }));
}
function deskDiscrepancyNotifications(opts) {
  const what = {
    unverified: "not live on the platform",
    mismatch: "live, but media or caption differs",
    failed: "failed",
    skipped: "skipped"
  };
  return opts.items.map(({ kind, event: e }) => {
    const where = e.channel ? `${e.channel} ` : "";
    const detail = e.error || e.request;
    return {
      id: `desk:${e.workspaceId}:${e.desk}:${e.objectId}:${kind}`,
      source: "desk",
      brand: e.brand,
      severity: kind === "skipped" ? "warning" : "error",
      title: clip(`${e.desk === "social" ? "Social" : e.desk[0].toUpperCase() + e.desk.slice(1)} ${where}${e.action.replace(/_/g, " ")} ${what[kind]}${detail ? `: ${detail}` : ""}`, 220),
      href: opts.hrefFor(e.id),
      firstSeen: e.at,
      resolved: false
    };
  });
}
function deskMorningReportLines(items) {
  const byBrand = /* @__PURE__ */ new Map();
  for (const n of items) {
    if (n.source !== "desk") continue;
    const list = byBrand.get(n.brand);
    if (list) list.push(n);
    else byBrand.set(n.brand, [n]);
  }
  const lines = [];
  for (const [brand, list] of [...byBrand.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    const count = (k) => list.filter((n) => n.id.endsWith(`:${k}`)).length;
    const parts = [
      [count("unverified"), "not live"],
      [count("mismatch"), "mismatch"],
      [count("failed"), "failed"],
      [count("skipped"), "skip"]
    ].filter(([n]) => Number(n) > 0).map(([n, label]) => `${n} ${label}${Number(n) > 1 && label === "skip" ? "s" : ""}`);
    lines.push(`${brand}: ${parts.join(", ")} (desk log)`);
  }
  return lines;
}
var SOURCE_LABELS = {
  seo: "SEO health",
  cron: "cron failures",
  social: "social guardrails",
  fleet: "Fleet setup",
  gallery: "gallery",
  desk: "desk log"
};
function sortStaffNotifications(items) {
  const seen = /* @__PURE__ */ new Set();
  return [...items].filter((n) => !seen.has(n.id) && Boolean(seen.add(n.id))).sort(
    (a, b) => {
      var _a, _b;
      return (a.severity === b.severity ? 0 : a.severity === "error" ? -1 : 1) || (Date.parse((_a = b.firstSeen) != null ? _a : "") || 0) - (Date.parse((_b = a.firstSeen) != null ? _b : "") || 0);
    }
  );
}
function staffAlertBannerText(items) {
  if (!items.length) return null;
  const sources = [...new Set(items.map((n) => n.source))].map((s) => SOURCE_LABELS[s]);
  return `${items.length} open alert${items.length === 1 ? "" : "s"} (${sources.join(", ")})`;
}

// src/notification-mutes.ts
var MUTE_NOTE_MIN = 3;
var MUTE_NOTE_MAX = 500;
function normalizeAlertText(text) {
  return text.toLowerCase().replace(/\d{4}-\d{2}-\d{2}([t ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(z|[+-]\d{2}:?\d{2})?)?/g, "<time>").replace(/\b\d{1,2}:\d{2}(:\d{2})?\s*(am|pm)?\b/g, "<time>").replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/g, "<id>").replace(/\b(?=[0-9a-z_-]*\d)[0-9a-z_-]{16,}\b/g, "<id>").replace(/\b\d{5,}\b/g, "<n>").replace(/\s+/g, " ").trim();
}
function hash53(str) {
  let h1 = 3735928559;
  let h2 = 1103547991;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
  h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
function staffNotificationFingerprint(n) {
  return `v1:${hash53([n.id, n.source, n.severity, normalizeAlertText(n.title)].join("|"))}`;
}
function muteIsCurrent(mute, now = Date.now()) {
  if (!mute.until) return true;
  const t = Date.parse(mute.until);
  return Number.isFinite(t) && t > now;
}
function activeMuteFor(n, mutes, now = Date.now()) {
  var _a;
  const fp = staffNotificationFingerprint(n);
  return (_a = mutes.find((m) => m.id === n.id && m.fingerprint === fp && muteIsCurrent(m, now))) != null ? _a : null;
}
function applyStaffNotificationMutes(items, mutes, now = Date.now()) {
  const open = [];
  const muted = [];
  const used = /* @__PURE__ */ new Set();
  for (const n of items) {
    const mute = activeMuteFor(n, mutes, now);
    if (mute) {
      used.add(mute);
      muted.push(__spreadProps(__spreadValues({}, n), { mute }));
    } else open.push(n);
  }
  const liveIds = new Set(items.map((n) => n.id));
  const stale = mutes.filter((m) => !used.has(m) && (liveIds.has(m.id) || !muteIsCurrent(m, now)));
  return { open, muted, stale };
}
function shouldPingStaffNotification(n, mutes, now = Date.now()) {
  return !activeMuteFor(n, mutes, now);
}
function staffAlertBannerWithMutes(items, mutes, now = Date.now()) {
  const split = applyStaffNotificationMutes(items, mutes, now);
  const base = staffAlertBannerText(split.open);
  const text = base && split.muted.length ? `${base} \xB7 ${split.muted.length} muted` : base;
  return __spreadValues({ text }, split);
}
function validateMuteInput(input, now = Date.now()) {
  if (typeof input.id !== "string" || !input.id.trim()) return "Alert id is required.";
  const note = typeof input.note === "string" ? input.note.trim() : "";
  if (note.length < MUTE_NOTE_MIN) return "Add a short note saying why this alert is muted.";
  if (note.length > MUTE_NOTE_MAX) return `Keep the note under ${MUTE_NOTE_MAX} characters.`;
  if (input.until != null && input.until !== "") {
    if (typeof input.until !== "string") return "Until must be a date.";
    const t = Date.parse(input.until);
    if (!Number.isFinite(t)) return "Until must be a date.";
    if (t <= now) return "Until must be in the future.";
  }
  return null;
}
function createStaffNotificationMute(opts) {
  var _a;
  const until = opts.until ? new Date(Date.parse(opts.until)).toISOString() : null;
  return {
    id: opts.item.id,
    fingerprint: staffNotificationFingerprint(opts.item),
    note: opts.note.trim().slice(0, MUTE_NOTE_MAX),
    mutedBy: opts.mutedBy,
    mutedAt: new Date((_a = opts.now) != null ? _a : Date.now()).toISOString(),
    until
  };
}

// src/shell-model.ts
var STAFF_HOME_HREF = "/staff";
var STAFF_ANALYTICS_HREF = "/staff/analytics";
var ANALYTICS_DESK = {
  id: "analytics",
  label: "Analytics",
  moduleId: null,
  blurb: "Owners only. Traffic, social, SEO, email and leads for this brand, with drill-down and CSV.",
  href: STAFF_ANALYTICS_HREF
};
var HOME_DESK = {
  id: "home",
  label: "Home",
  blurb: "",
  pages: [{ label: "Home", href: STAFF_HOME_HREF }],
  also: [],
  ownerOnly: false
};
var BRAND_TOOLS = { id: "tools", label: "Brand tools", blurb: "Tools only this brand uses." };
function sharedDeskOn(brand, id) {
  var _a;
  if ((_a = brand.hiddenDesks) == null ? void 0 : _a.includes(id)) return false;
  if (brand.onlyDesks && !brand.onlyDesks.includes(id)) return false;
  return true;
}
function moduleOn(viewer, moduleId) {
  var _a;
  const modules = (_a = viewer.modules) != null ? _a : "all";
  return moduleId == null || modules === "all" || modules.includes(moduleId);
}
function toDesk(brand, desk) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const label = (_b = (_a = brand.labels) == null ? void 0 : _a[desk.id]) != null ? _b : desk.label;
  const pages = (_f = (_d = (_c = brand.pages) == null ? void 0 : _c[desk.id]) != null ? _d : desk.pages) != null ? _f : [{ label, href: (_e = desk.href) != null ? _e : `/staff/${desk.id}` }];
  return {
    id: desk.id,
    label,
    blurb: (_h = (_g = brand.blurbs) == null ? void 0 : _g[desk.id]) != null ? _h : desk.blurb,
    pages: pages.map((page) => __spreadValues({}, page)),
    also: [...(_i = desk.also) != null ? _i : [], ...(_k = (_j = brand.also) == null ? void 0 : _j[desk.id]) != null ? _k : []].map((source) => new RegExp(source)),
    ownerOnly: (_l = desk.ownerOnly) != null ? _l : false
  };
}
function analyticsDesk(brand) {
  var _a;
  if (brand.analytics === false) return null;
  return toDesk(brand, __spreadProps(__spreadValues({}, ANALYTICS_DESK), { href: (_a = brand.analyticsHref) != null ? _a : ANALYTICS_DESK.href, ownerOnly: true }));
}
function allGroups(brand) {
  var _a;
  const groups = STAFF_HOME.map((group) => ({
    id: group.id,
    label: group.label,
    blurb: group.blurb,
    desks: group.desks.filter((desk) => sharedDeskOn(brand, desk.id)).map((desk) => toDesk(brand, desk))
  }));
  const analytics = analyticsDesk(brand);
  if (analytics) {
    const marketing = groups.find((group) => group.id === "marketing");
    if (marketing) {
      const scorecard = marketing.desks.findIndex((desk) => desk.id === "marketing-scorecard");
      marketing.desks.splice(scorecard === -1 ? marketing.desks.length : scorecard + 1, 0, analytics);
    } else {
      groups.splice(Math.max(groups.length - 1, 0), 0, {
        id: "marketing",
        label: "Marketing",
        blurb: "Results across the marketing desks.",
        desks: [analytics]
      });
    }
  }
  const own = ((_a = brand.brandDesks) != null ? _a : []).map((desk) => toDesk(brand, desk));
  if (own.length) {
    const admin = groups.findIndex((group) => group.id === "admin");
    groups.splice(admin === -1 ? groups.length : admin, 0, __spreadProps(__spreadValues({}, BRAND_TOOLS), { desks: own }));
  }
  return groups.filter((group) => group.desks.length > 0);
}
function buildStaffShell(brand, viewer) {
  var _a, _b;
  const visible = (desk) => !desk.ownerOnly || viewer.owner;
  const groups = allGroups(brand).map((group) => __spreadProps(__spreadValues({}, group), { desks: group.desks.filter(visible) })).filter((group) => group.desks.length > 0);
  const desks = groups.flatMap((group) => group.desks);
  const byId = new Map(desks.map((desk) => [desk.id, desk]));
  const shared = STAFF_BAR.filter(
    (desk) => {
      var _a2;
      return desk.id !== "home" && desk.id !== "help" && sharedDeskOn(brand, desk.id) && !((_a2 = brand.offBar) == null ? void 0 : _a2.includes(desk.id)) && moduleOn(viewer, desk.moduleId);
    }
  ).flatMap((desk) => {
    var _a2, _b2;
    const local = byId.get(desk.id);
    return local ? [__spreadProps(__spreadValues({}, local), { label: (_b2 = (_a2 = brand.labels) == null ? void 0 : _a2[desk.id]) != null ? _b2 : desk.label })] : [];
  }).map((desk, at) => {
    var _a2, _b2;
    return { desk, at, rank: (_b2 = (_a2 = brand.barOrder) == null ? void 0 : _a2.indexOf(desk.id)) != null ? _b2 : -1 };
  }).sort((a, b) => (a.rank === -1 ? 1 : 0) - (b.rank === -1 ? 1 : 0) || (a.rank === -1 ? a.at - b.at : a.rank - b.rank)).map((x) => x.desk);
  const own = ((_a = brand.brandDesks) != null ? _a : []).filter((desk) => desk.onBar && moduleOn(viewer, desk.moduleId)).flatMap((desk) => {
    var _a2;
    return (_a2 = byId.get(desk.id)) != null ? _a2 : [];
  });
  const analytics = byId.get(ANALYTICS_DESK.id);
  const help = sharedDeskOn(brand, "help") ? byId.get("help") : void 0;
  const bar = [HOME_DESK, ...shared, ...own, ...analytics ? [analytics] : [], ...help ? [help] : []];
  return {
    brand,
    staffLabel: (_b = brand.staffLabel) != null ? _b : `${brand.label} Staff`,
    bar,
    groups,
    desks
  };
}
function isExternalHref(href) {
  return /^https?:\/\//.test(href);
}
function score(pathname, search, href) {
  if (isExternalHref(href)) return 0;
  const [path, query] = href.split("?");
  if (pathname !== path && !pathname.startsWith(`${path}/`)) return 0;
  if (query) {
    const want = new URLSearchParams(query);
    const have = new URLSearchParams(search);
    for (const [k, v] of want) if (have.get(k) !== v) return 0;
  }
  return href.length;
}
function locateStaffDesk(model, pathname, search = "") {
  if (pathname === STAFF_HOME_HREF) return null;
  let best = null;
  for (const desk of model.desks) {
    for (const page of desk.pages) {
      const s = score(pathname, search.replace(/^\?/, ""), page.href);
      if (s && (!best || s > best.score)) best = { desk, page, score: s };
    }
    for (const re of desk.also) {
      const m = pathname.match(re);
      if (m && (!best || m[0].length > best.score)) best = { desk, page: desk.pages[0], score: m[0].length };
    }
  }
  return best ? { desk: best.desk, page: best.page } : null;
}
function activeStaffDeskId(model, pathname, search = "") {
  var _a, _b;
  if (pathname === STAFF_HOME_HREF) return "home";
  return (_b = (_a = locateStaffDesk(model, pathname, search)) == null ? void 0 : _a.desk.id) != null ? _b : null;
}
function marketingDeskLinks(model) {
  var _a, _b;
  return ((_b = (_a = model.groups.find((group) => group.id === "marketing")) == null ? void 0 : _a.desks) != null ? _b : []).filter(
    (desk) => desk.id !== "marketing-scorecard"
  );
}
function staffShellThemeVars(theme) {
  const vars = {
    "--hsk-staff-dark": theme.dark,
    "--hsk-staff-accent": theme.accent,
    "--hsk-staff-warm": theme.warm,
    "--hsk-staff-soft": theme.soft,
    "--hsk-staff-line": theme.line,
    "--hsk-staff-ink": theme.ink,
    "--hsk-staff-muted": theme.muted,
    "--hsk-staff-link": theme.link
  };
  if (theme.font) vars["--hsk-staff-font"] = theme.font;
  return vars;
}
var BUSINESS_ROCKET_STAFF = {
  id: "businessrocket",
  label: "Business Rocket",
  siteUrl: "/",
  theme: {
    dark: "var(--br-navy-dark, #0f172a)",
    accent: "var(--brand-accent, #ff6600)",
    warm: "var(--brand-warm, #f5f0e8)",
    soft: "var(--brand-soft, #eef2f6)",
    line: "var(--line, #e5e7eb)",
    ink: "var(--ink, #111827)",
    muted: "var(--ink-muted, #4b5563)",
    link: "var(--br-primary-blue, #00274d)"
  }
};
var PAVILION_STAFF = {
  id: "pavilion",
  label: "Pavilion",
  siteUrl: "/",
  theme: {
    dark: "var(--brand-dark, #0B3D0B)",
    accent: "var(--brand-gold, #FFD700)",
    warm: "var(--brand-warm, #F5F0E8)",
    soft: "var(--brand-soft, #EEF6EE)",
    line: "var(--brand-line, #D4E8D4)",
    ink: "var(--brand-text, #1A1A1A)",
    muted: "var(--muted-foreground, #5A6070)",
    link: "var(--brand-green, #085508)"
  }
};
var AURAFLUX_STAFF = {
  id: "auraflux",
  label: "AuraFlux",
  siteUrl: "https://auraflux.co",
  theme: {
    dark: "#050a12",
    accent: "#f5c542",
    warm: "#f4f1ea",
    soft: "#eef2f6",
    line: "#e5e7eb",
    ink: "#1a1a1a",
    muted: "#5A6070",
    link: "#0b1220"
  },
  hiddenDesks: ["ads"],
  brandDesks: [
    {
      id: "jobs",
      label: "Operator",
      blurb: "Customer video jobs, review, and generate.",
      onBar: true,
      moduleId: "staff.jobs",
      pages: [
        { label: "Operator", href: "/operator" },
        { label: "Review", href: "/operator?filter=review" },
        { label: "Peak why", href: "/staff/peaks" },
        { label: "Generate", href: "/generate" }
      ]
    }
  ],
  pages: {
    outbound: [
      { label: STAFF_COMMS_LABELS.outboundSequences, href: STAFF_COMMS_PATHS.outboundSequences },
      { label: "AF-pool", href: `${STAFF_COMMS_PATHS.outboundSequences}?tab=prospects&list=AF-pool` },
      {
        label: "Creator leads",
        href: `${STAFF_COMMS_PATHS.outboundSequences}?tab=prospects&list=AF-pool&creatorFilter=discord_no_email`
      }
    ]
  }
};
var RCG_MODULE_DESK = Object.freeze({
  "staff.social": "social",
  "staff.outbound": "outbound",
  "staff.blog": "blog",
  "staff.brand": "brand",
  "staff.help": "help",
  analytics: "analytics",
  "staff.customers": "customers",
  "staff.messages": "messages",
  "staff.seo": "seo",
  "rcg.pool": "pool",
  "rcg.community": "community",
  "rcg.roles": "roles",
  // Pages inside shared desks, not desks of their own:
  "rcg.email_outbound": "outbound",
  "rcg.social_extras": "social"
});
var RCG_DEFAULT_MODULES = Object.freeze([
  "staff.social",
  "staff.outbound",
  "staff.blog",
  "staff.brand",
  "analytics",
  "staff.help",
  "rcg.pool",
  "rcg.email_outbound",
  "rcg.roles",
  "rcg.community",
  "rcg.social_extras"
]);
var RCG_BRAND_DESKS = [
  { id: "pool", label: "Pool", moduleId: "rcg.pool", onBar: true, blurb: "Company and expert prospects, contacts and the free email check.", pages: [{ label: "Pool", href: "/staff/pool" }] },
  { id: "community", label: "By hand", moduleId: "rcg.community", blurb: "Community posts Rob makes by hand, with the rules checked.", pages: [{ label: "By hand", href: "/staff/community" }] },
  { id: "roles", label: "Roles", moduleId: "rcg.roles", blurb: "Referral roles waiting for approval before they show on the site.", pages: [{ label: "Roles", href: "/staff/roles" }] }
];
var RCG_SHARED_DESKS = ["customers", "social", "messages", "outbound", "seo", "blog", "brand", "help"];
function rcgStaffBrand(modules = RCG_DEFAULT_MODULES) {
  const on = new Set(modules);
  const desksOn = new Set(modules.map((m) => RCG_MODULE_DESK[m]).filter(Boolean));
  const pages = {};
  if (on.has("staff.social")) {
    pages.social = [
      { label: "Queue", href: "/staff/social" },
      { label: "Write", href: "/staff/social/write" },
      ...on.has("rcg.social_extras") ? [
        { label: "Assets", href: "/staff/social/assets" },
        { label: "Accounts", href: "/staff/social/accounts" }
      ] : []
    ];
  }
  if (on.has("staff.outbound")) {
    pages.outbound = [
      { label: "Sequences", href: "/staff/outbound-sequences" },
      ...on.has("rcg.email_outbound") ? [{ label: "Referral email", href: "/staff/outbound-sequences/referral-email" }] : []
    ];
  }
  return __spreadValues({
    id: "rcg",
    label: "RCG",
    staffLabel: "RCG Staff",
    siteUrl: "https://robertcgregory.com",
    theme: {
      dark: "var(--navy, #1a2744)",
      accent: "var(--gold, #b8956a)",
      warm: "var(--cream, #f7f4ee)",
      soft: "#eef1f6",
      line: "#e2ddd3",
      ink: "var(--ink, #1a2744)",
      muted: "var(--muted, #4a5568)",
      link: "var(--navy, #1a2744)"
    },
    onlyDesks: RCG_SHARED_DESKS.filter((d) => desksOn.has(d)),
    pages,
    brandDesks: RCG_BRAND_DESKS.filter((d) => on.has(d.moduleId)).map((_a) => {
      var _b = _a, { moduleId: _m } = _b, d = __objRest(_b, ["moduleId"]);
      return d;
    })
  }, on.has("analytics") ? { analyticsHref: "/staff/analytics" } : { analytics: false });
}
var RCG_STAFF = rcgStaffBrand();
var STAFF_SHELL_BRANDS = {
  businessrocket: BUSINESS_ROCKET_STAFF,
  pavilion: PAVILION_STAFF,
  auraflux: AURAFLUX_STAFF,
  rcg: RCG_STAFF
};

// src/holdco.ts
var HOLDCO_BRAND_IDS = ["hskrg", "pavilion", "businessrocket", "auraflux", "rcg"];
var HOLDCO_BRAND_LABELS = Object.freeze({
  hskrg: "HSKRG",
  pavilion: "Pavilion",
  businessrocket: "Business Rocket",
  auraflux: "AuraFlux",
  rcg: "RCG"
});
var DEFAULT_HSKRG_ORIGIN = "https://hskrg.com";
function holdcoBrandSwitcherItems(current, opts = {}) {
  const origin = (opts.origin || DEFAULT_HSKRG_ORIGIN).trim().replace(/\/$/, "");
  const handoff = (product) => `${origin}/api/staff/platform/brand-handoff?product=${product}&view=home`;
  return HOLDCO_BRAND_IDS.map((id) => ({
    id,
    label: HOLDCO_BRAND_LABELS[id],
    href: id === current ? id === "hskrg" ? `${origin}/staff` : "/staff" : id === "hskrg" ? `${origin}/staff` : handoff(id),
    current: id === current
  }));
}

// src/shell-css.ts
var STAFF_SHELL_STYLE_ID = "hskrg-staff-shell";
var STAFF_FONT_SCALE_VAR = "--staff-font-scale";
var STAFF_FONT_SCALE_DEFAULT = "112.5%";
var STAFF_TEXT_FLOOR_REM = 0.75;
var STAFF_TYPE_SCALE_STYLE_ID = "hskrg-staff-type-scale";
var STAFF_TYPE_SCALE_CSS = `:root:has(.hsk-staff,[data-staff-scale]){font-size:var(${STAFF_FONT_SCALE_VAR},${STAFF_FONT_SCALE_DEFAULT})}`;
var STAFF_SHELL_CSS = `
${STAFF_TYPE_SCALE_CSS}
.hsk-staff{--hsk-staff-dark:#0f172a;--hsk-staff-accent:#f5c542;--hsk-staff-warm:#f5f0e8;--hsk-staff-soft:#eef2f6;--hsk-staff-line:#e5e7eb;--hsk-staff-ink:#111827;--hsk-staff-muted:#4b5563;--hsk-staff-link:#00274d;min-height:100vh;display:flex;flex-direction:column;background:var(--hsk-staff-warm);color:var(--hsk-staff-ink);font-family:var(--hsk-staff-font,inherit);font-size:1rem}
.hsk-staff *{box-sizing:border-box}
.hsk-staff-bar{position:sticky;top:0;z-index:80;background:var(--hsk-staff-dark);color:#fff;box-shadow:0 4px 6px -1px rgb(0 0 0/.1),0 2px 4px -2px rgb(0 0 0/.1)}
.hsk-staff-bar-in{max-width:72rem;min-width:0;margin:0 auto;min-height:3.5rem;padding:.5rem 1rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem .75rem}
@media(min-width:640px){.hsk-staff-bar-in{padding:.5rem 1.5rem}}
.hsk-staff-brands{display:inline-flex;flex-shrink:0;border:1px solid rgb(255 255 255/.3);border-radius:.375rem;padding:.125rem}
.hsk-staff-brands button{border:0;background:transparent;color:rgb(255 255 255/.85);border-radius:.25rem;padding:.25rem .5rem;font:inherit;font-size:.75rem;font-weight:600;cursor:pointer}
.hsk-staff-brands button:hover{background:rgb(255 255 255/.1)}
.hsk-staff-brands button[aria-pressed=true]{background:#fff;color:var(--hsk-staff-dark)}
.hsk-staff-who{flex:1 1 8rem;min-width:0;padding:.125rem .25rem}
.hsk-staff-eyebrow{margin:0;font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:var(--hsk-staff-accent)}
.hsk-staff-person{margin:0;font-size:.875rem;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hsk-staff-links{display:flex;align-items:center;gap:.75rem}
.hsk-staff-links a,.hsk-staff-links button{border:0;background:transparent;padding:0;font:inherit;font-size:.75rem;font-weight:600;color:rgb(255 255 255/.8);text-decoration:none;cursor:pointer}
.hsk-staff-links a:hover,.hsk-staff-links button:hover{color:#fff}
.hsk-staff-nav{position:relative;order:9999;flex-basis:100%;max-width:100%;display:flex;align-items:center;gap:.125rem;min-width:0}
.hsk-staff-desks{display:flex;align-items:center;gap:.125rem;min-width:0;overflow-x:auto}
.hsk-staff-tab{flex-shrink:0;display:inline-flex;align-items:center;gap:.25rem;border:0;background:transparent;border-radius:.375rem;padding:.375rem .625rem;font:inherit;font-size:.75rem;font-weight:600;line-height:1rem;color:rgb(255 255 255/.85);text-decoration:none;cursor:pointer;transition:background-color .15s}
.hsk-staff-tab:hover{background:rgb(255 255 255/.1)}
.hsk-staff-tab[aria-current=page],.hsk-staff-tab[data-open=true]{background:#fff;color:var(--hsk-staff-dark)}
.hsk-staff-more{flex-shrink:0}
.hsk-staff-menu{position:absolute;left:0;top:100%;z-index:50;margin-top:.25rem;width:100%;max-height:70vh;overflow-y:auto;display:grid;gap:.75rem;border:1px solid var(--hsk-staff-line);border-radius:.5rem;background:#fff;color:var(--hsk-staff-ink);padding:.75rem;box-shadow:0 10px 15px -3px rgb(0 0 0/.1),0 4px 6px -4px rgb(0 0 0/.1)}
@media(min-width:640px){.hsk-staff-menu{width:36rem;grid-template-columns:repeat(3,minmax(0,1fr))}}
.hsk-staff-menu-head{margin:0;padding:0 .5rem .25rem;font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--hsk-staff-muted)}
.hsk-staff-menu-item{display:block;width:100%;border:0;background:transparent;border-radius:.375rem;padding:.375rem .5rem;text-align:left;font:inherit;font-size:.875rem;font-weight:600;color:inherit;cursor:pointer}
.hsk-staff-menu-item:hover{background:var(--hsk-staff-warm)}
.hsk-staff-menu-item[aria-current=page]{background:var(--hsk-staff-soft)}
.hsk-staff-section{border-bottom:1px solid var(--hsk-staff-line);background:var(--hsk-staff-soft);color:var(--hsk-staff-ink)}
.hsk-staff-section-in{max-width:72rem;margin:0 auto;padding:.5rem 1rem;display:flex;flex-wrap:wrap;align-items:center;gap:.5rem 1rem}
@media(min-width:640px){.hsk-staff-section-in{padding:.5rem 1.5rem}}
.hsk-staff-wide .hsk-staff-section-in,.hsk-staff-wide .hsk-staff-main-in{max-width:none}
.hsk-staff-back{border:0;background:transparent;padding:0;font:inherit;font-size:.875rem;font-weight:600;color:var(--hsk-staff-link);cursor:pointer}
.hsk-staff-back:hover{text-decoration:underline}
.hsk-staff-pages{display:flex;flex-wrap:wrap;gap:.25rem}
.hsk-staff-page{border:0;background:transparent;border-radius:.375rem;padding:.25rem .625rem;font:inherit;font-size:.75rem;font-weight:600;color:var(--hsk-staff-ink);cursor:pointer}
.hsk-staff-page:hover{background:#fff}
.hsk-staff-page[aria-current=page]{background:var(--hsk-staff-dark);color:#fff}
.hsk-staff-editing{font-size:.75rem;color:var(--hsk-staff-muted)}
.hsk-staff-main{flex:1;min-width:0}
.hsk-staff-main-in{width:100%;min-width:0;max-width:72rem;margin:0 auto;padding:1.5rem 1rem}
@media(min-width:640px){.hsk-staff-main-in{padding:1.5rem}}
.hsk-staff-wide .hsk-staff-main-in{padding:1rem}
@media(min-width:640px){.hsk-staff-wide .hsk-staff-main-in{padding:1.25rem 1.5rem}}
.hsk-staff-home{display:flex;flex-direction:column;gap:2rem}
.hsk-staff-home h1{margin:0;font-size:1.5rem;line-height:2rem;font-weight:700;color:var(--hsk-staff-ink)}
.hsk-staff-lead{margin:.25rem 0 0;font-size:.875rem;color:var(--hsk-staff-muted);white-space:pre-line}
.hsk-staff-groups{display:grid;gap:1rem}
@media(min-width:640px){.hsk-staff-groups{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:1024px){.hsk-staff-groups{grid-template-columns:repeat(3,minmax(0,1fr))}}
.hsk-staff-group{border:1px solid var(--hsk-staff-line);border-radius:.75rem;background:#fff;padding:1rem}
.hsk-staff-group h2{margin:0;font-size:1rem;font-weight:700;color:var(--hsk-staff-ink)}
.hsk-staff-group-blurb{margin:.125rem 0 0;font-size:.75rem;color:var(--hsk-staff-muted)}
.hsk-staff-group ul{list-style:none;margin:.75rem 0 0;padding:0;display:flex;flex-direction:column;gap:.5rem}
.hsk-staff-card{display:block;border-radius:.5rem;padding:.375rem .5rem;text-decoration:none}
.hsk-staff-card:hover{background:var(--hsk-staff-soft)}
.hsk-staff-card-label{font-size:.875rem;font-weight:600;color:var(--hsk-staff-link)}
.hsk-staff-card-blurb{display:block;font-size:.75rem;color:var(--hsk-staff-muted);white-space:pre-line}
.hsk-staff-owner{margin-left:.375rem;border-radius:9999px;background:var(--hsk-staff-soft);padding:0 .375rem;font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--hsk-staff-muted)}
`;

// src/index.ts
var APPS = [
  { id: "staff", label: "Staff" },
  { id: "marketing", label: "Marketing site" },
  { id: "portal", label: "Customer portal" }
];
var STAFF_BAR = [
  { id: "home", label: "Home", moduleId: null },
  { id: "customers", label: "Customers", moduleId: "staff.customers" },
  { id: "social", label: "Social", moduleId: "staff.social" },
  { id: "messages", label: STAFF_COMMS_LABELS.messages, moduleId: null },
  { id: "outbound", label: STAFF_COMMS_LABELS.outboundSequences, moduleId: "staff.outbound" },
  { id: "seo", label: "SEO", moduleId: "staff.seo" },
  { id: "help", label: "Help", moduleId: null }
];
var STAFF_BAR_DESKS = STAFF_BAR.filter((desk) => desk.id !== "home");
var BLOG_DESK = {
  id: "blog",
  label: "Blog",
  moduleId: "staff.blog"
};
var AURAFLUX_JOBS_DESK = {
  id: "jobs",
  label: "Operator",
  moduleId: "staff.jobs"
};
function visibleStaffBar(enabled, product) {
  const base = enabled === "all" ? [...STAFF_BAR] : STAFF_BAR.filter((desk) => desk.moduleId == null || enabled.includes(desk.moduleId));
  if (product === "auraflux" && (enabled === "all" || enabled.includes(AURAFLUX_JOBS_DESK.moduleId))) {
    const help = base.findIndex((desk) => desk.id === "help");
    base.splice(help === -1 ? base.length : help, 0, AURAFLUX_JOBS_DESK);
  }
  return base;
}
function marketingSiteApplies(product, customer) {
  if (product === "hskrg") return false;
  if (!customer) return true;
  return product === "pavilion" || product === "businessrocket";
}
function portalApplies(input) {
  if (input.product === "hskrg") return false;
  if (input.product === "auraflux") return true;
  if (!input.customer) return false;
  if (input.product === "businessrocket") return input.portalModuleOn;
  return input.product === "pavilion";
}
var STAFF_HOME = [
  {
    id: "customers",
    label: "Customers",
    blurb: "Fleet: every customer build and every marketing client this brand runs.",
    desks: [
      {
        id: "customers",
        label: "Customers",
        blurb: "Platform builds (site + Staff) and marketing clients (SEO, Social, Brand lanes).\nOpen the site or jump into that workspace.",
        href: "/staff/customers"
      }
    ]
  },
  {
    id: "marketing",
    label: "Marketing",
    blurb: "Social, ads, cold email, SEO, nurture sequences, and brand kit.",
    desks: [
      {
        id: "social",
        label: "Social",
        blurb: "Write, schedule, and approve posts.",
        href: "/staff/social"
      },
      {
        id: "ads",
        label: "Ads",
        blurb: "Google Ads and Meta campaigns for this Staff and its customers.",
        href: "/staff/social/ads"
      },
      {
        id: "messages",
        label: STAFF_COMMS_LABELS.messages,
        blurb: "Read the brand mailbox, reply to threads, and send a one-off email. Sent mail shows on Outbound Sent as Manual.",
        href: STAFF_COMMS_PATHS.messages
      },
      {
        id: "outbound",
        label: STAFF_COMMS_LABELS.outboundSequences,
        blurb: "Cold email from the brand mailbox (touch 1 and follow-ups). Weekday targets apply.",
        href: STAFF_COMMS_PATHS.outboundSequences
      },
      {
        id: "partnerships",
        label: "Partnerships and Affiliates",
        blurb: "Affiliate program, sponsorships, and brand collabs.\nCodes, commissions, and payouts per brand.",
        href: "/staff/partnerships"
      },
      {
        id: "seo",
        label: "SEO",
        blurb: "Do the SEO work here: Google connect, health, audits, briefs, fixes, backlinks.\nAutonomous Monday jobs show up on this desk.",
        href: "/staff/seo"
      },
      {
        id: "marketing-scorecard",
        label: "Marketing",
        blurb: "End result only: goals vs actuals across SEO, Social, Ads, and Outbound sequences.\nDo the work on those desks; read pace here.",
        href: "/staff/marketing"
      },
      {
        id: "newsletter",
        label: STAFF_COMMS_LABELS.nurtureSequences,
        blurb: "Welcome and follow-up emails for people who opt in.",
        href: STAFF_COMMS_PATHS.nurtureSequences
      },
      {
        id: "brand",
        label: "Brand kit",
        blurb: "Generate, approve, and export the brand guidelines.",
        href: "/staff/brand"
      }
    ]
  },
  {
    id: "site",
    label: "Company site",
    blurb: "The company marketing site.",
    desks: [
      {
        id: BLOG_DESK.id,
        label: BLOG_DESK.label,
        blurb: "Posts on the company blog, including the weekly draft.",
        href: "/staff/blog"
      }
    ]
  },
  {
    id: "admin",
    label: "Admin",
    blurb: "Deploy health, website chat, and operator SMS.",
    desks: [
      {
        id: "chat",
        label: "Website chat",
        blurb: "Visitor chats from the company site.\nStaff answers here first.",
        href: "/staff/chat"
      },
      {
        id: "sms",
        label: "Customer Support",
        blurb: "Shared SMS inbox for leads and customers.\nOperator lines 571 and 437. Codes and replies land here.",
        href: "/staff/sms"
      },
      {
        id: "admin",
        label: "Health",
        blurb: "Deploy, connector, and settings checks.",
        href: "/staff/health"
      },
      {
        id: "discounts",
        label: "Discounts",
        blurb: "Stripe promo codes and coupons for this brand.",
        href: "/staff/discounts"
      }
    ]
  },
  {
    id: "help",
    label: "Help",
    blurb: "How to do each Staff job.",
    desks: [
      {
        id: "help",
        label: "Help",
        blurb: "Step-by-step guides.",
        href: "/staff/help"
      }
    ]
  }
];
var AURAFLUX_JOBS_HOME = {
  id: "tools",
  label: "Brand tools",
  blurb: "Tools only AuraFlux uses.",
  desks: [
    {
      id: AURAFLUX_JOBS_DESK.id,
      label: "Operator",
      blurb: "Customer video jobs, review, and generate.",
      href: "/operator"
    }
  ]
};
function staffHome(product) {
  const groups = STAFF_HOME.map((group) => __spreadProps(__spreadValues({}, group), {
    desks: group.desks.filter((desk) => !(desk.id === "ads" && product !== "businessrocket" && product !== "pavilion")).map((desk) => __spreadValues({}, desk))
  })).filter((group) => group.desks.length > 0);
  if (product !== "auraflux") return groups;
  const admin = groups.findIndex((group) => group.id === "admin");
  groups.splice(admin === -1 ? groups.length : admin, 0, __spreadProps(__spreadValues({}, AURAFLUX_JOBS_HOME), {
    desks: AURAFLUX_JOBS_HOME.desks.map((desk) => __spreadValues({}, desk))
  }));
  return groups;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ANALYTICS_DESK,
  APPS,
  AURAFLUX_JOBS_DESK,
  AURAFLUX_STAFF,
  BLOG_DESK,
  BUSINESS_ROCKET_STAFF,
  DEFAULT_HSKRG_ORIGIN,
  HOLDCO_BRAND_IDS,
  HOLDCO_BRAND_LABELS,
  MUTE_NOTE_MAX,
  MUTE_NOTE_MIN,
  PAVILION_STAFF,
  RCG_DEFAULT_MODULES,
  RCG_MODULE_DESK,
  RCG_STAFF,
  STAFF_ANALYTICS_HREF,
  STAFF_BAR,
  STAFF_BAR_DESKS,
  STAFF_COMMS_LABELS,
  STAFF_COMMS_PATHS,
  STAFF_FONT_SCALE_DEFAULT,
  STAFF_FONT_SCALE_VAR,
  STAFF_HOME,
  STAFF_HOME_HREF,
  STAFF_SHELL_BRANDS,
  STAFF_SHELL_CSS,
  STAFF_SHELL_STYLE_ID,
  STAFF_TEXT_FLOOR_REM,
  STAFF_TYPE_SCALE_CSS,
  STAFF_TYPE_SCALE_STYLE_ID,
  activeMuteFor,
  activeStaffDeskId,
  applyStaffNotificationMutes,
  buildStaffShell,
  createStaffNotificationMute,
  cronFailureNotifications,
  deskDiscrepancyNotifications,
  deskMorningReportLines,
  galleryLowNotifications,
  holdcoBrandSwitcherItems,
  isExternalHref,
  locateStaffDesk,
  marketingDeskLinks,
  marketingSiteApplies,
  muteIsCurrent,
  normalizeAlertText,
  portalApplies,
  rcgStaffBrand,
  seoAlertNotifications,
  shouldPingStaffNotification,
  socialGuardrailNotifications,
  sortStaffNotifications,
  staffAlertBannerText,
  staffAlertBannerWithMutes,
  staffHome,
  staffNotificationFingerprint,
  staffShellThemeVars,
  validateMuteInput,
  visibleStaffBar
});
