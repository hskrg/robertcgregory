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
  ROB_REFERRALS_PROGRAM_DISCLOSURE,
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
  ROB_BUFFER_OWNER,
  ROB_REFERRAL_CONNECT,
  ROB_BUFFER_NOT_MAPPED,
  robBufferChannelNames,
  robBufferHandle,
  ROB_BUFFER_NETWORKS,
  isRobBufferNetwork,
  robBufferConnectPrompt,
  ROB_META_ACCOUNT,
  ROB_REFERRAL_ACCOUNT_ORDER,
  robReferralAccountRows,
  ROB_REFERRAL_FORMATS,
  robFormatsFor,
  robFormatProblem,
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
  EXPERT_PROGRAMS,
  CREATOR_PROGRAMS,
  CREATOR_COUNTRIES,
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
  POOL_SEND_COUNTRIES,
  poolReadiness,
  poolNotReadyCounts,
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
  ROB_PROGRAM_IDS,
  ROB_SOURCING_RULES,
  ROB_PROGRAMS,
  robProgram,
  isRobProgramId,
  programForProspect,
  filterProspectsByProgram,
  ROB_GO_ORIGIN,
  programGoUrl,
  MAX_JOB_TITLE,
  validateJobLink,
  programLink,
  programAssetUrl,
  greetingFor,
  renderProgramSequence,
  programCopyProblems,
  programSequenceProblems,
  robProgramStats,
  assignableProgramValues,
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
  sourceHasBand,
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
  statusCounts,
  ROB_KIT_FILE,
  kitSections,
  parseRobKit,
  ROB_REFERRALS_KIT_MARKDOWN,
  ROB_UGC_KIT_MARKDOWN,
  COMPANY_POSTS_MARKDOWN
};
