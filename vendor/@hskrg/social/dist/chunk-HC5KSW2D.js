import {
  __spreadValues
} from "./chunk-ORMEWXMH.js";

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
function isForcedHandPostChannel(handPost, channel) {
  return handPost.includes(channel);
}
function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch (e) {
    return false;
  }
}
var YOUTUBE_TITLE_MAX = 70;
var YOUTUBE_CATEGORY_SCIENCE_TECH = "28";
function youtubeTitle(post) {
  return (post.title || "").replace(/[<>]/g, "").trim().slice(0, SOCIAL_CHANNEL_RULES.youtube.titleMax);
}
var YOUTUBE_TAG_BUDGET = 495;
function youtubeTags(tags, caption = "") {
  var _a, _b;
  const fromCaption = (_b = (_a = caption.match(/#([\p{L}\p{N}_]+)/gu)) == null ? void 0 : _a.map((tag) => tag.slice(1))) != null ? _b : [];
  const out = [];
  let total = 0;
  for (const raw of [...tags || [], ...fromCaption]) {
    let tag = String(raw || "").replace(/^#+/, "").replace(/[<>,"]/g, "").replace(/\s+/g, " ").trim();
    if (!tag || tag.includes("@")) continue;
    if (tag.length > 100) tag = tag.slice(0, 100);
    if (out.some((existing) => existing.toLowerCase() === tag.toLowerCase())) continue;
    const cost = tag.length + (tag.includes(" ") ? 2 : 0) + 1;
    if (total + cost > YOUTUBE_TAG_BUDGET) break;
    out.push(tag);
    total += cost;
    if (out.length >= 30) break;
  }
  return out;
}
function youtubeCategoryId(categoryId) {
  const id = String(categoryId || "").trim();
  return /^\d{1,2}$/.test(id) ? id : YOUTUBE_CATEGORY_SCIENCE_TECH;
}
var DANGLING_TITLE_WORD = /^(a|an|the|and|or|for|with|to|in|of|on|at|by|from|your|our|into|onto)$/i;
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
function findYoutubeInternalPageName(text) {
  const lower = String(text || "").toLowerCase();
  const direct = YOUTUBE_INTERNAL_PAGE_NAMES.find((name) => lower.includes(name));
  if (direct) return direct;
  const hits = [];
  for (const label of YOUTUBE_STAFF_NAV_SECTION_LABELS) {
    if (label.includes(" ")) {
      if (lower.includes(label)) hits.push(label);
    } else if (new RegExp(`\\b${label}\\b`, "i").test(text)) {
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
  const text = title.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
  if (!text) return null;
  if (text.length > YOUTUBE_TITLE_MAX) return "YouTube title is over 70 characters.";
  if (/[.?!]$/.test(text) || PAIN_TITLE.test(text)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.topic) && sameBrief(text, context.topic)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.brief) && sameBrief(text, context.brief)) return "YouTube title repeats the topic brief.";
  if (findYoutubeInternalPageName(text)) {
    return "YouTube title uses an internal page name.";
  }
  const key = normTitle(text);
  if (((context == null ? void 0 : context.queuedTitles) || []).some((other) => normTitle(other) === key)) {
    return "YouTube title duplicates another queued video.";
  }
  return null;
}
function fitYoutubeTitle(raw) {
  let text = raw.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
  if (text.length <= YOUTUBE_TITLE_MAX) return text;
  const branded = text.match(/^(.*?)\s+\|\s+\S.*$/);
  if (branded && branded[1].length >= 12 && branded[1].length <= YOUTUBE_TITLE_MAX) return branded[1];
  for (const mark of [" | ", " With ", " for ", " in ", " and "]) {
    const at = text.lastIndexOf(mark);
    if (at >= 12) {
      const left = text.slice(0, at).trim();
      if (left.length >= 12 && left.length <= YOUTUBE_TITLE_MAX) return left;
    }
  }
  const words = text.split(" ");
  while (words.length > 3 && words.join(" ").length > YOUTUBE_TITLE_MAX) words.pop();
  while (words.length > 3 && DANGLING_TITLE_WORD.test(words[words.length - 1] || "")) words.pop();
  return words.join(" ");
}
function scriptSentences(text) {
  return text.replace(/#[\p{L}\p{N}_]+/gu, "").replace(/\s+/g, " ").split(new RegExp("(?<=[.!?])\\s+")).map((s) => s.trim()).filter((s) => s.length > 0);
}
function stamp(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function chapterLabel(text) {
  const words = text.replace(/[<>]/g, "").split(/\s+/).filter(Boolean).slice(0, 8);
  return words.join(" ").replace(/[.!?]+$/, "").slice(0, 48).trim();
}
function youtubeChapterLines(script, durationSeconds) {
  if (!Number.isFinite(durationSeconds) || durationSeconds < 60) return null;
  const source = script.replace(/\s+/g, " ").trim();
  if (!source) return null;
  const sentences = scriptSentences(source);
  const units = sentences.length >= 3 ? sentences : chunkWords(source, 3);
  if (units.length < 3) return null;
  const weights = units.map((u) => u.split(/\s+/).filter(Boolean).length || 1);
  const total = weights.reduce((a, b) => a + b, 0);
  let t = 0;
  const raw = units.map((unit, i) => {
    const at = t;
    t += weights[i] / total * durationSeconds;
    return [at, chapterLabel(unit)];
  });
  const kept = [[0, raw[0][1]]];
  for (let i = 1; i < raw.length; i++) {
    const last = kept[kept.length - 1];
    if (raw[i][0] - last[0] >= 10) kept.push([raw[i][0], raw[i][1]]);
    else last[1] = chapterLabel(`${last[1]} ${raw[i][1]}`);
  }
  while (kept.length > 3 && durationSeconds - kept[kept.length - 1][0] < 10) {
    const dropped = kept.pop();
    if (dropped) kept[kept.length - 1][1] = chapterLabel(`${kept[kept.length - 1][1]} ${dropped[1]}`);
  }
  if (kept.length < 3) return null;
  if (durationSeconds - kept[kept.length - 1][0] < 10) return null;
  return kept.map(([at, label]) => `${stamp(at)} ${label}`);
}
function chunkWords(text, n) {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < n) return [];
  const size = Math.ceil(words.length / n);
  const out = [];
  for (let i = 0; i < n; i++) {
    const slice = words.slice(i * size, (i + 1) * size);
    if (slice.length) out.push(slice.join(" "));
  }
  return out;
}
var VIEWER_OFFERS = [
  {
    when: (text) => /rosters and payments/.test(text) || /pto membership/.test(text),
    long: "PTO Rosters and Payments in One Place",
    short: "PTO Rosters and Payments in One Place",
    hook: ["Rosters and payments stay together for the PTO.", "The board can see who joined and who paid."]
  },
  {
    when: (text) => /children's information/.test(text) || /children’s information/.test(text),
    long: "Kids, Calendar, and Surveys in One Place",
    short: "Kids, Calendar, and Surveys in One Place",
    hook: ["Account, children, calendar, shop, and surveys stay together.", "Parents stop opening a different app for each one."]
  },
  {
    when: (text) => /school calendar/.test(text) && /shop/.test(text),
    long: "School Calendar and Shop in One Place",
    short: "School Calendar and Shop in One Place",
    hook: ["School activities, the calendar, and the shop stay in one parent place.", "One account covers what the school needs next."]
  },
  {
    when: (text) => /calendars and payments/.test(text),
    long: "Calendars and Payments in One Place",
    short: "Calendars and Payments in One Place",
    hook: ["School calendars and payments stay in one parent place.", "Families see what is due without a second login."]
  },
  {
    when: (text) => /which staff workspace/.test(text) || /client staff home/.test(text) && /pavilion|school/.test(text),
    long: "Board Volunteers Stop Hunting Across Apps",
    short: "Know Where to Start on Staff",
    hook: [
      "Unsure which Staff tool to open first?",
      "Pavilion puts the school day in one clear place."
    ]
  },
  {
    when: (text) => /field service/.test(text) && /dispatch/.test(text),
    long: "Field Service CRM With Real-Time Dispatch",
    short: "Real-Time Dispatch for Field Service",
    hook: ["Dispatch updates land while the crew is still on the job.", "The office and the field see the same status."]
  },
  {
    when: (text) => /dispatch delays/.test(text) || /dispatch/.test(text) && /staff portal/.test(text),
    long: "Field Service CRM With Real-Time Dispatch",
    short: "Real-Time Dispatch for Field Service",
    hook: ["Dispatch updates land while the crew is still on the job.", "The office and the field see the same status."]
  },
  {
    when: (text) => /enhances customer engagement/.test(text) || /improves customer experience/.test(text),
    long: "A Client Portal Customers Actually Use",
    short: "A Client Portal Customers Want to Open",
    hook: ["Customers get a portal they will actually use.", "Job updates and requests stay in one place."]
  },
  {
    when: (text) => /outdated technology/.test(text) || /operational tool/.test(text) && !/static website/.test(text),
    long: "A Website That Runs the Daily Work",
    short: "A Website That Runs the Daily Work",
    hook: ["The website does the daily work, not just the brochure.", "Leads get a next step instead of a dead page."]
  },
  {
    when: (text) => /static website/.test(text) && /losing/.test(text) && !/marketing site|powerful marketing/.test(text),
    long: "Replace a Static Site With a Working One",
    short: "Replace a Static Site With a Working One",
    hook: ["A working site answers leads while the team is on a job.", "Customers and the office share one live conversation."]
  },
  {
    when: (text) => /job updates/.test(text) && (/real-time job/.test(text) || /job statuses/.test(text)),
    long: "Real-Time Job Status for Customers",
    short: "Real-Time Job Status for Customers",
    hook: ["Customers see job status as it changes.", "They open one portal instead of calling the office."]
  },
  {
    when: (text) => /quotes, scheduling/.test(text),
    long: "Quotes, Scheduling, and a Customer Portal",
    short: "Quotes, Scheduling, and a Customer Portal",
    hook: ["Quotes, scheduling, and the customer portal share one system.", "A static page cannot do that work."]
  },
  {
    when: (text) => /client communications/.test(text) || /disconnected systems/.test(text) && !/daily operations|client families|quotes, scheduling/.test(text),
    long: "Client Messages and Job Status in One Place",
    short: "Client Messages and Job Status Together",
    hook: ["Client messages and job status live in one place.", "Nothing sits in a second inbox the crew never sees."]
  },
  {
    when: (text) => /communication gaps/.test(text) || /service requests/.test(text),
    long: "A Client Portal With Live Job Status",
    short: "Live Job Status Customers Can See",
    hook: ["Customers see job status and can send a service request.", "A missed call does not have to become a lost lead."]
  },
  {
    when: (text) => /marketing site/.test(text) || /powerful marketing/.test(text),
    long: "A Service Website That Brings in Clients",
    short: "A Marketing Site That Brings in Clients",
    hook: ["The site is built to bring in the next client.", "It does more than sit there looking finished."]
  },
  {
    when: (text) => /left in the dark/.test(text) || /real-time visibility/.test(text),
    long: "Live Job Tracking Your Customers Can Open",
    short: "Live Job Tracking Customers Can Open",
    hook: ["Customers open the job and see where it stands.", "They are not left waiting for a callback."]
  },
  {
    when: (text) => /fragmented/.test(text) || /integrated solution/.test(text),
    long: "One Connected System for Field Service",
    short: "One Connected System for Field Service",
    hook: ["Leads, jobs, and follow-up stay in one connected system.", "Work does not fall between separate tools."]
  },
  {
    when: (text) => /client families/.test(text) || /daily operations/.test(text),
    long: "Daily Jobs and Customers in One Desk",
    short: "Daily Jobs and Customers in One Desk",
    hook: ["Jobs and the customers you serve stay in one desk.", "The office sees the same work the field sees."]
  },
  {
    when: (text) => /\bstatic site\b/.test(text) && !/static website/.test(text),
    long: "One System for the Site and the Jobs",
    short: "One System for the Site and the Jobs",
    hook: ["The site and the jobs run in one system.", "Leads do not die on a page that cannot reply."]
  },
  {
    when: (text) => /job wizard/.test(text) || /plan tiers/.test(text) || /job spec/.test(text),
    long: "A Clear Brief for the Next Short",
    short: "A Clear Brief for the Next Short",
    hook: ["The next Short starts from a brief, not a blank page.", "The plan and the job stay on one path."]
  },
  {
    when: (text) => /multiple tabs/.test(text) || /library, jobs/.test(text),
    long: "Peaks, Jobs, and Channels in One Creator Hub",
    short: "Peaks, Jobs, and Channels in One Hub",
    hook: ["Peaks, jobs, and channels stay in one creator hub.", "You stop keeping a tab open for each step."]
  },
  {
    when: (text) => /watching in real time/.test(text) || /watching in real-time/.test(text) || /guess which clips/.test(text),
    long: "See What Viewers Are Watching Live",
    short: "See What Viewers Are Watching Live",
    hook: ["See what viewers are watching while you are still live.", "Post that moment instead of guessing later."]
  },
  {
    when: (text) => /audience loves/.test(text) || /clips your audience/.test(text),
    long: "Find the Live Moments Viewers Love",
    short: "See Which Live Moments Get Rewatched",
    hook: ["See which live moments people watch again.", "Those are the clips worth posting."]
  },
  {
    when: (text) => /unforgettable peak/.test(text) || /capture peak moments live/.test(text) || /capture those unforgettable/.test(text),
    long: "Catch the Peak While You Are Live",
    short: "Catch the Peak While You Are Live",
    hook: ["Catch the peak moment while the stream is still live.", "Turn that moment into something people can share."]
  },
  {
    when: (text) => /live viewer engagement/.test(text) || /auraflux makes it easy/.test(text),
    long: "Turn Live Engagement Into a Short",
    short: "Turn Live Engagement Into a Short",
    hook: ["Live engagement becomes a Short people can share.", "You do not wait until the stream is over to start."]
  },
  {
    when: (text) => /editing takes forever/.test(text) || /miss those peak/.test(text) || /audience hooked/.test(text),
    long: "Share the Peak Before the Edit Drags On",
    short: "Share the Peak Before Editing Drags",
    hook: ["Share the peak before a long edit gets in the way.", "The moment is still the moment people came for."]
  },
  {
    when: (text) => /viral shorts/.test(text) || /live streams/.test(text) && /shorts/.test(text),
    long: "Turn Live Streams Into Shorts You Can Post",
    short: "Turn a Live Stream Into a Postable Short",
    hook: ["The best minutes of a live stream become a Short you can post.", "You are not hunting through the whole recording."]
  }
];
function youtubeBrandName(brandUrl) {
  const host = brandUrl.toLowerCase();
  if (host.includes("businessrocket")) return "Business Rocket";
  if (host.includes("auraflux")) return "AuraFlux";
  if (host.includes("pavilion") || host.includes("onpavilion")) return "Pavilion";
  return "";
}
function titled(core, brand, format) {
  const clean = core.replace(/\s+/g, " ").trim();
  if (format === "short" || !brand) return fitYoutubeTitle(clean);
  const full = `${clean} | ${brand}`;
  return full.length <= YOUTUBE_TITLE_MAX ? full : fitYoutubeTitle(clean);
}
function fallbackOffers(brand) {
  const row = (long, short, hook) => ({
    when: () => true,
    long,
    short,
    hook
  });
  if (brand === "Business Rocket") {
    return [
      row("Field Service Software That Keeps Jobs Moving", "Software That Keeps Field Jobs Moving", [
        "Quotes, jobs, and follow-up stay in one system.",
        "The crew and the office see the same work."
      ]),
      row("One Desk for Quotes, Jobs, and Follow-Up", "Quotes, Jobs, and Follow-Up Together", [
        "Quotes, jobs, and follow-up share one desk.",
        "Nothing waits in a tool the crew does not open."
      ])
    ];
  }
  if (brand === "AuraFlux") {
    return [
      row("Post the Best Minute of a Live Stream", "Post the Best Minute of a Live Stream", [
        "The best minute of a live stream is ready to post.",
        "You do not scrub the whole recording to find it."
      ]),
      row("A Shorter Cut of the Live Stream", "A Shorter Cut of What Just Went Live", [
        "A shorter cut of the live stream is ready to share.",
        "The moment people stayed for is the moment you post."
      ])
    ];
  }
  return [
    row("One Place for the School Week", "One Place for the School Week", [
      "The school week stays in one place for parents.",
      "Dates, payments, and updates are on the same page."
    ]),
    row("School News and Payments Together", "School News and Payments Together", [
      "School news and payments stay together.",
      "Parents see what is next without another login."
    ])
  ];
}
function viewerTitle(spoken, format, brand, context) {
  const text = spoken.toLowerCase();
  const pool = [...VIEWER_OFFERS.filter((offer) => offer.when(text)), ...fallbackOffers(brand)];
  for (const offer of pool) {
    const cores = format === "short" ? [offer.short, offer.long] : [offer.long, offer.short];
    for (const core of cores) {
      const title = titled(core, brand, format);
      if (!youtubeTitleBlocked(title, context)) return { title, hook: offer.hook };
    }
  }
  const lastResorts = [
    "A Walkthrough Worth Watching",
    "Parents See the Week in One Place",
    "Payments and Dates on One Page",
    "The Week Without Another Login",
    "Dates and Payments on One Page",
    "See the Week Before It Starts"
  ];
  for (const core of lastResorts) {
    const title = titled(core, brand, format);
    if (!youtubeTitleBlocked(title, context)) {
      return {
        title,
        hook: ["Here is the walkthrough.", "The work is on one page."]
      };
    }
  }
  const spare = titled("See What Is Due This Week", brand, format);
  return {
    title: spare,
    hook: ["Here is the walkthrough.", "The work is on one page."]
  };
}
function replaceYoutubeDescriptionHook(description, hook1, hook2) {
  const lines = description.replace(/\r\n/g, "\n").split("\n");
  const prose = [];
  const kept = [];
  let pastProse = false;
  for (const line of lines) {
    const trim = line.trim();
    const structural = /^\d+:\d{2}\s+\S/.test(trim) || /^https?:\/\//.test(trim) || /^get the details at /i.test(trim) || /^#\S/.test(trim);
    if (structural) pastProse = true;
    if (pastProse) kept.push(line);
    else prose.push(line);
  }
  const rest = scriptSentences(prose.join(" ").trim()).slice(2).join(" ");
  const parts = [hook1, hook2];
  if (rest) parts.push("", rest);
  const tail = kept.join("\n").trim();
  if (tail) parts.push("", tail);
  return parts.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
function draftYoutubeSeo(input) {
  const categoryId = youtubeCategoryId(input.categoryId);
  const format = input.format === "short" || input.format === "reel" ? "short" : "video";
  const topic = (input.topic || "").trim();
  const brief = (input.brief || "").trim();
  const context = {
    topic,
    brief,
    queuedTitles: input.avoidTitles
  };
  const supplied = (input.title || "").trim();
  const fitted = supplied ? fitYoutubeTitle(supplied) : "";
  const usable = Boolean(fitted) && !youtubeTitleBlocked(fitted, context);
  const spoken = (input.voiceover || "").trim() || (input.caption || "").trim();
  const picked = usable ? null : viewerTitle(spoken, format, youtubeBrandName(input.brandUrl), context);
  const title = picked ? picked.title : fitted;
  const script = (input.voiceover || input.caption || "").trim();
  const chapters = format === "short" ? null : youtubeChapterLines(script, input.durationSeconds || 0);
  const base = youtubeDescriptionDraft({
    caption: input.caption || "",
    topic: "",
    voiceover: input.voiceover || "",
    brandUrl: input.brandUrl,
    chapters
  });
  const description = picked ? replaceYoutubeDescriptionHook(base, picked.hook[0], picked.hook[1]) : base;
  return { title, description, categoryId };
}
function youtubeDescriptionDraft(input) {
  const brandUrl = input.brandUrl.trim();
  const existing = input.caption.trim();
  const source = input.voiceover.trim() || existing;
  const lines = scriptSentences(source);
  const hook1 = lines[0] || input.topic.trim() || "See the site, the portal, and the staff desk.";
  const hook2 = lines[1] || "The walkthrough covers the marketing site, the customer portal, and the staff desk.";
  const cta = `Get the details at ${brandUrl}`;
  if (!existing) {
    return [hook1, hook2, "", brandUrl, ...input.chapters ? ["", ...input.chapters] : [], "", cta].join("\n");
  }
  const parts = [existing];
  if (brandUrl && !existing.includes(brandUrl)) parts.push("", brandUrl);
  if (input.chapters && !/[0-9]+:[0-9]{2}/.test(existing)) parts.push("", ...input.chapters);
  if (!existing.toLowerCase().includes("get the details")) parts.push("", cta);
  return parts.join("\n");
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
  var _a, _b;
  const rule = SOCIAL_CHANNEL_RULES[post.channel];
  if (!rule) return [`Unknown channel ${String(post.channel)}.`];
  const problems = [];
  const images = (_a = post.imageUrls) != null ? _a : [];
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
var DEMO_SOCIAL_WORKSPACES = ["fieldlane", "cedar-grove", "riverside", "northline"];
var UNPUBLISHED_SOCIAL_WORKSPACES = ["riverside", "northline"];
function isDemoSocialWorkspace(workspaceId) {
  const key = String(workspaceId || "").trim().toLowerCase();
  if (!key) return false;
  return DEMO_SOCIAL_WORKSPACES.includes(key) || key.startsWith("demo-") || key.startsWith("hskrg-test");
}
var SOCIAL_MAX_ATTEMPTS = 3;
var RETRY_DELAYS_MINUTES = [10, 30, 90];
function socialRetryDelayMinutes(attempts, retryable) {
  var _a;
  if (!retryable || attempts >= SOCIAL_MAX_ATTEMPTS) return null;
  return (_a = RETRY_DELAYS_MINUTES[Math.max(0, attempts - 1)]) != null ? _a : RETRY_DELAYS_MINUTES[RETRY_DELAYS_MINUTES.length - 1];
}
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

export {
  SOCIAL_CHANNEL_RULES,
  isForcedHandPostChannel,
  YOUTUBE_TITLE_MAX,
  YOUTUBE_CATEGORY_SCIENCE_TECH,
  youtubeTitle,
  youtubeTags,
  youtubeCategoryId,
  YOUTUBE_INTERNAL_PAGE_NAMES,
  YOUTUBE_STAFF_NAV_SECTION_LABELS,
  findYoutubeInternalPageName,
  youtubeTitleBlocked,
  youtubeChapterLines,
  replaceYoutubeDescriptionHook,
  draftYoutubeSeo,
  youtubeSeoFromAiMeta,
  validateSocialPost,
  DEMO_SOCIAL_WORKSPACES,
  UNPUBLISHED_SOCIAL_WORKSPACES,
  isDemoSocialWorkspace,
  SOCIAL_MAX_ATTEMPTS,
  socialRetryDelayMinutes,
  withSocialUtm
};
