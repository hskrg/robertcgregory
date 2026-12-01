'use client'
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

// src/staff.tsx
var staff_exports = {};
__export(staff_exports, {
  SeoStaff: () => SeoStaff
});
module.exports = __toCommonJS(staff_exports);
var import_react23 = require("react");

// ../social-staff/dist/index.js
var import_jsx_runtime = require("react/jsx-runtime");
var import_react = require("react");
var import_react2 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var import_react3 = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var import_react4 = require("react");
var import_jsx_runtime4 = require("react/jsx-runtime");
var import_react5 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
var import_react6 = require("react");
var import_jsx_runtime6 = require("react/jsx-runtime");
var import_react7 = require("react");
var import_react8 = require("react");
var import_react9 = require("react");
var import_jsx_runtime7 = require("react/jsx-runtime");
var import_jsx_runtime8 = require("react/jsx-runtime");
var import_jsx_runtime9 = require("react/jsx-runtime");
var import_jsx_runtime10 = require("react/jsx-runtime");
var import_jsx_runtime11 = require("react/jsx-runtime");
var import_react10 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
var import_react11 = require("react");
var import_jsx_runtime13 = require("react/jsx-runtime");
var import_react12 = require("react");
var import_jsx_runtime14 = require("react/jsx-runtime");
var import_react13 = require("react");
var import_jsx_runtime15 = require("react/jsx-runtime");
var import_react14 = require("react");
var import_jsx_runtime16 = require("react/jsx-runtime");
var import_jsx_runtime17 = require("react/jsx-runtime");
var import_react15 = require("react");
var import_jsx_runtime18 = require("react/jsx-runtime");
var import_react16 = require("react");
var import_jsx_runtime19 = require("react/jsx-runtime");
var import_react17 = require("react");
var import_react18 = require("react");
var import_react19 = require("react");
var import_jsx_runtime20 = require("react/jsx-runtime");
var import_jsx_runtime21 = require("react/jsx-runtime");
var import_react20 = require("react");
var import_jsx_runtime22 = require("react/jsx-runtime");
var import_react21 = require("react");
var import_jsx_runtime23 = require("react/jsx-runtime");
var import_jsx_runtime24 = require("react/jsx-runtime");
var import_jsx_runtime25 = require("react/jsx-runtime");
var import_jsx_runtime26 = require("react/jsx-runtime");
var import_jsx_runtime27 = require("react/jsx-runtime");
var import_react22 = require("react");
var import_jsx_runtime28 = require("react/jsx-runtime");
var import_jsx_runtime29 = require("react/jsx-runtime");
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
function def(label, unit, direction, desk, source, staleDays, window2) {
  return { label, unit, direction, desk, source, staleDays, window: window2 };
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
var BR_DEMO_URL = "https://homeservicesportal.com";
var PAV_DEMO_URL = "https://communityboardhq.com";
var BR_DEMO_LINE = `Here's an example of what your new website could look like: ${BR_DEMO_URL}`;
var PAV_DEMO_LINE = `Here's an example of what your new website could look like: ${PAV_DEMO_URL}`;
var BR_COLD_BODY = `Hi {{first_name|there}},

I noticed {{company|your shop}} has been growing. Congrats.

Scaling this fast usually means the team is stuck in group texts, repetitive ops, or manual follow-up.

Business Rocket gives NoVA trade shops Public, Client, and Staff surfaces so dispatch and customer updates stop living in messy threads. Your crew stays on high-value jobs instead of chasing texts.

${BR_DEMO_LINE}

Are dispatch and customer updates still living in group texts?`;
var AF_COLD_BODY = `Hi {{first_name|there}},

We are opening a small set of free 30-day AuraFlux seats while we finish production testing. No card. No invoice for those 30 days.

You get Peaks: turn viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}. If it clearly saves your team time, we decide together whether to keep going. If not, you walk away.

Reply yes to this email and I will open your free seat this week. No links to click.`;
var AF_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

We are not selling hard yet. We want a few real channels on AuraFlux Peaks for 30 days free so we can finish testing with live workflows. No charge unless you see value and want to continue.

Reply yes if you want one of the free seats for {{company|your channel}}. No checkout link in this note.`;
var OP_COLD_BODY = `Hi {{first_name|there}},

When a PTO or PTA board turns over, files, forms, and parent pages often scatter across personal drives and last year's tools.

Pavilion gives {{company|your school community}} a white-labeled site, member portal, and Staff workspace that stay with the school brand. History and sign-ups survive the June transition.

Whether you are launching a new board year or replacing a patchwork of tools, we keep parents and officers on one surface.

${PAV_DEMO_LINE}

Mind if I send a short PDF on how boards keep continuity without looking like an outside vendor?`;
var BR_BACKLINK_BODY = `Hi {{first_name|there}},

I am with Business Rocket, helping {{client_brand|our brand}} with a small editorial exchange. {{company|Your site}} covers NoVA home services and local ops in a way that fits.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our local trade ops page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|NoVA trade ops case study}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.`;
var OP_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} reaches parents and school communities that care about board continuity and fundraiser ops.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Officer Continuity Playbook page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Officer Continuity Playbook}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.`;
var AF_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} covers clipping, streaming growth, or creator ops. That is a fit for a small editorial exchange around Peaks.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Peaks resource page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Peaks vs timeline editors}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.`;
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
      id: "af-peaks-trial",
      label: "Free 30-day Peaks seat (design partner)",
      intent: "customer",
      variants: [
        {
          subject: "Free 30 days on {{company|your}} Peaks workflow",
          body: AF_COLD_BODY
        },
        {
          subject: "Invite: free Peaks trial for {{company|your channel}}",
          body: AF_COLD_BODY_B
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
          subject: "Continuity for {{company|your}}'s board year",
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

Just following up on my last note. I know you are likely on a job site or managing the crew right now.

We help local {{trade_type|trade}} shops fill schedule gaps with higher-margin commercial work without living in group texts.

If you are looking to take on more work this winter, what is the best number to text?

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_FU_ENGAGED = `Hi {{first_name|there}},

Saw you checked my last note.

Text me a thumbs up at {{sender_phone|our shop line}} if you want more commercial contracts this winter. No calendar link.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_BYE = `{{first_name|there}},

I am assuming you are booked solid right now, so I will stop checking in.

If your pipeline slows later this winter and you want a steadier stream of local commercial leads, drop me a line here.

Take care out there.

Cheers,
{{sender_name|Rob}}`;
var AF_FU_DEFAULT = `Hey {{first_name|there}},

Quick bump. I am keeping a free 30-day Peaks seat open for {{company|your channel}} this week.

No card up front. You try the clip and publish path. We only keep going if it earns its keep.

Reply yes and I will turn it on. No site link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_FU_ENGAGED = `Hey {{first_name|there}},

Saw my last note may have landed mid-edit week.

Still offering {{company|your channel}} a free 30-day AuraFlux Peaks seat while we finish testing. Reply yes and I set you up. No invoice unless you decide it is worth keeping. No checkout or pricing page in this thread.

Peace,
{{sender_name|Rob}}`;
var AF_BYE = `Hey {{first_name|there}},

I am closing the free 30-day Peaks invite for {{company|your channel}} so I do not jam your notifications.

If timing opens up later and you want to try AuraFlux with no charge for the first month, reply here and I will reopen a seat.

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
          { subject: "Quick question re: your field crew", body: BR_FU_DEFAULT },
          { subject: "Text me if you want more winter work", body: BR_FU_ENGAGED }
        ]
      },
      {
        id: "br-bye",
        delayDays: 7,
        variants: [{ subject: "Permissions, moving on", body: BR_BYE }]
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
          { subject: "Still holding a free seat for {{company|your channel}}", body: AF_FU_DEFAULT },
          { subject: "Free trial seat still open", body: AF_FU_ENGAGED }
        ]
      },
      {
        id: "af-bye",
        delayDays: 5,
        variants: [{ subject: "Closing the free seat for {{company|your channel}}", body: AF_BYE }]
      }
    ]
  }
};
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
var VIDEO_GENERATING_STALE_MS = 5 * 60 * 1e3;
var ui = {
  card: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-4",
  input: "w-full rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-2 text-sm text-[var(--social-ink,#1a1a1a)]",
  label: "block space-y-1 text-xs font-medium text-[var(--social-ink,#1a1a1a)]",
  primary: "inline-flex items-center rounded-lg bg-[var(--social-accent,#0f172a)] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50",
  secondary: "inline-flex items-center rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--social-ink,#1a1a1a)] hover:bg-[var(--social-soft,#f3f4f6)] disabled:opacity-50",
  danger: "inline-flex items-center rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50",
  muted: "text-[var(--social-muted,#5a6070)]",
  ink: "text-[var(--social-ink,#1a1a1a)]",
  pillOn: "rounded-full border border-[var(--social-accent,#0f172a)] bg-[var(--social-accent,#0f172a)] px-3 py-1 text-xs font-semibold text-white",
  pillOff: "rounded-full border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-1 text-xs font-semibold text-[var(--social-ink,#1a1a1a)] hover:bg-[var(--social-soft,#f3f4f6)]",
  notice: "sticky top-2 z-10 whitespace-pre-line rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800",
  warning: "sticky top-2 z-10 whitespace-pre-line rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900",
  error: "whitespace-pre-line rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900"
};

// src/health.ts
function defaultSitemapFeedpath(siteUrlOrDomain) {
  const raw = siteUrlOrDomain.trim();
  if (raw.startsWith("sc-domain:")) {
    return `https://${raw.slice("sc-domain:".length).replace(/^www\./i, "")}/sitemap.xml`;
  }
  try {
    if (raw.startsWith("http://") || raw.startsWith("https://")) {
      return `${new URL(raw).origin}/sitemap.xml`;
    }
  } catch (e) {
  }
  const host = raw.replace(/^www\./i, "").replace(/\/$/, "");
  return `https://${host}/sitemap.xml`;
}

// src/gsc-query-filter.ts
var DEFAULT_GSC_QUERY_EXCLUSIONS = [
  "porn",
  "porno",
  "xxx",
  "nude",
  "nudes",
  "onlyfans",
  "nsfw",
  "sex video",
  "sex tape",
  "hentai",
  "camgirl",
  "escort",
  "adult video",
  "adult film",
  // Brand-name spam / piracy (AuraFlux and others)
  "leaked",
  "leak",
  "siterip",
  "site rip",
  "site-rip",
  "nude leak",
  "pack leak"
];
function normalizeQueryExclusions(extra) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of [...DEFAULT_GSC_QUERY_EXCLUSIONS, ...extra || []]) {
    const phrase = String(raw || "").trim().toLowerCase();
    if (!phrase || seen.has(phrase)) continue;
    seen.add(phrase);
    out.push(phrase);
  }
  return out;
}
function queryMatchesExclusion(query, exclusions) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return false;
  return exclusions.some((ex) => ex && q.includes(ex));
}
function filterGscQueryRows(rows, extraExclusions) {
  const exclusions = normalizeQueryExclusions(extraExclusions);
  return (rows || []).filter((row) => !queryMatchesExclusion(row.query, exclusions));
}

// src/connection-status.ts
var MANAGER_LABEL = /manager:br|business\s*rocket\s*manager|manager\s*account/i;
function publicAccountLabel(label, opts = {}) {
  var _a;
  const raw = String(label || "").trim();
  if (!raw) return null;
  if (MANAGER_LABEL.test(raw)) return null;
  const prop = String(opts.property || "").trim();
  if (prop && (raw === prop || raw.endsWith(prop) || raw.includes(`\xB7 ${prop}`))) {
    const before = ((_a = raw.split("\xB7")[0]) == null ? void 0 : _a.trim()) || "";
    if (before.includes("@") && !MANAGER_LABEL.test(before)) return before;
    return null;
  }
  if (opts.clientDesk && /business\s*rocket|onpavilion|auraflux\s*manager/i.test(raw)) return null;
  return raw;
}

// src/staff.tsx
var import_jsx_runtime30 = require("react/jsx-runtime");
var ROWS_SHOWN = 50;
function pct(n) {
  return `${(n * 100).toFixed(1)}%`;
}
function num(n) {
  return Math.round(n).toLocaleString("en-US");
}
function change(now, before) {
  if (!before) return "";
  const p = Math.round((now - before) / before * 100);
  return ` (${p >= 0 ? "+" : ""}${p}%)`;
}
var GA4_STATS = [
  { key: "sessions", label: "Visits" },
  { key: "users", label: "Visitors" },
  { key: "keyEvents", label: "Key events" }
];
function HealthCard({
  health,
  ga4Linked,
  busy,
  onCheck,
  onConnect
}) {
  var _a;
  const ga4 = (_a = health == null ? void 0 : health.ga4) != null ? _a : null;
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: `${ui.card} space-y-3`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { className: `text-lg font-semibold ${ui.ink}`, children: "Google health" }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: health ? `Checked ${new Date(health.checkedAt).toLocaleString()}.
Runs every morning. New issues are emailed.` : "Not checked yet.\nRuns every morning, or check now." })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
      onCheck ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { type: "button", className: ui.primary, disabled: busy, onClick: onCheck, children: busy ? "Checking\u2026" : "Check now" }) : null,
      !ga4Linked && onConnect ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: onConnect, children: "Connect Analytics" }) : null
    ] }),
    health && health.alerts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `text-sm font-semibold ${ui.ink}`, children: "No issues found." }) : null,
    (health == null ? void 0 : health.alerts.length) ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("ul", { className: "space-y-2", children: health.alerts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("li", { className: "rounded-lg border border-[var(--social-line,#e5e7eb)] p-3 text-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("p", { className: `font-semibold ${ui.ink}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: a.severity === "high" ? "text-red-700" : "text-amber-700", children: a.severity === "high" ? "Fix now" : "Check soon" }),
        `: ${a.title}`
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: ui.muted, children: a.detail }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: ui.ink, children: a.fix }),
      a.url ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("a", { className: "break-all text-xs underline", href: a.url, target: "_blank", rel: "noreferrer", children: a.url }) : null
    ] }, a.key)) }) : null,
    ga4 ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.ink}`, children: `Google Analytics, last ${ga4.days} days:
${GA4_STATS.map(
      (s) => `${s.label} ${num(ga4.totals[s.key])}${change(ga4.totals[s.key], ga4.previous[s.key])}`
    ).join(". ")}.` }) : null,
    (health == null ? void 0 : health.skipped.length) ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("ul", { className: `list-disc space-y-1 pl-5 text-xs ${ui.muted}`, children: health.skipped.map((s) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("li", { children: s }, s)) }) : null
  ] });
}
function SeoStaff({ api, notice, error: initialError }) {
  var _a;
  const [state, setState] = (0, import_react23.useState)(null);
  const [busy, setBusy] = (0, import_react23.useState)(false);
  const [error, setError] = (0, import_react23.useState)(initialError != null ? initialError : null);
  const [message, setMessage] = (0, import_react23.useState)(notice != null ? notice : null);
  const [loading, setLoading] = (0, import_react23.useState)(true);
  const run = (0, import_react23.useCallback)(async (fn, done, pending) => {
    setBusy(true);
    setError(null);
    setMessage(pending != null ? pending : null);
    try {
      const next = await fn();
      if (next) setState(next);
      setMessage(done != null ? done : null);
      if (next && typeof window !== "undefined") window.dispatchEvent(new CustomEvent("hskrg:seo-refreshed"));
    } catch (e) {
      setMessage(null);
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }, []);
  (0, import_react23.useEffect)(() => {
    void api.load().then(setState).catch((e) => setError(e instanceof Error ? e.message : String(e))).finally(() => setLoading(false));
  }, [api]);
  const connect = () => run(async () => {
    window.location.href = await api.connectUrl();
  });
  const snap = (_a = state == null ? void 0 : state.snapshot) != null ? _a : null;
  const filteredRows = (0, import_react23.useMemo)(
    () => filterGscQueryRows((snap == null ? void 0 : snap.rows) || [], (state == null ? void 0 : state.queryExclusions) || []),
    [snap == null ? void 0 : snap.rows, state == null ? void 0 : state.queryExclusions]
  );
  const top10Count = filteredRows.filter((r) => Number(r.position) > 0 && Number(r.position) <= 10).length;
  const pulledAtMs = (snap == null ? void 0 : snap.importedAt) ? Date.parse(snap.importedAt) : NaN;
  const staleDays = Number.isFinite(pulledAtMs) ? Math.floor((Date.now() - pulledAtMs) / 864e5) : null;
  const gscStale = staleDays != null && staleDays > 3;
  const showConnectPrompt = Boolean((state == null ? void 0 : state.configured) && !state.connected && !snap);
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "space-y-4", children: [
    message ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: ui.notice, children: message }) : null,
    error ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: ui.error, children: error }) : null,
    gscStale && snap ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("p", { className: "rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950", children: [
      "Search Console data is stale (",
      staleDays,
      " days old, pulled",
      " ",
      new Date(snap.importedAt).toLocaleString(),
      "). Reconnect Google if needed, then Pull now."
    ] }) : null,
    (state == null ? void 0 : state.connected) && state.health !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
      HealthCard,
      {
        health: state.health,
        ga4Linked: Boolean(state.ga4PropertyId),
        busy,
        onCheck: api.checkHealth ? () => void run(() => api.checkHealth(), "Health check finished.") : void 0,
        onConnect: () => void connect()
      }
    ) : null,
    /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: `${ui.card} space-y-3`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { className: `text-lg font-semibold ${ui.ink}`, children: "Google Search Console" }),
      !state && loading ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Loading\u2026" }) : null,
      !state && !loading ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Could not load Search Console status. Reload to try again." }) : null,
      state && !state.configured ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: "Google sign-in is not set up on this deploy.\nAdd the Google OAuth client, then come back to connect." }) : null,
      showConnectPrompt ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "space-y-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: `Connect the Google account that owns ${(state == null ? void 0 : state.domain) || "this site"} in Search Console.
We pull rankings and can resubmit sitemaps. We never edit your site content.` }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { type: "button", className: ui.primary, disabled: busy, onClick: () => void connect(), children: "Connect Google" })
      ] }) : null,
      (state == null ? void 0 : state.configured) && snap && (state.needsReconnect || !state.connected) ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "space-y-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "font-semibold", children: "Google Search Console needs reconnecting" }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { children: "Last pulled data stays visible below. Connect Google again to refresh." }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { type: "button", className: ui.primary, disabled: busy, onClick: () => void connect(), children: "Reconnect Google" })
      ] }) : null,
      (state == null ? void 0 : state.connected) ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "space-y-3", children: [
        (() => {
          const who = publicAccountLabel(state.email, { property: state.siteUrl });
          return who ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("p", { className: `text-sm ${ui.muted}`, children: [
            "Connected as ",
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("strong", { className: ui.ink, children: who }),
            state.siteUrl ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
              " \xB7 ",
              /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("strong", { className: ui.ink, children: state.siteUrl })
            ] }) : null,
            "."
          ] }) : state.siteUrl ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("p", { className: `text-sm ${ui.muted}`, children: [
            "Property ",
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("strong", { className: ui.ink, children: state.siteUrl }),
            "."
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Connected." });
        })(),
        state.siteUrl && state.sites.length <= 1 ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Using the mapped Search Console property." }) : state.sites.length ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: "Property" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
            "select",
            {
              className: ui.input,
              value: state.siteUrl || "",
              disabled: busy,
              onChange: (e) => void run(() => api.setProperty(e.target.value), "Property saved."),
              children: [
                !state.siteUrl ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("option", { value: "", children: "Pick a property" }) : null,
                state.sites.map((s) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("option", { value: s, children: s }, s))
              ]
            }
          )
        ] }) : state.siteUrl ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Mapped property is saved. Pull to refresh rankings." }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: `This Google account has no verified Search Console properties.
Add ${state.domain} in Search Console, or connect the account that owns it.` }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
            "button",
            {
              type: "button",
              className: ui.primary,
              disabled: busy || !state.siteUrl,
              onClick: () => void run(() => api.pull(), "Pulled the latest Search Console data.", "Pulling from Google\u2026"),
              children: busy ? "Pulling\u2026" : "Pull now"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => void connect(), children: "Switch Google account" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { type: "button", className: ui.danger, disabled: busy, onClick: () => void run(() => api.disconnect(), "Disconnected."), children: "Disconnect" })
        ] })
      ] }) : null
    ] }),
    snap ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: `${ui.card} space-y-3`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { className: `text-lg font-semibold ${ui.ink}`, children: "Rankings" }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: `Last ${snap.days} days on ${snap.siteUrl}: ${num(snap.totals.clicks)} clicks, ${num(snap.totals.impressions)} impressions, ${num(filteredRows.length || snap.totals.queries)} queries.
Top-10 keywords: ${top10Count}.
Pulled ${new Date(snap.importedAt).toLocaleString()}.` })
      ] }),
      filteredRows.length ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("table", { className: "w-full text-left text-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("tr", { className: `border-b border-[var(--social-line,#e5e7eb)] text-xs uppercase ${ui.muted}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("th", { className: "py-2 pr-3 font-semibold", children: "Query" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("th", { className: "py-2 pr-3 text-right font-semibold", children: "Clicks" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("th", { className: "py-2 pr-3 text-right font-semibold", children: "Impressions" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("th", { className: "py-2 pr-3 text-right font-semibold", children: "CTR" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("th", { className: "py-2 text-right font-semibold", children: "Position" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("tbody", { children: filteredRows.slice(0, ROWS_SHOWN).map((r) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("tr", { className: `border-b border-[var(--social-line,#e5e7eb)] last:border-0 ${ui.ink}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("td", { className: "py-2 pr-3", children: r.query }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("td", { className: "py-2 pr-3 text-right tabular-nums", children: num(r.clicks) }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("td", { className: "py-2 pr-3 text-right tabular-nums", children: num(r.impressions) }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("td", { className: "py-2 pr-3 text-right tabular-nums", children: pct(r.ctr) }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("td", { className: "py-2 text-right tabular-nums", children: r.position.toFixed(1) })
        ] }, r.query)) })
      ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `text-sm ${ui.muted}`, children: "No search queries in this window yet." })
    ] }) : null,
    (state == null ? void 0 : state.pages) && state.pages.length ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: `${ui.card} space-y-3`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { className: `text-lg font-semibold ${ui.ink}`, children: "Top pages" }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Search Analytics by page for the same window as Rankings." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("table", { className: "w-full text-left text-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("tr", { className: `border-b border-[var(--social-line,#e5e7eb)] text-xs uppercase ${ui.muted}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("th", { className: "py-2 pr-3 font-semibold", children: "Page" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("th", { className: "py-2 pr-3 text-right font-semibold", children: "Clicks" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("th", { className: "py-2 pr-3 text-right font-semibold", children: "Impressions" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("th", { className: "py-2 pr-3 text-right font-semibold", children: "CTR" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("th", { className: "py-2 text-right font-semibold", children: "Position" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("tbody", { children: state.pages.slice(0, ROWS_SHOWN).map((r) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("tr", { className: `border-b border-[var(--social-line,#e5e7eb)] last:border-0 ${ui.ink}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("td", { className: "max-w-[28rem] truncate py-2 pr-3", title: r.page, children: r.page }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("td", { className: "py-2 pr-3 text-right tabular-nums", children: num(r.clicks) }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("td", { className: "py-2 pr-3 text-right tabular-nums", children: num(r.impressions) }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("td", { className: "py-2 pr-3 text-right tabular-nums", children: pct(r.ctr) }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("td", { className: "py-2 text-right tabular-nums", children: r.position.toFixed(1) })
        ] }, r.page)) })
      ] }) })
    ] }) : null,
    (state == null ? void 0 : state.coverageBuckets) && state.coverageBuckets.length ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: `${ui.card} space-y-3`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { className: `text-lg font-semibold ${ui.ink}`, children: "Index sample" }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: `URL Inspection grouped by coverage state.
This is a sample, not the full Pages report in Search Console.` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("ul", { className: "space-y-2 text-sm", children: state.coverageBuckets.map((b) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("li", { className: ui.ink, children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "font-semibold", children: b.count }),
        ` \xB7 ${b.coverageState}`
      ] }, b.coverageState)) })
    ] }) : null,
    (state == null ? void 0 : state.connected) && state.siteUrl && api.submitSitemap ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: `${ui.card} space-y-3`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { className: `text-lg font-semibold ${ui.ink}`, children: "Sitemaps" }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: `Resubmit tells Google to fetch the feed again.
Same as Indexing \u2192 Sitemaps \u2192 Submit in Search Console.
If Google rejects the token, use Switch Google account once.` })
      ] }),
      state.sitemaps && state.sitemaps.length ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("ul", { className: "space-y-3", children: state.sitemaps.map((s) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
        "li",
        {
          className: "flex flex-col gap-2 rounded-lg border border-[var(--social-line,#e5e7eb)] p-3 sm:flex-row sm:items-center sm:justify-between",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "min-w-0 space-y-1 text-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `break-all font-medium ${ui.ink}`, children: s.path }),
              /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("p", { className: ui.muted, children: [
                s.isPending ? "Pending Google fetch" : s.lastDownloaded ? `Last read ${new Date(s.lastDownloaded).toLocaleString()}` : s.lastSubmitted ? `Last submitted ${new Date(s.lastSubmitted).toLocaleString()}` : "Submitted",
                s.errors ? ` \xB7 ${s.errors} errors` : "",
                s.warnings ? ` \xB7 ${s.warnings} warnings` : ""
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
              "button",
              {
                type: "button",
                className: ui.secondary,
                disabled: busy,
                onClick: () => void run(() => api.submitSitemap(s.path), `Resubmitted ${s.path}`),
                children: "Resubmit"
              }
            )
          ]
        },
        s.path
      )) }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Pull now to load submitted sitemaps, or submit the default feed below." }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
        "button",
        {
          type: "button",
          className: ui.primary,
          disabled: busy,
          onClick: () => void run(() => {
            var _a2, _b;
            const feed = ((_b = (_a2 = state.sitemaps) == null ? void 0 : _a2.find((s) => /sitemap/i.test(s.path))) == null ? void 0 : _b.path) || defaultSitemapFeedpath(state.siteUrl || state.domain);
            return api.submitSitemap(feed);
          }, "Sitemap submitted to Google."),
          children: busy ? "Working\u2026" : "Submit default sitemap.xml"
        }
      )
    ] }) : null
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SeoStaff
});
