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

export {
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
  backfillAppKeySql
};
