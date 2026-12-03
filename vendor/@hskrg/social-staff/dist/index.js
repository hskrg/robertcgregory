'use client'
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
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

// src/types.ts
function galleryListParts(list) {
  if (Array.isArray(list)) return { items: list };
  const items = Array.isArray(list == null ? void 0 : list.items) ? list.items : [];
  const notice = typeof (list == null ? void 0 : list.notice) === "string" && list.notice.trim() ? list.notice.trim() : void 0;
  return notice ? { items, notice } : { items };
}

// ../contracts/dist/chunk-N3ETBM74.js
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
    (module) => module.products.includes("pavilion") && module.id !== "platform.trial"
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
    (module) => module.products.includes("pavilion") && module.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Dedicated hosting for one school customer."
};
var MODULE_PRESET_BR_STARTER = {
  id: "br-starter",
  label: "Business Rocket starter",
  product: "businessrocket",
  modules: MODULE_CATALOG.filter(
    (module) => module.products.includes("businessrocket") && module.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Starter features for a Business Rocket client. Not a trial."
};
var MODULE_PRESET_AF_STARTER = {
  id: "af-starter",
  label: "AuraFlux portal",
  product: "auraflux",
  modules: MODULE_CATALOG.filter(
    (module) => module.products.includes("auraflux") && module.id !== "platform.trial"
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
var SOCIAL_DAY_SLOT_TIME_ZONE = "America/New_York";
var SOCIAL_DAY_SLOT_STATUSES = ["scheduled", "publishing", "published"];
function socialSlotDayKey(at, timeZone = SOCIAL_DAY_SLOT_TIME_ZONE) {
  if (at === null || at === void 0 || at === "") return "";
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "";
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
  } catch (e) {
    return new Date(t).toISOString().slice(0, 10);
  }
}
function networkOf(value) {
  const n = value.trim().toLowerCase();
  if (n === "meta" || n === "facebook") return "facebook";
  if (n === "gbp" || n === "google_business" || n === "google-business") return "google_business";
  return n;
}
function socialSlotNetworks(channel2) {
  return String(channel2 || "").split("+").map(networkOf).filter(Boolean);
}
function socialSlotChannelsOverlap(a, b) {
  const left = socialSlotNetworks(a);
  if (!left.length) return false;
  const right = new Set(socialSlotNetworks(b));
  return left.some((n) => right.has(n));
}
function socialChannelDayClash(rows2, candidate, opts) {
  const tz = (opts == null ? void 0 : opts.timeZone) || SOCIAL_DAY_SLOT_TIME_ZONE;
  const day = socialSlotDayKey(candidate.scheduledAt, tz);
  if (!day) return null;
  const holds = /* @__PURE__ */ new Set([...SOCIAL_DAY_SLOT_STATUSES, ...(opts == null ? void 0 : opts.alsoStatuses) || []]);
  for (const row of rows2) {
    if (candidate.id && row.id === candidate.id) continue;
    if (!holds.has(String(row.status || ""))) continue;
    if (!socialSlotChannelsOverlap(row.channel, candidate.channel)) continue;
    if (socialSlotDayKey(row.scheduledAt, tz) === day) return row;
  }
  return null;
}
function socialChannelDaysTaken(rows2, candidate, opts) {
  const tz = (opts == null ? void 0 : opts.timeZone) || SOCIAL_DAY_SLOT_TIME_ZONE;
  const holds = /* @__PURE__ */ new Set([...SOCIAL_DAY_SLOT_STATUSES, ...(opts == null ? void 0 : opts.alsoStatuses) || []]);
  const out = /* @__PURE__ */ new Set();
  for (const row of rows2) {
    if (candidate.id && row.id === candidate.id) continue;
    if (!holds.has(String(row.status || ""))) continue;
    if (!socialSlotChannelsOverlap(row.channel, candidate.channel)) continue;
    const day = socialSlotDayKey(row.scheduledAt, tz);
    if (day) out.add(day);
  }
  return out;
}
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

// ../preflight/dist/index.js
var PREFLIGHT_BLOCKER_LABEL = {
  "source-material": "source material",
  "missing-asset": "missing asset",
  "channel-or-brand-rule": "a channel or brand rule",
  "account-or-connection": "an account or connection problem",
  "missing-generator-option": "a missing generator option",
  unknown: "an unknown cause"
};
function readPreflightRecord(raw) {
  if (!raw || typeof raw !== "object") return null;
  const r = raw;
  if (r.schema !== 1 || r.status !== "passed" && r.status !== "needs_review") return null;
  const arr = (v) => Array.isArray(v) ? v : [];
  const o = r.override && typeof r.override === "object" ? r.override : null;
  return __spreadValues(__spreadValues({
    schema: 1,
    status: r.status,
    target: r.target && typeof r.target === "object" ? r.target : { kind: "post-text" },
    fingerprint: String(r.fingerprint || ""),
    checks: arr(r.checks).map(String),
    attempts: arr(r.attempts),
    review: arr(r.review),
    howToPass: arr(r.howToPass).map(String),
    at: String(r.at || "")
  }, Array.isArray(r.skipped) && r.skipped.length ? { skipped: r.skipped } : {}), o && typeof o.reason === "string" && typeof o.by === "string" ? { override: { by: o.by, at: String(o.at || ""), reason: o.reason, fingerprint: String(o.fingerprint || "") } } : {});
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

// src/preflight-review.ts
function preflightRecordOf(post) {
  const ai = post.ai && typeof post.ai === "object" ? post.ai : null;
  return readPreflightRecord(ai == null ? void 0 : ai.preflight);
}
function needsPreflightReview(post) {
  if (post.status !== "draft" && post.status !== "failed") return false;
  const r = preflightRecordOf(post);
  return Boolean(r && r.status === "needs_review" && !r.override);
}
function runPreflightLabel(post) {
  if (needsPreflightReview(post)) return null;
  const record = preflightRecordOf(post);
  if (post.status === "failed") return record ? "Run preflight again" : "Run preflight";
  if (post.status === "scheduled" && !record) return "Run preflight";
  return null;
}
function blockerLabel(b) {
  var _a;
  return (_a = PREFLIGHT_BLOCKER_LABEL[b]) != null ? _a : b;
}
function directivesText(directives) {
  if (!directives.length) return "first check (nothing changed)";
  return directives.map((d2) => `${d2.kind}: ${Object.entries(d2.set).map(([k, v]) => `${k}=${String(v)}`).join(", ")}`).join("; ");
}
var OVERRIDE_REASON_MIN = 10;

// src/util.ts
var SOCIAL_POSTING_WEEKDAYS = [1, 3, 5];
var SOCIAL_POSTING_HOUR = 9;
var SOCIAL_POSTING_MINUTE = 30;
var SOCIAL_SHORT_WEEKDAYS = [1, 3, 5];
var SOCIAL_LONG_FORM_WEEKDAYS = [5];
var SOCIAL_LONG_FORM_HOUR = 11;
var SOCIAL_LONG_FORM_MINUTE = 0;
function cadencePolicyForFormat(format) {
  const f = (format || "feed").toLowerCase();
  if (f === "video") {
    return {
      weekdays: SOCIAL_LONG_FORM_WEEKDAYS,
      hour: SOCIAL_LONG_FORM_HOUR,
      minute: SOCIAL_LONG_FORM_MINUTE
    };
  }
  if (f === "short" || f === "reel") {
    return {
      weekdays: SOCIAL_SHORT_WEEKDAYS,
      hour: SOCIAL_POSTING_HOUR,
      minute: SOCIAL_POSTING_MINUTE
    };
  }
  return {
    weekdays: SOCIAL_POSTING_WEEKDAYS,
    hour: SOCIAL_POSTING_HOUR,
    minute: SOCIAL_POSTING_MINUTE
  };
}
function normalizeCadenceFormat(format) {
  const f = (format || "feed").toLowerCase().trim();
  if (f === "short" || f === "reel") return f === "reel" ? "reel" : "short";
  if (f === "video") return "video";
  return "feed";
}
function toLocalInput(value) {
  const d2 = typeof value === "string" ? new Date(value) : value;
  const pad = (n) => String(n).padStart(2, "0");
  return `${d2.getFullYear()}-${pad(d2.getMonth() + 1)}-${pad(d2.getDate())}T${pad(d2.getHours())}:${pad(d2.getMinutes())}`;
}
function isoWeekday(d2) {
  return d2.getDay() || 7;
}
function nextSlotForPolicy(policy, now = /* @__PURE__ */ new Date()) {
  const start = new Date(now);
  start.setSeconds(0, 0);
  for (let add = 0; add < 21; add++) {
    const d2 = new Date(start);
    d2.setDate(start.getDate() + add);
    d2.setHours(policy.hour, policy.minute, 0, 0);
    if (d2.getTime() <= now.getTime()) continue;
    if (policy.weekdays.includes(isoWeekday(d2))) return toLocalInput(d2);
  }
  const fallback = new Date(now);
  fallback.setDate(fallback.getDate() + 1);
  fallback.setHours(policy.hour, policy.minute, 0, 0);
  return toLocalInput(fallback);
}
function nextCadenceSlot(now = /* @__PURE__ */ new Date(), format) {
  return nextSlotForPolicy(cadencePolicyForFormat(format), now);
}
function nextMorningSlot(now = /* @__PURE__ */ new Date()) {
  return nextCadenceSlot(now);
}
function snapToCadenceSlot(localValue, now = /* @__PURE__ */ new Date(), format) {
  const policy = cadencePolicyForFormat(format);
  const parsed = localValue ? new Date(localValue) : /* @__PURE__ */ new Date(NaN);
  if (Number.isNaN(parsed.getTime())) return nextSlotForPolicy(policy, now);
  const day = new Date(parsed);
  day.setHours(policy.hour, policy.minute, 0, 0);
  if (policy.weekdays.includes(isoWeekday(day)) && day.getTime() > now.getTime()) {
    return toLocalInput(day);
  }
  return nextSlotForPolicy(policy, day.getTime() > now.getTime() ? day : now);
}
function dayKeyFromLocal(localValue) {
  return localValue.slice(0, 10);
}
function slotLabel(d2) {
  const day = d2.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
  const time = d2.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  return `${day} \xB7 ${time}`;
}
function listCadenceSlots(count = 12, now = /* @__PURE__ */ new Date(), format) {
  const policy = cadencePolicyForFormat(format);
  const out = [];
  const cursor = new Date(now);
  cursor.setSeconds(0, 0);
  for (let add = 0; add < 90 && out.length < count; add++) {
    const d2 = new Date(cursor);
    d2.setDate(cursor.getDate() + add);
    d2.setHours(policy.hour, policy.minute, 0, 0);
    if (d2.getTime() <= now.getTime()) continue;
    if (!policy.weekdays.includes(isoWeekday(d2))) continue;
    const value = toLocalInput(d2);
    out.push({ value, dayKey: dayKeyFromLocal(value), label: slotLabel(d2) });
  }
  return out;
}
var PICKER_ALSO_HOLDS = ["draft"];
var ANY_CHANNEL = "*";
function slotRows(posts, channel) {
  return channel ? posts : posts.map((p) => __spreadProps(__spreadValues({}, p), { channel: ANY_CHANNEL }));
}
function occupiedCadenceDayKeys(posts, opts) {
  return socialChannelDaysTaken(
    slotRows(posts, opts == null ? void 0 : opts.channel),
    { id: opts == null ? void 0 : opts.excludeId, channel: (opts == null ? void 0 : opts.channel) || ANY_CHANNEL },
    { alsoStatuses: PICKER_ALSO_HOLDS }
  );
}
function approveRefusesSlot(posts, localValue, opts) {
  return Boolean(
    socialChannelDayClash(slotRows(posts, opts == null ? void 0 : opts.channel), {
      id: opts == null ? void 0 : opts.excludeId,
      channel: (opts == null ? void 0 : opts.channel) || ANY_CHANNEL,
      scheduledAt: new Date(localValue)
    })
  );
}
function openCadenceSlots(posts, opts) {
  var _a;
  const format = opts == null ? void 0 : opts.format;
  const rows = slotRows(posts, opts == null ? void 0 : opts.channel);
  const candidate = { id: opts == null ? void 0 : opts.excludeId, channel: (opts == null ? void 0 : opts.channel) || ANY_CHANNEL };
  const keep = (opts == null ? void 0 : opts.keepLocal) ? dayKeyFromLocal(snapToCadenceSlot(opts.keepLocal, opts == null ? void 0 : opts.now, format)) : null;
  return listCadenceSlots((_a = opts == null ? void 0 : opts.count) != null ? _a : 12, opts == null ? void 0 : opts.now, format).filter((s) => {
    const scheduledAt = new Date(s.value);
    if (socialChannelDayClash(rows, __spreadProps(__spreadValues({}, candidate), { scheduledAt }))) return false;
    if (s.dayKey === keep) return true;
    return !socialChannelDayClash(rows, __spreadProps(__spreadValues({}, candidate), { scheduledAt }), { alsoStatuses: PICKER_ALSO_HOLDS });
  });
}
function pickerApproveDrift(posts, opts) {
  return openCadenceSlots(posts, opts).filter((s) => approveRefusesSlot(posts, s.value, opts));
}
function pickCadenceSlot(posts, opts) {
  var _a, _b;
  const format = opts == null ? void 0 : opts.format;
  const keep = (opts == null ? void 0 : opts.keepLocal) ? snapToCadenceSlot(opts.keepLocal, opts == null ? void 0 : opts.now, format) : null;
  const open2 = openCadenceSlots(posts, {
    excludeId: opts == null ? void 0 : opts.excludeId,
    channel: opts == null ? void 0 : opts.channel,
    format,
    keepLocal: keep || void 0,
    now: opts == null ? void 0 : opts.now
  });
  if (keep && open2.some((s) => s.value === keep)) return keep;
  return (_b = (_a = open2[0]) == null ? void 0 : _a.value) != null ? _b : nextCadenceSlot(opts == null ? void 0 : opts.now, format);
}
function formatWhen(iso) {
  if (!iso) return "No time set";
  const d2 = new Date(iso);
  return Number.isNaN(d2.getTime()) ? "No time set" : d2.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}
var QUEUE_VIEWS = [
  ["draft", "Drafts"],
  // PLAT-618: preflight failed after 3 retries; Approve and Publish are blocked until fixed or passed.
  ["needs_review", "Needs review"],
  ["scheduled", "Scheduled"],
  ["overdue", "Overdue"],
  ["failed", "Failed"],
  ["published", "Published"],
  // PLAT-597: only shown when the desk wires api.restoreDraft (see queueViewsFor).
  ["cancelled", "Cancelled"]
];
function queueViewsFor(api) {
  return QUEUE_VIEWS.filter(([id]) => id !== "cancelled" || typeof api.restoreDraft === "function");
}
function videoRenderOutdated(post) {
  var _a;
  return Boolean(post.videoUrl) && ((_a = post.ai) == null ? void 0 : _a.videoRenderOutdated) === true;
}
function isOverdue(post, now = /* @__PURE__ */ new Date()) {
  if (post.status !== "scheduled" || !post.scheduledAt) return false;
  const t = Date.parse(post.scheduledAt);
  return Number.isFinite(t) && t <= now.getTime();
}
function lateBy(scheduledAt, now = /* @__PURE__ */ new Date()) {
  const mins = Math.max(0, Math.round((now.getTime() - Date.parse(scheduledAt)) / 6e4));
  if (mins < 60) return `${mins}m late`;
  const h = Math.floor(mins / 60);
  if (h < 48) return `${h}h ${mins % 60}m late`;
  return `${Math.floor(h / 24)}d late`;
}
function inView(post, view, now = /* @__PURE__ */ new Date()) {
  if (view === "needs_review") return needsPreflightReview(post);
  if (view === "scheduled") return post.status === "scheduled" || post.status === "publishing";
  if (view === "overdue") return isOverdue(post, now);
  return post.status === view;
}
function postVerifyState(post) {
  var _a;
  if (post.verifyState) return post.verifyState;
  const v = (_a = post.ai) == null ? void 0 : _a.verify;
  if (!v || typeof v !== "object") return "";
  if (typeof v.state === "string") return v.state;
  const states = Object.values(v).map((x) => x && typeof x === "object" ? String(x.state || "") : "");
  return states.find((s) => s === "no_link" || s === "not_found") || "";
}
function publishNowLabel(post, now = /* @__PURE__ */ new Date()) {
  if (post.status === "failed" || isOverdue(post, now)) return "Republish now";
  if (post.status !== "published") return null;
  const state = postVerifyState(post);
  if (state === "no_link" || state === "not_found") return "Republish now";
  if (state === "verified" || state === "mismatch" || post.postedByHand) return null;
  const id = post.externalId;
  if (id !== void 0 && (!id || id === "manual") && !post.externalUrl) return "Republish now";
  return null;
}
function publishHistory(post) {
  const raw = post.ai && Array.isArray(post.ai.publishLog) ? post.ai.publishLog : [];
  return raw.filter((e) => Boolean(e) && typeof e === "object").map((e) => __spreadValues(__spreadValues(__spreadValues({
    at: String(e.at || ""),
    actor: String(e.actor || ""),
    action: String(e.action || "")
  }, typeof e.reason === "string" ? { reason: e.reason } : {}), e.result === "ok" || e.result === "failed" || e.result === "refused" ? { result: e.result } : {}), typeof e.detail === "string" ? { detail: e.detail } : {})).filter((e) => e.at && e.action).reverse();
}
var HISTORY_LABEL = {
  publish_now: "Publish now",
  republish_now: "Republish now",
  approve: "Approved",
  conform: "Conformed media"
};
function historyLine(e) {
  const when3 = formatWhen(e.at);
  const what = HISTORY_LABEL[e.action] || e.action;
  const result = e.result === "ok" ? "sent" : e.result === "failed" ? "failed" : e.result === "refused" ? "refused" : "";
  return [`${when3}: ${what}${result ? ` (${result})` : ""}`, e.actor ? `by ${e.actor}` : "", e.reason ? `Reason: ${e.reason}` : "", e.detail || ""].filter(Boolean).join(". ");
}
function mediaSpecFor(specs, channel, format, kind) {
  return (specs || []).find((s) => s.channel === channel && s.format === format && s.kind === kind) || null;
}
function exactForSpec(spec, width, height) {
  return [{ width: spec.width, height: spec.height }, ...spec.accept || []].some((s) => s.width === width && s.height === height);
}
var StaffConformError = class extends Error {
  constructor(message, canCropOrPad2) {
    super(message);
    this.name = "StaffConformError";
    this.canCropOrPad = canCropOrPad2;
  }
};
function canCropOrPad(err) {
  return Boolean(err && typeof err === "object" && err.canCropOrPad === true);
}
function captionWithCredit(caption, credit, add) {
  if (!credit) return caption;
  const line = `Photo: ${credit.photographer} on Unsplash`;
  if (!add) return caption.includes(line) ? caption.replace(`

${line}`, "").replace(line, "").trimEnd() : caption;
  return caption.includes(line) ? caption : `${caption.trimEnd()}

${line}`;
}
function postMediaKind(post) {
  var _a, _b, _c;
  const format = (post.format || "").toLowerCase();
  if (format === "video" || format === "short" || format === "reel") return "video";
  const visualType = (_c = (_b = (_a = post.ai) == null ? void 0 : _a.post) == null ? void 0 : _b.visual) == null ? void 0 : _c.type;
  if (visualType === "video") return "video";
  if (post.videoUrl) return "video";
  const meta = post.ai || {};
  if (meta.videoPending || meta.needsVideo || meta.videoAssetId || meta.videoUrl) return "video";
  return "image";
}
function postMatchesMediaKind(post, kind) {
  return postMediaKind(post) === kind;
}
var VIDEO_GENERATING_STALE_MS = 5 * 60 * 1e3;
var STALE_VIDEO_ERROR_RE = /voice service is down|Generate video timed out\. Try again, or use a shorter voiceover|Last generate timed out/i;
function isVideoGeneratingBusy(post, now = Date.now()) {
  var _a, _b;
  if (((_a = post.ai) == null ? void 0 : _a.videoGenerating) !== true) return false;
  const raw = (_b = post.ai) == null ? void 0 : _b.videoGeneratingStartedAt;
  const started = typeof raw === "string" ? Date.parse(raw) : NaN;
  if (!Number.isFinite(started)) return false;
  return now - started < VIDEO_GENERATING_STALE_MS;
}
function displayVideoError(post) {
  var _a;
  if (isVideoGeneratingBusy(post)) return null;
  const raw = typeof ((_a = post.ai) == null ? void 0 : _a.videoError) === "string" ? post.ai.videoError.trim() : "";
  if (!raw) return null;
  if (STALE_VIDEO_ERROR_RE.test(raw)) return null;
  return raw;
}
async function pollUntilVideoReady(opts) {
  var _a, _b;
  const timeoutMs = (_a = opts.timeoutMs) != null ? _a : 8 * 6e4;
  const intervalMs = (_b = opts.intervalMs) != null ? _b : 3e3;
  const deadline = opts.startedAt + timeoutMs;
  while (Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, intervalMs));
    if (opts.reload) await opts.reload();
    const again = await opts.load();
    const row = again.posts.find((x) => x.id === opts.postId);
    const meta = (row == null ? void 0 : row.ai) || {};
    if (row && !isVideoGeneratingBusy(row) && (meta.videoError || row.lastError)) {
      throw new Error(String(meta.videoError || row.lastError || "Generate video failed"));
    }
    const genAt = typeof meta.videoGeneratedAt === "string" ? Date.parse(meta.videoGeneratedAt) : NaN;
    const fresh = Boolean(row == null ? void 0 : row.videoUrl) && !(row && isVideoGeneratingBusy(row)) && Number.isFinite(genAt) && genAt >= opts.startedAt - 15e3;
    if (fresh) {
      return {
        durationMs: typeof meta.videoDurationMs === "number" ? meta.videoDurationMs : void 0,
        aspectRatio: typeof meta.videoAspectRatio === "string" ? meta.videoAspectRatio : null,
        format: row == null ? void 0 : row.format,
        videoForm: typeof meta.videoForm === "string" ? meta.videoForm : null
      };
    }
    if (row && !isVideoGeneratingBusy(row) && !row.videoUrl && !meta.videoError) {
      throw new Error(
        "Generate video stopped before a file was saved. Click Make video again."
      );
    }
  }
  throw new Error("Generate video timed out or stopped. Refresh the Queue and click Make video again.");
}
function postNeedsVideoGenerate(post) {
  var _a, _b, _c;
  if (post.status !== "draft" && post.status !== "failed") return false;
  if (post.videoUrl) return false;
  if (((_c = (_b = (_a = post.ai) == null ? void 0 : _a.post) == null ? void 0 : _b.visual) == null ? void 0 : _c.type) !== "video") return false;
  if (isVideoGeneratingBusy(post)) return false;
  return true;
}
function postsNeedingVideoGenerate(posts) {
  var _a;
  const rank = (p) => {
    const ch = (p.channel || "").toLowerCase();
    if (ch.includes("youtube")) return 0;
    if (ch.includes("instagram")) return 1;
    if (ch.includes("tiktok")) return 2;
    return 3;
  };
  const candidates = posts.filter(postNeedsVideoGenerate).sort((a, b) => {
    const byRank = rank(a) - rank(b);
    if (byRank) return byRank;
    return String(a.scheduledAt || "").localeCompare(String(b.scheduledAt || ""));
  });
  const seenGroups = /* @__PURE__ */ new Set();
  const out = [];
  for (const p of candidates) {
    const gid = typeof ((_a = p.ai) == null ? void 0 : _a.videoGroupId) === "string" ? p.ai.videoGroupId.trim() : "";
    if (gid) {
      if (seenGroups.has(gid)) continue;
      seenGroups.add(gid);
    }
    out.push(p);
  }
  return out;
}
function sortForView(posts, view) {
  const at = (p) => new Date((view === "published" ? p.publishedAt : null) || p.scheduledAt || 0).getTime();
  return [...posts].sort((a, b) => {
    if (view === "published") return at(b) - at(a);
    if (!a.scheduledAt !== !b.scheduledAt) return a.scheduledAt ? -1 : 1;
    return at(a) - at(b);
  });
}
function defaultView(posts) {
  return posts.some((p) => p.status === "draft") ? "draft" : "scheduled";
}
var EMPTY_VIEW = {
  draft: "No drafts waiting for approval.",
  needs_review: "Nothing needs review. Every draft passed preflight, or was passed by an owner with a reason.",
  scheduled: "Nothing scheduled.\nWrite a post, or approve a draft.",
  overdue: "Nothing overdue. Every scheduled post whose time has passed has published.",
  failed: "No failed posts.",
  published: "Nothing published yet.",
  cancelled: "No cancelled posts. Cancelled posts stay here until you restore or delete them."
};
var FORMAT_LABEL = {
  feed: "Feed post",
  carousel: "Carousel",
  story: "Story",
  reel: "Reel",
  video: "Video",
  short: "Short"
};
function postDateKey(post, view) {
  const iso = (view === "published" ? post.publishedAt : null) || post.scheduledAt;
  if (!iso) return "no-date";
  const d2 = new Date(iso);
  if (Number.isNaN(d2.getTime())) return "no-date";
  const pad = (n) => String(n).padStart(2, "0");
  return `${d2.getFullYear()}-${pad(d2.getMonth() + 1)}-${pad(d2.getDate())}`;
}
function formatDateHeading(key) {
  if (key === "no-date") return "No date set";
  const [y, m, day] = key.split("-").map(Number);
  const d2 = new Date(y, m - 1, day);
  return d2.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}
function groupPostsByDate(posts, view) {
  const order = [];
  const map = /* @__PURE__ */ new Map();
  for (const p of posts) {
    const key = postDateKey(p, view);
    if (!map.has(key)) {
      map.set(key, []);
      order.push(key);
    }
    map.get(key).push(p);
  }
  return order.map((key) => ({ key, label: formatDateHeading(key), posts: map.get(key) }));
}
var GBP_MANAGE_URL = "https://business.google.com/locations";
var LINKEDIN_URL = "https://www.linkedin.com/feed/";
var FACEBOOK_URL = "https://www.facebook.com/";
var INSTAGRAM_URL = "https://www.instagram.com/";
var TIKTOK_URL = "https://www.tiktok.com/";
var MARK_POSTED_CHANNELS = /* @__PURE__ */ new Set(["google_business", "tiktok"]);
function canMarkFailedPosted(post) {
  return post.status === "failed" && MARK_POSTED_CHANNELS.has(post.channel);
}
function byHandHint(channelId) {
  if (channelId === "google_business" || channelId.includes("google_business")) {
    return { title: "Post on Google Business Profile", href: GBP_MANAGE_URL, hrefLabel: "Open Google Business" };
  }
  if (channelId === "linkedin" || channelId.includes("linkedin")) {
    return { title: "Post on LinkedIn", href: LINKEDIN_URL, hrefLabel: "Open LinkedIn" };
  }
  if (channelId === "facebook" || channelId.includes("facebook") || channelId === "meta") {
    return { title: "Post on Facebook", href: FACEBOOK_URL, hrefLabel: "Open Facebook" };
  }
  if (channelId === "instagram" || channelId.includes("instagram")) {
    return { title: "Post on Instagram", href: INSTAGRAM_URL, hrefLabel: "Open Instagram" };
  }
  if (channelId === "tiktok" || channelId.includes("tiktok")) {
    return { title: "Post on TikTok", href: TIKTOK_URL, hrefLabel: "Open TikTok" };
  }
  return { title: "Open the channel", href: "#", hrefLabel: "Open channel" };
}
var VIDEO_LENGTH_HINT = "Shorts and Reels run about 15 seconds (12 to 20). YouTube long-form runs 60 to 90 seconds. Shorts scripts are 35 to 42 spoken words, long-form 140 to 220.";
function videoReadyStaffMessage(out) {
  if (!out || typeof out.durationMs !== "number") {
    return "Video ready in Library. Preview the cut before Approve.";
  }
  const sec = out.durationMs / 1e3;
  const secs = `${sec.toFixed(1)}s`;
  const wrong = `This video is the wrong length (${secs}). Make it again before you approve.`;
  if (out.stretched) {
    return `Video ready (${secs}). The script is too short, so there are pauses. Add a few words and make it again.`;
  }
  const isLong = out.aspectRatio === "16:9" || out.videoForm === "long" || out.aspectRatio !== "9:16" && out.videoForm !== "short" && out.format === "video";
  const isShort = out.aspectRatio === "9:16" || out.videoForm === "short" || out.format === "short" || out.format === "reel";
  if (sec > 20 && sec < 55 && !isShort && !isLong) return wrong;
  if (isLong && !isShort && sec < 55) return wrong;
  if (isShort && (sec < 12 || sec > 20)) return wrong;
  if (sec < 12) return wrong;
  if (sec >= 55 && sec < 60) return wrong;
  return `Video ready (${secs}). Preview the cut, then Approve.`;
}
var DAY_NAMES = ["Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays", "Sundays"];
function describeCadencePolicy(policy) {
  const days = policy.weekdays.map((d3) => DAY_NAMES[d3 - 1]).filter(Boolean);
  const list = days.length <= 1 ? days.join("") : `${days.slice(0, -1).join(", ")}${days.length > 2 ? "," : ""} and ${days[days.length - 1]}`;
  const d2 = new Date(2e3, 0, 1, policy.hour, policy.minute);
  const time = d2.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  return `${list} at ${time}`;
}
var CADENCE_KIND_LABEL = {
  feed: "feed posts",
  short: "Shorts and Reels",
  video: "long-form videos"
};
function cadenceSummaryLines(cadence, labelOf) {
  if (!cadence || !cadence.rows.length || !cadence.windowWeeks) return [];
  return cadence.rows.filter((r) => r.required > 0).map((r) => {
    var _a;
    const perWeek = Math.round(r.required / cadence.windowWeeks * 10) / 10;
    return `${labelOf(r.channel)}: ${perWeek} ${(_a = CADENCE_KIND_LABEL[r.kind]) != null ? _a : r.kind} a week`;
  });
}
function isLiveUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && !/(^|\.)buffer\.com$/i.test(u.hostname);
  } catch (e) {
    return false;
  }
}
function postLiveLinks(post) {
  var _a;
  if (post.status !== "published") return [];
  const raw = ((_a = post.liveLinks) == null ? void 0 : _a.length) ? post.liveLinks : post.externalUrl ? [{ channel: post.channel, url: post.externalUrl }] : [];
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const l of raw) {
    const url = String(l.url || "").trim();
    if (!url || !isLiveUrl(url) || seen.has(url)) continue;
    seen.add(url);
    out.push(__spreadProps(__spreadValues({}, l), { url }));
  }
  return out;
}
function showsByHandCard(post, channel) {
  if (post.byHandPending !== void 0) return Boolean(post.byHandPending);
  return post.status === "scheduled" && Boolean(channel == null ? void 0 : channel.byHand) && !post.postedByHand;
}
function sprintSummary(drafted, skipped, notes) {
  const head = drafted ? `Sprint placed ${drafted} draft${drafted === 1 ? "" : "s"} in open slots${skipped ? `, skipped ${skipped}` : ""}. Check each draft and image on the Queue, then Approve.` : `Sprint placed no drafts${skipped ? ` (skipped ${skipped})` : ""}.`;
  const problems = notes.flatMap((n) => n.split(new RegExp("(?<=\\.)\\s+(?=[A-Z])"))).map((n) => n.trim()).filter((n) => n && !/^Filled \d+ of \d+/.test(n) && !/^To each channel|^Approve on the Queue|^Mon\/Wed\/Fri|^Sprint cursor|slot\(s\) left\. Run Sprint again|^Run Sprint again/i.test(n));
  return [head, ...[...new Set(problems)].slice(-3)].join("\n");
}
function cadenceRowStatus(r) {
  const stale = [
    r.pastDrafts ? `${r.pastDrafts} past-dated draft${r.pastDrafts === 1 ? "" : "s"}` : "",
    r.undatedDrafts ? `${r.undatedDrafts} undated draft${r.undatedDrafts === 1 ? "" : "s"}` : ""
  ].filter(Boolean);
  if (r.fillSkipped) stale.push(`${r.fillSkipped} waiting`);
  const tail = stale.length ? ` \xB7 ${stale.join(" \xB7 ")}` : "";
  if (r.notConnected) return `not connected${tail}`;
  return `${r.filled}/${r.required}${r.open > 0 ? ` \xB7 ${r.open} open` : " \xB7 full"}${r.blocked ? ` \xB7 ${r.blocked} same-day` : ""}${tail}`;
}

// src/channels.ts
function channelAbbrev(channelId) {
  const id = channelId.toLowerCase();
  if (id === "meta" || id.includes("facebook")) return "FB";
  if (id.includes("instagram")) return "IG";
  if (id.includes("linkedin")) return "LI";
  if (id.includes("youtube")) return "YT";
  if (id.includes("tiktok")) return "TT";
  if (id.includes("google_business") || id.includes("google-business")) return "GBP";
  const base = channelId.split("+")[0] || channelId;
  return base.slice(0, 3).toUpperCase();
}
function channelChipClass(channelId) {
  const id = channelId.toLowerCase();
  if (id === "meta" || id.includes("facebook")) return "bg-[#1877F2]/15 text-[#0b5fcc] border-[#1877F2]/40";
  if (id.includes("instagram")) return "bg-[#E1306C]/15 text-[#b0104a] border-[#E1306C]/40";
  if (id.includes("linkedin")) return "bg-[#0A66C2]/15 text-[#084d93] border-[#0A66C2]/40";
  if (id.includes("youtube")) return "bg-[#FF0000]/12 text-[#b00000] border-[#FF0000]/35";
  if (id.includes("tiktok")) return "bg-zinc-800/10 text-zinc-900 border-zinc-400";
  if (id.includes("google_business") || id.includes("google-business")) {
    return "bg-[#34A853]/15 text-[#1e7a38] border-[#34A853]/40";
  }
  return "bg-[var(--social-soft,#f3f4f6)] text-[var(--social-ink,#1a1a1a)] border-[var(--social-line,#e5e7eb)]";
}
function postSnippet(caption, max = 72) {
  const t = caption.replace(/\s+/g, " ").trim();
  if (!t) return "No text";
  if (t.length <= max) return t;
  return `${t.slice(0, Math.max(1, max - 1))}\u2026`;
}
function summarizeByChannel(posts, labelOf) {
  const map = /* @__PURE__ */ new Map();
  for (const p of posts) {
    map.set(p.channel, (map.get(p.channel) || 0) + 1);
  }
  const byChannel = [...map.entries()].map(([id, count]) => ({
    id,
    label: labelOf(id),
    abbrev: channelAbbrev(id),
    count
  })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  return { total: posts.length, byChannel };
}
function formatChipTime(iso) {
  if (!iso) return "";
  const d2 = new Date(iso);
  if (Number.isNaN(d2.getTime())) return "";
  return d2.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
function localDayKey(d2) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${d2.getFullYear()}-${pad(d2.getMonth() + 1)}-${pad(d2.getDate())}`;
}
function startOfLocalDay(d2) {
  const out = new Date(d2);
  out.setHours(0, 0, 0, 0);
  return out;
}
function postCalendarIso(post) {
  return post.scheduledAt || post.publishedAt || null;
}
function postCalendarDayKey(post) {
  const iso = postCalendarIso(post);
  if (!iso) return null;
  const d2 = new Date(iso);
  if (Number.isNaN(d2.getTime())) return null;
  return localDayKey(d2);
}

// src/account-health.ts
function formatEtShort(iso) {
  if (!iso) return "";
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return "";
  const s = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(t));
  return `${s.replace(",", "")} ET`;
}
function accountLastErrorText(a) {
  if (!a.lastErrorAt) return null;
  const http = a.lastErrorHttp ? ` (HTTP ${a.lastErrorHttp})` : "";
  const text = String(a.lastError || "").replace(/\s+/g, " ").trim();
  const clipped = text.length > 300 ? `${text.slice(0, 299).trimEnd()}\u2026` : text;
  return `Last error ${formatEtShort(a.lastErrorAt)}${http}${clipped ? `: ${clipped}` : ""}`;
}
function accountLastOkText(a) {
  const when3 = formatEtShort(a.lastOkAt);
  return when3 ? `Last OK ${when3}` : "Last OK: never verified";
}
function accountErrorIsCurrent(a) {
  const e = a.lastErrorAt ? Date.parse(a.lastErrorAt) : NaN;
  if (!Number.isFinite(e)) return false;
  const ok = a.lastOkAt ? Date.parse(a.lastOkAt) : NaN;
  return !Number.isFinite(ok) || e > ok;
}
var GOOGLE_CHANNELS = /* @__PURE__ */ new Set(["youtube", "google_business"]);
function ms(v) {
  if (v == null || v === "") return NaN;
  return typeof v === "number" ? v : Date.parse(String(v));
}
function formatDateEtShort(v) {
  const t = ms(v);
  if (!Number.isFinite(t)) return "";
  return new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", year: "numeric" }).format(new Date(t));
}
function accountReconnectBy(channel, a) {
  if (a.reconnectBy) return a.reconnectBy;
  if (channel === "linkedin") return a.hasRefreshToken ? a.refreshExpiresAt || null : a.expiresAt || null;
  if (channel === "tiktok") return a.refreshExpiresAt || null;
  return null;
}
function accountExpiryText(channel, a, now = Date.now()) {
  if (GOOGLE_CHANNELS.has(channel)) return null;
  if (channel === "linkedin" || channel === "tiktok") {
    const by = accountReconnectBy(channel, a);
    const d3 = formatDateEtShort(by);
    if (!d3) return "Reconnect date not on file";
    return ms(by) <= now ? `Reconnect needed (ended ${d3})` : `Reconnect by ${d3}`;
  }
  const d2 = formatDateEtShort(a.expiresAt);
  if (!d2) return null;
  if (ms(a.expiresAt) <= now) return `Expired ${d2}`;
  return ms(a.expiresAt) - now <= 14 * 864e5 ? `Reconnect by ${d2}` : `Expires ${d2}`;
}
function accountVerifiedText(a) {
  const when3 = formatEtShort(a.lastOkAt);
  return when3 ? `Last verified ${when3}` : "Not verified yet";
}

// src/media-source.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var MEDIA_SOURCES = ["gallery", "flippa", "video", "stock", "ai"];
var MEDIA_SOURCE_LABEL = {
  gallery: "Gallery",
  flippa: "Flippa demo",
  video: "Peaks video",
  stock: "Stock",
  ai: "AI"
};
var MEDIA_MIX_DAYS = 14;
function postMediaSource(post) {
  var _a, _b;
  const raw = (_b = post.mediaSource) != null ? _b : (_a = post.ai) == null ? void 0 : _a.mediaSource;
  return typeof raw === "string" && MEDIA_SOURCES.includes(raw) ? raw : null;
}
function mediaMix(items, now = Date.now()) {
  var _a, _b, _c, _d;
  const since = now - MEDIA_MIX_DAYS * 864e5;
  const counts = /* @__PURE__ */ new Map();
  for (const it of items) {
    const source = postMediaSource(it);
    if (!source) continue;
    const t = new Date((_c = (_b = (_a = it.usedAt) != null ? _a : it.publishedAt) != null ? _b : it.scheduledAt) != null ? _c : NaN).getTime();
    if (!Number.isFinite(t) || t < since || t > now) continue;
    counts.set(source, ((_d = counts.get(source)) != null ? _d : 0) + 1);
  }
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  const rows = MEDIA_SOURCES.map((source) => {
    var _a2;
    const count = (_a2 = counts.get(source)) != null ? _a2 : 0;
    return { source, count, pct: total ? Math.round(count / total * 100) : 0 };
  });
  return { total, rows };
}
function MediaSourceBadge({ post }) {
  const source = postMediaSource(post);
  if (!source) return null;
  return /* @__PURE__ */ jsx("span", { className: "rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-800", title: "Media source", children: MEDIA_SOURCE_LABEL[source] });
}
function MediaMixReadout({ posts, now }) {
  const { total, rows } = mediaMix(posts, now);
  if (!total) return null;
  return /* @__PURE__ */ jsxs("p", { className: "text-xs text-slate-700", "aria-label": "Media mix, last 14 days", children: [
    /* @__PURE__ */ jsx("span", { className: "font-semibold", children: "Media mix, 14 days:" }),
    " ",
    rows.filter((r) => r.count).map((r) => `${MEDIA_SOURCE_LABEL[r.source]} ${r.count} (${r.pct}%)`).join(" \xB7 ")
  ] });
}

// src/ui.ts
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
var STATUS_STYLE = {
  draft: "bg-gray-100 text-gray-800",
  scheduled: "bg-blue-50 text-blue-800",
  publishing: "bg-amber-50 text-amber-800",
  published: "bg-green-50 text-green-800",
  failed: "bg-red-50 text-red-800",
  cancelled: "bg-gray-100 text-gray-600",
  removed: "bg-gray-100 text-gray-600"
};

// src/hook.ts
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
function loadErrorMessage(err) {
  const raw = err instanceof Error ? err.message : String(err || "");
  const name = err instanceof Error ? err.name : "";
  if (name === "AbortError" || name === "TimeoutError" || /signal timed out|aborted|timeout/i.test(raw)) {
    return "Social is taking longer than usual to load. Wait a moment, then retry.";
  }
  return raw || "Could not load Social";
}
function primedDesk() {
  if (typeof window === "undefined") return null;
  const raw = window.__brandSocialDesk;
  if (!raw || typeof raw.workspaceId !== "string" || !Array.isArray(raw.posts)) return null;
  return raw;
}
function useSocialStaff(api) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsgText] = useState("");
  const [msgTone, setMsgTone] = useState("ok");
  const setMsg = useCallback((next, tone = "ok") => {
    setMsgText(next);
    setMsgTone(tone);
  }, []);
  const latest = useRef(0);
  const apiRef = useRef(api);
  apiRef.current = api;
  const dataRef = useRef(null);
  dataRef.current = data;
  const reload = useCallback(async () => {
    const req = ++latest.current;
    if (!dataRef.current) setLoading(true);
    setLoadError("");
    try {
      const next = await apiRef.current.load();
      if (req !== latest.current) return;
      setData(next);
      setLoadError("");
    } catch (err) {
      if (req !== latest.current) return;
      setLoadError(loadErrorMessage(err));
    } finally {
      if (req === latest.current) setLoading(false);
    }
  }, []);
  useLayoutEffect(() => {
    const primed = primedDesk();
    if (!primed) return;
    dataRef.current = primed;
    setData(primed);
    setLoading(false);
  }, []);
  useEffect(() => {
    void reload();
  }, [reload]);
  const run = useCallback(
    async (fn) => {
      setBusy(true);
      setMsg("");
      try {
        const out = await fn();
        await reload();
        if (out) setMsg(out);
        return true;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Something went wrong";
        try {
          await reload();
        } catch (e) {
        }
        setMsg(message, "warn");
        return false;
      } finally {
        setBusy(false);
      }
    },
    [reload, setMsg]
  );
  return { api, data, loading, loadError, busy, msg, msgTone, setMsg, reload, run };
}

// src/visual.tsx
import { useRef as useRef2, useState as useState2 } from "react";

// src/video-play.ts
function effectiveVideoCors(choice, crossOriginSrc) {
  if (choice === "omit") return void 0;
  return crossOriginSrc ? "anonymous" : void 0;
}
function corsChoiceAfterMediaError(effective) {
  if (effective === "anonymous") return "omit";
  return "broken";
}

// src/visual.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function pathOf(url) {
  try {
    return new URL(url).pathname;
  } catch (e) {
    return url;
  }
}
function sameOriginUrl(url) {
  if (typeof window === "undefined") return false;
  if (url.startsWith("/")) return true;
  try {
    return new URL(url, window.location.origin).origin === window.location.origin;
  } catch (e) {
    return false;
  }
}
function playableMediaUrl(url) {
  if (typeof url !== "string") return "";
  const raw = url.trim();
  if (!raw) return "";
  if (raw.startsWith("https://") || raw.startsWith("http://")) return raw;
  if (raw.startsWith("/")) return raw;
  return "";
}
function MediaMissing({
  kind,
  onNewImage,
  onGenerateVideo
}) {
  return /* @__PURE__ */ jsxs2("div", { className: "flex h-48 w-48 flex-col items-center justify-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-2 text-center", children: [
    /* @__PURE__ */ jsx2("p", { className: "text-xs font-semibold text-amber-950", children: "Media missing, regenerate" }),
    kind === "image" && onNewImage ? /* @__PURE__ */ jsx2("button", { type: "button", className: ui.primary, onClick: onNewImage, children: "New image" }) : null,
    kind === "video" && onGenerateVideo ? /* @__PURE__ */ jsx2("button", { type: "button", className: ui.primary, onClick: onGenerateVideo, children: "Make video" }) : null
  ] });
}
function PostVisual({
  imageUrls,
  videoUrl,
  linkUrl,
  ai,
  onNewImage,
  onGenerateVideo
}) {
  var _a;
  const spec = (_a = ai == null ? void 0 : ai.post) == null ? void 0 : _a.visual;
  const [brokenImages, setBrokenImages] = useState2({});
  const [videoBroken, setVideoBroken] = useState2(false);
  const [corsChoice, setCorsChoice] = useState2("auto");
  const [playing, setPlaying] = useState2(false);
  const [progress, setProgress] = useState2({ current: 0, duration: 0 });
  const videoRef = useRef2(null);
  const needsImage = Boolean((ai == null ? void 0 : ai.needsImage) || (ai == null ? void 0 : ai.imageError));
  const linkedVideo = playableMediaUrl(videoUrl) || playableMediaUrl(ai == null ? void 0 : ai.videoUrl);
  const videoMissing = (spec == null ? void 0 : spec.type) === "video" && !linkedVideo;
  const useCors = linkedVideo ? !sameOriginUrl(linkedVideo) : false;
  const effectiveCors = effectiveVideoCors(corsChoice, useCors);
  const [corsFor, setCorsFor] = useState2(linkedVideo);
  if (linkedVideo !== corsFor) {
    setCorsFor(linkedVideo);
    setCorsChoice("auto");
    setVideoBroken(false);
    setPlaying(false);
  }
  function dropCorsIfAnonymous() {
    if (corsChoiceAfterMediaError(effectiveCors) === "omit") {
      setCorsChoice("omit");
      return true;
    }
    return false;
  }
  function togglePlay(event) {
    event.preventDefault();
    event.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    if (!el.paused && !el.ended) {
      el.pause();
      setPlaying(false);
      return;
    }
    const start = () => {
      void el.play().then(() => setPlaying(true)).catch((err) => {
        const name = err && typeof err === "object" && "name" in err ? String(err.name) : "";
        if (name === "AbortError") {
          void el.play().then(() => setPlaying(true)).catch(() => {
            if (!dropCorsIfAnonymous()) setVideoBroken(true);
          });
          return;
        }
        if (!dropCorsIfAnonymous()) setVideoBroken(true);
      });
    };
    start();
  }
  function formatClock(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }
  return /* @__PURE__ */ jsxs2("div", { className: "mt-2 space-y-2", children: [
    needsImage && !imageUrls.length ? /* @__PURE__ */ jsx2(MediaMissing, { kind: "image", onNewImage }) : null,
    videoMissing ? /* @__PURE__ */ jsx2(MediaMissing, { kind: "video", onGenerateVideo }) : null,
    imageUrls.length ? /* @__PURE__ */ jsx2("div", { className: "flex flex-wrap gap-2", children: imageUrls.map(
      (src) => brokenImages[src] ? /* @__PURE__ */ jsx2(MediaMissing, { kind: "image", onNewImage }, src) : /* @__PURE__ */ jsx2("a", { href: src, target: "_blank", rel: "noreferrer", children: /* @__PURE__ */ jsx2(
        "img",
        {
          src,
          alt: "",
          className: "h-48 w-48 rounded-lg border border-[var(--social-line,#e5e7eb)] object-cover",
          onError: () => setBrokenImages((prev) => __spreadProps(__spreadValues({}, prev), { [src]: true }))
        }
      ) }, src)
    ) }) : null,
    (ai == null ? void 0 : ai.imageSourceUrl) ? /* @__PURE__ */ jsxs2("p", { className: `text-xs ${ui.muted}`, children: [
      "Photo from the brand site: ",
      pathOf(ai.imageSourceUrl)
    ] }) : null,
    (ai == null ? void 0 : ai.imageError) ? /* @__PURE__ */ jsxs2("p", { className: "text-xs text-amber-800", children: [
      "Image: ",
      ai.imageError
    ] }) : null,
    (ai == null ? void 0 : ai.needsImage) ? /* @__PURE__ */ jsx2("p", { className: "text-xs font-semibold text-amber-900", children: "Image failed, try New image" }) : null,
    linkedVideo ? videoBroken ? /* @__PURE__ */ jsxs2("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx2("p", { className: `text-xs ${ui.muted}`, children: "Video is linked. The card preview did not play." }),
      /* @__PURE__ */ jsx2("a", { href: linkedVideo, target: "_blank", rel: "noreferrer", className: "text-xs underline", children: "open file" })
    ] }) : /* @__PURE__ */ jsxs2("div", { className: "relative inline-block max-w-full space-y-1", children: [
      /* @__PURE__ */ jsx2(
        "video",
        {
          ref: videoRef,
          src: linkedVideo,
          crossOrigin: effectiveCors,
          controls: true,
          playsInline: true,
          preload: "metadata",
          className: "max-h-80 w-auto max-w-full rounded-lg border border-[var(--social-line,#e5e7eb)] bg-black",
          onPlay: () => setPlaying(true),
          onPause: () => setPlaying(false),
          onTimeUpdate: (e) => {
            const el = e.currentTarget;
            setProgress({
              current: el.currentTime || 0,
              duration: Number.isFinite(el.duration) ? el.duration : 0
            });
          },
          onLoadedMetadata: (e) => {
            const el = e.currentTarget;
            setProgress({
              current: el.currentTime || 0,
              duration: Number.isFinite(el.duration) ? el.duration : 0
            });
          },
          onError: () => {
            if (!dropCorsIfAnonymous()) setVideoBroken(true);
          }
        },
        `${linkedVideo}:${effectiveCors || "omit"}`
      ),
      /* @__PURE__ */ jsx2(
        "div",
        {
          className: "h-1.5 w-full overflow-hidden rounded-full bg-[var(--social-line,#e5e7eb)]",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Math.max(1, Math.round(progress.duration)),
          "aria-valuenow": Math.round(progress.current),
          "aria-label": "Video progress",
          children: /* @__PURE__ */ jsx2(
            "div",
            {
              className: "h-full bg-[var(--social-accent,#111827)] transition-[width] duration-150",
              style: {
                width: `${progress.duration > 0 ? Math.min(100, progress.current / progress.duration * 100) : 0}%`
              }
            }
          )
        }
      ),
      /* @__PURE__ */ jsxs2("p", { className: `text-xs ${ui.muted}`, children: [
        /* @__PURE__ */ jsx2(
          "button",
          {
            type: "button",
            className: "mr-2 rounded-full bg-black px-3 py-1 text-xs font-semibold text-white",
            onPointerDown: (event) => event.stopPropagation(),
            onClick: togglePlay,
            "aria-label": playing ? "Pause video" : "Play video",
            children: playing ? "Pause" : "Play"
          }
        ),
        formatClock(progress.current),
        progress.duration > 0 ? ` / ${formatClock(progress.duration)}` : "",
        typeof (ai == null ? void 0 : ai.videoDurationMs) === "number" ? ` \xB7 ${(Number(ai.videoDurationMs) / 1e3).toFixed(1)}s meta` : "",
        (ai == null ? void 0 : ai.videoAspectRatio) ? ` \xB7 ${String(ai.videoAspectRatio)}` : "",
        (ai == null ? void 0 : ai.videoStretched) ? " \xB7 short VO padded to 15s (rewrite longer for a denser fill)" : "",
        " \xB7 ",
        /* @__PURE__ */ jsx2("a", { href: linkedVideo, target: "_blank", rel: "noreferrer", className: "underline", children: "open file" })
      ] })
    ] }) : null,
    linkUrl ? /* @__PURE__ */ jsxs2("p", { className: `text-xs ${ui.muted} break-all`, children: [
      "Link:",
      " ",
      /* @__PURE__ */ jsx2("a", { href: linkUrl, target: "_blank", rel: "noreferrer", className: "underline", children: linkUrl })
    ] }) : null,
    spec ? /* @__PURE__ */ jsxs2("details", { className: "rounded-lg border border-[var(--social-line,#e5e7eb)] bg-[var(--social-soft,#f9fafb)] px-3 py-2 text-xs", children: [
      /* @__PURE__ */ jsxs2("summary", { className: "cursor-pointer font-semibold", children: [
        "Visual: ",
        spec.type,
        ", ",
        spec.aspectRatio
      ] }),
      /* @__PURE__ */ jsxs2("dl", { className: "mt-2 space-y-1", children: [
        /* @__PURE__ */ jsxs2("div", { children: [
          /* @__PURE__ */ jsx2("dt", { className: "font-semibold", children: "Concept" }),
          /* @__PURE__ */ jsx2("dd", { children: spec.concept })
        ] }),
        /* @__PURE__ */ jsxs2("div", { children: [
          /* @__PURE__ */ jsx2("dt", { className: "font-semibold", children: "Text on image" }),
          /* @__PURE__ */ jsx2("dd", { children: spec.overlayText })
        ] }),
        /* @__PURE__ */ jsxs2("div", { children: [
          /* @__PURE__ */ jsx2("dt", { className: "font-semibold", children: "Image prompt" }),
          /* @__PURE__ */ jsx2("dd", { className: "whitespace-pre-wrap", children: spec.imagePrompt })
        ] }),
        spec.storyboard ? /* @__PURE__ */ jsxs2("div", { children: [
          /* @__PURE__ */ jsx2("dt", { className: "font-semibold", children: "Storyboard" }),
          /* @__PURE__ */ jsx2("dd", { className: "whitespace-pre-wrap", children: `0 to 3s: ${spec.storyboard.hookVisual}
3 to 15s: ${spec.storyboard.bodyVisual}
Captions: ${spec.storyboard.captions}
Voiceover: ${spec.storyboard.voiceover}` })
        ] }) : null
      ] })
    ] }) : null
  ] });
}

// src/publish-preview.tsx
import { useState as useState3 } from "react";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
function PublishPreview(props) {
  const { spec } = props;
  const [measured, setMeasured] = useState3(null);
  if (!spec) return null;
  const media = spec.kind === "video" ? props.videoUrl : props.imageUrl;
  const size = measured && measured.url === media ? measured : null;
  const vertical = spec.height > spec.width;
  const frameW = vertical ? 200 : 300;
  const frameH = Math.round(frameW * spec.height / spec.width);
  const exact = size ? exactForSpec(spec, size.width, size.height) : false;
  const over = spec.captionMax ? props.caption.length - spec.captionMax : 0;
  const z = spec.safeZone;
  const pct = (n) => `${(n * 100).toFixed(1)}%`;
  const ads = /ads-template/i.test(z.note);
  return /* @__PURE__ */ jsxs3("figure", { className: "space-y-2 rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white p-3", children: [
    /* @__PURE__ */ jsxs3("figcaption", { className: `text-xs font-semibold ${ui.ink}`, children: [
      "Publish preview: ",
      spec.label,
      " ",
      spec.width,
      "x",
      spec.height
    ] }),
    spec.error ? /* @__PURE__ */ jsx3("p", { className: `text-xs ${ui.error}`, children: spec.error }) : null,
    /* @__PURE__ */ jsxs3("div", { className: vertical ? "flex flex-wrap items-start gap-4" : "space-y-2", children: [
      /* @__PURE__ */ jsxs3(
        "div",
        {
          className: "relative overflow-hidden rounded-xl border-4 border-[#1A1A1A] bg-black",
          style: { width: frameW, height: frameH },
          "aria-label": `${spec.label} frame`,
          children: [
            media ? spec.kind === "video" ? /* @__PURE__ */ jsx3(
              "video",
              {
                src: media,
                muted: true,
                playsInline: true,
                controls: true,
                className: "h-full w-full",
                onLoadedMetadata: (e) => setMeasured({ url: media, width: e.currentTarget.videoWidth, height: e.currentTarget.videoHeight })
              }
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              /* @__PURE__ */ jsx3(
                "img",
                {
                  src: media,
                  alt: "",
                  className: "h-full w-full",
                  onLoad: (e) => setMeasured({ url: media, width: e.currentTarget.naturalWidth, height: e.currentTarget.naturalHeight })
                }
              )
            ) : /* @__PURE__ */ jsx3("p", { className: "p-3 text-xs text-white/70", children: "Attach media to see the preview." }),
            /* @__PURE__ */ jsx3("div", { className: "pointer-events-none absolute inset-x-0 top-0 bg-red-500/25", style: { height: pct(z.top) } }),
            /* @__PURE__ */ jsx3("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 bg-red-500/25", style: { height: pct(z.bottom) } }),
            /* @__PURE__ */ jsx3("div", { className: "pointer-events-none absolute inset-y-0 left-0 bg-red-500/20", style: { width: pct(z.left) } }),
            /* @__PURE__ */ jsx3("div", { className: "pointer-events-none absolute inset-y-0 right-0 bg-red-500/20", style: { width: pct(z.right) } }),
            vertical && props.caption ? /* @__PURE__ */ jsxs3(
              "p",
              {
                className: "pointer-events-none absolute text-[10px] leading-tight text-white drop-shadow",
                style: { left: pct(z.left), right: pct(z.right), bottom: "4%" },
                children: [
                  props.caption.slice(0, 120),
                  props.caption.length > 120 ? "\u2026" : ""
                ]
              }
            ) : null
          ]
        }
      ),
      /* @__PURE__ */ jsxs3("div", { className: `max-w-md space-y-1 text-xs ${ui.muted}`, children: [
        media && size ? /* @__PURE__ */ jsxs3("p", { className: exact ? "text-emerald-700" : "font-semibold text-red-700", children: [
          "Stored file ",
          size.width,
          "x",
          size.height,
          exact ? ", exactly the spec (square pixels)." : `. The spec is ${spec.width}x${spec.height}. Approve stays blocked until it matches.`
        ] }) : null,
        media && size && !exact && props.onConform ? /* @__PURE__ */ jsx3("button", { type: "button", className: ui.secondary, disabled: props.conformBusy, onClick: props.onConform, children: props.conformBusy ? "Conforming\u2026" : `Conform to ${spec.width}x${spec.height}` }) : null,
        /* @__PURE__ */ jsxs3("p", { children: [
          "Shaded: unsafe zones (",
          ads ? "ads-template figures; organic help publishes no pixels" : "HOUSE inset",
          "). ",
          z.note
        ] }),
        /* @__PURE__ */ jsxs3("p", { children: [
          "Spec source: ",
          spec.source
        ] }),
        spec.captionMax ? /* @__PURE__ */ jsxs3("p", { children: [
          "Caption ",
          props.caption.length,
          " of ",
          spec.captionMax,
          " characters",
          over > 0 ? /* @__PURE__ */ jsxs3("span", { className: "font-semibold text-red-700", children: [
            ". ",
            over,
            " over: the network cuts it here."
          ] }) : "."
        ] }) : null,
        !vertical && props.caption ? /* @__PURE__ */ jsxs3("p", { className: `whitespace-pre-wrap break-words rounded border border-[var(--social-line,#e5e7eb)] p-2 ${ui.ink}`, children: [
          spec.captionMax ? props.caption.slice(0, spec.captionMax) : props.caption,
          over > 0 ? /* @__PURE__ */ jsx3("span", { className: "bg-red-100 text-red-700 line-through", children: props.caption.slice(spec.captionMax) }) : null
        ] }) : null
      ] })
    ] })
  ] });
}

// src/find-image.tsx
import { useState as useState4 } from "react";
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
function FindImage(props) {
  const hook = (props.caption.split("\n").find((l) => l.trim()) || "").replace(/https?:\/\/\S+/g, "").slice(0, 80).trim();
  const [open2, setOpen] = useState4(false);
  const [query, setQuery] = useState4("");
  const [results, setResults] = useState4([]);
  const [specLabel, setSpecLabel] = useState4("");
  const [busy, setBusy] = useState4("");
  const [message, setMessage] = useState4("");
  const [cache, setCache] = useState4({});
  const errorText = (err, fallback) => err instanceof Error && err.message ? err.message : fallback;
  async function search() {
    const q = (query || hook).trim();
    if (!q) return setMessage("Type what the photo should show.");
    const key = `${props.channel}|${props.format}|${q.toLowerCase()}`;
    if (cache[key]) {
      setResults(cache[key].results);
      setSpecLabel(cache[key].label);
      return;
    }
    setBusy("search");
    setMessage("");
    try {
      const r = await props.api.search({ query: q, channel: props.channel, format: props.format });
      setResults(r.results);
      setSpecLabel(r.label);
      setCache((c) => __spreadProps(__spreadValues({}, c), { [key]: { results: r.results, label: r.label } }));
      if (!r.results.length) setMessage("No photos for that search. Try other words.");
    } catch (err) {
      setMessage(errorText(err, "Search failed."));
    } finally {
      setBusy("");
    }
  }
  async function pick(photo) {
    setBusy(photo.id);
    setMessage("");
    try {
      const r = await props.api.pick({ photoId: photo.id, channel: props.channel, format: props.format });
      props.onPicked(r);
      setMessage(
        `Attached (${r.detail || specLabel}). Photo by ${photo.photographer} on Unsplash.${r.note ? ` ${r.note}` : ""}${r.warning ? ` ${r.warning}` : ""}`
      );
      setOpen(false);
    } catch (err) {
      setMessage(errorText(err, "Could not attach that photo."));
    } finally {
      setBusy("");
    }
  }
  if (!open2) {
    return /* @__PURE__ */ jsxs4("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx4("button", { type: "button", className: ui.secondary, disabled: props.disabled, onClick: () => setOpen(true), children: "Find image" }),
      message ? /* @__PURE__ */ jsx4("p", { className: `text-xs ${ui.ink}`, children: message }) : null
    ] });
  }
  return /* @__PURE__ */ jsxs4("div", { className: "space-y-2 rounded-lg border border-[var(--social-line,#e5e7eb)] bg-[var(--social-soft,#f8fafc)] p-3", children: [
    /* @__PURE__ */ jsxs4("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsx4(
        "input",
        {
          className: `${ui.input} min-w-[12rem] flex-1`,
          placeholder: hook || "What should the photo show?",
          value: query,
          "aria-label": "Search Unsplash",
          onChange: (e) => setQuery(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              void search();
            }
          }
        }
      ),
      /* @__PURE__ */ jsx4("button", { type: "button", className: ui.primary, disabled: busy === "search", onClick: () => void search(), children: busy === "search" ? "Searching\u2026" : "Search Unsplash" }),
      /* @__PURE__ */ jsx4("button", { type: "button", className: ui.secondary, onClick: () => setOpen(false), children: "Close" })
    ] }),
    /* @__PURE__ */ jsxs4("p", { className: `text-xs ${ui.muted}`, children: [
      specLabel ? `Cropped to ${specLabel}. ` : "",
      "Check for people: do not pick a photo where a recognizable face looks like an endorsement."
    ] }),
    message ? /* @__PURE__ */ jsx4("p", { className: "text-xs text-red-700", children: message }) : null,
    /* @__PURE__ */ jsx4("ul", { className: "grid grid-cols-2 gap-2 sm:grid-cols-3", children: results.map((r) => /* @__PURE__ */ jsxs4("li", { className: "space-y-1 rounded border border-[var(--social-line,#e5e7eb)] bg-white p-1", children: [
      /* @__PURE__ */ jsx4("img", { src: r.thumb, alt: r.alt || "Unsplash photo", className: "h-28 w-full rounded object-cover" }),
      /* @__PURE__ */ jsxs4("p", { className: `text-[11px] ${ui.muted}`, children: [
        /* @__PURE__ */ jsx4("a", { className: "underline", href: r.profileUrl, target: "_blank", rel: "noreferrer", children: r.photographer }),
        " ",
        "\xB7 ",
        r.width,
        "x",
        r.height
      ] }),
      /* @__PURE__ */ jsx4("button", { type: "button", className: `${ui.primary} w-full justify-center`, disabled: Boolean(busy), onClick: () => void pick(r), children: busy === r.id ? "Attaching\u2026" : "Use this" })
    ] }, r.id)) })
  ] });
}

// src/publish-now.tsx
import { useState as useState5 } from "react";
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
function PublishNowControl({ post, state, channelLabel }) {
  const { api, busy, run } = state;
  const [open2, setOpen] = useState5(false);
  const [reason, setReason] = useState5("");
  const label = publishNowLabel(post);
  if (!api.publishNow || !label) return null;
  if (!open2) {
    return /* @__PURE__ */ jsx5("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => setOpen(true), children: label });
  }
  const ready = reason.trim().length >= 3;
  return /* @__PURE__ */ jsxs5("div", { className: "basis-full space-y-2 rounded-lg border border-[var(--social-line,#e5e7eb)] p-2 text-xs", children: [
    /* @__PURE__ */ jsxs5("label", { className: ui.label, children: [
      /* @__PURE__ */ jsxs5("span", { children: [
        label,
        " to ",
        channelLabel,
        ": reason (required, kept in the post history)"
      ] }),
      /* @__PURE__ */ jsx5(
        "input",
        {
          className: ui.input,
          value: reason,
          maxLength: 500,
          placeholder: "What was fixed, or why it missed its time",
          onChange: (e) => setReason(e.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ jsx5("p", { className: ui.muted, children: "This sends it again now through the normal publisher. Video does not go out from 11 PM to 3 AM Eastern." }),
    /* @__PURE__ */ jsxs5("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsx5(
        "button",
        {
          type: "button",
          className: ui.primary,
          disabled: busy || !ready,
          onClick: () => void run(async () => {
            const d2 = await api.publishNow(post.id, { reason: reason.trim() });
            setOpen(false);
            setReason("");
            if (d2.ok) return d2.note || "Published.";
            return d2.retryInMinutes ? `${d2.error}
Retrying in ${d2.retryInMinutes} minutes.` : d2.error || "Publish failed.";
          }),
          children: label
        }
      ),
      /* @__PURE__ */ jsx5("button", { type: "button", className: ui.secondary, onClick: () => setOpen(false), children: "Cancel" })
    ] })
  ] });
}
function PostHistory({ post }) {
  const rows = publishHistory(post);
  if (!rows.length) return null;
  return /* @__PURE__ */ jsxs5("details", { className: `text-[11px] ${ui.muted}`, children: [
    /* @__PURE__ */ jsxs5("summary", { className: "cursor-pointer font-semibold", children: [
      "History (",
      rows.length,
      ")"
    ] }),
    /* @__PURE__ */ jsx5("ul", { className: "mt-1 space-y-0.5", children: rows.map((e, i) => /* @__PURE__ */ jsx5("li", { children: historyLine(e) }, `${e.at}-${i}`)) })
  ] });
}

// src/gbp.tsx
import { useState as useState6 } from "react";
import { Fragment, jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
var GBP_MANAGE_URL2 = "https://business.google.com/locations";
var STEPS = [
  "Click Copy text on a post below.",
  /* @__PURE__ */ jsxs6(Fragment, { children: [
    "Open",
    " ",
    /* @__PURE__ */ jsx6("a", { href: GBP_MANAGE_URL2, target: "_blank", rel: "noreferrer", className: "font-semibold underline", children: "Google Business Profile" }),
    " ",
    "and pick the profile."
  ] }),
  "Select Posts, then Add post, then Update.",
  "Paste the text. Add the photo if the post has one.",
  "Turn on Button, choose Learn more, and paste the link from Copy link.",
  "Turn on Schedule this post and set the date and time shown here.",
  "Select Post. To share it on other profiles you manage, tick them first. Otherwise select Skip.",
  "Come back and click Mark posted on Google."
];
function ByHandPanel({
  posts,
  busy,
  onMarkPosted,
  locationNote
}) {
  const [note, setNote] = useState6("");
  async function copy(text, what) {
    try {
      await navigator.clipboard.writeText(text);
      setNote(`${what} copied.`);
    } catch (e) {
      setNote("Copy failed. Select the text and copy it yourself.");
    }
  }
  return /* @__PURE__ */ jsxs6("div", { className: `${ui.card} space-y-3 border-amber-300`, children: [
    /* @__PURE__ */ jsxs6("div", { children: [
      /* @__PURE__ */ jsxs6("p", { className: "text-sm font-semibold", children: [
        "Post on Google Business Profile (",
        posts.length,
        ")"
      ] }),
      /* @__PURE__ */ jsx6("p", { className: `mt-1 whitespace-pre-line text-xs ${ui.muted}`, children: `These publish through Buffer on their post day.
Each card shows the post day. Approve the post day on Drafts first.
Then post in Google Business that day and mark it posted here.` }),
      locationNote ? /* @__PURE__ */ jsx6("p", { className: `mt-2 whitespace-pre-line text-xs font-semibold ${ui.ink}`, children: `Location: ${locationNote}` }) : null
    ] }),
    /* @__PURE__ */ jsx6("ol", { className: "list-decimal space-y-1 pl-5 text-xs", children: STEPS.map((s, i) => /* @__PURE__ */ jsx6("li", { children: s }, i)) }),
    note ? /* @__PURE__ */ jsx6("p", { className: "text-xs text-green-800", children: note }) : null,
    /* @__PURE__ */ jsx6("ul", { className: "space-y-2", children: posts.map((p) => /* @__PURE__ */ jsxs6("li", { className: "space-y-2 rounded-lg border border-[var(--social-line,#e5e7eb)] p-3", children: [
      /* @__PURE__ */ jsx6("p", { className: `text-xs font-semibold ${ui.muted}`, children: formatWhen(p.scheduledAt) }),
      /* @__PURE__ */ jsx6("p", { className: "whitespace-pre-wrap text-sm", children: p.caption.trim() }),
      p.linkUrl ? /* @__PURE__ */ jsxs6("p", { className: `break-all text-xs ${ui.muted}`, children: [
        "Button link: ",
        p.linkUrl
      ] }) : null,
      /* @__PURE__ */ jsxs6("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsx6("button", { type: "button", className: ui.primary, onClick: () => void copy(p.caption.trim(), "Text"), children: "Copy text" }),
        p.linkUrl ? /* @__PURE__ */ jsx6("button", { type: "button", className: ui.secondary, onClick: () => void copy(p.linkUrl || "", "Link"), children: "Copy link" }) : null,
        onMarkPosted ? /* @__PURE__ */ jsx6("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => onMarkPosted(p.id), children: "Mark posted on Google" }) : null
      ] })
    ] }, p.id)) })
  ] });
}

// src/queue.tsx
import { useEffect as useEffect5, useMemo as useMemo4, useRef as useRef5, useState as useState13 } from "react";

// src/post-inspect.tsx
import { useEffect as useEffect3, useState as useState7 } from "react";

// src/slot-picker.tsx
import { useEffect as useEffect2, useMemo } from "react";

// src/hint.tsx
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
function Hint({ text, label = "More info" }) {
  return /* @__PURE__ */ jsxs7("span", { className: "group relative inline-flex align-middle", children: [
    /* @__PURE__ */ jsx7(
      "button",
      {
        type: "button",
        "aria-label": `${label}: ${text}`,
        className: "ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full border border-[var(--social-line)] text-[10px] font-bold leading-none text-[var(--social-muted)] hover:bg-[var(--social-soft)] focus:bg-[var(--social-soft)]",
        children: "i"
      }
    ),
    /* @__PURE__ */ jsx7(
      "span",
      {
        role: "tooltip",
        className: "pointer-events-none absolute left-0 top-full z-30 mt-1 hidden w-64 whitespace-pre-line rounded-lg border border-[var(--social-line)] bg-white p-2 text-left text-[11px] font-normal text-[var(--social-ink)] shadow-md group-focus-within:block group-hover:block",
        children: text
      }
    )
  ] });
}

// src/slot-picker.tsx
import { jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
function CadenceSlotPicker({
  value,
  onChange,
  posts,
  channel,
  excludeId,
  byHand,
  format
}) {
  var _a;
  const cadenceFormat = normalizeCadenceFormat(format);
  const policy = cadencePolicyForFormat(cadenceFormat);
  const open2 = useMemo(
    () => openCadenceSlots(posts, {
      excludeId,
      channel,
      format: cadenceFormat,
      keepLocal: value || void 0
    }),
    [posts, excludeId, channel, cadenceFormat, value]
  );
  const bookedLabels = useMemo(() => {
    const today = socialSlotDayKey(/* @__PURE__ */ new Date());
    const keys = [...occupiedCadenceDayKeys(posts, { excludeId, channel, format: cadenceFormat })].filter((key) => key >= today).sort().slice(0, 12);
    return keys.map((key) => {
      const [y, m, d2] = key.split("-").map(Number);
      const date = new Date(y, m - 1, d2, policy.hour, policy.minute);
      return date.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
    });
  }, [posts, excludeId, channel, cadenceFormat, policy.hour, policy.minute]);
  useEffect2(() => {
    if (!open2.length) return;
    if (value && open2.some((s) => s.value === value)) return;
    onChange(
      pickCadenceSlot(posts, {
        excludeId,
        channel,
        format: cadenceFormat,
        keepLocal: value || null
      })
    );
  }, [open2, value, onChange, posts, excludeId, channel, cadenceFormat]);
  const kindLabel = cadenceFormat === "video" ? "Long-form YouTube" : cadenceFormat === "short" || cadenceFormat === "reel" ? "Shorts and Reels" : "Feed posts";
  const dayHint = `${kindLabel}: ${describeCadencePolicy(policy)}.`;
  return /* @__PURE__ */ jsxs8("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxs8("label", { className: ui.label, children: [
      /* @__PURE__ */ jsx8("span", { children: byHand ? "Post day (open slots only)" : "Post day (open slots only)" }),
      /* @__PURE__ */ jsxs8(
        "select",
        {
          className: ui.input,
          value: open2.some((s) => s.value === value) ? value : ((_a = open2[0]) == null ? void 0 : _a.value) || "",
          onChange: (e) => onChange(e.target.value),
          "aria-label": byHand ? "Open post day" : "Open post day",
          disabled: !open2.length,
          children: [
            !open2.length ? /* @__PURE__ */ jsx8("option", { value: "", children: "No open cadence slots" }) : null,
            open2.map((s) => /* @__PURE__ */ jsx8("option", { value: s.value, children: s.label }, s.value))
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs8("p", { className: `text-xs ${ui.muted}`, children: [
      "Only days Approve accepts are listed: one post per channel per day, any format.",
      /* @__PURE__ */ jsx8(
        Hint,
        {
          text: `${dayHint}
Shorts and Reels are one vertical video shared by YouTube, TikTok, and Instagram. Feed images can reuse the same idea across image networks. Any post on this channel blocks the day, whatever its format (a YouTube Short and a YouTube video cannot share a day).`,
          label: "Posting days"
        }
      )
    ] }),
    bookedLabels.length ? /* @__PURE__ */ jsx8("p", { className: `text-xs ${ui.muted}`, children: `Already booked on this channel: ${bookedLabels.join(", ")}.` }) : null
  ] });
}

// src/voice-check.ts
var ROB_VOICE_ID = "FuTer9FwKXtQWNVaEkED";
function staffVideoVoiceId(post) {
  var _a;
  const raw = (_a = post.ai) == null ? void 0 : _a.videoVoice;
  return typeof raw === "string" ? raw.trim() : "";
}
function staffPostHasVideo(post) {
  var _a, _b, _c;
  if (String(post.videoUrl || "").trim()) return true;
  if (((_c = (_b = (_a = post.ai) == null ? void 0 : _a.post) == null ? void 0 : _b.visual) == null ? void 0 : _c.type) === "video") return true;
  const format = String(post.format || "").toLowerCase();
  return format === "video" || format === "long" || format === "short" || format === "reel";
}
function staffVideoVoiceCheck(post) {
  var _a, _b, _c;
  if (!staffPostHasVideo(post)) return null;
  const id = staffVideoVoiceId(post);
  if (id === ROB_VOICE_ID) return { pass: true, label: `Voice pass: ${ROB_VOICE_ID}` };
  const hasFile = Boolean(String(post.videoUrl || "").trim()) || ((_c = (_b = (_a = post.ai) == null ? void 0 : _a.post) == null ? void 0 : _b.visual) == null ? void 0 : _c.type) === "video";
  if (!id && !hasFile) return { pass: false, label: `Video missing. Add a video in Rob's voice (${ROB_VOICE_ID}) before Approve.` };
  if (!id) return { pass: false, label: `Voice fail: missing. Need ${ROB_VOICE_ID}.` };
  return { pass: false, label: `Voice fail: ${id}. Need ${ROB_VOICE_ID}.` };
}

// src/voice-badge.tsx
import { jsx as jsx9 } from "react/jsx-runtime";
function VoiceBadge({ post }) {
  const check = staffVideoVoiceCheck(post);
  if (!check) return null;
  return /* @__PURE__ */ jsx9(
    "span",
    {
      className: `rounded-full px-2 py-0.5 text-[11px] font-semibold ${check.pass ? "bg-emerald-100 text-emerald-900" : "bg-red-100 text-red-900"}`,
      children: check.label
    }
  );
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
async function confirmInPage(message, opts = {}) {
  return await open("confirm", message, opts) !== null;
}

// src/scheduled-actions.tsx
import { Fragment as Fragment2, jsx as jsx10, jsxs as jsxs9 } from "react/jsx-runtime";
function isVideoPost(p) {
  var _a, _b, _c;
  return ((_c = (_b = (_a = p.ai) == null ? void 0 : _a.post) == null ? void 0 : _b.visual) == null ? void 0 : _c.type) === "video" || Boolean(p.videoUrl);
}
function scheduledPostActions(post, api) {
  if (post.status !== "scheduled") return [];
  const out = [];
  if (api.remakeVideo && isVideoPost(post)) out.push("remakeVideo");
  if (api.backToDraft) out.push("backToDraft");
  return out;
}
var REMAKE_VIDEO_CONFIRM = "Make this video again?\nThe post goes back to Drafts and will not publish until you approve the new video.";
var REMAKE_VIDEO_DONE = "Back in Drafts. Making a new video now; approve it when it looks right.";
var BACK_TO_DRAFT_CONFIRM = "Move this post back to Drafts?\nIt will not publish until you approve it again.";
var BACK_TO_DRAFT_DONE = "Back in Drafts. Approve it again to schedule it.";
function ScheduledPostActions({
  post,
  state,
  onDone
}) {
  const { api, busy, run } = state;
  const actions = scheduledPostActions(post, api);
  if (!actions.length) return null;
  return /* @__PURE__ */ jsxs9(Fragment2, { children: [
    actions.includes("remakeVideo") ? /* @__PURE__ */ jsx10(
      "button",
      {
        type: "button",
        className: videoRenderOutdated(post) ? ui.primary : ui.secondary,
        disabled: busy || isVideoGeneratingBusy(post),
        title: "Moves this post back to Drafts and makes a new video. Approve it again when the video looks right.",
        onClick: async () => {
          if (!await confirmInPage(REMAKE_VIDEO_CONFIRM)) return;
          void run(async () => {
            await api.remakeVideo(post.id);
            onDone == null ? void 0 : onDone();
            return REMAKE_VIDEO_DONE;
          });
        },
        children: "Make video again"
      }
    ) : null,
    actions.includes("backToDraft") ? /* @__PURE__ */ jsx10(
      "button",
      {
        type: "button",
        className: ui.secondary,
        disabled: busy,
        title: "Moves this post back to Drafts. It will not publish until you approve it again.",
        onClick: async () => {
          if (!await confirmInPage(BACK_TO_DRAFT_CONFIRM)) return;
          void run(async () => {
            await api.backToDraft(post.id);
            onDone == null ? void 0 : onDone();
            return BACK_TO_DRAFT_DONE;
          });
        },
        children: "Back to draft"
      }
    ) : null
  ] });
}

// src/post-inspect.tsx
import { Fragment as Fragment3, jsx as jsx11, jsxs as jsxs10 } from "react/jsx-runtime";
function PostInspectDrawer({
  post,
  state,
  open: open2,
  onClose,
  onEditAll
}) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const { api, data, busy, run, reload, setMsg } = state;
  const [editing, setEditing] = useState7(null);
  const [redrawing, setRedrawing] = useState7(null);
  const [copyNote, setCopyNote] = useState7("");
  useEffect3(() => {
    if (!open2) {
      setEditing(null);
      setCopyNote("");
      setRedrawing(null);
    }
  }, [open2, post == null ? void 0 : post.id]);
  useEffect3(() => {
    if (!open2) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open2, onClose]);
  if (!open2 || !post || !data) return null;
  const allPosts = data.posts;
  const channelOf = (id) => data.channels.find((c) => c.id === id);
  const label = (id) => {
    var _a2, _b2;
    return (_b2 = (_a2 = channelOf(id)) == null ? void 0 : _a2.label) != null ? _b2 : id;
  };
  const channel = channelOf(post.channel);
  const pending = post.status === "draft" || post.status === "failed";
  const showByHand = showsByHandCard(post, channel);
  const live = postLiveLinks(post);
  const hint = byHandHint(post.channel);
  const showMarkFailed = !showByHand && canMarkFailedPosted(post) && Boolean(api.markPostedByHand);
  const isVideo2 = ((_c = (_b = (_a = post.ai) == null ? void 0 : _a.post) == null ? void 0 : _b.visual) == null ? void 0 : _c.type) === "video" || Boolean(post.videoUrl && !((_d = post.imageUrls) == null ? void 0 : _d.length));
  const canRedrawImage = Boolean(api.newImage) && Boolean((_e = post.ai) == null ? void 0 : _e.post) && !isVideo2 && (pending || post.status === "scheduled");
  function startEdit(p) {
    const keep = p.scheduledAt ? snapToCadenceSlot(toLocalInput(p.scheduledAt), void 0, p.format) : null;
    const when3 = pickCadenceSlot(allPosts, {
      excludeId: p.id,
      channel: p.channel,
      format: p.format,
      keepLocal: keep
    });
    setEditing({ id: p.id, caption: p.caption, when: when3 });
  }
  function approveMsg(p, scheduledAt, rescheduled) {
    const when3 = formatWhen(scheduledAt);
    const ch = channelOf(p.channel);
    if (ch == null ? void 0 : ch.byHand) {
      return rescheduled ? `Post day set to ${when3}.
Buffer publishes it that day.` : `Approved for ${when3}.
Buffer publishes it that day.`;
    }
    return rescheduled ? `Rescheduled for ${when3}.` : `Approved. Scheduled for ${when3}.
It is now under Scheduled.`;
  }
  async function saveEdit(p) {
    if (!editing || !editing.when || !editing.caption.trim()) return;
    const when3 = snapToCadenceSlot(editing.when, void 0, p.format);
    const scheduledAt = new Date(when3).toISOString();
    const edits = { caption: editing.caption.trim(), scheduledAt };
    const ok = await run(async () => {
      if (p.status === "scheduled" && api.reschedule) await api.reschedule(p.id, edits);
      else await api.approve(p.id, edits);
      return approveMsg(p, scheduledAt, p.status === "scheduled");
    });
    if (ok) {
      setEditing(null);
      onClose();
    }
  }
  function approve(p) {
    if (!p.scheduledAt || new Date(p.scheduledAt).getTime() < Date.now()) {
      startEdit(__spreadProps(__spreadValues({}, p), { scheduledAt: null }));
      const ch = channelOf(p.channel);
      state.setMsg(
        (ch == null ? void 0 : ch.byHand) ? "Pick an open post day, then Approve and schedule." : "Pick an open slot, then Approve and schedule.",
        "warn"
      );
      return;
    }
    void run(async () => {
      await api.approve(p.id);
      return approveMsg(p, p.scheduledAt, false);
    });
  }
  async function newImage(p, source) {
    if (!api.newImage) return;
    setRedrawing(`${p.id}:${source}`);
    try {
      await run(async () => {
        await api.newImage(p.id, source);
        return "New image ready.";
      });
    } finally {
      setRedrawing(null);
    }
  }
  async function generateVideo(p) {
    if (!api.generateVideo) return;
    setRedrawing(`${p.id}:video`);
    try {
      await run(async () => {
        const startedAt = Date.now();
        const out = await api.generateVideo(p.id);
        if (out && out.status === "generating") {
          setMsg(`Making your video. It will show in Library in about a minute.`);
          await reload();
          const ready = await pollUntilVideoReady({
            postId: p.id,
            startedAt,
            load: () => api.load(),
            reload
          });
          const msg = videoReadyStaffMessage(ready);
          if (/Make it again before you approve|Add a few words and make it again/i.test(msg)) {
            throw new Error(msg);
          }
          return msg;
        }
        return videoReadyStaffMessage(out && typeof out === "object" ? out : null);
      });
    } finally {
      setRedrawing(null);
    }
  }
  async function copyText(text, what) {
    try {
      await navigator.clipboard.writeText(text);
      setCopyNote(`${what} copied.`);
    } catch (e) {
      setCopyNote("Copy failed. Select the text and copy it yourself.");
    }
  }
  return /* @__PURE__ */ jsxs10("div", { className: "fixed inset-0 z-50 flex justify-end", role: "dialog", "aria-modal": "true", "aria-label": "Post details", children: [
    /* @__PURE__ */ jsx11("button", { type: "button", className: "absolute inset-0 bg-black/30", "aria-label": "Close", onClick: onClose }),
    /* @__PURE__ */ jsxs10("aside", { className: "relative z-10 flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-[var(--social-line,#e5e7eb)] bg-white shadow-xl", children: [
      /* @__PURE__ */ jsxs10("div", { className: "sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-[var(--social-line,#e5e7eb)] bg-white px-4 py-3", children: [
        /* @__PURE__ */ jsxs10("div", { className: "flex min-w-0 flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsx11(
            "span",
            {
              className: `rounded border px-1.5 py-0.5 text-[11px] font-bold ${channelChipClass(post.channel)}`,
              children: channelAbbrev(post.channel)
            }
          ),
          /* @__PURE__ */ jsx11("span", { className: `truncate text-sm font-semibold ${ui.ink}`, children: label(post.channel) }),
          /* @__PURE__ */ jsx11("span", { className: `rounded-full px-2 py-0.5 text-[11px] font-semibold ${(_f = STATUS_STYLE[post.status]) != null ? _f : ""}`, children: post.status })
        ] }),
        /* @__PURE__ */ jsx11("button", { type: "button", className: ui.secondary, onClick: onClose, children: "Close" })
      ] }),
      /* @__PURE__ */ jsxs10("div", { className: "space-y-3 p-4 text-sm", children: [
        /* @__PURE__ */ jsxs10("p", { className: `text-xs ${ui.muted}`, children: [
          (_g = FORMAT_LABEL[post.format]) != null ? _g : post.format,
          " \xB7 ",
          formatWhen(post.publishedAt || post.scheduledAt),
          (channel == null ? void 0 : channel.byHand) ? " \xB7 Buffer" : "",
          post.postedByHand ? " \xB7 marked posted" : ""
        ] }),
        /* @__PURE__ */ jsx11(VoiceBadge, { post }),
        /* @__PURE__ */ jsx11(MediaSourceBadge, { post }),
        post.title ? /* @__PURE__ */ jsx11("p", { className: "font-medium", children: post.title }) : null,
        /* @__PURE__ */ jsx11("p", { className: `whitespace-pre-wrap ${ui.ink}`, children: post.caption }),
        /* @__PURE__ */ jsx11(PostVisual, { imageUrls: post.imageUrls, videoUrl: post.videoUrl, linkUrl: post.linkUrl, ai: post.ai }),
        post.lastError ? /* @__PURE__ */ jsx11("p", { className: "whitespace-pre-line text-xs text-red-700", children: post.lastError }) : null,
        /* @__PURE__ */ jsx11(PostHistory, { post }),
        post.approvedBy ? /* @__PURE__ */ jsxs10("p", { className: `text-[11px] ${ui.muted}`, children: [
          "Approved by ",
          post.approvedBy
        ] }) : null,
        copyNote ? /* @__PURE__ */ jsx11("p", { className: "text-xs text-green-800", children: copyNote }) : null,
        showMarkFailed ? /* @__PURE__ */ jsxs10("div", { className: "space-y-2 rounded-lg border border-amber-300 bg-amber-50/50 p-2 text-xs", children: [
          /* @__PURE__ */ jsxs10("p", { className: "font-semibold", children: [
            "Already live on ",
            label(post.channel),
            "?"
          ] }),
          /* @__PURE__ */ jsx11("p", { className: ui.muted, children: "Only if it really published. This sets Published with who marked it and when." }),
          /* @__PURE__ */ jsx11(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy,
              onClick: () => void run(async () => {
                await api.markPostedByHand(post.id);
                return "Marked posted.";
              }),
              children: "Mark posted"
            }
          )
        ] }) : null,
        showByHand ? /* @__PURE__ */ jsxs10("div", { className: "space-y-2 rounded-lg border border-amber-300 bg-amber-50/50 p-2 text-xs", children: [
          /* @__PURE__ */ jsx11("p", { className: "font-semibold", children: hint.title }),
          /* @__PURE__ */ jsxs10("p", { className: ui.muted, children: [
            "Copy the text",
            post.linkUrl ? " and link" : "",
            ", post in the app, then mark posted."
          ] }),
          hint.href !== "#" ? /* @__PURE__ */ jsx11("a", { href: hint.href, target: "_blank", rel: "noreferrer", className: "font-semibold underline", children: hint.hrefLabel }) : null,
          /* @__PURE__ */ jsxs10("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ jsx11("button", { type: "button", className: ui.primary, onClick: () => void copyText(post.caption.trim(), "Text"), children: "Copy text" }),
            post.linkUrl ? /* @__PURE__ */ jsx11(
              "button",
              {
                type: "button",
                className: ui.secondary,
                onClick: () => void copyText(post.linkUrl || "", "Link"),
                children: "Copy link"
              }
            ) : null,
            api.markPostedByHand ? /* @__PURE__ */ jsx11(
              "button",
              {
                type: "button",
                className: ui.secondary,
                disabled: busy,
                onClick: () => void run(async () => {
                  await api.markPostedByHand(post.id);
                  return "Marked posted.";
                }),
                children: "Mark posted"
              }
            ) : null
          ] })
        ] }) : null,
        /* @__PURE__ */ jsxs10("div", { className: "flex flex-wrap gap-2 border-t border-[var(--social-line,#e5e7eb)] pt-3", children: [
          pending ? /* @__PURE__ */ jsx11("button", { type: "button", className: ui.primary, disabled: busy, onClick: () => approve(post), children: (channel == null ? void 0 : channel.byHand) ? "Approve and schedule" : "Approve and schedule" }) : null,
          pending || post.status === "scheduled" ? /* @__PURE__ */ jsx11("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => startEdit(post), children: post.status === "scheduled" ? (channel == null ? void 0 : channel.byHand) ? "Edit or change post day" : "Edit or reschedule" : "Edit" }) : null,
          pending && onEditAll ? /* @__PURE__ */ jsx11(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy,
              onClick: () => {
                onEditAll(post);
                onClose();
              },
              children: "All fields"
            }
          ) : null,
          canRedrawImage ? /* @__PURE__ */ jsxs10(Fragment3, { children: [
            /* @__PURE__ */ jsx11(
              "button",
              {
                type: "button",
                className: ui.secondary,
                disabled: redrawing !== null,
                onClick: () => void newImage(post, "ai"),
                children: redrawing === `${post.id}:ai` ? "Making image\u2026" : "New image"
              }
            ),
            /* @__PURE__ */ jsx11(
              "button",
              {
                type: "button",
                className: ui.secondary,
                disabled: redrawing !== null,
                onClick: () => void newImage(post, "site"),
                children: redrawing === `${post.id}:site` ? "Finding photo\u2026" : "Site image"
              }
            )
          ] }) : null,
          pending && api.generateVideo && ((_j = (_i = (_h = post.ai) == null ? void 0 : _h.post) == null ? void 0 : _i.visual) == null ? void 0 : _j.type) === "video" ? /* @__PURE__ */ jsxs10("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx11(
              "button",
              {
                type: "button",
                className: ui.secondary,
                disabled: redrawing !== null,
                onClick: () => void generateVideo(post),
                children: redrawing === `${post.id}:video` || isVideoGeneratingBusy(post) ? "Making your video. It will show in Library in about a minute." : post.videoUrl ? "Make video again" : "Make video"
              }
            ),
            displayVideoError(post) ? /* @__PURE__ */ jsx11("p", { className: `text-xs ${ui.error}`, children: displayVideoError(post) }) : null
          ] }) : null,
          api.runPreflight && runPreflightLabel(post) ? /* @__PURE__ */ jsx11(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy,
              "data-preflight": "run",
              title: "Runs the preflight checks (with automatic retries). Republish now and Approve need a passing preflight.",
              onClick: () => void run(async () => {
                await api.runPreflight(post.id);
                return "Preflight ran. If it passed, use Republish now or Approve and schedule. If not, the card shows Needs review with how to pass.";
              }),
              children: runPreflightLabel(post)
            }
          ) : null,
          api.publishNow && !(channel == null ? void 0 : channel.byHand) ? /* @__PURE__ */ jsx11(PublishNowControl, { post, state, channelLabel: label(post.channel) }) : null,
          /* @__PURE__ */ jsx11(ScheduledPostActions, { post, state, onDone: onClose }),
          post.status === "scheduled" && api.cancel ? /* @__PURE__ */ jsx11(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy,
              title: "Keeps a cancelled record on the Queue. It will not publish.",
              onClick: async () => {
                if (!await confirmInPage("Cancel this scheduled post?\nIt stays on the Queue as cancelled and will not go out.")) {
                  return;
                }
                void run(async () => {
                  await api.cancel(post.id);
                  onClose();
                  return "Cancelled. The record stays on the Queue as cancelled.\nIt will not go out.";
                });
              },
              children: "Cancel"
            }
          ) : null,
          post.status === "scheduled" && api.discard ? /* @__PURE__ */ jsx11(
            "button",
            {
              type: "button",
              className: ui.danger,
              disabled: busy,
              title: "Removes this post from the Queue permanently.",
              onClick: async () => {
                if (!await confirmInPage("Delete this scheduled post permanently?\nIt is removed from the Queue. This cannot be undone.")) {
                  return;
                }
                void run(async () => {
                  await api.discard(post.id);
                  onClose();
                  return "Deleted. Removed from the Queue.";
                });
              },
              children: "Delete"
            }
          ) : null,
          pending && api.discard ? /* @__PURE__ */ jsx11(
            "button",
            {
              type: "button",
              className: ui.danger,
              disabled: busy,
              onClick: async () => {
                if (!await confirmInPage("Discard this post? It will not go out.")) return;
                void run(async () => {
                  await api.discard(post.id);
                  onClose();
                  return "Discarded.";
                });
              },
              children: "Discard"
            }
          ) : null,
          live.map((l) => (
            // PLAT-636: View live on every published post (one per network).
            /* @__PURE__ */ jsx11("a", { href: l.url, target: "_blank", rel: "noreferrer", className: ui.secondary, children: live.length > 1 ? `View live on ${l.label || label(l.channel)}` : "View live" }, l.url)
          )),
          post.status === "published" && !live.length && !post.postedByHand ? /* @__PURE__ */ jsx11("span", { className: "rounded bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-900", children: "Not verified: no live link yet" }) : null,
          post.status === "published" && (channel == null ? void 0 : channel.canDelete) && !post.postedByHand && api.removePublished ? /* @__PURE__ */ jsx11(
            "button",
            {
              type: "button",
              className: ui.danger,
              disabled: busy,
              onClick: async () => {
                if (!await confirmInPage(`Delete this post from ${label(post.channel)}?`)) return;
                void run(async () => {
                  await api.removePublished(post.id);
                  onClose();
                  return "Deleted from the channel.";
                });
              },
              children: "Delete from channel"
            }
          ) : null
        ] }),
        (editing == null ? void 0 : editing.id) === post.id ? /* @__PURE__ */ jsxs10("div", { className: "mt-2 space-y-2 rounded-xl border border-[var(--social-line,#e5e7eb)] bg-[var(--social-soft,#f9fafb)] p-4", children: [
          /* @__PURE__ */ jsx11("p", { className: "text-sm font-semibold whitespace-pre-line", children: post.status === "scheduled" ? (channel == null ? void 0 : channel.byHand) ? "Edit text or the post day" : "Edit post" : (channel == null ? void 0 : channel.byHand) ? "Check the text, then pick an open post day" : "Check the text, then pick an open cadence slot" }),
          /* @__PURE__ */ jsx11(
            "textarea",
            {
              className: `${ui.input} min-h-28`,
              value: editing.caption,
              onChange: (e) => setEditing(__spreadProps(__spreadValues({}, editing), { caption: e.target.value })),
              "aria-label": "Post text"
            }
          ),
          /* @__PURE__ */ jsx11(
            CadenceSlotPicker,
            {
              value: editing.when,
              onChange: (when3) => setEditing(__spreadProps(__spreadValues({}, editing), { when: when3 })),
              posts: allPosts,
              channel: post.channel,
              excludeId: post.id,
              byHand: Boolean(channel == null ? void 0 : channel.byHand),
              format: post.format
            }
          ),
          /* @__PURE__ */ jsxs10("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsx11(
              "button",
              {
                type: "button",
                className: ui.primary,
                disabled: busy || !editing.when || !editing.caption.trim(),
                onClick: () => void saveEdit(post),
                children: post.status === "scheduled" ? "Save" : (channel == null ? void 0 : channel.byHand) ? "Approve and schedule" : "Approve and schedule"
              }
            ),
            /* @__PURE__ */ jsx11("button", { type: "button", className: ui.secondary, onClick: () => setEditing(null), children: "Cancel" })
          ] })
        ] }) : null
      ] })
    ] })
  ] });
}
function ScheduledPostRow({
  post,
  channelLabel,
  onOpen
}) {
  var _a;
  const when3 = formatWhen(post.scheduledAt);
  return /* @__PURE__ */ jsxs10(
    "button",
    {
      type: "button",
      onClick: onOpen,
      className: "flex w-full items-center gap-3 border-b border-[var(--social-line,#e5e7eb)] px-2 py-2 text-left text-sm hover:bg-[var(--social-soft,#f3f4f6)]",
      children: [
        /* @__PURE__ */ jsx11("span", { className: `w-36 shrink-0 text-xs font-semibold ${ui.ink}`, children: when3 }),
        /* @__PURE__ */ jsx11(
          "span",
          {
            className: `inline-flex w-12 shrink-0 items-center justify-center rounded border px-1 py-0.5 text-[10px] font-bold ${channelChipClass(post.channel)}`,
            title: channelLabel,
            children: channelAbbrev(post.channel)
          }
        ),
        /* @__PURE__ */ jsx11(VoiceBadge, { post }),
        /* @__PURE__ */ jsx11("span", { className: `min-w-0 flex-1 truncate ${ui.ink}`, children: post.channel.toLowerCase().includes("youtube") && post.title ? post.title : postSnippet(post.caption, 80) }),
        /* @__PURE__ */ jsx11("span", { className: `shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${(_a = STATUS_STYLE[post.status]) != null ? _a : ""}`, children: post.status }),
        post.approvedBy ? /* @__PURE__ */ jsxs10("span", { className: `shrink-0 text-[11px] ${ui.muted}`, children: [
          "Approved by ",
          post.approvedBy
        ] }) : null
      ]
    }
  );
}

// src/youtube-editor.tsx
import { useMemo as useMemo2, useRef as useRef3, useState as useState8 } from "react";

// src/youtube-rules.ts
var INTERNAL = [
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
  "day to day",
  "staff home",
  "programs & events",
  "comms & marketing"
];
var STAFF_NAV = [
  "day to day",
  "families",
  "programs",
  "programs & events",
  "money",
  "comms & marketing",
  "website",
  "site",
  "help",
  "staff home"
];
var PAVILION_ONLY = ["families", "family", "parents", "parent", "pto"];
var PAIN = /^(stop|tired of|are you|discover|demonstrate|showcase|educate|transform|see how|show how|difficulty|lack of|struggling|fragmented)\b/i;
var CHAPTER_LINE = /^(\d{1,2}:\d{2}(?::\d{2})?)\s+(\S.*)$/;
var DASH = /[—–]/;
var YOUTUBE_FIELD_LABELS = {
  title: "Title",
  hook: "Hook",
  body: "Description",
  cta: "Call to action",
  chapters: "Chapters",
  tags: "Tags",
  category: "Category",
  thumbnail: "Thumbnail",
  vocabulary: "Copy"
};
function clean(value) {
  return value.replace(/\s+/g, " ").trim();
}
function norm(value) {
  return clean(value).toLowerCase().replace(/[.?!]+$/g, "");
}
function copiesBrief(text, brief) {
  const a = norm(text);
  const b = norm(brief);
  if (!a || !b) return false;
  if (a === b) return true;
  return a.length >= 24 && (b.startsWith(a) || a.startsWith(b));
}
function findInternalName(text) {
  const lower = text.toLowerCase();
  const direct = INTERNAL.find((name) => lower.includes(name));
  if (direct) return direct;
  const hits = [];
  for (const label of STAFF_NAV) {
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
function hasInternalName(text) {
  return Boolean(findInternalName(text));
}
function findPavilionOnlyWord(text) {
  for (const word of PAVILION_ONLY) {
    if (new RegExp(`\\b${word}\\b`, "i").test(text)) return word;
  }
  return null;
}
function youtubeBrandKind(workspaceId) {
  const id = String(workspaceId || "").toLowerCase();
  if (!id) return "other";
  if (id === "pavilion" || id.startsWith("pavilion") || id === "op") return "pavilion";
  if (id === "br" || id === "businessrocket" || id.includes("businessrocket")) return "businessrocket";
  if (id === "auraflux" || id.includes("auraflux") || id === "af") return "auraflux";
  return "other";
}
function internalNameMessage(fieldLabel, matched) {
  return `${fieldLabel} uses the internal page name "${matched}". Rewrite that phrase as what the viewer sees.`;
}
function parseYoutubeDescription(text) {
  const chapters = [];
  const prose = [];
  let cta = "";
  for (const raw of text.replace(/\r/g, "").split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    if (/^https:\/\//i.test(line)) continue;
    const chapter = line.match(CHAPTER_LINE);
    if ((chapter == null ? void 0 : chapter[1]) && chapter[2]) {
      chapters.push({ at: chapter[1], label: chapter[2].trim() });
      continue;
    }
    if (/^get the details at\b/i.test(line)) {
      cta = line;
      continue;
    }
    prose.push(line);
  }
  return { hook: prose.slice(0, 2).join("\n"), body: prose.slice(2).join("\n"), cta, chapters };
}
function composeYoutubeDescription(parts) {
  const blocks = [parts.hook.trim(), parts.body.trim(), parts.cta.trim()].filter(Boolean);
  const chapters = parts.chapters.map((chapter) => `${chapter.at.trim()} ${chapter.label.trim()}`.trim()).filter((line) => line.length > 3);
  return [...blocks, ...chapters].join("\n\n");
}
function stampToSeconds(at) {
  const hms = at.trim().match(/^(\d+):(\d{2}):(\d{2})$/);
  if (hms) return Number(hms[1]) * 3600 + Number(hms[2]) * 60 + Number(hms[3]);
  const ms2 = at.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!ms2) return null;
  return Number(ms2[1]) * 60 + Number(ms2[2]);
}
function isYoutubeQueuePost(post) {
  return post.channel.split("+").includes("youtube");
}
function youtubeLiveProblems(fields, context) {
  var _a;
  const problems = [];
  const title = clean(fields.title);
  const queued = (context.queuedTitles || []).map((item) => norm(item));
  const brand = youtubeBrandKind(context.workspaceId);
  if (!title) problems.push({ field: "title", message: "Add a title." });
  else if (title.length > 70) problems.push({ field: "title", message: "Shorten the title to 70 characters or fewer." });
  else if (/[.?!]$/.test(title)) {
    problems.push({ field: "title", message: "End the title on a word, not a period or question mark." });
  } else if (PAIN.test(title)) {
    problems.push({
      field: "title",
      message: "Rewrite the title as a plain offer. Do not open with Stop, Tired of, Discover, or a pain phrase."
    });
  } else if (context.topic && copiesBrief(title, context.topic) || context.brief && copiesBrief(title, context.brief)) {
    problems.push({ field: "title", message: "This title copies the topic. Write what the viewer gets instead." });
  } else if (findInternalName(title)) {
    problems.push({
      field: "title",
      message: internalNameMessage("Title", findInternalName(title))
    });
  } else if (DASH.test(title)) {
    problems.push({ field: "title", message: "Write the title in plain sentences. Do not use a long dash." });
  } else if (queued.includes(norm(title))) {
    problems.push({ field: "title", message: "YouTube title duplicates another queued video." });
  }
  const hook = fields.hook.trim();
  const hookLine = hook.split("\n")[0] || hook;
  if (!hook) {
    problems.push({ field: "hook", message: "Add a hook. The first two lines are what people read under the title." });
  } else if (DASH.test(hook)) {
    problems.push({ field: "hook", message: "Write the hook in plain sentences. Do not use a long dash." });
  } else if (findInternalName(hook)) {
    problems.push({ field: "hook", message: internalNameMessage("Hook", findInternalName(hook)) });
  } else if (context.topic && copiesBrief(hookLine, context.topic) || context.brief && copiesBrief(hookLine, context.brief)) {
    problems.push({ field: "hook", message: "The hook copies the topic. Say what the viewer gets." });
  }
  if (DASH.test(fields.body)) {
    problems.push({ field: "body", message: "Write the description in plain sentences. Do not use a long dash." });
  } else if (findInternalName(fields.body)) {
    problems.push({
      field: "body",
      message: internalNameMessage("Description", findInternalName(fields.body))
    });
  }
  if (DASH.test(fields.cta)) {
    problems.push({ field: "cta", message: "Write the call to action in plain sentences. Do not use a long dash." });
  } else if (findInternalName(fields.cta)) {
    problems.push({
      field: "cta",
      message: internalNameMessage("Call to action", findInternalName(fields.cta))
    });
  }
  if (brand === "businessrocket" || brand === "auraflux") {
    for (const [field, value] of [
      ["title", title],
      ["hook", hook],
      ["body", fields.body],
      ["cta", fields.cta]
    ]) {
      const word = findPavilionOnlyWord(value);
      if (!word) continue;
      problems.push({
        field,
        message: `${YOUTUBE_FIELD_LABELS[field] || field} uses the Pavilion word "${word}". Rewrite it for ${brand === "businessrocket" ? "trades customers" : "creators"} (try customers, clients, or viewers).`
      });
      break;
    }
  }
  if (fields.format === "short" && fields.chapters.length) {
    problems.push({
      field: "chapters",
      message: "Shorts do not use chapters. Remove them, or switch this post to a video."
    });
  } else if (fields.format !== "short") {
    const duration = context.durationSeconds && context.durationSeconds > 0 ? context.durationSeconds : 0;
    if (!fields.chapters.length && duration >= 60) {
      problems.push({ field: "chapters", message: "Add at least 3 chapters, starting at 0:00." });
    } else if (fields.chapters.length) {
      const times = [];
      let message = "";
      for (const chapter of fields.chapters) {
        if (!chapter.label.trim()) message = "Each chapter needs a label.";
        else if (findInternalName(chapter.label)) {
          message = internalNameMessage("A chapter label", findInternalName(chapter.label));
        } else if (DASH.test(chapter.label)) message = "Write chapter labels in plain words. Do not use a long dash.";
        else {
          const at = stampToSeconds(chapter.at);
          if (at === null) message = "Use a timestamp like 0:00.";
          else times.push(at);
        }
        if (message) break;
      }
      if (!message && times[0] !== 0) message = "The first chapter must be 0:00.";
      if (!message) {
        for (let i = 1; i < times.length; i += 1) {
          if (times[i] - times[i - 1] < 10) message = "Leave at least 10 seconds between chapters.";
        }
      }
      if (!message && fields.chapters.length < 3) message = "Add at least 3 chapters, starting at 0:00.";
      const last = (_a = times[times.length - 1]) != null ? _a : 0;
      if (!message && duration >= 60 && last > duration - 10) {
        message = "The last chapter must be at least 10 seconds before the video ends.";
      }
      if (message) problems.push({ field: "chapters", message });
    }
  }
  const tags = fields.tags.map((tag) => tag.replace(/^#+/, "").trim()).filter(Boolean);
  const seen = /* @__PURE__ */ new Set();
  if (!tags.length) problems.push({ field: "tags", message: "Add at least one tag." });
  else if (tags.length > 15) problems.push({ field: "tags", message: "Use 15 tags or fewer." });
  else if (tags.some((tag) => tag.length > 30)) {
    problems.push({ field: "tags", message: "Each tag must be 30 characters or fewer." });
  } else if (tags.some((tag) => hasInternalName(tag))) {
    const matched = tags.map((tag) => findInternalName(tag)).find(Boolean);
    problems.push({
      field: "tags",
      message: matched ? `A tag uses the internal page name "${matched}". Write what the viewer would search.` : "A tag uses an internal page name. Write what the viewer would search."
    });
  } else if (tags.some((tag) => DASH.test(tag))) {
    problems.push({ field: "tags", message: "Write tags in plain words. Do not use a long dash." });
  } else if (tags.some((tag) => {
    const key = tag.toLowerCase();
    if (seen.has(key)) return true;
    seen.add(key);
    return false;
  })) {
    problems.push({ field: "tags", message: "Remove the repeated tag." });
  }
  const thumb = fields.thumbnailUrl.trim();
  if (!thumb) {
    problems.push({ field: "thumbnail", message: "Add a thumbnail. Pick a frame from the video or upload an image." });
  } else if (!thumb.startsWith("https://")) {
    problems.push({ field: "thumbnail", message: "The thumbnail must be a public https image." });
  } else if ((fields.thumbnailBytes || 0) > 2 * 1024 * 1024) {
    problems.push({ field: "thumbnail", message: "The thumbnail must be under 2 MB." });
  } else if (fields.thumbnailWidth && fields.thumbnailHeight && (fields.thumbnailWidth < 1280 || fields.thumbnailHeight < 720)) {
    problems.push({ field: "thumbnail", message: "Use an image at least 1280 by 720 so it stays sharp on YouTube." });
  }
  if (fields.categoryId && !/^\d{1,2}$/.test(fields.categoryId.trim())) {
    problems.push({ field: "category", message: "Pick a YouTube category." });
  }
  return problems;
}
function messageFor(problems, field) {
  var _a;
  return ((_a = problems.find((problem) => problem.field === field)) == null ? void 0 : _a.message) || "";
}
var YOUTUBE_CATEGORIES = [
  { id: "28", label: "Science and Technology" },
  { id: "27", label: "Education" },
  { id: "22", label: "People and Blogs" },
  { id: "26", label: "Howto and Style" },
  { id: "24", label: "Entertainment" },
  { id: "25", label: "News and Politics" },
  { id: "19", label: "Travel and Events" },
  { id: "17", label: "Sports" },
  { id: "10", label: "Music" },
  { id: "20", label: "Gaming" },
  { id: "2", label: "Autos and Vehicles" },
  { id: "1", label: "Film and Animation" }
];
function youtubePausedNotice(ai, scheduledAt, now = Date.now()) {
  const m = ai || {};
  if (m.youtubePaused !== true && m.youtubePaused !== "true") return { paused: false, overdue: false, message: "" };
  const log = Array.isArray(m.youtubeLog) ? m.youtubeLog : [];
  const entry = [...log].reverse().find((e) => e && e.field === "paused" && e.next === "true");
  const by = typeof (entry == null ? void 0 : entry.by) === "string" ? entry.by : "";
  const at = typeof (entry == null ? void 0 : entry.at) === "string" ? entry.at : "";
  const day = (iso) => {
    const t = Date.parse(iso);
    return Number.isFinite(t) ? new Date(t).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/New_York", timeZoneName: "short" }) : "";
  };
  const due = scheduledAt ? Date.parse(scheduledAt) : NaN;
  const overdue = Number.isFinite(due) && due <= now;
  const who = by ? ` by ${by}` : "";
  const when3 = at ? ` on ${day(at)}` : "";
  const message = overdue ? `Paused${who}${when3}. It was due ${day(String(scheduledAt))} and has not published. It will not publish until someone clicks Resume.` : `Paused${who}${when3}. It will not publish${Number.isFinite(due) ? ` on ${day(String(scheduledAt))}` : ""} until someone clicks Resume.`;
  return { paused: true, overdue, message };
}

// src/pre-publish-hold.ts
var FIELD_LABEL = {
  title: "title",
  caption: "caption",
  link: "link",
  media: "media",
  thumbnail: "thumbnail",
  format: "format",
  visibility: "visibility",
  channel: "channel"
};
function prePublishHoldOf(post) {
  if (post.status !== "draft" && post.status !== "failed") return null;
  const raw = post.ai && typeof post.ai === "object" ? post.ai.prePublishHold : null;
  if (!raw || typeof raw !== "object") return null;
  const h = raw;
  if (typeof h.reason !== "string" || !h.reason.trim()) return null;
  const fields = Array.isArray(h.flags) ? [...new Set(h.flags.map((f) => f && typeof f === "object" ? String(f.field || "") : "").filter(Boolean))] : [];
  return { reason: h.reason.trim(), fields };
}
function prePublishHoldBadge(hold) {
  const names = hold.fields.map((f) => {
    var _a;
    return (_a = FIELD_LABEL[f]) != null ? _a : f;
  });
  return names.length ? `Held: fix ${names.join(", ")}` : "Held for a fix";
}
var STAFF_YOUTUBE_TITLE_MAX = 70;
function staffTitleCount(title) {
  const length = title.replace(/\s+/g, " ").trim().length;
  return { length, over: length > STAFF_YOUTUBE_TITLE_MAX, label: `${length} / ${STAFF_YOUTUBE_TITLE_MAX}` };
}

// src/youtube-editor.tsx
import { jsx as jsx12, jsxs as jsxs11 } from "react/jsx-runtime";
function textOf(value) {
  return typeof value === "string" ? value : "";
}
function chaptersOf(value) {
  if (!Array.isArray(value)) return [];
  return value.map((row) => {
    if (!row || typeof row !== "object") return null;
    const at = "at" in row && typeof row.at === "string" ? row.at : "";
    const label = "label" in row && typeof row.label === "string" ? row.label : "";
    return { at, label };
  }).filter((row) => Boolean(row && (row.at || row.label)));
}
function tagsOf(post) {
  const meta = post.ai || {};
  const direct = Array.isArray(meta.youtubeTags) ? meta.youtubeTags.map((tag) => String(tag)) : [];
  const postTags = meta.post && typeof meta.post === "object" && Array.isArray(meta.post.hashtags) ? (meta.post.hashtags || []).map((tag) => String(tag)) : [];
  const tags = (direct.length ? direct : postTags).map((tag) => tag.replace(/^#+/, "").trim()).filter(Boolean);
  return tags;
}
function initialFields(post) {
  const meta = post.ai || {};
  const parsed = parseYoutubeDescription(post.caption || "");
  const structured = typeof meta.youtubeHook === "string";
  const cover = textOf(meta.coverUrl).trim() || post.imageUrls.find((url) => url.startsWith("https://")) || "";
  const category = textOf(meta.youtubeCategoryId) || "28";
  return {
    title: (post.title || textOf(meta.title)).trim(),
    hook: structured ? textOf(meta.youtubeHook) : parsed.hook,
    body: structured && typeof meta.youtubeBody === "string" ? meta.youtubeBody : parsed.body,
    cta: structured && typeof meta.youtubeCta === "string" ? meta.youtubeCta : parsed.cta,
    chapters: structured ? chaptersOf(meta.youtubeChapters) : parsed.chapters,
    tags: tagsOf(post).join(", "),
    categoryId: /^\d{1,2}$/.test(category) ? category : "28",
    visibility: post.visibility === "private" || meta.visibility === "private" ? "private" : "public",
    format: post.format === "short" || post.format === "reel" ? "short" : "video",
    thumbnailUrl: cover,
    thumbnailBytes: 0,
    thumbnailWidth: 0,
    thumbnailHeight: 0
  };
}
function splitTags(value) {
  return value.split(/[,\n]/).map((tag) => tag.replace(/^#+/, "").trim()).filter(Boolean);
}
function logRows(post) {
  var _a;
  const raw = (_a = post.ai) == null ? void 0 : _a.youtubeLog;
  if (!Array.isArray(raw)) return [];
  return raw.filter((row) => Boolean(row) && typeof row === "object");
}
function Note({ text }) {
  if (!text) return null;
  return /* @__PURE__ */ jsx12("p", { className: "text-xs text-amber-800", children: text });
}
function YoutubeEditor({
  post,
  posts,
  state,
  onClose
}) {
  var _a, _b, _c, _d, _e;
  const { api, busy, run } = state;
  const start = initialFields(post);
  const [title, setTitle] = useState8(start.title);
  const [hook, setHook] = useState8(start.hook);
  const [body, setBody] = useState8(start.body);
  const [cta, setCta] = useState8(start.cta);
  const [chapters, setChapters] = useState8(start.chapters);
  const [tags, setTags] = useState8(start.tags);
  const [categoryId, setCategoryId] = useState8(start.categoryId);
  const [visibility, setVisibility] = useState8(start.visibility);
  const [format, setFormat] = useState8(start.format);
  const [thumbnailUrl, setThumbnailUrl] = useState8(start.thumbnailUrl);
  const [thumbMeta, setThumbMeta] = useState8({ bytes: 0, width: 0, height: 0 });
  const [when3, setWhen] = useState8(post.scheduledAt ? toLocalInput(post.scheduledAt) : "");
  const [duration, setDuration] = useState8(
    typeof ((_a = post.ai) == null ? void 0 : _a.videoDurationMs) === "number" ? Math.round(post.ai.videoDurationMs / 1e3) : 0
  );
  const [draftNote, setDraftNote] = useState8("");
  const videoRef = useRef3(null);
  const initialWhen = post.scheduledAt ? toLocalInput(post.scheduledAt) : "";
  const topic = textOf((_b = post.ai) == null ? void 0 : _b.topic);
  const brief = textOf((_c = post.ai) == null ? void 0 : _c.brief);
  const queuedTitles = posts.filter((row) => row.id !== post.id && (row.status === "draft" || row.status === "scheduled") && row.title).map((row) => row.title || "");
  const fields = {
    title,
    hook,
    body,
    cta,
    chapters,
    tags: splitTags(tags),
    categoryId,
    thumbnailUrl,
    thumbnailBytes: thumbMeta.bytes,
    thumbnailWidth: thumbMeta.width,
    thumbnailHeight: thumbMeta.height,
    format
  };
  const workspaceId = ((_d = state.data) == null ? void 0 : _d.workspaceId) || "";
  const problems = useMemo2(
    () => youtubeLiveProblems(fields, {
      topic,
      brief,
      queuedTitles,
      durationSeconds: duration,
      workspaceId
    }),
    // fields is a fresh object each render; the inputs above are the real deps.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      title,
      hook,
      body,
      cta,
      chapters,
      tags,
      categoryId,
      thumbnailUrl,
      thumbMeta,
      format,
      topic,
      brief,
      duration,
      post.id,
      workspaceId
    ]
  );
  const paused = ((_e = post.ai) == null ? void 0 : _e.youtubePaused) === true;
  const preview = composeYoutubeDescription({ hook, body, cta, chapters }).split("\n").map((line) => line.trim()).filter(Boolean).slice(0, 2);
  const history = logRows(post).slice(-8).reverse();
  function setChapter(index, patch) {
    setChapters((rows) => rows.map((row, i) => i === index ? __spreadValues(__spreadValues({}, row), patch) : row));
  }
  function moveChapter(index, dir) {
    setChapters((rows) => {
      const next = rows.slice();
      const target = index + dir;
      if (target < 0 || target >= next.length) return rows;
      const [row] = next.splice(index, 1);
      if (!row) return rows;
      next.splice(target, 0, row);
      return next;
    });
  }
  async function measureFile(file) {
    const url = URL.createObjectURL(file);
    try {
      const dims = await new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
        image.onerror = () => reject(new Error("That file is not an image."));
        image.src = url;
      });
      return dims;
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  async function loadFile(file) {
    if (file.size > 2 * 1024 * 1024) throw new Error("The thumbnail must be under 2 MB.");
    if (!api.uploadPostImage) throw new Error("Image upload is not available in this workspace.");
    const dims = await measureFile(file);
    const uploaded = await api.uploadPostImage(file);
    if (!uploaded.url.startsWith("https://")) throw new Error("The upload did not return a public https image.");
    setThumbnailUrl(uploaded.url);
    setThumbMeta({ bytes: file.size, width: dims.width, height: dims.height });
    setDraftNote("Thumbnail ready. Save to keep it.");
  }
  async function captureFrame() {
    const video = videoRef.current;
    if (!video || !post.videoUrl) throw new Error("This post has no video to grab a frame from.");
    if (!video.videoWidth) throw new Error("Press play and pause on the frame you want, then try again.");
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("This browser cannot grab a frame. Upload an image instead.");
    try {
      ctx.drawImage(video, 0, 0);
    } catch (e) {
      throw new Error("This video cannot be read in the browser. Upload a thumbnail image instead.");
    }
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
    if (!blob) throw new Error("Could not grab that frame. Upload an image instead.");
    if (blob.size > 2 * 1024 * 1024) throw new Error("That frame is over 2 MB. Pause on another frame.");
    return new File([blob], "youtube-frame.jpg", { type: "image/jpeg" });
  }
  async function regenerate(field) {
    setDraftNote("");
    if (field === "thumbnail") {
      const video = videoRef.current;
      if (video && video.duration && Number.isFinite(video.duration)) {
        video.currentTime = Math.min(video.duration * 0.2, Math.max(video.duration - 0.1, 0));
        await new Promise((resolve) => {
          const timer = setTimeout(resolve, 800);
          video.onseeked = () => {
            clearTimeout(timer);
            resolve(null);
          };
        });
      }
      const file = await captureFrame();
      await loadFile(file);
      return;
    }
    if (!api.regenerateYoutube) throw new Error("Regenerate is not available in this workspace.");
    const drafted = await api.regenerateYoutube(post.id, field, duration || void 0);
    if (field === "title" && drafted.title) setTitle(drafted.title);
    if (field === "hook" && drafted.hook) setHook(drafted.hook);
    if (field === "chapters" && drafted.chapters) setChapters(drafted.chapters);
    if (field === "tags" && drafted.tags) setTags(drafted.tags.join(", "));
    setDraftNote("Draft ready. Edit it, then save. Nothing is saved yet.");
  }
  async function save() {
    if (problems.length) return;
    if (!api.saveYoutube) throw new Error("Saving YouTube edits is not available in this workspace.");
    const scheduleChanged = when3 !== initialWhen;
    await api.saveYoutube(post.id, {
      title: title.trim(),
      hook,
      body,
      cta,
      chapters,
      tags: splitTags(tags),
      categoryId,
      visibility,
      format,
      thumbnailUrl,
      thumbnailBytes: thumbMeta.bytes || void 0,
      thumbnailWidth: thumbMeta.width || void 0,
      thumbnailHeight: thumbMeta.height || void 0,
      scheduledAt: scheduleChanged && when3 ? new Date(when3).toISOString() : post.scheduledAt,
      scheduleChanged,
      durationSeconds: duration || void 0
    });
  }
  return /* @__PURE__ */ jsxs11("div", { className: "mt-3 space-y-3 rounded-xl border border-[var(--social-line,#e5e7eb)] bg-[var(--social-soft,#f9fafb)] p-4", children: [
    /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsx12("p", { className: "text-sm font-semibold", children: "Edit YouTube post" }),
      /* @__PURE__ */ jsx12(VoiceBadge, { post }),
      paused ? /* @__PURE__ */ jsx12("span", { className: "rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900", children: "Paused" }) : null
    ] }),
    paused ? /* @__PURE__ */ jsx12("p", { className: `text-xs ${youtubePausedNotice(post.ai, post.scheduledAt).overdue ? "font-semibold text-red-700" : "text-amber-900"}`, children: youtubePausedNotice(post.ai, post.scheduledAt).message }) : /* @__PURE__ */ jsx12("p", { className: `text-xs ${ui.muted}`, children: "Saving keeps the schedule. Change the time below if you want a new day." }),
    /* @__PURE__ */ jsxs11("div", { className: "grid gap-3 lg:grid-cols-[1fr_16rem]", children: [
      /* @__PURE__ */ jsxs11("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxs11("label", { className: ui.label, children: [
          "Title",
          /* @__PURE__ */ jsx12("input", { className: ui.input, value: title, maxLength: 90, onChange: (e) => setTitle(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsxs11("span", { className: `text-xs ${staffTitleCount(title).over ? "font-semibold text-red-700" : ui.muted}`, children: [
            staffTitleCount(title).label,
            staffTitleCount(title).over ? ". Shorten it: a title over 70 is held, not published." : ""
          ] }),
          /* @__PURE__ */ jsx12("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => void run(() => regenerate("title")), children: "Regenerate with AI" })
        ] }),
        /* @__PURE__ */ jsx12(Note, { text: messageFor(problems, "title") }),
        /* @__PURE__ */ jsxs11("label", { className: ui.label, children: [
          "Hook",
          /* @__PURE__ */ jsx12("textarea", { className: `${ui.input} min-h-16`, value: hook, onChange: (e) => setHook(e.target.value) })
        ] }),
        /* @__PURE__ */ jsx12("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => void run(() => regenerate("hook")), children: "Regenerate with AI" }),
        /* @__PURE__ */ jsx12(Note, { text: messageFor(problems, "hook") }),
        /* @__PURE__ */ jsxs11("label", { className: ui.label, children: [
          "Description",
          /* @__PURE__ */ jsx12("textarea", { className: `${ui.input} min-h-24`, value: body, onChange: (e) => setBody(e.target.value) })
        ] }),
        /* @__PURE__ */ jsx12(Note, { text: messageFor(problems, "body") }),
        /* @__PURE__ */ jsxs11("label", { className: ui.label, children: [
          "Call to action",
          /* @__PURE__ */ jsx12("input", { className: ui.input, value: cta, onChange: (e) => setCta(e.target.value) })
        ] }),
        /* @__PURE__ */ jsx12(Note, { text: messageFor(problems, "cta") }),
        /* @__PURE__ */ jsxs11("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsx12("p", { className: "text-xs font-semibold", children: "Chapters" }),
            /* @__PURE__ */ jsx12("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => void run(() => regenerate("chapters")), children: "Regenerate with AI" })
          ] }),
          chapters.map((chapter, index) => /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ jsx12(
              "input",
              {
                className: `${ui.input} w-24`,
                value: chapter.at,
                "aria-label": `Chapter ${index + 1} time`,
                onChange: (e) => setChapter(index, { at: e.target.value })
              }
            ),
            /* @__PURE__ */ jsx12(
              "input",
              {
                className: `${ui.input} min-w-[12rem] flex-1`,
                value: chapter.label,
                "aria-label": `Chapter ${index + 1} label`,
                onChange: (e) => setChapter(index, { label: e.target.value })
              }
            ),
            /* @__PURE__ */ jsx12("button", { type: "button", className: ui.secondary, onClick: () => moveChapter(index, -1), children: "Up" }),
            /* @__PURE__ */ jsx12("button", { type: "button", className: ui.secondary, onClick: () => moveChapter(index, 1), children: "Down" }),
            /* @__PURE__ */ jsx12(
              "button",
              {
                type: "button",
                className: ui.secondary,
                onClick: () => setChapters((rows) => rows.filter((_, i) => i !== index)),
                children: "Remove"
              }
            )
          ] }, index)),
          /* @__PURE__ */ jsx12(
            "button",
            {
              type: "button",
              className: ui.secondary,
              onClick: () => setChapters((rows) => [...rows, { at: rows.length ? "" : "0:00", label: "" }]),
              children: "Add chapter"
            }
          ),
          /* @__PURE__ */ jsx12(Note, { text: messageFor(problems, "chapters") })
        ] }),
        /* @__PURE__ */ jsxs11("label", { className: ui.label, children: [
          "Tags",
          /* @__PURE__ */ jsx12("input", { className: ui.input, value: tags, onChange: (e) => setTags(e.target.value) })
        ] }),
        /* @__PURE__ */ jsx12("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => void run(() => regenerate("tags")), children: "Regenerate with AI" }),
        /* @__PURE__ */ jsx12(Note, { text: messageFor(problems, "tags") }),
        /* @__PURE__ */ jsxs11("div", { className: "grid gap-2 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxs11("label", { className: ui.label, children: [
            "Category",
            /* @__PURE__ */ jsx12("select", { className: ui.input, value: categoryId, onChange: (e) => setCategoryId(e.target.value), children: YOUTUBE_CATEGORIES.map((category) => /* @__PURE__ */ jsx12("option", { value: category.id, children: category.label }, category.id)) })
          ] }),
          /* @__PURE__ */ jsxs11("label", { className: ui.label, children: [
            "Privacy",
            /* @__PURE__ */ jsxs11(
              "select",
              {
                className: ui.input,
                value: visibility,
                onChange: (e) => setVisibility(e.target.value === "private" ? "private" : "public"),
                children: [
                  /* @__PURE__ */ jsx12("option", { value: "public", children: "Public" }),
                  /* @__PURE__ */ jsx12("option", { value: "private", children: "Private" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs11("label", { className: ui.label, children: [
            "Short or video",
            /* @__PURE__ */ jsxs11(
              "select",
              {
                className: ui.input,
                value: format,
                onChange: (e) => setFormat(e.target.value === "short" ? "short" : "video"),
                children: [
                  /* @__PURE__ */ jsx12("option", { value: "video", children: "Video" }),
                  /* @__PURE__ */ jsx12("option", { value: "short", children: "Short" })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsx12("p", { className: `text-xs ${ui.muted}`, children: "Switching Short or video changes how the post is published. It does not re-render the file." }),
        /* @__PURE__ */ jsx12(Note, { text: messageFor(problems, "category") })
      ] }),
      /* @__PURE__ */ jsxs11("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx12("p", { className: "text-xs font-semibold", children: "YouTube preview" }),
        /* @__PURE__ */ jsxs11("div", { className: "overflow-hidden rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white", children: [
          thumbnailUrl ? /* @__PURE__ */ jsx12("img", { src: thumbnailUrl, alt: "", className: "aspect-video w-full object-cover" }) : /* @__PURE__ */ jsx12("div", { className: "aspect-video bg-[var(--social-line,#e5e7eb)]" }),
          /* @__PURE__ */ jsxs11("div", { className: "space-y-1 p-2", children: [
            /* @__PURE__ */ jsx12("p", { className: "text-sm font-semibold leading-snug", children: title.trim() || "Title" }),
            preview.map((line) => /* @__PURE__ */ jsx12("p", { className: `text-xs ${ui.muted}`, children: line }, line))
          ] })
        ] }),
        post.videoUrl ? /* @__PURE__ */ jsx12(
          "video",
          {
            ref: videoRef,
            src: post.videoUrl,
            controls: true,
            className: "aspect-video w-full rounded-lg bg-black",
            onLoadedMetadata: (e) => {
              const seconds = e.currentTarget.duration;
              if (Number.isFinite(seconds) && seconds > 0) setDuration(Math.round(seconds));
            }
          }
        ) : /* @__PURE__ */ jsx12("p", { className: `text-xs ${ui.muted}`, children: "This post has no video to grab a frame from. Upload a thumbnail image." }),
        /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsx12("button", { type: "button", className: ui.secondary, disabled: busy || !post.videoUrl, onClick: () => void run(async () => {
            const file = await captureFrame();
            await loadFile(file);
            return "Frame ready. Save to keep it.";
          }), children: "Use this frame" }),
          /* @__PURE__ */ jsx12("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => void run(() => regenerate("thumbnail")), children: "Regenerate with AI" }),
          /* @__PURE__ */ jsxs11("label", { className: ui.secondary, children: [
            "Upload image",
            /* @__PURE__ */ jsx12(
              "input",
              {
                type: "file",
                accept: "image/jpeg,image/png,image/webp",
                className: "sr-only",
                onChange: (e) => {
                  var _a2;
                  const file = (_a2 = e.target.files) == null ? void 0 : _a2[0];
                  e.target.value = "";
                  if (!file) return;
                  void run(async () => {
                    await loadFile(file);
                    return "Thumbnail ready. Save to keep it.";
                  });
                }
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsx12(Note, { text: messageFor(problems, "thumbnail") })
      ] })
    ] }),
    /* @__PURE__ */ jsx12(
      CadenceSlotPicker,
      {
        value: when3,
        onChange: setWhen,
        posts,
        channel: post.channel,
        excludeId: post.id,
        format
      }
    ),
    draftNote ? /* @__PURE__ */ jsx12("p", { className: "text-xs text-emerald-800", children: draftNote }) : null,
    problems.length ? /* @__PURE__ */ jsxs11("div", { className: "space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2", children: [
      /* @__PURE__ */ jsxs11("p", { className: "text-xs font-semibold text-amber-950", children: [
        "Fix ",
        problems.length === 1 ? "this before Save works" : "these before Save works",
        ":"
      ] }),
      problems.map((problem) => /* @__PURE__ */ jsxs11("p", { className: "text-xs text-amber-900", children: [
        YOUTUBE_FIELD_LABELS[problem.field] || problem.field,
        ": ",
        problem.message
      ] }, `${problem.field}-${problem.message}`))
    ] }) : null,
    /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          className: ui.primary,
          disabled: busy || problems.length > 0,
          title: problems.length ? problems.map((problem) => `${YOUTUBE_FIELD_LABELS[problem.field] || problem.field}: ${problem.message}`).join(" ") : void 0,
          onClick: () => void run(async () => {
            await save();
            return "Saved. The schedule stays unless you changed the time.";
          }),
          children: "Save"
        }
      ),
      post.status === "scheduled" && api.pauseYoutube ? /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          className: ui.secondary,
          disabled: busy,
          onClick: () => void run(async () => {
            await api.pauseYoutube(post.id, !paused);
            return paused ? "Resumed. It can publish on its day." : "Paused. It will not publish until you resume it.";
          }),
          children: paused ? "Resume" : "Pause"
        }
      ) : null,
      post.status === "scheduled" && api.unscheduleYoutube ? /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          className: ui.secondary,
          disabled: busy,
          onClick: async () => {
            if (!await confirmInPage("Take this post off the schedule? It stays as a draft.")) return;
            void run(async () => {
              await api.unscheduleYoutube(post.id);
              return "Unscheduled. It is a draft now.";
            });
          },
          children: "Unschedule"
        }
      ) : null,
      api.revertYoutube && history.length ? /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          className: ui.secondary,
          disabled: busy,
          onClick: () => void run(async () => {
            await api.revertYoutube(post.id);
            return "Reverted the last change.";
          }),
          children: "Undo last change"
        }
      ) : null,
      /* @__PURE__ */ jsx12("button", { type: "button", className: ui.secondary, onClick: onClose, children: "Close" })
    ] }),
    history.length ? /* @__PURE__ */ jsxs11("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx12("p", { className: "text-xs font-semibold", children: "Edits" }),
      history.map((row, index) => /* @__PURE__ */ jsxs11("p", { className: `text-xs ${ui.muted}`, children: [
        row.by || "Staff",
        " changed ",
        row.field || "a field",
        row.at ? ` on ${new Date(row.at).toLocaleString()}` : "",
        "."
      ] }, `${row.at}-${row.field}-${index}`))
    ] }) : null
  ] });
}

// src/preflight-review-panel.tsx
import { useState as useState9 } from "react";
import { jsx as jsx13, jsxs as jsxs12 } from "react/jsx-runtime";
function PreflightReviewPanel(props) {
  const record = preflightRecordOf(props.post);
  const [open2, setOpen] = useState9(false);
  const [reason, setReason] = useState9("");
  const [err, setErr] = useState9("");
  const [saving, setSaving] = useState9(false);
  if (!record || record.status !== "needs_review") return null;
  const short = reason.trim().length < OVERRIDE_REASON_MIN;
  async function submit() {
    if (!props.onOverride || short) return;
    setSaving(true);
    setErr("");
    try {
      await props.onOverride(reason.trim());
      setOpen(false);
      setReason("");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Override failed.");
    } finally {
      setSaving(false);
    }
  }
  return /* @__PURE__ */ jsxs12("div", { className: "space-y-2 rounded-lg border border-red-300 bg-red-50/60 p-2 text-xs text-red-950", "data-preflight": "needs-review", children: [
    /* @__PURE__ */ jsxs12("p", { className: "font-semibold", children: [
      record.override ? "Passed review by an owner" : "Needs review",
      ": preflight failed after ",
      Math.max(0, record.attempts.length - 1),
      " automatic",
      " ",
      record.attempts.length - 1 === 1 ? "retry" : "retries",
      ". Approve and Publish are blocked."
    ] }),
    record.review.map((item) => /* @__PURE__ */ jsxs12("div", { className: "space-y-1 rounded-md border border-red-200 bg-white p-2", children: [
      /* @__PURE__ */ jsxs12("p", { className: `font-semibold ${ui.ink}`, children: [
        item.title,
        " ",
        /* @__PURE__ */ jsxs12("span", { className: ui.muted, children: [
          "(",
          item.checkId,
          " v",
          item.version,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsxs12("p", { children: [
        /* @__PURE__ */ jsx13("span", { className: "font-semibold", children: "Why it failed:" }),
        " ",
        item.whyFailed
      ] }),
      /* @__PURE__ */ jsxs12("div", { children: [
        /* @__PURE__ */ jsxs12("p", { children: [
          /* @__PURE__ */ jsx13("span", { className: "font-semibold", children: "Why it can't pass automatically:" }),
          " ",
          item.whyNotAutomatic.summary
        ] }),
        item.whyNotAutomatic.retries.length ? /* @__PURE__ */ jsx13("ol", { className: "ml-4 list-decimal space-y-0.5", children: item.whyNotAutomatic.retries.map((r) => /* @__PURE__ */ jsxs12("li", { children: [
          "Retry ",
          r.n,
          ": ",
          r.changed,
          ". Still failed: ",
          r.stillFailed,
          " ",
          /* @__PURE__ */ jsxs12("span", { className: ui.muted, children: [
            "(blocker: ",
            blockerLabel(r.blocker),
            ")"
          ] })
        ] }, r.n)) }) : null
      ] }),
      /* @__PURE__ */ jsxs12("p", { children: [
        /* @__PURE__ */ jsx13("span", { className: "font-semibold", children: "What it takes to pass:" }),
        " ",
        item.whatItTakes.criteria
      ] }),
      item.whatItTakes.manualFix ? /* @__PURE__ */ jsxs12("p", { children: [
        /* @__PURE__ */ jsx13("span", { className: "font-semibold", children: "Suggested fix:" }),
        " ",
        item.whatItTakes.manualFix
      ] }) : null
    ] }, item.checkId)),
    /* @__PURE__ */ jsxs12("details", { children: [
      /* @__PURE__ */ jsxs12("summary", { className: "cursor-pointer font-semibold", children: [
        "Every attempt (",
        record.attempts.length,
        ")"
      ] }),
      /* @__PURE__ */ jsx13("ul", { className: "mt-1 space-y-1", children: record.attempts.map((a) => {
        var _a;
        return /* @__PURE__ */ jsxs12("li", { className: "rounded border border-red-100 bg-white p-1.5", children: [
          /* @__PURE__ */ jsxs12("p", { className: "font-semibold", children: [
            a.n === 0 ? "Check" : `Retry ${a.n}`,
            ": ",
            directivesText(a.directives)
          ] }),
          a.failures.length ? /* @__PURE__ */ jsx13("ul", { className: "ml-4 list-disc", children: a.failures.map((f) => /* @__PURE__ */ jsxs12("li", { children: [
            f.checkId,
            ": ",
            f.reason,
            f.measured !== null && f.measured !== void 0 ? ` (measured ${String(f.measured)}${f.limit !== null && f.limit !== void 0 ? `, limit ${String(f.limit)}` : ""})` : ""
          ] }, f.checkId)) }) : /* @__PURE__ */ jsx13("p", { children: "All checks passed." }),
          ((_a = a.unsupported) == null ? void 0 : _a.length) ? /* @__PURE__ */ jsxs12("p", { className: ui.muted, children: [
            "Could not apply: ",
            a.unsupported.map((u) => u.reason).join(" ")
          ] }) : null,
          a.error ? /* @__PURE__ */ jsxs12("p", { className: ui.muted, children: [
            "Error: ",
            a.error
          ] }) : null
        ] }, a.n);
      }) })
    ] }),
    record.override ? /* @__PURE__ */ jsxs12("p", { children: [
      "Passed by ",
      record.override.by,
      " on ",
      record.override.at.slice(0, 16).replace("T", " "),
      ": ",
      record.override.reason
    ] }) : null,
    /* @__PURE__ */ jsxs12("div", { className: "flex flex-wrap gap-2", children: [
      props.onRunAgain ? /* @__PURE__ */ jsx13("button", { type: "button", className: ui.secondary, disabled: props.busy || saving, onClick: () => {
        var _a;
        return void ((_a = props.onRunAgain) == null ? void 0 : _a.call(props));
      }, children: "Run preflight again" }) : null,
      props.onOverride && !record.override && !open2 ? /* @__PURE__ */ jsx13("button", { type: "button", className: ui.danger, disabled: props.busy || saving, onClick: () => setOpen(true), children: "Pass review (owner)" }) : null
    ] }),
    open2 ? /* @__PURE__ */ jsxs12("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxs12("label", { className: ui.label, children: [
        "Why this can pass review (required, saved with your name)",
        /* @__PURE__ */ jsx13("textarea", { className: ui.input, rows: 3, value: reason, onChange: (e) => setReason(e.target.value) })
      ] }),
      short ? /* @__PURE__ */ jsxs12("p", { className: ui.muted, children: [
        "At least ",
        OVERRIDE_REASON_MIN,
        " characters."
      ] }) : null,
      err ? /* @__PURE__ */ jsx13("p", { className: "text-red-800", children: err }) : null,
      /* @__PURE__ */ jsxs12("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsx13("button", { type: "button", className: ui.primary, disabled: short || saving, onClick: () => void submit(), children: saving ? "Saving..." : "Pass review" }),
        /* @__PURE__ */ jsx13("button", { type: "button", className: ui.secondary, disabled: saving, onClick: () => setOpen(false), children: "Cancel" })
      ] })
    ] }) : null
  ] });
}

// src/add-caption.tsx
import { useState as useState10 } from "react";

// src/caption-text.ts
var STAFF_CAPTION_MAX = 48;
function suggestedCaption(overlayText, fallback) {
  const pick = (raw) => {
    const text = String(raw || "").replace(/https?:\/\/\S+/g, "").replace(/#[\p{L}\p{N}_]+/gu, "").replace(/\s+/g, " ").trim();
    if (!text) return "";
    const first = text.split(new RegExp("(?<=[.!?])\\s"))[0] || text;
    if (first.length <= STAFF_CAPTION_MAX) return first.replace(/[.,;:]+$/, "");
    let out = "";
    for (const w of first.split(" ")) {
      if ((out ? `${out} ${w}` : w).length > STAFF_CAPTION_MAX) break;
      out = out ? `${out} ${w}` : w;
    }
    return (out || first.slice(0, STAFF_CAPTION_MAX)).replace(/[.,;:!?-]+$/, "");
  };
  return pick(overlayText) || pick(fallback);
}
function suggestedCaptionForPost(post) {
  var _a, _b;
  const ai = (_a = post.ai) == null ? void 0 : _a.post;
  return suggestedCaption((_b = ai == null ? void 0 : ai.visual) == null ? void 0 : _b.overlayText, (ai == null ? void 0 : ai.hook) || String(post.caption || "").split("\n").find((l) => l.trim()) || "");
}
function hasCaptionStamp(post) {
  var _a;
  const stamp = post.ai && typeof post.ai === "object" ? post.ai.imageOverlay : null;
  const url = ((_a = post.imageUrls) == null ? void 0 : _a[0]) || "";
  return Boolean(stamp && typeof stamp === "object" && url && stamp.url === url);
}
var STAFF_CAPTION_WARNING = "No on-screen caption: add one when Add caption is available.";
function captionLikelyMissing(post) {
  var _a, _b, _c, _d, _e;
  if (post.videoUrl || !((_a = post.imageUrls) == null ? void 0 : _a[0])) return false;
  if (["video", "short", "reel", "long"].includes(String(post.format || ""))) return false;
  if (hasCaptionStamp(post)) return false;
  const ai = post.ai || {};
  if (ai.imageOverlayConfirmed === true) return false;
  if (ai.imageSource === "ai" && ((_c = (_b = ai.post) == null ? void 0 : _b.visual) == null ? void 0 : _c.type) !== "video" && String(((_e = (_d = ai.post) == null ? void 0 : _d.visual) == null ? void 0 : _e.overlayText) || "").trim()) return false;
  return true;
}

// src/add-caption.tsx
import { jsx as jsx14, jsxs as jsxs13 } from "react/jsx-runtime";
function AddCaption(props) {
  const [open2, setOpen] = useState10(false);
  const [text, setText] = useState10(props.suggested.slice(0, STAFF_CAPTION_MAX));
  const [preview, setPreview] = useState10(null);
  const [busy, setBusy] = useState10(null);
  const [error, setError] = useState10("");
  async function call(previewOnly) {
    var _a;
    setBusy(previewOnly ? "preview" : "save");
    setError("");
    try {
      const out = await props.addCaption({
        postId: props.postId,
        imageUrl: props.imageUrl,
        headline: text.trim(),
        channel: props.channel,
        format: props.format,
        preview: previewOnly
      });
      if (previewOnly) setPreview(out.previewUrl || null);
      else if (out.url) {
        props.onSaved({ url: out.url, overlayText: out.overlayText, originalUrl: props.imageUrl });
        setOpen(false);
        setPreview(null);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Add caption failed.";
      setError(message);
      (_a = props.onError) == null ? void 0 : _a.call(props, message);
    } finally {
      setBusy(null);
    }
  }
  if (!open2) {
    return /* @__PURE__ */ jsx14("button", { type: "button", className: ui.secondary, disabled: props.disabled || !props.imageUrl, onClick: () => setOpen(true), children: "Add caption" });
  }
  const left = STAFF_CAPTION_MAX - text.length;
  return /* @__PURE__ */ jsxs13("div", { className: "w-full space-y-2 rounded-lg border border-[var(--social-line,#e5e7eb)] p-2 text-xs", children: [
    /* @__PURE__ */ jsxs13("label", { className: ui.label, children: [
      "On-screen caption",
      /* @__PURE__ */ jsx14(
        "input",
        {
          className: ui.input,
          value: text,
          maxLength: STAFF_CAPTION_MAX,
          onChange: (e) => {
            setText(e.target.value);
            setPreview(null);
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxs13("p", { className: ui.muted, children: [
      text.length,
      " / ",
      STAFF_CAPTION_MAX,
      ". Set in the brand band above the image. The original image is kept.",
      left < 0 ? " Too long." : ""
    ] }),
    preview ? /* @__PURE__ */ jsx14("img", { src: preview, alt: "Caption preview", className: "max-h-80 rounded border" }) : null,
    error ? /* @__PURE__ */ jsx14("p", { className: ui.error, children: error }) : null,
    /* @__PURE__ */ jsxs13("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsx14("button", { type: "button", className: ui.secondary, disabled: busy !== null || !text.trim(), onClick: () => void call(true), children: busy === "preview" ? "Drawing\u2026" : "Preview" }),
      /* @__PURE__ */ jsx14("button", { type: "button", className: ui.primary, disabled: busy !== null || !text.trim(), onClick: () => void call(false), children: busy === "save" ? "Saving\u2026" : "Save caption" }),
      /* @__PURE__ */ jsx14("button", { type: "button", className: ui.secondary, disabled: busy !== null, onClick: () => setOpen(false), children: "Cancel" })
    ] })
  ] });
}

// src/refit-controls.tsx
import { useRef as useRef4, useState as useState11 } from "react";
import { Fragment as Fragment4, jsx as jsx15, jsxs as jsxs14 } from "react/jsx-runtime";
function canRefitStill(p) {
  var _a;
  if (!["draft", "failed", "scheduled"].includes(p.status)) return false;
  if (p.videoUrl || ["video", "short", "reel"].includes(p.format)) return false;
  return Boolean((_a = p.imageUrls) == null ? void 0 : _a[0]);
}
function RefitControls(props) {
  const [busy, setBusy] = useState11(null);
  const fileRef = useRef4(null);
  if (!canRefitStill(props.post) || !props.refitImage && !props.replaceImage) return null;
  async function go(kind, file) {
    setBusy(kind);
    try {
      const out = kind === "refit" ? await props.refitImage(props.post.id) : await props.replaceImage(props.post.id, file);
      props.onDone(out.note || (kind === "refit" ? "Image refit to the platform canvas. Time, copy and status unchanged." : "Image replaced. Time, copy and status unchanged."));
    } catch (err) {
      props.onError(err instanceof Error ? err.message : "That did not work.");
    } finally {
      setBusy(null);
    }
  }
  return /* @__PURE__ */ jsxs14(Fragment4, { children: [
    props.refitImage ? /* @__PURE__ */ jsx15(
      "button",
      {
        type: "button",
        className: ui.secondary,
        disabled: props.disabled || busy !== null,
        title: "Re-render this still framed on the exact platform canvas (nothing cropped). Time, copy and status stay the same.",
        onClick: () => void go("refit"),
        children: busy === "refit" ? "Refitting\u2026" : "Refit to platform canvas"
      }
    ) : null,
    props.replaceImage ? /* @__PURE__ */ jsxs14(Fragment4, { children: [
      /* @__PURE__ */ jsx15(
        "input",
        {
          ref: fileRef,
          type: "file",
          accept: "image/png,image/jpeg",
          className: "hidden",
          onChange: (e) => {
            var _a;
            const file = (_a = e.target.files) == null ? void 0 : _a[0];
            e.target.value = "";
            if (file) void go("replace", file);
          }
        }
      ),
      /* @__PURE__ */ jsx15(
        "button",
        {
          type: "button",
          className: ui.secondary,
          disabled: props.disabled || busy !== null,
          title: "Upload a file already at this channel's exact size. It is used as is (no recrop). Time, copy and status stay the same.",
          onClick: () => {
            var _a;
            return (_a = fileRef.current) == null ? void 0 : _a.click();
          },
          children: busy === "replace" ? "Replacing\u2026" : "Replace image"
        }
      )
    ] }) : null
  ] });
}

// src/gallery-picker.tsx
import { useEffect as useEffect4, useMemo as useMemo3, useState as useState12 } from "react";
import { jsx as jsx16, jsxs as jsxs15 } from "react/jsx-runtime";
var GROUP_ORDER = [
  "brand_staff",
  "client_staff",
  "member",
  "marketing_site",
  "client_site",
  "demo"
];
var GROUP_LABEL = {
  brand_staff: "Brand Staff",
  client_staff: "Client Staff",
  member: "Member portal",
  marketing_site: "Marketing site",
  client_site: "Client site",
  demo: "Demo"
};
function GalleryPicker(props) {
  const { open: open2, items, notice, currentUrl, busy, loading, onClose, onPick, ui: ui2 } = props;
  const [group, setGroup] = useState12("all");
  const groups = useMemo3(() => {
    const present = new Set(items.map((i) => i.group));
    return GROUP_ORDER.filter((g) => present.has(g));
  }, [items]);
  const visible = useMemo3(
    () => group === "all" ? items : items.filter((i) => i.group === group),
    [items, group]
  );
  useEffect4(() => {
    if (!open2) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open2, onClose]);
  if (!open2) return null;
  return /* @__PURE__ */ jsx16(
    "div",
    {
      className: "fixed inset-0 z-[100] flex items-end justify-center bg-black/40 p-3 sm:items-center",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Choose gallery image",
      onClick: onClose,
      children: /* @__PURE__ */ jsxs15(
        "div",
        {
          className: `max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-xl ${ui2.card}`,
          onClick: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxs15("div", { className: "flex items-center justify-between gap-3 border-b border-[#e5e7eb] px-4 py-3", children: [
              /* @__PURE__ */ jsxs15("div", { children: [
                /* @__PURE__ */ jsx16("p", { className: "text-sm font-semibold text-[#111827]", children: "Gallery" }),
                /* @__PURE__ */ jsx16("p", { className: `text-xs ${ui2.muted}`, children: "Pick a public-safe screenshot for this post." })
              ] }),
              /* @__PURE__ */ jsx16("button", { type: "button", className: ui2.secondary, onClick: onClose, disabled: busy, children: "Close" })
            ] }),
            /* @__PURE__ */ jsxs15("div", { className: "flex flex-wrap gap-2 border-b border-[#e5e7eb] px-4 py-2", children: [
              /* @__PURE__ */ jsxs15(
                "button",
                {
                  type: "button",
                  className: group === "all" ? ui2.primary : ui2.secondary,
                  onClick: () => setGroup("all"),
                  children: [
                    "All (",
                    items.length,
                    ")"
                  ]
                }
              ),
              groups.map((g) => /* @__PURE__ */ jsxs15(
                "button",
                {
                  type: "button",
                  className: group === g ? ui2.primary : ui2.secondary,
                  onClick: () => setGroup(g),
                  children: [
                    GROUP_LABEL[g] || g,
                    " (",
                    items.filter((i) => i.group === g).length,
                    ")"
                  ]
                },
                g
              ))
            ] }),
            /* @__PURE__ */ jsxs15("div", { className: "max-h-[65vh] overflow-y-auto p-4", children: [
              !loading && notice ? /* @__PURE__ */ jsx16(GalleryNotice, { notice }) : null,
              loading ? /* @__PURE__ */ jsx16("p", { className: `text-sm ${ui2.muted}`, children: "Loading gallery\u2026" }) : visible.length === 0 ? /* @__PURE__ */ jsx16("p", { className: `text-sm ${ui2.muted}`, children: "No gallery images for this workspace yet." }) : /* @__PURE__ */ jsx16("ul", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: visible.map((item) => {
                const selected = Boolean(currentUrl && currentUrl.split("?")[0] === item.url.split("?")[0]);
                return /* @__PURE__ */ jsx16("li", { children: /* @__PURE__ */ jsxs15(
                  "button",
                  {
                    type: "button",
                    disabled: busy,
                    onClick: () => onPick(item),
                    className: `w-full overflow-hidden rounded-lg border text-left ${selected ? "border-[#1a6bb5] ring-2 ring-[#1a6bb5]/40" : "border-[#e5e7eb]"}`,
                    children: [
                      /* @__PURE__ */ jsx16("img", { src: item.url, alt: item.alt, className: "aspect-[4/3] w-full object-cover object-top bg-[#f3f4f6]" }),
                      /* @__PURE__ */ jsx16("span", { className: "block truncate px-2 py-1.5 text-[11px] text-[#374151]", children: item.alt })
                    ]
                  }
                ) }, item.id);
              }) })
            ] })
          ]
        }
      )
    }
  );
}
function GalleryNotice({ notice }) {
  return /* @__PURE__ */ jsx16("p", { role: "status", "data-gallery-notice": "", className: "mb-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900", children: notice });
}

// src/queue.tsx
import { Fragment as Fragment5, jsx as jsx17, jsxs as jsxs16 } from "react/jsx-runtime";
function hasAttachedImage(p) {
  var _a;
  const fromMeta = typeof ((_a = p.ai) == null ? void 0 : _a.imageSourceUrl) === "string" ? p.ai.imageSourceUrl.trim() : "";
  if (fromMeta.startsWith("https://")) return true;
  return (p.imageUrls || []).some((url) => url.startsWith("https://"));
}
function needsGalleryPick(p) {
  var _a;
  if (!((_a = p.ai) == null ? void 0 : _a.post)) return false;
  if (isVideoPost(p)) return false;
  if (p.ai.galleryConfirmed === true) return false;
  if (hasAttachedImage(p)) return false;
  return true;
}
function viewFromUrl() {
  if (typeof window === "undefined") return null;
  const raw = new URLSearchParams(window.location.search).get("show");
  return QUEUE_VIEWS.some(([id]) => id === raw) ? raw : null;
}
function setViewInUrl(view) {
  const url = new URL(window.location.href);
  url.searchParams.set("show", view);
  window.history.replaceState(null, "", url);
}
function SocialQueue({
  state,
  onEditAll,
  directionSlot
}) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
  const { api, data, busy, run, setMsg, reload, loadError, loading } = state;
  const [view, setView] = useState13(null);
  const [galleryOpenFor, setGalleryOpenFor] = useState13(null);
  const [galleryItems, setGalleryItems] = useState13([]);
  const [galleryNotice, setGalleryNotice] = useState13(void 0);
  const [galleryLoading, setGalleryLoading] = useState13(false);
  const [editing, setEditing] = useState13(null);
  const [redrawing, setRedrawing] = useState13(null);
  const [copyNote, setCopyNote] = useState13("");
  const [mediaKind, setMediaKind] = useState13("image");
  const [inspectId, setInspectId] = useState13(null);
  const [batchVideo, setBatchVideo] = useState13(false);
  const [youtubeId, setYoutubeId] = useState13(null);
  const openedFromUrl = useRef5(false);
  useEffect5(() => {
    var _a2;
    if (view || !data) return;
    setView((_a2 = viewFromUrl()) != null ? _a2 : defaultView(data.posts));
  }, [data, view]);
  useEffect5(() => {
    if (openedFromUrl.current || !data) return;
    const id = new URLSearchParams(window.location.search).get("post");
    if (!id) return;
    const post = data.posts.find((row) => row.id === id);
    if (!post) return;
    openedFromUrl.current = true;
    if (post.status === "scheduled" || post.status === "draft") setView(post.status);
    if (isYoutubeQueuePost(post) && (post.status === "draft" || post.status === "scheduled")) {
      setYoutubeId(post.id);
      return;
    }
    if (post.status === "scheduled" || post.status === "publishing") setInspectId(post.id);
  }, [data]);
  useEffect5(() => {
    if (!youtubeId) return;
    requestAnimationFrame(() => {
      var _a2;
      (_a2 = document.getElementById(`social-post-${youtubeId}`)) == null ? void 0 : _a2.scrollIntoView({ block: "start" });
    });
  }, [youtubeId, view]);
  const fillChannels = useMemo4(() => {
    if (!data) return [];
    const gbpOff = data.channels.some(
      (c) => (c.id === "google_business" || c.id.includes("google_business")) && c.applicable === false
    );
    const base = data.channels.filter(
      (c) => c.applicable !== false && (c.connected || c.byHand || c.id === "linkedin" || c.id === "google_business")
    );
    const hasGmb = base.some((c) => c.id === "google_business" || c.id.includes("google_business"));
    if (hasGmb || gbpOff) return base;
    const gmb = {
      id: "google_business",
      label: "Google Business Profile",
      formats: ["feed"],
      available: true,
      connected: false,
      byHand: true,
      captionMax: 1500
    };
    return [...base, gmb];
  }, [data]);
  const videoCapable = (c) => c.formats.some((f) => f === "video" || f === "short" || f === "reel") || c.id === "youtube" || c.id === "tiktok" || c.id.includes("instagram");
  const fillChannelsForKind = useMemo4(
    () => mediaKind === "video" ? fillChannels.filter(videoCapable) : fillChannels.filter((c) => !videoCapable(c) || c.id === "instagram" || c.byHand),
    [fillChannels, mediaKind]
  );
  if (loadError && !data) {
    return /* @__PURE__ */ jsxs16("div", { className: `${ui.card} max-w-xl space-y-3 p-5`, role: "alert", children: [
      /* @__PURE__ */ jsx17("p", { className: `text-sm font-semibold ${ui.ink}`, children: "Could not load the queue" }),
      /* @__PURE__ */ jsx17("p", { className: `text-sm ${ui.muted}`, children: loadError }),
      /* @__PURE__ */ jsx17(
        "button",
        {
          type: "button",
          className: "rounded-lg bg-[var(--social-accent)] px-3 py-2 text-xs font-semibold text-white disabled:opacity-50",
          disabled: loading || busy,
          onClick: () => void reload(),
          children: loading ? "Loading\u2026" : "Retry"
        }
      )
    ] });
  }
  if (!data || !view) {
    return /* @__PURE__ */ jsxs16("div", { className: "space-y-4", "aria-busy": "true", "aria-label": "Loading queue", children: [
      /* @__PURE__ */ jsx17("p", { className: `text-sm ${ui.muted}`, children: "Loading the queue\u2026" }),
      /* @__PURE__ */ jsxs16("div", { className: `${ui.card} max-w-2xl space-y-3`, children: [
        /* @__PURE__ */ jsx17("div", { className: "h-4 w-40 animate-pulse rounded bg-[var(--social-line,#e5e7eb)]" }),
        /* @__PURE__ */ jsx17("div", { className: "h-3 w-full animate-pulse rounded bg-[var(--social-soft,#f1f5f9)]" }),
        /* @__PURE__ */ jsxs16("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsx17("div", { className: "h-9 w-28 animate-pulse rounded-lg bg-[var(--social-line,#e5e7eb)]" }),
          /* @__PURE__ */ jsx17("div", { className: "h-9 w-36 animate-pulse rounded-lg bg-[var(--social-line,#e5e7eb)]" })
        ] })
      ] }),
      /* @__PURE__ */ jsx17("div", { className: "flex flex-wrap gap-2", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsx17("div", { className: "h-8 w-24 animate-pulse rounded-full bg-[var(--social-line,#e5e7eb)]" }, i)) }),
      /* @__PURE__ */ jsx17("div", { className: "grid gap-3 sm:grid-cols-2", children: [1, 2].map((i) => /* @__PURE__ */ jsxs16("div", { className: `${ui.card} min-h-40 animate-pulse space-y-2`, children: [
        /* @__PURE__ */ jsx17("div", { className: "h-3 w-24 rounded bg-[var(--social-line,#e5e7eb)]" }),
        /* @__PURE__ */ jsx17("div", { className: "h-20 rounded bg-[var(--social-soft,#f1f5f9)]" }),
        /* @__PURE__ */ jsx17("div", { className: "h-3 w-48 rounded bg-[var(--social-line,#e5e7eb)]" })
      ] }, i)) })
    ] });
  }
  const allPosts = data.posts;
  const kindPosts = allPosts;
  const channelOf = (id) => data.channels.find((c) => c.id === id);
  const label = (id) => {
    var _a2, _b2;
    return (_b2 = (_a2 = channelOf(id)) == null ? void 0 : _a2.label) != null ? _b2 : id;
  };
  const cadenceLines = cadenceSummaryLines(data.cadence, label);
  const cadenceHint = [
    `Drafts only what the brand plan still needs in the next ${(_b = (_a = data.cadence) == null ? void 0 : _a.windowWeeks) != null ? _b : 4} weeks.`,
    ...cadenceLines,
    "Nothing publishes until you Approve."
  ].join("\n");
  const posts = sortForView(
    kindPosts.filter((p) => inView(p, view)),
    view
  );
  const openYoutube = (_c = posts.find((p) => p.id === youtubeId && isYoutubeQueuePost(p))) != null ? _c : null;
  const useDateRows = view === "draft";
  const dateGroups = useDateRows ? groupPostsByDate(posts, view) : null;
  const scheduledSummary = view === "scheduled" ? summarizeByChannel(posts, label) : null;
  const inspectPost = inspectId ? (_d = allPosts.find((p) => p.id === inspectId)) != null ? _d : null : null;
  const views = queueViewsFor(api);
  const loadedCounts = Object.fromEntries(
    views.map(([id]) => [id, kindPosts.filter((p) => inView(p, id)).length])
  );
  const counts = Object.fromEntries(
    views.map(([id]) => {
      var _a2;
      const loaded = loadedCounts[id] || 0;
      const trueCount = id === "overdue" || id === "needs_review" ? void 0 : (_a2 = data.statusCounts) == null ? void 0 : _a2[id];
      return [id, typeof trueCount === "number" && trueCount > loaded ? trueCount : loaded];
    })
  );
  const trueViewCount = view === "overdue" || view === "needs_review" ? void 0 : (_e = data.statusCounts) == null ? void 0 : _e[view];
  const truncated = typeof trueViewCount === "number" && trueViewCount > (loadedCounts[view] || 0);
  function startEdit(p) {
    if (isYoutubeQueuePost(p) && (p.status === "draft" || p.status === "scheduled")) {
      setEditing(null);
      setYoutubeId(p.id);
      return;
    }
    setYoutubeId(null);
    const keep = p.scheduledAt ? snapToCadenceSlot(toLocalInput(p.scheduledAt), void 0, p.format) : null;
    const when3 = pickCadenceSlot(allPosts, {
      excludeId: p.id,
      channel: p.channel,
      format: p.format,
      keepLocal: keep
    });
    setEditing({ id: p.id, caption: p.caption, when: when3 });
  }
  function approveMsg(p, scheduledAt, rescheduled) {
    const when3 = formatWhen(scheduledAt);
    const channel = channelOf(p.channel);
    if (channel == null ? void 0 : channel.byHand) {
      return rescheduled ? `Post day set to ${when3}.
Buffer publishes it that day.` : `Approved for ${when3}.
Buffer publishes it that day.`;
    }
    return rescheduled ? `Rescheduled for ${when3}.` : `Approved. Scheduled for ${when3}.
It is now under Scheduled.`;
  }
  async function saveEdit(p) {
    if (!editing || !editing.when || !editing.caption.trim()) return;
    if (p.status !== "scheduled" && needsGalleryPick(p)) {
      state.setMsg(
        "Confirm or pick a gallery image before Approve.\nOpen Gallery, or tap Confirm this image.",
        "warn"
      );
      return;
    }
    const when3 = snapToCadenceSlot(editing.when, void 0, p.format);
    const scheduledAt = new Date(when3).toISOString();
    const edits = { caption: editing.caption.trim(), scheduledAt };
    const ok = await run(async () => {
      if (p.status === "scheduled" && api.reschedule) await api.reschedule(p.id, edits);
      else await api.approve(p.id, edits);
      return approveMsg(p, scheduledAt, p.status === "scheduled");
    });
    if (ok) setEditing(null);
  }
  function approve(p) {
    if (needsGalleryPick(p)) {
      state.setMsg(
        "Confirm or pick a gallery image before Approve.\nOpen Gallery, or tap Confirm this image.",
        "warn"
      );
      return;
    }
    if (!p.scheduledAt || new Date(p.scheduledAt).getTime() < Date.now()) {
      startEdit(__spreadProps(__spreadValues({}, p), { scheduledAt: null }));
      const channel = channelOf(p.channel);
      state.setMsg(
        (channel == null ? void 0 : channel.byHand) ? "Pick an open post day, then Approve and schedule." : "Pick an open cadence slot for this channel and format, then Approve and schedule.",
        "warn"
      );
      return;
    }
    void run(async () => {
      await api.approve(p.id);
      return approveMsg(p, p.scheduledAt, false);
    });
  }
  async function newImage(p, source, galleryUrl) {
    if (!api.newImage) return false;
    setRedrawing(`${p.id}:${source}`);
    try {
      return await run(async () => {
        await api.newImage(p.id, source, galleryUrl);
        if (source === "confirm") return "Suggested image confirmed. You can Approve.";
        if (source === "gallery") return "Gallery image attached. You can Approve.";
        return "New image ready. Confirm or pick from Gallery before Approve.";
      });
    } finally {
      setRedrawing(null);
    }
  }
  async function openGallery(p) {
    if (!api.listGallery || !api.newImage) {
      state.setMsg("The gallery is not available for this workspace.", "warn");
      return;
    }
    setGalleryOpenFor(p.id);
    setGalleryLoading(true);
    setGalleryNotice(void 0);
    try {
      const { items, notice } = galleryListParts(await api.listGallery());
      setGalleryItems(items);
      setGalleryNotice(notice);
    } catch (e) {
      setGalleryItems([]);
      state.setMsg(e instanceof Error ? e.message : "Could not load gallery.", "warn");
    } finally {
      setGalleryLoading(false);
    }
  }
  async function generateVideo(p) {
    if (!api.generateVideo) return;
    setRedrawing(`${p.id}:video`);
    try {
      await run(async () => {
        const startedAt = Date.now();
        const out = await api.generateVideo(p.id);
        if (out && out.status === "generating") {
          setMsg(`Making your video. It will show in Library in about a minute.`);
          await reload();
          const ready = await pollUntilVideoReady({
            postId: p.id,
            startedAt,
            load: () => api.load(),
            reload
          });
          const msg = videoReadyStaffMessage(ready);
          if (/Make it again before you approve|Add a few words and make it again/i.test(msg)) {
            throw new Error(msg);
          }
          return msg;
        }
        return videoReadyStaffMessage(out && typeof out === "object" ? out : null);
      });
    } finally {
      setRedrawing(null);
    }
  }
  function fillOpenSlots(channel) {
    if (!api.fillCalendar) return;
    void run(async () => {
      const out = await api.fillCalendar({ channel, mediaKind });
      return out.note || `${out.drafted} drafts for open cadence slots.
Times are set. Approve each on Drafts when ready.`;
    });
  }
  function sprintThisMonth() {
    if (!api.fillCalendar) return;
    void run(async () => {
      let cursor = 0;
      let drafted = 0;
      let skipped = 0;
      const notes = [];
      for (let i = 0; i < 16; i++) {
        const out = await api.fillCalendar({
          mediaKind,
          sprint: true,
          cursor,
          chunkSize: 3
        });
        drafted += out.drafted || 0;
        skipped += out.skipped || 0;
        if (out.note) notes.push(out.note);
        const next = typeof out.cursor === "number" ? out.cursor : cursor;
        const done = Boolean(out.done) || next <= cursor || Number(out.remaining || 0) <= 0;
        cursor = next;
        if (done) break;
      }
      return sprintSummary(drafted, skipped, notes);
    });
  }
  function generateVideosOneByOne() {
    if (!api.generateVideo) return;
    setBatchVideo(true);
    void run(async () => {
      let ready = 0;
      let failed = 0;
      const errors = [];
      const attempted = /* @__PURE__ */ new Set();
      for (let guard = 0; guard < 40; guard++) {
        const snap = await api.load();
        const queue = postsNeedingVideoGenerate(snap.posts).filter((p2) => !attempted.has(p2.id));
        if (!queue.length) break;
        const p = queue[0];
        attempted.add(p.id);
        const left = queue.length;
        setMsg(
          `Making your video. It will show in Library in about a minute.`
        );
        setRedrawing(`${p.id}:video`);
        try {
          const startedAt = Date.now();
          const out = await api.generateVideo(p.id);
          if (out && out.status === "generating") {
            await reload();
            const cut = await pollUntilVideoReady({
              postId: p.id,
              startedAt,
              load: () => api.load(),
              reload
            });
            const msg = videoReadyStaffMessage(cut);
            if (/Make it again before you approve|Add a few words and make it again/i.test(msg)) {
              throw new Error(msg);
            }
          } else if (out && typeof out === "object") {
            const msg = videoReadyStaffMessage(out);
            if (/Make it again before you approve|Add a few words and make it again/i.test(msg)) throw new Error(msg);
          }
          ready += 1;
        } catch (err) {
          failed += 1;
          errors.push(`${label(p.channel)}: ${err instanceof Error ? err.message : String(err)}`);
        } finally {
          setRedrawing(null);
        }
      }
      const lines = [
        `Generate videos finished. ${ready} ready${failed ? `, ${failed} failed` : ""}.`,
        "Review Drafts, then Approve.",
        ...errors.slice(0, 4)
      ];
      return lines.join("\n");
    }).finally(() => {
      setBatchVideo(false);
    });
  }
  async function copyText(text, what) {
    try {
      await navigator.clipboard.writeText(text);
      setCopyNote(`${what} copied.`);
    } catch (e) {
      setCopyNote("Copy failed. Select the text and copy it yourself.");
    }
  }
  function renderPostCard(p) {
    var _a2, _b2, _c2, _d2, _e2, _f2, _g2, _h2, _i2, _j2, _k2, _l2, _m2;
    const channel = channelOf(p.channel);
    const pending = p.status === "draft" || p.status === "failed";
    const showByHand = showsByHandCard(p, channel);
    const live = postLiveLinks(p);
    const hint = byHandHint(p.channel);
    const showMarkFailed = !showByHand && canMarkFailedPosted(p) && Boolean(api.markPostedByHand);
    return /* @__PURE__ */ jsxs16("li", { id: `social-post-${p.id}`, className: `${ui.card} min-w-[16rem] flex-1 space-y-2 text-sm ${youtubeId === p.id ? "max-w-4xl" : "max-w-md"}`, children: [
      /* @__PURE__ */ jsxs16("div", { className: "flex flex-wrap items-center gap-2 text-xs", children: [
        /* @__PURE__ */ jsx17("span", { className: `font-semibold ${ui.ink}`, children: label(p.channel) }),
        /* @__PURE__ */ jsx17("span", { className: ui.muted, children: (_a2 = FORMAT_LABEL[p.format]) != null ? _a2 : p.format }),
        /* @__PURE__ */ jsx17("span", { className: `rounded-full px-2 py-0.5 font-semibold ${(_b2 = STATUS_STYLE[p.status]) != null ? _b2 : ""}`, children: p.status }),
        isOverdue(p) && p.scheduledAt ? /* @__PURE__ */ jsxs16("span", { className: "rounded-full bg-red-50 px-2 py-0.5 font-semibold text-red-800", children: [
          "Overdue, ",
          lateBy(p.scheduledAt)
        ] }) : null,
        (() => {
          const hold = prePublishHoldOf(p);
          return hold ? /* @__PURE__ */ jsx17("span", { className: "rounded-full bg-red-100 px-2 py-0.5 font-semibold text-red-900", title: hold.reason, children: prePublishHoldBadge(hold) }) : null;
        })(),
        needsPreflightReview(p) ? /* @__PURE__ */ jsx17("span", { className: "rounded-full bg-red-100 px-2 py-0.5 font-semibold text-red-900", title: "Preflight failed after 3 retries. See How to pass below.", children: "Needs review" }) : null,
        videoRenderOutdated(p) ? /* @__PURE__ */ jsx17(
          "span",
          {
            className: "rounded-full bg-red-100 px-2 py-0.5 font-semibold text-red-900",
            title: "This video was made before the latest render fix. Make video again, then approve, before it publishes.",
            children: "Old render: make video again"
          }
        ) : null,
        ((_c2 = p.ai) == null ? void 0 : _c2.youtubePaused) === true ? /* @__PURE__ */ jsx17(
          "span",
          {
            className: `rounded-full px-2 py-0.5 font-semibold ${youtubePausedNotice(p.ai, p.scheduledAt).overdue ? "bg-red-50 text-red-800" : "bg-amber-100 text-amber-900"}`,
            title: youtubePausedNotice(p.ai, p.scheduledAt).message,
            children: youtubePausedNotice(p.ai, p.scheduledAt).overdue ? "Paused, not publishing" : "Paused"
          }
        ) : null,
        ((_d2 = p.ai) == null ? void 0 : _d2.needsImage) || ((_e2 = p.ai) == null ? void 0 : _e2.imageError) ? /* @__PURE__ */ jsx17("span", { className: "rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-900", children: "Image failed, try New image" }) : null,
        /* @__PURE__ */ jsx17(VoiceBadge, { post: p }),
        /* @__PURE__ */ jsx17(MediaSourceBadge, { post: p }),
        (channel == null ? void 0 : channel.byHand) ? /* @__PURE__ */ jsx17("span", { className: ui.muted, children: "Buffer" }) : null,
        p.postedByHand ? /* @__PURE__ */ jsx17("span", { className: ui.muted, children: "marked posted" }) : null,
        !useDateRows ? /* @__PURE__ */ jsx17("span", { className: `font-semibold ${ui.ink}`, children: formatWhen(p.publishedAt || p.scheduledAt) }) : /* @__PURE__ */ jsx17("span", { className: ui.muted, children: formatWhen(p.scheduledAt).replace(/^.*,\s*/, "") || "" })
      ] }),
      p.title ? /* @__PURE__ */ jsx17("p", { className: "font-medium", children: p.title }) : null,
      ((_f2 = p.ai) == null ? void 0 : _f2.youtubePaused) === true ? /* @__PURE__ */ jsx17("p", { className: `text-xs font-medium ${youtubePausedNotice(p.ai, p.scheduledAt).overdue ? "text-red-700" : "text-amber-900"}`, children: youtubePausedNotice(p.ai, p.scheduledAt).message }) : null,
      /* @__PURE__ */ jsx17("p", { className: `whitespace-pre-wrap ${ui.ink}`, children: p.caption }),
      /* @__PURE__ */ jsx17(
        PostVisual,
        {
          imageUrls: p.imageUrls,
          videoUrl: p.videoUrl,
          linkUrl: p.linkUrl,
          ai: p.ai,
          onNewImage: api.newImage ? () => void newImage(p, "ai") : void 0,
          onGenerateVideo: api.generateVideo ? () => void run(async () => {
            await api.generateVideo(p.id);
            return "Video queued.";
          }) : void 0
        }
      ),
      p.lastError ? /* @__PURE__ */ jsx17("p", { className: "whitespace-pre-line text-xs text-red-700", children: p.lastError }) : null,
      p.approvedBy ? /* @__PURE__ */ jsxs16("p", { className: `text-[11px] ${ui.muted}`, children: [
        "Approved by ",
        p.approvedBy
      ] }) : null,
      /* @__PURE__ */ jsx17(PostHistory, { post: p }),
      (() => {
        const kind = p.format === "short" || p.format === "reel" || p.format === "video" ? "video" : "image";
        const spec = mediaSpecFor(data == null ? void 0 : data.mediaSpecs, p.channel, p.format, kind);
        return spec ? /* @__PURE__ */ jsxs16("details", { className: "text-xs", children: [
          /* @__PURE__ */ jsx17("summary", { className: `cursor-pointer font-semibold ${ui.muted}`, children: "Publish preview" }),
          /* @__PURE__ */ jsx17(PublishPreview, { spec, imageUrl: p.imageUrls[0], videoUrl: p.videoUrl, caption: p.caption })
        ] }) : null;
      })(),
      showByHand ? /* @__PURE__ */ jsxs16("div", { className: "space-y-2 rounded-lg border border-amber-300 bg-amber-50/50 p-2 text-xs", children: [
        /* @__PURE__ */ jsx17("p", { className: "font-semibold", children: hint.title }),
        /* @__PURE__ */ jsxs16("p", { className: ui.muted, children: [
          "Copy the text",
          p.linkUrl ? " and link" : "",
          ", post in the app, then mark posted."
        ] }),
        hint.href !== "#" ? /* @__PURE__ */ jsx17("a", { href: hint.href, target: "_blank", rel: "noreferrer", className: "font-semibold underline", children: hint.hrefLabel }) : null,
        /* @__PURE__ */ jsxs16("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsx17("button", { type: "button", className: ui.primary, onClick: () => void copyText(p.caption.trim(), "Text"), children: "Copy text" }),
          p.linkUrl ? /* @__PURE__ */ jsx17("button", { type: "button", className: ui.secondary, onClick: () => void copyText(p.linkUrl || "", "Link"), children: "Copy link" }) : null,
          api.markPostedByHand ? /* @__PURE__ */ jsx17(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy,
              onClick: () => void run(async () => {
                await api.markPostedByHand(p.id);
                return "Marked posted.";
              }),
              children: "Mark posted"
            }
          ) : null
        ] })
      ] }) : null,
      showMarkFailed ? /* @__PURE__ */ jsxs16("div", { className: "space-y-2 rounded-lg border border-amber-300 bg-amber-50/50 p-2 text-xs", children: [
        /* @__PURE__ */ jsxs16("p", { className: "font-semibold", children: [
          "Already live on ",
          label(p.channel),
          "?"
        ] }),
        /* @__PURE__ */ jsx17("p", { className: ui.muted, children: "Only if it really published. This sets Published with who marked it and when." }),
        /* @__PURE__ */ jsx17(
          "button",
          {
            type: "button",
            className: ui.secondary,
            disabled: busy,
            onClick: () => void run(async () => {
              await api.markPostedByHand(p.id);
              return "Marked posted.";
            }),
            children: "Mark posted"
          }
        )
      ] }) : null,
      pending ? /* @__PURE__ */ jsx17(
        PreflightReviewPanel,
        {
          post: p,
          busy,
          onOverride: api.overridePreflight ? async (reason) => {
            await api.overridePreflight(p.id, reason);
            setMsg("Review passed with your reason. Approve it when ready.");
            await reload();
          } : void 0,
          onRunAgain: api.runPreflight ? async () => {
            await run(async () => {
              await api.runPreflight(p.id);
              return "Preflight ran again.";
            });
          } : void 0
        }
      ) : null,
      pending && needsGalleryPick(p) ? /* @__PURE__ */ jsx17("p", { className: "rounded-lg border border-amber-300 bg-amber-50/70 px-2 py-1.5 text-xs text-amber-950", children: Boolean((_g2 = p.ai) == null ? void 0 : _g2.imageSourceUrl) || p.imageUrls && p.imageUrls.length > 0 ? "Tap Confirm this image, or pick from Gallery, before Approve." : "Pick an image from Gallery before Approve." }) : null,
      /* @__PURE__ */ jsxs16("div", { className: "flex flex-wrap gap-2 pt-1", children: [
        pending ? /* @__PURE__ */ jsx17(
          "button",
          {
            type: "button",
            className: ui.primary,
            disabled: busy || needsGalleryPick(p) || needsPreflightReview(p),
            onClick: () => approve(p),
            title: needsPreflightReview(p) ? "Preflight needs review: fix it and run preflight again, or an owner passes review" : needsGalleryPick(p) ? "Confirm or pick a gallery image first" : void 0,
            children: (channel == null ? void 0 : channel.byHand) ? "Approve and schedule" : "Approve and schedule"
          }
        ) : null,
        pending || p.status === "scheduled" ? /* @__PURE__ */ jsx17("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => startEdit(p), children: p.status === "scheduled" ? (channel == null ? void 0 : channel.byHand) ? "Edit or change post day" : "Edit or reschedule" : "Edit" }) : null,
        pending && onEditAll ? /* @__PURE__ */ jsx17("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => onEditAll(p), children: "All fields" }) : null,
        api.newImage && ((_h2 = p.ai) == null ? void 0 : _h2.post) && !isVideoPost(p) && (pending || p.status === "scheduled") ? /* @__PURE__ */ jsxs16(Fragment5, { children: [
          pending && needsGalleryPick(p) && (Boolean((_i2 = p.ai) == null ? void 0 : _i2.imageSourceUrl) || p.imageUrls && p.imageUrls.length > 0) ? /* @__PURE__ */ jsx17(
            "button",
            {
              type: "button",
              className: ui.primary,
              disabled: redrawing !== null,
              onClick: () => void newImage(p, "confirm"),
              children: redrawing === `${p.id}:confirm` ? "Confirming\u2026" : ((_j2 = p.ai) == null ? void 0 : _j2.imageSourceUrl) ? "Confirm suggested image" : "Confirm this image"
            }
          ) : null,
          pending && api.listGallery ? /* @__PURE__ */ jsx17(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: redrawing !== null || galleryLoading,
              onClick: () => void openGallery(p),
              children: galleryOpenFor === p.id && galleryLoading ? "Loading gallery\u2026" : "Gallery"
            }
          ) : null,
          /* @__PURE__ */ jsx17("button", { type: "button", className: ui.secondary, disabled: redrawing !== null, onClick: () => void newImage(p, "ai"), children: redrawing === `${p.id}:ai` ? "Making image\u2026" : "New image" }),
          /* @__PURE__ */ jsx17("button", { type: "button", className: ui.secondary, disabled: redrawing !== null, onClick: () => void newImage(p, "site"), children: redrawing === `${p.id}:site` ? "Finding photo\u2026" : "Suggest from site" })
        ] }) : null,
        /* @__PURE__ */ jsx17(
          RefitControls,
          {
            post: p,
            refitImage: api.refitImage,
            replaceImage: api.replaceImage,
            disabled: busy || redrawing !== null,
            onDone: (note) => {
              setMsg(note);
              void reload();
            },
            onError: (m) => setMsg(m, "warn")
          }
        ),
        !api.addCaption && (p.status === "draft" || p.status === "failed") && !isVideoPost(p) && captionLikelyMissing(p) ? /* @__PURE__ */ jsx17("p", { className: "w-full text-xs text-amber-800", children: STAFF_CAPTION_WARNING }) : null,
        api.addCaption && (p.status === "draft" || p.status === "failed") && !isVideoPost(p) && p.imageUrls[0] && !hasCaptionStamp(p) ? /* @__PURE__ */ jsx17(
          AddCaption,
          {
            addCaption: api.addCaption,
            postId: p.id,
            imageUrl: p.imageUrls[0],
            channel: p.channel,
            format: p.format,
            suggested: suggestedCaptionForPost(p),
            disabled: busy || redrawing !== null,
            onSaved: () => {
              setMsg("Caption added. The original image is kept. You can Approve.");
              void reload();
            },
            onError: (m) => setMsg(m, "warn")
          }
        ) : null,
        pending && api.generateVideo && ((_m2 = (_l2 = (_k2 = p.ai) == null ? void 0 : _k2.post) == null ? void 0 : _l2.visual) == null ? void 0 : _m2.type) === "video" ? /* @__PURE__ */ jsxs16("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsx17("button", { type: "button", className: ui.secondary, disabled: redrawing !== null, onClick: () => void generateVideo(p), children: redrawing === `${p.id}:video` || isVideoGeneratingBusy(p) ? "Making your video. It will show in Library in about a minute." : p.videoUrl ? "Make video again" : "Make video" }),
          displayVideoError(p) ? /* @__PURE__ */ jsx17("p", { className: `text-xs ${ui.error}`, children: displayVideoError(p) }) : null
        ] }) : null,
        api.runPreflight && runPreflightLabel(p) ? /* @__PURE__ */ jsx17(
          "button",
          {
            type: "button",
            className: ui.secondary,
            disabled: busy,
            "data-preflight": "run",
            title: "Runs the preflight checks (with automatic retries). Republish now and Approve need a passing preflight.",
            onClick: () => void run(async () => {
              await api.runPreflight(p.id);
              return "Preflight ran. If it passed, use Republish now or Approve and schedule. If not, the card shows Needs review with how to pass.";
            }),
            children: runPreflightLabel(p)
          }
        ) : null,
        api.publishNow && !(channel == null ? void 0 : channel.byHand) ? /* @__PURE__ */ jsx17(PublishNowControl, { post: p, state, channelLabel: label(p.channel) }) : null,
        /* @__PURE__ */ jsx17(ScheduledPostActions, { post: p, state }),
        p.status === "cancelled" && api.restoreDraft ? /* @__PURE__ */ jsx17(
          "button",
          {
            type: "button",
            className: ui.primary,
            disabled: busy,
            title: "Moves this cancelled post back to Drafts so it can be fixed and approved again.",
            onClick: () => {
              void run(async () => {
                await api.restoreDraft(p.id);
                return "Restored to Drafts. Fix it, then approve it into an open slot.";
              });
            },
            children: "Restore to draft"
          }
        ) : null,
        p.status === "cancelled" && api.restoreDraft && api.discard ? /* @__PURE__ */ jsx17(
          "button",
          {
            type: "button",
            className: ui.danger,
            disabled: busy,
            onClick: async () => {
              if (!await confirmInPage("Delete this cancelled post permanently?\nThis cannot be undone.")) return;
              void run(async () => {
                await api.discard(p.id);
                return "Deleted.";
              });
            },
            children: "Delete"
          }
        ) : null,
        p.status === "scheduled" && api.cancel ? /* @__PURE__ */ jsx17(
          "button",
          {
            type: "button",
            className: ui.secondary,
            disabled: busy,
            title: "Keeps a cancelled record on the Queue. It will not publish.",
            onClick: async () => {
              if (!await confirmInPage("Cancel this scheduled post?\nIt stays on the Queue as cancelled and will not go out.")) {
                return;
              }
              void run(async () => {
                await api.cancel(p.id);
                return "Cancelled. The record stays on the Queue as cancelled.\nIt will not go out.";
              });
            },
            children: "Cancel"
          }
        ) : null,
        p.status === "scheduled" && api.discard ? /* @__PURE__ */ jsx17(
          "button",
          {
            type: "button",
            className: ui.danger,
            disabled: busy,
            title: "Removes this post from the Queue permanently.",
            onClick: async () => {
              if (!await confirmInPage("Delete this scheduled post permanently?\nIt is removed from the Queue. This cannot be undone.")) {
                return;
              }
              void run(async () => {
                await api.discard(p.id);
                if ((editing == null ? void 0 : editing.id) === p.id) setEditing(null);
                if (youtubeId === p.id) setYoutubeId(null);
                if (inspectId === p.id) setInspectId(null);
                return "Deleted. Removed from the Queue.";
              });
            },
            children: "Delete"
          }
        ) : null,
        pending && api.discard ? /* @__PURE__ */ jsx17(
          "button",
          {
            type: "button",
            className: ui.danger,
            disabled: busy,
            onClick: async () => {
              if (!await confirmInPage("Discard this post? It will not go out.")) return;
              void run(async () => {
                await api.discard(p.id);
                if ((editing == null ? void 0 : editing.id) === p.id) setEditing(null);
                if (youtubeId === p.id) setYoutubeId(null);
                return "Discarded.";
              });
            },
            children: "Discard"
          }
        ) : null,
        live.map((l) => (
          // PLAT-636: View live on every published post (one per network).
          /* @__PURE__ */ jsx17("a", { href: l.url, target: "_blank", rel: "noreferrer", className: ui.secondary, children: live.length > 1 ? `View live on ${l.label || label(l.channel)}` : "View live" }, l.url)
        )),
        p.status === "published" && !live.length && !p.postedByHand ? (
          // PLAT-502 / PLAT-636: no link is never success. The verifier checks it; after 30 minutes it is flagged.
          /* @__PURE__ */ jsx17("span", { className: "rounded bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-900", children: "Not verified: no live link yet" })
        ) : null,
        p.status === "published" && (channel == null ? void 0 : channel.canDelete) && !p.postedByHand && api.removePublished ? /* @__PURE__ */ jsx17(
          "button",
          {
            type: "button",
            className: ui.danger,
            disabled: busy,
            onClick: async () => {
              if (!await confirmInPage(`Delete this post from ${label(p.channel)}?`)) return;
              void run(async () => {
                await api.removePublished(p.id);
                return "Deleted from the channel.";
              });
            },
            children: "Delete from channel"
          }
        ) : null
      ] }),
      youtubeId === p.id && isYoutubeQueuePost(p) ? /* @__PURE__ */ jsx17(YoutubeEditor, { post: p, posts: allPosts, state, onClose: () => setYoutubeId(null) }) : null,
      (editing == null ? void 0 : editing.id) === p.id ? /* @__PURE__ */ jsxs16("div", { className: "mt-3 space-y-2 rounded-xl border border-[var(--social-line,#e5e7eb)] bg-[var(--social-soft,#f9fafb)] p-4", children: [
        /* @__PURE__ */ jsx17("p", { className: "text-sm font-semibold whitespace-pre-line", children: p.status === "scheduled" ? (channel == null ? void 0 : channel.byHand) ? "Edit text or the post day" : "Edit post" : (channel == null ? void 0 : channel.byHand) ? "Check the text, then pick an open post day" : "Check the text, then pick an open cadence slot" }),
        /* @__PURE__ */ jsx17(
          "textarea",
          {
            className: `${ui.input} min-h-28`,
            value: editing.caption,
            onChange: (e) => setEditing(__spreadProps(__spreadValues({}, editing), { caption: e.target.value })),
            "aria-label": "Post text"
          }
        ),
        /* @__PURE__ */ jsx17(
          CadenceSlotPicker,
          {
            value: editing.when,
            onChange: (when3) => setEditing(__spreadProps(__spreadValues({}, editing), { when: when3 })),
            posts: allPosts,
            channel: p.channel,
            excludeId: p.id,
            byHand: Boolean(channel == null ? void 0 : channel.byHand),
            format: p.format
          }
        ),
        /* @__PURE__ */ jsxs16("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsx17(
            "button",
            {
              type: "button",
              className: ui.primary,
              disabled: busy || !editing.when || !editing.caption.trim(),
              onClick: () => void saveEdit(p),
              children: p.status === "scheduled" ? "Save" : (channel == null ? void 0 : channel.byHand) ? "Approve and schedule" : "Approve and schedule"
            }
          ),
          /* @__PURE__ */ jsx17("button", { type: "button", className: ui.secondary, onClick: () => setEditing(null), children: "Cancel" })
        ] })
      ] }) : null
    ] }, p.id);
  }
  const pausedOverdue = allPosts.filter(
    (p) => p.status === "scheduled" && youtubePausedNotice(p.ai, p.scheduledAt).overdue
  );
  return /* @__PURE__ */ jsxs16("div", { className: "space-y-4", children: [
    loadError ? /* @__PURE__ */ jsxs16("div", { className: `${ui.card} max-w-xl space-y-2 p-4`, role: "alert", children: [
      /* @__PURE__ */ jsx17("p", { className: `text-sm font-semibold ${ui.ink}`, children: "Could not load the queue" }),
      /* @__PURE__ */ jsx17("p", { className: `text-sm ${ui.muted}`, children: loadError })
    ] }) : null,
    pausedOverdue.length ? /* @__PURE__ */ jsxs16("div", { className: `${ui.card} max-w-2xl space-y-1 border-red-200 p-4`, role: "alert", children: [
      /* @__PURE__ */ jsx17("p", { className: "text-sm font-semibold text-red-800", children: pausedOverdue.length === 1 ? "1 paused post missed its day" : `${pausedOverdue.length} paused posts missed their day` }),
      /* @__PURE__ */ jsx17("ul", { className: "space-y-1 text-xs text-red-800", children: pausedOverdue.map((p) => /* @__PURE__ */ jsxs16("li", { children: [
        label(p.channel),
        ": ",
        youtubePausedNotice(p.ai, p.scheduledAt).message
      ] }, p.id)) })
    ] }) : null,
    api.fillCalendar ? /* @__PURE__ */ jsxs16("div", { className: `${ui.card} max-w-2xl space-y-3`, children: [
      /* @__PURE__ */ jsxs16("p", { className: "text-sm font-semibold", children: [
        "Fill open slots",
        /* @__PURE__ */ jsx17(Hint, { text: cadenceHint, label: "Days and times" })
      ] }),
      directionSlot != null ? directionSlot : null,
      mediaKind === "video" ? /* @__PURE__ */ jsx17("p", { className: `text-sm ${ui.ink}`, children: ((_g = (_f = data.cadence) == null ? void 0 : _f.monthly) == null ? void 0 : _g.length) ? "Plans each channel to its monthly target below, one post per channel per day. Nothing posts until you approve." : "Plans 3 short videos a week per channel and 1 long YouTube video on Fridays. Nothing posts until you approve." }) : null,
      ((_i = (_h = data.cadence) == null ? void 0 : _h.rows) == null ? void 0 : _i.length) ? /* @__PURE__ */ jsxs16("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxs16("p", { className: `text-xs font-semibold ${ui.ink}`, children: [
          "Slots (",
          data.cadence.windowWeeks,
          " week window)"
        ] }),
        /* @__PURE__ */ jsx17("ul", { className: "grid gap-1 sm:grid-cols-2", children: data.cadence.rows.filter(
          (r) => mediaKind === "video" ? r.kind === "short" || r.kind === "video" : r.kind === "feed"
        ).map((r) => /* @__PURE__ */ jsxs16(
          "li",
          {
            className: `flex items-center justify-between rounded border border-[var(--social-line,#e5e7eb)] px-2 py-1 text-[11px] ${ui.ink}`,
            children: [
              /* @__PURE__ */ jsxs16("span", { children: [
                label(r.channel),
                " \xB7 ",
                r.kind === "video" ? "long" : r.kind
              ] }),
              /* @__PURE__ */ jsx17("span", { className: r.open > 0 && !r.notConnected ? "font-semibold" : ui.muted, children: cadenceRowStatus(r) })
            ]
          },
          `${r.channel}-${r.kind}`
        )) }),
        (() => {
          const notes = [
            ...new Set(
              data.cadence.rows.filter(
                (r) => mediaKind === "video" ? r.kind === "short" || r.kind === "video" : r.kind === "feed"
              ).map((r) => r.fillSkipNote || "").filter(Boolean)
            )
          ];
          return notes.length ? /* @__PURE__ */ jsxs16("div", { className: `text-[11px] ${ui.muted}`, children: [
            /* @__PURE__ */ jsx17("p", { children: "Fill skipped these and waits until the reason changes (or a day passes):" }),
            /* @__PURE__ */ jsx17("ul", { className: "list-disc pl-4", children: notes.map((n) => /* @__PURE__ */ jsx17("li", { children: n }, n)) })
          ] }) : null;
        })(),
        data.cadence.rows.some((r) => r.pastDrafts || r.undatedDrafts) ? /* @__PURE__ */ jsx17("p", { className: `text-[11px] ${ui.muted}`, children: "Fill first moves past-dated and undated drafts to the earliest open days. A draft with no open day is flagged on the draft." }) : null
      ] }) : null,
      ((_k = (_j = data.cadence) == null ? void 0 : _j.monthly) == null ? void 0 : _k.length) ? /* @__PURE__ */ jsxs16("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxs16("p", { className: `text-xs font-semibold ${ui.ink}`, children: [
          "This month (",
          data.cadence.month,
          "): target versus booked"
        ] }),
        /* @__PURE__ */ jsx17("ul", { className: "grid gap-1 sm:grid-cols-2", children: data.cadence.monthly.filter(
          (r) => mediaKind === "video" ? r.kind === "short" || r.kind === "video" : r.kind === "feed"
        ).map((r) => /* @__PURE__ */ jsxs16(
          "li",
          {
            className: `flex items-center justify-between rounded border px-2 py-1 text-[11px] ${ui.ink} ${r.over > 0 ? "border-amber-400 bg-amber-50" : r.gap > 0 ? "border-[var(--social-line,#e5e7eb)]" : "border-emerald-300"}`,
            children: [
              /* @__PURE__ */ jsxs16("span", { children: [
                label(r.channel),
                " \xB7 ",
                r.kind === "video" ? "long" : r.kind === "feed" ? "image" : "short"
              ] }),
              /* @__PURE__ */ jsxs16("span", { className: r.gap > 0 || r.over > 0 ? "font-semibold" : ui.muted, children: [
                r.booked,
                "/",
                r.target,
                r.over > 0 ? ` \xB7 ${r.over} over` : r.gap > 0 ? ` \xB7 ${r.gap} to book` : " \xB7 on target"
              ] })
            ]
          },
          `month-${r.channel}-${r.kind}`
        )) })
      ] }) : null,
      /* @__PURE__ */ jsxs16("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx17("p", { className: `text-xs font-semibold ${ui.ink}`, children: "Media kind" }),
        /* @__PURE__ */ jsxs16("div", { className: "flex flex-wrap gap-2", role: "group", "aria-label": "Media kind", children: [
          /* @__PURE__ */ jsx17(
            "button",
            {
              type: "button",
              className: mediaKind === "image" ? ui.primary : ui.secondary,
              disabled: busy,
              onClick: () => setMediaKind("image"),
              children: "Image + text"
            }
          ),
          /* @__PURE__ */ jsx17(
            "button",
            {
              type: "button",
              className: mediaKind === "video" ? ui.primary : ui.secondary,
              disabled: busy,
              onClick: () => setMediaKind("video"),
              children: "Video (Shorts / Reels / long-form)"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs16("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx17("p", { className: `text-xs font-semibold ${ui.ink}`, children: "All fillable channels" }),
        /* @__PURE__ */ jsxs16("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsx17("button", { type: "button", className: ui.primary, disabled: busy || batchVideo, onClick: () => fillOpenSlots(), children: "Fill open slots" }),
          /* @__PURE__ */ jsxs16(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy || batchVideo,
              onClick: () => sprintThisMonth(),
              children: [
                "Sprint this month",
                /* @__PURE__ */ jsx17(
                  Hint,
                  {
                    text: "Fills the month in small batches. Keep this tab open.",
                    label: "How Sprint this month works"
                  }
                )
              ]
            }
          ),
          mediaKind === "video" && api.generateVideo ? /* @__PURE__ */ jsxs16(Fragment5, { children: [
            /* @__PURE__ */ jsx17(
              "button",
              {
                type: "button",
                className: ui.secondary,
                disabled: busy || batchVideo,
                onClick: () => generateVideosOneByOne(),
                title: "Makes videos one at a time. Keep this tab open.",
                children: batchVideo ? "Making videos\u2026" : "Make videos"
              }
            ),
            /* @__PURE__ */ jsx17(Hint, { text: VIDEO_LENGTH_HINT, label: "Video length" })
          ] }) : null
        ] })
      ] }),
      fillChannelsForKind.length ? /* @__PURE__ */ jsxs16("div", { className: "space-y-2 border-t border-[var(--social-line,#e5e7eb)] pt-3", children: [
        /* @__PURE__ */ jsx17("p", { className: `text-xs font-semibold ${ui.ink}`, children: "Per connected account" }),
        /* @__PURE__ */ jsx17("ul", { className: "space-y-2", children: fillChannelsForKind.map((c) => /* @__PURE__ */ jsxs16("li", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsx17("span", { className: `min-w-[7rem] text-xs font-semibold ${ui.ink}`, children: c.label }),
          /* @__PURE__ */ jsx17(
            "button",
            {
              type: "button",
              className: ui.primary,
              disabled: busy,
              onClick: () => fillOpenSlots(c.id),
              children: "Fill open"
            }
          ),
          !c.connected && c.byHand ? /* @__PURE__ */ jsx17("span", { className: `text-[11px] ${ui.muted}`, children: "Buffer" }) : null
        ] }, c.id)) })
      ] }) : /* @__PURE__ */ jsx17("p", { className: `text-xs ${ui.muted}`, children: mediaKind === "video" ? "No video-capable accounts connected yet. Connect YouTube, TikTok, or Instagram, or switch to Image + text." : "No fillable channels yet." })
    ] }) : null,
    /* @__PURE__ */ jsx17("div", { className: "flex flex-wrap gap-1", role: "group", "aria-label": "Queue view", children: views.map(([id, text]) => /* @__PURE__ */ jsxs16(
      "button",
      {
        type: "button",
        "aria-pressed": view === id,
        className: view === id ? ui.pillOn : ui.pillOff,
        onClick: () => {
          setView(id);
          setEditing(null);
          state.setMsg("");
          setCopyNote("");
          setViewInUrl(id);
        },
        children: [
          text,
          counts[id] ? ` (${counts[id]})` : ""
        ]
      },
      id
    )) }),
    truncated ? /* @__PURE__ */ jsx17("p", { className: `text-xs ${ui.muted}`, children: `Showing ${loadedCounts[view] || 0} of ${trueViewCount} ${view === "draft" ? "drafts" : view}. Open a newer session or raise the per-status desk limit to load the rest.` }) : null,
    copyNote ? /* @__PURE__ */ jsx17("p", { className: "text-xs text-green-800", children: copyNote }) : null,
    ((_l = state.data) == null ? void 0 : _l.gbpLocationNote) && view === "scheduled" ? /* @__PURE__ */ jsx17("p", { className: `whitespace-pre-line text-xs font-semibold ${ui.ink}`, children: `Google Business location: ${state.data.gbpLocationNote}` }) : null,
    /* @__PURE__ */ jsx17(MediaMixReadout, { posts: allPosts }),
    !posts.length ? /* @__PURE__ */ jsx17("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: EMPTY_VIEW[view] }) : null,
    view === "scheduled" && openYoutube ? /* @__PURE__ */ jsx17("div", { id: `social-post-${openYoutube.id}`, className: "max-w-4xl", children: /* @__PURE__ */ jsx17(
      YoutubeEditor,
      {
        post: openYoutube,
        posts: allPosts,
        state,
        onClose: () => setYoutubeId(null)
      }
    ) }) : null,
    view === "scheduled" && scheduledSummary && posts.length ? /* @__PURE__ */ jsxs16("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxs16("div", { className: `${ui.card} flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3 text-sm`, children: [
        /* @__PURE__ */ jsxs16("span", { className: `font-semibold ${ui.ink}`, children: [
          scheduledSummary.total,
          " Scheduled Post",
          scheduledSummary.total === 1 ? "" : "s"
        ] }),
        scheduledSummary.byChannel.length ? /* @__PURE__ */ jsx17("span", { className: ui.muted, children: scheduledSummary.byChannel.map((c) => `${c.count} ${c.label}`).join(", ") }) : null
      ] }),
      /* @__PURE__ */ jsx17("div", { className: "overflow-hidden rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white", children: posts.map((p) => /* @__PURE__ */ jsx17(
        ScheduledPostRow,
        {
          post: p,
          channelLabel: label(p.channel),
          onOpen: () => {
            if (isYoutubeQueuePost(p) && (p.status === "draft" || p.status === "scheduled")) {
              setInspectId(null);
              setYoutubeId(p.id);
              return;
            }
            setYoutubeId(null);
            setInspectId(p.id);
          }
        },
        p.id
      )) }),
      /* @__PURE__ */ jsx17("p", { className: `text-xs ${ui.muted}`, children: "Click a row to inspect, edit, reschedule, or cancel." })
    ] }) : null,
    dateGroups ? /* @__PURE__ */ jsx17("div", { className: "space-y-6", children: dateGroups.map((g) => {
      const anyByHand = g.posts.some((p) => {
        const c = channelOf(p.channel);
        return p.byHandPending || p.status === "scheduled" && (c == null ? void 0 : c.byHand) && !p.postedByHand;
      });
      return /* @__PURE__ */ jsxs16("section", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxs16("div", { className: "flex flex-wrap items-baseline gap-2 border-b border-[var(--social-line,#e5e7eb)] pb-1", children: [
          /* @__PURE__ */ jsx17("h3", { className: `text-sm font-semibold ${ui.ink}`, children: g.label }),
          /* @__PURE__ */ jsxs16("span", { className: `text-xs ${ui.muted}`, children: [
            g.posts.length,
            " channel",
            g.posts.length === 1 ? "" : "s"
          ] }),
          anyByHand ? /* @__PURE__ */ jsx17("span", { className: `text-xs ${ui.muted}`, children: "Includes Buffer channels" }) : null
        ] }),
        /* @__PURE__ */ jsx17("ul", { className: "flex flex-wrap gap-3", children: g.posts.map((p) => renderPostCard(p)) })
      ] }, g.key);
    }) }) : null,
    view !== "scheduled" && !dateGroups ? /* @__PURE__ */ jsx17("ul", { className: "space-y-3", children: posts.map((p) => renderPostCard(p)) }) : null,
    /* @__PURE__ */ jsx17(
      PostInspectDrawer,
      {
        post: inspectPost,
        state,
        open: Boolean(inspectPost),
        onClose: () => setInspectId(null),
        onEditAll
      }
    ),
    /* @__PURE__ */ jsx17(
      GalleryPicker,
      {
        open: Boolean(galleryOpenFor),
        items: galleryItems,
        notice: galleryNotice,
        loading: Boolean(galleryOpenFor) && galleryLoading,
        currentUrl: galleryOpenFor ? ((_n = (_m = data == null ? void 0 : data.posts.find((x) => x.id === galleryOpenFor)) == null ? void 0 : _m.ai) == null ? void 0 : _n.imageSourceUrl) || ((_p = (_o = data == null ? void 0 : data.posts.find((x) => x.id === galleryOpenFor)) == null ? void 0 : _o.imageUrls) == null ? void 0 : _p[0]) : null,
        busy: busy || redrawing !== null,
        ui,
        onClose: () => setGalleryOpenFor(null),
        onPick: (item) => {
          const post = data == null ? void 0 : data.posts.find((x) => x.id === galleryOpenFor);
          if (!post) return;
          void newImage(post, "gallery", item.url).then((ok) => {
            if (ok) setGalleryOpenFor(null);
          });
        }
      }
    )
  ] });
}

// src/write.tsx
import { useEffect as useEffect6, useMemo as useMemo5, useRef as useRef6, useState as useState14 } from "react";
import { jsx as jsx18, jsxs as jsxs17 } from "react/jsx-runtime";
var VIDEO_FORMATS = /* @__PURE__ */ new Set(["short", "reel", "video"]);
var NETWORK_LABEL = {
  linkedin: "LinkedIn",
  facebook: "Facebook",
  meta: "Facebook",
  instagram: "Instagram",
  youtube: "YouTube",
  tiktok: "TikTok",
  google_business: "Google Business Profile",
  gbp: "Google Business Profile"
};
function networkLabel(id) {
  const key = id.trim().toLowerCase();
  if (NETWORK_LABEL[key]) return NETWORK_LABEL[key];
  if (key.includes("google_business") || key.includes("google-business")) return "Google Business Profile";
  return key.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
function previewKindsForChannel(channelId) {
  const parts = channelId.split("+").map((p) => p.trim().toLowerCase()).filter(Boolean);
  const kinds = /* @__PURE__ */ new Set();
  for (const p of parts.length ? parts : [channelId.toLowerCase()]) {
    if (p.includes("linkedin")) kinds.add("linkedin");
    else if (p.includes("instagram")) kinds.add("instagram");
    else if (p.includes("facebook") || p === "meta") kinds.add("facebook");
    else if (p.includes("youtube")) kinds.add("youtube");
    else if (p.includes("google_business") || p.includes("google-business") || p.includes("tiktok")) {
      kinds.add("generic");
    } else kinds.add("generic");
  }
  return kinds.size ? Array.from(kinds) : ["generic"];
}
function blank(channel) {
  var _a, _b;
  return {
    channel: (_a = channel == null ? void 0 : channel.id) != null ? _a : "",
    format: (_b = channel == null ? void 0 : channel.formats[0]) != null ? _b : "feed",
    caption: "",
    title: "",
    linkUrl: "",
    images: "",
    mediaAssetIds: [],
    videoUrl: "",
    visibility: "public",
    when: "",
    ai: null
  };
}
function fromPost(p, posts = []) {
  var _a, _b, _c, _d, _e;
  const keep = p.scheduledAt ? snapToCadenceSlot(toLocalInput(p.scheduledAt), void 0, p.format) : null;
  return {
    id: p.id,
    channel: p.channel,
    format: p.format,
    caption: p.caption,
    title: (_a = p.title) != null ? _a : "",
    linkUrl: (_b = p.linkUrl) != null ? _b : "",
    images: p.imageUrls.join("\n"),
    mediaAssetIds: [],
    videoUrl: (_c = p.videoUrl) != null ? _c : "",
    visibility: (_d = p.visibility) != null ? _d : "public",
    when: pickCadenceSlot(posts, {
      excludeId: p.id,
      channel: p.channel,
      format: p.format,
      keepLocal: keep
    }),
    ai: (_e = p.ai) != null ? _e : null
  };
}
function SocialWrite({
  state,
  post,
  onDone,
  directionSlot
}) {
  var _a, _b, _c, _d, _e;
  const { api, data, busy, run } = state;
  const usable = useMemo5(() => {
    var _a2;
    const channels = (_a2 = data == null ? void 0 : data.channels) != null ? _a2 : [];
    const gbpOff = channels.some(
      (c) => (c.id === "google_business" || c.id.includes("google_business")) && c.applicable === false
    );
    const list = channels.filter((c) => c.applicable !== false && c.available);
    if (gbpOff || list.some((c) => c.id === "google_business" || c.id.includes("google_business"))) return list;
    return [
      ...list,
      {
        id: "google_business",
        label: "Google Business Profile",
        formats: ["feed"],
        available: true,
        connected: false,
        byHand: true,
        captionMax: 1500
      }
    ];
  }, [data == null ? void 0 : data.channels]);
  const [draft, setDraft] = useState14(
    () => {
      var _a2;
      return post ? fromPost(post, (_a2 = data == null ? void 0 : data.posts) != null ? _a2 : []) : blank(usable[0]);
    }
  );
  const [topic, setTopic] = useState14("");
  const [writing, setWriting] = useState14(false);
  const [writingSecs, setWritingSecs] = useState14(0);
  const [uploading, setUploading] = useState14(false);
  const [dragOver, setDragOver] = useState14(false);
  const [showUrlField, setShowUrlField] = useState14(false);
  const [mismatch, setMismatch] = useState14(null);
  const [conforming, setConforming] = useState14(false);
  const fileRef = useRef6(null);
  useEffect6(() => {
    if (!writing) {
      setWritingSecs(0);
      return;
    }
    const t = setInterval(() => setWritingSecs((s) => s + 1), 1e3);
    return () => clearInterval(t);
  }, [writing]);
  useEffect6(() => {
    var _a2;
    if (post) setDraft(fromPost(post, (_a2 = data == null ? void 0 : data.posts) != null ? _a2 : []));
  }, [post, data == null ? void 0 : data.posts]);
  useEffect6(() => {
    if (!draft.channel && usable[0]) setDraft((d2) => {
      var _a2;
      return __spreadProps(__spreadValues({}, d2), { channel: usable[0].id, format: (_a2 = usable[0].formats[0]) != null ? _a2 : "feed" });
    });
  }, [usable, draft.channel]);
  useEffect6(() => {
    var _a2;
    if (!data || post) return;
    if (draft.when) return;
    const channelId = draft.channel || ((_a2 = usable[0]) == null ? void 0 : _a2.id);
    if (!channelId) return;
    setDraft((d2) => __spreadProps(__spreadValues({}, d2), {
      when: pickCadenceSlot(data.posts, { channel: channelId, format: d2.format })
    }));
  }, [data, post, draft.when, draft.channel, usable]);
  if (!data) {
    return /* @__PURE__ */ jsxs17("div", { className: `${ui.card} max-w-2xl space-y-3`, "aria-busy": "true", "aria-label": "Loading composer", children: [
      /* @__PURE__ */ jsx18("p", { className: `text-sm ${ui.muted}`, children: "Loading the composer\u2026" }),
      /* @__PURE__ */ jsx18("div", { className: "h-4 w-32 animate-pulse rounded bg-[var(--social-line,#e5e7eb)]" }),
      /* @__PURE__ */ jsx18("div", { className: "h-24 animate-pulse rounded bg-[var(--social-soft,#f1f5f9)]" }),
      /* @__PURE__ */ jsx18("div", { className: "h-9 w-40 animate-pulse rounded-lg bg-[var(--social-line,#e5e7eb)]" })
    ] });
  }
  if (!usable.length) return /* @__PURE__ */ jsx18("div", { className: `${ui.card} text-sm ${ui.muted}`, children: "No channels are available yet." });
  const channel = (_a = usable.find((c) => c.id === draft.channel)) != null ? _a : usable[0];
  const set = (k, v) => setDraft((d2) => __spreadProps(__spreadValues({}, d2), { [k]: v }));
  const imageUrls = draft.images.split("\n").map((s) => s.trim()).filter(Boolean);
  const ready = draft.caption.trim().length > 0 && Boolean(draft.when);
  const canUpload = Boolean(api.uploadPostImage || api.uploadLibraryFile);
  const usage = data.usage;
  const previewKinds = previewKindsForChannel(channel.id);
  const networkIds = channel.id.split("+").filter(Boolean);
  const variants = ((_b = draft.ai) == null ? void 0 : _b.captionVariants) || {};
  const mediaKind = VIDEO_FORMATS.has(draft.format) ? "video" : "image";
  const mediaSpec = mediaSpecFor(data.mediaSpecs, channel.id, draft.format, mediaKind);
  const target = (mode = "auto") => __spreadValues({
    channel: channel.id,
    format: draft.format,
    mode
  }, draft.linkUrl.trim() ? { linkUrl: draft.linkUrl.trim() } : {});
  const credit = ((_c = draft.ai) == null ? void 0 : _c.imageCredit) || null;
  const creditOn = Boolean((_d = draft.ai) == null ? void 0 : _d.addPhotoCredit);
  function attachUrl(url, assetId, extraAi) {
    setDraft((d2) => {
      const lines = d2.images.split("\n").map((s) => s.trim()).filter(Boolean);
      const next = [url, ...lines.filter((u) => u !== url)];
      return __spreadValues(__spreadProps(__spreadValues({}, d2), {
        images: next.join("\n"),
        mediaAssetIds: assetId ? [assetId, ...d2.mediaAssetIds.filter((id) => id !== assetId)] : d2.mediaAssetIds
      }), extraAi ? { ai: __spreadValues(__spreadValues({}, d2.ai || {}), extraAi) } : {});
    });
  }
  async function conformAttached(url, mode = "auto") {
    if (!api.conformImage) return;
    setConforming(true);
    state.setMsg("");
    try {
      const out = await api.conformImage(__spreadProps(__spreadValues({}, target(mode)), { url }));
      setDraft((d2) => __spreadProps(__spreadValues({}, d2), {
        images: d2.images.split("\n").map((s) => s.trim() === url ? out.url : s).join("\n"),
        mediaAssetIds: out.assetId ? [out.assetId, ...d2.mediaAssetIds] : d2.mediaAssetIds
      }));
      setMismatch(null);
      state.setMsg(out.note ? `${out.note} Check the publish preview, then save.` : "The image already matches the spec.");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Conform failed.";
      if (canCropOrPad(err)) setMismatch({ url, message });
      state.setMsg(message, "warn");
    } finally {
      setConforming(false);
    }
  }
  async function attachFile(file, mode = "auto") {
    if (!file || !canUpload) return;
    if (!file.type.startsWith("image/")) {
      state.setMsg("Choose an image file (PNG, JPEG, WebP, or GIF).", "warn");
      return;
    }
    setUploading(true);
    state.setMsg("");
    let note = "";
    try {
      let url = "";
      let assetId;
      if (api.uploadPostImage) {
        const out = await api.uploadPostImage(file, target(mode));
        url = out.url;
        assetId = out.assetId;
        note = out.note || "";
      } else if (api.uploadLibraryFile) {
        await api.uploadLibraryFile(file);
        const lib = api.listLibrary ? await api.listLibrary() : null;
        const match = (lib == null ? void 0 : lib.assets.find((a) => a.name === file.name)) || (lib == null ? void 0 : lib.assets[0]);
        if (!(match == null ? void 0 : match.url)) throw new Error("Upload finished, but no image URL came back. Paste an Image URL instead.");
        url = match.url;
        assetId = match.id;
      }
      if (!url) throw new Error("Upload failed.");
      attachUrl(url, assetId);
      setMismatch(null);
      state.setMsg(`Image added.${note ? ` ${note}` : ""} Check the publish preview, then save.`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Upload failed";
      if (canCropOrPad(err)) setMismatch({ file, message });
      state.setMsg(message, "warn");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }
  function setVariant(network, text) {
    setDraft((d2) => {
      var _a2;
      return __spreadProps(__spreadValues({}, d2), {
        ai: __spreadProps(__spreadValues({}, d2.ai || {}), {
          captionVariants: __spreadProps(__spreadValues({}, ((_a2 = d2.ai) == null ? void 0 : _a2.captionVariants) || {}), { [network]: text })
        })
      });
    });
  }
  function input() {
    return {
      id: draft.id,
      channel: channel.id,
      format: draft.format,
      caption: draft.caption.trim(),
      title: draft.title.trim() || void 0,
      linkUrl: draft.linkUrl.trim() || void 0,
      imageUrls,
      mediaAssetIds: draft.mediaAssetIds.length ? draft.mediaAssetIds : void 0,
      videoUrl: draft.videoUrl.trim() || void 0,
      visibility: draft.visibility,
      scheduledAt: draft.when ? new Date(snapToCadenceSlot(draft.when, void 0, draft.format)).toISOString() : null,
      ai: draft.ai
    };
  }
  async function save() {
    const ok = await run(async () => {
      await api.saveDraft(input());
      return "Draft saved.\nApprove it under Queue.";
    });
    if (ok) {
      setDraft(blank(channel));
      setTopic("");
      onDone == null ? void 0 : onDone();
    }
  }
  async function aiWrite() {
    if (!api.aiWrite || !topic.trim()) return;
    setWriting(true);
    state.setMsg("");
    try {
      const out = await api.aiWrite({ topic: topic.trim(), channel: channel.id });
      setDraft((d2) => {
        var _a2;
        return __spreadProps(__spreadValues({}, d2), {
          caption: out.caption,
          linkUrl: out.linkUrl,
          images: out.imageUrls.join("\n"),
          mediaAssetIds: (_a2 = out.mediaAssetIds) != null ? _a2 : [],
          ai: out.ai
        });
      });
      if (out.warning) state.setMsg(out.warning, "warn");
      else state.setMsg("Post written. Check it, then save.");
    } catch (err) {
      state.setMsg(err instanceof Error ? err.message : "Writing failed", "warn");
    } finally {
      setWriting(false);
    }
  }
  return /* @__PURE__ */ jsxs17("div", { className: "space-y-4", children: [
    data.brandKit ? /* @__PURE__ */ jsxs17("p", { className: `text-xs ${ui.muted}`, children: [
      `Brand kit: ${data.brandKit.brandName}${data.brandKit.title ? ` (${data.brandKit.title})` : ""}.`,
      /* @__PURE__ */ jsx18(Hint, { text: "Copy, colors, and calls to action come from this approved kit.", label: "Brand kit" })
    ] }) : /* @__PURE__ */ jsxs17("p", { className: `text-xs ${ui.muted}`, children: [
      "No approved brand kit yet.",
      " ",
      /* @__PURE__ */ jsx18("a", { href: "/staff/brand", className: "font-semibold underline", children: "Approve one in Brand kit" }),
      " ",
      "before writing with AI."
    ] }),
    api.aiWrite ? /* @__PURE__ */ jsxs17("div", { className: `${ui.card} max-w-2xl space-y-2`, children: [
      /* @__PURE__ */ jsxs17("p", { className: "text-sm font-semibold", children: [
        "Write post and image",
        /* @__PURE__ */ jsx18(
          Hint,
          {
            text: "Writes the hook, body, call to action, image, and hashtags from the approved brand kit.\nThe link goes to the best matching page on the brand site.",
            label: "How AI write works"
          }
        )
      ] }),
      /* @__PURE__ */ jsx18(
        "textarea",
        {
          className: `${ui.input} min-h-16`,
          value: topic,
          onChange: (e) => setTopic(e.target.value),
          placeholder: "Topic, offer, or angle for this post",
          "aria-label": "Topic"
        }
      ),
      directionSlot != null ? directionSlot : null,
      /* @__PURE__ */ jsx18("button", { type: "button", className: ui.primary, disabled: writing || busy || !topic.trim(), onClick: () => void aiWrite(), children: writing ? `Writing post and image\u2026 ${writingSecs}s` : "Write post and image" }),
      !writing && !topic.trim() ? /* @__PURE__ */ jsx18("p", { className: `text-xs ${ui.muted}`, children: "Add a topic above, then write the post and its image from the brand kit." }) : null
    ] }) : null,
    /* @__PURE__ */ jsxs17("div", { className: `${ui.card} max-w-2xl space-y-3`, children: [
      /* @__PURE__ */ jsx18("p", { className: "text-sm font-semibold", children: draft.id ? "Edit draft" : "New post" }),
      /* @__PURE__ */ jsxs17("div", { className: "grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsxs17("label", { className: ui.label, children: [
          /* @__PURE__ */ jsx18("span", { children: "Channel" }),
          /* @__PURE__ */ jsx18(
            "select",
            {
              className: ui.input,
              value: channel.id,
              onChange: (e) => {
                var _a2;
                const next = usable.find((c) => c.id === e.target.value);
                if (!next) return;
                const nextFormat = (_a2 = next.formats[0]) != null ? _a2 : draft.format;
                setDraft((d2) => __spreadProps(__spreadValues({}, d2), {
                  channel: next.id,
                  format: nextFormat,
                  when: pickCadenceSlot(data.posts, {
                    excludeId: d2.id,
                    channel: next.id,
                    format: nextFormat
                  })
                }));
              },
              children: usable.map((c) => /* @__PURE__ */ jsxs17("option", { value: c.id, children: [
                c.label,
                c.byHand ? " (Buffer)" : c.connected ? "" : " (not connected)"
              ] }, c.id))
            }
          )
        ] }),
        /* @__PURE__ */ jsxs17("label", { className: ui.label, children: [
          /* @__PURE__ */ jsx18("span", { children: "Format" }),
          /* @__PURE__ */ jsx18("select", { className: ui.input, value: draft.format, onChange: (e) => set("format", e.target.value), children: channel.formats.map((f) => {
            var _a2;
            return /* @__PURE__ */ jsx18("option", { value: f, children: (_a2 = FORMAT_LABEL[f]) != null ? _a2 : f }, f);
          }) })
        ] })
      ] }),
      channel.needsTitle ? /* @__PURE__ */ jsxs17("label", { className: ui.label, children: [
        /* @__PURE__ */ jsx18("span", { children: "Title" }),
        /* @__PURE__ */ jsx18("input", { className: ui.input, maxLength: 100, value: draft.title, onChange: (e) => set("title", e.target.value) })
      ] }) : null,
      /* @__PURE__ */ jsxs17("label", { className: ui.label, children: [
        /* @__PURE__ */ jsx18("span", { children: "Post text" }),
        /* @__PURE__ */ jsx18("textarea", { className: `${ui.input} min-h-40`, value: draft.caption, onChange: (e) => set("caption", e.target.value) }),
        channel.captionMax ? /* @__PURE__ */ jsxs17("span", { className: `text-[11px] ${ui.muted}`, children: [
          draft.caption.length,
          " of ",
          channel.captionMax,
          " characters"
        ] }) : null
      ] }),
      networkIds.length ? /* @__PURE__ */ jsxs17("div", { className: "space-y-2 rounded-lg border border-[var(--social-line,#e5e7eb)] p-3", children: [
        /* @__PURE__ */ jsx18("p", { className: "text-sm font-semibold", children: "Platform caption variants" }),
        /* @__PURE__ */ jsx18("p", { className: `text-xs ${ui.muted}`, children: "Optional. Leave blank to use the shared post text on that network." }),
        networkIds.map((n) => /* @__PURE__ */ jsxs17("label", { className: ui.label, children: [
          /* @__PURE__ */ jsx18("span", { children: networkLabel(n) }),
          /* @__PURE__ */ jsx18(
            "textarea",
            {
              className: `${ui.input} min-h-20`,
              value: variants[n] || "",
              placeholder: draft.caption || "Uses shared post text",
              onChange: (e) => setVariant(n, e.target.value)
            }
          )
        ] }, n))
      ] }) : null,
      usage && usage.cap > 0 ? /* @__PURE__ */ jsxs17("p", { className: `text-xs font-semibold ${ui.ink}`, children: [
        usage.used,
        " of ",
        usage.cap,
        " posts used this month"
      ] }) : null,
      mediaSpec ? /* @__PURE__ */ jsx18(
        PublishPreview,
        {
          spec: mediaSpec,
          imageUrl: imageUrls[0],
          videoUrl: draft.videoUrl.trim() || void 0,
          caption: variants[channel.id] || draft.caption,
          onConform: api.conformImage && mediaKind === "image" && imageUrls[0] ? () => void conformAttached(imageUrls[0]) : void 0,
          conformBusy: conforming
        }
      ) : null,
      /* @__PURE__ */ jsxs17("div", { className: "grid gap-3 sm:grid-cols-2", children: [
        previewKinds.includes("linkedin") ? /* @__PURE__ */ jsx18(NativePreview, { label: "LinkedIn desktop", body: variants.linkedin || draft.caption, aspect: "wide", image: imageUrls[0] }) : null,
        previewKinds.includes("facebook") ? /* @__PURE__ */ jsx18(
          NativePreview,
          {
            label: "Facebook mobile",
            body: variants.meta || variants.facebook || draft.caption,
            aspect: "phone",
            image: imageUrls[0]
          }
        ) : null,
        previewKinds.includes("instagram") ? /* @__PURE__ */ jsx18(
          NativePreview,
          {
            label: "Instagram square",
            body: variants.instagram || draft.caption,
            aspect: "square",
            image: imageUrls[0]
          }
        ) : null,
        previewKinds.includes("youtube") ? /* @__PURE__ */ jsx18(
          NativePreview,
          {
            label: "YouTube Shorts",
            body: variants.youtube || draft.caption,
            aspect: "shorts",
            image: imageUrls[0]
          }
        ) : null,
        previewKinds.includes("generic") ? /* @__PURE__ */ jsx18(
          NativePreview,
          {
            label: `${channel.label} preview`,
            body: draft.caption,
            aspect: "square",
            image: imageUrls[0]
          }
        ) : null
      ] }),
      /* @__PURE__ */ jsxs17("label", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ jsx18(
          "input",
          {
            type: "checkbox",
            checked: Boolean((_e = draft.ai) == null ? void 0 : _e.ceoGates),
            onChange: (e) => setDraft((d2) => __spreadProps(__spreadValues({}, d2), {
              ai: __spreadProps(__spreadValues({}, d2.ai || {}), { ceoGates: e.target.checked })
            }))
          }
        ),
        /* @__PURE__ */ jsx18("span", { children: "Needs admin approval before scheduling" })
      ] }),
      /* @__PURE__ */ jsxs17("label", { className: ui.label, children: [
        /* @__PURE__ */ jsx18("span", { children: "Link" }),
        /* @__PURE__ */ jsxs17("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsx18("input", { className: ui.input, value: draft.linkUrl, onChange: (e) => set("linkUrl", e.target.value), placeholder: "https://" }),
          api.withUtm ? /* @__PURE__ */ jsx18(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: !draft.linkUrl.trim(),
              onClick: () => {
                const url = draft.linkUrl.trim();
                Promise.resolve().then(() => api.withUtm(url, channel.id)).then((tagged) => set("linkUrl", tagged)).catch(() => state.setMsg("That link is not a valid URL.", "warn"));
              },
              children: "Add UTM"
            }
          ) : null
        ] })
      ] }),
      /* @__PURE__ */ jsxs17("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx18("p", { className: `text-xs font-semibold ${ui.ink}`, children: "Image" }),
        canUpload ? /* @__PURE__ */ jsxs17(
          "div",
          {
            className: `rounded-lg border border-dashed p-3 ${dragOver ? "border-[var(--social-accent)] bg-[var(--social-soft,#f8fafc)]" : "border-[var(--social-line,#e5e7eb)]"}`,
            onDragOver: (e) => {
              e.preventDefault();
              setDragOver(true);
            },
            onDragLeave: () => setDragOver(false),
            onDrop: (e) => {
              var _a2;
              e.preventDefault();
              setDragOver(false);
              void attachFile((_a2 = e.dataTransfer.files) == null ? void 0 : _a2[0]);
            },
            children: [
              /* @__PURE__ */ jsx18(
                "input",
                {
                  ref: fileRef,
                  type: "file",
                  accept: "image/png,image/jpeg,image/webp,image/gif",
                  className: "sr-only",
                  "aria-label": "Add image file",
                  onChange: (e) => {
                    var _a2;
                    return void attachFile((_a2 = e.target.files) == null ? void 0 : _a2[0]);
                  }
                }
              ),
              /* @__PURE__ */ jsxs17("div", { className: "flex flex-wrap items-center gap-2", children: [
                /* @__PURE__ */ jsx18(
                  "button",
                  {
                    type: "button",
                    className: ui.primary,
                    disabled: busy || uploading,
                    onClick: () => {
                      var _a2;
                      return (_a2 = fileRef.current) == null ? void 0 : _a2.click();
                    },
                    children: uploading ? "Uploading\u2026" : "Add image"
                  }
                ),
                /* @__PURE__ */ jsx18("span", { className: `text-[11px] ${ui.muted}`, children: "Or drop a PNG or JPEG here" })
              ] }),
              imageUrls[0] ? /* @__PURE__ */ jsxs17("div", { className: "mt-3 flex flex-wrap items-start gap-3", children: [
                /* @__PURE__ */ jsx18(
                  "img",
                  {
                    src: imageUrls[0],
                    alt: "Post image preview",
                    className: "h-28 w-28 rounded-md border border-[var(--social-line,#e5e7eb)] object-cover"
                  }
                ),
                /* @__PURE__ */ jsx18(
                  "button",
                  {
                    type: "button",
                    className: ui.secondary,
                    disabled: busy || uploading,
                    onClick: () => {
                      setMismatch(null);
                      setDraft((d2) => {
                        if (!d2.ai) return __spreadProps(__spreadValues({}, d2), { images: "", mediaAssetIds: [] });
                        const rest = __spreadValues({}, d2.ai);
                        delete rest.imageCredit;
                        delete rest.addPhotoCredit;
                        return __spreadProps(__spreadValues({}, d2), { images: "", mediaAssetIds: [], ai: rest });
                      });
                    },
                    children: "Remove image"
                  }
                )
              ] }) : null
            ]
          }
        ) : /* @__PURE__ */ jsx18("p", { className: `text-xs ${ui.muted}`, children: "Image upload is not connected for this workspace yet. Paste Image URLs below." }),
        mismatch ? /* @__PURE__ */ jsxs17("div", { className: "flex flex-wrap items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 p-2 text-xs text-amber-900", children: [
          /* @__PURE__ */ jsx18("span", { className: "basis-full", children: mismatch.message }),
          ["crop", "pad"].map((mode) => /* @__PURE__ */ jsx18(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy || uploading || conforming,
              onClick: () => mismatch.file ? void attachFile(mismatch.file, mode) : mismatch.url ? void conformAttached(mismatch.url, mode) : void 0,
              children: mode === "crop" ? "Crop to fill" : "Pad to fit"
            },
            mode
          )),
          /* @__PURE__ */ jsx18("button", { type: "button", className: ui.secondary, onClick: () => setMismatch(null), children: "Dismiss" })
        ] }) : null,
        api.findImage && mediaKind === "image" ? /* @__PURE__ */ jsx18(
          FindImage,
          {
            api: api.findImage,
            channel: channel.id,
            format: draft.format,
            caption: draft.caption,
            disabled: busy || uploading,
            onPicked: (pick) => {
              attachUrl(pick.url, pick.assetId, { imageCredit: pick.credit, addPhotoCredit: false });
              setMismatch(null);
            }
          }
        ) : null,
        api.addCaption && mediaKind === "image" && imageUrls[0] ? /* @__PURE__ */ jsx18(
          AddCaption,
          {
            addCaption: api.addCaption,
            imageUrl: imageUrls[0],
            channel: channel.id,
            format: draft.format,
            suggested: suggestedCaption(null, draft.caption.split("\n").find((l) => l.trim()) || ""),
            disabled: busy || uploading,
            onSaved: (out) => {
              setDraft((d2) => {
                const lines = d2.images.split("\n").map((x) => x.trim()).filter(Boolean);
                const next = lines.map((u) => u === out.originalUrl ? out.url : u);
                return __spreadProps(__spreadValues({}, d2), {
                  images: next.join("\n"),
                  ai: __spreadProps(__spreadValues({}, d2.ai || {}), { imageOverlay: { text: out.overlayText, url: out.url }, imageOriginalUrl: out.originalUrl })
                });
              });
              state.setMsg("Caption added. The original image is kept.");
            },
            onError: (m) => state.setMsg(m, "warn")
          }
        ) : null,
        credit ? /* @__PURE__ */ jsxs17("div", { className: `space-y-1 text-xs ${ui.muted}`, children: [
          /* @__PURE__ */ jsxs17("p", { children: [
            "Photo:",
            " ",
            /* @__PURE__ */ jsx18("a", { className: "underline", href: credit.profileUrl || credit.photoUrl, target: "_blank", rel: "noreferrer", children: credit.photographer }),
            " ",
            "on",
            " ",
            /* @__PURE__ */ jsx18("a", { className: "underline", href: credit.photoUrl, target: "_blank", rel: "noreferrer", children: "Unsplash" }),
            ". Saved with the post."
          ] }),
          /* @__PURE__ */ jsxs17("label", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx18(
              "input",
              {
                type: "checkbox",
                checked: creditOn,
                onChange: (e) => setDraft((d2) => __spreadProps(__spreadValues({}, d2), {
                  caption: captionWithCredit(d2.caption, credit, e.target.checked),
                  ai: __spreadProps(__spreadValues({}, d2.ai || {}), { addPhotoCredit: e.target.checked })
                }))
              }
            ),
            /* @__PURE__ */ jsx18("span", { children: "Add photo credit to the caption" })
          ] })
        ] }) : null,
        /* @__PURE__ */ jsx18(
          "button",
          {
            type: "button",
            className: `text-xs font-semibold underline ${ui.muted}`,
            onClick: () => setShowUrlField((v) => !v),
            children: showUrlField ? "Hide Image URLs" : "Image URLs (optional)"
          }
        ),
        showUrlField || !canUpload ? /* @__PURE__ */ jsxs17("label", { className: ui.label, children: [
          /* @__PURE__ */ jsx18("span", { children: "Image URLs, one per line" }),
          /* @__PURE__ */ jsx18(
            "textarea",
            {
              className: `${ui.input} min-h-16`,
              value: draft.images,
              onChange: (e) => setDraft((d2) => __spreadProps(__spreadValues({}, d2), { images: e.target.value, mediaAssetIds: [] }))
            }
          )
        ] }) : null
      ] }),
      /* @__PURE__ */ jsxs17("label", { className: ui.label, children: [
        /* @__PURE__ */ jsx18("span", { children: "Video URL" }),
        /* @__PURE__ */ jsx18("input", { className: ui.input, value: draft.videoUrl, onChange: (e) => set("videoUrl", e.target.value), placeholder: "https://" }),
        channel.id === "youtube" || channel.id.includes("youtube") ? /* @__PURE__ */ jsx18("span", { className: `text-[11px] ${ui.muted}`, children: "Paste a public video link, then approve to post to YouTube." }) : null
      ] }),
      /* @__PURE__ */ jsxs17("div", { className: "grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsx18(
          CadenceSlotPicker,
          {
            value: draft.when,
            onChange: (when3) => set("when", when3),
            posts: data.posts,
            channel: channel.id,
            excludeId: draft.id,
            format: draft.format
          }
        ),
        channel.supportsPrivate ? /* @__PURE__ */ jsxs17("label", { className: ui.label, children: [
          /* @__PURE__ */ jsxs17("span", { children: [
            "Visibility",
            /* @__PURE__ */ jsx18(
              Hint,
              {
                text: "Private test posts only to people who can already see unpublished content on that network (for example LinkedIn test visibility).\\nUse Public for the normal customer audience.",
                label: "Private test"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs17(
            "select",
            {
              className: ui.input,
              value: draft.visibility,
              onChange: (e) => set("visibility", e.target.value === "private" ? "private" : "public"),
              children: [
                /* @__PURE__ */ jsx18("option", { value: "public", children: "Public" }),
                /* @__PURE__ */ jsx18("option", { value: "private", children: "Private test" })
              ]
            }
          )
        ] }) : null
      ] }),
      /* @__PURE__ */ jsx18(PostVisual, { imageUrls, ai: draft.ai }),
      /* @__PURE__ */ jsxs17("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsx18("button", { type: "button", className: ui.primary, disabled: busy || !ready, onClick: () => void save(), children: "Save draft" }),
        draft.id || draft.caption ? /* @__PURE__ */ jsx18(
          "button",
          {
            type: "button",
            className: ui.secondary,
            disabled: busy,
            onClick: () => {
              var _a2;
              return setDraft(__spreadProps(__spreadValues({}, blank(channel)), {
                when: pickCadenceSlot(data.posts, {
                  channel: channel.id,
                  format: (_a2 = channel.formats[0]) != null ? _a2 : "feed"
                })
              }));
            },
            children: "Start over"
          }
        ) : null
      ] })
    ] })
  ] });
}
function NativePreview({
  label,
  body,
  aspect,
  image
}) {
  const frame = aspect === "wide" ? "aspect-[16/9]" : aspect === "phone" ? "aspect-[9/16] max-w-[180px]" : aspect === "shorts" ? "aspect-[9/16] max-w-[160px]" : "aspect-square";
  return /* @__PURE__ */ jsxs17("div", { className: "rounded-lg border border-[var(--social-line,#e5e7eb)] bg-[var(--social-soft,#f8fafc)] p-2", children: [
    /* @__PURE__ */ jsx18("p", { className: `mb-1 text-[11px] font-semibold uppercase tracking-wide ${ui.muted}`, children: label }),
    /* @__PURE__ */ jsxs17("div", { className: `${frame} overflow-hidden rounded-md bg-white`, children: [
      image ? (
        // eslint-disable-next-line @next/next/no-img-element
        /* @__PURE__ */ jsx18("img", { src: image, alt: "", className: "h-1/2 w-full object-cover" })
      ) : /* @__PURE__ */ jsx18("div", { className: "flex h-1/2 items-center justify-center bg-slate-100 text-[10px] text-slate-400", children: "Media" }),
      /* @__PURE__ */ jsx18("p", { className: "line-clamp-4 p-2 text-[11px] text-[var(--social-ink,#0f172a)] whitespace-pre-wrap", children: body.trim() || "Post text preview" })
    ] })
  ] });
}

// src/calendar.tsx
import { useMemo as useMemo6, useState as useState15 } from "react";
import { jsx as jsx19, jsxs as jsxs18 } from "react/jsx-runtime";
var WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function addDays(d2, n) {
  const out = new Date(d2);
  out.setDate(out.getDate() + n);
  return out;
}
function startOfWeekMonday(d2) {
  const day = startOfLocalDay(d2);
  const wd = day.getDay() || 7;
  return addDays(day, 1 - wd);
}
function monthLabel(d2) {
  return d2.toLocaleDateString([], { month: "long", year: "numeric" });
}
function weekLabel(start) {
  const end = addDays(start, 6);
  const a = start.toLocaleDateString([], { month: "short", day: "numeric" });
  const b = end.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
  return `${a} to ${b}`;
}
function monthCells(cursor) {
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const gridStart = startOfWeekMonday(first);
  return Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));
}
function weekCells(cursor) {
  const start = startOfWeekMonday(cursor);
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}
function postsForDay(posts, day) {
  const key = localDayKey(day);
  return posts.filter((p) => postCalendarDayKey(p) === key).sort((a, b) => {
    const ta = new Date(postCalendarIso(a) || 0).getTime();
    const tb = new Date(postCalendarIso(b) || 0).getTime();
    return ta - tb;
  });
}
function SocialCalendar({
  state,
  onEditAll
}) {
  var _a, _b;
  const { data } = state;
  const [mode, setMode] = useState15("month");
  const [cursor, setCursor] = useState15(() => startOfLocalDay(/* @__PURE__ */ new Date()));
  const [inspectId, setInspectId] = useState15(null);
  const calendarPosts = useMemo6(() => {
    if (!data) return [];
    return data.posts.filter((p) => {
      if (!postCalendarIso(p)) return false;
      return p.status === "draft" || p.status === "scheduled" || p.status === "publishing" || p.status === "published" || p.status === "failed";
    });
  }, [data]);
  const cells = mode === "month" ? monthCells(cursor) : weekCells(cursor);
  const inspect = inspectId ? (_a = data == null ? void 0 : data.posts.find((p) => p.id === inspectId)) != null ? _a : null : null;
  const inMonth = (d2) => d2.getMonth() === cursor.getMonth() && d2.getFullYear() === cursor.getFullYear();
  const todayKey = localDayKey(/* @__PURE__ */ new Date());
  function shift(dir) {
    if (mode === "month") {
      setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + dir, 1));
    } else {
      setCursor(addDays(cursor, dir * 7));
    }
  }
  if (!data) return /* @__PURE__ */ jsx19("p", { className: `text-sm ${ui.muted}`, children: "Loading the calendar\u2026" });
  return /* @__PURE__ */ jsxs18("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxs18("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxs18("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsx19("button", { type: "button", className: ui.secondary, onClick: () => shift(-1), "aria-label": "Previous", children: "Prev" }),
        /* @__PURE__ */ jsx19("button", { type: "button", className: ui.secondary, onClick: () => setCursor(startOfLocalDay(/* @__PURE__ */ new Date())), children: "Today" }),
        /* @__PURE__ */ jsx19("button", { type: "button", className: ui.secondary, onClick: () => shift(1), "aria-label": "Next", children: "Next" }),
        /* @__PURE__ */ jsx19("h2", { className: `text-sm font-semibold ${ui.ink}`, children: mode === "month" ? monthLabel(cursor) : weekLabel(startOfWeekMonday(cursor)) })
      ] }),
      /* @__PURE__ */ jsxs18("div", { className: "flex gap-1", role: "group", "aria-label": "Calendar range", children: [
        /* @__PURE__ */ jsx19(
          "button",
          {
            type: "button",
            className: mode === "month" ? ui.pillOn : ui.pillOff,
            "aria-pressed": mode === "month",
            onClick: () => setMode("month"),
            children: "Month"
          }
        ),
        /* @__PURE__ */ jsx19(
          "button",
          {
            type: "button",
            className: mode === "week" ? ui.pillOn : ui.pillOff,
            "aria-pressed": mode === "week",
            onClick: () => setMode("week"),
            children: "Week"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs18("p", { className: `text-xs ${ui.muted}`, children: [
      "Click a post to inspect, edit, reschedule, or cancel.",
      /* @__PURE__ */ jsx19(
        Hint,
        {
          text: [
            ...cadenceSummaryLines((_b = state.data) == null ? void 0 : _b.cadence, (id) => {
              var _a2, _b2, _c;
              return (_c = (_b2 = (_a2 = state.data) == null ? void 0 : _a2.channels.find((c) => c.id === id)) == null ? void 0 : _b2.label) != null ? _c : id;
            }),
            "Days with no post on the plan are open slots."
          ].join("\n"),
          label: "Cadence"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs18(
      "div",
      {
        className: `grid gap-px overflow-hidden rounded-xl border border-[var(--social-line,#e5e7eb)] bg-[var(--social-line,#e5e7eb)] ${mode === "month" ? "grid-cols-7" : "grid-cols-7"}`,
        children: [
          WEEKDAYS.map((d2) => /* @__PURE__ */ jsx19(
            "div",
            {
              className: "bg-[var(--social-soft,#f3f4f6)] px-2 py-1 text-center text-[11px] font-semibold text-[var(--social-muted,#5a6070)]",
              children: d2
            },
            d2
          )),
          cells.map((day) => {
            const key = localDayKey(day);
            const dayPosts = postsForDay(calendarPosts, day);
            const muted = mode === "month" && !inMonth(day);
            const cadenceDay = SOCIAL_POSTING_WEEKDAYS.includes(isoWeekday(day));
            const openHint = cadenceDay && dayPosts.length === 0 && day.getTime() >= startOfLocalDay(/* @__PURE__ */ new Date()).getTime();
            return /* @__PURE__ */ jsxs18(
              "div",
              {
                className: `min-h-[7rem] bg-white p-1.5 ${muted ? "opacity-45" : ""} ${key === todayKey ? "ring-1 ring-inset ring-[var(--social-accent,#0f172a)]" : ""} ${cadenceDay && !muted ? "bg-[var(--social-soft,#f8fafc)]" : ""}`,
                children: [
                  /* @__PURE__ */ jsxs18("p", { className: `mb-1 text-[11px] font-semibold ${ui.ink}`, children: [
                    day.getDate(),
                    cadenceDay ? /* @__PURE__ */ jsx19("span", { className: `ml-1 font-normal ${ui.muted}`, children: "cadence" }) : null
                  ] }),
                  /* @__PURE__ */ jsxs18("ul", { className: "space-y-1", children: [
                    dayPosts.map((p) => {
                      var _a2;
                      const time = formatChipTime(postCalendarIso(p));
                      return /* @__PURE__ */ jsx19("li", { children: /* @__PURE__ */ jsxs18(
                        "button",
                        {
                          type: "button",
                          onClick: () => setInspectId(p.id),
                          className: `flex w-full items-center gap-1 rounded border px-1 py-0.5 text-left text-[10px] font-semibold leading-tight ${channelChipClass(p.channel)}`,
                          title: `${channelAbbrev(p.channel)} ${time} \xB7 ${p.status}`,
                          children: [
                            /* @__PURE__ */ jsx19("span", { className: "shrink-0", children: channelAbbrev(p.channel) }),
                            time ? /* @__PURE__ */ jsx19("span", { className: "truncate opacity-90", children: time }) : null,
                            /* @__PURE__ */ jsx19(
                              "span",
                              {
                                className: `ml-auto shrink-0 rounded px-1 text-[9px] font-semibold ${(_a2 = STATUS_STYLE[p.status]) != null ? _a2 : ""}`,
                                children: p.status === "publishing" ? "\u2026" : p.status.slice(0, 1).toUpperCase()
                              }
                            )
                          ]
                        }
                      ) }, p.id);
                    }),
                    openHint ? /* @__PURE__ */ jsx19("li", { className: `text-[10px] ${ui.muted}`, children: "open slot" }) : null
                  ] })
                ]
              },
              key
            );
          })
        ]
      }
    ),
    !calendarPosts.length ? /* @__PURE__ */ jsx19("p", { className: `text-sm ${ui.muted}`, children: "Nothing on the calendar yet. Fill from the brand kit on Queue, or Write a post." }) : null,
    /* @__PURE__ */ jsx19(
      PostInspectDrawer,
      {
        post: inspect,
        state,
        open: Boolean(inspect),
        onClose: () => setInspectId(null),
        onEditAll
      }
    )
  ] });
}

// src/desk.tsx
import { useEffect as useEffect11, useState as useState20 } from "react";

// src/accounts.tsx
import { useCallback as useCallback2, useEffect as useEffect8, useState as useState17 } from "react";

// src/buffer-panel.tsx
import { useEffect as useEffect7, useMemo as useMemo7, useState as useState16 } from "react";

// src/buffer-logins.ts
var BUFFER_LOGIN_PLANS = [
  {
    owner: "businessrocket",
    label: "Business Rocket Buffer",
    channels: [
      { label: "BR TikTok", workspaceId: "businessrocket", channel: "tiktok" },
      { label: "BR GBP", workspaceId: "businessrocket", channel: "google_business" },
      { label: "CFJC GBP", workspaceId: "cfjc", channel: "google_business" }
    ]
  },
  {
    owner: "pavilion",
    label: "Pavilion Buffer",
    channels: [
      { label: "Pavilion TikTok", workspaceId: "pavilion", channel: "tiktok" },
      { label: "Pavilion GBP", workspaceId: "pavilion", channel: "google_business" }
    ]
  },
  {
    owner: "auraflux",
    label: "AuraFlux Buffer",
    channels: [
      { label: "AuraFlux GBP", workspaceId: "auraflux", channel: "google_business" },
      { label: "AuraFlux TikTok", workspaceId: "auraflux", channel: "tiktok" }
    ]
  },
  {
    // PLAT-612: RCG has its own Buffer login (BUFFER_API_KEY_RCG); it no longer rides Pavilion's.
    owner: "rcg",
    label: "RCG Buffer",
    channels: [
      { label: "RCG TikTok", workspaceId: "rob-referrals", channel: "tiktok" },
      { label: "RCG Facebook", workspaceId: "rob-referrals", channel: "facebook" },
      { label: "RCG Instagram", workspaceId: "rob-referrals", channel: "instagram" }
    ]
  }
];
function bufferLoginLabel(owner) {
  var _a;
  return ((_a = BUFFER_LOGIN_PLANS.find((plan) => plan.owner === owner)) == null ? void 0 : _a.label) || owner;
}
function isBufferManagedChannel(channel) {
  return channel === "tiktok" || channel === "google_business";
}
function visibleBufferLoginPlans(owners) {
  if (!owners || owners.length === 0) return BUFFER_LOGIN_PLANS;
  const want = new Set(owners);
  const filtered = BUFFER_LOGIN_PLANS.filter((plan) => want.has(plan.owner));
  return filtered.length ? filtered : BUFFER_LOGIN_PLANS;
}
var BUFFER_ID_RE = /\b[0-9a-f]{24}\b/gi;
function extractBufferIds(raw) {
  const seen = /* @__PURE__ */ new Set();
  const ids = [];
  const re = new RegExp(BUFFER_ID_RE.source, "gi");
  let match;
  while (match = re.exec(raw)) {
    const id = match[0].toLowerCase();
    if (seen.has(id)) continue;
    seen.add(id);
    ids.push(id);
  }
  return ids;
}
function parseBufferChannelIds(raw, expectedCount, organizationId = "") {
  const org = organizationId.trim().toLowerCase();
  let hex = extractBufferIds(raw);
  if (org && hex.includes(org) && hex.length === expectedCount + 1) {
    hex = hex.filter((id) => id !== org);
  }
  if (hex.length === expectedCount) return { ok: true, ids: hex };
  if (hex.length > 0) {
    return {
      ok: false,
      error: `Found ${hex.length} Buffer id${hex.length === 1 ? "" : "s"}, but this login needs ${expectedCount} channel id${expectedCount === 1 ? "" : "s"} in the order shown. Paste only the channel ids (not the organization id).`
    };
  }
  const tokens = raw.split(/[,\s]+/).map((part) => part.trim()).filter(Boolean);
  if (tokens.length === expectedCount) return { ok: true, ids: tokens };
  return { ok: false, error: "Enter one Buffer channel id per mapped channel, in the order shown." };
}
function planBufferSaveChannels(owner, rawIds, organizationId = "") {
  const login = BUFFER_LOGIN_PLANS.find((row) => row.owner === owner);
  if (!login) return { ok: false, error: "Unknown Buffer login." };
  const parsed = parseBufferChannelIds(rawIds, login.channels.length, organizationId);
  if (!parsed.ok) return parsed;
  return {
    ok: true,
    channels: login.channels.map((row, index) => ({
      workspaceId: row.workspaceId,
      channel: row.channel,
      bufferChannelId: parsed.ids[index]
    }))
  };
}
function normalizeStaffWorkspace(workspaceId) {
  const id = workspaceId.trim().toLowerCase();
  if (id === "br" || id === "businessrocket" || id === "business-rocket") return "businessrocket";
  if (id === "op" || id === "onpavilion") return "pavilion";
  if (id === "af") return "auraflux";
  if (id === "rcg" || id === "robreferrals" || id === "rob_referrals") return "rob-referrals";
  return id;
}
function bufferAccountRowStatus(map, workspaceId, channel) {
  if (!(map == null ? void 0 : map.logins.length)) return { keyStored: false, mapped: false, connected: false };
  const ws = normalizeStaffWorkspace(workspaceId);
  let keyStored = false;
  let mapped = false;
  let keySource;
  let lastOkAt;
  for (const login of map.logins) {
    const rows = login.channels.filter((row) => {
      if (row.channel !== channel) return false;
      return !ws || normalizeStaffWorkspace(row.workspaceId) === ws;
    });
    if (!rows.length) continue;
    if (login.keyStored) {
      keyStored = true;
      if (login.keySource === "db") keySource = "db";
      else if (login.keySource === "env" && keySource !== "db") keySource = "env";
    }
    if (rows.some((row) => Boolean(row.bufferChannelId))) mapped = true;
    if (login.lastOkAt && (!lastOkAt || login.lastOkAt > lastOkAt)) lastOkAt = login.lastOkAt;
  }
  return __spreadValues(__spreadValues({
    keyStored,
    mapped,
    connected: keyStored && mapped
  }, keySource ? { keySource } : {}), lastOkAt ? { lastOkAt } : {});
}
function bufferAccountRowLabel(status) {
  if (status.connected) return status.keySource === "env" ? "Sending through Buffer (key from environment)" : "Sending through Buffer";
  if (status.keyStored) return "Buffer key stored, channel not linked";
  return null;
}
function bufferLoginKeyPhrase(login) {
  if (login.keySource === "env") return "from environment";
  if (login.keyStored) return "stored";
  return "NOT stored";
}

// src/buffer-panel.tsx
import { Fragment as Fragment6, jsx as jsx20, jsxs as jsxs19 } from "react/jsx-runtime";
function BufferConnectionPanel({
  api,
  busy,
  map,
  onMapChange
}) {
  const [owner, setOwner] = useState16("businessrocket");
  const [organizationId, setOrganizationId] = useState16("");
  const [channelIds, setChannelIds] = useState16("");
  const [apiKey, setApiKey] = useState16("");
  const [note, setNote] = useState16("");
  const [isError, setIsError] = useState16(false);
  const setMap = onMapChange;
  const logins = useMemo7(
    () => visibleBufferLoginPlans(map == null ? void 0 : map.logins.map((row) => row.owner)),
    [map]
  );
  useEffect7(() => {
    var _a;
    if (!logins.some((row) => row.owner === owner)) setOwner(((_a = logins[0]) == null ? void 0 : _a.owner) || "businessrocket");
  }, [logins, owner]);
  useEffect7(() => {
    const login = map == null ? void 0 : map.logins.find((row) => row.owner === owner);
    if (!login) return;
    setOrganizationId((prev) => prev.trim() ? prev : login.organizationId || "");
    setChannelIds((prev) => {
      var _a;
      if (prev.trim()) return prev;
      const expected = (_a = logins.find((row) => row.owner === owner)) == null ? void 0 : _a.channels.length;
      const ids = login.channels.map((row) => row.bufferChannelId).filter(Boolean);
      return expected && ids.length === expected ? ids.join(", ") : prev;
    });
  }, [map, owner, logins]);
  if (!api.saveBufferConnection && !api.bufferMap) return null;
  const canSave = Boolean(api.saveBufferConnection);
  async function save() {
    if (!api.saveBufferConnection) {
      setIsError(true);
      setNote("This Staff cannot save the Buffer key.");
      return;
    }
    const org = organizationId.trim();
    const planned = planBufferSaveChannels(owner, channelIds, org);
    if (!planned.ok) {
      setIsError(true);
      setNote(planned.error);
      return;
    }
    setChannelIds(planned.channels.map((row) => row.bufferChannelId).join(", "));
    const secret = apiKey.trim();
    if (!secret) {
      setIsError(true);
      setNote("Paste the Buffer API key and click Save on server again.");
      return;
    }
    setApiKey("");
    const channels = planned.channels;
    try {
      const result = await api.saveBufferConnection({ owner, organizationId: org, apiKey: secret, channels });
      setIsError(!result.connected);
      setNote(result.connected ? result.note : result.note || "Buffer connection was not saved.");
      if (api.bufferMap) setMap(await api.bufferMap());
    } catch (err) {
      const message = err instanceof Error ? err.message : "Buffer connection was not saved.";
      setIsError(true);
      setNote(
        `${secret ? message.split(secret).join("[redacted]") : message} The key was not saved. Paste it again and retry.`
      );
    }
  }
  return /* @__PURE__ */ jsxs19("div", { className: ui.card, id: "buffer-connection", children: [
    /* @__PURE__ */ jsx20("p", { className: "text-sm font-semibold", children: "Buffer connection" }),
    /* @__PURE__ */ jsx20("p", { className: `mt-1 whitespace-pre-line text-xs ${ui.muted}`, children: canSave ? `Approved posts go to Buffer for every connected channel. Disconnect stops sending.
The key stays on the server. This screen does not show it again. CFJC uses the Business Rocket login and cannot save the key.` : "Status only. The key stays on the server and is never shown here." }),
    /* @__PURE__ */ jsxs19("div", { className: "mt-3 max-w-xl space-y-2", children: [
      canSave ? /* @__PURE__ */ jsxs19(Fragment6, { children: [
        /* @__PURE__ */ jsxs19("label", { className: "block text-xs font-semibold", children: [
          "Login",
          /* @__PURE__ */ jsx20("select", { className: `${ui.input} mt-1`, value: owner, onChange: (e) => setOwner(e.target.value), children: logins.map((row) => /* @__PURE__ */ jsxs19("option", { value: row.owner, children: [
            row.label,
            ": ",
            row.channels.map((c) => c.label).join(", ")
          ] }, row.owner)) })
        ] }),
        /* @__PURE__ */ jsx20(
          "input",
          {
            className: ui.input,
            value: organizationId,
            onChange: (e) => setOrganizationId(e.target.value),
            placeholder: "Buffer organization id",
            "aria-label": "Buffer organization id",
            autoComplete: "off"
          }
        ),
        /* @__PURE__ */ jsx20(
          "input",
          {
            className: ui.input,
            value: channelIds,
            onChange: (e) => setChannelIds(e.target.value),
            placeholder: "Channel ids in the order shown, or paste Buffer API output",
            "aria-label": "Buffer channel ids",
            autoComplete: "off"
          }
        ),
        /* @__PURE__ */ jsx20(
          "input",
          {
            className: ui.input,
            type: "password",
            value: apiKey,
            onChange: (e) => setApiKey(e.target.value),
            placeholder: "API key",
            "aria-label": "Buffer API key",
            autoComplete: "off"
          }
        ),
        /* @__PURE__ */ jsx20("button", { type: "button", className: ui.primary, disabled: busy || !apiKey.trim() || !organizationId.trim(), onClick: () => void save(), children: "Save on server" })
      ] }) : null,
      api.syncBufferMap ? /* @__PURE__ */ jsx20(
        "button",
        {
          type: "button",
          className: ui.secondary,
          disabled: busy,
          onClick: () => void (async () => {
            try {
              const result = await api.syncBufferMap();
              setIsError(false);
              setNote(result.note);
              if (api.bufferMap) setMap(await api.bufferMap());
            } catch (err) {
              setIsError(true);
              setNote(err instanceof Error ? err.message : "Buffer map was not refreshed.");
            }
          })(),
          children: "Refresh map from Buffer"
        }
      ) : null,
      map ? /* @__PURE__ */ jsxs19("ul", { className: "space-y-1 text-xs", children: [
        map.logins.flatMap((login) => [
          /* @__PURE__ */ jsxs19("li", { className: "font-medium", children: [
            `${bufferLoginLabel(login.owner)}: key ${bufferLoginKeyPhrase(login)}. Last good Buffer call: ${login.lastOkAt || "never"}.`,
            (login.warnings || []).map((w) => /* @__PURE__ */ jsx20("span", { className: "block text-red-700", children: w }, w))
          ] }, `${login.owner}:status`),
          ...login.channels.map((row) => /* @__PURE__ */ jsx20("li", { children: `${row.label}: ${row.bufferChannelId ? `linked (${row.bufferChannelId}), ${row.cutover ? "sending" : "not sending through Buffer"}` : "not linked"}.` }, `${row.workspaceId}:${row.channel}`))
        ]),
        map.logins.flatMap((login) => login.blockers.map((line) => /* @__PURE__ */ jsx20("li", { children: line }, `${login.owner}:${line}`)))
      ] }) : null,
      note ? /* @__PURE__ */ jsx20("p", { className: isError ? `${ui.error} mt-2` : "whitespace-pre-line text-xs", role: isError ? "alert" : void 0, children: note }) : null
    ] })
  ] });
}

// src/accounts.tsx
import { Fragment as Fragment7, jsx as jsx21, jsxs as jsxs20 } from "react/jsx-runtime";
function rowNote(row) {
  if (row.applicable === false) return row.note || "Not applicable.";
  if (row.byHand) return row.note || "Buffer.";
  if (row.bufferOwned) return row.note || "Publishes through Buffer. Manage it in the Buffer connection below.";
  if (row.account) {
    const who = row.account.connectedBy || "Staff";
    return `${row.account.label}. Connected by ${who}.${row.note ? ` ${row.note}` : ""}`;
  }
  if (row.note) return row.note;
  if (!row.available) return "Not available yet. Waiting on platform approval.";
  if (!row.canConnect) {
    return "Connecting this channel is not turned on yet. It stays off until it is connected or moved to Buffer.";
  }
  return "Not connected.";
}
function canReconnect(row) {
  if (row.applicable === false || row.byHand) return false;
  if (row.account) return true;
  return Boolean(row.available && row.canConnect);
}
function formatWhen2(iso) {
  if (!iso) return "";
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return "";
  try {
    return new Date(t).toLocaleString(void 0, {
      dateStyle: "medium",
      timeStyle: "short"
    });
  } catch (e) {
    return iso;
  }
}
function healthBadgeClass(tone) {
  if (tone === "ok") return "bg-emerald-50 text-emerald-900 border-emerald-200";
  if (tone === "warn") return "bg-amber-50 text-amber-950 border-amber-200";
  return "bg-red-50 text-red-900 border-red-200";
}
function channelIsRefreshable(channel) {
  return channel === "youtube" || channel === "tiktok" || channel === "linkedin" || channel === "google_business";
}
function healthLabel(row) {
  if (!row.account) return null;
  if (row.account.healthLabel) return row.account.healthLabel;
  const h = row.account.health;
  const refreshable = channelIsRefreshable(row.channel);
  if (h === "revoked" || h === "error") return "Needs reconnect";
  if (h === "degraded") return row.account.status === "error" ? "Needs reconnect" : "Check failed, retrying";
  if (h === "expired") return refreshable ? "Needs reconnect" : "Expired";
  if (h === "expiring") return refreshable ? "OK" : "Expires soon";
  if (h === "ok") return "OK";
  if (row.account.status === "error") return "Needs reconnect";
  return "OK";
}
function healthTone(row) {
  var _a, _b, _c;
  const h = (_a = row.account) == null ? void 0 : _a.health;
  const refreshable = channelIsRefreshable(row.channel);
  if (h === "ok") return "ok";
  if (h === "degraded") return ((_b = row.account) == null ? void 0 : _b.status) === "error" ? "bad" : "warn";
  if (h === "expiring") return refreshable ? "ok" : "warn";
  if (h === "expired" || h === "revoked" || h === "error") return "bad";
  if (((_c = row.account) == null ? void 0 : _c.status) === "error") return "bad";
  return "ok";
}
var SOCIAL_ADMIN_SETUP_NOTES = "Connect each network that signs in. Instagram uses the Facebook Page. LinkedIn needs a company page admin. Google Business Profile and TikTok publish through Buffer where Buffer is on, otherwise they are off. Reconnect stays on every connected channel.";
function scrollToBufferForm() {
  var _a;
  (_a = document.getElementById("buffer-connection")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth", block: "start" });
}
function SocialAccounts({ state, admin = false }) {
  const { api, busy, run } = state;
  const [data, setData] = useState17(null);
  const [error, setError] = useState17("");
  const [token, setToken] = useState17("");
  const [bufferMap, setBufferMap] = useState17(null);
  const [bufferMapReady, setBufferMapReady] = useState17(!api.bufferMap);
  const load = useCallback2(async () => {
    if (!api.accounts) return;
    try {
      setData(await api.accounts());
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load accounts");
    }
  }, [api]);
  useEffect8(() => {
    let live = true;
    const timer = window.setTimeout(() => {
      if (live) setError("Accounts are taking too long. Retry in a moment.");
    }, 2e4);
    void load().finally(() => {
      if (live) window.clearTimeout(timer);
    });
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, [load]);
  useEffect8(() => {
    if (!api.bufferMap) {
      setBufferMapReady(true);
      return;
    }
    let live = true;
    void api.bufferMap().then((next) => {
      if (live) setBufferMap(next);
    }).catch(() => {
      if (live) setBufferMap(null);
    }).finally(() => {
      if (live) setBufferMapReady(true);
    });
    return () => {
      live = false;
    };
  }, []);
  async function act(fn) {
    const ok = await run(fn);
    await load();
    return ok;
  }
  async function connect(channel) {
    if (!api.connectUrl) return;
    await act(async () => {
      const url = await api.connectUrl(channel);
      window.location.assign(url);
    });
  }
  if (error) return /* @__PURE__ */ jsx21("p", { className: ui.error, children: error });
  if (!data) return /* @__PURE__ */ jsx21("p", { className: `text-sm ${ui.muted}`, children: "Loading accounts\u2026" });
  const hasMeta = data.accounts.some((a) => a.meta);
  const needsReconnect = data.needsReconnect || data.accounts.some((a) => {
    var _a;
    if (a.bufferOwned) return false;
    const h = (_a = a.account) == null ? void 0 : _a.health;
    return h === "expired" || h === "revoked" || h === "error";
  });
  return /* @__PURE__ */ jsxs20("div", { className: "space-y-4", children: [
    needsReconnect ? /* @__PURE__ */ jsxs20("div", { className: "rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-950", role: "alert", children: [
      "One or more accounts need reconnect. Publishing will fail until you reconnect them below.",
      data.bannerDetail ? /* @__PURE__ */ jsx21("span", { className: "mt-1 block text-xs", children: data.bannerDetail }) : null
    ] }) : null,
    /* @__PURE__ */ jsxs20("p", { className: `text-sm font-semibold ${ui.ink}`, children: [
      "Connect your accounts below.",
      admin ? /* @__PURE__ */ jsx21(Hint, { text: SOCIAL_ADMIN_SETUP_NOTES, label: "Setup notes" }) : null
    ] }),
    api.pick ? data.pending.map((p) => /* @__PURE__ */ jsxs20("div", { className: `${ui.card} space-y-2 border-amber-300`, children: [
      /* @__PURE__ */ jsx21("p", { className: "text-sm font-semibold", children: p.title }),
      /* @__PURE__ */ jsx21("ul", { className: "space-y-1", children: p.options.map((o) => /* @__PURE__ */ jsxs20("li", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxs20("span", { className: "text-sm", children: [
          o.label,
          o.detail ? /* @__PURE__ */ jsxs20("span", { className: `text-xs ${ui.muted}`, children: [
            " \xB7 ",
            o.detail
          ] }) : null
        ] }),
        /* @__PURE__ */ jsx21(
          "button",
          {
            type: "button",
            className: ui.primary,
            disabled: busy,
            onClick: () => void act(async () => {
              const d2 = await api.pick(p.id, o.id);
              return `Connected: ${d2.connected.join(", ")}.`;
            }),
            children: "Use this"
          }
        )
      ] }, o.id)) })
    ] }, p.id)) : null,
    /* @__PURE__ */ jsx21("ul", { className: "divide-y divide-[var(--social-line)] rounded-xl border border-[var(--social-line)] bg-white", children: data.accounts.map((source) => {
      var _a, _b;
      const row = source.bufferOwned ? __spreadProps(__spreadValues({}, source), { account: null }) : source;
      const badge = healthLabel(row);
      const tone = healthTone(row);
      const expires = row.account ? accountExpiryText(row.channel, row.account) : null;
      const bufferStatus = bufferAccountRowStatus(bufferMap, ((_a = state.data) == null ? void 0 : _a.workspaceId) || "", row.channel);
      return /* @__PURE__ */ jsxs20("li", { className: "flex flex-wrap items-center justify-between gap-3 p-3", children: [
        /* @__PURE__ */ jsxs20("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxs20("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ jsx21("p", { className: "text-sm font-semibold", children: row.label }),
            badge ? /* @__PURE__ */ jsx21(
              "span",
              {
                className: `rounded-full border px-2 py-0.5 text-[11px] font-semibold ${healthBadgeClass(tone)}`,
                children: badge
              }
            ) : null
          ] }),
          /* @__PURE__ */ jsx21("p", { className: `text-xs ${ui.muted}`, children: rowNote(row) }),
          row.account ? /* @__PURE__ */ jsx21("p", { className: `text-xs ${ui.muted}`, children: [row.account.expiryNote || expires, accountVerifiedText(row.account)].filter(Boolean).join(" \xB7 ") }) : null,
          row.account ? (() => {
            const err = accountLastErrorText(row.account);
            const current = accountErrorIsCurrent(row.account);
            return /* @__PURE__ */ jsx21(Fragment7, { children: err ? /* @__PURE__ */ jsx21("p", { className: current ? "text-xs text-red-700" : `text-xs ${ui.muted}`, children: err }) : null });
          })() : null,
          ((_b = row.account) == null ? void 0 : _b.status) === "error" && row.account.lastError && !row.account.lastErrorAt ? /* @__PURE__ */ jsx21("p", { className: "text-xs text-red-700", children: row.account.lastError }) : null
        ] }),
        /* @__PURE__ */ jsxs20("div", { className: "flex flex-wrap gap-2", children: [
          isBufferManagedChannel(row.channel) && (api.saveBufferConnection || api.bufferMap) && bufferMapReady ? bufferAccountRowLabel(bufferStatus) ? /* @__PURE__ */ jsxs20("span", { className: "inline-flex items-center gap-2", children: [
            /* @__PURE__ */ jsxs20("span", { className: bufferStatus.connected ? "text-xs font-semibold text-emerald-800" : `text-xs ${ui.muted}`, children: [
              bufferAccountRowLabel(bufferStatus),
              bufferStatus.connected ? /* @__PURE__ */ jsxs20("span", { className: `block font-normal ${ui.muted}`, children: [
                "Last good Buffer call: ",
                bufferStatus.lastOkAt ? formatWhen2(bufferStatus.lastOkAt) || bufferStatus.lastOkAt : "never"
              ] }) : null
            ] }),
            /* @__PURE__ */ jsx21("button", { type: "button", className: `${ui.secondary} px-2 py-1 text-[11px]`, onClick: scrollToBufferForm, children: "Manage" })
          ] }) : /* @__PURE__ */ jsx21("button", { type: "button", className: ui.primary, disabled: busy, onClick: scrollToBufferForm, children: "Connect Buffer" }) : null,
          api.connectUrl && canReconnect(row) && !row.bufferOwned ? /* @__PURE__ */ jsx21("button", { type: "button", className: ui.primary, disabled: busy, onClick: () => void connect(row.channel), children: row.account ? "Reconnect" : "Connect" }) : null,
          api.disconnect && row.account ? /* @__PURE__ */ jsx21(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy,
              onClick: async () => {
                if (!await confirmInPage(`Disconnect ${row.label}? Scheduled posts for it will fail until you reconnect.`))
                  return;
                void act(async () => {
                  await api.disconnect(row.channel);
                  return `${row.label} disconnected.`;
                });
              },
              children: "Disconnect"
            }
          ) : null
        ] })
      ] }, row.channel);
    }) }),
    admin && api.connectMetaToken && hasMeta ? /* @__PURE__ */ jsxs20("details", { className: ui.card, children: [
      /* @__PURE__ */ jsxs20("summary", { className: "cursor-pointer text-sm font-semibold", children: [
        "Connect Meta with a business token",
        /* @__PURE__ */ jsx21(
          Hint,
          {
            text: "Use this if signing in with Facebook is not available.\nPaste a System User or Page token from Meta Business settings.\nIt is stored encrypted and never shown again."
          }
        )
      ] }),
      /* @__PURE__ */ jsxs20("div", { className: "mt-3 max-w-xl space-y-2", children: [
        /* @__PURE__ */ jsx21(
          "input",
          {
            className: ui.input,
            type: "password",
            autoComplete: "off",
            value: token,
            onChange: (e) => setToken(e.target.value),
            placeholder: "Page or System User token",
            "aria-label": "Meta token"
          }
        ),
        /* @__PURE__ */ jsx21(
          "button",
          {
            type: "button",
            className: ui.primary,
            disabled: busy || !token.trim(),
            onClick: () => void act(async () => {
              const d2 = await api.connectMetaToken(token);
              setToken("");
              if (d2.pendingId) return "Pick which Page to use above.";
              return [`Connected: ${d2.connected.join(", ") || "none"}.`, d2.note].filter(Boolean).join("\n");
            }),
            children: "Connect"
          }
        )
      ] })
    ] }) : null,
    api.saveBufferConnection || api.bufferMap ? /* @__PURE__ */ jsx21(BufferConnectionPanel, { api, busy, map: bufferMap, onMapChange: setBufferMap }) : null
  ] });
}

// src/inbox.tsx
import { useCallback as useCallback3, useEffect as useEffect9, useState as useState18 } from "react";
import { Fragment as Fragment8, jsx as jsx22, jsxs as jsxs21 } from "react/jsx-runtime";
function SocialInbox({ state }) {
  const { api, busy, run } = state;
  const [data, setData] = useState18(null);
  const [error, setError] = useState18("");
  const [selected, setSelected] = useState18(null);
  const [reply, setReply] = useState18("");
  const load = useCallback3(async () => {
    if (!api.inbox) return;
    try {
      setData(await api.inbox());
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load the inbox");
    }
  }, [api]);
  useEffect9(() => {
    void load();
  }, [load]);
  async function sync() {
    if (!api.syncInbox) return;
    await run(async () => (await api.syncInbox()).note || "Inbox synced.");
    await load();
  }
  const send = useCallback3(async () => {
    if (!api.replyInbox || !selected || !reply.trim()) return;
    const ok = await run(async () => (await api.replyInbox(selected, reply.trim())).note || "Reply sent.");
    if (ok) {
      setReply("");
      setSelected(null);
      await load();
    }
  }, [api, selected, reply, run, load]);
  useEffect9(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        void send();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [send]);
  if (error) return /* @__PURE__ */ jsx22("p", { className: ui.error, children: error });
  if (!data) return /* @__PURE__ */ jsx22("p", { className: `text-sm ${ui.muted}`, children: "Loading\u2026" });
  return /* @__PURE__ */ jsxs21("div", { className: "grid gap-6 lg:grid-cols-2", children: [
    /* @__PURE__ */ jsxs21("div", { className: "space-y-3", children: [
      api.syncInbox ? /* @__PURE__ */ jsx22("button", { type: "button", className: ui.primary, disabled: busy, onClick: () => void sync(), children: busy ? "Syncing\u2026" : "Sync inbox" }) : null,
      data.note ? /* @__PURE__ */ jsx22("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: data.note }) : null,
      /* @__PURE__ */ jsx22("ul", { className: "space-y-2", children: data.threads.length === 0 ? /* @__PURE__ */ jsx22("li", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: data.emptyNote || "No comments yet." }) : data.threads.map((t) => /* @__PURE__ */ jsx22("li", { children: /* @__PURE__ */ jsxs21(
        "button",
        {
          type: "button",
          onClick: () => setSelected(t.id),
          className: `w-full rounded-xl border px-3 py-2 text-left text-sm ${selected === t.id ? "border-[var(--social-accent)] bg-[var(--social-soft)]" : "border-[var(--social-line)] bg-white"}`,
          children: [
            /* @__PURE__ */ jsxs21("span", { className: `block text-xs uppercase ${ui.muted}`, children: [
              t.channel,
              " \xB7 ",
              t.status
            ] }),
            /* @__PURE__ */ jsx22("strong", { className: "block", children: t.subject }),
            t.at ? /* @__PURE__ */ jsx22("span", { className: `block text-xs ${ui.muted}`, children: t.at }) : null
          ]
        }
      ) }, t.id)) })
    ] }),
    api.replyInbox ? /* @__PURE__ */ jsxs21("div", { className: `${ui.card} space-y-3`, children: [
      /* @__PURE__ */ jsx22("h2", { className: "text-base font-bold", children: "Reply" }),
      !selected ? /* @__PURE__ */ jsx22("p", { className: `text-sm ${ui.muted}`, children: "Select a thread." }) : /* @__PURE__ */ jsxs21(Fragment8, { children: [
        /* @__PURE__ */ jsx22(
          "textarea",
          {
            className: `${ui.input} min-h-28`,
            value: reply,
            onChange: (e) => setReply(e.target.value),
            placeholder: "Write a reply. Cmd or Ctrl + Enter sends.",
            "aria-label": "Reply"
          }
        ),
        /* @__PURE__ */ jsx22("button", { type: "button", className: ui.primary, disabled: busy || !reply.trim(), onClick: () => void send(), children: "Send reply" })
      ] })
    ] }) : null
  ] });
}

// src/library.tsx
import { useCallback as useCallback4, useEffect as useEffect10, useState as useState19 } from "react";

// src/gallery-summary.ts
var MIN_STILLS = 20;
var MIN_VIDEOS = 4;
var DAY = 864e5;
var isVideo = (i) => i.kind === "video" || /\.(mp4|webm|mov)$/i.test(i.file);
var stillKey = (file) => file.replace(/-(16x9|1x1|4x5|og)-\d{4}-\d{2}-\d{2}(?=\.\w+$)/, "");
function summarizeGallery(m, now, recentlyUsed = []) {
  const used = new Set(recentlyUsed.flatMap((f) => [f, stillKey(f)]));
  const stills = /* @__PURE__ */ new Set();
  const videos = /* @__PURE__ */ new Set();
  const ages = [];
  for (const i of m.items) {
    const t = Date.parse(i.captured);
    if (!Number.isNaN(t)) ages.push(Math.max(0, Math.floor((now - t) / DAY)));
    if (used.has(i.file) || used.has(stillKey(i.file))) continue;
    (isVideo(i) ? videos : stills).add(stillKey(i.file));
  }
  const low = [];
  if (stills.size < MIN_STILLS) low.push(stills.size + " stills left (need " + MIN_STILLS + ")");
  if (videos.size < MIN_VIDEOS) low.push(videos.size + " videos left (need " + MIN_VIDEOS + ")");
  return {
    brand: m.brand,
    source: m.tenant || m.brand,
    stills: stills.size,
    videos: videos.size,
    newestAgeDays: ages.length ? Math.min(...ages) : null,
    oldestAgeDays: ages.length ? Math.max(...ages) : null,
    low
  };
}

// src/library.tsx
import { jsx as jsx23, jsxs as jsxs22 } from "react/jsx-runtime";
function formatLibraryWhen(iso) {
  if (!iso) return "";
  const d2 = new Date(iso);
  if (Number.isNaN(d2.getTime())) return "";
  return d2.toLocaleString(void 0, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}
function sortLibraryAssets(assets) {
  return [...assets].sort((a, b) => {
    const at = a.createdAt ? Date.parse(a.createdAt) : 0;
    const bt = b.createdAt ? Date.parse(b.createdAt) : 0;
    return bt - at;
  });
}
function SocialLibrary({ state, header }) {
  const { api, busy, run } = state;
  const [data, setData] = useState19(null);
  const [error, setError] = useState19("");
  const [name, setName] = useState19("");
  const [url, setUrl] = useState19("");
  const [gallery, setGallery] = useState19([]);
  const load = useCallback4(async () => {
    if (!api.listLibrary) return;
    try {
      const next = await api.listLibrary();
      setData(__spreadProps(__spreadValues({}, next), { assets: sortLibraryAssets(next.assets || []) }));
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load the library");
    }
  }, [api]);
  useEffect10(() => {
    void load();
  }, [load]);
  useEffect10(() => {
    if (!api.listGalleryManifests) return;
    let live = true;
    api.listGalleryManifests().then((r) => {
      if (live) setGallery(r.manifests.map((m) => summarizeGallery(m, Date.now(), r.recentlyUsed)));
    }).catch(() => {
      if (live) setGallery([]);
    });
    return () => {
      live = false;
    };
  }, [api]);
  if (error) return /* @__PURE__ */ jsx23("p", { className: ui.error, children: error });
  if (!data) return /* @__PURE__ */ jsx23("p", { className: `text-sm ${ui.muted}`, children: "Loading\u2026" });
  return /* @__PURE__ */ jsxs22("div", { className: "space-y-6", children: [
    header != null ? header : null,
    gallery.length ? /* @__PURE__ */ jsx23("ul", { className: "space-y-2", "aria-label": "Gallery by brand", children: gallery.map((g) => /* @__PURE__ */ jsxs22("li", { className: "rounded-lg border border-[var(--social-line)] bg-white px-3 py-2 text-sm", children: [
      /* @__PURE__ */ jsx23("strong", { children: g.brand }),
      /* @__PURE__ */ jsxs22("span", { className: `block text-xs ${ui.muted}`, children: [
        g.stills,
        " stills \xB7 ",
        g.videos,
        " videos \xB7 ",
        g.source,
        g.newestAgeDays !== null ? ` \xB7 newest ${g.newestAgeDays}d, oldest ${g.oldestAgeDays}d old` : ""
      ] }),
      g.low.length ? /* @__PURE__ */ jsxs22("span", { role: "alert", className: `block text-xs ${ui.error}`, children: [
        "Low gallery: ",
        g.low.join(", ")
      ] }) : null
    ] }, g.brand)) }) : null,
    api.uploadLibraryFile && data.canUpload !== false ? /* @__PURE__ */ jsxs22("div", { className: `${ui.card} max-w-xl space-y-2`, children: [
      /* @__PURE__ */ jsx23("h2", { className: "text-base font-bold", children: "Upload file" }),
      /* @__PURE__ */ jsx23(
        "input",
        {
          type: "file",
          accept: "image/*,video/*",
          disabled: busy,
          "aria-label": "Upload file",
          onChange: (e) => {
            var _a;
            const f = (_a = e.target.files) == null ? void 0 : _a[0];
            if (!f) return;
            void run(async () => (await api.uploadLibraryFile(f)).note || "Uploaded.").then(() => load());
            e.target.value = "";
          }
        }
      )
    ] }) : null,
    api.addLibraryUrl ? /* @__PURE__ */ jsxs22("div", { className: "grid max-w-xl gap-3", children: [
      /* @__PURE__ */ jsx23("h2", { className: "text-base font-bold", children: "Add a link" }),
      /* @__PURE__ */ jsxs22("label", { className: ui.label, children: [
        /* @__PURE__ */ jsx23("span", { children: "Name" }),
        /* @__PURE__ */ jsx23("input", { className: ui.input, value: name, onChange: (e) => setName(e.target.value) })
      ] }),
      /* @__PURE__ */ jsxs22("label", { className: ui.label, children: [
        /* @__PURE__ */ jsx23("span", { children: "Link" }),
        /* @__PURE__ */ jsx23(
          "input",
          {
            className: ui.input,
            value: url,
            onChange: (e) => setUrl(e.target.value),
            placeholder: "https://"
          }
        )
      ] }),
      /* @__PURE__ */ jsx23("div", { children: /* @__PURE__ */ jsx23(
        "button",
        {
          type: "button",
          className: ui.primary,
          disabled: busy || !name.trim() || !url.trim(),
          onClick: () => void run(async () => {
            const out = await api.addLibraryUrl({ name: name.trim(), url: url.trim() });
            setName("");
            setUrl("");
            return out.note || "Saved.";
          }).then(() => load()),
          children: "Add to library"
        }
      ) })
    ] }) : null,
    /* @__PURE__ */ jsx23("ul", { className: "space-y-2", children: data.assets.length === 0 ? /* @__PURE__ */ jsx23("li", { className: `text-sm ${ui.muted}`, children: "Nothing in the library yet." }) : data.assets.map((a) => /* @__PURE__ */ jsx23(
      "li",
      {
        className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--social-line)] bg-white px-3 py-2 text-sm",
        children: /* @__PURE__ */ jsxs22("span", { className: "min-w-0", children: [
          /* @__PURE__ */ jsx23("strong", { className: "block", children: a.name }),
          /* @__PURE__ */ jsxs22("span", { className: `block text-xs ${ui.muted}`, children: [
            a.kind === "video" ? "Video" : "Image",
            a.createdAt ? ` \xB7 ${formatLibraryWhen(a.createdAt)}` : ""
          ] })
        ] })
      },
      a.id
    )) })
  ] });
}

// src/notice.tsx
import { Fragment as Fragment9, jsx as jsx24, jsxs as jsxs23 } from "react/jsx-runtime";
function SocialNotice({ state }) {
  var _a;
  return /* @__PURE__ */ jsxs23(Fragment9, { children: [
    ((_a = state.data) == null ? void 0 : _a.notice) ? /* @__PURE__ */ jsx24("p", { className: ui.error, children: state.data.notice }) : null,
    state.msg ? /* @__PURE__ */ jsx24("p", { className: state.msgTone === "warn" ? ui.warning : ui.notice, children: state.msg }) : null
  ] });
}

// src/desk.tsx
import { Fragment as Fragment10, jsx as jsx25, jsxs as jsxs24 } from "react/jsx-runtime";
var SOCIAL_DESK_SUBTITLE = "Write, approve, and schedule posts. Nothing posts until you approve it.";
var LABELS = {
  queue: "Queue",
  write: "Write",
  calendar: "Calendar",
  library: "Library",
  inbox: "Inbox",
  accounts: "Accounts"
};
function socialDeskTabs(api) {
  const tabs = ["queue", "write", "calendar"];
  if (api.listLibrary) tabs.push("library");
  if (api.inbox) tabs.push("inbox");
  if (api.accounts) tabs.push("accounts");
  return tabs;
}
function safeLinkOut(href) {
  const v = String(href != null ? href : "").trim();
  if (!v) return null;
  if (v.startsWith("/") && !v.startsWith("//")) return v;
  return /^https?:\/\//i.test(v) ? v : null;
}
function tabFromUrl(ids) {
  if (typeof window === "undefined") return null;
  const raw = new URLSearchParams(window.location.search).get("tab");
  return raw && ids.includes(raw) ? raw : null;
}
var tabClass = (on) => `rounded-lg px-3 py-1.5 text-xs font-semibold ${on ? "bg-[var(--social-accent)] text-white" : `${ui.ink} hover:bg-[var(--social-soft)]`}`;
function SocialDesk({
  api,
  adsHref,
  analyticsHref,
  initialMessage,
  header = true,
  banner,
  extraTabs = [],
  tab: routeTab,
  initialTab,
  hrefFor,
  navigate,
  editId,
  admin = false,
  libraryHeader,
  directionSlot
}) {
  var _a, _b, _c, _d;
  const state = useSocialStaff(api);
  const standard = socialDeskTabs(api);
  const tabs = [
    ...standard.map((id) => [id, LABELS[id]]),
    ...extraTabs.map((t) => [t.id, t.label])
  ];
  const tabIds = tabs.map(([id]) => id);
  const [localTab, setLocalTab] = useState20(() => {
    if (routeTab) return routeTab;
    if (initialTab && tabIds.includes(initialTab)) return initialTab;
    return tabFromUrl(tabIds) || "queue";
  });
  const [editingPost, setEditingPost] = useState20(null);
  const { setMsg } = state;
  const tab = routeTab != null ? routeTab : localTab;
  useEffect11(() => {
    if (initialMessage) setMsg(initialMessage);
  }, []);
  function go(id) {
    setLocalTab(id);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", id);
    if (id !== "queue") url.searchParams.delete("show");
    window.history.replaceState(null, "", url);
  }
  function to(id, edit) {
    if (hrefFor) {
      const href = hrefFor(id, edit ? { edit } : void 0);
      if (navigate) navigate(href);
      else window.location.assign(href);
      return;
    }
    go(id);
  }
  function openWrite(p) {
    if (hrefFor) return to("write", p.id);
    setEditingPost(p);
    go("write");
  }
  const extra = extraTabs.find((t) => t.id === tab);
  const routedPost = editId ? (_b = (_a = state.data) == null ? void 0 : _a.posts.find((p) => p.id === editId)) != null ? _b : null : null;
  const writePost = routeTab ? routedPost : editingPost;
  const needsReconnect = Boolean((_c = state.data) == null ? void 0 : _c.needsReconnect);
  const accountsHref = hrefFor ? hrefFor("accounts") : typeof window !== "undefined" ? `${window.location.pathname}?tab=accounts` : "/staff/social?tab=accounts";
  return /* @__PURE__ */ jsxs24("div", { className: "space-y-4", children: [
    header ? /* @__PURE__ */ jsxs24("div", { children: [
      /* @__PURE__ */ jsx25("h1", { className: "text-2xl font-bold text-[var(--social-ink)]", children: "Social" }),
      /* @__PURE__ */ jsx25("p", { className: `mt-1 text-sm ${ui.muted}`, children: SOCIAL_DESK_SUBTITLE })
    ] }) : null,
    needsReconnect ? /* @__PURE__ */ jsxs24("div", { className: "rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-950", role: "alert", children: [
      "One or more social accounts need reconnect.",
      accountsHref ? /* @__PURE__ */ jsxs24(Fragment10, { children: [
        " ",
        /* @__PURE__ */ jsx25(
          "a",
          {
            href: accountsHref,
            className: "font-semibold underline",
            onClick: (e) => {
              if (!navigate || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              navigate(accountsHref);
            },
            children: "Open Accounts"
          }
        )
      ] }) : /* @__PURE__ */ jsxs24(Fragment10, { children: [
        " ",
        /* @__PURE__ */ jsx25("button", { type: "button", className: "font-semibold underline", onClick: () => go("accounts"), children: "Open Accounts" })
      ] })
    ] }) : null,
    typeof banner === "function" ? banner(state) : banner,
    /* @__PURE__ */ jsxs24("div", { className: "flex flex-wrap gap-2 border-b border-[var(--social-line)] pb-2", role: "tablist", children: [
      tabs.map(
        ([id, text]) => hrefFor && standard.includes(id) ? /* @__PURE__ */ jsx25(
          "a",
          {
            role: "tab",
            "aria-selected": tab === id,
            href: hrefFor(id),
            className: tabClass(tab === id),
            onClick: (e) => {
              if (!navigate || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              navigate(hrefFor(id));
            },
            children: text
          },
          id
        ) : /* @__PURE__ */ jsx25(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": tab === id,
            className: tabClass(tab === id),
            onClick: () => {
              setMsg("");
              if (id !== "write") setEditingPost(null);
              go(id);
            },
            children: text
          },
          id
        )
      ),
      safeLinkOut(analyticsHref) ? /* @__PURE__ */ jsx25(
        "a",
        {
          href: safeLinkOut(analyticsHref),
          className: `${tabClass(false)} border border-[var(--social-line,#e5e7eb)]`,
          title: "Opens the Analytics workspace with the Social metrics",
          children: "Analytics"
        }
      ) : null,
      adsHref ? /* @__PURE__ */ jsx25("a", { href: adsHref, className: `${tabClass(false)} border border-[var(--social-line,#e5e7eb)]`, children: "Ads" }) : null
    ] }),
    /* @__PURE__ */ jsx25(SocialNotice, { state }),
    tab === "queue" ? /* @__PURE__ */ jsx25(SocialQueue, { state, onEditAll: openWrite, directionSlot }) : null,
    tab === "write" ? state.data && editId && !routedPost && routeTab ? /* @__PURE__ */ jsx25("p", { className: `text-sm ${ui.muted}`, children: "That post is not in the queue any more." }) : /* @__PURE__ */ jsx25(
      SocialWrite,
      {
        state,
        post: writePost,
        directionSlot,
        onDone: routeTab && !writePost ? void 0 : () => {
          setEditingPost(null);
          to("queue");
        }
      },
      (_d = writePost == null ? void 0 : writePost.id) != null ? _d : "new"
    ) : null,
    tab === "calendar" ? /* @__PURE__ */ jsx25(SocialCalendar, { state, onEditAll: openWrite }) : null,
    tab === "library" && api.listLibrary ? /* @__PURE__ */ jsx25(SocialLibrary, { state, header: libraryHeader }) : null,
    tab === "inbox" && api.inbox ? /* @__PURE__ */ jsx25(SocialInbox, { state }) : null,
    tab === "accounts" && api.accounts ? /* @__PURE__ */ jsx25(SocialAccounts, { state, admin }) : null,
    extra ? extra.render(state) : null
  ] });
}

// src/staff.tsx
import { jsx as jsx26 } from "react/jsx-runtime";
function SocialStaff(props) {
  return /* @__PURE__ */ jsx26(SocialDesk, __spreadValues({}, props));
}

// src/banner.tsx
import { Fragment as Fragment11, jsx as jsx27, jsxs as jsxs25 } from "react/jsx-runtime";
function behindMessage(behind) {
  const n = Math.max(1, Math.ceil(behind));
  return `You're ${n} post${n === 1 ? "" : "s"} behind this week's goal. Fill open slots.`;
}
function SocialBehindBanner({ behind }) {
  if (!(behind > 0)) return null;
  return /* @__PURE__ */ jsx27("p", { className: `${ui.error} whitespace-normal`, children: behindMessage(behind) });
}
function SocialReconnectBanner({
  needsReconnect,
  accountsHref,
  detail
}) {
  if (!needsReconnect) return null;
  return /* @__PURE__ */ jsxs25("div", { className: "rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-950", role: "alert", children: [
    "One or more social accounts need reconnect.",
    accountsHref ? /* @__PURE__ */ jsxs25(Fragment11, { children: [
      " ",
      /* @__PURE__ */ jsx27("a", { href: accountsHref, className: "font-semibold underline", children: "Open Accounts" })
    ] }) : " Open the Accounts tab to reconnect.",
    detail ? /* @__PURE__ */ jsx27("span", { className: "mt-1 block text-xs", children: detail }) : null
  ] });
}

// src/admin-desk.tsx
import { useCallback as useCallback5, useEffect as useEffect12, useMemo as useMemo8, useState as useState21 } from "react";

// src/connections-directory.tsx
import { jsx as jsx28, jsxs as jsxs26 } from "react/jsx-runtime";
var NETWORK = {
  linkedin: "LinkedIn",
  facebook: "Facebook",
  instagram: "Instagram",
  meta: "Facebook",
  youtube: "YouTube",
  tiktok: "TikTok",
  google_business: "Google Business Profile"
};
function when(iso) {
  if (!iso) return "";
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return "";
  return new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(t));
}
function connectionStatusText(r) {
  if (r.statusText) return r.usable === false && r.eventId ? `${r.statusText} (see event)` : r.statusText;
  if (r.health === "revoked" || r.status === "error") return r.eventId ? "Needs reconnect (see event)" : "Needs reconnect";
  if (r.health === "degraded") return "Check failed, retrying";
  if (r.health === "expired") return "Expired";
  if (r.status === "connected") return "Connected";
  return r.status || "Unknown";
}
function connectionExpiryText(r) {
  if (r.expiryNote) return r.expiryNote;
  return r.expiresAt ? `Reconnect by ${when(r.expiresAt)} ET` : "No expiry on file";
}
function AdminConnections({ data }) {
  const bad = data.sources.filter((s) => !s.ok);
  return /* @__PURE__ */ jsxs26("section", { className: ui.card, children: [
    /* @__PURE__ */ jsxs26("h2", { className: `mb-1 text-sm font-semibold ${ui.ink}`, children: [
      "Connections: who is connected where (",
      data.rows.length,
      ")"
    ] }),
    /* @__PURE__ */ jsxs26("p", { className: `mb-2 text-xs ${ui.muted}`, children: [
      "Read-only, from each brand's account rows. App keys show the env name of the client id, never a value. Updated ",
      when(data.generatedAt),
      " ET."
    ] }),
    bad.length ? /* @__PURE__ */ jsx28("p", { className: ui.error, children: bad.map((s) => `${s.source}: ${s.error || "did not answer"}`).join(" \xB7 ") }) : null,
    data.events.length ? /* @__PURE__ */ jsx28("ul", { className: "mb-3 space-y-2", children: data.events.map((e) => /* @__PURE__ */ jsxs26("li", { className: "rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-950", children: [
      /* @__PURE__ */ jsxs26("p", { className: "font-semibold", children: [
        "One event: ",
        e.rows.length,
        " ",
        NETWORK[e.network] || e.network,
        " connection",
        e.rows.length === 1 ? "" : "s"
      ] }),
      /* @__PURE__ */ jsx28("p", { children: e.text }),
      e.identity ? /* @__PURE__ */ jsxs26("p", { className: "text-xs", children: [
        "Login: ",
        e.identity
      ] }) : null
    ] }, e.id)) }) : /* @__PURE__ */ jsx28("p", { className: `mb-2 text-sm ${ui.muted}`, children: "No connection stopped working together with another." }),
    /* @__PURE__ */ jsxs26("div", { className: "overflow-x-auto", children: [
      /* @__PURE__ */ jsxs26("table", { className: "w-full text-left text-xs", children: [
        /* @__PURE__ */ jsx28("thead", { className: ui.muted, children: /* @__PURE__ */ jsxs26("tr", { children: [
          /* @__PURE__ */ jsx28("th", { className: "py-1 pr-2", children: "Brand" }),
          /* @__PURE__ */ jsx28("th", { className: "py-1 pr-2", children: "Network" }),
          /* @__PURE__ */ jsx28("th", { className: "py-1 pr-2", children: "Account / Page" }),
          /* @__PURE__ */ jsx28("th", { className: "py-1 pr-2", children: "App (client key)" }),
          /* @__PURE__ */ jsx28("th", { className: "py-1 pr-2", children: "Login" }),
          /* @__PURE__ */ jsx28("th", { className: "py-1 pr-2", children: "Last verified" }),
          /* @__PURE__ */ jsx28("th", { className: "py-1 pr-2", children: "Expiry" }),
          /* @__PURE__ */ jsx28("th", { className: "py-1", children: "Status" })
        ] }) }),
        /* @__PURE__ */ jsx28("tbody", { children: data.rows.map((r) => /* @__PURE__ */ jsxs26("tr", { className: "border-t border-[var(--social-line,#e5e7eb)] align-top", children: [
          /* @__PURE__ */ jsxs26("td", { className: "py-1 pr-2", children: [
            r.brand,
            r.workspaceId && r.workspaceId !== r.brand ? /* @__PURE__ */ jsx28("span", { className: `block ${ui.muted}`, children: r.workspaceId }) : null
          ] }),
          /* @__PURE__ */ jsx28("td", { className: "py-1 pr-2", children: NETWORK[r.network] || r.network }),
          /* @__PURE__ */ jsxs26("td", { className: "py-1 pr-2 break-all", children: [
            r.accountLabel || "-",
            r.accountRef ? /* @__PURE__ */ jsx28("span", { className: `block ${ui.muted}`, children: r.accountRef }) : null
          ] }),
          /* @__PURE__ */ jsxs26("td", { className: "py-1 pr-2", children: [
            r.appKey || "-",
            r.clientKeyName ? /* @__PURE__ */ jsx28("span", { className: `block ${ui.muted}`, children: r.clientKeyName }) : null
          ] }),
          /* @__PURE__ */ jsx28("td", { className: "py-1 pr-2 break-all", children: r.identity || r.connectedBy || "-" }),
          /* @__PURE__ */ jsx28("td", { className: "py-1 pr-2 whitespace-nowrap", children: r.lastVerifiedAt ? `${when(r.lastVerifiedAt)} ET` : "Never" }),
          /* @__PURE__ */ jsx28("td", { className: "py-1 pr-2", children: connectionExpiryText(r) }),
          /* @__PURE__ */ jsxs26("td", { className: "py-1", children: [
            /* @__PURE__ */ jsx28("span", { className: r.usable === false || r.health === "revoked" || r.status === "error" ? "font-semibold text-red-700" : "", children: connectionStatusText(r) }),
            r.lastError && (r.health === "revoked" || r.status === "error" || r.health === "degraded") ? /* @__PURE__ */ jsxs26("span", { className: `block ${ui.muted}`, children: [
              r.lastErrorAt ? `${when(r.lastErrorAt)} ET: ` : "",
              r.lastError.slice(0, 140)
            ] }) : null
          ] })
        ] }, `${r.workspaceId}:${r.network}:${r.accountRef}`)) })
      ] }),
      !data.rows.length ? /* @__PURE__ */ jsx28("p", { className: `py-2 text-sm ${ui.muted}`, children: "No connections on file." }) : null
    ] })
  ] });
}

// src/admin-desk.tsx
import { jsx as jsx29, jsxs as jsxs27 } from "react/jsx-runtime";
var OUTCOME_STYLE = {
  verified: "bg-green-50 text-green-800",
  ok: "bg-emerald-50 text-emerald-800",
  info: "bg-gray-100 text-gray-700",
  unverified: "bg-red-50 text-red-800",
  mismatch: "bg-amber-50 text-amber-900",
  failed: "bg-red-50 text-red-800",
  skipped: "bg-amber-50 text-amber-900"
};
var KIND_LABEL = {
  unverified: "Not live (Staff says published)",
  mismatch: "Live, media or caption differs",
  failed: "Failed",
  skipped: "Skipped"
};
var DESKS = ["", "social", "connections", "fill", "blog", "seo", "outbound", "gallery", "referrals"];
var OUTCOMES = ["", "unverified", "mismatch", "failed", "skipped", "verified", "ok", "info"];
function when2(iso) {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return iso;
  return new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(t));
}
function adminDeskQuery(f) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(f)) if (v) p.set(k, v);
  const s = p.toString();
  return s ? `?${s}` : "";
}
function OutcomePill({ outcome }) {
  var _a;
  return /* @__PURE__ */ jsx29("span", { className: `rounded-full px-2 py-0.5 text-[11px] font-semibold ${(_a = OUTCOME_STYLE[outcome]) != null ? _a : OUTCOME_STYLE.info}`, children: outcome });
}
function AdminDesk(props) {
  var _a, _b, _c, _d, _e, _f;
  const f = (_a = props.fetchImpl) != null ? _a : fetch;
  const [data, setData] = useState21(null);
  const [loading, setLoading] = useState21(false);
  const [msg, setMsg] = useState21("");
  const [brand, setBrand] = useState21((_b = props.brand) != null ? _b : "");
  const [desk, setDesk] = useState21("");
  const [outcome, setOutcome] = useState21("");
  const [q, setQ] = useState21("");
  const [open2, setOpen] = useState21((_c = props.focusEventId) != null ? _c : "");
  const [notes, setNotes] = useState21({});
  const load = useCallback5(async () => {
    var _a2;
    setLoading(true);
    try {
      const res = await f(`${props.apiPath}${adminDeskQuery({ brand: (_a2 = props.brand) != null ? _a2 : brand, desk, outcome, q })}`, { cache: "no-store" });
      const body = await res.json();
      setData(body);
      if (body.error) setMsg(body.error);
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Could not load the desk log.");
    } finally {
      setLoading(false);
    }
  }, [f, props.apiPath, props.brand, brand, desk, outcome, q]);
  useEffect12(() => {
    void load();
  }, [load]);
  async function act(a) {
    setMsg("");
    const res = await f(props.apiPath, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(a) });
    const body = await res.json().catch(() => ({}));
    setMsg(body.error || body.message || (res.ok ? "Done." : "That did not work."));
    if (res.ok) await load();
  }
  const focus = useMemo8(() => {
    var _a2, _b2;
    return (_b2 = data == null ? void 0 : data.events.find((e) => e.id === open2)) != null ? _b2 : (_a2 = data == null ? void 0 : data.discrepancies.find((d2) => d2.event.id === open2)) == null ? void 0 : _a2.event;
  }, [data, open2]);
  const today = data == null ? void 0 : data.counts[0];
  return /* @__PURE__ */ jsxs27("div", { className: "space-y-4", children: [
    msg ? /* @__PURE__ */ jsx29("p", { className: ui.notice, children: msg }) : null,
    (data == null ? void 0 : data.autoRollback) === false ? /* @__PURE__ */ jsx29("p", { className: ui.error, children: "Automatic rollback is off on this deploy. The verifier logs and notifies; use Roll back and republish on an entry." }) : null,
    /* @__PURE__ */ jsx29("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-5", children: ["total", "verified", "unverified", "mismatch", "failed"].map((k) => /* @__PURE__ */ jsxs27("div", { className: ui.card, children: [
      /* @__PURE__ */ jsx29("p", { className: `text-[11px] uppercase tracking-wide ${ui.muted}`, children: k === "total" ? `Today${today ? ` (${today.day})` : ""}` : k }),
      /* @__PURE__ */ jsx29("p", { className: `text-xl font-semibold ${ui.ink}`, children: today ? today[k] : 0 })
    ] }, k)) }),
    (data == null ? void 0 : data.connections) ? /* @__PURE__ */ jsx29(AdminConnections, { data: data.connections }) : null,
    /* @__PURE__ */ jsxs27("section", { className: ui.card, children: [
      /* @__PURE__ */ jsxs27("h2", { className: `mb-2 text-sm font-semibold ${ui.ink}`, children: [
        "Discrepancies (",
        (_d = data == null ? void 0 : data.discrepancies.length) != null ? _d : 0,
        ")"
      ] }),
      !(data == null ? void 0 : data.discrepancies.length) ? /* @__PURE__ */ jsx29("p", { className: `text-sm ${ui.muted}`, children: loading ? "Loading..." : "Nothing open. Every checked post matches the platform." }) : /* @__PURE__ */ jsx29("ul", { className: "divide-y divide-[var(--social-line,#e5e7eb)]", children: data.discrepancies.map((d2) => {
        var _a2;
        const e = d2.event;
        const note = (_a2 = notes[e.id]) != null ? _a2 : "";
        const social = e.desk === "social" || e.desk === "referrals";
        return /* @__PURE__ */ jsxs27("li", { className: "space-y-2 py-3", children: [
          /* @__PURE__ */ jsxs27("div", { className: "flex flex-wrap items-center gap-2 text-sm", children: [
            /* @__PURE__ */ jsx29(OutcomePill, { outcome: e.outcome }),
            /* @__PURE__ */ jsx29("span", { className: `font-semibold ${ui.ink}`, children: KIND_LABEL[d2.kind] }),
            /* @__PURE__ */ jsxs27("span", { className: ui.muted, children: [
              e.brand,
              " \xB7 ",
              e.desk,
              e.channel ? ` \xB7 ${e.channel}` : "",
              " \xB7 ",
              when2(e.at),
              d2.attempts > 1 ? ` \xB7 ${d2.attempts} times` : ""
            ] })
          ] }),
          /* @__PURE__ */ jsx29("p", { className: `text-sm ${ui.ink}`, children: e.error || e.request }),
          /* @__PURE__ */ jsxs27("p", { className: `text-xs ${ui.muted}`, children: [
            "Object ",
            e.objectId
          ] }),
          /* @__PURE__ */ jsxs27("div", { className: "flex flex-wrap items-center gap-2", children: [
            e.platformUrl ? /* @__PURE__ */ jsx29("a", { className: ui.secondary, href: e.platformUrl, target: "_blank", rel: "noreferrer", children: "Open on platform" }) : null,
            /* @__PURE__ */ jsx29("button", { type: "button", className: ui.secondary, onClick: () => void act({ action: "retry", eventId: e.id }), children: "Retry" }),
            social && d2.kind === "unverified" ? /* @__PURE__ */ jsx29("button", { type: "button", className: ui.primary, onClick: () => void act({ action: "rollback", eventId: e.id, note }), children: "Roll back and republish" }) : null,
            /* @__PURE__ */ jsx29(
              "input",
              {
                className: `${ui.input} max-w-xs`,
                placeholder: "Resolve note (required)",
                value: note,
                onChange: (ev) => setNotes(__spreadProps(__spreadValues({}, notes), { [e.id]: ev.target.value }))
              }
            ),
            /* @__PURE__ */ jsx29(
              "button",
              {
                type: "button",
                className: ui.secondary,
                disabled: note.trim().length < 3,
                onClick: () => void act({ action: "resolve", eventId: e.id, note }),
                children: "Mark resolved"
              }
            ),
            /* @__PURE__ */ jsx29("button", { type: "button", className: "text-xs underline", onClick: () => setOpen(e.id), children: "Log entry" })
          ] })
        ] }, e.id);
      }) })
    ] }),
    focus ? /* @__PURE__ */ jsxs27("section", { className: ui.card, children: [
      /* @__PURE__ */ jsxs27("div", { className: "mb-2 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs27("h2", { className: `text-sm font-semibold ${ui.ink}`, children: [
          "Log entry ",
          focus.id
        ] }),
        /* @__PURE__ */ jsx29("button", { type: "button", className: "text-xs underline", onClick: () => setOpen(""), children: "Close" })
      ] }),
      /* @__PURE__ */ jsx29("dl", { className: "grid grid-cols-1 gap-1 text-xs sm:grid-cols-2", children: [
        ["When", when2(focus.at)],
        ["Actor", focus.actor],
        ["Brand", focus.brand],
        ["Desk / action", `${focus.desk} / ${focus.action}`],
        ["Outcome", focus.outcome],
        ["Object", focus.objectId],
        ["Request", focus.request],
        ["Platform response", focus.responseCode == null ? "" : String(focus.responseCode)],
        ["Platform post id", focus.platformPostId],
        ["Platform URL", focus.platformUrl],
        ["Error", focus.error]
      ].map(([k, v]) => /* @__PURE__ */ jsxs27("div", { children: [
        /* @__PURE__ */ jsx29("dt", { className: ui.muted, children: k }),
        /* @__PURE__ */ jsx29("dd", { className: `break-all ${ui.ink}`, children: v || "-" })
      ] }, k)) }),
      /* @__PURE__ */ jsx29("pre", { className: "mt-2 max-h-60 overflow-auto rounded bg-[var(--social-soft,#f3f4f6)] p-2 text-[11px]", children: JSON.stringify(focus.meta, null, 2) })
    ] }) : null,
    /* @__PURE__ */ jsxs27("section", { className: ui.card, children: [
      /* @__PURE__ */ jsxs27("div", { className: "mb-3 flex flex-wrap items-end gap-2", children: [
        !props.brand ? /* @__PURE__ */ jsxs27("label", { className: ui.label, children: [
          "Brand",
          /* @__PURE__ */ jsxs27("select", { className: ui.input, value: brand, onChange: (e) => setBrand(e.target.value), children: [
            /* @__PURE__ */ jsx29("option", { value: "", children: "All brands" }),
            ((_e = data == null ? void 0 : data.brands) != null ? _e : []).map((b) => /* @__PURE__ */ jsx29("option", { value: b, children: b }, b))
          ] })
        ] }) : null,
        /* @__PURE__ */ jsxs27("label", { className: ui.label, children: [
          "Desk",
          /* @__PURE__ */ jsx29("select", { className: ui.input, value: desk, onChange: (e) => setDesk(e.target.value), children: DESKS.map((d2) => /* @__PURE__ */ jsx29("option", { value: d2, children: d2 || "All desks" }, d2)) })
        ] }),
        /* @__PURE__ */ jsxs27("label", { className: ui.label, children: [
          "Outcome",
          /* @__PURE__ */ jsx29("select", { className: ui.input, value: outcome, onChange: (e) => setOutcome(e.target.value), children: OUTCOMES.map((o) => /* @__PURE__ */ jsx29("option", { value: o, children: o || "All outcomes" }, o)) })
        ] }),
        /* @__PURE__ */ jsxs27("label", { className: ui.label, children: [
          "Search",
          /* @__PURE__ */ jsx29("input", { className: ui.input, value: q, placeholder: "Post id, URL, error", onChange: (e) => setQ(e.target.value) })
        ] }),
        /* @__PURE__ */ jsx29("button", { type: "button", className: ui.secondary, onClick: () => void load(), disabled: loading, children: loading ? "Loading..." : "Refresh" })
      ] }),
      /* @__PURE__ */ jsxs27("div", { className: "overflow-x-auto", children: [
        /* @__PURE__ */ jsxs27("table", { className: "w-full text-left text-xs", children: [
          /* @__PURE__ */ jsx29("thead", { className: ui.muted, children: /* @__PURE__ */ jsxs27("tr", { children: [
            /* @__PURE__ */ jsx29("th", { className: "py-1 pr-2", children: "When" }),
            /* @__PURE__ */ jsx29("th", { className: "py-1 pr-2", children: "Brand" }),
            /* @__PURE__ */ jsx29("th", { className: "py-1 pr-2", children: "Desk" }),
            /* @__PURE__ */ jsx29("th", { className: "py-1 pr-2", children: "Action" }),
            /* @__PURE__ */ jsx29("th", { className: "py-1 pr-2", children: "Outcome" }),
            /* @__PURE__ */ jsx29("th", { className: "py-1 pr-2", children: "Object" }),
            /* @__PURE__ */ jsx29("th", { className: "py-1 pr-2", children: "Detail" }),
            /* @__PURE__ */ jsx29("th", { className: "py-1", children: "Link" })
          ] }) }),
          /* @__PURE__ */ jsx29("tbody", { children: ((_f = data == null ? void 0 : data.events) != null ? _f : []).map((e) => /* @__PURE__ */ jsxs27("tr", { className: "cursor-pointer border-t border-[var(--social-line,#e5e7eb)] align-top", onClick: () => setOpen(e.id), children: [
            /* @__PURE__ */ jsx29("td", { className: "py-1 pr-2 whitespace-nowrap", children: when2(e.at) }),
            /* @__PURE__ */ jsx29("td", { className: "py-1 pr-2", children: e.brand }),
            /* @__PURE__ */ jsx29("td", { className: "py-1 pr-2", children: e.desk }),
            /* @__PURE__ */ jsxs27("td", { className: "py-1 pr-2", children: [
              e.action.replace(/_/g, " "),
              e.channel ? ` (${e.channel})` : ""
            ] }),
            /* @__PURE__ */ jsx29("td", { className: "py-1 pr-2", children: /* @__PURE__ */ jsx29(OutcomePill, { outcome: e.outcome }) }),
            /* @__PURE__ */ jsx29("td", { className: "py-1 pr-2 break-all", children: e.objectId }),
            /* @__PURE__ */ jsx29("td", { className: "py-1 pr-2", children: (e.error || e.request).slice(0, 160) }),
            /* @__PURE__ */ jsx29("td", { className: "py-1", children: e.platformUrl ? /* @__PURE__ */ jsx29("a", { className: "underline", href: e.platformUrl, target: "_blank", rel: "noreferrer", onClick: (ev) => ev.stopPropagation(), children: "Open" }) : null })
          ] }, e.id)) })
        ] }),
        !(data == null ? void 0 : data.events.length) ? /* @__PURE__ */ jsx29("p", { className: `py-2 text-sm ${ui.muted}`, children: loading ? "Loading..." : "No events match." }) : null
      ] })
    ] })
  ] });
}
export {
  AddCaption,
  AdminConnections,
  AdminDesk,
  BufferConnectionPanel,
  ByHandPanel,
  CadenceSlotPicker,
  EMPTY_VIEW,
  FORMAT_LABEL,
  FindImage,
  GalleryNotice,
  GalleryPicker,
  Hint,
  MARK_POSTED_CHANNELS,
  MEDIA_MIX_DAYS,
  MEDIA_SOURCES,
  MEDIA_SOURCE_LABEL,
  MediaMixReadout,
  MediaSourceBadge,
  OVERRIDE_REASON_MIN,
  PostHistory,
  PostInspectDrawer,
  PostVisual,
  PreflightReviewPanel,
  PublishNowControl,
  PublishPreview,
  QUEUE_VIEWS,
  RefitControls,
  SOCIAL_DESK_SUBTITLE,
  SOCIAL_LONG_FORM_HOUR,
  SOCIAL_LONG_FORM_MINUTE,
  SOCIAL_LONG_FORM_WEEKDAYS,
  SOCIAL_POSTING_HOUR,
  SOCIAL_POSTING_MINUTE,
  SOCIAL_POSTING_WEEKDAYS,
  SOCIAL_SHORT_WEEKDAYS,
  STAFF_CAPTION_MAX,
  STAFF_CAPTION_WARNING,
  STAFF_YOUTUBE_TITLE_MAX,
  STATUS_STYLE,
  ScheduledPostRow,
  SocialAccounts,
  SocialBehindBanner,
  SocialCalendar,
  SocialDesk,
  SocialInbox,
  SocialLibrary,
  SocialNotice,
  SocialQueue,
  SocialReconnectBanner,
  SocialStaff,
  SocialWrite,
  StaffConformError,
  VIDEO_LENGTH_HINT,
  accountErrorIsCurrent,
  accountExpiryText,
  accountLastErrorText,
  accountLastOkText,
  accountReconnectBy,
  accountVerifiedText,
  adminDeskQuery,
  approveRefusesSlot,
  behindMessage,
  blockerLabel,
  byHandHint,
  cadencePolicyForFormat,
  cadenceRowStatus,
  cadenceSummaryLines,
  canCropOrPad,
  canMarkFailedPosted,
  canRefitStill,
  captionLikelyMissing,
  captionWithCredit,
  channelAbbrev,
  channelChipClass,
  connectionExpiryText,
  connectionStatusText,
  dayKeyFromLocal,
  defaultView,
  describeCadencePolicy,
  directivesText,
  displayVideoError,
  exactForSpec,
  formatChipTime,
  formatDateEtShort,
  formatDateHeading,
  formatEtShort,
  formatWhen,
  galleryListParts,
  groupPostsByDate,
  hasCaptionStamp,
  historyLine,
  inView,
  isOverdue,
  isVideoGeneratingBusy,
  isoWeekday,
  lateBy,
  listCadenceSlots,
  localDayKey,
  mediaMix,
  mediaSpecFor,
  needsPreflightReview,
  nextCadenceSlot,
  nextMorningSlot,
  normalizeCadenceFormat,
  occupiedCadenceDayKeys,
  openCadenceSlots,
  pickCadenceSlot,
  pickerApproveDrift,
  pollUntilVideoReady,
  postCalendarDayKey,
  postCalendarIso,
  postDateKey,
  postLiveLinks,
  postMatchesMediaKind,
  postMediaKind,
  postMediaSource,
  postNeedsVideoGenerate,
  postSnippet,
  postVerifyState,
  postsNeedingVideoGenerate,
  prePublishHoldBadge,
  prePublishHoldOf,
  preflightRecordOf,
  publishHistory,
  publishNowLabel,
  queueViewsFor,
  runPreflightLabel,
  safeLinkOut,
  showsByHandCard,
  snapToCadenceSlot,
  socialDeskTabs,
  sortForView,
  sprintSummary,
  staffTitleCount,
  startOfLocalDay,
  suggestedCaption,
  suggestedCaptionForPost,
  summarizeByChannel,
  toLocalInput,
  ui,
  useSocialStaff,
  videoReadyStaffMessage,
  videoRenderOutdated
};
