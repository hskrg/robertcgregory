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
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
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
      const d = a[ra + x] - b[rb + x];
      sum += d * d;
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
  const round = (v) => Math.round(v * 1e3) / 1e3;
  return { method: "frame-shift-v1", score: round(score), p95: round(p95), pairs: residuals.length, shaky: score > VIDEO_SHAKE_MAX_PX };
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
  instagramFramingProblem: () => instagramFramingProblem,
  sameNameDeskColumns: () => sameNameDeskColumns,
  socialClaimLockKey: () => socialClaimLockKey,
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
      select platform, status, account_label
      from social_integrations
      where workspace_id = $1
    ) i) as connections`;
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
var HOUSE_SHORT = { minDurationSec: 12, maxDurationSec: 20 };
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
      const d = media.durationSec;
      if (cap.maxDurationSec && d > cap.maxDurationSec) errors.push({ field: "duration", code: "above_platform_cap", message: `${preset.label} is ${d.toFixed(1)}s. The platform limit is ${cap.maxDurationSec}s.` });
      if (cap.minDurationSec && d < cap.minDurationSec) errors.push({ field: "duration", code: "below_platform_min", message: `${preset.label} is ${d.toFixed(1)}s. The platform minimum is ${cap.minDurationSec}s.` });
      if (preset.house && (d < preset.house.minDurationSec || d > preset.house.maxDurationSec)) {
        presetIssue({ field: "duration", code: "outside_house_band", message: `${preset.label} is ${d.toFixed(1)}s. The house band is ${preset.house.minDurationSec} to ${preset.house.maxDurationSec}s.` });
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
  if (row.thumbnailUrl && channel === "youtube" && /^https:\/\//i.test(row.thumbnailUrl)) {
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
  const lower = String(text2 || "").toLowerCase();
  const direct = YOUTUBE_INTERNAL_PAGE_NAMES.find((name) => lower.includes(name));
  if (direct) return direct;
  const hits = [];
  for (const label of YOUTUBE_STAFF_NAV_SECTION_LABELS) {
    if (label.includes(" ")) {
      if (lower.includes(label)) hits.push(label);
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
  const one = (d) => `${d.kind}{${Object.keys(d.set).sort().map((k) => `${k}=${JSON.stringify(d.set[k])}`).join(",")}}`;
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
function nextDirectives(registry2, failures, n, tried, usedSteps) {
  var _a2;
  for (let bump = 0; bump < PREFLIGHT_MAX_RETRIES; bump++) {
    const steps = [];
    const directives = [];
    for (const f of failures) {
      const check = registry2.get(f.checkId);
      if (!check) continue;
      const floor = ((_a2 = usedSteps.get(f.checkId)) != null ? _a2 : 0) + 1;
      const idx = Math.max(n, floor) + bump;
      if (idx > 3) continue;
      const step = check.ladder[idx - 1];
      steps.push({ checkId: f.checkId, step: idx, label: step.label });
      directives.push(...step.directives);
    }
    if (!directives.length) return null;
    const key = directivesKey(directives);
    if (!tried.has(key)) return { directives, steps, key };
  }
  return null;
}
async function runPreflightWithRetries(opts) {
  var _a2, _b, _c;
  const now = (_a2 = opts.now) != null ? _a2 : (() => /* @__PURE__ */ new Date());
  const max = Math.min((_b = opts.maxRetries) != null ? _b : PREFLIGHT_MAX_RETRIES, PREFLIGHT_MAX_RETRIES);
  let input = opts.input;
  let run2 = await runPreflight(opts.registry, input, opts.target);
  const attempts = [{ n: 0, at: now().toISOString(), directives: [], steps: [], failures: run2.failures }];
  const tried = /* @__PURE__ */ new Set();
  const usedSteps = /* @__PURE__ */ new Map();
  for (let n = 1; n <= max && !run2.pass && opts.regenerate; n++) {
    const pick2 = nextDirectives(opts.registry, run2.failures, n, tried, usedSteps);
    if (!pick2) break;
    tried.add(pick2.key);
    for (const s of pick2.steps) usedSteps.set(s.checkId, s.step);
    const attempt = { n, at: now().toISOString(), directives: pick2.directives, steps: pick2.steps, failures: [] };
    try {
      const out = await opts.regenerate(pick2.directives, run2.failures, { attempt: n, input, steps: pick2.steps });
      input = out.input;
      if ((_c = out.unsupported) == null ? void 0 : _c.length) {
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
  const record = buildPreflightRecord({ registry: opts.registry, target: opts.target, attempts, checks: run2.checks, pass: run2.pass, fingerprint, at: now() });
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
function reviewItem(registry2, last, attempts) {
  var _a2, _b, _c, _d, _e, _f;
  const check = registry2.get(last.checkId);
  const retries = [];
  for (const a of attempts) {
    if (a.n === 0) continue;
    const step = a.steps.find((s) => s.checkId === last.checkId);
    const stillFailing = a.failures.find((f) => f.checkId === last.checkId);
    const unsupported = (a.unsupported || []).filter((u) => {
      var _a3;
      return !step || ((_a3 = check == null ? void 0 : check.ladder[step.step - 1]) == null ? void 0 : _a3.directives.some((d) => directivesKey([d]) === directivesKey([u.directive])));
    });
    let blocker2 = (_a2 = stillFailing == null ? void 0 : stillFailing.blocker) != null ? _a2 : last.blocker;
    let stillFailed;
    if (a.error) {
      blocker2 = "unknown";
      stillFailed = `The retry errored: ${a.error}`;
    } else if (unsupported.length) {
      blocker2 = (_b = unsupported[0].blocker) != null ? _b : "missing-generator-option";
      stillFailed = unsupported.map((u) => u.reason).join(" ");
    } else if (stillFailing) {
      blocker2 = step ? stillFailing.blocker !== last.blocker ? stillFailing.blocker : (_d = (_c = check == null ? void 0 : check.ladder[step.step - 1]) == null ? void 0 : _c.blocker) != null ? _d : stillFailing.blocker : stillFailing.blocker;
      stillFailed = whyFailedText(stillFailing);
    } else {
      stillFailed = "Passed on this retry, but a later retry for another check brought it back.";
    }
    retries.push({ n: a.n, changed: step ? `Step ${step.step}: ${step.label}` : "Nothing for this check (another check was being fixed).", stillFailed, blocker: blocker2 });
  }
  const blocker = retries.length ? retries[retries.length - 1].blocker : last.blocker;
  const summary = retries.length ? `${retries.length} automatic ${retries.length === 1 ? "retry" : "retries"} did not fix it. The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.` : `No automatic retry was available here (the generator was not called). The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.`;
  return {
    checkId: last.checkId,
    version: last.version,
    title: last.title,
    whyFailed: whyFailedText(last),
    measured: last.measured,
    limit: last.limit,
    whyNotAutomatic: { blocker, summary, retries },
    whatItTakes: { criteria: (_e = check == null ? void 0 : check.howToPass) != null ? _e : last.reason, manualFix: (_f = check == null ? void 0 : check.manualFix) != null ? _f : "" }
  };
}
function buildPreflightRecord(opts) {
  var _a2;
  const last = opts.attempts[opts.attempts.length - 1];
  const review = opts.pass ? [] : last.failures.map((f) => reviewItem(opts.registry, f, opts.attempts));
  return {
    schema: 1,
    status: opts.pass ? "passed" : "needs_review",
    target: opts.target,
    fingerprint: opts.fingerprint,
    checks: opts.checks,
    attempts: opts.attempts,
    review,
    howToPass: review.map((r) => `${r.title}: ${r.whatItTakes.criteria}`),
    at: ((_a2 = opts.at) != null ? _a2 : /* @__PURE__ */ new Date()).toISOString()
  };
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
  return __spreadValues({
    schema: 1,
    status: r.status,
    target: r.target && typeof r.target === "object" ? r.target : { kind: "post-text" },
    fingerprint: String(r.fingerprint || ""),
    checks: arr(r.checks).map(String),
    attempts: arr(r.attempts),
    review: arr(r.review),
    howToPass: arr(r.howToPass).map(String),
    at: String(r.at || "")
  }, o && typeof o.reason === "string" && typeof o.by === "string" ? { override: { by: o.by, at: String(o.at || ""), reason: o.reason, fingerprint: String(o.fingerprint || "") } } : {});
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

// src/image-overlay.ts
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

// src/preflight/checks.ts
init_video_shake_policy();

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
function ladderPlan(step, src) {
  const hd = { width: YOUTUBE_THUMBNAIL_MIN_WIDTH, height: 720 };
  if (step === 1) {
    const box = src ? { width: src.width, height: src.height } : { width: 3840, height: 2160 };
    return [85, 78].map((quality) => ({ box, fit: "inside", quality }));
  }
  if (step === 2) return [82, 75].map((quality) => ({ box: hd, fit: "cover", quality }));
  return [
    ...[65, 55, 45, 35].map((quality) => ({ box: hd, fit: "cover", quality })),
    ...[50, 35].map((quality) => ({ box: { width: 960, height: 540 }, fit: "cover", quality }))
  ];
}
async function remediateYouTubeThumbnail(input, step, opts = {}) {
  var _a2, _b, _c;
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const maxBytes = (_a2 = opts.maxBytes) != null ? _a2 : YOUTUBE_THUMBNAIL_MAX_BYTES;
  const sharp = opts.sharp === void 0 ? await loadSharp() : opts.sharp;
  if (!sharp) throw new Error("No image encoder (sharp) is available on this host to re-encode the thumbnail.");
  const src = imageSizeFromBytes(bytes);
  const source = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let best = null;
  for (const enc2 of ladderPlan(step, src)) {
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
  const what = step === 1 ? "Re-encoded" : step === 2 ? "Resized and re-encoded" : "Aggressively re-encoded";
  const small = width < YOUTUBE_THUMBNAIL_MIN_WIDTH ? ` (under the ${YOUTUBE_THUMBNAIL_MIN_WIDTH} px width YouTube recommends)` : "";
  const note = `${what} the thumbnail: ${mb2(bytes.byteLength)} to ${mb2(out.byteLength)} JPEG, quality ${enc.quality}, ${width}x${height}${small}${fits ? "" : `, still over ${mb2(maxBytes)}`}.`;
  return { bytes: new Uint8Array(out.buffer, out.byteOffset, out.byteLength), contentType: "image/jpeg", fits, width, height, note };
}

// src/preflight/checks.ts
var ALL = ["post-text", "image", "video"];
var MEDIA = ["image", "video"];
var OCCUPYING = /* @__PURE__ */ new Set(["scheduled", "publishing", "published"]);
var pass = (reason = "OK") => ({ pass: true, reason });
var skip = (reason) => ({ pass: true, skipped: true, reason });
function channelOf(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function isVideoPost(post) {
  var _a2;
  return Boolean((_a2 = post.videoUrl) == null ? void 0 : _a2.trim()) || ["video", "short", "reel"].includes(String(post.format));
}
function socialPreflightKind(post, stage) {
  var _a2;
  if (stage === "draft") return "post-text";
  if (isVideoPost(post)) return "video";
  if ((_a2 = post.imageUrls) == null ? void 0 : _a2.length) return "image";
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
    channel: channelOf(post),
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
  const t = ((_a2 = input.brand) == null ? void 0 : _a2.captionTitle) ? captionTitleLine(input.post.caption) : input.post.title || "";
  return String(t || "").replace(/\s+/g, " ").trim();
}
var channelPolicyCheck = {
  id: "post.channel-policy",
  version: 1,
  title: "Channel publishing rules",
  appliesTo: { kinds: ALL },
  run(input) {
    const stage = input.stage === "draft" ? "draft" : "publish";
    const flags = prePublishCheck(asSocialPost(input.post), { stage }).flags.filter(
      (f) => f.message !== "YouTube title is over 70 characters." && !/is not a public https URL/.test(f.message)
    );
    if (!flags.length) return pass();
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
  appliesTo: { kinds: ALL, channels: ["youtube"] },
  run(input) {
    const title = youtubeTitleOf(input);
    if (!title) return { pass: false, measured: 0, limit: YOUTUBE_TITLE_MAX, reason: "YouTube needs a title.", blocker: "source-material" };
    if (title.length <= YOUTUBE_TITLE_MAX) return pass();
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
  appliesTo: { kinds: ALL },
  run(input) {
    var _a2;
    const link = String(input.post.linkUrl || "").trim();
    if (!link) return pass("No link.");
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
    return pass();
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
  appliesTo: { kinds: ALL },
  run(input) {
    var _a2;
    if (((_a2 = input.brand) == null ? void 0 : _a2.marketingBan) !== "pavilion") return pass("No ban list for this brand.");
    const p = input.post;
    const meta = p.aiMeta || {};
    const hay = [p.caption, p.title, p.linkUrl, ...p.imageUrls || [], p.videoUrl, meta.imageSourceUrl, meta.overlayText].filter(Boolean).join("\n");
    const hits = findBannedPavilionMarketingTerms(String(hay));
    if (!hits.length) return pass();
    return {
      pass: false,
      measured: hits.map((h) => h.term).join(", "),
      limit: "none",
      reason: `Banned name${hits.length > 1 ? "s" : ""} in the post: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "No banned name (Stone Hill, SHMS, Riverside, Bank of America...) anywhere in the caption, title, link, image or video source.",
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
  appliesTo: { kinds: ALL },
  run(input) {
    var _a2;
    const allowed = (_a2 = input.brand) == null ? void 0 : _a2.allowedChannels;
    if (!(allowed == null ? void 0 : allowed.length)) return pass("Every channel allowed.");
    const ch = channelOf(input.post);
    const ok = allowed.some((a) => (socialChannelOf(a) || a.toLowerCase()) === ch);
    if (ok) return pass();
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
  appliesTo: { kinds: ALL },
  run(input) {
    var _a2;
    const at = input.post.scheduledAt;
    if (!at) return pass("Not scheduled yet.");
    const tz = ((_a2 = input.brand) == null ? void 0 : _a2.timeZone) || "America/New_York";
    const day = dayIn(at, tz);
    const ch = channelOf(input.post);
    const fmt = String(input.post.format || "");
    const clash = (input.siblings || []).filter(
      (s) => s.id !== input.post.id && OCCUPYING.has(s.status) && (socialChannelOf(s.channel) || s.channel) === ch && s.scheduledAt && dayIn(s.scheduledAt, tz) === day
    );
    if (!clash.length) return pass();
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
var publicPathCheck = {
  id: "media.public-path",
  version: 1,
  title: "Media on a public, readable path",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2, _b;
    const urls = [input.post.videoUrl, ...input.post.imageUrls || []].map((u) => String(u || "").trim()).filter(Boolean);
    if (!urls.length) return pass("No media.");
    for (const url of urls) {
      if (!/^https:\/\//i.test(url)) return { pass: false, measured: url, limit: "https URL", reason: `Media ${url} is not on a public https URL.`, blocker: "missing-asset" };
      if (input.stage === "publish" && url.includes(`/${UNAPPROVED_VIDEO_PREFIX}`)) {
        return { pass: false, measured: url, limit: "staff-video/approved/", reason: "The video still sits under staff-video/unapproved/, which only Staff can read; the platform would get a 401.", blocker: "missing-asset" };
      }
      const status = (_b = (_a2 = input.facts) == null ? void 0 : _a2.mediaStatus) == null ? void 0 : _b[url];
      if (typeof status === "number" && (status < 200 || status >= 400)) {
        return { pass: false, measured: status, limit: "2xx", reason: `Media ${url} answers HTTP ${status}, so the platform cannot fetch it.`, blocker: status === 401 || status === 403 ? "account-or-connection" : "missing-asset" };
      }
    }
    return pass();
  },
  howToPass: "Every image and video URL is public https and answers 200 (videos on staff-video/approved/ before they publish).",
  manualFix: "Approve the post again (it moves the video to the approved path), or re-upload the file from the Library.",
  ladder: [
    { label: "Move the media to the approved public path", directives: [{ kind: "video", set: { promote: "approved" } }], blocker: "missing-asset" },
    { label: "Re-upload the media to public storage", directives: [{ kind: "video", set: { reupload: "public" } }], blocker: "missing-asset" },
    { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" }
  ]
};
var sharedVideoCheck = {
  id: "video.not-shared-same-channel",
  version: 1,
  title: "No video file shared by two posts on one channel",
  appliesTo: { kinds: ["video"] },
  run(input) {
    const url = String(input.post.videoUrl || "").trim();
    if (!url) return pass("No video.");
    const ch = channelOf(input.post);
    const twins = (input.siblings || []).filter(
      (s) => s.id !== input.post.id && s.status !== "cancelled" && (socialChannelOf(s.channel) || s.channel) === ch && String(s.videoUrl || "").trim() === url
    );
    if (!twins.length) return pass();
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
    if (!input.post.videoUrl) return pass("No video.");
    const s = (_a2 = input.facts) == null ? void 0 : _a2.videoShake;
    if (!s || !Number.isFinite(s.score)) return skip("Shake not measured (no ffmpeg or the file could not be read).");
    if (s.score <= VIDEO_SHAKE_MAX_PX) return pass();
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
    if (!socialVideoRenderOutdated({ videoUrl: input.post.videoUrl, aiMeta: input.post.aiMeta }, input.env)) return pass();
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
var captionRequiredCheck = {
  id: "image.caption-required",
  version: 1,
  title: "On-screen caption on the image",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2, _b;
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireImageCaption) || !isTextImagePost(input.post)) return pass("Not required here.");
    const o = (_b = input.facts) == null ? void 0 : _b.imageOverlay;
    if (o === null || o === void 0) return skip("Could not read the image marker.");
    if (o) return pass();
    return { pass: false, measured: "no caption", limit: "caption band", reason: "The image has no on-screen caption.", blocker: "missing-asset" };
  },
  howToPass: "The first image of a text+image post carries our on-screen caption band.",
  manualFix: "Use Add caption on the post, or pick a gallery image and add the caption to it.",
  ladder: [
    { label: "Add the caption band to the image", directives: [{ kind: "image", set: { addCaption: true } }], blocker: "missing-generator-option" },
    { label: "Refit the image to the canvas, then add the caption", directives: [{ kind: "image", set: { refit: "canvas", addCaption: true } }], blocker: "missing-generator-option" },
    { label: "Make a new image with the caption", directives: [{ kind: "image", set: { source: "generate", addCaption: true } }], blocker: "missing-generator-option" }
  ]
};
var framedStillCheck = {
  id: "image.framed-still",
  version: 1,
  title: "Screenshot stills framed, not cropped",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2, _b;
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireFramedStills) || !isTextImagePost(input.post)) return pass("Not required here.");
    const p = (_b = input.facts) == null ? void 0 : _b.stillProblem;
    if (p === null || p === void 0) return skip("Framing not measured.");
    if (!p) return pass();
    return { pass: false, measured: "cover-cropped", limit: "framed", reason: p, blocker: "source-material" };
  },
  howToPass: "A screenshot still is framed on the brand background with nothing cropped.",
  manualFix: "Use Refit to platform canvas (framed) or Replace image.",
  ladder: [
    { label: "Refit to the platform canvas, framed", directives: [{ kind: "image", set: { refit: "framed" } }], blocker: "source-material" },
    { label: "Pick another gallery image", directives: [{ kind: "image", set: { source: "gallery" } }], blocker: "missing-asset" },
    { label: "Make a new image at the exact channel size", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
};
var channelAspectCheck = {
  id: "media.channel-aspect",
  version: 1,
  title: "Exact channel size and aspect",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2;
    const errs = (_a2 = input.facts) == null ? void 0 : _a2.creativeErrors;
    if (!errs) return skip("Media size not measured.");
    if (!errs.length) return pass();
    return { pass: false, measured: errs.length, limit: 0, reason: errs.map((e) => e.message).join(" "), blocker: "source-material" };
  },
  howToPass: "Each file is the exact size and aspect the channel needs (for example LinkedIn 1200x627, Instagram 1080x1350, Shorts 1080x1920) and within its file and duration caps.",
  manualFix: "Use Refit to platform canvas, or pick a gallery image already at the channel size.",
  ladder: [
    { label: "Refit the media to the channel canvas", directives: [{ kind: "image", set: { refit: "canvas" } }], blocker: "source-material" },
    { label: "Pick another gallery image at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true } }], blocker: "missing-asset" },
    { label: "Make a new image at the exact size", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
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
    if (bytes === null || bytes === void 0) return skip("No thumbnail, or its size could not be read.");
    if (bytes <= YOUTUBE_THUMBNAIL_MAX_BYTES) return pass();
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
function readerText(post) {
  const meta = post.aiMeta || {};
  return [post.caption, post.title, typeof meta.overlayText === "string" ? meta.overlayText : "", typeof meta.title === "string" ? meta.title : ""].filter(Boolean).join("\n");
}
var brandFitCheck = {
  id: "text.brand-fit",
  version: 1,
  title: "Copy fits this brand (no other brand's names or audience)",
  appliesTo: { kinds: ALL },
  run(input) {
    const b = input.brand;
    const key = String((b == null ? void 0 : b.brandKey) || "").toLowerCase();
    if (!key || !FLEET_BRAND_FIT[key]) return pass("No brand-fit rules for this desk.");
    const hits = findOffBrandTerms(readerText(input.post), { brandKey: key, ownTerms: b == null ? void 0 : b.brandOwnTerms, otherBrands: b == null ? void 0 : b.brandOtherBrands });
    if (!hits.length) return pass();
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
    if (!isTextImagePost(input.post)) return pass("Not an image post.");
    const p = (_a2 = input.facts) == null ? void 0 : _a2.instagramFraming;
    if (p === null || p === void 0) return skip("Framing not measured.");
    if (!p) return pass();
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
  appliesTo: { kinds: ALL },
  run(input) {
    var _a2;
    const proof = (_a2 = input.facts) == null ? void 0 : _a2.publishProof;
    if (!proof) return skip("Not published yet.");
    if (proof.ok) return pass();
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
  appliesTo: { kinds: ALL },
  run(input) {
    var _a2;
    const guard = (_a2 = input.facts) == null ? void 0 : _a2.republishGuard;
    if (!guard) return skip("Not a republish.");
    if (guard.ok) return pass();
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
var SOCIAL_PREFLIGHT_CHECKS = [
  channelAllowedCheck,
  channelPolicyCheck,
  youtubeTitleCheck,
  linkUtmCheck,
  marketingBanCheck,
  brandFitCheck,
  onePerDayCheck,
  publicPathCheck,
  sharedVideoCheck,
  renderVersionCheck,
  shakeCheck,
  captionRequiredCheck,
  framedStillCheck,
  instagramFramingCheck,
  channelAspectCheck,
  thumbnailSizeCheck,
  publishPlatformIdCheck,
  publishNoDuplicateCheck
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
function platformPostProof(result) {
  var _a2, _b;
  const id = String((_a2 = result == null ? void 0 : result.externalId) != null ? _a2 : "").trim();
  const url = String((_b = result == null ? void 0 : result.url) != null ? _b : "").trim();
  const idOk = Boolean(id) && !PLACEHOLDERS.has(id.toLowerCase()) && !/^buffer[:_]/i.test(id);
  const urlOk = Boolean(url) && isPlatformUrl(url);
  if (idOk || urlOk) return { ok: true, externalId: idOk ? id : "", url: urlOk ? url : "" };
  if (/^buffer[:_]/i.test(id)) return { ok: false, reason: "Buffer took the post, but no platform post id or live link came back." };
  if (id && PLACEHOLDERS.has(id.toLowerCase())) return { ok: false, reason: `The publish step stored a placeholder ("${id}") instead of the platform post id.` };
  return { ok: false, reason: "The platform returned no post id or live link, so the post cannot be confirmed live." };
}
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
  var _a2;
  const url = String((_a2 = result.url) != null ? _a2 : "").trim();
  if (url && isPlatformUrl(url)) return result;
  const built = platformPostUrl(channel, result.externalId);
  return built ? __spreadProps(__spreadValues({}, result), { url: built }) : result;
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
var PREFLIGHT_CARDS_PER_BRAND_PER_DAY = 20;
var TEST_BRAND = /^(hskrg-test|qa-|qa_|demo|test-|post_qa_revoke_)/i;
function slug(v) {
  return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function oneLine(v, max) {
  return String(v || "").replace(/[\r\n]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, max);
}
function preflightItemMarker(brand, desk, itemId) {
  return `<!-- preflight-item:${alertKey(`${slug(brand)}:${slug(desk)}:${itemId}`)} -->`;
}
function preflightDayMarker(brand, day) {
  return `<!-- preflight-day:${slug(brand)}:${day} -->`;
}
function preflightOverflowMarker(brand, day) {
  return `<!-- preflight-overflow:${slug(brand)}:${day} -->`;
}
function preflightCardTitle(e) {
  const item = oneLine(e.itemTitle || e.itemId, 80);
  return oneLine(`[Preflight] ${e.brandLabel || e.brand} ${e.desk}: ${item} failed ${e.checkIds.join(", ")}`, 180);
}
function preflightCardLabels(e) {
  return ["preflight", `brand:${slug(e.brand)}`, `desk:${slug(e.desk)}`, "owner:claude"];
}
function redact(text2, apiKey) {
  const out = String(text2 || "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|token)=([^&\s]+)/gi, "$1=[redacted]");
  return apiKey ? out.split(apiKey).join("[redacted]") : out;
}
function preflightBoardClient(cfg) {
  const headers = { Authorization: `Bearer ${cfg.apiKey}`, "x-org-id": cfg.org, "Content-Type": "application/json" };
  const call = async (method, path, body) => {
    const res = await cfg.fetchImpl(`${cfg.baseUrl}${path}`, { method, headers, body: body === void 0 ? void 0 : JSON.stringify(body) });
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
    async create(card) {
      var _a2;
      const made = await call("POST", "/api/issues", __spreadProps(__spreadValues({}, card), { status: "new" }));
      if (!((_a2 = made == null ? void 0 : made.issue) == null ? void 0 : _a2.id)) throw new Error("board create returned no id");
      return { id: made.issue.id };
    },
    async comment(id, body) {
      await call("POST", `/api/issues/${encodeURIComponent(id)}/comments`, { body });
    }
  };
}
async function filePreflightCard(e, opts = {}) {
  var _a2, _b, _c, _d;
  const config = opts.config || {};
  const apiKey = ((_b = (_a2 = config.apiKey) != null ? _a2 : process.env.HSKRG_AGENT_API_KEY) != null ? _b : "").trim();
  if (TEST_BRAND.test(e.brand)) return { status: "skipped", reason: "test-brand" };
  if (!opts.client && !apiKey) return { status: "skipped", reason: "no-key" };
  const client = opts.client || preflightBoardClient({
    apiKey,
    baseUrl: (config.baseUrl || process.env.HSKRG_WORK_URL || "https://hskrg-work.vercel.app").replace(/\/$/, ""),
    org: config.org || "hskrg",
    fetchImpl: config.fetchImpl || fetch
  });
  const now = (_c = opts.now) != null ? _c : /* @__PURE__ */ new Date();
  const day = now.toISOString().slice(0, 10);
  const stamp = `${now.toISOString().slice(0, 16).replace("T", " ")} UTC`;
  const body = redact(e.body, apiKey).slice(0, 12e3);
  try {
    const marker = preflightItemMarker(e.brand, e.desk, e.itemId);
    const open = (await client.search(marker)).filter((c) => c.status !== "done");
    const card = open[0];
    if (card) {
      if (e.event === "failed") {
        await client.comment(card.id, `Failed preflight again (${stamp}): ${e.checkIds.join(", ")}.

${body}`);
      } else {
        const who = oneLine(e.by || "unknown", 120);
        const why = oneLine(redact(e.reason || "", apiKey), 1e3);
        await client.comment(
          card.id,
          e.event === "overridden" ? `Overridden by ${who} (${stamp}). Reason: ${why || "(none given)"}` : `Passed preflight (${stamp})${e.by ? `, by ${who}` : ""}${why ? `. ${why}` : "."}`
        );
      }
      return { status: "commented", cardId: card.id };
    }
    if (e.event !== "failed") return { status: "skipped", reason: "no-card" };
    const dayMarker = preflightDayMarker(e.brand, day);
    const today = await client.search(dayMarker, { includeDone: true });
    const cap = (_d = opts.dailyCap) != null ? _d : PREFLIGHT_CARDS_PER_BRAND_PER_DAY;
    if (today.length >= cap) {
      const overflowMarker = preflightOverflowMarker(e.brand, day);
      let overflow = (await client.search(overflowMarker)).find((c) => c.status !== "done");
      if (!overflow) {
        overflow = await client.create({
          title: `[Preflight] overflow ${e.brandLabel || e.brand} ${day}`,
          description: `More than ${cap} items failed preflight for ${e.brandLabel || e.brand} on ${day} (UTC). Each one after the first ${cap} is a comment below.

${overflowMarker}`,
          labels: ["preflight", `brand:${slug(e.brand)}`, "owner:claude"]
        });
      }
      await client.comment(overflow.id, `${preflightCardTitle(e)}

${body}`);
      return { status: "overflow", cardId: overflow.id };
    }
    const made = await client.create({
      title: preflightCardTitle(e),
      description: `${body}

Staff: ${e.itemUrl}

${marker}
${dayMarker}`,
      labels: preflightCardLabels(e)
    });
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
async function head(url, fetchImpl, bytes = 65535) {
  var _a2;
  try {
    const res = await fetchImpl(url, { headers: { Range: `bytes=0-${bytes}` }, signal: AbortSignal.timeout(12e3) });
    const total = (_a2 = res.headers.get("content-range")) == null ? void 0 : _a2.split("/")[1];
    const length = Number(total || res.headers.get("content-length"));
    const body = res.ok ? new Uint8Array(await res.arrayBuffer()) : null;
    return { status: res.status, body, length: Number.isFinite(length) && length > 0 ? length : null };
  } catch (e) {
    return { status: 0, body: null, length: null };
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
    for (const url of [video, ...post.imageUrls || []].filter((u) => /^https:\/\//i.test(String(u)))) {
      const h = await head(url, fetchImpl, 1);
      if (h.status) status[url] = h.status;
    }
    facts.mediaStatus = status;
  }
  if (network && thumb && /^https:\/\//i.test(thumb)) {
    const h = await head(thumb, fetchImpl, 1);
    facts.thumbnailBytes = h.length;
  }
  return facts;
}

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
function stripHashtags(text2) {
  return String(text2 || "").split(/(https?:\/\/\S+)/g).map((part) => /^https?:\/\//.test(part) ? part : part.replace(/(^|\s)[#＃][\p{L}\p{N}_]+/gu, "$1")).join("").replace(/[ \t]{2,}/g, " ").replace(/[ \t]+\n/g, "\n").trim();
}
function dropBannedSentences(text2) {
  return String(text2 || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).filter((s) => !findBannedPavilionMarketingTerms(s).length).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}
function dayKey(t, timeZone) {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
  } catch (e) {
    return new Date(t).toISOString().slice(0, 10);
  }
}
function nextFreeDay(post, siblings, startDays, timeZone = "America/New_York") {
  const t = Date.parse(String(post.scheduledAt || ""));
  if (!Number.isFinite(t)) return null;
  const ch = socialChannelOf(post.channel) || post.channel;
  const taken = new Set(
    siblings.filter((s) => s.id !== post.id && ["scheduled", "publishing", "published"].includes(s.status) && (socialChannelOf(s.channel) || s.channel) === ch && s.scheduledAt).map((s) => dayKey(Date.parse(String(s.scheduledAt)), timeZone))
  );
  for (let d = startDays; d < startDays + 60; d++) {
    const next = t + d * 864e5;
    if (!taken.has(dayKey(next, timeZone))) return new Date(next).toISOString();
  }
  return null;
}
var nohook = (directive, what) => ({
  directive,
  reason: `This desk has no ${what} option wired for preflight retries.`,
  blocker: "missing-generator-option"
});
async function applySocialDirectives(input, directives, hooks = {}) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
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
  for (const d of directives) {
    const s = d.set;
    if (d.kind === "text") {
      if (s.titleTruncate === "word") {
        const max = Number(s.titleMax) || 70;
        if (post.title) post.title = truncateAtWord(post.title, max);
        else {
          const lines = post.caption.split("\n");
          const i = lines.findIndex((l) => l.trim());
          if (i >= 0) lines[i] = truncateAtWord(lines[i], max);
          post.caption = lines.join("\n");
        }
        applied.push("title truncated at a word boundary");
      } else if (s.stripHashtags || s.trimToChannelMax) {
        if (s.stripHashtags) post.caption = stripHashtags(post.caption);
        const max = (_a2 = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _a2.captionMax;
        if (s.trimToChannelMax && max && post.caption.length > max) post.caption = truncateAtWord(post.caption, max);
        applied.push("hashtags stripped and caption trimmed");
      } else if (s.dropOffBrandSentences) {
        const rules = { brandKey: (_b = input.brand) == null ? void 0 : _b.brandKey, ownTerms: (_c = input.brand) == null ? void 0 : _c.brandOwnTerms, otherBrands: (_d = input.brand) == null ? void 0 : _d.brandOtherBrands };
        post.caption = dropOffBrandSentences(post.caption, rules);
        if (post.title && findOffBrandTerms(post.title, rules).length) post.title = "";
        applied.push("sentences with another brand's terms dropped");
      } else if (s.dropBannedSentences) {
        post.caption = dropBannedSentences(post.caption);
        if (post.title && findBannedPavilionMarketingTerms(post.title).length) post.title = "";
        applied.push("sentences with banned names dropped");
      } else if (hooks.rewriteText) {
        const text2 = `${post.caption}
${post.title || ""}`;
        const avoidTerms = s.rewrite === "avoid-banned-terms" ? findBannedPavilionMarketingTerms(text2).map((h) => h.term) : s.rewrite === "brand-fit" || s.rewrite === "brand-fresh" ? findOffBrandTerms(text2, { brandKey: (_e = input.brand) == null ? void 0 : _e.brandKey, ownTerms: (_f = input.brand) == null ? void 0 : _f.brandOwnTerms, otherBrands: (_g = input.brand) == null ? void 0 : _g.brandOtherBrands }).map((h) => h.term) : void 0;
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
      } else unsupported.push(nohook(d, "copy rewrite (Write with limits)"));
    } else if (d.kind === "link") {
      const link = String(post.linkUrl || "").trim();
      if (s.drop) {
        post.linkUrl = "";
        applied.push("link dropped");
        continue;
      }
      let target = link;
      if (s.replace === "brand-home") {
        if (!((_h = input.brand) == null ? void 0 : _h.homeUrl)) {
          unsupported.push({ directive: d, reason: "No brand home page is set for this desk.", blocker: "missing-asset" });
          continue;
        }
        target = input.brand.homeUrl;
      }
      if (s.addUtm && target) {
        target = withSocialUtm(target, { channel: ch, campaign: ((_i = input.brand) == null ? void 0 : _i.utmCampaign) || "staff", content: post.id });
      }
      post.linkUrl = target;
      applied.push("link tagged");
    } else if (d.kind === "schedule") {
      const tz = ((_j = input.brand) == null ? void 0 : _j.timeZone) || "America/New_York";
      if (s.clear) {
        post.scheduledAt = null;
        applied.push("time cleared");
      } else {
        const at = nextFreeDay(post, input.siblings || [], s.shift === "next-free-week" ? 7 : 1, tz);
        if (!at) unsupported.push({ directive: d, reason: "No free day for this channel in the next 60 days.", blocker: "channel-or-brand-rule" });
        else {
          post.scheduledAt = at;
          applied.push(`moved to ${at.slice(0, 10)}`);
        }
      }
    } else if (d.kind === "post") {
      if (s.format === "channel-default") {
        if (hooks.conformFormat) merge(await hooks.conformFormat(post));
        else {
          const fmt = (_l = (_k = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _k.formats) == null ? void 0 : _l[0];
          if (fmt && fmt !== post.format) post.format = fmt;
          else unsupported.push({ directive: d, reason: "The post is already in the channel default format.", blocker: "channel-or-brand-rule" });
        }
      } else if (hooks.retarget) merge(await hooks.retarget(post, String(s.retarget || s.hold || "")));
      else unsupported.push({ directive: d, reason: "Moving a post to another channel needs an operator (a channel or brand rule).", blocker: "channel-or-brand-rule" });
    } else if (d.kind === "video") {
      if (s.promote || s.reupload) {
        if (hooks.promoteMedia) merge(await hooks.promoteMedia(post, s.reupload ? "reupload" : "approved"));
        else unsupported.push(nohook(d, s.reupload ? "media re-upload" : "move-to-approved-path"));
      } else if (s.uniqueFile) {
        if (hooks.copyVideo) merge(await hooks.copyVideo(post));
        else unsupported.push(nohook(d, "copy-video-to-its-own-file"));
      } else {
        Object.assign(videoSet, s);
        videoDirs.push(d);
      }
    } else if (d.kind === "image") {
      if (s.source === "gallery") {
        if (hooks.pickGalleryImage) merge(await hooks.pickGalleryImage(post, { exactSize: s.exactSize === true, avoid: typeof s.avoid === "string" ? s.avoid : void 0 }));
        else unsupported.push(nohook(d, "gallery pick"));
      } else if (s.source === "generate") {
        if (hooks.generateImage) merge(await hooks.generateImage(post, { exactSize: s.exactSize === true, addCaption: s.addCaption === true }));
        else unsupported.push({ directive: d, reason: "Generating a new image is off for this desk.", blocker: "missing-generator-option" });
      } else if (s.addCaption) {
        if (s.refit && hooks.refitImage) merge(await hooks.refitImage(post, "canvas"));
        if (hooks.addCaption) merge(await hooks.addCaption(post, { refit: s.refit === "canvas" }));
        else unsupported.push(nohook(d, "Add caption"));
      } else if (s.refit) {
        if (hooks.refitImage) merge(await hooks.refitImage(post, s.refit === "framed" ? "framed" : "canvas"));
        else unsupported.push(nohook(d, "Refit to platform canvas"));
      } else unsupported.push(nohook(d, `image ${JSON.stringify(s)}`));
    } else if (d.kind === "publish") {
      if (s.hold) {
        unsupported.push({ directive: d, reason: "Held as Not verified: a person checks the channel (sending again could post twice).", blocker: "account-or-connection" });
      } else if (hooks.readBackPublish) {
        const patch = await hooks.readBackPublish(post, s.readBack === "channel-search" ? "channel-search" : "platform");
        merge(patch);
        const proof = (_m = patch == null ? void 0 : patch.aiMeta) == null ? void 0 : _m.publishProof;
        if (proof) facts.publishProof = proof;
        applied.push(s.readBack === "channel-search" ? "searched the channel for the post" : "read the post back from the platform");
      } else unsupported.push(nohook(d, s.readBack === "channel-search" ? "channel search" : "publish read-back"));
    } else if (d.kind === "thumbnail") {
      const step = [1, 2, 3].includes(Number(s.step)) ? Number(s.step) : null;
      const thumbUrl = typeof ((_n = post.aiMeta) == null ? void 0 : _n.thumbnailUrl) === "string" ? String(post.aiMeta.thumbnailUrl) : "";
      if (hooks.fixThumbnail) {
        merge(
          await hooks.fixThumbnail(post, {
            step: step != null ? step : void 0,
            quality: typeof s.quality === "number" ? s.quality : void 0,
            resize: typeof s.resize === "string" ? s.resize : void 0,
            source: typeof s.source === "string" ? s.source : void 0,
            aggressive: s.aggressive === true
          })
        );
        applied.push(`thumbnail fixed by the desk (step ${step != null ? step : "?"})`);
      } else if (!hooks.storeThumbnail || !step) {
        unsupported.push(nohook(d, "thumbnail store (storeThumbnail) for the recompress / resize ladder"));
      } else if (!thumbUrl) {
        unsupported.push({ directive: d, reason: "The post has no thumbnail URL to re-encode.", blocker: "missing-asset" });
      } else {
        const src = hooks.loadThumbnail ? await hooks.loadThumbnail(post, thumbUrl) : await fetchThumbnail(thumbUrl);
        let out;
        try {
          out = await remediateYouTubeThumbnail(src, step, { sharp: hooks.thumbnailEncoder });
        } catch (err) {
          unsupported.push({ directive: d, reason: err instanceof Error ? err.message : "Thumbnail re-encode failed.", blocker: "missing-generator-option" });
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
      for (const d of videoDirs) unsupported.push(nohook(d, "Make video"));
    } else {
      const motion = {};
      if (typeof videoSet.supersample === "number") motion.supersample = videoSet.supersample;
      if (videoSet.kenBurns === "off") motion.mode = "gentle";
      if (videoSet.motion === "static") motion.mode = "static";
      merge(
        await hooks.renderVideo(post, {
          motion: Object.keys(motion).length ? motion : void 0,
          seed: videoSet.seed ? `${post.id}:${Date.now()}` : void 0,
          freshScript: videoSet.regenerate === "script"
        })
      );
      applied.push("video made again");
    }
  }
  return { post, unsupported, applied, facts: Object.keys(facts).length ? facts : void 0 };
}

// src/preflight/run.ts
function socialPreflightFingerprint(post, stage) {
  const media = (u) => String(u || "").trim().replace("/staff-video/unapproved/", "/staff-video/approved/");
  return preflightHash(
    JSON.stringify([
      stage === "draft" ? "draft" : "final",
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
  const target = { kind: socialPreflightKind(opts.post, opts.stage), channel: String(opts.post.channel || "").toLowerCase() };
  const out = await runPreflightWithRetries({
    registry: socialPreflightRegistry(),
    input: base,
    target,
    now: opts.now,
    fingerprint: (i) => socialPreflightFingerprint(i.post, opts.stage),
    regenerate: opts.retry === false ? void 0 : async (directives, _failures, ctx) => {
      const r = await applySocialDirectives(ctx.input, directives, opts.hooks);
      const gathered = opts.gatherFacts ? await opts.gatherFacts(r.post) : ctx.input.facts;
      const facts = r.facts ? __spreadValues(__spreadValues({}, gathered || {}), r.facts) : gathered;
      return { input: __spreadProps(__spreadValues({}, ctx.input), { post: r.post, facts }), unsupported: r.unsupported };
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
      health: String(r.health || "ok")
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
    probeStillFit: opts.probeStillFit
  });
  async function savePreflight(workspaceId, id, record, extraMeta) {
    await q(
      `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now()
       where workspace_id = $1 and id = $2`,
      [workspaceId, id, JSON.stringify(__spreadValues({ preflight: record }, extraMeta || {}))]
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
    const out = await preflightSocialPost({
      post,
      stage: o.stage || "approve",
      brand,
      siblings: await preflightSiblings(p),
      facts: o.stage === "draft" ? {} : await gatherSocialPreflightFacts(post, brand, probes),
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
    await savePreflight(workspaceId, id, out.record, meta ? Object.fromEntries(Object.entries(meta).filter(([k]) => k !== "preflight")) : void 0);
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
          JSON.stringify(input.meta),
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
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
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
      const res = await q(
        `update ${posts} set caption = case when channel ilike '%google%' then $6 else $3 end,
           scheduled_at = $4, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, edits.caption, edits.scheduledAt, statuses, stripGbpHashtags(edits.caption, "google_business")]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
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
      const res = await q(
        `update ${posts} set status = 'cancelled', updated_at = now()
         where workspace_id = $1 and id = $2 and status in ('draft', 'scheduled', 'failed')`,
        [workspaceId, id]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async deleteSocialPostRow(workspaceId, id) {
      var _a3;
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
    async markSocialPostPublished(id, result) {
      var _a3, _b, _c, _d, _e;
      const proof = platformPostProof(result);
      if (!proof.ok) {
        await markUnverified(id, `Not verified: ${proof.reason} Check the channel before sending again.`);
        return;
      }
      let url = String((_a3 = result.url) != null ? _a3 : "");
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
    async saveSocialPostVerify(id, verdict) {
      var _a3;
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
            observed: (_a3 = verdict.observed) != null ? _a3 : null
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
  const store = {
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
        await store.append(e);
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
      const events = await store.list({ workspaceId: filter.workspaceId, brand: filter.brand, sinceIso: since, limit: 1e3 });
      return openDeskDiscrepancies(events);
    },
    async dailyCounts(filter = {}) {
      var _a3;
      const since = new Date(Date.now() - ((_a3 = filter.days) != null ? _a3 : 7) * 864e5).toISOString();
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

// src/buffer/model.ts
var BUFFER_POLL_INTERVAL_MS = 30 * 60 * 1e3;
var BUFFER_RETRY_BASE_MS = 15 * 60 * 1e3;
var RCG_META_MAPPED_ONLY = "Mapped on the RCG Buffer login. Still publishes natively through Meta, not Buffer.";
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
    // Facebook and Instagram are mapped for status only and keep publishing natively (Meta) until
    // Rob switches them (Decision needed on PLAT-612).
    channels: [
      { workspaceId: "rob-referrals", channel: "tiktok", label: "Rob Referrals TikTok" },
      { workspaceId: "rob-referrals", channel: "facebook", label: "Rob Referrals Facebook", mappedOnly: RCG_META_MAPPED_ONLY },
      { workspaceId: "rob-referrals", channel: "instagram", label: "Rob Referrals Instagram", mappedOnly: RCG_META_MAPPED_ONLY }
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
    async saveVerify(post, result) {
      var _a3, _b, _c, _d, _e, _f;
      await opts.store.saveSocialPostVerify(post.id, {
        state: result.state,
        reasons: result.reasons,
        permalink: result.permalink,
        checkedAt: now().toISOString(),
        observed: result.observed ? {
          permalink: (_a3 = result.observed.permalink) != null ? _a3 : "",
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
var PAVILION_FACEBOOK_PAGE_ID = "61595750031480";
var AURAFLUX_FACEBOOK_PAGE_ID = "61596156366076";
var AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID = "1458796920643434";
var PAVILION_FACEBOOK_CLASSIC_PAGE_ID = "1470708326116228";
var META_PAGE_ID_ALIASES = {
  [AURAFLUX_FACEBOOK_PAGE_ID]: [AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID],
  [PAVILION_FACEBOOK_PAGE_ID]: [PAVILION_FACEBOOK_CLASSIC_PAGE_ID]
};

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
  const clean = withoutBufferOwnedConnections(rows).map((r) => __spreadValues({}, r));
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
    discrepancies: query.desk ? discrepancies.filter((d) => d.event.desk === query.desk) : discrepancies,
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
  instagramFramingProblem,
  sameNameDeskColumns,
  socialClaimLockKey,
  socialPreflightAction,
  socialPreflightNotify
});
