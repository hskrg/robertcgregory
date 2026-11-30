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

// src/index.ts
var src_exports = {};
__export(src_exports, {
  OUTBOUND_DEFAULT_MONTHLY_CAPS: () => OUTBOUND_DEFAULT_MONTHLY_CAPS,
  SENT_BACKFILL_SINCE: () => SENT_BACKFILL_SINCE,
  buildOutboundClickUrl: () => buildOutboundClickUrl,
  buildOutboundFillMessages: () => buildOutboundFillMessages,
  buildOutboundOpenUrl: () => buildOutboundOpenUrl,
  complianceFooterLines: () => complianceFooterLines,
  consentAllowsSend: () => consentAllowsSend,
  createBrandMailDeps: () => createBrandMailDeps,
  emailDomain: () => emailDomain2,
  emptyOutboundStepStats: () => emptyOutboundStepStats,
  enrichOutboundLinkClicks: () => enrichOutboundLinkClicks,
  fillCapAllows: () => fillCapAllows,
  fillUsageLine: () => fillUsageLine,
  finalizeOutboundStepStats: () => finalizeOutboundStepStats,
  focusCallCountSql: () => focusCallCountSql,
  focusEmailDomainMatch: () => focusEmailDomainMatch,
  focusSkipError: () => focusSkipError,
  focusTouch1EmailCountSql: () => focusTouch1EmailCountSql,
  gateOutboundLiveSend: () => gateOutboundLiveSend,
  generateOutboundFill: () => generateOutboundFill,
  handleBrandMail: () => handleBrandMail,
  hostFromEmailOrUrl: () => hostFromEmailOrUrl,
  httpUrlOrNull: () => httpUrlOrNull,
  isCanadianProspect: () => isCanadianProspect,
  isDedicatedTrackingHost: () => isDedicatedTrackingHost,
  isFreeMailHost: () => isFreeMailHost,
  isLikelyTrackBot: () => isLikelyTrackBot,
  isOutboundProductionRuntime: () => isOutboundProductionRuntime,
  isPtoPtaOwnAddress: () => isPtoPtaOwnAddress,
  isSchoolOrGovHost: () => isSchoolOrGovHost,
  matchesFocusSend: () => matchesFocusSend,
  normalizeMessageId: () => normalizeMessageId,
  outboundAvoidHits: () => outboundAvoidHits,
  outboundGenerationColumnSql: () => outboundGenerationColumnSql,
  outboundListUnsubscribeHeaders: () => outboundListUnsubscribeHeaders,
  outboundMonthKey: () => outboundMonthKey,
  outboundSentGeneration: () => outboundSentGeneration,
  outboundSentListSql: () => outboundSentListSql,
  parseOutboundFillJson: () => parseOutboundFillJson,
  parseTrackingChecks: () => parseTrackingChecks,
  pavilionFocusSendGate: () => pavilionFocusSendGate,
  pavilionFocusTouchBlock: () => pavilionFocusTouchBlock,
  placesEnrichmentEnabled: () => placesEnrichmentEnabled,
  placesUsageLine: () => placesUsageLine,
  planBrandMessageSend: () => planBrandMessageSend,
  planGmailSentSync: () => planGmailSentSync,
  rate: () => rate,
  readOutboundSentGeneration: () => readOutboundSentGeneration,
  recipientDomainHasMx: () => recipientDomainHasMx,
  remainingOutboundUsage: () => remainingOutboundUsage,
  requireOutboundTrackSecret: () => requireOutboundTrackSecret,
  requireOutboundUnsubscribeSecret: () => requireOutboundUnsubscribeSecret,
  resolveOutboundClickRedirect: () => resolveOutboundClickRedirect,
  sendBrandMessage: () => sendBrandMessage,
  sendingDomainOf: () => sendingDomainOf,
  setTrackingHost: () => setTrackingHost,
  signOutboundTrackToken: () => signOutboundTrackToken,
  signOutboundUnsubscribeToken: () => signOutboundUnsubscribeToken,
  trackingCheckFromLookup: () => trackingCheckFromLookup,
  transparentGifBytes: () => transparentGifBytes,
  verifyOutboundTrackToken: () => verifyOutboundTrackToken,
  verifyOutboundUnsubscribeToken: () => verifyOutboundUnsubscribeToken,
  wrapOutboundTrackedHtml: () => wrapOutboundTrackedHtml
});
module.exports = __toCommonJS(src_exports);

// ../contracts/dist/chunk-N3ETBM74.js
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
var CUSTOMER_MARKETING_ENTITLEMENTS = {
  pavilion: {
    deliveryModel: "website-suite",
    brandLite: "included",
    fullMarketing: "paid-add-on"
  },
  businessrocket: {
    deliveryModel: "website-suite",
    brandLite: "included",
    fullMarketing: "paid-add-on"
  },
  auraflux: {
    deliveryModel: "video-workspace",
    brandLite: "none",
    fullMarketing: "paid-add-on"
  },
  // PLAT-577: RCG is a brand with its own Staff and no customer builds.
  rcg: {
    deliveryModel: "none",
    brandLite: "none",
    fullMarketing: "paid-add-on"
  }
};
function customerBrandLiteIncluded(product, _fullMarketingAddOn) {
  return CUSTOMER_MARKETING_ENTITLEMENTS[product].brandLite === "included";
}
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
  "sales.orders": def("Paid orders", "count", "up", "sales", "crm", null, "day"),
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
function cleanMarketingCopy(text3, max = 8e3) {
  return String(text3 || "").replace(/[\u2013\u2014]/g, "-").replace(/\s*[\u2013\u2014]\s*/g, ", ").replace(BANNED_RE, "").replace(/\bIn today's fast-paced world[,.]?\s*/gi, "").replace(/[ \t]{2,}/g, " ").trim().slice(0, max);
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
var MARKETING_ORG_LABELS = __spreadValues({}, MARKETING_BRAND_LABELS);
function syncMarketingOrgs() {
  const ids = MARKETING_ORG_IDS;
  ids.splice(0, ids.length, ...marketingOrgIds());
  for (const key of Object.keys(MARKETING_ORG_LABELS)) delete MARKETING_ORG_LABELS[key];
  for (const id of ids) MARKETING_ORG_LABELS[id] = marketingOrgLabel(id);
}
syncMarketingOrgs();
onClientOrgsChange(syncMarketingOrgs);
var FULL_MARKETING_SURFACES = /* @__PURE__ */ new Set([
  "social",
  "outbound",
  "ads",
  "seo-blog"
]);
function assertMarketingWriteAllowed(input) {
  if (!input.isCustomerOrg) return { ok: true };
  const product = input.product;
  const entitlement = CUSTOMER_MARKETING_ENTITLEMENTS[product];
  if (entitlement.brandLite === "none") {
    return {
      ok: false,
      error: "AuraFlux customers do not get Brand Lite or site marketing writers. Use the video product modules only."
    };
  }
  if (!customerBrandLiteIncluded(product, Boolean(input.fullMarketingAddOn))) {
    return { ok: false, error: "Brand Lite is not entitled for this customer." };
  }
  if (input.surface === "brand-kit" || input.surface === "blog" || input.surface === "drip") {
    if (input.brandLiteApprovedKit === false) {
      return {
        ok: false,
        error: "Approve a Brand Lite kit for this customer before generating marketing copy."
      };
    }
    return { ok: true };
  }
  if (FULL_MARKETING_SURFACES.has(input.surface) && !input.fullMarketingAddOn) {
    return {
      ok: false,
      error: "Full marketing add-on is required for this customer desk."
    };
  }
  if (input.brandLiteApprovedKit === false) {
    return {
      ok: false,
      error: "Approve a Brand Lite kit for this customer before generating marketing copy."
    };
  }
  return { ok: true };
}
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
var OUTBOUND_RAMP = { startPerDay: 5, stepPerDay: 3, maxPerMailbox: 50 };
var OUTBOUND_BRAND_DOMAINS = ["onpavilion.com", "businessrocket.ai", "auraflux.co", "hskrg.com"];
var OUTBOUND_BRAND_DAILY_CAP = 50;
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

// src/brand-messages.ts
function planBrandMessageSend(input) {
  const fromEmail = String(input.mailboxEmail || "").trim().toLowerCase();
  if (!fromEmail) return { ok: false, status: 409, error: "No brand mailbox is connected." };
  if (input.mailboxStatus && input.mailboxStatus !== "active") {
    return { ok: false, status: 409, error: `The brand mailbox ${fromEmail} is ${input.mailboxStatus}.` };
  }
  if (!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(input.to.trim())) {
    return { ok: false, status: 400, error: "Enter one valid recipient email address." };
  }
  const hard = mailboxCapLimit(fromEmail);
  const cap = Math.max(1, Math.min(hard, input.dailyCap && input.dailyCap > 0 ? Math.floor(input.dailyCap) : hard));
  if (input.sentToday >= cap) {
    return { ok: false, status: 429, error: `Daily cap reached for ${fromEmail} (${input.sentToday}/${cap}).` };
  }
  return { ok: true, fromEmail, source: "manual_gmail", remainingToday: cap - input.sentToday };
}
async function sendBrandMessage(deps, input) {
  const subject = input.subject.trim();
  const body = input.body.trim();
  if (!subject || !body) return { ok: false, status: 400, error: "Subject and body are required." };
  const mb = deps.mailbox;
  const sentToday = mb ? await deps.sentToday(mb.id) : 0;
  const plan = planBrandMessageSend({
    mailboxEmail: mb?.email,
    mailboxStatus: mb?.status,
    dailyCap: mb?.dailyCap,
    sentToday,
    to: input.to
  });
  if (!plan.ok || !mb) return plan.ok ? { ok: false, status: 409, error: "No brand mailbox is connected." } : plan;
  const to = input.to.trim().toLowerCase();
  let messageId;
  try {
    const sent = await deps.transport({
      from: plan.fromEmail,
      fromName: mb.fromName,
      to,
      subject,
      body,
      inReplyTo: input.inReplyTo ?? null
    });
    messageId = sent.messageId;
  } catch (err) {
    return { ok: false, status: 502, error: err instanceof Error ? err.message : "Send failed." };
  }
  await deps.recordOutbound({
    workspaceId: deps.workspaceId,
    campaignId: null,
    enrollmentId: null,
    mailboxId: mb.id,
    messageId,
    inReplyTo: input.inReplyTo ?? null,
    fromEmail: plan.fromEmail,
    toEmail: to,
    subject,
    body,
    stepIndex: null,
    variantIndex: null,
    source: plan.source
  });
  return { ok: true, fromEmail: plan.fromEmail, messageId, remainingToday: plan.remainingToday - 1 };
}
async function createBrandMailDeps(store2, workspaceId, transport) {
  const boxes = await store2.listMailboxes(workspaceId);
  const m = boxes.find((b) => b.status === "active") ?? boxes[0] ?? null;
  return {
    workspaceId,
    mailbox: m ? { id: m.id, email: m.email, fromName: m.fromName, status: m.status, dailyCap: m.dailyCap } : null,
    sentToday: async (id) => (await store2.sentTodayByMailbox([id])).get(id) ?? 0,
    transport,
    recordOutbound: (row) => store2.recordOutbound(row),
    listInbox: async (id) => (await store2.listInbox(workspaceId, null, 100)).filter((r) => r.mailboxId === id).map((r) => ({ id: r.id, direction: "in", fromEmail: r.fromEmail, toEmail: r.mailboxEmail, subject: r.subject, body: r.body, createdAt: r.createdAt })),
    listThread: (id, who) => store2.listMailboxThread(workspaceId, id, who)
  };
}
async function handleBrandMail(deps, req) {
  const mb = deps.mailbox;
  if (!mb) return { status: 409, json: { error: "No brand mailbox is connected.", from: null } };
  const from = mb.email;
  if (req.method === "GET") {
    const who = (req.query?.with || "").trim().toLowerCase();
    const items = who ? await deps.listThread(mb.id, who) : await deps.listInbox(mb.id);
    return { status: 200, json: who ? { from, thread: items } : { from, messages: items } };
  }
  const b = req.body && typeof req.body === "object" ? req.body : {};
  const res = await sendBrandMessage(deps, {
    to: String(b.to ?? ""),
    subject: String(b.subject ?? ""),
    body: String(b.body ?? ""),
    inReplyTo: b.inReplyTo ? String(b.inReplyTo) : null
  });
  return res.ok ? { status: 200, json: { ok: true, from: res.fromEmail, remainingToday: res.remainingToday } } : { status: res.status, json: { error: res.error, from } };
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
function readOutboundSentGeneration(v) {
  if (typeof v === "string") {
    try {
      return outboundSentGeneration(JSON.parse(v));
    } catch {
      return null;
    }
  }
  return outboundSentGeneration(v);
}
function outboundGenerationColumnSql(table = "outbound_messages") {
  if (!/^[a-z][a-z0-9_]*$/.test(table)) throw new Error("Invalid outbound table name");
  return `alter table ${table} add column if not exists generation_json jsonb`;
}

// src/fill.ts
function requiredDemoUrl(brandName, intent) {
  if (intent !== "customer") return null;
  if (/aura\s*flux/i.test(brandName)) return null;
  if (/business\s*rocket/i.test(brandName)) return BR_DEMO_URL;
  if (/pavilion/i.test(brandName)) return PAV_DEMO_URL;
  return null;
}
function buildOutboundFillMessages(input) {
  const voice = input.kit.voice || {};
  const icp = input.kit.icp || {};
  const pos = input.kit.positioning || {};
  const hooks = input.kit.growth?.ads?.hooks || [];
  const angles = input.kit.growth?.smm?.angles || [];
  const tones = input.kit.tokens?.toneKeywords || [];
  const system = [
    "You write short cold outreach emails for a human staffer to edit before send.",
    "Return JSON {subject, body}. Plain text only. No HTML.",
    "Under 120 words in the body. One clear CTA. Sound human and specific to the prospect.",
    "Never include a link to a pricing page, checkout, buy, subscribe, or /pricing URL.",
    "If the brand is AuraFlux or the value prop is a free trial seat, the CTA must be reply-yes only. No website links in the body.",
    requiredDemoUrl(input.kit.brandName, input.intent) ? `The body must keep this exact URL, unchanged, on its own line before the closing CTA or sign-off: ${requiredDemoUrl(input.kit.brandName, input.intent)}. It is a sample site, not a client or case study.` : "",
    `Brand: ${input.kit.brandName}.`,
    pos.statement ? `Positioning: ${pos.statement}` : "",
    pos.uvp ? `UVP: ${pos.uvp}` : "",
    icp.summary ? `ICP: ${icp.summary}` : "",
    (icp.pains || []).length ? `Pains: ${(icp.pains || []).slice(0, 4).join("; ")}` : "",
    (icp.desires || []).length ? `Desires: ${(icp.desires || []).slice(0, 4).join("; ")}` : "",
    (voice.dos || []).length ? `Voice do: ${(voice.dos || []).slice(0, 6).join("; ")}` : "",
    (voice.donts || []).length ? `Voice don't: ${(voice.donts || []).slice(0, 6).join("; ")}` : "",
    (voice.examples || []).length ? `Voice examples: ${(voice.examples || []).slice(0, 2).join(" | ")}` : "",
    tones.length ? `Tone: ${tones.slice(0, 8).join(", ")}` : "",
    hooks.length ? `Hooks to lean on: ${hooks.slice(0, 4).join("; ")}` : "",
    angles.length ? `Angles: ${angles.slice(0, 4).join("; ")}` : "",
    input.valueProp.trim() ? `Staff value prop: ${input.valueProp.trim()}` : "",
    input.brandBlock || "",
    input.intentBlock || "",
    input.generation?.block ? input.generation.block.replace(/\s*\n+\s*/g, " ") : "",
    `Intent: ${input.intent}.`,
    typeof input.stepIndex === "number" && input.stepIndex > 0 ? `This is follow-up step ${input.stepIndex + 1}. Be shorter. Reference a prior note without guilt.` : "This is the first touch.",
    ...HOUSE_STYLE_SYSTEM_LINES
  ].filter(Boolean).join(" ");
  const user = JSON.stringify({
    prospect: {
      email: input.prospect.email,
      firstName: input.prospect.firstName,
      lastName: input.prospect.lastName,
      company: input.prospect.company,
      title: input.prospect.title,
      city: input.prospect.city,
      website: input.prospect.website,
      fields: input.prospect.fields || {}
    },
    seedSubject: input.seedSubject || "",
    seedBody: input.seedBody || ""
  });
  return { system, user };
}
function parseOutboundFillJson(raw) {
  try {
    const parsed = JSON.parse(raw);
    const subject = cleanMarketingCopy(String(parsed.subject || ""), 300);
    const body = cleanMarketingCopy(String(parsed.body || ""), 8e3);
    if (!subject || !body) return null;
    return { subject, body };
  } catch {
    return null;
  }
}
function outboundAvoidHits(text, terms) {
  const lower = text.toLowerCase();
  return [...new Set((terms || []).map((t) => t.trim()).filter((t) => t.length >= 3 && lower.includes(t.toLowerCase())))];
}
async function generateOutboundFill(input) {
  if (input.marketingGate) {
    const gate = assertMarketingWriteAllowed(input.marketingGate);
    if (!gate.ok) return { ok: false, error: gate.error };
  }
  const key = input.openaiKey.trim();
  if (!key) return { ok: false, error: "OPENAI_API_KEY is missing on this deploy." };
  const { system, user } = buildOutboundFillMessages(input);
  const doFetch = input.fetch || fetch;
  const res = await doFetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: input.model || "gpt-4o-mini",
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user }
      ]
    })
  });
  if (!res.ok) return { ok: false, error: "Fill model request failed. Try again." };
  const data = await res.json();
  const parsed = parseOutboundFillJson(data.choices?.[0]?.message?.content || "");
  if (!parsed) return { ok: false, error: "Fill returned empty copy. Try again." };
  const demoUrl = requiredDemoUrl(input.kit.brandName, input.intent);
  if (demoUrl && !parsed.body.includes(demoUrl)) {
    return { ok: false, error: `Fill dropped the demo link ${demoUrl}. Try again.` };
  }
  const hits = outboundAvoidHits(`${parsed.subject}
${parsed.body}`, input.generation?.avoidTerms);
  if (hits.length) {
    return { ok: false, error: `Fill used a banned or must-avoid term (${hits.join(", ")}). Try again.` };
  }
  return { ok: true, subject: parsed.subject, body: parsed.body };
}

// src/track.ts
var import_node_crypto = require("crypto");
var TRANSPARENT_GIF = Buffer.from(
  "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  "base64"
);
function transparentGifBytes() {
  return TRANSPARENT_GIF;
}
function b64url(buf) {
  return buf.toString("base64url");
}
function fromB64url(s) {
  return Buffer.from(s, "base64url");
}
function signOutboundTrackToken(payload, secret) {
  const body = b64url(Buffer.from(JSON.stringify(payload), "utf8"));
  const sig = (0, import_node_crypto.createHmac)("sha256", secret).update(`outbound:${body}`).digest();
  return `${body}.${b64url(sig)}`;
}
function verifyOutboundTrackToken(token, secret) {
  const parts = String(token || "").split(".");
  if (parts.length !== 2) return null;
  const [body, sigB64] = parts;
  if (!body || !sigB64) return null;
  const expected = (0, import_node_crypto.createHmac)("sha256", secret).update(`outbound:${body}`).digest();
  let got;
  try {
    got = fromB64url(sigB64);
  } catch {
    return null;
  }
  if (got.length !== expected.length || !(0, import_node_crypto.timingSafeEqual)(got, expected)) return null;
  try {
    const parsed = JSON.parse(fromB64url(body).toString("utf8"));
    if (parsed?.v !== 1 || !parsed.messageId || !parsed.workspaceId) return null;
    return parsed;
  } catch {
    return null;
  }
}
var HREF_RE = /href\s*=\s*(["'])(https?:\/\/[^"']+)\1/gi;
var BARE_URL_RE = /(^|[\s(])(https?:\/\/[^\s)<]+)/gi;
function wrapOutboundTrackedHtml(opts) {
  let html = String(opts.body || "").trim();
  if (!/<[a-zA-Z]/.test(html)) {
    html = html.split(/\n/).map((line) => line.trimEnd()).join("<br>\n");
  } else {
    html = html.replace(/\n/g, "<br>\n");
  }
  html = html.replace(HREF_RE, (_m, quote, url) => {
    if (/\/unsubscribe/i.test(url)) return `href=${quote}${url}${quote}`;
    return `href=${quote}${opts.clickWrap(url)}${quote}`;
  });
  html = html.replace(BARE_URL_RE, (full, prefix, url) => {
    if (/\/unsubscribe/i.test(url)) return full;
    if (full.includes("href=")) return full;
    return `${prefix}<a href="${opts.clickWrap(url)}">${url}</a>`;
  });
  const pixel = `<img src="${opts.openPixelUrl}" width="1" height="1" alt="" style="display:block;width:1px;height:1px;border:0" />`;
  return `${html}
${pixel}`;
}
function buildOutboundClickUrl(base, token, targetUrl) {
  const u = new URL(base);
  u.searchParams.set("e", token);
  u.searchParams.set("u", targetUrl);
  return u.toString();
}
function buildOutboundOpenUrl(base, token) {
  const u = new URL(base);
  u.searchParams.set("e", token);
  return u.toString();
}
function httpUrlOrNull(raw) {
  try {
    const u = new URL(String(raw || "").trim());
    if (u.protocol === "http:" || u.protocol === "https:") return u.toString();
    return null;
  } catch {
    return null;
  }
}
function resolveOutboundClickRedirect(token, queryUrl, secret) {
  const payload = verifyOutboundTrackToken(token, secret);
  if (!payload?.url) return null;
  const signed = httpUrlOrNull(payload.url);
  if (!signed) return null;
  const q = String(queryUrl || "").trim();
  if (q) {
    const queried = httpUrlOrNull(q);
    if (!queried || queried !== signed) return null;
  }
  return { payload, dest: signed };
}

// src/metrics.ts
function rate(part, whole) {
  if (!whole || whole <= 0) return 0;
  return Math.round(part / whole * 1e3) / 10;
}
function emptyOutboundStepStats(stepIndex = 0) {
  return {
    stepIndex,
    sent: 0,
    opened: 0,
    clicked: 0,
    uniqueClicks: 0,
    unsubscribed: 0,
    bounced: 0,
    openRate: 0,
    clickRate: 0,
    uniqueClickRate: 0,
    linkClicks: []
  };
}
function finalizeOutboundStepStats(s) {
  return {
    ...s,
    openRate: rate(s.opened, s.sent),
    clickRate: rate(s.clicked, s.sent),
    uniqueClickRate: rate(s.uniqueClicks || s.clicked, s.sent),
    linkClicks: [...s.linkClicks || []].sort((a, b) => b.count - a.count)
  };
}
function enrichOutboundLinkClicks(links, sent) {
  return links.map((l) => ({
    url: l.url,
    count: l.count,
    uniqueCtr: rate(l.count, sent)
  }));
}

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
function complianceFooterLines(input) {
  const lines = ["", "--", input.senderCompany.trim(), input.postalAddress.trim()];
  if (input.canadian) {
    const contact = String(input.contactLine || "").trim();
    if (contact) lines.push(contact);
  }
  lines.push(`Not a fit? Unsubscribe here: ${input.unsubscribeUrl}`);
  return lines;
}

// src/bots.ts
var SCANNER_UA = /googleimageproxy|yahoo.*mail|proofpoint|barracuda|mimecast|messagelabs|outlook-i\.office365|superhuman|mailscanner|prefetch|url.?scan|security.?scan|bot|crawler|spider/i;
function isLikelyTrackBot(input) {
  const ua = String(input.userAgent || "");
  if (ua && SCANNER_UA.test(ua)) return true;
  if (input.sentAtMs != null) {
    const age = (input.nowMs ?? Date.now()) - input.sentAtMs;
    if (age >= 0 && age < 6e4) return true;
  }
  return false;
}

// src/unsubscribe.ts
var import_node_crypto2 = require("crypto");
function tokenKey(secret) {
  return (0, import_node_crypto2.createHash)("sha256").update(`outbound-unsub:${secret}`).digest();
}
function sign(payload, secret) {
  return (0, import_node_crypto2.createHmac)("sha256", tokenKey(secret)).update(payload).digest("base64url").slice(0, 32);
}
function signOutboundUnsubscribeToken(workspaceId, email, secret) {
  if (!secret) throw new Error("Unsubscribe secret is required.");
  const payload = Buffer.from(`${workspaceId}
${email.trim().toLowerCase()}`).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}
function verifyOutboundUnsubscribeToken(token, secrets) {
  const [payload, sig, extra] = String(token || "").split(".");
  if (!payload || !sig || extra !== void 0) return null;
  const got = Buffer.from(sig);
  let matched = false;
  for (const secret of secrets) {
    if (!secret) continue;
    const want = Buffer.from(sign(payload, secret));
    if (got.length === want.length && (0, import_node_crypto2.timingSafeEqual)(got, want)) {
      matched = true;
      break;
    }
  }
  if (!matched) return null;
  const [workspaceId, email] = Buffer.from(payload, "base64url").toString("utf8").split("\n");
  if (!workspaceId || !email || !email.includes("@")) return null;
  return { workspaceId, email };
}
function outboundListUnsubscribeHeaders(url) {
  return {
    "List-Unsubscribe": `<${url}>`,
    "List-Unsubscribe-Post": "List-Unsubscribe=One-Click"
  };
}

// src/secrets.ts
function isOutboundProductionRuntime(env = process.env) {
  return env.VERCEL_ENV === "production" || env.NODE_ENV === "production";
}
function requireOutboundTrackSecret(env = process.env) {
  const secret = env.OUTBOUND_TRACK_SECRET?.trim() || env.OUTBOUND_UNSUBSCRIBE_SECRET?.trim() || env.ACCOUNT_SESSION_SECRET?.trim() || env.CRON_SECRET?.trim() || "";
  if (!secret) {
    if (isOutboundProductionRuntime(env)) {
      throw new Error("OUTBOUND_TRACK_SECRET is not set. Tracking tokens cannot be signed in production.");
    }
    return "dev-outbound-track";
  }
  return secret;
}
function requireOutboundUnsubscribeSecret(env = process.env) {
  const secret = env.OUTBOUND_UNSUBSCRIBE_SECRET?.trim() || env.ACCOUNT_SESSION_SECRET?.trim() || env.CRON_SECRET?.trim() || "";
  if (!secret) {
    if (isOutboundProductionRuntime(env)) {
      throw new Error("OUTBOUND_UNSUBSCRIBE_SECRET is not set. Unsubscribe tokens cannot be signed in production.");
    }
    return "dev-outbound-unsubscribe";
  }
  return secret;
}

// src/usage.ts
var OUTBOUND_DEFAULT_MONTHLY_CAPS = {
  fill: 500,
  places: 0
};
function outboundMonthKey(d = /* @__PURE__ */ new Date()) {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}
function remainingOutboundUsage(limit, used) {
  return Math.max(0, limit - Math.max(0, used));
}
function placesEnrichmentEnabled() {
  return false;
}
function fillUsageLine(used, cap = OUTBOUND_DEFAULT_MONTHLY_CAPS.fill) {
  return `Fill ${Math.max(0, Math.floor(used))} of ${cap} this month`;
}
function placesUsageLine() {
  return "Places is off. Cap 0.";
}
function fillCapAllows(used, cap = OUTBOUND_DEFAULT_MONTHLY_CAPS.fill) {
  const n = Math.max(0, Math.floor(used));
  if (n >= cap) return { ok: false, message: `Fill cap reached. ${n} of ${cap} this month.` };
  return { ok: true };
}

// src/tracking-gate.ts
function sendingDomainOf(email) {
  const domain = String(email || "").split("@")[1]?.trim().toLowerCase().replace(/\.$/, "") || "";
  return domain;
}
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
function trackingCheckFromLookup(input) {
  const host = String(input.host || "").trim().toLowerCase();
  const checkedAt = String(input.checkedAt || "");
  if (input.cnames.length > 0) return { host, record: "CNAME", ok: true, checkedAt };
  if (input.addresses.length > 0) return { host, record: "A", ok: true, checkedAt };
  return { host, record: "CNAME", ok: false, checkedAt };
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
function gateOutboundLiveSend(input) {
  const domain = sendingDomainOf(input.sendingEmail);
  if (!domain) {
    return { ok: false, message: "Live send refused. The From address has no sending domain." };
  }
  const check = input.checks?.[domain];
  if (!check?.host) {
    return {
      ok: false,
      message: `Live send refused. ${domain} has no tracking host. Add one in Settings and record a passed CNAME or A check.`
    };
  }
  if (!isDedicatedTrackingHost(check.host, domain)) {
    return {
      ok: false,
      message: `Live send refused. The tracking host for ${domain} must be a subdomain of that sending domain.`
    };
  }
  const passed = check.ok === true && (check.record === "CNAME" || check.record === "A") && Boolean(check.checkedAt);
  if (!passed) {
    return {
      ok: false,
      message: `Live send refused. ${domain} needs a passed CNAME or A check on ${check.host} before a live send.`
    };
  }
  return { ok: true, host: check.host };
}

// src/domain-match.ts
var FREE_MAIL = /* @__PURE__ */ new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.uk",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "msn.com",
  "aol.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "proton.me",
  "protonmail.com",
  "pm.me",
  "mail.com",
  "gmx.com",
  "gmx.net",
  "yandex.com",
  "yandex.ru",
  "yahoo.ca",
  "hotmail.co.uk",
  "outlook.co.uk",
  "live.co.uk"
]);
var PLATFORM_HOSTS = [
  "kick.com",
  "twitch.tv",
  "youtube.com",
  "youtu.be",
  "tiktok.com",
  "instagram.com",
  "x.com",
  "twitter.com",
  "facebook.com",
  "fb.com",
  "threads.net",
  "linkedin.com",
  "linktr.ee",
  "linktree.com",
  "beacons.ai",
  "bio.link",
  "stan.store",
  "patreon.com",
  "discord.com",
  "discord.gg",
  "rumble.com",
  "snapchat.com",
  "spotify.com",
  "soundcloud.com",
  "vimeo.com",
  "github.com",
  "reddit.com",
  "pinterest.com",
  "onlyfans.com",
  "ko-fi.com",
  "substack.com",
  "beehiiv.com"
];
function stripWww(host) {
  return host.replace(/^www\./i, "").toLowerCase();
}
function hostFromEmailOrUrl(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (s.includes("@") && !s.includes("/") && !/^https?:/i.test(s)) {
    const host = s.split("@").pop() || "";
    return stripWww(host);
  }
  try {
    const withProto = /^https?:\/\//i.test(s) ? s : `https://${s}`;
    return stripWww(new URL(withProto).hostname);
  } catch {
    return stripWww(s.replace(/^https?:\/\//i, "").split("/")[0] || "");
  }
}
function brandLabel(host) {
  const left = (host.split(".")[0] || "").toLowerCase();
  return left.replace(/(llc|inc|corp|company|co)$/i, "");
}
function sameOrgDomain(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  if (a.endsWith(`.${b}`) || b.endsWith(`.${a}`)) return true;
  const la = brandLabel(a);
  const lb = brandLabel(b);
  return la.length >= 8 && la === lb;
}
function isPlatformHost(host) {
  return PLATFORM_HOSTS.some((platform) => host === platform || host.endsWith(`.${platform}`));
}
function isFreeMailHost(host) {
  return FREE_MAIL.has(host.trim().toLowerCase());
}
function focusEmailDomainMatch(input) {
  const emailHost = hostFromEmailOrUrl(input.email);
  if (!emailHost) {
    return { ok: false, message: "Prospect email has no domain.", emailHost: "", companyHost: "" };
  }
  if (FREE_MAIL.has(emailHost)) return { ok: true };
  const companyHost = hostFromEmailOrUrl(input.companyDomain) || hostFromEmailOrUrl(input.website) || "";
  if (!companyHost || isPlatformHost(companyHost)) return { ok: true };
  if (sameOrgDomain(emailHost, companyHost)) return { ok: true };
  return {
    ok: false,
    message: `Email domain ${emailHost} does not match company site ${companyHost}. Skip this lead or fix the address before sending.`,
    emailHost,
    companyHost
  };
}
function focusSkipError(message) {
  const err = new Error(message);
  err.status = 422;
  err.action = "skip";
  return err;
}

// src/recipient-mx.ts
var import_promises = require("dns/promises");
var cache = /* @__PURE__ */ new Map();
function emailDomain2(email) {
  const host = String(email || "").trim().toLowerCase().split("@")[1];
  return host && host.includes(".") ? host : null;
}
async function recipientDomainHasMx(email, resolver = import_promises.resolveMx) {
  const host = emailDomain2(email);
  if (!host) return false;
  if (resolver !== import_promises.resolveMx) {
    return resolver(host).then((records) => Array.isArray(records) && records.length > 0).catch(() => false);
  }
  let pending = cache.get(host);
  if (!pending) {
    pending = (0, import_promises.resolveMx)(host).then((records) => Array.isArray(records) && records.length > 0).catch(() => false);
    cache.set(host, pending);
  }
  return pending;
}

// src/pavilion-focus-block.ts
var VENDOR_HOSTS = ["rokkitwear.com"];
function hostOfEmail(email) {
  const at = email.lastIndexOf("@");
  if (at < 0) return "";
  return email.slice(at + 1).trim().toLowerCase().replace(/^www\./, "");
}
function hostOfUrl(raw) {
  const text = (raw || "").trim().toLowerCase();
  if (!text) return "";
  const withScheme = /^https?:\/\//.test(text) ? text : `https://${text}`;
  try {
    return new URL(withScheme).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}
function isVendorHost(host) {
  return VENDOR_HOSTS.some((v) => host === v || host.endsWith(`.${v}`));
}
function isSchoolOrGovHost(host) {
  if (!host) return false;
  if (/\.(gov|mil|edu)$/.test(host)) return true;
  if (host.includes(".k12.") || /\.k12\.[a-z]{2}\.us$/.test(host)) return true;
  if (/(^|\.)(lcps|fcps|mcpsmd|mcps|apsva|pwcs|pgcps|bcps)\./.test(host)) return true;
  if (/(^|\.)(kippdc|kipp|successacademies|uncommonschools|achievementfirst|ideapublicschools|yesprep|dcpcsb)\./.test(
    host
  )) {
    return true;
  }
  if (/school|elementary|middle|academy|charter|montessori|pcs/.test(host) && !/pto|pta|ptsa/.test(host)) {
    return true;
  }
  return false;
}
function isPtoPtaOwnAddress(email) {
  const host = hostOfEmail(email);
  const local = email.split("@")[0]?.toLowerCase() ?? "";
  return /(pto|pta|ptsa)/.test(host) || /(pto|pta|ptsa)/.test(local);
}
function looksInstitutional(company, website) {
  const site = hostOfUrl(website);
  if (isSchoolOrGovHost(site) || isVendorHost(site)) return true;
  const blob = `${company || ""} ${website || ""}`.toLowerCase();
  return /school district|public schools|county school|city school|board of education|elementary|middle school|high school|\bpto\b|\bpta\b|\bptsa\b|city of |county of |\.gov|\.k12/.test(
    blob
  );
}
function pavilionFocusTouchBlock(input) {
  const email = input.email.trim().toLowerCase();
  const host = hostOfEmail(email);
  if (!host) {
    return { ok: false, message: "Prospect email has no domain. Skip this lead." };
  }
  if (isVendorHost(host)) {
    return {
      ok: false,
      message: `Vendor inbox ${email} cannot be emailed. Only the PTO, PTA, or PTSA address may be emailed.`
    };
  }
  if (isSchoolOrGovHost(host)) {
    return {
      ok: false,
      message: `School, district, or government address ${email} cannot be emailed. Only the PTO, PTA, or PTSA address may be emailed.`
    };
  }
  if (looksInstitutional(input.company, input.website) && !isPtoPtaOwnAddress(email)) {
    return {
      ok: false,
      message: "Only the PTO, PTA, or PTSA address may be emailed. This address is the school, district, government, or a vendor."
    };
  }
  return { ok: true };
}
function pavilionFocusSendGate(input) {
  const blocked = pavilionFocusTouchBlock(input);
  if (!blocked.ok) return blocked;
  const email = input.email.trim().toLowerCase();
  if (isPtoPtaOwnAddress(email) || isFreeMailHost(hostOfEmail(email))) return { ok: true };
  const domain = focusEmailDomainMatch({
    email,
    website: input.website,
    company: input.company,
    companyDomain: input.companyDomain
  });
  if (!domain.ok) return { ok: false, message: domain.message };
  return { ok: true };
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
var IDENT = /^[a-z_][a-z0-9_]*$/;
function ident(name) {
  if (!IDENT.test(name)) throw new Error("Bad table name");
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
  const messages = ident(t.messages);
  const prospects = ident(t.prospects);
  const suppressions = ident(t.suppressions);
  const failures = ident(t.failures);
  const activities = ident(t.activities);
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
    const events = ident(t.dripEvents);
    const optins = ident(t.dripOptins);
    const steps = ident(t.dripSteps);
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
var SENT_BACKFILL_SINCE = "2026-11-01";

// src/focus-velocity.ts
var IDENT2 = /^[a-z_][a-z0-9_]*$/;
function ident2(name) {
  if (!IDENT2.test(name)) throw new Error("Bad table name");
  return name;
}
function msgidNorm(expr) {
  return `lower(replace(replace(coalesce(${expr}, ''), '<', ''), '>', ''))`;
}
function focusTouch1EmailCountSql(t) {
  const sends = ident2(t.sends);
  const messages = ident2(t.messages);
  return `
    select count(*)::text as n
      from ${sends} s
      join ${messages} m
        on m.workspace_id = $1
       and m.direction = 'out'
       and m.source = 'focus'
       and ${msgidNorm("m.message_id")} = ${msgidNorm("s.message_id")}
     where s.step_index = 0
       and s.enrollment_id like ('focus:' || $1 || ':%')
       and (m.created_at at time zone 'America/New_York')::date
           = (now() at time zone 'America/New_York')::date`;
}
function focusCallCountSql(t) {
  const activities = ident2(t.activities);
  return `
    select count(*)::text as n
      from ${activities} a
     where a.workspace_id = $1
       and a.kind = 'call'
       and (a.created_at at time zone 'America/New_York')::date
           = (now() at time zone 'America/New_York')::date`;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  OUTBOUND_DEFAULT_MONTHLY_CAPS,
  SENT_BACKFILL_SINCE,
  buildOutboundClickUrl,
  buildOutboundFillMessages,
  buildOutboundOpenUrl,
  complianceFooterLines,
  consentAllowsSend,
  createBrandMailDeps,
  emailDomain,
  emptyOutboundStepStats,
  enrichOutboundLinkClicks,
  fillCapAllows,
  fillUsageLine,
  finalizeOutboundStepStats,
  focusCallCountSql,
  focusEmailDomainMatch,
  focusSkipError,
  focusTouch1EmailCountSql,
  gateOutboundLiveSend,
  generateOutboundFill,
  handleBrandMail,
  hostFromEmailOrUrl,
  httpUrlOrNull,
  isCanadianProspect,
  isDedicatedTrackingHost,
  isFreeMailHost,
  isLikelyTrackBot,
  isOutboundProductionRuntime,
  isPtoPtaOwnAddress,
  isSchoolOrGovHost,
  matchesFocusSend,
  normalizeMessageId,
  outboundAvoidHits,
  outboundGenerationColumnSql,
  outboundListUnsubscribeHeaders,
  outboundMonthKey,
  outboundSentGeneration,
  outboundSentListSql,
  parseOutboundFillJson,
  parseTrackingChecks,
  pavilionFocusSendGate,
  pavilionFocusTouchBlock,
  placesEnrichmentEnabled,
  placesUsageLine,
  planBrandMessageSend,
  planGmailSentSync,
  rate,
  readOutboundSentGeneration,
  recipientDomainHasMx,
  remainingOutboundUsage,
  requireOutboundTrackSecret,
  requireOutboundUnsubscribeSecret,
  resolveOutboundClickRedirect,
  sendBrandMessage,
  sendingDomainOf,
  setTrackingHost,
  signOutboundTrackToken,
  signOutboundUnsubscribeToken,
  trackingCheckFromLookup,
  transparentGifBytes,
  verifyOutboundTrackToken,
  verifyOutboundUnsubscribeToken,
  wrapOutboundTrackedHtml
});
