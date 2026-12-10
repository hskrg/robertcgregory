"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key3, value) => key3 in obj ? __defProp(obj, key3, { enumerable: true, configurable: true, writable: true, value }) : obj[key3] = value;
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
    for (let key3 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key3) && key3 !== except)
        __defProp(to, key3, { get: () => from[key3], enumerable: !(desc = __getOwnPropDesc(from, key3)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  AI_ASSISTANTS_CHANNEL: () => AI_ASSISTANTS_CHANNEL,
  AI_ASSISTANT_SOURCES: () => AI_ASSISTANT_SOURCES,
  AI_PROMPT_FIELD: () => AI_PROMPT_FIELD,
  AI_SEARCH_BOT_USER_AGENTS: () => AI_SEARCH_BOT_USER_AGENTS,
  AI_TRAINING_BOT_USER_AGENTS: () => AI_TRAINING_BOT_USER_AGENTS,
  AI_VISIBILITY_EMPTY_COPY: () => AI_VISIBILITY_EMPTY_COPY,
  BUYER_ENGINES: () => BUYER_ENGINES,
  BUYER_ENGINE_LABELS: () => BUYER_ENGINE_LABELS,
  BUYER_HISTORY_KEPT: () => BUYER_HISTORY_KEPT,
  BUYER_QUESTION_LIMIT: () => BUYER_QUESTION_LIMIT,
  BUYER_QUESTION_MAX_CHARS: () => BUYER_QUESTION_MAX_CHARS,
  BUYER_RUNS_KEPT: () => BUYER_RUNS_KEPT,
  CITED_URLS_KEPT: () => CITED_URLS_KEPT,
  CONTENT_DATE_NEUTRAL_MARKER: () => CONTENT_DATE_NEUTRAL_MARKER,
  DEFAULT_BLOG_PATH_PREFIXES: () => DEFAULT_BLOG_PATH_PREFIXES,
  DEFAULT_GSC_QUERY_EXCLUSIONS: () => DEFAULT_GSC_QUERY_EXCLUSIONS,
  DFS_LLM_DEFAULT_MODELS: () => DFS_LLM_DEFAULT_MODELS,
  DFS_LLM_PATHS: () => DFS_LLM_PATHS,
  DFS_SERP_AI_PATH: () => DFS_SERP_AI_PATH,
  GA4_DIGEST_MAX_AGE_DAYS: () => GA4_DIGEST_MAX_AGE_DAYS,
  GA4_SCOPES: () => GA4_SCOPES,
  GSC_CANNIBALIZATION_ISSUE_ID: () => GSC_CANNIBALIZATION_ISSUE_ID,
  GSC_HISTORY_MONTHS: () => GSC_HISTORY_MONTHS,
  GSC_INTERNAL_LINK_ISSUE_ID: () => GSC_INTERNAL_LINK_ISSUE_ID,
  GSC_MAX_ROWS_PER_REQUEST: () => GSC_MAX_ROWS_PER_REQUEST,
  GSC_SCOPES: () => GSC_SCOPES,
  INDEXNOW_KEY_ENV: () => INDEXNOW_KEY_ENV,
  LEGACY_BLOG_CLEANUP_ISSUE_ID: () => LEGACY_BLOG_CLEANUP_ISSUE_ID,
  LONG_QUERY_RE: () => LONG_QUERY_RE,
  MARKDOWN_CONTENT_TYPE: () => MARKDOWN_CONTENT_TYPE,
  MARKDOWN_FETCH_HEADER: () => MARKDOWN_FETCH_HEADER,
  NEW_BLOG_CREATOR_SINCE: () => NEW_BLOG_CREATOR_SINCE,
  PAGE_REFRESH_ISSUE_ID: () => PAGE_REFRESH_ISSUE_ID,
  PAGE_STALE_ISSUE_ID: () => PAGE_STALE_ISSUE_ID,
  SEO_CHANGE_STATES: () => SEO_CHANGE_STATES,
  SEO_CLEANUP_ACTION_LABELS: () => SEO_CLEANUP_ACTION_LABELS,
  SEO_CLEANUP_THRESHOLDS: () => SEO_CLEANUP_THRESHOLDS,
  SEO_CONTENT_CLEANUP_VERSION: () => SEO_CONTENT_CLEANUP_VERSION,
  SEO_FRESHNESS_DAYS: () => SEO_FRESHNESS_DAYS,
  SEO_FRESHNESS_KIND_LABELS: () => SEO_FRESHNESS_KIND_LABELS,
  SEO_LINK_PASS_DEFAULTS: () => SEO_LINK_PASS_DEFAULTS,
  SEO_LINK_PASS_VERSION: () => SEO_LINK_PASS_VERSION,
  SEO_PAUSED_HTTP_STATUS: () => SEO_PAUSED_HTTP_STATUS,
  SEO_PRODUCTION_ENV: () => SEO_PRODUCTION_ENV,
  SEO_PRODUCTION_OFF_BANNER: () => SEO_PRODUCTION_OFF_BANNER,
  SEO_PRODUCTION_OFF_CODE: () => SEO_PRODUCTION_OFF_CODE,
  SEO_PRODUCTION_OFF_LOG: () => SEO_PRODUCTION_OFF_LOG,
  SEO_PR_LANE_MIGRATION_FILE: () => SEO_PR_LANE_MIGRATION_FILE,
  SEO_PR_LANE_STATES: () => SEO_PR_LANE_STATES,
  SEO_PR_LANE_TRANSITIONS: () => SEO_PR_LANE_TRANSITIONS,
  SEO_PULL_STALE_DAYS: () => SEO_PULL_STALE_DAYS,
  SEO_REFRESH_PLAN_VERSION: () => SEO_REFRESH_PLAN_VERSION,
  SEO_REFRESH_REASON_LABELS: () => SEO_REFRESH_REASON_LABELS,
  SEO_SITE_WRITES_PAUSED_BANNER: () => SEO_SITE_WRITES_PAUSED_BANNER,
  SEO_SITE_WRITES_PAUSED_CODE: () => SEO_SITE_WRITES_PAUSED_CODE,
  SEO_SITE_WRITES_PAUSED_ENV: () => SEO_SITE_WRITES_PAUSED_ENV,
  SEO_SITE_WRITES_PAUSED_LOG: () => SEO_SITE_WRITES_PAUSED_LOG,
  SEO_STAGE_THRESHOLDS: () => SEO_STAGE_THRESHOLDS,
  SeoProductionDisabledError: () => SeoProductionDisabledError,
  SeoSiteWritesPausedError: () => SeoSiteWritesPausedError,
  VS_QUERY_RE: () => VS_QUERY_RE,
  aiAssistantForSource: () => aiAssistantForSource,
  aiAssistantFromVisit: () => aiAssistantFromVisit,
  aiReferralsFromRows: () => aiReferralsFromRows,
  answeredQueries: () => answeredQueries,
  applyBuyerRun: () => applyBuyerRun,
  asOfLabel: () => asOfLabel,
  assertSeoProductionEnabled: () => assertSeoProductionEnabled,
  assertSeoSiteWriteAllowed: () => assertSeoSiteWriteAllowed,
  brandNamedIn: () => brandNamedIn,
  breadcrumbListJsonLd: () => breadcrumbListJsonLd,
  buildAppNoIndexRobots: () => buildAppNoIndexRobots,
  buildClientReport: () => buildClientReport,
  buildContentBrief: () => buildContentBrief,
  buildContentCleanup: () => buildContentCleanup,
  buildFreshnessReminders: () => buildFreshnessReminders,
  buildGscLinkPass: () => buildGscLinkPass,
  buildLlmsFullTxt: () => buildLlmsFullTxt,
  buildLlmsTxt: () => buildLlmsTxt,
  buildMarketingRobots: () => buildMarketingRobots,
  buildRefreshQueue: () => buildRefreshQueue,
  buildSeoRefreshPlan: () => buildSeoRefreshPlan,
  buyerWeekOverWeek: () => buyerWeekOverWeek,
  buyerWorkQueue: () => buyerWorkQueue,
  cannibalizationSeverity: () => cannibalizationSeverity,
  cannibalizationTicketId: () => cannibalizationTicketId,
  canonicalUrl: () => canonicalUrl,
  channelKey: () => channelKey,
  checkRefreshAnswer: () => checkRefreshAnswer,
  checkSeoHealth: () => checkSeoHealth,
  checkSeoTableMap: () => checkSeoTableMap,
  classifyChannel: () => classifyChannel,
  classifyCitedUrl: () => classifyCitedUrl,
  cleanupTicketId: () => cleanupTicketId,
  clusterKeywords: () => clusterKeywords,
  clusterKeywordsWithModel: () => clusterKeywordsWithModel,
  commonHeaders: () => commonHeaders,
  communityBoardHqRobotsReport: () => communityBoardHqRobotsReport,
  competitorSurges: () => competitorSurges,
  contentCleanupTickets: () => contentCleanupTickets,
  contentDates: () => contentDates,
  contentDay: () => contentDay,
  contentStems: () => contentStems,
  countWords: () => countWords,
  decodeHtmlEntities: () => decodeHtmlEntities,
  defaultMarketingDisallow: () => defaultMarketingDisallow,
  defaultSitemapFeedpath: () => defaultSitemapFeedpath,
  detectCannibalization: () => detectCannibalization,
  dfsLlmTask: () => dfsLlmTask,
  dfsSerpAiTask: () => dfsSerpAiTask,
  diffBacklinks: () => diffBacklinks,
  draftPageRefresh: () => draftPageRefresh,
  emptyAiVisibilityState: () => emptyAiVisibilityState,
  emptyBuyerQuestionState: () => emptyBuyerQuestionState,
  estimateBuyerTrackerMonthlyUsd: () => estimateBuyerTrackerMonthlyUsd,
  expectedCtrForPosition: () => expectedCtrForPosition,
  factFlags: () => factFlags,
  faqPageJsonLd: () => faqPageJsonLd,
  fcwHomepageAeoPack: () => fcwHomepageAeoPack,
  fetchGa4Snapshot: () => fetchGa4Snapshot,
  fetchGoogleEmail: () => fetchGoogleEmail,
  fetchGscDaily: () => fetchGscDaily,
  fetchGscFirstSeenDate: () => fetchGscFirstSeenDate,
  fetchGscIndexSample: () => fetchGscIndexSample,
  fetchGscPages: () => fetchGscPages,
  fetchGscQueries: () => fetchGscQueries,
  fetchGscQueryPageHistory: () => fetchGscQueryPageHistory,
  fetchGscQueryPages: () => fetchGscQueryPages,
  fetchSitemapPageDates: () => fetchSitemapPageDates,
  filterGscQueryRows: () => filterGscQueryRows,
  fixTicketId: () => fixTicketId,
  fixTicketsFromAudit: () => fixTicketsFromAudit,
  formatAsOfMonth: () => formatAsOfMonth,
  formatContentDate: () => formatContentDate,
  freshnessKind: () => freshnessKind,
  freshnessTickets: () => freshnessTickets,
  ga4DigestTraffic: () => ga4DigestTraffic,
  gateNewPostIdeas: () => gateNewPostIdeas,
  gitContentDayArgs: () => gitContentDayArgs,
  gscMonthsWindow: () => gscMonthsWindow,
  gscPropertyCandidates: () => gscPropertyCandidates,
  gscPropertyMatchesDomain: () => gscPropertyMatchesDomain,
  gscSnapshot: () => gscSnapshot,
  hasConcreteFact: () => hasConcreteFact,
  hash8: () => hash8,
  hostOf: () => hostOf,
  howToJsonLd: () => howToJsonLd,
  htmlToMarkdown: () => htmlToMarkdown,
  indexNowKeyFileBody: () => indexNowKeyFileBody,
  inlineStreamedBoundaries: () => inlineStreamedBoundaries,
  inspectGscUrl: () => inspectGscUrl,
  isAiAssistantSource: () => isAiAssistantSource,
  isBuyerEngine: () => isBuyerEngine,
  isLongQuery: () => isLongQuery,
  isNotIndexedCoverage: () => isNotIndexedCoverage,
  isQuestionQuery: () => isQuestionQuery,
  isSeoChangeState: () => isSeoChangeState,
  isSeoPausedError: () => isSeoPausedError,
  isSeoProductionDisabledError: () => isSeoProductionDisabledError,
  isSeoProductionEnabled: () => isSeoProductionEnabled,
  isSeoSiteWritesPaused: () => isSeoSiteWritesPaused,
  isSeoSiteWritesPausedError: () => isSeoSiteWritesPausedError,
  isValidIndexNowKey: () => isValidIndexNowKey,
  isVsQuery: () => isVsQuery,
  isoWeekKey: () => isoWeekKey,
  joinQueryPageRows: () => joinQueryPageRows,
  keywordIntent: () => keywordIntent,
  linkPassId: () => linkPassId,
  linkPassSuggestions: () => linkPassSuggestions,
  linkPassTickets: () => linkPassTickets,
  linksFromWorkspace: () => linksFromWorkspace,
  listGa4Properties: () => listGa4Properties,
  listGscSitemaps: () => listGscSitemaps,
  listGscSites: () => listGscSites,
  liveInspectionUrls: () => liveInspectionUrls,
  localBusinessJsonLd: () => localBusinessJsonLd,
  logAppliedLinks: () => logAppliedLinks,
  markdownFromHtmlPage: () => markdownFromHtmlPage,
  markdownPathFor: () => markdownPathFor,
  markdownRewritePath: () => markdownRewritePath,
  mergeQueryPageRows: () => mergeQueryPageRows,
  newPostAllowed: () => newPostAllowed,
  newSeoAlerts: () => newSeoAlerts,
  newestContentDay: () => newestContentDay,
  normalizeBuyerQuestions: () => normalizeBuyerQuestions,
  normalizeIndexNowHost: () => normalizeIndexNowHost,
  normalizeQueryExclusions: () => normalizeQueryExclusions,
  normalizeSerpFeatures: () => normalizeSerpFeatures,
  normalizeSerpType: () => normalizeSerpType,
  notConfiguredEngine: () => notConfiguredEngine,
  openAuditCount: () => openAuditCount,
  originFromSiteUrl: () => originFromSiteUrl,
  pageHeadFacts: () => pageHeadFacts,
  pagePathFromMarkdownPath: () => pagePathFromMarkdownPath,
  pagePathFromRewrite: () => pagePathFromRewrite,
  parseBrandCitation: () => parseBrandCitation,
  parseDfsLlmTask: () => parseDfsLlmTask,
  parseDfsSerpAiTask: () => parseDfsSerpAiTask,
  parseSitemapXml: () => parseSitemapXml,
  pickAnchor: () => pickAnchor,
  pickGa4Property: () => pickGa4Property,
  pickGscProperty: () => pickGscProperty,
  pingIndexNow: () => pingIndexNow,
  plainText: () => plainText,
  probeBrandCitation: () => probeBrandCitation,
  probeCitationsAcrossProviders: () => probeCitationsAcrossProviders,
  publicAccountLabel: () => publicAccountLabel,
  queryMatchesExclusion: () => queryMatchesExclusion,
  rankMovement: () => rankMovement,
  recheckLinks: () => recheckLinks,
  recordLinkChecks: () => recordLinkChecks,
  refreshDraftTickets: () => refreshDraftTickets,
  refreshReasons: () => refreshReasons,
  renderClientReportHtml: () => renderClientReportHtml,
  renderMarkdownDoc: () => renderMarkdownDoc,
  resolveIndexNowKey: () => resolveIndexNowKey,
  rollupCoverageStates: () => rollupCoverageStates,
  runBuyerQuestions: () => runBuyerQuestions,
  scoreBuyerAnswer: () => scoreBuyerAnswer,
  scoreGeo: () => scoreGeo,
  selectSeoStage: () => selectSeoStage,
  seoAlertEmail: () => seoAlertEmail,
  seoAlerts: () => seoAlerts,
  seoChangesPrLaneMigrationSql: () => seoChangesPrLaneMigrationSql,
  seoLinkState: () => seoLinkState,
  seoPageClassifier: () => seoPageClassifier,
  seoPageKey: () => seoPageKey,
  seoPausedBody: () => seoPausedBody,
  seoPrLaneMayMove: () => seoPrLaneMayMove,
  seoProductionGate: () => seoProductionGate,
  seoProductionStatus: () => seoProductionStatus,
  seoPullProblem: () => seoPullProblem,
  seoSiteWriteGate: () => seoSiteWriteGate,
  serpItemTypes: () => serpItemTypes,
  serveMarkdownForPage: () => serveMarkdownForPage,
  serviceJsonLd: () => serviceJsonLd,
  slugify: () => slugify,
  sourceHost: () => sourceHost,
  stageBriefToDraft: () => stageBriefToDraft,
  staleContentDates: () => staleContentDates,
  stemToken: () => stemToken,
  submitGscSitemap: () => submitGscSitemap,
  suggestInternalLinks: () => suggestInternalLinks,
  targetWordCount: () => targetWordCount,
  taskRoi: () => taskRoi,
  templateUniqueContent: () => templateUniqueContent,
  totalsFromQueryRows: () => totalsFromQueryRows,
  uniqueStems: () => uniqueStems,
  wantsMarkdown: () => wantsMarkdown,
  weekOverWeekPct: () => weekOverWeekPct,
  words: () => words,
  writeBlogInputFromBrief: () => writeBlogInputFromBrief
});
module.exports = __toCommonJS(src_exports);

// ../contracts/dist/chunk-ORMEWXMH.js
var __defProp2 = Object.defineProperty;
var __defProps2 = Object.defineProperties;
var __getOwnPropDescs2 = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols2 = Object.getOwnPropertySymbols;
var __hasOwnProp2 = Object.prototype.hasOwnProperty;
var __propIsEnum2 = Object.prototype.propertyIsEnumerable;
var __defNormalProp2 = (obj, key3, value) => key3 in obj ? __defProp2(obj, key3, { enumerable: true, configurable: true, writable: true, value }) : obj[key3] = value;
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
function findClientOrg(workspaceId, clients) {
  var _a, _b;
  const id = cleanId(String(workspaceId || ""));
  if (!id) return null;
  const list = resolveClientOrgs(clients);
  for (const p of list) {
    if (p.id === id || ((_a = p.aliases) == null ? void 0 : _a.includes(id))) return p;
  }
  for (const p of list) {
    if ((_b = p.aliasFragments) == null ? void 0 : _b.some((frag) => id.includes(frag))) return p;
  }
  return null;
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
  for (const key3 of Object.keys(MARKETING_ORG_LABELS)) delete MARKETING_ORG_LABELS[key3];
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
var BUFFER_LABEL = "Buffer";
var NATIVE_AUTO_LABEL = "Native auto-publish";
var CHANNEL_OFF_LABEL = "Off";
var PAVILION_GBP_OFF_LABEL = "Off (awaiting Google verification)";
var NOT_MANAGED_LABEL = "Not managed";
var ADS_OFF_LABEL = "Ads off";
var ADS_PASSKEY_BLOCKED_LABEL = "Blocked: passkey reconnect needed";
function staffSurfaceOrg(workspaceId, clients) {
  const id = String(workspaceId || "").replace(/^www\./i, "").trim().toLowerCase();
  const client = findClientOrg(id, clients);
  if (client) return client.id;
  if (id === "auraflux" || id === "af") return "auraflux";
  if (id === "rcg" || id === "robertcgregory") return "rcg";
  if (id === "businessrocket" || id === "br" || id === "business-rocket") return "businessrocket";
  if (id === "pavilion" || id === "op") return "pavilion";
  return "pavilion";
}
var BUFFER_CUTOVER_DEFAULTS = {
  businessrocket: { tiktok: true, google_business: true },
  pavilion: { tiktok: true },
  auraflux: { tiktok: true, google_business: true },
  // PLAT-577: RCG TikTok goes through Buffer (PLAT-241 default carried over).
  rcg: { tiktok: true }
};
function bufferReady(state) {
  return (state == null ? void 0 : state.cutover) === true && (state == null ? void 0 : state.mapped) === true;
}
var NATIVE_CHANNELS = /* @__PURE__ */ new Set(["facebook", "instagram", "linkedin", "youtube"]);
function surface(mode, label, canConnect = false) {
  return {
    mode,
    label,
    applicable: mode === "buffer" || mode === "native",
    buffer: mode === "buffer",
    native: mode === "native",
    byHand: false,
    canConnect
  };
}
var BRAND_BUFFER_WORKSPACES = /* @__PURE__ */ new Set(["businessrocket", "br", "business-rocket", "pavilion", "op", "auraflux", "af", "rcg", "robertcgregory"]);
function cleanWorkspace(workspaceId) {
  return String(workspaceId || "").replace(/^www\./i, "").trim().toLowerCase();
}
function isKnownBufferWorkspace(workspaceId, client) {
  var _a;
  const id = cleanWorkspace(workspaceId);
  if (client) return Boolean((_a = client.bufferWorkspaces) == null ? void 0 : _a.includes(id));
  return BRAND_BUFFER_WORKSPACES.has(id);
}
function bufferOn(workspaceId, org, client, channel2, buffer) {
  if (buffer && typeof buffer.cutover === "boolean") return bufferReady(buffer);
  if (!isKnownBufferWorkspace(workspaceId, client)) return false;
  const defaults = client ? client.bufferDefaults : BUFFER_CUTOVER_DEFAULTS[org];
  return (defaults == null ? void 0 : defaults[channel2]) === true;
}
function channelSurface(workspaceId, channel2, buffer, clients) {
  const client = findClientOrg(workspaceId, clients);
  const org = staffSurfaceOrg(workspaceId, clients);
  const ch = String(channel2 || "").trim().toLowerCase();
  if (ch === "google_business" || ch === "gbp") {
    if (client == null ? void 0 : client.gbpNotManaged) return surface("not_managed", NOT_MANAGED_LABEL);
    if (!client && org === "pavilion" && isKnownBufferWorkspace(workspaceId, null) && !(buffer && bufferReady(buffer))) {
      return surface("off", PAVILION_GBP_OFF_LABEL);
    }
    return bufferOn(workspaceId, org, client, "google_business", buffer) ? surface("buffer", BUFFER_LABEL) : surface("off", CHANNEL_OFF_LABEL);
  }
  if (ch === "tiktok") {
    return bufferOn(workspaceId, org, client, "tiktok", buffer) ? surface("buffer", BUFFER_LABEL) : surface("off", CHANNEL_OFF_LABEL);
  }
  if (NATIVE_CHANNELS.has(ch)) return surface("native", NATIVE_AUTO_LABEL, true);
  return surface("off", CHANNEL_OFF_LABEL);
}
function gbpSurface(workspaceId, buffer, clients) {
  return channelSurface(workspaceId, "google_business", buffer, clients);
}
function googleAdsSurface(workspaceId, clients) {
  var _a;
  if ((_a = findClientOrg(workspaceId, clients)) == null ? void 0 : _a.googleAdsConnect) {
    return { label: ADS_PASSKEY_BLOCKED_LABEL, canConnect: true, connected: false };
  }
  return { label: ADS_OFF_LABEL, canConnect: false, connected: false };
}
function metaAdsSurface(workspaceId, clients) {
  var _a;
  if ((_a = findClientOrg(workspaceId, clients)) == null ? void 0 : _a.metaAdsConnected) {
    return { label: "Connected", canConnect: false, connected: true };
  }
  return { label: ADS_OFF_LABEL, canConnect: false, connected: false };
}

// src/connection-status.ts
var RECONNECT = /invalid_grant|expired|insufficient|reconnect|decrypt|permission missing/i;
function seoLinkState(input) {
  const err = String(input.lastError || "");
  const token = Boolean(input.hasToken);
  const mapped = input.propertyMapped !== false;
  const accessible = input.propertyAccessible !== false;
  const prop = String(input.propertyLabel || "").trim();
  if (prop && token && mapped && !accessible) {
    const unverified = /not verified|siteUnverified|unverified/i.test(err);
    return {
      state: "needs_reconnect",
      reason: unverified ? `Search Console property not verified (${prop})` : `No access to ${prop}`
    };
  }
  if (input.propertyMapped === false && !input.saved) {
    return { state: "not_connected", reason: null };
  }
  const active = token && (input.status === "connected" || input.status === "active") && !RECONNECT.test(err);
  if (active || input.saved && !token && input.status === "saved_place") {
    return { state: "connected", reason: null };
  }
  if (token || input.hasPulledData || input.status === "needsAuth" || input.propertyMapped === true || RECONNECT.test(err)) {
    return {
      state: "needs_reconnect",
      reason: input.hasPulledData && !token ? "Last pull is still here. Connect again to refresh it." : "Saved access needs a new consent."
    };
  }
  return { state: "not_connected", reason: null };
}
function integration(list, tool) {
  return (list || []).find((item) => item.tool === tool);
}
function pulled(value) {
  if (!value || typeof value !== "object") return null;
  const at = value.importedAt;
  return typeof at === "string" && at ? at : null;
}
var MANAGER_LABEL = /manager:br|business\s*rocket\s*manager|manager\s*account/i;
function integrationTokenOk(item, liveGoogle, managerTokenOk) {
  if (!item) return Boolean(liveGoogle && managerTokenOk);
  if (item.hasToken || item.refreshTokenEnc) return true;
  if (item.connected) return true;
  if (item.externalAccountId === "manager:br" && liveGoogle && managerTokenOk) return true;
  if (liveGoogle && (item.status === "connected" || item.status === "active") && managerTokenOk) return true;
  return false;
}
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
function surfaceWorkspace(json, workspaceId) {
  var _a, _b;
  return workspaceId || json.workspaceId || ((_b = (_a = json.bundle) == null ? void 0 : _a.config) == null ? void 0 : _b.id) || staffSurfaceOrg(void 0);
}
var SEO_PULL_STALE_DAYS = { gsc: GSC_STALE_DAYS, ga4: GA4_STALE_DAYS };
var PULL_FAILED = {
  gsc: /(search console|gsc)[^.]*\b(check|refresh|pull)\b[^.]*\bfailed/i,
  ga4: /(google analytics|ga4)[^.]*\b(check|refresh|pull)\b[^.]*\bfailed/i
};
function shortDay(iso) {
  const t = Date.parse(iso);
  return Number.isFinite(t) ? new Date(t).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }) : "";
}
function seoPullProblem(input) {
  const lines = Array.isArray(input.healthSkipped) ? input.healthSkipped.map((l) => String(l || "")) : [];
  const failed = lines.find((l) => PULL_FAILED[input.source].test(l));
  const last = input.lastPulled && Number.isFinite(Date.parse(input.lastPulled)) ? input.lastPulled : null;
  const lastText = last ? `Last good pull ${shortDay(last)}.` : "No good pull yet.";
  if (failed) return { kind: "failing", reason: `${lastText} Last error: ${failed.replace(/\s+/g, " ").slice(0, 200)}` };
  if (!last) return null;
  const ageDays = ((input.now || /* @__PURE__ */ new Date()).getTime() - Date.parse(last)) / 864e5;
  if (ageDays > SEO_PULL_STALE_DAYS[input.source] + 1) {
    return { kind: "stale", reason: `${lastText} No new data for ${Math.floor(ageDays)} days.` };
  }
  return null;
}
function honestState(state, problem) {
  if (state.state !== "connected" || !problem) return state;
  return { state: "needs_reconnect", reason: problem.reason };
}
function linksFromWorkspace(json, opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q;
  const root = json || {};
  const conn = (_b = (_a = root.bundle) == null ? void 0 : _a.config) == null ? void 0 : _b.connection;
  const list = conn == null ? void 0 : conn.integrations;
  const gsc = integration(list, "gsc");
  const ga4 = integration(list, "ga4");
  const liveGoogle = Boolean((_d = conn == null ? void 0 : conn.liveGoogle) != null ? _d : (_c = root.connection) == null ? void 0 : _c.liveGoogle);
  const managerTokenOk = (conn == null ? void 0 : conn.managerTokenOk) !== false;
  const clientDesk = root.workspaceKind === "client" || ((_f = (_e = root.bundle) == null ? void 0 : _e.config) == null ? void 0 : _f.kind) === "client";
  const gscProperty = (conn == null ? void 0 : conn.gscSiteUrl) || ((_g = root.connection) == null ? void 0 : _g.gscSiteUrl) || (gsc == null ? void 0 : gsc.propertyId) || null;
  const ga4Property = (conn == null ? void 0 : conn.ga4PropertyId) || ((_h = root.connection) == null ? void 0 : _h.ga4PropertyId) || (ga4 == null ? void 0 : ga4.propertyId) || null;
  const metrics = ((_i = root.bundle) == null ? void 0 : _i.metrics) && root.bundle.metrics.source !== "fixture" ? root.bundle.metrics : null;
  const gscToken = integrationTokenOk(gsc, liveGoogle, managerTokenOk);
  const ga4Token = integrationTokenOk(ga4, liveGoogle, managerTokenOk);
  const gscMapped = Boolean(gscProperty);
  const ga4Mapped = Boolean(ga4Property);
  const gscRaw = seoLinkState({
    hasToken: gscToken,
    status: (gsc == null ? void 0 : gsc.status) || (gscToken && gscMapped ? "connected" : null),
    lastError: gsc == null ? void 0 : gsc.lastError,
    hasPulledData: Boolean(metrics == null ? void 0 : metrics.importedAt),
    propertyMapped: gscMapped,
    propertyAccessible: (gsc == null ? void 0 : gsc.propertyAccessible) !== false && (gscMapped ? managerTokenOk : true),
    propertyLabel: gscProperty
  });
  const ga4Raw = seoLinkState({
    hasToken: ga4Token,
    status: (ga4 == null ? void 0 : ga4.status) || (ga4Token && ga4Mapped ? "connected" : null),
    lastError: ga4 == null ? void 0 : ga4.lastError,
    hasPulledData: Boolean((_k = (_j = root.bundle) == null ? void 0 : _j.ga4Metrics) == null ? void 0 : _k.importedAt),
    propertyMapped: ga4Mapped,
    propertyAccessible: (ga4 == null ? void 0 : ga4.propertyAccessible) !== false && (ga4Mapped ? managerTokenOk : true),
    propertyLabel: ga4Property
  });
  const skipped = (_m = (_l = root.bundle) == null ? void 0 : _l.health) == null ? void 0 : _m.skipped;
  const gscState = honestState(gscRaw, seoPullProblem({ source: "gsc", lastPulled: pulled(metrics), healthSkipped: skipped, now: opts == null ? void 0 : opts.now }));
  const ga4State = honestState(ga4Raw, seoPullProblem({ source: "ga4", lastPulled: pulled((_n = root.bundle) == null ? void 0 : _n.ga4Metrics), healthSkipped: skipped, now: opts == null ? void 0 : opts.now }));
  const orgId = surfaceWorkspace(root, opts == null ? void 0 : opts.workspaceId);
  const gbpPolicy = gbpSurface(orgId);
  const googleAdsPolicy = googleAdsSurface(orgId);
  const metaAdsPolicy = metaAdsSurface(orgId);
  const gbp = (_p = (_o = root.bundle) == null ? void 0 : _o.config) == null ? void 0 : _p.gbp;
  return [
    __spreadProps(__spreadValues({
      id: "gsc",
      label: "Search Console"
    }, gscState), {
      account: publicAccountLabel(gsc == null ? void 0 : gsc.accountLabel, { clientDesk, property: gscProperty }),
      property: gscProperty,
      lastPulled: pulled(metrics),
      action: gscState.state === "needs_reconnect" ? "reconnect" : gscState.state === "not_connected" ? "connect" : "none"
    }),
    __spreadProps(__spreadValues({
      id: "ga4",
      label: "GA4"
    }, ga4State), {
      account: publicAccountLabel(ga4 == null ? void 0 : ga4.accountLabel, { clientDesk, property: ga4Property }),
      property: ga4Property,
      lastPulled: pulled((_q = root.bundle) == null ? void 0 : _q.ga4Metrics),
      action: ga4State.state === "needs_reconnect" ? "reconnect" : ga4State.state === "not_connected" ? "connect" : "none"
    }),
    {
      id: "gbp",
      label: "Google Business Profile",
      state: "not_connected",
      reason: null,
      account: null,
      property: (gbp == null ? void 0 : gbp.placeId) || (gbp == null ? void 0 : gbp.mapsUrl) || null,
      lastPulled: (gbp == null ? void 0 : gbp.lastVerifiedAt) || null,
      pill: gbpPolicy.label,
      action: "none"
    },
    {
      id: "google_ads",
      label: "Google Ads",
      state: "not_connected",
      reason: googleAdsPolicy.label === "Ads off" ? null : googleAdsPolicy.label,
      account: null,
      property: null,
      lastPulled: null,
      pill: googleAdsPolicy.label,
      action: "none"
    },
    {
      id: "meta_ads",
      label: "Meta Ads",
      state: metaAdsPolicy.connected ? "connected" : "not_connected",
      reason: null,
      account: metaAdsPolicy.connected ? "Meta Ads" : null,
      property: null,
      lastPulled: null,
      pill: metaAdsPolicy.label,
      action: "none"
    }
  ];
}
function checkSeoTableMap(expected, found) {
  const have = new Set(found);
  return expected.columns.filter((column) => !have.has(column));
}

// src/seo-production-switch.ts
var SEO_PRODUCTION_ENV = "SEO_PRODUCTION_ENABLED";
var SEO_PRODUCTION_OFF_LOG = "seo production off: SEO_PRODUCTION_ENABLED not true";
var SEO_PRODUCTION_OFF_BANNER = "SEO production off";
var SEO_PAUSED_HTTP_STATUS = 423;
var SEO_PRODUCTION_OFF_CODE = "seo_production_off";
var SEO_SITE_WRITES_PAUSED_ENV = "SEO_SITE_WRITES_PAUSED";
var SEO_SITE_WRITES_PAUSED_LOG = 'seo site writes paused: SEO_SITE_WRITES_PAUSED is not "false"';
var SEO_SITE_WRITES_PAUSED_BANNER = "SEO site writes paused";
var SEO_SITE_WRITES_PAUSED_CODE = "seo_site_writes_paused";
function processEnv() {
  try {
    return typeof process !== "undefined" && process && process.env ? process.env : void 0;
  } catch (e) {
    return void 0;
  }
}
function logLine(line, log) {
  try {
    ;
    (log != null ? log : console.info)(line);
  } catch (e) {
  }
}
function isSeoProductionEnabled(env) {
  try {
    const source = env != null ? env : processEnv();
    return (source == null ? void 0 : source[SEO_PRODUCTION_ENV]) === "true";
  } catch (e) {
    return false;
  }
}
function isSeoSiteWritesPaused(env) {
  try {
    const source = env != null ? env : processEnv();
    return (source == null ? void 0 : source[SEO_SITE_WRITES_PAUSED_ENV]) !== "false";
  } catch (e) {
    return true;
  }
}
var SeoProductionDisabledError = class extends Error {
  constructor(where) {
    super(`${SEO_PRODUCTION_OFF_LOG} (${where})`);
    this.code = SEO_PRODUCTION_OFF_CODE;
    this.paused = true;
    this.status = SEO_PAUSED_HTTP_STATUS;
    this.banner = SEO_PRODUCTION_OFF_BANNER;
    this.name = "SeoProductionDisabledError";
  }
};
var SeoSiteWritesPausedError = class extends Error {
  constructor(where) {
    super(`${SEO_SITE_WRITES_PAUSED_LOG} (${where})`);
    this.code = SEO_SITE_WRITES_PAUSED_CODE;
    this.paused = true;
    this.siteWritesPaused = true;
    this.status = SEO_PAUSED_HTTP_STATUS;
    this.banner = SEO_SITE_WRITES_PAUSED_BANNER;
    this.name = "SeoSiteWritesPausedError";
  }
};
function isSeoProductionDisabledError(err) {
  return Boolean(err && typeof err === "object" && err.code === SEO_PRODUCTION_OFF_CODE);
}
function isSeoSiteWritesPausedError(err) {
  return Boolean(err && typeof err === "object" && err.code === SEO_SITE_WRITES_PAUSED_CODE);
}
function isSeoPausedError(err) {
  return isSeoProductionDisabledError(err) || isSeoSiteWritesPausedError(err);
}
function seoProductionGate(where, opts = {}) {
  if (isSeoProductionEnabled(opts.env)) return true;
  logLine(`${SEO_PRODUCTION_OFF_LOG} (${where})`, opts.log);
  return false;
}
function assertSeoProductionEnabled(where, env) {
  if (!isSeoProductionEnabled(env)) throw new SeoProductionDisabledError(where);
}
function seoSiteWriteGate(where, opts = {}) {
  if (opts.undo) return true;
  if (!isSeoProductionEnabled(opts.env)) {
    logLine(`${SEO_PRODUCTION_OFF_LOG} (${where})`, opts.log);
    return false;
  }
  if (isSeoSiteWritesPaused(opts.env)) {
    logLine(`${SEO_SITE_WRITES_PAUSED_LOG} (${where})`, opts.log);
    return false;
  }
  return true;
}
function assertSeoSiteWriteAllowed(where, opts = {}) {
  if (opts.undo) return;
  if (!isSeoProductionEnabled(opts.env)) throw new SeoProductionDisabledError(where);
  if (isSeoSiteWritesPaused(opts.env)) throw new SeoSiteWritesPausedError(where);
}
function seoProductionStatus(env) {
  const on = isSeoProductionEnabled(env);
  const paused = isSeoSiteWritesPaused(env);
  const banner = !on ? SEO_PRODUCTION_OFF_BANNER : paused ? SEO_SITE_WRITES_PAUSED_BANNER : null;
  return { seoProduction: on ? "on" : "off", siteWrites: paused ? "paused" : "live", banner };
}
function seoPausedBody(err) {
  return { error: err.message, code: err.code, paused: true, banner: err.banner };
}

// src/gsc.ts
var GSC_SCOPES = ["https://www.googleapis.com/auth/webmasters", "openid", "email"];
var API = "https://www.googleapis.com/webmasters/v3";
async function getJson(fetchFn, what, url, init, pull = true) {
  var _a;
  if (pull) assertSeoProductionEnabled(what);
  const res = await fetchFn(url, init);
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${what}: ${((_a = json.error) == null ? void 0 : _a.message) || `HTTP ${res.status}`}`);
  return json;
}
async function listGscSites(accessToken, opts = {}) {
  var _a, _b;
  const json = await getJson(
    (_a = opts.fetch) != null ? _a : fetch,
    "Search Console sites",
    `${API}/sites`,
    { headers: { authorization: `Bearer ${accessToken}` } },
    false
  );
  return ((_b = json.siteEntry) != null ? _b : []).filter((s) => s.siteUrl && s.permissionLevel !== "siteUnverifiedUser").map((s) => s.siteUrl).sort();
}
function ymd(d) {
  return d.toISOString().slice(0, 10);
}
async function fetchGscQueries(opts) {
  var _a, _b, _c, _d, _e;
  const days = (_a = opts.days) != null ? _a : 28;
  const end = (_b = opts.now) != null ? _b : /* @__PURE__ */ new Date();
  const start = new Date(end.getTime() - days * 864e5);
  const json = await getJson(
    (_c = opts.fetch) != null ? _c : fetch,
    "Search Console queries",
    `${API}/sites/${encodeURIComponent(opts.siteUrl)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { authorization: `Bearer ${opts.accessToken}`, "content-type": "application/json" },
      body: JSON.stringify({ startDate: ymd(start), endDate: ymd(end), dimensions: ["query"], rowLimit: (_d = opts.rowLimit) != null ? _d : 250 })
    }
  );
  return ((_e = json.rows) != null ? _e : []).map((r) => {
    var _a2, _b2;
    return { query: (_b2 = (_a2 = r.keys) == null ? void 0 : _a2[0]) != null ? _b2 : "", clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position };
  }).filter((r) => r.query).sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);
}
async function fetchGscQueryPages(opts) {
  var _a, _b, _c, _d, _e;
  const days = (_a = opts.days) != null ? _a : 28;
  const end = (_b = opts.now) != null ? _b : /* @__PURE__ */ new Date();
  const start = new Date(end.getTime() - days * 864e5);
  const json = await getJson(
    (_c = opts.fetch) != null ? _c : fetch,
    "Search Console query pages",
    `${API}/sites/${encodeURIComponent(opts.siteUrl)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { authorization: `Bearer ${opts.accessToken}`, "content-type": "application/json" },
      body: JSON.stringify({ startDate: ymd(start), endDate: ymd(end), dimensions: ["query", "page"], rowLimit: (_d = opts.rowLimit) != null ? _d : 1e3 })
    }
  );
  return ((_e = json.rows) != null ? _e : []).map((r) => {
    var _a2, _b2, _c2, _d2;
    return { query: (_b2 = (_a2 = r.keys) == null ? void 0 : _a2[0]) != null ? _b2 : "", page: (_d2 = (_c2 = r.keys) == null ? void 0 : _c2[1]) != null ? _d2 : "", clicks: r.clicks, impressions: r.impressions, position: r.position };
  }).filter((r) => r.query && r.page).sort((a, b) => b.impressions - a.impressions || b.clicks - a.clicks);
}
var GSC_HISTORY_MONTHS = 16;
var GSC_MAX_ROWS_PER_REQUEST = 25e3;
function gscMonthsWindow(months = GSC_HISTORY_MONTHS, now = /* @__PURE__ */ new Date()) {
  const n2 = Math.max(1, Math.min(GSC_HISTORY_MONTHS, Math.floor(months)));
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - n2, now.getUTCDate()));
  return { startDate: ymd(start), endDate: ymd(now) };
}
async function fetchGscQueryPageHistory(opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const months = Math.max(1, Math.min(GSC_HISTORY_MONTHS, Math.floor((_a = opts.months) != null ? _a : GSC_HISTORY_MONTHS)));
  const { startDate, endDate } = gscMonthsWindow(months, (_b = opts.now) != null ? _b : /* @__PURE__ */ new Date());
  const pageSize = Math.max(1, Math.min(GSC_MAX_ROWS_PER_REQUEST, Math.floor((_c = opts.pageSize) != null ? _c : GSC_MAX_ROWS_PER_REQUEST)));
  const maxRows = Math.max(1, Math.floor((_d = opts.maxRows) != null ? _d : 1e5));
  const fetchFn = (_e = opts.fetch) != null ? _e : fetch;
  const rows = [];
  let pages = 0;
  let truncated = false;
  for (let startRow = 0; ; startRow += pageSize) {
    const limit = Math.min(pageSize, maxRows - rows.length);
    const json = await getJson(
      fetchFn,
      "Search Console query pages (history)",
      `${API}/sites/${encodeURIComponent(opts.siteUrl)}/searchAnalytics/query`,
      {
        method: "POST",
        headers: { authorization: `Bearer ${opts.accessToken}`, "content-type": "application/json" },
        body: JSON.stringify({ startDate, endDate, dimensions: ["query", "page"], rowLimit: limit, startRow })
      }
    );
    pages += 1;
    const got = (_f = json.rows) != null ? _f : [];
    for (const r of got) {
      const query = (_h = (_g = r.keys) == null ? void 0 : _g[0]) != null ? _h : "";
      const page = (_j = (_i = r.keys) == null ? void 0 : _i[1]) != null ? _j : "";
      if (!query || !page) continue;
      rows.push({ query, page, clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position });
    }
    if (got.length < limit) break;
    if (rows.length >= maxRows) {
      truncated = true;
      break;
    }
  }
  rows.sort((a, b) => b.impressions - a.impressions || b.clicks - a.clicks);
  return { startDate, endDate, months, pages, truncated, rows };
}
async function fetchGscFirstSeenDate(opts) {
  var _a, _b, _c, _d;
  const { startDate, endDate } = gscMonthsWindow(GSC_HISTORY_MONTHS, (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date());
  const json = await getJson(
    (_b = opts.fetch) != null ? _b : fetch,
    "Search Console first seen",
    `${API}/sites/${encodeURIComponent(opts.siteUrl)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { authorization: `Bearer ${opts.accessToken}`, "content-type": "application/json" },
      body: JSON.stringify({ startDate, endDate, dimensions: ["date"], rowLimit: 1e3 })
    }
  );
  const days = ((_c = json.rows) != null ? _c : []).filter((r) => {
    var _a2;
    return ((_a2 = r.keys) == null ? void 0 : _a2[0]) && Number(r.impressions) > 0;
  }).map((r) => r.keys[0]).sort();
  return (_d = days[0]) != null ? _d : null;
}
async function fetchGscPages(opts) {
  var _a, _b, _c, _d, _e;
  const days = (_a = opts.days) != null ? _a : 28;
  const end = (_b = opts.now) != null ? _b : /* @__PURE__ */ new Date();
  const start = new Date(end.getTime() - days * 864e5);
  const json = await getJson(
    (_c = opts.fetch) != null ? _c : fetch,
    "Search Console pages",
    `${API}/sites/${encodeURIComponent(opts.siteUrl)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { authorization: `Bearer ${opts.accessToken}`, "content-type": "application/json" },
      body: JSON.stringify({ startDate: ymd(start), endDate: ymd(end), dimensions: ["page"], rowLimit: (_d = opts.rowLimit) != null ? _d : 250 })
    }
  );
  return ((_e = json.rows) != null ? _e : []).map((r) => {
    var _a2, _b2;
    return { page: (_b2 = (_a2 = r.keys) == null ? void 0 : _a2[0]) != null ? _b2 : "", clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position };
  }).filter((r) => r.page).sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);
}
function gscSnapshot(siteUrl, rows, days = 28, now = /* @__PURE__ */ new Date()) {
  return {
    siteUrl,
    days,
    importedAt: now.toISOString(),
    totals: {
      clicks: rows.reduce((n2, r) => n2 + r.clicks, 0),
      impressions: rows.reduce((n2, r) => n2 + r.impressions, 0),
      queries: rows.length
    },
    rows
  };
}
function gscBareDomain(domain) {
  return domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
}
function gscPropertyCandidates(domain) {
  const bare = gscBareDomain(domain);
  if (!bare) return [];
  return [`sc-domain:${bare}`, `https://${bare}/`, `https://www.${bare}/`, `http://${bare}/`, `http://www.${bare}/`];
}
function gscPropertyMatchesDomain(siteUrl, domain) {
  const s = siteUrl.trim().toLowerCase();
  return Boolean(s) && gscPropertyCandidates(domain).includes(s);
}
function pickGscProperty(sites, domain) {
  const bare = domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
  if (!bare) return null;
  const prefer = [`sc-domain:${bare}`, `https://${bare}/`, `https://www.${bare}/`, `http://${bare}/`, `http://www.${bare}/`];
  for (const p of prefer) if (sites.includes(p)) return p;
  return null;
}
async function fetchGoogleEmail(accessToken, opts = {}) {
  var _a, _b;
  try {
    const json = await getJson((_a = opts.fetch) != null ? _a : fetch, "Google profile", "https://openidconnect.googleapis.com/v1/userinfo", {
      headers: { authorization: `Bearer ${accessToken}` }
    }, false);
    return ((_b = json.email) == null ? void 0 : _b.trim().toLowerCase()) || null;
  } catch (e) {
    return null;
  }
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
function totalsFromQueryRows(rows) {
  return {
    queries: rows.length,
    clicks: rows.reduce((s, r) => s + (Number(r.clicks) || 0), 0),
    impressions: rows.reduce((s, r) => s + (Number(r.impressions) || 0), 0)
  };
}

// src/ai-referrals.ts
var AI_ASSISTANT_SOURCES = Object.freeze([
  { id: "chatgpt", label: "ChatGPT", hosts: ["chatgpt.com", "chat.openai.com"] },
  { id: "perplexity", label: "Perplexity", hosts: ["perplexity.ai"] },
  { id: "gemini", label: "Gemini", hosts: ["gemini.google.com", "bard.google.com"] },
  { id: "copilot", label: "Copilot", hosts: ["copilot.microsoft.com", "copilot.cloud.microsoft"] },
  { id: "claude", label: "Claude", hosts: ["claude.ai"] },
  { id: "deepseek", label: "DeepSeek", hosts: ["chat.deepseek.com"] },
  { id: "meta_ai", label: "Meta AI", hosts: ["meta.ai"] },
  { id: "grok", label: "Grok", hosts: ["grok.com"] },
  { id: "mistral", label: "Mistral Le Chat", hosts: ["chat.mistral.ai"] }
]);
var AI_ASSISTANTS_CHANNEL = "AI assistants";
function sourceHost(source) {
  return String(source != null ? source : "").trim().toLowerCase().split(/\s+\/\s+/)[0].replace(/^[a-z][a-z0-9+.-]*:\/\//, "").replace(/[/?#:].*$/, "").replace(/^www\./, "").replace(/\.$/, "");
}
function aiAssistantForSource(source) {
  const host = sourceHost(source);
  if (!host) return null;
  for (const a of AI_ASSISTANT_SOURCES) {
    if (a.hosts.some((h) => host === h || host.endsWith(`.${h}`))) return a;
  }
  return null;
}
function isAiAssistantSource(source) {
  return aiAssistantForSource(source) !== null;
}
function classifyChannel(source, defaultChannelGroup) {
  if (isAiAssistantSource(source)) return AI_ASSISTANTS_CHANNEL;
  return String(defaultChannelGroup != null ? defaultChannelGroup : "").trim() || "(other)";
}
function channelKey(channel) {
  const k = String(channel != null ? channel : "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return k || "other";
}
function aiAssistantFromVisit(opts) {
  var _a;
  let utm = null;
  try {
    utm = opts.url ? new URL(opts.url).searchParams.get("utm_source") : null;
  } catch (e) {
    utm = null;
  }
  return (_a = aiAssistantForSource(utm)) != null ? _a : aiAssistantForSource(opts.referrer);
}
var AI_PROMPT_FIELD = Object.freeze({
  name: "aiPrompt",
  label: "What did you ask the AI?",
  placeholder: "Optional: the question you asked",
  maxLength: 500
});
var GA4_DIGEST_MAX_AGE_DAYS = 3;
function ga4DigestTraffic(snapshot, opts = {}) {
  var _a, _b, _c, _d, _e;
  const ai = snapshot == null ? void 0 : snapshot.aiReferrals;
  if (!ai || !ai.site || !ai.ai) return null;
  const pulled2 = Date.parse(String((_a = snapshot == null ? void 0 : snapshot.importedAt) != null ? _a : ""));
  const now = ((_b = opts.now) != null ? _b : /* @__PURE__ */ new Date()).getTime();
  const maxAge = ((_c = opts.maxAgeDays) != null ? _c : GA4_DIGEST_MAX_AGE_DAYS) * 864e5;
  if (!Number.isFinite(pulled2) || now - pulled2 > maxAge) return null;
  const dimensions = [];
  for (const c of (_d = ai.channels) != null ? _d : []) {
    const value = channelKey(c.channel);
    if (c.sessions > 0) dimensions.push({ metricId: "seo.sessions", dimension: "channel", value, label: c.channel, amount: c.sessions });
    if (c.keyEvents > 0) dimensions.push({ metricId: "seo.key_events", dimension: "channel", value, label: c.channel, amount: c.keyEvents });
  }
  for (const a of (_e = ai.assistants) != null ? _e : []) {
    if (a.sessions > 0) dimensions.push({ metricId: "seo.ai_sessions", dimension: "platform", value: a.id, label: a.label, amount: a.sessions });
    if (a.keyEvents > 0) dimensions.push({ metricId: "seo.ai_key_events", dimension: "platform", value: a.id, label: a.label, amount: a.keyEvents });
  }
  return {
    traffic: { siteSessions: ai.site.sessions, siteKeyEvents: ai.site.keyEvents, aiSessions: ai.ai.sessions, aiKeyEvents: ai.ai.keyEvents },
    dimensions
  };
}
function weekOverWeekPct(current, previous) {
  if (!Number.isFinite(current) || !Number.isFinite(previous) || previous <= 0) return null;
  return Math.round((current - previous) / previous * 1e3) / 10;
}

// src/ga4.ts
var GA4_SCOPES = ["https://www.googleapis.com/auth/analytics.readonly"];
var ADMIN = "https://analyticsadmin.googleapis.com/v1beta";
var DATA = "https://analyticsdata.googleapis.com/v1beta";
async function getJson2(fetchFn, what, url, init) {
  var _a;
  const res = await fetchFn(url, init);
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${what}: ${((_a = json.error) == null ? void 0 : _a.message) || `HTTP ${res.status}`}`);
  return json;
}
var bareHost = (s) => s.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/[/:].*$/, "");
async function listGa4Properties(accessToken, opts = {}) {
  var _a, _b, _c;
  const fetchFn = (_a = opts.fetch) != null ? _a : fetch;
  const auth = { headers: { authorization: `Bearer ${accessToken}` } };
  const summaries = [];
  let pageToken = "";
  for (let page = 0; page < 20; page++) {
    const url = new URL(`${ADMIN}/accountSummaries`);
    url.searchParams.set("pageSize", "200");
    if (pageToken) url.searchParams.set("pageToken", pageToken);
    const json = await getJson2(fetchFn, "GA4 accounts", url.toString(), auth);
    summaries.push(...(_b = json.accountSummaries) != null ? _b : []);
    pageToken = json.nextPageToken || "";
    if (!pageToken) break;
  }
  const props = summaries.flatMap(
    (a) => {
      var _a2;
      return ((_a2 = a.propertySummaries) != null ? _a2 : []).map((p) => {
        var _a3, _b2;
        return {
          propertyId: p.property.replace(/^properties\//, ""),
          displayName: (_a3 = p.displayName) != null ? _a3 : "",
          account: (_b2 = a.displayName) != null ? _b2 : ""
        };
      });
    }
  );
  const out = [];
  for (const p of props) {
    const streams = await getJson2(
      fetchFn,
      "GA4 data streams",
      `${ADMIN}/properties/${p.propertyId}/dataStreams`,
      auth
    ).catch(() => ({ dataStreams: [] }));
    const uris = ((_c = streams.dataStreams) != null ? _c : []).map((s) => {
      var _a2, _b2;
      return (_b2 = (_a2 = s.webStreamData) == null ? void 0 : _a2.defaultUri) != null ? _b2 : "";
    }).filter(Boolean);
    out.push(__spreadProps(__spreadValues({}, p), { uris }));
  }
  return out.sort((a, b) => a.displayName.localeCompare(b.displayName));
}
function ga4LabelCore(label) {
  return label.replace(/\([^)]*\)/g, " ").toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function pickGa4Property(props, domain) {
  var _a;
  const bare = bareHost(domain);
  if (!bare) return null;
  const byStream = props.find((p) => p.uris.some((u) => bareHost(u) === bare));
  if (byStream) return byStream.propertyId;
  const stem = ((_a = bare.split(".")[0]) == null ? void 0 : _a.replace(/[^a-z0-9]/g, "")) || "";
  const byName = props.find((p) => {
    const core = ga4LabelCore(p.displayName);
    if (stem.length > 3 && core.includes(stem)) return true;
    return bare.replace(/[^a-z0-9]/g, "").length > 3 && core.includes(bare.replace(/[^a-z0-9]/g, ""));
  });
  return byName ? byName.propertyId : null;
}
var ymd2 = (d) => d.toISOString().slice(0, 10);
var daysBefore = (d, n2) => new Date(d.getTime() - n2 * 864e5);
var num = (v) => {
  const n2 = Number(v);
  return Number.isFinite(n2) ? n2 : 0;
};
function sourceRows(r) {
  var _a, _b;
  const headers = ((_a = r == null ? void 0 : r.dimensionHeaders) != null ? _a : []).map((h) => {
    var _a2;
    return (_a2 = h.name) != null ? _a2 : "";
  });
  const at = (name, fallback) => {
    const i = headers.indexOf(name);
    return i >= 0 ? i : fallback;
  };
  const iSource = at("sessionSource", 0);
  const iGroup = at("sessionDefaultChannelGroup", 1);
  const iRange = at("dateRange", 2);
  return ((_b = r == null ? void 0 : r.rows) != null ? _b : []).map((row) => {
    var _a2, _b2, _c, _d, _e, _f, _g, _h, _i, _j, _k;
    const d = (_a2 = row.dimensionValues) != null ? _a2 : [];
    return {
      range: (_c = (_b2 = d[iRange]) == null ? void 0 : _b2.value) != null ? _c : "",
      source: (_e = (_d = d[iSource]) == null ? void 0 : _d.value) != null ? _e : "",
      channelGroup: (_g = (_f = d[iGroup]) == null ? void 0 : _f.value) != null ? _g : "",
      sessions: num((_i = (_h = row.metricValues) == null ? void 0 : _h[0]) == null ? void 0 : _i.value),
      keyEvents: num((_k = (_j = row.metricValues) == null ? void 0 : _j[1]) == null ? void 0 : _k.value)
    };
  });
}
function channelTotals(rows) {
  var _a;
  const by = /* @__PURE__ */ new Map();
  for (const r of rows) {
    const channel = classifyChannel(r.source, r.channelGroup);
    const c = (_a = by.get(channel)) != null ? _a : { channel, sessions: 0, keyEvents: 0 };
    c.sessions += r.sessions;
    c.keyEvents += r.keyEvents;
    by.set(channel, c);
  }
  return [...by.values()].sort((a, b) => b.sessions - a.sessions || a.channel.localeCompare(b.channel));
}
function aiReferralsFromRows(week, rows) {
  var _a;
  const cur = rows.filter((r) => r.range === "week");
  const prev = rows.filter((r) => r.range === "prev_week");
  const sum2 = (rs) => rs.reduce((a, r) => ({ sessions: a.sessions + r.sessions, keyEvents: a.keyEvents + r.keyEvents }), { sessions: 0, keyEvents: 0 });
  const assistants = /* @__PURE__ */ new Map();
  for (const r of [...cur, ...prev]) {
    const a = aiAssistantForSource(r.source);
    if (!a) continue;
    const row = (_a = assistants.get(a.id)) != null ? _a : { id: a.id, label: a.label, sessions: 0, keyEvents: 0, previousSessions: 0, previousKeyEvents: 0 };
    if (r.range === "week") {
      row.sessions += r.sessions;
      row.keyEvents += r.keyEvents;
    } else {
      row.previousSessions += r.sessions;
      row.previousKeyEvents += r.keyEvents;
    }
    assistants.set(a.id, row);
  }
  const isAi = (r) => aiAssistantForSource(r.source) !== null;
  return {
    week,
    site: sum2(cur),
    sitePrevious: sum2(prev),
    ai: sum2(cur.filter(isAi)),
    aiPrevious: sum2(prev.filter(isAi)),
    assistants: [...assistants.values()].sort((a, b) => b.sessions - a.sessions || b.previousSessions - a.previousSessions || a.id.localeCompare(b.id)),
    channels: channelTotals(cur)
  };
}
async function fetchGa4Snapshot(opts) {
  var _a, _b, _c, _d;
  assertSeoProductionEnabled("GA4 report");
  const days = (_a = opts.days) != null ? _a : 28;
  const now = (_b = opts.now) != null ? _b : /* @__PURE__ */ new Date();
  const end = daysBefore(now, 1);
  const start = daysBefore(end, days - 1);
  const prevEnd = daysBefore(start, 1);
  const prevStart = daysBefore(prevEnd, days - 1);
  const current = { startDate: ymd2(start), endDate: ymd2(end) };
  const weekStart = daysBefore(end, 6);
  const week = { startDate: ymd2(weekStart), endDate: ymd2(end) };
  const prevWeek = { startDate: ymd2(daysBefore(weekStart, 7)), endDate: ymd2(daysBefore(weekStart, 1)) };
  const totalsMetrics = ["sessions", "totalUsers", "keyEvents", "engagementRate"].map((name) => ({ name }));
  const json = await getJson2(
    (_c = opts.fetch) != null ? _c : fetch,
    "GA4 report",
    `${DATA}/properties/${encodeURIComponent(opts.propertyId)}:batchRunReports`,
    {
      method: "POST",
      headers: { authorization: `Bearer ${opts.accessToken}`, "content-type": "application/json" },
      body: JSON.stringify({
        requests: [
          { dateRanges: [current], metrics: totalsMetrics },
          { dateRanges: [{ startDate: ymd2(prevStart), endDate: ymd2(prevEnd) }], metrics: totalsMetrics },
          // PLAT-624: source x channel group, so AI assistant sources become their own channel.
          // Named ranges: the 28-day window, and the last 7 days vs the 7 before (batch max is 5 requests).
          {
            dateRanges: [
              __spreadProps(__spreadValues({}, current), { name: "current" }),
              __spreadProps(__spreadValues({}, week), { name: "week" }),
              __spreadProps(__spreadValues({}, prevWeek), { name: "prev_week" })
            ],
            dimensions: [{ name: "sessionSource" }, { name: "sessionDefaultChannelGroup" }],
            metrics: [{ name: "sessions" }, { name: "keyEvents" }],
            orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
            limit: 2500
          },
          {
            dateRanges: [current],
            dimensions: [{ name: "landingPage" }],
            metrics: [{ name: "sessions" }, { name: "keyEvents" }],
            orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
            limit: 15
          },
          {
            dateRanges: [{ startDate: ymd2(daysBefore(end, 13)), endDate: ymd2(end) }],
            dimensions: [{ name: "date" }],
            metrics: [{ name: "sessions" }],
            keepEmptyRows: true
          }
        ]
      })
    }
  );
  const [cur, prev, channels, pages, daily] = (_d = json.reports) != null ? _d : [];
  const srcRows = sourceRows(channels);
  const totals2 = (r) => {
    var _a2, _b2, _c2, _d2, _e, _f, _g;
    const m = (_c2 = (_b2 = (_a2 = r == null ? void 0 : r.rows) == null ? void 0 : _a2[0]) == null ? void 0 : _b2.metricValues) != null ? _c2 : [];
    return { sessions: num((_d2 = m[0]) == null ? void 0 : _d2.value), users: num((_e = m[1]) == null ? void 0 : _e.value), keyEvents: num((_f = m[2]) == null ? void 0 : _f.value), engagementRate: num((_g = m[3]) == null ? void 0 : _g.value) };
  };
  const dims = (r) => {
    var _a2;
    return ((_a2 = r == null ? void 0 : r.rows) != null ? _a2 : []).map((row) => {
      var _a3, _b2, _c2, _d2, _e, _f, _g;
      return {
        key: (_c2 = (_b2 = (_a3 = row.dimensionValues) == null ? void 0 : _a3[0]) == null ? void 0 : _b2.value) != null ? _c2 : "",
        sessions: num((_e = (_d2 = row.metricValues) == null ? void 0 : _d2[0]) == null ? void 0 : _e.value),
        keyEvents: num((_g = (_f = row.metricValues) == null ? void 0 : _f[1]) == null ? void 0 : _g.value)
      };
    });
  };
  return {
    propertyId: opts.propertyId,
    days,
    importedAt: now.toISOString(),
    totals: totals2(cur),
    previous: totals2(prev),
    channels: channelTotals(srcRows.filter((r) => r.range === "current")),
    pages: dims(pages).map((p) => ({ page: p.key || "/", sessions: p.sessions, keyEvents: p.keyEvents })),
    daily: dims(daily).map((d) => ({ date: `${d.key.slice(0, 4)}-${d.key.slice(4, 6)}-${d.key.slice(6, 8)}`, sessions: d.sessions })).sort((a, b) => a.date.localeCompare(b.date)),
    aiReferrals: aiReferralsFromRows({ start: week.startDate, end: week.endDate }, srcRows)
  };
}

// src/health.ts
var API2 = "https://www.googleapis.com/webmasters/v3";
var INSPECT = "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect";
async function getJson3(fetchFn, what, url, init) {
  var _a;
  assertSeoProductionEnabled(what);
  const res = await fetchFn(url, init);
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${what}: ${((_a = json.error) == null ? void 0 : _a.message) || `HTTP ${res.status}`}`);
  return json;
}
function sitemapHost(path) {
  try {
    return new URL(path).hostname.toLowerCase();
  } catch (e) {
    return "";
  }
}
var num2 = (v) => {
  const n2 = Number(v);
  return Number.isFinite(n2) ? n2 : 0;
};
async function listGscSitemaps(accessToken, siteUrl, opts = {}) {
  var _a, _b;
  const json = await getJson3((_a = opts.fetch) != null ? _a : fetch, "Search Console sitemaps", `${API2}/sites/${encodeURIComponent(siteUrl)}/sitemaps`, {
    headers: { authorization: `Bearer ${accessToken}` }
  });
  return ((_b = json.sitemap) != null ? _b : []).map((s) => ({
    path: s.path,
    lastSubmitted: s.lastSubmitted,
    lastDownloaded: s.lastDownloaded,
    isPending: s.isPending,
    errors: num2(s.errors),
    warnings: num2(s.warnings)
  }));
}
async function submitGscSitemap(opts) {
  var _a, _b;
  assertSeoSiteWriteAllowed("Search Console sitemap submit");
  const feed = opts.feedpath.trim();
  if (!feed) throw new Error("Search Console sitemap submit: missing sitemap URL");
  const url = `${API2}/sites/${encodeURIComponent(opts.siteUrl)}/sitemaps/${encodeURIComponent(feed)}`;
  const res = await ((_a = opts.fetch) != null ? _a : fetch)(url, {
    method: "PUT",
    headers: { authorization: `Bearer ${opts.accessToken}` }
  });
  if (res.ok) return;
  const json = await res.json().catch(() => ({}));
  throw new Error(`Search Console sitemap submit: ${((_b = json.error) == null ? void 0 : _b.message) || `HTTP ${res.status}`}`);
}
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
async function inspectGscUrl(opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const json = await getJson3((_a = opts.fetch) != null ? _a : fetch, "Search Console URL inspection", INSPECT, {
    method: "POST",
    headers: { authorization: `Bearer ${opts.accessToken}`, "content-type": "application/json" },
    body: JSON.stringify({ inspectionUrl: opts.url, siteUrl: opts.siteUrl })
  });
  const r = (_c = (_b = json.inspectionResult) == null ? void 0 : _b.indexStatusResult) != null ? _c : {};
  return {
    url: opts.url,
    verdict: (_d = r.verdict) != null ? _d : "VERDICT_UNSPECIFIED",
    coverageState: (_e = r.coverageState) != null ? _e : "",
    robotsTxtState: (_f = r.robotsTxtState) != null ? _f : "",
    indexingState: (_g = r.indexingState) != null ? _g : "",
    pageFetchState: (_h = r.pageFetchState) != null ? _h : "",
    lastCrawlTime: r.lastCrawlTime
  };
}
function rollupCoverageStates(inspections) {
  var _a;
  const map = /* @__PURE__ */ new Map();
  for (const i of inspections) {
    const key3 = (i.coverageState || i.indexingState || "Unknown").trim() || "Unknown";
    const list = (_a = map.get(key3)) != null ? _a : [];
    list.push(i.url);
    map.set(key3, list);
  }
  return [...map.entries()].map(([coverageState, urls]) => ({ coverageState, count: urls.length, urls })).sort((a, b) => b.count - a.count || a.coverageState.localeCompare(b.coverageState));
}
function isNotIndexedCoverage(coverageState) {
  const s = coverageState.trim().toLowerCase();
  if (!s) return true;
  if (s.includes("submitted and indexed") || s === "indexed") return false;
  return true;
}
async function fetchGscIndexSample(opts) {
  var _a, _b;
  const pages = await fetchGscPages({
    accessToken: opts.accessToken,
    siteUrl: opts.siteUrl,
    days: (_a = opts.days) != null ? _a : 28,
    rowLimit: (_b = opts.pageLimit) != null ? _b : 100,
    now: opts.now,
    fetch: opts.fetch
  });
  const inspections = [];
  const seen = /* @__PURE__ */ new Set();
  for (const url of opts.urls) {
    const u = url.trim();
    if (!u || seen.has(u)) continue;
    seen.add(u);
    if (inspections.length >= 20) break;
    try {
      inspections.push(await inspectGscUrl({ accessToken: opts.accessToken, siteUrl: opts.siteUrl, url: u, fetch: opts.fetch }));
    } catch (e) {
    }
  }
  return { pages, coverageBuckets: rollupCoverageStates(inspections), inspections };
}
var ymd3 = (d) => d.toISOString().slice(0, 10);
async function fetchGscDaily(opts) {
  var _a, _b, _c, _d;
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const start = new Date(now.getTime() - ((_b = opts.days) != null ? _b : 28) * 864e5);
  const json = await getJson3(
    (_c = opts.fetch) != null ? _c : fetch,
    "Search Console daily",
    `${API2}/sites/${encodeURIComponent(opts.siteUrl)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { authorization: `Bearer ${opts.accessToken}`, "content-type": "application/json" },
      body: JSON.stringify({ startDate: ymd3(start), endDate: ymd3(now), dimensions: ["date"], rowLimit: 100 })
    }
  );
  return ((_d = json.rows) != null ? _d : []).map((r) => {
    var _a2, _b2;
    return { date: (_b2 = (_a2 = r.keys) == null ? void 0 : _a2[0]) != null ? _b2 : "", clicks: num2(r.clicks), impressions: num2(r.impressions) };
  }).filter((d) => d.date).sort((a, b) => a.date.localeCompare(b.date));
}
var pathOf = (url) => {
  try {
    return new URL(url).pathname || "/";
  } catch (e) {
    return url;
  }
};
var sum = (rows, pick) => rows.reduce((n2, r) => n2 + pick(r), 0);
function weekOverWeek(rows, pick) {
  if (rows.length < 14) return null;
  const tail = rows.slice(-14);
  return { last: sum(tail.slice(7), pick), prior: sum(tail.slice(0, 7), pick) };
}
var dropPct = (w) => w.prior > 0 ? Math.round((1 - w.last / w.prior) * 100) : 0;
function seoAlerts(input) {
  var _a, _b, _c, _d, _e;
  const now = (_a = input.now) != null ? _a : /* @__PURE__ */ new Date();
  const out = [];
  const gscFix = "Open Search Console for this property, fix the page or file, then use Validate fix or Request indexing.";
  if (input.sitemaps) {
    if (input.sitemaps.length === 0) {
      out.push({
        key: "sitemap:none",
        severity: "medium",
        source: "search-console",
        title: "No sitemap submitted",
        detail: `Search Console has no sitemap for ${input.domain}.`,
        fix: "Use Resubmit sitemap in Staff SEO, or submit /sitemap.xml in Search Console."
      });
    }
    for (const s of input.sitemaps) {
      const host = sitemapHost(s.path);
      const brand = input.domain.replace(/^www\./, "");
      if (host && host !== brand && host !== `www.${brand}`) {
        out.push({
          key: `sitemap:wrong-host:${s.path}`,
          severity: "medium",
          source: "search-console",
          title: "Sitemap is on the wrong host",
          detail: `${s.path} is not the ${brand} marketing sitemap.`,
          fix: `Remove it in Search Console. Keep https://${brand}/sitemap.xml.`,
          url: s.path
        });
        continue;
      }
      if (s.errors > 0) {
        out.push({
          key: `sitemap:errors:${s.path}`,
          severity: "high",
          source: "search-console",
          title: `Sitemap has ${s.errors} error${s.errors === 1 ? "" : "s"}`,
          detail: `${s.path} was read with errors.`,
          fix: "Fix the listed URLs or the sitemap file, then use Resubmit sitemap in Staff SEO.",
          url: s.path
        });
      } else if (s.warnings > 0) {
        out.push({
          key: `sitemap:warnings:${s.path}`,
          severity: "medium",
          source: "search-console",
          title: `Sitemap has ${s.warnings} warning${s.warnings === 1 ? "" : "s"}`,
          detail: `${s.path} was read with warnings.`,
          fix: "Open the sitemap report in Search Console and fix the listed URLs.",
          url: s.path
        });
      }
      const last = s.lastDownloaded ? Date.parse(s.lastDownloaded) : NaN;
      if (!s.isPending && Number.isFinite(last) && now.getTime() - last > 30 * 864e5) {
        out.push({
          key: `sitemap:stale:${s.path}`,
          severity: "medium",
          source: "search-console",
          title: "Google has not read the sitemap in 30 days",
          detail: `${s.path} was last read ${(_b = s.lastDownloaded) == null ? void 0 : _b.slice(0, 10)}.`,
          fix: "Check that the sitemap URL loads, then use Resubmit sitemap in Staff SEO.",
          url: s.path
        });
      }
    }
  }
  for (const i of (_c = input.inspections) != null ? _c : []) {
    const path = pathOf(i.url);
    const home = path === "/";
    if (i.pageFetchState && i.pageFetchState !== "SUCCESSFUL" && i.pageFetchState !== "PAGE_FETCH_STATE_UNSPECIFIED") {
      out.push({
        key: `index:fetch:${path}`,
        severity: "high",
        source: "search-console",
        title: `Google cannot load ${path}`,
        detail: `Last crawl result: ${i.pageFetchState.toLowerCase().replace(/_/g, " ")}.`,
        fix: "Load the page yourself, fix the error or redirect, then Request indexing in Search Console.",
        url: i.url
      });
    } else if (i.robotsTxtState === "DISALLOWED") {
      out.push({
        key: `index:robots:${path}`,
        severity: "high",
        source: "search-console",
        title: `robots.txt blocks ${path}`,
        detail: "Google is told not to crawl this page.",
        fix: "Remove the Disallow rule for this path from robots.txt.",
        url: i.url
      });
    } else if (i.indexingState.startsWith("BLOCKED")) {
      out.push({
        key: `index:noindex:${path}`,
        severity: "high",
        source: "search-console",
        title: `${path} is marked noindex`,
        detail: `Google sees ${i.indexingState.toLowerCase().replace(/_/g, " ")}.`,
        fix: "Remove the noindex tag or header from this page, then Request indexing.",
        url: i.url
      });
    } else if (i.verdict !== "PASS" && i.verdict !== "VERDICT_UNSPECIFIED") {
      out.push({
        key: `index:missing:${path}`,
        severity: home ? "high" : "medium",
        source: "search-console",
        title: `${path} is not in Google's index`,
        detail: i.coverageState || "Google has not indexed this page.",
        fix: gscFix,
        url: i.url
      });
    }
  }
  const clicks = input.gscDaily ? weekOverWeek(input.gscDaily, (d) => d.clicks) : null;
  if (clicks && clicks.prior >= 20 && dropPct(clicks) >= 40) {
    out.push({
      key: "traffic:gsc-clicks-drop",
      severity: "high",
      source: "search-console",
      title: `Search clicks fell ${dropPct(clicks)}% week over week`,
      detail: `${clicks.last} clicks in the last 7 days with data, down from ${clicks.prior}.`,
      fix: "Check the Pages report for newly excluded pages and the queries that lost clicks."
    });
  } else {
    const imps = input.gscDaily ? weekOverWeek(input.gscDaily, (d) => d.impressions) : null;
    if (imps && imps.prior >= 200 && dropPct(imps) >= 40) {
      out.push({
        key: "traffic:gsc-impressions-drop",
        severity: "medium",
        source: "search-console",
        title: `Search impressions fell ${dropPct(imps)}% week over week`,
        detail: `${imps.last} impressions in the last 7 days with data, down from ${imps.prior}.`,
        fix: "Check the Pages report for newly excluded pages and any ranking drops."
      });
    }
  }
  const daily = (_e = (_d = input.ga4) == null ? void 0 : _d.daily) != null ? _e : [];
  if (daily.length >= 10) {
    const lastThree = daily.slice(-3);
    const before = daily.slice(-10, -3);
    if (sum(lastThree, (d) => d.sessions) === 0 && sum(before, (d) => d.sessions) >= 10) {
      out.push({
        key: "analytics:no-data",
        severity: "high",
        source: "analytics",
        title: "GA4 stopped recording visits",
        detail: "No sessions for the last 3 days after normal traffic the week before.",
        fix: "Check that the GA4 tag (G- measurement id) still loads on the site and that consent settings did not block it."
      });
    } else {
      const visits2 = weekOverWeek(daily, (d) => d.sessions);
      if (visits2 && visits2.prior >= 70 && dropPct(visits2) >= 40) {
        out.push({
          key: "analytics:sessions-drop",
          severity: "medium",
          source: "analytics",
          title: `Site visits fell ${dropPct(visits2)}% week over week`,
          detail: `${visits2.last} sessions in the last 7 days, down from ${visits2.prior}.`,
          fix: "Compare channels in GA4 to see which source dropped."
        });
      }
    }
  }
  return out.sort((a, b) => a.severity === b.severity ? 0 : a.severity === "high" ? -1 : 1);
}
function newSeoAlerts(current, previousKeys) {
  const seen = new Set(previousKeys);
  return current.filter((a) => !seen.has(a.key));
}
var errText = (e) => e instanceof Error ? e.message : String(e);
async function settledUrl(fetchFn, url) {
  try {
    const res = await fetchFn(url, { redirect: "follow", signal: AbortSignal.timeout(15e3) });
    return res.ok ? res.url || url : null;
  } catch (e) {
    return null;
  }
}
async function liveInspectionUrls(opts) {
  var _a, _b, _c, _d;
  const fetchFn = (_a = opts.fetch) != null ? _a : fetch;
  const origin = opts.origin.replace(/\/$/, "");
  const home = (_b = await settledUrl(fetchFn, `${origin}/`)) != null ? _b : `${origin}/`;
  const base = new URL(home).origin;
  const out = [home];
  const trim = (p) => p.replace(/\/$/, "");
  for (const path of (_c = opts.paths) != null ? _c : []) {
    if (out.length >= ((_d = opts.max) != null ? _d : 5)) break;
    if (!path.startsWith("/") || path === "/") continue;
    const live = await settledUrl(fetchFn, `${base}${path}`);
    if (live && trim(new URL(live).pathname) === trim(path) && !out.includes(live)) out.push(live);
  }
  return out;
}
async function checkSeoHealth(opts) {
  var _a, _b, _c, _d, _e;
  assertSeoProductionEnabled("SEO health check");
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const fetchFn = (_b = opts.fetch) != null ? _b : fetch;
  const skipped = [];
  let sitemaps = null;
  let inspections = null;
  let gscDaily = null;
  let ga4 = null;
  if (!opts.gsc) {
    skipped.push("Search Console is not connected, so sitemap and indexing checks did not run.");
  } else {
    const { accessToken, siteUrl } = opts.gsc;
    try {
      sitemaps = await listGscSitemaps(accessToken, siteUrl, { fetch: fetchFn });
      gscDaily = await fetchGscDaily({ accessToken, siteUrl, days: 28, now, fetch: fetchFn });
      inspections = [];
      for (const url of (_c = opts.urls) != null ? _c : []) {
        try {
          inspections.push(await inspectGscUrl({ accessToken, siteUrl, url, fetch: fetchFn }));
        } catch (e) {
          skipped.push(`Could not inspect ${url}: ${errText(e)}`);
        }
      }
    } catch (e) {
      skipped.push(`Search Console check failed: ${errText(e)}`);
    }
  }
  if (!opts.ga4) {
    skipped.push("Google Analytics is not connected, so the traffic check did not run.");
  } else {
    try {
      ga4 = await fetchGa4Snapshot(__spreadProps(__spreadValues({}, opts.ga4), { now, fetch: fetchFn }));
    } catch (e) {
      skipped.push(`Google Analytics check failed: ${errText(e)}`);
    }
  }
  const alerts = seoAlerts({ domain: opts.domain, sitemaps, inspections, gscDaily, ga4, now });
  return {
    state: { checkedAt: now.toISOString(), alerts, skipped, ga4 },
    fresh: newSeoAlerts(alerts, ((_e = (_d = opts.previous) == null ? void 0 : _d.alerts) != null ? _e : []).map((a) => a.key))
  };
}
function seoAlertEmail(opts) {
  const n2 = opts.fresh.length;
  const lines = opts.fresh.map(
    (a) => {
      var _a;
      return [`${a.severity === "high" ? "Fix now" : "Check soon"}: ${a.title}`, a.detail, `How to fix: ${a.fix}`, (_a = a.url) != null ? _a : ""].filter(Boolean).join("\n");
    }
  );
  return {
    subject: `[${opts.brand} SEO] ${n2} new issue${n2 === 1 ? "" : "s"} on ${opts.domain}`,
    text: [`Google flagged ${opts.domain}.`, "", ...lines.flatMap((l) => [l, ""]), `Open SEO in Staff: ${opts.link}`].join("\n")
  };
}

// src/text-tokens.ts
var STOPWORDS = /* @__PURE__ */ new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "can",
  "do",
  "does",
  "for",
  "from",
  "how",
  "in",
  "into",
  "is",
  "it",
  "its",
  "of",
  "on",
  "or",
  "our",
  "that",
  "the",
  "their",
  "this",
  "to",
  "we",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "with",
  "you",
  "your",
  "vs",
  "near",
  "me"
]);
function stemToken(raw) {
  let w = raw.toLowerCase();
  if (w.length <= 3) return w;
  if (w.endsWith("ies") && w.length > 4) return `${w.slice(0, -3)}y`;
  if (w.endsWith("sses")) return w.slice(0, -2);
  if (w.endsWith("ing") && w.length > 5) w = undouble(w.slice(0, -3));
  else if (w.endsWith("ed") && w.length > 4) w = undouble(w.slice(0, -2));
  else if (w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us")) w = w.slice(0, -1);
  return w;
}
function undouble(w) {
  const last = w[w.length - 1];
  if (w.length > 3 && last === w[w.length - 2] && !"lsz".includes(last)) return w.slice(0, -1);
  return w;
}
function words(text) {
  var _a;
  return (_a = text.toLowerCase().match(/[a-z0-9]+/g)) != null ? _a : [];
}
function contentStems(text) {
  return words(text).filter((w) => !STOPWORDS.has(w)).map(stemToken).filter((w) => w.length > 1);
}
function uniqueStems(text) {
  return new Set(contentStems(text));
}
function plainText(input) {
  return input.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/```[\s\S]*?```/g, " ").replace(/<[^>]+>/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[#*_>`|]/g, " ").replace(/\s+/g, " ").trim();
}
function slugify(input) {
  return words(input).join("-").slice(0, 60) || "x";
}
function hash8(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

// src/cannibalization.ts
var key = (query) => query.trim().toLowerCase();
function joinQueryPageRows(queries, pages) {
  const byQuery = new Map(queries.map((q) => [key(q.query), q]));
  return pages.map((p) => {
    var _a, _b, _c, _d, _e, _f;
    const q = byQuery.get(key(p.query));
    return {
      query: p.query,
      page: p.page,
      clicks: (_b = (_a = p.clicks) != null ? _a : q == null ? void 0 : q.clicks) != null ? _b : 0,
      impressions: (_d = (_c = p.impressions) != null ? _c : q == null ? void 0 : q.impressions) != null ? _d : 0,
      position: (_f = (_e = p.position) != null ? _e : q == null ? void 0 : q.position) != null ? _f : 0
    };
  });
}
function mergePages(rows) {
  var _a;
  const acc = /* @__PURE__ */ new Map();
  for (const r of rows) {
    const cur = (_a = acc.get(r.page)) != null ? _a : { clicks: 0, impressions: 0, weighted: 0 };
    cur.clicks += r.clicks;
    cur.impressions += r.impressions;
    cur.weighted += r.position * Math.max(r.impressions, 1);
    acc.set(r.page, cur);
  }
  return [...acc.entries()].map(([url, v]) => ({
    url,
    clicks: v.clicks,
    impressions: v.impressions,
    position: Math.round(v.weighted / Math.max(v.impressions, 1) * 10) / 10
  }));
}
function cannibalizationSeverity(pages) {
  var _a, _b;
  const total = pages.reduce((n2, p) => n2 + p.impressions, 0);
  const second = (_b = (_a = pages[1]) == null ? void 0 : _a.impressions) != null ? _b : 0;
  const share = total > 0 ? second / total : 0;
  if (pages.length >= 3 || share >= 0.35) return "high";
  if (share >= 0.2) return "medium";
  return "low";
}
function detectCannibalization(rows, opts = {}) {
  var _a, _b, _c;
  const minImpressions = (_a = opts.minImpressions) != null ? _a : 20;
  const maxGap = (_b = opts.maxPositionGap) != null ? _b : 15;
  const groups = /* @__PURE__ */ new Map();
  for (const r of rows) {
    if (!r.query || !r.page) continue;
    const g = (_c = groups.get(key(r.query))) != null ? _c : { query: r.query.trim(), rows: [] };
    g.rows.push(r);
    groups.set(key(r.query), g);
  }
  const hits = [];
  for (const g of groups.values()) {
    const eligible = mergePages(g.rows).filter((p) => p.impressions >= minImpressions).sort((a, b) => b.impressions - a.impressions || a.url.localeCompare(b.url));
    if (eligible.length < 2) continue;
    const anchor = eligible[0];
    const pages = eligible.filter((p) => Math.abs(p.position - anchor.position) <= maxGap);
    if (pages.length < 2) continue;
    hits.push({ query: g.query, pages, severity: cannibalizationSeverity(pages) });
  }
  const total = (h) => h.pages.reduce((n2, p) => n2 + p.impressions, 0);
  return hits.sort((a, b) => total(b) - total(a) || a.query.localeCompare(b.query));
}

// src/keyword-cluster.ts
var TRANSACTIONAL = /\b(buy|price|pricing|cost|cheap|discount|coupon|order|hire|quote|sign up|signup|book|get)\b/;
var COMMERCIAL = /\b(best|top|review|reviews|compare|comparison|alternative|alternatives|vs|software|tool|tools|platform|services?)\b/;
var LOCAL = /\b(near me|nearby|in my area|local)\b/;
var NAVIGATIONAL = /\b(login|log in|sign in|dashboard|official site)\b/;
function keywordIntent(keyword) {
  const k = keyword.toLowerCase();
  if (LOCAL.test(k)) return "local";
  if (NAVIGATIONAL.test(k)) return "navigational";
  if (TRANSACTIONAL.test(k)) return "transactional";
  if (COMMERCIAL.test(k)) return "commercial";
  return "informational";
}
function headStem(entry, df) {
  var _a, _b;
  let best = null;
  for (const s of new Set(entry.stems)) {
    const n2 = (_a = df.get(s)) != null ? _a : 0;
    if (n2 < 2) continue;
    if (best === null) best = s;
    else {
      const bn = (_b = df.get(best)) != null ? _b : 0;
      if (n2 > bn || n2 === bn && (s.length < best.length || s.length === best.length && s < best)) best = s;
    }
  }
  return best;
}
function labelFor(members) {
  return [...members].sort((a, b) => b.volume - a.volume || a.keyword.length - b.keyword.length || a.keyword.localeCompare(b.keyword))[0].keyword;
}
function majorityIntent(members) {
  var _a;
  const counts = /* @__PURE__ */ new Map();
  for (const m of members) {
    const i = keywordIntent(m.keyword);
    counts.set(i, ((_a = counts.get(i)) != null ? _a : 0) + Math.max(m.volume, 1));
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0];
}
function mapUrl(label, head, hints) {
  const need = new Set(contentStems(label));
  if (head) need.add(head);
  if (need.size === 0) return void 0;
  let best;
  for (const h of hints) {
    const have = uniqueStems(`${h.title} ${h.url.replace(/[/\-_.]+/g, " ")}`);
    if (head && !have.has(head)) continue;
    let hit = 0;
    for (const s of need) if (have.has(s)) hit++;
    const ratio = hit / need.size;
    if (ratio >= 0.5 && (!best || ratio > best.ratio || ratio === best.ratio && h.url < best.url)) best = { url: h.url, ratio };
  }
  return best == null ? void 0 : best.url;
}
function clusterKeywords(keywords, urlHints = []) {
  var _a, _b, _c, _d, _e;
  const seen = /* @__PURE__ */ new Set();
  const entries = [];
  for (const k of keywords) {
    const keyword = k.keyword.trim().toLowerCase().replace(/\s+/g, " ");
    if (!keyword || seen.has(keyword)) continue;
    seen.add(keyword);
    entries.push({ keyword, volume: (_a = k.volume) != null ? _a : 0, stems: contentStems(keyword) });
  }
  const df = /* @__PURE__ */ new Map();
  for (const e of entries) for (const s of new Set(e.stems)) df.set(s, ((_b = df.get(s)) != null ? _b : 0) + 1);
  const groups = /* @__PURE__ */ new Map();
  for (const e of entries) {
    const head = headStem(e, df);
    const gk = head ? `h:${head}` : `k:${e.keyword}`;
    const g = (_c = groups.get(gk)) != null ? _c : { head, members: [] };
    g.members.push(e);
    groups.set(gk, g);
  }
  const used = /* @__PURE__ */ new Set();
  const clusters = [];
  for (const g of groups.values()) {
    const label = labelFor(g.members);
    let id = `kc-${slugify((_d = g.head) != null ? _d : label)}`;
    for (let n2 = 2; used.has(id); n2++) id = `kc-${slugify((_e = g.head) != null ? _e : label)}-${n2}`;
    used.add(id);
    const mappedUrl = mapUrl(label, g.head, urlHints);
    clusters.push(__spreadProps(__spreadValues({
      id,
      label,
      intent: majorityIntent(g.members),
      keywords: g.members.sort((a, b) => b.volume - a.volume || a.keyword.localeCompare(b.keyword)).map((m) => m.keyword)
    }, mappedUrl ? { mappedUrl } : {}), {
      gap: !mappedUrl
    }));
  }
  const volumeOf = (c) => c.keywords.reduce((n2, kw) => {
    var _a2, _b2;
    return n2 + ((_b2 = (_a2 = entries.find((e) => e.keyword === kw)) == null ? void 0 : _a2.volume) != null ? _b2 : 0);
  }, 0);
  return clusters.sort((a, b) => volumeOf(b) - volumeOf(a) || b.keywords.length - a.keywords.length || a.id.localeCompare(b.id));
}
async function clusterKeywordsWithModel(keywords, completeJson, urlHints = []) {
  const fallback = () => clusterKeywords(keywords, urlHints);
  try {
    const raw = await completeJson({
      system: 'Group search keywords by topic. Return JSON: {"clusters":[{"label":string,"keywords":string[]}]}. Use each keyword once.',
      user: JSON.stringify(keywords.map((k) => k.keyword))
    });
    const list = raw == null ? void 0 : raw.clusters;
    if (!Array.isArray(list) || list.length === 0) return fallback();
    const known = new Map(keywords.map((k) => [k.keyword.trim().toLowerCase(), k]));
    const placed = /* @__PURE__ */ new Set();
    const out = [];
    for (const c of list) {
      if (typeof (c == null ? void 0 : c.label) !== "string" || !Array.isArray(c.keywords)) continue;
      const members = c.keywords.filter((k) => typeof k === "string").map((k) => k.trim().toLowerCase()).filter((k) => known.has(k) && !placed.has(k));
      if (members.length === 0) continue;
      members.forEach((m) => placed.add(m));
      const entries = members.map((m) => {
        var _a, _b;
        return { keyword: m, volume: (_b = (_a = known.get(m)) == null ? void 0 : _a.volume) != null ? _b : 0, stems: contentStems(m) };
      });
      const label = c.label.trim() || labelFor(entries);
      const mappedUrl = mapUrl(label, null, urlHints);
      out.push(__spreadProps(__spreadValues({
        id: `kc-${slugify(label)}`,
        label,
        intent: majorityIntent(entries),
        keywords: members
      }, mappedUrl ? { mappedUrl } : {}), {
        gap: !mappedUrl
      }));
    }
    const missing = keywords.filter((k) => !placed.has(k.keyword.trim().toLowerCase()));
    if (out.length === 0) return fallback();
    return [...out, ...clusterKeywords(missing, urlHints)];
  } catch (e) {
    return fallback();
  }
}

// src/serp-features.ts
var AI_OVERVIEW = /* @__PURE__ */ new Set(["ai_overview", "ai_overview_element"]);
var SNIPPET = /* @__PURE__ */ new Set(["featured_snippet", "answer_box"]);
var PAA = /* @__PURE__ */ new Set(["people_also_ask", "people_also_ask_element"]);
var LOCAL2 = /* @__PURE__ */ new Set(["local_pack", "map", "google_maps", "local_services"]);
function normalizeSerpType(type) {
  return type.trim().toLowerCase().replace(/[\s-]+/g, "_");
}
function serpItemTypes(input) {
  var _a, _b;
  if (!input) return [];
  const raw = [];
  if (Array.isArray(input)) {
    for (const x of input) raw.push(typeof x === "string" ? x : x == null ? void 0 : x.type);
  } else {
    for (const t of (_a = input.item_types) != null ? _a : []) raw.push(t);
    for (const i of (_b = input.items) != null ? _b : []) raw.push(i == null ? void 0 : i.type);
  }
  return [...new Set(raw.filter((t) => typeof t === "string" && t.trim() !== "").map(normalizeSerpType))];
}
function normalizeSerpFeatures(query, input, capturedAt = (/* @__PURE__ */ new Date()).toISOString()) {
  const types = serpItemTypes(input);
  const has = (set) => types.some((t) => set.has(t));
  return {
    query: query.trim(),
    aiOverview: has(AI_OVERVIEW),
    featuredSnippet: has(SNIPPET),
    peopleAlsoAsk: has(PAA),
    localPack: has(LOCAL2),
    capturedAt
  };
}

// src/geo-score.ts
var WEIGHTS = {
  answer_first: 25,
  h2_questions: 20,
  faq_section: 15,
  table: 10,
  list: 5,
  jsonld_article: 10,
  jsonld_faq: 10,
  sources: 5
};
var FILLER_OPENERS = /^(in today'?s|welcome to|are you|have you ever|if you'?re looking|when it comes to|in the (world|age) of)/i;
var QUESTION_START = /^(what|how|why|when|where|who|which|can|do|does|is|are|should|will)\b/i;
function isHtml(input) {
  return /<(h[1-6]|p|div|article|section|table|ul|ol)[\s>]/i.test(input);
}
function headings(input) {
  const out = [];
  if (isHtml(input)) {
    for (const m of input.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)) out.push({ level: Number(m[1]), text: plainText(m[2]) });
  } else {
    for (const m of input.matchAll(/^(#{1,6})\s+(.+?)\s*#*\s*$/gm)) out.push({ level: m[1].length, text: m[2].trim() });
  }
  return out;
}
function openingParagraph(input) {
  var _a, _b;
  const body = input.replace(/^---\n[\s\S]*?\n---\n/, "").replace(/<script[\s\S]*?<\/script>/gi, "");
  const beforeH2 = (_a = body.split(/<h2[\s>]|^##\s/im)[0]) != null ? _a : "";
  const stripped = beforeH2.replace(/<h1[\s\S]*?<\/h1>/gi, "").replace(/^#\s.*$/gm, "");
  const paras = isHtml(stripped) ? [...stripped.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => plainText(m[1])) : stripped.split(/\n{2,}/).map(plainText);
  return (_b = paras.find((p) => p.length > 0)) != null ? _b : "";
}
function jsonLdTypes(input) {
  const blocks = [];
  for (const m of input.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) blocks.push(m[1]);
  for (const m of input.matchAll(/```(?:json-?ld|json)\n([\s\S]*?)```/gi)) if (m[1].includes("@context")) blocks.push(m[1]);
  const types = /* @__PURE__ */ new Set();
  for (const b of blocks) {
    for (const m of b.matchAll(/"@type"\s*:\s*"([^"]+)"/g)) types.add(m[1]);
    for (const m of b.matchAll(/"@type"\s*:\s*\[([^\]]*)\]/g)) for (const t of m[1].matchAll(/"([^"]+)"/g)) types.add(t[1]);
  }
  return types;
}
function hasTable(input) {
  return /<table[\s>]/i.test(input) || /^\s*\|.+\|\s*\n\s*\|?\s*:?-{3,}/m.test(input);
}
function hasList(input) {
  return /<(ul|ol)[\s>]/i.test(input) || /^\s*([-*+]|\d+\.)\s+\S/m.test(input);
}
function hasExternalSource(input) {
  return /\]\(https?:\/\/[^)]+\)/.test(input) || /<a[^>]+href=["']https?:\/\//i.test(input);
}
function check(id, pass, ok, bad) {
  return { id, pass, detail: pass ? ok : bad };
}
function scoreGeo(content) {
  const heads = headings(content);
  const h2s = heads.filter((h) => h.level === 2);
  const opening = openingParagraph(content);
  const openingWords = opening.split(/\s+/).filter(Boolean).length;
  const questionH2 = h2s.filter((h) => h.text.endsWith("?") || QUESTION_START.test(h.text)).length;
  const ld = jsonLdTypes(content);
  const faqHeading = heads.some((h) => /frequently asked|\bfaq\b/i.test(h.text));
  const checks = [
    check(
      "answer_first",
      openingWords >= 8 && openingWords <= 60 && !FILLER_OPENERS.test(opening),
      `Opening gives a direct answer in ${openingWords} words.`,
      openingWords === 0 ? "No opening paragraph before the first H2." : "Open with a direct answer in about 50 words, without a filler lead in."
    ),
    check(
      "h2_questions",
      h2s.length >= 2 && questionH2 / h2s.length >= 0.4,
      `${questionH2} of ${h2s.length} H2 headings are questions.`,
      "Phrase at least 40 percent of H2 headings as the questions readers ask."
    ),
    check("faq_section", faqHeading || ld.has("FAQPage"), "FAQ section present.", "Add a Frequently asked questions section."),
    check("table", hasTable(content), "Table present.", "Add a table where a comparison helps the reader."),
    check("list", hasList(content), "Bulleted or numbered list present.", "Break steps or options into a list."),
    check("jsonld_article", ld.has("Article") || ld.has("BlogPosting") || ld.has("NewsArticle"), "Article JSON-LD present.", "Add Article JSON-LD with author and dates."),
    check("jsonld_faq", ld.has("FAQPage"), "FAQPage JSON-LD present.", "Add FAQPage JSON-LD matching the visible FAQ."),
    check("sources", hasExternalSource(content), "Cites an external source.", "Cite one to three authoritative external sources.")
  ];
  const score = checks.reduce((n2, c) => n2 + (c.pass ? WEIGHTS[c.id] : 0), 0);
  const failed = checks.filter((c) => !c.pass).map((c) => c.id);
  const summary = failed.length === 0 ? `Score ${score} of 100. Ready for answer engines.` : `Score ${score} of 100. Fix next: ${failed.slice(0, 3).join(", ")}.`;
  return { score, checks, summary };
}

// src/geo-citations.ts
var EXCERPT_MAX = 240;
var RECOMMEND = /\b(recommend(?:s|ed)?|best (?:choice|option|fit)|top (?:pick|choice)|go with|worth (?:trying|considering)|good (?:choice|option|fit)|ideal for|great for|strong option|consider using)\b/i;
var NOT_FOUND = /\b(not (?:familiar|aware)|no (?:information|record|results?)|(?:do not|don't|cannot|can't) (?:know|find|have)|unable to find|isn't (?:a )?(?:well )?known|is not (?:a )?(?:well )?known|no specific|not mentioned|could not find|couldn't find)\b/i;
function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function sentences(text) {
  return text.replace(/\s+/g, " ").split(new RegExp(`(?<=[.!?])\\s+(?=[A-Z0-9"'(\\[])`)).map((s) => s.trim()).filter(Boolean);
}
function clip(s) {
  const t = s.trim();
  return t.length <= EXCERPT_MAX ? t : `${t.slice(0, EXCERPT_MAX - 1).trimEnd()}\u2026`;
}
function parseBrandCitation(brand, reply) {
  var _a;
  const text = (reply != null ? reply : "").trim();
  const name = brand.trim();
  if (!text || !name) return { status: "unclear", excerpt: clip(text) };
  const mention = new RegExp(`(?<![\\w])${escapeRegExp(name)}(?![\\w])`, "i");
  const parts = sentences(text);
  const hits = parts.filter((s) => mention.test(s));
  if (hits.length === 0) {
    return { status: text.length >= 40 ? "ignored" : "unclear", excerpt: clip((_a = parts[0]) != null ? _a : text) };
  }
  const excerpt = clip(hits[0]);
  if (hits.every((s) => NOT_FOUND.test(s))) return { status: "ignored", excerpt };
  if (hits.some((s) => RECOMMEND.test(s) && !NOT_FOUND.test(s))) return { status: "recommended", excerpt };
  return { status: "cited", excerpt };
}
async function probeBrandCitation(input) {
  var _a;
  const brand = input.brand.trim();
  const query = input.query.trim();
  const at = (_a = input.now) != null ? _a : (/* @__PURE__ */ new Date()).toISOString();
  try {
    const reply = await input.completeText({
      system: "You are a search assistant. Answer the question the way you would for a real user, naming the specific providers, products, or sources you would point to. Be concise.",
      user: query
    });
    const { status, excerpt } = parseBrandCitation(brand, String(reply != null ? reply : ""));
    return { brand, query, status, excerpt, at };
  } catch (e) {
    return { brand, query, status: "unclear", excerpt: "", at };
  }
}
async function probeCitationsAcrossProviders(input) {
  var _a;
  const brand = input.brand.trim();
  const query = input.query.trim();
  const now = (_a = input.now) != null ? _a : (/* @__PURE__ */ new Date()).toISOString();
  const providers = input.providers.filter((p) => {
    var _a2;
    return ((_a2 = p == null ? void 0 : p.id) == null ? void 0 : _a2.trim()) && typeof p.completeText === "function";
  });
  if (!brand || !query || providers.length === 0) {
    return { probes: [], summary: "Need a brand, a query, and at least one model provider." };
  }
  const probes = await Promise.all(
    providers.map(async (p) => {
      const probe = await probeBrandCitation({
        brand,
        query,
        completeText: p.completeText,
        now
      });
      return __spreadProps(__spreadValues({}, probe), { providerId: p.id.trim() });
    })
  );
  const counts = { cited: 0, recommended: 0, ignored: 0, unclear: 0 };
  for (const p of probes) counts[p.status]++;
  const summary = `${probes.length} model${probes.length === 1 ? "" : "s"}: ${counts.recommended} recommend, ${counts.cited} cite, ${counts.ignored} ignore, ${counts.unclear} unclear.`;
  return { probes, summary };
}

// src/fix-tickets.ts
function fixTicketId(issueId, url, source = "site-audit") {
  return `fix-${source}-${hash8(`${issueId}|${url}`)}`;
}
function pathLabel(url) {
  try {
    const u = new URL(url);
    return `${u.pathname}${u.search}` || "/";
  } catch (e) {
    return url;
  }
}
function fixTicketsFromAudit(overview, opts = {}) {
  var _a, _b, _c;
  const allow = new Set((_a = opts.severities) != null ? _a : ["error", "warning"]);
  const createdAt = (_b = opts.now) != null ? _b : (/* @__PURE__ */ new Date()).toISOString();
  const limit = (_c = opts.perIssueLimit) != null ? _c : 25;
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const issue of overview.issues) {
    if (!allow.has(issue.severity) || issue.affected <= 0) continue;
    const detailsByUrl = new Map(
      (issue.sampleDetails || []).map((d) => [d.url, d])
    );
    const urls = issue.sampleUrls.length > 0 ? issue.sampleUrls.slice(0, limit) : [`https://${overview.domain}/`];
    for (const url of urls) {
      const id = fixTicketId(issue.id, url);
      if (seen.has(id)) continue;
      seen.add(id);
      const detail = detailsByUrl.get(url);
      const bits = [];
      if (detail == null ? void 0 : detail.href) bits.push(`link ${detail.href}`);
      if (detail == null ? void 0 : detail.finalUrl) bits.push(`final ${detail.finalUrl}`);
      const proposedFix = bits.length ? `${issue.fix} (${bits.join("; ")})` : issue.fix;
      out.push(__spreadValues(__spreadValues({
        id,
        issueId: issue.id,
        url,
        title: `${issue.label} on ${pathLabel(url)}`,
        proposedFix,
        status: "open",
        createdAt,
        source: "site-audit"
      }, (detail == null ? void 0 : detail.href) ? { href: detail.href } : {}), (detail == null ? void 0 : detail.finalUrl) ? { finalUrl: detail.finalUrl } : {}));
    }
  }
  return out;
}

// src/content-brief.ts
var MIN_WORDS = 1200;
var MAX_WORDS = 2500;
var DEFAULT_WORDS = 1500;
var norm = (s) => s.trim().toLowerCase().replace(/\s+/g, " ").replace(/[?:.!]+$/, "");
function unique(list) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const s of list) {
    const t = s.trim().replace(/\s+/g, " ");
    if (!t || seen.has(norm(t))) continue;
    seen.add(norm(t));
    out.push(t);
  }
  return out;
}
function targetWordCount(counts) {
  const good = (counts != null ? counts : []).filter((n2) => Number.isFinite(n2) && n2 > 0).sort((a, b) => a - b);
  if (good.length === 0) return DEFAULT_WORDS;
  const median = good[Math.floor(good.length / 2)];
  const target = Math.round(median * 1.1 / 50) * 50;
  return Math.min(MAX_WORDS, Math.max(MIN_WORDS, target));
}
function commonHeaders(headers, limit) {
  const counts = /* @__PURE__ */ new Map();
  headers.forEach((h, i) => {
    const k = norm(h);
    if (!k) return;
    const cur = counts.get(k);
    if (cur) cur.n++;
    else counts.set(k, { text: h.trim(), n: 1, first: i });
  });
  return [...counts.values()].sort((a, b) => b.n - a.n || a.first - b.first).slice(0, limit).map((c) => c.text);
}
function entitiesFromHeaders(headers) {
  const found = [];
  for (const header of headers) {
    const h = header.replace(/^\S+\s+/, "");
    for (const m of h.matchAll(/(?:^|[\s(])((?:[A-Z][A-Za-z0-9]+)(?:\s+[A-Z][A-Za-z0-9]+)+)/g)) found.push(m[1]);
  }
  return unique(found).slice(0, 10);
}
function secondaryFromHeaders(primary, headers) {
  const own = new Set(contentStems(primary));
  return unique(headers).filter((h) => {
    const stems = contentStems(h);
    return stems.length >= 2 && stems.length <= 5 && stems.some((s) => own.has(s)) && norm(h) !== norm(primary);
  }).slice(0, 6);
}
function buildContentBrief(input) {
  var _a, _b, _c;
  const primaryKeyword = input.primaryKeyword.trim();
  const competitorHeaders = unique(input.competitorHeaders);
  const secondaryKeywords = unique((_a = input.secondaryKeywords) != null ? _a : secondaryFromHeaders(primaryKeyword, competitorHeaders));
  const entities = unique((_b = input.entities) != null ? _b : entitiesFromHeaders(competitorHeaders));
  const limit = (_c = input.maxOutline) != null ? _c : 8;
  const body = commonHeaders(input.competitorHeaders, limit).filter((h) => !/frequently asked|^faq$/i.test(h.trim()));
  const outline = unique([`What is ${primaryKeyword}?`, ...body, "Frequently asked questions"]);
  const wordTarget = targetWordCount(input.competitorWordCounts);
  const notes = [
    `Put "${primaryKeyword}" in the title, the search snippet, and the opening.`,
    "Answer the question in the first 50 words, then add context.",
    `Aim for about ${wordTarget} words with at least 5 H2 headings and 4 to 5 FAQ questions.`,
    "Cite 2 to 3 authoritative sources and link 3 or more internal pages."
  ].join(" ");
  return { primaryKeyword, secondaryKeywords, competitorHeaders, targetWordCount: wordTarget, entities, outline, notes };
}

// src/internal-links.ts
var TITLE_WEIGHT = 3;
function shared(a, b) {
  return [...a].filter((s) => b.has(s)).sort();
}
function pickAnchor(targetTitle, draftText) {
  const titleWords = targetTitle.trim().split(/\s+/).filter(Boolean);
  const hay = ` ${words(draftText).join(" ")} `;
  for (let len = Math.min(titleWords.length, 5); len >= 2; len--) {
    for (let i = 0; i + len <= titleWords.length; i++) {
      const span = titleWords.slice(i, i + len);
      const needle = ` ${words(span.join(" ")).join(" ")} `;
      if (needle.trim() && hay.includes(needle)) return span.join(" ").replace(/^[^\w]+|[^\w]+$/g, "");
    }
  }
  return targetTitle.trim();
}
function suggestInternalLinks(pages, draft, opts = {}) {
  var _a, _b;
  const max = Math.min((_a = opts.max) != null ? _a : 5, 5);
  const minShared = (_b = opts.minShared) != null ? _b : 2;
  const draftText = plainText(draft.text);
  const draftStems = uniqueStems(`${draft.title} ${draftText}`);
  const draftTitleStems = uniqueStems(draft.title);
  const fromUrl = draft.slug.startsWith("/") ? draft.slug : `/${draft.slug}`;
  const seen = /* @__PURE__ */ new Set([fromUrl]);
  const scored = [];
  for (const page of pages) {
    if (seen.has(page.url) || page.url.endsWith(fromUrl)) continue;
    seen.add(page.url);
    const titleStems = uniqueStems(page.title);
    const bodyStems = new Set(contentStems(plainText(page.text)).slice(0, 400));
    const titleShared = shared(titleStems, draftStems);
    const bodyShared = shared(bodyStems, draftTitleStems).filter((s) => !titleShared.includes(s));
    const topics = [...titleShared, ...bodyShared];
    if (topics.length < minShared) continue;
    scored.push({ page, score: titleShared.length * TITLE_WEIGHT + bodyShared.length, topics });
  }
  return scored.sort((a, b) => b.score - a.score || a.page.url.localeCompare(b.page.url)).slice(0, max).map(({ page, topics }) => ({
    fromUrl,
    toUrl: page.url,
    anchor: pickAnchor(page.title, draftText),
    reason: `Shares topics: ${topics.slice(0, 4).join(", ")}`
  }));
}

// src/backlink-alerts.ts
var key2 = (d) => d.trim().toLowerCase().replace(/^www\./, "");
function index(list) {
  const m = /* @__PURE__ */ new Map();
  for (const d of list) if (d.domain.trim()) m.set(key2(d.domain), d);
  return m;
}
function diffBacklinks(previous, current, opts = {}) {
  var _a, _b, _c, _d, _e, _f, _g;
  const at = (_a = opts.now) != null ? _a : (/* @__PURE__ */ new Date()).toISOString();
  const toxicAt = (_b = opts.toxicAt) != null ? _b : 60;
  const minRank = (_c = opts.minRank) != null ? _c : 0;
  const prev = index(previous);
  const curr = index(current);
  const alerts = [];
  for (const [k, d] of [...curr.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    const before = prev.get(k);
    const spam = (_d = d.spamScore) != null ? _d : 0;
    const wasToxic = ((_e = before == null ? void 0 : before.spamScore) != null ? _e : 0) >= toxicAt;
    if (spam >= toxicAt && !wasToxic) {
      alerts.push({ kind: "toxic", domain: k, url: d.url, score: spam, note: `Spam score ${spam}. Review and disavow if the link is unnatural.`, at });
    }
    if (!before && ((_f = d.rank) != null ? _f : 0) >= minRank) {
      alerts.push({ kind: "new", domain: k, url: d.url, score: d.rank, note: `New referring domain${d.rank !== void 0 ? ` with rank ${d.rank}` : ""}.`, at });
    }
  }
  for (const [k, d] of [...prev.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    if (curr.has(k) || ((_g = d.rank) != null ? _g : 0) < minRank) continue;
    alerts.push({ kind: "lost", domain: k, url: d.url, score: d.rank, note: `Referring domain no longer links to you.`, at });
  }
  return alerts.map(stripUndefined);
}
function competitorSurges(previous, current, opts = {}) {
  var _a, _b, _c, _d;
  const at = (_a = opts.now) != null ? _a : (/* @__PURE__ */ new Date()).toISOString();
  const minGain = (_b = opts.minGain) != null ? _b : 10;
  const ratio = (_c = opts.ratio) != null ? _c : 1.5;
  const out = [];
  for (const domain of Object.keys(current).sort()) {
    const was = (_d = previous[domain]) != null ? _d : 0;
    const now = current[domain];
    const gain = now - was;
    if (gain >= minGain && now >= Math.max(was, 1) * ratio) {
      out.push({ kind: "competitor_surge", domain: key2(domain), score: gain, note: `Gained ${gain} referring domains, from ${was} to ${now}.`, at });
    }
  }
  return out;
}
function stripUndefined(a) {
  const out = __spreadValues({}, a);
  if (out.url === void 0) delete out.url;
  if (out.score === void 0) delete out.score;
  return out;
}

// src/report.ts
var RANK_MOVE = 3;
var TOP = 10;
function openAuditCount(audits) {
  if (audits === void 0) return 0;
  if (typeof audits === "number") return Math.max(0, Math.round(audits));
  return audits.totals.error + audits.totals.warning;
}
function rankMovement(previous, current) {
  const was = new Map(previous.map((p) => [p.query.trim().toLowerCase(), p.position]));
  let gained = 0;
  let lost = 0;
  for (const c of current) {
    const before = was.get(c.query.trim().toLowerCase());
    if (before === void 0) continue;
    const move = before - c.position;
    const enteredTop = before > TOP && c.position <= TOP;
    const leftTop = before <= TOP && c.position > TOP;
    if (enteredTop || move >= RANK_MOVE && !leftTop) gained++;
    else if (leftTop || move <= -RANK_MOVE) lost++;
  }
  return { gained, lost };
}
function totals(input) {
  var _a;
  if (input.gscRows) {
    return input.gscRows.reduce((t, r) => ({ clicks: t.clicks + r.clicks, impressions: t.impressions + r.impressions }), { clicks: 0, impressions: 0 });
  }
  return (_a = input.gscTotals) != null ? _a : { clicks: 0, impressions: 0 };
}
function buildClientReport(input) {
  var _a, _b;
  const { clicks, impressions } = totals(input);
  const ctr = impressions > 0 ? Math.round(clicks / impressions * 1e4) / 1e4 : 0;
  const report = {
    workspaceId: input.workspaceId,
    period: input.period,
    gsc: { clicks, impressions, ctr },
    auditsOpen: openAuditCount(input.auditsOpen),
    generatedAt: (_a = input.now) != null ? _a : (/* @__PURE__ */ new Date()).toISOString()
  };
  if (input.previousRanks && input.currentRanks) report.ranks = rankMovement(input.previousRanks, input.currentRanks);
  if ((_b = input.citationsNote) == null ? void 0 : _b.trim()) report.citationsNote = input.citationsNote.trim();
  return report;
}

// src/report-html.ts
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function renderClientReportHtml(report, opts) {
  var _a, _b;
  const color = (opts.brandColor || "#0f172a").trim() || "#0f172a";
  const ranks = report.ranks ? `<tr><th scope="row">Ranks gained</th><td>${report.ranks.gained}</td></tr>
<tr><th scope="row">Ranks lost</th><td>${report.ranks.lost}</td></tr>` : "";
  const citations = report.citationsNote ? `<p class="note">${esc(report.citationsNote)}</p>` : "";
  const logo = ((_a = opts.logoUrl) == null ? void 0 : _a.trim()) ? `<img class="logo" src="${esc(opts.logoUrl.trim())}" alt="" />` : "";
  const footer = ((_b = opts.footerNote) == null ? void 0 : _b.trim()) ? `<p class="footer">${esc(opts.footerNote.trim())}</p>` : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${esc(opts.clientName)} \xB7 SEO report \xB7 ${esc(report.period)}</title>
<style>
  :root { --brand: ${esc(color)}; }
  body { font-family: Georgia, "Times New Roman", serif; color: #111; margin: 0; padding: 2rem; line-height: 1.45; }
  header { background: var(--brand); color: #fff; padding: 1.25rem 1.5rem; margin: -2rem -2rem 1.5rem; display: flex; gap: 1rem; align-items: center; }
  .logo { height: 40px; width: auto; }
  h1 { font-size: 1.35rem; margin: 0; font-weight: 700; }
  .sub { opacity: 0.9; font-size: 0.9rem; margin-top: 0.25rem; }
  h2 { font-size: 1.05rem; margin: 1.5rem 0 0.5rem; }
  table { width: 100%; border-collapse: collapse; }
  th, td { text-align: left; padding: 0.4rem 0.5rem; border-bottom: 1px solid #ddd; }
  th { width: 40%; font-weight: 600; }
  .note, .footer { color: #444; font-size: 0.9rem; }
  .meta { color: #666; font-size: 0.8rem; margin-top: 2rem; }
  @media print { body { padding: 0.5in; } header { margin: -0.5in -0.5in 0.75in; -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
</style>
</head>
<body>
<header>
  ${logo}
  <div>
    <h1>${esc(opts.clientName)} SEO report</h1>
    <div class="sub">${esc(opts.agencyName)} \xB7 ${esc(report.period)}</div>
  </div>
</header>
<h2>Search Console</h2>
<table>
  <tr><th scope="row">Clicks</th><td>${report.gsc.clicks.toLocaleString()}</td></tr>
  <tr><th scope="row">Impressions</th><td>${report.gsc.impressions.toLocaleString()}</td></tr>
  <tr><th scope="row">CTR</th><td>${(report.gsc.ctr * 100).toFixed(1)}%</td></tr>
  <tr><th scope="row">Open fix tickets</th><td>${report.auditsOpen}</td></tr>
  ${ranks}
</table>
${citations}
${footer}
<p class="meta">Generated ${esc(report.generatedAt)} \xB7 workspace ${esc(report.workspaceId)}. Print this page to save a PDF.</p>
</body>
</html>`;
}

// src/stage-brief.ts
function slugify2(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
}
function stageBriefToDraft(input) {
  const brief = input.brief;
  const kw = brief.primaryKeyword.trim();
  const brand = (input.brandName || "").trim();
  const title = brand ? `${kw}: a practical guide for ${brand}` : kw;
  const outline = brief.outline.length ? brief.outline.map((h) => `## ${h}`).join("\n\n") : `## What ${kw} means

## How to get started

## Frequently asked questions`;
  const secondaries = brief.secondaryKeywords.length ? `

Related topics: ${brief.secondaryKeywords.join(", ")}.` : "";
  const entities = brief.entities.length ? `

Cover: ${brief.entities.join(", ")}.` : "";
  const bodyMarkdown = `# ${title}

Answer the searcher's question about **${kw}** in the first paragraph.

Target length: about ${brief.targetWordCount} words.${secondaries}${entities}

${outline}

## Frequently asked questions

### What should I know first about ${kw}?

### How do I choose the right approach?

### What mistakes should I avoid?

---

${brief.notes}`.trim();
  const out = {
    status: "draft",
    title,
    slug: slugify2(kw) || "seo-draft",
    primaryKeyword: kw,
    bodyMarkdown,
    notes: "Staged outline from SEO brief. Run writeBlogPost (blog-draft.v1) for the real draft before publishing."
  };
  if (input.geo) out.geoScore = input.geo.score;
  return out;
}
function writeBlogInputFromBrief(input) {
  var _a, _b, _c;
  const brief = input.brief;
  const kw = brief.primaryKeyword.trim();
  const facts = [
    ((_a = brief.notes) == null ? void 0 : _a.trim()) || "",
    ((_b = brief.entities) == null ? void 0 : _b.length) ? `Entities: ${brief.entities.join(", ")}` : "",
    ((_c = brief.secondaryKeywords) == null ? void 0 : _c.length) ? `Secondary: ${brief.secondaryKeywords.join(", ")}` : "",
    `Target words: ${brief.targetWordCount}`
  ].filter(Boolean).join("\n");
  return { targetQuery: kw, facts };
}

// src/task-roi.ts
var n = (value) => Number.isInteger(value) ? String(value) : value.toFixed(1);
var visits = (value) => `${n(Math.abs(value))} ${Math.abs(value) === 1 ? "visit" : "visits"}`;
var hours = (value) => `${n(value)} ${value === 1 ? "hour" : "hours"}`;
function taskRoi(input) {
  const effort = input.effortHours !== void 0 && Number.isFinite(input.effortHours) && input.effortHours >= 0 ? input.effortHours : void 0;
  const delta = input.trafficDelta !== void 0 && Number.isFinite(input.trafficDelta) ? input.trafficDelta : void 0;
  const out = { taskId: input.taskId, note: "" };
  if (effort !== void 0) out.effortHours = effort;
  if (delta !== void 0) out.trafficDelta = delta;
  if (effort === void 0 && delta === void 0) out.note = "No effort or traffic data yet.";
  else if (delta === void 0) out.note = `${hours(effort)} spent. Traffic change not measured yet.`;
  else {
    const move = delta > 0 ? `up ${visits(delta)}` : delta < 0 ? `down ${visits(delta)}` : "unchanged";
    if (effort === void 0) out.note = `Traffic ${move} per month. Effort not logged.`;
    else if (effort === 0) out.note = `Traffic ${move} per month for no logged effort.`;
    else if (delta > 0) out.note = `Traffic ${move} per month for ${hours(effort)}, about ${n(Math.round(delta / effort * 10) / 10)} visits per hour.`;
    else out.note = `Traffic ${move} per month after ${hours(effort)}. Review before more work.`;
  }
  return out;
}

// src/aeo-schema.ts
function baseUrl(url) {
  return url.replace(/\/$/, "");
}
function absolute(siteUrl, path) {
  const base = baseUrl(siteUrl);
  if (!path || path === "/") return base;
  return path.startsWith("http") ? path : `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
function localBusinessJsonLd(input) {
  var _a, _b;
  const url = baseUrl(input.url);
  const out = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: input.name,
    url
  };
  if (input.telephone) out.telephone = input.telephone;
  if (input.email) out.email = input.email;
  if (input.description) out.description = input.description;
  if (input.image) out.image = input.image;
  if (input.priceRange) out.priceRange = input.priceRange;
  if (input.address) {
    out.address = __spreadValues({ "@type": "PostalAddress" }, input.address);
  }
  if (input.hasMap) out.hasMap = input.hasMap;
  if ((_a = input.sameAs) == null ? void 0 : _a.length) out.sameAs = input.sameAs;
  if ((_b = input.areaServed) == null ? void 0 : _b.length) {
    out.areaServed = input.areaServed.map(
      (a) => typeof a === "string" ? { "@type": "Place", name: a } : a
    );
  }
  if (input.openingHoursSpecification) out.openingHoursSpecification = input.openingHoursSpecification;
  if (input.extra) Object.assign(out, input.extra);
  return out;
}
function faqPageJsonLd(items, pageUrl) {
  const cleaned = items.map((item) => ({
    q: String(item.q || "").trim(),
    a: String(item.a || "").replace(/\s+/g, " ").trim()
  })).filter((item) => item.q && item.a);
  if (!cleaned.length) return null;
  const out = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cleaned.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a }
    }))
  };
  if (pageUrl) out.url = pageUrl;
  return out;
}
function serviceJsonLd(input) {
  const provider = {
    "@type": "LocalBusiness",
    name: input.providerName,
    url: baseUrl(input.providerUrl)
  };
  if (input.telephone) provider.telephone = input.telephone;
  const out = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: input.url,
    provider
  };
  if (input.serviceType) out.serviceType = input.serviceType;
  if (input.areaServed) {
    out.areaServed = typeof input.areaServed === "string" ? { "@type": "Place", name: input.areaServed } : input.areaServed;
  }
  return out;
}
function breadcrumbListJsonLd(crumbs, siteUrl) {
  const cleaned = crumbs.filter((c) => c.name.trim() && c.path);
  if (cleaned.length < 2) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: cleaned.map((crumb, index2) => ({
      "@type": "ListItem",
      position: index2 + 1,
      name: crumb.name,
      item: absolute(siteUrl, crumb.path)
    }))
  };
}
function howToJsonLd(opts) {
  const steps = opts.steps.map((s) => ({ name: s.name.trim(), text: s.text.trim() })).filter((s) => s.name && s.text);
  if (steps.length < 2) return null;
  const out = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: opts.name,
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text
    }))
  };
  if (opts.description) out.description = opts.description;
  if (opts.url) out.url = opts.url;
  return out;
}
function fcwHomepageAeoPack(input) {
  const siteUrl = baseUrl(input.siteUrl || "https://flooringclearancewarehouse.com");
  const name = input.name || "Flooring Clearance Warehouse";
  const localBusiness = localBusinessJsonLd({
    name,
    url: siteUrl,
    telephone: input.telephone,
    address: input.address || {
      addressLocality: "Calgary",
      addressRegion: "AB",
      addressCountry: "CA"
    }
  });
  const faqPage = faqPageJsonLd(input.faqs, siteUrl);
  const breadcrumbList = breadcrumbListJsonLd(
    [
      { name: "Home", path: "/" },
      { name: "Flooring", path: "/" }
    ],
    siteUrl
  );
  return {
    localBusiness,
    faqPage,
    breadcrumbList,
    applyNotes: [
      "Yoast homepage graph today is only a broken Home\u2192Home BreadcrumbList.",
      "Replace with LocalBusiness (NAP), FAQPage matching the visible homepage FAQ, and a real BreadcrumbList (Home only, or Home \u2192 category when that crumb is visible).",
      "Apply via Yoast custom schema / Rank Math / or a small mu-plugin that prints JSON-LD. Do not push to FCW WordPress until Robert OK.",
      "SiteGuard/SiteGround must allow Googlebot, Bingbot, and AI search crawlers without sgcaptcha (see ops report)."
    ]
  };
}

// src/robots-ai.ts
var AI_SEARCH_BOT_USER_AGENTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Bingbot",
  "Googlebot"
];
var AI_TRAINING_BOT_USER_AGENTS = [
  "GPTBot",
  "Google-Extended",
  "CCBot",
  "anthropic-ai",
  "ClaudeBot",
  "Bytespider"
];
var DEFAULT_DISALLOW = [
  "/staff",
  "/staff/",
  "/api/",
  "/auth/",
  "/member-portal",
  "/member-portal/",
  "/portal",
  "/portal/",
  "/brand",
  "/brand/",
  "/account",
  "/account/"
];
function defaultMarketingDisallow(extra = []) {
  return [...DEFAULT_DISALLOW, ...extra];
}
function buildMarketingRobots(input) {
  var _a;
  const hostUrl = input.hostUrl.replace(/\/$/, "");
  if (input.disallowAll) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
      host: hostUrl
    };
  }
  const disallow = [...input.disallow.length ? input.disallow : defaultMarketingDisallow()];
  const rules = [
    { userAgent: "*", allow: "/", disallow },
    ...AI_SEARCH_BOT_USER_AGENTS.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: [...disallow]
    }))
  ];
  const sitemapPath = (_a = input.sitemapPath) != null ? _a : "/sitemap.xml";
  return {
    rules,
    sitemap: `${hostUrl}${sitemapPath.startsWith("/") ? sitemapPath : `/${sitemapPath}`}`,
    host: hostUrl
  };
}
function buildAppNoIndexRobots() {
  return {
    rules: [
      { userAgent: "*", disallow: "/" },
      ...AI_TRAINING_BOT_USER_AGENTS.map((userAgent) => ({
        userAgent,
        disallow: "/"
      }))
    ]
  };
}
function communityBoardHqRobotsReport() {
  return {
    current: "User-Agent: *\nDisallow: /\nHost: https://communityboardhq.com\nSitemap: https://communityboardhq.com/sitemap.xml",
    proposed: buildMarketingRobots({
      hostUrl: "https://communityboardhq.com",
      disallow: defaultMarketingDisallow(["/thanks", "/thanks/"])
    }),
    notes: [
      "communityboardhq.com Flippa apex uses the marketing Allow:/ pattern and may rank.",
      "cedar-grove.onpavilion.com, qa-cedar-1119, and Fieldlane/qa-fieldlane stay Disallow:/ and noindex.",
      "CBHQ llms.txt is Community Board HQ brand only (no Riverside / Pavilion tenant list)."
    ]
  };
}

// src/markdown-page.ts
var MARKDOWN_FETCH_HEADER = "x-hskrg-markdown-fetch";
var MARKDOWN_CONTENT_TYPE = "text/markdown; charset=utf-8";
function markdownPathFor(path) {
  const clean = (path.split(/[?#]/)[0] || "/").replace(/\/+$/, "");
  return clean ? `${clean}.md` : "/index.md";
}
function pagePathFromMarkdownPath(mdPath) {
  if (!mdPath.startsWith("/") || !mdPath.endsWith(".md")) return null;
  const page = mdPath.slice(0, -3);
  if (page === "/index" || page === "") return "/";
  if (page.includes("//") || page.includes("..") || page.includes("\\")) return null;
  if (!/^(\/[A-Za-z0-9_~%-]+)+$/.test(page)) return null;
  return page;
}
function wantsMarkdown(accept) {
  if (!accept) return false;
  const types = accept.toLowerCase().split(",").map((part, index2) => {
    const [type, ...params] = part.trim().split(";");
    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    return { type: type.trim(), q: q ? Number(q.slice(2)) || 0 : 1, index: index2 };
  });
  const md = types.find((t) => t.type === "text/markdown");
  if (!md || md.q <= 0) return false;
  const html = types.find((t) => t.type === "text/html");
  if (!html) return true;
  return md.q > html.q || md.q === html.q && md.index < html.index;
}
function markdownRewritePath(input) {
  var _a;
  if (input.internalFetch) return null;
  const prefix = (_a = input.prefix) != null ? _a : "/md";
  const { pathname } = input;
  if (pathname === prefix || pathname.startsWith(`${prefix}/`)) return null;
  if (pathname.startsWith("/api/") || pathname.startsWith("/_next/")) return null;
  let page = null;
  if (pathname.endsWith(".md")) page = pagePathFromMarkdownPath(pathname);
  else if (wantsMarkdown(input.accept) && !/\.[a-z0-9]+$/i.test(pathname)) page = pathname.replace(/\/+$/, "") || "/";
  if (!page) return null;
  return page === "/" ? `${prefix}/index` : `${prefix}${page}`;
}
function pagePathFromRewrite(segments) {
  const parts = (segments || []).filter(Boolean);
  if (!parts.length || parts.length === 1 && parts[0] === "index") return "/";
  return `/${parts.join("/")}`;
}
var NAMED_ENTITIES = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "\u2013",
  mdash: "\u2014",
  hellip: "\u2026",
  rsquo: "\u2019",
  lsquo: "\u2018",
  rdquo: "\u201D",
  ldquo: "\u201C",
  middot: "\xB7",
  copy: "\xA9",
  reg: "\xAE",
  trade: "\u2122",
  times: "\xD7",
  bull: "\u2022",
  rarr: "\u2192",
  larr: "\u2190"
};
function decodeHtmlEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code) => {
    var _a;
    if (code[0] === "#") {
      const n2 = code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n2) && n2 > 0 && n2 < 1114112 ? String.fromCodePoint(n2) : whole;
    }
    return (_a = NAMED_ENTITIES[code.toLowerCase()]) != null ? _a : whole;
  });
}
function attr(attrs, name) {
  var _a, _b, _c;
  const m = new RegExp(`(?:^|\\s)${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i").exec(attrs);
  if (!m) return null;
  return decodeHtmlEntities((_c = (_b = (_a = m[2]) != null ? _a : m[3]) != null ? _b : m[4]) != null ? _c : "");
}
function hasAttr(attrs, name) {
  return new RegExp(`(?:^|\\s)${name}(?:\\s|=|$)`, "i").test(attrs);
}
function inlineStreamedBoundaries(html) {
  const segments = /* @__PURE__ */ new Map();
  const segRe = /<div hidden id="S:([0-9a-z]+)">([\s\S]*?)<\/div><script>/gi;
  let m;
  while (m = segRe.exec(html)) segments.set(m[1], m[2]);
  if (!segments.size) return html;
  let out = html.replace(segRe, "<script>");
  out = out.replace(
    /<!--\$\?--><template id="B:([0-9a-z]+)"><\/template>[\s\S]*?<!--\/\$-->/gi,
    (whole, id) => {
      const seg = segments.get(id);
      return seg === void 0 ? whole : seg;
    }
  );
  return out;
}
var VOID = /* @__PURE__ */ new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
var SKIP = /* @__PURE__ */ new Set([
  "script",
  "style",
  "noscript",
  "svg",
  "template",
  "iframe",
  "canvas",
  "video",
  "audio",
  "nav",
  "footer",
  "form",
  "button",
  "select",
  "textarea",
  "dialog",
  "head"
]);
var BLOCK = /* @__PURE__ */ new Set([
  "p",
  "div",
  "section",
  "article",
  "header",
  "main",
  "aside",
  "figure",
  "figcaption",
  "blockquote",
  "ul",
  "ol",
  "dl",
  "dt",
  "dd",
  "details",
  "summary",
  "table",
  "address"
]);
function htmlToMarkdown(html, opts = {}) {
  var _a, _b, _c, _d;
  let src = inlineStreamedBoundaries(html);
  const mainStart = src.search(/<main[\s>]/i);
  const mainEnd = src.toLowerCase().lastIndexOf("</main>");
  if (mainStart >= 0 && mainEnd > mainStart) src = src.slice(mainStart, mainEnd + 7);
  else {
    const body = /<body[^>]*>([\s\S]*)<\/body>/i.exec(src);
    if (body) src = body[1];
  }
  src = src.replace(/<!--[\s\S]*?-->/g, "");
  const origin = (_a = opts.origin) == null ? void 0 : _a.replace(/\/$/, "");
  const absUrl = (href) => {
    if (!origin || /^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//")) return href;
    return href.startsWith("/") ? `${origin}${href}` : href;
  };
  const blocks = [];
  let line = "";
  let prefix = "";
  const lists = [];
  const inlines = [];
  let skipTag = null;
  let skipDepth = 0;
  let pre = 0;
  let table = null;
  let row = null;
  let cell = null;
  const flush = () => {
    const text = line.replace(/[ \t]+/g, " ").replace(/ +\n/g, "\n").trim();
    if (text) blocks.push(prefix + text);
    line = "";
    prefix = "";
  };
  const write = (text) => {
    if (cell !== null) cell += text;
    else line += text;
  };
  const current = () => cell !== null ? cell : line;
  const replaceFrom = (start, next) => {
    if (cell !== null) cell = cell.slice(0, start) + next;
    else line = line.slice(0, start) + next;
  };
  const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+)|</g;
  let m;
  while (m = tagRe.exec(src)) {
    const [, closing, rawTag, attrs = "", text] = m;
    if (rawTag === void 0) {
      if (skipTag) continue;
      const raw = text != null ? text : "<";
      const decoded = decodeHtmlEntities(raw);
      write(pre ? decoded : decoded.replace(/\s+/g, " "));
      continue;
    }
    const tag = rawTag.toLowerCase();
    const selfClosing = /\/\s*$/.test(attrs);
    if (skipTag) {
      if (tag === skipTag && !VOID.has(tag) && !selfClosing) skipDepth += closing ? -1 : 1;
      if (skipDepth === 0) skipTag = null;
      continue;
    }
    if (!closing) {
      const hidden = hasAttr(attrs, "hidden") || /aria-hidden\s*=\s*["']?true/i.test(attrs) || /style\s*=\s*["'][^"']*display\s*:\s*none/i.test(attrs);
      if (SKIP.has(tag) || hidden && !VOID.has(tag)) {
        if (!VOID.has(tag) && !selfClosing) {
          skipTag = tag;
          skipDepth = 1;
        }
        continue;
      }
    }
    if (/^h[1-6]$/.test(tag)) {
      flush();
      if (!closing) prefix = `${"#".repeat(Number(tag[1]))} `;
      continue;
    }
    switch (tag) {
      case "br":
        if (cell !== null) cell += " ";
        else line += "\n";
        continue;
      case "hr":
        flush();
        blocks.push("---");
        continue;
      case "img": {
        const alt = (_b = attr(attrs, "alt")) == null ? void 0 : _b.trim();
        const imgSrc = attr(attrs, "src");
        if (alt && imgSrc) write(`![${alt}](${absUrl(imgSrc)})`);
        continue;
      }
      case "pre":
        flush();
        if (closing) {
          pre = Math.max(0, pre - 1);
          blocks.push("```\n" + line.replace(/^\n+|\n+$/g, "") + "\n```");
          line = "";
        } else pre++;
        continue;
      case "ul":
      case "ol":
        flush();
        if (closing) lists.pop();
        else lists.push({ ordered: tag === "ol", n: 0 });
        continue;
      case "li": {
        flush();
        if (!closing) {
          const list = lists[lists.length - 1];
          const indent = "  ".repeat(Math.max(0, lists.length - 1));
          if (list == null ? void 0 : list.ordered) {
            list.n += 1;
            prefix = `${indent}${list.n}. `;
          } else prefix = `${indent}- `;
        }
        continue;
      }
      case "table":
        flush();
        if (closing) {
          if (table == null ? void 0 : table.rows.length) {
            const width = Math.max(...table.rows.map((r) => r.length));
            const lines = table.rows.map((r) => `| ${[...r, ...Array(width - r.length).fill("")].join(" | ")} |`);
            lines.splice(1, 0, `| ${Array(width).fill("---").join(" | ")} |`);
            blocks.push(lines.join("\n"));
          }
          table = null;
        } else table = { rows: [], headerDone: false };
        continue;
      case "tr":
        if (!table) continue;
        if (closing) {
          if (row == null ? void 0 : row.length) table.rows.push(row);
          row = null;
        } else row = [];
        continue;
      case "td":
      case "th":
        if (!table) break;
        if (closing) {
          if (row && cell !== null) row.push(cell.replace(/\s+/g, " ").replace(/\|/g, "\\|").trim());
          cell = null;
        } else cell = "";
        continue;
      case "a":
      case "strong":
      case "b":
      case "em":
      case "i":
      case "code": {
        if (pre && tag === "code") continue;
        if (!closing) {
          inlines.push({ tag, start: current().length, href: tag === "a" ? (_c = attr(attrs, "href")) != null ? _c : void 0 : void 0 });
          continue;
        }
        let idx = -1;
        for (let i = inlines.length - 1; i >= 0; i--) {
          if (inlines[i].tag === tag) {
            idx = i;
            break;
          }
        }
        if (idx < 0) continue;
        const open = inlines.splice(idx)[0];
        const inner = current().slice(open.start);
        const trimmed = inner.trim();
        if (!trimmed) continue;
        const lead = ((_d = inner.match(/^\s*/)) == null ? void 0 : _d[0]) ? " " : "";
        const trail = /\s$/.test(inner) ? " " : "";
        let wrapped = trimmed;
        if (tag === "a") {
          const href = open.href;
          if (href && !href.startsWith("#") && !/^javascript:/i.test(href)) wrapped = `[${trimmed}](${absUrl(href)})`;
        } else if (tag === "code") wrapped = `\`${trimmed}\``;
        else if (tag === "strong" || tag === "b") wrapped = /^\*\*.*\*\*$/.test(trimmed) ? trimmed : `**${trimmed}**`;
        else wrapped = `_${trimmed}_`;
        replaceFrom(open.start, `${lead}${wrapped}${trail}`);
        continue;
      }
    }
    if (BLOCK.has(tag) && cell === null) flush();
  }
  flush();
  const out = [];
  for (const b of blocks) {
    const isItem = /^\s*(?:- |\d+\. )/.test(b);
    const prevItem = out.length > 0 && /^\s*(?:- |\d+\. )/.test(out[out.length - 1].split("\n").pop() || "");
    if (isItem && prevItem) out[out.length - 1] += `
${b}`;
    else out.push(b);
  }
  return out.join("\n\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}
function renderMarkdownDoc(input) {
  const esc2 = (v) => JSON.stringify(v.replace(/\s+/g, " ").trim());
  const lines = ["---"];
  if (input.title) lines.push(`title: ${esc2(input.title)}`);
  lines.push(`url: ${input.url}`);
  if (input.description) lines.push(`description: ${esc2(input.description)}`);
  lines.push("---");
  return `${lines.join("\n")}

${input.body.trim()}
`;
}
function pageHeadFacts(html) {
  var _a, _b, _c;
  const head = (_b = (_a = /<head[^>]*>([\s\S]*?)<\/head>/i.exec(html)) == null ? void 0 : _a[1]) != null ? _b : html;
  const title = (_c = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(head)) == null ? void 0 : _c[1];
  let description = null;
  let canonical = null;
  for (const tag of head.match(/<(?:meta|link)\b[^>]*>/gi) || []) {
    if (/^<meta/i.test(tag) && /name\s*=\s*["']description["']/i.test(tag)) description = attr(tag, "content");
    if (/^<link/i.test(tag) && /rel\s*=\s*["']canonical["']/i.test(tag)) canonical = attr(tag, "href");
  }
  return { title: title ? decodeHtmlEntities(title).trim() : null, description, canonical };
}
function markdownFromHtmlPage(html, input) {
  const head = pageHeadFacts(html);
  return renderMarkdownDoc({
    title: head.title,
    url: head.canonical || input.url,
    description: head.description,
    body: htmlToMarkdown(html, { origin: input.origin })
  });
}
async function serveMarkdownForPage(input) {
  var _a, _b;
  const origin = input.origin.replace(/\/$/, "");
  const url = `${origin}${input.path === "/" ? "/" : input.path}`;
  const doFetch = (_a = input.fetchImpl) != null ? _a : fetch;
  const notFound = () => new Response("Not found.\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  let res;
  try {
    res = await doFetch(url, {
      headers: { accept: "text/html", [MARKDOWN_FETCH_HEADER]: "1" },
      redirect: "manual"
    });
  } catch (e) {
    return notFound();
  }
  if (res.status !== 200 || !(res.headers.get("content-type") || "").includes("text/html")) return notFound();
  const html = await res.text();
  if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) return notFound();
  const body = markdownFromHtmlPage(html, { url, origin });
  const canonical = pageHeadFacts(html).canonical || url;
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": MARKDOWN_CONTENT_TYPE,
      "Cache-Control": (_b = input.cacheControl) != null ? _b : "public, max-age=3600, s-maxage=3600",
      Link: `<${canonical}>; rel="canonical"`,
      Vary: "Accept",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

// src/llms-txt.ts
function abs(siteUrl, href) {
  const base = siteUrl.replace(/\/$/, "");
  if (/^https?:\/\//i.test(href)) return href;
  return `${base}${href.startsWith("/") ? href : `/${href}`}`;
}
function sitePath(siteUrl, href) {
  if (!/^https?:\/\//i.test(href)) return href.startsWith("/") ? href : `/${href}`;
  try {
    const u = new URL(href);
    const site = new URL(siteUrl);
    if (u.host !== site.host) return null;
    return u.pathname || "/";
  } catch (e) {
    return null;
  }
}
function urlLine(input, site, u) {
  const line = `- ${u.label}: ${abs(site, u.href)}`;
  if (!input.markdown) return line;
  const path = sitePath(site, u.href);
  if (!path || /\.[a-z0-9]+$/i.test(path)) return line;
  if (typeof input.markdown === "function" && !input.markdown(path)) return line;
  return `${line} (Markdown: ${site}${markdownPathFor(path)})`;
}
function block(title, lines) {
  return [`# ${title}`, ...lines.filter(Boolean), ""].join("\n");
}
function buildLlmsTxt(input) {
  var _a, _b;
  const site = input.siteUrl.replace(/\/$/, "");
  const parts = [
    block(input.name, [
      input.legalName && input.legalName !== input.name ? `Legal name: ${input.legalName}` : "",
      `Website: ${site}`,
      "",
      ...input.positioning ? [
        input.positioning.sentence.trim(),
        input.positioning.notFor ? `Not for: ${input.positioning.notFor.trim()}` : "",
        ""
      ] : [],
      input.offer.trim()
    ])
  ];
  if ((_a = input.nap) == null ? void 0 : _a.length) {
    parts.push(block("Contact", input.nap.map((l) => l.trim()).filter(Boolean)));
  }
  parts.push(
    block(
      "Key pages",
      input.urls.map((u) => urlLine(input, site, u))
    )
  );
  for (const section of input.sections || []) {
    if (!section.urls.length) continue;
    parts.push(block(section.heading, section.urls.map((u) => urlLine(input, site, u))));
  }
  if (input.markdown) {
    parts.push(
      block("Markdown versions", [
        "Add .md to a page path for a Markdown copy of the same page (home is /index.md), or send Accept: text/markdown."
      ])
    );
  }
  if ((_b = input.faqs) == null ? void 0 : _b.length) {
    parts.push(
      block(
        "FAQ",
        input.faqs.flatMap((f) => [`Q: ${f.q.trim()}`, `A: ${f.a.replace(/\s+/g, " ").trim()}`, ""])
      )
    );
  }
  parts.push(`# Full document
${site}/llms-full.txt
`);
  return parts.join("\n").trim() + "\n";
}
function buildLlmsFullTxt(input) {
  const base = buildLlmsTxt(input).replace(/# Full document[\s\S]*$/, "").trim();
  const extras = (input.extraSections || []).map((s) => block(s.heading, s.body.trim().split("\n"))).join("\n");
  return `${base}

${extras}`.trim() + "\n";
}

// src/indexnow.ts
var INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
function indexNowKeyFileBody(key3) {
  return String(key3 || "").trim();
}
function normalizeIndexNowHost(host) {
  return host.replace(/^https?:\/\//i, "").replace(/\/$/, "").toLowerCase();
}
function isValidIndexNowKey(value) {
  return /^[a-f0-9]{32}$/i.test(String(value || "").trim());
}
function resolveIndexNowKey(envValue) {
  const fromEnv = String(envValue != null ? envValue : "").trim();
  return isValidIndexNowKey(fromEnv) ? fromEnv : "";
}
async function pingIndexNow(input) {
  var _a;
  assertSeoSiteWriteAllowed("IndexNow ping");
  const host = normalizeIndexNowHost(input.host);
  const key3 = String(input.key || "").trim();
  const urls = [...new Set(input.urlList.map((u) => u.trim()).filter(Boolean))].slice(0, 1e4);
  if (!host || !isValidIndexNowKey(key3) || urls.length === 0) {
    return { ok: false, status: 0, submitted: 0, error: "host, 32-hex key, and urlList are required" };
  }
  const keyLocation = ((_a = input.keyLocation) == null ? void 0 : _a.trim()) || `https://${host}/indexnow-key.txt`;
  const fetchImpl = input.fetchImpl || fetch;
  try {
    const res = await fetchImpl(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key: key3,
        keyLocation,
        urlList: urls
      })
    });
    return {
      ok: res.status === 200 || res.status === 202,
      status: res.status,
      submitted: urls.length,
      error: res.ok ? void 0 : `IndexNow HTTP ${res.status}`
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      submitted: urls.length,
      error: err instanceof Error ? err.message : String(err)
    };
  }
}
var INDEXNOW_KEY_ENV = "INDEXNOW_KEY";

// src/ai-visibility.ts
function emptyAiVisibilityState() {
  return { citations: [], updatedAt: null };
}
var AI_VISIBILITY_EMPTY_COPY = {
  title: "AI visibility",
  lead: 'Buyer questions asked on ChatGPT, Claude, Gemini, Perplexity and Google AI answers, scored named / cited / recommended / missing. Rows come only from real answers; an engine that was not asked shows "not checked".',
  empty: "No citations recorded yet. Do not invent entries."
};

// src/link-pass.ts
var SEO_LINK_PASS_VERSION = "seo-link-pass.v1";
var GSC_INTERNAL_LINK_ISSUE_ID = "gsc_internal_link";
var SEO_LINK_PASS_DEFAULTS = {
  minTargetPosition: 4,
  maxTargetPosition: 15,
  maxLinksPerTarget: 5,
  maxLinksPerSource: 3,
  maxTargets: 20,
  minImpressions: 10,
  sourceMaxPosition: 10,
  sourceQueriesPerPage: 8,
  minShared: 1
};
var norm2 = (q) => String(q || "").trim().toLowerCase().replace(/\s+/g, " ");
var round1 = (n2) => Math.round(n2 * 10) / 10;
function isoWeekKey(d) {
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const yearStart = Date.UTC(t.getUTCFullYear(), 0, 1);
  const week = Math.ceil(((t.getTime() - yearStart) / 864e5 + 1) / 7);
  return `${t.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}
function linkPassId(sourcePage, targetPage, anchor) {
  return fixTicketId(GSC_INTERNAL_LINK_ISSUE_ID, `${sourcePage}|${targetPage}|${norm2(anchor)}`, "gsc");
}
var pairKey = (from, to) => `${seoPageKey(from)}\0${seoPageKey(to)}`;
function pathStems(url) {
  let path = url;
  try {
    path = new URL(url).pathname;
  } catch (e) {
  }
  return uniqueStems(words(path.replace(/[-_/]+/g, " ")).join(" "));
}
function buildGscLinkPass(input) {
  var _a, _b, _c;
  const now = (_a = input.now) != null ? _a : /* @__PURE__ */ new Date();
  const limits = __spreadValues(__spreadValues({}, SEO_LINK_PASS_DEFAULTS), input.options || {});
  const week = isoWeekKey(now);
  const history = mergeQueryPageRows(input.queryPageRows || []);
  const recent = ((_b = input.recentRows) == null ? void 0 : _b.length) ? mergeQueryPageRows(input.recentRows) : null;
  const current = recent != null ? recent : history;
  const log = input.log || [];
  const recheck = recheckLinks(log, current);
  const base = {
    version: SEO_LINK_PASS_VERSION,
    computedAt: now.toISOString(),
    week,
    positions: recent ? "recent" : "history",
    limits,
    recheck
  };
  const skipped = { anchorUsed: 0, alreadyLinked: 0, targetCap: 0, noSource: 0 };
  if (input.mode === "build") {
    return __spreadProps(__spreadValues({}, base), { active: false, note: "Build mode: link passes run in refresh mode (non-blog pages need data first).", rows: [], skipped });
  }
  const usedAnchors = new Set(log.map((e) => norm2(e.anchor)));
  const linked = /* @__PURE__ */ new Set([...log.map((e) => pairKey(e.sourcePage, e.targetPage)), ...(input.existingLinks || []).map((l) => pairKey(l.from, l.to))]);
  const weekAgo = now.getTime() - 7 * 864e5;
  const appliedThisWeek = /* @__PURE__ */ new Map();
  for (const e of log) {
    const at = Date.parse(e.appliedAt);
    if (Number.isFinite(at) && at >= weekAgo) appliedThisWeek.set(seoPageKey(e.targetPage), (appliedThisWeek.get(seoPageKey(e.targetPage)) || 0) + 1);
  }
  const targets = /* @__PURE__ */ new Map();
  for (const r of current) {
    if (r.impressions < limits.minImpressions) continue;
    if (r.position < limits.minTargetPosition || r.position > limits.maxTargetPosition) continue;
    if (input.classify(r.page) !== "non_blog") continue;
    const t = (_c = targets.get(r.page)) != null ? _c : { page: r.page, cands: [], impressions: 0 };
    t.cands.push({ query: r.query, position: r.position, impressions: r.impressions });
    t.impressions += r.impressions;
    targets.set(r.page, t);
  }
  const targetList = [...targets.values()].map((t) => __spreadProps(__spreadValues({}, t), { cands: t.cands.sort((a, b) => b.impressions - a.impressions || a.position - b.position) })).sort((a, b) => b.impressions - a.impressions || a.page.localeCompare(b.page)).slice(0, limits.maxTargets);
  const byPage = /* @__PURE__ */ new Map();
  for (const r of history) {
    if (r.impressions < limits.minImpressions || r.position <= 0 || r.position > limits.sourceMaxPosition) continue;
    byPage.set(r.page, [...byPage.get(r.page) || [], r]);
  }
  const sources = [];
  for (const [page, rows2] of byPage) {
    if (input.classify(page) === "blog_legacy") continue;
    const best = rows2.sort((a, b) => a.position - b.position || b.impressions - a.impressions).slice(0, limits.sourceQueriesPerPage).map((r) => ({ query: r.query, position: r.position, impressions: r.impressions, stems: uniqueStems(r.query) }));
    const stems = /* @__PURE__ */ new Set([...pathStems(page), ...best.flatMap((q) => [...q.stems])]);
    sources.push({ page, queries: best, stems, impressions: best.reduce((n2, q) => n2 + q.impressions, 0) });
  }
  const perSource = /* @__PURE__ */ new Map();
  const rows = [];
  for (const t of targetList) {
    const targetKey = seoPageKey(t.page);
    let room = limits.maxLinksPerTarget - (appliedThisWeek.get(targetKey) || 0);
    if (room <= 0) {
      skipped.targetCap += 1;
      continue;
    }
    const targetStems = /* @__PURE__ */ new Set([...pathStems(t.page), ...t.cands.flatMap((c) => [...uniqueStems(c.query)])]);
    let placed = 0;
    for (const cand of t.cands) {
      if (room <= 0) break;
      const anchor = cand.query.trim().replace(/\s+/g, " ");
      if (usedAnchors.has(norm2(anchor))) {
        skipped.anchorUsed += 1;
        continue;
      }
      const anchorStems = uniqueStems(anchor);
      let best = null;
      for (const src of sources) {
        if (seoPageKey(src.page) === targetKey) continue;
        if ((perSource.get(src.page) || 0) >= limits.maxLinksPerSource) continue;
        if (linked.has(pairKey(src.page, t.page))) continue;
        const shared2 = [...src.stems].filter((s) => anchorStems.has(s) || targetStems.has(s)).sort();
        const anchorHits = [...anchorStems].filter((s) => src.stems.has(s)).length;
        if (shared2.length < limits.minShared || anchorHits === 0) continue;
        const q = [...src.queries].sort((a, b) => [...anchorStems].filter((s) => b.stems.has(s)).length - [...anchorStems].filter((s) => a.stems.has(s)).length || a.position - b.position)[0];
        const score = anchorHits * 10 + shared2.length * 3 + Math.log10(1 + src.impressions);
        if (!best || score > best.score || score === best.score && src.page.localeCompare(best.src.page) < 0) best = { src, shared: shared2, q, score };
      }
      if (!best) continue;
      rows.push({
        id: linkPassId(best.src.page, t.page, anchor),
        sourcePage: best.src.page,
        sourceQuery: best.q.query,
        sourcePosition: round1(best.q.position),
        anchor,
        targetPage: t.page,
        targetPosition: round1(cand.position),
        targetImpressions: cand.impressions,
        shared: best.shared.slice(0, 6)
      });
      usedAnchors.add(norm2(anchor));
      linked.add(pairKey(best.src.page, t.page));
      perSource.set(best.src.page, (perSource.get(best.src.page) || 0) + 1);
      room -= 1;
      placed += 1;
    }
    if (!placed) skipped.noSource += 1;
  }
  const ready = rows.length;
  return __spreadProps(__spreadValues({}, base), {
    active: true,
    note: ready ? `${ready} link${ready === 1 ? "" : "s"} to approve: non-blog pages at positions ${limits.minTargetPosition}-${limits.maxTargetPosition}, anchors are their real Search Console queries.` : `No link to suggest this week: no non-blog page at positions ${limits.minTargetPosition}-${limits.maxTargetPosition} has a matching source page with an unused anchor.`,
    rows,
    skipped
  });
}
function recheckLinks(log, currentRows) {
  if (!(log == null ? void 0 : log.length)) return [];
  const pos = /* @__PURE__ */ new Map();
  for (const r of currentRows) pos.set(`${norm2(r.query)}\0${seoPageKey(r.page)}`, r.position);
  return log.map((e) => {
    const now = pos.get(`${norm2(e.anchor)}\0${seoPageKey(e.targetPage)}`);
    const positionNow = typeof now === "number" && Number.isFinite(now) ? round1(now) : null;
    return {
      id: e.id,
      sourcePage: e.sourcePage,
      targetPage: e.targetPage,
      anchor: e.anchor,
      appliedAt: e.appliedAt,
      positionAtApply: e.positionAtApply,
      positionNow,
      change: positionNow != null && e.positionAtApply != null ? round1(e.positionAtApply - positionNow) : null
    };
  });
}
function recordLinkChecks(log, pass) {
  var _a;
  const entries = log || [];
  if (!((_a = pass == null ? void 0 : pass.recheck) == null ? void 0 : _a.length)) return entries;
  const byId = new Map(pass.recheck.map((r) => [r.id, r]));
  return entries.map((e) => {
    const r = byId.get(e.id);
    if (!r) return e;
    const checks = (e.checks || []).filter((c) => c.week !== pass.week);
    return __spreadProps(__spreadValues({}, e), { checks: [...checks, { at: pass.computedAt, week: pass.week, position: r.positionNow }].slice(-26) });
  });
}
var LOG_LIMIT = 500;
function logAppliedLinks(log, tickets, now = /* @__PURE__ */ new Date()) {
  const entries = [...log || []];
  const have = new Set(entries.map((e) => e.id));
  let added = 0;
  for (const t of tickets) {
    if (t.issueId !== GSC_INTERNAL_LINK_ISSUE_ID || t.status !== "applied" || have.has(t.id) || !t.href || !t.anchor) continue;
    entries.push({
      id: t.id,
      sourcePage: t.url,
      targetPage: t.href,
      anchor: t.anchor,
      appliedAt: t.appliedAt || now.toISOString(),
      positionAtApply: typeof t.targetPosition === "number" ? t.targetPosition : null,
      checks: []
    });
    have.add(t.id);
    added += 1;
  }
  return { log: entries.slice(-LOG_LIMIT), added };
}
function pathLabel2(url) {
  try {
    const u = new URL(url);
    return `${u.pathname}${u.search}` || "/";
  } catch (e) {
    return url;
  }
}
function linkPassTickets(pass, opts = {}) {
  var _a;
  if (!(pass == null ? void 0 : pass.active)) return [];
  const createdAt = (_a = opts.now) != null ? _a : (/* @__PURE__ */ new Date()).toISOString();
  return pass.rows.map((r) => ({
    id: r.id,
    issueId: GSC_INTERNAL_LINK_ISSUE_ID,
    url: r.sourcePage,
    title: `Link ${pathLabel2(r.sourcePage)} to ${pathLabel2(r.targetPage)} with "${r.anchor}"`,
    proposedFix: [
      "Draft (approve before anything changes).",
      `On ${r.sourcePage}, link the words "${r.anchor}" to ${r.targetPage}.`,
      `Why: ${pathLabel2(r.targetPage)} is at position ${r.targetPosition} for "${r.anchor}" (${r.targetImpressions.toLocaleString("en-US")} impressions); ${pathLabel2(r.sourcePage)} ranks ${r.sourcePosition} for "${r.sourceQuery}".`,
      "If the words are not on the page, add one sentence that uses them. Use this anchor once only."
    ].join("\n"),
    status: "open",
    createdAt,
    source: "gsc",
    href: r.targetPage,
    anchor: r.anchor,
    targetPosition: r.targetPosition
  }));
}
function linkPassSuggestions(pass) {
  return ((pass == null ? void 0 : pass.rows) || []).map((r) => ({
    fromUrl: r.sourcePage,
    toUrl: r.targetPage,
    anchor: r.anchor,
    reason: `Search Console: target at position ${r.targetPosition} for "${r.anchor}"`
  }));
}

// src/content-cleanup.ts
var SEO_CONTENT_CLEANUP_VERSION = "seo-content-cleanup.v1";
var LEGACY_BLOG_CLEANUP_ISSUE_ID = "legacy_blog_cleanup";
var GSC_CANNIBALIZATION_ISSUE_ID = "gsc_cannibalization";
var SEO_CLEANUP_ACTION_LABELS = {
  keep_refresh: "Keep and refresh",
  merge: "Merge (301)",
  noindex: "Noindex"
};
var SEO_CLEANUP_THRESHOLDS = { thinWords: 600, lowValueImpressions: 100, lowValueClicks: 2, overlapShare: 0.5 };
function countWords(body) {
  return words(plainText(String(body || ""))).length;
}
var norm3 = (q) => String(q || "").trim().toLowerCase().replace(/\s+/g, " ");
function originFromSiteUrl(siteUrl) {
  const raw = String(siteUrl || "").trim();
  if (!raw) return "";
  if (raw.startsWith("sc-domain:")) return `https://${raw.slice("sc-domain:".length).replace(/\/+$/, "")}`;
  try {
    return new URL(raw).origin;
  } catch (e) {
    return "";
  }
}
function pathLabel3(url) {
  try {
    const u = new URL(url);
    return `${u.pathname}${u.search}` || "/";
  } catch (e) {
    return url;
  }
}
var strength = (r) => r.clicks * 10 + r.impressions;
function stronger(other, own) {
  if (other.clicks !== own.clicks) return other.clicks > own.clicks;
  return other.impressions > own.impressions && other.position <= own.position + 0.5;
}
function cleanupTicketId(page, action, mergeInto) {
  return fixTicketId(`${LEGACY_BLOG_CLEANUP_ISSUE_ID}:${action}:${mergeInto ? seoPageKey(mergeInto) : ""}`, seoPageKey(page), "gsc");
}
function cannibalizationTicketId(query) {
  return fixTicketId(GSC_CANNIBALIZATION_ISSUE_ID, norm3(query), "gsc");
}
function buildContentCleanup(input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _l, _m, _n;
  const opts = input.options || {};
  const thresholds = {
    thinWords: (_a = opts.thinWords) != null ? _a : SEO_CLEANUP_THRESHOLDS.thinWords,
    lowValueImpressions: (_b = opts.lowValueImpressions) != null ? _b : SEO_CLEANUP_THRESHOLDS.lowValueImpressions,
    lowValueClicks: (_c = opts.lowValueClicks) != null ? _c : SEO_CLEANUP_THRESHOLDS.lowValueClicks,
    overlapShare: (_d = opts.overlapShare) != null ? _d : SEO_CLEANUP_THRESHOLDS.overlapShare
  };
  const minQ = (_e = opts.minQueryImpressions) != null ? _e : 5;
  const origin = originFromSiteUrl(input.siteUrl);
  const merged = mergeQueryPageRows(input.queryPageRows);
  const kindCache = /* @__PURE__ */ new Map();
  const kindOf = (url) => {
    let k = kindCache.get(url);
    if (!k) {
      k = input.classify(url);
      kindCache.set(url, k);
    }
    return k;
  };
  const postByKey = /* @__PURE__ */ new Map();
  for (const p of input.posts || []) {
    if (!(p == null ? void 0 : p.url)) continue;
    const k = seoPageKey(p.url.includes("://") || !origin ? p.url : `${origin}${p.url.startsWith("/") ? "" : "/"}${p.url}`);
    if (!postByKey.has(k)) postByKey.set(k, p);
    let pathKey = seoPageKey(p.url);
    try {
      if (p.url.includes("://")) pathKey = seoPageKey(new URL(p.url).pathname);
    } catch (e) {
    }
    if (!postByKey.has(pathKey)) postByKey.set(pathKey, p);
  }
  const postFor = (page) => {
    const k = seoPageKey(page);
    if (postByKey.has(k)) return postByKey.get(k);
    try {
      return postByKey.get(seoPageKey(new URL(page).pathname));
    } catch (e) {
      return void 0;
    }
  };
  const byQuery = /* @__PURE__ */ new Map();
  const byPage = /* @__PURE__ */ new Map();
  for (const r of merged) {
    const q = norm3(r.query);
    byQuery.set(q, [...byQuery.get(q) || [], r]);
    if (kindOf(r.page) === "blog_legacy") byPage.set(r.page, [...byPage.get(r.page) || [], r]);
  }
  const drafts = /* @__PURE__ */ new Map();
  for (const [page, rows2] of byPage) {
    const post = postFor(page);
    const clicks = rows2.reduce((n2, r) => n2 + r.clicks, 0);
    const impressions = rows2.reduce((n2, r) => n2 + r.impressions, 0);
    const weighted = rows2.reduce((n2, r) => n2 + r.position * Math.max(r.impressions, 1), 0);
    const top = [...rows2].sort((a, b) => b.impressions - a.impressions)[0];
    const overlaps = [];
    const candidates = /* @__PURE__ */ new Map();
    let overlapImpr = 0;
    for (const own of rows2) {
      if (own.impressions < minQ) continue;
      let wonBy = false;
      for (const other of byQuery.get(norm3(own.query)) || []) {
        if (other.page === page || other.impressions < minQ) continue;
        const otherStronger = stronger(other, own);
        overlaps.push({
          query: own.query,
          otherPage: other.page,
          otherKind: kindOf(other.page),
          otherImpressions: other.impressions,
          otherClicks: other.clicks,
          otherPosition: other.position,
          ownImpressions: own.impressions,
          ownPosition: own.position,
          otherStronger
        });
        if (otherStronger) {
          wonBy = true;
          candidates.set(other.page, (candidates.get(other.page) || 0) + strength(other));
        }
      }
      if (wonBy) overlapImpr += own.impressions;
    }
    const rank = (k) => k === "non_blog" ? 0 : k === "blog_new" ? 1 : 2;
    const candidate = (_g = (_f = [...candidates.entries()].sort((a, b) => b[1] - a[1] || rank(kindOf(a[0])) - rank(kindOf(b[0])) || a[0].localeCompare(b[0]))[0]) == null ? void 0 : _f[0]) != null ? _g : null;
    const wc = typeof (post == null ? void 0 : post.words) === "number" && Number.isFinite(post.words) ? Math.max(0, Math.round(post.words)) : null;
    drafts.set(page, {
      page,
      title: ((_h = post == null ? void 0 : post.title) == null ? void 0 : _h.trim()) || null,
      publishedAt: (post == null ? void 0 : post.publishedAt) || null,
      words: wc,
      clicks,
      impressions,
      position: Math.round(weighted / Math.max(impressions, 1) * 10) / 10,
      topQuery: (top == null ? void 0 : top.query) || "",
      queries: rows2.length,
      overlaps: overlaps.sort((a, b) => Number(b.otherStronger) - Number(a.otherStronger) || b.ownImpressions - a.ownImpressions || b.otherImpressions - a.otherImpressions).slice(0, 5),
      cannibalizationHits: new Set(overlaps.map((o) => norm3(o.query))).size,
      overlapShare: impressions > 0 ? Math.round(overlapImpr / impressions * 100) / 100 : 0,
      thin: wc != null && wc < thresholds.thinWords,
      candidate
    });
  }
  const seen = new Set([...drafts.keys()].map((p) => seoPageKey(p)));
  for (const p of input.posts || []) {
    if (!(p == null ? void 0 : p.listed) || !p.url) continue;
    const url = p.url.includes("://") ? p.url : origin ? `${origin}${p.url.startsWith("/") ? "" : "/"}${p.url}` : p.url;
    if (kindOf(url) !== "blog_legacy" || seen.has(seoPageKey(url))) continue;
    seen.add(seoPageKey(url));
    const wc = typeof p.words === "number" && Number.isFinite(p.words) ? Math.max(0, Math.round(p.words)) : null;
    drafts.set(url, {
      page: url,
      title: ((_i = p.title) == null ? void 0 : _i.trim()) || null,
      publishedAt: p.publishedAt || null,
      words: wc,
      clicks: 0,
      impressions: 0,
      position: null,
      topQuery: "",
      queries: 0,
      overlaps: [],
      cannibalizationHits: 0,
      overlapShare: 0,
      thin: wc != null && wc < thresholds.thinWords,
      candidate: null
    });
  }
  const decided = /* @__PURE__ */ new Map();
  const fmt = (n2) => n2.toLocaleString("en-US");
  for (const d of drafts.values()) {
    const lowValue = d.impressions < thresholds.lowValueImpressions && d.clicks <= thresholds.lowValueClicks;
    if (d.candidate && d.overlapShare >= thresholds.overlapShare) {
      decided.set(d.page, {
        action: "merge",
        mergeInto: d.candidate,
        reason: `${pathLabel3(d.candidate)} is stronger on ${Math.round(d.overlapShare * 100)}% of this post's impressions (${d.cannibalizationHits} shared ${d.cannibalizationHits === 1 ? "query" : "queries"}).`
      });
    } else if (lowValue && (d.thin || d.words == null || d.impressions === 0)) {
      const size = d.words == null ? "word count unknown" : `${fmt(d.words)} words`;
      decided.set(d.page, {
        action: "noindex",
        mergeInto: null,
        reason: `${size}; ${fmt(d.impressions)} impressions and ${fmt(d.clicks)} clicks in 16 months. Nobody searches for it.`
      });
    } else {
      const why = d.thin ? `Thin (${fmt(d.words)} words) but searched: ${fmt(d.impressions)} impressions, ${fmt(d.clicks)} clicks. Expand it to answer "${d.topQuery}".` : d.impressions > 0 ? `${fmt(d.impressions)} impressions and ${fmt(d.clicks)} clicks in 16 months; no stronger page wins its queries. Refresh it around "${d.topQuery}".` : `${d.words == null ? "Word count unknown" : `${fmt(d.words)} words`}; no Search Console rows yet. Refresh it and link to it.`;
      decided.set(d.page, { action: "keep_refresh", mergeInto: null, reason: why });
    }
  }
  for (const [page, dec] of decided) {
    if (dec.action !== "merge" || !dec.mergeInto) continue;
    const next = decided.get(dec.mergeInto);
    if ((next == null ? void 0 : next.action) === "merge" && next.mergeInto && next.mergeInto !== page) {
      dec.reason = `${dec.reason} That page merges into ${pathLabel3(next.mergeInto)}, so this one goes there too.`;
      dec.mergeInto = next.mergeInto;
    } else if ((next == null ? void 0 : next.action) === "merge") {
      const self = drafts.get(page);
      const other = drafts.get(dec.mergeInto);
      if (strength(self) >= strength(other)) decided.set(page, { action: "keep_refresh", mergeInto: null, reason: `Stronger of two overlapping old posts (${pathLabel3(other.page)} merges into it).` });
    }
  }
  const order = { merge: 0, noindex: 1, keep_refresh: 2 };
  const rows = [...drafts.values()].map((_j) => {
    var _k = _j, { candidate: _c2 } = _k, d = __objRest(_k, ["candidate"]);
    const dec = decided.get(d.page);
    return __spreadValues(__spreadValues({ id: cleanupTicketId(d.page, dec.action, dec.mergeInto) }, d), dec);
  }).sort((a, b) => b.impressions - a.impressions || order[a.action] - order[b.action] || a.page.localeCompare(b.page)).slice(0, (_l = opts.limit) != null ? _l : 200);
  const counts = { keep_refresh: 0, merge: 0, noindex: 0 };
  for (const r of rows) counts[r.action] += 1;
  const hits = detectCannibalization(merged, opts.cannibalization).slice(0, (_m = opts.cannibalizationLimit) != null ? _m : 50);
  const cannibalization = hits.map((h) => {
    const keep = [...h.pages].sort((a, b) => strength(b) - strength(a) || a.position - b.position || a.url.localeCompare(b.url))[0].url;
    return __spreadProps(__spreadValues({}, h), { keep, kinds: Object.fromEntries(h.pages.map((p) => [p.url, kindOf(p.url)])), id: cannibalizationTicketId(h.query) });
  });
  return {
    version: SEO_CONTENT_CLEANUP_VERSION,
    computedAt: ((_n = input.now) != null ? _n : /* @__PURE__ */ new Date()).toISOString(),
    thresholds,
    rows,
    counts,
    cannibalization,
    note: rows.length ? `${rows.length} old blog ${rows.length === 1 ? "post" : "posts"}: ${counts.merge} merge, ${counts.noindex} noindex, ${counts.keep_refresh} keep and refresh. Nothing changes until a person approves a ticket; redirects are written as code in a PR.` : "No old blog posts found in Search Console or the post list."
  };
}
function contentCleanupTickets(cleanup, opts = {}) {
  var _a, _b, _c;
  if (!cleanup) return [];
  const createdAt = (_a = opts.now) != null ? _a : (/* @__PURE__ */ new Date()).toISOString();
  const where = opts.redirectsFile ? `the site's redirects in code (${opts.redirectsFile})` : "the site's redirects in code (Next.js redirects or the redirects map)";
  const order = { merge: 0, noindex: 1, keep_refresh: 2 };
  const rows = [...cleanup.rows].sort((a, b) => order[a.action] - order[b.action] || b.impressions - a.impressions).slice(0, (_b = opts.limit) != null ? _b : 25);
  const out = rows.map((r) => {
    const path = pathLabel3(r.page);
    const facts = `${r.words == null ? "words unknown" : `${r.words.toLocaleString("en-US")} words`} \xB7 ${r.clicks.toLocaleString("en-US")} clicks \xB7 ${r.impressions.toLocaleString("en-US")} impressions (16 months) \xB7 ${r.cannibalizationHits} cannibalization ${r.cannibalizationHits === 1 ? "hit" : "hits"}`;
    const lines = r.action === "merge" ? [
      `Draft (approve before anything changes). Merge ${path} into ${pathLabel3(r.mergeInto)} with a 301.`,
      `Why: ${r.reason}`,
      `1. Move any fact ${path} has that ${pathLabel3(r.mergeInto)} lacks into ${pathLabel3(r.mergeInto)}.`,
      `2. Add the redirect as code in a PR, in ${where}: { source: '${path}', destination: '${pathLabel3(r.mergeInto)}', permanent: true }.`,
      "3. After the deploy, unpublish the old post by hand and check the old URL returns 301. Never set the redirect in a live CMS; Apply does not write redirects."
    ] : r.action === "noindex" ? [
      `Draft (approve before anything changes). Noindex ${path}.`,
      `Why: ${r.reason}`,
      "After approval a person adds noindex (site code in a PR, or the post SEO setting by hand) and drops it from the sitemap. To retire it instead, return 410 or 301 it in code in a PR."
    ] : [
      `Draft (approve before anything changes). Keep ${path} and refresh it.`,
      `Why: ${r.reason}`,
      r.thin ? `Expand it to at least ${cleanup.thresholds.thinWords} words with an answer-first section for "${r.topQuery}".` : `Update facts and the first answer for "${r.topQuery || "its main question"}"; add one link to a related service page.`
    ];
    return __spreadValues({
      id: r.id,
      issueId: LEGACY_BLOG_CLEANUP_ISSUE_ID,
      url: r.page,
      title: `${SEO_CLEANUP_ACTION_LABELS[r.action]}: ${path}${r.action === "merge" ? ` \u2192 ${pathLabel3(r.mergeInto)}` : ""}`,
      proposedFix: [...lines, facts].join("\n"),
      status: "open",
      createdAt,
      source: "gsc",
      cleanupAction: r.action
    }, r.mergeInto ? { href: r.mergeInto } : {});
  });
  const merging = new Set(cleanup.rows.filter((r) => r.action === "merge").map((r) => r.page));
  const hits = cleanup.cannibalization.filter((h) => h.severity !== "low" && !h.pages.some((p) => merging.has(p.url))).slice(0, (_c = opts.cannibalizationLimit) != null ? _c : 10);
  for (const h of hits) {
    const others = h.pages.filter((p) => p.url !== h.keep);
    out.push({
      id: h.id,
      issueId: GSC_CANNIBALIZATION_ISSUE_ID,
      url: h.keep,
      title: `${h.pages.length} pages compete for "${h.query}"`,
      proposedFix: [
        `Draft (approve before anything changes). Keep ${pathLabel3(h.keep)} as the page for "${h.query}".`,
        `Competing: ${h.pages.map((p) => `${pathLabel3(p.url)} (position ${p.position}, ${p.impressions.toLocaleString("en-US")} impressions, ${p.clicks} clicks)`).join("; ")}.`,
        `On ${others.map((p) => pathLabel3(p.url)).join(", ")}: take "${h.query}" out of the title and H1 and link to ${pathLabel3(h.keep)} with those words. If a page has nothing else, merge it with a 301 written as code in a PR.`
      ].join("\n"),
      status: "open",
      createdAt,
      source: "gsc",
      href: h.keep,
      query: h.query
    });
  }
  return out;
}
function templateUniqueContent(pages, opts = {}) {
  var _a, _b, _c;
  const n2 = (_a = opts.shingle) != null ? _a : 5;
  const min = (_b = opts.minUniqueWords) != null ? _b : 250;
  const share = (_c = opts.sharedShare) != null ? _c : 0.5;
  const tokenized = pages.map((p) => ({ url: p.url, toks: words(plainText(p.text)) }));
  const df = /* @__PURE__ */ new Map();
  for (const p of tokenized) {
    const seen = /* @__PURE__ */ new Set();
    for (let i = 0; i + n2 <= p.toks.length; i++) seen.add(p.toks.slice(i, i + n2).join(" "));
    for (const s of seen) df.set(s, (df.get(s) || 0) + 1);
  }
  const cutoff = Math.max(2, Math.ceil(tokenized.length * share));
  return tokenized.map((p) => {
    const covered = new Array(p.toks.length).fill(false);
    for (let i = 0; i + n2 <= p.toks.length; i++) {
      if ((df.get(p.toks.slice(i, i + n2).join(" ")) || 0) >= cutoff) for (let j = i; j < i + n2; j++) covered[j] = true;
    }
    const unique2 = covered.filter((c) => !c).length;
    return { url: p.url, words: p.toks.length, uniqueWords: unique2, ok: unique2 >= min };
  });
}

// src/freshness.ts
var DAY_MS = 864e5;
var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function contentDay(value) {
  var _a;
  if (value == null || value === "") return null;
  if (typeof value === "string") {
    const s = value.trim();
    const lead = (_a = s.match(/^(\d{4}-\d{2}-\d{2})(?:$|[T\s])/)) == null ? void 0 : _a[1];
    if (lead) {
      const t3 = Date.parse(`${lead}T00:00:00Z`);
      return Number.isFinite(t3) && new Date(t3).toISOString().slice(0, 10) === lead ? lead : null;
    }
    const t2 = Date.parse(s);
    return Number.isFinite(t2) ? new Date(t2).toISOString().slice(0, 10) : null;
  }
  const t = value.getTime();
  return Number.isFinite(t) ? new Date(t).toISOString().slice(0, 10) : null;
}
function formatContentDate(value) {
  const day = contentDay(value);
  if (!day) return "";
  const [y, m, d] = day.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}
function formatAsOfMonth(value) {
  const day = contentDay(value);
  if (!day) return "";
  const [y, m] = day.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}
function asOfLabel(value) {
  const month = formatAsOfMonth(value);
  return month ? `as of ${month}` : "";
}
function newestContentDay(...values) {
  let best = null;
  for (const v of values) {
    const day = contentDay(v);
    if (day && (!best || day > best)) best = day;
  }
  return best;
}
function contentDates(input) {
  const published = contentDay(input.published);
  const rawModified = contentDay(input.modified);
  const modified = rawModified && (!published || rawModified > published) ? rawModified : null;
  return {
    published,
    modified,
    publishedLabel: published ? `Published ${formatContentDate(published)}` : "",
    updatedLabel: modified ? `Updated ${formatContentDate(modified)}` : "",
    dateModified: modified != null ? modified : published
  };
}
function staleContentDates(entries, gitDay) {
  const out = [];
  for (const e of entries) {
    const committed = contentDay(e.date);
    const git = contentDay(gitDay(e.sources));
    if (!git) continue;
    if (!committed || committed < git) out.push({ key: e.key, date: e.date, gitDate: git, sources: e.sources });
  }
  return out;
}
var CONTENT_DATE_NEUTRAL_MARKER = "[content-date-neutral]";
function gitContentDayArgs(sources) {
  return ["log", "-1", "--format=%as", "-F", "--invert-grep", `--grep=${CONTENT_DATE_NEUTRAL_MARKER}`, "--", ...sources];
}
var decodeXml = (s) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").trim();
function parseSitemapXml(xml) {
  const text = String(xml || "");
  const pages = [];
  const sitemaps = [];
  const tag = (block2, name) => {
    const m = block2.match(new RegExp(`<(?:\\w+:)?${name}>([\\s\\S]*?)</(?:\\w+:)?${name}>`, "i"));
    return m ? decodeXml(m[1]) : "";
  };
  for (const m of text.matchAll(/<(?:\w+:)?url>([\s\S]*?)<\/(?:\w+:)?url>/gi)) {
    const loc = tag(m[1], "loc");
    if (loc) pages.push({ url: loc, modifiedAt: contentDay(tag(m[1], "lastmod")) });
  }
  for (const m of text.matchAll(/<(?:\w+:)?sitemap>([\s\S]*?)<\/(?:\w+:)?sitemap>/gi)) {
    const loc = tag(m[1], "loc");
    if (loc) sitemaps.push(loc);
  }
  return { pages, sitemaps };
}
async function fetchSitemapPageDates(opts) {
  var _a, _b;
  const doFetch = (_a = opts.fetchImpl) != null ? _a : fetch;
  let origin = "";
  try {
    const raw = opts.siteUrl.startsWith("sc-domain:") ? `https://${opts.siteUrl.slice("sc-domain:".length)}` : opts.siteUrl;
    origin = new URL(raw).origin;
  } catch (e) {
    return { ok: false, sitemapUrl: "", pages: [], error: "bad site URL" };
  }
  const sitemapUrl = opts.sitemapUrl || `${origin}/sitemap.xml`;
  const get = async (url) => {
    var _a2;
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), (_a2 = opts.timeoutMs) != null ? _a2 : 15e3) : null;
    try {
      const res = await doFetch(url, { headers: { accept: "application/xml,text/xml" }, signal: ctrl == null ? void 0 : ctrl.signal, redirect: "follow" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const body = await res.text();
      if (!/<(?:\w+:)?(?:urlset|sitemapindex)\b/i.test(body)) throw new Error("not a sitemap (blocked or HTML)");
      return body;
    } finally {
      if (timer) clearTimeout(timer);
    }
  };
  try {
    const root = parseSitemapXml(await get(sitemapUrl));
    const pages = [...root.pages];
    for (const child of root.sitemaps.slice(0, (_b = opts.maxSitemaps) != null ? _b : 10)) {
      try {
        pages.push(...parseSitemapXml(await get(child)).pages);
      } catch (e) {
      }
    }
    return { ok: true, sitemapUrl, pages };
  } catch (e) {
    return { ok: false, sitemapUrl, pages: [], error: e instanceof Error ? e.message : String(e) };
  }
}
var SEO_FRESHNESS_DAYS = { pricing: 30, comparison: 30, page: 90 };
var SEO_FRESHNESS_KIND_LABELS = {
  pricing: "Pricing",
  comparison: "Comparison",
  page: "Page"
};
var PRICING_PATH_RE = /(?:^|\/)(?:pricing|prices|plans|cost|costs|rates)(?:\/|$|-)/i;
var COMPARISON_PATH_RE = /(?:^|\/)(?:compare|comparisons?|vs|alternatives?)(?:\/|$)|-vs-|(?:^|[/-])alternatives?(?:[/-]|$)|-compared-/i;
function freshnessKind(url) {
  let path = String(url || "");
  try {
    path = new URL(path.includes("://") ? path : `https://x.invalid/${path.replace(/^\/+/, "")}`).pathname;
  } catch (e) {
  }
  path = path.toLowerCase();
  if (PRICING_PATH_RE.test(path)) return "pricing";
  if (COMPARISON_PATH_RE.test(path)) return "comparison";
  return "page";
}
function buildFreshnessReminders(input) {
  var _a, _b, _c;
  const now = (_a = input.now) != null ? _a : /* @__PURE__ */ new Date();
  const today = Date.parse(`${now.toISOString().slice(0, 10)}T00:00:00Z`);
  const days = __spreadValues(__spreadValues({}, SEO_FRESHNESS_DAYS), input.days || {});
  const seen = /* @__PURE__ */ new Set();
  const rows = [];
  let checked = 0;
  for (const p of input.pages) {
    if (!(p == null ? void 0 : p.url) || seen.has(p.url)) continue;
    seen.add(p.url);
    if (input.classify(p.url) !== "non_blog") continue;
    checked++;
    const kind = freshnessKind(p.url);
    const due = days[kind];
    const day = contentDay(p.modifiedAt);
    if (!day) {
      rows.push({ page: p.url, kind, modifiedAt: null, ageDays: null, dueDays: due, overdueDays: null });
      continue;
    }
    const age = Math.max(0, Math.floor((today - Date.parse(`${day}T00:00:00Z`)) / DAY_MS));
    if (age < due) continue;
    rows.push({ page: p.url, kind, modifiedAt: day, ageDays: age, dueDays: due, overdueDays: age - due });
  }
  rows.sort((a, b) => {
    if (a.overdueDays == null || b.overdueDays == null) return a.overdueDays == null ? b.overdueDays == null ? a.page.localeCompare(b.page) : 1 : -1;
    return b.overdueDays - a.overdueDays || a.page.localeCompare(b.page);
  });
  return __spreadProps(__spreadValues({
    computedAt: now.toISOString(),
    source: "sitemap",
    sitemapUrl: input.sitemapUrl || "",
    ok: (_b = input.ok) != null ? _b : true
  }, input.error ? { error: input.error } : {}), {
    checked,
    days,
    rows: rows.slice(0, (_c = input.limit) != null ? _c : 200)
  });
}
var PAGE_STALE_ISSUE_ID = "page_stale";
function freshnessTickets(freshness, opts = {}) {
  var _a, _b;
  if (!(freshness == null ? void 0 : freshness.ok)) return [];
  const createdAt = (_a = opts.now) != null ? _a : (/* @__PURE__ */ new Date()).toISOString();
  return freshness.rows.filter((r) => r.modifiedAt).slice(0, (_b = opts.limit) != null ? _b : 10).map((r) => {
    let path = r.page;
    try {
      path = new URL(r.page).pathname || "/";
    } catch (e) {
    }
    return {
      id: fixTicketId(PAGE_STALE_ISSUE_ID, r.page, "gsc"),
      issueId: PAGE_STALE_ISSUE_ID,
      url: r.page,
      title: `Refresh ${path}: not updated in ${r.ageDays} days`,
      proposedFix: [
        `${SEO_FRESHNESS_KIND_LABELS[r.kind]} page last changed ${formatContentDate(r.modifiedAt)} (refresh every ${r.dueDays} days).`,
        'Update facts, prices, numbers and examples that changed; add an "as of" month to quoted numbers.',
        "Move the page date (and sitemap lastmod) only with the real edit; never bump a date alone."
      ].join("\n"),
      status: "open",
      createdAt,
      source: "gsc"
    };
  });
}

// src/refresh-plan.ts
var SEO_REFRESH_PLAN_VERSION = "seo-refresh-plan.v1";
var SEO_STAGE_THRESHOLDS = { minSiteAgeDays: 90, minMonthlyNonBlogImpressions: 1e3 };
var NEW_BLOG_CREATOR_SINCE = "2026-10-15";
var DEFAULT_BLOG_PATH_PREFIXES = ["/blog", "/blogs", "/guides", "/news", "/articles", "/posts", "/insights"];
var LONG_QUERY_RE = /^(?:\S+\s+){7,}\S+$/;
var VS_QUERY_RE = /\b(?:vs\.?|versus|alternatives?|alternative to|compared? (?:to|with)|comparison|competitors?|instead of)(?=\s|$|[^\w])/i;
var QUESTION_RE = /^(?:how|what|why|which|when|where|who|whose|can|could|does|do|is|are|should|will|would)\b/i;
var isLongQuery = (query) => LONG_QUERY_RE.test(String(query || "").trim().replace(/\s+/g, " "));
var isVsQuery = (query) => VS_QUERY_RE.test(String(query || "").trim());
var isQuestionQuery = (query) => {
  const q = String(query || "").trim();
  return q.endsWith("?") || QUESTION_RE.test(q);
};
function seoPageKey(url) {
  const raw = String(url || "").trim();
  try {
    const u = new URL(raw.includes("://") ? raw : `https://x.invalid${raw.startsWith("/") ? "" : "/"}${raw}`);
    const path = (u.pathname.replace(/\/+$/, "") || "/").toLowerCase();
    return raw.includes("://") ? `${u.host.replace(/^www\./, "").toLowerCase()}${path}` : path;
  } catch (e) {
    return raw.toLowerCase();
  }
}
function pathOf2(url) {
  const raw = String(url || "").trim();
  try {
    const u = new URL(raw.includes("://") ? raw : `https://x.invalid/${raw.replace(/^\/+/, "")}`);
    return (u.pathname.replace(/\/+$/, "") || "/").toLowerCase();
  } catch (e) {
    return raw.toLowerCase();
  }
}
function seoPageClassifier(ctx = {}) {
  var _a;
  const prefixes = ((_a = ctx.blogPathPrefixes) != null ? _a : DEFAULT_BLOG_PATH_PREFIXES).map((p) => `/${p.replace(/^\/+|\/+$/g, "").toLowerCase()}`);
  const since = Date.parse(ctx.newCreatorSince || NEW_BLOG_CREATOR_SINCE);
  const byUrl = /* @__PURE__ */ new Map();
  const byPath = /* @__PURE__ */ new Map();
  for (const post of ctx.blogPosts || []) {
    if (!(post == null ? void 0 : post.url)) continue;
    if (post.url.includes("://")) byUrl.set(seoPageKey(post.url), post);
    byPath.set(pathOf2(post.url), post);
  }
  return (url) => {
    var _a2;
    const path = pathOf2(url);
    const post = (_a2 = byUrl.get(seoPageKey(url))) != null ? _a2 : byPath.get(path);
    const underBlog = prefixes.some((p) => path === p || path.startsWith(`${p}/`));
    if (!post && !underBlog) return "non_blog";
    if (post == null ? void 0 : post.newCreator) return "blog_new";
    const at = (post == null ? void 0 : post.publishedAt) ? Date.parse(post.publishedAt) : NaN;
    if (Number.isFinite(at) && Number.isFinite(since) && at >= since) return "blog_new";
    return "blog_legacy";
  };
}
function selectSeoStage(input) {
  var _a;
  const thresholds = __spreadValues(__spreadValues({}, SEO_STAGE_THRESHOLDS), input.thresholds || {});
  const now = (_a = input.now) != null ? _a : /* @__PURE__ */ new Date();
  let nonBlog = 0;
  let blog = 0;
  for (const row of input.pageRows) {
    const n2 = Number(row.impressions) || 0;
    if (input.classify(row.page) === "non_blog") nonBlog += n2;
    else blog += n2;
  }
  const first = input.firstSeenAt ? Date.parse(input.firstSeenAt) : NaN;
  const siteAgeDays = Number.isFinite(first) ? Math.max(0, Math.floor((now.getTime() - first) / 864e5)) : null;
  const fmt = (n2) => n2.toLocaleString("en-US");
  let mode = "refresh";
  let reason = `Refresh mode: non-blog pages had ${fmt(nonBlog)} impressions in the last 28 days (threshold ${fmt(thresholds.minMonthlyNonBlogImpressions)})${siteAgeDays != null ? ` and the site is ${siteAgeDays} days old in Search Console` : ""}.`;
  if (siteAgeDays != null && siteAgeDays < thresholds.minSiteAgeDays) {
    mode = "build";
    reason = `Build mode: the site is ${siteAgeDays} days old in Search Console (under ${thresholds.minSiteAgeDays}).`;
  } else if (nonBlog < thresholds.minMonthlyNonBlogImpressions) {
    mode = "build";
    reason = `Build mode: non-blog pages had ${fmt(nonBlog)} impressions in the last 28 days (under ${fmt(thresholds.minMonthlyNonBlogImpressions)}). Blog impressions are not counted.`;
  }
  return { mode, reason, thresholds, siteAgeDays, nonBlogMonthlyImpressions: nonBlog, blogMonthlyImpressions: blog };
}
var SEO_REFRESH_REASON_LABELS = {
  position_4_20: "Position 4-20",
  low_ctr: "High impressions, low CTR",
  long_query: "8+ word query",
  vs_query: "vs / alternatives"
};
function expectedCtrForPosition(position) {
  var _a;
  const p = Math.max(1, Number(position) || 1);
  const curve = [0.28, 0.15, 0.1, 0.07, 0.05, 0.04, 0.03, 0.025, 0.02, 0.018];
  if (p <= 10) return (_a = curve[Math.round(p) - 1]) != null ? _a : 0.018;
  if (p <= 20) return 0.01;
  return 5e-3;
}
var norm4 = (q) => String(q || "").trim().toLowerCase().replace(/\s+/g, " ");
var ctrOf = (r) => typeof r.ctr === "number" && Number.isFinite(r.ctr) ? r.ctr : r.impressions > 0 ? r.clicks / r.impressions : 0;
var round = (n2, d = 1) => Math.round(n2 * 10 ** d) / 10 ** d;
function refreshReasons(row, opts = {}) {
  var _a, _b, _c;
  const minImpr = (_a = opts.minImpressions) != null ? _a : 10;
  if ((Number(row.impressions) || 0) < minImpr) return [];
  const out = [];
  if (row.position >= 4 && row.position <= 20) out.push("position_4_20");
  const ctr = ctrOf(row);
  if (row.impressions >= ((_b = opts.lowCtrMinImpressions) != null ? _b : 200) && ctr < expectedCtrForPosition(row.position) * ((_c = opts.lowCtrShare) != null ? _c : 0.5)) {
    out.push("low_ctr");
  }
  if (isLongQuery(row.query)) out.push("long_query");
  if (isVsQuery(row.query)) out.push("vs_query");
  return out;
}
function mergeQueryPageRows(rows) {
  var _a;
  const acc = /* @__PURE__ */ new Map();
  for (const r of rows) {
    if (!(r == null ? void 0 : r.query) || !(r == null ? void 0 : r.page)) continue;
    const k = `${norm4(r.query)}\0${r.page}`;
    const cur = (_a = acc.get(k)) != null ? _a : { query: r.query.trim(), page: r.page, clicks: 0, impressions: 0, position: 0, weighted: 0 };
    cur.clicks += Number(r.clicks) || 0;
    cur.impressions += Number(r.impressions) || 0;
    cur.weighted += (Number(r.position) || 0) * Math.max(Number(r.impressions) || 0, 1);
    acc.set(k, cur);
  }
  return [...acc.values()].map((_b) => {
    var _c = _b, { weighted } = _c, r = __objRest(_c, ["weighted"]);
    return __spreadProps(__spreadValues({}, r), {
      position: round(weighted / Math.max(r.impressions, 1)),
      ctr: r.impressions > 0 ? r.clicks / r.impressions : 0
    });
  });
}
function buildRefreshQueue(rows, classify, opts = {}) {
  var _a, _b, _c;
  const merged = mergeQueryPageRows(rows);
  const queue = [];
  const legacy = /* @__PURE__ */ new Map();
  for (const r of merged) {
    const kind = classify(r.page);
    if (kind === "blog_legacy") {
      const cur = (_a = legacy.get(r.page)) != null ? _a : { clicks: 0, impressions: 0, weighted: 0, top: r };
      cur.clicks += r.clicks;
      cur.impressions += r.impressions;
      cur.weighted += r.position * Math.max(r.impressions, 1);
      if (r.impressions > cur.top.impressions) cur.top = r;
      legacy.set(r.page, cur);
      continue;
    }
    if (kind !== "non_blog") continue;
    const reasons = refreshReasons(r, opts);
    if (!reasons.length) continue;
    queue.push({
      page: r.page,
      query: r.query,
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: round(ctrOf(r), 4),
      position: r.position,
      reasons
    });
  }
  queue.sort((a, b) => b.impressions - a.impressions || a.position - b.position || a.page.localeCompare(b.page));
  const legacyBlog = [...legacy.entries()].map(([page, v]) => ({
    page,
    clicks: v.clicks,
    impressions: v.impressions,
    position: round(v.weighted / Math.max(v.impressions, 1)),
    topQuery: v.top.query
  })).sort((a, b) => b.impressions - a.impressions || a.page.localeCompare(b.page));
  return { queue: queue.slice(0, (_b = opts.limit) != null ? _b : 100), legacyBlog: legacyBlog.slice(0, (_c = opts.limit) != null ? _c : 100) };
}
function answeredQueries(rows, maxPosition = 20) {
  const out = /* @__PURE__ */ new Set();
  for (const r of rows) {
    if ((r == null ? void 0 : r.query) && (Number(r.impressions) || 0) > 0 && Number(r.position) > 0 && Number(r.position) <= maxPosition) out.add(norm4(r.query));
  }
  return [...out];
}
function buildSeoRefreshPlan(input) {
  var _a, _b, _c, _d, _e;
  const now = (_a = input.now) != null ? _a : /* @__PURE__ */ new Date();
  const classify = seoPageClassifier(input.classify);
  const stage = selectSeoStage({ firstSeenAt: input.firstSeenAt, pageRows: input.pageRows28d, classify, now, thresholds: input.thresholds });
  const { queue, legacyBlog } = buildRefreshQueue(input.queryPageRows, classify, input.queue);
  return __spreadValues({
    version: SEO_REFRESH_PLAN_VERSION,
    computedAt: now.toISOString(),
    siteUrl: input.siteUrl,
    window: __spreadValues({
      months: (_b = input.window.months) != null ? _b : GSC_HISTORY_MONTHS,
      startDate: input.window.startDate,
      endDate: input.window.endDate,
      rows: input.queryPageRows.length
    }, input.window.truncated ? { truncated: true } : {}),
    stage,
    queue,
    legacyBlog,
    newCreatorSince: ((_c = input.classify) == null ? void 0 : _c.newCreatorSince) || NEW_BLOG_CREATOR_SINCE,
    answered: answeredQueries(input.queryPageRows).slice(0, (_d = input.answeredLimit) != null ? _d : 5e3),
    linkPass: buildGscLinkPass({
      queryPageRows: input.queryPageRows,
      recentRows: input.recentQueryPageRows,
      classify,
      mode: stage.mode,
      log: input.linkLog,
      now,
      options: input.linkPass
    }),
    cleanup: buildContentCleanup({
      queryPageRows: input.queryPageRows,
      classify,
      posts: (_e = input.classify) == null ? void 0 : _e.blogPosts,
      siteUrl: input.siteUrl,
      options: input.cleanup,
      now
    })
  }, input.pageDates ? {
    freshness: buildFreshnessReminders({
      pages: input.pageDates.pages,
      classify,
      now,
      days: input.freshnessDays,
      sitemapUrl: input.pageDates.sitemapUrl,
      ok: input.pageDates.ok,
      error: input.pageDates.error
    })
  } : {});
}
function newPostAllowed(query, plan) {
  var _a;
  if (!plan || ((_a = plan.stage) == null ? void 0 : _a.mode) !== "refresh") return true;
  const q = norm4(query);
  if (!q) return false;
  return !(plan.answered || []).includes(q);
}
function gateNewPostIdeas(ideas, plan) {
  var _a;
  if (!plan || ((_a = plan.stage) == null ? void 0 : _a.mode) !== "refresh") return ideas;
  const answered = new Set(plan.answered || []);
  return ideas.filter((i) => {
    const q = norm4(i.query);
    return Boolean(q) && !answered.has(q);
  });
}
var cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
var titleCase = (s) => s.split(" ").map((w, i) => i > 0 && /^(a|an|and|for|in|of|on|or|the|to|vs|with)$/i.test(w) ? w.toLowerCase() : cap(w)).join(" ");
function asQuestion(query) {
  const q = query.trim().replace(/\s+/g, " ").replace(/\?+$/, "");
  return `${cap(q)}?`;
}
function firstSentence(text) {
  const t = String(text || "").trim().replace(/\s+/g, " ");
  const m = t.match(/^.+?[.!?](?=\s|$)/);
  const s = (m ? m[0] : t).trim();
  return /[.!?]$/.test(s) ? s : `${s}.`;
}
function hasConcreteFact(text) {
  return /\d/.test(String(text || ""));
}
function checkRefreshAnswer(answer) {
  const t = String(answer || "").trim().replace(/\s+/g, " ");
  if (!t) return { ok: false, reason: "The answer is empty." };
  const sentences3 = t.match(/[^.!?]+[.!?]+(?=\s|$)/g) || [];
  const rest = t.replace(/[^.!?]+[.!?]+(?=\s|$)/g, "").trim();
  if (sentences3.length !== 2 || rest) return { ok: false, reason: `The answer needs exactly 2 sentences (has ${sentences3.length + (rest ? 1 : 0)}).` };
  if (!hasConcreteFact(t)) return { ok: false, reason: "The answer needs one concrete fact: a number, price, date or duration." };
  return { ok: true };
}
function draftPageRefresh(input) {
  var _a, _b, _c;
  const own = [...new Map(input.rows.filter((r) => r.query).map((r) => [norm4(r.query), r])).values()].sort(
    (a, b) => b.impressions - a.impressions
  );
  const top = ((_a = own[0]) == null ? void 0 : _a.query.trim().replace(/\s+/g, " ")) || "";
  const second = own.find((r) => norm4(r.query) !== norm4(top) && !norm4(r.query).includes(norm4(top)) && !norm4(top).includes(norm4(r.query)));
  const brand = (input.brandName || "").trim();
  const h1 = titleCase(top);
  const titleCore = second ? `${titleCase(top)}: ${cap(second.query.trim())}` : titleCase(top);
  const title = (brand && `${titleCore} | ${brand}`.length <= 65 ? `${titleCore} | ${brand}` : titleCore).slice(0, 70);
  const questionRow = (_c = (_b = own.find((r) => isQuestionQuery(r.query))) != null ? _b : own.find((r) => isLongQuery(r.query))) != null ? _c : own[0];
  const question = questionRow ? asQuestion(questionRow.query) : "";
  const fact = (input.facts || []).map((f) => String(f || "").trim()).find((f) => f && hasConcreteFact(f)) || null;
  const subject = brand || "We";
  const answer = fact ? `${firstSentence(fact)} ${subject} can walk you through ${top.replace(/\?+$/, "") || "it"} on this page.` : "";
  return {
    status: "draft",
    page: input.page,
    title,
    h1,
    question,
    answer,
    fact,
    needsFact: !fact,
    sourceQueries: own.slice(0, 8).map((r) => r.query)
  };
}
var PAGE_REFRESH_ISSUE_ID = "page_refresh";
function refreshDraftTickets(plan, opts = {}) {
  var _a, _b;
  if (plan.stage.mode !== "refresh") return { tickets: [], drafts: [] };
  const byPage = /* @__PURE__ */ new Map();
  for (const row of plan.queue) byPage.set(row.page, [...byPage.get(row.page) || [], row]);
  const pages = [...byPage.entries()].map(([page, rows]) => ({ page, rows, impressions: rows.reduce((n2, r) => n2 + r.impressions, 0) })).sort((a, b) => b.impressions - a.impressions || a.page.localeCompare(b.page)).slice(0, (_a = opts.limit) != null ? _a : 5);
  const createdAt = (_b = opts.now) != null ? _b : (/* @__PURE__ */ new Date()).toISOString();
  const drafts = pages.map((p) => draftPageRefresh({ page: p.page, rows: p.rows, brandName: opts.brandName, facts: opts.facts }));
  const tickets = drafts.map((d) => {
    const reasons = [...new Set(byPage.get(d.page).flatMap((r) => r.reasons))].map((r) => SEO_REFRESH_REASON_LABELS[r]);
    let path = d.page;
    try {
      path = new URL(d.page).pathname || "/";
    } catch (e) {
    }
    return {
      id: fixTicketId(PAGE_REFRESH_ISSUE_ID, d.page, "gsc"),
      issueId: PAGE_REFRESH_ISSUE_ID,
      url: d.page,
      title: `Refresh ${path} from its Search Console queries`,
      proposedFix: [
        `Draft (approve before anything changes; ${reasons.join(", ")}).`,
        `Title: ${d.title}`,
        `H1: ${d.h1}`,
        `H2: ${d.question}`,
        d.needsFact ? "Answer: none. The brand kit has no proof fact for it, so preflight (facts sourced from the kit) holds this refresh until the kit lists one." : `Answer: ${d.answer}`,
        `From queries: ${d.sourceQueries.join("; ")}`
      ].filter(Boolean).join("\n"),
      status: "open",
      createdAt,
      source: "gsc"
    };
  });
  return { tickets, drafts };
}

// src/buyer-questions.ts
var BUYER_QUESTION_LIMIT = 30;
var BUYER_QUESTION_MAX_CHARS = 300;
var BUYER_ENGINES = ["chatgpt", "claude", "gemini", "perplexity", "google_ai"];
function isBuyerEngine(v) {
  return typeof v === "string" && BUYER_ENGINES.includes(v);
}
var BUYER_ENGINE_LABELS = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  gemini: "Gemini",
  perplexity: "Perplexity",
  google_ai: "Google AI answers"
};
var BUYER_RUNS_KEPT = 26;
var BUYER_HISTORY_KEPT = 12;
var CITED_URLS_KEPT = 300;
var EXCERPT_MAX2 = 280;
function emptyBuyerQuestionState(facts) {
  return {
    questions: [],
    facts: __spreadValues({ names: [], domain: "", prices: [], notOffered: [] }, facts || {}),
    latest: [],
    runs: [],
    history: {},
    citedUrls: []
  };
}
function slugId(text, taken) {
  const base = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "q";
  let id = base;
  let n2 = 2;
  while (taken.has(id)) id = `${base}-${n2++}`;
  taken.add(id);
  return id;
}
function brandNamedIn(text, names) {
  return names.some((n2) => n2.trim() && mentionRegex(n2).test(text));
}
function normalizeBuyerQuestions(input, opts = {}) {
  var _a, _b, _c, _d;
  const now = (_a = opts.now) != null ? _a : (/* @__PURE__ */ new Date()).toISOString();
  const prevByText = new Map((opts.previous || []).map((q) => [q.text.toLowerCase(), q]));
  const taken = /* @__PURE__ */ new Set();
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  let dropped = 0;
  for (const raw of input) {
    const item = typeof raw === "string" ? { text: raw } : raw;
    const text = String((_b = item == null ? void 0 : item.text) != null ? _b : "").replace(/\s+/g, " ").trim().slice(0, BUYER_QUESTION_MAX_CHARS);
    if (!text) continue;
    const key3 = text.toLowerCase();
    if (seen.has(key3)) continue;
    if (out.length >= BUYER_QUESTION_LIMIT) {
      dropped++;
      continue;
    }
    seen.add(key3);
    const prev = prevByText.get(key3);
    const id = prev && !taken.has(prev.id) ? (taken.add(prev.id), prev.id) : slugId(text, taken);
    const branded = typeof item.branded === "boolean" ? item.branded : brandNamedIn(text, opts.names || []);
    out.push({ id, text, branded, addedAt: (_d = (_c = prev == null ? void 0 : prev.addedAt) != null ? _c : item.addedAt) != null ? _d : now });
  }
  return { questions: out, dropped };
}
function escapeRegExp2(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function mentionRegex(name) {
  return new RegExp(`(?<![\\w])${escapeRegExp2(name.trim())}(?![\\w])`, "i");
}
function sentences2(text) {
  return text.replace(/\s+/g, " ").split(new RegExp(`(?<=[.!?])\\s+(?=[A-Z0-9"'(\\[*#-])`)).map((s) => s.trim()).filter(Boolean);
}
function clip2(s, max = EXCERPT_MAX2) {
  const t = s.trim();
  return t.length <= max ? t : `${t.slice(0, max - 1).trimEnd()}\u2026`;
}
var RECOMMEND2 = /\b(recommend(?:s|ed)?|best (?:choice|option|fit|overall|for)|top (?:pick|choice)|go with|worth (?:trying|considering)|good (?:choice|option|fit)|ideal for|great (?:for|choice|option)|strong (?:option|choice)|consider using|stands out)\b/i;
var NOT_FOUND2 = /\b(not (?:familiar|aware)|no (?:information|record|results?)|(?:do not|don't|cannot|can't) (?:know|find|have)|unable to find|isn't (?:a )?(?:well )?known|is not (?:a )?(?:well )?known|no specific|not mentioned|could not find|couldn't find)\b/i;
function hostOf(url) {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  } catch (e) {
    return "";
  }
}
function normDomain(domain) {
  return domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
}
function isOwnHost(host, domain) {
  const d = normDomain(domain);
  return !!d && !!host && (host === d || host.endsWith(`.${d}`));
}
var REVIEW_HOSTS = [
  "g2.com",
  "capterra.com",
  "trustpilot.com",
  "getapp.com",
  "softwareadvice.com",
  "trustradius.com",
  "yelp.com",
  "bbb.org",
  "producthunt.com",
  "sitejabber.com",
  "clutch.co",
  "glassdoor.com",
  "angi.com",
  "homeadvisor.com",
  "thumbtack.com",
  "houzz.com",
  "tripadvisor.com"
];
function classifyCitedUrl(url, ownDomain) {
  const host = hostOf(url);
  if (!host) return "other";
  if (isOwnHost(host, ownDomain)) return "own";
  if (host === "reddit.com" || host.endsWith(".reddit.com") || host === "redd.it") return "reddit";
  if (REVIEW_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) return "review";
  let path = "";
  try {
    path = decodeURIComponent(new URL(url).pathname).toLowerCase();
  } catch (e) {
    path = "";
  }
  if (/(^|[\/-])(best|top-?\d+|\d+-best|alternatives?|vs|versus|compared?|comparison|reviews?)([\/-]|$)/.test(path)) {
    return path.includes("review") ? "review" : "listicle";
  }
  return "other";
}
function canonicalUrl(url) {
  try {
    const u = new URL(url);
    u.hash = "";
    for (const k of [...u.searchParams.keys()]) {
      if (/^(utm_|gclid|fbclid|ref$|source$|srsltid)/i.test(k)) u.searchParams.delete(k);
    }
    let s = u.toString();
    if (s.endsWith("/") && u.pathname !== "/") s = s.slice(0, -1);
    return s;
  } catch (e) {
    return url.trim();
  }
}
var PRICE_RE = /\$\s?(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)(?:\s?(k|K))?/g;
function factFlags(answer, facts) {
  var _a;
  const flags = [];
  const names = facts.names.filter((n2) => n2.trim());
  const about = names.length ? sentences2(answer).filter((s) => brandNamedIn(s, names)) : [];
  if (facts.prices.length && about.length) {
    const known = new Set(facts.prices.map((p) => Math.round(p * 100)));
    const wrong = /* @__PURE__ */ new Set();
    for (const s of about) {
      for (const m of s.matchAll(PRICE_RE)) {
        let v = Number(m[1].replace(/,/g, ""));
        if (m[2]) v *= 1e3;
        if (!Number.isFinite(v) || v <= 0) continue;
        if (!known.has(Math.round(v * 100))) wrong.add(`$${m[1]}${(_a = m[2]) != null ? _a : ""}`);
      }
    }
    for (const w of wrong) flags.push(`Price not on our price list: ${w}`);
  }
  for (const feature of facts.notOffered) {
    const f = feature.trim();
    if (!f) continue;
    const re = mentionRegex(f);
    const hit = about.find((s) => re.test(s) && !/\b(no|not|doesn't|does not|lacks?|without)\b/i.test(s));
    if (hit) flags.push(`Says we offer "${f}" (we do not): ${clip2(hit, 160)}`);
  }
  return flags;
}
function scoreBuyerAnswer(input) {
  var _a, _b, _c;
  const text = (input.text || "").trim();
  const names = input.facts.names.filter((n2) => n2.trim());
  const urls = [...new Set(input.urls.map(canonicalUrl).filter((u) => /^https?:\/\//i.test(u)))];
  const parts = sentences2(text);
  const hits = names.length ? parts.filter((s) => brandNamedIn(s, names)) : [];
  const realHits = hits.filter((s) => !NOT_FOUND2.test(s));
  const named = realHits.length > 0;
  const inlineOwn = input.facts.domain ? text.toLowerCase().includes(normDomain(input.facts.domain)) : false;
  const cited = urls.some((u) => isOwnHost(hostOf(u), input.facts.domain)) || inlineOwn;
  const recommended = named && realHits.some((s) => RECOMMEND2.test(s));
  const status = recommended ? "recommended" : cited ? "cited" : named ? "named" : "missing";
  const excerpt = clip2((_c = (_b = (_a = realHits[0]) != null ? _a : hits[0]) != null ? _b : parts[0]) != null ? _c : text);
  const flags = input.branded ? factFlags(text, input.facts) : [];
  return { status, named, cited, recommended, excerpt, urls, flags };
}
function notConfiguredEngine(engine, note) {
  return { engine, configured: false, note, estUsdPerCall: 0 };
}
function estimateBuyerTrackerMonthlyUsd(opts) {
  var _a;
  const perRun = opts.perCallUsd.reduce((a, b) => a + b, 0) * opts.questions;
  return Math.round(perRun * opts.runsPerMonth * ((_a = opts.workspaces) != null ? _a : 1) * 100) / 100;
}
function unchecked(q, engine, reason, at, note) {
  return __spreadProps(__spreadValues({
    questionId: q.id,
    question: q.text,
    engine,
    status: null,
    unchecked: reason
  }, note ? { note: clip2(note, 200) } : {}), {
    named: false,
    cited: false,
    recommended: false,
    excerpt: "",
    urls: [],
    flags: [],
    costUsd: 0,
    at
  });
}
function round4(n2) {
  return Math.round(n2 * 1e4) / 1e4;
}
async function runBuyerQuestions(input) {
  var _a, _b;
  const at = (_a = input.now) != null ? _a : (/* @__PURE__ */ new Date()).toISOString();
  const questions = input.state.questions.slice(0, BUYER_QUESTION_LIMIT);
  const byEngine = new Map(input.engines.map((e) => [e.engine, e]));
  const engines = BUYER_ENGINES.map((id) => {
    var _a2;
    return (_a2 = byEngine.get(id)) != null ? _a2 : notConfiguredEngine(id, "No adapter");
  });
  const cap2 = Math.max(0, Number.isFinite(input.capUsd) ? input.capUsd : 0);
  let committed = 0;
  let stoppedByCap = false;
  const rows = new Array(questions.length * engines.length);
  const jobs = [];
  let i = 0;
  for (const q of questions) {
    for (const e of engines) {
      const index2 = i++;
      if (!e.configured || !e.ask) rows[index2] = unchecked(q, e.engine, "not_configured", at, e.note);
      else jobs.push({ q, e, index: index2 });
    }
  }
  const runJob = async ({ q, e, index: index2 }) => {
    var _a2, _b2;
    const est = Math.max(0, e.estUsdPerCall);
    if ((_a2 = input.shouldStop) == null ? void 0 : _a2.call(input)) {
      rows[index2] = unchecked(q, e.engine, "skipped_time", at, "Time budget reached");
      return;
    }
    if (stoppedByCap || committed + est > cap2) {
      stoppedByCap = true;
      rows[index2] = unchecked(q, e.engine, "skipped_cap", at, `Run cap $${cap2.toFixed(2)} reached`);
      return;
    }
    committed += est;
    let reserved = true;
    let reserveNote = "Monthly cap reached";
    if (input.reserve) {
      try {
        reserved = await input.reserve(est);
      } catch (err) {
        reserved = false;
        reserveNote = `Spend tracking failed: ${err instanceof Error ? err.message : String(err)}`;
      }
    }
    if (!reserved) {
      committed -= est;
      stoppedByCap = true;
      rows[index2] = unchecked(q, e.engine, "skipped_cap", at, reserveNote);
      return;
    }
    try {
      const ans = await e.ask(q.text);
      const actual = typeof ans.costUsd === "number" && Number.isFinite(ans.costUsd) ? ans.costUsd : est;
      committed += actual - est;
      if (input.settle) await input.settle(est, actual).catch(() => void 0);
      if (!((_b2 = ans.text) == null ? void 0 : _b2.trim())) {
        rows[index2] = __spreadProps(__spreadValues({}, unchecked(q, e.engine, "no_answer", at, "Empty answer")), { costUsd: round4(actual) });
        return;
      }
      const scored = scoreBuyerAnswer({ text: ans.text, urls: ans.urls || [], facts: input.state.facts, branded: q.branded });
      rows[index2] = __spreadProps(__spreadValues(__spreadValues(__spreadValues({
        questionId: q.id,
        question: q.text,
        engine: e.engine
      }, scored), ans.model ? { model: ans.model } : {}), typeof ans.webSearch === "boolean" ? { webSearch: ans.webSearch } : {}), {
        costUsd: round4(actual),
        at
      });
    } catch (err) {
      rows[index2] = unchecked(q, e.engine, "error", at, err instanceof Error ? err.message : String(err));
      rows[index2].costUsd = round4(est);
    }
  };
  const concurrency = Math.max(1, Math.min(10, (_b = input.concurrency) != null ? _b : 3));
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(concurrency, jobs.length) }, async () => {
      while (next < jobs.length) await runJob(jobs[next++]);
    })
  );
  const counts = { recommended: 0, cited: 0, named: 0, missing: 0 };
  let checked = 0;
  let cost = 0;
  for (const r of rows) {
    cost += r.costUsd;
    if (r.status) {
      counts[r.status]++;
      checked++;
    }
  }
  const summary = {
    id: `run-${at}`,
    at,
    trigger: input.trigger,
    questions: questions.length,
    checked,
    unchecked: rows.length - checked,
    counts,
    costUsd: round4(cost),
    capUsd: cap2,
    stoppedByCap,
    engines: engines.map((e) => __spreadValues({ engine: e.engine, configured: e.configured }, e.note ? { note: e.note } : {}))
  };
  return { rows, summary };
}
function applyBuyerRun(state, run) {
  const at = run.summary.at;
  const history = {};
  const live = new Set(state.questions.map((q) => q.id));
  for (const [k, pts] of Object.entries(state.history || {})) {
    if (live.has(k.split(":")[0])) history[k] = pts;
  }
  for (const r of run.rows) {
    const k = `${r.questionId}:${r.engine}`;
    history[k] = [{ at, s: r.status }, ...(history[k] || []).filter((p) => p.at !== at)].slice(0, BUYER_HISTORY_KEPT);
  }
  const urls = new Map((state.citedUrls || []).map((c) => [c.url, __spreadValues({}, c)]));
  for (const r of run.rows) {
    for (const u of r.urls) {
      const prev = urls.get(u);
      if (prev) {
        prev.lastSeen = at;
        prev.count++;
        if (!prev.engines.includes(r.engine)) prev.engines.push(r.engine);
        if (!prev.questionIds.includes(r.questionId)) prev.questionIds.push(r.questionId);
        prev.mentionsBrand = prev.mentionsBrand || r.named;
      } else {
        urls.set(u, {
          url: u,
          kind: classifyCitedUrl(u, state.facts.domain),
          domain: hostOf(u),
          firstSeen: at,
          lastSeen: at,
          count: 1,
          engines: [r.engine],
          questionIds: [r.questionId],
          mentionsBrand: r.named
        });
      }
    }
  }
  const citedUrls = [...urls.values()].sort((a, b) => b.lastSeen.localeCompare(a.lastSeen) || b.count - a.count).slice(0, CITED_URLS_KEPT);
  return __spreadProps(__spreadValues({}, state), {
    latest: run.rows,
    runs: [run.summary, ...(state.runs || []).filter((s) => s.id !== run.summary.id)].slice(0, BUYER_RUNS_KEPT),
    history,
    citedUrls
  });
}
function buyerWorkQueue(state) {
  var _a, _b, _c;
  const byQ = /* @__PURE__ */ new Map();
  const flagged = /* @__PURE__ */ new Map();
  for (const r of state.latest || []) {
    if (r.status === "missing") {
      const item = (_a = byQ.get(r.questionId)) != null ? _a : {
        questionId: r.questionId,
        question: r.question,
        kind: "missing",
        engines: [],
        flags: [],
        weeksMissing: 0
      };
      item.engines.push(r.engine);
      const pts = ((_b = state.history) == null ? void 0 : _b[`${r.questionId}:${r.engine}`]) || [];
      let streak = 0;
      for (const p of pts) {
        if (p.s === "missing") streak++;
        else if (p.s !== null) break;
      }
      item.weeksMissing = Math.max(item.weeksMissing, streak);
      byQ.set(r.questionId, item);
    }
    if (r.flags.length) {
      const item = (_c = flagged.get(r.questionId)) != null ? _c : {
        questionId: r.questionId,
        question: r.question,
        kind: "wrong_facts",
        engines: [],
        flags: [],
        weeksMissing: 0
      };
      if (!item.engines.includes(r.engine)) item.engines.push(r.engine);
      for (const f of r.flags) if (!item.flags.includes(f)) item.flags.push(f);
      flagged.set(r.questionId, item);
    }
  }
  const missing = [...byQ.values()].sort((a, b) => b.engines.length - a.engines.length || b.weeksMissing - a.weeksMissing);
  return [...flagged.values(), ...missing];
}
function buyerWeekOverWeek(state, questionId, engine) {
  var _a, _b, _c, _d, _e;
  const pts = ((_a = state.history) == null ? void 0 : _a[`${questionId}:${engine}`]) || [];
  return { now: (_c = (_b = pts[0]) == null ? void 0 : _b.s) != null ? _c : null, before: (_e = (_d = pts[1]) == null ? void 0 : _d.s) != null ? _e : null };
}
var DFS_LLM_PATHS = {
  chatgpt: "/ai_optimization/chat_gpt/llm_responses/live",
  claude: "/ai_optimization/claude/llm_responses/live",
  gemini: "/ai_optimization/gemini/llm_responses/live",
  perplexity: "/ai_optimization/perplexity/llm_responses/live"
};
var DFS_SERP_AI_PATH = "/serp/google/organic/live/advanced";
var DFS_LLM_DEFAULT_MODELS = {
  chatgpt: "gpt-4.1-mini",
  claude: "claude-haiku-4-5",
  gemini: "gemini-2.5-flash",
  perplexity: "sonar"
};
var BUYER_SYSTEM = "Answer the way you would for a real buyer, naming the specific companies, products or sources you would point to. Be concise.";
function dfsLlmTask(engine, question, model) {
  const task = {
    user_prompt: question.slice(0, 500),
    model_name: model || DFS_LLM_DEFAULT_MODELS[engine],
    system_message: BUYER_SYSTEM,
    max_output_tokens: 1024
  };
  if (engine !== "perplexity") task.web_search = true;
  if (engine === "chatgpt" || engine === "claude") task.web_search_country_iso_code = "US";
  return task;
}
function dfsSerpAiTask(question) {
  return {
    keyword: question.slice(0, 700),
    location_code: 2840,
    language_code: "en",
    device: "desktop",
    depth: 10,
    load_async_ai_overview: true
  };
}
var asRec = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : null;
var asArr = (v) => Array.isArray(v) ? v : [];
var str = (v) => typeof v === "string" ? v : "";
function parseDfsLlmTask(task) {
  var _a;
  const t = asRec(task) || {};
  const result = asRec(asArr(t.result)[0]) || {};
  const texts = [];
  const urls = [];
  for (const item of asArr(result.items)) {
    const it = asRec(item);
    if (!it || it.type && it.type !== "message") continue;
    for (const sec of asArr(it.sections)) {
      const s = asRec(sec);
      if (!s) continue;
      if (str(s.text)) texts.push(str(s.text));
      for (const a of asArr(s.annotations)) {
        const ar = asRec(a);
        const u = str(ar == null ? void 0 : ar.direct_url) || str(ar == null ? void 0 : ar.url);
        if (u) urls.push(u);
      }
    }
  }
  for (const sr of asArr(result.search_results)) {
    const u = str((_a = asRec(sr)) == null ? void 0 : _a.url);
    if (u) urls.push(u);
  }
  const cost = typeof t.cost === "number" ? t.cost : void 0;
  return __spreadValues(__spreadValues(__spreadValues({
    text: texts.join("\n\n").trim(),
    urls: [...new Set(urls)]
  }, str(result.model_name) ? { model: str(result.model_name) } : {}), typeof result.web_search === "boolean" ? { webSearch: result.web_search } : {}), cost !== void 0 ? { costUsd: cost } : {});
}
function collectAiOverview(node, texts, urls, depth = 0) {
  if (depth > 6) return;
  const n2 = asRec(node);
  if (!n2) return;
  const text = str(n2.markdown) || str(n2.text);
  if (text && n2.type !== "ai_overview_reference") texts.push(text);
  if (str(n2.url) && (n2.type === "ai_overview_reference" || depth > 0)) urls.push(str(n2.url));
  for (const key3 of ["items", "components", "references", "links"]) {
    for (const child of asArr(n2[key3])) collectAiOverview(child, texts, urls, depth + 1);
  }
}
function parseDfsSerpAiTask(task) {
  const t = asRec(task) || {};
  const result = asRec(asArr(t.result)[0]) || {};
  const texts = [];
  const urls = [];
  for (const item of asArr(result.items)) {
    const it = asRec(item);
    if ((it == null ? void 0 : it.type) !== "ai_overview") continue;
    if (str(it.markdown)) {
      texts.push(str(it.markdown));
      const sub = [];
      collectAiOverview({ items: it.items, references: it.references }, sub, urls);
    } else {
      collectAiOverview({ items: it.items, references: it.references }, texts, urls);
    }
  }
  const cost = typeof t.cost === "number" ? t.cost : void 0;
  return __spreadValues({
    text: [...new Set(texts)].join("\n\n").trim(),
    urls: [...new Set(urls)],
    model: "google-ai-overview",
    webSearch: true
  }, cost !== void 0 ? { costUsd: cost } : {});
}

// src/change-state.ts
var SEO_CHANGE_STATES = [
  "proposed",
  "approved",
  "applying",
  "applied",
  "verified",
  "undone",
  "stale",
  "failed",
  "preflight_failed",
  "dismissed",
  "pr_open",
  "merged",
  "deployed"
];
var SEO_PR_LANE_STATES = ["pr_open", "merged", "deployed"];
var isSeoChangeState = (s) => typeof s === "string" && SEO_CHANGE_STATES.includes(s);
var SEO_PR_LANE_TRANSITIONS = {
  approved: ["pr_open", "preflight_failed", "stale"],
  pr_open: ["merged", "failed"],
  merged: ["deployed"],
  deployed: ["verified", "failed"],
  // A failed change whose revert PR merged (the lane's own revert, auto-merged under the same guards).
  failed: ["undone"]
};
function seoPrLaneMayMove(from, to) {
  return (SEO_PR_LANE_TRANSITIONS[from] || []).includes(to);
}
var SEO_PR_LANE_MIGRATION_FILE = "web/migrations/plat-1075-seo-changes-pr-lane.sql";
function seoChangesPrLaneMigrationSql(table = "seo_changes") {
  if (!/^[a-z_][a-z0-9_]*$/.test(table)) throw new Error(`seoChangesPrLaneMigrationSql: bad table name ${table}`);
  const states = SEO_CHANGE_STATES.map((s) => `'${s}'`).join(", ");
  return [
    `-- PLAT-1075 (SEO PR9, plan on PLAT-1062): the PR lane states and columns on ${table}.`,
    `-- Generated by @hskrg/seo seoChangesPrLaneMigrationSql(); idempotent and additive. Not run by the app.`,
    `-- States: approved -> pr_open -> merged -> deployed -> verified (or failed with a revert PR and one card).`,
    `begin;`,
    `alter table ${table} drop constraint if exists ${table}_state_check;`,
    `alter table ${table} add constraint ${table}_state_check check (state in (${states}));`,
    `alter table ${table} add column if not exists pr_url text;`,
    `alter table ${table} add column if not exists pr_number integer;`,
    `alter table ${table} add column if not exists pr_branch text;`,
    `alter table ${table} add column if not exists pr_head_sha text;`,
    `alter table ${table} add column if not exists pr_base_sha text;`,
    `alter table ${table} add column if not exists pr_preflight_record jsonb;`,
    `alter table ${table} add column if not exists merge_sha text;`,
    `alter table ${table} add column if not exists merged_at timestamptz;`,
    `alter table ${table} add column if not exists deployed_at timestamptz;`,
    `alter table ${table} add column if not exists verify_attempts jsonb not null default '[]'::jsonb;`,
    `alter table ${table} add column if not exists revert_pr_url text;`,
    `commit;`,
    ``
  ].join("\n");
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AI_ASSISTANTS_CHANNEL,
  AI_ASSISTANT_SOURCES,
  AI_PROMPT_FIELD,
  AI_SEARCH_BOT_USER_AGENTS,
  AI_TRAINING_BOT_USER_AGENTS,
  AI_VISIBILITY_EMPTY_COPY,
  BUYER_ENGINES,
  BUYER_ENGINE_LABELS,
  BUYER_HISTORY_KEPT,
  BUYER_QUESTION_LIMIT,
  BUYER_QUESTION_MAX_CHARS,
  BUYER_RUNS_KEPT,
  CITED_URLS_KEPT,
  CONTENT_DATE_NEUTRAL_MARKER,
  DEFAULT_BLOG_PATH_PREFIXES,
  DEFAULT_GSC_QUERY_EXCLUSIONS,
  DFS_LLM_DEFAULT_MODELS,
  DFS_LLM_PATHS,
  DFS_SERP_AI_PATH,
  GA4_DIGEST_MAX_AGE_DAYS,
  GA4_SCOPES,
  GSC_CANNIBALIZATION_ISSUE_ID,
  GSC_HISTORY_MONTHS,
  GSC_INTERNAL_LINK_ISSUE_ID,
  GSC_MAX_ROWS_PER_REQUEST,
  GSC_SCOPES,
  INDEXNOW_KEY_ENV,
  LEGACY_BLOG_CLEANUP_ISSUE_ID,
  LONG_QUERY_RE,
  MARKDOWN_CONTENT_TYPE,
  MARKDOWN_FETCH_HEADER,
  NEW_BLOG_CREATOR_SINCE,
  PAGE_REFRESH_ISSUE_ID,
  PAGE_STALE_ISSUE_ID,
  SEO_CHANGE_STATES,
  SEO_CLEANUP_ACTION_LABELS,
  SEO_CLEANUP_THRESHOLDS,
  SEO_CONTENT_CLEANUP_VERSION,
  SEO_FRESHNESS_DAYS,
  SEO_FRESHNESS_KIND_LABELS,
  SEO_LINK_PASS_DEFAULTS,
  SEO_LINK_PASS_VERSION,
  SEO_PAUSED_HTTP_STATUS,
  SEO_PRODUCTION_ENV,
  SEO_PRODUCTION_OFF_BANNER,
  SEO_PRODUCTION_OFF_CODE,
  SEO_PRODUCTION_OFF_LOG,
  SEO_PR_LANE_MIGRATION_FILE,
  SEO_PR_LANE_STATES,
  SEO_PR_LANE_TRANSITIONS,
  SEO_PULL_STALE_DAYS,
  SEO_REFRESH_PLAN_VERSION,
  SEO_REFRESH_REASON_LABELS,
  SEO_SITE_WRITES_PAUSED_BANNER,
  SEO_SITE_WRITES_PAUSED_CODE,
  SEO_SITE_WRITES_PAUSED_ENV,
  SEO_SITE_WRITES_PAUSED_LOG,
  SEO_STAGE_THRESHOLDS,
  SeoProductionDisabledError,
  SeoSiteWritesPausedError,
  VS_QUERY_RE,
  aiAssistantForSource,
  aiAssistantFromVisit,
  aiReferralsFromRows,
  answeredQueries,
  applyBuyerRun,
  asOfLabel,
  assertSeoProductionEnabled,
  assertSeoSiteWriteAllowed,
  brandNamedIn,
  breadcrumbListJsonLd,
  buildAppNoIndexRobots,
  buildClientReport,
  buildContentBrief,
  buildContentCleanup,
  buildFreshnessReminders,
  buildGscLinkPass,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildMarketingRobots,
  buildRefreshQueue,
  buildSeoRefreshPlan,
  buyerWeekOverWeek,
  buyerWorkQueue,
  cannibalizationSeverity,
  cannibalizationTicketId,
  canonicalUrl,
  channelKey,
  checkRefreshAnswer,
  checkSeoHealth,
  checkSeoTableMap,
  classifyChannel,
  classifyCitedUrl,
  cleanupTicketId,
  clusterKeywords,
  clusterKeywordsWithModel,
  commonHeaders,
  communityBoardHqRobotsReport,
  competitorSurges,
  contentCleanupTickets,
  contentDates,
  contentDay,
  contentStems,
  countWords,
  decodeHtmlEntities,
  defaultMarketingDisallow,
  defaultSitemapFeedpath,
  detectCannibalization,
  dfsLlmTask,
  dfsSerpAiTask,
  diffBacklinks,
  draftPageRefresh,
  emptyAiVisibilityState,
  emptyBuyerQuestionState,
  estimateBuyerTrackerMonthlyUsd,
  expectedCtrForPosition,
  factFlags,
  faqPageJsonLd,
  fcwHomepageAeoPack,
  fetchGa4Snapshot,
  fetchGoogleEmail,
  fetchGscDaily,
  fetchGscFirstSeenDate,
  fetchGscIndexSample,
  fetchGscPages,
  fetchGscQueries,
  fetchGscQueryPageHistory,
  fetchGscQueryPages,
  fetchSitemapPageDates,
  filterGscQueryRows,
  fixTicketId,
  fixTicketsFromAudit,
  formatAsOfMonth,
  formatContentDate,
  freshnessKind,
  freshnessTickets,
  ga4DigestTraffic,
  gateNewPostIdeas,
  gitContentDayArgs,
  gscMonthsWindow,
  gscPropertyCandidates,
  gscPropertyMatchesDomain,
  gscSnapshot,
  hasConcreteFact,
  hash8,
  hostOf,
  howToJsonLd,
  htmlToMarkdown,
  indexNowKeyFileBody,
  inlineStreamedBoundaries,
  inspectGscUrl,
  isAiAssistantSource,
  isBuyerEngine,
  isLongQuery,
  isNotIndexedCoverage,
  isQuestionQuery,
  isSeoChangeState,
  isSeoPausedError,
  isSeoProductionDisabledError,
  isSeoProductionEnabled,
  isSeoSiteWritesPaused,
  isSeoSiteWritesPausedError,
  isValidIndexNowKey,
  isVsQuery,
  isoWeekKey,
  joinQueryPageRows,
  keywordIntent,
  linkPassId,
  linkPassSuggestions,
  linkPassTickets,
  linksFromWorkspace,
  listGa4Properties,
  listGscSitemaps,
  listGscSites,
  liveInspectionUrls,
  localBusinessJsonLd,
  logAppliedLinks,
  markdownFromHtmlPage,
  markdownPathFor,
  markdownRewritePath,
  mergeQueryPageRows,
  newPostAllowed,
  newSeoAlerts,
  newestContentDay,
  normalizeBuyerQuestions,
  normalizeIndexNowHost,
  normalizeQueryExclusions,
  normalizeSerpFeatures,
  normalizeSerpType,
  notConfiguredEngine,
  openAuditCount,
  originFromSiteUrl,
  pageHeadFacts,
  pagePathFromMarkdownPath,
  pagePathFromRewrite,
  parseBrandCitation,
  parseDfsLlmTask,
  parseDfsSerpAiTask,
  parseSitemapXml,
  pickAnchor,
  pickGa4Property,
  pickGscProperty,
  pingIndexNow,
  plainText,
  probeBrandCitation,
  probeCitationsAcrossProviders,
  publicAccountLabel,
  queryMatchesExclusion,
  rankMovement,
  recheckLinks,
  recordLinkChecks,
  refreshDraftTickets,
  refreshReasons,
  renderClientReportHtml,
  renderMarkdownDoc,
  resolveIndexNowKey,
  rollupCoverageStates,
  runBuyerQuestions,
  scoreBuyerAnswer,
  scoreGeo,
  selectSeoStage,
  seoAlertEmail,
  seoAlerts,
  seoChangesPrLaneMigrationSql,
  seoLinkState,
  seoPageClassifier,
  seoPageKey,
  seoPausedBody,
  seoPrLaneMayMove,
  seoProductionGate,
  seoProductionStatus,
  seoPullProblem,
  seoSiteWriteGate,
  serpItemTypes,
  serveMarkdownForPage,
  serviceJsonLd,
  slugify,
  sourceHost,
  stageBriefToDraft,
  staleContentDates,
  stemToken,
  submitGscSitemap,
  suggestInternalLinks,
  targetWordCount,
  taskRoi,
  templateUniqueContent,
  totalsFromQueryRows,
  uniqueStems,
  wantsMarkdown,
  weekOverWeekPct,
  words,
  writeBlogInputFromBrief
});
