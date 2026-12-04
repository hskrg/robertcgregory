"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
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

// src/home.tsx
var home_exports = {};
__export(home_exports, {
  STAFF_HOME_LEAD: () => STAFF_HOME_LEAD,
  StaffHome: () => StaffHome,
  StaffShellStyles: () => StaffShellStyles,
  StaffTypeScale: () => StaffTypeScale
});
module.exports = __toCommonJS(home_exports);

// src/shell-css.ts
var STAFF_SHELL_STYLE_ID = "hskrg-staff-shell";
var STAFF_FONT_SCALE_VAR = "--staff-font-scale";
var STAFF_FONT_SCALE_DEFAULT = "112.5%";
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

// src/shell-model.ts
function isExternalHref(href) {
  return /^https?:\/\//.test(href);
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
function PlainLink({ href, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href, className, children });
}
function StaffShellStyles() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { href: STAFF_SHELL_STYLE_ID, precedence: "default", children: STAFF_SHELL_CSS });
}
function StaffTypeScale() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { href: STAFF_TYPE_SCALE_STYLE_ID, precedence: "default", children: STAFF_TYPE_SCALE_CSS }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "data-staff-scale": "", hidden: true })
  ] });
}
var STAFF_HOME_LEAD = "What needs you first.\nEverything else is one click away below or under More.";
function StaffHome({
  model,
  title = "Home",
  lead = STAFF_HOME_LEAD,
  needs,
  Link = PlainLink
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "hsk-staff-home", "data-staff-brand": model.brand.id, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffShellStyles, {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }),
      lead ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "hsk-staff-lead", children: lead }) : null
    ] }),
    needs,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hsk-staff-groups", children: model.groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "hsk-staff-group", "data-group": group.id, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: group.label }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "hsk-staff-group-blurb", children: group.blurb }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: group.desks.map((desk) => {
        var _a, _b;
        const href = (_b = (_a = desk.pages[0]) == null ? void 0 : _a.href) != null ? _b : "/staff";
        const external = isExternalHref(href);
        const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "hsk-staff-card-label", children: [
            desk.label,
            external ? " \u2197" : ""
          ] }),
          desk.ownerOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hsk-staff-owner", children: "Owners" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hsk-staff-card-blurb", children: desk.blurb })
        ] });
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { "data-desk": desk.id, children: external ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href, className: "hsk-staff-card", children: body }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, { href, className: "hsk-staff-card", children: body }) }, desk.id);
      }) })
    ] }, group.id)) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  STAFF_HOME_LEAD,
  StaffHome,
  StaffShellStyles,
  StaffTypeScale
});
