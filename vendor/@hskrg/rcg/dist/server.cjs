"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/server.ts
var server_exports = {};
__export(server_exports, {
  EXPERT_PROGRAM: () => EXPERT_PROGRAM,
  JOB_LINKS_MIGRATION_NOTE: () => JOB_LINKS_MIGRATION_NOTE,
  MAX_ASSIGN_ROWS: () => MAX_ASSIGN_ROWS,
  POOL_DUPLICATE_EMAIL_CODE: () => POOL_DUPLICATE_EMAIL_CODE,
  POOL_UPSERT_SQL: () => POOL_UPSERT_SQL,
  ROB_OUTBOUND_DEFAULT_DAILY_CAP: () => ROB_OUTBOUND_DEFAULT_DAILY_CAP,
  ROB_OUTBOUND_DEFAULT_ORIGIN: () => ROB_OUTBOUND_DEFAULT_ORIGIN,
  ROB_OUTBOUND_IMAP: () => ROB_OUTBOUND_IMAP,
  ROB_OUTBOUND_MAX_ATTEMPTS: () => ROB_OUTBOUND_MAX_ATTEMPTS,
  ROB_OUTBOUND_MAX_SENDS_PER_TICK: () => ROB_OUTBOUND_MAX_SENDS_PER_TICK,
  ROB_OUTBOUND_MIN_GAP_MS: () => ROB_OUTBOUND_MIN_GAP_MS,
  ROB_OUTBOUND_SMTP: () => ROB_OUTBOUND_SMTP,
  ROB_OUTBOUND_UNSUBSCRIBE_PATH: () => ROB_OUTBOUND_UNSUBSCRIBE_PATH,
  ROB_OUTBOUND_WINDOW: () => ROB_OUTBOUND_WINDOW,
  assignProspectsProgram: () => assignProspectsProgram,
  buildRobOutboundEmail: () => buildRobOutboundEmail,
  expertToPoolInput: () => expertToPoolInput,
  listJobLinks: () => listJobLinks,
  listOutboundEvents: () => listOutboundEvents,
  loadRobKit: () => loadRobKit,
  mxChecker: () => mxChecker,
  poolUpsertParams: () => poolUpsertParams,
  readCompanyPostsMarkdown: () => readCompanyPostsMarkdown,
  readRobUnsubscribeToken: () => readRobUnsubscribeToken,
  robDraftProblems: () => robDraftProblems,
  robMessageId: () => robMessageId,
  robOutboundDailyCap: () => robOutboundDailyCap,
  robOutboundReadiness: () => robOutboundReadiness,
  robUnsubscribeSecrets: () => robUnsubscribeSecrets,
  robUnsubscribeUrl: () => robUnsubscribeUrl,
  runRobOutboundTick: () => runRobOutboundTick,
  saveJobLink: () => saveJobLink,
  setJobLinkActive: () => setJobLinkActive
});
module.exports = __toCommonJS(server_exports);

// src/pool-upsert.ts
var import_node_crypto = require("crypto");

// src/rob-referrals.ts
var ROB_REFERRALS_WORKSPACE = "rob-referrals";
var ROB_REFERRALS_DISCLOSURE = "I'm an independent micro1/Mercor referral partner and may earn a referral bonus.";
var ROB_REFERRALS_MAILBOX = "rob@robertcgregory.com";
var ROB_REFERRALS_VOICE_NAME = "Rob-HSKRG";
var ROB_REFERRALS_VOICE_ID = "FuTer9FwKXtQWNVaEkED";
var ROB_REFERRALS_LINKEDIN_DISCLOSURE_RE = /I share this through a referral link and may earn a referral bonus/i;
var ROB_REFERRALS_UGC_DISCLOSURE = "Disclosure: These are referral links. If you join through them, I may earn a bonus.";
var ROB_REFERRALS_UGC_DISCLOSURE_RE = /Disclosure:\s+These are referral links\.\s+If you join through them,\s+I may earn a bonus\./i;
var ROB_REFERRALS_UGC_DISCLOSURE_SHORT = "Disclosure: referral links, I may earn a bonus if you join.";
var ROB_REFERRALS_UGC_DISCLOSURE_SHORT_RE = /Disclosure:\s+referral links,\s+I may earn a bonus if you join\./i;
var ROB_REFERRALS_PROGRAM_DISCLOSURE = "Disclosure: this is my referral link, and I may earn a referral bonus if you join through it.";
var ROB_REFERRALS_PROGRAM_DISCLOSURE_RE = /Disclosure:\s+this is my referral link,\s+and I may earn a referral bonus if you join through it\./i;
function referralDisclosed(text2) {
  return text2.includes(ROB_REFERRALS_DISCLOSURE) || ROB_REFERRALS_PROGRAM_DISCLOSURE_RE.test(text2) || ROB_REFERRALS_LINKEDIN_DISCLOSURE_RE.test(text2) || ROB_REFERRALS_UGC_DISCLOSURE_RE.test(text2) || ROB_REFERRALS_UGC_DISCLOSURE_SHORT_RE.test(text2);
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
var ROB_REFERRALS_WARMUP_DAYS = 14;
var ROB_REFERRALS_WARMUP_DAILY_CAP = 5;
function robReferralsWarmupDay(now = /* @__PURE__ */ new Date(), env = process.env) {
  const raw = String(env.ROB_REFERRALS_WARMUP_START || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
  const start = Date.parse(`${raw}T00:00:00-05:00`);
  if (!Number.isFinite(start)) return null;
  return Math.floor((now.getTime() - start) / 864e5);
}
function withReferralDisclosure(text2) {
  const body = String(text2 || "").trimEnd();
  if (!body) return body;
  return referralDisclosed(body) ? body : `${body}

${ROB_REFERRALS_DISCLOSURE}`;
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
var ROB_REFERRAL_CHANNELS = [
  { key: "linkedin", label: "LinkedIn (personal)", weeklyCap: 3, shortsCap: null, longCap: null, onAccounts: true },
  // PLAT-559 (Rob 11/28): Facebook 3 image+text plus 1 video a week; Instagram 3 image+text plus
  // 2 Reels. shortsCap is the video share inside the weekly total. Both send through RCG's Buffer.
  { key: "facebook", label: "Facebook", weeklyCap: 4, shortsCap: 1, longCap: null, onAccounts: true },
  { key: "instagram", label: "Instagram", weeklyCap: 5, shortsCap: 2, longCap: null, onAccounts: true },
  { key: "tiktok", label: "TikTok", weeklyCap: 3, shortsCap: null, longCap: null, onAccounts: true },
  { key: "youtube", label: "YouTube (Rob Gregory)", weeklyCap: 4, shortsCap: 3, longCap: 1, onAccounts: true }
];
var CHANNEL_KEYS = new Set(ROB_REFERRAL_CHANNELS.map((c) => c.key));
var UGC_BRAND_RE = /\b(sideshift|launchpoint)\b/i;
function referralCopyProblems(text2, opts = {}) {
  const problems = [];
  if (!referralDisclosed(text2)) {
    problems.push(
      opts.ugc || UGC_BRAND_RE.test(text2) ? `Add a referral disclosure, for example: ${ROB_REFERRALS_UGC_DISCLOSURE}` : "Add the independent referral partner disclosure."
    );
  }
  return [...problems, ...referralCopyRules(text2)];
}
function referralCopyRules(text2) {
  const problems = [];
  if (/[—–]/.test(text2)) problems.push("Remove em dashes and en dashes.");
  if (/\b(guaranteed income|earn \$\d|six figures|get hired|job offer|we are micro1|I'm micro1|I am micro1)\b/i.test(text2)) {
    problems.push("No income promises, job promises, or posing as micro1.");
  }
  if (/(bonus|referral (fee|reward|payout))[^.\n]{0,40}\$\s?\d|\$\s?\d[\d,.]*[^.\n]{0,40}(bonus|referral (fee|reward|payout))/i.test(text2)) {
    problems.push("Never name a bonus amount.");
  }
  if (/\b(make|making|earn|earning)\s+(up to\s+)?\$\s?\d|passive income|replace your (salary|income)/i.test(text2)) {
    problems.push("No income claims.");
  }
  return problems;
}
function subjectIsAllowed(subject) {
  const s = subject.trim();
  if (!s) return false;
  if (s === s.toLowerCase()) return false;
  return /^[A-Z0-9]/.test(s);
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

// src/rob-referrals-pool.ts
var COMPANY_PROGRAMS = ["defunct_data", "enterprise_data", "video_data"];
function normalizeEmail(email) {
  const e = (email || "").trim().toLowerCase();
  return e || null;
}

// src/rob-referrals-email.ts
function isPublicSourceUrl(u) {
  const v = String(u || "").trim();
  if (!/^https?:\/\//i.test(v)) return false;
  try {
    return Boolean(new URL(v).hostname.includes("."));
  } catch {
    return false;
  }
}

// src/pool-contacts.ts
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
var PERSIST_SQL = `update staff_referral_prospects set
    email = $3, email_source_url = $4, email_verification_status = $5,
    contact_name = case when contact_name = '' then $6 else contact_name end,
    contact_title = case when contact_title = '' then $7 else contact_title end,
    status = case when status in ('suppressed', 'skipped') then status
                  when ${ON_SUPPRESSION_LIST.replace("$2", "$3")} then 'suppressed' else $8 end,
    updated_at = now()
  where workspace_id = $1 and id = $2
  returning id, status, email_verification_status`;

// src/pool-upsert.ts
var POOL_UPSERT_SQL = `insert into staff_referral_prospects
       (id, workspace_id, pool_type, program, skill_cluster, payout_tier, company_name, company_status,
        estimated_headcount, location, country, sole_trader, contact_name, contact_title, email,
        email_verification_status, email_source_url, source, source_url, source_tag, source_tags, outreach_angle,
        conspicuous_publication_source, status)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$20,$21,$22,$23)
     on conflict (workspace_id, pool_type, lower(company_name), lower(source_url)) do update set
       contact_name = case when staff_referral_prospects.contact_name = '' then excluded.contact_name else staff_referral_prospects.contact_name end,
       contact_title = case when staff_referral_prospects.contact_title = '' then excluded.contact_title else staff_referral_prospects.contact_title end,
       country = case when staff_referral_prospects.country = '' then excluded.country else staff_referral_prospects.country end,
       email_source_url = case when staff_referral_prospects.email is null and excluded.email is not null then excluded.email_source_url else staff_referral_prospects.email_source_url end,
       email_verification_status = case when staff_referral_prospects.email is null and excluded.email is not null then excluded.email_verification_status else staff_referral_prospects.email_verification_status end,
       status = case when staff_referral_prospects.email is null and excluded.email is not null and staff_referral_prospects.status in ('sourced', 'contact_mapped') then excluded.status
                     when staff_referral_prospects.status = 'sourced' and excluded.status = 'contact_mapped' then excluded.status
                     else staff_referral_prospects.status end,
       email = coalesce(staff_referral_prospects.email, excluded.email),
       source_tag = case when staff_referral_prospects.source_tag = '' then excluded.source_tag else staff_referral_prospects.source_tag end,
       source_tags = case
         when position(',' || excluded.source_tag || ',' in ',' || staff_referral_prospects.source_tags || ',') > 0
           or excluded.source_tag = '' then staff_referral_prospects.source_tags
         when staff_referral_prospects.source_tags = '' then excluded.source_tag
         else staff_referral_prospects.source_tags || ',' || excluded.source_tag end,
       updated_at = now()
     returning (xmax = 0) as inserted`;
var POOL_DUPLICATE_EMAIL_CODE = "23505";
function poolUpsertParams(input, id = `rp_${(0, import_node_crypto.randomUUID)()}`) {
  const tag = (input.sourceTag || "").trim().toLowerCase();
  return [
    id,
    ROB_REFERRALS_WORKSPACE,
    input.poolType,
    input.program || "",
    input.skillCluster || "",
    input.payoutTier || "25_100",
    input.companyName,
    input.companyStatus || "unknown",
    input.estimatedHeadcount || "",
    input.location || "",
    input.country || "",
    Boolean(input.soleTrader),
    input.contactName || "",
    input.contactTitle || "",
    normalizeEmail(input.email),
    input.emailVerificationStatus || "none",
    input.emailSourceUrl || "",
    input.source || "",
    input.sourceUrl || "",
    tag,
    input.outreachAngle || "",
    input.conspicuousPublicationSource || "",
    input.status || "sourced"
  ];
}
var text = (v) => typeof v === "string" ? v.trim() : "";
function expertToPoolInput(r) {
  const contactName = text(r.contactName);
  const emailSourceUrl = text(r.emailSourceUrl);
  const email = isPublicSourceUrl(emailSourceUrl) ? normalizeEmail(text(r.email)) : null;
  return {
    poolType: "expert",
    program: EXPERT_PROGRAM,
    skillCluster: r.skillCluster,
    payoutTier: r.payoutTier,
    companyName: text(r.companyName),
    contactName,
    contactTitle: text(r.role),
    country: text(r.country).toUpperCase().slice(0, 2),
    ...email ? { email, emailSourceUrl, emailVerificationStatus: "public_source" } : {},
    status: email ? "email_found" : contactName ? "contact_mapped" : "sourced",
    source: r.sourceTag,
    sourceUrl: r.sourceUrl,
    sourceTag: r.sourceTag,
    outreachAngle: r.outreachAngle || ""
  };
}

// src/email-mx.ts
var import_promises = require("dns/promises");
function mxChecker(resolve = import_promises.resolveMx, timeoutMs = 5e3) {
  const cache = /* @__PURE__ */ new Map();
  return (email) => {
    const domain = String(email || "").trim().toLowerCase().split("@")[1] || "";
    if (!domain) return Promise.resolve(false);
    if (!cache.has(domain)) {
      const timeout = new Promise((r) => setTimeout(() => r(false), timeoutMs).unref?.());
      const lookup = resolve(domain).then((rows) => rows.some((r) => r.exchange && r.exchange !== ".")).catch(() => false);
      cache.set(domain, Promise.race([lookup, timeout]));
    }
    return cache.get(domain);
  };
}

// src/rob-outbound.ts
var import_node_crypto2 = require("crypto");
var import_contracts = require("@hskrg/contracts");
var import_outbound = require("@hskrg/outbound");
var ROB_OUTBOUND_WINDOW = import_contracts.DEFAULT_SEND_WINDOW;
var ROB_OUTBOUND_DEFAULT_DAILY_CAP = 20;
var ROB_OUTBOUND_MIN_GAP_MS = 4 * 6e4;
var ROB_OUTBOUND_MAX_SENDS_PER_TICK = 1;
var ROB_OUTBOUND_MAX_ATTEMPTS = 3;
var ROB_OUTBOUND_UNSUBSCRIBE_PATH = "/api/rob-referrals/unsubscribe";
var ROB_OUTBOUND_DEFAULT_ORIGIN = "https://platform.hskrg.com";
var ROB_OUTBOUND_SMTP = { host: "smtp.gmail.com", port: 465 };
var ROB_OUTBOUND_IMAP = { host: "imap.gmail.com", port: 993 };
function unsubscribeSecret(env) {
  const own = env.ROB_REFERRALS_UNSUBSCRIBE_SECRET?.trim();
  if (own) return own;
  try {
    return (0, import_outbound.requireOutboundUnsubscribeSecret)(env);
  } catch {
    return "";
  }
}
function robUnsubscribeSecrets(env = process.env) {
  const secret = unsubscribeSecret(env);
  return secret ? [secret] : [];
}
function readRobUnsubscribeToken(token, env = process.env) {
  const parsed = (0, import_outbound.verifyOutboundUnsubscribeToken)(token, robUnsubscribeSecrets(env));
  if (!parsed || parsed.workspaceId !== ROB_REFERRALS_WORKSPACE) return null;
  return { email: parsed.email };
}
function robOutboundReadiness(now, env = process.env) {
  const missing = [];
  const authorized = env.ROB_REFERRALS_SENDS_AUTHORIZED === "yes";
  if (!authorized) missing.push("ROB_REFERRALS_SENDS_AUTHORIZED=yes is not set, so sends are off.");
  const rawStart = String(env.ROB_REFERRALS_WARMUP_START || "").trim();
  const warmupDay = robReferralsWarmupDay(now, env);
  if (!rawStart) missing.push("ROB_REFERRALS_WARMUP_START (YYYY-MM-DD) is not set, so warmup has not started.");
  else if (warmupDay == null) missing.push("ROB_REFERRALS_WARMUP_START must be a date like 2026-12-01.");
  else if (warmupDay < 0) missing.push(`Warmup starts ${rawStart}. No sends before then.`);
  const smtpUser = String(env.ROB_REFERRALS_SMTP_USER || "").trim().toLowerCase();
  const smtpPassword = String(env.ROB_REFERRALS_SMTP_APP_PASSWORD || "").trim();
  if (!smtpUser || !smtpPassword) {
    missing.push("ROB_REFERRALS_SMTP_USER and ROB_REFERRALS_SMTP_APP_PASSWORD (Google app password) are not both set.");
  } else if (smtpUser !== ROB_REFERRALS_MAILBOX) {
    missing.push(`ROB_REFERRALS_SMTP_USER must be ${ROB_REFERRALS_MAILBOX}.`);
  }
  const postalAddress = String(env.ROB_REFERRALS_POSTAL_ADDRESS || "").trim();
  if (!postalAddress) missing.push("ROB_REFERRALS_POSTAL_ADDRESS is not set. Every email needs a postal address.");
  const secret = unsubscribeSecret(env);
  if (!secret) missing.push("ROB_REFERRALS_UNSUBSCRIBE_SECRET (or OUTBOUND_UNSUBSCRIBE_SECRET) is not set.");
  if (missing.length || warmupDay == null || warmupDay < 0) {
    return { ready: false, reason: missing[0] || "Outbound is not ready.", missing, warmupDay };
  }
  const capRaw = Number(env.ROB_REFERRALS_DAILY_CAP);
  const maxDailyCap = (0, import_contracts.clampMailboxDailyCap)(
    ROB_REFERRALS_MAILBOX,
    Number.isFinite(capRaw) && capRaw > 0 ? capRaw : ROB_OUTBOUND_DEFAULT_DAILY_CAP
  );
  return {
    ready: true,
    warmupDay,
    config: {
      smtpUser,
      smtpPassword,
      fromEmail: ROB_REFERRALS_MAILBOX,
      fromName: String(env.ROB_REFERRALS_FROM_NAME || "").trim() || ROB_REFERRALS_OWNER.name,
      senderName: String(env.ROB_REFERRALS_SENDER_NAME || "").trim() || ROB_REFERRALS_OWNER.name,
      postalAddress,
      publicOrigin: (String(env.ROB_REFERRALS_PUBLIC_ORIGIN || "").trim() || ROB_OUTBOUND_DEFAULT_ORIGIN).replace(/\/$/, ""),
      unsubscribeSecret: secret,
      maxDailyCap
    }
  };
}
function robOutboundDailyCap(warmupDay, maxDailyCap) {
  if (warmupDay == null || warmupDay < 0) return 0;
  const cap = (0, import_contracts.clampMailboxDailyCap)(ROB_REFERRALS_MAILBOX, maxDailyCap);
  if (warmupDay < ROB_REFERRALS_WARMUP_DAYS) return Math.min(ROB_REFERRALS_WARMUP_DAILY_CAP, cap);
  const days = warmupDay - ROB_REFERRALS_WARMUP_DAYS;
  return Math.min(cap, import_contracts.OUTBOUND_RAMP.startPerDay + import_contracts.OUTBOUND_RAMP.stepPerDay * days);
}
function robUnsubscribeUrl(config, email) {
  const token = (0, import_outbound.signOutboundUnsubscribeToken)(ROB_REFERRALS_WORKSPACE, email, config.unsubscribeSecret);
  return `${config.publicOrigin}${ROB_OUTBOUND_UNSUBSCRIBE_PATH}?t=${encodeURIComponent(token)}`;
}
function robMessageId(fromEmail = ROB_REFERRALS_MAILBOX) {
  const domain = fromEmail.split("@")[1] || "robertcgregory.com";
  return `<${Date.now().toString(36)}.${(0, import_node_crypto2.randomBytes)(8).toString("hex")}@${domain}>`;
}
function buildRobOutboundEmail(input) {
  const own = input.subject.trim();
  const thread = String(input.threadSubject || "").trim();
  const subject = own || (input.stepIndex > 0 && thread ? `Re: ${thread.replace(/^re:\s*/i, "")}` : "");
  const text2 = withReferralDisclosure(input.body) + "\n" + (0, import_contracts.complianceFooter)({ senderCompany: input.senderName, postalAddress: input.postalAddress, unsubscribeUrl: input.unsubscribeUrl });
  return { subject, text: text2, headers: (0, import_outbound.outboundListUnsubscribeHeaders)(input.unsubscribeUrl) };
}
function robDraftProblems(draft) {
  const problems = [];
  if (!draft.body.trim()) problems.push("Write the email body.");
  if (draft.stepIndex === 0 || draft.subject.trim()) {
    if (!subjectIsAllowed(draft.subject)) problems.push("Subject is required and cannot be all lowercase.");
  }
  problems.push(...referralCopyProblems(`${draft.subject}
${withReferralDisclosure(draft.body)}`));
  return problems;
}
function emptyResult(reason, extra = {}) {
  return {
    ran: false,
    reason,
    missing: [],
    warmupDay: null,
    dailyCap: 0,
    sendsToday: null,
    sent: 0,
    skipped: 0,
    deferred: 0,
    failed: 0,
    replies: null,
    errors: [],
    ...extra
  };
}
function isWaitReason(reason) {
  return /warmup cap|warmup has not started/i.test(reason);
}
async function runRobOutboundTick(deps) {
  const now = deps.now ?? /* @__PURE__ */ new Date();
  const readiness = robOutboundReadiness(now, deps.env ?? process.env);
  if (!readiness.ready) {
    return emptyResult(readiness.reason, { missing: readiness.missing, warmupDay: readiness.warmupDay });
  }
  const { config, warmupDay } = readiness;
  const dailyCap = robOutboundDailyCap(warmupDay, config.maxDailyCap);
  const base = { warmupDay, dailyCap };
  if (!(0, import_contracts.inSendWindow)(now, ROB_OUTBOUND_WINDOW)) {
    return emptyResult("Outside the send window (Monday to Friday, 9 AM to 5 PM Eastern).", base);
  }
  const result = emptyResult("", { ...base, ran: true });
  let repliesKnown = true;
  if (deps.syncReplies) {
    try {
      result.replies = await deps.syncReplies(config);
    } catch (err) {
      repliesKnown = false;
      result.errors.push(`Reply check failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  const sentToday = await deps.sendsToday();
  result.sendsToday = sentToday;
  if (sentToday >= dailyCap) {
    result.reason = `Daily cap reached (${sentToday} of ${dailyCap} today).`;
    return result;
  }
  const last = await deps.lastSentAt();
  if (last != null && now.getTime() - last < ROB_OUTBOUND_MIN_GAP_MS) {
    result.reason = "Waiting for the gap between sends.";
    return result;
  }
  const due = await deps.nextDue(5);
  if (!due.length) {
    result.reason = "No approved email is due.";
    return result;
  }
  for (const row of due) {
    if (result.sent >= ROB_OUTBOUND_MAX_SENDS_PER_TICK) break;
    if (row.status !== "approved" || !row.approvedBy) {
      result.deferred++;
      continue;
    }
    if (row.stepIndex > 0 && !repliesKnown) {
      result.deferred++;
      continue;
    }
    if (await deps.isSuppressed(row.toEmail)) {
      await deps.markSkipped(row.id, "Address is suppressed (opt-out, reply, or bounce).");
      result.skipped++;
      continue;
    }
    const prospect = await deps.prospectFor(row.toEmail);
    if (!prospect) {
      await deps.markSkipped(row.id, "Address is not in the RCG pool.");
      result.skipped++;
      continue;
    }
    const thread = row.stepIndex > 0 ? await deps.threadFor(row) : null;
    if (row.stepIndex > 0 && !thread) {
      await deps.markSkipped(row.id, "The previous email to this address was never sent.");
      result.skipped++;
      continue;
    }
    const unsub = robUnsubscribeUrl(config, row.toEmail);
    const email = buildRobOutboundEmail({
      subject: row.subject,
      body: row.body,
      stepIndex: row.stepIndex,
      threadSubject: thread?.subject,
      unsubscribeUrl: unsub,
      postalAddress: config.postalAddress,
      senderName: config.senderName
    });
    const decision = coldEmailDecision({
      country: prospect.country,
      soleTrader: prospect.soleTrader,
      // Rob Referrals mail is about work (paid expert and data programs) and goes to businesses.
      b2bWorkRelated: true,
      bulk: false,
      subject: email.subject,
      body: email.text,
      conspicuousPublicationSource: prospect.conspicuousPublicationSource,
      emailVerificationStatus: prospect.emailVerificationStatus,
      suppressed: prospect.status === "suppressed",
      warmupDay,
      sendsToday: sentToday + result.sent,
      authorized: true,
      postalAddress: config.postalAddress
    });
    if (!decision.ok) {
      if (isWaitReason(decision.reason)) {
        result.deferred++;
        result.reason = decision.reason;
        break;
      }
      await deps.markSkipped(row.id, decision.reason);
      result.skipped++;
      continue;
    }
    if (!await deps.claim(row.id)) {
      result.deferred++;
      continue;
    }
    const messageId = robMessageId(config.fromEmail);
    const sent = await deps.send({
      config,
      to: row.toEmail,
      subject: email.subject,
      text: email.text,
      headers: email.headers,
      messageId,
      inReplyTo: thread?.messageId || null
    });
    if (!sent.ok) {
      result.failed++;
      result.errors.push(`${row.toEmail}: ${sent.error}`);
      if (sent.permanent) {
        await deps.release(row.id, sent.error, true);
        await deps.suppress(row.toEmail, "bounce");
        continue;
      }
      await deps.release(row.id, sent.error, row.attempts + 1 >= ROB_OUTBOUND_MAX_ATTEMPTS);
      break;
    }
    await deps.markSent({ row, messageId: sent.messageId, subject: email.subject, text: email.text });
    result.sent++;
  }
  if (!result.reason) result.reason = result.sent ? "Sent." : "Nothing sendable this tick.";
  return result;
}

// src/rob-kits-loader.ts
var import_promises2 = require("fs/promises");
var import_node_path = __toESM(require("path"), 1);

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

// src/rob-kits-loader.ts
async function loadRobKit(source, opts = {}) {
  const bundled = source === "referral" ? ROB_REFERRALS_KIT_MARKDOWN : ROB_UGC_KIT_MARKDOWN;
  const dir = (opts.dir ?? process.env.ROB_REFERRALS_KITS_DIR ?? "").trim();
  if (dir) {
    const read = opts.read ?? ((file) => (0, import_promises2.readFile)(
      /*turbopackIgnore: true*/
      file,
      "utf8"
    ));
    try {
      return parseRobKit(source, await read(import_node_path.default.join(dir, ROB_KIT_FILE[source])), "disk");
    } catch {
    }
  }
  return parseRobKit(source, bundled, "bundled");
}

// src/company-posts-loader.ts
var import_promises3 = require("fs/promises");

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

// src/company-posts-loader.ts
async function readCompanyPostsMarkdown() {
  const override = process.env.ROB_REFERRALS_COMPANY_POSTS_PATH?.trim() || "";
  if (override) {
    try {
      return await (0, import_promises3.readFile)(
        /*turbopackIgnore: true*/
        override,
        "utf8"
      );
    } catch {
    }
  }
  return COMPANY_POSTS_MARKDOWN;
}

// src/rob-program-store.ts
var import_node_crypto3 = require("crypto");

// src/rob-programs.ts
var SIGN = "\n\nRob";
var STOP = "If this is not a fit, there is no need to reply.";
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
function assignableProgramValues(poolType) {
  return ROB_PROGRAMS.filter((p) => p.poolType === poolType).flatMap((p) => [...p.values]);
}

// src/rob-program-store.ts
var WS = ROB_REFERRALS_WORKSPACE;
var str = (v) => v == null ? "" : String(v);
var missingTable = (err) => err.code === "42P01";
var JOB_LINKS_MIGRATION_NOTE = "Per-job links are not set up in the database yet (PLAT-538 migration db/rcg_referral_programs.sql).";
function mapJobLink(r) {
  return {
    id: str(r.id),
    program: str(r.program),
    jobTitle: str(r.job_title),
    url: str(r.url),
    note: str(r.note),
    active: Boolean(r.active),
    createdBy: str(r.created_by),
    createdAt: r.created_at ? new Date(str(r.created_at)).toISOString() : ""
  };
}
async function listJobLinks(q) {
  try {
    const r = await q(`select * from staff_referral_job_links where workspace_id = $1 order by program, active desc, created_at desc limit 500`, [WS]);
    return { ready: true, links: r.rows.map(mapJobLink) };
  } catch (err) {
    if (missingTable(err)) return { ready: false, links: [] };
    throw err;
  }
}
async function saveJobLink(q, actor, input, id = `rjl_${(0, import_node_crypto3.randomUUID)()}`) {
  const v = validateJobLink(input);
  if (!v.ok) return v;
  try {
    const r = await q(
      `insert into staff_referral_job_links (id, workspace_id, program, job_title, url, note, active, created_by)
       values ($1, $2, $3, $4, $5, $6, true, $7)
       on conflict (workspace_id, program, url) do update set
         job_title = excluded.job_title, note = excluded.note, active = true, updated_at = now()
       returning *`,
      [id, WS, v.value.program, v.value.jobTitle, v.value.url, v.value.note, actor]
    );
    return { ok: true, link: mapJobLink(r.rows[0]) };
  } catch (err) {
    if (missingTable(err)) return { ok: false, error: JOB_LINKS_MIGRATION_NOTE };
    throw err;
  }
}
async function setJobLinkActive(q, id, active) {
  try {
    const r = await q(
      `update staff_referral_job_links set active = $3, updated_at = now() where workspace_id = $1 and id = $2 returning id`,
      [WS, String(id || ""), active]
    );
    return r.rows[0] ? { ok: true } : { ok: false, error: "That link was not found." };
  } catch (err) {
    if (missingTable(err)) return { ok: false, error: JOB_LINKS_MIGRATION_NOTE };
    throw err;
  }
}
async function listOutboundEvents(q) {
  const r = await q(
    `select lower(email) as email, kind from staff_referral_outbound where workspace_id = $1 and email is not null and email <> ''`,
    [WS]
  );
  return r.rows.map((x) => ({ email: str(x.email), kind: str(x.kind) }));
}
var MAX_ASSIGN_ROWS = 200;
async function assignProspectsProgram(q, ids, poolType, program) {
  const value = String(program || "").trim().toLowerCase();
  if (!assignableProgramValues(poolType).includes(value)) {
    return { ok: false, error: `A ${poolType} row can move to: ${assignableProgramValues(poolType).join(", ")}.` };
  }
  const list = Array.isArray(ids) ? [...new Set(ids.map(String))].slice(0, MAX_ASSIGN_ROWS) : [];
  if (!list.length) return { ok: false, error: "Select at least one row." };
  const r = await q(
    `update staff_referral_prospects set program = $4, updated_at = now()
      where workspace_id = $1 and id = any($2::text[]) and pool_type = $3 and program <> $4
      returning id`,
    [WS, list, poolType, value]
  );
  return { ok: true, moved: r.rows.map((x) => str(x.id)) };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  EXPERT_PROGRAM,
  JOB_LINKS_MIGRATION_NOTE,
  MAX_ASSIGN_ROWS,
  POOL_DUPLICATE_EMAIL_CODE,
  POOL_UPSERT_SQL,
  ROB_OUTBOUND_DEFAULT_DAILY_CAP,
  ROB_OUTBOUND_DEFAULT_ORIGIN,
  ROB_OUTBOUND_IMAP,
  ROB_OUTBOUND_MAX_ATTEMPTS,
  ROB_OUTBOUND_MAX_SENDS_PER_TICK,
  ROB_OUTBOUND_MIN_GAP_MS,
  ROB_OUTBOUND_SMTP,
  ROB_OUTBOUND_UNSUBSCRIBE_PATH,
  ROB_OUTBOUND_WINDOW,
  assignProspectsProgram,
  buildRobOutboundEmail,
  expertToPoolInput,
  listJobLinks,
  listOutboundEvents,
  loadRobKit,
  mxChecker,
  poolUpsertParams,
  readCompanyPostsMarkdown,
  readRobUnsubscribeToken,
  robDraftProblems,
  robMessageId,
  robOutboundDailyCap,
  robOutboundReadiness,
  robUnsubscribeSecrets,
  robUnsubscribeUrl,
  runRobOutboundTick,
  saveJobLink,
  setJobLinkActive
});
