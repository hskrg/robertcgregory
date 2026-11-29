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

export {
  ROB_REFERRALS_WORKSPACE,
  ROB_REFERRALS_LABEL,
  ROB_REFERRALS_DISCLOSURE,
  ROB_REFERRALS_MAILBOX,
  ROB_REFERRALS_VOICE_NAME,
  ROB_REFERRALS_VOICE_ID,
  partnerDisclosed,
  ugcDisclosed,
  ROB_REFERRALS_UGC_DISCLOSURE,
  ROB_REFERRALS_UGC_DISCLOSURE_SHORT,
  referralDisclosed,
  ROB_REFERRALS_OWNER,
  ROB_REFERRALS_WRITER_RULES,
  ROB_REFERRALS_APPROVER,
  ROB_REFERRALS_WARMUP_DAYS,
  ROB_REFERRALS_WARMUP_DAILY_CAP,
  robReferralsWarmupDay,
  withReferralDisclosure,
  referralDraftCaption,
  ROB_REFERRAL_ASSETS,
  isRobUgcAsset,
  ROB_REFERRAL_CHANNELS,
  ROB_REFERRAL_CONNECT,
  ROB_META_ACCOUNT,
  ROB_REFERRAL_ACCOUNT_ORDER,
  robReferralAccountRows,
  isRobReferralChannel,
  robReferralSendsAuthorized,
  referralVideoQuietHours,
  referralCopyProblems,
  referralCopyRules,
  isTitleCase,
  subjectIsAllowed,
  referralLink,
  weeklyCapBlock,
  coldEmailDecision,
  formatRobReferralsSection,
  POOL_TYPES,
  COMPANY_PROGRAMS,
  PAYOUT_TIERS,
  PROSPECT_STATUSES,
  COMPANY_STATUSES,
  EMAIL_VERIFICATION,
  PAYOUT_TIER_LABEL,
  mergeSourceTags,
  resolveSourceTag,
  normalizeEmail,
  dedupeKey,
  isSuppressed,
  isReady,
  filterProspects,
  poolCounts,
  POOL_CSV_COLUMNS,
  csvCell,
  prospectCsvRow,
  toCsv,
  poolCsvFiles,
  POOL_WORKSPACE,
  payoutLeaks,
  EMAIL_STATUSES,
  mapDecisionMaker,
  isPublicSourceUrl,
  emailFormatOk,
  ROB_VERIFY_POLICY,
  classifyEmail,
  discoverAndVerify,
  SPECIALIST_CLUSTERS,
  VOLUME_CLUSTERS,
  clusterBucket,
  clusterTier,
  clustersForBand,
  rankExperts,
  angleIsSafe,
  admitExperts,
  readEnvAny,
  missingEnvReason,
  planSources,
  MAX_CONTACT_ROWS,
  EXPERT_PROGRAM,
  CONTACT_CSV_HEADER,
  parseCsv,
  validateContact,
  parseContactsCsv,
  classifyContact,
  prospectStatusFor,
  writeContact,
  persistVerifyResults,
  statusCounts
};
