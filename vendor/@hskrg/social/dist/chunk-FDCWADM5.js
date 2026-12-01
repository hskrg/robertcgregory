import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/http.ts
var SocialPublishError = class extends Error {
  constructor(code, message, status, externalId) {
    super(message);
    this.name = "SocialPublishError";
    this.code = code;
    this.retryable = code === "rate_limit" || code === "transient";
    this.status = status;
    this.externalId = externalId;
  }
};
function codeForStatus(status) {
  if (status === 401 || status === 403) return "auth";
  if (status === 429) return "rate_limit";
  if (status >= 500) return "transient";
  return "platform";
}
function normalizeSocialError(err) {
  if (err instanceof SocialPublishError) return err;
  const message = err instanceof Error ? err.message : String(err);
  return new SocialPublishError("transient", message || "Unknown publish error.");
}
function resolveSocialContext(ctx) {
  var _a, _b;
  return {
    fetch: (_a = ctx == null ? void 0 : ctx.fetch) != null ? _a : ((input, init) => globalThis.fetch(input, init)),
    sleep: (_b = ctx == null ? void 0 : ctx.sleep) != null ? _b : ((ms) => new Promise((resolve) => setTimeout(resolve, ms)))
  };
}
function expectProvider(creds, provider) {
  if (creds.provider !== provider) {
    throw new SocialPublishError("config", `Expected ${provider} credentials, got ${creds.provider}.`);
  }
  return creds;
}
function errorText(body) {
  if (!body) return "";
  if (typeof body === "string") return body.slice(0, 300);
  if (typeof body !== "object") return "";
  const b = body;
  const err = b.error;
  if (err && typeof err === "object") {
    const e = err;
    if (typeof e.message === "string" && e.message) return e.message;
    if (typeof e.status === "string" && e.status) return e.status;
  }
  if (typeof b.error_description === "string" && b.error_description) return b.error_description;
  if (typeof err === "string" && err) return err;
  if (typeof b.message === "string" && b.message) return b.message;
  return "";
}
async function requestJson(ctx, label, url, init = {}, classify) {
  let res;
  try {
    res = await ctx.fetch(url, init);
  } catch (err) {
    throw new SocialPublishError("transient", `${label}: ${err instanceof Error ? err.message : String(err)}`);
  }
  const text = await res.text().catch(() => "");
  let body = null;
  if (text) {
    try {
      body = JSON.parse(text);
    } catch (e) {
      body = text;
    }
  }
  const custom = classify == null ? void 0 : classify(res.status, body);
  if (custom) {
    const e = new SocialPublishError(custom.code, `${label}: ${custom.message}`, res.status);
    if (custom.metaCode != null && Number.isFinite(custom.metaCode)) e.metaCode = custom.metaCode;
    throw e;
  }
  if (!res.ok) {
    throw new SocialPublishError(codeForStatus(res.status), `${label}: ${errorText(body) || `HTTP ${res.status}`}`, res.status);
  }
  return { data: body, headers: res.headers, status: res.status };
}
async function fetchMediaBytes(ctx, label, url) {
  let res;
  try {
    res = await ctx.fetch(url);
  } catch (err) {
    throw new SocialPublishError("transient", `${label}: media download failed: ${err instanceof Error ? err.message : String(err)}`);
  }
  if (!res.ok) {
    const code = res.status >= 500 ? "transient" : "validation";
    throw new SocialPublishError(code, `${label}: media download returned HTTP ${res.status}.`, res.status);
  }
  const bytes = await res.arrayBuffer();
  if (!bytes.byteLength) throw new SocialPublishError("validation", `${label}: media file is empty.`);
  return bytes;
}
function bearer(token, extra = {}) {
  return __spreadValues({ Authorization: `Bearer ${token}` }, extra);
}

// src/image-overlay.ts
var OVERLAY_TEXT_MAX = 48;
function postOverlayText(overlayText, fallback) {
  const pick = (raw) => {
    const text = String(raw || "").replace(/https?:\/\/\S+/g, "").replace(/#[\p{L}\p{N}_]+/gu, "").replace(/\s+/g, " ").trim();
    if (!text) return "";
    const first = text.split(new RegExp("(?<=[.!?])\\s"))[0] || text;
    if (first.length <= OVERLAY_TEXT_MAX) return first.replace(/[.,;:]+$/, "");
    const words = first.split(" ");
    let out = "";
    for (const w of words) {
      if ((out ? `${out} ${w}` : w).length > OVERLAY_TEXT_MAX) break;
      out = out ? `${out} ${w}` : w;
    }
    return (out || first.slice(0, OVERLAY_TEXT_MAX)).replace(/[.,;:!?-]+$/, "");
  };
  return pick(overlayText) || pick(fallback);
}
function isTextImagePost(post) {
  const fmt = String(post.format || "");
  if (String(post.videoUrl || "").trim()) return false;
  if (["video", "short", "reel", "long"].includes(fmt)) return false;
  return (post.imageUrls || []).some((u) => String(u || "").trim());
}
function imageOverlayFromMeta(aiMeta, imageUrl) {
  var _a, _b;
  const meta = aiMeta && typeof aiMeta === "object" ? aiMeta : {};
  if (meta.imageOverlayConfirmed === true) return true;
  const url = String(imageUrl || "").trim();
  const stamp = meta.imageOverlay;
  if (stamp && typeof stamp === "object" && stamp.text && url && stamp.url === url) return true;
  const post = meta.post;
  if (meta.imageSource === "ai" && ((_a = post == null ? void 0 : post.visual) == null ? void 0 : _a.type) !== "video" && String(((_b = post == null ? void 0 : post.visual) == null ? void 0 : _b.overlayText) || "").trim()) return true;
  return null;
}
var IMAGE_OVERLAY_MESSAGE = "Image has no on-screen caption text. Use New image (site or gallery) so the headline band is added, or pick an image that already shows the caption.";
var IMAGE_OVERLAY_WARNING = "No on-screen caption: add one when Add caption is available.";

// src/token-health.ts
var SOCIAL_APP_REGISTRY = {
  meta_pavilion_staff: { id: "META_STAFF_APP_ID", secret: "META_STAFF_APP_SECRET" },
  meta_br_smm: { id: "META_APP_ID", secret: "META_APP_SECRET" },
  meta_auraflux: { id: "META_APP_ID", secret: "META_APP_SECRET" },
  tiktok_main: { key: "TIKTOK_CLIENT_KEY", keySecret: "TIKTOK_CLIENT_SECRET" },
  google_youtube: { id: "YOUTUBE_CLIENT_ID", secret: "YOUTUBE_CLIENT_SECRET" },
  google_business: { id: "GOOGLE_BUSINESS_CLIENT_ID", secret: "GOOGLE_BUSINESS_CLIENT_SECRET" },
  linkedin_main: { id: "LINKEDIN_CLIENT_ID", secret: "LINKEDIN_CLIENT_SECRET" }
};
function defaultAppKeyForChannel(product, channel) {
  if (channel === "facebook" || channel === "instagram") {
    if (product === "pavilion") return "meta_pavilion_staff";
    if (product === "businessrocket") return "meta_br_smm";
    return "meta_auraflux";
  }
  if (channel === "tiktok") return "tiktok_main";
  if (channel === "youtube") return "google_youtube";
  if (channel === "google_business") return "google_business";
  if (channel === "linkedin") return "linkedin_main";
  return product === "pavilion" ? "meta_pavilion_staff" : product === "businessrocket" ? "meta_br_smm" : "meta_auraflux";
}
function defaultAppScopeForWorkspace(workspaceId, product) {
  const brand = workspaceId === product || workspaceId === "br" || workspaceId === "hskrg";
  return brand ? "internal_brand" : "customer_saas";
}
function resolveAppCredentials(appKey, env = process.env) {
  var _a, _b, _c, _d, _e, _f;
  const row = SOCIAL_APP_REGISTRY[appKey];
  if (!row) return null;
  if (row.key && row.keySecret) {
    const clientId2 = ((_a = env[row.key]) == null ? void 0 : _a.trim()) || "";
    const clientSecret2 = ((_b = env[row.keySecret]) == null ? void 0 : _b.trim()) || "";
    return clientId2 && clientSecret2 ? { clientId: clientId2, clientSecret: clientSecret2 } : null;
  }
  const idName = row.id;
  const secretName = row.secret;
  if (!idName || !secretName) return null;
  let clientId = ((_c = env[idName]) == null ? void 0 : _c.trim()) || "";
  let clientSecret = ((_d = env[secretName]) == null ? void 0 : _d.trim()) || "";
  if (appKey === "meta_pavilion_staff" && (!clientId || !clientSecret)) {
    clientId = ((_e = env.META_APP_ID) == null ? void 0 : _e.trim()) || clientId;
    clientSecret = ((_f = env.META_APP_SECRET) == null ? void 0 : _f.trim()) || clientSecret;
  }
  return clientId && clientSecret ? { clientId, clientSecret } : null;
}
var EXPIRING_MS = 24 * 60 * 60 * 1e3;
var NON_REFRESHABLE_EXPIRING_MS = 14 * 24 * 60 * 60 * 1e3;
function expiringWindowMs(input) {
  const n = String(input.network || "").toLowerCase();
  if (n === "facebook" || n === "instagram" || n === "meta") return NON_REFRESHABLE_EXPIRING_MS;
  if (n === "linkedin" && !input.hasRefreshToken) return NON_REFRESHABLE_EXPIRING_MS;
  return EXPIRING_MS;
}
function healthFromExpiresAt(expiresAt, now = Date.now(), opts = {}) {
  var _a;
  if (!expiresAt) return "ok";
  const t = typeof expiresAt === "number" ? expiresAt : Date.parse(String(expiresAt));
  if (!Number.isFinite(t)) return "ok";
  if (t <= now) return "expired";
  if (t - now <= ((_a = opts.windowMs) != null ? _a : EXPIRING_MS)) return "expiring";
  return "ok";
}
function tokenHealthBadge(health, expiresAt, now = Date.now(), opts) {
  const h = health || "ok";
  if (h === "revoked") return { label: "Needs reconnect", tone: "bad" };
  if (h === "error") return { label: "Needs reconnect", tone: "bad" };
  if (h === "degraded") return { label: "Check failed, retrying", tone: "warn" };
  if (h === "expired") {
    if (opts == null ? void 0 : opts.refreshable) return { label: "Needs reconnect", tone: "bad" };
    return { label: "Expired", tone: "bad" };
  }
  if (h === "expiring") {
    if (opts == null ? void 0 : opts.refreshable) return { label: "OK", tone: "ok" };
    const t = expiresAt ? typeof expiresAt === "number" ? expiresAt : Date.parse(String(expiresAt)) : NaN;
    if (Number.isFinite(t) && t > now) {
      const days = Math.max(1, Math.ceil((t - now) / (24 * 60 * 60 * 1e3)));
      return { label: `Expires in ${days} day${days === 1 ? "" : "s"}`, tone: "warn" };
    }
    return { label: "Expires soon", tone: "warn" };
  }
  return { label: "OK", tone: "ok" };
}
function accountNeedsReconnect(health) {
  return health === "expired" || health === "revoked" || health === "error";
}
var META_AUTH_ERROR_CODES = /* @__PURE__ */ new Set([190, 102, 10]);
var META_AUTH_SUBCODES = {
  458: "App not installed",
  459: "User checkpointed",
  460: "Password changed",
  463: "Token expired",
  464: "Unconfirmed user",
  467: "Invalid access token"
};
function isMetaAuthErrorCode(code) {
  if (code == null || code === "") return false;
  const n = typeof code === "number" ? code : Number(code);
  if (!Number.isFinite(n)) return false;
  return META_AUTH_ERROR_CODES.has(n);
}
function isPublishAuthFailure(opts) {
  var _a;
  if (opts.metaCode != null && opts.metaCode !== "" && Number.isFinite(Number(opts.metaCode))) {
    return isMetaAuthErrorCode(opts.metaCode);
  }
  const status = (_a = opts.httpStatus) != null ? _a : 0;
  if (status === 401) return true;
  if (status && status !== 401) return false;
  return opts.code === "auth";
}
function metaErrorCodeOf(err) {
  var _a, _b, _c;
  if (!err || typeof err !== "object") return null;
  const e = err;
  for (const v of [e.metaCode, (_a = e.error) == null ? void 0 : _a.code, (_c = (_b = e.body) == null ? void 0 : _b.error) == null ? void 0 : _c.code]) {
    if (v == null || v === "") continue;
    const n = Number(v);
    if (Number.isFinite(n)) return n;
  }
  return null;
}
function authFailureAccountPlatforms(network) {
  const key = String(network || "").trim().toLowerCase();
  if (key === "meta" || key === "facebook") return ["meta", "facebook"];
  if (key === "instagram") return ["instagram"];
  if (key === "gbp" || key === "google_business") return ["google_business"];
  return key ? [key] : [];
}
function authFailureMarksAccount(failedNetwork, accountPlatform) {
  return authFailureAccountPlatforms(failedNetwork).includes(String(accountPlatform || "").trim().toLowerCase());
}
function tokenHealthAlterSql(table) {
  const expires = table === "social_integrations" ? "" : `alter table ${table} add column if not exists expires_at timestamptz;`;
  return `
alter table ${table} add column if not exists app_key text not null default '';
alter table ${table} add column if not exists app_scope text not null default 'internal_brand';
${expires}
alter table ${table} add column if not exists last_checked_at timestamptz;
alter table ${table} add column if not exists health text not null default 'ok';
`.trim();
}
function backfillAppKeySql(table, product, channelColumn = "channel") {
  const meta = defaultAppKeyForChannel(product, "facebook");
  const col = channelColumn;
  return `
update ${table} set app_key = case
  when ${col} in ('facebook','instagram') then '${meta}'
  when ${col} = 'tiktok' then 'tiktok_main'
  when ${col} = 'youtube' then 'google_youtube'
  when ${col} = 'google_business' then 'google_business'
  when ${col} = 'linkedin' then 'linkedin_main'
  else '${meta}'
end
where coalesce(app_key, '') = '';
`.trim();
}

// src/social-connections.ts
function socialAccountHealthMigrationSql(table, opts = {}) {
  var _a;
  if (!/^[a-z][a-z0-9_]*$/.test(table)) throw new Error("Invalid social account table name");
  const alerts = (_a = opts.alertsTable) != null ? _a : "social_connection_alerts";
  if (!/^[a-z][a-z0-9_]*$/.test(alerts)) throw new Error("Invalid alerts table name");
  return `
-- PLAT-529: last error / last OK on every social account row (columns, not meta jsonb).
alter table ${table} add column if not exists last_error text;
alter table ${table} add column if not exists last_error_at timestamptz;
alter table ${table} add column if not exists last_ok_at timestamptz;
alter table ${table} add column if not exists last_error_http int;
alter table ${table} add column if not exists health text not null default 'ok';

-- PLAT-529: one open alert per brand:network:class. A repeat does not re-alert; recovery deletes it.
create table if not exists ${alerts} (
  key text primary key,
  brand text not null,
  network text not null,
  class text not null,
  workspace_id text not null default '',
  account_label text not null default '',
  first_failed_at timestamptz not null default now(),
  last_failed_at timestamptz not null default now(),
  last_error text not null default '',
  failures int not null default 1
);
`.trim();
}
function socialConnectionFailing(c) {
  var _a;
  if (((_a = c.allowlist) == null ? void 0 : _a.state) === "mismatch") return true;
  if (c.status === "error" || c.health === "revoked" || c.health === "expired" || c.health === "error") return true;
  if (c.failingClass && c.failingClass !== "transient" && c.failingClass !== "not_pinned" && c.failingClass !== "expiring") {
    if ((c.failingClass === "auth" || c.failingClass === "wrong_page") && alertSupersededByOk(c)) return false;
    return true;
  }
  return false;
}
function alertSupersededByOk(c) {
  var _a, _b;
  const ok = c.lastOkAt ? Date.parse(c.lastOkAt) : NaN;
  const since = c.failingSince ? Date.parse(c.failingSince) : NaN;
  const err = c.lastErrorAt ? Date.parse(c.lastErrorAt) : NaN;
  if (!Number.isFinite(ok) || !Number.isFinite(since) || ok <= since) return false;
  if (Number.isFinite(err) && err >= ok) return false;
  if (c.failingClass === "wrong_page" && ((_a = c.allowlist) == null ? void 0 : _a.state) !== "ok" && ((_b = c.allowlist) == null ? void 0 : _b.state) !== "not_set") return false;
  return true;
}
function parseSocialConnections(raw) {
  var _a, _b, _c, _d, _e, _f;
  if (!Array.isArray(raw)) return [];
  const str = (v) => typeof v === "string" ? v : v == null ? null : String(v);
  const out = [];
  for (const r of raw) {
    if (!r || typeof r !== "object") continue;
    const o = r;
    if (typeof o.brand !== "string" || typeof o.network !== "string") continue;
    const allow = o.allowlist && typeof o.allowlist === "object" ? o.allowlist : null;
    out.push({
      brand: o.brand,
      brandId: (_a = str(o.brandId)) != null ? _a : void 0,
      network: o.network,
      workspaceId: (_b = str(o.workspaceId)) != null ? _b : void 0,
      accountLabel: (_c = str(o.accountLabel)) != null ? _c : void 0,
      accountRef: (_d = str(o.accountRef)) != null ? _d : void 0,
      connected: o.connected === true,
      status: str(o.status),
      health: str(o.health),
      failingClass: (_e = str(o.failingClass)) != null ? _e : null,
      failingSince: str(o.failingSince),
      lastError: str(o.lastError),
      lastErrorAt: str(o.lastErrorAt),
      lastOkAt: str(o.lastOkAt),
      lastErrorHttp: typeof o.lastErrorHttp === "number" ? o.lastErrorHttp : null,
      reconnectBy: str(o.reconnectBy),
      reconnectUrl: str(o.reconnectUrl),
      allowlist: allow && typeof allow.state === "string" ? __spreadValues({
        state: allow.state,
        expected: Array.isArray(allow.expected) ? allow.expected.map(String) : void 0,
        actual: (_f = str(allow.actual)) != null ? _f : void 0
      }, str(allow.aliasOf) ? { aliasOf: str(allow.aliasOf) } : {}) : null
    });
  }
  return out;
}
function socialAlertKey(brand, network, cls) {
  const n = (s) => String(s || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
  return `${n(brand)}:${n(network)}:${cls}`;
}
function memorySocialAlertStore(seed = []) {
  const rows = new Map(seed.map((r) => [r.key, r]));
  return {
    rows,
    get: async (k) => {
      var _a;
      return (_a = rows.get(k)) != null ? _a : null;
    },
    put: async (r) => void rows.set(r.key, r),
    remove: async (k) => void rows.delete(k),
    list: async () => [...rows.values()]
  };
}
function sqlSocialAlertStore(query, table = "social_connection_alerts") {
  if (!/^[a-z][a-z0-9_]*$/.test(table)) throw new Error("Invalid alerts table name");
  const iso = (v) => v instanceof Date ? v.toISOString() : String(v || "");
  const toRec = (r) => ({
    key: String(r.key),
    brand: String(r.brand),
    network: String(r.network),
    class: String(r.class),
    workspaceId: String(r.workspace_id || ""),
    accountLabel: String(r.account_label || ""),
    firstFailedAt: iso(r.first_failed_at),
    lastFailedAt: iso(r.last_failed_at),
    lastError: String(r.last_error || ""),
    failures: Number(r.failures || 1)
  });
  return {
    async get(key) {
      const res = await query(`select * from ${table} where key = $1`, [key]);
      return res.rows[0] ? toRec(res.rows[0]) : null;
    },
    async put(r) {
      await query(
        `insert into ${table} (key, brand, network, class, workspace_id, account_label, first_failed_at, last_failed_at, last_error, failures)
         values ($1, $2, $3, $4, $5, $6, $7::timestamptz, $8::timestamptz, $9, $10)
         on conflict (key) do update set last_failed_at = excluded.last_failed_at, last_error = excluded.last_error,
           failures = excluded.failures, account_label = excluded.account_label`,
        [r.key, r.brand, r.network, r.class, r.workspaceId || "", r.accountLabel || "", r.firstFailedAt, r.lastFailedAt, r.lastError.slice(0, 500), r.failures]
      );
    },
    async remove(key) {
      await query(`delete from ${table} where key = $1`, [key]);
    },
    async list() {
      const res = await query(`select * from ${table} order by first_failed_at asc`);
      return res.rows.map(toRec);
    }
  };
}
var CLASS_TEXT = {
  auth: "needs reconnect (auth failure)",
  transient: "check failing (provider unreachable)",
  publish: "publish failing",
  wrong_page: "connected to the wrong Page",
  not_pinned: "Page id not pinned",
  expiring: "reconnect due soon",
  paused: "has a paused post past its day (not publishing)"
};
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
async function raiseSocialAlert(input) {
  var _a;
  const key = socialAlertKey(input.brand, input.network, input.class);
  const at = new Date((_a = input.now) != null ? _a : Date.now()).toISOString();
  const existing = await input.store.get(key);
  const message = String(input.message || "").slice(0, 500);
  if (existing) {
    const record2 = __spreadProps(__spreadValues({}, existing), { lastFailedAt: at, lastError: message || existing.lastError, failures: existing.failures + 1 });
    await input.store.put(record2);
    return { alerted: false, record: record2 };
  }
  const record = {
    key,
    brand: input.brand,
    network: input.network,
    class: input.class,
    workspaceId: input.workspaceId,
    accountLabel: input.accountLabel,
    firstFailedAt: at,
    lastFailedAt: at,
    lastError: message,
    failures: 1
  };
  await input.store.put(record);
  if (input.class === "transient") return { alerted: false, record };
  const title = `${input.brand} ${socialNetworkLabel(input.network)} ${CLASS_TEXT[input.class]}`;
  const body = [
    `${title}.`,
    input.accountLabel ? `Account: ${input.accountLabel}.` : "",
    message ? `Error: ${message}` : "",
    `First seen ${formatEt(at)}.`
  ].filter(Boolean).join("\n");
  await input.send({ key, title, body, record });
  return { alerted: true, record };
}
async function resolveSocialAlert(input) {
  var _a;
  const classes = (_a = input.classes) != null ? _a : ["auth", "transient", "publish", "wrong_page", "not_pinned"];
  const cleared = [];
  for (const c of classes) {
    const key = socialAlertKey(input.brand, input.network, c);
    if (await input.store.get(key)) {
      await input.store.remove(key);
      cleared.push(key);
    }
  }
  return cleared;
}
var clip = (s, n) => s.length > n ? `${s.slice(0, n - 1).trimEnd()}\u2026` : s;
function socialConnectionNotifications(opts) {
  var _a, _b, _c, _d, _e;
  const out = [];
  for (const c of opts.connections) {
    const due = !socialConnectionFailing(c) ? reconnectDueNotification(c, opts.href) : null;
    if (due) out.push(due);
    if (!socialConnectionFailing(c)) continue;
    const cls = ((_a = c.allowlist) == null ? void 0 : _a.state) === "mismatch" ? "wrong_page" : c.failingClass && c.failingClass !== "transient" && c.failingClass !== "expiring" ? c.failingClass : "auth";
    const net = socialNetworkLabel(c.network);
    const err = c.lastError ? `: ${c.lastError.replace(/\s+/g, " ")}` : "";
    const what = cls === "wrong_page" ? `connected to ${((_b = c.allowlist) == null ? void 0 : _b.actual) || "another Page"}, expected ${(((_c = c.allowlist) == null ? void 0 : _c.expected) || []).join(" or ") || "the brand Page"}` : CLASS_TEXT[cls];
    out.push({
      id: `socialconn:${socialAlertKey(c.brand, c.network, cls)}`,
      source: "social",
      brand: c.brand,
      severity: "error",
      title: clip(`Social ${net} ${what}${cls === "wrong_page" ? "" : err}`, 220),
      href: opts.href,
      firstSeen: (_e = (_d = c.failingSince) != null ? _d : c.lastErrorAt) != null ? _e : null,
      resolved: false
    });
  }
  return out;
}
var REMINDER_BUCKETS = [2, 3, 7, 14, 30];
function reconnectDueNotification(c, href, now = Date.now()) {
  if (!c.reconnectBy) return null;
  const t = Date.parse(c.reconnectBy);
  if (!Number.isFinite(t) || t <= now) return null;
  const left = Math.ceil((t - now) / 864e5);
  const bucket = REMINDER_BUCKETS.find((d) => left <= d);
  if (!bucket) return null;
  const day = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" }).format(new Date(t));
  return {
    id: `socialconn:${socialAlertKey(c.brand, c.network, "expiring")}:${bucket}d`,
    source: "social",
    brand: c.brand,
    severity: left <= 3 ? "error" : "warning",
    title: `Social ${socialNetworkLabel(c.network)}: reconnect by ${day} (${left} day${left === 1 ? "" : "s"} left). Click to reconnect.`,
    href: c.reconnectUrl || href,
    firstSeen: null,
    resolved: false
  };
}
function socialConnectionsBannerText(connections) {
  const bad = connections.filter(socialConnectionFailing);
  if (!bad.length) return null;
  const names = [...new Set(bad.map((c) => socialNetworkLabel(c.network)))];
  const first = bad[0];
  const tail = first.lastErrorAt ? ` Last error ${formatEt(first.lastErrorAt)}${first.lastError ? `: ${clip(first.lastError, 160)}` : ""}` : "";
  return `${names.join(", ")} ${bad.length === 1 ? "needs" : "need"} attention.${tail}`;
}
function lastErrorLine(c) {
  if (!c.lastErrorAt && !c.lastError) return null;
  const when = c.lastErrorAt ? formatEt(c.lastErrorAt) : "time unknown";
  const http = c.lastErrorHttp ? ` (HTTP ${c.lastErrorHttp})` : "";
  return `Last error ${when}${http}${c.lastError ? `: ${clip(c.lastError, 300)}` : ""}`;
}
function lastOkLine(c) {
  return c.lastOkAt ? `Last OK ${formatEt(c.lastOkAt)}` : "Last OK: never verified";
}
function fleetSetupNotifications(orgs, href = "/staff/diagnostics") {
  var _a, _b, _c, _d;
  const out = [];
  for (const o of orgs) {
    for (const n of [...(_b = (_a = o.social) == null ? void 0 : _a.needsSetup) != null ? _b : [], ...(_d = (_c = o.blog) == null ? void 0 : _c.needsSetup) != null ? _d : []]) {
      out.push({
        id: `fleet:${o.orgId}:${n.platform}:${n.permission}`,
        source: "fleet",
        brand: o.label,
        severity: "warning",
        title: `Fleet report setup: ${n.platform} needs ${n.permission}. ${n.how}`.slice(0, 220),
        href,
        firstSeen: null,
        resolved: false
      });
    }
  }
  return out;
}
function createTimedCache(opts) {
  let value = null;
  let inflight = null;
  const start = (now) => {
    if (!inflight) {
      inflight = opts.load().then((v) => {
        value = { at: now, v };
        return v;
      }).catch(() => value == null ? void 0 : value.v).finally(() => {
        inflight = null;
      });
    }
    return inflight;
  };
  return {
    /** Fresh value, or the last good value when the load is slower than timeoutMs. */
    async get(now = Date.now()) {
      if (value && now - value.at < opts.ttlMs) return value.v;
      const p = start(now);
      let timer;
      const timeout = new Promise((resolve) => {
        var _a;
        timer = setTimeout(() => resolve(void 0), opts.timeoutMs);
        (_a = timer.unref) == null ? void 0 : _a.call(timer);
      });
      const v = await Promise.race([p, timeout]);
      if (timer) clearTimeout(timer);
      return v != null ? v : value == null ? void 0 : value.v;
    },
    /** Wait for the full load (no timeout). For the notifications page and the mute API. */
    async full(now = Date.now()) {
      if (value && now - value.at < opts.ttlMs) return value.v;
      return start(now);
    },
    /** Seed from a full build (the notifications page) so the banner matches it. */
    set(v, now = Date.now()) {
      value = { at: now, v };
    }
  };
}
async function findNotificationForMute(opts) {
  var _a;
  const fast = await opts.fast().catch(() => []);
  const hit = fast.find((n) => n.id === opts.id);
  if (hit) return hit;
  const full = await opts.full().catch(() => []);
  return (_a = full.find((n) => n.id === opts.id)) != null ? _a : null;
}
var ET = "America/New_York";
function formatEt(iso) {
  if (!iso) return "never";
  const t = Date.parse(iso);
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
function socialErrorSuperseded(c) {
  const err = c.lastErrorAt ? Date.parse(c.lastErrorAt) : NaN;
  const ok = c.lastOkAt ? Date.parse(c.lastOkAt) : NaN;
  return Number.isFinite(err) && Number.isFinite(ok) && ok > err;
}
function failingSinceText(c) {
  var _a;
  if (c.failingSince && Number.isFinite(Date.parse(c.failingSince))) return `failing since ${formatEt(c.failingSince)}`;
  if (c.lastErrorAt && Number.isFinite(Date.parse(c.lastErrorAt))) return `failing (first failure not recorded; last failure ${formatEt(c.lastErrorAt)})`;
  if (((_a = c.allowlist) == null ? void 0 : _a.state) === "mismatch") return "failing (wrong Page found by the daily check; no alert recorded yet)";
  return "failing (first failure time not recorded)";
}
function connectionLine(c) {
  var _a, _b, _c;
  const net = socialNetworkLabel(c.network);
  const who = c.accountLabel ? ` (${c.accountLabel})` : "";
  const parts = [];
  if (!c.connected && !socialConnectionFailing(c)) parts.push("not connected");
  else if (socialConnectionFailing(c)) parts.push(failingSinceText(c));
  else if (c.health === "degraded") parts.push("connected, last check could not reach the provider (retrying)");
  else parts.push("connected");
  if (((_a = c.allowlist) == null ? void 0 : _a.state) === "mismatch") parts.push(`WRONG PAGE: ${c.allowlist.actual || "?"} (expected ${(c.allowlist.expected || []).join(" or ") || "?"})`);
  if (((_b = c.allowlist) == null ? void 0 : _b.state) === "not_set") parts.push("Page id not pinned (allowlist not set)");
  if (((_c = c.allowlist) == null ? void 0 : _c.state) === "ok" && c.allowlist.aliasOf) parts.push(`Page id ${c.allowlist.actual} is the same Page as pinned ${c.allowlist.aliasOf}`);
  if (c.reconnectBy) {
    const left = Math.ceil((Date.parse(c.reconnectBy) - Date.now()) / 864e5);
    const day = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" }).format(new Date(c.reconnectBy));
    parts.push(`RECONNECT BY ${day}${Number.isFinite(left) ? ` (${Math.max(0, left)} day${left === 1 ? "" : "s"})` : ""}${c.reconnectUrl ? `: ${c.reconnectUrl}` : ""}`);
  }
  const stale = !socialConnectionFailing(c) && socialErrorSuperseded(c);
  if (!stale && (c.lastErrorAt || c.lastError)) parts.push(`last error ${formatEt(c.lastErrorAt)}${c.lastErrorHttp ? ` HTTP ${c.lastErrorHttp}` : ""}${c.lastError ? `: ${clip(c.lastError.replace(/\s+/g, " "), 200)}` : ""}`);
  parts.push(`last OK ${formatEt(c.lastOkAt)}`);
  return `- ${c.brand} ${net}${who}: ${parts.join(" \xB7 ")}`;
}
function formatSocialConnectionsSection(connections, opts = {}) {
  var _a;
  const lines = ["## Social connections"];
  const sorted = [...connections].sort(
    (a, b) => Number(socialConnectionFailing(b)) - Number(socialConnectionFailing(a)) || a.brand.localeCompare(b.brand) || a.network.localeCompare(b.network)
  );
  if (!sorted.length) lines.push("- No brand reported social connections yet.");
  for (const c of sorted) lines.push(connectionLine(c));
  for (const m of (_a = opts.missing) != null ? _a : []) lines.push(`- ${m}: did not report social connections (brand not on @hskrg/social 1.4 yet, or slice failed)`);
  return lines.join("\n");
}
function socialConnectionsDigest(connections) {
  const bad = connections.filter(socialConnectionFailing);
  if (!bad.length) return null;
  const subject = `Social connections failing: ${bad.length} (${[...new Set(bad.map((c) => `${c.brand} ${socialNetworkLabel(c.network)}`))].slice(0, 4).join(", ")})`;
  const text = [
    `${bad.length} social connection${bad.length === 1 ? " is" : "s are"} failing. Fix in each brand's Staff > Social > Accounts.`,
    "",
    ...bad.map(connectionLine),
    "",
    "Sent once a day by the Fleet morning report job, only when something is failing."
  ].join("\n");
  return { subject, text };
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
  var _a, _b, _c;
  const list = (_a = input.allowlist) != null ? _a : defaultSocialAllowlist();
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
function isPinnedSocialRef(workspaceId, network, ref, allowlist) {
  return checkSocialAllowlist({ workspaceId, network, accountRef: ref, allowlist }).state === "ok";
}
function squash(s) {
  return String(s || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function allowlistAlertBrand(brand, workspaceId) {
  const ws = String(workspaceId || "").trim();
  const own = !ws || ws === "br" || ws === "op" || ws === "af" || squash(brand).includes(squash(ws)) || squash(ws).includes(squash(brand));
  return own ? brand : `${brand} ${ws}`;
}
function legacyAllowlistAlertBrand(brand, workspaceId) {
  const ws = String(workspaceId || "");
  return `${brand}${ws && ws !== "br" ? ` ${ws}` : ""}`;
}
async function runSocialAllowlistCheck(input) {
  const out = [];
  for (const r of input.rows) {
    const res = checkSocialAllowlist({ workspaceId: r.workspaceId, network: r.network, accountRef: r.accountRef, allowlist: input.allowlist });
    let alerted = false;
    const brand = allowlistAlertBrand(input.brand, r.workspaceId);
    const legacy = legacyAllowlistAlertBrand(input.brand, r.workspaceId);
    const legacyOpen = legacy !== brand && input.store ? Boolean(await input.store.get(socialAlertKey(legacy, r.network, "wrong_page"))) : false;
    const alertBrand = legacyOpen ? legacy : brand;
    if (input.store && input.send) {
      if (res.state === "mismatch") {
        alerted = (await raiseSocialAlert({
          store: input.store,
          send: input.send,
          brand: alertBrand,
          network: r.network,
          class: "wrong_page",
          message: `Connected to ${res.actual}${r.accountLabel ? ` (${r.accountLabel})` : ""}; allowed: ${res.expected.join(", ")}.`,
          workspaceId: r.workspaceId,
          accountLabel: r.accountLabel,
          now: input.now
        })).alerted;
      } else if (res.state === "ok") {
        await resolveSocialAlert({ store: input.store, brand: alertBrand, network: r.network, classes: ["wrong_page"] });
      }
    }
    out.push(__spreadProps(__spreadValues({ workspaceId: r.workspaceId, network: r.network }, res), { alerted }));
  }
  return out;
}
function publishFailureInfo(input) {
  var _a, _b;
  const err = input.error;
  const pub = err instanceof SocialPublishError ? err : null;
  const message = err instanceof Error ? err.message : String(err != null ? err : "");
  const metaCode = metaErrorCodeOf(err);
  const httpStatus = (_a = pub == null ? void 0 : pub.status) != null ? _a : null;
  const auth = isPublishAuthFailure({ code: pub == null ? void 0 : pub.code, httpStatus, metaCode });
  const transient = !auth && (pub ? pub.retryable : false);
  return {
    auth,
    transient,
    httpStatus,
    providerCode: metaCode != null ? String(metaCode) : (_b = pub == null ? void 0 : pub.code) != null ? _b : null,
    message,
    markPlatforms: auth ? authFailureAccountPlatforms(input.network) : []
  };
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
function socialAccountChannels(row) {
  var _a;
  const own = lower(row.platform || row.channel || row.network);
  if (!own) return [];
  if (own === "meta") {
    const ig = String((_a = (row.meta || {}).igUserId) != null ? _a : "").trim();
    return ig ? ["facebook", "instagram"] : ["facebook"];
  }
  return [normalNetwork(own)];
}
function socialAccountRef(row, network) {
  const net = normalNetwork(network || socialAccountNetwork(row));
  const meta = row.meta || {};
  const pick = (...v) => {
    var _a;
    return String((_a = v.find((x) => String(x != null ? x : "").trim() && !/^pending/i.test(String(x)))) != null ? _a : "").trim();
  };
  if (net === "facebook") return pick(meta.pageId, row.accountRef, row.externalAccountId, row.externalId);
  if (net === "instagram") return pick(meta.igUserId, row.accountRef);
  if (net === "linkedin") return pick(meta.organizationUrn, row.accountRef, row.externalAccountId, row.externalId);
  return pick(row.accountRef, row.externalAccountId, row.externalId);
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
  var _a, _b, _c, _d, _e, _f;
  if (!row) return result("disconnected");
  if (row.connected === false) return result("disconnected");
  const status = lower((_a = row.status) != null ? _a : row.connected ? "connected" : "");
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
function socialAccountUsable(row, opts = {}) {
  return socialAccountUsability(row, opts).usable;
}
function usableSocialChannels(rows, opts = {}) {
  const out = /* @__PURE__ */ new Set();
  for (const row of rows) {
    for (const network of socialAccountChannels(row)) {
      if (socialAccountUsable(row, __spreadProps(__spreadValues({}, opts), { network }))) out.add(network);
    }
  }
  return [...out];
}

export {
  SocialPublishError,
  codeForStatus,
  normalizeSocialError,
  resolveSocialContext,
  expectProvider,
  errorText,
  requestJson,
  fetchMediaBytes,
  bearer,
  OVERLAY_TEXT_MAX,
  postOverlayText,
  isTextImagePost,
  imageOverlayFromMeta,
  IMAGE_OVERLAY_MESSAGE,
  IMAGE_OVERLAY_WARNING,
  SOCIAL_APP_REGISTRY,
  defaultAppKeyForChannel,
  defaultAppScopeForWorkspace,
  resolveAppCredentials,
  NON_REFRESHABLE_EXPIRING_MS,
  expiringWindowMs,
  healthFromExpiresAt,
  tokenHealthBadge,
  accountNeedsReconnect,
  META_AUTH_ERROR_CODES,
  META_AUTH_SUBCODES,
  isMetaAuthErrorCode,
  isPublishAuthFailure,
  metaErrorCodeOf,
  authFailureAccountPlatforms,
  authFailureMarksAccount,
  tokenHealthAlterSql,
  backfillAppKeySql,
  socialAccountHealthMigrationSql,
  socialConnectionFailing,
  parseSocialConnections,
  socialAlertKey,
  memorySocialAlertStore,
  sqlSocialAlertStore,
  socialNetworkLabel,
  raiseSocialAlert,
  resolveSocialAlert,
  socialConnectionNotifications,
  reconnectDueNotification,
  socialConnectionsBannerText,
  lastErrorLine,
  lastOkLine,
  fleetSetupNotifications,
  createTimedCache,
  findNotificationForMute,
  formatEt,
  socialErrorSuperseded,
  failingSinceText,
  formatSocialConnectionsSection,
  socialConnectionsDigest,
  BUSINESS_ROCKET_FACEBOOK_PAGE_ID,
  FCW_FACEBOOK_PAGE_ID,
  PAVILION_FACEBOOK_PAGE_ID,
  AURAFLUX_FACEBOOK_PAGE_ID,
  ROB_REFERRALS_FACEBOOK_PAGE_ID,
  AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID,
  PAVILION_FACEBOOK_CLASSIC_PAGE_ID,
  META_PAGE_ID_ALIASES,
  ROB_REFERRALS_YOUTUBE_CHANNEL_ID,
  PAVILION_LINKEDIN_ORG_URN,
  AURAFLUX_LINKEDIN_ORG_URN,
  BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT,
  PERSONAL_LINKEDIN_WORKSPACES,
  defaultSocialAllowlist,
  checkSocialAllowlist,
  isPinnedSocialRef,
  allowlistAlertBrand,
  runSocialAllowlistCheck,
  publishFailureInfo,
  socialAccountNetwork,
  socialAccountChannels,
  socialAccountRef,
  socialAccountUsability,
  socialAccountUsable,
  usableSocialChannels
};
