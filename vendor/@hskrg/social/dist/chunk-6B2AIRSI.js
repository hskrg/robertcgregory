import {
  SOCIAL_APP_REGISTRY,
  SocialPublishError,
  expectProvider,
  formatEt,
  requestJson,
  resolveSocialContext,
  socialAccountUsability,
  socialNetworkLabel
} from "./chunk-7CYA2744.js";
import {
  publishBlockText,
  socialPublishGateVerified
} from "./chunk-N5UNTLPO.js";
import {
  SOCIAL_PUBLISH_PAUSED_LOG,
  socialPublishPauseGate
} from "./chunk-GBYBNFYZ.js";
import {
  nextFreeDay,
  republishNoDuplicateRefusal
} from "./chunk-CUFZ3ODB.js";
import {
  gbpHashtagMessage,
  gbpSendText,
  isGbpChannel
} from "./chunk-H4H2ET7G.js";
import {
  brandDisplayName
} from "./chunk-VWYTJOEE.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// ../board-notify/dist/index.js
import { createHash } from "crypto";
var TEST_BRAND = /^(hskrg-test|qa-|qa_|demo|test-|post_qa_revoke_)/i;
function slug(v) {
  return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function oneLine(v, max) {
  return String(v || "").replace(/[\r\n]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, max);
}
function preflightRollMarker(brand, day, desk = "Social") {
  const d = slug(desk);
  return !d || d === "social" ? `<!-- preflight-day-roll:${slug(brand)}:${day} -->` : `<!-- preflight-day-roll:${slug(brand)}:${d}:${day} -->`;
}
function preflightRollSeenMarker(desk, itemId) {
  return `<!-- preflight-roll-seen:${alertKey(`${slug(desk)}:${itemId}`)} -->`;
}
function preflightRollTitle(e, day) {
  return oneLine(`[Preflight] ${e.brandLabel || e.brand} ${e.desk || "Social"} ${day}`, 180);
}
function preflightCardLabels(e) {
  return ["preflight", `brand:${slug(e.brand)}`, `desk:${slug(e.desk)}`, "owner:claude"];
}
function redact(text2, apiKey) {
  const out = String(text2 || "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|token)=([^&\s]+)/gi, "$1=[redacted]");
  return apiKey ? out.split(apiKey).join("[redacted]") : out;
}
function stripMd(v) {
  return v.replace(/\*\*|__|`/g, "").replace(/^#+\s*/, "");
}
function preflightOneLineReason(body) {
  const text2 = String(body || "");
  const why = text2.match(/Why it failed:\**\s*(.+)/i);
  if (why) return oneLine(stripMd(why[1]), 240);
  const first = text2.split(/\r?\n/).map((l) => l.trim()).find(Boolean) || "";
  return oneLine(stripMd(first), 240);
}
function channelOf(e) {
  if (e.channel) return oneLine(e.channel, 40);
  const m = String(e.body || "").match(/^Target: [^\n]*? on ([^\s.]+)\./m);
  return m ? m[1] : "";
}
function preflightBoardClient(cfg) {
  const headers = { Authorization: `Bearer ${cfg.apiKey}`, "x-org-id": cfg.org, "Content-Type": "application/json" };
  const send = (method, path, body) => (assertNoRealBoardInTests(cfg.fetchImpl), cfg.fetchImpl)(`${cfg.baseUrl}${path}`, { method, headers, body: body === void 0 ? void 0 : JSON.stringify(body) });
  const call = async (method, path, body) => {
    const res = await send(method, path, body);
    if (!res.ok) throw new Error(`board ${method} ${path.split("?")[0]} -> ${res.status}`);
    return res.json().catch(() => ({}));
  };
  return {
    async search(text2, opts) {
      const q = encodeURIComponent(text2.replace(/<!-- | -->/g, ""));
      const data = await call("GET", `/api/issues?includeDone=${(opts == null ? void 0 : opts.includeDone) ? "true" : "false"}&q=${q}`);
      const issues = Array.isArray(data == null ? void 0 : data.issues) ? data.issues : [];
      const out = [];
      for (const i of issues) {
        if (String(i.description || "").includes(text2)) {
          out.push(i);
          continue;
        }
        const full = await call("GET", `/api/issues/${encodeURIComponent(i.id)}`);
        if ((full == null ? void 0 : full.issue) && String(full.issue.description || "").includes(text2)) out.push(full.issue);
      }
      return out;
    },
    async get(idOrKey) {
      var _a;
      const res = await send("GET", `/api/issues/${encodeURIComponent(idOrKey)}`);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`board GET /api/issues/{id} -> ${res.status}`);
      const data = await res.json().catch(() => ({}));
      return ((_a = data == null ? void 0 : data.issue) == null ? void 0 : _a.id) ? data.issue : null;
    },
    async create(card) {
      var _a;
      const made = await call("POST", "/api/issues", __spreadProps(__spreadValues({}, card), { status: "new" }));
      if (!((_a = made == null ? void 0 : made.issue) == null ? void 0 : _a.id)) throw new Error("board create returned no id");
      return { id: made.issue.id };
    },
    async update(id, patch) {
      await call("PATCH", `/api/issues/${encodeURIComponent(id)}`, patch);
    },
    async comment(id, body) {
      await call("POST", `/api/issues/${encodeURIComponent(id)}/comments`, { body });
    }
  };
}
var DEFAULT_PREFLIGHT_PARENT_ISSUE = "PLAT-880";
function preflightParentRef(config = {}) {
  var _a, _b;
  return String((_a = config.parentIssue) != null ? _a : "").trim() || String((_b = process.env.PREFLIGHT_PARENT_ISSUE) != null ? _b : "").trim() || DEFAULT_PREFLIGHT_PARENT_ISSUE;
}
var parentCache = /* @__PURE__ */ new Map();
async function resolveParent(client, ref, cacheKey, log) {
  var _a, _b;
  if (parentCache.has(cacheKey)) return (_a = parentCache.get(cacheKey)) != null ? _a : null;
  let id;
  try {
    id = ((_b = await client.get(ref)) == null ? void 0 : _b.id) || null;
  } catch (e) {
    log(`[preflight] parent ${ref} lookup failed; filing this card without a parent`);
    return null;
  }
  parentCache.set(cacheKey, id);
  if (!id) log(`[preflight] parent ${ref} does not resolve on the board; filing preflight cards without a parent`);
  return id;
}
function failureLine(e, stamp, apiKey) {
  const channel = channelOf(e);
  const reason = redact(preflightOneLineReason(e.body), apiKey) || "(no reason given)";
  return [
    `Failed preflight (${stamp}): post ${oneLine(e.itemId, 80)}${channel ? ` on ${channel}` : ""}`,
    `checks ${e.checkIds.join(", ") || "(none)"}`,
    reason,
    `Staff: ${e.itemUrl || "(no link)"}`
  ].join(" | ");
}
function eventLine(e, stamp, apiKey) {
  const who = oneLine(e.by || "unknown", 120);
  const why = oneLine(redact(e.reason || "", apiKey), 1e3);
  const item = `post ${oneLine(e.itemId, 80)}${e.itemUrl ? ` (Staff: ${e.itemUrl})` : ""}`;
  return e.event === "overridden" ? `Overridden by ${who} (${stamp}): ${item}. Reason: ${why || "(none given)"}` : `Passed preflight (${stamp}): ${item}${e.by ? `, by ${who}` : ""}${why ? `. ${why}` : "."}`;
}
function preflightFalsePositiveMarker(brand, qaCode) {
  return `<!-- preflight-false-positive:${slug(brand)}:${slug(qaCode)} -->`;
}
function preflightFalsePositiveSeenMarker(itemId, versionHash) {
  return `<!-- preflight-fp-seen:${alertKey(`${itemId}:${versionHash}`)} -->`;
}
var PREFLIGHT_FALSE_POSITIVE_LABEL = "preflight-false-positive";
async function fileFalsePositive(e, client, ctx) {
  var _a;
  const fp = e.falsePositive;
  const label = e.brandLabel || e.brand;
  const marker = preflightFalsePositiveMarker(e.brand, fp.qaCode);
  const seen = preflightFalsePositiveSeenMarker(e.itemId, fp.versionHash);
  const line = [
    `Gemini failed ${fp.qaCode} (${ctx.stamp}): post ${oneLine(e.itemId, 80)} version ${oneLine(fp.versionHash, 12)}`,
    redact(preflightOneLineReason(e.reason || e.body), ctx.apiKey) || "(no reason given)",
    `preflight passed: ${oneLine(fp.preflightPassed.join(", "), 600) || "(none listed)"}`,
    `Staff: ${e.itemUrl || "(no link)"}`
  ].join(" | ");
  const card = (await client.search(marker)).find((c) => c.status !== "done");
  if (card) {
    let description = String(card.description || "");
    if (!description.includes(marker)) description = String(((_a = await client.get(card.id)) == null ? void 0 : _a.description) || "");
    if (description.includes(seen)) return { status: "duplicate", cardId: card.id };
    await client.update(card.id, { description: description.includes(marker) ? description.replace(marker, `${seen}
${marker}`) : `${description}

${seen}
${marker}` });
    await client.comment(card.id, line);
    return { status: "commented", cardId: card.id };
  }
  const made = await client.create({
    title: oneLine(`Preflight false positive: ${fp.qaCode} on ${label} ${e.desk || "Social"}`, 200),
    description: [
      `Gemini final QA failed **${fp.qaCode}** on ${label} posts that passed preflight 100%. Gemini only sees all-green items, so preflight missed something: find the missing or weak check (or the generator) and fix it in the system, not the item. Each post and version is one comment below.`,
      "",
      redact(e.body, ctx.apiKey).slice(0, 2e3),
      "",
      seen,
      marker
    ].join("\n"),
    labels: [...preflightCardLabels({ brand: e.brand, desk: e.desk || "Social" }), PREFLIGHT_FALSE_POSITIVE_LABEL, `qa:${slug(fp.qaCode)}`]
  });
  const parentId = await ctx.parent();
  if (parentId) await client.update(made.id, { parentIssueId: parentId }).catch(() => ctx.log(`[preflight] could not set the parent on the ${label} false-positive card`));
  await client.comment(made.id, line);
  return { status: "created", cardId: made.id };
}
var PREFLIGHT_GLOBAL_FIX_LABEL = "global-fix";
function preflightGlobalFixMarker(brand, checkId) {
  return `<!-- preflight-global-fix:${slug(brand)}:${slug(checkId)} -->`;
}
async function preflightGlobalFixCardDone(marker, opts = {}) {
  var _a, _b;
  const config = opts.config || {};
  const apiKey = ((_b = (_a = config.apiKey) != null ? _a : process.env.HSKRG_AGENT_API_KEY) != null ? _b : "").trim();
  if (!opts.client && !apiKey) return null;
  const client = opts.client || preflightBoardClient({ apiKey, baseUrl: (config.baseUrl || process.env.HSKRG_WORK_URL || "https://hskrg-work.vercel.app").replace(/\/$/, ""), org: config.org || "hskrg", fetchImpl: config.fetchImpl || fetch });
  const cards = await client.search(marker, { includeDone: true }).catch(() => null);
  if (!(cards == null ? void 0 : cards.length) || cards.some((c) => c.status !== "done")) return null;
  return { doneCardIds: cards.map((c) => String(c.id)) };
}
async function fileGlobalFix(e, checkId, client, ctx) {
  var _a, _b;
  const label = e.brandLabel || e.brand;
  const marker = preflightGlobalFixMarker(e.brand, checkId);
  const seen = `<!-- preflight-gf-seen:${alertKey(`${e.itemId}:${((_a = e.globalFix) == null ? void 0 : _a.fingerprint) || ""}`)} -->`;
  const line = [
    `Automatic fixes used for ${checkId} (${ctx.stamp}): post ${oneLine(e.itemId, 80)}`,
    redact(preflightOneLineReason(e.body), ctx.apiKey) || "(no reason given)",
    `Staff: ${e.itemUrl || "(no link)"}`
  ].join(" | ");
  const card = (await client.search(marker)).find((c) => c.status !== "done");
  if (card) {
    let description = String(card.description || "");
    if (!description.includes(marker)) description = String(((_b = await client.get(card.id)) == null ? void 0 : _b.description) || "");
    if (description.includes(seen)) return { status: "duplicate", cardId: card.id };
    await client.update(card.id, { description: description.includes(marker) ? description.replace(marker, `${seen}
${marker}`) : `${description}

${seen}
${marker}` });
    await client.comment(card.id, line);
    return { status: "commented", cardId: card.id };
  }
  const made = await client.create({
    title: oneLine(`System fix needed: ${checkId} on ${label} ${e.desk || "Social"}`, 200),
    description: [
      `${label} items failed **${checkId}** after their automatic fixes. Nothing waits on a person and nothing is passed by hand: fix the generator or the check (global fix), ship it, and the items rerun through the pipeline. Each item is one comment below.`,
      "",
      seen,
      marker
    ].join("\n"),
    labels: [...preflightCardLabels({ brand: e.brand, desk: e.desk || "Social" }), PREFLIGHT_GLOBAL_FIX_LABEL, `check:${slug(checkId)}`]
  });
  const parentId = await ctx.parent();
  if (parentId) await client.update(made.id, { parentIssueId: parentId }).catch(() => ctx.log(`[preflight] could not set the parent on the ${label} system-fix card`));
  await client.comment(made.id, line);
  return { status: "created", cardId: made.id };
}
async function filePreflightCard(e, opts = {}) {
  var _a, _b, _c, _d, _e;
  const config = opts.config || {};
  const apiKey = ((_b = (_a = config.apiKey) != null ? _a : process.env.HSKRG_AGENT_API_KEY) != null ? _b : "").trim();
  if (TEST_BRAND.test(e.brand)) return { status: "skipped", reason: "test-brand" };
  if (!opts.client && !apiKey) return { status: "skipped", reason: "no-key" };
  const baseUrl = (config.baseUrl || process.env.HSKRG_WORK_URL || "https://hskrg-work.vercel.app").replace(/\/$/, "");
  const org = config.org || "hskrg";
  const client = opts.client || preflightBoardClient({ apiKey, baseUrl, org, fetchImpl: config.fetchImpl || fetch });
  const log = opts.log || ((m) => console.warn(m));
  const now = (_c = opts.now) != null ? _c : /* @__PURE__ */ new Date();
  const day = now.toISOString().slice(0, 10);
  const stamp = `${now.toISOString().slice(11, 16)} UTC`;
  const desk = e.desk || "Social";
  const label = e.brandLabel || e.brand;
  try {
    if (e.falsePositive && e.event === "failed") {
      const parentRef2 = preflightParentRef(config);
      return await fileFalsePositive(e, client, { apiKey, stamp, log, parent: () => resolveParent(client, parentRef2, `${baseUrl}|${org}|${parentRef2}`, log) });
    }
    if (((_d = e.globalFix) == null ? void 0 : _d.checkIds.length) && e.event === "failed") {
      const parentRef2 = preflightParentRef(config);
      for (const checkId of e.globalFix.checkIds) await fileGlobalFix(e, checkId, client, { apiKey, stamp, log, parent: () => resolveParent(client, parentRef2, `${baseUrl}|${org}|${parentRef2}`, log) });
    }
    const marker = preflightRollMarker(e.brand, day, desk);
    const seen = preflightRollSeenMarker(desk, e.itemId);
    const card = (await client.search(marker)).find((c) => c.status !== "done");
    if (card) {
      if (e.event !== "failed") {
        await client.comment(card.id, eventLine(e, stamp, apiKey));
        return { status: "commented", cardId: card.id };
      }
      let description = String(card.description || "");
      if (!description.includes(marker)) description = String(((_e = await client.get(card.id)) == null ? void 0 : _e.description) || "");
      if (description.includes(seen)) return { status: "duplicate", cardId: card.id };
      const next = description.includes(marker) ? description.replace(marker, `${seen}
${marker}`) : `${description}

${seen}
${marker}`;
      await client.update(card.id, { description: next });
      await client.comment(card.id, failureLine(e, stamp, apiKey));
      return { status: "commented", cardId: card.id };
    }
    if (e.event !== "failed") return { status: "skipped", reason: "no-card" };
    const made = await client.create({
      title: preflightRollTitle({ brand: e.brand, brandLabel: e.brandLabel, desk }, day),
      description: [
        `Preflight failures for ${label} ${desk} on ${day} (UTC). One rolling card for the day: each item that fails preflight after its 3 retries is one comment below (post id, channel, check ids, reason, Staff link). Passes and owner overrides are comments too. Open the Staff link for the full review and what it takes to pass.`,
        "",
        seen,
        marker
      ].join("\n"),
      labels: preflightCardLabels({ brand: e.brand, desk })
    });
    const parentRef = preflightParentRef(config);
    const parentId = await resolveParent(client, parentRef, `${baseUrl}|${org}|${parentRef}`, log);
    if (parentId) {
      try {
        await client.update(made.id, { parentIssueId: parentId });
      } catch (e2) {
        log(`[preflight] could not set parent ${parentRef} on the ${label} ${day} preflight card`);
      }
    }
    await client.comment(made.id, failureLine(e, stamp, apiKey));
    return { status: "created", cardId: made.id };
  } catch (err) {
    return { status: "failed", error: redact(err instanceof Error ? err.message : "board call failed", apiKey).slice(0, 200) };
  }
}
function createPreflightCardFiler(config = {}) {
  return (e) => filePreflightCard(e, { config });
}
var DEFAULTS = { minIntervalMs: 5 * 6e4, repeatNoteEveryMs: 24 * 36e5, maxNoteLines: 40 };
var TEST_BRAND2 = /^(hskrg-test|qa-|qa_|demo|test-|post_qa_revoke_)/i;
var lastSync = /* @__PURE__ */ new Map();
function alertKey(id) {
  const raw = String(id || "").trim().toLowerCase();
  const plain = raw.replace(/[^a-z0-9:._-]/g, "-").replace(/-{2,}/g, "-");
  if (plain && plain.length <= 80 && plain === raw) return plain;
  return `h:${createHash("sha256").update(raw).digest("hex").slice(0, 20)}`;
}
function brandCardMarker(brand) {
  return `<!-- staff-notifications:${alertKey(brand)} -->`;
}
function brandCardTitle(brandLabel) {
  return `Notifications: ${brandLabel}`;
}
var LINE_RE = /^- \[( |x)\] (.*) <!-- alert:([^ ]+) first=(\S+) last=(\S+) noted=(\S+) -->$/;
function clean(text2, max = 200) {
  return String(text2 || "").replace(/[\r\n|<>`]+/g, " ").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token)=([^&\s]+)/gi, "$1=[redacted]").replace(/\s{2,}/g, " ").trim().slice(0, max);
}
function formatLine(l) {
  const day = (iso2) => iso2 ? iso2.slice(0, 16).replace("T", " ") : "-";
  const parts = [
    l.severity,
    l.desk,
    l.title,
    `first seen ${day(l.firstSeen)}`,
    `last seen ${day(l.lastSeen)}`,
    l.href ? `[Staff](${l.href})` : "Staff: -"
  ];
  if (l.checked && l.closedNote) parts.push(l.closedNote);
  return `- [${l.checked ? "x" : " "}] ${parts.join(" | ")} <!-- alert:${l.key} first=${l.firstSeen || "-"} last=${l.lastSeen || "-"} noted=${l.noted || "-"} -->`;
}
function parseCard(description) {
  const out = [];
  for (const raw of String(description || "").split("\n")) {
    const m = raw.match(LINE_RE);
    if (!m) continue;
    const parts = m[2].split(" | ");
    const v = (s) => s === "-" ? "" : s;
    const hrefPart = parts[5] || "";
    out.push({
      key: m[3],
      checked: m[1] === "x",
      severity: parts[0] || "",
      desk: parts[1] || "",
      title: parts[2] || "",
      href: hrefPart.startsWith("[Staff](") ? hrefPart.slice(8, -1) : "",
      firstSeen: v(m[4]),
      lastSeen: v(m[5]),
      noted: v(m[6]),
      closedNote: parts.slice(6).join(" | ")
    });
  }
  return out;
}
function renderCard(brand, brandLabel, lines) {
  const open = lines.filter((l) => !l.checked);
  const closed = lines.filter((l) => l.checked).slice(-100);
  return [
    `Staff notifications for ${brandLabel}, filed automatically (PLAT-525). One line per alert, deduped by alert key. Checked means resolved or muted in Staff. This card stays in Backlog; new alerts are also noted in a comment.`,
    "",
    `Open: ${open.length}`,
    "",
    ...open.map(formatLine),
    ...closed.length ? ["", "Closed (latest 100):", "", ...closed.map(formatLine)] : [],
    "",
    brandCardMarker(brand)
  ].join("\n");
}
function absolute(href, staffOrigin) {
  const h = String(href || "").trim();
  if (/^https:\/\//i.test(h)) return clean(h, 300);
  if (h.startsWith("/") && staffOrigin) return clean(`${staffOrigin.replace(/\/$/, "")}${h}`, 300);
  return clean(h, 300);
}
function planSync(opts) {
  var _a;
  const repeatMs = (_a = opts.repeatNoteEveryMs) != null ? _a : DEFAULTS.repeatNoteEveryMs;
  const byKey = new Map(opts.existing.map((l) => [l.key, __spreadValues({}, l)]));
  const notes = [];
  const counts = { added: 0, reopened: 0, resolved: 0, muted: 0, noted: 0 };
  const seen = /* @__PURE__ */ new Set();
  const label = (n) => `${clean(String(n.severity), 12)} | ${clean(n.desk || n.source, 40)} | ${clean(n.title)}`;
  for (const n of opts.open) {
    const key = alertKey(n.id);
    if (seen.has(key)) continue;
    seen.add(key);
    const href = absolute(n.href, opts.staffOrigin);
    const prev = byKey.get(key);
    if (!prev) {
      byKey.set(key, {
        key,
        checked: false,
        severity: clean(String(n.severity), 12),
        desk: clean(n.desk || n.source, 40),
        title: clean(n.title),
        href,
        firstSeen: n.firstSeen || opts.now,
        lastSeen: opts.now,
        noted: opts.now,
        closedNote: ""
      });
      notes.push(`- New: ${label(n)}${href ? ` | [Staff](${href})` : ""}`);
      counts.added++;
      continue;
    }
    const wasClosed = prev.checked;
    Object.assign(prev, { checked: false, closedNote: "", lastSeen: opts.now, severity: clean(String(n.severity), 12), title: clean(n.title), href: href || prev.href });
    if (wasClosed) {
      prev.noted = opts.now;
      notes.push(`- Back again: ${label(n)}${href ? ` | [Staff](${href})` : ""}`);
      counts.reopened++;
    } else if (!prev.noted || Date.parse(opts.now) - Date.parse(prev.noted) >= repeatMs) {
      prev.noted = opts.now;
      notes.push(`- Still open (first seen ${prev.firstSeen.slice(0, 10)}): ${label(n)}`);
      counts.noted++;
    }
  }
  if (opts.resolveMissing) {
    const mutedKeys = new Set((opts.muted || []).map((m) => alertKey(m.id)));
    for (const l of byKey.values()) {
      if (l.checked || seen.has(l.key)) continue;
      const muted = mutedKeys.has(l.key);
      l.checked = true;
      l.noted = opts.now;
      l.closedNote = `${muted ? "muted" : "resolved"} ${opts.now.slice(0, 16).replace("T", " ")}`;
      notes.push(`- ${muted ? "Muted in Staff" : "Resolved"}: ${l.severity} | ${l.desk} | ${l.title}`);
      counts[muted ? "muted" : "resolved"]++;
    }
  }
  return { lines: [...byKey.values()], notes, counts };
}
function assertNoRealBoardInTests(fetchImpl) {
  const env = typeof process !== "undefined" ? process.env : {};
  if ((env.NODE_TEST_CONTEXT || env.NODE_ENV === "test") && fetchImpl === globalThis.fetch) {
    throw new Error("board-notify: a test reached the real board API. Pass a mocked filer / client / fetchImpl.");
  }
}
function boardClient(cfg) {
  const headers = { Authorization: `Bearer ${cfg.apiKey}`, "x-org-id": cfg.org, "Content-Type": "application/json" };
  const call = async (method, path, body) => {
    assertNoRealBoardInTests(cfg.fetchImpl);
    const res = await cfg.fetchImpl(`${cfg.baseUrl}${path}`, { method, headers, body: body === void 0 ? void 0 : JSON.stringify(body) });
    if (!res.ok) throw new Error(`board ${method} ${path.split("?")[0]} -> ${res.status}`);
    return res.json().catch(() => ({}));
  };
  return {
    find: async (marker) => {
      var _a;
      const q = encodeURIComponent(marker.replace(/<!-- | -->/g, ""));
      const data = await call("GET", `/api/issues?includeDone=false&q=${q}`);
      const issues = Array.isArray(data == null ? void 0 : data.issues) ? data.issues : [];
      const hits = issues.filter((i) => i.status !== "done" && String(i.description || "").includes(marker));
      if (!hits.length) return null;
      const full = await call("GET", `/api/issues/${encodeURIComponent(hits[0].id)}`);
      return ((_a = full == null ? void 0 : full.issue) == null ? void 0 : _a.description) ? full.issue : hits[0];
    },
    create: async (title, description, labels) => (await call("POST", "/api/issues", { title, description, status: "new", labels })).issue,
    update: async (id, description) => call("PATCH", `/api/issues/${encodeURIComponent(id)}`, { description }),
    comment: async (id, body) => call("POST", `/api/issues/${encodeURIComponent(id)}/comments`, { body })
  };
}
function resolveConfig(config) {
  var _a, _b, _c, _d, _e;
  return {
    apiKey: ((_b = (_a = config.apiKey) != null ? _a : process.env.HSKRG_AGENT_API_KEY) != null ? _b : "").trim(),
    baseUrl: (config.baseUrl || process.env.HSKRG_WORK_URL || "https://hskrg-work.vercel.app").replace(/\/$/, ""),
    org: config.org || "hskrg",
    fetchImpl: config.fetchImpl || fetch,
    minIntervalMs: (_c = config.minIntervalMs) != null ? _c : DEFAULTS.minIntervalMs,
    repeatNoteEveryMs: (_d = config.repeatNoteEveryMs) != null ? _d : DEFAULTS.repeatNoteEveryMs,
    maxNoteLines: (_e = config.maxNoteLines) != null ? _e : DEFAULTS.maxNoteLines
  };
}
function safeError(err, apiKey) {
  const msg = err instanceof Error ? err.message : "board sync failed";
  return (apiKey ? msg.split(apiKey).join("[redacted]") : msg).slice(0, 200);
}
async function syncCore(opts) {
  var _a;
  const cfg = resolveConfig(opts.config);
  if (TEST_BRAND2.test(opts.brand)) return { status: "skipped", reason: "test-brand" };
  if (!cfg.apiKey) return { status: "skipped", reason: "no-key" };
  const nowMs = ((_a = opts.now) != null ? _a : /* @__PURE__ */ new Date()).getTime();
  const prev = lastSync.get(opts.rateKey);
  if (prev !== void 0 && nowMs - prev < cfg.minIntervalMs) return { status: "skipped", reason: "rate-limited" };
  lastSync.set(opts.rateKey, nowMs);
  const now = new Date(nowMs).toISOString();
  try {
    const board = boardClient(cfg);
    const marker = brandCardMarker(opts.brand);
    let card = await board.find(marker);
    const plan = planSync({
      existing: card ? parseCard(card.description || "") : [],
      open: opts.open,
      muted: opts.muted,
      resolveMissing: opts.resolveMissing,
      now,
      staffOrigin: opts.staffOrigin,
      repeatNoteEveryMs: cfg.repeatNoteEveryMs
    });
    if (!card && !plan.notes.length) return { status: "skipped", reason: "no-change" };
    const description = renderCard(opts.brand, opts.brandLabel, plan.lines);
    let created = false;
    if (!card) {
      const made = await board.create(brandCardTitle(opts.brandLabel), description, ["notifications", `brand:${alertKey(opts.brand)}`]);
      if (!(made == null ? void 0 : made.id)) throw new Error("board create returned no id");
      card = made;
      created = true;
    } else if (description !== card.description) {
      await board.update(card.id, description);
    }
    if (plan.notes.length) {
      const shown = plan.notes.slice(0, cfg.maxNoteLines);
      const more = plan.notes.length - shown.length;
      await board.comment(
        card.id,
        [`Staff notifications update (${now.slice(0, 16).replace("T", " ")} UTC):`, "", ...shown, ...more > 0 ? [`- ...and ${more} more (see the checklist above).`] : []].join("\n")
      );
    }
    return __spreadValues({ status: "synced", cardId: card.id, created }, plan.counts);
  } catch (err) {
    if (prev === void 0) lastSync.delete(opts.rateKey);
    else lastSync.set(opts.rateKey, prev);
    return { status: "failed", error: safeError(err, cfg.apiKey) };
  }
}
function createBoardAlertSink(config = {}) {
  return (alert, now) => syncCore({
    brand: alert.brand,
    brandLabel: alert.brandLabel || alert.brand,
    open: [alert],
    resolveMissing: false,
    staffOrigin: config.staffOrigin,
    now,
    config,
    rateKey: `alert:${alert.brand}:${alertKey(alert.id)}`
  });
}
var ALERT_PATH_TEST_ID = "alert-path-selftest";
var SELFTEST_DUE_MS = 6.5 * 24 * 36e5;
async function runAlertPathSelfTest(opts) {
  var _a;
  const config = opts.config || {};
  const cfg = resolveConfig(config);
  if (TEST_BRAND2.test(opts.brand)) return { status: "skipped", detail: "test brand" };
  if (!cfg.apiKey) return { status: "failed", detail: "HSKRG_AGENT_API_KEY is not set here: this brand's Staff alerts cannot reach the board." };
  const key = alertKey(ALERT_PATH_TEST_ID);
  const nowDate = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const now = nowDate.toISOString();
  try {
    const board = boardClient(cfg);
    const marker = brandCardMarker(opts.brand);
    const before = await board.find(marker);
    const prev = before ? parseCard(before.description || "").find((l) => l.key === key) : void 0;
    if (!opts.force && (prev == null ? void 0 : prev.lastSeen) && nowDate.getTime() - Date.parse(prev.lastSeen) < SELFTEST_DUE_MS) return { status: "not-due", detail: `last self-test ${prev.lastSeen.slice(0, 16)} UTC` };
    const sink = createBoardAlertSink(__spreadProps(__spreadValues({}, config), { minIntervalMs: 0 }));
    const sent = await sink(
      { brand: opts.brand, brandLabel: opts.brandLabel, id: ALERT_PATH_TEST_ID, source: "self-test", severity: "info", title: "Alert path self-test (weekly; closes itself once the line is confirmed)", href: "" },
      nowDate
    );
    if (sent.status === "failed") return { status: "failed", detail: `the sink failed: ${sent.error}` };
    if (sent.status === "skipped") return { status: "failed", detail: `the sink skipped the test alert: ${sent.reason}` };
    const after = await board.find(marker);
    const line = after ? parseCard(after.description || "").find((l) => l.key === key) : void 0;
    if (!after || !line || line.lastSeen !== now) return { status: "failed", detail: "the test alert was sent but its line is not on the brand card" };
    const lines = parseCard(after.description || "").map((l) => l.key === key ? __spreadProps(__spreadValues({}, l), { checked: true, closedNote: `self-test confirmed ${now.slice(0, 16).replace("T", " ")}` }) : l);
    await board.update(after.id, renderCard(opts.brand, opts.brandLabel, lines));
    return { status: "ok", detail: `line confirmed on card ${after.id}` };
  } catch (err) {
    return { status: "failed", detail: safeError(err, cfg.apiKey) };
  }
}
async function checkBrandCardPresent(opts) {
  if (TEST_BRAND2.test(opts.brand)) return { ok: true, status: "skipped", detail: "test brand" };
  if (!(opts.openCount > 0)) return { ok: true, status: "no-open-alerts", detail: "no open Staff alerts" };
  const cfg = resolveConfig(opts.config || {});
  if (!cfg.apiKey) return { ok: false, status: "card-missing", detail: `${opts.openCount} open Staff alert(s) and no board key here, so no card can exist` };
  try {
    const card = await boardClient(cfg).find(brandCardMarker(opts.brand));
    return card ? { ok: true, status: "card-present", detail: `card ${card.id}` } : { ok: false, status: "card-missing", detail: `${opts.openCount} open Staff alert(s) and the board has no "${brandCardTitle(opts.brand)}" card` };
  } catch (err) {
    return { ok: false, status: "unverified", detail: safeError(err, cfg.apiKey) };
  }
}
async function runAlertPathChecks(opts) {
  const selfTest = await runAlertPathSelfTest(opts);
  const card = opts.openCount === void 0 ? null : await checkBrandCardPresent({ brand: opts.brand, openCount: opts.openCount, config: opts.config });
  return { ok: selfTest.status !== "failed" && (card ? card.ok : true), selfTest, card };
}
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

// src/adapters/meta.ts
var META_GRAPH_VERSION = "v24.0";
var GRAPH = `https://graph.facebook.com/${META_GRAPH_VERSION}`;
var META_PUBLISH_SCOPES = [
  "pages_show_list",
  "pages_read_engagement",
  "pages_manage_posts",
  "business_management",
  "read_insights",
  "instagram_basic",
  "instagram_content_publish",
  "instagram_manage_insights"
];
var META_MESSENGER_SCOPES = ["pages_messaging", "pages_manage_metadata"];
var META_INSTAGRAM_DM_SCOPES = ["instagram_manage_messages"];
var META_MESSENGER_WEBHOOK_FIELDS = ["messages", "messaging_postbacks"];
var META_INSTAGRAM_WEBHOOK_FIELDS = ["messages", "messaging_postbacks", "messaging_seen"];
var metaClassify = (status, body) => {
  const err = body == null ? void 0 : body.error;
  if (!err || typeof err !== "object") return null;
  const message = err.message || `HTTP ${status}`;
  const code = Number(err.code);
  const metaCode = Number.isFinite(code) ? code : void 0;
  if (code === 190 || code === 102 || code === 10) return { code: "auth", message, metaCode };
  if ([4, 17, 32, 613].includes(code)) return { code: "rate_limit", message, metaCode };
  if (err.is_transient || code === 1 || code === 2) return { code: "transient", message, metaCode };
  return { code: status >= 500 ? "transient" : "platform", message, metaCode };
};
async function graph(ctx, method, path, params) {
  const url = new URL(`${GRAPH}${path}`);
  let body;
  if (method === "POST") body = new URLSearchParams(params);
  else for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const { data } = await requestJson(ctx, `Meta ${method} ${path}`, url.toString(), { method, body }, metaClassify);
  return data;
}
function metaOAuthUrl(app, opts) {
  var _a;
  const u = new URL(`https://www.facebook.com/${META_GRAPH_VERSION}/dialog/oauth`);
  u.searchParams.set("client_id", app.appId);
  u.searchParams.set("redirect_uri", opts.redirectUri);
  u.searchParams.set("state", opts.state);
  u.searchParams.set("response_type", "code");
  const configId = (opts.configId || process.env.META_OAUTH_CONFIG_ID || "").trim();
  if (configId && !/[<>]/.test(configId)) {
    u.searchParams.set("config_id", configId);
    u.searchParams.set("override_default_response_type", "true");
    return u.toString();
  }
  const scopes = ((_a = opts.scopes) == null ? void 0 : _a.length) ? opts.scopes : META_PUBLISH_SCOPES;
  u.searchParams.set("scope", scopes.join(","));
  u.searchParams.set("auth_type", "rerequest");
  return u.toString();
}
async function exchangeMetaCode(app, opts, context) {
  const ctx = resolveSocialContext(context);
  const short = await graph(ctx, "GET", "/oauth/access_token", {
    client_id: app.appId,
    client_secret: app.appSecret,
    redirect_uri: opts.redirectUri,
    code: opts.code
  });
  const long = await graph(ctx, "GET", "/oauth/access_token", {
    grant_type: "fb_exchange_token",
    client_id: app.appId,
    client_secret: app.appSecret,
    fb_exchange_token: short.access_token
  });
  return long.access_token;
}
function toChoice(p, fallbackToken = "") {
  var _a, _b;
  return {
    id: String(p.id),
    name: String(p.name || p.id),
    accessToken: String(p.access_token || fallbackToken),
    igUserId: String(((_a = p.instagram_business_account) == null ? void 0 : _a.id) || ""),
    igUsername: String(((_b = p.instagram_business_account) == null ? void 0 : _b.username) || "")
  };
}
var PAGE_FIELDS = "id,name,access_token,instagram_business_account{id,username}";
async function pageEdge(ctx, path, userAccessToken) {
  const json = await graph(ctx, "GET", path, {
    fields: PAGE_FIELDS,
    limit: "100",
    access_token: userAccessToken
  });
  return json.data || [];
}
async function hydratePage(ctx, row, userAccessToken) {
  if (!row.id) return null;
  if (row.access_token) return toChoice(row);
  try {
    const full = await graph(ctx, "GET", `/${row.id}`, {
      fields: PAGE_FIELDS,
      access_token: userAccessToken
    });
    if (!full.access_token) return null;
    return toChoice(__spreadProps(__spreadValues(__spreadValues({}, row), full), { id: full.id || row.id }));
  } catch (e) {
    return null;
  }
}
async function collectPages(ctx, rows, userAccessToken, seen) {
  const out = [];
  for (const row of rows) {
    if (!row.id || seen.has(row.id)) continue;
    const page = await hydratePage(ctx, row, userAccessToken);
    if (!page) continue;
    seen.add(page.id);
    out.push(page);
  }
  return out;
}
async function listMetaPages(userAccessToken, context) {
  var _a, _b;
  const ctx = resolveSocialContext(context);
  const seen = /* @__PURE__ */ new Set();
  let direct = [];
  let directError = null;
  try {
    direct = await pageEdge(ctx, "/me/accounts", userAccessToken);
  } catch (err) {
    directError = err;
  }
  const fromAccounts = await collectPages(ctx, direct, userAccessToken, seen);
  if (fromAccounts.length) return fromAccounts;
  const assigned = await pageEdge(ctx, "/me/assigned_pages", userAccessToken).catch(() => []);
  const fromAssigned = await collectPages(ctx, assigned, userAccessToken, seen);
  if (fromAssigned.length) return fromAssigned;
  const businesses = await graph(ctx, "GET", "/me/businesses", {
    fields: "id",
    limit: "50",
    access_token: userAccessToken
  }).catch(() => ({ data: [] }));
  const fromBusiness = [];
  for (const biz of businesses.data || []) {
    if (!biz.id) continue;
    for (const edge of ["owned_pages", "client_pages"]) {
      const rows = await pageEdge(ctx, `/${biz.id}/${edge}`, userAccessToken).catch(() => []);
      fromBusiness.push(...await collectPages(ctx, rows, userAccessToken, seen));
    }
  }
  if (fromBusiness.length) return fromBusiness;
  const inspected = await graph(ctx, "GET", "/debug_token", {
    input_token: userAccessToken,
    access_token: userAccessToken
  }).catch(() => null);
  const ids = [];
  for (const scope of ((_a = inspected == null ? void 0 : inspected.data) == null ? void 0 : _a.granular_scopes) || []) {
    if (!((_b = scope.scope) == null ? void 0 : _b.startsWith("pages_"))) continue;
    for (const id of scope.target_ids || []) {
      if (id && !ids.includes(id)) ids.push(id);
    }
  }
  const fromToken = await collectPages(
    ctx,
    ids.map((id) => ({ id })),
    userAccessToken,
    seen
  );
  if (fromToken.length) return fromToken;
  if (directError) throw directError;
  return [];
}
async function metaPagesFromToken(token, context) {
  const ctx = resolveSocialContext(context);
  const pages = await listMetaPages(token, ctx).catch(() => []);
  if (pages.length) return pages;
  const me = await graph(ctx, "GET", "/me", {
    fields: "id,name,instagram_business_account{id,username}",
    access_token: token
  }).catch(() => null);
  if (!(me == null ? void 0 : me.id)) {
    throw new SocialPublishError(
      "auth",
      "That token did not return any Facebook Pages. Assign the Page to the system user with full control, then generate the token again."
    );
  }
  return [toChoice(me, token)];
}
function facebookMessage(post) {
  if (!post.linkUrl || post.imageUrls.length === 0 || post.caption.includes(post.linkUrl)) return post.caption;
  return `${post.caption}

${post.linkUrl}`;
}
var facebookAdapter = {
  channel: "facebook",
  async publish(post, creds, ctx) {
    const c = expectProvider(creds, "meta");
    if (post.videoUrl) {
      throw new SocialPublishError("platform", "Facebook video is not supported yet. Use Reels on Instagram or YouTube instead.");
    }
    const token = c.pageAccessToken;
    const priv = post.visibility === "private";
    const visibility = priv ? "private" : "public";
    const message = facebookMessage(post);
    const done = (id) => ({ externalId: id, url: `https://www.facebook.com/${id}`, visibility });
    if (post.imageUrls.length === 0) {
      const out2 = await graph(ctx, "POST", `/${c.pageId}/feed`, __spreadProps(__spreadValues(__spreadValues({
        message
      }, post.linkUrl ? { link: post.linkUrl } : {}), priv ? { published: "false" } : {}), {
        access_token: token
      }));
      return done(out2.id);
    }
    if (post.imageUrls.length === 1 && !priv) {
      const out2 = await graph(ctx, "POST", `/${c.pageId}/photos`, {
        url: post.imageUrls[0],
        message,
        published: "true",
        access_token: token
      });
      return done(out2.post_id || out2.id);
    }
    const params = __spreadValues({ message, access_token: token }, priv ? { published: "false" } : {});
    for (const [i, url] of post.imageUrls.entries()) {
      const photo = await graph(ctx, "POST", `/${c.pageId}/photos`, {
        url,
        published: "false",
        access_token: token
      });
      params[`attached_media[${i}]`] = JSON.stringify({ media_fbid: photo.id });
    }
    const out = await graph(ctx, "POST", `/${c.pageId}/feed`, params);
    return done(out.id);
  },
  async remove(externalId, creds, ctx) {
    const c = expectProvider(creds, "meta");
    await graph(ctx, "DELETE", `/${externalId}`, { access_token: c.pageAccessToken });
  }
};
async function waitForContainer(ctx, id, token, video) {
  const attempts = video ? 50 : 20;
  const intervalMs = video ? 5e3 : 3e3;
  for (let i = 0; i < attempts; i++) {
    const s = await graph(ctx, "GET", `/${id}`, {
      fields: "status_code,status",
      access_token: token
    });
    if (s.status_code === "FINISHED" || s.status_code === "PUBLISHED") return;
    if (s.status_code === "ERROR" || s.status_code === "EXPIRED") {
      throw new SocialPublishError("platform", `Instagram container ${s.status_code}: ${s.status || ""}`.trim());
    }
    await ctx.sleep(intervalMs);
  }
  throw new SocialPublishError("transient", "Instagram container did not finish processing in time.");
}
var instagramAdapter = {
  channel: "instagram",
  async publish(post, creds, ctx) {
    var _a;
    const c = expectProvider(creds, "meta");
    if (!c.igUserId) {
      throw new SocialPublishError(
        "config",
        "This Facebook Page has no Instagram business account linked. Link it in Meta Business Suite, then reconnect."
      );
    }
    const ig = c.igUserId;
    const token = c.pageAccessToken;
    const video = ((_a = post.videoUrl) == null ? void 0 : _a.trim()) || "";
    let containerId;
    if (post.format === "story") {
      const c1 = await graph(ctx, "POST", `/${ig}/media`, __spreadProps(__spreadValues({
        media_type: "STORIES"
      }, video ? { video_url: video } : { image_url: post.imageUrls[0] }), {
        access_token: token
      }));
      containerId = c1.id;
    } else if (post.format === "reel") {
      const c1 = await graph(ctx, "POST", `/${ig}/media`, {
        media_type: "REELS",
        video_url: video,
        caption: post.caption,
        share_to_feed: "true",
        access_token: token
      });
      containerId = c1.id;
    } else if (post.imageUrls.length === 1) {
      const c1 = await graph(ctx, "POST", `/${ig}/media`, {
        image_url: post.imageUrls[0],
        caption: post.caption,
        access_token: token
      });
      containerId = c1.id;
    } else {
      const children = [];
      for (const url of post.imageUrls.slice(0, 10)) {
        const child = await graph(ctx, "POST", `/${ig}/media`, {
          image_url: url,
          is_carousel_item: "true",
          access_token: token
        });
        children.push(child.id);
      }
      for (const id of children) await waitForContainer(ctx, id, token, false);
      const parent = await graph(ctx, "POST", `/${ig}/media`, {
        media_type: "CAROUSEL",
        children: children.join(","),
        caption: post.caption,
        access_token: token
      });
      containerId = parent.id;
    }
    await waitForContainer(ctx, containerId, token, Boolean(video));
    const published = await graph(ctx, "POST", `/${ig}/media_publish`, {
      creation_id: containerId,
      access_token: token
    });
    const meta = await graph(ctx, "GET", `/${published.id}`, {
      fields: "permalink",
      access_token: token
    }).catch(() => null);
    return { externalId: published.id, url: (meta == null ? void 0 : meta.permalink) || void 0, visibility: "public" };
  }
};

// src/send-gate.ts
var SOCIAL_AUTO_FIX_MAX = 3;
function socialAutoFixCount(aiMeta) {
  const a = aiMeta == null ? void 0 : aiMeta.autoFix;
  return Math.max(0, Math.floor(Number(a == null ? void 0 : a.count) || 0));
}
async function gateBeforeSocialSend(deps) {
  var _a, _b, _c;
  if (!socialPublishPauseGate("send gate")) return { ok: false, held: false, deferred: true, reason: SOCIAL_PUBLISH_PAUSED_LOG, publishPaused: true };
  const gateOf = async (post2) => {
    var _a2;
    return socialPublishGateVerified(__spreadValues({ post: post2, send: (_a2 = deps.send) == null ? void 0 : _a2.call(deps, post2), required: deps.requiredResults, brand: deps.brand, mediaFetch: deps.mediaFetch }, deps.now ? { now: deps.now } : {}));
  };
  let post = await deps.load();
  if (!post) return { ok: false, held: true, check: "post.gone", reason: "The post is gone.", attempts: 0 };
  let gate = await gateOf(post);
  let repaired = 0;
  let count = socialAutoFixCount(post.aiMeta);
  while (!gate.ok && post && count < SOCIAL_AUTO_FIX_MAX && (deps.runPreflight || deps.repair)) {
    const current = post;
    const before = count;
    if (deps.deadlineAt && Date.now() >= deps.deadlineAt) return { ok: false, held: false, deferred: true, reason: "Out of time in this run; the post waits for the next run." };
    let preflightPassed = false;
    try {
      if (deps.repair) {
        count += 1;
        await ((_a = deps.saveAutoFixCount) == null ? void 0 : _a.call(deps, count));
        await deps.repair(current, count);
        repaired += 1;
        const out = deps.runPreflight ? await deps.runPreflight({ stage: "approve", retry: false, maxRetries: 0 }) : null;
        preflightPassed = (out == null ? void 0 : out.record.status) === "passed";
      } else {
        const out = await deps.runPreflight({ stage: "approve", retry: true, maxRetries: SOCIAL_AUTO_FIX_MAX - count });
        if (out == null ? void 0 : out.deferred) return { ok: false, held: false, deferred: true, reason: "Out of time in this run; the post waits for the next run." };
        preflightPassed = (out == null ? void 0 : out.record.status) === "passed";
        count = Math.min(SOCIAL_AUTO_FIX_MAX, count + Math.max(1, (((_b = out == null ? void 0 : out.record.attempts) == null ? void 0 : _b.length) || 1) - 1));
        await ((_c = deps.saveAutoFixCount) == null ? void 0 : _c.call(deps, count));
      }
      post = await deps.load();
      if (!post) break;
      const now = await gateOf(post);
      if (now.ok) {
        gate = now;
        break;
      }
      if (preflightPassed && await (deps.approve ? deps.approve("system:auto-repair") : Promise.resolve(true)).catch(() => false)) {
        post = await deps.load() || current;
        gate = await gateOf(post);
      } else gate = now;
    } catch (err) {
      gate = { ok: false, check: "repair.error", reason: `The automatic fix failed: ${err instanceof Error ? err.message.slice(0, 200) : "error"}`, versionHash: "" };
    }
    if (count === before) count += 1;
  }
  if (gate.ok && post) return { ok: true, pass: gate, repaired, post };
  const block = gate.ok ? { ok: false, check: "post.gone", reason: "The post is gone.", versionHash: "" } : gate;
  const reason = publishBlockText(block);
  let alertError = null;
  try {
    await deps.alert({ postId: String((post == null ? void 0 : post.id) || ""), channel: String((post == null ? void 0 : post.channel) || ""), check: block.check, reason, attempts: count }, block);
  } catch (err) {
    alertError = err;
  }
  await deps.hold(reason, block);
  if (alertError) throw alertError;
  return { ok: false, held: true, check: block.check, reason, attempts: count };
}

// src/past-due.ts
var SOCIAL_PAST_DUE_GRACE_MINUTES = 30;
var SOCIAL_PAST_DUE_GRACE_MS = SOCIAL_PAST_DUE_GRACE_MINUTES * 6e4;
var SOCIAL_PAST_DUE_REASON = "past due at resume";
var SOCIAL_PAST_DUE_CHANNELS = Object.freeze(["facebook", "instagram", "linkedin", "youtube"]);
var SOCIAL_PAST_DUE_CATCH_UP_CHANNELS = Object.freeze(["tiktok", "google_business"]);
var SOCIAL_PAST_DUE_HORIZON_DAYS = 60;
function channelKey(channel) {
  const c = String(channel || "").trim().toLowerCase();
  if (c === "meta") return "facebook";
  if (c === "gbp" || c === "google-business") return "google_business";
  return c;
}
function socialPastDueChannel(channel) {
  return SOCIAL_PAST_DUE_CHANNELS.includes(channelKey(channel));
}
function socialPostPastDue(scheduledAt, now = Date.now(), graceMs = SOCIAL_PAST_DUE_GRACE_MS) {
  const t = scheduledAt instanceof Date ? scheduledAt.getTime() : Date.parse(String(scheduledAt || ""));
  if (!Number.isFinite(t)) return false;
  const n = now instanceof Date ? now.getTime() : now;
  return t < n - graceMs;
}
var LABEL = { facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn", youtube: "YouTube" };
function socialPastDueSlot(post, siblings, now = Date.now(), timeZone = "America/New_York") {
  const n = now instanceof Date ? now.getTime() : now;
  const notBefore = n + SOCIAL_PAST_DUE_GRACE_MS;
  const t = Date.parse(String(post.scheduledAt || ""));
  if (!Number.isFinite(t)) return null;
  const DAY = 864e5;
  const base = t > notBefore ? t : t + Math.ceil((notBefore - t) / DAY) * DAY;
  return nextFreeDay({ id: post.id, channel: channelKey(post.channel), caption: "", scheduledAt: new Date(base).toISOString() }, siblings, 0, timeZone, notBefore - 1);
}
function planPastDueReslots(opts) {
  var _a, _b;
  const now = opts.now instanceof Date ? opts.now.getTime() : (_a = opts.now) != null ? _a : Date.now();
  const grace = (_b = opts.graceMs) != null ? _b : SOCIAL_PAST_DUE_GRACE_MS;
  const out = [];
  const due = [];
  for (const p of opts.posts) {
    if (!socialPastDueChannel(p.channel)) {
      out.push({ id: p.id, action: "skip", reason: "TikTok and Google Business go through the Buffer catch-up." });
      continue;
    }
    if (p.bufferPostId) {
      out.push({ id: p.id, action: "skip", reason: "Buffer already holds this post at its time." });
      continue;
    }
    if (!socialPostPastDue(p.scheduledAt, now, grace)) {
      out.push({ id: p.id, action: "skip", reason: "Not past due." });
      continue;
    }
    due.push(p);
  }
  due.sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt) || a.id.localeCompare(b.id));
  const working = opts.siblings.map((s) => __spreadProps(__spreadValues({}, s), { channel: channelKey(s.channel) }));
  for (const p of due) {
    const scope = working.filter((s) => s.workspaceId === p.workspaceId);
    const to = socialPastDueSlot(p, scope, now, p.timeZone || "America/New_York");
    if (!to) {
      out.push({
        id: p.id,
        action: "hold",
        from: p.scheduledAt,
        reason: `Held: ${SOCIAL_PAST_DUE_REASON}. No open ${LABEL[channelKey(p.channel)] || p.channel} day in the next ${SOCIAL_PAST_DUE_HORIZON_DAYS} days, so it was not sent late. Pick a day by hand and approve it again.`
      });
      continue;
    }
    const mine = working.find((s) => s.id === p.id);
    if (mine) {
      mine.scheduledAt = to;
      mine.status = "scheduled";
    } else working.push({ id: p.id, workspaceId: p.workspaceId, channel: channelKey(p.channel), status: "scheduled", scheduledAt: to });
    out.push({ id: p.id, action: "reslot", from: p.scheduledAt, to, reason: SOCIAL_PAST_DUE_REASON });
  }
  return out;
}
function socialPastDueLogEntry(d, at = Date.now()) {
  return { at: new Date(at instanceof Date ? at.getTime() : at).toISOString(), from: new Date(d.from).toISOString(), to: new Date(d.to).toISOString(), reason: SOCIAL_PAST_DUE_REASON };
}

// src/publish-proof.ts
var SOCIAL_UNVERIFIED_CODE = "unverified";
var PLACEHOLDERS = /* @__PURE__ */ new Set(["", "manual", "manual_pending", "manual-pending", "pending", "gbp_manual_pending", "null", "undefined"]);
function isPlatformUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && !/(^|\.)buffer\.com$/i.test(u.hostname);
  } catch (e) {
    return false;
  }
}
function platformPostProof(result) {
  var _a, _b;
  const id = String((_a = result == null ? void 0 : result.externalId) != null ? _a : "").trim();
  const url = String((_b = result == null ? void 0 : result.url) != null ? _b : "").trim();
  const idOk = Boolean(id) && !PLACEHOLDERS.has(id.toLowerCase()) && !/^buffer[:_]/i.test(id);
  const urlOk = Boolean(url) && isPlatformUrl(url);
  if (idOk || urlOk) return { ok: true, externalId: idOk ? id : "", url: urlOk ? url : "" };
  if (/^buffer[:_]/i.test(id)) return { ok: false, reason: "Buffer took the post, but no platform post id or live link came back." };
  if (id && PLACEHOLDERS.has(id.toLowerCase())) return { ok: false, reason: `The publish step stored a placeholder ("${id}") instead of the platform post id.` };
  return { ok: false, reason: "The platform returned no post id or live link, so the post cannot be confirmed live." };
}
function socialRowPublishVerdict(input) {
  var _a, _b;
  const ids = input.externalPostIds || {};
  const links = input.liveLinks || {};
  const waiting = new Set(input.waiting || []);
  const missing = [];
  let anyWaiting = false;
  for (const n of input.networks) {
    const proof = platformPostProof({ externalId: (_a = ids[n]) != null ? _a : "", url: (_b = links[n]) != null ? _b : "" });
    if (proof.ok) continue;
    if (waiting.has(n)) anyWaiting = true;
    missing.push(n);
  }
  if (!missing.length) return { state: "published", missing, reason: "" };
  if (anyWaiting && missing.every((n) => waiting.has(n))) return { state: "pending", missing, reason: `Waiting on ${missing.join(", ")}.` };
  return {
    state: "unverified",
    missing,
    reason: `Not verified: no platform post id or live link for ${missing.join(", ")}. Staff does not mark it Published until the platform confirms it.`
  };
}
var LIVE_LINK_GRACE_MINUTES = 30;
function networkOf(channel) {
  const c = String(channel || "").trim().toLowerCase();
  if (c === "meta" || c === "facebook_page") return "facebook";
  if (c === "gbp" || c === "google") return "google_business";
  return c;
}
function platformPostUrl(channel, externalId) {
  const id = String(externalId != null ? externalId : "").trim();
  if (!id) return "";
  if (/^https:\/\//i.test(id)) return isPlatformUrl(id) ? id : "";
  if (PLACEHOLDERS.has(id.toLowerCase()) || /^buffer[:_]/i.test(id) || /^manual/i.test(id)) return "";
  switch (networkOf(channel)) {
    case "facebook":
      return /^[0-9]+(_[0-9]+)?$/.test(id) ? `https://www.facebook.com/${id}` : "";
    case "linkedin":
      return /^urn:li:(share|ugcPost|activity):[0-9A-Za-z_-]+$/.test(id) ? `https://www.linkedin.com/feed/update/${encodeURIComponent(id)}` : "";
    case "youtube":
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? `https://youtu.be/${id}` : "";
    default:
      return "";
  }
}
function withPlatformPostUrl(channel, result) {
  var _a;
  const url = String((_a = result.url) != null ? _a : "").trim();
  if (url && isPlatformUrl(url)) return result;
  const built = platformPostUrl(channel, result.externalId);
  return built ? __spreadProps(__spreadValues({}, result), { url: built }) : result;
}
function storedLiveLink(channel, stored) {
  var _a;
  const url = String((_a = stored.externalUrl) != null ? _a : "").trim();
  if (url && isPlatformUrl(url)) return url;
  return platformPostUrl(channel, stored.externalId);
}
function liveLinkOverdue(since, now = /* @__PURE__ */ new Date(), graceMinutes = LIVE_LINK_GRACE_MINUTES) {
  if (!since) return false;
  const t = typeof since === "string" ? Date.parse(since) : since.getTime();
  if (!Number.isFinite(t)) return false;
  return now.getTime() - t >= graceMinutes * 6e4;
}
function bufferSentLinkState(opts) {
  var _a, _b;
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const link = String((_b = opts.link) != null ? _b : "").trim();
  if (link && isPlatformUrl(link)) return { state: "live", url: link };
  const first = opts.firstSentAt && Number.isFinite(Date.parse(opts.firstSentAt)) ? opts.firstSentAt : now.toISOString();
  if (!liveLinkOverdue(first, now)) return { state: "waiting", firstSentAt: first };
  return {
    state: "unverified",
    firstSentAt: first,
    reason: `Not verified: Buffer says the post was sent, but no live link came back within ${LIVE_LINK_GRACE_MINUTES} minutes. Open the channel to check it is live before sending again.`
  };
}
function planLiveLinkBackfill(rows) {
  const plan = { set: [], needsLookup: [], alreadyLinked: 0 };
  for (const r of rows) {
    if (r.status !== "published") continue;
    if (String(r.externalUrl || "").trim() && isPlatformUrl(String(r.externalUrl).trim())) {
      plan.alreadyLinked += 1;
      continue;
    }
    const url = platformPostUrl(r.channel, r.externalId);
    if (url) plan.set.push({ id: r.id, channel: r.channel, url });
    else plan.needsLookup.push({ id: r.id, channel: r.channel, externalId: r.externalId });
  }
  return plan;
}
var NETWORK_LABEL = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  tiktok: "TikTok",
  google_business: "Google Business"
};
function networkLabel(network) {
  return NETWORK_LABEL[network] || (network === "post" ? "the platform" : network);
}
function pick(map, keys) {
  if (!map) return "";
  for (const k of keys) {
    const v = map[k];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}
function republishDuplicateGuard(input) {
  const live = [];
  const unknown = [];
  const send = [];
  for (const raw of input.networks) {
    const network = networkOf(raw);
    const keys = [.../* @__PURE__ */ new Set([raw, network, network === "facebook" ? "meta" : network])];
    const storedId = pick(input.externalPostIds, keys);
    const externalId = /^manual/i.test(storedId) ? "" : storedId;
    const link = pick(input.liveLinks, keys);
    const proof = platformPostProof({ externalId, url: link || (/^https:\/\//i.test(externalId) ? externalId : "") });
    if (proof.ok) {
      live.push({ network, externalId: proof.externalId, url: proof.url || platformPostUrl(network, proof.externalId) });
      continue;
    }
    const startedAt = pick(input.inflight, keys);
    if (startedAt) {
      unknown.push({ network, startedAt });
      continue;
    }
    send.push(raw);
  }
  let reason = "";
  if (unknown.length) {
    reason = `Republish refused: ${unknown.map((u) => `a ${networkLabel(u.network)} upload started at ${u.startedAt} and its result was never saved`).join("; ")}, so it may already be live. Sending again could post it twice. Open the channel first; if the post is there, record its link instead of republishing.`;
  } else if (!send.length && live.length) {
    reason = `Republish refused: this post is already live on ${live.map((l) => `${networkLabel(l.network)}${l.url ? ` (${l.url})` : ""}`).join(" and ")}. Sending it again would post it twice. Open the live link to check it.`;
  }
  return { ok: !reason, live, unknown, send, reason };
}

// src/buffer/model.ts
var BR = brandDisplayName("businessrocket");
var PAV = brandDisplayName("pavilion");
var AF = brandDisplayName("auraflux");
var BUFFER_FREE_CHANNEL_CAP = 3;
var BUFFER_FREE_QUEUE_CAP = 10;
var BUFFER_FREE_USER_CAP = 1;
var BUFFER_FREE_LIFETIME_PER_NETWORK = 8;
var BUFFER_FREE_DAILY_REQUESTS = 600;
var BUFFER_FREE_15_MIN_REQUESTS = 150;
var BUFFER_POLL_INTERVAL_MS = 30 * 60 * 1e3;
var BUFFER_POLL_STATUSES = ["scheduled", "sent", "error"];
var BUFFER_MAX_SEND_ATTEMPTS = 4;
var BUFFER_RETRY_BASE_MS = 15 * 60 * 1e3;
var BUFFER_ACCOUNTS = [
  {
    owner: "businessrocket",
    login: `${BR} Buffer`,
    channels: [
      { workspaceId: "businessrocket", channel: "tiktok", label: "BR TikTok" },
      { workspaceId: "businessrocket", channel: "google_business", label: "BR GBP" },
      { workspaceId: "cfjc", channel: "google_business", label: "CFJC GBP" }
    ]
  },
  {
    owner: "pavilion",
    login: `${PAV} Buffer`,
    channels: [
      { workspaceId: "pavilion", channel: "tiktok", label: `${PAV} TikTok` },
      { workspaceId: "pavilion", channel: "google_business", label: `${PAV} GBP` }
    ]
  },
  {
    owner: "auraflux",
    login: `${AF} Buffer`,
    channels: [
      { workspaceId: "auraflux", channel: "google_business", label: `${AF} GBP` },
      { workspaceId: "auraflux", channel: "tiktok", label: `${AF} TikTok` }
    ]
  },
  {
    owner: "rcg",
    login: "RCG Buffer",
    // RCG Buffer org (Free, 3 channels): TikTok @robertcgregory, Facebook "Rob Gregory", Instagram
    // @robertcgregory10. No LinkedIn on Buffer: RCG LinkedIn stays on its direct LinkedIn path.
    // PLAT-559 (Rob 12/1): RCG Facebook and Instagram publish through this login too, like TikTok.
    // There is no direct Meta connection for RCG and no by-hand card while Buffer is connected.
    channels: [
      { workspaceId: "rob-referrals", channel: "tiktok", label: "RCG TikTok" },
      { workspaceId: "rob-referrals", channel: "facebook", label: "RCG Facebook" },
      { workspaceId: "rob-referrals", channel: "instagram", label: "RCG Instagram" }
    ]
  }
];
var BUFFER_OWNER_WORKSPACE = {
  businessrocket: "businessrocket",
  pavilion: "pavilion",
  auraflux: "auraflux",
  rcg: "rob-referrals"
};
function isBufferChannelKind(value) {
  return value === "tiktok" || value === "google_business" || value === "facebook" || value === "instagram";
}
function isBufferOwner(value) {
  return typeof value === "string" && BUFFER_ACCOUNTS.some((a) => a.owner === value);
}
function bufferAccount(owner) {
  const found = BUFFER_ACCOUNTS.find((a) => a.owner === owner);
  if (!found) throw new Error(`Unknown Buffer owner ${owner}`);
  return found;
}
function normalizeBufferWorkspace(workspaceId) {
  const id = workspaceId.trim().toLowerCase();
  if (id === "br" || id === "businessrocket" || id === "business-rocket") return "businessrocket";
  if (id === "op" || id === "pavilion") return "pavilion";
  if (id === "af" || id === "auraflux") return "auraflux";
  if (id === "cfjc" || id === "cashforjunkcarscalgary" || id === "cash-for-junk-cars-calgary") return "cfjc";
  if (id === "fcw" || id === "flooringclearance" || id === "flooring-clearance") return "fcw";
  if (id === "rob-referrals" || id === "robreferrals" || id === "rob_referrals" || id === "rcg") return "rob-referrals";
  return id;
}
function bufferCutoverKey(workspaceId, channel) {
  return `${normalizeBufferWorkspace(workspaceId)}:${channel}`;
}
function bufferSlot(workspaceId, channel) {
  const workspace = normalizeBufferWorkspace(workspaceId);
  for (const account of BUFFER_ACCOUNTS) {
    const slot = account.channels.find((c) => c.workspaceId === workspace && c.channel === channel);
    if (slot) return slot;
  }
  return null;
}
function bufferOwnerForWorkspace(workspaceId, channel) {
  const workspace = normalizeBufferWorkspace(workspaceId);
  for (const account of BUFFER_ACCOUNTS) {
    if (account.channels.some((c) => c.workspaceId === workspace && c.channel === channel)) return account.owner;
  }
  return null;
}
function canManageBufferConnection(viewerWorkspace, owner) {
  const home = BUFFER_OWNER_WORKSPACE[owner];
  return Boolean(home) && normalizeBufferWorkspace(viewerWorkspace) === home;
}
function visibleBufferChannels(owner, viewerWorkspace) {
  const account = bufferAccount(owner);
  const viewer = normalizeBufferWorkspace(viewerWorkspace);
  if (canManageBufferConnection(viewer, owner)) return account.channels;
  if (owner === "businessrocket" && viewer === "cfjc") {
    return account.channels.filter((c) => c.workspaceId === "cfjc");
  }
  return [];
}
function assertBufferAccountsFitFree() {
  for (const account of BUFFER_ACCOUNTS) {
    if (account.channels.length > BUFFER_FREE_CHANNEL_CAP) {
      throw new Error(`${account.login} has ${account.channels.length} channels. Free allows ${BUFFER_FREE_CHANNEL_CAP}.`);
    }
    if (BUFFER_FREE_USER_CAP !== 1) {
      throw new Error("Free Buffer is documented as 1 user. CFJC isolation depends on that.");
    }
  }
}
function bufferCutoverOn(flags, workspaceId, channel) {
  const slot = bufferSlot(workspaceId, channel);
  if (!slot || slot.mappedOnly) return false;
  return (flags == null ? void 0 : flags[bufferCutoverKey(workspaceId, channel)]) === true;
}
function bufferPollRequestsPerDay(logins = BUFFER_ACCOUNTS.length) {
  const pollsPerDay = Math.floor(24 * 60 * 60 * 1e3 / BUFFER_POLL_INTERVAL_MS);
  return logins * BUFFER_POLL_STATUSES.length * pollsPerDay;
}
function bufferHandoffLabel(state) {
  if (state === "pending_handoff") return "Pending handoff";
  if (state === "queued") return "Queued in Buffer";
  if (state === "published") return "Published";
  if (state === "failed") return "Buffer failed";
  return null;
}
function bufferFleetCounts(states) {
  const counts = { pendingHandoff: 0, queued: 0, published: 0, failed: 0 };
  for (const state of states) {
    if (state === "pending_handoff") counts.pendingHandoff += 1;
    else if (state === "queued") counts.queued += 1;
    else if (state === "published") counts.published += 1;
    else if (state === "failed") counts.failed += 1;
  }
  return counts;
}
function bufferFleetReportLines(counts) {
  return [
    `Buffer pending handoff: ${counts.pendingHandoff}`,
    `Buffer queued: ${counts.queued}`,
    `Buffer published: ${counts.published}`,
    `Buffer failed: ${counts.failed}`
  ];
}
function bufferRollback() {
  const cutover = {};
  for (const account of BUFFER_ACCOUNTS) {
    for (const slot of account.channels) cutover[bufferCutoverKey(slot.workspaceId, slot.channel)] = false;
  }
  return {
    cutover,
    steps: [
      "Turn every Buffer cutover flag off. Those channels are then off; native channels keep publishing.",
      "Leave posts already queued in Buffer so a slot is not missed. Do not send them again from Staff.",
      "Cancel a waiting Buffer post in Buffer only when that queue is wrong. Staff updates the row after a poll.",
      "Do not delete posts Buffer already sent."
    ]
  };
}
function bufferConnectionSteps() {
  return [
    `Create four Free Buffer logins: ${BR}, ${PAV}, ${AF}, and RCG. Do not buy a plan.`,
    `On ${BR} connect only BR TikTok, BR Google Business, and CFJC Google Business. The Google user must be a Manager of the CFJC profile. Do not invite CFJC as a Buffer user.`,
    `On ${PAV} connect ${PAV} TikTok and ${PAV} Google Business.`,
    `On RCG connect RCG TikTok (@robertcgregory). Its key is BUFFER_API_KEY_RCG. Remove @robertcgregory from the ${PAV} login.`,
    `On ${AF} connect ${AF} Google Business and ${AF} TikTok (@auafluxco). Move TikTok off the unaudited native app.`,
    "Do not connect Flooring Clearance Google Business.",
    "A TikTok Business account is not required. Turn off Enable Notifications by default on each TikTok channel so Buffer does not store a Notify Me reminder.",
    "In Settings, then API, create one key per login. Put each key in the server vault. Do not paste a key into chat, git, or a ticket.",
    "Leave cutover off until a channel is checked. Existing scheduled posts stay where they are."
  ];
}
function bufferChannelKind(channel) {
  const c = String(channel || "").trim().toLowerCase();
  if (c === "tiktok") return "tiktok";
  if (c === "google_business" || c === "gbp" || c === "google_business_profile") return "google_business";
  return null;
}
function bufferOwnsChannel(workspaceId, channel, opts = {}) {
  const kind = bufferChannelKind(channel);
  if (!kind) return false;
  if (opts.alwaysBuffer) {
    for (const c of opts.alwaysBuffer) if (bufferChannelKind(c) === kind) return true;
  }
  return bufferSlot(workspaceId, kind) != null;
}
function withoutBufferOwnedRows(rows, keyOf, opts = {}) {
  return rows.filter((row) => {
    const k = keyOf(row);
    return !bufferOwnsChannel(k.workspaceId, k.channel, opts);
  });
}

// src/connection-directory.ts
function appClientKeyName(appKey) {
  const m = SOCIAL_APP_REGISTRY[String(appKey || "")];
  if (!m) return "";
  return m.id || m.key || "";
}
var TOKEN_SHAPES = [/^EAA/i, /^ya29\./, /^1\/\//, /^AQ[A-Za-z0-9_-]{20,}/, /^(act|rft)\.[A-Za-z0-9]{20,}/, /^eyJ[A-Za-z0-9_-]+\./];
function safeConnectionIdentity(raw) {
  const v = String(raw != null ? raw : "").trim();
  if (!v || v.length > 120 || /\s/.test(v)) return "";
  if (TOKEN_SHAPES.some((re) => re.test(v))) return "";
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return v.toLowerCase();
  if (/^urn:li:(person|member|organization):[A-Za-z0-9_-]{1,60}$/.test(v)) return v;
  if (/^[A-Za-z0-9_.:-]{1,64}$/.test(v)) return v;
  return "";
}
var GOOGLE = /* @__PURE__ */ new Set(["youtube", "google_business", "gbp"]);
function connectionExpiry(input) {
  const n = String(input.network || "").toLowerCase();
  if (input.neverExpires) return { expiresAt: null, expiryNote: "Never expires" };
  if ((GOOGLE.has(n) || n === "tiktok") && input.refreshable) return { expiresAt: null, expiryNote: "Refreshes automatically" };
  const t = input.expiresAt ? Date.parse(input.expiresAt) : NaN;
  if (Number.isFinite(t)) {
    if (GOOGLE.has(n)) return { expiresAt: null, expiryNote: "No refresh token: reconnect when it stops" };
    return { expiresAt: new Date(t).toISOString(), expiryNote: `Reconnect by ${formatEt(new Date(t).toISOString())}` };
  }
  return { expiresAt: null, expiryNote: "No expiry on file" };
}
var iso = (v) => {
  if (v == null || v === "") return null;
  const t = v instanceof Date ? v.getTime() : Date.parse(String(v));
  return Number.isFinite(t) ? new Date(t).toISOString() : null;
};
function connectionDirectoryRow(input) {
  const str2 = (v, max = 200) => String(v != null ? v : "").trim().slice(0, max);
  const http = input.lastErrorHttp == null || input.lastErrorHttp === "" ? null : Number(input.lastErrorHttp);
  const appKey = str2(input.appKey, 60);
  return {
    brand: str2(input.brand, 80),
    workspaceId: str2(input.workspaceId, 80),
    network: str2(input.network, 40).toLowerCase(),
    accountLabel: str2(input.accountLabel, 160),
    accountRef: safeConnectionIdentity(input.accountRef),
    appKey,
    clientKeyName: str2(input.clientKeyName, 60) || appClientKeyName(appKey),
    identity: safeConnectionIdentity(input.identity),
    connectedBy: safeConnectionIdentity(input.connectedBy),
    connectedAt: iso(input.connectedAt),
    status: input.status == null ? null : str2(input.status, 30),
    health: input.health == null ? null : str2(input.health, 30),
    lastVerifiedAt: iso(input.lastVerifiedAt),
    expiresAt: iso(input.expiresAt),
    expiryNote: str2(input.expiryNote, 120),
    lastError: input.lastError == null || input.lastError === "" ? null : str2(input.lastError, 300),
    lastErrorAt: iso(input.lastErrorAt),
    lastErrorHttp: http != null && Number.isFinite(http) ? Math.trunc(http) : null
  };
}
function parseConnectionDirectoryRows(raw) {
  const list = Array.isArray(raw) ? raw : raw && typeof raw === "object" && Array.isArray(raw.rows) ? raw.rows : [];
  return list.filter((r) => Boolean(r) && typeof r === "object" && !Array.isArray(r)).map((r) => connectionDirectoryRow(r)).filter((r) => r.brand && r.network);
}
function connectionInvalidated(r) {
  return r.health === "revoked" || r.status === "error";
}
var DEFAULT_WINDOW_MS = 3 * 60 * 60 * 1e3;
var CAUSE_AFTER_MS = 15 * 60 * 1e3;
function groupKey(r) {
  return `${r.network === "facebook" || r.network === "instagram" ? "meta" : r.network}|${r.clientKeyName || r.appKey || "?"}`;
}
function sameLogin(a, b) {
  return !a || !b || a === b;
}
function eventText(e) {
  const net = socialNetworkLabel(e.network);
  const app = e.clientKeyName ? ` (${e.clientKeyName})` : "";
  const n = e.rows.length;
  const who = e.rows.map((r) => r.accountLabel ? `${r.brand} ${r.accountLabel}` : r.brand).join(", ");
  const head = `${net}${app}: ${n} connection${n === 1 ? "" : "s"} stopped working around ${formatEt(e.at)}: ${who}.`;
  if (!e.cause) return n > 1 ? `${head} One shared app and login, so treat this as one event and reconnect each once.` : head;
  const why = e.network === "linkedin" ? " LinkedIn logs out every older token on one app and login when a connect asks for different permissions." : "";
  return `${head} Likely cause: a new ${net} connect in ${e.cause.brand}${e.cause.accountLabel ? ` (${e.cause.accountLabel})` : ""} at ${formatEt(e.cause.at)}.${why}`;
}
function connectionInvalidationEvents(rows, opts = {}) {
  var _a;
  const windowMs = (_a = opts.windowMs) != null ? _a : DEFAULT_WINDOW_MS;
  const failing = rows.filter((r) => connectionInvalidated(r) && r.lastErrorAt);
  const byKey = /* @__PURE__ */ new Map();
  for (const r of failing) {
    const k = groupKey(r);
    byKey.set(k, [...byKey.get(k) || [], r]);
  }
  const events = [];
  for (const [k, list] of byKey) {
    const sorted = [...list].sort((a, b) => Date.parse(a.lastErrorAt) - Date.parse(b.lastErrorAt));
    let cluster = [];
    const flush = () => {
      if (!cluster.length) return;
      const at = cluster[0].lastErrorAt;
      const lastAt = cluster[cluster.length - 1].lastErrorAt;
      const identities = [...new Set(cluster.map((r) => r.identity).filter(Boolean))];
      const identity = identities.length === 1 ? identities[0] : "";
      const failingWs = new Set(cluster.map((r) => `${r.workspaceId}|${r.network}`));
      const t0 = Date.parse(at);
      const cause = rows.filter((r) => groupKey(r) === k && !connectionInvalidated(r) && r.connectedAt).filter((r) => !failingWs.has(`${r.workspaceId}|${r.network}`)).filter((r) => !cluster.every((c) => c.workspaceId === r.workspaceId)).filter((r) => sameLogin(identity, r.identity)).filter((r) => {
        const t = Date.parse(r.connectedAt);
        return t >= t0 - windowMs && t <= t0 + CAUSE_AFTER_MS;
      }).sort((a, b) => Date.parse(b.connectedAt) - Date.parse(a.connectedAt))[0] || null;
      const base = {
        network: cluster[0].network === "instagram" ? "facebook" : cluster[0].network,
        clientKeyName: cluster[0].clientKeyName,
        identity,
        at,
        lastAt,
        brands: [...new Set(cluster.map((r) => r.brand))],
        rows: cluster.map((r) => ({ brand: r.brand, workspaceId: r.workspaceId, accountLabel: r.accountLabel })),
        cause: cause ? { brand: cause.brand, workspaceId: cause.workspaceId, accountLabel: cause.accountLabel, at: cause.connectedAt } : null
      };
      events.push(__spreadProps(__spreadValues({}, base), { id: `conn:${k}:${at}`, text: eventText(base) }));
      cluster = [];
    };
    for (const r of sorted) {
      if (cluster.length && Date.parse(r.lastErrorAt) - Date.parse(cluster[cluster.length - 1].lastErrorAt) > windowMs) flush();
      cluster.push(r);
    }
    flush();
  }
  return events.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
}
function withoutBufferOwnedConnections(rows, opts = {}) {
  return rows.filter((r) => !bufferOwnsChannel(r.workspaceId, r.network, opts));
}
function buildConnectionDirectory(rows, opts = {}) {
  var _a, _b;
  const clean3 = withoutBufferOwnedConnections(rows).map((r) => {
    const u = socialAccountUsability({ status: r.status, health: r.health, workspaceId: r.workspaceId, network: r.network, accountRef: r.accountRef });
    return __spreadProps(__spreadValues({}, r), { usable: u.usable, state: u.state, statusText: u.label });
  });
  const events = connectionInvalidationEvents(clean3, { windowMs: opts.windowMs });
  for (const e of events) {
    for (const er of e.rows) {
      const key = e.id.slice("conn:".length, e.id.lastIndexOf(`:${e.at}`));
      const row = clean3.find((r) => r.workspaceId === er.workspaceId && r.brand === er.brand && groupKey(r) === key && connectionInvalidated(r));
      if (row) row.eventId = e.id;
    }
  }
  clean3.sort((a, b) => a.brand.localeCompare(b.brand) || a.workspaceId.localeCompare(b.workspaceId) || a.network.localeCompare(b.network));
  return { generatedAt: new Date((_a = opts.now) != null ? _a : Date.now()).toISOString(), rows: clean3, events, sources: (_b = opts.sources) != null ? _b : [] };
}

// src/buffer/queue.ts
var SIGNED_PARAMS = ["x-amz-algorithm", "x-amz-signature", "x-amz-expires", "x-amz-credential", "signature", "expires"];
function bufferMediaProblem(post) {
  let url;
  try {
    url = new URL(post.mediaUrl);
  } catch (e) {
    return "Media URL is not a URL.";
  }
  if (url.protocol !== "https:") return "Media URL must be public https. Signed and local URLs expire before Buffer fetches them.";
  if (url.hostname === "localhost" || url.hostname.endsWith(".local")) return "Media URL must be a public host.";
  for (const key of url.searchParams.keys()) {
    if (SIGNED_PARAMS.includes(key.toLowerCase())) return "Media URL looks signed or expiring. Buffer fetches the file at publish time.";
  }
  const path = url.pathname.toLowerCase();
  if (post.channel === "google_business") {
    if (post.mediaKind !== "image") return "Google Business accepts one image. Video is not sent.";
    if (path.endsWith(".webp") || path.endsWith(".gif")) return "Google Business image must be JPG or PNG.";
  }
  if (post.channel === "facebook" || post.channel === "instagram") {
    const label = post.channel === "facebook" ? "Facebook" : "Instagram";
    if (post.mediaKind === "image" && !/\.(jpe?g|png)$/.test(path)) return `${label} image URL must be JPG or PNG.`;
    if (post.mediaKind === "video" && !/\.(mp4|mov)$/.test(path)) return `${label} video URL must be MP4 or MOV.`;
  }
  if (post.channel === "tiktok") {
    if (post.mediaKind !== "video") return "TikTok needs one video.";
    if (!path.endsWith(".mp4") && !path.endsWith(".mov") && !path.endsWith(".webm")) {
      return "TikTok video URL must be MP4, MOV, or WEBM.";
    }
  }
  return null;
}
function bufferRetryDelayMs(attempts) {
  const n = Math.max(1, attempts);
  return Math.min(BUFFER_RETRY_BASE_MS * 2 ** (n - 1), 6 * 60 * 60 * 1e3);
}
function retryReady(post, nowMs) {
  if (post.handoff !== "failed" || !post.retryable) return false;
  if (post.bufferPostId) return false;
  if (post.attempts >= BUFFER_MAX_SEND_ATTEMPTS) return false;
  if (!post.lastAttemptAt) return true;
  const last = Date.parse(post.lastAttemptAt);
  if (!Number.isFinite(last)) return true;
  return nowMs - last >= bufferRetryDelayMs(post.attempts);
}
function channelKey2(post) {
  return bufferCutoverKey(post.workspaceId, post.channel);
}
function selectBufferSends(posts, flags, nowIso) {
  const nowMs = Date.parse(nowIso);
  const queued = /* @__PURE__ */ new Map();
  for (const post of posts) {
    if (post.handoff !== "queued") continue;
    const key = channelKey2(post);
    queued.set(key, (queued.get(key) || 0) + 1);
  }
  const eligible = posts.filter((post) => {
    if (!bufferCutoverOn(flags, post.workspaceId, post.channel)) return false;
    if (!bufferSlot(post.workspaceId, post.channel)) return false;
    if (post.approvedBy !== "grok-bot" || !post.qaPassed) return false;
    if (post.bufferPostId || post.inFlight) return false;
    if (!post.text.trim()) return false;
    const due = Date.parse(post.scheduledAt);
    if (!Number.isFinite(due)) return false;
    if (bufferMediaProblem(post)) return false;
    if (post.handoff === "pending_handoff") return true;
    return retryReady(post, nowMs);
  }).sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt) || a.id.localeCompare(b.id));
  const taken = /* @__PURE__ */ new Map();
  const out = [];
  for (const post of eligible) {
    const key = channelKey2(post);
    const waiting = (queued.get(key) || 0) + (taken.get(key) || 0);
    if (waiting >= BUFFER_FREE_QUEUE_CAP) continue;
    taken.set(key, (taken.get(key) || 0) + 1);
    out.push(post);
  }
  return out;
}
function claimBufferSend(post) {
  if (post.bufferPostId) return { ok: false, reason: "duplicate" };
  if (post.inFlight) return { ok: false, reason: "in_flight" };
  return { ok: true, post: __spreadProps(__spreadValues({}, post), { inFlight: true }) };
}
function applyBufferCreateResult(post, result, nowIso) {
  if (post.bufferPostId) return post;
  if (result.ok) {
    return __spreadProps(__spreadValues({}, post), {
      inFlight: false,
      bufferPostId: result.id,
      handoff: "queued",
      attempts: post.attempts + 1,
      lastAttemptAt: nowIso,
      retryable: false
    });
  }
  return __spreadProps(__spreadValues({}, post), {
    inFlight: false,
    handoff: "failed",
    attempts: post.attempts + 1,
    lastAttemptAt: nowIso,
    retryable: result.retryable
  });
}
function classifyBufferRemote(remote) {
  if ((remote.schedulingType || "").toLowerCase() === "notification") {
    return {
      handoff: "failed",
      notifyMe: true,
      error: "Buffer stored a Notify Me reminder instead of an automatic post."
    };
  }
  if (remote.status === "sent") return { handoff: "published", error: "", notifyMe: false };
  if (remote.status === "error") {
    return { handoff: "failed", error: remote.error || "Buffer reported an error.", notifyMe: false };
  }
  return { handoff: "queued", error: "", notifyMe: false };
}
function applyBufferPollStatus(post, remoteStatus) {
  if (remoteStatus === "scheduled") return __spreadProps(__spreadValues({}, post), { handoff: "queued" });
  if (remoteStatus === "sent") return __spreadProps(__spreadValues({}, post), { handoff: "published", inFlight: false, retryable: false });
  if (remoteStatus === "error") return __spreadProps(__spreadValues({}, post), { handoff: "failed", inFlight: false, retryable: false });
  return post;
}
function applyBufferPollNodes(posts, nodes) {
  const byId = new Map(nodes.filter((n) => n.id).map((n) => [n.id, n.status || ""]));
  return posts.map((post) => {
    if (!post.bufferPostId || !byId.has(post.bufferPostId)) return post;
    return applyBufferPollStatus(post, byId.get(post.bufferPostId) || "");
  });
}
function buildBufferCreateInput(post, channelId, nowIso = (/* @__PURE__ */ new Date()).toISOString()) {
  const mediaError = bufferMediaProblem(post);
  if (mediaError) return { ok: false, error: mediaError };
  if (!channelId.trim()) return { ok: false, error: "Buffer channel id is missing." };
  if (!post.text.trim()) return { ok: false, error: "Post text is empty." };
  const asset = post.mediaKind === "video" ? { video: { url: post.mediaUrl } } : { image: { url: post.mediaUrl } };
  const dueMs = Date.parse(post.scheduledAt);
  const nowMs = Date.parse(nowIso);
  if (Number.isFinite(dueMs) && Number.isFinite(nowMs) && dueMs <= nowMs + 6e4) {
    return { ok: false, error: "Scheduled time has passed. Reschedule to the next open slot first." };
  }
  const dueAt = post.scheduledAt;
  let text2 = post.text;
  if (isGbpChannel(post.channel)) {
    const gbp = gbpSendText(post.text);
    if (!gbp.ok) return { ok: false, error: gbpHashtagMessage(gbp.tags) };
    text2 = gbp.text;
  }
  return {
    ok: true,
    input: __spreadValues(__spreadValues(__spreadValues({
      text: text2,
      channelId,
      dueAt,
      asset
    }, post.channel === "google_business" ? { metadata: { google: { type: "whats_new" } } } : {}), post.channel === "instagram" ? { metadata: { instagram: { type: post.mediaKind === "video" ? "reel" : "post", shouldShareToFeed: true } } } : {}), post.channel === "facebook" ? { metadata: { facebook: { type: post.mediaKind === "video" ? "reel" : "post", annotations: [] } } } : {})
  };
}
function bufferPilotPreview(posts, nowIso) {
  const flags = {
    "businessrocket:tiktok": true,
    "businessrocket:google_business": true
  };
  const chosen = selectBufferSends(posts, flags, nowIso);
  const chosenIds = new Set(chosen.map((post) => post.id));
  const nowMs = Date.parse(nowIso);
  const pastDueHeld = posts.filter((post) => {
    if (normalizeBufferWorkspace(post.workspaceId) !== "businessrocket") return false;
    if (post.channel !== "tiktok" && post.channel !== "google_business") return false;
    if (post.bufferPostId || !post.qaPassed) return false;
    if (chosenIds.has(post.id)) return false;
    const due = Date.parse(post.scheduledAt);
    return Number.isFinite(due) && due <= nowMs;
  }).sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt) || a.id.localeCompare(b.id));
  return {
    tiktok: chosen.filter((post) => post.channel === "tiktok"),
    google_business: chosen.filter((post) => post.channel === "google_business"),
    pastDueHeld
  };
}
function bufferQueueRoom(posts, workspaceId, channel) {
  const key = bufferCutoverKey(workspaceId, channel);
  const waiting = posts.filter((p) => p.handoff === "queued" && channelKey2(p) === key).length;
  return Math.max(0, BUFFER_FREE_QUEUE_CAP - waiting);
}
function bufferWorkspaceChannel(workspaceId, channel) {
  return `${normalizeBufferWorkspace(workspaceId)}:${channel}`;
}

// src/buffer/catch-up.ts
var AF_TIKTOK_SKIP_IDS = Object.freeze([]);
function normCaption(text2) {
  return text2.replace(/\s+/g, " ").trim().toLowerCase();
}
function isPavilionWorkspace(workspaceId) {
  const id = normalizeBufferWorkspace(workspaceId);
  return id === "pavilion" || id === "op";
}
function dedupeGbpIdenticalText(posts) {
  const gbp = posts.filter((p) => p.channel === "google_business").slice().sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt) || a.id.localeCompare(b.id));
  const seen = /* @__PURE__ */ new Map();
  const keep = [];
  const cancel = [];
  for (const post of gbp) {
    const key = `${normalizeBufferWorkspace(post.workspaceId)}::${normCaption(post.text)}`;
    if (!normCaption(post.text)) {
      keep.push(post);
      continue;
    }
    if (seen.has(key)) {
      cancel.push({ id: post.id, reason: "duplicate" });
      continue;
    }
    seen.set(key, post.id);
    keep.push(post);
  }
  const nonGbp = posts.filter((p) => p.channel !== "google_business");
  return { keep: [...keep, ...nonGbp], cancel };
}
function bufferDueAtForSend(scheduledAt, nowIso) {
  const due = Date.parse(scheduledAt);
  const now = Date.parse(nowIso);
  if (!Number.isFinite(due) || !Number.isFinite(now)) return scheduledAt || nowIso;
  return due <= now ? new Date(now + 9e4).toISOString() : scheduledAt;
}
function planPastDueCatchUp(opts) {
  const nowMs = Date.parse(opts.nowIso);
  const skip = new Set(opts.skipIds || AF_TIKTOK_SKIP_IDS);
  const due = opts.posts.filter((post) => {
    if (skip.has(post.id)) return false;
    if (post.bufferPostId) return false;
    const at = Date.parse(post.scheduledAt);
    return Number.isFinite(at) && at <= nowMs;
  });
  const { keep, cancel } = dedupeGbpIdenticalText(due);
  const out = cancel.map((row) => ({
    id: row.id,
    action: "cancel",
    reason: "duplicate"
  }));
  for (const id of skip) {
    if (opts.posts.some((p) => p.id === id)) {
      out.push({ id, action: "skip", reason: "Unaudited TikTok app. Do not auto-publish." });
    }
  }
  const slots = /* @__PURE__ */ new Map();
  const nextSlot = (key) => {
    var _a;
    let list = slots.get(key);
    if (!list) {
      list = (opts.openSlots[key] || []).filter((iso2) => Date.parse(iso2) > nowMs).sort((a, b) => Date.parse(a) - Date.parse(b));
      slots.set(key, list);
    }
    return (_a = list.shift()) != null ? _a : null;
  };
  const ordered = keep.slice().sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt) || a.id.localeCompare(b.id));
  for (const post of ordered) {
    if (isPavilionWorkspace(post.workspaceId) && post.channel === "google_business") {
      out.push({ id: post.id, action: "hold", reason: `${brandDisplayName("pavilion")} GBP stays off until Google verifies it.` });
      continue;
    }
    const mediaError = bufferMediaProblem({
      channel: post.channel,
      mediaUrl: post.mediaUrl,
      mediaKind: post.mediaKind
    });
    if (mediaError) {
      out.push({ id: post.id, action: "needs_fix", reason: mediaError });
      continue;
    }
    if (!post.text.trim()) {
      out.push({ id: post.id, action: "needs_fix", reason: "Post text is empty." });
      continue;
    }
    if (!bufferCutoverOn(opts.flags, post.workspaceId, post.channel)) {
      out.push({ id: post.id, action: "hold", reason: "Waiting for the Buffer switch on this channel." });
      continue;
    }
    const slot = nextSlot(bufferCutoverKey(post.workspaceId, post.channel));
    if (!slot) {
      out.push({ id: post.id, action: "hold", reason: "No open slot on this channel yet." });
      continue;
    }
    out.push({ id: post.id, action: "reschedule_buffer", post, newScheduledAt: slot });
  }
  return out;
}
function nextOpenDailySlots(opts) {
  const [hh, mm] = (opts.timeUtc || "14:30").split(":").map((n) => Number(n) || 0);
  const nowMs = Date.parse(opts.nowIso);
  const takenDays = new Set(
    opts.takenIso.filter((iso2) => Date.parse(iso2) > nowMs).map((iso2) => iso2.slice(0, 10))
  );
  const out = [];
  const day = new Date(nowMs);
  day.setUTCHours(hh, mm, 0, 0);
  for (let i = 0; out.length < opts.count && i < 400; i += 1) {
    const at = new Date(day.getTime() + i * 864e5);
    if (at.getTime() <= nowMs + 6e4) continue;
    if (takenDays.has(at.toISOString().slice(0, 10))) continue;
    out.push(at.toISOString());
  }
  return out;
}
function planBufferSwitchDryRun(opts) {
  const nowMs = Date.parse(opts.nowIso);
  const mine = opts.posts.filter(
    (p) => !p.bufferPostId && bufferCutoverKey(p.workspaceId, p.channel) === opts.channelKey
  );
  const rows = [];
  const late = planPastDueCatchUp({
    posts: mine,
    nowIso: opts.nowIso,
    flags: { [opts.channelKey]: true },
    openSlots: opts.openSlots
  });
  for (const d of late) {
    if (d.action === "reschedule_buffer") rows.push({ id: d.id, from: d.post.scheduledAt, to: d.newScheduledAt, overdue: true });
  }
  for (const p of mine) {
    const at = Date.parse(p.scheduledAt);
    if (Number.isFinite(at) && at > nowMs && !bufferMediaProblem(p) && p.text.trim()) {
      rows.push({ id: p.id, from: p.scheduledAt, to: p.scheduledAt, overdue: false });
    }
  }
  return rows.sort((a, b) => Date.parse(a.to) - Date.parse(b.to) || a.id.localeCompare(b.id));
}
function toCatchUpQueuePost(post) {
  return {
    id: post.id,
    workspaceId: post.workspaceId,
    channel: post.channel,
    scheduledAt: post.scheduledAt,
    approvedBy: post.approvedBy || "grok-bot",
    qaPassed: post.qaPassed !== false,
    handoff: "pending_handoff",
    mediaUrl: post.mediaUrl,
    mediaKind: post.mediaKind,
    text: post.text,
    attempts: 0,
    retryable: false,
    inFlight: false
  };
}

// src/screenshot-rules.ts
var SOCIAL_BANNED_BRANDING = [
  "Stone Hill",
  "SHMS",
  "shmspto",
  "Spring Hill",
  "Panthers",
  "The Cove",
  "Bank of America",
  "Riverside",
  "The Perch",
  "Fairhaven"
];
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function bannedBrandingHits(text2, extra = []) {
  const t = String(text2 || "");
  return [...SOCIAL_BANNED_BRANDING, ...extra].filter((name) => new RegExp(`(^|[^A-Za-z0-9])${escapeRe(name)}($|[^A-Za-z0-9])`, "i").test(t));
}
function squashName(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}
var clean2 = (v) => [...new Set((v || []).map((x) => String(x || "").trim()).filter(Boolean))];
function allowedDemoScreenshots(rules, extraBanned = []) {
  if (!rules) return null;
  const banned = bannedNamesFor(extraBanned).map(squashName).filter(Boolean);
  const ok = (x) => bannedBrandingHits(x, extraBanned).length === 0 && !banned.some((b) => squashName(x).includes(b));
  const names = clean2(rules.names).filter(ok);
  const domains = clean2(rules.domains).map((d) => d.toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "")).filter(ok);
  return names.length || domains.length ? { names, domains } : null;
}
function peopleRuleLine(brandName, allowedPeople) {
  const allowed = clean2(allowedPeople || []);
  return allowed.length ? `NO OTHER PEOPLE: ${brandName} never posts images of people (stock photos and Unsplash included), except ${allowed.join(", ")}. Count a person as ${allowed.length > 1 ? "one of them" : "them"} only when the post identifies them (their name in the image, or the caption names them or speaks as them about themselves); never guess from a face. Anyone else is not allowed.` : `NO PEOPLE: ${brandName} never posts images of people (stock photos and Unsplash included).`;
}
function bannedNamesFor(extra = []) {
  return clean2([...SOCIAL_BANNED_BRANDING, ...extra]);
}
function demoScreenshotRuleLines(brandName, rules, extraBanned = []) {
  const allowed = allowedDemoScreenshots(rules, extraBanned);
  if (!allowed) return [];
  const sites = [allowed.names.length ? allowed.names.join(", ") : "", allowed.domains.length ? `(${allowed.domains.join(", ")})` : ""].filter(Boolean).join(" ");
  return [
    `ALLOWED DEMO SCREENSHOTS: ${brandName}'s own demo and example sites are ${sites}. A screenshot of one of them may be the post's image.`,
    `- Such a screenshot is ${brandName}'s own work: its names, logos, colors and domain count as ${brandName}'s brand (not another company), and it shows what a caption about ${brandName}'s product or sites talks about.`,
    "- It passes ONLY when it is readable at phone feed size and fully in frame. Unreadable (tiny or blurred text) fails readability; cropped or cut off (the page, a heading, a card or a button cut by the edge of the image) fails the framing.",
    `- These names are still banned inside the screenshot and fail it: ${bannedNamesFor(extraBanned).join(", ")}.`
  ];
}

// src/image-vision.ts
var IMAGE_VISION_MODEL = "gemini-2.5-flash";
var MAX_IMAGE_BYTES = 8 * 1024 * 1024;
var CACHE_MAX = 500;
function imageVisionPrompt(post, opts) {
  var _a, _b, _c;
  const ui = opts.currentUi;
  const uiLines = ui ? [
    "",
    `The ${opts.brandLabel} app UI today (version ${ui.version || "current"}):`,
    `- Main navigation: ${((_a = ui.nav) == null ? void 0 : _a.length) ? ui.nav.join(", ") : "(not given)"}.`,
    "- These screens, buttons and labels were REMOVED and must not appear in a screenshot:",
    ((_b = ui.retired) == null ? void 0 : _b.length) ? ui.retired.map((r) => `- ${r}`).join("\n") : "- (none listed)"
  ] : [];
  const otherBrands = opts.otherBrands || [];
  const demoLines = demoScreenshotRuleLines(opts.brandLabel, opts.demoScreenshots, otherBrands);
  return [
    `You check one social media image for the ${opts.brandLabel} brand before it is posted.`,
    ...uiLines,
    ...demoLines.length ? ["", ...demoLines] : [],
    "",
    peopleRuleLine(opts.brandLabel, opts.allowedPeople),
    "",
    "The caption of the post:",
    '"""',
    String(post.caption || "").slice(0, 2e3),
    '"""',
    "",
    "Answer in JSON only, with these keys:",
    `- screenshot (boolean): the image is (or contains) a screenshot of the ${opts.brandLabel} app.`,
    "- outdatedUi (boolean): it is an app screenshot AND it shows a removed screen, button or label, or navigation that does not match today's. false when it is not an app screenshot or no UI facts were given.",
    ...demoLines.length ? [`  A screenshot of an allowed demo or example site is never outdated for being a demo site.`] : [],
    '- outdatedReason (string): what is outdated, in a few words ("" when not outdated).',
    "- matchesCaption (boolean): the image shows what the caption talks about (its subject, setting, feature or moment). A plain brand image with no claim is a match. A picture of an unrelated subject (for example a gym on a post about recording client calls) is NOT a match.",
    '- mismatchReason (string): why it does not match ("" when it matches).',
    "- screenshotReadable (boolean): when the image is or contains a screenshot of any app or website, its text is legible at phone feed size. true when there is no screenshot.",
    "- screenshotInFrame (boolean): when the image is or contains a screenshot, it is fully in frame (no page, heading, card or button cut off by the edge of the image). true when there is no screenshot.",
    `- bannedNames (array of strings): any of these names visible anywhere in the image, copied as shown ([] when none): ${bannedNamesFor(otherBrands).join(", ")}.`,
    `- showsPerson (boolean): a person (face or body, in a photo, stock image or realistic illustration) is visible${((_c = opts.allowedPeople) == null ? void 0 : _c.length) ? " other than the allowed people above" : ""}.`
  ].join("\n");
}
function parseImageVisionAnswer(text2) {
  const raw = String(text2 || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const j = JSON.parse(raw.slice(start, end + 1));
    if (typeof j.outdatedUi !== "boolean" || typeof j.matchesCaption !== "boolean") return null;
    return j;
  } catch (e) {
    return null;
  }
}
function geminiImageVisionProbe(deps) {
  const cache = /* @__PURE__ */ new Map();
  const model = deps.model || IMAGE_VISION_MODEL;
  return async function probeImageVision(post, brand) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const url = String((post.imageUrls || [])[0] || "").trim();
    if (!/^https:\/\//i.test(url)) return null;
    const ui = (brand == null ? void 0 : brand.currentUi) || null;
    const salt = ((_c = (_b = (_a = post.aiMeta) == null ? void 0 : _a.systemFix) == null ? void 0 : _b.reruns) == null ? void 0 : _c.join(",")) || "";
    const demoScreenshots = (brand == null ? void 0 : brand.demoScreenshots) || null;
    const allowedPeople = ((brand == null ? void 0 : brand.allowedPeople) || []).map((n) => String(n || "").trim()).filter(Boolean);
    const otherBrands = ((brand == null ? void 0 : brand.brandOtherBrands) || []).map((o) => String((o == null ? void 0 : o.brand) || "").trim()).filter(Boolean);
    const key = JSON.stringify([url.split("?")[0], String(post.caption || "").trim(), (ui == null ? void 0 : ui.version) || "", demoScreenshots, allowedPeople, otherBrands, salt]);
    const hit = cache.get(key);
    if (hit) return hit;
    const apiKey = deps.apiKey !== void 0 ? deps.apiKey : String(typeof process !== "undefined" && ((_d = process.env) == null ? void 0 : _d.GEMINI_API_KEY) || "").trim();
    if (!apiKey && !deps.ask) return null;
    try {
      const prompt = imageVisionPrompt(post, { brandLabel: deps.brandLabel, currentUi: ui, demoScreenshots, allowedPeople, otherBrands });
      let text2;
      if (deps.ask) text2 = await deps.ask({ url, prompt });
      else {
        const fetchImpl = deps.fetchImpl || fetch;
        const img = await fetchImpl(url, { signal: AbortSignal.timeout(1e4) });
        if (!img.ok) return null;
        const type = String(img.headers.get("content-type") || "image/jpeg").split(";")[0];
        if (!/^image\//.test(type)) return null;
        const buf = Buffer.from(await img.arrayBuffer());
        if (!buf.length || buf.length > MAX_IMAGE_BYTES) return null;
        const res = await fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
          signal: AbortSignal.timeout(25e3),
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ inlineData: { mimeType: type, data: buf.toString("base64") } }, { text: prompt }] }],
            generationConfig: { temperature: 0, maxOutputTokens: 512, responseMimeType: "application/json" }
          })
        });
        if (!res.ok) return null;
        const body = await res.json();
        text2 = (((_g = (_f = (_e = body.candidates) == null ? void 0 : _e[0]) == null ? void 0 : _f.content) == null ? void 0 : _g.parts) || []).map((p) => p.text || "").join("");
      }
      const j = parseImageVisionAnswer(text2);
      if (!j) return null;
      const out = __spreadValues(__spreadValues(__spreadValues(__spreadValues({
        url,
        screenshot: Boolean(j.screenshot),
        outdatedUi: j.outdatedUi,
        outdatedReason: String(j.outdatedReason || "").slice(0, 300),
        matchesCaption: j.matchesCaption,
        mismatchReason: String(j.mismatchReason || "").slice(0, 300),
        uiVersion: (ui == null ? void 0 : ui.version) || "",
        model
      }, typeof j.screenshotReadable === "boolean" ? { screenshotReadable: j.screenshotReadable } : {}), typeof j.screenshotInFrame === "boolean" ? { screenshotInFrame: j.screenshotInFrame } : {}), Array.isArray(j.bannedNames) ? { bannedNames: j.bannedNames.map((n) => String(n || "").trim()).filter(Boolean).slice(0, 10) } : {}), typeof j.showsPerson === "boolean" ? { showsPerson: j.showsPerson } : {});
      if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value);
      cache.set(key, out);
      return out;
    } catch (err) {
      (_h = deps.log) == null ? void 0 : _h.call(deps, `image vision probe failed: ${err instanceof Error ? err.message.slice(0, 200) : "failed"}`);
      return null;
    }
  };
}
function imageCaptionApproveProblem(post, vision) {
  const image = String((post.imageUrls || [])[0] || "").trim();
  if (!image || String(post.videoUrl || "").trim()) return "";
  if (!vision || vision.matchesCaption) return "";
  return `The image does not match the caption: ${vision.mismatchReason || "it shows something the caption does not talk about"}. Pick an image of what the caption names, or rewrite the caption to describe the image.`;
}
function imageVisionReviewFlag(post, vision) {
  const image = String((post.imageUrls || [])[0] || "").trim();
  if (!image || String(post.videoUrl || "").trim() || vision) return "";
  return "Flagged for review: the image was not compared with the caption (the vision check did not run). Look at the image before it goes out.";
}

// src/preflight-evidence.ts
function obj(v) {
  if (v && typeof v === "object" && !Array.isArray(v)) return v;
  if (typeof v === "string" && v.trim().startsWith("{")) {
    try {
      const j = JSON.parse(v);
      return j && typeof j === "object" && !Array.isArray(j) ? j : null;
    } catch (e) {
      return null;
    }
  }
  return null;
}
var str = (v) => typeof v === "string" ? v.trim() : "";
function imageEvidenceOf(meta) {
  const m = meta && typeof meta === "object" ? meta : {};
  const creditRaw = obj(m.imageCredit);
  const pool = obj(m.imagePool);
  const source = str(m.imageMixSource) || str(m.imageSource) || str(creditRaw == null ? void 0 : creditRaw.source) || str(pool == null ? void 0 : pool.source);
  const sourceUrl = str(m.imageSourceUrl) || str(m.galleryUrl) || str(m.imageOriginalUrl) || str(creditRaw == null ? void 0 : creditRaw.recycledFrom);
  const query = str(pool == null ? void 0 : pool.query) || str(creditRaw == null ? void 0 : creditRaw.query) || str(m.imageQuery);
  const credit = creditRaw ? Object.fromEntries(
    ["photographer", "photoUrl", "profileUrl", "photoId", "recycledFrom", "model"].map((k) => [k, str(creditRaw[k])]).filter(([, v]) => v)
  ) : null;
  if (!source && !sourceUrl && !query && !(credit && Object.keys(credit).length)) return null;
  return { source, sourceUrl, credit: credit && Object.keys(credit).length ? credit : null, query };
}
function deskCheckRecord(input) {
  var _a;
  const failed = input.checks.find((c) => !c.pass);
  return {
    version: 1,
    desk: input.desk,
    stage: "approve",
    at: (input.at || /* @__PURE__ */ new Date()).toISOString(),
    by: input.by,
    status: failed ? "held" : "passed",
    checks: input.checks.map((c) => __spreadValues({ id: c.id, title: c.title, pass: c.pass, reason: String(c.reason || "").slice(0, 400) }, c.skipped ? { skipped: true } : {})),
    heldReason: failed ? failed.reason : "",
    image: (_a = input.image) != null ? _a : null
  };
}
function deskChecklistRows(record) {
  var _a;
  if (!record || !Array.isArray(record.checks)) return [];
  const rows = record.checks.map((c) => ({ id: c.id, title: c.title, state: c.skipped ? "skipped" : c.pass ? "pass" : "fail", detail: c.reason || (c.pass ? "OK" : "") }));
  const img = record.image;
  if (img) {
    const who = ((_a = img.credit) == null ? void 0 : _a.photographer) ? `, credit ${img.credit.photographer}` : "";
    const q = img.query ? `, found by "${img.query}"` : "";
    rows.push({ id: "image.evidence", title: "Image on record", state: "pass", detail: `${img.source || "unknown source"}${who}${q}${img.sourceUrl ? ` (${img.sourceUrl})` : ""}` });
  }
  return rows;
}

// src/publish-now.ts
var PUBLISH_REASON_MIN = 3;
var PUBLISH_LOG_MAX = 50;
function etHour(now) {
  const h = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", hourCycle: "h23" }).format(now);
  return Number(h) % 24;
}
function socialVideoQuietHours(now = /* @__PURE__ */ new Date()) {
  const h = etHour(now);
  return h >= 23 || h < 3;
}
function isOverduePost(p, now = /* @__PURE__ */ new Date()) {
  if (p.status !== "scheduled" || !p.scheduledAt) return false;
  const t = Date.parse(p.scheduledAt);
  return Number.isFinite(t) && t <= now.getTime();
}
function lateBy(scheduledAt, now = /* @__PURE__ */ new Date()) {
  const mins = Math.max(0, Math.round((now.getTime() - Date.parse(scheduledAt)) / 6e4));
  if (mins < 60) return `${mins}m late`;
  const h = Math.floor(mins / 60);
  if (h < 48) return `${h}h ${mins % 60}m late`;
  return `${Math.floor(h / 24)}d late`;
}
var NOT_LIVE_STATES = /* @__PURE__ */ new Set(["no_link", "not_found"]);
function realPlatformId(id) {
  const v = String(id || "").trim();
  return Boolean(v) && v !== "manual" && !v.startsWith("manual:");
}
function republishEligibility(p, now = /* @__PURE__ */ new Date()) {
  var _a;
  const status = String(p.status || "");
  if (status === "failed") return { eligible: true, why: "failed", rollbackFirst: false };
  if (isOverduePost({ status, scheduledAt: (_a = p.scheduledAt) != null ? _a : null }, now)) return { eligible: true, why: "overdue", rollbackFirst: false };
  if (status !== "published" && status !== "partial") return { eligible: false };
  if (NOT_LIVE_STATES.has(String(p.verifyState || ""))) return { eligible: true, why: "not_live", rollbackFirst: true };
  if (p.verifyState === "verified" || p.verifyState === "mismatch" || p.postedByHand) return { eligible: false };
  if (p.externalId !== void 0 && !realPlatformId(p.externalId) && !String(p.externalUrl || "").trim()) {
    return { eligible: true, why: "no_link", rollbackFirst: true };
  }
  return { eligible: false };
}
function brandPublishNowCheck(input) {
  var _a, _b, _c, _d;
  const now = (_a = input.now) != null ? _a : /* @__PURE__ */ new Date();
  if (input.preflight && !input.preflight.ok) {
    return { ok: false, error: `Preflight: ${input.preflight.reason}` };
  }
  const dup = republishNoDuplicateRefusal(input.duplicate);
  if (dup) return { ok: false, error: dup };
  const status = String(input.status || "");
  if (input.byHand) {
    return { ok: false, byHand: true, error: "This channel posts through Buffer or by hand. Use Mark as posted, or Retry the handoff." };
  }
  const elig = republishEligibility(input, now);
  if (elig.eligible && elig.rollbackFirst) {
    if (input.approvedBy !== void 0 && !String(input.approvedBy || "").trim()) {
      return { ok: false, error: "Approve this post first, then publish it." };
    }
    const reason2 = String(input.reason || "").trim().slice(0, 500);
    if (reason2.length < PUBLISH_REASON_MIN) return { ok: false, error: "Add a short reason for publishing now." };
    if (input.isVideo && socialVideoQuietHours(now)) {
      return { ok: false, error: "Video does not go out from 11 PM to 3 AM Eastern. Try again after 3 AM." };
    }
    return { ok: true, kind: "republish_now", reason: reason2, why: elig.why, rollbackFirst: true };
  }
  const overdue = isOverduePost({ status, scheduledAt: (_b = input.scheduledAt) != null ? _b : null }, now);
  if ((status === "failed" || overdue) && (input.externalId !== void 0 || input.externalUrl !== void 0)) {
    const single = republishNoDuplicateRefusal(
      republishDuplicateGuard({
        networks: ["post"],
        externalPostIds: { post: String((_c = input.externalId) != null ? _c : "") },
        liveLinks: { post: String((_d = input.externalUrl) != null ? _d : "") }
      })
    );
    if (single) return { ok: false, error: single };
  }
  if (status === "draft") return { ok: false, error: "Approve this post first. Publish now is for a failed post or one whose time has passed without publishing." };
  if (status === "scheduled" && !overdue) {
    return { ok: false, error: "This post is scheduled and not due yet. It publishes at its time, or reschedule it." };
  }
  if (status !== "failed" && !overdue) {
    return { ok: false, error: "Republish now is for a post that did not publish: failed, overdue, published with no link, or not live on the platform." };
  }
  if (input.approvedBy !== void 0 && !String(input.approvedBy || "").trim()) {
    return { ok: false, error: "Approve this post first, then publish it." };
  }
  const reason = String(input.reason || "").trim().slice(0, 500);
  if (reason.length < PUBLISH_REASON_MIN) return { ok: false, error: "Add a short reason for publishing now." };
  if (input.isVideo && socialVideoQuietHours(now)) {
    return { ok: false, error: "Video does not go out from 11 PM to 3 AM Eastern. Try again after 3 AM." };
  }
  return { ok: true, kind: "republish_now", reason };
}
function readPublishLog(meta) {
  const raw = meta && Array.isArray(meta.publishLog) ? meta.publishLog : [];
  return raw.filter((e) => Boolean(e) && typeof e === "object").map((e) => __spreadValues(__spreadValues(__spreadValues({
    at: String(e.at || ""),
    actor: String(e.actor || ""),
    action: String(e.action || "")
  }, typeof e.reason === "string" ? { reason: e.reason } : {}), e.result === "ok" || e.result === "failed" || e.result === "refused" ? { result: e.result } : {}), typeof e.detail === "string" ? { detail: e.detail } : {})).filter((e) => e.at && e.action);
}
function withPublishLog(meta, entry) {
  const base = __spreadValues({}, meta || {});
  const next = __spreadValues(__spreadValues(__spreadValues({
    at: entry.at || (/* @__PURE__ */ new Date()).toISOString(),
    actor: String(entry.actor || "").slice(0, 200),
    action: entry.action
  }, entry.reason ? { reason: String(entry.reason).slice(0, 500) } : {}), entry.result ? { result: entry.result } : {}), entry.detail ? { detail: String(entry.detail).slice(0, 500) } : {});
  base.publishLog = [...readPublishLog(base), next].slice(-PUBLISH_LOG_MAX);
  return base;
}

// src/desk-log.ts
var DESK_LOG_DESKS = ["social", "blog", "seo", "outbound", "gallery", "fill", "referrals", "admin", "connections"];
var DESK_LOG_ACTIONS = [
  "fill",
  "fill_skip",
  "draft",
  "approve",
  "schedule",
  "publish_attempt",
  "platform_response",
  "retry",
  "failure",
  "blog_publish",
  "seo_change",
  "outbound_send",
  "outbound_draft",
  "gallery_capture",
  "verify",
  "rollback",
  "republish",
  "resolve",
  "note",
  "reminder",
  "disconnect"
];
var DESK_LOG_OUTCOMES = ["ok", "verified", "unverified", "mismatch", "failed", "skipped", "info"];
var DESK_LOG_PROBLEM_OUTCOMES = ["unverified", "mismatch", "failed", "skipped"];
var MAX_TEXT = 1e3;
var MAX_META = 4e3;
function redactDeskSecrets(text2) {
  return String(text2 != null ? text2 : "").replace(/\b(bearer|basic)\s+[A-Za-z0-9._~+/=-]{8,}/gi, "$1 [redacted]").replace(
    /([?&;\s"'{,]|^)((?:access_|refresh_|id_|page_)?token|api[_-]?key|apikey|key|client_secret|secret|password|passwd|authorization|signature)(["']?\s*[:=]\s*["']?)([^\s"'&,}]+)/gi,
    "$1$2$3[redacted]"
  ).replace(/([?&])(code|sig|state)=([^&\s"']+)/gi, "$1$2=[redacted]").replace(/\bEAA[A-Za-z0-9]{20,}\b/g, "[redacted]").replace(/\bAIza[0-9A-Za-z_-]{20,}/g, "[redacted]").replace(/\bya29\.[A-Za-z0-9._-]{10,}/g, "[redacted]").replace(/\b(sk|pk|rk)_(live|test)_[A-Za-z0-9]{8,}\b/g, "[redacted]").replace(/\bsk-[A-Za-z0-9_-]{16,}\b/g, "[redacted]").replace(/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{6,}\b/g, "[redacted]").replace(/\b[a-f0-9]{40,}\b/gi, "[redacted]").replace(/\b[A-Za-z0-9+/]{48,}={0,2}/g, "[redacted]");
}
var SECRET_KEY = /token|secret|password|passwd|api[_-]?key|apikey|authorization|cookie|signature|creds|credential/i;
function redactDeskMeta(meta, depth = 0) {
  if (!meta || typeof meta !== "object" || Array.isArray(meta) || depth > 4) return {};
  const out = {};
  for (const [k, v] of Object.entries(meta)) {
    if (SECRET_KEY.test(k)) continue;
    out[k] = redactValue(v, depth + 1);
  }
  return out;
}
function redactValue(v, depth) {
  if (typeof v === "string") return redactDeskSecrets(v).slice(0, MAX_TEXT);
  if (typeof v === "number" || typeof v === "boolean" || v === null) return v;
  if (Array.isArray(v)) return v.slice(0, 50).map((x) => redactValue(x, depth + 1));
  if (typeof v === "object") return redactDeskMeta(v, depth);
  return void 0;
}
function text(v, max = MAX_TEXT) {
  return redactDeskSecrets(String(v != null ? v : "")).slice(0, max);
}
function pick2(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}
var seq = 0;
function defaultId(at) {
  seq = (seq + 1) % 1e6;
  return `dle_${Date.parse(at).toString(36)}_${seq.toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
function buildDeskEvent(input, now = /* @__PURE__ */ new Date()) {
  var _a, _b, _c;
  const objectId = String((_a = input.objectId) != null ? _a : "").trim();
  if (!objectId) throw new Error("Desk log event needs an object id.");
  const at = input.at && Number.isFinite(Date.parse(input.at)) ? new Date(input.at).toISOString() : now.toISOString();
  let meta = redactDeskMeta((_b = input.meta) != null ? _b : {});
  if (JSON.stringify(meta).length > MAX_META) meta = { truncated: true };
  const code = input.responseCode;
  return {
    id: ((_c = input.id) == null ? void 0 : _c.trim()) || defaultId(at),
    at,
    actor: text(input.actor || "system", 200),
    brand: text(input.brand, 120),
    workspaceId: text(input.workspaceId, 120),
    desk: pick2(input.desk, DESK_LOG_DESKS, "admin"),
    action: pick2(input.action, DESK_LOG_ACTIONS, "note"),
    outcome: pick2(input.outcome, DESK_LOG_OUTCOMES, "info"),
    objectId: text(objectId, 200),
    channel: text(input.channel, 60),
    request: text(input.request, 500),
    responseCode: typeof code === "number" && Number.isFinite(code) ? Math.trunc(code) : null,
    platformPostId: text(input.platformPostId, 200),
    platformUrl: safeUrl(input.platformUrl),
    error: text(input.error),
    meta,
    refEventId: text(input.refEventId, 200)
  };
}
function safeUrl(v) {
  const s = String(v != null ? v : "").trim();
  if (!/^https?:\/\//i.test(s)) return "";
  return redactDeskSecrets(s).slice(0, 500);
}
function deskLogSchemaSql(table = "staff_desk_events") {
  if (!/^[a-z][a-z0-9_]*$/.test(table)) throw new Error("Invalid desk log table name");
  return `create table if not exists ${table} (
  id text primary key,
  at timestamptz not null default now(),
  actor text not null default '',
  brand text not null default '',
  workspace_id text not null default '',
  desk text not null,
  action text not null,
  outcome text not null,
  object_id text not null,
  channel text not null default '',
  request text not null default '',
  response_code int,
  platform_post_id text not null default '',
  platform_url text not null default '',
  error text not null default '',
  meta jsonb not null default '{}'::jsonb,
  ref_event_id text not null default ''
);
create index if not exists ${table}_at_idx on ${table} (at desc);
create index if not exists ${table}_object_idx on ${table} (workspace_id, object_id, at desc);
create index if not exists ${table}_outcome_idx on ${table} (outcome, at desc);`;
}
function deskEventLabel(e) {
  const what = e.action.replace(/_/g, " ");
  const where = e.channel ? `${e.channel} ` : e.desk === "social" ? "" : `${e.desk} `;
  return `${where}${what}: ${e.outcome}`.replace(/^\w/, (c) => c.toUpperCase());
}
var NON_VERIFIED_DESKS = ["blog", "seo", "outbound", "gallery", "fill"];
var DESK_STEPS = ["drafted", "approved", "scheduled", "published", "sent", "failed", "skipped"];
var STEP_ACTION = {
  blog: { drafted: "draft", approved: "approve", scheduled: "schedule", published: "blog_publish", sent: "blog_publish" },
  seo: { drafted: "draft", approved: "approve", scheduled: "schedule", published: "seo_change", sent: "seo_change" },
  outbound: { drafted: "outbound_draft", approved: "approve", scheduled: "schedule", published: "outbound_send", sent: "outbound_send" },
  gallery: { drafted: "draft", approved: "approve", scheduled: "schedule", published: "gallery_capture", sent: "gallery_capture" },
  fill: { drafted: "fill", approved: "approve", scheduled: "schedule", published: "fill", sent: "fill" },
  social: { drafted: "draft", approved: "approve", scheduled: "schedule", published: "publish_attempt", sent: "publish_attempt" },
  referrals: { drafted: "draft", approved: "approve", scheduled: "schedule", published: "publish_attempt", sent: "publish_attempt" },
  admin: {},
  connections: {}
};
function deskStep(desk, step, input) {
  var _b, _c, _d, _e;
  const _a = input, { of, reason } = _a, rest = __objRest(_a, ["of", "reason"]);
  const map = (_b = STEP_ACTION[desk]) != null ? _b : {};
  const problem = step === "failed" || step === "skipped";
  const base = problem ? of || (desk === "outbound" ? "sent" : "published") : step;
  const action = problem && desk === "fill" && step === "skipped" ? "fill_skip" : (_c = map[base]) != null ? _c : problem ? "failure" : "note";
  const outcome = problem ? step : step === "approved" || step === "scheduled" ? "info" : "ok";
  const why = String((_d = reason != null ? reason : input.error) != null ? _d : "").trim();
  return __spreadProps(__spreadValues({}, rest), {
    desk,
    action,
    outcome,
    error: problem ? why || "No reason given" : rest.error,
    meta: __spreadProps(__spreadValues({}, (_e = rest.meta) != null ? _e : {}), { step, clears: action })
  });
}
function openDeskDiscrepancies(events) {
  var _a;
  const byObject = /* @__PURE__ */ new Map();
  for (const e of events) {
    const key = `${e.workspaceId}|${e.objectId}`;
    const list = byObject.get(key);
    if (list) list.push(e);
    else byObject.set(key, [e]);
  }
  const out = [];
  for (const list of byObject.values()) {
    list.sort((a, b) => Date.parse(a.at) - Date.parse(b.at) || a.id.localeCompare(b.id));
    let open = null;
    let attempts = 0;
    for (const e of list) {
      if (e.action === "resolve" || e.outcome === "verified") {
        open = null;
        attempts = 0;
      } else if (DESK_LOG_PROBLEM_OUTCOMES.includes(e.outcome)) {
        open = e;
        attempts += 1;
      } else if (e.outcome === "ok" && (e.action === "blog_publish" || e.action === "seo_change" || e.action === "outbound_send" || e.action === "gallery_capture" || e.action === "fill" || e.action === ((_a = e.meta) == null ? void 0 : _a.clears) && NON_VERIFIED_DESKS.includes(e.desk))) {
        open = null;
        attempts = 0;
      }
    }
    if (open) out.push({ event: open, attempts, kind: open.outcome });
  }
  return out.sort((a, b) => Date.parse(b.event.at) - Date.parse(a.event.at));
}
function deskDailyCounts(events, timeZone = "America/New_York") {
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
  const map = /* @__PURE__ */ new Map();
  for (const e of events) {
    const t = Date.parse(e.at);
    if (!Number.isFinite(t)) continue;
    const day = fmt.format(new Date(t));
    let row = map.get(day);
    if (!row) {
      row = { day, total: 0, ok: 0, verified: 0, unverified: 0, mismatch: 0, failed: 0, skipped: 0, info: 0 };
      map.set(day, row);
    }
    row.total += 1;
    row[e.outcome] += 1;
  }
  return [...map.values()].sort((a, b) => b.day.localeCompare(a.day));
}
function filterDeskEvents(events, f) {
  var _a;
  const q = (_a = f.q) == null ? void 0 : _a.trim().toLowerCase();
  const since = f.sinceIso ? Date.parse(f.sinceIso) : NaN;
  return events.filter(
    (e) => (!f.workspaceId || e.workspaceId === f.workspaceId) && (!f.brand || e.brand === f.brand) && (!f.desk || e.desk === f.desk) && (!f.outcome || e.outcome === f.outcome) && (!f.objectId || e.objectId === f.objectId) && (!Number.isFinite(since) || Date.parse(e.at) >= since) && (!q || [e.objectId, e.request, e.error, e.platformUrl, e.channel, e.actor].some((s) => s.toLowerCase().includes(q)))
  );
}
function galleryCaptureHealth(events, now, windowMs = 24 * 60 * 60 * 1e3) {
  let successes = 0;
  let failures = 0;
  for (const e of events) {
    if (e.action !== "gallery_capture") continue;
    const t = Date.parse(e.at);
    if (!Number.isFinite(t) || t > now || now - t > windowMs) continue;
    if (e.outcome === "ok" || e.outcome === "verified") successes += 1;
    else if (e.outcome === "failed" || e.outcome === "skipped") failures += 1;
  }
  const total = successes + failures;
  return { successes, failures, total, successRate: total ? successes / total : null, alert: failures >= 3 && successes === 0 };
}

// src/verify.ts
var HASHTAG = /#[\p{L}\p{N}_]+/gu;
function normalizeCaption(text2) {
  return String(text2 || "").replace(/https?:\/\/\S+/g, " ").replace(HASHTAG, " ").replace(/[​-‍﻿]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim().toLowerCase();
}
function duplicateHashtags(text2) {
  var _a;
  const seen = /* @__PURE__ */ new Map();
  for (const m of String(text2 || "").matchAll(HASHTAG)) {
    const k = m[0].toLowerCase();
    seen.set(k, ((_a = seen.get(k)) != null ? _a : 0) + 1);
  }
  return [...seen.entries()].filter(([, n]) => n > 1).map(([k]) => k);
}
function words(s) {
  return s.split(" ").filter(Boolean);
}
function captionOverlap(approved, live) {
  const a = words(normalizeCaption(approved));
  if (!a.length) return 1;
  const b = new Set(words(normalizeCaption(live)));
  return a.filter((w) => b.has(w)).length / a.length;
}
var CAPTION_MATCH_MIN = 0.85;
function aspect(m) {
  return m.width && m.height ? m.width / m.height : null;
}
function mediaProblems(approved, live) {
  if (!approved.length || !live) return [];
  if (!live.length) return ["The platform shows no media, but the approved post has media."];
  const out = [];
  const n = Math.min(approved.length, live.length);
  for (let i = 0; i < n; i++) {
    const a = approved[i];
    const b = live[i];
    if (a.hash && b.hash) {
      if (!sameMediaHash(a.hash, b.hash)) out.push(`Media ${i + 1} on the platform is not the approved image.`);
      continue;
    }
    const ra = aspect(a);
    const rb = aspect(b);
    if (ra && rb && Math.abs(ra - rb) / ra > 0.02) {
      out.push(`Media ${i + 1} on the platform is ${b.width}x${b.height}, approved ${a.width}x${a.height}.`);
    }
  }
  if (live.length < approved.length) out.push(`The platform shows ${live.length} of ${approved.length} approved media.`);
  return out;
}
function averageHash(gray8x8) {
  if (gray8x8.length !== 64) throw new Error("averageHash needs 64 grayscale values (8x8).");
  let sum = 0;
  for (let i = 0; i < 64; i++) sum += gray8x8[i];
  const mean = sum / 64;
  let hex = "";
  for (let i = 0; i < 64; i += 4) {
    let nibble = 0;
    for (let j = 0; j < 4; j++) nibble = nibble << 1 | (gray8x8[i + j] > mean ? 1 : 0);
    hex += nibble.toString(16);
  }
  return `ahash:${hex}`;
}
function averageHashDistance(a, b) {
  var _a, _b;
  const x = (_a = /^ahash:([0-9a-f]{16})$/.exec(a)) == null ? void 0 : _a[1];
  const y = (_b = /^ahash:([0-9a-f]{16})$/.exec(b)) == null ? void 0 : _b[1];
  if (!x || !y) return 64;
  let d = 0;
  for (let i = 0; i < 16; i++) {
    let v = parseInt(x[i], 16) ^ parseInt(y[i], 16);
    while (v) {
      d += v & 1;
      v >>= 1;
    }
  }
  return d;
}
var AVERAGE_HASH_MAX_DISTANCE = 10;
function sameMediaHash(a, b) {
  if (a.startsWith("ahash:") && b.startsWith("ahash:")) return averageHashDistance(a, b) <= AVERAGE_HASH_MAX_DISTANCE;
  return a === b;
}
function assessPublishedPost(post, observed) {
  const permalink = (observed == null ? void 0 : observed.permalink) || "";
  if (!post.externalId && !post.externalUrl) {
    return {
      state: "no_link",
      reasons: ["Staff marked this published, but there is no platform id or link to check. Published (no link) is not success."],
      permalink: "",
      observed
    };
  }
  if (!observed) {
    return { state: "unverifiable", reasons: ["No lookup is available for this channel."], permalink: "", observed };
  }
  if (observed.error && !observed.found && !isNotFoundCode(observed.code)) {
    return { state: "unverifiable", reasons: [observed.error], permalink: "", observed };
  }
  if (observed.processing) {
    return { state: "pending", reasons: ["The platform is still processing this post."], permalink, observed };
  }
  if (!observed.found) {
    const why = observed.bufferStatus ? `Buffer status is "${observed.bufferStatus}"; the post never went out.` : "The platform says this post does not exist.";
    return { state: "not_found", reasons: [why], permalink: "", observed };
  }
  const reasons = [];
  if (!permalink) reasons.push("The platform returned no permalink.");
  if (observed.caption !== void 0) {
    const dups = duplicateHashtags(observed.caption);
    if (dups.length) reasons.push(`Hashtags appear twice on the platform: ${dups.slice(0, 6).join(" ")}.`);
    const overlap = captionOverlap(post.caption, observed.caption);
    if (overlap < CAPTION_MATCH_MIN) reasons.push(`The caption on the platform differs from the approved caption (${Math.round(overlap * 100)}% match).`);
  }
  reasons.push(...mediaProblems(post.media, observed.media));
  return { state: reasons.length ? "mismatch" : "verified", reasons, permalink, observed };
}
function isNotFoundCode(code) {
  return code === 404 || code === 410 || code === 100;
}
function isFalsePublished(result) {
  return result.state === "no_link" || result.state === "not_found";
}
var VERIFY_ROLLBACK_CAP = 3;
function nyDay(iso2) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(
    typeof iso2 === "string" ? new Date(iso2) : iso2
  );
}
function planFalsePublishedRollback(opts) {
  var _a, _b, _c;
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const attempt = (opts.post.rollbacks || 0) + 1;
  if (attempt > ((_b = opts.cap) != null ? _b : VERIFY_ROLLBACK_CAP)) return { action: "cap_reached", attempt };
  const lead = Math.max(0, Math.min(30, (_c = opts.leadMinutes) != null ? _c : 5));
  const soon = new Date(now.getTime() + lead * 6e4).toISOString();
  const sameDay = opts.post.scheduledAt ? nyDay(opts.post.scheduledAt) === nyDay(now) : false;
  if (sameDay || !opts.nextOpenSlot) return { action: "republish_now", scheduledAt: soon, attempt };
  return { action: "next_open_slot", scheduledAt: opts.nextOpenSlot, attempt };
}
async function getJson(fetchImpl, url, headers = {}) {
  try {
    const res = await fetchImpl(url, { headers });
    const body = await res.json().catch(() => ({}));
    return { status: res.status, body, error: "" };
  } catch (err) {
    return { status: 0, body: {}, error: err instanceof Error ? err.message : String(err) };
  }
}
function graphError(body) {
  const e = body.error;
  return e ? { code: typeof e.code === "number" ? e.code : null, message: String(e.message || "Graph API error") } : null;
}
async function lookupFacebookPost(id, token, fetchImpl = fetch) {
  const url = `https://graph.facebook.com/${META_GRAPH_VERSION}/${encodeURIComponent(id)}?fields=permalink_url,message,full_picture,is_published`;
  const r = await getJson(fetchImpl, url, { Authorization: `Bearer ${token}` });
  const err = graphError(r.body);
  if (r.status === 0) return { found: false, code: null, error: r.error || "Network error" };
  if (err) return { found: false, code: err.code === 100 || r.status === 404 ? 404 : r.status, error: err.message };
  return {
    found: r.body.is_published !== false,
    permalink: String(r.body.permalink_url || ""),
    caption: String(r.body.message || ""),
    media: r.body.full_picture ? [{ url: String(r.body.full_picture), kind: "image" }] : [],
    code: r.status
  };
}
async function lookupInstagramMedia(id, token, fetchImpl = fetch) {
  const url = `https://graph.facebook.com/${META_GRAPH_VERSION}/${encodeURIComponent(id)}?fields=permalink,caption,media_type,media_url,thumbnail_url`;
  const r = await getJson(fetchImpl, url, { Authorization: `Bearer ${token}` });
  const err = graphError(r.body);
  if (r.status === 0) return { found: false, code: null, error: r.error || "Network error" };
  if (err) return { found: false, code: err.code === 100 || r.status === 404 ? 404 : r.status, error: err.message };
  const type = String(r.body.media_type || "");
  const mediaUrl = String(r.body.media_url || r.body.thumbnail_url || "");
  return {
    found: true,
    permalink: String(r.body.permalink || ""),
    caption: String(r.body.caption || ""),
    media: mediaUrl ? [{ url: mediaUrl, kind: type === "VIDEO" || type === "REELS" ? "video" : "image" }] : [],
    code: r.status
  };
}
async function lookupYouTubeVideo(id, creds, fetchImpl = fetch) {
  var _a, _b, _c, _d;
  const key = creds.apiKey ? `&key=${encodeURIComponent(creds.apiKey)}` : "";
  const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,status,processingDetails&id=${encodeURIComponent(id)}${key}`;
  const r = await getJson(fetchImpl, url, creds.accessToken ? { Authorization: `Bearer ${creds.accessToken}` } : {});
  if (r.status === 0) return { found: false, code: null, error: r.error || "Network error" };
  if (r.status >= 400) return { found: false, code: r.status, error: `YouTube returned ${r.status}.` };
  const item = (_a = r.body.items) == null ? void 0 : _a[0];
  if (!item) return { found: false, code: 404 };
  const upload = String(((_b = item.status) == null ? void 0 : _b.uploadStatus) || "");
  if (upload === "rejected" || upload === "failed" || upload === "deleted") return { found: false, code: 410, error: `YouTube upload status is ${upload}.` };
  return {
    found: true,
    processing: upload === "uploaded",
    permalink: `https://www.youtube.com/watch?v=${id}`,
    caption: `${String(((_c = item.snippet) == null ? void 0 : _c.title) || "")}
${String(((_d = item.snippet) == null ? void 0 : _d.description) || "")}`,
    code: r.status
  };
}
async function lookupBufferPost(id, lookup) {
  const r = await lookup(id).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : String(err) }));
  if (!r.ok) return { found: false, code: null, error: r.error };
  const status = r.status.toLowerCase();
  if (status === "sent" && !r.error) return { found: true, permalink: r.externalUrl || "", bufferStatus: r.status, code: 200 };
  if (status === "sending" || status === "scheduled" || status === "buffer" || status === "draft" || status === "needs_approval") {
    return { found: false, processing: true, bufferStatus: r.status, code: 200 };
  }
  return { found: false, bufferStatus: r.status, code: 404, error: r.error || void 0 };
}
function verifyTarget(post) {
  const raw = String(post.externalId || "").trim();
  if (raw.startsWith("buffer:")) return { id: raw.slice(7), viaBuffer: true };
  if (raw) return { id: raw, viaBuffer: false };
  const yt = /(?:youtu\.be\/|[?&]v=|\/shorts\/)([A-Za-z0-9_-]{6,})/.exec(post.externalUrl || "");
  if (yt && post.channel === "youtube") return { id: yt[1], viaBuffer: false };
  return null;
}
async function observePublishedPost(post, creds, fetchImpl = fetch) {
  const target = verifyTarget(post);
  if (!target || !creds) return null;
  if (target.viaBuffer || creds.provider === "buffer") {
    return creds.provider === "buffer" ? lookupBufferPost(target.id, creds.lookup) : null;
  }
  if (creds.provider === "meta") {
    if (post.channel === "instagram") return lookupInstagramMedia(target.id, creds.pageAccessToken, fetchImpl);
    if (post.channel === "facebook") return lookupFacebookPost(target.id, creds.pageAccessToken, fetchImpl);
    return null;
  }
  if (creds.provider === "youtube" && post.channel === "youtube") return lookupYouTubeVideo(target.id, creds, fetchImpl);
  return null;
}

// src/verify-run.ts
var VERIFY_DEFAULT_WINDOW_HOURS = 48;
var VERIFY_BACKFILL_DAYS = 14;
var VERIFY_GRACE_MINUTES = 10;
function outcomeFor(result) {
  if (result.state === "verified") return "verified";
  if (result.state === "mismatch") return "mismatch";
  if (result.state === "no_link" || result.state === "not_found") return "unverified";
  return "info";
}
async function runPublishVerifier(opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const hours = opts.backfill ? VERIFY_BACKFILL_DAYS * 24 : (_b = opts.windowHours) != null ? _b : VERIFY_DEFAULT_WINDOW_HOURS;
  const sinceIso = new Date(now.getTime() - hours * 36e5).toISOString();
  const untilIso = new Date(now.getTime() - VERIFY_GRACE_MINUTES * 6e4).toISOString();
  const posts = await opts.store.listForVerify({ sinceIso, untilIso, limit: (_c = opts.limit) != null ? _c : 50 });
  const sum = {
    checked: 0,
    verified: 0,
    mismatch: 0,
    falsePublished: 0,
    rolledBack: 0,
    capReached: 0,
    pending: 0,
    unverifiable: 0,
    events: []
  };
  let current = null;
  const write = async (input) => {
    var _a2;
    const e = buildDeskEvent(__spreadProps(__spreadValues({ actor: "system:verifier", brand: (current == null ? void 0 : current.brand) || opts.brand }, input), { desk: (_a2 = input.desk) != null ? _a2 : "social" }), now);
    await opts.log.append(e);
    sum.events.push(e);
    if (opts.notify && ["unverified", "mismatch", "failed"].includes(e.outcome)) await opts.notify(e);
    return e;
  };
  for (const post of posts) {
    current = post;
    sum.checked += 1;
    const creds = await opts.store.credsFor(post).catch(() => null);
    let observed = await observePublishedPost(post, creds, (_d = opts.fetch) != null ? _d : fetch);
    if (observed && opts.store.enrichObservation) observed = await opts.store.enrichObservation(observed).catch(() => observed);
    const result = assessPublishedPost(post, observed);
    await opts.store.saveVerify(post, result);
    if (result.state === "pending") {
      sum.pending += 1;
      continue;
    }
    if (result.state === "unverifiable") sum.unverifiable += 1;
    if (result.state === "verified") sum.verified += 1;
    if (result.state === "mismatch") sum.mismatch += 1;
    const falsePublished = isFalsePublished(result);
    if (falsePublished) sum.falsePublished += 1;
    if (post.lastVerifyState === result.state && !falsePublished) continue;
    const verifyEvent = await write({
      action: "verify",
      outcome: outcomeFor(result),
      workspaceId: post.workspaceId,
      objectId: post.id,
      channel: post.channel,
      request: `Verify ${post.channel} post scheduled ${(_e = post.scheduledAt) != null ? _e : "unknown"}`,
      responseCode: (_f = observed == null ? void 0 : observed.code) != null ? _f : null,
      platformPostId: post.externalId,
      platformUrl: result.permalink || post.externalUrl,
      error: result.state === "verified" ? "" : result.reasons.join(" "),
      meta: {
        state: result.state,
        reasons: result.reasons,
        bufferStatus: (_g = observed == null ? void 0 : observed.bufferStatus) != null ? _g : "",
        observedCaption: (_i = (_h = observed == null ? void 0 : observed.caption) == null ? void 0 : _h.slice(0, 600)) != null ? _i : "",
        observedMedia: (_j = observed == null ? void 0 : observed.media) != null ? _j : []
      }
    });
    if (!falsePublished) continue;
    const plan = planFalsePublishedRollback({
      post,
      now,
      nextOpenSlot: await opts.store.nextOpenSlot(post).catch(() => null)
    });
    if (plan.action === "cap_reached") {
      sum.capReached += 1;
      await write({
        action: "rollback",
        outcome: "failed",
        workspaceId: post.workspaceId,
        objectId: post.id,
        channel: post.channel,
        request: "Automatic rollback and republish",
        error: `Stopped after ${plan.attempt - 1} automatic rollbacks. Check the channel, then use Roll back and republish or Resolve.`,
        meta: { plan },
        refEventId: verifyEvent.id
      });
      continue;
    }
    if (!opts.autoRollback) {
      await write({
        action: "note",
        outcome: "info",
        workspaceId: post.workspaceId,
        objectId: post.id,
        channel: post.channel,
        request: "Automatic rollback is off on this deploy; Roll back and republish is available on this entry.",
        meta: { plan },
        refEventId: verifyEvent.id
      });
      continue;
    }
    await applyRollback({ post, plan, store: opts.store, write, refEventId: verifyEvent.id, actor: "system:verifier" });
    sum.rolledBack += 1;
  }
  return sum;
}
async function applyRollback(opts) {
  var _a, _b, _c;
  const { post, plan } = opts;
  const ok = await opts.store.rollbackToApproved(post, { scheduledAt: plan.scheduledAt, attempt: plan.attempt });
  await opts.write({
    actor: opts.actor,
    action: "rollback",
    outcome: ok ? "info" : "failed",
    workspaceId: post.workspaceId,
    objectId: post.id,
    channel: post.channel,
    request: "Roll back to Approved (not published): cleared published time, external id and link",
    error: ok ? "" : "The row is no longer published, so nothing was rolled back.",
    platformPostId: post.externalId,
    platformUrl: post.externalUrl,
    meta: { attempt: plan.attempt, previousPublishedAt: post.publishedAt, note: (_a = opts.note) != null ? _a : "" },
    refEventId: (_b = opts.refEventId) != null ? _b : ""
  });
  if (!ok) return false;
  await opts.write({
    actor: opts.actor,
    action: "republish",
    outcome: "info",
    workspaceId: post.workspaceId,
    objectId: post.id,
    channel: post.channel,
    request: plan.action === "republish_now" ? `Republish now (scheduled earlier today, New York): queued for ${plan.scheduledAt}` : `Republish at the next open slot: ${plan.scheduledAt}`,
    meta: { attempt: plan.attempt, scheduledAt: plan.scheduledAt, rule: plan.action },
    refEventId: (_c = opts.refEventId) != null ? _c : ""
  });
  return true;
}
function loggedSchedulerStore(store, log, ctx) {
  const claimed = /* @__PURE__ */ new Map();
  const write = async (input) => {
    var _a, _b, _c;
    const p = claimed.get(input.objectId);
    const brand = p && ((_a = ctx.brandFor) == null ? void 0 : _a.call(ctx, p)) || ctx.brand;
    try {
      await log.append(buildDeskEvent(__spreadProps(__spreadValues({ actor: "system:scheduler", brand }, input), { desk: (_c = (_b = input.desk) != null ? _b : ctx.desk) != null ? _c : "social" })));
    } catch (e) {
    }
  };
  const ws = (id) => {
    const p = claimed.get(id);
    return p && ctx.workspaceFor ? ctx.workspaceFor(p) : "";
  };
  return __spreadProps(__spreadValues(__spreadValues({}, store.heldAlerts ? { heldAlerts: true } : {}), store.reslotPastDue ? { reslotPastDue: (o) => store.reslotPastDue(o) } : {}), {
    async claimDue(limit) {
      var _a, _b, _c, _d;
      const due = await store.claimDue(limit);
      for (const p of due) {
        claimed.set(p.id, p);
        await write({
          action: "publish_attempt",
          outcome: "info",
          workspaceId: (_b = (_a = ctx.workspaceFor) == null ? void 0 : _a.call(ctx, p)) != null ? _b : "",
          objectId: p.id,
          channel: p.channel,
          request: `Publish ${p.channel} ${(_c = p.format) != null ? _c : ""} (attempt ${p.attempts})`.replace(/\s+/g, " "),
          meta: { attempt: p.attempts, media: ((_d = p.imageUrls) != null ? _d : []).length + (p.videoUrl ? 1 : 0) }
        });
      }
      return due;
    },
    resolveCredentials: (post) => store.resolveCredentials(post),
    async markPublished(id, result) {
      var _a, _b, _c, _d;
      await store.markPublished(id, result);
      const p = claimed.get(id);
      await write({
        action: "platform_response",
        outcome: "ok",
        workspaceId: ws(id),
        objectId: id,
        channel: (_a = p == null ? void 0 : p.channel) != null ? _a : "",
        request: "Platform accepted the post (not Verified until the verifier finds it live)",
        responseCode: 200,
        platformPostId: result.externalId,
        platformUrl: (_b = result.url) != null ? _b : "",
        meta: __spreadValues(__spreadValues({
          visibility: result.visibility
        }, ((_c = result.warnings) == null ? void 0 : _c.length) ? { warnings: result.warnings } : {}), ((_d = result.notes) == null ? void 0 : _d.length) ? { notes: result.notes } : {})
      });
    },
    async markFailed(id, failure) {
      var _a, _b;
      await store.markFailed(id, failure);
      const p = claimed.get(id);
      await write({
        action: failure.retryInMinutes === null ? "failure" : "retry",
        outcome: "failed",
        workspaceId: ws(id),
        objectId: id,
        channel: (_a = p == null ? void 0 : p.channel) != null ? _a : "",
        request: failure.hold ? "Held for an operator fix by the pre-publish check (nothing was sent)" : failure.retryInMinutes === null ? "Publish failed" : `Publish failed; retry in ${failure.retryInMinutes} minutes`,
        error: failure.message,
        platformPostId: (_b = failure.externalId) != null ? _b : "",
        meta: __spreadValues({ code: failure.code, retryInMinutes: failure.retryInMinutes }, failure.hold ? { held: true, fields: failure.hold.flags.map((f) => f.field) } : {})
      });
    },
    release: store.release ? async (id) => {
      var _a;
      await store.release(id);
      const p = claimed.get(id);
      await write({
        action: "note",
        outcome: "info",
        workspaceId: ws(id),
        objectId: id,
        channel: (_a = p == null ? void 0 : p.channel) != null ? _a : "",
        request: "Run time budget reached; post released back to scheduled for the next run"
      });
    } : void 0
  });
}
var VERIFY_ON_OPEN_MIN_INTERVAL_MS = 5 * 6e4;
var VERIFY_ON_OPEN_WAIT_MS = 2e4;
var TIMED_OUT = /* @__PURE__ */ Symbol("timed-out");
var openRuns = /* @__PURE__ */ new Map();
async function verifyOnDeskOpen(key, run, opts = {}) {
  var _a, _b;
  const now = (_a = opts.now) != null ? _a : Date.now();
  const prev = openRuns.get(key);
  if (prev == null ? void 0 : prev.running) return { ran: false, skipped: "running", result: null, timedOut: false };
  if (!opts.backfill && prev && now - prev.at < ((_b = opts.minIntervalMs) != null ? _b : VERIFY_ON_OPEN_MIN_INTERVAL_MS)) {
    return { ran: false, skipped: "recent", result: null, timedOut: false };
  }
  const state = { at: now, running: null };
  openRuns.set(key, state);
  let error;
  const running = Promise.resolve().then(run).catch((err) => {
    error = err instanceof Error ? err.message : String(err);
    return null;
  }).finally(() => {
    state.running = null;
  });
  state.running = running;
  let timer;
  const timeout = new Promise((resolve) => {
    var _a2;
    timer = setTimeout(() => resolve(TIMED_OUT), (_a2 = opts.waitMs) != null ? _a2 : VERIFY_ON_OPEN_WAIT_MS);
  });
  const out = await Promise.race([running, timeout]);
  if (timer) clearTimeout(timer);
  if (out === TIMED_OUT) return { ran: true, result: null, timedOut: true };
  return __spreadValues({ ran: true, result: out != null ? out : null, timedOut: false }, error ? { error } : {});
}
function resetVerifyOnDeskOpen() {
  openRuns.clear();
}

export {
  preflightGlobalFixMarker,
  preflightGlobalFixCardDone,
  createPreflightCardFiler,
  createBoardAlertSink,
  runAlertPathSelfTest,
  checkBrandCardPresent,
  runAlertPathChecks,
  postBoardActivityCard,
  META_GRAPH_VERSION,
  META_PUBLISH_SCOPES,
  META_MESSENGER_SCOPES,
  META_INSTAGRAM_DM_SCOPES,
  META_MESSENGER_WEBHOOK_FIELDS,
  META_INSTAGRAM_WEBHOOK_FIELDS,
  metaOAuthUrl,
  exchangeMetaCode,
  listMetaPages,
  metaPagesFromToken,
  facebookAdapter,
  instagramAdapter,
  SOCIAL_AUTO_FIX_MAX,
  socialAutoFixCount,
  gateBeforeSocialSend,
  SOCIAL_PAST_DUE_GRACE_MINUTES,
  SOCIAL_PAST_DUE_GRACE_MS,
  SOCIAL_PAST_DUE_REASON,
  SOCIAL_PAST_DUE_CHANNELS,
  SOCIAL_PAST_DUE_CATCH_UP_CHANNELS,
  SOCIAL_PAST_DUE_HORIZON_DAYS,
  socialPastDueChannel,
  socialPostPastDue,
  socialPastDueSlot,
  planPastDueReslots,
  socialPastDueLogEntry,
  SOCIAL_UNVERIFIED_CODE,
  platformPostProof,
  socialRowPublishVerdict,
  LIVE_LINK_GRACE_MINUTES,
  platformPostUrl,
  withPlatformPostUrl,
  storedLiveLink,
  liveLinkOverdue,
  bufferSentLinkState,
  planLiveLinkBackfill,
  republishDuplicateGuard,
  BUFFER_FREE_CHANNEL_CAP,
  BUFFER_FREE_QUEUE_CAP,
  BUFFER_FREE_USER_CAP,
  BUFFER_FREE_LIFETIME_PER_NETWORK,
  BUFFER_FREE_DAILY_REQUESTS,
  BUFFER_FREE_15_MIN_REQUESTS,
  BUFFER_POLL_INTERVAL_MS,
  BUFFER_POLL_STATUSES,
  BUFFER_MAX_SEND_ATTEMPTS,
  BUFFER_RETRY_BASE_MS,
  BUFFER_ACCOUNTS,
  BUFFER_OWNER_WORKSPACE,
  isBufferChannelKind,
  isBufferOwner,
  bufferAccount,
  normalizeBufferWorkspace,
  bufferCutoverKey,
  bufferSlot,
  bufferOwnerForWorkspace,
  canManageBufferConnection,
  visibleBufferChannels,
  assertBufferAccountsFitFree,
  bufferCutoverOn,
  bufferPollRequestsPerDay,
  bufferHandoffLabel,
  bufferFleetCounts,
  bufferFleetReportLines,
  bufferRollback,
  bufferConnectionSteps,
  bufferOwnsChannel,
  withoutBufferOwnedRows,
  appClientKeyName,
  safeConnectionIdentity,
  connectionExpiry,
  connectionDirectoryRow,
  parseConnectionDirectoryRows,
  connectionInvalidated,
  connectionInvalidationEvents,
  withoutBufferOwnedConnections,
  buildConnectionDirectory,
  bufferMediaProblem,
  bufferRetryDelayMs,
  selectBufferSends,
  claimBufferSend,
  applyBufferCreateResult,
  classifyBufferRemote,
  applyBufferPollStatus,
  applyBufferPollNodes,
  buildBufferCreateInput,
  bufferPilotPreview,
  bufferQueueRoom,
  bufferWorkspaceChannel,
  AF_TIKTOK_SKIP_IDS,
  dedupeGbpIdenticalText,
  bufferDueAtForSend,
  planPastDueCatchUp,
  nextOpenDailySlots,
  planBufferSwitchDryRun,
  toCatchUpQueuePost,
  SOCIAL_BANNED_BRANDING,
  bannedBrandingHits,
  squashName,
  allowedDemoScreenshots,
  peopleRuleLine,
  bannedNamesFor,
  demoScreenshotRuleLines,
  IMAGE_VISION_MODEL,
  imageVisionPrompt,
  parseImageVisionAnswer,
  geminiImageVisionProbe,
  imageCaptionApproveProblem,
  imageVisionReviewFlag,
  imageEvidenceOf,
  deskCheckRecord,
  deskChecklistRows,
  PUBLISH_REASON_MIN,
  PUBLISH_LOG_MAX,
  socialVideoQuietHours,
  isOverduePost,
  lateBy,
  republishEligibility,
  brandPublishNowCheck,
  readPublishLog,
  withPublishLog,
  DESK_LOG_DESKS,
  DESK_LOG_ACTIONS,
  DESK_LOG_OUTCOMES,
  DESK_LOG_PROBLEM_OUTCOMES,
  redactDeskSecrets,
  redactDeskMeta,
  buildDeskEvent,
  deskLogSchemaSql,
  deskEventLabel,
  DESK_STEPS,
  deskStep,
  openDeskDiscrepancies,
  deskDailyCounts,
  filterDeskEvents,
  galleryCaptureHealth,
  normalizeCaption,
  duplicateHashtags,
  captionOverlap,
  CAPTION_MATCH_MIN,
  mediaProblems,
  averageHash,
  averageHashDistance,
  AVERAGE_HASH_MAX_DISTANCE,
  assessPublishedPost,
  isFalsePublished,
  VERIFY_ROLLBACK_CAP,
  planFalsePublishedRollback,
  lookupFacebookPost,
  lookupInstagramMedia,
  lookupYouTubeVideo,
  lookupBufferPost,
  verifyTarget,
  observePublishedPost,
  VERIFY_DEFAULT_WINDOW_HOURS,
  VERIFY_BACKFILL_DAYS,
  VERIFY_GRACE_MINUTES,
  runPublishVerifier,
  applyRollback,
  loggedSchedulerStore,
  VERIFY_ON_OPEN_MIN_INTERVAL_MS,
  VERIFY_ON_OPEN_WAIT_MS,
  verifyOnDeskOpen,
  resetVerifyOnDeskOpen
};
