import {
  BANNED_MARKETING_PHRASES,
  BR_DEMO_URL,
  HOUSE_STYLE_SYSTEM_LINES,
  OUTBOUND_DEFAULT_MONTHLY_CAPS,
  PAV_DEMO_URL,
  SENT_BACKFILL_SINCE,
  assertMarketingWriteAllowed,
  cleanMarketingCopy,
  complianceFooterLines,
  consentAllowsSend,
  fillCapAllows,
  fillUsageLine,
  gateOutboundLiveSend,
  isCanadianProspect,
  isDedicatedTrackingHost,
  mailboxCapLimit,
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
} from "./chunk-DP34JJHU.js";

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
  return { ok: true, subject: parsed.subject, body: parsed.body };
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
function createPreflightRegistry(checks = []) {
  const byId = /* @__PURE__ */ new Map();
  const registry = {
    register(check) {
      assertPreflightCheck(check);
      if (byId.has(check.id)) throw new Error(`Preflight check ${check.id} is already registered.`);
      byId.set(check.id, check);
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
var PREFLIGHT_MAX_RETRIES = 3;
function safePreflightText(text, max = 500) {
  return String(text || "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").slice(0, max);
}
async function runPreflight(registry, input, target) {
  const checks = registry.forTarget(target.kind, target.channel);
  const failures = [];
  for (const check of checks) {
    const f = await runOne(check, input);
    if (f) failures.push(f);
  }
  return { pass: failures.length === 0, checks: checks.map((c) => `${c.id}@${c.version}`), failures };
}
async function runOne(check, input) {
  try {
    const r = await check.run(input);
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
  return {
    schema: 1,
    status: opts.pass ? "passed" : "needs_review",
    target: opts.target,
    fingerprint: opts.fingerprint,
    checks: opts.checks,
    attempts: opts.attempts,
    review,
    howToPass: review.map((r) => `${r.title}: ${r.whatItTakes.criteria}`),
    at: (opts.at ?? /* @__PURE__ */ new Date()).toISOString(),
    ...opts.skipped?.length ? { skipped: [...opts.skipped] } : {}
  };
}
var PREFLIGHT_OVERRIDE_REASON_MIN = 10;
function preflightHash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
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
    ...o && typeof o.reason === "string" && typeof o.by === "string" ? { override: { by: o.by, at: String(o.at || ""), reason: o.reason, fingerprint: String(o.fingerprint || "") } } : {}
  };
}
function overridePreflight(record, input) {
  const reason = String(input.reason || "").trim();
  const by = String(input.by || "").trim();
  if (!by) throw new Error("An override needs the owner who made it.");
  if (reason.length < PREFLIGHT_OVERRIDE_REASON_MIN) throw new Error(`Write why this can pass review (at least ${PREFLIGHT_OVERRIDE_REASON_MIN} characters).`);
  if (record.status === "passed") throw new Error("This item already passed preflight; there is nothing to override.");
  return { ...record, override: { by, reason: reason.slice(0, 1e3), at: (input.at ?? /* @__PURE__ */ new Date()).toISOString(), fingerprint: input.fingerprint } };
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
    record: buildPreflightRecord({ registry: opts.registry, target: opts.target, attempts: job.attempts, checks: job.checks, pass: pass3, fingerprint: opts.fingerprint(input), at: now() })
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
    const out = await stepPreflightJob({ ...opts, job, input: loaded.input });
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
  mergeFallbacks: d("text", { repair: "merge-fallbacks" })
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
        if (from.includes("@")) return { pass: false, measured: from, limit: "a name, not an address", reason: `The sender name is an email address (${from}).`, blocker: "missing-asset" };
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
        step2("Drop the sentences that name a banned term (code)", [WRITING_DIRECTIVE.drop("marketing-ban")], "source-material"),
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
      else if (set.repair === "drop-sentences") {
        const match = dropFor(String(set.target || ""), next);
        const footer = hooks.footer && next.compliance?.requireFooter ? hooks.footer(next).trim() : "";
        const head = footer ? withoutFooter(draft().body, footer) : draft().body;
        const kept = dropSentences(head, match);
        if (!kept.trim() && head.trim()) out.push(unsupported(x, "Dropping those sentences would leave almost nothing, so a person has to rewrite it.", "source-material"));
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
       draft = excluded.draft, job = excluded.job, record = null, updated_at = now()`,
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
        rows.set(id, { id, desk, title, origin, draft: parse(draft), job: parse(job), record: null, updated_at: ++tick });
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

// src/preflight.ts
var OUTBOUND_PREFLIGHT_TARGET = { kind: "email", channel: "outbound" };
var registryCache = null;
function outboundPreflightRegistry() {
  registryCache ?? (registryCache = writingPreflightRegistry({ kinds: ["email"], channels: ["outbound"] }));
  return registryCache;
}
function outboundBrandRules(input) {
  return {
    bannedTerms: [.../* @__PURE__ */ new Set([...input.kit?.generation?.bannedTerms || [], ...voiceDontTerms(input.kit?.voice?.donts), ...input.avoidTerms || [], ...BANNED_MARKETING_PHRASES])],
    ...input.voice ? { voice: input.voice } : {},
    ...input.marketingBan ? { marketingBan: input.marketingBan } : {}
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
    now: opts.now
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
    now: opts.now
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
        now: opts.now
      });
      let record = out.record;
      if (record.status === "needs_review" && opts.override) {
        record = overridePreflight(record, { by: opts.override.by, reason: opts.override.reason, fingerprint: record.fingerprint, at: opts.now?.() });
        await announcePreflight(opts.notify, { id: `${opts.campaignId}:${si}:${vi}`, title: `${opts.campaignName || "Campaign"} ${key}` }, { event: "overridden", record, by: record.override.by, reason: record.override.reason });
      }
      records.push({ key, step: si, variant: vi, record });
      const nextV = out.input.draft.subject !== v.subject || out.input.draft.body !== v.body ? { ...v, subject: out.input.draft.subject, body: out.input.draft.body } : v;
      if (nextV !== v) changed = true;
      variants.push(nextV);
      if (record.status === "needs_review" && !record.override) {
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
    if (r.record.status !== "needs_review" || r.record.override) continue;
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
      now: opts.now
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
export {
  OUTBOUND_DEFAULT_MONTHLY_CAPS,
  OUTBOUND_PREFLIGHT_TARGET,
  OUTBOUND_WRITER_DESK,
  SENT_BACKFILL_SINCE,
  WRITING_JOBS_SQL,
  announcePreflight,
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
  matchesFocusSend,
  memoryWritingJobsDb,
  normalizeMessageId,
  outboundAvoidHits,
  outboundBrandRules,
  outboundConsentRefusal,
  outboundCopyItemId,
  outboundCopyRefusal,
  outboundFillRewrite,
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
  verifyOutboundTrackToken,
  verifyOutboundUnsubscribeToken,
  wrapOutboundTrackedHtml,
  writerAutoApprovedNote,
  writingJobsReady
};
