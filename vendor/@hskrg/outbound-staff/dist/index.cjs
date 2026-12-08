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

// src/index.ts
var src_exports = {};
__export(src_exports, {
  BrandCheatSheet: () => BrandCheatSheet,
  BrandMessages: () => BrandMessages,
  EmailHtmlPreview: () => EmailHtmlPreview,
  FocusMode: () => FocusMode,
  OUTBOUND_FROM_NAME_MAX: () => OUTBOUND_FROM_NAME_MAX,
  OutboundCopyChecklist: () => OutboundCopyChecklist,
  OutboundRequirements: () => OutboundRequirements,
  OutboundStaff: () => OutboundStaff,
  bodyToEmailFragment: () => bodyToEmailFragment,
  buildEmailPreviewDocument: () => buildEmailPreviewDocument,
  fixOutboundGaps: () => fixOutboundGaps,
  mailboxFromNameSaveBody: () => mailboxFromNameSaveBody,
  outboundFromDisplayName: () => outboundFromDisplayName,
  outboundRulesFor: () => outboundRulesFor,
  validateOutboundFromName: () => validateOutboundFromName
});
module.exports = __toCommonJS(src_exports);

// src/staff.tsx
var import_react6 = require("react");

// ../contracts/dist/chunk-ORMEWXMH.js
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

// ../contracts/dist/index.js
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
var BLOG_TITLE_BENEFIT_VERBS = ["Simplify", "Build", "Streamline", "Migrate"];
var BRIEF_IMPERATIVES = [
  "show",
  "demo",
  "demonstrate",
  "showcase",
  "teach",
  "highlight",
  "explain",
  "illustrate",
  "emphasize",
  "emphasise",
  "discuss",
  "describe",
  "educate"
];
var BRIEF_PAIN_LEADS = ["worrying", "struggling", "dealing", "inconvenient"];
var BRIEF_LEAD_RE = new RegExp(`^(?:${[...BRIEF_IMPERATIVES, ...BRIEF_PAIN_LEADS].join("|")})\\b`, "i");
var BENEFIT_VERB_RE = new RegExp(`^(?:${BLOG_TITLE_BENEFIT_VERBS.join("|")})\\b`);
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
  // PLAT-823: the 7-day totals brands used to send in the day fields of the same names.
  "seo.posts_published_week7": def("Blog posts published (7d)", "count", "up", "seo", "internal", null, "week7"),
  "social.posts_published_week7": def("Social posts published (7d)", "count", "up", "social", "internal", null, "week7"),
  "seo.keyword_briefs_week7": def("Keyword briefs (7d)", "count", "up", "seo", "internal", null, "week7"),
  "seo.fixes_applied_week7": def("SEO fixes applied (7d)", "count", "up", "seo", "internal", null, "week7"),
  "ads.leads_week7": def("Ads leads (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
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
  // PLAT-570 (S13 part 2): the rest of the same YouTube row (BR's existing YouTube Analytics pull
  // already reads likes, comments and shares for the day and the 7 days). No new API call.
  "youtube.likes_day": def("YouTube likes", "count", "up", "social", "youtube", null, "day"),
  "youtube.comments_day": def("YouTube comments", "count", "up", "social", "youtube", null, "day"),
  "youtube.shares_day": def("YouTube shares", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_week7": def("YouTube watch minutes (7d)", "count", "up", "social", "youtube", null, "week7"),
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
var OUTBOUND_RAMP = { startPerDay: 5, stepPerDay: 3, maxPerMailbox: 50 };
var OUTBOUND_BRAND_DOMAINS = ["onpavilion.com", "businessrocket.ai", "auraflux.co", "hskrg.com"];
var OUTBOUND_BRAND_DAILY_CAP = 50;
var OUTBOUND_STAGGER_WINDOWS = [
  { label: "morning", startHour: 8, endHour: 11 },
  { label: "midday", startHour: 11, endHour: 14 },
  { label: "afternoon", startHour: 14, endHour: 17 }
];
function emailDomain(email) {
  var _a;
  return ((_a = email.split("@")[1]) != null ? _a : "").trim().toLowerCase();
}
function isBrandDomainEmail(email) {
  return OUTBOUND_BRAND_DOMAINS.includes(emailDomain(email));
}
function mailboxCapLimit(email) {
  return isBrandDomainEmail(email) ? OUTBOUND_BRAND_DAILY_CAP : OUTBOUND_RAMP.maxPerMailbox;
}
var DEFAULT_SEND_WINDOW = {
  timezone: "America/New_York",
  startHour: 9,
  endHour: 17,
  days: [1, 2, 3, 4, 5]
};
var MERGE_KEYS = {
  first_name: "firstName",
  last_name: "lastName",
  company: "company",
  title: "title",
  website: "website",
  city: "city",
  email: "email"
};
function renderMerge(text3, prospect, extra = {}) {
  return text3.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*(?:\|\s*([^}]*?))?\s*\}\}/g, (_m, rawKey, fallback) => {
    var _a, _b;
    const key = rawKey.toLowerCase();
    const field2 = MERGE_KEYS[key];
    const fromProspect = field2 ? prospect[field2] : (_a = prospect.fields) == null ? void 0 : _a[key];
    const value = typeof fromProspect === "string" ? fromProspect.trim() : "";
    if (value) return value;
    const fromExtra = (_b = extra[key]) == null ? void 0 : _b.trim();
    if (fromExtra) return fromExtra;
    return (fallback != null ? fallback : "").trim();
  });
}
var OUTBOUND_MAX_STEPS = 4;
var WEEKDAY = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
function localParts(now, timeZone) {
  var _a;
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(now);
  const get = (type) => {
    var _a2, _b;
    return (_b = (_a2 = parts.find((p) => p.type === type)) == null ? void 0 : _a2.value) != null ? _b : "";
  };
  return {
    weekday: (_a = WEEKDAY[get("weekday")]) != null ? _a : 0,
    hour: Number(get("hour")) % 24,
    ymd: `${get("year")}-${get("month")}-${get("day")}`
  };
}
var OUTBOUND_CALL_OUTCOMES = [
  "answered_scheduled",
  "left_voicemail",
  "no_answer",
  "bad_info"
];
var OUTBOUND_CALL_OUTCOME_LABELS = {
  answered_scheduled: "Answered + Scheduled",
  left_voicemail: "Left Voicemail",
  no_answer: "No Answer",
  bad_info: "Bad Info"
};
var OUTBOUND_CALL_HOURS = { startHour: 8, endHour: 18 };
var OUTBOUND_FOCUS_EMAIL_TARGET = 20;
var OUTBOUND_FOCUS_VELOCITY_DEFAULTS = {
  emailsPerDay: OUTBOUND_FOCUS_EMAIL_TARGET,
  callsPerDay: 40
};
var OUTBOUND_FOCUS_VELOCITY_BY_BRAND = {
  auraflux: { emailsPerDay: OUTBOUND_FOCUS_EMAIL_TARGET, callsPerDay: 40 },
  pavilion: { emailsPerDay: OUTBOUND_FOCUS_EMAIL_TARGET, callsPerDay: 40 },
  businessrocket: { emailsPerDay: OUTBOUND_FOCUS_EMAIL_TARGET, callsPerDay: 40 }
};
function focusVelocityDefaults(brand) {
  const key = String(brand || "").trim().toLowerCase();
  if (key === "auraflux" || key === "af") return OUTBOUND_FOCUS_VELOCITY_BY_BRAND.auraflux;
  if (key === "pavilion" || key === "op" || key === "onpavilion") {
    return OUTBOUND_FOCUS_VELOCITY_BY_BRAND.pavilion;
  }
  if (key === "businessrocket" || key === "br") {
    return OUTBOUND_FOCUS_VELOCITY_BY_BRAND.businessrocket;
  }
  return OUTBOUND_FOCUS_VELOCITY_DEFAULTS;
}
var OUTBOUND_UNDO_BUFFER_MS = 4e3;
function formatLocalClock(now, timeZone) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
      hourCycle: "h12",
      timeZoneName: "short"
    }).format(now);
  } catch (e) {
    return formatLocalClock(now, DEFAULT_SEND_WINDOW.timezone);
  }
}
function isCallableLocalHour(now, timeZone, hours = OUTBOUND_CALL_HOURS) {
  const { hour } = localParts(now, timeZone);
  return hour >= hours.startHour && hour < hours.endHour;
}
var OUTBOUND_INTENTS = ["customer", "partnership", "backlink"];
var OUTBOUND_INTENT_LABELS = {
  customer: "Customer",
  partnership: "Partnership",
  backlink: "Backlink"
};
function resolveOutboundBrand(workspaceId) {
  const id = workspaceId.trim().toLowerCase();
  if (id === "auraflux" || id === "af") return "auraflux";
  if (id === "pavilion" || id === "op" || id === "onpavilion") return "pavilion";
  if (id === "businessrocket" || id === "br" || id === "business-rocket") return "businessrocket";
  return null;
}
var OUTBOUND_BRAND_LABELS = {
  auraflux: "AuraFlux",
  pavilion: "Pavilion",
  businessrocket: "Business Rocket"
};
function brandCheatSheet(brand) {
  switch (brand) {
    case "auraflux":
      return [
        "Say Viewer Peaks, not manual scrubbing.",
        "Mention automated multi-platform publishing.",
        "Target the operator, not just the talent."
      ];
    case "pavilion":
      return [
        "Do not look like an external vendor. Stress white-labeled school brand.",
        "Emphasize saving history for next year board.",
        "Highlight the flat $2,000 launch model.",
        `Customer emails keep the exact demo line: ${PAV_DEMO_LINE}`
      ];
    case "businessrocket":
      return [
        "Keep it hyper-local to Northern Virginia.",
        "Mention the 3-surface framework: Public, Client, Staff.",
        "Target operational text clutter.",
        `Customer emails keep the exact demo line: ${BR_DEMO_LINE}`
      ];
  }
}
var BR_DEMO_URL = "https://homeservicesportal.com";
var PAV_DEMO_URL = "https://communityboardhq.com";
var BR_DEMO_LINE = `Here's an example of what your new website could look like: ${BR_DEMO_URL}`;
var PAV_DEMO_LINE = `Here's an example of what your new website could look like: ${PAV_DEMO_URL}`;
var BR_COLD_BODY = `Hi {{first_name|there}},

I noticed {{company|your shop}} has been growing. Congrats.

Scaling this fast usually means the team is stuck in group texts, repetitive ops, or manual follow-up.

Business Rocket gives NoVA trade shops Public, Client, and Staff surfaces so dispatch and customer updates stop living in messy threads. Your crew stays on high-value jobs instead of chasing texts.

${BR_DEMO_LINE}

Are dispatch and customer updates still living in group texts?

Best,
{{sender_name|Rob}}`;
var AF_COLD_BODY = `Hi {{first_name|there}},

AuraFlux Peaks turns viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}.

You can try it free for 7 days. No card. If it does not save your team time that week, you walk away.

Reply yes to this email and I will send you the sign-up. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

AuraFlux Peaks handles the clip and publish path. Try it on {{company|your channel}} free for 7 days. No card, no charge.

Reply yes if you want in. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY = `Hi {{first_name|there}},

We are opening a small set of free 7-day AuraFlux Peaks trials while we finish production testing. No card. No charge for those 7 days.

You get Peaks: turn viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}. If it clearly saves your team time that week, you keep going. If not, you walk away.

Reply yes to this email and I will send you the sign-up this week. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

We are not selling hard yet. We want a few real channels on AuraFlux Peaks free for 7 days so we can finish testing with live workflows. No card, no charge.

Reply yes if you want a free 7-day trial for {{company|your channel}}. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var OP_COLD_BODY = `Hi {{first_name|there}},

When a PTO or PTA board turns over, files, forms, and parent pages often scatter across personal drives and last year's tools.

Pavilion gives {{company|your school community}} a white-labeled site, member portal, and Staff workspace that stay with the school brand. History and sign-ups survive the June transition.

Whether you are launching a new board year or replacing a patchwork of tools, we keep parents and officers on one surface.

${PAV_DEMO_LINE}

Mind if I send a short PDF on how boards keep continuity without looking like an outside vendor?

Best,
{{sender_name|Rob}}`;
var BACKLINK_EXCHANGE_FIELDS = [
  "link_from_url",
  "link_to_url",
  "offer_url",
  "offer_title",
  "client_brand"
];
var BR_BACKLINK_BODY = `Hi {{first_name|there}},

I am with Business Rocket, helping {{client_brand|our brand}} with a small editorial exchange. {{company|Your site}} covers NoVA home services and local ops in a way that fits.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our local trade ops page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|NoVA trade ops case study}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var OP_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} reaches parents and school communities that care about board continuity and fundraiser ops.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Officer Continuity Playbook page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Officer Continuity Playbook}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var AF_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} covers clipping, streaming growth, or creator ops. That is a fit for a small editorial exchange around Peaks.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Peaks resource page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Peaks vs timeline editors}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var BACKLINK_FU_BODY = `Hi {{first_name|there}},

Quick bump on the editorial exchange.

We still want a cite from {{link_from_url|your page}} to {{link_to_url|our page}}, and we will reciprocate at {{offer_url|our offer page}}.

Reply yes if you want the exact anchors. A no is fine too.

Best,
{{sender_name|Rob}}`;
var BACKLINK_BYE_BODY = `Hi {{first_name|there}},

Closing the loop on the link exchange so I do not keep pinging your inbox.

If timing opens later for {{link_to_url|our page}} and {{offer_url|our offer}}, reply here.

Best,
{{sender_name|Rob}}`;
var AF_DESIGN_PARTNER_STARTER_ID = "af-peaks-trial";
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
      id: "af-creator-trial",
      label: "Free 7-day Peaks trial (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7 days on {{company|your}} Peaks workflow",
          body: AF_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial for {{company|your channel}}",
          body: AF_COLD_BODY_B
        }
      ]
    },
    {
      // PLAT-714: campaign "Creators Peaks free trial Nov 2026" (cmp_j3MSKA2GKO0n). Id kept so that
      // campaign keeps working; same 7-day, free, no-card offer as af-creator-trial.
      id: AF_DESIGN_PARTNER_STARTER_ID,
      label: "Free 7-day Peaks trial, testing pitch (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7-day Peaks trial for {{company|your}} workflow",
          body: AF_DP_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial, no card, for {{company|your channel}}",
          body: AF_DP_COLD_BODY_B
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
          subject: "Continuity for {{company|your school}}'s board year",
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
function coldStartersForBrand(brand) {
  var _a;
  return (_a = OUTBOUND_COLD_STARTERS[brand]) != null ? _a : [];
}
function coldStartersForIntent(brand, intent) {
  return coldStartersForBrand(brand).filter((s) => s.intent === intent);
}
function coldStarterById(brand, starterId) {
  var _a;
  return (_a = coldStartersForBrand(brand).find((s) => s.id === starterId)) != null ? _a : null;
}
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

Following up on my last note. I know you're likely on a job site right now.

Business Rocket keeps dispatch, job updates and customer messages in one place, so your crew isn't chasing group texts and customers get updates without having to call.

Worth a quick look? Reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_FU_ENGAGED = `Hi {{first_name|there}},

Circling back once on dispatch at {{company|your shop}}.

When job updates and customer messages live in one place, the office stops relaying texts and customers stop calling to ask where the crew is.

If that would help, reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_BYE = `Hi {{first_name|there}},

I'll stop checking in for now. It sounds like the timing isn't right.

If dispatch and customer updates start piling up in group texts again, reply here and I'll send a quick walkthrough of Business Rocket.

Take care out there,
{{sender_name|Rob}}`;
var AF_FU_DEFAULT = `Hey {{first_name|there}},

Quick bump. The free 7-day Peaks trial is still open for {{company|your channel}} this week.

No card up front. You try the clip and publish path. Keep going only if it earns its keep.

Reply yes and I will send it over. No site link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_FU_ENGAGED = `Hey {{first_name|there}},

Saw my last note may have landed mid-edit week.

Still happy to set {{company|your channel}} up with a free 7-day AuraFlux Peaks trial. No card. Reply yes and I set you up. No checkout or pricing page in this thread.

Peace,
{{sender_name|Rob}}`;
var AF_BYE = `Hey {{first_name|there}},

I am closing the free 7-day Peaks invite for {{company|your channel}} so I do not jam your notifications.

If timing opens up later and you want to try AuraFlux free for 7 days with no card, reply here and I will send it over.

Keep crushing the edits.

Best,
{{sender_name|Rob}}`;
var AF_DP_FU_DEFAULT = `Hey {{first_name|there}},

Quick bump. I am keeping a free 7-day Peaks trial open for {{company|your channel}} this week.

No card up front. You try the clip and publish path. We only keep going if it earns its keep.

Reply yes and I will turn it on. No site link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_DP_FU_ENGAGED = `Hey {{first_name|there}},

Saw my last note may have landed mid-edit week.

Still offering {{company|your channel}} a free 7-day AuraFlux Peaks trial while we finish testing. No card. Reply yes and I set you up. No checkout or pricing page in this thread.

Peace,
{{sender_name|Rob}}`;
var AF_DP_BYE = `Hey {{first_name|there}},

I am closing the free 7-day Peaks invite for {{company|your channel}} so I do not jam your notifications.

If timing opens up later and you want to try AuraFlux free for 7 days with no card, reply here and I will send it over.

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
          { subject: "Following up: dispatch at {{company|your shop}}", body: BR_FU_DEFAULT },
          { subject: "One place for dispatch and customer updates", body: BR_FU_ENGAGED }
        ]
      },
      {
        id: "br-bye",
        delayDays: 7,
        variants: [{ subject: "Closing the loop", body: BR_BYE }]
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
          { subject: "Free 7-day trial still open for {{company|your channel}}", body: AF_FU_DEFAULT },
          { subject: "Your free Peaks trial is still open", body: AF_FU_ENGAGED }
        ]
      },
      {
        id: "af-bye",
        delayDays: 5,
        variants: [{ subject: "Closing the free trial invite for {{company|your channel}}", body: AF_BYE }]
      }
    ]
  }
};
function brandSequenceFor(brand) {
  return OUTBOUND_BRAND_SEQUENCES[brand];
}
function brandSequenceSteps(brand, starterId) {
  const seq = brandSequenceFor(brand);
  const starter = starterId ? coldStarterById(brand, starterId) : coldStartersForBrand(brand)[0];
  const steps = seq.steps.map((s) => ({
    id: s.id,
    delayDays: s.delayDays,
    variants: s.variants.map((v) => ({ subject: v.subject, body: v.body }))
  }));
  if (starter && steps[0]) {
    steps[0] = __spreadProps2(__spreadValues2({}, steps[0]), {
      delayDays: 0,
      variants: starter.variants.map((v) => ({ subject: v.subject, body: v.body }))
    });
  }
  if (brand === "auraflux" && (starter == null ? void 0 : starter.id) === AF_DESIGN_PARTNER_STARTER_ID) {
    if (steps[1]) {
      steps[1] = __spreadProps2(__spreadValues2({}, steps[1]), {
        variants: [
          { subject: "Still holding a free 7-day trial for {{company|your channel}}", body: AF_DP_FU_DEFAULT },
          { subject: "Free 7-day trial still open", body: AF_DP_FU_ENGAGED }
        ]
      });
    }
    if (steps[2]) {
      steps[2] = __spreadProps2(__spreadValues2({}, steps[2]), {
        variants: [{ subject: "Closing the free trial for {{company|your channel}}", body: AF_DP_BYE }]
      });
    }
  }
  if ((starter == null ? void 0 : starter.intent) === "backlink") {
    if (steps[1]) {
      steps[1] = {
        id: `${brand}-backlink-fu`,
        delayDays: seq.followUpDelayDays,
        variants: [
          { subject: "Quick bump on the editorial exchange", body: BACKLINK_FU_BODY },
          { subject: "Still open to a cite swap?", body: BACKLINK_FU_BODY }
        ]
      };
    }
    if (steps[2]) {
      steps[2] = {
        id: `${brand}-backlink-bye`,
        delayDays: seq.goodbyeDelayDays,
        variants: [{ subject: "Closing the link exchange loop", body: BACKLINK_BYE_BODY }]
      };
    }
  }
  return steps.slice(0, OUTBOUND_MAX_STEPS);
}
function brandIntentFieldKeys(brand, intent) {
  if (intent === "backlink") return [...BACKLINK_EXCHANGE_FIELDS];
  if (brand === "auraflux") {
    if (intent === "customer") return ["stream_platforms"];
    if (intent === "partnership") return ["complementary_creator_tool"];
    return ["competitor_clipping_tool"];
  }
  if (brand === "pavilion") {
    if (intent === "customer") return ["school_district", "active_officer_role"];
    if (intent === "partnership") return ["local_vendor_type"];
    return ["parenting_or_edu_blog_url"];
  }
  if (intent === "customer") return ["trade_type", "current_ops_bottleneck"];
  if (intent === "partnership") return ["partner_type"];
  return ["nova_directory_url"];
}
function brandListPrefix(brand) {
  return brand === "auraflux" ? "AF" : brand === "pavilion" ? "Pavilion" : "BR";
}
function suggestedListName(brand, intent) {
  return `${brandListPrefix(brand)}-${intent}`;
}
function poolListName(brand) {
  return `${brandListPrefix(brand)}-pool`;
}
function outboundListName(brand) {
  return `${brandListPrefix(brand)}-outbound`;
}
function isOutboundListName(listName) {
  return /-(outbound)$/i.test(listName.trim());
}
function isPoolListName(listName) {
  return /-(pool)$/i.test(listName.trim());
}
function outboundSourceDeskCopy(brand, poolName) {
  if (brand === "pavilion") {
    return {
      title: "Load from sources",
      body: `Sync saved ProPublica PTA/PTO rows into ${poolName}.
Fetch more pulls up to 25 live NoVA parent orgs and crawls Parents/PTO pages for email and phone.
When crawl finds nothing, Staff MX-checks the school domain then stores a deduced pattern (Gmail or pto@school) tagged deduced.
Deduced addresses stay pool and Focus only until crawl confirms. Queue for tomorrow skips them.
Approve campaign copy first, check who goes, then Queue for tomorrow.
Skip leaves them in the pool. Remove drops them from the pool and source table.`,
      loadLabel: "Load from sources",
      fetchLabel: "Fetch more (25)"
    };
  }
  if (brand === "businessrocket") {
    return {
      title: "Load from sources",
      body: `Sync saved service companies (HVAC, plumbing, roofing, electrical) into ${poolName}.
Fetch more prefers Google Business / Places listings only when ALLOW_PLACES_BILLABLE=1; otherwise OSM.
Each hit gets a depth-2 site crawl (mailto, contact/about/services). No deduced pattern emails.
Approve campaign copy first, check who goes, then Queue for tomorrow.
Skip leaves them in the pool. Remove drops them from the pool and source table.`,
      loadLabel: "Load from sources",
      fetchLabel: "Fetch more (25)"
    };
  }
  if (brand === "auraflux") {
    return {
      title: "Load from sources",
      body: `Sync saved creator rows (YouTube, Kick, Twitch; real email, phone first) into ${poolName}.
Pick a source, then Fetch more pulls up to 25 creators in the Creator band. Only long-form creators are kept: VODs or long streams, podcasts, or full-stream playlists.
Email comes from the public bio, then Linktree/Beacons/Bento, then the creator site. No deduced pattern emails.
Approve campaign copy first, check who goes, then Queue for tomorrow.
Skip leaves them in the pool. Remove drops them from the pool and source table.`,
      loadLabel: "Load from sources",
      fetchLabel: "Fetch more (25)"
    };
  }
  return {
    title: "Load from sources",
    body: `Sync saved source rows into ${poolName}.
Fetch more pulls a live batch for this brand when a source adapter is configured.
Approve campaign copy first, then Queue for tomorrow.`,
    loadLabel: "Load from sources",
    fetchLabel: "Fetch more (25)"
  };
}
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

// src/focus.tsx
var import_react4 = require("react");

// src/email-preview.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function bodyToEmailFragment(body, bodyHtml) {
  const rich = String(bodyHtml != null ? bodyHtml : "").trim();
  if (rich) return rich;
  let html = String(body || "").trim();
  if (!html) {
    return `<p style="margin:0;color:#9ca3af;font-style:italic">Empty body</p>`;
  }
  if (!/<[a-zA-Z]/.test(html)) {
    html = escapeHtml(html).split(/\n/).map((line) => line.trimEnd()).join("<br>\n");
    html = html.replace(/(https?:\/\/[^\s<]+)/gi, (url) => {
      return `<a href="${escapeHtml(url)}" style="color:#1d4ed8;text-decoration:underline">${escapeHtml(url)}</a>`;
    });
    return html;
  }
  return html.replace(/\n/g, "<br>\n");
}
function buildEmailPreviewDocument(opts) {
  const subject = String(opts.subject || "").trim() || "(no subject)";
  const from = String(opts.fromLabel || "Your brand").trim();
  const to = String(opts.toLabel || "prospect@example.com").trim();
  const fragment = bodyToEmailFragment(opts.body, opts.bodyHtml);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${escapeHtml(subject)}</title>
<style>
  body { margin:0; padding:0; background:#eef1f4; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif; color:#1a1a1a; }
  .chrome { background:#fff; border-bottom:1px solid #e5e7eb; padding:14px 18px 12px; }
  .subject { margin:0 0 8px; font-size:1.0625rem; font-weight:700; line-height:1.3; }
  .meta { margin:0; font-size:.75rem; color:#5a6070; line-height:1.45; }
  .meta strong { color:#1a1a1a; font-weight:600; }
  .stage { padding:20px 12px 28px; }
  .card { max-width:640px; margin:0 auto; background:#fff; border:1px solid #e5e7eb; border-radius:12px; padding:22px 20px; font-size:.9375rem; line-height:1.55; word-break:break-word; }
  .card a { color:#1d4ed8; }
</style>
</head>
<body>
  <div class="chrome">
    <p class="subject">${escapeHtml(subject)}</p>
    <p class="meta"><strong>From</strong> ${escapeHtml(from)}</p>
    <p class="meta"><strong>To</strong> ${escapeHtml(to)}</p>
  </div>
  <div class="stage"><div class="card">${fragment}</div></div>
</body>
</html>`;
}
function EmailHtmlPreview({
  subject,
  fromLabel,
  toLabel,
  body,
  bodyHtml,
  title = "Email preview",
  minHeight = 420,
  className,
  defaultOpen = true
}) {
  const [open2, setOpen] = (0, import_react.useState)(defaultOpen);
  const srcDoc = (0, import_react.useMemo)(
    () => buildEmailPreviewDocument({ subject, fromLabel, toLabel, body, bodyHtml }),
    [subject, fromLabel, toLabel, body, bodyHtml]
  );
  if (!open2) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        type: "button",
        className: "text-xs font-semibold underline text-[#5A6070]",
        onClick: () => setOpen(true),
        children: [
          "Show ",
          title.toLowerCase()
        ]
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      className: className || "rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-[#F7F8FA] overflow-hidden",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between gap-2 border-b border-[var(--outbound-line,#e5e7eb)] bg-white px-3 py-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-semibold text-[#1A1A1A]", children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              className: "text-xs font-semibold underline text-[#5A6070]",
              onClick: () => setOpen(false),
              children: "Hide"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "iframe",
          {
            title,
            srcDoc,
            sandbox: "",
            className: "w-full border-0 bg-[#eef1f4]",
            style: { minHeight }
          }
        )
      ]
    }
  );
}

// src/checklist-panel.tsx
var import_react3 = require("react");

// ../preflight/dist/ui.js
var import_react2 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var PREFLIGHT_GROUPS = ["Copy", "Media", "Channel rules", "Schedule", "Brand voice", "Compliance"];
function preflightChecklistSummary(rows) {
  const applicable = rows.filter((r) => r.state !== "not_applicable");
  const passed = applicable.filter((r) => r.state === "pass").length;
  const failed = applicable.filter((r) => r.state === "fail").length;
  const pending = applicable.filter((r) => r.state === "pending").length;
  const parts = [`${passed}/${applicable.length} passed`];
  if (failed) parts.push(`${failed} ${failed === 1 ? "needs" : "need"} fix`);
  if (pending) parts.push(`${pending} not checked yet`);
  return { total: applicable.length, passed, failed, pending, notApplicable: rows.length - applicable.length, line: parts.join(" \xB7 ") };
}
function groupPreflightRows(rows) {
  const rank = { fail: 0, pending: 1, pass: 2, not_applicable: 3 };
  return PREFLIGHT_GROUPS.map((group) => ({
    group,
    rows: rows.filter((r) => r.group === group).sort((a, b) => rank[a.state] - rank[b.state])
  })).filter((g) => g.rows.length);
}
function measuredVsLimit(row) {
  const m = row.measured;
  const l = row.limit;
  const has = (v) => v !== null && v !== void 0 && v !== "";
  if (!has(m) && !has(l)) return "";
  if (typeof m === "boolean") return has(l) ? `${m ? "yes" : "no"} (needs ${l})` : m ? "yes" : "no";
  if (typeof m === "number" && typeof l === "number") return `${m} / ${l}`;
  if (has(m) && has(l)) return `${m} (limit ${l})`;
  return has(m) ? `measured ${m}` : `limit ${l}`;
}
var t = {
  card: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-3 text-xs",
  ink: "text-[var(--social-ink,#1a1a1a)]",
  muted: "text-[var(--social-muted,#5a6070)]",
  soft: "bg-[var(--social-soft,#f8fafc)]",
  button: "inline-flex items-center rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--social-ink,#1a1a1a)] hover:bg-[var(--social-soft,#f3f4f6)] disabled:opacity-50"
};
var DOT = {
  pass: "bg-emerald-600",
  fail: "bg-red-600",
  pending: "bg-amber-400",
  not_applicable: "bg-gray-300"
};
var STATE_LABEL = {
  pass: "Pass",
  fail: "Needs fix",
  pending: "Not checked yet",
  not_applicable: "Skipped (does not apply)"
};
function Row({ row }) {
  const [open2, setOpen] = (0, import_react2.useState)(row.state === "fail");
  const mv = measuredVsLimit(row);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { className: "rounded-md border border-[var(--social-line,#e5e7eb)] bg-white", "data-preflight-check": row.id, "data-state": row.state, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "button",
      {
        type: "button",
        className: "flex w-full items-start gap-2 px-2 py-1.5 text-left",
        "aria-expanded": open2,
        onClick: () => setOpen((v) => !v),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": true, className: `mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-sm ${DOT[row.state]}` }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: `min-w-0 flex-1 ${t.ink}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-semibold", children: row.title }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: `ml-1 ${row.state === "fail" ? "text-red-700" : t.muted}`, children: [
              STATE_LABEL[row.state],
              mv ? ` \xB7 ${mv}` : ""
            ] })
          ] })
        ]
      }
    ),
    open2 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `space-y-1 border-t border-[var(--social-line,#e5e7eb)] px-2 py-1.5 ${t.ink}`, children: [
      row.state !== "pass" || row.source !== "record" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: row.state === "fail" ? "text-red-800" : t.muted, children: row.reason }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-semibold", children: "How to pass:" }),
        " ",
        row.howToPass
      ] }),
      row.state === "fail" && row.manualFix ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-semibold", children: "Suggested fix:" }),
        " ",
        row.manualFix
      ] }) : null,
      row.retries.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "font-semibold", children: "Automatic retries" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ol", { className: "ml-4 list-decimal space-y-0.5", children: row.retries.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
          "Retry ",
          r.n,
          ": ",
          r.changed,
          ".",
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: r.outcome === "fixed" ? "text-emerald-700" : r.outcome === "failed" ? "text-red-700" : t.muted, children: r.outcome === "fixed" ? "Fixed it." : r.outcome === "failed" ? `Still failed${r.reason ? `: ${r.reason}` : "."}` : `Skipped${r.reason ? `: ${r.reason}` : "."}` })
        ] }, `${r.n}-${i}`)) })
      ] }) : null,
      row.source === "live" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: t.muted, children: "Checked live here; preflight confirms it on save and Approve." }) : null
    ] }) : null
  ] });
}
function PreflightChecklist(props) {
  var _a;
  const summary = preflightChecklistSummary(props.rows);
  const [open2, setOpen] = (0, import_react2.useState)((_a = props.defaultOpen) != null ? _a : summary.failed > 0);
  const [running, setRunning] = (0, import_react2.useState)(false);
  const [fixing, setFixing] = (0, import_react2.useState)(false);
  const groups = groupPreflightRows(props.rows);
  const tone = summary.failed ? "text-red-800" : summary.pending ? "text-amber-900" : "text-emerald-800";
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: `${t.card} ${props.className || ""}`, "data-preflight-checklist": true, "aria-label": props.title || "Preflight checklist", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "flex min-w-0 flex-1 items-center gap-2 text-left", "aria-expanded": open2, onClick: () => setOpen((v) => !v), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": true, className: `inline-block text-xs ${t.muted}`, children: open2 ? "\u25BE" : "\u25B8" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `font-semibold ${t.ink}`, children: props.title || "Preflight checklist" }),
        props.badge ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rounded-full border border-[var(--social-line,#e5e7eb)] px-1.5 py-0.5 text-xs font-semibold tracking-wide", "data-preflight-badge": true, children: props.badge }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `font-semibold ${tone}`, "data-preflight-summary": true, children: summary.total ? summary.line : "No checks apply" })
      ] }),
      props.onFixGaps && summary.failed > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: t.button,
          disabled: props.busy || fixing,
          title: props.fixGapsTitle || "Closes every failing checklist gap and puts the fix in the form. Nothing is saved or published.",
          "data-preflight-fix-gaps": true,
          onClick: () => {
            var _a2;
            setFixing(true);
            Promise.resolve((_a2 = props.onFixGaps) == null ? void 0 : _a2.call(props)).finally(() => setFixing(false));
          },
          children: fixing ? "Fixing the gaps\u2026" : "Fix the gaps for me"
        }
      ) : null,
      props.onRunAgain ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: t.button,
          disabled: props.busy || running,
          onClick: () => {
            var _a2;
            setRunning(true);
            Promise.resolve((_a2 = props.onRunAgain) == null ? void 0 : _a2.call(props)).finally(() => setRunning(false));
          },
          children: running ? "Running\u2026" : "Run preflight"
        }
      ) : null
    ] }),
    props.note ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: `mt-1 ${t.muted}`, children: props.note }) : null,
    open2 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "mt-2 space-y-2", children: groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: `mb-1 text-xs font-semibold uppercase tracking-wide ${t.muted}`, children: [
        g.group,
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "normal-case tracking-normal", children: [
          "(",
          g.rows.filter((r) => r.state === "pass").length,
          "/",
          g.rows.filter((r) => r.state !== "not_applicable").length,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "space-y-1", children: g.rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Row, { row: r }, r.id)) })
    ] }, g.group)) }) : null
  ] });
}
function PreflightRequirements(props) {
  var _a;
  const [open2, setOpen] = (0, import_react2.useState)((_a = props.defaultOpen) != null ? _a : true);
  const groups = PREFLIGHT_GROUPS.map((g) => ({ group: g, lines: props.requirements.filter((r) => r.group === g) })).filter((g) => g.lines.length);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: `${t.card} ${t.soft} ${props.className || ""}`, "data-preflight-requirements": true, "aria-label": props.title || "What this will need", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "flex w-full items-center gap-2 text-left", "aria-expanded": open2, onClick: () => setOpen((v) => !v), children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": true, className: `inline-block text-xs ${t.muted}`, children: open2 ? "\u25BE" : "\u25B8" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `font-semibold ${t.ink}`, children: props.title || "What this will need" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: t.muted, children: [
        props.requirements.length,
        " requirements"
      ] })
    ] }),
    props.note ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: `mt-1 ${t.muted}`, children: props.note }) : null,
    open2 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "mt-2 space-y-2", children: groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: `mb-0.5 text-xs font-semibold uppercase tracking-wide ${t.muted}`, children: g.group }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: `ml-4 list-disc space-y-0.5 ${t.ink}`, children: g.lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: l.text }, i)) })
    ] }, g.group)) }) : null
  ] });
}

// ../outbound/dist/chunk-T7OXK4ML.js
var __defProp3 = Object.defineProperty;
var __defProps3 = Object.defineProperties;
var __getOwnPropDescs3 = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols3 = Object.getOwnPropertySymbols;
var __hasOwnProp3 = Object.prototype.hasOwnProperty;
var __propIsEnum3 = Object.prototype.propertyIsEnumerable;
var __defNormalProp3 = (obj, key, value) => key in obj ? __defProp3(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues3 = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp3.call(b, prop))
      __defNormalProp3(a, prop, b[prop]);
  if (__getOwnPropSymbols3)
    for (var prop of __getOwnPropSymbols3(b)) {
      if (__propIsEnum3.call(b, prop))
        __defNormalProp3(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps3 = (a, b) => __defProps3(a, __getOwnPropDescs3(b));
var PROGRAM_MODULE_CONTRACT_VERSION2 = "programs.v1";
var PROGRAM_MODULE_CAPABILITY2 = {
  catalog: "programs.catalog",
  rollingEnrollment: "programs.rolling_enrollment",
  expressCheckout: "programs.express_checkout",
  roster: "programs.roster"
};
var PROGRAM_MODULE_CONTRACTS2 = {
  "site.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION2,
    capabilities: [
      PROGRAM_MODULE_CAPABILITY2.catalog,
      PROGRAM_MODULE_CAPABILITY2.rollingEnrollment
    ]
  },
  "portal.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION2,
    capabilities: [PROGRAM_MODULE_CAPABILITY2.expressCheckout]
  },
  "staff.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION2,
    capabilities: [PROGRAM_MODULE_CAPABILITY2.roster]
  }
};
var MODULE_PRODUCTS2 = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MODULE_GROUPS2 = [
  "website",
  "portal",
  "staff",
  "commerce",
  "comms",
  "finance",
  "connect",
  "platform"
];
var PRODUCT_MODULE_IDS2 = [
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
var ALL2 = ["pavilion", "businessrocket", "auraflux"];
var PAVILION2 = ["pavilion"];
var PAVILION_BR2 = ["pavilion", "businessrocket"];
var BR2 = ["businessrocket"];
var AF2 = ["auraflux"];
var RCG2 = ["rcg"];
var MODULE_DEFINITIONS2 = [
  ["site.home", "Public home", "website", PAVILION_BR2, "Visitor home and primary landing"],
  ["site.marketing_pages", "Marketing pages", "website", PAVILION_BR2, "About, team, contact, legal"],
  ["site.programs", "Programs catalog", "website", PAVILION2, "Enrichment and class catalog", ["website", "staff"], void 0, PROGRAM_MODULE_CONTRACTS2["site.programs"]],
  ["site.events", "Events", "website", PAVILION_BR2, "Public events and staff Events", ["website", "staff"]],
  ["site.fundraising", "Fundraising page", "website", PAVILION2, "Public fundraising goals and sponsorships", ["website", "staff"]],
  ["site.retail", "Online store", "commerce", PAVILION2, "Catalog, cart, and checkout", ["website", "staff"], ["connect.square"]],
  ["site.membership_public", "Public plans / join", "website", PAVILION_BR2, "Public plans and add-ons checkout entry"],
  ["site.signups", "Public sign-up sheets", "website", PAVILION_BR2, "Participant sign-up pages", ["website"], ["staff.signups"]],
  ["site.surveys", "Public surveys", "website", PAVILION_BR2, "Survey forms and results", ["website", "staff"]],
  ["site.donate", "Donate", "commerce", PAVILION2, "Flexible donation checkout", ["website", "portal"], ["connect.square"]],
  ["site.p2p", "Peer-to-peer fundraising", "commerce", PAVILION2, "Campaign and personal share pages", ["website", "portal", "staff"], ["site.donate"]],
  ["site.custom_pages", "Custom pages builder", "website", PAVILION_BR2, "Section canvas custom pages", ["website", "staff"], ["staff.pages"]],
  ["site.blog", "Public blog", "website", PAVILION_BR2, "Public blog index and posts", ["website", "staff"]],
  ["portal.family", "Member portal hub", "portal", PAVILION_BR2, "Signed-in home for members"],
  ["portal.membership", "Portal plans & add-ons", "portal", PAVILION_BR2, "Plans, add-ons, tiers, and renewals", ["portal", "staff"], ["portal.family"]],
  ["portal.messages", "Portal inbox", "portal", PAVILION_BR2, "Member inbox messages", ["portal", "staff"], ["portal.family"]],
  ["portal.community", "Community feed", "portal", PAVILION_BR2, "Group activity feed", ["portal", "staff"], ["portal.family"]],
  ["portal.raise", "Portal raise / share links", "portal", PAVILION2, "Family peer-to-peer share links", ["portal"], ["site.p2p", "portal.family"]],
  ["portal.store_card", "Store card / prepaid", "portal", PAVILION2, "Digital store card load and spend", ["portal"], ["connect.square", "portal.family"]],
  ["portal.programs", "Portal program enroll", "portal", PAVILION2, "Enroll and schedule from family login", ["portal"], ["site.programs", "portal.family"], PROGRAM_MODULE_CONTRACTS2["portal.programs"]],
  ["staff.membership", "Staff plans & add-ons", "staff", PAVILION_BR2, "Manage plans, add-ons, and invites"],
  ["staff.members", "Staff members lookup", "staff", PAVILION_BR2, "Account search and act-as"],
  ["staff.messages", "Staff messages", "staff", PAVILION_BR2, "Send portal inbox notes"],
  ["staff.community", "Staff community moderate", "staff", PAVILION_BR2, "Pin and hide community posts", ["staff"], ["portal.community"]],
  ["staff.events", "Staff events", "staff", PAVILION_BR2, "Create and manage events"],
  ["staff.signups", "Staff sign-up sheets", "staff", PAVILION_BR2, "Shift and slot sheets"],
  ["staff.programs", "Staff programs", "staff", PAVILION2, "Class roster, attendance, and curriculum", ["staff"], void 0, PROGRAM_MODULE_CONTRACTS2["staff.programs"]],
  ["staff.cms", "Staff CMS / site settings", "staff", PAVILION_BR2, "Page copy, navigation, and site settings", ["staff", "website"]],
  ["staff.pages", "Staff page sections", "staff", PAVILION_BR2, "Live section canvas and page list"],
  ["staff.brand", "Staff brand", "staff", ALL2, "Logo, colors, and fonts"],
  ["staff.blog", "Staff blog editor", "staff", PAVILION_BR2, "Create and publish public posts", ["staff", "website"], ["site.blog"]],
  ["staff.comms", "Staff comms calendar", "comms", PAVILION_BR2, "Communications calendar and campaigns"],
  ["staff.newsletter", "Nurture sequences", "comms", PAVILION_BR2, "Opt-in welcome and follow-up emails", ["staff"], ["connect.gmail"]],
  ["staff.retail", "Staff retail", "commerce", PAVILION2, "Stock, pickups, and retail operations", ["staff"], ["site.retail"]],
  ["staff.discounts", "Discount codes", "commerce", PAVILION_BR2, "Named percentage discount codes"],
  ["staff.pos", "In-person POS", "commerce", PAVILION_BR2, "Terminal and in-person sales", ["staff"], ["connect.square"]],
  ["staff.finance", "Staff payments", "finance", PAVILION_BR2, "Payment list and refunds"],
  ["staff.budget", "Budget", "finance", PAVILION_BR2, "Budget lines and bank sync", ["staff"], ["connect.plaid"]],
  ["staff.expenses", "Expenses", "finance", PAVILION_BR2, "Reimbursements and expense queue"],
  ["staff.timesheets", "Timesheets", "staff", PAVILION_BR2, "Contractor and team hours"],
  ["staff.tax", "Tax form helpers", "finance", PAVILION_BR2, "Contractor W-9 and filing worksheets"],
  ["staff.check_in", "Tablet check-in", "staff", PAVILION_BR2, "Door or appointment check-in kiosk"],
  ["staff.directory_print", "Printable directory", "staff", PAVILION_BR2, "Printable contact directory"],
  ["staff.sms", "Mass SMS", "comms", PAVILION_BR2, "Mass text messaging", ["staff"], ["connect.twilio"]],
  ["staff.help", "Staff help", "staff", ALL2, "In-app help and knowledge base"],
  ["connect.legacyCms", "legacy CMS connector", "connect", PAVILION2, "legacy CMS and members connector"],
  ["connect.square", "Square payments", "connect", PAVILION_BR2, "Card checkout and point of sale"],
  ["connect.square_ach", "Square ACH", "connect", PAVILION_BR2, "Bank account payment option", ["connect"], ["connect.square"]],
  ["connect.plaid", "Plaid bank sync", "connect", PAVILION_BR2, "Bank feed for books"],
  ["connect.gmail", "Gmail send", "connect", ALL2, "Workspace Gmail outreach"],
  ["connect.twilio", "Twilio SMS", "connect", PAVILION_BR2, "SMS carrier"],
  ["platform.trial", "Shared-stack trial tenancy", "platform", PAVILION2, "Host-to-organization trial tenancy"],
  ["platform.fleet", "Platform fleet console", "platform", PAVILION2, "Owner console for tenants and health"],
  ["br.scheduling", "Scheduling", "staff", BR2, "Appointments and availability", ["website", "portal", "staff"]],
  ["br.invoices", "Invoices", "finance", BR2, "Client invoices and pay links", ["portal", "staff"], ["connect.square"]],
  ["br.crm_pipeline", "CRM pipeline", "staff", BR2, "Leads and deal stages"],
  ["br.client_portal", "Client portal (legacy light)", "portal", BR2, "Legacy light portal for older clients"],
  ["af.overview", "Overview", "staff", AF2, "Superadmin overview on app.auraflux.co"],
  ["af.customers", "Customers", "staff", AF2, "Accounts in the superadmin. Not a paying-customer list"],
  ["af.users", "All users", "staff", AF2, "Users in the superadmin. None are paying customers yet"],
  ["af.support", "Support inbox", "staff", AF2, "Superadmin support inbox"],
  ["af.sms", "SMS inbox", "comms", AF2, "Superadmin SMS inbox"],
  ["af.phone", "Phone", "comms", AF2, "Superadmin phone"],
  ["af.chat", "Chat inbox", "comms", AF2, "Superadmin chat inbox"],
  ["af.crm", "CRM", "staff", AF2, "Superadmin CRM"],
  ["af.permissions", "Permissions", "staff", AF2, "Superadmin permissions"],
  ["af.site", "Site editor", "staff", AF2, "Company site editor. Not a customer website builder"],
  ["af.content", "App content", "staff", AF2, "App content in the superadmin"],
  ["af.jobs", "All jobs", "staff", AF2, "Operator job list"],
  ["af.review", "Review queue", "staff", AF2, "Review queue"],
  ["af.generate", "Generate video", "staff", AF2, "Video generation"],
  ["af.canva", "Canva images", "staff", AF2, "Canva image generation"],
  // PLAT-577: RCG brand Staff desks (owners only). Modules live in @hskrg/rcg.
  ["rcg.pool", "Expert pool", "staff", RCG2, "Referral expert pool, imports and verification", ["staff"]],
  ["rcg.email_outbound", "Referral email outbound", "comms", RCG2, "Referral email drafts, warmup cap and sends", ["staff"], ["rcg.pool"]],
  ["rcg.roles", "Roles", "staff", RCG2, "Open roles and who to refer for them", ["staff"]],
  ["rcg.community", "Community queue", "comms", RCG2, "By-hand community posting queue (forums, groups)", ["staff"]],
  ["rcg.social_extras", "Social caps and kits", "staff", RCG2, "Referral social caps and Fill kits", ["staff"]]
];
function defaultSurfaces2(group) {
  if (group === "website") return ["website"];
  if (group === "portal") return ["portal"];
  if (group === "connect") return ["connect"];
  if (group === "platform") return ["platform"];
  return ["staff"];
}
var MODULE_CATALOG2 = MODULE_DEFINITIONS2.map(
  ([id, label, group, products, summary, surfaces, requires, contract]) => __spreadValues3(__spreadValues3({
    id,
    label,
    group,
    products: [...products],
    summary,
    surfaces: surfaces ? [...surfaces] : defaultSurfaces2(group)
  }, requires ? { requires: [...requires] } : {}), contract ? { contract } : {})
);
var MODULE_PRESET_PAVILION_DEMO2 = {
  id: "pavilion-demo",
  label: "Pavilion demo",
  product: "pavilion",
  modules: MODULE_CATALOG2.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "The Pavilion demo. Not a trial, and not a separate customer set."
};
var CUSTOMER_EXCLUDED_MODULES2 = ["connect.legacyCms", "platform.fleet"];
var MODULE_PRESET_PAVILION_CUSTOMER2 = {
  id: "pavilion-customer",
  label: "Pavilion customer",
  product: "pavilion",
  modules: MODULE_PRESET_PAVILION_DEMO2.modules.filter(
    (id) => !CUSTOMER_EXCLUDED_MODULES2.includes(id)
  ),
  notes: "New Pavilion customer. Everything in the demo except legacy CMS and the owner fleet console."
};
var MODULE_PRESET_DEDICATED_SCHOOL2 = {
  id: "dedicated-school",
  label: "Dedicated school",
  product: "pavilion",
  modules: MODULE_CATALOG2.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Dedicated hosting for one school customer."
};
var MODULE_PRESET_BR_STARTER2 = {
  id: "br-starter",
  label: "Business Rocket starter",
  product: "businessrocket",
  modules: MODULE_CATALOG2.filter(
    (module2) => module2.products.includes("businessrocket") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Starter features for a Business Rocket client. Not a trial."
};
var MODULE_PRESET_AF_STARTER2 = {
  id: "af-starter",
  label: "AuraFlux portal",
  product: "auraflux",
  modules: MODULE_CATALOG2.filter(
    (module2) => module2.products.includes("auraflux") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Video production in the member portal. Not a website builder. Not a trial."
};
var MODULE_PRESET_FLIPPA_LEAD_SITE2 = {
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
var MODULE_PRESET_FLIPPA_TRADES_OS2 = {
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
var MODULE_PRESET_FLIPPA_MEMBERSHIP2 = {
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
var MODULE_PRESET_FLIPPA_PROGRAMS2 = {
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
var MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER2 = {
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
var MODULE_PRESET_FLIPPA_RETAIL2 = {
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
var MODULE_PRESET_FLIPPA_FUNDRAISING2 = {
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
var MODULE_PRESET_FLIPPA_SCHOOL_FULL2 = {
  id: "flippa-school-full",
  label: "Flippa: School / PTO Full Stack",
  product: "pavilion",
  modules: [...MODULE_PRESET_PAVILION_CUSTOMER2.modules],
  notes: "App A8. Full pavilion-customer three surfaces (no legacy CMS, no fleet). Highest Flippa ask."
};
var MODULE_PRESET_CEDAR_GROVE2 = {
  id: "cedar-grove",
  label: "Cedar Grove (community portal)",
  product: "pavilion",
  modules: [...MODULE_PRESET_FLIPPA_SCHOOL_FULL2.modules],
  brandPackSlug: "cedar-grove",
  notes: "Clones the Cedar Grove baseline: pages, copy, role cards, and modules. Your organization name replaces Cedar Grove."
};
var MODULE_PRESET_FIELDLANE2 = {
  id: "fieldlane",
  label: "Fieldlane (field service)",
  product: "businessrocket",
  modules: [...MODULE_PRESET_FLIPPA_TRADES_OS2.modules],
  brandPackSlug: "fieldlane",
  notes: "Clones the Fieldlane baseline: pages, copy, role cards, and modules. Your business name replaces Fieldlane."
};
var LISTING_BASELINE_PRESETS2 = [
  MODULE_PRESET_CEDAR_GROVE2,
  MODULE_PRESET_FIELDLANE2
];
var FLIPPA_MARKETPLACE_PRESETS2 = [
  MODULE_PRESET_FLIPPA_LEAD_SITE2,
  MODULE_PRESET_FLIPPA_TRADES_OS2,
  MODULE_PRESET_FLIPPA_MEMBERSHIP2,
  MODULE_PRESET_FLIPPA_PROGRAMS2,
  MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER2,
  MODULE_PRESET_FLIPPA_RETAIL2,
  MODULE_PRESET_FLIPPA_FUNDRAISING2,
  MODULE_PRESET_FLIPPA_SCHOOL_FULL2
];
var MODULE_PRESETS2 = [
  MODULE_PRESET_PAVILION_DEMO2,
  MODULE_PRESET_PAVILION_CUSTOMER2,
  MODULE_PRESET_DEDICATED_SCHOOL2,
  MODULE_PRESET_BR_STARTER2,
  MODULE_PRESET_AF_STARTER2,
  ...FLIPPA_MARKETPLACE_PRESETS2,
  ...LISTING_BASELINE_PRESETS2
];
var productSet3 = new Set(MODULE_PRODUCTS2);
var moduleSet2 = new Set(PRODUCT_MODULE_IDS2);
var groupSet2 = new Set(MODULE_GROUPS2);
var BLOG_TITLE_BENEFIT_VERBS2 = ["Simplify", "Build", "Streamline", "Migrate"];
var BRIEF_IMPERATIVES2 = [
  "show",
  "demo",
  "demonstrate",
  "showcase",
  "teach",
  "highlight",
  "explain",
  "illustrate",
  "emphasize",
  "emphasise",
  "discuss",
  "describe",
  "educate"
];
var BRIEF_PAIN_LEADS2 = ["worrying", "struggling", "dealing", "inconvenient"];
var BRIEF_LEAD_RE2 = new RegExp(`^(?:${[...BRIEF_IMPERATIVES2, ...BRIEF_PAIN_LEADS2].join("|")})\\b`, "i");
var BENEFIT_VERB_RE2 = new RegExp(`^(?:${BLOG_TITLE_BENEFIT_VERBS2.join("|")})\\b`);
var STORE_KEY2 = /* @__PURE__ */ Symbol.for("@hskrg/contracts/client-orgs");
function store2() {
  const g = globalThis;
  let s = g[STORE_KEY2];
  if (!s) {
    s = { config: { orgs: [], reservedDomainRoots: [] }, listeners: /* @__PURE__ */ new Set() };
    g[STORE_KEY2] = s;
  }
  return s;
}
function cleanId2(value) {
  return String(value || "").replace(/^www\./i, "").trim().toLowerCase();
}
function cleanProfile2(p) {
  return __spreadProps3(__spreadValues3({}, p), {
    id: cleanId2(p.id),
    aliases: (p.aliases || []).map(cleanId2).filter(Boolean),
    aliasFragments: (p.aliasFragments || []).map(cleanId2).filter(Boolean),
    bufferWorkspaces: (p.bufferWorkspaces || []).map(cleanId2).filter(Boolean)
  });
}
function configuredClientOrgs2() {
  return store2().config.orgs;
}
function onClientOrgsChange2(listener) {
  store2().listeners.add(listener);
}
function resolveClientOrgs2(clients) {
  return clients ? clients.map(cleanProfile2) : configuredClientOrgs2();
}
var GSC_STALE_DAYS2 = 4;
var GA4_STALE_DAYS2 = 2;
var ADS_STALE_DAYS2 = 2;
function def2(label, unit, direction, desk, source, staleDays, window2) {
  return { label, unit, direction, desk, source, staleDays, window: window2 };
}
var KPI_METRICS2 = {
  "seo.health_open": def2("Open SEO health issues", "count", "down", "seo", "internal", null, "snapshot"),
  "seo.money_urls_indexed_pct": def2("Money URLs indexed", "pct", "up", "seo", "gsc", GSC_STALE_DAYS2, "snapshot"),
  "seo.organic_clicks": def2("Organic clicks", "count", "up", "seo", "gsc", GSC_STALE_DAYS2, "week7"),
  "seo.organic_impressions": def2("Organic impressions", "count", "up", "seo", "gsc", GSC_STALE_DAYS2, "week7"),
  "seo.organic_sessions": def2("Organic sessions", "count", "up", "seo", "ga4", GA4_STALE_DAYS2, "week7"),
  "seo.posts_published": def2("Blog posts published", "count", "up", "seo", "internal", null, "day"),
  "seo.referring_domains": def2("Referring domains", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.top10_keywords": def2("Top 10 keywords", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.keyword_briefs": def2("Keyword briefs", "count", "up", "seo", "internal", null, "day"),
  "seo.fixes_applied": def2("SEO fixes applied", "count", "up", "seo", "internal", null, "day"),
  "seo.backlink_wins": def2("Backlink wins", "count", "up", "seo", "internal", null, "day"),
  "social.posts_published": def2("Social posts published", "count", "up", "social", "internal", null, "day"),
  "ads.leads": def2("Ads leads", "count", "up", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "outbound.replies": def2("Outbound replies", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.emails_sent": def2("Outbound emails sent", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.calls_made": def2("Outbound calls made", "count", "up", "outbound", "outbound", null, "day")
};
var EXTRA_METRICS2 = {
  "funnel.opt_ins": def2("Opt-ins", "count", "up", "funnel", "crm", null, "day"),
  "funnel.opt_ins_week7": def2("Opt-ins (7d)", "count", "up", "funnel", "crm", null, "week7"),
  // PLAT-823: the 7-day totals brands used to send in the day fields of the same names.
  "seo.posts_published_week7": def2("Blog posts published (7d)", "count", "up", "seo", "internal", null, "week7"),
  "social.posts_published_week7": def2("Social posts published (7d)", "count", "up", "social", "internal", null, "week7"),
  "seo.keyword_briefs_week7": def2("Keyword briefs (7d)", "count", "up", "seo", "internal", null, "week7"),
  "seo.fixes_applied_week7": def2("SEO fixes applied (7d)", "count", "up", "seo", "internal", null, "week7"),
  "ads.leads_week7": def2("Ads leads (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS2, "week7"),
  "sales.orders": def2("Paid orders", "count", "up", "sales", "crm", null, "day"),
  // PLAT-624: GA4 sessions by channel (AI assistants is its own channel) and AI assistant referrals.
  "seo.sessions": def2("Site sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS2, "week7"),
  "seo.key_events": def2("Key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS2, "week7"),
  "seo.ai_sessions": def2("AI assistant sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS2, "week7"),
  "seo.ai_key_events": def2("AI assistant key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS2, "week7"),
  "blog.pageviews_day": def2("Blog pageviews", "count", "up", "blog", "ga4", GA4_STALE_DAYS2, "day"),
  "blog.pageviews_week7": def2("Blog pageviews (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS2, "week7"),
  "blog.users_day": def2("Blog users", "count", "up", "blog", "ga4", GA4_STALE_DAYS2, "day"),
  "blog.users_week7": def2("Blog users (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS2, "week7"),
  "blog.avg_engagement_sec": def2("Blog avg engagement", "seconds", "up", "blog", "ga4", GA4_STALE_DAYS2, "day"),
  "blog.engagement_rate": def2("Blog engagement rate", "ratio", "up", "blog", "ga4", GA4_STALE_DAYS2, "day"),
  "blog.scroll90_pct": def2("Blog 90% scroll", "pct", "up", "blog", "ga4", GA4_STALE_DAYS2, "day"),
  "blog.cta_clicks": def2("Blog CTA clicks", "count", "up", "blog", "ga4", GA4_STALE_DAYS2, "day"),
  "blog.conversions": def2("Blog conversions", "count", "up", "blog", "ga4", GA4_STALE_DAYS2, "day"),
  "blog.gsc_clicks": def2("Blog search clicks", "count", "up", "blog", "gsc", GSC_STALE_DAYS2, "week7"),
  "blog.gsc_impressions": def2("Blog search impressions", "count", "up", "blog", "gsc", GSC_STALE_DAYS2, "week7"),
  "blog.gsc_avg_position": def2("Blog avg search position", "position", "down", "blog", "gsc", GSC_STALE_DAYS2, "week7"),
  "blog.posts_published_day": def2("Blog posts published (day)", "count", "up", "blog", "internal", null, "day"),
  "outbound.target_per_weekday": def2("Outbound weekday target", "count", "neutral", "outbound", "outbound", null, "day"),
  "outbound.sent_day": def2("Outbound sequence sends", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.sent_week7": def2("Outbound sequence sends (7d)", "count", "up", "outbound", "outbound", null, "week7"),
  "ads.spend": def2("Ads spend", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.clicks": def2("Ads clicks", "count", "up", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.conversions": def2("Ads conversions", "count", "up", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.impressions": def2("Ads impressions", "count", "up", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.daily_budget": def2("Ads daily budget", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.pacing_pct": def2("Ads budget pacing", "pct", "neutral", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.ctr": def2("Ads CTR", "ratio", "up", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.cpc": def2("Ads CPC", "usd", "down", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.cpm": def2("Ads CPM", "usd", "down", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.conversion_rate": def2("Ads conversion rate", "ratio", "up", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.cpa": def2("Ads CPA", "usd", "down", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.conversion_value": def2("Ads conversion value", "usd", "up", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.roas": def2("Ads ROAS", "ratio", "up", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.frequency": def2("Ads frequency", "ratio", "neutral", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.reach": def2("Ads reach", "count", "up", "ads", "ads", ADS_STALE_DAYS2, "day"),
  "ads.spend_week7": def2("Ads spend (7d)", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS2, "week7"),
  "ads.clicks_week7": def2("Ads clicks (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS2, "week7"),
  "ads.conversions_week7": def2("Ads conversions (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS2, "week7"),
  "ads.meta_spend_week7": def2("Meta Ads spend (7d)", "usd", "neutral", "ads", "meta", ADS_STALE_DAYS2, "week7"),
  "ads.meta_clicks_week7": def2("Meta Ads clicks (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS2, "week7"),
  "ads.meta_leads_week7": def2("Meta Ads leads (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS2, "week7"),
  "nurture.sends_day": def2("Nurture sends", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.delivery_rate": def2("Nurture delivery rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.hard_bounces": def2("Nurture hard bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.soft_bounces": def2("Nurture soft bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.unique_opens": def2("Nurture unique opens", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.open_rate": def2("Nurture open rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.unique_clicks": def2("Nurture unique clicks", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.ctr": def2("Nurture CTR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.ctor": def2("Nurture CTOR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.conversions": def2("Nurture conversions", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.conversion_rate": def2("Nurture conversion rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.attributed_revenue": def2("Nurture attributed revenue", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.revenue_per_recipient": def2("Nurture revenue per recipient", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.median_optin_to_conversion_hours": def2("Median opt-in to conversion", "hours", "down", "nurture", "nurture", null, "day"),
  "nurture.unsubscribe_rate": def2("Nurture unsubscribe rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.spam_complaint_rate": def2("Nurture spam complaint rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.sends_week7": def2("Nurture sends (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.opens_week7": def2("Nurture opens (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.clicks_week7": def2("Nurture clicks (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "meta.page_views_week7": def2("Facebook page views (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS2, "week7"),
  "meta.page_unique_week7": def2("Facebook unique viewers (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS2, "week7"),
  "meta.page_engagements_week7": def2("Facebook engagements (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS2, "week7"),
  "meta.page_views_prior": def2("Facebook page views (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS2, "prior7"),
  "meta.page_unique_prior": def2("Facebook unique viewers (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS2, "prior7"),
  "meta.page_engagements_prior": def2("Facebook engagements (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS2, "prior7"),
  "meta.ig_reach_week7": def2("Instagram reach (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS2, "week7"),
  "meta.ig_reach_prior": def2("Instagram reach (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS2, "prior7"),
  "meta.ig_media": def2("Instagram media posted", "count", "up", "social", "meta", ADS_STALE_DAYS2, "week7"),
  "meta.ig_engagement": def2("Instagram engagement", "count", "up", "social", "meta", ADS_STALE_DAYS2, "week7"),
  "social_desk.scheduled": def2("Social scheduled", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.drafts": def2("Social drafts", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.published_day": def2("Social published (day)", "count", "up", "social", "internal", null, "day"),
  "social_desk.next7": def2("Social queued next 7d", "count", "up", "social", "internal", null, "snapshot"),
  "social_desk.open_slots": def2("Social open slots", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.awaiting_ok": def2("Social awaiting approval", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.failed": def2("Social failed posts", "count", "down", "social", "internal", null, "snapshot"),
  // PLAT-570 (PLAT-468 S13): YouTube and CRM leads, brand-level first.
  // Views and watch time are what the brand's slice already reads for its YouTube row (the digest's
  // social block); subscribers is the channel's lifetime count (YouTube Data API channels.list,
  // youtube.readonly) when a slice reports it. Watch time is not in the Data API: it is reported
  // only where the brand's existing YouTube pull already has it.
  "youtube.views_day": def2("YouTube views", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_day": def2("YouTube watch minutes", "count", "up", "social", "youtube", null, "day"),
  "youtube.views_week7": def2("YouTube views (7d)", "count", "up", "social", "youtube", null, "week7"),
  "youtube.subscribers": def2("YouTube subscribers", "count", "up", "social", "youtube", null, "snapshot"),
  // PLAT-570 (S13 part 2): the rest of the same YouTube row (BR's existing YouTube Analytics pull
  // already reads likes, comments and shares for the day and the 7 days). No new API call.
  "youtube.likes_day": def2("YouTube likes", "count", "up", "social", "youtube", null, "day"),
  "youtube.comments_day": def2("YouTube comments", "count", "up", "social", "youtube", null, "day"),
  "youtube.shares_day": def2("YouTube shares", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_week7": def2("YouTube watch minutes (7d)", "count", "up", "social", "youtube", null, "week7"),
  // New lead records in the brand's own CRM store that day (not opt-ins, not ad leads).
  "crm.leads_day": def2("CRM leads", "count", "up", "funnel", "crm", null, "day")
};
var METRICS2 = __spreadValues3(__spreadValues3({}, KPI_METRICS2), EXTRA_METRICS2);
var METRIC_IDS2 = Object.keys(METRICS2);
var BANNED_MARKETING_PHRASES2 = [
  "Delve",
  "Game-changer",
  "Unleash",
  "In today's fast-paced world",
  "Unlock your potential"
];
var HOUSE_STYLE_SYSTEM_LINES2 = [
  "Write like a sharp founder emailing a peer. Direct, conversational, specific. Not a corporate marketing department.",
  "Never use em dashes or en dashes.",
  "Never invent statistics, prices, case studies, awards, client names, guarantees, dates, quotes, or offers that are not in the brand facts or kit you were given.",
  `Banned words and phrases: ${BANNED_MARKETING_PHRASES2.join(", ")}, and passive academic filler.`,
  "No keyword stuffing. Prefer semantic variety after the required search-phrase placements (when a search phrase applies)."
];
var BANNED_RE2 = new RegExp(
  `\\b(${BANNED_MARKETING_PHRASES2.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi"
);
var BR_DEMO_URL2 = "https://homeservicesportal.com";
var PAV_DEMO_URL2 = "https://communityboardhq.com";
var BR_DEMO_LINE2 = `Here's an example of what your new website could look like: ${BR_DEMO_URL2}`;
var PAV_DEMO_LINE2 = `Here's an example of what your new website could look like: ${PAV_DEMO_URL2}`;
var BR_COLD_BODY2 = `Hi {{first_name|there}},

I noticed {{company|your shop}} has been growing. Congrats.

Scaling this fast usually means the team is stuck in group texts, repetitive ops, or manual follow-up.

Business Rocket gives NoVA trade shops Public, Client, and Staff surfaces so dispatch and customer updates stop living in messy threads. Your crew stays on high-value jobs instead of chasing texts.

${BR_DEMO_LINE2}

Are dispatch and customer updates still living in group texts?

Best,
{{sender_name|Rob}}`;
var AF_COLD_BODY2 = `Hi {{first_name|there}},

AuraFlux Peaks turns viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}.

You can try it free for 7 days. No card. If it does not save your team time that week, you walk away.

Reply yes to this email and I will send you the sign-up. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_COLD_BODY_B2 = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

AuraFlux Peaks handles the clip and publish path. Try it on {{company|your channel}} free for 7 days. No card, no charge.

Reply yes if you want in. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY2 = `Hi {{first_name|there}},

We are opening a small set of free 7-day AuraFlux Peaks trials while we finish production testing. No card. No charge for those 7 days.

You get Peaks: turn viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}. If it clearly saves your team time that week, you keep going. If not, you walk away.

Reply yes to this email and I will send you the sign-up this week. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY_B2 = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

We are not selling hard yet. We want a few real channels on AuraFlux Peaks free for 7 days so we can finish testing with live workflows. No card, no charge.

Reply yes if you want a free 7-day trial for {{company|your channel}}. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var OP_COLD_BODY2 = `Hi {{first_name|there}},

When a PTO or PTA board turns over, files, forms, and parent pages often scatter across personal drives and last year's tools.

Pavilion gives {{company|your school community}} a white-labeled site, member portal, and Staff workspace that stay with the school brand. History and sign-ups survive the June transition.

Whether you are launching a new board year or replacing a patchwork of tools, we keep parents and officers on one surface.

${PAV_DEMO_LINE2}

Mind if I send a short PDF on how boards keep continuity without looking like an outside vendor?

Best,
{{sender_name|Rob}}`;
var BR_BACKLINK_BODY2 = `Hi {{first_name|there}},

I am with Business Rocket, helping {{client_brand|our brand}} with a small editorial exchange. {{company|Your site}} covers NoVA home services and local ops in a way that fits.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our local trade ops page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|NoVA trade ops case study}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var OP_BACKLINK_BODY2 = `Hi {{first_name|there}},

{{company|Your site}} reaches parents and school communities that care about board continuity and fundraiser ops.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Officer Continuity Playbook page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Officer Continuity Playbook}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var AF_BACKLINK_BODY2 = `Hi {{first_name|there}},

{{company|Your site}} covers clipping, streaming growth, or creator ops. That is a fit for a small editorial exchange around Peaks.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Peaks resource page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Peaks vs timeline editors}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var AF_DESIGN_PARTNER_STARTER_ID2 = "af-peaks-trial";
var OUTBOUND_COLD_STARTERS2 = {
  businessrocket: [
    {
      id: "br-ops-pdf",
      label: "Ops question (customer)",
      intent: "customer",
      variants: [
        {
          subject: "Ideas for {{company|your shop}}'s operations",
          body: BR_COLD_BODY2
        },
        {
          subject: "Quick ops question for {{first_name|you}}",
          body: BR_COLD_BODY2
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
          body: BR_BACKLINK_BODY2
        },
        {
          subject: "Link swap idea for {{company|your page}}",
          body: BR_BACKLINK_BODY2
        }
      ]
    }
  ],
  auraflux: [
    {
      id: "af-creator-trial",
      label: "Free 7-day Peaks trial (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7 days on {{company|your}} Peaks workflow",
          body: AF_COLD_BODY2
        },
        {
          subject: "Invite: free 7-day Peaks trial for {{company|your channel}}",
          body: AF_COLD_BODY_B2
        }
      ]
    },
    {
      // PLAT-714: campaign "Creators Peaks free trial Nov 2026" (cmp_j3MSKA2GKO0n). Id kept so that
      // campaign keeps working; same 7-day, free, no-card offer as af-creator-trial.
      id: AF_DESIGN_PARTNER_STARTER_ID2,
      label: "Free 7-day Peaks trial, testing pitch (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7-day Peaks trial for {{company|your}} workflow",
          body: AF_DP_COLD_BODY2
        },
        {
          subject: "Invite: free 7-day Peaks trial, no card, for {{company|your channel}}",
          body: AF_DP_COLD_BODY_B2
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
          body: AF_BACKLINK_BODY2
        },
        {
          subject: "Peaks resource cite for {{company|your page}}",
          body: AF_BACKLINK_BODY2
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
          subject: "Continuity for {{company|your school}}'s board year",
          body: OP_COLD_BODY2
        },
        {
          subject: "Keeping {{company|your school}}'s parent site with the board",
          body: OP_COLD_BODY2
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
          body: OP_BACKLINK_BODY2
        },
        {
          subject: "Continuity resource cite for {{company|your page}}",
          body: OP_BACKLINK_BODY2
        }
      ]
    }
  ]
};
var PAV_FU_DEFAULT2 = `Hi {{first_name|there}},

I know running the parent board keeps you buried, so I will keep this brief.

Did you get a chance to look over the continuity note for {{company|your school}}? It covers how files, forms, and the parent site stay with the board when officers change.

If you have 60 seconds, is that something your board would want this term? A simple yes or no is fine.

${PAV_DEMO_LINE2}

Best,
{{sender_name|Rob}}`;
var PAV_FU_ENGAGED2 = `Hi {{first_name|there}},

I will keep this even shorter.

Is board continuity still on the list for {{company|your school}} this year? I can send the short playbook if that would help the officers.

A one-word reply works.

${PAV_DEMO_LINE2}

Best,
{{sender_name|Rob}}`;
var PAV_BYE2 = `Hi {{first_name|there}},

I have not heard back, so I am assuming your calendar is packed or the timing is not right for {{company|your school}} right now.

I am closing this thread so I do not clutter your inbox.

If things open up later and you want to revisit how we help parent groups keep board continuity, you can reach me here.

Thanks for everything you do for the local school community.

Best,
{{sender_name|Rob}}`;
var BR_FU_DEFAULT2 = `Hi {{first_name|there}},

Following up on my last note. I know you're likely on a job site right now.

Business Rocket keeps dispatch, job updates and customer messages in one place, so your crew isn't chasing group texts and customers get updates without having to call.

Worth a quick look? Reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE2}

Best,
{{sender_name|Rob}}`;
var BR_FU_ENGAGED2 = `Hi {{first_name|there}},

Circling back once on dispatch at {{company|your shop}}.

When job updates and customer messages live in one place, the office stops relaying texts and customers stop calling to ask where the crew is.

If that would help, reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE2}

Best,
{{sender_name|Rob}}`;
var BR_BYE2 = `Hi {{first_name|there}},

I'll stop checking in for now. It sounds like the timing isn't right.

If dispatch and customer updates start piling up in group texts again, reply here and I'll send a quick walkthrough of Business Rocket.

Take care out there,
{{sender_name|Rob}}`;
var AF_FU_DEFAULT2 = `Hey {{first_name|there}},

Quick bump. The free 7-day Peaks trial is still open for {{company|your channel}} this week.

No card up front. You try the clip and publish path. Keep going only if it earns its keep.

Reply yes and I will send it over. No site link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_FU_ENGAGED2 = `Hey {{first_name|there}},

Saw my last note may have landed mid-edit week.

Still happy to set {{company|your channel}} up with a free 7-day AuraFlux Peaks trial. No card. Reply yes and I set you up. No checkout or pricing page in this thread.

Peace,
{{sender_name|Rob}}`;
var AF_BYE2 = `Hey {{first_name|there}},

I am closing the free 7-day Peaks invite for {{company|your channel}} so I do not jam your notifications.

If timing opens up later and you want to try AuraFlux free for 7 days with no card, reply here and I will send it over.

Keep crushing the edits.

Best,
{{sender_name|Rob}}`;
var OUTBOUND_BRAND_SEQUENCES2 = {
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
        variants: OUTBOUND_COLD_STARTERS2.pavilion[0].variants
      },
      {
        id: "pav-fu",
        delayDays: 3,
        variants: [
          { subject: "Quick question on continuity for {{company|your school}}", body: PAV_FU_DEFAULT2 },
          { subject: "One question on the continuity playbook", body: PAV_FU_ENGAGED2 }
        ]
      },
      {
        id: "pav-bye",
        delayDays: 8,
        variants: [{ subject: "Closing this loop on {{company|your school}}", body: PAV_BYE2 }]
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
        variants: OUTBOUND_COLD_STARTERS2.businessrocket[0].variants
      },
      {
        id: "br-fu",
        delayDays: 4,
        variants: [
          { subject: "Following up: dispatch at {{company|your shop}}", body: BR_FU_DEFAULT2 },
          { subject: "One place for dispatch and customer updates", body: BR_FU_ENGAGED2 }
        ]
      },
      {
        id: "br-bye",
        delayDays: 7,
        variants: [{ subject: "Closing the loop", body: BR_BYE2 }]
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
        variants: OUTBOUND_COLD_STARTERS2.auraflux[0].variants
      },
      {
        id: "af-fu",
        delayDays: 2,
        variants: [
          { subject: "Free 7-day trial still open for {{company|your channel}}", body: AF_FU_DEFAULT2 },
          { subject: "Your free Peaks trial is still open", body: AF_FU_ENGAGED2 }
        ]
      },
      {
        id: "af-bye",
        delayDays: 5,
        variants: [{ subject: "Closing the free trial invite for {{company|your channel}}", body: AF_BYE2 }]
      }
    ]
  }
};
var MARKETING_BRAND_ORG_IDS2 = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MARKETING_BRAND_LABELS2 = {
  pavilion: "Pavilion",
  businessrocket: "Business Rocket",
  auraflux: "AuraFlux",
  rcg: "RCG"
};
function scorecardClients2(clients) {
  return resolveClientOrgs2(clients).filter((p) => p.scorecard !== false);
}
function marketingOrgIds2(clients) {
  const ids = [...MARKETING_BRAND_ORG_IDS2];
  for (const p of scorecardClients2(clients)) if (!ids.includes(p.id)) ids.push(p.id);
  return ids;
}
function marketingOrgLabel2(orgId, clients) {
  var _a;
  const brand = MARKETING_BRAND_LABELS2[orgId];
  if (brand) return brand;
  return ((_a = resolveClientOrgs2(clients).find((p) => p.id === orgId)) == null ? void 0 : _a.label) || orgId;
}
var MARKETING_ORG_IDS2 = marketingOrgIds2();
var MARKETING_ORG_LABELS2 = __spreadValues3({}, MARKETING_BRAND_LABELS2);
function syncMarketingOrgs2() {
  const ids = MARKETING_ORG_IDS2;
  ids.splice(0, ids.length, ...marketingOrgIds2());
  for (const key of Object.keys(MARKETING_ORG_LABELS2)) delete MARKETING_ORG_LABELS2[key];
  for (const id of ids) MARKETING_ORG_LABELS2[id] = marketingOrgLabel2(id);
}
syncMarketingOrgs2();
onClientOrgsChange2(syncMarketingOrgs2);
var ORDER_PRODUCTS2 = ["pavilion", "businessrocket"];
var labelPattern2 = new RegExp("^(?!-)[a-z0-9-]{1,63}(?<!-)$");
var ORDER_BILLING_EVENTS2 = [
  "payment_failed",
  "payment_recovered",
  "cancelled",
  "reactivated"
];
var productSet22 = new Set(ORDER_PRODUCTS2);
var eventSet2 = new Set(ORDER_BILLING_EVENTS2);
var AF_LONG_FORM_MIN_SECONDS2 = 20 * 60;
var AF_TWITCH_AVG_STREAM_MIN_SECONDS2 = 60 * 60;
var NOVA_PROSPECT_COUNTIES2 = ["Loudoun", "Fairfax", "Prince William"];
var MIDATLANTIC_PROSPECT_COUNTIES2 = [
  ...NOVA_PROSPECT_COUNTIES2,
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
var SITE_BUILDER_LABEL2 = String.fromCharCode(119, 105, 120);
var PAVILION_JUNK_EMAIL2 = new RegExp(
  `@(mystore\\.com|example\\.(com|org)|email\\.com|sentry\\.io|${SITE_BUILDER_LABEL2}press\\.com|godaddysites\\.com|squareup\\.com|parentsquare\\.com|google\\.com|googlemail\\.com|gstatic\\.com|${SITE_BUILDER_LABEL2}\\.com|squarespace\\.com|canonical\\.com|wordpress\\.com)$`,
  "i"
);
var NOISE_DOMAINS2 = [
  "example.com",
  "example.org",
  "domain.com",
  "email.com",
  "yourdomain.com",
  "sentry.io",
  `sentry-next.${SITE_BUILDER_LABEL2}press.com`,
  `${SITE_BUILDER_LABEL2}press.com`,
  `${SITE_BUILDER_LABEL2}.com`,
  "squarespace.com",
  "godaddy.com",
  "schoolmessenger.com",
  "finalsite.com",
  "edlio.com",
  "blackboard.com"
];
var SEO_FIX_CODE_CHANGE_ISSUE_IDS2 = [
  "css_broken",
  "js_broken",
  "page_has_broken_resource",
  "image_broken",
  "slow_page",
  "page_5xx",
  "crawl_blocked"
];
var CODE_CHANGE_SET2 = new Set(SEO_FIX_CODE_CHANGE_ISSUE_IDS2);
var ENTERPRISE_ROLES2 = Object.freeze({
  CUSTOMER: "customer",
  STAFF: "staff",
  SUPERADMIN: "superadmin"
});
var ENTERPRISE_ROLE_LEVEL2 = Object.freeze({
  customer: 1,
  staff: 2,
  superadmin: 3
});
var BRAND_STAFF_ALLOWLIST_SOURCE2 = Object.freeze({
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

// ../outbound/dist/chunk-YOSZBSB5.js
function directivesKey(directives) {
  const one = (d2) => `${d2.kind}{${Object.keys(d2.set).sort().map((k) => `${k}=${JSON.stringify(d2.set[k])}`).join(",")}}`;
  return [...new Set(directives.map(one))].sort().join(";");
}
function assertPreflightCheck(check) {
  var _a, _b, _c, _d, _e;
  const where = `Preflight check ${(check == null ? void 0 : check.id) || "(no id)"}`;
  if (!check || typeof check.id !== "string" || !/^[a-z0-9][a-z0-9.-]*$/.test(check.id)) throw new Error(`${where}: id must be lowercase dotted words.`);
  if (!Number.isInteger(check.version) || check.version < 1) throw new Error(`${where}: version must be a positive integer.`);
  if (!((_a = check.title) == null ? void 0 : _a.trim())) throw new Error(`${where}: needs a title.`);
  if (!((_b = check.howToPass) == null ? void 0 : _b.trim())) throw new Error(`${where}: needs a plain-language howToPass.`);
  if (!((_c = check.manualFix) == null ? void 0 : _c.trim())) throw new Error(`${where}: needs a suggested manualFix.`);
  if (!((_e = (_d = check.appliesTo) == null ? void 0 : _d.kinds) == null ? void 0 : _e.length)) throw new Error(`${where}: appliesTo.kinds is empty.`);
  if (typeof check.run !== "function") throw new Error(`${where}: run is not a function.`);
  if (!Array.isArray(check.ladder) || check.ladder.length !== 3) throw new Error(`${where}: the ladder needs exactly 3 steps.`);
  const keys = check.ladder.map((s, i) => {
    var _a2, _b2;
    if (!((_a2 = s.label) == null ? void 0 : _a2.trim())) throw new Error(`${where}: ladder step ${i + 1} needs a label.`);
    if (!((_b2 = s.directives) == null ? void 0 : _b2.length)) throw new Error(`${where}: ladder step ${i + 1} has no directives.`);
    return directivesKey(s.directives);
  });
  if (new Set(keys).size !== 3) throw new Error(`${where}: the 3 ladder steps must be different.`);
}
function preflightSourceApplies(check, source) {
  const list = check.appliesTo.sources;
  if (!(list == null ? void 0 : list.length)) return true;
  return Boolean(source) && list.includes(String(source));
}
function preflightSourceNotApplicableReason(source, label) {
  const words = label ? label(source) : String(source || "unknown source").replace(/-/g, " ");
  return `Not applicable: ${words}.`;
}
function createPreflightRegistry(checks = [], opts = {}) {
  const byId = /* @__PURE__ */ new Map();
  const scope = (check) => {
    var _a;
    if (!((_a = check.appliesTo.sources) == null ? void 0 : _a.length)) return check;
    if (!opts.sourceOf) throw new Error(`Preflight check ${check.id}: appliesTo.sources needs a registry with sourceOf.`);
    const sourceOf = opts.sourceOf;
    const run = check.run.bind(check);
    return __spreadProps(__spreadValues({}, check), {
      run: (input2) => {
        const source = sourceOf(input2);
        if (preflightSourceApplies(check, source)) return run(input2);
        return { pass: true, notApplicable: true, reason: preflightSourceNotApplicableReason(source, opts.sourceLabel) };
      }
    });
  };
  const registry = {
    register(check) {
      assertPreflightCheck(check);
      if (check.appliesTo.sources && (!check.appliesTo.sources.length || check.appliesTo.sources.some((x) => !/^[a-z0-9][a-z0-9-]*$/.test(String(x))))) {
        throw new Error(`Preflight check ${check.id}: appliesTo.sources must be non-empty lowercase ids.`);
      }
      if (byId.has(check.id)) throw new Error(`Preflight check ${check.id} is already registered.`);
      byId.set(check.id, scope(check));
      return registry;
    },
    get: (id) => byId.get(id),
    all: () => [...byId.values()],
    forTarget(kind, channel) {
      const ch = String(channel || "").toLowerCase();
      return [...byId.values()].filter(
        (c) => {
          var _a;
          return c.appliesTo.kinds.includes(kind) && (!((_a = c.appliesTo.channels) == null ? void 0 : _a.length) || ch && c.appliesTo.channels.includes(ch));
        }
      );
    }
  };
  for (const c of checks) registry.register(c);
  return registry;
}
var K = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var IMAGE_PICKER_HOSTS = ["images.unsplash.com", "plus.unsplash.com", "*.canva.com", "*.r2.dev", "*.public.blob.vercel-storage.com"];
function hostOf(url) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch (e) {
    return "";
  }
}
function hostMatches(host, pattern) {
  const p = pattern.toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  if (!p) return false;
  if (p.startsWith("*.")) return host === p.slice(2) || host.endsWith(p.slice(1));
  return host === p || host === `www.${p}` || `www.${host}` === p;
}
function imageSourceProblem(url, hosts) {
  const u = String(url || "").trim();
  if (!u) return "no image URL";
  if (u.startsWith("/") && !u.startsWith("//")) return "";
  const host = hostOf(u);
  if (!host) return `"${u.slice(0, 80)}" is not a URL`;
  if (!/^https:/i.test(u)) return `${host} is not https`;
  if ([...hosts, ...IMAGE_PICKER_HOSTS].some((h) => hostMatches(host, h))) return "";
  return `${host} is not the brand gallery, the brand's own storage or site, or a picture library`;
}
function markdownPictures(markdown) {
  const out = [];
  const re = /!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
  let m;
  while (m = re.exec(String(markdown || ""))) out.push({ url: m[2], alt: m[1].trim() });
  return out;
}
function htmlPictures(html) {
  var _a, _b, _c;
  const out = [];
  const re = /<img\b[^>]*>/gi;
  let m;
  while (m = re.exec(String(html || ""))) {
    const tag = m[0];
    const src = ((_a = /\ssrc\s*=\s*["']([^"']+)["']/i.exec(tag)) == null ? void 0 : _a[1]) || "";
    const alt = ((_b = /\salt\s*=\s*["']([^"']*)["']/i.exec(tag)) == null ? void 0 : _b[1]) || "";
    const w = (_c = /\swidth\s*=\s*["']?(\d+)/i.exec(tag)) == null ? void 0 : _c[1];
    if (!src || w === "1") continue;
    out.push({ url: src, alt: alt.trim() });
  }
  return out;
}
var escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function setMarkdownPictureAlt(markdown, url, alt) {
  const clean = alt.replace(/[[\]\n]/g, " ").replace(/\s+/g, " ").trim();
  return String(markdown || "").replace(new RegExp(`!\\[[^\\]]*\\]\\((\\s*<?${escapeRe(url)}>?(?:\\s+"[^"]*")?\\s*)\\)`, "g"), (_m, rest) => `![${clean}](${rest})`);
}
function dropMarkdownPicture(markdown, url) {
  return String(markdown || "").replace(new RegExp(`[ \\t]*!\\[[^\\]]*\\]\\(\\s*<?${escapeRe(url)}>?(?:\\s+"[^"]*")?\\s*\\)[ \\t]*\\n?`, "g"), "").replace(/\n{3,}/g, "\n\n");
}
function setHtmlPictureAlt(html, url, alt) {
  const clean = alt.replace(/["<>]/g, "").replace(/\s+/g, " ").trim();
  return String(html || "").replace(/<img\b[^>]*>/gi, (tag) => {
    if (!new RegExp(`\\ssrc\\s*=\\s*["']${escapeRe(url)}["']`, "i").test(tag)) return tag;
    return /\salt\s*=/i.test(tag) ? tag.replace(/\salt\s*=\s*["'][^"']*["']/i, ` alt="${clean}"`) : tag.replace(/<img\b/i, `<img alt="${clean}"`);
  });
}
function dropHtmlPicture(html, url) {
  return String(html || "").replace(/<img\b[^>]*>/gi, (tag) => new RegExp(`\\ssrc\\s*=\\s*["']${escapeRe(url)}["']`, "i").test(tag) ? "" : tag);
}
function altTextFrom(...candidates) {
  for (const c of candidates) {
    const t2 = String(c || "").replace(/[#*_`>[\]()!]/g, " ").replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
    if (t2.length >= 3) return t2.length > 120 ? `${t2.slice(0, 117).replace(/\s+\S*$/, "")}...` : t2;
  }
  return "";
}
var imageDirective = (set) => ({ kind: "image", set });
var IMAGE_DIRECTIVE = {
  addCaption: imageDirective({ addCaption: true }),
  refitAddCaption: imageDirective({ refit: "canvas", addCaption: true }),
  generateAddCaption: imageDirective({ source: "generate", addCaption: true }),
  refitFramed: imageDirective({ refit: "framed" }),
  gallery: imageDirective({ source: "gallery" }),
  generateExact: imageDirective({ source: "generate", exactSize: true }),
  refitCanvas: imageDirective({ refit: "canvas" }),
  galleryExact: imageDirective({ source: "gallery", exactSize: true }),
  galleryReplace: imageDirective({ source: "gallery", replace: "unconfirmed" }),
  generateReplace: imageDirective({ source: "generate", exactSize: true, replace: "unconfirmed" }),
  dropUnconfirmed: imageDirective({ drop: "unconfirmed" })
};
var step = (label, directives, blocker) => ({ label, directives, blocker });
var IMAGE_CAPTION_LADDER = [
  step("Add the caption band to the image (alt text from the nearest heading on a blog or newsletter picture)", [IMAGE_DIRECTIVE.addCaption], "missing-generator-option"),
  step("Refit the image to the canvas, then add the caption", [IMAGE_DIRECTIVE.refitAddCaption], "missing-generator-option"),
  step("Make a new image with the caption", [IMAGE_DIRECTIVE.generateAddCaption], "missing-generator-option")
];
var IMAGE_FRAMED_LADDER = [
  step("Refit to the platform canvas, framed", [IMAGE_DIRECTIVE.refitFramed], "source-material"),
  step("Pick another gallery image", [IMAGE_DIRECTIVE.gallery], "missing-asset"),
  step("Make a new image at the exact channel size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
];
var IMAGE_SIZE_LADDER = [
  step("Refit the media to the channel canvas", [IMAGE_DIRECTIVE.refitCanvas], "source-material"),
  step("Pick another gallery image at the channel size", [IMAGE_DIRECTIVE.galleryExact], "missing-asset"),
  step("Make a new image at the exact size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
];
var IMAGE_GALLERY_LADDER = [
  step("Swap the image for a confirmed pick from the brand gallery", [IMAGE_DIRECTIVE.galleryReplace], "missing-asset"),
  step("Make a new image at the exact size (Staff-made images are confirmed)", [IMAGE_DIRECTIVE.generateReplace], "missing-generator-option"),
  step("Drop the unconfirmed image so a person picks one", [IMAGE_DIRECTIVE.dropUnconfirmed], "missing-asset")
];
var TAG = /\{\{\s*([a-zA-Z0-9_.]+)\s*(?:\|\s*([^{}]*?))?\s*\}\}/g;
function excerpt(text, index, len) {
  return text.slice(Math.max(0, index - 30), index + len + 30).replace(/\s+/g, " ").trim();
}
function renderOutreachFallbacks(text) {
  return String(text || "").replace(TAG, (_m, _k, fallback) => (fallback != null ? fallback : "").trim()).replace(/[ \t]{2,}/g, " ");
}
function splitOutreachFooter(body) {
  const src = String(body || "").replace(/\r/g, "");
  const lines = src.split("\n");
  for (let i = lines.length - 1; i >= 0; i--) {
    if (/^--\s*$/.test(lines[i])) return { core: lines.slice(0, i).join("\n").trimEnd(), footer: lines.slice(i).join("\n") };
  }
  return { core: src.trimEnd(), footer: "" };
}
var CLOSING = /^(best|best regards|best wishes|all the best|regards|kind regards|warm regards|warmly|thanks|thanks again|thank you|many thanks|cheers|peace|sincerely|yours|yours truly|talk soon|take care|take care out there|respectfully|with thanks|gratefully|onward)[,!.]?$/i;
function nameLike(line) {
  const l = line.trim();
  if (!l || l.length > 40 || /[.?!:;,@\d]$/.test(l) || /https?:|@|\d{3}/.test(l)) return false;
  const words = l.replace(/^[-–—]\s*/, "").split(/\s+/);
  return words.length >= 1 && words.length <= 4 && words.every((w) => new RegExp("^\\p{Lu}[\\p{L}'\u2019.-]*$", "u").test(w));
}
function sameName(line, sender) {
  const l = line.trim().replace(/^[-–—]\s*/, "").replace(/[,.]$/, "").toLowerCase();
  const s = sender.trim().toLowerCase();
  if (!l || !s || !/^[\p{L}'’. -]+$/u.test(l)) return false;
  const first = s.split(/\s+/)[0];
  return l === s || l === first || l.length >= 3 && first.startsWith(l) || l.startsWith(`${s} `);
}
function outreachSignerName(fromName, senderCompany) {
  const n = String(fromName || "").trim();
  if (!n || n.includes("@") || /^sender$/i.test(n)) return "";
  if (senderCompany && n.toLowerCase() === String(senderCompany).trim().toLowerCase()) return "";
  return n;
}
function hasOutreachSignOff(body, opts = {}) {
  const lines = splitOutreachFooter(body).core.split("\n").map((l) => l.trim()).filter(Boolean);
  const from = Math.max(0, lines.length - 6);
  for (let i = Math.max(from, 1); i < lines.length; i++) {
    const l = lines[i];
    if (/\{\{\s*sender_name\b/i.test(l) && l.replace(TAG, "").trim().length <= 3) return true;
    if (opts.senderName && l.length <= 40 && !/[.?!:]$/.test(l) && sameName(l, opts.senderName)) return true;
    const prev = lines[i - 1] || "";
    if (CLOSING.test(prev) && nameLike(l)) return true;
    if (new RegExp("^[-\u2013\u2014]\\s*\\p{Lu}", "u").test(l) && nameLike(l)) return true;
  }
  const last = lines.length > 1 ? lines[lines.length - 1] : "";
  return nameLike(last) && last.split(/\s+/).length <= 3 && !CLOSING.test(last);
}
function addOutreachSignOff(body, opts = {}) {
  const name = String(opts.senderName || "").trim();
  const line = opts.template ? name ? `{{sender_name|${name}}}` : "{{sender_name}}" : name;
  if (!line) return null;
  const { core, footer } = splitOutreachFooter(body);
  const signed = `${core}

Best,
${line}`;
  return footer ? `${signed}

${footer}` : signed;
}
var GREETING = "(?:hi|hello|hey|dear|good morning|good afternoon|good evening)";
var FIRST_NAME_TAG = "\\{\\{\\s*first_?name\\s*(?:\\|[^{}]*)?\\}\\}";
function firstLine(body) {
  const lines = String(body || "").replace(/\r/g, "").split("\n");
  const index = lines.findIndex((l) => l.trim());
  return { index, line: index >= 0 ? lines[index].trim() : "", lines };
}
function findPlaceholderOpener(subject, body, opts = {}) {
  const out = [];
  const s = String(subject || "").trim();
  const { line } = firstLine(body);
  if (/^there\s*[,:!\-–—]/i.test(line)) out.push(`The body opens with a bare "${line.slice(0, 24).trim()}": the first-name fallback with no greeting.`);
  else if (new RegExp(`^${GREETING}\\s+[,:!.]`, "i").test(line) || /^dear\s*[,:]/i.test(line)) out.push(`The greeting has no name ("${line.slice(0, 24).trim()}").`);
  else if (new RegExp(`^${GREETING}\\s+(?:first[_ ]?name|fname|name|friend|sir\\/madam|sir or madam|\\[[^\\]]*\\]|<[^>]*>)\\s*[,:!.]?\\s*$`, "i").test(line)) out.push(`The greeting is a placeholder ("${line.slice(0, 30).trim()}").`);
  else if (opts.requireFirstName && new RegExp(`^${GREETING}\\s+there\\b`, "i").test(line)) out.push(`The greeting is "${line.slice(0, 20).trim()}" but this brand greets by first name or with no name at all.`);
  if (/^there\s*[,:!\-–—]/i.test(s)) out.push(`The subject starts with the first-name fallback ("${s.slice(0, 40)}").`);
  else if (/^[,:\-–—]/.test(s)) out.push(`The subject starts with punctuation where a name was expected ("${s.slice(0, 40)}").`);
  return out;
}
function repairPlaceholderOpener(subject, body, opts = {}) {
  let s = String(subject || "");
  const lead = new RegExp(`^\\s*(?:there|${FIRST_NAME_TAG})\\s*[,:!\\-\u2013\u2014]+\\s*`, "i");
  if (lead.test(s) || /^\s*[,:\-–—]+\s*/.test(s)) {
    s = s.replace(lead, "").replace(/^\s*[,:\-–—]+\s*/, "");
    s = s.charAt(0).toUpperCase() + s.slice(1);
  }
  const { index, line, lines } = firstLine(body);
  if (index < 0) return { subject: s, body };
  let next = line;
  const plain = opts.requireFirstName ? "Hello," : "Hi there,";
  if (new RegExp(`^${FIRST_NAME_TAG}\\s*[,:!\\-\u2013\u2014]`, "i").test(line)) next = `Hi ${line}`;
  else if (/^there\s*[,:!\-–—]/i.test(line)) next = line.replace(/^there\s*[,:!\-–—]+\s*/i, `${plain} `).trim();
  else if (new RegExp(`^${GREETING}\\s+[,:!.]`, "i").test(line) || /^dear\s*[,:]/i.test(line)) next = line.replace(new RegExp(`^(?:${GREETING})\\s*[,:!.]+\\s*`, "i"), `${plain} `).trim();
  else if (new RegExp(`^${GREETING}\\s+(?:first[_ ]?name|fname|name|friend|sir\\/madam|sir or madam|\\[[^\\]]*\\]|<[^>]*>)\\s*[,:!.]?\\s*$`, "i").test(line)) next = plain;
  else if (opts.requireFirstName && new RegExp(`^${GREETING}\\s+there\\b`, "i").test(line)) next = line.replace(new RegExp(`^${GREETING}\\s+there\\b\\s*[,:!.]?\\s*`, "i"), "Hello, ").trim();
  if (next === line) return { subject: s, body };
  const copy = [...lines];
  const m = /^((?:Hi there|Hello),)\s+(\S.*)$/.exec(next);
  copy.splice(index, 1, ...m ? [m[1], "", m[2].charAt(0).toUpperCase() + m[2].slice(1)] : [next]);
  return { subject: s, body: copy.join("\n") };
}
var OUTREACH_PLACEHOLDER_PHRASES = ["our shop line", "your company name", "company name here", "your name here", "lorem ipsum"];
var PHONE_KEY = /phone|mobile|cell|sms|tel$|_tel|number/i;
function findPlaceholderValues(text) {
  var _a;
  const src = String(text || "");
  const hits = [];
  const add = (term, from, index, len) => {
    if (!hits.some((h) => h.term === term)) hits.push({ term, excerpt: excerpt(from, index, len) });
  };
  for (const m of src.matchAll(TAG)) {
    const digits = (m[2] || "").replace(/\D/g, "").length;
    if (PHONE_KEY.test(m[1]) && digits < 7) add(m[0], src, (_a = m.index) != null ? _a : 0, m[0].length);
  }
  const shown = src.replace(TAG, (_m, _k, fallback) => (fallback != null ? fallback : "").trim());
  for (const p of OUTREACH_PLACEHOLDER_PHRASES) {
    const at = shown.toLowerCase().indexOf(p);
    if (at >= 0) add(p, shown, at, p.length);
  }
  const patterns = [
    ["your's", /\byour['’]s\b/i],
    ["empty brackets", /\[\s*\](?!\()|\(\s*\)|\{\s*\}/],
    ["bracket placeholder", /\[[^\]\n]{1,40}\](?!\()|<\s*(?:first|last|full|company|your|name|insert)[^>\n]{0,30}>/i],
    ["undefined", new RegExp("\\bundefined\\b|\\bNaN\\b|(?<![\\w-])null(?![\\w-])")],
    ["dangling 's", /(?:^|\s)['’]s\b/]
  ];
  for (const [term, re] of patterns) {
    const m = re.exec(shown);
    if (m) add(term, shown, m.index, m[0].length);
  }
  return hits;
}
function repairPlaceholderValues(text) {
  return String(text || "").replace(/(\{\{\s*[a-zA-Z0-9_.]+\s*\|\s*)(your)(\s*\}\}['’]s)/gi, (_m, a, y, b) => `${a}${y} team${b}`).replace(/\b([Yy])our['’]s\b/g, "$1our").replace(/^(\s*(?:hi|hello|hey|dear)\s+)(?:\[\s*(?:first[ _]?name|name|fname)\s*\]|<\s*(?:first[ _]?name|name|fname)\s*>)/gim, "$1{{first_name|there}}").replace(/[ \t]*(?:\[\s*\](?!\()|\(\s*\))/g, "").replace(/[ \t]{2,}/g, " ");
}
var OUTREACH_SUBJECT_MAX = 78;
function shortenOutreachSubject(subject, max = OUTREACH_SUBJECT_MAX) {
  var _a;
  let s = String(subject || "").trim();
  for (let guard = 0; guard < 6 && renderOutreachFallbacks(s).trim().length > max; guard++) {
    let cut2 = -1;
    for (const m of s.matchAll(/\s+[\/|\-–—]\s+|[:,]\s+/g)) {
      const before = s.slice(0, m.index);
      if ((before.match(/\{\{/g) || []).length === (before.match(/\}\}/g) || []).length) cut2 = (_a = m.index) != null ? _a : -1;
    }
    if (cut2 < 12) return null;
    s = s.slice(0, cut2).trim();
  }
  return renderOutreachFallbacks(s).trim().length > max ? null : s;
}
var TRACKING = /\b(?:saw|noticed|see|seen|can see|looks like|know)\s+(?:that\s+)?you(?:['’]ve|\s+have|\s+had)?\s+(?:already\s+)?(?:checked|opened|read|clicked|viewed|looked\s+(?:at|over)|went\s+through|visited|peeked)\b/i;
function findTrackingClaims(text) {
  const src = String(text || "");
  const m = TRACKING.exec(src);
  return m ? [{ term: m[0], excerpt: excerpt(src, m.index, m[0].length) }] : [];
}
var ORG_LABELS = /* @__PURE__ */ new Set(["pto", "pta", "ptsa", "ptso", "llc", "inc", "corp", "ltd"]);
var DOUBLE_OK = /* @__PURE__ */ new Set(["that", "had", "very", "so", "no", "yes", "bye", "ha", "knock", "please", "really", "now", "blah", "is"]);
var WORD = /[\p{L}\p{N}][\p{L}\p{N}'’&]*/gu;
var ORG_TAG = /(\{\{\s*(?:company|organization|organisation|org|school|group)[a-z_]*\s*(?:\|[^{}]*)?\}\}(?:['’]s)?)([ \t]+)(PTO|PTA|PTSA|PTSO|LLC|Inc\.?|Corp\.?|Ltd\.?)(?![\p{L}\p{N}])/giu;
function wordKey(w) {
  return w.toLowerCase().replace(/['’]s$/, "");
}
function doubledPairs(line) {
  var _a, _b, _c, _d;
  const out = [];
  const words = [...line.matchAll(WORD)];
  for (let i = 1; i < words.length; i++) {
    const a = words[i - 1];
    const b = words[i];
    const between = line.slice(((_a = a.index) != null ? _a : 0) + a[0].length, (_b = b.index) != null ? _b : 0);
    if (!/^[ \t]+$/.test(between)) continue;
    const ka = wordKey(a[0]);
    const kb = wordKey(b[0]);
    if (ka.length < 2 || /^\d+$/.test(ka)) continue;
    const same = ka === kb && !DOUBLE_OK.has(ka);
    const labels = ORG_LABELS.has(ka) && ORG_LABELS.has(kb);
    if (same || labels) out.push({ index: (_c = a.index) != null ? _c : 0, end: ((_d = b.index) != null ? _d : 0) + b[0].length, first: a[0], second: b[0] });
  }
  return out;
}
function findDoubledWords(text) {
  var _a;
  const src = String(text || "");
  const hits = [];
  let offset = 0;
  for (const line of src.split("\n")) {
    for (const p of doubledPairs(line.replace(TAG, (m) => " ".repeat(m.length)))) hits.push({ term: `${p.first} ${p.second}`, excerpt: excerpt(src, offset + p.index, p.end - p.index) });
    offset += line.length + 1;
  }
  for (const m of src.matchAll(ORG_TAG)) hits.push({ term: `${m[1]} ${m[3]}`, excerpt: excerpt(src, (_a = m.index) != null ? _a : 0, m[0].length) });
  return hits;
}
function repairDoubledWords(text) {
  return String(text || "").split("\n").map((line) => {
    let out = line;
    for (let guard = 0; guard < 20; guard++) {
      const masked = out.replace(TAG, (m) => " ".repeat(m.length));
      const p = doubledPairs(masked)[0];
      if (!p) break;
      const firstEnd = p.index + p.first.length;
      out = out.slice(0, firstEnd) + out.slice(p.end);
    }
    return out;
  }).join("\n").replace(ORG_TAG, "$1");
}
function readableWritingText(text) {
  return String(text || "").replace(/<[^>]*>/g, " ").replace(/\bhttps?:\/\/[^\s<>"')\]]+/gi, " ").replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, " ").replace(/\{\{[^}]*\}\}/g, " ");
}
var BAN_EDGE = "[^\\p{L}\\p{N}]";
function banRegExp(p, global) {
  const flags = `${global ? "g" : ""}${/i/.test(p.flags || "") ? "i" : ""}u`;
  return new RegExp(`(^|${BAN_EDGE})(?:${p.source})(?=$|${BAN_EDGE})`, flags);
}
function writingBanFromPatterns(patterns) {
  const list = (patterns || []).filter((p) => p && p.term && p.source);
  const marketingBan = (text) => {
    const t2 = readableWritingText(text);
    const hits = [];
    const seen = /* @__PURE__ */ new Set();
    for (const p of list) {
      if (seen.has(p.term)) continue;
      const m = banRegExp(p, false).exec(t2);
      if (!m) continue;
      seen.add(p.term);
      const at = m.index + m[1].length;
      hits.push({ term: p.term, excerpt: t2.slice(Math.max(0, at - 30), at + m[0].length - m[1].length + 30).replace(/\s+/g, " ").trim() });
    }
    return hits;
  };
  const SKIP = /(<[^>]*>|\bhttps?:\/\/[^\s<>"')\]]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\{\{[^}]*\}\})/gi;
  const marketingBanRewrite = (text) => {
    const reword = list.filter((p) => typeof p.replace === "string");
    if (!reword.length) return String(text || "");
    return String(text || "").split(SKIP).map((part, i) => {
      if (i % 2) return part;
      let out = part;
      for (const p of reword) {
        const inner = new RegExp(`^(?:${p.source})$`, /i/.test(p.flags || "") ? "iu" : "u");
        out = out.replace(banRegExp(p, true), (whole, lead) => lead + whole.slice(lead.length).replace(inner, p.replace));
      }
      return out;
    }).join("").replace(/[ \t]{2,}/g, " ");
  };
  return { marketingBan, marketingBanRewrite };
}
var ESC = /[.*+?^${}()|[\]\\]/g;
function textOf(d2) {
  return [d2.subject, d2.body].filter(Boolean).join("\n");
}
function norm(s) {
  return String(s || "").replace(/\s+/g, " ").trim().toLowerCase();
}
function excerptAround(text, index, len) {
  const start = Math.max(0, index - 30);
  return text.slice(start, index + len + 30).replace(/\s+/g, " ").trim();
}
function findWritingTermHits(text, terms) {
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of terms || []) {
    const term = String(raw || "").trim();
    if (term.length < 3 || seen.has(term.toLowerCase())) continue;
    const re = new RegExp(`(^|[^\\p{L}\\p{N}-])(${term.replace(ESC, "\\$&").replace(/\s+/g, "\\s+")})(?=$|[^\\p{L}\\p{N}-])`, "iu");
    const m = re.exec(text);
    if (m) {
      seen.add(term.toLowerCase());
      hits.push({ term, excerpt: excerptAround(text, m.index + m[1].length, m[2].length) });
    }
  }
  return hits;
}
function voiceDontTerms(donts) {
  const out = [];
  for (const d2 of donts || []) {
    for (const m of String(d2 || "").matchAll(/["“”']([^"“”']{3,40})["“”']/g)) out.push(m[1].trim());
  }
  return [...new Set(out)];
}
var PLURAL = /\b(we|we're|we've|we'll|we'd|our|ours|ourselves|us)\b/gi;
var URLISH = /\]\([^)]*\)|https?:\/\/[^\s<>"')\]]+|\b[\w.-]+@[\w.-]+\.[a-z]{2,}\b/gi;
function maskUrls(text) {
  return String(text || "").replace(URLISH, (m) => " ".repeat(m.length));
}
function findFirstPersonPlural(text) {
  var _a;
  const hits = [];
  const src = String(text || "");
  for (const m of maskUrls(src).matchAll(PLURAL)) {
    if (m[0] === "US") continue;
    hits.push({ term: m[0], excerpt: excerptAround(src, (_a = m.index) != null ? _a : 0, m[0].length) });
  }
  return hits;
}
var SINGULAR = {
  "we're": "I'm",
  "we've": "I've",
  "we'll": "I'll",
  "we'd": "I'd",
  "we are": "I am",
  "we were": "I was",
  we: "I",
  our: "my",
  ours: "mine",
  ourselves: "myself",
  us: "me"
};
function toFirstPersonSingular(text) {
  var _a;
  const src = String(text || "");
  const parts = [];
  let last = 0;
  for (const m of src.matchAll(URLISH)) {
    parts.push(singularOf(src.slice(last, m.index)), m[0]);
    last = ((_a = m.index) != null ? _a : 0) + m[0].length;
  }
  parts.push(singularOf(src.slice(last)));
  return parts.join("");
}
function singularOf(text) {
  return String(text || "").replace(/\b(we are|we were|we're|we've|we'll|we'd|we|ourselves|ours|our|us)\b/gi, (word, _g, offset, all) => {
    var _a;
    if (word === "US") return word;
    const lower = word.toLowerCase().replace(/\s+/g, " ");
    const next = (_a = SINGULAR[lower]) != null ? _a : word;
    const startOfSentence = offset === 0 || /[.!?]\s*$|\n\s*$/.test(all.slice(Math.max(0, offset - 3), offset));
    if (next.startsWith("I")) return next;
    return startOfSentence || word[0] === word[0].toUpperCase() ? next[0].toUpperCase() + next.slice(1) : next;
  });
}
var DASH = /\s*[–—]\s*/g;
function replaceWritingDashes(text) {
  return String(text || "").replace(DASH, ", ");
}
function findUnresolvedMergeTags(text) {
  return [...new Set([...String(text || "").matchAll(/\{\{\s*[^{}]{1,60}\s*\}\}|\{[a-z_]{2,40}\}/gi)].map((m) => m[0]))];
}
function fillMergeTagFallbacks(text) {
  return String(text || "").replace(/\{\{\s*[a-z_.]+\s*\|\s*([^{}]*?)\s*\}\}/gi, "$1").replace(/\{\{\s*[^{}]{1,60}\s*\}\}|\{[a-z_]{2,40}\}/gi, "").replace(/[ \t]{2,}/g, " ").replace(/ ([,.!?])/g, "$1");
}
function dropSentences(text, match) {
  return String(text || "").split("\n").map((line) => {
    if (!line.trim()) return line;
    const parts = line.split(new RegExp("(?<=[.!?])\\s+"));
    const kept = parts.filter((p) => !match(p));
    return kept.length === parts.length ? line : kept.join(" ");
  }).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
function writingLinks(draft) {
  const out = /* @__PURE__ */ new Set();
  for (const m of String(draft.body || "").matchAll(/https?:\/\/[^\s<>"')\]]+/gi)) out.add(m[0].replace(/[.,;:!?]+$/, ""));
  for (const m of String(draft.html || "").matchAll(/href\s*=\s*"(https?:\/\/[^"]+)"/gi)) out.add(m[1]);
  return [...out];
}
function isGoneLink(status) {
  return status === 404 || status === 410;
}
function writingLinkWarnings(input2) {
  var _a;
  const linked = new Set(writingLinks(input2.draft));
  return (((_a = input2.facts) == null ? void 0 : _a.brokenLinks) || []).filter((b) => linked.has(b.url) && !isGoneLink(b.status));
}
var d = (kind, set) => ({ kind, set });
var step2 = (label, directives, blocker) => ({ label, directives, blocker });
var WRITING_DIRECTIVE = {
  footer: d("email", { repair: "footer" }),
  headers: d("email", { repair: "unsubscribe-headers" }),
  rebuild: d("email", { repair: "rebuild-footer" }),
  refreshSettings: d("email", { refresh: "settings" }),
  refreshSender: d("email", { refresh: "sender" }),
  senderCompany: d("email", { senderFallback: "company" }),
  refreshSuppression: d("publish", { refresh: "suppression" }),
  skipRecipient: d("publish", { skipRecipient: true }),
  stopRecipient: d("publish", { stopRecipient: true }),
  holdSettings: d("publish", { hold: "settings" }),
  unlink: d("link", { repair: "unlink-gone" }),
  rewrite: (target) => d("text", { repair: "rewrite", target }),
  regenerate: d("text", { repair: "regenerate", strict: true }),
  drop: (target) => d("text", { repair: "drop-sentences", target }),
  dashes: d("text", { repair: "dashes" }),
  firstPerson: d("text", { repair: "first-person-singular" }),
  mergeFallbacks: d("text", { repair: "merge-fallbacks" }),
  opener: d("text", { repair: "opener" }),
  placeholderValues: d("text", { repair: "placeholder-values" }),
  doubledWords: d("text", { repair: "doubled-words" }),
  signOff: d("text", { repair: "sign-off" }),
  subjectLength: d("text", { repair: "subject-length" })
};
var pass2 = (reason = "Passed.") => ({ pass: true, reason });
function writingPreflightChecks(scope) {
  const appliesTo2 = __spreadValues({ kinds: scope.kinds }, scope.channels ? { channels: scope.channels } : {});
  return [
    {
      id: "writing.suppression",
      version: 1,
      title: "Recipient not suppressed",
      appliesTo: appliesTo2,
      run(i) {
        const r = i.recipient;
        if (!r) return { pass: true, skipped: true, reason: "No recipient at this stage." };
        if (r.suppressed) {
          const why = typeof r.suppressed === "string" ? r.suppressed : "suppressed";
          return { pass: false, measured: why, limit: "not suppressed", reason: `${r.email} is on the suppression list (${why}).`, blocker: "channel-or-brand-rule" };
        }
        if (r.consentRefusal) return { pass: false, measured: "no consent", limit: "consent on file", reason: `${r.email}: ${r.consentRefusal}`, blocker: "channel-or-brand-rule" };
        return pass2();
      },
      howToPass: "The recipient is not unsubscribed, bounced, complained or CRM-blocked, and has the consent basis this list needs.",
      manualFix: "Do not mail this address. If the suppression is wrong, the person has to opt in again.",
      ladder: [
        step2("Re-read the suppression list and CRM before deciding", [WRITING_DIRECTIVE.refreshSuppression], "channel-or-brand-rule"),
        step2("Skip this recipient and move on", [WRITING_DIRECTIVE.skipRecipient], "channel-or-brand-rule"),
        step2("Stop this recipient's sequence", [WRITING_DIRECTIVE.stopRecipient], "channel-or-brand-rule")
      ]
    },
    {
      id: "writing.unsubscribe",
      version: 1,
      title: "Unsubscribe link and header",
      appliesTo: appliesTo2,
      run(i) {
        var _a, _b;
        if (!((_a = i.compliance) == null ? void 0 : _a.requireFooter)) return pass2("Added at send.");
        const url = String(i.compliance.unsubscribeUrl || "").trim();
        if (!url) return { pass: false, measured: "none", limit: "a signed unsubscribe link", reason: "There is no unsubscribe link for this message (the unsubscribe secret is missing).", blocker: "missing-asset" };
        const inBody = i.draft.body.includes(url) || (i.draft.html || "").includes(url);
        const header = ((_b = Object.entries(i.draft.headers || {}).find(([k]) => k.toLowerCase() === "list-unsubscribe")) == null ? void 0 : _b[1]) || "";
        const missing = [!inBody && "the link in the body", !header.includes(url) && "the List-Unsubscribe header"].filter(Boolean);
        if (!missing.length) return pass2();
        return { pass: false, measured: `missing ${missing.join(" and ")}`, limit: "link in body and List-Unsubscribe header", reason: `The message is missing ${missing.join(" and ")}.`, blocker: "unknown" };
      },
      howToPass: "The body (or html) shows the signed unsubscribe link and the message carries List-Unsubscribe and List-Unsubscribe-Post (one-click).",
      manualFix: "Set the unsubscribe secret on the deploy, then send again; the desk adds the link and headers.",
      ladder: [
        step2("Append the compliance footer and the List-Unsubscribe headers in code", [WRITING_DIRECTIVE.footer, WRITING_DIRECTIVE.headers], "missing-asset"),
        step2("Rebuild the footer and headers (replace any old footer)", [WRITING_DIRECTIVE.rebuild], "missing-asset"),
        step2("Reload the unsubscribe link and settings, then rebuild", [WRITING_DIRECTIVE.refreshSettings, WRITING_DIRECTIVE.rebuild], "missing-asset")
      ]
    },
    {
      id: "writing.postal-address",
      version: 1,
      title: "Postal address in the footer",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        if (!((_a = i.compliance) == null ? void 0 : _a.requireFooter)) return pass2("Added at send.");
        const address = String(i.compliance.postalAddress || "").trim();
        if (!address) return { pass: false, measured: "none", limit: "a postal address", reason: "The workspace has no postal address, so the footer cannot carry one.", blocker: "missing-asset" };
        if (norm(i.draft.body).includes(norm(address)) || norm(i.draft.html || "").includes(norm(address))) return pass2();
        return { pass: false, measured: "not in the message", limit: address, reason: "The postal address is not in the message footer.", blocker: "unknown" };
      },
      howToPass: "The footer shows the sender's physical postal address (CAN-SPAM and CASL).",
      manualFix: "Enter the postal address in the desk settings, then send again.",
      ladder: [
        step2("Append the compliance footer in code", [WRITING_DIRECTIVE.footer], "missing-asset"),
        step2("Reload the postal address from the workspace settings", [WRITING_DIRECTIVE.refreshSettings], "missing-asset"),
        step2("Hold the send until the settings have a postal address", [WRITING_DIRECTIVE.holdSettings], "missing-asset")
      ]
    },
    {
      id: "writing.sender-name",
      version: 1,
      title: "Sender name",
      appliesTo: appliesTo2,
      run(i) {
        var _a, _b;
        const from = String(i.draft.fromName || ((_a = i.compliance) == null ? void 0 : _a.senderName) || "").trim();
        if (!from) return { pass: false, measured: "none", limit: "a person or brand name", reason: "The message has no sender name.", blocker: "missing-asset" };
        if (from.includes("@")) return { pass: false, measured: "an email address", limit: "a name, not an address", reason: "The sender name is an email address.", blocker: "missing-asset" };
        if (((_b = i.compliance) == null ? void 0 : _b.requireFooter) && !String(i.compliance.senderCompany || "").trim()) {
          return { pass: false, measured: "no company", limit: "sender company", reason: "The footer has no sender company name.", blocker: "missing-asset" };
        }
        return pass2();
      },
      howToPass: "The From name is a real person or brand name (not an email address), and the footer names the sending company.",
      manualFix: "Set the mailbox From name and the sender company in the desk settings.",
      ladder: [
        step2("Use the mailbox's From name", [WRITING_DIRECTIVE.refreshSender], "missing-asset"),
        step2("Use the brand's sender company as the From name", [WRITING_DIRECTIVE.senderCompany], "missing-asset"),
        step2("Hold the send until the settings have a sender", [WRITING_DIRECTIVE.holdSettings, WRITING_DIRECTIVE.refreshSender], "missing-asset")
      ]
    },
    {
      id: "writing.links",
      version: 1,
      title: "No gone links",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        const broken = (_a = i.facts) == null ? void 0 : _a.brokenLinks;
        if (!broken) return { pass: true, skipped: true, reason: "Links were not probed at this stage." };
        const linked = new Set(writingLinks(i.draft));
        const gone = broken.filter((b) => linked.has(b.url) && isGoneLink(b.status));
        if (!gone.length) {
          const warn = writingLinkWarnings(i);
          return { pass: true, measured: 0, limit: 0, reason: warn.length ? `No link is gone. ${warn.length} did not answer this time (warning only).` : "Every link answered." };
        }
        return {
          pass: false,
          measured: gone.length,
          limit: 0,
          reason: `${gone.length} link${gone.length === 1 ? " is" : "s are"} gone (404 or 410): ${gone.slice(0, 4).map((b) => `${b.url} (${b.status})`).join(", ")}.`,
          blocker: "source-material"
        };
      },
      howToPass: "No link answers 404 or 410 (the page is gone). A 5xx, a timeout or an unreachable host does not fail the check; it is a warning.",
      manualFix: "Replace each gone link with a live page, or remove it and keep the words.",
      ladder: [
        step2("Unlink the gone (404 or 410) links in code (keep the words)", [WRITING_DIRECTIVE.unlink], "source-material"),
        step2("Targeted rewrite of the sentences with gone links", [WRITING_DIRECTIVE.rewrite("links")], "source-material"),
        step2("Drop the sentences that carry a gone link", [WRITING_DIRECTIVE.drop("links")], "source-material")
      ]
    },
    {
      id: "writing.banned-terms",
      version: 1,
      title: "Brand kit banned terms and voice",
      appliesTo: appliesTo2,
      run(i) {
        var _a, _b, _c;
        const hits = findWritingTermHits(textOf(i.draft), (_a = i.brand) == null ? void 0 : _a.bannedTerms);
        if (!hits.length) return pass2(((_c = (_b = i.brand) == null ? void 0 : _b.bannedTerms) == null ? void 0 : _c.length) ? "No banned term." : "No banned terms for this brand.");
        return {
          pass: false,
          measured: hits.map((h) => h.term).join(", "),
          limit: "none",
          reason: `Banned term${hits.length > 1 ? "s" : ""} from the brand kit: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "No word or phrase on the brand kit's banned list, its quoted voice don'ts, or the house banned phrases appears in the subject or body.",
      manualFix: "Rewrite the sentence without the term.",
      ladder: [
        step2("Drop the sentences that use a banned term (code)", [WRITING_DIRECTIVE.drop("banned-terms")], "source-material"),
        step2("Targeted rewrite of those sentences without the terms", [WRITING_DIRECTIVE.rewrite("banned-terms")], "source-material"),
        step2("Regenerate the copy with the banned list as a hard rule", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    },
    {
      id: "writing.dashes",
      version: 1,
      title: "No em or en dashes",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        if (((_a = i.brand) == null ? void 0 : _a.dashes) === false) return pass2("Not a rule here.");
        const n = (textOf(i.draft).match(/[–—]/g) || []).length;
        return n ? { pass: false, measured: n, limit: 0, reason: `${n} em or en dash${n === 1 ? "" : "es"} in the copy (house voice rule).`, blocker: "source-material" } : pass2();
      },
      howToPass: "The subject and body have no em (\u2014) or en (\u2013) dashes.",
      manualFix: "Use a comma or a period instead.",
      ladder: [
        step2("Replace the dashes with commas in code", [WRITING_DIRECTIVE.dashes], "source-material"),
        step2("Targeted rewrite of the sentences with dashes", [WRITING_DIRECTIVE.rewrite("dashes")], "source-material"),
        step2("Drop the sentences that still have dashes", [WRITING_DIRECTIVE.drop("dashes")], "source-material")
      ]
    },
    {
      id: "writing.marketing-ban",
      version: 1,
      title: "Banned names (marketing ban)",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        if (!((_a = i.brand) == null ? void 0 : _a.marketingBan)) return pass2("No ban list for this brand.");
        const hits = i.brand.marketingBan([textOf(i.draft), i.draft.html || ""].join("\n"));
        if (!hits.length) return pass2();
        return {
          pass: false,
          measured: hits.map((h) => h.term).join(", "),
          limit: "none",
          reason: `Banned name${hits.length > 1 ? "s" : ""} in the copy: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "No name on the brand's banned-name list (the brand supplies it as marketingBan; the failure reason names each hit) appears anywhere in the subject, body or links.",
      manualFix: "Rewrite the sentence without the name.",
      ladder: [
        step2("Reword the banned wording in code where the brand has a rewording, else drop those sentences (code)", [WRITING_DIRECTIVE.drop("marketing-ban")], "source-material"),
        step2("Targeted rewrite avoiding the banned names", [WRITING_DIRECTIVE.rewrite("marketing-ban")], "source-material"),
        step2("Regenerate the copy with the ban list as a hard rule", [WRITING_DIRECTIVE.regenerate, WRITING_DIRECTIVE.drop("marketing-ban")], "source-material")
      ]
    },
    {
      id: "writing.merge-tags",
      version: 1,
      title: "No unfilled merge tags",
      appliesTo: appliesTo2,
      run(i) {
        if (i.stage !== "send") return pass2("Tags are filled at send.");
        const tags = findUnresolvedMergeTags(textOf(i.draft));
        return tags.length ? { pass: false, measured: tags.join(", "), limit: "none", reason: `Unfilled merge tag${tags.length > 1 ? "s" : ""}: ${tags.join(", ")}.`, blocker: "source-material" } : pass2();
      },
      howToPass: "Every {{tag}} is filled (or has a fallback) before the message is sent.",
      manualFix: "Give the tag a fallback ({{first_name|there}}) or fill the field on the contact.",
      ladder: [
        step2("Use each tag fallback, remove bare tags (code)", [WRITING_DIRECTIVE.mergeFallbacks], "source-material"),
        step2("Targeted rewrite of the sentences with tags", [WRITING_DIRECTIVE.rewrite("merge-tags")], "source-material"),
        step2("Drop the sentences that still have tags", [WRITING_DIRECTIVE.drop("merge-tags")], "source-material")
      ]
    },
    {
      id: "writing.first-person-singular",
      version: 1,
      title: "First person singular (I, never we/our/us)",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        if (((_a = i.brand) == null ? void 0 : _a.voice) !== "i") return pass2("Not a rule here.");
        const hits = findFirstPersonPlural(textOf(i.draft));
        if (!hits.length) return pass2();
        return {
          pass: false,
          measured: [...new Set(hits.map((h) => h.term.toLowerCase()))].join(", "),
          limit: "I, my, me",
          reason: `The copy says ${hits.slice(0, 3).map((h) => `"${h.excerpt}"`).join("; ")}. It must be first person singular.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "Copy is first person singular: I, my, me. Never we, our, ours, ourselves or us.",
      manualFix: "Rewrite each we/our/us as I/my/me.",
      ladder: [
        step2("Rewrite we/our/us as I/my/me in code", [WRITING_DIRECTIVE.firstPerson], "source-material"),
        step2("Targeted rewrite of those sentences in first person singular", [WRITING_DIRECTIVE.rewrite("voice")], "source-material"),
        step2("Drop the sentences that still say we, our or us", [WRITING_DIRECTIVE.drop("voice")], "source-material")
      ]
    }
  ];
}
function shownText(i, text) {
  return i.stage === "send" ? String(text || "") : renderOutreachFallbacks(text);
}
function hitList(hits) {
  return hits.slice(0, 4).map((h) => `${h.term} ("${h.excerpt}")`).join("; ");
}
function filledMessage(d2) {
  return !/\{\{[^{}]*\}\}/.test(`${d2.subject}
${d2.body}`);
}
function outreachCopyChecks(scope) {
  const appliesTo2 = __spreadValues({ kinds: scope.kinds }, scope.channels ? { channels: scope.channels } : {});
  return [
    {
      id: "writing.placeholder-opener",
      version: 1,
      title: "Opens like a person wrote it",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        const problems = findPlaceholderOpener(shownText(i, i.draft.subject), shownText(i, i.draft.body), { requireFirstName: i.stage === "send" && Boolean((_a = i.brand) == null ? void 0 : _a.requireFirstName) });
        if (!problems.length) return pass2();
        return { pass: false, measured: problems.length, limit: 0, reason: `${problems.join(" ")}${i.stage === "send" ? "" : " This is how it reads for a contact with no first name."}`, blocker: "source-material" };
      },
      howToPass: 'With no first name on the contact, the body still opens with a full greeting ("Hi there," or "Hello,"), never a bare "there,", and the subject does not start with the name tag or its fallback.',
      manualFix: 'Start the body with "Hi {{first_name|there}}," and take the name tag off the front of the subject.',
      ladder: [
        step2("Put a greeting in front of the bare fallback and take it off the front of the subject (code)", [WRITING_DIRECTIVE.opener], "source-material"),
        step2("Targeted rewrite of the greeting and the subject", [WRITING_DIRECTIVE.rewrite("opener")], "source-material"),
        step2("Regenerate the copy with an opener that needs no name", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    },
    {
      id: "writing.placeholder-values",
      version: 1,
      title: "No placeholder where a value belongs",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        const src = i.stage === "send" ? splitOutreachFooter(i.draft.body).core : i.draft.body;
        const hits = findPlaceholderValues(`${i.draft.subject}
${src}`);
        if (!hits.length) return pass2();
        return { pass: false, measured: hits.map((h) => h.term).join(", "), limit: "none", reason: `A placeholder shows where a value belongs: ${hitList(hits)}.`, blocker: "source-material" };
      },
      howToPass: `Nothing reads as a blank: no fallback phrase standing in for a value ("text me at our shop line"), no "your's", no empty or [bracketed] placeholders, no leftover code words, and a phone tag has a real number as its fallback.`,
      manualFix: "Fill the field (for example the sender phone) or rewrite the sentence so it does not need the value.",
      ladder: [
        step2(`Fix "your's", a bracketed name in the greeting and empty brackets (code)`, [WRITING_DIRECTIVE.placeholderValues], "missing-asset"),
        step2("Targeted rewrite of the sentences so they do not need the missing value", [WRITING_DIRECTIVE.rewrite("placeholder-values")], "missing-asset"),
        step2("Drop the sentences that carry a placeholder (code)", [WRITING_DIRECTIVE.drop("placeholder-values")], "missing-asset")
      ]
    },
    {
      id: "writing.tracking-claim",
      version: 1,
      title: 'No "saw you opened" claims',
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        const hits = findTrackingClaims(`${i.draft.subject}
${i.draft.body}`);
        if (!hits.length) return pass2();
        return { pass: false, measured: hits[0].term, limit: "none", reason: `The copy tells the reader we watched them: "${hits[0].excerpt}". Opens are not reliable and it reads as surveillance.`, blocker: "channel-or-brand-rule" };
      },
      howToPass: "The copy never says we saw the reader open, read, check or click a message.",
      manualFix: 'Delete the sentence, or say "Following up on my last note" instead.',
      ladder: [
        step2("Drop the sentence that claims an open or click (code)", [WRITING_DIRECTIVE.drop("tracking-claim")], "source-material"),
        step2("Targeted rewrite of that sentence as a plain follow-up", [WRITING_DIRECTIVE.rewrite("tracking-claim")], "source-material"),
        step2("Regenerate the copy with no tracking claim", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    },
    {
      id: "writing.doubled-words",
      version: 1,
      title: "No doubled words",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        const src = i.stage === "send" ? splitOutreachFooter(i.draft.body).core : i.draft.body;
        const hits = [...findDoubledWords(i.draft.subject), ...findDoubledWords(src)];
        if (!hits.length) return pass2();
        return { pass: false, measured: hits.map((h) => h.term).join(", "), limit: "none", reason: `A word or organization label is doubled: ${hitList(hits)}.`, blocker: "source-material" };
      },
      howToPass: 'No word is said twice in a row ("PTO PTO", "the the"), and no label such as PTO, PTA or LLC follows the company tag (the company name may already end in it).',
      manualFix: "Remove the repeated word, or the label after {{company}}.",
      ladder: [
        step2("Remove the repeated word or the label after the company tag (code)", [WRITING_DIRECTIVE.doubledWords], "source-material"),
        step2("Targeted rewrite of the line with the repeat", [WRITING_DIRECTIVE.rewrite("doubled-words")], "source-material"),
        step2("Regenerate the copy with the company name used exactly as given", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    },
    {
      id: "writing.sign-off",
      version: 1,
      title: "Signed by a person",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        var _a, _b;
        const signer = outreachSignerName(i.draft.fromName || ((_a = i.compliance) == null ? void 0 : _a.senderName), (_b = i.compliance) == null ? void 0 : _b.senderCompany);
        if (hasOutreachSignOff(i.draft.body, { senderName: signer })) return pass2();
        return {
          pass: false,
          measured: "no sign-off",
          limit: "the sender's name above the footer",
          reason: i.stage === "send" ? "The message ends without a name: the last thing the reader sees before the footer is the pitch." : "This step ends without a sign-off name, and the footer added at send is only the company and address.",
          blocker: signer || i.stage !== "send" ? "source-material" : "missing-asset"
        };
      },
      howToPass: `Every step ends with a closing and the sender's name on its own line ("Best," then {{sender_name}}), above the compliance footer.`,
      manualFix: "End the step with a closing line and {{sender_name|Your name}}, and set the mailbox From name.",
      ladder: [
        step2('Add "Best," and the sender name above the footer (code)', [WRITING_DIRECTIVE.signOff], "missing-asset"),
        step2("Targeted rewrite of the ending with a closing and the sender name", [WRITING_DIRECTIVE.rewrite("sign-off")], "missing-asset"),
        step2("Regenerate the copy ending with a closing and the sender name", [WRITING_DIRECTIVE.regenerate], "missing-asset")
      ]
    },
    {
      id: "writing.subject-length",
      version: 1,
      title: "Subject fits on one line",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        if (i.stage === "send") return pass2("Checked on the template; a long company name is not a fault.");
        const n = renderOutreachFallbacks(i.draft.subject).trim().length;
        if (n <= OUTREACH_SUBJECT_MAX) return pass2(n ? `${n} characters.` : "No subject: this step replies in the same thread.");
        return { pass: false, measured: n, limit: OUTREACH_SUBJECT_MAX, reason: `The subject is ${n} characters with every tag on its fallback; mail apps cut it off after about ${OUTREACH_SUBJECT_MAX}.`, blocker: "source-material" };
      },
      howToPass: `The subject is ${OUTREACH_SUBJECT_MAX} characters or fewer when every tag is on its fallback.`,
      manualFix: "Shorten the subject to one short phrase.",
      ladder: [
        step2("Cut the trailing clause of the subject (code)", [WRITING_DIRECTIVE.subjectLength], "source-material"),
        step2("Targeted rewrite of the subject as one short phrase", [WRITING_DIRECTIVE.rewrite("subject-length")], "source-material"),
        step2("Regenerate the copy with a short subject", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    }
  ];
}
function writingPictures(draft) {
  const seen = /* @__PURE__ */ new Set();
  return [...markdownPictures(draft.body), ...htmlPictures(draft.html || "")].filter((p) => seen.has(p.url) ? false : (seen.add(p.url), true));
}
function writingPreflightRegistry(scope, extra = []) {
  return createPreflightRegistry([...writingPreflightChecks(scope), ...extra]);
}
var unsupported = (directive, reason, blocker = "missing-generator-option") => ({ directive, reason, blocker });
function dropFor(target, input2) {
  var _a;
  switch (target) {
    case "links": {
      const gone = (((_a = input2.facts) == null ? void 0 : _a.brokenLinks) || []).filter((b) => isGoneLink(b.status)).map((b) => b.url);
      return (s) => gone.some((u) => s.includes(u));
    }
    case "banned-terms":
      return (s) => {
        var _a2;
        return findWritingTermHits(s, (_a2 = input2.brand) == null ? void 0 : _a2.bannedTerms).length > 0;
      };
    case "marketing-ban":
      return (s) => {
        var _a2;
        return Boolean(((_a2 = input2.brand) == null ? void 0 : _a2.marketingBan) && input2.brand.marketingBan(s).length);
      };
    case "dashes":
      return (s) => /[–—]/.test(s);
    case "merge-tags":
      return (s) => findUnresolvedMergeTags(s).length > 0;
    case "voice":
      return (s) => findFirstPersonPlural(s).length > 0;
    case "placeholder-values":
      return (s) => findPlaceholderValues(s).length > 0;
    case "tracking-claim":
      return (s) => findTrackingClaims(s).length > 0;
    default:
      return () => false;
  }
}
function withoutFooter(body, footer) {
  const f = footer.trim();
  if (!f) return body;
  const at = body.lastIndexOf(f);
  return at >= 0 ? body.slice(0, at).trimEnd() : body;
}
async function applyWritingDirectives(input2, directives, failures, hooks = {}, attempt = 1) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  let next = __spreadProps(__spreadValues({}, input2), { draft: __spreadProps(__spreadValues({}, input2.draft), { headers: __spreadValues({}, input2.draft.headers || {}) }) });
  const out = [];
  const draft = () => next.draft;
  const setBody = (body) => next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, next.draft), { body }) });
  const writer = directives.filter((x) => x.kind === "text" && (x.set.repair === "rewrite" || x.set.repair === "regenerate"));
  if (writer.length) {
    const regenerate = writer.some((x) => x.set.repair === "regenerate");
    if (!hooks.rewrite) {
      for (const x of writer) out.push(unsupported(x, "This desk has no writer hook for a rewrite, so a person has to edit the copy."));
    } else {
      const res = await hooks.rewrite({
        draft: draft(),
        mode: regenerate ? "regenerate" : "rewrite",
        targets: writer.map((x) => String(x.set.target || "copy")),
        problems: failures.map((f) => f.reason),
        attempt
      });
      if (res) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, next.draft), { subject: res.subject, body: res.body }) });
      else for (const x of writer) out.push(unsupported(x, "The writer gave nothing back.", "unknown"));
    }
  }
  for (const x of directives) {
    const set = x.set;
    if (x.kind === "text") {
      if (set.repair === "dashes") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: replaceWritingDashes(draft().subject), body: replaceWritingDashes(draft().body) }) });
      else if (set.repair === "first-person-singular") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: toFirstPersonSingular(draft().subject), body: toFirstPersonSingular(draft().body) }) });
      else if (set.repair === "merge-fallbacks") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: fillMergeTagFallbacks(draft().subject), body: fillMergeTagFallbacks(draft().body) }) });
      else if (set.repair === "opener") {
        const fixed = repairPlaceholderOpener(draft().subject, draft().body, { requireFirstName: next.stage === "send" && Boolean((_a = next.brand) == null ? void 0 : _a.requireFirstName) });
        next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: fixed.subject, body: fixed.body }) });
      } else if (set.repair === "placeholder-values") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: repairPlaceholderValues(draft().subject), body: repairPlaceholderValues(draft().body) }) });
      else if (set.repair === "doubled-words") {
        const parts = next.stage === "send" ? splitOutreachFooter(draft().body) : { core: draft().body, footer: "" };
        const core = repairDoubledWords(parts.core);
        next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: repairDoubledWords(draft().subject), body: parts.footer ? `${core}

${parts.footer}` : core }) });
      } else if (set.repair === "subject-length") {
        const short = shortenOutreachSubject(draft().subject);
        if (short === null) out.push(unsupported(x, "No clause can be cut to make the subject fit, so a person has to shorten it.", "source-material"));
        else next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: short }) });
      } else if (set.repair === "sign-off") {
        const signer = outreachSignerName(draft().fromName || ((_b = next.compliance) == null ? void 0 : _b.senderName), (_c = next.compliance) == null ? void 0 : _c.senderCompany);
        const signed = hasOutreachSignOff(draft().body, { senderName: signer }) ? draft().body : addOutreachSignOff(draft().body, { senderName: signer, template: next.stage !== "send" && !(signer && filledMessage(draft())) });
        if (signed === null) out.push(unsupported(x, "The mailbox has no From name to sign with. Set it in the desk settings.", "missing-asset"));
        else setBody(signed);
      } else if (set.repair === "drop-sentences") {
        if (set.target === "marketing-ban" && ((_d = next.brand) == null ? void 0 : _d.marketingBanRewrite)) {
          const reword = next.brand.marketingBanRewrite;
          next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: reword(draft().subject), body: reword(draft().body) }) });
        }
        const match = dropFor(String(set.target || ""), next);
        const footer = hooks.footer && ((_e = next.compliance) == null ? void 0 : _e.requireFooter) ? hooks.footer(next).trim() : "";
        const head = footer ? withoutFooter(draft().body, footer) : draft().body;
        const kept = dropSentences(head, match);
        const min = Number((_f = next.brand) == null ? void 0 : _f.minWordsAfterDrop) || 0;
        const words = (t2) => readableWritingText(t2).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
        const thin = kept !== head && min > 0 && words(kept) < min;
        if (!kept.trim() && head.trim() || thin) out.push(unsupported(x, "Dropping those sentences would leave almost nothing, so a person has to rewrite it.", "source-material"));
        else setBody(footer && head !== draft().body ? `${kept}
${footer}` : kept);
        if (match(draft().subject)) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: dropSentences(draft().subject, match) || draft().subject }) });
      }
    } else if (x.kind === "image") {
      const pics = writingPictures(draft());
      if (set.addCaption) {
        let body = draft().body;
        let html = draft().html;
        const alt = altTextFrom(draft().subject, draft().title);
        for (const p of pics.filter((q) => q.alt.length < 3)) {
          body = setMarkdownPictureAlt(body, p.url, alt);
          if (html !== void 0) html = setHtmlPictureAlt(html, p.url, alt);
        }
        if (alt) next = __spreadProps(__spreadValues({}, next), { draft: __spreadValues(__spreadProps(__spreadValues({}, draft()), { body }), html !== void 0 ? { html } : {}) });
        else out.push(unsupported(x, "There is no subject to write alt text from.", "source-material"));
      } else if (set.drop === "unconfirmed") {
        const hosts = (_g = next.brand) == null ? void 0 : _g.imageHosts;
        const bad = hosts ? pics.filter((p) => imageSourceProblem(p.url, hosts)) : [];
        let body = draft().body;
        let html = draft().html;
        for (const p of bad) {
          body = dropMarkdownPicture(body, p.url);
          if (html !== void 0) html = dropHtmlPicture(html, p.url);
        }
        next = __spreadProps(__spreadValues({}, next), { draft: __spreadValues(__spreadProps(__spreadValues({}, draft()), { body }), html !== void 0 ? { html } : {}) });
      } else {
        out.push(unsupported(x, "This desk has no image picker or image maker, so a person replaces the picture from the gallery."));
      }
    } else if (x.kind === "link" && set.repair === "unlink-gone") {
      const gone = (((_h = next.facts) == null ? void 0 : _h.brokenLinks) || []).filter((b) => isGoneLink(b.status)).map((b) => b.url);
      let body = draft().body;
      for (const u of gone) body = body.split(u).join("").replace(/\(\s*\)/g, "");
      let html = draft().html;
      if (html) for (const u of gone) html = html.replace(new RegExp(`<a[^>]*href="${u.replace(ESC, "\\$&")}"[^>]*>([\\s\\S]*?)</a>`, "gi"), "$1");
      next = __spreadProps(__spreadValues({}, next), { draft: __spreadValues(__spreadProps(__spreadValues({}, draft()), { body: body.replace(/[ \t]{2,}/g, " ") }), html !== void 0 ? { html } : {}) });
    } else if (x.kind === "email") {
      if (set.repair === "footer" || set.repair === "rebuild-footer") {
        if (!hooks.footer) out.push(unsupported(x, "This desk has no footer builder."));
        else {
          const footer = hooks.footer(next).trim();
          const base = set.repair === "rebuild-footer" ? withoutFooter(draft().body, footer) : draft().body;
          if (footer && !base.includes(footer)) setBody(`${base.trimEnd()}

${footer}`);
          if (set.repair === "rebuild-footer" && hooks.headers) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { headers: __spreadValues(__spreadValues({}, draft().headers || {}), hooks.headers(next)) }) });
        }
      } else if (set.repair === "unsubscribe-headers") {
        if (!hooks.headers) out.push(unsupported(x, "This desk has no List-Unsubscribe header builder."));
        else next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { headers: __spreadValues(__spreadValues({}, draft().headers || {}), hooks.headers(next)) }) });
      } else if (set.refresh === "settings" || set.refresh === "sender") {
        const got = hooks.refresh ? await hooks.refresh(set.refresh, next).catch(() => null) : null;
        if (got) next = __spreadProps(__spreadValues(__spreadValues({}, next), got), { draft: __spreadValues(__spreadValues({}, next.draft), got.draft || {}), compliance: __spreadValues(__spreadValues({}, next.compliance || {}), got.compliance || {}) });
        else out.push(unsupported(x, `Reloading the ${set.refresh} gave nothing new.`, "missing-asset"));
      } else if (set.senderFallback === "company") {
        const company = String(((_i = next.compliance) == null ? void 0 : _i.senderCompany) || "").trim();
        if (company) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { fromName: company }) });
        else out.push(unsupported(x, "The workspace has no sender company either.", "missing-asset"));
      }
    } else if (x.kind === "publish") {
      if (set.refresh === "suppression") {
        const got = hooks.refresh ? await hooks.refresh("suppression", next).catch(() => null) : null;
        if (got == null ? void 0 : got.recipient) next = __spreadProps(__spreadValues({}, next), { recipient: got.recipient });
        else out.push(unsupported(x, "The suppression list still has this address.", "channel-or-brand-rule"));
      } else if (set.hold) {
        out.push(unsupported(x, "Held until the desk settings are complete; nothing in the copy can fix it.", "missing-asset"));
      } else {
        out.push(unsupported(x, "The send path skips this recipient; nothing in the copy can change that.", "channel-or-brand-rule"));
      }
    }
  }
  if (hooks.facts && JSON.stringify(writingLinks(draft())) !== JSON.stringify(writingLinks(input2.draft))) {
    const facts = await hooks.facts(draft()).catch(() => null);
    if (facts) next = __spreadProps(__spreadValues({}, next), { facts });
  }
  return { input: next, unsupported: out };
}
var PREFLIGHT_GROUPS2 = ["Copy", "Media", "Channel rules", "Schedule", "Brand voice", "Compliance"];
var GROUP_BY_ID = {
  "text.banned-words": "Brand voice",
  "text.brand-fit": "Brand voice",
  "text.marketing-ban": "Brand voice",
  "text.emoji-policy": "Brand voice",
  "text.word-frequency": "Brand voice",
  "writing.banned-terms": "Brand voice",
  "writing.marketing-ban": "Brand voice",
  "writing.first-person-singular": "Brand voice",
  "writing.dashes": "Brand voice",
  "writing.suppression": "Compliance",
  "writing.unsubscribe": "Compliance",
  "writing.postal-address": "Compliance",
  "writing.sender-name": "Compliance",
  "link.valid-utm": "Channel rules",
  "post.code-fix-keeps-body": "Copy",
  "preflight.target-matches-post": "Media"
};
var GROUP_BY_PREFIX = [
  [/^(text|writing|copy|blog|email|newsletter|seo|page)\./, "Copy"],
  [/^(image|media|video|thumbnail|creative)\./, "Media"],
  [/^(channel|post|link|publish|format)\./, "Channel rules"],
  [/^(schedule|cadence|pacing|month)\./, "Schedule"],
  [/^(voice|brand|kit|tone)\./, "Brand voice"],
  [/^(claims|compliance|legal|consent|privacy)\./, "Compliance"]
];
function preflightGroupOf(check) {
  if (check.group && PREFLIGHT_GROUPS2.includes(check.group)) return check.group;
  if (GROUP_BY_ID[check.id]) return GROUP_BY_ID[check.id];
  for (const [re, g] of GROUP_BY_PREFIX) if (re.test(check.id)) return g;
  return null;
}
function preflightCatalog(registry) {
  const checks = Array.isArray(registry) ? registry : registry.all();
  return checks.map((c) => {
    var _a, _b, _c;
    return __spreadProps(__spreadValues(__spreadValues({
      id: c.id,
      version: c.version,
      title: c.title,
      group: (_a = preflightGroupOf(c)) != null ? _a : "Channel rules",
      howToPass: c.howToPass,
      manualFix: c.manualFix,
      kinds: [...c.appliesTo.kinds]
    }, ((_b = c.appliesTo.channels) == null ? void 0 : _b.length) ? { channels: [...c.appliesTo.channels] } : {}), ((_c = c.appliesTo.sources) == null ? void 0 : _c.length) ? { sources: [...c.appliesTo.sources] } : {}), {
      ladder: c.ladder.map((s) => s.label)
    });
  });
}
function catalogEntryApplies(entry, kind, channel) {
  var _a;
  const ch = String(channel || "").toLowerCase();
  return entry.kinds.includes(kind) && (!((_a = entry.channels) == null ? void 0 : _a.length) || Boolean(ch) && entry.channels.includes(ch));
}
function lastFailures(record) {
  const last = record.attempts[record.attempts.length - 1];
  return new Map(((last == null ? void 0 : last.failures) || []).map((f) => [f.checkId, f]));
}
function ranIds(record) {
  return new Set(record.checks.map((c) => c.replace(/@\d+$/, "")));
}
function preflightRetryHistory(record, checkId) {
  if (!record) return [];
  const out = [];
  for (const a of record.attempts) {
    if (a.n < 1) continue;
    for (const s of a.steps.filter((x) => x.checkId === checkId)) {
      const still = a.failures.find((f) => f.checkId === checkId);
      out.push(__spreadValues({ n: a.n, changed: s.label, outcome: still ? "failed" : "fixed" }, still ? { reason: still.reason } : {}));
    }
  }
  for (const s of record.skipped || []) {
    if (s.checkId === checkId) out.push({ n: s.step, changed: s.label, outcome: "skipped", reason: s.reason });
  }
  return out.sort((a, b) => a.n - b.n);
}
function buildPreflightChecklist(input2) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const record = input2.record || null;
  const fresh = record && !input2.recordStale ? record : null;
  const fails = record ? lastFailures(record) : /* @__PURE__ */ new Map();
  const ran = record ? ranIds(record) : /* @__PURE__ */ new Set();
  const rows = [];
  for (const e of input2.catalog) {
    const applies = catalogEntryApplies(e, input2.kind, input2.channel);
    const base = {
      id: e.id,
      version: e.version,
      title: e.title,
      group: e.group,
      howToPass: e.howToPass,
      manualFix: e.manualFix,
      retries: preflightRetryHistory(record, e.id)
    };
    if (!applies) {
      if (input2.includeNotApplicable) {
        rows.push(__spreadProps(__spreadValues({}, base), { state: "not_applicable", source: "none", measured: null, limit: null, reason: `Does not apply to this ${kindWords(input2.kind)}${input2.channel ? ` on ${input2.channel}` : ""}.` }));
      }
      continue;
    }
    const f = fails.get(e.id);
    if (fresh && ran.has(e.id)) {
      rows.push(
        f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." })
      );
      continue;
    }
    const l = (_a = input2.live) == null ? void 0 : _a[e.id];
    if (l && !l.skipped) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: l.pass ? "pass" : "fail", source: "live", measured: (_b = l.measured) != null ? _b : null, limit: (_c = l.limit) != null ? _c : null, reason: l.reason || (l.pass ? "OK" : `${e.title} failed.`) }));
      continue;
    }
    if (record && !fresh && f) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: "fail", source: "stale-record", measured: f.measured, limit: f.limit, reason: `Last preflight: ${f.reason} Run preflight again after your change.` }));
      continue;
    }
    rows.push(__spreadProps(__spreadValues({}, base), {
      state: "pending",
      source: "none",
      measured: (_d = l == null ? void 0 : l.measured) != null ? _d : null,
      limit: (_e = l == null ? void 0 : l.limit) != null ? _e : null,
      reason: (l == null ? void 0 : l.skipped) ? `Not measured yet: ${l.reason}` : "Not checked yet. Preflight runs it on save, Approve and Publish."
    }));
  }
  if (record && input2.includeRecordOnly !== false) {
    const known = new Set(input2.catalog.map((e) => e.id));
    for (const id of ran) {
      if (known.has(id)) continue;
      const f = fails.get(id);
      const review = record.review.find((r) => r.checkId === id);
      const version = Number((_f = record.checks.find((c) => c.replace(/@\d+$/, "") === id)) == null ? void 0 : _f.split("@")[1]) || 1;
      const title = (f == null ? void 0 : f.title) || (review == null ? void 0 : review.title) || id;
      const base = { id, version, title, group: (_g = preflightGroupOf({ id })) != null ? _g : "Brand voice", howToPass: (review == null ? void 0 : review.whatItTakes.criteria) || (f ? f.reason : "A brand rule; passed preflight."), manualFix: (review == null ? void 0 : review.whatItTakes.manualFix) || "", retries: preflightRetryHistory(record, id) };
      if (!fresh) rows.push(__spreadProps(__spreadValues({}, base), { state: f ? "fail" : "pending", source: f ? "stale-record" : "none", measured: (_h = f == null ? void 0 : f.measured) != null ? _h : null, limit: (_i = f == null ? void 0 : f.limit) != null ? _i : null, reason: f ? `Last preflight: ${f.reason} Run preflight again after your change.` : "Not checked yet. Preflight runs it on save, Approve and Publish." }));
      else rows.push(f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." }));
    }
  }
  return rows;
}
function kindWords(kind) {
  return kind === "post-text" ? "text post" : kind === "brand-kit" ? "brand kit" : kind;
}
async function evaluatePreflightChecks(registry, input2, target) {
  const out = {};
  for (const c of registry.forTarget(target.kind, target.channel)) {
    try {
      out[c.id] = await c.run(input2);
    } catch (err) {
      out[c.id] = { pass: false, reason: `The check itself errored: ${String(err instanceof Error ? err.message : err).slice(0, 200)}`, blocker: "unknown" };
    }
  }
  return out;
}
function catalogRequirements(catalog2, kind, channel) {
  const rows = catalog2.filter((e) => catalogEntryApplies(e, kind, channel));
  return PREFLIGHT_GROUPS2.flatMap((g) => rows.filter((e) => e.group === g).map((e) => ({ group: g, text: `${e.title}: ${e.howToPass}` })));
}
async function preflightFixGaps(opts) {
  var _a, _b, _c, _d, _e, _f;
  const supported = opts.supported || (() => true);
  let input2 = opts.input;
  const failing = async () => {
    const res = await evaluatePreflightChecks(opts.registry, input2, opts.target(input2));
    return Object.entries(res).filter(
      ([id, r]) => {
        var _a2, _b2;
        return !r.pass && !r.skipped && (!((_a2 = opts.only) == null ? void 0 : _a2.length) || opts.only.includes(id)) && !((_b2 = opts.skip) == null ? void 0 : _b2.includes(id));
      }
    );
  };
  let now = await failing();
  const start = new Set(now.map(([id]) => id));
  const next = /* @__PURE__ */ new Map();
  const applied = [];
  const causeAttempts = [];
  for (let round = 1; round <= ((_a = opts.rounds) != null ? _a : 3) && now.length; round++) {
    const directives = [];
    const failures = [];
    const tried = /* @__PURE__ */ new Map();
    for (const [id, r] of now) {
      const check = opts.registry.get(id);
      if (!check) continue;
      let k = (_b = next.get(id)) != null ? _b : 0;
      while (k < check.ladder.length) {
        const step3 = check.ladder[k++];
        if (step3.directives.every(supported)) {
          directives.push(...step3.directives);
          applied.push(step3.label);
          tried.set(id, `Step ${k}: ${step3.label}`);
          break;
        }
      }
      next.set(id, k);
      failures.push({ checkId: id, version: check.version, title: check.title, measured: (_c = r.measured) != null ? _c : null, limit: (_d = r.limit) != null ? _d : null, reason: r.reason, blocker: (_e = r.blocker) != null ? _e : check.ladder[0].blocker });
    }
    if (!directives.length) break;
    const out = await opts.apply(input2, directives, failures, round);
    input2 = out.input;
    now = await failing();
    const at = (/* @__PURE__ */ new Date()).toISOString();
    const after = new Map(now);
    for (const f of failures) {
      if (!tried.has(f.checkId)) continue;
      const still2 = after.get(f.checkId);
      causeAttempts.push(__spreadValues({
        checkId: f.checkId,
        title: f.title,
        version: f.version,
        via: "fix-gaps",
        n: round,
        at,
        changed: tried.get(f.checkId),
        passed: !still2,
        failure: f
      }, still2 ? { measured: (_f = still2.measured) != null ? _f : null, reason: still2.reason } : {}));
    }
  }
  const still = new Set(now.map(([id]) => id));
  return {
    input: input2,
    applied: [...new Set(applied)],
    fixed: [...start].filter((id) => !still.has(id)),
    remaining: now.map(([id, r]) => {
      var _a2, _b2;
      return { id, title: ((_a2 = opts.registry.get(id)) == null ? void 0 : _a2.title) || id, reason: r.reason, howToPass: ((_b2 = opts.registry.get(id)) == null ? void 0 : _b2.howToPass) || "" };
    }),
    causeAttempts
  };
}
function writingDirectiveSupported(d2, hooks = {}) {
  const s = d2.set;
  if (d2.kind === "text") return s.repair === "rewrite" || s.repair === "regenerate" ? Boolean(hooks.rewrite) : true;
  if (d2.kind === "image") return Boolean(s.addCaption || s.drop === "unconfirmed");
  if (d2.kind === "link") return s.repair === "unlink-gone";
  if (d2.kind === "email") {
    if (s.repair === "footer" || s.repair === "rebuild-footer") return Boolean(hooks.footer);
    if (s.repair === "unsubscribe-headers") return Boolean(hooks.headers);
    if (s.refresh) return Boolean(hooks.refresh);
    return s.senderFallback === "company";
  }
  return false;
}
async function writingFixGaps(opts) {
  var _a, _b;
  const hooks = opts.hooks || {};
  const out = await preflightFixGaps({
    registry: opts.registry,
    input: opts.input,
    target: () => opts.target,
    supported: (d2) => writingDirectiveSupported(d2, hooks),
    apply: (i, d2, f, n) => applyWritingDirectives(i, d2, f, hooks, n),
    only: opts.only,
    skip: ["writing.suppression"]
  });
  const before = opts.input.draft;
  const after = out.input.draft;
  const changes = {};
  for (const k of ["subject", "body", "fromName", "html"]) if (((_a = after[k]) != null ? _a : "") !== ((_b = before[k]) != null ? _b : "")) changes[k] = after[k];
  return __spreadProps(__spreadValues({}, out), { changes });
}
var STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);
var OUTBOUND_PREFLIGHT_TARGET = { kind: "email", channel: "outbound" };
var registryCache = null;
function outboundPreflightRegistry() {
  const scope = { kinds: ["email"], channels: ["outbound"] };
  registryCache != null ? registryCache : registryCache = writingPreflightRegistry(scope, outreachCopyChecks(scope));
  return registryCache;
}
function banRules(input2) {
  var _a;
  if (!((_a = input2.banPatterns) == null ? void 0 : _a.length)) return input2.marketingBan ? { marketingBan: input2.marketingBan } : {};
  const fromPatterns = writingBanFromPatterns(input2.banPatterns);
  const own = input2.marketingBan;
  return {
    marketingBan: own ? (text) => [...own(text), ...fromPatterns.marketingBan(text)] : fromPatterns.marketingBan,
    marketingBanRewrite: fromPatterns.marketingBanRewrite
  };
}
function outboundBrandRules(input2) {
  var _a, _b, _c, _d;
  return __spreadValues(__spreadValues(__spreadValues(__spreadValues({
    bannedTerms: [.../* @__PURE__ */ new Set([...((_b = (_a = input2.kit) == null ? void 0 : _a.generation) == null ? void 0 : _b.bannedTerms) || [], ...voiceDontTerms((_d = (_c = input2.kit) == null ? void 0 : _c.voice) == null ? void 0 : _d.donts), ...input2.avoidTerms || [], ...BANNED_MARKETING_PHRASES2])]
  }, input2.voice ? { voice: input2.voice } : {}), banRules(input2)), input2.minWordsAfterDrop ? { minWordsAfterDrop: input2.minWordsAfterDrop } : {}), input2.requireFirstName ? { requireFirstName: true } : {});
}

// ../outbound/dist/checklist.js
var RECIPIENT_ONLY = ["writing.suppression"];
var catalog = null;
function outboundPreflightCatalog() {
  catalog != null ? catalog : catalog = preflightCatalog(outboundPreflightRegistry()).filter((e) => !RECIPIENT_ONLY.includes(e.id));
  return catalog;
}
function copyInput(copy, brand) {
  return __spreadValues({
    stage: "approve",
    draft: { id: copy.id || "draft", subject: copy.subject || "", body: copy.body || "", fromName: copy.fromName || "Sender" },
    compliance: { requireFooter: false }
  }, brand ? { brand } : {});
}
async function outboundCopyChecklist(copy, brand) {
  const live = await evaluatePreflightChecks(outboundPreflightRegistry(), copyInput(copy, brand), OUTBOUND_PREFLIGHT_TARGET);
  for (const id of RECIPIENT_ONLY) delete live[id];
  return buildPreflightChecklist({ catalog: outboundPreflightCatalog(), kind: "email", channel: "outbound", live });
}
function outboundCopyRequirements(brand) {
  const out = catalogRequirements(outboundPreflightCatalog(), "email", "outbound");
  const terms = ((brand == null ? void 0 : brand.bannedTerms) || []).filter(Boolean);
  if (terms.length) out.push({ group: "Brand voice", text: `Never use: ${terms.slice(0, 20).join(", ")}${terms.length > 20 ? " \u2026" : ""}.` });
  if ((brand == null ? void 0 : brand.voice) === "i") out.push({ group: "Brand voice", text: "First person singular: I, my, me (never we, our, us)." });
  return out;
}
async function outboundFixGaps(copy, opts = {}) {
  const out = await writingFixGaps({ registry: outboundPreflightRegistry(), input: copyInput(copy, opts.brand), target: OUTBOUND_PREFLIGHT_TARGET, hooks: opts.hooks, only: opts.only });
  return { changes: __spreadValues(__spreadValues({}, out.changes.subject !== void 0 ? { subject: out.changes.subject } : {}), out.changes.body !== void 0 ? { body: out.changes.body } : {}), applied: out.applied, fixed: out.fixed, remaining: out.remaining };
}

// src/checklist-panel.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var TOKENS = {
  "--social-line": "var(--outbound-line, #e5e7eb)",
  "--social-accent": "var(--outbound-accent, #0f172a)"
};
function Themed({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: TOKENS, children });
}
function outboundRulesFor(brand, workspaceId) {
  const rcg = /^(rcg|rob|robertcgregory)/i.test(String(workspaceId || ""));
  return outboundBrandRules({ avoidTerms: (brand == null ? void 0 : brand.bannedTerms) || [], voice: (brand == null ? void 0 : brand.voice) || (rcg ? "i" : void 0), banPatterns: brand == null ? void 0 : brand.banPatterns, minWordsAfterDrop: brand == null ? void 0 : brand.minWordsAfterDrop });
}
async function fixOutboundGaps(copy, only, brand, workspaceId) {
  const out = await outboundFixGaps(copy, { brand: outboundRulesFor(brand, workspaceId), only });
  const lines = [out.fixed.length ? `Fixed ${out.fixed.length} ${out.fixed.length === 1 ? "gap" : "gaps"}: ${out.applied.join("; ")}.` : "No gap could be fixed automatically."];
  if (out.remaining.length) lines.push(`${out.remaining.length} still ${out.remaining.length === 1 ? "needs" : "need"} you: ${out.remaining.map((r) => `${r.title} (${r.howToPass})`).join(" ")}`);
  lines.push("Nothing is saved yet. Review it, then save.");
  return __spreadProps(__spreadValues({}, out.changes), { message: lines.join("\n") });
}
function OutboundCopyChecklist(props) {
  const [rows, setRows] = (0, import_react3.useState)(null);
  const [msg, setMsg] = (0, import_react3.useState)("");
  const rules = (0, import_react3.useMemo)(() => outboundRulesFor(props.brand, props.workspaceId), [props.brand, props.workspaceId]);
  (0, import_react3.useEffect)(() => {
    let off = false;
    const t2 = setTimeout(() => {
      outboundCopyChecklist(__spreadValues({ subject: props.subject, body: props.body }, props.fromName ? { fromName: props.fromName } : {}), rules).then((r) => !off && setRows(r)).catch(() => !off && setRows(null));
    }, 250);
    return () => {
      off = true;
      clearTimeout(t2);
    };
  }, [props.subject, props.body, props.fromName, rules]);
  if (!rows || !props.subject.trim() && !props.body.trim()) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Themed, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      PreflightChecklist,
      {
        rows,
        title: props.title || "Preflight checklist (live)",
        note: "Live as you type. Approve and Start run the same checks, and the footer is added at send.",
        onFixGaps: props.onFix && !props.disabled ? async () => {
          const fix = await fixOutboundGaps(__spreadValues({ subject: props.subject, body: props.body }, props.fromName ? { fromName: props.fromName } : {}), rows.filter((r) => r.state === "fail").map((r) => r.id), props.brand, props.workspaceId);
          props.onFix(fix);
          setMsg(fix.message);
        } : void 0,
        fixGapsTitle: "Closes every failing checklist gap and fills the step. Nothing is saved or sent."
      }
    ),
    props.disabled && props.onFix && rows.some((r) => r.state === "fail") ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "mt-1 text-xs text-[#5A6070]", role: "note", children: "This campaign is running, so its steps are locked. Pause it to edit a step; Fix the gaps is then one click." }) : null,
    msg ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "mt-1 whitespace-pre-line rounded-md border border-[var(--outbound-line,#e5e7eb)] bg-white px-2 py-1 text-xs", role: "status", children: msg }) : null
  ] });
}
function OutboundRequirements(props) {
  var _a;
  const req = (0, import_react3.useMemo)(() => outboundCopyRequirements(outboundRulesFor(props.brand, props.workspaceId)), [props.brand, props.workspaceId]);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Themed, { children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(PreflightRequirements, { requirements: req, defaultOpen: (_a = props.defaultOpen) != null ? _a : false, note: "Every step is checked against these at Approve and Start." }) });
}

// src/focus-helpers.ts
var URL_KEYS = [
  "youtube",
  "youtube_url",
  "channel_url",
  "channel",
  "url",
  "site",
  "website",
  "twitch",
  "kick"
];
function field(fields, ...keys) {
  var _a;
  for (const key of keys) {
    const v = (_a = fields[key]) == null ? void 0 : _a.trim();
    if (v) return v;
  }
  const lower = Object.fromEntries(
    Object.entries(fields).map(([k, v]) => [k.toLowerCase(), String(v != null ? v : "").trim()])
  );
  for (const key of keys) {
    const v = lower[key.toLowerCase()];
    if (v) return v;
  }
  return "";
}
function titleCase(raw) {
  const s = raw.trim();
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}
function parseFirstName(lead) {
  var _a;
  if (!lead) return "there";
  const rawName = ((_a = lead.name) == null ? void 0 : _a.trim()) || "";
  if (!rawName || rawName.includes("@") || rawName.toLowerCase() === lead.email.toLowerCase()) {
    return "there";
  }
  const fromName = rawName.split(/\s+/).filter(Boolean)[0];
  if (fromName && fromName.length > 1) return titleCase(fromName);
  return "there";
}
function greetingLabel(lead) {
  var _a;
  const first = parseFirstName(lead);
  if (first !== "there") return first;
  const company = (_a = lead == null ? void 0 : lead.company) == null ? void 0 : _a.trim();
  if (company) return company;
  return "there";
}
function parseChannelUrl(lead) {
  if (!lead) return null;
  for (const key of URL_KEYS) {
    const v = field(lead.fields, key);
    if (/^https?:\/\//i.test(v)) return v;
  }
  if (lead.website && /^https?:\/\//i.test(lead.website)) return lead.website;
  return null;
}
function parseChannelHandle(url, fields) {
  const fromField = field(fields, "handle", "youtube_handle", "channel_handle", "username");
  if (fromField) return fromField.startsWith("@") ? fromField : `@${fromField.replace(/^@/, "")}`;
  if (!url) return null;
  try {
    const u = new URL(url);
    const parts = u.pathname.split("/").filter(Boolean);
    const at = parts.find((p) => p.startsWith("@"));
    if (at) return at;
    const channelIdx = parts.findIndex((p) => p === "channel" || p === "c" || p === "user");
    if (channelIdx >= 0 && parts[channelIdx + 1]) {
      const h = parts[channelIdx + 1];
      return h.startsWith("@") ? h : `@${h}`;
    }
  } catch (e) {
  }
  return null;
}
function parsePlatform(url, fields) {
  const explicit = field(fields, "platform", "stream_platforms", "network");
  if (explicit) return explicit;
  if (!url) return "your platform";
  const host = url.toLowerCase();
  if (host.includes("youtube")) return "YouTube";
  if (host.includes("twitch")) return "Twitch";
  if (host.includes("kick.com")) return "Kick";
  if (host.includes("instagram")) return "Instagram";
  if (host.includes("tiktok")) return "TikTok";
  return "your platform";
}
function parseLeadOutreachVars(lead) {
  var _a;
  const channelUrl = parseChannelUrl(lead);
  const fields = (_a = lead == null ? void 0 : lead.fields) != null ? _a : {};
  const channelName = field(fields, "channel_name", "channel", "youtube_title") || (lead == null ? void 0 : lead.company) || (lead == null ? void 0 : lead.name) || "your channel";
  return {
    firstName: parseFirstName(lead),
    channelName,
    platform: parsePlatform(channelUrl, fields),
    channelUrl,
    channelHandle: parseChannelHandle(channelUrl, fields)
  };
}
function insertAtCursor(el, current, insert) {
  var _a, _b;
  if (!el) {
    const next2 = current + insert;
    return { next: next2, caret: next2.length };
  }
  const start = (_a = el.selectionStart) != null ? _a : current.length;
  const end = (_b = el.selectionEnd) != null ? _b : current.length;
  const next = current.slice(0, start) + insert + current.slice(end);
  return { next, caret: start + insert.length };
}
async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch (e) {
    return false;
  }
}
function focusFillAudit(generation, subject, body) {
  if (!generation || typeof generation !== "object" || Array.isArray(generation)) return null;
  return { audit: generation, subject, body };
}
function focusSendGeneration(filled, subject, body) {
  if (!filled) return null;
  const edited = filled.subject.trim() !== subject.trim() || filled.body.trim() !== body.trim();
  return __spreadProps(__spreadValues({}, filled.audit), { edited });
}

// src/focus.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var TOKEN_BUTTONS = [
  { label: "{{First Name}}", token: "{{first_name}}" },
  { label: "{{Channel Name}}", token: "{{channel_name}}" },
  { label: "{{Platform}}", token: "{{platform}}" },
  { label: "{{Company}}", token: "{{company}}" }
];
function leadAsProspect(lead, vars) {
  const realFirst = vars.firstName !== "there" ? vars.firstName : null;
  return {
    email: lead.email,
    firstName: realFirst,
    company: lead.company || vars.channelName,
    title: lead.title,
    website: lead.website || vars.channelUrl,
    city: lead.city,
    fields: __spreadProps(__spreadValues({}, lead.fields), {
      channel_name: vars.channelName,
      platform: vars.platform
    })
  };
}
function mergeWithLead(text, lead, vars) {
  return renderMerge(text, leadAsProspect(lead, vars), {
    // Keep merge fallback honest: unknown first names become "there".
    first_name: vars.firstName,
    channel_name: vars.channelName,
    platform: vars.platform,
    company: lead.company || vars.channelName
  });
}
function enrollmentBanner(lead) {
  const en = lead.enrollment;
  if (!en) {
    return {
      tone: "none",
      text: "Not queued for a campaign. Focus-only send unless you Queue for tomorrow on Prospects."
    };
  }
  if (en.status === "draft_pending_approval") {
    return {
      tone: "ready",
      text: `Enrolled in ${en.campaignName}. Your Send is touch 1; follow-ups run from that campaign.`
    };
  }
  return {
    tone: "active",
    text: `On ${en.campaignName} (${en.status}). Edit carefully; sequence may already be moving.`
  };
}
function CallHoursBadge({ optimal }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    "span",
    {
      className: `inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold tracking-wide ${optimal ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-600"}`,
      children: optimal ? "Optimal Time" : "Outside Hours"
    }
  );
}
function VelocityRing({
  label,
  value,
  target,
  accent
}) {
  const pct2 = target > 0 ? Math.min(1, value / target) : 0;
  const r = 18;
  const c = 2 * Math.PI * r;
  const dash = `${pct2 * c} ${c}`;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center gap-2 min-w-[8.75rem]", title: `${label}: ${value} / ${target}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("svg", { viewBox: "0 0 44 44", className: "h-11 w-11 shrink-0", "aria-hidden": true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("circle", { cx: "22", cy: "22", r, fill: "none", stroke: "#E5E7EB", strokeWidth: "4" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "circle",
        {
          cx: "22",
          cy: "22",
          r,
          fill: "none",
          stroke: accent,
          strokeWidth: "4",
          strokeDasharray: dash,
          strokeLinecap: "round",
          transform: "rotate(-90 22 22)"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("text", { x: "22", y: "26", textAnchor: "middle", className: "fill-[#1A1A1A]", style: { fontSize: 12, fontWeight: 700 }, children: value })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex-1 text-xs leading-tight min-w-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "font-semibold text-[#1A1A1A]", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "text-[#5A6070]", children: [
        "of ",
        target
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "div",
        {
          className: "mt-1 h-1.5 w-full rounded-full bg-[#E5E7EB] overflow-hidden",
          role: "progressbar",
          "aria-valuenow": value,
          "aria-valuemin": 0,
          "aria-valuemax": target,
          "aria-label": `${label} daily limit`,
          children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "h-full rounded-full transition-[width] duration-300", style: { width: `${pct2 * 100}%`, backgroundColor: accent } })
        }
      )
    ] })
  ] });
}
function LinkRow({
  href,
  label
}) {
  const [copied, setCopied] = (0, import_react4.useState)(false);
  async function onCopy() {
    const ok = await copyText(href);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center gap-2 min-w-0", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "a",
      {
        href,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "min-w-0 flex-1 truncate text-sm font-medium text-teal-800 underline-offset-2 hover:underline",
        title: href,
        children: label || href
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "button",
      {
        type: "button",
        onClick: () => void onCopy(),
        className: "shrink-0 rounded-md border border-[var(--outbound-line,#e5e7eb)] bg-white px-2 py-1 text-xs font-semibold text-[#1A1A1A] hover:bg-[#F8F9FA]",
        children: copied ? "Copied" : "Copy"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "a",
      {
        href,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "shrink-0 rounded-md border border-[var(--outbound-line,#e5e7eb)] bg-white px-2 py-1 text-xs font-semibold text-[#1A1A1A] hover:bg-[#F8F9FA]",
        children: "Open"
      }
    )
  ] });
}
function ShortcutLegend() {
  const chips = [
    { keys: "J", action: "Skip" },
    { keys: "K", action: "Prev" },
    { keys: "E", action: "Email" },
    { keys: "C", action: "Call" },
    { keys: "Cmd+Enter", action: "Send & Next" }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sticky bottom-0 z-20 mt-2 rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white/95 px-3 py-2 shadow-sm backdrop-blur", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#5A6070]", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "font-semibold uppercase tracking-wide text-[#1A1A1A]", children: "Shortcuts" }),
    chips.map((c) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "inline-flex items-center gap-1.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("kbd", { className: "rounded border border-[#D1D5DB] bg-[#F8F9FA] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#1A1A1A]", children: c.keys }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: c.action })
    ] }, c.keys))
  ] }) });
}
function UndoToast({
  secondsLeft,
  onUndo,
  onDone
}) {
  (0, import_react4.useEffect)(() => {
    if (secondsLeft <= 0) onDone();
  }, [secondsLeft, onDone]);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-[#1A1A1A] bg-[#1A1A1A] px-4 py-3 text-sm text-white shadow-lg flex items-center gap-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
      "Sending in ",
      secondsLeft,
      "s\u2026"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", onClick: onUndo, className: "rounded-md bg-white px-3 py-1 text-xs font-semibold text-[#1A1A1A]", children: "Undo" })
  ] });
}
function BrandCheatSheet({ brand }) {
  const lines = brandCheatSheet(brand);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("aside", { className: "rounded-xl border border-teal-200 bg-teal-50/70 p-3 space-y-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "text-xs font-semibold uppercase tracking-wide text-teal-900", children: [
      OUTBOUND_BRAND_LABELS[brand],
      " cheat sheet"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ul", { className: "space-y-1.5", children: lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { className: "text-sm text-[#1A1A1A] leading-snug pl-3 relative before:absolute before:left-0 before:content-['\u2022'] before:text-teal-800", children: line }, line)) })
  ] });
}
var OUTBOUND_FIELD_LABELS = {
  link_from_url: "Page we link from",
  link_to_url: "Page we link to",
  offer_url: "Offer link",
  client_brand: "Client brand"
};
function outboundFieldLabel(key) {
  return OUTBOUND_FIELD_LABELS[key] || key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
function IntentFieldCards({
  brand,
  intent,
  fields
}) {
  const keys = brandIntentFieldKeys(brand, intent);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "rounded-lg border border-[var(--outbound-line,#e5e7eb)] bg-[#F8F9FA] p-3 space-y-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "text-xs font-semibold uppercase tracking-wide text-[#5A6070]", children: [
      OUTBOUND_INTENT_LABELS[intent],
      " context"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "grid gap-2 sm:grid-cols-2", children: keys.map((key) => {
      var _a;
      const value = ((_a = fields[key]) == null ? void 0 : _a.trim()) || "";
      const isUrl = /^https?:\/\//i.test(value);
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "rounded-md bg-white px-2.5 py-2 border border-[var(--outbound-line,#e5e7eb)] min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "text-xs font-semibold uppercase tracking-wide text-[#5A6070]", children: outboundFieldLabel(key) }),
        isUrl ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "mt-0.5", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(LinkRow, { href: value }) }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "text-sm text-[#1A1A1A] mt-0.5 break-words", children: value || "Add in CSV fields" })
      ] }, key);
    }) })
  ] });
}
function FocusMode({
  api,
  mailboxes,
  valueProp = "",
  lists,
  poolNow = null,
  workspaceId = "",
  onStatus,
  preflightBrand
}) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
  const brand = resolveOutboundBrand(workspaceId);
  const activeMailboxes = mailboxes.filter((m) => m.status === "active");
  const defaultList = brand === "pavilion" && (((_a = lists.find((l) => l.name === poolListName(brand))) == null ? void 0 : _a.name) || poolListName(brand)) || brand && ((_b = lists.find((l) => l.name === outboundListName(brand))) == null ? void 0 : _b.name) || brand && ((_c = lists.find((l) => l.name === suggestedListName(brand, "customer"))) == null ? void 0 : _c.name) || brand && ((_d = lists.find((l) => l.name === poolListName(brand))) == null ? void 0 : _d.name) || ((_e = lists[0]) == null ? void 0 : _e.name) || (brand ? outboundListName(brand) : "Default");
  const [listName, setListName] = (0, import_react4.useState)(defaultList);
  const [listCounts, setListCounts] = (0, import_react4.useState)(lists);
  const [intent, setIntent] = (0, import_react4.useState)("customer");
  const [queue, setQueue] = (0, import_react4.useState)([]);
  const [queueHydrated, setQueueHydrated] = (0, import_react4.useState)(false);
  const [index, setIndex] = (0, import_react4.useState)(0);
  const [panel, setPanel] = (0, import_react4.useState)("email");
  const velocityDefaults = focusVelocityDefaults(brand);
  const [velocity, setVelocity] = (0, import_react4.useState)({
    emailsSent: 0,
    callsMade: 0,
    emailTarget: velocityDefaults.emailsPerDay,
    callTarget: velocityDefaults.callsPerDay,
    asOf: (/* @__PURE__ */ new Date()).toISOString()
  });
  const [subject, setSubject] = (0, import_react4.useState)("");
  const [body, setBody] = (0, import_react4.useState)("");
  const [mailboxId, setMailboxId] = (0, import_react4.useState)((_g = (_f = activeMailboxes[0]) == null ? void 0 : _f.id) != null ? _g : "");
  const [notes, setNotes] = (0, import_react4.useState)("");
  const [callLive, setCallLive] = (0, import_react4.useState)(false);
  const [busy, setBusy] = (0, import_react4.useState)(false);
  const [pending, setPending] = (0, import_react4.useState)(null);
  const [undoLeft, setUndoLeft] = (0, import_react4.useState)(0);
  const [openaiConfigured, setOpenaiConfigured] = (0, import_react4.useState)(null);
  const [handleCopied, setHandleCopied] = (0, import_react4.useState)(false);
  const bodyRef = (0, import_react4.useRef)(null);
  const subjectRef = (0, import_react4.useRef)(null);
  const notesRef = (0, import_react4.useRef)(null);
  const lastFocusedRef = (0, import_react4.useRef)("body");
  const tickRef = (0, import_react4.useRef)(null);
  const now = (0, import_react4.useMemo)(() => /* @__PURE__ */ new Date(), [queue, index, callLive]);
  const lead = (_h = queue[index]) != null ? _h : null;
  const callable = lead ? isCallableLocalHour(now, lead.timezone) : false;
  const leadVars = (0, import_react4.useMemo)(() => parseLeadOutreachVars(lead), [lead]);
  const starters = (() => {
    if (!brand) return [];
    const forIntent = coldStartersForIntent(brand, intent);
    return forIntent.length ? forIntent : coldStartersForBrand(brand);
  })();
  const load = (0, import_react4.useCallback)(async () => {
    var _a2, _b2;
    const r = await api.get(`?view=focus&list=${encodeURIComponent(listName)}`);
    const d2 = await r.json();
    if (!r.ok) throw new Error(d2.error || "Could not load Focus queue");
    const nextQueue = (_a2 = d2.queue) != null ? _a2 : [];
    setQueue(nextQueue);
    const applyCounts = (rows) => rows.map((l) => {
      if (isPoolListName(l.name) && typeof poolNow === "number") return __spreadProps(__spreadValues({}, l), { count: poolNow });
      return l;
    });
    if ((_b2 = d2.lists) == null ? void 0 : _b2.length) setListCounts(applyCounts(d2.lists));
    else setListCounts((prev) => applyCounts(prev));
    if (d2.velocity) setVelocity(d2.velocity);
    setIndex(0);
    setQueueHydrated(true);
  }, [api, listName, poolNow]);
  (0, import_react4.useEffect)(() => {
    setQueueHydrated(false);
    void load().catch((err) => onStatus(err instanceof Error ? err.message : "Focus load failed"));
  }, [load, onStatus]);
  const [draftNote, setDraftNote] = (0, import_react4.useState)("");
  const [notice, setNotice] = (0, import_react4.useState)("");
  const [filled, setFilled] = (0, import_react4.useState)(null);
  const loadDraft = (0, import_react4.useCallback)(
    async (prospectId, withAi, vars, currentLead) => {
      var _a2, _b2;
      const d2 = await api.post("", {
        action: "focusDraft",
        prospectId,
        ai: withAi,
        intent
      });
      if (typeof d2.openaiConfigured === "boolean") setOpenaiConfigured(d2.openaiConfigured);
      const nextSubject = mergeWithLead((_a2 = d2.subject) != null ? _a2 : "", currentLead, vars);
      const nextBody = mergeWithLead((_b2 = d2.body) != null ? _b2 : "", currentLead, vars);
      setSubject(nextSubject);
      setBody(nextBody);
      setFilled(withAi && (d2.ai || d2.fromKit) ? focusFillAudit(d2.generation, nextSubject, nextBody) : null);
      if (withAi && (d2.ai || d2.fromKit)) {
        setDraftNote("Filled from brand kit. Edit before send.");
      } else if (d2.draftSource === "campaign" && d2.campaignName) {
        setDraftNote(`Draft from ${d2.campaignName} step 1. Edit before send, or choose a template to replace.`);
      } else {
        setDraftNote("Blank draft. Choose a template, or Fill from brand kit when empty.");
      }
      requestAnimationFrame(() => {
        var _a3;
        return (_a3 = bodyRef.current) == null ? void 0 : _a3.focus();
      });
      return d2;
    },
    [api, intent]
  );
  (0, import_react4.useEffect)(() => {
    if (!lead) {
      setSubject("");
      setBody("");
      setNotes("");
      setCallLive(false);
      setHandleCopied(false);
      return;
    }
    const vars = parseLeadOutreachVars(lead);
    setSubject("");
    setBody("");
    setFilled(null);
    setNotes("");
    setCallLive(false);
    setHandleCopied(false);
    void loadDraft(lead.id, false, vars, lead).catch(() => {
      setSubject(`Quick note for ${lead.company || vars.channelName || "you"}`);
      setBody(`Hi ${vars.firstName},

`);
      setDraftNote("Blank draft. Choose a template, or Fill from brand kit when empty.");
    });
  }, [lead == null ? void 0 : lead.id, intent, loadDraft]);
  function skip(delta) {
    setIndex((i) => {
      const next = i + delta;
      if (next < 0) return 0;
      if (next >= queue.length) return Math.max(0, queue.length - 1);
      return next;
    });
  }
  function clearUndoTimer() {
    if (tickRef.current) clearInterval(tickRef.current);
    tickRef.current = null;
  }
  function startUndo(action) {
    clearUndoTimer();
    setPending(action);
    setUndoLeft(Math.ceil(OUTBOUND_UNDO_BUFFER_MS / 1e3));
    const started = Date.now();
    tickRef.current = setInterval(() => {
      const left = Math.ceil((OUTBOUND_UNDO_BUFFER_MS - (Date.now() - started)) / 1e3);
      if (left <= 0) {
        clearUndoTimer();
        setUndoLeft(0);
        void commitPending(action);
      } else {
        setUndoLeft(left);
      }
    }, 250);
  }
  async function commitPending(action) {
    setPending(null);
    setBusy(true);
    try {
      if (action.kind === "email") {
        await api.post("", __spreadValues({
          action: "focusSend",
          prospectId: action.leadId,
          mailboxId: action.mailboxId,
          subject: action.subject,
          body: action.body
        }, action.generation ? { generation: action.generation } : {}));
        setVelocity((v) => __spreadProps(__spreadValues({}, v), { emailsSent: v.emailsSent + 1 }));
        setNotice("");
        onStatus("Email sent. Next lead.");
      } else {
        await api.post("", {
          action: "focusLogCall",
          prospectId: action.leadId,
          outcome: action.outcome,
          notes: action.notes,
          phone: action.phone
        });
        setVelocity((v) => __spreadProps(__spreadValues({}, v), { callsMade: v.callsMade + 1 }));
        onStatus("Call logged. Next lead.");
      }
      setQueue((q) => q.filter((l) => l.id !== action.leadId));
      setIndex(0);
      setCallLive(false);
      setNotes("");
    } catch (err) {
      const skipLead = err instanceof Error && err.action === "skip";
      const message = err instanceof Error ? err.message : "Action failed";
      const at = action.kind === "email" ? queue.findIndex((l) => l.id === action.leadId) : -1;
      const moved = skipLead && at >= 0 && at + 1 < queue.length;
      const shown = moved ? `${message} Moved to the next lead.` : message;
      setNotice(shown);
      onStatus(shown);
      if (moved) setIndex(at + 1);
    } finally {
      setBusy(false);
    }
  }
  function undo() {
    clearUndoTimer();
    setPending(null);
    setUndoLeft(0);
    onStatus("Cancelled. Lead stays in Focus.");
  }
  function queueEmail() {
    if (busy || pending) {
      setNotice("A send is already in progress.");
      return;
    }
    if (!lead) {
      setNotice("No lead is open.");
      return;
    }
    if (!mailboxId) {
      setNotice("Pick a mailbox before sending.");
      return;
    }
    if (!subject.trim() || !body.trim()) {
      setNotice("Write a subject and a body before sending.");
      return;
    }
    setNotice("");
    startUndo({
      kind: "email",
      leadId: lead.id,
      mailboxId,
      subject: subject.trim(),
      body: body.trim(),
      generation: focusSendGeneration(filled, subject, body)
    });
  }
  function queueCall(outcome) {
    if (!lead || busy || pending) return;
    startUndo({
      kind: "call",
      leadId: lead.id,
      outcome,
      notes: notes.trim(),
      phone: lead.phone
    });
  }
  async function fillFromBrandKit() {
    if (!lead || busy) return;
    setBusy(true);
    try {
      const d2 = await loadDraft(lead.id, true, leadVars, lead);
      onStatus(
        d2.ai || d2.fromKit ? "Fill from brand kit ready. Edit before send." : d2.error ? d2.error : d2.openaiConfigured === false ? "AI writing is off. You can still write the email yourself." : "Template draft ready. Edit before send."
      );
    } catch (err) {
      onStatus(err instanceof Error ? err.message : "Fill failed");
    } finally {
      setBusy(false);
    }
  }
  function insertToken(token) {
    const target = lastFocusedRef.current;
    if (target === "subject") {
      const { next: next2, caret: caret2 } = insertAtCursor(subjectRef.current, subject, token);
      setSubject(next2);
      requestAnimationFrame(() => {
        const el = subjectRef.current;
        if (!el) return;
        el.focus();
        el.setSelectionRange(caret2, caret2);
      });
      return;
    }
    const { next, caret } = insertAtCursor(bodyRef.current, body, token);
    setBody(next);
    requestAnimationFrame(() => {
      const el = bodyRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(caret, caret);
    });
  }
  function insertTemplate(starterId) {
    if (!lead || !brand) return;
    const starter = starters.find((s) => s.id === starterId);
    const variant = starter == null ? void 0 : starter.variants[0];
    if (!variant) return;
    setSubject(mergeWithLead(variant.subject, lead, leadVars));
    setBody(mergeWithLead(variant.body, lead, leadVars));
    setFilled(null);
    onStatus(`Inserted "${starter.label}". Edit before send.`);
    requestAnimationFrame(() => {
      var _a2;
      return (_a2 = bodyRef.current) == null ? void 0 : _a2.focus();
    });
  }
  async function copyHandle() {
    const handle = leadVars.channelHandle;
    if (!handle) return;
    const ok = await copyText(handle);
    if (ok) {
      setHandleCopied(true);
      window.setTimeout(() => setHandleCopied(false), 1500);
    }
  }
  function initiateCall() {
    if (!(lead == null ? void 0 : lead.phone) || !callable) return;
    setCallLive(true);
    requestAnimationFrame(() => {
      var _a2;
      return (_a2 = notesRef.current) == null ? void 0 : _a2.focus();
    });
    window.location.href = `tel:${lead.phone.replace(/[^\d+]/g, "")}`;
  }
  (0, import_react4.useEffect)(() => {
    function onKey(e) {
      var _a2;
      const tag = (_a2 = e.target) == null ? void 0 : _a2.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        if (panel === "email") queueEmail();
        return;
      }
      if (typing) return;
      if (e.key === "j" || e.key === "J") skip(1);
      if (e.key === "k" || e.key === "K") skip(-1);
      if (e.key === "e" || e.key === "E") setPanel("email");
      if (e.key === "c" || e.key === "C") setPanel("call");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const siteOrCity = (lead == null ? void 0 : lead.city) || (lead == null ? void 0 : lead.website) || "";
  const siteIsUrl = /^https?:\/\//i.test(siteOrCity);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-3 pb-2", onKeyDownCapture: (e) => e.stopPropagation(), children: [
    notice ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950 whitespace-pre-line", role: "alert", children: notice }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "text-xs font-semibold text-[#5A6070]", children: [
          "Prospect list",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "select",
            {
              className: "ml-2 rounded-lg border border-[var(--outbound-line,#e5e7eb)] bg-white px-2 py-1.5 text-sm text-[#1A1A1A]",
              value: listName,
              onChange: (e) => setListName(e.target.value),
              children: (listCounts.length ? listCounts : lists.length ? lists : [{ name: "Default", count: 0 }]).map((l) => {
                const selected = l.name === listName;
                const countLabel = !queueHydrated ? "\u2026" : String(l.count);
                return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("option", { value: l.name, children: [
                  l.name,
                  " (",
                  countLabel,
                  ")"
                ] }, l.name);
              })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "text-xs font-semibold text-[#5A6070]", children: [
          "Intent",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "select",
            {
              className: "ml-2 rounded-lg border border-[var(--outbound-line,#e5e7eb)] bg-white px-2 py-1.5 text-sm text-[#1A1A1A]",
              value: intent,
              onChange: (e) => setIntent(e.target.value),
              children: OUTBOUND_INTENTS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: id, children: OUTBOUND_INTENT_LABELS[id] }, id))
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "text-xs text-[#5A6070] max-w-md whitespace-pre-line", children: `Pick an intent, then work Today's queue.
Emails send from this brand. Phone calls open on this device when you click Call.` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(VelocityRing, { label: "Emails", value: velocity.emailsSent, target: velocity.emailTarget, accent: "#0F766E" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(VelocityRing, { label: "Calls", value: velocity.callsMade, target: velocity.callTarget, accent: "#1D4ED8" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid gap-3 lg:grid-cols-[13.75rem_minmax(0,1fr)_minmax(0,1.1fr)] min-h-[32.5rem]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("aside", { className: "rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white overflow-hidden flex flex-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "px-3 py-2 border-b border-[var(--outbound-line,#e5e7eb)] text-xs font-semibold uppercase tracking-wide text-[#5A6070]", children: [
          "Today's queue (",
          queueHydrated ? queue.length : "\u2026",
          ")"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("ul", { className: "flex-1 overflow-y-auto max-h-[35rem]", children: [
          queue.map((item, i) => {
            const localOk = isCallableLocalHour(/* @__PURE__ */ new Date(), item.timezone);
            return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => setIndex(i),
                className: `w-full text-left px-3 py-2.5 border-b border-[var(--outbound-line,#e5e7eb)] transition-colors ${i === index ? "bg-[#F0F7F6]" : "hover:bg-[#F8F9FA]"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "text-sm font-semibold text-[#1A1A1A] truncate", children: item.name || item.email }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "text-xs text-[#5A6070] truncate", children: item.company || item.title || item.email }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "mt-1 flex flex-wrap items-center gap-1.5", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-xs text-[#5A6070]", children: formatLocalClock(/* @__PURE__ */ new Date(), item.timezone) }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CallHoursBadge, { optimal: localOk })
                  ] })
                ]
              }
            ) }, item.id);
          }),
          !queueHydrated ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { className: "px-3 py-6 text-sm text-[#5A6070]", children: "Loading today's queue." }) : !queue.length ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { className: "px-3 py-6 text-sm text-[#5A6070] whitespace-pre-line", children: `No prospects left on this list for Focus today.
Import a CSV on Prospects, or pick another list.` }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white p-4 space-y-3 min-w-0", children: [
        brand ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(BrandCheatSheet, { brand }) : null,
        lead ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { className: "text-xl font-bold text-[#1A1A1A]", children: lead.name || lead.email }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "text-sm text-[#5A6070] whitespace-pre-line", children: [lead.title, lead.company].filter(Boolean).join("\n") || lead.email })
          ] }),
          (() => {
            const banner = enrollmentBanner(lead);
            const cls = banner.tone === "ready" ? "border-teal-300 bg-teal-50 text-teal-950" : banner.tone === "active" ? "border-sky-300 bg-sky-50 text-sky-950" : "border-amber-300 bg-amber-50 text-amber-950";
            return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: `rounded-lg border px-3 py-2 text-sm ${cls}`, children: banner.text });
          })(),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "rounded-lg border border-[var(--outbound-line,#e5e7eb)] bg-[#F8F9FA] p-3 space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "text-xs font-semibold uppercase tracking-wide text-[#5A6070]", children: "Lead context" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap gap-2 text-xs text-[#1A1A1A]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "rounded-full bg-white border border-[var(--outbound-line,#e5e7eb)] px-2 py-0.5", children: [
                "Greeting: ",
                greetingLabel(lead),
                leadVars.firstName === "there" ? " (no first name on file)" : ""
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "rounded-full bg-white border border-[var(--outbound-line,#e5e7eb)] px-2 py-0.5", children: [
                "Channel: ",
                leadVars.channelName
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "rounded-full bg-white border border-[var(--outbound-line,#e5e7eb)] px-2 py-0.5", children: [
                "Platform: ",
                leadVars.platform
              ] })
            ] }),
            leadVars.channelUrl ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-1.5 min-w-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(LinkRow, { href: leadVars.channelUrl, label: leadVars.channelUrl }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "a",
                  {
                    href: leadVars.channelUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "rounded-md bg-teal-700 px-2.5 py-1.5 text-xs font-semibold text-white",
                    children: "Open Channel"
                  }
                ),
                leadVars.channelHandle ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: () => void copyHandle(),
                    className: "rounded-md border border-[var(--outbound-line,#e5e7eb)] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1A1A1A]",
                    children: handleCopied ? "Handle copied" : `Copy Handle (${leadVars.channelHandle})`
                  }
                ) : null
              ] })
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("dl", { className: "grid grid-cols-2 gap-2 text-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "min-w-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("dt", { className: "text-xs text-[#5A6070]", children: "Email" }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("dd", { className: "font-medium break-all", children: lead.email })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "min-w-0 col-span-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("dt", { className: "text-xs text-[#5A6070]", children: "Source" }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("dd", { className: "font-medium min-w-0", children: /^https?:\/\//i.test(String(((_i = lead.fields) == null ? void 0 : _i.email_source_url) || "")) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(LinkRow, { href: String((_j = lead.fields) == null ? void 0 : _j.email_source_url) }) : "No published source page" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("dt", { className: "text-xs text-[#5A6070]", children: "Phone" }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("dd", { className: "font-medium", children: lead.phone || "Add phone in CSV fields" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("dt", { className: "text-xs text-[#5A6070]", children: "Local time" }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("dd", { className: `font-medium ${callable ? "text-teal-800" : "text-amber-800"}`, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "inline-flex items-center gap-1.5", children: [
                formatLocalClock(now, lead.timezone),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CallHoursBadge, { optimal: callable })
              ] }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "min-w-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("dt", { className: "text-xs text-[#5A6070]", children: "City / site" }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("dd", { className: "font-medium min-w-0", children: siteIsUrl ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(LinkRow, { href: siteOrCity }) : siteOrCity || "Not set" })
            ] })
          ] }),
          brand ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IntentFieldCards, { brand, intent, fields: lead.fields }) : null,
          valueProp ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "rounded-lg border border-teal-100 bg-teal-50/60 p-3 text-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "text-xs font-semibold uppercase tracking-wide text-teal-800 mb-1", children: "Our value prop" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "text-[#1A1A1A] whitespace-pre-line", children: valueProp })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "h-9 rounded-md border border-[var(--outbound-line,#e5e7eb)] px-3 text-sm",
                onClick: () => skip(-1),
                children: "Prev (K)"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "h-9 rounded-md border border-[var(--outbound-line,#e5e7eb)] px-3 text-sm",
                onClick: () => skip(1),
                children: "Skip (J)"
              }
            )
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "text-sm text-[#5A6070]", children: "Pick a prospect list to enter Focus Mode." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white p-4 flex flex-col gap-3 min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "flex gap-2", children: ["email", "call"].map((p) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            type: "button",
            onClick: () => setPanel(p),
            className: `rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${panel === p ? "bg-[var(--outbound-accent,#111827)] text-white" : "bg-[#F0F2F5] text-[#1A1A1A]"}`,
            children: p
          },
          p
        )) }),
        panel === "email" && lead ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-col gap-2 flex-1 min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "text-xs font-semibold text-[#5A6070]", children: [
            "From mailbox",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "select",
              {
                className: "mt-1 w-full rounded-lg border border-[var(--outbound-line,#e5e7eb)] bg-white px-3 py-2 text-sm",
                value: mailboxId,
                onChange: (e) => setMailboxId(e.target.value),
                children: activeMailboxes.map((m) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: m.id, children: m.fromName ? `${m.fromName} <${m.email}>` : m.email }, m.id))
              }
            )
          ] }),
          draftNote ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "text-xs text-[#5A6070]", children: draftNote }) : null,
          starters.length ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "text-xs font-semibold text-[#5A6070]", children: [
            "Choose from template",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "select",
              {
                className: "mt-1 w-full rounded-lg border border-[var(--outbound-line,#e5e7eb)] bg-white px-3 py-2 text-sm",
                defaultValue: "",
                onChange: (e) => {
                  const id = e.target.value;
                  if (id) {
                    insertTemplate(id);
                    setDraftNote("Template inserted. Edit before send.");
                  }
                  e.target.value = "";
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "", disabled: true, children: intent === "backlink" ? "Choose backlink exchange template\u2026" : "Choose a cold starter template\u2026" }),
                  starters.map((s) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: s.id, children: s.label }, s.id))
                ]
              }
            )
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "input",
            {
              ref: subjectRef,
              className: "w-full rounded-lg border-0 border-b border-[var(--outbound-line,#e5e7eb)] bg-transparent px-0 py-2 text-sm font-medium focus:outline-none focus:ring-0",
              placeholder: "Subject",
              value: subject,
              onFocus: () => {
                lastFocusedRef.current = "subject";
              },
              onChange: (e) => setSubject(e.target.value)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "flex flex-wrap gap-1.5", children: TOKEN_BUTTONS.map((t2) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              onClick: () => insertToken(t2.token),
              className: "rounded-md border border-[var(--outbound-line,#e5e7eb)] bg-[#F8F9FA] px-2 py-1 text-xs font-mono font-medium text-[#1A1A1A] hover:bg-white",
              title: `Insert ${t2.token} at cursor`,
              children: t2.label
            },
            t2.token
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "textarea",
            {
              ref: bodyRef,
              className: "w-full flex-1 min-h-[11.25rem] rounded-lg border-0 bg-transparent px-0 py-2 text-sm leading-relaxed focus:outline-none resize-y",
              placeholder: "Write the email. Keep it human.",
              value: body,
              onFocus: () => {
                lastFocusedRef.current = "body";
              },
              onChange: (e) => setBody(e.target.value)
            }
          ),
          openaiConfigured === false && !subject.trim() && !body.trim() ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "text-xs text-amber-800", children: "AI writing is off. You can still write the email yourself." }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            OutboundCopyChecklist,
            {
              subject,
              body,
              brand: preflightBrand,
              workspaceId,
              title: "Preflight checklist for this touch (live)",
              fromName: ((_k = activeMailboxes.find((m) => m.id === mailboxId)) == null ? void 0 : _k.fromName) || void 0,
              onFix: (fix) => {
                if (fix.subject !== void 0) setSubject(fix.subject);
                if (fix.body !== void 0) setBody(fix.body);
              }
            }
          ),
          body.trim() || subject.trim() ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            EmailHtmlPreview,
            {
              title: "How it will look",
              subject,
              fromLabel: ((_l = activeMailboxes.find((m) => m.id === mailboxId)) == null ? void 0 : _l.fromName) || ((_m = activeMailboxes.find((m) => m.id === mailboxId)) == null ? void 0 : _m.email) || "Your brand",
              toLabel: lead.email,
              body,
              minHeight: 240,
              defaultOpen: false
            }
          ) : null,
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap gap-2 pt-1", children: [
            !subject.trim() && !body.trim() ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                disabled: busy,
                onClick: () => void fillFromBrandKit(),
                className: "h-10 rounded-md border border-[var(--outbound-line,#e5e7eb)] px-4 text-sm font-medium",
                title: "Only when the draft is empty. Campaign sequences use Load cold starter.",
                children: "Fill from brand kit"
              }
            ) : null,
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "self-center text-xs text-[#5A6070]", children: "Path: campaign draft or template \u2192 edit \u2192 Send" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                disabled: busy || !!pending || !mailboxId || !subject.trim() || !body.trim(),
                onClick: queueEmail,
                className: "h-10 rounded-md bg-teal-700 px-4 text-sm font-semibold text-white disabled:opacity-50",
                children: "Send email & next (Cmd+Enter)"
              }
            )
          ] })
        ] }) : null,
        panel === "call" && lead ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-col gap-3 flex-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "rounded-lg bg-[#F8F9FA] p-3 text-sm space-y-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "font-semibold", children: lead.phone || "No phone on this lead" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: `flex flex-wrap items-center gap-1.5 ${callable ? "text-teal-800" : "text-amber-800"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
                "Local ",
                formatLocalClock(now, lead.timezone)
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CallHoursBadge, { optimal: callable })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "text-[#5A6070]", children: "Staff click-to-call on this device. No auto-dial." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              disabled: !lead.phone || !callable || busy,
              onClick: initiateCall,
              className: "h-12 rounded-lg bg-emerald-600 text-white text-base font-semibold disabled:opacity-40 disabled:bg-gray-400",
              children: "Call from this device"
            }
          ),
          (callLive || notes) && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "text-xs font-semibold text-[#5A6070] flex-1 flex flex-col", children: [
            "Live call notes",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "textarea",
              {
                ref: notesRef,
                className: "mt-1 w-full flex-1 min-h-[8.75rem] rounded-lg border border-[var(--outbound-line,#e5e7eb)] px-3 py-2 text-sm",
                value: notes,
                onChange: (e) => setNotes(e.target.value),
                placeholder: "What they said\u2026"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "grid grid-cols-2 gap-2", children: OUTBOUND_CALL_OUTCOMES.map((outcome) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              disabled: busy || !!pending,
              onClick: () => queueCall(outcome),
              className: "h-12 rounded-lg border border-[var(--outbound-line,#e5e7eb)] bg-white px-2 text-sm font-semibold text-[#1A1A1A] hover:bg-[#F0F2F5] disabled:opacity-50",
              children: OUTBOUND_CALL_OUTCOME_LABELS[outcome]
            },
            outcome
          )) })
        ] }) : null,
        !lead ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "text-sm text-[#5A6070]", children: "Load a queue to execute." }) : null
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ShortcutLegend, {}),
    pending && undoLeft > 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(UndoToast, { secondsLeft: undoLeft, onUndo: undo, onDone: () => void 0 }) : null
  ] });
}

// src/sent.tsx
var import_react5 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
var SOURCES = [
  ["", "All sources"],
  ["focus", "Focus"],
  ["campaign", "Campaign"],
  ["crm_drip", "CRM drip"],
  ["manual_gmail", "Manual Gmail"]
];
var STATUSES = [
  ["", "All statuses"],
  ["sent", "Sent"],
  ["failed", "Failed"],
  ["bounced", "Bounced"],
  ["replied", "Replied"],
  ["unsubscribed", "Unsubscribed"]
];
function todayEt() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(/* @__PURE__ */ new Date());
}
function whenEt(iso) {
  const d2 = new Date(iso);
  if (Number.isNaN(d2.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(d2);
}
function sourceLabel(source, stepIndex) {
  if (source === "focus") return "Focus";
  if (source === "campaign") return `Campaign step ${stepIndex + 1}`;
  if (source === "crm_drip") return "CRM drip";
  if (source === "manual_gmail") return "Manual Gmail";
  return source || "Sent";
}
function statusLabel(status, reason) {
  if (status === "failed") return reason ? `Failed: ${reason}` : "Failed";
  if (status === "bounced") return "Bounced";
  if (status === "replied") return "Replied";
  if (status === "unsubscribed") return "Unsubscribed";
  return "Sent";
}
function sentSubject(subject, status) {
  const text = subject.trim();
  if (text) return { text, muted: false };
  if (status === "failed") return { text: "Not sent", muted: true };
  return { text: "(no subject)", muted: false };
}
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function SentTab({ api }) {
  const [date, setDate] = (0, import_react5.useState)(todayEt);
  const [source, setSource] = (0, import_react5.useState)("");
  const [status, setStatus] = (0, import_react5.useState)("");
  const [q, setQ] = (0, import_react5.useState)("");
  const [rows, setRows] = (0, import_react5.useState)([]);
  const [mailboxes, setMailboxes] = (0, import_react5.useState)([]);
  const [failedToday, setFailedToday] = (0, import_react5.useState)(0);
  const [open2, setOpen] = (0, import_react5.useState)(null);
  const [error, setError] = (0, import_react5.useState)("");
  const [loading, setLoading] = (0, import_react5.useState)(true);
  const [loadedOnce, setLoadedOnce] = (0, import_react5.useState)(false);
  const load = (0, import_react5.useCallback)(async () => {
    var _a, _b, _c;
    setLoading(true);
    setError("");
    const params = new URLSearchParams({ view: "sent", date, source, status, q });
    let last = "Could not load sent mail.";
    try {
      for (let attempt = 0; attempt < 3; attempt++) {
        const ctrl = new AbortController();
        const timer = window.setTimeout(() => ctrl.abort(), 2e4);
        try {
          const r = await api.get(`?${params.toString()}`, { signal: ctrl.signal });
          const d2 = await r.json().catch(() => ({}));
          if (!r.ok && (r.status >= 500 || r.status === 408 || r.status === 429)) {
            last = d2.error || "Could not load sent mail.";
            if (attempt < 2) {
              await wait(400 * 2 ** attempt);
              continue;
            }
            setError(last);
            return;
          }
          if (!r.ok) {
            setError(d2.error || "Could not load sent mail.");
            setRows([]);
            return;
          }
          setRows((_a = d2.rows) != null ? _a : []);
          setMailboxes((_b = d2.mailboxes) != null ? _b : []);
          setFailedToday((_c = d2.failedToday) != null ? _c : 0);
          setError("");
          return;
        } catch (err) {
          const aborted = err instanceof Error && err.name === "AbortError";
          last = aborted ? "Could not load sent mail." : err instanceof Error ? err.message : "Could not load sent mail.";
          if (attempt < 2) await wait(400 * 2 ** attempt);
        } finally {
          window.clearTimeout(timer);
        }
      }
      setError(last);
    } finally {
      setLoading(false);
      setLoadedOnce(true);
    }
  }, [api, date, source, status, q]);
  (0, import_react5.useEffect)(() => {
    const t2 = window.setTimeout(() => void load(), q ? 250 : 0);
    return () => window.clearTimeout(t2);
  }, [load, q]);
  async function openRow(id) {
    setError("");
    const r = await api.get(`?view=sent&id=${encodeURIComponent(id)}`);
    const d2 = await r.json().catch(() => ({}));
    if (!r.ok || !d2.item) {
      setError(d2.error || "Could not open that message.");
      return;
    }
    setOpen(d2.item);
  }
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "space-y-3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white p-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-sm font-semibold text-[#1A1A1A]", children: "Today (ET)" }),
      !loadedOnce || loading && mailboxes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "mt-1 text-sm text-[#5A6070]", children: "Loading mailbox." }) : mailboxes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "mt-1 text-sm text-[#5A6070]", children: [
        "No mailbox yet. Focus targets up to ",
        OUTBOUND_FOCUS_EMAIL_TARGET,
        " emails a day (mailbox hard cap",
        " ",
        OUTBOUND_BRAND_DAILY_CAP,
        ") once one is connected."
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ul", { className: "mt-1 space-y-1", children: mailboxes.map((m) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { className: "text-sm text-[#1A1A1A]", children: [
        m.sentToday,
        " sent today \xB7 focus ",
        OUTBOUND_FOCUS_EMAIL_TARGET,
        " \xB7 cap",
        " ",
        m.cap > 0 ? m.cap : OUTBOUND_BRAND_DAILY_CAP,
        " from ",
        m.email
      ] }, m.email)) }),
      failedToday > 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "mt-2 text-sm text-amber-900", children: [
        failedToday,
        " failed today. The reason is on the row."
      ] }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "text-xs font-semibold text-[#5A6070]", children: [
        "Date",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "input",
          {
            type: "date",
            value: date,
            onChange: (e) => setDate(e.target.value),
            className: "mt-1 block rounded-md border border-[var(--outbound-line,#e5e7eb)] bg-white px-2 py-1.5 text-sm text-[#1A1A1A]"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "text-xs font-semibold text-[#5A6070]", children: [
        "Source",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "select",
          {
            value: source,
            onChange: (e) => setSource(e.target.value),
            className: "mt-1 block rounded-md border border-[var(--outbound-line,#e5e7eb)] bg-white px-2 py-1.5 text-sm text-[#1A1A1A]",
            children: SOURCES.map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: id, children: label }, id || "all"))
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "text-xs font-semibold text-[#5A6070]", children: [
        "Status",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "select",
          {
            value: status,
            onChange: (e) => setStatus(e.target.value),
            className: "mt-1 block rounded-md border border-[var(--outbound-line,#e5e7eb)] bg-white px-2 py-1.5 text-sm text-[#1A1A1A]",
            children: STATUSES.map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: id, children: label }, id || "all"))
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "min-w-[13.75rem] flex-1 text-xs font-semibold text-[#5A6070]", children: [
        "Search email or company",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "input",
          {
            value: q,
            onChange: (e) => setQ(e.target.value),
            placeholder: "name@school.org or PTA",
            className: "mt-1 block w-full rounded-md border border-[var(--outbound-line,#e5e7eb)] bg-white px-2 py-1.5 text-sm text-[#1A1A1A]"
          }
        )
      ] })
    ] }),
    error ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-sm text-amber-900 whitespace-pre-line", children: error }) : null,
    loading ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-sm text-[#5A6070]", children: "Loading sent mail." }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "grid gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "overflow-x-auto rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("table", { className: "w-full text-left text-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("thead", { className: "border-b border-[var(--outbound-line,#e5e7eb)] text-xs text-[#5A6070]", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { className: "px-3 py-2 font-semibold", children: "When (ET)" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { className: "px-3 py-2 font-semibold", children: "To" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { className: "px-3 py-2 font-semibold", children: "Subject" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { className: "px-3 py-2 font-semibold", children: "Source" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { className: "px-3 py-2 font-semibold", children: "Status" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tbody", { children: [
          rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tr", { className: "border-b border-[var(--outbound-line,#e5e7eb)] last:border-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "px-3 py-2 align-top whitespace-nowrap", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "text-left hover:underline", onClick: () => void openRow(row.id), children: whenEt(row.sentAt) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "px-3 py-2 align-top", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "text-left", onClick: () => void openRow(row.id), children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "block font-medium", children: row.toEmail }),
              row.company ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "block text-xs text-[#5A6070]", children: row.company }) : null
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: `px-3 py-2 align-top ${sentSubject(row.subject, row.status).muted ? "text-[#8A909C]" : ""}`, children: sentSubject(row.subject, row.status).text }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "px-3 py-2 align-top whitespace-nowrap", children: sourceLabel(row.source, row.stepIndex) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "px-3 py-2 align-top", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: row.status === "failed" || row.status === "bounced" ? "text-amber-900" : "", children: statusLabel(row.status, row.reason) }) })
          ] }, row.id)),
          rows.length === 0 && !loading ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { colSpan: 5, className: "px-3 py-6 text-sm text-[#5A6070]", children: "No sent mail for that date." }) }) : null
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white p-4", children: open2 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "space-y-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "text-xs text-[#5A6070]", children: [
          whenEt(open2.sentAt),
          " ET"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: `text-base font-semibold ${sentSubject(open2.subject, open2.status).muted ? "text-[#8A909C]" : "text-[#1A1A1A]"}`, children: sentSubject(open2.subject, open2.status).text }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "text-sm", children: [
          open2.toEmail,
          open2.company ? ` \xB7 ${open2.company}` : ""
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "text-xs text-[#5A6070]", children: [
          sourceLabel(open2.source, open2.stepIndex),
          " \xB7 ",
          statusLabel(open2.status, open2.reason)
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("pre", { className: "whitespace-pre-line rounded-lg bg-[#F7F8FA] p-3 text-sm text-[#1A1A1A]", children: open2.body || "(no body)" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-xs font-semibold text-[#5A6070]", children: "Lead timeline" }),
          open2.timeline.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "mt-1 text-sm text-[#5A6070]", children: "No lead on file for this address." }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ul", { className: "mt-2 space-y-2", children: open2.timeline.map((ev) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { className: "text-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-xs text-[#5A6070]", children: whenEt(ev.at) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "mt-0.5 block", children: [
              ev.kind,
              ev.outcome ? `: ${ev.outcome}` : "",
              ev.subject ? ` \xB7 ${ev.subject}` : ""
            ] }),
            ev.notes ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "block whitespace-pre-line text-xs text-[#5A6070]", children: ev.notes }) : null
          ] }, ev.id)) })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-sm text-[#5A6070]", children: "Select a row to read the message and the lead timeline." }) })
    ] })
  ] });
}

// src/in-page-dialog.ts
function open(kind, message, opts) {
  if (typeof document === "undefined" || !document.body) return Promise.resolve(null);
  return new Promise((resolve) => {
    var _a, _b, _c, _d;
    const prevFocus = document.activeElement;
    const overlay = document.createElement("div");
    overlay.setAttribute("data-inpage-dialog", kind);
    overlay.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.45)";
    const panel = document.createElement("div");
    panel.setAttribute("role", kind === "alert" ? "alertdialog" : "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.style.cssText = "width:100%;max-width:28rem;border-radius:12px;background:#fff;color:#1a1a1a;box-shadow:0 20px 50px rgba(0,0,0,.25);padding:20px;font:.875rem/1.5 system-ui,-apple-system,sans-serif";
    if (opts.title) {
      const h = document.createElement("p");
      h.textContent = opts.title;
      h.style.cssText = "margin:0 0 6px;font-weight:700;font-size:.9375rem";
      panel.appendChild(h);
    }
    const p = document.createElement("p");
    p.setAttribute("data-inpage-message", "");
    p.textContent = message;
    p.style.cssText = "margin:0 0 14px;white-space:pre-line";
    panel.appendChild(p);
    let input2 = null;
    if (kind === "prompt") {
      input2 = document.createElement(opts.multiline ? "textarea" : "input");
      input2.value = (_a = opts.defaultValue) != null ? _a : "";
      if (opts.placeholder) input2.placeholder = opts.placeholder;
      input2.setAttribute("data-inpage-input", "");
      input2.style.cssText = "box-sizing:border-box;width:100%;margin:0 0 14px;padding:8px 10px;border:1px solid #d1d5db;border-radius:8px;font:inherit";
      panel.appendChild(input2);
    }
    const row = document.createElement("div");
    row.style.cssText = "display:flex;justify-content:flex-end;gap:8px";
    const btn = (label, primary) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.style.cssText = primary ? `padding:7px 14px;border-radius:8px;border:0;font:inherit;font-weight:600;color:#fff;cursor:pointer;background:${opts.danger ? "#b91c1c" : "var(--mail-accent,var(--social-accent,#0f172a))"}` : "padding:7px 14px;border-radius:8px;border:1px solid #d1d5db;background:#fff;font:inherit;font-weight:600;cursor:pointer";
      return b;
    };
    const cancel = kind === "alert" ? null : btn((_b = opts.cancelLabel) != null ? _b : "Cancel", false);
    const ok = btn((_c = opts.confirmLabel) != null ? _c : kind === "alert" ? "OK" : "Confirm", true);
    if (cancel) {
      cancel.setAttribute("data-inpage-cancel", "");
      row.appendChild(cancel);
    }
    ok.setAttribute("data-inpage-confirm", "");
    row.appendChild(ok);
    panel.appendChild(row);
    overlay.appendChild(panel);
    const min = (_d = opts.minLength) != null ? _d : 0;
    const sync = () => {
      if (input2) ok.disabled = input2.value.trim().length < min;
      ok.style.opacity = ok.disabled ? ".5" : "1";
    };
    sync();
    let done = false;
    const finish = (value) => {
      var _a2;
      if (done) return;
      done = true;
      document.removeEventListener("keydown", onKey, true);
      overlay.remove();
      (_a2 = prevFocus == null ? void 0 : prevFocus.focus) == null ? void 0 : _a2.call(prevFocus);
      resolve(value);
    };
    const accept = () => {
      if (ok.disabled) return;
      finish(kind === "prompt" ? input2.value : "ok");
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        finish(kind === "alert" ? "ok" : null);
      } else if (e.key === "Enter" && !(input2 instanceof HTMLTextAreaElement && !e.metaKey && !e.ctrlKey)) {
        e.preventDefault();
        accept();
      }
    };
    input2 == null ? void 0 : input2.addEventListener("input", sync);
    ok.addEventListener("click", accept);
    cancel == null ? void 0 : cancel.addEventListener("click", () => finish(null));
    overlay.addEventListener("mousedown", (e) => {
      if (e.target === overlay && kind !== "alert") finish(null);
    });
    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(overlay);
    (input2 != null ? input2 : ok).focus();
  });
}
async function confirmInPage(message, opts = {}) {
  return await open("confirm", message, opts) !== null;
}
function promptInPage(message, opts = {}) {
  return open("prompt", message, opts);
}

// src/from-name.ts
var OUTBOUND_FROM_NAME_MAX = 120;
function validateOutboundFromName(raw) {
  const value = String(raw != null ? raw : "").replace(/\s+/g, " ").trim();
  if (value.length > OUTBOUND_FROM_NAME_MAX) {
    return { ok: false, error: `From name must be ${OUTBOUND_FROM_NAME_MAX} characters or fewer.` };
  }
  if (value.includes("@") || /https?:\/\//i.test(value)) {
    return { ok: false, error: "From name must be a person or brand name, not an email address or URL." };
  }
  if (value && !/[\p{L}]/u.test(value)) {
    return { ok: false, error: "From name must include a letter." };
  }
  return { ok: true, value };
}
function outboundFromDisplayName(fromName, senderCompany) {
  const parsed = validateOutboundFromName(fromName);
  if (parsed.ok && parsed.value) return parsed.value;
  return String(senderCompany || "").replace(/\s+/g, " ").trim();
}
function mailboxFromNameSaveBody(mailboxId, fromName) {
  const parsed = validateOutboundFromName(fromName);
  if (!parsed.ok) return parsed;
  return {
    ok: true,
    value: parsed.value,
    body: {
      action: "updateMailbox",
      mailboxId,
      fromName: parsed.value,
      reason: "Updated From name"
    }
  };
}

// src/staff.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function clientFor(endpoint, fetcher) {
  const root = endpoint.replace(/\/$/, "");
  return {
    get(path, init) {
      return fetcher(`${root}${path}`, init);
    },
    async post(path, body) {
      const r = await fetcher(`${root}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const d2 = await r.json().catch(() => ({}));
      if (!r.ok) {
        const problems = Array.isArray(d2.problems) ? `
${d2.problems.join("\n")}` : "";
        const err = new Error(`${d2.error || "Request failed"}${problems}`);
        if (d2.action === "skip") err.action = "skip";
        throw err;
      }
      return d2;
    }
  };
}
function Button(_a) {
  var _b = _a, {
    variant,
    size,
    type = "button"
  } = _b, props = __objRest(_b, [
    "variant",
    "size",
    "type"
  ]);
  const outline = variant === "outline";
  const sm = size === "sm";
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    "button",
    __spreadValues({
      type,
      className: `inline-flex items-center justify-center rounded-md text-sm font-medium disabled:opacity-50 ${sm ? "h-9 px-3" : "h-10 px-4"} ${outline ? "border border-[var(--outbound-line,#e5e7eb)] bg-white" : "bg-[var(--outbound-accent,#111827)] text-white"}`
    }, props)
  );
}
function pct(n) {
  return `${(Number.isFinite(n) ? n : 0).toFixed(1)}%`;
}
function rateWithCount(rate, count) {
  return `${pct(rate)} (${count})`;
}
function StepMetricsPanel({ stats, expanded, onToggle }) {
  var _a, _b, _c;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-2 rounded-lg border border-[var(--outbound-line,#e5e7eb)] bg-[#FBF9F1] px-3 py-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#1A1A1A]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "font-semibold", children: "Sent" }),
        " ",
        stats.sent
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "font-semibold", children: "Open" }),
        " ",
        rateWithCount(stats.openRate, stats.opened)
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "font-semibold", children: "CTR" }),
        " ",
        rateWithCount((_a = stats.uniqueClickRate) != null ? _a : stats.clickRate, (_b = stats.uniqueClicks) != null ? _b : stats.clicked)
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "font-semibold", children: "Unsub" }),
        " ",
        stats.unsubscribed
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "font-semibold", children: "Bounce" }),
        " ",
        stats.bounced
      ] })
    ] }),
    (((_c = stats.linkClicks) == null ? void 0 : _c.length) || 0) > 0 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "text-xs font-bold underline", onClick: onToggle, children: expanded ? "Hide link performance" : "Link performance" }),
      expanded ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("ul", { className: "mt-1 space-y-0.5 text-xs text-[#5A6070]", children: stats.linkClicks.map((lc) => {
        var _a2;
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("li", { className: "truncate", children: [
          lc.count,
          " clicks \xB7 ",
          pct((_a2 = lc.uniqueCtr) != null ? _a2 : 0),
          " unique CTR \xB7 ",
          lc.url
        ] }, lc.url);
      }) }) : null
    ] }) : null
  ] });
}
function formatRevenue(raw) {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return (raw == null ? void 0 : raw.trim()) || "\u2014";
  if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `$${Math.round(n / 1e3)}k`;
  return `$${Math.round(n)}`;
}
var FETCH_SOURCES = [
  { id: "youtube", label: "YouTube" },
  { id: "kick", label: "Kick" },
  { id: "twitch", label: "Twitch" }
];
function longFormLabel(p) {
  var _a;
  const v = (((_a = p.fields) == null ? void 0 : _a.long_form) || "").toLowerCase();
  return v === "yes" ? "Yes" : v === "no" ? "No" : "Unknown";
}
function displayEmail(p) {
  if (p.emailStatus === "pending" || /@source\.pending$/i.test(p.email)) return "(email pending)";
  return p.email;
}
function capFor(email, policy) {
  var _a;
  if (!policy) return mailboxCapLimit(email);
  const domain = ((_a = email.split("@")[1]) != null ? _a : "").trim().toLowerCase();
  return policy.brandDomains.includes(domain) ? policy.brandDailyCap : policy.maxPerMailbox;
}
var BASE_TABS = [
  ["focus", "Outbound sequences"],
  ["sent", "Sent"],
  ["campaigns", "Campaigns"],
  ["inbox", "Replies"],
  ["review", "Review"],
  ["prospects", "Prospects"],
  ["partners", "Partners"],
  ["mailboxes", "Mailboxes"],
  ["settings", "Settings"]
];
function tabFromUrl() {
  const t2 = new URLSearchParams(window.location.search).get("tab");
  return BASE_TABS.some(([id]) => id === t2) ? t2 : null;
}
function listFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get("list") || "").trim();
  const filterParam = (params.get("creatorFilter") || "").trim();
  const lower = raw.toLowerCase().replace(/_/g, "-");
  if (lower === "creator-leads" || lower === "creatorleads") {
    return { list: "AF-pool", creatorFilter: "discord_no_email" };
  }
  if (lower === "af-pool" || raw === "AF-pool") {
    return {
      list: "AF-pool",
      creatorFilter: filterParam === "discord_no_email" ? "discord_no_email" : ""
    };
  }
  return {
    list: raw,
    creatorFilter: filterParam === "discord_no_email" ? "discord_no_email" : ""
  };
}
var DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var CLASSES = ["interested", "not_now", "not_interested", "out_of_office", "unsubscribe", "bounce", "reply"];
var CLASS_LABEL = {
  interested: "Interested",
  not_now: "Not now",
  not_interested: "Not interested",
  out_of_office: "Out of office",
  unsubscribe: "Unsubscribe",
  bounce: "Bounce",
  reply: "Reply",
  unread: "Unread"
};
var PRESETS = {
  google: { label: "Google Workspace", smtpHost: "smtp.gmail.com", smtpPort: 465, imapHost: "imap.gmail.com", imapPort: 993 },
  microsoft: { label: "Microsoft 365", smtpHost: "smtp.office365.com", smtpPort: 587, imapHost: "outlook.office365.com", imapPort: 993 },
  zoho: { label: "Zoho", smtpHost: "smtp.zoho.com", smtpPort: 465, imapHost: "imap.zoho.com", imapPort: 993 }
};
var input = "w-full rounded-lg border border-[var(--outbound-line,#e5e7eb)] bg-white px-3 py-2 text-sm";
var card = "rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white p-4";
async function post(api, path, body) {
  return api.post(path, body);
}
function newStepId() {
  return `stp_${Math.random().toString(36).slice(2, 10)}`;
}
var DEFAULT_INTRO = `Send from your own brand mailbox. Keep volume low.
Focus targets up to ${OUTBOUND_FOCUS_EMAIL_TARGET} emails a day (mailbox hard cap ${OUTBOUND_BRAND_DAILY_CAP}). Plain text, trusted lists only.
Sequences ramp new mailboxes slowly and stop when someone replies.
Every email carries your postal address and a one-click unsubscribe.`;
var DEFAULT_MAILBOX = `Use your own brand mailbox, for example robert@ on the brand domain.
Its domain needs SPF, DKIM, and DMARC. Campaigns will not start until all three pass.
Turn on 2-step verification and create an app password for it.
We check the SMTP login before saving. The password is stored encrypted.`;
function OutboundStaff({
  endpoint,
  fetcher = fetch,
  intro = DEFAULT_INTRO,
  databaseLabel = "Pavilion database",
  mailboxHint = DEFAULT_MAILBOX,
  signaturePlaceholder = "Robert Gregory\nPavilion\nonpavilion.com",
  partnersPanel,
  partnersHref = "/staff/outbound/partnerships"
}) {
  var _a, _b, _c, _d;
  const api = (0, import_react6.useMemo)(() => clientFor(endpoint, fetcher), [endpoint, fetcher]);
  const [tab, setTab] = (0, import_react6.useState)("focus");
  const [data, setData] = (0, import_react6.useState)(null);
  const [status, setStatus] = (0, import_react6.useState)("");
  const [busy, setBusy] = (0, import_react6.useState)(false);
  const [list, setList] = (0, import_react6.useState)("");
  const [creatorFilter, setCreatorFilter] = (0, import_react6.useState)("");
  const tabs = (0, import_react6.useMemo)(() => [...BASE_TABS], []);
  const load = (0, import_react6.useCallback)(async (listName) => {
    const q = listName ? `?list=${encodeURIComponent(listName)}` : "";
    const r = await api.get(q);
    const d2 = await r.json();
    if (!r.ok) throw new Error(d2.error || "Could not load Outbound");
    setData(d2);
  }, [api]);
  (0, import_react6.useEffect)(() => {
    const fromUrl = tabFromUrl();
    if (fromUrl) setTab(fromUrl);
    const deep = listFromUrl();
    const onProspects = (fromUrl || "focus") === "prospects";
    if (onProspects && deep.list) setList(deep.list);
    if (onProspects && deep.creatorFilter) setCreatorFilter(deep.creatorFilter);
    if (!onProspects && typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (url.searchParams.has("list") || url.searchParams.has("creatorFilter")) {
        url.searchParams.delete("list");
        url.searchParams.delete("creatorFilter");
        window.history.replaceState({}, "", url.toString());
      }
    }
    void load(onProspects ? deep.list || void 0 : void 0).catch(
      (err) => setStatus(err instanceof Error ? err.message : "Load failed")
    );
  }, [load]);
  async function run(fn) {
    setBusy(true);
    setStatus("");
    try {
      const msg = await fn();
      await load(list || void 0);
      if (msg) setStatus(msg);
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "space-y-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h1", { className: "text-2xl font-bold text-[#1A1A1A]", children: "Outbound sequences" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#5A6070] mt-1 whitespace-pre-line", children: intro })
    ] }),
    status ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-amber-800 whitespace-pre-line", children: status }) : null,
    data && !data.dbReady ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900", children: "Outbound isn't set up yet. Ask an admin." }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex flex-wrap gap-2 border-b border-[var(--outbound-line,#e5e7eb)] pb-2", children: tabs.map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "button",
      {
        type: "button",
        onClick: () => {
          if (id === "partners" && !partnersPanel && partnersHref) {
            window.location.href = partnersHref;
            return;
          }
          setTab(id);
          if (id !== "prospects") {
            setList("");
            setCreatorFilter("");
          }
          const url = new URL(window.location.href);
          url.searchParams.set("tab", id);
          if (id !== "prospects") {
            url.searchParams.delete("list");
            url.searchParams.delete("creatorFilter");
          }
          window.history.replaceState({}, "", url.toString());
        },
        "aria-pressed": tab === id,
        className: `rounded-lg px-3 py-1.5 text-xs font-semibold ${tab === id ? "bg-[var(--outbound-accent,#111827)] text-white" : "text-[#1A1A1A] hover:bg-[#F0F2F5]"}`,
        children: label
      },
      id
    )) }),
    tab === "partners" ? partnersPanel ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "pt-2", children: partnersPanel }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: `${card} space-y-3`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#5A6070] whitespace-pre-line", children: "Partner Discovery and Outreach lives on its own desk under Outbound. Track prospects, launch outreach templates, and convert them into Partnerships and Affiliates." }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "a",
        {
          href: partnersHref,
          className: "inline-flex rounded-md bg-[var(--outbound-accent,#111827)] px-4 py-2 text-sm font-semibold text-white",
          children: "Open Partner Discovery"
        }
      )
    ] }) : null,
    !data && tab !== "partners" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: `${card} text-sm text-[#5A6070]`, children: "Loading Outbound\u2026" }) : null,
    data && !data.dbReady && tab !== "partners" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: `${card} text-sm text-[#5A6070]`, children: "Outbound needs the database before this tab can load." }) : null,
    (data == null ? void 0 : data.dbReady) && tab === "sent" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(SentTab, { api }) : null,
    (data == null ? void 0 : data.dbReady) && tab === "focus" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      FocusMode,
      {
        api,
        workspaceId: data.workspaceId,
        preflightBrand: data.preflightBrand,
        mailboxes: ((_a = data.mailboxes) != null ? _a : []).map((m) => ({
          id: m.id,
          email: m.email,
          fromName: m.fromName,
          status: m.status
        })),
        lists: (_b = data.lists) != null ? _b : [],
        poolNow: typeof data.poolNow === "number" ? data.poolNow : null,
        valueProp: (_d = (_c = data.settings) == null ? void 0 : _c.valueProp) != null ? _d : "",
        onStatus: setStatus
      }
    ) : null,
    (data == null ? void 0 : data.dbReady) && tab === "campaigns" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(CampaignsTab, { api, data, busy, run, mailboxHint }) : null,
    (data == null ? void 0 : data.dbReady) && tab === "prospects" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      ProspectsTab,
      {
        api,
        data,
        busy,
        run,
        mailboxHint,
        list,
        creatorFilter,
        setCreatorFilter,
        openList: (name) => {
          setList(name);
          void load(name).catch(() => null);
        }
      }
    ) : null,
    (data == null ? void 0 : data.dbReady) && tab === "inbox" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(InboxTab, { api, setStatus }) : null,
    (data == null ? void 0 : data.dbReady) && tab === "review" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ReviewTab, { api, setStatus }) : null,
    (data == null ? void 0 : data.dbReady) && tab === "mailboxes" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      MailboxesTab,
      {
        api,
        data,
        busy,
        run,
        mailboxHint,
        signaturePlaceholder
      }
    ) : null,
    (data == null ? void 0 : data.dbReady) && tab === "settings" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(SettingsTab, { api, data, busy, run, mailboxHint }) : null
  ] });
}
function SettingsTab({ api, data, busy, run }) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
  const [senderCompany, setSenderCompany] = (0, import_react6.useState)((_b = (_a = data.settings) == null ? void 0 : _a.senderCompany) != null ? _b : "");
  const [postalAddress, setPostalAddress] = (0, import_react6.useState)((_d = (_c = data.settings) == null ? void 0 : _c.postalAddress) != null ? _d : "");
  const [valueProp, setValueProp] = (0, import_react6.useState)((_f = (_e = data.settings) == null ? void 0 : _e.valueProp) != null ? _f : "");
  const settingsBrand = resolveOutboundBrand(data.workspaceId || "");
  const settingsVelocity = focusVelocityDefaults(settingsBrand);
  const [focusEmailTarget, setFocusEmailTarget] = (0, import_react6.useState)(
    String((_h = (_g = data.settings) == null ? void 0 : _g.focusEmailTarget) != null ? _h : settingsVelocity.emailsPerDay)
  );
  const [focusCallTarget, setFocusCallTarget] = (0, import_react6.useState)(
    String((_j = (_i = data.settings) == null ? void 0 : _i.focusCallTarget) != null ? _j : settingsVelocity.callsPerDay)
  );
  const domains = [...new Set(((_k = data.mailboxes) != null ? _k : []).map((m) => (m.email.split("@")[1] || "").trim().toLowerCase()).filter(Boolean))];
  const [hosts, setHosts] = (0, import_react6.useState)(() => {
    var _a2, _b2, _c2;
    const seed = {};
    for (const domain of domains) seed[domain] = ((_c2 = (_b2 = (_a2 = data.settings) == null ? void 0 : _a2.trackingChecks) == null ? void 0 : _b2[domain]) == null ? void 0 : _c2.host) || "";
    return seed;
  });
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: `${card} space-y-3 max-w-xl`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#1A1A1A]", children: ((_l = data.usage) == null ? void 0 : _l.fillLine) || "Fill 0 of 500 this month" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#1A1A1A]", children: ((_m = data.usage) == null ? void 0 : _m.placesLine) || "Places is off. Cap 0." }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm font-medium", children: "Tracking hosts" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#5A6070]", children: "Each sending domain needs its own tracking subdomain. A live send waits for a passed CNAME or A check." }),
      domains.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#5A6070]", children: "Add a mailbox to set a tracking host." }) : null,
      domains.map((domain) => {
        var _a2, _b2, _c2;
        const check = (_b2 = (_a2 = data.settings) == null ? void 0 : _a2.trackingChecks) == null ? void 0 : _b2[domain];
        const status = !(check == null ? void 0 : check.host) ? "No tracking host yet." : check.ok ? `Passed ${check.record} check for ${check.host}.` : `No passed check for ${check.host} yet. Use Check DNS on the mailbox.`;
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "block text-sm font-medium", children: [
            domain,
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "input",
              {
                className: input,
                value: (_c2 = hosts[domain]) != null ? _c2 : "",
                placeholder: `track.${domain}`,
                onChange: (e) => setHosts((prev) => __spreadProps(__spreadValues({}, prev), { [domain]: e.target.value }))
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-[#5A6070]", children: status }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              disabled: busy,
              onClick: () => void run(async () => {
                await post(api, "", { action: "saveTrackingHost", domain, host: hosts[domain] || "" });
                return "Tracking host saved. Check DNS on the mailbox to record the result.";
              }),
              children: "Save tracking host"
            }
          )
        ] }, domain);
      })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#5A6070] whitespace-pre-line", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { title: "Required by US and Canadian anti-spam law.", children: "Every email must show your company name and mailing address. Campaigns can't start until both are filled in." }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "block text-sm font-medium", children: [
      "Sender company",
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "input",
        {
          className: input,
          value: senderCompany,
          onChange: (e) => setSenderCompany(e.target.value),
          placeholder: "Pavilion"
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "block text-sm font-medium", children: [
      "Postal address",
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("textarea", { className: input, rows: 3, value: postalAddress, onChange: (e) => setPostalAddress(e.target.value) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "block text-sm font-medium", children: [
      "Focus value prop",
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "textarea",
        {
          className: input,
          rows: 3,
          value: valueProp,
          onChange: (e) => setValueProp(e.target.value),
          placeholder: "One or two sentences the rep sees while drafting."
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "block text-sm font-medium", children: [
        "Daily email target",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "input",
          {
            className: input,
            type: "number",
            min: 1,
            max: 200,
            value: focusEmailTarget,
            onChange: (e) => setFocusEmailTarget(e.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "block text-sm font-medium", children: [
        "Daily call target",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "input",
          {
            className: input,
            type: "number",
            min: 1,
            max: 200,
            value: focusCallTarget,
            onChange: (e) => setFocusCallTarget(e.target.value)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      Button,
      {
        type: "button",
        size: "sm",
        disabled: busy,
        onClick: () => void run(async () => {
          await post(api, "", {
            action: "saveSettings",
            senderCompany,
            postalAddress,
            valueProp,
            focusEmailTarget: Number(focusEmailTarget) || settingsVelocity.emailsPerDay,
            focusCallTarget: Number(focusCallTarget) || settingsVelocity.callsPerDay
          });
          return "Settings saved.";
        }),
        children: "Save settings"
      }
    )
  ] });
}
function MailboxesTab({
  api,
  data,
  busy,
  run,
  mailboxHint,
  signaturePlaceholder = "Robert Gregory\nPavilion\nonpavilion.com"
}) {
  var _a;
  const [form, setForm] = (0, import_react6.useState)({
    email: "",
    fromName: "",
    username: "",
    password: "",
    smtpHost: PRESETS.google.smtpHost,
    smtpPort: PRESETS.google.smtpPort,
    imapHost: PRESETS.google.imapHost,
    imapPort: PRESETS.google.imapPort,
    dailyCap: 50,
    signature: ""
  });
  const [dns, setDns] = (0, import_react6.useState)({});
  const [testTo, setTestTo] = (0, import_react6.useState)("");
  const [sigDraft, setSigDraft] = (0, import_react6.useState)({});
  const [fromNameDraft, setFromNameDraft] = (0, import_react6.useState)({});
  const set = (k, v) => setForm((f) => __spreadProps(__spreadValues({}, f), { [k]: v }));
  const mailboxes = (_a = data.mailboxes) != null ? _a : [];
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("ul", { className: "rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white divide-y divide-[var(--outbound-line,#e5e7eb)]", children: [
      mailboxes.map((m) => {
        var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j;
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("li", { className: "p-3 space-y-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm font-semibold", children: m.fromName ? `${m.fromName} <${m.email}>` : m.email }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "text-xs text-[#5A6070]", children: [
                m.sentToday,
                " sent today \xB7 focus ",
                OUTBOUND_FOCUS_EMAIL_TARGET,
                " \xB7 cap",
                " ",
                Math.min(m.dailyCap, m.capLimit, OUTBOUND_BRAND_DAILY_CAP),
                ".",
                !m.imapHost ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "span",
                  {
                    className: "ml-2 inline-flex rounded bg-amber-100 px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-900",
                    title: "IMAP is not connected, so replies will not sync into Outbound.",
                    children: "Replies aren't connected"
                  }
                ) : null
              ] }),
              m.lastError ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-red-700", children: m.lastError }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                Button,
                {
                  type: "button",
                  size: "sm",
                  variant: "outline",
                  disabled: busy,
                  onClick: () => void run(async () => {
                    const d2 = await post(api, "", { action: "checkDns", mailboxId: m.id });
                    setDns((x) => __spreadProps(__spreadValues({}, x), { [m.id]: d2.checks }));
                  }),
                  children: "Check DNS"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                Button,
                {
                  type: "button",
                  size: "sm",
                  variant: "outline",
                  disabled: busy || !testTo,
                  onClick: () => void run(async () => {
                    await post(api, "", { action: "testSend", mailboxId: m.id, to: testTo });
                    return `Test sent from ${m.email} to ${testTo}.`;
                  }),
                  children: "Send test"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                Button,
                {
                  type: "button",
                  size: "sm",
                  variant: "outline",
                  disabled: busy,
                  onClick: async () => {
                    const pausing = m.status !== "paused";
                    const reason = pausing && typeof window !== "undefined" ? await promptInPage("Why pause this mailbox? (optional, shown on Staff)", { defaultValue: "" }) : "";
                    if (pausing && reason === null) return;
                    void run(async () => {
                      await post(api, "", { action: "updateMailbox", mailboxId: m.id, status: pausing ? "paused" : "active", reason: reason || "" });
                    });
                  },
                  children: m.status === "paused" ? "Resume" : m.status === "error" ? "Retry" : "Pause"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                Button,
                {
                  type: "button",
                  size: "sm",
                  variant: "outline",
                  disabled: busy,
                  onClick: async () => {
                    if (!await confirmInPage(`Remove ${m.email}?`)) return;
                    void run(async () => {
                      await post(api, "", { action: "removeMailbox", mailboxId: m.id });
                    });
                  },
                  children: "Remove"
                }
              )
            ] })
          ] }),
          dns[m.id] ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("ul", { className: "text-xs space-y-1", children: dns[m.id].map((c) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("li", { className: c.ok ? "text-emerald-700" : "text-red-700", children: [
            c.ok ? "OK" : "Fix",
            " ",
            c.check.toUpperCase(),
            ": ",
            c.detail
          ] }, c.check)) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "block text-sm font-medium", children: [
            "From name",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "input",
              {
                className: input,
                value: (_b = (_a2 = fromNameDraft[m.id]) != null ? _a2 : m.fromName) != null ? _b : "",
                onChange: (e) => setFromNameDraft((d2) => __spreadProps(__spreadValues({}, d2), { [m.id]: e.target.value })),
                placeholder: "Rob Gregory",
                autoComplete: "name",
                maxLength: 120
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-[#5A6070]", children: "The name on the From line. If this is blank, sends fall back to Sender company (the legal name in the footer). Sender company is not changed here." }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              disabled: busy || ((_d = (_c = fromNameDraft[m.id]) != null ? _c : m.fromName) != null ? _d : "") === ((_e = m.fromName) != null ? _e : ""),
              onClick: () => void run(async () => {
                var _a3, _b2;
                const saved = mailboxFromNameSaveBody(m.id, (_b2 = (_a3 = fromNameDraft[m.id]) != null ? _a3 : m.fromName) != null ? _b2 : "");
                if (!saved.ok) throw new Error(saved.error);
                await post(api, "", saved.body);
                return saved.value ? `From name saved as ${saved.value}.` : "From name cleared. Sends will use Sender company on the From line.";
              }),
              children: "Save From name"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "block text-sm font-medium", children: [
            "Signature",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "textarea",
              {
                className: input,
                rows: 3,
                value: (_g = (_f = sigDraft[m.id]) != null ? _f : m.signature) != null ? _g : "",
                onChange: (e) => setSigDraft((d2) => __spreadProps(__spreadValues({}, d2), { [m.id]: e.target.value })),
                placeholder: signaturePlaceholder
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-[#5A6070]", children: "Plain text only. Do not paste a Gmail signature with Company logo or Mission Statement placeholders. Also clear any Google Workspace append-footer on this mailbox, or prospects still see those lines after our CAN-SPAM block." }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              disabled: busy || ((_i = (_h = sigDraft[m.id]) != null ? _h : m.signature) != null ? _i : "") === ((_j = m.signature) != null ? _j : ""),
              onClick: () => void run(async () => {
                var _a3, _b2;
                await post(api, "", {
                  action: "updateMailbox",
                  mailboxId: m.id,
                  signature: (_b2 = (_a3 = sigDraft[m.id]) != null ? _a3 : m.signature) != null ? _b2 : ""
                });
                return "Signature saved.";
              }),
              children: "Save signature"
            }
          )
        ] }, m.id);
      }),
      !mailboxes.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("li", { className: "p-3 text-sm text-[#5A6070]", children: "No mailboxes yet." }) : null
    ] }),
    mailboxes.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "block text-sm font-medium max-w-sm", children: [
      "Test address",
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, value: testTo, onChange: (e) => setTestTo(e.target.value), placeholder: "you@example.com" })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: `${card} space-y-3 max-w-2xl`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { className: "text-lg font-semibold", children: "Connect a mailbox" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#5A6070] whitespace-pre-line", children: mailboxHint }),
      data.brandMailbox && !mailboxes.some((m) => m.email === data.brandMailbox) ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rounded-lg border border-emerald-200 bg-emerald-50 p-3 space-y-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-emerald-900 whitespace-pre-line", children: `Use ${data.brandMailbox}. No password needed.` }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          Button,
          {
            type: "button",
            size: "sm",
            disabled: busy,
            onClick: () => void run(async () => {
              await post(api, "", {
                action: "addMailbox",
                useBrandLogin: true,
                fromName: form.fromName,
                signature: form.signature,
                dailyCap: form.dailyCap
              });
              return "Mailbox connected. It starts slow and sends more each day to protect your reputation.";
            }),
            children: busy ? "Checking login\u2026" : `Use ${data.brandMailbox}`
          }
        )
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex flex-wrap gap-2", children: Object.entries(PRESETS).map(([id, p]) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        Button,
        {
          type: "button",
          size: "sm",
          variant: "outline",
          onClick: () => setForm((f) => __spreadProps(__spreadValues({}, f), { smtpHost: p.smtpHost, smtpPort: p.smtpPort, imapHost: p.imapHost, imapPort: p.imapPort })),
          children: p.label
        },
        id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid gap-3 sm:grid-cols-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
          "Email",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, value: form.email, onChange: (e) => set("email", e.target.value) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
          "From name",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, value: form.fromName, onChange: (e) => set("fromName", e.target.value) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
          "Login (if not the email)",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, value: form.username, onChange: (e) => set("username", e.target.value) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
          "App password",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, type: "password", autoComplete: "new-password", value: form.password, onChange: (e) => set("password", e.target.value) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
          `Daily cap (max ${capFor(form.email, data.capPolicy)})`,
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, type: "number", min: 1, max: capFor(form.email, data.capPolicy), value: form.dailyCap, onChange: (e) => set("dailyCap", Number(e.target.value)) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("details", { className: "rounded-lg border border-[var(--outbound-line,#e5e7eb)] bg-[#FAFAF8] p-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("summary", { className: "cursor-pointer text-sm font-medium text-[#1A1A1A]", children: "Advanced settings" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-3 grid gap-3 sm:grid-cols-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
            "SMTP host",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, value: form.smtpHost, onChange: (e) => set("smtpHost", e.target.value) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
            "SMTP port",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, type: "number", value: form.smtpPort, onChange: (e) => set("smtpPort", Number(e.target.value)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
            "IMAP host",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, value: form.imapHost, onChange: (e) => set("imapHost", e.target.value) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
            "IMAP port",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, type: "number", value: form.imapPort, onChange: (e) => set("imapPort", Number(e.target.value)) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "block text-sm font-medium", children: [
        "Signature",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "textarea",
          {
            className: input,
            rows: 3,
            value: form.signature,
            onChange: (e) => set("signature", e.target.value),
            placeholder: signaturePlaceholder
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-[#5A6070]", children: "Plain text only. Skip Gmail company-info placeholders (Company logo, Mission Statement, Phone number | Website)." }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        Button,
        {
          type: "button",
          size: "sm",
          disabled: busy || !form.email || !form.password,
          onClick: () => void run(async () => {
            await post(api, "", __spreadValues({ action: "addMailbox" }, form));
            setForm((f) => __spreadProps(__spreadValues({}, f), { email: "", username: "", password: "" }));
            return "Mailbox connected. It starts slow and sends more each day to protect your reputation.";
          }),
          children: busy ? "Checking login\u2026" : "Connect mailbox"
        }
      )
    ] })
  ] });
}
function ProspectsTab({
  api,
  data,
  busy,
  run,
  list,
  openList,
  creatorFilter = "",
  setCreatorFilter
}) {
  var _a, _b, _c, _d;
  const brand = resolveOutboundBrand(data.workspaceId);
  const poolName = brand ? poolListName(brand) : "pool";
  const outName = brand ? outboundListName(brand) : "outbound";
  const sourceCopy = outboundSourceDeskCopy(brand, poolName);
  const campaigns = (_a = data.campaigns) != null ? _a : [];
  const approvedCampaigns = campaigns.filter((c) => c.settings.copyApproved);
  const [queueCampaignId, setQueueCampaignId] = (0, import_react6.useState)(((_b = approvedCampaigns[0]) == null ? void 0 : _b.id) || ((_c = campaigns[0]) == null ? void 0 : _c.id) || "");
  const [selected, setSelected] = (0, import_react6.useState)(/* @__PURE__ */ new Set());
  const [fetchSource, setFetchSource] = (0, import_react6.useState)("youtube");
  const [poolSort, setPoolSort] = (0, import_react6.useState)("score");
  const [localLinkFilter, setLocalLinkFilter] = (0, import_react6.useState)(creatorFilter);
  const linkFilter = setCreatorFilter ? creatorFilter : localLinkFilter;
  const setLinkFilter = setCreatorFilter != null ? setCreatorFilter : setLocalLinkFilter;
  (0, import_react6.useEffect)(() => {
    if (setCreatorFilter) setLocalLinkFilter(creatorFilter);
  }, [creatorFilter, setCreatorFilter]);
  const [linkRows, setLinkRows] = (0, import_react6.useState)(null);
  const showLongForm = brand === "auraflux";
  const lists = (0, import_react6.useMemo)(() => {
    var _a2;
    const live = (_a2 = data.lists) != null ? _a2 : [];
    if (!brand) return live;
    const byName = new Map(live.map((l) => [l.name, l]));
    for (const intent of OUTBOUND_INTENTS) {
      const name = suggestedListName(brand, intent);
      if (!byName.has(name)) byName.set(name, { name, count: 0, suppressed: 0 });
    }
    if (!byName.has(poolName)) byName.set(poolName, { name: poolName, count: 0, suppressed: 0 });
    if (!byName.has(outName)) byName.set(outName, { name: outName, count: 0, suppressed: 0 });
    return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
  }, [brand, data.lists, outName, poolName]);
  const prospectsRaw = (_d = linkRows != null ? linkRows : data.prospects) != null ? _d : [];
  const prospects = (0, import_react6.useMemo)(() => {
    if (!showLongForm || poolSort === "order") return prospectsRaw;
    const num = (p, key) => {
      var _a2;
      const v = Number(((_a2 = p.fields) == null ? void 0 : _a2[key]) || "");
      return Number.isFinite(v) ? v : -1;
    };
    const copy = [...prospectsRaw];
    copy.sort((a, b) => {
      if (poolSort === "score") return num(b, "value_score") - num(a, "value_score");
      if (poolSort === "subscribers") return num(b, "subscribers") - num(a, "subscribers");
      if (poolSort === "hours") return num(b, "hours_per_week") - num(a, "hours_per_week");
      if (poolSort === "viewers") return num(b, "avg_viewers") - num(a, "avg_viewers");
      if (poolSort === "gifted") return num(b, "gifted_subs_30d") - num(a, "gifted_subs_30d");
      return 0;
    });
    return copy;
  }, [prospectsRaw, poolSort, showLongForm]);
  (0, import_react6.useEffect)(() => {
    if (!showLongForm || linkFilter !== "discord_no_email") {
      setLinkRows(null);
      return;
    }
    let cancel = false;
    void api.get(`?list=${encodeURIComponent(list || poolName)}&creatorFilter=discord_no_email`).then(async (r) => {
      const body = await r.json();
      if (!cancel && r.ok) setLinkRows(body.prospects || []);
    }).catch(() => {
      if (!cancel) setLinkRows([]);
    });
    return () => {
      cancel = true;
    };
  }, [api, linkFilter, list, poolName, showLongForm]);
  (0, import_react6.useEffect)(() => {
    setSelected(/* @__PURE__ */ new Set());
  }, [list]);
  (0, import_react6.useEffect)(() => {
    var _a2;
    if (!queueCampaignId && ((_a2 = approvedCampaigns[0]) == null ? void 0 : _a2.id)) setQueueCampaignId(approvedCampaigns[0].id);
  }, [approvedCampaigns, queueCampaignId]);
  const toggle = (id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const toggleAll = () => {
    if (selected.size === prospects.length) setSelected(/* @__PURE__ */ new Set());
    else setSelected(new Set(prospects.map((p) => p.id)));
  };
  const bumpSort = (id, delta) => void run(async () => {
    var _a2;
    const row = prospects.find((p) => p.id === id);
    if (!row) return "Prospect not found.";
    const current = (_a2 = row.sortKey) != null ? _a2 : prospects.findIndex((p) => p.id === id);
    const next = Math.max(0, current + delta);
    await post(api, "", { action: "setProspectSort", items: [{ id, sortKey: next }] });
    openList(list);
    return delta < 0 ? "Moved up in Focus order." : "Moved down in Focus order.";
  });
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: `${card} space-y-2 max-w-3xl`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { className: "text-lg font-semibold", children: "Combined send path" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#5A6070] whitespace-pre-line", children: `1. Campaigns: Load cold starter (customer or Backlink exchange) \u2192 Save \u2192 Approve copy \u2192 Start.
2. Here: move pool rows to *-outbound (or *-backlink), check who goes, Queue for tomorrow.
3. Focus: Send touch 1 by hand. Backlink Fridays: 10 or fewer verified. Fill Page we link from, Page we link to, and Offer link on each lead.
4. Follow-ups run from the campaign on the weekday cron.` })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: `${card} space-y-3 max-w-3xl`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { className: "text-lg font-semibold", children: sourceCopy.title }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#5A6070] whitespace-pre-line", children: sourceCopy.body }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          Button,
          {
            type: "button",
            size: "sm",
            disabled: busy,
            onClick: () => void run(async () => {
              const d2 = await post(api, "", { action: "loadFromSources" });
              openList(d2.listName || poolName);
              return `Loaded ${d2.loaded} into ${d2.listName || poolName}.`;
            }),
            children: sourceCopy.loadLabel
          }
        ),
        showLongForm ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "flex items-center gap-2 text-sm font-medium", children: [
          "Source",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "select",
            {
              className: `${input} !w-auto`,
              value: fetchSource,
              disabled: busy,
              onChange: (e) => setFetchSource(e.target.value),
              children: FETCH_SOURCES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: s.id, children: s.label }, s.id))
            }
          )
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          Button,
          {
            type: "button",
            size: "sm",
            variant: "outline",
            disabled: busy,
            onClick: () => void run(async () => {
              const d2 = await post(api, "", __spreadValues({
                action: "fetchMoreSources",
                limit: 25
              }, showLongForm ? { source: fetchSource } : {}));
              openList(d2.listName || poolName);
              return d2.note || `Fetched ${d2.fetched} (${d2.withEmail} with email).`;
            }),
            children: sourceCopy.fetchLabel
          }
        )
      ] }),
      showLongForm && data.sourcingRun ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "text-xs text-[#5A6070] whitespace-pre-line", children: [
        `Last daily fill (${data.sourcingRun.status}): ${data.sourcingRun.added} added. Pool ${typeof data.poolNow === "number" ? data.poolNow : data.sourcingRun.poolAfter} of ${data.sourcingRun.target}.`,
        data.sourcingRun.bySource ? `
${Object.entries(data.sourcingRun.bySource).map(([src, c]) => {
          var _a2, _b2;
          return `${src}: ${(_a2 = c.withEmail) != null ? _a2 : 0} with email (${(_b2 = c.fetched) != null ? _b2 : 0} examined)`;
        }).join(" \xB7 ")}` : "",
        data.sourcingRun.note ? `
${data.sourcingRun.note}` : ""
      ] }) : showLongForm ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-[#5A6070]", children: "Daily fill runs at 6:00 AM Eastern until AF-pool has 300 contactable never-emailed leads (cap 100 new per day)." }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("ul", { className: "rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white divide-y divide-[var(--outbound-line,#e5e7eb)]", children: [
      lists.map((l) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "button",
          {
            type: "button",
            onClick: () => openList(l.name),
            className: `w-full p-3 text-left text-sm flex justify-between gap-3 hover:bg-[#F7F8FA] ${list === l.name ? "bg-[#F7F8FA]" : ""}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "font-medium", children: [
                l.name,
                isPoolListName(l.name) ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "ml-2 text-xs uppercase tracking-wide text-[#5A6070]", children: "pool" }) : null,
                isOutboundListName(l.name) ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "ml-2 text-xs uppercase tracking-wide text-teal-800", children: "outbound" }) : null,
                brand && OUTBOUND_INTENTS.map(
                  (intent) => suggestedListName(brand, intent) === l.name ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "ml-2 text-xs uppercase tracking-wide text-amber-800", children: [
                    OUTBOUND_INTENT_LABELS[intent],
                    " pool"
                  ] }, intent) : null
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "text-xs text-[#5A6070]", children: [
                isPoolListName(l.name) && typeof data.poolNow === "number" ? data.poolNow : l.count,
                " ",
                "prospects. ",
                l.suppressed,
                " suppressed."
              ] })
            ]
          }
        ),
        (() => {
          var _a2;
          const p = (_a2 = data.pools) == null ? void 0 : _a2.find((x) => x.name === l.name);
          if (!p) return null;
          return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "px-3 pb-3 text-xs text-[#5A6070]", "data-testid": `pool-stats-${l.name}`, children: [
            p.total,
            " rows \xB7 ",
            p.phonePending,
            " phone pending \xB7 ",
            p.contacted,
            " contacted \xB7",
            " ",
            p.contactableNeverEmailed,
            " contactable never emailed",
            p.sources.length ? ` \xB7 sources: ${p.sources.map((s) => `${s.source} ${s.count}`).join(", ")}` : ""
          ] });
        })()
      ] }, l.name)),
      !lists.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("li", { className: "p-3 text-sm text-[#5A6070]", children: "No lists yet. Load from sources or fetch more." }) : null
    ] }),
    list ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap gap-2 items-end", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
          "Campaign for tomorrow",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
            "select",
            {
              className: input,
              value: queueCampaignId,
              onChange: (e) => setQueueCampaignId(e.target.value),
              children: [
                !campaigns.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "", children: "No campaigns" }) : null,
                campaigns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("option", { value: c.id, children: [
                  c.name,
                  c.settings.copyApproved ? " (copy approved)" : " (approve copy first)"
                ] }, c.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          Button,
          {
            type: "button",
            size: "sm",
            disabled: busy || !selected.size || !queueCampaignId,
            onClick: () => void run(async () => {
              const d2 = await post(api, "", {
                action: "queueForTomorrow",
                prospectIds: [...selected],
                campaignId: queueCampaignId
              });
              setSelected(/* @__PURE__ */ new Set());
              openList(outName);
              const when = d2.nextAt ? new Date(d2.nextAt).toLocaleString() : "next send window";
              return `Queued ${d2.queued} to ${outName}. Enrolled ${d2.enrolled}. First send window: ${when}.`;
            }),
            children: [
              "Queue for tomorrow (",
              selected.size,
              ")"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          Button,
          {
            type: "button",
            size: "sm",
            variant: "outline",
            disabled: busy || !selected.size,
            onClick: () => void run(async () => {
              setSelected(/* @__PURE__ */ new Set());
              return "Left those rows in the pool for later. Nothing moved.";
            }),
            children: "Skip for later"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          Button,
          {
            type: "button",
            size: "sm",
            variant: "outline",
            disabled: busy || !selected.size,
            onClick: async () => {
              if (!await confirmInPage(`Remove ${selected.size} prospect(s) from the pool?`)) return;
              void run(async () => {
                const d2 = await post(api, "", {
                  action: "removeProspects",
                  prospectIds: [...selected]
                });
                setSelected(/* @__PURE__ */ new Set());
                openList(list || poolName);
                return `Removed ${d2.removed}.`;
              });
            },
            children: [
              "Remove (",
              selected.size,
              ")"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "text-xs text-[#5A6070]", children: [
          "Viewing ",
          list
        ] }),
        showLongForm ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-xs text-[#5A6070] flex items-center gap-1 ml-auto", children: [
          "Sort",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
            "select",
            {
              className: "border rounded px-1 py-0.5 text-xs",
              value: poolSort,
              onChange: (e) => setPoolSort(e.target.value),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "score", children: "Value score" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "subscribers", children: "Subscribers" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "hours", children: "Hours/week" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "viewers", children: "Avg viewers" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "gifted", children: "Gifted 30d" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "order", children: "Focus order" })
              ]
            }
          )
        ] }) : null,
        showLongForm ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-xs text-[#5A6070] flex items-center gap-1", children: [
          "Show",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
            "select",
            {
              className: "border rounded px-1 py-0.5 text-xs min-w-[11rem] bg-white text-[#1A1A1A]",
              value: linkFilter,
              "aria-label": "Filter creators: all or Discord missing email",
              onChange: (e) => setLinkFilter(e.target.value),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "", style: { color: "#1A1A1A" }, children: "All creators" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "discord_no_email", style: { color: "#1A1A1A" }, children: "Discord, missing email" })
              ]
            }
          )
        ] }) : null
      ] }),
      prospects.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "overflow-x-auto rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("table", { className: "w-full text-sm min-w-[60rem]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("thead", { className: "bg-[#F7F8FA] text-left text-xs text-[#5A6070]", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2 w-8", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "checkbox",
              checked: selected.size > 0 && selected.size === prospects.length,
              onChange: toggleAll,
              "aria-label": "Select all"
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Order" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Email" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Company" }),
          showLongForm ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Score" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Subs" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Hrs/wk" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Avg len" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Avg view" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Gifted 30d" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Est. sub $/mo" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Band" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Tag" })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "City" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "State" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Revenue" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Year" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Website" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Source" }),
          showLongForm ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Long-form" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "p-2", children: "Status" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("tbody", { className: "divide-y divide-[var(--outbound-line,#e5e7eb)]", children: prospects.map((p) => {
          var _a2, _b2, _c2, _d2, _e, _f, _g, _h, _i, _j, _k;
          return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("tr", { className: selected.has(p.id) ? "bg-[#F0F7F6]" : void 0, children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "input",
              {
                type: "checkbox",
                checked: selected.has(p.id),
                onChange: () => toggle(p.id),
                disabled: Boolean(p.suppressed),
                "aria-label": `Select ${p.company || p.email}`
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("td", { className: "p-2 whitespace-nowrap", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-xs text-[#5A6070] mr-1", children: (_a2 = p.sortKey) != null ? _a2 : "\u2014" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "text-xs underline mr-1", disabled: busy, onClick: () => bumpSort(p.id, -1), children: "Up" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "text-xs underline", disabled: busy, onClick: () => bumpSort(p.id, 1), children: "Down" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2", children: displayEmail(p) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2", children: p.company || "\u2014" }),
            showLongForm ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 text-xs", children: ((_b2 = p.fields) == null ? void 0 : _b2.value_score) || "\u2014" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 text-xs", children: ((_c2 = p.fields) == null ? void 0 : _c2.subscribers) || "\u2014" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 text-xs", children: ((_d2 = p.fields) == null ? void 0 : _d2.hours_per_week) || "\u2014" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 text-xs", children: ((_e = p.fields) == null ? void 0 : _e.avg_stream_length_sec) ? `${Math.round(Number(p.fields.avg_stream_length_sec) / 60)}m` : "\u2014" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 text-xs", children: ((_f = p.fields) == null ? void 0 : _f.avg_viewers) || "\u2014" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 text-xs", children: ((_g = p.fields) == null ? void 0 : _g.gifted_subs_30d) || "\u2014" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 text-xs whitespace-nowrap", children: ((_h = p.fields) == null ? void 0 : _h.estimated_monthly_sub_revenue_usd) ? `~$${p.fields.estimated_monthly_sub_revenue_usd} (est.)` : "\u2014" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 text-xs", children: ((_i = p.fields) == null ? void 0 : _i.audience_band) || "\u2014" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 text-xs max-w-[7.5rem] truncate", children: [(_j = p.fields) == null ? void 0 : _j.source_tag, (_k = p.fields) == null ? void 0 : _k.category_tag].filter(Boolean).join(" / ") || "\u2014" })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2", children: p.city || "\u2014" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2", children: p.state || "\u2014" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 whitespace-nowrap", children: formatRevenue(p.revenue) }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2", children: p.taxYear || "\u2014" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 max-w-[8.75rem] truncate", children: p.website ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { href: p.website, target: "_blank", rel: "noreferrer", className: "text-teal-800 underline", children: p.website.replace(/^https?:\/\//, "").slice(0, 28) }) : "\u2014" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 text-xs", children: p.source || "\u2014" }),
            showLongForm ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 text-xs", children: longFormLabel(p) }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "p-2 text-xs", children: p.suppressed ? `Suppressed (${p.suppressed})` : p.emailStatus === "pending" || /@source\.pending$/i.test(p.email) ? "Needs email" : "OK" })
          ] }, p.id);
        }) })
      ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#5A6070]", children: "This list is empty." })
    ] }) : null
  ] });
}
function CampaignsTab({ api, data, busy, run, mailboxHint }) {
  var _a, _b;
  const campaigns = (_a = data.campaigns) != null ? _a : [];
  const [openId, setOpenId] = (0, import_react6.useState)(null);
  const [newName, setNewName] = (0, import_react6.useState)("");
  const open2 = (_b = campaigns.find((c) => c.id === openId)) != null ? _b : null;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("ul", { className: "rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white divide-y divide-[var(--outbound-line,#e5e7eb)]", children: [
      campaigns.map((c) => {
        const s = c.stats;
        const rate = (n) => s.sent ? `${Math.round(n / Math.max(1, s.enrolled) * 100)}%` : "0%";
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "button",
          {
            type: "button",
            onClick: () => setOpenId(c.id === openId ? null : c.id),
            className: `w-full p-3 text-left hover:bg-[#F7F8FA] ${c.id === openId ? "bg-[#F7F8FA]" : ""}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap justify-between gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-sm font-semibold", children: c.name }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: `text-xs font-semibold uppercase ${c.status === "active" ? "text-emerald-700" : "text-[#5A6070]"}`, children: c.status })
              ] }),
              c.status === "paused" && c.settings.pausedNote ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-amber-800 mt-1", children: c.settings.pausedNote }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "text-xs text-[#5A6070] mt-1", children: [
                s.enrolled,
                " enrolled. ",
                s.active,
                " in sequence. ",
                s.sent,
                " sent. ",
                s.replied,
                " replied (",
                rate(s.replied),
                "). ",
                s.interested,
                " interested. ",
                s.bounced,
                " bounced. ",
                s.unsubscribed,
                " unsubscribed."
              ] })
            ]
          }
        ) }, c.id);
      }),
      !campaigns.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("li", { className: "p-3 text-sm text-[#5A6070]", children: "No campaigns yet." }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap items-end gap-2 max-w-xl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "flex-1 text-sm font-medium", children: [
        "New campaign",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, value: newName, onChange: (e) => setNewName(e.target.value), placeholder: "PTO boards, Virginia" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        Button,
        {
          type: "button",
          size: "sm",
          disabled: busy,
          onClick: () => void run(async () => {
            const d2 = await post(api, "", { action: "createCampaign", name: newName });
            setNewName("");
            setOpenId(d2.id);
          }),
          children: "Create"
        }
      )
    ] }),
    open2 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(CampaignEditor, { api, campaign: open2, data, busy, run, mailboxHint, onDeleted: () => setOpenId(null) }, open2.id) : null
  ] });
}
function CampaignEditor({
  api,
  campaign,
  data,
  busy,
  run,
  onDeleted
}) {
  var _a, _b, _c, _d, _e, _f;
  const [name, setName] = (0, import_react6.useState)(campaign.name);
  const [steps, setSteps] = (0, import_react6.useState)(campaign.steps.length ? campaign.steps : [{ id: newStepId(), delayDays: 0, variants: [{ subject: "", body: "" }] }]);
  const [settings, setSettings] = (0, import_react6.useState)(campaign.settings);
  const brand = resolveOutboundBrand(data.workspaceId);
  const preferredEnroll = brand && ((_b = (_a = data.lists) == null ? void 0 : _a.find((l) => l.name === outboundListName(brand))) == null ? void 0 : _b.name) || ((_d = (_c = data.lists) == null ? void 0 : _c[0]) == null ? void 0 : _d.name) || "";
  const [enrollList, setEnrollList] = (0, import_react6.useState)(preferredEnroll);
  const [preview, setPreview] = (0, import_react6.useState)(null);
  const [stepStats, setStepStats] = (0, import_react6.useState)([]);
  const [linkOpen, setLinkOpen] = (0, import_react6.useState)({});
  const locked = campaign.status === "active";
  const mailboxes = (_e = data.mailboxes) != null ? _e : [];
  const dirty = (0, import_react6.useMemo)(
    () => JSON.stringify({ name, steps, settings }) !== JSON.stringify({ name: campaign.name, steps: campaign.steps, settings: campaign.settings }),
    [name, steps, settings, campaign]
  );
  (0, import_react6.useEffect)(() => {
    void post(api, "", { action: "campaignMetrics", campaignId: campaign.id }).then((d2) => {
      var _a2;
      return setStepStats(((_a2 = d2.metrics) == null ? void 0 : _a2.steps) || []);
    }).catch(() => setStepStats([]));
  }, [api, campaign.id]);
  const save = () => post(api, "", { action: "saveCampaign", campaignId: campaign.id, name, steps, settings });
  const setStep = (i, patch) => setSteps((s) => s.map((st, j) => j === i ? __spreadValues(__spreadValues({}, st), patch) : st));
  const setVariant = (i, v, patch) => setSteps((s) => s.map((st, j) => j === i ? __spreadProps(__spreadValues({}, st), { variants: st.variants.map((x, k) => k === v ? __spreadValues(__spreadValues({}, x), patch) : x) }) : st));
  const starters = brand ? coldStartersForBrand(brand) : [];
  const brandSeq = brand ? brandSequenceFor(brand) : null;
  const loadColdStarter = (starterId) => {
    if (!brand || locked) return;
    const starter = coldStarterById(brand, starterId);
    if (!starter) return;
    const seq = brandSequenceSteps(brand, starterId);
    setSteps(
      seq.map((s) => ({
        id: s.id || newStepId(),
        delayDays: s.delayDays,
        variants: s.variants.map((v) => ({ subject: v.subject, body: v.body }))
      }))
    );
    setSettings((prev) => {
      var _a2;
      return __spreadProps(__spreadValues({}, prev), {
        window: (_a2 = brandSeq == null ? void 0 : brandSeq.window) != null ? _a2 : prev.window
      });
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: `${card} space-y-4`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap items-end gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "flex-1 min-w-[12.5rem] text-sm font-medium", children: [
        "Name",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, value: name, disabled: locked, onChange: (e) => setName(e.target.value) })
      ] }),
      campaign.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { type: "button", size: "sm", variant: "outline", disabled: busy, onClick: async () => {
        const reason = typeof window !== "undefined" ? await promptInPage("Why pause this campaign? (optional, shown on Staff)", { defaultValue: "" }) : "";
        if (reason === null) return;
        void run(async () => {
          await post(api, "", { action: "setStatus", campaignId: campaign.id, status: "paused", reason: reason || "" });
          return "Campaign paused.";
        });
      }, children: "Pause" }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        Button,
        {
          type: "button",
          size: "sm",
          disabled: busy || dirty || !campaign.settings.copyApproved,
          title: dirty ? "Save first, then Approve copy, then Start." : !campaign.settings.copyApproved ? "Approve copy before Start." : "Start campaign",
          onClick: () => void run(async () => {
            await post(api, "", { action: "setStatus", campaignId: campaign.id, status: "active" });
            return "Campaign is live. Queue prospects on Prospects, then Focus Send for touch 1. Follow-ups go out in the send window.";
          }),
          children: "Start"
        }
      )
    ] }),
    locked ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-[#5A6070]", children: "Pause the campaign to edit steps and settings." }) : null,
    !locked && (dirty || !campaign.settings.copyApproved) ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-amber-800", children: dirty ? "Save your edits, Approve copy, then Start." : "Approve copy before Start. Then Queue for tomorrow on Prospects so Focus can send touch 1." }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rounded-lg border border-[var(--outbound-line,#e5e7eb)] bg-[#F8F9FA] px-3 py-3 space-y-1.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm font-semibold text-[#1A1A1A]", children: "Where campaign copy comes from" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-[#5A6070] whitespace-pre-line", children: `Load cold starter pastes the full brand sequence (touch 1 + follow-ups + goodbye) from @hskrg/contracts.
Customer starters are sales. Backlink exchange starters use want (from\u2192to) and offer fields.
Edit by hand if needed, then Save \u2192 Approve copy \u2192 Start. Focus Send uses step 1 as the first-touch draft.` })
    ] }),
    !locked && starters.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rounded-lg border border-[var(--outbound-line,#e5e7eb)] bg-[#f8fafc] px-3 py-3 space-y-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm font-semibold text-[#1A1A1A]", children: brand ? `${OUTBOUND_BRAND_LABELS[brand]} cold starter` : "Cold starter" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-[#5A6070]", children: "Start here. Loads the full sequence (cold + follow-up + goodbye) and brand send window. Backlink exchange loads want/offer follow-ups. Fill Page we link from, Page we link to, and Offer link on each lead before Friday sends. Edit, Save, then Approve copy." }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex flex-wrap gap-2", children: starters.map((s) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        Button,
        {
          type: "button",
          size: "sm",
          variant: "outline",
          disabled: busy,
          onClick: () => {
            loadColdStarter(s.id);
            void run(async () => `Loaded "${s.label}" into step 1.`);
          },
          children: [
            "Load: ",
            s.label
          ]
        },
        s.id
      )) })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("fieldset", { disabled: locked, className: "space-y-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h3", { className: "text-sm font-semibold", children: "Sending mailboxes" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap gap-3", children: [
          mailboxes.map((m) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "flex items-center gap-2 text-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "input",
              {
                type: "checkbox",
                checked: settings.mailboxIds.includes(m.id),
                onChange: (e) => setSettings((s) => __spreadProps(__spreadValues({}, s), {
                  mailboxIds: e.target.checked ? [...s.mailboxIds, m.id] : s.mailboxIds.filter((id) => id !== m.id)
                }))
              }
            ),
            m.email
          ] }, m.id)),
          !mailboxes.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#5A6070]", children: "Connect a mailbox first." }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid gap-3 sm:grid-cols-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium sm:col-span-2", children: [
          "Timezone",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, value: settings.window.timezone, onChange: (e) => setSettings((s) => __spreadProps(__spreadValues({}, s), { window: __spreadProps(__spreadValues({}, s.window), { timezone: e.target.value }) })) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
          "Start hour",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, type: "number", min: 0, max: 23, value: settings.window.startHour, onChange: (e) => setSettings((s) => __spreadProps(__spreadValues({}, s), { window: __spreadProps(__spreadValues({}, s.window), { startHour: Number(e.target.value) }) })) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
          "End hour",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, type: "number", min: 1, max: 24, value: settings.window.endHour, onChange: (e) => setSettings((s) => __spreadProps(__spreadValues({}, s), { window: __spreadProps(__spreadValues({}, s.window), { endHour: Number(e.target.value) }) })) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap items-center gap-2 text-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-[#5A6070]", children: "Send time:" }),
        OUTBOUND_STAGGER_WINDOWS.map((w) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "button",
          {
            type: "button",
            className: "rounded-md border border-[var(--outbound-line,#e5e7eb)] bg-white px-2 py-1 text-xs font-medium hover:bg-[#F0F2F5]",
            onClick: () => setSettings((s) => {
              var _a2;
              return __spreadProps(__spreadValues({}, s), {
                window: __spreadProps(__spreadValues({}, s.window), {
                  timezone: s.window.timezone || "America/New_York",
                  startHour: w.startHour,
                  endHour: w.endHour,
                  days: ((_a2 = s.window.days) == null ? void 0 : _a2.length) ? s.window.days : [1, 2, 3, 4, 5]
                }),
                dailyLimit: Math.min(s.dailyLimit || OUTBOUND_BRAND_DAILY_CAP, OUTBOUND_BRAND_DAILY_CAP)
              });
            }),
            children: [
              w.label,
              " (",
              w.startHour,
              " to ",
              w.endHour,
              ")"
            ]
          },
          w.label
        )),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "text-xs text-[#5A6070]", children: [
          "Use one window per campaign. Keep mailbox total \u2264 ",
          OUTBOUND_BRAND_DAILY_CAP,
          "/day."
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex flex-wrap items-center gap-3 text-sm", children: DAY_LABELS.map((label, d2) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "input",
          {
            type: "checkbox",
            checked: settings.window.days.includes(d2),
            onChange: (e) => setSettings((s) => __spreadProps(__spreadValues({}, s), {
              window: __spreadProps(__spreadValues({}, s.window), { days: e.target.checked ? [...s.window.days, d2].sort() : s.window.days.filter((x) => x !== d2) })
            }))
          }
        ),
        label
      ] }, label)) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap items-end gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
          "Daily limit",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, type: "number", min: 1, value: settings.dailyLimit, onChange: (e) => setSettings((s) => __spreadProps(__spreadValues({}, s), { dailyLimit: Number(e.target.value) })) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "flex items-center gap-2 text-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { type: "checkbox", checked: settings.stopOnReply, onChange: (e) => setSettings((s) => __spreadProps(__spreadValues({}, s), { stopOnReply: e.target.checked })) }),
          "Stop the sequence when they reply"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h3", { className: "text-sm font-semibold", children: "Steps" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "p",
          {
            className: "text-xs text-[#5A6070]",
            title: "Merge fields: {{first_name|there}}, {{company}}, {{title}}, {{city}}, {{sender_name}}, plus source fields such as {{state}} and {{revenue}}. Spintax: {Hi|Hello}. Leave a follow-up subject empty to reply in the same thread. Each prospect gets one variant per step.",
            children: [
              "Use ",
              "{{first_name}}",
              " to personalize. Add a version to A/B test."
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(OutboundRequirements, { brand: data.preflightBrand, workspaceId: data.workspaceId }),
        steps.map((step3, i) => {
          const stats = stepStats[i];
          return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rounded-lg border border-[var(--outbound-line,#e5e7eb)] p-3 space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "text-sm font-semibold", children: [
                "Step ",
                i + 1
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center gap-2 text-sm", children: [
                i > 0 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "flex items-center gap-2", children: [
                  "Wait",
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: `${input} w-20`, type: "number", min: 1, value: step3.delayDays, onChange: (e) => setStep(i, { delayDays: Number(e.target.value) }) }),
                  "days"
                ] }) : null,
                steps.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { type: "button", size: "sm", variant: "outline", onClick: () => setSteps((s) => s.filter((_, j) => j !== i)), children: "Remove" }) : null
              ] })
            ] }),
            stats ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              StepMetricsPanel,
              {
                stats,
                expanded: Boolean(linkOpen[i]),
                onToggle: () => setLinkOpen((prev) => __spreadProps(__spreadValues({}, prev), { [i]: !prev[i] }))
              }
            ) : null,
            step3.variants.map((v, k) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-2 border-t border-[var(--outbound-line,#e5e7eb)] pt-2", children: [
              step3.variants.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "text-xs font-semibold text-[#5A6070]", children: [
                "Variant ",
                String.fromCharCode(65 + k)
              ] }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: input, placeholder: i === 0 ? "Subject" : "Subject (leave blank to reply in the same thread)", value: v.subject, disabled: locked, onChange: (e) => setVariant(i, k, { subject: e.target.value }) }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("textarea", { className: input, rows: 6, placeholder: "Body", value: v.body, disabled: locked, onChange: (e) => setVariant(i, k, { body: e.target.value }) }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                OutboundCopyChecklist,
                {
                  subject: v.subject,
                  body: v.body,
                  brand: data.preflightBrand,
                  workspaceId: data.workspaceId,
                  disabled: locked,
                  onFix: (fix) => setVariant(i, k, __spreadValues(__spreadValues({}, fix.subject !== void 0 ? { subject: fix.subject } : {}), fix.body !== void 0 ? { body: fix.body } : {}))
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex flex-wrap gap-2", children: step3.variants.length > 1 && !locked ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { type: "button", size: "sm", variant: "outline", onClick: () => setStep(i, { variants: step3.variants.filter((_, j) => j !== k) }), children: "Remove variant" }) : null })
            ] }, k)),
            step3.variants.length < 4 && !locked ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { type: "button", size: "sm", variant: "outline", onClick: () => setStep(i, { variants: [...step3.variants, { subject: "", body: "" }] }), children: "Add variant" }) : null
          ] }, step3.id);
        }),
        steps.length < 10 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          Button,
          {
            type: "button",
            size: "sm",
            variant: "outline",
            onClick: () => setSteps((s) => {
              var _a2;
              return [
                ...s,
                {
                  id: newStepId(),
                  delayDays: (_a2 = brandSeq == null ? void 0 : brandSeq.followUpDelayDays) != null ? _a2 : 3,
                  variants: [{ subject: "", body: "" }]
                }
              ];
            }),
            children: "Add follow-up"
          }
        ) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap gap-2 items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { type: "button", size: "sm", disabled: busy || !dirty, onClick: () => void run(async () => {
          await save();
          return "Campaign saved. Copy approval cleared until you approve again.";
        }), children: "Save" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { type: "button", size: "sm", variant: "outline", disabled: busy, onClick: () => void run(async () => {
          if (dirty) await save();
          await post(api, "", { action: "approveCopy", campaignId: campaign.id });
          return "Copy approved. You can queue checked prospects for tomorrow from Prospects.";
        }), children: campaign.settings.copyApproved && !dirty ? "Copy approved" : "Approve copy" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { type: "button", size: "sm", variant: "outline", disabled: busy, onClick: () => void run(async () => {
          if (dirty) await save();
          const d2 = await post(api, "", { action: "preview", campaignId: campaign.id });
          setPreview(d2.steps);
        }), children: "Preview" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { type: "button", size: "sm", variant: "outline", disabled: busy, onClick: async () => {
          if (!await confirmInPage(`Delete ${campaign.name}?`)) return;
          void run(async () => {
            await post(api, "", { action: "deleteCampaign", campaignId: campaign.id });
            onDeleted();
          });
        }, children: "Delete" })
      ] }),
      campaign.settings.copyApproved && !dirty ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-emerald-800", children: "Copy is approved for queue-for-tomorrow." }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-[#5A6070]", children: "Save steps, then Approve copy before queuing prospects." })
    ] }),
    preview ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-[#5A6070]", children: "Visual preview of how each step looks as HTML email (links and line breaks), not a plain-text dump." }),
      preview.map((p, i) => {
        var _a2, _b2;
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          EmailHtmlPreview,
          {
            title: `Step ${i + 1} preview`,
            subject: p.subject || "(same thread)",
            fromLabel: ((_a2 = mailboxes.find((m) => settings.mailboxIds.includes(m.id))) == null ? void 0 : _a2.fromName) || ((_b2 = mailboxes.find((m) => settings.mailboxIds.includes(m.id))) == null ? void 0 : _b2.email) || "Your brand",
            toLabel: "prospect@example.com",
            body: p.body,
            minHeight: 320
          },
          i
        );
      })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap items-end gap-2 border-t border-[var(--outbound-line,#e5e7eb)] pt-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "text-sm font-medium", children: [
        "Enroll a list",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("select", { className: input, value: enrollList, onChange: (e) => setEnrollList(e.target.value), children: ((_f = data.lists) != null ? _f : []).map((l) => {
          const n = isPoolListName(l.name) && typeof data.poolNow === "number" ? data.poolNow : l.count;
          return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("option", { value: l.name, children: [
            l.name,
            " (",
            n,
            ")"
          ] }, l.name);
        }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { type: "button", size: "sm", variant: "outline", disabled: busy || !enrollList, onClick: () => void run(async () => {
        const d2 = await post(api, "", { action: "enroll", campaignId: campaign.id, listName: enrollList });
        return `Enrolled ${d2.enrolled} new prospects. Suppressed and already enrolled addresses were skipped.`;
      }), children: "Enroll" })
    ] })
  ] });
}
function formatResolvedWhen(iso, opts) {
  if (!iso) return "";
  const d2 = new Date(iso);
  if (Number.isNaN(d2.getTime())) return iso;
  if (opts == null ? void 0 : opts.dateOnly) {
    return d2.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }
  return d2.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short"
  });
}
function reviewActorLabel(item) {
  const by = (item.resolvedBy || "").trim();
  if (by && by.toLowerCase() !== "unknown") return by;
  const reason = (item.reason || "").trim().toLowerCase();
  if (reason.includes("bounce")) return "system \xB7 bounce import";
  if (reason.includes("deferred") || reason.includes("defer")) return "system \xB7 deferral import";
  if (reason.includes("unsubscribe")) return "system \xB7 unsubscribe";
  if (reason.includes("cross-brand")) return "system \xB7 cross-brand";
  if (item.kind === "Suppression" || item.suppressed) return "system \xB7 suppression";
  return "system";
}
function viewFromUrl() {
  if (typeof window === "undefined") return "open";
  try {
    return new URLSearchParams(window.location.search).get("view") === "resolved" ? "resolved" : "open";
  } catch (e) {
    return "open";
  }
}
function ReviewTab({ api, setStatus }) {
  const [items, setItems] = (0, import_react6.useState)([]);
  const [busy, setBusy] = (0, import_react6.useState)(false);
  const [loading, setLoading] = (0, import_react6.useState)(true);
  const [syncReady, setSyncReady] = (0, import_react6.useState)(false);
  const [view, setView] = (0, import_react6.useState)(() => viewFromUrl());
  const [typedSuggested, setTypedSuggested] = (0, import_react6.useState)({});
  const load = (0, import_react6.useCallback)(async () => {
    var _a;
    setLoading(true);
    try {
      const path = view === "resolved" ? "/review?view=resolved" : "/review";
      const r = await api.get(path);
      const d2 = await r.json();
      if (!r.ok) return;
      setItems((_a = d2.items) != null ? _a : []);
      setSyncReady(true);
    } finally {
      setLoading(false);
    }
  }, [api, view]);
  (0, import_react6.useEffect)(() => {
    setSyncReady(false);
    void load();
  }, [load]);
  (0, import_react6.useEffect)(() => {
    if (typeof window === "undefined") return;
    try {
      const url = new URL(window.location.href);
      if (view === "resolved") url.searchParams.set("view", "resolved");
      else url.searchParams.delete("view");
      window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
    } catch (e) {
    }
  }, [view]);
  async function act(id, action, suggestedEmail) {
    setBusy(true);
    setStatus("");
    try {
      const result = await post(api, "/review", {
        id,
        action,
        suggestedEmail
      });
      await load();
      if (action === "replace") {
        const next = (result.replacedWith || suggestedEmail || "").trim().toLowerCase();
        setStatus(
          next ? `Contact updated. Nothing was sent. Replaced \u2192 ${next}` : "Contact updated. Nothing was sent."
        );
      } else if (action === "suppress") {
        setStatus("Address suppressed. Nothing was sent.");
      } else {
        setStatus("Dismissed.");
      }
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }
  if (loading || !syncReady) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex flex-wrap gap-2", children: ["open", "resolved"].map((v) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "button",
        {
          type: "button",
          onClick: () => setView(v),
          className: `rounded-full border px-3 py-1 text-xs font-semibold ${view === v ? "bg-[#1A1A1A] text-white border-[#1A1A1A]" : "border-[var(--outbound-line,#e5e7eb)] bg-white"}`,
          children: v === "open" ? "Open" : "Resolved"
        },
        v
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#5A6070]", children: "Loading bounce and auto-reply review\u2026" })
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex flex-wrap gap-2", children: ["open", "resolved"].map((v) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "button",
      {
        type: "button",
        onClick: () => setView(v),
        className: `rounded-full border px-3 py-1 text-xs font-semibold ${view === v ? "bg-[#1A1A1A] text-white border-[#1A1A1A]" : "border-[var(--outbound-line,#e5e7eb)] bg-white"}`,
        children: v === "open" ? "Open" : "Resolved"
      },
      v
    )) }),
    !items.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm text-[#5A6070]", children: view === "resolved" ? "No replaced or suppressed review items yet." : "No bounce, deferral, or auto-reply items to review." }) : view === "resolved" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("ul", { className: "divide-y divide-[var(--outbound-line,#e5e7eb)] rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white", children: items.map((item) => {
      const next = (item.replacedWith || item.suggestedEmail || "").trim();
      const crossBrand = item.status === "replaced" && next && /cross-brand replace from pavilion/i.test(item.reason || "");
      const summary = crossBrand ? `Suppressed (${item.email}), replaced on Pavilion \u2192 ${next}` : item.status === "replaced" && next ? `${item.email} \u2192 ${next}` : item.suppressed ? `Suppressed (${item.email})` : item.email;
      const suppressedBit = crossBrand || item.status === "replaced" && next ? null : item.suppressed ? `Suppressed (${item.email})` : item.status === "done" ? `Suppressed (${item.email})` : "Not suppressed";
      const by = reviewActorLabel(item);
      const when = item.resolvedAt ? formatResolvedWhen(item.resolvedAt) : formatResolvedWhen(item.createdAt, { dateOnly: true }) || "date unavailable";
      const meta = [`by ${by}`, when].filter(Boolean).join(" \xB7 ");
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("li", { className: "px-3 py-2 text-sm text-[#1A1A1A]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "font-medium", children: summary }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "text-xs text-[#5A6070]", children: [
          [suppressedBit, meta].filter(Boolean).join(", "),
          item.campaignName ? ` \xB7 ${item.campaignName}` : "",
          item.kind ? ` \xB7 ${item.kind}` : ""
        ] })
      ] }, item.id);
    }) }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("table", { className: "w-full text-left text-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("tr", { className: "text-xs text-[#5A6070]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "py-2 pr-3 font-semibold", children: "Contact" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "py-2 pr-3 font-semibold", children: "Brand" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "py-2 pr-3 font-semibold", children: "Campaign" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "py-2 pr-3 font-semibold", children: "Type" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "py-2 pr-3 font-semibold", children: "Reason" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "py-2 pr-3 font-semibold", children: "Suggested" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "py-2 font-semibold", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("tbody", { children: items.map((item) => {
        var _a, _b, _c;
        const draft = (_b = (_a = typedSuggested[item.id]) != null ? _a : item.suggestedEmail) != null ? _b : "";
        const canReplace = Boolean(draft.trim().includes("@"));
        const chips = ((_c = item.suggestedAlternatives) != null ? _c : []).filter(
          (addr) => addr && addr.toLowerCase() !== draft.trim().toLowerCase()
        );
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("tr", { className: "border-t border-[var(--outbound-line,#e5e7eb)] align-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "py-2 pr-3", children: item.email }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "py-2 pr-3", children: item.brand }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "py-2 pr-3", children: item.campaignName || "None" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("td", { className: "py-2 pr-3", children: [
            item.kind,
            item.suppressed ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "ml-2 text-xs font-semibold text-[#5A6070]", children: "Suppressed" }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "py-2 pr-3 max-w-xs", children: item.reason }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "py-2 pr-3", children: item.kind === "Address change" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "input",
              {
                className: input,
                value: draft,
                placeholder: "new@address.org",
                onChange: (e) => setTypedSuggested((prev) => __spreadProps(__spreadValues({}, prev), { [item.id]: e.target.value }))
              }
            ),
            chips.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex flex-wrap gap-1", children: chips.map((addr) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "button",
              {
                type: "button",
                className: "rounded border border-[var(--outbound-line,#e5e7eb)] bg-white px-2 py-0.5 text-xs font-medium text-[#1A1A1A]",
                onClick: () => setTypedSuggested((prev) => __spreadProps(__spreadValues({}, prev), { [item.id]: addr })),
                children: addr
              },
              addr
            )) }) : null
          ] }) : item.suggestedEmail || "None" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "py-2", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap gap-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              Button,
              {
                size: "sm",
                disabled: busy || !canReplace,
                onClick: () => void act(item.id, "replace", draft.trim()),
                children: "Replace contact with suggested address"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              Button,
              {
                size: "sm",
                variant: "outline",
                disabled: busy || item.suppressed,
                onClick: () => void act(item.id, "suppress"),
                children: "Suppress"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              Button,
              {
                size: "sm",
                variant: "outline",
                disabled: busy,
                onClick: () => void act(item.id, "dismiss"),
                children: "Dismiss"
              }
            )
          ] }) })
        ] }, item.id);
      }) })
    ] }) })
  ] });
}
function InboxTab({ api, setStatus }) {
  var _a, _b;
  const [filter, setFilter] = (0, import_react6.useState)("");
  const [messages, setMessages] = (0, import_react6.useState)([]);
  const [openId, setOpenId] = (0, import_react6.useState)(null);
  const [reply, setReply] = (0, import_react6.useState)("");
  const [busy, setBusy] = (0, import_react6.useState)(false);
  const load = (0, import_react6.useCallback)(async () => {
    var _a2;
    const r = await api.get(`/inbox${filter ? `?filter=${filter}` : ""}`);
    const d2 = await r.json();
    if (r.ok) setMessages((_a2 = d2.messages) != null ? _a2 : []);
  }, [api, filter]);
  (0, import_react6.useEffect)(() => {
    void load();
  }, [load]);
  async function act(body, done) {
    setBusy(true);
    setStatus("");
    try {
      await post(api, "/inbox", body);
      await load();
      if (done) setStatus(done);
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }
  const open2 = (_a = messages.find((m) => m.id === openId)) != null ? _a : null;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex flex-wrap gap-2", children: ["", "unread", ...CLASSES].map((f) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "button",
      {
        type: "button",
        onClick: () => setFilter(f),
        className: `rounded-full border px-3 py-1 text-xs font-semibold ${filter === f ? "bg-[#1A1A1A] text-white border-[#1A1A1A]" : "border-[var(--outbound-line,#e5e7eb)] bg-white"}`,
        children: f ? CLASS_LABEL[f] : "All (no bounces)"
      },
      f || "all"
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("ul", { className: "rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white divide-y divide-[var(--outbound-line,#e5e7eb)] max-h-[37.5rem] overflow-y-auto", children: [
        messages.map((m) => {
          var _a2, _b2;
          return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => {
                setOpenId(m.id);
                setReply("");
                if (!m.read) void act({ action: "read", messageId: m.id, read: true });
              },
              className: `w-full p-3 text-left hover:bg-[#F7F8FA] ${openId === m.id ? "bg-[#F7F8FA]" : ""}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex justify-between gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: `text-sm truncate ${m.read ? "" : "font-bold"}`, children: m.prospectName || m.fromEmail }),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-xs text-[#5A6070] shrink-0", children: new Date(m.createdAt).toLocaleDateString() })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs text-[#5A6070] truncate", children: m.subject }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "text-xs mt-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "span",
                    {
                      className: `rounded px-1.5 py-0.5 ${m.classification === "bounce" ? "bg-[#FEE2E2] text-[#991B1B]" : "bg-[#F0F2F5]"}`,
                      children: (_b2 = CLASS_LABEL[(_a2 = m.classification) != null ? _a2 : "reply"]) != null ? _b2 : m.classification
                    }
                  ),
                  m.campaignName ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "ml-2 text-[#5A6070]", children: m.campaignName }) : null
                ] })
              ]
            }
          ) }, m.id);
        }),
        !messages.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("li", { className: "p-3 text-sm text-[#5A6070]", children: "No replies here yet." }) : null
      ] }),
      open2 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: `${card} space-y-3`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm font-semibold", children: open2.prospectName ? `${open2.prospectName} <${open2.fromEmail}>` : open2.fromEmail }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "text-xs text-[#5A6070]", children: [
            open2.company ? `${open2.company}. ` : "",
            "To ",
            open2.mailboxEmail,
            ". ",
            new Date(open2.createdAt).toLocaleString()
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-sm font-medium mt-2", children: open2.subject })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          EmailHtmlPreview,
          {
            title: "Reply as received",
            subject: open2.subject,
            fromLabel: open2.prospectName ? `${open2.prospectName} <${open2.fromEmail}>` : open2.fromEmail,
            toLabel: "You",
            body: open2.body,
            minHeight: 280
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "block text-sm font-medium max-w-xs", children: [
          "Label",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "select",
            {
              className: input,
              value: (_b = open2.classification) != null ? _b : "reply",
              disabled: busy,
              onChange: (e) => void act({ action: "classify", messageId: open2.id, classification: e.target.value }),
              children: CLASSES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: c, children: CLASS_LABEL[c] }, c))
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("textarea", { className: input, rows: 5, placeholder: "Reply in thread", value: reply, onChange: (e) => setReply(e.target.value) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { type: "button", size: "sm", disabled: busy || !reply.trim(), onClick: () => void act({ action: "reply", messageId: open2.id, text: reply }, "Reply sent.").then(() => setReply("")), children: "Send reply" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { type: "button", size: "sm", variant: "outline", disabled: busy, onClick: () => void act({ action: "read", messageId: open2.id, read: false }), children: "Mark unread" })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: `${card} text-sm text-[#5A6070]`, children: "Pick a reply to read and answer it." })
    ] })
  ] });
}

// src/messages.tsx
var import_react7 = require("react");
var import_jsx_runtime7 = require("react/jsx-runtime");
function BrandMessages({ endpoint, fetcher = (i, o) => fetch(i, o) }) {
  const [from, setFrom] = (0, import_react7.useState)(null);
  const [items, setItems] = (0, import_react7.useState)([]);
  const [thread, setThread] = (0, import_react7.useState)(null);
  const [who, setWho] = (0, import_react7.useState)("");
  const [composing, setComposing] = (0, import_react7.useState)(false);
  const [to, setTo] = (0, import_react7.useState)("");
  const [subject, setSubject] = (0, import_react7.useState)("");
  const [body, setBody] = (0, import_react7.useState)("");
  const [busy, setBusy] = (0, import_react7.useState)(false);
  const [msg, setMsg] = (0, import_react7.useState)("");
  const load = (0, import_react7.useCallback)(async () => {
    var _a;
    const r = await fetcher(endpoint);
    const d2 = await r.json().catch(() => ({}));
    setFrom((_a = d2.from) != null ? _a : null);
    if (!r.ok) setMsg(d2.error || "Mailbox unavailable.");
    else setItems(d2.messages || []);
  }, [endpoint, fetcher]);
  (0, import_react7.useEffect)(() => {
    void load();
  }, [load]);
  async function open2(email) {
    const r = await fetcher(`${endpoint}?with=${encodeURIComponent(email)}`);
    const d2 = await r.json().catch(() => ({}));
    const list = d2.thread || [];
    setWho(email);
    setThread(list);
    setComposing(false);
    setBody("");
    const last = list[list.length - 1];
    setSubject(last ? /^re:/i.test(last.subject) ? last.subject : `Re: ${last.subject}` : "");
  }
  async function send(recipient, inReplyTo) {
    var _a;
    setBusy(true);
    setMsg("");
    try {
      const r = await fetcher(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: recipient, subject, body, inReplyTo })
      });
      const d2 = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d2.error || "Send failed.");
      setMsg(`Sent from ${from}. ${(_a = d2.remainingToday) != null ? _a : ""} left today.`);
      setBody("");
      if (thread) await open2(recipient);
      else setComposing(false);
      await load();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Send failed.");
    } finally {
      setBusy(false);
    }
  }
  const other = (m) => m.direction === "in" ? m.fromEmail : m.toEmail;
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h1", { className: "text-2xl font-bold", children: "Messages" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        "button",
        {
          type: "button",
          className: "rounded bg-black px-3 py-1.5 text-sm text-white",
          onClick: () => {
            setThread(null);
            setComposing(true);
            setSubject("");
            setBody("");
          },
          children: "Compose"
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "text-sm text-gray-600", children: [
      "From: ",
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "font-semibold", children: from || "No brand mailbox connected" })
    ] }),
    msg ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "text-sm", role: "status", children: msg }) : null,
    composing ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-2 rounded border p-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("input", { className: "w-full rounded border p-2", placeholder: "To (any email address)", value: to, onChange: (e) => setTo(e.target.value) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("input", { className: "w-full rounded border p-2", placeholder: "Subject", value: subject, onChange: (e) => setSubject(e.target.value) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("textarea", { className: "h-40 w-full rounded border p-2", placeholder: "Message", value: body, onChange: (e) => setBody(e.target.value) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", disabled: busy || !from, className: "rounded bg-black px-3 py-1.5 text-sm text-white disabled:opacity-50", onClick: () => void send(to), children: "Send" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "text-sm underline", onClick: () => setComposing(false), children: "Cancel" })
      ] })
    ] }) : thread ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "text-sm underline", onClick: () => setThread(null), children: "Back to inbox" }),
      thread.map((m) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: `rounded border p-3 ${m.direction === "out" ? "bg-gray-50" : ""}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "text-xs text-gray-500", children: [
          m.direction === "out" ? `You (${m.fromEmail})` : m.fromEmail,
          " \xB7 ",
          new Date(m.createdAt).toLocaleString()
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "font-semibold", children: m.subject }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("pre", { className: "whitespace-pre-wrap text-sm", children: m.body })
      ] }, m.id)),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-2 rounded border p-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "text-sm font-semibold", children: [
          "Reply to ",
          who
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("textarea", { className: "h-32 w-full rounded border p-2", value: body, onChange: (e) => setBody(e.target.value) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            disabled: busy || !from,
            className: "rounded bg-black px-3 py-1.5 text-sm text-white disabled:opacity-50",
            onClick: () => {
              var _a, _b;
              return void send(who, (_b = (_a = thread[thread.length - 1]) == null ? void 0 : _a.messageId) != null ? _b : null);
            },
            children: "Reply"
          }
        )
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("ul", { className: "divide-y rounded border", children: [
      items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { className: "p-3 text-sm text-gray-500", children: "No messages yet." }) : null,
      items.map((m) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: "w-full p-3 text-left hover:bg-gray-50", onClick: () => void open2(other(m)), children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "block text-xs text-gray-500", children: m.direction === "in" ? m.fromEmail : `To ${m.toEmail}` }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "block font-semibold", children: m.subject }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "block truncate text-sm text-gray-600", children: m.body })
      ] }) }, m.id))
    ] })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BrandCheatSheet,
  BrandMessages,
  EmailHtmlPreview,
  FocusMode,
  OUTBOUND_FROM_NAME_MAX,
  OutboundCopyChecklist,
  OutboundRequirements,
  OutboundStaff,
  bodyToEmailFragment,
  buildEmailPreviewDocument,
  fixOutboundGaps,
  mailboxFromNameSaveBody,
  outboundFromDisplayName,
  outboundRulesFor,
  validateOutboundFromName
});
