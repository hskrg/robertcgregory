"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj2, key, value) => key in obj2 ? __defProp(obj2, key, { enumerable: true, configurable: true, writable: true, value }) : obj2[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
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

// src/video-shake-policy.ts
function videoShakeMessage(shake) {
  return `Video looks shaky (frame jitter ${shake.score.toFixed(2)} px, limit ${VIDEO_SHAKE_MAX_PX}). Generate the video again.`;
}
function videoShakeFor(aiMeta, videoUrl) {
  const raw = aiMeta && typeof aiMeta === "object" ? aiMeta.videoShake : null;
  if (!raw || typeof raw !== "object") return null;
  const s = raw;
  if (typeof s.score !== "number" || !Number.isFinite(s.score)) return null;
  const url = String(videoUrl || "").trim();
  if (!url || String(s.videoUrl || "") !== url) return null;
  return {
    method: "frame-shift-v1",
    score: s.score,
    p95: typeof s.p95 === "number" ? s.p95 : s.score,
    pairs: typeof s.pairs === "number" ? s.pairs : 0,
    shaky: s.score > VIDEO_SHAKE_MAX_PX,
    at: typeof s.at === "string" ? s.at : void 0,
    videoUrl: url
  };
}
var VIDEO_SHAKE_MAX_PX;
var init_video_shake_policy = __esm({
  "src/video-shake-policy.ts"() {
    "use strict";
    VIDEO_SHAKE_MAX_PX = 0.5;
  }
});

// src/video/ffmpeg-path.ts
var ffmpeg_path_exports = {};
__export(ffmpeg_path_exports, {
  ensureFfmpegPath: () => ensureFfmpegPath,
  ffmpegAvailable: () => ffmpegAvailable,
  resolveFfmpegPath: () => resolveFfmpegPath
});
function tryFfmpegStatic(from) {
  try {
    const req = (0, import_node_module.createRequire)(from);
    const staticPath = req("ffmpeg-static");
    if (staticPath && (0, import_node_fs.existsSync)(
      /*turbopackIgnore: true*/
      staticPath
    )) return staticPath;
    if (staticPath) {
      const pkgDir = (0, import_node_path.dirname)(req.resolve("ffmpeg-static/package.json"));
      const bin = (0, import_node_path.join)(pkgDir, process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg");
      if ((0, import_node_fs.existsSync)(
        /*turbopackIgnore: true*/
        bin
      )) return bin;
    }
  } catch (e) {
  }
  return null;
}
function candidatePaths() {
  const cwd = process.cwd();
  const out = [];
  const fromEnv = (process.env.SOCIAL_FFMPEG_PATH || "").trim();
  if (fromEnv) out.push(fromEnv);
  out.push((0, import_node_path.join)(cwd, "bin", "ffmpeg"));
  out.push((0, import_node_path.join)(cwd, "web", "bin", "ffmpeg"));
  out.push((0, import_node_path.join)(cwd, "frontend", "bin", "ffmpeg"));
  out.push((0, import_node_path.join)((0, import_node_os.tmpdir)(), "hskrg-ffmpeg"));
  out.push("/usr/bin/ffmpeg", "/usr/local/bin/ffmpeg");
  return out;
}
function resolveFromStaticPackage() {
  const cwd = process.cwd();
  for (const from of [
    (0, import_node_path.join)(cwd, "package.json"),
    (0, import_node_path.join)(cwd, "node_modules", "ffmpeg-static", "package.json"),
    (0, import_node_path.join)(cwd, "web", "package.json"),
    (0, import_node_path.join)(cwd, "frontend", "package.json")
  ]) {
    const hit = tryFfmpegStatic(from);
    if (hit) return hit;
  }
  return null;
}
function resolveFfmpegPath() {
  for (const path of candidatePaths()) {
    if (path && (0, import_node_fs.existsSync)(
      /*turbopackIgnore: true*/
      path
    )) return path;
  }
  const fromPkg = resolveFromStaticPackage();
  if (fromPkg) return fromPkg;
  throw new Error(
    "ffmpeg is not available. Install ffmpeg-static, or set SOCIAL_FFMPEG_PATH to a system ffmpeg binary."
  );
}
function ffmpegAvailable() {
  try {
    resolveFfmpegPath();
    return true;
  } catch (e) {
    return false;
  }
}
async function downloadFfmpegToTmp() {
  const dest = (0, import_node_path.join)((0, import_node_os.tmpdir)(), "hskrg-ffmpeg");
  if ((0, import_node_fs.existsSync)(
    /*turbopackIgnore: true*/
    dest
  )) return dest;
  const platform = process.platform;
  const arch = process.arch;
  const url = `${FFMPEG_DOWNLOAD_BASE}/${FFMPEG_RELEASE}/ffmpeg-${platform}-${arch}.gz`;
  const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(12e4) });
  if (!res.ok) {
    throw new Error(`Failed to download ffmpeg (${res.status}) from ${url}`);
  }
  const compressed = Buffer.from(await res.arrayBuffer());
  const binary = (0, import_node_zlib.gunzipSync)(compressed);
  if (!binary.length) throw new Error("Downloaded ffmpeg binary was empty");
  (0, import_node_fs.writeFileSync)(dest, binary);
  (0, import_node_fs.chmodSync)(dest, 493);
  return dest;
}
async function ensureFfmpegPath() {
  try {
    const hit = resolveFfmpegPath();
    process.env.SOCIAL_FFMPEG_PATH = hit;
    return hit;
  } catch (e) {
  }
  try {
    const downloaded = await downloadFfmpegToTmp();
    process.env.SOCIAL_FFMPEG_PATH = downloaded;
    return downloaded;
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    throw new Error(
      `ffmpeg is not available. Install ffmpeg-static, stage bin/ffmpeg in the deploy, or set SOCIAL_FFMPEG_PATH. (${detail})`
    );
  }
}
var import_node_fs, import_node_module, import_node_os, import_node_path, import_node_zlib, FFMPEG_RELEASE, FFMPEG_DOWNLOAD_BASE;
var init_ffmpeg_path = __esm({
  "src/video/ffmpeg-path.ts"() {
    "use strict";
    import_node_fs = require("fs");
    import_node_module = require("module");
    import_node_os = require("os");
    import_node_path = require("path");
    import_node_zlib = require("zlib");
    FFMPEG_RELEASE = "b6.1.1";
    FFMPEG_DOWNLOAD_BASE = "https://github.com/eugeneware/ffmpeg-static/releases/download";
  }
});

// src/video/shake.ts
var shake_exports = {};
__export(shake_exports, {
  VIDEO_SHAKE_MAX_PX: () => VIDEO_SHAKE_MAX_PX,
  frameShift: () => frameShift,
  measureVideoShake: () => measureVideoShake,
  measureVideoShakeBytes: () => measureVideoShakeBytes,
  parseVideoSize: () => parseVideoSize,
  shakeFromGrayFrames: () => shakeFromGrayFrames,
  shakeFromShifts: () => shakeFromShifts,
  videoShakeMessage: () => videoShakeMessage
});
function sad(a, b, w, h, dx, dy) {
  let sum = 0;
  let n = 0;
  const m = SEARCH + 1;
  for (let y = m; y < h - m; y += STRIDE) {
    const ra = y * w;
    const rb = (y + dy) * w + dx;
    for (let x = m; x < w - m; x += STRIDE) {
      const d2 = a[ra + x] - b[rb + x];
      sum += d2 * d2;
      n++;
    }
  }
  return n ? sum / n : 0;
}
function subPixel(cm, c0, cp) {
  const den = cm - 2 * c0 + cp;
  if (den <= 1e-9) return 0;
  const off = (cm - cp) / (2 * den);
  return Math.max(-0.5, Math.min(0.5, off));
}
function frameShift(a, b, w, h) {
  let best = Infinity;
  let bx = 0;
  let by = 0;
  const cost = /* @__PURE__ */ new Map();
  for (let dy = -SEARCH; dy <= SEARCH; dy++) {
    for (let dx = -SEARCH; dx <= SEARCH; dx++) {
      const c = sad(a, b, w, h, dx, dy);
      cost.set(`${dx},${dy}`, c);
      if (c < best - 1e-9) {
        best = c;
        bx = dx;
        by = dy;
      }
    }
  }
  if (best > CUT_SAD) return null;
  const at = (dx, dy) => {
    var _a2;
    return (_a2 = cost.get(`${dx},${dy}`)) != null ? _a2 : sad(a, b, w, h, dx, dy);
  };
  const fx = Math.abs(bx) < SEARCH ? subPixel(at(bx - 1, by), best, at(bx + 1, by)) : 0;
  const fy = Math.abs(by) < SEARCH ? subPixel(at(bx, by - 1), best, at(bx, by + 1)) : 0;
  return { dx: bx + fx, dy: by + fy };
}
function shakeFromShifts(shifts, scale) {
  const residuals = [];
  let seg = [];
  const flush = () => {
    for (let i = 0; i < seg.length; i++) {
      let sx = 0;
      let sy = 0;
      let n = 0;
      for (let j = Math.max(0, i - SMOOTH); j <= Math.min(seg.length - 1, i + SMOOTH); j++) {
        sx += seg[j].dx;
        sy += seg[j].dy;
        n++;
      }
      if (n < 3) continue;
      residuals.push(Math.hypot(seg[i].dx - sx / n, seg[i].dy - sy / n) * scale);
    }
    seg = [];
  };
  for (const s of shifts) {
    if (!s) flush();
    else seg.push(s);
  }
  flush();
  if (!residuals.length) return { method: "frame-shift-v1", score: 0, p95: 0, pairs: 0, shaky: false };
  const sorted = [...residuals].sort((x, y) => x - y);
  const kept = sorted.slice(0, Math.max(1, Math.ceil(sorted.length * 0.98)));
  const score = Math.sqrt(kept.reduce((t, r) => t + r * r, 0) / kept.length);
  const p95 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))];
  const round2 = (v) => Math.round(v * 1e3) / 1e3;
  return { method: "frame-shift-v1", score: round2(score), p95: round2(p95), pairs: residuals.length, shaky: score > VIDEO_SHAKE_MAX_PX };
}
function shakeFromGrayFrames(frames, w, h, scale) {
  const shifts = [];
  for (let i = 1; i < frames.length; i++) shifts.push(frameShift(frames[i - 1], frames[i], w, h));
  return shakeFromShifts(shifts, scale);
}
function parseVideoSize(banner) {
  const m = banner.match(/Stream #\d+:\d+[^\n]*Video:[^\n]*?\b(\d{2,5})x(\d{2,5})\b/);
  return m ? { width: Number(m[1]), height: Number(m[2]) } : null;
}
function run(ffmpegPath, args, signal) {
  return new Promise((resolve, reject) => {
    const child = (0, import_node_child_process.spawn)(ffmpegPath, args, { signal });
    const chunks = [];
    let err = "";
    child.stdout.on("data", (c) => chunks.push(c));
    child.stderr.on("data", (c) => {
      err += c.toString();
    });
    child.on("error", reject);
    child.on("close", (code) => resolve({ code, out: Buffer.concat(chunks), err }));
  });
}
async function measureVideoShake(input, opts) {
  var _a2, _b;
  const probe = await run(opts.ffmpegPath, ["-hide_banner", "-i", input], opts.signal);
  const size = parseVideoSize(probe.err);
  if (!size) throw new Error("shake check: ffmpeg could not read the video size");
  const sw = Math.max(64, Math.round(((_a2 = opts.sampleWidth) != null ? _a2 : 360) / 2) * 2);
  const sh = Math.max(64, Math.round(sw * size.height / size.width / 2) * 2);
  const args = ["-hide_banner", "-loglevel", "error", "-i", input, "-t", String((_b = opts.maxSeconds) != null ? _b : 120)];
  args.push("-vf", `scale=${sw}:${sh}:flags=area,format=gray`, "-f", "rawvideo", "-pix_fmt", "gray", "pipe:1");
  const decoded = await run(opts.ffmpegPath, args, opts.signal);
  if (decoded.code !== 0) throw new Error(`shake check: ffmpeg exited ${decoded.code}: ${decoded.err.slice(0, 300)}`);
  const frameBytes = sw * sh;
  const frames = [];
  for (let off = 0; off + frameBytes <= decoded.out.length; off += frameBytes) frames.push(decoded.out.subarray(off, off + frameBytes));
  return shakeFromGrayFrames(frames, sw, sh, size.width / sw);
}
async function measureVideoShakeBytes(bytes, opts) {
  const dir = await (0, import_promises.mkdtemp)((0, import_node_path2.join)((0, import_node_os2.tmpdir)(), "shake-"));
  try {
    const file = (0, import_node_path2.join)(dir, "in.mp4");
    await (0, import_promises.writeFile)(file, bytes);
    return await measureVideoShake(file, opts);
  } finally {
    await (0, import_promises.rm)(dir, { recursive: true, force: true });
  }
}
var import_node_child_process, import_promises, import_node_os2, import_node_path2, SEARCH, STRIDE, SMOOTH, CUT_SAD;
var init_shake = __esm({
  "src/video/shake.ts"() {
    "use strict";
    import_node_child_process = require("child_process");
    import_promises = require("fs/promises");
    import_node_os2 = require("os");
    import_node_path2 = require("path");
    init_video_shake_policy();
    init_video_shake_policy();
    SEARCH = 3;
    STRIDE = 2;
    SMOOTH = 4;
    CUT_SAD = 625;
  }
});

// src/server/index.ts
var server_exports = {};
__export(server_exports, {
  DESK_FIELDS: () => DESK_FIELDS,
  adminDeskAction: () => adminDeskAction,
  adminDeskPayload: () => adminDeskPayload,
  adminDeskQueryFromUrl: () => adminDeskQueryFromUrl,
  assertBusinessRocketDesk: () => assertBusinessRocketDesk,
  assertDeskColumns: () => assertDeskColumns,
  assertSocialDesk: () => assertSocialDesk,
  businessRocketAccountsSql: () => businessRocketAccountsSql,
  businessRocketDeletePostSql: () => businessRocketDeletePostSql,
  businessRocketLibrarySql: () => businessRocketLibrarySql,
  businessRocketPostsSql: () => businessRocketPostsSql,
  businessRocketQueueSql: () => businessRocketQueueSql,
  columnIsReal: () => columnIsReal,
  columnsInCreateTable: () => columnsInCreateTable,
  createDeskLogStore: () => createDeskLogStore,
  createDeskVerifierStore: () => createDeskVerifierStore,
  createSocialStore: () => createSocialStore,
  deskColumnsWithNulls: () => deskColumnsWithNulls,
  deskPostToVerifiable: () => deskPostToVerifiable,
  deskSelectList: () => deskSelectList,
  deskSnapshotSql: () => deskSnapshotSql,
  gatherInstagramFraming: () => gatherInstagramFraming,
  gatherSocialPreflightFacts: () => gatherSocialPreflightFacts,
  gatherVideoTiming: () => gatherVideoTiming,
  instagramFramingProblem: () => instagramFramingProblem,
  sameNameDeskColumns: () => sameNameDeskColumns,
  socialClaimLockKey: () => socialClaimLockKey,
  socialFixGaps: () => socialFixGaps,
  socialMediaPublishCheck: () => socialMediaPublishCheck,
  socialMediaPublishHoldReason: () => socialMediaPublishHoldReason,
  socialPostChecklist: () => socialPostChecklist,
  socialPreflightAction: () => socialPreflightAction,
  socialPreflightNotify: () => socialPreflightNotify
});
module.exports = __toCommonJS(server_exports);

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
  var _a2;
  const name = ident(table);
  const create = new RegExp(`create table(?: if not exists)? ${name} \\(([\\s\\S]*?)\\n\\s*\\)`, "i");
  const body = (_a2 = sql.match(create)) == null ? void 0 : _a2[1];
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

// src/image-vision.ts
var MAX_IMAGE_BYTES = 8 * 1024 * 1024;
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
  var _a2, _b, _c, _d, _e;
  const where = `Preflight check ${(check == null ? void 0 : check.id) || "(no id)"}`;
  if (!check || typeof check.id !== "string" || !/^[a-z0-9][a-z0-9.-]*$/.test(check.id)) throw new Error(`${where}: id must be lowercase dotted words.`);
  if (!Number.isInteger(check.version) || check.version < 1) throw new Error(`${where}: version must be a positive integer.`);
  if (!((_a2 = check.title) == null ? void 0 : _a2.trim())) throw new Error(`${where}: needs a title.`);
  if (!((_b = check.howToPass) == null ? void 0 : _b.trim())) throw new Error(`${where}: needs a plain-language howToPass.`);
  if (!((_c = check.manualFix) == null ? void 0 : _c.trim())) throw new Error(`${where}: needs a suggested manualFix.`);
  if (!((_e = (_d = check.appliesTo) == null ? void 0 : _d.kinds) == null ? void 0 : _e.length)) throw new Error(`${where}: appliesTo.kinds is empty.`);
  if (typeof check.run !== "function") throw new Error(`${where}: run is not a function.`);
  if (!Array.isArray(check.ladder) || check.ladder.length !== 3) throw new Error(`${where}: the ladder needs exactly 3 steps.`);
  const keys = check.ladder.map((s, i) => {
    var _a3, _b2;
    if (!((_a3 = s.label) == null ? void 0 : _a3.trim())) throw new Error(`${where}: ladder step ${i + 1} needs a label.`);
    if (!((_b2 = s.directives) == null ? void 0 : _b2.length)) throw new Error(`${where}: ladder step ${i + 1} has no directives.`);
    return directivesKey(s.directives);
  });
  if (new Set(keys).size !== 3) throw new Error(`${where}: the 3 ladder steps must be different.`);
}
function createPreflightRegistry(checks = []) {
  const byId = /* @__PURE__ */ new Map();
  const registry2 = {
    register(check) {
      assertPreflightCheck(check);
      if (byId.has(check.id)) throw new Error(`Preflight check ${check.id} is already registered.`);
      byId.set(check.id, check);
      return registry2;
    },
    get: (id) => byId.get(id),
    all: () => [...byId.values()],
    forTarget(kind, channel) {
      const ch = String(channel || "").toLowerCase();
      return [...byId.values()].filter(
        (c) => {
          var _a2;
          return c.appliesTo.kinds.includes(kind) && (!((_a2 = c.appliesTo.channels) == null ? void 0 : _a2.length) || ch && c.appliesTo.channels.includes(ch));
        }
      );
    }
  };
  for (const c of checks) registry2.register(c);
  return registry2;
}
var PREFLIGHT_MAX_RETRIES = 3;
function safePreflightText(text2, max = 500) {
  return String(text2 || "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").slice(0, max);
}
async function runPreflight(registry2, input, target) {
  const checks = registry2.forTarget(target.kind, target.channel);
  const failures = [];
  for (const check of checks) {
    const f = await runOne(check, input);
    if (f) failures.push(f);
  }
  return { pass: failures.length === 0, checks: checks.map((c) => `${c.id}@${c.version}`), failures };
}
async function runOne(check, input) {
  var _a2, _b, _c;
  try {
    const r = await check.run(input);
    if (r.pass || r.skipped) return null;
    return {
      checkId: check.id,
      version: check.version,
      title: check.title,
      measured: (_a2 = r.measured) != null ? _a2 : null,
      limit: (_b = r.limit) != null ? _b : null,
      reason: r.reason || `${check.title} failed.`,
      blocker: (_c = r.blocker) != null ? _c : check.ladder[0].blocker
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
function nextDirectives(registry2, failures, n, tried, usedSteps, skip22) {
  var _a2, _b;
  for (let bump = 0; bump < PREFLIGHT_MAX_RETRIES; bump++) {
    const steps = [];
    const directives = [];
    const skipped = [];
    for (const f of failures) {
      const check = registry2.get(f.checkId);
      if (!check) continue;
      const floor = ((_a2 = usedSteps.get(f.checkId)) != null ? _a2 : 0) + 1;
      let idx = Math.max(n, floor) + bump;
      while (idx <= 3 && skip22) {
        const why = skip22(f.checkId, idx, check.ladder[idx - 1]);
        if (!why) break;
        skipped.push({ checkId: f.checkId, step: idx, label: check.ladder[idx - 1].label, reason: why.reason, blocker: (_b = why.blocker) != null ? _b : "missing-generator-option" });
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
async function runPreflightWithRetries(opts) {
  var _a2, _b, _c, _d;
  const now = (_a2 = opts.now) != null ? _a2 : (() => /* @__PURE__ */ new Date());
  const max = Math.min((_b = opts.maxRetries) != null ? _b : PREFLIGHT_MAX_RETRIES, PREFLIGHT_MAX_RETRIES);
  let input = opts.input;
  let run2 = await runPreflight(opts.registry, input, opts.target);
  const attempts = [{ n: 0, at: now().toISOString(), directives: [], steps: [], failures: run2.failures }];
  const tried = /* @__PURE__ */ new Set();
  const usedSteps = /* @__PURE__ */ new Map();
  const skipped = /* @__PURE__ */ new Map();
  const skip22 = opts.regenerate && opts.supports ? (_checkId, _step, ladderStep) => {
    var _a3;
    const why = ladderStep.directives.map((d2) => opts.supports(d2, input));
    if (why.some((w) => !w)) return null;
    return { directive: ladderStep.directives[0], reason: why.map((w) => w.reason).join(" "), blocker: (_a3 = why[0].blocker) != null ? _a3 : "missing-generator-option" };
  } : void 0;
  for (let n = 1; n <= max && !run2.pass && opts.regenerate; n++) {
    const pick2 = nextDirectives(opts.registry, run2.failures, n, tried, usedSteps, skip22);
    if (!pick2) break;
    for (const s of pick2.skipped) {
      skipped.set(`${s.checkId}:${s.step}`, s);
      usedSteps.set(s.checkId, Math.max((_c = usedSteps.get(s.checkId)) != null ? _c : 0, s.step));
    }
    if (!pick2.directives.length) break;
    tried.add(pick2.key);
    for (const s of pick2.steps) usedSteps.set(s.checkId, s.step);
    const attempt = { n, at: now().toISOString(), directives: pick2.directives, steps: pick2.steps, failures: [] };
    try {
      const out = await opts.regenerate(pick2.directives, run2.failures, { attempt: n, input, steps: pick2.steps });
      input = out.input;
      if ((_d = out.unsupported) == null ? void 0 : _d.length) {
        attempt.unsupported = out.unsupported.map((u) => __spreadProps(__spreadValues({}, u), { reason: safePreflightText(u.reason, 300) }));
      }
      run2 = await runPreflight(opts.registry, input, opts.target);
    } catch (err) {
      attempt.error = safePreflightText(err instanceof Error ? err.message : String(err));
    }
    attempt.failures = run2.failures;
    attempts.push(attempt);
  }
  const fingerprint = opts.fingerprint ? opts.fingerprint(input) : "";
  const record = buildPreflightRecord({
    registry: opts.registry,
    target: opts.target,
    attempts,
    checks: run2.checks,
    pass: run2.pass,
    fingerprint,
    at: now(),
    skipped: [...skipped.values()]
  });
  return { record, input };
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
function reviewItem(registry2, last, attempts, allSkipped = []) {
  var _a2, _b, _c, _d, _e, _f;
  const check = registry2.get(last.checkId);
  const retries = [];
  for (const a of attempts) {
    if (a.n === 0) continue;
    const step3 = a.steps.find((s) => s.checkId === last.checkId);
    const stillFailing = a.failures.find((f) => f.checkId === last.checkId);
    const unsupported2 = (a.unsupported || []).filter((u) => {
      var _a3;
      return !step3 || ((_a3 = check == null ? void 0 : check.ladder[step3.step - 1]) == null ? void 0 : _a3.directives.some((d2) => directivesKey([d2]) === directivesKey([u.directive])));
    });
    let blocker2 = (_a2 = stillFailing == null ? void 0 : stillFailing.blocker) != null ? _a2 : last.blocker;
    let stillFailed;
    if (a.error) {
      blocker2 = "unknown";
      stillFailed = `The retry errored: ${a.error}`;
    } else if (unsupported2.length) {
      blocker2 = (_b = unsupported2[0].blocker) != null ? _b : "missing-generator-option";
      stillFailed = unsupported2.map((u) => u.reason).join(" ");
    } else if (stillFailing) {
      blocker2 = step3 ? stillFailing.blocker !== last.blocker ? stillFailing.blocker : (_d = (_c = check == null ? void 0 : check.ladder[step3.step - 1]) == null ? void 0 : _c.blocker) != null ? _d : stillFailing.blocker : stillFailing.blocker;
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
    whyNotAutomatic: __spreadValues({ blocker, summary, retries }, skipped.length ? { skipped } : {}),
    whatItTakes: { criteria: (_e = check == null ? void 0 : check.howToPass) != null ? _e : last.reason, manualFix: (_f = check == null ? void 0 : check.manualFix) != null ? _f : "" }
  };
}
function buildPreflightRecord(opts) {
  var _a2, _b;
  const last = opts.attempts[opts.attempts.length - 1];
  const review = opts.pass ? [] : last.failures.map((f) => reviewItem(opts.registry, f, opts.attempts, opts.skipped));
  return __spreadValues({
    schema: 1,
    status: opts.pass ? "passed" : "needs_review",
    target: opts.target,
    fingerprint: opts.fingerprint,
    checks: opts.checks,
    attempts: opts.attempts,
    review,
    howToPass: review.map((r) => `${r.title}: ${r.whatItTakes.criteria}`),
    at: ((_a2 = opts.at) != null ? _a2 : /* @__PURE__ */ new Date()).toISOString()
  }, ((_b = opts.skipped) == null ? void 0 : _b.length) ? { skipped: [...opts.skipped] } : {});
}
var PREFLIGHT_OVERRIDE_REASON_MIN = 10;
function preflightHash(text2) {
  let h = 2166136261;
  for (let i = 0; i < text2.length; i++) {
    h ^= text2.charCodeAt(i);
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
  return __spreadValues(__spreadValues({
    schema: 1,
    status: r.status,
    target: r.target && typeof r.target === "object" ? r.target : { kind: "post-text" },
    fingerprint: String(r.fingerprint || ""),
    checks: arr(r.checks).map(String),
    attempts: arr(r.attempts),
    review: arr(r.review),
    howToPass: arr(r.howToPass).map(String),
    at: String(r.at || "")
  }, Array.isArray(r.skipped) && r.skipped.length ? { skipped: r.skipped } : {}), o && typeof o.reason === "string" && typeof o.by === "string" ? { override: { by: o.by, at: String(o.at || ""), reason: o.reason, fingerprint: String(o.fingerprint || "") } } : {});
}
function preflightGate(record, fingerprint) {
  if (!record) return { ok: false, reason: "No preflight record. Run preflight before approving or publishing.", stale: true };
  if (record.fingerprint && fingerprint && record.fingerprint !== fingerprint) {
    return { ok: false, reason: "The post changed after its preflight ran. Run preflight again.", stale: true };
  }
  if (record.status === "passed") return { ok: true, via: "passed" };
  if (record.override && record.override.reason.trim().length >= PREFLIGHT_OVERRIDE_REASON_MIN && (!fingerprint || !record.override.fingerprint || record.override.fingerprint === fingerprint)) {
    return { ok: true, via: "override" };
  }
  const failed = record.review.map((r) => r.checkId).join(", ") || "a check";
  return { ok: false, reason: `Preflight failed (${failed}) after ${Math.max(0, record.attempts.length - 1)} retries and needs review. ${record.howToPass.join(" ")}`.trim() };
}
function overridePreflight(record, input) {
  var _a2;
  const reason = String(input.reason || "").trim();
  const by = String(input.by || "").trim();
  if (!by) throw new Error("An override needs the owner who made it.");
  if (reason.length < PREFLIGHT_OVERRIDE_REASON_MIN) throw new Error(`Write why this can pass review (at least ${PREFLIGHT_OVERRIDE_REASON_MIN} characters).`);
  if (record.status === "passed") throw new Error("This item already passed preflight; there is nothing to override.");
  return __spreadProps(__spreadValues({}, record), { override: { by, reason: reason.slice(0, 1e3), at: ((_a2 = input.at) != null ? _a2 : /* @__PURE__ */ new Date()).toISOString(), fingerprint: input.fingerprint } });
}
function renderPreflightMarkdown(record, item) {
  var _a2;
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
      lines.push(`- Retry ${t.n}: ${t.changed}. Still failed: ${t.stillFailed} Blocker: ${(_a2 = PREFLIGHT_BLOCKER_LABEL[t.blocker]) != null ? _a2 : t.blocker}.`);
    }
    lines.push("", `**3. What it takes to pass:** ${r.whatItTakes.criteria}`);
    if (r.whatItTakes.manualFix) lines.push(`Suggested manual fix: ${r.whatItTakes.manualFix}`);
    lines.push("");
  }
  return lines.join("\n").trim();
}
var OVERLAY_PNG_KEY = "hskrg:overlay";
var FIT_PNG_KEY = "hskrg:fit";
var PNG_SIG = [137, 80, 78, 71, 13, 10, 26, 10];
function isPng(buf) {
  return buf.length >= 8 && PNG_SIG.every((b, i) => buf[i] === b);
}
function readPngText(png, key) {
  if (!isPng(png)) return null;
  let at = 8;
  while (at + 8 <= png.length) {
    const len = (png[at] << 24 | png[at + 1] << 16 | png[at + 2] << 8 | png[at + 3]) >>> 0;
    const type = String.fromCharCode(png[at + 4], png[at + 5], png[at + 6], png[at + 7]);
    if (type === "IDAT" || type === "IEND") return null;
    if (type === "tEXt" && at + 8 + len <= png.length) {
      const body = png.subarray(at + 8, at + 8 + len);
      const zero = body.indexOf(0);
      if (zero > 0 && String.fromCharCode(...body.subarray(0, zero)) === key) {
        return String.fromCharCode(...body.subarray(zero + 1)).replace(/\\u([0-9a-f]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
      }
    }
    at += 12 + len;
  }
  return null;
}
function readStillFit(png) {
  const raw = readPngText(png, FIT_PNG_KEY);
  if (!raw) return null;
  try {
    const j = JSON.parse(raw);
    return { fit: String(j.fit || ""), ratio: j.ratio, screenshot: j.screenshot === true };
  } catch (e) {
    return null;
  }
}
function isScreenshotStill(aiMeta) {
  const meta = aiMeta && typeof aiMeta === "object" ? aiMeta : {};
  return meta.screenshot === true || meta.imageSource === "site" || meta.imageSource === "gallery";
}
var STILL_CROPPED_MESSAGE = "Screenshot is cover-cropped, so part of the page is cut off at the edges. Use Refit to platform canvas (framed on the brand background, nothing cropped) or Replace image.";
var STILL_UNVERIFIED_MESSAGE = "Screenshot has no framing record, so it may be cover-cropped (cut off at the edges). Use Refit to platform canvas or Replace image.";
function stillFramingProblem(input) {
  const meta = input.aiMeta && typeof input.aiMeta === "object" ? input.aiMeta : {};
  const fitRec = meta.imageFit;
  if (fitRec && fitRec.url && fitRec.url === input.imageUrl) return null;
  if (input.mark) return input.mark.screenshot && input.mark.fit === "cover" ? STILL_CROPPED_MESSAGE : null;
  return isScreenshotStill(meta) ? STILL_UNVERIFIED_MESSAGE : null;
}
function imageSizeFromBytes(buf) {
  const u8 = buf;
  const be16 = (i) => u8[i] << 8 | u8[i + 1];
  const be32 = (i) => (u8[i] << 24 >>> 0) + (u8[i + 1] << 16 | u8[i + 2] << 8 | u8[i + 3]);
  const le16 = (i) => u8[i] | u8[i + 1] << 8;
  if (u8.length >= 24 && u8[0] === 137 && u8[1] === 80 && u8[2] === 78 && u8[3] === 71) {
    return { width: be32(16), height: be32(20), mime: "image/png" };
  }
  if (u8.length >= 10 && u8[0] === 71 && u8[1] === 73 && u8[2] === 70) {
    return { width: le16(6), height: le16(8), mime: "image/gif" };
  }
  if (u8.length >= 30 && u8[0] === 82 && u8[1] === 73 && u8[2] === 70 && u8[3] === 70 && u8[8] === 87 && u8[9] === 69) {
    const chunk = String.fromCharCode(u8[12], u8[13], u8[14], u8[15]);
    if (chunk === "VP8X") return { width: 1 + (u8[24] | u8[25] << 8 | u8[26] << 16), height: 1 + (u8[27] | u8[28] << 8 | u8[29] << 16), mime: "image/webp" };
    if (chunk === "VP8 ") return { width: le16(26) & 16383, height: le16(28) & 16383, mime: "image/webp" };
    if (chunk === "VP8L") {
      const b = (i) => u8[21 + i];
      return { width: 1 + ((b(1) & 63) << 8 | b(0)), height: 1 + ((b(3) & 15) << 10 | b(2) << 2 | (b(1) & 192) >> 6), mime: "image/webp" };
    }
    return null;
  }
  if (u8.length >= 4 && u8[0] === 255 && u8[1] === 216) {
    let i = 2;
    while (i + 9 < u8.length) {
      if (u8[i] !== 255) {
        i += 1;
        continue;
      }
      const marker = u8[i + 1];
      if (marker === 216 || marker === 1 || marker >= 208 && marker <= 215) {
        i += 2;
        continue;
      }
      const len = be16(i + 2);
      const sof = marker >= 192 && marker <= 207 && marker !== 196 && marker !== 200 && marker !== 204;
      if (sof) return { width: be16(i + 7), height: be16(i + 5), mime: "image/jpeg" };
      i += 2 + len;
    }
    return null;
  }
  return null;
}
function galleryPickConfirmed(meta) {
  const m = meta && typeof meta === "object" ? meta : {};
  if (m.galleryConfirmed === true) return true;
  const attached = typeof m.imageSourceUrl === "string" ? m.imageSourceUrl.trim() : "";
  return attached.startsWith("https://");
}
var pass = (reason) => ({ pass: true, reason });
var skip = (reason) => ({ pass: true, skipped: true, reason });
function fold(verdicts, none, unmeasured, fail) {
  if (!verdicts.length) return pass(none);
  const bad = verdicts.filter((v) => typeof v.problem === "string" && v.problem !== "");
  if (bad.length) return __spreadValues({ pass: false }, fail(bad));
  if (verdicts.every((v) => v.problem === null || v.problem === void 0)) return skip(unmeasured);
  return pass("Passed.");
}
var joinReasons = (bad) => bad.length === 1 ? String(bad[0].problem) : bad.map((b) => `${b.subject.label}: ${b.problem}`).join(" ");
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
var appliesTo = (o) => __spreadValues({ kinds: o.kinds }, o.channels ? { channels: o.channels } : {});
function imageCaptionCheck(o) {
  return {
    id: "image.caption-required",
    version: 1,
    title: "Caption on the image",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.caption === "overlay" || s.caption === "alt");
      if (!subjects.length) return pass("Not required here.");
      const verdicts = subjects.map((s) => {
        if (s.caption === "alt") return { subject: s, problem: String(s.alt || "").trim().length >= 3 ? "" : `The ${s.label} has no alt text (its caption for readers and search).` };
        if (s.overlay === null || s.overlay === void 0) return { subject: s, problem: null };
        return { subject: s, problem: s.overlay ? "" : `The ${s.label} has no on-screen caption.` };
      });
      return fold(verdicts, "Not required here.", "Could not read the image marker.", (bad) => ({
        measured: bad.length === 1 ? bad[0].subject.caption === "alt" ? "no alt text" : "no caption" : `${bad.length} images without a caption`,
        limit: bad.every((b) => b.subject.caption === "alt") ? "alt text" : "caption band",
        reason: joinReasons(bad),
        blocker: "missing-asset"
      }));
    },
    howToPass: "Every image that needs a caption has one: the first image of a text+image social post carries our on-screen caption band, and every blog or newsletter picture has alt text of 3 or more characters.",
    manualFix: "Use Add caption on a social post (or pick a gallery image and add the caption to it); on a blog or newsletter picture, write its alt text.",
    ladder: IMAGE_CAPTION_LADDER
  };
}
function imageFramedStillCheck(o) {
  return {
    id: "image.framed-still",
    version: 1,
    title: "Screenshot stills framed, not cropped",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.framed);
      return fold(
        subjects.map((s) => ({ subject: s, problem: s.stillProblem })),
        "Not required here.",
        "Framing not measured.",
        (bad) => ({ measured: "cover-cropped", limit: "framed", reason: joinReasons(bad), blocker: "source-material" })
      );
    },
    howToPass: "A screenshot still is framed on the brand background with nothing cropped.",
    manualFix: "Use Refit to platform canvas (framed) or Replace image.",
    ladder: IMAGE_FRAMED_LADDER
  };
}
function imageGalleryConfirmedCheck(o) {
  return {
    id: "image.gallery-confirmed",
    version: 1,
    title: "Image confirmed from the gallery",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.gallery);
      const verdicts = subjects.map((s) => {
        if (s.confirmed === null || s.confirmed === void 0) return { subject: s, problem: null };
        return { subject: s, problem: s.confirmed ? "" : `The ${s.label} is not confirmed from the gallery${s.confirmProblem ? ` (${s.confirmProblem})` : ""}.` };
      });
      return fold(verdicts, "Not required here.", "Image source not known.", (bad) => ({
        measured: bad.length === 1 ? "unconfirmed" : `${bad.length} unconfirmed images`,
        limit: "gallery pick or confirmed source",
        reason: joinReasons(bad),
        blocker: "missing-asset"
      }));
    },
    howToPass: "Every image was picked from the brand gallery or its Fill suggestion was confirmed by a person, or it comes from a source the desk confirms (the brand's own storage or site, or its picture library), never a file hot-linked from another site.",
    manualFix: "Open the item and use Gallery (or Confirm on the suggested image); on a blog or newsletter, replace the picture with one from the gallery.",
    ladder: IMAGE_GALLERY_LADDER
  };
}
var d = (kind, set) => ({ kind, set });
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
  mergeFallbacks: d("text", { repair: "merge-fallbacks" }),
  opener: d("text", { repair: "opener" }),
  placeholderValues: d("text", { repair: "placeholder-values" }),
  doubledWords: d("text", { repair: "doubled-words" }),
  signOff: d("text", { repair: "sign-off" }),
  subjectLength: d("text", { repair: "subject-length" })
};
var PREFLIGHT_GROUPS = ["Copy", "Media", "Channel rules", "Schedule", "Brand voice", "Compliance"];
var GROUP_BY_ID = {
  "text.banned-words": "Brand voice",
  "text.brand-fit": "Brand voice",
  "text.marketing-ban": "Brand voice",
  "text.emoji-policy": "Brand voice",
  "text.word-frequency": "Brand voice",
  "writing.banned-terms": "Brand voice",
  "writing.marketing-ban": "Brand voice",
  "writing.first-person-singular": "Brand voice",
  "writing.dashes": "Brand voice",
  "writing.suppression": "Compliance",
  "writing.unsubscribe": "Compliance",
  "writing.postal-address": "Compliance",
  "writing.sender-name": "Compliance",
  "link.valid-utm": "Channel rules",
  "post.code-fix-keeps-body": "Copy",
  "preflight.target-matches-post": "Media"
};
var GROUP_BY_PREFIX = [
  [/^(text|writing|copy|blog|email|newsletter|seo|page)\./, "Copy"],
  [/^(image|media|video|thumbnail|creative)\./, "Media"],
  [/^(channel|post|link|publish|format)\./, "Channel rules"],
  [/^(schedule|cadence|pacing|month)\./, "Schedule"],
  [/^(voice|brand|kit|tone)\./, "Brand voice"],
  [/^(claims|compliance|legal|consent|privacy)\./, "Compliance"]
];
function preflightGroupOf(check) {
  if (check.group && PREFLIGHT_GROUPS.includes(check.group)) return check.group;
  if (GROUP_BY_ID[check.id]) return GROUP_BY_ID[check.id];
  for (const [re, g] of GROUP_BY_PREFIX) if (re.test(check.id)) return g;
  return null;
}
function preflightCatalog(registry2) {
  const checks = Array.isArray(registry2) ? registry2 : registry2.all();
  return checks.map((c) => {
    var _a2, _b;
    return __spreadProps(__spreadValues({
      id: c.id,
      version: c.version,
      title: c.title,
      group: (_a2 = preflightGroupOf(c)) != null ? _a2 : "Channel rules",
      howToPass: c.howToPass,
      manualFix: c.manualFix,
      kinds: [...c.appliesTo.kinds]
    }, ((_b = c.appliesTo.channels) == null ? void 0 : _b.length) ? { channels: [...c.appliesTo.channels] } : {}), {
      ladder: c.ladder.map((s) => s.label)
    });
  });
}
function catalogEntryApplies(entry, kind, channel) {
  var _a2;
  const ch = String(channel || "").toLowerCase();
  return entry.kinds.includes(kind) && (!((_a2 = entry.channels) == null ? void 0 : _a2.length) || Boolean(ch) && entry.channels.includes(ch));
}
function lastFailures(record) {
  const last = record.attempts[record.attempts.length - 1];
  return new Map(((last == null ? void 0 : last.failures) || []).map((f) => [f.checkId, f]));
}
function ranIds(record) {
  return new Set(record.checks.map((c) => c.replace(/@\d+$/, "")));
}
function preflightRetryHistory(record, checkId) {
  if (!record) return [];
  const out = [];
  for (const a of record.attempts) {
    if (a.n < 1) continue;
    for (const s of a.steps.filter((x) => x.checkId === checkId)) {
      const still = a.failures.find((f) => f.checkId === checkId);
      out.push(__spreadValues({ n: a.n, changed: s.label, outcome: still ? "failed" : "fixed" }, still ? { reason: still.reason } : {}));
    }
  }
  for (const s of record.skipped || []) {
    if (s.checkId === checkId) out.push({ n: s.step, changed: s.label, outcome: "skipped", reason: s.reason });
  }
  return out.sort((a, b) => a.n - b.n);
}
function buildPreflightChecklist(input) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i;
  const record = input.record || null;
  const fresh = record && !input.recordStale ? record : null;
  const fails = record ? lastFailures(record) : /* @__PURE__ */ new Map();
  const ran = record ? ranIds(record) : /* @__PURE__ */ new Set();
  const rows = [];
  for (const e of input.catalog) {
    const applies = catalogEntryApplies(e, input.kind, input.channel);
    const base = {
      id: e.id,
      version: e.version,
      title: e.title,
      group: e.group,
      howToPass: e.howToPass,
      manualFix: e.manualFix,
      retries: preflightRetryHistory(record, e.id)
    };
    if (!applies) {
      if (input.includeNotApplicable) {
        rows.push(__spreadProps(__spreadValues({}, base), { state: "not_applicable", source: "none", measured: null, limit: null, reason: `Does not apply to this ${kindWords(input.kind)}${input.channel ? ` on ${input.channel}` : ""}.` }));
      }
      continue;
    }
    const f = fails.get(e.id);
    if (fresh && ran.has(e.id) && !((record == null ? void 0 : record.override) && f)) {
      rows.push(
        f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." })
      );
      continue;
    }
    if (fresh && f && (record == null ? void 0 : record.override)) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: f.measured, limit: f.limit, reason: `Passed by an owner: ${record.override.reason}` }));
      continue;
    }
    const l = (_a2 = input.live) == null ? void 0 : _a2[e.id];
    if (l && !l.skipped) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: l.pass ? "pass" : "fail", source: "live", measured: (_b = l.measured) != null ? _b : null, limit: (_c = l.limit) != null ? _c : null, reason: l.reason || (l.pass ? "OK" : `${e.title} failed.`) }));
      continue;
    }
    if (record && !fresh && f) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: "fail", source: "stale-record", measured: f.measured, limit: f.limit, reason: `Last preflight: ${f.reason} Run preflight again after your change.` }));
      continue;
    }
    rows.push(__spreadProps(__spreadValues({}, base), {
      state: "pending",
      source: "none",
      measured: (_d = l == null ? void 0 : l.measured) != null ? _d : null,
      limit: (_e = l == null ? void 0 : l.limit) != null ? _e : null,
      reason: (l == null ? void 0 : l.skipped) ? `Not measured yet: ${l.reason}` : "Not checked yet. Preflight runs it on save, Approve and Publish."
    }));
  }
  if (record && input.includeRecordOnly !== false) {
    const known = new Set(input.catalog.map((e) => e.id));
    for (const id of ran) {
      if (known.has(id)) continue;
      const f = fails.get(id);
      const review = record.review.find((r) => r.checkId === id);
      const version = Number((_f = record.checks.find((c) => c.replace(/@\d+$/, "") === id)) == null ? void 0 : _f.split("@")[1]) || 1;
      const title = (f == null ? void 0 : f.title) || (review == null ? void 0 : review.title) || id;
      const base = { id, version, title, group: (_g = preflightGroupOf({ id })) != null ? _g : "Brand voice", howToPass: (review == null ? void 0 : review.whatItTakes.criteria) || (f ? f.reason : "A brand rule; passed preflight."), manualFix: (review == null ? void 0 : review.whatItTakes.manualFix) || "", retries: preflightRetryHistory(record, id) };
      if (!fresh) rows.push(__spreadProps(__spreadValues({}, base), { state: f ? "fail" : "pending", source: f ? "stale-record" : "none", measured: (_h = f == null ? void 0 : f.measured) != null ? _h : null, limit: (_i = f == null ? void 0 : f.limit) != null ? _i : null, reason: f ? `Last preflight: ${f.reason} Run preflight again after your change.` : "Not checked yet. Preflight runs it on save, Approve and Publish." }));
      else if (f && record.override) rows.push(__spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: f.measured, limit: f.limit, reason: `Passed by an owner: ${record.override.reason}` }));
      else rows.push(f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." }));
    }
  }
  return rows;
}
function kindWords(kind) {
  return kind === "post-text" ? "text post" : kind === "brand-kit" ? "brand kit" : kind;
}
async function evaluatePreflightChecks(registry2, input, target) {
  const out = {};
  for (const c of registry2.forTarget(target.kind, target.channel)) {
    try {
      out[c.id] = await c.run(input);
    } catch (err) {
      out[c.id] = { pass: false, reason: `The check itself errored: ${String(err instanceof Error ? err.message : err).slice(0, 200)}`, blocker: "unknown" };
    }
  }
  return out;
}
var AF_EXPECTED_VERTICAL = { width: 1080, height: 1920 };
var AF_PLATFORM_UI_BOTTOM_SHARE = 0.25;
var AF_NAME_BAR_BOTTOM_SHARE = 0.05520833333333333;
var AF_NAME_BAR_MAX_SHARE = 0.07;
var AF_MAX_UPSCALE_RATIO = 1.75;
var AF_UPSCALE_SLACK = 1e-3;
var AF_AV_SYNC_TOLERANCE_SEC = 0.25;
var afResult = (id, ok, severity, message, details = {}) => ({
  id,
  ok,
  severity,
  message,
  details
});
function checkOutputResolution(size, { vertical } = {}) {
  const id = "af.output.resolution";
  if (!size || !(size.width > 0) || !(size.height > 0)) return afResult(id, false, "blocker", "Output size could not be read.");
  const isVertical = vertical != null ? !!vertical : size.height > size.width;
  if (!isVertical) return afResult(id, true, "blocker", `Landscape output ${size.width}x${size.height}.`, { size });
  const ok = size.width === AF_EXPECTED_VERTICAL.width && size.height === AF_EXPECTED_VERTICAL.height;
  return afResult(
    id,
    ok,
    "blocker",
    ok ? "Vertical output is 1080x1920." : `Vertical output is ${size.width}x${size.height}; it must be 1080x1920.`,
    { size, expected: AF_EXPECTED_VERTICAL }
  );
}
function checkFeaturesDelivered(summary) {
  const id = "af.output.features";
  const s = summary || {};
  const ordered = s.featuresOrdered || [];
  if (!ordered.length) return afResult(id, true, "blocker", "No add-on features ordered.");
  if (s.manifestPresent === false) return afResult(id, false, "blocker", "Features were ordered but assembly recorded nothing.", { ordered });
  const missing = s.featuresNotApplied || [];
  return afResult(
    id,
    missing.length === 0,
    "blocker",
    missing.length ? `Ordered but not applied: ${missing.join(", ")}.` : `All ${ordered.length} ordered features applied.`,
    { ordered, applied: s.featuresApplied || [], missing }
  );
}
function checkCaptionsSafeZone({ captionsOrdered, captionsApplied, placement, nameBarShare = AF_NAME_BAR_BOTTOM_SHARE } = {}) {
  const id = "af.output.captions_safe";
  if (!captionsOrdered) return afResult(id, true, "blocker", "Captions not ordered.");
  if (!captionsApplied) return afResult(id, false, "blocker", "Captions were ordered and are not burned in.");
  if (!placement) return afResult(id, false, "blocker", "Captions are burned in but their placement was not recorded.");
  if (!placement.vertical) return afResult(id, true, "blocker", "Landscape captions (no platform-UI zone).", { placement });
  const problems = [];
  if (placement.bottomShare < AF_PLATFORM_UI_BOTTOM_SHARE)
    problems.push(`caption bottom at ${(placement.bottomShare * 100).toFixed(0)}% is inside the bottom ${AF_PLATFORM_UI_BOTTOM_SHARE * 100}% platform-UI zone`);
  if (placement.bottomShare <= nameBarShare) problems.push("captions overlap the name bar");
  if (nameBarShare > AF_NAME_BAR_MAX_SHARE) problems.push(`name bar is ${(nameBarShare * 100).toFixed(1)}% of the frame (max ${AF_NAME_BAR_MAX_SHARE * 100}%)`);
  return afResult(id, problems.length === 0, "blocker", problems.length ? problems.join("; ") : "Captions sit in the safe zone above the name bar.", {
    placement,
    nameBarShare
  });
}
function checkCropUpscale(panels) {
  const id = "af.output.crop_upscale";
  const list = panels || [];
  if (!list.length) return afResult(id, true, "blocker", "No crop recorded.");
  const over = [];
  list.forEach((p, i) => {
    const sw = Math.max(2, Number(p.srcW) || 2);
    const sh = Math.max(2, Number(p.srcH) || 2);
    const fill = Math.max(p.slotW / sw, p.slotH / sh);
    if (fill > AF_MAX_UPSCALE_RATIO + AF_UPSCALE_SLACK) over.push({ label: p.label || `panel ${i + 1}`, fill: Math.round(fill * 100) / 100 });
  });
  return afResult(
    id,
    over.length === 0,
    "blocker",
    over.length ? `${over.map((o) => `${o.label} is scaled ${o.fill}x`).join("; ")}; the most a crop may be scaled is ${AF_MAX_UPSCALE_RATIO}x.` : `Every crop is scaled ${AF_MAX_UPSCALE_RATIO}x or less.`,
    { over, max: AF_MAX_UPSCALE_RATIO }
  );
}
function checkAvSync(d2, toleranceSec = AF_AV_SYNC_TOLERANCE_SEC) {
  const id = "af.output.av_sync";
  if (!d2 || d2.v == null || d2.a == null) return afResult(id, true, "blocker", "Stream durations not measured.");
  const gap = Math.abs(d2.v - d2.a);
  const ok = gap <= toleranceSec;
  return afResult(
    id,
    ok,
    "blocker",
    ok ? "Audio and video end together." : `Audio and video lengths differ by ${gap.toFixed(2)}s (max ${toleranceSec}s).`,
    { video: d2.v, audio: d2.a, gap, tolerance: toleranceSec }
  );
}

// src/creative-specs.ts
var MB = 1024 * 1024;
var GB = 1024 * MB;
var SHORT_FORM_SAFE_ZONE = {
  top: 0.125,
  bottom: 0.34,
  left: 0.11,
  right: 0.28,
  note: "Ads-template figures (TikTok In-Feed, Meta Reels). Organic help publishes no pixels."
};
var FEED_SAFE_ZONE = { top: 0.04, bottom: 0.04, left: 0.04, right: 0.04, note: "HOUSE edge inset." };
var GBP_SQUARE_SAFE_ZONE = {
  top: 0.125,
  bottom: 0.125,
  left: 0.04,
  right: 0.04,
  note: "HOUSE centered 4:3 box (a 1:1 to 4:3 center crop removes 12.5% top and bottom). Live crop unconfirmed."
};
var HOUSE_SHORT = { minDurationSec: 25, maxDurationSec: 62 };
var HOUSE_LONG = { minDurationSec: 55, maxDurationSec: 95 };
var VERTICAL_720_FALLBACK = { width: 720, height: 1280, note: "720x1280 OOM fallback (video/layout.ts)" };
var CREATIVE_PRESETS = [
  {
    id: "tiktok-video",
    label: "TikTok video",
    channel: "tiktok",
    formats: ["short", "reel"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://developers.tiktok.com/docs/en/content-posting-api-media-transfer-guide
    mimes: ["video/mp4", "video/quicktime", "video/webm"],
    caps: { maxBytes: 4 * GB, minWidth: 360, minHeight: 360, maxSide: 4096, minFps: 23, maxFps: 60, maxDurationSec: 600 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "TikTok Content Posting API media guide. 1080x1920 is the usual full-screen target, not a cited organic rule."
  },
  {
    id: "instagram-reel",
    label: "Instagram Reel",
    channel: "instagram",
    formats: ["reel", "short"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    // https://help.instagram.com/1038071743007909 (min 30 fps, min 720 px)
    mimes: ["video/mp4", "video/quicktime"],
    caps: { maxBytes: 300 * MB, minWidth: 720, maxWidth: 1920, minFps: 23, maxFps: 60, minDurationSec: 3, maxDurationSec: 900 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "Instagram Graph API Reels: MP4/MOV, 3s to 15 min, 300 MB, max width 1920."
  },
  {
    id: "instagram-story-video",
    label: "Instagram Story video",
    channel: "instagram",
    formats: ["story"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    mimes: ["video/mp4", "video/quicktime"],
    caps: { maxBytes: 100 * MB, maxWidth: 1920, minDurationSec: 3, maxDurationSec: 60 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "Instagram Graph API Stories video: 3 to 60s, 100 MB, max width 1920."
  },
  {
    id: "instagram-story-image",
    label: "Instagram Story image",
    channel: "instagram",
    formats: ["story"],
    kind: "image",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    mimes: ["image/jpeg"],
    caps: { maxBytes: 8 * MB },
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "Instagram Graph API Stories image: JPEG, 8 MB, 9:16 recommended."
  },
  {
    id: "instagram-feed",
    label: "Instagram feed image",
    channel: "instagram",
    formats: ["feed", "carousel"],
    kind: "image",
    width: 1080,
    height: 1350,
    aspect: "4:5",
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    // JPEG, 8 MB, aspect 4:5 to 1.91:1, width 320 to 1440. PNG is accepted at publish (platform
    // transcodes) but the API documents JPEG, so approve asks for JPEG on new renders.
    mimes: ["image/jpeg", "image/png"],
    caps: { maxBytes: 8 * MB, minWidth: 320, maxWidth: 1440 },
    safeZone: FEED_SAFE_ZONE,
    source: "Instagram Graph API image: JPEG, 8 MB, 4:5 to 1.91:1, width 320 to 1440."
  },
  {
    id: "youtube-short",
    label: "YouTube Short",
    channel: "youtube",
    formats: ["short"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://support.google.com/youtube/answer/15424877 (up to 3 min), /10059070 (1080p app cap)
    mimes: ["video/mp4", "video/quicktime", "video/webm"],
    caps: { maxDurationSec: 180 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "YouTube Shorts: square or vertical, up to 3 min. Shorts player safe pixels are unknown."
  },
  {
    id: "youtube-long",
    label: "YouTube video",
    channel: "youtube",
    formats: ["video", "feed"],
    kind: "video",
    width: 1920,
    height: 1080,
    aspect: "16:9",
    accept: [{ width: 1280, height: 720, note: "1280x720 RAM fallback (official 720p size)" }],
    // https://support.google.com/youtube/answer/6375112 (16:9, 1920x1080 and 1280x720 listed)
    mimes: ["video/mp4", "video/quicktime", "video/webm"],
    caps: {},
    house: HOUSE_LONG,
    safeZone: FEED_SAFE_ZONE,
    source: "YouTube upload: 16:9, 1920x1080 recommended, 1280x720 listed. Max duration not limiting here."
  },
  {
    id: "youtube-thumbnail",
    label: "YouTube thumbnail",
    channel: "youtube",
    // Selected with `thumbnail: true`, not by format.
    formats: ["video"],
    kind: "image",
    width: 1920,
    height: 1080,
    aspect: "16:9",
    accept: [
      { width: 1280, height: 720, note: "official minimum 1280x720 for the Staff check" },
      { width: 1600, height: 900, note: "current 16:9 canvas" }
    ],
    // https://support.google.com/youtube/answer/72431 (JPG/PNG, 50 MB desktop, min width 640)
    // HOUSE: Staff keeps a 2 MB cap (youtube-staff.ts) until storage allows more.
    mimes: ["image/jpeg", "image/png"],
    // Official minimum width 640. The 1280x720 floor is the existing HOUSE Staff check (youtube-staff.ts).
    caps: { maxBytes: 2 * MB, minWidth: 640 },
    safeZone: FEED_SAFE_ZONE,
    source: "YouTube thumbnail: JPG/PNG, 50 MB official, 2 MB HOUSE Staff cap, min width 640 (HOUSE 1280x720)."
  },
  {
    id: "facebook-feed",
    label: "Facebook feed image",
    channel: "facebook",
    formats: ["feed", "carousel"],
    kind: "image",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    accept: [
      { width: 1080, height: 1350, note: "4:5 option (Meta Feed ads recommend 4:5)" },
      { width: 1440, height: 1800, note: "4:5 option at the ads-guide size" }
    ],
    // https://developers.facebook.com/docs/graph-api/reference/page/photos/ (10 MB; PNG under 1 MB recommended)
    mimes: ["image/jpeg", "image/png", "image/gif", "image/bmp", "image/tiff"],
    caps: { maxBytes: 10 * MB },
    safeZone: FEED_SAFE_ZONE,
    source: "Facebook Page photos: JPEG/PNG/GIF/BMP/TIFF, 10 MB. No organic aspect rule; 1:1 and 4:5 both valid."
  },
  {
    id: "linkedin-image",
    label: "LinkedIn image",
    channel: "linkedin",
    formats: ["feed"],
    kind: "image",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    accept: [{ width: 1080, height: 1350, note: "4:5 option" }],
    // https://www.linkedin.com/help/linkedin/answer/a527229 (5 MB, min 552x276, aspect 3:1 to 4:5)
    mimes: ["image/jpeg", "image/png", "image/gif"],
    caps: { maxBytes: 5 * MB, minWidth: 552, minHeight: 276 },
    safeZone: FEED_SAFE_ZONE,
    source: "LinkedIn photo post: 5 MB, min 552x276, aspect 3:1 to 4:5."
  },
  {
    id: "linkedin-link",
    label: "LinkedIn link preview",
    channel: "linkedin",
    formats: ["feed"],
    kind: "image",
    width: 1200,
    height: 627,
    aspect: "1.91:1",
    // https://www.linkedin.com/help/linkedin/answer/a563309 and /a521928 (1.91:1, 1200x627, 5 MB)
    mimes: ["image/jpeg", "image/png"],
    caps: { maxBytes: 5 * MB, minWidth: 200 },
    safeZone: FEED_SAFE_ZONE,
    source: "LinkedIn link preview: 1.91:1 at 1200x627, 5 MB. Used when the post has a linkUrl."
  },
  {
    id: "gbp-photo",
    label: "Google Business photo",
    channel: "google_business",
    formats: ["feed"],
    kind: "image",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    // https://support.google.com/business/answer/6103862 (JPG/PNG, 10 KB to 5 MB, rec 720x720, min 250x250)
    // The posts API publishes no post aspect. A 4:3 crop is observed by third parties, not official.
    mimes: ["image/jpeg", "image/png"],
    // Official hard minimum is 250x250; 720x720 is Google's recommendation (the preset target covers it).
    caps: { maxBytes: 5 * MB, minBytes: 10 * 1024, minWidth: 250, minHeight: 250 },
    safeZone: GBP_SQUARE_SAFE_ZONE,
    source: "Google Business photos: JPG/PNG, 10 KB to 5 MB, min 250x250, 720x720 recommended."
  },
  {
    id: "gbp-photo-4x3",
    label: "Google Business photo (4:3)",
    channel: "google_business",
    formats: ["feed"],
    kind: "image",
    width: 1200,
    height: 900,
    aspect: "4:3",
    // Same official file rules as gbp-photo. 4:3 is the default (SOCIAL_GBP_4X3=0 falls back to 1:1); a 1:1 post letterboxed live.
    mimes: ["image/jpeg", "image/png"],
    caps: { maxBytes: 5 * MB, minBytes: 10 * 1024, minWidth: 250, minHeight: 250 },
    safeZone: FEED_SAFE_ZONE,
    source: "Google Business photos file rules; 4:3 canvas is the default."
  },
  // PLAT-476: listed so Staff can name these types. No official numbers were cited yet, so caps are
  // empty and verified is false. Fill them in only from the platform's own page.
  {
    id: "linkedin-video",
    label: "LinkedIn video (unverified)",
    channel: "linkedin",
    formats: ["video"],
    kind: "video",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    mimes: ["video/mp4"],
    caps: {},
    safeZone: FEED_SAFE_ZONE,
    source: "UNVERIFIED: no LinkedIn page cited yet. 1080x1080 is the HOUSE render target.",
    rendererWired: false,
    verified: false
  },
  {
    id: "facebook-reel",
    label: "Facebook Reel (unverified)",
    channel: "facebook",
    formats: ["reel", "short"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    mimes: ["video/mp4"],
    caps: {},
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "UNVERIFIED: no Facebook Reels publishing page cited yet. 1080x1920 is the HOUSE 9:16 target.",
    rendererWired: false,
    verified: false
  },
  {
    id: "gbp-video",
    label: "Google Business video (unverified)",
    channel: "google_business",
    formats: ["video"],
    kind: "video",
    width: 1920,
    height: 1080,
    aspect: "16:9",
    mimes: ["video/mp4"],
    caps: {},
    safeZone: FEED_SAFE_ZONE,
    source: "UNVERIFIED: no Google Business video page cited yet. 16:9 1920x1080 is the HOUSE target.",
    rendererWired: false,
    verified: false
  }
];
function gbp4x3Enabled(env = process.env) {
  return !/^(0|false|no|off)$/i.test(String(env.SOCIAL_GBP_4X3 || "").trim());
}
function creativePresetFor(input) {
  const byId = (id) => CREATIVE_PRESETS.find((p) => p.id === id) || null;
  const fmt = String(input.format || "feed");
  if (input.thumbnail) return input.channel === "youtube" ? byId("youtube-thumbnail") : null;
  if (input.channel === "linkedin" && input.kind === "image") {
    return input.linkUrl ? byId("linkedin-link") : byId("linkedin-image");
  }
  if (input.channel === "google_business") {
    if (input.kind !== "image") return null;
    return gbp4x3Enabled(input.env) ? byId("gbp-photo-4x3") : byId("gbp-photo");
  }
  if (input.channel === "youtube") {
    if (input.kind !== "video") return null;
    return fmt === "short" ? byId("youtube-short") : byId("youtube-long");
  }
  if (input.channel === "instagram") {
    if (fmt === "story") return input.kind === "video" ? byId("instagram-story-video") : byId("instagram-story-image");
    if (input.kind === "video") return byId("instagram-reel");
    return byId("instagram-feed");
  }
  if (input.channel === "tiktok") return input.kind === "video" ? byId("tiktok-video") : null;
  if (input.channel === "facebook") return input.kind === "image" ? byId("facebook-feed") : null;
  return null;
}
function safeBox(preset, width, height) {
  const z = preset.safeZone;
  const x = Math.round(width * z.left);
  const y = Math.round(height * z.top);
  return { x, y, w: Math.round(width * (1 - z.left - z.right)), h: Math.round(height * (1 - z.top - z.bottom)) };
}
var ASPECT_TOLERANCE = 0.02;
function within(inner, outer) {
  return inner.x >= outer.x && inner.y >= outer.y && inner.x + inner.w <= outer.x + outer.w && inner.y + inner.h <= outer.y + outer.h;
}
function mb(n) {
  return n >= MB ? `${Math.round(n / MB * 10) / 10} MB` : `${Math.round(n / 1024)} KB`;
}
function validateCreative(input) {
  var _a2, _b, _c;
  const { media, stage } = input;
  const preset = creativePresetFor(__spreadProps(__spreadValues({}, input), { kind: media.kind }));
  const errors = [];
  const warnings = [];
  const unchecked = [];
  let fallback;
  if (!preset) {
    return { ok: true, preset: null, errors, warnings, unchecked: ["preset"] };
  }
  const presetIssue = (issue) => (stage === "approve" ? errors : warnings).push(issue);
  const strict = stage === "approve" && input.strict === true && preset.verified !== false;
  const aspectIssue = (issue) => (stage === "approve" && (strict || preset.rendererWired !== false) ? errors : warnings).push(issue);
  const cap = preset.caps;
  if (media.mime) {
    const mime = media.mime.toLowerCase().split(";")[0].trim();
    if (!preset.mimes.includes(mime)) {
      errors.push({ field: "mime", code: "type_not_allowed", message: `${preset.label} needs ${preset.mimes.join(", ")} (got ${mime}).` });
    } else if (stage === "approve" && media.newRender && preset.id === "instagram-feed" && mime !== "image/jpeg") {
      warnings.push({ field: "mime", code: "prefer_jpeg", message: "Instagram documents JPEG. PNG is accepted after transcode." });
    }
  } else unchecked.push("mime");
  if (typeof media.bytes === "number") {
    if (cap.maxBytes && media.bytes > cap.maxBytes) {
      if (preset.id === "youtube-thumbnail") {
        warnings.push({ field: "bytes", code: "recompress_on_upload", message: `${preset.label} is ${mb(media.bytes)}. It is recompressed under ${mb(cap.maxBytes)} at upload.` });
      } else {
        errors.push({ field: "bytes", code: "too_large", message: `${preset.label} is ${mb(media.bytes)}. The limit is ${mb(cap.maxBytes)}.` });
      }
    }
    if (cap.minBytes && media.bytes < cap.minBytes) {
      errors.push({ field: "bytes", code: "too_small", message: `${preset.label} is ${mb(media.bytes)}. The minimum is ${mb(cap.minBytes)}.` });
    }
    if (preset.id === "facebook-feed" && media.mime === "image/png" && media.bytes > MB) {
      warnings.push({ field: "bytes", code: "png_over_1mb", message: "Meta recommends PNG under 1 MB or it may look pixelated." });
    }
  } else unchecked.push("bytes");
  if (typeof media.width === "number" && typeof media.height === "number" && media.width > 0 && media.height > 0) {
    const { width: w, height: h } = media;
    if (cap.minWidth && w < cap.minWidth) errors.push({ field: "width", code: "below_min", message: `${preset.label} is ${w}px wide. The minimum is ${cap.minWidth}px.` });
    if (cap.minHeight && h < cap.minHeight) errors.push({ field: "height", code: "below_min", message: `${preset.label} is ${h}px tall. The minimum is ${cap.minHeight}px.` });
    if (cap.maxWidth && w > cap.maxWidth) errors.push({ field: "width", code: "above_max", message: `${preset.label} is ${w}px wide. The maximum is ${cap.maxWidth}px.` });
    if (cap.maxSide && Math.max(w, h) > cap.maxSide) errors.push({ field: "width", code: "above_max", message: `${preset.label} is ${w}x${h}. The maximum side is ${cap.maxSide}px.` });
    const exact = w === preset.width && h === preset.height;
    const alt = (preset.accept || []).find((a) => a.width === w && a.height === h);
    if (alt) fallback = alt.note;
    if (!exact && !alt) {
      const want = preset.width / preset.height;
      const got = w / h;
      if (Math.abs(got - want) / want > ASPECT_TOLERANCE) {
        aspectIssue({ field: "aspect", code: "wrong_aspect", message: `${preset.label} needs ${preset.aspect} (${preset.width}x${preset.height}). This is ${w}x${h}.` });
      } else {
        if (strict) {
          errors.push({
            field: "width",
            code: "not_exact_size",
            message: `${preset.label} must be exactly ${preset.width}x${preset.height}. This is ${w}x${h}. Use Conform in Write or upload it again so Staff conforms it.`
          });
        } else {
          warnings.push({ field: "width", code: "wrong_size", message: `${preset.label} renders at ${preset.width}x${preset.height}. This is ${w}x${h}.` });
        }
      }
    }
  } else unchecked.push("pixels");
  if (media.kind === "video") {
    if (typeof media.durationSec === "number") {
      const d2 = media.durationSec;
      if (cap.maxDurationSec && d2 > cap.maxDurationSec) errors.push({ field: "duration", code: "above_platform_cap", message: `${preset.label} is ${d2.toFixed(1)}s. The platform limit is ${cap.maxDurationSec}s.` });
      if (cap.minDurationSec && d2 < cap.minDurationSec) errors.push({ field: "duration", code: "below_platform_min", message: `${preset.label} is ${d2.toFixed(1)}s. The platform minimum is ${cap.minDurationSec}s.` });
      if (preset.house && (d2 < preset.house.minDurationSec || d2 > preset.house.maxDurationSec)) {
        presetIssue({ field: "duration", code: "outside_house_band", message: `${preset.label} is ${d2.toFixed(1)}s. The house band is ${preset.house.minDurationSec} to ${preset.house.maxDurationSec}s.` });
      }
    } else unchecked.push("duration");
    if (typeof media.fps === "number") {
      if (cap.minFps && media.fps < cap.minFps || cap.maxFps && media.fps > cap.maxFps) {
        errors.push({ field: "fps", code: "fps_out_of_range", message: `${preset.label} is ${media.fps} fps. Allowed is ${(_a2 = cap.minFps) != null ? _a2 : 1} to ${(_b = cap.maxFps) != null ? _b : 120} fps.` });
      }
    }
    if (media.burnedCaptions === true) presetIssue({ field: "captions", code: "burned_captions", message: "Burned-in captions are not allowed. Re-render without captions." });
    if (media.newRender && media.hasEndCard === false) presetIssue({ field: "end_card", code: "missing_end_card", message: "A new render needs the brand end card in the last 2 to 3 seconds." });
    if (media.newRender && media.hasEndCard === void 0) unchecked.push("end_card");
  }
  if (((_c = media.overlays) == null ? void 0 : _c.length) && typeof media.width === "number" && typeof media.height === "number") {
    const box = safeBox(preset, media.width, media.height);
    for (const o of media.overlays) {
      if (o.kind === "logo" && media.historical) continue;
      if (!within(o, box)) {
        presetIssue({
          field: "safe_zone",
          code: `${o.kind}_outside_safe_box`,
          message: `The ${o.kind.replace("_", " ")} sits outside the safe area for ${preset.label} (${preset.safeZone.note}).`
        });
      }
    }
  }
  return { ok: errors.length === 0, preset, errors, warnings, fallback, unchecked };
}
async function probeRemoteMedia(url, kind, fetchImpl = fetch) {
  try {
    const signal = AbortSignal.timeout(5e3);
    if (kind === "video") {
      const res2 = await fetchImpl(url, { method: "HEAD", signal });
      if (!res2.ok) return {};
      const len2 = Number(res2.headers.get("content-length") || 0);
      return { mime: res2.headers.get("content-type") || void 0, bytes: len2 > 0 ? len2 : void 0 };
    }
    const res = await fetchImpl(url, { headers: { range: "bytes=0-65535" }, signal });
    if (!res.ok && res.status !== 206) return {};
    const buf = new Uint8Array(await res.arrayBuffer());
    const size = imageSizeFromBytes(buf);
    const range = res.headers.get("content-range") || "";
    const total = Number(range.split("/")[1] || 0);
    const len = res.status === 206 ? total : Number(res.headers.get("content-length") || buf.length);
    return {
      mime: (size == null ? void 0 : size.mime) || res.headers.get("content-type") || void 0,
      bytes: len > 0 ? len : void 0,
      width: size == null ? void 0 : size.width,
      height: size == null ? void 0 : size.height
    };
  } catch (e) {
    return {};
  }
}
var ASPECT_SIZES = {
  "9:16": { width: 1080, height: 1920 },
  "16:9": { width: 1920, height: 1080 },
  "1:1": { width: 1080, height: 1080 },
  "4:5": { width: 1080, height: 1350 }
};
async function approveCreativeProblems(row, fetchImpl = fetch, opts = {}) {
  const errors = [];
  const warnings = [];
  const strict = opts.strict === true;
  const channel = String(row.channel);
  const format = String(row.format || (row.videoUrl ? channel === "youtube" ? "video" : "short" : "feed"));
  const meta = row.aiMeta || {};
  const push = (c) => {
    errors.push(...c.errors);
    warnings.push(...c.warnings);
  };
  if (row.videoUrl && /^https:\/\//i.test(row.videoUrl)) {
    const probed = await probeRemoteMedia(row.videoUrl, "video", fetchImpl);
    const aspect = typeof meta.videoAspectRatio === "string" ? meta.videoAspectRatio : "";
    const storedW = Number(meta.videoWidth || 0);
    const storedH = Number(meta.videoHeight || 0);
    const dims = storedW > 0 && storedH > 0 ? { width: storedW, height: storedH } : probed.width && probed.height ? { width: probed.width, height: probed.height } : ASPECT_SIZES[aspect];
    const durationMs = Number(meta.videoDurationMs || 0);
    const fmt = channel === "youtube" && aspect === "16:9" ? "video" : format;
    push(
      validateCreative({
        channel,
        format: fmt,
        stage: "approve",
        strict,
        media: __spreadProps(__spreadValues(__spreadValues({
          kind: "video"
        }, probed), dims || {}), {
          durationSec: durationMs > 0 ? durationMs / 1e3 : void 0,
          // Our renderer never burns captions (renderSocialVideo passes empty captions).
          burnedCaptions: typeof meta.videoCaptionsBurned === "boolean" ? meta.videoCaptionsBurned : void 0,
          hasEndCard: typeof meta.videoEndCard === "boolean" ? meta.videoEndCard : void 0,
          newRender: meta.videoEndCard !== void 0
        })
      })
    );
  }
  for (const url of (row.imageUrls || []).slice(0, 10)) {
    if (!/^https:\/\//i.test(url)) continue;
    if (row.videoUrl) break;
    const probed = await probeRemoteMedia(url, "image", fetchImpl);
    push(validateCreative({ channel, format, linkUrl: row.linkUrl, stage: "approve", strict, media: __spreadValues({ kind: "image", url }, probed) }));
  }
  if (row.thumbnailUrl && channel === "youtube" && format === "video" && /^https:\/\//i.test(row.thumbnailUrl)) {
    const probed = await probeRemoteMedia(row.thumbnailUrl, "image", fetchImpl);
    push(validateCreative({ channel, format, thumbnail: true, stage: "approve", strict, media: __spreadValues({ kind: "image" }, probed) }));
  }
  return { errors, warnings };
}

// src/geo-hashtags.ts
var TAG_RE = /^#[\p{L}\p{N}_]+$/u;
function normalizeHashtag(raw) {
  const cleaned = String(raw || "").trim().replace(/^#+/, "").replace(/[\s-]+/g, "").replace(/[^\p{L}\p{N}_]/gu, "");
  if (!cleaned) return null;
  const tag = `#${cleaned}`;
  return TAG_RE.test(tag) ? tag : null;
}
var LOCATION_STEMS = [
  "calgary",
  "ashburn",
  "virginia",
  "northernvirginia",
  "nova",
  "alberta",
  "toronto",
  "ottawa",
  "vancouver",
  "montreal",
  "edmonton",
  "texas",
  "florida",
  "california",
  "newyork",
  "nyc",
  "maryland",
  "washington",
  "district"
];
function geoHashtagPolicyForBrand(brandName) {
  const brand = brandName.toLowerCase();
  if (brand.includes("junk") || brand.includes("cfjc") || brand.includes("cash for") || brand.includes("flooring") || brand.includes("fcw")) {
    return { mode: "calgary", allowedStems: ["calgary"] };
  }
  if (brand.includes("pavilion") || brand.includes("business rocket") || brand.includes("businessrocket") || brand.includes("auraflux") || brand === "br" || brand.includes("aura flux")) {
    return { mode: "none", allowedStems: [] };
  }
  return { mode: "open", allowedStems: [] };
}
function isLocationHashtag(tag) {
  const original = String(tag || "").replace(/^#/, "");
  const raw = original.toLowerCase();
  if (!raw) return false;
  if (LOCATION_STEMS.some((stem) => raw.includes(stem))) return true;
  if (original.length >= 5 && /[A-Za-z]{3,}(VA|AB|ON|BC|TX|FL|CA|NY|MD|DC|NC|SC|GA|IL|OH|PA|NJ|WA|OR|AZ|CO|NV)$/.test(original)) {
    return true;
  }
  return false;
}
function serviceAreaStems(serviceArea) {
  const words = String(serviceArea || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length >= 3);
  const joined = words.join("");
  return [...words, ...joined ? [joined] : []];
}
function applyGeoHashtagPolicy(tags, opts) {
  const net = (opts.network || "").toLowerCase();
  if (net.includes("google")) return [];
  const policy = geoHashtagPolicyForBrand(opts.brandName);
  const localOk = Boolean(opts.local) && Boolean(String(opts.serviceArea || "").trim());
  const localStems = localOk ? serviceAreaStems(opts.serviceArea) : [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of tags) {
    const tag = normalizeHashtag(raw);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    if (isLocationHashtag(tag)) {
      if (policy.mode === "open") {
      } else if (policy.mode === "calgary") {
        const body = tag.replace(/^#/, "").toLowerCase();
        if (!policy.allowedStems.some((stem) => body.includes(stem))) continue;
      } else if (policy.mode === "none") {
        if (!localOk) continue;
        const body = tag.replace(/^#/, "").toLowerCase();
        if (!localStems.some((stem) => body.includes(stem))) continue;
      }
    }
    seen.add(key);
    out.push(tag);
  }
  return out;
}
function applyGeoHashtagsToCaption(text2, opts) {
  if (isGbpChannel(opts.network)) return { text: stripGbpHashtags(String(text2 || ""), "google_business"), hashtags: [] };
  const sourceTags = opts.hashtags && opts.hashtags.length ? opts.hashtags : Array.from(String(text2 || "").match(/#[\p{L}\p{N}_]+/gu) || []);
  const hashtags = applyGeoHashtagPolicy(sourceTags, opts);
  const keep = new Set(hashtags.map((t) => t.toLowerCase()));
  let next = String(text2 || "").replace(/#[\p{L}\p{N}_]+/gu, (tag) => keep.has(tag.toLowerCase()) ? tag : "");
  next = next.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
  if (hashtags.length && !/#[\p{L}\p{N}_]/u.test(next)) {
    next = `${next}

${hashtags.join(" ")}`.trim();
  }
  return { text: next, hashtags };
}
function isGbpChannel(channel) {
  return String(channel || "").toLowerCase().includes("google");
}
var URL_TOKEN = /\bhttps?:\/\/[^\s<>"]+|\bwww\.[^\s<>"]+/giu;
function outsideUrls(text2, fn) {
  var _a2;
  let out = "";
  let at = 0;
  for (const m of text2.matchAll(URL_TOKEN)) {
    out += fn(text2.slice(at, m.index)) + m[0];
    at = ((_a2 = m.index) != null ? _a2 : 0) + m[0].length;
  }
  return out + fn(text2.slice(at));
}
var GBP_HASHTAG = new RegExp("(?<![\\p{L}\\p{N}_&])[#\uFF03](?=[\\p{L}\\p{N}_]*\\p{L})[\\p{L}\\p{N}_]+", "gu");
function stripGbpHashtags(text2, channel) {
  const src = String(text2 != null ? text2 : "");
  if (!isGbpChannel(channel)) return src;
  return outsideUrls(src, (part) => part.replace(GBP_HASHTAG, "")).replace(/\(\s*\)/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
}
function gbpHashtagsLeft(text2) {
  const found = [];
  outsideUrls(String(text2 != null ? text2 : ""), (part) => {
    for (const m of part.matchAll(new RegExp("[#\uFF03][\\p{L}\\p{N}_]*\\p{L}[\\p{L}\\p{N}_]*", "gu"))) found.push(m[0]);
    return part;
  });
  return found;
}
function gbpSendText(text2) {
  const next = stripGbpHashtags(text2, "google_business");
  const tags = gbpHashtagsLeft(next);
  return tags.length ? { ok: false, text: next, tags } : { ok: true, text: next };
}
function gbpHashtagMessage(tags) {
  return `Google Business Profile posts cannot carry hashtags. Remove ${tags.join(" ")} from the caption.`;
}
function brandNameForGeoPolicy(workspaceOrBrand) {
  const id = workspaceOrBrand.toLowerCase();
  if (id === "pavilion" || id.includes("pavilion")) return "Pavilion";
  if (id === "auraflux" || id.includes("auraflux") || id.includes("aura flux")) return "AuraFlux";
  if (id === "br" || id === "businessrocket" || id.includes("business rocket")) return "Business Rocket";
  if (id.includes("flooring") || id === "fcw") return "Flooring Clearance Warehouse";
  if (id.includes("junk") || id === "cfjc" || id.includes("cashforjunk") || id.includes("cash for")) {
    return "Cash for Junk Cars Calgary";
  }
  return workspaceOrBrand;
}

// src/policy.ts
var SOCIAL_CHANNEL_RULES = {
  facebook: {
    label: "Facebook",
    provider: "meta",
    formats: ["feed", "carousel"],
    captionMax: 63206,
    maxImages: 10,
    media: "none",
    supportsPrivate: true,
    canDelete: true,
    available: true
  },
  instagram: {
    label: "Instagram",
    provider: "meta",
    formats: ["feed", "carousel", "story", "reel"],
    captionMax: 2200,
    maxImages: 10,
    media: "image_or_video",
    supportsPrivate: false,
    canDelete: false,
    available: true
  },
  youtube: {
    label: "YouTube",
    provider: "youtube",
    formats: ["video", "short"],
    captionMax: 5e3,
    titleMax: 100,
    maxImages: 0,
    media: "video",
    supportsPrivate: true,
    canDelete: true,
    available: true
  },
  tiktok: {
    label: "TikTok",
    provider: "tiktok",
    formats: ["video"],
    captionMax: 2200,
    maxImages: 0,
    media: "video",
    supportsPrivate: true,
    canDelete: false,
    available: true
  },
  google_business: {
    label: "Google Business Profile",
    provider: "google_business",
    formats: ["feed"],
    captionMax: 1500,
    maxImages: 1,
    media: "none",
    supportsPrivate: false,
    canDelete: true,
    available: true
  },
  linkedin: {
    label: "LinkedIn",
    provider: "linkedin",
    formats: ["feed"],
    captionMax: 3e3,
    maxImages: 1,
    media: "none",
    supportsPrivate: false,
    canDelete: true,
    available: true
  }
};
function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch (e) {
    return false;
  }
}
var YOUTUBE_TITLE_MAX = 70;
function youtubeTitle(post) {
  return (post.title || "").replace(/[<>]/g, "").trim().slice(0, SOCIAL_CHANNEL_RULES.youtube.titleMax);
}
var PAIN_TITLE = /^(stop|tired of|are you|discover|demonstrate|showcase|educate|transform|see how|show how|difficulty|lack of|struggling|fragmented)\b/i;
var YOUTUBE_INTERNAL_PAGE_NAMES = [
  "school client staff",
  "client staff home",
  "client staff",
  "family member hub",
  "member hub",
  "customer video home",
  "create video job",
  "peaks discovery",
  "staff workspace",
  "client member portal",
  "customer marketing website",
  "pto membership roster",
  // Staff home section labels (multi-word; safe for substring match)
  "day to day",
  "staff home",
  "programs & events",
  "comms & marketing",
  "the store"
];
var YOUTUBE_STAFF_NAV_SECTION_LABELS = [
  "day to day",
  "families",
  "programs",
  "programs & events",
  "money",
  "the store",
  "comms & marketing",
  "website",
  "site",
  "help",
  "staff home"
];
function findYoutubeInternalPageName(text2) {
  const lower2 = String(text2 || "").toLowerCase();
  const direct = YOUTUBE_INTERNAL_PAGE_NAMES.find((name) => lower2.includes(name));
  if (direct) return direct;
  const hits = [];
  for (const label of YOUTUBE_STAFF_NAV_SECTION_LABELS) {
    if (label.includes(" ")) {
      if (lower2.includes(label)) hits.push(label);
    } else if (new RegExp(`\\b${label}\\b`, "i").test(text2)) {
      hits.push(label);
    }
  }
  const unique = [...new Set(hits)];
  const multi = unique.filter((h) => h.includes(" "));
  const short = unique.filter((h) => !h.includes(" "));
  if (multi.length >= 1 && short.length >= 2) return unique.slice(0, 3).join(", ");
  if (short.length >= 4) return unique.slice(0, 3).join(", ");
  return null;
}
function normTitle(value) {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}
function sameBrief(title, brief) {
  const a = normTitle(title).replace(/[.?!]+$/g, "");
  const b = normTitle(brief).replace(/[.?!]+$/g, "");
  if (!a || !b) return false;
  if (a === b) return true;
  return a.length >= 24 && (b.startsWith(a) || a.startsWith(b));
}
function youtubeTitleBlocked(title, context) {
  const text2 = title.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
  if (!text2) return null;
  if (text2.length > YOUTUBE_TITLE_MAX) return "YouTube title is over 70 characters.";
  if (/[.?!]$/.test(text2) || PAIN_TITLE.test(text2)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.topic) && sameBrief(text2, context.topic)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.brief) && sameBrief(text2, context.brief)) return "YouTube title repeats the topic brief.";
  if (findYoutubeInternalPageName(text2)) {
    return "YouTube title uses an internal page name.";
  }
  const key = normTitle(text2);
  if (((context == null ? void 0 : context.queuedTitles) || []).some((other) => normTitle(other) === key)) {
    return "YouTube title duplicates another queued video.";
  }
  return null;
}
function youtubeSeoFromAiMeta(aiMeta) {
  if (!aiMeta || typeof aiMeta !== "object") return {};
  const draft = aiMeta.post && typeof aiMeta.post === "object" ? aiMeta.post : null;
  const tags = Array.isArray(draft == null ? void 0 : draft.hashtags) ? draft.hashtags.map((tag) => String(tag)) : [];
  const cover = typeof aiMeta.coverUrl === "string" ? aiMeta.coverUrl.trim() : "";
  const categoryId = typeof aiMeta.youtubeCategoryId === "string" ? aiMeta.youtubeCategoryId.trim() : "";
  return __spreadValues(__spreadValues(__spreadValues({}, tags.length ? { tags } : {}), categoryId ? { categoryId } : {}), cover.startsWith("https://") ? { thumbnailUrl: cover } : {});
}
function validateSocialPost(post) {
  var _a2, _b;
  const rule = SOCIAL_CHANNEL_RULES[post.channel];
  if (!rule) return [`Unknown channel ${String(post.channel)}.`];
  const problems = [];
  const images = (_a2 = post.imageUrls) != null ? _a2 : [];
  const video = ((_b = post.videoUrl) == null ? void 0 : _b.trim()) || "";
  if (!rule.available) problems.push(`${rule.label} publishing is not available yet.`);
  if (!rule.formats.includes(post.format)) {
    problems.push(`${rule.label} does not support ${post.format} posts. Use ${rule.formats.join(", ")}.`);
  }
  if (post.caption.length > rule.captionMax) {
    problems.push(`${rule.label} captions are limited to ${rule.captionMax} characters.`);
  }
  const coverBesideVideo = rule.media === "video" && Boolean(video);
  if (!coverBesideVideo && images.length > rule.maxImages) {
    problems.push(
      rule.maxImages === 0 ? `${rule.label} posts take a video, not images.` : `${rule.label} takes at most ${rule.maxImages} image${rule.maxImages === 1 ? "" : "s"}.`
    );
  }
  for (const url of [...images, ...video ? [video] : [], ...post.linkUrl ? [post.linkUrl] : []]) {
    if (!isHttpsUrl(url)) problems.push(`${url} is not a public https URL.`);
  }
  if (rule.media === "video" && !video) problems.push(`${rule.label} needs a video.`);
  if (rule.media === "image_or_video" && !video && images.length === 0) {
    problems.push(`${rule.label} needs an image or a video.`);
  }
  if (post.format === "carousel" && images.length < 2) problems.push("A carousel needs at least 2 images.");
  if (post.format === "reel" && !video) problems.push("A reel needs a video.");
  if (post.format === "story" && images.length + (video ? 1 : 0) !== 1) {
    problems.push("A story takes exactly one image or one video.");
  }
  if (post.channel === "instagram" && video && post.format !== "reel" && post.format !== "story") {
    problems.push("Instagram videos post as a reel or a story.");
  }
  if (post.channel === "youtube" && !youtubeTitle(post)) problems.push("YouTube needs a title.");
  if (post.channel === "youtube" && post.title) {
    const reason = youtubeTitleBlocked(post.title, {
      topic: post.topic,
      brief: post.brief,
      queuedTitles: post.queuedTitles
    });
    if (reason) problems.push(reason);
  }
  if (post.channel === "youtube" && !post.caption.trim()) problems.push("YouTube needs a description.");
  if (post.channel === "youtube" && post.format !== "short" && post.format !== "reel" && !post.thumbnailUrl) {
    problems.push("YouTube needs a thumbnail.");
  }
  if (post.channel === "youtube" && post.thumbnailUrl && !isHttpsUrl(post.thumbnailUrl)) {
    problems.push("YouTube thumbnail must be a public https URL.");
  }
  if (post.channel === "google_business" && !post.caption.trim()) {
    problems.push("Google Business Profile posts need text.");
  }
  if (post.channel === "facebook" && !post.caption.trim() && images.length === 0 && !post.linkUrl) {
    problems.push("Facebook posts need text, a link, or an image.");
  }
  if (post.channel === "linkedin" && !post.caption.trim()) problems.push("LinkedIn posts need text.");
  if (post.visibility === "private" && !rule.supportsPrivate) {
    problems.push(`${rule.label} has no private posts. Publish publicly and delete it afterwards.`);
  }
  return problems;
}
var UNPUBLISHED_SOCIAL_WORKSPACES = ["riverside", "northline"];
function withSocialUtm(url, opts) {
  let u;
  try {
    u = new URL(url);
  } catch (e) {
    return url;
  }
  u.searchParams.set("utm_source", opts.channel);
  u.searchParams.set("utm_medium", "social");
  u.searchParams.set("utm_campaign", opts.campaign);
  if (opts.content) u.searchParams.set("utm_content", opts.content);
  return u.toString();
}

// ../contracts/dist/chunk-ORMEWXMH.js
var __defProp2 = Object.defineProperty;
var __defProps2 = Object.defineProperties;
var __getOwnPropDescs2 = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols2 = Object.getOwnPropertySymbols;
var __hasOwnProp2 = Object.prototype.hasOwnProperty;
var __propIsEnum2 = Object.prototype.propertyIsEnumerable;
var __defNormalProp2 = (obj2, key, value) => key in obj2 ? __defProp2(obj2, key, { enumerable: true, configurable: true, writable: true, value }) : obj2[key] = value;
var __spreadValues2 = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp2.call(b, prop))
      __defNormalProp2(a, prop, b[prop]);
  if (__getOwnPropSymbols2)
    for (var prop of __getOwnPropSymbols2(b)) {
      if (__propIsEnum2.call(b, prop))
        __defNormalProp2(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps2 = (a, b) => __defProps2(a, __getOwnPropDescs2(b));

// ../contracts/dist/index.js
var PROGRAM_MODULE_CONTRACT_VERSION = "programs.v1";
var PROGRAM_MODULE_CAPABILITY = {
  catalog: "programs.catalog",
  rollingEnrollment: "programs.rolling_enrollment",
  expressCheckout: "programs.express_checkout",
  roster: "programs.roster"
};
var PROGRAM_MODULE_CONTRACTS = {
  "site.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [
      PROGRAM_MODULE_CAPABILITY.catalog,
      PROGRAM_MODULE_CAPABILITY.rollingEnrollment
    ]
  },
  "portal.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [PROGRAM_MODULE_CAPABILITY.expressCheckout]
  },
  "staff.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [PROGRAM_MODULE_CAPABILITY.roster]
  }
};
var MODULE_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MODULE_GROUPS = [
  "website",
  "portal",
  "staff",
  "commerce",
  "comms",
  "finance",
  "connect",
  "platform"
];
var PRODUCT_MODULE_IDS = [
  "site.home",
  "site.marketing_pages",
  "site.programs",
  "site.events",
  "site.fundraising",
  "site.retail",
  "site.membership_public",
  "site.signups",
  "site.surveys",
  "site.donate",
  "site.p2p",
  "site.custom_pages",
  "site.blog",
  "portal.family",
  "portal.membership",
  "portal.messages",
  "portal.community",
  "portal.raise",
  "portal.store_card",
  "portal.programs",
  "staff.membership",
  "staff.members",
  "staff.messages",
  "staff.community",
  "staff.events",
  "staff.signups",
  "staff.programs",
  "staff.cms",
  "staff.pages",
  "staff.brand",
  "staff.blog",
  "staff.comms",
  "staff.newsletter",
  "staff.retail",
  "staff.discounts",
  "staff.pos",
  "staff.finance",
  "staff.budget",
  "staff.expenses",
  "staff.timesheets",
  "staff.tax",
  "staff.check_in",
  "staff.directory_print",
  "staff.sms",
  "staff.help",
  "connect.legacyCms",
  "connect.square",
  "connect.square_ach",
  "connect.plaid",
  "connect.gmail",
  "connect.twilio",
  "platform.trial",
  "platform.fleet",
  "rcg.pool",
  "rcg.email_outbound",
  "rcg.roles",
  "rcg.community",
  "rcg.social_extras",
  "br.scheduling",
  "br.invoices",
  "br.crm_pipeline",
  "br.client_portal",
  "af.overview",
  "af.customers",
  "af.users",
  "af.support",
  "af.sms",
  "af.phone",
  "af.chat",
  "af.crm",
  "af.permissions",
  "af.site",
  "af.content",
  "af.jobs",
  "af.review",
  "af.generate",
  "af.canva"
];
var ALL = ["pavilion", "businessrocket", "auraflux"];
var PAVILION = ["pavilion"];
var PAVILION_BR = ["pavilion", "businessrocket"];
var BR = ["businessrocket"];
var AF = ["auraflux"];
var RCG = ["rcg"];
var MODULE_DEFINITIONS = [
  ["site.home", "Public home", "website", PAVILION_BR, "Visitor home and primary landing"],
  ["site.marketing_pages", "Marketing pages", "website", PAVILION_BR, "About, team, contact, legal"],
  ["site.programs", "Programs catalog", "website", PAVILION, "Enrichment and class catalog", ["website", "staff"], void 0, PROGRAM_MODULE_CONTRACTS["site.programs"]],
  ["site.events", "Events", "website", PAVILION_BR, "Public events and staff Events", ["website", "staff"]],
  ["site.fundraising", "Fundraising page", "website", PAVILION, "Public fundraising goals and sponsorships", ["website", "staff"]],
  ["site.retail", "Online store", "commerce", PAVILION, "Catalog, cart, and checkout", ["website", "staff"], ["connect.square"]],
  ["site.membership_public", "Public plans / join", "website", PAVILION_BR, "Public plans and add-ons checkout entry"],
  ["site.signups", "Public sign-up sheets", "website", PAVILION_BR, "Participant sign-up pages", ["website"], ["staff.signups"]],
  ["site.surveys", "Public surveys", "website", PAVILION_BR, "Survey forms and results", ["website", "staff"]],
  ["site.donate", "Donate", "commerce", PAVILION, "Flexible donation checkout", ["website", "portal"], ["connect.square"]],
  ["site.p2p", "Peer-to-peer fundraising", "commerce", PAVILION, "Campaign and personal share pages", ["website", "portal", "staff"], ["site.donate"]],
  ["site.custom_pages", "Custom pages builder", "website", PAVILION_BR, "Section canvas custom pages", ["website", "staff"], ["staff.pages"]],
  ["site.blog", "Public blog", "website", PAVILION_BR, "Public blog index and posts", ["website", "staff"]],
  ["portal.family", "Member portal hub", "portal", PAVILION_BR, "Signed-in home for members"],
  ["portal.membership", "Portal plans & add-ons", "portal", PAVILION_BR, "Plans, add-ons, tiers, and renewals", ["portal", "staff"], ["portal.family"]],
  ["portal.messages", "Portal inbox", "portal", PAVILION_BR, "Member inbox messages", ["portal", "staff"], ["portal.family"]],
  ["portal.community", "Community feed", "portal", PAVILION_BR, "Group activity feed", ["portal", "staff"], ["portal.family"]],
  ["portal.raise", "Portal raise / share links", "portal", PAVILION, "Family peer-to-peer share links", ["portal"], ["site.p2p", "portal.family"]],
  ["portal.store_card", "Store card / prepaid", "portal", PAVILION, "Digital store card load and spend", ["portal"], ["connect.square", "portal.family"]],
  ["portal.programs", "Portal program enroll", "portal", PAVILION, "Enroll and schedule from family login", ["portal"], ["site.programs", "portal.family"], PROGRAM_MODULE_CONTRACTS["portal.programs"]],
  ["staff.membership", "Staff plans & add-ons", "staff", PAVILION_BR, "Manage plans, add-ons, and invites"],
  ["staff.members", "Staff members lookup", "staff", PAVILION_BR, "Account search and act-as"],
  ["staff.messages", "Staff messages", "staff", PAVILION_BR, "Send portal inbox notes"],
  ["staff.community", "Staff community moderate", "staff", PAVILION_BR, "Pin and hide community posts", ["staff"], ["portal.community"]],
  ["staff.events", "Staff events", "staff", PAVILION_BR, "Create and manage events"],
  ["staff.signups", "Staff sign-up sheets", "staff", PAVILION_BR, "Shift and slot sheets"],
  ["staff.programs", "Staff programs", "staff", PAVILION, "Class roster, attendance, and curriculum", ["staff"], void 0, PROGRAM_MODULE_CONTRACTS["staff.programs"]],
  ["staff.cms", "Staff CMS / site settings", "staff", PAVILION_BR, "Page copy, navigation, and site settings", ["staff", "website"]],
  ["staff.pages", "Staff page sections", "staff", PAVILION_BR, "Live section canvas and page list"],
  ["staff.brand", "Staff brand", "staff", ALL, "Logo, colors, and fonts"],
  ["staff.blog", "Staff blog editor", "staff", PAVILION_BR, "Create and publish public posts", ["staff", "website"], ["site.blog"]],
  ["staff.comms", "Staff comms calendar", "comms", PAVILION_BR, "Communications calendar and campaigns"],
  ["staff.newsletter", "Nurture sequences", "comms", PAVILION_BR, "Opt-in welcome and follow-up emails", ["staff"], ["connect.gmail"]],
  ["staff.retail", "Staff retail", "commerce", PAVILION, "Stock, pickups, and retail operations", ["staff"], ["site.retail"]],
  ["staff.discounts", "Discount codes", "commerce", PAVILION_BR, "Named percentage discount codes"],
  ["staff.pos", "In-person POS", "commerce", PAVILION_BR, "Terminal and in-person sales", ["staff"], ["connect.square"]],
  ["staff.finance", "Staff payments", "finance", PAVILION_BR, "Payment list and refunds"],
  ["staff.budget", "Budget", "finance", PAVILION_BR, "Budget lines and bank sync", ["staff"], ["connect.plaid"]],
  ["staff.expenses", "Expenses", "finance", PAVILION_BR, "Reimbursements and expense queue"],
  ["staff.timesheets", "Timesheets", "staff", PAVILION_BR, "Contractor and team hours"],
  ["staff.tax", "Tax form helpers", "finance", PAVILION_BR, "Contractor W-9 and filing worksheets"],
  ["staff.check_in", "Tablet check-in", "staff", PAVILION_BR, "Door or appointment check-in kiosk"],
  ["staff.directory_print", "Printable directory", "staff", PAVILION_BR, "Printable contact directory"],
  ["staff.sms", "Mass SMS", "comms", PAVILION_BR, "Mass text messaging", ["staff"], ["connect.twilio"]],
  ["staff.help", "Staff help", "staff", ALL, "In-app help and knowledge base"],
  ["connect.legacyCms", "legacy CMS connector", "connect", PAVILION, "legacy CMS and members connector"],
  ["connect.square", "Square payments", "connect", PAVILION_BR, "Card checkout and point of sale"],
  ["connect.square_ach", "Square ACH", "connect", PAVILION_BR, "Bank account payment option", ["connect"], ["connect.square"]],
  ["connect.plaid", "Plaid bank sync", "connect", PAVILION_BR, "Bank feed for books"],
  ["connect.gmail", "Gmail send", "connect", ALL, "Workspace Gmail outreach"],
  ["connect.twilio", "Twilio SMS", "connect", PAVILION_BR, "SMS carrier"],
  ["platform.trial", "Shared-stack trial tenancy", "platform", PAVILION, "Host-to-organization trial tenancy"],
  ["platform.fleet", "Platform fleet console", "platform", PAVILION, "Owner console for tenants and health"],
  ["br.scheduling", "Scheduling", "staff", BR, "Appointments and availability", ["website", "portal", "staff"]],
  ["br.invoices", "Invoices", "finance", BR, "Client invoices and pay links", ["portal", "staff"], ["connect.square"]],
  ["br.crm_pipeline", "CRM pipeline", "staff", BR, "Leads and deal stages"],
  ["br.client_portal", "Client portal (legacy light)", "portal", BR, "Legacy light portal for older clients"],
  ["af.overview", "Overview", "staff", AF, "Superadmin overview on app.auraflux.co"],
  ["af.customers", "Customers", "staff", AF, "Accounts in the superadmin. Not a paying-customer list"],
  ["af.users", "All users", "staff", AF, "Users in the superadmin. None are paying customers yet"],
  ["af.support", "Support inbox", "staff", AF, "Superadmin support inbox"],
  ["af.sms", "SMS inbox", "comms", AF, "Superadmin SMS inbox"],
  ["af.phone", "Phone", "comms", AF, "Superadmin phone"],
  ["af.chat", "Chat inbox", "comms", AF, "Superadmin chat inbox"],
  ["af.crm", "CRM", "staff", AF, "Superadmin CRM"],
  ["af.permissions", "Permissions", "staff", AF, "Superadmin permissions"],
  ["af.site", "Site editor", "staff", AF, "Company site editor. Not a customer website builder"],
  ["af.content", "App content", "staff", AF, "App content in the superadmin"],
  ["af.jobs", "All jobs", "staff", AF, "Operator job list"],
  ["af.review", "Review queue", "staff", AF, "Review queue"],
  ["af.generate", "Generate video", "staff", AF, "Video generation"],
  ["af.canva", "Canva images", "staff", AF, "Canva image generation"],
  // PLAT-577: RCG brand Staff desks (owners only). Modules live in @hskrg/rcg.
  ["rcg.pool", "Expert pool", "staff", RCG, "Referral expert pool, imports and verification", ["staff"]],
  ["rcg.email_outbound", "Referral email outbound", "comms", RCG, "Referral email drafts, warmup cap and sends", ["staff"], ["rcg.pool"]],
  ["rcg.roles", "Roles", "staff", RCG, "Open roles and who to refer for them", ["staff"]],
  ["rcg.community", "Community queue", "comms", RCG, "By-hand community posting queue (forums, groups)", ["staff"]],
  ["rcg.social_extras", "Social caps and kits", "staff", RCG, "Referral social caps and Fill kits", ["staff"]]
];
function defaultSurfaces(group) {
  if (group === "website") return ["website"];
  if (group === "portal") return ["portal"];
  if (group === "connect") return ["connect"];
  if (group === "platform") return ["platform"];
  return ["staff"];
}
var MODULE_CATALOG = MODULE_DEFINITIONS.map(
  ([id, label, group, products, summary, surfaces, requires, contract]) => __spreadValues2(__spreadValues2({
    id,
    label,
    group,
    products: [...products],
    summary,
    surfaces: surfaces ? [...surfaces] : defaultSurfaces(group)
  }, requires ? { requires: [...requires] } : {}), contract ? { contract } : {})
);
var MODULE_PRESET_PAVILION_DEMO = {
  id: "pavilion-demo",
  label: "Pavilion demo",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "The Pavilion demo. Not a trial, and not a separate customer set."
};
var CUSTOMER_EXCLUDED_MODULES = ["connect.legacyCms", "platform.fleet"];
var MODULE_PRESET_PAVILION_CUSTOMER = {
  id: "pavilion-customer",
  label: "Pavilion customer",
  product: "pavilion",
  modules: MODULE_PRESET_PAVILION_DEMO.modules.filter(
    (id) => !CUSTOMER_EXCLUDED_MODULES.includes(id)
  ),
  notes: "New Pavilion customer. Everything in the demo except legacy CMS and the owner fleet console."
};
var MODULE_PRESET_DEDICATED_SCHOOL = {
  id: "dedicated-school",
  label: "Dedicated school",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Dedicated hosting for one school customer."
};
var MODULE_PRESET_BR_STARTER = {
  id: "br-starter",
  label: "Business Rocket starter",
  product: "businessrocket",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("businessrocket") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Starter features for a Business Rocket client. Not a trial."
};
var MODULE_PRESET_AF_STARTER = {
  id: "af-starter",
  label: "AuraFlux portal",
  product: "auraflux",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("auraflux") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Video production in the member portal. Not a website builder. Not a trial."
};
var MODULE_PRESET_FLIPPA_LEAD_SITE = {
  id: "flippa-lead-site",
  label: "Flippa: Local Lead Site",
  product: "businessrocket",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.custom_pages",
    "site.blog",
    "site.surveys",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.blog",
    "staff.help",
    "staff.members",
    "connect.gmail"
  ],
  notes: "App A1. Visitor site only. No member portal, trades, or school modules. Live deploy on a fresh domain."
};
var MODULE_PRESET_FLIPPA_TRADES_OS = {
  id: "flippa-trades-os",
  label: "Flippa: Field Service OS",
  product: "businessrocket",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.custom_pages",
    "site.surveys",
    "br.client_portal",
    "br.scheduling",
    "br.invoices",
    "br.crm_pipeline",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.members",
    "staff.finance",
    "staff.sms",
    "staff.check_in",
    "staff.help",
    "connect.square",
    "connect.gmail",
    "connect.twilio"
  ],
  notes: "App A2 (first Flippa listing). Site + client portal + Staff trades. No school family portal, programs, or P2P."
};
var MODULE_PRESET_FLIPPA_MEMBERSHIP = {
  id: "flippa-membership",
  label: "Flippa: Membership Portal",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.membership_public",
    "site.custom_pages",
    "portal.family",
    "portal.membership",
    "portal.messages",
    "staff.membership",
    "staff.members",
    "staff.messages",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A3. Membership site + family portal + Staff members. Club / association OS."
};
var MODULE_PRESET_FLIPPA_PROGRAMS = {
  id: "flippa-programs",
  label: "Flippa: Programs & Enrichment",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.programs",
    "site.custom_pages",
    "portal.family",
    "portal.programs",
    "staff.programs",
    "staff.timesheets",
    "staff.members",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A4. Programs catalog + portal enroll + Staff programs / timesheets."
};
var MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER = {
  id: "flippa-events-volunteer",
  label: "Flippa: Events & Volunteer",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.events",
    "site.signups",
    "site.custom_pages",
    "staff.events",
    "staff.signups",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.gmail"
  ],
  notes: "App A5. Events, public sign-up sheets, and Staff ops. Booster / nonprofit event desk."
};
var MODULE_PRESET_FLIPPA_RETAIL = {
  id: "flippa-retail",
  label: "Marketplace: Retail / Store",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.retail",
    "site.custom_pages",
    "portal.family",
    "portal.store_card",
    "staff.retail",
    "staff.pos",
    "staff.discounts",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A6. Online store, POS, discounts, and portal store card."
};
var MODULE_PRESET_FLIPPA_FUNDRAISING = {
  id: "flippa-fundraising",
  label: "Flippa: Fundraising",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.fundraising",
    "site.donate",
    "site.p2p",
    "site.custom_pages",
    "portal.family",
    "portal.raise",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.finance",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A7. Fundraising page, donate, P2P, and portal raise links."
};
var MODULE_PRESET_FLIPPA_SCHOOL_FULL = {
  id: "flippa-school-full",
  label: "Flippa: School / PTO Full Stack",
  product: "pavilion",
  modules: [...MODULE_PRESET_PAVILION_CUSTOMER.modules],
  notes: "App A8. Full pavilion-customer three surfaces (no legacy CMS, no fleet). Highest Flippa ask."
};
var MODULE_PRESET_CEDAR_GROVE = {
  id: "cedar-grove",
  label: "Cedar Grove (community portal)",
  product: "pavilion",
  modules: [...MODULE_PRESET_FLIPPA_SCHOOL_FULL.modules],
  brandPackSlug: "cedar-grove",
  notes: "Clones the Cedar Grove baseline: pages, copy, role cards, and modules. Your organization name replaces Cedar Grove."
};
var MODULE_PRESET_FIELDLANE = {
  id: "fieldlane",
  label: "Fieldlane (field service)",
  product: "businessrocket",
  modules: [...MODULE_PRESET_FLIPPA_TRADES_OS.modules],
  brandPackSlug: "fieldlane",
  notes: "Clones the Fieldlane baseline: pages, copy, role cards, and modules. Your business name replaces Fieldlane."
};
var LISTING_BASELINE_PRESETS = [
  MODULE_PRESET_CEDAR_GROVE,
  MODULE_PRESET_FIELDLANE
];
var FLIPPA_MARKETPLACE_PRESETS = [
  MODULE_PRESET_FLIPPA_LEAD_SITE,
  MODULE_PRESET_FLIPPA_TRADES_OS,
  MODULE_PRESET_FLIPPA_MEMBERSHIP,
  MODULE_PRESET_FLIPPA_PROGRAMS,
  MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER,
  MODULE_PRESET_FLIPPA_RETAIL,
  MODULE_PRESET_FLIPPA_FUNDRAISING,
  MODULE_PRESET_FLIPPA_SCHOOL_FULL
];
var MODULE_PRESETS = [
  MODULE_PRESET_PAVILION_DEMO,
  MODULE_PRESET_PAVILION_CUSTOMER,
  MODULE_PRESET_DEDICATED_SCHOOL,
  MODULE_PRESET_BR_STARTER,
  MODULE_PRESET_AF_STARTER,
  ...FLIPPA_MARKETPLACE_PRESETS,
  ...LISTING_BASELINE_PRESETS
];
var productSet = new Set(MODULE_PRODUCTS);
var moduleSet = new Set(PRODUCT_MODULE_IDS);
var groupSet = new Set(MODULE_GROUPS);
var BLOG_TITLE_BENEFIT_VERBS = ["Simplify", "Build", "Streamline", "Migrate"];
var BRIEF_IMPERATIVES = [
  "show",
  "demo",
  "demonstrate",
  "showcase",
  "teach",
  "highlight",
  "explain",
  "illustrate",
  "emphasize",
  "emphasise",
  "discuss",
  "describe",
  "educate"
];
var BRIEF_PAIN_LEADS = ["worrying", "struggling", "dealing", "inconvenient"];
var BRIEF_LEAD_RE = new RegExp(`^(?:${[...BRIEF_IMPERATIVES, ...BRIEF_PAIN_LEADS].join("|")})\\b`, "i");
var BENEFIT_VERB_RE = new RegExp(`^(?:${BLOG_TITLE_BENEFIT_VERBS.join("|")})\\b`);
var STORE_KEY = /* @__PURE__ */ Symbol.for("@hskrg/contracts/client-orgs");
function store() {
  const g = globalThis;
  let s = g[STORE_KEY];
  if (!s) {
    s = { config: { orgs: [], reservedDomainRoots: [] }, listeners: /* @__PURE__ */ new Set() };
    g[STORE_KEY] = s;
  }
  return s;
}
function cleanId(value) {
  return String(value || "").replace(/^www\./i, "").trim().toLowerCase();
}
function cleanProfile(p) {
  return __spreadProps2(__spreadValues2({}, p), {
    id: cleanId(p.id),
    aliases: (p.aliases || []).map(cleanId).filter(Boolean),
    aliasFragments: (p.aliasFragments || []).map(cleanId).filter(Boolean),
    bufferWorkspaces: (p.bufferWorkspaces || []).map(cleanId).filter(Boolean)
  });
}
function configuredClientOrgs() {
  return store().config.orgs;
}
function onClientOrgsChange(listener) {
  store().listeners.add(listener);
}
function resolveClientOrgs(clients) {
  return clients ? clients.map(cleanProfile) : configuredClientOrgs();
}
var GSC_STALE_DAYS = 4;
var GA4_STALE_DAYS = 2;
var ADS_STALE_DAYS = 2;
function def(label, unit, direction, desk, source, staleDays, window) {
  return { label, unit, direction, desk, source, staleDays, window };
}
var KPI_METRICS = {
  "seo.health_open": def("Open SEO health issues", "count", "down", "seo", "internal", null, "snapshot"),
  "seo.money_urls_indexed_pct": def("Money URLs indexed", "pct", "up", "seo", "gsc", GSC_STALE_DAYS, "snapshot"),
  "seo.organic_clicks": def("Organic clicks", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
  "seo.organic_impressions": def("Organic impressions", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
  "seo.organic_sessions": def("Organic sessions", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.posts_published": def("Blog posts published", "count", "up", "seo", "internal", null, "day"),
  "seo.referring_domains": def("Referring domains", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.top10_keywords": def("Top 10 keywords", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.keyword_briefs": def("Keyword briefs", "count", "up", "seo", "internal", null, "day"),
  "seo.fixes_applied": def("SEO fixes applied", "count", "up", "seo", "internal", null, "day"),
  "seo.backlink_wins": def("Backlink wins", "count", "up", "seo", "internal", null, "day"),
  "social.posts_published": def("Social posts published", "count", "up", "social", "internal", null, "day"),
  "ads.leads": def("Ads leads", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "outbound.replies": def("Outbound replies", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.emails_sent": def("Outbound emails sent", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.calls_made": def("Outbound calls made", "count", "up", "outbound", "outbound", null, "day")
};
var EXTRA_METRICS = {
  "funnel.opt_ins": def("Opt-ins", "count", "up", "funnel", "crm", null, "day"),
  "funnel.opt_ins_week7": def("Opt-ins (7d)", "count", "up", "funnel", "crm", null, "week7"),
  // PLAT-823: the 7-day totals brands used to send in the day fields of the same names.
  "seo.posts_published_week7": def("Blog posts published (7d)", "count", "up", "seo", "internal", null, "week7"),
  "social.posts_published_week7": def("Social posts published (7d)", "count", "up", "social", "internal", null, "week7"),
  "seo.keyword_briefs_week7": def("Keyword briefs (7d)", "count", "up", "seo", "internal", null, "week7"),
  "seo.fixes_applied_week7": def("SEO fixes applied (7d)", "count", "up", "seo", "internal", null, "week7"),
  "ads.leads_week7": def("Ads leads (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "sales.orders": def("Paid orders", "count", "up", "sales", "crm", null, "day"),
  // PLAT-624: GA4 sessions by channel (AI assistants is its own channel) and AI assistant referrals.
  "seo.sessions": def("Site sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.key_events": def("Key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.ai_sessions": def("AI assistant sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.ai_key_events": def("AI assistant key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.pageviews_day": def("Blog pageviews", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.pageviews_week7": def("Blog pageviews (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.users_day": def("Blog users", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.users_week7": def("Blog users (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.avg_engagement_sec": def("Blog avg engagement", "seconds", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.engagement_rate": def("Blog engagement rate", "ratio", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.scroll90_pct": def("Blog 90% scroll", "pct", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.cta_clicks": def("Blog CTA clicks", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.conversions": def("Blog conversions", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.gsc_clicks": def("Blog search clicks", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.gsc_impressions": def("Blog search impressions", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.gsc_avg_position": def("Blog avg search position", "position", "down", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.posts_published_day": def("Blog posts published (day)", "count", "up", "blog", "internal", null, "day"),
  "outbound.target_per_weekday": def("Outbound weekday target", "count", "neutral", "outbound", "outbound", null, "day"),
  "outbound.sent_day": def("Outbound sequence sends", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.sent_week7": def("Outbound sequence sends (7d)", "count", "up", "outbound", "outbound", null, "week7"),
  "ads.spend": def("Ads spend", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.clicks": def("Ads clicks", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversions": def("Ads conversions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.impressions": def("Ads impressions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.daily_budget": def("Ads daily budget", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.pacing_pct": def("Ads budget pacing", "pct", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.ctr": def("Ads CTR", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpc": def("Ads CPC", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpm": def("Ads CPM", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversion_rate": def("Ads conversion rate", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpa": def("Ads CPA", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversion_value": def("Ads conversion value", "usd", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.roas": def("Ads ROAS", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.frequency": def("Ads frequency", "ratio", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.reach": def("Ads reach", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.spend_week7": def("Ads spend (7d)", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.clicks_week7": def("Ads clicks (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.conversions_week7": def("Ads conversions (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.meta_spend_week7": def("Meta Ads spend (7d)", "usd", "neutral", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "ads.meta_clicks_week7": def("Meta Ads clicks (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "ads.meta_leads_week7": def("Meta Ads leads (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "nurture.sends_day": def("Nurture sends", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.delivery_rate": def("Nurture delivery rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.hard_bounces": def("Nurture hard bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.soft_bounces": def("Nurture soft bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.unique_opens": def("Nurture unique opens", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.open_rate": def("Nurture open rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.unique_clicks": def("Nurture unique clicks", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.ctr": def("Nurture CTR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.ctor": def("Nurture CTOR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.conversions": def("Nurture conversions", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.conversion_rate": def("Nurture conversion rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.attributed_revenue": def("Nurture attributed revenue", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.revenue_per_recipient": def("Nurture revenue per recipient", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.median_optin_to_conversion_hours": def("Median opt-in to conversion", "hours", "down", "nurture", "nurture", null, "day"),
  "nurture.unsubscribe_rate": def("Nurture unsubscribe rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.spam_complaint_rate": def("Nurture spam complaint rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.sends_week7": def("Nurture sends (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.opens_week7": def("Nurture opens (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.clicks_week7": def("Nurture clicks (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "meta.page_views_week7": def("Facebook page views (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_unique_week7": def("Facebook unique viewers (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_engagements_week7": def("Facebook engagements (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_views_prior": def("Facebook page views (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.page_unique_prior": def("Facebook unique viewers (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.page_engagements_prior": def("Facebook engagements (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.ig_reach_week7": def("Instagram reach (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.ig_reach_prior": def("Instagram reach (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.ig_media": def("Instagram media posted", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.ig_engagement": def("Instagram engagement", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "social_desk.scheduled": def("Social scheduled", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.drafts": def("Social drafts", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.published_day": def("Social published (day)", "count", "up", "social", "internal", null, "day"),
  "social_desk.next7": def("Social queued next 7d", "count", "up", "social", "internal", null, "snapshot"),
  "social_desk.open_slots": def("Social open slots", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.awaiting_ok": def("Social awaiting approval", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.failed": def("Social failed posts", "count", "down", "social", "internal", null, "snapshot"),
  // PLAT-570 (PLAT-468 S13): YouTube and CRM leads, brand-level first.
  // Views and watch time are what the brand's slice already reads for its YouTube row (the digest's
  // social block); subscribers is the channel's lifetime count (YouTube Data API channels.list,
  // youtube.readonly) when a slice reports it. Watch time is not in the Data API: it is reported
  // only where the brand's existing YouTube pull already has it.
  "youtube.views_day": def("YouTube views", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_day": def("YouTube watch minutes", "count", "up", "social", "youtube", null, "day"),
  "youtube.views_week7": def("YouTube views (7d)", "count", "up", "social", "youtube", null, "week7"),
  "youtube.subscribers": def("YouTube subscribers", "count", "up", "social", "youtube", null, "snapshot"),
  // PLAT-570 (S13 part 2): the rest of the same YouTube row (BR's existing YouTube Analytics pull
  // already reads likes, comments and shares for the day and the 7 days). No new API call.
  "youtube.likes_day": def("YouTube likes", "count", "up", "social", "youtube", null, "day"),
  "youtube.comments_day": def("YouTube comments", "count", "up", "social", "youtube", null, "day"),
  "youtube.shares_day": def("YouTube shares", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_week7": def("YouTube watch minutes (7d)", "count", "up", "social", "youtube", null, "week7"),
  // New lead records in the brand's own CRM store that day (not opt-ins, not ad leads).
  "crm.leads_day": def("CRM leads", "count", "up", "funnel", "crm", null, "day")
};
var METRICS = __spreadValues2(__spreadValues2({}, KPI_METRICS), EXTRA_METRICS);
var METRIC_IDS = Object.keys(METRICS);
var BANNED_MARKETING_PHRASES = [
  "Delve",
  "Game-changer",
  "Unleash",
  "In today's fast-paced world",
  "Unlock your potential"
];
var HOUSE_STYLE_SYSTEM_LINES = [
  "Write like a sharp founder emailing a peer. Direct, conversational, specific. Not a corporate marketing department.",
  "Never use em dashes or en dashes.",
  "Never invent statistics, prices, case studies, awards, client names, guarantees, dates, quotes, or offers that are not in the brand facts or kit you were given.",
  `Banned words and phrases: ${BANNED_MARKETING_PHRASES.join(", ")}, and passive academic filler.`,
  "No keyword stuffing. Prefer semantic variety after the required search-phrase placements (when a search phrase applies)."
];
var BANNED_RE = new RegExp(
  `\\b(${BANNED_MARKETING_PHRASES.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi"
);
var BR_DEMO_URL = "https://homeservicesportal.com";
var PAV_DEMO_URL = "https://communityboardhq.com";
var BR_DEMO_LINE = `Here's an example of what your new website could look like: ${BR_DEMO_URL}`;
var PAV_DEMO_LINE = `Here's an example of what your new website could look like: ${PAV_DEMO_URL}`;
var BR_COLD_BODY = `Hi {{first_name|there}},

I noticed {{company|your shop}} has been growing. Congrats.

Scaling this fast usually means the team is stuck in group texts, repetitive ops, or manual follow-up.

Business Rocket gives NoVA trade shops Public, Client, and Staff surfaces so dispatch and customer updates stop living in messy threads. Your crew stays on high-value jobs instead of chasing texts.

${BR_DEMO_LINE}

Are dispatch and customer updates still living in group texts?

Best,
{{sender_name|Rob}}`;
var AF_COLD_BODY = `Hi {{first_name|there}},

AuraFlux Peaks turns viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}.

You can try it free for 7 days. No card. If it does not save your team time that week, you walk away.

Reply yes to this email and I will send you the sign-up. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

AuraFlux Peaks handles the clip and publish path. Try it on {{company|your channel}} free for 7 days. No card, no charge.

Reply yes if you want in. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY = `Hi {{first_name|there}},

We are opening a small set of free 7-day AuraFlux Peaks trials while we finish production testing. No card. No charge for those 7 days.

You get Peaks: turn viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}. If it clearly saves your team time that week, you keep going. If not, you walk away.

Reply yes to this email and I will send you the sign-up this week. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

We are not selling hard yet. We want a few real channels on AuraFlux Peaks free for 7 days so we can finish testing with live workflows. No card, no charge.

Reply yes if you want a free 7-day trial for {{company|your channel}}. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var OP_COLD_BODY = `Hi {{first_name|there}},

When a PTO or PTA board turns over, files, forms, and parent pages often scatter across personal drives and last year's tools.

Pavilion gives {{company|your school community}} a white-labeled site, member portal, and Staff workspace that stay with the school brand. History and sign-ups survive the June transition.

Whether you are launching a new board year or replacing a patchwork of tools, we keep parents and officers on one surface.

${PAV_DEMO_LINE}

Mind if I send a short PDF on how boards keep continuity without looking like an outside vendor?

Best,
{{sender_name|Rob}}`;
var BR_BACKLINK_BODY = `Hi {{first_name|there}},

I am with Business Rocket, helping {{client_brand|our brand}} with a small editorial exchange. {{company|Your site}} covers NoVA home services and local ops in a way that fits.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our local trade ops page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|NoVA trade ops case study}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var OP_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} reaches parents and school communities that care about board continuity and fundraiser ops.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Officer Continuity Playbook page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Officer Continuity Playbook}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var AF_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} covers clipping, streaming growth, or creator ops. That is a fit for a small editorial exchange around Peaks.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Peaks resource page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Peaks vs timeline editors}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var AF_DESIGN_PARTNER_STARTER_ID = "af-peaks-trial";
var OUTBOUND_COLD_STARTERS = {
  businessrocket: [
    {
      id: "br-ops-pdf",
      label: "Ops question (customer)",
      intent: "customer",
      variants: [
        {
          subject: "Ideas for {{company|your shop}}'s operations",
          body: BR_COLD_BODY
        },
        {
          subject: "Quick ops question for {{first_name|you}}",
          body: BR_COLD_BODY
        }
      ]
    },
    {
      id: "br-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: BR_BACKLINK_BODY
        },
        {
          subject: "Link swap idea for {{company|your page}}",
          body: BR_BACKLINK_BODY
        }
      ]
    }
  ],
  auraflux: [
    {
      id: "af-creator-trial",
      label: "Free 7-day Peaks trial (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7 days on {{company|your}} Peaks workflow",
          body: AF_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial for {{company|your channel}}",
          body: AF_COLD_BODY_B
        }
      ]
    },
    {
      // PLAT-714: campaign "Creators Peaks free trial Nov 2026" (cmp_j3MSKA2GKO0n). Id kept so that
      // campaign keeps working; same 7-day, free, no-card offer as af-creator-trial.
      id: AF_DESIGN_PARTNER_STARTER_ID,
      label: "Free 7-day Peaks trial, testing pitch (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7-day Peaks trial for {{company|your}} workflow",
          body: AF_DP_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial, no card, for {{company|your channel}}",
          body: AF_DP_COLD_BODY_B
        }
      ]
    },
    {
      id: "af-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: AF_BACKLINK_BODY
        },
        {
          subject: "Peaks resource cite for {{company|your page}}",
          body: AF_BACKLINK_BODY
        }
      ]
    }
  ],
  pavilion: [
    {
      id: "op-board-pdf",
      label: "Board continuity PDF ask (customer)",
      intent: "customer",
      variants: [
        {
          subject: "Continuity for {{company|your school}}'s board year",
          body: OP_COLD_BODY
        },
        {
          subject: "Keeping {{company|your school}}'s parent site with the board",
          body: OP_COLD_BODY
        }
      ]
    },
    {
      id: "op-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: OP_BACKLINK_BODY
        },
        {
          subject: "Continuity resource cite for {{company|your page}}",
          body: OP_BACKLINK_BODY
        }
      ]
    }
  ]
};
var PAV_FU_DEFAULT = `Hi {{first_name|there}},

I know running the parent board keeps you buried, so I will keep this brief.

Did you get a chance to look over the continuity note for {{company|your school}}? It covers how files, forms, and the parent site stay with the board when officers change.

If you have 60 seconds, is that something your board would want this term? A simple yes or no is fine.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_FU_ENGAGED = `Hi {{first_name|there}},

I will keep this even shorter.

Is board continuity still on the list for {{company|your school}} this year? I can send the short playbook if that would help the officers.

A one-word reply works.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_BYE = `Hi {{first_name|there}},

I have not heard back, so I am assuming your calendar is packed or the timing is not right for {{company|your school}} right now.

I am closing this thread so I do not clutter your inbox.

If things open up later and you want to revisit how we help parent groups keep board continuity, you can reach me here.

Thanks for everything you do for the local school community.

Best,
{{sender_name|Rob}}`;
var BR_FU_DEFAULT = `Hi {{first_name|there}},

Following up on my last note. I know you're likely on a job site right now.

Business Rocket keeps dispatch, job updates and customer messages in one place, so your crew isn't chasing group texts and customers get updates without having to call.

Worth a quick look? Reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_FU_ENGAGED = `Hi {{first_name|there}},

Circling back once on dispatch at {{company|your shop}}.

When job updates and customer messages live in one place, the office stops relaying texts and customers stop calling to ask where the crew is.

If that would help, reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_BYE = `Hi {{first_name|there}},

I'll stop checking in for now. It sounds like the timing isn't right.

If dispatch and customer updates start piling up in group texts again, reply here and I'll send a quick walkthrough of Business Rocket.

Take care out there,
{{sender_name|Rob}}`;
var AF_FU_DEFAULT = `Hey {{first_name|there}},

Quick bump. The free 7-day Peaks trial is still open for {{company|your channel}} this week.

No card up front. You try the clip and publish path. Keep going only if it earns its keep.

Reply yes and I will send it over. No site link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_FU_ENGAGED = `Hey {{first_name|there}},

Saw my last note may have landed mid-edit week.

Still happy to set {{company|your channel}} up with a free 7-day AuraFlux Peaks trial. No card. Reply yes and I set you up. No checkout or pricing page in this thread.

Peace,
{{sender_name|Rob}}`;
var AF_BYE = `Hey {{first_name|there}},

I am closing the free 7-day Peaks invite for {{company|your channel}} so I do not jam your notifications.

If timing opens up later and you want to try AuraFlux free for 7 days with no card, reply here and I will send it over.

Keep crushing the edits.

Best,
{{sender_name|Rob}}`;
var OUTBOUND_BRAND_SEQUENCES = {
  pavilion: {
    brand: "pavilion",
    label: "PTO board cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 8, endHour: 21, days: [1, 2, 3, 4, 5] },
    followUpDelayDays: 3,
    goodbyeDelayDays: 8,
    steps: [
      {
        id: "pav-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.pavilion[0].variants
      },
      {
        id: "pav-fu",
        delayDays: 3,
        variants: [
          { subject: "Quick question on continuity for {{company|your school}}", body: PAV_FU_DEFAULT },
          { subject: "One question on the continuity playbook", body: PAV_FU_ENGAGED }
        ]
      },
      {
        id: "pav-bye",
        delayDays: 8,
        variants: [{ subject: "Closing this loop on {{company|your school}}", body: PAV_BYE }]
      }
    ]
  },
  businessrocket: {
    brand: "businessrocket",
    label: "Trade shop cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 6, endHour: 18, days: [1, 2, 3, 4, 5, 6] },
    followUpDelayDays: 4,
    goodbyeDelayDays: 7,
    steps: [
      {
        id: "br-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.businessrocket[0].variants
      },
      {
        id: "br-fu",
        delayDays: 4,
        variants: [
          { subject: "Following up: dispatch at {{company|your shop}}", body: BR_FU_DEFAULT },
          { subject: "One place for dispatch and customer updates", body: BR_FU_ENGAGED }
        ]
      },
      {
        id: "br-bye",
        delayDays: 7,
        variants: [{ subject: "Closing the loop", body: BR_BYE }]
      }
    ]
  },
  auraflux: {
    brand: "auraflux",
    label: "Creator free-trial cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 13, endHour: 16, days: [1, 2, 3, 4] },
    followUpDelayDays: 2,
    goodbyeDelayDays: 5,
    steps: [
      {
        id: "af-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.auraflux[0].variants
      },
      {
        id: "af-fu",
        delayDays: 2,
        variants: [
          { subject: "Free 7-day trial still open for {{company|your channel}}", body: AF_FU_DEFAULT },
          { subject: "Your free Peaks trial is still open", body: AF_FU_ENGAGED }
        ]
      },
      {
        id: "af-bye",
        delayDays: 5,
        variants: [{ subject: "Closing the free trial invite for {{company|your channel}}", body: AF_BYE }]
      }
    ]
  }
};
var MARKETING_BRAND_ORG_IDS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MARKETING_BRAND_LABELS = {
  pavilion: "Pavilion",
  businessrocket: "Business Rocket",
  auraflux: "AuraFlux",
  rcg: "RCG"
};
function scorecardClients(clients) {
  return resolveClientOrgs(clients).filter((p) => p.scorecard !== false);
}
function marketingOrgIds(clients) {
  const ids = [...MARKETING_BRAND_ORG_IDS];
  for (const p of scorecardClients(clients)) if (!ids.includes(p.id)) ids.push(p.id);
  return ids;
}
function marketingOrgLabel(orgId, clients) {
  var _a2;
  const brand = MARKETING_BRAND_LABELS[orgId];
  if (brand) return brand;
  return ((_a2 = resolveClientOrgs(clients).find((p) => p.id === orgId)) == null ? void 0 : _a2.label) || orgId;
}
var MARKETING_ORG_IDS = marketingOrgIds();
var MARKETING_ORG_LABELS = __spreadValues2({}, MARKETING_BRAND_LABELS);
function syncMarketingOrgs() {
  const ids = MARKETING_ORG_IDS;
  ids.splice(0, ids.length, ...marketingOrgIds());
  for (const key of Object.keys(MARKETING_ORG_LABELS)) delete MARKETING_ORG_LABELS[key];
  for (const id of ids) MARKETING_ORG_LABELS[id] = marketingOrgLabel(id);
}
syncMarketingOrgs();
onClientOrgsChange(syncMarketingOrgs);
var ORDER_PRODUCTS = ["pavilion", "businessrocket"];
var labelPattern = new RegExp("^(?!-)[a-z0-9-]{1,63}(?<!-)$");
var ORDER_BILLING_EVENTS = [
  "payment_failed",
  "payment_recovered",
  "cancelled",
  "reactivated"
];
var productSet2 = new Set(ORDER_PRODUCTS);
var eventSet = new Set(ORDER_BILLING_EVENTS);
var AF_LONG_FORM_MIN_SECONDS = 20 * 60;
var AF_TWITCH_AVG_STREAM_MIN_SECONDS = 60 * 60;
var NOVA_PROSPECT_COUNTIES = ["Loudoun", "Fairfax", "Prince William"];
var MIDATLANTIC_PROSPECT_COUNTIES = [
  ...NOVA_PROSPECT_COUNTIES,
  "Arlington",
  "Alexandria",
  "Fauquier",
  "Stafford",
  "Spotsylvania",
  "Fredericksburg",
  "Hanover",
  "Henrico",
  "Chesterfield",
  "Richmond",
  "James City",
  "York",
  "Hampton",
  "Newport News",
  "Norfolk",
  "Virginia Beach",
  "Chesapeake",
  "Portsmouth",
  "Suffolk",
  "Montgomery",
  "Prince George",
  "Prince George's",
  "Howard",
  "Anne Arundel",
  "Baltimore",
  "Frederick",
  "Carroll",
  "Harford",
  "Charles",
  "Calvert",
  "St. Mary",
  "St. Mary's"
];
var SITE_BUILDER_LABEL = String.fromCharCode(119, 105, 120);
var PAVILION_JUNK_EMAIL = new RegExp(
  `@(mystore\\.com|example\\.(com|org)|email\\.com|sentry\\.io|${SITE_BUILDER_LABEL}press\\.com|godaddysites\\.com|squareup\\.com|parentsquare\\.com|google\\.com|googlemail\\.com|gstatic\\.com|${SITE_BUILDER_LABEL}\\.com|squarespace\\.com|canonical\\.com|wordpress\\.com)$`,
  "i"
);
var NOISE_DOMAINS = [
  "example.com",
  "example.org",
  "domain.com",
  "email.com",
  "yourdomain.com",
  "sentry.io",
  `sentry-next.${SITE_BUILDER_LABEL}press.com`,
  `${SITE_BUILDER_LABEL}press.com`,
  `${SITE_BUILDER_LABEL}.com`,
  "squarespace.com",
  "godaddy.com",
  "schoolmessenger.com",
  "finalsite.com",
  "edlio.com",
  "blackboard.com"
];
var SEO_FIX_CODE_CHANGE_ISSUE_IDS = [
  "css_broken",
  "js_broken",
  "page_has_broken_resource",
  "image_broken",
  "slow_page",
  "page_5xx",
  "crawl_blocked"
];
var CODE_CHANGE_SET = new Set(SEO_FIX_CODE_CHANGE_ISSUE_IDS);
var SOCIAL_DAY_SLOT_TIME_ZONE = "America/New_York";
var SOCIAL_DAY_SLOT_STATUSES = ["scheduled", "publishing", "published"];
function socialSlotDayKey(at, timeZone = SOCIAL_DAY_SLOT_TIME_ZONE) {
  if (at === null || at === void 0 || at === "") return "";
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "";
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
  } catch (e) {
    return new Date(t).toISOString().slice(0, 10);
  }
}
function networkOf(value) {
  const n = value.trim().toLowerCase();
  if (n === "meta" || n === "facebook") return "facebook";
  if (n === "gbp" || n === "google_business" || n === "google-business") return "google_business";
  return n;
}
function socialSlotNetworks(channel2) {
  return String(channel2 || "").split("+").map(networkOf).filter(Boolean);
}
function socialSlotChannelsOverlap(a, b) {
  const left = socialSlotNetworks(a);
  if (!left.length) return false;
  const right = new Set(socialSlotNetworks(b));
  return left.some((n) => right.has(n));
}
function socialChannelDayClash(rows2, candidate, opts) {
  const tz = (opts == null ? void 0 : opts.timeZone) || SOCIAL_DAY_SLOT_TIME_ZONE;
  const day = socialSlotDayKey(candidate.scheduledAt, tz);
  if (!day) return null;
  const holds = /* @__PURE__ */ new Set([...SOCIAL_DAY_SLOT_STATUSES, ...(opts == null ? void 0 : opts.alsoStatuses) || []]);
  for (const row of rows2) {
    if (candidate.id && row.id === candidate.id) continue;
    if (!holds.has(String(row.status || ""))) continue;
    if (!socialSlotChannelsOverlap(row.channel, candidate.channel)) continue;
    if (socialSlotDayKey(row.scheduledAt, tz) === day) return row;
  }
  return null;
}
function socialChannelDaysTaken(rows2, candidate, opts) {
  const tz = (opts == null ? void 0 : opts.timeZone) || SOCIAL_DAY_SLOT_TIME_ZONE;
  const holds = /* @__PURE__ */ new Set([...SOCIAL_DAY_SLOT_STATUSES, ...(opts == null ? void 0 : opts.alsoStatuses) || []]);
  const out = /* @__PURE__ */ new Set();
  for (const row of rows2) {
    if (candidate.id && row.id === candidate.id) continue;
    if (!holds.has(String(row.status || ""))) continue;
    if (!socialSlotChannelsOverlap(row.channel, candidate.channel)) continue;
    const day = socialSlotDayKey(row.scheduledAt, tz);
    if (day) out.add(day);
  }
  return out;
}
var ENTERPRISE_ROLES = Object.freeze({
  CUSTOMER: "customer",
  STAFF: "staff",
  SUPERADMIN: "superadmin"
});
var ENTERPRISE_ROLE_LEVEL = Object.freeze({
  customer: 1,
  staff: 2,
  superadmin: 3
});
var BRAND_STAFF_ALLOWLIST_SOURCE = Object.freeze({
  pavilion: {
    summary: "Better Auth Staff session + StaffRoles / platform_owners; company domain @onpavilion.com (and holdco @hskrg.com for break-glass).",
    domains: ["onpavilion.com", "hskrg.com"],
    envHints: [],
    stores: ["staff_roles / StaffRoles", "platform_owners"]
  },
  businessrocket: {
    summary: "Portal Staff session + isStaffEmail: STAFF_EMAIL_DOMAINS (default businessrocket.ai) or @hskrg.com, then staff_roles.active (missing row still allowed for domain match).",
    domains: ["businessrocket.ai", "hskrg.com"],
    envHints: ["STAFF_EMAIL_DOMAINS"],
    stores: ["staff_roles"]
  },
  auraflux: {
    summary: "user_profiles.role staff|superadmin, or @auraflux.co / @hskrg.com, or AURAFLUX_STAFF_EMAILS; Superadmin emails forced to superadmin only.",
    domains: ["auraflux.co", "hskrg.com"],
    envHints: ["AURAFLUX_STAFF_EMAILS", "AURAFLUX_SUPERADMIN_EMAILS (overrides Superadmin list only)"],
    stores: ["user_profiles.role"]
  },
  rcg: {
    summary: "Owners only (PLAT-577): RCG_STAFF_OWNERS in robertcgregory lib/staff/rcg-brand.ts, Google sign-in; holdco operators land only when listed there.",
    domains: ["robertcgregory.com", "hskrg.com"],
    envHints: [],
    stores: ["RCG_STAFF_OWNERS (code list)"]
  }
});

// src/image-overlay.ts
function isTextImagePost(post) {
  const fmt = String(post.format || "");
  if (String(post.videoUrl || "").trim()) return false;
  if (["video", "short", "reel", "long"].includes(fmt)) return false;
  return (post.imageUrls || []).some((u) => String(u || "").trim());
}
function imageOverlayFromMeta(aiMeta, imageUrl) {
  var _a2, _b;
  const meta = aiMeta && typeof aiMeta === "object" ? aiMeta : {};
  if (meta.imageOverlayConfirmed === true) return true;
  const url = String(imageUrl || "").trim();
  const stamp = meta.imageOverlay;
  if (stamp && typeof stamp === "object" && stamp.text && url && stamp.url === url) return true;
  const post = meta.post;
  if (meta.imageSource === "ai" && ((_a2 = post == null ? void 0 : post.visual) == null ? void 0 : _a2.type) !== "video" && String(((_b = post == null ? void 0 : post.visual) == null ? void 0 : _b.overlayText) || "").trim()) return true;
  return null;
}
var IMAGE_OVERLAY_MESSAGE = "Image has no on-screen caption text. Use New image (site or gallery) so the headline band is added, or pick an image that already shows the caption.";

// src/media-conform.ts
function socialChannelOf(network) {
  const n = String(network || "").trim().toLowerCase();
  if (n === "meta" || n === "facebook") return "facebook";
  if (n === "gbp" || n === "google_business" || n === "google-business") return "google_business";
  if (n === "instagram" || n === "linkedin" || n === "youtube" || n === "tiktok") return n;
  return null;
}
var CONFORM_PRESET_IDS = CREATIVE_PRESETS.filter((p) => p.verified !== false).map((p) => p.id);

// src/pavilion-marketing-ban.ts
var PAVILION_MARKETING_BANNED_TERMS = [
  "Stone Hill",
  "SHMS",
  "shmspto.org",
  "shmspto",
  "Spring Hill",
  "Panthers",
  "The Cove",
  "Bank of America",
  "Riverside",
  "The Perch",
  "Fairhaven",
  "Cove Digital Card"
];
var ESCAPE = /[.*+?^${}()|[\]\\]/g;
function termPattern(term) {
  return term.replace(ESCAPE, "\\$&").replace(/\s+/g, "\\s+");
}
var PAVILION_MARKETING_BANNED_RE = new RegExp(
  PAVILION_MARKETING_BANNED_TERMS.map(termPattern).join("|"),
  "i"
);
var PAVILION_DEMO_CAPTURE_RE = /\/gallery\/features\/(?:client-staff-[a-z-]+|member-hub)\.png/i;
var PAVILION_INTERNAL_CAPTURE_RE = /\/gallery\/features\/staff-pavilion-(?:home|social|customers|seo)\.png/i;
var PAVILION_APPROVED_SHMS_CAPTURE_RE = /\/gallery\/features\/shms-staff-(?:events|faq|fundraising)\.png/gi;
function findBannedPavilionMarketingTerms(text2) {
  const raw = String(text2 || "").replace(PAVILION_APPROVED_SHMS_CAPTURE_RE, " ");
  if (!raw.trim()) return [];
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  const demo = PAVILION_DEMO_CAPTURE_RE.exec(raw);
  if (demo) {
    seen.add("riverside");
    hits.push({ term: "Riverside", excerpt: demo[0] });
  }
  const internal = PAVILION_INTERNAL_CAPTURE_RE.exec(raw);
  if (internal) {
    seen.add("shms");
    hits.push({ term: "SHMS", excerpt: internal[0] });
  }
  for (const term of PAVILION_MARKETING_BANNED_TERMS) {
    const re = new RegExp(termPattern(term), "ig");
    const match = re.exec(raw);
    if (!match) continue;
    const key = term.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const start = Math.max(0, match.index - 24);
    const excerpt = raw.slice(start, match.index + match[0].length + 24).replace(/\s+/g, " ").trim();
    hits.push({ term, excerpt });
  }
  return hits;
}

// src/brand-fit.ts
var FLEET_BRAND_FIT = {
  pavilion: {
    label: "Pavilion",
    names: ["Pavilion", "onpavilion", "onpavilion.com"],
    terms: [
      "PTO",
      "PTOs",
      "PTA",
      "PTAs",
      "booster club",
      "booster clubs",
      "class roster",
      "class rosters",
      "room parent",
      "room parents",
      "school families",
      "school organization",
      "school organizations",
      "parent volunteers",
      "school year"
    ]
  },
  businessrocket: {
    label: "Business Rocket",
    names: ["Business Rocket", "businessrocket", "businessrocket.ai"],
    terms: ["trade contractor", "trade contractors", "home service contractors", "job tracking", "staff dispatch", "dispatch board", "service calls"]
  },
  auraflux: {
    label: "AuraFlux",
    names: ["AuraFlux", "auraflux.co"],
    terms: ["streamer", "streamers", "live viewers", "Twitch", "Kick streamers", "stream clips", "your stream", "livestream peaks"]
  }
};
function escape(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function termRe(term) {
  return new RegExp(`(^|[^\\p{L}\\p{N}])(${escape(term).replace(/\s+/g, "\\s+")})(?=$|[^\\p{L}\\p{N}])`, "iu");
}
function excerptAround(text2, index, len) {
  const start = Math.max(0, index - 30);
  const end = Math.min(text2.length, index + len + 30);
  return `${start > 0 ? "..." : ""}${text2.slice(start, end).replace(/\s+/g, " ").trim()}${end < text2.length ? "..." : ""}`;
}
function findOffBrandTerms(text2, rules) {
  const key = String(rules.brandKey || "").trim().toLowerCase();
  const own = FLEET_BRAND_FIT[key];
  if (!own) return [];
  const hay = String(text2 || "");
  if (!hay.trim()) return [];
  const allowed = new Set([...own.names, ...own.terms, ...rules.ownTerms || []].map((t) => t.toLowerCase()));
  const others = [
    ...Object.entries(FLEET_BRAND_FIT).filter(([k]) => k !== key).map(([, b]) => ({ brand: b.label, terms: [...b.names, ...b.terms] })),
    ...rules.otherBrands || []
  ];
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  for (const other of others) {
    for (const term of other.terms) {
      const t = String(term || "").trim();
      if (!t || allowed.has(t.toLowerCase()) || seen.has(t.toLowerCase())) continue;
      const m = termRe(t).exec(hay);
      if (!m) continue;
      seen.add(t.toLowerCase());
      hits.push({ brand: other.brand, term: t, excerpt: excerptAround(hay, m.index + m[1].length, m[2].length) });
    }
  }
  return hits;
}
function dropOffBrandSentences(text2, rules) {
  return String(text2 || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).filter((s) => !findOffBrandTerms(s, rules).length).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}

// src/youtube-thumbnail.ts
var YOUTUBE_THUMBNAIL_MAX_BYTES = 2 * 1024 * 1024;
function mb2(n) {
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
async function loadSharp() {
  var _a2;
  try {
    const mod = await import("sharp");
    return ((_a2 = mod.default) != null ? _a2 : mod) || null;
  } catch (e) {
    return null;
  }
}
var YOUTUBE_THUMBNAIL_MIN_WIDTH = 1280;
function ladderPlan(step2, src) {
  const hd = { width: YOUTUBE_THUMBNAIL_MIN_WIDTH, height: 720 };
  if (step2 === 1) {
    const box = src ? { width: src.width, height: src.height } : { width: 3840, height: 2160 };
    return [85, 78].map((quality) => ({ box, fit: "inside", quality }));
  }
  if (step2 === 2) return [82, 75].map((quality) => ({ box: hd, fit: "cover", quality }));
  return [
    ...[65, 55, 45, 35].map((quality) => ({ box: hd, fit: "cover", quality })),
    ...[50, 35].map((quality) => ({ box: { width: 960, height: 540 }, fit: "cover", quality }))
  ];
}
async function remediateYouTubeThumbnail(input, step2, opts = {}) {
  var _a2, _b, _c;
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const maxBytes = (_a2 = opts.maxBytes) != null ? _a2 : YOUTUBE_THUMBNAIL_MAX_BYTES;
  const sharp = opts.sharp === void 0 ? await loadSharp() : opts.sharp;
  if (!sharp) throw new Error("No image encoder (sharp) is available on this host to re-encode the thumbnail.");
  const src = imageSizeFromBytes(bytes);
  const source = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let best = null;
  for (const enc2 of ladderPlan(step2, src)) {
    const out2 = await sharp(source, { failOn: "none" }).rotate().resize({ width: enc2.box.width, height: enc2.box.height, fit: enc2.fit, withoutEnlargement: true, position: "centre" }).jpeg({ quality: enc2.quality, mozjpeg: true }).toBuffer();
    if (!best || out2.byteLength < best.out.byteLength) best = { out: out2, enc: enc2 };
    if (out2.byteLength <= maxBytes) {
      best = { out: out2, enc: enc2 };
      break;
    }
  }
  const { out, enc } = best;
  const size = imageSizeFromBytes(out);
  const width = (_b = size == null ? void 0 : size.width) != null ? _b : src ? Math.min(src.width, enc.box.width) : enc.box.width;
  const height = (_c = size == null ? void 0 : size.height) != null ? _c : src ? Math.min(src.height, enc.box.height) : enc.box.height;
  const fits = out.byteLength <= maxBytes;
  const what = step2 === 1 ? "Re-encoded" : step2 === 2 ? "Resized and re-encoded" : "Aggressively re-encoded";
  const small = width < YOUTUBE_THUMBNAIL_MIN_WIDTH ? ` (under the ${YOUTUBE_THUMBNAIL_MIN_WIDTH} px width YouTube recommends)` : "";
  const note = `${what} the thumbnail: ${mb2(bytes.byteLength)} to ${mb2(out.byteLength)} JPEG, quality ${enc.quality}, ${width}x${height}${small}${fits ? "" : `, still over ${mb2(maxBytes)}`}.`;
  return { bytes: new Uint8Array(out.buffer, out.byteOffset, out.byteLength), contentType: "image/jpeg", fits, width, height, note };
}

// src/video/shorts-pace.ts
var SHORT_SCRIPT_WORDS = { min: 70, max: 110 };
var SHORT_TARGET_SECONDS = { min: 30, max: 45 };
var SHORT_MIN_SECONDS = 25;
var SHORT_MAX_WORDS_PER_SECOND = 2.8;
var SHORT_MIN_SCENE_SECONDS = 1.5;
function countScriptWords(text2) {
  const t = String(text2 || "").trim();
  return t ? t.split(/\s+/).filter(Boolean).length : 0;
}
var SHORT_SCRIPT_HOW_TO_PASS = `A Short's voiceover is ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} spoken words (about ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} seconds at the voice's natural speed), with scenes planned to fill that time. Rewrite or lengthen the script, then make the video again.`;
function isShortVideo(input) {
  if (input.aspectRatio === "9:16") return true;
  if (input.aspectRatio === "16:9") return false;
  if (input.videoForm === "short") return true;
  if (input.videoForm === "long") return false;
  const f = String(input.format || "").toLowerCase();
  if (f === "short" || f === "reel" || f === "story") return true;
  if (f === "long") return false;
  if (f === "video") return String(input.channel || "").toLowerCase() !== "youtube";
  return false;
}
var round = (n, d2 = 2) => Math.round(n * 10 ** d2) / 10 ** d2;
function paceOverLimitText(wps, limit = SHORT_MAX_WORDS_PER_SECOND) {
  for (let d2 = 2; d2 <= 4; d2++) {
    const text2 = wps.toFixed(d2);
    if (Number(text2) > limit) return { text: text2, value: Number(text2) };
  }
  return { text: `just over ${limit}`, value: Math.ceil(wps * 1e4) / 1e4 };
}
function shortPaceVerdict(input) {
  const dur = typeof input.durationSec === "number" && Number.isFinite(input.durationSec) && input.durationSec > 0 ? input.durationSec : null;
  const vo = typeof input.voiceoverSec === "number" && Number.isFinite(input.voiceoverSec) && input.voiceoverSec > 0 ? input.voiceoverSec : null;
  const words = typeof input.words === "number" && Number.isFinite(input.words) && input.words > 0 ? input.words : null;
  const scene = typeof input.minSceneSec === "number" && Number.isFinite(input.minSceneSec) && input.minSceneSec > 0 ? input.minSceneSec : null;
  const out = { duration: null, pace: null, scene: null };
  if (dur != null) {
    const ok = dur >= SHORT_MIN_SECONDS;
    out.duration = { ok, measured: round(dur, 1), limit: SHORT_MIN_SECONDS, reason: ok ? "OK" : `The Short is ${dur.toFixed(1)}s; a Short runs ${SHORT_MIN_SECONDS}s or more (aim ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max}s).` };
  }
  const spoken = vo != null ? vo : dur;
  if (words != null && spoken != null) {
    const wps = words / spoken;
    const ok = wps <= SHORT_MAX_WORDS_PER_SECOND;
    const over = ok ? null : paceOverLimitText(wps);
    out.pace = {
      ok,
      measured: over ? over.value : Math.min(round(wps), SHORT_MAX_WORDS_PER_SECOND),
      limit: SHORT_MAX_WORDS_PER_SECOND,
      reason: over ? `The voice speaks ${words} words in ${spoken.toFixed(2)}s (${over.text} words a second); the limit is ${SHORT_MAX_WORDS_PER_SECOND}.` : "OK"
    };
  }
  if (scene != null) {
    const ok = scene >= SHORT_MIN_SCENE_SECONDS;
    out.scene = { ok, measured: round(scene), limit: SHORT_MIN_SCENE_SECONDS, reason: ok ? "OK" : `A scene lasts only ${scene.toFixed(2)}s; every scene stays on screen ${SHORT_MIN_SCENE_SECONDS}s or more.` };
  }
  return out;
}
function voiceoverScriptOf(aiMeta) {
  var _a2, _b;
  const m = aiMeta || {};
  const obj2 = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : void 0;
  const post = obj2(m.post);
  const candidates = [obj2(m.storyboard), obj2(post == null ? void 0 : post.storyboard), obj2((_a2 = obj2(post == null ? void 0 : post.visual)) == null ? void 0 : _a2.storyboard), obj2((_b = obj2(m.visual)) == null ? void 0 : _b.storyboard)];
  for (const sb of candidates) {
    const vo = typeof (sb == null ? void 0 : sb.voiceover) === "string" ? sb.voiceover.trim() : "";
    if (vo) return vo;
  }
  return typeof m.voiceover === "string" ? m.voiceover.trim() : "";
}
var SHORT_SCRIPT_RETRY_STEPS = [
  { step: 1, label: "Lengthen the script to 85 to 100 words (same idea, more detail and a fuller example)", mode: "lengthen", minWords: 85, maxWords: 100 },
  { step: 2, label: "Plan more scenes and write 90 to 110 words to fill them, natural voice speed", mode: "more-scenes", minWords: 90, maxWords: 110 },
  { step: 3, label: "Rewrite the script from a fresh angle at 80 to 100 words", mode: "fresh-angle", minWords: 80, maxWords: 100 }
];

// src/preflight/content-checks.ts
var ALL2 = ["post-text", "image", "video"];
var pass2 = (reason = "OK") => ({ pass: true, reason });
var skip2 = (reason) => ({ pass: true, skipped: true, reason });
var DEFAULT_NO_EMOJI_CHANNELS = ["linkedin", "google_business", "facebook"];
function channelOf(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function readerText(post) {
  const meta = post.aiMeta || {};
  return [post.caption, post.title, typeof meta.overlayText === "string" ? meta.overlayText : ""].filter(Boolean).join("\n");
}
function stripUrls(text2) {
  return String(text2 || "").replace(/https?:\/\/\S+/g, " ");
}
function hashtagsIn(text2) {
  return stripUrls(text2).match(/[#＃][\p{L}\p{N}_]+/gu) || [];
}
function isHashtagLine(line) {
  const t = line.trim();
  return Boolean(t) && /^([#＃][\p{L}\p{N}_]+[\s,]*)+$/u.test(t);
}
function hashtagDuplicates(text2) {
  const seen = /* @__PURE__ */ new Map();
  for (const tag of hashtagsIn(text2)) {
    const k = tag.slice(1).toLowerCase();
    seen.set(k, (seen.get(k) || 0) + 1);
  }
  const repeated = [...seen.entries()].filter(([, n]) => n > 1).map(([k]) => `#${k}`);
  let blocks = 0;
  let inBlock = false;
  for (const line of String(text2 || "").split("\n")) {
    const tagLine = isHashtagLine(line);
    const trailing = !tagLine && /([#＃][\p{L}\p{N}_]+\s*){3,}$/u.test(line.trim());
    if (tagLine || trailing) {
      if (!inBlock) blocks += 1;
      inBlock = tagLine;
    } else if (line.trim()) inBlock = false;
  }
  return { repeated, blocks };
}
function dedupeHashtags(text2) {
  const seen = /* @__PURE__ */ new Set();
  const lines = String(text2 || "").split("\n");
  const blockTags = [];
  const out = [];
  for (const line of lines) {
    if (isHashtagLine(line)) {
      for (const tag of hashtagsIn(line)) blockTags.push(tag);
      continue;
    }
    const parts = line.split(/(https?:\/\/\S+)/g);
    const kept = parts.map((part) => {
      if (/^https?:\/\//.test(part)) return part;
      const m = part.match(/((?:\s*[#＃][\p{L}\p{N}_]+){3,})\s*$/u);
      let body2 = part;
      if (m) {
        for (const tag of hashtagsIn(m[1])) blockTags.push(tag);
        body2 = part.slice(0, part.length - m[0].length);
      }
      return body2.replace(/(^|\s)([#＃][\p{L}\p{N}_]+)/gu, (all, pre, tag) => {
        const k = tag.slice(1).toLowerCase();
        if (seen.has(k)) return pre;
        seen.add(k);
        return all;
      });
    }).join("");
    out.push(kept.replace(/[ \t]{2,}/g, " ").replace(/[ \t]+$/g, ""));
  }
  const block = [];
  for (const tag of blockTags) {
    const k = tag.slice(1).toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    block.push(tag);
  }
  let body = out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  if (block.length) body = `${body}

${block.join(" ")}`;
  return body.trim();
}
var hashtagDuplicatesCheck = {
  id: "text.hashtag-duplicates",
  version: 1,
  title: "No repeated hashtags or hashtag block",
  appliesTo: { kinds: ALL2 },
  run(input) {
    const { repeated, blocks } = hashtagDuplicates(input.post.caption);
    if (!repeated.length && blocks <= 1) return pass2();
    const parts = [];
    if (repeated.length) parts.push(`${repeated.join(" ")} used more than once`);
    if (blocks > 1) parts.push(`${blocks} hashtag blocks`);
    return { pass: false, measured: parts.join("; "), limit: "each hashtag once, one block", reason: `The caption repeats hashtags: ${parts.join("; ")}.`, blocker: "source-material" };
  },
  howToPass: "Each hashtag appears once, and the caption has at most one hashtag block (at the end).",
  manualFix: "Delete the repeated hashtags so one block of unique hashtags is left at the end of the caption.",
  ladder: [
    { label: "Remove repeated hashtags in code and fold them into one block", directives: [{ kind: "text", set: { dedupeHashtags: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with one hashtag block", directives: [{ kind: "text", set: { rewrite: "hashtags-once" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function termRegex(term) {
  const t = String(term || "").trim();
  const caps = t.length > 1 && t === t.toUpperCase() && /[A-Z]/.test(t);
  return new RegExp(`(?<![\\p{L}\\p{N}_#\uFF03])${escapeRe(t)}(?![\\p{L}\\p{N}_])`, caps ? "gu" : "giu");
}
function findBannedWords(text2, words) {
  const hay = stripUrls(text2);
  const out = [];
  for (const w of words || []) {
    if (!String(w || "").trim()) continue;
    const re = termRegex(w);
    const m = re.exec(hay);
    const caps = w === w.toUpperCase();
    const tagHit = !caps ? hashtagsIn(hay).find((t) => t.slice(1).toLowerCase().includes(w.toLowerCase())) : void 0;
    if (m) out.push({ term: w, excerpt: hay.slice(Math.max(0, m.index - 25), m.index + w.length + 25).replace(/\s+/g, " ").trim() });
    else if (tagHit) out.push({ term: w, excerpt: tagHit });
  }
  return out;
}
function dropSentencesWith(text2, has) {
  return String(text2 || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).map((s) => isHashtagLine(s) ? s.split(/\s+/).filter((t) => !has(t)).join(" ") : s).filter((s) => !has(s) || isHashtagLine(s)).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}
var bannedWordsCheck = {
  id: "text.banned-words",
  version: 1,
  title: "No banned words",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    const words = (_a2 = input.brand) == null ? void 0 : _a2.bannedWords;
    if (!(words == null ? void 0 : words.length)) return pass2("No banned words for this brand.");
    const hits = findBannedWords(readerText(input.post), words);
    if (!hits.length) return pass2();
    return {
      pass: false,
      measured: hits.map((h) => h.term).join(", "),
      limit: "none",
      reason: `Banned word${hits.length > 1 ? "s" : ""} in the post: ${hits.map((h) => `"${h.term}" ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "None of the brand's banned words (for AuraFlux: viral, AI) appear in the caption, title, hashtags or on-image text.",
  manualFix: "Rewrite the sentence without the word (say what the feature does instead), and remove any hashtag that contains it.",
  ladder: [
    { label: "Rewrite the copy avoiding the banned words", directives: [{ kind: "text", set: { rewrite: "avoid-banned-words" } }], blocker: "missing-generator-option" },
    { label: "Drop every sentence and hashtag that uses a banned word", directives: [{ kind: "text", set: { dropBannedWordSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var EMOJI_RE = new RegExp("(?:\\p{Extended_Pictographic}|\\p{Regional_Indicator})(?:\uFE0F|\u200D(?:\\p{Extended_Pictographic})|[\\u{1F3FB}-\\u{1F3FF}])*", "gu");
function findEmoji(text2) {
  return (String(text2 || "").match(EMOJI_RE) || []).filter((e) => !/^[©®™]$/.test(e));
}
function stripEmoji(text2) {
  return String(text2 || "").replace(EMOJI_RE, (e) => /^[©®™]$/.test(e) ? e : "").replace(/️/g, "").replace(/[ \t]{2,}/g, " ").replace(/[ \t]+([.!?,])/g, "$1").replace(/[ \t]+\n/g, "\n").trim();
}
function noEmojiChannelsOf(input) {
  var _a2, _b;
  return (_b = (_a2 = input.brand) == null ? void 0 : _a2.noEmojiChannels) != null ? _b : DEFAULT_NO_EMOJI_CHANNELS;
}
var emojiPolicyCheck = {
  id: "text.emoji-policy",
  version: 1,
  title: "Emoji policy for the channel",
  appliesTo: { kinds: ALL2 },
  run(input) {
    const ch = channelOf(input.post);
    const banned = noEmojiChannelsOf(input).map((c) => socialChannelOf(c) || c.toLowerCase());
    if (!banned.includes(ch)) return pass2(`Emoji are allowed on ${ch}.`);
    const found = findEmoji(readerText(input.post));
    if (!found.length) return pass2();
    return { pass: false, measured: found.join(" "), limit: "no emoji", reason: `${found.length} emoji (${found.slice(0, 6).join(" ")}) on ${ch}, where this brand posts no emoji.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "No emoji in the caption or title on channels the brand keeps emoji-free (LinkedIn, Google Business and Facebook unless the brand rules say otherwise).",
  manualFix: "Delete the emoji from the caption and title.",
  ladder: [
    { label: "Strip the emoji in code", directives: [{ kind: "text", set: { stripEmoji: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with no emoji", directives: [{ kind: "text", set: { rewrite: "no-emoji" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function findComingSoonClaims(text2, claims) {
  const hay = stripUrls(text2);
  const out = [];
  for (const c of claims || []) {
    for (const src of c.patterns) {
      let re;
      try {
        re = new RegExp(src, "iu");
      } catch (e) {
        continue;
      }
      const m = re.exec(hay);
      if (m) {
        out.push({ feature: c.feature, excerpt: hay.slice(Math.max(0, m.index - 25), m.index + m[0].length + 25).replace(/\s+/g, " ").trim() });
        break;
      }
    }
  }
  return out;
}
var productFactsCheck = {
  id: "claims.product-facts",
  version: 1,
  title: "Claims match the product facts (nothing coming soon promoted as live)",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    const claims = (_a2 = input.brand) == null ? void 0 : _a2.comingSoonClaims;
    if (!(claims == null ? void 0 : claims.length)) return pass2("Nothing is coming soon for this brand.");
    const hits = findComingSoonClaims(readerText(input.post), claims);
    if (!hits.length) return pass2();
    return {
      pass: false,
      measured: hits.map((h) => h.feature).join(", "),
      limit: "only live features",
      reason: `The copy promotes ${hits.map((h) => `${h.feature} ("${h.excerpt}")`).join("; ")}, which the product facts list as coming soon.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "The copy only promises what the product does today. Features the product facts list as coming soon (for AuraFlux: Instagram and Reels publishing) are not promoted.",
  manualFix: "Remove the sentence that promises the coming-soon feature, or name only the live channels (YouTube and TikTok on AuraFlux).",
  ladder: [
    { label: "Rewrite the copy to name only live features", directives: [{ kind: "text", set: { rewrite: "live-features-only" } }], blocker: "missing-generator-option" },
    { label: "Drop every sentence that promotes a coming-soon feature", directives: [{ kind: "text", set: { dropComingSoonSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function imageOf(post) {
  var _a2;
  return String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
}
function retiredUiMatch(post, ui) {
  if (!ui) return "";
  const meta = post.aiMeta || {};
  const urls = [imageOf(post), typeof meta.imageSourceUrl === "string" ? meta.imageSourceUrl : "", typeof meta.galleryUrl === "string" ? meta.galleryUrl : ""].map((u) => String(u || "").split("?")[0].toLowerCase()).filter(Boolean);
  for (const f of ui.retiredFiles || []) {
    const needle = String(f || "").toLowerCase();
    if (needle && urls.some((u) => u.includes(needle))) return `the image comes from ${needle}, a gallery still of a retired screen`;
  }
  const alt = [meta.imageAlt, meta.galleryAlt, meta.imageCaption].filter((v) => typeof v === "string").join(" ").toLowerCase();
  for (const r of ui.retired) {
    if (r && alt.includes(r.toLowerCase())) return `the image is described as "${r}", which is a retired screen`;
  }
  return "";
}
function visionFor(input) {
  var _a2;
  const v = (_a2 = input.facts) == null ? void 0 : _a2.imageVision;
  if (!v) return v;
  return v.url && v.url.split("?")[0] !== imageOf(input.post).split("?")[0] ? void 0 : v;
}
function isImagePost(post) {
  return Boolean(imageOf(post)) && !post.videoUrl;
}
var currentUiCheck = {
  id: "image.current-ui",
  version: 1,
  title: "App screenshots show the current UI",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2, _b;
    if (!isImagePost(input.post)) return pass2("Not an image post.");
    const ui = (_a2 = input.brand) == null ? void 0 : _a2.currentUi;
    const retired = retiredUiMatch(input.post, ui);
    if (retired) return { pass: false, measured: "retired screen", limit: `current UI${(ui == null ? void 0 : ui.version) ? ` ${ui.version}` : ""}`, reason: `Outdated app screenshot: ${retired}.`, blocker: "missing-asset" };
    if (input.stage === "draft") return skip2("Images are checked at Approve.");
    const v = visionFor(input);
    if (!v) {
      if (((_b = input.brand) == null ? void 0 : _b.requireImageVision) && ui) {
        return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be checked against the current UI (the vision check did not run).", blocker: "unknown" };
      }
      return skip2("Image not checked against the UI.");
    }
    if (!v.outdatedUi) return pass2();
    return { pass: false, measured: "outdated UI", limit: `current UI${(ui == null ? void 0 : ui.version) ? ` ${ui.version}` : ""}`, reason: `Outdated app screenshot: ${v.outdatedReason || "it shows screens that are no longer in the app"}.`, blocker: "missing-asset" };
  },
  howToPass: 'Any app screenshot in the image shows the app as it is today (current navigation, no retired screens or buttons such as the old "Create a video" wizard, "Start production" or the old Help/Assist header).',
  manualFix: "Replace the image with a current gallery still (or take a new screenshot of the current app), then preflight again.",
  ladder: [
    { label: "Pick another gallery image that shows the current UI", directives: [{ kind: "image", set: { source: "gallery", avoid: "outdated-ui" } }], blocker: "missing-asset" },
    { label: "Make a new image (no app screenshot)", directives: [{ kind: "image", set: { source: "generate" } }], blocker: "missing-generator-option" },
    { label: "Pick a gallery image at the exact channel size, current UI only", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "outdated-ui" } }], blocker: "missing-asset" }
  ]
};
var imageMatchesCaptionCheck = {
  id: "image.matches-caption",
  version: 1,
  title: "The image matches the caption's claims",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2;
    if (!isImagePost(input.post)) return pass2("Not an image post.");
    if (input.stage === "draft") return skip2("Images are checked at Approve.");
    const v = visionFor(input);
    if (!v) {
      if ((_a2 = input.brand) == null ? void 0 : _a2.requireImageVision) {
        return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be compared with the caption (the vision check did not run).", blocker: "unknown" };
      }
      return skip2("Image not compared with the caption.");
    }
    if (v.matchesCaption) return pass2();
    return { pass: false, measured: "mismatch", limit: "image shows what the caption says", reason: `The image does not match the caption: ${v.mismatchReason || "it shows something the caption does not describe"}.`, blocker: "source-material" };
  },
  howToPass: "The image shows the feature or moment the caption talks about (a caption about Shorts from live streams shows that flow, not an unrelated screen).",
  manualFix: "Pick a gallery image of the feature the caption names, or rewrite the caption to describe the image.",
  ladder: [
    { label: "Pick a gallery image that matches the caption", directives: [{ kind: "image", set: { source: "gallery", avoid: "caption-mismatch" } }], blocker: "missing-asset" },
    { label: "Rewrite the caption to describe what the image shows", directives: [{ kind: "text", set: { rewrite: "match-image" } }], blocker: "missing-generator-option" },
    { label: "Make a new image for the caption", directives: [{ kind: "image", set: { source: "generate" } }], blocker: "missing-generator-option" }
  ]
};
var CONTENT_PREFLIGHT_CHECKS = [
  hashtagDuplicatesCheck,
  bannedWordsCheck,
  emojiPolicyCheck,
  productFactsCheck,
  currentUiCheck,
  imageMatchesCaptionCheck
];

// src/preflight/apply.ts
async function fetchThumbnail(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(2e4) });
  if (!res.ok) throw new Error(`Thumbnail could not be read (HTTP ${res.status}).`);
  return new Uint8Array(await res.arrayBuffer());
}
function truncateAtWord(text2, max) {
  const t = String(text2 || "").replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max + 1);
  const at = cut.lastIndexOf(" ");
  const base = (at > max * 0.5 ? cut.slice(0, at) : t.slice(0, max)).trim();
  return base.replace(/[\s,;:\-–—|/]+$/, "").trim();
}
function youtubeTitleFromCaption(caption, max = 70) {
  var _a2;
  const first = String(caption || "").split("\n").map((l) => l.trim()).find((l) => stripHashtags(l)) || "";
  const line = stripHashtags(first);
  const sentence = ((_a2 = line.match(/^.+?[.!?…](?=\s|$)/u)) == null ? void 0 : _a2[0]) || line;
  return truncateAtWord(sentence, max).replace(/[\s.!?…]+$/u, "").trim();
}
function socialCodeFixBodyProblem(channel, before, after, opts = {}) {
  const ch = socialChannelOf(channel) || channel;
  const rule = SOCIAL_CHANNEL_RULES[ch];
  const label = (rule == null ? void 0 : rule.label) || channel;
  const b = String(before || "");
  const a = String(after || "");
  const tags = (t) => new Set((stripHashtagsOff(t).match(/[#＃][\p{L}\p{N}_]+/gu) || []).map((x) => x.slice(1).toLowerCase()));
  const overMax = Boolean((rule == null ? void 0 : rule.captionMax) && b.length > rule.captionMax);
  if (ch !== "google_business" && !opts.allowSentenceDrops && !overMax) {
    const kept = tags(a);
    const dropped = [...tags(b)].filter((t) => !kept.has(t));
    if (dropped.length) return `The code fix dropped hashtags ${dropped.map((t) => `#${t}`).join(" ")}, and ${label} allows hashtags.`;
  }
  if (a.length >= b.length || opts.allowSentenceDrops) return null;
  const base = ch === "google_business" ? stripHashtags(b) : b;
  const max = rule == null ? void 0 : rule.captionMax;
  if (max && base.length > max) {
    if (a.length >= max - 40) return null;
    return `The code fix cut the body to ${a.length} characters; ${label} only needs it at ${max} or fewer.`;
  }
  if (a === base) return null;
  return `The code fix shortened the body from ${b.length} to ${a.length} characters, and it was within ${label}'s limit${max ? ` of ${max}` : ""}.`;
}
function stripHashtagsOff(text2) {
  return String(text2 || "").split(/(https?:\/\/\S+)/g).filter((part) => !/^https?:\/\//.test(part)).join(" ");
}
function stripHashtags(text2) {
  return String(text2 || "").split(/(https?:\/\/\S+)/g).map((part) => /^https?:\/\//.test(part) ? part : part.replace(/(^|\s)[#＃][\p{L}\p{N}_]+/gu, "$1")).join("").replace(/[ \t]{2,}/g, " ").replace(/[ \t]+\n/g, "\n").trim();
}
function dropBannedSentences(text2) {
  return String(text2 || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).filter((s) => !findBannedPavilionMarketingTerms(s).length).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}
function nextFreeDay(post, siblings, startDays, timeZone = "America/New_York", notBefore = Number.NEGATIVE_INFINITY) {
  const t = Date.parse(String(post.scheduledAt || ""));
  if (!Number.isFinite(t)) return null;
  const ch = socialChannelOf(post.channel) || post.channel;
  const rows = siblings.map((s) => __spreadProps(__spreadValues({}, s), { channel: socialChannelOf(s.channel) || s.channel }));
  const taken = socialChannelDaysTaken(rows, { id: post.id, channel: ch }, { timeZone });
  for (let d2 = startDays; d2 < startDays + 60; d2++) {
    const next = t + d2 * 864e5;
    if (next <= notBefore) continue;
    if (!taken.has(socialSlotDayKey(new Date(next), timeZone))) return new Date(next).toISOString();
  }
  return null;
}
function postScriptWords(post) {
  const m = post.aiMeta || {};
  const script = typeof m.voiceoverScript === "string" && m.voiceoverScript.trim() ? m.voiceoverScript : voiceoverScriptOf(m);
  return countScriptWords(script) || (Number(m.voiceoverWords) > 0 ? Number(m.voiceoverWords) : 0);
}
function revoiceRefusal(d2, post) {
  if (d2.kind !== "video" || d2.set.revoice !== "script-out-of-band") return null;
  const words = postScriptWords(post);
  if (!words || words < SHORT_SCRIPT_WORDS.min || words > SHORT_SCRIPT_WORDS.max) return null;
  return {
    directive: d2,
    reason: `The script is ${words} words, inside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max}, so the words are not the problem: no rewrite and no new voice call.`,
    blocker: "source-material"
  };
}
function socialDirectiveSupport(d2, hooks = {}, post) {
  const s = d2.set;
  if (post) {
    const refused = revoiceRefusal(d2, post);
    if (refused) return refused;
  }
  const need = (has, what) => has ? null : nohook(d2, what);
  switch (d2.kind) {
    case "text":
      if (s.titleTruncate === "word" || s.stripHashtags || s.trimToChannelMax || s.dropOffBrandSentences || s.dropBannedSentences || s.restoreBody) return null;
      if (s.dedupeHashtags || s.stripEmoji || s.dropBannedWordSentences || s.dropComingSoonSentences) return null;
      return need(hooks.rewriteText, "copy rewrite (Write with limits)");
    case "link":
    case "schedule":
      return null;
    case "post":
      return null;
    case "video":
      if (s.promote || s.reupload) return need(hooks.promoteMedia, s.reupload ? "media re-upload" : "move-to-approved-path");
      if (s.uniqueFile) return need(hooks.copyVideo, "copy-video-to-its-own-file");
      return need(hooks.renderVideo, "Make video");
    case "image":
      if (s.source === "gallery") return need(hooks.pickGalleryImage, "gallery pick");
      if (s.source === "generate") return need(hooks.generateImage, "new image");
      if (s.addCaption) return need(hooks.addCaption, "Add caption");
      if (s.refit) return need(hooks.refitImage, "Refit to platform canvas");
      return null;
    case "publish":
      if (s.hold) return null;
      return need(hooks.readBackPublish, s.readBack === "channel-search" ? "channel search" : "publish read-back");
    case "thumbnail":
      return need(hooks.fixThumbnail || hooks.storeThumbnail, "thumbnail store (storeThumbnail) for the recompress / resize ladder");
    default:
      return null;
  }
}
var VIDEO_FILE = /\.(mp4|mov|m4v|webm)(\?|#|$)/i;
var VIDEO_FORMATS = /* @__PURE__ */ new Set(["video", "short", "reel", "story"]);
function formatMediaMisfit(post, format) {
  var _a2;
  const ch = socialChannelOf(post.channel) || post.channel;
  const label = ((_a2 = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _a2.label) || String(post.channel);
  if (VIDEO_FORMATS.has(format)) return "";
  const hasVideo = Boolean(String(post.videoUrl || "").trim()) || (post.imageUrls || []).some((u) => VIDEO_FILE.test(String(u)));
  if (hasVideo) return `The attached video does not fit a ${label} ${format} post (text and an image). Attach an image instead, then run preflight again.`;
  return "";
}
var nohook = (directive, what) => ({
  directive,
  reason: `This desk has no ${what} option wired for preflight retries.`,
  blocker: "missing-generator-option"
});
async function applySocialDirectives(input, directives, hooks = {}, opts = {}) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w;
  let post = __spreadProps(__spreadValues({}, input.post), { imageUrls: [...input.post.imageUrls || []] });
  const unsupported = [];
  const applied = [];
  const facts = {};
  const merge = (p) => {
    if (p) post = __spreadProps(__spreadValues(__spreadValues({}, post), p), { imageUrls: p.imageUrls ? [...p.imageUrls] : post.imageUrls });
  };
  const ch = socialChannelOf(post.channel) || post.channel;
  const videoSet = {};
  const videoDirs = [];
  for (const d2 of directives) {
    const s = d2.set;
    if (d2.kind === "text") {
      if (s.titleTruncate === "word") {
        const max = Number(s.titleMax) || 70;
        if (post.title) {
          post.title = truncateAtWord(post.title, max);
          applied.push("title truncated at a word boundary");
        } else {
          const derived = youtubeTitleFromCaption(post.caption, max);
          if (!derived) {
            unsupported.push({ directive: d2, reason: "The post has no title and no caption sentence to take one from. Add a title.", blocker: "source-material" });
            continue;
          }
          post.title = derived;
          applied.push("title set from the caption's first sentence (caption unchanged)");
        }
      } else if (s.restoreBody) {
        const stored = (_a2 = input.facts) == null ? void 0 : _a2.storedBody;
        if (typeof stored !== "string") {
          unsupported.push({ directive: d2, reason: "The desk did not pass the stored body.", blocker: "channel-or-brand-rule" });
          continue;
        }
        post.caption = stored;
        applied.push("stored body put back");
      } else if (s.stripHashtags || s.trimToChannelMax) {
        let next = post.caption;
        if (s.stripHashtags && ch === "google_business") next = stripHashtags(next);
        const max = (_b = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _b.captionMax;
        if (s.trimToChannelMax && max && next.length > max) next = truncateAtWord(next, max);
        if (next === post.caption) {
          unsupported.push({
            directive: d2,
            reason: `Nothing to strip or trim: ${((_c = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _c.label) || ch} allows hashtags and the caption is within its limit.`,
            blocker: "channel-or-brand-rule"
          });
          continue;
        }
        const problem = socialCodeFixBodyProblem(ch, post.caption, next);
        if (problem) {
          unsupported.push({ directive: d2, reason: problem, blocker: "channel-or-brand-rule" });
          continue;
        }
        post.caption = next;
        applied.push(ch === "google_business" && s.stripHashtags ? "hashtags stripped (Google Business)" : `caption trimmed to the ${max}-character limit`);
      } else if (s.dropOffBrandSentences) {
        const rules = { brandKey: (_d = input.brand) == null ? void 0 : _d.brandKey, ownTerms: (_e = input.brand) == null ? void 0 : _e.brandOwnTerms, otherBrands: (_f = input.brand) == null ? void 0 : _f.brandOtherBrands };
        post.caption = dropOffBrandSentences(post.caption, rules);
        facts.sentenceDropApplied = true;
        if (post.title && findOffBrandTerms(post.title, rules).length) post.title = "";
        applied.push("sentences with another brand's terms dropped");
      } else if (s.dedupeHashtags) {
        const next = dedupeHashtags(post.caption);
        if (next === post.caption) {
          unsupported.push({ directive: d2, reason: "No repeated hashtag to remove in code.", blocker: "source-material" });
          continue;
        }
        post.caption = next;
        applied.push("repeated hashtags removed (one block kept)");
      } else if (s.stripEmoji) {
        const before = post.caption;
        post.caption = stripEmoji(post.caption);
        if (post.title && findEmoji(post.title).length) post.title = stripEmoji(post.title);
        if (post.caption === before) {
          unsupported.push({ directive: d2, reason: "No emoji to strip in the caption.", blocker: "source-material" });
          continue;
        }
        facts.sentenceDropApplied = true;
        applied.push("emoji stripped");
      } else if (s.dropBannedWordSentences) {
        const words = ((_g = input.brand) == null ? void 0 : _g.bannedWords) || [];
        const has = (t) => findBannedWords(t, words).length > 0;
        post.caption = dropSentencesWith(post.caption, has);
        if (post.title && has(post.title)) post.title = "";
        facts.sentenceDropApplied = true;
        applied.push("sentences and hashtags with banned words dropped");
      } else if (s.dropComingSoonSentences) {
        const claims = ((_h = input.brand) == null ? void 0 : _h.comingSoonClaims) || [];
        const has = (t) => findComingSoonClaims(t, claims).length > 0;
        post.caption = dropSentencesWith(post.caption, has);
        if (post.title && has(post.title)) post.title = "";
        facts.sentenceDropApplied = true;
        applied.push("sentences promoting coming-soon features dropped");
      } else if (s.dropBannedSentences) {
        post.caption = dropBannedSentences(post.caption);
        facts.sentenceDropApplied = true;
        if (post.title && findBannedPavilionMarketingTerms(post.title).length) post.title = "";
        applied.push("sentences with banned names dropped");
      } else if (hooks.rewriteText) {
        const text2 = `${post.caption}
${post.title || ""}`;
        const avoidTerms = s.rewrite === "avoid-banned-terms" ? findBannedPavilionMarketingTerms(text2).map((h) => h.term) : s.rewrite === "avoid-banned-words" ? findBannedWords(text2, (_i = input.brand) == null ? void 0 : _i.bannedWords).map((h) => h.term) : s.rewrite === "live-features-only" ? findComingSoonClaims(text2, (_j = input.brand) == null ? void 0 : _j.comingSoonClaims).map((h) => h.feature) : s.rewrite === "brand-fit" || s.rewrite === "brand-fresh" ? findOffBrandTerms(text2, { brandKey: (_k = input.brand) == null ? void 0 : _k.brandKey, ownTerms: (_l = input.brand) == null ? void 0 : _l.brandOwnTerms, otherBrands: (_m = input.brand) == null ? void 0 : _m.brandOtherBrands }).map((h) => h.term) : void 0;
        merge(
          await hooks.rewriteText(post, {
            field: s.field === "title" ? "title" : s.field === "caption" ? "caption" : void 0,
            titleMax: typeof s.titleMax === "number" ? s.titleMax : void 0,
            titleTemplate: typeof s.titleTemplate === "string" ? s.titleTemplate : void 0,
            rewrite: typeof s.rewrite === "string" ? s.rewrite : void 0,
            avoidTerms
          })
        );
        applied.push("copy regenerated");
      } else unsupported.push(nohook(d2, "copy rewrite (Write with limits)"));
    } else if (d2.kind === "link") {
      const link = String(post.linkUrl || "").trim();
      if (s.drop) {
        post.linkUrl = "";
        applied.push("link dropped");
        continue;
      }
      let target = link;
      if (s.replace === "brand-home") {
        if (!((_n = input.brand) == null ? void 0 : _n.homeUrl)) {
          unsupported.push({ directive: d2, reason: "No brand home page is set for this desk.", blocker: "missing-asset" });
          continue;
        }
        target = input.brand.homeUrl;
      }
      if (s.addUtm && target) {
        target = withSocialUtm(target, { channel: ch, campaign: ((_o = input.brand) == null ? void 0 : _o.utmCampaign) || "staff", content: post.id });
      }
      post.linkUrl = target;
      applied.push("link tagged");
    } else if (d2.kind === "schedule") {
      const tz = ((_p = input.brand) == null ? void 0 : _p.timeZone) || "America/New_York";
      if (s.clear) {
        post.scheduledAt = null;
        applied.push("time cleared");
      } else {
        const at = nextFreeDay(post, input.siblings || [], s.shift === "next-free-week" ? 7 : 1, tz, opts.now);
        if (!at) unsupported.push({ directive: d2, reason: "No free day for this channel in the next 60 days.", blocker: "channel-or-brand-rule" });
        else {
          post.scheduledAt = at;
          applied.push(`moved to ${at.slice(0, 10)}`);
        }
      }
    } else if (d2.kind === "post") {
      if (s.format === "channel-default") {
        if (hooks.conformFormat) {
          const r = await hooks.conformFormat(post);
          if (r && "unsupported" in r && typeof r.unsupported === "string") {
            unsupported.push({ directive: d2, reason: r.unsupported, blocker: (_q = r.blocker) != null ? _q : "missing-asset" });
            continue;
          }
          merge(r);
          applied.push("format converted");
        } else {
          const fmt = (_s = (_r = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _r.formats) == null ? void 0 : _s[0];
          if ((_u = (_t = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _t.formats) == null ? void 0 : _u.includes(post.format)) {
            unsupported.push({ directive: d2, reason: `The post is already in a format ${SOCIAL_CHANNEL_RULES[ch].label} takes, so a format change cannot fix it.`, blocker: "channel-or-brand-rule" });
            continue;
          }
          const misfit = fmt && fmt !== post.format ? formatMediaMisfit(post, fmt) : "";
          if (misfit) unsupported.push({ directive: d2, reason: misfit, blocker: "missing-asset" });
          else if (fmt && fmt !== post.format) {
            post.format = fmt;
            applied.push(`format converted to ${fmt}`);
          } else unsupported.push({ directive: d2, reason: "The post is already in the channel default format.", blocker: "channel-or-brand-rule" });
        }
      } else if (hooks.retarget) merge(await hooks.retarget(post, String(s.retarget || s.hold || "")));
      else unsupported.push({ directive: d2, reason: "Moving a post to another channel needs an operator (a channel or brand rule).", blocker: "channel-or-brand-rule" });
    } else if (d2.kind === "video") {
      if (s.promote || s.reupload) {
        if (hooks.promoteMedia) merge(await hooks.promoteMedia(post, s.reupload ? "reupload" : "approved"));
        else unsupported.push(nohook(d2, s.reupload ? "media re-upload" : "move-to-approved-path"));
      } else if (s.uniqueFile) {
        if (hooks.copyVideo) merge(await hooks.copyVideo(post));
        else unsupported.push(nohook(d2, "copy-video-to-its-own-file"));
      } else {
        const refused = revoiceRefusal(d2, post);
        if (refused) {
          unsupported.push(refused);
          continue;
        }
        Object.assign(videoSet, s);
        videoDirs.push(d2);
      }
    } else if (d2.kind === "image") {
      if (s.source === "gallery") {
        if (hooks.pickGalleryImage) merge(await hooks.pickGalleryImage(post, { exactSize: s.exactSize === true, avoid: typeof s.avoid === "string" ? s.avoid : void 0 }));
        else unsupported.push(nohook(d2, "gallery pick"));
      } else if (s.source === "generate") {
        if (hooks.generateImage) merge(await hooks.generateImage(post, { exactSize: s.exactSize === true, addCaption: s.addCaption === true }));
        else unsupported.push({ directive: d2, reason: "Generating a new image is off for this desk.", blocker: "missing-generator-option" });
      } else if (s.addCaption) {
        if (s.refit && hooks.refitImage) merge(await hooks.refitImage(post, "canvas"));
        if (hooks.addCaption) merge(await hooks.addCaption(post, { refit: s.refit === "canvas" }));
        else unsupported.push(nohook(d2, "Add caption"));
      } else if (s.refit) {
        if (hooks.refitImage) merge(await hooks.refitImage(post, s.refit === "framed" ? "framed" : "canvas"));
        else unsupported.push(nohook(d2, "Refit to platform canvas"));
      } else if (s.drop === "unconfirmed") {
        unsupported.push({ directive: d2, reason: "A person confirms the suggested image or picks one from the gallery (Confirm or Gallery on the post).", blocker: "missing-asset" });
      } else unsupported.push(nohook(d2, `image ${JSON.stringify(s)}`));
    } else if (d2.kind === "publish") {
      if (s.hold) {
        unsupported.push({ directive: d2, reason: "Held as Not verified: a person checks the channel (sending again could post twice).", blocker: "account-or-connection" });
      } else if (hooks.readBackPublish) {
        const patch = await hooks.readBackPublish(post, s.readBack === "channel-search" ? "channel-search" : "platform");
        merge(patch);
        const proof = (_v = patch == null ? void 0 : patch.aiMeta) == null ? void 0 : _v.publishProof;
        if (proof) facts.publishProof = proof;
        applied.push(s.readBack === "channel-search" ? "searched the channel for the post" : "read the post back from the platform");
      } else unsupported.push(nohook(d2, s.readBack === "channel-search" ? "channel search" : "publish read-back"));
    } else if (d2.kind === "thumbnail") {
      const step2 = [1, 2, 3].includes(Number(s.step)) ? Number(s.step) : null;
      const thumbUrl = typeof ((_w = post.aiMeta) == null ? void 0 : _w.thumbnailUrl) === "string" ? String(post.aiMeta.thumbnailUrl) : "";
      if (hooks.fixThumbnail) {
        merge(
          await hooks.fixThumbnail(post, {
            step: step2 != null ? step2 : void 0,
            quality: typeof s.quality === "number" ? s.quality : void 0,
            resize: typeof s.resize === "string" ? s.resize : void 0,
            source: typeof s.source === "string" ? s.source : void 0,
            aggressive: s.aggressive === true
          })
        );
        applied.push(`thumbnail fixed by the desk (step ${step2 != null ? step2 : "?"})`);
      } else if (!hooks.storeThumbnail || !step2) {
        unsupported.push(nohook(d2, "thumbnail store (storeThumbnail) for the recompress / resize ladder"));
      } else if (!thumbUrl) {
        unsupported.push({ directive: d2, reason: "The post has no thumbnail URL to re-encode.", blocker: "missing-asset" });
      } else {
        const src = hooks.loadThumbnail ? await hooks.loadThumbnail(post, thumbUrl) : await fetchThumbnail(thumbUrl);
        let out;
        try {
          out = await remediateYouTubeThumbnail(src, step2, { sharp: hooks.thumbnailEncoder });
        } catch (err) {
          unsupported.push({ directive: d2, reason: err instanceof Error ? err.message : "Thumbnail re-encode failed.", blocker: "missing-generator-option" });
          continue;
        }
        merge(await hooks.storeThumbnail(post, { bytes: out.bytes, contentType: out.contentType, note: out.note }));
        facts.thumbnailBytes = out.bytes.byteLength;
        applied.push(out.note);
      }
    }
  }
  if (videoDirs.length) {
    if (!hooks.renderVideo) {
      for (const d2 of videoDirs) unsupported.push(nohook(d2, "Make video"));
    } else {
      const motion = {};
      if (typeof videoSet.supersample === "number") motion.supersample = videoSet.supersample;
      if (videoSet.kenBurns === "off") motion.mode = "gentle";
      if (videoSet.motion === "static") motion.mode = "static";
      const scriptMode = String(videoSet.script || "");
      const modes = ["lengthen", "more-scenes", "fresh-angle", "pauses"];
      const mode = modes.find((m) => m === scriptMode);
      const script = mode ? { mode, minWords: Number(videoSet.minWords) || 70, maxWords: Number(videoSet.maxWords) || 110 } : void 0;
      merge(
        await hooks.renderVideo(post, __spreadValues(__spreadValues(__spreadValues(__spreadValues({
          motion: Object.keys(motion).length ? motion : void 0,
          seed: videoSet.seed ? `${post.id}:${Date.now()}` : void 0,
          freshScript: videoSet.regenerate === "script"
        }, script ? { script } : {}), videoSet.voiceSpeed === "natural" ? { voiceSpeed: "natural" } : {}), videoSet.scenes === "fewer" || videoSet.scenes === "more" ? { scenes: videoSet.scenes } : {}), (videoSet.retime === "pauses" || videoSet.retime === "slower") && videoSet.regenerate !== "script" ? { retime: videoSet.retime } : {}))
      );
      applied.push("video made again");
    }
  }
  return { post, unsupported, applied, facts: Object.keys(facts).length ? facts : void 0 };
}

// src/pre-publish.ts
init_video_shake_policy();
function socialFixFieldFor(message) {
  const m = message.toLowerCase();
  if (m.includes("youtube title") || m === "youtube needs a title.") return "title";
  if (m.includes("thumbnail")) return "thumbnail";
  if (m.includes("publishing is not available")) return "channel";
  if (m.includes("does not support") || m.includes("post as a reel")) return "format";
  if (m.includes("private posts")) return "visibility";
  if (m.includes("not a public https url")) return "media";
  if (m.includes("needs a video") || m.includes("needs an image") || m.includes("take a video") || m.includes("at most") || m.includes("carousel") || m.includes("reel needs") || m.includes("story takes")) {
    return "media";
  }
  return "caption";
}
var MEDIA_FIELDS = ["media", "thumbnail"];
function socialHoldReason(flags, post) {
  if (!flags.length) return "";
  const parts = flags.map((f) => {
    if (f.message === "YouTube title is over 70 characters.") {
      const n = ((post == null ? void 0 : post.title) || "").replace(/\s+/g, " ").trim().length;
      return `YouTube title is over ${YOUTUBE_TITLE_MAX} characters${n ? ` (${n})` : ""}. Shorten the title.`;
    }
    return f.message;
  });
  return `Held: ${parts.join(" ")}`;
}
function prePublishCheck(post, opts = {}) {
  var _a2, _b, _c;
  const stage = (_a2 = opts.stage) != null ? _a2 : "publish";
  const link = ((_b = post.linkUrl) == null ? void 0 : _b.trim()) || "";
  let flags = validateSocialPost(post).map((message) => ({
    field: link && message === `${post.linkUrl} is not a public https URL.` ? "link" : socialFixFieldFor(message),
    message
  }));
  if (stage !== "publish") flags = flags.filter((f) => !MEDIA_FIELDS.includes(f.field));
  if (post.videoUrl && ((_c = post.videoShake) == null ? void 0 : _c.shaky)) flags.push({ field: "media", message: videoShakeMessage(post.videoShake) });
  if (post.imageOverlay === false && isTextImagePost(post)) flags.push({ field: "media", message: IMAGE_OVERLAY_MESSAGE });
  if (post.stillProblem && isTextImagePost(post)) flags.push({ field: "media", message: post.stillProblem });
  if (post.channel === "google_business") {
    const gbp = gbpSendText(post.caption);
    if (!gbp.ok) flags.push({ field: "caption", message: gbpHashtagMessage(gbp.tags) });
  }
  return { ok: flags.length === 0, flags, reason: socialHoldReason(flags, post) };
}
function captionTitleLine(caption) {
  return caption.split("\n").map((l) => l.trim()).find(Boolean) || "";
}
var _a;
var YOUTUBE_PLATFORM_TITLE_MAX = (_a = SOCIAL_CHANNEL_RULES.youtube.titleMax) != null ? _a : 100;

// src/render-version.ts
var SOCIAL_VIDEO_RENDER_VERSION = 2;
var SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF = "2026-11-29T23:22:27.000Z";
var envOf = () => typeof process !== "undefined" && process.env ? process.env : {};
function currentSocialRenderVersion(env = envOf()) {
  const n = Number(env.SOCIAL_VIDEO_RENDER_VERSION);
  return Number.isInteger(n) && n > 0 ? n : SOCIAL_VIDEO_RENDER_VERSION;
}
function cutoffMs(env) {
  const t = Date.parse(String(env.SOCIAL_VIDEO_RENDER_CUTOFF || SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF));
  return Number.isFinite(t) ? t : Date.parse(SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF);
}
function renderedByDesk(meta) {
  return Boolean(meta && (meta.videoCompositor || meta.videoGeneratedAt || meta.videoRenderVersion != null || meta.videoBeatManifest));
}
function socialRenderVersionOf(meta, env = envOf()) {
  const v = Number(meta == null ? void 0 : meta.videoRenderVersion);
  if (Number.isInteger(v) && v > 0) return v;
  const at = Date.parse(String((meta == null ? void 0 : meta.videoGeneratedAt) || ""));
  if (Number.isFinite(at)) return at >= cutoffMs(env) ? 2 : 1;
  return 1;
}
function socialVideoRenderOutdated(post, env = envOf()) {
  if (!(post == null ? void 0 : post.videoUrl)) return false;
  const meta = post.aiMeta && typeof post.aiMeta === "object" ? post.aiMeta : {};
  if (!renderedByDesk(meta)) return false;
  return socialRenderVersionOf(meta, env) < currentSocialRenderVersion(env);
}

// src/video/retention.ts
var UNAPPROVED_VIDEO_PREFIX = "staff-video/unapproved/";
var UNAPPROVED_VIDEO_RETENTION_MS = 14 * 24 * 60 * 60 * 1e3;
function videoObjectKey(url) {
  const raw = String(url || "").trim();
  if (!raw) return null;
  let path = raw;
  try {
    path = decodeURIComponent(new URL(raw).pathname);
  } catch (e) {
    try {
      path = decodeURIComponent(raw);
    } catch (e2) {
      path = raw;
    }
  }
  const at = path.indexOf("staff-video/");
  if (at < 0) return null;
  const key = path.slice(at).split("?")[0];
  if (key.includes("..")) return null;
  if (!/^staff-video\/(unapproved|approved)\/[a-zA-Z0-9._/-]+$/.test(key)) return null;
  return key;
}

// src/preflight/checks.ts
init_video_shake_policy();

// src/preflight/pace-checks.ts
var pass3 = (reason = "OK") => ({ pass: true, reason });
var skip3 = (reason) => ({ pass: true, skipped: true, reason });
function stampedVideoTiming(post) {
  var _a2, _b;
  if (!String(post.videoUrl || "").trim()) return null;
  const m = post.aiMeta || {};
  const num3 = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null;
  const durationSec = num3(m.videoDurationMs) != null ? num3(m.videoDurationMs) / 1e3 : null;
  const script = typeof m.voiceoverScript === "string" && m.voiceoverScript.trim() ? m.voiceoverScript : voiceoverScriptOf(m);
  const words = (_a2 = num3(m.voiceoverWords)) != null ? _a2 : countScriptWords(script) || null;
  const voiceoverSec = (_b = num3(m.voiceoverSeconds)) != null ? _b : num3(m.videoVoiceoverSeconds);
  const minSceneSec = num3(m.videoMinSceneSec);
  if (durationSec == null && voiceoverSec == null && minSceneSec == null) return null;
  return { durationSec, voiceoverSec, words, minSceneSec };
}
function socialPostIsShort(post) {
  const m = post.aiMeta || {};
  const w = Number(m.videoWidth);
  const h = Number(m.videoHeight);
  if (w > 0 && h > 0) return h > w;
  const aspect = typeof m.aspectRatio === "string" ? m.aspectRatio : void 0;
  const form = typeof m.videoForm === "string" ? m.videoForm : void 0;
  return isShortVideo({ aspectRatio: aspect, videoForm: form, format: post.format, channel: post.channel });
}
function verdictFor(input) {
  var _a2;
  if (!String(input.post.videoUrl || "").trim()) return { skip: "No video." };
  if (!socialPostIsShort(input.post)) return { skip: "Not a Short (long-form keeps its own 60 to 90 s rule)." };
  const t = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming;
  if (!t) return { skip: "Video timing not measured (no render stamp and ffmpeg could not read the file)." };
  return { verdict: shortPaceVerdict({ words: t.words, durationSec: t.durationSec, voiceoverSec: t.voiceoverSec, minSceneSec: t.minSceneSec }) };
}
var [LENGTHEN, MORE_SCENES, FRESH] = SHORT_SCRIPT_RETRY_STEPS;
var REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND = "script-out-of-band";
var scriptSet = (s) => ({ regenerate: "script", script: s.mode, minWords: s.minWords, maxWords: s.maxWords, voiceSpeed: "natural" });
var minDurationCheck = {
  id: "video.min-duration",
  version: 1,
  title: `Short runs ${SHORT_MIN_SECONDS} s or more`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." ? pass3(v.skip) : skip3(v.skip);
    const d2 = v.verdict.duration;
    if (!d2) return skip3("Video length not measured.");
    if (d2.ok) return pass3();
    return { pass: false, measured: (_a2 = d2.measured) != null ? _a2 : 0, limit: d2.limit, reason: d2.reason, blocker: "source-material" };
  },
  howToPass: `The Short runs ${SHORT_MIN_SECONDS} seconds or more, measured on the rendered video (aim ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} s): a ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} word script read at the voice's natural speed, with scenes planned to fill the time.`,
  manualFix: `Rewrite the voiceover to ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words (same idea, a concrete example), then Make video again. Never speed the voice up or pad with silence.`,
  ladder: [
    { label: LENGTHEN.label, directives: [{ kind: "video", set: scriptSet(LENGTHEN) }], blocker: "source-material" },
    { label: MORE_SCENES.label, directives: [{ kind: "video", set: __spreadProps(__spreadValues({}, scriptSet(MORE_SCENES)), { scenes: "more" }) }], blocker: "source-material" },
    { label: FRESH.label, directives: [{ kind: "video", set: scriptSet(FRESH) }], blocker: "source-material" }
  ]
};
var voicePaceCheck = {
  id: "video.voice-pace",
  version: 1,
  title: `Voice pace ${SHORT_MAX_WORDS_PER_SECOND} words a second or slower`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." ? pass3(v.skip) : skip3(v.skip);
    const p = v.verdict.pace;
    if (!p) return skip3("Voiceover words or length not measured.");
    if (p.ok) return pass3();
    return { pass: false, measured: (_a2 = p.measured) != null ? _a2 : 0, limit: p.limit, reason: p.reason, blocker: "source-material" };
  },
  howToPass: `The voice speaks ${SHORT_MAX_WORDS_PER_SECOND} words a second or slower over the measured voiceover: natural voice speed (1.0, no speed-up) and a script that fits the time.`,
  manualFix: `Make video again: the same voice is re-timed with wider pauses (no new voice call). Rewrite the script only when it is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words.`,
  ladder: [
    { label: "Re-time the same voice with wider pauses (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", retime: "pauses", voiceSpeed: "natural" } }], blocker: "source-material" },
    { label: "Re-time the same voice: wider pauses and playback up to 3% slower (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", retime: "slower", voiceSpeed: "natural" } }], blocker: "source-material" },
    {
      label: `Only when the script is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words: rewrite it in short sentences (75 to 90 words) and voice it once`,
      directives: [{ kind: "video", set: { regenerate: "script", script: "pauses", minWords: 75, maxWords: 90, voiceSpeed: "natural", revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND } }],
      blocker: "source-material"
    }
  ]
};
var sceneReadableCheck = {
  id: "video.scene-readable",
  version: 1,
  title: `Every scene ${SHORT_MIN_SCENE_SECONDS} s or longer`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." ? pass3(v.skip) : skip3(v.skip);
    const s = v.verdict.scene;
    if (!s) return skip3("Scene lengths not measured.");
    if (s.ok) return pass3();
    return { pass: false, measured: (_a2 = s.measured) != null ? _a2 : 0, limit: s.limit, reason: s.reason, blocker: "source-material" };
  },
  howToPass: `No scene of the Short is on screen for less than ${SHORT_MIN_SCENE_SECONDS} seconds, so each one can be read.`,
  manualFix: `Make video again with fewer scenes on the same voice (no new voice call). Lengthen the script only when it is under ${SHORT_SCRIPT_WORDS.min} words.`,
  ladder: [
    { label: "Make the video again with fewer, longer scenes on the same voice (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", scenes: "fewer" } }], blocker: "source-material" },
    { label: "Merge short scenes into their neighbours and re-time the same voice (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", scenes: "fewer", retime: "slower" } }], blocker: "source-material" },
    {
      label: `Only when the script is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words: ${LENGTHEN.label.charAt(0).toLowerCase()}${LENGTHEN.label.slice(1)}, voiced once`,
      directives: [{ kind: "video", set: __spreadProps(__spreadValues({}, scriptSet(LENGTHEN)), { revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND }) }],
      blocker: "source-material"
    }
  ]
};
var PACE_PREFLIGHT_CHECKS = [minDurationCheck, voicePaceCheck, sceneReadableCheck];

// src/preflight/af-video-checks.ts
var pass4 = (reason = "OK") => ({ pass: true, reason });
var skip4 = (reason) => ({ pass: true, skipped: true, reason });
var ALREADY_SCHEDULED = ["scheduled", "queued", "published"];
function afVideoStandardScope(input) {
  if (input.stage !== "approve") return "Checked at Approve only; publish checks the official hard caps.";
  if (!String(input.post.videoUrl || "").trim()) return "No video.";
  if (ALREADY_SCHEDULED.includes(String(input.post.status || "").toLowerCase())) return "Already scheduled; the AF video standard applies to new drafts.";
  if (!socialPostIsShort(input.post)) return "Not a Short.";
  return null;
}
var metaOf = (input) => input.post.aiMeta || {};
var num = (v) => typeof v === "number" && Number.isFinite(v) ? v : null;
function verdict(r, measured, limit) {
  if (r.ok) return pass4(r.message);
  return { pass: false, measured, limit, reason: r.message, blocker: "source-material" };
}
function scoped(input, run2) {
  const out = afVideoStandardScope(input);
  if (out) return out === "No video." ? pass4(out) : skip4(out);
  return run2(metaOf(input));
}
var afResolutionCheck = {
  id: "video.af-resolution",
  version: 1,
  title: `Short is ${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height} (AF standard)`,
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    var _a2;
    const w = num(meta.videoWidth);
    const h = num(meta.videoHeight);
    if (w == null || h == null) return skip4("Rendered size not stamped.");
    const r = checkOutputResolution({ width: w, height: h }, { vertical: true });
    if (!r.ok && ((_a2 = input.env) == null ? void 0 : _a2.SOCIAL_AF_RESOLUTION_GATE) !== "hold") return skip4(`${r.message} (not held: SOCIAL_AF_RESOLUTION_GATE is not "hold").`);
    return verdict(r, `${w}x${h}`, `${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height}`);
  }),
  howToPass: `The Short is rendered at exactly ${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height}, the same as AuraFlux customer videos.`,
  manualFix: `Make video again at ${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height} (9:16). Do not upload a smaller file.`,
  ladder: [
    { label: "Make the video again at 1080x1920", directives: [{ kind: "video", set: { rerender: "current", width: 1080, height: 1920 } }], blocker: "missing-generator-option" },
    { label: "Conform the rendered file to 1080x1920", directives: [{ kind: "video", set: { conform: "1080x1920" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for a person to render it at 1080x1920", directives: [{ kind: "post", set: { hold: "af-resolution" } }], blocker: "source-material" }
  ]
};
var afCaptionsSafeCheck = {
  id: "video.af-captions-safe",
  version: 1,
  title: "Burned captions clear the platform UI and name bar (AF standard)",
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    if (typeof meta.videoCaptionsBurned !== "boolean") return skip4("Burned captions not stamped.");
    const p = meta.videoCaptionPlacement;
    const placement = p && typeof p.bottomShare === "number" ? { vertical: p.vertical !== false, bottomShare: p.bottomShare } : null;
    const bar = num(meta.videoNameBarShare);
    const r = checkCaptionsSafeZone(__spreadValues({
      captionsOrdered: meta.videoCaptionsBurned,
      captionsApplied: meta.videoCaptionsBurned,
      placement
    }, bar != null ? { nameBarShare: bar } : {}));
    return verdict(r, placement ? placement.bottomShare : "not recorded", AF_PLATFORM_UI_BOTTOM_SHARE);
  }),
  howToPass: `Burned-in captions have their bottom edge at least ${AF_PLATFORM_UI_BOTTOM_SHARE * 100}% up the frame, above the brand name bar, and their placement is recorded by the render.`,
  manualFix: "Make video again without burned-in captions (brand Shorts use the platform captions), or with captions placed in the lower-middle safe zone.",
  ladder: [
    { label: "Make the video again without burned-in captions", directives: [{ kind: "video", set: { rerender: "current", burnedCaptions: false } }], blocker: "source-material" },
    { label: "Make the video again with captions in the safe zone", directives: [{ kind: "video", set: { rerender: "current", captionPlacement: "safe-zone" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for a person to fix the captions", directives: [{ kind: "post", set: { hold: "af-captions" } }], blocker: "source-material" }
  ]
};
var afFeaturesCheck = {
  id: "video.af-features",
  version: 1,
  title: "Every ordered video feature was applied (AF standard)",
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    const s = meta.videoFeatureSummary;
    if (!s || typeof s !== "object") return skip4("Feature summary not stamped.");
    const r = checkFeaturesDelivered(s);
    return verdict(r, (s.featuresNotApplied || []).length, 0);
  }),
  howToPass: "Every feature asked for on the video (captions, grade, loudness, ducking) is recorded as applied by the render.",
  manualFix: "Make video again; if a feature keeps failing, remove it from the request.",
  ladder: [
    { label: "Make the video again with the missing features", directives: [{ kind: "video", set: { rerender: "current", features: "missing" } }], blocker: "source-material" },
    { label: "Make the video again from scratch with the same request", directives: [{ kind: "video", set: { rerender: "fresh" } }], blocker: "source-material" },
    { label: "Hold the post for a person to check the features", directives: [{ kind: "post", set: { hold: "af-features" } }], blocker: "source-material" }
  ]
};
var afCropUpscaleCheck = {
  id: "video.af-crop-upscale",
  version: 1,
  title: `No crop scaled past ${AF_MAX_UPSCALE_RATIO}x (AF standard)`,
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    if (!Array.isArray(meta.videoCrops)) return skip4("Crops not stamped.");
    const r = checkCropUpscale(meta.videoCrops);
    const worst = r.details.over.reduce((m, o) => Math.max(m, o.fill), 0);
    return verdict(r, worst, AF_MAX_UPSCALE_RATIO);
  }),
  howToPass: `Every cropped part of the frame is scaled ${AF_MAX_UPSCALE_RATIO}x or less to fill its slot, so nothing looks blurry.`,
  manualFix: "Use a larger or sharper source clip, or a wider crop, then Make video again.",
  ladder: [
    { label: "Make the video again with a wider crop", directives: [{ kind: "video", set: { rerender: "current", crop: "wider" } }], blocker: "source-material" },
    { label: "Make the video again with padded panels instead of stretching", directives: [{ kind: "video", set: { rerender: "current", crop: "pad" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for a person to pick a sharper source", directives: [{ kind: "post", set: { hold: "af-crop" } }], blocker: "source-material" }
  ]
};
var afAvSyncCheck = {
  id: "video.af-av-sync",
  version: 1,
  title: `Audio and video end within ${AF_AV_SYNC_TOLERANCE_SEC} s (AF standard)`,
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    const d2 = meta.videoStreamDurations;
    if (!d2 || typeof d2 !== "object") return skip4("Stream durations not stamped.");
    const r = checkAvSync({ v: num(d2.v), a: num(d2.a) });
    return verdict(r, typeof r.details.gap === "number" ? Math.round(r.details.gap * 100) / 100 : 0, AF_AV_SYNC_TOLERANCE_SEC);
  }),
  howToPass: `The audio and video streams of the Short are the same length, within ${AF_AV_SYNC_TOLERANCE_SEC} seconds.`,
  manualFix: "Make video again; if the voice is longer than the scenes, shorten the script.",
  ladder: [
    { label: "Make the video again on the same voice", directives: [{ kind: "video", set: { rerender: "current" } }], blocker: "source-material" },
    { label: "Make the video again and trim audio to the video length", directives: [{ kind: "video", set: { rerender: "current", audio: "trim-to-video" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for a person to fix the sync", directives: [{ kind: "post", set: { hold: "af-av-sync" } }], blocker: "source-material" }
  ]
};
var AF_VIDEO_PREFLIGHT_CHECKS = [afResolutionCheck, afCaptionsSafeCheck, afFeaturesCheck, afCropUpscaleCheck, afAvSyncCheck];

// src/preflight/checks.ts
var ALL3 = ["post-text", "image", "video"];
var MEDIA = ["image", "video"];
var pass5 = (reason = "OK") => ({ pass: true, reason });
var skip5 = (reason) => ({ pass: true, skipped: true, reason });
function channelOf2(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function isVideoPost(post) {
  var _a2;
  return Boolean((_a2 = post.videoUrl) == null ? void 0 : _a2.trim()) || ["video", "short", "reel"].includes(String(post.format));
}
var FEED_IMAGE_REQUIRED_CHANNELS = ["facebook", "instagram", "linkedin", "google_business"];
function hasMedia(post) {
  return Boolean(String(post.videoUrl || "").trim()) || (post.imageUrls || []).some((u) => String(u || "").trim());
}
function isFeedFormat(format) {
  const f = String(format || "feed").toLowerCase();
  return f === "feed" || f === "carousel" || f === "";
}
function socialDeclaredMediaKind(post, brand = {}) {
  var _a2;
  if (["video", "short", "reel", "long"].includes(String(post.format || "").toLowerCase())) return "video";
  const ch = channelOf2(post);
  const textOk = (brand.textOnlyChannels || []).map((c) => c.toLowerCase()).includes(ch);
  if (textOk) return "post-text";
  if (((_a2 = post.aiMeta) == null ? void 0 : _a2.needsImage) === true) return "image";
  const required = (brand.imageRequiredChannels || FEED_IMAGE_REQUIRED_CHANNELS).map((c) => c.toLowerCase());
  if (isFeedFormat(post.format) && required.includes(ch)) return "image";
  return "post-text";
}
function socialPreflightKind(post, stage, brand = {}) {
  var _a2;
  if (stage === "draft") return "post-text";
  if (isVideoPost(post)) return "video";
  if ((_a2 = post.imageUrls) == null ? void 0 : _a2.length) return "image";
  if (socialDeclaredMediaKind(post, brand) === "image") return "image";
  return "post-text";
}
function dayIn(iso3, timeZone) {
  const t = Date.parse(iso3);
  if (!Number.isFinite(t)) return "";
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
  } catch (e) {
    return new Date(t).toISOString().slice(0, 10);
  }
}
function asSocialPost(post) {
  const meta = post.aiMeta || {};
  return {
    channel: channelOf2(post),
    format: String(post.format || "feed"),
    caption: String(post.caption || ""),
    title: post.title || void 0,
    linkUrl: post.linkUrl || void 0,
    imageUrls: [...post.imageUrls || []],
    videoUrl: post.videoUrl || void 0,
    thumbnailUrl: typeof meta.thumbnailUrl === "string" ? meta.thumbnailUrl : void 0
  };
}
function youtubeTitleOf(input) {
  var _a2;
  const t = input.post.title || (((_a2 = input.brand) == null ? void 0 : _a2.captionTitle) ? captionTitleLine(input.post.caption) : "");
  return String(t || "").replace(/\s+/g, " ").trim();
}
var channelPolicyCheck = {
  id: "post.channel-policy",
  version: 1,
  title: "Channel publishing rules",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const stage = input.stage === "draft" ? "draft" : "publish";
    const flags = prePublishCheck(asSocialPost(input.post), { stage }).flags.filter(
      (f) => f.message !== "YouTube title is over 70 characters." && !/is not a public https URL/.test(f.message)
    );
    if (!flags.length) return pass5();
    return { pass: false, measured: flags.length, limit: 0, reason: flags.map((f) => f.message).join(" "), blocker: "channel-or-brand-rule" };
  },
  howToPass: "The post meets every publishing rule for its channel and format (media type and count, format, visibility, caption length, no hashtags on Google Business).",
  manualFix: "Open the post, fix the field named in the reason (caption, format or media), then preflight again.",
  ladder: [
    { label: "Rewrite the copy with the channel rules in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "channel-or-brand-rule" },
    { label: "Strip hashtags and trim the caption to the channel maximum", directives: [{ kind: "text", set: { stripHashtags: true, trimToChannelMax: true } }], blocker: "channel-or-brand-rule" },
    { label: "Switch to the channel default format", directives: [{ kind: "post", set: { format: "channel-default" } }], blocker: "channel-or-brand-rule" }
  ]
};
var youtubeTitleCheck = {
  id: "text.youtube-title-length",
  version: 1,
  title: "YouTube title length",
  appliesTo: { kinds: ALL3, channels: ["youtube"] },
  run(input) {
    const title = youtubeTitleOf(input);
    if (!title) return { pass: false, measured: 0, limit: YOUTUBE_TITLE_MAX, reason: "YouTube needs a title.", blocker: "source-material" };
    if (title.length <= YOUTUBE_TITLE_MAX) return pass5();
    return { pass: false, measured: title.length, limit: YOUTUBE_TITLE_MAX, reason: `YouTube title is ${title.length} characters, limit ${YOUTUBE_TITLE_MAX}.` };
  },
  howToPass: `A YouTube title of 1 to ${YOUTUBE_TITLE_MAX} characters.`,
  manualFix: `Edit the title to ${YOUTUBE_TITLE_MAX} characters or fewer, keeping the main keyword first.`,
  ladder: [
    { label: `Regenerate the title with a hard ${YOUTUBE_TITLE_MAX}-character limit in the prompt`, directives: [{ kind: "text", set: { field: "title", titleMax: YOUTUBE_TITLE_MAX } }], blocker: "missing-generator-option" },
    { label: "Use the shorter title template", directives: [{ kind: "text", set: { field: "title", titleTemplate: "short" } }], blocker: "missing-generator-option" },
    { label: "Truncate at a word boundary", directives: [{ kind: "text", set: { field: "title", titleTruncate: "word", titleMax: YOUTUBE_TITLE_MAX } }], blocker: "source-material" }
  ]
};
var linkUtmCheck = {
  id: "link.valid-utm",
  version: 1,
  title: "Link valid with UTM",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const link = String(input.post.linkUrl || "").trim();
    if (!link) return pass5("No link.");
    let u;
    try {
      u = new URL(link);
    } catch (e) {
      return { pass: false, measured: link, limit: "https URL", reason: `The link "${link}" is not a valid URL.`, blocker: "source-material" };
    }
    if (u.protocol !== "https:" || /^(localhost|127\.|10\.|192\.168\.)/.test(u.hostname)) {
      return { pass: false, measured: link, limit: "public https URL", reason: `The link ${link} is not a public https URL.`, blocker: "source-material" };
    }
    if (((_a2 = input.brand) == null ? void 0 : _a2.requireUtm) === true && !u.searchParams.get("utm_source")) {
      return { pass: false, measured: "no utm_source", limit: "utm_source, utm_medium, utm_campaign", reason: "The link has no UTM tags, so clicks are not attributed to this channel.", blocker: "source-material" };
    }
    return pass5();
  },
  howToPass: "Any link is a valid public https URL (UTM tags are added at publish when missing; desks that require them up front need utm_source, utm_medium and utm_campaign).",
  manualFix: "Replace the link with the public page URL and add ?utm_source=<channel>&utm_medium=social&utm_campaign=<campaign>.",
  ladder: [
    { label: "Add UTM tags to the link", directives: [{ kind: "link", set: { addUtm: true } }], blocker: "source-material" },
    { label: "Use the brand home page with UTM tags", directives: [{ kind: "link", set: { replace: "brand-home", addUtm: true } }], blocker: "missing-asset" },
    { label: "Drop the link", directives: [{ kind: "link", set: { drop: true } }], blocker: "channel-or-brand-rule" }
  ]
};
var marketingBanCheck = {
  id: "text.marketing-ban",
  version: 1,
  title: "Banned names (Pavilion marketing ban)",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    if (((_a2 = input.brand) == null ? void 0 : _a2.marketingBan) !== "pavilion") return pass5("No ban list for this brand.");
    const p = input.post;
    const meta = p.aiMeta || {};
    const hay = [p.caption, p.title, p.linkUrl, ...p.imageUrls || [], p.videoUrl, meta.imageSourceUrl, meta.overlayText].filter(Boolean).join("\n");
    const hits = findBannedPavilionMarketingTerms(String(hay));
    if (!hits.length) return pass5();
    return {
      pass: false,
      measured: hits.map((h) => h.term).join(", "),
      limit: "none",
      reason: `Banned name${hits.length > 1 ? "s" : ""} in the post: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "No name from the brand's banned list (customer and demo names) anywhere in the caption, title, link, image or video source.",
  manualFix: "Rewrite the sentence without the name and pick a gallery image that is not a demo or internal capture.",
  ladder: [
    { label: "Rewrite the copy avoiding the banned names", directives: [{ kind: "text", set: { rewrite: "avoid-banned-terms" } }], blocker: "source-material" },
    { label: "Pick another gallery image (no demo or internal captures)", directives: [{ kind: "image", set: { source: "gallery", avoid: "banned-captures" } }], blocker: "missing-asset" },
    { label: "Drop every sentence that names a banned term", directives: [{ kind: "text", set: { dropBannedSentences: true } }], blocker: "source-material" }
  ]
};
var channelAllowedCheck = {
  id: "channel.allowed-for-brand",
  version: 1,
  title: "Channel allowed for this brand",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const allowed = (_a2 = input.brand) == null ? void 0 : _a2.allowedChannels;
    if (!(allowed == null ? void 0 : allowed.length)) return pass5("Every channel allowed.");
    const ch = channelOf2(input.post);
    const ok = allowed.some((a) => (socialChannelOf(a) || a.toLowerCase()) === ch);
    if (ok) return pass5();
    return { pass: false, measured: ch, limit: allowed.join(", "), reason: `This brand does not post to ${ch}.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "The post goes to a channel this brand posts to.",
  manualFix: "Cancel this post, or move its copy to a channel the brand uses.",
  ladder: [
    { label: "Move the post to an allowed channel with the same format", directives: [{ kind: "post", set: { retarget: "same-format" } }], blocker: "channel-or-brand-rule" },
    { label: "Move the post to the brand's primary channel", directives: [{ kind: "post", set: { retarget: "brand-primary" } }], blocker: "channel-or-brand-rule" },
    { label: "Hold the post as by-hand only", directives: [{ kind: "post", set: { hold: "by-hand" } }], blocker: "channel-or-brand-rule" }
  ]
};
var onePerDayCheck = {
  id: "schedule.one-per-channel-per-day",
  version: 1,
  title: "One post per channel per day",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const at = input.post.scheduledAt;
    if (!at) return pass5("Not scheduled yet.");
    const tz = ((_a2 = input.brand) == null ? void 0 : _a2.timeZone) || "America/New_York";
    const day = dayIn(at, tz);
    const ch = channelOf2(input.post);
    const fmt = String(input.post.format || "");
    const clash = (input.siblings || []).filter(
      (s) => Boolean(socialChannelDayClash([s], { id: input.post.id, channel: ch, scheduledAt: at }, { timeZone: tz }))
    );
    if (!clash.length) return pass5();
    return { pass: false, measured: clash.length + 1, limit: 1, reason: `${clash.length + 1} ${ch}${fmt ? ` ${fmt}` : ""} posts on ${day}, limit 1 per channel per day.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "No other scheduled or published post on this channel on the same day (brand time zone).",
  manualFix: "Move this post to an open day on the calendar.",
  ladder: [
    { label: "Move to the next free day", directives: [{ kind: "schedule", set: { shift: "next-free-day" } }], blocker: "channel-or-brand-rule" },
    { label: "Move to the same weekday next week (or the next free day after it)", directives: [{ kind: "schedule", set: { shift: "next-free-week" } }], blocker: "channel-or-brand-rule" },
    { label: "Clear the time so it waits for a slot", directives: [{ kind: "schedule", set: { clear: true } }], blocker: "channel-or-brand-rule" }
  ]
};
function isUnapprovedVideoUrl(url) {
  const key = videoObjectKey(url);
  return Boolean(key && key.startsWith(UNAPPROVED_VIDEO_PREFIX));
}
var publicPathCheck = {
  id: "media.public-path",
  version: 2,
  title: "Media on a public, readable path",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2, _b;
    const urls = [input.post.videoUrl, ...input.post.imageUrls || []].map((u) => String(u || "").trim()).filter(Boolean);
    if (!urls.length) return pass5("No media.");
    for (const url of urls) {
      if (!/^https:\/\//i.test(url)) return { pass: false, measured: url, limit: "https URL", reason: `Media ${url} is not on a public https URL.`, blocker: "missing-asset" };
      const unapproved = isUnapprovedVideoUrl(url);
      if (input.stage === "publish" && unapproved) {
        return { pass: false, measured: url, limit: "staff-video/approved/", reason: "The video still sits under staff-video/unapproved/, which only Staff can read; the platform would get a 401.", blocker: "missing-asset" };
      }
      const status = (_b = (_a2 = input.facts) == null ? void 0 : _a2.mediaStatus) == null ? void 0 : _b[url];
      if (input.stage !== "publish" && unapproved && (status === 401 || status === 403)) continue;
      if (typeof status === "number" && (status < 200 || status >= 400)) {
        return { pass: false, measured: status, limit: "2xx", reason: `Media ${url} answers HTTP ${status}, so the platform cannot fetch it.`, blocker: status === 401 || status === 403 ? "account-or-connection" : "missing-asset" };
      }
    }
    return pass5();
  },
  howToPass: "Every image and video URL is public https and answers 200. A draft render under staff-video/unapproved/ may answer 401 before Approve (Approve moves it to staff-video/approved/); at publish it must be on the approved path and answer 200.",
  manualFix: "Approve the post again (it moves the video to the approved path), or re-upload the file from the Library.",
  ladder: [
    { label: "Move the media to the approved public path", directives: [{ kind: "video", set: { promote: "approved" } }], blocker: "missing-asset" },
    { label: "Re-upload the media to public storage", directives: [{ kind: "video", set: { reupload: "public" } }], blocker: "missing-asset" },
    { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" }
  ]
};
function isMediaContentType(contentType, kind = "any") {
  const t = String(contentType || "").split(";")[0].trim().toLowerCase();
  if (!t) return false;
  if (kind === "image") return t.startsWith("image/");
  if (kind === "video") return t.startsWith("video/") || t === "application/octet-stream";
  return t.startsWith("image/") || t.startsWith("video/") || t === "application/octet-stream";
}
var publicFetchCheck = {
  id: "media.public-fetch",
  version: 1,
  title: "Media fetchable anonymously",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2, _b;
    const video = String(input.post.videoUrl || "").trim();
    const urls = [video, ...input.post.imageUrls || []].map((u) => String(u || "").trim()).filter(Boolean);
    if (!urls.length) return pass5("No media.");
    const status = (_a2 = input.facts) == null ? void 0 : _a2.mediaStatus;
    if (!status) return skip5("Media not fetched.");
    const types = ((_b = input.facts) == null ? void 0 : _b.mediaContentType) || {};
    let measured = 0;
    for (const url of urls) {
      const code = status[url];
      if (typeof code !== "number") continue;
      measured += 1;
      const unapproved = isUnapprovedVideoUrl(url);
      if (input.stage !== "publish" && unapproved && (code === 401 || code === 403)) continue;
      if (code !== 200 && code !== 206) {
        return { pass: false, measured: code, limit: "200 or 206", reason: `Media ${url.slice(0, 160)} answers HTTP ${code} to an anonymous fetch, so Buffer and the networks cannot read it.`, blocker: code === 401 || code === 403 ? "account-or-connection" : "missing-asset" };
      }
      const kind = url === video ? "video" : "image";
      const type = types[url];
      if (type && !isMediaContentType(type, kind)) {
        return { pass: false, measured: type || "(none)", limit: `${kind}/*`, reason: `Media ${url.slice(0, 160)} answers ${type || "no Content-Type"}, not ${kind}/*; the platform would reject it.`, blocker: "missing-asset" };
      }
    }
    return measured ? pass5() : skip5("Media could not be reached (network); re-checked before send.");
  },
  howToPass: "Every image and video URL answers an anonymous GET with 200 or 206 and an image/* or video/* Content-Type (no sign-in, no JSON error body).",
  manualFix: "Approve the render so the public copy exists (staff-video/approved/), or re-upload the file to public storage from the Library.",
  ladder: [
    { label: "Move the media to the approved public path", directives: [{ kind: "video", set: { promote: "approved" } }], blocker: "missing-asset" },
    { label: "Re-upload the media to public storage", directives: [{ kind: "video", set: { reupload: "public" } }], blocker: "missing-asset" },
    { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" }
  ]
};
var imageRequiredForFeedCheck = {
  id: "image.required-for-feed",
  version: 1,
  title: "Feed post carries an image",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    if (input.stage === "draft") return skip5("Media is added after the draft.");
    if (hasMedia(input.post)) return pass5();
    if (socialDeclaredMediaKind(input.post, input.brand) !== "image") return pass5("Text-only is allowed here.");
    const ch = channelOf2(input.post);
    const flagged = ((_a2 = input.post.aiMeta) == null ? void 0 : _a2.needsImage) === true;
    return {
      pass: false,
      measured: "no image or video",
      limit: "one image or video",
      reason: `${ch} feed post has no image or video${flagged ? " (ai_meta.needsImage is set: the image step failed)" : ""}; it would publish text-only.`,
      blocker: "missing-asset"
    };
  },
  howToPass: "The post carries an image (a gallery still, a site screenshot or a new image) or a video. Text-only is allowed only on channels the brand lists in textOnlyChannels.",
  manualFix: "Pick a gallery image on the post (or New image), then preflight again.",
  ladder: [
    { label: "Attach a gallery still at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true } }], blocker: "missing-asset" },
    { label: "Attach a different gallery still (one not used on this channel)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "used-on-channel" } }], blocker: "missing-asset" },
    { label: "Make a new image for the post", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
};
var targetMatchesPostCheck = {
  id: "preflight.target-matches-post",
  version: 1,
  title: "Preflight kind matches the post",
  appliesTo: { kinds: ALL3 },
  run(input) {
    if (input.stage === "draft") return skip5("Media is added after the draft.");
    const declared = socialDeclaredMediaKind(input.post, input.brand);
    const carried = String(input.post.videoUrl || "").trim() ? "video" : (input.post.imageUrls || []).some((u) => String(u || "").trim()) ? "image" : "post-text";
    if (declared === "post-text" || declared === carried) return pass5();
    if (declared === "image" && carried === "video") return pass5();
    return { pass: false, measured: carried, limit: declared, reason: `The post is a ${declared} post but carries ${carried === "post-text" ? "text only" : `a ${carried}`}.`, blocker: "missing-asset" };
  },
  howToPass: "A video post carries its video; an image post carries its image.",
  manualFix: "Attach the missing image or Make video on the post, then preflight again.",
  ladder: [
    { label: "Attach a gallery still at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true } }], blocker: "missing-asset" },
    { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" },
    { label: "Make a new image for the post", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
};
var sharedVideoCheck = {
  id: "video.not-shared-same-channel",
  version: 1,
  title: "No video file shared by two posts on one channel",
  appliesTo: { kinds: ["video"] },
  run(input) {
    const url = String(input.post.videoUrl || "").trim();
    if (!url) return pass5("No video.");
    const ch = channelOf2(input.post);
    const twins = (input.siblings || []).filter(
      (s) => s.id !== input.post.id && s.status !== "cancelled" && (socialChannelOf(s.channel) || s.channel) === ch && String(s.videoUrl || "").trim() === url
    );
    if (!twins.length) return pass5();
    return { pass: false, measured: twins.length + 1, limit: 1, reason: `${twins.length + 1} ${ch} posts use the same video file (${twins.map((t) => t.id).join(", ")} and this one).`, blocker: "source-material" };
  },
  howToPass: "Each post on a channel has its own video file.",
  manualFix: "Make video again on this post so it gets its own render, or cancel the duplicate.",
  ladder: [
    { label: "Copy the render to a file of its own", directives: [{ kind: "video", set: { uniqueFile: "copy" } }], blocker: "missing-generator-option" },
    { label: "Render again with a new scene order", directives: [{ kind: "video", set: { rerender: "unique", seed: "post" } }], blocker: "source-material" },
    { label: "Write a fresh script and make the video again", directives: [{ kind: "video", set: { regenerate: "script" } }], blocker: "source-material" }
  ]
};
var shakeCheck = {
  id: "video.shake",
  version: 1,
  title: "Video shake",
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    if (!input.post.videoUrl) return pass5("No video.");
    const s = (_a2 = input.facts) == null ? void 0 : _a2.videoShake;
    if (!s || !Number.isFinite(s.score)) return skip5("Shake not measured (no ffmpeg or the file could not be read).");
    if (s.score <= VIDEO_SHAKE_MAX_PX) return pass5();
    return { pass: false, measured: Math.round(s.score * 100) / 100, limit: VIDEO_SHAKE_MAX_PX, reason: `Frame jitter ${s.score.toFixed(2)} px, limit ${VIDEO_SHAKE_MAX_PX} px.`, blocker: "source-material" };
  },
  howToPass: `Frame jitter of ${VIDEO_SHAKE_MAX_PX} px or less, measured on the rendered file.`,
  manualFix: "Make video again with static framed stills, or replace a shaky source clip in the scene list.",
  ladder: [
    { label: "Supersample the Ken Burns move 8x", directives: [{ kind: "video", set: { supersample: 8 } }], blocker: "source-material" },
    { label: "Drop the zoom and pan: gentle cuts between stills", directives: [{ kind: "video", set: { kenBurns: "off" } }], blocker: "source-material" },
    { label: "Static framed stills", directives: [{ kind: "video", set: { motion: "static" } }], blocker: "source-material" }
  ]
};
var renderVersionCheck = {
  id: "video.render-version",
  version: 1,
  title: "Render version current",
  appliesTo: { kinds: ["video"] },
  run(input) {
    if (!socialVideoRenderOutdated({ videoUrl: input.post.videoUrl, aiMeta: input.post.aiMeta }, input.env)) return pass5();
    const have = socialRenderVersionOf(input.post.aiMeta, input.env);
    const want = currentSocialRenderVersion(input.env);
    return { pass: false, measured: have, limit: want, reason: `Video made with render version ${have}; the current version is ${want} (made before the latest render fix).`, blocker: "missing-asset" };
  },
  howToPass: "The video was made with the current render version.",
  manualFix: "Make video again.",
  ladder: [
    { label: "Make the video again with the current renderer", directives: [{ kind: "video", set: { rerender: "current" } }], blocker: "missing-asset" },
    { label: "Make it again with gentle cuts (no zoom or pan)", directives: [{ kind: "video", set: { rerender: "current", kenBurns: "off" } }], blocker: "missing-asset" },
    { label: "Make it again from static framed stills", directives: [{ kind: "video", set: { rerender: "current", motion: "static" } }], blocker: "missing-asset" }
  ]
};
function firstStill(post) {
  var _a2;
  return isTextImagePost(post) ? String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim() : "";
}
var captionRequiredCheck = imageCaptionCheck({
  kinds: ["image"],
  subjects: (input) => {
    var _a2, _b;
    const url = firstStill(input.post);
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireImageCaption) || !url) return [];
    return [{ url, label: "image", caption: "overlay", overlay: (_b = input.facts) == null ? void 0 : _b.imageOverlay }];
  }
});
var framedStillCheck = imageFramedStillCheck({
  kinds: ["image"],
  subjects: (input) => {
    var _a2, _b;
    const url = firstStill(input.post);
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireFramedStills) || !url) return [];
    return [{ url, label: "image", framed: true, stillProblem: (_b = input.facts) == null ? void 0 : _b.stillProblem }];
  }
});
function aiImageRecorded(meta) {
  var _a2;
  const m = meta || {};
  if (String(m.imageSource || "") !== "ai") return false;
  if (!(typeof m.imageModel === "string" && m.imageModel.trim())) return false;
  const post = m.post && typeof m.post === "object" ? m.post : null;
  const prompt = typeof m.imagePrompt === "string" ? m.imagePrompt : typeof ((_a2 = post == null ? void 0 : post.visual) == null ? void 0 : _a2.imagePrompt) === "string" ? post.visual.imagePrompt : "";
  return Boolean(prompt.trim());
}
var galleryConfirmedCheck = imageGalleryConfirmedCheck({
  kinds: ["image"],
  subjects: (input) => {
    var _a2, _b;
    const url = firstStill(input.post);
    const meta = input.post.aiMeta || {};
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireGalleryConfirmed) || !url || !meta.post || typeof meta.post !== "object" || Array.isArray(meta.post)) return [];
    const ok = galleryPickConfirmed(meta) || ((_b = input.brand) == null ? void 0 : _b.confirmAiImages) === true && aiImageRecorded(meta);
    return [__spreadValues({ url, label: "image", gallery: true, confirmed: ok }, ok ? {} : { confirmProblem: "the Fill suggestion was never confirmed" })];
  }
});
var channelAspectCheck = {
  id: "media.channel-aspect",
  version: 1,
  title: "Exact channel size and aspect",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2;
    const errs = (_a2 = input.facts) == null ? void 0 : _a2.creativeErrors;
    if (!errs) return skip5("Media size not measured.");
    if (!errs.length) return pass5();
    return { pass: false, measured: errs.length, limit: 0, reason: errs.map((e) => e.message).join(" "), blocker: "source-material" };
  },
  howToPass: "Each file is the exact size and aspect the channel needs (for example LinkedIn 1200x627, Instagram 1080x1350, Shorts 1080x1920) and within its file and duration caps.",
  manualFix: "Use Refit to platform canvas, or pick a gallery image already at the channel size.",
  ladder: IMAGE_SIZE_LADDER
};
var thumbnailSizeCheck = {
  id: "media.youtube-thumbnail-size",
  // v2 (PLAT-618, Grok 11/30 22:44): recompress, then resize, then aggressive recompress + resize.
  version: 2,
  title: "YouTube thumbnail 2 MB or less",
  appliesTo: { kinds: ["video"], channels: ["youtube"] },
  run(input) {
    var _a2;
    const bytes = (_a2 = input.facts) == null ? void 0 : _a2.thumbnailBytes;
    if (bytes === null || bytes === void 0) return skip5("No thumbnail, or its size could not be read.");
    if (bytes <= YOUTUBE_THUMBNAIL_MAX_BYTES) return pass5();
    const mb3 = (n) => `${(n / 1024 / 1024).toFixed(2)} MB`;
    return { pass: false, measured: mb3(bytes), limit: "2 MB", reason: `The thumbnail is ${mb3(bytes)}, YouTube's limit is 2 MB.`, blocker: "source-material" };
  },
  howToPass: "The custom thumbnail is 2 MB or less (JPEG or PNG, 16:9, ideally 1280x720).",
  manualFix: "Re-export the thumbnail as a 1280x720 JPEG at quality 80 or lower (usually well under 1 MB), or pick a simpler cover frame.",
  ladder: [
    {
      label: "Recompress the thumbnail as JPEG (quality 85, then 78), same size",
      directives: [{ kind: "thumbnail", set: { step: 1, recompress: "jpeg", quality: 85 } }],
      blocker: "missing-generator-option"
    },
    {
      label: "Resize to 1280x720 (16:9) at JPEG quality 82, then 75",
      directives: [{ kind: "thumbnail", set: { step: 2, resize: "1280x720", aspect: "16:9", quality: 82 } }],
      blocker: "missing-generator-option"
    },
    {
      label: "Aggressive: 1280x720 at JPEG quality 65 down to 35, then 960x540 as a last resort",
      directives: [{ kind: "thumbnail", set: { step: 3, resize: "1280x720", aspect: "16:9", quality: 35, aggressive: true } }],
      blocker: "source-material"
    }
  ]
};
function readerText2(post) {
  const meta = post.aiMeta || {};
  return [post.caption, post.title, typeof meta.overlayText === "string" ? meta.overlayText : "", typeof meta.title === "string" ? meta.title : ""].filter(Boolean).join("\n");
}
var brandFitCheck = {
  id: "text.brand-fit",
  version: 1,
  title: "Copy fits this brand (no other brand's names or audience)",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const b = input.brand;
    const key = String((b == null ? void 0 : b.brandKey) || "").toLowerCase();
    if (!key || !FLEET_BRAND_FIT[key]) return pass5("No brand-fit rules for this desk.");
    const hits = findOffBrandTerms(readerText2(input.post), { brandKey: key, ownTerms: b == null ? void 0 : b.brandOwnTerms, otherBrands: b == null ? void 0 : b.brandOtherBrands });
    if (!hits.length) return pass5();
    const label = FLEET_BRAND_FIT[key].label;
    return {
      pass: false,
      measured: hits.map((h) => `${h.term} (${h.brand})`).join(", "),
      limit: `${label} terms only`,
      reason: `This is a ${label} post, but it uses ${hits.map((h) => `${h.brand}'s "${h.term}" ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "The caption, title and on-image text speak to this brand's own audience and never name or target another fleet brand (for example no PTO or class-roster copy on Business Rocket, no contractor copy on Pavilion).",
  manualFix: "Rewrite the post from this brand's own brief, or cancel it and write a new one. Check the image too: it must come from this brand's gallery.",
  ladder: [
    { label: "Rewrite the copy for this brand, avoiding the other brand's terms", directives: [{ kind: "text", set: { rewrite: "brand-fit" } }], blocker: "source-material" },
    { label: "Drop every sentence that uses another brand's name or term", directives: [{ kind: "text", set: { dropOffBrandSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from this brand's own brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var instagramFramingCheck = {
  id: "image.instagram-framing",
  version: 1,
  title: "Instagram image framed, nothing clipped",
  appliesTo: { kinds: ["image"], channels: ["instagram"] },
  run(input) {
    var _a2;
    if (!isTextImagePost(input.post)) return pass5("Not an image post.");
    const p = (_a2 = input.facts) == null ? void 0 : _a2.instagramFraming;
    if (p === null || p === void 0) return skip5("Framing not measured.");
    if (!p) return pass5();
    return { pass: false, measured: "clipped", limit: "framed on the 1080x1350 canvas", reason: p, blocker: "source-material" };
  },
  howToPass: "A Staff screenshot on Instagram is framed whole on the 1080x1350 (4:5) brand canvas, so no edge of the screen is cut off.",
  manualFix: "Use Refit to platform canvas (framed) on the post, or pick a gallery image already framed at 1080x1350.",
  ladder: [
    { label: "Refit the still to the Instagram canvas, framed (whole screenshot on the brand background)", directives: [{ kind: "image", set: { refit: "framed" } }], blocker: "source-material" },
    { label: "Pick another gallery image already framed at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "cover-cropped" } }], blocker: "missing-asset" },
    { label: "Make a new framed still at exactly 1080x1350", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
};
var publishPlatformIdCheck = {
  id: "publish.platform-id",
  version: 1,
  title: "Published only with a platform post id",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const proof = (_a2 = input.facts) == null ? void 0 : _a2.publishProof;
    if (!proof) return skip5("Not published yet.");
    if (proof.ok) return pass5();
    return { pass: false, measured: "no post id or link", limit: "platform post id or live URL", reason: proof.reason || "The platform returned no post id.", blocker: "account-or-connection" };
  },
  howToPass: "The publish response (direct, or Buffer's sent post) carries the platform's own post id or a live link, and Staff stores it on the post.",
  manualFix: "Open the channel and look for the post. If it is live, use Mark posted with its link; if it is not, fix the account and publish again (never twice: check the channel first).",
  ladder: [
    { label: "Read the post back from the platform or Buffer to get its id and link", directives: [{ kind: "publish", set: { readBack: "platform" } }], blocker: "account-or-connection" },
    { label: "Search the channel's recent posts for this caption and time", directives: [{ kind: "publish", set: { readBack: "channel-search" } }], blocker: "account-or-connection" },
    { label: "Hold the post as Not verified for a person to check the channel (no second send)", directives: [{ kind: "publish", set: { hold: "unverified" } }], blocker: "account-or-connection" }
  ]
};
var publishNoDuplicateCheck = {
  id: "publish.no-duplicate",
  version: 1,
  title: "Republish never sends a post that is already live",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const guard = (_a2 = input.facts) == null ? void 0 : _a2.republishGuard;
    if (!guard) return skip5("Not a republish.");
    if (guard.ok) return pass5();
    return {
      pass: false,
      measured: "live copy or upload in doubt",
      limit: "no platform id, live link or unsaved upload on the networks to send",
      reason: guard.reason || "This post already has a live copy on the platform.",
      blocker: "account-or-connection"
    };
  },
  howToPass: "Republish only a network with no platform post id, no live link and no upload in doubt. When the post is already live, record its link on the post (Mark posted, or the repair script) instead of sending it again.",
  manualFix: "Open the live link (or the channel) and confirm the post. If it is live, record its link so Staff shows Published. Only if the platform has no copy, clear the stale id with a person and then republish.",
  ladder: [
    { label: "Read the post back from the platform or Buffer to get its id and link", directives: [{ kind: "publish", set: { readBack: "platform" } }], blocker: "account-or-connection" },
    { label: "Search the channel's recent posts for this caption and time", directives: [{ kind: "publish", set: { readBack: "channel-search" } }], blocker: "account-or-connection" },
    { label: "Hold the post for a person to record the live link (no second send)", directives: [{ kind: "publish", set: { hold: "live-copy" } }], blocker: "account-or-connection" }
  ]
};
var codeFixKeepsBodyCheck = {
  id: "post.code-fix-keeps-body",
  version: 1,
  title: "A code fix keeps the post's body",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2, _b;
    const before = (_a2 = input.facts) == null ? void 0 : _a2.storedBody;
    if (typeof before !== "string") return skip5("No stored body given.");
    const problem = socialCodeFixBodyProblem(String(input.post.channel || ""), before, String(input.post.caption || ""), {
      allowSentenceDrops: ((_b = input.facts) == null ? void 0 : _b.sentenceDropApplied) === true
    });
    if (!problem) return pass5();
    return { pass: false, measured: String(input.post.caption || "").length, limit: before.length, reason: problem, blocker: "channel-or-brand-rule" };
  },
  howToPass: "The body is as long as it was, or cut only to the channel's caption limit; hashtags stay on every channel except Google Business. A YouTube title fix changes only the title.",
  manualFix: "Open the post, put the body back as it was (the post event has the before text), set the title in its own box, then preflight again.",
  ladder: [
    { label: "Put the stored body back (keep the title fix)", directives: [{ kind: "text", set: { restoreBody: true } }], blocker: "channel-or-brand-rule" },
    { label: "Rewrite the copy with the channel rules in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for a person to restore the body", directives: [{ kind: "post", set: { hold: "body-restore" } }], blocker: "channel-or-brand-rule" }
  ]
};
var SOCIAL_PREFLIGHT_CHECKS = [
  channelAllowedCheck,
  channelPolicyCheck,
  youtubeTitleCheck,
  linkUtmCheck,
  marketingBanCheck,
  brandFitCheck,
  onePerDayCheck,
  publicPathCheck,
  publicFetchCheck,
  imageRequiredForFeedCheck,
  targetMatchesPostCheck,
  sharedVideoCheck,
  renderVersionCheck,
  shakeCheck,
  captionRequiredCheck,
  framedStillCheck,
  galleryConfirmedCheck,
  instagramFramingCheck,
  channelAspectCheck,
  thumbnailSizeCheck,
  publishPlatformIdCheck,
  publishNoDuplicateCheck,
  codeFixKeepsBodyCheck,
  // PLAT-771: hashtags, banned words, emoji, product-fact claims, current UI, image vs caption.
  ...CONTENT_PREFLIGHT_CHECKS,
  // PLAT-860: Shorts run 25 s or more, at 2.8 words a second or slower, with readable scenes.
  ...PACE_PREFLIGHT_CHECKS,
  // PLAT-866: the AuraFlux customer-production video standard, at Approve for new drafts.
  ...AF_VIDEO_PREFLIGHT_CHECKS
];
var registry = null;
function socialPreflightRegistry() {
  if (!registry) registry = createPreflightRegistry(SOCIAL_PREFLIGHT_CHECKS);
  return registry;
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
function platformPostProof(result2) {
  var _a2, _b;
  const id = String((_a2 = result2 == null ? void 0 : result2.externalId) != null ? _a2 : "").trim();
  const url = String((_b = result2 == null ? void 0 : result2.url) != null ? _b : "").trim();
  const idOk = Boolean(id) && !PLACEHOLDERS.has(id.toLowerCase()) && !/^buffer[:_]/i.test(id);
  const urlOk = Boolean(url) && isPlatformUrl(url);
  if (idOk || urlOk) return { ok: true, externalId: idOk ? id : "", url: urlOk ? url : "" };
  if (/^buffer[:_]/i.test(id)) return { ok: false, reason: "Buffer took the post, but no platform post id or live link came back." };
  if (id && PLACEHOLDERS.has(id.toLowerCase())) return { ok: false, reason: `The publish step stored a placeholder ("${id}") instead of the platform post id.` };
  return { ok: false, reason: "The platform returned no post id or live link, so the post cannot be confirmed live." };
}
function networkOf2(channel) {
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
  switch (networkOf2(channel)) {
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
function withPlatformPostUrl(channel, result2) {
  var _a2;
  const url = String((_a2 = result2.url) != null ? _a2 : "").trim();
  if (url && isPlatformUrl(url)) return result2;
  const built = platformPostUrl(channel, result2.externalId);
  return built ? __spreadProps(__spreadValues({}, result2), { url: built }) : result2;
}
function storedLiveLink(channel, stored) {
  var _a2;
  const url = String((_a2 = stored.externalUrl) != null ? _a2 : "").trim();
  if (url && isPlatformUrl(url)) return url;
  return platformPostUrl(channel, stored.externalId);
}

// src/publish-now.ts
var PUBLISH_LOG_MAX = 50;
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

// src/server/store.ts
init_video_shake_policy();

// src/token-health.ts
var EXPIRING_MS = 24 * 60 * 60 * 1e3;
var NON_REFRESHABLE_EXPIRING_MS = 14 * 24 * 60 * 60 * 1e3;
function accountNeedsReconnect(health) {
  return health === "expired" || health === "revoked" || health === "error";
}
var META_AUTH_ERROR_CODES = /* @__PURE__ */ new Set([190, 102, 10]);
function isMetaAuthErrorCode(code) {
  if (code == null || code === "") return false;
  const n = typeof code === "number" ? code : Number(code);
  if (!Number.isFinite(n)) return false;
  return META_AUTH_ERROR_CODES.has(n);
}
function isPublishAuthFailure(opts) {
  var _a2;
  if (opts.metaCode != null && opts.metaCode !== "" && Number.isFinite(Number(opts.metaCode))) {
    return isMetaAuthErrorCode(opts.metaCode);
  }
  const status = (_a2 = opts.httpStatus) != null ? _a2 : 0;
  if (status === 401) return true;
  if (status && status !== 401) return false;
  return opts.code === "auth";
}

// src/ai/media-pick.ts
var import_node_crypto = require("crypto");
function ledgerEntriesFromUse(use, network, account, usedAt) {
  return use.assetKeys.filter(Boolean).map((assetKey) => __spreadValues(__spreadValues({
    assetKey,
    brand: use.brand,
    network,
    account,
    usedAt,
    kind: use.kind
  }, use.aiSubject ? { aiSubject: use.aiSubject } : {}), use.source ? { source: use.source } : {}));
}

// ../board-notify/dist/index.js
var import_crypto = require("crypto");
var TEST_BRAND = /^(hskrg-test|qa-|qa_|demo|test-|post_qa_revoke_)/i;
function slug(v) {
  return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function oneLine(v, max) {
  return String(v || "").replace(/[\r\n]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, max);
}
function preflightRollMarker(brand, day, desk = "Social") {
  const d2 = slug(desk);
  return !d2 || d2 === "social" ? `<!-- preflight-day-roll:${slug(brand)}:${day} -->` : `<!-- preflight-day-roll:${slug(brand)}:${d2}:${day} -->`;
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
function channelOf3(e) {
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
      var _a2;
      const res = await send("GET", `/api/issues/${encodeURIComponent(idOrKey)}`);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`board GET /api/issues/{id} -> ${res.status}`);
      const data = await res.json().catch(() => ({}));
      return ((_a2 = data == null ? void 0 : data.issue) == null ? void 0 : _a2.id) ? data.issue : null;
    },
    async create(card) {
      var _a2;
      const made = await call("POST", "/api/issues", __spreadProps(__spreadValues({}, card), { status: "new" }));
      if (!((_a2 = made == null ? void 0 : made.issue) == null ? void 0 : _a2.id)) throw new Error("board create returned no id");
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
  var _a2, _b;
  return String((_a2 = config.parentIssue) != null ? _a2 : "").trim() || String((_b = process.env.PREFLIGHT_PARENT_ISSUE) != null ? _b : "").trim() || DEFAULT_PREFLIGHT_PARENT_ISSUE;
}
var parentCache = /* @__PURE__ */ new Map();
async function resolveParent(client, ref, cacheKey, log) {
  var _a2, _b;
  if (parentCache.has(cacheKey)) return (_a2 = parentCache.get(cacheKey)) != null ? _a2 : null;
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
  const channel = channelOf3(e);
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
  var _a2, _b, _c, _d;
  const config = opts.config || {};
  const apiKey = ((_b = (_a2 = config.apiKey) != null ? _a2 : process.env.HSKRG_AGENT_API_KEY) != null ? _b : "").trim();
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
  return `h:${(0, import_crypto.createHash)("sha256").update(raw).digest("hex").slice(0, 20)}`;
}

// src/preflight/facts.ts
init_video_shake_policy();
var num2 = (v) => {
  const n = typeof v === "number" ? v : typeof v === "string" && v.trim() ? Number(v) : NaN;
  return Number.isFinite(n) && n > 0 ? n : null;
};
async function ffmpegDuration(url) {
  try {
    const { resolveFfmpegPath: resolveFfmpegPath2 } = await Promise.resolve().then(() => (init_ffmpeg_path(), ffmpeg_path_exports));
    const { spawnSync } = await import("child_process");
    let ffmpegPath = "";
    try {
      ffmpegPath = resolveFfmpegPath2();
    } catch (e) {
      return null;
    }
    const run2 = spawnSync(ffmpegPath, ["-hide_banner", "-i", url], { encoding: "utf8", timeout: 3e4 });
    const m = `${run2.stderr || ""}${run2.stdout || ""}`.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
    if (!m) return null;
    const sec = Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
    return sec > 0 ? sec : null;
  } catch (e) {
    return null;
  }
}
async function gatherVideoTiming(post, probes = {}) {
  var _a2, _b;
  const video = String(post.videoUrl || "").trim();
  if (!video) return null;
  const meta = post.aiMeta || {};
  let durationSec = num2(meta.videoDurationMs) != null ? num2(meta.videoDurationMs) / 1e3 : null;
  if (durationSec == null) {
    if (probes.probeVideoDuration) durationSec = await probes.probeVideoDuration(video).catch(() => null);
    else if (probes.network !== false && /^https:\/\//i.test(video)) durationSec = await ffmpegDuration(video);
  }
  const script = typeof meta.voiceoverScript === "string" && meta.voiceoverScript.trim() ? meta.voiceoverScript : voiceoverScriptOf(meta);
  const words = (_a2 = num2(meta.voiceoverWords)) != null ? _a2 : countScriptWords(script) || null;
  const voiceoverSec = (_b = num2(meta.voiceoverSeconds)) != null ? _b : num2(meta.videoVoiceoverSeconds);
  const minSceneSec = num2(meta.videoMinSceneSec);
  if (durationSec == null && voiceoverSec == null && minSceneSec == null) return null;
  return { durationSec, voiceoverSec, words, minSceneSec };
}
async function head(url, fetchImpl, bytes = 65535) {
  var _a2, _b;
  try {
    const res = await fetchImpl(url, { headers: { Range: `bytes=0-${bytes}` }, credentials: "omit", redirect: "follow", signal: AbortSignal.timeout(12e3) });
    const total = (_a2 = res.headers.get("content-range")) == null ? void 0 : _a2.split("/")[1];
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
    const { resolveFfmpegPath: resolveFfmpegPath2 } = await Promise.resolve().then(() => (init_ffmpeg_path(), ffmpeg_path_exports));
    const { measureVideoShake: measureVideoShake2 } = await Promise.resolve().then(() => (init_shake(), shake_exports));
    let ffmpegPath = "";
    try {
      ffmpegPath = resolveFfmpegPath2();
    } catch (e) {
      return null;
    }
    const m = await measureVideoShake2(url, { ffmpegPath, signal: AbortSignal.timeout(6e4), maxSeconds: 95 });
    return m ? { score: m.score } : null;
  } catch (e) {
    return null;
  }
}
async function gatherInstagramFraming(post, probes = {}) {
  var _a2;
  const image = String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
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
  var _a2, _b;
  const facts = {};
  const fetchImpl = probes.fetchImpl || fetch;
  const network = probes.network !== false;
  const video = String(post.videoUrl || "").trim();
  const image = String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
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
  var _a2;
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
      var _a3;
      return (_a3 = r.reason) == null ? void 0 : _a3.includes(u.slice(0, 160));
    }) || (typeof r.measured === "string" && urls.includes(r.measured) ? r.measured : urls.find((u) => mediaStatus[u] === r.measured) || urls[0]);
    return { ok: false, reason: r.reason || "Media is not on a public path.", url, status: (_a2 = mediaStatus[url]) != null ? _a2 : null, checkId: check.id };
  }
  return { ok: true };
}
async function socialMediaPublishHoldReason(post, probes = {}) {
  const r = await socialMediaPublishCheck(post, probes);
  if (r.ok) return null;
  if (typeof r.status === "number" && r.status >= 500) return null;
  return `Held: ${r.reason} Approve the post again (it moves the video to staff-video/approved/), or make the media again.`;
}

// src/preflight/run.ts
var checkSet = null;
function socialPreflightCheckSet() {
  if (!checkSet) checkSet = socialPreflightRegistry().all().map((c) => `${c.id}@${c.version}`).sort().join(",");
  return checkSet;
}
function socialPreflightFingerprint(post, stage) {
  const media = (u) => String(u || "").trim().replace("/staff-video/unapproved/", "/staff-video/approved/").replace(/([/=])staff-video%2Funapproved%2F/i, "$1staff-video%2Fapproved%2F");
  return preflightHash(
    JSON.stringify([
      stage === "draft" ? "draft" : "final",
      socialPreflightCheckSet(),
      String(post.channel || ""),
      String(post.format || ""),
      String(post.caption || "").trim(),
      String(post.title || "").trim(),
      String(post.linkUrl || "").trim(),
      (post.imageUrls || []).map(media),
      media(post.videoUrl),
      String(post.scheduledAt || "").slice(0, 10)
    ])
  );
}
var cardSink = null;
async function preflightSocialPost(opts) {
  var _a2;
  const base = {
    post: opts.post,
    stage: opts.stage,
    brand: opts.brand,
    siblings: opts.siblings,
    facts: opts.facts,
    env: opts.env
  };
  const target = { kind: socialPreflightKind(opts.post, opts.stage, opts.brand), channel: String(opts.post.channel || "").toLowerCase() };
  let revoices = 0;
  const out = await runPreflightWithRetries({
    registry: socialPreflightRegistry(),
    input: base,
    target,
    now: opts.now,
    fingerprint: (i) => socialPreflightFingerprint(i.post, opts.stage),
    supports: (d2, i) => socialDirectiveSupport(d2, opts.hooks, i.post),
    regenerate: opts.retry === false ? void 0 : async (directives, _failures, ctx) => {
      const isRevoice = (d2) => d2.kind === "video" && d2.set.regenerate === "script";
      const capped = revoices >= 1 ? directives.filter(isRevoice) : [];
      const run2 = capped.length ? directives.filter((d2) => !isRevoice(d2)) : directives;
      const r = await applySocialDirectives(ctx.input, run2, opts.hooks, { now: (opts.now ? opts.now() : /* @__PURE__ */ new Date()).getTime() });
      if (run2.some(isRevoice) && !(r.unsupported || []).some((u) => isRevoice(u.directive))) revoices += 1;
      const unsupported = [
        ...r.unsupported || [],
        ...capped.map((directive) => ({ directive, reason: "This preflight run already re-voiced the video once; a second rewrite is not made (one voice call per fix).", blocker: "source-material" }))
      ];
      let gathered = opts.gatherFacts ? await opts.gatherFacts(r.post) : ctx.input.facts;
      if (!opts.gatherFacts && r.post !== ctx.input.post && run2.some((d2) => d2.kind === "video")) {
        const videoTiming = stampedVideoTiming(r.post);
        if (videoTiming) gathered = __spreadProps(__spreadValues({}, gathered || {}), { videoTiming });
      }
      const facts = r.facts ? __spreadValues(__spreadValues({}, gathered || {}), r.facts) : gathered;
      return { input: __spreadProps(__spreadValues({}, ctx.input), { post: r.post, facts }), unsupported: unsupported.length ? unsupported : void 0 };
    }
  });
  const record = out.record;
  const changed = JSON.stringify(out.input.post) !== JSON.stringify(opts.post);
  if (record.status === "needs_review" && opts.notify) await announceNeedsReview(record, out.input.post, opts.notify);
  else if (record.status === "passed" && opts.notify) {
    const prev = readPreflightRecord((_a2 = opts.post.aiMeta) == null ? void 0 : _a2.preflight);
    if ((prev == null ? void 0 : prev.status) === "needs_review") await announce(opts.notify, out.input.post, { event: "passed", checkIds: prev.review.map((r) => r.checkId), body: "Preflight passed.", reason: "Passed preflight after a change." });
  }
  return { record, post: out.input.post, changed };
}
function itemTitle(post) {
  const t = String(post.title || "").trim() || String(post.caption || "").split("\n").find((l) => l.trim()) || post.id;
  return t.replace(/\s+/g, " ").slice(0, 80);
}
async function announce(notify, post, e) {
  const sink = notify.sink === void 0 ? cardSink : notify.sink;
  if (!sink) return;
  try {
    await sink(__spreadValues({
      brand: notify.brand,
      brandLabel: notify.brandLabel,
      desk: notify.desk || "Social",
      itemId: post.id,
      itemTitle: itemTitle(post),
      itemUrl: notify.itemUrl || ""
    }, e));
  } catch (err) {
    console.error("[preflight] board card failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
  }
}
async function announceNeedsReview(record, post, notify) {
  const body = renderPreflightMarkdown(record, { id: post.id, title: itemTitle(post), url: notify.itemUrl, brand: notify.brandLabel || notify.brand, desk: notify.desk || "Social" });
  await announce(notify, post, { event: "failed", checkIds: record.review.map((r) => r.checkId), body });
}
async function announcePreflightOverride(record, post, notify) {
  if (!record.override) return;
  await announce(notify, post, {
    event: "overridden",
    checkIds: record.review.map((r) => r.checkId),
    body: "",
    by: record.override.by,
    reason: record.override.reason
  });
}
function socialPreflightRecordOf(aiMeta) {
  return readPreflightRecord(aiMeta == null ? void 0 : aiMeta.preflight);
}
function socialPreflightGate(post) {
  const record = socialPreflightRecordOf(post.aiMeta);
  return preflightGate(record, socialPreflightFingerprint(post, "approve"));
}
async function flagUnverifiedPublish(opts) {
  var _a2;
  const registry2 = createPreflightRegistry([publishPlatformIdCheck]);
  const input = { post: opts.post, stage: "publish", facts: { publishProof: { ok: false, reason: opts.reason } } };
  const out = await runPreflightWithRetries({
    registry: registry2,
    input,
    target: { kind: socialPreflightKind(opts.post, "publish"), channel: String(opts.post.channel || "").toLowerCase() },
    now: opts.now,
    fingerprint: (i) => socialPreflightFingerprint(i.post, "publish"),
    regenerate: async (directives, _failures, ctx) => {
      const r = await applySocialDirectives(ctx.input, directives, opts.hooks);
      const facts = __spreadValues(__spreadValues({}, ctx.input.facts || {}), r.facts || {});
      return { input: __spreadProps(__spreadValues({}, ctx.input), { post: r.post, facts }), unsupported: r.unsupported };
    }
  });
  const proof = ((_a2 = out.input.facts) == null ? void 0 : _a2.publishProof) || { ok: false, reason: opts.reason };
  if (out.record.status === "needs_review" && opts.notify) await announceNeedsReview(out.record, out.input.post, opts.notify);
  return { record: out.record, post: out.input.post, changed: JSON.stringify(out.input.post) !== JSON.stringify(opts.post), proof };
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
  var _a2;
  const posts = ident2(opts.tables.posts);
  const accounts = ident2(opts.tables.accounts);
  const pending = ident2(opts.tables.pending);
  const library = opts.tables.library ? ident2(opts.tables.library) : "";
  const postCols = deskSelectList("posts", opts.columns);
  const accountCols = deskSelectList("accounts", opts.columns);
  const writeSourceRef = columnIsReal(opts.columns.posts.source_ref);
  const hand = [...opts.handPostChannels || ["google_business", "tiktok"]];
  const demos = [...opts.demoWorkspaces || UNPUBLISHED_SOCIAL_WORKSPACES];
  const ttl = String((_a2 = opts.pendingTtlMinutes) != null ? _a2 : 60);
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
  async function q(text2, params) {
    await gate();
    return opts.query(text2, params);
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
    var _a3;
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
      updatedAt: (_a3 = iso(r.updated_at)) != null ? _a3 : "",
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
    var _a3, _b;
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
      scheduledAt: (_a3 = iso(r.scheduled_at)) != null ? _a3 : "",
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
      const isPng2 = head2[0] === 137 && head2[1] === 80;
      return isPng2 ? Boolean(readPngText(head2, OVERLAY_PNG_KEY)) : false;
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
        const { resolveFfmpegPath: resolveFfmpegPath2 } = await Promise.resolve().then(() => (init_ffmpeg_path(), ffmpeg_path_exports));
        const { measureVideoShake: measureVideoShake2 } = await Promise.resolve().then(() => (init_shake(), shake_exports));
        let ffmpegPath = "";
        try {
          ffmpegPath = resolveFfmpegPath2();
        } catch (e) {
          return null;
        }
        const signal = AbortSignal.timeout(6e4);
        measured = await measureVideoShake2(url, { ffmpegPath, signal, maxSeconds: 95 });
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
  const cardSink2 = pf ? pf.cardSink === void 0 ? createPreflightCardFiler() : pf.cardSink : null;
  const brandRules = (workspaceId) => !(pf == null ? void 0 : pf.brand) ? {} : typeof pf.brand === "function" ? pf.brand(workspaceId) : pf.brand;
  const notifyFor = (workspaceId, postId) => pf ? __spreadProps(__spreadValues({ brand: workspaceId, desk: "Social" }, pf.notify ? pf.notify(workspaceId, postId) : {}), { sink: cardSink2 }) : void 0;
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
    var _a3;
    try {
      const res = await q(`select ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const stored = ((_a3 = res.rows[0]) == null ? void 0 : _a3.ai_meta) || {};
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
      var _a3;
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
      const log = withPublishLog(p.aiMeta, { actor: input.by, action: "preflight_override", reason: (_a3 = next.override) == null ? void 0 : _a3.reason, result: "ok", detail: record.review.map((r) => r.checkId).join(", ") });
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
      var _a3, _b;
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
        [id, patch.health, (_a3 = patch.expiresAt) != null ? _a3 : null, (_b = patch.lastError) != null ? _b : null]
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
      var _a3;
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
          [...base, (_a3 = input.sourceRef) != null ? _a3 : "", createdBy, input.aiMeta ? JSON.stringify(input.aiMeta) : null]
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
      var _a3;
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
      const changed = ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
      if (changed) await afterBufferChange(bufferBefore);
      return changed;
    },
    async saveYoutubeStaffRow(workspaceId, id, row) {
      var _a3;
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
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async editSocialPostText(workspaceId, id, edits, statuses) {
      var _a3;
      const bufferBefore = await bufferSnapshot(id, workspaceId);
      const res = await q(
        `update ${posts} set caption = case when channel ilike '%google%' then $6 else $3 end,
           scheduled_at = $4, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, edits.caption, edits.scheduledAt, statuses, stripGbpHashtags(edits.caption, "google_business")]
      );
      const changed = ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
      if (changed) await afterBufferChange(bufferBefore);
      return changed;
    },
    /**
     * PLAT-548 Add caption: swap one image URL for its captioned copy in place (carousel order kept)
     * and save ai_meta. The original file is not touched. Draft and failed rows only (an approved
     * post may already be with Buffer; edit it back to draft first).
     */
    async captionSocialPostImage(workspaceId, id, fromUrl, toUrl, aiMeta) {
      var _a3;
      const res = await q(
        `update ${posts} set image_urls = (
             select coalesce(jsonb_agg(case when e.value = to_jsonb($3::text) then to_jsonb($4::text) else e.value end order by e.ord), '[]'::jsonb)
             from jsonb_array_elements(image_urls::jsonb) with ordinality as e(value, ord)
           ),
           ai_meta = $5::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($6::text[]) and image_urls::jsonb ? $3`,
        [workspaceId, id, fromUrl, toUrl, JSON.stringify(aiMeta), EDITABLE]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    /**
     * PLAT-556 Refit / Replace image: swap one image URL in place (carousel order kept) and save
     * ai_meta. Draft, failed and scheduled rows; scheduled_at, caption, channel and status are not
     * touched. Refused when Buffer already holds the post (its copy would not change).
     */
    async refitSocialPostImage(workspaceId, id, fromUrl, toUrl, aiMeta) {
      var _a3;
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
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async setSocialPostImage(workspaceId, id, imageUrl, aiMeta) {
      var _a3;
      const res = await q(
        `update ${posts} set image_urls = $3::jsonb, ai_meta = $4::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, JSON.stringify([imageUrl]), JSON.stringify(aiMeta), IMAGE_EDITABLE]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    /**
     * Records which media a draft/scheduled post uses (ai_meta.mediaUse). Never touches a
     * published, publishing or removed post: the ledger is not retro-edited.
     */
    async recordMediaUse(workspaceId, id, use) {
      var _a3;
      const res = await q(
        `update ${posts}
           set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || jsonb_build_object('mediaUse', $3::jsonb),
               updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])`,
        [workspaceId, id, JSON.stringify(use), IMAGE_EDITABLE]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    /** Media ledger for a workspace, rebuilt from posts that recorded mediaUse. Read only. */
    async loadMediaLedger(workspaceId) {
      var _a3;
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
        const at = new Date(String((_a3 = iso(r.used_at)) != null ? _a3 : "")).getTime();
        out.push(...ledgerEntriesFromUse(use, channel, channel, Number.isFinite(at) ? at : Date.now()));
      }
      return out;
    },
    async setSocialPostAiMeta(workspaceId, id, aiMeta) {
      var _a3;
      const res = await q(
        `update ${posts} set ai_meta = $3::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])`,
        [workspaceId, id, JSON.stringify(aiMeta), EDITABLE]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    /**
     * Append one Publish now / Republish now (or other Staff action) entry to ai_meta.publishLog,
     * whatever the status (PLAT-481). Only the publishLog key is written.
     */
    async logSocialPostEvent(workspaceId, id, entry) {
      var _a3;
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
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async setSocialPostVideoError(workspaceId, id, aiMeta, error) {
      var _a3;
      const res = await q(
        `update ${posts} set ai_meta = $3::jsonb, last_error = $4, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, JSON.stringify(aiMeta), String(error || "").slice(0, 2e3), EDITABLE]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async reopenScheduledForNewVideo(workspaceId, id, videoUrl, aiMeta) {
      var _a3;
      const res = await q(
        // Keep scheduled_at: drafts keep their slot, and brand tables (Pavilion) make it NOT NULL,
        // so nulling it failed the whole update and left the post scheduled on the old video.
        `update ${posts} set status = 'draft', video_url = $3,
           approved_by = '', approved_at = null, last_error = $4, ai_meta = $5::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = 'scheduled'`,
        [workspaceId, id, videoUrl, "Video changed, approve again", JSON.stringify(aiMeta)]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async setSocialPostVideo(workspaceId, id, videoUrl, aiMeta) {
      var _a3;
      const res = await q(
        `update ${posts} set video_url = $3, ai_meta = $4::jsonb, error_code = '', last_error = '', updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, videoUrl, JSON.stringify(aiMeta), EDITABLE]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async attachSocialVideoPreservingStatus(workspaceId, id, videoUrl, aiMeta) {
      var _a3;
      const res = await q(
        `update ${posts} set video_url = $3, ai_meta = $4::jsonb, error_code = '', last_error = '', updated_at = now()
         where workspace_id = $1 and id = $2 and status <> all($5::text[])`,
        [workspaceId, id, videoUrl, JSON.stringify(aiMeta), [...VIDEO_FROZEN]]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async listUnpublishedSocialPosts(workspaceId) {
      const res = await q(
        `select ${postCols} from ${posts} where workspace_id = $1 and status <> all($2::text[]) order by created_at asc`,
        [workspaceId, [...VIDEO_FROZEN]]
      );
      return res.rows.map(toPost);
    },
    async claimSocialVideoGenerating(workspaceId, id, aiMeta) {
      var _a3;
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
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async clearStuckSocialVideoLocks(workspaceId) {
      var _a3;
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
      return (_a3 = res.rowCount) != null ? _a3 : 0;
    },
    async clearSocialPostVideo(workspaceId, id, aiMeta) {
      var _a3;
      const res = await q(
        `update ${posts} set video_url = '', ai_meta = $3::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])`,
        [workspaceId, id, JSON.stringify(aiMeta), EDITABLE]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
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
      var _a3, _b, _c, _d, _e;
      const existing = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = existing.rows[0];
      if (row) {
        const record = toPost(row);
        const due = dueFromRecord(record);
        if (((_a3 = opts.shakeCheck) != null ? _a3 : opts.creativeCheck !== false) && !due.videoShake) {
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
        const { text: text2, hashtags } = applyGeoHashtagsToCaption(String(row.caption || ""), {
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
            const fp = socialPreflightFingerprint(preflightPostOf(__spreadProps(__spreadValues({}, toPost(row)), { caption: text2 })), "approve");
            meta.preflight = __spreadValues(__spreadProps(__spreadValues({}, rec), { fingerprint: fp }), rec.override ? { override: __spreadProps(__spreadValues({}, rec.override), { fingerprint: fp }) } : {});
          }
        }
        await q(
          `update ${posts} set caption = $3, ai_meta = $4::jsonb, updated_at = now()
           where workspace_id = $1 and id = $2 and status = any($5::text[])`,
          [workspaceId, id, text2, JSON.stringify(meta), EDITABLE]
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
      var _a3;
      const bufferBefore = await bufferSnapshot(id, workspaceId);
      const res = await q(
        `update ${posts} set status = 'cancelled', updated_at = now()
         where workspace_id = $1 and id = $2 and status in ('draft', 'scheduled', 'failed')`,
        [workspaceId, id]
      );
      const changed = ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
      if (changed) await afterBufferChange(bufferBefore);
      return changed;
    },
    async deleteSocialPostRow(workspaceId, id) {
      var _a3;
      const bufferBefore = await bufferSnapshot(id, workspaceId);
      if ((bufferBefore == null ? void 0 : bufferBefore.bufferPostId) && ["draft", "scheduled", "failed", "cancelled"].includes(bufferBefore.status)) {
        const synced = await afterBufferChange(bufferBefore, true);
        if (synced && synced.outcome === "already_sent") return false;
      }
      const res = await q(
        `delete from ${posts} where workspace_id = $1 and id = $2 and status in ('draft', 'scheduled', 'failed', 'cancelled')`,
        [workspaceId, id]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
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
      var _a3;
      const res = await q(
        `update ${posts} set status = 'scheduled', attempts = greatest(attempts - 1, 0), updated_at = now()
         where id = $1 and status = 'publishing' and coalesce(external_id, '') = ''`,
        [id]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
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
      var _a3;
      const res = await q(
        `update ${posts} set status = 'published', published_visibility = 'manual',
           error_code = '', last_error = '', published_at = coalesce(published_at, now()), updated_at = now(),
           ai_meta = coalesce(ai_meta, '{}'::jsonb)
             || jsonb_build_object('markedPostedBy', $4::text, 'markedPostedAt', now())
         where workspace_id = $1 and id = $2 and status in ('scheduled', 'publishing', 'failed')
           and channel = any($3::text[])`,
        [workspaceId, id, hand, String(markedBy || "").trim().toLowerCase() || "staff"]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async countMonthlyCappedSocialPosts(workspaceId, now = /* @__PURE__ */ new Date()) {
      var _a3;
      const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
      const res = await q(
        `select count(*)::text as n from ${posts}
         where workspace_id = $1 and channel = any($2::text[])
           and status in ('scheduled', 'publishing', 'published', 'partial')
           and not (status = 'published' and coalesce(ai_meta->'verify'->>'state', '') in ('no_link', 'not_found'))
           and coalesce(approved_at, published_at, updated_at) >= $3::timestamptz`,
        [workspaceId, ["facebook", "instagram", "linkedin"], start]
      );
      return Number(((_a3 = res.rows[0]) == null ? void 0 : _a3.n) || 0);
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
    async markSocialPostPublished(id, result2) {
      var _a3, _b, _c, _d, _e;
      const proof = platformPostProof(result2);
      if (!proof.ok) {
        await markUnverified(id, `Not verified: ${proof.reason} Check the channel before sending again.`);
        return;
      }
      let url = String((_a3 = result2.url) != null ? _a3 : "");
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
      var _a3, _b, _c, _d;
      if (failure.hold) {
        await holdForFix(id, failure.hold);
        return;
      }
      if (failure.unverified) {
        await markUnverified(id, failure.message);
        return;
      }
      const found = await q(`select workspace_id, channel from ${posts} where id = $1`, [id]);
      const workspaceId = String(((_a3 = found.rows[0]) == null ? void 0 : _a3.workspace_id) || "");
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
    async saveSocialPostVerify(id, verdict2) {
      var _a3;
      await q(
        `update ${posts} set
           external_url = case when $3 <> '' and coalesce(external_url, '') = '' then $3 else external_url end,
           ai_meta = coalesce(ai_meta, '{}'::jsonb) || jsonb_build_object('verify', $2::jsonb)
         where id = $1`,
        [
          id,
          JSON.stringify({
            state: verdict2.state,
            reasons: verdict2.reasons.slice(0, 8),
            permalink: verdict2.permalink,
            checkedAt: verdict2.checkedAt,
            observed: (_a3 = verdict2.observed) != null ? _a3 : null
          }),
          verdict2.state === "verified" || verdict2.state === "mismatch" ? verdict2.permalink : ""
        ]
      );
    },
    /**
     * PLAT-502 false-published rollback: back to Approved (scheduled, approval kept) and not
     * published. Clears published time, external id and url and the published visibility (the
     * "Published (no link)" state), sets the republish time and bumps ai_meta.verifyRollbacks.
     */
    async rollbackFalsePublished(workspaceId, id, scheduledAt, attempt) {
      var _a3;
      const res = await q(
        `update ${posts} set status = 'scheduled', scheduled_at = $3::timestamptz, published_at = null,
           external_id = '', external_url = '', published_visibility = '', attempts = 0,
           error_code = '', last_error = 'Rolled back: not live on the platform. Republishing.', updated_at = now(),
           ai_meta = (coalesce(ai_meta, '{}'::jsonb) - 'verify' - 'markedPostedBy' - 'markedPostedAt')
             || jsonb_build_object('verifyRollbacks', $4::int, 'rolledBackAt', now())
         where workspace_id = $1 and id = $2 and status = 'published'`,
        [workspaceId, id, scheduledAt, attempt]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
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
        var _a3;
        return (_a3 = iso(r.scheduled_at)) != null ? _a3 : "";
      }).filter(Boolean);
    },
    async failStaleSocialPublishing() {
      var _a3;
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
      return (_a3 = res.rowCount) != null ? _a3 : 0;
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
        var _a3;
        return {
          id: String(r.id),
          name: String(r.filename || ""),
          url: String(r.url || ""),
          kind: String(r.kind || "").includes("video") ? "video" : "image",
          createdAt: (_a3 = iso(r.created_at)) != null ? _a3 : ""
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
function pick(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}
var seq = 0;
function defaultId(at) {
  seq = (seq + 1) % 1e6;
  return `dle_${Date.parse(at).toString(36)}_${seq.toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
function buildDeskEvent(input, now = /* @__PURE__ */ new Date()) {
  var _a2, _b, _c;
  const objectId = String((_a2 = input.objectId) != null ? _a2 : "").trim();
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
    desk: pick(input.desk, DESK_LOG_DESKS, "admin"),
    action: pick(input.action, DESK_LOG_ACTIONS, "note"),
    outcome: pick(input.outcome, DESK_LOG_OUTCOMES, "info"),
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
var NON_VERIFIED_DESKS = ["blog", "seo", "outbound", "gallery", "fill"];
function openDeskDiscrepancies(events) {
  var _a2;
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
      } else if (e.outcome === "ok" && (e.action === "blog_publish" || e.action === "seo_change" || e.action === "outbound_send" || e.action === "gallery_capture" || e.action === "fill" || e.action === ((_a2 = e.meta) == null ? void 0 : _a2.clears) && NON_VERIFIED_DESKS.includes(e.desk))) {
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
  var _a2;
  const table = (_a2 = opts.table) != null ? _a2 : "staff_desk_events";
  const ddl = deskLogSchemaSql(table);
  async function q(text2, params) {
    if (opts.ready) await opts.ready();
    return opts.query(text2, params);
  }
  const store2 = {
    table,
    schemaSql: ddl,
    async append(event) {
      var _a3;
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
          JSON.stringify((_a3 = event.meta) != null ? _a3 : {}),
          event.refEventId
        ]
      );
    },
    /** Builds (redacts) and appends one event. Never throws: logging must not break a desk action. */
    async record(input) {
      try {
        const e = buildDeskEvent(input);
        await store2.append(e);
        return e;
      } catch (e) {
        return null;
      }
    },
    async list(filter = {}) {
      var _a3, _b;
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
      if ((_a3 = filter.q) == null ? void 0 : _a3.trim()) {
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
      var _a3;
      const since = new Date(Date.now() - ((_a3 = filter.days) != null ? _a3 : 14) * 864e5).toISOString();
      const events = await store2.list({ workspaceId: filter.workspaceId, brand: filter.brand, sinceIso: since, limit: 1e3 });
      return openDeskDiscrepancies(events);
    },
    async dailyCounts(filter = {}) {
      var _a3;
      const since = new Date(Date.now() - ((_a3 = filter.days) != null ? _a3 : 7) * 864e5).toISOString();
      return deskDailyCounts(await store2.list({ workspaceId: filter.workspaceId, brand: filter.brand, sinceIso: since, limit: 1e3 }));
    },
    /** Mark resolved with a note (required). Appends a resolve event; the problem stays in history. */
    async resolve(eventId, note, actor) {
      const clean = String(note || "").trim();
      if (clean.length < 3) throw new Error("Add a short note saying how this was resolved.");
      const target = await store2.get(eventId);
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
      await store2.append(e);
      return e;
    }
  };
  return store2;
}

// src/buffer/model.ts
var BUFFER_POLL_INTERVAL_MS = 30 * 60 * 1e3;
var BUFFER_RETRY_BASE_MS = 15 * 60 * 1e3;
var BUFFER_ACCOUNTS = [
  {
    owner: "businessrocket",
    login: "Business Rocket Buffer",
    channels: [
      { workspaceId: "businessrocket", channel: "tiktok", label: "BR TikTok" },
      { workspaceId: "businessrocket", channel: "google_business", label: "BR GBP" },
      { workspaceId: "cfjc", channel: "google_business", label: "CFJC GBP" }
    ]
  },
  {
    owner: "pavilion",
    login: "Pavilion Buffer",
    channels: [
      { workspaceId: "pavilion", channel: "tiktok", label: "Pavilion TikTok" },
      { workspaceId: "pavilion", channel: "google_business", label: "Pavilion GBP" }
    ]
  },
  {
    owner: "auraflux",
    login: "AuraFlux Buffer",
    channels: [
      { workspaceId: "auraflux", channel: "google_business", label: "AuraFlux GBP" },
      { workspaceId: "auraflux", channel: "tiktok", label: "AuraFlux TikTok" }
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
function bufferSlot(workspaceId, channel) {
  const workspace = normalizeBufferWorkspace(workspaceId);
  for (const account of BUFFER_ACCOUNTS) {
    const slot = account.channels.find((c) => c.workspaceId === workspace && c.channel === channel);
    if (slot) return slot;
  }
  return null;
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

// src/buffer/catch-up.ts
var AF_TIKTOK_SKIP_IDS = Object.freeze([]);
function nextOpenDailySlots(opts) {
  const [hh, mm] = (opts.timeUtc || "14:30").split(":").map((n) => Number(n) || 0);
  const nowMs = Date.parse(opts.nowIso);
  const takenDays = new Set(
    opts.takenIso.filter((iso3) => Date.parse(iso3) > nowMs).map((iso3) => iso3.slice(0, 10))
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

// src/server/verifier-store.ts
var VIDEO_CHANNELS = /* @__PURE__ */ new Set(["youtube", "tiktok"]);
function deskPostToVerifiable(p, brand = "") {
  var _a2, _b;
  const meta = (_a2 = p.aiMeta) != null ? _a2 : {};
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
  var _a2;
  const now = (_a2 = opts.now) != null ? _a2 : (() => /* @__PURE__ */ new Date());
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
      var _a3;
      if (!((_a3 = observed.media) == null ? void 0 : _a3.length) || !opts.mediaFingerprint) return observed;
      return __spreadProps(__spreadValues({}, observed), { media: await Promise.all(observed.media.map(fp)) });
    },
    async saveVerify(post, result2) {
      var _a3, _b, _c, _d, _e, _f;
      await opts.store.saveSocialPostVerify(post.id, {
        state: result2.state,
        reasons: result2.reasons,
        permalink: result2.permalink,
        checkedAt: now().toISOString(),
        observed: result2.observed ? {
          permalink: (_a3 = result2.observed.permalink) != null ? _a3 : "",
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
      var _a3, _b, _c;
      const taken = await opts.store.listTakenSlots(post.workspaceId, post.channel);
      const time = (_b = (_a3 = opts.slotTimeUtc) == null ? void 0 : _a3.call(opts, post)) != null ? _b : "14:30";
      return (_c = nextOpenDailySlots({ nowIso: now().toISOString(), takenIso: taken, count: 1, timeUtc: time })[0]) != null ? _c : null;
    }
  };
}

// src/verify.ts
var VERIFY_ROLLBACK_CAP = 3;
function nyDay(iso3) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(
    typeof iso3 === "string" ? new Date(iso3) : iso3
  );
}
function planFalsePublishedRollback(opts) {
  var _a2, _b, _c;
  const now = (_a2 = opts.now) != null ? _a2 : /* @__PURE__ */ new Date();
  const attempt = (opts.post.rollbacks || 0) + 1;
  if (attempt > ((_b = opts.cap) != null ? _b : VERIFY_ROLLBACK_CAP)) return { action: "cap_reached", attempt };
  const lead = Math.max(0, Math.min(30, (_c = opts.leadMinutes) != null ? _c : 5));
  const soon = new Date(now.getTime() + lead * 6e4).toISOString();
  const sameDay = opts.post.scheduledAt ? nyDay(opts.post.scheduledAt) === nyDay(now) : false;
  if (sameDay || !opts.nextOpenSlot) return { action: "republish_now", scheduledAt: soon, attempt };
  return { action: "next_open_slot", scheduledAt: opts.nextOpenSlot, attempt };
}

// src/verify-run.ts
async function applyRollback(opts) {
  var _a2, _b, _c;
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
    meta: { attempt: plan.attempt, previousPublishedAt: post.publishedAt, note: (_a2 = opts.note) != null ? _a2 : "" },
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
var VERIFY_ON_OPEN_MIN_INTERVAL_MS = 5 * 6e4;

// src/social-connections.ts
var NETWORK_LABELS = {
  facebook: "Facebook",
  meta: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  google_business: "Google Business",
  tiktok: "TikTok"
};
function socialNetworkLabel(network) {
  return NETWORK_LABELS[network] || network;
}
var ET = "America/New_York";
function formatEt(iso3) {
  if (!iso3) return "never";
  const t = Date.parse(iso3);
  if (!Number.isFinite(t)) return "unknown";
  const s = new Intl.DateTimeFormat("en-US", {
    timeZone: ET,
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(t));
  return `${s.replace(",", "")} ET`;
}
var BUSINESS_ROCKET_FACEBOOK_PAGE_ID = "710540378819368";
var FCW_FACEBOOK_PAGE_ID = "111096942077668";
var PAVILION_FACEBOOK_PAGE_ID = "61595750031480";
var AURAFLUX_FACEBOOK_PAGE_ID = "61596156366076";
var ROB_REFERRALS_FACEBOOK_PAGE_ID = "61596463282936";
var AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID = "1458796920643434";
var PAVILION_FACEBOOK_CLASSIC_PAGE_ID = "1470708326116228";
var META_PAGE_ID_ALIASES = {
  [AURAFLUX_FACEBOOK_PAGE_ID]: [AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID],
  [PAVILION_FACEBOOK_PAGE_ID]: [PAVILION_FACEBOOK_CLASSIC_PAGE_ID]
};
var ROB_REFERRALS_YOUTUBE_CHANNEL_ID = "UCDTFPlg5-_DneemxRCDuBmQ";
var PAVILION_LINKEDIN_ORG_URN = "urn:li:organization:146912470";
var AURAFLUX_LINKEDIN_ORG_URN = "urn:li:organization:146922266";
var BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT = "urn:li:organization:110676170";
var PERSONAL_LINKEDIN_WORKSPACES = /* @__PURE__ */ new Set(["rob-referrals"]);
function defaultSocialAllowlist(overrides = {}) {
  const ids = (...v) => v.map((x) => x.trim()).filter(Boolean);
  const base = {
    br: { facebook: ids(BUSINESS_ROCKET_FACEBOOK_PAGE_ID), linkedin: ids(BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT) },
    flooringclearancewarehouse: { facebook: ids(FCW_FACEBOOK_PAGE_ID) },
    pavilion: { facebook: ids(PAVILION_FACEBOOK_PAGE_ID), linkedin: ids(PAVILION_LINKEDIN_ORG_URN) },
    auraflux: { facebook: ids(AURAFLUX_FACEBOOK_PAGE_ID), linkedin: ids(AURAFLUX_LINKEDIN_ORG_URN) },
    "rob-referrals": { facebook: ids(ROB_REFERRALS_FACEBOOK_PAGE_ID), youtube: ids(ROB_REFERRALS_YOUTUBE_CHANNEL_ID) }
  };
  for (const [ws, nets] of Object.entries(overrides)) {
    base[ws] = __spreadValues({}, base[ws] || {});
    for (const [net, list] of Object.entries(nets)) {
      const next = ids(...list || []);
      if (next.length) base[ws][net] = next;
    }
  }
  return base;
}
function normalizeRef(network, ref) {
  const v = String(ref || "").trim();
  if (network === "linkedin" && /^\d+$/.test(v)) return `urn:li:organization:${v}`;
  return v;
}
function checkSocialAllowlist(input) {
  var _a2, _b, _c;
  const list = (_a2 = input.allowlist) != null ? _a2 : defaultSocialAllowlist();
  const net = input.network === "meta" ? "facebook" : input.network;
  const expected = (((_b = list[input.workspaceId]) == null ? void 0 : _b[net]) || []).map((x) => normalizeRef(net, x));
  const actual = normalizeRef(net, input.accountRef || "");
  if (net === "linkedin" && PERSONAL_LINKEDIN_WORKSPACES.has(input.workspaceId)) {
    return { state: "skipped", expected: [], actual };
  }
  if (!actual) return { state: "not_connected", expected, actual: "" };
  if (!expected.length) return { state: "not_set", expected, actual };
  if (expected.includes(actual)) return { state: "ok", expected, actual };
  if (net === "facebook") {
    const aliases = (_c = input.aliases) != null ? _c : META_PAGE_ID_ALIASES;
    const aliasOf = expected.find((id) => (aliases[id] || []).some((a) => String(a).trim() === actual));
    if (aliasOf) return { state: "ok", expected, actual, aliasOf };
  }
  return { state: "mismatch", expected, actual };
}

// src/account-usable.ts
function lower(v) {
  return String(v != null ? v : "").trim().toLowerCase();
}
function normalNetwork(n) {
  const v = lower(n);
  return v === "meta" ? "facebook" : v;
}
function socialAccountNetwork(row) {
  return normalNetwork(String(row.network || row.channel || row.platform || ""));
}
function socialAccountRef(row, network) {
  const net = normalNetwork(network || socialAccountNetwork(row));
  const meta = row.meta || {};
  const pick2 = (...v) => {
    var _a2;
    return String((_a2 = v.find((x) => String(x != null ? x : "").trim() && !/^pending/i.test(String(x)))) != null ? _a2 : "").trim();
  };
  if (net === "facebook") return pick2(meta.pageId, row.accountRef, row.externalAccountId, row.externalId);
  if (net === "instagram") return pick2(meta.igUserId, row.accountRef);
  if (net === "linkedin") return pick2(meta.organizationUrn, row.accountRef, row.externalAccountId, row.externalId);
  return pick2(row.accountRef, row.externalAccountId, row.externalId);
}
var LABEL = {
  connected: "Connected",
  checking: "Check failed, retrying",
  needs_reconnect: "Needs reconnect",
  expired: "Expired",
  wrong_page: "Wrong Page",
  disconnected: "Not connected"
};
function result(state, reason = "") {
  return { usable: state === "connected" || state === "checking", state, label: LABEL[state], reason };
}
function socialAccountUsability(row, opts = {}) {
  var _a2, _b, _c, _d, _e, _f;
  if (!row) return result("disconnected");
  if (row.connected === false) return result("disconnected");
  const status = lower((_a2 = row.status) != null ? _a2 : row.connected ? "connected" : "");
  const ext = String((_c = (_b = row.externalAccountId) != null ? _b : row.externalId) != null ? _c : "");
  if (/^pending/i.test(ext)) return result("disconnected", "Signed in; waiting for a Page pick.");
  const health = lower(row.health);
  if (status === "error") return result(health === "expired" ? "expired" : "needs_reconnect", "The last check failed. Reconnect.");
  if (status !== "connected") return result("disconnected");
  if (health === "expired") return result("expired", "The token expired. Reconnect.");
  if (accountNeedsReconnect(health)) return result("needs_reconnect", "The token no longer works. Reconnect.");
  const ws = String((_e = (_d = opts.workspaceId) != null ? _d : row.workspaceId) != null ? _e : "").trim();
  const network = normalNetwork(opts.network || socialAccountNetwork(row));
  if (ws && (network === "facebook" || network === "linkedin" || network === "youtube")) {
    const ref = socialAccountRef(row, network);
    if (ref) {
      const pin = checkSocialAllowlist({ workspaceId: ws, network, accountRef: ref, allowlist: opts.allowlist, aliases: (_f = opts.aliases) != null ? _f : META_PAGE_ID_ALIASES });
      if (pin.state === "mismatch") {
        return result("wrong_page", `Connected to ${ref}, not the pinned ${pin.expected.join(" or ")}. Reconnect and pick the right Page.`);
      }
    }
  }
  if (health === "degraded") return result("checking", "A check failed; it is retried on the next run.");
  return result("connected");
}

// src/connection-directory.ts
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
  const head2 = `${net}${app}: ${n} connection${n === 1 ? "" : "s"} stopped working around ${formatEt(e.at)}: ${who}.`;
  if (!e.cause) return n > 1 ? `${head2} One shared app and login, so treat this as one event and reconnect each once.` : head2;
  const why = e.network === "linkedin" ? " LinkedIn logs out every older token on one app and login when a connect asks for different permissions." : "";
  return `${head2} Likely cause: a new ${net} connect in ${e.cause.brand}${e.cause.accountLabel ? ` (${e.cause.accountLabel})` : ""} at ${formatEt(e.cause.at)}.${why}`;
}
function connectionInvalidationEvents(rows, opts = {}) {
  var _a2;
  const windowMs = (_a2 = opts.windowMs) != null ? _a2 : DEFAULT_WINDOW_MS;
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
  var _a2, _b;
  const clean = withoutBufferOwnedConnections(rows).map((r) => {
    const u = socialAccountUsability({ status: r.status, health: r.health, workspaceId: r.workspaceId, network: r.network, accountRef: r.accountRef });
    return __spreadProps(__spreadValues({}, r), { usable: u.usable, state: u.state, statusText: u.label });
  });
  const events = connectionInvalidationEvents(clean, { windowMs: opts.windowMs });
  for (const e of events) {
    for (const er of e.rows) {
      const key = e.id.slice("conn:".length, e.id.lastIndexOf(`:${e.at}`));
      const row = clean.find((r) => r.workspaceId === er.workspaceId && r.brand === er.brand && groupKey(r) === key && connectionInvalidated(r));
      if (row) row.eventId = e.id;
    }
  }
  clean.sort((a, b) => a.brand.localeCompare(b.brand) || a.workspaceId.localeCompare(b.workspaceId) || a.network.localeCompare(b.network));
  return { generatedAt: new Date((_a2 = opts.now) != null ? _a2 : Date.now()).toISOString(), rows: clean, events, sources: (_b = opts.sources) != null ? _b : [] };
}

// src/server/admin-desk.ts
async function adminDeskPayload(log, query, extra = {}) {
  var _a2;
  const days = Math.max(1, Math.min(30, (_a2 = query.days) != null ? _a2 : 14));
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
    discrepancies: query.desk ? discrepancies.filter((d2) => d2.event.desk === query.desk) : discrepancies,
    counts,
    brands,
    autoRollback: extra.autoRollback
  }, connections ? { connections } : {});
}
function adminDeskQueryFromUrl(url) {
  const get = (k) => {
    var _a2;
    return ((_a2 = url.searchParams.get(k)) == null ? void 0 : _a2.trim()) || void 0;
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
    var _a2;
    const e = buildDeskEvent(__spreadProps(__spreadValues({ brand: event.brand, workspaceId: event.workspaceId }, input), { desk: (_a2 = input.desk) != null ? _a2 : event.desk, actor: opts.actor }));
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
async function socialPreflightAction(store2, input) {
  if (input.action !== "runPreflight" && input.action !== "overridePreflight") return null;
  if (!input.id) return { ok: false, status: 400, error: "Post id required." };
  try {
    if (input.action === "runPreflight") {
      const out = await store2.runSocialPreflight(input.workspaceId, input.id, { stage: "approve", hooks: input.hooks });
      if (!out) return { ok: false, status: 404, error: "That post is gone." };
      return { ok: true, record: out.record };
    }
    if (!input.isOwner) return { ok: false, status: 403, error: "Only an owner can pass a post from review." };
    const reason = String(input.reason || "").trim();
    if (reason.length < PREFLIGHT_OVERRIDE_REASON_MIN) {
      return { ok: false, status: 400, error: `Write why this can pass review (at least ${PREFLIGHT_OVERRIDE_REASON_MIN} characters).` };
    }
    return { ok: true, record: await store2.overrideSocialPreflight(input.workspaceId, input.id, { by: input.email, reason }) };
  } catch (err) {
    return { ok: false, status: 400, error: err instanceof Error ? err.message : "Preflight failed." };
  }
}

// src/image-provenance.ts
var IMAGE_PROVENANCE_META = [
  "imageSource",
  "imageSourceUrl",
  "imageOriginalUrl",
  "imageAlt",
  "imageModel",
  "galleryUrl",
  "galleryConfirmed",
  "galleryConfirmedAt",
  "screenshot",
  "syntheticMedia",
  // PLAT-836 source mix: own | unsplash | ai | recycled travels with the image.
  "imageMixSource"
];

// src/fill-month.ts
var DAY_MS = 24 * 3600 * 1e3;
function assetOriginOf(p) {
  const m = p.aiMeta || {};
  const from = typeof m.recycledFrom === "string" && m.recycledFrom ? m.recycledFrom : "";
  if (m.assetOrigin === "recycled" || from) return __spreadValues({ assetOrigin: "recycled" }, from ? { recycledFrom: from } : {});
  return { assetOrigin: "unique" };
}
var FEED_MASTER_META = ["topic", "source", "generation", ...IMAGE_PROVENANCE_META, "imageOverlay", "mediaUse", "proofAsset", "contract", "staffFormat", "post", "model", "creatorPeak"];

// src/checklist.ts
var catalog = null;
function socialPreflightCatalog() {
  if (!catalog) catalog = preflightCatalog(socialPreflightRegistry());
  return catalog;
}
var SOCIAL_BRAND_RULE_CHECKS = [
  "channel.allowed-for-brand",
  "text.marketing-ban",
  "text.brand-fit",
  "text.banned-words",
  "claims.product-facts",
  "image.caption-required",
  "image.framed-still",
  "image.gallery-confirmed",
  "image.current-ui"
];
function chOf(channel) {
  var _a2;
  const first = ((_a2 = String(channel || "").split(/[+,|]/)[0]) == null ? void 0 : _a2.trim()) || "";
  return socialChannelOf(first) || first.toLowerCase();
}
function withAbsoluteMedia(post, origin) {
  const o = String(origin || "").replace(/\/$/, "");
  if (!/^https:\/\//i.test(o)) return post;
  const abs = (u) => u && u.startsWith("/") && !u.startsWith("//") ? `${o}${u}` : u;
  return __spreadValues(__spreadProps(__spreadValues({}, post), {
    imageUrls: (post.imageUrls || []).map((u) => abs(String(u || "")))
  }), post.videoUrl ? { videoUrl: abs(post.videoUrl) } : {});
}
function socialAssetOrigin(post) {
  const m = post.aiMeta || {};
  if (m.assetOrigin === void 0 && m.recycledFrom === void 0) return null;
  return assetOriginOf(post).assetOrigin;
}
async function socialPostChecklist(input) {
  var _a2, _b;
  const post = withAbsoluteMedia(input.post, input.origin);
  const record = readPreflightRecord((_a2 = post.aiMeta) == null ? void 0 : _a2.preflight);
  const channel = chOf(post.channel);
  const stage = input.stage || "approve";
  const recordStale = Boolean(record && (input.stale || input.checkFingerprint && isStale(record, post)));
  const kind = record && !recordStale ? record.target.kind : socialPreflightKind(post, stage, input.brand || {});
  const status = String(post.status || "draft");
  const doLive = (_b = input.live) != null ? _b : ["draft", "failed", "scheduled", ""].includes(status);
  let live = null;
  if (doLive && (!record || recordStale)) {
    live = await evaluatePreflightChecks(
      socialPreflightRegistry(),
      { post: __spreadProps(__spreadValues({}, post), { channel }), stage, brand: __spreadProps(__spreadValues({}, input.brand || {}), { requireImageVision: false }), siblings: input.siblings },
      { kind, channel }
    );
    if (!input.brand) {
      for (const id of SOCIAL_BRAND_RULE_CHECKS) {
        if (live[id]) live[id] = { pass: true, skipped: true, reason: "Checked with the brand's rules on save and Approve." };
      }
    }
  }
  const rows = buildPreflightChecklist({ catalog: [...socialPreflightCatalog(), ...input.extraCatalog || []], kind, channel, record, recordStale, live });
  const note = recordStale ? "Changed since the last preflight: showing a live check here. Approve runs the full preflight again." : !record && live ? "No preflight on this post yet: showing a live check here. Approve runs the full preflight." : (record == null ? void 0 : record.override) ? `Passed review by ${record.override.by}: ${record.override.reason}` : "";
  return { kind, channel, rows, record, recordStale, note, assetOrigin: socialAssetOrigin(post) };
}
function isStale(record, post) {
  if (!record.fingerprint) return false;
  return record.fingerprint !== socialPreflightFingerprint(post, "approve") && record.fingerprint !== socialPreflightFingerprint(post, "draft");
}
var FIX_FIELDS = ["caption", "title", "linkUrl", "imageUrls", "videoUrl", "scheduledAt", "format", "aiMeta"];
async function socialFixGaps(input) {
  var _a2, _b, _c;
  const stage = input.stage || "approve";
  const brand = __spreadProps(__spreadValues({}, input.brand || {}), { requireImageVision: false });
  const hooks = input.hooks || {};
  const registry2 = socialPreflightRegistry();
  const original = withAbsoluteMedia(__spreadProps(__spreadValues({}, input.post), { channel: chOf(input.post.channel) }), input.origin);
  let post = __spreadProps(__spreadValues({}, original), { imageUrls: [...original.imageUrls || []] });
  const evalNow = async () => {
    const kind = socialPreflightKind(post, stage, brand);
    const res = await evaluatePreflightChecks(registry2, { post, stage, brand, siblings: input.siblings }, { kind, channel: chOf(post.channel) });
    return Object.entries(res).filter(([id, r]) => {
      var _a3;
      return !r.pass && !r.skipped && (!((_a3 = input.only) == null ? void 0 : _a3.length) || input.only.includes(id)) && (input.brand || !SOCIAL_BRAND_RULE_CHECKS.includes(id));
    });
  };
  const start = await evalNow();
  const failing0 = new Set(start.map(([id]) => id));
  const nextStep = /* @__PURE__ */ new Map();
  const applied = [];
  let failing = start;
  for (let round2 = 0; round2 < 3 && failing.length; round2++) {
    const directives = [];
    for (const [id] of failing) {
      const check = registry2.get(id);
      if (!check) continue;
      let k = (_a2 = nextStep.get(id)) != null ? _a2 : 0;
      while (k < check.ladder.length) {
        const step2 = check.ladder[k];
        k++;
        const ok = step2.directives.every((d2) => d2.kind !== "publish" && !(d2.kind === "thumbnail" && !hooks.fixThumbnail && !hooks.storeThumbnail) && !socialDirectiveSupport(d2, hooks));
        if (ok) {
          directives.push(...step2.directives);
          break;
        }
      }
      nextStep.set(id, k);
    }
    if (!directives.length) break;
    const out = await applySocialDirectives({ post, stage, brand, siblings: input.siblings }, directives, hooks);
    post = out.post;
    for (const a of out.applied) if (!applied.includes(a)) applied.push(a);
    failing = await evalNow();
  }
  const still = new Set(failing.map(([id]) => id));
  const changes = {};
  for (const f of FIX_FIELDS) {
    if (JSON.stringify((_b = post[f]) != null ? _b : null) !== JSON.stringify((_c = original[f]) != null ? _c : null)) changes[f] = post[f];
  }
  return {
    post,
    applied,
    fixed: [...failing0].filter((id) => !still.has(id)),
    remaining: failing.map(([id, r]) => {
      var _a3, _b2;
      return { id, title: ((_a3 = registry2.get(id)) == null ? void 0 : _a3.title) || id, reason: r.reason, howToPass: ((_b2 = registry2.get(id)) == null ? void 0 : _b2.howToPass) || "" };
    }),
    changes
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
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
});
