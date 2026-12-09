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
  BLOCKED_COUNTRIES: () => BLOCKED_COUNTRIES,
  BLOCKED_DIRECTORIES: () => BLOCKED_DIRECTORIES,
  COMPANY_POSTS_MARKDOWN: () => COMPANY_POSTS_MARKDOWN,
  COMPANY_PROGRAMS: () => COMPANY_PROGRAMS,
  COMPANY_SOURCES: () => COMPANY_SOURCES,
  COMPANY_STATUSES: () => COMPANY_STATUSES,
  CONTACT_CSV_HEADER: () => CONTACT_CSV_HEADER,
  CONTACT_UA: () => CONTACT_UA,
  COUNTRY_NAMES: () => COUNTRY_NAMES,
  COURTLISTENER_WINDOW_DAYS: () => COURTLISTENER_WINDOW_DAYS,
  CREATOR_COUNTRIES: () => CREATOR_COUNTRIES,
  CREATOR_PROGRAMS: () => CREATOR_PROGRAMS,
  EDGAR_DEREG_QUERIES: () => EDGAR_DEREG_QUERIES,
  EDGAR_WINDOW_DAYS: () => EDGAR_WINDOW_DAYS,
  EMAIL_STATUSES: () => EMAIL_STATUSES,
  EMAIL_VERIFICATION: () => EMAIL_VERIFICATION,
  EUROPEPMC_LAG_DAYS: () => EUROPEPMC_LAG_DAYS,
  EUROPEPMC_QUERIES: () => EUROPEPMC_QUERIES,
  EUROPEPMC_WINDOW_DAYS: () => EUROPEPMC_WINDOW_DAYS,
  EXPERT_PROGRAM: () => EXPERT_PROGRAM,
  EXPERT_PROGRAMS: () => EXPERT_PROGRAMS,
  HEADCOUNT_FLOOR: () => HEADCOUNT_FLOOR,
  MAX_CONTACT_ROWS: () => MAX_CONTACT_ROWS,
  MAX_JOB_TITLE: () => MAX_JOB_TITLE,
  MAX_VERIFY_ROWS: () => MAX_VERIFY_ROWS,
  OPENALEX_MAX_PAGES: () => OPENALEX_MAX_PAGES,
  OPENALEX_MIN_CITATIONS: () => OPENALEX_MIN_CITATIONS,
  OPENALEX_PER_RUN: () => OPENALEX_PER_RUN,
  OPENALEX_QUERIES: () => OPENALEX_QUERIES,
  OPENCORPORATES_MAX_PAGES: () => OPENCORPORATES_MAX_PAGES,
  ORCID_MAX_PAGES: () => ORCID_MAX_PAGES,
  ORCID_PER_RUN: () => ORCID_PER_RUN,
  ORCID_PUBLIC_EMAIL: () => ORCID_PUBLIC_EMAIL,
  ORCID_QUERIES: () => ORCID_QUERIES,
  PAYOUT_TIERS: () => PAYOUT_TIERS,
  PAYOUT_TIER_LABEL: () => PAYOUT_TIER_LABEL,
  PHYSICAL_WORK_NAICS_PREFIXES: () => PHYSICAL_WORK_NAICS_PREFIXES,
  POOL_CSV_COLUMNS: () => POOL_CSV_COLUMNS,
  POOL_SEND_COUNTRIES: () => POOL_SEND_COUNTRIES,
  POOL_TYPES: () => POOL_TYPES,
  POOL_WORKSPACE: () => POOL_WORKSPACE,
  PROSPECT_STATUSES: () => PROSPECT_STATUSES,
  RCG_ACCOUNTS_RETURN: () => RCG_ACCOUNTS_RETURN,
  RCG_PACKAGE_VERSION: () => RCG_PACKAGE_VERSION,
  RCG_RETURN_ORIGIN: () => RCG_RETURN_ORIGIN,
  RCG_RETURN_PATHS: () => RCG_RETURN_PATHS,
  RCG_VOICE_DIRECTION: () => RCG_VOICE_DIRECTION,
  ROBOTS_AGENT: () => ROBOTS_AGENT,
  ROB_ABOUT_LINE: () => ROB_ABOUT_LINE,
  ROB_BRAND_NAME: () => ROB_BRAND_NAME,
  ROB_BUFFER_NETWORKS: () => ROB_BUFFER_NETWORKS,
  ROB_BUFFER_NOT_MAPPED: () => ROB_BUFFER_NOT_MAPPED,
  ROB_BUFFER_OWNER: () => ROB_BUFFER_OWNER,
  ROB_CONNECT_ORIGIN: () => ROB_CONNECT_ORIGIN,
  ROB_CONTENT_SOURCES: () => ROB_CONTENT_SOURCES,
  ROB_DESK_RETURN: () => ROB_DESK_RETURN,
  ROB_FILL_DEFAULT_UGC_PERCENT: () => ROB_FILL_DEFAULT_UGC_PERCENT,
  ROB_FILL_DEFAULT_WEEKS: () => ROB_FILL_DEFAULT_WEEKS,
  ROB_FILL_LANES: () => ROB_FILL_LANES,
  ROB_FILL_MAX_WEEKS: () => ROB_FILL_MAX_WEEKS,
  ROB_FILL_MEDIA_TRIES: () => ROB_FILL_MEDIA_TRIES,
  ROB_GO_ORIGIN: () => ROB_GO_ORIGIN,
  ROB_KIT_FILE: () => ROB_KIT_FILE,
  ROB_MEDIA_MAX_COVER_BYTES: () => ROB_MEDIA_MAX_COVER_BYTES,
  ROB_MEDIA_MAX_IMAGE_BYTES: () => ROB_MEDIA_MAX_IMAGE_BYTES,
  ROB_MEDIA_MAX_VIDEO_BYTES: () => ROB_MEDIA_MAX_VIDEO_BYTES,
  ROB_MEDIA_PART_BYTES: () => ROB_MEDIA_PART_BYTES,
  ROB_MEDIA_PATH: () => ROB_MEDIA_PATH,
  ROB_META_ACCOUNT: () => ROB_META_ACCOUNT,
  ROB_NATIVE_NETWORKS: () => ROB_NATIVE_NETWORKS,
  ROB_OVERRIDE_NOTE_MIN: () => ROB_OVERRIDE_NOTE_MIN,
  ROB_PROGRAMS: () => ROB_PROGRAMS,
  ROB_PROGRAM_IDS: () => ROB_PROGRAM_IDS,
  ROB_REFERRALS_APPROVER: () => ROB_REFERRALS_APPROVER,
  ROB_REFERRALS_DISCLOSURE: () => ROB_REFERRALS_DISCLOSURE,
  ROB_REFERRALS_KIT_MARKDOWN: () => ROB_REFERRALS_KIT_MARKDOWN,
  ROB_REFERRALS_LABEL: () => ROB_REFERRALS_LABEL,
  ROB_REFERRALS_MAILBOX: () => ROB_REFERRALS_MAILBOX,
  ROB_REFERRALS_OWNER: () => ROB_REFERRALS_OWNER,
  ROB_REFERRALS_PROGRAM_DISCLOSURE: () => ROB_REFERRALS_PROGRAM_DISCLOSURE,
  ROB_REFERRALS_UGC_DISCLOSURE: () => ROB_REFERRALS_UGC_DISCLOSURE,
  ROB_REFERRALS_UGC_DISCLOSURE_SHORT: () => ROB_REFERRALS_UGC_DISCLOSURE_SHORT,
  ROB_REFERRALS_VOICE_ID: () => ROB_REFERRALS_VOICE_ID,
  ROB_REFERRALS_VOICE_NAME: () => ROB_REFERRALS_VOICE_NAME,
  ROB_REFERRALS_WARMUP_DAILY_CAP: () => ROB_REFERRALS_WARMUP_DAILY_CAP,
  ROB_REFERRALS_WARMUP_DAYS: () => ROB_REFERRALS_WARMUP_DAYS,
  ROB_REFERRALS_WORKSPACE: () => ROB_REFERRALS_WORKSPACE,
  ROB_REFERRALS_WRITER_RULES: () => ROB_REFERRALS_WRITER_RULES,
  ROB_REFERRAL_ACCOUNT_ORDER: () => ROB_REFERRAL_ACCOUNT_ORDER,
  ROB_REFERRAL_ASSETS: () => ROB_REFERRAL_ASSETS,
  ROB_REFERRAL_CHANNELS: () => ROB_REFERRAL_CHANNELS,
  ROB_REFERRAL_CONNECT: () => ROB_REFERRAL_CONNECT,
  ROB_REFERRAL_FORMATS: () => ROB_REFERRAL_FORMATS,
  ROB_REFERRAL_TOPICS: () => ROB_REFERRAL_TOPICS,
  ROB_SHORT_MAX_SECONDS: () => ROB_SHORT_MAX_SECONDS,
  ROB_SIGNATURE_LINE: () => ROB_SIGNATURE_LINE,
  ROB_SOURCE_LABEL: () => ROB_SOURCE_LABEL,
  ROB_SOURCING_RULES: () => ROB_SOURCING_RULES,
  ROB_STATE_SECRET_ENV_NAMES: () => ROB_STATE_SECRET_ENV_NAMES,
  ROB_UGC_KIT_MARKDOWN: () => ROB_UGC_KIT_MARKDOWN,
  ROB_UGC_TOPICS: () => ROB_UGC_TOPICS,
  ROB_VERIFY_POLICY: () => ROB_VERIFY_POLICY,
  ROB_YOUTUBE_CHANNEL_LINE: () => ROB_YOUTUBE_CHANNEL_LINE,
  ROB_YOUTUBE_TAGS: () => ROB_YOUTUBE_TAGS,
  SAM_COMPANY_MAX_PAGES: () => SAM_COMPANY_MAX_PAGES,
  SAM_FEDERAL_NAICS: () => SAM_FEDERAL_NAICS,
  SAM_KEY_ENVS: () => SAM_KEY_ENVS,
  SAM_MAX_PAGES: () => SAM_MAX_PAGES,
  SAM_QUERIES: () => SAM_QUERIES,
  SPECIALIST_CLUSTERS: () => SPECIALIST_CLUSTERS,
  SPECIALIST_IMPORTERS: () => SPECIALIST_IMPORTERS,
  UNCOVERED_SOURCES: () => UNCOVERED_SOURCES,
  UNSPLASH_NOT_CONFIGURED: () => import_social4.UNSPLASH_NOT_CONFIGURED,
  UNSPLASH_UTM_SOURCE: () => UNSPLASH_UTM_SOURCE,
  VOLUME_CLUSTERS: () => VOLUME_CLUSTERS,
  WESTERN_COUNTRIES: () => WESTERN_COUNTRIES,
  admitCompany: () => admitCompany,
  admitExperts: () => admitExperts,
  angleFor: () => angleFor,
  angleIsSafe: () => angleIsSafe,
  assignFillSources: () => assignFillSources,
  assignableProgramValues: () => assignableProgramValues,
  checkRobConnectState: () => checkRobConnectState,
  checkRobSchedule: () => checkRobSchedule,
  classifyContact: () => classifyContact,
  classifyEmail: () => classifyEmail,
  clusterBucket: () => clusterBucket,
  clusterTier: () => clusterTier,
  clustersForBand: () => clustersForBand,
  coldEmailDecision: () => coldEmailDecision,
  companyPostProblems: () => companyPostProblems,
  companyPostSchedule: () => companyPostSchedule,
  completeRobFillMedia: () => completeRobFillMedia,
  contactBudget: () => contactBudget,
  countingFetch: () => countingFetch,
  countryFromAffiliation: () => countryFromAffiliation,
  countsAsPublished: () => countsAsPublished,
  courtListenerRecap: () => courtListenerRecap,
  csvCell: () => csvCell,
  cursorDate: () => cursorDate,
  dedupeKey: () => dedupeKey,
  describeRobMedia: () => describeRobMedia,
  discoverAndVerify: () => discoverAndVerify,
  edgarDeregistrations: () => edgarDeregistrations,
  emailFormatOk: () => emailFormatOk,
  emailMatchesName: () => emailMatchesName,
  errorCode: () => errorCode,
  etParts: () => etParts,
  etToIso: () => etToIso,
  etWeekRange: () => etWeekRange,
  europePmcWindow: () => europePmcWindow,
  europepmc: () => europepmc,
  filterBySource: () => filterBySource,
  filterProspects: () => filterProspects,
  filterProspectsByProgram: () => filterProspectsByProgram,
  formatRobReferralsSection: () => formatRobReferralsSection,
  greetingFor: () => greetingFor,
  inspectRobMedia: () => inspectRobMedia,
  isPublicSourceUrl: () => isPublicSourceUrl,
  isReady: () => isReady,
  isRobBufferNetwork: () => isRobBufferNetwork,
  isRobCheckedNetwork: () => isRobCheckedNetwork,
  isRobNativeNetwork: () => isRobNativeNetwork,
  isRobProgramId: () => isRobProgramId,
  isRobReferralChannel: () => isRobReferralChannel,
  isRobSignatureLine: () => isRobSignatureLine,
  isRobUgcAsset: () => isRobUgcAsset,
  isRobUgcInviteUrl: () => isRobUgcInviteUrl,
  isSuppressed: () => isSuppressed,
  isTitleCase: () => isTitleCase,
  kitSections: () => kitSections,
  mapDecisionMaker: () => mapDecisionMaker,
  mapUnsplashResults: () => mapUnsplashResults,
  mergeSourceTags: () => mergeSourceTags,
  missingEnvReason: () => missingEnvReason,
  mp4Info: () => mp4Info,
  normalizeEmail: () => normalizeEmail,
  openCorporates: () => openCorporates,
  openalex: () => openalex,
  orcid: () => orcid,
  orcidContact: () => orcidContact,
  orcidIdOf: () => orcidIdOf,
  orcidPerson: () => orcidPerson,
  orcidRecordUrl: () => orcidRecordUrl,
  organizationFromAffiliation: () => organizationFromAffiliation,
  pageFor: () => pageFor,
  parseCompanyPosts: () => parseCompanyPosts,
  parseContactsCsv: () => parseContactsCsv,
  parseCsv: () => parseCsv,
  parseRobKit: () => parseRobKit,
  parseRobMediaName: () => parseRobMediaName,
  partnerDisclosed: () => partnerDisclosed,
  payoutLeaks: () => payoutLeaks,
  persistVerifyResults: () => persistVerifyResults,
  pickedPhoto: () => pickedPhoto,
  planRobFillSlots: () => planRobFillSlots,
  planSources: () => planSources,
  poolCounts: () => poolCounts,
  poolCsvFiles: () => poolCsvFiles,
  poolNotReadyCounts: () => poolNotReadyCounts,
  poolReadiness: () => poolReadiness,
  profilePageEmail: () => profilePageEmail,
  programAssetUrl: () => programAssetUrl,
  programCopyProblems: () => programCopyProblems,
  programForProspect: () => programForProspect,
  programGoUrl: () => programGoUrl,
  programLink: () => programLink,
  programSequenceProblems: () => programSequenceProblems,
  prospectCsvRow: () => prospectCsvRow,
  prospectStatusFor: () => prospectStatusFor,
  publicDirectories: () => publicDirectories,
  publishApprovedRobPost: () => publishApprovedRobPost,
  pubmedUrl: () => pubmedUrl,
  rankExperts: () => rankExperts,
  rcgFirstPersonFix: () => rcgFirstPersonFix,
  rcgReturnUrl: () => rcgReturnUrl,
  rcgSocialVoiceProblems: () => rcgSocialVoiceProblems,
  rcgVoiceGate: () => rcgVoiceGate,
  readContentSource: () => readContentSource,
  readEnvAny: () => readEnvAny,
  readImageCredit: () => readImageCredit,
  referralCopyProblems: () => referralCopyProblems,
  referralCopyRules: () => referralCopyRules,
  referralDisclosed: () => referralDisclosed,
  referralDraftCaption: () => referralDraftCaption,
  referralLink: () => referralLink,
  referralVideoQuietHours: () => referralVideoQuietHours,
  renderProgramSequence: () => renderProgramSequence,
  resolveSourceTag: () => resolveSourceTag,
  robAppCredentials: () => robAppCredentials,
  robAttachedMediaProblem: () => robAttachedMediaProblem,
  robBufferChannelNames: () => robBufferChannelNames,
  robBufferConnectPrompt: () => robBufferConnectPrompt,
  robBufferHandle: () => robBufferHandle,
  robCallbackUri: () => robCallbackUri,
  robCapState: () => robCapState,
  robCapWarning: () => robCapWarning,
  robConformTarget: () => robConformTarget,
  robConnectConfigProblem: () => robConnectConfigProblem,
  robConnectEnvReport: () => robConnectEnvReport,
  robConnectHostAllowed: () => robConnectHostAllowed,
  robConnectStartUrl: () => robConnectStartUrl,
  robCoverProblem: () => robCoverProblem,
  robDeskUrl: () => robDeskUrl,
  robEnvState: () => robEnvState,
  robFill: () => robFill,
  robFillBlockedInput: () => robFillBlockedInput,
  robFillCaption: () => robFillCaption,
  robFillDeskInputs: () => robFillDeskInputs,
  robFillMediaHowToPass: () => robFillMediaHowToPass,
  robFillMediaProblem: () => robFillMediaProblem,
  robFillObjectId: () => robFillObjectId,
  robFillWindowRows: () => robFillWindowRows,
  robFormatProblem: () => robFormatProblem,
  robFormatsFor: () => robFormatsFor,
  robImageSpec: () => robImageSpec,
  robLateBy: () => robLateBy,
  robLinkedInScopes: () => robLinkedInScopes,
  robLongYoutubeCopy: () => robLongYoutubeCopy,
  robMediaLabel: () => robMediaLabel,
  robMediaName: () => robMediaName,
  robMediaNameFromUrl: () => robMediaNameFromUrl,
  robMediaProblem: () => robMediaProblem,
  robNativePost: () => robNativePost,
  robPoolContactsDeskInput: () => robPoolContactsDeskInput,
  robPostSource: () => robPostSource,
  robProgram: () => robProgram,
  robProgramStats: () => robProgramStats,
  robPublishNowCheck: () => robPublishNowCheck,
  robQueueState: () => robQueueState,
  robReferralAccountRows: () => robReferralAccountRows,
  robReferralSendsAuthorized: () => robReferralSendsAuthorized,
  robReferralsCancelInput: () => robReferralsCancelInput,
  robReferralsDeskInput: () => robReferralsDeskInput,
  robReferralsWarmupDay: () => robReferralsWarmupDay,
  robRepublishWhy: () => robRepublishWhy,
  robRowIsVideo: () => robRowIsVideo,
  robSafeReturn: () => robSafeReturn,
  robSendCapReason: () => robSendCapReason,
  robSourceCopyProblems: () => robSourceCopyProblems,
  robStateSecret: () => robStateSecret,
  robYouTubeScopes: () => robYouTubeScopes,
  robYoutubeTitle: () => robYoutubeTitle,
  rotate: () => rotate,
  runCompanyImporters: () => runCompanyImporters,
  runCursor: () => runCursor,
  runExpertImporters: () => runExpertImporters,
  samApiKey: () => samApiKey,
  samFederal: () => samFederal,
  samGov: () => samGov,
  signRobConnectState: () => signRobConnectState,
  sourceHasBand: () => sourceHasBand,
  sourcingResultLine: () => sourcingResultLine,
  statusCounts: () => statusCounts,
  str: () => str,
  subjectIsAllowed: () => subjectIsAllowed,
  toCsv: () => toCsv,
  toDiscoveryRows: () => toDiscoveryRows,
  toPoolInput: () => toPoolInput,
  ugcAssetForUrl: () => ugcAssetForUrl,
  ugcDisclosed: () => ugcDisclosed,
  unsplashCropUrl: () => import_social4.unsplashCropUrl,
  unsplashErrorMessage: () => import_social4.unsplashErrorMessage,
  unsplashPhotoUrl: () => import_social4.unsplashPhotoUrl,
  unsplashSearchUrl: () => import_social4.unsplashSearchUrl,
  unsplashUtm: () => unsplashUtm,
  validateContact: () => validateContact,
  validateJobLink: () => validateJobLink,
  verifyProgramFor: () => verifyProgramFor,
  weeklyCapBlock: () => weeklyCapBlock,
  withPhotoCredit: () => withPhotoCredit,
  withReferralDisclosure: () => withReferralDisclosure,
  withRobSignature: () => withRobSignature,
  wrappedPage: () => wrappedPage,
  writeContact: () => writeContact
});
module.exports = __toCommonJS(src_exports);

// src/rob-referrals.ts
var ROB_REFERRALS_WORKSPACE = "rob-referrals";
var ROB_REFERRALS_LABEL = "RCG";
var ROB_REFERRALS_DISCLOSURE = "I'm an independent micro1/Mercor referral partner and may earn a referral bonus.";
var ROB_REFERRALS_MAILBOX = "rob@robertcgregory.com";
var ROB_REFERRALS_VOICE_NAME = "Rob-HSKRG";
var ROB_REFERRALS_VOICE_ID = "FuTer9FwKXtQWNVaEkED";
var ROB_REFERRALS_LINKEDIN_DISCLOSURE_RE = /I share this through a referral link and may earn a referral bonus/i;
function partnerDisclosed(text) {
  return text.includes(ROB_REFERRALS_DISCLOSURE) || ROB_REFERRALS_LINKEDIN_DISCLOSURE_RE.test(text);
}
function ugcDisclosed(text) {
  return ROB_REFERRALS_UGC_DISCLOSURE_RE.test(text) || ROB_REFERRALS_UGC_DISCLOSURE_SHORT_RE.test(text);
}
var ROB_REFERRALS_UGC_DISCLOSURE = "Disclosure: These are referral links. If you join through them, I may earn a bonus.";
var ROB_REFERRALS_UGC_DISCLOSURE_RE = /Disclosure:\s+These are referral links\.\s+If you join through them,\s+I may earn a bonus\./i;
var ROB_REFERRALS_UGC_DISCLOSURE_SHORT = "Disclosure: referral links, I may earn a bonus if you join.";
var ROB_REFERRALS_UGC_DISCLOSURE_SHORT_RE = /Disclosure:\s+referral links,\s+I may earn a bonus if you join\./i;
var ROB_REFERRALS_PROGRAM_DISCLOSURE = "Disclosure: this is my referral link, and I may earn a referral bonus if you join through it.";
var ROB_REFERRALS_PROGRAM_DISCLOSURE_RE = /Disclosure:\s+this is my referral link,\s+and I may earn a referral bonus if you join through it\./i;
function referralDisclosed(text) {
  return text.includes(ROB_REFERRALS_DISCLOSURE) || ROB_REFERRALS_PROGRAM_DISCLOSURE_RE.test(text) || ROB_REFERRALS_LINKEDIN_DISCLOSURE_RE.test(text) || ROB_REFERRALS_UGC_DISCLOSURE_RE.test(text) || ROB_REFERRALS_UGC_DISCLOSURE_SHORT_RE.test(text);
}
var ROB_REFERRALS_OWNER = {
  name: "Rob Gregory",
  brand: "robertcgregory.com",
  url: "https://robertcgregory.com",
  crest: "RG",
  colors: { navy: "#1A2744", cream: "#F7F4EE", gold: "#B8956A" }
};
var ROB_REFERRALS_WRITER_RULES = [
  "Every post carries a referral disclosure. micro1/Mercor posts carry the independent referral partner line.",
  "Never name a bonus amount. No income claims.",
  "No em dashes or en dashes.",
  "Headlines and overlay text use Title Case.",
  `Narration voice ${ROB_REFERRALS_VOICE_NAME} (${ROB_REFERRALS_VOICE_ID}).`,
  "Video ends on the RG crest end card.",
  "No burned-in captions. Captions ride in the post, not the video.",
  "LinkedIn: 350 to 500 word narrative, hook under 120 characters."
];
var ROB_REFERRALS_APPROVER = "grok-bot";
var ROB_REFERRALS_WARMUP_DAYS = 14;
var ROB_REFERRALS_WARMUP_DAILY_CAP = 5;
function robReferralsWarmupDay(now = /* @__PURE__ */ new Date(), env = process.env) {
  const raw = String(env.ROB_REFERRALS_WARMUP_START || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
  const start = Date.parse(`${raw}T00:00:00-05:00`);
  if (!Number.isFinite(start)) return null;
  return Math.floor((now.getTime() - start) / 864e5);
}
function withReferralDisclosure(text) {
  const body = String(text || "").trimEnd();
  if (!body) return body;
  return referralDisclosed(body) ? body : `${body}

${ROB_REFERRALS_DISCLOSURE}`;
}
function referralDraftCaption(text, opts) {
  const raw = String(text || "");
  if (!raw.trim()) return "";
  if (opts.keepCaption || isRobUgcAsset(opts.asset || "")) return raw;
  return withReferralDisclosure(raw);
}
var REFERRAL_CODE = "8ef87e30-6cbf-4df5-ad94-b5a63b84d097";
var ROB_REFERRAL_ASSETS = {
  "micro1-role": {
    label: "micro1 role",
    url: `https://jobs.micro1.ai/post/{id}?referralCode=${REFERRAL_CODE}`
  },
  "micro1-jobs": {
    label: "micro1 jobs",
    url: `https://refer.micro1.ai/referral/jobs?referralCode=${REFERRAL_CODE}`
  },
  "micro1-company": {
    label: "micro1 company",
    url: `https://company.micro1.ai/register/?referralCode=${REFERRAL_CODE}`
  },
  "micro1-affiliate": {
    label: "micro1 sub-affiliate invite",
    url: `https://refer.micro1.ai/register/?affiliateCode=${REFERRAL_CODE}`
  },
  mercor: {
    label: "Mercor",
    url: "https://t.mercor.com/29trS"
  },
  "sideshift-creator": {
    label: "SideShift creator invite",
    url: "https://app.sideshift.app/r/ROBERTGREGORYLLTYE5"
  },
  "launchpoint-creator-ios": {
    label: "Launchpoint creator invite (iOS)",
    url: "https://launchpoint.sh/ios?code=ROBERTB7AQ23"
  }
};
var ROB_UGC_ASSETS = /* @__PURE__ */ new Set(["sideshift-creator", "launchpoint-creator-ios"]);
function isRobUgcAsset(asset) {
  return ROB_UGC_ASSETS.has(asset);
}
var ROB_REFERRAL_CHANNELS = [
  { key: "linkedin", label: "LinkedIn (personal)", weeklyCap: 3, shortsCap: null, longCap: null, onAccounts: true },
  // PLAT-559 (Rob 11/28): Facebook 3 image+text plus 1 video a week; Instagram 3 image+text plus
  // 2 Reels. shortsCap is the video share inside the weekly total. Both send through RCG's Buffer.
  { key: "facebook", label: "Facebook", weeklyCap: 4, shortsCap: 1, longCap: null, onAccounts: true },
  { key: "instagram", label: "Instagram", weeklyCap: 5, shortsCap: 2, longCap: null, onAccounts: true },
  { key: "tiktok", label: "TikTok", weeklyCap: 3, shortsCap: null, longCap: null, onAccounts: true },
  { key: "youtube", label: "YouTube (Rob Gregory)", weeklyCap: 4, shortsCap: 3, longCap: 1, onAccounts: true }
];
var ROB_BUFFER_OWNER = "rcg";
var ROB_REFERRAL_CONNECT = {
  tiktok: { via: "buffer", handle: "" },
  youtube: { via: "native", handle: "Rob Gregory" },
  linkedin: { via: "native", handle: "Personal profile" },
  facebook: { via: "buffer", handle: "" },
  instagram: { via: "buffer", handle: "" }
};
var ROB_BUFFER_NOT_MAPPED = "not mapped yet (Refresh RCG Buffer map)";
function robBufferChannelNames(channels) {
  const out = {};
  if (!Array.isArray(channels)) return out;
  for (const raw of channels) {
    if (!raw || typeof raw !== "object") continue;
    const c = raw;
    if (c.workspaceId !== "rob-referrals" || typeof c.channel !== "string" || !isRobBufferNetwork(c.channel)) continue;
    if (typeof c.bufferChannelId !== "string" || !c.bufferChannelId.trim()) continue;
    const name = typeof c.name === "string" ? c.name.trim() : "";
    if (name) out[c.channel] = name;
  }
  return out;
}
function robBufferHandle(name) {
  return name?.trim() || ROB_BUFFER_NOT_MAPPED;
}
var ROB_BUFFER_NETWORKS = ["tiktok", "facebook", "instagram"];
function isRobBufferNetwork(network) {
  return ROB_BUFFER_NETWORKS.includes(network);
}
var BUFFER_LABEL = { tiktok: "TikTok", facebook: "Facebook", instagram: "Instagram" };
function robBufferConnectPrompt(network) {
  const label = BUFFER_LABEL[network] || network;
  return `${label} is not linked on my RCG Buffer login yet. Connect it in Buffer (RCG login), then use Refresh RCG Buffer map. Nothing is posted by hand.`;
}
var ROB_META_ACCOUNT = "rob-referrals";
var ROB_REFERRAL_ACCOUNT_ORDER = ["youtube", "linkedin", "facebook", "instagram", "tiktok"];
function robReferralAccountRows(connect) {
  const byKey = new Map((connect || []).filter((row) => row.key).map((row) => [row.key, row]));
  return ROB_REFERRAL_ACCOUNT_ORDER.map((key) => {
    const base = ROB_REFERRAL_CONNECT[key];
    const channel = ROB_REFERRAL_CHANNELS.find((c) => c.key === key);
    const live = byKey.get(key) || {};
    const via = live.via || base.via;
    const connected = Boolean(live.connected);
    const flagOn = Boolean(live.flagOn);
    const fallbackNote = via === "buffer" ? connected ? "Sending through the RCG Buffer login." : robBufferConnectPrompt(key) : live.note || (connected ? "Approved posts publish here at their scheduled time." : "Not connected. Posts stay drafts.");
    const pending = Array.isArray(live.pending) ? live.pending : void 0;
    return {
      key,
      label: live.label || channel?.label || key,
      via,
      handle: live.handle || base.handle || (via === "buffer" ? ROB_BUFFER_NOT_MAPPED : ""),
      connected,
      flagOn,
      note: live.note || fallbackNote,
      action: via === "buffer" ? "buffer" : "connect",
      pending,
      ...typeof live.lastOkText === "string" ? { lastErrorText: live.lastErrorText ?? null, lastOkText: live.lastOkText, lastErrorCurrent: Boolean(live.lastErrorCurrent) } : {}
    };
  });
}
var CHANNEL_KEYS = new Set(ROB_REFERRAL_CHANNELS.map((c) => c.key));
var ROB_REFERRAL_FORMATS = {
  linkedin: ["image"],
  // PLAT-559: Facebook takes an image post or a video (sent to Buffer as a Reel).
  facebook: ["image", "short"],
  instagram: ["image", "short"],
  youtube: ["short", "long"],
  tiktok: ["short"]
};
function robFormatsFor(network) {
  return ROB_REFERRAL_FORMATS[network] || ["image"];
}
function robFormatProblem(network, format) {
  if (format !== "image" && format !== "short" && format !== "long") return "Format is image, short, or long.";
  if (robFormatsFor(network).includes(format)) return null;
  if (network === "linkedin") return "LinkedIn posts here are a text + image post (feed). Set the format to Image.";
  if (network === "facebook") return "Facebook posts here are an image or a video (Short).";
  if (network === "youtube") return "YouTube posts are Shorts or one long video.";
  if (network === "instagram") return "Instagram posts here are an image or a Reel (Short).";
  if (network === "tiktok") return "TikTok posts here are Shorts (one MP4 video).";
  return "That format is not available on this channel.";
}
function isRobReferralChannel(raw) {
  return CHANNEL_KEYS.has(raw);
}
function robReferralSendsAuthorized() {
  return process.env.ROB_REFERRALS_SENDS_AUTHORIZED === "yes";
}
function referralVideoQuietHours(now = /* @__PURE__ */ new Date()) {
  const hour = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "numeric",
      hourCycle: "h23"
    }).format(now)
  );
  return hour >= 23 || hour < 3;
}
var UGC_BRAND_RE = /\b(sideshift|launchpoint)\b/i;
function referralCopyProblems(text, opts = {}) {
  const problems = [];
  if (!referralDisclosed(text)) {
    problems.push(
      opts.ugc || UGC_BRAND_RE.test(text) ? `Add a referral disclosure, for example: ${ROB_REFERRALS_UGC_DISCLOSURE}` : "Add the independent referral partner disclosure."
    );
  }
  return [...problems, ...referralCopyRules(text)];
}
function referralCopyRules(text) {
  const problems = [];
  if (/[—–]/.test(text)) problems.push("Remove em dashes and en dashes.");
  if (/\b(guaranteed income|earn \$\d|six figures|get hired|job offer|we are micro1|I'm micro1|I am micro1)\b/i.test(text)) {
    problems.push("No income promises, job promises, or posing as micro1.");
  }
  if (/(bonus|referral (fee|reward|payout))[^.\n]{0,40}\$\s?\d|\$\s?\d[\d,.]*[^.\n]{0,40}(bonus|referral (fee|reward|payout))/i.test(text)) {
    problems.push("Never name a bonus amount.");
  }
  if (/\b(make|making|earn|earning)\s+(up to\s+)?\$\s?\d|passive income|replace your (salary|income)/i.test(text)) {
    problems.push("No income claims.");
  }
  return problems;
}
var TITLE_MINOR = /* @__PURE__ */ new Set(["a", "an", "the", "and", "but", "or", "nor", "for", "of", "in", "on", "at", "to", "by", "as"]);
function isTitleCase(text) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return false;
  return words.every((w, i) => {
    const bare = w.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, "");
    if (!bare) return true;
    if (TITLE_MINOR.has(bare.toLowerCase()) && i > 0 && i < words.length - 1) return bare === bare.toLowerCase();
    return /^[A-Z0-9]/.test(bare);
  });
}
function subjectIsAllowed(subject) {
  const s = subject.trim();
  if (!s) return false;
  if (s === s.toLowerCase()) return false;
  return /^[A-Z0-9]/.test(s);
}
function referralLink(opts) {
  const spec = ROB_REFERRAL_ASSETS[opts.asset];
  let raw = spec.url;
  if (isRobUgcAsset(opts.asset)) return raw;
  if (opts.asset === "micro1-role") {
    const id = String(opts.roleId || "").trim();
    if (!/^[A-Za-z0-9_-]{1,80}$/.test(id)) throw new Error("Role id is required for a micro1 role link.");
    raw = raw.replace("{id}", id);
  }
  const url = new URL(raw);
  const medium = opts.channel === "email" ? "email" : "social";
  url.searchParams.set("utm_source", opts.channel);
  url.searchParams.set("utm_medium", medium);
  url.searchParams.set("utm_campaign", ROB_REFERRALS_WORKSPACE);
  url.searchParams.set("utm_content", opts.asset);
  return url.toString();
}
function weeklyCapBlock(opts) {
  const rule = ROB_REFERRAL_CHANNELS.find((c) => c.key === opts.network);
  if (!rule) return "That channel is not on RCG.";
  const same = opts.existing.filter((p) => p.network === opts.network);
  if (same.length >= rule.weeklyCap) {
    return `${rule.label} is at its weekly cap of ${rule.weeklyCap}. Image and video count together.`;
  }
  if (opts.network === "youtube" && opts.format === "short") {
    const shorts = same.filter((p) => p.format === "short").length;
    if (shorts >= (rule.shortsCap ?? 0)) return "YouTube is at its 3 Shorts cap for the week.";
  }
  if ((opts.network === "facebook" || opts.network === "instagram") && opts.format === "short") {
    const videos = same.filter((p) => p.format === "short").length;
    if (videos >= (rule.shortsCap ?? 0)) {
      return opts.network === "facebook" ? "Facebook already has its 1 video this week." : "Instagram is at its 2 Reels cap for the week.";
    }
  }
  if (opts.network === "youtube" && opts.format === "long") {
    const longs = same.filter((p) => p.format === "long").length;
    if (longs >= (rule.longCap ?? 0)) return "YouTube already has its 1 long video this week.";
  }
  return null;
}
function coldEmailDecision(input) {
  if (!input.authorized) return { ok: false, reason: "Sends stay drafts until Rob authorizes them." };
  if (input.suppressed) return { ok: false, reason: "This address is suppressed (opt-out, reply, or bounce)." };
  if (input.deducedAddress || input.emailVerificationStatus === "deduced") {
    return { ok: false, reason: "Never send to a deduced or guessed address." };
  }
  if (input.emailVerificationStatus !== "verified") {
    return { ok: false, reason: "Email is not verified. Sends stay blocked until status is verified." };
  }
  if (input.replied) return { ok: false, reason: "Never email someone who already replied." };
  if (input.optedOut) return { ok: false, reason: "This person opted out." };
  const country = input.country.trim().toUpperCase();
  if (country === "DE" || country === "NL") {
    return { ok: false, reason: "Never email Germany or the Netherlands cold." };
  }
  if (country === "IN" && input.scrapedAddress) {
    return { ok: false, reason: "India: do not email a scraped address." };
  }
  const copy = referralCopyProblems(`${input.subject}
${input.body}`);
  if (copy.length) return { ok: false, reason: copy[0] };
  if (!subjectIsAllowed(input.subject)) return { ok: false, reason: "Subject cannot be all lowercase." };
  if (!input.postalAddress.trim()) return { ok: false, reason: "Postal address is not on file." };
  const body = input.body.toLowerCase();
  if (!body.includes("unsubscribe")) return { ok: false, reason: "Footer needs an unsubscribe line." };
  if (!body.includes(input.postalAddress.trim().toLowerCase())) {
    return { ok: false, reason: "Footer needs the postal address." };
  }
  if (country === "CA" || country === "AU") {
    if (!input.conspicuousPublicationSource?.trim()) {
      return { ok: false, reason: "Canada and Australia need a logged conspicuous-publication source." };
    }
  } else if (country === "GB") {
    if (input.soleTrader) return { ok: false, reason: "UK cold email is companies only, not sole traders." };
  } else if (country === "FR") {
    if (!input.b2bWorkRelated) return { ok: false, reason: "France cold email is B2B and work-related only." };
  } else if (country === "SG") {
    if (input.bulk && !/\bADV\b/.test(input.subject)) {
      return { ok: false, reason: "Singapore bulk mail needs ADV in the subject." };
    }
  } else if (country !== "US" && country !== "IE" && country !== "IN") {
    return { ok: false, reason: "That country is outside the RCG send list." };
  }
  if (input.warmupDay == null) {
    return { ok: false, reason: "Mailbox warmup has not started. SPF, DKIM, and DMARC are not confirmed." };
  }
  if (input.warmupDay >= 0 && input.warmupDay < ROB_REFERRALS_WARMUP_DAYS) {
    if (input.sendsToday >= ROB_REFERRALS_WARMUP_DAILY_CAP) {
      return { ok: false, reason: "Warmup cap is 5 sends a day for the first 14 days." };
    }
  }
  return { ok: true };
}
function formatRobReferralsSection(input) {
  const n = (v) => v == null ? "n/a" : String(v);
  const clickLines = input.clicks.length ? input.clicks.map((c) => `- ${c.asset} via ${c.channel}: ${c.n}`) : ["- No tracked clicks"];
  return [
    `## ${ROB_REFERRALS_LABEL}`,
    "This workspace is HSKRG Staff only. It is not a brand mailbox or brand social account.",
    `- Posts published: ${n(input.postsPublished)}`,
    "- Clicks per link:",
    ...clickLines,
    `- Outbound sent: ${n(input.sent)}`,
    `- Replies: ${n(input.replies)}`,
    `- Bounces: ${n(input.bounces)}`,
    `- Opt-outs: ${n(input.optOuts)}`
  ].join("\n");
}

// src/rob-schedule.ts
var ET = "America/New_York";
function etParts(instant) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: ET,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(instant);
  const get = (type) => parts.find((p) => p.type === type)?.value || "";
  return { date: `${get("year")}-${get("month")}-${get("day")}`, time: `${get("hour")}:${get("minute")}` };
}
function etToIso(date, time) {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date || ""));
  const t = /^(\d{2}):(\d{2})$/.exec(String(time || ""));
  if (!d || !t) return null;
  const wall = Date.UTC(Number(d[1]), Number(d[2]) - 1, Number(d[3]), Number(t[1]), Number(t[2]));
  for (const offsetHours of [4, 5]) {
    const candidate = new Date(wall + offsetHours * 36e5);
    const back = etParts(candidate);
    if (back.date === date && back.time === time) return candidate.toISOString();
  }
  return null;
}
function etWeekRange(iso) {
  const { date } = etParts(new Date(iso));
  const day = /* @__PURE__ */ new Date(`${date}T00:00:00Z`);
  const monday = new Date(day.getTime() - (day.getUTCDay() + 6) % 7 * 864e5);
  const ymd = (d) => d.toISOString().slice(0, 10);
  return {
    start: etToIso(ymd(monday), "00:00"),
    end: etToIso(ymd(new Date(monday.getTime() + 7 * 864e5)), "00:00")
  };
}
function checkRobSchedule(opts) {
  const scheduledAt = etToIso(opts.date, opts.time);
  if (!scheduledAt) return { ok: false, error: "Pick a date and a time in Eastern time." };
  if (Date.parse(scheduledAt) <= (opts.now ?? /* @__PURE__ */ new Date()).getTime()) {
    return { ok: false, error: "Pick a time in the future (Eastern time)." };
  }
  if (opts.format !== "image" && referralVideoQuietHours(new Date(scheduledAt))) {
    return { ok: false, error: "RCG video does not run from 11 PM to 3 AM Eastern. Pick another time." };
  }
  return { ok: true, scheduledAt };
}

// src/rob-caps.ts
var import_social = require("@hskrg/social");
function countsAsPublished(p) {
  if (p.status !== "published") return false;
  if (p.verifyState === "no_link" || p.verifyState === "not_found") return false;
  if (p.verifyState === "verified" || p.verifyState === "mismatch") return true;
  if (p.externalUrl) return true;
  const id = p.externalId ?? "";
  if (p.externalId === void 0) return true;
  return Boolean(id) && !id.startsWith("buffer:");
}
var within = (iso, range) => {
  if (!iso) return false;
  const t = Date.parse(iso);
  return t >= Date.parse(range.start) && t < Date.parse(range.end);
};
function robCapState(opts) {
  const rule = ROB_REFERRAL_CHANNELS.find((c) => c.key === opts.network);
  if (!rule) return null;
  const range = etWeekRange(opts.at);
  const same = opts.posts.filter((p) => p.network === opts.network && !(opts.excludeId && p.id === opts.excludeId));
  const published = same.filter((p) => countsAsPublished(p) && within(p.publishedAt, range));
  const scheduled = same.filter(
    (p) => (p.status === "scheduled" || p.status === "publishing") && within(p.scheduledAt, range)
  );
  let cap = rule.weeklyCap;
  let pub = published.length;
  let sch = scheduled.length;
  let label = rule.label;
  if (opts.network === "youtube" && (opts.format === "short" || opts.format === "long")) {
    const sub = opts.format === "short" ? rule.shortsCap ?? rule.weeklyCap : rule.longCap ?? rule.weeklyCap;
    const subPub = published.filter((p) => p.format === opts.format).length;
    const subSch = scheduled.filter((p) => p.format === opts.format).length;
    if (sub - subPub < cap - pub) {
      cap = sub;
      pub = subPub;
      sch = subSch;
      label = opts.format === "short" ? "YouTube Shorts" : "YouTube long video";
    }
  }
  if ((opts.network === "facebook" || opts.network === "instagram") && opts.format === "short" && rule.shortsCap != null) {
    const subPub = published.filter((p) => p.format === "short").length;
    const subSch = scheduled.filter((p) => p.format === "short").length;
    if (rule.shortsCap - subPub < cap - pub) {
      cap = rule.shortsCap;
      pub = subPub;
      sch = subSch;
      label = opts.network === "facebook" ? "Facebook video" : "Instagram Reels";
    }
  }
  return {
    label,
    cap,
    published: pub,
    scheduled: sch,
    atCap: pub >= cap,
    overWithScheduled: pub + sch + 1 > cap,
    summary: `${label}: ${pub} published, ${sch} scheduled this week, cap ${cap}`
  };
}
function robCapWarning(state) {
  if (!state || !state.overWithScheduled) return null;
  return `${state.summary}. This post would go past the cap. It only sends if the cap has room at send time, or with Override cap.`;
}
function robSendCapReason(state, override) {
  if (!state || !state.atCap || override) return null;
  return `Weekly cap reached (${state.published} published). ${state.summary}.`;
}
var ROB_OVERRIDE_NOTE_MIN = 10;
function robRepublishWhy(p, now = /* @__PURE__ */ new Date()) {
  if (p.status === "failed") return "failed";
  if (p.status === "scheduled" && Date.parse(p.scheduledAt) <= now.getTime()) return "overdue";
  if (p.status !== "published") return null;
  if (p.verifyState === "no_link" || p.verifyState === "not_found") return "not_live";
  if (p.verifyState === "verified" || p.verifyState === "mismatch") return null;
  const id = p.externalId ?? "";
  if (p.externalId !== void 0 && (!id || id === "manual") && !p.externalUrl) return "no_link";
  return null;
}
function robPublishNowCheck(opts) {
  const now = opts.now ?? /* @__PURE__ */ new Date();
  const p = opts.post;
  const why = robRepublishWhy(p, now);
  if (!why) {
    return { ok: false, error: "Republish now is for a post that did not publish: failed, overdue, published with no link, or not live on the platform." };
  }
  if ((why === "failed" || why === "overdue") && (p.externalId !== void 0 || p.externalUrl !== void 0)) {
    const dup = (0, import_social.republishNoDuplicateRefusal)(
      (0, import_social.republishDuplicateGuard)({ networks: [p.network], externalPostIds: { [p.network]: p.externalId ?? "" }, liveLinks: { [p.network]: p.externalUrl ?? "" } })
    );
    if (dup) return { ok: false, error: dup };
  }
  if (!opts.reason.trim()) return { ok: false, error: "Add a reason for publishing now." };
  if (!p.approvedBy) return { ok: false, error: "Approve this post first (with a review note), then publish it." };
  if (p.format !== "image" && referralVideoQuietHours(now)) {
    return { ok: false, error: "RCG video does not run from 11 PM to 3 AM Eastern. Try again after 3 AM." };
  }
  const note = (opts.overrideNote || "").trim();
  if (opts.overrideNote !== void 0 && note.length < ROB_OVERRIDE_NOTE_MIN) {
    return { ok: false, error: `Override cap needs a note of at least ${ROB_OVERRIDE_NOTE_MIN} characters.` };
  }
  const override = note.length >= ROB_OVERRIDE_NOTE_MIN;
  const capped = robSendCapReason(opts.capState, override);
  if (capped) return { ok: false, error: `${capped} Use Override cap with a note to send it anyway.`, capReached: true };
  return why === "no_link" || why === "not_live" ? { ok: true, override, rollbackFirst: true } : { ok: true, override };
}
function robQueueState(p, now = /* @__PURE__ */ new Date()) {
  if (p.status === "scheduled" && Date.parse(p.scheduledAt) <= now.getTime()) return "overdue";
  return p.status || "held";
}
function robLateBy(scheduledAt, now = /* @__PURE__ */ new Date()) {
  const mins = Math.max(0, Math.round((now.getTime() - Date.parse(scheduledAt)) / 6e4));
  if (mins < 60) return `${mins}m late`;
  const h = Math.floor(mins / 60);
  if (h < 48) return `${h}h ${mins % 60}m late`;
  return `${Math.floor(h / 24)}d late`;
}

// src/rob-content-source.ts
var ROB_CONTENT_SOURCES = ["referral", "ugc"];
var ROB_SOURCE_LABEL = { referral: "Referral", ugc: "UGC" };
function readContentSource(raw) {
  const v = String(raw ?? "").trim().toLowerCase();
  if (v === "referral" || v === "referrals") return "referral";
  if (v === "ugc") return "ugc";
  return null;
}
var UGC_INVITE_URLS = new Set(
  Object.entries(ROB_REFERRAL_ASSETS).filter(([id]) => isRobUgcAsset(id)).map(([, spec]) => spec.url)
);
function isRobUgcInviteUrl(url) {
  return UGC_INVITE_URLS.has(String(url || ""));
}
function ugcAssetForUrl(url) {
  return Object.entries(ROB_REFERRAL_ASSETS).find(([id, spec]) => isRobUgcAsset(id) && spec.url === url)?.[0];
}
function robPostSource(p) {
  const stored = readContentSource(p.contentSource);
  if (stored) return stored;
  if (isRobUgcInviteUrl(p.linkUrl || "")) return "ugc";
  if ((p.sourceRef || "").startsWith("fill-ugc-")) return "ugc";
  return "referral";
}
function filterBySource(posts, filter) {
  if (filter === "all") return [...posts];
  return posts.filter((p) => robPostSource(p) === filter);
}
function captionLinks(text) {
  return text.match(/https?:\/\/[^\s)]+/gi) || [];
}
function robSourceCopyProblems(text, opts) {
  const linkUrl = String(opts.linkUrl || "");
  if (opts.source === "referral") {
    const ugcLink = isRobUgcInviteUrl(linkUrl);
    const problems2 = referralCopyProblems(text, { ugc: ugcLink });
    const partnerLink = /micro1\.ai|mercor\.com/i.test(linkUrl) || /https?:\/\/[^\s]*(micro1\.ai|mercor\.com)/i.test(text);
    if (partnerLink && !partnerDisclosed(text) && ugcDisclosed(text)) {
      problems2.unshift(`A micro1 or Mercor post carries the partner line, not the UGC disclosure: ${ROB_REFERRALS_DISCLOSURE}`);
    }
    return problems2;
  }
  const problems = [];
  const links = captionLinks(text);
  const hasLink = Boolean(linkUrl) || links.length > 0;
  if (linkUrl && !isRobUgcInviteUrl(linkUrl)) {
    problems.push("UGC posts link only to the saved SideShift or Launchpoint invite.");
  }
  const foreign = links.filter((l) => !isRobUgcInviteUrl(l.replace(/[.,;:!?]+$/, "")));
  if (foreign.some((l) => /micro1\.ai|mercor\.com/i.test(l))) {
    problems.push("Do not add a micro1 or Mercor link to a UGC post.");
  } else if (foreign.some((l) => /sideshift\.app|launchpoint\.sh/i.test(l))) {
    problems.push("Use the SideShift or Launchpoint invite exactly as stored, with no changes or tracking.");
  }
  if (partnerDisclosed(text)) problems.push("Never use the micro1/Mercor disclosure on a UGC post.");
  if (hasLink) {
    if (!ugcDisclosed(text)) problems.push(`Add the UGC disclosure, for example: ${ROB_REFERRALS_UGC_DISCLOSURE}`);
  } else if (referralDisclosed(text)) {
    problems.push("No referral disclosure on a UGC post without a link. Remove it, or add the invite link.");
  }
  return [...problems, ...referralCopyRules(text)];
}

// src/rob-media-limits.ts
var ROB_MEDIA_PATH = "/api/rob-media/";
var ROB_MEDIA_PART_BYTES = 35e5;
var ROB_MEDIA_MAX_VIDEO_BYTES = 2e8;
var ROB_MEDIA_MAX_IMAGE_BYTES = 5 * 1024 * 1024;
var ROB_MEDIA_MAX_COVER_BYTES = 2e6;
var ROB_SHORT_MAX_SECONDS = 60;
function robMediaLabel(url) {
  const name = url.split(/[?#]/)[0].split("/").pop() || "";
  const m = /^[a-f0-9]{32}-(\d+)x(\d+)-(\d+)-(\d+)\.(png|jpg|mp4)$/.exec(name);
  if (!m) return { video: /\.(mp4|mov|webm)$/i.test(name), detail: "" };
  const video = m[5] === "mp4";
  const length = video ? `, ${(Number(m[3]) / 1e3).toFixed(1)}s` : "";
  return { video, detail: `${m[1]}x${m[2]}${length}, ${(Number(m[4]) / 1e6).toFixed(1)} MB` };
}

// src/rob-media.ts
var import_social2 = require("@hskrg/social");
function boxes(buf, start, end) {
  const out = [];
  let at = start;
  while (at + 8 <= end) {
    let size = buf.readUInt32BE(at);
    const type = buf.toString("latin1", at + 4, at + 8);
    let header = 8;
    if (size === 1) {
      if (at + 16 > end) break;
      size = Number(buf.readBigUInt64BE(at + 8));
      header = 16;
    } else if (size === 0) {
      size = end - at;
    }
    if (size < header || at + size > end) break;
    out.push({ type, start: at + header, end: at + size });
    at += size;
  }
  return out;
}
function codedSize(buf, trak) {
  let level = trak;
  for (const type of ["mdia", "minf", "stbl", "stsd"]) {
    level = boxes(buf, level.start, level.end).find((b) => b.type === type);
    if (!level) return null;
  }
  const entry = boxes(buf, level.start + 8, level.end)[0];
  if (!entry || entry.end - entry.start < 28) return null;
  const width = buf.readUInt16BE(entry.start + 24);
  const height = buf.readUInt16BE(entry.start + 26);
  const pasp = entry.end - entry.start > 78 ? boxes(buf, entry.start + 78, entry.end).find((b) => b.type === "pasp") : void 0;
  let sar = 1;
  if (pasp && pasp.end - pasp.start >= 8) {
    const h = buf.readUInt32BE(pasp.start);
    const v = buf.readUInt32BE(pasp.start + 4);
    if (h > 0 && v > 0) sar = h / v;
  }
  return width && height ? { width, height, sar } : null;
}
function mp4Info(buf) {
  const top = boxes(buf, 0, buf.length);
  const ftyp = top.find((b) => b.type === "ftyp");
  if (!ftyp || buf.toString("latin1", ftyp.start, ftyp.start + 4) === "qt  ") return null;
  const moov = top.find((b) => b.type === "moov");
  if (!moov) return null;
  const inside = boxes(buf, moov.start, moov.end);
  const mvhd = inside.find((b) => b.type === "mvhd");
  if (!mvhd) return null;
  const v1 = buf[mvhd.start] === 1;
  const timescale = buf.readUInt32BE(mvhd.start + (v1 ? 20 : 12));
  const duration = v1 ? Number(buf.readBigUInt64BE(mvhd.start + 24)) : buf.readUInt32BE(mvhd.start + 16);
  if (!timescale || !duration) return null;
  for (const trak of inside.filter((b) => b.type === "trak")) {
    const tkhd = boxes(buf, trak.start, trak.end).find((b) => b.type === "tkhd");
    if (!tkhd) continue;
    const long = buf[tkhd.start] === 1;
    const matrix = tkhd.start + (long ? 52 : 40);
    let width = buf.readUInt32BE(matrix + 36) / 65536;
    let height = buf.readUInt32BE(matrix + 40) / 65536;
    if (!width || !height) continue;
    const rotated = buf.readInt32BE(matrix) === 0 && buf.readInt32BE(matrix + 4) !== 0;
    if (rotated) [width, height] = [height, width];
    const coded = codedSize(buf, trak);
    if (coded) {
      const [cw, ch] = rotated ? [coded.height, coded.width] : [coded.width, coded.height];
      if (Math.abs(cw - width) <= 1 && Math.abs(ch - height) <= 1) [width, height] = [cw, ch];
    }
    return {
      width: Math.round(width),
      height: Math.round(height),
      durationMs: Math.round(duration / timescale * 1e3),
      sar: coded?.sar ?? 1,
      ...coded ? { codedWidth: coded.width, codedHeight: coded.height } : {}
    };
  }
  return null;
}
function inspectRobMedia(buf) {
  const image = (0, import_social2.imageSizeFromBytes)(buf);
  if (image) {
    if (image.mime !== "image/png" && image.mime !== "image/jpeg") return null;
    return { kind: "image", mime: image.mime, width: image.width, height: image.height, durationMs: 0, bytes: buf.length };
  }
  const video = mp4Info(buf);
  return video ? { kind: "video", mime: "video/mp4", ...video, bytes: buf.length } : null;
}
function megabytes(n) {
  return `${Math.round(n / 1e5) / 10} MB`;
}
function robConformTarget(network, format, role) {
  if (role === "cover") {
    if (format === "short" && (network === "youtube" || network === "tiktok" || network === "instagram" || network === "facebook")) {
      return { kind: "image", width: 1080, height: 1920, label: `${network === "tiktok" ? "TikTok" : "Shorts"} cover 9:16` };
    }
    if (format === "long" && network === "youtube") {
      return { kind: "image", width: 1920, height: 1080, label: "YouTube thumbnail 16:9", accept: [{ width: 1280, height: 720 }] };
    }
    return null;
  }
  if (network === "linkedin" && format === "image") return { kind: "image", width: 1080, height: 1080, label: "LinkedIn image 1:1" };
  if (network === "instagram" && format === "image") return { kind: "image", width: 1080, height: 1350, label: "Instagram image 4:5" };
  if (network === "facebook" && format === "image") return { kind: "image", width: 1080, height: 1080, label: "Facebook image 1:1" };
  if (format === "short" && (network === "instagram" || network === "facebook")) {
    return { kind: "video", width: 1080, height: 1920, label: `${network === "instagram" ? "Instagram" : "Facebook"} Reel 9:16` };
  }
  if (format === "short" && (network === "youtube" || network === "tiktok")) {
    return { kind: "video", width: 1080, height: 1920, label: `${network === "tiktok" ? "TikTok" : "YouTube Short"} 9:16` };
  }
  if (format === "long" && network === "youtube") {
    return { kind: "video", width: 1920, height: 1080, label: "YouTube long video 16:9", accept: [{ width: 1280, height: 720 }] };
  }
  return null;
}
function robMediaProblem(network, format, info) {
  if (network === "linkedin") {
    if (format !== "image" || info.kind !== "image") return "LinkedIn takes one PNG or JPG image. Set the format to Image.";
    if (info.width !== 1080 || info.height !== 1080) return `LinkedIn images must be exactly 1080x1080 (1:1). This one is ${info.width}x${info.height}.`;
    if (info.bytes > ROB_MEDIA_MAX_IMAGE_BYTES) return `The image is ${megabytes(info.bytes)}. LinkedIn's limit is 5 MB.`;
    return null;
  }
  if (network === "youtube" || network === "tiktok") {
    if (format === "image" || info.kind !== "video") {
      return `${network === "tiktok" ? "TikTok" : "YouTube"} takes one MP4 video. Set the format to Short${network === "youtube" ? " or Long video" : ""}.`;
    }
    if (network === "tiktok" && format !== "short") return "TikTok videos use the Short format.";
    if (info.bytes > ROB_MEDIA_MAX_VIDEO_BYTES) return `The video is ${megabytes(info.bytes)}. The limit is 200 MB.`;
    if (format === "short") {
      if (info.width !== 1080 || info.height !== 1920) {
        return `The video must be 1080x1920 (9:16). This one is ${info.width}x${info.height}.`;
      }
      if (info.sar && Math.abs(info.sar - 1) > 1e-6) {
        return `The video must have square pixels (SAR 1:1). This one is SAR ${info.sar.toFixed(4)}.`;
      }
      if (info.durationMs >= ROB_SHORT_MAX_SECONDS * 1e3) {
        return `The video must be under 60 seconds. This one is ${(info.durationMs / 1e3).toFixed(1)}s.`;
      }
    }
    return null;
  }
  if (network === "instagram" || network === "facebook") {
    const label = network === "instagram" ? "Instagram" : "Facebook";
    if (format === "long") return `${label} posts on this desk are an image or a Reel (Short).`;
    if (format === "image") {
      if (info.kind !== "image") return `${label} image posts take one PNG or JPG. Set the format to Short for a Reel.`;
      const [w, h] = network === "instagram" ? [1080, 1350] : [1080, 1080];
      if (info.width !== w || info.height !== h) {
        return `${label} images must be exactly ${w}x${h} (${network === "instagram" ? "4:5" : "1:1"}). This one is ${info.width}x${info.height}.`;
      }
      const cap = network === "instagram" ? 8 * 1024 * 1024 : 10 * 1024 * 1024;
      if (info.bytes > cap) return `The image is ${megabytes(info.bytes)}. ${label}'s limit is ${network === "instagram" ? 8 : 10} MB.`;
      return null;
    }
    if (info.kind !== "video") return `${label} Reels take one MP4 video.`;
    if (info.width !== 1080 || info.height !== 1920) return `Reels must be 1080x1920 (9:16). This one is ${info.width}x${info.height}.`;
    if (info.sar && Math.abs(info.sar - 1) > 1e-6) return `The video must have square pixels (SAR 1:1). This one is SAR ${info.sar.toFixed(4)}.`;
    if (info.durationMs >= ROB_SHORT_MAX_SECONDS * 1e3) {
      return `The video must be under 60 seconds. This one is ${(info.durationMs / 1e3).toFixed(1)}s.`;
    }
    if (network === "instagram" && info.bytes > 300 * 1024 * 1024) return `The video is ${megabytes(info.bytes)}. Instagram Reels are limited to 300 MB.`;
    return null;
  }
  return "Media upload is for LinkedIn, Facebook, Instagram, YouTube, and TikTok.";
}
function robCoverProblem(format, info) {
  if (format === "image") return "A cover image goes with a video, not an image post.";
  if (info.kind !== "image") return "The cover must be a PNG or JPG image.";
  if (info.bytes > ROB_MEDIA_MAX_COVER_BYTES) return `The cover is ${megabytes(info.bytes)}. YouTube's limit is 2 MB.`;
  return null;
}
var EXT = { "image/png": "png", "image/jpeg": "jpg", "video/mp4": "mp4" };
var NAME_RE = /^[a-f0-9]{32}-(\d{1,5})x(\d{1,5})-(\d{1,9})-(\d{1,10})\.(png|jpg|mp4)$/;
function robMediaName(id, info) {
  return `${id}-${info.width}x${info.height}-${info.durationMs}-${info.bytes}.${EXT[info.mime]}`;
}
function parseRobMediaName(name) {
  const m = NAME_RE.exec(name);
  if (!m) return null;
  const mime = m[5] === "mp4" ? "video/mp4" : m[5] === "png" ? "image/png" : "image/jpeg";
  return {
    kind: mime === "video/mp4" ? "video" : "image",
    mime,
    width: Number(m[1]),
    height: Number(m[2]),
    durationMs: Number(m[3]),
    bytes: Number(m[4])
  };
}
function robMediaNameFromUrl(url) {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" && u.hostname !== "localhost") return null;
    if (!u.pathname.startsWith(ROB_MEDIA_PATH) || u.search || u.hash) return null;
    const name = u.pathname.slice(ROB_MEDIA_PATH.length);
    return parseRobMediaName(name) ? name : null;
  } catch {
    return null;
  }
}
function describeRobMedia(info) {
  const length = info.kind === "video" ? `, ${(info.durationMs / 1e3).toFixed(1)}s` : "";
  return `${info.width}x${info.height}${length}, ${megabytes(info.bytes)}`;
}
function robAttachedMediaProblem(post) {
  const check = (url, role) => {
    const name = robMediaNameFromUrl(url);
    if (!name) return `The ${role === "cover" ? "cover" : "media"} is not a file Staff checked. Upload or Find image again so it is conformed.`;
    const info = parseRobMediaName(name);
    const target = robConformTarget(post.network, post.format, role);
    if (target) {
      const exact = [{ width: target.width, height: target.height }, ...target.accept || []].some(
        (s) => s.width === info.width && s.height === info.height
      );
      if (!exact) {
        return `${target.label} must be exactly ${target.width}x${target.height}. The attached ${role} is ${info.width}x${info.height}. Upload it again so Staff conforms it.`;
      }
    }
    return role === "cover" ? robCoverProblem(post.format, info) : robMediaProblem(post.network, post.format, info);
  };
  if (post.mediaUrls[0]) {
    const problem = check(post.mediaUrls[0], "media");
    if (problem) return problem;
  }
  if (post.coverUrl) return check(post.coverUrl, "cover");
  return null;
}

// src/rob-unsplash.ts
var import_social3 = require("@hskrg/social");
var import_social4 = require("@hskrg/social");
var UNSPLASH_UTM_SOURCE = "hskrg_staff";
function robImageSpec(network, format, opts = {}) {
  if (format === "image") {
    if (network === "linkedin") return { role: "media", width: 1080, height: 1080, orientation: "squarish", label: "1:1 1080x1080" };
    if (network === "instagram") {
      return opts.instagramSquare ? { role: "media", width: 1080, height: 1080, orientation: "squarish", label: "1:1 1080x1080" } : { role: "media", width: 1080, height: 1350, orientation: "portrait", label: "4:5 1080x1350" };
    }
    return null;
  }
  if (format === "short" && (network === "youtube" || network === "tiktok")) {
    return { role: "cover", width: 1080, height: 1920, orientation: "portrait", label: "9:16 1080x1920 cover" };
  }
  if (format === "long" && network === "youtube") {
    return { role: "cover", width: 1280, height: 720, orientation: "landscape", label: "16:9 1280x720 thumbnail" };
  }
  return null;
}
function unsplashUtm(url) {
  return (0, import_social3.unsplashUtm)(url, UNSPLASH_UTM_SOURCE);
}
function mapUnsplashResults(json) {
  return (0, import_social3.mapUnsplashResults)(json, UNSPLASH_UTM_SOURCE);
}
function pickedPhoto(json) {
  return (0, import_social3.pickedUnsplashPhoto)(json, UNSPLASH_UTM_SOURCE);
}
function readImageCredit(value) {
  return (0, import_social3.readImageCredit)(value);
}
function withPhotoCredit(caption, credit, add) {
  return (0, import_social3.withPhotoCredit)(caption, credit, add);
}

// src/rob-referrals-pool.ts
var POOL_TYPES = ["company", "expert", "creator"];
var COMPANY_PROGRAMS = ["defunct_data", "enterprise_data", "video_data"];
var EXPERT_PROGRAMS = ["expert", "mercor", "alignerr", "turing", "outlier"];
var CREATOR_PROGRAMS = ["sideshift", "launchpoint"];
var CREATOR_COUNTRIES = ["US", "CA", "AU"];
var PAYOUT_TIERS = ["3000", "1000", "500", "25_100"];
var PROSPECT_STATUSES = ["sourced", "contact_mapped", "email_found", "verified", "suppressed", "skipped"];
var COMPANY_STATUSES = ["active", "defunct", "unknown"];
var EMAIL_VERIFICATION = ["none", "public_source", "mx_ok", "verified", "deduced", "invalid"];
var PAYOUT_TIER_LABEL = {
  "3000": "Tier A",
  "1000": "Tier B",
  "500": "Tier C",
  "25_100": "Tier D"
};
function mergeSourceTags(existing, incoming) {
  const norm2 = (s) => s.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
  const out = [];
  for (const t of [...norm2(existing), ...norm2(incoming)]) if (!out.includes(t)) out.push(t);
  return out.join(",");
}
function resolveSourceTag(current, incoming) {
  return current.trim() ? current.trim().toLowerCase() : incoming.trim().toLowerCase();
}
function normalizeEmail(email) {
  const e = (email || "").trim().toLowerCase();
  return e || null;
}
function dedupeKey(p) {
  return [p.poolType, p.companyName.trim().toLowerCase(), p.sourceUrl.trim().toLowerCase()].join("|");
}
function isSuppressed(p, suppressed) {
  if (p.status === "suppressed") return true;
  const e = normalizeEmail(p.email);
  return Boolean(e && suppressed.has(e));
}
var POOL_SEND_COUNTRIES = ["US", "IE", "IN", "CA", "AU", "GB", "FR", "SG"];
function poolReadiness(p, suppressed) {
  if (isSuppressed(p, suppressed)) return [{ key: "suppressed", label: "Suppressed (opt-out, reply or bounce)" }];
  if (p.status === "skipped") return [{ key: "skipped", label: "Skipped by Staff" }];
  const out = [];
  if (!p.contactName.trim()) out.push({ key: "no_contact_name", label: "No named contact" });
  if (!normalizeEmail(p.email)) out.push({ key: "no_email", label: "No email address yet" });
  else if (p.emailVerificationStatus === "deduced") out.push({ key: "guessed", label: "Guessed address (never sent)" });
  else if (p.emailVerificationStatus === "invalid") out.push({ key: "invalid", label: "Address failed the mail server check" });
  else if (p.emailVerificationStatus !== "verified") {
    out.push(
      p.emailSourceUrl.trim() ? { key: "not_verified", label: "Address not verified yet (run Verify)" } : { key: "no_email_source", label: "No public page recorded for the address" }
    );
  }
  const country = p.country.trim().toUpperCase();
  if (!country) out.push({ key: "no_country", label: "No country on the row" });
  else if (country === "DE" || country === "NL") out.push({ key: "country_blocked", label: `${country} is never emailed cold` });
  else if (p.poolType === "creator" && !CREATOR_COUNTRIES.includes(country)) {
    out.push({ key: "creator_country", label: `Creator invites are for ${CREATOR_COUNTRIES.join(", ")} only` });
  } else if (!POOL_SEND_COUNTRIES.includes(country)) {
    out.push({ key: "country_outside_list", label: `${country} is outside the send list` });
  }
  if (country === "GB" && p.soleTrader) out.push({ key: "uk_sole_trader", label: "UK sole trader (companies only)" });
  if ((country === "CA" || country === "AU") && !p.conspicuousPublicationSource.trim()) {
    out.push({ key: "no_publication_source", label: `${country} needs a logged publication source` });
  }
  if (!p.source.trim() && !p.sourceTag.trim()) out.push({ key: "no_source", label: "No source recorded" });
  return out;
}
function poolNotReadyCounts(rows, suppressed) {
  const by = /* @__PURE__ */ new Map();
  for (const r of rows) {
    for (const why of poolReadiness(r, suppressed)) {
      const hit = by.get(why.key);
      if (hit) hit.n++;
      else by.set(why.key, { key: why.key, label: why.label, n: 1 });
    }
  }
  return [...by.values()].sort((a, b) => b.n - a.n);
}
function isReady(p, suppressed) {
  const senderKeys = ["no_contact_name", "no_source"];
  return poolReadiness(p, suppressed).every((r) => senderKeys.includes(r.key));
}
function filterProspects(rows, f) {
  const eq = (v, actual) => !v || v === actual;
  return rows.filter(
    (r) => eq(f.poolType, r.poolType) && eq(f.program, r.program) && eq(f.skillCluster, r.skillCluster) && eq(f.payoutTier, r.payoutTier) && eq(f.status, r.status) && eq(f.verification, r.emailVerificationStatus) && eq(f.country?.toUpperCase(), r.country.toUpperCase()) && (!f.source || r.source === f.source || r.sourceTags.split(",").includes(f.source))
  );
}
function poolCounts(rows, suppressed) {
  let ready = 0;
  let flagged = 0;
  for (const r of rows) {
    if (isSuppressed(r, suppressed)) flagged++;
    else if (isReady(r, suppressed)) ready++;
  }
  return { total: rows.length, ready, suppressed: flagged };
}
var POOL_CSV_COLUMNS = [
  "company name",
  "status",
  "estimated headcount",
  "location",
  "key contact/title",
  "email",
  "email_verification_status",
  "source URL",
  "outreach angle",
  "skill_cluster",
  "payout_tier",
  "source_tags"
];
function csvCell(v) {
  const s = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function prospectCsvRow(p, suppressed) {
  const contact = [p.contactName, p.contactTitle].filter(Boolean).join(" / ");
  return [
    p.companyName,
    isSuppressed(p, suppressed) ? "suppressed" : p.companyStatus,
    p.estimatedHeadcount,
    p.location,
    contact,
    isSuppressed(p, suppressed) ? "" : p.email || "",
    p.emailVerificationStatus,
    p.sourceUrl,
    p.outreachAngle,
    p.skillCluster,
    p.payoutTier,
    p.sourceTags
  ];
}
function toCsv(rows, suppressed) {
  const lines = [POOL_CSV_COLUMNS.map(csvCell).join(",")];
  for (const r of rows) lines.push(prospectCsvRow(r, suppressed).map(csvCell).join(","));
  return lines.join("\n") + "\n";
}
var slug = (s) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "unsorted";
function poolCsvFiles(rows, suppressed) {
  const files = COMPANY_PROGRAMS.map((program) => ({
    filename: `${program}.csv`,
    csv: toCsv(rows.filter((r) => r.poolType === "company" && r.program === program), suppressed)
  }));
  const named = new Set(EXPERT_PROGRAMS.filter((p) => p !== "expert"));
  const micro1Expert = (r) => r.poolType === "expert" && !named.has(r.program);
  const clusters = [...new Set(rows.filter(micro1Expert).map((r) => slug(r.skillCluster)))].sort();
  for (const c of clusters) {
    files.push({
      filename: `experts-${c}.csv`,
      csv: toCsv(rows.filter((r) => micro1Expert(r) && slug(r.skillCluster) === c), suppressed)
    });
  }
  const others = rows.filter((r) => r.poolType !== "company" && !micro1Expert(r));
  for (const program of [...new Set(others.map((r) => slug(r.program)))].sort()) {
    files.push({ filename: `${program}.csv`, csv: toCsv(others.filter((r) => slug(r.program) === program), suppressed) });
  }
  return files;
}
var POOL_WORKSPACE = ROB_REFERRALS_WORKSPACE;
function payoutLeaks(copy) {
  const hits = [];
  if (/payout[_ ]?tier/i.test(copy)) hits.push("payout tier");
  if (/\$\s?\d[\d,]*\s*(bonus|payout|referral)?/i.test(copy)) hits.push("dollar amount");
  if (/\b(3000|1000|500|25_100)\b/.test(copy)) hits.push("tier number");
  return hits;
}

// src/rob-programs.ts
var ROB_PROGRAM_IDS = [
  "micro1-experts",
  "micro1-companies",
  "mercor",
  "sideshift",
  "launchpoint",
  "alignerr",
  "turing",
  "outlier"
];
var SIGN = "\n\nRob";
var STOP = "If this is not a fit, there is no need to reply.";
var ROB_SOURCING_RULES = [
  "Only addresses the person or company published themselves, with the page URL and date recorded.",
  "Never guess or permute an address, never buy a list, never pull from Reddit threads or logged-in pages.",
  "Free checks only: format plus MX. Verified = public source URL plus an MX pass."
];
var ROB_PROGRAMS = [
  {
    id: "micro1-experts",
    label: "micro1 experts",
    poolType: "expert",
    values: ["expert"],
    asset: "micro1-jobs",
    linkMode: "asset",
    linkNote: "",
    goSlug: "micro1",
    kit: "referral",
    disclosure: ROB_REFERRALS_DISCLOSURE,
    sequence: {
      name: "micro1 experts: 3 touches (day 0, 4, 10)",
      touches: [
        {
          day: 0,
          subject: "Expert AI training projects on micro1",
          body: "{greeting}\n\nI came across your public work and thought this might be relevant. micro1 lists short-term, usually remote projects where specialists help train and evaluate AI systems. Some projects start with an AI interview, and each listing shows its own terms.\n\nIf you want to look, this is my referral link to the open roles: {link}\n\n" + STOP + SIGN
        },
        {
          day: 4,
          subject: "",
          body: "{greeting}\n\nA short follow-up on my note about micro1. The listings change often, so I would read the current terms on each one before applying: {link}" + SIGN
        },
        {
          day: 10,
          subject: "",
          body: "{greeting}\n\nLast note from me on this. If AI training project work ever fits your schedule, the link stays the same: {link}\n\nI will not follow up again." + SIGN
        }
      ]
    },
    rules: [
      "Sourced daily by the source-rob-referrals-experts cron (public registries and profiles, no email) plus Add contacts.",
      "Specialists bands only; payout tier is an internal label and never goes into copy."
    ]
  },
  {
    id: "micro1-companies",
    label: "micro1 companies",
    poolType: "company",
    values: COMPANY_PROGRAMS,
    asset: "micro1-company",
    linkMode: "asset",
    linkNote: "",
    goSlug: null,
    kit: "referral",
    disclosure: ROB_REFERRALS_DISCLOSURE,
    sequence: {
      name: "micro1 companies: 3 touches (day 0, 5, 12)",
      touches: [
        {
          day: 0,
          subject: "Data partnerships for AI training",
          body: "{greeting}\n\nI am writing because micro1 works with companies that hold real operational data, including companies that are winding down, on data agreements that help train AI systems. I thought {company} might be a fit.\n\nThe details depend on the company and the data, and micro1 sets any terms directly with you. If you want to see how it works, this is my referral link to register: {link}\n\nIf this is the wrong inbox, a one-line reply is enough and I will update my notes." + SIGN
        },
        {
          day: 5,
          subject: "",
          body: "{greeting}\n\nFollowing up once on my note about micro1 data partnerships for {company}. The registration page explains the process before anything is agreed: {link}" + SIGN
        },
        {
          day: 12,
          subject: "",
          body: "{greeting}\n\nLast note from me. If a data partnership makes sense for {company} later, the link stays the same: {link}" + SIGN
        }
      ]
    },
    rules: [
      "Sourced by the source-rob-referrals-companies cron: public filings and directories, then a published partnerships@, info@ or hello@ on the company domain.",
      "Programs: defunct_data, enterprise_data and video_data. Payout tier is internal only."
    ]
  },
  {
    id: "mercor",
    label: "Mercor experts",
    poolType: "expert",
    values: ["mercor"],
    asset: "mercor",
    linkMode: "pending",
    linkNote: "Rob retired the saved Mercor link (ending 29trS) on 11/29. The new link (ending NFxJAf) is not a saved asset yet, so Mercor copy renders no link.",
    goSlug: null,
    kit: "referral",
    disclosure: ROB_REFERRALS_DISCLOSURE,
    sequence: {
      name: "Mercor experts: 3 touches (day 0, 4, 10)",
      touches: [
        {
          day: 0,
          subject: "Expert contract work evaluating AI",
          body: "{greeting}\n\nI came across your public work and thought Mercor might interest you. Mercor matches domain experts such as engineers, lawyers, clinicians and analysts with contract projects that evaluate AI systems, through an application and, for some projects, an AI interview. Each project lists its own terms.\n\nThis is my referral link if you want to look: {link}\n\n" + STOP + SIGN
        },
        {
          day: 4,
          subject: "",
          body: "{greeting}\n\nA short follow-up on Mercor. Projects open and close often, so the current list is the best place to check: {link}" + SIGN
        },
        {
          day: 10,
          subject: "",
          body: "{greeting}\n\nLast note from me on this. If expert contract work fits later, the link stays the same: {link}\n\nI will not follow up again." + SIGN
        }
      ]
    },
    rules: [
      "Domain experts from personal sites, portfolios, lab and faculty pages, GitHub and ORCID, with the address they published.",
      "Disclosure is the independent micro1/Mercor referral partner line.",
      "Move sourced micro1 experts here with Assign to program; add new ones with Add contacts (program mercor)."
    ]
  },
  {
    id: "sideshift",
    label: "SideShift creators",
    poolType: "creator",
    values: ["sideshift"],
    asset: "sideshift-creator",
    linkMode: "asset",
    linkNote: "",
    goSlug: "sideshift",
    kit: "ugc",
    disclosure: ROB_REFERRALS_UGC_DISCLOSURE,
    sequence: {
      name: "SideShift creators: 2 touches (day 0, 5)",
      touches: [
        {
          day: 0,
          subject: "UGC campaigns on SideShift",
          body: "{greeting}\n\nI found the business contact on your creator page and wanted to pass along a creator app. SideShift is an app where brands post UGC campaigns and creators apply. Each campaign has its own brief and contract, and it is open to creators in the US, Canada and Australia who make English content.\n\nThis is my invite link if you want to look: {link}\n\n" + STOP + SIGN
        },
        {
          day: 5,
          subject: "",
          body: "{greeting}\n\nOne follow-up on SideShift, then I will leave it there. Reading a few campaign briefs is the quickest way to see if it fits your content: {link}" + SIGN
        }
      ]
    },
    rules: [
      "Creators in the US, Canada or Australia making English content. Email US creators by default.",
      "Canada and Australia: only a clearly published business or booking address; otherwise reach them through posts.",
      "Creator pages (link-in-bio, media kit, personal site) are opened one URL at a time by hand. No bulk crawling of TikTok, Instagram or Facebook.",
      "The invite link is used exactly as written, with no tracking parameters."
    ]
  },
  {
    id: "launchpoint",
    label: "Launchpoint creators (iOS)",
    poolType: "creator",
    values: ["launchpoint"],
    asset: "launchpoint-creator-ios",
    linkMode: "asset",
    linkNote: "",
    goSlug: "launchpoint",
    kit: "ugc",
    disclosure: ROB_REFERRALS_UGC_DISCLOSURE,
    sequence: {
      name: "Launchpoint creators: 2 touches (day 0, 5)",
      touches: [
        {
          day: 0,
          subject: "UGC campaigns on Launchpoint",
          body: "{greeting}\n\nI found the business contact on your creator page and wanted to pass along a creator app. Launchpoint is an iPhone app where brands post UGC campaigns and creators apply, and each campaign has its own brief. It needs an iPhone, so it is only worth a look if you film on one.\n\nThis is my invite link if you want to look: {link}\n\n" + STOP + SIGN
        },
        {
          day: 5,
          subject: "",
          body: "{greeting}\n\nOne follow-up on Launchpoint, then I will leave it there. The app shows the current campaigns and their briefs: {link}" + SIGN
        }
      ]
    },
    rules: [
      "iPhone only: say so in every message.",
      "Same creator rules as SideShift: US by default, CA/AU only with a published business address, one URL at a time by hand.",
      "The invite link is used exactly as written, with no tracking parameters."
    ]
  },
  {
    id: "alignerr",
    label: "Alignerr experts",
    poolType: "expert",
    values: ["alignerr"],
    asset: null,
    linkMode: "per_job",
    linkNote: "Alignerr referral links are per job. Rob adds each job title and its link under Per-job links; a draft uses one of them.",
    goSlug: null,
    kit: "referral",
    disclosure: ROB_REFERRALS_PROGRAM_DISCLOSURE,
    sequence: {
      name: "Alignerr per-job: 2 touches (day 0, 5)",
      touches: [
        {
          day: 0,
          subject: "An Alignerr listing that matches your work",
          body: "{greeting}\n\nI came across your public work and thought this Alignerr listing might fit: {job}. Alignerr runs project work that trains and evaluates AI systems, and the listing shows its own requirements and terms.\n\nThis is my referral link for that listing: {link}\n\n" + STOP + SIGN
        },
        {
          day: 5,
          subject: "",
          body: "{greeting}\n\nOne follow-up on the {job} listing, then I will leave it there: {link}" + SIGN
        }
      ]
    },
    rules: ["Every row is drafted against one per-job link (job title plus link). Never guess a link."]
  },
  {
    id: "turing",
    label: "Turing experts",
    poolType: "expert",
    values: ["turing"],
    asset: null,
    linkMode: "per_job",
    linkNote: "Turing referral links are per job. Rob adds each job title and its link under Per-job links; a draft uses one of them.",
    goSlug: null,
    kit: "referral",
    disclosure: ROB_REFERRALS_PROGRAM_DISCLOSURE,
    sequence: {
      name: "Turing per-job: 2 touches (day 0, 5)",
      touches: [
        {
          day: 0,
          subject: "A Turing listing that matches your work",
          body: "{greeting}\n\nI came across your public work and thought this Turing listing might fit: {job}. The listing shows its own requirements and terms, so it is worth reading before you apply.\n\nThis is my referral link for that listing: {link}\n\n" + STOP + SIGN
        },
        {
          day: 5,
          subject: "",
          body: "{greeting}\n\nOne follow-up on the {job} listing, then I will leave it there: {link}" + SIGN
        }
      ]
    },
    rules: ["Every row is drafted against one per-job link (job title plus link). Never guess a link."]
  },
  {
    id: "outlier",
    label: "Outlier experts",
    poolType: "expert",
    values: ["outlier"],
    asset: null,
    linkMode: "pending",
    linkNote: "Outlier refers through its dashboard. Rob supplies that link; until then Outlier copy renders no link.",
    goSlug: null,
    kit: "referral",
    disclosure: ROB_REFERRALS_PROGRAM_DISCLOSURE,
    sequence: {
      name: "Outlier experts: 2 touches (day 0, 5)",
      touches: [
        {
          day: 0,
          subject: "AI training project work on Outlier",
          body: "{greeting}\n\nI came across your public work and thought Outlier might interest you. Outlier runs project work where people with subject expertise help train AI systems, and each project shows its own requirements.\n\nThis is my referral link if you want to look: {link}\n\n" + STOP + SIGN
        },
        {
          day: 5,
          subject: "",
          body: "{greeting}\n\nOne follow-up on Outlier, then I will leave it there: {link}" + SIGN
        }
      ]
    },
    rules: ["Rob has an account; the referral link comes from his Outlier dashboard. Never guess it."]
  }
];
var BY_ID = new Map(ROB_PROGRAMS.map((p) => [p.id, p]));
var BY_VALUE = /* @__PURE__ */ new Map();
for (const p of ROB_PROGRAMS) for (const v of p.values) BY_VALUE.set(`${p.poolType}|${v}`, p);
function robProgram(id) {
  return BY_ID.get(id) ?? null;
}
function isRobProgramId(id) {
  return BY_ID.has(id);
}
function programForProspect(p) {
  const value = p.poolType === "expert" && !p.program.trim() ? "expert" : p.program.trim().toLowerCase();
  return BY_VALUE.get(`${p.poolType}|${value}`) ?? null;
}
function filterProspectsByProgram(rows, f) {
  const program = f.program?.trim() || "";
  if (!program || !isRobProgramId(program)) return filterProspects(rows, f);
  return filterProspects(rows, { ...f, program: "" }).filter((r) => programForProspect(r)?.id === program);
}
var ROB_GO_ORIGIN = "https://robertcgregory.com";
function programGoUrl(p) {
  return p.goSlug ? `${ROB_GO_ORIGIN}/go/${p.goSlug}` : null;
}
var MAX_JOB_TITLE = 120;
function validateJobLink(input) {
  const program = String(input.program ?? "").trim();
  const def = robProgram(program);
  if (!def || def.linkMode !== "per_job") {
    const perJob = ROB_PROGRAMS.filter((p) => p.linkMode === "per_job").map((p) => p.id);
    return { ok: false, error: `Per-job links are for ${perJob.join(" and ")}.` };
  }
  const jobTitle = String(input.jobTitle ?? "").replace(/\s*[—–]\s*/g, " - ").replace(/\s+/g, " ").trim();
  if (jobTitle.length < 3) return { ok: false, error: "Add the job title." };
  if (jobTitle.length > MAX_JOB_TITLE) return { ok: false, error: `Job title is ${MAX_JOB_TITLE} characters at most.` };
  const url = String(input.url ?? "").trim();
  if (!url || /\s/.test(url) || url.length > 2e3) return { ok: false, error: "Paste the full referral link for this job." };
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return { ok: false, error: "That link is not a valid URL." };
  }
  if (parsed.protocol !== "https:") return { ok: false, error: "Referral links must start with https://." };
  const note = String(input.note ?? "").replace(/[—–]/g, "-").trim().slice(0, 300);
  return { ok: true, value: { program: def.id, jobTitle, url, note } };
}
function programLink(p, opts = {}) {
  if (p.linkMode === "pending") return { url: null, problem: p.linkNote };
  if (p.linkMode === "per_job") {
    const j = opts.jobLink;
    if (!j || j.program !== p.id) return { url: null, problem: `Pick one of Rob's ${p.label.replace(/ experts$/, "")} per-job links.` };
    if (!j.active) return { url: null, problem: "That per-job link was retired." };
    return { url: j.url, problem: null };
  }
  return { url: referralLink({ asset: p.asset, channel: "email" }), problem: null };
}
function programAssetUrl(p) {
  if (!p.asset || p.linkMode !== "asset") return null;
  return ROB_REFERRAL_ASSETS[p.asset].url;
}
var FIRST_NAME_RE = /^[A-Za-z][A-Za-z'.-]{0,40}$/;
function greetingFor(contactName) {
  const first = String(contactName || "").trim().split(/\s+/)[0] || "";
  return FIRST_NAME_RE.test(first) ? `Hi ${first},` : "Hi,";
}
function renderProgramSequence(p, input) {
  if (!input.link) throw new Error(`${p.label} has no referral link to use.`);
  if (p.linkMode === "per_job" && !String(input.jobTitle || "").trim()) throw new Error(`${p.label} drafts need the job title.`);
  const fill = (s) => s.split("{greeting}").join(greetingFor(input.contactName || "")).split("{company}").join(String(input.companyName || "").trim() || "your company").split("{job}").join(String(input.jobTitle || "").trim()).split("{link}").join(input.link);
  let prevDay = 0;
  return p.sequence.touches.map((t, i) => {
    const delayDays = i === 0 ? 0 : t.day - prevDay;
    prevDay = t.day;
    return { stepIndex: i, delayDays, subject: fill(t.subject), body: `${fill(t.body)}

${p.disclosure}` };
  });
}
var FIRST_PERSON_PLURAL_RE = /\b(?:[Ww]e(?:'re|'ve|'ll|'d)?|[Oo]urs?|[Oo]urselves|us|Us)\b/;
function programCopyProblems(text) {
  const problems = referralCopyProblems(text);
  if (FIRST_PERSON_PLURAL_RE.test(text)) problems.push("RCG copy is first person singular: use I or my, never we, our or us.");
  if (/\bget hired\b/i.test(text) && !problems.some((x) => x.startsWith("No income promises"))) {
    problems.push("No income promises, job promises, or posing as micro1.");
  }
  return problems;
}
function programSequenceProblems(p) {
  const out = [];
  p.sequence.touches.forEach((t, i) => {
    if (i === 0 && !subjectIsAllowed(t.subject)) out.push(`${p.id} touch 1: subject cannot be empty or all lowercase.`);
    if (i > 0 && t.day <= p.sequence.touches[i - 1].day) out.push(`${p.id} touch ${i + 1}: days must increase.`);
    if (!t.body.includes("{link}")) out.push(`${p.id} touch ${i + 1}: needs the {link}.`);
    for (const x of programCopyProblems(`${t.subject}
${t.body}

${p.disclosure}`)) out.push(`${p.id} touch ${i + 1}: ${x}`);
  });
  return out;
}
function robProgramStats(input) {
  const stats = /* @__PURE__ */ new Map();
  for (const p of ROB_PROGRAMS) {
    stats.set(p.id, {
      id: p.id,
      label: p.label,
      poolType: p.poolType,
      linkMode: p.linkMode,
      assetUrl: programAssetUrl(p),
      goUrl: programGoUrl(p),
      linkNote: p.linkNote,
      kit: p.kit,
      sequence: p.sequence.name,
      jobLinks: input.jobLinks.filter((j) => j.active && j.program === p.id).length,
      poolSize: 0,
      verified: 0,
      ready: 0,
      suppressed: 0,
      sent: 0,
      replies: 0,
      optOuts: 0
    });
  }
  const byEmail = /* @__PURE__ */ new Map();
  let unmapped = 0;
  for (const r of input.prospects) {
    const def = programForProspect(r);
    if (!def) {
      unmapped++;
      continue;
    }
    const s = stats.get(def.id);
    s.poolSize++;
    if (r.emailVerificationStatus === "verified") s.verified++;
    if (isSuppressed(r, input.suppressed)) s.suppressed++;
    else if (isReady(r, input.suppressed)) s.ready++;
    const e = normalizeEmail(r.email);
    if (e) byEmail.set(e, def.id);
  }
  for (const o of input.outbound) {
    const id = byEmail.get(normalizeEmail(o.email) || "");
    if (!id) continue;
    const s = stats.get(id);
    if (o.kind === "sent") s.sent++;
    else if (o.kind === "reply") s.replies++;
    else if (o.kind === "opt_out") s.optOuts++;
  }
  return { programs: [...stats.values()], unmapped };
}
function assignableProgramValues(poolType) {
  return ROB_PROGRAMS.filter((p) => p.poolType === poolType).flatMap((p) => [...p.values]);
}

// src/rob-referrals-email.ts
var EMAIL_STATUSES = ["none", "public_source", "mx_ok", "verified", "deduced", "invalid"];
var PROGRAM_RULES = {
  "defunct-company": {
    re: /\b(founder|co-?founder|chief|ceo|cto|coo|cfo|president|director|officer|chair)\b/i,
    reason: "Former founder or executive from officer lists or filings."
  },
  enterprise: {
    re: /\b(coo|chief operating|vp,? (of )?(ops|operations)|vice president,? (of )?operations|founder|co-?founder)\b/i,
    reason: "COO, VP Ops, or founder."
  },
  "video-data": {
    re: /\b(owner|founder|co-?founder|operations|ops|head of ops|general manager)\b/i,
    reason: "Owner or ops lead."
  }
};
function mapDecisionMaker(program, candidates, expert) {
  if (program === "expert") {
    if (!expert?.name?.trim()) return null;
    return { contactName: expert.name.trim(), contactTitle: expert.title?.trim() || "Specialist", reason: "The named specialist themselves." };
  }
  const rule = PROGRAM_RULES[program];
  const named = candidates.filter((c) => c.name?.trim());
  const hit = (program === "video-data" ? named.find((c) => /\b(owner|founder|co-?founder)\b/i.test(c.title || "")) : void 0) || named.find((c) => rule.re.test(c.title || ""));
  if (!hit) return null;
  return { contactName: hit.name.trim(), contactTitle: hit.title.trim(), reason: rule.reason };
}
var EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
function isPublicSourceUrl(u) {
  const v = String(u || "").trim();
  if (!/^https?:\/\//i.test(v)) return false;
  try {
    return Boolean(new URL(v).hostname.includes("."));
  } catch {
    return false;
  }
}
var emailFormatOk = (email) => EMAIL_RE.test(String(email || "").trim());
var ROB_VERIFY_POLICY = "public_source_mx";
function classifyEmail(input, policy = ROB_VERIFY_POLICY) {
  const email = String(input.email || "").trim();
  if (!email) return "none";
  if (!EMAIL_RE.test(email)) return "invalid";
  if (input.guessed || !isPublicSourceUrl(input.sourceUrl)) return "deduced";
  if (input.mxOk === false) return "invalid";
  if (input.verifier === "undeliverable") return "invalid";
  if (input.verifier === "deliverable" && input.mxOk) return "verified";
  if (input.mxOk && policy === "public_source_mx") return "verified";
  return input.mxOk ? "mx_ok" : "public_source";
}
async function discoverAndVerify(rows, deps) {
  const out = [];
  for (const row of rows) {
    const dm = mapDecisionMaker(row.program, row.candidates || [], row.expert);
    const email = String(row.email || "").trim() || null;
    let mxOk;
    let verifier = null;
    const sourced = Boolean(email && EMAIL_RE.test(email) && !row.guessed && isPublicSourceUrl(row.sourceUrl));
    if (sourced && email) {
      mxOk = await deps.hasMx(email);
      if (mxOk && deps.verify) verifier = await deps.verify(email).catch(() => "unknown");
    }
    out.push({
      id: row.id,
      contactName: dm?.contactName || "",
      contactTitle: dm?.contactTitle || "",
      reason: dm?.reason || "No decision-maker found in public evidence.",
      email,
      sourceUrl: row.sourceUrl?.trim() || null,
      status: classifyEmail({ email, sourceUrl: row.sourceUrl, guessed: row.guessed, mxOk, verifier }, deps.policy)
    });
  }
  return out;
}

// src/expert-clusters.ts
var SPECIALIST_CLUSTERS = {
  // legal, tier 3000
  isda_derivatives: { tier: "3000", band: "legal" },
  saas_contracts: { tier: "3000", band: "legal" },
  investment_funds: { tier: "3000", band: "legal" },
  general_counsel: { tier: "3000", band: "legal" },
  in_house_counsel: { tier: "3000", band: "legal" },
  transactional: { tier: "3000", band: "legal" },
  // federal / defense / intelligence, tier 1000
  federal_procurement: { tier: "1000", band: "federal" },
  federal_hr_eeo: { tier: "1000", band: "federal" },
  federal_labor: { tier: "1000", band: "federal" },
  social_security_claims: { tier: "1000", band: "federal" },
  military_operations: { tier: "1000", band: "federal" },
  military_legal: { tier: "1000", band: "federal" },
  intelligence_analyst: { tier: "1000", band: "federal" },
  humint: { tier: "1000", band: "federal" },
  combat_arms_targeting: { tier: "1000", band: "federal" },
  humanitarian_aid: { tier: "1000", band: "federal" },
  // research and manufacturing, tier 500 to 1000
  senior_researcher: { tier: "1000", band: "research" },
  education_assessment: { tier: "500", band: "research" },
  aerospace_cnc: { tier: "500", band: "research" },
  autodesk_fusion_cam: { tier: "500", band: "research" }
};
var VOLUME_CLUSTERS = {
  ai_training_contributor_student: { tier: "25_100" },
  home_video_recorder: { tier: "25_100" },
  ai_product_tester: { tier: "25_100" }
};
function clusterBucket(cluster) {
  if (cluster in SPECIALIST_CLUSTERS) return "specialists";
  if (cluster in VOLUME_CLUSTERS) return "volume";
  return null;
}
function clusterTier(cluster) {
  if (cluster in SPECIALIST_CLUSTERS) return SPECIALIST_CLUSTERS[cluster].tier;
  if (cluster in VOLUME_CLUSTERS) return VOLUME_CLUSTERS[cluster].tier;
  return null;
}
function clustersForBand(band) {
  return Object.keys(SPECIALIST_CLUSTERS).filter(
    (c) => band === "all" || SPECIALIST_CLUSTERS[c].band === band
  );
}
var TIER_RANK = { "3000": 4, "1000": 3, "500": 2, "25_100": 1 };
function rankExperts(rows) {
  return [...rows].sort(
    (a, b) => (TIER_RANK[b.payoutTier] ?? 0) - (TIER_RANK[a.payoutTier] ?? 0) || a.skillCluster.localeCompare(b.skillCluster) || a.companyName.localeCompare(b.companyName)
  );
}
function angleIsSafe(text) {
  return !/\$\s?\d|\b(bonus|payout|payout[_ ]?tier|income|earn(ings)?|tier\s?[a-d])\b|\b(3000|1000|500|25_100)\b/i.test(text);
}
function admitExperts(rows, opts = {}) {
  const bucket = opts.bucket ?? "specialists";
  const kept = [];
  const dropped = [];
  for (const row of rows) {
    const cb = clusterBucket(row.skillCluster);
    if (!cb) dropped.push({ row, reason: "unknown skill cluster" });
    else if (cb !== bucket) dropped.push({ row, reason: `${cb} cluster not allowed in ${bucket} bucket` });
    else if (bucket === "volume" && !opts.volumeOptIn) dropped.push({ row, reason: "volume bucket is off by default" });
    else if (clusterTier(row.skillCluster) !== row.payoutTier) dropped.push({ row, reason: "tier does not match cluster" });
    else if (row.outreachAngle && !angleIsSafe(row.outreachAngle)) dropped.push({ row, reason: "outreach angle mentions payout" });
    else if (opts.requirePerson && !String(row.contactName || "").trim()) dropped.push({ row, reason: "no named person" });
    else kept.push(row);
  }
  return { kept: rankExperts(kept), dropped };
}
function readEnvAny(env, names) {
  for (const n of typeof names === "string" ? [names] : names) {
    const v = String(env[n] || "").trim();
    if (v) return v;
  }
  return "";
}
function missingEnvReason(env, names) {
  if (readEnvAny(env, names)) return null;
  return `${typeof names === "string" ? names : names.join(" or ")} not set`;
}
var sourceHasBand = (s, band) => band === "all" || (typeof s.band === "string" ? s.band === band : s.band.includes(band));
function planSources(sources, band, env) {
  const run = [];
  const reports = [];
  for (const s of sources) {
    if (!sourceHasBand(s, band)) continue;
    if (s.blocked) reports.push({ id: s.id, status: "skipped", reason: s.blocked });
    else if (s.requiresEnv && missingEnvReason(env, s.requiresEnv)) {
      reports.push({ id: s.id, status: "skipped", reason: missingEnvReason(env, s.requiresEnv) });
    } else {
      run.push(s);
      reports.push({ id: s.id, status: "run" });
    }
  }
  return { run, reports };
}

// src/pool-contacts.ts
var MAX_CONTACT_ROWS = 200;
var EXPERT_PROGRAM = "expert";
var CSV_COLUMNS = [
  "pool_type",
  "program",
  "company_name",
  "skill_cluster",
  "contact_name",
  "contact_title",
  "email",
  "email_source_url",
  "source_url",
  "country",
  "sole_trader",
  "conspicuous_publication_source",
  "guessed"
];
var CONTACT_CSV_HEADER = CSV_COLUMNS.join(",");
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted2 = false;
  const src = String(text || "").replace(/\r\n?/g, "\n");
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted2) {
      if (ch === '"' && src[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted2 = false;
      else cell += ch;
    } else if (ch === '"' && cell === "") quoted2 = true;
    else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  if (cell !== "" || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim()));
}
var truthy = (v) => /^(1|y|yes|true)$/i.test(String(v || "").trim());
function validateContact(e) {
  const poolType = String(e.poolType || "").trim().toLowerCase();
  if (!POOL_TYPES.includes(poolType)) return { ok: false, error: "pool_type must be company, expert or creator" };
  let program = String(e.program || "").trim().toLowerCase();
  if (poolType === "expert") {
    if (!program || program === "micro1" || program === "micro1-experts") program = EXPERT_PROGRAM;
    if (!EXPERT_PROGRAMS.includes(program)) {
      return { ok: false, error: `expert program must be one of ${EXPERT_PROGRAMS.join(", ")}` };
    }
  } else if (poolType === "creator") {
    if (!CREATOR_PROGRAMS.includes(program)) {
      return { ok: false, error: `creator program must be one of ${CREATOR_PROGRAMS.join(", ")}` };
    }
  } else if (!COMPANY_PROGRAMS.includes(program)) {
    return { ok: false, error: `program must be one of ${COMPANY_PROGRAMS.join(", ")}` };
  }
  const companyName = String(e.companyName || "").trim();
  if (!companyName) return { ok: false, error: "company_name is required" };
  const email = String(e.email || "").trim().toLowerCase();
  if (!email) return { ok: false, error: "email is required" };
  if (!emailFormatOk(email)) return { ok: false, error: "email format is not valid" };
  const country = String(e.country || "").trim().toUpperCase();
  if (country && !/^[A-Z]{2}$/.test(country)) return { ok: false, error: "country must be a 2-letter code" };
  if (poolType === "creator" && !CREATOR_COUNTRIES.includes(country)) {
    return { ok: false, error: `creator rows need country ${CREATOR_COUNTRIES.join(", ")}` };
  }
  const emailSourceUrl = String(e.emailSourceUrl || "").trim();
  return {
    ok: true,
    entry: {
      poolType,
      program,
      companyName,
      skillCluster: String(e.skillCluster || "").trim(),
      contactName: String(e.contactName || "").trim(),
      contactTitle: String(e.contactTitle || "").trim(),
      email,
      emailSourceUrl,
      sourceUrl: String(e.sourceUrl || "").trim() || emailSourceUrl,
      country,
      soleTrader: Boolean(e.soleTrader),
      conspicuousPublicationSource: String(e.conspicuousPublicationSource || "").trim(),
      guessed: Boolean(e.guessed)
    }
  };
}
function parseContactsCsv(text) {
  const rows = parseCsv(text);
  const entries = [];
  const errors = [];
  if (!rows.length) return { entries, errors: [{ line: 1, error: "No rows. Paste a header row and at least one contact." }] };
  const head = rows[0].map((h) => h.trim().toLowerCase());
  for (const need of ["pool_type", "company_name", "email"]) {
    if (!head.includes(need)) errors.push({ line: 1, error: `Header is missing ${need}` });
  }
  if (errors.length) return { entries, errors };
  const col = (r, name) => {
    const i = head.indexOf(name);
    return i < 0 ? "" : (r[i] ?? "").trim();
  };
  for (let i = 1; i < rows.length; i++) {
    if (entries.length + errors.length >= MAX_CONTACT_ROWS) {
      errors.push({ line: i + 1, error: `Only ${MAX_CONTACT_ROWS} rows per paste` });
      break;
    }
    const r = rows[i];
    const v = validateContact({
      poolType: col(r, "pool_type"),
      program: col(r, "program"),
      companyName: col(r, "company_name"),
      skillCluster: col(r, "skill_cluster"),
      contactName: col(r, "contact_name"),
      contactTitle: col(r, "contact_title"),
      email: col(r, "email"),
      emailSourceUrl: col(r, "email_source_url"),
      sourceUrl: col(r, "source_url"),
      country: col(r, "country"),
      soleTrader: truthy(col(r, "sole_trader")),
      conspicuousPublicationSource: col(r, "conspicuous_publication_source"),
      guessed: truthy(col(r, "guessed"))
    });
    if (v.ok) entries.push(v.entry);
    else errors.push({ line: i + 1, error: v.error });
  }
  return { entries, errors };
}
async function classifyContact(e, hasMx) {
  const sourced = !e.guessed && isPublicSourceUrl(e.emailSourceUrl) && emailFormatOk(e.email);
  const mxOk = sourced ? await hasMx(e.email) : void 0;
  return classifyEmail({ email: e.email, sourceUrl: e.emailSourceUrl, guessed: e.guessed, mxOk });
}
var prospectStatusFor = (s) => s === "verified" ? "verified" : "email_found";
var ON_SUPPRESSION_LIST = `exists (select 1 from staff_referral_suppressions s where s.workspace_id = $1 and s.email = lower($2))`;
var UPDATE_BY_KEY_SQL = `update staff_referral_prospects set
    email = $2, email_source_url = $6, email_verification_status = $7,
    contact_name = case when $8 <> '' then $8 else contact_name end,
    contact_title = case when $9 <> '' then $9 else contact_title end,
    country = case when $10 <> '' then $10 else country end,
    sole_trader = $11,
    conspicuous_publication_source = case when $12 <> '' then $12 else conspicuous_publication_source end,
    status = case when status in ('suppressed', 'skipped') then status
                  when ${ON_SUPPRESSION_LIST} then 'suppressed' else $13 end,
    suppression_reason = case when status <> 'suppressed' and ${ON_SUPPRESSION_LIST} then 'on suppression list' else suppression_reason end,
    updated_at = now()
  where workspace_id = $1 and pool_type = $3 and lower(company_name) = lower($4) and lower(source_url) = lower($5)
    and (email is null or lower(email) = lower($2))
  returning id`;
var INSERT_SQL = `insert into staff_referral_prospects
    (id, workspace_id, email, pool_type, company_name, source_url, email_source_url, email_verification_status,
     contact_name, contact_title, country, sole_trader, conspicuous_publication_source, status, suppression_reason,
     program, skill_cluster, payout_tier, source, source_tag, source_tags)
  values ($14, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12,
    case when ${ON_SUPPRESSION_LIST} then 'suppressed' else $13 end,
    case when ${ON_SUPPRESSION_LIST} then 'on suppression list' else '' end,
    $15, $16, $17, 'staff', 'staff', 'staff')
  on conflict (workspace_id, lower(email)) where email is not null do update set
    email_source_url = excluded.email_source_url,
    email_verification_status = excluded.email_verification_status,
    status = case when staff_referral_prospects.status in ('suppressed', 'skipped') then staff_referral_prospects.status
                  else excluded.status end,
    updated_at = now()
  returning id, (xmax = 0) as inserted`;
async function writeContact(q, e, status, newId) {
  const base = [
    ROB_REFERRALS_WORKSPACE,
    e.email,
    e.poolType,
    e.companyName,
    e.sourceUrl || e.emailSourceUrl || "",
    e.emailSourceUrl || "",
    status,
    e.contactName || "",
    e.contactTitle || "",
    e.country || "",
    Boolean(e.soleTrader),
    e.conspicuousPublicationSource || "",
    prospectStatusFor(status)
  ];
  const out = { companyName: e.companyName, email: e.email, status };
  try {
    const u = await q(UPDATE_BY_KEY_SQL, base);
    if (u.rows[0]) return { ...out, id: String(u.rows[0].id), action: "updated" };
    const tier = e.poolType === "expert" && clusterTier(e.skillCluster || "") || "25_100";
    const r = await q(INSERT_SQL, [...base, newId, e.program, e.skillCluster || "", tier]);
    return { ...out, id: String(r.rows[0].id), action: r.rows[0].inserted ? "inserted" : "merged" };
  } catch (err) {
    const code = err.code;
    if (code === "23514" && e.poolType === "creator") {
      return { ...out, error: "The creator pool is not set up in the database yet (PLAT-538 migration db/rcg_referral_programs.sql)." };
    }
    if (code === "23505") return { ...out, error: "This company and source URL already has a different email. Add the new contact with its own source URL." };
    throw err;
  }
}
var PERSIST_SQL = `update staff_referral_prospects set
    email = $3, email_source_url = $4, email_verification_status = $5,
    contact_name = case when contact_name = '' then $6 else contact_name end,
    contact_title = case when contact_title = '' then $7 else contact_title end,
    status = case when status in ('suppressed', 'skipped') then status
                  when ${ON_SUPPRESSION_LIST.replace("$2", "$3")} then 'suppressed' else $8 end,
    updated_at = now()
  where workspace_id = $1 and id = $2
  returning id, status, email_verification_status`;
async function persistVerifyResults(q, results) {
  const out = [];
  for (const r of results) {
    if (!r.email) {
      out.push({ id: r.id, skipped: "no email on the row" });
      continue;
    }
    try {
      const u = await q(PERSIST_SQL, [
        ROB_REFERRALS_WORKSPACE,
        r.id,
        r.email.toLowerCase(),
        r.sourceUrl || "",
        r.status,
        r.contactName || "",
        r.contactTitle || "",
        prospectStatusFor(r.status)
      ]);
      const row = u.rows[0];
      out.push(row ? { id: r.id, status: r.status, prospectStatus: String(row.status) } : { id: r.id, skipped: "row not found" });
    } catch (err) {
      if (err.code === "23505") out.push({ id: r.id, error: "That email is already on another pool row." });
      else throw err;
    }
  }
  return out;
}
function statusCounts(statuses) {
  const c = {};
  for (const s of statuses) c[s] = (c[s] ?? 0) + 1;
  return c;
}

// src/pool-verify-rows.ts
var PROGRAMS = ["defunct-company", "enterprise", "video-data", "expert"];
var POOL_PROGRAM = {
  defunct_data: "defunct-company",
  enterprise_data: "enterprise",
  video_data: "video-data"
};
var MAX_VERIFY_ROWS = 50;
function verifyProgramFor(p) {
  if (p.poolType === "expert" || p.poolType === "creator") return "expert";
  if (POOL_PROGRAM[p.program]) return POOL_PROGRAM[p.program];
  return PROGRAMS.includes(p.program) ? p.program : null;
}
function toDiscoveryRows(prospects) {
  const rows = [];
  const skipped = [];
  for (const p of prospects.slice(0, MAX_VERIFY_ROWS)) {
    const program = verifyProgramFor(p);
    if (!program) {
      skipped.push(p);
      continue;
    }
    const person = p.contactName.trim() ? { name: p.contactName.trim(), title: p.contactTitle.trim() } : null;
    rows.push({
      id: p.id,
      program,
      candidates: person ? [person] : [],
      expert: program === "expert" && person ? person : void 0,
      email: p.email,
      sourceUrl: p.emailSourceUrl.trim() || null,
      // A row saved as deduced (guessed or unsourced) stays deduced on every re-check (PLAT-537).
      guessed: p.emailVerificationStatus === "deduced"
    });
  }
  return { rows, skipped };
}

// src/rob-desk-log.ts
var import_social5 = require("@hskrg/social");
function robReferralsDeskInput(step, post, opts) {
  return (0, import_social5.deskStep)("referrals", step, {
    brand: "RCG",
    workspaceId: ROB_REFERRALS_WORKSPACE,
    objectId: post.id,
    channel: post.network,
    actor: opts.actor,
    request: opts.request ?? `${step[0].toUpperCase()}${step.slice(1)} ${post.network} post${post.scheduledAt ? ` for ${post.scheduledAt}` : ""}`,
    reason: opts.reason,
    of: opts.of,
    platformPostId: post.externalId || "",
    meta: opts.meta
  });
}
function robReferralsCancelInput(post, opts) {
  return {
    ...robReferralsDeskInput("scheduled", post, { actor: opts.actor }),
    action: "note",
    outcome: "info",
    request: `Cancelled by ${opts.actor}${opts.note ? `: ${opts.note.slice(0, 300)}` : ""}`,
    meta: { step: "cancelled" }
  };
}
function robFillObjectId(network) {
  return `rob-fill:${network || "all"}`;
}
function robFillDeskInputs(opts) {
  const base = { brand: "RCG", workspaceId: ROB_REFERRALS_WORKSPACE, actor: opts.actor };
  const out = opts.skipped.map(
    (s) => (0, import_social5.deskStep)("fill", "skipped", {
      ...base,
      objectId: robFillObjectId(s.slot.network),
      channel: s.slot.network,
      request: `Fill (${opts.mode}) skipped the ${s.slot.network} ${s.slot.format} slot for ${s.slot.scheduledAt}`,
      reason: s.reason,
      of: "drafted",
      meta: { mode: opts.mode, format: s.slot.format, scheduledAt: s.slot.scheduledAt }
    })
  );
  const skippedNets = new Set(opts.skipped.map((s) => s.slot.network));
  for (const network of opts.networks) {
    if (skippedNets.has(network)) continue;
    const mine = opts.drafted.filter((d) => d.network === network);
    out.push(
      (0, import_social5.deskStep)("fill", "drafted", {
        ...base,
        objectId: robFillObjectId(network),
        channel: network,
        request: `Fill (${opts.mode}) wrote ${mine.length} held ${network} draft${mine.length === 1 ? "" : "s"}`,
        meta: {
          mode: opts.mode,
          drafts: mine.length,
          referral: mine.filter((d) => d.source === "referral").length,
          ugc: mine.filter((d) => d.source === "ugc").length
        }
      })
    );
  }
  if (!opts.skipped.length) {
    out.push(
      (0, import_social5.deskStep)("fill", "drafted", {
        ...base,
        objectId: robFillObjectId(""),
        request: `Fill (${opts.mode}) ran cleanly: ${opts.drafted.length} held draft${opts.drafted.length === 1 ? "" : "s"}`,
        meta: { mode: opts.mode, drafts: opts.drafted.length }
      })
    );
  }
  return out;
}
function robFillBlockedInput(opts) {
  return (0, import_social5.deskStep)("fill", "skipped", {
    brand: "RCG",
    workspaceId: ROB_REFERRALS_WORKSPACE,
    actor: opts.actor,
    objectId: robFillObjectId(""),
    request: `Fill (${opts.mode}) wrote nothing`,
    reason: opts.reason,
    of: "drafted",
    meta: { mode: opts.mode }
  });
}
function robPoolContactsDeskInput(opts) {
  const summary = Object.entries(opts.counts).map(([k, n]) => `${n} ${k}`).join(", ") || "none";
  const what = opts.kind === "add" ? "Added or updated" : "Verified and saved";
  return {
    desk: "referrals",
    action: "note",
    outcome: "info",
    brand: "RCG",
    workspaceId: ROB_REFERRALS_WORKSPACE,
    objectId: `rob-pool:${opts.kind}`,
    actor: opts.actor,
    request: `${what} ${opts.ids.length} pool email${opts.ids.length === 1 ? "" : "s"} (${summary})${opts.errors ? `; ${opts.errors} not saved` : ""}`,
    meta: { step: `pool_${opts.kind}`, counts: opts.counts, ids: opts.ids.slice(0, 200), errors: opts.errors }
  };
}

// src/rob-native-connect.ts
var import_social6 = require("@hskrg/social");
var ROB_DESK_RETURN = "/staff?view=referrals";
var ALLOWED_HOSTS = /* @__PURE__ */ new Set(["hskrg.com", "www.hskrg.com", "platform.hskrg.com"]);
var ROB_CONNECT_ORIGIN = "https://hskrg.com";
var RCG_RETURN_ORIGIN = "https://robertcgregory.com";
var RCG_RETURN_PATHS = ["/staff/social/accounts"];
var RCG_ACCOUNTS_RETURN = `${RCG_RETURN_ORIGIN}/staff/social/accounts`;
function rcgReturnUrl(raw) {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!value || /[\u0000-\u001F\u007F\\]/.test(value)) return null;
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.origin !== RCG_RETURN_ORIGIN || url.username || url.password || url.port) return null;
  if (!RCG_RETURN_PATHS.includes(url.pathname) || url.search || url.hash) return null;
  return `${RCG_RETURN_ORIGIN}${url.pathname}`;
}
function robSafeReturn(raw) {
  return rcgReturnUrl(raw) ?? (0, import_social6.safeReturnPath)(raw, ROB_DESK_RETURN);
}
function robConnectStartUrl(channel, returnTo = RCG_ACCOUNTS_RETURN) {
  const url = new URL(`/api/staff/social/oauth/${channel}/start`, ROB_CONNECT_ORIGIN);
  url.searchParams.set("returnPath", robSafeReturn(returnTo));
  return url.toString();
}
function robConnectHostAllowed(host, env = process.env) {
  const h = host.trim().toLowerCase().split(":")[0];
  if (ALLOWED_HOSTS.has(h)) return true;
  return env.NODE_ENV !== "production" && (h === "localhost" || h === "127.0.0.1");
}
var ROB_STATE_SECRET_ENV_NAMES = [
  "STAFF_TOKEN_SECRET",
  "ACCOUNT_SESSION_SECRET",
  "HSKRG_GBP_CONNECT_SECRET",
  "CRON_SECRET"
];
function robStateSecret(env = process.env) {
  for (const name of ROB_STATE_SECRET_ENV_NAMES) {
    const v = env[name]?.trim();
    if (v) return v;
  }
  return "";
}
function robEnvState(name, env = process.env) {
  const v = env[name];
  if (v === void 0) return "missing";
  return v.trim() ? "present" : "empty";
}
var CHANNEL_ENV = {
  linkedin: { id: "LINKEDIN_CLIENT_ID", secret: "LINKEDIN_CLIENT_SECRET", label: "LinkedIn" },
  youtube: { id: "YOUTUBE_CLIENT_ID", secret: "YOUTUBE_CLIENT_SECRET", label: "YouTube" }
};
function robConnectEnvReport(env = process.env) {
  const vars = {};
  for (const c of Object.values(CHANNEL_ENV)) {
    vars[c.id] = robEnvState(c.id, env) === "present";
    vars[c.secret] = robEnvState(c.secret, env) === "present";
  }
  for (const name of ROB_STATE_SECRET_ENV_NAMES) vars[name] = robEnvState(name, env) === "present";
  return { vars, stateSecretPresent: Boolean(robStateSecret(env)) };
}
function robConnectConfigProblem(channel, env = process.env) {
  const c = CHANNEL_ENV[channel];
  const problems = [];
  for (const name of [c.id, c.secret]) {
    const st = robEnvState(name, env);
    if (st !== "present") problems.push(`${name} is ${st === "missing" ? "not set" : "set but empty"}`);
  }
  if (problems.length) return `${c.label} app credentials are not usable on this deploy: ${problems.join("; ")}.`;
  if (!robStateSecret(env)) {
    const states = ROB_STATE_SECRET_ENV_NAMES.map((n) => `${n} ${robEnvState(n, env) === "missing" ? "not set" : "empty"}`);
    return `${c.label} client credentials are present, but no connect-state signing secret is available (${states.join(", ")}).`;
  }
  return null;
}
function robCallbackUri(channel, origin) {
  return `${origin}/api/staff/social/oauth/${channel}/callback`;
}
function robLinkedInScopes() {
  return import_social6.LINKEDIN_HSKRGCO_SCOPES;
}
function robYouTubeScopes(env = process.env) {
  return (0, import_social6.youtubeConnectScopes)(env);
}
function robAppCredentials(channel, env = process.env) {
  return (0, import_social6.resolveAppCredentials)(channel === "linkedin" ? "linkedin_main" : "google_youtube", env);
}
function signRobConnectState(input, secret, now = Date.now()) {
  const state = {
    kind: "rob-native",
    channel: input.channel,
    workspace: ROB_REFERRALS_WORKSPACE,
    email: input.email.trim().toLowerCase(),
    host: input.host.trim().toLowerCase().split(":")[0],
    returnPath: robSafeReturn(input.returnPath)
  };
  return (0, import_social6.signState)(state, secret, now, import_social6.OAUTH_STATE_TTL_MS);
}
function checkRobConnectState(opts) {
  if (!opts.sessionEmail) return { ok: false, reason: "signed_out" };
  const state = (0, import_social6.verifyState)(opts.token, opts.secret, opts.now);
  if (!state || state.kind !== "rob-native" || state.channel !== opts.channel || state.workspace !== ROB_REFERRALS_WORKSPACE) {
    return { ok: false, reason: "invalid_state" };
  }
  const host = opts.host.trim().toLowerCase().split(":")[0];
  if (!robConnectHostAllowed(host) || state.host !== host) return { ok: false, reason: "wrong_host" };
  if (state.email !== opts.sessionEmail.trim().toLowerCase()) return { ok: false, reason: "wrong_user" };
  return { ok: true, state };
}
function robDeskUrl(origin, returnPath, params) {
  const rcg = rcgReturnUrl(returnPath);
  if (rcg) {
    const url2 = new URL(rcg);
    for (const [k, v] of Object.entries(params)) url2.searchParams.set(k, v);
    return url2;
  }
  const url = new URL((0, import_social6.safeReturnPath)(returnPath, ROB_DESK_RETURN), origin);
  if (!url.searchParams.has("view")) url.searchParams.set("view", "referrals");
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  return url;
}

// src/importers/types.ts
var CONTACT_UA = "hskrg-rob-referrals/1.0 (+https://hskrg.com; ops@hskrg.com)";
var ROBOTS_AGENT = "hskrg-rob-referrals";
function angleFor(cluster) {
  return `Your public work in ${cluster.replace(/_/g, " ")} looks like a fit for expert review work.`;
}
var str = (v) => typeof v === "string" ? v.trim() : "";
var runCursor = (now = Date.now()) => Math.floor(now / 864e5);
var cursorDate = (cursor) => new Date(cursor * 864e5).toISOString().slice(0, 10);
function rotate(list, cursor, take, maxLaps = 20) {
  if (!list.length) return { items: [], lap: 0 };
  const n = Math.min(Math.max(1, take), list.length);
  const start = Math.max(0, Math.floor(cursor)) * n;
  const items = [];
  for (let i = 0; i < n; i++) items.push(list[(start + i) % list.length]);
  return { items, lap: Math.floor(start / list.length) % Math.max(1, maxLaps) };
}
function wrappedPage(lap, perPage, total) {
  if (!(total > 0) || perPage <= 0) return null;
  const page = lap % Math.ceil(total / perPage);
  return page === lap ? null : page;
}
var pageFor = (cursor, maxPages) => Math.max(0, Math.floor(cursor)) % Math.max(1, maxPages);
var SAM_KEY_ENVS = ["SAM_GOV_API_KEY", "SAM_API_KEY"];
var samApiKey = (env) => readEnvAny(env, SAM_KEY_ENVS);
function countingFetch(fetchJson) {
  const stats = { requests: 0, failed: 0 };
  return {
    stats,
    fetchJson: async (url, init) => {
      stats.requests++;
      const out = await fetchJson(url, init).catch(() => null);
      if (out == null) stats.failed++;
      return out;
    }
  };
}

// src/importers/europepmc.ts
var import_contracts2 = require("@hskrg/contracts");

// src/importers/contact.ts
var import_contracts = require("@hskrg/contracts");
var obj = (v) => v && typeof v === "object" ? v : {};
var arr = (v) => Array.isArray(v) ? v : [];
var COUNTRY_NAMES = {
  "usa": "US",
  "u.s.a": "US",
  "us": "US",
  "u.s": "US",
  "united states": "US",
  "united states of america": "US",
  "uk": "GB",
  "u.k": "GB",
  "united kingdom": "GB",
  "england": "GB",
  "scotland": "GB",
  "wales": "GB",
  "northern ireland": "GB",
  "ireland": "IE",
  "republic of ireland": "IE",
  "india": "IN",
  "canada": "CA",
  "australia": "AU",
  "new zealand": "NZ",
  "france": "FR",
  "singapore": "SG",
  "germany": "DE",
  "deutschland": "DE",
  "netherlands": "NL",
  "the netherlands": "NL",
  "spain": "ES",
  "italy": "IT",
  "portugal": "PT",
  "belgium": "BE",
  "austria": "AT",
  "switzerland": "CH",
  "sweden": "SE",
  "norway": "NO",
  "denmark": "DK",
  "finland": "FI",
  "poland": "PL",
  "greece": "GR",
  "turkey": "TR",
  "israel": "IL",
  "china": "CN",
  "pr china": "CN",
  "people's republic of china": "CN",
  "japan": "JP",
  "south korea": "KR",
  "republic of korea": "KR",
  "korea": "KR",
  "taiwan": "TW",
  "hong kong": "HK",
  "brazil": "BR",
  "mexico": "MX",
  "south africa": "ZA",
  "saudi arabia": "SA",
  "iran": "IR",
  "egypt": "EG",
  "nigeria": "NG",
  "pakistan": "PK",
  "malaysia": "MY",
  "indonesia": "ID",
  "thailand": "TH"
};
var EMAIL_TAIL = /\s*(electronic address|e-?mail)s?\s*:?.*$/i;
var EMAIL_ANYWHERE = /[^\s,;]+@[^\s,;]+/g;
function affiliationParts(affiliation) {
  return String(affiliation || "").replace(EMAIL_TAIL, "").replace(EMAIL_ANYWHERE, "").split(/[,;]/).map((p) => p.trim().replace(/\.+$/, "").trim()).filter(Boolean);
}
function countryFromAffiliation(affiliation) {
  const parts = affiliationParts(affiliation);
  for (const p of parts.slice(-2).reverse()) {
    const key = p.toLowerCase().replace(/\.$/, "").replace(/^\d[\d\s-]*\s+/, "").trim();
    if (COUNTRY_NAMES[key]) return COUNTRY_NAMES[key];
  }
  return "";
}
var ORG_STRONG = /\b(universit|institut|college|polytechnic|hochschule|academy|akadem)/i;
var ORG_WEAK = /\b(hospital|clinic|laborator|center|centre|school|foundation|agency|ministry|company|corporation|inc|ltd|llc|gmbh)\b/i;
function organizationFromAffiliation(affiliation) {
  const parts = affiliationParts(affiliation);
  return parts.find((p) => ORG_STRONG.test(p)) || parts.find((p) => ORG_WEAK.test(p)) || "";
}
var fold = (s) => s.normalize("NFKD").replace(/[^a-zA-Z]/g, "").toLowerCase();
function emailMatchesName(email, name) {
  const local = fold(String(email || "").split("@")[0] || "");
  const words = String(name || "").trim().split(/\s+/).map(fold).filter(Boolean);
  if (!local || words.length < 2) return false;
  const family = words[words.length - 1];
  const given = words[0];
  if (family.length >= 3 && local.includes(family)) return true;
  return given.length >= 3 && local.includes(given) && local.includes(family.slice(0, 1));
}
function contactBudget(ctx, now = Date.now) {
  let left = ctx.maxContacts ?? 20;
  return () => {
    if (left <= 0) return false;
    if (ctx.deadline != null && now() >= ctx.deadline) return false;
    left--;
    return true;
  };
}
var orcidRecordUrl = (orcidId) => `https://orcid.org/${orcidId}`;
function orcidIdOf(v) {
  const m = str(v).match(/\d{4}-\d{4}-\d{4}-\d{3}[\dX]/i);
  return m ? m[0].toUpperCase() : "";
}
async function orcidPerson(orcidId, ctx) {
  const data = await ctx.fetchJson(`https://pub.orcid.org/v3.0/${orcidId}/person`, {
    headers: { accept: "application/json", "user-agent": CONTACT_UA }
  });
  if (!data) return null;
  const d = obj(data);
  const emails = arr(obj(d.emails).email).map((e) => str(obj(e).email).toLowerCase()).filter((e) => (0, import_contracts.extractEmails)(e).length === 1);
  const country = str(obj(obj(arr(obj(d.addresses).address)[0]).country).value).toUpperCase().slice(0, 2);
  const urls = arr(obj(d["researcher-urls"])["researcher-url"]).map((u) => str(obj(obj(u).url).value)).filter((u) => /^https?:\/\//i.test(u));
  return { emails, country, urls };
}
var SKIP_HOSTS = /(^|\.)(orcid\.org|linkedin\.com|twitter\.com|x\.com|facebook\.com|instagram\.com|researchgate\.net|academia\.edu|google\.com|youtube\.com|github\.com|scopus\.com|webofscience\.com|publons\.com|clarivate\.com)$/i;
async function profilePageEmail(url, personName, ctx) {
  if (!ctx.fetchText) return null;
  let u;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".") || SKIP_HOSTS.test(u.hostname)) return null;
  const robots = await ctx.fetchText(`${u.origin}/robots.txt`);
  if (!robots) return null;
  if (robots.ok) {
    if (!(0, import_contracts.robotsAllows)(robots.text, u.pathname || "/", ROBOTS_AGENT)) return null;
  } else if (robots.status !== 404) return null;
  const page = await ctx.fetchText(u.toString());
  if (!page?.ok) return null;
  const email = (0, import_contracts.extractEmails)(page.text.slice(0, 6e5)).find((e) => emailMatchesName(e, personName));
  return email ? { email, emailSourceUrl: u.toString() } : null;
}
async function orcidContact(orcidId, personName, ctx, opts = {}) {
  const person = await orcidPerson(orcidId, ctx);
  if (!person) return null;
  if (person.emails[0]) return { email: person.emails[0], emailSourceUrl: orcidRecordUrl(orcidId), country: person.country };
  for (const url of person.urls.slice(0, opts.pages ?? 2)) {
    const hit = await profilePageEmail(url, personName, ctx);
    if (hit) return { ...hit, country: person.country };
  }
  return { country: person.country };
}

// src/importers/europepmc.ts
var API = "https://www.ebi.ac.uk/europepmc/webservices/rest/search";
var EUROPEPMC_QUERIES = [
  { cluster: "education_assessment", q: '"educational assessment" OR "educational measurement" OR psychometrics OR "formative assessment"' },
  { cluster: "aerospace_cnc", q: '"CNC machining" OR "computer numerical control" OR "aerospace manufacturing"' },
  { cluster: "autodesk_fusion_cam", q: '"computer-aided manufacturing" OR "toolpath"' }
];
var EUROPEPMC_LAG_DAYS = 14;
var EUROPEPMC_WINDOW_DAYS = 3;
var pubmedUrl = (pmid) => `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
var obj2 = (v) => v && typeof v === "object" ? v : {};
var arr2 = (v) => Array.isArray(v) ? v : [];
function europePmcWindow(cursor) {
  const to = cursor - EUROPEPMC_LAG_DAYS;
  return { from: cursorDate(to - (EUROPEPMC_WINDOW_DAYS - 1)), to: cursorDate(to) };
}
var europepmc = {
  source: { id: "europepmc", band: "research" },
  async run({ fetchJson, perQuery, cursor }) {
    const { from, to } = europePmcWindow(cursor);
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const { cluster, q } of EUROPEPMC_QUERIES) {
      const query = `(${q}) AND FIRST_PDATE:[${from} TO ${to}] AND SRC:MED`;
      const url = `${API}?query=${encodeURIComponent(query)}&resultType=core&format=json&pageSize=${Math.min(Math.max(perQuery, 25), 100)}`;
      const data = await fetchJson(url, { headers: { accept: "application/json", "user-agent": CONTACT_UA } });
      let taken = 0;
      for (const r of arr2(obj2(obj2(data).resultList).result)) {
        const paper = obj2(r);
        const pmid = str(paper.pmid);
        if (!/^\d+$/.test(pmid)) continue;
        for (const a of arr2(obj2(paper.authorList).author)) {
          if (taken >= perQuery) break;
          const author = obj2(a);
          const name = `${str(author.firstName)} ${str(author.lastName)}`.trim();
          if (!str(author.firstName) || !str(author.lastName)) continue;
          const affiliation = arr2(obj2(author.authorAffiliationDetailsList).authorAffiliation).map((x) => str(obj2(x).affiliation)).find((x) => x.includes("@"));
          if (!affiliation) continue;
          const email = (0, import_contracts2.extractEmails)(affiliation)[0];
          if (!email || seen.has(email)) continue;
          seen.add(email);
          const orcid2 = str(obj2(author.authorId).type).toUpperCase() === "ORCID" ? orcidIdOf(obj2(author.authorId).value) : "";
          out.push({
            skillCluster: cluster,
            payoutTier: clusterTier(cluster),
            companyName: organizationFromAffiliation(affiliation),
            contactName: name,
            role: "Researcher",
            country: countryFromAffiliation(affiliation),
            email,
            emailSourceUrl: pubmedUrl(pmid),
            // One row per person: their ORCID record when the paper gives it, else the paper plus their name.
            sourceUrl: orcid2 ? orcidRecordUrl(orcid2) : `${pubmedUrl(pmid)}#${encodeURIComponent(name)}`,
            sourceTag: "europepmc",
            outreachAngle: angleFor(cluster)
          });
          taken++;
        }
      }
    }
    return out;
  }
};

// src/importers/openalex.ts
var API2 = "https://api.openalex.org";
var OPENALEX_QUERIES = [
  { cluster: "education_assessment", q: "educational assessment learning measurement" },
  { cluster: "aerospace_cnc", q: "aerospace CNC machining" },
  { cluster: "senior_researcher", q: "systematic review" },
  { cluster: "education_assessment", q: "psychometrics educational testing" },
  { cluster: "autodesk_fusion_cam", q: "computer aided manufacturing toolpath" },
  { cluster: "senior_researcher", q: "randomized controlled trial" }
];
var OPENALEX_PER_RUN = 3;
var OPENALEX_MAX_PAGES = 40;
var OPENALEX_MIN_CITATIONS = 50;
var obj3 = (v) => v && typeof v === "object" ? v : {};
var arr3 = (v) => Array.isArray(v) ? v : [];
var openalex = {
  source: { id: "openalex", band: "research" },
  async run(ctx) {
    const { fetchJson, env, perQuery, cursor } = ctx;
    const mailto = encodeURIComponent(env.OPENALEX_MAILTO || "ops@hskrg.com");
    const key = str(env.OPENALEX_API_KEY) ? `&api_key=${encodeURIComponent(str(env.OPENALEX_API_KEY))}` : "";
    const { items, lap } = rotate(OPENALEX_QUERIES, cursor, OPENALEX_PER_RUN, OPENALEX_MAX_PAGES);
    const mayLookUp = contactBudget(ctx);
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const { cluster, q } of items) {
      const pageUrl = (page) => `${API2}/works?search=${encodeURIComponent(q)}&filter=cited_by_count:%3E${OPENALEX_MIN_CITATIONS},type:article&sort=cited_by_count:desc&select=id,authorships&per-page=${perQuery}&page=${page + 1}&mailto=${mailto}${key}`;
      let data = await fetchJson(pageUrl(lap), { headers: { "user-agent": CONTACT_UA } });
      const wrap = data && !data.results?.length ? wrappedPage(lap, perQuery, Number(data.meta?.count) || 0) : null;
      if (wrap != null) data = await fetchJson(pageUrl(wrap), { headers: { "user-agent": CONTACT_UA } });
      for (const work of data?.results ?? []) {
        const authorships = arr3(work.authorships).map(obj3);
        const picks = [authorships[authorships.length - 1], ...authorships.filter((a) => a.is_corresponding === true)].filter(Boolean);
        for (const a of picks) {
          const author = obj3(a.author);
          const name = str(author.display_name);
          const id = str(author.id);
          if (!name || !id || seen.has(id)) continue;
          seen.add(id);
          const inst = obj3(arr3(a.institutions)[0]);
          const row = {
            skillCluster: cluster,
            payoutTier: clusterTier(cluster),
            companyName: str(inst.display_name),
            contactName: name,
            role: "Researcher",
            country: str(inst.country_code).toUpperCase().slice(0, 2),
            sourceUrl: id,
            sourceTag: "openalex",
            outreachAngle: angleFor(cluster)
          };
          const orcid2 = orcidIdOf(author.orcid);
          if (orcid2 && mayLookUp()) {
            const c = await orcidContact(orcid2, name, ctx, { pages: 1 });
            if (c?.email) {
              row.email = c.email;
              row.emailSourceUrl = c.emailSourceUrl;
            }
            if (!row.country && c?.country) row.country = c.country;
          }
          out.push(row);
        }
      }
    }
    return out;
  }
};

// src/importers/orcid.ts
var API3 = "https://pub.orcid.org/v3.0/expanded-search/";
var ORCID_QUERIES = [
  { cluster: "education_assessment", q: 'keyword:"educational assessment"' },
  { cluster: "senior_researcher", q: 'keyword:"principal investigator"' },
  { cluster: "education_assessment", q: "keyword:psychometrics" },
  { cluster: "aerospace_cnc", q: "keyword:machining" },
  { cluster: "saas_contracts", q: 'keyword:"contract law"' },
  { cluster: "federal_procurement", q: 'keyword:"public procurement"' },
  { cluster: "education_assessment", q: 'keyword:"educational measurement"' },
  { cluster: "aerospace_cnc", q: 'keyword:"aerospace engineering"' },
  { cluster: "investment_funds", q: 'keyword:"securities law"' },
  { cluster: "humanitarian_aid", q: 'keyword:"humanitarian aid"' },
  { cluster: "education_assessment", q: 'keyword:"formative assessment"' },
  { cluster: "autodesk_fusion_cam", q: 'keyword:"computer-aided manufacturing"' },
  { cluster: "transactional", q: 'keyword:"commercial law"' },
  { cluster: "intelligence_analyst", q: 'keyword:"intelligence analysis"' },
  { cluster: "senior_researcher", q: 'keyword:"professor emeritus"' },
  { cluster: "in_house_counsel", q: 'keyword:"corporate law"' }
];
var ORCID_PUBLIC_EMAIL = "email:*@*";
var ORCID_PER_RUN = 4;
var ORCID_MAX_PAGES = 20;
var orcid = {
  source: { id: "orcid", band: ["research", "legal", "federal"] },
  async run(ctx) {
    const { fetchJson, perQuery, cursor, band } = ctx;
    const queries = ORCID_QUERIES.filter((q) => !band || band === "all" || SPECIALIST_CLUSTERS[q.cluster].band === band);
    const { items, lap } = rotate(queries, cursor, ORCID_PER_RUN, ORCID_MAX_PAGES);
    const mayLookUp = contactBudget(ctx);
    const out = [];
    for (const { cluster, q } of items) {
      const pageUrl = (page) => `${API3}?q=${encodeURIComponent(`${ORCID_PUBLIC_EMAIL} AND ${q}`)}&rows=${perQuery}&start=${page * perQuery}`;
      const headers = { accept: "application/json", "user-agent": CONTACT_UA };
      let data = await fetchJson(pageUrl(lap), { headers });
      const wrap = data && !data["expanded-result"]?.length ? wrappedPage(lap, perQuery, Number(data["num-found"]) || 0) : null;
      if (wrap != null) data = await fetchJson(pageUrl(wrap), { headers });
      for (const r of data?.["expanded-result"] ?? []) {
        const id = orcidIdOf(r["orcid-id"]);
        const name = `${str(r["given-names"])} ${str(r["family-names"])}`.trim();
        if (!id || !name) continue;
        const inst = r["institution-name"]?.[0];
        const email = (r.email ?? []).map((e) => str(e).toLowerCase()).find((e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e));
        const person = mayLookUp() ? await orcidPerson(id, ctx) : null;
        out.push({
          skillCluster: cluster,
          payoutTier: clusterTier(cluster),
          companyName: str(inst),
          contactName: name,
          role: SPECIALIST_CLUSTERS[cluster].band === "research" ? "Researcher" : "Specialist",
          country: person?.country || "",
          ...email ? { email, emailSourceUrl: orcidRecordUrl(id) } : {},
          sourceUrl: orcidRecordUrl(id),
          sourceTag: "orcid",
          outreachAngle: angleFor(cluster)
        });
      }
    }
    return out;
  }
};

// src/importers/public-directories.ts
var BLOCKED_DIRECTORIES = [
  { id: "edgar-counsel", band: "legal", blocked: "removed (PLAT-875): SEC full-text search returns the filing company, not a named person, so its rows were never experts" },
  { id: "state-bar-directories", band: "legal", blocked: "no documented bulk API; terms forbid harvesting or login required. Confirm per state before enabling" },
  { id: "law-firm-team-pages", band: "legal", blocked: "waiting on Rob: crawl only where the site robots file allows" },
  { id: "veteran-federal-association-portals", band: "federal", blocked: "membership portals and logins" },
  { id: "think-tank-rosters", band: "federal", blocked: "no public dump or API confirmed" },
  { id: "aerospace-cad-trade-rosters", band: "research", blocked: "no freely downloadable or API-backed roster confirmed" }
];
var publicDirectories = BLOCKED_DIRECTORIES.map((source) => ({ source, run: async () => [] }));

// src/importers/sam-federal.ts
var API4 = "https://api.sam.gov/entity-information/v3/entities";
var SAM_FEDERAL_NAICS = ["541611", "541990", "541618", "541690"];
var SAM_MAX_PAGES = 50;
var obj4 = (v) => v && typeof v === "object" ? v : {};
var samFederal = {
  source: { id: "sam-federal", band: "federal", requiresEnv: SAM_KEY_ENVS },
  async run({ fetchJson, env, perQuery, cursor }) {
    const key = encodeURIComponent(samApiKey(env));
    const { items, lap } = rotate(SAM_FEDERAL_NAICS, cursor, 1, SAM_MAX_PAGES);
    const url = `${API4}?api_key=${key}&registrationStatus=A&primaryNaicsCode=${items[0]}&samRegistered=Yes&includeSections=entityRegistration,coreData,pointsOfContact&page=${pageFor(lap, SAM_MAX_PAGES)}&size=${Math.min(perQuery, 10)}`;
    const data = await fetchJson(url, { headers: { "user-agent": CONTACT_UA } });
    const out = [];
    for (const e of data?.entityData ?? []) {
      const reg = obj4(e.entityRegistration);
      const pocs = obj4(e.pointsOfContact);
      const poc = [obj4(pocs.governmentBusinessPOC), obj4(pocs.electronicBusinessPOC)].find((p) => str(p.firstName) && str(p.lastName));
      const company = str(reg.legalBusinessName);
      const uei = str(reg.ueiSAM);
      if (!company || !uei || !poc) continue;
      out.push({
        skillCluster: "federal_procurement",
        payoutTier: clusterTier("federal_procurement"),
        companyName: company,
        contactName: `${str(poc.firstName)} ${str(poc.lastName)}`,
        role: str(poc.title) || "Federal contractor",
        country: str(obj4(obj4(e.coreData).physicalAddress).countryCode).toUpperCase().slice(0, 2),
        sourceUrl: `https://sam.gov/entity/${uei}`,
        sourceTag: "sam-federal",
        outreachAngle: angleFor("federal_procurement")
      });
    }
    return out;
  }
};

// src/importers/index.ts
var SPECIALIST_IMPORTERS = [europepmc, orcid, openalex, samFederal, ...publicDirectories];
async function runExpertImporters(opts) {
  const bucket = opts.bucket ?? "specialists";
  if (bucket === "volume") {
    const reason = opts.volumeOptIn ? "no volume importers are implemented" : "volume bucket is off by default";
    return { rows: [], reports: [{ id: "volume", status: "skipped", reason }], dropped: 0 };
  }
  const { run, reports } = planSources(
    SPECIALIST_IMPORTERS.map((i) => i.source),
    opts.band ?? "all",
    opts.env
  );
  const byId = new Map(SPECIALIST_IMPORTERS.map((i) => [i.source.id, i]));
  const collected = [];
  for (const s of run) {
    const r = reports.find((x) => x.id === s.id);
    const counted = countingFetch(opts.fetchJson);
    try {
      const rows = await byId.get(s.id).run({
        fetchJson: counted.fetchJson,
        env: opts.env,
        perQuery: opts.perQuery ?? 25,
        cursor: opts.cursor ?? runCursor(),
        band: opts.band ?? "all",
        fetchText: opts.fetchText,
        deadline: opts.deadline,
        maxContacts: opts.maxContacts
      });
      collected.push(...rows);
      r.rows = rows.length;
    } catch (e) {
      r.status = "skipped";
      r.reason = `error: ${e instanceof Error ? e.message : "unknown"}`;
    }
    r.requests = counted.stats.requests;
    r.failed = counted.stats.failed;
    if (r.status === "run" && counted.stats.failed) {
      r.reason = `${counted.stats.failed} of ${counted.stats.requests} requests got no answer (HTTP error, rate limit or timeout)`;
    }
  }
  const { kept, dropped } = admitExperts(collected, { bucket: "specialists", requirePerson: true });
  return { rows: opts.limit ? kept.slice(0, opts.limit) : kept, reports, dropped: dropped.length };
}

// src/importers/company-rules.ts
var HEADCOUNT_FLOOR = { defunct_data: 30, enterprise_data: 30, video_data: 3 };
var BLOCKED_COUNTRIES = ["DE", "NL"];
var WESTERN_COUNTRIES = [
  "US",
  "CA",
  "GB",
  "IE",
  "AU",
  "NZ",
  "FR",
  "ES",
  "IT",
  "PT",
  "BE",
  "AT",
  "CH",
  "LU",
  "SE",
  "NO",
  "DK",
  "FI",
  "IS"
];
var PHYSICAL_WORK_NAICS_PREFIXES = ["23", "31", "32", "33", "42", "44", "45", "48", "49", "56", "62", "72", "81"];
function admitCompany(c) {
  if (!c.companyName.trim() || !c.sourceUrl.trim()) return { ok: false, reason: "missing name or source URL" };
  const country = (c.country || "").trim().toUpperCase();
  if (BLOCKED_COUNTRIES.includes(country)) return { ok: false, reason: `country ${country} is never emailed` };
  if (country === "GB" && c.soleTrader) return { ok: false, reason: "UK sole trader" };
  if (c.program === "defunct_data" && c.status !== "defunct") return { ok: false, reason: "defunct program needs a closed entity" };
  if (c.program !== "defunct_data" && c.status !== "active") return { ok: false, reason: "program needs an active company" };
  if (c.program === "enterprise_data" && country && !WESTERN_COUNTRIES.includes(country)) {
    return { ok: false, reason: `country ${country} is outside US and Western markets` };
  }
  if (c.program === "video_data" && c.naics && !PHYSICAL_WORK_NAICS_PREFIXES.some((p) => c.naics.startsWith(p))) {
    return { ok: false, reason: `NAICS ${c.naics} is not hands-on physical work` };
  }
  if (c.headcount != null && c.headcount < HEADCOUNT_FLOOR[c.program]) {
    return { ok: false, reason: `headcount ${c.headcount} under ${HEADCOUNT_FLOOR[c.program]}` };
  }
  return { ok: true };
}
var ANGLE = {
  defunct_data: "Records and process documentation from a company that has closed can still be put to use through a data partnership.",
  enterprise_data: "Process and documentation heavy operations can contribute to a data partnership.",
  video_data: "Day-to-day hands-on work can be recorded as footage for a data collection partnership."
};
function toPoolInput(c) {
  const hasContact = Boolean(c.contactName?.trim() || c.contactTitle?.trim());
  return {
    poolType: "company",
    program: c.program,
    companyName: c.companyName.trim(),
    companyStatus: c.status,
    estimatedHeadcount: c.headcount != null ? `${c.headcount}+` : "unverified",
    location: c.location || "",
    country: (c.country || "").toUpperCase(),
    soleTrader: Boolean(c.soleTrader),
    contactName: c.contactName || "",
    contactTitle: c.contactTitle || "",
    status: hasContact ? "contact_mapped" : "sourced",
    source: c.sourceTag,
    sourceUrl: c.sourceUrl,
    sourceTag: c.sourceTag,
    outreachAngle: ANGLE[c.program]
  };
}

// src/importers/company-sources.ts
var obj5 = (v) => v && typeof v === "object" ? v : {};
var arr4 = (v) => Array.isArray(v) ? v : [];
var hdr = { headers: { "user-agent": CONTACT_UA } };
var OPENCORPORATES_MAX_PAGES = 30;
var OC = "https://api.opencorporates.com/v0.4/companies/search";
function ocRows(data, program, status, cap) {
  const out = [];
  for (const item of arr4(obj5(obj5(data).results).companies).slice(0, cap)) {
    const c = obj5(obj5(item).company);
    const name = str(c.name);
    const url = str(c.opencorporates_url);
    const jur = str(c.jurisdiction_code).toLowerCase();
    if (!name || !url) continue;
    out.push({
      program,
      companyName: name,
      status,
      location: str(c.registered_address_in_full),
      country: jur.split("_")[0].toUpperCase(),
      contactTitle: "Registered officer (see source)",
      sourceUrl: url,
      sourceTag: "opencorporates"
    });
  }
  return out;
}
var openCorporates = {
  id: "opencorporates",
  programs: ["defunct_data", "video_data"],
  requiresEnv: "OPENCORPORATES_API_KEY",
  async run({ fetchJson, env, perQuery, cursor = 0 }) {
    const tok = `&api_token=${encodeURIComponent(env.OPENCORPORATES_API_KEY || "")}`;
    const n = Math.min(perQuery, 30);
    const page = pageFor(cursor, OPENCORPORATES_MAX_PAGES) + 1;
    const dissolved = await fetchJson(`${OC}?q=&inactive=true&current_status=Dissolved&country_code=us&per_page=${n}&page=${page}${tok}`, hdr);
    const active = await fetchJson(`${OC}?q=contractor&inactive=false&country_code=us&per_page=${n}&page=${page}${tok}`, hdr);
    return [...ocRows(dissolved, "defunct_data", "defunct", n), ...ocRows(active, "video_data", "active", n)];
  }
};
var EFTS = "https://efts.sec.gov/LATEST/search-index";
var EDGAR_DEREG_QUERIES = [
  { q: '"plan of liquidation" dissolution', forms: "15-12G,15-12B,15-15D" },
  { q: '"plan of dissolution"', forms: "8-K" },
  { q: '"plan of liquidation and dissolution"', forms: "8-K,DEF 14A" },
  { q: '"certificate of dissolution"', forms: "8-K" }
];
var EDGAR_WINDOW_DAYS = 45;
var edgarDeregistrations = {
  id: "edgar-deregistrations",
  programs: ["defunct_data"],
  async run({ fetchJson, perQuery, cursor = 0 }) {
    const { items, lap } = rotate(EDGAR_DEREG_QUERIES, cursor, 1, 12);
    const end = cursor - lap * EDGAR_WINDOW_DAYS;
    const range = cursor > 0 ? `&dateRange=custom&startdt=${cursorDate(end - EDGAR_WINDOW_DAYS)}&enddt=${cursorDate(end)}` : "";
    const data = await fetchJson(`${EFTS}?q=${encodeURIComponent(items[0].q)}&forms=${encodeURIComponent(items[0].forms)}${range}`, hdr);
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const h of arr4(obj5(obj5(data).hits).hits).slice(0, perQuery)) {
      const src = obj5(obj5(h)._source);
      const name = str(arr4(src.display_names)[0]).replace(/\s*\(CIK[^)]*\)\s*$/i, "");
      const cik = str(arr4(src.ciks)[0]);
      if (!name || !cik || seen.has(cik)) continue;
      seen.add(cik);
      out.push({
        program: "defunct_data",
        companyName: name,
        status: "defunct",
        country: "US",
        contactTitle: "Former officer (see filing)",
        sourceUrl: `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=${cik}`,
        sourceTag: "edgar-deregistrations"
      });
    }
    return out;
  }
};
var SAM = "https://api.sam.gov/entity-information/v3/entities";
var SAM_QUERIES = [
  { program: "enterprise_data", naics: "493110" },
  { program: "video_data", naics: "238220" },
  { program: "enterprise_data", naics: "561110" },
  { program: "video_data", naics: "561720" }
];
var SAM_COMPANY_MAX_PAGES = 50;
var samGov = {
  id: "sam-gov",
  programs: ["enterprise_data", "video_data"],
  requiresEnv: SAM_KEY_ENVS,
  async run({ fetchJson, env, perQuery, cursor = 0 }) {
    const key = encodeURIComponent(samApiKey(env));
    const out = [];
    const { items, lap } = rotate(SAM_QUERIES, cursor, 2, SAM_COMPANY_MAX_PAGES);
    for (const q of items) {
      const data = await fetchJson(
        `${SAM}?api_key=${key}&registrationStatus=A&samRegistered=Yes&primaryNaicsCode=${q.naics}&includeSections=entityRegistration,coreData,pointsOfContact&page=${lap}&size=${Math.min(perQuery, 10)}`,
        hdr
      );
      for (const e of arr4(obj5(data).entityData)) {
        const reg = obj5(obj5(e).entityRegistration);
        const addr = obj5(obj5(obj5(e).coreData).physicalAddress);
        const poc = obj5(obj5(obj5(e).pointsOfContact).governmentBusinessPOC);
        const name = str(reg.legalBusinessName);
        const uei = str(reg.ueiSAM);
        if (!name || !uei) continue;
        out.push({
          program: q.program,
          companyName: name,
          status: "active",
          naics: q.naics,
          location: [str(addr.city), str(addr.stateOrProvinceCode)].filter(Boolean).join(", "),
          country: str(addr.countryCode).slice(0, 2),
          contactName: [str(poc.firstName), str(poc.lastName)].filter(Boolean).join(" "),
          contactTitle: str(poc.title),
          sourceUrl: `https://sam.gov/entity/${uei}`,
          sourceTag: "sam-gov"
        });
      }
    }
    return out;
  }
};
var COURTLISTENER_WINDOW_DAYS = 7;
var courtListenerRecap = {
  id: "courtlistener-recap",
  programs: ["defunct_data"],
  requiresEnv: "COURTLISTENER_TOKEN",
  async run({ fetchJson, env, perQuery, cursor = 0 }) {
    const headers = { "user-agent": CONTACT_UA, authorization: `Token ${env.COURTLISTENER_TOKEN}` };
    const window = cursor > 0 ? `&filed_after=${cursorDate(cursor - COURTLISTENER_WINDOW_DAYS)}&filed_before=${cursorDate(cursor)}` : "";
    const data = await fetchJson(
      `https://www.courtlistener.com/api/rest/v4/search/?type=r&q=${encodeURIComponent('"Chapter 7" liquidation')}&order_by=dateFiled+desc${window}`,
      { headers }
    );
    const out = [];
    for (const r of arr4(obj5(data).results).slice(0, perQuery)) {
      const row = obj5(r);
      const name = str(row.caseName).replace(/,?\s+(Debtor|Debtors)\b.*$/i, "");
      const path = str(row.docket_absolute_url);
      if (!name || !path) continue;
      out.push({
        program: "defunct_data",
        companyName: name,
        status: "defunct",
        country: "US",
        contactTitle: "Trustee or former officer (see docket)",
        sourceUrl: `https://www.courtlistener.com${path}`,
        sourceTag: "courtlistener-recap"
      });
    }
    return out;
  }
};
var COMPANY_SOURCES = [openCorporates, edgarDeregistrations, samGov, courtListenerRecap];

// src/importers/company-runner.ts
var UNCOVERED_SOURCES = [
  { id: "osha-dol", reason: "OSHA/DOL establishment datasets are bulk files; none is configured yet" },
  { id: "state-sos-bulk", reason: "State SoS portals need a login or forbid bulk use; skipped, no login scraping" },
  { id: "osm-trade-rosters", reason: "OSM and trade rosters are not wired into the company importers yet" }
];
async function runCompanyImporters(opts) {
  const want = opts.program ?? "all";
  const kept = [];
  const dropped = [];
  const reports = [];
  for (const s of COMPANY_SOURCES) {
    if (want !== "all" && !s.programs.includes(want)) continue;
    const missing = s.requiresEnv ? missingEnvReason(opts.env, s.requiresEnv) : null;
    if (missing) {
      reports.push({ id: s.id, status: "skipped", reason: missing });
      continue;
    }
    const counted = countingFetch(opts.fetchJson);
    try {
      const rows = await s.run({ ...opts, fetchJson: counted.fetchJson, cursor: opts.cursor ?? runCursor() });
      let n = 0;
      for (const r of rows) {
        if (want !== "all" && r.program !== want) continue;
        const v = admitCompany(r);
        if (v.ok) {
          kept.push(r);
          n++;
        } else dropped.push({ name: r.companyName, reason: v.reason });
      }
      const { requests, failed } = counted.stats;
      reports.push({
        id: s.id,
        status: "ran",
        rows: n,
        requests,
        failed,
        // A source that ran and got nothing back says so, instead of looking like "0 new companies".
        ...failed ? { reason: `${failed} of ${requests} requests got no answer (HTTP error, rate limit or timeout)` } : {}
      });
    } catch (e) {
      reports.push({ id: s.id, status: "skipped", reason: `error: ${e instanceof Error ? e.message : "unknown"}` });
    }
  }
  for (const u of UNCOVERED_SOURCES) reports.push({ id: u.id, status: "skipped", reason: u.reason });
  return { rows: opts.limit ? kept.slice(0, opts.limit) : kept, dropped, reports };
}

// src/importers/result-log.ts
function sourcingResultLine(cron, r) {
  const skipped = (r.reports ?? []).filter((x) => x.status === "skipped").map((x) => ({ id: x.id, reason: x.reason ?? "" }));
  const failing = (r.reports ?? []).filter((x) => x.status !== "skipped" && x.failed).map((x) => ({ id: x.id, failed: x.failed, requests: x.requests ?? 0 }));
  const bySource = (r.reports ?? []).filter((x) => x.status !== "skipped" && x.rows != null).map((x) => ({ id: x.id, rows: x.rows }));
  return `[rr-sourcing] ${JSON.stringify({
    cron,
    ok: r.ok,
    upserted: r.upserted ?? 0,
    dropped: r.dropped ?? 0,
    skipped,
    ...r.added != null ? { added: r.added } : {},
    ...r.duplicateAddress ? { duplicateAddress: r.duplicateAddress } : {},
    ...bySource.length ? { bySource } : {},
    ...failing.length ? { failing } : {},
    ...r.error ? { error: r.error } : {}
  })}`;
}
function errorCode(err) {
  const code = err?.code;
  if (typeof code === "string" && code) return code;
  return err instanceof Error ? err.name : "unknown";
}

// src/rob-kits.ts
var ROB_KIT_FILE = {
  referral: "referrals-kit.md",
  ugc: "ugc-kit.md"
};
function kitSections(markdown) {
  const out = {};
  for (const part of markdown.split(/^## /m).slice(1)) {
    const nl = part.indexOf("\n");
    const head = (nl < 0 ? part : part.slice(0, nl)).trim().toLowerCase();
    out[head] = nl < 0 ? "" : part.slice(nl + 1).trim();
  }
  return out;
}
function bullets(section) {
  return section.split("\n").map((l) => /^\s*[-*]\s+(.+)$/.exec(l)?.[1]?.trim() || "").filter(Boolean);
}
function quoted(section) {
  return [...section.matchAll(/["“]([^"”\n]{6,})["”]/g)].map((m) => m[1].trim());
}
var REQUIRED = ["voice and tone", "content pillars and topics", "hook patterns", "caption structure", "cta and link rules", "disclosure rules", "media rules", "qa checks before approve", "banned content"];
function parseRobKit(source, markdown, from = "bundled") {
  const file = ROB_KIT_FILE[source];
  const title = /^#\s+(.+)$/m.exec(markdown)?.[1]?.trim() || "";
  const sections = kitSections(markdown);
  const missing = REQUIRED.filter((h) => !(h in sections));
  if (missing.length) throw new Error(`${file} is missing: ${missing.join(", ")}.`);
  const hooks = bullets(sections["hook patterns"]);
  if (!hooks.length) throw new Error(`${file} has no hook patterns.`);
  const ctas = quoted(sections["cta and link rules"]).map((c) => /[.!?]$/.test(c) ? c : `${c}.`).filter((c) => !/^(learn more|check us out)\.$/i.test(c));
  if (!ctas.length) throw new Error(`${file} has no CTA lines.`);
  const lines = quoted(sections["disclosure rules"]);
  let disclosure = "";
  let disclosureShort = "";
  if (source === "referral") {
    disclosure = lines.find((l) => l === ROB_REFERRALS_DISCLOSURE) || "";
    if (!disclosure) throw new Error(`${file} does not carry the micro1/Mercor partner line Approve accepts.`);
    disclosureShort = disclosure;
  } else {
    disclosure = lines.find((l) => l === ROB_REFERRALS_UGC_DISCLOSURE) || "";
    disclosureShort = lines.find((l) => l === ROB_REFERRALS_UGC_DISCLOSURE_SHORT) || "";
    if (!disclosure || !disclosureShort) throw new Error(`${file} does not carry the UGC disclosure lines Approve accepts.`);
  }
  return { source, file, from, title, sections, hooks, ctas, disclosure, disclosureShort };
}

// src/rob-kits-data.ts
var ROB_REFERRALS_KIT_MARKDOWN = `# RCG kit

For Fill on the RCG desk when the content source is Referrals. This is Rob Gregory's personal referral content, not Business Rocket, Pavilion, or AuraFlux. Fill loads this kit and writes held drafts only. Approve is still a separate step.

## Purpose and audience

Help small-company owners, brokers, and independent experts understand real AI-data and freelance project work, then follow a referral link if it fits. Audience: operators of small teams, owners winding a company down, and people looking for short-term, usually remote contract work training or evaluating AI systems.

## Voice and tone

Rob Gregory, Founder. 10+ years at GoDaddy and Media Temple, including VP of Customer Support. He now runs HSKRG and Business Rocket, and he also does AI training work himself, a few hours a day. Warm, direct, and honest. Speak to the work and the search, not to a payday. Do not pose as micro1, Mercor, or any hiring team. He cannot influence hiring or program decisions.

## Content pillars and topics

Use only offers and facts already in the referral assets, the company-post pack, and the pool programs. Do not invent a program, a price, a country list, or a result.

1. Video data: companies with 3 or more employees can record approved footage of normal work, in English, and are paid per approved hour.
2. Defunct company data: companies with 30 or more employees that have closed or are winding down (including retiring owners and brokers). Data agreements to help train AI. No payment terms are stated in the source, so none are claimed.
3. Enterprise data: use only the facts already written in the company-post pack.
4. Expert / freelance AI-training roles (micro1 jobs and role links, Mercor): short-term, usually remote project work. Some projects start with an AI interview. Some pay per task instead of hourly. Quote listed pay only after checking the live listing. The site is background, not a job board. Do not tell people to apply at robertcgregory.com.

Pool payout tiers are internal Staff labels only. They never go into a caption.

## Hook patterns

Hook under 120 characters, first line of the caption, and first 3 seconds of a video. Lead with a human situation, then the useful fact.

- Most small companies already have what AI labs cannot fake.
- When a company winds down, years of work usually get boxed, shredded, or ignored.
- Looking for work can wear you down.
- When the search feels endless, slow down.

## Caption structure

LinkedIn (personal): hook, narrative body (350 to 500 words), one direct CTA, 3 to 5 hashtags, then the disclosure. Optional 2 to 6 word Title Case overlay on the 1080x1080 image, not part of the caption. Hook under 120 characters. Caption under 3,000 characters.

TikTok: short caption, the referral link, disclosure, then 3 to 5 hashtags. No burned-in captions on the video.

YouTube Shorts: Title Case title. Caption is hook, one or two short paragraphs, link, disclosure, hashtags. Spoken hook in the first 2 to 3 seconds. End on the RG crest end card. Do not burn the URL into the card.

YouTube long (at most one a week): Title Case title, 16:9 video, 16:9 thumbnail, same disclosure and link rules. Captions stay in the post, not burned in.

Facebook, Instagram, and Google Business are not connected on this desk today. If they are added later, use the same disclosure and link rules, the strict platform size for that channel, and never put hashtags on a Google Business post.

## CTA and link rules

One clear CTA. Prefer "Message me for the details" or "Read the listing before you apply." Avoid weak lines such as "learn more" or "check us out."

Use only the saved non-UGC referral assets (micro1 role, jobs, company, sub-affiliate, and Mercor). The link must match the program named in the caption. Tracking parameters are allowed on these referral links. Never swap in a SideShift or Launchpoint invite in Referrals mode.

## Disclosure rules

Every Referrals draft carries a referral disclosure that matches the link.

- micro1 / Mercor default: "I'm an independent micro1/Mercor referral partner and may earn a referral bonus."
- Long-form LinkedIn alternate already accepted: "I share this through a referral link and may earn a referral bonus."
- Say, when it is true: he does not work for the program, cannot influence their decisions, and the person's pay is the same either way.
- Never name a bonus amount. Never use the UGC disclosure lines on a micro1 or Mercor post.

## Media rules

Strict per-platform specs (PLAT-476). Staff conforms the file to the target.

- LinkedIn image: PNG or JPG, exactly 1080x1080, within the LinkedIn size limit.
- TikTok and YouTube Short: MP4, exactly 1080x1920, square pixels, under 60 seconds. House length for a starter short is about 12 to 20 seconds when the script is that short; a longer explain can run up to just under 60 seconds. Cover 1080x1920.
- YouTube long: 1920x1080 (1280x720 also accepted). Thumbnail 1920x1080 (1280x720 accepted), 2 MB or less.
- Safe areas: on 9:16, keep logo, headline, and end-card type out of the top 12.5%, bottom 34%, left 11%, and right 28%. Feed stills keep a 4% inset. Logo or crest sits in the lower-left of the safe box, about 10% of width, with clear space at least half the mark height. End card is the last 2 to 3 seconds: RG crest on navy #1A2744, "Rob Gregory" in cream, "Founder" in gold, and robertcgregory.com. No brand logos for Business Rocket, Pavilion, AuraFlux, GoDaddy, or Media Temple.
- Colors: navy #1A2744, cream #F7F4EE, gold #B8956A. Headlines in Title Case. Type: Playfair Display for headlines.
- Source priority: on-topic referral gallery or company-post stills first; Unsplash is allowed when the photo matches the topic, with a credit line (Photo by [name] on Unsplash); AI stills only as a fallback and flagged as AI. No cross-brand reuse. Images must match the caption.
- Narration, when not filmed by Rob: ElevenLabs voice "Rob-HSKRG". No burned-in captions.

## Production checklist

1. Script: hook, body, CTA, matching disclosure, ASCII hyphens only.
2. Shot list: on-topic still or b-roll; blur any dollar figures; no other people's names or private UI.
3. Edit: exact frame size, safe areas, RG end card, voice Rob-HSKRG, no burned captions.
4. Captions: platform caption pasted as written, link and disclosure last.
5. Cover: Title Case, correct size, under the byte cap.

## QA checks before Approve

Media to the platform spec, including safe areas. Disclosure matches the link. No invented stats or offers. Link is a saved referral asset and is valid. Time is in the future, America/New_York, and not in the video quiet hours (11 PM to 3 AM ET) for video. Caption matches the media. Overlay and YouTube title are Title Case. Published-only weekly caps count this draft together with UGC on the same channels. Image and video count together.

## Banned content

Income claims or promises. Named bonus amounts. Posing as micro1 or as a hiring team. Em dashes and en dashes. Hashtags on Google Business. Burned-in captions. Invented stats, pay, or results. Telling people to apply at robertcgregory.com. Pool payout tiers in copy. Crypto or betting creatives. Off-topic stock. Reused images on the same account inside the dedupe window.
`;
var ROB_UGC_KIT_MARKDOWN = `# UGC kit

For Fill on the RCG desk when the content source is UGC. Same connected channels and same slots as Referrals. Only the content changes. Fill loads this kit and writes held drafts only. Approve is still a separate step.

## Purpose and audience

Document Rob's own attempt at paid creator (UGC) work, and share a clear, honest picture of how those apps and briefs actually work. Audience: people looking for side gigs or freelance work, the same pool as the expert referrals. This is a creator journal and a portfolio of clips, not a promise of acceptances or payouts.

## Voice and tone

Rob Gregory, Founder. 10+ years at GoDaddy and Media Temple, including VP of Customer Support. Comfortable on camera. Shoots on his phone in UHD (4K) at 60 frames per second. Honest and specific. He is documenting the attempt. Results are not in yet, so do not invent them. If he later has results, say what actually happened, not what he hoped would happen.

## Content pillars and topics

Use only facts already in the approved UGC series and in the live listing or brief being discussed. Campaign structures stay in general terms. A specific listed term is something he saw on a listing, not a typical or promised result.

1. How the apps work: boards where brands post paid campaigns and creators apply. Joining can be free. Each campaign has its own contract. Free accounts may have a daily application cap. Pay structures seen: flat fee for a set number of videos; base fee plus a view bonus; per-post pay after a view minimum.
2. How to read a brief: flat fee vs pay that starts only after views; real monthly video volume; who owns the posting accounts; warm-up periods; non-competes. Skip crypto and betting campaigns.
3. Screen-record AI-tool deals: some briefs want a product demo, not a studio ad. Pay often starts after a view threshold (a listing commonly used 1,000 views). Views often count in a short window (commonly the first 14 days, unless the deal says otherwise). Each video generally pays once, from its best-performing platform. Some deals weight views by country. There is usually no base pay if the video stays under the threshold.
4. Portfolio clips: process, setup, and craft (phone, UHD 60, on-camera or screen recording). No referral link required.

Do not add income projections, acceptance odds, or a claim that a popular tool will hit a view threshold.

## Hook patterns

Hook under 120 characters, and in the first 2 to 3 seconds of a video.

- I just started applying to paid UGC gigs. Here is how these apps actually work.
- A high number on a UGC listing is not the same as a good campaign.
- Some paid UGC deals want a screen recording of an AI tool, not a studio ad.

## Caption structure

LinkedIn: hook, body (350 to 500 words), CTA, 3 to 5 hashtags, then disclosure only if a link is present. Optional Title Case overlay of 2 to 6 words on the 1080x1080 image. Hook under 120 characters. Caption under 3,000 characters.

TikTok: short caption, links if any, disclosure only if a link is present, then 3 to 5 hashtags.

YouTube Shorts: Title Case title. Short caption with the same link and disclosure rule. Spoken hook in the first 2 to 3 seconds. End on the RG crest end card.

YouTube long (if used): Title Case title, 16:9, matching thumbnail, same disclosure rule.

Facebook, Instagram, and Google Business are not connected on this desk today. If they are added later, use the same rules and never put hashtags on a Google Business post.

## CTA and link rules

CTA is practical: "Open the brief and read the contract." "Read the deal before you sign." Do not tell people they will get accepted or paid.

Links are optional in UGC mode. When a link is used, pick only the saved UGC invite assets (SideShift creator invite, Launchpoint creator invite for iOS) and use those URLs exactly as stored. Do not add tracking parameters. Do not append a micro1 or Mercor link. The SideShift referred-person offer (25% off the first month) may be stated only when the SideShift link is in the post, and only as the listed term, not as a typical result.

## Disclosure rules

No referral disclosure unless a link is present.

When a SideShift or Launchpoint invite is in the post, use the UGC disclosure, never the micro1/Mercor partner line.

- Long form (LinkedIn, and any caption that has room): "Disclosure: These are referral links. If you join through them, I may earn a bonus."
- Short form (TikTok and Shorts): "Disclosure: referral links, I may earn a bonus if you join."

Add, when it is true: he does not work for SideShift or Launchpoint, and he cannot influence whether a brand accepts the person. Never name a bonus amount he would earn.

## Media rules

Same strict platform sizes as the Referrals kit (PLAT-476): LinkedIn 1080x1080; TikTok and Shorts 1080x1920 MP4, square pixels, under 60 seconds; YouTube long 1920x1080 or 1280x720; matching covers. Same 9:16 safe areas, 4% feed inset, and RG end card.

Source priority:

1. Rob's own footage, shot at UHD 60, on camera or as a screen recording.
2. Portfolio clips that already follow these specs.
3. On-topic stills (desk, phone on a tripod, laptop with a blurred explore or brief page). Unsplash is allowed when the photo matches the topic, with credit (Photo by [name] on Unsplash).

Blur dollar figures, payout screens, and other people's names. Do not highlight crypto or betting campaigns on screen. Do not show view counts as if they were Rob's results. Do not film Staff internals, publish actions, billing, or account settings. Caption must match the picture.

Narration, when not filmed by Rob: ElevenLabs voice "Rob-HSKRG". No burned-in captions. Navy #1A2744, cream #F7F4EE, gold #B8956A. Title Case for overlays and YouTube titles.

## Production checklist

1. Script: hook, honest status (applied, waiting, no results yet unless real results exist), CTA, disclosure only if a link is present.
2. Shot list: UHD 60 phone footage and/or a blurred brief or tool screen; no payout UI.
3. Edit: exact frame size, safe areas, RG end card, voice Rob-HSKRG or live voice, no burned captions.
4. Captions: platform caption, invite URLs left unchanged, disclosure only with a link.
5. Cover: Title Case, correct size.

## QA checks before Approve

Media to the platform spec, including safe areas, and UGC video shot or conformed from UHD 60 source. If a link is present, the UGC disclosure is present and matches that link. If no link is present, there is no referral disclosure. No invented stats, acceptances, or payouts. Time is in the future, America/New_York, and not in the video quiet hours for video. Caption matches the media. Overlay and YouTube title are Title Case. Published-only weekly caps count this draft together with Referrals on the same channels.

## Banned content

Income claims or "make $X a month." Named bonus amounts Rob would earn. The micro1/Mercor disclosure on a UGC post. Disclosure with no link. Invented results or odds. Em dashes and en dashes. Hashtags on Google Business. Burned-in captions. Crypto or betting creatives. Unblurred dollar figures. Off-topic images. Publishing, billing, or settings screens. Telling people to apply at robertcgregory.com.
`;

// src/company-posts.ts
var HOOK_MAX = 120;
var CAPTION_MAX = 3e3;
var SPACING_DAYS = 3;
function parseCompanyPosts(markdown) {
  const out = [];
  for (const part of markdown.split(/^## Post /m).slice(1)) {
    const head = part.match(/^(\d+):\s*(.+)$/m);
    const overlay = part.match(/\*\*Overlay headline:\*\*\s*(.+)$/m)?.[1]?.trim() || "";
    const caption = part.match(/```[^\n]*\n([\s\S]*?)\n```/)?.[1]?.trim() || "";
    if (!head || !caption) continue;
    out.push({ n: Number(head[1]), title: head[2].trim(), overlay, caption, hook: caption.split("\n")[0].trim() });
  }
  return out;
}
function companyPostProblems(post) {
  const problems = referralCopyProblems(post.caption);
  if (post.hook.length > HOOK_MAX) problems.push(`Hook is over ${HOOK_MAX} characters.`);
  if (post.caption.length > CAPTION_MAX) problems.push(`Caption is over ${CAPTION_MAX} characters.`);
  if (post.overlay && !isTitleCase(post.overlay)) problems.push("Overlay headline needs Title Case.");
  return problems.map((p) => `Post ${post.n}: ${p}`);
}
function companyPostSchedule(index, from = /* @__PURE__ */ new Date()) {
  const d = new Date(from);
  d.setUTCDate(d.getUTCDate() + 1 + index * SPACING_DAYS);
  d.setUTCHours(14, 0, 0, 0);
  return d.toISOString();
}

// src/company-posts-data.ts
var COMPANY_POSTS_MARKDOWN = `# Company LinkedIn Posts (RCG)

Drafts for Rob Gregory's personal LinkedIn, written to the HSKRG LinkedIn narrative spec.
These are held drafts only. They have not been posted or scheduled.

Each paste-ready caption is hook, body, CTA, hashtags, then the referral disclosure.
The Title Case line is an optional 2 to 6 word image overlay, not part of the caption.

## Post 1: Video Data Collection Partner

**Overlay headline:** The Work You Already Do

**Offer facts used:** Companies with 3 or more employees, global, English. The company records approved footage of normal employee work and is paid per approved hour.

**Counts:** hook 86 characters (limit 120). Body 455 words, 2395 characters (limits 350 to 500 words, 2400 characters). Caption 2760 characters (limit 3000). Words before micro1: 352 (77%).

\`\`\`
Most small companies already have what AI labs cannot fake. They just never record it.

Picture an owner of a small company. The team is three people, or eight, or twenty.

The owner is not sitting above the work. They are in it. They cover a shift when someone calls out, take the customer who will only speak with them, and stay late to fix the thing that cannot wait until morning.

The work itself is skilled, even when it looks ordinary. A technician finishing a job the way they have done it for years. A coordinator, a cook, a clerk, or a warehouse lead moving through a task they could almost do asleep.

That knowledge lives in people and in motion. It does not live in a slide deck.

Then the day ends. The invoice goes out, or the ticket is closed, and the work disappears. Tomorrow the team will do it again, and that too will vanish.

Nothing is wrong with that pattern. It is how most small companies have always run.

What gets missed is how much of what the company knows sits in that disappearing day. Owners are trained to treat that as the cost of doing business. If it is not on the invoice, it is just effort.

The common habit is to wait for a real AI project. A new tool, a future hire, or a data program a small company does not have the staff to run. Meanwhile the most honest record of the work is already happening on the floor, in English, in companies all over the world, and almost nobody is recording it.

That is the habit worth dropping. Everyday work is not too small to matter.

Teams that train AI systems need to see real people doing real jobs. They cannot invent that footage in a studio and call it the truth. They need approved recordings of normal work, done by the people who already know how to do it.

I spent more than 10 years at GoDaddy and Media Temple, including as VP of Customer Support. I now run HSKRG and Business Rocket, and I also do AI training work myself, a few hours a day.

micro1 partners with companies that have 3 or more employees, in any country, when the work can be recorded in English.

\u2022 The company records approved footage of normal employee work
\u2022 The company is paid for each approved hour
\u2022 The footage is of work the team already does

The lesson is simple. A workday can have more than one honest use, and the owner should be the one who decides whether that use fits.

If you run a team of 3 or more, when was the last time you thought of a normal shift as something worth recording, not just completing?

Message me for the details.

#SmallBusiness #ArtificialIntelligence #Operations #Leadership #Entrepreneurship

Disclosure: I share this through a referral link and may earn a referral bonus if your company joins. I do not work for micro1 and cannot influence their decisions.
\`\`\`

## Post 2: Defunct Company Data

**Overlay headline:** The Files Left Behind

**Offer facts used:** Companies with 30 or more employees that have closed or are winding down (retiring owners, brokers). 9 countries, English. Data agreements to help train AI. No payment terms stated, so none are claimed.

**Counts:** hook 81 characters (limit 120). Body 433 words, 2381 characters (limits 350 to 500 words, 2400 characters). Caption 2747 characters (limit 3000). Words before micro1: 338 (78%).

\`\`\`
When a company winds down, years of work usually get boxed, shredded, or ignored.

Picture an owner who has decided it is time to close, or to retire. The company has had 30 or more people.

For years there were payrolls, customers, vendors, and a way of doing things that only that company understood. Now the rooms are quieter. The equipment will be sold or stored, and the sign comes down.

What often remains is the paper and the files. Shared drives that nobody has opened in months, and boxes in a back room with names only a few people still recognize.

To the owner, those files can feel like a leftover problem. One more thing to dispose of at the worst possible time.

Brokers see the same scene. They are there to help with the sale, the wind-down, or the handover. The usual playbook is about the assets people can see: property and equipment.

The records of how the company actually operated are treated as storage, or as a shredding job, or as something to lock away and forget.

That habit is understandable. Closing a business is heavy. The last thing a tired owner wants is another project built out of old folders.

So the default becomes silence. Shred what you must, store what you cannot shred yet, and do not look too hard at what those years of work might still be for.

Treating all of that as trash is a habit, not a law. The documents, workflows, and decisions in those files only exist because people showed up for years.

Here is the reframe. A company that has closed, or is winding down, may still have historical business data that can help train AI systems. That does not mean opening the doors and handing over everything.

It means considering a formal data agreement, if the owner or broker decides it is appropriate.

I spent more than 10 years at GoDaddy and Media Temple, including as VP of Customer Support. I now run HSKRG and Business Rocket, and I also do AI training work myself, a few hours a day.

micro1 works with owners and brokers on data agreements for companies with 30 or more employees that have closed or are winding down. The work is in English, across 9 countries.

\u2022 30 or more employees
\u2022 Closed, or in the process of winding down
\u2022 English-language records, in 9 countries

The lesson is that the last chapter of a company still deserves careful choices.

If you are an owner planning an exit, or a broker sitting with one, what do you usually do with the files that are left when the work finally stops?

Message me for the details.

#SuccessionPlanning #BusinessExit #ArtificialIntelligence #Leadership #BusinessBrokers

Disclosure: I share this through a referral link and may earn a referral bonus if your company joins. I do not work for micro1 and cannot influence their decisions.
\`\`\`

## Post 3: Enterprise Data

**Overlay headline:** The Records You Already Hold

**Offer facts used:** Companies with 30 or more employees in the US and Western markets. Operational data agreements for AI training. No payment terms stated, so none are claimed.

**Counts:** hook 89 characters (limit 120). Body 435 words, 2341 characters (limits 350 to 500 words, 2400 characters). Caption 2704 characters (limit 3000). Words before micro1: 335 (77%).

\`\`\`
Years of operational data often sit unused because leaders never give it a real decision.

Picture an operations lead, a data lead, or a partnerships lead at a company with 30 or more people. The business has been running long enough that the work has a memory.

There are documents, workflows, and records built by the people who have kept the place going. Some of it sits in official systems. A lot of it lives in shared drives, inboxes, and folders that were named in a hurry and never renamed.

Most of that material was created to get a job done, not to sit in a catalog. It is messy and uneven, and it is also a true record of how the company operates.

The usual treatment is to leave it alone. If the company needs a file, someone goes and finds it. If not, it sits.

Leaders have reasons for that. Operational data can be sensitive, and nobody wants to be the person who shared the wrong thing.

So the safe habit becomes a kind of freeze. Keep it inside. Do not consider any use beyond the original task, and wait for a future program with a bigger team and a perfect dataset, a program that often never arrives.

The cost of that habit is not dramatic, which is why it lasts. The files are still there, and the company still runs.

What never happens is a real decision. Not a reckless yes, and not a thoughtful no. Just a quiet default that years of work will remain unused, not because someone chose that, but because no one asked the question.

The reframe is this. You do not have to treat internal data as a junk drawer, or treat every conversation about it as a risk. There is room for a defined data agreement, reviewed by the people responsible for the company.

I spent more than 10 years at GoDaddy and Media Temple, including as VP of Customer Support. I now run HSKRG and Business Rocket, and I also do AI training work myself, a few hours a day.

micro1 partners with companies of 30 or more employees in the US and Western markets on operational data agreements that help train AI. It is a conversation about data the company already holds.

\u2022 30 or more employees
\u2022 Companies in the US and Western markets
\u2022 Operational data agreements for AI training

The lesson is that unused data is still a decision, even when it does not feel like one.

If you lead operations, data, or partnerships at a company like this, when was the last time your team made a deliberate choice about the records you already hold?

Message me for the details.

#DataStrategy #ArtificialIntelligence #Operations #Leadership #Partnerships

Disclosure: I share this through a referral link and may earn a referral bonus if your company joins. I do not work for micro1 and cannot influence their decisions.
\`\`\`

## QA Checklist

| Check | Post 1 | Post 2 | Post 3 |
|---|---|---|---|
| Hook characters (under 120) | 86 | 81 | 89 |
| Body words (350 to 500, aim 400) | 455 | 433 | 435 |
| Body characters (under 2400) | 2395 | 2381 | 2341 |
| Full caption characters (under 3000) | 2760 | 2747 | 2704 |
| Words before micro1 (~70%) | 352 (77%) | 338 (78%) | 335 (77%) |
| micro1 named once in body | Yes | Yes | Yes |
| Em dash, en dash, or spaced hyphen | None | None | None |
| Emojis (0 to 2) | 0 | 0 | 0 |
| Bullet list (at most one, 2 to 4 items) | 1 list, 3 items | 1 list, 3 items | 1 list, 3 items |
| Hashtags (3 to 5, no geo) | 5 | 5 | 5 |
| Payment or bonus amounts | Paid per approved hour only, no rate | None claimed | None claimed |

No post or send was made from this file.
`;

// src/rob-fill.ts
var import_social7 = require("@hskrg/social");

// src/rob-social-voice.ts
var RCG_VOICE_DIRECTION = [
  "Write as Rob Gregory, one person, in the first person singular: I, my, me.",
  "Never write we, our, ours, us or ourselves; never refer to Rob in the third person.",
  "Plain, warm and specific; no hype, no income or job promises."
];
var QUOTED = /"[^"\n]*"|“[^”\n]*”/g;
var PLURAL = /\b(?:[Ww]e(?:['’](?:re|ve|ll|d))?|[Oo]urs?|[Oo]urselves|us|Us)\b/;
var THIRD_PERSON = /\b(?:Rob(?:ert)?(?:\s+C\.?)?(?:\s+Gregory)?)\s+(?:is|has|thinks|believes|recommends|says|helps|offers|shares|knows|wants)\b/;
function unquoted(text) {
  return String(text || "").replace(QUOTED, " ");
}
function rcgSocialVoiceProblems(text) {
  const t = unquoted(text);
  const out = [];
  const plural = t.match(PLURAL);
  if (plural) out.push(`RCG copy is first person singular: use I, my or me, never "${plural[0]}".`);
  const third = t.match(THIRD_PERSON);
  if (third) out.push(`RCG copy is Rob speaking: write "I", not "${third[0]}".`);
  return out;
}
var SWAPS = [
  [/\bwe['’]re\b/g, "I'm"],
  [/\bWe['’]re\b/g, "I'm"],
  [/\bwe['’]ve\b/g, "I've"],
  [/\bWe['’]ve\b/g, "I've"],
  [/\bwe['’]ll\b/g, "I'll"],
  [/\bWe['’]ll\b/g, "I'll"],
  [/\bwe['’]d\b/g, "I'd"],
  [/\bWe['’]d\b/g, "I'd"],
  [/\bwe are\b/g, "I am"],
  [/\bWe are\b/g, "I am"],
  [/\bwe were\b/g, "I was"],
  [/\bWe were\b/g, "I was"],
  [/\bourselves\b/g, "myself"],
  [/\bOurselves\b/g, "Myself"],
  [/\bours\b/g, "mine"],
  [/\bOurs\b/g, "Mine"],
  [/\bour\b/g, "my"],
  [/\bOur\b/g, "My"],
  [/\bwe\b/g, "I"],
  [/\bWe\b/g, "I"],
  [/\bUs\b(?![.A-Z])/g, "Me"],
  [/\bus\b/g, "me"]
];
function rcgFirstPersonFix(text) {
  const src = String(text || "");
  const parts = [];
  let last = 0;
  for (const m of src.matchAll(QUOTED)) {
    parts.push(swap(src.slice(last, m.index)), m[0]);
    last = (m.index || 0) + m[0].length;
  }
  parts.push(swap(src.slice(last)));
  const out = parts.join("");
  return { text: out, changed: out !== src };
}
function swap(s) {
  let t = s;
  for (const [re, to] of SWAPS) t = t.replace(re, to);
  return t;
}
function rcgVoiceGate(text) {
  const first = rcgSocialVoiceProblems(text);
  if (!first.length) return { ok: true, text, fixed: false };
  const fixed = rcgFirstPersonFix(text);
  const again = rcgSocialVoiceProblems(fixed.text);
  if (!again.length) return { ok: true, text: fixed.text, fixed: true };
  return { ok: false, problems: again };
}

// src/rob-fill.ts
var RCG_PACKAGE_VERSION = "0.4.2";
var ROB_FILL_MAX_WEEKS = 4;
var ROB_FILL_DEFAULT_WEEKS = 2;
var ROB_FILL_DEFAULT_UGC_PERCENT = 50;
var ROB_FILL_LANES = [
  { network: "linkedin", format: "image", weekdays: [1, 3, 5], time: "09:30" },
  { network: "facebook", format: "image", weekdays: [2, 4, 6], time: "10:00" },
  // PLAT-559: Facebook 1 video and Instagram 2 Reels a week, on days the image lane does not use
  // (PLAT-642 shared rule: one post per channel per New York day, any format).
  { network: "facebook", format: "short", weekdays: [5], time: "17:00" },
  { network: "instagram", format: "image", weekdays: [2, 4, 6], time: "12:00" },
  { network: "instagram", format: "short", weekdays: [1, 3], time: "17:00" },
  { network: "tiktok", format: "short", weekdays: [2, 4, 6], time: "18:00" },
  { network: "youtube", format: "short", weekdays: [1, 3, 5], time: "12:00" },
  { network: "youtube", format: "long", weekdays: [6], time: "11:00" }
];
var CLOSED = /* @__PURE__ */ new Set(["cancelled", "canceled"]);
var PENDING = /* @__PURE__ */ new Set(["held", "scheduled", "publishing", "failed"]);
function ymdAdd(ymd, days) {
  const d = /* @__PURE__ */ new Date(`${ymd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
function laneOf(p) {
  if (p.network === "youtube") return p.format === "long" ? "long" : "main";
  if (p.network === "facebook" || p.network === "instagram") return p.format === "image" ? "image" : "video";
  return "main";
}
function sameLane(a, b) {
  return a.network === b.network && laneOf(a) === laneOf(b);
}
function weekLoad(posts, lane, weekOf, laneOnly) {
  const range = etWeekRange(weekOf);
  const inWeek = (iso) => {
    const t = iso ? Date.parse(iso) : NaN;
    return t >= Date.parse(range.start) && t < Date.parse(range.end);
  };
  return posts.filter((p) => {
    if (p.network !== lane.network) return false;
    if (laneOnly && !sameLane(p, lane)) return false;
    if (p.status === "published") return inWeek(p.publishedAt);
    return PENDING.has(p.status) && inWeek(p.scheduledAt);
  }).length;
}
function laneCaps(lane) {
  const rule = ROB_REFERRAL_CHANNELS.find((c) => c.key === lane.network);
  const total = rule?.weeklyCap ?? 0;
  if (lane.network === "facebook" || lane.network === "instagram") {
    const video = rule?.shortsCap ?? 0;
    return { total, lane: lane.format === "image" ? total - video : video };
  }
  if (lane.network !== "youtube") return { total, lane: total };
  return { total, lane: (lane.format === "long" ? rule?.longCap : rule?.shortsCap) ?? total };
}
function planRobFillSlots(opts) {
  const now = opts.now ?? /* @__PURE__ */ new Date();
  const weeks = Math.max(1, Math.min(ROB_FILL_MAX_WEEKS, Math.floor(opts.weeks ?? ROB_FILL_DEFAULT_WEEKS)));
  const live = opts.posts.filter((p) => !CLOSED.has(p.status));
  const occupied = new Set(
    live.map((p) => `${p.network}|${p.network === "youtube" && p.format === "long" ? "long" : "main"}|${etParts(new Date(p.status === "published" && p.publishedAt ? p.publishedAt : p.scheduledAt)).date}`)
  );
  const mondayStart = etWeekRange(now.toISOString()).start;
  const monday0 = etParts(new Date(mondayStart)).date;
  const planned = [];
  for (let w = 0; w < weeks; w++) {
    const monday = ymdAdd(monday0, w * 7);
    for (const lane of ROB_FILL_LANES) {
      if (!opts.networks.includes(lane.network)) continue;
      const caps = laneCaps(lane);
      const weekOf = etToIso(monday, "12:00");
      const already = [...live, ...planned.map((s) => ({ ...s, status: "held", publishedAt: null }))];
      let roomTotal = caps.total - weekLoad(already, lane, weekOf, false);
      let roomLane = caps.lane - weekLoad(already, lane, weekOf, true);
      for (const weekday of lane.weekdays) {
        if (roomTotal <= 0 || roomLane <= 0) break;
        const date = ymdAdd(monday, weekday - 1);
        const key = `${lane.network}|${lane.network === "youtube" && lane.format === "long" ? "long" : "main"}|${date}`;
        if (occupied.has(key)) continue;
        const check = checkRobSchedule({ date, time: lane.time, format: lane.format, now });
        if (!check.ok) continue;
        planned.push({ network: lane.network, format: lane.format, scheduledAt: check.scheduledAt, date });
        occupied.add(key);
        roomTotal--;
        roomLane--;
      }
    }
  }
  return planned.sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt) || a.network.localeCompare(b.network));
}
function assignFillSources(count, mode, ugcPercent = ROB_FILL_DEFAULT_UGC_PERCENT) {
  if (mode !== "mix") return Array.from({ length: count }, () => mode);
  const share = Math.max(0, Math.min(100, Number.isFinite(ugcPercent) ? ugcPercent : ROB_FILL_DEFAULT_UGC_PERCENT)) / 100;
  const out = [];
  let ugc = 0;
  for (let i = 0; i < count; i++) {
    const target = Math.floor((i + 1) * share + 1e-9);
    if (ugc < target) {
      out.push("ugc");
      ugc++;
    } else out.push("referral");
  }
  return out;
}
var ROB_ABOUT_LINE = "I spent more than 10 years at GoDaddy and Media Temple, including as VP of Customer Support. I now run HSKRG and Business Rocket, and I also do AI training work myself, a few hours a day.";
var ROB_REFERRAL_TOPICS = [
  {
    key: "video-data",
    title: "The Work You Already Do",
    hook: 0,
    body: "Companies with 3 or more employees can record approved footage of normal work, in English, through micro1, and are paid per approved hour. It is the everyday work your team already does.",
    asset: "micro1-company",
    hashtags: "#SmallBusiness #ArtificialIntelligence #FutureOfWork",
    cta: 0,
    companyPost: 1
  },
  {
    key: "defunct-data",
    title: "The Files Left Behind",
    hook: 1,
    body: "micro1 works with owners and brokers on data agreements for companies with 30 or more employees that have closed or are winding down. Those records can help train AI, if the owner decides it is appropriate.",
    asset: "micro1-company",
    hashtags: "#SuccessionPlanning #BusinessExit #ArtificialIntelligence",
    cta: 0,
    companyPost: 2
  },
  {
    key: "enterprise-data",
    title: "The Records You Already Hold",
    hook: 0,
    body: "micro1 partners with companies of 30 or more employees in the US and Western markets on operational data agreements that help train AI. It is a conversation about data the company already holds.",
    asset: "micro1-company",
    hashtags: "#DataStrategy #ArtificialIntelligence #Operations",
    cta: 0,
    companyPost: 3
  },
  {
    key: "expert-roles",
    title: "Short Term AI Training Work",
    hook: 2,
    body: "micro1 lists short-term, usually remote project work training and evaluating AI systems. Some projects start with an AI interview. Some pay per task instead of hourly. Check the live listing for the details.",
    asset: "micro1-jobs",
    hashtags: "#RemoteWork #FreelanceWork #ArtificialIntelligence",
    cta: 1
  },
  {
    key: "mercor-experts",
    title: "Expert Projects on Mercor",
    hook: 3,
    body: "Mercor lists short-term, usually remote expert projects. Check the live listing for the steps and the terms. I do not work for Mercor and cannot influence their decisions.",
    asset: "mercor",
    hashtags: "#RemoteWork #FreelanceWork #ExpertNetwork",
    cta: 1
  }
];
var ROB_UGC_TOPICS = [
  {
    key: "how-the-apps-work",
    title: "How Paid UGC Apps Work",
    hook: 0,
    body: "Brands post paid campaigns on a board and creators apply. Joining can be free. Each campaign has its own contract, and free accounts may have a daily application cap. Pay structures I have seen: a flat fee for a set number of videos, a base fee plus a view bonus, or per-post pay after a view minimum.",
    asset: "sideshift-creator",
    hashtags: "#UGC #UGCCreator #SideHustle"
  },
  {
    key: "read-the-brief",
    title: "How to Read a UGC Brief",
    hook: 1,
    body: "Check whether it is a flat fee or pay that starts only after views. Check the real monthly video volume, who owns the posting accounts, any warm-up period, and any non-compete. I skip crypto and betting campaigns.",
    asset: null,
    hashtags: "#UGC #UGCCreator #CreatorTips"
  },
  {
    key: "screen-record-ai-tools",
    title: "Screen Recording AI Tool Deals",
    hook: 2,
    body: "Some briefs want a product demo, not a studio ad. Pay often starts only after a view threshold, views often count in a short window, and each video generally pays once, from its best-performing platform. If the video stays under the threshold there is usually no base pay.",
    asset: "launchpoint-creator-ios",
    hashtags: "#UGC #AITools #ScreenRecording"
  },
  {
    key: "portfolio-clip",
    title: "Portfolio Clip My Setup",
    hook: 0,
    body: "A process clip from my setup: phone on a tripod, shooting UHD at 60 frames per second, on camera or as a screen recording. I just started applying and I am documenting the attempt. No results yet.",
    asset: null,
    hashtags: "#UGC #UGCPortfolio #CreatorJourney"
  }
];
function mediaSpec(network, format) {
  const main = robConformTarget(network, format, "media");
  const cover = robConformTarget(network, format, "cover");
  const parts = [main ? `${main.label} ${main.width}x${main.height}` : ""];
  if (main?.kind === "video" && format === "short") parts.push("MP4, square pixels, under 60 seconds");
  if (cover) parts.push(`cover ${cover.width}x${cover.height}`);
  return parts.filter(Boolean).join(", ");
}
var FEED = /* @__PURE__ */ new Set(["linkedin", "facebook", "instagram"]);
var ROB_BRAND_NAME = "Rob Gregory";
var ROB_SIGNATURE_LINE = ROB_BRAND_NAME;
function isRobSignatureLine(line) {
  return String(line || "").trim() === ROB_SIGNATURE_LINE;
}
function withRobSignature(caption) {
  if ((0, import_social7.brandNameCount)({ caption }, [ROB_BRAND_NAME])) return caption;
  const blocks = caption.split("\n\n");
  const tail = blocks.findIndex((b) => /^\s*#/.test(b) || /referral partner|may earn/i.test(b));
  if (tail < 0) return `${caption.trimEnd()}

${ROB_SIGNATURE_LINE}`;
  return [...blocks.slice(0, tail), ROB_SIGNATURE_LINE, ...blocks.slice(tail)].join("\n\n");
}
function robFillCaption(opts) {
  const { source, network, topic, kit, link } = opts;
  const hook = kit.hooks[(topic.hook + (opts.variant?.hook ?? 0)) % kit.hooks.length];
  const cta = kit.ctas[((topic.cta ?? opts.ctaIndex) + (opts.variant?.cta ?? 0)) % kit.ctas.length];
  const feed = FEED.has(network);
  const disclosure = link ? source === "ugc" && !feed ? kit.disclosureShort : kit.disclosure : "";
  const lines = [];
  if (network === "youtube") lines.push(topic.title);
  lines.push(hook, topic.body);
  if (feed && source === "referral") lines.push(ROB_ABOUT_LINE);
  if (!(0, import_social7.brandNameCount)({ caption: lines.join("\n") }, [ROB_BRAND_NAME])) lines.push(ROB_SIGNATURE_LINE);
  if (source === "ugc" && link) lines.push("I do not work for SideShift or Launchpoint, and I cannot influence whether a brand accepts you.");
  lines.push(cta);
  if (link && (!feed || source === "ugc")) lines.push(link);
  if (feed) {
    lines.push(topic.hashtags);
    if (disclosure) lines.push(disclosure);
  } else {
    if (disclosure) lines.push(disclosure);
    lines.push(topic.hashtags);
  }
  return lines.join("\n\n");
}
function robFill(opts) {
  const now = opts.now ?? /* @__PURE__ */ new Date();
  const slots = planRobFillSlots({ networks: opts.networks, posts: opts.posts, weeks: opts.weeks, now });
  const sources = assignFillSources(slots.length, opts.mode, opts.ugcPercent);
  const live = opts.posts.filter((p) => !CLOSED.has(p.status));
  const usedCompany = new Set(
    live.map((p) => /^company-post-(\d+)$/.exec(p.sourceRef || "")?.[1]).filter(Boolean).map(Number)
  );
  const liveCaptions = new Set(live.map((p) => (p.caption || "").trim()).filter(Boolean));
  const queuedOn = /* @__PURE__ */ new Map();
  const remember = (network, caption) => {
    const set = queuedOn.get(network) ?? /* @__PURE__ */ new Set();
    set.add((0, import_social7.normalizeQueuedCaption)(caption));
    queuedOn.set(network, set);
  };
  for (const p of live) if (p.status !== "published" && (p.caption || "").trim()) remember(p.network, p.caption || "");
  const isQueued = (network, caption) => Boolean(queuedOn.get(network)?.has((0, import_social7.normalizeQueuedCaption)(caption)));
  const turn = /* @__PURE__ */ new Map();
  for (const p of live) {
    const k = `${robPostSource(p)}|${p.network}`;
    turn.set(k, (turn.get(k) ?? 0) + 1);
  }
  const capPosts = [...opts.posts];
  const drafts = [];
  const skipped = [];
  slots.forEach((slot, i) => {
    const source = sources[i];
    const formatProblem = robFormatProblem(slot.network, slot.format);
    if (formatProblem) {
      skipped.push({ slot, reason: formatProblem });
      return;
    }
    const kit = opts.kits[source];
    if (!kit) {
      skipped.push({ slot, reason: `The ${ROB_SOURCE_LABEL[source]} kit is not loaded.` });
      return;
    }
    const topics = source === "referral" ? ROB_REFERRAL_TOPICS : ROB_UGC_TOPICS;
    const k = `${source}|${slot.network}`;
    const n = turn.get(k) ?? 0;
    turn.set(k, n + 1);
    const picked = (() => {
      const ctaVariants = Math.max(1, kit.ctas.length);
      const hookVariants = Math.max(1, kit.hooks.length);
      for (let h = 0; h < hookVariants; h++) {
        for (let c = 0; c < ctaVariants; c++) {
          for (let t = 0; t < topics.length; t++) {
            const topic2 = topics[(n + t) % topics.length];
            const link2 = topic2.asset ? referralLink({ asset: topic2.asset, channel: slot.network }) : "";
            const caption2 = robFillCaption({ source, network: slot.network, format: slot.format, topic: topic2, kit, link: link2, ctaIndex: n, variant: { cta: c, hook: h } });
            if (!isQueued(slot.network, caption2)) return { topic: topic2, link: link2, caption: caption2 };
          }
        }
      }
      return null;
    })();
    if (!picked) {
      skipped.push({ slot, reason: `Every ${ROB_SOURCE_LABEL[source]} caption the template can write is already queued on ${slot.network}; no duplicate is drafted (PLAT-772). The RCG writer (S7) writes new ones.` });
      return;
    }
    const { topic, link } = picked;
    let caption = picked.caption;
    let note = "";
    const pack = source === "referral" && slot.network === "linkedin" && topic.companyPost ? opts.companyPosts?.find((c) => c.n === topic.companyPost && !usedCompany.has(c.n) && !liveCaptions.has(c.caption.trim())) : void 0;
    if (pack && !companyPostProblems(pack).length && !isQueued(slot.network, withRobSignature(pack.caption))) {
      caption = withRobSignature(pack.caption);
      usedCompany.add(pack.n);
      note = ` Long-form caption from company post ${pack.n}. Overlay headline: ${pack.overlay}.`;
    } else if (slot.network === "linkedin") {
      note = " Expand to the 350 to 500 word LinkedIn narrative before Approve.";
    }
    const problems = robSourceCopyProblems(caption, { source, linkUrl: link });
    if (problems.length) {
      skipped.push({ slot, reason: problems[0] });
      return;
    }
    if (!isTitleCase(topic.title)) {
      skipped.push({ slot, reason: `Title needs Title Case: ${topic.title}` });
      return;
    }
    if (slot.network === "youtube") {
      const titleProblem = (0, import_social7.youtubeCaptionTitleProblem)(caption);
      if (titleProblem) {
        skipped.push({ slot, reason: titleProblem });
        return;
      }
    }
    const capWarning = robCapWarning(robCapState({ network: slot.network, format: slot.format, at: slot.scheduledAt, posts: capPosts }));
    const spec = mediaSpec(slot.network, slot.format);
    drafts.push({
      ...slot,
      source,
      topic: topic.key,
      title: topic.title,
      caption,
      linkUrl: link,
      asset: topic.asset || "",
      sourceRef: `fill-${source}-${slot.network}-${slot.format}-${slot.date}`,
      holdReason: `Fill draft (${ROB_SOURCE_LABEL[source]}, ${kit.file}). Held until approved. Add media before Approve: ${spec}. Title: ${topic.title}. Narration voice ${ROB_REFERRALS_VOICE_NAME}.${note}`,
      capWarning
    });
    remember(slot.network, caption);
    capPosts.push({ network: slot.network, format: slot.format, status: "held", scheduledAt: slot.scheduledAt, publishedAt: null });
  });
  return { drafts, skipped };
}
var ROB_YOUTUBE_CHANNEL_LINE = "On this channel I share what I learn about remote AI training work, paid UGC apps and programs for small businesses. Every referral link I post is labelled, and the terms are on each listing.";
var ROB_YOUTUBE_TAGS = {
  referral: ["Rob Gregory", "AI training", "remote work", "freelance work", "small business", "artificial intelligence", "future of work", "expert projects", "data for AI", "work from home"],
  ugc: ["Rob Gregory", "UGC", "UGC creator", "paid UGC", "creator tips", "side hustle", "content creator", "brand deals", "UGC portfolio", "creator economy"]
};
var YT_TAG_TOTAL_MAX = 500;
var YT_TAGS_MAX = 15;
var norm = (t) => t.toLowerCase().replace(/\s+/g, " ").trim();
function robLongYoutubeCopy(input) {
  const blocks = String(input.caption || "").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const narration = String(input.narration || "").replace(/\s+/g, " ").trim();
  const spoken = norm(narration);
  const isTags = (b) => b.split(/\s+/).every((w) => w.startsWith("#"));
  const [title = "", ...rest] = blocks;
  const hashtags = rest.filter(isTags);
  const lines = rest.filter((b) => !isTags(b) && !(spoken && spoken.includes(norm(b))));
  const have = norm(blocks.join(" "));
  const about = [ROB_ABOUT_LINE, ROB_YOUTUBE_CHANNEL_LINE].filter((l) => !have.includes(norm(l)));
  const chapters = narration ? (0, import_social7.youtubeChapterLines)(narration, input.durationSec) : null;
  const caption = [title, narration, ...lines, ...about, ...chapters?.length ? [chapters.join("\n")] : [], ...hashtags].filter(Boolean).join("\n\n");
  const fromTags = hashtags.join(" ").split(/\s+/).map((t) => t.replace(/^#/, "").replace(/([a-z])([A-Z])/g, "$1 $2").trim());
  const tags = [];
  let total = 0;
  for (const t of [input.keywords?.primaryKeyword || "", ...input.keywords?.secondaryKeywords || [], ...fromTags, ...ROB_YOUTUBE_TAGS[input.source]]) {
    const tag = String(t || "").replace(/[<>,]/g, " ").replace(/\s+/g, " ").trim();
    if (!tag || tag.length > 30 || tags.some((x) => norm(x) === norm(tag))) continue;
    if (total + tag.length > YT_TAG_TOTAL_MAX || tags.length >= YT_TAGS_MAX) break;
    tags.push(tag);
    total += tag.length;
  }
  return { caption, tags, words: (0, import_social7.descriptionWords)(caption), chapters: (0, import_social7.hasChapterLines)(caption) };
}
var ROB_FILL_MEDIA_TRIES = 3;
var ROB_VIDEO_FILE = /\.(mp4|mov|webm|m4v)(\?|$)/i;
var LANE_LABEL = { image: "image", short: "Short", long: "long video" };
function robFillMediaProblem(draft, media) {
  const urls = (media?.mediaUrls || []).map((u) => String(u || "").trim()).filter(Boolean);
  if (draft.format === "image") {
    return urls.some((u) => !ROB_VIDEO_FILE.test(u)) ? null : `Missing image (${mediaSpec(draft.network, draft.format)})`;
  }
  const voice = String(media?.voiceId || "").trim();
  if (media?.renderQueued && voice === ROB_REFERRALS_VOICE_ID) return null;
  if (!urls.some((u) => ROB_VIDEO_FILE.test(u))) return `Missing video (${mediaSpec(draft.network, draft.format)})`;
  if (voice !== ROB_REFERRALS_VOICE_ID) {
    return `Voice fail: ${voice || "missing"}. Need ${ROB_REFERRALS_VOICE_ID} (${ROB_REFERRALS_VOICE_NAME})`;
  }
  return null;
}
function robFillMediaHowToPass(draft) {
  const target = robConformTarget(draft.network, draft.format, "media");
  const size = target ? `${target.width}x${target.height}` : "the channel size";
  const label = draft.network === "facebook" ? "Facebook" : draft.network === "instagram" ? "Instagram" : draft.network;
  if (draft.format === "image") {
    return `Needs my image before Approve: I pick one from my gallery or upload my own ${size} JPG or PNG on this ${label} post (Edit), then run preflight again.`;
  }
  return `Needs my video before Approve: I upload my ${size} MP4 (9:16, under 60 seconds) on this ${label} post (Edit), then run preflight again.`;
}
async function completeRobFillMedia(drafts, maker, opts) {
  const tries = Math.max(1, Math.min(ROB_FILL_MEDIA_TRIES, Math.floor(opts?.tries ?? ROB_FILL_MEDIA_TRIES)));
  const ready = [];
  const flagged = [];
  for (const original of drafts) {
    const slot = { network: original.network, format: original.format, scheduledAt: original.scheduledAt, date: original.date };
    const lane = `${original.date} ${original.network} ${LANE_LABEL[original.format] || original.format}`;
    let draft = original;
    if (opts?.voiceRules) {
      const cap = rcgVoiceGate(original.caption);
      const title = rcgVoiceGate(original.title);
      if (!cap.ok || !title.ok) {
        flagged.push({ slot, reason: `${lane}: ${(!cap.ok ? cap.problems : !title.ok ? title.problems : [])[0]} No draft was written.` });
        continue;
      }
      draft = { ...original, caption: cap.text, title: title.text };
    }
    if (!maker && opts?.keepWithoutMedia?.(draft)) {
      ready.push({ ...draft, holdReason: `${draft.holdReason} ${robFillMediaHowToPass(draft)}`, media: { mediaUrls: [] } });
      continue;
    }
    if (!maker) {
      const missing = robFillMediaProblem(draft, null) || "Missing media";
      flagged.push({
        slot,
        reason: `${lane}: ${missing}. RCG Fill cannot make ${draft.format === "image" ? "images" : `video in ${ROB_REFERRALS_VOICE_NAME}'s voice`} yet, so no draft was written.`
      });
      continue;
    }
    const log = [];
    let done = null;
    let problem = "";
    for (let attempt = 1; attempt <= tries; attempt++) {
      try {
        const media = await maker(draft, attempt, problem);
        problem = robFillMediaProblem(draft, media) || "";
        if (!problem) {
          done = media;
          break;
        }
      } catch (err) {
        problem = err instanceof Error ? err.message.slice(0, 200) : "Media maker failed";
      }
      log.push(`try ${attempt}: ${problem}`);
    }
    if (done) ready.push({ ...draft, media: done });
    else flagged.push({ slot, reason: `${lane}: ${problem} after ${tries} tries (${log.join("; ")}). No draft was written.` });
  }
  return { ready, flagged };
}
var LANE_KIND = { image: "feed", short: "short", long: "video" };
function robFillWindowRows(opts) {
  const now = opts.now ?? /* @__PURE__ */ new Date();
  const weeks = Math.max(1, Math.min(ROB_FILL_MAX_WEEKS, Math.floor(opts.weeks ?? ROB_FILL_DEFAULT_WEEKS)));
  const open = planRobFillSlots({ networks: opts.networks, posts: opts.posts, weeks, now });
  const monday0 = etParts(new Date(etWeekRange(now.toISOString()).start)).date;
  const rows = /* @__PURE__ */ new Map();
  for (const lane of ROB_FILL_LANES) {
    if (!opts.networks.includes(lane.network)) continue;
    if (robFormatProblem(lane.network, lane.format)) continue;
    const kind = LANE_KIND[lane.format] || "feed";
    const key = `${lane.network}|${kind}`;
    const row = rows.get(key) ?? { channel: lane.network, kind, required: 0, filled: 0, open: 0 };
    for (let w = 0; w < weeks; w++) {
      for (const weekday of lane.weekdays) {
        const date = ymdAdd(monday0, w * 7 + weekday - 1);
        if (!checkRobSchedule({ date, time: lane.time, format: lane.format, now }).ok) continue;
        row.required += 1;
      }
    }
    row.open = open.filter((s) => s.network === lane.network && LANE_KIND[s.format] === kind).length;
    row.filled = Math.max(0, row.required - row.open);
    rows.set(key, row);
  }
  return { windowWeeks: weeks, rows: [...rows.values()] };
}

// src/rob-native-publish.ts
var import_social8 = require("@hskrg/social");
var ROB_NATIVE_NETWORKS = ["linkedin", "youtube"];
function isRobNativeNetwork(network) {
  return ROB_NATIVE_NETWORKS.includes(network);
}
async function observe(deps, outcome) {
  if (!deps.onOutcome) return;
  try {
    await deps.onOutcome(outcome);
  } catch {
  }
}
function packageFormat(format, network) {
  if (format === "image") return "feed";
  if (format === "long") return "video";
  if (format === "short" && network === "instagram") return "reel";
  return format;
}
function linkedInImagePost(row) {
  if (!robMediaNameFromUrl(row.mediaUrls[0] || "")) return false;
  const invite = Object.entries(ROB_REFERRAL_ASSETS).some(([id, a]) => isRobUgcAsset(id) && a.url === row.linkUrl);
  return invite || /https?:\/\//i.test(row.caption);
}
function robYoutubeTitle(row) {
  const own = String(row.title || "").replace(/\s+/g, " ").trim();
  if (own) return own;
  const first = (0, import_social8.captionTitleLine)(row.caption).replace(/\s+/g, " ").trim();
  if (first.length <= import_social8.YOUTUBE_TITLE_MAX) return first;
  return first.length <= import_social8.YOUTUBE_PLATFORM_TITLE_MAX && !/[.!?…]\s+\S/u.test(first) ? first : "";
}
function isRobCheckedNetwork(network) {
  return isRobNativeNetwork(network) || network === "facebook" || network === "instagram";
}
var VIDEO_FORMATS = /* @__PURE__ */ new Set(["short", "long", "reel", "video"]);
function robRowIsVideo(row) {
  if (row.network === "tiktok") return true;
  if (VIDEO_FORMATS.has(String(row.format || "").toLowerCase())) return true;
  return /\.(mp4|mov|webm|m4v)(\?|#|$)/i.test(String(row.mediaUrls?.[0] || ""));
}
function robNativePost(row) {
  const network = row.network;
  const first = network === "youtube" ? robYoutubeTitle(row) : (0, import_social8.captionTitleLine)(row.caption);
  if (network === "facebook" || network === "instagram") {
    const video = robRowIsVideo(row);
    return {
      channel: network,
      format: packageFormat(row.format, network),
      caption: row.caption,
      // Instagram captions do not link; the link is already in the caption copy. Facebook gets it
      // appended by the adapter when the caption lacks it.
      linkUrl: network === "facebook" ? row.linkUrl || void 0 : void 0,
      imageUrls: video ? [] : row.mediaUrls,
      ...video ? { videoUrl: row.mediaUrls[0], ...row.coverUrl ? { thumbnailUrl: row.coverUrl } : {} } : {}
    };
  }
  return {
    channel: network,
    format: packageFormat(row.format),
    caption: row.caption,
    linkUrl: network === "linkedin" && linkedInImagePost(row) ? void 0 : row.linkUrl || void 0,
    imageUrls: network === "linkedin" ? row.mediaUrls : [],
    ...network === "youtube" ? { videoUrl: row.mediaUrls[0], title: first, syntheticMedia: true, thumbnailUrl: row.coverUrl || void 0, ...row.youtubeTags?.length ? { tags: [...row.youtubeTags] } : {} } : {}
  };
}
async function publishApprovedRobPost(row, deps) {
  if (!isRobNativeNetwork(row.network)) return { handled: false };
  if (!(0, import_social8.socialPublishPauseGate)("rcg native publish")) return { handled: true, published: false, reason: import_social8.SOCIAL_PUBLISH_PAUSED_LOG, publishPaused: true };
  const problems = robSourceCopyProblems(row.caption, { source: robPostSource(row), linkUrl: row.linkUrl });
  if (problems.length) return { handled: true, published: false, reason: problems[0] };
  if (row.status !== "scheduled" || !row.approvedBy) {
    return { handled: true, published: false, reason: "Only an approved draft publishes." };
  }
  if (Date.parse(row.scheduledAt) > Date.now()) {
    return { handled: true, published: false, reason: "It publishes at its scheduled time." };
  }
  if ((0, import_social8.socialPostPastDue)(row.scheduledAt)) {
    return { handled: true, published: false, reason: `Not sent: ${import_social8.SOCIAL_PAST_DUE_REASON}. It moves to its next open slot.`, pastDue: true };
  }
  const formatProblem = robFormatProblem(row.network, row.format);
  if (formatProblem) {
    const reason = `Held: ${formatProblem} Use Edit to change it, then approve again.`;
    if (deps.hold) await deps.hold(row, reason);
    return { handled: true, published: false, reason };
  }
  const check = (0, import_social8.prePublishCheck)(robNativePost(row), { stage: "publish" });
  if (!check.ok) {
    if (deps.hold) await deps.hold(row, check.reason);
    return { handled: true, published: false, reason: check.reason };
  }
  const creds = await deps.loadCreds(row.network);
  if (!creds) {
    const label = { linkedin: "LinkedIn", youtube: "YouTube" }[row.network];
    return { handled: true, published: false, reason: `${label} is not connected. The post stays approved and waiting.` };
  }
  if (!await deps.claim(row.id)) return { handled: true, published: false, reason: "Another run already has this post." };
  try {
    const result = await deps.publish(robNativePost(row), creds, row);
    await deps.markPublished(row.id, result.externalId, result.url);
    await observe(deps, { ok: true, row, creds, externalId: result.externalId });
    return { handled: true, published: true, externalId: result.externalId };
  } catch (e) {
    const uploaded = e.externalId;
    if (uploaded && e instanceof Error && e.message.startsWith("YouTube thumbnail failed")) {
      await deps.markPublished(row.id, uploaded);
      await observe(deps, { ok: true, row, creds, externalId: uploaded });
      return { handled: true, published: true, externalId: uploaded };
    }
    const message = (e instanceof Error ? e.message : "Publish failed.").slice(0, 500);
    await deps.markFailed(row.id, message);
    await observe(deps, { ok: false, row, creds, error: e, message });
    return { handled: true, published: false, reason: message };
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BLOCKED_COUNTRIES,
  BLOCKED_DIRECTORIES,
  COMPANY_POSTS_MARKDOWN,
  COMPANY_PROGRAMS,
  COMPANY_SOURCES,
  COMPANY_STATUSES,
  CONTACT_CSV_HEADER,
  CONTACT_UA,
  COUNTRY_NAMES,
  COURTLISTENER_WINDOW_DAYS,
  CREATOR_COUNTRIES,
  CREATOR_PROGRAMS,
  EDGAR_DEREG_QUERIES,
  EDGAR_WINDOW_DAYS,
  EMAIL_STATUSES,
  EMAIL_VERIFICATION,
  EUROPEPMC_LAG_DAYS,
  EUROPEPMC_QUERIES,
  EUROPEPMC_WINDOW_DAYS,
  EXPERT_PROGRAM,
  EXPERT_PROGRAMS,
  HEADCOUNT_FLOOR,
  MAX_CONTACT_ROWS,
  MAX_JOB_TITLE,
  MAX_VERIFY_ROWS,
  OPENALEX_MAX_PAGES,
  OPENALEX_MIN_CITATIONS,
  OPENALEX_PER_RUN,
  OPENALEX_QUERIES,
  OPENCORPORATES_MAX_PAGES,
  ORCID_MAX_PAGES,
  ORCID_PER_RUN,
  ORCID_PUBLIC_EMAIL,
  ORCID_QUERIES,
  PAYOUT_TIERS,
  PAYOUT_TIER_LABEL,
  PHYSICAL_WORK_NAICS_PREFIXES,
  POOL_CSV_COLUMNS,
  POOL_SEND_COUNTRIES,
  POOL_TYPES,
  POOL_WORKSPACE,
  PROSPECT_STATUSES,
  RCG_ACCOUNTS_RETURN,
  RCG_PACKAGE_VERSION,
  RCG_RETURN_ORIGIN,
  RCG_RETURN_PATHS,
  RCG_VOICE_DIRECTION,
  ROBOTS_AGENT,
  ROB_ABOUT_LINE,
  ROB_BRAND_NAME,
  ROB_BUFFER_NETWORKS,
  ROB_BUFFER_NOT_MAPPED,
  ROB_BUFFER_OWNER,
  ROB_CONNECT_ORIGIN,
  ROB_CONTENT_SOURCES,
  ROB_DESK_RETURN,
  ROB_FILL_DEFAULT_UGC_PERCENT,
  ROB_FILL_DEFAULT_WEEKS,
  ROB_FILL_LANES,
  ROB_FILL_MAX_WEEKS,
  ROB_FILL_MEDIA_TRIES,
  ROB_GO_ORIGIN,
  ROB_KIT_FILE,
  ROB_MEDIA_MAX_COVER_BYTES,
  ROB_MEDIA_MAX_IMAGE_BYTES,
  ROB_MEDIA_MAX_VIDEO_BYTES,
  ROB_MEDIA_PART_BYTES,
  ROB_MEDIA_PATH,
  ROB_META_ACCOUNT,
  ROB_NATIVE_NETWORKS,
  ROB_OVERRIDE_NOTE_MIN,
  ROB_PROGRAMS,
  ROB_PROGRAM_IDS,
  ROB_REFERRALS_APPROVER,
  ROB_REFERRALS_DISCLOSURE,
  ROB_REFERRALS_KIT_MARKDOWN,
  ROB_REFERRALS_LABEL,
  ROB_REFERRALS_MAILBOX,
  ROB_REFERRALS_OWNER,
  ROB_REFERRALS_PROGRAM_DISCLOSURE,
  ROB_REFERRALS_UGC_DISCLOSURE,
  ROB_REFERRALS_UGC_DISCLOSURE_SHORT,
  ROB_REFERRALS_VOICE_ID,
  ROB_REFERRALS_VOICE_NAME,
  ROB_REFERRALS_WARMUP_DAILY_CAP,
  ROB_REFERRALS_WARMUP_DAYS,
  ROB_REFERRALS_WORKSPACE,
  ROB_REFERRALS_WRITER_RULES,
  ROB_REFERRAL_ACCOUNT_ORDER,
  ROB_REFERRAL_ASSETS,
  ROB_REFERRAL_CHANNELS,
  ROB_REFERRAL_CONNECT,
  ROB_REFERRAL_FORMATS,
  ROB_REFERRAL_TOPICS,
  ROB_SHORT_MAX_SECONDS,
  ROB_SIGNATURE_LINE,
  ROB_SOURCE_LABEL,
  ROB_SOURCING_RULES,
  ROB_STATE_SECRET_ENV_NAMES,
  ROB_UGC_KIT_MARKDOWN,
  ROB_UGC_TOPICS,
  ROB_VERIFY_POLICY,
  ROB_YOUTUBE_CHANNEL_LINE,
  ROB_YOUTUBE_TAGS,
  SAM_COMPANY_MAX_PAGES,
  SAM_FEDERAL_NAICS,
  SAM_KEY_ENVS,
  SAM_MAX_PAGES,
  SAM_QUERIES,
  SPECIALIST_CLUSTERS,
  SPECIALIST_IMPORTERS,
  UNCOVERED_SOURCES,
  UNSPLASH_NOT_CONFIGURED,
  UNSPLASH_UTM_SOURCE,
  VOLUME_CLUSTERS,
  WESTERN_COUNTRIES,
  admitCompany,
  admitExperts,
  angleFor,
  angleIsSafe,
  assignFillSources,
  assignableProgramValues,
  checkRobConnectState,
  checkRobSchedule,
  classifyContact,
  classifyEmail,
  clusterBucket,
  clusterTier,
  clustersForBand,
  coldEmailDecision,
  companyPostProblems,
  companyPostSchedule,
  completeRobFillMedia,
  contactBudget,
  countingFetch,
  countryFromAffiliation,
  countsAsPublished,
  courtListenerRecap,
  csvCell,
  cursorDate,
  dedupeKey,
  describeRobMedia,
  discoverAndVerify,
  edgarDeregistrations,
  emailFormatOk,
  emailMatchesName,
  errorCode,
  etParts,
  etToIso,
  etWeekRange,
  europePmcWindow,
  europepmc,
  filterBySource,
  filterProspects,
  filterProspectsByProgram,
  formatRobReferralsSection,
  greetingFor,
  inspectRobMedia,
  isPublicSourceUrl,
  isReady,
  isRobBufferNetwork,
  isRobCheckedNetwork,
  isRobNativeNetwork,
  isRobProgramId,
  isRobReferralChannel,
  isRobSignatureLine,
  isRobUgcAsset,
  isRobUgcInviteUrl,
  isSuppressed,
  isTitleCase,
  kitSections,
  mapDecisionMaker,
  mapUnsplashResults,
  mergeSourceTags,
  missingEnvReason,
  mp4Info,
  normalizeEmail,
  openCorporates,
  openalex,
  orcid,
  orcidContact,
  orcidIdOf,
  orcidPerson,
  orcidRecordUrl,
  organizationFromAffiliation,
  pageFor,
  parseCompanyPosts,
  parseContactsCsv,
  parseCsv,
  parseRobKit,
  parseRobMediaName,
  partnerDisclosed,
  payoutLeaks,
  persistVerifyResults,
  pickedPhoto,
  planRobFillSlots,
  planSources,
  poolCounts,
  poolCsvFiles,
  poolNotReadyCounts,
  poolReadiness,
  profilePageEmail,
  programAssetUrl,
  programCopyProblems,
  programForProspect,
  programGoUrl,
  programLink,
  programSequenceProblems,
  prospectCsvRow,
  prospectStatusFor,
  publicDirectories,
  publishApprovedRobPost,
  pubmedUrl,
  rankExperts,
  rcgFirstPersonFix,
  rcgReturnUrl,
  rcgSocialVoiceProblems,
  rcgVoiceGate,
  readContentSource,
  readEnvAny,
  readImageCredit,
  referralCopyProblems,
  referralCopyRules,
  referralDisclosed,
  referralDraftCaption,
  referralLink,
  referralVideoQuietHours,
  renderProgramSequence,
  resolveSourceTag,
  robAppCredentials,
  robAttachedMediaProblem,
  robBufferChannelNames,
  robBufferConnectPrompt,
  robBufferHandle,
  robCallbackUri,
  robCapState,
  robCapWarning,
  robConformTarget,
  robConnectConfigProblem,
  robConnectEnvReport,
  robConnectHostAllowed,
  robConnectStartUrl,
  robCoverProblem,
  robDeskUrl,
  robEnvState,
  robFill,
  robFillBlockedInput,
  robFillCaption,
  robFillDeskInputs,
  robFillMediaHowToPass,
  robFillMediaProblem,
  robFillObjectId,
  robFillWindowRows,
  robFormatProblem,
  robFormatsFor,
  robImageSpec,
  robLateBy,
  robLinkedInScopes,
  robLongYoutubeCopy,
  robMediaLabel,
  robMediaName,
  robMediaNameFromUrl,
  robMediaProblem,
  robNativePost,
  robPoolContactsDeskInput,
  robPostSource,
  robProgram,
  robProgramStats,
  robPublishNowCheck,
  robQueueState,
  robReferralAccountRows,
  robReferralSendsAuthorized,
  robReferralsCancelInput,
  robReferralsDeskInput,
  robReferralsWarmupDay,
  robRepublishWhy,
  robRowIsVideo,
  robSafeReturn,
  robSendCapReason,
  robSourceCopyProblems,
  robStateSecret,
  robYouTubeScopes,
  robYoutubeTitle,
  rotate,
  runCompanyImporters,
  runCursor,
  runExpertImporters,
  samApiKey,
  samFederal,
  samGov,
  signRobConnectState,
  sourceHasBand,
  sourcingResultLine,
  statusCounts,
  str,
  subjectIsAllowed,
  toCsv,
  toDiscoveryRows,
  toPoolInput,
  ugcAssetForUrl,
  ugcDisclosed,
  unsplashCropUrl,
  unsplashErrorMessage,
  unsplashPhotoUrl,
  unsplashSearchUrl,
  unsplashUtm,
  validateContact,
  validateJobLink,
  verifyProgramFor,
  weeklyCapBlock,
  withPhotoCredit,
  withReferralDisclosure,
  withRobSignature,
  wrappedPage,
  writeContact
});
