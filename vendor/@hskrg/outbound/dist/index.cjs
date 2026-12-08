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
  OUTBOUND_COPY_GENERATOR: () => OUTBOUND_COPY_GENERATOR,
  OUTBOUND_DEFAULT_MONTHLY_CAPS: () => OUTBOUND_DEFAULT_MONTHLY_CAPS,
  OUTBOUND_FILL_COPY_RULES: () => OUTBOUND_FILL_COPY_RULES,
  OUTBOUND_FROM_NAME_MAX: () => OUTBOUND_FROM_NAME_MAX,
  OUTBOUND_PACKAGE_VERSION: () => OUTBOUND_PACKAGE_VERSION,
  OUTBOUND_PREFLIGHT_TARGET: () => OUTBOUND_PREFLIGHT_TARGET,
  OUTBOUND_WRITER_DESK: () => OUTBOUND_WRITER_DESK,
  SENT_BACKFILL_SINCE: () => SENT_BACKFILL_SINCE,
  WRITING_JOBS_SQL: () => WRITING_JOBS_SQL,
  announcePreflight: () => announcePreflight,
  appendOutboundSignature: () => appendOutreachSignature,
  applyOutboundWriterCopy: () => applyOutboundWriterCopy,
  buildOutboundClickUrl: () => buildOutboundClickUrl,
  buildOutboundFillMessages: () => buildOutboundFillMessages,
  buildOutboundOpenUrl: () => buildOutboundOpenUrl,
  checkOutboundAutoApprove: () => checkOutboundAutoApprove,
  complianceFooterLines: () => complianceFooterLines,
  consentAllowsSend: () => consentAllowsSend,
  createBrandMailDeps: () => createBrandMailDeps,
  emailDomain: () => emailDomain2,
  emptyOutboundStepStats: () => emptyOutboundStepStats,
  enrichOutboundLinkClicks: () => enrichOutboundLinkClicks,
  fillCapAllows: () => fillCapAllows,
  fillUsageLine: () => fillUsageLine,
  finalizeOutboundStepStats: () => finalizeOutboundStepStats,
  finishOutboundFill: () => finishOutboundFill,
  focusCallCountSql: () => focusCallCountSql,
  focusEmailDomainMatch: () => focusEmailDomainMatch,
  focusSkipError: () => focusSkipError,
  focusTouch1EmailCountSql: () => focusTouch1EmailCountSql,
  gateOutboundLiveSend: () => gateOutboundLiveSend,
  gateOutboundSend: () => gateOutboundSend,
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
  mailboxFromNameSaveBody: () => mailboxFromNameSaveBody,
  matchesFocusSend: () => matchesFocusSend,
  memoryWritingJobsDb: () => memoryWritingJobsDb,
  normalizeMessageId: () => normalizeMessageId,
  outboundAvoidHits: () => outboundAvoidHits,
  outboundBrandRules: () => outboundBrandRules,
  outboundCauseContext: () => outboundCauseContext,
  outboundConsentRefusal: () => outboundConsentRefusal,
  outboundCopyItemId: () => outboundCopyItemId,
  outboundCopyRefusal: () => outboundCopyRefusal,
  outboundFillRewrite: () => outboundFillRewrite,
  outboundFromDisplayName: () => outboundFromDisplayName,
  outboundGenerationColumnSql: () => outboundGenerationColumnSql,
  outboundListUnsubscribeHeaders: () => outboundListUnsubscribeHeaders,
  outboundMonthKey: () => outboundMonthKey,
  outboundPreflightRegistry: () => outboundPreflightRegistry,
  outboundSendRefusalText: () => outboundSendRefusalText,
  outboundSentGeneration: () => outboundSentGeneration,
  outboundSentListSql: () => outboundSentListSql,
  parseOutboundCopyItemId: () => parseOutboundCopyItemId,
  parseOutboundFillJson: () => parseOutboundFillJson,
  parseTrackingChecks: () => parseTrackingChecks,
  pavilionFocusSendGate: () => pavilionFocusSendGate,
  pavilionFocusTouchBlock: () => pavilionFocusTouchBlock,
  placesEnrichmentEnabled: () => placesEnrichmentEnabled,
  placesUsageLine: () => placesUsageLine,
  planBrandMessageSend: () => planBrandMessageSend,
  planGmailSentSync: () => planGmailSentSync,
  preflightOutboundCopy: () => preflightOutboundCopy,
  queueOutboundWriterJobs: () => queueOutboundWriterJobs,
  rate: () => rate,
  readOutboundSentGeneration: () => readOutboundSentGeneration,
  readWriterHistory: () => readWriterHistory,
  readWritingJob: () => readWritingJob,
  recipientDomainHasMx: () => recipientDomainHasMx,
  remainingOutboundUsage: () => remainingOutboundUsage,
  requireOutboundTrackSecret: () => requireOutboundTrackSecret,
  requireOutboundUnsubscribeSecret: () => requireOutboundUnsubscribeSecret,
  resolveOutboundClickRedirect: () => resolveOutboundClickRedirect,
  runOutboundWriterJobs: () => runOutboundWriterJobs,
  sendBrandMessage: () => sendBrandMessage,
  sendingDomainOf: () => sendingDomainOf,
  setTrackingHost: () => setTrackingHost,
  signOutboundTrackToken: () => signOutboundTrackToken,
  signOutboundUnsubscribeToken: () => signOutboundUnsubscribeToken,
  sweepOutboundWriterJobs: () => sweepOutboundWriterJobs,
  trackingCheckFromLookup: () => trackingCheckFromLookup,
  transparentGifBytes: () => transparentGifBytes,
  validateOutboundFromName: () => validateOutboundFromName,
  verifyOutboundTrackToken: () => verifyOutboundTrackToken,
  verifyOutboundUnsubscribeToken: () => verifyOutboundUnsubscribeToken,
  wrapOutboundTrackedHtml: () => wrapOutboundTrackedHtml,
  writerAutoApprovedNote: () => writerAutoApprovedNote,
  writingJobsReady: () => writingJobsReady
});
module.exports = __toCommonJS(src_exports);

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
function cleanMarketingCopy(text3, max = 8e3) {
  return String(text3 || "").replace(/[\u2013\u2014]/g, "-").replace(/\s*[\u2013\u2014]\s*/g, ", ").replace(BANNED_RE, "").replace(/\bIn today's fast-paced world[,.]?\s*/gi, "").replace(/[ \t]{2,}/g, " ").trim().slice(0, max);
}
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

// ../preflight/dist/index.js
var PREFLIGHT_BLOCKER_LABEL = {
  "source-material": "source material",
  "missing-asset": "missing asset",
  "channel-or-brand-rule": "a channel or brand rule",
  "account-or-connection": "an account or connection problem",
  "missing-generator-option": "a missing generator option",
  unknown: "an unknown cause"
};
function directivesKey(directives) {
  const one = (d2) => `${d2.kind}{${Object.keys(d2.set).sort().map((k) => `${k}=${JSON.stringify(d2.set[k])}`).join(",")}}`;
  return [...new Set(directives.map(one))].sort().join(";");
}
function assertPreflightCheck(check) {
  const where = `Preflight check ${check?.id || "(no id)"}`;
  if (!check || typeof check.id !== "string" || !/^[a-z0-9][a-z0-9.-]*$/.test(check.id)) throw new Error(`${where}: id must be lowercase dotted words.`);
  if (!Number.isInteger(check.version) || check.version < 1) throw new Error(`${where}: version must be a positive integer.`);
  if (!check.title?.trim()) throw new Error(`${where}: needs a title.`);
  if (!check.howToPass?.trim()) throw new Error(`${where}: needs a plain-language howToPass.`);
  if (!check.manualFix?.trim()) throw new Error(`${where}: needs a suggested manualFix.`);
  if (!check.appliesTo?.kinds?.length) throw new Error(`${where}: appliesTo.kinds is empty.`);
  if (typeof check.run !== "function") throw new Error(`${where}: run is not a function.`);
  if (!Array.isArray(check.ladder) || check.ladder.length !== 3) throw new Error(`${where}: the ladder needs exactly 3 steps.`);
  const keys = check.ladder.map((s, i) => {
    if (!s.label?.trim()) throw new Error(`${where}: ladder step ${i + 1} needs a label.`);
    if (!s.directives?.length) throw new Error(`${where}: ladder step ${i + 1} has no directives.`);
    return directivesKey(s.directives);
  });
  if (new Set(keys).size !== 3) throw new Error(`${where}: the 3 ladder steps must be different.`);
}
function preflightSourceApplies(check, source) {
  const list = check.appliesTo.sources;
  if (!list?.length) return true;
  return Boolean(source) && list.includes(String(source));
}
function preflightSourceNotApplicableReason(source, label) {
  const words = label ? label(source) : String(source || "unknown source").replace(/-/g, " ");
  return `Not applicable: ${words}.`;
}
function createPreflightRegistry(checks = [], opts = {}) {
  const byId = /* @__PURE__ */ new Map();
  const scope = (check) => {
    if (!check.appliesTo.sources?.length) return check;
    if (!opts.sourceOf) throw new Error(`Preflight check ${check.id}: appliesTo.sources needs a registry with sourceOf.`);
    const sourceOf = opts.sourceOf;
    const run = check.run.bind(check);
    return {
      ...check,
      run: (input) => {
        const source = sourceOf(input);
        if (preflightSourceApplies(check, source)) return run(input);
        return { pass: true, notApplicable: true, reason: preflightSourceNotApplicableReason(source, opts.sourceLabel) };
      }
    };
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
        (c) => c.appliesTo.kinds.includes(kind) && (!c.appliesTo.channels?.length || ch && c.appliesTo.channels.includes(ch))
      );
    }
  };
  for (const c of checks) registry.register(c);
  return registry;
}
var PREFLIGHT_CAUSE_MAX = 30;
var PREFLIGHT_CAUSE_ATTEMPTS_MAX = 20;
var INPUT_KEYS_MAX = 12;
function cut(text, max) {
  return String(text ?? "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[email]").slice(0, max);
}
function safeCauseInputs(raw) {
  const out = {};
  for (const [k, v] of Object.entries(raw || {})) {
    if (Object.keys(out).length >= INPUT_KEYS_MAX) break;
    const key = String(k).slice(0, 40);
    if (v === null || typeof v === "boolean") out[key] = v;
    else if (typeof v === "number") {
      if (Number.isFinite(v)) out[key] = Math.round(v * 100) / 100;
    } else if (typeof v === "string") {
      if (v.length <= 40 && !v.includes("@") && !/\d{7,}/.test(v)) out[key] = v;
    }
  }
  return out;
}
function safeCauseMeasured(v) {
  if (v === null || v === void 0) return null;
  if (typeof v === "boolean") return v;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v !== "string") return null;
  if (v.length > 40 || v.includes("@") || /\d{7,}/.test(v)) return null;
  return cut(v, 40);
}
function safeCauseLimit(v) {
  const out = safeCauseMeasured(v);
  return typeof out === "boolean" ? String(out) : out;
}
function scrubCause(c) {
  return {
    ...c,
    title: cut(c.title, 120),
    desk: cut(c.desk, 40),
    brand: cut(c.brand, 60),
    workspace: cut(c.workspace, 80),
    itemId: cut(c.itemId, 120),
    generator: safeGenerator(c.generator),
    inputs: safeCauseInputs(c.inputs),
    measured: safeCauseMeasured(c.measured),
    limit: safeCauseLimit(c.limit),
    reason: cut(c.reason, 200),
    attempts: (c.attempts || []).map((s) => {
      const out = { ...s, changed: cut(s.changed, 200) };
      if ("measured" in s) out.measured = safeCauseMeasured(s.measured);
      if ("reason" in s) out.reason = cut(s.reason, 200);
      return out;
    })
  };
}
function safeGenerator(g) {
  if (!g || typeof g !== "object") return null;
  const r = g;
  const fn = cut(r.fn, 80).trim();
  if (!fn) return null;
  const opt = (k, max = 80) => typeof r[k] === "string" && String(r[k]).trim() ? { [k]: cut(r[k], max).trim() } : {};
  return { fn, ...opt("pkg"), ...opt("version", 40), ...opt("template"), ...opt("promptHash", 64), ...opt("model", 60) };
}
function preflightCausesFromAttempts(opts) {
  const ctx = opts.context || {};
  const causes = /* @__PURE__ */ new Map();
  for (const a of opts.attempts) {
    const failing = new Map(a.failures.map((f) => [f.checkId, f]));
    for (const [id, cause] of causes) {
      const step3 = a.steps.find((s) => s.checkId === id);
      const still = failing.get(id);
      cause.attempts.push({
        via: "retry",
        n: a.n,
        at: a.at,
        changed: a.error ? "The retry errored; nothing changed." : step3 ? `Step ${step3.step}: ${step3.label}` : "Nothing for this check (another check was being fixed).",
        passed: !still,
        ...still ? { measured: safeCauseMeasured(still.measured), reason: cut(still.reason, 200) } : {},
        ...a.error ? { reason: cut(a.error, 200) } : {}
      });
    }
    for (const f of a.failures) {
      if (causes.has(f.checkId)) continue;
      const input = opts.inputAt ? opts.inputAt(a.n) : void 0;
      const gen = typeof ctx.generator === "function" ? input !== void 0 ? ctx.generator(f.checkId, input) : null : ctx.generator ?? null;
      let inputs = {};
      try {
        inputs = ctx.inputs && input !== void 0 ? safeCauseInputs(ctx.inputs(input, f.checkId)) : {};
      } catch {
        inputs = {};
      }
      causes.set(f.checkId, {
        checkId: f.checkId,
        version: f.version,
        title: cut(f.title, 120),
        desk: cut(ctx.desk || "", 40),
        brand: cut(ctx.brand || "", 60),
        workspace: cut(ctx.workspace || "", 80),
        itemId: cut(ctx.itemId || "", 120),
        kind: opts.target.kind,
        ...opts.target.channel ? { channel: opts.target.channel } : {},
        generator: safeGenerator(gen),
        inputs,
        measured: safeCauseMeasured(f.measured),
        limit: safeCauseLimit(f.limit),
        reason: cut(f.reason, 200),
        blocker: f.blocker,
        at: a.at,
        attempts: [
          {
            via: a.n === 0 ? opts.recheck ? "recheck" : "create" : "retry",
            n: a.n,
            at: a.at,
            changed: a.n === 0 ? opts.recheck ? "Checked again." : "First check." : "A retry for another check brought this one in.",
            passed: false,
            measured: safeCauseMeasured(f.measured),
            reason: cut(f.reason, 200)
          }
        ]
      });
    }
  }
  return [...causes.values()].slice(0, PREFLIGHT_CAUSE_MAX);
}
var stepKey = (s) => `${s.via}|${s.n}|${s.at}`;
function capSteps(steps) {
  if (steps.length <= PREFLIGHT_CAUSE_ATTEMPTS_MAX) return steps;
  return [steps[0], ...steps.slice(steps.length - (PREFLIGHT_CAUSE_ATTEMPTS_MAX - 1))];
}
function mergePreflightCauses(previous, next, at) {
  const prev = (previous || []).filter((c) => c && typeof c === "object" && c.checkId);
  if (!prev.length) return next.map((c) => ({ ...c, attempts: capSteps([...c.attempts]) }));
  const out = prev.map(scrubCause);
  const byId = new Map(out.map((c) => [c.checkId, c]));
  const seenNow = /* @__PURE__ */ new Set();
  for (const n of next) {
    seenNow.add(n.checkId);
    const old = byId.get(n.checkId);
    if (!old) {
      out.push({ ...n, attempts: [...n.attempts] });
      byId.set(n.checkId, out[out.length - 1]);
      continue;
    }
    const have = new Set(old.attempts.map(stepKey));
    for (const s of n.attempts) if (!have.has(stepKey(s))) old.attempts.push(s);
    if (!old.generator && n.generator) old.generator = n.generator;
    if (!Object.keys(old.inputs || {}).length && Object.keys(n.inputs).length) old.inputs = n.inputs;
    for (const k of ["desk", "brand", "workspace", "itemId"]) if (!old[k] && n[k]) old[k] = n[k];
  }
  for (const c of out) {
    if (seenNow.has(c.checkId)) continue;
    const last = c.attempts[c.attempts.length - 1];
    if (last && last.passed) continue;
    if (c.attempts.some((s) => s.at === at && s.via === "recheck")) continue;
    c.attempts.push({ via: "recheck", n: 0, at, changed: "Checked again.", passed: true });
  }
  return out.map((c) => ({ ...c, attempts: capSteps(c.attempts) })).slice(-PREFLIGHT_CAUSE_MAX);
}
function readPreflightCauses(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter((c) => Boolean(c && typeof c === "object" && typeof c.checkId === "string" && Array.isArray(c.attempts)));
}
var PREFLIGHT_MAX_RETRIES = 3;
function safePreflightText(text, max = 500) {
  return String(text || "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").slice(0, max);
}
async function runPreflight(registry, input, target, opts = {}) {
  const checks = registry.forTarget(target.kind, target.channel);
  const failures = [];
  const requiredPassed = [];
  for (const check of checks) {
    const f = await runOne(check, input, opts, requiredPassed);
    if (f) failures.push(f);
  }
  return { pass: failures.length === 0, checks: checks.map((c) => `${c.id}@${c.version}`), failures, requiredPassed };
}
async function runOne(check, input, opts = {}, requiredPassed = []) {
  try {
    const r = await check.run(input);
    if (r.notApplicable) {
      if (check.required) requiredPassed.push(check.id);
      return null;
    }
    if (r.skipped && (r.missingFact && check.requireFacts && opts.requireFacts || check.required)) {
      return {
        checkId: check.id,
        version: check.version,
        title: check.title,
        measured: "not measured",
        limit: "measured",
        reason: `Not measured, so not passed: ${r.reason || "the fact this check needs is missing."} This check must be measured before approve or publish.`,
        blocker: check.required ? r.blocker ?? check.ladder[0].blocker : "unknown"
      };
    }
    if (r.pass && !r.skipped && check.required) requiredPassed.push(check.id);
    if (r.pass || r.skipped) return null;
    return {
      checkId: check.id,
      version: check.version,
      title: check.title,
      measured: r.measured ?? null,
      limit: r.limit ?? null,
      reason: r.reason || `${check.title} failed.`,
      blocker: r.blocker ?? check.ladder[0].blocker
    };
  } catch (err) {
    return {
      checkId: check.id,
      version: check.version,
      title: check.title,
      measured: null,
      limit: null,
      reason: `The check itself errored: ${safePreflightText(err instanceof Error ? err.message : String(err), 300)}`,
      blocker: "unknown"
    };
  }
}
function nextDirectives(registry, failures, n, tried, usedSteps, skip2) {
  for (let bump = 0; bump < PREFLIGHT_MAX_RETRIES; bump++) {
    const steps = [];
    const directives = [];
    const skipped = [];
    for (const f of failures) {
      const check = registry.get(f.checkId);
      if (!check) continue;
      const floor = (usedSteps.get(f.checkId) ?? 0) + 1;
      let idx = Math.max(n, floor) + bump;
      while (idx <= 3 && skip2) {
        const why = skip2(f.checkId, idx, check.ladder[idx - 1]);
        if (!why) break;
        skipped.push({ checkId: f.checkId, step: idx, label: check.ladder[idx - 1].label, reason: why.reason, blocker: why.blocker ?? "missing-generator-option" });
        idx++;
      }
      if (idx > 3) continue;
      const step3 = check.ladder[idx - 1];
      steps.push({ checkId: f.checkId, step: idx, label: step3.label });
      directives.push(...step3.directives);
    }
    if (!directives.length) return skipped.length ? { directives, steps, key: "", skipped } : null;
    const key = directivesKey(directives);
    if (!tried.has(key)) return { directives, steps, key, skipped };
  }
  return null;
}
function plainValue(v) {
  if (v === null || v === void 0 || v === "") return "";
  return typeof v === "number" ? String(Math.round(v * 100) / 100) : String(v);
}
function whyFailedText(f) {
  const m = plainValue(f.measured);
  const l = plainValue(f.limit);
  const reason = f.reason.trim();
  if (!m && !l) return reason;
  if (m && reason.includes(m) || l && reason.includes(l)) return reason;
  return `${reason} (measured ${m || "unknown"}, limit ${l || "unknown"}).`;
}
function reviewItem(registry, last, attempts, allSkipped = []) {
  const check = registry.get(last.checkId);
  const retries = [];
  for (const a of attempts) {
    if (a.n === 0) continue;
    const step3 = a.steps.find((s) => s.checkId === last.checkId);
    const stillFailing = a.failures.find((f) => f.checkId === last.checkId);
    const unsupported2 = (a.unsupported || []).filter((u) => !step3 || check?.ladder[step3.step - 1]?.directives.some((d2) => directivesKey([d2]) === directivesKey([u.directive])));
    let blocker2 = stillFailing?.blocker ?? last.blocker;
    let stillFailed;
    if (a.error) {
      blocker2 = "unknown";
      stillFailed = `The retry errored: ${a.error}`;
    } else if (unsupported2.length) {
      blocker2 = unsupported2[0].blocker ?? "missing-generator-option";
      stillFailed = unsupported2.map((u) => u.reason).join(" ");
    } else if (stillFailing) {
      blocker2 = step3 ? stillFailing.blocker !== last.blocker ? stillFailing.blocker : check?.ladder[step3.step - 1]?.blocker ?? stillFailing.blocker : stillFailing.blocker;
      stillFailed = whyFailedText(stillFailing);
    } else {
      stillFailed = "Passed on this retry, but a later retry for another check brought it back.";
    }
    retries.push({ n: a.n, changed: step3 ? `Step ${step3.step}: ${step3.label}` : "Nothing for this check (another check was being fixed).", stillFailed, blocker: blocker2 });
  }
  const skipped = allSkipped.filter((s) => s.checkId === last.checkId).sort((a, b) => a.step - b.step);
  const blocker = retries.length ? retries[retries.length - 1].blocker : skipped.length ? skipped[skipped.length - 1].blocker : last.blocker;
  const skippedText = skipped.length ? ` Skipped for a missing generator option: ${skipped.map((s) => `step ${s.step} (${s.label})`).join(", ")}.` : "";
  const summary = retries.length ? `${retries.length} automatic ${retries.length === 1 ? "retry" : "retries"} did not fix it.${skippedText} The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.` : skipped.length ? `No automatic retry could run: every remaining step needs a generator option this desk does not have.${skippedText} The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.` : `No automatic retry was available here (the generator was not called). The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.`;
  return {
    checkId: last.checkId,
    version: last.version,
    title: last.title,
    whyFailed: whyFailedText(last),
    measured: last.measured,
    limit: last.limit,
    whyNotAutomatic: { blocker, summary, retries, ...skipped.length ? { skipped } : {} },
    whatItTakes: { criteria: check?.howToPass ?? last.reason, manualFix: check?.manualFix ?? "" }
  };
}
function buildPreflightRecord(opts) {
  const last = opts.attempts[opts.attempts.length - 1];
  const review = opts.pass ? [] : last.failures.map((f) => reviewItem(opts.registry, f, opts.attempts, opts.skipped));
  const at = (opts.at ?? /* @__PURE__ */ new Date()).toISOString();
  const prevCauses = opts.cause?.previous?.causes;
  let causes = [];
  try {
    const fresh = preflightCausesFromAttempts({
      attempts: opts.attempts,
      target: opts.target,
      context: opts.cause?.context,
      inputAt: opts.cause?.inputAt,
      recheck: Boolean(opts.cause?.previous)
    });
    causes = mergePreflightCauses(prevCauses, fresh, opts.attempts[0]?.at || at);
  } catch {
    causes = prevCauses ? [...prevCauses] : [];
  }
  return {
    schema: 1,
    status: opts.pass ? "passed" : "needs_review",
    target: opts.target,
    fingerprint: opts.fingerprint,
    checks: opts.checks,
    attempts: opts.attempts,
    review,
    howToPass: review.map((r) => `${r.title}: ${r.whatItTakes.criteria}`),
    at,
    ...opts.skipped?.length ? { skipped: [...opts.skipped] } : {},
    ...opts.requiredPassed ? { requiredPassed: [...opts.requiredPassed] } : {},
    ...causes?.length ? { causes } : {}
  };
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
function sha256Hex(input) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  const len = bytes.length;
  const padded = new Uint8Array(len + 9 + 63 >> 6 << 6);
  padded.set(bytes);
  padded[len] = 128;
  const view = new DataView(padded.buffer);
  view.setUint32(padded.length - 8, Math.floor(len * 8 / 4294967296));
  view.setUint32(padded.length - 4, len * 8 >>> 0);
  const h = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
  const w = new Uint32Array(64);
  const rotr = (x, n) => x >>> n | x << 32 - n;
  for (let off = 0; off < padded.length; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ w[i - 15] >>> 3;
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ w[i - 2] >>> 10;
      w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
    }
    let [a, b, c, d2, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = e & f ^ ~e & g;
      const t1 = hh + S1 + ch + K[i] + w[i] >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = a & b ^ a & c ^ b & c;
      const t2 = S0 + maj >>> 0;
      hh = g;
      g = f;
      f = e;
      e = d2 + t1 >>> 0;
      d2 = c;
      c = b;
      b = a;
      a = t1 + t2 >>> 0;
    }
    h[0] = h[0] + a >>> 0;
    h[1] = h[1] + b >>> 0;
    h[2] = h[2] + c >>> 0;
    h[3] = h[3] + d2 >>> 0;
    h[4] = h[4] + e >>> 0;
    h[5] = h[5] + f >>> 0;
    h[6] = h[6] + g >>> 0;
    h[7] = h[7] + hh >>> 0;
  }
  return Array.from(h, (x) => x.toString(16).padStart(8, "0")).join("");
}
function preflightHash(text) {
  return sha256Hex(text);
}
function readPreflightRecord(raw) {
  if (!raw || typeof raw !== "object") return null;
  const r = raw;
  if (r.schema !== 1 || r.status !== "passed" && r.status !== "needs_review") return null;
  const arr = (v) => Array.isArray(v) ? v : [];
  const o = r.override && typeof r.override === "object" ? r.override : null;
  return {
    schema: 1,
    status: r.status,
    target: r.target && typeof r.target === "object" ? r.target : { kind: "post-text" },
    fingerprint: String(r.fingerprint || ""),
    checks: arr(r.checks).map(String),
    attempts: arr(r.attempts),
    review: arr(r.review),
    howToPass: arr(r.howToPass).map(String),
    at: String(r.at || ""),
    ...Array.isArray(r.skipped) && r.skipped.length ? { skipped: r.skipped } : {},
    ...Array.isArray(r.requiredPassed) ? { requiredPassed: r.requiredPassed.map(String) } : {},
    ...Array.isArray(r.causes) && r.causes.length ? { causes: readPreflightCauses(r.causes) } : {},
    ...o && typeof o.reason === "string" && typeof o.by === "string" ? { override: { by: o.by, at: String(o.at || ""), reason: o.reason, fingerprint: String(o.fingerprint || "") } } : {}
  };
}
function renderPreflightMarkdown(record, item) {
  const lines = [
    `Preflight needs review: **${item.title || item.id}**${item.brand ? ` (${item.brand}${item.desk ? `, ${item.desk}` : ""})` : ""}.`,
    "",
    item.url ? `Item: ${item.url} (post id ${item.id})` : `Item: post id ${item.id}`,
    `Target: ${record.target.kind}${record.target.channel ? ` on ${record.target.channel}` : ""}. Attempts: ${record.attempts.length} (1 check + ${Math.max(0, record.attempts.length - 1)} retries).`,
    ""
  ];
  for (const r of record.review) {
    lines.push(`### ${r.title} (${r.checkId} v${r.version})`, "");
    lines.push(`**1. Why it failed:** ${r.whyFailed}`, "");
    lines.push(`**2. Why it can't pass automatically:** ${r.whyNotAutomatic.summary}`);
    for (const t of r.whyNotAutomatic.retries) {
      lines.push(`- Retry ${t.n}: ${t.changed}. Still failed: ${t.stillFailed} Blocker: ${PREFLIGHT_BLOCKER_LABEL[t.blocker] ?? t.blocker}.`);
    }
    lines.push("", `**3. What it takes to pass:** ${r.whatItTakes.criteria}`);
    if (r.whatItTakes.manualFix) lines.push(`Suggested manual fix: ${r.whatItTakes.manualFix}`);
    lines.push("");
  }
  return lines.join("\n").trim();
}
function readPreflightJob(raw) {
  if (!raw || typeof raw !== "object") return null;
  const j = raw;
  if (j.schema !== 1 || typeof j.key !== "string" || j.status !== "queued" && j.status !== "running") return null;
  return {
    schema: 1,
    key: j.key,
    stage: String(j.stage || "draft"),
    status: j.status,
    startedAt: String(j.startedAt || ""),
    ...j.leaseUntil ? { leaseUntil: String(j.leaseUntil) } : {},
    attempts: Array.isArray(j.attempts) ? j.attempts : [],
    tried: Array.isArray(j.tried) ? j.tried.map(String) : [],
    usedSteps: j.usedSteps && typeof j.usedSteps === "object" ? j.usedSteps : {},
    checks: Array.isArray(j.checks) ? j.checks.map(String) : [],
    ...j.reason ? { reason: String(j.reason) } : {}
  };
}
function newPreflightJob(itemId, opts = {}) {
  const at = (opts.now ?? /* @__PURE__ */ new Date()).toISOString();
  return {
    schema: 1,
    key: `${itemId}@${at}`,
    stage: opts.stage ?? "draft",
    status: "queued",
    startedAt: at,
    attempts: [],
    tried: [],
    usedSteps: {},
    checks: [],
    ...opts.reason ? { reason: opts.reason } : {}
  };
}
async function stepPreflightJob(opts) {
  const now = opts.now ?? (() => /* @__PURE__ */ new Date());
  const job = { ...opts.job, status: "running", attempts: [...opts.job.attempts], tried: [...opts.job.tried], usedSteps: { ...opts.job.usedSteps } };
  let input = opts.input;
  const finish = (pass3) => ({
    job,
    input,
    record: buildPreflightRecord({
      registry: opts.registry,
      target: opts.target,
      attempts: job.attempts,
      checks: job.checks,
      pass: pass3,
      fingerprint: opts.fingerprint(input),
      at: now(),
      ...opts.cause || opts.previous ? { cause: { context: opts.cause, inputAt: () => input, previous: opts.previous ?? null } } : {}
    })
  });
  if (!job.attempts.length) {
    const run = await runPreflight(opts.registry, input, opts.target);
    job.checks = run.checks;
    job.attempts.push({ n: 0, at: now().toISOString(), directives: [], steps: [], failures: run.failures });
    return run.pass ? finish(true) : { job, input, record: null };
  }
  const last = job.attempts[job.attempts.length - 1];
  const max = Math.min(opts.maxRetries ?? PREFLIGHT_MAX_RETRIES, PREFLIGHT_MAX_RETRIES);
  if (!last.failures.length) return finish(true);
  const n = job.attempts.length;
  if (n > max) return finish(false);
  const pick = nextDirectives(opts.registry, last.failures, n, new Set(job.tried), new Map(Object.entries(job.usedSteps)));
  if (!pick) return finish(false);
  job.tried.push(pick.key);
  for (const s of pick.steps) job.usedSteps[s.checkId] = s.step;
  const attempt = { n, at: now().toISOString(), directives: pick.directives, steps: pick.steps, failures: last.failures };
  try {
    const applied = await opts.apply(input, pick.directives, last.failures, n);
    input = applied.input;
    if (applied.unsupported.length) attempt.unsupported = applied.unsupported.map((u) => ({ ...u, reason: safePreflightText(u.reason, 300) }));
    if (opts.refresh) input = await opts.refresh(input).catch(() => input);
    const run = await runPreflight(opts.registry, input, opts.target);
    job.checks = run.checks;
    attempt.failures = run.failures;
  } catch (err) {
    attempt.error = safePreflightText(err instanceof Error ? err.message : String(err));
  }
  job.attempts.push(attempt);
  if (!attempt.failures.length) return finish(true);
  if (job.attempts.length > max) return finish(false);
  return { job, input, record: null };
}
async function preflightNow(opts) {
  let job = newPreflightJob(opts.itemId, { stage: opts.stage, now: opts.now?.() });
  let input = opts.input;
  for (let i = 0; i <= PREFLIGHT_MAX_RETRIES + 1; i++) {
    const out = await stepPreflightJob({ ...opts, job, input, maxRetries: opts.retry === false ? 0 : opts.maxRetries });
    job = out.job;
    input = out.input;
    if (out.record) return { record: out.record, input };
  }
  throw new Error("Preflight did not finish.");
}
async function announcePreflight(notify, item, e) {
  if (!notify?.sink) return;
  const body = e.event === "failed" ? renderPreflightMarkdown(e.record, { id: item.id, title: item.title, url: notify.itemUrl, brand: notify.brandLabel || notify.brand, desk: notify.desk }) : e.event === "passed" ? "Preflight passed." : "";
  try {
    await notify.sink({
      brand: notify.brand,
      brandLabel: notify.brandLabel,
      desk: notify.desk,
      itemId: item.id,
      itemTitle: String(item.title || item.id).replace(/\s+/g, " ").slice(0, 80),
      itemUrl: notify.itemUrl || "",
      checkIds: e.record.review.map((r) => r.checkId),
      body,
      event: e.event,
      ...e.by ? { by: e.by } : {},
      ...e.reason ? { reason: e.reason } : {}
    });
  } catch (err) {
    console.error("[preflight] board card failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
  }
}
async function runPreflightJob(id, opts) {
  const now = opts.now ?? (() => /* @__PURE__ */ new Date());
  const started = now().getTime();
  const budget = opts.budgetMs ?? 2e5;
  const leaseMs = opts.leaseMs ?? 28e4;
  let steps = 0;
  for (; ; ) {
    const loaded = await opts.store.load(id);
    if (!loaded) return { id, status: "missing", retries: 0, note: "The item is gone." };
    let job = readPreflightJob(loaded.job);
    if (!job) {
      const r = readPreflightRecord(loaded.record);
      return { id, status: r ? r.status : "idle", retries: r ? Math.max(0, r.attempts.length - 1) : 0, note: r ? `Preflight ${r.status}.` : "No preflight queued." };
    }
    const t = now().getTime();
    if (steps === 0 && job.leaseUntil && new Date(job.leaseUntil).getTime() > t) {
      return { id, status: "busy", retries: Math.max(0, job.attempts.length - 1), note: "Another worker is running this preflight." };
    }
    if (steps > 0 && t - started >= budget) {
      await opts.store.save(id, { input: loaded.input, changed: false, job: { ...job, status: "queued", leaseUntil: void 0 } });
      return { id, status: "pending", retries: Math.max(0, job.attempts.length - 1), note: "Paused between retries; the next sweep resumes it." };
    }
    job = { ...job, status: "running", leaseUntil: new Date(t + leaseMs).toISOString() };
    await opts.store.save(id, { input: loaded.input, changed: false, job });
    const previous = opts.previous !== void 0 ? opts.previous : previousForCauses(loaded.record);
    const out = await stepPreflightJob({ ...opts, job, input: loaded.input, previous });
    steps += 1;
    const changed = opts.fingerprint(out.input) !== opts.fingerprint(loaded.input);
    if (!out.record) {
      await opts.store.save(id, { input: out.input, changed, job: { ...out.job, leaseUntil: void 0 } });
      continue;
    }
    const record = out.record;
    await opts.store.save(id, { input: out.input, changed, job: null, record });
    const prior = readPreflightRecord(loaded.record);
    const item = { id, title: loaded.title || id };
    if (record.status === "needs_review") {
      await announcePreflight(opts.notify, item, { event: "failed", record });
      return { id, status: "needs_review", retries: Math.max(0, record.attempts.length - 1), note: `Needs review: ${record.review.map((r) => r.checkId).join(", ")}.` };
    }
    if (prior?.status === "needs_review") await announcePreflight(opts.notify, item, { event: "passed", record: prior, reason: "Passed preflight after a change." });
    if (opts.onPassed) {
      try {
        await opts.onPassed(out.input, record);
      } catch (err) {
        console.error("[preflight] auto-proceed failed", id, err instanceof Error ? err.message.slice(0, 200) : err);
      }
    }
    return { id, status: "passed", retries: Math.max(0, record.attempts.length - 1), note: "Preflight passed." };
  }
}
function previousForCauses(raw) {
  const full = readPreflightRecord(raw);
  if (full) return full;
  const causes = raw && typeof raw === "object" ? readPreflightCauses(raw.causes) : [];
  return causes.length ? { causes } : null;
}
var IMAGE_PICKER_HOSTS = ["images.unsplash.com", "plus.unsplash.com", "*.canva.com", "*.r2.dev", "*.public.blob.vercel-storage.com"];
function hostOf(url) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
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
  const out = [];
  const re = /<img\b[^>]*>/gi;
  let m;
  while (m = re.exec(String(html || ""))) {
    const tag = m[0];
    const src = /\ssrc\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1] || "";
    const alt = /\salt\s*=\s*["']([^"']*)["']/i.exec(tag)?.[1] || "";
    const w = /\swidth\s*=\s*["']?(\d+)/i.exec(tag)?.[1];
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
    const t = String(c || "").replace(/[#*_`>[\]()!]/g, " ").replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
    if (t.length >= 3) return t.length > 120 ? `${t.slice(0, 117).replace(/\s+\S*$/, "")}...` : t;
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
  return String(text || "").replace(TAG, (_m, _k, fallback) => (fallback ?? "").trim()).replace(/[ \t]{2,}/g, " ");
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
  return words.length >= 1 && words.length <= 4 && words.every((w) => /^\p{Lu}[\p{L}'’.-]*$/u.test(w));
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
    if (/^[-–—]\s*\p{Lu}/u.test(l) && nameLike(l)) return true;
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
function appendOutreachSignature(body, signature) {
  const sig = String(signature || "").replace(/\r/g, "").trim();
  const text = String(body || "").trimEnd();
  if (!sig) return String(body || "");
  const sigLines = sig.split("\n");
  const last = text.split("\n").pop()?.trim().toLowerCase() || "";
  if (last && sigLines[0].trim().toLowerCase() === last) {
    const rest = sigLines.slice(1).join("\n").trim();
    return rest ? `${text}
${rest}` : text;
  }
  return `${text}

${sig}`;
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
  const src = String(text || "");
  const hits = [];
  const add = (term, from, index, len) => {
    if (!hits.some((h) => h.term === term)) hits.push({ term, excerpt: excerpt(from, index, len) });
  };
  for (const m of src.matchAll(TAG)) {
    const digits = (m[2] || "").replace(/\D/g, "").length;
    if (PHONE_KEY.test(m[1]) && digits < 7) add(m[0], src, m.index ?? 0, m[0].length);
  }
  const shown = src.replace(TAG, (_m, _k, fallback) => (fallback ?? "").trim());
  for (const p of OUTREACH_PLACEHOLDER_PHRASES) {
    const at = shown.toLowerCase().indexOf(p);
    if (at >= 0) add(p, shown, at, p.length);
  }
  const patterns = [
    ["your's", /\byour['’]s\b/i],
    ["empty brackets", /\[\s*\](?!\()|\(\s*\)|\{\s*\}/],
    ["bracket placeholder", /\[[^\]\n]{1,40}\](?!\()|<\s*(?:first|last|full|company|your|name|insert)[^>\n]{0,30}>/i],
    ["undefined", /\bundefined\b|\bNaN\b|(?<![\w-])null(?![\w-])/],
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
  let s = String(subject || "").trim();
  for (let guard = 0; guard < 6 && renderOutreachFallbacks(s).trim().length > max; guard++) {
    let cut2 = -1;
    for (const m of s.matchAll(/\s+[\/|\-–—]\s+|[:,]\s+/g)) {
      const before = s.slice(0, m.index);
      if ((before.match(/\{\{/g) || []).length === (before.match(/\}\}/g) || []).length) cut2 = m.index ?? -1;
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
  const out = [];
  const words = [...line.matchAll(WORD)];
  for (let i = 1; i < words.length; i++) {
    const a = words[i - 1];
    const b = words[i];
    const between = line.slice((a.index ?? 0) + a[0].length, b.index ?? 0);
    if (!/^[ \t]+$/.test(between)) continue;
    const ka = wordKey(a[0]);
    const kb = wordKey(b[0]);
    if (ka.length < 2 || /^\d+$/.test(ka)) continue;
    const same = ka === kb && !DOUBLE_OK.has(ka);
    const labels = ORG_LABELS.has(ka) && ORG_LABELS.has(kb);
    if (same || labels) out.push({ index: a.index ?? 0, end: (b.index ?? 0) + b[0].length, first: a[0], second: b[0] });
  }
  return out;
}
function findDoubledWords(text) {
  const src = String(text || "");
  const hits = [];
  let offset = 0;
  for (const line of src.split("\n")) {
    for (const p of doubledPairs(line.replace(TAG, (m) => " ".repeat(m.length)))) hits.push({ term: `${p.first} ${p.second}`, excerpt: excerpt(src, offset + p.index, p.end - p.index) });
    offset += line.length + 1;
  }
  for (const m of src.matchAll(ORG_TAG)) hits.push({ term: `${m[1]} ${m[3]}`, excerpt: excerpt(src, m.index ?? 0, m[0].length) });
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
    const t = readableWritingText(text);
    const hits = [];
    const seen = /* @__PURE__ */ new Set();
    for (const p of list) {
      if (seen.has(p.term)) continue;
      const m = banRegExp(p, false).exec(t);
      if (!m) continue;
      seen.add(p.term);
      const at = m.index + m[1].length;
      hits.push({ term: p.term, excerpt: t.slice(Math.max(0, at - 30), at + m[0].length - m[1].length + 30).replace(/\s+/g, " ").trim() });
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
  const hits = [];
  const src = String(text || "");
  for (const m of maskUrls(src).matchAll(PLURAL)) {
    if (m[0] === "US") continue;
    hits.push({ term: m[0], excerpt: excerptAround(src, m.index ?? 0, m[0].length) });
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
  const src = String(text || "");
  const parts = [];
  let last = 0;
  for (const m of src.matchAll(URLISH)) {
    parts.push(singularOf(src.slice(last, m.index)), m[0]);
    last = (m.index ?? 0) + m[0].length;
  }
  parts.push(singularOf(src.slice(last)));
  return parts.join("");
}
function singularOf(text) {
  return String(text || "").replace(/\b(we are|we were|we're|we've|we'll|we'd|we|ourselves|ours|our|us)\b/gi, (word, _g, offset, all) => {
    if (word === "US") return word;
    const lower = word.toLowerCase().replace(/\s+/g, " ");
    const next = SINGULAR[lower] ?? word;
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
    const parts = line.split(/(?<=[.!?])\s+/);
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
function probeable(url, skip2) {
  if (/unsubscribe|\/unsub|\/track\/|\/t\/c\/|\{\{|%7B%7B/i.test(url)) return false;
  return !skip2.some((s) => s && url.startsWith(s));
}
async function probeWritingLinks(draft, opts = {}) {
  const f = opts.fetch ?? (typeof fetch === "function" ? fetch : null);
  if (!f) return {};
  const links = writingLinks(draft).filter((u) => probeable(u, opts.skip || [])).slice(0, opts.max ?? 15);
  const broken = [];
  const timeout = opts.timeoutMs ?? 6e3;
  for (const url of links) {
    const go = async (method) => {
      const ctl = typeof AbortController === "function" ? new AbortController() : null;
      const timer = ctl ? setTimeout(() => ctl.abort(), timeout) : null;
      try {
        return (await f(url, { method, redirect: "follow", ...ctl ? { signal: ctl.signal } : {} })).status;
      } finally {
        if (timer) clearTimeout(timer);
      }
    };
    try {
      let status = await go("HEAD");
      if (status === 405 || status === 501 || status === 400) status = await go("GET");
      if (status === 404 || status === 410 || status >= 500) broken.push({ url, status });
    } catch (err) {
      broken.push({ url, status: err instanceof Error && err.name === "AbortError" ? "timeout" : "unreachable" });
    }
  }
  return { brokenLinks: broken };
}
function writingLinkWarnings(input) {
  const linked = new Set(writingLinks(input.draft));
  return (input.facts?.brokenLinks || []).filter((b) => linked.has(b.url) && !isGoneLink(b.status));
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
var WRITING_RECIPIENT_CHECKS = ["writing.suppression"];
function writingPreflightChecks(scope) {
  const appliesTo2 = { kinds: scope.kinds, ...scope.channels ? { channels: scope.channels } : {} };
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
        if (!i.compliance?.requireFooter) return pass2("Added at send.");
        const url = String(i.compliance.unsubscribeUrl || "").trim();
        if (!url) return { pass: false, measured: "none", limit: "a signed unsubscribe link", reason: "There is no unsubscribe link for this message (the unsubscribe secret is missing).", blocker: "missing-asset" };
        const inBody = i.draft.body.includes(url) || (i.draft.html || "").includes(url);
        const header = Object.entries(i.draft.headers || {}).find(([k]) => k.toLowerCase() === "list-unsubscribe")?.[1] || "";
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
        if (!i.compliance?.requireFooter) return pass2("Added at send.");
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
        const from = String(i.draft.fromName || i.compliance?.senderName || "").trim();
        if (!from) return { pass: false, measured: "none", limit: "a person or brand name", reason: "The message has no sender name.", blocker: "missing-asset" };
        if (from.includes("@")) return { pass: false, measured: "an email address", limit: "a name, not an address", reason: "The sender name is an email address.", blocker: "missing-asset" };
        if (i.compliance?.requireFooter && !String(i.compliance.senderCompany || "").trim()) {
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
        const broken = i.facts?.brokenLinks;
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
        const hits = findWritingTermHits(textOf(i.draft), i.brand?.bannedTerms);
        if (!hits.length) return pass2(i.brand?.bannedTerms?.length ? "No banned term." : "No banned terms for this brand.");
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
        if (i.brand?.dashes === false) return pass2("Not a rule here.");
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
        if (!i.brand?.marketingBan) return pass2("No ban list for this brand.");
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
        if (i.brand?.voice !== "i") return pass2("Not a rule here.");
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
  const appliesTo2 = { kinds: scope.kinds, ...scope.channels ? { channels: scope.channels } : {} };
  return [
    {
      id: "writing.placeholder-opener",
      version: 1,
      title: "Opens like a person wrote it",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        const problems = findPlaceholderOpener(shownText(i, i.draft.subject), shownText(i, i.draft.body), { requireFirstName: i.stage === "send" && Boolean(i.brand?.requireFirstName) });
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
        const signer = outreachSignerName(i.draft.fromName || i.compliance?.senderName, i.compliance?.senderCompany);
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
function writingPreflightFingerprint(draft) {
  return preflightHash(JSON.stringify([String(draft.subject || "").trim(), String(draft.body || "").trim(), String(draft.html || "").trim(), String(draft.fromName || "").trim()]));
}
var unsupported = (directive, reason, blocker = "missing-generator-option") => ({ directive, reason, blocker });
function dropFor(target, input) {
  switch (target) {
    case "links": {
      const gone = (input.facts?.brokenLinks || []).filter((b) => isGoneLink(b.status)).map((b) => b.url);
      return (s) => gone.some((u) => s.includes(u));
    }
    case "banned-terms":
      return (s) => findWritingTermHits(s, input.brand?.bannedTerms).length > 0;
    case "marketing-ban":
      return (s) => Boolean(input.brand?.marketingBan && input.brand.marketingBan(s).length);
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
async function applyWritingDirectives(input, directives, failures, hooks = {}, attempt = 1) {
  let next = { ...input, draft: { ...input.draft, headers: { ...input.draft.headers || {} } } };
  const out = [];
  const draft = () => next.draft;
  const setBody = (body) => next = { ...next, draft: { ...next.draft, body } };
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
      if (res) next = { ...next, draft: { ...next.draft, subject: res.subject, body: res.body } };
      else for (const x of writer) out.push(unsupported(x, "The writer gave nothing back.", "unknown"));
    }
  }
  for (const x of directives) {
    const set = x.set;
    if (x.kind === "text") {
      if (set.repair === "dashes") next = { ...next, draft: { ...draft(), subject: replaceWritingDashes(draft().subject), body: replaceWritingDashes(draft().body) } };
      else if (set.repair === "first-person-singular") next = { ...next, draft: { ...draft(), subject: toFirstPersonSingular(draft().subject), body: toFirstPersonSingular(draft().body) } };
      else if (set.repair === "merge-fallbacks") next = { ...next, draft: { ...draft(), subject: fillMergeTagFallbacks(draft().subject), body: fillMergeTagFallbacks(draft().body) } };
      else if (set.repair === "opener") {
        const fixed = repairPlaceholderOpener(draft().subject, draft().body, { requireFirstName: next.stage === "send" && Boolean(next.brand?.requireFirstName) });
        next = { ...next, draft: { ...draft(), subject: fixed.subject, body: fixed.body } };
      } else if (set.repair === "placeholder-values") next = { ...next, draft: { ...draft(), subject: repairPlaceholderValues(draft().subject), body: repairPlaceholderValues(draft().body) } };
      else if (set.repair === "doubled-words") {
        const parts = next.stage === "send" ? splitOutreachFooter(draft().body) : { core: draft().body, footer: "" };
        const core = repairDoubledWords(parts.core);
        next = { ...next, draft: { ...draft(), subject: repairDoubledWords(draft().subject), body: parts.footer ? `${core}

${parts.footer}` : core } };
      } else if (set.repair === "subject-length") {
        const short = shortenOutreachSubject(draft().subject);
        if (short === null) out.push(unsupported(x, "No clause can be cut to make the subject fit, so a person has to shorten it.", "source-material"));
        else next = { ...next, draft: { ...draft(), subject: short } };
      } else if (set.repair === "sign-off") {
        const signer = outreachSignerName(draft().fromName || next.compliance?.senderName, next.compliance?.senderCompany);
        const signed = hasOutreachSignOff(draft().body, { senderName: signer }) ? draft().body : addOutreachSignOff(draft().body, { senderName: signer, template: next.stage !== "send" && !(signer && filledMessage(draft())) });
        if (signed === null) out.push(unsupported(x, "The mailbox has no From name to sign with. Set it in the desk settings.", "missing-asset"));
        else setBody(signed);
      } else if (set.repair === "drop-sentences") {
        if (set.target === "marketing-ban" && next.brand?.marketingBanRewrite) {
          const reword = next.brand.marketingBanRewrite;
          next = { ...next, draft: { ...draft(), subject: reword(draft().subject), body: reword(draft().body) } };
        }
        const match = dropFor(String(set.target || ""), next);
        const footer = hooks.footer && next.compliance?.requireFooter ? hooks.footer(next).trim() : "";
        const head = footer ? withoutFooter(draft().body, footer) : draft().body;
        const kept = dropSentences(head, match);
        const min = Number(next.brand?.minWordsAfterDrop) || 0;
        const words = (t) => readableWritingText(t).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
        const thin = kept !== head && min > 0 && words(kept) < min;
        if (!kept.trim() && head.trim() || thin) out.push(unsupported(x, "Dropping those sentences would leave almost nothing, so a person has to rewrite it.", "source-material"));
        else setBody(footer && head !== draft().body ? `${kept}
${footer}` : kept);
        if (match(draft().subject)) next = { ...next, draft: { ...draft(), subject: dropSentences(draft().subject, match) || draft().subject } };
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
        if (alt) next = { ...next, draft: { ...draft(), body, ...html !== void 0 ? { html } : {} } };
        else out.push(unsupported(x, "There is no subject to write alt text from.", "source-material"));
      } else if (set.drop === "unconfirmed") {
        const hosts = next.brand?.imageHosts;
        const bad = hosts ? pics.filter((p) => imageSourceProblem(p.url, hosts)) : [];
        let body = draft().body;
        let html = draft().html;
        for (const p of bad) {
          body = dropMarkdownPicture(body, p.url);
          if (html !== void 0) html = dropHtmlPicture(html, p.url);
        }
        next = { ...next, draft: { ...draft(), body, ...html !== void 0 ? { html } : {} } };
      } else {
        out.push(unsupported(x, "This desk has no image picker or image maker, so a person replaces the picture from the gallery."));
      }
    } else if (x.kind === "link" && set.repair === "unlink-gone") {
      const gone = (next.facts?.brokenLinks || []).filter((b) => isGoneLink(b.status)).map((b) => b.url);
      let body = draft().body;
      for (const u of gone) body = body.split(u).join("").replace(/\(\s*\)/g, "");
      let html = draft().html;
      if (html) for (const u of gone) html = html.replace(new RegExp(`<a[^>]*href="${u.replace(ESC, "\\$&")}"[^>]*>([\\s\\S]*?)</a>`, "gi"), "$1");
      next = { ...next, draft: { ...draft(), body: body.replace(/[ \t]{2,}/g, " "), ...html !== void 0 ? { html } : {} } };
    } else if (x.kind === "email") {
      if (set.repair === "footer" || set.repair === "rebuild-footer") {
        if (!hooks.footer) out.push(unsupported(x, "This desk has no footer builder."));
        else {
          const footer = hooks.footer(next).trim();
          const base = set.repair === "rebuild-footer" ? withoutFooter(draft().body, footer) : draft().body;
          if (footer && !base.includes(footer)) setBody(`${base.trimEnd()}

${footer}`);
          if (set.repair === "rebuild-footer" && hooks.headers) next = { ...next, draft: { ...draft(), headers: { ...draft().headers || {}, ...hooks.headers(next) } } };
        }
      } else if (set.repair === "unsubscribe-headers") {
        if (!hooks.headers) out.push(unsupported(x, "This desk has no List-Unsubscribe header builder."));
        else next = { ...next, draft: { ...draft(), headers: { ...draft().headers || {}, ...hooks.headers(next) } } };
      } else if (set.refresh === "settings" || set.refresh === "sender") {
        const got = hooks.refresh ? await hooks.refresh(set.refresh, next).catch(() => null) : null;
        if (got) next = { ...next, ...got, draft: { ...next.draft, ...got.draft || {} }, compliance: { ...next.compliance || {}, ...got.compliance || {} } };
        else out.push(unsupported(x, `Reloading the ${set.refresh} gave nothing new.`, "missing-asset"));
      } else if (set.senderFallback === "company") {
        const company = String(next.compliance?.senderCompany || "").trim();
        if (company) next = { ...next, draft: { ...draft(), fromName: company } };
        else out.push(unsupported(x, "The workspace has no sender company either.", "missing-asset"));
      }
    } else if (x.kind === "publish") {
      if (set.refresh === "suppression") {
        const got = hooks.refresh ? await hooks.refresh("suppression", next).catch(() => null) : null;
        if (got?.recipient) next = { ...next, recipient: got.recipient };
        else out.push(unsupported(x, "The suppression list still has this address.", "channel-or-brand-rule"));
      } else if (set.hold) {
        out.push(unsupported(x, "Held until the desk settings are complete; nothing in the copy can fix it.", "missing-asset"));
      } else {
        out.push(unsupported(x, "The send path skips this recipient; nothing in the copy can change that.", "channel-or-brand-rule"));
      }
    }
  }
  if (hooks.facts && JSON.stringify(writingLinks(draft())) !== JSON.stringify(writingLinks(input.draft))) {
    const facts = await hooks.facts(draft()).catch(() => null);
    if (facts) next = { ...next, facts };
  }
  return { input: next, unsupported: out };
}
function writingCauseInputs(input, _checkId) {
  const d2 = input.draft || { subject: "", body: "" };
  const body = String(d2.body || "");
  const subject = String(d2.subject || "");
  const text = `${subject}
${body}`;
  const tags = text.match(/\{\{\s*[a-z0-9_.]+\s*(\|[^}]*)?\}\}/gi) || [];
  const words = body.trim() ? body.trim().split(/\s+/).length : 0;
  return {
    stage: input.stage,
    bodyWords: words,
    subjectChars: subject.length,
    linkCount: (body.match(/https?:\/\/[^\s)>\]]+/gi) || []).length,
    mergeTags: tags.length,
    tagsWithoutFallback: tags.filter((t) => !t.includes("|")).length,
    firstNameTag: /\{\{\s*first_name/i.test(text),
    hasHtml: Boolean(d2.html && String(d2.html).trim()),
    unsubscribeSet: Boolean(input.compliance?.unsubscribeUrl),
    footerRequired: input.compliance?.requireFooter === true,
    recipientSuppressed: input.recipient ? Boolean(input.recipient.suppressed) || Boolean(input.recipient.consentRefusal) : null,
    bannedTermsSet: (input.brand?.bannedTerms || []).length
  };
}
var WRITING_JOBS_TABLE = "staff_preflight_jobs";
var WRITING_JOBS_SQL = `create table if not exists staff_preflight_jobs (
  id text primary key,
  desk text not null,
  title text not null default '',
  origin text not null default '',
  draft jsonb not null,
  job jsonb,
  record jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists staff_preflight_jobs_waiting on staff_preflight_jobs (desk, updated_at) where job is not null;`;
var readyCache = /* @__PURE__ */ new WeakMap();
async function writingJobsReady(db) {
  const hit = readyCache.get(db);
  if (hit && Date.now() - hit.at < 3e5) return hit.ok;
  let ok = false;
  try {
    const r = await db.query(`select to_regclass('public.${WRITING_JOBS_TABLE}') is not null as ok`);
    ok = Boolean(r.rows[0]?.ok);
  } catch {
    ok = false;
  }
  readyCache.set(db, { at: Date.now(), ok });
  return ok;
}
function writingOrigin(draft) {
  return preflightHash(JSON.stringify([String(draft.subject || "").trim(), String(draft.body || "").trim(), String(draft.html || "").trim()]));
}
function parseJson(v) {
  if (typeof v !== "string") return v ?? null;
  try {
    return JSON.parse(v);
  } catch {
    return null;
  }
}
async function loadRow(db, id) {
  const r = await db.query(`select id, desk, title, origin, draft, job, record from ${WRITING_JOBS_TABLE} where id = $1`, [id]);
  const row = r.rows[0];
  if (!row) return null;
  return {
    id: String(row.id),
    desk: String(row.desk),
    title: String(row.title || ""),
    origin: String(row.origin || ""),
    draft: parseJson(row.draft),
    job: parseJson(row.job),
    record: parseJson(row.record)
  };
}
async function queueWritingJob(db, item, opts = {}) {
  if (!await writingJobsReady(db)) return { id: item.id, queued: false, why: "not-ready" };
  const now = opts.now ?? /* @__PURE__ */ new Date();
  const origin = writingOrigin(item.draft);
  const prior = await loadRow(db, item.id);
  if (prior) {
    const running = readPreflightJob(prior.job);
    if (running && running.leaseUntil && new Date(running.leaseUntil).getTime() > now.getTime()) return { id: item.id, queued: false, why: "running" };
    if (running && prior.origin === origin) return { id: item.id, queued: false, why: "running" };
    const rec = readPreflightRecord(prior.record);
    if (!running && rec && prior.origin === origin) return { id: item.id, queued: false, why: rec.status === "passed" ? "same-copy-passed" : "same-copy-reviewed" };
  }
  const job = newPreflightJob(item.id, { stage: "approve", reason: opts.reason, now });
  await db.query(
    `insert into ${WRITING_JOBS_TABLE} (id, desk, title, origin, draft, job, record, updated_at)
     values ($1, $2, $3, $4, $5::jsonb, $6::jsonb, null, now())
     on conflict (id) do update set desk = excluded.desk, title = excluded.title, origin = excluded.origin,
       draft = excluded.draft, job = excluded.job,
       record = case when ${WRITING_JOBS_TABLE}.record -> 'causes' is null then null else jsonb_build_object('causes', ${WRITING_JOBS_TABLE}.record -> 'causes') end,
       updated_at = now()`,
    [item.id, item.desk, item.title.slice(0, 200), origin, JSON.stringify(item.draft), JSON.stringify(job)]
  );
  return { id: item.id, queued: true, why: "queued" };
}
async function waitingWritingJobs(db, desk, opts = {}) {
  if (!await writingJobsReady(db)) return [];
  const now = (opts.now ?? /* @__PURE__ */ new Date()).toISOString();
  const r = await db.query(
    `select id from ${WRITING_JOBS_TABLE}
      where desk = $1 and job is not null
        and (job->>'leaseUntil' is null or (job->>'leaseUntil')::timestamptz <= $2::timestamptz)
      order by updated_at asc limit $3`,
    [desk, now, opts.limit ?? 50]
  );
  return r.rows.map((x) => String(x.id));
}
async function readWritingJob(db, id) {
  if (!await writingJobsReady(db)) return null;
  const row = await loadRow(db, id);
  return row ? { draft: row.draft, job: readPreflightJob(row.job), record: readPreflightRecord(row.record), origin: row.origin } : null;
}
function storeFor(db, brand) {
  return {
    load: async (id) => {
      const row = await loadRow(db, id);
      if (!row) return null;
      return {
        input: { stage: "approve", draft: row.draft, compliance: { requireFooter: false }, brand },
        job: row.job,
        record: row.record,
        title: row.title
      };
    },
    save: async (id, u) => {
      await db.query(
        `update ${WRITING_JOBS_TABLE} set draft = $2::jsonb, job = $3::jsonb, record = coalesce($4::jsonb, record), updated_at = now() where id = $1`,
        [id, JSON.stringify(u.input.draft), u.job ? JSON.stringify(u.job) : null, u.record ? JSON.stringify(u.record) : null]
      );
    }
  };
}
async function runWritingJobs(db, ids, opts) {
  if (!ids.length || !await writingJobsReady(db)) return [];
  const now = opts.now ?? (() => /* @__PURE__ */ new Date());
  const started = now().getTime();
  const budget = opts.budgetMs ?? 2e5;
  const hooks = { rewrite: opts.rewrite, ...opts.fetch ? { facts: (d2) => probeWritingLinks(d2, { fetch: opts.fetch }) } : {} };
  const out = [];
  for (const id of ids) {
    const left = budget - (now().getTime() - started);
    if (left <= 0) break;
    try {
      const row = await loadRow(db, id);
      const origin = row?.origin || "";
      const result = await runPreflightJob(id, {
        store: storeFor(db, opts.brand),
        registry: opts.registry,
        target: opts.target,
        apply: (i, d2, f, n) => applyWritingDirectives(i, d2, f, hooks, n),
        fingerprint: (i) => writingPreflightFingerprint(i.draft),
        refresh: opts.fetch ? async (i) => ({ ...i, facts: await probeWritingLinks(i.draft, { fetch: opts.fetch }) }) : void 0,
        notify: typeof opts.notify === "function" ? opts.notify(id) : opts.notify,
        cause: {
          desk: opts.cause?.desk,
          brand: opts.cause?.brand,
          workspace: typeof opts.cause?.workspace === "function" ? opts.cause.workspace(id) : opts.cause?.workspace,
          itemId: id,
          generator: opts.cause?.generator ?? null,
          inputs: (i) => writingCauseInputs(i)
        },
        onPassed: opts.writeBack ? async (input) => {
          const wrote = await opts.writeBack(id, input.draft, origin);
          if (!wrote) console.info("[preflight] writer job passed, desk copy changed since; not written back", id);
        } : void 0,
        budgetMs: left,
        leaseMs: opts.leaseMs,
        now
      });
      out.push(result);
    } catch (err) {
      console.error("[preflight] writer job failed", id, err instanceof Error ? err.message.slice(0, 200) : err);
      out.push({ id, status: "pending", retries: 0, note: "The run errored; the next sweep tries again." });
    }
  }
  return out;
}
function writingRewriteLines(req) {
  const head = req.mode === "regenerate" ? "Preflight retry: write this email again from scratch with the same purpose, and fix every problem below." : "Preflight retry: keep this email as close to the seed as you can, and change only what fixes the problems below.";
  return [
    head,
    ...req.problems.slice(0, 8).map((p) => `Problem: ${p}`),
    "Keep every {{merge_tag}} exactly as written. Never use em or en dashes. Never add a link that is not in the seed."
  ];
}
function memoryWritingJobsDb(opts = {}) {
  const rows = /* @__PURE__ */ new Map();
  let tick = 0;
  const parse = (v) => typeof v === "string" ? JSON.parse(v) : v;
  const leaseOf = (job) => job && typeof job === "object" ? job.leaseUntil : void 0;
  return {
    rows,
    async query(text, params = []) {
      const sql = text.replace(/\s+/g, " ").trim();
      if (sql.startsWith("select to_regclass")) return { rows: [{ ok: opts.ready !== false }] };
      if (sql.startsWith("select id, desk, title, origin, draft, job, record")) {
        const r = rows.get(String(params[0]));
        return { rows: r ? [{ ...r }] : [] };
      }
      if (sql.startsWith(`insert into ${WRITING_JOBS_TABLE}`)) {
        const [id, desk, title, origin, draft, job] = params;
        const causes = rows.get(id)?.record?.causes;
        rows.set(id, { id, desk, title, origin, draft: parse(draft), job: parse(job), record: causes ? { causes } : null, updated_at: ++tick });
        return { rows: [] };
      }
      if (sql.startsWith(`update ${WRITING_JOBS_TABLE} set draft`)) {
        const r = rows.get(String(params[0]));
        if (!r) return { rows: [] };
        r.draft = parse(params[1]);
        r.job = params[2] === null ? null : parse(params[2]);
        if (params[3] !== null) r.record = parse(params[3]);
        r.updated_at = ++tick;
        return { rows: [] };
      }
      if (sql.startsWith(`select id from ${WRITING_JOBS_TABLE}`)) {
        const now = Date.parse(String(params[1]));
        return {
          rows: [...rows.values()].filter((r) => r.desk === params[0] && r.job && (!leaseOf(r.job) || Date.parse(String(leaseOf(r.job))) <= now)).sort((a, b) => Number(a.updated_at) - Number(b.updated_at)).slice(0, Number(params[2]) || 50).map((r) => ({ id: r.id }))
        };
      }
      throw new Error(`memoryWritingJobsDb: unexpected statement: ${sql.slice(0, 80)}`);
    }
  };
}
var STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);

// src/fill.ts
function requiredDemoUrl(brandName, intent) {
  if (intent !== "customer") return null;
  if (/aura\s*flux/i.test(brandName)) return null;
  if (/business\s*rocket/i.test(brandName)) return BR_DEMO_URL;
  if (/pavilion/i.test(brandName)) return PAV_DEMO_URL;
  return null;
}
var OUTBOUND_FILL_COPY_RULES = [
  'Greeting: when the prospect has a first name, open with "Hi <first name>,". When firstName is empty, open with "Hi there," or "Hello,". Never open with a bare "there," and never start the subject with a name or a greeting.',
  'Never write a placeholder or a blank: no brackets, no "your company name", no made-up phone number or contact detail. If a detail is not in the prospect data, write the sentence so it does not need it.',
  "Use the company name exactly as given. Never add PTO, PTA, LLC or a similar label after it, and never repeat a word.",
  "Never say you saw the reader open, read, check or click anything."
];
function fillSignOffRule(senderName) {
  const name = String(senderName || "").trim();
  return `End the body with a short closing line ("Best,") and then ${name ? `the sender's name, ${name},` : "{{sender_name}}"} alone on the last line.`;
}
function finishOutboundFill(draft, opts = {}) {
  const opened = repairPlaceholderOpener(draft.subject, draft.body);
  const subject = repairDoubledWords(opened.subject);
  let body = repairDoubledWords(opened.body);
  const name = String(opts.senderName || "").trim();
  if (!hasOutreachSignOff(body, { senderName: name })) body = addOutreachSignOff(body, { senderName: name, template: !name }) ?? body;
  return { subject, body };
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
    ...OUTBOUND_FILL_COPY_RULES,
    fillSignOffRule(input.senderName),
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
    ...HOUSE_STYLE_SYSTEM_LINES,
    ...input.fixLines || []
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
  const done = finishOutboundFill(parsed, { senderName: input.senderName });
  return { ok: true, subject: done.subject, body: done.body };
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
function outboundMonthKey(d2 = /* @__PURE__ */ new Date()) {
  return `${d2.getUTCFullYear()}-${String(d2.getUTCMonth() + 1).padStart(2, "0")}`;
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
  const d2 = String(sendingDomain || "").trim().toLowerCase().replace(/\.$/, "");
  if (!h || !d2 || h === d2) return false;
  if (h.includes("/") || h.includes(" ") || h.includes(":")) return false;
  return h.endsWith(`.${d2}`);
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

// src/preflight-registry.ts
var OUTBOUND_PREFLIGHT_TARGET = { kind: "email", channel: "outbound" };
var registryCache = null;
function outboundPreflightRegistry() {
  const scope = { kinds: ["email"], channels: ["outbound"] };
  registryCache ?? (registryCache = writingPreflightRegistry(scope, outreachCopyChecks(scope)));
  return registryCache;
}
function banRules(input) {
  if (!input.banPatterns?.length) return input.marketingBan ? { marketingBan: input.marketingBan } : {};
  const fromPatterns = writingBanFromPatterns(input.banPatterns);
  const own = input.marketingBan;
  return {
    marketingBan: own ? (text) => [...own(text), ...fromPatterns.marketingBan(text)] : fromPatterns.marketingBan,
    marketingBanRewrite: fromPatterns.marketingBanRewrite
  };
}
function outboundBrandRules(input) {
  return {
    bannedTerms: [.../* @__PURE__ */ new Set([...input.kit?.generation?.bannedTerms || [], ...voiceDontTerms(input.kit?.voice?.donts), ...input.avoidTerms || [], ...BANNED_MARKETING_PHRASES])],
    ...input.voice ? { voice: input.voice } : {},
    ...banRules(input),
    ...input.minWordsAfterDrop ? { minWordsAfterDrop: input.minWordsAfterDrop } : {},
    ...input.requireFirstName ? { requireFirstName: true } : {}
  };
}

// src/preflight.ts
var OUTBOUND_PACKAGE_VERSION = "1.4.13";
var OUTBOUND_COPY_GENERATOR = { fn: "generateOutboundFill", pkg: "@hskrg/outbound", version: OUTBOUND_PACKAGE_VERSION, template: "outbound-fill" };
function outboundCauseContext(itemId, cause) {
  return {
    desk: "Outbound",
    brand: cause?.brand,
    workspace: cause?.workspace,
    itemId,
    generator: cause?.generator !== void 0 ? cause.generator : OUTBOUND_COPY_GENERATOR,
    inputs: (i) => writingCauseInputs(i)
  };
}
function outboundConsentRefusal(p) {
  if (!isCanadianProspect(p)) return null;
  const c = consentAllowsSend({ basis: p.consentBasis, source: p.consentSource });
  return c.ok ? null : c.reason;
}
function sendHooks(input) {
  return {
    footer: (i) => complianceFooterLines({
      senderCompany: i.compliance?.senderCompany || "",
      postalAddress: i.compliance?.postalAddress || "",
      unsubscribeUrl: i.compliance?.unsubscribeUrl || "",
      contactLine: input.settings.contactLine,
      canadian: input.canadian
    }).join("\n").trim(),
    headers: (i) => i.compliance?.unsubscribeUrl ? outboundListUnsubscribeHeaders(i.compliance.unsubscribeUrl) : {}
  };
}
function sendWritingInput(input) {
  return {
    stage: "send",
    draft: {
      id: input.id,
      title: input.title,
      subject: input.subject,
      body: input.body,
      fromName: input.fromName,
      fromEmail: input.fromEmail,
      headers: input.listUnsubscribe && input.unsubscribeUrl ? outboundListUnsubscribeHeaders(input.unsubscribeUrl) : {}
    },
    compliance: {
      senderName: input.fromName,
      senderCompany: input.settings.senderCompany,
      postalAddress: input.settings.postalAddress,
      unsubscribeUrl: input.unsubscribeUrl,
      requireFooter: true
    },
    recipient: { email: input.to.email, suppressed: input.to.suppressed, consentRefusal: input.to.consentRefusal },
    brand: input.brand
  };
}
async function gateOutboundSend(input, opts = {}) {
  const registry = outboundPreflightRegistry();
  const start = sendWritingInput(input);
  const hooks = sendHooks(input);
  const first = await preflightNow({
    itemId: input.id,
    input: start,
    registry,
    target: OUTBOUND_PREFLIGHT_TARGET,
    apply: (i, d2, f, n) => applyWritingDirectives(i, d2, f, hooks, n),
    fingerprint: (i) => writingPreflightFingerprint(i.draft),
    stage: "send",
    retry: false,
    now: opts.now,
    cause: outboundCauseContext(input.id, opts.cause),
    previous: opts.previous ?? null
  });
  const recipientFail = first.record.review.filter((r) => WRITING_RECIPIENT_CHECKS.includes(r.checkId));
  if (recipientFail.length) return { ok: false, skip: true, reason: recipientFail.map((r) => r.whyFailed).join(" "), record: first.record };
  if (first.record.status === "passed") return { ok: true, subject: input.subject, body: input.body, fromName: input.fromName, record: first.record, repaired: false };
  const out = await preflightNow({
    itemId: input.id,
    input: start,
    registry,
    target: OUTBOUND_PREFLIGHT_TARGET,
    apply: (i, d2, f, n) => applyWritingDirectives(i, d2, f, hooks, n),
    fingerprint: (i) => writingPreflightFingerprint(i.draft),
    stage: "send",
    now: opts.now,
    cause: outboundCauseContext(input.id, opts.cause),
    previous: opts.previous ?? null
  });
  if (out.record.status === "passed") {
    return { ok: true, subject: out.input.draft.subject, body: out.input.draft.body, fromName: out.input.draft.fromName || input.fromName, record: out.record, repaired: true };
  }
  return {
    ok: false,
    skip: false,
    reason: `Preflight refused this send (${out.record.review.map((r) => r.checkId).join(", ")}) after ${out.record.attempts.length - 1} retries. ${out.record.howToPass.join(" ")}`.trim(),
    record: out.record,
    howToPass: out.record.howToPass
  };
}
async function preflightOutboundCopy(opts) {
  const registry = outboundPreflightRegistry();
  const records = [];
  const problems = [];
  let changed = false;
  const steps = [];
  for (const [si, step3] of opts.steps.entries()) {
    const variants = [];
    for (const [vi, v] of (step3.variants || []).entries()) {
      const key = `step ${si + 1}${step3.variants.length > 1 ? ` variant ${vi + 1}` : ""}`;
      const facts = opts.fetch ? await probeWritingLinks({ body: v.body }, { fetch: opts.fetch }).catch(() => void 0) : void 0;
      const hooks = {
        ...opts.hooks?.rewrite ? { rewrite: opts.hooks.rewrite } : {},
        ...opts.fetch ? { facts: (draft) => probeWritingLinks(draft, { fetch: opts.fetch }) } : {}
      };
      const out = await preflightNow({
        itemId: `${opts.campaignId}:${si}:${vi}`,
        input: {
          stage: "approve",
          draft: { id: `${opts.campaignId}:${si}:${vi}`, title: `${opts.campaignName || "Campaign"} ${key}`, subject: v.subject, body: v.body, fromName: opts.fromName || "Sender" },
          compliance: { requireFooter: false },
          brand: opts.brand,
          facts
        },
        registry,
        target: OUTBOUND_PREFLIGHT_TARGET,
        apply: (i, d2, f, n) => applyWritingDirectives(i, d2, f, hooks, n),
        fingerprint: (i) => writingPreflightFingerprint(i.draft),
        stage: "approve",
        now: opts.now,
        cause: outboundCauseContext(`${opts.campaignId}:${si}:${vi}`, opts.cause),
        previous: opts.previous?.({ step: si, variant: vi, key }) ?? null
      });
      const record = out.record;
      records.push({ key, step: si, variant: vi, record });
      const nextV = out.input.draft.subject !== v.subject || out.input.draft.body !== v.body ? { ...v, subject: out.input.draft.subject, body: out.input.draft.body } : v;
      if (nextV !== v) changed = true;
      variants.push(nextV);
      if (record.status === "needs_review") {
        for (const r of out.record.review) problems.push(`${key}: ${r.whyFailed} How to pass: ${r.whatItTakes.criteria}`);
        if (opts.announceFailures !== false)
          await announcePreflight(opts.notify, { id: `${opts.campaignId}:${si}:${vi}`, title: `${opts.campaignName || "Campaign"} ${key}` }, { event: "failed", record: out.record });
      }
    }
    steps.push({ ...step3, variants });
  }
  return { ok: problems.length === 0, steps, changed, records, problems };
}
function outboundCopyRefusal(result) {
  return { error: "Preflight blocks this copy until these pass.", problems: result.problems };
}
function outboundSendRefusalText(gate, item) {
  return renderPreflightMarkdown(gate.record, { id: item.id, title: item.title || item.id, desk: "Outbound" }).replace(/\*\*/g, "").replace(/^### /gm, "");
}
var OUTBOUND_WRITER_DESK = "outbound";
function outboundCopyItemId(workspaceId, campaignId, step3, variant) {
  return `outbound:${workspaceId}:${campaignId}:${step3}:${variant}`;
}
function parseOutboundCopyItemId(id) {
  const m = /^outbound:(.+):([^:]+):(\d+):(\d+)$/.exec(String(id || ""));
  return m ? { workspaceId: m[1], campaignId: m[2], step: Number(m[3]), variant: Number(m[4]) } : null;
}
async function queueOutboundWriterJobs(db, opts) {
  const out = [];
  for (const r of opts.result.records) {
    if (r.record.status !== "needs_review") continue;
    const v = opts.result.steps[r.step]?.variants?.[r.variant];
    if (!v) continue;
    const id = outboundCopyItemId(opts.workspaceId, opts.campaignId, r.step, r.variant);
    out.push(
      await queueWritingJob(
        db,
        { id, desk: OUTBOUND_WRITER_DESK, title: `${opts.campaignName || "Campaign"} ${r.key}`, draft: { id, title: `${opts.campaignName || "Campaign"} ${r.key}`, subject: v.subject, body: v.body, fromName: opts.fromName || "Sender" } },
        { reason: "approve-copy", now: opts.now }
      )
    );
  }
  return out;
}
function outboundFillRewrite(fill) {
  return async (req) => {
    const at = parseOutboundCopyItemId(req.draft.id);
    if (!at) return null;
    return fill({
      workspaceId: at.workspaceId,
      campaignId: at.campaignId,
      step: at.step,
      seedSubject: req.draft.subject,
      seedBody: req.draft.body,
      mode: req.mode,
      fixLines: writingRewriteLines(req)
    });
  };
}
function applyOutboundWriterCopy(steps, id, draft, origin) {
  const at = parseOutboundCopyItemId(id);
  const v = at ? steps[at.step]?.variants?.[at.variant] : void 0;
  if (!at || !v || writingOrigin({ subject: v.subject, body: v.body }) !== origin) return null;
  return steps.map((s, si) => si !== at.step ? s : { ...s, variants: s.variants.map((x, vi) => vi === at.variant ? { ...x, subject: draft.subject, body: draft.body } : x) });
}
function writerAutoApprovedNote(retries) {
  return `Auto-approved after preflight passed (writer retry ${Math.max(0, Math.floor(Number(retries) || 0))})`;
}
function parseJsonValue(v) {
  if (typeof v !== "string") return v ?? null;
  try {
    return JSON.parse(v);
  } catch {
    return null;
  }
}
async function readWriterHistory(db, id) {
  const r = await db.query(`select id, desk, title, origin, draft, job, record from ${WRITING_JOBS_TABLE} where id = $1`, [id]);
  const rec = parseJsonValue(r.rows[0]?.record);
  return Array.isArray(rec?.history) ? rec.history : [];
}
async function appendWriterHistory(db, id, entry) {
  const r = await db.query(`select id, desk, title, origin, draft, job, record from ${WRITING_JOBS_TABLE} where id = $1`, [id]);
  const row = r.rows[0];
  if (!row || parseJsonValue(row.job)) return;
  const rec = parseJsonValue(row.record) || {};
  const history = Array.isArray(rec.history) ? rec.history : [];
  await db.query(`update ${WRITING_JOBS_TABLE} set draft = $2::jsonb, job = $3::jsonb, record = coalesce($4::jsonb, record), updated_at = now() where id = $1`, [
    id,
    JSON.stringify(parseJsonValue(row.draft)),
    null,
    JSON.stringify({ ...rec, history: [...history, entry] })
  ]);
}
async function checkOutboundAutoApprove(opts) {
  if (opts.approved) return { ok: false, why: "Copy is already approved." };
  const steps = opts.steps || [];
  if (!steps.length) return { ok: false, why: "No steps." };
  for (const step3 of steps) {
    const v = step3.variants?.[0];
    if (!v?.subject?.trim() || !v?.body?.trim()) return { ok: false, why: "A step has no subject or body." };
  }
  const pf = await preflightOutboundCopy({ campaignId: opts.campaignId, campaignName: opts.campaignName, steps, brand: opts.brand, fetch: opts.fetch, announceFailures: false, now: opts.now });
  if (!pf.ok) return { ok: false, why: `Still red: ${pf.problems.join(" ")}`.slice(0, 500) };
  if (pf.changed) return { ok: false, why: "Copy still needs a repair; a person approves it." };
  return { ok: true };
}
async function runOutboundWriterJobs(db, ids, opts) {
  const out = [];
  const started = Date.now();
  const budget = opts.budgetMs ?? 2e5;
  for (const id of ids) {
    const at = parseOutboundCopyItemId(id);
    if (!at) continue;
    const left = budget - (Date.now() - started);
    if (left <= 0) break;
    const brand = opts.brand ? await opts.brand(at.workspaceId).catch(() => void 0) : void 0;
    let wrote = false;
    const results = await runWritingJobs(db, [id], {
      registry: outboundPreflightRegistry(),
      target: OUTBOUND_PREFLIGHT_TARGET,
      rewrite: opts.rewrite,
      brand,
      fetch: opts.fetch,
      notify: opts.notify ? () => opts.notify({ ...at, id }) : void 0,
      writeBack: async (wid, draft, origin) => {
        wrote = await opts.writeBack(wid, draft, origin);
        return wrote;
      },
      budgetMs: left,
      now: opts.now,
      cause: {
        desk: "Outbound",
        brand: opts.cause?.brand,
        workspace: at.workspaceId,
        generator: opts.cause?.generator !== void 0 ? opts.cause.generator : OUTBOUND_COPY_GENERATOR
      }
    });
    for (const [i, r] of results.entries()) {
      if (r.status !== "passed" || !wrote || !opts.approve) continue;
      try {
        const note = writerAutoApprovedNote(r.retries);
        if (!await opts.approve({ ...at, id, retries: r.retries, note })) continue;
        await appendWriterHistory(db, id, { at: (opts.now?.() ?? /* @__PURE__ */ new Date()).toISOString(), event: "auto-approved", note, retries: r.retries }).catch(
          (err) => console.error("[outbound-writer] history write failed", id, err instanceof Error ? err.message.slice(0, 200) : err)
        );
        results[i] = { ...r, autoApproved: true, note: `${note}.` };
      } catch (err) {
        console.error("[outbound-writer] auto-approve failed", id, err instanceof Error ? err.message.slice(0, 200) : err);
      }
    }
    out.push(...results);
  }
  return out;
}
async function sweepOutboundWriterJobs(db, opts) {
  const ids = await waitingWritingJobs(db, OUTBOUND_WRITER_DESK);
  return { waiting: ids.length, results: await runOutboundWriterJobs(db, ids, opts) };
}

// src/from-name.ts
var OUTBOUND_FROM_NAME_MAX = 120;
function validateOutboundFromName(raw) {
  const value = String(raw ?? "").replace(/\s+/g, " ").trim();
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  OUTBOUND_COPY_GENERATOR,
  OUTBOUND_DEFAULT_MONTHLY_CAPS,
  OUTBOUND_FILL_COPY_RULES,
  OUTBOUND_FROM_NAME_MAX,
  OUTBOUND_PACKAGE_VERSION,
  OUTBOUND_PREFLIGHT_TARGET,
  OUTBOUND_WRITER_DESK,
  SENT_BACKFILL_SINCE,
  WRITING_JOBS_SQL,
  announcePreflight,
  appendOutboundSignature,
  applyOutboundWriterCopy,
  buildOutboundClickUrl,
  buildOutboundFillMessages,
  buildOutboundOpenUrl,
  checkOutboundAutoApprove,
  complianceFooterLines,
  consentAllowsSend,
  createBrandMailDeps,
  emailDomain,
  emptyOutboundStepStats,
  enrichOutboundLinkClicks,
  fillCapAllows,
  fillUsageLine,
  finalizeOutboundStepStats,
  finishOutboundFill,
  focusCallCountSql,
  focusEmailDomainMatch,
  focusSkipError,
  focusTouch1EmailCountSql,
  gateOutboundLiveSend,
  gateOutboundSend,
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
  mailboxFromNameSaveBody,
  matchesFocusSend,
  memoryWritingJobsDb,
  normalizeMessageId,
  outboundAvoidHits,
  outboundBrandRules,
  outboundCauseContext,
  outboundConsentRefusal,
  outboundCopyItemId,
  outboundCopyRefusal,
  outboundFillRewrite,
  outboundFromDisplayName,
  outboundGenerationColumnSql,
  outboundListUnsubscribeHeaders,
  outboundMonthKey,
  outboundPreflightRegistry,
  outboundSendRefusalText,
  outboundSentGeneration,
  outboundSentListSql,
  parseOutboundCopyItemId,
  parseOutboundFillJson,
  parseTrackingChecks,
  pavilionFocusSendGate,
  pavilionFocusTouchBlock,
  placesEnrichmentEnabled,
  placesUsageLine,
  planBrandMessageSend,
  planGmailSentSync,
  preflightOutboundCopy,
  queueOutboundWriterJobs,
  rate,
  readOutboundSentGeneration,
  readWriterHistory,
  readWritingJob,
  recipientDomainHasMx,
  remainingOutboundUsage,
  requireOutboundTrackSecret,
  requireOutboundUnsubscribeSecret,
  resolveOutboundClickRedirect,
  runOutboundWriterJobs,
  sendBrandMessage,
  sendingDomainOf,
  setTrackingHost,
  signOutboundTrackToken,
  signOutboundUnsubscribeToken,
  sweepOutboundWriterJobs,
  trackingCheckFromLookup,
  transparentGifBytes,
  validateOutboundFromName,
  verifyOutboundTrackToken,
  verifyOutboundUnsubscribeToken,
  wrapOutboundTrackedHtml,
  writerAutoApprovedNote,
  writingJobsReady
});
