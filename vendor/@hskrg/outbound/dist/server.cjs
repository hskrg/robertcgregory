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

// src/server/index.ts
var server_exports = {};
__export(server_exports, {
  IMAP_FETCH_CHUNK: () => IMAP_FETCH_CHUNK,
  IMAP_MAX_PER_TICK: () => IMAP_MAX_PER_TICK,
  LEASE_DDL_FOR: () => LEASE_DDL_FOR,
  OUTBOUND_TABLE_KEYS: () => OUTBOUND_TABLE_KEYS,
  OUTBOUND_TICK_LEASE_MS: () => OUTBOUND_TICK_LEASE_MS,
  accountKey: () => accountKey,
  applyInboundReplyStats: () => applyInboundReplyStats,
  assertOutboundDesk: () => assertOutboundDesk,
  chunks: () => chunks,
  columnsInCreateTable: () => columnsInCreateTable,
  createLeaseLock: () => createLeaseLock,
  createOutboundStore: () => createOutboundStore,
  groupByAccount: () => groupByAccount,
  ident: () => ident,
  inboundMessageStatsSql: () => inboundMessageStatsSql,
  outboundDeskObjectId: () => outboundDeskObjectId,
  outboundPauseNote: () => outboundPauseNote,
  planUidSync: () => planUidSync
});
module.exports = __toCommonJS(server_exports);

// src/server/tables.ts
var IDENT = /^[a-z][a-z0-9_]*$/;
var OUTBOUND_TABLE_KEYS = [
  "settings",
  "mailboxes",
  "prospects",
  "campaigns",
  "enrollments",
  "messages",
  "suppressions",
  "activities",
  "email_events",
  "sends",
  "send_failures",
  "usage"
];
function ident(name) {
  if (!IDENT.test(name)) throw new Error(`Invalid outbound table name: ${name}`);
  return name;
}
function columnsInCreateTable(sql, table) {
  const name = ident(table);
  const create = new RegExp(`create table(?: if not exists)? ${name} \\(([\\s\\S]*?)\\n\\s*\\)`, "i");
  const body = sql.match(create)?.[1];
  if (!body) throw new Error(`Outbound desk schema has no create table for ${name}.`);
  const cols = [];
  for (const line of body.split("\n")) {
    const match = line.trim().match(/^([a-z][a-z0-9_]*)\s+/);
    if (!match) continue;
    if (["primary", "unique", "constraint", "check", "foreign"].includes(match[1])) continue;
    cols.push(match[1]);
  }
  const alter = new RegExp(`alter table ${name} add column if not exists ([a-z][a-z0-9_]*)`, "gi");
  for (const match of sql.matchAll(alter)) cols.push(match[1]);
  return cols;
}
var REQUIRED = {
  settings: ["workspace_id", "sender_company", "postal_address"],
  mailboxes: ["id", "workspace_id", "email", "secret_enc", "status"],
  prospects: ["id", "workspace_id", "email", "list_name"],
  campaigns: ["id", "workspace_id", "name", "status", "settings", "steps"],
  enrollments: ["id", "workspace_id", "campaign_id", "prospect_id", "status", "step_index", "next_at"],
  messages: ["id", "workspace_id", "direction", "from_email", "to_email"],
  suppressions: ["workspace_id", "email", "reason"],
  activities: ["id", "workspace_id", "kind"],
  email_events: ["id", "workspace_id"],
  // Send ledger is keyed by enrollment step, not a standalone workspace id.
  sends: ["enrollment_id", "step_index"],
  send_failures: ["id", "workspace_id", "to_email", "reason"],
  usage: ["workspace_id", "month_key", "meter", "used"]
};
function assertOutboundDesk(schemaSql, tables) {
  for (const key of OUTBOUND_TABLE_KEYS) {
    const physical = tables[key];
    if (!physical) throw new Error(`Outbound desk tables.${key} is not mapped.`);
    ident(physical);
    const have = new Set(columnsInCreateTable(schemaSql, physical));
    for (const col of REQUIRED[key]) {
      if (!have.has(col)) {
        throw new Error(
          `Outbound desk ${physical} is missing required column ${col} (tables.${key}).`
        );
      }
    }
  }
}

// ../contracts/dist/chunk-ORMEWXMH.js
var __defProp2 = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp2 = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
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
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));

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
  ([id, label, group, products, summary, surfaces, requires, contract]) => __spreadValues(__spreadValues({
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
  return __spreadProps(__spreadValues({}, p), {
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
function def(label, unit, direction, desk, source, staleDays, window) {
  return { label, unit, direction, desk, source, staleDays, window };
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
var METRICS = __spreadValues(__spreadValues({}, KPI_METRICS), EXTRA_METRICS);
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
var OUTBOUND_BRAND_DOMAINS = ["onpavilion.com", "businessrocket.ai", "auraflux.co", "hskrg.com"];
function emailDomain(email) {
  var _a;
  return ((_a = email.split("@")[1]) != null ? _a : "").trim().toLowerCase();
}
function isBrandDomainEmail(email) {
  return OUTBOUND_BRAND_DOMAINS.includes(emailDomain(email));
}
var DEFAULT_SEND_WINDOW = {
  timezone: "America/New_York",
  startHour: 9,
  endHour: 17,
  days: [1, 2, 3, 4, 5]
};
function buildReachRegion(input) {
  const crawlOk = Math.max(0, input.crawlOk | 0);
  const deducedActive = Math.max(0, input.deducedActive | 0);
  const pendingEmailResolve = Math.max(0, input.pendingEmailResolve | 0);
  return {
    region: input.region,
    crawlOk,
    deducedActive,
    pendingEmailResolve,
    metroTotal: crawlOk + deducedActive + pendingEmailResolve
  };
}
function stripQuoted(text3) {
  const lines = text3.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  for (const line of lines) {
    if (/^On .+wrote:\s*$/i.test(line.trim()) || /^-{2,}\s*Original Message/i.test(line.trim())) break;
    if (/^From:\s/i.test(line.trim()) && out.length > 0) break;
    if (line.trim().startsWith(">")) continue;
    out.push(line);
  }
  return out.join("\n").trim();
}
var RULES = [
  ["unsubscribe", /\b(unsubscribe|remove me|take me off|stop emailing|stop contacting|opt[ -]?out|do not (email|contact))\b/i],
  ["not_interested", /\b(not interested|no thanks|no thank you|not a fit|we('re| are) all set|not for us|please don'?t)\b/i],
  ["not_now", /\b(not right now|maybe later|next (quarter|year|month)|reach (back )?out in|circle back|check back|bad time)\b/i],
  ["interested", /\b(interested|let'?s (talk|chat|connect)|book|schedule|call me|a call|demo|send (me )?(more|info|details)|sounds good|pricing|how much|tell me more|yes)\b/i]
];
var BOUNCE_FROM = /mailer-daemon|postmaster|mail-daemon|mail delivery subsystem|noreply-dmarc|bounce[@.]/i;
var BOUNCE_SUBJECT = /undeliverable|delivery status notification|delivery has failed|mail delivery (failed|subsystem)|returned mail|address not found|user unknown|mailbox (not found|unavailable)|no such user|dns error|domain.*couldn'?t be found|failure notice|non[- ]delivery/i;
var BOUNCE_BODY = /\b(address not found|user unknown|mailbox (does )?not exist|no such user|recipient rejected|550\s*5\.\d\.\d|5\.1\.1|5\.1\.2|5\.4\.4|dns type ['"]?mx['"]?|had no relevant answers|domain .* couldn'?t be found|unable to receive mail)\b/i;
function isBounceNotice(input) {
  const from = String(input.from || "").toLowerCase();
  const subject = String(input.subject || "").toLowerCase();
  const text3 = String(input.text || "");
  if (BOUNCE_FROM.test(from) || BOUNCE_SUBJECT.test(subject)) return true;
  if (BOUNCE_BODY.test(text3) && (BOUNCE_SUBJECT.test(subject) || BOUNCE_FROM.test(from) || /delivery status|undeliver/i.test(subject))) {
    return true;
  }
  if (/550\s*5\.[0-9]\.[0-9]/.test(text3) && /address|recipient|mailbox|user|domain/i.test(text3)) return true;
  return false;
}
function headerValue(headers, name) {
  if (!headers) return "";
  const want = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === want && value) return String(value).trim();
  }
  return "";
}
function dsnField(blob, name) {
  var _a;
  const match = blob.match(new RegExp(`(?:^|\\n)\\s*${name}\\s*:\\s*(.+)`, "i"));
  return ((_a = match == null ? void 0 : match[1]) != null ? _a : "").replace(/\s+/g, " ").trim();
}
function brandDomain(email) {
  var _a;
  const host = ((_a = email.split("@")[1]) != null ? _a : "").toLowerCase();
  return /^(auraflux\.co|onpavilion\.com|businessrocket\.ai|hskrg\.com)$/i.test(host);
}
function inboundBodyText(input) {
  var _a, _b;
  const plain = String((_a = input.text) != null ? _a : "").trim();
  const html = String((_b = input.html) != null ? _b : "");
  if (!html.trim()) return plain;
  const stripped = html.replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "\n").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n))).replace(/\s+/g, " ").trim();
  if (!stripped) return plain;
  if (!plain) return stripped;
  if (extractSuggestedEmail(stripped) && !extractSuggestedEmail(plain)) return stripped;
  return stripped.length > plain.length ? stripped : plain;
}
function isAddressChangePhrase(text3) {
  return /\b(migrating our emails?|new email is|now reachable at|has moved to|please use|update your contacts|no longer (using|monitor)|please contact)\b/i.test(
    text3
  );
}
var EMAIL_TOKEN = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;
var BOARDISH_LOCAL = /^(board|info|office|pta|pto|contact|hello|admin)$/i;
var ROLE_LOCAL = /^(president|chair|treasurer|secretary|vp|vicepresident|vice-president)$/i;
var GOES_TO_ALL = /\bgoes to all\b/i;
function normalizeSuggestedEmail(raw) {
  let s = String(raw || "").trim();
  if (!s) return "";
  try {
    s = decodeURIComponent(s.replace(/\+/g, "%20"));
  } catch (e) {
  }
  s = s.trim().replace(/^mailto:/i, "").split("?")[0].trim();
  s = s.replace(/^[^a-zA-Z0-9]+/, "").replace(/[^a-zA-Z0-9._+-]+$/g, "");
  return s.trim().toLowerCase();
}
function isUsableSuggestedEmail(email, skip) {
  const addr = normalizeSuggestedEmail(email);
  if (!addr.includes("@") || skip.has(addr)) return false;
  if (brandDomain(addr) || BOUNCE_FROM.test(addr)) return false;
  if (/@(?:www\.)/i.test(addr)) return false;
  if (/%[0-9a-f]{2}/i.test(addr) || /\s/.test(addr)) return false;
  return true;
}
function extractSuggestedEmails(text3, avoid = []) {
  var _a;
  const skip = new Set(
    avoid.map((item) => normalizeSuggestedEmail(item)).filter(Boolean)
  );
  const found = [];
  const seen = /* @__PURE__ */ new Set();
  for (const match of text3.matchAll(EMAIL_TOKEN)) {
    const addr = normalizeSuggestedEmail((_a = match[0]) != null ? _a : "");
    if (!isUsableSuggestedEmail(addr, skip) || seen.has(addr)) continue;
    seen.add(addr);
    found.push(addr);
  }
  return found;
}
function rankSuggestedEmails(text3, avoid = []) {
  var _a, _b, _c;
  const skip = new Set(
    avoid.map((item) => normalizeSuggestedEmail(item)).filter(Boolean)
  );
  const directed = [
    /update your contacts to\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /please contact\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /contact\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})\s+instead/i,
    /(?:please use|reach (?:us|me) at|write to)\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /migrating our emails? to\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /new email is\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /now reachable at\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /has moved to\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /please use\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i
  ];
  const directedHits = [];
  for (const pattern of directed) {
    const found = normalizeSuggestedEmail(((_a = text3.match(pattern)) == null ? void 0 : _a[1]) || "");
    if (found && isUsableSuggestedEmail(found, skip) && !directedHits.includes(found)) {
      directedHits.push(found);
    }
  }
  const all = extractSuggestedEmails(text3, avoid);
  const candidates = [.../* @__PURE__ */ new Set([...directedHits, ...all])];
  if (!candidates.length) return { suggestedEmail: "", alternatives: [] };
  const scored = candidates.map((addr, index) => {
    var _a2, _b2;
    const local = (_a2 = addr.split("@")[0]) != null ? _a2 : "";
    const domain = (_b2 = addr.split("@")[1]) != null ? _b2 : "";
    const nearGoesToAll = (() => {
      const idx = text3.toLowerCase().indexOf(addr);
      if (idx < 0) return false;
      const window = text3.slice(Math.max(0, idx - 80), idx + addr.length + 80);
      return GOES_TO_ALL.test(window);
    })();
    const boardish = BOARDISH_LOCAL.test(local) ? 1 : 0;
    const role = ROLE_LOCAL.test(local) ? 1 : 0;
    const oldDomains = [...skip].map((e) => {
      var _a3;
      return (_a3 = e.split("@")[1]) != null ? _a3 : "";
    }).filter(Boolean);
    const newDomain = domain && !oldDomains.includes(domain) ? 1 : 0;
    let score = 0;
    if (boardish && newDomain) score += 300;
    else if (boardish) score += 200;
    if (nearGoesToAll && boardish) score += 50;
    if (role) score += 100;
    if (directedHits.includes(addr)) score += 25;
    score += Math.max(0, 20 - index);
    return { addr, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const suggestedEmail = (_c = (_b = scored[0]) == null ? void 0 : _b.addr) != null ? _c : "";
  const alternatives = scored.map((s) => s.addr).filter((addr) => addr !== suggestedEmail);
  return { suggestedEmail, alternatives };
}
function extractSuggestedEmail(text3, avoid = []) {
  return rankSuggestedEmails(text3, avoid).suggestedEmail;
}
function extractOooUntil(text3) {
  var _a;
  const match = text3.match(
    /\b(?:until|back on|return(?:ing)? on|returning)\s+([A-Za-z]{3,9}\.?\s+\d{1,2}(?:,\s*\d{4})?|\d{4}-\d{2}-\d{2})/i
  );
  return ((_a = match == null ? void 0 : match[1]) != null ? _a : "").replace(/\s+/g, " ").trim();
}
function mailboxGone(diagnostic) {
  return /no mail-enabled subscriptions|mailbox (is )?unavailable|user unknown|does not exist|no such user|address not found|tenant (has no|does not have)/i.test(
    diagnostic
  );
}
function inspectInboundMail(input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const from = String((_a = input.from) != null ? _a : "").trim();
  const subject = String((_b = input.subject) != null ? _b : "").trim();
  const text3 = String((_c = input.text) != null ? _c : "").trim();
  const blob = `${subject}
${text3}`;
  const headers = (_d = input.headers) != null ? _d : {};
  const contentType = `${(_e = input.contentType) != null ? _e : ""} ${headerValue(headers, "content-type")}`.toLowerCase();
  const autoSubmitted = headerValue(headers, "auto-submitted").toLowerCase();
  const precedence = headerValue(headers, "precedence").toLowerCase();
  const hasAutoHeader = autoSubmitted !== "" && autoSubmitted !== "no" || headerValue(headers, "x-autoreply") !== "" || headerValue(headers, "x-autorespond") !== "" || headerValue(headers, "x-auto-response-suppress") !== "" || /^(auto_reply|bulk|junk)$/.test(precedence);
  const autoSubject = /^(automatic reply|auto:|out of office|autoreply|please update your contacts)\b/i.test(subject);
  const autoBody = /\b(no longer (using|monitor\w*) this email|no-longer-monitored|has left|out of (the )?office|automatic reply|auto-?reply|migrating our emails?|new email is|now reachable at|has moved to|please use)\b/i.test(
    text3
  );
  const fromDaemon = BOUNCE_FROM.test(from);
  const action = dsnField(blob, "Action").toLowerCase();
  const statusLine = dsnField(blob, "Status");
  const statusCode = (_i = (_h = (_f = statusLine.match(/\b([45]\.\d{1,3}\.\d{1,3})\b/)) == null ? void 0 : _f[1]) != null ? _h : (_g = blob.match(/\b([45]\.\d{1,3}\.\d{1,3})\b/)) == null ? void 0 : _g[1]) != null ? _i : "";
  const diagnostic = dsnField(blob, "Diagnostic-Code") || dsnField(blob, "Diagnostic");
  const finalRaw = dsnField(blob, "Final-Recipient") || dsnField(blob, "Original-Recipient");
  const finalRecipient = ((_j = finalRaw.split(";").pop()) != null ? _j : finalRaw).replace(/[<>]/g, "").trim().toLowerCase();
  const isDsn = fromDaemon || contentType.includes("multipart/report") || contentType.includes("delivery-status") || Boolean(action || statusCode || diagnostic) && (fromDaemon || BOUNCE_SUBJECT.test(subject));
  const gone = mailboxGone(`${diagnostic}
${text3}
${subject}`);
  const hard = action.startsWith("fail") || statusCode.startsWith("5.") || gone || /\bfailure\b/i.test(subject) && isDsn;
  const soft = !hard && (action.startsWith("delay") || statusCode.startsWith("4."));
  const pauseImmediately = hard || soft && gone;
  const pick2 = rankSuggestedEmails(blob, [finalRecipient, from]);
  const suggestedEmail = pick2.suggestedEmail;
  const suggestedAlternatives = pick2.alternatives;
  const oooUntil = extractOooUntil(blob);
  const reasonLine = isDsn ? (diagnostic || text3.split("\n").map((line) => line.trim()).find(Boolean) || subject).slice(0, 4e3) : (text3.replace(/\s+/g, " ").trim() || subject).slice(0, 4e3);
  const base = {
    finalRecipient,
    action,
    status: statusCode || statusLine,
    diagnostic,
    reasonLine,
    suggestedEmail,
    suggestedAlternatives,
    oooUntil,
    pauseImmediately
  };
  if (isDsn && (hard || isBounceNotice({ from, subject, text: text3 }))) {
    return __spreadProps(__spreadValues({}, base), {
      kind: "bounce",
      replyClass: "bounce",
      countsAsReply: false,
      suppress: true,
      pauseImmediately: true,
      reviewType: "Bounced"
    });
  }
  if (isDsn && soft) {
    return __spreadProps(__spreadValues({}, base), {
      kind: "deferred",
      replyClass: "out_of_office",
      countsAsReply: false,
      suppress: false,
      reviewType: "Deferred"
    });
  }
  if (hasAutoHeader || autoSubject || autoBody) {
    const addressChange = Boolean(suggestedEmail) || isAddressChangePhrase(blob);
    return __spreadProps(__spreadValues({}, base), {
      kind: addressChange ? "address_change" : oooUntil ? "ooo" : "auto",
      replyClass: "out_of_office",
      countsAsReply: false,
      suppress: false,
      pauseImmediately: false,
      reviewType: addressChange ? "Address change" : oooUntil ? `Out of office until ${oooUntil}` : "Auto-reply"
    });
  }
  const body = stripQuoted(text3);
  let replyClass = "reply";
  for (const [cls, re] of RULES) {
    if (re.test(body)) {
      replyClass = cls;
      break;
    }
  }
  return __spreadProps(__spreadValues({}, base), {
    kind: "human",
    replyClass,
    countsAsReply: true,
    suppress: suppressesAddress(replyClass),
    pauseImmediately: false,
    reviewType: ""
  });
}
function suppressesAddress(cls) {
  return cls !== "out_of_office";
}
var OUTBOUND_BRAND_LABELS = {
  auraflux: "AuraFlux",
  pavilion: "Pavilion",
  businessrocket: "Business Rocket"
};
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
  var _a;
  const brand = MARKETING_BRAND_LABELS[orgId];
  if (brand) return brand;
  return ((_a = resolveClientOrgs(clients).find((p) => p.id === orgId)) == null ? void 0 : _a.label) || orgId;
}
var MARKETING_ORG_IDS = marketingOrgIds();
var MARKETING_ORG_LABELS = __spreadValues({}, MARKETING_BRAND_LABELS);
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

// src/casl.ts
var CA_PROVINCES = /* @__PURE__ */ new Set([
  "ab",
  "bc",
  "mb",
  "nb",
  "nl",
  "ns",
  "nt",
  "nu",
  "on",
  "pe",
  "qc",
  "sk",
  "yt",
  "alberta",
  "british columbia",
  "manitoba",
  "new brunswick",
  "newfoundland",
  "newfoundland and labrador",
  "nova scotia",
  "northwest territories",
  "nunavut",
  "ontario",
  "prince edward island",
  "quebec",
  "saskatchewan",
  "yukon"
]);
var CA_POSTAL = /\b[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ -]?\d[ABCEGHJ-NPRSTV-Z]\d\b/i;
function isCanadianProspect(input) {
  const email = String(input.email || "").trim().toLowerCase();
  if (email.endsWith(".ca")) return true;
  const country = String(input.country || input.fields?.country || "").trim().toLowerCase();
  if (country === "ca" || country === "canada" || country === "can") return true;
  const region = String(input.province || input.state || input.fields?.province || input.fields?.state || "").trim().toLowerCase();
  if (region && CA_PROVINCES.has(region)) return true;
  const postal = String(input.postalCode || input.fields?.postalCode || input.fields?.postal || "");
  if (CA_POSTAL.test(postal)) return true;
  return false;
}
function consentAllowsSend(input) {
  const basis = String(input.basis || "none").trim().toLowerCase();
  if (basis === "express" || basis === "implied_ebr") return { ok: true };
  if (basis === "implied_published") {
    const src = String(input.source || "").trim();
    if (!/^https?:\/\//i.test(src)) {
      return { ok: false, reason: "Canadian prospect needs a public source URL for implied consent." };
    }
    return { ok: true };
  }
  return { ok: false, reason: "Canadian prospect needs a valid CASL consent basis before send." };
}

// src/gmail-sent.ts
function normalizeMessageId(id) {
  return String(id || "").trim().replace(/[<>\s]/g, "").toLowerCase();
}
var FIVE_MINUTES_MS = 5 * 60 * 1e3;
function matchesFocusSend(input) {
  const mid = normalizeMessageId(input.messageId);
  const email = String(input.toEmail || "").trim().toLowerCase();
  const at = input.sentAt ? new Date(input.sentAt).getTime() : NaN;
  return input.focusSends.some((send) => {
    const sendId = normalizeMessageId(send.messageId);
    if (mid && sendId && mid === sendId) return true;
    const sendEmail = String(send.toEmail || "").trim().toLowerCase();
    const sendAt = send.sentAt ? new Date(send.sentAt).getTime() : NaN;
    return Boolean(
      email && email === sendEmail && Number.isFinite(at) && Number.isFinite(sendAt) && Math.abs(at - sendAt) <= FIVE_MINUTES_MS
    );
  });
}
function planGmailSentSync(input) {
  const mid = normalizeMessageId(input.messageId);
  const ledger = new Set(input.ledgerMessageIds.map((id) => normalizeMessageId(id)).filter(Boolean));
  if (mid && ledger.has(mid)) return { record: false, tagReply: false, source: "manual_gmail" };
  const focus = matchesFocusSend({
    messageId: input.messageId,
    toEmail: input.toEmail,
    sentAt: input.sentAt,
    focusSends: input.focusSends || []
  });
  if (focus) {
    const sameId = (input.focusSends || []).some((send) => {
      const sendId = normalizeMessageId(send.messageId);
      return Boolean(mid && sendId && mid === sendId);
    });
    if (sameId) return { record: true, tagReply: false, source: "focus" };
    return { record: false, tagReply: false, source: "focus" };
  }
  const inbound = new Set(input.inboundMessageIdsFromLead.map((id) => normalizeMessageId(id)).filter(Boolean));
  const refs = [input.inReplyTo, ...input.references || []].map((id) => normalizeMessageId(id)).filter(Boolean);
  const tagReply = refs.some((id) => inbound.has(id));
  return { record: true, tagReply, source: "manual_gmail" };
}

// src/sent-desk.ts
var IDENT2 = /^[a-z_][a-z0-9_]*$/;
function ident2(name) {
  if (!IDENT2.test(name)) throw new Error("Bad table name");
  return name;
}
function messageStatus(messages, suppressions) {
  return `case
    when exists (
      select 1 from ${messages} i
      where i.workspace_id = m.workspace_id and i.direction = 'in' and i.classification = 'bounce'
        and lower(i.from_email) = lower(m.to_email) and i.created_at >= m.created_at
    ) or exists (
      select 1 from ${suppressions} s
      where s.workspace_id = m.workspace_id and lower(s.email) = lower(m.to_email)
        and s.reason in ('bounce', 'bounced')
    ) then 'bounced'
    when exists (
      select 1 from ${messages} i
      where i.workspace_id = m.workspace_id and i.direction = 'in' and i.classification = 'unsubscribe'
        and lower(i.from_email) = lower(m.to_email) and i.created_at >= m.created_at
    ) or exists (
      select 1 from ${suppressions} s
      where s.workspace_id = m.workspace_id and lower(s.email) = lower(m.to_email)
        and s.reason in ('unsubscribe', 'unsubscribed')
    ) then 'unsubscribed'
    when exists (
      select 1 from ${messages} i
      where i.workspace_id = m.workspace_id and i.direction = 'in'
        and lower(i.from_email) = lower(m.to_email) and i.created_at >= m.created_at
    ) or exists (
      select 1 from ${suppressions} s
      where s.workspace_id = m.workspace_id and lower(s.email) = lower(m.to_email)
        and s.reason = 'reply'
    ) then 'replied'
    else 'sent'
  end`;
}
function messageSource() {
  return `case
    when m.source = 'manual_gmail' then 'manual_gmail'
    when m.source = 'focus' then 'focus'
    when m.source = 'campaign' then 'campaign'
    when m.source = 'crm_drip' then 'crm_drip'
    when m.campaign_id is null then 'manual_gmail'
    when m.step_index is not null and m.step_index > 0 then 'campaign'
    when exists (
      select 1 from ${"ACTIVITIES"} a
      join ${"PROSPECTS"} p2 on p2.id = a.prospect_id
      where p2.workspace_id = m.workspace_id and lower(p2.email) = lower(m.to_email)
        and a.kind = 'email'
        and a.created_at between m.created_at - interval '2 minutes' and m.created_at + interval '2 minutes'
    ) then 'focus'
    else 'campaign'
  end`;
}
function outboundSentListSql(t) {
  const messages = ident2(t.messages);
  const prospects = ident2(t.prospects);
  const suppressions = ident2(t.suppressions);
  const failures = ident2(t.failures);
  const activities = ident2(t.activities);
  const sourceExpr = messageSource().replaceAll("ACTIVITIES", activities).replaceAll("PROSPECTS", prospects);
  const statusExpr = messageStatus(messages, suppressions);
  const ledger = `
    select m.id,
           m.created_at as sent_at,
           m.to_email,
           coalesce(nullif(p.company, ''), nullif(trim(concat_ws(' ', p.first_name, p.last_name)), ''), '') as company,
           m.subject,
           ${sourceExpr} as source,
           coalesce(m.step_index, 0) as step_index,
           ${statusExpr} as status,
           '' as reason,
           p.id as prospect_id
      from ${messages} m
      left join lateral (
        select id, company, first_name, last_name
          from ${prospects}
         where workspace_id = m.workspace_id and lower(email) = lower(m.to_email)
         limit 1
      ) p on true
     where m.workspace_id = $1 and m.direction = 'out'`;
  const failed = `
    select f.id,
           f.created_at as sent_at,
           f.to_email,
           f.company,
           f.subject,
           f.source,
           coalesce(f.step_index, 0) as step_index,
           'failed' as status,
           f.reason,
           f.prospect_id
      from ${failures} f
     where f.workspace_id = $1`;
  let drip = "";
  if (t.dripEvents && t.dripOptins && t.dripSteps) {
    const events = ident2(t.dripEvents);
    const optins = ident2(t.dripOptins);
    const steps = ident2(t.dripSteps);
    drip = `
    union all
    select 'drip:' || e.id::text as id,
           e.created_at as sent_at,
           o.email as to_email,
           coalesce(nullif(p.company, ''), nullif(o.first_name, ''), '') as company,
           coalesce(st.subject, '') as subject,
           'crm_drip' as source,
           e.step_index,
           case
             when exists (
               select 1 from ${events} b
                where b.subscriber_id = e.subscriber_id and b.campaign_id = e.campaign_id
                  and b.step_index = e.step_index and b.event_type in ('bounced', 'bounce')
             ) then 'bounced'
             when exists (
               select 1 from ${events} u
                where u.subscriber_id = e.subscriber_id and u.event_type in ('unsubscribed', 'unsubscribe')
             ) or o.status = 'unsubscribed' then 'unsubscribed'
             else 'sent'
           end as status,
           '' as reason,
           p.id as prospect_id
      from ${events} e
      join ${optins} o on o.id = e.subscriber_id
      left join ${steps} st on st.campaign_id = e.campaign_id and st.step_index = e.step_index
      left join lateral (
        select id, company from ${prospects}
         where lower(email) = lower(o.email)
         limit 1
      ) p on true
     where e.event_type = 'sent'`;
  }
  return `
    select id, sent_at, to_email, company, subject, source, step_index, status, reason, prospect_id
      from (
        ${ledger}
        union all
        ${failed}
        ${drip}
      ) sent
     where ($2::date is null or (sent_at at time zone 'America/New_York')::date = $2::date)
       and ($3::text = '' or source = $3)
       and ($4::text = '' or status = $4)
       and (
         $5::text = ''
         or position(lower($5) in lower(to_email)) > 0
         or position(lower($5) in lower(company)) > 0
       )
     order by sent_at desc
     limit $6`;
}

// src/tracking-gate.ts
function isDedicatedTrackingHost(host, sendingDomain) {
  const h = String(host || "").trim().toLowerCase().replace(/\.$/, "");
  const d = String(sendingDomain || "").trim().toLowerCase().replace(/\.$/, "");
  if (!h || !d || h === d) return false;
  if (h.includes("/") || h.includes(" ") || h.includes(":")) return false;
  return h.endsWith(`.${d}`);
}
function parseTrackingChecks(raw) {
  if (!raw || typeof raw !== "object") return {};
  const out = {};
  for (const [domain, value] of Object.entries(raw)) {
    if (!value || typeof value !== "object") continue;
    const row = value;
    const host = String(row.host || "").trim().toLowerCase();
    const record = row.record === "A" || row.record === "CNAME" ? row.record : null;
    if (!host || !record) continue;
    const key = domain.trim().toLowerCase();
    if (!key) continue;
    out[key] = {
      host,
      record,
      ok: row.ok === true,
      checkedAt: String(row.checkedAt || "")
    };
  }
  return out;
}
function setTrackingHost(checks, sendingDomain, host) {
  const domain = sendingDomain.trim().toLowerCase();
  const nextHost = host.trim().toLowerCase();
  if (!domain) return { ok: false, message: "Enter a sending domain before saving a tracking host." };
  if (!isDedicatedTrackingHost(nextHost, domain)) {
    return {
      ok: false,
      message: `The tracking host for ${domain} must be a subdomain of that sending domain.`
    };
  }
  return {
    ok: true,
    checks: {
      ...checks,
      [domain]: { host: nextHost, record: "CNAME", ok: false, checkedAt: "" }
    }
  };
}

// src/usage.ts
function outboundMonthKey(d = /* @__PURE__ */ new Date()) {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

// src/generation-audit.ts
var MAX_JSON = 4e3;
function str(v, max = 200) {
  return typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null;
}
function strList(v) {
  if (!Array.isArray(v)) return void 0;
  const out = v.filter((x) => typeof x === "string" && x.trim() !== "").map((x) => x.trim().slice(0, 200));
  return out.length ? out.slice(0, 20) : void 0;
}
function plainDirection(v) {
  if (!v || typeof v !== "object" || Array.isArray(v)) return {};
  const out = {};
  for (const [k, x] of Object.entries(v)) {
    if (!/^[A-Za-z][A-Za-z0-9_]{0,40}$/.test(k)) continue;
    if (typeof x === "string") {
      if (x.trim()) out[k] = x.trim().slice(0, 600);
    } else if (Array.isArray(x)) {
      const list = strList(x);
      if (list) out[k] = list;
    } else if (typeof x === "number" || typeof x === "boolean") {
      out[k] = x;
    }
  }
  return out;
}
function outboundSentGeneration(raw, opts = {}) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const r = raw;
  const kitId = str(r.kitId, 120);
  const direction = plainDirection(r.direction);
  if (!kitId && !Object.keys(direction).length) return null;
  const out = {
    kitId,
    kitUpdatedAt: str(r.kitUpdatedAt, 40),
    presetId: str(r.presetId, 64),
    desk: str(r.desk, 20) || "outbound",
    direction,
    at: str(r.at, 40) || ""
  };
  if (opts.edited ?? r.edited === true) out.edited = true;
  const warnings = strList(r.warnings);
  if (warnings) out.warnings = warnings;
  const dropped = strList(r.dropped);
  if (dropped) out.dropped = dropped;
  if (JSON.stringify(out).length > MAX_JSON) {
    return { kitId: out.kitId, kitUpdatedAt: out.kitUpdatedAt, presetId: out.presetId, desk: out.desk, direction: {}, at: out.at, ...out.edited ? { edited: true } : {} };
  }
  return out;
}

// src/server/reply-stats.ts
function inboundMessageStatsSql(messagesTable) {
  return `select campaign_id,
       count(*) filter (where direction = 'out')::text as sent,
       count(distinct coalesce(enrollment_id, lower(from_email))) filter (where direction = 'in' and coalesce(classification, 'reply') <> 'bounce')::text as replied,
       count(distinct coalesce(enrollment_id, lower(from_email))) filter (where direction = 'in' and classification = 'interested')::text as interested
     from ${messagesTable} where workspace_id = $1 and campaign_id is not null group by campaign_id`;
}
function applyInboundReplyStats(campaigns, rows) {
  if (!campaigns?.length) return campaigns ?? [];
  const byId = new Map((rows ?? []).map((r) => [r.campaign_id, r]));
  return campaigns.map((c) => {
    const row = byId.get(c.id);
    if (!row) return c;
    return {
      ...c,
      stats: {
        ...c.stats,
        ...row.sent != null ? { sent: Number(row.sent) } : {},
        replied: Number(row.replied ?? 0),
        interested: Number(row.interested ?? 0)
      }
    };
  });
}

// src/server/store.ts
function outboundPauseNote(input) {
  const actor = String(input.actor || "").trim();
  if (!actor) return null;
  const at = input.at || (/* @__PURE__ */ new Date()).toISOString();
  const reason = String(input.reason || "").replace(/\s+/g, " ").trim().slice(0, 300);
  return `Paused by ${actor} at ${at}${reason ? `: ${reason}` : ""}`;
}
function outboundDeskObjectId(toEmail) {
  return `to:${String(toEmail || "").trim().toLowerCase()}`;
}
function createOutboundStore(opts) {
  assertOutboundDesk(opts.schemaSql, opts.tables);
  const t = {
    settings: ident(opts.tables.settings),
    mailboxes: ident(opts.tables.mailboxes),
    prospects: ident(opts.tables.prospects),
    campaigns: ident(opts.tables.campaigns),
    enrollments: ident(opts.tables.enrollments),
    messages: ident(opts.tables.messages),
    suppressions: ident(opts.tables.suppressions),
    activities: ident(opts.tables.activities),
    email_events: ident(opts.tables.email_events),
    sends: ident(opts.tables.sends),
    send_failures: ident(opts.tables.send_failures),
    usage: ident(opts.tables.usage)
  };
  async function gate() {
    if (opts.ready) await opts.ready();
  }
  async function q(text, params) {
    await gate();
    const res = await opts.query(text, params);
    return { rows: res.rows, rowCount: res.rowCount };
  }
  const newId = opts.newId;
  function iso(v) {
    if (!v) return null;
    return v instanceof Date ? v.toISOString() : String(v);
  }
  function ymd(v) {
    if (v instanceof Date) return v.toISOString().slice(0, 10);
    return String(v ?? "").slice(0, 10);
  }
  async function loadSettings(workspaceId) {
    await gate();
    const res = await q(
      `select sender_company, postal_address from ${t.settings} where workspace_id = $1`,
      [workspaceId]
    );
    const row = res.rows[0];
    return { workspaceId, senderCompany: row?.sender_company ?? "", postalAddress: row?.postal_address ?? "" };
  }
  async function saveSettings(s) {
    await gate();
    await q(
      `insert into ${t.settings} (workspace_id, sender_company, postal_address, updated_at)
     values ($1, $2, $3, now())
     on conflict (workspace_id) do update set sender_company = excluded.sender_company,
       postal_address = excluded.postal_address, updated_at = now()`,
      [s.workspaceId, s.senderCompany.trim(), s.postalAddress.trim()]
    );
  }
  async function loadTrackingChecks(workspaceId) {
    await gate();
    const res = await q(
      `select tracking_checks from ${t.settings} where workspace_id = $1`,
      [workspaceId]
    );
    return parseTrackingChecks(res.rows[0]?.tracking_checks);
  }
  async function saveTrackingHost(workspaceId, domain, host) {
    await gate();
    const current = await loadTrackingChecks(workspaceId);
    const next = setTrackingHost(current, domain, host);
    if (!next.ok) return next.message;
    await q(
      `insert into ${t.settings} (workspace_id, tracking_checks, updated_at)
     values ($1, $2::jsonb, now())
     on conflict (workspace_id) do update set tracking_checks = excluded.tracking_checks, updated_at = now()`,
      [workspaceId, JSON.stringify(next.checks)]
    );
    return null;
  }
  async function saveTrackingCheck(workspaceId, domain, check) {
    await gate();
    const current = await loadTrackingChecks(workspaceId);
    const key = domain.trim().toLowerCase();
    await q(
      `insert into ${t.settings} (workspace_id, tracking_checks, updated_at)
     values ($1, $2::jsonb, now())
     on conflict (workspace_id) do update set tracking_checks = excluded.tracking_checks, updated_at = now()`,
      [workspaceId, JSON.stringify({ ...current, [key]: check })]
    );
  }
  async function outboundFillUsed(workspaceId, now = /* @__PURE__ */ new Date()) {
    await gate();
    const res = await q(
      `select used from ${t.usage} where workspace_id = $1 and month_key = $2 and meter = 'fill'`,
      [workspaceId, outboundMonthKey(now)]
    );
    return Number(res.rows[0]?.used) || 0;
  }
  async function bumpOutboundFill(workspaceId, now = /* @__PURE__ */ new Date()) {
    await gate();
    await q(
      `insert into ${t.usage} (workspace_id, month_key, meter, used)
     values ($1, $2, 'fill', 1)
     on conflict (workspace_id, month_key, meter) do update set used = ${t.usage}.used + 1`,
      [workspaceId, outboundMonthKey(now)]
    );
  }
  function mapMailbox(r) {
    return {
      id: r.id,
      workspaceId: r.workspace_id,
      email: r.email,
      fromName: r.from_name,
      smtpHost: r.smtp_host,
      smtpPort: r.smtp_port,
      imapHost: r.imap_host,
      imapPort: r.imap_port,
      username: r.username,
      dailyCap: r.daily_cap,
      rampStartedOn: ymd(r.ramp_started_on),
      signature: r.signature,
      status: r.status,
      lastError: r.last_error,
      lastSentAt: iso(r.last_sent_at),
      secretEnc: r.secret_enc,
      imapLastUid: Number(r.imap_last_uid) || 0,
      imapSentLastUid: Number(r.imap_sent_last_uid) || 0
    };
  }
  function publicMailbox(m) {
    const { secretEnc: _s, imapLastUid: _u, imapSentLastUid: _sent, ...rest } = m;
    return rest;
  }
  async function listMailboxes(workspaceId) {
    await gate();
    const res = workspaceId ? await q(`select * from ${t.mailboxes} where workspace_id = $1 order by created_at`, [workspaceId]) : await q(`select * from ${t.mailboxes} where status <> 'paused' order by created_at`);
    return res.rows.map(mapMailbox);
  }
  async function getMailbox(workspaceId, id) {
    await gate();
    const res = await q(
      `select * from ${t.mailboxes} where workspace_id = $1 and id = $2`,
      [workspaceId, id]
    );
    return res.rows[0] ? mapMailbox(res.rows[0]) : null;
  }
  async function insertMailbox(m) {
    await gate();
    await q(
      `insert into ${t.mailboxes}
       (id, workspace_id, email, from_name, smtp_host, smtp_port, imap_host, imap_port, username, secret_enc, daily_cap, signature)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
     on conflict (workspace_id, email) do update set from_name = excluded.from_name, smtp_host = excluded.smtp_host,
       smtp_port = excluded.smtp_port, imap_host = excluded.imap_host, imap_port = excluded.imap_port,
       username = excluded.username, secret_enc = excluded.secret_enc, daily_cap = excluded.daily_cap,
       signature = excluded.signature, status = 'active', last_error = null`,
      [m.id, m.workspaceId, m.email, m.fromName, m.smtpHost, m.smtpPort, m.imapHost, m.imapPort, m.username, m.secretEnc, m.dailyCap, m.signature]
    );
  }
  async function updateMailbox(workspaceId, id, patch) {
    await gate();
    const note = patch.status === "paused" ? outboundPauseNote({ actor: patch.actor, reason: patch.reason, at: patch.at }) : null;
    await q(
      `update ${t.mailboxes} set
       daily_cap = coalesce($3, daily_cap),
       status = coalesce($4, status),
       signature = coalesce($5, signature),
       from_name = coalesce($6, from_name),
       last_error = case when $4 = 'active' then null when $4 = 'paused' then coalesce($7, last_error) else last_error end
     where workspace_id = $1 and id = $2`,
      [workspaceId, id, patch.dailyCap ?? null, patch.status ?? null, patch.signature ?? null, patch.fromName ?? null, note]
    );
  }
  async function deleteMailbox(workspaceId, id) {
    await gate();
    await q(`delete from ${t.mailboxes} where workspace_id = $1 and id = $2`, [workspaceId, id]);
  }
  async function setMailboxError(id, error) {
    await q(
      `update ${t.mailboxes} set last_error = $2, status = case when $2::text is null then status else 'error' end where id = $1`,
      [id, error ? error.slice(0, 500) : null]
    );
  }
  async function setMailboxImapUid(id, uid) {
    await q(`update ${t.mailboxes} set imap_last_uid = $2 where id = $1`, [id, uid]);
  }
  async function setMailboxSentImapUid(id, uid) {
    await q(`update ${t.mailboxes} set imap_sent_last_uid = $2 where id = $1`, [id, uid]);
  }
  async function readSentBackfill(id) {
    await gate();
    const res = await q(
      `select sent_backfill_uid, sent_backfill_done from ${t.mailboxes} where id = $1`,
      [id]
    );
    const row = res.rows[0];
    return { uid: Number(row?.sent_backfill_uid) || 0, done: Boolean(row?.sent_backfill_done) };
  }
  async function saveSentBackfill(id, uid, done) {
    await q(
      `update ${t.mailboxes} set sent_backfill_uid = $2, sent_backfill_done = $3 where id = $1`,
      [id, uid, done]
    );
  }
  async function recordManualOutboundReply(input) {
    await gate();
    const to = input.toEmail.trim().toLowerCase();
    if (!to) return false;
    const refs = [input.inReplyTo, ...input.references || []].filter((id) => Boolean(id && id.trim()));
    const wanted = [input.messageId, ...refs].map((id) => normalizeMessageId(id)).filter(Boolean);
    const known = wanted.length ? await q(
      `select message_id, direction, from_email from ${t.messages}
          where workspace_id = $1
            and lower(replace(replace(coalesce(message_id, ''), '<', ''), '>', '')) = any($2::text[])`,
      [input.workspaceId, wanted]
    ) : { rows: [] };
    const focusSends = await focusSendRefs(input.workspaceId, to, input.messageId, input.sentAt);
    const plan = planGmailSentSync({
      messageId: input.messageId,
      inReplyTo: input.inReplyTo,
      references: input.references,
      toEmail: to,
      sentAt: input.sentAt,
      ledgerMessageIds: known.rows.filter((r) => r.direction === "out").map((r) => r.message_id || ""),
      inboundMessageIdsFromLead: known.rows.filter((r) => r.direction === "in" && (r.from_email || "").toLowerCase() === to).map((r) => r.message_id || ""),
      focusSends
    });
    if (!plan.record) return false;
    if (!input.messageId && !plan.tagReply) return false;
    if (plan.tagReply) {
      const replyIds = refs.map((id) => normalizeMessageId(id)).filter(Boolean);
      if (replyIds.length) {
        await q(
          `update ${t.messages} set read = true
          where workspace_id = $1 and direction = 'in' and lower(from_email) = $2
            and lower(replace(replace(coalesce(message_id, ''), '<', ''), '>', '')) = any($3::text[])`,
          [input.workspaceId, to, replyIds]
        );
      }
      const prospect = await q(
        `select id from ${t.prospects}
        where workspace_id = $1 and lower(email) = $2 limit 1`,
        [input.workspaceId, to]
      );
      const prospectId = prospect.rows[0]?.id;
      if (prospectId) {
        await q(
          `insert into ${t.activities}
           (id, workspace_id, prospect_id, kind, mailbox_id, subject, body, notes)
         values ($1,$2,$3,'email',$4,$5,$6,'manual_gmail_reply')`,
          [
            newId("act"),
            input.workspaceId,
            prospectId,
            input.mailboxId,
            input.subject.slice(0, 500),
            input.body.slice(0, 2e4)
          ]
        );
      }
    }
    await q(
      `insert into ${t.messages}
       (id, workspace_id, campaign_id, enrollment_id, mailbox_id, direction, message_id, in_reply_to, from_email, to_email, subject, body, classification, read, source, created_at)
     values ($1,$2,null,null,$3,'out',$4,$5,(select email from ${t.mailboxes} where id = $3),$6,$7,$8,null,true,$9, coalesce($10::timestamptz, now()))`,
      [
        newId("msg"),
        input.workspaceId,
        input.mailboxId,
        input.messageId,
        input.inReplyTo,
        to,
        input.subject.slice(0, 500),
        input.body.slice(0, 2e4),
        plan.source,
        input.sentAt || null
      ]
    );
    return true;
  }
  async function focusSendRefs(workspaceId, toEmail, messageId, sentAt) {
    const mid = normalizeMessageId(messageId);
    const byId = mid ? await q(
      `select message_id from ${t.sends}
          where step_index = 0 and enrollment_id like 'focus:%'
            and lower(replace(replace(coalesce(message_id, ''), '<', ''), '>', '')) = $1`,
      [mid]
    ) : { rows: [] };
    const near = sentAt ? await q(
      `select to_email, created_at from ${t.messages}
          where workspace_id = $1 and direction = 'out' and source = 'focus'
            and lower(to_email) = $2
            and created_at between $3::timestamptz - interval '5 minutes' and $3::timestamptz + interval '5 minutes'`,
      [workspaceId, toEmail, sentAt]
    ) : { rows: [] };
    return [
      ...byId.rows.map((row) => ({ messageId: row.message_id })),
      ...near.rows.map((row) => ({ toEmail: row.to_email, sentAt: row.created_at }))
    ];
  }
  const ET_DAY_SQL = `(created_at at time zone 'America/New_York')::date = (now() at time zone 'America/New_York')::date`;
  async function sentTodayByMailbox(ids) {
    const out = /* @__PURE__ */ new Map();
    if (ids.length === 0) return out;
    const res = await q(
      `select mailbox_id, count(*)::text as n from ${t.messages}
     where direction = 'out' and mailbox_id = any($1) and ${ET_DAY_SQL}
     group by mailbox_id`,
      [ids]
    );
    for (const r of res.rows) out.set(r.mailbox_id, Number(r.n));
    return out;
  }
  async function sentTodayByCampaign(campaignId) {
    const res = await q(
      `select count(*)::text as n from ${t.messages}
     where direction = 'out' and campaign_id = $1 and ${ET_DAY_SQL}`,
      [campaignId]
    );
    return Number(res.rows[0]?.n ?? 0);
  }
  async function importProspects(workspaceId, listName, prospects) {
    await gate();
    let n = 0;
    for (const p of prospects) {
      if (isBrandDomainEmail(p.email)) continue;
      await q(
        `insert into ${t.prospects}
         (id, workspace_id, email, first_name, last_name, company, title, website, city, fields, list_name)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11)
       on conflict (workspace_id, email) do update set
         first_name = coalesce(excluded.first_name, ${t.prospects}.first_name),
         last_name = coalesce(excluded.last_name, ${t.prospects}.last_name),
         company = coalesce(excluded.company, ${t.prospects}.company),
         title = coalesce(excluded.title, ${t.prospects}.title),
         website = coalesce(excluded.website, ${t.prospects}.website),
         city = coalesce(excluded.city, ${t.prospects}.city),
         fields = ${t.prospects}.fields || excluded.fields,
         list_name = excluded.list_name`,
        [
          newId("pro"),
          workspaceId,
          p.email.toLowerCase(),
          p.firstName ?? null,
          p.lastName ?? null,
          p.company ?? null,
          p.title ?? null,
          p.website ?? null,
          p.city ?? null,
          JSON.stringify(p.fields ?? {}),
          listName
        ]
      );
      n++;
    }
    return n;
  }
  function isPoolListName(name) {
    return /\bpool\b/i.test(name.trim());
  }
  const POOL_CONTACTABLE_SQL = `
  and p.email !~* '@source\\.pending$'
  and not exists (
    select 1 from ${t.suppressions} s2
     where s2.workspace_id = p.workspace_id and lower(s2.email) = lower(p.email)
  )
  and not exists (
    select 1 from ${t.messages} m
     where m.workspace_id = p.workspace_id
       and lower(m.to_email) = lower(p.email)
       and m.direction = 'out'
  )`;
  async function listProspectLists(workspaceId) {
    await gate();
    const res = await q(
      `select p.list_name,
            count(distinct lower(p.email)) filter (
              where p.list_name !~* 'pool'
                 or (
                   p.email !~* '@source\\.pending$'
                   and not exists (
                     select 1 from ${t.suppressions} s
                      where s.workspace_id = p.workspace_id and lower(s.email) = lower(p.email)
                   )
                   and not exists (
                     select 1 from ${t.messages} m
                      where m.workspace_id = p.workspace_id
                        and lower(m.to_email) = lower(p.email)
                        and m.direction = 'out'
                   )
                 )
            )::text as n,
            count(distinct lower(p.email)) filter (
              where exists (
                select 1 from ${t.suppressions} s
                 where s.workspace_id = p.workspace_id and lower(s.email) = lower(p.email)
              )
            )::text as s
     from ${t.prospects} p
     where p.workspace_id = $1
     group by p.list_name
     order by p.list_name`,
      [workspaceId]
    );
    return res.rows.map((r) => ({ name: r.list_name, count: Number(r.n), suppressed: Number(r.s) }));
  }
  async function poolStats(workspaceId) {
    await gate();
    const res = await q(
      `select p.list_name,
            count(distinct lower(p.email))::text as total,
            count(distinct lower(p.email)) filter (where p.email ~* '@source\\.pending$')::text as pending,
            count(distinct lower(p.email)) filter (
              where exists (
                select 1 from ${t.messages} m
                 where m.workspace_id = p.workspace_id
                   and lower(m.to_email) = lower(p.email)
                   and m.direction = 'out'
              )
            )::text as contacted,
            count(distinct lower(p.email)) filter (where true ${POOL_CONTACTABLE_SQL})::text as ready
       from ${t.prospects} p
      where p.workspace_id = $1
      group by p.list_name
      order by p.list_name`,
      [workspaceId]
    );
    const mix = await q(
      `select p.list_name,
            coalesce(nullif(p.fields->>'source', ''), 'unknown') as source,
            count(distinct lower(p.email))::text as n
       from ${t.prospects} p
      where p.workspace_id = $1
      group by 1, 2
      order by 1, count(distinct lower(p.email)) desc`,
      [workspaceId]
    );
    return res.rows.map((r) => ({
      name: r.list_name,
      total: Number(r.total),
      phonePending: Number(r.pending),
      contacted: Number(r.contacted),
      contactableNeverEmailed: Number(r.ready),
      sources: mix.rows.filter((m) => m.list_name === r.list_name).slice(0, 8).map((m) => ({ source: m.source, count: Number(m.n) }))
    }));
  }
  async function listProspects(workspaceId, listName, limit = 500) {
    await gate();
    const poolFilter = isPoolListName(listName) ? POOL_CONTACTABLE_SQL : "";
    const res = await q(
      // Scalar subquery for suppressed reason (never LEFT JOIN: duplicate suppression
      // matches would inflate the pool table past contactableNeverEmailedCount / poolNow).
      // Pool desks also collapse duplicate emails (keep newest) so row count matches poolNow.
      isPoolListName(listName) ? `select * from (
           select distinct on (lower(p.email))
                  p.id, p.email, p.first_name, p.last_name, p.company, p.title, p.website, p.city, p.fields,
                  p.sort_key,
                  (select s.reason from ${t.suppressions} s
                    where s.workspace_id = p.workspace_id and lower(s.email) = lower(p.email)
                    limit 1) as suppressed
             from ${t.prospects} p
            where p.workspace_id = $1 and p.list_name = $2
            ${poolFilter}
            order by lower(p.email), p.created_at desc nulls last, p.id desc
         ) ranked
         order by sort_key asc nulls last, email asc
         limit $3` : `select p.id, p.email, p.first_name, p.last_name, p.company, p.title, p.website, p.city, p.fields,
              p.sort_key,
              (select s.reason from ${t.suppressions} s
                where s.workspace_id = p.workspace_id and lower(s.email) = lower(p.email)
                limit 1) as suppressed
         from ${t.prospects} p
        where p.workspace_id = $1 and p.list_name = $2
        order by p.sort_key asc nulls last, p.created_at desc
        limit $3`,
      [workspaceId, listName, limit]
    );
    return res.rows.map((r) => {
      const fields = r.fields && typeof r.fields === "object" ? r.fields : {};
      return {
        id: r.id,
        email: r.email,
        name: [r.first_name, r.last_name].filter(Boolean).join(" "),
        company: r.company,
        title: r.title,
        website: r.website,
        city: r.city,
        state: fields.state || "",
        revenue: fields.revenue || "",
        taxYear: fields.tax_year || "",
        source: fields.source || "",
        emailStatus: fields.email_status || "",
        fields,
        sortKey: r.sort_key,
        suppressed: r.suppressed
      };
    });
  }
  async function moveProspects(workspaceId, prospectIds, listName) {
    await gate();
    const ids = [...new Set(prospectIds.map((id) => id.trim()).filter(Boolean))].slice(0, 2e3);
    const target = listName.trim().slice(0, 80);
    if (!ids.length || !target) return 0;
    const res = await q(
      `with updated as (
       update ${t.prospects}
       set list_name = $3
       where workspace_id = $1 and id = any($2::text[])
       returning id
     )
     select count(*)::text as n from updated`,
      [workspaceId, ids, target]
    );
    return Number(res.rows[0]?.n ?? 0);
  }
  async function setProspectSort(workspaceId, items) {
    await gate();
    let n = 0;
    for (const item of items.slice(0, 2e3)) {
      const id = item.id.trim();
      if (!id) continue;
      await q(
        `update ${t.prospects} set sort_key = $3
       where workspace_id = $1 and id = $2`,
        [workspaceId, id, item.sortKey]
      );
      n++;
    }
    return n;
  }
  async function getProspectByEmail(workspaceId, email) {
    const res = await q(
      `select * from ${t.prospects} where workspace_id = $1 and email = $2`,
      [workspaceId, email.toLowerCase()]
    );
    return res.rows[0] ? mapProspect(res.rows[0]) : null;
  }
  function mapProspect(r) {
    return {
      id: r.id,
      email: r.email,
      firstName: r.first_name,
      lastName: r.last_name,
      company: r.company,
      title: r.title,
      website: r.website,
      city: r.city,
      fields: r.fields ?? {}
    };
  }
  function mapCampaign(r) {
    return {
      id: r.id,
      workspaceId: r.workspace_id,
      name: r.name,
      status: r.status,
      settings: { ...defaultCampaignSettings(), ...r.settings },
      steps: Array.isArray(r.steps) ? r.steps : [],
      createdAt: iso(r.created_at) ?? ""
    };
  }
  function defaultCampaignSettings() {
    return { window: { ...DEFAULT_SEND_WINDOW }, mailboxIds: [], stopOnReply: true, dailyLimit: 100 };
  }
  async function listCampaigns(workspaceId) {
    await gate();
    const res = await q(
      `select * from ${t.campaigns} where workspace_id = $1 order by created_at desc`,
      [workspaceId]
    );
    const stats = await q(
      `select campaign_id, count(*)::text as enrolled,
       count(*) filter (where status = 'active')::text as active,
       count(*) filter (where status = 'bounced')::text as bounced,
       count(*) filter (where status = 'unsubscribed')::text as unsubscribed
     from ${t.enrollments} where workspace_id = $1 group by campaign_id`,
      [workspaceId]
    );
    const msgs = await q(
      inboundMessageStatsSql(t.messages),
      [workspaceId]
    );
    const enrolled = new Map(stats.rows.map((r) => [r.campaign_id, r]));
    const campaigns = res.rows.map((r) => {
      const st = enrolled.get(r.id);
      return {
        ...mapCampaign(r),
        stats: {
          enrolled: Number(st?.enrolled ?? 0),
          active: Number(st?.active ?? 0),
          sent: 0,
          replied: 0,
          interested: 0,
          bounced: Number(st?.bounced ?? 0),
          unsubscribed: Number(st?.unsubscribed ?? 0)
        }
      };
    });
    return applyInboundReplyStats(campaigns, msgs.rows);
  }
  async function getCampaign(workspaceId, id) {
    await gate();
    const res = await q(
      `select * from ${t.campaigns} where workspace_id = $1 and id = $2`,
      [workspaceId, id]
    );
    return res.rows[0] ? mapCampaign(res.rows[0]) : null;
  }
  async function createCampaign(workspaceId, name, mailboxIds) {
    await gate();
    const id = newId("cmp");
    const settings = { ...defaultCampaignSettings(), mailboxIds };
    const steps = [
      { id: newId("stp"), delayDays: 0, variants: [{ subject: "", body: "" }] }
    ];
    await q(
      `insert into ${t.campaigns} (id, workspace_id, name, settings, steps) values ($1,$2,$3,$4::jsonb,$5::jsonb)`,
      [id, workspaceId, name.trim() || "New campaign", JSON.stringify(settings), JSON.stringify(steps)]
    );
    return id;
  }
  async function saveCampaign(workspaceId, id, patch) {
    await gate();
    await q(
      `update ${t.campaigns} set name = $3, steps = $4::jsonb, settings = $5::jsonb, updated_at = now()
     where workspace_id = $1 and id = $2`,
      [workspaceId, id, patch.name.trim() || "Campaign", JSON.stringify(patch.steps), JSON.stringify(patch.settings)]
    );
  }
  async function setCampaignStatus(workspaceId, id, status, by) {
    await gate();
    const note = status === "paused" ? outboundPauseNote({ actor: by?.actor, reason: by?.reason, at: by?.at }) : null;
    await q(
      `update ${t.campaigns} set status = $3,
       settings = case
         when $3 = 'paused' and $4::text is not null then coalesce(settings, '{}'::jsonb) || jsonb_build_object('pausedNote', $4::text)
         when $3 <> 'paused' then coalesce(settings, '{}'::jsonb) - 'pausedNote'
         else settings end,
       updated_at = now()
     where workspace_id = $1 and id = $2`,
      [workspaceId, id, status, note]
    );
  }
  async function deleteCampaign(workspaceId, id) {
    await gate();
    await q(`delete from ${t.enrollments} where workspace_id = $1 and campaign_id = $2`, [workspaceId, id]);
    await q(`delete from ${t.campaigns} where workspace_id = $1 and id = $2 and status <> 'active'`, [workspaceId, id]);
  }
  async function enrollList(workspaceId, campaignId, listName) {
    await gate();
    const candidates = await q(
      `select p.id, p.email, p.city, p.fields, p.consent_basis, p.consent_source
       from ${t.prospects} p
      where p.workspace_id = $1 and p.list_name = $2
        and not exists (
          select 1 from ${t.suppressions} s
           where s.workspace_id = p.workspace_id and s.email = p.email
        )
        and not exists (
          select 1 from ${t.enrollments} e
           where e.campaign_id = $3 and e.prospect_id = p.id
        )`,
      [workspaceId, listName, campaignId]
    );
    let enrolled = 0;
    for (const p of candidates.rows) {
      if (isBrandDomainEmail(p.email)) continue;
      const canadian = isCanadianProspect({
        email: p.email,
        city: p.city,
        fields: p.fields,
        country: typeof p.fields?.country === "string" ? p.fields.country : null,
        province: typeof p.fields?.province === "string" ? p.fields.province : null,
        state: typeof p.fields?.state === "string" ? p.fields.state : null,
        postalCode: typeof p.fields?.postalCode === "string" ? p.fields.postalCode : null
      });
      if (canadian) {
        const gate2 = consentAllowsSend({ basis: p.consent_basis, source: p.consent_source });
        if (!gate2.ok) continue;
      }
      const res = await q(
        `insert into ${t.enrollments} (id, workspace_id, campaign_id, prospect_id, next_at)
       values ('enr_' || substr(md5(random()::text || $3), 1, 16), $1, $2, $3, now() + interval '1 second')
       on conflict (campaign_id, prospect_id) do nothing`,
        [workspaceId, campaignId, p.id]
      );
      if ((res.rowCount ?? 0) > 0) enrolled++;
    }
    return enrolled;
  }
  async function countWorkspaceProspects(workspaceId) {
    await gate();
    const res = await q(`select count(*)::text as n from ${t.prospects} where workspace_id = $1`, [
      workspaceId
    ]);
    return Number(res.rows[0]?.n ?? 0) || 0;
  }
  async function countWorkspaceEnrollments(workspaceId) {
    await gate();
    const res = await q(
      `select count(distinct prospect_id)::text as n from ${t.enrollments} where workspace_id = $1`,
      [workspaceId]
    );
    return Number(res.rows[0]?.n ?? 0) || 0;
  }
  async function countEnrollableInList(workspaceId, campaignId, listName) {
    await gate();
    const res = await q(
      `select count(*)::text as n from ${t.prospects} p
      where p.workspace_id = $1 and p.list_name = $2
        and not exists (select 1 from ${t.suppressions} s where s.workspace_id = p.workspace_id and s.email = p.email)
        and not exists (select 1 from ${t.enrollments} e where e.campaign_id = $3 and e.prospect_id = p.id)`,
      [workspaceId, listName, campaignId]
    );
    return Number(res.rows[0]?.n ?? 0) || 0;
  }
  async function dueEnrollments(campaignId, limit) {
    const res = await q(
      `select e.id as enrollment_id, e.workspace_id, e.campaign_id, e.step_index, e.mailbox_id, e.thread_message_id, e.thread_subject,
       e.last_sent_at::text as last_sent_at,
       e.first_touch_sent_at::text as first_touch_sent_at,
       p.id, p.email, p.first_name, p.last_name, p.company, p.title, p.website, p.city, p.fields
     from ${t.enrollments} e
     join ${t.prospects} p on p.id = e.prospect_id
     where e.campaign_id = $1 and e.status = 'active' and e.next_at <= now()
       and e.first_touch_sent_at is not null
       and e.step_index > 0
       and not exists (select 1 from ${t.suppressions} s where s.workspace_id = p.workspace_id and s.email = p.email)
     order by e.next_at limit $2`,
      [campaignId, limit]
    );
    return res.rows.map((r) => ({
      id: r.enrollment_id,
      workspaceId: r.workspace_id,
      campaignId: r.campaign_id,
      stepIndex: r.step_index,
      mailboxId: r.mailbox_id,
      threadMessageId: r.thread_message_id,
      threadSubject: r.thread_subject,
      lastSentAt: r.last_sent_at ?? null,
      prospect: mapProspect(r)
    }));
  }
  async function closeSuppressedEnrollments(campaignId) {
    const res = await q(
      `update ${t.enrollments} e
        set status = case when s.reason = 'bounce' then 'bounced' else 'unsubscribed' end
       from ${t.prospects} p, ${t.suppressions} s
      where e.campaign_id = $1 and p.id = e.prospect_id
        and s.workspace_id = p.workspace_id and lower(s.email) = lower(p.email)
        and e.status in ('draft_pending_approval','active','paused')`,
      [campaignId]
    );
    return Number(res.rowCount) || 0;
  }
  async function overdueEnrollments(workspaceId, hours = 48) {
    await gate();
    const res = await q(
      `select case
              when exists (select 1 from ${t.suppressions} s where s.workspace_id = p.workspace_id and lower(s.email) = lower(p.email)) then 'suppressed'
              when e.step_index = 0 or e.first_touch_sent_at is null then 'awaitingFirstTouch'
              else 'overdue'
            end as kind,
            count(*) as n
       from ${t.enrollments} e
       join ${t.prospects} p on p.id = e.prospect_id
       join ${t.campaigns} c on c.id = e.campaign_id
      where e.workspace_id = $1 and e.status = 'active' and c.status = 'active'
        and e.next_at < now() - make_interval(hours => $2::int)
      group by 1`,
      [workspaceId, Math.max(1, Math.floor(hours))]
    );
    const out = { awaitingFirstTouch: 0, suppressed: 0, overdue: 0 };
    for (const r of res.rows) if (r.kind in out) out[r.kind] = Number(r.n) || 0;
    return out;
  }
  async function claimDueEnrollments(campaignId, limit, tickId) {
    await gate();
    await closeSuppressedEnrollments(campaignId).catch((err) => console.error("[outbound] close suppressed enrollments failed", err instanceof Error ? err.message.slice(0, 200) : err));
    const res = await q(
      `with claimed as (
       update ${t.enrollments} e
          set next_at = now() + interval '15 minutes'
        where e.id in (
          select e2.id
            from ${t.enrollments} e2
            join ${t.prospects} p on p.id = e2.prospect_id
           where e2.campaign_id = $1 and e2.status = 'active' and e2.next_at <= now()
             and e2.first_touch_sent_at is not null
             and e2.step_index > 0
             and not exists (
               select 1 from ${t.suppressions} s
                where s.workspace_id = p.workspace_id and s.email = p.email
             )
             and not exists (
               select 1 from ${t.sends} os
                where os.enrollment_id = e2.id and os.step_index = e2.step_index
             )
           order by e2.next_at
           for update of e2 skip locked
           limit $2
        )
        returning e.id, e.workspace_id, e.campaign_id, e.step_index, e.mailbox_id,
                  e.thread_message_id, e.thread_subject, e.last_sent_at, e.prospect_id
     )
     select c.id as enrollment_id, c.workspace_id, c.campaign_id, c.step_index, c.mailbox_id,
            c.thread_message_id, c.thread_subject, c.last_sent_at::text as last_sent_at,
            p.id, p.email, p.first_name, p.last_name, p.company, p.title, p.website, p.city, p.fields
       from claimed c
       join ${t.prospects} p on p.id = c.prospect_id`,
      [campaignId, limit]
    );
    void tickId;
    return res.rows.map((r) => ({
      id: r.enrollment_id,
      workspaceId: r.workspace_id,
      campaignId: r.campaign_id,
      stepIndex: r.step_index,
      mailboxId: r.mailbox_id,
      threadMessageId: r.thread_message_id,
      threadSubject: r.thread_subject,
      lastSentAt: r.last_sent_at ?? null,
      prospect: mapProspect(r)
    }));
  }
  async function claimOutboundSend(enrollmentId, stepIndex, messageId, mailboxId) {
    const res = await q(
      `insert into ${t.sends} (enrollment_id, step_index, message_id, mailbox_id)
     values ($1, $2, $3, $4)
     on conflict (enrollment_id, step_index) do nothing`,
      [enrollmentId, stepIndex, messageId, mailboxId]
    );
    return (res.rowCount ?? 0) > 0;
  }
  async function releaseOutboundSend(enrollmentId, stepIndex) {
    await q(`delete from ${t.sends} where enrollment_id = $1 and step_index = $2`, [
      enrollmentId,
      stepIndex
    ]);
  }
  async function hasOutboundSend(enrollmentId, stepIndex) {
    const res = await q(
      `select 1::text as n from ${t.sends}
      where enrollment_id = $1 and step_index = $2 limit 1`,
      [enrollmentId, stepIndex]
    );
    return Boolean(res.rows[0]);
  }
  const OUTBOUND_TICK_LOCK_KEY = 87201401;
  async function withOutboundTickLock(fn) {
    if (!opts.withAdvisoryLock) return null;
    return opts.withAdvisoryLock(OUTBOUND_TICK_LOCK_KEY, fn);
  }
  async function bumpEnrollmentNextAt(id, nextAt) {
    await q(`update ${t.enrollments} set next_at = $2 where id = $1 and status = 'active'`, [
      id,
      nextAt
    ]);
  }
  async function outboundReachSummary(workspaceId) {
    await gate();
    const res = await q(
      `select
       coalesce(nullif(trim(fields->>'county'),''), nullif(trim(city),''), nullif(trim(fields->>'state'),''), 'unknown') as region,
       count(*) filter (where coalesce(fields->>'email_status','') = 'ok'
         or (email !~* '@source\\.pending$' and coalesce(fields->>'email_status','') not in ('deduced','pending')))::text as ok,
       count(*) filter (where coalesce(fields->>'email_status','') = 'deduced')::text as deduced,
       count(*) filter (where coalesce(fields->>'email_status','') = 'pending'
         or email ~* '@source\\.pending$')::text as pending
     from ${t.prospects}
    where workspace_id = $1
      and list_name in ('Pavilion-pool', 'Pavilion-outbound')
    group by 1
    order by count(*) desc
    limit 80`,
      [workspaceId]
    );
    return res.rows.map((r) => {
      const built = buildReachRegion({
        region: r.region,
        crawlOk: Number(r.ok) || 0,
        deducedActive: Number(r.deduced) || 0,
        pendingEmailResolve: Number(r.pending) || 0
      });
      return {
        ...built,
        total: built.metroTotal,
        ok: built.crawlOk,
        deduced: built.deducedActive,
        pending: built.pendingEmailResolve
      };
    });
  }
  async function ensureFocusEnrollment(input) {
    await gate();
    const existing = await q(
      `select id, campaign_id from ${t.enrollments}
      where workspace_id = $1 and prospect_id = $2
        and status in ('draft_pending_approval', 'active')
        and step_index = 0 and first_touch_sent_at is null
      order by case when status = 'draft_pending_approval' then 0 else 1 end, created_at desc
      limit 1`,
      [input.workspaceId, input.prospectId]
    );
    if (existing.rows[0]) {
      return { enrollmentId: existing.rows[0].id, campaignId: existing.rows[0].campaign_id };
    }
    const campaigns = await listCampaigns(input.workspaceId);
    const chosen = input.campaignId && campaigns.find((c) => c.id === input.campaignId && c.steps[0]) || campaigns.find((c) => c.status === "active" && c.steps[0]) || campaigns.find((c) => c.steps[0]);
    if (!chosen) return null;
    const id = newId("enr");
    await q(
      `insert into ${t.enrollments} (id, workspace_id, campaign_id, prospect_id, next_at, status, step_index)
     values ($1,$2,$3,$4,now(),'draft_pending_approval',0)
     on conflict (campaign_id, prospect_id) do update set
       status = case
         when ${t.enrollments}.first_touch_sent_at is null
           and ${t.enrollments}.status in ('draft_pending_approval','active','paused')
         then 'draft_pending_approval'
         else ${t.enrollments}.status
       end,
       step_index = case
         when ${t.enrollments}.first_touch_sent_at is null
           and ${t.enrollments}.status in ('draft_pending_approval','active','paused')
         then 0
         else ${t.enrollments}.step_index
       end
     where ${t.enrollments}.first_touch_sent_at is null`,
      [id, input.workspaceId, chosen.id, input.prospectId]
    );
    const again = await q(
      `select id, campaign_id from ${t.enrollments}
      where workspace_id = $1 and prospect_id = $2 and campaign_id = $3
        and status in ('draft_pending_approval', 'active')
        and step_index = 0 and first_touch_sent_at is null
      order by created_at desc limit 1`,
      [input.workspaceId, input.prospectId, chosen.id]
    );
    const row = again.rows[0];
    return row ? { enrollmentId: row.id, campaignId: row.campaign_id } : null;
  }
  async function mailboxAlreadyEmailedProspect(input) {
    await gate();
    const email = String(input.email || "").trim().toLowerCase();
    if (!email) return false;
    const res = await q(
      `select 1::text as n from ${t.messages}
      where workspace_id = $1 and mailbox_id = $2 and direction = 'out'
        and lower(to_email) = $3
      limit 1`,
      [input.workspaceId, input.mailboxId, email]
    );
    return Boolean(res.rows[0]);
  }
  async function prospectHasFirstTouch(input) {
    await gate();
    const res = await q(
      `select 1::text as n from ${t.enrollments}
      where workspace_id = $1 and prospect_id = $2 and first_touch_sent_at is not null
      limit 1`,
      [input.workspaceId, input.prospectId]
    );
    return Boolean(res.rows[0]);
  }
  async function stampFirstTouchFromSent(input) {
    await gate();
    const email = String(input.email || "").trim().toLowerCase();
    if (!email) return null;
    const prospect = await q(
      `select id from ${t.prospects} where workspace_id = $1 and lower(email) = $2 limit 1`,
      [input.workspaceId, email]
    );
    const prospectId = prospect.rows[0]?.id;
    if (!prospectId) return null;
    if (await prospectHasFirstTouch({ workspaceId: input.workspaceId, prospectId })) {
      return { prospectId, already: true };
    }
    await ensureFocusEnrollment({
      workspaceId: input.workspaceId,
      prospectId,
      campaignId: input.campaignId || null
    });
    const activated = await markFirstTouchSent({
      workspaceId: input.workspaceId,
      prospectId,
      mailboxId: input.mailboxId,
      messageId: input.messageId || `sent-backfill:${email}`,
      subject: input.subject || "First touch (from Sent)"
    });
    if (activated && input.sentAt) {
      await q(
        `update ${t.enrollments} set first_touch_sent_at = $2, last_sent_at = $2 where id = $1`,
        [activated.enrollmentId, input.sentAt]
      );
    }
    return activated ? { prospectId, enrollmentId: activated.enrollmentId } : { prospectId, already: false };
  }
  async function markFirstTouchSent(input) {
    await gate();
    const found = await q(
      `select e.id, e.campaign_id, c.steps
       from ${t.enrollments} e
       join ${t.campaigns} c on c.id = e.campaign_id
      where e.workspace_id = $1
        and e.prospect_id = $2
        and e.status in ('draft_pending_approval', 'active')
        and e.step_index = 0
        and e.first_touch_sent_at is null
      order by case when e.status = 'draft_pending_approval' then 0 else 1 end, e.created_at desc
      limit 1`,
      [input.workspaceId, input.prospectId]
    );
    const row = found.rows[0];
    if (!row) return null;
    const steps = Array.isArray(row.steps) ? row.steps : [];
    const fu = steps[1];
    const delayDays = typeof fu?.delayDays === "number" ? fu.delayDays : 3;
    const nextAt = new Date(Date.now() + delayDays * 864e5);
    await q(
      `update ${t.enrollments} set
       status = 'active',
       first_touch_sent_at = now(),
       last_sent_at = now(),
       step_index = 1,
       mailbox_id = $2,
       thread_message_id = $3,
       thread_subject = $4,
       next_at = $5
     where id = $1`,
      [row.id, input.mailboxId, input.messageId, input.subject, nextAt.toISOString()]
    );
    return { enrollmentId: row.id, campaignId: row.campaign_id, nextAt: nextAt.toISOString() };
  }
  const cronBlocked = ["demo", ...opts.cronBlockedWorkspaces || []].map((w) => String(w || "").trim().toLowerCase()).filter(Boolean);
  function outboundCronAllowsWorkspace(workspaceId) {
    const id = String(workspaceId || "").trim().toLowerCase();
    if (!id) return false;
    if (opts.cronAllowWorkspaces) {
      return opts.cronAllowWorkspaces.map((w) => w.toLowerCase()).includes(id);
    }
    return !cronBlocked.some((w) => w.endsWith("*") ? id.startsWith(w.slice(0, -1)) : id === w);
  }
  async function activeCampaigns() {
    await gate();
    const res = await q(`select * from ${t.campaigns} where status = 'active'`);
    return res.rows.map(mapCampaign).filter((c) => outboundCronAllowsWorkspace(c.workspaceId));
  }
  async function recordOutbound(input) {
    const source = input.source || (input.campaignId ? "campaign" : "manual_gmail");
    const generation = opts.generationColumn ? outboundSentGeneration(input.generation) : null;
    await q(
      `insert into ${t.messages}
       (id, workspace_id, campaign_id, enrollment_id, mailbox_id, direction, message_id, in_reply_to, from_email, to_email, subject, body, step_index, variant_index, read, source, created_at${opts.generationColumn ? ", generation_json" : ""})
     values ($1,$2,$3,$4,$5,'out',$6,$7,$8,$9,$10,$11,$12,$13,true,$14, coalesce($15::timestamptz, now())${opts.generationColumn ? ", $16::jsonb" : ""})
     on conflict (mailbox_id, message_id) where message_id is not null do update set
       source = case
         when ${t.messages}.source in ('manual_gmail', '') and excluded.source = 'focus' then 'focus'
         else ${t.messages}.source
       end,
       campaign_id = coalesce(${t.messages}.campaign_id, excluded.campaign_id),
       enrollment_id = coalesce(${t.messages}.enrollment_id, excluded.enrollment_id),
       step_index = coalesce(${t.messages}.step_index, excluded.step_index)`,
      [
        newId("msg"),
        input.workspaceId,
        input.campaignId,
        input.enrollmentId,
        input.mailboxId,
        input.messageId,
        input.inReplyTo,
        input.fromEmail,
        input.toEmail,
        input.subject,
        input.body,
        input.stepIndex,
        input.variantIndex,
        source,
        input.sentAt || null,
        ...opts.generationColumn ? [generation ? JSON.stringify(generation) : null] : []
      ]
    );
    await q(`update ${t.mailboxes} set last_sent_at = now() where id = $1`, [input.mailboxId]);
    if (source !== "manual_gmail") {
      await deskEvent({
        step: "sent",
        workspaceId: input.workspaceId,
        objectId: outboundDeskObjectId(input.toEmail),
        source,
        request: `${source === "campaign" ? `Campaign step ${(input.stepIndex ?? 0) + 1}` : "Focus"} email: ${input.subject.slice(0, 160)}`,
        meta: {
          messageId: input.messageId,
          campaignId: input.campaignId,
          stepIndex: input.stepIndex,
          ...generation ? { kitId: generation.kitId, presetId: generation.presetId, edited: generation.edited === true } : {}
        }
      });
    }
  }
  async function deskEvent(e) {
    if (!opts.onDeskEvent) return;
    try {
      await opts.onDeskEvent(e);
    } catch {
    }
  }
  async function advanceEnrollment(input) {
    const res = await q(
      `update ${t.enrollments} set
       step_index = $2,
       next_at = coalesce($3, next_at),
       status = case when $3::timestamptz is null then 'finished' else status end,
       mailbox_id = $4,
       thread_message_id = coalesce(thread_message_id, $5),
       thread_subject = coalesce(thread_subject, $6),
       last_sent_at = now()
     where id = $1
       and ($7::int is null or step_index = $7)`,
      [
        input.id,
        input.nextStepIndex,
        input.nextAt,
        input.mailboxId,
        input.threadMessageId,
        input.threadSubject,
        input.expectedStepIndex ?? null
      ]
    );
    return (res.rowCount ?? 0) > 0;
  }
  async function setEnrollmentStatus(id, status) {
    await q(
      `update ${t.enrollments} set status = $2
      where id = $1 and status in ('draft_pending_approval','active','paused')`,
      [id, status]
    );
  }
  async function suppress(workspaceId, email, reason) {
    const addr = email.trim().toLowerCase();
    if (!addr.includes("@")) return;
    if (/@(auraflux\.co|onpavilion\.com|businessrocket\.ai|hskrg\.com)$/i.test(addr)) return;
    await q(
      `insert into ${t.suppressions} (workspace_id, email, reason) values ($1, $2, $3)
     on conflict (workspace_id, email) do update set reason = excluded.reason`,
      [workspaceId, addr, reason]
    );
    await q(
      `update ${t.enrollments} e set status = case when $3 = 'bounce' then 'bounced' else 'unsubscribed' end
     from ${t.prospects} p
     where p.id = e.prospect_id and p.workspace_id = $1 and lower(p.email) = $2
       and e.status in ('draft_pending_approval','active','paused','replied')`,
      [workspaceId, addr, reason]
    );
    if (reason === "bounce") {
      await q(
        `update ${t.activities} a
          set notes = 'bounce'
         from ${t.prospects} p
        where p.id = a.prospect_id and p.workspace_id = $1 and lower(p.email) = $2
          and a.kind = 'email' and coalesce(a.notes, '') <> 'bounce'`,
        [workspaceId, addr]
      );
    }
    if (opts.pushCrmSuppression) await opts.pushCrmSuppression(addr, reason);
  }
  async function unsubscribeEmail(workspaceId, email) {
    await gate();
    await suppress(workspaceId, email, "unsubscribe");
  }
  async function matchInbound(mailbox, input) {
    const emails = [input.fromEmail, ...input.candidates].map((e) => e.trim().toLowerCase()).filter(Boolean);
    const byMessageId = async (ids) => {
      const unique = [...new Set(ids.map((id) => id.trim()).filter(Boolean))];
      if (!unique.length) return null;
      const res = await q(
        `select enrollment_id, campaign_id, to_email from ${t.messages}
       where mailbox_id = $1 and direction = 'out' and message_id = any($2)
       order by created_at desc nulls last limit 1`,
        [mailbox.id, unique]
      );
      const row = res.rows[0];
      return row ? { enrollmentId: row.enrollment_id, campaignId: row.campaign_id, prospectEmail: row.to_email } : null;
    };
    const byAddress = async (addrs) => {
      const unique = [...new Set(addrs.map((e) => e.trim().toLowerCase()).filter(Boolean))];
      if (!unique.length) return null;
      const statuses = input.forBounce ? ["draft_pending_approval", "active", "paused", "replied", "bounced", "completed", "unsubscribed"] : ["draft_pending_approval", "active", "paused", "replied"];
      const res = await q(
        `select e.id as enrollment_id, e.campaign_id, p.email
         from ${t.enrollments} e
         join ${t.prospects} p on p.id = e.prospect_id
        where e.workspace_id = $1
          and lower(p.email) = any($2)
          and e.status = any($4)
        order by
          case when e.mailbox_id = $3 then 0 else 1 end,
          case e.status when 'active' then 0 when 'paused' then 1 when 'draft_pending_approval' then 2 else 3 end,
          e.last_sent_at desc nulls last
        limit 1`,
        [mailbox.workspaceId, unique, mailbox.id, statuses]
      );
      const row = res.rows[0];
      if (row) return { enrollmentId: row.enrollment_id, campaignId: row.campaign_id, prospectEmail: row.email };
      if (!input.forBounce) return null;
      const out = await q(
        `select enrollment_id, campaign_id, to_email from ${t.messages}
        where workspace_id = $1 and direction = 'out' and lower(to_email) = any($2)
        order by created_at desc nulls last limit 1`,
        [mailbox.workspaceId, unique]
      );
      const sent = out.rows[0];
      if (sent) return { enrollmentId: sent.enrollment_id, campaignId: sent.campaign_id, prospectEmail: sent.to_email };
      const prospect = await q(
        `select email from ${t.prospects}
        where workspace_id = $1 and lower(email) = any($2) limit 1`,
        [mailbox.workspaceId, unique]
      );
      return prospect.rows[0] ? { enrollmentId: null, campaignId: null, prospectEmail: prospect.rows[0].email } : null;
    };
    const fromIds = await byMessageId([
      ...input.inReplyTo ? [input.inReplyTo] : [],
      ...input.originalMessageIds ?? []
    ]);
    if (fromIds) {
      const fallback = await byAddress([fromIds.prospectEmail, ...emails]);
      return fallback ?? fromIds;
    }
    return byAddress(emails);
  }
  async function recordInbound(input) {
    const res = await q(
      `insert into ${t.messages}
       (id, workspace_id, campaign_id, enrollment_id, mailbox_id, direction, message_id, in_reply_to, from_email, to_email, subject, body, classification)
     values ($1,$2,$3,$4,$5,'in',$6,$7,$8,$9,$10,$11,$12)
     on conflict do nothing`,
      [
        newId("msg"),
        input.workspaceId,
        input.campaignId,
        input.enrollmentId,
        input.mailboxId,
        input.messageId,
        input.inReplyTo,
        input.fromEmail,
        input.toEmail,
        input.subject.slice(0, 500),
        input.body.slice(0, 2e4),
        input.classification
      ]
    );
    return (res.rowCount ?? 0) > 0;
  }
  const SENT_SOURCES = /* @__PURE__ */ new Set(["", "focus", "campaign", "crm_drip", "manual_gmail"]);
  const SENT_STATUSES = /* @__PURE__ */ new Set(["", "sent", "failed", "bounced", "replied", "unsubscribed"]);
  function sentFilters(input) {
    const source = SENT_SOURCES.has(input.source || "") ? input.source || "" : "";
    const status = SENT_STATUSES.has(input.status || "") ? input.status || "" : "";
    const q2 = (input.q || "").trim().slice(0, 120);
    return { source, status, q: q2 };
  }
  async function recordSendFailure(input) {
    await gate();
    const reason = input.reason.trim().slice(0, 500);
    if (!reason) return;
    let toEmail = (input.toEmail || "").trim().toLowerCase();
    let company = (input.company || "").trim();
    const prospectId = input.prospectId || null;
    if ((!toEmail || !company) && prospectId) {
      const row = await q(
        `select email, company from ${t.prospects} where workspace_id = $1 and id = $2 limit 1`,
        [input.workspaceId, prospectId]
      );
      if (row.rows[0]) {
        if (!toEmail) toEmail = row.rows[0].email.trim().toLowerCase();
        if (!company) company = row.rows[0].company || "";
      }
    }
    if (!toEmail) return;
    const dup = await q(
      `select 1 from ${t.send_failures}
      where workspace_id = $1 and lower(to_email) = $2 and reason = $3
        and created_at > now() - interval '10 minutes'
      limit 1`,
      [input.workspaceId, toEmail, reason]
    );
    if (dup.rows[0]) return;
    await q(
      `insert into ${t.send_failures}
       (id, workspace_id, prospect_id, mailbox_id, to_email, company, subject, body, source, step_index, reason)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [
        newId("fail"),
        input.workspaceId,
        prospectId,
        input.mailboxId || null,
        toEmail,
        company.slice(0, 300),
        (input.subject || "").slice(0, 300),
        (input.body || "").slice(0, 2e4),
        input.source || "focus",
        input.stepIndex ?? null,
        reason
      ]
    );
    await deskEvent({
      step: input.skipped ? "skipped" : "failed",
      workspaceId: input.workspaceId,
      objectId: outboundDeskObjectId(toEmail),
      source: input.source || "focus",
      request: `${input.source === "campaign" ? `Campaign step ${(input.stepIndex ?? 0) + 1}` : "Focus"} email${input.subject ? `: ${input.subject.slice(0, 160)}` : ""}`,
      reason,
      meta: { prospectId, mailboxId: input.mailboxId || null, stepIndex: input.stepIndex ?? null }
    });
  }
  async function listSent(input) {
    await gate();
    const filters = sentFilters(input);
    let dripEvents = null;
    let dripOptins = null;
    let dripSteps = null;
    if (opts.dripTables) {
      const drip = await q(`select to_regclass('public.${opts.dripTables.events}')::text as n`);
      if (drip.rows[0]?.n) {
        dripEvents = opts.dripTables.events;
        dripOptins = opts.dripTables.optins;
        dripSteps = opts.dripTables.steps;
      }
    }
    const res = await q(outboundSentListSql({
      messages: t.messages,
      prospects: t.prospects,
      suppressions: t.suppressions,
      failures: t.send_failures,
      activities: t.activities,
      dripEvents,
      dripOptins,
      dripSteps
    }), [input.workspaceId, input.date, filters.source, filters.status, filters.q, 200]);
    return res.rows.map((r) => ({
      id: r.id,
      sentAt: r.sent_at instanceof Date ? r.sent_at.toISOString() : String(r.sent_at),
      toEmail: r.to_email,
      company: r.company || "",
      subject: r.subject || "",
      source: r.source,
      stepIndex: Number(r.step_index) || 0,
      status: r.status,
      reason: r.reason || "",
      prospectId: r.prospect_id
    }));
  }
  async function sentDeskSummary(workspaceId) {
    await gate();
    const boxes = await q(
      `select mb.email, mb.daily_cap,
            (select count(*)::text from ${t.messages} m
              where m.mailbox_id = mb.id and m.direction = 'out'
                and (m.created_at at time zone 'America/New_York')::date
                    = (now() at time zone 'America/New_York')::date) as n
       from ${t.mailboxes} mb
      where mb.workspace_id = $1
      order by mb.email`,
      [workspaceId]
    );
    const failed = await q(
      `select count(*)::text as n from ${t.send_failures}
      where workspace_id = $1
        and (created_at at time zone 'America/New_York')::date
            = (now() at time zone 'America/New_York')::date`,
      [workspaceId]
    );
    return {
      mailboxes: boxes.rows.map((r) => ({
        email: r.email,
        sentToday: Number(r.n) || 0,
        cap: r.daily_cap > 0 ? r.daily_cap : 50
      })),
      failedToday: Number(failed.rows[0]?.n) || 0
    };
  }
  async function sentTimeline(workspaceId, prospectId) {
    if (!prospectId) return [];
    const res = await q(
      `select id, created_at, kind, outcome, subject, notes
       from ${t.activities}
      where workspace_id = $1 and prospect_id = $2
      order by created_at desc
      limit 40`,
      [workspaceId, prospectId]
    );
    return res.rows.map((r) => ({
      id: r.id,
      at: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
      kind: r.kind,
      outcome: r.outcome || "",
      subject: r.subject || "",
      notes: r.notes || ""
    }));
  }
  async function getSent(workspaceId, id) {
    await gate();
    if (id.startsWith("drip:")) {
      if (!opts.dripTables) return null;
      const eventId = id.slice(5);
      const dripEvents = ident(opts.dripTables.events);
      const dripOptins = ident(opts.dripTables.optins);
      const dripSteps = ident(opts.dripTables.steps);
      const res2 = await q(
        `select 'drip:' || e.id::text as id, e.created_at as sent_at, o.email as to_email,
              coalesce(nullif(p.company, ''), nullif(o.first_name, ''), '') as company,
              coalesce(st.subject, '') as subject, coalesce(st.body, '') as body, e.step_index,
              case when o.status = 'unsubscribed' then 'unsubscribed' else 'sent' end as status,
              p.id as prospect_id
         from ${dripEvents} e
         join ${dripOptins} o on o.id = e.subscriber_id
         left join ${dripSteps} st on st.campaign_id = e.campaign_id and st.step_index = e.step_index
         left join lateral (
           select id, company from ${t.prospects} where lower(email) = lower(o.email) limit 1
         ) p on true
        where e.id::text = $1 and e.event_type = 'sent'
        limit 1`,
        [eventId]
      );
      const row2 = res2.rows[0];
      if (!row2) return null;
      return {
        id: row2.id,
        sentAt: row2.sent_at instanceof Date ? row2.sent_at.toISOString() : String(row2.sent_at),
        toEmail: row2.to_email,
        company: row2.company || "",
        subject: row2.subject || "",
        body: row2.body || "",
        source: "crm_drip",
        stepIndex: Number(row2.step_index) || 0,
        status: row2.status,
        reason: "",
        timeline: await sentTimeline(workspaceId, row2.prospect_id)
      };
    }
    if (id.startsWith("fail")) {
      const res2 = await q(
        `select id, created_at, to_email, company, subject, body, source, step_index, reason, prospect_id
         from ${t.send_failures}
        where workspace_id = $1 and id = $2
        limit 1`,
        [workspaceId, id]
      );
      const row2 = res2.rows[0];
      if (!row2) return null;
      return {
        id: row2.id,
        sentAt: row2.created_at instanceof Date ? row2.created_at.toISOString() : String(row2.created_at),
        toEmail: row2.to_email,
        company: row2.company || "",
        subject: row2.subject || "",
        body: row2.body || "",
        source: row2.source,
        stepIndex: Number(row2.step_index) || 0,
        status: "failed",
        reason: row2.reason,
        timeline: await sentTimeline(workspaceId, row2.prospect_id)
      };
    }
    const res = await q(
      `select m.id, m.created_at, m.to_email,
            coalesce(nullif(p.company, ''), '') as company,
            m.subject, m.body, coalesce(nullif(m.source, ''), 'manual_gmail') as source, m.step_index,
            p.id as prospect_id,
            case
              when exists (
                select 1 from ${t.suppressions} s
                 where s.workspace_id = m.workspace_id and lower(s.email) = lower(m.to_email)
                   and s.reason in ('bounce', 'bounced')
              ) then 'bounced'
              when exists (
                select 1 from ${t.suppressions} s
                 where s.workspace_id = m.workspace_id and lower(s.email) = lower(m.to_email)
                   and s.reason in ('unsubscribe', 'unsubscribed')
              ) then 'unsubscribed'
              when exists (
                select 1 from ${t.messages} i
                 where i.workspace_id = m.workspace_id and i.direction = 'in'
                   and lower(i.from_email) = lower(m.to_email) and i.created_at >= m.created_at
              ) or exists (
                select 1 from ${t.suppressions} s
                 where s.workspace_id = m.workspace_id and lower(s.email) = lower(m.to_email) and s.reason = 'reply'
              ) then 'replied'
              else 'sent'
            end as status
       from ${t.messages} m
       left join lateral (
         select id, company from ${t.prospects}
          where workspace_id = m.workspace_id and lower(email) = lower(m.to_email) limit 1
       ) p on true
      where m.workspace_id = $1 and m.id = $2 and m.direction = 'out'
      limit 1`,
      [workspaceId, id]
    );
    const row = res.rows[0];
    if (!row) return null;
    return {
      id: row.id,
      sentAt: row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
      toEmail: row.to_email,
      company: row.company || "",
      subject: row.subject || "",
      body: row.body || "",
      source: row.source,
      stepIndex: Number(row.step_index) || 0,
      status: row.status,
      reason: "",
      timeline: await sentTimeline(workspaceId, row.prospect_id)
    };
  }
  async function listInbox(workspaceId, filter, limit = 100) {
    await gate();
    const res = await q(
      `select m.id, m.campaign_id, c.name as campaign_name, m.mailbox_id, mb.email as mailbox_email, m.from_email,
       m.subject, m.body, m.classification, m.read, m.created_at, p.first_name, p.last_name, p.company
     from ${t.messages} m
     left join ${t.campaigns} c on c.id = m.campaign_id
     left join ${t.mailboxes} mb on mb.id = m.mailbox_id
     left join ${t.prospects} p on p.workspace_id = m.workspace_id and p.email = m.from_email
     where m.workspace_id = $1 and m.direction = 'in'
       and (
         ($2::text is null and coalesce(m.classification, 'reply') <> 'bounce')
         or ($2 = 'unread' and not m.read and coalesce(m.classification, 'reply') <> 'bounce')
         or ($2 is not null and $2 <> 'unread' and m.classification = $2)
       )
     order by m.created_at desc limit $3`,
      [workspaceId, filter, limit]
    );
    return res.rows.map((r) => ({
      id: r.id,
      campaignId: r.campaign_id,
      campaignName: r.campaign_name,
      mailboxId: r.mailbox_id,
      mailboxEmail: r.mailbox_email,
      fromEmail: r.from_email,
      subject: r.subject,
      body: r.body,
      classification: r.classification,
      read: r.read,
      createdAt: iso(r.created_at) ?? "",
      prospectName: [r.first_name, r.last_name].filter(Boolean).join(" ") || null,
      company: r.company
    }));
  }
  async function listMailboxThread(workspaceId, mailboxId, counterparty, limit = 200) {
    await gate();
    const res = await q(
      `select id, direction, from_email, to_email, subject, body, created_at, message_id from ${t.messages}
     where workspace_id = $1 and mailbox_id = $2
       and ((direction = 'in' and lower(from_email) = $3) or (direction = 'out' and lower(to_email) = $3))
     order by created_at asc limit $4`,
      [workspaceId, mailboxId, counterparty.toLowerCase(), limit]
    );
    return res.rows.map((r) => ({
      id: r.id,
      direction: r.direction,
      fromEmail: r.from_email,
      toEmail: r.to_email ?? "",
      subject: r.subject,
      body: r.body,
      createdAt: iso(r.created_at) ?? "",
      messageId: r.message_id
    }));
  }
  async function getInboundMessage(workspaceId, id) {
    await gate();
    const res = await q(
      `select id, mailbox_id, campaign_id, enrollment_id, message_id, from_email, subject from ${t.messages}
     where workspace_id = $1 and id = $2 and direction = 'in'`,
      [workspaceId, id]
    );
    return res.rows[0] ?? null;
  }
  async function markRead(workspaceId, id, read) {
    await gate();
    await q(`update ${t.messages} set read = $3 where workspace_id = $1 and id = $2`, [workspaceId, id, read]);
  }
  async function setClassification(workspaceId, id, cls) {
    await gate();
    await q(`update ${t.messages} set classification = $3 where workspace_id = $1 and id = $2`, [workspaceId, id, cls]);
  }
  const reviewTable = t.messages.endsWith("_messages") ? t.messages.replace(/_messages$/, "_mail_review") : `${t.messages}_mail_review`;
  if (!/^[a-z][a-z0-9_]*$/.test(reviewTable)) {
    throw new Error(`Outbound review table name is not safe: ${reviewTable}`);
  }
  const PLATFORM_NOTIFY_FROM = /^(noreply@business-updates\.facebook\.com|notification@facebookmail\.com|security@facebookmail\.com|businessprofile-noreply@google\.com|sc-noreply@google\.com|analytics-noreply@google\.com)$/i;
  function reviewBrandLabel(brand) {
    const normalized = normalizeReviewBrand(brand);
    if (normalized) return OUTBOUND_BRAND_LABELS[normalized];
    const raw = String(brand || "").trim();
    return raw || "Unknown";
  }
  function isOwnBrandReviewEmail(email) {
    return isBrandDomainEmail(email);
  }
  let reviewReady = null;
  const reviewBackfilled = /* @__PURE__ */ new Set();
  async function ensureReviewTable() {
    reviewReady ?? (reviewReady = (async () => {
      await q(
        `create table if not exists ${reviewTable} (
        id text primary key,
        workspace_id text not null,
        email text not null,
        brand text not null default '',
        campaign_id text,
        campaign_name text not null default '',
        kind text not null,
        reason text not null default '',
        suggested_email text not null default '',
        ooo_until text not null default '',
        status text not null default 'open',
        source text not null default '',
        defer_count int not null default 0,
        created_at timestamptz not null default now(),
        resolved_by text not null default '',
        resolved_at timestamptz,
        replaced_with text not null default '',
        source_message_id text not null default ''
      )`
      );
      await q(`alter table ${reviewTable} add column if not exists resolved_by text not null default ''`);
      await q(`alter table ${reviewTable} add column if not exists resolved_at timestamptz`);
      await q(`alter table ${reviewTable} add column if not exists replaced_with text not null default ''`);
      await q(`alter table ${reviewTable} add column if not exists source_message_id text not null default ''`);
      await q(
        `create unique index if not exists ${reviewTable}_email_kind on ${reviewTable} (workspace_id, email, kind) where status = 'open'`
      );
    })().catch((err) => {
      reviewReady = null;
      throw err;
    }));
    await reviewReady;
  }
  function mapReview(row) {
    const pick = rankSuggestedEmails(row.reason || "", [row.email]);
    const suggestedEmail = (row.suggested_email || pick.suggestedEmail || "").trim().toLowerCase();
    const alternatives = pick.alternatives.filter((addr) => addr !== suggestedEmail);
    return {
      id: row.id,
      email: row.email,
      brand: reviewBrandLabel(row.brand),
      campaignName: row.campaign_name,
      kind: row.kind,
      reason: row.reason,
      suggestedEmail,
      suggestedAlternatives: alternatives,
      oooUntil: row.ooo_until,
      createdAt: row.created_at,
      suppressed: Boolean(row.suppressed),
      status: String(row.status || "open"),
      resolvedBy: row.resolved_by || void 0,
      resolvedAt: row.resolved_at || void 0,
      replacedWith: row.replaced_with || void 0
    };
  }
  async function suppressEverywhere(email, reason) {
    const addr = email.trim().toLowerCase();
    if (!addr.includes("@")) return;
    if (/@(auraflux\.co|onpavilion\.com|businessrocket\.ai|hskrg\.com)$/i.test(addr)) return;
    if (/mailer-daemon|postmaster/i.test(addr)) return;
    await gate();
    await q(
      `insert into ${t.suppressions} (workspace_id, email, reason)
     select distinct workspace_id, $1, $2 from (
       select workspace_id from ${t.prospects}
       union select workspace_id from ${t.mailboxes}
       union select workspace_id from ${t.campaigns}
     ) workspaces
     on conflict (workspace_id, email) do update set reason = excluded.reason`,
      [addr, reason]
    );
    const status = reason === "bounce" ? "bounced" : "paused";
    await q(
      `update ${t.enrollments} e set status = $2
       from ${t.prospects} p
      where p.id = e.prospect_id and lower(p.email) = $1
        and e.status in ('draft_pending_approval','active','paused','replied')`,
      [addr, status]
    );
  }
  async function noteMailReview(input) {
    const email = input.email.trim().toLowerCase();
    if (!email.includes("@") || !input.kind) return { deferCount: 0 };
    if (isOwnBrandReviewEmail(email) || PLATFORM_NOTIFY_FROM.test(email)) return { deferCount: 0 };
    await gate();
    await ensureReviewTable();
    const sourceMessageId = normalizeMessageId(input.sourceMessageId || "") || "";
    if (input.source === "fixture") {
      const prior2 = await q(
        `select id, status from ${reviewTable} where workspace_id = $1 and email = $2 and kind = $3
        order by case when status = 'open' then 0 else 1 end, created_at desc
        limit 1`,
        [input.workspaceId, email, input.kind]
      );
      if (prior2.rows[0]) return { deferCount: 0 };
    }
    let campaignName = "";
    if (input.campaignId) {
      const named = await q(`select name from ${t.campaigns} where id = $1`, [input.campaignId]);
      campaignName = named.rows[0]?.name ?? "";
    }
    const existing = await q(
      `select id, defer_count, kind from ${reviewTable}
      where workspace_id = $1 and lower(email) = $2 and status = 'open'
      order by created_at desc
      limit 1`,
      [input.workspaceId, email]
    );
    const prior = Number(existing.rows[0]?.defer_count ?? 0);
    const deferCount = input.kind === "Deferred" && input.source === "sync" ? prior + 1 : Math.max(prior, input.kind === "Deferred" ? 1 : 0);
    const suggested = (input.suggestedEmail ?? "").trim().toLowerCase() || rankSuggestedEmails(input.reason, [email]).suggestedEmail;
    if (existing.rows[0]) {
      const nextKind = existing.rows[0].kind === "Bounced" && input.kind === "Deferred" ? "Bounced" : input.kind;
      await q(
        `update ${reviewTable}
          set kind = $2,
              brand = case when $8 = '' then brand else $8 end,
              reason = $3,
              suggested_email = case when $4 = '' then suggested_email else $4 end,
              ooo_until = case when $5 = '' then ooo_until else $5 end,
              campaign_name = case when $6 = '' then campaign_name else $6 end,
              defer_count = $7,
              source_message_id = case when $9 = '' then source_message_id else $9 end
        where id = $1`,
        [
          existing.rows[0].id,
          nextKind,
          input.reason.slice(0, 4e3),
          suggested,
          input.oooUntil ?? "",
          campaignName,
          deferCount,
          reviewBrandLabel(input.brand),
          sourceMessageId
        ]
      );
      await q(
        `update ${reviewTable}
          set status = 'dismissed'
        where workspace_id = $1 and lower(email) = $2 and status = 'open' and id <> $3`,
        [input.workspaceId, email, existing.rows[0].id]
      );
      return { deferCount };
    }
    const resolved = await q(
      `select id, coalesce(source_message_id, '') as source_message_id from ${reviewTable}
      where workspace_id = $1 and lower(email) = $2
        and status in ('done', 'dismissed', 'replaced')
      order by coalesce(resolved_at, created_at) desc
      limit 20`,
      [input.workspaceId, email]
    );
    if (resolved.rows.length) {
      const sameMessage = sourceMessageId ? resolved.rows.some((row) => normalizeMessageId(row.source_message_id) === sourceMessageId) : false;
      if (!sourceMessageId || sameMessage) return { deferCount: 0 };
    }
    await q(
      `insert into ${reviewTable}
      (id, workspace_id, email, brand, campaign_id, campaign_name, kind, reason, suggested_email, ooo_until, status, source, defer_count, source_message_id)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,'open',$11,$12,$13)`,
      [
        newId("rev"),
        input.workspaceId,
        email,
        reviewBrandLabel(input.brand),
        input.campaignId ?? null,
        campaignName,
        input.kind,
        input.reason.slice(0, 4e3),
        suggested,
        input.oooUntil ?? "",
        input.source,
        deferCount,
        sourceMessageId
      ]
    );
    return { deferCount };
  }
  function normalizeReviewBrand(brand) {
    const raw = String(brand || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
    if (raw.includes("auraflux") || raw === "af") return "auraflux";
    if (raw.includes("businessrocket") || raw === "br") return "businessrocket";
    if (raw.includes("pavilion") || raw === "op" || raw === "onpavilion") return "pavilion";
    return "";
  }
  async function ensureFixtureOpen(input) {
    const email = input.email.trim().toLowerCase();
    const prior = await q(
      `select id, status, kind from ${reviewTable}
        where workspace_id = $1 and lower(email) = $2
          and (kind = $3 or status = 'open' or status in ('done', 'dismissed', 'replaced'))
        order by
          case when status = 'open' then 0
               when kind = $3 and status in ('done', 'dismissed', 'replaced') then 1
               when kind = $3 then 2
               else 3 end,
          created_at desc
        limit 1`,
      [input.workspaceId, email, input.kind]
    );
    if (prior.rows[0]) {
      if (["done", "dismissed", "replaced"].includes(prior.rows[0].status)) return;
      await q(
        `update ${reviewTable}
            set kind = $2,
                brand = $3,
                reason = $4,
                suggested_email = case when $5 = '' then suggested_email else $5 end,
                source = 'fixture'
          where id = $1 and status = 'open'`,
        [
          prior.rows[0].id,
          input.kind,
          reviewBrandLabel(input.brand),
          input.reason.slice(0, 4e3),
          (input.suggestedEmail ?? "").trim().toLowerCase()
        ]
      );
      await q(
        `update ${reviewTable}
            set status = 'dismissed'
          where workspace_id = $1 and lower(email) = $2 and status = 'open' and id <> $3`,
        [input.workspaceId, email, prior.rows[0].id]
      );
      return;
    }
    await noteMailReview({
      workspaceId: input.workspaceId,
      brand: reviewBrandLabel(input.brand),
      email,
      kind: input.kind,
      reason: input.reason,
      suggestedEmail: input.suggestedEmail,
      source: "fixture"
    });
  }
  async function seedReviewFixtures(workspaceId, brand) {
    const b = normalizeReviewBrand(brand);
    if (b === "auraflux" || !b) {
      if (b === "auraflux") {
        await q(
          `update ${reviewTable}
              set status = 'dismissed'
            where workspace_id = $1
              and status = 'open'
              and source = 'fixture'
              and lower(email) in ('info@c2operations.com', 'info@wwespta.org')`,
          [workspaceId]
        );
      }
      return;
    }
    if (b === "businessrocket") {
      await q(
        `update ${reviewTable}
            set status = 'dismissed'
          where workspace_id = $1
            and status = 'open'
            and source = 'fixture'
            and lower(email) = 'info@wwespta.org'`,
        [workspaceId]
      );
      await ensureFixtureOpen({
        workspaceId,
        brand: b,
        email: "info@c2operations.com",
        kind: "Bounced",
        reason: "451 4.4.4 Mail received as unauthenticated, incoming to a recipient domain configured in a hosted tenant which has no mail-enabled subscriptions. Action: failed."
      });
      await suppressEverywhere("info@c2operations.com", "bounce");
      return;
    }
    if (b === "pavilion") {
      await q(
        `update ${reviewTable}
            set status = 'dismissed'
          where workspace_id = $1
            and status = 'open'
            and source = 'fixture'
            and lower(email) = 'info@c2operations.com'`,
        [workspaceId]
      );
      await ensureFixtureOpen({
        workspaceId,
        brand: b,
        email: "info@wwespta.org",
        kind: "Address change",
        reason: "We are no longer using this email address. Please update your contacts to pta@wwespta.org.",
        suggestedEmail: "pta@wwespta.org"
      });
    }
  }
  async function backfillMailReview(workspaceId, brand) {
    await ensureReviewTable();
    await seedReviewFixtures(workspaceId, brand);
    const found = await q(
      `select from_email, subject, body, campaign_id, message_id
       from ${t.messages}
      where direction = 'in' and created_at >= now() - interval '30 days'
      order by created_at desc
      limit 400`
    );
    let noted = 0;
    for (const row of found.rows) {
      const inspection = inspectInboundMail({ from: row.from_email, subject: row.subject, text: row.body });
      if (inspection.kind === "human" || !inspection.reviewType) continue;
      const email = inspection.kind === "bounce" || inspection.kind === "deferred" ? inspection.finalRecipient || row.from_email : row.from_email;
      if (!email.includes("@")) continue;
      if (isOwnBrandReviewEmail(email) || PLATFORM_NOTIFY_FROM.test(email) || PLATFORM_NOTIFY_FROM.test(row.from_email)) {
        continue;
      }
      if ((inspection.kind === "auto" || inspection.kind === "ooo" || inspection.kind === "address_change") && /facebookmail\.com|facebook\.com|google\.com$/i.test(row.from_email)) {
        continue;
      }
      await noteMailReview({
        workspaceId,
        brand,
        campaignId: row.campaign_id,
        email,
        kind: inspection.reviewType,
        reason: inspection.reasonLine,
        suggestedEmail: inspection.suggestedEmail,
        oooUntil: inspection.oooUntil,
        source: "backfill",
        sourceMessageId: row.message_id
      });
      if (inspection.kind === "bounce") await suppressEverywhere(email, "bounce");
      noted += 1;
    }
    return noted;
  }
  async function unsuppressPlainAutoReplies(workspaceId) {
    await q(
      `delete from ${t.suppressions} s
      using ${reviewTable} r
     where s.workspace_id = $1
       and r.workspace_id = s.workspace_id
       and lower(s.email) = lower(r.email)
       and r.status = 'open'
       and (
         r.kind = 'Auto-reply'
         or r.kind like 'Out of office%'
         or r.kind = 'Address change'
       )
       and coalesce(s.reason, '') not in ('bounce', 'bounced')`,
      [workspaceId]
    );
    await q(
      `delete from ${t.suppressions} s
      using ${reviewTable} r
     where s.workspace_id = $1
       and r.workspace_id = s.workspace_id
       and lower(s.email) = lower(r.email)
       and r.status = 'open'
       and (r.kind = 'Auto-reply' or r.kind like 'Out of office%' or r.kind = 'Address change')`,
      [workspaceId]
    );
    await q(
      `update ${t.enrollments} e
        set status = 'active'
       from ${t.prospects} p, ${reviewTable} r
      where e.workspace_id = $1
        and p.id = e.prospect_id
        and r.workspace_id = e.workspace_id
        and lower(p.email) = lower(r.email)
        and r.status = 'open'
        and (r.kind = 'Auto-reply' or r.kind like 'Out of office%' or r.kind = 'Address change')
        and e.status in ('bounced', 'paused')`,
      [workspaceId]
    );
  }
  async function reclassifyOpenReview(workspaceId, brand) {
    await ensureReviewTable();
    await q(
      `update ${reviewTable}
        set status = 'dismissed'
      where workspace_id = $1
        and status = 'open'
        and (
          lower(email) ~* '@(auraflux\\.co|onpavilion\\.com|businessrocket\\.ai|hskrg\\.com)$'
          or lower(email) in (
            'noreply@business-updates.facebook.com',
            'notification@facebookmail.com',
            'security@facebookmail.com',
            'businessprofile-noreply@google.com',
            'sc-noreply@google.com',
            'analytics-noreply@google.com'
          )
        )`,
      [workspaceId]
    );
    const open = await q(
      `select id, email, kind, reason, suggested_email
       from ${reviewTable}
      where workspace_id = $1 and status = 'open'
      order by created_at desc
      limit 400`,
      [workspaceId]
    );
    for (const row of open.rows) {
      const msg = await q(
        `select subject, body from ${t.messages}
        where workspace_id = $1 and direction = 'in' and lower(from_email) = $2
        order by created_at desc
        limit 1`,
        [workspaceId, row.email.trim().toLowerCase()]
      );
      const fullText = inboundBodyText({
        text: msg.rows[0]?.body || row.reason,
        html: ""
      });
      const subject = msg.rows[0]?.subject || row.kind;
      const blob = `${subject}
${fullText}`;
      const inspection = inspectInboundMail({
        from: row.email,
        subject,
        text: fullText
      });
      const suggested = rankSuggestedEmails(blob, [row.email]).suggestedEmail || inspection.suggestedEmail || row.suggested_email || "";
      const goneBounce = inspection.kind === "bounce" || /no mail-enabled subscriptions|action:\s*failed|delivery status notification \(failure\)/i.test(blob);
      if (goneBounce) {
        await q(
          `update ${reviewTable}
            set kind = 'Bounced',
                brand = $2,
                reason = $3
          where id = $1`,
          [row.id, reviewBrandLabel(brand), (fullText || inspection.reasonLine).slice(0, 4e3)]
        );
        await suppressEverywhere(row.email, "bounce");
        continue;
      }
      const addressChange = inspection.kind === "address_change" || Boolean(suggested) || isAddressChangePhrase(blob) || row.kind === "Address change";
      if (addressChange && (row.kind === "Auto-reply" || row.kind.startsWith("Out of office") || row.kind === "Address change" || inspection.kind === "address_change" || inspection.kind === "auto" || inspection.kind === "ooo")) {
        await q(
          `update ${reviewTable}
            set kind = 'Address change',
                brand = $2,
                reason = $3,
                suggested_email = case when $4 = '' then suggested_email else $4 end
          where id = $1`,
          [row.id, reviewBrandLabel(brand), (fullText || row.reason).slice(0, 4e3), suggested.trim().toLowerCase()]
        );
        continue;
      }
      if (fullText && fullText !== row.reason) {
        await q(
          `update ${reviewTable}
            set reason = $2,
                brand = $3,
                kind = case when $4 = '' then kind else $4 end
          where id = $1`,
          [
            row.id,
            fullText.slice(0, 4e3),
            reviewBrandLabel(brand),
            inspection.reviewType || ""
          ]
        );
      }
    }
    await unsuppressPlainAutoReplies(workspaceId);
    await q(
      `update ${reviewTable}
        set brand = case
          when lower(brand) in ('businessrocket','br') then 'Business Rocket'
          when lower(brand) in ('pavilion','op','onpavilion') then 'Pavilion'
          when lower(brand) in ('auraflux','af') then 'AuraFlux'
          else brand
        end
      where workspace_id = $1 and status = 'open'
        and lower(brand) in ('businessrocket','pavilion','auraflux','br','op','af','onpavilion')`,
      [workspaceId]
    );
  }
  async function forceMailReviewBackfill(workspaceId, brand) {
    reviewBackfilled.delete(workspaceId);
    return backfillMailReview(workspaceId, brand);
  }
  async function listOpenReviewEmails(workspaceId) {
    await ensureReviewTable();
    const res = await q(
      `select distinct lower(email) as email from ${reviewTable}
      where workspace_id = $1 and status = 'open'
        and (kind = 'Auto-reply' or kind = 'Address change' or kind like 'Out of office%')
      limit 100`,
      [workspaceId]
    );
    return res.rows.map((r) => r.email).filter(Boolean);
  }
  async function applyInboundBodyToReview(input) {
    const email = input.fromEmail.trim().toLowerCase();
    if (!email.includes("@") || !input.text.trim()) return;
    const inspection = inspectInboundMail({
      from: email,
      subject: input.subject,
      text: input.text
    });
    if (inspection.kind === "human" || !inspection.reviewType) return;
    await q(
      `update ${t.messages}
        set body = $3, subject = case when $4 = '' then subject else $4 end
      where id = (
        select id from ${t.messages}
         where workspace_id = $1 and direction = 'in' and lower(from_email) = $2
         order by created_at desc
         limit 1
      )`,
      [input.workspaceId, email, input.text.slice(0, 2e4), input.subject.slice(0, 500)]
    );
    await noteMailReview({
      workspaceId: input.workspaceId,
      brand: input.brand,
      campaignId: input.campaignId ?? null,
      email,
      kind: inspection.reviewType,
      reason: inspection.reasonLine,
      suggestedEmail: inspection.suggestedEmail,
      oooUntil: inspection.oooUntil,
      source: "sync",
      sourceMessageId: input.sourceMessageId
    });
    if (inspection.kind === "bounce") await suppressEverywhere(email, "bounce");
  }
  async function listMailReview(workspaceId, brand, opts2) {
    await gate();
    const view = opts2?.view === "resolved" ? "resolved" : "open";
    await ensureReviewTable();
    if (view === "resolved") {
      const res2 = await q(
        `select * from (
          select distinct on (lower(r.email))
                 r.id, r.email, r.brand, r.campaign_name, r.kind, r.reason, r.suggested_email, r.ooo_until,
                 r.created_at::text as created_at, r.defer_count,
                 (s.email is not null) as suppressed,
                 r.status, r.resolved_by,
                 coalesce(r.resolved_at, s.created_at)::text as resolved_at,
                 r.replaced_with, r.source_message_id
            from ${reviewTable} r
            left join ${t.suppressions} s
              on s.workspace_id = r.workspace_id and lower(s.email) = lower(r.email)
           where r.workspace_id = $1
             and r.status in ('replaced', 'done')
           order by lower(r.email),
                    case when r.status = 'replaced' then 0 else 1 end,
                    coalesce(r.resolved_at, s.created_at, r.created_at) desc
        ) ranked
        order by coalesce(resolved_at::timestamptz, created_at::timestamptz) desc
        limit 200`,
        [workspaceId]
      );
      const fromReview = res2.rows.map(mapReview);
      const covered = new Set(fromReview.map((item) => item.email.trim().toLowerCase()).filter(Boolean));
      const coveredList = [...covered];
      const withMeta = await q(
        coveredList.length ? `select email, reason, created_at from ${t.suppressions}
            where workspace_id = $1
              and lower(email) <> all($2::text[])
            order by email
            limit 100` : `select email, reason, created_at from ${t.suppressions}
            where workspace_id = $1
            order by email
            limit 100`,
        coveredList.length ? [workspaceId, coveredList] : [workspaceId]
      );
      const fromSuppress = withMeta.rows.map((row) => {
        const email = String(row.email || "").trim().toLowerCase();
        const reason = String(row.reason || "bounce");
        const reasonLower = reason.toLowerCase();
        const actor = reasonLower.includes("bounce") ? "system \xB7 bounce import" : reasonLower.includes("unsubscribe") ? "system \xB7 unsubscribe" : reasonLower.includes("cross-brand") ? "system \xB7 cross-brand" : "system \xB7 suppression";
        const at = iso(row.created_at) || "";
        return {
          id: `supp_${email}`,
          email,
          brand: reviewBrandLabel(brand),
          campaignName: "",
          kind: "Suppression",
          reason,
          suggestedEmail: "",
          suggestedAlternatives: [],
          oooUntil: "",
          createdAt: at,
          suppressed: true,
          status: "done",
          resolvedBy: actor,
          // Never invent "now". Prefer suppression created_at; else omit (UI shows date from createdAt).
          resolvedAt: at || void 0
        };
      });
      const filledReview = fromReview.map((item) => {
        if (item.resolvedBy && item.resolvedAt) return item;
        const reasonLower = (item.reason || "").toLowerCase();
        const actor = item.resolvedBy || (reasonLower.includes("bounce") ? "system \xB7 bounce import" : reasonLower.includes("unsubscribe") ? "system \xB7 unsubscribe" : reasonLower.includes("cross-brand") ? "system \xB7 cross-brand" : "system");
        return {
          ...item,
          resolvedBy: actor,
          resolvedAt: item.resolvedAt || item.createdAt || void 0
        };
      });
      return [...filledReview, ...fromSuppress];
    }
    await seedReviewFixtures(workspaceId, brand);
    if (!reviewBackfilled.has(workspaceId)) {
      reviewBackfilled.add(workspaceId);
      try {
        await backfillMailReview(workspaceId, brand);
      } catch (err) {
        reviewBackfilled.delete(workspaceId);
        throw err;
      }
    }
    await reclassifyOpenReview(workspaceId, brand);
    const res = await q(
      `select * from (
        select distinct on (lower(r.email))
               r.id, r.email, r.brand, r.campaign_name, r.kind, r.reason, r.suggested_email, r.ooo_until,
               r.created_at::text as created_at, r.defer_count,
               (s.email is not null) as suppressed,
               r.status, r.resolved_by, r.resolved_at::text as resolved_at,
               r.replaced_with, r.source_message_id
          from ${reviewTable} r
          left join ${t.suppressions} s
            on s.workspace_id = r.workspace_id and lower(s.email) = lower(r.email)
         where r.workspace_id = $1 and r.status = 'open'
         order by lower(r.email), r.created_at desc
      ) latest
      order by created_at desc
      limit 200`,
      [workspaceId]
    );
    return res.rows.map(mapReview);
  }
  async function actMailReview(workspaceId, id, action, suggestedEmailOverride, resolvedBy) {
    await gate();
    await ensureReviewTable();
    const actor = (resolvedBy || "").trim().toLowerCase();
    const runReplace = async (tx) => {
      const res = await tx(
        `select email, suggested_email, status, reason from ${reviewTable} where id = $1 and workspace_id = $2 for update`,
        [id, workspaceId]
      );
      const row = res.rows[0];
      if (!row || row.status !== "open") return { ok: false, error: "That review item is already closed." };
      const ranked = rankSuggestedEmails(row.reason || "", [row.email]);
      const next = normalizeSuggestedEmail(
        suggestedEmailOverride || row.suggested_email || ranked.suggestedEmail
      );
      if (!next.includes("@")) return { ok: false, error: "No suggested address to use." };
      const oldEmail = row.email.trim().toLowerCase();
      await tx(
        `update ${t.prospects} set email = $2 where lower(email) = $1`,
        [oldEmail, next]
      );
      await tx(
        `update ${t.enrollments} e set status = 'active'
         from ${t.prospects} p
        where p.id = e.prospect_id and lower(p.email) = $1
          and e.status in ('bounced','paused')`,
        [next]
      );
      if (!/@(auraflux\.co|onpavilion\.com|businessrocket\.ai|hskrg\.com)$/i.test(oldEmail) && !/mailer-daemon|postmaster/i.test(oldEmail)) {
        await tx(
          `insert into ${t.suppressions} (workspace_id, email, reason)
         select distinct workspace_id, $1, 'bounce' from (
           select workspace_id from ${t.prospects}
           union select workspace_id from ${t.mailboxes}
           union select workspace_id from ${t.campaigns}
           union select $2::text as workspace_id
         ) workspaces
         on conflict (workspace_id, email) do update set reason = excluded.reason`,
          [oldEmail, workspaceId]
        );
        await tx(
          `update ${t.enrollments} e set status = 'bounced'
           from ${t.prospects} p
          where p.id = e.prospect_id and lower(p.email) = $1
            and e.status in ('draft_pending_approval','active','paused','replied')`,
          [oldEmail]
        );
      }
      await tx(
        `update ${reviewTable}
          set status = 'replaced',
              resolved_by = $2,
              resolved_at = now(),
              replaced_with = $3,
              suggested_email = $3
        where id = $1`,
        [id, actor, next]
      );
      await tx(
        `update ${reviewTable}
          set status = 'dismissed',
              resolved_by = case when resolved_by = '' then $3 else resolved_by end,
              resolved_at = coalesce(resolved_at, now())
        where workspace_id = $1 and lower(email) = $2 and status = 'open' and id <> $4`,
        [workspaceId, oldEmail, actor, id]
      );
      return { ok: true, replacedWith: next };
    };
    if (action === "dismiss") {
      await q(
        `update ${reviewTable}
          set status = 'dismissed', resolved_by = $2, resolved_at = now()
        where id = $1 and workspace_id = $3 and status = 'open'`,
        [id, actor, workspaceId]
      );
      return { ok: true };
    }
    if (action === "suppress") {
      const res = await q(
        `select email, status from ${reviewTable} where id = $1 and workspace_id = $2`,
        [id, workspaceId]
      );
      const row = res.rows[0];
      if (!row || row.status !== "open") return { ok: false, error: "That review item is already closed." };
      await suppressEverywhere(row.email, "bounce");
      await q(
        `update ${reviewTable}
          set status = 'done', resolved_by = $2, resolved_at = now()
        where id = $1`,
        [id, actor]
      );
      return { ok: true };
    }
    if (opts.withTransaction) {
      return opts.withTransaction(async (txQuery) => {
        const tx = async (text, params) => {
          const r = await txQuery(text, params);
          return { rows: r.rows, rowCount: r.rowCount };
        };
        return runReplace(tx);
      });
    }
    return runReplace(opts.query);
  }
  return {
    loadSettings,
    saveSettings,
    loadTrackingChecks,
    saveTrackingHost,
    saveTrackingCheck,
    outboundFillUsed,
    bumpOutboundFill,
    publicMailbox,
    listMailboxes,
    getMailbox,
    insertMailbox,
    updateMailbox,
    deleteMailbox,
    setMailboxError,
    setMailboxImapUid,
    setMailboxSentImapUid,
    readSentBackfill,
    saveSentBackfill,
    recordManualOutboundReply,
    sentTodayByMailbox,
    sentTodayByCampaign,
    importProspects,
    listProspectLists,
    poolStats,
    listProspects,
    moveProspects,
    setProspectSort,
    getProspectByEmail,
    defaultCampaignSettings,
    listCampaigns,
    getCampaign,
    createCampaign,
    saveCampaign,
    setCampaignStatus,
    deleteCampaign,
    enrollList,
    countWorkspaceProspects,
    countWorkspaceEnrollments,
    countEnrollableInList,
    dueEnrollments,
    claimDueEnrollments,
    closeSuppressedEnrollments,
    overdueEnrollments,
    claimOutboundSend,
    releaseOutboundSend,
    hasOutboundSend,
    withOutboundTickLock,
    bumpEnrollmentNextAt,
    outboundReachSummary,
    ensureFocusEnrollment,
    mailboxAlreadyEmailedProspect,
    prospectHasFirstTouch,
    stampFirstTouchFromSent,
    markFirstTouchSent,
    outboundCronAllowsWorkspace,
    activeCampaigns,
    recordOutbound,
    advanceEnrollment,
    setEnrollmentStatus,
    suppress,
    unsubscribeEmail,
    matchInbound,
    recordInbound,
    recordSendFailure,
    listSent,
    sentDeskSummary,
    getSent,
    listInbox,
    listMailboxThread,
    getInboundMessage,
    markRead,
    setClassification,
    suppressEverywhere,
    noteMailReview,
    listMailReview,
    forceMailReviewBackfill,
    listOpenReviewEmails,
    applyInboundBodyToReview,
    actMailReview
  };
}

// src/server/lease-lock.ts
var import_node_crypto = require("crypto");
function LEASE_DDL_FOR(table) {
  if (!/^[a-z_][a-z0-9_]*$/.test(table)) {
    throw new Error(`createLeaseLock: invalid table name "${table}" \u2014 must match /^[a-z_][a-z0-9_]*$/`);
  }
  return `
create table if not exists ${table} (
  name text primary key,
  holder text not null,
  acquired_at timestamptz not null default now(),
  expires_at timestamptz not null
)`;
}
var OUTBOUND_TICK_LEASE_MS = 33e4;
function createLeaseLock({
  query,
  table
}) {
  if (!/^[a-z_][a-z0-9_]*$/.test(table)) {
    throw new Error(`createLeaseLock: invalid table name "${table}" \u2014 must match /^[a-z_][a-z0-9_]*$/`);
  }
  const acquireSql = `
insert into ${table} (name, holder, acquired_at, expires_at)
values ($1, $2, now(), now() + ($3::int * interval '1 millisecond'))
on conflict (name) do update
   set holder = excluded.holder, acquired_at = excluded.acquired_at, expires_at = excluded.expires_at
 where ${table}.expires_at < now()
returning holder`;
  const releaseSql = `delete from ${table} where name = $1 and holder = $2`;
  let ddlReady = null;
  return async function withLease(name, ttlMs, fn) {
    if (!ddlReady) {
      ddlReady = query(LEASE_DDL_FOR(table)).then(
        () => void 0,
        (err) => {
          ddlReady = null;
          throw err;
        }
      );
    }
    await ddlReady;
    const holder = (0, import_node_crypto.randomUUID)();
    const got = await query(acquireSql, [name, holder, Math.max(1e3, Math.round(ttlMs))]);
    if (!got.rows.length || got.rows[0]?.holder !== holder) return null;
    try {
      return await fn();
    } finally {
      await query(releaseSql, [name, holder]).catch(() => void 0);
    }
  };
}

// src/server/mailbox-sync.ts
var IMAP_FETCH_CHUNK = 20;
var IMAP_MAX_PER_TICK = 200;
function planUidSync(input) {
  const max = input.max ?? IMAP_MAX_PER_TICK;
  if (input.folder !== void 0 && input.cursor > 0 && (input.storedFolder ?? "INBOX") !== input.folder) {
    return { kind: "reset", reason: `cursor belongs to ${input.storedFolder || "INBOX (untracked)"}, now reading ${input.folder}` };
  }
  if (input.storedValidity && input.validity && input.storedValidity !== input.validity) {
    return { kind: "reset", reason: `UIDVALIDITY changed (${input.storedValidity} to ${input.validity})` };
  }
  if (input.cursor > 0 && input.uidNext > 0 && input.cursor >= input.uidNext) {
    return { kind: "reset", reason: `cursor ${input.cursor} is ahead of the mailbox (UIDNEXT ${input.uidNext})` };
  }
  const pending = [...new Set(input.pendingUids.map(Number))].filter((u) => u > input.cursor).sort((a, b) => a - b);
  if (!pending.length) return { kind: "none" };
  return { kind: "uids", uids: pending.slice(0, max), pending: pending.length };
}
function chunks(list, size = IMAP_FETCH_CHUNK) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}
function accountKey(m) {
  return `${String(m.imapHost || "").toLowerCase()}|${String(m.username || "").trim().toLowerCase()}`;
}
function groupByAccount(rows, isSandbox) {
  const groups = /* @__PURE__ */ new Map();
  for (const r of rows) {
    const key = accountKey(r);
    groups.set(key, [...groups.get(key) ?? [], r]);
  }
  return [...groups.values()].map((list) => {
    const canonical = list.find((r) => !isSandbox(r.workspaceId)) ?? list[0];
    return { canonical, others: list.filter((r) => r !== canonical) };
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  IMAP_FETCH_CHUNK,
  IMAP_MAX_PER_TICK,
  LEASE_DDL_FOR,
  OUTBOUND_TABLE_KEYS,
  OUTBOUND_TICK_LEASE_MS,
  accountKey,
  applyInboundReplyStats,
  assertOutboundDesk,
  chunks,
  columnsInCreateTable,
  createLeaseLock,
  createOutboundStore,
  groupByAccount,
  ident,
  inboundMessageStatsSql,
  outboundDeskObjectId,
  outboundPauseNote,
  planUidSync
});
