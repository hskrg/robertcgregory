import {
  SOCIAL_UNVERIFIED_CODE,
  applyRollback,
  buildConnectionDirectory,
  buildDeskEvent,
  deskDailyCounts,
  deskLogSchemaSql,
  imageEvidenceOf,
  imageVisionReviewFlag,
  nextOpenDailySlots,
  openDeskDiscrepancies,
  planFalsePublishedRollback,
  platformPostProof,
  storedLiveLink,
  withPlatformPostUrl,
  withPublishLog
} from "./chunk-PDZRGYW7.js";
import {
  ledgerEntriesFromUse
} from "./chunk-WG7OO7GM.js";
import {
  isPublishAuthFailure
} from "./chunk-7CYA2744.js";
import {
  socialFixGaps,
  socialPostChecklist
} from "./chunk-SVIJG6BQ.js";
import {
  announcePreflightOverride,
  flagUnverifiedPublish,
  prePublishCheck,
  preflightSocialPost,
  publicFetchCheck,
  publicPathCheck,
  socialPreflightFingerprint,
  socialPreflightGate,
  socialPreflightRecordOf
} from "./chunk-YDMRRVKD.js";
import "./chunk-47EZFVNK.js";
import {
  imageOverlayFromMeta,
  isTextImagePost
} from "./chunk-JOP3VZEC.js";
import "./chunk-X3AH7HJ6.js";
import {
  videoShakeFor
} from "./chunk-4YJTYG4G.js";
import {
  applyGeoHashtagsToCaption,
  brandNameForGeoPolicy,
  countScriptWords,
  stripGbpHashtags,
  voiceoverScriptOf
} from "./chunk-7QX4NS5Q.js";
import "./chunk-WPTYTXJM.js";
import {
  OVERLAY_PNG_KEY,
  PREFLIGHT_OVERRIDE_REASON_MIN,
  STILL_CROPPED_MESSAGE,
  STILL_UNVERIFIED_MESSAGE,
  UNPUBLISHED_SOCIAL_WORKSPACES,
  approveCreativeProblems,
  overridePreflight,
  readPngText,
  readStillFit,
  socialChannelOf,
  stillFramingProblem,
  youtubeSeoFromAiMeta
} from "./chunk-CJOXZKBS.js";
import "./chunk-SFSXJ3OB.js";
import "./chunk-OFA4A62T.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/server/queue.ts
var IDENT = /^[a-z][a-z0-9_]*$/;
var NULL_EXPR = "null::text";
function ident(name) {
  if (!IDENT.test(name)) throw new Error("Invalid social table name");
  return name;
}
var DESK_FIELDS = {
  posts: [
    "id",
    "workspace_id",
    "channel",
    "format",
    "caption",
    "title",
    "link_url",
    "image_urls",
    "video_url",
    "visibility",
    "scheduled_at",
    "status",
    "attempts",
    "external_id",
    "external_url",
    "published_visibility",
    "error_code",
    "last_error",
    "source_ref",
    "created_by",
    "approved_by",
    "approved_at",
    "published_at",
    "created_at",
    "ai_meta"
  ],
  accounts: [
    "id",
    "workspace_id",
    "channel",
    "provider",
    "external_id",
    "label",
    "meta",
    "status",
    "last_error",
    "connected_by",
    "updated_at",
    "app_key",
    "app_scope",
    "expires_at",
    "last_checked_at",
    "health"
  ],
  pending: ["id", "provider", "channel", "payload_enc"]
};
function columnIsReal(mapped) {
  return typeof mapped === "string" && mapped !== NULL_EXPR && IDENT.test(mapped);
}
function deskSelectList(table, columns) {
  return DESK_FIELDS[table].map((field) => columnExpr(field, columns[table][field] || field)).join(", ");
}
function columnExpr(field, mapped) {
  if (mapped === NULL_EXPR) return `null::text as ${ident(field)}`;
  const column = ident(mapped);
  return column === field ? column : `${column} as ${ident(field)}`;
}
function sameNameDeskColumns() {
  const out = {};
  for (const table of Object.keys(DESK_FIELDS)) {
    const row = {};
    for (const field of DESK_FIELDS[table]) row[field] = field;
    out[table] = row;
  }
  return out;
}
function deskColumnsWithNulls(base, nulls) {
  const next = sameNameDeskColumns();
  for (const table of Object.keys(DESK_FIELDS)) {
    for (const field of DESK_FIELDS[table]) next[table][field] = base[table][field];
    for (const field of nulls[table] || []) {
      if (!DESK_FIELDS[table].includes(field)) {
        throw new Error(`Social desk ${table}.${field} is not a queue field.`);
      }
      next[table][field] = NULL_EXPR;
    }
  }
  return next;
}
function columnsInCreateTable(sql, table) {
  var _a;
  const name = ident(table);
  const create = new RegExp(`create table(?: if not exists)? ${name} \\(([\\s\\S]*?)\\n\\s*\\)`, "i");
  const body = (_a = sql.match(create)) == null ? void 0 : _a[1];
  if (!body) throw new Error(`Social desk schema has no create table for ${name}.`);
  const cols = [];
  for (const line of body.split("\n")) {
    const match = line.trim().match(/^([a-z][a-z0-9_]*)\s+/);
    if (!match) continue;
    if (["primary", "unique", "constraint", "check", "foreign"].includes(match[1])) continue;
    cols.push(match[1]);
  }
  const alter = new RegExp(`alter table ${name} add column if not exists ([a-z][a-z0-9_]*)`, "gi");
  for (const match of sql.matchAll(alter)) cols.push(match[1]);
  return cols;
}
function assertDeskColumns(columns, present) {
  for (const table of Object.keys(DESK_FIELDS)) {
    const have = new Set(present[table]);
    for (const field of DESK_FIELDS[table]) {
      const mapped = columns[table][field];
      if (!mapped) throw new Error(`Social desk ${table}.${field} is not mapped.`);
      if (mapped === NULL_EXPR) continue;
      if (!IDENT.test(mapped)) {
        throw new Error(`Social desk ${table}.${field} mapping is not a column name or null.`);
      }
      if (!have.has(mapped)) {
        throw new Error(`Social desk ${table}.${field} maps to ${mapped}, which this brand's table does not have.`);
      }
    }
  }
}
function deskSnapshotSql(tables, columns = sameNameDeskColumns()) {
  for (const table of Object.keys(DESK_FIELDS)) {
    for (const field of DESK_FIELDS[table]) {
      const mapped = columns[table][field];
      if (mapped !== NULL_EXPR && !IDENT.test(mapped || "")) {
        throw new Error(`Social desk ${table}.${field} mapping is not a column name or null.`);
      }
    }
  }
  const posts = ident(tables.posts);
  const accounts = ident(tables.accounts);
  const pending = ident(tables.pending);
  const postList = DESK_FIELDS.posts.map((field) => columnExpr(field, columns.posts[field])).join(", ");
  const postFields = DESK_FIELDS.posts.map((field) => ident(field)).join(", ");
  const accountList = DESK_FIELDS.accounts.map((field) => columnExpr(field, columns.accounts[field])).join(", ");
  const pendingList = DESK_FIELDS.pending.map((field) => columnExpr(field, columns.pending[field])).join(", ");
  return `select
    (select coalesce(json_agg(q order by q.scheduled_at desc nulls last), '[]'::json) from (
      select ${postFields}
      from (
        select ${postList},
               row_number() over (
                 partition by case
                   when status = 'publishing' then 'scheduled'
                   else status
                 end
                 order by scheduled_at desc nulls last, created_at desc
               ) as desk_rn
        from ${posts}
        where workspace_id = $1
          and status in ('draft', 'scheduled', 'publishing', 'failed', 'published')
      ) ranked
      where desk_rn <= $2
    ) q) as posts,
    (select coalesce(json_object_agg(bucket, c), '{}'::json) from (
      select case
               when status = 'publishing' then 'scheduled'
               else status
             end as bucket,
             count(*)::int as c
      from ${posts}
      where workspace_id = $1
        and status in ('draft', 'scheduled', 'publishing', 'failed', 'published')
      group by 1
    ) counts) as status_counts,
    (select coalesce(json_agg(a), '[]'::json) from (
      select ${accountList}
      from ${accounts}
      where workspace_id = $1
    ) a) as accounts,
    (select coalesce(json_agg(p), '[]'::json) from (
      select ${pendingList}
      from ${pending}
      where workspace_id = $1
        and created_at > now() - ($3 || ' minutes')::interval
      order by created_at desc
      limit 20
    ) p) as pending`;
}
function businessRocketQueueSql() {
  return `select
    (select coalesce(json_agg(q order by coalesce(q.scheduled_at, q.created_at) desc), '[]'::json) from (
      select id, workspace_id, status, body, media_asset_ids, networks,
             scheduled_at, published_at, utm, ai_meta, external_post_ids,
             link_url, error, created_by, created_at, updated_at, media
      from (
        select p.id, p.workspace_id, p.status, p.body, p.media_asset_ids, p.networks,
               p.scheduled_at, p.published_at, p.utm, p.ai_meta, p.external_post_ids,
               p.link_url, p.error, p.created_by, p.created_at, p.updated_at,
               coalesce((
                 select json_agg(json_build_object(
                   'id', m.id, 'url', m.url, 'kind', m.kind, 'mimeType', m.mime_type
                 ))
                 from media_assets m
                 where m.id = any(p.media_asset_ids)
               ), '[]'::json) as media,
               row_number() over (
                 partition by p.status
                 order by coalesce(p.scheduled_at, p.created_at) desc
               ) as desk_rn
        from social_posts p
        where p.workspace_id = $1
          and p.status in ('draft', 'scheduled', 'failed', 'published')
      ) ranked
      where desk_rn <= $2
    ) q) as posts,
    (select coalesce(json_object_agg(status, c), '{}'::json) from (
      select status, count(*)::int as c
      from social_posts
      where workspace_id = $1
        and status in ('draft', 'scheduled', 'failed', 'published')
      group by status
    ) counts) as status_counts,
    (select coalesce(json_agg(i), '[]'::json) from (
      -- PLAT-631: token health too, so the slot panel counts only healthy accounts. Read through
      -- to_jsonb so a database without the health column still answers (health is then null).
      -- PLAT-653: workspace, Page id and linked Instagram too, so the panel judges the row with the
      -- shared socialAccountUsable (Page pin, a Meta row's Instagram) exactly like Admin.
      select s.platform, s.status, s.account_label, to_jsonb(s) ->> 'health' as health,
             s.workspace_id, s.external_account_id,
             s.meta ->> 'pageId' as page_id, s.meta ->> 'igUserId' as ig_user_id
      from social_integrations s
      where s.workspace_id = $1
    ) i) as connections`;
}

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
function redact(text, apiKey) {
  const out = String(text || "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|token)=([^&\s]+)/gi, "$1=[redacted]");
  return apiKey ? out.split(apiKey).join("[redacted]") : out;
}
function stripMd(v) {
  return v.replace(/\*\*|__|`/g, "").replace(/^#+\s*/, "");
}
function preflightOneLineReason(body) {
  const text = String(body || "");
  const why = text.match(/Why it failed:\**\s*(.+)/i);
  if (why) return oneLine(stripMd(why[1]), 240);
  const first = text.split(/\r?\n/).map((l) => l.trim()).find(Boolean) || "";
  return oneLine(stripMd(first), 240);
}
function channelOf(e) {
  if (e.channel) return oneLine(e.channel, 40);
  const m = String(e.body || "").match(/^Target: [^\n]*? on ([^\s.]+)\./m);
  return m ? m[1] : "";
}
function preflightBoardClient(cfg) {
  const headers = { Authorization: `Bearer ${cfg.apiKey}`, "x-org-id": cfg.org, "Content-Type": "application/json" };
  const send = (method, path, body) => cfg.fetchImpl(`${cfg.baseUrl}${path}`, { method, headers, body: body === void 0 ? void 0 : JSON.stringify(body) });
  const call = async (method, path, body) => {
    const res = await send(method, path, body);
    if (!res.ok) throw new Error(`board ${method} ${path.split("?")[0]} -> ${res.status}`);
    return res.json().catch(() => ({}));
  };
  return {
    async search(text, opts) {
      const q = encodeURIComponent(text.replace(/<!-- | -->/g, ""));
      const data = await call("GET", `/api/issues?includeDone=${(opts == null ? void 0 : opts.includeDone) ? "true" : "false"}&q=${q}`);
      const issues = Array.isArray(data == null ? void 0 : data.issues) ? data.issues : [];
      const out = [];
      for (const i of issues) {
        if (String(i.description || "").includes(text)) {
          out.push(i);
          continue;
        }
        const full = await call("GET", `/api/issues/${encodeURIComponent(i.id)}`);
        if ((full == null ? void 0 : full.issue) && String(full.issue.description || "").includes(text)) out.push(full.issue);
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
async function filePreflightCard(e, opts = {}) {
  var _a, _b, _c, _d;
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
    const marker = preflightRollMarker(e.brand, day, desk);
    const seen = preflightRollSeenMarker(desk, e.itemId);
    const card = (await client.search(marker)).find((c) => c.status !== "done");
    if (card) {
      if (e.event !== "failed") {
        await client.comment(card.id, eventLine(e, stamp, apiKey));
        return { status: "commented", cardId: card.id };
      }
      let description = String(card.description || "");
      if (!description.includes(marker)) description = String(((_d = await client.get(card.id)) == null ? void 0 : _d.description) || "");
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
function alertKey(id) {
  const raw = String(id || "").trim().toLowerCase();
  const plain = raw.replace(/[^a-z0-9:._-]/g, "-").replace(/-{2,}/g, "-");
  if (plain && plain.length <= 80 && plain === raw) return plain;
  return `h:${createHash("sha256").update(raw).digest("hex").slice(0, 20)}`;
}

// src/preflight/facts.ts
var num = (v) => {
  const n = typeof v === "number" ? v : typeof v === "string" && v.trim() ? Number(v) : NaN;
  return Number.isFinite(n) && n > 0 ? n : null;
};
async function ffmpegDuration(url) {
  try {
    const { resolveFfmpegPath } = await import("./ffmpeg-path-V5V73S52.js");
    const { spawnSync } = await import("child_process");
    let ffmpegPath = "";
    try {
      ffmpegPath = resolveFfmpegPath();
    } catch (e) {
      return null;
    }
    const run = spawnSync(ffmpegPath, ["-hide_banner", "-i", url], { encoding: "utf8", timeout: 3e4 });
    const m = `${run.stderr || ""}${run.stdout || ""}`.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
    if (!m) return null;
    const sec = Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
    return sec > 0 ? sec : null;
  } catch (e) {
    return null;
  }
}
async function gatherVideoTiming(post, probes = {}) {
  var _a, _b;
  const video = String(post.videoUrl || "").trim();
  if (!video) return null;
  const meta = post.aiMeta || {};
  let durationSec = num(meta.videoDurationMs) != null ? num(meta.videoDurationMs) / 1e3 : null;
  if (durationSec == null) {
    if (probes.probeVideoDuration) durationSec = await probes.probeVideoDuration(video).catch(() => null);
    else if (probes.network !== false && /^https:\/\//i.test(video)) durationSec = await ffmpegDuration(video);
  }
  const script = typeof meta.voiceoverScript === "string" && meta.voiceoverScript.trim() ? meta.voiceoverScript : voiceoverScriptOf(meta);
  const words = (_a = num(meta.voiceoverWords)) != null ? _a : countScriptWords(script) || null;
  const voiceoverSec = (_b = num(meta.voiceoverSeconds)) != null ? _b : num(meta.videoVoiceoverSeconds);
  const minSceneSec = num(meta.videoMinSceneSec);
  if (durationSec == null && voiceoverSec == null && minSceneSec == null) return null;
  return { durationSec, voiceoverSec, words, minSceneSec };
}
async function head(url, fetchImpl, bytes = 65535) {
  var _a, _b;
  try {
    const res = await fetchImpl(url, { headers: { Range: `bytes=0-${bytes}` }, credentials: "omit", redirect: "follow", signal: AbortSignal.timeout(12e3) });
    const total = (_a = res.headers.get("content-range")) == null ? void 0 : _a.split("/")[1];
    const length = Number(total || res.headers.get("content-length"));
    const contentType = String(res.headers.get("content-type") || "");
    const body = res.ok ? new Uint8Array(await res.arrayBuffer()) : null;
    if (!res.ok) await ((_b = res.body) == null ? void 0 : _b.cancel().catch(() => void 0));
    return { status: res.status, body, length: Number.isFinite(length) && length > 0 ? length : null, contentType };
  } catch (e) {
    return { status: 0, body: null, length: null, contentType: "" };
  }
}
async function measureShake(url, probes) {
  try {
    if (probes.measureVideoShake) {
      const m2 = await probes.measureVideoShake(url);
      return m2 ? { score: m2.score } : null;
    }
    const { resolveFfmpegPath } = await import("./ffmpeg-path-V5V73S52.js");
    const { measureVideoShake } = await import("./shake-IUWKWHMF.js");
    let ffmpegPath = "";
    try {
      ffmpegPath = resolveFfmpegPath();
    } catch (e) {
      return null;
    }
    const m = await measureVideoShake(url, { ffmpegPath, signal: AbortSignal.timeout(6e4), maxSeconds: 95 });
    return m ? { score: m.score } : null;
  } catch (e) {
    return null;
  }
}
async function gatherInstagramFraming(post, probes = {}) {
  var _a;
  const image = String(((_a = post.imageUrls) == null ? void 0 : _a[0]) || "").trim();
  if (!image || !isTextImagePost(post)) return void 0;
  if ((socialChannelOf(post.channel) || String(post.channel || "").toLowerCase()) !== "instagram") return void 0;
  const meta = post.aiMeta || {};
  let mark = null;
  if (probes.probeStillFit) mark = await probes.probeStillFit(image).catch(() => null);
  else if (probes.network !== false && /^https:\/\//i.test(image)) {
    const h = await head(image, probes.fetchImpl || fetch);
    if (!h.body && !imageFramedFromMeta(meta, image)) return null;
    mark = h.body ? readStillFit(h.body) : null;
  }
  return instagramFramingProblem(meta, image, mark);
}
function instagramFramingProblem(meta, image, mark) {
  if (imageFramedFromMeta(meta, image)) return "";
  if (mark) return mark.screenshot && mark.fit === "cover" ? `Instagram: ${STILL_CROPPED_MESSAGE}` : "";
  if (meta.screenshot === true || meta.imageSource === "site") return `Instagram: ${STILL_UNVERIFIED_MESSAGE}`;
  return "";
}
function imageFramedFromMeta(meta, image) {
  const rec = meta.imageFit;
  return Boolean((rec == null ? void 0 : rec.url) && rec.url === image);
}
async function gatherSocialPreflightFacts(post, brand = {}, probes = {}) {
  var _a, _b;
  const facts = {};
  const fetchImpl = probes.fetchImpl || fetch;
  const network = probes.network !== false;
  const video = String(post.videoUrl || "").trim();
  const image = String(((_a = post.imageUrls) == null ? void 0 : _a[0]) || "").trim();
  const meta = post.aiMeta || {};
  if (video) {
    const stored = videoShakeFor(meta, video);
    if (stored) facts.videoShake = { score: stored.score };
    else if (network && /^https:\/\//i.test(video)) facts.videoShake = await measureShake(video, probes);
  }
  if (brand.requireImageCaption && isTextImagePost(post) && image) {
    const known = imageOverlayFromMeta(meta, image);
    if (known !== null) facts.imageOverlay = known;
    else if (probes.probeImageOverlay) facts.imageOverlay = await probes.probeImageOverlay(image);
    else if (network && /^https:\/\//i.test(image)) {
      const h = await head(image, fetchImpl);
      facts.imageOverlay = h.body ? h.body[0] === 137 && h.body[1] === 80 ? Boolean(readPngText(h.body, OVERLAY_PNG_KEY)) : false : null;
    }
  }
  if (brand.requireFramedStills && isTextImagePost(post) && image) {
    let mark = null;
    if (probes.probeStillFit) mark = await probes.probeStillFit(image).catch(() => null);
    else if (network && /^https:\/\//i.test(image)) {
      const h = await head(image, fetchImpl);
      mark = h.body ? readStillFit(h.body) : null;
    }
    facts.stillProblem = stillFramingProblem({ aiMeta: meta, imageUrl: image, mark }) || "";
  }
  const igFraming = await gatherInstagramFraming(post, __spreadProps(__spreadValues({}, probes), { fetchImpl }));
  if (igFraming !== void 0) facts.instagramFraming = igFraming;
  const thumb = typeof meta.thumbnailUrl === "string" ? meta.thumbnailUrl : "";
  if (network && (video || ((_b = post.imageUrls) == null ? void 0 : _b.length))) {
    try {
      const creative = await approveCreativeProblems(
        { channel: post.channel, format: post.format, imageUrls: post.imageUrls, videoUrl: video || null, linkUrl: post.linkUrl || null, thumbnailUrl: thumb || null, aiMeta: meta },
        fetchImpl,
        { strict: probes.strictMedia !== false }
      );
      facts.creativeErrors = creative.errors.filter((e) => !/thumbnail/i.test(e.message)).map((e) => ({ message: e.message }));
    } catch (e) {
      facts.creativeErrors = null;
    }
    const status = {};
    const types = {};
    for (const url of [video, ...post.imageUrls || []].filter((u) => /^https:\/\//i.test(String(u)))) {
      const h = await head(url, fetchImpl, 1);
      if (h.status) {
        status[url] = h.status;
        types[url] = h.contentType;
      }
    }
    facts.mediaStatus = status;
    facts.mediaContentType = types;
  }
  if (video) facts.videoTiming = await gatherVideoTiming(post, probes);
  if (probes.probeImageVision && image && !video) {
    try {
      facts.imageVision = await probes.probeImageVision(post, brand);
    } catch (e) {
      facts.imageVision = null;
    }
  }
  if (network && thumb && /^https:\/\//i.test(thumb)) {
    const h = await head(thumb, fetchImpl, 1);
    facts.thumbnailBytes = h.length;
  }
  return facts;
}
async function socialMediaPublishCheck(post, probes = {}) {
  var _a;
  const fetchImpl = probes.fetchImpl || fetch;
  const urls = [post.videoUrl, ...post.imageUrls || []].map((u) => String(u || "").trim()).filter((u) => /^https:\/\//i.test(u));
  if (!urls.length) return { ok: true };
  const mediaStatus = {};
  const mediaContentType = {};
  for (const url of urls) {
    const h = await head(url, fetchImpl, 1);
    if (h.status) {
      mediaStatus[url] = h.status;
      mediaContentType[url] = h.contentType;
    }
  }
  const checked = { id: "", channel: "", format: "", caption: "", videoUrl: post.videoUrl || void 0, imageUrls: [...post.imageUrls || []] };
  for (const check of [publicPathCheck, publicFetchCheck]) {
    const r = await check.run({ post: checked, stage: "publish", facts: { mediaStatus, mediaContentType } });
    if (r.pass) continue;
    const url = urls.find((u) => {
      var _a2;
      return (_a2 = r.reason) == null ? void 0 : _a2.includes(u.slice(0, 160));
    }) || (typeof r.measured === "string" && urls.includes(r.measured) ? r.measured : urls.find((u) => mediaStatus[u] === r.measured) || urls[0]);
    return { ok: false, reason: r.reason || "Media is not on a public path.", url, status: (_a = mediaStatus[url]) != null ? _a : null, checkId: check.id };
  }
  return { ok: true };
}
async function socialMediaPublishHoldReason(post, probes = {}) {
  const r = await socialMediaPublishCheck(post, probes);
  if (r.ok) return null;
  if (typeof r.status === "number" && r.status >= 500) return null;
  return `Held: ${r.reason} Approve the post again (it moves the video to staff-video/approved/), or make the media again.`;
}

// src/server/store.ts
var LEDGER_STATUSES = ["draft", "scheduled", "publishing", "published"];
var EDITABLE = ["draft", "failed"];
var IMAGE_EDITABLE = ["draft", "failed", "scheduled"];
var VIDEO_FROZEN = ["published", "publishing", "removed"];
var STALE_PUBLISHING_MINUTES = 20;
var CLAIM_SET = `status = 'publishing', attempts = attempts + 1, updated_at = now()`;
function socialClaimLockKey(table) {
  let h = 2166136261;
  for (const ch of `hskrg-social-claim:${table}`) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h & 2147483647;
}
function ident2(name) {
  if (!/^[a-z][a-z0-9_]*$/.test(name)) throw new Error("Invalid social table name");
  return name;
}
function iso(v) {
  if (!v) return null;
  return v instanceof Date ? v.toISOString() : String(v);
}
function asRows(value) {
  if (typeof value === "string") {
    try {
      value = JSON.parse(value);
    } catch (e) {
      return [];
    }
  }
  return Array.isArray(value) ? value : [];
}
function assertSocialDesk(schemaSql, tables, columns) {
  assertDeskColumns(columns, {
    posts: columnsInCreateTable(schemaSql, tables.posts),
    accounts: columnsInCreateTable(schemaSql, tables.accounts),
    pending: columnsInCreateTable(schemaSql, tables.pending)
  });
}
function createSocialStore(opts) {
  var _a;
  const posts = ident2(opts.tables.posts);
  const accounts = ident2(opts.tables.accounts);
  const pending = ident2(opts.tables.pending);
  const library = opts.tables.library ? ident2(opts.tables.library) : "";
  const postCols = deskSelectList("posts", opts.columns);
  const accountCols = deskSelectList("accounts", opts.columns);
  const writeSourceRef = columnIsReal(opts.columns.posts.source_ref);
  const hand = [...opts.handPostChannels || ["google_business", "tiktok"]];
  const demos = [...opts.demoWorkspaces || UNPUBLISHED_SOCIAL_WORKSPACES];
  const ttl = String((_a = opts.pendingTtlMinutes) != null ? _a : 60);
  assertSocialDesk(opts.schemaSql, opts.tables, opts.columns);
  const accountHave = columnsInCreateTable(opts.schemaSql, accounts);
  if (!accountHave.includes("creds_enc")) {
    throw new Error(`Social desk ${accounts}.creds_enc maps to creds_enc, which this brand's table does not have.`);
  }
  const healthCols = accountHave.includes("last_error_at") && accountHave.includes("last_ok_at");
  const errStamp = healthCols ? ", last_error_at = now()" : "";
  const okStamp = healthCols ? ", last_ok_at = now()" : "";
  const httpCol = healthCols && accountHave.includes("last_error_http");
  async function gate() {
    if (opts.ready) await opts.ready();
  }
  async function q(text, params) {
    await gate();
    return opts.query(text, params);
  }
  async function bufferSnapshot(id, workspaceId) {
    if (!opts.bufferSync) return null;
    const res = await q(
      `select id, workspace_id, channel, status, scheduled_at, caption, ai_meta from ${posts}
       where id = $1${workspaceId ? " and workspace_id = $2" : ""}`,
      workspaceId ? [id, workspaceId] : [id]
    );
    const r = res.rows[0];
    if (!r) return null;
    let meta = {};
    const raw = r.ai_meta;
    if (raw && typeof raw === "object") meta = raw;
    else if (typeof raw === "string") {
      try {
        meta = JSON.parse(raw) || {};
      } catch (e) {
        meta = {};
      }
    }
    return {
      id: String(r.id),
      status: String(r.status || ""),
      scheduledAt: iso(r.scheduled_at) || "",
      text: String(r.caption || ""),
      channel: String(r.channel || ""),
      workspaceId: String(r.workspace_id || ""),
      bufferPostId: typeof meta.bufferPostId === "string" ? meta.bufferPostId : "",
      aiMeta: meta
    };
  }
  async function afterBufferChange(before, deleted = false) {
    if (!opts.bufferSync || !(before == null ? void 0 : before.bufferPostId)) return;
    try {
      const after = deleted ? null : await bufferSnapshot(before.id, before.workspaceId || void 0);
      return await opts.bufferSync({ workspaceId: before.workspaceId, id: before.id, before, after });
    } catch (err) {
      console.error("[buffer.sync] hook failed", before.id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  async function acquireRefreshLease(id, ttlMs) {
    const res = await q(
      `update ${accounts}
          set meta = coalesce(meta, '{}'::jsonb) || jsonb_build_object('refreshLockUntil', to_char((now() + ($2::int * interval '1 millisecond')) at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'))
        where id = $1
          and coalesce(nullif(meta->>'refreshLockUntil', ''), '1970-01-01T00:00:00Z')::timestamptz < now()
        returning id`,
      [id, Math.max(1e3, Math.trunc(ttlMs))]
    );
    return res.rows.length > 0;
  }
  async function releaseRefreshLease(id) {
    await q(`update ${accounts} set meta = coalesce(meta, '{}'::jsonb) - 'refreshLockUntil' where id = $1`, [id]);
  }
  function toAccount(r) {
    var _a2;
    return {
      id: String(r.id),
      workspaceId: String(r.workspace_id),
      channel: String(r.channel),
      provider: String(r.provider),
      externalId: String(r.external_id || ""),
      label: String(r.label || ""),
      meta: r.meta && typeof r.meta === "object" ? r.meta : {},
      status: r.status === "error" ? "error" : "connected",
      lastError: String(r.last_error || ""),
      connectedBy: String(r.connected_by || ""),
      updatedAt: (_a2 = iso(r.updated_at)) != null ? _a2 : "",
      appKey: String(r.app_key || ""),
      appScope: String(r.app_scope || ""),
      expiresAt: iso(r.expires_at),
      lastCheckedAt: iso(r.last_checked_at),
      health: String(r.health || "ok"),
      /** PLAT-653: when a Staff connect last saved this row (meta.connectedAt), never updated_at. */
      connectedAt: (() => {
        const m = r.meta && typeof r.meta === "object" ? r.meta : {};
        return typeof m.connectedAt === "string" && m.connectedAt ? m.connectedAt : null;
      })()
    };
  }
  function toPost(r) {
    var _a2, _b;
    return {
      id: String(r.id),
      workspaceId: String(r.workspace_id),
      channel: String(r.channel),
      format: String(r.format),
      caption: String(r.caption || ""),
      title: String(r.title || ""),
      linkUrl: String(r.link_url || ""),
      imageUrls: Array.isArray(r.image_urls) ? r.image_urls : [],
      videoUrl: String(r.video_url || ""),
      visibility: r.visibility === "private" ? "private" : "public",
      scheduledAt: (_a2 = iso(r.scheduled_at)) != null ? _a2 : "",
      status: String(r.status),
      attempts: Number(r.attempts) || 0,
      externalId: String(r.external_id || ""),
      // PLAT-636: the saved link, else the one built from the platform id (View live in Staff).
      externalUrl: storedLiveLink(String(r.channel), { externalId: String(r.external_id || ""), externalUrl: String(r.external_url || "") }),
      publishedVisibility: String(r.published_visibility || ""),
      errorCode: String(r.error_code || ""),
      lastError: String(r.last_error || ""),
      sourceRef: String(r.source_ref || ""),
      createdBy: String(r.created_by || ""),
      approvedBy: String(r.approved_by || ""),
      approvedAt: iso(r.approved_at),
      publishedAt: iso(r.published_at),
      createdAt: (_b = iso(r.created_at)) != null ? _b : "",
      aiMeta: r.ai_meta && typeof r.ai_meta === "object" ? r.ai_meta : null
    };
  }
  function dueFromRecord(p) {
    const seo = p.channel === "youtube" ? youtubeSeoFromAiMeta(p.aiMeta) : {};
    return __spreadValues(__spreadValues({
      id: p.id,
      attempts: p.attempts,
      channel: p.channel,
      format: p.format,
      caption: p.caption,
      title: p.title || void 0,
      linkUrl: p.linkUrl || void 0,
      imageUrls: p.imageUrls,
      videoUrl: p.videoUrl || void 0,
      visibility: p.visibility
    }, seo), (() => {
      const shake = videoShakeFor(p.aiMeta, p.videoUrl);
      return shake ? { videoShake: { score: shake.score, shaky: shake.shaky } } : {};
    })());
  }
  async function overlayForApprove(p) {
    const url = String(p.imageUrls[0] || "").trim();
    const known = imageOverlayFromMeta(p.aiMeta, url);
    if (known !== null) return known;
    if (!/^https:\/\//i.test(url)) return null;
    try {
      if (opts.probeImageOverlay) return await opts.probeImageOverlay(url);
      const res = await fetch(url, { headers: { Range: "bytes=0-65535" }, signal: AbortSignal.timeout(12e3) });
      if (!res.ok) return null;
      const head2 = new Uint8Array(await res.arrayBuffer());
      const isPng = head2[0] === 137 && head2[1] === 80;
      return isPng ? Boolean(readPngText(head2, OVERLAY_PNG_KEY)) : false;
    } catch (e) {
      return null;
    }
  }
  async function stillFitForApprove(url) {
    if (!/^https:\/\//i.test(url)) return null;
    try {
      if (opts.probeStillFit) return await opts.probeStillFit(url);
      const res = await fetch(url, { headers: { Range: "bytes=0-65535" }, signal: AbortSignal.timeout(12e3) });
      if (!res.ok) return null;
      return readStillFit(new Uint8Array(await res.arrayBuffer()));
    } catch (e) {
      return null;
    }
  }
  async function shakeForApprove(p) {
    const url = p.videoUrl.trim();
    if (!/^https:\/\//i.test(url)) return null;
    const stored = videoShakeFor(p.aiMeta, url);
    if (stored) return stored;
    let measured = null;
    try {
      if (opts.measureVideoShake) measured = await opts.measureVideoShake(url);
      else {
        const { resolveFfmpegPath } = await import("./ffmpeg-path-V5V73S52.js");
        const { measureVideoShake } = await import("./shake-IUWKWHMF.js");
        let ffmpegPath = "";
        try {
          ffmpegPath = resolveFfmpegPath();
        } catch (e) {
          return null;
        }
        const signal = AbortSignal.timeout(6e4);
        measured = await measureVideoShake(url, { ffmpegPath, signal, maxSeconds: 95 });
      }
    } catch (e) {
      return null;
    }
    if (!measured) return null;
    const shake = __spreadProps(__spreadValues({}, measured), { at: measured.at || (/* @__PURE__ */ new Date()).toISOString(), videoUrl: url });
    await q(
      `update ${posts} set ai_meta = jsonb_set(coalesce(ai_meta::jsonb, '{}'::jsonb), '{videoShake}', $3::jsonb), updated_at = now()
       where workspace_id = $1 and id = $2 and video_url = $4`,
      [p.workspaceId, p.id, JSON.stringify(shake), url]
    ).catch(() => void 0);
    return shake;
  }
  async function holdForFix(id, hold) {
    const bufferBefore = await bufferSnapshot(id);
    const res = await q(
      `update ${posts} set status = 'draft', approved_by = '', approved_at = null, error_code = 'held',
         last_error = $2, attempts = 0,
         ai_meta = jsonb_set(coalesce(ai_meta::jsonb, '{}'::jsonb), '{prePublishHold}', $3::jsonb),
         updated_at = now()
       where id = $1 and status in ('scheduled', 'publishing') and coalesce(external_id, '') = ''
       returning workspace_id, channel`,
      [id, hold.reason.slice(0, 1e3), JSON.stringify(hold)]
    );
    const row = res.rows[0];
    if (!row) return false;
    await afterBufferChange(bufferBefore);
    const workspaceId = String(row.workspace_id || "");
    const channel = String(row.channel || "");
    try {
      if (opts.onPublishHeld) await opts.onPublishHeld({ workspaceId, id, reason: hold.reason, channel, hold });
      else if (opts.onPublishFailed) await opts.onPublishFailed({ workspaceId, id, message: hold.reason, code: "held", channel });
    } catch (e) {
    }
    return true;
  }
  async function markUnverified(id, message) {
    const res = await q(`select ${postCols} from ${posts} where id = $1`, [id]);
    const row = res.rows[0];
    if (!row) return;
    const p = toPost(row);
    let record = null;
    try {
      const out = await flagUnverifiedPublish({ post: preflightPostOf(p), reason: message, notify: notifyFor(p.workspaceId, id) });
      record = out.record;
    } catch (err) {
      console.error("[social] unverified flag failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
    const meta = {
      verify: { state: "no_link", at: (/* @__PURE__ */ new Date()).toISOString(), note: message.slice(0, 300) },
      publishProof: { ok: false, reason: message.slice(0, 300) }
    };
    if (record) meta.preflight = record;
    await q(
      `update ${posts} set status = 'failed', error_code = $2, last_error = $3,
         ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $4::jsonb, updated_at = now()
       where id = $1 and status <> 'published'`,
      [id, SOCIAL_UNVERIFIED_CODE, message.slice(0, 1e3), JSON.stringify(meta)]
    );
    if (opts.onPublishFailed) {
      try {
        await opts.onPublishFailed({ workspaceId: p.workspaceId, id, message, code: SOCIAL_UNVERIFIED_CODE, channel: p.channel });
      } catch (e) {
      }
    }
  }
  const pf = opts.preflight === false ? null : opts.preflight || {};
  const cardSink = pf ? pf.cardSink === void 0 ? createPreflightCardFiler() : pf.cardSink : null;
  const brandRules = (workspaceId) => !(pf == null ? void 0 : pf.brand) ? {} : typeof pf.brand === "function" ? pf.brand(workspaceId) : pf.brand;
  const notifyFor = (workspaceId, postId) => pf ? __spreadProps(__spreadValues({ brand: workspaceId, desk: "Social" }, pf.notify ? pf.notify(workspaceId, postId) : {}), { sink: cardSink }) : void 0;
  function preflightPostOf(p) {
    return {
      id: p.id,
      workspaceId: p.workspaceId,
      channel: p.channel,
      format: p.format,
      caption: p.caption,
      title: p.title,
      linkUrl: p.linkUrl,
      imageUrls: p.imageUrls,
      videoUrl: p.videoUrl,
      scheduledAt: p.scheduledAt || null,
      status: p.status,
      aiMeta: p.aiMeta
    };
  }
  async function preflightSiblings(p) {
    const at = p.scheduledAt && Number.isFinite(Date.parse(p.scheduledAt)) ? p.scheduledAt : null;
    const res = await q(
      `select id, channel, status, scheduled_at, video_url from ${posts}
       where workspace_id = $1 and id <> $2 and status <> 'cancelled'
         and ((coalesce($3::text, '') <> '' and video_url = $3)
           or ($4::timestamptz is not null and scheduled_at between $4::timestamptz - interval '2 days' and $4::timestamptz + interval '2 days'))
       limit 200`,
      [p.workspaceId, p.id, p.videoUrl || "", at]
    );
    return res.rows.map((r) => ({
      id: String(r.id),
      channel: String(r.channel),
      status: String(r.status),
      scheduledAt: iso(r.scheduled_at),
      videoUrl: String(r.video_url || "")
    }));
  }
  const factProbes = () => ({
    network: opts.creativeCheck !== false,
    strictMedia: opts.strictMedia !== false,
    measureVideoShake: opts.measureVideoShake,
    probeImageOverlay: opts.probeImageOverlay,
    probeStillFit: opts.probeStillFit,
    probeImageVision: opts.probeImageVision
  });
  async function preflightImageMeta(workspaceId, id, extraMeta) {
    var _a2;
    try {
      const res = await q(`select ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const stored = ((_a2 = res.rows[0]) == null ? void 0 : _a2.ai_meta) || {};
      const evidence = imageEvidenceOf(__spreadValues(__spreadValues({}, stored), extraMeta || {}));
      return evidence ? { preflightImage: __spreadProps(__spreadValues({}, evidence), { at: (/* @__PURE__ */ new Date()).toISOString() }) } : {};
    } catch (e) {
      return {};
    }
  }
  async function savePreflight(workspaceId, id, record, extraMeta) {
    await q(
      `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now()
       where workspace_id = $1 and id = $2`,
      [workspaceId, id, JSON.stringify(__spreadValues(__spreadValues({ preflight: record }, extraMeta || {}), await preflightImageMeta(workspaceId, id, extraMeta)))]
    );
  }
  async function runPreflightFor(workspaceId, id, o = {}) {
    const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
    const row = res.rows[0];
    if (!row) return null;
    const p = toPost(row);
    const brand = brandRules(workspaceId);
    const post = preflightPostOf(p);
    const probes = factProbes();
    const firstFacts = o.stage === "draft" ? {} : await gatherSocialPreflightFacts(post, brand, probes);
    const visionMissed = o.stage !== "draft" && Boolean(opts.probeImageVision) && imageVisionReviewFlag(post, firstFacts.imageVision) !== "";
    const out = await preflightSocialPost({
      post,
      stage: o.stage || "approve",
      brand,
      siblings: await preflightSiblings(p),
      facts: firstFacts,
      gatherFacts: o.stage === "draft" ? void 0 : (next) => gatherSocialPreflightFacts(next, brand, probes),
      hooks: o.hooks,
      retry: o.retry,
      notify: notifyFor(workspaceId, id)
    });
    if (out.changed && EDITABLE.includes(p.status)) {
      const n = out.post;
      await q(
        `update ${posts} set caption = $3, title = $4, link_url = $5, image_urls = $6::jsonb, video_url = $7,
           scheduled_at = $8, format = $9, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($10::text[])`,
        [workspaceId, id, n.caption, n.title || "", n.linkUrl || "", JSON.stringify(n.imageUrls || []), n.videoUrl || "", n.scheduledAt || null, n.format, EDITABLE]
      );
    }
    const meta = out.post.aiMeta && out.post.aiMeta !== p.aiMeta ? out.post.aiMeta : null;
    const reviewFlag = o.stage === "draft" || !opts.probeImageVision ? {} : { imageReviewFlag: visionMissed ? { at: (/* @__PURE__ */ new Date()).toISOString(), reason: imageVisionReviewFlag(post, null) } : null };
    if (visionMissed) console.warn("[social.preflight] image not compared with the caption; flagged for review", workspaceId, id);
    await savePreflight(workspaceId, id, out.record, __spreadValues(__spreadValues({}, meta ? Object.fromEntries(Object.entries(meta).filter(([k]) => k !== "preflight")) : {}), reviewFlag));
    return { record: out.record, changed: out.changed };
  }
  async function preflightForApprove(p) {
    if (!pf) return;
    const gate2 = socialPreflightGate(preflightPostOf(p));
    if (gate2.ok) return;
    if ("stale" in gate2 && gate2.stale) {
      const out = await runPreflightFor(p.workspaceId, p.id, { stage: "approve", retry: false });
      if ((out == null ? void 0 : out.record.status) === "passed") return;
      const again = socialPreflightGate(preflightPostOf(__spreadProps(__spreadValues({}, p), { aiMeta: __spreadProps(__spreadValues({}, p.aiMeta || {}), { preflight: out == null ? void 0 : out.record }) })));
      if (again.ok) return;
      throw new Error(`Cannot approve: ${"reason" in again ? again.reason : "preflight failed."}`);
    }
    throw new Error(`Cannot approve: ${"reason" in gate2 ? gate2.reason : "preflight failed."}`);
  }
  return {
    toPost,
    toAccount,
    dueFromRecord,
    /** PLAT-618: run preflight (with retries unless retry: false) and store ai_meta.preflight. */
    runSocialPreflight: runPreflightFor,
    /** PLAT-618: the post's stored record and whether it may be approved / published now. */
    async socialPreflightStatus(workspaceId, id) {
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = res.rows[0];
      if (!row) return null;
      const p = toPost(row);
      return { record: socialPreflightRecordOf(p.aiMeta), gate: socialPreflightGate(preflightPostOf(p)) };
    },
    /**
     * PLAT-618: an owner passes a needs-review post with a written reason. The caller must have
     * checked the owner role. Audited on the record (who, when, why) and in ai_meta.publishLog,
     * and commented on the item's board card.
     */
    async overrideSocialPreflight(workspaceId, id, input) {
      var _a2;
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = res.rows[0];
      if (!row) throw new Error("Post not found.");
      const p = toPost(row);
      const post = preflightPostOf(p);
      const record = socialPreflightRecordOf(p.aiMeta);
      if (!record) throw new Error("This post has no preflight record to override. Run preflight first.");
      const fingerprint = socialPreflightFingerprint(post, "approve");
      if (record.fingerprint && record.fingerprint !== fingerprint) throw new Error("The post changed after its preflight ran. Run preflight again before overriding.");
      const next = overridePreflight(record, { by: input.by, reason: input.reason, fingerprint });
      const log = withPublishLog(p.aiMeta, { actor: input.by, action: "preflight_override", reason: (_a2 = next.override) == null ? void 0 : _a2.reason, result: "ok", detail: record.review.map((r) => r.checkId).join(", ") });
      await savePreflight(workspaceId, id, next, { publishLog: log.publishLog });
      const notify = notifyFor(workspaceId, id);
      if (notify) await announcePreflightOverride(next, post, notify);
      return next;
    },
    async loadSocialDesk(workspaceId, limit = 100) {
      const res = await opts.query(deskSnapshotSql(opts.tables, opts.columns), [workspaceId, limit, ttl]);
      const row = res.rows[0] || {};
      const postRows = asRows(row.posts).map((r) => toPost(r));
      const accountRows = asRows(row.accounts).map((r) => toAccount(r));
      const pendingRows = [];
      for (const r of asRows(row.pending)) {
        try {
          pendingRows.push({
            id: String(r.id),
            provider: String(r.provider),
            channel: String(r.channel),
            payload: opts.decrypt(String(r.payload_enc || ""))
          });
        } catch (e) {
        }
      }
      const rawCounts = row.status_counts && typeof row.status_counts === "object" ? row.status_counts : {};
      const statusCounts = {};
      for (const [key, value] of Object.entries(rawCounts)) {
        const n = Number(value);
        if (Number.isFinite(n) && n > 0) statusCounts[key] = n;
      }
      return { posts: postRows, accounts: accountRows, pending: pendingRows, statusCounts };
    },
    async listSocialAccounts(workspaceId) {
      const res = await q(`select ${accountCols} from ${accounts} where workspace_id = $1 order by channel`, [workspaceId]);
      return res.rows.map(toAccount);
    },
    async getSocialAccountSecret(workspaceId, channel) {
      const res = await q(
        `select ${accountCols}, creds_enc from ${accounts} where workspace_id = $1 and channel = $2`,
        [workspaceId, channel]
      );
      const row = res.rows[0];
      if (!row) return null;
      return { account: toAccount(row), creds: opts.decrypt(String(row.creds_enc || "")) };
    },
    async upsertSocialAccount(input) {
      const appKey = String(input.appKey || "").trim();
      const appScope = String(input.appScope || "internal_brand").trim() || "internal_brand";
      const expiresAt = input.expiresAt || null;
      await q(
        `insert into ${accounts}
           (id, workspace_id, channel, provider, external_id, label, creds_enc, meta, status, last_error, connected_by,
            app_key, app_scope, expires_at, last_checked_at, health, updated_at)
         values ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, 'connected', '', $9, $10, $11, $12::timestamptz, now(), 'ok', now())
         on conflict (workspace_id, channel) do update set
           provider = excluded.provider, external_id = excluded.external_id, label = excluded.label,
           creds_enc = excluded.creds_enc, meta = excluded.meta, status = 'connected', last_error = '',
           connected_by = excluded.connected_by,
           app_key = case when excluded.app_key <> '' then excluded.app_key else ${accounts}.app_key end,
           app_scope = excluded.app_scope,
           expires_at = coalesce(excluded.expires_at, ${accounts}.expires_at),
           last_checked_at = now(), health = 'ok', updated_at = now()`,
        [
          opts.newId("sac"),
          input.workspaceId,
          input.channel,
          input.provider,
          input.externalId,
          input.label,
          opts.encrypt(input.creds),
          // PLAT-653: the connect stamp Admin's "connected at" reads (health checks never write it).
          JSON.stringify(__spreadProps(__spreadValues({}, input.meta), { connectedAt: (/* @__PURE__ */ new Date()).toISOString() })),
          input.connectedBy,
          appKey,
          appScope,
          expiresAt
        ]
      );
    },
    async saveSocialAccountCreds(id, creds, expiresAt) {
      await q(
        `update ${accounts} set creds_enc = $2, status = 'connected', last_error = '', health = 'ok',
           expires_at = coalesce($3::timestamptz, expires_at), last_checked_at = now()${okStamp}, updated_at = now()
         where id = $1`,
        [id, opts.encrypt(creds), expiresAt || null]
      );
    },
    acquireRefreshLease,
    releaseRefreshLease,
    /** The lease as a RefreshLease for refreshAccountLocked (key = account id). */
    refreshLease: () => ({ acquire: acquireRefreshLease, release: releaseRefreshLease }),
    async markSocialAccountError(id, message, health = "error") {
      await q(
        `update ${accounts} set status = 'error', health = $3, last_error = $2, last_checked_at = now()${errStamp}, updated_at = now()
         where id = $1`,
        [id, message.slice(0, 500), health]
      );
    },
    async updateSocialAccountHealth(id, patch) {
      var _a2, _b;
      const ok = patch.health === "ok" || patch.health === "expiring";
      const stamp = ok ? okStamp : errStamp;
      const http = httpCol && !ok ? `, last_error_http = ${Number.isFinite(Number(patch.lastErrorHttp)) && patch.lastErrorHttp != null ? Math.trunc(Number(patch.lastErrorHttp)) : "null"}` : "";
      await q(
        `update ${accounts} set health = $2${stamp}${http},
           expires_at = coalesce($3::timestamptz, expires_at),
           last_error = case
             when $2 in ('ok','expiring') then coalesce($4, '')
             else coalesce($4, last_error)
           end,
           last_checked_at = now(),
           status = case
             when $2 in ('revoked','expired','error') then 'error'
             when $2 in ('ok','expiring') then 'connected'
             else status
           end,
           updated_at = now()
         where id = $1`,
        [id, patch.health, (_a2 = patch.expiresAt) != null ? _a2 : null, (_b = patch.lastError) != null ? _b : null]
      );
    },
    async markSocialAccountRevoked(workspaceId, channel, message) {
      await q(
        `update ${accounts} set status = 'error', health = 'revoked', last_error = $3,
           last_checked_at = now()${errStamp}, updated_at = now()
         where workspace_id = $1 and channel = $2`,
        [workspaceId, channel, message.slice(0, 500)]
      );
    },
    async deleteSocialAccount(workspaceId, channel) {
      await q(`delete from ${accounts} where workspace_id = $1 and channel = $2`, [workspaceId, channel]);
    },
    async saveSocialPending(input) {
      const id = opts.newId("spn");
      await q(`delete from ${pending} where created_at < now() - ($1 || ' minutes')::interval`, [ttl]);
      await q(
        `insert into ${pending} (id, workspace_id, provider, channel, payload_enc, created_by) values ($1,$2,$3,$4,$5,$6)`,
        [id, input.workspaceId, input.provider, input.channel, opts.encrypt(input.payload), input.createdBy]
      );
      return id;
    },
    async listSocialPending(workspaceId) {
      const res = await q(
        `select id, provider, channel, payload_enc from ${pending}
         where workspace_id = $1 and created_at > now() - ($2 || ' minutes')::interval order by created_at desc`,
        [workspaceId, ttl]
      );
      return res.rows.map((r) => ({
        id: String(r.id),
        provider: String(r.provider),
        channel: String(r.channel),
        payload: opts.decrypt(String(r.payload_enc || ""))
      }));
    },
    async getSocialPending(workspaceId, id) {
      const res = await q(
        `select id, provider, channel, payload_enc from ${pending}
         where workspace_id = $1 and id = $2 and created_at > now() - ($3 || ' minutes')::interval`,
        [workspaceId, id, ttl]
      );
      const r = res.rows[0];
      if (!r) return null;
      return {
        id: String(r.id),
        provider: String(r.provider),
        channel: String(r.channel),
        payload: opts.decrypt(String(r.payload_enc || ""))
      };
    },
    async deleteSocialPending(workspaceId, id) {
      await q(`delete from ${pending} where workspace_id = $1 and id = $2`, [workspaceId, id]);
    },
    async listSocialPosts(workspaceId, limit = 100) {
      const res = await q(
        `select ${postCols} from ${posts} where workspace_id = $1 order by scheduled_at desc limit $2`,
        [workspaceId, limit]
      );
      return res.rows.map(toPost);
    },
    async getSocialPost(workspaceId, id) {
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      return res.rows[0] ? toPost(res.rows[0]) : null;
    },
    async createSocialPost(workspaceId, input, createdBy) {
      var _a2;
      const id = opts.newId("spo");
      const base = [
        id,
        workspaceId,
        input.channel,
        input.format,
        typeof input.caption === "string" ? stripGbpHashtags(input.caption, String(input.channel || "")) : input.caption,
        input.title,
        input.linkUrl,
        JSON.stringify(input.imageUrls || []),
        input.videoUrl || "",
        input.visibility,
        input.scheduledAt
      ];
      if (writeSourceRef) {
        await q(
          `insert into ${posts}
             (id, workspace_id, channel, format, caption, title, link_url, image_urls, video_url, visibility,
              scheduled_at, status, source_ref, created_by, ai_meta)
           values ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10,$11,'draft',$12,$13,$14::jsonb)`,
          [...base, (_a2 = input.sourceRef) != null ? _a2 : "", createdBy, input.aiMeta ? JSON.stringify(input.aiMeta) : null]
        );
      } else {
        await q(
          `insert into ${posts}
             (id, workspace_id, channel, format, caption, title, link_url, image_urls, video_url, visibility,
              scheduled_at, status, created_by, ai_meta)
           values ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10,$11,'draft',$12,$13::jsonb)`,
          [...base, createdBy, input.aiMeta ? JSON.stringify(input.aiMeta) : null]
        );
      }
      if (pf) {
        await runPreflightFor(workspaceId, id, { stage: "draft" }).catch(
          (err) => console.error("[preflight] draft check failed", err instanceof Error ? err.message.slice(0, 200) : "failed")
        );
      }
      return id;
    },
    async updateSocialPost(workspaceId, id, input) {
      var _a2;
      const bufferBefore = await bufferSnapshot(id, workspaceId);
      const res = await q(
        `update ${posts} set channel = $3, format = $4, caption = $5, title = $6, link_url = $7,
           image_urls = $8::jsonb, video_url = $9, visibility = $10, scheduled_at = $11, status = 'draft',
           approved_by = '', approved_at = null, error_code = '', last_error = '', updated_at = now(),
           ai_meta = case when $13::boolean then $14::jsonb else ai_meta end
         where workspace_id = $1 and id = $2 and status = any($12::text[])`,
        [
          workspaceId,
          id,
          input.channel,
          input.format,
          typeof input.caption === "string" ? stripGbpHashtags(input.caption, String(input.channel || "")) : input.caption,
          input.title,
          input.linkUrl,
          JSON.stringify(input.imageUrls || []),
          input.videoUrl || "",
          input.visibility,
          input.scheduledAt,
          EDITABLE,
          input.aiMeta !== void 0,
          input.aiMeta ? JSON.stringify(input.aiMeta) : null
        ]
      );
      const changed = ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
      if (changed) await afterBufferChange(bufferBefore);
      return changed;
    },
    async saveYoutubeStaffRow(workspaceId, id, row) {
      var _a2;
      const res = await q(
        `update ${posts} set title = $3, caption = $4, format = $5, visibility = $6, scheduled_at = $7,
           status = coalesce($8, status), ai_meta = $9::jsonb,
           image_urls = case when $10::text is null then image_urls else jsonb_build_array($10::text) end,
           updated_at = now()
         where workspace_id = $1 and id = $2 and channel = 'youtube' and status = any($11::text[])`,
        [
          workspaceId,
          id,
          row.title,
          row.caption,
          row.format,
          row.visibility,
          row.scheduledAt,
          row.status,
          JSON.stringify(row.aiMeta || {}),
          row.imageUrl || null,
          ["draft", "scheduled"]
        ]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    async editSocialPostText(workspaceId, id, edits, statuses) {
      var _a2;
      const bufferBefore = await bufferSnapshot(id, workspaceId);
      const res = await q(
        `update ${posts} set caption = case when channel ilike '%google%' then $6 else $3 end,
           scheduled_at = $4, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, edits.caption, edits.scheduledAt, statuses, stripGbpHashtags(edits.caption, "google_business")]
      );
      const changed = ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
      if (changed) await afterBufferChange(bufferBefore);
      return changed;
    },
    /**
     * PLAT-548 Add caption: swap one image URL for its captioned copy in place (carousel order kept)
     * and save ai_meta. The original file is not touched. Draft and failed rows only (an approved
     * post may already be with Buffer; edit it back to draft first).
     */
    async captionSocialPostImage(workspaceId, id, fromUrl, toUrl, aiMeta) {
      var _a2;
      const res = await q(
        `update ${posts} set image_urls = (
             select coalesce(jsonb_agg(case when e.value = to_jsonb($3::text) then to_jsonb($4::text) else e.value end order by e.ord), '[]'::jsonb)
             from jsonb_array_elements(image_urls::jsonb) with ordinality as e(value, ord)
           ),
           ai_meta = $5::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($6::text[]) and image_urls::jsonb ? $3`,
        [workspaceId, id, fromUrl, toUrl, JSON.stringify(aiMeta), EDITABLE]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    /**
     * PLAT-556 Refit / Replace image: swap one image URL in place (carousel order kept) and save
     * ai_meta. Draft, failed and scheduled rows; scheduled_at, caption, channel and status are not
     * touched. Refused when Buffer already holds the post (its copy would not change).
     */
    async refitSocialPostImage(workspaceId, id, fromUrl, toUrl, aiMeta) {
      var _a2;
      const res = await q(
        `update ${posts} set image_urls = (
             select coalesce(jsonb_agg(case when e.value = to_jsonb($3::text) then to_jsonb($4::text) else e.value end order by e.ord), '[]'::jsonb)
             from jsonb_array_elements(image_urls::jsonb) with ordinality as e(value, ord)
           ),
           ai_meta = $5::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($6::text[]) and image_urls::jsonb ? $3
           and coalesce(ai_meta::jsonb->>'bufferPostId', '') = ''`,
        [workspaceId, id, fromUrl, toUrl, JSON.stringify(aiMeta), IMAGE_EDITABLE]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    async setSocialPostImage(workspaceId, id, imageUrl, aiMeta) {
      var _a2;
      const res = await q(
        `update ${posts} set image_urls = $3::jsonb, ai_meta = $4::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, JSON.stringify([imageUrl]), JSON.stringify(aiMeta), IMAGE_EDITABLE]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    /**
     * Records which media a draft/scheduled post uses (ai_meta.mediaUse). Never touches a
     * published, publishing or removed post: the ledger is not retro-edited.
     */
    async recordMediaUse(workspaceId, id, use) {
      var _a2;
      const res = await q(
        `update ${posts}
           set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || jsonb_build_object('mediaUse', $3::jsonb),
               updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])`,
        [workspaceId, id, JSON.stringify(use), IMAGE_EDITABLE]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    /** Media ledger for a workspace, rebuilt from posts that recorded mediaUse. Read only. */
    async loadMediaLedger(workspaceId) {
      var _a2;
      const res = await q(
        `select channel, coalesce(published_at, scheduled_at, created_at) as used_at, ai_meta
           from ${posts}
          where workspace_id = $1 and status = any($2::text[]) and ai_meta::jsonb ? 'mediaUse'`,
        [workspaceId, LEDGER_STATUSES]
      );
      const out = [];
      for (const r of res.rows) {
        const meta = typeof r.ai_meta === "string" ? JSON.parse(r.ai_meta) : r.ai_meta;
        const use = meta == null ? void 0 : meta.mediaUse;
        if (!use || !Array.isArray(use.assetKeys)) continue;
        const channel = String(r.channel || "");
        const at = new Date(String((_a2 = iso(r.used_at)) != null ? _a2 : "")).getTime();
        out.push(...ledgerEntriesFromUse(use, channel, channel, Number.isFinite(at) ? at : Date.now()));
      }
      return out;
    },
    async setSocialPostAiMeta(workspaceId, id, aiMeta) {
      var _a2;
      const res = await q(
        `update ${posts} set ai_meta = $3::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])`,
        [workspaceId, id, JSON.stringify(aiMeta), EDITABLE]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    /**
     * Append one Publish now / Republish now (or other Staff action) entry to ai_meta.publishLog,
     * whatever the status (PLAT-481). Only the publishLog key is written.
     */
    async logSocialPostEvent(workspaceId, id, entry) {
      var _a2;
      const cur = await q(`select ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = cur.rows[0];
      if (!row) return false;
      const meta = row.ai_meta && typeof row.ai_meta === "object" ? row.ai_meta : {};
      const next = withPublishLog(meta, entry).publishLog;
      const res = await q(
        `update ${posts} set ai_meta = jsonb_set(coalesce(ai_meta, '{}'::jsonb), '{publishLog}', $3::jsonb), updated_at = now()
         where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify(next)]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    async setSocialPostVideoError(workspaceId, id, aiMeta, error) {
      var _a2;
      const res = await q(
        `update ${posts} set ai_meta = $3::jsonb, last_error = $4, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, JSON.stringify(aiMeta), String(error || "").slice(0, 2e3), EDITABLE]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    async reopenScheduledForNewVideo(workspaceId, id, videoUrl, aiMeta) {
      var _a2;
      const res = await q(
        // Keep scheduled_at: drafts keep their slot, and brand tables (Pavilion) make it NOT NULL,
        // so nulling it failed the whole update and left the post scheduled on the old video.
        `update ${posts} set status = 'draft', video_url = $3,
           approved_by = '', approved_at = null, last_error = $4, ai_meta = $5::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = 'scheduled'`,
        [workspaceId, id, videoUrl, "Video changed, approve again", JSON.stringify(aiMeta)]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    async setSocialPostVideo(workspaceId, id, videoUrl, aiMeta) {
      var _a2;
      const res = await q(
        `update ${posts} set video_url = $3, ai_meta = $4::jsonb, error_code = '', last_error = '', updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, videoUrl, JSON.stringify(aiMeta), EDITABLE]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    async attachSocialVideoPreservingStatus(workspaceId, id, videoUrl, aiMeta) {
      var _a2;
      const res = await q(
        `update ${posts} set video_url = $3, ai_meta = $4::jsonb, error_code = '', last_error = '', updated_at = now()
         where workspace_id = $1 and id = $2 and status <> all($5::text[])`,
        [workspaceId, id, videoUrl, JSON.stringify(aiMeta), [...VIDEO_FROZEN]]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    async listUnpublishedSocialPosts(workspaceId) {
      const res = await q(
        `select ${postCols} from ${posts} where workspace_id = $1 and status <> all($2::text[]) order by created_at asc`,
        [workspaceId, [...VIDEO_FROZEN]]
      );
      return res.rows.map(toPost);
    },
    async claimSocialVideoGenerating(workspaceId, id, aiMeta) {
      var _a2;
      const res = await q(
        `update ${posts} set video_url = '', ai_meta = $3::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])
           and (
             coalesce(ai_meta->>'videoGenerating', '') is distinct from 'true'
             or coalesce(ai_meta->>'videoGeneratingStartedAt', '') = ''
             or (ai_meta->>'videoGeneratingStartedAt')::timestamptz < now() - interval '5 minutes'
           )`,
        [workspaceId, id, JSON.stringify(aiMeta), EDITABLE]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    async clearStuckSocialVideoLocks(workspaceId) {
      var _a2;
      const res = await q(
        `update ${posts}
         set ai_meta = (coalesce(ai_meta, '{}'::jsonb) - 'videoGenerating' - 'videoGeneratingStartedAt')
           || jsonb_build_object('videoGenerating', false, 'videoError', 'Last generate timed out or stopped. Click Make video again.'),
           updated_at = now()
         where workspace_id = $1
           and coalesce(ai_meta->>'videoGenerating', '') = 'true'
           and (
             coalesce(ai_meta->>'videoGeneratingStartedAt', '') = ''
             or (ai_meta->>'videoGeneratingStartedAt')::timestamptz < now() - interval '5 minutes'
           )`,
        [workspaceId]
      );
      return (_a2 = res.rowCount) != null ? _a2 : 0;
    },
    async clearSocialPostVideo(workspaceId, id, aiMeta) {
      var _a2;
      const res = await q(
        `update ${posts} set video_url = '', ai_meta = $3::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])`,
        [workspaceId, id, JSON.stringify(aiMeta), EDITABLE]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    async replaceSocialPostVideoUrl(workspaceId, id, fromUrl, toUrl) {
      await q(
        `update ${posts} set video_url = $3, updated_at = now()
         where workspace_id = $1
           and (
             id = $4
             or video_url = $2
             or (
               coalesce(ai_meta->>'videoGroupId','') <> ''
               and coalesce(ai_meta->>'videoGroupId','') = (
                 select coalesce(p2.ai_meta->>'videoGroupId','') from ${posts} p2
                 where p2.id = $4 and p2.workspace_id = $1
               )
             )
           )`,
        [workspaceId, fromUrl, toUrl, id]
      );
    },
    async clearUnapprovedSocialVideo(workspaceId, id, url) {
      await q(
        `update ${posts} set video_url = '', updated_at = now()
         where workspace_id = $1 and id = $2 and video_url = $3 and approved_at is null
           and status in ('draft', 'failed', 'cancelled')`,
        [workspaceId, id, url]
      );
    },
    async listSocialVideosForRetention(workspaceId) {
      const res = await q(
        `select id, video_url, status, approved_at, created_at, ai_meta->>'videoGeneratedAt' as generated_at
         from ${posts} where workspace_id = $1 and video_url <> ''`,
        [workspaceId]
      );
      return res.rows.map((r) => ({
        id: String(r.id),
        videoUrl: String(r.video_url || ""),
        status: String(r.status),
        approvedAt: r.approved_at ? new Date(String(r.approved_at)).toISOString() : null,
        createdAt: r.created_at ? new Date(String(r.created_at)).toISOString() : (/* @__PURE__ */ new Date(0)).toISOString(),
        generatedAt: r.generated_at ? String(r.generated_at) : null
      }));
    },
    async approveSocialPost(workspaceId, id, email) {
      var _a2, _b, _c, _d, _e;
      const existing = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = existing.rows[0];
      if (row) {
        const record = toPost(row);
        const due = dueFromRecord(record);
        if (((_a2 = opts.shakeCheck) != null ? _a2 : opts.creativeCheck !== false) && !due.videoShake) {
          const shake = await shakeForApprove(record);
          if (shake) due.videoShake = { score: shake.score, shaky: shake.shaky };
        }
        if (opts.requireImageCaption === true && ((_b = opts.overlayCheck) != null ? _b : opts.creativeCheck !== false) && isTextImagePost(record)) {
          const overlay = await overlayForApprove(record);
          if (overlay !== null) due.imageOverlay = overlay;
        }
        if (opts.requireFramedStills === true && isTextImagePost(record)) {
          const url = String(record.imageUrls[0] || "").trim();
          const problem = stillFramingProblem({ aiMeta: record.aiMeta, imageUrl: url, mark: await stillFitForApprove(url) });
          if (problem) due.stillProblem = problem;
        }
        const check = prePublishCheck(due, { stage: "approve" });
        if (!check.ok) throw new Error(`Cannot approve: ${check.reason}`);
      }
      if (row && opts.creativeCheck !== false) {
        const p = toPost(row);
        const creative = await approveCreativeProblems({
          channel: p.channel,
          format: p.format,
          imageUrls: p.imageUrls,
          videoUrl: p.videoUrl || null,
          linkUrl: p.linkUrl || null,
          thumbnailUrl: typeof ((_c = p.aiMeta) == null ? void 0 : _c.thumbnailUrl) === "string" ? p.aiMeta.thumbnailUrl : null,
          aiMeta: p.aiMeta
        }, fetch, { strict: opts.strictMedia !== false });
        if (creative.errors.length) {
          throw new Error(`Cannot approve: ${creative.errors.map((e) => e.message).join(" ")}`);
        }
      }
      if (row) await preflightForApprove(toPost(row));
      if (row) {
        const meta = row.ai_meta && typeof row.ai_meta === "object" ? __spreadValues({}, row.ai_meta) : {};
        const postObj = meta.post && typeof meta.post === "object" ? __spreadValues({}, meta.post) : {};
        const priorTags = Array.isArray(postObj.hashtags) ? postObj.hashtags.map((t) => String(t)) : [];
        const local = meta.local === true;
        const serviceArea = typeof meta.serviceArea === "string" ? meta.serviceArea : typeof meta.service_area === "string" ? String(meta.service_area) : null;
        const { text, hashtags } = applyGeoHashtagsToCaption(String(row.caption || ""), {
          brandName: brandNameForGeoPolicy(workspaceId),
          network: String(row.channel || ""),
          local,
          serviceArea,
          hashtags: priorTags.length ? priorTags : void 0
        });
        postObj.hashtags = hashtags;
        meta.post = postObj;
        delete meta.prePublishHold;
        if (pf) {
          const cur = await q(`select ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
          const curMeta = (_d = cur.rows[0]) == null ? void 0 : _d.ai_meta;
          const rec = socialPreflightRecordOf(curMeta);
          if (rec) {
            const fp = socialPreflightFingerprint(preflightPostOf(__spreadProps(__spreadValues({}, toPost(row)), { caption: text })), "approve");
            meta.preflight = __spreadValues(__spreadProps(__spreadValues({}, rec), { fingerprint: fp }), rec.override ? { override: __spreadProps(__spreadValues({}, rec.override), { fingerprint: fp }) } : {});
          }
        }
        await q(
          `update ${posts} set caption = $3, ai_meta = $4::jsonb, updated_at = now()
           where workspace_id = $1 and id = $2 and status = any($5::text[])`,
          [workspaceId, id, text, JSON.stringify(meta), EDITABLE]
        );
      }
      const res = await q(
        `update ${posts} set status = 'scheduled', approved_by = $3, approved_at = now(), attempts = 0,
           error_code = '', last_error = '', updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])`,
        [workspaceId, id, email, EDITABLE]
      );
      return ((_e = res.rowCount) != null ? _e : 0) > 0;
    },
    async cancelSocialPost(workspaceId, id) {
      var _a2;
      const bufferBefore = await bufferSnapshot(id, workspaceId);
      const res = await q(
        `update ${posts} set status = 'cancelled', updated_at = now()
         where workspace_id = $1 and id = $2 and status in ('draft', 'scheduled', 'failed')`,
        [workspaceId, id]
      );
      const changed = ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
      if (changed) await afterBufferChange(bufferBefore);
      return changed;
    },
    async deleteSocialPostRow(workspaceId, id) {
      var _a2;
      const bufferBefore = await bufferSnapshot(id, workspaceId);
      if ((bufferBefore == null ? void 0 : bufferBefore.bufferPostId) && ["draft", "scheduled", "failed", "cancelled"].includes(bufferBefore.status)) {
        const synced = await afterBufferChange(bufferBefore, true);
        if (synced && synced.outcome === "already_sent") return false;
      }
      const res = await q(
        `delete from ${posts} where workspace_id = $1 and id = $2 and status in ('draft', 'scheduled', 'failed', 'cancelled')`,
        [workspaceId, id]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    /**
     * One statement (PLAT-501): a transaction-scoped try-lock lets only one overlapping run claim
     * at a time (the other gets nothing back), and rows are locked in scheduled_at, id order with
     * SKIP LOCKED, so a run never waits on a desk write or another run in the opposite order
     * (the 40P01 deadlock). The lock ends with the statement; nothing is held while publishing.
     */
    async claimDueSocialPosts(limit) {
      const res = await q(
        `with claim_guard as (select pg_try_advisory_xact_lock($4::bigint) as ok),
         claim_due as (
           select p.id as claim_id from ${posts} p, claim_guard g
           where g.ok and p.status = 'scheduled' and p.scheduled_at <= now()
             and p.channel <> all($2::text[])
             and p.workspace_id <> all($3::text[])
             and coalesce(p.ai_meta->>'youtubePaused', '') <> 'true'
           order by p.scheduled_at, p.id limit $1 for update of p skip locked
         )
         update ${posts} set ${CLAIM_SET}
         from claim_due where ${posts}.id = claim_due.claim_id
         returning ${postCols}`,
        [limit, hand, demos, socialClaimLockKey(posts)]
      );
      return res.rows.map(toPost);
    },
    /** PLAT-501: the run's time budget ran out before this claimed post was sent. */
    async releaseSocialPostClaim(id) {
      var _a2;
      const res = await q(
        `update ${posts} set status = 'scheduled', attempts = greatest(attempts - 1, 0), updated_at = now()
         where id = $1 and status = 'publishing' and coalesce(external_id, '') = ''`,
        [id]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    /**
     * PLAT-592: paused posts past their day (read only). The claim skips them, so without this they
     * sit as Overdue with no error; brands pass these rows to alertPausedOverduePosts.
     */
    async listPausedOverdueSocialPosts(limit = 50) {
      const res = await q(
        `select ${postCols} from ${posts}
         where status = 'scheduled' and scheduled_at <= now()
           and coalesce(ai_meta->>'youtubePaused', '') = 'true'
           and workspace_id <> all($2::text[])
         order by scheduled_at limit $1`,
        [limit, demos]
      );
      return res.rows.map(toPost);
    },
    async listDueGoogleBusinessPosts(limit) {
      const res = await q(
        `select ${postCols} from ${posts}
         where status = 'scheduled' and scheduled_at <= now() and channel = 'google_business'
           and coalesce(ai_meta->>'youtubePaused', '') <> 'true'
           and workspace_id <> all($2::text[])
         order by scheduled_at limit $1`,
        [limit, demos]
      );
      return res.rows.map(toPost);
    },
    async claimSocialPostForPublish(id) {
      const res = await q(
        `update ${posts} set ${CLAIM_SET} where id = $1 and status = 'scheduled'
           and coalesce(ai_meta->>'youtubePaused', '') <> 'true' returning ${postCols}`,
        [id]
      );
      return res.rows[0] ? toPost(res.rows[0]) : null;
    },
    /**
     * Mark posted: the post went out (Buffer or by hand) but the row never flipped. Sets Published with
     * a posted time. Accepts scheduled, publishing, and failed rows (a Buffer GBP post can publish while
     * our row recorded "Buffer cutover is off"). Records who marked it and when in ai_meta.
     */
    async markSocialPostPostedByHand(workspaceId, id, markedBy = "") {
      var _a2;
      const res = await q(
        `update ${posts} set status = 'published', published_visibility = 'manual',
           error_code = '', last_error = '', published_at = coalesce(published_at, now()), updated_at = now(),
           ai_meta = coalesce(ai_meta, '{}'::jsonb)
             || jsonb_build_object('markedPostedBy', $4::text, 'markedPostedAt', now())
         where workspace_id = $1 and id = $2 and status in ('scheduled', 'publishing', 'failed')
           and channel = any($3::text[])`,
        [workspaceId, id, hand, String(markedBy || "").trim().toLowerCase() || "staff"]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    async countMonthlyCappedSocialPosts(workspaceId, now = /* @__PURE__ */ new Date()) {
      var _a2;
      const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
      const res = await q(
        `select count(*)::text as n from ${posts}
         where workspace_id = $1 and channel = any($2::text[])
           and status in ('scheduled', 'publishing', 'published', 'partial')
           and not (status = 'published' and coalesce(ai_meta->'verify'->>'state', '') in ('no_link', 'not_found'))
           and coalesce(approved_at, published_at, updated_at) >= $3::timestamptz`,
        [workspaceId, ["facebook", "instagram", "linkedin"], start]
      );
      return Number(((_a2 = res.rows[0]) == null ? void 0 : _a2.n) || 0);
    },
    async claimSocialPostNow(workspaceId, id, email) {
      const res = await q(
        `update ${posts} set ${CLAIM_SET},
           approved_by = case when approved_by = '' then $3 else approved_by end,
           approved_at = coalesce(approved_at, now())
         where workspace_id = $1 and id = $2 and status in ('draft', 'scheduled', 'failed')
           and coalesce(ai_meta->>'youtubePaused', '') <> 'true' returning ${postCols}`,
        [workspaceId, id, email]
      );
      return res.rows[0] ? toPost(res.rows[0]) : null;
    },
    async markSocialPostPublished(id, result) {
      var _a2, _b, _c, _d, _e;
      const proof = platformPostProof(result);
      if (!proof.ok) {
        await markUnverified(id, `Not verified: ${proof.reason} Check the channel before sending again.`);
        return;
      }
      let url = String((_a2 = result.url) != null ? _a2 : "");
      if (!url) {
        const found = await q(`select channel from ${posts} where id = $1`, [id]);
        url = (_c = withPlatformPostUrl(String(((_b = found.rows[0]) == null ? void 0 : _b.channel) || ""), result).url) != null ? _c : "";
      }
      await q(
        `update ${posts} set status = 'published', external_id = $2, external_url = $3,
           published_visibility = $4, error_code = '', last_error = '', published_at = now(), updated_at = now()
         where id = $1`,
        [id, result.externalId, url, result.visibility]
      );
      const publishWarnings = ((_d = result.warnings) != null ? _d : []).filter(Boolean);
      const publishNotes = ((_e = result.notes) != null ? _e : []).filter(Boolean);
      if (publishWarnings.length || publishNotes.length) {
        await q(
          `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $2::jsonb, updated_at = now() where id = $1`,
          [id, JSON.stringify({ publishWarnings, publishNotes })]
        );
      }
    },
    /**
     * PLAT-563: hold a scheduled (or claimed, unsent) post for an operator fix. Back to draft with the
     * approval cleared, last_error = the hold reason, ai_meta.prePublishHold = the flags. Never touches
     * a row that has a platform id. Edit, then Approve, releases it to scheduled again.
     */
    async holdSocialPostForFix(id, hold) {
      return holdForFix(id, hold);
    },
    async markSocialPostFailed(id, failure) {
      var _a2, _b, _c, _d;
      if (failure.hold) {
        await holdForFix(id, failure.hold);
        return;
      }
      if (failure.unverified) {
        await markUnverified(id, failure.message);
        return;
      }
      const found = await q(`select workspace_id, channel from ${posts} where id = $1`, [id]);
      const workspaceId = String(((_a2 = found.rows[0]) == null ? void 0 : _a2.workspace_id) || "");
      const channel = String(((_b = found.rows[0]) == null ? void 0 : _b.channel) || "");
      const authDead = isPublishAuthFailure({ code: failure.code, httpStatus: (_c = failure.httpStatus) != null ? _c : null, metaCode: (_d = failure.metaCode) != null ? _d : null });
      if (failure.retryInMinutes !== null) {
        await q(
          `update ${posts} set status = 'scheduled', error_code = $2, last_error = $3,
             scheduled_at = now() + ($4 || ' minutes')::interval, updated_at = now() where id = $1`,
          [id, failure.code, failure.message.slice(0, 1e3), String(failure.retryInMinutes)]
        );
        if (authDead && workspaceId && channel) {
          await q(
            `update ${accounts} set status = 'error', health = 'revoked', last_error = $3,
               last_checked_at = now()${errStamp}, updated_at = now()
             where workspace_id = $1 and channel = $2`,
            [workspaceId, channel, failure.message.slice(0, 500)]
          );
        }
        return;
      }
      await q(
        `update ${posts} set status = 'failed', error_code = $2, last_error = $3,
           external_id = case when $4 <> '' then $4 else external_id end,
           external_url = case when $4 <> '' then 'https://youtu.be/' || $4 else external_url end,
           updated_at = now() where id = $1`,
        [id, failure.code, failure.message.slice(0, 1e3), failure.externalId || ""]
      );
      if (authDead && workspaceId && channel) {
        await q(
          `update ${accounts} set status = 'error', health = 'revoked', last_error = $3,
             last_checked_at = now()${errStamp}, updated_at = now()
           where workspace_id = $1 and channel = $2`,
          [workspaceId, channel, failure.message.slice(0, 500)]
        );
      }
      if (workspaceId && opts.onPublishFailed) {
        await opts.onPublishFailed({ workspaceId, id, message: failure.message, code: failure.code, channel });
      }
    },
    /**
     * PLAT-502 verifier: published rows whose scheduled (or published) time is in the window and
     * that are not Verified yet. Includes "Published (no link)" rows (no external id or url).
     */
    async listPublishedForVerify(opts2) {
      const res = await q(
        `select ${postCols} from ${posts}
         where status = 'published'
           and coalesce(scheduled_at, published_at) >= $1::timestamptz
           and coalesce(scheduled_at, published_at) <= $2::timestamptz
           and coalesce(ai_meta->'verify'->>'state', '') <> 'verified'
           and workspace_id <> all($4::text[])
         order by coalesce(scheduled_at, published_at) asc, id asc
         limit $3`,
        [opts2.sinceIso, opts2.untilIso, Math.max(1, Math.min(500, opts2.limit)), demos]
      );
      return res.rows.map(toPost);
    },
    /** Save the verifier verdict in ai_meta.verify; a Verified row also gets its permalink. */
    async saveSocialPostVerify(id, verdict) {
      var _a2;
      await q(
        `update ${posts} set
           external_url = case when $3 <> '' and coalesce(external_url, '') = '' then $3 else external_url end,
           ai_meta = coalesce(ai_meta, '{}'::jsonb) || jsonb_build_object('verify', $2::jsonb)
         where id = $1`,
        [
          id,
          JSON.stringify({
            state: verdict.state,
            reasons: verdict.reasons.slice(0, 8),
            permalink: verdict.permalink,
            checkedAt: verdict.checkedAt,
            observed: (_a2 = verdict.observed) != null ? _a2 : null
          }),
          verdict.state === "verified" || verdict.state === "mismatch" ? verdict.permalink : ""
        ]
      );
    },
    /**
     * PLAT-502 false-published rollback: back to Approved (scheduled, approval kept) and not
     * published. Clears published time, external id and url and the published visibility (the
     * "Published (no link)" state), sets the republish time and bumps ai_meta.verifyRollbacks.
     */
    async rollbackFalsePublished(workspaceId, id, scheduledAt, attempt) {
      var _a2;
      const res = await q(
        `update ${posts} set status = 'scheduled', scheduled_at = $3::timestamptz, published_at = null,
           external_id = '', external_url = '', published_visibility = '', attempts = 0,
           error_code = '', last_error = 'Rolled back: not live on the platform. Republishing.', updated_at = now(),
           ai_meta = (coalesce(ai_meta, '{}'::jsonb) - 'verify' - 'markedPostedBy' - 'markedPostedAt')
             || jsonb_build_object('verifyRollbacks', $4::int, 'rolledBackAt', now())
         where workspace_id = $1 and id = $2 and status = 'published'`,
        [workspaceId, id, scheduledAt, attempt]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    /** Future scheduled times on one channel, for the next-open-slot rule. */
    async listTakenSlots(workspaceId, channel) {
      const res = await q(
        `select scheduled_at from ${posts}
         where workspace_id = $1 and channel = $2 and status in ('scheduled', 'publishing') and scheduled_at > now()
         order by scheduled_at limit 200`,
        [workspaceId, channel]
      );
      return res.rows.map((r) => {
        var _a2;
        return (_a2 = iso(r.scheduled_at)) != null ? _a2 : "";
      }).filter(Boolean);
    },
    async failStaleSocialPublishing() {
      var _a2;
      const res = await q(
        `update ${posts} set status = 'failed', error_code = 'platform',
           last_error = 'Publishing did not finish. Check the channel before retrying.', updated_at = now()
         where id in (
           select id from ${posts}
           where status = 'publishing' and updated_at < now() - ($1 || ' minutes')::interval
           order by id for update skip locked
         )`,
        [String(STALE_PUBLISHING_MINUTES)]
      );
      return (_a2 = res.rowCount) != null ? _a2 : 0;
    },
    async markSocialPostRemoved(workspaceId, id) {
      await q(
        `update ${posts} set status = 'removed', updated_at = now()
         where workspace_id = $1 and id = $2 and status = 'published'`,
        [workspaceId, id]
      );
    },
    async listLibraryAssets(workspaceId) {
      if (!library) return [];
      const res = await q(
        `select id, filename, url, kind, created_at from ${library}
         where workspace_id = $1 order by created_at desc limit 200`,
        [workspaceId]
      );
      return res.rows.map((r) => {
        var _a2;
        return {
          id: String(r.id),
          name: String(r.filename || ""),
          url: String(r.url || ""),
          kind: String(r.kind || "").includes("video") ? "video" : "image",
          createdAt: (_a2 = iso(r.created_at)) != null ? _a2 : ""
        };
      });
    }
  };
}

// src/server/br-desk.ts
var REQUIRED = {
  social_posts: [
    "id",
    "workspace_id",
    "status",
    "body",
    "media_asset_ids",
    "networks",
    "scheduled_at",
    "published_at",
    "utm",
    "ai_meta",
    "external_post_ids",
    "link_url",
    "error",
    "created_by",
    "created_at",
    "updated_at"
  ],
  social_integrations: [
    "id",
    "workspace_id",
    "platform",
    "account_label",
    "external_account_id",
    "credentials_encrypted",
    "status",
    "meta",
    "updated_at"
  ],
  media_assets: ["id", "workspace_id", "kind", "filename", "mime_type", "url", "created_at"]
};
function assertBusinessRocketDesk(schemaSql) {
  for (const [table, fields] of Object.entries(REQUIRED)) {
    const have = new Set(columnsInCreateTable(schemaSql, table));
    for (const field of fields) {
      if (!have.has(field)) {
        throw new Error(`Social desk ${table}.${field} maps to ${field}, which this brand's table does not have.`);
      }
    }
  }
}
function businessRocketPostsSql(status) {
  return status ? `SELECT * FROM social_posts WHERE workspace_id = $1 AND status = $2
       ORDER BY COALESCE(scheduled_at, created_at) DESC` : `SELECT * FROM social_posts WHERE workspace_id = $1
       ORDER BY COALESCE(scheduled_at, created_at) DESC`;
}
function businessRocketDeletePostSql() {
  return `DELETE FROM social_posts
     WHERE workspace_id = $1 AND id = $2
       AND status IN ('draft', 'scheduled', 'failed', 'canceled', 'cancelled')`;
}
function businessRocketLibrarySql() {
  return `SELECT * FROM media_assets WHERE workspace_id = $1 ORDER BY created_at DESC`;
}
function businessRocketAccountsSql() {
  return `SELECT * FROM social_integrations WHERE workspace_id = $1 ORDER BY platform, account_label`;
}

// src/server/desk-log-store.ts
function iso2(v) {
  return v instanceof Date ? v.toISOString() : String(v || "");
}
function toEvent(r) {
  let meta = r.meta;
  if (typeof meta === "string") {
    try {
      meta = JSON.parse(meta);
    } catch (e) {
      meta = {};
    }
  }
  return {
    id: String(r.id),
    at: iso2(r.at),
    actor: String(r.actor || ""),
    brand: String(r.brand || ""),
    workspaceId: String(r.workspace_id || ""),
    desk: String(r.desk),
    action: String(r.action),
    outcome: String(r.outcome),
    objectId: String(r.object_id || ""),
    channel: String(r.channel || ""),
    request: String(r.request || ""),
    responseCode: r.response_code == null ? null : Number(r.response_code),
    platformPostId: String(r.platform_post_id || ""),
    platformUrl: String(r.platform_url || ""),
    error: String(r.error || ""),
    meta: meta && typeof meta === "object" ? meta : {},
    refEventId: String(r.ref_event_id || "")
  };
}
var COLS = "id, at, actor, brand, workspace_id, desk, action, outcome, object_id, channel, request, response_code, platform_post_id, platform_url, error, meta, ref_event_id";
function createDeskLogStore(opts) {
  var _a;
  const table = (_a = opts.table) != null ? _a : "staff_desk_events";
  const ddl = deskLogSchemaSql(table);
  async function q(text, params) {
    if (opts.ready) await opts.ready();
    return opts.query(text, params);
  }
  const store = {
    table,
    schemaSql: ddl,
    async append(event) {
      var _a2;
      await q(
        `insert into ${table} (${COLS}) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16::jsonb, $17)
         on conflict (id) do nothing`,
        [
          event.id,
          event.at,
          event.actor,
          event.brand,
          event.workspaceId,
          event.desk,
          event.action,
          event.outcome,
          event.objectId,
          event.channel,
          event.request,
          event.responseCode,
          event.platformPostId,
          event.platformUrl,
          event.error,
          JSON.stringify((_a2 = event.meta) != null ? _a2 : {}),
          event.refEventId
        ]
      );
    },
    /** Builds (redacts) and appends one event. Never throws: logging must not break a desk action. */
    async record(input) {
      try {
        const e = buildDeskEvent(input);
        await store.append(e);
        return e;
      } catch (e) {
        return null;
      }
    },
    async list(filter = {}) {
      var _a2, _b;
      const where = [];
      const params = [];
      const add = (clause, v) => {
        params.push(v);
        where.push(clause.split("?").join(`$${params.length}`));
      };
      if (filter.workspaceId) add("workspace_id = ?", filter.workspaceId);
      if (filter.brand) add("brand = ?", filter.brand);
      if (filter.desk) add("desk = ?", filter.desk);
      if (filter.outcome) add("outcome = ?", filter.outcome);
      if (filter.objectId) add("object_id = ?", filter.objectId);
      if (filter.sinceIso) add("at >= ?::timestamptz", filter.sinceIso);
      if ((_a2 = filter.q) == null ? void 0 : _a2.trim()) {
        add("(object_id ilike ? or request ilike ? or error ilike ? or platform_url ilike ?)", `%${filter.q.trim()}%`);
      }
      params.push(Math.max(1, Math.min(1e3, (_b = filter.limit) != null ? _b : 200)));
      const res = await q(
        `select ${COLS} from ${table} ${where.length ? `where ${where.join(" and ")}` : ""} order by at desc, id desc limit $${params.length}`,
        params
      );
      return res.rows.map(toEvent);
    },
    async get(id) {
      const res = await q(`select ${COLS} from ${table} where id = $1`, [id]);
      return res.rows[0] ? toEvent(res.rows[0]) : null;
    },
    /** Open discrepancies over the last `days` (default 14). */
    async discrepancies(filter = {}) {
      var _a2;
      const since = new Date(Date.now() - ((_a2 = filter.days) != null ? _a2 : 14) * 864e5).toISOString();
      const events = await store.list({ workspaceId: filter.workspaceId, brand: filter.brand, sinceIso: since, limit: 1e3 });
      return openDeskDiscrepancies(events);
    },
    async dailyCounts(filter = {}) {
      var _a2;
      const since = new Date(Date.now() - ((_a2 = filter.days) != null ? _a2 : 7) * 864e5).toISOString();
      return deskDailyCounts(await store.list({ workspaceId: filter.workspaceId, brand: filter.brand, sinceIso: since, limit: 1e3 }));
    },
    /** Mark resolved with a note (required). Appends a resolve event; the problem stays in history. */
    async resolve(eventId, note, actor) {
      const clean = String(note || "").trim();
      if (clean.length < 3) throw new Error("Add a short note saying how this was resolved.");
      const target = await store.get(eventId);
      if (!target) return null;
      const e = buildDeskEvent({
        actor,
        brand: target.brand,
        workspaceId: target.workspaceId,
        desk: target.desk,
        action: "resolve",
        outcome: "info",
        objectId: target.objectId,
        channel: target.channel,
        request: `Resolved: ${clean.slice(0, 400)}`,
        platformPostId: target.platformPostId,
        platformUrl: target.platformUrl,
        refEventId: target.id,
        meta: { note: clean.slice(0, 500) }
      });
      await store.append(e);
      return e;
    }
  };
  return store;
}

// src/server/verifier-store.ts
var VIDEO_CHANNELS = /* @__PURE__ */ new Set(["youtube", "tiktok"]);
function deskPostToVerifiable(p, brand = "") {
  var _a, _b;
  const meta = (_a = p.aiMeta) != null ? _a : {};
  const verify = (_b = meta.verify) != null ? _b : {};
  const isVideo = VIDEO_CHANNELS.has(p.channel) || Boolean(p.videoUrl);
  const media = isVideo ? p.videoUrl ? [{ url: p.videoUrl, kind: "video" }] : [] : p.imageUrls.map((url) => ({ url, kind: "image" }));
  return {
    id: p.id,
    workspaceId: p.workspaceId,
    brand,
    channel: p.channel,
    externalId: p.externalId,
    externalUrl: p.externalUrl,
    status: p.status,
    scheduledAt: p.scheduledAt || null,
    publishedAt: p.publishedAt,
    caption: p.channel === "youtube" && p.title ? `${p.title}
${p.caption}` : p.caption,
    media,
    rollbacks: Number(meta.verifyRollbacks) || 0,
    isVideo,
    lastVerifyState: String(verify.state || "") || ""
  };
}
function createDeskVerifierStore(opts) {
  var _a;
  const now = (_a = opts.now) != null ? _a : (() => /* @__PURE__ */ new Date());
  const fp = async (m) => opts.mediaFingerprint && m.kind !== "video" ? opts.mediaFingerprint(m).catch(() => m) : m;
  return {
    async listForVerify(q) {
      const rows = await opts.store.listPublishedForVerify(q);
      const out = [];
      for (const row of rows) {
        const post = deskPostToVerifiable(row, opts.brand);
        post.media = await Promise.all(post.media.map(fp));
        out.push(post);
      }
      return out;
    },
    credsFor: (post) => opts.credsFor(post),
    async enrichObservation(observed) {
      var _a2;
      if (!((_a2 = observed.media) == null ? void 0 : _a2.length) || !opts.mediaFingerprint) return observed;
      return __spreadProps(__spreadValues({}, observed), { media: await Promise.all(observed.media.map(fp)) });
    },
    async saveVerify(post, result) {
      var _a2, _b, _c, _d, _e, _f;
      await opts.store.saveSocialPostVerify(post.id, {
        state: result.state,
        reasons: result.reasons,
        permalink: result.permalink,
        checkedAt: now().toISOString(),
        observed: result.observed ? {
          permalink: (_a2 = result.observed.permalink) != null ? _a2 : "",
          caption: (_c = (_b = result.observed.caption) == null ? void 0 : _b.slice(0, 600)) != null ? _c : "",
          media: (_d = result.observed.media) != null ? _d : [],
          bufferStatus: (_e = result.observed.bufferStatus) != null ? _e : "",
          code: (_f = result.observed.code) != null ? _f : null
        } : null
      });
    },
    async rollbackToApproved(post, plan) {
      return opts.store.rollbackFalsePublished(post.workspaceId, post.id, plan.scheduledAt, plan.attempt);
    },
    async nextOpenSlot(post) {
      var _a2, _b, _c;
      const taken = await opts.store.listTakenSlots(post.workspaceId, post.channel);
      const time = (_b = (_a2 = opts.slotTimeUtc) == null ? void 0 : _a2.call(opts, post)) != null ? _b : "14:30";
      return (_c = nextOpenDailySlots({ nowIso: now().toISOString(), takenIso: taken, count: 1, timeUtc: time })[0]) != null ? _c : null;
    }
  };
}

// src/server/admin-desk.ts
async function adminDeskPayload(log, query, extra = {}) {
  var _a;
  const days = Math.max(1, Math.min(30, (_a = query.days) != null ? _a : 14));
  const sinceIso = new Date(Date.now() - days * 864e5).toISOString();
  const connectionsP = extra.connections ? extra.connections().then((c) => buildConnectionDirectory(c.rows, { sources: c.sources })).catch(
    (err) => buildConnectionDirectory([], {
      sources: [{ source: "this deploy", ok: false, rows: 0, error: err instanceof Error ? err.message.slice(0, 200) : "Connections failed to load." }]
    })
  ) : Promise.resolve(void 0);
  const [events, discrepancies, counts, all, connections] = await Promise.all([
    log.list({ brand: query.brand, desk: query.desk, outcome: query.outcome, q: query.q, workspaceId: query.workspaceId, sinceIso, limit: 300 }),
    log.discrepancies({ brand: query.brand, workspaceId: query.workspaceId, days }),
    log.dailyCounts({ brand: query.brand, workspaceId: query.workspaceId, days: 7 }),
    log.list({ workspaceId: query.workspaceId, sinceIso, limit: 1e3 }),
    connectionsP
  ]);
  const brands = [...new Set(all.map((e) => e.brand).filter(Boolean))].sort();
  return __spreadValues({
    events,
    discrepancies: query.desk ? discrepancies.filter((d) => d.event.desk === query.desk) : discrepancies,
    counts,
    brands,
    autoRollback: extra.autoRollback
  }, connections ? { connections } : {});
}
function adminDeskQueryFromUrl(url) {
  const get = (k) => {
    var _a;
    return ((_a = url.searchParams.get(k)) == null ? void 0 : _a.trim()) || void 0;
  };
  const days = Number(get("days"));
  return { brand: get("brand"), desk: get("desk"), outcome: get("outcome"), q: get("q"), days: Number.isFinite(days) && days > 0 ? days : void 0 };
}
async function adminDeskAction(opts) {
  const b = opts.body && typeof opts.body === "object" ? opts.body : {};
  const action = String(b.action || "");
  const eventId = String(b.eventId || "").trim();
  const note = String(b.note || "").trim();
  if (!eventId) return { ok: false, status: 400, message: "Pick a log entry." };
  const event = await opts.log.get(eventId);
  if (!event) return { ok: false, status: 404, message: "That log entry was not found." };
  const write = async (input) => {
    var _a;
    const e = buildDeskEvent(__spreadProps(__spreadValues({ brand: event.brand, workspaceId: event.workspaceId }, input), { desk: (_a = input.desk) != null ? _a : event.desk, actor: opts.actor }));
    await opts.log.append(e);
    return e;
  };
  if (action === "resolve") {
    if (note.length < 3) return { ok: false, status: 400, message: "Add a short note saying how this was resolved." };
    await opts.log.resolve(eventId, note, opts.actor);
    return { ok: true, status: 200, message: "Marked resolved." };
  }
  if (action === "retry") {
    if (!opts.retry) return { ok: false, status: 400, message: "Retry is not available for this desk yet." };
    const r = await opts.retry(event, opts.actor);
    await write({
      action: "retry",
      outcome: r.ok ? "info" : "failed",
      objectId: event.objectId,
      channel: event.channel,
      request: `Retry from the Admin desk${note ? `: ${note}` : ""}`,
      error: r.ok ? "" : r.message,
      refEventId: event.id
    });
    return { ok: r.ok, status: r.ok ? 200 : 409, message: r.message };
  }
  if (action === "rollback") {
    if (!opts.loadPost || !opts.verifier) return { ok: false, status: 400, message: "Roll back and republish is only for social posts." };
    const post = await opts.loadPost(event);
    if (!post) return { ok: false, status: 404, message: "That post was not found." };
    if (post.status !== "published") return { ok: false, status: 409, message: "That post is not marked published, so there is nothing to roll back." };
    const plan = planFalsePublishedRollback({ post, nextOpenSlot: await opts.verifier.nextOpenSlot(post).catch(() => null), cap: Number.POSITIVE_INFINITY });
    if (plan.action === "cap_reached") return { ok: false, status: 409, message: "Rollback cap reached." };
    const ok = await applyRollback({ post, plan, store: opts.verifier, write, refEventId: event.id, actor: opts.actor, note });
    return ok ? { ok: true, status: 200, message: plan.action === "republish_now" ? "Rolled back to Approved. It republishes in a few minutes." : `Rolled back to Approved. It republishes at ${plan.scheduledAt}.` } : { ok: false, status: 409, message: "The post is no longer marked published." };
  }
  return { ok: false, status: 400, message: "Unknown action." };
}

// src/server/preflight-notify.ts
function socialPreflightNotify(input, config = {}) {
  return __spreadProps(__spreadValues({ desk: "Social" }, input), { sink: createPreflightCardFiler(config) });
}

// src/server/preflight-actions.ts
async function socialPreflightAction(store, input) {
  if (input.action !== "runPreflight" && input.action !== "overridePreflight") return null;
  if (!input.id) return { ok: false, status: 400, error: "Post id required." };
  try {
    if (input.action === "runPreflight") {
      const out = await store.runSocialPreflight(input.workspaceId, input.id, { stage: "approve", hooks: input.hooks });
      if (!out) return { ok: false, status: 404, error: "That post is gone." };
      return { ok: true, record: out.record };
    }
    if (!input.isOwner) return { ok: false, status: 403, error: "Only an owner can pass a post from review." };
    const reason = String(input.reason || "").trim();
    if (reason.length < PREFLIGHT_OVERRIDE_REASON_MIN) {
      return { ok: false, status: 400, error: `Write why this can pass review (at least ${PREFLIGHT_OVERRIDE_REASON_MIN} characters).` };
    }
    return { ok: true, record: await store.overrideSocialPreflight(input.workspaceId, input.id, { by: input.email, reason }) };
  } catch (err) {
    return { ok: false, status: 400, error: err instanceof Error ? err.message : "Preflight failed." };
  }
}
export {
  DESK_FIELDS,
  adminDeskAction,
  adminDeskPayload,
  adminDeskQueryFromUrl,
  assertBusinessRocketDesk,
  assertDeskColumns,
  assertSocialDesk,
  businessRocketAccountsSql,
  businessRocketDeletePostSql,
  businessRocketLibrarySql,
  businessRocketPostsSql,
  businessRocketQueueSql,
  columnIsReal,
  columnsInCreateTable,
  createDeskLogStore,
  createDeskVerifierStore,
  createSocialStore,
  deskColumnsWithNulls,
  deskPostToVerifiable,
  deskSelectList,
  deskSnapshotSql,
  gatherInstagramFraming,
  gatherSocialPreflightFacts,
  gatherVideoTiming,
  instagramFramingProblem,
  sameNameDeskColumns,
  socialClaimLockKey,
  socialFixGaps,
  socialMediaPublishCheck,
  socialMediaPublishHoldReason,
  socialPostChecklist,
  socialPreflightAction,
  socialPreflightNotify
};
