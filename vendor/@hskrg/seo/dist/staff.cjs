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
var import_react25 = require("react");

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
var import_react10 = require("react");
var import_jsx_runtime7 = require("react/jsx-runtime");
var import_jsx_runtime8 = require("react/jsx-runtime");
var import_react11 = require("react");
var import_jsx_runtime9 = require("react/jsx-runtime");
var import_jsx_runtime10 = require("react/jsx-runtime");
var import_jsx_runtime11 = require("react/jsx-runtime");
var import_jsx_runtime12 = require("react/jsx-runtime");
var import_jsx_runtime13 = require("react/jsx-runtime");
var import_react12 = require("react");
var import_jsx_runtime14 = require("react/jsx-runtime");
var import_jsx_runtime15 = require("react/jsx-runtime");
var import_jsx_runtime16 = require("react/jsx-runtime");
var import_react13 = require("react");
var import_jsx_runtime17 = require("react/jsx-runtime");
var import_react14 = require("react");
var import_jsx_runtime18 = require("react/jsx-runtime");
var import_react15 = require("react");
var import_jsx_runtime19 = require("react/jsx-runtime");
var import_react16 = require("react");
var import_jsx_runtime20 = require("react/jsx-runtime");
var import_jsx_runtime21 = require("react/jsx-runtime");
var import_react17 = require("react");
var import_jsx_runtime22 = require("react/jsx-runtime");
var import_react18 = require("react");
var import_jsx_runtime23 = require("react/jsx-runtime");
var import_react19 = require("react");
var import_react20 = require("react");
var import_react21 = require("react");
var import_jsx_runtime24 = require("react/jsx-runtime");
var import_jsx_runtime25 = require("react/jsx-runtime");
var import_react22 = require("react");
var import_jsx_runtime26 = require("react/jsx-runtime");
var import_react23 = require("react");
var import_jsx_runtime27 = require("react/jsx-runtime");
var import_jsx_runtime28 = require("react/jsx-runtime");
var import_jsx_runtime29 = require("react/jsx-runtime");
var import_jsx_runtime30 = require("react/jsx-runtime");
var import_jsx_runtime31 = require("react/jsx-runtime");
var import_react24 = require("react");
var import_jsx_runtime32 = require("react/jsx-runtime");
var import_jsx_runtime33 = require("react/jsx-runtime");
var __defProp2 = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp2 = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues2 = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp2.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps2 = (a, b) => __defProps(a, __getOwnPropDescs(b));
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
  var _a2;
  const brand = MARKETING_BRAND_LABELS[orgId];
  if (brand) return brand;
  return ((_a2 = resolveClientOrgs(clients).find((p) => p.id === orgId)) == null ? void 0 : _a2.label) || orgId;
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
var d = (kind, set) => ({ kind, set });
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
var STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);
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
var __defProp22 = Object.defineProperty;
var __defProps2 = Object.defineProperties;
var __getOwnPropDescs2 = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols2 = Object.getOwnPropertySymbols;
var __hasOwnProp22 = Object.prototype.hasOwnProperty;
var __propIsEnum2 = Object.prototype.propertyIsEnumerable;
var __defNormalProp2 = (obj, key, value) => key in obj ? __defProp22(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues3 = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp22.call(b, prop))
      __defNormalProp2(a, prop, b[prop]);
  if (__getOwnPropSymbols2)
    for (var prop of __getOwnPropSymbols2(b)) {
      if (__propIsEnum2.call(b, prop))
        __defNormalProp2(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps3 = (a, b) => __defProps2(a, __getOwnPropDescs2(b));
var VIDEO_SHAKE_MAX_PX = 0.5;
function videoShakeMessage(shake) {
  return `Video looks shaky (frame jitter ${shake.score.toFixed(2)} px, limit ${VIDEO_SHAKE_MAX_PX}). Generate the video again.`;
}
var K2 = new Uint32Array([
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
function galleryPickConfirmed(meta) {
  const m = meta && typeof meta === "object" ? meta : {};
  if (m.galleryConfirmed === true) return true;
  const attached = typeof m.imageSourceUrl === "string" ? m.imageSourceUrl.trim() : "";
  return attached.startsWith("https://");
}
var pass = (reason) => ({ pass: true, reason });
var skip = (reason) => ({ pass: true, skipped: true, reason });
function fold(verdicts, none, unmeasured, fail) {
  if (!verdicts.length) return pass(none);
  const bad = verdicts.filter((v) => typeof v.problem === "string" && v.problem !== "");
  if (bad.length) return __spreadValues3({ pass: false }, fail(bad));
  if (verdicts.every((v) => v.problem === null || v.problem === void 0)) return skip(unmeasured);
  return pass("Passed.");
}
var joinReasons = (bad) => bad.length === 1 ? String(bad[0].problem) : bad.map((b) => `${b.subject.label}: ${b.problem}`).join(" ");
var imageDirective2 = (set) => ({ kind: "image", set });
var IMAGE_DIRECTIVE2 = {
  addCaption: imageDirective2({ addCaption: true }),
  refitAddCaption: imageDirective2({ refit: "canvas", addCaption: true }),
  generateAddCaption: imageDirective2({ source: "generate", addCaption: true }),
  refitFramed: imageDirective2({ refit: "framed" }),
  gallery: imageDirective2({ source: "gallery" }),
  generateExact: imageDirective2({ source: "generate", exactSize: true }),
  refitCanvas: imageDirective2({ refit: "canvas" }),
  galleryExact: imageDirective2({ source: "gallery", exactSize: true }),
  galleryReplace: imageDirective2({ source: "gallery", replace: "unconfirmed" }),
  generateReplace: imageDirective2({ source: "generate", exactSize: true, replace: "unconfirmed" }),
  dropUnconfirmed: imageDirective2({ drop: "unconfirmed" })
};
var step2 = (label, directives, blocker) => ({ label, directives, blocker });
var IMAGE_CAPTION_LADDER2 = [
  step2("Add the caption band to the image (alt text from the nearest heading on a blog or newsletter picture)", [IMAGE_DIRECTIVE2.addCaption], "missing-generator-option"),
  step2("Refit the image to the canvas, then add the caption", [IMAGE_DIRECTIVE2.refitAddCaption], "missing-generator-option"),
  step2("Make a new image with the caption", [IMAGE_DIRECTIVE2.generateAddCaption], "missing-generator-option")
];
var IMAGE_FRAMED_LADDER2 = [
  step2("Refit to the platform canvas, framed", [IMAGE_DIRECTIVE2.refitFramed], "source-material"),
  step2("Pick another gallery image", [IMAGE_DIRECTIVE2.gallery], "missing-asset"),
  step2("Make a new image at the exact channel size", [IMAGE_DIRECTIVE2.generateExact], "missing-generator-option")
];
var IMAGE_SIZE_LADDER2 = [
  step2("Refit the media to the channel canvas", [IMAGE_DIRECTIVE2.refitCanvas], "source-material"),
  step2("Pick another gallery image at the channel size", [IMAGE_DIRECTIVE2.galleryExact], "missing-asset"),
  step2("Make a new image at the exact size", [IMAGE_DIRECTIVE2.generateExact], "missing-generator-option")
];
var IMAGE_GALLERY_LADDER2 = [
  step2("Swap the image for a confirmed pick from the brand gallery", [IMAGE_DIRECTIVE2.galleryReplace], "missing-asset"),
  step2("Make a new image at the exact size (Staff-made images are confirmed)", [IMAGE_DIRECTIVE2.generateReplace], "missing-generator-option"),
  step2("Drop the unconfirmed image so a person picks one", [IMAGE_DIRECTIVE2.dropUnconfirmed], "missing-asset")
];
var appliesTo = (o) => __spreadValues3({ kinds: o.kinds }, o.channels ? { channels: o.channels } : {});
function imageCaptionCheck(o) {
  return {
    id: "image.caption-required",
    version: 1,
    title: "Caption on the image",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.caption === "overlay" || s.caption === "alt");
      if (!subjects.length) return pass("Not required here.");
      const verdicts = subjects.map((s) => {
        if (s.caption === "alt") return { subject: s, problem: String(s.alt || "").trim().length >= 3 ? "" : `The ${s.label} has no alt text (its caption for readers and search).` };
        if (s.overlay === null || s.overlay === void 0) return { subject: s, problem: null };
        return { subject: s, problem: s.overlay ? "" : `The ${s.label} has no on-screen caption.` };
      });
      return fold(verdicts, "Not required here.", "Could not read the image marker.", (bad) => ({
        measured: bad.length === 1 ? bad[0].subject.caption === "alt" ? "no alt text" : "no caption" : `${bad.length} images without a caption`,
        limit: bad.every((b) => b.subject.caption === "alt") ? "alt text" : "caption band",
        reason: joinReasons(bad),
        blocker: "missing-asset"
      }));
    },
    howToPass: "Every image that needs a caption has one: the first image of a text+image social post carries our on-screen caption band, and every blog or newsletter picture has alt text of 3 or more characters.",
    manualFix: "Use Add caption on a social post (or pick a gallery image and add the caption to it); on a blog or newsletter picture, write its alt text.",
    ladder: IMAGE_CAPTION_LADDER2
  };
}
function imageFramedStillCheck(o) {
  return {
    id: "image.framed-still",
    version: 1,
    title: "Screenshot stills framed, not cropped",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.framed);
      return fold(
        subjects.map((s) => ({ subject: s, problem: s.stillProblem })),
        "Not required here.",
        "Framing not measured.",
        (bad) => ({ measured: "cover-cropped", limit: "framed", reason: joinReasons(bad), blocker: "source-material" })
      );
    },
    howToPass: "A screenshot still is framed on the brand background with nothing cropped.",
    manualFix: "Use Refit to platform canvas (framed) or Replace image.",
    ladder: IMAGE_FRAMED_LADDER2
  };
}
function imageGalleryConfirmedCheck(o) {
  return {
    id: "image.gallery-confirmed",
    version: 1,
    title: "Image confirmed from the gallery",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.gallery);
      const verdicts = subjects.map((s) => {
        if (s.confirmed === null || s.confirmed === void 0) return { subject: s, problem: null };
        return { subject: s, problem: s.confirmed ? "" : `The ${s.label} is not confirmed from the gallery${s.confirmProblem ? ` (${s.confirmProblem})` : ""}.` };
      });
      return fold(verdicts, "Not required here.", "Image source not known.", (bad) => ({
        measured: bad.length === 1 ? "unconfirmed" : `${bad.length} unconfirmed images`,
        limit: "gallery pick or confirmed source",
        reason: joinReasons(bad),
        blocker: "missing-asset"
      }));
    },
    howToPass: "Every image was picked from the brand gallery or its Fill suggestion was confirmed by a person, or it comes from a source the desk confirms (the brand's own storage or site, or its picture library), never a file hot-linked from another site.",
    manualFix: "Open the item and use Gallery (or Confirm on the suggested image); on a blog or newsletter, replace the picture with one from the gallery.",
    ladder: IMAGE_GALLERY_LADDER2
  };
}
var d2 = (kind, set) => ({ kind, set });
var WRITING_DIRECTIVE2 = {
  footer: d2("email", { repair: "footer" }),
  headers: d2("email", { repair: "unsubscribe-headers" }),
  rebuild: d2("email", { repair: "rebuild-footer" }),
  refreshSettings: d2("email", { refresh: "settings" }),
  refreshSender: d2("email", { refresh: "sender" }),
  senderCompany: d2("email", { senderFallback: "company" }),
  refreshSuppression: d2("publish", { refresh: "suppression" }),
  skipRecipient: d2("publish", { skipRecipient: true }),
  stopRecipient: d2("publish", { stopRecipient: true }),
  holdSettings: d2("publish", { hold: "settings" }),
  unlink: d2("link", { repair: "unlink-gone" }),
  rewrite: (target) => d2("text", { repair: "rewrite", target }),
  regenerate: d2("text", { repair: "regenerate", strict: true }),
  drop: (target) => d2("text", { repair: "drop-sentences", target }),
  dashes: d2("text", { repair: "dashes" }),
  firstPerson: d2("text", { repair: "first-person-singular" }),
  mergeFallbacks: d2("text", { repair: "merge-fallbacks" }),
  opener: d2("text", { repair: "opener" }),
  placeholderValues: d2("text", { repair: "placeholder-values" }),
  doubledWords: d2("text", { repair: "doubled-words" }),
  signOff: d2("text", { repair: "sign-off" }),
  subjectLength: d2("text", { repair: "subject-length" })
};
var AF_EXPECTED_VERTICAL = { width: 1080, height: 1920 };
var AF_PLATFORM_UI_BOTTOM_SHARE = 0.25;
var AF_NAME_BAR_BOTTOM_SHARE = 0.05520833333333333;
var AF_NAME_BAR_MAX_SHARE = 0.07;
var AF_MAX_UPSCALE_RATIO = 1.75;
var AF_UPSCALE_SLACK = 1e-3;
var AF_AV_SYNC_TOLERANCE_SEC = 0.25;
var afResult = (id, ok, severity, message, details = {}) => ({
  id,
  ok,
  severity,
  message,
  details
});
function checkOutputResolution(size, { vertical } = {}) {
  const id = "af.output.resolution";
  if (!size || !(size.width > 0) || !(size.height > 0)) return afResult(id, false, "blocker", "Output size could not be read.");
  const isVertical = vertical != null ? !!vertical : size.height > size.width;
  if (!isVertical) return afResult(id, true, "blocker", `Landscape output ${size.width}x${size.height}.`, { size });
  const ok = size.width === AF_EXPECTED_VERTICAL.width && size.height === AF_EXPECTED_VERTICAL.height;
  return afResult(
    id,
    ok,
    "blocker",
    ok ? "Vertical output is 1080x1920." : `Vertical output is ${size.width}x${size.height}; it must be 1080x1920.`,
    { size, expected: AF_EXPECTED_VERTICAL }
  );
}
function checkFeaturesDelivered(summary) {
  const id = "af.output.features";
  const s = summary || {};
  const ordered = s.featuresOrdered || [];
  if (!ordered.length) return afResult(id, true, "blocker", "No add-on features ordered.");
  if (s.manifestPresent === false) return afResult(id, false, "blocker", "Features were ordered but assembly recorded nothing.", { ordered });
  const missing3 = s.featuresNotApplied || [];
  return afResult(
    id,
    missing3.length === 0,
    "blocker",
    missing3.length ? `Ordered but not applied: ${missing3.join(", ")}.` : `All ${ordered.length} ordered features applied.`,
    { ordered, applied: s.featuresApplied || [], missing: missing3 }
  );
}
function checkCaptionsSafeZone({ captionsOrdered, captionsApplied, placement, nameBarShare = AF_NAME_BAR_BOTTOM_SHARE } = {}) {
  const id = "af.output.captions_safe";
  if (!captionsOrdered) return afResult(id, true, "blocker", "Captions not ordered.");
  if (!captionsApplied) return afResult(id, false, "blocker", "Captions were ordered and are not burned in.");
  if (!placement) return afResult(id, false, "blocker", "Captions are burned in but their placement was not recorded.");
  if (!placement.vertical) return afResult(id, true, "blocker", "Landscape captions (no platform-UI zone).", { placement });
  const problems = [];
  if (placement.bottomShare < AF_PLATFORM_UI_BOTTOM_SHARE)
    problems.push(`caption bottom at ${(placement.bottomShare * 100).toFixed(0)}% is inside the bottom ${AF_PLATFORM_UI_BOTTOM_SHARE * 100}% platform-UI zone`);
  if (placement.bottomShare <= nameBarShare) problems.push("captions overlap the name bar");
  if (nameBarShare > AF_NAME_BAR_MAX_SHARE) problems.push(`name bar is ${(nameBarShare * 100).toFixed(1)}% of the frame (max ${AF_NAME_BAR_MAX_SHARE * 100}%)`);
  return afResult(id, problems.length === 0, "blocker", problems.length ? problems.join("; ") : "Captions sit in the safe zone above the name bar.", {
    placement,
    nameBarShare
  });
}
function checkCropUpscale(panels) {
  const id = "af.output.crop_upscale";
  const list = panels || [];
  if (!list.length) return afResult(id, true, "blocker", "No crop recorded.");
  const over = [];
  list.forEach((p, i) => {
    const sw = Math.max(2, Number(p.srcW) || 2);
    const sh = Math.max(2, Number(p.srcH) || 2);
    const fill = Math.max(p.slotW / sw, p.slotH / sh);
    if (fill > AF_MAX_UPSCALE_RATIO + AF_UPSCALE_SLACK) over.push({ label: p.label || `panel ${i + 1}`, fill: Math.round(fill * 100) / 100 });
  });
  return afResult(
    id,
    over.length === 0,
    "blocker",
    over.length ? `${over.map((o) => `${o.label} is scaled ${o.fill}x`).join("; ")}; the most a crop may be scaled is ${AF_MAX_UPSCALE_RATIO}x.` : `Every crop is scaled ${AF_MAX_UPSCALE_RATIO}x or less.`,
    { over, max: AF_MAX_UPSCALE_RATIO }
  );
}
function checkAvSync(d22, toleranceSec = AF_AV_SYNC_TOLERANCE_SEC) {
  const id = "af.output.av_sync";
  if (!d22 || d22.v == null || d22.a == null) return afResult(id, true, "blocker", "Stream durations not measured.");
  const gap = Math.abs(d22.v - d22.a);
  const ok = gap <= toleranceSec;
  return afResult(
    id,
    ok,
    "blocker",
    ok ? "Audio and video end together." : `Audio and video lengths differ by ${gap.toFixed(2)}s (max ${toleranceSec}s).`,
    { video: d22.v, audio: d22.a, gap, tolerance: toleranceSec }
  );
}
var OTHER_BRAND_RUN_MIN = 6;
var STOP2 = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);
function otherBrandStems(text) {
  return (String(text || "").toLowerCase().replace(/https?:\/\/\S+/g, " ").replace(/[’']s\b/g, "").match(/[\p{L}\p{N}]+/gu) || []).filter((w) => !STOP2.has(w)).map((w) => {
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
    if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
    if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
    if (w.length > 3 && w.endsWith("es") && /(ch|sh|x|ss)es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    return w;
  });
}
function otherBrandUnits(text) {
  return String(text || "").split("\n").flatMap((l) => l.split(new RegExp("(?<=[.!?\u2026])\\s+"))).map((x) => x.trim()).filter(Boolean);
}
function escape(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function nameIn(text, name) {
  return new RegExp(`(^|[^\\p{L}\\p{N}])${escape(name)}($|[^\\p{L}\\p{N}])`, "iu").test(text);
}
function contains(hay, needle) {
  if (!needle.length || needle.length > hay.length) return false;
  for (let i = 0; i + needle.length <= hay.length; i++) if (needle.every((w, j) => hay[i + j] === w)) return true;
  return false;
}
function longestRun(a, b) {
  let best = 0;
  const prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    let diag = 0;
    for (let j = 1; j <= b.length; j++) {
      const up = prev[j];
      prev[j] = a[i - 1] === b[j - 1] ? diag + 1 : 0;
      if (prev[j] > best) best = prev[j];
      diag = up;
    }
  }
  return best;
}
function unitCarriesLine(unit, line) {
  const l = otherBrandStems(line);
  if (!l.length) return false;
  const u = otherBrandStems(unit);
  if (l.length === 1) return u.length === 1 && u[0] === l[0];
  if (l.length <= 4) return contains(u, l);
  return longestRun(u, l) >= Math.min(l.length, OTHER_BRAND_RUN_MIN);
}
function findOtherBrandLines(text, others, own = {}) {
  const units = (Array.isArray(text) ? text : [text]).flatMap((t2) => otherBrandUnits(t2));
  const ownNames = new Set((own.names || []).map((n) => String(n || "").trim().toLowerCase()).filter(Boolean));
  const ownLines = new Set((own.lines || []).map((l) => otherBrandStems(l).join(" ")).filter(Boolean));
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (h) => {
    const k = `${h.brand}|${h.kind}|${h.term.toLowerCase()}`;
    if (!seen.has(k)) seen.add(k), hits.push(h);
  };
  for (const o of others) {
    for (const raw of o.names) {
      const name = String(raw || "").trim();
      if (name.length < 3 || ownNames.has(name.toLowerCase())) continue;
      const unit = units.find((u) => nameIn(u, name));
      if (unit) add({ brand: o.brand, kind: "name", term: name, excerpt: unit.slice(0, 160) });
    }
    for (const raw of o.lines) {
      const line = String(raw || "").trim();
      const key = otherBrandStems(line).join(" ");
      if (!key || ownLines.has(key)) continue;
      const unit = units.find((u) => unitCarriesLine(u, line));
      if (unit) add({ brand: o.brand, kind: "line", term: line.slice(0, 160), excerpt: unit.slice(0, 160) });
    }
  }
  return hits;
}
var MB = 1024 * 1024;
var GB = 1024 * MB;
var SHORT_FORM_SAFE_ZONE = {
  top: 0.125,
  bottom: 0.34,
  left: 0.11,
  right: 0.28,
  note: "Ads-template figures (TikTok In-Feed, Meta Reels). Organic help publishes no pixels."
};
var FEED_SAFE_ZONE = { top: 0.04, bottom: 0.04, left: 0.04, right: 0.04, note: "HOUSE edge inset." };
var GBP_SQUARE_SAFE_ZONE = {
  top: 0.125,
  bottom: 0.125,
  left: 0.04,
  right: 0.04,
  note: "HOUSE centered 4:3 box (a 1:1 to 4:3 center crop removes 12.5% top and bottom). Live crop unconfirmed."
};
var HOUSE_SHORT = { minDurationSec: 25, maxDurationSec: 62 };
var HOUSE_LONG = { minDurationSec: 55, maxDurationSec: 95 };
var VERTICAL_720_FALLBACK = { width: 720, height: 1280, note: "720x1280 OOM fallback (video/layout.ts)" };
var CREATIVE_PRESETS = [
  {
    id: "tiktok-video",
    label: "TikTok video",
    channel: "tiktok",
    formats: ["short", "reel"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://developers.tiktok.com/docs/en/content-posting-api-media-transfer-guide
    mimes: ["video/mp4", "video/quicktime", "video/webm"],
    caps: { maxBytes: 4 * GB, minWidth: 360, minHeight: 360, maxSide: 4096, minFps: 23, maxFps: 60, maxDurationSec: 600 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "TikTok Content Posting API media guide. 1080x1920 is the usual full-screen target, not a cited organic rule."
  },
  {
    id: "instagram-reel",
    label: "Instagram Reel",
    channel: "instagram",
    formats: ["reel", "short"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    // https://help.instagram.com/1038071743007909 (min 30 fps, min 720 px)
    mimes: ["video/mp4", "video/quicktime"],
    caps: { maxBytes: 300 * MB, minWidth: 720, maxWidth: 1920, minFps: 23, maxFps: 60, minDurationSec: 3, maxDurationSec: 900 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "Instagram Graph API Reels: MP4/MOV, 3s to 15 min, 300 MB, max width 1920."
  },
  {
    id: "instagram-story-video",
    label: "Instagram Story video",
    channel: "instagram",
    formats: ["story"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    mimes: ["video/mp4", "video/quicktime"],
    caps: { maxBytes: 100 * MB, maxWidth: 1920, minDurationSec: 3, maxDurationSec: 60 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "Instagram Graph API Stories video: 3 to 60s, 100 MB, max width 1920."
  },
  {
    id: "instagram-story-image",
    label: "Instagram Story image",
    channel: "instagram",
    formats: ["story"],
    kind: "image",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    mimes: ["image/jpeg"],
    caps: { maxBytes: 8 * MB },
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "Instagram Graph API Stories image: JPEG, 8 MB, 9:16 recommended."
  },
  {
    id: "instagram-feed",
    label: "Instagram feed image",
    channel: "instagram",
    formats: ["feed", "carousel"],
    kind: "image",
    width: 1080,
    height: 1350,
    aspect: "4:5",
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    // JPEG, 8 MB, aspect 4:5 to 1.91:1, width 320 to 1440. PNG is accepted at publish (platform
    // transcodes) but the API documents JPEG, so approve asks for JPEG on new renders.
    mimes: ["image/jpeg", "image/png"],
    caps: { maxBytes: 8 * MB, minWidth: 320, maxWidth: 1440 },
    safeZone: FEED_SAFE_ZONE,
    source: "Instagram Graph API image: JPEG, 8 MB, 4:5 to 1.91:1, width 320 to 1440."
  },
  {
    id: "youtube-short",
    label: "YouTube Short",
    channel: "youtube",
    formats: ["short"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://support.google.com/youtube/answer/15424877 (up to 3 min), /10059070 (1080p app cap)
    mimes: ["video/mp4", "video/quicktime", "video/webm"],
    caps: { maxDurationSec: 180 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "YouTube Shorts: square or vertical, up to 3 min. Shorts player safe pixels are unknown."
  },
  {
    id: "youtube-long",
    label: "YouTube video",
    channel: "youtube",
    formats: ["video", "feed"],
    kind: "video",
    width: 1920,
    height: 1080,
    aspect: "16:9",
    accept: [{ width: 1280, height: 720, note: "1280x720 RAM fallback (official 720p size)" }],
    // https://support.google.com/youtube/answer/6375112 (16:9, 1920x1080 and 1280x720 listed)
    mimes: ["video/mp4", "video/quicktime", "video/webm"],
    caps: {},
    house: HOUSE_LONG,
    safeZone: FEED_SAFE_ZONE,
    source: "YouTube upload: 16:9, 1920x1080 recommended, 1280x720 listed. Max duration not limiting here."
  },
  {
    id: "youtube-thumbnail",
    label: "YouTube thumbnail",
    channel: "youtube",
    // Selected with `thumbnail: true`, not by format.
    formats: ["video"],
    kind: "image",
    width: 1920,
    height: 1080,
    aspect: "16:9",
    accept: [
      { width: 1280, height: 720, note: "official minimum 1280x720 for the Staff check" },
      { width: 1600, height: 900, note: "current 16:9 canvas" }
    ],
    // https://support.google.com/youtube/answer/72431 (JPG/PNG, 50 MB desktop, min width 640)
    // HOUSE: Staff keeps a 2 MB cap (youtube-staff.ts) until storage allows more.
    mimes: ["image/jpeg", "image/png"],
    // Official minimum width 640. The 1280x720 floor is the existing HOUSE Staff check (youtube-staff.ts).
    caps: { maxBytes: 2 * MB, minWidth: 640 },
    safeZone: FEED_SAFE_ZONE,
    source: "YouTube thumbnail: JPG/PNG, 50 MB official, 2 MB HOUSE Staff cap, min width 640 (HOUSE 1280x720)."
  },
  {
    id: "facebook-feed",
    label: "Facebook feed image",
    channel: "facebook",
    formats: ["feed", "carousel"],
    kind: "image",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    accept: [
      { width: 1080, height: 1350, note: "4:5 option (Meta Feed ads recommend 4:5)" },
      { width: 1440, height: 1800, note: "4:5 option at the ads-guide size" }
    ],
    // https://developers.facebook.com/docs/graph-api/reference/page/photos/ (10 MB; PNG under 1 MB recommended)
    mimes: ["image/jpeg", "image/png", "image/gif", "image/bmp", "image/tiff"],
    caps: { maxBytes: 10 * MB },
    safeZone: FEED_SAFE_ZONE,
    source: "Facebook Page photos: JPEG/PNG/GIF/BMP/TIFF, 10 MB. No organic aspect rule; 1:1 and 4:5 both valid."
  },
  {
    id: "linkedin-image",
    label: "LinkedIn image",
    channel: "linkedin",
    formats: ["feed"],
    kind: "image",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    accept: [{ width: 1080, height: 1350, note: "4:5 option" }],
    // https://www.linkedin.com/help/linkedin/answer/a527229 (5 MB, min 552x276, aspect 3:1 to 4:5)
    mimes: ["image/jpeg", "image/png", "image/gif"],
    caps: { maxBytes: 5 * MB, minWidth: 552, minHeight: 276 },
    safeZone: FEED_SAFE_ZONE,
    source: "LinkedIn photo post: 5 MB, min 552x276, aspect 3:1 to 4:5."
  },
  {
    id: "linkedin-link",
    label: "LinkedIn link preview",
    channel: "linkedin",
    formats: ["feed"],
    kind: "image",
    width: 1200,
    height: 627,
    aspect: "1.91:1",
    // https://www.linkedin.com/help/linkedin/answer/a563309 and /a521928 (1.91:1, 1200x627, 5 MB)
    mimes: ["image/jpeg", "image/png"],
    caps: { maxBytes: 5 * MB, minWidth: 200 },
    safeZone: FEED_SAFE_ZONE,
    source: "LinkedIn link preview: 1.91:1 at 1200x627, 5 MB. Used when the post has a linkUrl."
  },
  {
    id: "gbp-photo",
    label: "Google Business photo",
    channel: "google_business",
    formats: ["feed"],
    kind: "image",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    // https://support.google.com/business/answer/6103862 (JPG/PNG, 10 KB to 5 MB, rec 720x720, min 250x250)
    // The posts API publishes no post aspect. A 4:3 crop is observed by third parties, not official.
    mimes: ["image/jpeg", "image/png"],
    // Official hard minimum is 250x250; 720x720 is Google's recommendation (the preset target covers it).
    caps: { maxBytes: 5 * MB, minBytes: 10 * 1024, minWidth: 250, minHeight: 250 },
    safeZone: GBP_SQUARE_SAFE_ZONE,
    source: "Google Business photos: JPG/PNG, 10 KB to 5 MB, min 250x250, 720x720 recommended."
  },
  {
    id: "gbp-photo-4x3",
    label: "Google Business photo (4:3)",
    channel: "google_business",
    formats: ["feed"],
    kind: "image",
    width: 1200,
    height: 900,
    aspect: "4:3",
    // Same official file rules as gbp-photo. 4:3 is the default (SOCIAL_GBP_4X3=0 falls back to 1:1); a 1:1 post letterboxed live.
    mimes: ["image/jpeg", "image/png"],
    caps: { maxBytes: 5 * MB, minBytes: 10 * 1024, minWidth: 250, minHeight: 250 },
    safeZone: FEED_SAFE_ZONE,
    source: "Google Business photos file rules; 4:3 canvas is the default."
  },
  // PLAT-476: listed so Staff can name these types. No official numbers were cited yet, so caps are
  // empty and verified is false. Fill them in only from the platform's own page.
  {
    id: "linkedin-video",
    label: "LinkedIn video (unverified)",
    channel: "linkedin",
    formats: ["video"],
    kind: "video",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    mimes: ["video/mp4"],
    caps: {},
    safeZone: FEED_SAFE_ZONE,
    source: "UNVERIFIED: no LinkedIn page cited yet. 1080x1080 is the HOUSE render target.",
    rendererWired: false,
    verified: false
  },
  {
    id: "facebook-reel",
    label: "Facebook Reel (unverified)",
    channel: "facebook",
    formats: ["reel", "short"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    mimes: ["video/mp4"],
    caps: {},
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "UNVERIFIED: no Facebook Reels publishing page cited yet. 1080x1920 is the HOUSE 9:16 target.",
    rendererWired: false,
    verified: false
  },
  {
    id: "gbp-video",
    label: "Google Business video (unverified)",
    channel: "google_business",
    formats: ["video"],
    kind: "video",
    width: 1920,
    height: 1080,
    aspect: "16:9",
    mimes: ["video/mp4"],
    caps: {},
    safeZone: FEED_SAFE_ZONE,
    source: "UNVERIFIED: no Google Business video page cited yet. 16:9 1920x1080 is the HOUSE target.",
    rendererWired: false,
    verified: false
  }
];
function gbp4x3Enabled(env = process.env) {
  return !/^(0|false|no|off)$/i.test(String(env.SOCIAL_GBP_4X3 || "").trim());
}
function creativePresetFor(input) {
  const byId = (id) => CREATIVE_PRESETS.find((p) => p.id === id) || null;
  const fmt2 = String(input.format || "feed");
  if (input.thumbnail) return input.channel === "youtube" ? byId("youtube-thumbnail") : null;
  if (input.channel === "linkedin" && input.kind === "image") {
    return input.linkUrl ? byId("linkedin-link") : byId("linkedin-image");
  }
  if (input.channel === "google_business") {
    if (input.kind !== "image") return null;
    return gbp4x3Enabled(input.env) ? byId("gbp-photo-4x3") : byId("gbp-photo");
  }
  if (input.channel === "youtube") {
    if (input.kind !== "video") return null;
    return fmt2 === "short" ? byId("youtube-short") : byId("youtube-long");
  }
  if (input.channel === "instagram") {
    if (fmt2 === "story") return input.kind === "video" ? byId("instagram-story-video") : byId("instagram-story-image");
    if (input.kind === "video") return byId("instagram-reel");
    return byId("instagram-feed");
  }
  if (input.channel === "tiktok") return input.kind === "video" ? byId("tiktok-video") : null;
  if (input.channel === "facebook") return input.kind === "image" ? byId("facebook-feed") : null;
  return null;
}
var HOUSE_TONE = "Plain words. No em or en dashes. Answer first. No invented stats or offers.";
var COMPANY_BRAND_INTAKES = {
  pavilion: {
    brandName: "Pavilion",
    websiteUrl: "https://onpavilion.com",
    pitch: [
      "Operating system for PTOs, Booster Clubs, and School Organizations.",
      "One build gives a school group its public site, a family login for parents, and Staff for volunteers.",
      "$2,000 to build. $75/mo care."
    ].join("\n"),
    competitors: [
      { name: "MemberHub", url: "https://www.memberhub.com" },
      { name: "Membership Toolkit", url: "https://www.membershiptoolkit.com" },
      { name: "Givebacks", url: "https://www.givebacks.com" }
    ],
    vibePreset: "Warm & Community-led",
    vibeNotes: HOUSE_TONE
  },
  businessrocket: {
    brandName: "Business Rocket",
    websiteUrl: "https://businessrocket.ai",
    pitch: [
      "Custom 3-surface web systems: public site, client portal, and staff dispatch, built for Northern Virginia trade contractors.",
      "Serving Loudoun, Fairfax, and Prince William.",
      "We win on one product with website, member portal, and staff portal, not on price."
    ].join("\n"),
    competitors: [{ name: "Bytes WebWorks" }, { name: "Worthey Websites" }, { name: "Occoquan Digital" }],
    vibePreset: "Professional & Trustworthy",
    vibeNotes: HOUSE_TONE
  },
  auraflux: {
    brandName: "AuraFlux",
    websiteUrl: "https://auraflux.co",
    pitch: [
      "We record your live viewers while you stream and turn the peaks into Shorts.",
      "For streamers on YouTube, Twitch, and Kick, and the agencies that run their channels.",
      "Clips publish to YouTube Shorts, TikTok, and Reels."
    ].join("\n"),
    competitors: [
      { name: "Opus Clip", url: "https://www.opus.pro" },
      { name: "Klap", url: "https://klap.app" },
      { name: "Vidyo.ai", url: "https://vidyo.ai" }
    ],
    vibePreset: "Bold & Disruptive",
    vibeNotes: HOUSE_TONE
  },
  // PLAT-871: Rob Gregory's personal brand. Only what robertcgregory.com states about him.
  rcg: {
    brandName: "Rob Gregory",
    websiteUrl: "https://robertcgregory.com",
    pitch: [
      "I am Rob Gregory, founder of HSKRG and Business Rocket.",
      "On robertcgregory.com I document AI data-training and creator platforms, how their screening works, and which projects are open.",
      "I am an independent referral partner for some of those platforms and say so wherever I link to one."
    ].join("\n"),
    competitors: [],
    vibePreset: "Professional & Trustworthy",
    vibeNotes: `${HOUSE_TONE} First person singular: I, my, me. Never we, our or us.`
  }
};
var LEGACY_CUSTOMER_INTAKES = {
  flooringclearancewarehouse: {
    brandName: "Flooring Clearance Warehouse",
    websiteUrl: "https://flooringclearancewarehouse.com",
    pitch: [
      "Calgary flooring showroom for laminate, hardwood, LVP, and clearance stock.",
      "Shop samples under real light, then buy what is on the rack.",
      "Showroom: #106, 1135-64th Ave SE. Call (403) 724-2516."
    ].join("\n"),
    competitors: [
      { name: "Flooring Superstores" },
      { name: "The Home Depot (flooring)" },
      { name: "Carpet One Floor & Home" }
    ],
    vibePreset: "Warm & Community-led",
    vibeNotes: HOUSE_TONE
  },
  cashforjunkcarscalgary: {
    brandName: "Cash for Junk Cars Calgary",
    websiteUrl: "https://cashforjunkcarscalgary.ca",
    pitch: [
      "Cash for junk and scrap cars in Calgary with free tow.",
      "High-intent local lead gen: call or form for a quote, then we pick up.",
      "Same-day removal when the car is ready."
    ].join("\n"),
    competitors: [
      { name: "CashForCars" },
      { name: "Pick-n-Pull" },
      { name: "Local scrap and tow cash buyers" }
    ],
    vibePreset: "Professional & Trustworthy",
    vibeNotes: HOUSE_TONE
  }
};
function cloneIntake(known) {
  return __spreadProps3(__spreadValues3({}, known), { competitors: known.competitors.map((c) => __spreadValues3({}, c)) });
}
function companyBrandIntake(product) {
  return cloneIntake(COMPANY_BRAND_INTAKES[product]);
}
var BRAND_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];
function brandDisplayName(product) {
  const key = String(product || "").trim().toLowerCase();
  return BRAND_PRODUCTS.includes(key) ? companyBrandIntake(key).brandName : "";
}
function brandHost(product) {
  try {
    return new URL(companyBrandIntake(product).websiteUrl || "").hostname.replace(/^www\./, "").toLowerCase();
  } catch (e) {
    return "";
  }
}
function brandIdentityNames(product) {
  const host = brandHost(product);
  const label = host.split(".")[0] || "";
  return [...new Set([brandDisplayName(product), label, host].filter(Boolean))];
}
var SOCIAL_CHANNEL_RULES = {
  facebook: {
    label: "Facebook",
    provider: "meta",
    formats: ["feed", "carousel"],
    captionMax: 63206,
    maxImages: 10,
    media: "none",
    supportsPrivate: true,
    canDelete: true,
    available: true
  },
  instagram: {
    label: "Instagram",
    provider: "meta",
    formats: ["feed", "carousel", "story", "reel"],
    captionMax: 2200,
    maxImages: 10,
    media: "image_or_video",
    supportsPrivate: false,
    canDelete: false,
    available: true
  },
  youtube: {
    label: "YouTube",
    provider: "youtube",
    formats: ["video", "short"],
    captionMax: 5e3,
    titleMax: 100,
    maxImages: 0,
    media: "video",
    supportsPrivate: true,
    canDelete: true,
    available: true
  },
  tiktok: {
    label: "TikTok",
    provider: "tiktok",
    formats: ["video"],
    captionMax: 2200,
    maxImages: 0,
    media: "video",
    supportsPrivate: true,
    canDelete: false,
    available: true
  },
  google_business: {
    label: "Google Business Profile",
    provider: "google_business",
    formats: ["feed"],
    captionMax: 1500,
    maxImages: 1,
    media: "none",
    supportsPrivate: false,
    canDelete: true,
    available: true
  },
  linkedin: {
    label: "LinkedIn",
    provider: "linkedin",
    formats: ["feed"],
    captionMax: 3e3,
    maxImages: 1,
    media: "none",
    supportsPrivate: false,
    canDelete: true,
    available: true
  }
};
function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch (e) {
    return false;
  }
}
var YOUTUBE_TITLE_MAX = 70;
function youtubeTitle(post) {
  return (post.title || "").replace(/[<>]/g, "").trim().slice(0, SOCIAL_CHANNEL_RULES.youtube.titleMax);
}
var PAIN_TITLE = /^(stop|tired of|are you|discover|demonstrate|showcase|educate|transform|see how|show how|difficulty|lack of|struggling|fragmented)\b/i;
var YOUTUBE_INTERNAL_PAGE_NAMES = [
  "school client staff",
  "client staff home",
  "client staff",
  "family member hub",
  "member hub",
  "customer video home",
  "create video job",
  "peaks discovery",
  "staff workspace",
  "client member portal",
  "customer marketing website",
  "pto membership roster",
  // Staff home section labels (multi-word; safe for substring match)
  "day to day",
  "staff home",
  "programs & events",
  "comms & marketing",
  "the store"
];
var YOUTUBE_STAFF_NAV_SECTION_LABELS = [
  "day to day",
  "families",
  "programs",
  "programs & events",
  "money",
  "the store",
  "comms & marketing",
  "website",
  "site",
  "help",
  "staff home"
];
function findYoutubeInternalPageName(text) {
  const lower = String(text || "").toLowerCase();
  const direct = YOUTUBE_INTERNAL_PAGE_NAMES.find((name) => lower.includes(name));
  if (direct) return direct;
  const hits = [];
  for (const label of YOUTUBE_STAFF_NAV_SECTION_LABELS) {
    if (label.includes(" ")) {
      if (lower.includes(label)) hits.push(label);
    } else if (new RegExp(`\\b${label}\\b`, "i").test(text)) {
      hits.push(label);
    }
  }
  const unique = [...new Set(hits)];
  const multi = unique.filter((h) => h.includes(" "));
  const short = unique.filter((h) => !h.includes(" "));
  if (multi.length >= 1 && short.length >= 2) return unique.slice(0, 3).join(", ");
  if (short.length >= 4) return unique.slice(0, 3).join(", ");
  return null;
}
function normTitle(value) {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}
function sameBrief(title, brief) {
  const a = normTitle(title).replace(/[.?!]+$/g, "");
  const b = normTitle(brief).replace(/[.?!]+$/g, "");
  if (!a || !b) return false;
  if (a === b) return true;
  return a.length >= 24 && (b.startsWith(a) || a.startsWith(b));
}
function youtubeTitleBlocked(title, context) {
  const text = title.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
  if (!text) return null;
  if (text.length > YOUTUBE_TITLE_MAX) return "YouTube title is over 70 characters.";
  if (/[.?!]$/.test(text) || PAIN_TITLE.test(text)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.topic) && sameBrief(text, context.topic)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.brief) && sameBrief(text, context.brief)) return "YouTube title repeats the topic brief.";
  if (findYoutubeInternalPageName(text)) {
    return "YouTube title uses an internal page name.";
  }
  const key = normTitle(text);
  if (((context == null ? void 0 : context.queuedTitles) || []).some((other) => normTitle(other) === key)) {
    return "YouTube title duplicates another queued video.";
  }
  return null;
}
var TAG_STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had dont don\u2019t it\u2019s that\u2019s youre you\u2019re lets let\u2019s".split(" ")
);
var KNOWN_FILLER_HOOKS = [
  "Rosters and payments stay together for the PTO.",
  "The board can see who joined and who paid.",
  "Account, children, calendar, shop, and surveys stay together.",
  "Parents stop opening a different app for each one.",
  "School activities, the calendar, and the shop stay in one parent place.",
  "One account covers what the school needs next.",
  "School calendars and payments stay in one parent place.",
  "Families see what is due without a second login.",
  "Unsure which Staff tool to open first?",
  `${brandDisplayName("pavilion")} puts the school day in one clear place.`,
  "Dispatch updates land while the crew is still on the job.",
  "The office and the field see the same status.",
  "Customers get a portal they will actually use.",
  "Job updates and requests stay in one place.",
  "The website does the daily work, not just the brochure.",
  "Leads get a next step instead of a dead page.",
  "A working site answers leads while the team is on a job.",
  "Customers and the office share one live conversation.",
  "Customers see job status as it changes.",
  "They open one portal instead of calling the office.",
  "Quotes, scheduling, and the customer portal share one system.",
  "A static page cannot do that work.",
  "Client messages and job status live in one place.",
  "Nothing sits in a second inbox the crew never sees.",
  "Customers see job status and can send a service request.",
  "A missed call does not have to become a lost lead.",
  "The site is built to bring in the next client.",
  "It does more than sit there looking finished.",
  "Customers open the job and see where it stands.",
  "They are not left waiting for a callback.",
  "Leads, jobs, and follow-up stay in one connected system.",
  "Work does not fall between separate tools.",
  "Jobs and the customers you serve stay in one desk.",
  "The office sees the same work the field sees.",
  "The site and the jobs run in one system.",
  "Leads do not die on a page that cannot reply.",
  "The next Short starts from a brief, not a blank page.",
  "The plan and the job stay on one path.",
  "Peaks, jobs, and channels stay in one creator hub.",
  "You stop keeping a tab open for each step.",
  "See what viewers are watching while you are still live.",
  "Post that moment instead of guessing later.",
  "See which live moments people watch again.",
  "Those are the clips worth posting.",
  "Catch the peak moment while the stream is still live.",
  "Turn that moment into something people can share.",
  "Live engagement becomes a Short people can share.",
  "You do not wait until the stream is over to start.",
  "Share the peak before a long edit gets in the way.",
  "The moment is still the moment people came for.",
  "The best minutes of a live stream become a Short you can post.",
  "You are not hunting through the whole recording.",
  "Here is the walkthrough.",
  "The work is on one page.",
  "Quotes, jobs, and follow-up stay in one system.",
  "The crew and the office see the same work.",
  "Quotes, jobs, and follow-up share one desk.",
  "Nothing waits in a tool the crew does not open.",
  "The best minute of a live stream is ready to post.",
  "You do not scrub the whole recording to find it.",
  "A shorter cut of the live stream is ready to share.",
  "The moment people stayed for is the moment you post.",
  "The school week stays in one place for parents.",
  "Dates, payments, and updates are on the same page.",
  "School news and payments stay together.",
  "Parents see what is next without another login.",
  "See the site, the portal, and the staff desk.",
  "The walkthrough covers the marketing site, the customer portal, and the staff desk."
];
function normFiller(text) {
  return String(text || "").toLowerCase().replace(/[’']/g, "'").replace(/[^\p{L}\p{N}' ]+/gu, " ").replace(/\s+/g, " ").trim();
}
function knownFillerHookIn(line) {
  const text = normFiller(line);
  if (!text) return "";
  for (const hook of KNOWN_FILLER_HOOKS) {
    const h = normFiller(hook);
    if (h && text.startsWith(h)) return hook;
  }
  return "";
}
function validateSocialPost(post) {
  var _a2, _b;
  const rule = SOCIAL_CHANNEL_RULES[post.channel];
  if (!rule) return [`Unknown channel ${String(post.channel)}.`];
  const problems = [];
  const images = (_a2 = post.imageUrls) != null ? _a2 : [];
  const video = ((_b = post.videoUrl) == null ? void 0 : _b.trim()) || "";
  if (!rule.available) problems.push(`${rule.label} publishing is not available yet.`);
  if (!rule.formats.includes(post.format)) {
    problems.push(`${rule.label} does not support ${post.format} posts. Use ${rule.formats.join(", ")}.`);
  }
  if (post.caption.length > rule.captionMax) {
    problems.push(`${rule.label} captions are limited to ${rule.captionMax} characters.`);
  }
  const coverBesideVideo = rule.media === "video" && Boolean(video);
  if (!coverBesideVideo && images.length > rule.maxImages) {
    problems.push(
      rule.maxImages === 0 ? `${rule.label} posts take a video, not images.` : `${rule.label} takes at most ${rule.maxImages} image${rule.maxImages === 1 ? "" : "s"}.`
    );
  }
  for (const url of [...images, ...video ? [video] : [], ...post.linkUrl ? [post.linkUrl] : []]) {
    if (!isHttpsUrl(url)) problems.push(`${url} is not a public https URL.`);
  }
  if (rule.media === "video" && !video) problems.push(`${rule.label} needs a video.`);
  if (rule.media === "image_or_video" && !video && images.length === 0) {
    problems.push(`${rule.label} needs an image or a video.`);
  }
  if (post.format === "carousel" && images.length < 2) problems.push("A carousel needs at least 2 images.");
  if (post.format === "reel" && !video) problems.push("A reel needs a video.");
  if (post.format === "story" && images.length + (video ? 1 : 0) !== 1) {
    problems.push("A story takes exactly one image or one video.");
  }
  if (post.channel === "instagram" && video && post.format !== "reel" && post.format !== "story") {
    problems.push("Instagram videos post as a reel or a story.");
  }
  if (post.channel === "youtube" && !youtubeTitle(post)) problems.push("YouTube needs a title.");
  if (post.channel === "youtube" && post.title) {
    const reason = youtubeTitleBlocked(post.title, {
      topic: post.topic,
      brief: post.brief,
      queuedTitles: post.queuedTitles
    });
    if (reason) problems.push(reason);
  }
  if (post.channel === "youtube" && !post.caption.trim()) problems.push("YouTube needs a description.");
  if (post.channel === "youtube" && post.format !== "short" && post.format !== "reel" && !post.thumbnailUrl) {
    problems.push("YouTube needs a thumbnail.");
  }
  if (post.channel === "youtube" && post.thumbnailUrl && !isHttpsUrl(post.thumbnailUrl)) {
    problems.push("YouTube thumbnail must be a public https URL.");
  }
  if (post.channel === "google_business" && !post.caption.trim()) {
    problems.push("Google Business Profile posts need text.");
  }
  if (post.channel === "facebook" && !post.caption.trim() && images.length === 0 && !post.linkUrl) {
    problems.push("Facebook posts need text, a link, or an image.");
  }
  if (post.channel === "linkedin" && !post.caption.trim()) problems.push("LinkedIn posts need text.");
  if (post.visibility === "private" && !rule.supportsPrivate) {
    problems.push(`${rule.label} has no private posts. Publish publicly and delete it afterwards.`);
  }
  return problems;
}
function socialChannelOf(network) {
  const n = String(network || "").trim().toLowerCase();
  if (n === "meta" || n === "facebook") return "facebook";
  if (n === "gbp" || n === "google_business" || n === "google-business") return "google_business";
  if (n === "instagram" || n === "linkedin" || n === "youtube" || n === "tiktok") return n;
  return null;
}
var CONFORM_PRESET_IDS = CREATIVE_PRESETS.filter((p) => p.verified !== false).map((p) => p.id);
var BUSINESSROCKET = [
  {
    id: "br-marketing-site",
    brand: "businessrocket",
    title: "Customer marketing website",
    problem: "Trade businesses lose leads on a static brochure site that cannot take jobs or show live status.",
    solution: "We build a branded marketing site on their domain with clear offers and conversion paths.",
    offerPath: "/contact",
    visualHint: "Trade contractor at a desk with paper plans and a closed laptop, hard hat and coffee nearby, no screen facing the camera, natural office light",
    surface: "Marketing site"
    // PLAT-631 item 5: no proof image here. The old one was a Cash for Junk Cars (client) screenshot.
  },
  {
    id: "br-client-portal",
    brand: "businessrocket",
    title: "Client member portal",
    problem: "Customers chase job updates by phone and email because they have no place to see status and billing.",
    solution: "A client portal on their host for plans, billing, reports, and support in one login.",
    offerPath: "/contact",
    visualHint: "Over-the-shoulder of a contractor at a desk, monitor angled away so only the dark bezel edge shows, paperwork in focus, natural office light",
    surface: "Member / client portal"
  }
];
var PAVILION2 = [
  {
    id: "pv-member-hub",
    brand: "pavilion",
    title: "Family member hub",
    problem: "Parents bounce between calendar apps, payment links, and Facebook for school life.",
    solution: "One member hub for account, students, calendar, store, surveys, and help.",
    offerPath: "/contact",
    visualHint: "Parent at a kitchen table reviewing school papers, tablet face-down beside a coffee mug, warm home light",
    surface: "Member portal",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/member-hub.png"
  },
  {
    id: "pv-client-staff",
    brand: "pavilion",
    title: "School Client Staff",
    problem: "Board volunteers do not know which Staff workspace to open first.",
    solution: "One Staff desk for inbox, membership, programs, payments, the website, and help docs.",
    offerPath: "/contact",
    visualHint: "School office desk with folders and a closed laptop, monitor angled away from the camera, soft daylight",
    surface: "Client Staff",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-home.png"
  },
  {
    id: "pv-memberships",
    brand: "pavilion",
    title: "PTO membership roster",
    problem: "PTO boards chase rosters across spreadsheets and lose who paid or joined.",
    solution: "Membership roster with email and WhatsApp groups inside Client Staff.",
    offerPath: "/contact",
    visualHint: "Volunteer sorting membership cards and a printed list on a desk, laptop closed, no screen facing the camera",
    surface: "Client Staff Memberships",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-memberships.png"
  },
  {
    id: "pv-programs",
    brand: "pavilion",
    title: "Enrichment programs",
    problem: "Enrichment rosters and attendance live in separate spreadsheets.",
    solution: "Programs workspace for roster, attendance, and class nights in Staff.",
    offerPath: "/contact",
    visualHint: "After-school table with craft supplies and a closed laptop, printed schedule nearby, no screen facing the camera",
    surface: "Client Staff Programs",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-programs.png"
  },
  {
    id: "pv-pages",
    brand: "pavilion",
    title: "School site pages",
    problem: "Volunteer boards cannot update visitor pages without a developer.",
    solution: "Compose visitor pages in Staff with modules gated per org.",
    offerPath: "/contact",
    visualHint: "Hands writing on a notepad at a school office desk, closed laptop beside them, no screen facing the camera",
    surface: "Client Staff Pages",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-pages.png"
  },
  {
    id: "pv-messages",
    brand: "pavilion",
    title: "Parent portal inbox",
    problem: "Parent questions sit in personal inboxes the board never sees.",
    solution: "Portal inbox so staff reply from the school Staff surface.",
    offerPath: "/contact",
    visualHint: "Staff desk with an open notebook and closed laptop, headset nearby, monitor facing away from the camera",
    surface: "Client Staff Messages",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-messages.png"
  }
];
var AURAFLUX = [
  {
    id: "af-home",
    brand: "auraflux",
    title: "Customer video home",
    problem: "Video operators open five tabs to see what to produce next.",
    solution: "Hub for Peaks, Library, Jobs, Review, Channels, Billing, and Settings.",
    offerPath: "/pricing",
    visualHint: "Dark creative desk with headphones and a closed laptop, soft practical light, no screen facing the camera",
    surface: "app.auraflux.co home",
    proofImageUrl: "https://auraflux.co/gallery/features/portal-01-home.png"
  },
  {
    id: "af-peaks",
    brand: "auraflux",
    title: "Peaks discovery",
    problem: "Teams guess what clips to cut without a trend or VOD discovery layer.",
    solution: "Peaks discovery so jobs start from what audiences are already watching.",
    offerPath: "/pricing",
    visualHint: "Creator desk with dual monitors angled away so screens are not visible, headphones and notebook in focus",
    surface: "Peaks",
    proofImageUrl: "https://auraflux.co/gallery/features/portal-02-peaks.png"
  },
  {
    id: "af-jobs",
    brand: "auraflux",
    title: "Create video job",
    problem: "Video briefs are Slack threads with no spec, so portals run the wrong steps.",
    solution: "New job wizard that bakes plan tier and declared portals into the job spec.",
    offerPath: "/pricing",
    visualHint: "Over-the-shoulder of an operator at a desk, laptop lid partially closed so the screen is hidden, notes beside the keyboard",
    surface: "My Jobs"
  },
  {
    id: "af-review",
    brand: "auraflux",
    title: "Review queue",
    problem: "Finished renders publish without a human gate on brand quality.",
    solution: "Review queue to approve staging outputs before publish.",
    offerPath: "/pricing",
    visualHint: "Review desk with headphones and a large display angled away from the camera, soft practical light",
    surface: "Review"
  },
  {
    id: "af-channels",
    brand: "auraflux",
    title: "Source channels",
    problem: "Clip sourcing has no connected Twitch, Kick, or YouTube source.",
    solution: "Connect source channels so Peaks and jobs pull from the right streams.",
    offerPath: "/pricing",
    visualHint: "Settings desk with sticky notes and a closed laptop, cables neatly coiled, no screen facing the camera",
    surface: "Settings Channels"
  }
];
var BY_BRAND = {
  businessrocket: BUSINESSROCKET,
  pavilion: PAVILION2,
  auraflux: AURAFLUX
};
function capabilitiesForBrand(brand) {
  return BY_BRAND[brand].slice();
}
function capabilitiesForBrandKey(brandKey) {
  const brand = capabilityBrandForWorkspace(String(brandKey || ""));
  return brand ? capabilitiesForBrand(brand) : [];
}
function capabilityBrandForWorkspace(workspaceId) {
  const id = workspaceId.trim().toLowerCase();
  if (id === "br" || id === "businessrocket") return "businessrocket";
  if (id === "pavilion" || id === "onpavilion" || id === "pavilion-brand") return "pavilion";
  if (id === "auraflux" || id === "af" || id === "auraflux-brand") return "auraflux";
  return null;
}
function isGbpChannel(channel) {
  return String(channel || "").toLowerCase().includes("google");
}
var URL_TOKEN = /\bhttps?:\/\/[^\s<>"]+|\bwww\.[^\s<>"]+/giu;
function outsideUrls(text, fn) {
  var _a2;
  let out = "";
  let at = 0;
  for (const m of text.matchAll(URL_TOKEN)) {
    out += fn(text.slice(at, m.index)) + m[0];
    at = ((_a2 = m.index) != null ? _a2 : 0) + m[0].length;
  }
  return out + fn(text.slice(at));
}
var GBP_HASHTAG = new RegExp("(?<![\\p{L}\\p{N}_&])[#\uFF03](?=[\\p{L}\\p{N}_]*\\p{L})[\\p{L}\\p{N}_]+", "gu");
function stripGbpHashtags(text, channel) {
  const src = String(text != null ? text : "");
  if (!isGbpChannel(channel)) return src;
  return outsideUrls(src, (part) => part.replace(GBP_HASHTAG, "")).replace(/\(\s*\)/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
}
function gbpHashtagsLeft(text) {
  const found = [];
  outsideUrls(String(text != null ? text : ""), (part) => {
    for (const m of part.matchAll(new RegExp("[#\uFF03][\\p{L}\\p{N}_]*\\p{L}[\\p{L}\\p{N}_]*", "gu"))) found.push(m[0]);
    return part;
  });
  return found;
}
function gbpSendText(text) {
  const next = stripGbpHashtags(text, "google_business");
  const tags = gbpHashtagsLeft(next);
  return tags.length ? { ok: false, text: next, tags } : { ok: true, text: next };
}
function gbpHashtagMessage(tags) {
  return `Google Business Profile posts cannot carry hashtags. Remove ${tags.join(" ")} from the caption.`;
}
function isTextImagePost(post) {
  const fmt2 = String(post.format || "");
  if (String(post.videoUrl || "").trim()) return false;
  if (["video", "short", "reel", "long"].includes(fmt2)) return false;
  return (post.imageUrls || []).some((u) => String(u || "").trim());
}
var IMAGE_OVERLAY_MESSAGE = "Image has no on-screen caption text. Use New image (site or gallery) so the headline band is added, or pick an image that already shows the caption.";
var __defProp3 = Object.defineProperty;
var __defProps3 = Object.defineProperties;
var __getOwnPropDescs3 = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols3 = Object.getOwnPropertySymbols;
var __hasOwnProp3 = Object.prototype.hasOwnProperty;
var __propIsEnum3 = Object.prototype.propertyIsEnumerable;
var __defNormalProp3 = (obj, key, value) => key in obj ? __defProp3(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues22 = (a, b) => {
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
var __spreadProps22 = (a, b) => __defProps3(a, __getOwnPropDescs3(b));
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
var PAVILION22 = ["pavilion"];
var PAVILION_BR2 = ["pavilion", "businessrocket"];
var BR2 = ["businessrocket"];
var AF2 = ["auraflux"];
var RCG2 = ["rcg"];
var MODULE_DEFINITIONS2 = [
  ["site.home", "Public home", "website", PAVILION_BR2, "Visitor home and primary landing"],
  ["site.marketing_pages", "Marketing pages", "website", PAVILION_BR2, "About, team, contact, legal"],
  ["site.programs", "Programs catalog", "website", PAVILION22, "Enrichment and class catalog", ["website", "staff"], void 0, PROGRAM_MODULE_CONTRACTS2["site.programs"]],
  ["site.events", "Events", "website", PAVILION_BR2, "Public events and staff Events", ["website", "staff"]],
  ["site.fundraising", "Fundraising page", "website", PAVILION22, "Public fundraising goals and sponsorships", ["website", "staff"]],
  ["site.retail", "Online store", "commerce", PAVILION22, "Catalog, cart, and checkout", ["website", "staff"], ["connect.square"]],
  ["site.membership_public", "Public plans / join", "website", PAVILION_BR2, "Public plans and add-ons checkout entry"],
  ["site.signups", "Public sign-up sheets", "website", PAVILION_BR2, "Participant sign-up pages", ["website"], ["staff.signups"]],
  ["site.surveys", "Public surveys", "website", PAVILION_BR2, "Survey forms and results", ["website", "staff"]],
  ["site.donate", "Donate", "commerce", PAVILION22, "Flexible donation checkout", ["website", "portal"], ["connect.square"]],
  ["site.p2p", "Peer-to-peer fundraising", "commerce", PAVILION22, "Campaign and personal share pages", ["website", "portal", "staff"], ["site.donate"]],
  ["site.custom_pages", "Custom pages builder", "website", PAVILION_BR2, "Section canvas custom pages", ["website", "staff"], ["staff.pages"]],
  ["site.blog", "Public blog", "website", PAVILION_BR2, "Public blog index and posts", ["website", "staff"]],
  ["portal.family", "Member portal hub", "portal", PAVILION_BR2, "Signed-in home for members"],
  ["portal.membership", "Portal plans & add-ons", "portal", PAVILION_BR2, "Plans, add-ons, tiers, and renewals", ["portal", "staff"], ["portal.family"]],
  ["portal.messages", "Portal inbox", "portal", PAVILION_BR2, "Member inbox messages", ["portal", "staff"], ["portal.family"]],
  ["portal.community", "Community feed", "portal", PAVILION_BR2, "Group activity feed", ["portal", "staff"], ["portal.family"]],
  ["portal.raise", "Portal raise / share links", "portal", PAVILION22, "Family peer-to-peer share links", ["portal"], ["site.p2p", "portal.family"]],
  ["portal.store_card", "Store card / prepaid", "portal", PAVILION22, "Digital store card load and spend", ["portal"], ["connect.square", "portal.family"]],
  ["portal.programs", "Portal program enroll", "portal", PAVILION22, "Enroll and schedule from family login", ["portal"], ["site.programs", "portal.family"], PROGRAM_MODULE_CONTRACTS2["portal.programs"]],
  ["staff.membership", "Staff plans & add-ons", "staff", PAVILION_BR2, "Manage plans, add-ons, and invites"],
  ["staff.members", "Staff members lookup", "staff", PAVILION_BR2, "Account search and act-as"],
  ["staff.messages", "Staff messages", "staff", PAVILION_BR2, "Send portal inbox notes"],
  ["staff.community", "Staff community moderate", "staff", PAVILION_BR2, "Pin and hide community posts", ["staff"], ["portal.community"]],
  ["staff.events", "Staff events", "staff", PAVILION_BR2, "Create and manage events"],
  ["staff.signups", "Staff sign-up sheets", "staff", PAVILION_BR2, "Shift and slot sheets"],
  ["staff.programs", "Staff programs", "staff", PAVILION22, "Class roster, attendance, and curriculum", ["staff"], void 0, PROGRAM_MODULE_CONTRACTS2["staff.programs"]],
  ["staff.cms", "Staff CMS / site settings", "staff", PAVILION_BR2, "Page copy, navigation, and site settings", ["staff", "website"]],
  ["staff.pages", "Staff page sections", "staff", PAVILION_BR2, "Live section canvas and page list"],
  ["staff.brand", "Staff brand", "staff", ALL2, "Logo, colors, and fonts"],
  ["staff.blog", "Staff blog editor", "staff", PAVILION_BR2, "Create and publish public posts", ["staff", "website"], ["site.blog"]],
  ["staff.comms", "Staff comms calendar", "comms", PAVILION_BR2, "Communications calendar and campaigns"],
  ["staff.newsletter", "Nurture sequences", "comms", PAVILION_BR2, "Opt-in welcome and follow-up emails", ["staff"], ["connect.gmail"]],
  ["staff.retail", "Staff retail", "commerce", PAVILION22, "Stock, pickups, and retail operations", ["staff"], ["site.retail"]],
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
  ["connect.legacyCms", "legacy CMS connector", "connect", PAVILION22, "legacy CMS and members connector"],
  ["connect.square", "Square payments", "connect", PAVILION_BR2, "Card checkout and point of sale"],
  ["connect.square_ach", "Square ACH", "connect", PAVILION_BR2, "Bank account payment option", ["connect"], ["connect.square"]],
  ["connect.plaid", "Plaid bank sync", "connect", PAVILION_BR2, "Bank feed for books"],
  ["connect.gmail", "Gmail send", "connect", ALL2, "Workspace Gmail outreach"],
  ["connect.twilio", "Twilio SMS", "connect", PAVILION_BR2, "SMS carrier"],
  ["platform.trial", "Shared-stack trial tenancy", "platform", PAVILION22, "Host-to-organization trial tenancy"],
  ["platform.fleet", "Platform fleet console", "platform", PAVILION22, "Owner console for tenants and health"],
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
  ([id, label, group, products, summary, surfaces, requires, contract]) => __spreadValues22(__spreadValues22({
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
var SOCIAL_HASHTAG_LIMITS = {
  instagram: { min: 3, max: 5 },
  facebook: { min: 1, max: 3 },
  linkedin: { min: 3, max: 5 },
  tiktok: { min: 3, max: 5 },
  youtube: { min: 3, max: 5 },
  google_business: { min: 0, max: 0 }
};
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
  return __spreadProps22(__spreadValues22({}, p), {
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
var METRICS2 = __spreadValues22(__spreadValues22({}, KPI_METRICS2), EXTRA_METRICS2);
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
  var _a2;
  const brand = MARKETING_BRAND_LABELS2[orgId];
  if (brand) return brand;
  return ((_a2 = resolveClientOrgs2(clients).find((p) => p.id === orgId)) == null ? void 0 : _a2.label) || orgId;
}
var MARKETING_ORG_IDS2 = marketingOrgIds2();
var MARKETING_ORG_LABELS2 = __spreadValues22({}, MARKETING_BRAND_LABELS2);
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
var SOCIAL_DAY_SLOT_TIME_ZONE2 = "America/New_York";
var SOCIAL_DAY_SLOT_STATUSES2 = ["scheduled", "publishing", "published"];
function socialSlotDayKey2(at, timeZone = SOCIAL_DAY_SLOT_TIME_ZONE2) {
  if (at === null || at === void 0 || at === "") return "";
  const t2 = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t2)) return "";
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t2));
  } catch (e) {
    return new Date(t2).toISOString().slice(0, 10);
  }
}
function networkOf2(value) {
  const n = value.trim().toLowerCase();
  if (n === "meta" || n === "facebook") return "facebook";
  if (n === "gbp" || n === "google_business" || n === "google-business") return "google_business";
  return n;
}
function socialSlotNetworks2(channel2) {
  return String(channel2 || "").split("+").map(networkOf2).filter(Boolean);
}
function socialSlotChannelsOverlap2(a, b) {
  const left = socialSlotNetworks2(a);
  if (!left.length) return false;
  const right = new Set(socialSlotNetworks2(b));
  return left.some((n) => right.has(n));
}
function socialChannelDayClash2(rows2, candidate, opts) {
  const tz = (opts == null ? void 0 : opts.timeZone) || SOCIAL_DAY_SLOT_TIME_ZONE2;
  const day = socialSlotDayKey2(candidate.scheduledAt, tz);
  if (!day) return null;
  const holds = /* @__PURE__ */ new Set([...SOCIAL_DAY_SLOT_STATUSES2, ...(opts == null ? void 0 : opts.alsoStatuses) || []]);
  for (const row of rows2) {
    if (candidate.id && row.id === candidate.id) continue;
    if (!holds.has(String(row.status || ""))) continue;
    if (!socialSlotChannelsOverlap2(row.channel, candidate.channel)) continue;
    if (socialSlotDayKey2(row.scheduledAt, tz) === day) return row;
  }
  return null;
}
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
var SHORT_SCRIPT_WORDS = { min: 70, max: 110 };
var SHORT_TARGET_SECONDS = { min: 30, max: 45 };
var SHORT_MIN_SECONDS = 25;
var PACE_FORMAT_BANDS = {
  /** Shorts, Reels, TikTok. */
  short: { min: 2.5, max: 3 },
  /** YouTube long-form, podcast. */
  long: { min: 2.2, max: 2.6 }
};
var PACE_CONTENT_BANDS = {
  /** Entertainment, story, fast hooks. */
  fast: { min: 2.8, max: 3.2 },
  /** Tutorial, how-to, product review, UGC demo. */
  instructional: { min: 2.4, max: 2.7 },
  /** Deep dive, education, finance / health, personal advice. */
  considered: { min: 2, max: 2.4 }
};
var SOCIAL_CONTENT_TYPES = {
  entertainment: "fast",
  story: "fast",
  "fast-hook": "fast",
  tutorial: "instructional",
  "how-to": "instructional",
  "product-review": "instructional",
  "ugc-demo": "instructional",
  "deep-dive": "considered",
  education: "considered",
  "finance-health": "considered",
  "personal-advice": "considered"
};
var PACE_HOOK_MAX_WPS = 3;
var PACE_HOOK_SECONDS = 5;
function socialContentTypeOf(v) {
  var _a2;
  const k = String(v != null ? v : "").trim().toLowerCase().replace(/[\s_/]+/g, "-");
  if (!k) return null;
  if (Object.prototype.hasOwnProperty.call(SOCIAL_CONTENT_TYPES, k)) return k;
  const alias = { howto: "how-to", ugc: "ugc-demo", deepdive: "deep-dive", finance: "finance-health", health: "finance-health", "finance-and-health": "finance-health", advice: "personal-advice", "fast-hooks": "fast-hook", review: "product-review" };
  return (_a2 = alias[k]) != null ? _a2 : null;
}
function voicePaceBand(input) {
  const type = socialContentTypeOf(input.contentType);
  if (type) {
    const group = SOCIAL_CONTENT_TYPES[type];
    return __spreadProps3(__spreadValues3({}, PACE_CONTENT_BANDS[group]), { source: `${type} content band` });
  }
  return __spreadProps3(__spreadValues3({}, PACE_FORMAT_BANDS[input.form]), { source: input.form === "short" ? "short-form band (no content type stored on the post)" : "long-form band (no content type stored on the post)" });
}
function contentTypeOfMeta(meta) {
  var _a2;
  const m = meta || {};
  const post = m.post && typeof m.post === "object" ? m.post : {};
  return (_a2 = socialContentTypeOf(post.contentType)) != null ? _a2 : socialContentTypeOf(m.contentType);
}
function postPaceBand(input) {
  var _a2;
  return voicePaceBand({ form: input.form, contentType: (_a2 = socialContentTypeOf(input.contentType)) != null ? _a2 : contentTypeOfMeta(input.meta) });
}
function voicePaceHookMax(band) {
  return Math.max(PACE_HOOK_MAX_WPS, band.max);
}
var SHORT_MIN_SCENE_SECONDS = 1.5;
var SHORT_SCRIPT_HOW_TO_PASS = `A Short's voiceover is ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} spoken words (about ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} seconds at the voice's natural speed), with scenes planned to fill that time. Rewrite or lengthen the script, then make the video again.`;
function isShortVideo(input) {
  if (input.aspectRatio === "9:16") return true;
  if (input.aspectRatio === "16:9") return false;
  if (input.videoForm === "short") return true;
  if (input.videoForm === "long") return false;
  const f = String(input.format || "").toLowerCase();
  if (f === "short" || f === "reel" || f === "story") return true;
  if (f === "long") return false;
  if (f === "video") return String(input.channel || "").toLowerCase() !== "youtube";
  return false;
}
var round = (n, d3 = 2) => Math.round(n * 10 ** d3) / 10 ** d3;
function paceOverLimitText(wps, limit = PACE_FORMAT_BANDS.short.max) {
  for (let d3 = 2; d3 <= 4; d3++) {
    const text = wps.toFixed(d3);
    if (Number(text) > limit) return { text, value: Number(text) };
  }
  return { text: `just over ${limit}`, value: Math.ceil(wps * 1e4) / 1e4 };
}
function shortPaceVerdict(input, band = PACE_FORMAT_BANDS.short) {
  const dur = typeof input.durationSec === "number" && Number.isFinite(input.durationSec) && input.durationSec > 0 ? input.durationSec : null;
  const vo = typeof input.voiceoverSec === "number" && Number.isFinite(input.voiceoverSec) && input.voiceoverSec > 0 ? input.voiceoverSec : null;
  const words = typeof input.words === "number" && Number.isFinite(input.words) && input.words > 0 ? input.words : null;
  const scene = typeof input.minSceneSec === "number" && Number.isFinite(input.minSceneSec) && input.minSceneSec > 0 ? input.minSceneSec : null;
  const out = { duration: null, pace: null, scene: null };
  if (dur != null) {
    const ok = dur >= SHORT_MIN_SECONDS;
    out.duration = { ok, measured: round(dur, 1), limit: SHORT_MIN_SECONDS, reason: ok ? "OK" : `The Short is ${dur.toFixed(1)}s; a Short runs ${SHORT_MIN_SECONDS}s or more (aim ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max}s).` };
  }
  const spoken = vo != null ? vo : dur;
  if (words != null && spoken != null) {
    const wps = words / spoken;
    const max = band.max;
    const ok = wps <= max;
    const over = ok ? null : paceOverLimitText(wps, max);
    out.pace = {
      ok,
      measured: over ? over.value : Math.min(round(wps), max),
      limit: max,
      reason: over ? `The voice speaks ${words} words in ${spoken.toFixed(2)}s (${over.text} words a second); the limit is ${max}.` : "OK"
    };
  }
  if (scene != null) {
    const ok = scene >= SHORT_MIN_SCENE_SECONDS;
    out.scene = { ok, measured: round(scene), limit: SHORT_MIN_SCENE_SECONDS, reason: ok ? "OK" : `A scene lasts only ${scene.toFixed(2)}s; every scene stays on screen ${SHORT_MIN_SCENE_SECONDS}s or more.` };
  }
  return out;
}
var pos = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null;
function voicePaceVerdict(input, band) {
  const limit = `${band.min} to ${band.max} words a second (${band.source})`;
  const hookW = pos(input.hookWords);
  const hookS = pos(input.hookSec);
  const bodyW = pos(input.bodyWords);
  const bodyS = pos(input.bodySec);
  const split = Boolean(hookW && hookS && bodyW && bodyS);
  const words = split ? bodyW : pos(input.words);
  const secs = split ? bodyS : pos(input.spokenSec);
  if (!words || !secs) return null;
  const raw = words / secs;
  const wps = round(raw, 3);
  const base = { measured: wps, limit, band, split };
  if (split) {
    const hookRaw = hookW / hookS;
    const hookWps = round(hookRaw, 3);
    const hookMax = voicePaceHookMax(band);
    if (hookRaw > hookMax) {
      return __spreadProps3(__spreadValues3({}, base), { ok: false, miss: "fast", part: "hook", reason: `The hook speaks ${hookW} words in ${hookS.toFixed(2)}s (${hookWps} words a second); a hook may run up to ${hookMax}.` });
    }
  }
  const what = split ? "The body" : "The voice";
  if (raw > band.max) return __spreadProps3(__spreadValues3({}, base), { ok: false, miss: "fast", part: "body", reason: `${what} speaks ${words} words in ${secs.toFixed(2)}s (${wps} words a second); the band is ${limit}: too fast.` });
  if (raw < band.min && !input.spoken && !split) {
    return __spreadProps3(__spreadValues3({}, base), { ok: false, miss: "slow", part: "body", unmeasured: true, reason: `The voiceover runs ${words} words in ${secs.toFixed(2)}s of audio (${wps} words a second, pauses included), under the ${band.min} floor; the spoken rate (pauses over 0.6 s excluded) was not measured, so too slow cannot be told from long pauses.` });
  }
  if (raw < band.min) return __spreadProps3(__spreadValues3({}, base), { ok: false, miss: "slow", part: "body", reason: `${what} speaks ${words} words in ${secs.toFixed(2)}s (${wps} words a second); the band is ${limit}: too slow.` });
  return __spreadProps3(__spreadValues3({}, base), { ok: true, miss: null, part: null, reason: "OK" });
}
function voiceoverScriptOf(aiMeta) {
  var _a2, _b;
  const m = aiMeta || {};
  const obj = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : void 0;
  const post = obj(m.post);
  const candidates = [obj(m.storyboard), obj(post == null ? void 0 : post.storyboard), obj((_a2 = obj(post == null ? void 0 : post.visual)) == null ? void 0 : _a2.storyboard), obj((_b = obj(m.visual)) == null ? void 0 : _b.storyboard)];
  for (const sb of candidates) {
    const vo = typeof (sb == null ? void 0 : sb.voiceover) === "string" ? sb.voiceover.trim() : "";
    if (vo) return vo;
  }
  return typeof m.voiceover === "string" ? m.voiceover.trim() : "";
}
var SHORT_SCRIPT_RETRY_STEPS = [
  { step: 1, label: "Lengthen the script to 85 to 100 words (same idea, more detail and a fuller example)", mode: "lengthen", minWords: 85, maxWords: 100 },
  { step: 2, label: "Plan more scenes and write 90 to 110 words to fill them, natural voice speed", mode: "more-scenes", minWords: 90, maxWords: 110 },
  { step: 3, label: "Rewrite the script from a fresh angle at 80 to 100 words", mode: "fresh-angle", minWords: 80, maxWords: 100 }
];
var FLEET_BRAND_FIT = {
  pavilion: {
    label: brandDisplayName("pavilion"),
    names: brandIdentityNames("pavilion"),
    terms: [
      "PTO",
      "PTOs",
      "PTA",
      "PTAs",
      "booster club",
      "booster clubs",
      "class roster",
      "class rosters",
      "room parent",
      "room parents",
      "school families",
      "school organization",
      "school organizations",
      "parent volunteers",
      "school year"
    ]
  },
  businessrocket: {
    label: brandDisplayName("businessrocket"),
    names: brandIdentityNames("businessrocket"),
    terms: ["trade contractor", "trade contractors", "home service contractors", "job tracking", "staff dispatch", "dispatch board", "service calls"]
  },
  auraflux: {
    label: brandDisplayName("auraflux"),
    names: brandIdentityNames("auraflux"),
    terms: ["streamer", "streamers", "live viewers", "Twitch", "Kick streamers", "stream clips", "your stream", "livestream peaks"]
  }
};
function fleetBrandKeyOf(id) {
  const k = String(id || "").trim().toLowerCase();
  if (!k) return null;
  if (k === "br" || k === "businessrocket" || k === "business-rocket") return "businessrocket";
  if (k === "pavilion" || k === "onpavilion") return "pavilion";
  if (k === "auraflux" || k === "af") return "auraflux";
  return null;
}
function escape2(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function termRe(term) {
  return new RegExp(`(^|[^\\p{L}\\p{N}])(${escape2(term).replace(/\s+/g, "\\s+")})(?=$|[^\\p{L}\\p{N}])`, "iu");
}
function excerptAround(text, index, len) {
  const start = Math.max(0, index - 30);
  const end = Math.min(text.length, index + len + 30);
  return `${start > 0 ? "..." : ""}${text.slice(start, end).replace(/\s+/g, " ").trim()}${end < text.length ? "..." : ""}`;
}
function findOffBrandTerms(text, rules) {
  const key = String(rules.brandKey || "").trim().toLowerCase();
  const own = FLEET_BRAND_FIT[key];
  if (!own) return [];
  const hay = String(text || "");
  if (!hay.trim()) return [];
  const allowed = new Set([...own.names, ...own.terms, ...rules.ownTerms || []].map((t2) => t2.toLowerCase()));
  const others = [
    ...Object.entries(FLEET_BRAND_FIT).filter(([k]) => k !== key).map(([, b]) => ({ brand: b.label, terms: [...b.names, ...b.terms] })),
    ...rules.otherBrands || []
  ];
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  for (const other of others) {
    for (const term of other.terms) {
      const t2 = String(term || "").trim();
      if (!t2 || allowed.has(t2.toLowerCase()) || seen.has(t2.toLowerCase())) continue;
      const m = termRe(t2).exec(hay);
      if (!m) continue;
      seen.add(t2.toLowerCase());
      hits.push({ brand: other.brand, term: t2, excerpt: excerptAround(hay, m.index + m[1].length, m[2].length) });
    }
  }
  return hits;
}
var ALL22 = ["post-text", "image", "video"];
var pass2 = (reason = "OK") => ({ pass: true, reason });
var skip2 = (reason) => ({ pass: true, skipped: true, reason });
var na = (reason) => ({ pass: true, notApplicable: true, reason });
var DEFAULT_NO_EMOJI_CHANNELS = ["linkedin", "google_business", "facebook"];
function channelOf(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function readerText(post) {
  const meta = post.aiMeta || {};
  return [post.caption, post.title, typeof meta.overlayText === "string" ? meta.overlayText : ""].filter(Boolean).join("\n");
}
function stripUrls(text) {
  return String(text || "").replace(/https?:\/\/\S+/g, " ");
}
function hashtagsIn(text) {
  return stripUrls(text).match(/[#＃][\p{L}\p{N}_]+/gu) || [];
}
function isHashtagLine(line) {
  const t2 = line.trim();
  return Boolean(t2) && /^([#＃][\p{L}\p{N}_]+[\s,]*)+$/u.test(t2);
}
function hashtagDuplicates(text) {
  const seen = /* @__PURE__ */ new Map();
  for (const tag of hashtagsIn(text)) {
    const k = tag.slice(1).toLowerCase();
    seen.set(k, (seen.get(k) || 0) + 1);
  }
  const repeated = [...seen.entries()].filter(([, n]) => n > 1).map(([k]) => `#${k}`);
  let blocks = 0;
  let inBlock = false;
  for (const line of String(text || "").split("\n")) {
    const tagLine = isHashtagLine(line);
    const trailing = !tagLine && /([#＃][\p{L}\p{N}_]+\s*){3,}$/u.test(line.trim());
    if (tagLine || trailing) {
      if (!inBlock) blocks += 1;
      inBlock = tagLine;
    } else if (line.trim()) inBlock = false;
  }
  return { repeated, blocks };
}
var hashtagDuplicatesCheck = {
  id: "text.hashtag-duplicates",
  version: 1,
  title: "No repeated hashtags or hashtag block",
  appliesTo: { kinds: ALL22 },
  run(input) {
    const { repeated, blocks } = hashtagDuplicates(input.post.caption);
    if (!repeated.length && blocks <= 1) return pass2();
    const parts = [];
    if (repeated.length) parts.push(`${repeated.join(" ")} used more than once`);
    if (blocks > 1) parts.push(`${blocks} hashtag blocks`);
    return { pass: false, measured: parts.join("; "), limit: "each hashtag once, one block", reason: `The caption repeats hashtags: ${parts.join("; ")}.`, blocker: "source-material" };
  },
  howToPass: "Each hashtag appears once, and the caption has at most one hashtag block (at the end).",
  manualFix: "Delete the repeated hashtags so one block of unique hashtags is left at the end of the caption.",
  ladder: [
    { label: "Remove repeated hashtags in code and fold them into one block", directives: [{ kind: "text", set: { dedupeHashtags: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with one hashtag block", directives: [{ kind: "text", set: { rewrite: "hashtags-once" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function termRegex(term) {
  const t2 = String(term || "").trim();
  const caps = t2.length > 1 && t2 === t2.toUpperCase() && /[A-Z]/.test(t2);
  return new RegExp(`(?<![\\p{L}\\p{N}_#\uFF03])${escapeRe(t2)}(?![\\p{L}\\p{N}_])`, caps ? "gu" : "giu");
}
function findBannedWords(text, words) {
  const hay = stripUrls(text);
  const out = [];
  for (const w of words || []) {
    if (!String(w || "").trim()) continue;
    const re = termRegex(w);
    const m = re.exec(hay);
    const caps = w === w.toUpperCase();
    const tagHit = !caps ? hashtagsIn(hay).find((t2) => t2.slice(1).toLowerCase().includes(w.toLowerCase())) : void 0;
    if (m) out.push({ term: w, excerpt: hay.slice(Math.max(0, m.index - 25), m.index + w.length + 25).replace(/\s+/g, " ").trim() });
    else if (tagHit) out.push({ term: w, excerpt: tagHit });
  }
  return out;
}
var bannedWordsCheck = {
  id: "text.banned-words",
  version: 1,
  title: "No banned words",
  appliesTo: { kinds: ALL22 },
  run(input) {
    var _a2;
    const words = (_a2 = input.brand) == null ? void 0 : _a2.bannedWords;
    if (!(words == null ? void 0 : words.length)) return pass2("No banned words for this brand.");
    const hits = findBannedWords(readerText(input.post), words);
    if (!hits.length) return pass2();
    return {
      pass: false,
      measured: hits.map((h) => h.term).join(", "),
      limit: "none",
      reason: `Banned word${hits.length > 1 ? "s" : ""} in the post: ${hits.map((h) => `"${h.term}" ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "None of the brand's banned words (from its kit) appear in the caption, title, hashtags or on-image text.",
  manualFix: "Rewrite the sentence without the word (say what the feature does instead), and remove any hashtag that contains it.",
  ladder: [
    { label: "Rewrite the copy avoiding the banned words", directives: [{ kind: "text", set: { rewrite: "avoid-banned-words" } }], blocker: "missing-generator-option" },
    { label: "Drop every sentence and hashtag that uses a banned word", directives: [{ kind: "text", set: { dropBannedWordSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var EMOJI_RE = new RegExp("(?:\\p{Extended_Pictographic}|\\p{Regional_Indicator})(?:\uFE0F|\u200D(?:\\p{Extended_Pictographic})|[\\u{1F3FB}-\\u{1F3FF}])*", "gu");
function findEmoji(text) {
  return (String(text || "").match(EMOJI_RE) || []).filter((e) => !/^[©®™]$/.test(e));
}
function noEmojiChannelsOf(input) {
  var _a2, _b;
  return (_b = (_a2 = input.brand) == null ? void 0 : _a2.noEmojiChannels) != null ? _b : DEFAULT_NO_EMOJI_CHANNELS;
}
var emojiPolicyCheck = {
  id: "text.emoji-policy",
  version: 1,
  title: "Emoji policy for the channel",
  appliesTo: { kinds: ALL22 },
  run(input) {
    const ch2 = channelOf(input.post);
    const banned = noEmojiChannelsOf(input).map((c) => socialChannelOf(c) || c.toLowerCase());
    if (!banned.includes(ch2)) return pass2(`Emoji are allowed on ${ch2}.`);
    const found = findEmoji(readerText(input.post));
    if (!found.length) return pass2();
    return { pass: false, measured: found.join(" "), limit: "no emoji", reason: `${found.length} emoji (${found.slice(0, 6).join(" ")}) on ${ch2}, where this brand posts no emoji.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "No emoji in the caption or title on channels the brand keeps emoji-free (LinkedIn, Google Business and Facebook unless the brand rules say otherwise).",
  manualFix: "Delete the emoji from the caption and title.",
  ladder: [
    { label: "Strip the emoji in code", directives: [{ kind: "text", set: { stripEmoji: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with no emoji", directives: [{ kind: "text", set: { rewrite: "no-emoji" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function findComingSoonClaims(text, claims) {
  const hay = stripUrls(text);
  const out = [];
  for (const c of claims || []) {
    for (const src of c.patterns) {
      let re;
      try {
        re = new RegExp(src, "iu");
      } catch (e) {
        continue;
      }
      const m = re.exec(hay);
      if (m) {
        out.push({ feature: c.feature, excerpt: hay.slice(Math.max(0, m.index - 25), m.index + m[0].length + 25).replace(/\s+/g, " ").trim() });
        break;
      }
    }
  }
  return out;
}
var productFactsCheck = {
  id: "claims.product-facts",
  version: 1,
  title: "Claims match the product facts (nothing coming soon promoted as live)",
  appliesTo: { kinds: ALL22 },
  run(input) {
    var _a2;
    const claims = (_a2 = input.brand) == null ? void 0 : _a2.comingSoonClaims;
    if (!(claims == null ? void 0 : claims.length)) return pass2("Nothing is coming soon for this brand.");
    const hits = findComingSoonClaims(readerText(input.post), claims);
    if (!hits.length) return pass2();
    return {
      pass: false,
      measured: hits.map((h) => h.feature).join(", "),
      limit: "only live features",
      reason: `The copy promotes ${hits.map((h) => `${h.feature} ("${h.excerpt}")`).join("; ")}, which the product facts list as coming soon.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "The copy only promises what the product does today. Features the product facts list as coming soon are not promoted.",
  manualFix: "Remove the sentence that promises the coming-soon feature, or name only the channels the product facts list as live.",
  ladder: [
    { label: "Rewrite the copy to name only live features", directives: [{ kind: "text", set: { rewrite: "live-features-only" } }], blocker: "missing-generator-option" },
    { label: "Drop every sentence that promotes a coming-soon feature", directives: [{ kind: "text", set: { dropComingSoonSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function imageOf(post) {
  var _a2;
  return String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
}
function retiredUiMatch(post, ui2) {
  if (!ui2) return "";
  const meta = post.aiMeta || {};
  const urls = [imageOf(post), typeof meta.imageSourceUrl === "string" ? meta.imageSourceUrl : "", typeof meta.galleryUrl === "string" ? meta.galleryUrl : ""].map((u) => String(u || "").split("?")[0].toLowerCase()).filter(Boolean);
  for (const f of ui2.retiredFiles || []) {
    const needle = String(f || "").toLowerCase();
    if (needle && urls.some((u) => u.includes(needle))) return `the image comes from ${needle}, a gallery still of a retired screen`;
  }
  const alt = [meta.imageAlt, meta.galleryAlt, meta.imageCaption].filter((v) => typeof v === "string").join(" ").toLowerCase();
  for (const r of ui2.retired) {
    if (r && alt.includes(r.toLowerCase())) return `the image is described as "${r}", which is a retired screen`;
  }
  return "";
}
function visionFor(input) {
  var _a2;
  const v = (_a2 = input.facts) == null ? void 0 : _a2.imageVision;
  if (!v) return v;
  return v.url && v.url.split("?")[0] !== imageOf(input.post).split("?")[0] ? void 0 : v;
}
function isImagePost(post) {
  return Boolean(imageOf(post)) && !post.videoUrl;
}
var currentUiCheck = {
  id: "image.current-ui",
  version: 1,
  title: "App screenshots show the current UI",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2, _b;
    if (!isImagePost(input.post)) return pass2("Not an image post.");
    const ui2 = (_a2 = input.brand) == null ? void 0 : _a2.currentUi;
    const retired = retiredUiMatch(input.post, ui2);
    if (retired) return { pass: false, measured: "retired screen", limit: `current UI${(ui2 == null ? void 0 : ui2.version) ? ` ${ui2.version}` : ""}`, reason: `Outdated app screenshot: ${retired}.`, blocker: "missing-asset" };
    if (input.stage === "draft") return na("Images are checked at Approve.");
    const v = visionFor(input);
    if (!v) {
      if (((_b = input.brand) == null ? void 0 : _b.requireImageVision) && ui2) {
        return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be checked against the current UI (the vision check did not run).", blocker: "unknown" };
      }
      return ui2 ? skip2("Image not checked against the UI.") : na("No current-UI facts for this brand.");
    }
    if (!v.outdatedUi) return pass2();
    return { pass: false, measured: "outdated UI", limit: `current UI${(ui2 == null ? void 0 : ui2.version) ? ` ${ui2.version}` : ""}`, reason: `Outdated app screenshot: ${v.outdatedReason || "it shows screens that are no longer in the app"}.`, blocker: "missing-asset" };
  },
  howToPass: 'Any app screenshot in the image shows the app as it is today (current navigation, no retired screens or buttons such as the old "Create a video" wizard, "Start production" or the old Help/Assist header).',
  manualFix: "Replace the image with a current gallery still (or take a new screenshot of the current app), then preflight again.",
  ladder: [
    { label: "Pick another gallery image that shows the current UI", directives: [{ kind: "image", set: { source: "gallery", avoid: "outdated-ui" } }], blocker: "missing-asset" },
    { label: "Make a new image (no app screenshot)", directives: [{ kind: "image", set: { source: "generate" } }], blocker: "missing-generator-option" },
    { label: "Pick a gallery image at the exact channel size, current UI only", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "outdated-ui" } }], blocker: "missing-asset" }
  ]
};
var imageMatchesCaptionCheck = {
  id: "image.matches-caption",
  version: 1,
  title: "The image matches the caption's claims",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2;
    if (!isImagePost(input.post)) return pass2("Not an image post.");
    if (input.stage === "draft") return na("Images are checked at Approve.");
    const v = visionFor(input);
    if (!v) {
      if ((_a2 = input.brand) == null ? void 0 : _a2.requireImageVision) {
        return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be compared with the caption (the vision check did not run).", blocker: "unknown" };
      }
      return skip2("Image not compared with the caption.");
    }
    if (v.matchesCaption) return pass2();
    return { pass: false, measured: "mismatch", limit: "image shows what the caption says", reason: `The image does not match the caption: ${v.mismatchReason || "it shows something the caption does not describe"}.`, blocker: "source-material" };
  },
  howToPass: "The image shows the feature or moment the caption talks about (a caption about Shorts from live streams shows that flow, not an unrelated screen).",
  manualFix: "Pick a gallery image of the feature the caption names, or rewrite the caption to describe the image.",
  ladder: [
    { label: "Pick a gallery image that matches the caption", directives: [{ kind: "image", set: { source: "gallery", avoid: "caption-mismatch" } }], blocker: "missing-asset" },
    { label: "Rewrite the caption to describe what the image shows", directives: [{ kind: "text", set: { rewrite: "match-image" } }], blocker: "missing-generator-option" },
    { label: "Make a new image for the caption", directives: [{ kind: "image", set: { source: "generate" } }], blocker: "missing-generator-option" }
  ]
};
function lookOrSkip(input, what) {
  if (!isImagePost(input.post)) return { r: pass2("Not an image post.") };
  if (input.stage === "draft") return { r: na("Images are checked at Approve.") };
  const v = visionFor(input);
  if (v) return { v };
  return { r: na(`No look at the image (${what}): image.matches-caption reports it and the Gemini final QA judges it.`) };
}
var screenshotInFrameCheck = {
  id: "image.screenshot-in-frame",
  version: 1,
  title: "Screenshots are readable and fully in frame",
  appliesTo: { kinds: ["image"] },
  run(input) {
    const look = lookOrSkip(input, "screenshot framing");
    if ("r" in look) return look.r;
    const v = look.v;
    if (v.screenshotReadable === void 0 && v.screenshotInFrame === void 0) return na("This look does not report screenshot framing; the Gemini final QA judges it.");
    const bad = [v.screenshotReadable === false ? "unreadable at feed size" : "", v.screenshotInFrame === false ? "cropped or cut off at the edge" : ""].filter(Boolean);
    if (!bad.length) return pass2();
    return { pass: false, measured: bad.join(", "), limit: "readable and fully in frame", reason: `The screenshot is ${bad.join(" and ")}.`, blocker: "source-material" };
  },
  howToPass: "A screenshot (of the app, or of the brand's own demo or example site) shows the whole page or card inside the frame, with text a phone reader can read.",
  manualFix: "Capture the demo site again at phone width (or crop to one whole card), refit it onto the channel canvas without cropping, then preflight again.",
  ladder: [
    { label: "Refit the screenshot onto the canvas (framed, not cropped)", directives: [{ kind: "image", set: { refit: "canvas" } }], blocker: "source-material" },
    { label: "Pick another gallery screenshot (a closer, whole capture)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "cover-cropped" } }], blocker: "missing-asset" },
    { label: "Make a new image with large text", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
  ]
};
var imageNoBannedNamesCheck = {
  id: "image.no-banned-names",
  version: 1,
  title: "No banned names in the image",
  appliesTo: { kinds: ["image"] },
  run(input) {
    const look = lookOrSkip(input, "banned names");
    if ("r" in look) return look.r;
    const names = look.v.bannedNames;
    if (names === void 0) return na("This look does not report banned names; the Gemini final QA judges them (qa.no-wrong-branding).");
    if (!names.length) return pass2();
    return { pass: false, measured: names.join(", "), limit: "no banned names", reason: `The image shows ${names.join(", ")}, which must never appear on a post.`, blocker: "source-material" };
  },
  howToPass: "No banned name (other schools, customers, demo or bank names, other fleet brands) is visible anywhere in the image, including inside a demo-site screenshot.",
  manualFix: "Pick or capture an image that does not show the banned name (a different page of the demo site), then preflight again.",
  ladder: [
    { label: "Pick another gallery image (no banned names)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "banned-captures" } }], blocker: "missing-asset" },
    { label: "Make a new image for the caption", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" },
    { label: "Make a new image again", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
  ]
};
var imageNoPeopleCheck = {
  id: "image.no-people",
  version: 1,
  title: "No images of people",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2, _b;
    const look = lookOrSkip(input, "people");
    if ("r" in look) return look.r;
    if (look.v.showsPerson === void 0) return na("This look does not report people; the Gemini final QA judges it (qa.no-people).");
    if (!look.v.showsPerson) return pass2();
    return { pass: false, measured: "person visible", limit: "no people", reason: `The image shows a person${((_b = (_a2 = input.brand) == null ? void 0 : _a2.allowedPeople) == null ? void 0 : _b.length) ? ` other than ${input.brand.allowedPeople.join(", ")}` : ""}; posts never show images of people (stock and Unsplash included).`, blocker: "source-material" };
  },
  howToPass: "The image shows no person (no stock or Unsplash photo of people): use a screenshot of the product or its demo site, or a brand graphic.",
  manualFix: "Replace the image with a product or demo-site screenshot, or a brand graphic, then preflight again.",
  ladder: [
    { label: "Pick a gallery image with no people", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "people" } }], blocker: "missing-asset" },
    { label: "Make a new image with no people", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" },
    { label: "Make a new image again (brand graphic)", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
  ]
};
var notApplicable = (reason) => ({ pass: true, notApplicable: true, reason });
function writerHookOf(post) {
  const meta = post.aiMeta || {};
  const p = meta.post && typeof meta.post === "object" ? meta.post : null;
  return typeof (p == null ? void 0 : p.hook) === "string" ? p.hook.replace(/\s+/g, " ").trim() : "";
}
function proseLines(text) {
  return String(text || "").split("\n").map((l) => l.trim()).filter((l) => l && !isHashtagLine(l) && !/^https?:\/\/\S+$/.test(l));
}
function copySentences(text) {
  return String(text || "").split("\n").flatMap((line) => line.split(/\s*[•·▪●]\s*/)).flatMap((part) => part.split(new RegExp("(?<=[.!?\u2026])\\s+"))).map((x) => x.trim()).filter((x) => x && !isHashtagLine(x) && !/^https?:\/\/\S+$/.test(x));
}
function captionOpeningLine(post) {
  return proseLines(post.caption)[0] || "";
}
function openingSentence(post) {
  return copySentences(captionOpeningLine(post))[0] || "";
}
var cannedHookCheck = {
  id: "text.canned-hook",
  version: 1,
  title: "No canned opening line",
  appliesTo: { kinds: ALL22 },
  run(input) {
    const line = captionOpeningLine(input.post);
    if (!line) return notApplicable("No caption to check.");
    const hook = knownFillerHookIn(line);
    if (!hook) return pass2();
    return {
      pass: false,
      measured: line.slice(0, 120),
      limit: "an opening the writer wrote for this post",
      reason: `The caption opens with a canned line ("${hook}") instead of the writer's hook for this post.`,
      blocker: "source-material"
    };
  },
  howToPass: 'The first line of the caption (the YouTube description on YouTube) is the hook written for this post, not one of the known filler lines ("The next Short starts from a brief, not a blank page.", "Here is the walkthrough.").',
  manualFix: "No manual step (Rob 12/7): the writer's stored hook goes back in, then the writer writes a new hook in customer words; after that a system-fix card is filed for the writer and the post reruns once the fix ships.",
  ladder: [
    { label: "Put the writer's stored hook back as the opening", directives: [{ kind: "text", set: { restoreWriterHook: true } }], blocker: "source-material" },
    { label: "Ask the writer for a new hook in customer words", directives: [{ kind: "text", set: { rewrite: "customer-hook" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var ABOUT_THE_POST = /^(here is|here's|here’s|this video|this short|the next short|in this video|in this short|welcome to)\b/i;
var STOPWORDS = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);
function copyStems(text, opts = {}) {
  return (stripUrls(text).toLowerCase().replace(/[’']s\b/g, "").match(/[\p{L}\p{N}]+/gu) || []).filter((w) => opts.keepStopwords || !STOPWORDS.has(w)).map((w) => {
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
    if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
    if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
    if (w.length > 3 && w.endsWith("es") && /(ch|sh|x|ss)es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    return w;
  });
}
function openingReference(post) {
  const vo = copySentences(voiceoverScriptOf(post.aiMeta)).slice(0, 2).join(" ");
  return [String(post.title || "").trim(), vo].filter(Boolean).join(" ");
}
function openingSubstanceProblems(post) {
  const sentence = openingSentence(post);
  const words = (sentence.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
  const problems = [];
  if (words < 5) problems.push(`${words} words (at least 5)`);
  const about = sentence.match(ABOUT_THE_POST);
  if (about) problems.push(`talks about the post ("${about[0]}")`);
  const ref = openingReference(post);
  if (ref) {
    const refStems = new Set(copyStems(ref));
    const shared = [...new Set(copyStems(sentence))].filter((w) => refStems.has(w));
    if (!shared.length) problems.push("shares no word with the title or the voiceover opening");
  }
  return { sentence, words, problems };
}
var openingSubstanceCheck = {
  id: "text.opening-substance",
  version: 1,
  title: "The opening sentence says something about the topic",
  appliesTo: { kinds: ALL22 },
  run(input) {
    if (!captionOpeningLine(input.post)) return notApplicable("No caption to check.");
    if (!writerHookOf(input.post) && !voiceoverScriptOf(input.post.aiMeta)) return notApplicable("Not a writer draft (no stored writer hook or voiceover); typed copy is not measured.");
    const r = openingSubstanceProblems(input.post);
    if (!r.problems.length) return pass2();
    return {
      pass: false,
      measured: `"${r.sentence.slice(0, 120)}": ${r.problems.join("; ")}`,
      limit: "5+ words, about the topic (not the post), sharing a word with the title or voiceover",
      reason: `The opening sentence has no substance: ${r.problems.join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: `The first sentence has 5 or more words, talks about the viewer's problem or benefit (not "Here is", "This video", "The next Short", "In this video", "Welcome to"), and shares at least one word with the title or the first two voiceover sentences.`,
  manualFix: "No manual step (Rob 12/7): the writer's stored hook goes back in, then the writer writes an opening on the topic; after that a system-fix card is filed for the writer and the post reruns once the fix ships.",
  ladder: [
    { label: "Put the writer's stored hook back as the opening", directives: [{ kind: "text", set: { restoreWriterHook: true } }], blocker: "source-material" },
    { label: "Ask the writer for an opening on the topic, in customer words", directives: [{ kind: "text", set: { rewrite: "customer-opening" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var CATALOG_COPY_MIN_WORDS = 8;
function longestRun2(a, b) {
  let best = 0;
  const prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    let diag = 0;
    for (let j = 1; j <= b.length; j++) {
      const up = prev[j];
      prev[j] = a[i - 1] === b[j - 1] ? diag + 1 : 0;
      if (prev[j] > best) best = prev[j];
      diag = up;
    }
  }
  return best;
}
function kitViewerLinesOf(input) {
  var _a2, _b;
  return { problems: [...((_a2 = input.brand) == null ? void 0 : _a2.viewerProblems) || []], benefits: [...((_b = input.brand) == null ? void 0 : _b.viewerBenefits) || []] };
}
function findCatalogCopy(text, capabilities, kit = { problems: [], benefits: [] }) {
  const kitLines = [...kit.problems, ...kit.benefits];
  const viewerLines = new Set(kitLines.map((v) => copyStems(String(v), { keepStopwords: true }).join(" ")));
  const viewer = new Set(copyStems(kitLines.join(" ")));
  const hits = [];
  for (const sentence of copySentences(text)) {
    const raw = copyStems(sentence, { keepStopwords: true });
    if (raw.length < CATALOG_COPY_MIN_WORDS || viewerLines.has(raw.join(" "))) continue;
    const content = new Set(copyStems(sentence));
    for (const cap of capabilities) {
      let hit = null;
      for (const field of ["problem", "solution"]) {
        const line = cap[field];
        const run = longestRun2(raw, copyStems(line, { keepStopwords: true }));
        const internal = [...new Set(copyStems(line))].filter((w) => !viewer.has(w) && content.has(w)).length;
        const words = Math.max(run, internal);
        if (words >= CATALOG_COPY_MIN_WORDS && (!hit || words > hit.words)) hit = { sentence, capabilityId: cap.id, field, words };
      }
      if (hit) {
        hits.push(hit);
        break;
      }
    }
  }
  return hits;
}
function postBrandCapabilities(input) {
  var _a2, _b, _c;
  const notSold = new Set(((_a2 = input.brand) == null ? void 0 : _a2.notSoldCapabilities) || []);
  const shared = capabilitiesForBrandKey(((_b = input.brand) == null ? void 0 : _b.brandKey) || input.post.workspaceId);
  const own = (((_c = input.brand) == null ? void 0 : _c.brandCapabilities) || []).filter((c) => c && c.id && !shared.some((s) => s.id === c.id));
  return [...shared, ...own].filter((c) => !notSold.has(c.id));
}
var sentenceKey = (t2) => copyStems(t2, { keepStopwords: true }).join(" ");
var catalogCopyCheck = {
  id: "text.catalog-copy",
  version: 1,
  title: "No internal catalog copy in the post",
  appliesTo: { kinds: ALL22 },
  run(input) {
    const caps = postBrandCapabilities(input);
    if (!caps.length) return notApplicable("No company-brand catalog for this post's brand.");
    const kit = kitViewerLinesOf(input);
    const hits = findCatalogCopy(readerText(input.post), caps, kit);
    if (!hits.length) return pass2();
    if (!kit.problems.length && !kit.benefits.length) {
      return { pass: true, skipped: true, missingFact: true, reason: `Not measured: this brand's kit has no viewer lines (icp.pains / icp.desires), and the copy may repeat the catalog (${hits.map((h) => h.capabilityId).join(", ")}).` };
    }
    return {
      pass: false,
      measured: hits.map((h) => `${h.capabilityId} ${h.field} (${h.words} words)`).join("; "),
      limit: `fewer than ${CATALOG_COPY_MIN_WORDS} words from an internal catalog line`,
      reason: `The copy repeats the internal product catalog: ${hits.map((h) => `"${h.sentence.slice(0, 100)}" (${h.capabilityId} ${h.field})`).join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: `No sentence repeats ${CATALOG_COPY_MIN_WORDS} or more words of a capability's internal problem or solution line; the copy says what the viewer gets in their own words.`,
  manualFix: "No manual step (Rob 12/7): the copied sentences are replaced with the capability's viewer lines, then the writer rewrites in customer words; after that a system-fix card is filed for the writer or the catalog and the post reruns once the fix ships.",
  ladder: [
    { label: "Replace the copied sentences with the capability's viewer lines", directives: [{ kind: "text", set: { viewerCopy: true } }], blocker: "source-material" },
    { label: "Ask the writer to rewrite in customer words", directives: [{ kind: "text", set: { rewrite: "customer-language" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var SENTENCE_STARTERS = ["No", "The", "This", "It", "You", "We", "Your", "Our", "They", "These", "That", "Now", "And", "But", "So", "Then"];
var ABBREVIATION = /^(?:e\.g|i\.e|vs|etc|a\.m|p\.m|approx|incl|mr|mrs|ms|dr|st|no)$/i;
function brokenCopyProblems(text) {
  const problems = [];
  const sentences = copySentences(text);
  for (let i = 1; i < sentences.length; i++) {
    const k = sentenceKey(sentences[i]);
    if (k.split(" ").length >= 2 && k === sentenceKey(sentences[i - 1])) problems.push(`repeated sentence "${sentences[i].slice(0, 60)}"`);
  }
  for (const line of proseLines(stripUrls(text))) {
    for (const m of line.matchAll(/(\S+)[.!?]\s+([a-z][\w'’-]*)/g)) {
      const prev = m[1];
      const next = m[2];
      if (prev.endsWith(".") || ABBREVIATION.test(prev) || /[.@]/.test(prev) || /[A-Z]/.test(next.slice(1))) continue;
      problems.push(`lower-case "${next}" after a sentence end ("${m[0].slice(0, 60)}")`);
    }
    const lost = line.match(new RegExp(`\\b[a-z]{2,}\\s+(?:${SENTENCE_STARTERS.join("|")})\\s+[a-z]`));
    if (lost) problems.push(`missing sentence break ("${lost[0].slice(0, 60)}")`);
  }
  return problems;
}
var brokenCopyCheck = {
  id: "text.broken-copy",
  version: 1,
  title: "No broken sentences (repeats, lower-case starts, lost periods)",
  appliesTo: { kinds: ALL22 },
  run(input) {
    const problems = brokenCopyProblems([input.post.caption, input.post.title].filter(Boolean).join("\n"));
    if (!problems.length) return pass2();
    return {
      pass: false,
      measured: `${problems.length} problem${problems.length === 1 ? "" : "s"}`,
      limit: "none",
      reason: `The copy is broken: ${problems.join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: "No sentence is repeated back to back, every sentence after a period starts with a capital letter, and no sentence runs into the next without a period.",
  manualFix: "No manual step (Rob 12/7): the writer rewrites it; after the automatic fixes a system-fix card is filed for the splice or the writer, and the post reruns once the fix ships.",
  ladder: [
    { label: "Ask the writer to rewrite in customer words", directives: [{ kind: "text", set: { rewrite: "customer-language" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
function openingIsQuestion(post) {
  const sentence = openingSentence(post);
  return { sentence, question: /\?["'”’)]*$/.test(sentence.trim()) };
}
var openingQuestionCheck = {
  id: "text.opening-question",
  version: 1,
  title: "The opening says what the reader gets (not a question)",
  appliesTo: { kinds: ALL22 },
  run(input) {
    if (!captionOpeningLine(input.post)) return na("No caption to check.");
    const r = openingIsQuestion(input.post);
    if (!r.question) return pass2();
    return {
      pass: false,
      measured: 'opening sentence ends in "?"',
      limit: "a statement of what the reader gets",
      reason: `The caption opens with a question ("${r.sentence.slice(0, 100)}"); a first-time viewer cannot tell what the post offers (the Gemini rubric fails it as qa.opening-offer).`,
      blocker: "source-material"
    };
  },
  howToPass: "The first sentence of the caption is a statement of what the reader gets. A pain question may follow on the second line.",
  manualFix: 'No manual step (Rob 12/7): the writer reopens with what the reader gets ("Keep membership rosters and dues in one place."); after the automatic fixes a system-fix card is filed for the writer, and the post reruns once the fix ships.',
  ladder: [
    { label: "Rewrite the opening as a plain statement of the offer", directives: [{ kind: "text", set: { rewrite: "opening-plain" } }], blocker: "missing-generator-option" },
    { label: "Ask the writer for an opening on the topic, in customer words", directives: [{ kind: "text", set: { rewrite: "customer-opening" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
function otherBrandProfilesFor(input) {
  var _a2, _b;
  const own = fleetBrandKeyOf(((_a2 = input.brand) == null ? void 0 : _a2.brandKey) || "");
  const fleet = own ? Object.keys(FLEET_BRAND_FIT).filter((k) => k !== own).map((k) => ({ brand: k, names: FLEET_BRAND_FIT[k].names, lines: capabilitiesForBrand(k).flatMap((c) => [c.problem, c.solution]) })) : [];
  const registry2 = (((_b = input.brand) == null ? void 0 : _b.brandOtherBrands) || []).filter((o) => {
    var _a22;
    return (_a22 = o.lines) == null ? void 0 : _a22.length;
  }).map((o) => ({ brand: o.brand, names: [], lines: [...o.lines || []] }));
  return [...fleet, ...registry2];
}
var otherBrandLineCheck = {
  id: "text.other-brand-line",
  version: 1,
  title: "No other brand's lines or names in the copy",
  appliesTo: { kinds: ALL22 },
  run(input) {
    const others = otherBrandProfilesFor(input);
    if (!others.length) return na("No other brands to compare with (not a fleet brand and no registry lines from the desk).");
    const b = input.brand;
    const ownLines = [...(b == null ? void 0 : b.topics) || [], ...(b == null ? void 0 : b.viewerLines) || [], ...(b == null ? void 0 : b.viewerProblems) || [], ...(b == null ? void 0 : b.viewerBenefits) || [], ...postBrandCapabilities(input).flatMap((c) => [c.problem, c.solution])];
    const hits = findOtherBrandLines(readerText(input.post), others, { names: [...(b == null ? void 0 : b.brandNames) || [], ...(b == null ? void 0 : b.brandOwnTerms) || []], lines: ownLines });
    if (!hits.length) return pass2();
    return {
      pass: false,
      measured: `${hits.length} other-brand ${hits.length === 1 ? "hit" : "hits"} (${[...new Set(hits.map((h) => h.brand))].join(", ")})`,
      limit: "none",
      reason: `The copy carries another brand's ${hits.map((h) => `${h.kind} "${h.term.slice(0, 80)}" (${h.brand})`).join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: "No sentence of the caption or title is another brand's line (its product catalog problem / solution, or its kit pillars, angles and viewer lines from the registry), and no other brand is named.",
  manualFix: "No manual step (Rob 12/7): the writer rewrites it in this brand's own words; after the automatic fixes a system-fix card is filed for the writer or the brand registry, and the post reruns once the fix ships.",
  ladder: [
    { label: "Rewrite without the other brand's lines", directives: [{ kind: "text", set: { rewrite: "brand-fit" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var CONTENT_PREFLIGHT_CHECKS = [
  hashtagDuplicatesCheck,
  bannedWordsCheck,
  emojiPolicyCheck,
  productFactsCheck,
  currentUiCheck,
  imageMatchesCaptionCheck,
  screenshotInFrameCheck,
  imageNoBannedNamesCheck,
  imageNoPeopleCheck,
  cannedHookCheck,
  openingSubstanceCheck,
  catalogCopyCheck,
  // PLAT-876 launch gate (PR-A): measured in code before Gemini ever sees the post.
  brokenCopyCheck,
  openingQuestionCheck,
  otherBrandLineCheck
];
var SOCIAL_VIDEO_LAYOUTS = {
  "9:16": {
    id: "9:16",
    // 720p vertical composing keeps FFmpeg + caption stills under Render starter/standard RAM.
    width: 720,
    height: 1280,
    // PLAT-933: delivered at 1080x1920 (AF standard) by one final single-thread scale pass.
    outputWidth: 1080,
    outputHeight: 1920,
    // PLAT-860: Shorts run 30 to 45 s at a natural pace (70 to 110 words). Preflight fails a
    // Short under 25 s (video.min-duration); the floor here only pads the CTA hold.
    defaultSeconds: 35,
    minSeconds: 12,
    // Hard Shorts/Reels/TikTok cap.
    maxSeconds: 60,
    hookShare: 0.2,
    targetSeconds: { min: 30, max: 45 }
  },
  "16:9": {
    id: "16:9",
    // 720p keeps long-form FFmpeg + caption PNGs under Vercel function RAM.
    width: 1280,
    height: 720,
    outputWidth: 1280,
    outputHeight: 720,
    defaultSeconds: 60,
    minSeconds: 60,
    maxSeconds: 90,
    hookShare: 0.15,
    targetSeconds: { min: 60, max: 90 }
  }
};
var SOCIAL_VIDEO_WIDTH = SOCIAL_VIDEO_LAYOUTS["9:16"].width;
var SOCIAL_VIDEO_HEIGHT = SOCIAL_VIDEO_LAYOUTS["9:16"].height;
var UI_PAN_TRAVEL = 0.14;
var UI_PAN_START = (1 - UI_PAN_TRAVEL) / 2;
var AF_PANEL_MAX_UPSCALE = AF_MAX_UPSCALE_RATIO - 0.01;
function panelFitWidth(cropW, frameW, outScale = 1) {
  const out = outScale > 0 ? outScale : 1;
  const cap = Math.floor(AF_PANEL_MAX_UPSCALE * Math.max(2, cropW) / out / 2) * 2;
  return Math.max(2, Math.min(frameW, cap));
}
var SHORT_MIN_CONTENT_SHARE = 0.5;
function shortLegibilityProblem(f, minTextPx) {
  if (f.scenes > 0 && f.contentSeconds <= 0) return `every content scene (${f.scenes}) was dropped as unreadable in 9:16; only the title card would be left`;
  if (f.scenes > 0 && f.contentShare < SHORT_MIN_CONTENT_SHARE) return `only ${f.contentSeconds} s (${Math.round(f.contentShare * 100)}%) of the Short is its own content after ${f.dropped} unreadable scene(s) were dropped; at least ${Math.round(SHORT_MIN_CONTENT_SHARE * 100)}% is needed`;
  if (f.endCardDrawn === false) return "the end card's CTA text was not drawn (its font could not be loaded), so the Short ends on a card with no call to action";
  if (f.minTextPx != null && f.minTextPx < minTextPx) return `a kept scene draws its text at ${f.minTextPx}px on the 1080x1920 frame (needs ${minTextPx}px)`;
  return null;
}
var MIN_TEXT_PX_AT_1080 = 24;
var SHORT_LAYOUT = SOCIAL_VIDEO_LAYOUTS["9:16"];
var SHORT_OUT_SCALE = SHORT_LAYOUT.outputWidth / SHORT_LAYOUT.width;
var PANEL_FULL_WIDTH_MIN_CROP = (() => {
  let w = Math.ceil(SHORT_LAYOUT.outputWidth / AF_PANEL_MAX_UPSCALE / 2) * 2;
  while (panelFitWidth(w, SHORT_LAYOUT.width, SHORT_OUT_SCALE) < SHORT_LAYOUT.width) w += 2;
  return w;
})();
var pass22 = (reason = "OK") => ({ pass: true, reason });
var skip22 = (reason) => ({ pass: true, skipped: true, reason });
var na2 = (reason) => ({ pass: true, notApplicable: true, reason });
var missing = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
function socialPostIsShort(post) {
  const m = post.aiMeta || {};
  const w = Number(m.videoWidth);
  const h = Number(m.videoHeight);
  if (w > 0 && h > 0) return h > w;
  const aspect = typeof m.aspectRatio === "string" ? m.aspectRatio : void 0;
  const form = typeof m.videoForm === "string" ? m.videoForm : void 0;
  return isShortVideo({ aspectRatio: aspect, videoForm: form, format: post.format, channel: post.channel });
}
function socialPostPaceBand(post, _brand) {
  return postPaceBand({ form: socialPostIsShort(post) ? "short" : "long", meta: post.aiMeta });
}
function verdictFor(input) {
  var _a2;
  if (!String(input.post.videoUrl || "").trim()) return { skip: "No video." };
  if (!socialPostIsShort(input.post)) return { skip: "Not a Short (long-form keeps its own 60 to 90 s rule)." };
  const t2 = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming;
  if (!t2) return { skip: "Video timing not measured (no render stamp and ffmpeg could not read the file).", missing: true };
  return { verdict: shortPaceVerdict({ words: t2.words, durationSec: t2.durationSec, voiceoverSec: t2.voiceoverSec, minSceneSec: t2.minSceneSec }, postPaceBand({ form: "short", meta: input.post.aiMeta })) };
}
var [LENGTHEN, MORE_SCENES, FRESH] = SHORT_SCRIPT_RETRY_STEPS;
var REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND = "script-out-of-band";
var scriptSet = (s) => ({ regenerate: "script", script: s.mode, minWords: s.minWords, maxWords: s.maxWords, voiceSpeed: "natural" });
var minDurationCheck = {
  id: "video.min-duration",
  // v2 (PLAT-932): requireFacts; missing video timing fails "not measured" at approve and publish.
  version: 2,
  requireFacts: true,
  title: `Short runs ${SHORT_MIN_SECONDS} s or more`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." || v.skip.startsWith("Not a Short") ? na2(v.skip) : v.missing ? missing(v.skip) : skip22(v.skip);
    const d3 = v.verdict.duration;
    if (!d3) return missing("Video length not measured.");
    if (d3.ok) return pass22();
    return { pass: false, measured: (_a2 = d3.measured) != null ? _a2 : 0, limit: d3.limit, reason: d3.reason, blocker: "source-material" };
  },
  howToPass: `The Short runs ${SHORT_MIN_SECONDS} seconds or more, measured on the rendered video (aim ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} s): a ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} word script read at the voice's natural speed, with scenes planned to fill the time.`,
  manualFix: `Rewrite the voiceover to ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words (same idea, a concrete example), then Make video again. Never speed the voice up or pad with silence.`,
  ladder: [
    { label: LENGTHEN.label, directives: [{ kind: "video", set: scriptSet(LENGTHEN) }], blocker: "source-material" },
    { label: MORE_SCENES.label, directives: [{ kind: "video", set: __spreadProps3(__spreadValues3({}, scriptSet(MORE_SCENES)), { scenes: "more" }) }], blocker: "source-material" },
    { label: FRESH.label, directives: [{ kind: "video", set: scriptSet(FRESH) }], blocker: "source-material" }
  ]
};
var voicePaceCheck = {
  id: "video.voice-pace",
  // v3 (PLAT-876 S2): pace bands (format, narrowed by the kit's content type), hook allowance, a floor; long-form checked too.
  version: 3,
  requireFacts: true,
  title: "Voice pace inside its band (the post's content type, else its format)",
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2, _b;
    if (!String(input.post.videoUrl || "").trim()) return na2("No video.");
    const t2 = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming;
    if (!t2) return missing("Video timing not measured (no render stamp and ffmpeg could not read the file).");
    const band = socialPostPaceBand(input.post, input.brand);
    const v = voicePaceVerdict({ words: t2.words, spokenSec: (_b = t2.voiceoverSec) != null ? _b : t2.durationSec, hookWords: t2.hookWords, hookSec: t2.hookSec, bodyWords: t2.bodyWords, bodySec: t2.bodySec, spoken: t2.spoken }, band);
    if (!v) return missing("Voiceover words or length not measured.");
    if (v.unmeasured) return missing(v.reason);
    if (v.ok) return pass22(`${v.measured} words a second, inside ${v.limit}.`);
    return { pass: false, measured: v.measured, limit: v.limit, reason: v.reason, blocker: "source-material" };
  },
  howToPass: `The voice speaks inside its band, measured on the spoken voiceover (pauses over 0.6 s excluded): short-form 2.5 to 3.0 words a second, long-form 2.2 to 2.6, or the band of the content type the writer classified and stored on the post (entertainment / story / fast hooks 2.8 to 3.2, tutorial / how-to / product review / UGC demo 2.4 to 2.7, deep dive / education / finance-health / personal advice 2.0 to 2.4). The hook (first ${PACE_HOOK_SECONDS} s) may run up to ${PACE_HOOK_MAX_WPS}. Too slow fails as well as too fast. Natural voice speed (1.0, never sped up).`,
  manualFix: `Too fast: make video again and the same voice is re-timed with wider pauses (no new voice call). Too slow, or still too fast: the writer rewrites the script to the band's word count (duration x target words a second) and it is voiced once.`,
  // PLAT-876 S3: the re-time steps run only for a too-FAST voice (paceMiss 'fast': a too-slow voice
  // is refused there and goes to the rewrite). The rewrite is written to the pace band's word target
  // (wordBand 'pace': scriptWordTarget) and is the ladder's last step, one voice call.
  ladder: [
    { label: "Too fast: re-time the same voice with wider pauses (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", retime: "pauses", voiceSpeed: "natural", paceMiss: "fast" } }], blocker: "source-material" },
    { label: "Too fast: re-time the same voice, wider pauses and playback up to 3% slower (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", retime: "slower", voiceSpeed: "natural", paceMiss: "fast" } }], blocker: "source-material" },
    {
      label: "Only when the script is outside its pace word band: the writer rewrites it to the band (duration x target words a second) and it is voiced once",
      directives: [{ kind: "video", set: { regenerate: "script", script: "pauses", minWords: 75, maxWords: 90, wordBand: "pace", voiceSpeed: "natural", revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND } }],
      blocker: "source-material"
    }
  ]
};
function legibilityResult(input) {
  const meta = input.post.aiMeta || {};
  const f = meta.videoLegibility;
  if (!f || typeof f !== "object") {
    return meta.videoRenderPkg ? missing("Scene legibility not measured (the render stamped no videoLegibility facts).") : null;
  }
  const problem = shortLegibilityProblem(f, MIN_TEXT_PX_AT_1080);
  if (!problem) return null;
  return { pass: false, measured: f.minTextPx != null && f.minTextPx < MIN_TEXT_PX_AT_1080 ? f.minTextPx : f.contentShare, limit: f.minTextPx != null && f.minTextPx < MIN_TEXT_PX_AT_1080 ? MIN_TEXT_PX_AT_1080 : SHORT_MIN_CONTENT_SHARE, reason: `Scene legibility: ${problem}.`, blocker: "source-material" };
}
var sceneReadableCheck = {
  id: "video.scene-readable",
  // v2 (PLAT-932): requireFacts; missing video timing fails "not measured" at approve and publish.
  // v3 (PLAT-876 PR-B QA r4): also fails closed on the render's legibility facts (videoLegibility).
  version: 3,
  requireFacts: true,
  title: `Every scene ${SHORT_MIN_SCENE_SECONDS} s or longer`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." || v.skip.startsWith("Not a Short") ? na2(v.skip) : v.missing ? missing(v.skip) : skip22(v.skip);
    const legible = legibilityResult(input);
    if (legible) return legible;
    const s = v.verdict.scene;
    if (!s) return missing("Scene lengths not measured.");
    if (s.ok) return pass22();
    return { pass: false, measured: (_a2 = s.measured) != null ? _a2 : 0, limit: s.limit, reason: s.reason, blocker: "source-material" };
  },
  howToPass: `No scene of the Short is on screen for less than ${SHORT_MIN_SCENE_SECONDS} seconds, so each one can be read. Every kept scene draws its text at ${MIN_TEXT_PX_AT_1080}px or more on the 1080x1920 frame, and at least ${Math.round(SHORT_MIN_CONTENT_SHARE * 100)}% of the Short is its own content scenes (the renderer records what its legibility guard dropped).`,
  manualFix: `Make video again with fewer scenes on the same voice (no new voice call). Lengthen the script only when it is under ${SHORT_SCRIPT_WORDS.min} words.`,
  ladder: [
    { label: "Make the video again with fewer, longer scenes on the same voice (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", scenes: "fewer" } }], blocker: "source-material" },
    { label: "Merge short scenes into their neighbours and re-time the same voice (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", scenes: "fewer", retime: "slower" } }], blocker: "source-material" },
    {
      label: `Only when the script is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words: ${LENGTHEN.label.charAt(0).toLowerCase()}${LENGTHEN.label.slice(1)}, voiced once`,
      directives: [{ kind: "video", set: __spreadProps3(__spreadValues3({}, scriptSet(LENGTHEN)), { revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND }) }],
      blocker: "source-material"
    }
  ]
};
var PACE_PREFLIGHT_CHECKS = [minDurationCheck, voicePaceCheck, sceneReadableCheck];
var ALL3 = ["post-text", "image", "video"];
var pass3 = (reason = "OK") => ({ pass: true, reason });
function channelOf2(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function escapeRe2(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
var URL_RE = /https?:\/\/[^\s<>"']+/g;
var TAG_TOKEN_RE = /(^|[^\p{L}\p{N}_&])([#＃][\p{L}\p{N}_]+)/gu;
function proseOf(text) {
  return String(text || "").replace(URL_RE, " ").replace(TAG_TOKEN_RE, "$1 ");
}
function phraseRegex(phrase, flags = "giu") {
  return new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRe2(String(phrase).trim()).replace(/\s+/g, "\\s+")}(?![\\p{L}\\p{N}_])`, flags);
}
function countPhrase(text, phrase) {
  if (!String(phrase || "").trim()) return 0;
  return (text.match(phraseRegex(phrase)) || []).length;
}
function hashtagRangeFor(input) {
  var _a2, _b;
  const ch2 = channelOf2(input.post);
  const base = SOCIAL_HASHTAG_LIMITS[ch2];
  if (!base) return null;
  const cap = (_b = (_a2 = input.brand) == null ? void 0 : _a2.maxHashtags) == null ? void 0 : _b[ch2];
  const max = typeof cap === "number" && Number.isFinite(cap) && cap >= 0 ? Math.min(base.max, cap) : base.max;
  return { min: Math.min(base.min, max), max };
}
var hashtagCountCheck = {
  id: "text.hashtag-count",
  version: 1,
  title: "Hashtag count for the channel",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const range = hashtagRangeFor(input);
    if (!range) return pass3("No hashtag range for this channel.");
    const n = hashtagsIn(input.post.caption).length;
    if (n >= range.min && n <= range.max) return pass3();
    const ch2 = channelOf2(input.post);
    const limit = range.max === 0 ? "0" : `${range.min}-${range.max}`;
    return {
      pass: false,
      measured: n,
      limit,
      reason: `${n} hashtag${n === 1 ? "" : "s"} on ${ch2}; the limit is ${range.max === 0 ? "none" : `${range.min} to ${range.max}`}.`,
      blocker: n > range.max ? "channel-or-brand-rule" : "source-material"
    };
  },
  howToPass: "The final caption carries the channel's hashtag count: Instagram, LinkedIn, TikTok and YouTube (description) 3 to 5, Facebook 1 to 3, Google Business none, and never more than the brand's own cap.",
  manualFix: "Delete hashtags from the end of the block until the count fits, or add researched tags for the topic when it is under the minimum.",
  ladder: [
    { label: "Dedupe the hashtags and trim the block to the channel maximum in code (no new tags)", directives: [{ kind: "text", set: { capHashtags: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with the researched hashtags at the channel count", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var BANNED_HASHTAGS = ["fyp", "foryou", "foryoupage", "viral", "trending"];
function findBannedHashtags(text) {
  const banned = new Set(BANNED_HASHTAGS);
  return hashtagsIn(text).filter((t2) => banned.has(t2.slice(1).toLowerCase()));
}
var hashtagBannedCheck = {
  id: "text.hashtag-banned",
  version: 1,
  title: "No engagement-bait hashtags",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const hits = findBannedHashtags(input.post.caption);
    if (!hits.length) return pass3();
    return { pass: false, measured: hits.join(" "), limit: "none of #fyp #foryou #foryoupage #viral #trending", reason: `Banned hashtag${hits.length > 1 ? "s" : ""} in the caption: ${hits.join(" ")}.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "No #fyp, #foryou, #foryoupage, #viral or #trending (any case) on any channel.",
  manualFix: "Delete those hashtags; keep the researched topic tags.",
  ladder: [
    { label: "Drop the banned hashtags in code", directives: [{ kind: "text", set: { dropBannedHashtags: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with researched hashtags only", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function camelWords(tag) {
  return tag.replace(/^[#＃]/, "").match(new RegExp("\\p{Lu}+(?!\\p{Ll})|\\p{Lu}?\\p{Ll}+|\\p{N}+", "gu")) || [];
}
function findCompoundHashtags(text, brandNames = []) {
  const own = new Set(brandNames.map((n) => n.replace(/[\s#＃]+/g, "").toLowerCase()).filter(Boolean));
  return hashtagsIn(text).filter((t2) => {
    const body = t2.slice(1);
    if (own.has(body.toLowerCase())) return false;
    if (!new RegExp("\\p{Lu}", "u").test(body.slice(1))) return false;
    return camelWords(t2).length >= 3;
  });
}
var hashtagCompoundCheck = {
  id: "text.hashtag-compound",
  version: 1,
  title: "No invented compound hashtags",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const hits = findCompoundHashtags(input.post.caption, (_a2 = input.brand) == null ? void 0 : _a2.brandNames);
    if (!hits.length) return pass3();
    return { pass: false, measured: hits.join(" "), limit: "CamelCase hashtags of 2 words or fewer", reason: `Invented compound hashtag${hits.length > 1 ? "s" : ""}: ${hits.join(" ")} (3 or more words joined; nobody searches it).`, blocker: "source-material" };
  },
  howToPass: "No hashtag joins 3 or more CamelCase words into a tag nobody searches (#CreateVideoJob). Keep researched tags people follow.",
  manualFix: "Delete the compound hashtag; keep the researched tags.",
  ladder: [
    { label: "Drop the compound hashtags in code, keeping the researched tags", directives: [{ kind: "text", set: { dropCompoundHashtags: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with researched hashtags only", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function isYouTubeShort(post) {
  return channelOf2(post) === "youtube" && socialPostIsShort(post);
}
function hasShortsTag(text) {
  return hashtagsIn(text).some((t2) => t2.slice(1).toLowerCase() === "shorts");
}
var shortsHashtagCheck = {
  id: "youtube.shorts-hashtags",
  version: 1,
  title: "YouTube Short carries #Shorts",
  group: "Channel rules",
  appliesTo: { kinds: ALL3, channels: ["youtube"] },
  run(input) {
    if (!isYouTubeShort(input.post)) return pass3("Not a YouTube Short.");
    if (hasShortsTag(input.post.caption)) return pass3();
    return { pass: false, measured: "no #Shorts", limit: "#Shorts in the hashtags", reason: "The YouTube Short has no #Shorts hashtag.", blocker: "channel-or-brand-rule" };
  },
  howToPass: "A YouTube Short's hashtags include #Shorts (it counts toward the 3 to 5).",
  manualFix: "Add #Shorts to the hashtag block and drop the weakest tag if that makes more than 5.",
  ladder: [
    { label: "Add #Shorts to the hashtag block in code (trim to 5, keeping #Shorts)", directives: [{ kind: "text", set: { addShortsTag: true } }], blocker: "channel-or-brand-rule" },
    { label: "Rewrite the copy with #Shorts and researched hashtags", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var BRAND_NAMED_MIN = 1;
var BRAND_NAMED_MAX = 2;
function brandNameCount(post, names) {
  const text = proseOf([post.caption, post.title].filter(Boolean).join("\n"));
  const list = [...new Set(names.map((n) => String(n || "").trim()).filter(Boolean))].sort((a, b) => b.length - a.length);
  if (!list.length) return 0;
  const re = new RegExp(list.map((n) => phraseRegex(n, "giu").source).join("|"), "giu");
  return (text.match(re) || []).length;
}
var brandNamedCheck = {
  id: "text.brand-named",
  // v2 (PLAT-927 D1, Rob 12/5): no brandNames configured is NOT measured (fails at approve / publish).
  version: 2,
  title: "Copy names the brand once or twice",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const names = (((_a2 = input.brand) == null ? void 0 : _a2.brandNames) || []).filter((n2) => String(n2 || "").trim());
    if (!names.length && input.stage === "draft") return { pass: true, notApplicable: true, reason: "No brand names configured yet (checked at Approve)." };
    if (!names.length) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: no brand names (brandNames) are configured for this brand." };
    const n = brandNameCount(input.post, names);
    if (n >= BRAND_NAMED_MIN && n <= BRAND_NAMED_MAX) return pass3();
    return {
      pass: false,
      measured: n,
      limit: `${BRAND_NAMED_MIN}-${BRAND_NAMED_MAX}`,
      reason: n ? `The copy names ${names[0]} ${n} times; the limit is ${BRAND_NAMED_MAX}.` : `The copy never names ${names[0]}; it needs ${BRAND_NAMED_MIN} or ${BRAND_NAMED_MAX} mentions.`,
      blocker: "source-material"
    };
  },
  howToPass: "The hook, body and title together name the brand (or an approved alias) once or twice. Hashtags and links do not count.",
  manualFix: "No manual step (Rob 12/7): the writer rewrites the copy naming the brand once or twice, then writes fresh copy from the brief; after that a system-fix card is filed for the writer (or the brand names in the kit) and the post reruns once the fix ships.",
  ladder: [
    { label: "Rewrite the copy naming the brand once or twice", directives: [{ kind: "text", set: { rewrite: "brand-named" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var PRIMARY_KEYWORD_CHANNELS = ["youtube", "tiktok", "instagram", "facebook"];
var PRIMARY_KEYWORD_WINDOW = 100;
function primaryKeywordsIn(caption, keywords) {
  const head = String(caption || "").trim().slice(0, PRIMARY_KEYWORD_WINDOW);
  return keywords.filter((k) => countPhrase(head, k) > 0);
}
function storedPostKeywords(aiMeta) {
  const m = aiMeta || {};
  const post = m.post && typeof m.post === "object" ? m.post : {};
  const src = typeof post.primaryKeyword === "string" && post.primaryKeyword.trim() ? post : m;
  const primary = typeof src.primaryKeyword === "string" ? src.primaryKeyword.trim() : "";
  if (!primary) return null;
  const secondary = Array.isArray(src.secondaryKeywords) ? src.secondaryKeywords.map((k) => String(k || "").trim()).filter(Boolean).slice(0, 3) : [];
  return __spreadValues3(__spreadValues3(__spreadValues3({
    primaryKeyword: primary,
    secondaryKeywords: secondary
  }, typeof src.keywordSource === "string" ? { keywordSource: src.keywordSource } : {}), typeof src.keywordRationale === "string" ? { keywordRationale: src.keywordRationale } : {}), storedContentType(aiMeta) ? { contentType: storedContentType(aiMeta) } : {});
}
function storedContentType(aiMeta) {
  return contentTypeOfMeta(aiMeta);
}
var primaryKeywordCheck = {
  id: "text.primary-keyword",
  // v3 (Rob 12/5 9:48 PM): checks THIS post's researched primaryKeyword (writer), never a brand list.
  // No stored keyword = not measured = fail at approve / publish; the ladder asks the writer to research one.
  version: 3,
  title: "Primary keyword in the first 100 characters",
  appliesTo: { kinds: ALL3, channels: PRIMARY_KEYWORD_CHANNELS },
  run(input) {
    const kw = storedPostKeywords(input.post.aiMeta);
    if (!kw && input.stage === "draft") return { pass: true, notApplicable: true, reason: "No researched keyword yet (checked at Approve)." };
    if (!kw) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: this post has no researched primary keyword (the writer researches one)." };
    if (primaryKeywordsIn(input.post.caption, [kw.primaryKeyword]).length) return pass3();
    return {
      pass: false,
      measured: String(input.post.caption || "").trim().slice(0, PRIMARY_KEYWORD_WINDOW),
      limit: kw.primaryKeyword,
      reason: `The first ${PRIMARY_KEYWORD_WINDOW} characters of the caption do not carry this post's primary keyword ("${kw.primaryKeyword}").`,
      blocker: "source-material"
    };
  },
  howToPass: `The first ${PRIMARY_KEYWORD_WINDOW} characters of the caption or description (not the title) contain this post's primary keyword (researched by the writer from the topic, media, transcript and the brand's niche), word for word, in plain words.`,
  manualFix: "No manual step (Rob 12/7): the writer researches the keyword and rewrites the opening with it, then writes fresh copy around a fresh keyword; after that a system-fix card is filed for the keyword research or the writer and the post reruns once the fix ships.",
  ladder: [
    { label: "Writer researches a primary keyword and rewrites the opening with it", directives: [{ kind: "text", set: { rewrite: "keyword-research" } }], blocker: "missing-generator-option" },
    { label: "Writer researches a fresh keyword and writes fresh copy opening with it", directives: [{ kind: "text", set: { rewrite: "keyword-research-fresh" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
function findBannedPhrases(text, phrases) {
  const hay = String(text || "").replace(URL_RE, " ");
  return (phrases || []).filter((p) => countPhrase(hay, p) > 0);
}
var internalJargonCheck = {
  id: "text.internal-jargon",
  // v2 (PLAT-927 QA E): a brand whose live kit has no banned phrases is not measured (fails at approve).
  version: 2,
  title: "No internal jargon",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2, _b;
    const phrases = (_a2 = input.brand) == null ? void 0 : _a2.bannedPhrases;
    if (!(phrases == null ? void 0 : phrases.length) && input.stage !== "draft" && (((_b = input.brand) == null ? void 0 : _b.kitMissing) || []).includes("bannedPhrases")) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: this brand's live kit lists no banned phrases (generation.bannedPhrases)." };
    if (!(phrases == null ? void 0 : phrases.length)) return pass3("No internal phrases listed for this brand.");
    const hits = findBannedPhrases([input.post.caption, input.post.title].filter(Boolean).join("\n"), phrases);
    if (!hits.length) return pass3();
    return { pass: false, measured: hits.join(", "), limit: "none", reason: `Internal phrase${hits.length > 1 ? "s" : ""} in the copy: ${hits.map((h) => `"${h}"`).join(", ")}.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "None of the brand's internal phrases (the kit's banned phrases) appear in the caption or title.",
  manualFix: "Say what the reader gets in plain words instead of the internal name.",
  ladder: [
    { label: "Rewrite the copy without the internal phrases (named to the writer)", directives: [{ kind: "text", set: { rewrite: "avoid-banned-phrases" } }], blocker: "missing-generator-option" },
    { label: "Drop every sentence that uses an internal phrase", directives: [{ kind: "text", set: { dropBannedPhraseSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function cleanUrl(u) {
  return u.replace(/[.,;:!?)\]]+$/, "");
}
function duplicateLinks(text) {
  const seen = /* @__PURE__ */ new Map();
  for (const raw of String(text || "").match(URL_RE) || []) {
    const u = cleanUrl(raw);
    seen.set(u, (seen.get(u) || 0) + 1);
  }
  return [...seen.entries()].filter(([, n]) => n > 1).map(([u]) => u);
}
var duplicateLinkCheck = {
  id: "text.duplicate-link",
  version: 1,
  title: "Each link once",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const dups = duplicateLinks(input.post.caption);
    if (!dups.length) return pass3();
    return { pass: false, measured: dups.join(" "), limit: "each URL once", reason: `The caption repeats ${dups.length > 1 ? "links" : "a link"}: ${dups.join(", ")}.`, blocker: "source-material" };
  },
  howToPass: "No URL appears more than once in the caption.",
  manualFix: "Delete the second copy of the link.",
  ladder: [
    { label: "Remove the repeated link in code", directives: [{ kind: "text", set: { dedupeLinks: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with one link", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function inlineBullets(text) {
  let n = 0;
  for (const line of String(text || "").split("\n")) {
    const at = line.indexOf("\u2022");
    if (at < 0) continue;
    const first = line.trimStart().startsWith("\u2022") ? 1 : 0;
    n += (line.match(/•/g) || []).length - first;
  }
  return n;
}
var bulletsOnLinesCheck = {
  id: "text.bullets-on-lines",
  version: 1,
  title: "Each bullet on its own line",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const n = inlineBullets(input.post.caption);
    if (!n) return pass3();
    return { pass: false, measured: n, limit: 0, reason: `${n} bullet${n === 1 ? "" : "s"} ("\u2022") run on inside a line instead of starting their own line.`, blocker: "source-material" };
  },
  howToPass: 'When the caption uses "\u2022" bullets, each bullet starts its own line.',
  manualFix: 'Put a line break before each "\u2022".',
  ladder: [
    { label: "Put each bullet on its own line in code", directives: [{ kind: "text", set: { bulletsOnLines: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with one bullet per line", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var YOUTUBE_DESCRIPTION_MIN_WORDS = 200;
var YOUTUBE_LONG_MIN_TAGS = 10;
var YOUTUBE_LONG_MIN_SECONDS = 60;
var CHAPTER_LINE = /^\s*(\d{1,2}:)?\d{1,2}:\d{2}\s+\S/;
function descriptionWords(text) {
  const prose = String(text || "").split("\n").filter((l) => !CHAPTER_LINE.test(l)).join("\n");
  return proseOf(prose).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}
function hasChapterLines(text) {
  const lines = String(text || "").split("\n").filter((l) => CHAPTER_LINE.test(l));
  return lines.length >= 3 && /^\s*(0:)?0?0:00\s/.test(lines[0]);
}
function videoSecondsOf(input) {
  var _a2, _b;
  const t2 = (_b = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming) == null ? void 0 : _b.durationSec;
  if (typeof t2 === "number" && Number.isFinite(t2) && t2 > 0) return t2;
  const ms2 = Number((input.post.aiMeta || {}).videoDurationMs);
  return Number.isFinite(ms2) && ms2 > 0 ? ms2 / 1e3 : null;
}
function storedTags(post) {
  var _a2;
  const meta = post.aiMeta || {};
  const raw = (_a2 = post.tags) != null ? _a2 : Array.isArray(meta.youtubeTags) ? meta.youtubeTags : Array.isArray(meta.tags) ? meta.tags : null;
  if (!raw || !raw.length) return null;
  return raw.map((t2) => String(t2 || "").trim()).filter(Boolean);
}
var youtubeDescriptionCheck = {
  id: "youtube.description-length",
  // v2 (PLAT-927 D1): unknown length is not measured (fails); the 10-tag minimum fails with no tags stored.
  version: 2,
  title: "Long-form YouTube description, chapters and tags",
  group: "Channel rules",
  appliesTo: { kinds: ["video"], channels: ["youtube"] },
  run(input) {
    if (!String(input.post.videoUrl || "").trim()) return pass3("No video.");
    if (socialPostIsShort(input.post)) return pass3("A Short (exempt).");
    const seconds = videoSecondsOf(input);
    if (seconds === null && input.stage === "draft") return { pass: true, notApplicable: true, reason: "Video length not known yet (checked at Approve)." };
    if (seconds === null) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: the video length is unknown." };
    if (seconds < YOUTUBE_LONG_MIN_SECONDS) return pass3(`Under ${YOUTUBE_LONG_MIN_SECONDS} s.`);
    const words = descriptionWords(input.post.caption);
    const problems = [];
    if (words < YOUTUBE_DESCRIPTION_MIN_WORDS) problems.push(`the description is ${words} words, minimum ${YOUTUBE_DESCRIPTION_MIN_WORDS}`);
    if (!hasChapterLines(input.post.caption)) problems.push("the description has no chapter lines (3 or more timestamps from 0:00)");
    const tags = storedTags(input.post);
    if (tags && tags.length < YOUTUBE_LONG_MIN_TAGS || !tags && input.stage !== "draft") problems.push(`${tags ? tags.length : "no"} tags stored, minimum ${YOUTUBE_LONG_MIN_TAGS}`);
    if (!problems.length) return pass3();
    return {
      pass: false,
      measured: `${words} words${hasChapterLines(input.post.caption) ? ", chapters" : ", no chapters"}${tags ? `, ${tags.length} tags` : ""}`,
      limit: `${YOUTUBE_DESCRIPTION_MIN_WORDS} words, chapters, ${YOUTUBE_LONG_MIN_TAGS} tags`,
      reason: `Long-form YouTube video: ${problems.join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: `A long-form YouTube video (not a Short, ${YOUTUBE_LONG_MIN_SECONDS} s or more) has a description of ${YOUTUBE_DESCRIPTION_MIN_WORDS} words or more with chapter lines (timestamps from 0:00), and ${YOUTUBE_LONG_MIN_TAGS} or more stored tags (none stored fails). Shorts are exempt.`,
  manualFix: "No manual step (Rob 12/7): chapter lines are added in code and the writer expands the description from the script; after that a system-fix card is filed for the description writer and the post reruns once the fix ships.",
  ladder: [
    { label: "Add chapter lines from the video script in code", directives: [{ kind: "text", set: { addChapters: true } }], blocker: "source-material" },
    { label: "Rewrite the description to 200+ words from the script", directives: [{ kind: "text", set: { rewrite: "youtube-description" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var SEO_PREFLIGHT_CHECKS = [
  hashtagCountCheck,
  hashtagBannedCheck,
  hashtagCompoundCheck,
  shortsHashtagCheck,
  brandNamedCheck,
  primaryKeywordCheck,
  internalJargonCheck,
  duplicateLinkCheck,
  bulletsOnLinesCheck,
  youtubeDescriptionCheck
];
var FILL_SKIP_BACKOFF_MS = 24 * 60 * 60 * 1e3;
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
function socialFixFieldFor(message) {
  const m = message.toLowerCase();
  if (m.includes("youtube title") || m === "youtube needs a title.") return "title";
  if (m.includes("thumbnail")) return "thumbnail";
  if (m.includes("publishing is not available")) return "channel";
  if (m.includes("does not support") || m.includes("post as a reel")) return "format";
  if (m.includes("private posts")) return "visibility";
  if (m.includes("not a public https url")) return "media";
  if (m.includes("needs a video") || m.includes("needs an image") || m.includes("take a video") || m.includes("at most") || m.includes("carousel") || m.includes("reel needs") || m.includes("story takes")) {
    return "media";
  }
  return "caption";
}
var MEDIA_FIELDS = ["media", "thumbnail"];
function socialHoldReason(flags, post) {
  if (!flags.length) return "";
  const parts = flags.map((f) => {
    if (f.message === "YouTube title is over 70 characters.") {
      const n = ((post == null ? void 0 : post.title) || "").replace(/\s+/g, " ").trim().length;
      return `YouTube title is over ${YOUTUBE_TITLE_MAX} characters${n ? ` (${n})` : ""}. Shorten the title.`;
    }
    return f.message;
  });
  return `Held: ${parts.join(" ")}`;
}
function prePublishCheck(post, opts = {}) {
  var _a2, _b, _c;
  const stage = (_a2 = opts.stage) != null ? _a2 : "publish";
  const link = ((_b = post.linkUrl) == null ? void 0 : _b.trim()) || "";
  let flags = validateSocialPost(post).map((message) => ({
    field: link && message === `${post.linkUrl} is not a public https URL.` ? "link" : socialFixFieldFor(message),
    message
  }));
  if (stage !== "publish") flags = flags.filter((f) => !MEDIA_FIELDS.includes(f.field));
  if (post.videoUrl && ((_c = post.videoShake) == null ? void 0 : _c.shaky)) flags.push({ field: "media", message: videoShakeMessage(post.videoShake) });
  if (post.imageOverlay === false && isTextImagePost(post)) flags.push({ field: "media", message: IMAGE_OVERLAY_MESSAGE });
  if (post.stillProblem && isTextImagePost(post)) flags.push({ field: "media", message: post.stillProblem });
  if (post.channel === "google_business") {
    const gbp = gbpSendText(post.caption);
    if (!gbp.ok) flags.push({ field: "caption", message: gbpHashtagMessage(gbp.tags) });
  }
  return { ok: flags.length === 0, flags, reason: socialHoldReason(flags, post) };
}
function captionTitleLine(caption) {
  return caption.split("\n").map((l) => l.trim()).find(Boolean) || "";
}
var _a;
var YOUTUBE_PLATFORM_TITLE_MAX = (_a = SOCIAL_CHANNEL_RULES.youtube.titleMax) != null ? _a : 100;
var YOUTUBE_THUMBNAIL_MAX_BYTES = 2 * 1024 * 1024;
function socialCodeFixBodyProblem(channel, before, after, opts = {}) {
  const ch2 = socialChannelOf(channel) || channel;
  const rule = SOCIAL_CHANNEL_RULES[ch2];
  const label = (rule == null ? void 0 : rule.label) || channel;
  const b = String(before || "");
  const a = String(after || "");
  const tags = (t2) => new Set((stripHashtagsOff(t2).match(/[#＃][\p{L}\p{N}_]+/gu) || []).map((x) => x.slice(1).toLowerCase()));
  const overMax = Boolean((rule == null ? void 0 : rule.captionMax) && b.length > rule.captionMax);
  if (ch2 !== "google_business" && !opts.allowSentenceDrops && !overMax) {
    const kept = tags(a);
    const dropped = [...tags(b)].filter((t2) => !kept.has(t2));
    if (dropped.length) return `The code fix dropped hashtags ${dropped.map((t2) => `#${t2}`).join(" ")}, and ${label} allows hashtags.`;
  }
  if (a.length >= b.length || opts.allowSentenceDrops) return null;
  const base = ch2 === "google_business" ? stripHashtags(b) : b;
  const max = rule == null ? void 0 : rule.captionMax;
  if (max && base.length > max) {
    if (a.length >= max - 40) return null;
    return `The code fix cut the body to ${a.length} characters; ${label} only needs it at ${max} or fewer.`;
  }
  if (a === base) return null;
  return `The code fix shortened the body from ${b.length} to ${a.length} characters, and it was within ${label}'s limit${max ? ` of ${max}` : ""}.`;
}
function stripHashtagsOff(text) {
  return String(text || "").split(/(https?:\/\/\S+)/g).filter((part) => !/^https?:\/\//.test(part)).join(" ");
}
function stripHashtags(text) {
  return String(text || "").split(/(https?:\/\/\S+)/g).map((part) => /^https?:\/\//.test(part) ? part : part.replace(/(^|\s)[#＃][\p{L}\p{N}_]+/gu, "$1")).join("").replace(/[ \t]{2,}/g, " ").replace(/[ \t]+\n/g, "\n").trim();
}
var SOCIAL_VIDEO_RENDER_VERSION = 3;
var SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF = "2026-11-29T23:22:27.000Z";
var envOf = () => typeof process !== "undefined" && process.env ? process.env : {};
function currentSocialRenderVersion(env = envOf()) {
  const n = Number(env.SOCIAL_VIDEO_RENDER_VERSION);
  return Number.isInteger(n) && n > 0 ? n : SOCIAL_VIDEO_RENDER_VERSION;
}
function cutoffMs(env) {
  const t2 = Date.parse(String(env.SOCIAL_VIDEO_RENDER_CUTOFF || SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF));
  return Number.isFinite(t2) ? t2 : Date.parse(SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF);
}
function renderedByDesk(meta) {
  return Boolean(meta && (meta.videoCompositor || meta.videoGeneratedAt || meta.videoRenderVersion != null || meta.videoBeatManifest));
}
function socialRenderVersionOf(meta, env = envOf()) {
  const v = Number(meta == null ? void 0 : meta.videoRenderVersion);
  if (Number.isInteger(v) && v > 0) return v;
  const at = Date.parse(String((meta == null ? void 0 : meta.videoGeneratedAt) || ""));
  if (Number.isFinite(at)) return at >= cutoffMs(env) ? 2 : 1;
  return 1;
}
function socialVideoRenderOutdated(post, env = envOf()) {
  if (!(post == null ? void 0 : post.videoUrl)) return false;
  const meta = post.aiMeta && typeof post.aiMeta === "object" ? post.aiMeta : {};
  if (!renderedByDesk(meta)) return false;
  return socialRenderVersionOf(meta, env) < currentSocialRenderVersion(env);
}
var PALETTE_MAX_DELTA_E = 25;
var PALETTE_MIN_SHARE = 0.12;
var PALETTE_MAX_OFF_SHARE = 0.5;
var FEED_DISPLAY_WIDTH_PX = 375;
var SCREENSHOT_MIN_FEED_TEXT_PX = 9;
function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function toLab(r, g, b) {
  const lin = (c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const R = lin(r);
  const G = lin(g);
  const B = lin(b);
  const x = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  const y = R * 0.2126 + G * 0.7152 + B * 0.0722;
  const z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const f = (t2) => t2 > 8856e-6 ? Math.cbrt(t2) : 7.787 * t2 + 16 / 116;
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))];
}
function deltaE(a, b) {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  if (!x || !y) return Infinity;
  const p = toLab(...x);
  const q = toLab(...y);
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
}
function paletteProblem(stats, palette) {
  const pal = palette.filter((h) => hexToRgb(h));
  if (!pal.length) return "";
  const chrom = stats.colors.filter((c) => c.chroma);
  const chromTotal = chrom.reduce((s, c) => s + c.share, 0);
  if (!chromTotal) return "";
  let off = 0;
  const offColors = [];
  for (const c of chrom) {
    const share = c.share / chromTotal;
    if (share < PALETTE_MIN_SHARE) continue;
    const best = Math.min(...pal.map((p) => deltaE(c.hex, p)));
    if (best > PALETTE_MAX_DELTA_E) {
      off += share;
      offColors.push(`${c.hex} (${Math.round(share * 100)}%, \u0394E ${Math.round(best)})`);
    }
  }
  if (off <= PALETTE_MAX_OFF_SHARE) return "";
  return `The main colors are not the brand palette (${pal.join(", ")}): ${offColors.join(", ")} make up ${Math.round(off * 100)}% of the colored area.`;
}
function feedTextHeightPx(lineHeightSourcePx, imageWidthPx) {
  return imageWidthPx > 0 ? lineHeightSourcePx * FEED_DISPLAY_WIDTH_PX / imageWidthPx : 0;
}
var pass4 = (reason = "Passed.") => ({ pass: true, reason });
var skip3 = (reason) => ({ pass: true, skipped: true, reason });
var brandPaletteCheck = {
  id: "image.brand-palette",
  // v2 (PLAT-927 D1, Rob 12/5): no palette configured is not measured (fails at approve / publish).
  version: 2,
  title: "Image colors are the brand's palette",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2, _b;
    const palette = ((_a2 = input.brand) == null ? void 0 : _a2.palette) || [];
    if (!palette.length && input.stage === "draft") return { pass: true, notApplicable: true, reason: "No brand palette configured yet (checked at Approve)." };
    if (!palette.length) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: the brand kit has no palette configured." };
    const stats = (_b = input.facts) == null ? void 0 : _b.imageColors;
    if (!stats) return skip3("Colors not measured.");
    const problem = paletteProblem(stats, palette);
    if (!problem) return pass4();
    return { pass: false, measured: stats.colors.filter((c) => c.chroma).slice(0, 3).map((c) => c.hex).join(", "), limit: palette.join(", "), reason: problem, blocker: "source-material" };
  },
  howToPass: "The image's main colored areas are the brand kit's colors (within \u0394E 25); neutrals do not count.",
  manualFix: "Pick a gallery image in the brand's colors, or make a new image from the brand kit.",
  ladder: [
    { label: "Pick a gallery image in the brand's colors", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "off-palette" } }], blocker: "missing-asset" },
    { label: "Make a new image from the brand kit", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" },
    { label: "Make a new image again from the brand kit", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
  ]
};
var screenshotReadableCheck = {
  id: "image.screenshot-readable",
  version: 1,
  title: "App screenshot readable at feed size",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2;
    const t2 = (_a2 = input.facts) == null ? void 0 : _a2.screenshotText;
    if (t2 === void 0) return { pass: true, notApplicable: true, reason: "Not an app screenshot." };
    if (t2 === null) return skip3("No text found to measure.");
    const feed = feedTextHeightPx(t2.lineHeightPx, t2.imageWidth);
    if (feed >= SCREENSHOT_MIN_FEED_TEXT_PX) return pass4();
    return {
      pass: false,
      measured: `${feed.toFixed(1)} px`,
      limit: `${SCREENSHOT_MIN_FEED_TEXT_PX} px at ${FEED_DISPLAY_WIDTH_PX} px wide`,
      reason: `The screenshot's text is about ${feed.toFixed(1)} px tall in the feed (${t2.lineHeightPx} px lines on a ${t2.imageWidth} px wide image); it needs ${SCREENSHOT_MIN_FEED_TEXT_PX} px to read on a phone.`,
      blocker: "source-material"
    };
  },
  howToPass: `Screenshot text shows at least ${SCREENSHOT_MIN_FEED_TEXT_PX} px tall when the image is ${FEED_DISPLAY_WIDTH_PX} px wide: crop to the part that matters, or capture at phone width.`,
  manualFix: "Capture the screen at a phone or narrow width, or crop to one card or button, then refit it to the channel canvas.",
  ladder: [
    { label: "Refit the screenshot onto the canvas (fills more of the frame)", directives: [{ kind: "image", set: { refit: "canvas" } }], blocker: "source-material" },
    { label: "Pick another gallery image (a closer capture)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "small-text" } }], blocker: "missing-asset" },
    { label: "Make a new image with large text", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
  ]
};
var VISUAL_PREFLIGHT_CHECKS = [brandPaletteCheck, screenshotReadableCheck];
var UNAPPROVED_VIDEO_PREFIX = "staff-video/unapproved/";
var UNAPPROVED_VIDEO_RETENTION_MS = 14 * 24 * 60 * 60 * 1e3;
function videoObjectKey(url) {
  const raw = String(url || "").trim();
  if (!raw) return null;
  let path = raw;
  try {
    path = decodeURIComponent(new URL(raw).pathname);
  } catch (e) {
    try {
      path = decodeURIComponent(raw);
    } catch (e2) {
      path = raw;
    }
  }
  const at = path.indexOf("staff-video/");
  if (at < 0) return null;
  const key = path.slice(at).split("?")[0];
  if (key.includes("..")) return null;
  if (!/^staff-video\/(unapproved|approved)\/[a-zA-Z0-9._/-]+$/.test(key)) return null;
  return key;
}
var RENDER_SOURCES = ["render", "platform-render"];
var AF_RENDER_SOURCES = ["render", "platform-render"];
var pass23 = (reason = "OK") => ({ pass: true, reason });
var skip23 = (reason) => ({ pass: true, skipped: true, reason });
var na3 = (reason) => ({ pass: true, notApplicable: true, reason });
var ALREADY_SCHEDULED = ["scheduled", "queued", "published"];
function afVideoStandardScope(input) {
  if (input.stage !== "approve") return "Checked at Approve only; publish checks the official hard caps.";
  if (!String(input.post.videoUrl || "").trim()) return "No video.";
  if (ALREADY_SCHEDULED.includes(String(input.post.status || "").toLowerCase())) return "Already scheduled; the AF video standard applies to new drafts.";
  if (!socialPostIsShort(input.post)) return "Not a Short.";
  return null;
}
var metaOf = (input) => input.post.aiMeta || {};
var num = (v) => typeof v === "number" && Number.isFinite(v) ? v : null;
function verdict(r, measured, limit) {
  if (r.ok) return pass23(r.message);
  return { pass: false, measured, limit, reason: r.message, blocker: "source-material" };
}
function scoped(input, run) {
  const out = afVideoStandardScope(input);
  if (out) return na3(out);
  return run(metaOf(input));
}
var afResolutionCheck = {
  id: "video.af-resolution",
  // v2 (PLAT-927 QA): falls back to the measured file when the render stamp is missing.
  version: 2,
  title: `Short is ${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height} (AF standard)`,
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    var _a2, _b, _c, _d;
    const file = (_a2 = input.facts) == null ? void 0 : _a2.videoFile;
    const w = (_b = num(meta.videoWidth)) != null ? _b : num(file == null ? void 0 : file.width);
    const h = (_c = num(meta.videoHeight)) != null ? _c : num(file == null ? void 0 : file.height);
    if (w == null || h == null) return skip23("Rendered size not stamped and the file could not be measured.");
    const r = checkOutputResolution({ width: w, height: h }, { vertical: true });
    if (!r.ok && ((_d = input.env) == null ? void 0 : _d.SOCIAL_AF_RESOLUTION_GATE) !== "hold") return na3(`${r.message} (waived: SOCIAL_AF_RESOLUTION_GATE is not "hold").`);
    return verdict(r, `${w}x${h}`, `${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height}`);
  }),
  howToPass: `The Short is rendered at exactly ${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height}, the same as this brand's customer videos.`,
  manualFix: "No manual step (Rob 12/7): the video is made again at 1080x1920, then the file is conformed; after that a system-fix card is filed for the render and the post reruns once the fix ships.",
  ladder: [
    { label: "Make the video again at 1080x1920", directives: [{ kind: "video", set: { rerender: "current", width: 1080, height: 1920 } }], blocker: "missing-generator-option" },
    { label: "Conform the rendered file to 1080x1920", directives: [{ kind: "video", set: { conform: "1080x1920" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var afCaptionsSafeCheck = {
  id: "video.af-captions-safe",
  version: 1,
  title: "Burned captions clear the platform UI and name bar (AF standard)",
  appliesTo: { kinds: ["video"], sources: AF_RENDER_SOURCES },
  run: (input) => scoped(input, (meta) => {
    if (typeof meta.videoCaptionsBurned !== "boolean") return skip23("Burned captions not stamped.");
    const p = meta.videoCaptionPlacement;
    const placement = p && typeof p.bottomShare === "number" ? { vertical: p.vertical !== false, bottomShare: p.bottomShare } : null;
    const bar = num(meta.videoNameBarShare);
    const r = checkCaptionsSafeZone(__spreadValues3({
      captionsOrdered: meta.videoCaptionsBurned,
      captionsApplied: meta.videoCaptionsBurned,
      placement
    }, bar != null ? { nameBarShare: bar } : {}));
    return verdict(r, placement ? placement.bottomShare : "not recorded", AF_PLATFORM_UI_BOTTOM_SHARE);
  }),
  howToPass: `Burned-in captions have their bottom edge at least ${AF_PLATFORM_UI_BOTTOM_SHARE * 100}% up the frame, above the brand name bar, and their placement is recorded by the render.`,
  manualFix: "No manual step (Rob 12/7): the video is made again without burned-in captions, then with captions in the safe zone; after that a system-fix card is filed for the render captions and the post reruns once the fix ships.",
  ladder: [
    { label: "Make the video again without burned-in captions", directives: [{ kind: "video", set: { rerender: "current", burnedCaptions: false } }], blocker: "source-material" },
    { label: "Make the video again with captions in the safe zone", directives: [{ kind: "video", set: { rerender: "current", captionPlacement: "safe-zone" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var afFeaturesCheck = {
  id: "video.af-features",
  version: 1,
  title: "Every ordered video feature was applied (AF standard)",
  appliesTo: { kinds: ["video"], sources: AF_RENDER_SOURCES },
  run: (input) => scoped(input, (meta) => {
    const s = meta.videoFeatureSummary;
    if (!s || typeof s !== "object") return skip23("Feature summary not stamped.");
    const r = checkFeaturesDelivered(s);
    return verdict(r, (s.featuresNotApplied || []).length, 0);
  }),
  howToPass: "Every feature asked for on the video (captions, grade, loudness, ducking) is recorded as applied by the render.",
  manualFix: "No manual step (Rob 12/7): the video is made again with the missing features, then from scratch with the same request; after that a system-fix card is filed for the feature that keeps failing and the post reruns once the fix ships.",
  ladder: [
    { label: "Make the video again with the missing features", directives: [{ kind: "video", set: { rerender: "current", features: "missing" } }], blocker: "source-material" },
    { label: "Make the video again from scratch with the same request", directives: [{ kind: "video", set: { rerender: "fresh" } }], blocker: "source-material" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var afCropUpscaleCheck = {
  id: "video.af-crop-upscale",
  version: 1,
  title: `No crop scaled past ${AF_MAX_UPSCALE_RATIO}x (AF standard)`,
  appliesTo: { kinds: ["video"], sources: AF_RENDER_SOURCES },
  run: (input) => scoped(input, (meta) => {
    if (!Array.isArray(meta.videoCrops)) return skip23("Crops not stamped.");
    const r = checkCropUpscale(meta.videoCrops);
    const worst = r.details.over.reduce((m, o) => Math.max(m, o.fill), 0);
    return verdict(r, worst, AF_MAX_UPSCALE_RATIO);
  }),
  howToPass: `Every cropped part of the frame is scaled ${AF_MAX_UPSCALE_RATIO}x or less to fill its slot, so nothing looks blurry.`,
  manualFix: "No manual step (Rob 12/7): the video is made again with a wider crop, then with padded panels instead of stretching; after that a system-fix card is filed for the source pick or the crop and the post reruns once the fix ships.",
  ladder: [
    { label: "Make the video again with a wider crop", directives: [{ kind: "video", set: { rerender: "current", crop: "wider" } }], blocker: "source-material" },
    { label: "Make the video again with padded panels instead of stretching", directives: [{ kind: "video", set: { rerender: "current", crop: "pad" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var afAvSyncCheck = {
  id: "video.af-av-sync",
  // v2 (PLAT-927 QA): falls back to the measured file when the render stamp is missing.
  version: 2,
  title: `Audio and video end within ${AF_AV_SYNC_TOLERANCE_SEC} s (AF standard)`,
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    var _a2, _b;
    const file = (_a2 = input.facts) == null ? void 0 : _a2.videoFile;
    if (!meta.videoStreamDurations && file && !file.hasAudio) return na3("The file has no audio stream (nothing to sync).");
    const d3 = (_b = meta.videoStreamDurations) != null ? _b : file && file.videoStreamSec != null && file.audioStreamSec != null ? { v: file.videoStreamSec, a: file.audioStreamSec } : void 0;
    if (!d3 || typeof d3 !== "object") return skip23("Stream durations not stamped and not measurable from the file.");
    const r = checkAvSync({ v: num(d3.v), a: num(d3.a) });
    return verdict(r, typeof r.details.gap === "number" ? Math.round(r.details.gap * 100) / 100 : 0, AF_AV_SYNC_TOLERANCE_SEC);
  }),
  howToPass: `The audio and video streams of the Short are the same length, within ${AF_AV_SYNC_TOLERANCE_SEC} seconds.`,
  manualFix: "No manual step (Rob 12/7): the video is made again on the same voice, then with the audio trimmed to the video length; after that a system-fix card is filed for the render sync or the script length and the post reruns once the fix ships.",
  ladder: [
    { label: "Make the video again on the same voice", directives: [{ kind: "video", set: { rerender: "current" } }], blocker: "source-material" },
    { label: "Make the video again and trim audio to the video length", directives: [{ kind: "video", set: { rerender: "current", audio: "trim-to-video" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var AF_VIDEO_PREFLIGHT_CHECKS = [afResolutionCheck, afCaptionsSafeCheck, afFeaturesCheck, afCropUpscaleCheck, afAvSyncCheck];
var SOCIAL_SPEC_CUTOFF = "2026-12-07T01:00:00.000Z";
var SOCIAL_SPEC_CUTOFF_LABEL = "Dec 6, 2026 8:00 PM ET";
var PAST_APPROVE = ["scheduled", "queued", "publishing", "published"];
function createdBeforeSpecCutoff(createdAt) {
  const t2 = Date.parse(String(createdAt || ""));
  return Number.isFinite(t2) && t2 < Date.parse(SOCIAL_SPEC_CUTOFF);
}
function newPostRuleScope(post) {
  if (PAST_APPROVE.includes(String(post.status || "").toLowerCase())) return "Not applicable: already scheduled or published (this rule applies to new posts only).";
  if (createdBeforeSpecCutoff(post.createdAt)) return `Not applicable: legacy post (created before ${SOCIAL_SPEC_CUTOFF_LABEL}); this rule applies to posts created from then on.`;
  return null;
}
var ALL4 = ["post-text", "image", "video"];
var pass32 = (reason = "OK") => ({ pass: true, reason });
var na22 = (reason) => ({ pass: true, notApplicable: true, reason });
var notMeasured = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
var URL_RE22 = /https?:\/\/[^\s<>"']+/g;
var LINKEDIN_MAX = SOCIAL_CHANNEL_RULES.linkedin.captionMax;
function firstImageSize(input) {
  var _a2, _b, _c;
  const url = String(((_a2 = input.post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
  const s = url ? (_c = (_b = input.facts) == null ? void 0 : _b.imageSizes) == null ? void 0 : _c[url] : null;
  return s && s.width > 0 && s.height > 0 ? s : null;
}
var MISSING_SIZE = "Not measured: the image size could not be read.";
var linkedinLengthCheck = {
  id: "text.linkedin-length",
  version: 1,
  title: `LinkedIn caption within ${LINKEDIN_MAX} characters`,
  group: "Channel rules",
  appliesTo: { kinds: ALL4, channels: ["linkedin"] },
  run(input) {
    const scope = newPostRuleScope(input.post);
    if (scope) return na22(scope);
    const n = String(input.post.caption || "").length;
    if (n <= LINKEDIN_MAX) return pass32(`${n} characters; the limit is ${LINKEDIN_MAX}.`);
    return { pass: false, measured: n, limit: LINKEDIN_MAX, reason: `The LinkedIn caption is ${n} characters; the limit is ${LINKEDIN_MAX}.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: `The LinkedIn caption is ${LINKEDIN_MAX} characters or fewer, hashtags included.`,
  manualFix: "Cut the caption to the limit, ending on a full sentence and keeping the hashtag block.",
  ladder: [
    { label: "Trim the caption to the LinkedIn maximum on a word boundary in code", directives: [{ kind: "text", set: { trimToChannelMax: true } }], blocker: "channel-or-brand-rule" },
    { label: "Rewrite the copy shorter with the channel limit in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief at LinkedIn length", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var linkedinSizeCheck = {
  id: "media.linkedin-size",
  version: 1,
  title: "LinkedIn image is 1080x1080 (1200x627 with a link)",
  group: "Channel rules",
  appliesTo: { kinds: ["image"], channels: ["linkedin"] },
  run(input) {
    var _a2;
    const scope = newPostRuleScope(input.post);
    if (scope) return na22(scope);
    if (!((_a2 = input.post.imageUrls) == null ? void 0 : _a2.some((u) => String(u || "").trim()))) return na22("No image on this post.");
    const preset = creativePresetFor({ channel: "linkedin", format: input.post.format || "feed", kind: "image", linkUrl: input.post.linkUrl || null, env: input.env });
    if (!preset) return na22("No LinkedIn image preset for this format.");
    const size = firstImageSize(input);
    if (!size) return notMeasured(MISSING_SIZE);
    const ok = [{ width: preset.width, height: preset.height }, ...preset.accept || []].some((s) => s.width === size.width && s.height === size.height);
    if (ok) return pass32(`${size.width}x${size.height}.`);
    return {
      pass: false,
      measured: `${size.width}x${size.height}`,
      limit: `${preset.width}x${preset.height}`,
      reason: `The LinkedIn image is ${size.width}x${size.height}; ${preset.label} is ${preset.width}x${preset.height}.`,
      blocker: "source-material"
    };
  },
  howToPass: "The LinkedIn image is exactly 1080x1080, or 1200x627 when the post carries a link (the link preview size).",
  manualFix: "Use Refit to platform canvas, or pick a gallery image already at the LinkedIn size.",
  ladder: IMAGE_SIZE_LADDER2
};
var instagramLinkInBioCheck = {
  id: "text.instagram-link-in-bio",
  version: 1,
  title: "Instagram caption has no link (Link in bio)",
  group: "Channel rules",
  appliesTo: { kinds: ALL4, channels: ["instagram"] },
  run(input) {
    const scope = newPostRuleScope(input.post);
    if (scope) return na22(scope);
    const urls = String(input.post.caption || "").match(URL_RE22) || [];
    if (!urls.length) return pass32("No link in the caption.");
    return {
      pass: false,
      measured: urls.length,
      limit: 0,
      reason: `The Instagram caption has ${urls.length === 1 ? "a link" : `${urls.length} links`} (${String(urls[0]).slice(0, 60)}); Instagram captions do not click, so the link goes in the bio.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: 'The Instagram caption carries no URL; where a link matters it says "Link in bio."',
  manualFix: 'Delete the URL from the caption and add "Link in bio." before the hashtags.',
  ladder: [
    { label: 'Remove the URL and add "Link in bio." in code', directives: [{ kind: "text", set: { linkInBio: true } }], blocker: "channel-or-brand-rule" },
    { label: 'Rewrite the copy with "Link in bio" instead of a URL', directives: [{ kind: "text", set: { rewrite: "link-in-bio" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief with no link", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var instagramFeedWidthCheck = {
  id: "media.instagram-feed-width",
  version: 1,
  title: "Instagram feed image 1440 px wide or less",
  group: "Channel rules",
  appliesTo: { kinds: ["image"], channels: ["instagram"] },
  run(input) {
    var _a2, _b;
    const scope = newPostRuleScope(input.post);
    if (scope) return na22(scope);
    if (String(input.post.format || "feed") === "story") return na22("A story, not a feed image.");
    if (!((_a2 = input.post.imageUrls) == null ? void 0 : _a2.some((u) => String(u || "").trim()))) return na22("No image on this post.");
    const preset = creativePresetFor({ channel: "instagram", format: input.post.format || "feed", kind: "image", env: input.env });
    const max = (_b = preset == null ? void 0 : preset.caps.maxWidth) != null ? _b : 1440;
    const size = firstImageSize(input);
    if (!size) return notMeasured(MISSING_SIZE);
    if (size.width <= max) return pass32(`${size.width} px wide; the limit is ${max}.`);
    return { pass: false, measured: size.width, limit: max, reason: `The Instagram image is ${size.width} px wide; Instagram feed images take ${max} px at most.`, blocker: "source-material" };
  },
  howToPass: "The Instagram feed image is 1440 px wide or less (the house size is 1080x1350).",
  manualFix: "Use Refit to platform canvas (1080x1350), or pick a gallery image already at that size.",
  ladder: IMAGE_SIZE_LADDER2
};
var gbpAspectCheck = {
  id: "media.gbp-aspect-4x3",
  version: 1,
  title: "Google Business photo is 4:3 (1200x900)",
  group: "Channel rules",
  appliesTo: { kinds: ["image"], channels: ["google_business"] },
  run(input) {
    var _a2;
    const scope = newPostRuleScope(input.post);
    if (scope) return na22(scope);
    if (!gbp4x3Enabled(input.env)) return na22("4:3 is off for this deploy (SOCIAL_GBP_4X3=0); the 1:1 photo rule applies.");
    if (!((_a2 = input.post.imageUrls) == null ? void 0 : _a2.some((u) => String(u || "").trim()))) return na22("No image on this post.");
    const size = firstImageSize(input);
    if (!size) return notMeasured(MISSING_SIZE);
    const ratio = size.width / size.height;
    if (Math.abs(ratio - 4 / 3) <= 0.01) return pass32(`${size.width}x${size.height} (4:3).`);
    return { pass: false, measured: `${size.width}x${size.height}`, limit: "4:3 (1200x900)", reason: `The Google Business photo is ${size.width}x${size.height} (${ratio.toFixed(2)}:1); the post canvas is 4:3, 1200x900.`, blocker: "source-material" };
  },
  howToPass: "The Google Business photo is 4:3, 1200x900, so it is not letterboxed on the profile.",
  manualFix: "Use Refit to platform canvas (1200x900), or pick a gallery image already at 4:3.",
  ladder: IMAGE_SIZE_LADDER2
};
var gbpButtonLinkCheck = {
  id: "link.gbp-button",
  version: 1,
  title: "Google Business link is on the button, not in the caption",
  group: "Channel rules",
  appliesTo: { kinds: ALL4, channels: ["google_business"] },
  run(input) {
    const scope = newPostRuleScope(input.post);
    if (scope) return na22(scope);
    if (input.stage === "draft") return na22("Checked at Approve (the button link is set with the post).");
    const inline = String(input.post.caption || "").match(URL_RE22) || [];
    const button = String(input.post.linkUrl || "").trim();
    if (inline.length) {
      return { pass: false, measured: inline.length, limit: 0, reason: `The Google Business caption has a link (${String(inline[0]).slice(0, 60)}); the link goes on the post's Learn more button.`, blocker: "channel-or-brand-rule" };
    }
    if (!/^https:\/\//i.test(button)) {
      return { pass: false, measured: button ? "not https" : "none", limit: "https button link", reason: "The Google Business post has no https link for its Learn more button.", blocker: "missing-asset" };
    }
    return pass32("The link is on the Learn more button.");
  },
  howToPass: "The post's link (https) is set, so Google shows it as a Learn more button, and the caption itself has no URL.",
  manualFix: "Move the URL out of the caption into the post link field (https).",
  ladder: [
    { label: "Move the caption URL to the post link (the button) in code", directives: [{ kind: "link", set: { fromCaption: true } }], blocker: "channel-or-brand-rule" },
    { label: "Use the brand's home page as the button link", directives: [{ kind: "link", set: { replace: "brand-home" } }], blocker: "missing-asset" },
    { label: "Rewrite the copy with no URL in it", directives: [{ kind: "text", set: { rewrite: "link-in-button" } }], blocker: "missing-generator-option" }
  ]
};
var youtubeThumbnailRequiredCheck = {
  id: "youtube.thumbnail-required",
  version: 1,
  title: "YouTube long-form has a custom thumbnail",
  group: "Channel rules",
  appliesTo: { kinds: ["video"], channels: ["youtube"] },
  run(input) {
    var _a2;
    const scope = newPostRuleScope(input.post);
    if (scope) return na22(scope);
    const format = String(input.post.format || "");
    if (format === "short" || format === "reel") return na22("A Short takes no custom thumbnail.");
    const thumb = typeof ((_a2 = input.post.aiMeta) == null ? void 0 : _a2.thumbnailUrl) === "string" ? String(input.post.aiMeta.thumbnailUrl).trim() : "";
    if (/^https:\/\//i.test(thumb)) return pass32("A thumbnail is attached.");
    return { pass: false, measured: thumb ? "not https" : "none", limit: "1 thumbnail (https)", reason: "This YouTube video has no custom thumbnail (long-form needs one, 16:9, 2 MB or less).", blocker: "missing-asset" };
  },
  howToPass: "A long-form YouTube video carries a custom thumbnail: 16:9, ideally 1280x720, JPEG or PNG, 2 MB or less, on a public https URL.",
  manualFix: "Upload a 1280x720 cover as the thumbnail, or pick a frame from the video.",
  ladder: [
    { label: "Cut a cover frame from the video as the thumbnail", directives: [{ kind: "thumbnail", set: { source: "video-frame", resize: "1280x720" } }], blocker: "missing-asset" },
    { label: "Pick a gallery image at 16:9 as the thumbnail", directives: [{ kind: "thumbnail", set: { source: "gallery", resize: "1280x720" } }], blocker: "missing-asset" },
    { label: "Make a new cover from the brand kit at 1280x720", directives: [{ kind: "thumbnail", set: { source: "generate", resize: "1280x720" } }], blocker: "missing-generator-option" }
  ]
};
var SPEC_PREFLIGHT_CHECKS = [
  linkedinLengthCheck,
  linkedinSizeCheck,
  instagramLinkInBioCheck,
  instagramFeedWidthCheck,
  gbpAspectCheck,
  gbpButtonLinkCheck,
  youtubeThumbnailRequiredCheck
];
var pass42 = (reason = "OK") => ({ pass: true, reason });
var na32 = (reason) => ({ pass: true, notApplicable: true, reason });
var missing2 = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
var pos2 = (v) => typeof v === "number" && Number.isFinite(v) && v > 0;
function socialVoicePresence(input) {
  var _a2, _b, _c;
  const meta = input.post.aiMeta || {};
  const file = (_a2 = input.facts) == null ? void 0 : _a2.videoFile;
  if (file && file.hasAudio === false) return { present: false, reason: `The video file has no audio stream (measured with ${file.tool}): there is no voiceover.` };
  const streams = meta.videoStreamDurations;
  if (streams && typeof streams === "object" && "a" in streams && !pos2(streams.a)) return { present: false, reason: "The render stamp records no audio stream on the video: there is no voiceover." };
  const heard = (_b = input.facts) == null ? void 0 : _b.voicePace;
  if (heard && pos2(heard.words)) return { present: true, by: `transcription heard ${heard.words} words` };
  const t2 = (_c = input.facts) == null ? void 0 : _c.videoTiming;
  if (t2 && pos2(t2.voiceoverSec)) return { present: true, by: `voiceover measured at ${Number(t2.voiceoverSec).toFixed(1)}s` };
  if (file == null ? void 0 : file.hasAudio) return { present: null, reason: "The file has an audio stream, but no voice was measured on it (no render voice stamp and no transcription): it may be music only." };
  return { present: null, reason: "No voiceover measured: no render voice stamp, no transcription and no audio stream read from the file." };
}
var voicePresentCheck = {
  id: "video.voice-present",
  version: 1,
  requireFacts: true,
  title: "Video has a voiceover",
  appliesTo: { kinds: ["video"] },
  run(input) {
    if (!String(input.post.videoUrl || "").trim()) return na32("No video.");
    const v = socialVoicePresence(input);
    if (v.present === true) return pass42(`Voiceover present (${v.by}).`);
    if (v.present === null) return missing2(v.reason);
    return { pass: false, measured: "no voice", limit: "a voiceover", reason: v.reason, blocker: "source-material" };
  },
  howToPass: "The video carries its voiceover, measured on the file or stamped by the render that made it (a voiceover length, or words heard by the transcription). A silent or music-only video never goes out.",
  manualFix: "Make video again: the recorded voice for this script is reused (no new voice call). Rewrite the script only when it is outside the word band.",
  ladder: [
    {
      label: "Make the video again with the recorded voice for this script (the existing audio is reused, no new voice call)",
      directives: [{ kind: "video", set: { rerender: "current", reuseVoice: "recorded", voiceSpeed: "natural" } }],
      blocker: "source-material"
    },
    {
      label: "Re-time the recorded voice to the cut (wider pauses, no new voice call)",
      directives: [{ kind: "video", set: { rerender: "current", reuseVoice: "recorded", retime: "pauses", voiceSpeed: "natural" } }],
      blocker: "source-material"
    },
    {
      label: `Only when the script is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words: rewrite it and voice it once`,
      directives: [{ kind: "video", set: { regenerate: "script", script: "fresh-angle", minWords: 80, maxWords: 100, voiceSpeed: "natural", revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND } }],
      blocker: "source-material"
    }
  ]
};
var DUPLICATE_CAPTION_STATUSES = ["approved", "scheduled", "queued", "publishing"];
function normalizeQueuedCaption(caption) {
  return String(caption || "").toLowerCase().replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
}
var chan = (c) => socialChannelOf(String(c || "")) || String(c || "").toLowerCase();
function duplicateCaptionIds(post, queued) {
  const mine = normalizeQueuedCaption(post.caption);
  if (!mine) return [];
  const ch2 = chan(post.channel);
  return queued.filter((q) => q.id !== post.id && chan(q.channel) === ch2 && DUPLICATE_CAPTION_STATUSES.includes(String(q.status || "scheduled").toLowerCase()) && normalizeQueuedCaption(q.caption) === mine).map((q) => q.id);
}
var duplicateCaptionCheck = {
  id: "text.duplicate-caption",
  version: 1,
  requireFacts: true,
  title: "Caption not already queued on this channel",
  appliesTo: { kinds: ["post-text", "image", "video"] },
  run(input) {
    var _a2;
    const queued = (_a2 = input.facts) == null ? void 0 : _a2.queuedCaptions;
    if (input.stage === "draft") return { pass: true, notApplicable: true, reason: "Checked at Approve and Publish, when the post joins the queue." };
    if (!normalizeQueuedCaption(input.post.caption)) return { pass: true, notApplicable: true, reason: "No caption." };
    if (!queued) return { pass: true, skipped: true, missingFact: true, reason: "The brand's queued captions were not loaded." };
    const dupes = duplicateCaptionIds(input.post, queued);
    if (!dupes.length) return { pass: true, reason: "No other queued post on this channel has this caption." };
    return {
      pass: false,
      measured: dupes.length,
      limit: 0,
      reason: `The same caption is already queued on ${chan(input.post.channel)} for this brand (${dupes.length} post${dupes.length === 1 ? "" : "s"}: ${dupes.slice(0, 5).join(", ")}).`,
      blocker: "source-material"
    };
  },
  howToPass: "The caption differs from every other post this brand has approved or scheduled on the same channel (case, links and spacing ignored).",
  manualFix: "No manual step (Rob 12/7): the writer rewrites the caption from a fresh angle, then again with the brand rules; after that a system-fix card is filed for the writer (repeat angles) and the post reruns once the fix ships.",
  ladder: [
    { label: "Rewrite the caption from a fresh angle (it repeats a queued post)", directives: [{ kind: "text", set: { rewrite: "duplicate-caption" } }], blocker: "source-material" },
    { label: "Rewrite the caption again with the brand rules and a different opening", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var ALL23 = ["post-text", "image", "video"];
var MEDIA = ["image", "video"];
var pass5 = (reason = "OK") => ({ pass: true, reason });
var skip32 = (reason) => ({ pass: true, skipped: true, reason });
var na4 = (reason) => ({ pass: true, notApplicable: true, reason });
function channelOf3(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
var FEED_IMAGE_REQUIRED_CHANNELS = ["facebook", "instagram", "linkedin", "google_business"];
function hasMedia(post) {
  return Boolean(String(post.videoUrl || "").trim()) || (post.imageUrls || []).some((u) => String(u || "").trim());
}
function isFeedFormat(format) {
  const f = String(format || "feed").toLowerCase();
  return f === "feed" || f === "carousel" || f === "";
}
function socialDeclaredMediaKind(post, brand = {}) {
  var _a2;
  if (["video", "short", "reel", "long"].includes(String(post.format || "").toLowerCase())) return "video";
  const ch2 = channelOf3(post);
  const textOk = (brand.textOnlyChannels || []).map((c) => c.toLowerCase()).includes(ch2);
  if (textOk) return "post-text";
  if (((_a2 = post.aiMeta) == null ? void 0 : _a2.needsImage) === true) return "image";
  const required = (brand.imageRequiredChannels || FEED_IMAGE_REQUIRED_CHANNELS).map((c) => c.toLowerCase());
  if (isFeedFormat(post.format) && required.includes(ch2)) return "image";
  return "post-text";
}
function dayIn(iso, timeZone) {
  const t2 = Date.parse(iso);
  if (!Number.isFinite(t2)) return "";
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t2));
  } catch (e) {
    return new Date(t2).toISOString().slice(0, 10);
  }
}
function asSocialPost(post) {
  const meta = post.aiMeta || {};
  return {
    channel: channelOf3(post),
    format: String(post.format || "feed"),
    caption: String(post.caption || ""),
    title: post.title || void 0,
    linkUrl: post.linkUrl || void 0,
    imageUrls: [...post.imageUrls || []],
    videoUrl: post.videoUrl || void 0,
    thumbnailUrl: typeof meta.thumbnailUrl === "string" ? meta.thumbnailUrl : void 0
  };
}
function youtubeTitleOf(input) {
  var _a2;
  const t2 = input.post.title || (((_a2 = input.brand) == null ? void 0 : _a2.captionTitle) ? captionTitleLine(input.post.caption) : "");
  return String(t2 || "").replace(/\s+/g, " ").trim();
}
var channelPolicyCheck = {
  id: "post.channel-policy",
  version: 1,
  title: "Channel publishing rules",
  appliesTo: { kinds: ALL23 },
  run(input) {
    const stage = input.stage === "draft" ? "draft" : "publish";
    const flags = prePublishCheck(asSocialPost(input.post), { stage }).flags.filter(
      (f) => f.message !== "YouTube title is over 70 characters." && !/is not a public https URL/.test(f.message)
    );
    if (!flags.length) return pass5();
    return { pass: false, measured: flags.length, limit: 0, reason: flags.map((f) => f.message).join(" "), blocker: "channel-or-brand-rule" };
  },
  howToPass: "The post meets every publishing rule for its channel and format (media type and count, format, visibility, caption length, no hashtags on Google Business).",
  manualFix: "Open the post, fix the field named in the reason (caption, format or media), then preflight again.",
  ladder: [
    { label: "Rewrite the copy with the channel rules in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "channel-or-brand-rule" },
    { label: "Strip hashtags and trim the caption to the channel maximum", directives: [{ kind: "text", set: { stripHashtags: true, trimToChannelMax: true } }], blocker: "channel-or-brand-rule" },
    { label: "Switch to the channel default format", directives: [{ kind: "post", set: { format: "channel-default" } }], blocker: "channel-or-brand-rule" }
  ]
};
var youtubeTitleCheck = {
  id: "text.youtube-title-length",
  version: 1,
  title: "YouTube title length",
  appliesTo: { kinds: ALL23, channels: ["youtube"] },
  run(input) {
    const title = youtubeTitleOf(input);
    if (!title) return { pass: false, measured: 0, limit: YOUTUBE_TITLE_MAX, reason: "YouTube needs a title.", blocker: "source-material" };
    if (title.length <= YOUTUBE_TITLE_MAX) return pass5();
    return { pass: false, measured: title.length, limit: YOUTUBE_TITLE_MAX, reason: `YouTube title is ${title.length} characters, limit ${YOUTUBE_TITLE_MAX}.` };
  },
  howToPass: `A YouTube title of 1 to ${YOUTUBE_TITLE_MAX} characters.`,
  manualFix: `Edit the title to ${YOUTUBE_TITLE_MAX} characters or fewer, keeping the main keyword first.`,
  ladder: [
    { label: `Regenerate the title with a hard ${YOUTUBE_TITLE_MAX}-character limit in the prompt`, directives: [{ kind: "text", set: { field: "title", titleMax: YOUTUBE_TITLE_MAX } }], blocker: "missing-generator-option" },
    { label: "Use the shorter title template", directives: [{ kind: "text", set: { field: "title", titleTemplate: "short" } }], blocker: "missing-generator-option" },
    { label: "Truncate at a word boundary", directives: [{ kind: "text", set: { field: "title", titleTruncate: "word", titleMax: YOUTUBE_TITLE_MAX } }], blocker: "source-material" }
  ]
};
var linkUtmCheck = {
  id: "link.valid-utm",
  version: 1,
  title: "Link valid with UTM",
  appliesTo: { kinds: ALL23 },
  run(input) {
    var _a2;
    const link = String(input.post.linkUrl || "").trim();
    if (!link) return pass5("No link.");
    let u;
    try {
      u = new URL(link);
    } catch (e) {
      return { pass: false, measured: link, limit: "https URL", reason: `The link "${link}" is not a valid URL.`, blocker: "source-material" };
    }
    if (u.protocol !== "https:" || /^(localhost|127\.|10\.|192\.168\.)/.test(u.hostname)) {
      return { pass: false, measured: link, limit: "public https URL", reason: `The link ${link} is not a public https URL.`, blocker: "source-material" };
    }
    if (((_a2 = input.brand) == null ? void 0 : _a2.requireUtm) === true && !u.searchParams.get("utm_source")) {
      return { pass: false, measured: "no utm_source", limit: "utm_source, utm_medium, utm_campaign", reason: "The link has no UTM tags, so clicks are not attributed to this channel.", blocker: "source-material" };
    }
    return pass5();
  },
  howToPass: "Any link is a valid public https URL (UTM tags are added at publish when missing; desks that require them up front need utm_source, utm_medium and utm_campaign).",
  manualFix: "Replace the link with the public page URL and add ?utm_source=<channel>&utm_medium=social&utm_campaign=<campaign>.",
  ladder: [
    { label: "Add UTM tags to the link", directives: [{ kind: "link", set: { addUtm: true } }], blocker: "source-material" },
    { label: "Use the brand home page with UTM tags", directives: [{ kind: "link", set: { replace: "brand-home", addUtm: true } }], blocker: "missing-asset" },
    { label: "Drop the link", directives: [{ kind: "link", set: { drop: true } }], blocker: "channel-or-brand-rule" }
  ]
};
var marketingBanCheck = {
  id: "text.marketing-ban",
  version: 1,
  title: "Banned names (brand marketing ban)",
  appliesTo: { kinds: ALL23 },
  run(input) {
    var _a2;
    if (((_a2 = input.brand) == null ? void 0 : _a2.marketingBan) !== "pavilion") return pass5("No ban list for this brand.");
    const p = input.post;
    const meta = p.aiMeta || {};
    const hay = [p.caption, p.title, p.linkUrl, ...p.imageUrls || [], p.videoUrl, meta.imageSourceUrl, meta.overlayText].filter(Boolean).join("\n");
    const hits = findBannedPavilionMarketingTerms(String(hay));
    if (!hits.length) return pass5();
    return {
      pass: false,
      measured: hits.map((h) => h.term).join(", "),
      limit: "none",
      reason: `Banned name${hits.length > 1 ? "s" : ""} in the post: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "No name from the brand's banned list (customer and demo names) anywhere in the caption, title, link, image or video source.",
  manualFix: "Rewrite the sentence without the name and pick a gallery image that is not a demo or internal capture.",
  ladder: [
    { label: "Rewrite the copy avoiding the banned names", directives: [{ kind: "text", set: { rewrite: "avoid-banned-terms" } }], blocker: "source-material" },
    { label: "Pick another gallery image (no demo or internal captures)", directives: [{ kind: "image", set: { source: "gallery", avoid: "banned-captures" } }], blocker: "missing-asset" },
    { label: "Drop every sentence that names a banned term", directives: [{ kind: "text", set: { dropBannedSentences: true } }], blocker: "source-material" }
  ]
};
var channelAllowedCheck = {
  id: "channel.allowed-for-brand",
  version: 1,
  title: "Channel allowed for this brand",
  appliesTo: { kinds: ALL23 },
  run(input) {
    var _a2;
    const allowed = (_a2 = input.brand) == null ? void 0 : _a2.allowedChannels;
    if (!(allowed == null ? void 0 : allowed.length)) return pass5("Every channel allowed.");
    const ch2 = channelOf3(input.post);
    const ok = allowed.some((a) => (socialChannelOf(a) || a.toLowerCase()) === ch2);
    if (ok) return pass5();
    return { pass: false, measured: ch2, limit: allowed.join(", "), reason: `This brand does not post to ${ch2}.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "The post goes to a channel this brand posts to.",
  manualFix: "No manual step (Rob 12/7): the post moves to an allowed channel, then to the brand's primary channel; after that a system-fix card is filed for the fill or cadence that put it on this channel, and the post reruns once the fix ships.",
  ladder: [
    { label: "Move the post to an allowed channel with the same format", directives: [{ kind: "post", set: { retarget: "same-format" } }], blocker: "channel-or-brand-rule" },
    { label: "Move the post to the brand's primary channel", directives: [{ kind: "post", set: { retarget: "brand-primary" } }], blocker: "channel-or-brand-rule" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "channel-or-brand-rule" }
  ]
};
var onePerDayCheck = {
  id: "schedule.one-per-channel-per-day",
  version: 1,
  title: "One post per channel per day",
  appliesTo: { kinds: ALL23 },
  run(input) {
    var _a2;
    const at = input.post.scheduledAt;
    if (!at) return pass5("Not scheduled yet.");
    const tz = ((_a2 = input.brand) == null ? void 0 : _a2.timeZone) || "America/New_York";
    const day = dayIn(at, tz);
    const ch2 = channelOf3(input.post);
    const fmt2 = String(input.post.format || "");
    const clash = (input.siblings || []).filter(
      (s) => Boolean(socialChannelDayClash2([s], { id: input.post.id, channel: ch2, scheduledAt: at }, { timeZone: tz }))
    );
    if (!clash.length) return pass5();
    return { pass: false, measured: clash.length + 1, limit: 1, reason: `${clash.length + 1} ${ch2}${fmt2 ? ` ${fmt2}` : ""} posts on ${day}, limit 1 per channel per day.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "No other scheduled or published post on this channel on the same day (brand time zone).",
  manualFix: "Move this post to an open day on the calendar.",
  ladder: [
    { label: "Move to the next free day", directives: [{ kind: "schedule", set: { shift: "next-free-day" } }], blocker: "channel-or-brand-rule" },
    { label: "Move to the same weekday next week (or the next free day after it)", directives: [{ kind: "schedule", set: { shift: "next-free-week" } }], blocker: "channel-or-brand-rule" },
    { label: "Clear the time so it waits for a slot", directives: [{ kind: "schedule", set: { clear: true } }], blocker: "channel-or-brand-rule" }
  ]
};
function isUnapprovedVideoUrl(url) {
  const key = videoObjectKey(url);
  return Boolean(key && key.startsWith(UNAPPROVED_VIDEO_PREFIX));
}
var publicPathCheck = {
  id: "media.public-path",
  version: 2,
  title: "Media on a public, readable path",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2, _b;
    const urls = [input.post.videoUrl, ...input.post.imageUrls || []].map((u) => String(u || "").trim()).filter(Boolean);
    if (!urls.length) return pass5("No media.");
    for (const url of urls) {
      if (!/^https:\/\//i.test(url)) return { pass: false, measured: url, limit: "https URL", reason: `Media ${url} is not on a public https URL.`, blocker: "missing-asset" };
      const unapproved = isUnapprovedVideoUrl(url);
      if (input.stage === "publish" && unapproved) {
        return { pass: false, measured: url, limit: "staff-video/approved/", reason: "The video still sits under staff-video/unapproved/, which only Staff can read; the platform would get a 401.", blocker: "missing-asset" };
      }
      const status = (_b = (_a2 = input.facts) == null ? void 0 : _a2.mediaStatus) == null ? void 0 : _b[url];
      if (input.stage !== "publish" && unapproved && (status === 401 || status === 403)) continue;
      if (typeof status === "number" && (status < 200 || status >= 400)) {
        return { pass: false, measured: status, limit: "2xx", reason: `Media ${url} answers HTTP ${status}, so the platform cannot fetch it.`, blocker: status === 401 || status === 403 ? "account-or-connection" : "missing-asset" };
      }
    }
    return pass5();
  },
  howToPass: "Every image and video URL is public https and answers 200. A draft render under staff-video/unapproved/ may answer 401 before Approve (Approve moves it to staff-video/approved/); at publish it must be on the approved path and answer 200.",
  manualFix: "Approve the post again (it moves the video to the approved path), or re-upload the file from the Library.",
  ladder: [
    { label: "Move the media to the approved public path", directives: [{ kind: "video", set: { promote: "approved" } }], blocker: "missing-asset" },
    { label: "Re-upload the media to public storage", directives: [{ kind: "video", set: { reupload: "public" } }], blocker: "missing-asset" },
    { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" }
  ]
};
function isMediaContentType(contentType, kind = "any") {
  const t2 = String(contentType || "").split(";")[0].trim().toLowerCase();
  if (!t2) return false;
  if (kind === "image") return t2.startsWith("image/");
  if (kind === "video") return t2.startsWith("video/") || t2 === "application/octet-stream";
  return t2.startsWith("image/") || t2.startsWith("video/") || t2 === "application/octet-stream";
}
var publicFetchCheck = {
  id: "media.public-fetch",
  // v2 (PLAT-932): requireFacts; an unreachable URL fails "not measured" at approve and publish.
  version: 2,
  requireFacts: true,
  title: "Media fetchable anonymously",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2, _b;
    const video = String(input.post.videoUrl || "").trim();
    const urls = [video, ...input.post.imageUrls || []].map((u) => String(u || "").trim()).filter(Boolean);
    if (!urls.length) return pass5("No media.");
    const status = (_a2 = input.facts) == null ? void 0 : _a2.mediaStatus;
    if (!status) return skip32("Media not fetched.");
    const types = ((_b = input.facts) == null ? void 0 : _b.mediaContentType) || {};
    let measured = 0;
    for (const url of urls) {
      const code = status[url];
      if (typeof code !== "number") continue;
      measured += 1;
      const unapproved = isUnapprovedVideoUrl(url);
      if (input.stage !== "publish" && unapproved && (code === 401 || code === 403)) continue;
      if (code !== 200 && code !== 206) {
        return { pass: false, measured: code, limit: "200 or 206", reason: `Media ${url.slice(0, 160)} answers HTTP ${code} to an anonymous fetch, so Buffer and the networks cannot read it.`, blocker: code === 401 || code === 403 ? "account-or-connection" : "missing-asset" };
      }
      const kind = url === video ? "video" : "image";
      const type = types[url];
      if (type && !isMediaContentType(type, kind)) {
        return { pass: false, measured: type || "(none)", limit: `${kind}/*`, reason: `Media ${url.slice(0, 160)} answers ${type || "no Content-Type"}, not ${kind}/*; the platform would reject it.`, blocker: "missing-asset" };
      }
    }
    return measured ? pass5() : __spreadProps3(__spreadValues3({}, skip32("Media could not be reached (network); re-checked before send.")), { missingFact: true });
  },
  howToPass: "Every image and video URL answers an anonymous GET with 200 or 206 and an image/* or video/* Content-Type (no sign-in, no JSON error body).",
  manualFix: "Approve the render so the public copy exists (staff-video/approved/), or re-upload the file to public storage from the Library.",
  ladder: [
    { label: "Move the media to the approved public path", directives: [{ kind: "video", set: { promote: "approved" } }], blocker: "missing-asset" },
    { label: "Re-upload the media to public storage", directives: [{ kind: "video", set: { reupload: "public" } }], blocker: "missing-asset" },
    { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" }
  ]
};
var imageRequiredForFeedCheck = {
  id: "image.required-for-feed",
  version: 1,
  title: "Feed post carries an image",
  // Rob 12/6 (core + per-type): an image / text post's check; a video post carries its video.
  appliesTo: { kinds: ["post-text", "image"] },
  run(input) {
    var _a2;
    if (input.stage === "draft") return na4("Media is added after the draft.");
    if (hasMedia(input.post)) return pass5();
    if (socialDeclaredMediaKind(input.post, input.brand) !== "image") return pass5("Text-only is allowed here.");
    const ch2 = channelOf3(input.post);
    const flagged = ((_a2 = input.post.aiMeta) == null ? void 0 : _a2.needsImage) === true;
    return {
      pass: false,
      measured: "no image or video",
      limit: "one image or video",
      reason: `${ch2} feed post has no image or video${flagged ? " (ai_meta.needsImage is set: the image step failed)" : ""}; it would publish text-only.`,
      blocker: "missing-asset"
    };
  },
  howToPass: "The post carries an image (a gallery still, a site screenshot or a new image) or a video. Text-only is allowed only on channels the brand lists in textOnlyChannels.",
  manualFix: "Pick a gallery image on the post (or New image), then preflight again.",
  ladder: [
    { label: "Attach a gallery still at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true } }], blocker: "missing-asset" },
    { label: "Attach a different gallery still (one not used on this channel)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "used-on-channel" } }], blocker: "missing-asset" },
    { label: "Make a new image for the post", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
};
var targetMatchesPostCheck = {
  id: "preflight.target-matches-post",
  version: 1,
  title: "Preflight kind matches the post",
  appliesTo: { kinds: ALL23 },
  run(input) {
    if (input.stage === "draft") return na4("Media is added after the draft.");
    const declared = socialDeclaredMediaKind(input.post, input.brand);
    const carried = String(input.post.videoUrl || "").trim() ? "video" : (input.post.imageUrls || []).some((u) => String(u || "").trim()) ? "image" : "post-text";
    if (declared === "post-text" || declared === carried) return pass5();
    if (declared === "image" && carried === "video") return pass5();
    return { pass: false, measured: carried, limit: declared, reason: `The post is a ${declared} post but carries ${carried === "post-text" ? "text only" : `a ${carried}`}.`, blocker: "missing-asset" };
  },
  howToPass: "A video post carries its video; an image post carries its image.",
  manualFix: "Attach the missing image or Make video on the post, then preflight again.",
  ladder: [
    { label: "Attach a gallery still at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true } }], blocker: "missing-asset" },
    { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" },
    { label: "Make a new image for the post", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
};
var sharedVideoCheck = {
  id: "video.not-shared-same-channel",
  version: 1,
  title: "No video file shared by two posts on one channel",
  appliesTo: { kinds: ["video"] },
  run(input) {
    const url = String(input.post.videoUrl || "").trim();
    if (!url) return pass5("No video.");
    const ch2 = channelOf3(input.post);
    const twins = (input.siblings || []).filter(
      (s) => s.id !== input.post.id && s.status !== "cancelled" && (socialChannelOf(s.channel) || s.channel) === ch2 && String(s.videoUrl || "").trim() === url
    );
    if (!twins.length) return pass5();
    return { pass: false, measured: twins.length + 1, limit: 1, reason: `${twins.length + 1} ${ch2} posts use the same video file (${twins.map((t2) => t2.id).join(", ")} and this one).`, blocker: "source-material" };
  },
  howToPass: "Each post on a channel has its own video file.",
  manualFix: "Make video again on this post so it gets its own render, or cancel the duplicate.",
  ladder: [
    { label: "Copy the render to a file of its own", directives: [{ kind: "video", set: { uniqueFile: "copy" } }], blocker: "missing-generator-option" },
    { label: "Render again with a new scene order", directives: [{ kind: "video", set: { rerender: "unique", seed: "post" } }], blocker: "source-material" },
    { label: "Write a fresh script and make the video again", directives: [{ kind: "video", set: { regenerate: "script" } }], blocker: "source-material" }
  ]
};
var shakeCheck = {
  id: "video.shake",
  version: 1,
  title: "Video shake",
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    if (!input.post.videoUrl) return pass5("No video.");
    const s = (_a2 = input.facts) == null ? void 0 : _a2.videoShake;
    if (!s || !Number.isFinite(s.score)) return skip32("Shake not measured (no ffmpeg or the file could not be read).");
    if (s.score <= VIDEO_SHAKE_MAX_PX) return pass5();
    return { pass: false, measured: Math.round(s.score * 100) / 100, limit: VIDEO_SHAKE_MAX_PX, reason: `Frame jitter ${s.score.toFixed(2)} px, limit ${VIDEO_SHAKE_MAX_PX} px.`, blocker: "source-material" };
  },
  howToPass: `Frame jitter of ${VIDEO_SHAKE_MAX_PX} px or less, measured on the rendered file.`,
  manualFix: "Make video again with static framed stills, or replace a shaky source clip in the scene list.",
  ladder: [
    { label: "Supersample the Ken Burns move 8x", directives: [{ kind: "video", set: { supersample: 8 } }], blocker: "source-material" },
    { label: "Drop the zoom and pan: gentle cuts between stills", directives: [{ kind: "video", set: { kenBurns: "off" } }], blocker: "source-material" },
    { label: "Static framed stills", directives: [{ kind: "video", set: { motion: "static" } }], blocker: "source-material" }
  ]
};
var renderVersionCheck = {
  id: "video.render-version",
  version: 1,
  title: "Render version current",
  // PLAT-946: a render mark. An owner upload was never rendered: "Not applicable: owner upload".
  appliesTo: { kinds: ["video"], sources: RENDER_SOURCES },
  run(input) {
    if (!socialVideoRenderOutdated({ videoUrl: input.post.videoUrl, aiMeta: input.post.aiMeta }, input.env)) return pass5();
    const have = socialRenderVersionOf(input.post.aiMeta, input.env);
    const want = currentSocialRenderVersion(input.env);
    return { pass: false, measured: have, limit: want, reason: `Video made with render version ${have}; the current version is ${want} (made before the latest render fix).`, blocker: "missing-asset" };
  },
  howToPass: "The video was made with the current render version.",
  manualFix: "Make video again.",
  ladder: [
    { label: "Make the video again with the current renderer", directives: [{ kind: "video", set: { rerender: "current" } }], blocker: "missing-asset" },
    { label: "Make it again with gentle cuts (no zoom or pan)", directives: [{ kind: "video", set: { rerender: "current", kenBurns: "off" } }], blocker: "missing-asset" },
    { label: "Make it again from static framed stills", directives: [{ kind: "video", set: { rerender: "current", motion: "static" } }], blocker: "missing-asset" }
  ]
};
function firstStill(post) {
  var _a2;
  return isTextImagePost(post) ? String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim() : "";
}
var captionRequiredCheck = imageCaptionCheck({
  kinds: ["image"],
  subjects: (input) => {
    var _a2, _b;
    const url = firstStill(input.post);
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireImageCaption) || !url) return [];
    return [{ url, label: "image", caption: "overlay", overlay: (_b = input.facts) == null ? void 0 : _b.imageOverlay }];
  }
});
var framedStillCheck = imageFramedStillCheck({
  kinds: ["image"],
  subjects: (input) => {
    var _a2, _b;
    const url = firstStill(input.post);
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireFramedStills) || !url) return [];
    return [{ url, label: "image", framed: true, stillProblem: (_b = input.facts) == null ? void 0 : _b.stillProblem }];
  }
});
function aiImageRecorded(meta) {
  var _a2;
  const m = meta || {};
  if (String(m.imageSource || "") !== "ai") return false;
  if (!(typeof m.imageModel === "string" && m.imageModel.trim())) return false;
  const post = m.post && typeof m.post === "object" ? m.post : null;
  const prompt = typeof m.imagePrompt === "string" ? m.imagePrompt : typeof ((_a2 = post == null ? void 0 : post.visual) == null ? void 0 : _a2.imagePrompt) === "string" ? post.visual.imagePrompt : "";
  return Boolean(prompt.trim());
}
var galleryConfirmedCheck = imageGalleryConfirmedCheck({
  kinds: ["image"],
  subjects: (input) => {
    var _a2, _b;
    const url = firstStill(input.post);
    const meta = input.post.aiMeta || {};
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireGalleryConfirmed) || !url || !meta.post || typeof meta.post !== "object" || Array.isArray(meta.post)) return [];
    const ok = galleryPickConfirmed(meta) || ((_b = input.brand) == null ? void 0 : _b.confirmAiImages) === true && aiImageRecorded(meta);
    return [__spreadValues3({ url, label: "image", gallery: true, confirmed: ok }, ok ? {} : { confirmProblem: "the Fill suggestion was never confirmed" })];
  }
});
var channelAspectCheck = {
  id: "media.channel-aspect",
  version: 1,
  title: "Exact channel size and aspect",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2;
    const errs = (_a2 = input.facts) == null ? void 0 : _a2.creativeErrors;
    if (!errs) return skip32("Media size not measured.");
    if (!errs.length) return pass5();
    return { pass: false, measured: errs.length, limit: 0, reason: errs.map((e) => e.message).join(" "), blocker: "source-material" };
  },
  howToPass: "Each file is the exact size and aspect the channel needs (for example LinkedIn 1200x627, Instagram 1080x1350, Shorts 1080x1920) and within its file and duration caps.",
  manualFix: "Use Refit to platform canvas, or pick a gallery image already at the channel size.",
  ladder: IMAGE_SIZE_LADDER2
};
var thumbnailSizeCheck = {
  id: "media.youtube-thumbnail-size",
  // v2 (PLAT-618, Grok 11/30 22:44): recompress, then resize, then aggressive recompress + resize.
  version: 2,
  title: "YouTube thumbnail 2 MB or less",
  appliesTo: { kinds: ["video"], channels: ["youtube"] },
  run(input) {
    var _a2, _b;
    const bytes = (_a2 = input.facts) == null ? void 0 : _a2.thumbnailBytes;
    if ((bytes === null || bytes === void 0) && !String(((_b = input.post.aiMeta) == null ? void 0 : _b.thumbnailUrl) || "").trim()) return na4("No custom thumbnail on this post.");
    if (bytes === null || bytes === void 0) return skip32("The thumbnail size could not be read.");
    if (bytes <= YOUTUBE_THUMBNAIL_MAX_BYTES) return pass5();
    const mb2 = (n) => `${(n / 1024 / 1024).toFixed(2)} MB`;
    return { pass: false, measured: mb2(bytes), limit: "2 MB", reason: `The thumbnail is ${mb2(bytes)}, YouTube's limit is 2 MB.`, blocker: "source-material" };
  },
  howToPass: "The custom thumbnail is 2 MB or less (JPEG or PNG, 16:9, ideally 1280x720).",
  manualFix: "Re-export the thumbnail as a 1280x720 JPEG at quality 80 or lower (usually well under 1 MB), or pick a simpler cover frame.",
  ladder: [
    {
      label: "Recompress the thumbnail as JPEG (quality 85, then 78), same size",
      directives: [{ kind: "thumbnail", set: { step: 1, recompress: "jpeg", quality: 85 } }],
      blocker: "missing-generator-option"
    },
    {
      label: "Resize to 1280x720 (16:9) at JPEG quality 82, then 75",
      directives: [{ kind: "thumbnail", set: { step: 2, resize: "1280x720", aspect: "16:9", quality: 82 } }],
      blocker: "missing-generator-option"
    },
    {
      label: "Aggressive: 1280x720 at JPEG quality 65 down to 35, then 960x540 as a last resort",
      directives: [{ kind: "thumbnail", set: { step: 3, resize: "1280x720", aspect: "16:9", quality: 35, aggressive: true } }],
      blocker: "source-material"
    }
  ]
};
function readerText2(post) {
  const meta = post.aiMeta || {};
  return [post.caption, post.title, typeof meta.overlayText === "string" ? meta.overlayText : "", typeof meta.title === "string" ? meta.title : ""].filter(Boolean).join("\n");
}
var brandFitCheck = {
  id: "text.brand-fit",
  version: 1,
  title: "Copy fits this brand (no other brand's names or audience)",
  appliesTo: { kinds: ALL23 },
  run(input) {
    const b = input.brand;
    const key = String((b == null ? void 0 : b.brandKey) || "").toLowerCase();
    if (!key || !FLEET_BRAND_FIT[key]) return pass5("No brand-fit rules for this desk.");
    const hits = findOffBrandTerms(readerText2(input.post), { brandKey: key, ownTerms: b == null ? void 0 : b.brandOwnTerms, otherBrands: b == null ? void 0 : b.brandOtherBrands });
    if (!hits.length) return pass5();
    const label = FLEET_BRAND_FIT[key].label;
    return {
      pass: false,
      measured: hits.map((h) => `${h.term} (${h.brand})`).join(", "),
      limit: `${label} terms only`,
      reason: `This is a ${label} post, but it uses ${hits.map((h) => `${h.brand}'s "${h.term}" ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "The caption, title and on-image text speak to this brand's own audience and never name or target another fleet brand, or use another brand's audience terms.",
  manualFix: "Rewrite the post from this brand's own brief, or cancel it and write a new one. Check the image too: it must come from this brand's gallery.",
  ladder: [
    { label: "Rewrite the copy for this brand, avoiding the other brand's terms", directives: [{ kind: "text", set: { rewrite: "brand-fit" } }], blocker: "source-material" },
    { label: "Drop every sentence that uses another brand's name or term", directives: [{ kind: "text", set: { dropOffBrandSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from this brand's own brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var instagramFramingCheck = {
  id: "image.instagram-framing",
  version: 1,
  title: "Instagram image framed, nothing clipped",
  appliesTo: { kinds: ["image"], channels: ["instagram"] },
  run(input) {
    var _a2;
    if (!isTextImagePost(input.post)) return pass5("Not an image post.");
    const p = (_a2 = input.facts) == null ? void 0 : _a2.instagramFraming;
    if (p === null || p === void 0) return skip32("Framing not measured.");
    if (!p) return pass5();
    return { pass: false, measured: "clipped", limit: "framed on the 1080x1350 canvas", reason: p, blocker: "source-material" };
  },
  howToPass: "A Staff screenshot on Instagram is framed whole on the 1080x1350 (4:5) brand canvas, so no edge of the screen is cut off.",
  manualFix: "Use Refit to platform canvas (framed) on the post, or pick a gallery image already framed at 1080x1350.",
  ladder: [
    { label: "Refit the still to the Instagram canvas, framed (whole screenshot on the brand background)", directives: [{ kind: "image", set: { refit: "framed" } }], blocker: "source-material" },
    { label: "Pick another gallery image already framed at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "cover-cropped" } }], blocker: "missing-asset" },
    { label: "Make a new framed still at exactly 1080x1350", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
};
var publishPlatformIdCheck = {
  id: "publish.platform-id",
  version: 1,
  title: "Published only with a platform post id",
  appliesTo: { kinds: ALL23 },
  run(input) {
    var _a2;
    const proof = (_a2 = input.facts) == null ? void 0 : _a2.publishProof;
    if (!proof) return na4("Not published yet.");
    if (proof.ok) return pass5();
    return { pass: false, measured: "no post id or link", limit: "platform post id or live URL", reason: proof.reason || "The platform returned no post id.", blocker: "account-or-connection" };
  },
  howToPass: "The publish response (direct, or Buffer's sent post) carries the platform's own post id or a live link, and Staff stores it on the post.",
  manualFix: "No manual step (Rob 12/7): the post is read back from the platform, then the channel is searched; after that it is never sent again, a system-fix card is filed for the read-back, and the post reruns once the fix ships.",
  ladder: [
    { label: "Read the post back from the platform or Buffer to get its id and link", directives: [{ kind: "publish", set: { readBack: "platform" } }], blocker: "account-or-connection" },
    { label: "Search the channel's recent posts for this caption and time", directives: [{ kind: "publish", set: { readBack: "channel-search" } }], blocker: "account-or-connection" },
    { label: "Automatic fixes used: keep it from a second send (Not verified), file a system-fix card for the read-back; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "publish", set: { hold: "unverified" } }, { kind: "post", set: { systemFix: true } }], blocker: "account-or-connection" }
  ]
};
var publishNoDuplicateCheck = {
  id: "publish.no-duplicate",
  version: 1,
  title: "Republish never sends a post that is already live",
  appliesTo: { kinds: ALL23 },
  run(input) {
    var _a2;
    const guard = (_a2 = input.facts) == null ? void 0 : _a2.republishGuard;
    if (!guard) return na4("Not a republish.");
    if (guard.ok) return pass5();
    return {
      pass: false,
      measured: "live copy or upload in doubt",
      limit: "no platform id, live link or unsaved upload on the networks to send",
      reason: guard.reason || "This post already has a live copy on the platform.",
      blocker: "account-or-connection"
    };
  },
  howToPass: "Republish only a network with no platform post id, no live link and no upload in doubt. When the post is already live, record its link on the post (Mark posted, or the repair script) instead of sending it again.",
  manualFix: "No manual step (Rob 12/7): the post is read back from the platform, then the channel is searched; after that it is never sent again, a system-fix card is filed for the read-back, and the post reruns once the fix ships.",
  ladder: [
    { label: "Read the post back from the platform or Buffer to get its id and link", directives: [{ kind: "publish", set: { readBack: "platform" } }], blocker: "account-or-connection" },
    { label: "Search the channel's recent posts for this caption and time", directives: [{ kind: "publish", set: { readBack: "channel-search" } }], blocker: "account-or-connection" },
    { label: "Automatic fixes used: keep it from a second send (no live link yet), file a system-fix card for the read-back; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "publish", set: { hold: "live-copy" } }, { kind: "post", set: { systemFix: true } }], blocker: "account-or-connection" }
  ]
};
var codeFixKeepsBodyCheck = {
  id: "post.code-fix-keeps-body",
  version: 1,
  title: "A code fix keeps the post's body",
  appliesTo: { kinds: ALL23 },
  run(input) {
    var _a2, _b;
    const before = (_a2 = input.facts) == null ? void 0 : _a2.storedBody;
    if (typeof before !== "string") return na4("No stored body given (not a code fix).");
    const problem = socialCodeFixBodyProblem(String(input.post.channel || ""), before, String(input.post.caption || ""), {
      allowSentenceDrops: ((_b = input.facts) == null ? void 0 : _b.sentenceDropApplied) === true
    });
    if (!problem) return pass5();
    return { pass: false, measured: String(input.post.caption || "").length, limit: before.length, reason: problem, blocker: "channel-or-brand-rule" };
  },
  howToPass: "The body is as long as it was, or cut only to the channel's caption limit; hashtags stay on every channel except Google Business. A YouTube title fix changes only the title.",
  manualFix: "No manual step (Rob 12/7): the stored body is put back (the title fix kept), then the writer rewrites with the channel rules; after that a system-fix card is filed for the code fix that changed the body and the post reruns once the fix ships.",
  ladder: [
    { label: "Put the stored body back (keep the title fix)", directives: [{ kind: "text", set: { restoreBody: true } }], blocker: "channel-or-brand-rule" },
    { label: "Rewrite the copy with the channel rules in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "channel-or-brand-rule" }
  ]
};
var SOCIAL_PREFLIGHT_CHECKS_BASE = [
  channelAllowedCheck,
  channelPolicyCheck,
  youtubeTitleCheck,
  linkUtmCheck,
  marketingBanCheck,
  brandFitCheck,
  onePerDayCheck,
  publicPathCheck,
  publicFetchCheck,
  imageRequiredForFeedCheck,
  targetMatchesPostCheck,
  sharedVideoCheck,
  renderVersionCheck,
  shakeCheck,
  captionRequiredCheck,
  framedStillCheck,
  galleryConfirmedCheck,
  instagramFramingCheck,
  channelAspectCheck,
  thumbnailSizeCheck,
  publishPlatformIdCheck,
  publishNoDuplicateCheck,
  codeFixKeepsBodyCheck,
  // PLAT-771: hashtags, banned words, emoji, product-fact claims, current UI, image vs caption.
  ...CONTENT_PREFLIGHT_CHECKS,
  // PLAT-932: SEO / GEO copy checks (hashtag count and bans, brand name, keyword, jargon, links, bullets, Shorts tags, YouTube description).
  ...SEO_PREFLIGHT_CHECKS,
  // PLAT-860: Shorts run 25 s or more with readable scenes; PLAT-876 S2: the voice inside its pace band.
  ...PACE_PREFLIGHT_CHECKS,
  // PLAT-876 S2: every video carries a voiceover (measured), and no caption repeats a queued post.
  voicePresentCheck,
  duplicateCaptionCheck,
  // PLAT-931 / PLAT-929: brand palette and screenshot readability on the rendered image.
  ...VISUAL_PREFLIGHT_CHECKS,
  // PLAT-866: the AuraFlux customer-production video standard, at Approve for new drafts.
  ...AF_VIDEO_PREFLIGHT_CHECKS,
  // Rob 12/6: per-platform spec values as checks (LinkedIn, Instagram, Google Business, YouTube). New posts only.
  ...SPEC_PREFLIGHT_CHECKS
];
var SOCIAL_PREFLIGHT_CHECKS = SOCIAL_PREFLIGHT_CHECKS_BASE.map((c) => c.required === void 0 ? __spreadProps3(__spreadValues3({}, c), { required: true }) : c);
var IMAGE_PROVENANCE_META = [
  "imageSource",
  "imageSourceUrl",
  "imageOriginalUrl",
  "imageAlt",
  "imageModel",
  "galleryUrl",
  "galleryConfirmed",
  "galleryConfirmedAt",
  "screenshot",
  "syntheticMedia",
  // PLAT-836 source mix: own | unsplash | ai | recycled travels with the image.
  "imageMixSource"
];
var IMAGE_MIX_SOURCES = ["own", "unsplash", "ai", "recycled"];
var MIX = new Set(IMAGE_MIX_SOURCES);
var STOP3 = new Set(
  "the and for with your you our from that this what when where how why are was were will can into about just than then them they their have has had not but all any its it\u2019s it's out who more most what\u2019s here there one two get got new best tips need know before after day days week month year make made use using some also each every very much many over under only".split(" ")
);
var GENERIC_POOL_WORDS = new Set(
  "work working already thing things stuff people person someone anyone everyone time day days week weeks year years today now make makes making made get gets getting got need needs want wants way ways good great better best new real really right big small little lot lots much many more most first last next every each other another one two three know knows think look looks see use uses using used take takes give gives help helps start stop keep going come back still even ever never always here there business company brand team become without second hand part kind".split(
    " "
  )
);
var DAY_MS2 = 24 * 3600 * 1e3;
var FEED_MASTER_META = ["topic", "source", "generation", ...IMAGE_PROVENANCE_META, "imageOverlay", "mediaUse", "proofAsset", "contract", "staffFormat", "post", "model", "creatorPeak"];
var CHANNEL_SPEC_SHORT_PACE = {
  scriptWords: __spreadValues3({}, SHORT_SCRIPT_WORDS),
  targetSeconds: __spreadValues3({}, SHORT_TARGET_SECONDS),
  minSeconds: SHORT_MIN_SECONDS,
  // PLAT-876 S2: the short-form band's ceiling (no flat 2.8); the post's own band is in paceBands.
  maxWordsPerSecond: PACE_FORMAT_BANDS.short.max,
  minSceneSeconds: SHORT_MIN_SCENE_SECONDS,
  speed: 1,
  paceBands: { short: __spreadValues3({}, PACE_FORMAT_BANDS.short), long: __spreadValues3({}, PACE_FORMAT_BANDS.long), content: PACE_CONTENT_BANDS, hookMaxWps: PACE_HOOK_MAX_WPS, hookSeconds: PACE_HOOK_SECONDS }
};
var YOUTUBE_THUMBNAIL_MAX_BYTES2 = 2 * 1024 * 1024;
var STOPWORDS2 = new Set(
  "a an and are as at be best by can do does for from get how i if in is it my of on or our the to vs we what when where which who why with you your without into about".split(
    " "
  )
);
var EVERY_N_EPOCH_MONDAY_UTC = Date.UTC(2025, 11, 29);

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
  var _a2;
  const raw = String(label || "").trim();
  if (!raw) return null;
  if (MANAGER_LABEL.test(raw)) return null;
  const prop = String(opts.property || "").trim();
  if (prop && (raw === prop || raw.endsWith(prop) || raw.includes(`\xB7 ${prop}`))) {
    const before = ((_a2 = raw.split("\xB7")[0]) == null ? void 0 : _a2.trim()) || "";
    if (before.includes("@") && !MANAGER_LABEL.test(before)) return before;
    return null;
  }
  if (opts.clientDesk && /business\s*rocket|onpavilion|auraflux\s*manager/i.test(raw)) return null;
  return raw;
}

// src/staff.tsx
var import_jsx_runtime34 = require("react/jsx-runtime");
var ROWS_SHOWN = 50;
function pct(n) {
  return `${(n * 100).toFixed(1)}%`;
}
function num2(n) {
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
  var _a2;
  const ga4 = (_a2 = health == null ? void 0 : health.ga4) != null ? _a2 : null;
  return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("section", { className: `${ui.card} space-y-3`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("h2", { className: `text-lg font-semibold ${ui.ink}`, children: "Google health" }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: health ? `Checked ${new Date(health.checkedAt).toLocaleString()}.
Runs every morning. New issues are emailed.` : "Not checked yet.\nRuns every morning, or check now." })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
      onCheck ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("button", { type: "button", className: ui.primary, disabled: busy, onClick: onCheck, children: busy ? "Checking\u2026" : "Check now" }) : null,
      !ga4Linked && onConnect ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: onConnect, children: "Connect Analytics" }) : null
    ] }),
    health && health.alerts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `text-sm font-semibold ${ui.ink}`, children: "No issues found." }) : null,
    (health == null ? void 0 : health.alerts.length) ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("ul", { className: "space-y-2", children: health.alerts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("li", { className: "rounded-lg border border-[var(--social-line,#e5e7eb)] p-3 text-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("p", { className: `font-semibold ${ui.ink}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: a.severity === "high" ? "text-red-700" : "text-amber-700", children: a.severity === "high" ? "Fix now" : "Check soon" }),
        `: ${a.title}`
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: ui.muted, children: a.detail }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: ui.ink, children: a.fix }),
      a.url ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("a", { className: "break-all text-xs underline", href: a.url, target: "_blank", rel: "noreferrer", children: a.url }) : null
    ] }, a.key)) }) : null,
    ga4 ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.ink}`, children: `Google Analytics, last ${ga4.days} days:
${GA4_STATS.map(
      (s) => `${s.label} ${num2(ga4.totals[s.key])}${change(ga4.totals[s.key], ga4.previous[s.key])}`
    ).join(". ")}.` }) : null,
    (health == null ? void 0 : health.skipped.length) ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("ul", { className: `list-disc space-y-1 pl-5 text-xs ${ui.muted}`, children: health.skipped.map((s) => /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("li", { children: s }, s)) }) : null
  ] });
}
function SeoStaff({ api, notice, error: initialError }) {
  var _a2;
  const [state, setState] = (0, import_react25.useState)(null);
  const [busy, setBusy] = (0, import_react25.useState)(false);
  const [error, setError] = (0, import_react25.useState)(initialError != null ? initialError : null);
  const [message, setMessage] = (0, import_react25.useState)(notice != null ? notice : null);
  const [loading, setLoading] = (0, import_react25.useState)(true);
  const run = (0, import_react25.useCallback)(async (fn, done, pending) => {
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
  (0, import_react25.useEffect)(() => {
    void api.load().then(setState).catch((e) => setError(e instanceof Error ? e.message : String(e))).finally(() => setLoading(false));
  }, [api]);
  const connect = () => run(async () => {
    window.location.href = await api.connectUrl();
  });
  const snap = (_a2 = state == null ? void 0 : state.snapshot) != null ? _a2 : null;
  const filteredRows = (0, import_react25.useMemo)(
    () => filterGscQueryRows((snap == null ? void 0 : snap.rows) || [], (state == null ? void 0 : state.queryExclusions) || []),
    [snap == null ? void 0 : snap.rows, state == null ? void 0 : state.queryExclusions]
  );
  const top10Count = filteredRows.filter((r) => Number(r.position) > 0 && Number(r.position) <= 10).length;
  const pulledAtMs = (snap == null ? void 0 : snap.importedAt) ? Date.parse(snap.importedAt) : NaN;
  const staleDays = Number.isFinite(pulledAtMs) ? Math.floor((Date.now() - pulledAtMs) / 864e5) : null;
  const gscStale = staleDays != null && staleDays > 3;
  const showConnectPrompt = Boolean((state == null ? void 0 : state.configured) && !state.connected && !snap);
  return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "space-y-4", children: [
    message ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: ui.notice, children: message }) : null,
    error ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: ui.error, children: error }) : null,
    gscStale && snap ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("p", { className: "rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950", children: [
      "Search Console data is stale (",
      staleDays,
      " days old, pulled",
      " ",
      new Date(snap.importedAt).toLocaleString(),
      "). Reconnect Google if needed, then Pull now."
    ] }) : null,
    (state == null ? void 0 : state.connected) && state.health !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
      HealthCard,
      {
        health: state.health,
        ga4Linked: Boolean(state.ga4PropertyId),
        busy,
        onCheck: api.checkHealth ? () => void run(() => api.checkHealth(), "Health check finished.") : void 0,
        onConnect: () => void connect()
      }
    ) : null,
    /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("section", { className: `${ui.card} space-y-3`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("h2", { className: `text-lg font-semibold ${ui.ink}`, children: "Google sign-in (Search Console and Analytics)" }),
      !state && loading ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Loading\u2026" }) : null,
      !state && !loading ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Could not load Search Console status. Reload to try again." }) : null,
      state && !state.configured ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: "Google sign-in is not set up on this deploy.\nAdd the Google OAuth client, then come back to connect." }) : null,
      showConnectPrompt ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "space-y-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: `Connect the Google account that owns ${(state == null ? void 0 : state.domain) || "this site"} in Search Console.
We pull rankings and can resubmit sitemaps. We never edit your site content.` }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("button", { type: "button", className: ui.primary, disabled: busy, onClick: () => void connect(), children: "Connect Google" })
      ] }) : null,
      (state == null ? void 0 : state.configured) && snap && (state.needsReconnect || !state.connected) ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "space-y-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950", children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: "font-semibold", children: "Google sign-in needs reconnecting (Search Console and Analytics)" }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { children: "Last pulled data stays visible below. Connect Google again to refresh." }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("button", { type: "button", className: ui.primary, disabled: busy, onClick: () => void connect(), children: "Reconnect Google" })
      ] }) : null,
      (state == null ? void 0 : state.connected) ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "space-y-3", children: [
        (() => {
          const who = publicAccountLabel(state.email, { property: state.siteUrl });
          return who ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("p", { className: `text-sm ${ui.muted}`, children: [
            "Connected as ",
            /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("strong", { className: ui.ink, children: who }),
            state.siteUrl ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
              " \xB7 ",
              /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("strong", { className: ui.ink, children: state.siteUrl })
            ] }) : null,
            "."
          ] }) : state.siteUrl ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("p", { className: `text-sm ${ui.muted}`, children: [
            "Property ",
            /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("strong", { className: ui.ink, children: state.siteUrl }),
            "."
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Connected." });
        })(),
        state.siteUrl && state.sites.length <= 1 ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Using the mapped Search Console property." }) : state.sites.length ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { children: "Property" }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(
            "select",
            {
              className: ui.input,
              value: state.siteUrl || "",
              disabled: busy,
              onChange: (e) => void run(() => api.setProperty(e.target.value), "Property saved."),
              children: [
                !state.siteUrl ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("option", { value: "", children: "Pick a property" }) : null,
                state.sites.map((s) => /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("option", { value: s, children: s }, s))
              ]
            }
          )
        ] }) : state.siteUrl ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Mapped property is saved. Pull to refresh rankings." }) : /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: `This Google account has no verified Search Console properties.
Add ${state.domain} in Search Console, or connect the account that owns it.` }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
            "button",
            {
              type: "button",
              className: ui.primary,
              disabled: busy || !state.siteUrl,
              onClick: () => void run(() => api.pull(), "Pulled the latest Search Console data.", "Pulling from Google\u2026"),
              children: busy ? "Pulling\u2026" : "Pull now"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => void connect(), children: "Reconnect or switch Google account" }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("button", { type: "button", className: ui.danger, disabled: busy, onClick: () => void run(() => api.disconnect(), "Disconnected."), children: "Disconnect" })
        ] })
      ] }) : null
    ] }),
    snap ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("section", { className: `${ui.card} space-y-3`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("h2", { className: `text-lg font-semibold ${ui.ink}`, children: "Rankings" }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: `Last ${snap.days} days on ${snap.siteUrl}: ${num2(snap.totals.clicks)} clicks, ${num2(snap.totals.impressions)} impressions, ${num2(filteredRows.length || snap.totals.queries)} queries.
Top-10 keywords: ${top10Count}.
Pulled ${new Date(snap.importedAt).toLocaleString()}.` })
      ] }),
      filteredRows.length ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("table", { className: "w-full text-left text-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("tr", { className: `border-b border-[var(--social-line,#e5e7eb)] text-xs uppercase ${ui.muted}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("th", { className: "py-2 pr-3 font-semibold", children: "Query" }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("th", { className: "py-2 pr-3 text-right font-semibold", children: "Clicks" }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("th", { className: "py-2 pr-3 text-right font-semibold", children: "Impressions" }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("th", { className: "py-2 pr-3 text-right font-semibold", children: "CTR" }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("th", { className: "py-2 text-right font-semibold", children: "Position" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("tbody", { children: filteredRows.slice(0, ROWS_SHOWN).map((r) => /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("tr", { className: `border-b border-[var(--social-line,#e5e7eb)] last:border-0 ${ui.ink}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("td", { className: "py-2 pr-3", children: r.query }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("td", { className: "py-2 pr-3 text-right tabular-nums", children: num2(r.clicks) }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("td", { className: "py-2 pr-3 text-right tabular-nums", children: num2(r.impressions) }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("td", { className: "py-2 pr-3 text-right tabular-nums", children: pct(r.ctr) }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("td", { className: "py-2 text-right tabular-nums", children: r.position.toFixed(1) })
        ] }, r.query)) })
      ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `text-sm ${ui.muted}`, children: "No search queries in this window yet." })
    ] }) : null,
    (state == null ? void 0 : state.pages) && state.pages.length ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("section", { className: `${ui.card} space-y-3`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("h2", { className: `text-lg font-semibold ${ui.ink}`, children: "Top pages" }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Search Analytics by page for the same window as Rankings." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("table", { className: "w-full text-left text-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("tr", { className: `border-b border-[var(--social-line,#e5e7eb)] text-xs uppercase ${ui.muted}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("th", { className: "py-2 pr-3 font-semibold", children: "Page" }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("th", { className: "py-2 pr-3 text-right font-semibold", children: "Clicks" }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("th", { className: "py-2 pr-3 text-right font-semibold", children: "Impressions" }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("th", { className: "py-2 pr-3 text-right font-semibold", children: "CTR" }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("th", { className: "py-2 text-right font-semibold", children: "Position" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("tbody", { children: state.pages.slice(0, ROWS_SHOWN).map((r) => /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("tr", { className: `border-b border-[var(--social-line,#e5e7eb)] last:border-0 ${ui.ink}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("td", { className: "max-w-[28rem] truncate py-2 pr-3", title: r.page, children: r.page }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("td", { className: "py-2 pr-3 text-right tabular-nums", children: num2(r.clicks) }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("td", { className: "py-2 pr-3 text-right tabular-nums", children: num2(r.impressions) }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("td", { className: "py-2 pr-3 text-right tabular-nums", children: pct(r.ctr) }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("td", { className: "py-2 text-right tabular-nums", children: r.position.toFixed(1) })
        ] }, r.page)) })
      ] }) })
    ] }) : null,
    (state == null ? void 0 : state.coverageBuckets) && state.coverageBuckets.length ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("section", { className: `${ui.card} space-y-3`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("h2", { className: `text-lg font-semibold ${ui.ink}`, children: "Index sample" }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: `URL Inspection grouped by coverage state.
This is a sample, not the full Pages report in Search Console.` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("ul", { className: "space-y-2 text-sm", children: state.coverageBuckets.map((b) => /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("li", { className: ui.ink, children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "font-semibold", children: b.count }),
        ` \xB7 ${b.coverageState}`
      ] }, b.coverageState)) })
    ] }) : null,
    (state == null ? void 0 : state.connected) && state.siteUrl && api.submitSitemap ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("section", { className: `${ui.card} space-y-3`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("h2", { className: `text-lg font-semibold ${ui.ink}`, children: "Sitemaps" }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: `Resubmit tells Google to fetch the feed again.
Same as Indexing \u2192 Sitemaps \u2192 Submit in Search Console.
If Google rejects the token, use Switch Google account once.` })
      ] }),
      state.sitemaps && state.sitemaps.length ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("ul", { className: "space-y-3", children: state.sitemaps.map((s) => /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(
        "li",
        {
          className: "flex flex-col gap-2 rounded-lg border border-[var(--social-line,#e5e7eb)] p-3 sm:flex-row sm:items-center sm:justify-between",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "min-w-0 space-y-1 text-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `break-all font-medium ${ui.ink}`, children: s.path }),
              /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("p", { className: ui.muted, children: [
                s.isPending ? "Pending Google fetch" : s.lastDownloaded ? `Last read ${new Date(s.lastDownloaded).toLocaleString()}` : s.lastSubmitted ? `Last submitted ${new Date(s.lastSubmitted).toLocaleString()}` : "Submitted",
                s.errors ? ` \xB7 ${s.errors} errors` : "",
                s.warnings ? ` \xB7 ${s.warnings} warnings` : ""
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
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
      )) }) : /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Pull now to load submitted sitemaps, or submit the default feed below." }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
        "button",
        {
          type: "button",
          className: ui.primary,
          disabled: busy,
          onClick: () => void run(() => {
            var _a3, _b;
            const feed = ((_b = (_a3 = state.sitemaps) == null ? void 0 : _a3.find((s) => /sitemap/i.test(s.path))) == null ? void 0 : _b.path) || defaultSitemapFeedpath(state.siteUrl || state.domain);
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
