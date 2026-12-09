import {
  NEWSLETTER_PREFLIGHT_TARGET,
  WRITING_JOBS_SQL,
  WRITING_JOBS_TABLE,
  WRITING_RECIPIENT_CHECKS,
  announcePreflight,
  applyWritingDirectives,
  memoryWritingJobsDb,
  newsletterBrandRules,
  newsletterPreflightRegistry,
  preflightHash,
  preflightNow,
  probeWritingImages,
  probeWritingLinks,
  queueWritingJob,
  readWritingJob,
  runWritingJobs,
  waitingWritingJobs,
  writingCauseInputs,
  writingJobsReady,
  writingOrigin,
  writingPreflightFingerprint,
  writingRewriteLines
} from "./chunk-ZOB454UO.js";
import {
  DRIP_COPY_ROLES,
  DRIP_COPY_SYSTEM_PROMPT,
  buildDripCopyMessages,
  buildDripCopyUserPrompt,
  defaultDripCopyPlan,
  dripBrandFromKit,
  dripCopyPlanForProduct,
  dripSeedStubs,
  generateDripCopy,
  parseDripCopyJson,
  shortDripCopyPlan
} from "./chunk-GSN5A3B5.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-VVXT6JYI.js";

// src/merge.ts
var TAG_RE = /\{\{\s*(first_name|firstname|download|audit|unsubscribe_link|unsubscribe)\s*\}\}/gi;
function applyMergeTags(template, ctx) {
  return String(template || "").replace(TAG_RE, (_m, key) => {
    switch (String(key).toLowerCase().replace(/_/g, "")) {
      case "firstname":
        return (ctx.firstName || "").trim() || "there";
      case "download":
        return ctx.downloadUrl;
      case "audit":
        return ctx.auditUrl;
      case "unsubscribelink":
      case "unsubscribe":
        return ctx.unsubscribeUrl;
      default:
        return "";
    }
  });
}
var MERGE_TAG_OPTIONS = [
  { tag: "{{first_name}}", label: "First name" },
  { tag: "{{download}}", label: "Download URL" },
  { tag: "{{audit}}", label: "Audit URL" },
  { tag: "{{unsubscribe_link}}", label: "Unsubscribe link" }
];

// src/compliance.ts
import { createHmac, timingSafeEqual } from "crypto";
function signUnsubscribeToken(email, secret) {
  const key = String(secret || "");
  const normalized = String(email || "").trim().toLowerCase();
  if (!key || !normalized.includes("@")) return null;
  const body = Buffer.from(JSON.stringify({ v: 1, email: normalized }), "utf8").toString("base64url");
  const sig = createHmac("sha256", key).update(body).digest("base64url");
  return `${body}.${sig}`;
}
var CRON_UNSUBSCRIBE_GRACE_UNTIL = "2026-12-17T23:59:59.999Z";
function cronUnsubscribeGraceOpen(now = /* @__PURE__ */ new Date()) {
  return now.getTime() <= Date.parse(CRON_UNSUBSCRIBE_GRACE_UNTIL);
}
function unsubscribeVerifySecrets(input) {
  const dedicated = String(input.dedicated || "").trim();
  const cron = String(input.cron || "").trim();
  const keys = [];
  if (dedicated) keys.push(dedicated);
  if (cron && cron !== dedicated && cronUnsubscribeGraceOpen(input.now)) keys.push(cron);
  return keys;
}
function verifyUnsubscribeToken(token, secret) {
  const key = String(secret || "");
  if (!key) return null;
  const parts = String(token || "").split(".");
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  if (!body || !sig) return null;
  const expected = createHmac("sha256", key).update(body).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    const email = String(parsed.email || "").trim().toLowerCase();
    if (parsed.v !== 1 || !email.includes("@")) return null;
    return email;
  } catch (e) {
    return null;
  }
}
function complianceFooter(opts) {
  const name = String(opts.legalName || "").trim();
  const address = String(opts.postalAddress || "").trim();
  const url = String(opts.unsubscribeUrl || "").trim();
  const lines = [name, address, url ? `Unsubscribe: ${url}` : ""].filter(Boolean);
  return lines.join("\n");
}
function listUnsubscribeHeaders(unsubscribeUrl) {
  const url = String(unsubscribeUrl || "").trim();
  if (!url) return {};
  return {
    "List-Unsubscribe": `<${url}>`,
    "List-Unsubscribe-Post": "List-Unsubscribe=One-Click"
  };
}
var BLOCKED = /* @__PURE__ */ new Set(["unsubscribed", "bounced", "complained"]);
function publicFormMaySubscribe(status) {
  return !BLOCKED.has(String(status || "").trim().toLowerCase());
}

// ../board-notify/dist/index.js
var DEFAULTS = { minIntervalMs: 5 * 6e4, repeatNoteEveryMs: 24 * 36e5, maxNoteLines: 40 };
function assertNoRealBoardInTests(fetchImpl) {
  const env = typeof process !== "undefined" ? process.env : {};
  if ((env.NODE_TEST_CONTEXT || env.NODE_ENV === "test") && fetchImpl === globalThis.fetch) {
    throw new Error("board-notify: a test reached the real board API. Pass a mocked filer / client / fetchImpl.");
  }
}
var SELFTEST_DUE_MS = 6.5 * 24 * 36e5;
async function postBoardActivityCard(input) {
  var _a, _b;
  const key = ((_b = (_a = input.apiKey) != null ? _a : process.env.HSKRG_AGENT_API_KEY) != null ? _b : "").trim();
  if (!key) {
    console.error(input.logTag, input.org, input.title);
    return "skipped";
  }
  return activityBoardClient({ key, org: input.org, baseUrl: input.baseUrl, fetchImpl: input.fetchImpl || fetch }).post(input);
}
function activityBoardClient(cfg) {
  const base = (cfg.baseUrl || process.env.HSKRG_WORK_URL || "https://hskrg-work.vercel.app").replace(/\/$/, "");
  const headers = { Authorization: `Bearer ${cfg.key}`, "x-org-id": cfg.org, "Content-Type": "application/json" };
  return {
    post: async (input) => {
      assertNoRealBoardInTests(cfg.fetchImpl);
      const mark = `<!-- board-activity:${input.fingerprint} -->`;
      try {
        const q = encodeURIComponent(`board-activity:${input.fingerprint}`);
        const res = await cfg.fetchImpl(`${base}/api/issues?includeDone=false&q=${q}`, { headers });
        if (!res.ok) {
          console.error(input.logTag, "board lookup failed", res.status);
          return "skipped";
        }
        const json = await res.json().catch(() => null);
        const issues = json == null ? void 0 : json.issues;
        if (!Array.isArray(issues)) {
          console.error(input.logTag, "board lookup unreadable");
          return "skipped";
        }
        const hit = issues.find((i) => i.status !== "done" && (i.description || "").includes(mark));
        if (hit) {
          const c = await cfg.fetchImpl(`${base}/api/issues/${hit.id}/comments`, {
            method: "POST",
            headers,
            body: JSON.stringify({ body: `### Repeat (${(/* @__PURE__ */ new Date()).toISOString().slice(0, 16)}Z)

${input.description}` })
          });
          if (!c.ok) console.error(input.logTag, "board comment failed", c.status);
          return "commented";
        }
        const created = await cfg.fetchImpl(`${base}/api/issues`, {
          method: "POST",
          headers,
          body: JSON.stringify({ title: input.title.slice(0, 180), description: `${input.description}

${mark}`, status: "open", labels: [...new Set(input.labels)] })
        });
        if (!created.ok) console.error(input.logTag, "board create failed", created.status);
        return "created";
      } catch (err) {
        console.error(input.logTag, "board post failed", err instanceof Error ? err.message : "failed");
        return "skipped";
      }
    }
  };
}

// src/board-alert.ts
var TEST_WORKSPACE = /^(org_8485de84b0094b65|post_qa_revoke_|hskrg-test|demo)/i;
function normalizeAlertSlug(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}
function isTestAlertWorkspace(workspaceId) {
  const raw = String(workspaceId || "").trim();
  return TEST_WORKSPACE.test(raw) || TEST_WORKSPACE.test(raw.replace(/[^a-zA-Z0-9_]/g, ""));
}
function stableAlertFingerprint(fingerprint, workspaceId) {
  const slug = String(workspaceId || "").trim();
  let fp = String(fingerprint || "").trim().toLowerCase();
  if (slug) {
    const lower = slug.toLowerCase();
    fp = fp.split(lower).join(normalizeAlertSlug(slug));
  }
  return fp;
}
var BOARD_ALERT_SOURCE_LABEL = "source:cron";
var boardAlertSink = null;
function setBoardAlertSink(sink) {
  boardAlertSink = sink;
}
function staffLinkOf(description) {
  var _a;
  return ((_a = String(description || "").match(/Staff:\s*(https?:\/\/\S+)/)) == null ? void 0 : _a[1]) || "";
}
function boardAlertSinkInput(input, source = "newsletter") {
  return {
    brand: normalizeAlertSlug(input.workspaceId) || normalizeAlertSlug(input.org),
    brandLabel: input.org,
    id: stableAlertFingerprint(input.fingerprint, input.workspaceId),
    source,
    severity: "error",
    title: input.title.replace(/^\[agent-blocker\]\s*/i, "").slice(0, 180),
    href: staffLinkOf(input.description)
  };
}
async function fileBoardAlert(input, fetchImpl = fetch) {
  var _a;
  const key = ((_a = process.env.HSKRG_AGENT_API_KEY) == null ? void 0 : _a.trim()) || "";
  if (isTestAlertWorkspace(input.workspaceId)) return "skipped";
  if (boardAlertSink) {
    try {
      await boardAlertSink(boardAlertSinkInput(input));
    } catch (err) {
      console.error(input.logTag, "board sink failed", err instanceof Error ? err.message : "failed");
      return "skipped";
    }
    return "commented";
  }
  if (!key) {
    console.error(input.logTag, input.org, input.workspaceId, input.title);
    return "skipped";
  }
  return postBoardActivityCard({
    org: input.org,
    fingerprint: stableAlertFingerprint(input.fingerprint, input.workspaceId),
    title: input.title,
    description: input.description,
    labels: [...input.labels, BOARD_ALERT_SOURCE_LABEL],
    logTag: input.logTag,
    apiKey: key,
    fetchImpl
  });
}

// src/caps.ts
function newsletterUsageLine(label, used, cap) {
  if (cap <= 0) return `${label} is off.`;
  return `${label} ${Math.max(0, Math.floor(used))} of ${cap} this month`;
}
function newsletterOpenUsageLine(label, used) {
  return `${label} ${Math.max(0, Math.floor(used))} this month`;
}
function newsletterCapAllows(label, used, cap) {
  if (cap <= 0) return { ok: false, message: `${label} is off.` };
  const n = Math.max(0, Math.floor(used));
  if (n >= cap) return { ok: false, message: `${newsletterUsageLine(label, n, cap)} Cap reached.` };
  return { ok: true };
}
function demoBlocksNewsletterDraft(input) {
  const id = String(input.workspaceId || "").trim().toLowerCase();
  const named = (input.demoWorkspaces || []).map((w) => String(w || "").trim().toLowerCase()).filter(Boolean);
  if (id && (id === "demo" || named.includes(id) || id.startsWith("demo-") || id.startsWith("hskrg-test"))) return true;
  const host = String(input.host || "").trim().toLowerCase();
  if (!host) return false;
  return host.startsWith("demo.");
}
function reportNewsletterStaffAlert(input) {
  void fileBoardAlert({
    org: input.org,
    workspaceId: input.workspaceId,
    title: `[agent-blocker] ${input.title}`,
    description: `${input.body.trim()}

Staff: ${input.staffUrl}`,
    fingerprint: input.fingerprint,
    labels: ["agent-blocker"],
    logTag: "[newsletter-alert]"
  });
}

// src/svix.ts
import { createHmac as createHmac2, timingSafeEqual as timingSafeEqual2 } from "crypto";
var MAX_SKEW_SEC = 5 * 60;
function secretBytes(secret) {
  const raw = String(secret || "").trim();
  if (!raw) return null;
  const b64 = raw.startsWith("whsec_") ? raw.slice("whsec_".length) : raw;
  try {
    const buf = Buffer.from(b64, "base64");
    return buf.length ? buf : null;
  } catch (e) {
    return null;
  }
}
function safeEqual(a, b) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual2(left, right);
}
function verifyResendWebhook(input) {
  var _a;
  const key = secretBytes(input.secret);
  const id = String(input.id || "").trim();
  const timestamp = String(input.timestamp || "").trim();
  const signature = String(input.signature || "").trim();
  if (!key || !id || !timestamp || !signature) return false;
  const ts = Number(timestamp);
  if (!Number.isFinite(ts)) return false;
  const now = Math.floor(((_a = input.nowMs) != null ? _a : Date.now()) / 1e3);
  if (Math.abs(now - ts) > MAX_SKEW_SEC) return false;
  const expected = createHmac2("sha256", key).update(`${id}.${timestamp}.${input.rawBody}`).digest("base64");
  const parts = signature.split(" ").map((part) => part.trim()).filter(Boolean);
  return parts.some((part) => {
    const value = part.startsWith("v1,") ? part.slice(3) : "";
    return value ? safeEqual(value, expected) : false;
  });
}
function resendEventIsBounce(type) {
  return type === "email.bounced";
}
function resendEventIsComplaint(type) {
  return type === "email.complained";
}
function resendEventIsDeliveryDelay(type) {
  return type === "email.delivery_delayed";
}

// src/track.ts
import { createHmac as createHmac3, timingSafeEqual as timingSafeEqual3 } from "crypto";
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
function signTrackToken(payload, secret) {
  const body = b64url(Buffer.from(JSON.stringify(payload), "utf8"));
  const sig = createHmac3("sha256", secret).update(body).digest();
  return `${body}.${b64url(sig)}`;
}
function verifyTrackToken(token, secret) {
  const parts = String(token || "").split(".");
  if (parts.length !== 2) return null;
  const [body, sigB64] = parts;
  if (!body || !sigB64) return null;
  const expected = createHmac3("sha256", secret).update(body).digest();
  let got;
  try {
    got = fromB64url(sigB64);
  } catch (e) {
    return null;
  }
  if (got.length !== expected.length || !timingSafeEqual3(got, expected)) return null;
  try {
    const parsed = JSON.parse(fromB64url(body).toString("utf8"));
    if ((parsed == null ? void 0 : parsed.v) !== 1 || !parsed.subscriberId || !parsed.campaignId) return null;
    return parsed;
  } catch (e) {
    return null;
  }
}
var HREF_RE = /href\s*=\s*(["'])(https?:\/\/[^"']+)\1/gi;
var BARE_URL_RE = /https?:\/\/[^\s<>"']+/gi;
var SKIP_SEGMENT_RE = /(<a\b[\s\S]*?<\/a>|<[^>]*>)/gi;
function linkBareUrls(html) {
  return html.split(SKIP_SEGMENT_RE).map((seg, i) => {
    if (i % 2 === 1) return seg;
    return seg.replace(BARE_URL_RE, (url) => {
      const m = url.match(/[.,;:!?)\]]+$/);
      const tail = m ? m[0] : "";
      const clean = tail ? url.slice(0, -tail.length) : url;
      if (!clean) return url;
      return `<a href="${clean}">${clean}</a>${tail}`;
    });
  }).join("");
}
function wrapTrackedHtml(opts) {
  let html = String(opts.body || "").trim();
  if (!/<[a-zA-Z]/.test(html)) {
    html = html.split(/\n/).map((line) => line.trimEnd()).join("<br>\n");
  } else {
    html = html.replace(/(<br\s*\/?>)?\n/gi, (m, br) => br ? m : "<br>\n");
  }
  html = linkBareUrls(html);
  html = html.replace(HREF_RE, (_m, quote, url) => {
    if (/\/unsubscribe/i.test(url) || /unsubscribe_link/i.test(url)) {
      return `href=${quote}${url}${quote}`;
    }
    return `href=${quote}${opts.clickWrap(url)}${quote}`;
  });
  const pixel = `<img src="${opts.openPixelUrl}" width="1" height="1" alt="" style="display:block;width:1px;height:1px;border:0" />`;
  if (!/<\/body>/i.test(html)) {
    return `${html}
${pixel}`;
  }
  return html.replace(/<\/body>/i, `${pixel}</body>`);
}
function buildClickTrackUrl(base, token, targetUrl) {
  const u = new URL(base);
  u.searchParams.set("e", token);
  u.searchParams.set("u", targetUrl);
  return u.toString();
}
function buildOpenTrackUrl(base, token) {
  const u = new URL(base);
  u.searchParams.set("e", token);
  return u.toString();
}
function httpUrlOrNull(raw) {
  try {
    const u = new URL(String(raw || "").trim());
    if (u.protocol === "http:" || u.protocol === "https:") return u.toString();
    return null;
  } catch (e) {
    return null;
  }
}
function resolveClickRedirect(token, queryUrl, secret) {
  const payload = verifyTrackToken(token, secret);
  if (!(payload == null ? void 0 : payload.url)) return null;
  const signed = httpUrlOrNull(payload.url);
  if (!signed) return null;
  const q = String(queryUrl || "").trim();
  if (q) {
    const queried = httpUrlOrNull(q);
    if (!queried || queried !== signed) return null;
  }
  return { payload, dest: signed };
}
function rate(part, whole) {
  if (!whole || whole <= 0) return 0;
  return Math.round(part / whole * 1e3) / 10;
}

// src/csv.ts
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let i = 0;
  let inQuotes = false;
  const src = String(text || "").replace(/^\uFEFF/, "");
  while (i < src.length) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i += 1;
        continue;
      }
      field += ch;
      i += 1;
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
      i += 1;
      continue;
    }
    if (ch === ",") {
      row.push(field);
      field = "";
      i += 1;
      continue;
    }
    if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i += 1;
      row.push(field);
      field = "";
      if (row.some((c) => c.trim() !== "")) rows.push(row);
      row = [];
      i += 1;
      continue;
    }
    field += ch;
    i += 1;
  }
  if (field.length || row.length) {
    row.push(field);
    if (row.some((c) => c.trim() !== "")) rows.push(row);
  }
  if (!rows.length) return { headers: [], rows: [] };
  const headers = rows[0].map((h) => h.trim());
  return { headers, rows: rows.slice(1) };
}
function mapCsvRows(headers, rows, map) {
  const idx = (name) => {
    if (!name) return -1;
    const n = name.trim().toLowerCase();
    return headers.findIndex((h) => h.trim().toLowerCase() === n);
  };
  const emailI = idx(map.email);
  const firstI = idx(map.firstName);
  const statusI = idx(map.status);
  const sourceI = idx(map.optInSource);
  if (emailI < 0) return [];
  const out = [];
  for (const r of rows) {
    const email = String(r[emailI] || "").trim().toLowerCase();
    if (!email || !email.includes("@")) continue;
    const row = { email };
    if (firstI >= 0) {
      const v = String(r[firstI] || "").trim();
      if (v) row.firstName = v;
    }
    if (statusI >= 0) {
      const v = String(r[statusI] || "").trim();
      if (v) row.status = v;
    }
    if (sourceI >= 0) {
      const v = String(r[sourceI] || "").trim();
      if (v) row.optInSource = v;
    }
    out.push(row);
  }
  return out;
}
function serializeCsv(headers, rows) {
  const esc = (v) => {
    const s = v == null ? "" : String(v);
    if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  const lines = [headers.map(esc).join(",")];
  for (const row of rows) {
    lines.push(headers.map((h) => esc(row[h])).join(","));
  }
  return lines.join("\n") + "\n";
}

// src/progress.ts
function dripEmailId(campaignId, stepIndex) {
  return `${campaignId}:${stepIndex}`;
}
function parseDripEmailId(id) {
  const i = String(id || "").lastIndexOf(":");
  if (i <= 0) return null;
  const campaignId = id.slice(0, i);
  const stepIndex = Number(id.slice(i + 1));
  if (!campaignId || !Number.isInteger(stepIndex) || stepIndex < 0) return null;
  return { campaignId, stepIndex };
}
function emptyStepStats() {
  return {
    dripEmailId: "",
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
function finalizeStepStats(s, dripId) {
  const openRate = rate(s.opened, s.sent);
  const clickRate = rate(s.clicked, s.sent);
  const uniqueClickRate = rate(s.uniqueClicks || s.clicked, s.sent);
  return __spreadProps(__spreadValues({}, s), {
    dripEmailId: dripId || s.dripEmailId || "",
    openRate,
    clickRate,
    uniqueClickRate,
    linkClicks: [...s.linkClicks || []].sort((a, b) => b.count - a.count)
  });
}
function enrichLinkClicks(links, sent) {
  return links.map((l) => ({
    url: l.url,
    count: l.count,
    uniqueCtr: rate(l.count, sent)
  }));
}
function enrollmentStatus(input) {
  const st = String(input.subscriberStatus || "").toLowerCase();
  if (st === "unsubscribed" || input.unsubscribedAt) return "UNSUBSCRIBED";
  if (st === "bounced" || st === "complained") return "PAUSED";
  if (!input.campaignActive) return "PAUSED";
  if (input.totalSteps <= 0) return "PAUSED";
  if (input.nextStepIndex >= input.totalSteps) return "COMPLETED";
  return "IN_PROGRESS";
}
function buildSubscriberDripProgress(input) {
  const totalSteps = input.steps.length;
  const status = enrollmentStatus({
    subscriberStatus: input.subscriberStatus,
    campaignActive: input.campaignActive,
    nextStepIndex: input.nextStepIndex,
    totalSteps,
    nextStepDueAt: input.nextStepDueAt,
    unsubscribedAt: input.unsubscribedAt
  });
  const displayIndex = status === "COMPLETED" ? Math.max(totalSteps - 1, 0) : Math.min(Math.max(input.nextStepIndex, 0), Math.max(totalSteps - 1, 0));
  const currentStepOrder = status === "COMPLETED" ? totalSteps : displayIndex + 1;
  const currentStep = input.steps[displayIndex];
  const currentStepSubject = (currentStep == null ? void 0 : currentStep.subject) || `Email ${displayIndex + 1}`;
  return {
    subscriberId: input.subscriberId,
    campaignId: input.campaignId,
    campaignName: input.campaignName,
    status,
    currentStepOrder,
    totalSteps,
    currentStepSubject,
    currentStepIndex: displayIndex,
    lastStepSentAt: input.lastStepSentAt,
    nextStepDueAt: status === "IN_PROGRESS" ? input.nextStepDueAt : null,
    history: input.stepOutcomes.map((o) => ({
      stepIndex: o.stepIndex,
      dripEmailId: dripEmailId(input.campaignId, o.stepIndex),
      subject: o.subject,
      status: o.status,
      at: o.at
    }))
  };
}
function formatNextAction(iso, status) {
  if (status === "COMPLETED") return null;
  if (status === "UNSUBSCRIBED") return null;
  if (status === "PAUSED") return "Paused";
  if (!iso) return "Waiting for schedule";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return `Next step ${d.toLocaleString(void 0, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  })}`;
}
function formatStepLabel(progress) {
  if (progress.status === "COMPLETED") {
    return `Completed \xB7 ${progress.totalSteps} of ${progress.totalSteps}`;
  }
  const subject = progress.currentStepSubject.length > 40 ? `${progress.currentStepSubject.slice(0, 37)}\u2026` : progress.currentStepSubject;
  return `Step ${progress.currentStepOrder} of ${progress.totalSteps}: ${subject}`;
}

// src/preflight.ts
var NEWSLETTER_PACKAGE_VERSION = "1.2.14";
function newsletterCopyGenerator() {
  return {
    fn: "generateDripCopy",
    pkg: "@hskrg/newsletter",
    version: NEWSLETTER_PACKAGE_VERSION,
    template: "drip-copy",
    promptHash: preflightHash(DRIP_COPY_SYSTEM_PROMPT).slice(0, 16)
  };
}
function newsletterCauseContext(itemId, cause) {
  return {
    desk: "Newsletter",
    brand: cause == null ? void 0 : cause.brand,
    workspace: cause == null ? void 0 : cause.workspace,
    itemId,
    generator: (cause == null ? void 0 : cause.generator) !== void 0 ? cause.generator : newsletterCopyGenerator(),
    inputs: (i) => writingCauseInputs(i)
  };
}
var sendHooks = {
  footer: (i) => {
    var _a, _b, _c;
    return complianceFooter({ legalName: ((_a = i.compliance) == null ? void 0 : _a.senderCompany) || "", postalAddress: ((_b = i.compliance) == null ? void 0 : _b.postalAddress) || "", unsubscribeUrl: ((_c = i.compliance) == null ? void 0 : _c.unsubscribeUrl) || "" });
  },
  headers: (i) => {
    var _a;
    return listUnsubscribeHeaders(((_a = i.compliance) == null ? void 0 : _a.unsubscribeUrl) || "");
  }
};
async function gateNewsletterSend(input, opts = {}) {
  var _a;
  const registry = newsletterPreflightRegistry();
  const start = {
    stage: "send",
    draft: { id: input.id, title: input.title, subject: input.subject, body: input.text, html: input.html, headers: __spreadValues({}, input.headers || {}), fromName: input.fromName },
    compliance: { senderName: input.fromName, senderCompany: input.legalName, postalAddress: input.postalAddress, unsubscribeUrl: input.unsubscribeUrl, requireFooter: true },
    recipient: { email: input.to.email, suppressed: publicFormMaySubscribe(input.to.status) ? null : String(input.to.status) },
    brand: input.brand
  };
  const common = {
    itemId: input.id,
    input: start,
    registry,
    target: NEWSLETTER_PREFLIGHT_TARGET,
    apply: (i, d, f, n) => applyWritingDirectives(i, d, f, sendHooks, n),
    fingerprint: (i) => writingPreflightFingerprint(i.draft),
    stage: "send",
    now: opts.now,
    cause: newsletterCauseContext(input.id, opts.cause),
    previous: (_a = opts.previous) != null ? _a : null
  };
  const first = await preflightNow(__spreadProps(__spreadValues({}, common), { retry: false }));
  const recipientFail = first.record.review.filter((r) => WRITING_RECIPIENT_CHECKS.includes(r.checkId));
  if (recipientFail.length) return { ok: false, skip: true, reason: recipientFail.map((r) => r.whyFailed).join(" "), record: first.record };
  if (first.record.status === "passed") return { ok: true, subject: input.subject, text: input.text, headers: start.draft.headers || {}, record: first.record, repaired: false };
  const out = await preflightNow(common);
  if (out.record.status === "passed") {
    return { ok: true, subject: out.input.draft.subject, text: out.input.draft.body, headers: out.input.draft.headers || {}, record: out.record, repaired: true };
  }
  return {
    ok: false,
    skip: false,
    reason: `Preflight refused this newsletter send (${out.record.review.map((r) => r.checkId).join(", ")}) after ${out.record.attempts.length - 1} retries. ${out.record.howToPass.join(" ")}`.trim(),
    record: out.record,
    howToPass: out.record.howToPass
  };
}
async function preflightNewsletterCopy(opts) {
  var _a, _b, _c, _d, _e, _f;
  const registry = newsletterPreflightRegistry();
  const records = [];
  const problems = [];
  const steps = [];
  let changed = false;
  for (const step of opts.steps) {
    if (step.isActive === false) {
      steps.push(step);
      continue;
    }
    const id = `${opts.campaignId}:${step.stepIndex}`;
    const title = `${opts.campaignName || opts.campaignId} step ${step.stepIndex + 1}`;
    const draftBody = step.body;
    const probe = async (d) => __spreadProps(__spreadValues({}, await probeWritingLinks(d, { fetch: opts.fetch })), {
      images: await probeWritingImages(d, { fetch: opts.fetch }).catch(() => ({}))
    });
    const facts = opts.fetch ? await probe({ body: draftBody, html: step.bodyHtml || void 0 }).catch(() => void 0) : void 0;
    const hooks = __spreadValues(__spreadValues({}, ((_a = opts.hooks) == null ? void 0 : _a.rewrite) ? { rewrite: opts.hooks.rewrite } : {}), opts.fetch ? { facts: (d) => probe(d) } : {});
    const out = await preflightNow({
      itemId: id,
      input: { stage: "approve", draft: { id, title, subject: step.subject, body: draftBody, html: step.bodyHtml || void 0, fromName: opts.fromName || "Newsletter" }, compliance: { requireFooter: false }, brand: opts.brand, facts },
      registry,
      target: NEWSLETTER_PREFLIGHT_TARGET,
      apply: (i, d, f, n) => applyWritingDirectives(i, d, f, hooks, n),
      fingerprint: (i) => writingPreflightFingerprint(i.draft),
      stage: "approve",
      now: opts.now,
      cause: newsletterCauseContext(id, opts.cause),
      previous: (_c = (_b = opts.previous) == null ? void 0 : _b.call(opts, step.stepIndex)) != null ? _c : null
    });
    const record = out.record;
    records.push({ stepIndex: step.stepIndex, record });
    const next = out.input.draft.subject !== step.subject || out.input.draft.body !== step.body || ((_d = out.input.draft.html) != null ? _d : null) !== ((_e = step.bodyHtml) != null ? _e : null) ? __spreadValues(__spreadProps(__spreadValues({}, step), { subject: out.input.draft.subject, body: out.input.draft.body }), step.bodyHtml != null ? { bodyHtml: (_f = out.input.draft.html) != null ? _f : step.bodyHtml } : {}) : step;
    if (next !== step) changed = true;
    steps.push(next);
    if (record.status === "needs_review") {
      for (const r of record.review) problems.push(`Step ${step.stepIndex + 1}: ${r.whyFailed} How to pass: ${r.whatItTakes.criteria}`);
      if (opts.announceFailures !== false) await announcePreflight(opts.notify, { id, title }, { event: "failed", record });
    }
  }
  return { ok: problems.length === 0, steps, changed, records, problems };
}
var NEWSLETTER_WRITER_DESK = "newsletter";
function newsletterCopyItemId(campaignId, stepIndex) {
  return `newsletter:${campaignId}:${stepIndex}`;
}
function parseNewsletterCopyItemId(id) {
  const m = /^newsletter:(.+):(\d+)$/.exec(String(id || ""));
  return m ? { campaignId: m[1], stepIndex: Number(m[2]) } : null;
}
async function queueNewsletterWriterJobs(db, opts) {
  const out = [];
  for (const r of opts.result.records) {
    if (r.record.status !== "needs_review") continue;
    const step = opts.result.steps.find((s) => s.stepIndex === r.stepIndex);
    if (!step) continue;
    const id = newsletterCopyItemId(opts.campaignId, r.stepIndex);
    const title = `${opts.campaignName || opts.campaignId} step ${r.stepIndex + 1}`;
    out.push(
      await queueWritingJob(
        db,
        { id, desk: NEWSLETTER_WRITER_DESK, title, draft: __spreadProps(__spreadValues({ id, title, subject: step.subject, body: step.body }, step.bodyHtml ? { html: step.bodyHtml } : {}), { fromName: opts.fromName || "Newsletter" }) },
        { reason: "save-active", now: opts.now }
      )
    );
  }
  return out;
}
function applyNewsletterWriterCopy(steps, id, draft, origin) {
  const at = parseNewsletterCopyItemId(id);
  const step = at ? steps.find((s) => s.stepIndex === at.stepIndex) : void 0;
  if (!at || !step || writingOrigin({ subject: step.subject, body: step.body, html: step.bodyHtml || void 0 }) !== origin) return null;
  return steps.map((s) => s.stepIndex === at.stepIndex ? __spreadProps(__spreadValues({}, s), { subject: draft.subject, body: draft.body, bodyHtml: null }) : s);
}
var DRIP_REWRITE_SYSTEM_PROMPT = [
  "You rewrite one opt-in drip email for a brand Staff editor to review before send.",
  'Return JSON only: { "emails": [ { "waitDays": number, "subject": string, "body": string, "role": string } ] } with exactly one email.',
  "Plain text body only. Short paragraphs. Keep the same purpose, call to action and merge tags as the seed."
].join(" ");
function buildDripRewriteMessages(input) {
  return {
    system: [DRIP_REWRITE_SYSTEM_PROMPT, ...input.fixLines].join(" "),
    user: JSON.stringify({ brand: { brandName: input.brandName, voiceDonts: (input.voiceDonts || []).slice(0, 6) }, seed: input.seed }, null, 2)
  };
}
function dripWriterRewrite(opts) {
  return async (req) => {
    var _a, _b, _c, _d;
    const key = opts.openaiKey.trim();
    if (!key) return null;
    const { parseDripCopyJson: parseDripCopyJson2 } = await import("./drip-copy-GHGDCB4Y.js");
    const { system, user } = buildDripRewriteMessages({ brandName: opts.brandName, voiceDonts: opts.voiceDonts, seed: { subject: req.draft.subject, body: req.draft.body }, fixLines: writingRewriteLines(req) });
    const res = await (opts.fetch || fetch)("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: opts.model || "gpt-4o-mini",
        temperature: req.mode === "regenerate" ? 0.8 : 0.4,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user }
        ]
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    const email = (_d = parseDripCopyJson2(((_c = (_b = (_a = data.choices) == null ? void 0 : _a[0]) == null ? void 0 : _b.message) == null ? void 0 : _c.content) || "")) == null ? void 0 : _d[0];
    return email ? { subject: email.subject, body: email.body } : null;
  };
}
function writerAutoApprovedNote(retries) {
  return `Auto-approved after preflight passed (writer retry ${Math.max(0, Math.floor(Number(retries) || 0))})`;
}
function parseJsonValue(v) {
  if (typeof v !== "string") return v != null ? v : null;
  try {
    return JSON.parse(v);
  } catch (e) {
    return null;
  }
}
async function readWriterHistory(db, id) {
  var _a;
  const r = await db.query(`select id, desk, title, origin, draft, job, record from ${WRITING_JOBS_TABLE} where id = $1`, [id]);
  const rec = parseJsonValue((_a = r.rows[0]) == null ? void 0 : _a.record);
  return Array.isArray(rec == null ? void 0 : rec.history) ? rec.history : [];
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
    JSON.stringify(__spreadProps(__spreadValues({}, rec), { history: [...history, entry] }))
  ]);
}
async function checkNewsletterAutoActivate(opts) {
  if (opts.status !== "draft") return { ok: false, why: "The drip is not a draft." };
  const steps = opts.steps || [];
  if (!steps.length) return { ok: false, why: "No steps." };
  if (steps.some((s) => !String(s.subject || "").trim() || !String(s.body || "").trim())) return { ok: false, why: "A step has no subject or body." };
  const pf = await preflightNewsletterCopy({ campaignId: opts.campaignId, campaignName: opts.campaignName, steps, brand: opts.brand, fetch: opts.fetch, announceFailures: false, now: opts.now });
  if (!pf.ok) return { ok: false, why: `Still red: ${pf.problems.join(" ")}`.slice(0, 500) };
  if (pf.changed) return { ok: false, why: "Copy still needs a repair; a person saves it as active." };
  return { ok: true };
}
async function runNewsletterWriterJobs(db, ids, opts) {
  var _a, _b, _c, _d, _e;
  const wrote = /* @__PURE__ */ new Set();
  const results = await runWritingJobs(db, ids, {
    registry: newsletterPreflightRegistry(),
    target: NEWSLETTER_PREFLIGHT_TARGET,
    rewrite: opts.rewrite,
    brand: opts.brand,
    fetch: opts.fetch,
    notify: opts.notify ? (id) => {
      const at = parseNewsletterCopyItemId(id);
      return at ? opts.notify(__spreadProps(__spreadValues({}, at), { id })) : void 0;
    } : void 0,
    writeBack: async (id, draft, origin) => {
      const ok = await opts.writeBack(id, draft, origin);
      if (ok) wrote.add(id);
      return ok;
    },
    budgetMs: opts.budgetMs,
    now: opts.now,
    cause: {
      desk: "Newsletter",
      brand: (_a = opts.cause) == null ? void 0 : _a.brand,
      workspace: (_b = opts.cause) == null ? void 0 : _b.workspace,
      generator: ((_c = opts.cause) == null ? void 0 : _c.generator) !== void 0 ? opts.cause.generator : newsletterCopyGenerator()
    }
  });
  if (!opts.approve) return results;
  for (const [i, r] of results.entries()) {
    const at = parseNewsletterCopyItemId(r.id);
    if (r.status !== "passed" || !wrote.has(r.id) || !at) continue;
    try {
      const note = writerAutoApprovedNote(r.retries);
      if (!await opts.approve(__spreadProps(__spreadValues({}, at), { id: r.id, retries: r.retries, note }))) continue;
      await appendWriterHistory(db, r.id, { at: ((_e = (_d = opts.now) == null ? void 0 : _d.call(opts)) != null ? _e : /* @__PURE__ */ new Date()).toISOString(), event: "auto-approved", note, retries: r.retries }).catch(
        (err) => console.error("[newsletter-writer] history write failed", r.id, err instanceof Error ? err.message.slice(0, 200) : err)
      );
      results[i] = __spreadProps(__spreadValues({}, r), { autoApproved: true, note: `${note}.` });
    } catch (err) {
      console.error("[newsletter-writer] auto-approve failed", r.id, err instanceof Error ? err.message.slice(0, 200) : err);
    }
  }
  return results;
}
async function sweepNewsletterWriterJobs(db, opts) {
  const ids = await waitingWritingJobs(db, NEWSLETTER_WRITER_DESK);
  return { waiting: ids.length, results: await runNewsletterWriterJobs(db, ids, opts) };
}

// src/drip-health.ts
var STUCK_OVERDUE_MS = 48 * 60 * 6e4;
var FROZEN_WINDOW_MS = 7 * 24 * 60 * 6e4;
function assessDripHealth(input) {
  var _a;
  const now = (_a = input.now) != null ? _a : /* @__PURE__ */ new Date();
  const nowMs = now.getTime();
  let stuckEnrollments = 0;
  let frozenSteps = 0;
  let lastSentAt = null;
  const alerts = [];
  for (const e of input.enrollments) {
    if (e.status !== "active") continue;
    const nextAtMs = Date.parse(e.nextAt);
    if (!isNaN(nextAtMs) && nowMs - nextAtMs > STUCK_OVERDUE_MS) {
      stuckEnrollments++;
    }
    if (e.lastSentAt !== null) {
      const lastMs = Date.parse(e.lastSentAt);
      if (!isNaN(lastMs) && nowMs - lastMs > FROZEN_WINDOW_MS) {
        frozenSteps++;
      }
      if (lastSentAt === null || Date.parse(e.lastSentAt) > Date.parse(lastSentAt)) {
        lastSentAt = e.lastSentAt;
      }
    }
  }
  if (stuckEnrollments > 0) {
    alerts.push(
      `${stuckEnrollments} active enrollment${stuckEnrollments === 1 ? "" : "s"} overdue by more than 48h`
    );
  }
  if (frozenSteps > 0) {
    alerts.push(
      `${frozenSteps} active enrollment${frozenSteps === 1 ? "" : "s"} with step unchanged for more than 7 days`
    );
  }
  return {
    ok: stuckEnrollments === 0 && frozenSteps === 0,
    stuckEnrollments,
    frozenSteps,
    lastSentAt,
    alerts
  };
}

// src/internal-email.ts
var INTERNAL_NURTURE_DOMAINS = [
  "auraflux.co",
  "businessrocket.ai",
  "onpavilion.com",
  "hskrg.com",
  "robertcgregory.com"
];
function isInternalNurtureEmail(raw) {
  const email = String(raw || "").trim().toLowerCase();
  const at = email.lastIndexOf("@");
  if (at <= 0 || at === email.length - 1) return false;
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  if (!local || !domain || domain.includes(" ") || !domain.includes(".")) return false;
  return INTERNAL_NURTURE_DOMAINS.some((d) => domain === d || domain.endsWith(`.${d}`));
}
export {
  BOARD_ALERT_SOURCE_LABEL,
  CRON_UNSUBSCRIBE_GRACE_UNTIL,
  DRIP_COPY_ROLES,
  DRIP_COPY_SYSTEM_PROMPT,
  INTERNAL_NURTURE_DOMAINS,
  MERGE_TAG_OPTIONS,
  NEWSLETTER_PACKAGE_VERSION,
  NEWSLETTER_PREFLIGHT_TARGET,
  NEWSLETTER_WRITER_DESK,
  WRITING_JOBS_SQL,
  announcePreflight,
  applyMergeTags,
  applyNewsletterWriterCopy,
  assessDripHealth,
  boardAlertSinkInput,
  buildClickTrackUrl,
  buildDripCopyMessages,
  buildDripCopyUserPrompt,
  buildDripRewriteMessages,
  buildOpenTrackUrl,
  buildSubscriberDripProgress,
  checkNewsletterAutoActivate,
  complianceFooter,
  cronUnsubscribeGraceOpen,
  defaultDripCopyPlan,
  demoBlocksNewsletterDraft,
  dripBrandFromKit,
  dripCopyPlanForProduct,
  dripEmailId,
  dripSeedStubs,
  dripWriterRewrite,
  emptyStepStats,
  enrichLinkClicks,
  enrollmentStatus,
  fileBoardAlert,
  finalizeStepStats,
  formatNextAction,
  formatStepLabel,
  gateNewsletterSend,
  generateDripCopy,
  httpUrlOrNull,
  isInternalNurtureEmail,
  isTestAlertWorkspace,
  listUnsubscribeHeaders,
  mapCsvRows,
  memoryWritingJobsDb,
  newsletterBrandRules,
  newsletterCapAllows,
  newsletterCauseContext,
  newsletterCopyGenerator,
  newsletterCopyItemId,
  newsletterOpenUsageLine,
  newsletterPreflightRegistry,
  newsletterUsageLine,
  normalizeAlertSlug,
  parseCsv,
  parseDripCopyJson,
  parseDripEmailId,
  parseNewsletterCopyItemId,
  preflightNewsletterCopy,
  publicFormMaySubscribe,
  queueNewsletterWriterJobs,
  rate,
  readWriterHistory,
  readWritingJob,
  reportNewsletterStaffAlert,
  resendEventIsBounce,
  resendEventIsComplaint,
  resendEventIsDeliveryDelay,
  resolveClickRedirect,
  runNewsletterWriterJobs,
  serializeCsv,
  setBoardAlertSink,
  shortDripCopyPlan,
  signTrackToken,
  signUnsubscribeToken,
  stableAlertFingerprint,
  sweepNewsletterWriterJobs,
  transparentGifBytes,
  unsubscribeVerifySecrets,
  verifyResendWebhook,
  verifyTrackToken,
  verifyUnsubscribeToken,
  wrapTrackedHtml,
  writerAutoApprovedNote,
  writingJobsReady
};
