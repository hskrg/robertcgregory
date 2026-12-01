import {
  IMAGE_OVERLAY_MESSAGE,
  isTextImagePost
} from "./chunk-OOHGDEQB.js";
import {
  UNAPPROVED_VIDEO_PREFIX,
  currentSocialRenderVersion,
  socialRenderVersionOf,
  socialVideoRenderOutdated
} from "./chunk-X3AH7HJ6.js";
import {
  VIDEO_SHAKE_MAX_PX,
  videoShakeMessage
} from "./chunk-4YJTYG4G.js";
import {
  SOCIAL_CHANNEL_RULES,
  YOUTUBE_TITLE_MAX,
  gbpHashtagMessage,
  gbpSendText,
  imageSizeFromBytes,
  isGbpChannel,
  socialChannelOf,
  validateSocialPost,
  withSocialUtm,
  youtubeTitleBlocked
} from "./chunk-HACLB4U5.js";
import {
  findBannedPavilionMarketingTerms
} from "./chunk-WPTYTXJM.js";
import {
  __objRest,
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
  var _a2, _b;
  return {
    fetch: (_a2 = ctx == null ? void 0 : ctx.fetch) != null ? _a2 : ((input, init) => globalThis.fetch(input, init)),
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
  const text2 = await res.text().catch(() => "");
  let body = null;
  if (text2) {
    try {
      body = JSON.parse(text2);
    } catch (e) {
      body = text2;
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
  var _a2;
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
  const scopes = ((_a2 = opts.scopes) == null ? void 0 : _a2.length) ? opts.scopes : META_PUBLISH_SCOPES;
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
  var _a2, _b;
  return {
    id: String(p.id),
    name: String(p.name || p.id),
    accessToken: String(p.access_token || fallbackToken),
    igUserId: String(((_a2 = p.instagram_business_account) == null ? void 0 : _a2.id) || ""),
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
  var _a2, _b;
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
  for (const scope of ((_a2 = inspected == null ? void 0 : inspected.data) == null ? void 0 : _a2.granular_scopes) || []) {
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
    var _a2;
    const c = expectProvider(creds, "meta");
    if (!c.igUserId) {
      throw new SocialPublishError(
        "config",
        "This Facebook Page has no Instagram business account linked. Link it in Meta Business Suite, then reconnect."
      );
    }
    const ig = c.igUserId;
    const token = c.pageAccessToken;
    const video = ((_a2 = post.videoUrl) == null ? void 0 : _a2.trim()) || "";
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

// src/pre-publish.ts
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
function socialPrePublishHold(result, stage, at = /* @__PURE__ */ new Date()) {
  return { reason: result.reason, flags: result.flags, stage, at: at.toISOString() };
}
function readSocialPrePublishHold(aiMeta) {
  const raw = aiMeta && typeof aiMeta === "object" ? aiMeta.prePublishHold : null;
  if (!raw || typeof raw !== "object") return null;
  const h = raw;
  if (typeof h.reason !== "string" || !h.reason) return null;
  const flags = Array.isArray(h.flags) ? h.flags.filter((f) => Boolean(f) && typeof f === "object").map((f) => ({ field: String(f.field || "caption"), message: String(f.message || "") })) : [];
  const stage = h.stage === "draft" || h.stage === "approve" ? h.stage : "publish";
  return { reason: h.reason, flags, stage, at: typeof h.at === "string" ? h.at : "" };
}
function youtubeTitleCount(title) {
  const length = title.replace(/\s+/g, " ").trim().length;
  return { length, max: YOUTUBE_TITLE_MAX, over: length > YOUTUBE_TITLE_MAX, label: `${length} / ${YOUTUBE_TITLE_MAX}` };
}
function captionTitleLine(caption) {
  return caption.split("\n").map((l) => l.trim()).find(Boolean) || "";
}
function withCaptionTitleLine(caption, title) {
  const next = title.replace(/\s+/g, " ").trim();
  const lines = caption.split("\n");
  const at = lines.findIndex((l) => l.trim());
  if (at < 0) return next;
  lines[at] = next;
  return lines.join("\n");
}
var _a;
var YOUTUBE_PLATFORM_TITLE_MAX = (_a = SOCIAL_CHANNEL_RULES.youtube.titleMax) != null ? _a : 100;
function youtubeCaptionTitleProblem(caption, context) {
  const title = captionTitleLine(caption);
  if (!title) return "YouTube needs a title. The first line of the caption is the YouTube title.";
  const blocked = youtubeTitleBlocked(title, context);
  if (!blocked) return null;
  if (blocked === "YouTube title is over 70 characters.") {
    return `YouTube title is over ${YOUTUBE_TITLE_MAX} characters (${youtubeTitleCount(title).length}). Shorten the first line of the caption.`;
  }
  return `${blocked} The first line of the caption is the YouTube title.`;
}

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
  var _a2, _b, _c, _d, _e, _f;
  const row = SOCIAL_APP_REGISTRY[appKey];
  if (!row) return null;
  if (row.key && row.keySecret) {
    const clientId2 = ((_a2 = env[row.key]) == null ? void 0 : _a2.trim()) || "";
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
  var _a2;
  if (!expiresAt) return "ok";
  const t = typeof expiresAt === "number" ? expiresAt : Date.parse(String(expiresAt));
  if (!Number.isFinite(t)) return "ok";
  if (t <= now) return "expired";
  if (t - now <= ((_a2 = opts.windowMs) != null ? _a2 : EXPIRING_MS)) return "expiring";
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
  var _a2;
  if (opts.metaCode != null && opts.metaCode !== "" && Number.isFinite(Number(opts.metaCode))) {
    return isMetaAuthErrorCode(opts.metaCode);
  }
  const status = (_a2 = opts.httpStatus) != null ? _a2 : 0;
  if (status === 401) return true;
  if (status && status !== 401) return false;
  return opts.code === "auth";
}
function metaErrorCodeOf(err) {
  var _a2, _b, _c;
  if (!err || typeof err !== "object") return null;
  const e = err;
  for (const v of [e.metaCode, (_a2 = e.error) == null ? void 0 : _a2.code, (_c = (_b = e.body) == null ? void 0 : _b.error) == null ? void 0 : _c.code]) {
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
  var _a2;
  if (!/^[a-z][a-z0-9_]*$/.test(table)) throw new Error("Invalid social account table name");
  const alerts = (_a2 = opts.alertsTable) != null ? _a2 : "social_connection_alerts";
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
  var _a2;
  if (c.failingClass && c.failingClass !== "transient" && c.failingClass !== "not_pinned" && c.failingClass !== "expiring") return true;
  if (((_a2 = c.allowlist) == null ? void 0 : _a2.state) === "mismatch") return true;
  if (c.status === "error" || c.health === "revoked" || c.health === "expired" || c.health === "error") return true;
  return false;
}
function parseSocialConnections(raw) {
  var _a2, _b, _c, _d, _e, _f;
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
      brandId: (_a2 = str(o.brandId)) != null ? _a2 : void 0,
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
      var _a2;
      return (_a2 = rows.get(k)) != null ? _a2 : null;
    },
    put: async (r) => void rows.set(r.key, r),
    remove: async (k) => void rows.delete(k),
    list: async () => [...rows.values()]
  };
}
function sqlSocialAlertStore(query, table = "social_connection_alerts") {
  if (!/^[a-z][a-z0-9_]*$/.test(table)) throw new Error("Invalid alerts table name");
  const iso2 = (v) => v instanceof Date ? v.toISOString() : String(v || "");
  const toRec = (r) => ({
    key: String(r.key),
    brand: String(r.brand),
    network: String(r.network),
    class: String(r.class),
    workspaceId: String(r.workspace_id || ""),
    accountLabel: String(r.account_label || ""),
    firstFailedAt: iso2(r.first_failed_at),
    lastFailedAt: iso2(r.last_failed_at),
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
  var _a2;
  const key = socialAlertKey(input.brand, input.network, input.class);
  const at = new Date((_a2 = input.now) != null ? _a2 : Date.now()).toISOString();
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
  var _a2;
  const classes = (_a2 = input.classes) != null ? _a2 : ["auth", "transient", "publish", "wrong_page", "not_pinned"];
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
  var _a2, _b, _c, _d, _e;
  const out = [];
  for (const c of opts.connections) {
    const due = !socialConnectionFailing(c) ? reconnectDueNotification(c, opts.href) : null;
    if (due) out.push(due);
    if (!socialConnectionFailing(c)) continue;
    const cls = ((_a2 = c.allowlist) == null ? void 0 : _a2.state) === "mismatch" ? "wrong_page" : c.failingClass && c.failingClass !== "transient" && c.failingClass !== "expiring" ? c.failingClass : "auth";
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
  var _a2, _b, _c, _d;
  const out = [];
  for (const o of orgs) {
    for (const n of [...(_b = (_a2 = o.social) == null ? void 0 : _a2.needsSetup) != null ? _b : [], ...(_d = (_c = o.blog) == null ? void 0 : _c.needsSetup) != null ? _d : []]) {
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
        var _a2;
        timer = setTimeout(() => resolve(void 0), opts.timeoutMs);
        (_a2 = timer.unref) == null ? void 0 : _a2.call(timer);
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
  var _a2;
  const fast = await opts.fast().catch(() => []);
  const hit = fast.find((n) => n.id === opts.id);
  if (hit) return hit;
  const full = await opts.full().catch(() => []);
  return (_a2 = full.find((n) => n.id === opts.id)) != null ? _a2 : null;
}
var ET = "America/New_York";
function formatEt(iso2) {
  if (!iso2) return "never";
  const t = Date.parse(iso2);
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
  var _a2;
  if (c.failingSince && Number.isFinite(Date.parse(c.failingSince))) return `failing since ${formatEt(c.failingSince)}`;
  if (c.lastErrorAt && Number.isFinite(Date.parse(c.lastErrorAt))) return `failing (first failure not recorded; last failure ${formatEt(c.lastErrorAt)})`;
  if (((_a2 = c.allowlist) == null ? void 0 : _a2.state) === "mismatch") return "failing (wrong Page found by the daily check; no alert recorded yet)";
  return "failing (first failure time not recorded)";
}
function connectionLine(c) {
  var _a2, _b, _c;
  const net = socialNetworkLabel(c.network);
  const who = c.accountLabel ? ` (${c.accountLabel})` : "";
  const parts = [];
  if (!c.connected && !socialConnectionFailing(c)) parts.push("not connected");
  else if (socialConnectionFailing(c)) parts.push(failingSinceText(c));
  else if (c.health === "degraded") parts.push("connected, last check could not reach the provider (retrying)");
  else parts.push("connected");
  if (((_a2 = c.allowlist) == null ? void 0 : _a2.state) === "mismatch") parts.push(`WRONG PAGE: ${c.allowlist.actual || "?"} (expected ${(c.allowlist.expected || []).join(" or ") || "?"})`);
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
  var _a2;
  const lines = ["## Social connections"];
  const sorted = [...connections].sort(
    (a, b) => Number(socialConnectionFailing(b)) - Number(socialConnectionFailing(a)) || a.brand.localeCompare(b.brand) || a.network.localeCompare(b.network)
  );
  if (!sorted.length) lines.push("- No brand reported social connections yet.");
  for (const c of sorted) lines.push(connectionLine(c));
  for (const m of (_a2 = opts.missing) != null ? _a2 : []) lines.push(`- ${m}: did not report social connections (brand not on @hskrg/social 1.4 yet, or slice failed)`);
  return lines.join("\n");
}
function socialConnectionsDigest(connections) {
  const bad = connections.filter(socialConnectionFailing);
  if (!bad.length) return null;
  const subject = `Social connections failing: ${bad.length} (${[...new Set(bad.map((c) => `${c.brand} ${socialNetworkLabel(c.network)}`))].slice(0, 4).join(", ")})`;
  const text2 = [
    `${bad.length} social connection${bad.length === 1 ? " is" : "s are"} failing. Fix in each brand's Staff > Social > Accounts.`,
    "",
    ...bad.map(connectionLine),
    "",
    "Sent once a day by the Fleet morning report job, only when something is failing."
  ].join("\n");
  return { subject, text: text2 };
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
  var _a2, _b;
  const err = input.error;
  const pub = err instanceof SocialPublishError ? err : null;
  const message = err instanceof Error ? err.message : String(err != null ? err : "");
  const metaCode = metaErrorCodeOf(err);
  const httpStatus = (_a2 = pub == null ? void 0 : pub.status) != null ? _a2 : null;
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

// src/youtube-thumbnail.ts
var YOUTUBE_THUMBNAIL_MAX_BYTES = 2 * 1024 * 1024;
var BOXES = [
  { width: 1920, height: 1080 },
  { width: 1280, height: 720 }
];
var QUALITIES = [88, 80, 72, 64, 56, 48];
function mb(n) {
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
function thumbnailContentType(bytes, url = "") {
  var _a2;
  const sniffed = (_a2 = imageSizeFromBytes(bytes)) == null ? void 0 : _a2.mime;
  if (sniffed === "image/png") return "image/png";
  if (sniffed === "image/jpeg") return "image/jpeg";
  return /\.png(\?|$)/i.test(url) ? "image/png" : "image/jpeg";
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
async function fitYouTubeThumbnail(input, opts = {}) {
  var _a2;
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const maxBytes = (_a2 = opts.maxBytes) != null ? _a2 : YOUTUBE_THUMBNAIL_MAX_BYTES;
  if (bytes.byteLength <= maxBytes) {
    return { bytes, contentType: thumbnailContentType(bytes, opts.url), note: "" };
  }
  const sharp = opts.sharp === void 0 ? await loadSharp() : opts.sharp;
  if (!sharp) {
    throw new Error(`YouTube thumbnail is ${mb(bytes.byteLength)}. The limit is ${mb(maxBytes)}, and no image encoder is available to shrink it.`);
  }
  const source = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let smallest = bytes.byteLength;
  for (const box of BOXES) {
    for (const quality of QUALITIES) {
      const out = await sharp(source, { failOn: "none" }).rotate().resize({ width: box.width, height: box.height, fit: "inside", withoutEnlargement: true }).jpeg({ quality, mozjpeg: true }).toBuffer();
      smallest = Math.min(smallest, out.byteLength);
      if (out.byteLength <= maxBytes) {
        return {
          bytes: new Uint8Array(out.buffer, out.byteOffset, out.byteLength),
          contentType: "image/jpeg",
          note: `Thumbnail was ${mb(bytes.byteLength)}; sent as a ${mb(out.byteLength)} JPEG (quality ${quality}, within ${box.width}x${box.height}).`
        };
      }
    }
  }
  throw new Error(`YouTube thumbnail is ${mb(bytes.byteLength)} and could not be brought under ${mb(maxBytes)} (best ${mb(smallest)}).`);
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
  const note = `${what} the thumbnail: ${mb(bytes.byteLength)} to ${mb(out.byteLength)} JPEG, quality ${enc.quality}, ${width}x${height}${small}${fits ? "" : `, still over ${mb(maxBytes)}`}.`;
  return { bytes: new Uint8Array(out.buffer, out.byteOffset, out.byteLength), contentType: "image/jpeg", fits, width, height, note };
}
async function youtubeThumbnailForUpload(input, opts = {}) {
  var _a2;
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const maxBytes = (_a2 = opts.maxBytes) != null ? _a2 : YOUTUBE_THUMBNAIL_MAX_BYTES;
  if (bytes.byteLength <= maxBytes) {
    return { thumb: { bytes, contentType: thumbnailContentType(bytes, opts.url), note: "" } };
  }
  const sharp = opts.sharp === void 0 ? await loadSharp() : opts.sharp;
  const skipped = (why) => `Published without the custom thumbnail: it is ${mb(bytes.byteLength)} (limit ${mb(maxBytes)}) and ${why} Set a smaller thumbnail in YouTube Studio.`;
  if (!sharp) return { thumb: null, warning: skipped("no image encoder (sharp) was available to shrink it.") };
  let smallest = bytes.byteLength;
  for (const step of [1, 2, 3]) {
    try {
      const out = await remediateYouTubeThumbnail(bytes, step, { maxBytes, sharp });
      smallest = Math.min(smallest, out.bytes.byteLength);
      if (out.fits) return { thumb: { bytes: out.bytes, contentType: "image/jpeg", note: out.note } };
    } catch (err) {
      const why = err instanceof Error ? err.message : String(err);
      return { thumb: null, warning: skipped(`it could not be re-encoded (${why.replace(/\.$/, "")}).`) };
    }
  }
  return { thumb: null, warning: skipped(`recompress, resize and aggressive re-encode could not get it under (best ${mb(smallest)}).`) };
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
function fleetBrandKeyOf(id) {
  const k = String(id || "").trim().toLowerCase();
  if (!k) return null;
  if (k === "br" || k === "businessrocket" || k === "business-rocket") return "businessrocket";
  if (k === "pavilion" || k === "onpavilion") return "pavilion";
  if (k === "auraflux" || k === "af") return "auraflux";
  return null;
}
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
function socialRowPublishVerdict(input) {
  var _a2, _b;
  const ids = input.externalPostIds || {};
  const links = input.liveLinks || {};
  const waiting = new Set(input.waiting || []);
  const missing = [];
  let anyWaiting = false;
  for (const n of input.networks) {
    const proof = platformPostProof({ externalId: (_a2 = ids[n]) != null ? _a2 : "", url: (_b = links[n]) != null ? _b : "" });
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
function liveLinkOverdue(since, now = /* @__PURE__ */ new Date(), graceMinutes = LIVE_LINK_GRACE_MINUTES) {
  if (!since) return false;
  const t = typeof since === "string" ? Date.parse(since) : since.getTime();
  if (!Number.isFinite(t)) return false;
  return now.getTime() - t >= graceMinutes * 6e4;
}
function bufferSentLinkState(opts) {
  var _a2, _b;
  const now = (_a2 = opts.now) != null ? _a2 : /* @__PURE__ */ new Date();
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
    "Create four Free Buffer logins: Business Rocket, Pavilion, AuraFlux, and RCG. Do not buy a plan.",
    "On Business Rocket connect only BR TikTok, BR Google Business, and CFJC Google Business. The Google user must be a Manager of the CFJC profile. Do not invite CFJC as a Buffer user.",
    "On Pavilion connect Pavilion TikTok and Pavilion Google Business.",
    "On RCG connect Rob Referrals TikTok (@robertcgregory). Its key is BUFFER_API_KEY_RCG. Remove @robertcgregory from the Pavilion login.",
    "On AuraFlux connect AuraFlux Google Business and AuraFlux TikTok (@auafluxco). Move TikTok off the unaudited native app.",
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
  const str = (v, max = 200) => String(v != null ? v : "").trim().slice(0, max);
  const http = input.lastErrorHttp == null || input.lastErrorHttp === "" ? null : Number(input.lastErrorHttp);
  const appKey = str(input.appKey, 60);
  return {
    brand: str(input.brand, 80),
    workspaceId: str(input.workspaceId, 80),
    network: str(input.network, 40).toLowerCase(),
    accountLabel: str(input.accountLabel, 160),
    accountRef: safeConnectionIdentity(input.accountRef),
    appKey,
    clientKeyName: str(input.clientKeyName, 60) || appClientKeyName(appKey),
    identity: safeConnectionIdentity(input.identity),
    connectedBy: safeConnectionIdentity(input.connectedBy),
    connectedAt: iso(input.connectedAt),
    status: input.status == null ? null : str(input.status, 30),
    health: input.health == null ? null : str(input.health, 30),
    lastVerifiedAt: iso(input.lastVerifiedAt),
    expiresAt: iso(input.expiresAt),
    expiryNote: str(input.expiryNote, 120),
    lastError: input.lastError == null || input.lastError === "" ? null : str(input.lastError, 300),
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
function channelKey(post) {
  return bufferCutoverKey(post.workspaceId, post.channel);
}
function selectBufferSends(posts, flags, nowIso) {
  const nowMs = Date.parse(nowIso);
  const queued = /* @__PURE__ */ new Map();
  for (const post of posts) {
    if (post.handoff !== "queued") continue;
    const key = channelKey(post);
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
    const key = channelKey(post);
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
    input: __spreadValues({
      text: text2,
      channelId,
      dueAt,
      asset
    }, post.channel === "google_business" ? { metadata: { google: { type: "whats_new" } } } : {})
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
  const waiting = posts.filter((p) => p.handoff === "queued" && channelKey(p) === key).length;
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
  const skip2 = new Set(opts.skipIds || AF_TIKTOK_SKIP_IDS);
  const due = opts.posts.filter((post) => {
    if (skip2.has(post.id)) return false;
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
  for (const id of skip2) {
    if (opts.posts.some((p) => p.id === id)) {
      out.push({ id, action: "skip", reason: "Unaudited TikTok app. Do not auto-publish." });
    }
  }
  const slots = /* @__PURE__ */ new Map();
  const nextSlot = (key) => {
    var _a2;
    let list = slots.get(key);
    if (!list) {
      list = (opts.openSlots[key] || []).filter((iso2) => Date.parse(iso2) > nowMs).sort((a, b) => Date.parse(a) - Date.parse(b));
      slots.set(key, list);
    }
    return (_a2 = list.shift()) != null ? _a2 : null;
  };
  const ordered = keep.slice().sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt) || a.id.localeCompare(b.id));
  for (const post of ordered) {
    if (isPavilionWorkspace(post.workspaceId) && post.channel === "google_business") {
      out.push({ id: post.id, action: "hold", reason: "Pavilion GBP stays off until Google verifies it." });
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
  let run = await runPreflight(opts.registry, input, opts.target);
  const attempts = [{ n: 0, at: now().toISOString(), directives: [], steps: [], failures: run.failures }];
  const tried = /* @__PURE__ */ new Set();
  const usedSteps = /* @__PURE__ */ new Map();
  for (let n = 1; n <= max && !run.pass && opts.regenerate; n++) {
    const pick3 = nextDirectives(opts.registry, run.failures, n, tried, usedSteps);
    if (!pick3) break;
    tried.add(pick3.key);
    for (const s of pick3.steps) usedSteps.set(s.checkId, s.step);
    const attempt = { n, at: now().toISOString(), directives: pick3.directives, steps: pick3.steps, failures: [] };
    try {
      const out = await opts.regenerate(pick3.directives, run.failures, { attempt: n, input, steps: pick3.steps });
      input = out.input;
      if ((_c = out.unsupported) == null ? void 0 : _c.length) {
        attempt.unsupported = out.unsupported.map((u) => __spreadProps(__spreadValues({}, u), { reason: safePreflightText(u.reason, 300) }));
      }
      run = await runPreflight(opts.registry, input, opts.target);
    } catch (err) {
      attempt.error = safePreflightText(err instanceof Error ? err.message : String(err));
    }
    attempt.failures = run.failures;
    attempts.push(attempt);
  }
  const fingerprint = opts.fingerprint ? opts.fingerprint(input) : "";
  const record = buildPreflightRecord({ registry: opts.registry, target: opts.target, attempts, checks: run.checks, pass: run.pass, fingerprint, at: now() });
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
function reviewItemLines(item) {
  return [
    `${item.title} (${item.checkId} v${item.version})`,
    `Why it failed: ${item.whyFailed}`,
    `Why it can't pass automatically: ${item.whyNotAutomatic.summary}`,
    ...item.whyNotAutomatic.retries.map((r) => {
      var _a2;
      return `  Retry ${r.n}: ${r.changed}. Still failed: ${r.stillFailed} (blocker: ${(_a2 = PREFLIGHT_BLOCKER_LABEL[r.blocker]) != null ? _a2 : r.blocker})`;
    }),
    `What it takes to pass: ${item.whatItTakes.criteria}`,
    ...item.whatItTakes.manualFix ? [`Suggested manual fix: ${item.whatItTakes.manualFix}`] : []
  ];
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
function dayIn(iso2, timeZone) {
  const t = Date.parse(iso2);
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
    const mb2 = (n) => `${(n / 1024 / 1024).toFixed(2)} MB`;
    return { pass: false, measured: mb2(bytes), limit: "2 MB", reason: `The thumbnail is ${mb2(bytes)}, YouTube's limit is 2 MB.`, blocker: "source-material" };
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
function republishNoDuplicateRefusal(guard) {
  if (!guard || guard.ok) return null;
  const c = publishNoDuplicateCheck;
  return `Preflight ${c.id} v${c.version}: ${guard.reason || "This post already has a live copy."} How to pass: ${c.howToPass}`;
}
function gbpHashtagReason(caption) {
  const r = gbpSendText(caption);
  return r.ok ? null : gbpHashtagMessage(r.tags);
}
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
  var _a2;
  const status = String(p.status || "");
  if (status === "failed") return { eligible: true, why: "failed", rollbackFirst: false };
  if (isOverduePost({ status, scheduledAt: (_a2 = p.scheduledAt) != null ? _a2 : null }, now)) return { eligible: true, why: "overdue", rollbackFirst: false };
  if (status !== "published" && status !== "partial") return { eligible: false };
  if (NOT_LIVE_STATES.has(String(p.verifyState || ""))) return { eligible: true, why: "not_live", rollbackFirst: true };
  if (p.verifyState === "verified" || p.verifyState === "mismatch" || p.postedByHand) return { eligible: false };
  if (p.externalId !== void 0 && !realPlatformId(p.externalId) && !String(p.externalUrl || "").trim()) {
    return { eligible: true, why: "no_link", rollbackFirst: true };
  }
  return { eligible: false };
}
function brandPublishNowCheck(input) {
  var _a2, _b, _c, _d;
  const now = (_a2 = input.now) != null ? _a2 : /* @__PURE__ */ new Date();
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
function setPreflightCardSink(sink) {
  cardSink = sink;
}
function preflightCardSink() {
  return cardSink;
}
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
function withPreflightRecord(aiMeta, record) {
  return __spreadProps(__spreadValues({}, aiMeta || {}), { preflight: record });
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
  const _a2 = input, { of, reason } = _a2, rest = __objRest(_a2, ["of", "reason"]);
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
function filterDeskEvents(events, f) {
  var _a2;
  const q = (_a2 = f.q) == null ? void 0 : _a2.trim().toLowerCase();
  const since = f.sinceIso ? Date.parse(f.sinceIso) : NaN;
  return events.filter(
    (e) => (!f.workspaceId || e.workspaceId === f.workspaceId) && (!f.brand || e.brand === f.brand) && (!f.desk || e.desk === f.desk) && (!f.outcome || e.outcome === f.outcome) && (!f.objectId || e.objectId === f.objectId) && (!Number.isFinite(since) || Date.parse(e.at) >= since) && (!q || [e.objectId, e.request, e.error, e.platformUrl, e.channel, e.actor].some((s) => s.toLowerCase().includes(q)))
  );
}

// src/verify.ts
var HASHTAG = /#[\p{L}\p{N}_]+/gu;
function normalizeCaption(text2) {
  return String(text2 || "").replace(/https?:\/\/\S+/g, " ").replace(HASHTAG, " ").replace(/[​-‍﻿]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim().toLowerCase();
}
function duplicateHashtags(text2) {
  var _a2;
  const seen = /* @__PURE__ */ new Map();
  for (const m of String(text2 || "").matchAll(HASHTAG)) {
    const k = m[0].toLowerCase();
    seen.set(k, ((_a2 = seen.get(k)) != null ? _a2 : 0) + 1);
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
  var _a2, _b;
  const x = (_a2 = /^ahash:([0-9a-f]{16})$/.exec(a)) == null ? void 0 : _a2[1];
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
  var _a2, _b, _c, _d;
  const key = creds.apiKey ? `&key=${encodeURIComponent(creds.apiKey)}` : "";
  const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,status,processingDetails&id=${encodeURIComponent(id)}${key}`;
  const r = await getJson(fetchImpl, url, creds.accessToken ? { Authorization: `Bearer ${creds.accessToken}` } : {});
  if (r.status === 0) return { found: false, code: null, error: r.error || "Network error" };
  if (r.status >= 400) return { found: false, code: r.status, error: `YouTube returned ${r.status}.` };
  const item = (_a2 = r.body.items) == null ? void 0 : _a2[0];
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
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const now = (_a2 = opts.now) != null ? _a2 : /* @__PURE__ */ new Date();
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
    var _a3;
    const e = buildDeskEvent(__spreadProps(__spreadValues({ actor: "system:verifier", brand: (current == null ? void 0 : current.brand) || opts.brand }, input), { desk: (_a3 = input.desk) != null ? _a3 : "social" }), now);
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
function loggedSchedulerStore(store, log, ctx) {
  const claimed = /* @__PURE__ */ new Map();
  const write = async (input) => {
    var _a2, _b, _c;
    const p = claimed.get(input.objectId);
    const brand = p && ((_a2 = ctx.brandFor) == null ? void 0 : _a2.call(ctx, p)) || ctx.brand;
    try {
      await log.append(buildDeskEvent(__spreadProps(__spreadValues({ actor: "system:scheduler", brand }, input), { desk: (_c = (_b = input.desk) != null ? _b : ctx.desk) != null ? _c : "social" })));
    } catch (e) {
    }
  };
  const ws = (id) => {
    const p = claimed.get(id);
    return p && ctx.workspaceFor ? ctx.workspaceFor(p) : "";
  };
  return {
    async claimDue(limit) {
      var _a2, _b, _c, _d;
      const due = await store.claimDue(limit);
      for (const p of due) {
        claimed.set(p.id, p);
        await write({
          action: "publish_attempt",
          outcome: "info",
          workspaceId: (_b = (_a2 = ctx.workspaceFor) == null ? void 0 : _a2.call(ctx, p)) != null ? _b : "",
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
      var _a2, _b, _c, _d;
      await store.markPublished(id, result);
      const p = claimed.get(id);
      await write({
        action: "platform_response",
        outcome: "ok",
        workspaceId: ws(id),
        objectId: id,
        channel: (_a2 = p == null ? void 0 : p.channel) != null ? _a2 : "",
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
      var _a2, _b;
      await store.markFailed(id, failure);
      const p = claimed.get(id);
      await write({
        action: failure.retryInMinutes === null ? "failure" : "retry",
        outcome: "failed",
        workspaceId: ws(id),
        objectId: id,
        channel: (_a2 = p == null ? void 0 : p.channel) != null ? _a2 : "",
        request: failure.hold ? "Held for an operator fix by the pre-publish check (nothing was sent)" : failure.retryInMinutes === null ? "Publish failed" : `Publish failed; retry in ${failure.retryInMinutes} minutes`,
        error: failure.message,
        platformPostId: (_b = failure.externalId) != null ? _b : "",
        meta: __spreadValues({ code: failure.code, retryInMinutes: failure.retryInMinutes }, failure.hold ? { held: true, fields: failure.hold.flags.map((f) => f.field) } : {})
      });
    },
    release: store.release ? async (id) => {
      var _a2;
      await store.release(id);
      const p = claimed.get(id);
      await write({
        action: "note",
        outcome: "info",
        workspaceId: ws(id),
        objectId: id,
        channel: (_a2 = p == null ? void 0 : p.channel) != null ? _a2 : "",
        request: "Run time budget reached; post released back to scheduled for the next run"
      });
    } : void 0
  };
}
var VERIFY_ON_OPEN_MIN_INTERVAL_MS = 5 * 6e4;
var VERIFY_ON_OPEN_WAIT_MS = 2e4;
var TIMED_OUT = /* @__PURE__ */ Symbol("timed-out");
var openRuns = /* @__PURE__ */ new Map();
async function verifyOnDeskOpen(key, run, opts = {}) {
  var _a2, _b;
  const now = (_a2 = opts.now) != null ? _a2 : Date.now();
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
    var _a3;
    timer = setTimeout(() => resolve(TIMED_OUT), (_a3 = opts.waitMs) != null ? _a3 : VERIFY_ON_OPEN_WAIT_MS);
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
  SocialPublishError,
  codeForStatus,
  normalizeSocialError,
  resolveSocialContext,
  expectProvider,
  errorText,
  requestJson,
  fetchMediaBytes,
  bearer,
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
  socialFixFieldFor,
  socialHoldReason,
  prePublishCheck,
  socialPrePublishHold,
  readSocialPrePublishHold,
  youtubeTitleCount,
  captionTitleLine,
  withCaptionTitleLine,
  YOUTUBE_PLATFORM_TITLE_MAX,
  youtubeCaptionTitleProblem,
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
  YOUTUBE_THUMBNAIL_MAX_BYTES,
  thumbnailContentType,
  fitYouTubeThumbnail,
  YOUTUBE_THUMBNAIL_MIN_WIDTH,
  remediateYouTubeThumbnail,
  youtubeThumbnailForUpload,
  FLEET_BRAND_FIT,
  fleetBrandKeyOf,
  findOffBrandTerms,
  dropOffBrandSentences,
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
  PREFLIGHT_BLOCKER_LABEL,
  directivesKey,
  assertPreflightCheck,
  createPreflightRegistry,
  PREFLIGHT_MAX_RETRIES,
  safePreflightText,
  runPreflight,
  nextDirectives,
  runPreflightWithRetries,
  whyFailedText,
  buildPreflightRecord,
  PREFLIGHT_OVERRIDE_REASON_MIN,
  preflightHash,
  readPreflightRecord,
  preflightGate,
  overridePreflight,
  reviewItemLines,
  renderPreflightMarkdown,
  socialPreflightKind,
  channelPolicyCheck,
  youtubeTitleCheck,
  linkUtmCheck,
  marketingBanCheck,
  channelAllowedCheck,
  onePerDayCheck,
  publicPathCheck,
  sharedVideoCheck,
  shakeCheck,
  renderVersionCheck,
  captionRequiredCheck,
  framedStillCheck,
  channelAspectCheck,
  thumbnailSizeCheck,
  brandFitCheck,
  instagramFramingCheck,
  publishPlatformIdCheck,
  publishNoDuplicateCheck,
  republishNoDuplicateRefusal,
  gbpHashtagReason,
  SOCIAL_PREFLIGHT_CHECKS,
  socialPreflightRegistry,
  PUBLISH_REASON_MIN,
  PUBLISH_LOG_MAX,
  socialVideoQuietHours,
  isOverduePost,
  lateBy,
  republishEligibility,
  brandPublishNowCheck,
  readPublishLog,
  withPublishLog,
  truncateAtWord,
  stripHashtags,
  dropBannedSentences,
  nextFreeDay,
  applySocialDirectives,
  socialPreflightFingerprint,
  setPreflightCardSink,
  preflightCardSink,
  preflightSocialPost,
  announceNeedsReview,
  announcePreflightOverride,
  socialPreflightRecordOf,
  socialPreflightGate,
  withPreflightRecord,
  flagUnverifiedPublish,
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
