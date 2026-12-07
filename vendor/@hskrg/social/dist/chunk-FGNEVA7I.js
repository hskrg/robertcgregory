import {
  isCfjcWorkspace,
  isFcwWorkspace
} from "./chunk-FIRCQWPM.js";
import {
  chatJson
} from "./chunk-SFSXJ3OB.js";
import {
  SOCIAL_CADENCE_TIME_ZONE,
  addCalendarDays,
  cadenceChannelsEquivalent,
  dayKeyInTimeZone,
  planChannelForNetwork,
  startOfIsoWeekYmd,
  zonedWallTime
} from "./chunk-JZASZQ4Y.js";
import {
  BLOG_CLUSTER_MAX_POSTS,
  BLOG_CLUSTER_MIN_POSTS,
  CHANNEL_CADENCE_CLIENT,
  CHANNEL_CADENCE_V2,
  DEFAULT_CADENCE_SLOT_HOUR,
  DEFAULT_CADENCE_SLOT_MINUTE,
  DEFAULT_CADENCE_WINDOW_WEEKS,
  DEFAULT_FEED_PER_WEEK,
  DEFAULT_FEED_WEEKDAYS,
  DEFAULT_GBP_PER_WEEK,
  DEFAULT_GBP_WEEKDAYS,
  DEFAULT_LONG_FORM_HOUR,
  DEFAULT_LONG_FORM_MINUTE,
  DEFAULT_LONG_FORM_PER_WEEK,
  DEFAULT_LONG_FORM_WEEKDAYS,
  DEFAULT_SHORT_PACKS_PER_WEEK,
  DEFAULT_SHORT_PACK_WEEKDAYS,
  SHORT_CARRIAGE,
  SOCIAL_CADENCE_CONTRACT_VERSION,
  SOCIAL_CADENCE_SHORT_PACK,
  blogClusterLinkPlan,
  blogPostClusterRef,
  capabilityTopic,
  imagePostAllowedOnChannel,
  isShortPackRef,
  monthlyLaneTarget,
  socialChannelDaysTaken
} from "./chunk-GSJLT2ZV.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/ai/clusters.ts
var norm = (s) => s.trim().toLowerCase().replace(/\s+/g, " ");
var STOPWORDS = new Set(
  "a an and are as at be best by can do does for from get how i if in is it my of on or our the to vs we what when where which who why with you your without into about".split(
    " "
  )
);
function words(text) {
  return [
    ...new Set(
      (norm(text).match(/[a-z0-9]+/g) || []).filter((w) => w.length > 2 && !STOPWORDS.has(w)).map((w) => w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w)
    )
  ];
}
function groupBlogThemes(opts) {
  const reserved = (opts.existing || []).flatMap((c) => c.posts.map((p) => p.query));
  let pool = freshBlogTopics(__spreadProps(__spreadValues({}, opts), { used: [...opts.used, ...reserved] })).map((t) => __spreadProps(__spreadValues({}, t), { words: words(t.query) }));
  const groups = [];
  const taken = new Set((opts.existing || []).map((c) => norm(c.theme)));
  const realMax = BLOG_CLUSTER_MAX_POSTS - 1;
  const realMin = BLOG_CLUSTER_MIN_POSTS - 1;
  for (; ; ) {
    const scores = /* @__PURE__ */ new Map();
    pool.forEach((t, index) => {
      for (const w of t.words) {
        const s = scores.get(w);
        if (s) s.count++;
        else scores.set(w, { count: 1, first: index });
      }
    });
    const best = [...scores.entries()].filter(([w, s]) => s.count >= realMin && !taken.has(w)).sort((a, b) => a[1].first - b[1].first || b[1].count - a[1].count)[0];
    if (!best) return groups;
    const [theme] = best;
    const members = pool.filter((t) => t.words.includes(theme)).slice(0, realMax);
    groups.push({ theme, topics: members.map(({ query, source }) => ({ query, source })) });
    taken.add(theme);
    pool = pool.filter((t) => !members.includes(t));
  }
}
var CHECKLIST_RE = /\b(checklist|trial|demo|evaluat\w*|compar\w*)\b/i;
var clean = (v, max = 240) => (typeof v === "string" ? v.replace(/\s*[–—]\s*/g, ", ").replace(/\s+/g, " ").trim() : "").slice(0, max);
function assembleBlogCluster(opts) {
  var _a;
  const [hub, ...rest] = opts.group.topics;
  const checklist = rest.find((t) => CHECKLIST_RE.test(t.query));
  const spokes = [
    ...rest.filter((t) => t !== checklist),
    checklist || { query: `${opts.group.theme} evaluation checklist`, source: "checklist" }
  ];
  const rows = new Map((opts.rows || []).map((r) => [norm(clean(r.query)), r]));
  const posts = [hub, ...spokes].map((topic, index) => {
    const row = rows.get(norm(topic.query)) || {};
    const isHub = index === 0;
    const isLast = index === spokes.length;
    const modelWords = Array.isArray(row.keywords) ? row.keywords.map((k) => clean(k, 80)).filter(Boolean) : [];
    const keywords = [...new Set(modelWords.length >= 3 ? modelWords : [topic.query, ...modelWords])].slice(0, isHub ? 3 : 5);
    const angle = clean(row.angle) || (isHub ? `The complete guide to ${topic.query}` : isLast ? `A checklist for evaluating or trialing ${opts.brandName}` : `A practical answer to: ${topic.query}`);
    return __spreadValues({
      role: isHub ? "hub" : "spoke",
      position: index + 1,
      query: topic.query,
      source: topic.source,
      angle,
      keywords
    }, isHub ? { conversionRole: clean(row.conversionRole) || `Lead readers to evaluate ${opts.brandName} for ${opts.group.theme}.` } : {
      tip: clean(row.tip) || (isLast ? "Score each item during a trial before deciding." : "End with one step the reader can take today.")
    });
  });
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  return {
    id: `${opts.group.theme}-${now.getTime().toString(36)}`,
    theme: opts.group.theme,
    createdAt: now.toISOString(),
    posts,
    links: blogClusterLinkPlan(posts.length)
  };
}
async function outlineBlogCluster(cfg, opts) {
  var _a, _b, _c;
  const draft = assembleBlogCluster(opts);
  if (!cfg.openaiKey) return draft;
  const raw = await chatJson(cfg, {
    model: opts.model || "gpt-4o-mini",
    temperature: 0.4,
    messages: [
      {
        role: "system",
        content: 'You plan one blog topic cluster: a hub post and its supporting spoke posts. Return only JSON {"posts":[{"query":"","angle":"","keywords":[],"tip":"","conversionRole":""}]}. Copy each query exactly. Hub: a target angle, 3 core keywords, and conversionRole (how it leads readers to evaluate the offer). Each spoke: an angle, 3 to 5 long-tail keywords phrased as practical day-one questions, and tip (a quick win for the reader). The last spoke is an evaluation or trial checklist for this product. Use only the brand context. No income claims, no statistics, no em dashes.'
      },
      {
        role: "user",
        content: [
          `BRAND: ${opts.brandName}`,
          `POSITIONING: ${((_a = opts.kit.positioning) == null ? void 0 : _a.statement) || ""} ${((_b = opts.kit.positioning) == null ? void 0 : _b.uvp) || ""}`.trim(),
          `AUDIENCE: ${((_c = opts.kit.icp) == null ? void 0 : _c.summary) || ""}`,
          `THEME: ${opts.group.theme}`,
          ...draft.posts.map((p) => `${p.role.toUpperCase()}: ${p.query}`)
        ].join("\n")
      }
    ]
  }).catch(() => null);
  const rows = Array.isArray(raw == null ? void 0 : raw.posts) ? raw.posts : [];
  return __spreadProps(__spreadValues({}, assembleBlogCluster(__spreadProps(__spreadValues({}, opts), { rows }))), { id: draft.id, createdAt: draft.createdAt });
}
function plannedClusterQueries(cluster) {
  return cluster.posts.filter((p) => p.source === "search-console").map((p) => p.query);
}
function nextClusterPost(clusters, used) {
  const done = new Set(used.map(norm));
  for (const cluster of [...clusters].sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
    const post = [...cluster.posts].sort((a, b) => a.position - b.position).find((p) => !p.slug && !done.has(norm(p.query)));
    if (post) return { cluster, post };
  }
  return null;
}
function clusterBrief(cluster, post) {
  return [
    `THEME: ${cluster.theme}. This is ${post.role === "hub" ? "the hub (pillar) post" : `supporting post ${post.position - 1}`} of a ${cluster.posts.length} post set.`,
    `ANGLE: ${post.angle}`,
    `KEYWORDS TO COVER: ${post.keywords.join("; ")}`,
    post.tip ? `QUICK WIN TO INCLUDE: ${post.tip}` : "",
    post.conversionRole ? `CONVERSION ROLE: ${post.conversionRole}` : "",
    post.role === "hub" ? `Give each of these subtopics its own section: ${cluster.posts.filter((p) => p.role === "spoke").map((p) => p.query).join("; ")}` : ""
  ].filter(Boolean).join("\n");
}
function clusterSiblingLinks(cluster, position, liveUrls) {
  return cluster.links.filter((l) => l.from === position && liveUrls.has(l.to)).map((l) => {
    const target = cluster.posts.find((p) => p.position === l.to);
    return { url: liveUrls.get(l.to), anchor: target.query, about: `${target.query} ${target.angle}` };
  });
}
function linkPath(url) {
  try {
    return new URL(url, "https://x.invalid").pathname.replace(/\/$/, "");
  } catch (e) {
    return url;
  }
}
function applyClusterLinks(markdown, links) {
  const parts = markdown.split(/^(?=## )/m);
  const linked = new Set([...markdown.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => linkPath(m[1])));
  for (const link of links) {
    if (linked.has(linkPath(link.url))) continue;
    const wanted = words(link.about);
    let target = -1;
    let top = 0;
    parts.forEach((part, index) => {
      if (!part.startsWith("## ") || /^## (conclusion|frequently asked|faq)/i.test(part)) return;
      const heading = words(part.split("\n")[0]);
      const body = words(part);
      const score = wanted.reduce((n, w) => n + (heading.includes(w) ? 3 : body.includes(w) ? 1 : 0), 0);
      if (score > top || target < 0) {
        top = score;
        target = index;
      }
    });
    if (target < 0) target = 0;
    const trailing = parts[target].match(/\s*$/)[0];
    parts[target] = `${parts[target].trimEnd()}

Related reading: [${link.anchor}](${link.url}).${trailing || "\n"}`;
    linked.add(linkPath(link.url));
  }
  return parts.join("");
}

// src/ai/topics.ts
var MAX_WAITING_AI_DRAFTS = 4;
function isoWeekKey(now = /* @__PURE__ */ new Date()) {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}
var norm2 = (s) => s.trim().toLowerCase().replace(/\s+/g, " ");
function freshBlogTopics(opts) {
  var _a, _b, _c;
  const used = new Set(opts.used.map(norm2));
  const brand = opts.brandTerms.map(norm2).filter(Boolean);
  const fresh = (q) => {
    const n = norm2(q);
    if (n.length < 8 || used.has(n) || brand.some((b) => n.includes(b))) return false;
    if (/^(i|we|yes|no|ok|okay|maybe|not sure)\b/.test(n)) return false;
    const words2 = n.match(/[a-z0-9']+/g) || [];
    return words2.length >= 3 && words2.some((word) => word.length >= 4);
  };
  const ideas = [...opts.ideas].filter((i) => i.status === "idea" && fresh(i.query)).sort((a, b) => b.impressions - a.impressions).map((i) => ({ query: i.query.trim(), source: "search-console" }));
  const fromKit = [...((_a = opts.kit.icp) == null ? void 0 : _a.pains) || [], ...((_c = (_b = opts.kit.growth) == null ? void 0 : _b.smm) == null ? void 0 : _c.angles) || []].map((s) => String(s || "").trim()).filter(fresh).map((query) => ({ query, source: "brand-kit" }));
  const seen = /* @__PURE__ */ new Set();
  return [...ideas, ...fromKit].filter((t) => !seen.has(norm2(t.query)) && Boolean(seen.add(norm2(t.query))));
}
function pickBlogTopic(opts) {
  const next = nextClusterPost(opts.clusters || [], opts.used);
  if (next) {
    return { query: next.post.query, from: "cluster", cluster: blogPostClusterRef(next.cluster, next.post.position) };
  }
  const reserved = (opts.clusters || []).flatMap((c) => c.posts.map((p) => p.query));
  const topic = freshBlogTopics(__spreadProps(__spreadValues({}, opts), { used: [...opts.used, ...reserved] }))[0];
  return topic ? { query: topic.query, from: topic.source } : null;
}
function pickSocialTopics(opts) {
  var _a, _b, _c, _d, _e;
  const lists = [(_b = (_a = opts.kit.growth) == null ? void 0 : _a.smm) == null ? void 0 : _b.angles, (_d = (_c = opts.kit.growth) == null ? void 0 : _c.ads) == null ? void 0 : _d.hooks, (_e = opts.kit.icp) == null ? void 0 : _e.pains].map(
    (l) => (l || []).map((s) => String(s || "").trim()).filter((s) => s.length >= 8)
  );
  const kitTopics = [];
  const seen = /* @__PURE__ */ new Set();
  for (let i = 0; lists.some((l) => i < l.length); i++) {
    for (const l of lists) {
      const t = l[i];
      if (t && !seen.has(norm2(t))) {
        seen.add(norm2(t));
        kitTopics.push(t);
      }
    }
  }
  const capabilityTopics = [];
  for (const cap of opts.capabilities || []) {
    const t = capabilityTopic(cap);
    if (t.length >= 8 && !seen.has(norm2(t))) {
      seen.add(norm2(t));
      capabilityTopics.push(t);
    }
  }
  const all = [...capabilityTopics, ...kitTopics];
  const used = new Set(opts.used.map(norm2));
  const fresh = all.filter((t) => !used.has(norm2(t)));
  const stale = all.filter((t) => used.has(norm2(t)));
  return [...fresh, ...stale].slice(0, Math.max(0, opts.count));
}

// src/ai/calendar.ts
var CALENDAR_DRAFT_SOURCE = "ai-calendar";
var DEFAULT_CALENDAR_WEEKS = 4;
var DEFAULT_CALENDAR_POSTS_PER_WEEK = 3;
var MAX_CALENDAR_POSTS = 24;
var CALENDAR_SLOT_HOUR = 9;
var CALENDAR_SLOT_MINUTE = 30;
var DEFAULT_CALENDAR_WEEKDAYS = [1, 3, 5];
var DEFAULT_VIDEO_SHORT_WEEKDAYS = [1, 3, 5];
var DEFAULT_VIDEO_SHORTS_PER_WEEK = 3;
var DEFAULT_VIDEO_LONG_WEEKDAY = 5;
var DEFAULT_VIDEO_LONG_FORM_PER_WEEK = 1;
var CALENDAR_LONG_FORM_HOUR = 11;
var CALENDAR_LONG_FORM_MINUTE = 0;
function slotAt(monday, weekday, hour, minute) {
  const ymd = addCalendarDays(monday.year, monday.month, monday.day, weekday - 1);
  return zonedWallTime(ymd.year, ymd.month, ymd.day, hour, minute);
}
function planSocialCalendar(opts) {
  var _a, _b, _c, _d, _e, _f;
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const weeks = Math.max(1, Math.min(12, (_b = opts.weeks) != null ? _b : DEFAULT_CALENDAR_WEEKS));
  const postsPerWeek = Math.max(1, Math.min(7, (_c = opts.postsPerWeek) != null ? _c : DEFAULT_CALENDAR_POSTS_PER_WEEK));
  const weekdays = (((_d = opts.weekdays) == null ? void 0 : _d.length) ? opts.weekdays : [...DEFAULT_CALENDAR_WEEKDAYS]).map((d) => Math.max(1, Math.min(7, Math.floor(d)))).slice(0, postsPerWeek);
  while (weekdays.length < postsPerWeek) {
    const next = (weekdays[weekdays.length - 1] || 0) + 1;
    weekdays.push(next > 7 ? 1 : next);
  }
  const hour = (_e = opts.hour) != null ? _e : CALENDAR_SLOT_HOUR;
  const minute = (_f = opts.minute) != null ? _f : CALENDAR_SLOT_MINUTE;
  const target = Math.min(MAX_CALENDAR_POSTS, weeks * postsPerWeek);
  const monday0 = startOfIsoWeekYmd(now);
  const out = [];
  let slotIndex = 0;
  for (let w = 0; out.length < target && w < 52; w++) {
    const monday = addCalendarDays(monday0.year, monday0.month, monday0.day, w * 7);
    for (const weekday of weekdays) {
      if (out.length >= target) break;
      const when = slotAt(monday, weekday, hour, minute);
      if (when.getTime() <= now.getTime()) continue;
      out.push({
        week: isoWeekKey(when),
        scheduledAt: when,
        slotIndex: slotIndex++
      });
    }
  }
  return out;
}
function planSocialVideoCalendar(opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const weeks = Math.max(1, Math.min(12, (_b = opts.weeks) != null ? _b : DEFAULT_CALENDAR_WEEKS));
  const shortsPerWeek = Math.max(
    0,
    Math.min(7, (_c = opts.shortsPerWeek) != null ? _c : DEFAULT_VIDEO_SHORTS_PER_WEEK)
  );
  const longFormPerWeek = Math.max(
    0,
    Math.min(7, (_d = opts.longFormPerWeek) != null ? _d : DEFAULT_VIDEO_LONG_FORM_PER_WEEK)
  );
  const shortWeekdays = (((_e = opts.shortWeekdays) == null ? void 0 : _e.length) ? opts.shortWeekdays : [...DEFAULT_VIDEO_SHORT_WEEKDAYS]).map((d) => Math.max(1, Math.min(7, Math.floor(d)))).slice(0, Math.max(1, shortsPerWeek));
  while (shortWeekdays.length < shortsPerWeek) {
    const next = (shortWeekdays[shortWeekdays.length - 1] || 0) + 1;
    shortWeekdays.push(next > 7 ? 1 : next);
  }
  const longWeekday = Math.max(
    1,
    Math.min(7, Math.floor((_f = opts.longWeekday) != null ? _f : DEFAULT_VIDEO_LONG_WEEKDAY))
  );
  const shortHour = (_g = opts.shortHour) != null ? _g : CALENDAR_SLOT_HOUR;
  const shortMinute = (_h = opts.shortMinute) != null ? _h : CALENDAR_SLOT_MINUTE;
  const longHour = (_i = opts.longHour) != null ? _i : CALENDAR_LONG_FORM_HOUR;
  const longMinute = (_j = opts.longMinute) != null ? _j : CALENDAR_LONG_FORM_MINUTE;
  const targetShorts = Math.min(MAX_CALENDAR_POSTS, weeks * shortsPerWeek);
  const targetLong = Math.min(MAX_CALENDAR_POSTS, weeks * longFormPerWeek);
  const monday0 = startOfIsoWeekYmd(now);
  const out = [];
  let slotIndex = 0;
  let shortCount = 0;
  for (let w = 0; shortCount < targetShorts && w < 52; w++) {
    const monday = addCalendarDays(monday0.year, monday0.month, monday0.day, w * 7);
    for (const weekday of shortWeekdays) {
      if (shortCount >= targetShorts) break;
      const when = slotAt(monday, weekday, shortHour, shortMinute);
      if (when.getTime() <= now.getTime()) continue;
      out.push({
        week: isoWeekKey(when),
        scheduledAt: when,
        slotIndex: slotIndex++,
        kind: "short"
      });
      shortCount += 1;
    }
  }
  let longCount = 0;
  for (let w = 0; longCount < targetLong && w < 52; w++) {
    const monday = addCalendarDays(monday0.year, monday0.month, monday0.day, w * 7);
    const when = slotAt(monday, longWeekday, longHour, longMinute);
    if (when.getTime() <= now.getTime()) continue;
    out.push({
      week: isoWeekKey(when),
      scheduledAt: when,
      slotIndex: slotIndex++,
      kind: "long"
    });
    longCount += 1;
  }
  out.sort((a, b) => a.scheduledAt.getTime() - b.scheduledAt.getTime());
  return out.map((s, i) => __spreadProps(__spreadValues({}, s), { slotIndex: i }));
}
var SHORT_VIDEO_REPURPOSE_NETWORKS = ["youtube", "tiktok", "instagram"];
function shortVideoSeenKey(week, topic) {
  return `${week}|${String(topic || "")}|shorts|short`;
}
function videoCalendarSeenKey(opts) {
  if (opts.form === "short") return shortVideoSeenKey(opts.week, opts.topic);
  return `${opts.week}|${String(opts.topic || "")}|${opts.network || "youtube"}|long`;
}
function shortVideoGroupId(week, topic) {
  return `short:${week}:${String(topic || "").trim().slice(0, 120)}`;
}
function primaryShortVideoNetwork(networks) {
  for (const n of SHORT_VIDEO_REPURPOSE_NETWORKS) {
    if (networks.includes(n)) return n;
  }
  return networks[0] || "youtube";
}
function topicsForSocialCalendar(opts) {
  return pickSocialTopics({
    kit: opts.kit,
    used: opts.used,
    count: opts.slots.length,
    capabilities: opts.capabilities
  });
}

// src/ai/cadence-plan.ts
var OCCUPIES = /* @__PURE__ */ new Set(["draft", "scheduled", "publishing", "failed"]);
function normalizeFormat(format) {
  const f = (format || "feed").toLowerCase().trim();
  if (f === "short" || f === "reel") return f === "reel" ? "reel" : "short";
  if (f === "video") return "video";
  return "feed";
}
function kindMatchesPost(kind, format) {
  const f = normalizeFormat(format);
  if (kind === "short") return f === "short" || f === "reel";
  if (kind === "video") return f === "video";
  return f === "feed" || f === "carousel" || f === "story";
}
var planChannels = /* @__PURE__ */ new WeakMap();
function channelsOf(channels) {
  return [...channels];
}
function shortPackChannelsForBrand(channels) {
  return SHORT_VIDEO_REPURPOSE_NETWORKS.filter((c) => channels.includes(c));
}
function feedChannelsForBrand(channels) {
  return channels.filter((c) => c !== "youtube" && c !== "tiktok" && c !== "google_business");
}
function gbpChannelsForBrand(channels) {
  return channels.includes("google_business") ? ["google_business"] : [];
}
function brandCadencePlan(channels) {
  const list = channelsOf(channels);
  const shorts = shortPackChannelsForBrand(list);
  const feed = feedChannelsForBrand(list);
  const gbp = gbpChannelsForBrand(list);
  const lanes = [];
  if (shorts.length) {
    lanes.push({
      kind: "short",
      channels: SOCIAL_CADENCE_SHORT_PACK,
      weekdays: DEFAULT_SHORT_PACK_WEEKDAYS,
      hour: DEFAULT_CADENCE_SLOT_HOUR,
      minute: DEFAULT_CADENCE_SLOT_MINUTE,
      perWeek: DEFAULT_SHORT_PACKS_PER_WEEK
    });
  }
  if (list.includes("youtube")) {
    lanes.push({
      kind: "video",
      channels: ["youtube"],
      weekdays: DEFAULT_LONG_FORM_WEEKDAYS,
      hour: DEFAULT_LONG_FORM_HOUR,
      minute: DEFAULT_LONG_FORM_MINUTE,
      perWeek: DEFAULT_LONG_FORM_PER_WEEK
    });
  }
  if (feed.length) {
    lanes.push({
      kind: "feed",
      channels: feed,
      weekdays: DEFAULT_FEED_WEEKDAYS,
      hour: DEFAULT_CADENCE_SLOT_HOUR,
      minute: DEFAULT_CADENCE_SLOT_MINUTE,
      perWeek: DEFAULT_FEED_PER_WEEK
    });
  }
  if (gbp.length) {
    lanes.push({
      kind: "feed",
      channels: gbp,
      weekdays: DEFAULT_GBP_WEEKDAYS,
      hour: DEFAULT_CADENCE_SLOT_HOUR,
      minute: DEFAULT_CADENCE_SLOT_MINUTE,
      perWeek: DEFAULT_GBP_PER_WEEK
    });
  }
  const plan = {
    version: SOCIAL_CADENCE_CONTRACT_VERSION,
    product: "configured",
    lanes
  };
  planChannels.set(plan, list);
  return plan;
}
function isNoVideoClientWorkspace(workspaceId) {
  const ws = String(workspaceId || "").trim();
  return Boolean(ws) && (isFcwWorkspace(ws) || isCfjcWorkspace(ws));
}
function channelCadenceTable(opts) {
  if (opts == null ? void 0 : opts.table) return opts.table;
  return isNoVideoClientWorkspace(opts == null ? void 0 : opts.workspaceId) ? CHANNEL_CADENCE_CLIENT : CHANNEL_CADENCE_V2;
}
function channelCadencePlan(channels, opts) {
  const list = channelsOf(channels);
  const table = channelCadenceTable(opts);
  const lanes = [];
  for (const channel of list) {
    const rows = table[planChannelForNetwork(channel)] || [];
    for (const row of rows) {
      if (row.kind === "feed" && !imagePostAllowedOnChannel(channel)) continue;
      const long = row.kind === "video";
      lanes.push(__spreadValues(__spreadValues({
        kind: row.kind,
        channels: [channel],
        weekdays: row.weekdays,
        hour: long ? DEFAULT_LONG_FORM_HOUR : DEFAULT_CADENCE_SLOT_HOUR,
        minute: long ? DEFAULT_LONG_FORM_MINUTE : DEFAULT_CADENCE_SLOT_MINUTE,
        perWeek: row.perWeek
      }, row.everyWeeks && row.everyWeeks > 1 ? { everyWeeks: row.everyWeeks } : {}), row.perMonth ? { perMonth: row.perMonth } : {}));
    }
  }
  const plan = { version: SOCIAL_CADENCE_CONTRACT_VERSION, product: "configured", lanes };
  planChannels.set(plan, list);
  return plan;
}
var SHORT_VOICE_CHARS = 600;
var LONG_VOICE_CHARS = 4200;
function shortsLanePlan(channels, opts) {
  var _a, _b;
  const table = channelCadenceTable(opts);
  const list = [...new Set(channels.map((c) => planChannelForNetwork(c)))];
  const rows = [];
  let makes = false;
  for (const channel of list) {
    const row = (table[channel] || []).find((r) => r.kind === "short");
    const carriage = SHORT_CARRIAGE[channel];
    if (!row || !carriage) continue;
    if (carriage === "home") makes = true;
    rows.push({ channel, perMonth: monthlyLaneTarget(row), carriage, weekdays: row.weekdays });
  }
  const shortsPerMonth = makes ? Math.max(0, ...rows.filter((r) => r.carriage === "home").map((r) => r.perMonth)) : 0;
  const long = list.includes("youtube") ? (table.youtube || []).filter((r) => r.kind === "video").reduce((n, r) => n + monthlyLaneTarget(r), 0) : 0;
  const voiceChars = shortsPerMonth * ((_a = opts == null ? void 0 : opts.shortChars) != null ? _a : SHORT_VOICE_CHARS) + long * ((_b = opts == null ? void 0 : opts.longChars) != null ? _b : LONG_VOICE_CHARS);
  const gbpProfileVideosPerMonth = rows.some((r) => r.carriage === "cover") ? shortsPerMonth : 0;
  const per = rows.map((r) => `${r.channel} ${r.perMonth}${r.carriage === "cover" ? " (cover posts)" : r.carriage === "video" ? " (native video)" : ""}`).join(", ");
  const profile = gbpProfileVideosPerMonth ? ` All ${gbpProfileVideosPerMonth} go to the Google Business profile videos.` : "";
  const line = shortsPerMonth ? `${shortsPerMonth} Shorts a month, on: ${per}.${profile} ${long} long video(s). Voice about ${voiceChars.toLocaleString("en-US")} characters a month.` : "No Shorts made on this workspace (no YouTube, TikTok or Instagram lane).";
  return { shortsPerMonth, longPerMonth: long, rows, gbpProfileVideosPerMonth, voiceChars, line };
}
function cadenceDayPlan(channels, month, opts) {
  const m = /^(\d{4})-(\d{2})$/.exec(month);
  if (!m) return [];
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const start = zonedWallTime(y, mo, 1, 0, 0, SOCIAL_CADENCE_TIME_ZONE);
  const last = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const through = `${month}-${String(last).padStart(2, "0")}`;
  const slots = listRequiredSlots(channelCadencePlan(channels, opts), { weeks: 6, now: new Date(start.getTime() - 1), through });
  const kindOf = { short: "short", feed: "image", video: "long" };
  const days = /* @__PURE__ */ new Map();
  for (const s of slots) {
    if (s.dayKey.slice(0, 7) !== month) continue;
    const d = days.get(s.dayKey) || { kinds: /* @__PURE__ */ new Set(), channels: /* @__PURE__ */ new Set(), long: /* @__PURE__ */ new Set() };
    if (s.kind === "video") for (const c of s.channels) d.long.add(c);
    else {
      d.kinds.add(kindOf[s.kind]);
      for (const c of s.channels) d.channels.add(c);
    }
    days.set(s.dayKey, d);
  }
  return [...days.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([dayKey, d]) => __spreadValues({
    dayKey,
    kind: d.kinds.size === 0 ? "long" : d.kinds.size === 1 ? [...d.kinds][0] : "mixed",
    channels: d.kinds.size ? [...d.channels].sort() : [...d.long].sort()
  }, d.long.size && d.kinds.size ? { long: [...d.long].sort() } : {}));
}
var EVERY_N_EPOCH_MONDAY_UTC = Date.UTC(2025, 11, 29);
function weeksSinceEpoch(year, month, day) {
  return Math.round((Date.UTC(year, month - 1, day) - EVERY_N_EPOCH_MONDAY_UTC) / (7 * 864e5));
}
function cadenceWindowEnd(opts) {
  var _a, _b;
  const now = (_a = opts == null ? void 0 : opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const weeks = Math.max(1, Math.min(12, (_b = opts == null ? void 0 : opts.weeks) != null ? _b : DEFAULT_CADENCE_WINDOW_WEEKS));
  let end = now.getTime() + weeks * 7 * 864e5;
  const through = typeof (opts == null ? void 0 : opts.through) === "string" ? opts.through.trim() : "";
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(through);
  if (m) {
    const next = addCalendarDays(Number(m[1]), Number(m[2]), Number(m[3]), 1);
    const lastMs = zonedWallTime(next.year, next.month, next.day, 0, 0, SOCIAL_CADENCE_TIME_ZONE).getTime() - 1;
    if (Number.isFinite(lastMs)) end = Math.min(end, lastMs);
  }
  return new Date(end);
}
function resolveLaneChannels(plan, lane) {
  if (isShortPackRef(lane.channels)) return shortPackChannelsForBrand(planChannels.get(plan) || []);
  return [...lane.channels];
}
function listRequiredSlots(plan, opts) {
  var _a, _b, _c;
  const now = (_a = opts == null ? void 0 : opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const weeks = Math.max(1, Math.min(12, (_b = opts == null ? void 0 : opts.weeks) != null ? _b : DEFAULT_CADENCE_WINDOW_WEEKS));
  const end = cadenceWindowEnd({ weeks, now, through: opts == null ? void 0 : opts.through }).getTime();
  const monday0 = startOfIsoWeekYmd(now, SOCIAL_CADENCE_TIME_ZONE);
  const allow = (opts == null ? void 0 : opts.channels) && opts.channels.length ? new Set(opts.channels.map((c) => planChannelForNetwork(c))) : null;
  const out = [];
  for (const lane of plan.lanes) {
    let channels = resolveLaneChannels(plan, lane);
    if (allow) {
      channels = channels.filter((c) => [...allow].some((a) => cadenceChannelsEquivalent(a, c)));
    }
    if (!channels.length) continue;
    const weekdays = lane.weekdays.map((d) => Math.max(1, Math.min(7, Math.floor(d)))).slice(0, lane.perWeek);
    const pack = isShortPackRef(lane.channels);
    const every = Math.max(1, Math.floor((_c = lane.everyWeeks) != null ? _c : 1));
    for (let w = 0; w <= weeks; w++) {
      const monday = addCalendarDays(monday0.year, monday0.month, monday0.day, w * 7);
      if (every > 1 && (weeksSinceEpoch(monday.year, monday.month, monday.day) % every + every) % every !== 0) continue;
      for (const weekday of weekdays) {
        const ymd = addCalendarDays(monday.year, monday.month, monday.day, weekday - 1);
        if (lane.perMonth && Math.ceil(ymd.day / 7) > lane.perMonth) continue;
        const when = zonedWallTime(
          ymd.year,
          ymd.month,
          ymd.day,
          lane.hour,
          lane.minute,
          SOCIAL_CADENCE_TIME_ZONE
        );
        if (when.getTime() <= now.getTime() || when.getTime() > end) continue;
        const dayKey = dayKeyInTimeZone(when, SOCIAL_CADENCE_TIME_ZONE);
        const week = isoWeekKey(when);
        if (pack) {
          out.push({
            kind: lane.kind,
            dayKey,
            week,
            scheduledAt: when,
            channels,
            pack: true
          });
        } else {
          for (const channel of channels) {
            out.push({
              kind: lane.kind,
              dayKey,
              week,
              scheduledAt: new Date(when.getTime()),
              channels: [channel],
              pack: false
            });
          }
        }
      }
    }
  }
  out.sort((a, b) => a.scheduledAt.getTime() - b.scheduledAt.getTime());
  return out;
}
function postDayKey(p) {
  if (!p.scheduledAt) return null;
  const d = typeof p.scheduledAt === "string" ? new Date(p.scheduledAt) : p.scheduledAt;
  if (Number.isNaN(d.getTime())) return null;
  return dayKeyInTimeZone(d, SOCIAL_CADENCE_TIME_ZONE);
}
function postCoversChannel(p, channel) {
  if (cadenceChannelsEquivalent(p.channel, channel)) return true;
  if (Array.isArray(p.networks)) {
    return p.networks.some((n) => cadenceChannelsEquivalent(String(n), channel));
  }
  return false;
}
function slotIsFilled(slot, posts) {
  if (slot.pack) {
    const covering = posts.filter((p) => {
      if (!OCCUPIES.has(String(p.status || "draft"))) return false;
      if (!kindMatchesPost("short", p.format)) return false;
      const day = postDayKey(p);
      return day === slot.dayKey;
    });
    return slot.channels.every((ch2) => {
      if (ch2 === "instagram") {
        return posts.some((p) => {
          if (!OCCUPIES.has(String(p.status || "draft"))) return false;
          if (!postCoversChannel(p, "instagram")) return false;
          return postDayKey(p) === slot.dayKey;
        });
      }
      return covering.some((p) => postCoversChannel(p, ch2));
    });
  }
  const ch = slot.channels[0];
  if (!ch) return false;
  return posts.some((p) => {
    if (!OCCUPIES.has(String(p.status || "draft"))) return false;
    if (!kindMatchesPost(slot.kind, p.format)) return false;
    if (!postCoversChannel(p, ch)) return false;
    return postDayKey(p) === slot.dayKey;
  });
}
function weeklyTargetMet(required, posts) {
  var _a, _b;
  const need = /* @__PURE__ */ new Map();
  for (const s of required) {
    if (s.pack) continue;
    const key = `${s.channels[0]}|${s.kind}|${s.week}`;
    need.set(key, ((_a = need.get(key)) != null ? _a : 0) + 1);
  }
  const have = /* @__PURE__ */ new Map();
  for (const p of posts) {
    if (!OCCUPIES.has(String(p.status || "draft"))) continue;
    const day = postDayKey(p);
    if (!day) continue;
    const week = isoWeekKey(/* @__PURE__ */ new Date(`${day}T12:00:00Z`));
    for (const key of need.keys()) {
      const [channel, kind, w] = key.split("|");
      if (w !== week || !kindMatchesPost(kind, p.format) || !postCoversChannel(p, channel)) continue;
      have.set(key, ((_b = have.get(key)) != null ? _b : 0) + 1);
    }
  }
  return (slot) => {
    var _a2, _b2;
    if (slot.pack) return false;
    const key = `${slot.channels[0]}|${slot.kind}|${slot.week}`;
    return ((_a2 = have.get(key)) != null ? _a2 : 0) >= ((_b2 = need.get(key)) != null ? _b2 : Infinity);
  };
}
function channelDayTaken(posts) {
  const rows = posts.map((p, i) => {
    var _a;
    return {
      id: p.id || `#${i}`,
      channel: (Array.isArray(p.networks) && p.networks.length ? p.networks.map(String) : [p.channel]).join("+"),
      status: String(p.status || "draft"),
      scheduledAt: (_a = p.scheduledAt) != null ? _a : null
    };
  });
  const cache = /* @__PURE__ */ new Map();
  return (channel, dayKey) => {
    if (!channel) return false;
    let days = cache.get(channel);
    if (!days) {
      days = socialChannelDaysTaken(rows, { channel }, { alsoStatuses: SLOT_ALSO_HOLDS, timeZone: SOCIAL_CADENCE_TIME_ZONE });
      cache.set(channel, days);
    }
    return days.has(dayKey);
  };
}
var SLOT_ALSO_HOLDS = ["draft", "failed"];
function cadenceKindForFormat(format) {
  const f = normalizeFormat(format);
  if (f === "short" || f === "reel") return "short";
  if (f === "video") return "video";
  return "feed";
}
function slotOccupancy(posts, plan, opts) {
  var _a, _b, _c;
  const weeks = Math.max(1, Math.min(12, (_a = opts == null ? void 0 : opts.weeks) != null ? _a : DEFAULT_CADENCE_WINDOW_WEEKS));
  const required = listRequiredSlots(plan, { weeks, now: opts == null ? void 0 : opts.now, channels: opts == null ? void 0 : opts.channels, through: opts == null ? void 0 : opts.through });
  const weekFull = weeklyTargetMet(required, posts);
  const isFilled = (s) => slotIsFilled(s, posts) || weekFull(s);
  const dayTaken = channelDayTaken(posts);
  const blockedSlot = (s) => !s.pack && dayTaken(s.channels[0], s.dayKey);
  const open = required.filter((s) => !isFilled(s) && !blockedSlot(s));
  const rowMap = /* @__PURE__ */ new Map();
  const bump = (channel, kind, field) => {
    const key = `${channel}|${kind}`;
    let row = rowMap.get(key);
    if (!row) {
      row = { channel, kind, required: 0, filled: 0, open: 0 };
      rowMap.set(key, row);
    }
    row[field] += 1;
  };
  for (const slot of required) {
    const filled = isFilled(slot);
    const blocked = !filled && blockedSlot(slot);
    for (const ch of slot.channels) {
      bump(ch, slot.kind, "required");
      if (filled) bump(ch, slot.kind, "filled");
      if (blocked) {
        const row = rowMap.get(`${ch}|${slot.kind}`);
        row.blocked = ((_b = row.blocked) != null ? _b : 0) + 1;
      }
    }
  }
  for (const row of rowMap.values()) {
    row.open = Math.max(0, row.required - row.filled - ((_c = row.blocked) != null ? _c : 0));
  }
  return {
    windowWeeks: weeks,
    required,
    open,
    rows: [...rowMap.values()].sort(
      (a, b) => a.kind === b.kind ? a.channel.localeCompare(b.channel) : a.kind.localeCompare(b.kind)
    )
  };
}
var MONTH_FILL_SLOT_CEILING = 400;
function planFillFromOpenSlots(posts, plan, opts) {
  var _a;
  const occ = slotOccupancy(posts, plan, {
    weeks: opts == null ? void 0 : opts.weeks,
    now: opts == null ? void 0 : opts.now,
    channels: opts == null ? void 0 : opts.channels,
    through: opts == null ? void 0 : opts.through
  });
  const media = opts == null ? void 0 : opts.mediaKind;
  const channel = (_a = opts == null ? void 0 : opts.channel) == null ? void 0 : _a.trim();
  const max = Math.max(1, (opts == null ? void 0 : opts.max) != null ? Math.min(MONTH_FILL_SLOT_CEILING, opts.max) : MAX_CALENDAR_POSTS);
  const filtered = occ.open.filter((s) => {
    if (media === "image" && s.kind !== "feed") return false;
    if (media === "video" && s.kind === "feed") return false;
    if (!channel) return true;
    if (s.pack) return s.channels.some((c) => cadenceChannelsEquivalent(c, channel));
    return s.channels.some((c) => cadenceChannelsEquivalent(c, channel));
  });
  return filtered.slice(0, max);
}
function videoFormForCadenceKind(kind) {
  if (kind === "short") return "short";
  if (kind === "video") return "long";
  return null;
}
function cadenceSnapshotForBrand(channels, posts, opts) {
  const plan = brandCadencePlan(channels);
  const occ = slotOccupancy(posts, plan, opts);
  return { windowWeeks: occ.windowWeeks, rows: occ.rows };
}
function monthlyCadenceGrid(plan, posts, month) {
  var _a;
  const rows = /* @__PURE__ */ new Map();
  for (const lane of plan.lanes) {
    for (const channel of resolveLaneChannels(plan, lane)) {
      const key = `${channel}|${lane.kind}`;
      const row = (_a = rows.get(key)) != null ? _a : { channel, kind: lane.kind, target: 0, booked: 0, gap: 0, over: 0 };
      row.target += monthlyLaneTarget(lane);
      rows.set(key, row);
    }
  }
  for (const post of posts) {
    if (!OCCUPIES.has(String(post.status || "draft"))) continue;
    const day = postDayKey(post);
    if (!day || day.slice(0, 7) !== month) continue;
    for (const row of rows.values()) {
      if (kindMatchesPost(row.kind, post.format) && postCoversChannel(post, row.channel)) row.booked += 1;
    }
  }
  for (const row of rows.values()) {
    row.gap = Math.max(0, row.target - row.booked);
    row.over = Math.max(0, row.booked - row.target);
  }
  return [...rows.values()].sort((a, b) => a.channel.localeCompare(b.channel) || a.kind.localeCompare(b.kind));
}
function channelCadenceSnapshot(channels, posts, opts) {
  var _a, _b, _c, _d, _e, _f;
  const off = ((opts == null ? void 0 : opts.notConnected) || []).map((c) => planChannelForNetwork(c)).filter(Boolean);
  const isOff = (channel) => off.some((c) => cadenceChannelsEquivalent(c, channel));
  const configured = channelsOf(channels);
  const baseAllow = ((_a = opts == null ? void 0 : opts.channels) == null ? void 0 : _a.length) ? opts.channels : configured;
  const allowList = baseAllow.filter((c) => !isOff(planChannelForNetwork(c)));
  const plan = channelCadencePlan(configured, { workspaceId: opts == null ? void 0 : opts.workspaceId, table: opts == null ? void 0 : opts.table });
  const occ = allowList.length ? slotOccupancy(posts, plan, __spreadProps(__spreadValues({}, opts), { channels: allowList })) : { windowWeeks: Math.max(1, Math.min(12, (_b = opts == null ? void 0 : opts.weeks) != null ? _b : DEFAULT_CADENCE_WINDOW_WEEKS)), required: [], open: [], rows: [] };
  const month = (opts == null ? void 0 : opts.month) || dayKeyInTimeZone((_c = opts == null ? void 0 : opts.now) != null ? _c : /* @__PURE__ */ new Date(), SOCIAL_CADENCE_TIME_ZONE).slice(0, 7);
  const monthly = monthlyCadenceGrid(plan, posts, month).filter(
    (row) => allowList.some((c) => cadenceChannelsEquivalent(planChannelForNetwork(c), row.channel))
  );
  const rows = [...occ.rows];
  const notConnected = [];
  for (const channel of configured.map((c) => planChannelForNetwork(c))) {
    if (!isOff(channel) || notConnected.includes(channel)) continue;
    notConnected.push(channel);
    const kinds = new Set(plan.lanes.filter((l) => resolveLaneChannels(plan, l).some((c) => cadenceChannelsEquivalent(c, channel))).map((l) => l.kind));
    for (const kind of kinds) rows.push({ channel, kind, required: 0, filled: 0, open: 0, notConnected: true });
  }
  const now = (_d = opts == null ? void 0 : opts.now) != null ? _d : /* @__PURE__ */ new Date();
  const staleDrafts = { past: 0, undated: 0 };
  for (const post of posts) {
    const reason = staleDraftReason(post, now);
    if (!reason) continue;
    if (reason === "past") staleDrafts.past += 1;
    else staleDrafts.undated += 1;
    const kind = cadenceKindForFormat(post.format);
    for (const row of rows) {
      if (row.kind !== kind || !postCoversChannel(post, row.channel)) continue;
      if (reason === "past") row.pastDrafts = ((_e = row.pastDrafts) != null ? _e : 0) + 1;
      else row.undatedDrafts = ((_f = row.undatedDrafts) != null ? _f : 0) + 1;
    }
  }
  return { windowWeeks: occ.windowWeeks, rows, month, monthly, notConnected, staleDrafts };
}
function staleDraftReason(post, now = /* @__PURE__ */ new Date()) {
  if (String(post.status || "draft") !== "draft") return null;
  const at = post.scheduledAt;
  if (at === null || at === void 0 || at === "") return "undated";
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "undated";
  return t < now.getTime() ? "past" : null;
}

export {
  MAX_WAITING_AI_DRAFTS,
  isoWeekKey,
  freshBlogTopics,
  pickBlogTopic,
  pickSocialTopics,
  groupBlogThemes,
  assembleBlogCluster,
  outlineBlogCluster,
  plannedClusterQueries,
  nextClusterPost,
  clusterBrief,
  clusterSiblingLinks,
  applyClusterLinks,
  CALENDAR_DRAFT_SOURCE,
  DEFAULT_CALENDAR_WEEKS,
  DEFAULT_CALENDAR_POSTS_PER_WEEK,
  MAX_CALENDAR_POSTS,
  CALENDAR_SLOT_HOUR,
  CALENDAR_SLOT_MINUTE,
  DEFAULT_CALENDAR_WEEKDAYS,
  DEFAULT_VIDEO_SHORT_WEEKDAYS,
  DEFAULT_VIDEO_SHORTS_PER_WEEK,
  DEFAULT_VIDEO_LONG_WEEKDAY,
  DEFAULT_VIDEO_LONG_FORM_PER_WEEK,
  CALENDAR_LONG_FORM_HOUR,
  CALENDAR_LONG_FORM_MINUTE,
  planSocialCalendar,
  planSocialVideoCalendar,
  SHORT_VIDEO_REPURPOSE_NETWORKS,
  shortVideoSeenKey,
  videoCalendarSeenKey,
  shortVideoGroupId,
  primaryShortVideoNetwork,
  topicsForSocialCalendar,
  shortPackChannelsForBrand,
  feedChannelsForBrand,
  gbpChannelsForBrand,
  brandCadencePlan,
  isNoVideoClientWorkspace,
  channelCadenceTable,
  channelCadencePlan,
  SHORT_VOICE_CHARS,
  LONG_VOICE_CHARS,
  shortsLanePlan,
  cadenceDayPlan,
  cadenceWindowEnd,
  resolveLaneChannels,
  listRequiredSlots,
  cadenceKindForFormat,
  slotOccupancy,
  MONTH_FILL_SLOT_CEILING,
  planFillFromOpenSlots,
  videoFormForCadenceKind,
  cadenceSnapshotForBrand,
  monthlyCadenceGrid,
  channelCadenceSnapshot,
  staleDraftReason
};
