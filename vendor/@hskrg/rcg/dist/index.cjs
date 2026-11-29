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
  COMPANY_PROGRAMS: () => COMPANY_PROGRAMS,
  COMPANY_SOURCES: () => COMPANY_SOURCES,
  COMPANY_STATUSES: () => COMPANY_STATUSES,
  CONTACT_CSV_HEADER: () => CONTACT_CSV_HEADER,
  CONTACT_UA: () => CONTACT_UA,
  EDGAR_QUERIES: () => EDGAR_QUERIES,
  EMAIL_STATUSES: () => EMAIL_STATUSES,
  EMAIL_VERIFICATION: () => EMAIL_VERIFICATION,
  EXPERT_PROGRAM: () => EXPERT_PROGRAM,
  HEADCOUNT_FLOOR: () => HEADCOUNT_FLOOR,
  MAX_CONTACT_ROWS: () => MAX_CONTACT_ROWS,
  MAX_VERIFY_ROWS: () => MAX_VERIFY_ROWS,
  OPENALEX_QUERIES: () => OPENALEX_QUERIES,
  ORCID_QUERIES: () => ORCID_QUERIES,
  PAYOUT_TIERS: () => PAYOUT_TIERS,
  PAYOUT_TIER_LABEL: () => PAYOUT_TIER_LABEL,
  PHYSICAL_WORK_NAICS_PREFIXES: () => PHYSICAL_WORK_NAICS_PREFIXES,
  POOL_CSV_COLUMNS: () => POOL_CSV_COLUMNS,
  POOL_TYPES: () => POOL_TYPES,
  POOL_WORKSPACE: () => POOL_WORKSPACE,
  PROSPECT_STATUSES: () => PROSPECT_STATUSES,
  ROB_CONTENT_SOURCES: () => ROB_CONTENT_SOURCES,
  ROB_DESK_RETURN: () => ROB_DESK_RETURN,
  ROB_MEDIA_MAX_COVER_BYTES: () => ROB_MEDIA_MAX_COVER_BYTES,
  ROB_MEDIA_MAX_IMAGE_BYTES: () => ROB_MEDIA_MAX_IMAGE_BYTES,
  ROB_MEDIA_MAX_VIDEO_BYTES: () => ROB_MEDIA_MAX_VIDEO_BYTES,
  ROB_MEDIA_PART_BYTES: () => ROB_MEDIA_PART_BYTES,
  ROB_MEDIA_PATH: () => ROB_MEDIA_PATH,
  ROB_META_ACCOUNT: () => ROB_META_ACCOUNT,
  ROB_OVERRIDE_NOTE_MIN: () => ROB_OVERRIDE_NOTE_MIN,
  ROB_REFERRALS_APPROVER: () => ROB_REFERRALS_APPROVER,
  ROB_REFERRALS_DISCLOSURE: () => ROB_REFERRALS_DISCLOSURE,
  ROB_REFERRALS_LABEL: () => ROB_REFERRALS_LABEL,
  ROB_REFERRALS_MAILBOX: () => ROB_REFERRALS_MAILBOX,
  ROB_REFERRALS_OWNER: () => ROB_REFERRALS_OWNER,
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
  ROB_SHORT_MAX_SECONDS: () => ROB_SHORT_MAX_SECONDS,
  ROB_SOURCE_LABEL: () => ROB_SOURCE_LABEL,
  ROB_STATE_SECRET_ENV_NAMES: () => ROB_STATE_SECRET_ENV_NAMES,
  ROB_VERIFY_POLICY: () => ROB_VERIFY_POLICY,
  SAM_KEY_ENVS: () => SAM_KEY_ENVS,
  SAM_QUERIES: () => SAM_QUERIES,
  SPECIALIST_CLUSTERS: () => SPECIALIST_CLUSTERS,
  SPECIALIST_IMPORTERS: () => SPECIALIST_IMPORTERS,
  UNCOVERED_SOURCES: () => UNCOVERED_SOURCES,
  UNSPLASH_NOT_CONFIGURED: () => import_social3.UNSPLASH_NOT_CONFIGURED,
  UNSPLASH_UTM_SOURCE: () => UNSPLASH_UTM_SOURCE,
  VOLUME_CLUSTERS: () => VOLUME_CLUSTERS,
  WESTERN_COUNTRIES: () => WESTERN_COUNTRIES,
  admitCompany: () => admitCompany,
  admitExperts: () => admitExperts,
  angleFor: () => angleFor,
  angleIsSafe: () => angleIsSafe,
  checkRobConnectState: () => checkRobConnectState,
  checkRobSchedule: () => checkRobSchedule,
  classifyContact: () => classifyContact,
  classifyEmail: () => classifyEmail,
  clusterBucket: () => clusterBucket,
  clusterTier: () => clusterTier,
  clustersForBand: () => clustersForBand,
  coldEmailDecision: () => coldEmailDecision,
  countsAsPublished: () => countsAsPublished,
  courtListenerRecap: () => courtListenerRecap,
  csvCell: () => csvCell,
  dedupeKey: () => dedupeKey,
  describeRobMedia: () => describeRobMedia,
  discoverAndVerify: () => discoverAndVerify,
  edgarCounsel: () => edgarCounsel,
  edgarDeregistrations: () => edgarDeregistrations,
  emailFormatOk: () => emailFormatOk,
  errorCode: () => errorCode,
  etParts: () => etParts,
  etToIso: () => etToIso,
  etWeekRange: () => etWeekRange,
  filterBySource: () => filterBySource,
  filterProspects: () => filterProspects,
  formatRobReferralsSection: () => formatRobReferralsSection,
  inspectRobMedia: () => inspectRobMedia,
  isPublicSourceUrl: () => isPublicSourceUrl,
  isReady: () => isReady,
  isRobReferralChannel: () => isRobReferralChannel,
  isRobUgcAsset: () => isRobUgcAsset,
  isRobUgcInviteUrl: () => isRobUgcInviteUrl,
  isSuppressed: () => isSuppressed,
  isTitleCase: () => isTitleCase,
  mapDecisionMaker: () => mapDecisionMaker,
  mapUnsplashResults: () => mapUnsplashResults,
  mergeSourceTags: () => mergeSourceTags,
  missingEnvReason: () => missingEnvReason,
  mp4Info: () => mp4Info,
  normalizeEmail: () => normalizeEmail,
  openCorporates: () => openCorporates,
  openalex: () => openalex,
  orcid: () => orcid,
  parseContactsCsv: () => parseContactsCsv,
  parseCsv: () => parseCsv,
  parseRobMediaName: () => parseRobMediaName,
  partnerDisclosed: () => partnerDisclosed,
  payoutLeaks: () => payoutLeaks,
  persistVerifyResults: () => persistVerifyResults,
  pickedPhoto: () => pickedPhoto,
  planSources: () => planSources,
  poolCounts: () => poolCounts,
  poolCsvFiles: () => poolCsvFiles,
  prospectCsvRow: () => prospectCsvRow,
  prospectStatusFor: () => prospectStatusFor,
  publicDirectories: () => publicDirectories,
  rankExperts: () => rankExperts,
  readContentSource: () => readContentSource,
  readEnvAny: () => readEnvAny,
  readImageCredit: () => readImageCredit,
  referralCopyProblems: () => referralCopyProblems,
  referralCopyRules: () => referralCopyRules,
  referralDisclosed: () => referralDisclosed,
  referralDraftCaption: () => referralDraftCaption,
  referralLink: () => referralLink,
  referralVideoQuietHours: () => referralVideoQuietHours,
  resolveSourceTag: () => resolveSourceTag,
  robAppCredentials: () => robAppCredentials,
  robAttachedMediaProblem: () => robAttachedMediaProblem,
  robCallbackUri: () => robCallbackUri,
  robCapState: () => robCapState,
  robCapWarning: () => robCapWarning,
  robConformTarget: () => robConformTarget,
  robConnectConfigProblem: () => robConnectConfigProblem,
  robConnectEnvReport: () => robConnectEnvReport,
  robConnectHostAllowed: () => robConnectHostAllowed,
  robCoverProblem: () => robCoverProblem,
  robDeskUrl: () => robDeskUrl,
  robEnvState: () => robEnvState,
  robFillBlockedInput: () => robFillBlockedInput,
  robFillDeskInputs: () => robFillDeskInputs,
  robFillObjectId: () => robFillObjectId,
  robImageSpec: () => robImageSpec,
  robLateBy: () => robLateBy,
  robLinkedInScopes: () => robLinkedInScopes,
  robMediaLabel: () => robMediaLabel,
  robMediaName: () => robMediaName,
  robMediaNameFromUrl: () => robMediaNameFromUrl,
  robMediaProblem: () => robMediaProblem,
  robPoolContactsDeskInput: () => robPoolContactsDeskInput,
  robPostSource: () => robPostSource,
  robPublishNowCheck: () => robPublishNowCheck,
  robQueueState: () => robQueueState,
  robReferralAccountRows: () => robReferralAccountRows,
  robReferralSendsAuthorized: () => robReferralSendsAuthorized,
  robReferralsCancelInput: () => robReferralsCancelInput,
  robReferralsDeskInput: () => robReferralsDeskInput,
  robReferralsWarmupDay: () => robReferralsWarmupDay,
  robRepublishWhy: () => robRepublishWhy,
  robSendCapReason: () => robSendCapReason,
  robSourceCopyProblems: () => robSourceCopyProblems,
  robStateSecret: () => robStateSecret,
  robYouTubeScopes: () => robYouTubeScopes,
  runCompanyImporters: () => runCompanyImporters,
  runExpertImporters: () => runExpertImporters,
  samApiKey: () => samApiKey,
  samFederal: () => samFederal,
  samGov: () => samGov,
  signRobConnectState: () => signRobConnectState,
  sourcingResultLine: () => sourcingResultLine,
  statusCounts: () => statusCounts,
  str: () => str,
  subjectIsAllowed: () => subjectIsAllowed,
  toCsv: () => toCsv,
  toDiscoveryRows: () => toDiscoveryRows,
  toPoolInput: () => toPoolInput,
  ugcAssetForUrl: () => ugcAssetForUrl,
  ugcDisclosed: () => ugcDisclosed,
  unsplashCropUrl: () => import_social3.unsplashCropUrl,
  unsplashErrorMessage: () => import_social3.unsplashErrorMessage,
  unsplashPhotoUrl: () => import_social3.unsplashPhotoUrl,
  unsplashSearchUrl: () => import_social3.unsplashSearchUrl,
  unsplashUtm: () => unsplashUtm,
  validateContact: () => validateContact,
  verifyProgramFor: () => verifyProgramFor,
  weeklyCapBlock: () => weeklyCapBlock,
  withPhotoCredit: () => withPhotoCredit,
  withReferralDisclosure: () => withReferralDisclosure,
  writeContact: () => writeContact
});
module.exports = __toCommonJS(src_exports);

// src/rob-referrals.ts
var ROB_REFERRALS_WORKSPACE = "rob-referrals";
var ROB_REFERRALS_LABEL = "Rob Referrals";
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
function referralDisclosed(text) {
  return text.includes(ROB_REFERRALS_DISCLOSURE) || ROB_REFERRALS_LINKEDIN_DISCLOSURE_RE.test(text) || ROB_REFERRALS_UGC_DISCLOSURE_RE.test(text) || ROB_REFERRALS_UGC_DISCLOSURE_SHORT_RE.test(text);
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
  // Kept for the weekly-cap data. Not shown on Accounts until Rob adds them.
  { key: "facebook", label: "Facebook", weeklyCap: 3, shortsCap: null, longCap: null, onAccounts: true },
  { key: "instagram", label: "Instagram", weeklyCap: 3, shortsCap: null, longCap: null, onAccounts: true },
  { key: "tiktok", label: "TikTok", weeklyCap: 3, shortsCap: null, longCap: null, onAccounts: true },
  { key: "youtube", label: "YouTube (Rob Gregory)", weeklyCap: 4, shortsCap: 3, longCap: 1, onAccounts: true }
];
var ROB_REFERRAL_CONNECT = {
  tiktok: { via: "buffer", handle: "@robertcgregory" },
  youtube: { via: "native", handle: "Rob Gregory" },
  linkedin: { via: "native", handle: "Personal profile" },
  // PLAT-465 (Rob 11/27): Facebook and Instagram join the desk through one Facebook Page and the
  // Instagram professional account linked to it.
  facebook: { via: "native", handle: "Facebook Page" },
  instagram: { via: "native", handle: "Instagram (linked to the Page)" }
};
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
    const fallbackNote = via === "buffer" ? connected ? "Sending through the Pavilion Buffer login." : "Not linked on the Pavilion Buffer login yet. Pavilion Staff saves that key." : live.note || (connected ? "Approved posts publish here at their scheduled time." : "Not connected. Posts stay drafts.");
    const pending = Array.isArray(live.pending) ? live.pending : void 0;
    return {
      key,
      label: live.label || channel?.label || key,
      via,
      handle: live.handle || base.handle,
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
  if (!rule) return "That channel is not on Rob Referrals.";
  const same = opts.existing.filter((p) => p.network === opts.network);
  if (same.length >= rule.weeklyCap) {
    return `${rule.label} is at its weekly cap of ${rule.weeklyCap}. Image and video count together.`;
  }
  if (opts.network === "youtube" && opts.format === "short") {
    const shorts = same.filter((p) => p.format === "short").length;
    if (shorts >= (rule.shortsCap ?? 0)) return "YouTube is at its 3 Shorts cap for the week.";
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
    return { ok: false, reason: "That country is outside the Rob Referrals send list." };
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
    return { ok: false, error: "Video for Rob Referrals does not run from 11 PM to 3 AM Eastern. Pick another time." };
  }
  return { ok: true, scheduledAt };
}

// src/rob-caps.ts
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
  if (!opts.reason.trim()) return { ok: false, error: "Add a reason for publishing now." };
  if (!p.approvedBy) return { ok: false, error: "Approve this post first (with a review note), then publish it." };
  if (p.format !== "image" && referralVideoQuietHours(now)) {
    return { ok: false, error: "Video for Rob Referrals does not run from 11 PM to 3 AM Eastern. Try again after 3 AM." };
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
var import_social = require("@hskrg/social");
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
  const image = (0, import_social.imageSizeFromBytes)(buf);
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
var import_social2 = require("@hskrg/social");
var import_social3 = require("@hskrg/social");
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
  return (0, import_social2.unsplashUtm)(url, UNSPLASH_UTM_SOURCE);
}
function mapUnsplashResults(json) {
  return (0, import_social2.mapUnsplashResults)(json, UNSPLASH_UTM_SOURCE);
}
function pickedPhoto(json) {
  return (0, import_social2.pickedUnsplashPhoto)(json, UNSPLASH_UTM_SOURCE);
}
function readImageCredit(value) {
  return (0, import_social2.readImageCredit)(value);
}
function withPhotoCredit(caption, credit, add) {
  return (0, import_social2.withPhotoCredit)(caption, credit, add);
}

// src/rob-referrals-pool.ts
var POOL_TYPES = ["company", "expert"];
var COMPANY_PROGRAMS = ["defunct_data", "enterprise_data", "video_data"];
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
  const norm = (s) => s.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
  const out = [];
  for (const t of [...norm(existing), ...norm(incoming)]) if (!out.includes(t)) out.push(t);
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
function isReady(p, suppressed) {
  if (isSuppressed(p, suppressed) || p.status === "skipped") return false;
  if (!normalizeEmail(p.email)) return false;
  const country = p.country.toUpperCase();
  if (country === "GB" && p.soleTrader) return false;
  if (country === "DE" || country === "NL") return false;
  if ((country === "CA" || country === "AU") && !p.conspicuousPublicationSource.trim()) return false;
  return p.emailVerificationStatus === "verified";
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
  const clusters = [...new Set(rows.filter((r) => r.poolType === "expert").map((r) => slug(r.skillCluster)))].sort();
  for (const c of clusters) {
    files.push({
      filename: `experts-${c}.csv`,
      csv: toCsv(rows.filter((r) => r.poolType === "expert" && slug(r.skillCluster) === c), suppressed)
    });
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
function planSources(sources, band, env) {
  const run = [];
  const reports = [];
  for (const s of sources) {
    if (band !== "all" && s.band !== band) continue;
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
  let quoted = false;
  const src = String(text || "").replace(/\r\n?/g, "\n");
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"' && cell === "") quoted = true;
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
  if (!POOL_TYPES.includes(poolType)) return { ok: false, error: "pool_type must be company or expert" };
  let program = String(e.program || "").trim().toLowerCase();
  if (poolType === "expert") program = EXPERT_PROGRAM;
  else if (!COMPANY_PROGRAMS.includes(program)) {
    return { ok: false, error: `program must be one of ${COMPANY_PROGRAMS.join(", ")}` };
  }
  const companyName = String(e.companyName || "").trim();
  if (!companyName) return { ok: false, error: "company_name is required" };
  const email = String(e.email || "").trim().toLowerCase();
  if (!email) return { ok: false, error: "email is required" };
  if (!emailFormatOk(email)) return { ok: false, error: "email format is not valid" };
  const country = String(e.country || "").trim().toUpperCase();
  if (country && !/^[A-Z]{2}$/.test(country)) return { ok: false, error: "country must be a 2-letter code" };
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
  if (p.poolType === "expert") return "expert";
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
var import_social4 = require("@hskrg/social");
function robReferralsDeskInput(step, post, opts) {
  return (0, import_social4.deskStep)("referrals", step, {
    brand: "Rob Referrals",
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
  const base = { brand: "Rob Referrals", workspaceId: ROB_REFERRALS_WORKSPACE, actor: opts.actor };
  const out = opts.skipped.map(
    (s) => (0, import_social4.deskStep)("fill", "skipped", {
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
      (0, import_social4.deskStep)("fill", "drafted", {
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
      (0, import_social4.deskStep)("fill", "drafted", {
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
  return (0, import_social4.deskStep)("fill", "skipped", {
    brand: "Rob Referrals",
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
    brand: "Rob Referrals",
    workspaceId: ROB_REFERRALS_WORKSPACE,
    objectId: `rob-pool:${opts.kind}`,
    actor: opts.actor,
    request: `${what} ${opts.ids.length} pool email${opts.ids.length === 1 ? "" : "s"} (${summary})${opts.errors ? `; ${opts.errors} not saved` : ""}`,
    meta: { step: `pool_${opts.kind}`, counts: opts.counts, ids: opts.ids.slice(0, 200), errors: opts.errors }
  };
}

// src/rob-native-connect.ts
var import_social5 = require("@hskrg/social");
var ROB_DESK_RETURN = "/staff?view=referrals";
var ALLOWED_HOSTS = /* @__PURE__ */ new Set(["hskrg.com", "www.hskrg.com", "platform.hskrg.com"]);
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
  return import_social5.LINKEDIN_HSKRGCO_SCOPES;
}
function robYouTubeScopes(env = process.env) {
  return (0, import_social5.youtubeConnectScopes)(env);
}
function robAppCredentials(channel, env = process.env) {
  return (0, import_social5.resolveAppCredentials)(channel === "linkedin" ? "linkedin_main" : "google_youtube", env);
}
function signRobConnectState(input, secret, now = Date.now()) {
  const state = {
    kind: "rob-native",
    channel: input.channel,
    workspace: ROB_REFERRALS_WORKSPACE,
    email: input.email.trim().toLowerCase(),
    host: input.host.trim().toLowerCase().split(":")[0],
    returnPath: (0, import_social5.safeReturnPath)(input.returnPath, ROB_DESK_RETURN)
  };
  return (0, import_social5.signState)(state, secret, now, import_social5.OAUTH_STATE_TTL_MS);
}
function checkRobConnectState(opts) {
  if (!opts.sessionEmail) return { ok: false, reason: "signed_out" };
  const state = (0, import_social5.verifyState)(opts.token, opts.secret, opts.now);
  if (!state || state.kind !== "rob-native" || state.channel !== opts.channel || state.workspace !== ROB_REFERRALS_WORKSPACE) {
    return { ok: false, reason: "invalid_state" };
  }
  const host = opts.host.trim().toLowerCase().split(":")[0];
  if (!robConnectHostAllowed(host) || state.host !== host) return { ok: false, reason: "wrong_host" };
  if (state.email !== opts.sessionEmail.trim().toLowerCase()) return { ok: false, reason: "wrong_user" };
  return { ok: true, state };
}
function robDeskUrl(origin, returnPath, params) {
  const url = new URL((0, import_social5.safeReturnPath)(returnPath, ROB_DESK_RETURN), origin);
  if (!url.searchParams.has("view")) url.searchParams.set("view", "referrals");
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  return url;
}

// src/importers/types.ts
var CONTACT_UA = "hskrg-rob-referrals/1.0 (+https://hskrg.com; ops@hskrg.com)";
function angleFor(cluster) {
  return `Your public work in ${cluster.replace(/_/g, " ")} looks like a fit for expert review work.`;
}
var str = (v) => typeof v === "string" ? v.trim() : "";
var SAM_KEY_ENVS = ["SAM_GOV_API_KEY", "SAM_API_KEY"];
var samApiKey = (env) => readEnvAny(env, SAM_KEY_ENVS);

// src/importers/edgar-counsel.ts
var API = "https://efts.sec.gov/LATEST/search-index";
var EDGAR_QUERIES = [
  { cluster: "isda_derivatives", q: '"ISDA Master Agreement" "general counsel"' },
  { cluster: "investment_funds", q: '"investment adviser" "chief legal officer"' },
  { cluster: "general_counsel", q: '"General Counsel" "corporate secretary"' },
  { cluster: "saas_contracts", q: '"software as a service" "general counsel"' }
];
var edgarCounsel = {
  source: { id: "edgar-counsel", band: "legal" },
  async run({ fetchJson, perQuery }) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const { cluster, q } of EDGAR_QUERIES) {
      const data = await fetchJson(`${API}?q=${encodeURIComponent(q)}&forms=10-K,N-1A,ADV`, {
        headers: { "user-agent": CONTACT_UA }
      });
      for (const h of (data?.hits?.hits ?? []).slice(0, perQuery)) {
        const names = h._source?.display_names ?? [];
        const ciks = h._source?.ciks ?? [];
        const name = str(names[0]);
        if (!name || !ciks[0] || seen.has(`${cluster}:${ciks[0]}`)) continue;
        seen.add(`${cluster}:${ciks[0]}`);
        out.push({
          skillCluster: cluster,
          payoutTier: clusterTier(cluster),
          companyName: name,
          role: "Legal team",
          sourceUrl: `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=${ciks[0]}`,
          sourceTag: "edgar-counsel",
          outreachAngle: angleFor(cluster)
        });
      }
    }
    return out;
  }
};

// src/importers/openalex.ts
var API2 = "https://api.openalex.org";
var OPENALEX_QUERIES = [
  { cluster: "senior_researcher", q: "distinguished professor" },
  { cluster: "education_assessment", q: "educational assessment learning measurement" },
  { cluster: "aerospace_cnc", q: "aerospace CNC machining" }
];
var openalex = {
  source: { id: "openalex", band: "research" },
  async run({ fetchJson, env, perQuery }) {
    const mailto = encodeURIComponent(env.OPENALEX_MAILTO || "ops@hskrg.com");
    const out = [];
    for (const { cluster, q } of OPENALEX_QUERIES) {
      const url = `${API2}/authors?search=${encodeURIComponent(q)}&filter=cited_by_count:%3E1000&sort=cited_by_count:desc&per-page=${perQuery}&mailto=${mailto}`;
      const data = await fetchJson(url, { headers: { "user-agent": CONTACT_UA } });
      for (const a of data?.results ?? []) {
        const name = str(a.display_name);
        const id = str(a.id);
        if (!name || !id) continue;
        const inst = a.last_known_institutions?.[0];
        out.push({
          skillCluster: cluster,
          payoutTier: clusterTier(cluster),
          companyName: name,
          role: "Researcher",
          organization: str(inst?.display_name),
          sourceUrl: id,
          sourceTag: "openalex",
          outreachAngle: angleFor(cluster)
        });
      }
    }
    return out;
  }
};

// src/importers/orcid.ts
var API3 = "https://pub.orcid.org/v3.0/expanded-search/";
var ORCID_QUERIES = [
  { cluster: "education_assessment", q: 'keyword:"educational assessment"' },
  { cluster: "senior_researcher", q: 'keyword:"principal investigator"' }
];
var orcid = {
  source: { id: "orcid", band: "research" },
  async run({ fetchJson, perQuery }) {
    const out = [];
    for (const { cluster, q } of ORCID_QUERIES) {
      const url = `${API3}?q=${encodeURIComponent(q)}&rows=${perQuery}`;
      const data = await fetchJson(url, { headers: { accept: "application/json", "user-agent": CONTACT_UA } });
      for (const r of data?.["expanded-result"] ?? []) {
        const id = str(r["orcid-id"]);
        const name = `${str(r["given-names"])} ${str(r["family-names"])}`.trim();
        if (!id || !name) continue;
        const inst = r["institution-name"]?.[0];
        out.push({
          skillCluster: cluster,
          payoutTier: clusterTier(cluster),
          companyName: name,
          role: "Researcher",
          organization: str(inst),
          sourceUrl: `https://orcid.org/${id}`,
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
  { id: "state-bar-directories", band: "legal", blocked: "no documented bulk API; terms forbid harvesting or login required. Confirm per state before enabling" },
  { id: "law-firm-team-pages", band: "legal", blocked: "only crawlable when robots/terms allow; needs a per-site check" },
  { id: "veteran-federal-association-portals", band: "federal", blocked: "membership portals and logins" },
  { id: "think-tank-rosters", band: "federal", blocked: "no public dump or API confirmed" },
  { id: "aerospace-cad-trade-rosters", band: "research", blocked: "no freely downloadable or API-backed roster confirmed" }
];
var publicDirectories = BLOCKED_DIRECTORIES.map((source) => ({ source, run: async () => [] }));

// src/importers/sam-federal.ts
var API4 = "https://api.sam.gov/entity-information/v3/entities";
var samFederal = {
  source: { id: "sam-federal", band: "federal", requiresEnv: SAM_KEY_ENVS },
  async run({ fetchJson, env, perQuery }) {
    const key = encodeURIComponent(samApiKey(env));
    const url = `${API4}?api_key=${key}&registrationStatus=A&primaryNaicsCode=541611&samRegistered=Yes&page=0&size=${Math.min(perQuery, 10)}`;
    const data = await fetchJson(url, { headers: { "user-agent": CONTACT_UA } });
    const out = [];
    for (const e of data?.entityData ?? []) {
      const reg = e.entityRegistration ?? {};
      const name = str(reg.legalBusinessName);
      const uei = str(reg.ueiSAM);
      if (!name || !uei) continue;
      out.push({
        skillCluster: "federal_procurement",
        payoutTier: clusterTier("federal_procurement"),
        companyName: name,
        role: "Federal contractor",
        sourceUrl: `https://sam.gov/entity/${uei}`,
        sourceTag: "sam-federal",
        outreachAngle: angleFor("federal_procurement")
      });
    }
    return out;
  }
};

// src/importers/index.ts
var SPECIALIST_IMPORTERS = [edgarCounsel, samFederal, openalex, orcid, ...publicDirectories];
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
    try {
      collected.push(
        ...await byId.get(s.id).run({ fetchJson: opts.fetchJson, env: opts.env, perQuery: opts.perQuery ?? 25 })
      );
    } catch (e) {
      const r = reports.find((x) => x.id === s.id);
      r.status = "skipped";
      r.reason = `error: ${e instanceof Error ? e.message : "unknown"}`;
    }
  }
  const { kept, dropped } = admitExperts(collected, { bucket: "specialists" });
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
var obj = (v) => v && typeof v === "object" ? v : {};
var arr = (v) => Array.isArray(v) ? v : [];
var hdr = { headers: { "user-agent": CONTACT_UA } };
var OC = "https://api.opencorporates.com/v0.4/companies/search";
function ocRows(data, program, status, cap) {
  const out = [];
  for (const item of arr(obj(obj(data).results).companies).slice(0, cap)) {
    const c = obj(obj(item).company);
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
  async run({ fetchJson, env, perQuery }) {
    const tok = env.OPENCORPORATES_API_KEY ? `&api_token=${encodeURIComponent(env.OPENCORPORATES_API_KEY)}` : "";
    const n = Math.min(perQuery, 30);
    const dissolved = await fetchJson(`${OC}?q=&inactive=true&current_status=Dissolved&country_code=us&per_page=${n}${tok}`, hdr);
    const active = await fetchJson(`${OC}?q=contractor&inactive=false&country_code=us&per_page=${n}${tok}`, hdr);
    return [...ocRows(dissolved, "defunct_data", "defunct", n), ...ocRows(active, "video_data", "active", n)];
  }
};
var EFTS = "https://efts.sec.gov/LATEST/search-index";
var edgarDeregistrations = {
  id: "edgar-deregistrations",
  programs: ["defunct_data"],
  async run({ fetchJson, perQuery }) {
    const data = await fetchJson(`${EFTS}?q=${encodeURIComponent('"plan of liquidation" dissolution')}&forms=15-12G,15-12B,15-15D`, hdr);
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const h of arr(obj(obj(data).hits).hits).slice(0, perQuery)) {
      const src = obj(obj(h)._source);
      const name = str(arr(src.display_names)[0]).replace(/\s*\(CIK[^)]*\)\s*$/i, "");
      const cik = str(arr(src.ciks)[0]);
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
  { program: "enterprise_data", naics: "561110" },
  { program: "video_data", naics: "238220" },
  { program: "video_data", naics: "561720" }
];
var samGov = {
  id: "sam-gov",
  programs: ["enterprise_data", "video_data"],
  requiresEnv: SAM_KEY_ENVS,
  async run({ fetchJson, env, perQuery }) {
    const key = encodeURIComponent(samApiKey(env));
    const out = [];
    for (const q of SAM_QUERIES) {
      const data = await fetchJson(
        `${SAM}?api_key=${key}&registrationStatus=A&samRegistered=Yes&primaryNaicsCode=${q.naics}&includeSections=entityRegistration,coreData,pointsOfContact&page=0&size=${Math.min(perQuery, 10)}`,
        hdr
      );
      for (const e of arr(obj(data).entityData)) {
        const reg = obj(obj(e).entityRegistration);
        const addr = obj(obj(obj(e).coreData).physicalAddress);
        const poc = obj(obj(obj(e).pointsOfContact).governmentBusinessPOC);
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
var courtListenerRecap = {
  id: "courtlistener-recap",
  programs: ["defunct_data"],
  async run({ fetchJson, env, perQuery }) {
    const headers = { "user-agent": CONTACT_UA };
    if (env.COURTLISTENER_TOKEN) headers.authorization = `Token ${env.COURTLISTENER_TOKEN}`;
    const data = await fetchJson(
      `https://www.courtlistener.com/api/rest/v4/search/?type=r&q=${encodeURIComponent('"Chapter 7" liquidation')}&order_by=dateFiled+desc`,
      { headers }
    );
    const out = [];
    for (const r of arr(obj(data).results).slice(0, perQuery)) {
      const row = obj(r);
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
    try {
      const rows = await s.run(opts);
      let n = 0;
      for (const r of rows) {
        if (want !== "all" && r.program !== want) continue;
        const v = admitCompany(r);
        if (v.ok) {
          kept.push(r);
          n++;
        } else dropped.push({ name: r.companyName, reason: v.reason });
      }
      reports.push({ id: s.id, status: "ran", rows: n });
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
  return `[rr-sourcing] ${JSON.stringify({ cron, ok: r.ok, upserted: r.upserted ?? 0, dropped: r.dropped ?? 0, skipped, ...r.error ? { error: r.error } : {} })}`;
}
function errorCode(err) {
  const code = err?.code;
  if (typeof code === "string" && code) return code;
  return err instanceof Error ? err.name : "unknown";
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BLOCKED_COUNTRIES,
  BLOCKED_DIRECTORIES,
  COMPANY_PROGRAMS,
  COMPANY_SOURCES,
  COMPANY_STATUSES,
  CONTACT_CSV_HEADER,
  CONTACT_UA,
  EDGAR_QUERIES,
  EMAIL_STATUSES,
  EMAIL_VERIFICATION,
  EXPERT_PROGRAM,
  HEADCOUNT_FLOOR,
  MAX_CONTACT_ROWS,
  MAX_VERIFY_ROWS,
  OPENALEX_QUERIES,
  ORCID_QUERIES,
  PAYOUT_TIERS,
  PAYOUT_TIER_LABEL,
  PHYSICAL_WORK_NAICS_PREFIXES,
  POOL_CSV_COLUMNS,
  POOL_TYPES,
  POOL_WORKSPACE,
  PROSPECT_STATUSES,
  ROB_CONTENT_SOURCES,
  ROB_DESK_RETURN,
  ROB_MEDIA_MAX_COVER_BYTES,
  ROB_MEDIA_MAX_IMAGE_BYTES,
  ROB_MEDIA_MAX_VIDEO_BYTES,
  ROB_MEDIA_PART_BYTES,
  ROB_MEDIA_PATH,
  ROB_META_ACCOUNT,
  ROB_OVERRIDE_NOTE_MIN,
  ROB_REFERRALS_APPROVER,
  ROB_REFERRALS_DISCLOSURE,
  ROB_REFERRALS_LABEL,
  ROB_REFERRALS_MAILBOX,
  ROB_REFERRALS_OWNER,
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
  ROB_SHORT_MAX_SECONDS,
  ROB_SOURCE_LABEL,
  ROB_STATE_SECRET_ENV_NAMES,
  ROB_VERIFY_POLICY,
  SAM_KEY_ENVS,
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
  checkRobConnectState,
  checkRobSchedule,
  classifyContact,
  classifyEmail,
  clusterBucket,
  clusterTier,
  clustersForBand,
  coldEmailDecision,
  countsAsPublished,
  courtListenerRecap,
  csvCell,
  dedupeKey,
  describeRobMedia,
  discoverAndVerify,
  edgarCounsel,
  edgarDeregistrations,
  emailFormatOk,
  errorCode,
  etParts,
  etToIso,
  etWeekRange,
  filterBySource,
  filterProspects,
  formatRobReferralsSection,
  inspectRobMedia,
  isPublicSourceUrl,
  isReady,
  isRobReferralChannel,
  isRobUgcAsset,
  isRobUgcInviteUrl,
  isSuppressed,
  isTitleCase,
  mapDecisionMaker,
  mapUnsplashResults,
  mergeSourceTags,
  missingEnvReason,
  mp4Info,
  normalizeEmail,
  openCorporates,
  openalex,
  orcid,
  parseContactsCsv,
  parseCsv,
  parseRobMediaName,
  partnerDisclosed,
  payoutLeaks,
  persistVerifyResults,
  pickedPhoto,
  planSources,
  poolCounts,
  poolCsvFiles,
  prospectCsvRow,
  prospectStatusFor,
  publicDirectories,
  rankExperts,
  readContentSource,
  readEnvAny,
  readImageCredit,
  referralCopyProblems,
  referralCopyRules,
  referralDisclosed,
  referralDraftCaption,
  referralLink,
  referralVideoQuietHours,
  resolveSourceTag,
  robAppCredentials,
  robAttachedMediaProblem,
  robCallbackUri,
  robCapState,
  robCapWarning,
  robConformTarget,
  robConnectConfigProblem,
  robConnectEnvReport,
  robConnectHostAllowed,
  robCoverProblem,
  robDeskUrl,
  robEnvState,
  robFillBlockedInput,
  robFillDeskInputs,
  robFillObjectId,
  robImageSpec,
  robLateBy,
  robLinkedInScopes,
  robMediaLabel,
  robMediaName,
  robMediaNameFromUrl,
  robMediaProblem,
  robPoolContactsDeskInput,
  robPostSource,
  robPublishNowCheck,
  robQueueState,
  robReferralAccountRows,
  robReferralSendsAuthorized,
  robReferralsCancelInput,
  robReferralsDeskInput,
  robReferralsWarmupDay,
  robRepublishWhy,
  robSendCapReason,
  robSourceCopyProblems,
  robStateSecret,
  robYouTubeScopes,
  runCompanyImporters,
  runExpertImporters,
  samApiKey,
  samFederal,
  samGov,
  signRobConnectState,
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
  verifyProgramFor,
  weeklyCapBlock,
  withPhotoCredit,
  withReferralDisclosure,
  writeContact
});
