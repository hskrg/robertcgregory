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

// src/server.ts
var server_exports = {};
__export(server_exports, {
  EXPERT_PROGRAM: () => EXPERT_PROGRAM,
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
  buildRobOutboundEmail: () => buildRobOutboundEmail,
  expertToPoolInput: () => expertToPoolInput,
  mxChecker: () => mxChecker,
  poolUpsertParams: () => poolUpsertParams,
  readRobUnsubscribeToken: () => readRobUnsubscribeToken,
  robDraftProblems: () => robDraftProblems,
  robMessageId: () => robMessageId,
  robOutboundDailyCap: () => robOutboundDailyCap,
  robOutboundReadiness: () => robOutboundReadiness,
  robUnsubscribeSecrets: () => robUnsubscribeSecrets,
  robUnsubscribeUrl: () => robUnsubscribeUrl,
  runRobOutboundTick: () => runRobOutboundTick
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
var ROB_REFERRALS_UGC_DISCLOSURE_SHORT_RE = /Disclosure:\s+referral links,\s+I may earn a bonus if you join\./i;
function referralDisclosed(text2) {
  return text2.includes(ROB_REFERRALS_DISCLOSURE) || ROB_REFERRALS_LINKEDIN_DISCLOSURE_RE.test(text2) || ROB_REFERRALS_UGC_DISCLOSURE_RE.test(text2) || ROB_REFERRALS_UGC_DISCLOSURE_SHORT_RE.test(text2);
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
  // Kept for the weekly-cap data. Not shown on Accounts until Rob adds them.
  { key: "facebook", label: "Facebook", weeklyCap: 3, shortsCap: null, longCap: null, onAccounts: true },
  { key: "instagram", label: "Instagram", weeklyCap: 3, shortsCap: null, longCap: null, onAccounts: true },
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

// src/rob-referrals-pool.ts
function normalizeEmail(email) {
  const e = (email || "").trim().toLowerCase();
  return e || null;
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
        conspicuous_publication_source)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$20,$21,$22)
     on conflict (workspace_id, pool_type, lower(company_name), lower(source_url)) do update set
       source_tag = case when staff_referral_prospects.source_tag = '' then excluded.source_tag else staff_referral_prospects.source_tag end,
       source_tags = case
         when position(',' || excluded.source_tag || ',' in ',' || staff_referral_prospects.source_tags || ',') > 0
           or excluded.source_tag = '' then staff_referral_prospects.source_tags
         when staff_referral_prospects.source_tags = '' then excluded.source_tag
         else staff_referral_prospects.source_tags || ',' || excluded.source_tag end,
       updated_at = now()`;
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
    input.conspicuousPublicationSource || ""
  ];
}
var text = (v) => typeof v === "string" ? v.trim() : "";
function expertToPoolInput(r) {
  return {
    poolType: "expert",
    program: EXPERT_PROGRAM,
    skillCluster: r.skillCluster,
    payoutTier: r.payoutTier,
    companyName: r.companyName.trim(),
    contactTitle: [text(r.role), text(r.organization)].filter(Boolean).join(", "),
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
      await deps.markSkipped(row.id, "Address is not in the Rob Referrals pool.");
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  EXPERT_PROGRAM,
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
  buildRobOutboundEmail,
  expertToPoolInput,
  mxChecker,
  poolUpsertParams,
  readRobUnsubscribeToken,
  robDraftProblems,
  robMessageId,
  robOutboundDailyCap,
  robOutboundReadiness,
  robUnsubscribeSecrets,
  robUnsubscribeUrl,
  runRobOutboundTick
});
