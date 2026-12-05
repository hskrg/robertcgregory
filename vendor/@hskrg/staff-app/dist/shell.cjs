'use client'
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

// src/shell.ts
var shell_exports = {};
__export(shell_exports, {
  StaffShellChrome: () => StaffShellChrome
});
module.exports = __toCommonJS(shell_exports);

// src/chrome.tsx
var import_react = require("react");

// src/shell-css.ts
var STAFF_SHELL_STYLE_ID = "hskrg-staff-shell";
var STAFF_FONT_SCALE_VAR = "--staff-font-scale";
var STAFF_FONT_SCALE_DEFAULT = "112.5%";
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

// src/index.ts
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

// src/home.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function StaffShellStyles() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { href: STAFF_SHELL_STYLE_ID, precedence: "default", children: STAFF_SHELL_CSS });
}

// src/chrome.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function hardGo(href) {
  if (typeof window === "undefined") return;
  if (isExternalHref(href)) {
    window.location.assign(href);
    return;
  }
  const next = new URL(href, window.location.origin);
  const here = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  const there = `${next.pathname}${next.search}${next.hash}`;
  if (here !== there) window.location.assign(there);
}
function Chevron() {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m6 9 6 6 6-6" }) });
}
function StaffShellChrome({
  brand,
  viewer,
  pathname,
  search = "",
  person,
  brands = [],
  onNavigate,
  signOutHref,
  onSignOut,
  wide,
  banner,
  children
}) {
  var _a;
  const model = (0, import_react.useMemo)(() => buildStaffShell(brand, viewer), [brand, viewer]);
  const [moreOpen, setMoreOpen] = (0, import_react.useState)(false);
  const moreRef = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    if (!moreOpen) return;
    function onDocClick(event) {
      var _a2;
      if (!((_a2 = moreRef.current) == null ? void 0 : _a2.contains(event.target))) setMoreOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [moreOpen]);
  const isHome = pathname === STAFF_HOME_HREF;
  const here = isHome ? null : locateStaffDesk(model, pathname, search);
  const activeDesk = isHome ? "home" : (_a = here == null ? void 0 : here.desk.id) != null ? _a : null;
  const moreActive = activeDesk !== null && !model.bar.some((desk) => desk.id === activeDesk);
  const isWide = wide != null ? wide : pathname === "/staff/customers" || pathname.startsWith("/staff/customers/");
  const style = __spreadValues({}, staffShellThemeVars(brand.theme));
  function go(href) {
    setMoreOpen(false);
    if (onNavigate && !isExternalHref(href)) onNavigate(href);
    else hardGo(href);
  }
  const tab = (id, label, href) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "a",
    {
      href,
      className: "hsk-staff-tab",
      "data-desk": id,
      "aria-current": activeDesk === id ? "page" : void 0,
      onClick: (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        go(href);
      },
      children: label
    },
    id
  );
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `hsk-staff${isWide ? " hsk-staff-wide" : ""}`, style, "data-staff-brand": brand.id, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StaffShellStyles, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("header", { className: "hsk-staff-bar", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "hsk-staff-bar-in", children: [
      person && brands.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "hsk-staff-brands", role: "group", "aria-label": "Brand", children: brands.map((item) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", "aria-pressed": item.current, onClick: () => go(item.href), children: item.label }, item.id)) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "hsk-staff-who", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "hsk-staff-eyebrow", children: model.staffLabel }),
        person ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "hsk-staff-person", children: person }) : null
      ] }),
      person ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "hsk-staff-links", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: brand.siteUrl, children: "View site" }),
        onSignOut ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", onClick: onSignOut, children: "Sign out" }) : signOutHref ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: signOutHref, children: "Sign out" }) : null
      ] }) : null,
      person ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("nav", { className: "hsk-staff-nav", "aria-label": "Staff workspaces", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "hsk-staff-desks", children: model.bar.map((desk) => {
          var _a2, _b;
          return tab(desk.id, desk.label, (_b = (_a2 = desk.pages[0]) == null ? void 0 : _a2.href) != null ? _b : STAFF_HOME_HREF);
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "hsk-staff-more", ref: moreRef, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "button",
            {
              type: "button",
              className: "hsk-staff-tab",
              "data-open": moreActive || moreOpen ? "true" : void 0,
              "aria-expanded": moreOpen,
              "aria-haspopup": "menu",
              onClick: () => setMoreOpen((open) => !open),
              children: [
                "More",
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Chevron, {})
              ]
            }
          ),
          moreOpen ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { role: "menu", className: "hsk-staff-menu", children: model.groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "hsk-staff-menu-head", children: group.label }),
            group.desks.map((desk) => {
              var _a2, _b;
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  className: "hsk-staff-menu-item",
                  "aria-current": activeDesk === desk.id ? "page" : void 0,
                  onClick: () => {
                    var _a3, _b2;
                    return go((_b2 = (_a3 = desk.pages[0]) == null ? void 0 : _a3.href) != null ? _b2 : STAFF_HOME_HREF);
                  },
                  children: [
                    desk.label,
                    isExternalHref((_b = (_a2 = desk.pages[0]) == null ? void 0 : _a2.href) != null ? _b : "") ? " \u2197" : ""
                  ]
                },
                desk.id
              );
            })
          ] }, group.id)) }) : null
        ] })
      ] }) : null
    ] }) }),
    person && here ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "hsk-staff-section", role: "navigation", "aria-label": "Staff section", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "hsk-staff-section-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "hsk-staff-back", onClick: () => go(STAFF_HOME_HREF), children: "\u2190 Home" }),
      here.desk.pages.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "hsk-staff-pages", children: here.desk.pages.map((page) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          type: "button",
          className: "hsk-staff-page",
          "aria-current": here.page.href === page.href ? "page" : void 0,
          onClick: () => go(page.href),
          children: [
            page.label,
            isExternalHref(page.href) ? " \u2197" : ""
          ]
        },
        page.href
      )) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "hsk-staff-editing", children: [
        "Editing \xB7 ",
        here.desk.label
      ] })
    ] }) }) : null,
    banner,
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("main", { className: "hsk-staff-main", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "hsk-staff-main-in", children }) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  StaffShellChrome
});
