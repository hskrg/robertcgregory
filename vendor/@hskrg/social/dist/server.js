import {
  SOCIAL_AUTO_FIX_MAX,
  SOCIAL_BANNED_BRANDING,
  SOCIAL_PAST_DUE_CHANNELS,
  SOCIAL_PAST_DUE_GRACE_MS,
  SOCIAL_PAST_DUE_HORIZON_DAYS,
  SOCIAL_UNVERIFIED_CODE,
  applyRollback,
  bannedBrandingHits,
  buildConnectionDirectory,
  buildDeskEvent,
  checkBrandCardPresent,
  createBoardAlertSink,
  createPreflightCardFiler,
  demoScreenshotRuleLines,
  deskDailyCounts,
  deskLogSchemaSql,
  gateBeforeSocialSend,
  imageEvidenceOf,
  imageVisionReviewFlag,
  nextOpenDailySlots,
  openDeskDiscrepancies,
  peopleRuleLine,
  planFalsePublishedRollback,
  planPastDueReslots,
  platformPostProof,
  preflightGlobalFixCardDone,
  preflightGlobalFixMarker,
  runAlertPathChecks,
  runAlertPathSelfTest,
  socialAutoFixCount,
  socialPastDueLogEntry,
  storedLiveLink,
  withPlatformPostUrl,
  withPublishLog
} from "./chunk-6B2AIRSI.js";
import {
  ledgerEntriesFromUse
} from "./chunk-WG7OO7GM.js";
import {
  isPublishAuthFailure
} from "./chunk-7CYA2744.js";
import {
  ffmpegAvailable
} from "./chunk-YKQB2PL4.js";
import {
  gatherInstagramFraming,
  gatherSocialPreflightFacts,
  gatherVideoTiming,
  instagramFramingProblem,
  measureMinSceneSec,
  measureVideoFile,
  minSceneFromCuts,
  runMediaTool,
  socialMediaPublishCheck,
  socialMediaPublishHoldReason
} from "./chunk-K6HCDKKQ.js";
import {
  imageFactsStampMeta
} from "./chunk-72PXCYHP.js";
import {
  keywordGapFillHooks
} from "./chunk-AT4DVPOU.js";
import {
  appendPublishHistory,
  clearPublishApproval,
  fetchMediaContent,
  readPublishApproval,
  readPublishHistory,
  readPublishResults,
  recordPublishApproval,
  recordPublishResult,
  socialRequiredChecksProblem,
  socialVersionHash
} from "./chunk-N5UNTLPO.js";
import {
  socialFixGaps,
  socialPostChecklist
} from "./chunk-2OKWMZF7.js";
import "./chunk-V6BKOI5M.js";
import "./chunk-PL3QASWY.js";
import "./chunk-FIRCQWPM.js";
import "./chunk-5NGHBK7W.js";
import {
  SOCIAL_PAUSED_BANNER,
  SOCIAL_PAUSED_CODE,
  SOCIAL_PAUSED_HTTP_STATUS,
  isSocialProductionEnabled,
  socialProductionGate,
  socialPublishPauseGate
} from "./chunk-GBYBNFYZ.js";
import {
  DUPLICATE_CAPTION_STATUSES,
  FINAL_QA_MODEL,
  FINAL_QA_PROMPT_VERSION,
  appendFixGapsCauses,
  applySocialDirectives,
  flagUnverifiedPublish,
  nextFreeDay,
  prePublishCheck,
  preflightSocialPost,
  socialCauseGenerator,
  socialPreflightFingerprint,
  socialPreflightGate,
  socialPreflightRecordOf,
  socialPreflightRegistry,
  withResearchedContentType
} from "./chunk-CUFZ3ODB.js";
import {
  rebindVideoFileStampsSql,
  videoShakeFor
} from "./chunk-ZNYEEUKC.js";
import {
  PACE_HOOK_SECONDS,
  applyGeoHashtagsToCaption,
  brandNameForGeoPolicy,
  imageOverlayFromMeta,
  isTextImagePost,
  stripGbpHashtags
} from "./chunk-H4H2ET7G.js";
import "./chunk-WPTYTXJM.js";
import {
  OVERLAY_PNG_KEY,
  UNPUBLISHED_SOCIAL_WORKSPACES,
  appendPreflightCauseAttempts,
  approveCreativeProblems,
  readPngText,
  readPreflightRecord,
  readStillFit,
  stillFramingProblem,
  youtubeSeoFromAiMeta
} from "./chunk-VWYTJOEE.js";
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

// src/server/pre-gate-backfill.ts
var PUBLISH_GATE_BACKFILL_LIMIT = 25;
var PUBLISH_GATE_BACKFILL_CONCURRENCY = 4;
var PUBLISH_GATE_BACKFILL_BUDGET_MS = 12e4;
var HELD_RECHECK_LIMIT = 6;
async function backfillPreGateRows(deps, opts = {}) {
  var _a, _b, _c, _d, _e, _f, _g;
  const now = (_a = opts.now) != null ? _a : Date.now;
  const started = now();
  const budget = Math.min((_b = opts.budgetMs) != null ? _b : PUBLISH_GATE_BACKFILL_BUDGET_MS, opts.deadlineAt ? opts.deadlineAt - started : Infinity);
  const deadlineAt = (_c = opts.deadlineAt) != null ? _c : started + budget;
  const rows = await deps.listPreGateRows((_d = opts.limit) != null ? _d : PUBLISH_GATE_BACKFILL_LIMIT);
  const passed = [];
  const toHold = [];
  const deferred = [];
  let next = 0;
  const worker = async () => {
    while (next < rows.length) {
      const row = rows[next++];
      if (now() - started >= budget) {
        deferred.push(row.id);
        continue;
      }
      let pre;
      let timer;
      try {
        const late = new Promise((resolve) => {
          timer = setTimeout(() => resolve("late"), Math.max(0, deadlineAt - now()));
        });
        const got = await Promise.race([deps.runPreflight(row, { deadlineAt }), late]);
        if (got === "late") {
          deferred.push(row.id);
          continue;
        }
        pre = got;
        if (pre.deferred) {
          deferred.push(row.id);
          continue;
        }
      } catch (err) {
        const reason = `Preflight could not run: ${err instanceof Error ? err.message.slice(0, 200) : "error"}`;
        toHold.push({ row, reason, pre: { record: { status: "needs_review" }, passed: false, reason, hashes: null } });
        continue;
      } finally {
        clearTimeout(timer);
      }
      if (pre.passed && await deps.stamp(row, row.approvedBy || "system:backfill", pre)) passed.push(row.id);
      else toHold.push({ row, reason: pre.reason || "Preflight is not a 100% pass.", pre });
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min((_e = opts.concurrency) != null ? _e : PUBLISH_GATE_BACKFILL_CONCURRENCY, rows.length)) }, worker));
  const held = toHold.map((h) => ({ id: h.row.id, ownerScope: String(h.row.ownerScope || ""), network: String(h.row.network || ""), reason: h.reason }));
  if (held.length) {
    try {
      await deps.alert(held);
    } catch (e) {
      await deps.alert(held);
    }
    for (const h of toHold) await deps.hold(h.row, h.reason, h.pre);
  }
  let rechecked = { rechecked: [], approved: [] };
  if (deps.recheckHeld && now() < deadlineAt) {
    try {
      rechecked = await deps.recheckHeld({ limit: (_f = opts.recheckLimit) != null ? _f : HELD_RECHECK_LIMIT, deadlineAt });
    } catch (err) {
      console.warn("[social.pre-gate] held re-check failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  let fixed = { rerun: [], approved: [] };
  if (deps.rerunSystemFixed && now() < deadlineAt) {
    try {
      fixed = await deps.rerunSystemFixed({ limit: (_g = opts.recheckLimit) != null ? _g : HELD_RECHECK_LIMIT, deadlineAt });
    } catch (err) {
      console.warn("[social.pre-gate] system-fix rerun failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  return { checked: rows.length - deferred.length, passed, held, deferred, rechecked: rechecked.rechecked, reapproved: rechecked.approved, systemFixRerun: fixed.rerun, systemFixApproved: fixed.approved };
}
async function fileHeldRowsCard(held, where, file = createPreflightCardFiler()) {
  if (!held.length) return;
  const body = [
    `Held back to Drafts by the publish gate (PLAT-927): ${held.length} scheduled post(s) did not pass preflight at 100%.`,
    "",
    ...held.map((h) => `- post ${h.id} (${h.ownerScope}, ${h.network}): ${h.reason}`)
  ].join("\n");
  const r = await file({ brand: where.brand, brandLabel: where.brandLabel, desk: where.desk || "Social", itemId: held.map((h) => h.id).join(","), itemTitle: `${held.length} held post(s)`, itemUrl: where.itemUrl, checkIds: [...new Set(held.map((h) => (/\(([a-z.\-]+)/.exec(h.reason) || [])[1] || "preflight"))], body, event: "failed" });
  if (!["created", "commented", "duplicate"].includes(r.status)) throw new Error(`Held ${held.length} post(s) but the Staff alert card could not be filed (${r.status}).`);
}

// src/video/transcribe.ts
import { createHash } from "crypto";
var WHISPER_MODEL = "whisper-1";
var WHISPER_URL = "https://api.openai.com/v1/audio/transcriptions";
var SPOKEN_GAP_SEC = 0.6;
var MAX_VIDEO_BYTES = 200 * 1024 * 1024;
function spokenSeconds(spans) {
  if (!spans.length) return 0;
  let spoken = 0;
  let runStart = spans[0].s;
  let runEnd = spans[0].e;
  for (const w of spans.slice(1)) {
    if (w.s - runEnd <= SPOKEN_GAP_SEC) runEnd = Math.max(runEnd, w.e);
    else {
      spoken += runEnd - runStart;
      runStart = w.s;
      runEnd = w.e;
    }
  }
  spoken += runEnd - runStart;
  return spoken;
}
function voicePaceFromWords(words) {
  const spans = words.map((w) => ({ s: Number(w.start), e: Number(w.end) })).filter((w) => Number.isFinite(w.s) && Number.isFinite(w.e) && w.e >= w.s).sort((a, b) => a.s - b.s);
  if (!spans.length) return null;
  const spoken = spokenSeconds(spans);
  if (!(spoken > 0)) return null;
  const n = spans.length;
  const r2 = (x) => Math.round(x * 100) / 100;
  const cut = spans[0].s + PACE_HOOK_SECONDS;
  const hook = spans.filter((w) => w.s < cut);
  const body = spans.filter((w) => w.s >= cut);
  const hs = spokenSeconds(hook);
  const bs = spokenSeconds(body);
  const split = hook.length && body.length && hs > 0 && bs > 0 ? { hook: { words: hook.length, spokenSec: r2(hs) }, body: { words: body.length, spokenSec: r2(bs) } } : {};
  return __spreadValues({ words: n, spokenSec: r2(spoken), wordsPerSecond: r2(n / spoken) }, split);
}
var CACHE = /* @__PURE__ */ new Map();
var CACHE_MAX = 200;
var left = (deadlineAt, cap = 18e4) => Math.min(cap, deadlineAt ? deadlineAt - Date.now() : cap);
async function extractAudioMp3(video, deadlineAt) {
  try {
    const { runMediaTool: runMediaTool2 } = await import("./facts-Y42BNMRD.js");
    const { resolveFfmpegPath } = await import("./ffmpeg-path-V5V73S52.js");
    const { mkdtempSync, writeFileSync, readFileSync, rmSync } = await import("fs");
    const { join } = await import("path");
    const { tmpdir } = await import("os");
    const dir = mkdtempSync(join(tmpdir(), "voice-pace-"));
    try {
      const src = join(dir, "in.mp4");
      const out = join(dir, "audio.mp3");
      writeFileSync(src, video);
      const r = await runMediaTool2(resolveFfmpegPath(), ["-i", src, "-vn", "-ar", "16000", "-ac", "1", "-b:a", "32k", "-y", out], { timeoutMs: 12e4, deadlineAt });
      if (r.code !== 0) return null;
      return new Uint8Array(readFileSync(out));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  } catch (e) {
    return null;
  }
}
async function measureVoicePace(url, deps = {}) {
  const key = String(deps.openaiKey || "").trim();
  if (!key || !/^https:\/\//i.test(url) || !(left(deps.deadlineAt) > 0)) return null;
  const fetchImpl = deps.fetchImpl || fetch;
  try {
    const res = await fetchImpl(url, { signal: AbortSignal.timeout(Math.max(1, left(deps.deadlineAt, 6e4))) });
    if (!res.ok) return null;
    const video = new Uint8Array(await res.arrayBuffer());
    if (!video.length || video.length > MAX_VIDEO_BYTES) return null;
    const sha = createHash("sha256").update(video).digest("hex");
    const hit = CACHE.get(sha);
    if (hit) return hit;
    const audio = await (deps.extractAudio || extractAudioMp3)(video, deps.deadlineAt);
    if (!(audio == null ? void 0 : audio.length) || !(left(deps.deadlineAt) > 0)) return null;
    const form = new FormData();
    form.append("file", new Blob([audio], { type: "audio/mpeg" }), "audio.mp3");
    form.append("model", WHISPER_MODEL);
    form.append("response_format", "verbose_json");
    form.append("timestamp_granularities[]", "word");
    const r = await fetchImpl(WHISPER_URL, { method: "POST", headers: { Authorization: `Bearer ${key}` }, body: form, signal: AbortSignal.timeout(Math.max(1, left(deps.deadlineAt))) });
    if (!r.ok) return null;
    const data = await r.json().catch(() => null);
    const pace = voicePaceFromWords((data == null ? void 0 : data.words) || []);
    if (!pace) return null;
    const out = __spreadProps(__spreadValues({}, pace), { model: WHISPER_MODEL, mediaSha256: sha });
    if (CACHE.size >= CACHE_MAX) CACHE.delete(CACHE.keys().next().value);
    CACHE.set(sha, out);
    return out;
  } catch (e) {
    return null;
  }
}

// src/final-qa.ts
var FINAL_QA_MAX_TRIES = 3;
var FINAL_QA_TIMEOUT_MS = 45e3;
var FINAL_QA_MODEL_TRIES = 3;
var FINAL_QA_MAX_OUTPUT_TOKENS = 4096;
var MAX_IMAGE_BYTES = 8 * 1024 * 1024;
var MAX_VIDEO_BYTES2 = 18 * 1024 * 1024;
var MAX_CAROUSEL = 4;
var FINAL_QA_CHECKS = [
  "qa.media-present",
  "qa.renders",
  "qa.matches-caption",
  "qa.readable",
  "qa.correct-brand",
  "qa.no-wrong-branding",
  "qa.platform-fit",
  // PLAT-772 (Rob 12/7): no images of people, every brand (kit allowedPeople: the only exceptions).
  "qa.no-people",
  // PLAT-927 QA D4: the opening rubric (first line of the caption / title / transcript).
  "qa.opening-offer",
  "qa.opening-insider",
  "qa.opening-self",
  "qa.opening-quote"
];
function openingLine(asset) {
  return String(asset.caption || "").split("\n").map((l) => l.trim()).find(Boolean) || String(asset.title || "").trim();
}
var squash = (t) => String(t || "").replace(/\s+/g, " ").trim();
function quoteIsVerbatim(quote, asset) {
  const q = squash(String(quote != null ? quote : ""));
  if (q.length < 3) return false;
  return [asset.caption, asset.title, openingLine(asset), asset.transcript].some((src) => squash(String(src || "")).includes(q));
}
function finalQaPrompt(asset, brand, kind) {
  var _a, _b;
  return [
    `You are the final quality check for one ${asset.channel} ${kind} post for the brand "${brand.name}" before it is published. Be strict: when unsure, fail.`,
    "",
    `Brand kit: name "${brand.name}"; colors ${((_a = brand.palette) == null ? void 0 : _a.length) ? brand.palette.join(", ") : "(not given)"}; logo ${brand.logo || "(not described)"}.`,
    `These names must NEVER appear (wrong brand or banned): ${[...SOCIAL_BANNED_BRANDING, ...brand.otherFleetBrands || []].join(", ")}.`,
    // PLAT-772: only a brand whose kit lists demo sites gets the allow rule.
    ...demoScreenshotRuleLines(brand.name, brand.demoScreenshots, brand.otherFleetBrands || []),
    peopleRuleLine(brand.name, brand.allowedPeople),
    "",
    "Caption:",
    '"""',
    `${asset.title ? `${asset.title}
` : ""}${String(asset.caption || "").slice(0, 2200)}`,
    '"""',
    "",
    "Answer in JSON only, every key required:",
    "- mediaPresent (boolean): there is real media (not blank, not an error page, not a placeholder).",
    "- renders (boolean): the media renders cleanly (no broken image, corrupt frames, black or frozen video, cut-off layout).",
    "- matchesCaption (boolean): the media shows what the caption talks about.",
    "- readable (boolean): any text or app screenshot in the media is legible at phone feed size.",
    `- correctBrand (boolean): colors, logo and name are ${brand.name}'s (not another company's look; a generic blue card that looks like a different brand is false).`,
    "- noWrongBranding (boolean): none of the never-appear names, and no other company's logo or name, are visible or spoken.",
    `- platformFit (boolean): the format and framing suit ${asset.channel} (aspect, nothing important cropped, captions/text inside safe areas).`,
    `- noPeople (boolean): no person (face or body, in a photo, stock image or realistic illustration) is shown${((_b = brand.allowedPeople) == null ? void 0 : _b.length) ? " other than the allowed people above" : ""}. false when one is visible.`,
    "- reasons (object): for every false key, a short reason keyed by the same name.",
    "- opening (object): judge ONLY the first line of the caption (the opening):",
    `  "${openingLine(asset).slice(0, 300)}"`,
    `  with three keys, each { "answer": "yes" | "no" | "unsure", "quote": "<exact words copied from the caption or title that show it, or "" when the rule below allows>" }:`,
    "  - offerClear: can a first-time viewer who has never heard of the brand tell what the opening offers them? Always quote the words that show the offer (or that fail to).",
    `  - insiderTerms: does the opening use insider or product terms a first-time ${brand.name} viewer would not know? "yes" or "unsure": quote the terms. "no": quote "" (there is nothing to quote).`,
    '  - selfReferential: is the opening about the post itself (for example "Here is the walkthrough", "The next Short starts from...", "In this video") instead of the viewer? "yes" or "unsure": quote those words. "no": quote "" (there is nothing to quote).',
    '  A quote must be copied word for word. When you cannot decide, answer "unsure".'
  ].join("\n");
}
var KEY_TO_CHECK = {
  mediaPresent: "qa.media-present",
  renders: "qa.renders",
  matchesCaption: "qa.matches-caption",
  readable: "qa.readable",
  correctBrand: "qa.correct-brand",
  noWrongBranding: "qa.no-wrong-branding",
  platformFit: "qa.platform-fit",
  // PLAT-772: asked for every brand, required like the rest (fail closed).
  noPeople: "qa.no-people"
};
var OPENING_BAD = {
  offerClear: { bad: "no", check: "qa.opening-offer", label: "a first-time viewer cannot tell what the opening offers" },
  insiderTerms: { bad: "yes", check: "qa.opening-insider", label: "the opening uses insider terms" },
  selfReferential: { bad: "yes", check: "qa.opening-self", label: "the opening talks about the post itself, not the viewer" }
};
function openingRubricFailures(raw, asset) {
  if (!raw || typeof raw !== "object") return null;
  const o = raw;
  const out = [];
  for (const [key, rule] of Object.entries(OPENING_BAD)) {
    const item = o[key];
    if (!item || typeof item !== "object") return null;
    const answer = String(item.answer || "").toLowerCase();
    const quote = item.quote;
    if (answer !== "yes" && answer !== "no" && answer !== "unsure") return null;
    if (!squash(String(quote != null ? quote : ""))) {
      if (key !== "offerClear" && answer !== "unsure" && answer !== rule.bad) continue;
      return null;
    }
    if (!quoteIsVerbatim(quote, asset)) return null;
    if (answer === "unsure") out.push({ check: rule.check, reason: `${key}: the reviewer was unsure ("${squash(String(quote)).slice(0, 120)}").` });
    else if (answer === rule.bad) out.push({ check: rule.check, reason: `${rule.label}: "${squash(String(quote)).slice(0, 160)}".` });
  }
  return out;
}
function parseFinalQaAnswer(text, asset) {
  const raw = String(text != null ? text : "").trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  let j;
  try {
    j = JSON.parse(raw.slice(start, end + 1));
  } catch (e) {
    return null;
  }
  if (!j || typeof j !== "object") return null;
  const reasons = j.reasons && typeof j.reasons === "object" ? j.reasons : {};
  const out = [];
  for (const [key, check] of Object.entries(KEY_TO_CHECK)) {
    if (typeof j[key] !== "boolean") return null;
    if (j[key] === false) out.push({ check, reason: String(reasons[key] || "failed").slice(0, 300) });
  }
  if (asset) {
    const opening = openingRubricFailures(j.opening, asset);
    if (!opening) return null;
    out.push(...opening);
  }
  return out;
}
async function makeVideoProxy(video, deadlineAt) {
  try {
    const { resolveFfmpegPath } = await import("./ffmpeg-path-V5V73S52.js");
    const { runMediaTool: runMediaTool2 } = await import("./facts-Y42BNMRD.js");
    const { mkdtempSync, writeFileSync, readFileSync, rmSync } = await import("fs");
    const { join } = await import("path");
    const { tmpdir } = await import("os");
    const dir = mkdtempSync(join(tmpdir(), "qa-proxy-"));
    try {
      const src = join(dir, "in.mp4");
      const out = join(dir, "out.mp4");
      writeFileSync(src, video);
      const r = await runMediaTool2(resolveFfmpegPath(), ["-y", "-i", src, "-vf", "scale='if(gt(iw,ih),-2,720)':'if(gt(iw,ih),720,-2)',fps=12", "-c:v", "libx264", "-b:v", "600k", "-preset", "veryfast", "-c:a", "aac", "-ac", "1", "-b:a", "48k", out], { timeoutMs: 12e4, deadlineAt });
      if (r.code !== 0) return null;
      return new Uint8Array(readFileSync(out));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  } catch (e) {
    return null;
  }
}
function result(status, failures, model, now) {
  return { status, failures, model, at: (now ? now() : /* @__PURE__ */ new Date()).toISOString() };
}
async function withTimeout(p, ms) {
  let timer;
  try {
    return await Promise.race([
      p,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`timed out after ${ms} ms`)), ms);
      })
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
var FINAL_QA_CACHE = /* @__PURE__ */ new Map();
var FINAL_QA_CACHE_MAX = 500;
async function runSocialFinalQa(asset, brand, deps = {}) {
  const key = asset.versionHash ? `${asset.versionHash}|${brand.name}|${JSON.stringify([brand.allowedPeople || [], brand.demoScreenshots || null])}${asset.cacheSalt ? `|${asset.cacheSalt}` : ""}` : "";
  const hit = key ? FINAL_QA_CACHE.get(key) : void 0;
  if (hit) return hit;
  const r = await runSocialFinalQaUncached(asset, brand, deps);
  if (key && r.status !== "error") {
    if (FINAL_QA_CACHE.size >= FINAL_QA_CACHE_MAX) FINAL_QA_CACHE.delete(FINAL_QA_CACHE.keys().next().value);
    FINAL_QA_CACHE.set(key, r);
  }
  return r;
}
async function runSocialFinalQaUncached(asset, brand, deps) {
  var _a, _b, _c, _d, _e;
  const model = deps.model || FINAL_QA_MODEL;
  const video = String(asset.videoUrl || "").trim();
  const images = (asset.imageUrls || []).map((u) => String(u || "").trim()).filter(Boolean);
  if (!video && !images.length) return result("failed", [{ check: "qa.media-present", reason: "No image or video on the post." }], model, deps.now);
  const banned = bannedBrandingHits(`${asset.title || ""}
${asset.caption || ""}`, brand.otherFleetBrands || []);
  if (banned.length) return result("failed", [{ check: "qa.no-wrong-branding", reason: `The copy names ${banned.join(", ")}.` }], model, deps.now);
  if (!String(brand.name || "").trim()) return result("error", [{ check: "qa.correct-brand", reason: "No brand kit name was given to the final QA." }], model, deps.now);
  const kind = video ? "video" : images.length > 1 ? "carousel" : "image";
  const prompt = finalQaPrompt(asset, brand, kind);
  const timeoutMs = (_a = deps.timeoutMs) != null ? _a : FINAL_QA_TIMEOUT_MS;
  try {
    let askModel;
    if (deps.ask) {
      const media = video ? [{ url: video, mimeType: "video/mp4" }] : images.slice(0, MAX_CAROUSEL).map((url) => ({ url, mimeType: "image/*" }));
      askModel = async () => {
        try {
          return { text: await withTimeout(deps.ask({ prompt, media }), timeoutMs) };
        } catch (err) {
          return { error: `The final QA could not run: ${err instanceof Error ? err.message.slice(0, 200) : "error"}`, retry: true };
        }
      };
    } else {
      const apiKey = deps.apiKey !== void 0 ? deps.apiKey : String(typeof process !== "undefined" && ((_b = process.env) == null ? void 0 : _b.GEMINI_API_KEY) || "").trim();
      if (!apiKey) return result("error", [{ check: "qa.model", reason: "GEMINI_API_KEY is not set on this deploy, so the final QA could not run." }], model, deps.now);
      const fetchImpl = deps.fetchImpl || fetch;
      const parts = [];
      for (const url of video ? [video] : images.slice(0, MAX_CAROUSEL)) {
        if (!/^https:\/\//i.test(url)) return result("failed", [{ check: "qa.media-present", reason: `Media is not a public https URL: ${url.slice(0, 120)}` }], model, deps.now);
        const res = await withTimeout(fetchImpl(url, {}), timeoutMs);
        if (!res.ok) return result("failed", [{ check: "qa.renders", reason: `Media did not load (HTTP ${(_c = res.status) != null ? _c : "?"}).` }], model, deps.now);
        const type = String(res.headers.get("content-type") || "").split(";")[0].trim();
        if (!/^(image|video)\//.test(type)) return result("failed", [{ check: "qa.renders", reason: `Media is not an image or video (${type || "no type"}).` }], model, deps.now);
        let buf = new Uint8Array(await res.arrayBuffer());
        let mime = type;
        const cap = type.startsWith("video/") ? MAX_VIDEO_BYTES2 : MAX_IMAGE_BYTES;
        if (!buf.length) return result("failed", [{ check: "qa.renders", reason: "Media is empty." }], model, deps.now);
        if (buf.length > cap && type.startsWith("video/")) {
          const proxy = await (deps.makeVideoProxy || makeVideoProxy)(buf, deps.deadlineAt).catch(() => null);
          if (!proxy || !proxy.length || proxy.length > cap) return result("error", [{ check: "qa.model", reason: `The video is ${buf.length} bytes and no proxy under ${cap} bytes could be made for the final QA.` }], model, deps.now);
          buf = proxy;
          mime = "video/mp4";
        }
        if (buf.length > cap) return result("error", [{ check: "qa.model", reason: `Media is too large for the final QA (${buf.length} bytes).` }], model, deps.now);
        parts.push({ inlineData: { mimeType: mime, data: Buffer.from(buf).toString("base64") } });
      }
      parts.push({ text: prompt });
      const body = JSON.stringify({
        contents: [{ role: "user", parts }],
        generationConfig: { temperature: 0, maxOutputTokens: FINAL_QA_MAX_OUTPUT_TOKENS, responseMimeType: "application/json", thinkingConfig: { thinkingBudget: 0 } }
      });
      askModel = async () => {
        var _a2, _b2, _c2, _d2, _e2;
        try {
          const res = await withTimeout(
            fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey }, body }),
            timeoutMs
          );
          if (!res.ok) return { error: `The model answered HTTP ${(_a2 = res.status) != null ? _a2 : "?"}.`, retry: res.status === 429 || res.status === 408 || ((_b2 = res.status) != null ? _b2 : 500) >= 500 };
          const json = await res.json();
          return { text: (((_e2 = (_d2 = (_c2 = json.candidates) == null ? void 0 : _c2[0]) == null ? void 0 : _d2.content) == null ? void 0 : _e2.parts) || []).map((p) => p.text || "").join("") };
        } catch (err) {
          return { error: `The final QA could not run: ${err instanceof Error ? err.message.slice(0, 200) : "error"}`, retry: true };
        }
      };
    }
    let error = "The final QA could not run.";
    const tries = Math.max(1, Math.min(FINAL_QA_MODEL_TRIES, Math.floor((_d = deps.modelTries) != null ? _d : FINAL_QA_MODEL_TRIES)));
    for (let attempt = 0; attempt < tries; attempt++) {
      const got = await askModel();
      if ("error" in got) {
        error = got.error;
        if (!got.retry) break;
        continue;
      }
      if (!String((_e = got.text) != null ? _e : "").trim()) {
        error = "The model gave an empty answer.";
        continue;
      }
      const failures = parseFinalQaAnswer(got.text, asset);
      if (!failures) {
        error = "The model answer could not be read (not the required JSON, or a required quote was empty).";
        continue;
      }
      return result(failures.length ? "failed" : "passed", failures, model, deps.now);
    }
    return result("error", [{ check: "qa.model", reason: `${error} (after ${tries} ${tries === 1 ? "try" : "tries at most"})`.slice(0, 300) }], model, deps.now);
  } catch (err) {
    return result("error", [{ check: "qa.model", reason: `The final QA could not run: ${err instanceof Error ? err.message.slice(0, 200) : "error"}` }], model, deps.now);
  }
}
function finalQaDetail(r) {
  return r.failures.map((f) => `${f.check}: ${f.reason}`).join("; ").slice(0, 500) || r.status;
}
function finalQaFixDirectives(failures, n, post) {
  const out = [];
  const has = (...c) => failures.some((f) => c.includes(f.check));
  if (has("qa.opening-offer", "qa.opening-insider", "qa.opening-self", "qa.opening-quote")) {
    out.push({ kind: "text", set: { rewrite: n === 0 ? "opening-plain" : "brand-fresh" } });
  }
  if (has("qa.no-wrong-branding", "qa.matches-caption", "qa.correct-brand")) {
    out.push({ kind: "text", set: { rewrite: n === 0 ? "brand-fit" : "brand-fresh" } });
  }
  if (has("qa.media-present", "qa.renders", "qa.readable", "qa.correct-brand", "qa.platform-fit", "qa.matches-caption", "qa.no-wrong-branding", "qa.no-people")) {
    if (post.videoUrl) out.push({ kind: "video", set: n === 0 ? { regenerate: "media" } : { regenerate: "script" } });
    else if (n === 0) out.push({ kind: "image", set: { source: "gallery", exactSize: true, avoid: "off-brand" } });
    else out.push({ kind: "image", set: { source: "generate", exactSize: true } });
  }
  return out;
}

// src/final-qa-false-positive.ts
var QA_FALSE_POSITIVE_META = "qaFalsePositive";
function qaFalsePositiveCodes(r, aiMeta, versionHash = "") {
  if (r.status !== "failed") return [];
  const filed = (aiMeta == null ? void 0 : aiMeta[QA_FALSE_POSITIVE_META]) && typeof aiMeta[QA_FALSE_POSITIVE_META] === "object" ? aiMeta[QA_FALSE_POSITIVE_META] : {};
  return [...new Set(r.failures.map((f) => f.check).filter((c) => !QA_NOT_A_FALSE_POSITIVE.has(c)))].filter((c) => !(versionHash && filed[c] === versionHash));
}
var QA_NOT_A_FALSE_POSITIVE = /* @__PURE__ */ new Set(["qa.model", "qa.opening-quote"]);
function qaFalsePositiveBody(input) {
  const passed = input.preflightPassed.length ? input.preflightPassed.slice(0, 60).join(", ") : "(no required-pass list on the record)";
  return [
    `Preflight false positive: Gemini final QA failed **${input.qaCode}** on a post that passed preflight 100% (${input.brandLabel}, Social).`,
    "",
    `Why it failed: ${input.reason}`.slice(0, 400),
    `Item: post id ${input.itemId} (${input.title}). Version ${input.versionHash.slice(0, 12)}.`,
    `Preflight checks that passed this version: ${passed}.`,
    "",
    "Review why preflight passed it (a missing or weak check) and fix the check or the generator, not the item. The item goes back through the pipeline on its own."
  ].join("\n");
}

// src/server/check-only-rerun.ts
var CHECK_ONLY_RERUN_MAX_IDS = 10;
var CHECK_ONLY_FINAL_QA_DEPS = { modelTries: 1 };
var QA_MODEL_ERROR = (reason) => ({ status: "error", failures: [{ check: "qa.model", reason: reason.slice(0, 300) }], model: "", at: (/* @__PURE__ */ new Date()).toISOString() });
function checkOnlyFinalQaResult(r) {
  if (!r || typeof r !== "object") return QA_MODEL_ERROR("The final QA gave no answer.");
  const x = r;
  const failures = Array.isArray(x.failures) ? x.failures.filter((f) => f && typeof f.check === "string").map((f) => ({ check: f.check, reason: String(f.reason || "").slice(0, 300) })) : null;
  if (!failures) return QA_MODEL_ERROR("The final QA answer had no failure list.");
  if (x.status === "passed" && !failures.length) return { status: "passed", failures: [], model: String(x.model || ""), at: String(x.at || (/* @__PURE__ */ new Date()).toISOString()) };
  if (x.status === "failed" && failures.length) return { status: "failed", failures, model: String(x.model || ""), at: String(x.at || (/* @__PURE__ */ new Date()).toISOString()) };
  if (x.status === "error") return { status: "error", failures: failures.length ? failures : [{ check: "qa.model", reason: "The final QA could not run." }], model: String(x.model || ""), at: String(x.at || (/* @__PURE__ */ new Date()).toISOString()) };
  return QA_MODEL_ERROR(`The final QA answer could not be read (status ${String(x.status).slice(0, 40)}).`);
}
function parseCheckOnlyRerunBody(body) {
  if (!body || typeof body !== "object") return { ok: false, error: "Body must be JSON: { ids: string[], cacheSalt: string }." };
  const b = body;
  if (!Array.isArray(b.ids) || !b.ids.length) return { ok: false, error: "ids must be a non-empty array of post ids." };
  if (b.ids.length > CHECK_ONLY_RERUN_MAX_IDS) return { ok: false, error: `At most ${CHECK_ONLY_RERUN_MAX_IDS} ids per call (got ${b.ids.length}).` };
  const ids = [];
  for (const v of b.ids) {
    const id = typeof v === "string" ? v.trim() : "";
    if (!id || id.length > 200 || !/^[\w.:-]+$/.test(id)) return { ok: false, error: "Every id must be a post id (letters, digits, _ . : -)." };
    if (!ids.includes(id)) ids.push(id);
  }
  const cacheSalt = typeof b.cacheSalt === "string" ? b.cacheSalt.trim() : "";
  if (!cacheSalt || cacheSalt.length > 100) return { ok: false, error: "cacheSalt must be a non-empty string (at most 100 characters), fresh for this run." };
  return { ok: true, ids, cacheSalt };
}
async function runCheckOnlyRerun(io, id, o) {
  var _a, _b;
  const cacheSalt = String(o.cacheSalt || "").trim();
  if (!cacheSalt) throw new Error("checkOnlyRerun: a fresh cacheSalt is required.");
  const row = await io.load(id);
  if (!row) return { id, found: false, preflight: "not-found", preflightFailing: [], gemini: "not-run", geminiFailures: [], card: "none" };
  const base = { id, found: true, status: row.status };
  const facts = await io.gatherFacts(row);
  const ve = io.vendorError ? io.vendorError(row, facts) : "";
  if (ve) return __spreadProps(__spreadValues({}, base), { preflight: "not-run", preflightFailing: [], gemini: "error", geminiFailures: [{ check: "qa.model", reason: ve.slice(0, 300) }], card: "none", vendorError: true });
  const out = await preflightSocialPost(__spreadValues(__spreadValues(__spreadValues({
    post: row.post,
    stage: "approve",
    brand: row.brand,
    siblings: row.siblings,
    facts,
    retry: false,
    maxRetries: 0
  }, row.notify ? { notify: row.notify } : {}), row.cause ? { cause: row.cause } : {}), row.previous !== void 0 ? { previous: row.previous } : {}));
  await io.savePreflight(row, out.record, facts);
  const urls = [...row.post.imageUrls || [], ...row.post.videoUrl ? [row.post.videoUrl] : []];
  const got = await fetchMediaContent(urls, io.mediaFetch).catch((err) => ({ ok: false, url: "", reason: err instanceof Error ? err.message.slice(0, 200) : "fetch failed" }));
  if (got.ok) await io.saveMediaHashes(row, got.hashes);
  const now = await io.load(id);
  const vh = now ? socialVersionHash(now.post) : "";
  if (!got.ok) {
    const reason = `media.unfetchable: ${got.reason} (${got.url.slice(0, 120)})`;
    await io.savePublishResult(row, "preflight", "failed", reason);
    const status = (_a = /HTTP (\d{3}|\?)/.exec(got.reason)) == null ? void 0 : _a[1];
    await io.appendCauses(row, [{ checkId: "media.unfetchable", title: "Media could not be fetched and hashed", via: "fix-gaps", n: 0, changed: `check-only rerun (${cacheSalt}): no fix`, passed: false, measured: status ? `HTTP ${status}` : "fetch failed", reason: got.reason.slice(0, 200), failure: { reason: got.reason.slice(0, 200), blocker: "missing-asset", measured: status ? `HTTP ${status}` : "fetch failed" } }]);
    const card2 = await io.fail(row, { stage: "media", checks: ["media.unfetchable", ...out.record.review.map((r2) => r2.checkId)], reason, versionHash: vh, record: out.record });
    return __spreadProps(__spreadValues({}, base), { preflight: "failed", preflightFailing: ["media.unfetchable", ...out.record.review.map((r2) => r2.checkId)], gemini: "not-run", geminiFailures: [], version: vh.slice(0, 12), card: card2 });
  }
  const missing = out.record.status === "passed" && now ? socialRequiredChecksProblem(out.record, now.post, now.brand) : "";
  const passed = out.record.status === "passed" && !missing;
  await io.savePublishResult(row, "preflight", passed ? "passed" : "failed", missing || out.record.review.map((r2) => r2.checkId).join(", "));
  if (!passed) {
    const failing = out.record.review.map((r2) => r2.checkId);
    const checks = failing.length ? failing : ["preflight.required-checks"];
    const card2 = await io.fail(row, { stage: "preflight", checks, reason: missing || `Preflight failed (${checks.join(", ")})`, versionHash: vh, record: out.record });
    return __spreadProps(__spreadValues({}, base), { preflight: "failed", preflightFailing: checks, gemini: "not-run", geminiFailures: [], version: vh.slice(0, 12), card: card2 });
  }
  const cur = await io.load(id);
  if (!cur) return __spreadProps(__spreadValues({}, base), { preflight: "passed", preflightFailing: [], gemini: "not-run", geminiFailures: [], version: vh.slice(0, 12), card: "none" });
  const qaVersion = socialVersionHash(cur.post);
  const pfr = readPublishResults(cur.post.aiMeta).preflight;
  if (!pfr || pfr.status !== "passed" || pfr.versionHash !== qaVersion) {
    return __spreadProps(__spreadValues({}, base), { preflight: "passed", preflightFailing: [], gemini: "not-run", geminiFailures: [], version: qaVersion.slice(0, 12), card: "none" });
  }
  const p = cur.post;
  let r;
  try {
    r = checkOnlyFinalQaResult(
      await io.finalQa(
        __spreadProps(__spreadValues({
          channel: p.channel,
          format: p.format,
          caption: p.caption,
          title: p.title,
          imageUrls: p.imageUrls,
          videoUrl: p.videoUrl
        }, typeof ((_b = p.aiMeta) == null ? void 0 : _b.voiceoverScript) === "string" ? { transcript: p.aiMeta.voiceoverScript } : {}), {
          versionHash: qaVersion,
          cacheSalt
        }),
        cur.qaBrand,
        CHECK_ONLY_FINAL_QA_DEPS
      )
    );
  } catch (err) {
    r = QA_MODEL_ERROR(`The final QA could not run: ${err instanceof Error ? err.message.slice(0, 200) : "error"}`);
  }
  await io.savePublishResult(row, "gemini-qa", r.status, finalQaDetail(r), r.model ? `model:${r.model}` : "");
  if (r.status !== "passed") {
    const at = (/* @__PURE__ */ new Date()).toISOString();
    await io.appendCauses(
      row,
      r.failures.map((f) => ({ checkId: f.check, title: `Gemini final QA: ${f.check}`, via: "final-qa", n: 0, at, changed: `check-only rerun (${cacheSalt}): no fix`, passed: false, reason: f.reason, failure: { reason: f.reason, blocker: "unknown" } }))
    );
  }
  const result2 = __spreadProps(__spreadValues(__spreadProps(__spreadValues({}, base), { preflight: "passed", preflightFailing: [], gemini: r.status, geminiFailures: r.status === "passed" ? [] : r.failures }), r.model ? { geminiModel: r.model } : {}), { version: qaVersion.slice(0, 12) });
  if (r.status === "error") return __spreadProps(__spreadValues({}, result2), { card: "none", vendorError: true });
  if (r.status !== "failed") return __spreadProps(__spreadValues({}, result2), { card: "none" });
  const card = await io.fail(cur, { stage: "gemini", checks: [...new Set(r.failures.map((f) => f.check))], reason: `Gemini final QA failed: ${finalQaDetail(r)}`.slice(0, 600), versionHash: qaVersion, qa: r });
  return __spreadProps(__spreadValues({}, result2), { card });
}
async function runCheckOnlyRerunBatch(ids, run, o = {}) {
  var _a;
  const results = [];
  let stoppedAfter = "";
  for (const id of ids) {
    if (stoppedAfter) {
      results.push({ id, found: false, preflight: "not-run", preflightFailing: [], gemini: "not-run", geminiFailures: [], card: "none", stopped: `vendor error on ${stoppedAfter}` });
      continue;
    }
    try {
      const out = await run(id);
      results.push(out);
      if (out.vendorError) stoppedAfter = id;
    } catch (err) {
      (_a = o.onThrow) == null ? void 0 : _a.call(o, id, err);
      results.push({ id, preflight: "not-run", preflightFailing: [], gemini: "not-run", geminiFailures: [], card: "none", vendorError: true, error: "Could not run the check-only rerun for this post." });
      stoppedAfter = id;
    }
  }
  return __spreadValues({ results }, stoppedAfter ? { stoppedAfter } : {});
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
async function shippedSystemFixes(link, card, versionOf) {
  const out = [];
  for (const c of link.checks) {
    const now = versionOf(c.checkId);
    if (now !== null && now > c.version) out.push(`${c.checkId}@v${now}`);
    else {
      const done = await card(c.marker).catch(() => null);
      for (const cardId of (done == null ? void 0 : done.doneCardIds) || []) out.push(`${c.checkId}@card:${cardId}`);
    }
  }
  return [...new Set(out)].filter((k) => !link.reruns.includes(k) && !(link.seen || []).includes(k));
}
async function seenSystemFixKeys(checks, card) {
  var _a;
  const out = [];
  for (const c of checks) for (const id of ((_a = await card(c.marker).catch(() => null)) == null ? void 0 : _a.doneCardIds) || []) out.push(`${c.checkId}@card:${id}`);
  return out;
}
var SYSTEM_FIX_RERUN_LEAD_MINUTES = 30;
function systemFixRerunSlot(post, siblings, now = /* @__PURE__ */ new Date(), timeZone = "America/New_York") {
  const notBefore = now.getTime() + SYSTEM_FIX_RERUN_LEAD_MINUTES * 6e4;
  const t = Date.parse(String(post.scheduledAt || ""));
  const start = Number.isFinite(t) ? t : notBefore;
  const DAY = 864e5;
  const base = start > notBefore ? start : start + Math.ceil((notBefore - start) / DAY) * DAY;
  return nextFreeDay({ id: post.id, channel: post.channel, caption: "", scheduledAt: new Date(base).toISOString() }, siblings, 0, timeZone, notBefore - 1);
}
function readSystemFixLink(aiMeta) {
  const v = (aiMeta || {}).systemFix;
  if (!v || typeof v !== "object" || !Array.isArray(v.checks)) return null;
  return __spreadValues({
    brand: String(v.brand || ""),
    at: String(v.at || ""),
    fingerprint: String(v.fingerprint || ""),
    checks: v.checks.filter((c) => c && typeof c.checkId === "string").map((c) => ({ checkId: String(c.checkId), version: Number(c.version) || 0, marker: String(c.marker || "") })),
    reruns: Array.isArray(v.reruns) ? v.reruns.map(String) : []
  }, Array.isArray(v.seen) && v.seen.length ? { seen: v.seen.map(String) } : {});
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
var HELD_RECHECK_WINDOW_MS = 24 * 60 * 60 * 1e3;
var HELD_RECHECK_ROW_MS = 6e4;
var OVERRIDE_NEVER_COUNTS = "Cannot approve: this post was passed by an owner override, which never counts. Nothing is sent without a 100% preflight pass and a Gemini pass on this version, Publish now included.";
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
      `select id, workspace_id, channel, status, scheduled_at, caption, image_urls, video_url, ai_meta from ${posts}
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
      // PLAT-927: the media too, so a media change on a Buffer-held post withdraws it (never left stale).
      mediaUrl: String(r.video_url || "") || (Array.isArray(r.image_urls) ? String(r.image_urls[0] || "") : ""),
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
      visibility: p.visibility,
      // PLAT-927: the publish gate reads the approval and results from the stored ai_meta.
      aiMeta: p.aiMeta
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
      const head = new Uint8Array(await res.arrayBuffer());
      const isPng = head[0] === 137 && head[1] === 80;
      return isPng ? Boolean(readPngText(head, OVERLAY_PNG_KEY)) : false;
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
        const { measureVideoShake } = await import("./shake-M6EV3IY2.js");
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
  async function mirrorHistory(workspaceId, id, channel, e) {
    if (!opts.deskLog) return;
    const action = e.event === "approved" ? "approve" : e.event === "blocked" ? "failure" : "note";
    const outcome = e.event === "blocked" || e.event === "result" && e.status !== "passed" ? "failed" : e.event === "approval_cleared" ? "skipped" : "info";
    const what = e.event === "approved" ? `Approved by ${e.by || "unknown"} (version ${e.versionHash.slice(0, 12)}; preflight ${e.status || "none"})` : e.event === "result" ? `${e.result} ${e.status} on version ${e.versionHash.slice(0, 12)}${e.detail ? `: ${e.detail}` : ""}` : e.event === "blocked" ? `Publish gate blocked (${e.check}): ${e.detail || ""}` : `${e.event === "changed" ? "Changed" : "Approval cleared"}: ${e.detail || ""}`;
    try {
      await opts.deskLog(__spreadProps(__spreadValues({
        desk: "social",
        action,
        outcome,
        workspaceId,
        objectId: id,
        channel,
        actor: e.by || "system:publish-gate",
        request: what.slice(0, 500)
      }, outcome === "failed" ? { error: (e.detail || e.check || "").slice(0, 500) } : {}), {
        meta: { publishGate: e }
      }));
    } catch (e2) {
    }
  }
  async function addHistory(workspaceId, id, entries, extra = {}) {
    try {
      const cur = await q(`select channel, ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = cur.rows[0];
      if (!row) return;
      let meta = row.ai_meta && typeof row.ai_meta === "object" ? row.ai_meta : {};
      for (const e of entries) meta = appendPublishHistory(meta, e);
      await q(
        `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify(__spreadValues({ publishHistory: meta.publishHistory }, extra))]
      );
      for (const e of entries) await mirrorHistory(workspaceId, id, String(row.channel || ""), e);
    } catch (err) {
      console.warn("[social.publish-gate] history write failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  async function afterContentChange(workspaceId, id, reason) {
    try {
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = res.rows[0];
      if (!row) return;
      const p = toPost(row);
      const approval = readPublishApproval(p.aiMeta);
      if (!approval) return;
      const now = socialVersionHash(preflightPostOf(p));
      if (approval.versionHash === now) return;
      const at = (/* @__PURE__ */ new Date()).toISOString();
      const cleared = clearPublishApproval(p.aiMeta, { reason: `Changed after approval: ${reason}`, versionHash: now, at });
      await q(
        `update ${posts} set ai_meta = (coalesce(ai_meta::jsonb, '{}'::jsonb) - 'publishApproval'), updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id]
      );
      await addHistory(workspaceId, id, [
        { at, event: "changed", versionHash: now, detail: reason },
        ...readPublishHistory(cleared).slice(-1)
      ]);
      if (p.status === "scheduled") {
        await holdForFix(id, {
          reason: `Changed since approval (${reason}). Run preflight and approve the new version.`,
          flags: [{ field: "caption", message: "Changed after approval." }],
          stage: "publish",
          at
        }, void 0, { repair: false });
      }
    } catch (err) {
      console.warn("[social.publish-gate] change check failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  async function alertHeld(workspaceId, id, channel, hold, gateBlock) {
    let delivered = false;
    try {
      if (opts.onPublishHeld) {
        await opts.onPublishHeld({ workspaceId, id, reason: hold.reason, channel, hold });
        delivered = true;
      } else if (opts.onPublishFailed) {
        await opts.onPublishFailed({ workspaceId, id, message: hold.reason, code: "held", channel });
        delivered = true;
      }
    } catch (err) {
      console.error("[social.hold] Staff alert failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
    if (cardSink) {
      const notify = notifyFor(workspaceId, id);
      try {
        const file = () => cardSink({
          brand: (notify == null ? void 0 : notify.brand) || workspaceId,
          brandLabel: notify == null ? void 0 : notify.brandLabel,
          desk: (notify == null ? void 0 : notify.desk) || "Social",
          itemId: id,
          itemTitle: id,
          itemUrl: (notify == null ? void 0 : notify.itemUrl) || "",
          channel,
          checkIds: gateBlock ? [gateBlock.check] : hold.flags.map((f) => `hold.${f.field}`),
          body: `Held back to Drafts before send (${channel}): ${hold.reason}`,
          event: "failed"
        });
        const ok = (r2) => !r2 || !r2.status || ["created", "commented", "duplicate"].includes(r2.status);
        let r = await file().catch(() => ({ status: "failed" }));
        if (!ok(r)) r = await file().catch(() => ({ status: "failed" }));
        if (ok(r)) delivered = true;
      } catch (err) {
        console.error("[social.hold] board card failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
      }
    }
    if (!delivered) throw new Error(`Post ${id} was held back to Drafts (${hold.reason.slice(0, 200)}) but no Staff alert could be delivered (Slack / board card).`);
  }
  async function holdForFix(id, hold, gateBlock, o = {}) {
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
    {
      const cur = await q(`select ${postCols} from ${posts} where id = $1`, [id]).catch(() => ({ rows: [] }));
      const p = cur.rows[0] ? toPost(cur.rows[0]) : null;
      const vh = (gateBlock == null ? void 0 : gateBlock.versionHash) || (p ? socialVersionHash(preflightPostOf(p)) : "");
      const at = (/* @__PURE__ */ new Date()).toISOString();
      const entries = [];
      if (gateBlock) entries.push({ at, event: "blocked", versionHash: vh, check: gateBlock.check, detail: gateBlock.reason });
      if (p && readPublishApproval(p.aiMeta)) entries.push({ at, event: "approval_cleared", versionHash: vh, detail: hold.reason.slice(0, 300) });
      if (p && readPublishApproval(p.aiMeta)) {
        await q(`update ${posts} set ai_meta = (coalesce(ai_meta::jsonb, '{}'::jsonb) - 'publishApproval') where id = $1`, [id]).catch(() => void 0);
      }
      if (entries.length) await addHistory(workspaceId, id, entries);
    }
    const channel = String(row.channel || "");
    if (o.repair !== false && await tryAutoRepair(workspaceId, id)) return true;
    await alertHeld(workspaceId, id, channel, hold, gateBlock);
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
  if (!opts.onPublishHeld && !opts.onPublishFailed && !cardSink) {
    throw new Error("createSocialStore: no Staff alert path for held posts. Wire onPublishHeld (Slack / Staff alert) or keep the preflight board card filer.");
  }
  const AUTO_FIX_MAX = SOCIAL_AUTO_FIX_MAX;
  const autoFixCount = socialAutoFixCount;
  const brandRules = (workspaceId) => !(pf == null ? void 0 : pf.brand) ? {} : typeof pf.brand === "function" ? pf.brand(workspaceId) : pf.brand;
  const fixHooksFor = async (workspaceId) => {
    var _a2, _b;
    const own = (_a2 = opts.fixHooks) == null ? void 0 : _a2.call(opts, workspaceId);
    const cfg = await (async () => {
      var _a3;
      return (_a3 = opts.keywordAi) == null ? void 0 : _a3.call(opts, workspaceId);
    })().catch(() => null);
    const brandName = String(((_b = brandRules(workspaceId).brandNames) == null ? void 0 : _b[0]) || "").trim();
    if (!(cfg == null ? void 0 : cfg.openaiKey) || !brandName) return own;
    return __spreadValues(__spreadValues({}, keywordGapFillHooks(cfg, { brandName })), own || {});
  };
  const fullHooksFor = async (workspaceId, given) => {
    const base = await fixHooksFor(workspaceId);
    return base || given ? __spreadValues(__spreadValues({}, base || {}), given || {}) : void 0;
  };
  const voicePaceProbeFor = async (workspaceId) => {
    if (opts.probeVoicePace !== void 0) return opts.probeVoicePace || void 0;
    const cfg = await (async () => {
      var _a2;
      return (_a2 = opts.keywordAi) == null ? void 0 : _a2.call(opts, workspaceId);
    })().catch(() => null);
    const key = String((cfg == null ? void 0 : cfg.openaiKey) || "").trim();
    return key ? (url) => measureVoicePace(url, { openaiKey: key }) : void 0;
  };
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
      createdAt: p.createdAt || null,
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
  async function queuedCaptionsFor(post) {
    try {
      const res = await q(
        `select id, channel, status, caption from ${posts}
         where workspace_id = $1 and id <> $2 and channel = $3 and status = any($4::text[])
         limit 500`,
        [post.workspaceId || "", post.id, post.channel, [...DUPLICATE_CAPTION_STATUSES]]
      );
      return res.rows.map((r) => ({ id: String(r.id), channel: String(r.channel), status: String(r.status), caption: String(r.caption || "") }));
    } catch (e) {
      return null;
    }
  }
  async function gatherFor(post, brand, o = {}) {
    var _a2;
    const probeVoicePace = o.checkOnly ? void 0 : await voicePaceProbeFor(String(post.workspaceId || ""));
    const imageOnly = Boolean((_a2 = post.imageUrls) == null ? void 0 : _a2.length) && !String(post.videoUrl || "").trim();
    const pre = imageOnly && opts.creativeCheck !== false ? await fetchMediaContent(post.imageUrls || [], opts.mediaFetch).catch(() => null) : null;
    const measuredMediaHashes = pre && pre.ok ? { measuredMediaHashes: pre.hashes } : {};
    const gathered = __spreadProps(__spreadValues({}, await gatherSocialPreflightFacts(post, brand, __spreadValues(__spreadValues({}, factProbes()), probeVoicePace ? { probeVoicePace } : {}))), { queuedCaptions: await queuedCaptionsFor(post) });
    const extraFacts = opts.preflightFacts;
    const extra = extraFacts ? await (async () => extraFacts(post))().catch((err) => {
      if (o.checkOnly) return {};
      throw err;
    }) : {};
    const out = __spreadValues({}, gathered);
    for (const [k, v] of Object.entries(extra || {})) if (out[k] === void 0 || out[k] === null) out[k] = v;
    return __spreadValues(__spreadValues({}, out), measuredMediaHashes);
  }
  const factProbes = () => ({
    network: opts.creativeCheck !== false,
    strictMedia: opts.strictMedia !== false,
    measureVideoShake: opts.measureVideoShake,
    probeImageOverlay: opts.probeImageOverlay,
    probeStillFit: opts.probeStillFit,
    probeImageVision: opts.probeImageVision,
    // PLAT-772 (g1): the store stamps what it measured, so it never reads a stamp back as a measurement.
    readImageFactsStamp: false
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
  async function stampImageFacts(workspaceId, id, stored, judged, facts) {
    try {
      if (!facts) return;
      if (socialVersionHash(stored) !== socialVersionHash(__spreadProps(__spreadValues({}, judged), { aiMeta: stored.aiMeta }))) return;
      const patch = imageFactsStampMeta(stored, facts);
      if (!("imageFactsStamp" in patch)) return;
      await q(`update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`, [workspaceId, id, JSON.stringify(patch)]);
    } catch (err) {
      console.warn("[social.preflight] image facts not stamped", workspaceId, id, err instanceof Error ? err.message.slice(0, 120) : "failed");
    }
  }
  async function runPreflightFor(workspaceId, id, o = {}) {
    var _a2;
    const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
    const row = res.rows[0];
    if (!row) return null;
    const p = toPost(row);
    const brand = brandRules(workspaceId);
    let post = preflightPostOf(p);
    const hooks = o.stage === "draft" ? o.hooks : await fullHooksFor(workspaceId, o.hooks);
    if (o.stage !== "draft" && (hooks == null ? void 0 : hooks.researchKeyword)) {
      const typed = await withResearchedContentType(post, (x) => hooks.researchKeyword(x, { fresh: false }));
      if (typed) post = typed;
    }
    const firstFacts = o.stage === "draft" ? {} : await gatherFor(post, brand);
    const used = autoFixCount(p.aiMeta);
    const remaining = Math.max(0, AUTO_FIX_MAX - used);
    const visionMissed = o.stage !== "draft" && Boolean(opts.probeImageVision) && imageVisionReviewFlag(post, firstFacts.imageVision) !== "";
    const out = await preflightSocialPost({
      post,
      stage: o.stage || "approve",
      brand,
      siblings: await preflightSiblings(p),
      facts: firstFacts,
      gatherFacts: o.stage === "draft" ? void 0 : (next) => gatherFor(next, brand),
      hooks,
      retry: o.retry === false || remaining === 0 ? false : o.retry,
      maxRetries: remaining,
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
    const measured = firstFacts.videoFile ? { videoMeasured: firstFacts.videoFile } : {};
    await savePreflight(workspaceId, id, out.record, __spreadValues(__spreadValues(__spreadValues({}, meta ? Object.fromEntries(Object.entries(meta).filter(([k]) => k !== "preflight")) : {}), reviewFlag), measured));
    if (o.stage !== "draft") await linkSystemFix(workspaceId, id, out.record, p.aiMeta);
    const retriesUsed = Math.max(0, out.record.attempts.length - 1);
    if (retriesUsed) {
      await q(
        `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify({ autoFix: { count: used + retriesUsed, at: (/* @__PURE__ */ new Date()).toISOString() } })]
      );
    }
    if (out.changed) await afterContentChange(workspaceId, id, "preflight retry changed the post");
    let mediaOk = true;
    if (o.stage !== "draft") {
      const hashed = await hashPostMedia(workspaceId, id);
      mediaOk = hashed.ok;
      if (!hashed.ok) {
        await savePublishResult(workspaceId, id, "preflight", "failed", `media.unfetchable: ${hashed.reason}`);
        const status = (_a2 = /HTTP (\d{3}|\?)/.exec(hashed.reason)) == null ? void 0 : _a2[1];
        await appendQaCauses(workspaceId, id, [{ checkId: "media.unfetchable", title: "Media could not be fetched and hashed", via: "fix-gaps", n: 0, changed: "media hash at preflight", passed: false, measured: status ? `HTTP ${status}` : "fetch failed", reason: hashed.reason.slice(0, 200), failure: { reason: hashed.reason.slice(0, 200), blocker: "missing-asset", measured: status ? `HTTP ${status}` : "fetch failed" } }]);
      } else {
        const brandNow = brandRules(workspaceId);
        const cur = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
        const missing = out.record.status === "passed" && cur.rows[0] ? socialRequiredChecksProblem(out.record, preflightPostOf(toPost(cur.rows[0])), brandNow) : "";
        if (cur.rows[0]) await stampImageFacts(workspaceId, id, preflightPostOf(toPost(cur.rows[0])), out.post, out.facts);
        await savePublishResult(
          workspaceId,
          id,
          "preflight",
          out.record.status === "passed" && !missing ? "passed" : "failed",
          missing || out.record.review.map((r) => r.checkId).join(", ")
        );
      }
    }
    if (o.stage !== "draft" && out.record.status === "passed" && mediaOk && !o.skipFinalQa) await runFinalQaLoop(workspaceId, id, hooks);
    return { record: out.record, changed: out.changed, mediaOk };
  }
  function checkOnlyIo() {
    const load = async (id) => {
      const res = await q(`select ${postCols} from ${posts} where id = $1`, [id]);
      if (!res.rows[0]) return null;
      const p = toPost(res.rows[0]);
      const ws = p.workspaceId;
      return { id: p.id, workspaceId: ws, status: p.status, post: preflightPostOf(p), brand: brandRules(ws), qaBrand: qaBrandFor(ws, p.id), siblings: await preflightSiblings(p), notify: notifyFor(ws, p.id) };
    };
    return {
      load,
      gatherFacts: (row) => gatherFor(row.post, row.brand, { checkOnly: true }),
      savePreflight: async (row, record, facts) => {
        const measured = facts.videoFile ? { videoMeasured: facts.videoFile } : {};
        await savePreflight(row.workspaceId, row.id, record, measured);
      },
      saveMediaHashes: async (row, hashes) => {
        await q(
          `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
          [row.workspaceId, row.id, JSON.stringify({ mediaContentHashes: hashes })]
        );
      },
      savePublishResult: (row, name, status, detail, by) => savePublishResult(row.workspaceId, row.id, name, status, detail, by),
      appendCauses: (row, attempts) => appendQaCauses(row.workspaceId, row.id, attempts),
      fail: async (row, f) => {
        var _a2, _b;
        const cur = await load(row.id);
        const aiMeta = (_a2 = cur == null ? void 0 : cur.post.aiMeta) != null ? _a2 : row.post.aiMeta;
        const review = f.checks.map((checkId) => ({ checkId }));
        await linkSystemFix(row.workspaceId, row.id, f.stage === "preflight" && f.record ? f.record : { status: "needs_review", review, fingerprint: f.versionHash }, aiMeta);
        if (f.stage === "preflight") return ((_b = f.record) == null ? void 0 : _b.status) === "needs_review" && cardSink ? "filed" : "none";
        if (f.stage !== "gemini" || !f.qa) return "none";
        return fileFinalQaCard(row.workspaceId, row.id, f.qa, { checkOnly: true });
      },
      // One model call, no retry (stop on the first vendor error). A desk's own finalQa is called as it is wired.
      finalQa: async (asset, brand, deps) => opts.finalQa === false ? null : opts.finalQa ? opts.finalQa(asset, brand) : runSocialFinalQa(asset, brand, deps),
      // The desk's image look was due and gave no answer (Gemini error / timeout): a vendor error.
      vendorError: (row, facts) => opts.probeImageVision && (row.post.imageUrls || [])[0] && !String(row.post.videoUrl || "").trim() && facts.imageVision == null ? "The image look (vision model) did not answer." : "",
      mediaFetch: opts.mediaFetch
    };
  }
  async function hashPostMedia(workspaceId, id) {
    try {
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      if (!res.rows[0]) return { ok: false, reason: "post gone" };
      const p = toPost(res.rows[0]);
      const urls = [...p.imageUrls || [], ...p.videoUrl ? [p.videoUrl] : []];
      const got = await fetchMediaContent(urls, opts.mediaFetch);
      if (!got.ok) return { ok: false, reason: `${got.reason} (${got.url.slice(0, 120)})` };
      await q(
        `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify({ mediaContentHashes: got.hashes })]
      );
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: err instanceof Error ? err.message.slice(0, 200) : "hash failed" };
    }
  }
  async function mediaHashesCurrent(p) {
    const urls = [...p.imageUrls || [], ...p.videoUrl ? [p.videoUrl] : []];
    const got = await fetchMediaContent(urls, opts.mediaFetch);
    if (!got.ok) return false;
    const stored = (p.aiMeta || {}).mediaContentHashes || {};
    return Object.entries(got.hashes).every(([u, h]) => stored[u] === h);
  }
  async function savePublishResult(workspaceId, id, name, status, detail = "", by = "") {
    try {
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = res.rows[0];
      if (!row) return;
      const p = toPost(row);
      const versionHash = socialVersionHash(preflightPostOf(p));
      const next = recordPublishResult(p.aiMeta, name, __spreadValues({ status, versionHash, detail }, by ? { by } : {}));
      await q(
        `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify({ publishResults: next.publishResults, publishHistory: next.publishHistory })]
      );
      const last = readPublishHistory(next).slice(-1)[0];
      if (last) await mirrorHistory(workspaceId, id, p.channel, last);
    } catch (err) {
      console.warn("[social.publish-gate] result write failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  const finalQa = opts.finalQa === false ? null : opts.finalQa || ((asset, brand) => runSocialFinalQa(asset, brand));
  function qaBrandFor(workspaceId, postId) {
    var _a2;
    const b = brandRules(workspaceId);
    const label = (pf == null ? void 0 : pf.notify) ? pf.notify(workspaceId, postId).brandLabel : "";
    return __spreadValues(__spreadValues({
      name: String(b.brandName || label || "").trim(),
      palette: b.palette,
      logo: b.logo,
      otherFleetBrands: (b.brandOtherBrands || []).map((o) => o.brand)
    }, b.demoScreenshots ? { demoScreenshots: b.demoScreenshots } : {}), ((_a2 = b.allowedPeople) == null ? void 0 : _a2.length) ? { allowedPeople: b.allowedPeople } : {});
  }
  async function appendQaCauses(workspaceId, id, attempts) {
    var _a2;
    if (!attempts.length) return;
    try {
      const res = await q(`select ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const meta = ((_a2 = res.rows[0]) == null ? void 0 : _a2.ai_meta) || {};
      const record = readPreflightRecord(meta.preflight);
      if (!record) return;
      const notify = notifyFor(workspaceId, id);
      const next = appendPreflightCauseAttempts(__spreadValues(__spreadValues({}, meta.preflight), record), attempts, {
        desk: (notify == null ? void 0 : notify.desk) || "Social",
        brand: (notify == null ? void 0 : notify.brand) || workspaceId,
        workspace: workspaceId,
        itemId: id,
        generator: socialCauseGenerator(meta, attempts[0].checkId)
      });
      await q(
        `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify({ preflight: next })]
      );
    } catch (err) {
      console.warn("[social.final-qa] cause write failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  async function runFinalQaLoop(workspaceId, id, hooks) {
    var _a2, _b;
    if (!finalQa) return null;
    let last = null;
    let lastChange = "Gemini final QA on the version that passed preflight.";
    let failedBefore = [];
    try {
      for (let n = 0; n < FINAL_QA_MAX_TRIES; n++) {
        const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
        if (!res.rows[0]) return last;
        const p = toPost(res.rows[0]);
        const vh = socialVersionHash(preflightPostOf(p));
        const pfr = readPublishResults(p.aiMeta).preflight;
        if (!pfr || pfr.status !== "passed" || pfr.versionHash !== vh) return last;
        let r;
        try {
          const salt = (((_a2 = readSystemFixLink(p.aiMeta)) == null ? void 0 : _a2.reruns) || []).join(",");
          r = await finalQa(__spreadValues({ channel: p.channel, format: p.format, caption: p.caption, title: p.title, imageUrls: p.imageUrls, videoUrl: p.videoUrl, transcript: typeof ((_b = p.aiMeta) == null ? void 0 : _b.voiceoverScript) === "string" ? p.aiMeta.voiceoverScript : void 0, versionHash: vh }, salt ? { cacheSalt: salt } : {}), qaBrandFor(workspaceId, id));
        } catch (err) {
          r = { status: "error", failures: [{ check: "qa.model", reason: err instanceof Error ? err.message.slice(0, 200) : "error" }], model: "", at: (/* @__PURE__ */ new Date()).toISOString() };
        }
        await savePublishResult(workspaceId, id, "gemini-qa", r.status, finalQaDetail(r), r.model ? `model:${r.model}` : "");
        last = r;
        {
          const at = (/* @__PURE__ */ new Date()).toISOString();
          const failedNow = r.status === "passed" ? [] : r.failures.map((f) => f.check);
          await appendQaCauses(workspaceId, id, [
            ...r.failures.filter(() => r.status !== "passed").map((f) => ({ checkId: f.check, title: `Gemini final QA: ${f.check}`, via: "final-qa", n, at, changed: lastChange, passed: false, reason: f.reason, failure: { reason: f.reason, blocker: "unknown" } })),
            ...failedBefore.filter((c) => !failedNow.includes(c)).map((c) => ({ checkId: c, via: "final-qa", n, at, changed: lastChange, passed: true }))
          ]);
          failedBefore = failedNow;
        }
        if (r.status === "passed") return r;
        if (r.status === "error") return r;
        await fileFalsePositiveCards(workspaceId, id, p, vh, r);
        if (n === FINAL_QA_MAX_TRIES - 1) break;
        const directives = finalQaFixDirectives(r.failures, n, p);
        const used = autoFixCount(p.aiMeta);
        if (!hooks || !directives.length || used >= AUTO_FIX_MAX) break;
        await q(`update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`, [workspaceId, id, JSON.stringify({ autoFix: { count: used + 1, at: (/* @__PURE__ */ new Date()).toISOString() } })]);
        const out = await applySocialDirectives({ post: preflightPostOf(p), stage: "approve", brand: brandRules(workspaceId) }, directives, hooks);
        const next = out.post;
        if (socialVersionHash(next) === vh) break;
        await q(
          `update ${posts} set caption = $3, title = $4, link_url = $5, image_urls = $6::jsonb, video_url = $7, updated_at = now()
           where workspace_id = $1 and id = $2 and status = any($8::text[])`,
          [workspaceId, id, next.caption, next.title || "", next.linkUrl || "", JSON.stringify(next.imageUrls || []), next.videoUrl || "", EDITABLE]
        );
        await afterContentChange(workspaceId, id, `final QA fix: ${(out.applied || []).join(", ") || "media/copy changed"}`);
        lastChange = `Fix gaps round ${n + 1}: ${(out.applied || []).join(", ") || "media/copy changed"}`.slice(0, 200);
        const again = await runPreflightFor(workspaceId, id, { stage: "approve", hooks, retry: true, skipFinalQa: true });
        if (!again || again.record.status !== "passed") return last;
      }
      if (last && last.status !== "passed") {
        const cur = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
        if (cur.rows[0] && last.failures.length) {
          const p = toPost(cur.rows[0]);
          await linkSystemFix(workspaceId, id, { status: "needs_review", review: last.failures.map((f) => ({ checkId: f.check })), fingerprint: socialVersionHash(preflightPostOf(p)) }, p.aiMeta);
        }
        await fileFinalQaCard(workspaceId, id, last);
      }
    } catch (err) {
      console.warn("[social.final-qa] loop failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
    return last;
  }
  async function fileFalsePositiveCards(workspaceId, id, p, vh, r) {
    var _a2, _b, _c, _d;
    const codes = cardSink ? qaFalsePositiveCodes(r, p.aiMeta, vh) : [];
    if (!codes.length) return;
    const notify = notifyFor(workspaceId, id);
    const title = (String(p.title || "").trim() || String(p.caption || "").split("\n").find((l) => l.trim()) || id).replace(/\s+/g, " ").slice(0, 80);
    const preflightPassed = ((_b = readPreflightRecord((_a2 = p.aiMeta) == null ? void 0 : _a2.preflight)) == null ? void 0 : _b.requiredPassed) || [];
    const filed = __spreadValues({}, ((_c = p.aiMeta) == null ? void 0 : _c[QA_FALSE_POSITIVE_META]) || {});
    for (const qaCode of codes) {
      const reason = ((_d = r.failures.find((f) => f.check === qaCode)) == null ? void 0 : _d.reason) || "failed";
      try {
        await cardSink({
          brand: (notify == null ? void 0 : notify.brand) || workspaceId,
          brandLabel: notify == null ? void 0 : notify.brandLabel,
          desk: (notify == null ? void 0 : notify.desk) || "Social",
          itemId: id,
          itemTitle: title,
          itemUrl: (notify == null ? void 0 : notify.itemUrl) || "",
          event: "failed",
          checkIds: [qaCode],
          reason,
          body: qaFalsePositiveBody({ qaCode, reason, itemId: id, title, brandLabel: (notify == null ? void 0 : notify.brandLabel) || workspaceId, versionHash: vh, preflightPassed }),
          falsePositive: { qaCode, versionHash: vh, preflightPassed: [...preflightPassed] }
        });
        filed[qaCode] = vh;
      } catch (err) {
        console.error("[social.final-qa] false-positive card failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
      }
    }
    await q(`update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`, [workspaceId, id, JSON.stringify({ [QA_FALSE_POSITIVE_META]: filed })]);
  }
  async function fileFinalQaCard(workspaceId, id, r, o = {}) {
    var _a2;
    if (!cardSink) return "none";
    const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
    if (!res.rows[0]) return "none";
    const p = toPost(res.rows[0]);
    const vh = socialVersionHash(preflightPostOf(p));
    if (((_a2 = p.aiMeta) == null ? void 0 : _a2.finalQaCard) === vh) return "already-filed";
    const notify = notifyFor(workspaceId, id);
    const title = (String(p.title || "").trim() || String(p.caption || "").split("\n").find((l) => l.trim()) || id).replace(/\s+/g, " ").slice(0, 80);
    const lines = [
      o.checkOnly ? `Gemini final QA failed on a check-only rerun (no fix was tried): **${title}** (${(notify == null ? void 0 : notify.brandLabel) || workspaceId}, Social).` : `Gemini final QA failed ${FINAL_QA_MAX_TRIES} times (or could not be fixed automatically): **${title}** (${(notify == null ? void 0 : notify.brandLabel) || workspaceId}, Social).`,
      "",
      `Item: post id ${id}. Version ${vh.slice(0, 12)}. Status: ${r.status}.`,
      "",
      ...r.failures.map((f) => `- **${f.check}**: ${f.reason}`),
      "",
      o.checkOnly ? `Its status (${p.status}) was not changed. It cannot be sent until the final QA passes on its current version.` : "The post stays a draft and cannot be sent until the final QA passes on its current version."
    ];
    try {
      await cardSink(__spreadValues({
        brand: (notify == null ? void 0 : notify.brand) || workspaceId,
        brandLabel: notify == null ? void 0 : notify.brandLabel,
        desk: (notify == null ? void 0 : notify.desk) || "Social",
        itemId: id,
        itemTitle: title,
        itemUrl: (notify == null ? void 0 : notify.itemUrl) || "",
        event: "failed",
        checkIds: r.failures.map((f) => f.check),
        body: lines.join("\n")
      }, r.failures.length ? { globalFix: { checkIds: [...new Set(r.failures.map((f) => f.check))], fingerprint: vh } } : {}));
      await q(
        `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify({ finalQaCard: vh })]
      );
      return "filed";
    } catch (err) {
      console.error("[social.final-qa] board card failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
      return "failed";
    }
  }
  async function preflightForApprove(p) {
    var _a2;
    if (!pf) return;
    const post = preflightPostOf(p);
    const brand = brandRules(p.workspaceId);
    let record = socialPreflightRecordOf(p.aiMeta);
    if (record && record.status !== "passed" && record.override && record.fingerprint === socialPreflightFingerprint(post, "approve")) {
      throw new Error(OVERRIDE_NEVER_COUNTS);
    }
    const fresh = record && record.fingerprint === socialPreflightFingerprint(post, "approve") && Array.isArray(record.requiredPassed) && ((_a2 = readPublishResults(p.aiMeta).preflight) == null ? void 0 : _a2.status) === "passed" && await mediaHashesCurrent(p);
    if (!fresh) {
      const out = await runPreflightFor(p.workspaceId, p.id, { stage: "approve", retry: false });
      record = (out == null ? void 0 : out.record) || null;
      if (out && !out.mediaOk) throw new Error("Cannot approve: the media could not be fetched and hashed, so its content is not verified.");
    }
    if (!record) throw new Error("Cannot approve: preflight did not run.");
    if (record.status !== "passed") {
      if (record.override) throw new Error(OVERRIDE_NEVER_COUNTS);
      throw new Error(`Cannot approve: Preflight failed (${record.review.map((r) => r.checkId).join(", ") || record.status}) and needs review. ${record.howToPass.join(" ")}`.trim());
    }
    const cur = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [p.workspaceId, p.id]);
    const now = cur.rows[0] ? toPost(cur.rows[0]) : p;
    const missing = socialRequiredChecksProblem(record, preflightPostOf(now), brand);
    if (missing) throw new Error(`Cannot approve: ${missing}`);
  }
  async function finalQaForApprove(p) {
    var _a2;
    if (!pf) return;
    const cur = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [p.workspaceId, p.id]);
    const now = cur.rows[0] ? toPost(cur.rows[0]) : p;
    const vh = socialVersionHash(preflightPostOf(now));
    const stored = readPublishResults(now.aiMeta)["gemini-qa"];
    if (stored && stored.versionHash === vh && stored.status === "passed") return;
    if (!finalQa) throw new Error("Cannot approve: no Gemini final QA pass for this exact version (this desk runs no Gemini QA in its store). Run the Gemini final QA on this version first.");
    let r = null;
    const looped = await runFinalQaLoop(p.workspaceId, p.id, await fullHooksFor(p.workspaceId));
    if (looped) r = { status: looped.status, detail: finalQaDetail(looped) };
    else {
      let direct;
      try {
        direct = await finalQa({ channel: now.channel, format: now.format, caption: now.caption, title: now.title, imageUrls: now.imageUrls, videoUrl: now.videoUrl, transcript: typeof ((_a2 = now.aiMeta) == null ? void 0 : _a2.voiceoverScript) === "string" ? now.aiMeta.voiceoverScript : void 0, versionHash: vh }, qaBrandFor(p.workspaceId, p.id));
      } catch (err) {
        direct = { status: "error", failures: [{ check: "qa.model", reason: err instanceof Error ? err.message.slice(0, 200) : "error" }], model: "", at: (/* @__PURE__ */ new Date()).toISOString() };
      }
      await savePublishResult(p.workspaceId, p.id, "gemini-qa", direct.status, finalQaDetail(direct));
      r = { status: direct.status, detail: finalQaDetail(direct) };
    }
    if (r.status !== "passed") throw new Error(`Cannot approve: Gemini final QA ${r.status === "error" ? "could not run" : "failed"} (${r.detail}).`);
  }
  async function linkSystemFix(workspaceId, id, record, aiMeta) {
    var _a2;
    const prev = readSystemFixLink(aiMeta);
    const failing = record.status === "passed" ? [] : [...new Set(record.review.map((r) => r.checkId))];
    if (!failing.length && !prev) return;
    const brand = String(((_a2 = notifyFor(workspaceId, id)) == null ? void 0 : _a2.brand) || workspaceId);
    const checks = failing.map((checkId) => {
      var _a3, _b;
      return { checkId, version: (_b = (_a3 = socialPreflightRegistry().get(checkId)) == null ? void 0 : _a3.version) != null ? _b : 0, marker: preflightGlobalFixMarker(brand, checkId) };
    });
    const fresh = checks.filter((c) => !(prev == null ? void 0 : prev.checks.some((x) => x.checkId === c.checkId)));
    const seen = [...(prev == null ? void 0 : prev.seen) || [], ...fresh.length && pf ? await seenSystemFixKeys(fresh, pf.systemFixCard || ((m) => preflightGlobalFixCardDone(m))) : []];
    const link = __spreadValues({
      brand,
      at: (/* @__PURE__ */ new Date()).toISOString(),
      fingerprint: record.fingerprint,
      checks,
      reruns: (prev == null ? void 0 : prev.reruns) || []
    }, seen.length ? { seen: [...new Set(seen)] } : {});
    await q(`update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`, [workspaceId, id, JSON.stringify({ systemFix: link })]);
  }
  async function tryAutoRepair(workspaceId, id) {
    var _a2;
    if (!pf) return false;
    try {
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      if (!res.rows[0]) return false;
      const p = toPost(res.rows[0]);
      if (p.status !== "draft" && p.status !== "failed") return false;
      if (autoFixCount(p.aiMeta) >= AUTO_FIX_MAX && ((_a2 = socialPreflightRecordOf(p.aiMeta)) == null ? void 0 : _a2.status) !== "passed") return false;
      const out = await runPreflightFor(workspaceId, id, { stage: "approve", hooks: await fullHooksFor(workspaceId), retry: true });
      if (!out || out.record.status !== "passed") return false;
      return await api.approveSocialPost(workspaceId, id, "system:auto-repair");
    } catch (err) {
      console.warn("[social.publish-gate] auto-repair did not pass", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
      return false;
    }
  }
  const api = {
    /**
     * PLAT-927 D6: the shared send entry point for this desk (gateBeforeSocialSend wired to this
     * store). Every send path (Buffer hand-off, tick, catch-up, Publish now, held-post repair) calls it
     * and sends only on ok, with the pass. `repair` is the brand's own repair (AF re-render).
     */
    async gateBeforeSend(workspaceId, id, o = {}) {
      const load = async () => {
        const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
        return res.rows[0] ? preflightPostOf(toPost(res.rows[0])) : null;
      };
      return gateBeforeSocialSend({
        load,
        // PLAT-876 S3: the send-time re-run has the same full fix set as create / Approve (writer, image, render).
        runPreflight: async (r) => runPreflightFor(workspaceId, id, { stage: "approve", retry: r.retry, hooks: await fullHooksFor(workspaceId) }),
        repair: o.repair,
        approve: (by) => api.approveSocialPost(workspaceId, id, by),
        saveAutoFixCount: async (count) => {
          await q(`update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`, [workspaceId, id, JSON.stringify({ autoFix: { count, at: (/* @__PURE__ */ new Date()).toISOString() } })]);
        },
        hold: async (reason, block) => {
          const hold = { reason, flags: [{ field: block.check.startsWith("media") ? "media" : "caption", message: reason }], stage: "publish", at: (/* @__PURE__ */ new Date()).toISOString() };
          const held = await holdForFix(id, hold, block, { repair: false });
          if (!held) {
            const cur = await load();
            await alertHeld(workspaceId, id, String((cur == null ? void 0 : cur.channel) || ""), hold, block);
          }
        },
        // holdForFix / alertHeld above already alerted Staff (and throw when nothing was delivered).
        alert: async () => void 0,
        requiredResults: o.requiredResults,
        brand: brandRules(workspaceId),
        mediaFetch: opts.mediaFetch,
        send: o.send
      });
    },
    toPost,
    toAccount,
    dueFromRecord,
    /** PLAT-618: run preflight (with retries unless retry: false) and store ai_meta.preflight. */
    runSocialPreflight: runPreflightFor,
    /**
     * PLAT-876 cohort rerun: the CHECK-ONLY rerun on one post by its explicit id, at any status, with
     * the switch off: preflight on stored facts (no retries, no hooks), then Gemini on the exact version
     * with the caller's fresh cacheSalt; results, causes, the system-fix link and one card on a fail.
     * Never approves, holds, hands off or changes the status / content (check-only-rerun.ts).
     */
    checkOnlyRerun: (id, o) => runCheckOnlyRerun(checkOnlyIo(), id, o),
    /** PLAT-618: the post's stored record and whether it may be approved / published now. */
    async socialPreflightStatus(workspaceId, id) {
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = res.rows[0];
      if (!row) return null;
      const p = toPost(row);
      return { record: socialPreflightRecordOf(p.aiMeta), gate: socialPreflightGate(preflightPostOf(p)) };
    },
    // PLAT-876 S3 QA (Rob 12/7: no overrides): the owner override is removed. A post whose 3 automatic
    // fixes are used stays held with its card (the fix goes into the system); nothing passes it by hand.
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
      if (changed) await afterContentChange(workspaceId, id, "post edited");
      if (changed) await q(`update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) - 'autoFix' where workspace_id = $1 and id = $2`, [workspaceId, id]);
      return changed;
    },
    async saveYoutubeStaffRow(workspaceId, id, row) {
      var _a2, _b;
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
      if (((_a2 = res.rowCount) != null ? _a2 : 0) > 0) await afterContentChange(workspaceId, id, "YouTube fields edited");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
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
      if (changed) await afterContentChange(workspaceId, id, "caption edited");
      return changed;
    },
    /**
     * PLAT-548 Add caption: swap one image URL for its captioned copy in place (carousel order kept)
     * and save ai_meta. The original file is not touched. Draft and failed rows only (an approved
     * post may already be with Buffer; edit it back to draft first).
     */
    async captionSocialPostImage(workspaceId, id, fromUrl, toUrl, aiMeta) {
      var _a2, _b;
      const res = await q(
        `update ${posts} set image_urls = (
             select coalesce(jsonb_agg(case when e.value = to_jsonb($3::text) then to_jsonb($4::text) else e.value end order by e.ord), '[]'::jsonb)
             from jsonb_array_elements(image_urls::jsonb) with ordinality as e(value, ord)
           ),
           ai_meta = $5::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($6::text[]) and image_urls::jsonb ? $3`,
        [workspaceId, id, fromUrl, toUrl, JSON.stringify(aiMeta), EDITABLE]
      );
      if (((_a2 = res.rowCount) != null ? _a2 : 0) > 0) await afterContentChange(workspaceId, id, "image caption added");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    /**
     * PLAT-556 Refit / Replace image: swap one image URL in place (carousel order kept) and save
     * ai_meta. Draft, failed and scheduled rows; scheduled_at, caption, channel and status are not
     * touched. Refused when Buffer already holds the post (its copy would not change).
     */
    async refitSocialPostImage(workspaceId, id, fromUrl, toUrl, aiMeta) {
      var _a2, _b;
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
      if (((_a2 = res.rowCount) != null ? _a2 : 0) > 0) await afterContentChange(workspaceId, id, "image replaced");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    async setSocialPostImage(workspaceId, id, imageUrl, aiMeta) {
      var _a2, _b;
      const res = await q(
        `update ${posts} set image_urls = $3::jsonb, ai_meta = $4::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, JSON.stringify([imageUrl]), JSON.stringify(aiMeta), IMAGE_EDITABLE]
      );
      if (((_a2 = res.rowCount) != null ? _a2 : 0) > 0) await afterContentChange(workspaceId, id, "image changed");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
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
    /**
     * PLAT-876: store a Fix the gaps click's attempts (socialFixGaps `causeAttempts`) on the post's
     * stored record. Fix the gaps itself never saves the post; this is the one write it makes, and it
     * changes ONLY ai_meta.preflight.causes (appended, never overwritten). False when there was
     * nothing to store (no attempts, no stored record, or the post is gone). Any status.
     */
    async appendSocialFixGapsCauses(workspaceId, id, attempts) {
      var _a2;
      if (!attempts.length) return false;
      const cur = await q(`select ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = cur.rows[0];
      if (!row) return false;
      const meta = row.ai_meta && typeof row.ai_meta === "object" ? row.ai_meta : {};
      const notify = notifyFor(workspaceId, id);
      const next = appendFixGapsCauses(meta, attempts, { desk: (notify == null ? void 0 : notify.desk) || "Social", brand: (notify == null ? void 0 : notify.brand) || workspaceId, workspace: workspaceId, itemId: id });
      if (!next) return false;
      const causes = next.preflight.causes || [];
      const res = await q(
        `update ${posts} set ai_meta = jsonb_set(ai_meta::jsonb, '{preflight,causes}', $3::jsonb, true), updated_at = now()
         where workspace_id = $1 and id = $2 and (ai_meta::jsonb -> 'preflight') is not null`,
        [workspaceId, id, JSON.stringify(causes)]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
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
      var _a2, _b;
      const res = await q(
        `update ${posts} set ai_meta = $3::jsonb, last_error = $4, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, JSON.stringify(aiMeta), String(error || "").slice(0, 2e3), EDITABLE]
      );
      if (((_a2 = res.rowCount) != null ? _a2 : 0) > 0) await afterContentChange(workspaceId, id, "media failed");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    async reopenScheduledForNewVideo(workspaceId, id, videoUrl, aiMeta) {
      var _a2, _b;
      const res = await q(
        // Keep scheduled_at: drafts keep their slot, and brand tables (Pavilion) make it NOT NULL,
        // so nulling it failed the whole update and left the post scheduled on the old video.
        `update ${posts} set status = 'draft', video_url = $3,
           approved_by = '', approved_at = null, last_error = $4, ai_meta = $5::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = 'scheduled'`,
        [workspaceId, id, videoUrl, "Video changed, approve again", JSON.stringify(aiMeta)]
      );
      if (((_a2 = res.rowCount) != null ? _a2 : 0) > 0) await afterContentChange(workspaceId, id, "video changed");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    async setSocialPostVideo(workspaceId, id, videoUrl, aiMeta) {
      var _a2, _b;
      const res = await q(
        `update ${posts} set video_url = $3, ai_meta = $4::jsonb, error_code = '', last_error = '', updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, videoUrl, JSON.stringify(aiMeta), EDITABLE]
      );
      if (((_a2 = res.rowCount) != null ? _a2 : 0) > 0) await afterContentChange(workspaceId, id, "video changed");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    async attachSocialVideoPreservingStatus(workspaceId, id, videoUrl, aiMeta) {
      var _a2, _b;
      const res = await q(
        `update ${posts} set video_url = $3, ai_meta = $4::jsonb, error_code = '', last_error = '', updated_at = now()
         where workspace_id = $1 and id = $2 and status <> all($5::text[])`,
        [workspaceId, id, videoUrl, JSON.stringify(aiMeta), [...VIDEO_FROZEN]]
      );
      if (((_a2 = res.rowCount) != null ? _a2 : 0) > 0) await afterContentChange(workspaceId, id, "video attached");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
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
      var _a2, _b;
      const res = await q(
        `update ${posts} set video_url = '', ai_meta = $3::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])`,
        [workspaceId, id, JSON.stringify(aiMeta), EDITABLE]
      );
      if (((_a2 = res.rowCount) != null ? _a2 : 0) > 0) await afterContentChange(workspaceId, id, "video removed");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    async replaceSocialPostVideoUrl(workspaceId, id, fromUrl, toUrl) {
      await q(
        `update ${posts} set video_url = $3, updated_at = now(),
           ai_meta = ${rebindVideoFileStampsSql(`coalesce(ai_meta::jsonb, '{}'::jsonb)`, "video_url", "$2", "$3")}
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
    /**
     * Approve. `o.restamp` (PLAT-927 D5, the pre-gate backfill only): the same Approve checks, preflight
     * (with its automatic fixes) and Gemini QA on an already-scheduled row approved before the gate; a
     * pass stamps the version-bound approval and the row stays scheduled at its time (approved_by and
     * approved_at kept). Throws like Approve when a check fails.
     */
    async approveSocialPost(workspaceId, id, email, o = {}) {
      var _a2, _b, _c, _d, _e, _f, _g;
      const statuses = o.restamp ? ["scheduled"] : EDITABLE;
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
      if (row) await finalQaForApprove(toPost(row));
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
        {
          const cur = await q(`select ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
          const curMeta = ((_e = cur.rows[0]) == null ? void 0 : _e.ai_meta) || {};
          const before = toPost(row);
          const preHash = socialVersionHash(preflightPostOf(__spreadProps(__spreadValues({}, before), { aiMeta: curMeta })));
          const finalHash = socialVersionHash(preflightPostOf(__spreadProps(__spreadValues({}, before), { caption: text, aiMeta: curMeta })));
          for (const k of ["mediaContentHashes", "autoFix", "imageReviewFlag", "preflightImage"]) if (k in curMeta) meta[k] = curMeta[k];
          const results = readPublishResults(curMeta);
          for (const [name, r] of Object.entries(results)) if (r.versionHash === preHash) results[name] = __spreadProps(__spreadValues({}, r), { versionHash: finalHash });
          meta.publishResults = results;
          const imageStamp = curMeta.imageFactsStamp;
          if (imageStamp && typeof imageStamp === "object" && (imageStamp.versionHash === preHash || imageStamp.versionHash === finalHash)) meta.imageFactsStamp = __spreadProps(__spreadValues({}, imageStamp), { versionHash: finalHash });
          else delete meta.imageFactsStamp;
          meta.publishHistory = curMeta.publishHistory;
          const approved = recordPublishApproval(meta, { by: email, versionHash: finalHash });
          meta.publishApproval = approved.publishApproval;
          meta.publishHistory = approved.publishHistory;
        }
        const saved = await q(
          `update ${posts} set caption = $3, ai_meta = $4::jsonb, updated_at = now()
           where workspace_id = $1 and id = $2 and status = any($5::text[])`,
          [workspaceId, id, text, JSON.stringify(meta), statuses]
        );
        const last = readPublishHistory(meta).slice(-1)[0];
        if (last) await mirrorHistory(workspaceId, id, String(row.channel || ""), last);
        if (o.restamp) return ((_f = saved.rowCount) != null ? _f : 0) > 0;
      }
      if (o.restamp) return false;
      const res = await q(
        `update ${posts} set status = 'scheduled', approved_by = $3, approved_at = now(), attempts = 0,
           error_code = '', last_error = '', updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])`,
        [workspaceId, id, email, EDITABLE]
      );
      return ((_g = res.rowCount) != null ? _g : 0) > 0;
    },
    /**
     * PLAT-927 D5: deps for the shared pre-gate backfill (backfillPreGateRows) on this desk's posts.
     * Each scheduled row with no version-bound approval is re-run through this desk's own Approve
     * (restamp): same checks, the same up to 3 automatic fixes, the Gemini QA. A pass is stamped and
     * stays scheduled; anything else goes to holdForFix: back to Drafts, the fix ladder within the post's
     * 3 automatic fixes (a 100% pass is approved again and keeps its time), else the Staff alert for that
     * post. `alert` (optional) files one extra card listing every held row first.
     */
    preGateBackfillDeps(o = {}) {
      return {
        listPreGateRows: async (limit) => {
          const res = await q(
            `select workspace_id, id, channel, approved_by from ${posts}
             where status = 'scheduled' and coalesce(external_id, '') = ''
               and not (coalesce(ai_meta::jsonb, '{}'::jsonb) ? 'publishApproval')
             order by scheduled_at asc, id asc limit $1`,
            [limit]
          );
          return res.rows.map((r) => ({ id: String(r.id), workspaceId: String(r.workspace_id || ""), ownerScope: String(r.workspace_id || ""), network: String(r.channel || ""), approvedBy: r.approved_by ? String(r.approved_by) : null }));
        },
        runPreflight: async (row) => {
          try {
            const ok = await api.approveSocialPost(row.workspaceId, row.id, row.approvedBy || "system:backfill", { restamp: true });
            return ok ? { passed: true } : { passed: false, reason: "The post changed or left Scheduled while it was re-checked." };
          } catch (err) {
            return { passed: false, reason: (err instanceof Error ? err.message : "Preflight could not run").replace(/^Cannot approve:\s*/, "").slice(0, 500) };
          }
        },
        // The approval was stamped by the restamp above (only on a pass).
        stamp: async () => true,
        hold: (row, reason) => holdForFix(row.id, { reason: `Held by the publish gate: ${reason}`, flags: [], stage: "publish", at: (/* @__PURE__ */ new Date()).toISOString() }),
        alert: o.alert || (async () => void 0),
        // Rob 12/6: drafts the gate held in the last 24 h (still due later) get ONE re-check through
        // the existing auto-repair (fix ladder within the budget of 3, then a 100% pass is approved
        // again and keeps its time). Marked first, so a row is never re-checked on every tick.
        recheckHeld: async ({ limit, deadlineAt }) => {
          var _a2;
          const res = await q(
            `select workspace_id, id from ${posts}
             where status = 'draft' and error_code = 'held' and coalesce(external_id, '') = ''
               and coalesce(ai_meta::jsonb -> 'prePublishHold' ->> 'reason', '') like 'Held by the publish gate%'
               and coalesce(ai_meta::jsonb -> 'prePublishHold' ->> 'at', '') >= $1
               and not (coalesce(ai_meta::jsonb, '{}'::jsonb) ? 'heldRecheck')
               and scheduled_at > now()
             order by scheduled_at asc, id asc limit $2`,
            [new Date(Date.now() - HELD_RECHECK_WINDOW_MS).toISOString(), limit]
          );
          const out = { rechecked: [], approved: [] };
          for (const r of res.rows) {
            if (Date.now() + HELD_RECHECK_ROW_MS > deadlineAt) break;
            const ws = String(r.workspace_id || "");
            const id = String(r.id);
            const marked = await q(
              `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now()
               where workspace_id = $1 and id = $2 and status = 'draft' and not (coalesce(ai_meta::jsonb, '{}'::jsonb) ? 'heldRecheck')`,
              [ws, id, JSON.stringify({ heldRecheck: { at: (/* @__PURE__ */ new Date()).toISOString() } })]
            );
            if (!((_a2 = marked.rowCount) != null ? _a2 : 0)) continue;
            out.rechecked.push(id);
            if (await tryAutoRepair(ws, id)) out.approved.push(id);
          }
          return out;
        },
        // PLAT-876 cleanup: held posts whose system fix shipped rerun (preflight, Gemini, Approve).
        rerunSystemFixed: async ({ limit, deadlineAt }) => {
          const r = await api.rerunSystemFixedPosts({ limit, deadlineAt });
          return { rerun: r.rerun, approved: r.approved };
        }
      };
    },
    /**
     * PLAT-876 cleanup (Rob: a failing post gets a system-fix card, then reruns through the pipeline
     * after the fix ships; no human step). Held drafts linked to system-fix cards (ai_meta.systemFix)
     * rerun when a linked fix shipped: the check's registry version moved past the one it failed on
     * (a deploy carrying the fix) or its card is done (preflight.systemFixCard). Each rerun is
     * preflight with a fresh budget of automatic fixes, then the Gemini final QA, then Approve on a
     * pass (the desk's own path; a render reuses the recorded voice when the script is unchanged).
     * ONE rerun per post per fix (recorded before it runs). Paused (SOCIAL_PRODUCTION_ENABLED not
     * "true") = nothing reruns.
     */
    async rerunSystemFixedPosts(o = {}) {
      var _a2, _b, _c;
      if (!isSocialProductionEnabled()) return { paused: true, rerun: [], approved: [] };
      if (!pf) return { rerun: [], approved: [] };
      const card = pf.systemFixCard || ((marker) => preflightGlobalFixCardDone(marker));
      const versionOf = (checkId) => {
        var _a3, _b2;
        return (_b2 = (_a3 = socialPreflightRegistry().get(checkId)) == null ? void 0 : _a3.version) != null ? _b2 : null;
      };
      const res = await q(
        `select workspace_id, id from ${posts}
         where status = 'draft' and coalesce(external_id, '') = ''
           and jsonb_array_length(coalesce(ai_meta::jsonb -> 'systemFix' -> 'checks', '[]'::jsonb)) > 0
         order by updated_at asc, id asc`,
        []
      );
      const limit = (_a2 = o.limit) != null ? _a2 : HELD_RECHECK_LIMIT;
      const out = { rerun: [], approved: [] };
      for (const r of res.rows) {
        if (out.rerun.length >= limit) break;
        if (o.deadlineAt && Date.now() + HELD_RECHECK_ROW_MS > o.deadlineAt) break;
        const ws = String(r.workspace_id || "");
        const id = String(r.id);
        const cur = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [ws, id]);
        if (!cur.rows[0]) continue;
        const p = toPost(cur.rows[0]);
        const link = readSystemFixLink(p.aiMeta);
        if (p.status !== "draft" || !(link == null ? void 0 : link.checks.length)) continue;
        const shipped = await shippedSystemFixes(link, card, versionOf);
        if (!shipped.length) continue;
        const sibRes = await q(
          `select id, channel, status, scheduled_at, video_url from ${posts}
           where workspace_id = $1 and id <> $2 and status in ('scheduled', 'publishing', 'published')`,
          [ws, id]
        );
        const siblings = sibRes.rows.map((s) => ({ id: String(s.id), channel: String(s.channel), status: String(s.status), scheduledAt: iso(s.scheduled_at), videoUrl: String(s.video_url || "") }));
        const slot = systemFixRerunSlot({ id, channel: p.channel, scheduledAt: p.scheduledAt }, siblings);
        if (!slot) continue;
        const marked = await q(
          `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now()
           where workspace_id = $1 and id = $2 and status = 'draft'
             and not (coalesce(ai_meta::jsonb -> 'systemFix' -> 'reruns', '[]'::jsonb) ?| $4::text[])`,
          // B run (12/8): the per-version final-QA card marker is cleared, so a rerun that Gemini refuses
          // again on the same version files its system-fix card again (else nothing is open to close).
          [ws, id, JSON.stringify({ systemFix: __spreadProps(__spreadValues({}, link), { reruns: [...link.reruns, ...shipped] }), autoFix: { count: 0, at: (/* @__PURE__ */ new Date()).toISOString(), reason: `system fix shipped: ${shipped.join(", ").slice(0, 200)}` }, finalQaCard: null }), shipped]
        );
        if (!((_b = marked.rowCount) != null ? _b : 0)) continue;
        out.rerun.push(id);
        if (Date.parse(slot) !== Date.parse(String(p.scheduledAt || ""))) {
          const moved = await q(`update ${posts} set scheduled_at = $3, updated_at = now() where workspace_id = $1 and id = $2 and status = 'draft'`, [ws, id, slot]);
          if (!((_c = moved.rowCount) != null ? _c : 0)) continue;
        }
        if (await tryAutoRepair(ws, id)) out.approved.push(id);
      }
      return out;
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
      if (!socialPublishPauseGate("claim due")) return [];
      const res = await q(
        `with claim_guard as (select pg_try_advisory_xact_lock($4::bigint) as ok),
         claim_due as (
           select p.id as claim_id from ${posts} p, claim_guard g
           where g.ok and p.status = 'scheduled' and p.scheduled_at <= now()
             and p.channel <> all($2::text[])
             and p.workspace_id <> all($3::text[])
             and coalesce(p.ai_meta->>'youtubePaused', '') <> 'true'
             -- PLAT-876 (Rob 12/9): a Facebook / Instagram / LinkedIn / YouTube post later than the grace
             -- window is never claimed (never sent late); reslotPastDueSocialPosts moves it to an open slot.
             and not (p.channel = any($5::text[]) and p.scheduled_at < now() - ($6::double precision * interval '1 millisecond'))
           order by p.scheduled_at, p.id limit $1 for update of p skip locked
         )
         update ${posts} set ${CLAIM_SET}
         from claim_due where ${posts}.id = claim_due.claim_id
         returning ${postCols}`,
        [limit, hand, demos, socialClaimLockKey(posts), [...SOCIAL_PAST_DUE_CHANNELS], SOCIAL_PAST_DUE_GRACE_MS]
      );
      return res.rows.map(toPost);
    },
    /**
     * PLAT-876 (Rob 12/9): "fill open slots as the schedule works". Scheduled Facebook / Instagram /
     * LinkedIn / YouTube posts later than the grace window move to their channel's next open day
     * (planPastDueReslots: one per channel per day, successive days in their original order, never onto
     * a day another post holds), keeping content and approval; each move is logged on the post
     * (ai_meta.pastDueReslots: from, to, reason "past due at resume"). No open day in the horizon: back
     * to Drafts (never sent) with one card. Sends nothing and never calls Buffer, so it runs every tick,
     * paused or not. TikTok, Google Business (the Buffer catch-up), hand channels, demo workspaces,
     * paused YouTube and rows Buffer already holds are left alone.
     */
    async reslotPastDueSocialPosts(o = {}) {
      var _a2, _b, _c;
      const now = (_a2 = o.now) != null ? _a2 : /* @__PURE__ */ new Date();
      const graceMs = (_b = o.graceMs) != null ? _b : SOCIAL_PAST_DUE_GRACE_MS;
      const out = { reslotted: [], held: [] };
      const due = await q(
        `select id, workspace_id, channel, scheduled_at from ${posts}
         where status = 'scheduled' and scheduled_at < $1::timestamptz
           and channel = any($2::text[]) and channel <> all($3::text[]) and workspace_id <> all($4::text[])
           and coalesce(ai_meta::jsonb->>'youtubePaused', '') <> 'true'
           and coalesce(ai_meta::jsonb->>'bufferPostId', '') = '' and coalesce(external_id, '') = ''
         order by scheduled_at, id limit $5`,
        [new Date(now.getTime() - graceMs).toISOString(), [...SOCIAL_PAST_DUE_CHANNELS], hand, demos, (_c = o.limit) != null ? _c : 200]
      );
      if (!due.rows.length) return out;
      const pastPosts = due.rows.map((r) => ({ id: String(r.id), workspaceId: String(r.workspace_id || ""), channel: String(r.channel || ""), scheduledAt: iso(r.scheduled_at) || "" }));
      const sib = await q(
        `select id, workspace_id, channel, status, scheduled_at from ${posts}
         where workspace_id = any($1::text[]) and status in ('scheduled', 'publishing', 'published')
           and scheduled_at >= $2::timestamptz and scheduled_at < $3::timestamptz`,
        [[...new Set(pastPosts.map((p) => p.workspaceId))], new Date(now.getTime() - 2 * 864e5).toISOString(), new Date(now.getTime() + (SOCIAL_PAST_DUE_HORIZON_DAYS + 3) * 864e5).toISOString()]
      );
      const siblings = sib.rows.map((r) => ({ id: String(r.id), workspaceId: String(r.workspace_id || ""), channel: String(r.channel || ""), status: String(r.status || ""), scheduledAt: iso(r.scheduled_at) }));
      for (const d of planPastDueReslots({ posts: pastPosts, siblings, now, graceMs })) {
        const p = pastPosts.find((x) => x.id === d.id);
        if (!p) continue;
        if (d.action === "reslot") {
          const moved = await q(
            `update ${posts} set scheduled_at = $3::timestamptz, updated_at = now(),
               ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || jsonb_build_object('pastDueReslots', coalesce(ai_meta::jsonb -> 'pastDueReslots', '[]'::jsonb) || $4::jsonb)
             where id = $1 and workspace_id = $2 and status = 'scheduled' and scheduled_at = $5::timestamptz
               and not exists (
                 select 1 from ${posts} o where o.workspace_id = $2 and o.id <> $1 and o.channel = $6
                   and o.status in ('scheduled', 'publishing', 'published')
                   and (o.scheduled_at at time zone 'America/New_York')::date = ($3::timestamptz at time zone 'America/New_York')::date
               )`,
            [d.id, p.workspaceId, d.to, JSON.stringify([socialPastDueLogEntry(d, now)]), d.from, p.channel]
          );
          if (moved.rowCount) out.reslotted.push({ id: d.id, from: d.from, to: d.to });
          continue;
        }
        if (d.action === "hold") {
          const at = now.toISOString();
          const held = await holdForFix(d.id, { reason: d.reason, flags: [{ field: "channel", message: d.reason }], stage: "publish", at }, { ok: false, check: "schedule.past-due", reason: d.reason, versionHash: "" }, { repair: false });
          if (held) out.held.push({ id: d.id, reason: d.reason });
        }
      }
      return out;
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
        // PLAT-876 (Rob 12/9): Publish now sends now, so its time is now (never read as past due).
        `update ${posts} set ${CLAIM_SET}, scheduled_at = now(),
           approved_by = case when approved_by = '' then $3 else approved_by end,
           approved_at = coalesce(approved_at, now())
         where workspace_id = $1 and id = $2 and status in ('draft', 'scheduled', 'failed')
           and coalesce(ai_meta->>'youtubePaused', '') <> 'true' returning ${postCols}`,
        [workspaceId, id, email]
      );
      return res.rows[0] ? toPost(res.rows[0]) : null;
    },
    async markSocialPostPublished(id, result2) {
      var _a2, _b, _c, _d, _e;
      const proof = platformPostProof(result2);
      if (!proof.ok) {
        await markUnverified(id, `Not verified: ${proof.reason} Check the channel before sending again.`);
        return;
      }
      let url = String((_a2 = result2.url) != null ? _a2 : "");
      if (!url) {
        const found = await q(`select channel from ${posts} where id = $1`, [id]);
        url = (_c = withPlatformPostUrl(String(((_b = found.rows[0]) == null ? void 0 : _b.channel) || ""), result2).url) != null ? _c : "";
      }
      await q(
        `update ${posts} set status = 'published', external_id = $2, external_url = $3,
           published_visibility = $4, error_code = '', last_error = '', published_at = now(), updated_at = now()
         where id = $1`,
        [id, result2.externalId, url, result2.visibility]
      );
      const publishWarnings = ((_d = result2.warnings) != null ? _d : []).filter(Boolean);
      const publishNotes = ((_e = result2.notes) != null ? _e : []).filter(Boolean);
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
        await holdForFix(id, failure.hold, failure.gateBlock);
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
  return api;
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
    async saveVerify(post, result2) {
      var _a2, _b, _c, _d, _e, _f;
      await opts.store.saveSocialPostVerify(post.id, {
        state: result2.state,
        reasons: result2.reasons,
        permalink: result2.permalink,
        checkedAt: now().toISOString(),
        observed: result2.observed ? {
          permalink: (_a2 = result2.observed.permalink) != null ? _a2 : "",
          caption: (_c = (_b = result2.observed.caption) == null ? void 0 : _b.slice(0, 600)) != null ? _c : "",
          media: (_d = result2.observed.media) != null ? _d : [],
          bufferStatus: (_e = result2.observed.bufferStatus) != null ? _e : "",
          code: (_f = result2.observed.code) != null ? _f : null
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
  if ((action === "retry" || action === "rollback") && !(opts.productionGate || socialProductionGate)(`admin desk ${action}`)) {
    return { ok: false, status: SOCIAL_PAUSED_HTTP_STATUS, code: SOCIAL_PAUSED_CODE, message: `${SOCIAL_PAUSED_BANNER}: ${action === "retry" ? "Retry" : "Roll back and republish"} is off until production is resumed.` };
  }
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
    return { ok: false, status: 410, error: "Overrides are removed: a post that still fails after its 3 automatic fixes stays held with its card, and the fix goes into the system (Rob, 12/7)." };
  } catch (err) {
    return { ok: false, status: 400, error: err instanceof Error ? err.message : "Preflight failed." };
  }
}
export {
  CHECK_ONLY_FINAL_QA_DEPS,
  CHECK_ONLY_RERUN_MAX_IDS,
  DESK_FIELDS,
  FINAL_QA_CHECKS,
  FINAL_QA_MAX_OUTPUT_TOKENS,
  FINAL_QA_MAX_TRIES,
  FINAL_QA_MODEL,
  FINAL_QA_MODEL_TRIES,
  FINAL_QA_PROMPT_VERSION,
  FINAL_QA_TIMEOUT_MS,
  HELD_RECHECK_LIMIT,
  PUBLISH_GATE_BACKFILL_BUDGET_MS,
  PUBLISH_GATE_BACKFILL_CONCURRENCY,
  PUBLISH_GATE_BACKFILL_LIMIT,
  QA_FALSE_POSITIVE_META,
  SOCIAL_BANNED_BRANDING,
  SYSTEM_FIX_RERUN_LEAD_MINUTES,
  WHISPER_MODEL,
  adminDeskAction,
  adminDeskPayload,
  adminDeskQueryFromUrl,
  appendFixGapsCauses,
  assertBusinessRocketDesk,
  assertDeskColumns,
  assertSocialDesk,
  backfillPreGateRows,
  bannedBrandingHits,
  businessRocketAccountsSql,
  businessRocketDeletePostSql,
  businessRocketLibrarySql,
  businessRocketPostsSql,
  businessRocketQueueSql,
  checkBrandCardPresent,
  checkOnlyFinalQaResult,
  columnIsReal,
  columnsInCreateTable,
  createBoardAlertSink,
  createDeskLogStore,
  createDeskVerifierStore,
  createPreflightCardFiler,
  createSocialStore,
  deskColumnsWithNulls,
  deskPostToVerifiable,
  deskSelectList,
  deskSnapshotSql,
  ffmpegAvailable,
  fileHeldRowsCard,
  finalQaDetail,
  finalQaFixDirectives,
  finalQaPrompt,
  gatherInstagramFraming,
  gatherSocialPreflightFacts,
  gatherVideoTiming,
  instagramFramingProblem,
  makeVideoProxy,
  measureMinSceneSec,
  measureVideoFile,
  measureVoicePace,
  minSceneFromCuts,
  openingLine,
  openingRubricFailures,
  parseCheckOnlyRerunBody,
  parseFinalQaAnswer,
  preflightGlobalFixCardDone,
  preflightGlobalFixMarker,
  qaFalsePositiveBody,
  qaFalsePositiveCodes,
  quoteIsVerbatim,
  readSystemFixLink,
  runAlertPathChecks,
  runAlertPathSelfTest,
  runCheckOnlyRerun,
  runCheckOnlyRerunBatch,
  runMediaTool,
  runSocialFinalQa,
  sameNameDeskColumns,
  seenSystemFixKeys,
  shippedSystemFixes,
  socialClaimLockKey,
  socialFixGaps,
  socialMediaPublishCheck,
  socialMediaPublishHoldReason,
  socialPostChecklist,
  socialPreflightAction,
  socialPreflightNotify,
  systemFixRerunSlot,
  voicePaceFromWords
};
