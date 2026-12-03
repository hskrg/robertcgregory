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
var __defNormalProp = (obj3, key, value) => key in obj3 ? __defProp(obj3, key, { enumerable: true, configurable: true, writable: true, value }) : obj3[key] = value;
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
  BrandKitStaff: () => BrandKitStaff,
  ClientBrandKitStaff: () => ClientBrandKitStaff,
  DirectionBox: () => DirectionBox,
  EMPTY_DIRECTION: () => EMPTY_DIRECTION,
  KitDirectionBox: () => KitDirectionBox,
  KitFields: () => KitFields,
  directionBody: () => directionBody
});
module.exports = __toCommonJS(staff_exports);
var import_react24 = require("react");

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
var __defNormalProp2 = (obj3, key, value) => key in obj3 ? __defProp2(obj3, key, { enumerable: true, configurable: true, writable: true, value }) : obj3[key] = value;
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

AuraFlux Peaks turns viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}.

You can try it free for 7 days. No card. If it does not save your team time that week, you walk away.

Reply yes to this email and I will send you the sign-up. No links to click.`;
var AF_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

AuraFlux Peaks handles the clip and publish path. Try it on {{company|your channel}} free for 7 days. No card, no charge.

Reply yes if you want in. No checkout link in this note.`;
var AF_DP_COLD_BODY = `Hi {{first_name|there}},

We are opening a small set of free 7-day AuraFlux Peaks trials while we finish production testing. No card. No charge for those 7 days.

You get Peaks: turn viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}. If it clearly saves your team time that week, you keep going. If not, you walk away.

Reply yes to this email and I will send you the sign-up this week. No links to click.`;
var AF_DP_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

We are not selling hard yet. We want a few real channels on AuraFlux Peaks free for 7 days so we can finish testing with live workflows. No card, no charge.

Reply yes if you want a free 7-day trial for {{company|your channel}}. No checkout link in this note.`;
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
  mergeFallbacks: d("text", { repair: "merge-fallbacks" })
};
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

// src/strategy.ts
function text(v) {
  if (typeof v !== "string") return "";
  return v.replace(/\s+[—–]\s+/g, ". ").replace(/[—–]/g, "-").trim();
}
function list(v) {
  return Array.isArray(v) ? v.map(text).filter(Boolean) : [];
}
function obj(v) {
  return v && typeof v === "object" && !Array.isArray(v) ? v : {};
}
function hex(v) {
  const s = typeof v === "string" ? v.trim() : "";
  return /^#[0-9a-f]{6}$/i.test(s) ? s : void 0;
}
function normalizeStrategy(raw) {
  var _a;
  const s = obj((_a = obj(raw).strategy) != null ? _a : raw);
  const pos = obj(s.positioning);
  const vmv = obj(s.vmv);
  const arch = obj(s.archetype);
  const icp = obj(s.icp);
  const comp = obj(s.competition);
  const voice = obj(s.voice);
  const growth = obj(s.growth);
  const seo = obj(growth.seo);
  const smm = obj(growth.smm);
  const ads = obj(growth.ads);
  const tokens = obj(s.tokens);
  const colors = obj(tokens.colors);
  const fonts = obj(tokens.fonts);
  const palette = { primary: hex(colors.primary), secondary: hex(colors.secondary), accent: hex(colors.accent) };
  const type = { display: text(fonts.display) || void 0, body: text(fonts.body) || void 0 };
  const creativeRaw = obj(s.creative);
  const logoPlacement = obj(creativeRaw.logoPlacement);
  const disclosure = obj(creativeRaw.disclosure);
  const hookSeconds = obj(creativeRaw.hookSeconds);
  const offerRaw = s.offerUrl;
  const offerUrl = typeof offerRaw === "string" && offerRaw.trim() ? offerRaw.trim() : offerRaw && typeof offerRaw === "object" && !Array.isArray(offerRaw) ? Object.fromEntries(
    Object.entries(offerRaw).map(([k, v]) => [k, typeof v === "string" ? v.trim() : ""]).filter(([, v]) => v)
  ) : void 0;
  const creative = Object.keys(creativeRaw).length > 0 ? {
    logoPlacement: Object.keys(logoPlacement).length ? {
      corner: text(logoPlacement.corner) || void 0,
      widthPercent: typeof logoPlacement.widthPercent === "number" ? logoPlacement.widthPercent : void 0,
      clearSpaceRatio: typeof logoPlacement.clearSpaceRatio === "number" ? logoPlacement.clearSpaceRatio : void 0,
      note: text(logoPlacement.note) || void 0
    } : void 0,
    disclosure: Object.keys(disclosure).length ? {
      organic: text(disclosure.organic) || void 0,
      paid: text(disclosure.paid) || void 0
    } : void 0,
    titleCase: text(creativeRaw.titleCase) || void 0,
    hookSeconds: Object.keys(hookSeconds).length ? {
      min: typeof hookSeconds.min === "number" ? hookSeconds.min : void 0,
      max: typeof hookSeconds.max === "number" ? hookSeconds.max : void 0
    } : void 0,
    loudnessLufs: typeof creativeRaw.loudnessLufs === "number" ? creativeRaw.loudnessLufs : void 0
  } : void 0;
  return __spreadValues(__spreadValues(__spreadValues({
    positioning: { statement: text(pos.statement), uvp: text(pos.uvp), are: list(pos.are), areNot: list(pos.areNot) },
    vmv: { vision: text(vmv.vision), mission: text(vmv.mission), values: list(vmv.values) },
    archetype: { name: text(arch.name), rationale: text(arch.rationale), verbal: text(arch.verbal), visual: text(arch.visual) },
    narrative: text(s.narrative) || void 0,
    icp: {
      summary: text(icp.summary),
      pains: list(icp.pains),
      desires: list(icp.desires),
      jobs: list(icp.jobs),
      antiPersona: text(icp.antiPersona)
    },
    competition: {
      whiteSpace: text(comp.whiteSpace),
      vsNamed: (Array.isArray(comp.vsNamed) ? comp.vsNamed : []).map((v) => ({ name: text(obj(v).name), gap: text(obj(v).gap) })).filter((v) => v.name)
    },
    voice: { dos: list(voice.dos), donts: list(voice.donts), examples: list(voice.examples) },
    growth: {
      seo: {
        pillars: (Array.isArray(seo.pillars) ? seo.pillars : []).map((p) => ({ name: text(obj(p).name), intent: text(obj(p).intent), notes: text(obj(p).notes) })).filter((p) => p.name)
      },
      smm: { archetypeBehavior: text(smm.archetypeBehavior) || text(smm.notes), angles: list(smm.angles) },
      ads: { hooks: list(ads.hooks), landingNotes: text(ads.landingNotes) || text(ads.notes) }
    },
    tokens: __spreadProps(__spreadValues(__spreadValues({}, Object.values(palette).some(Boolean) ? { colors: palette } : {}), type.display || type.body ? { fonts: type } : {}), {
      toneKeywords: list(tokens.toneKeywords)
    })
  }, offerUrl && (typeof offerUrl === "string" || Object.keys(offerUrl).length) ? { offerUrl } : {}), creative ? { creative } : {}), Object.keys(obj(s.generation)).length ? { generation: obj(s.generation) } : {});
}
function generationLines(g) {
  var _a, _b, _c, _d, _e;
  if (!g) return [];
  const out = [
    g.audience ? `**Audience:** ${g.audience}` : "",
    ((_a = g.offers) == null ? void 0 : _a.length) ? `**Offers:** ${g.offers.map((o) => [o.label, o.terms, o.url].filter(Boolean).join(", ")).join("; ")}` : "",
    ((_b = g.proof) == null ? void 0 : _b.length) ? `**Proof:** ${g.proof.join("; ")}` : "",
    ((_c = g.bannedTerms) == null ? void 0 : _c.length) ? `**Banned terms:** ${g.bannedTerms.join(", ")}` : "",
    g.visualStyle ? `**Visual style:** ${g.visualStyle}` : "",
    ((_d = g.imageSources) == null ? void 0 : _d.length) ? `**Image sources:** ${g.imageSources.join(", ")}` : "",
    g.voiceId ? `**Voice ID:** ${g.voiceId}` : "",
    ((_e = g.ctaLinks) == null ? void 0 : _e.length) ? `**CTA links:** ${g.ctaLinks.map((l) => `${l.label} ${l.url}`).join("; ")}` : ""
  ].filter(Boolean);
  return out.length ? ["", "## Generation inputs", ...out] : [];
}
function renderMarkdown(s, inputs) {
  var _a, _b;
  const lines2 = (label, items) => items.length ? `**${label}:** ${items.join("; ")}` : "";
  return [
    `# ${inputs.brandName} Brand Strategy`,
    "",
    "## Positioning",
    s.positioning.statement,
    "",
    s.positioning.uvp ? `**UVP:** ${s.positioning.uvp}` : "",
    lines2("We are", s.positioning.are),
    lines2("We are not", s.positioning.areNot),
    "",
    "## Vision, mission, values",
    s.vmv.vision ? `**Vision:** ${s.vmv.vision}` : "",
    s.vmv.mission ? `**Mission:** ${s.vmv.mission}` : "",
    lines2("Values", s.vmv.values),
    "",
    "## Archetype",
    s.archetype.name ? `**${s.archetype.name}.** ${s.archetype.rationale}` : "",
    s.archetype.verbal ? `Verbal: ${s.archetype.verbal}` : "",
    s.archetype.visual ? `Visual: ${s.archetype.visual}` : "",
    s.narrative ? `
> ${s.narrative}
` : "",
    "## Ideal customer",
    s.icp.summary,
    lines2("Pains", s.icp.pains),
    lines2("Desires", s.icp.desires),
    lines2("Jobs", s.icp.jobs),
    s.icp.antiPersona ? `**Not for:** ${s.icp.antiPersona}` : "",
    "",
    "## Competition",
    ((_a = s.competition) == null ? void 0 : _a.whiteSpace) || "",
    ...(((_b = s.competition) == null ? void 0 : _b.vsNamed) || []).map((v) => `- **${v.name}:** ${v.gap}`),
    "",
    "## Voice",
    lines2("Do", s.voice.dos),
    lines2("Don't", s.voice.donts),
    ...s.voice.examples.map((e) => `- ${e}`),
    "",
    "## Growth",
    "### SEO",
    ...s.growth.seo.pillars.map((p) => `- **${p.name}** (${p.intent}): ${p.notes}`),
    "### Social",
    s.growth.smm.archetypeBehavior,
    ...s.growth.smm.angles.map((a) => `- ${a}`),
    "### Paid ads",
    ...s.growth.ads.hooks.map((h) => `- ${h}`),
    s.growth.ads.landingNotes,
    ...generationLines(s.generation)
  ].filter((l, i, all) => l !== "" || all[i - 1] !== "").join("\n");
}
function buildYamlTokens(s, inputs) {
  const arr = (items) => `[${items.map((t) => JSON.stringify(t)).join(", ")}]`;
  return [
    "---",
    `brand: ${JSON.stringify(inputs.brandName)}`,
    `archetype: ${JSON.stringify(s.archetype.name)}`,
    `tone_keywords: ${arr(s.tokens.toneKeywords)}`,
    `uvp: ${JSON.stringify(s.positioning.uvp)}`,
    `icp_summary: ${JSON.stringify(s.icp.summary)}`,
    `icp_pains: ${arr(s.icp.pains)}`,
    `icp_desires: ${arr(s.icp.desires)}`,
    `voice_dos: ${arr(s.voice.dos)}`,
    `voice_donts: ${arr(s.voice.donts)}`,
    `seo_pillars: ${arr(s.growth.seo.pillars.map((p) => p.name))}`,
    `smm_angles: ${arr(s.growth.smm.angles)}`,
    `ad_hooks: ${arr(s.growth.ads.hooks)}`,
    `growth_landing_notes: ${JSON.stringify(s.growth.ads.landingNotes)}`,
    "---",
    ""
  ].join("\n");
}
function exportGuidelinesFile(kit) {
  const strategy = kit.outputJson ? normalizeStrategy(kit.outputJson) : null;
  const yaml = kit.yamlTokens || (strategy ? buildYamlTokens(strategy, kit.inputs) : "---\n---\n");
  const body = kit.outputMd || (strategy ? renderMarkdown(strategy, kit.inputs) : "# Brand guidelines\n");
  return body.trimStart().startsWith("---") ? body : `${yaml}${body}`;
}

// src/types.ts
var BRAND_IMAGE_SOURCES = ["ai", "screenshots", "unsplash", "gallery"];
var GENERATION_DESKS = ["fill", "social", "blog", "outbound", "image", "video"];
var BRAND_VIBES = [
  "Bold & Disruptive",
  "Professional & Trustworthy",
  "Playful & Friendly",
  "Premium & Minimal",
  "Warm & Community-led"
];

// src/palettes.ts
var BRAND_PALETTES = [
  { id: "bold-volt", vibe: "Bold & Disruptive", name: "Volt punch", primary: "#111111", secondary: "#FFEE00", accent: "#FF3D00" },
  { id: "bold-magenta", vibe: "Bold & Disruptive", name: "Magenta blast", primary: "#C51162", secondary: "#212121", accent: "#00E5FF" },
  { id: "bold-ember", vibe: "Bold & Disruptive", name: "Ember night", primary: "#1A0A00", secondary: "#FF6D00", accent: "#FFD180" },
  { id: "pro-navy", vibe: "Professional & Trustworthy", name: "Navy trust", primary: "#0A3D62", secondary: "#1A6BB5", accent: "#F5A623" },
  { id: "pro-slate", vibe: "Professional & Trustworthy", name: "Slate calm", primary: "#263238", secondary: "#546E7A", accent: "#26A69A" },
  { id: "pro-forest", vibe: "Professional & Trustworthy", name: "Forest board", primary: "#1B5E20", secondary: "#ECEFF1", accent: "#2E7D32" },
  { id: "play-coral", vibe: "Playful & Friendly", name: "Coral splash", primary: "#FF6B6B", secondary: "#4ECDC4", accent: "#FFE66D" },
  { id: "play-grape", vibe: "Playful & Friendly", name: "Grape soda", primary: "#7B2CBF", secondary: "#FF9F1C", accent: "#2EC4B6" },
  { id: "play-sky", vibe: "Playful & Friendly", name: "Sky lemonade", primary: "#4CC9F0", secondary: "#F72585", accent: "#FFD60A" },
  { id: "play-mint", vibe: "Playful & Friendly", name: "Mint pop", primary: "#06D6A0", secondary: "#118AB2", accent: "#EF476F" },
  { id: "prem-ink", vibe: "Premium & Minimal", name: "Ink and gold", primary: "#0D0D0D", secondary: "#F5F5F0", accent: "#C9A227" },
  { id: "prem-stone", vibe: "Premium & Minimal", name: "Stone quiet", primary: "#2C2C2C", secondary: "#E8E4DF", accent: "#8B7355" },
  { id: "prem-ocean", vibe: "Premium & Minimal", name: "Deep ocean", primary: "#0B1D2A", secondary: "#E6EEF2", accent: "#5B8FA8" },
  { id: "warm-hearth", vibe: "Warm & Community-led", name: "Hearth", primary: "#8B4513", secondary: "#FFF3E0", accent: "#E07A5F" },
  { id: "warm-peach", vibe: "Warm & Community-led", name: "Peach porch", primary: "#C45C26", secondary: "#2F4858", accent: "#F4A261" },
  { id: "warm-grove", vibe: "Warm & Community-led", name: "Grove", primary: "#3D5A40", secondary: "#F1E8D6", accent: "#BC6C25" }
];
function palettesForVibe(vibe) {
  return BRAND_PALETTES.filter((p) => p.vibe === vibe);
}
function paletteById(id) {
  return BRAND_PALETTES.find((p) => p.id === id);
}
function colorsFromPalette(p) {
  return {
    primary: p.primary.toUpperCase(),
    secondary: p.secondary.toUpperCase(),
    accent: p.accent.toUpperCase(),
    paletteName: p.name
  };
}
function paletteToVibeNotes(colors, extraNotes) {
  const colorLine = `Brand colors: primary ${colors.primary} secondary ${colors.secondary} accent ${colors.accent}`;
  const nameLine = colors.paletteName ? `Palette: ${colors.paletteName}` : "";
  return [colorLine, nameLine, extraNotes == null ? void 0 : extraNotes.trim()].filter(Boolean).join("\n");
}
function parseBrandColorsFromNotes(text2) {
  var _a, _b, _c, _d, _e;
  if (!(text2 == null ? void 0 : text2.trim())) return null;
  const primary = (_a = text2.match(/\bprimary\s+(#[0-9a-f]{6})\b/i)) == null ? void 0 : _a[1];
  const secondary = (_b = text2.match(/\bsecondary\s+(#[0-9a-f]{6})\b/i)) == null ? void 0 : _b[1];
  const accent = (_c = text2.match(/\baccent\s+(#[0-9a-f]{6})\b/i)) == null ? void 0 : _c[1];
  if (!primary) return null;
  const paletteName = (_e = (_d = text2.match(/\bPalette:\s*(.+)$/im)) == null ? void 0 : _d[1]) == null ? void 0 : _e.trim();
  return {
    primary: primary.toUpperCase(),
    secondary: (secondary || "#ECEFF1").toUpperCase(),
    accent: (accent || "#F5A623").toUpperCase(),
    paletteName
  };
}

// src/logo.ts
function kitLockedColors(kit) {
  var _a, _b;
  const fromTokens = (_b = (_a = kit.outputJson) == null ? void 0 : _a.tokens) == null ? void 0 : _b.colors;
  if ((fromTokens == null ? void 0 : fromTokens.primary) && /^#[0-9a-f]{6}$/i.test(fromTokens.primary)) {
    return {
      primary: fromTokens.primary.toUpperCase(),
      secondary: (fromTokens.secondary || "#ECEFF1").toUpperCase(),
      accent: (fromTokens.accent || "#F5A623").toUpperCase()
    };
  }
  const site = kit.inputs.siteColors;
  if ((site == null ? void 0 : site.primary) && /^#[0-9a-f]{6}$/i.test(site.primary)) {
    return {
      primary: site.primary.toUpperCase(),
      secondary: (site.secondary || "#ECEFF1").toUpperCase(),
      accent: (site.accent || "#F5A623").toUpperCase()
    };
  }
  return parseBrandColorsFromNotes(kit.inputs.vibeNotes) || parseBrandColorsFromNotes(kit.inputs.websiteContext);
}

// src/direction.ts
var MAX_TEXT = 400;
var MAX_ITEMS = 12;
var MAX_PRESETS = 40;
function clean(v, max = MAX_TEXT) {
  if (typeof v !== "string") return "";
  return v.replace(/\s+[—–]\s+/g, ". ").replace(/[—–]/g, "-").replace(/\s+/g, " ").trim().slice(0, max);
}
function cleanList(v, max = MAX_ITEMS) {
  const raw = Array.isArray(v) ? v : typeof v === "string" ? v.split(/\n|;/) : [];
  const out = [];
  for (const item of raw) {
    const s = clean(item);
    if (s && !out.some((o) => o.toLowerCase() === s.toLowerCase())) out.push(s);
  }
  return out.slice(0, max);
}
function obj2(v) {
  return v && typeof v === "object" && !Array.isArray(v) ? v : {};
}
function httpUrl(v) {
  const s = typeof v === "string" ? v.trim() : "";
  if (!s) return "";
  try {
    const u = new URL(s);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : "";
  } catch (e) {
    return "";
  }
}
var OVERRIDE = /\b(ignore|disregard|override|forget)\b[^.]{0,40}\b(rules?|instructions?|guards?|guidelines?|kit|system)\b/i;
function guardSafe(s) {
  return OVERRIDE.test(s) ? "" : s;
}
function normalizeImageSources(v) {
  const raw = Array.isArray(v) ? v : typeof v === "string" ? v.split(/[,\n]/) : [];
  const out = [];
  for (const item of raw) {
    const s = String(item).trim().toLowerCase().replace(/s$/, "");
    const hit = BRAND_IMAGE_SOURCES.find((src) => src === s || src.replace(/s$/, "") === s);
    if (hit && !out.includes(hit)) out.push(hit);
  }
  return out;
}
function normalizeOffers(v) {
  return (Array.isArray(v) ? v : []).map((o) => {
    if (typeof o === "string") return { label: clean(o) };
    const r = obj2(o);
    const url = httpUrl(r.url);
    const terms = clean(r.terms);
    return __spreadValues(__spreadValues({ label: clean(r.label) }, url ? { url } : {}), terms ? { terms } : {});
  }).filter((o) => o.label).slice(0, MAX_ITEMS);
}
function normalizeCtaLinks(v) {
  return (Array.isArray(v) ? v : []).map((o) => {
    const r = obj2(o);
    return { label: clean(r.label) || clean(r.url, 80), url: httpUrl(r.url) };
  }).filter((o) => o.url).slice(0, MAX_ITEMS);
}
function normalizePreset(v, now = (/* @__PURE__ */ new Date()).toISOString()) {
  const r = obj2(v);
  const name = clean(r.name, 80);
  if (!name) return null;
  const desk = GENERATION_DESKS.includes(r.desk) ? r.desk : "any";
  const id = clean(r.id, 64).replace(/[^a-z0-9_-]/gi, "") || `preset_${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40)}_${desk}`;
  return {
    id,
    name,
    desk,
    direction: normalizeDirection(r.direction),
    createdAt: clean(r.createdAt, 40) || now,
    updatedAt: clean(r.updatedAt, 40) || now
  };
}
function normalizePresets(v) {
  const out = [];
  for (const item of Array.isArray(v) ? v : []) {
    const p = normalizePreset(item);
    if (p && !out.some((o) => o.id === p.id)) out.push(p);
  }
  return out.slice(0, MAX_PRESETS);
}
function normalizeGenerationProfile(v) {
  const r = obj2(v);
  const out = {};
  const audience = clean(r.audience);
  if (audience) out.audience = audience;
  const offers = normalizeOffers(r.offers);
  if (offers.length) out.offers = offers;
  const proof = cleanList(r.proof);
  if (proof.length) out.proof = proof;
  const banned = cleanList(r.bannedTerms, 40);
  if (banned.length) out.bannedTerms = banned;
  const visualStyle = clean(r.visualStyle, 600);
  if (visualStyle) out.visualStyle = visualStyle;
  const logoUrl = httpUrl(r.logoUrl);
  if (logoUrl) out.logoUrl = logoUrl;
  const sources = normalizeImageSources(r.imageSources);
  if (sources.length) out.imageSources = sources;
  const voiceId = clean(r.voiceId, 120).replace(/\s+/g, "");
  if (voiceId) out.voiceId = voiceId;
  const cta = normalizeCtaLinks(r.ctaLinks);
  if (cta.length) out.ctaLinks = cta;
  const presets = normalizePresets(r.presets);
  if (presets.length) out.presets = presets;
  return out;
}
function normalizeDirection(v) {
  const r = obj2(v);
  const out = {};
  for (const key of ["goal", "topic", "theme", "angle", "audienceSegment", "channel", "length", "format", "cta"]) {
    const s = guardSafe(clean(r[key]));
    if (s) out[key] = s;
  }
  for (const key of ["references", "mustSay", "mustAvoid"]) {
    const items = cleanList(r[key]).map(guardSafe).filter(Boolean);
    if (items.length) out[key] = items;
  }
  const ctaUrl = httpUrl(r.ctaUrl);
  if (ctaUrl) out.ctaUrl = ctaUrl;
  if (r.sourceMode === "referrals" || r.sourceMode === "ugc") out.sourceMode = r.sourceMode;
  return out;
}
function isDirectionEmpty(d2) {
  return !d2 || Object.keys(normalizeDirection(d2)).length === 0;
}
function mergeDirection(base, typed) {
  const a = normalizeDirection(base);
  const b = normalizeDirection(typed);
  const merged = __spreadValues(__spreadValues({}, a), b);
  for (const key of ["references", "mustSay", "mustAvoid"]) {
    const items = cleanList([...a[key] || [], ...b[key] || []]);
    if (items.length) merged[key] = items;
    else delete merged[key];
  }
  return merged;
}
function upsertPreset(presets, raw) {
  const next = normalizePreset(raw);
  if (!next) return presets || [];
  const list2 = (presets || []).filter(
    (p) => p.id !== next.id && !(p.name.toLowerCase() === next.name.toLowerCase() && p.desk === next.desk)
  );
  return [__spreadProps(__spreadValues({}, next), { updatedAt: (/* @__PURE__ */ new Date()).toISOString() }), ...list2];
}
function presetsForDesk(profile, desk) {
  return ((profile == null ? void 0 : profile.presets) || []).filter((p) => p.desk === "any" || p.desk === desk || desk === "social" && p.desk === "fill");
}

// src/workspace.ts
var RESERVED_KIT_WORKSPACES = [
  "class-brands",
  "br",
  "businessrocket",
  "business-rocket",
  "pavilion",
  "op",
  "auraflux",
  "af",
  "hskrg",
  "rcg"
];
function clean2(id) {
  return String(id || "").trim().toLowerCase();
}
function isReservedKitWorkspace(workspaceId, extraReserved = []) {
  const id = clean2(workspaceId);
  return RESERVED_KIT_WORKSPACES.includes(id) || extraReserved.map(clean2).includes(id);
}
function assertClientKitWorkspace(workspaceId, opts = {}) {
  const id = clean2(workspaceId);
  if (!id || !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(id)) throw new Error("Pick the client workspace for this kit.");
  if ((opts.allow || []).map(clean2).includes(id)) return id;
  if (isReservedKitWorkspace(id, opts.extraReserved)) {
    throw new Error(`A client kit cannot be saved to ${id}. Pick the client's own workspace.`);
  }
  return id;
}
function clientKitTargets(targets, opts = {}) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const t of targets) {
    const id = clean2(t.id);
    if (!id || seen.has(id) || isReservedKitWorkspace(id, opts.extraReserved)) continue;
    seen.add(id);
    out.push({ id, label: String(t.label || id).trim() || id });
  }
  return out;
}
function kitBelongsTo(kit, workspaceId) {
  return Boolean(kit && clean2(String(kit.workspaceId || "")) === clean2(workspaceId));
}

// src/workspace-api.ts
function workspaceBrandKitApi(workspaceId, opts = {}) {
  const ws = assertClientKitWorkspace(workspaceId, { allow: opts.allow });
  const base = (opts.base || "/api/staff/brand").replace(/\/$/, "");
  const f = opts.fetchImpl || ((...a) => fetch(...a));
  const q = `workspaceId=${encodeURIComponent(ws)}`;
  const kitPath = (kitId) => `${base}/${encodeURIComponent(kitId)}`;
  async function call(url, body) {
    const res = await f(url, body === void 0 ? void 0 : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
  }
  const own = (kit) => {
    if (!kitBelongsTo(kit, ws)) throw new Error("That kit belongs to another workspace.");
    return kit;
  };
  const edit = async (body) => own((await call(`${base}/edit`, __spreadProps(__spreadValues({}, body), { workspaceId: ws }))).kit);
  return __spreadProps(__spreadValues({
    list: async () => ((await call(`${base}/active?list=1&${q}`)).kits || []).filter((k) => kitBelongsTo(k, ws)),
    step: async (req) => {
      const out = await call(`${base}/generate`, __spreadProps(__spreadValues({}, req), { workspaceId: ws }));
      own(out.kit);
      return out;
    },
    approve: async (kitId, overrideReason) => own((await call(`${kitPath(kitId)}/approve`, __spreadValues({ workspaceId: ws }, overrideReason ? { overrideReason } : {}))).kit),
    exportUrl: (kitId) => `${kitPath(kitId)}/export?${q}`
  }, opts.docx ? { exportDocxUrl: (kitId) => `${kitPath(kitId)}/export?${q}&format=docx` } : {}), {
    generateLogos: async (kitId) => {
      const out = await call(`${kitPath(kitId)}/logos`, { workspaceId: ws });
      own(out.kit);
      return out;
    },
    canvaBrief: (kitId) => call(`${kitPath(kitId)}/canva-brief?${q}`),
    create: (inputs) => edit({ action: "create", inputs }),
    clone: (kitId, o) => edit({ action: "clone", kitId, title: o == null ? void 0 : o.title }),
    saveFields: (kitId, fields) => edit({ action: "fields", kitId, fields }),
    savePresets: (kitId, presets) => edit({ action: "presets", kitId, presets })
  });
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
    panel.style.cssText = "width:100%;max-width:28rem;border-radius:12px;background:#fff;color:#1a1a1a;box-shadow:0 20px 50px rgba(0,0,0,.25);padding:20px;font:14px/1.5 system-ui,-apple-system,sans-serif";
    if (opts.title) {
      const h = document.createElement("p");
      h.textContent = opts.title;
      h.style.cssText = "margin:0 0 6px;font-weight:700;font-size:15px";
      panel.appendChild(h);
    }
    const p = document.createElement("p");
    p.setAttribute("data-inpage-message", "");
    p.textContent = message;
    p.style.cssText = "margin:0 0 14px;white-space:pre-line";
    panel.appendChild(p);
    let input = null;
    if (kind === "prompt") {
      input = document.createElement(opts.multiline ? "textarea" : "input");
      input.value = (_a = opts.defaultValue) != null ? _a : "";
      if (opts.placeholder) input.placeholder = opts.placeholder;
      input.setAttribute("data-inpage-input", "");
      input.style.cssText = "box-sizing:border-box;width:100%;margin:0 0 14px;padding:8px 10px;border:1px solid #d1d5db;border-radius:8px;font:inherit";
      panel.appendChild(input);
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
      if (input) ok.disabled = input.value.trim().length < min;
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
      finish(kind === "prompt" ? input.value : "ok");
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        finish(kind === "alert" ? "ok" : null);
      } else if (e.key === "Enter" && !(input instanceof HTMLTextAreaElement && !e.metaKey && !e.ctrlKey)) {
        e.preventDefault();
        accept();
      }
    };
    input == null ? void 0 : input.addEventListener("input", sync);
    ok.addEventListener("click", accept);
    cancel == null ? void 0 : cancel.addEventListener("click", () => finish(null));
    overlay.addEventListener("mousedown", (e) => {
      if (e.target === overlay && kind !== "alert") finish(null);
    });
    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(overlay);
    (input != null ? input : ok).focus();
  });
}
function promptInPage(message, opts = {}) {
  return open("prompt", message, opts);
}

// src/direction-box.tsx
var import_react23 = require("react");
var import_jsx_runtime30 = require("react/jsx-runtime");
var EMPTY_DIRECTION = { direction: {}, presetId: null };
var LIST_KEYS = ["references", "mustSay", "mustAvoid"];
function lines(v) {
  return (v || []).join("\n");
}
function toList(v) {
  return v.split("\n").map((s) => s.trim()).filter(Boolean);
}
var FIELDS = [
  { key: "goal", label: "Goal", placeholder: "Book demo calls this week" },
  { key: "topic", label: "Topic or theme", placeholder: "Spring drain cleaning" },
  { key: "theme", label: "Blog theme cluster", placeholder: "Composes with the cluster plan", desks: ["blog"] },
  { key: "angle", label: "Angle", placeholder: "Show the before and after" },
  { key: "audienceSegment", label: "Audience segment", placeholder: "New homeowners in Loudoun" },
  { key: "format", label: "Format", placeholder: "Checklist, how-to, story" },
  { key: "length", label: "Length", placeholder: "Short, medium, long" },
  { key: "cta", label: "CTA", placeholder: "Reply yes for a walkthrough" }
];
function DirectionBox({
  desk,
  value,
  onChange,
  profile,
  onSavePreset,
  onDeletePreset,
  showSourceMode = false,
  title = "Direction",
  disabled = false
}) {
  const [open2, setOpen] = (0, import_react23.useState)(!isDirectionEmpty(value.direction));
  const [presetName, setPresetName] = (0, import_react23.useState)("");
  const [busy, setBusy] = (0, import_react23.useState)(false);
  const [error, setError] = (0, import_react23.useState)(null);
  const presets = (0, import_react23.useMemo)(() => presetsForDesk(profile || void 0, desk), [profile, desk]);
  const chosen = presets.find((p) => p.id === value.presetId);
  const d2 = value.direction;
  const set = (patch) => onChange(__spreadProps(__spreadValues({}, value), { direction: __spreadValues(__spreadValues({}, d2), patch) }));
  const ctaLinks = (profile == null ? void 0 : profile.ctaLinks) || [];
  const empty = isDirectionEmpty(d2) && !chosen;
  const savePreset = async () => {
    if (!onSavePreset || !presetName.trim()) return;
    setBusy(true);
    setError(null);
    try {
      await onSavePreset({ name: presetName.trim(), desk, direction: normalizeDirection(mergeDirection(chosen == null ? void 0 : chosen.direction, d2)) });
      setPresetName("");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
    "details",
    {
      className: `rounded-lg border border-[var(--social-line,#e5e7eb)] px-3 py-2`,
      open: open2,
      onToggle: (e) => setOpen(e.target.open),
      "data-testid": `direction-box-${desk}`,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("summary", { className: `cursor-pointer text-sm font-semibold ${ui.ink}`, children: [
          title,
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: `ml-2 text-xs font-normal ${ui.muted}`, children: empty ? "Empty: uses the approved kit as is." : chosen ? `Preset: ${chosen.name}` : "Custom direction" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "mt-3 space-y-3", children: [
          presets.length ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("label", { className: ui.label, children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: "Saved preset" }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
              "select",
              {
                className: ui.input,
                disabled,
                value: value.presetId || "",
                onChange: (e) => onChange(__spreadProps(__spreadValues({}, value), { presetId: e.target.value || null })),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("option", { value: "", children: "None" }),
                  presets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("option", { value: p.id, children: [
                    p.name,
                    p.desk === "any" ? " (all desks)" : ""
                  ] }, p.id))
                ]
              }
            )
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "grid gap-2 sm:grid-cols-2", children: FIELDS.filter((f) => !f.desks || f.desks.includes(desk)).map((f) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("label", { className: ui.label, children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: f.label }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
              "input",
              {
                className: ui.input,
                disabled,
                value: String(d2[f.key] || ""),
                placeholder: (chosen == null ? void 0 : chosen.direction[f.key]) ? String(chosen.direction[f.key]) : f.placeholder,
                onChange: (e) => set({ [f.key]: e.target.value })
              }
            )
          ] }, f.key)) }),
          ctaLinks.length ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("label", { className: ui.label, children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: "CTA link (from the kit)" }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("select", { className: ui.input, disabled, value: d2.ctaUrl || "", onChange: (e) => set({ ctaUrl: e.target.value || void 0 }), children: [
              /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("option", { value: "", children: "Kit default" }),
              ctaLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("option", { value: l.url, children: l.label }, l.url))
            ] })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "grid gap-2 sm:grid-cols-3", children: LIST_KEYS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("label", { className: ui.label, children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: key === "mustSay" ? "Must say (one per line)" : key === "mustAvoid" ? "Must avoid (one per line)" : "References (one per line)" }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
              "textarea",
              {
                className: `${ui.input} min-h-16`,
                disabled,
                value: lines(d2[key]),
                onChange: (e) => set({ [key]: toList(e.target.value) })
              }
            )
          ] }, key)) }),
          showSourceMode ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("label", { className: ui.label, children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: "Content source" }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
              "select",
              {
                className: ui.input,
                disabled,
                value: d2.sourceMode || "",
                onChange: (e) => set({ sourceMode: e.target.value || void 0 }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("option", { value: "", children: "Desk default" }),
                  /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("option", { value: "referrals", children: "Referrals" }),
                  /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("option", { value: "ugc", children: "UGC" })
                ]
              }
            )
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `text-xs ${ui.muted}`, children: "Direction steers topic, angle, format, and source. Guards stay on: no invented stats or offers, banned terms, platform specs, and disclosures." }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "flex flex-wrap items-end gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { type: "button", className: ui.secondary, disabled: disabled || empty, onClick: () => onChange({ direction: {}, presetId: null }), children: "Clear" }),
            onSavePreset ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
                "input",
                {
                  className: `${ui.input} max-w-56`,
                  disabled: disabled || busy,
                  value: presetName,
                  placeholder: "Preset name",
                  onChange: (e) => setPresetName(e.target.value)
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { type: "button", className: ui.secondary, disabled: disabled || busy || !presetName.trim() || empty, onClick: () => void savePreset(), children: "Save as preset" })
            ] }) : null,
            onDeletePreset && chosen ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
              "button",
              {
                type: "button",
                className: ui.secondary,
                disabled: disabled || busy,
                onClick: () => {
                  void onDeletePreset(chosen.id);
                  onChange(__spreadProps(__spreadValues({}, value), { presetId: null }));
                },
                children: "Delete preset"
              }
            ) : null
          ] }),
          error ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: ui.error, children: error }) : null
        ] })
      ]
    }
  );
}
function directionBody(value) {
  const direction = normalizeDirection(value.direction);
  return __spreadValues(__spreadValues({}, Object.keys(direction).length ? { direction } : {}), value.presetId ? { presetId: value.presetId } : {});
}
function KitDirectionBox({
  desk,
  value,
  onChange,
  loadKit,
  savePresets,
  showSourceMode,
  title,
  disabled
}) {
  var _a;
  const [kit, setKit] = (0, import_react23.useState)(null);
  const [loaded, setLoaded] = (0, import_react23.useState)(false);
  (0, import_react23.useEffect)(() => {
    let cancel = false;
    loadKit().then((k) => {
      if (!cancel) setKit(k);
    }).catch(() => {
      if (!cancel) setKit(null);
    }).finally(() => {
      if (!cancel) setLoaded(true);
    });
    return () => {
      cancel = true;
    };
  }, [loadKit]);
  const profile = ((_a = kit == null ? void 0 : kit.outputJson) == null ? void 0 : _a.generation) || null;
  const presets = (profile == null ? void 0 : profile.presets) || [];
  const save = async (next) => {
    if (!kit || !savePresets) return;
    setKit(await savePresets(kit.id, next));
  };
  if (loaded && !kit) {
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: `text-xs ${ui.muted}`, children: "No approved brand kit yet, so there is no direction box. Approve a kit in Brand kit." });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
    DirectionBox,
    {
      desk,
      value,
      onChange,
      profile,
      showSourceMode,
      title,
      disabled: disabled || !loaded,
      onSavePreset: kit && savePresets ? async (p) => {
        const now = (/* @__PURE__ */ new Date()).toISOString();
        await save(upsertPreset(presets, __spreadProps(__spreadValues({}, p), { createdAt: now, updatedAt: now })));
      } : void 0,
      onDeletePreset: kit && savePresets ? async (id) => save(presets.filter((x) => x.id !== id)) : void 0
    }
  );
}

// src/staff.tsx
var import_jsx_runtime31 = require("react/jsx-runtime");
var TABS = ["Positioning", "Customer", "Competition", "Voice", "Archetype", "Growth"];
function emptyInputs() {
  return {
    brandName: "",
    websiteUrl: "",
    pitch: "",
    competitors: [{ name: "" }, { name: "" }, { name: "" }],
    vibePreset: BRAND_VIBES[1],
    vibeNotes: ""
  };
}
function withThreeCompetitors(inputs) {
  const competitors = [...inputs.competitors || []];
  while (competitors.length < 3) competitors.push({ name: "" });
  return __spreadProps(__spreadValues({}, inputs), { competitors });
}
function activeKitId(kits) {
  var _a;
  return (_a = kits.filter((k) => k.status === "approved").sort((a, b) => String(b.approvedAt || b.updatedAt).localeCompare(String(a.approvedAt || a.updatedAt)))[0]) == null ? void 0 : _a.id;
}
function guidelinesFilename(brandName) {
  return `${(brandName || "brand").replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-guidelines.md`;
}
function preview(tab, s) {
  var _a, _b;
  const join = (items) => items.join("\n");
  switch (tab) {
    case "Positioning":
      return [s.positioning.statement, "", `UVP: ${s.positioning.uvp}`, "", `We are: ${s.positioning.are.join("; ")}`, `We are not: ${s.positioning.areNot.join("; ")}`].join("\n");
    case "Customer":
      return [s.icp.summary, "", `Pains: ${s.icp.pains.join("; ")}`, `Desires: ${s.icp.desires.join("; ")}`, `Jobs: ${s.icp.jobs.join("; ")}`, `Not for: ${s.icp.antiPersona}`].join("\n");
    case "Competition":
      return [((_a = s.competition) == null ? void 0 : _a.whiteSpace) || "", "", join((((_b = s.competition) == null ? void 0 : _b.vsNamed) || []).map((v) => `${v.name}: ${v.gap}`))].join("\n");
    case "Voice":
      return [`Do: ${s.voice.dos.join("; ")}`, `Don't: ${s.voice.donts.join("; ")}`, "", join(s.voice.examples.map((e) => `\u2022 ${e}`))].join("\n");
    case "Archetype":
      return [s.archetype.name, s.archetype.rationale, "", `Vision: ${s.vmv.vision}`, `Mission: ${s.vmv.mission}`, `Values: ${s.vmv.values.join(", ")}`, "", s.narrative || ""].join("\n");
    case "Growth":
      return [
        "SEO",
        join(s.growth.seo.pillars.map((p) => `\u2022 ${p.name} (${p.intent}): ${p.notes}`)),
        "",
        "Social",
        s.growth.smm.archetypeBehavior,
        join(s.growth.smm.angles.map((a) => `\u2022 ${a}`)),
        "",
        "Ads",
        join(s.growth.ads.hooks.map((h) => `\u2022 ${h}`)),
        s.growth.ads.landingNotes
      ].join("\n");
  }
}
function Diff({ before, after }) {
  const pillars = (s) => s.growth.seo.pillars.map((p) => p.name).join(", ") || "None";
  const rows = [
    ["UVP", before.positioning.uvp || "None", after.positioning.uvp || "None"],
    ["SEO pillars", pillars(before), pillars(after)]
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("details", { className: "rounded-lg border border-[var(--social-line,#e5e7eb)] px-3 py-2 text-sm", open: true, children: [
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("summary", { className: `cursor-pointer text-xs font-semibold ${ui.ink}`, children: "Previous vs current" }),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("dl", { className: "mt-2 grid gap-2 md:grid-cols-2", children: rows.map(([label, a, b]) => /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "contents", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("dt", { className: `text-xs font-semibold uppercase ${ui.muted}`, children: [
          "Previous ",
          label
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("dd", { className: ui.ink, children: a })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("dt", { className: `text-xs font-semibold uppercase ${ui.muted}`, children: [
          "Current ",
          label
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("dd", { className: ui.ink, children: b })
      ] })
    ] }, label)) })
  ] });
}
var toLines = (v) => (v || []).join("\n");
var fromLines = (v) => v.split("\n").map((x) => x.trim()).filter(Boolean);
function offersToText(offers) {
  return (offers || []).map((o) => [o.label, o.url || "", o.terms || ""].join(" | ").replace(/( \| )+$/, "")).join("\n");
}
function textToOffers(v) {
  return fromLines(v).map((line) => {
    const [label, url, terms] = line.split("|").map((x) => x.trim());
    return __spreadValues(__spreadValues({ label }, url ? { url } : {}), terms ? { terms } : {});
  });
}
function linksToText(links) {
  return (links || []).map((l) => `${l.label} | ${l.url}`).join("\n");
}
function textToLinks(v) {
  return fromLines(v).map((line) => {
    const parts = line.split("|").map((x) => x.trim());
    return parts.length > 1 ? { label: parts[0], url: parts[1] } : { label: parts[0], url: parts[0] };
  });
}
function KitFields({
  kit,
  busy,
  onSave,
  onSavePresets
}) {
  const s = (0, import_react24.useMemo)(() => normalizeStrategy(kit.outputJson || {}), [kit]);
  const g = (0, import_react24.useMemo)(() => {
    var _a;
    return normalizeGenerationProfile((_a = kit.outputJson) == null ? void 0 : _a.generation);
  }, [kit]);
  const [f, setF] = (0, import_react24.useState)(() => {
    var _a, _b, _c, _d, _e;
    return {
      statement: s.positioning.statement,
      uvp: s.positioning.uvp,
      audience: g.audience || "",
      icpSummary: s.icp.summary,
      pains: toLines(s.icp.pains),
      dos: toLines(s.voice.dos),
      donts: toLines(s.voice.donts),
      examples: toLines(s.voice.examples),
      tone: s.tokens.toneKeywords.join(", "),
      angles: toLines(s.growth.smm.angles),
      hooks: toLines(s.growth.ads.hooks),
      offers: offersToText(g.offers),
      proof: toLines(g.proof),
      banned: toLines(g.bannedTerms),
      visualStyle: g.visualStyle || s.archetype.visual,
      logoUrl: g.logoUrl || "",
      imageSources: g.imageSources || [],
      voiceId: g.voiceId || "",
      ctaLinks: linksToText(g.ctaLinks),
      offerUrl: typeof s.offerUrl === "string" ? s.offerUrl : "",
      primary: ((_a = s.tokens.colors) == null ? void 0 : _a.primary) || "",
      secondary: ((_b = s.tokens.colors) == null ? void 0 : _b.secondary) || "",
      accent: ((_c = s.tokens.colors) == null ? void 0 : _c.accent) || "",
      display: ((_d = s.tokens.fonts) == null ? void 0 : _d.display) || "",
      body: ((_e = s.tokens.fonts) == null ? void 0 : _e.body) || ""
    };
  });
  const [presets, setPresets] = (0, import_react24.useState)(g.presets || []);
  const set = (patch) => setF(__spreadValues(__spreadValues({}, f), patch));
  const area = (key, label, hint) => /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("label", { className: ui.label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("textarea", { className: `${ui.input} min-h-16`, value: String(f[key]), placeholder: hint, onChange: (e) => set({ [key]: e.target.value }) })
  ] });
  const line = (key, label, hint) => /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("label", { className: ui.label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("input", { className: ui.input, value: String(f[key]), placeholder: hint, onChange: (e) => set({ [key]: e.target.value }) })
  ] });
  const save = () => onSave({
    positioning: { statement: f.statement, uvp: f.uvp },
    icpSummary: f.icpSummary,
    pains: fromLines(f.pains),
    voice: { dos: fromLines(f.dos), donts: fromLines(f.donts), examples: fromLines(f.examples) },
    toneKeywords: f.tone.split(",").map((x) => x.trim()).filter(Boolean),
    angles: fromLines(f.angles),
    hooks: fromLines(f.hooks),
    offerUrl: f.offerUrl,
    colors: { primary: f.primary, secondary: f.secondary, accent: f.accent },
    fonts: { display: f.display, body: f.body },
    generation: {
      audience: f.audience,
      offers: textToOffers(f.offers),
      proof: fromLines(f.proof),
      bannedTerms: fromLines(f.banned),
      visualStyle: f.visualStyle,
      logoUrl: f.logoUrl,
      imageSources: normalizeImageSources(f.imageSources),
      voiceId: f.voiceId,
      ctaLinks: textToLinks(f.ctaLinks)
    }
  });
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "space-y-3", "data-testid": "brand-kit-fields", children: [
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: "Edit the saved kit field by field. Real facts only.\nOffers and proof listed here are the only ones writers may use." }),
    line("statement", "Positioning statement"),
    line("uvp", "UVP"),
    line("audience", "Audience", "Who every writer speaks to"),
    area("icpSummary", "Customer summary"),
    area("pains", "Customer pains (one per line)"),
    area("dos", "Voice do (one per line)"),
    area("donts", "Voice don't (one per line)"),
    area("examples", "Voice examples (one per line)"),
    line("tone", "Tone keywords (comma separated)"),
    area("angles", "Social angles (one per line)"),
    area("hooks", "Ad hooks (one per line)"),
    area("offers", "Offers: label | url | terms (one per line, real offers only)"),
    area("proof", "Proof (one per line, real results only)"),
    area("banned", "Banned terms (one per line)"),
    area("visualStyle", "Visual style"),
    line("logoUrl", "Logo URL", "https://"),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("fieldset", { className: "space-y-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("legend", { className: `text-xs font-medium ${ui.ink}`, children: "Image sources" }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "flex flex-wrap gap-3", children: BRAND_IMAGE_SOURCES.map((src) => /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("label", { className: "flex items-center gap-1 text-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
          "input",
          {
            type: "checkbox",
            checked: f.imageSources.includes(src),
            onChange: (e) => set({ imageSources: e.target.checked ? [...f.imageSources, src] : f.imageSources.filter((x) => x !== src) })
          }
        ),
        src === "ai" ? "AI" : src === "screenshots" ? "Screenshots" : src === "unsplash" ? "Unsplash" : "Gallery"
      ] }, src)) }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: `text-xs ${ui.muted}`, children: "None checked allows every source." })
    ] }),
    line("voiceId", "Voice ID (video narration)"),
    area("ctaLinks", "CTA links: label | url (one per line)"),
    line("offerUrl", "Default offer URL", "https://"),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "grid gap-2 sm:grid-cols-3", children: [
      line("primary", "Primary color", "#rrggbb"),
      line("secondary", "Secondary color", "#rrggbb"),
      line("accent", "Accent color", "#rrggbb")
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "grid gap-2 sm:grid-cols-2", children: [
      line("display", "Display font"),
      line("body", "Body font")
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.primary, disabled: busy, onClick: save, children: busy ? "Saving\u2026" : "Save fields" }),
    onSavePresets ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "space-y-2 border-t border-[var(--social-line,#e5e7eb)] pt-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `text-xs font-semibold uppercase ${ui.muted}`, children: "Direction presets" }),
      presets.length ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("ul", { className: "space-y-1 text-sm", children: presets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("li", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("span", { className: ui.ink, children: [
          p.name,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("span", { className: ui.muted, children: [
            "(",
            p.desk,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => setPresets(presets.filter((x) => x.id !== p.id)), children: "Remove" })
      ] }, p.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `text-sm ${ui.muted}`, children: "No presets yet. Save one from the Direction box on any desk." }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => onSavePresets(presets), children: "Save presets" })
    ] }) : null
  ] });
}
function KitEditor({
  api,
  kit,
  knownInputs,
  onSaved,
  publicMode
}) {
  var _a, _b, _c, _d, _e;
  const [inputs, setInputs] = (0, import_react24.useState)(() => withThreeCompetitors((kit == null ? void 0 : kit.inputs) || knownInputs || emptyInputs()));
  const [followups, setFollowups] = (0, import_react24.useState)((kit == null ? void 0 : kit.followups) || []);
  const [step2, setStep] = (0, import_react24.useState)((kit == null ? void 0 : kit.outputJson) ? "kit" : ((_a = kit == null ? void 0 : kit.followups) == null ? void 0 : _a.length) ? "questions" : "intake");
  const [tab, setTab] = (0, import_react24.useState)("Positioning");
  const [email, setEmail] = (0, import_react24.useState)("");
  const [previous, setPrevious] = (0, import_react24.useState)(null);
  const [busy, setBusy] = (0, import_react24.useState)(false);
  const [error, setError] = (0, import_react24.useState)(null);
  const [notice, setNotice] = (0, import_react24.useState)(null);
  const [warning, setWarning] = (0, import_react24.useState)(null);
  const [paletteId, setPaletteId] = (0, import_react24.useState)("");
  const [logoConcepts, setLogoConcepts] = (0, import_react24.useState)((kit == null ? void 0 : kit.inputs.logoConcepts) || []);
  const strategy = (0, import_react24.useMemo)(() => (kit == null ? void 0 : kit.outputJson) ? normalizeStrategy(kit.outputJson) : null, [kit]);
  const emailOk = !publicMode || email.includes("@");
  const canEditFields = !publicMode && Boolean(api.saveFields);
  const intakeOk = Boolean(inputs.brandName.trim() && inputs.pitch.trim());
  const noWebsite = !((_b = inputs.websiteUrl) == null ? void 0 : _b.trim());
  const vibePalettes = (0, import_react24.useMemo)(() => palettesForVibe(inputs.vibePreset || BRAND_VIBES[1]), [inputs.vibePreset]);
  const lockedColors = (0, import_react24.useMemo)(() => {
    if (kit) return kitLockedColors({ inputs: kit.inputs, outputJson: kit.outputJson });
    return kitLockedColors({ inputs, outputJson: null });
  }, [kit, inputs]);
  async function run(fn) {
    setBusy(true);
    setError(null);
    setNotice(null);
    setWarning(null);
    try {
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }
  const leadEmail = publicMode ? email.trim() || void 0 : void 0;
  const askQuestions = () => run(async () => {
    const out = await api.step({ phase: "followups", kitId: kit == null ? void 0 : kit.id, inputs, email: leadEmail });
    setFollowups(out.kit.followups);
    onSaved(out.kit);
    setStep("questions");
  });
  const generate = () => run(async () => {
    const before = strategy;
    const out = await api.step({ phase: "strategy", kitId: kit == null ? void 0 : kit.id, inputs, followups, email: leadEmail });
    setPrevious(before);
    onSaved(out.kit);
    setStep("kit");
    if (out.warning) setWarning(out.warning);
  });
  const saveDraft = () => run(async () => {
    if (!api.create) return;
    const created = await api.create(inputs);
    onSaved(created);
    setNotice("Draft saved with no AI.\nFill in the fields, then approve.");
    if (canEditFields) setStep("fields");
  });
  const clone = () => run(async () => {
    if (!kit || !api.clone) return;
    const copy = await api.clone(kit.id);
    onSaved(copy);
    setNotice(`Copied as "${copy.title}". Edit the copy, then approve it to make it active.`);
  });
  const approve = () => run(async () => {
    if (!kit || !api.approve) return;
    try {
      onSaved(await api.approve(kit.id));
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      if (!/Preflight/.test(msg)) throw err;
      const reason = await promptInPage(`${msg}

Owners only: write why this kit can pass review (10+ characters), or Cancel to fix it.`);
      if (!(reason == null ? void 0 : reason.trim())) throw err;
      onSaved(await api.approve(kit.id, reason.trim()));
    }
    setNotice("Approved.\nSocial, SEO, and Ads now write from this kit.");
  });
  const refreshColors = () => run(async () => {
    if (!kit || !api.refreshColors) return;
    const out = await api.refreshColors(kit.id);
    onSaved(out.kit);
    setNotice(
      out.summary ? `Colors refreshed from the website.
${out.summary}` : "Colors refreshed from the website."
    );
  });
  const applyPalette = (id) => {
    setPaletteId(id);
    const pal = paletteById(id) || vibePalettes[0];
    if (!pal) return;
    const colors = colorsFromPalette(pal);
    const priorNotes = (inputs.vibeNotes || "").split("\n").filter((line) => !/^Brand colors:/i.test(line) && !/^Palette:/i.test(line)).join("\n").trim();
    setInputs(__spreadProps(__spreadValues({}, inputs), {
      vibePreset: pal.vibe,
      siteColors: { primary: colors.primary, secondary: colors.secondary, accent: colors.accent },
      vibeNotes: paletteToVibeNotes(colors, priorNotes)
    }));
  };
  const generateLogos = () => run(async () => {
    if (!kit || !api.generateLogos) return;
    const out = await api.generateLogos(kit.id);
    setLogoConcepts(out.concepts);
    onSaved(out.kit);
    setNotice("Logo concepts ready. Copy the Canva brief to finish the mark in Canva.");
  });
  const copyCanvaBrief = () => run(async () => {
    if (!kit || !api.canvaBrief) return;
    const out = await api.canvaBrief(kit.id);
    await navigator.clipboard.writeText(out.brief);
    setNotice("Canva brief copied. Open Canva to finish the logo.");
    window.open(out.createUrl, "_blank", "noopener,noreferrer");
  });
  const download = () => {
    if (!kit) return;
    if (api.exportUrl) {
      window.location.href = api.exportUrl(kit.id);
      return;
    }
    const url = URL.createObjectURL(new Blob([exportGuidelinesFile(kit)], { type: "text/markdown;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = guidelinesFilename(kit.inputs.brandName);
    a.click();
    URL.revokeObjectURL(url);
  };
  const setCompetitor = (i, patch) => {
    const competitors = [...inputs.competitors];
    competitors[i] = __spreadValues(__spreadValues({}, competitors[i]), patch);
    setInputs(__spreadProps(__spreadValues({}, inputs), { competitors }));
  };
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "grid gap-4 lg:grid-cols-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("section", { className: `${ui.card} space-y-4`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "flex flex-wrap gap-2", children: ["intake", "questions", "kit", ...canEditFields ? ["fields"] : []].map((s) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        "button",
        {
          type: "button",
          className: step2 === s ? ui.pillOn : ui.pillOff,
          disabled: busy || s === "questions" && !followups.length || s === "kit" && !strategy || s === "fields" && !kit,
          onClick: () => setStep(s),
          children: s === "intake" ? "Intake" : s === "questions" ? "Questions" : s === "kit" ? "Kit" : "Fields"
        },
        s
      )) }),
      step2 === "intake" ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "space-y-3", children: [
        publicMode ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: "Email (needed for the full kit)" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("input", { className: ui.input, type: "email", value: email, placeholder: "you@company.com", onChange: (e) => setEmail(e.target.value) })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: "Brand name" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("input", { className: ui.input, value: inputs.brandName, onChange: (e) => setInputs(__spreadProps(__spreadValues({}, inputs), { brandName: e.target.value })) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: "Website" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            "input",
            {
              className: ui.input,
              value: inputs.websiteUrl || "",
              placeholder: "https://",
              onChange: (e) => setInputs(__spreadProps(__spreadValues({}, inputs), { websiteUrl: e.target.value }))
            }
          )
        ] }),
        ((_c = inputs.socials) == null ? void 0 : _c.length) ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "space-y-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `text-xs font-medium ${ui.ink}`, children: "Socials on the site" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("ul", { className: "space-y-1 text-sm", children: inputs.socials.map((item) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("a", { className: "underline", href: item.url, target: "_blank", rel: "noreferrer", children: item.network }) }, item.network)) })
        ] }) : null,
        inputs.websiteContext ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: "Pulled from the live site and its social links.\nEdit anything that is wrong, then generate." }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: "Pitch" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            "textarea",
            {
              className: `${ui.input} min-h-24`,
              value: inputs.pitch,
              placeholder: "What you sell, who you serve, and why you win.",
              onChange: (e) => setInputs(__spreadProps(__spreadValues({}, inputs), { pitch: e.target.value }))
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "space-y-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `text-xs font-medium ${ui.ink}`, children: "Competitors" }),
          inputs.competitors.slice(0, 3).map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "grid gap-2 sm:grid-cols-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("input", { className: ui.input, placeholder: `Competitor ${i + 1}`, value: c.name, onChange: (e) => setCompetitor(i, { name: e.target.value }) }),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("input", { className: ui.input, placeholder: "URL (optional)", value: c.url || "", onChange: (e) => setCompetitor(i, { url: e.target.value }) })
          ] }, i))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: "Vibe" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            "select",
            {
              className: ui.input,
              value: inputs.vibePreset || BRAND_VIBES[1],
              onChange: (e) => {
                const vibe = e.target.value;
                setInputs(__spreadProps(__spreadValues({}, inputs), { vibePreset: vibe }));
                const first = palettesForVibe(vibe)[0];
                if (noWebsite && first) applyPalette(first.id);
              },
              children: BRAND_VIBES.map((v) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("option", { children: v }, v))
            }
          )
        ] }),
        noWebsite ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: "Color palette (no website)" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            "select",
            {
              className: ui.input,
              value: paletteId || ((_d = vibePalettes[0]) == null ? void 0 : _d.id) || "",
              onChange: (e) => applyPalette(e.target.value),
              children: vibePalettes.map((p) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("option", { value: p.id, children: p.name }, p.id))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: `mt-1 text-xs ${ui.muted}`, children: "Pick a palette so logo concepts and Canva have locked hex colors." })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: "Tone notes" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("textarea", { className: `${ui.input} min-h-16`, value: inputs.vibeNotes || "", onChange: (e) => setInputs(__spreadProps(__spreadValues({}, inputs), { vibeNotes: e.target.value })) })
        ] }),
        publicMode && !emailOk ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Add your email to generate the kit." }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.primary, disabled: busy || !intakeOk || !emailOk, onClick: () => void generate(), children: busy ? "Working\u2026" : "Generate kit" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.secondary, disabled: busy || !intakeOk, onClick: () => void askQuestions(), children: "Sharpen with three questions" }),
          !publicMode && api.create && !kit ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.secondary, disabled: busy || !inputs.brandName.trim(), onClick: () => void saveDraft(), children: "Save draft (no AI)" }) : null
        ] })
      ] }) : null,
      step2 === "questions" ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "space-y-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: "Answer these three questions.\nThen generate the full kit." }),
        followups.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: f.question }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            "textarea",
            {
              className: `${ui.input} min-h-16`,
              value: f.answer || "",
              onChange: (e) => setFollowups(followups.map((x, j) => j === i ? __spreadProps(__spreadValues({}, x), { answer: e.target.value }) : x))
            }
          )
        ] }, i)),
        publicMode && !emailOk ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Add your email on the Intake step to generate the kit." }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => setStep("intake"), children: "Back" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.primary, disabled: busy || !emailOk, onClick: () => void generate(), children: busy ? "Generating\u2026" : "Generate kit" })
        ] })
      ] }) : null,
      step2 === "kit" && kit ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "space-y-3", children: [
        !publicMode ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("p", { className: `text-sm ${ui.muted}`, children: [
          "Status: ",
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("strong", { className: ui.ink, children: kit.status })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
          api.approve ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.primary, disabled: busy || kit.status === "approved", onClick: () => void approve(), children: kit.status === "approved" ? "Approved" : "Approve kit" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.secondary, disabled: busy || !strategy, onClick: download, children: "Download brand-guidelines.md" }),
          api.exportDocxUrl ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy || !strategy,
              onClick: () => {
                if (kit && api.exportDocxUrl) window.location.href = api.exportDocxUrl(kit.id);
              },
              children: "Download Word file"
            }
          ) : null,
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => setStep("intake"), children: "Edit intake and regenerate" }),
          canEditFields ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => setStep("fields"), children: "Edit fields" }) : null,
          api.clone ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => void clone(), children: "Clone kit" }) : null,
          api.refreshColors ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.secondary, disabled: busy || !kit, onClick: () => void refreshColors(), children: "Pull colors from website" }) : null,
          api.generateLogos ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy || !kit || !lockedColors,
              onClick: () => void generateLogos(),
              children: "Generate logo concepts"
            }
          ) : null,
          api.canvaBrief ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy || !kit || !lockedColors,
              onClick: () => void copyCanvaBrief(),
              children: "Copy Canva brief"
            }
          ) : null
        ] }),
        logoConcepts.length || ((_e = kit.inputs.logoConcepts) == null ? void 0 : _e.length) ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "flex flex-wrap gap-3", children: (logoConcepts.length ? logoConcepts : kit.inputs.logoConcepts || []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("a", { href: c.url, target: "_blank", rel: "noreferrer", className: "block", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("img", { src: c.url, alt: "Logo concept", className: "h-24 w-24 rounded border object-contain bg-white" }) }, c.url)) }) : null,
        !lockedColors ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `text-xs ${ui.muted}`, children: "Lock colors (website pull or no-site palette) before logo or Canva." }) : null
      ] }) : null,
      step2 === "fields" && kit && api.saveFields ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        KitFields,
        {
          kit,
          busy,
          onSave: (fields) => run(async () => {
            onSaved(await api.saveFields(kit.id, fields));
            setNotice(kit.status === "approved" ? "Saved. The kit stays approved and active." : "Saved.");
          }),
          onSavePresets: api.savePresets ? (presets) => run(async () => {
            onSaved(await api.savePresets(kit.id, presets));
            setNotice("Presets saved.");
          }) : void 0
        }
      ) : null,
      notice ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: ui.notice, children: notice }) : null,
      warning ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: ui.warning, children: warning }) : null,
      error ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: ui.error, children: error }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("section", { className: `${ui.card} space-y-3`, children: strategy ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "flex flex-wrap gap-1.5", children: TABS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: tab === t ? ui.pillOn : ui.pillOff, onClick: () => setTab(t), children: t }, t)) }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("h3", { className: `text-lg font-semibold ${ui.ink}`, children: tab }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: `whitespace-pre-wrap text-sm leading-relaxed ${ui.ink}`, children: preview(tab, strategy) }),
      previous ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Diff, { before: previous, after: strategy }) : null
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: busy ? "Working\u2026" : "Check the intake, then Generate kit.\nThe kit shows here for you to approve." }) })
  ] });
}
function BrandKitStaff({
  api,
  intro = "The approved kit is the voice, customer, and pillar source for Social, SEO, and Ads.",
  initialKitId,
  knownInputs,
  onKitChange,
  publicMode = false
}) {
  var _a;
  const [kits, setKits] = (0, import_react24.useState)(publicMode ? [] : null);
  const [chosenId, setOpenId] = (0, import_react24.useState)(publicMode ? "new" : initialKitId != null ? initialKitId : null);
  const openId = chosenId != null ? chosenId : knownInputs && (kits == null ? void 0 : kits.length) === 0 ? "new" : null;
  const [error, setError] = (0, import_react24.useState)(null);
  const load = (0, import_react24.useCallback)(async () => {
    if (publicMode) return;
    try {
      setKits(await api.list());
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }, [api, publicMode]);
  (0, import_react24.useEffect)(() => {
    void load();
  }, [load]);
  const open2 = (id) => {
    setOpenId(id);
    onKitChange == null ? void 0 : onKitChange(id);
  };
  const saved = (kit) => {
    setKits((prev) => [kit, ...(prev || []).filter((k) => k.id !== kit.id)]);
    if (openId !== kit.id) open2(kit.id);
  };
  const active = kits ? activeKitId(kits) : void 0;
  const openKit = openId && openId !== "new" ? (kits || []).find((k) => k.id === openId) || null : null;
  const editor = kits && (openId === "new" || openKit) ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(KitEditor, { api, kit: openKit, knownInputs, onSaved: saved, publicMode }, (_a = openKit == null ? void 0 : openKit.id) != null ? _a : "new") : null;
  if (publicMode) return editor;
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "space-y-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `text-sm ${ui.muted}`, children: intro }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: ui.primary, onClick: () => open2("new"), children: "New kit" })
    ] }),
    error ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: ui.error, children: error }) : null,
    kits === null && !error ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Loading kits\u2026" }) : null,
    kits && openId && openId !== "new" && !openKit ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: ui.error, children: "That kit was not found in this workspace." }) : null,
    kits && kits.length === 0 && openId === null ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: `${ui.card} text-center`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `font-semibold ${ui.ink}`, children: "No kits yet" }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `mt-1 whitespace-pre-line text-sm ${ui.muted}`, children: "Start a kit with New kit.\nApprove it so Staff can write posts from it." })
    ] }) : null,
    kits && kits.length ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("ul", { className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-3", children: kits.map((k) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(
      "button",
      {
        type: "button",
        onClick: () => open2(k.id),
        className: `${ui.card} w-full text-left ${openId === k.id ? "ring-2 ring-[var(--social-accent,#0f172a)]" : ""}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("strong", { className: `truncate text-sm ${ui.ink}`, children: k.title }),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: `text-xs font-semibold uppercase ${ui.muted}`, children: k.id === active ? "active" : k.status })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("p", { className: `mt-1 text-xs ${ui.muted}`, children: [
            "Updated ",
            new Date(k.updatedAt).toLocaleDateString()
          ] })
        ]
      }
    ) }, k.id)) }) : null,
    editor
  ] });
}
function ClientBrandKitStaff({
  targets,
  initialWorkspaceId,
  base,
  docx = false,
  knownInputsFor,
  intro = "This client's own kit. Fill, Write, Blog and Outbound for this client write from it once approved.",
  onWorkspaceChange
}) {
  var _a;
  const options = (0, import_react24.useMemo)(() => clientKitTargets(targets), [targets]);
  const initial = ((_a = options.find((o) => o.id === String(initialWorkspaceId || "").trim().toLowerCase())) == null ? void 0 : _a.id) || "";
  const [workspaceId, setWorkspaceId] = (0, import_react24.useState)(initial);
  const api = (0, import_react24.useMemo)(() => workspaceId ? workspaceBrandKitApi(workspaceId, { base, docx }) : null, [workspaceId, base, docx]);
  const known = (0, import_react24.useMemo)(() => workspaceId ? knownInputsFor == null ? void 0 : knownInputsFor(workspaceId) : void 0, [workspaceId, knownInputsFor]);
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "space-y-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("label", { className: `block text-sm ${ui.ink}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "font-semibold", children: "Client workspace" }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(
        "select",
        {
          className: "mt-1 block w-full rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-2 text-sm",
          value: workspaceId,
          onChange: (e) => {
            setWorkspaceId(e.target.value);
            onWorkspaceChange == null ? void 0 : onWorkspaceChange(e.target.value);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("option", { value: "", children: "Pick the new client\u2026" }),
            options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("option", { value: o.id, children: o.label }, o.id))
          ]
        }
      )
    ] }),
    !options.length ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: `text-sm ${ui.muted}`, children: "No client workspaces to set up yet." }) : null,
    api ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(BrandKitStaff, { api, knownInputs: known, intro }, workspaceId) : null
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BrandKitStaff,
  ClientBrandKitStaff,
  DirectionBox,
  EMPTY_DIRECTION,
  KitDirectionBox,
  KitFields,
  directionBody
});
