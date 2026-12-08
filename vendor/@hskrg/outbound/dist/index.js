import {
  OUTBOUND_DEFAULT_MONTHLY_CAPS,
  SENT_BACKFILL_SINCE,
  complianceFooterLines,
  consentAllowsSend,
  fillCapAllows,
  fillUsageLine,
  gateOutboundLiveSend,
  isCanadianProspect,
  isDedicatedTrackingHost,
  matchesFocusSend,
  normalizeMessageId,
  outboundGenerationColumnSql,
  outboundMonthKey,
  outboundSentGeneration,
  outboundSentListSql,
  parseTrackingChecks,
  placesEnrichmentEnabled,
  placesUsageLine,
  planGmailSentSync,
  readOutboundSentGeneration,
  remainingOutboundUsage,
  sendingDomainOf,
  setTrackingHost,
  trackingCheckFromLookup
} from "./chunk-GXLYO5TM.js";
import {
  OUTBOUND_PREFLIGHT_TARGET,
  WRITING_JOBS_SQL,
  WRITING_JOBS_TABLE,
  WRITING_RECIPIENT_CHECKS,
  addOutreachSignOff,
  announcePreflight,
  appendOutreachSignature,
  applyWritingDirectives,
  hasOutreachSignOff,
  memoryWritingJobsDb,
  outboundBrandRules,
  outboundPreflightRegistry,
  preflightNow,
  probeWritingLinks,
  queueWritingJob,
  readWritingJob,
  renderPreflightMarkdown,
  repairDoubledWords,
  repairPlaceholderOpener,
  runWritingJobs,
  waitingWritingJobs,
  writingCauseInputs,
  writingJobsReady,
  writingOrigin,
  writingPreflightFingerprint,
  writingRewriteLines
} from "./chunk-YOSZBSB5.js";
import {
  BR_DEMO_URL,
  HOUSE_STYLE_SYSTEM_LINES,
  PAV_DEMO_URL,
  assertMarketingWriteAllowed,
  cleanMarketingCopy,
  mailboxCapLimit
} from "./chunk-T7OXK4ML.js";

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
async function createBrandMailDeps(store, workspaceId, transport) {
  const boxes = await store.listMailboxes(workspaceId);
  const m = boxes.find((b) => b.status === "active") ?? boxes[0] ?? null;
  return {
    workspaceId,
    mailbox: m ? { id: m.id, email: m.email, fromName: m.fromName, status: m.status, dailyCap: m.dailyCap } : null,
    sentToday: async (id) => (await store.sentTodayByMailbox([id])).get(id) ?? 0,
    transport,
    recordOutbound: (row) => store.recordOutbound(row),
    listInbox: async (id) => (await store.listInbox(workspaceId, null, 100)).filter((r) => r.mailboxId === id).map((r) => ({ id: r.id, direction: "in", fromEmail: r.fromEmail, toEmail: r.mailboxEmail, subject: r.subject, body: r.body, createdAt: r.createdAt })),
    listThread: (id, who) => store.listMailboxThread(workspaceId, id, who)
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
import { createHmac, timingSafeEqual } from "crypto";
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
  const sig = createHmac("sha256", secret).update(`outbound:${body}`).digest();
  return `${body}.${b64url(sig)}`;
}
function verifyOutboundTrackToken(token, secret) {
  const parts = String(token || "").split(".");
  if (parts.length !== 2) return null;
  const [body, sigB64] = parts;
  if (!body || !sigB64) return null;
  const expected = createHmac("sha256", secret).update(`outbound:${body}`).digest();
  let got;
  try {
    got = fromB64url(sigB64);
  } catch {
    return null;
  }
  if (got.length !== expected.length || !timingSafeEqual(got, expected)) return null;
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
import { createHash, createHmac as createHmac2, timingSafeEqual as timingSafeEqual2 } from "crypto";
function tokenKey(secret) {
  return createHash("sha256").update(`outbound-unsub:${secret}`).digest();
}
function sign(payload, secret) {
  return createHmac2("sha256", tokenKey(secret)).update(payload).digest("base64url").slice(0, 32);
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
    if (got.length === want.length && timingSafeEqual2(got, want)) {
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
import { resolveMx } from "dns/promises";
var cache = /* @__PURE__ */ new Map();
function emailDomain(email) {
  const host = String(email || "").trim().toLowerCase().split("@")[1];
  return host && host.includes(".") ? host : null;
}
async function recipientDomainHasMx(email, resolver = resolveMx) {
  const host = emailDomain(email);
  if (!host) return false;
  if (resolver !== resolveMx) {
    return resolver(host).then((records) => Array.isArray(records) && records.length > 0).catch(() => false);
  }
  let pending = cache.get(host);
  if (!pending) {
    pending = resolveMx(host).then((records) => Array.isArray(records) && records.length > 0).catch(() => false);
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

// src/focus-velocity.ts
var IDENT = /^[a-z_][a-z0-9_]*$/;
function ident(name) {
  if (!IDENT.test(name)) throw new Error("Bad table name");
  return name;
}
function msgidNorm(expr) {
  return `lower(replace(replace(coalesce(${expr}, ''), '<', ''), '>', ''))`;
}
function focusTouch1EmailCountSql(t) {
  const sends = ident(t.sends);
  const messages = ident(t.messages);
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
  const activities = ident(t.activities);
  return `
    select count(*)::text as n
      from ${activities} a
     where a.workspace_id = $1
       and a.kind = 'call'
       and (a.created_at at time zone 'America/New_York')::date
           = (now() at time zone 'America/New_York')::date`;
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
    apply: (i, d, f, n) => applyWritingDirectives(i, d, f, hooks, n),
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
    apply: (i, d, f, n) => applyWritingDirectives(i, d, f, hooks, n),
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
  for (const [si, step] of opts.steps.entries()) {
    const variants = [];
    for (const [vi, v] of (step.variants || []).entries()) {
      const key = `step ${si + 1}${step.variants.length > 1 ? ` variant ${vi + 1}` : ""}`;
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
        apply: (i, d, f, n) => applyWritingDirectives(i, d, f, hooks, n),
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
    steps.push({ ...step, variants });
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
function outboundCopyItemId(workspaceId, campaignId, step, variant) {
  return `outbound:${workspaceId}:${campaignId}:${step}:${variant}`;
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
  for (const step of steps) {
    const v = step.variants?.[0];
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
export {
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
  appendOutreachSignature as appendOutboundSignature,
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
};
