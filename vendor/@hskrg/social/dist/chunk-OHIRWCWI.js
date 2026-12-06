import {
  brandDisplayName,
  brandProductOf,
  knownFillerHookIn,
  socialChannelOf,
  youtubeChapterLines
} from "./chunk-BGXPXL3N.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/ai/capabilities.ts
var norm = (s) => s.trim().toLowerCase().replace(/\s+/g, " ");
var SCREEN_WORDS = /* @__PURE__ */ new Set([
  "home",
  "page",
  "pages",
  "route",
  "routes",
  "staff",
  "inbox",
  "desk",
  "dashboard",
  "settings"
]);
var SCREEN_FILLER = /* @__PURE__ */ new Set([
  "a",
  "the",
  "client",
  "school",
  "customer",
  "parent",
  "portal",
  "video",
  "site",
  "app",
  "member",
  "messages",
  "message",
  "managed",
  "social",
  "seo",
  "events",
  "event"
]);
function isPageOrRouteLabel(title, surface2) {
  const raw = title.replace(/\s+/g, " ").trim();
  const t = norm(raw);
  if (!t || raw.length > 60) return false;
  const words = t.split(" ").filter(Boolean);
  if (words.length > 6) return false;
  const s = norm(surface2 || "");
  if (s && (t === s || s.endsWith(` ${t}`) || s.startsWith(`${t} `))) return true;
  const screen = words.filter((w) => SCREEN_WORDS.has(w));
  const content = words.filter((w) => !SCREEN_WORDS.has(w) && !SCREEN_FILLER.has(w));
  return screen.length > 0 && content.length === 0;
}
function benefitFromProblem(problem) {
  return problem.replace(/\s+/g, " ").trim().replace(/[.]+$/, "");
}
function capabilityTopic(cap) {
  const title = cap.title.trim();
  if (!isPageOrRouteLabel(title, cap.surface)) return title;
  const benefit = benefitFromProblem(cap.problem);
  return benefit || title;
}
var BUSINESSROCKET = [
  {
    id: "br-marketing-site",
    brand: "businessrocket",
    title: "Customer marketing website",
    problem: "Trade businesses lose leads on a static brochure site that cannot take jobs or show live status.",
    solution: "We build a branded marketing site on their domain with clear offers and conversion paths.",
    offerPath: "/contact",
    visualHint: "Trade contractor at a desk with paper plans and a closed laptop, hard hat and coffee nearby, no screen facing the camera, natural office light",
    surface: "Marketing site"
    // PLAT-631 item 5: no proof image here. The old one was a Cash for Junk Cars (client) screenshot.
  },
  {
    id: "br-client-portal",
    brand: "businessrocket",
    title: "Client member portal",
    problem: "Customers chase job updates by phone and email because they have no place to see status and billing.",
    solution: "A client portal on their host for plans, billing, reports, and support in one login.",
    offerPath: "/contact",
    visualHint: "Over-the-shoulder of a contractor at a desk, monitor angled away so only the dark bezel edge shows, paperwork in focus, natural office light",
    surface: "Member / client portal"
  },
  {
    id: "br-managed-seo",
    brand: "businessrocket",
    title: "Managed SEO desk",
    problem: "Search problems stay buried until rankings slip for weeks.",
    solution: "We run SEO from Staff with Search Console health and Approve site-fix tickets.",
    offerPath: "/contact",
    visualHint: "Marketing desk with a printed chart printout and open notebook, closed laptop to the side, no screen facing the camera",
    surface: "Brand Staff SEO",
    proofImageUrl: "https://www.onpavilion.com/gallery/demo/br/demo-br-staff-seo.png"
  },
  {
    id: "br-managed-social",
    brand: "businessrocket",
    title: "Managed social queue",
    problem: "Posts go live without review or sit as empty cadence slots.",
    solution: "Staff Social Fill drafts from the brand kit, then Approve before anything publishes.",
    offerPath: "/contact",
    visualHint: "Phone face-down and closed laptop on a clean desk with a notebook, brand-colored sticky notes without text, soft daylight",
    surface: "Brand Staff Social",
    proofImageUrl: "https://www.onpavilion.com/gallery/demo/br/demo-br-staff-social.png"
  }
];
var PAVILION = [
  {
    id: "pv-member-hub",
    brand: "pavilion",
    title: "Family member hub",
    problem: "Parents bounce between calendar apps, payment links, and Facebook for school life.",
    solution: "One member hub for account, students, calendar, store, surveys, and help.",
    offerPath: "/contact",
    visualHint: "Parent at a kitchen table reviewing school papers, tablet face-down beside a coffee mug, warm home light",
    surface: "Member portal",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/member-hub.png"
  },
  {
    id: "pv-client-staff",
    brand: "pavilion",
    title: "School Client Staff",
    problem: "Board volunteers do not know which Staff workspace to open first.",
    solution: "One Staff desk for inbox, membership, programs, payments, the website, and help docs.",
    offerPath: "/contact",
    visualHint: "School office desk with folders and a closed laptop, monitor angled away from the camera, soft daylight",
    surface: "Client Staff",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-home.png"
  },
  {
    id: "pv-memberships",
    brand: "pavilion",
    title: "PTO membership roster",
    problem: "PTO boards chase rosters across spreadsheets and lose who paid or joined.",
    solution: "Membership roster with email and WhatsApp groups inside Client Staff.",
    offerPath: "/contact",
    visualHint: "Volunteer sorting membership cards and a printed list on a desk, laptop closed, no screen facing the camera",
    surface: "Client Staff Memberships",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-memberships.png"
  },
  {
    id: "pv-programs",
    brand: "pavilion",
    title: "Enrichment programs",
    problem: "Enrichment rosters and attendance live in separate spreadsheets.",
    solution: "Programs workspace for roster, attendance, and class nights in Staff.",
    offerPath: "/contact",
    visualHint: "After-school table with craft supplies and a closed laptop, printed schedule nearby, no screen facing the camera",
    surface: "Client Staff Programs",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-programs.png"
  },
  {
    id: "pv-pages",
    brand: "pavilion",
    title: "School site pages",
    problem: "Volunteer boards cannot update visitor pages without a developer.",
    solution: "Compose visitor pages in Staff with modules gated per org.",
    offerPath: "/contact",
    visualHint: "Hands writing on a notepad at a school office desk, closed laptop beside them, no screen facing the camera",
    surface: "Client Staff Pages",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-pages.png"
  },
  {
    id: "pv-messages",
    brand: "pavilion",
    title: "Parent portal inbox",
    problem: "Parent questions sit in personal inboxes the board never sees.",
    solution: "Portal inbox so staff reply from the school Staff surface.",
    offerPath: "/contact",
    visualHint: "Staff desk with an open notebook and closed laptop, headset nearby, monitor facing away from the camera",
    surface: "Client Staff Messages",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-messages.png"
  }
];
var AURAFLUX = [
  {
    id: "af-home",
    brand: "auraflux",
    title: "Customer video home",
    problem: "Video operators open five tabs to see what to produce next.",
    solution: "Hub for Peaks, Library, Jobs, Review, Channels, Billing, and Settings.",
    offerPath: "/pricing",
    visualHint: "Dark creative desk with headphones and a closed laptop, soft practical light, no screen facing the camera",
    surface: "app.auraflux.co home",
    proofImageUrl: "https://auraflux.co/gallery/features/portal-01-home.png"
  },
  {
    id: "af-peaks",
    brand: "auraflux",
    title: "Peaks discovery",
    problem: "Teams guess what clips to cut without a trend or VOD discovery layer.",
    solution: "Peaks discovery so jobs start from what audiences are already watching.",
    offerPath: "/pricing",
    visualHint: "Creator desk with dual monitors angled away so screens are not visible, headphones and notebook in focus",
    surface: "Peaks",
    proofImageUrl: "https://auraflux.co/gallery/features/portal-02-peaks.png"
  },
  {
    id: "af-jobs",
    brand: "auraflux",
    title: "Create video job",
    problem: "Video briefs are Slack threads with no spec, so portals run the wrong steps.",
    solution: "New job wizard that bakes plan tier and declared portals into the job spec.",
    offerPath: "/pricing",
    visualHint: "Over-the-shoulder of an operator at a desk, laptop lid partially closed so the screen is hidden, notes beside the keyboard",
    surface: "My Jobs"
  },
  {
    id: "af-review",
    brand: "auraflux",
    title: "Review queue",
    problem: "Finished renders publish without a human gate on brand quality.",
    solution: "Review queue to approve staging outputs before publish.",
    offerPath: "/pricing",
    visualHint: "Review desk with headphones and a large display angled away from the camera, soft practical light",
    surface: "Review"
  },
  {
    id: "af-channels",
    brand: "auraflux",
    title: "Source channels",
    problem: "Clip sourcing has no connected Twitch, Kick, or YouTube source.",
    solution: "Connect source channels so Peaks and jobs pull from the right streams.",
    offerPath: "/pricing",
    visualHint: "Settings desk with sticky notes and a closed laptop, cables neatly coiled, no screen facing the camera",
    surface: "Settings Channels"
  }
];
var BY_BRAND = {
  businessrocket: BUSINESSROCKET,
  pavilion: PAVILION,
  auraflux: AURAFLUX
};
function capabilitiesForBrand(brand) {
  return BY_BRAND[brand].slice();
}
function pageRouteCapabilityTitles() {
  const titles = [];
  for (const caps of Object.values(BY_BRAND)) {
    for (const cap of caps) {
      if (isPageOrRouteLabel(cap.title, cap.surface)) titles.push(cap.title.trim());
    }
  }
  return titles;
}
function capabilitiesForBrandKey(brandKey) {
  const brand = capabilityBrandForWorkspace(String(brandKey || ""));
  return brand ? capabilitiesForBrand(brand) : [];
}
function bestViewerLine(lines, ref) {
  const words = (t) => new Set((t.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) || []).map((w) => w.replace(/s$/, "")));
  const want = words(ref);
  let best = "";
  let score = -1;
  for (const raw of lines || []) {
    const line = String(raw || "").trim();
    if (!line) continue;
    const n = [...words(line)].filter((w) => want.has(w)).length;
    if (n > score) {
      best = line;
      score = n;
    }
  }
  return best;
}
function capabilityBrandForWorkspace(workspaceId) {
  const id = workspaceId.trim().toLowerCase();
  if (id === "br" || id === "businessrocket") return "businessrocket";
  if (id === "pavilion" || id === "onpavilion" || id === "pavilion-brand") return "pavilion";
  if (id === "auraflux" || id === "af" || id === "auraflux-brand") return "auraflux";
  return null;
}
function findCapabilityByTopic(capabilities, topic) {
  if (!(capabilities == null ? void 0 : capabilities.length)) return null;
  const n = norm(topic);
  if (!n) return null;
  return capabilities.find(
    (c) => norm(capabilityTopic(c)) === n || norm(c.title) === n || norm(c.id) === n
  ) || null;
}
function preferCapabilityOfferUrls(offerUrls, domain, capability) {
  if (!(capability == null ? void 0 : capability.offerPath)) return offerUrls;
  const path = capability.offerPath.startsWith("/") ? capability.offerPath : `/${capability.offerPath}`;
  const preferred = `https://${domain.replace(/^www\./i, "")}${path}`;
  const match = (u) => {
    try {
      return new URL(u).pathname.replace(/\/$/, "") === path.replace(/\/$/, "");
    } catch (e) {
      return false;
    }
  };
  const hits = offerUrls.filter(match);
  const rest = offerUrls.filter((u) => !match(u));
  const head = hits.length ? hits : [preferred];
  return [.../* @__PURE__ */ new Set([...head, ...rest])];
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
function applyGeoHashtagsToCaption(text, opts) {
  if (isGbpChannel(opts.network)) return { text: stripGbpHashtags(String(text || ""), "google_business"), hashtags: [] };
  const sourceTags = opts.hashtags && opts.hashtags.length ? opts.hashtags : Array.from(String(text || "").match(/#[\p{L}\p{N}_]+/gu) || []);
  const hashtags = applyGeoHashtagPolicy(sourceTags, opts);
  const keep = new Set(hashtags.map((t) => t.toLowerCase()));
  let next = String(text || "").replace(/#[\p{L}\p{N}_]+/gu, (tag) => keep.has(tag.toLowerCase()) ? tag : "");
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
function outsideUrls(text, fn) {
  var _a;
  let out = "";
  let at = 0;
  for (const m of text.matchAll(URL_TOKEN)) {
    out += fn(text.slice(at, m.index)) + m[0];
    at = ((_a = m.index) != null ? _a : 0) + m[0].length;
  }
  return out + fn(text.slice(at));
}
var GBP_HASHTAG = new RegExp("(?<![\\p{L}\\p{N}_&])[#\uFF03](?=[\\p{L}\\p{N}_]*\\p{L})[\\p{L}\\p{N}_]+", "gu");
function stripGbpHashtags(text, channel) {
  const src = String(text != null ? text : "");
  if (!isGbpChannel(channel)) return src;
  return outsideUrls(src, (part) => part.replace(GBP_HASHTAG, "")).replace(/\(\s*\)/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
}
function gbpHashtagsLeft(text) {
  const found = [];
  outsideUrls(String(text != null ? text : ""), (part) => {
    for (const m of part.matchAll(new RegExp("[#\uFF03][\\p{L}\\p{N}_]*\\p{L}[\\p{L}\\p{N}_]*", "gu"))) found.push(m[0]);
    return part;
  });
  return found;
}
function gbpSendText(text) {
  const next = stripGbpHashtags(text, "google_business");
  const tags = gbpHashtagsLeft(next);
  return tags.length ? { ok: false, text: next, tags } : { ok: true, text: next };
}
function gbpHashtagMessage(tags) {
  return `Google Business Profile posts cannot carry hashtags. Remove ${tags.join(" ")} from the caption.`;
}
function brandNameForGeoPolicy(workspaceOrBrand) {
  const id = workspaceOrBrand.toLowerCase();
  if (id === "br") return brandDisplayName("businessrocket");
  const product = brandProductOf(id);
  if (product && product !== "rcg") return brandDisplayName(product);
  if (id.includes("flooring") || id === "fcw") return "Flooring Clearance Warehouse";
  if (id.includes("junk") || id === "cfjc" || id.includes("cashforjunk") || id.includes("cash for")) {
    return "Cash for Junk Cars Calgary";
  }
  return workspaceOrBrand;
}

// ../contracts/dist/chunk-ORMEWXMH.js
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues2 = (a, b) => {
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
var __spreadProps2 = (a, b) => __defProps(a, __getOwnPropDescs(b));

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
var PAVILION2 = ["pavilion"];
var PAVILION_BR = ["pavilion", "businessrocket"];
var BR = ["businessrocket"];
var AF = ["auraflux"];
var RCG = ["rcg"];
var MODULE_DEFINITIONS = [
  ["site.home", "Public home", "website", PAVILION_BR, "Visitor home and primary landing"],
  ["site.marketing_pages", "Marketing pages", "website", PAVILION_BR, "About, team, contact, legal"],
  ["site.programs", "Programs catalog", "website", PAVILION2, "Enrichment and class catalog", ["website", "staff"], void 0, PROGRAM_MODULE_CONTRACTS["site.programs"]],
  ["site.events", "Events", "website", PAVILION_BR, "Public events and staff Events", ["website", "staff"]],
  ["site.fundraising", "Fundraising page", "website", PAVILION2, "Public fundraising goals and sponsorships", ["website", "staff"]],
  ["site.retail", "Online store", "commerce", PAVILION2, "Catalog, cart, and checkout", ["website", "staff"], ["connect.square"]],
  ["site.membership_public", "Public plans / join", "website", PAVILION_BR, "Public plans and add-ons checkout entry"],
  ["site.signups", "Public sign-up sheets", "website", PAVILION_BR, "Participant sign-up pages", ["website"], ["staff.signups"]],
  ["site.surveys", "Public surveys", "website", PAVILION_BR, "Survey forms and results", ["website", "staff"]],
  ["site.donate", "Donate", "commerce", PAVILION2, "Flexible donation checkout", ["website", "portal"], ["connect.square"]],
  ["site.p2p", "Peer-to-peer fundraising", "commerce", PAVILION2, "Campaign and personal share pages", ["website", "portal", "staff"], ["site.donate"]],
  ["site.custom_pages", "Custom pages builder", "website", PAVILION_BR, "Section canvas custom pages", ["website", "staff"], ["staff.pages"]],
  ["site.blog", "Public blog", "website", PAVILION_BR, "Public blog index and posts", ["website", "staff"]],
  ["portal.family", "Member portal hub", "portal", PAVILION_BR, "Signed-in home for members"],
  ["portal.membership", "Portal plans & add-ons", "portal", PAVILION_BR, "Plans, add-ons, tiers, and renewals", ["portal", "staff"], ["portal.family"]],
  ["portal.messages", "Portal inbox", "portal", PAVILION_BR, "Member inbox messages", ["portal", "staff"], ["portal.family"]],
  ["portal.community", "Community feed", "portal", PAVILION_BR, "Group activity feed", ["portal", "staff"], ["portal.family"]],
  ["portal.raise", "Portal raise / share links", "portal", PAVILION2, "Family peer-to-peer share links", ["portal"], ["site.p2p", "portal.family"]],
  ["portal.store_card", "Store card / prepaid", "portal", PAVILION2, "Digital store card load and spend", ["portal"], ["connect.square", "portal.family"]],
  ["portal.programs", "Portal program enroll", "portal", PAVILION2, "Enroll and schedule from family login", ["portal"], ["site.programs", "portal.family"], PROGRAM_MODULE_CONTRACTS["portal.programs"]],
  ["staff.membership", "Staff plans & add-ons", "staff", PAVILION_BR, "Manage plans, add-ons, and invites"],
  ["staff.members", "Staff members lookup", "staff", PAVILION_BR, "Account search and act-as"],
  ["staff.messages", "Staff messages", "staff", PAVILION_BR, "Send portal inbox notes"],
  ["staff.community", "Staff community moderate", "staff", PAVILION_BR, "Pin and hide community posts", ["staff"], ["portal.community"]],
  ["staff.events", "Staff events", "staff", PAVILION_BR, "Create and manage events"],
  ["staff.signups", "Staff sign-up sheets", "staff", PAVILION_BR, "Shift and slot sheets"],
  ["staff.programs", "Staff programs", "staff", PAVILION2, "Class roster, attendance, and curriculum", ["staff"], void 0, PROGRAM_MODULE_CONTRACTS["staff.programs"]],
  ["staff.cms", "Staff CMS / site settings", "staff", PAVILION_BR, "Page copy, navigation, and site settings", ["staff", "website"]],
  ["staff.pages", "Staff page sections", "staff", PAVILION_BR, "Live section canvas and page list"],
  ["staff.brand", "Staff brand", "staff", ALL, "Logo, colors, and fonts"],
  ["staff.blog", "Staff blog editor", "staff", PAVILION_BR, "Create and publish public posts", ["staff", "website"], ["site.blog"]],
  ["staff.comms", "Staff comms calendar", "comms", PAVILION_BR, "Communications calendar and campaigns"],
  ["staff.newsletter", "Nurture sequences", "comms", PAVILION_BR, "Opt-in welcome and follow-up emails", ["staff"], ["connect.gmail"]],
  ["staff.retail", "Staff retail", "commerce", PAVILION2, "Stock, pickups, and retail operations", ["staff"], ["site.retail"]],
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
  ["connect.legacyCms", "legacy CMS connector", "connect", PAVILION2, "legacy CMS and members connector"],
  ["connect.square", "Square payments", "connect", PAVILION_BR, "Card checkout and point of sale"],
  ["connect.square_ach", "Square ACH", "connect", PAVILION_BR, "Bank account payment option", ["connect"], ["connect.square"]],
  ["connect.plaid", "Plaid bank sync", "connect", PAVILION_BR, "Bank feed for books"],
  ["connect.gmail", "Gmail send", "connect", ALL, "Workspace Gmail outreach"],
  ["connect.twilio", "Twilio SMS", "connect", PAVILION_BR, "SMS carrier"],
  ["platform.trial", "Shared-stack trial tenancy", "platform", PAVILION2, "Host-to-organization trial tenancy"],
  ["platform.fleet", "Platform fleet console", "platform", PAVILION2, "Owner console for tenants and health"],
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
    (module) => module.products.includes("pavilion") && module.id !== "platform.trial"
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
    (module) => module.products.includes("pavilion") && module.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Dedicated hosting for one school customer."
};
var MODULE_PRESET_BR_STARTER = {
  id: "br-starter",
  label: "Business Rocket starter",
  product: "businessrocket",
  modules: MODULE_CATALOG.filter(
    (module) => module.products.includes("businessrocket") && module.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Starter features for a Business Rocket client. Not a trial."
};
var MODULE_PRESET_AF_STARTER = {
  id: "af-starter",
  label: "AuraFlux portal",
  product: "auraflux",
  modules: MODULE_CATALOG.filter(
    (module) => module.products.includes("auraflux") && module.id !== "platform.trial"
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
var CUSTOMER_MARKETING_ENTITLEMENTS = {
  pavilion: {
    deliveryModel: "website-suite",
    brandLite: "included",
    fullMarketing: "paid-add-on"
  },
  businessrocket: {
    deliveryModel: "website-suite",
    brandLite: "included",
    fullMarketing: "paid-add-on"
  },
  auraflux: {
    deliveryModel: "video-workspace",
    brandLite: "none",
    fullMarketing: "paid-add-on"
  },
  // PLAT-577: RCG is a brand with its own Staff and no customer builds.
  rcg: {
    deliveryModel: "none",
    brandLite: "none",
    fullMarketing: "paid-add-on"
  }
};
function customerBrandLiteIncluded(product, _fullMarketingAddOn) {
  return CUSTOMER_MARKETING_ENTITLEMENTS[product].brandLite === "included";
}
var productSet = new Set(MODULE_PRODUCTS);
var moduleSet = new Set(PRODUCT_MODULE_IDS);
var groupSet = new Set(MODULE_GROUPS);
var BLOG_CLUSTER_MIN_POSTS = 4;
var BLOG_CLUSTER_MAX_POSTS = 6;
function blogClusterLinkPlan(total) {
  const links = [];
  for (let position = 2; position <= total; position++) {
    links.push({ from: position, to: 1, kind: "up" });
    if (position < total) links.push({ from: position, to: position + 1, kind: "across" });
    links.push({ from: 1, to: position, kind: "down" });
  }
  return links;
}
function blogPostClusterRef(cluster, position) {
  const post = cluster.posts.find((p) => p.position === position);
  return post ? { clusterId: cluster.id, theme: cluster.theme, role: post.role, position, total: cluster.posts.length } : void 0;
}
var SOCIAL_POST_CONTRACT_VERSION = "social-post.v1";
var SOCIAL_VISUAL_TYPES = ["image", "carousel", "infographic", "video", "gif"];
var SOCIAL_ASPECT_RATIOS = ["1:1", "4:5", "9:16", "16:9", "1.91:1", "4:3"];
var SOCIAL_VIDEO_SCENE_SOURCES = [
  "canva_asset",
  "portal_clip",
  "ai_gallery",
  "site_ui"
];
var SOCIAL_VIDEO_CAMERA_MOTIONS = ["zoom-in", "pan-left", "static-ui"];
var SOCIAL_VIDEO_TRANSITIONS = [
  "smoothleft",
  "wiperight",
  "slideup",
  "fade",
  "concat"
];
var SOCIAL_VIDEO_SHORTS_SCENE_MIN = 8;
var SOCIAL_VIDEO_SHORTS_SCENE_MAX = 12;
var SOCIAL_VIDEO_SHORTS_DURATION_MIN = 2.5;
var SOCIAL_VIDEO_SHORTS_DURATION_MAX = 4.2;
var SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS = 12;
var SOCIAL_HOOK_MAX = 120;
var SOCIAL_HASHTAGS_MIN = 3;
var SOCIAL_HASHTAGS_MAX = 5;
var SOCIAL_HASHTAG_LIMITS = {
  instagram: { min: 3, max: 5 },
  facebook: { min: 1, max: 3 },
  linkedin: { min: 3, max: 5 },
  tiktok: { min: 3, max: 5 },
  youtube: { min: 3, max: 5 },
  google_business: { min: 0, max: 0 }
};
function socialHashtagLimits(channel2) {
  const n = String(channel2 || "").trim().toLowerCase();
  if (SOCIAL_HASHTAG_LIMITS[n]) return SOCIAL_HASHTAG_LIMITS[n];
  if (n.includes("google")) return SOCIAL_HASHTAG_LIMITS.google_business;
  for (const key of ["instagram", "facebook", "linkedin", "tiktok", "youtube"]) if (n.includes(key)) return SOCIAL_HASHTAG_LIMITS[key];
  return { min: SOCIAL_HASHTAGS_MIN, max: SOCIAL_HASHTAGS_MAX };
}
var WEAK_CTA_PATTERNS = [
  /what do you think/i,
  /hope this helps/i,
  /let us know in the comments/i,
  /\bto learn more\b/i,
  /^\s*learn more\.?\s*$/i,
  /\bvisit (our|the) (site|website)\b/i,
  /\bcheck (us|it) out\b/i,
  /\b(discover|explore)\b/i,
  /\bfind out more\b/i
];
var DASH = /[\u2013\u2014]/;
function validateSocialPostDraft(draft, opts = {}) {
  const problems = [];
  const need = (field, value) => {
    if (typeof value !== "string" || !value.trim()) problems.push({ field, message: "required" });
  };
  need("hook", draft.hook);
  need("body", draft.body);
  need("cta", draft.cta);
  if (draft.hook && draft.hook.trim().length > SOCIAL_HOOK_MAX) {
    problems.push({ field: "hook", message: `over ${SOCIAL_HOOK_MAX} characters` });
  }
  if (draft.cta && WEAK_CTA_PATTERNS.some((p) => p.test(draft.cta))) {
    problems.push({ field: "cta", message: "weak call to action; ask for one specific action" });
  }
  const v = draft.visual;
  if (!v) {
    problems.push({ field: "visual", message: "required" });
  } else {
    if (!SOCIAL_VISUAL_TYPES.includes(v.type)) problems.push({ field: "visual.type", message: "unknown type" });
    if (!SOCIAL_ASPECT_RATIOS.includes(v.aspectRatio)) {
      problems.push({ field: "visual.aspectRatio", message: "unknown aspect ratio" });
    }
    need("visual.concept", v.concept);
    need("visual.overlayText", v.overlayText);
    need("visual.imagePrompt", v.imagePrompt);
    if (v.type === "video") {
      need("visual.videoPrompt", v.videoPrompt);
      if (!v.storyboard) problems.push({ field: "visual.storyboard", message: "required for video" });
      else if (v.storyboard.beats) {
        problems.push(
          ...validateSocialVideoBeatSheet(v.storyboard.beats, v.aspectRatio).map((p) => ({
            field: `visual.storyboard.beats.${p.field}`,
            message: p.message
          }))
        );
      }
    }
  }
  const tags = Array.isArray(draft.hashtags) ? draft.hashtags : [];
  const range = opts.channel ? socialHashtagLimits(opts.channel) : { min: SOCIAL_HASHTAGS_MIN, max: SOCIAL_HASHTAGS_MAX };
  if (tags.length < range.min || tags.length > range.max) {
    problems.push({ field: "hashtags", message: `need ${range.min} to ${range.max}` });
  }
  if (tags.some((t) => !/^#[\p{L}\p{N}_]+$/u.test(t))) {
    problems.push({ field: "hashtags", message: "each must be # plus letters or numbers, no spaces" });
  }
  const text3 = [draft.hook, draft.body, draft.cta, v == null ? void 0 : v.overlayText].filter(Boolean).join("\n");
  if (DASH.test(text3)) problems.push({ field: "copy", message: "no em or en dashes" });
  return problems;
}
function validateSocialVideoBeatSheet(beats, aspectRatio = "9:16") {
  var _a, _b, _c, _d;
  const problems = [];
  const scenes = Array.isArray(beats == null ? void 0 : beats.scenes) ? beats.scenes : [];
  if (!scenes.length) {
    problems.push({ field: "scenes", message: "required" });
    return problems;
  }
  const isShorts = aspectRatio === "9:16";
  if (isShorts) {
    if (scenes.length < SOCIAL_VIDEO_SHORTS_SCENE_MIN || scenes.length > SOCIAL_VIDEO_SHORTS_SCENE_MAX) {
      problems.push({
        field: "scenes",
        message: `need ${SOCIAL_VIDEO_SHORTS_SCENE_MIN} to ${SOCIAL_VIDEO_SHORTS_SCENE_MAX} scenes for Shorts`
      });
    }
  }
  let portalRun = 0;
  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    const prefix = `scenes[${i}]`;
    if (!SOCIAL_VIDEO_SCENE_SOURCES.includes(scene.source)) {
      problems.push({ field: `${prefix}.source`, message: "unknown source" });
    }
    if (!SOCIAL_VIDEO_CAMERA_MOTIONS.includes(scene.cameraMotion)) {
      problems.push({ field: `${prefix}.cameraMotion`, message: "unknown camera motion" });
    }
    if (!SOCIAL_VIDEO_TRANSITIONS.includes(scene.transitionIn)) {
      problems.push({ field: `${prefix}.transitionIn`, message: "unknown transition" });
    }
    if (!Number.isFinite(scene.duration) || scene.duration <= 0) {
      problems.push({ field: `${prefix}.duration`, message: "must be a positive number" });
    } else if (isShorts) {
      if (scene.duration < SOCIAL_VIDEO_SHORTS_DURATION_MIN || scene.duration > SOCIAL_VIDEO_SHORTS_DURATION_MAX) {
        problems.push({
          field: `${prefix}.duration`,
          message: `Shorts scenes must be ${SOCIAL_VIDEO_SHORTS_DURATION_MIN} to ${SOCIAL_VIDEO_SHORTS_DURATION_MAX}s`
        });
      }
    }
    if (scene.source === "portal_clip" && !((_a = scene.portalRoute) == null ? void 0 : _a.trim()) && !((_b = scene.assetId) == null ? void 0 : _b.trim())) {
      problems.push({ field: `${prefix}`, message: "portal_clip needs portalRoute or assetId" });
    }
    if (scene.source !== "portal_clip" && !((_c = scene.assetId) == null ? void 0 : _c.trim()) && !((_d = scene.portalRoute) == null ? void 0 : _d.trim())) {
    }
    if (i > 0 && scenes[i - 1].source === scene.source) {
      problems.push({
        field: `${prefix}.source`,
        message: "never place two assets of the same source back-to-back"
      });
    }
    if (scene.source === "portal_clip") {
      portalRun += scene.duration;
      if (portalRun > SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS + 1e-6) {
        problems.push({
          field: `${prefix}.duration`,
          message: `portal_clip run exceeds ${SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS}s without B-roll`
        });
      }
    } else {
      portalRun = 0;
    }
  }
  return problems;
}
function composeSocialPostText(draft) {
  return [draft.hook, draft.body, draft.cta, draft.hashtags.join(" ")].map((part) => part.trim()).filter(Boolean).join("\n\n");
}
var BLOG_PILLARS = [
  {
    id: "strategic-leadership",
    name: "Strategic Leadership & Stack Audits",
    audience: "Board chairs, treasurers, tool consolidation",
    focus: "Tech audits, financial continuity, Square merchant setups, eliminating tool sprawl.",
    keywords: ["PTO tech stack audit", "booster club treasurer handoff", "school non-profit merchant setup"]
  },
  {
    id: "parent-experience",
    name: "Parent Experience & Conversion",
    audience: "Enrolled families, volunteer chairs",
    focus: "Reducing app fatigue, mobile checkout optimization, family portals, shift signup conversion.",
    keywords: ["school parent app fatigue", "PTO mobile volunteer signup", "family portal user experience"]
  },
  {
    id: "regional-authority",
    name: "Regional & District Authority",
    audience: "Hyper-local PTOs and regional groups",
    focus: "District-specific compliance, regional community standards, localized multi-school coordination.",
    keywords: ["Fairfax County PTO technology guidelines", "regional booster club management"]
  },
  {
    id: "tactical-how-to",
    name: "Tactical How-To & Action Checklists",
    audience: "Incoming committee chairs",
    focus: "Step-by-step administrative guides, June officer handoff workflows, roster migration.",
    keywords: ["fall PTO dues checklist", "June PTO officer handoff guide", "migrating spreadsheets to portal"]
  }
];
function isBlogPillarId(value) {
  return typeof value === "string" && BLOG_PILLARS.some((pillar) => pillar.id === value);
}
function productRequiresBlogPillar(product) {
  return product === "pavilion";
}
function blogPillarsForProduct(product) {
  return productRequiresBlogPillar(product) ? BLOG_PILLARS : [];
}
var BLOG_TITLE_MAX = 60;
var BLOG_TITLE_BENEFIT_PATTERN = /\b(how|guide to|checklist|playbook|step by step|turn|turns|turning|simplify|simplifies|simplifying|streamline|streamlines|build|builds|building|grow|grows|growing|boost|boosts|fix|fixes|fixing|run|runs|running|manage|manages|managing|migrat\w+|move|moves|moving|switch|switches|get|gets|getting|start|starts|starting|stop|stops|cut|cuts|fill|fills|filling|win|wins|save|saves|saving|plan|plans|planning|launch|set up|setup|organize|organizes|recruit|recruits|keep|keeps|keeping|make|makes|making|create|creates|ditch|replace|replaces|bring|brings|sell|sells|book|books|booking|raise|raises|collect|collects|track|tracks|end|ends|eliminate|eliminates|eliminating|reduce|reduces|reducing|avoid|avoids|avoiding|without)\b/i;
function blogTitlePromisesBenefit(title) {
  return BLOG_TITLE_BENEFIT_PATTERN.test(title.trim());
}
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
var SENTENCE_BREAK_RE = /[.!?]\s+\S/;
var ABBREVIATION_RE = /\b(?:vs|etc|inc|ltd|co|no|st|mr|mrs|dr|e\.g|i\.e)\.(?=\s)/gi;
var TITLE_MINOR_WORDS = /* @__PURE__ */ new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "but",
  "nor",
  "for",
  "of",
  "in",
  "on",
  "at",
  "to",
  "by",
  "with",
  "from",
  "as",
  "vs",
  "via",
  "per",
  "is",
  "are",
  "your",
  "you",
  "my",
  "our",
  "it",
  "its"
]);
var BLOG_TARGET_QUERY_MAX_WORDS = 12;
function withoutAbbreviations(text3) {
  return text3.replace(ABBREVIATION_RE, (m) => m.replace(".", ""));
}
function blogTargetPhraseBriefProblem(phrase) {
  const text3 = phrase.replace(/\s+/g, " ").trim();
  if (!text3) return null;
  if (/[.]$/.test(text3)) return "the phrase ends with a period, so it is a sentence from a brief, not a search query";
  if (SENTENCE_BREAK_RE.test(withoutAbbreviations(text3))) return "the phrase has a sentence break, so it is a brief, not a search query";
  if (BRIEF_LEAD_RE.test(text3)) {
    return `the phrase starts with "${text3.split(" ")[0]}", a content idea or pain point from a brief, not a search query`;
  }
  if (text3.split(" ").length > BLOG_TARGET_QUERY_MAX_WORDS) {
    return `the phrase is over ${BLOG_TARGET_QUERY_MAX_WORDS} words, so it is a sentence, not a search query`;
  }
  return null;
}
function tidyBlogTitle(title) {
  return title.replace(/\s+/g, " ").trim().replace(/[.\s]+$/g, "");
}
function wordsOf(title) {
  return title.split(/\s+/).filter(Boolean);
}
function inconsistentTitleCase(title) {
  const words = wordsOf(title).slice(1);
  const kind = (raw) => {
    const w = raw.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
    if (w.length < 2 || TITLE_MINOR_WORDS.has(w.toLowerCase())) return "skip";
    if (w === w.toUpperCase()) return "skip";
    if (/^[A-Z]/.test(w)) return "cap";
    return /^[a-z]/.test(w) ? "low" : "skip";
  };
  const kinds = words.map(kind).filter((k) => k !== "skip");
  const firstCap = kinds.indexOf("cap");
  const lastCap = kinds.lastIndexOf("cap");
  if (firstCap === -1 || kinds.filter((k) => k === "cap").length < 3) return false;
  return kinds.slice(firstCap, lastCap + 1).includes("low");
}
function blogTitleReadsProblems(title) {
  const text3 = title.replace(/\s+/g, " ").trim();
  if (!text3) return [];
  const problems = [];
  const first = wordsOf(text3);
  if (BENEFIT_VERB_RE.test(text3) && first.length > 1) {
    const next = first[1].replace(/^[^A-Za-z]+/, "");
    if (/^[a-z]/.test(next) || BRIEF_LEAD_RE.test(next)) {
      problems.push(`"${first[0]} ${first[1]}" glues a verb onto a fragment (${/^[a-z]/.test(next) ? "a lowercase phrase" : "an imperative or pain point from a brief"})`);
    }
  }
  if (/\.$/.test(text3)) problems.push("the title ends with a period");
  if (SENTENCE_BREAK_RE.test(withoutAbbreviations(text3))) problems.push("the title has a sentence break in the middle");
  if (inconsistentTitleCase(text3)) problems.push("the title mixes Title Case and lowercase words");
  return problems;
}
var BLOG_TARGET_QUERY_MAX = BLOG_TITLE_MAX;
function fitBlogTargetQuery(phrase, maxLen = BLOG_TARGET_QUERY_MAX) {
  const clean = phrase.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const clipped = clean.slice(0, maxLen + 1);
  const at = clipped.lastIndexOf(" ");
  const shortened = (at > 12 ? clipped.slice(0, at) : clean.slice(0, maxLen)).trim();
  return shortened.replace(/[,:;.-]+$/g, "").trim() || clean.slice(0, maxLen).trim();
}
var BLOG_SEO_DESCRIPTION_MIN = 120;
var BLOG_SEO_DESCRIPTION_MAX = 155;
var BLOG_ANSWER_MAX_WORDS = 150;
var BLOG_SECTIONS_MIN = 5;
var BLOG_SECTIONS_MAX = 8;
var BLOG_CONCLUSION_HEADING = "Conclusion and next steps";
var BLOG_FAQ_MIN = 4;
var BLOG_FAQ_MAX = 5;
var BLOG_WORDS_MIN = 1200;
var BLOG_WORDS_MAX = 2500;
var BLOG_INTERNAL_LINKS_MIN = 3;
var BLOG_INTERNAL_LINKS_SHORT_MAX = 5;
var BLOG_INTERNAL_LINKS_LONG_MAX = 8;
var BLOG_INTERNAL_LINKS_MAX = 10;
var BLOG_INTERNAL_LINKS_LONG_WORDS = 1e3;
var BLOG_INTERNAL_LINKS_EXTRA_LONG_WORDS = 2e3;
function blogInternalLinksMax(wordCount) {
  if (wordCount > BLOG_INTERNAL_LINKS_EXTRA_LONG_WORDS) return BLOG_INTERNAL_LINKS_MAX;
  if (wordCount > BLOG_INTERNAL_LINKS_LONG_WORDS) return BLOG_INTERNAL_LINKS_LONG_MAX;
  return BLOG_INTERNAL_LINKS_SHORT_MAX;
}
var BLOG_EXTERNAL_LINKS_MIN = 2;
var BLOG_EXTERNAL_LINKS_MAX = 3;
var DASH2 = /[\u2013\u2014]/;
function countWords(text3) {
  return text3.trim() ? text3.trim().split(/\s+/).length : 0;
}
function blogLinkHosts(ctx) {
  const hosts = /* @__PURE__ */ new Set();
  for (const host of (ctx == null ? void 0 : ctx.siteHosts) || []) hosts.add(host.replace(/^www\./, "").toLowerCase());
  for (const url of (ctx == null ? void 0 : ctx.offerUrls) || []) {
    try {
      hosts.add(new URL(url).hostname.replace(/^www\./, "").toLowerCase());
    } catch (e) {
    }
  }
  return hosts;
}
function blogLinkPath(href, hosts) {
  if (href.startsWith("/")) return href.split(/[?#]/)[0];
  try {
    const url = new URL(href);
    if (!hosts.has(url.hostname.replace(/^www\./, "").toLowerCase())) return null;
    return url.pathname;
  } catch (e) {
    return null;
  }
}
function normalizeBlogPath(path) {
  if (!path) return path;
  const trimmed = path.split(/[?#]/)[0];
  if (trimmed.length > 1 && /\/+$/.test(trimmed)) return trimmed.replace(/\/+$/, "") || "/";
  return trimmed;
}
function blogOfferPaths(ctx) {
  const paths = [];
  for (const url of (ctx == null ? void 0 : ctx.offerUrls) || []) {
    if (url.startsWith("/")) paths.push(normalizeBlogPath(url));
    else {
      try {
        paths.push(normalizeBlogPath(new URL(url).pathname));
      } catch (e) {
      }
    }
  }
  return paths.filter(Boolean);
}
function pathMatchesOffer(path, offer) {
  const p = normalizeBlogPath(path);
  const o = normalizeBlogPath(offer);
  if (o === "/") return p === "/";
  return p === o || p.startsWith(`${o}/`);
}
function isBlogInternalTarget(href, ctx) {
  const path = blogLinkPath(href, blogLinkHosts(ctx));
  if (!path) return false;
  const normalized = normalizeBlogPath(path);
  if (normalized === "/blog" || normalized.startsWith("/blog/")) return true;
  const offers = blogOfferPaths(ctx);
  if (offers.length) return offers.some((offer) => pathMatchesOffer(normalized, offer));
  return pathMatchesOffer(normalized, "/pricing") || pathMatchesOffer(normalized, "/product") || pathMatchesOffer(normalized, "/solutions/pto-pta");
}
function validateBlogPostDraft(draft, ctx) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const problems = [];
  const need = (field, value) => {
    if (typeof value !== "string" || !value.trim()) problems.push({ field, message: "required" });
  };
  need("title", draft.title);
  need("seoDescription", draft.seoDescription);
  need("excerpt", draft.excerpt);
  need("category", draft.category);
  need("targetQuery", draft.targetQuery);
  need("answer", draft.answer);
  need("cta.text", (_a = draft.cta) == null ? void 0 : _a.text);
  need("cta.url", (_b = draft.cta) == null ? void 0 : _b.url);
  if (draft.title && draft.title.trim().length > BLOG_TITLE_MAX) {
    problems.push({ field: "title", message: `over ${BLOG_TITLE_MAX} characters` });
  }
  if (draft.title && /^(why choose|best |top \d+|is )\b/i.test(draft.title.trim())) {
    problems.push({ field: "title", message: "do not start with Why choose, Best, Top, or Is" });
  }
  if (draft.title && /\balternative\b/i.test(draft.title)) {
    problems.push({ field: "title", message: "state the benefit; do not use a formulaic Alternative title" });
  }
  if (draft.title && ((_c = draft.targetQuery) == null ? void 0 : _c.trim()) && !draft.title.toLowerCase().includes(draft.targetQuery.trim().toLowerCase())) {
    problems.push({ field: "title", message: "title must contain the primary search phrase" });
  }
  if (draft.title && !blogTitlePromisesBenefit(draft.title)) {
    problems.push({
      field: "title",
      message: "title must promise a clear, action-oriented benefit (lead with the outcome or a verb like Simplify, Build, or Migrate)"
    });
  }
  for (const why of blogTitleReadsProblems(draft.title || "")) {
    problems.push({ field: "title", message: `title must read as natural English: ${why}` });
  }
  if (draft.pillar !== void 0 && !isBlogPillarId(draft.pillar)) {
    problems.push({ field: "pillar", message: "assign exactly one content pillar" });
  }
  const desc = ((_d = draft.seoDescription) == null ? void 0 : _d.trim()) || "";
  if (desc && (desc.length < BLOG_SEO_DESCRIPTION_MIN || desc.length > BLOG_SEO_DESCRIPTION_MAX)) {
    problems.push({
      field: "seoDescription",
      message: `${BLOG_SEO_DESCRIPTION_MIN} to ${BLOG_SEO_DESCRIPTION_MAX} characters`
    });
  }
  if (draft.answer && countWords(draft.answer) > BLOG_ANSWER_MAX_WORDS) {
    problems.push({ field: "answer", message: `answer the query in ${BLOG_ANSWER_MAX_WORDS} words or fewer` });
  }
  if (draft.answer && /^#(?!#)[ \t]+\S/.test(draft.answer.trimStart())) {
    problems.push({ field: "body", message: "body must not start with an H1 heading; the title is the H1" });
  }
  const sections = Array.isArray(draft.sections) ? draft.sections : [];
  if (sections.length < BLOG_SECTIONS_MIN || sections.length > BLOG_SECTIONS_MAX) {
    problems.push({ field: "sections", message: `need ${BLOG_SECTIONS_MIN} to ${BLOG_SECTIONS_MAX}` });
  }
  sections.forEach((s, i) => {
    need(`sections[${i}].heading`, s == null ? void 0 : s.heading);
    need(`sections[${i}].body`, s == null ? void 0 : s.body);
  });
  if (sections.some((s) => {
    var _a2;
    return (_a2 = s == null ? void 0 : s.heading) == null ? void 0 : _a2.trim().endsWith("?");
  })) {
    problems.push({ field: "sections", message: "headings state the solution; do not phrase them as questions" });
  }
  const bodies = sections.map((s) => (s == null ? void 0 : s.body) || "").join("\n");
  const conclusion = ((_f = (_e = sections[sections.length - 1]) == null ? void 0 : _e.heading) == null ? void 0 : _f.trim()) || "";
  if (sections.length >= BLOG_SECTIONS_MIN && !/^\s*>\s+\S/m.test(bodies)) {
    problems.push({ field: "sections", message: "one section needs a blockquote" });
  }
  if (sections.length >= BLOG_SECTIONS_MIN && conclusion.toLowerCase() !== BLOG_CONCLUSION_HEADING.toLowerCase()) {
    problems.push({ field: "sections", message: `last heading is ${BLOG_CONCLUSION_HEADING}` });
  }
  const faq = Array.isArray(draft.faq) ? draft.faq : [];
  if (faq.length < BLOG_FAQ_MIN || faq.length > BLOG_FAQ_MAX) {
    problems.push({ field: "faq", message: `need ${BLOG_FAQ_MIN} to ${BLOG_FAQ_MAX}` });
  }
  faq.forEach((f, i) => {
    need(`faq[${i}].question`, f == null ? void 0 : f.question);
    need(`faq[${i}].answer`, f == null ? void 0 : f.answer);
  });
  if (((_g = draft.cta) == null ? void 0 : _g.text) && WEAK_CTA_PATTERNS.some((p) => p.test(draft.cta.text))) {
    problems.push({ field: "cta.text", message: "weak call to action; ask for one specific action" });
  }
  if (((_h = draft.cta) == null ? void 0 : _h.url) && !/^https:\/\//.test(draft.cta.url.trim())) {
    problems.push({ field: "cta.url", message: "must be an https URL" });
  }
  const body = blogBodyText(draft);
  const words = countWords(body);
  if (words < BLOG_WORDS_MIN || words > BLOG_WORDS_MAX) {
    problems.push({ field: "body", message: `${BLOG_WORDS_MIN} to ${BLOG_WORDS_MAX} words (has ${words})` });
  }
  if ((_i = draft.targetQuery) == null ? void 0 : _i.trim()) {
    const phrase = draft.targetQuery.trim().toLowerCase();
    if (!draft.answer.toLowerCase().includes(phrase)) {
      problems.push({ field: "answer", message: "use the primary search phrase in the introduction" });
    }
    if (!(draft.seoDescription || "").toLowerCase().includes(phrase)) {
      problems.push({ field: "seoDescription", message: "use the primary search phrase in the search snippet" });
    }
  }
  const all = [draft.title, draft.seoDescription, draft.excerpt, body, (_j = draft.cta) == null ? void 0 : _j.text].filter(Boolean).join("\n");
  if (DASH2.test(all)) problems.push({ field: "copy", message: "no em or en dashes" });
  const linked = [...sections, ...faq].map((part) => ("body" in part ? part.body : part.answer) || "").join("\n");
  const hrefs = [...linked.replace(/!\[[^\]]*\]\([^)\s]+\)/g, "").matchAll(/\]\(([^)\s]+)\)/g)].map((match) => match[1]);
  const ctaUrl = ((_l = (_k = draft.cta) == null ? void 0 : _k.url) == null ? void 0 : _l.trim()) || "";
  const ownHosts = blogLinkHosts(ctx);
  const ctaPath = ctaUrl ? normalizeBlogPath(blogLinkPath(ctaUrl, ownHosts) || "") : null;
  const internal = hrefs.filter((href) => {
    if (href === ctaUrl) return false;
    const path = blogLinkPath(href, ownHosts);
    if (ctaPath && path && normalizeBlogPath(path) === ctaPath) return false;
    return isBlogInternalTarget(href, ctx);
  });
  const external = hrefs.filter((href) => {
    if (!href.startsWith("https://") || href === ctaUrl) return false;
    try {
      return !ownHosts.has(new URL(href).hostname.replace(/^www\./, "").toLowerCase());
    } catch (e) {
      return false;
    }
  });
  const internalMax = blogInternalLinksMax(words);
  if (internal.length < BLOG_INTERNAL_LINKS_MIN || internal.length > internalMax) {
    problems.push({
      field: "links",
      message: `link ${BLOG_INTERNAL_LINKS_MIN} to ${internalMax} pages on this site (offer pages or other posts) for a ${words}-word post (has ${internal.length})`
    });
  }
  if (external.length < BLOG_EXTERNAL_LINKS_MIN || external.length > BLOG_EXTERNAL_LINKS_MAX) {
    problems.push({
      field: "links",
      message: `cite ${BLOG_EXTERNAL_LINKS_MIN} to ${BLOG_EXTERNAL_LINKS_MAX} outside sources (has ${external.length})`
    });
  }
  return problems;
}
function blogBodyText(draft) {
  return [
    draft.answer,
    ...(draft.sections || []).flatMap((s) => [s == null ? void 0 : s.heading, s == null ? void 0 : s.body]),
    ...(draft.faq || []).flatMap((f) => [f == null ? void 0 : f.question, f == null ? void 0 : f.answer])
  ].filter((part) => typeof part === "string" && Boolean(part.trim())).join("\n");
}
function stripLeadingBlogH1(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const first = lines.findIndex((line) => line.trim());
  if (first === -1 || !/^#(?!#)[ \t]+\S/.test(lines[first].trim())) return markdown;
  lines.splice(first, 1);
  return lines.join("\n").replace(/^\n+/, "");
}
function composeBlogMarkdown(draft) {
  const parts = [stripLeadingBlogH1(draft.answer.trim())];
  for (const s of draft.sections) parts.push(`## ${s.heading.trim()}`, s.body.trim());
  if (draft.faq.length) {
    parts.push("## Frequently asked questions");
    for (const f of draft.faq) parts.push(`### ${f.question.trim()}`, f.answer.trim());
  }
  parts.push(`**[${draft.cta.text.trim()}](${draft.cta.url.trim()})**`);
  return parts.join("\n\n");
}
var escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var inlineHtml = (s) => escapeHtml(s.trim()).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
function blockHtml(body) {
  const out = [];
  for (const chunk of body.trim().split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    let para = [];
    let items = [];
    const flush = () => {
      if (para.length) out.push(`<p>${para.map(inlineHtml).join(" ")}</p>`);
      if (items.length) out.push(`<ul>${items.map((i) => `<li>${inlineHtml(i)}</li>`).join("")}</ul>`);
      para = [];
      items = [];
    };
    for (const line of lines) {
      const bullet = /^[-*]\s+(.*)$/.exec(line);
      if (bullet) {
        if (para.length) flush();
        items.push(bullet[1]);
      } else {
        if (items.length) flush();
        para.push(line);
      }
    }
    flush();
  }
  return out.join("\n");
}
function composeBlogHtml(draft) {
  const parts = [`<p>${inlineHtml(stripLeadingBlogH1(draft.answer))}</p>`];
  for (const s of draft.sections) parts.push(`<h2>${inlineHtml(s.heading)}</h2>`, blockHtml(s.body));
  if (draft.faq.length) {
    parts.push("<h2>Frequently asked questions</h2>");
    for (const f of draft.faq) parts.push(`<h3>${inlineHtml(f.question)}</h3>`, blockHtml(f.answer));
  }
  parts.push(`<p><strong><a href="${escapeHtml(draft.cta.url.trim())}">${inlineHtml(draft.cta.text)}</a></strong></p>`);
  return parts.join("\n");
}
function blogReadingMinutes(draft) {
  return Math.max(2, Math.round(countWords(blogBodyText(draft)) / 220));
}
function blogFaqJsonLd(faq) {
  const items = faq.filter((f) => {
    var _a, _b;
    return ((_a = f.question) == null ? void 0 : _a.trim()) && ((_b = f.answer) == null ? void 0 : _b.trim());
  });
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: f.answer.trim() }
    }))
  };
}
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
function findClientOrg(workspaceId, clients) {
  var _a, _b;
  const id = cleanId(String(workspaceId || ""));
  if (!id) return null;
  const list = resolveClientOrgs(clients);
  for (const p of list) {
    if (p.id === id || ((_a = p.aliases) == null ? void 0 : _a.includes(id))) return p;
  }
  for (const p of list) {
    if ((_b = p.aliasFragments) == null ? void 0 : _b.some((frag) => id.includes(frag))) return p;
  }
  return null;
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
  var _a;
  const brand = MARKETING_BRAND_LABELS[orgId];
  if (brand) return brand;
  return ((_a = resolveClientOrgs(clients).find((p) => p.id === orgId)) == null ? void 0 : _a.label) || orgId;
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
var FULL_MARKETING_SURFACES = /* @__PURE__ */ new Set([
  "social",
  "outbound",
  "ads",
  "seo-blog"
]);
function assertMarketingWriteAllowed(input) {
  if (!input.isCustomerOrg) return { ok: true };
  const product = input.product;
  const entitlement = CUSTOMER_MARKETING_ENTITLEMENTS[product];
  if (entitlement.brandLite === "none") {
    return {
      ok: false,
      error: "AuraFlux customers do not get Brand Lite or site marketing writers. Use the video product modules only."
    };
  }
  if (!customerBrandLiteIncluded(product, Boolean(input.fullMarketingAddOn))) {
    return { ok: false, error: "Brand Lite is not entitled for this customer." };
  }
  if (input.surface === "brand-kit" || input.surface === "blog" || input.surface === "drip") {
    if (input.brandLiteApprovedKit === false) {
      return {
        ok: false,
        error: "Approve a Brand Lite kit for this customer before generating marketing copy."
      };
    }
    return { ok: true };
  }
  if (FULL_MARKETING_SURFACES.has(input.surface) && !input.fullMarketingAddOn) {
    return {
      ok: false,
      error: "Full marketing add-on is required for this customer desk."
    };
  }
  if (input.brandLiteApprovedKit === false) {
    return {
      ok: false,
      error: "Approve a Brand Lite kit for this customer before generating marketing copy."
    };
  }
  return { ok: true };
}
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
var SOCIAL_CADENCE_CONTRACT_VERSION = "social-cadence.v1";
var SOCIAL_CADENCE_SHORT_PACK = "pack:shorts";
function isShortPackRef(channels) {
  return channels === SOCIAL_CADENCE_SHORT_PACK;
}
var VIDEO_ONLY_CHANNELS = ["youtube", "tiktok"];
function imagePostAllowedOnChannel(channel2) {
  return !VIDEO_ONLY_CHANNELS.includes(String(channel2).trim().toLowerCase());
}
var DEFAULT_SHORT_PACK_WEEKDAYS = [1, 3, 5];
var DEFAULT_SHORT_PACKS_PER_WEEK = 3;
var DEFAULT_FEED_WEEKDAYS = [1, 3, 5];
var DEFAULT_FEED_PER_WEEK = 3;
var DEFAULT_GBP_WEEKDAYS = [2, 4];
var DEFAULT_GBP_PER_WEEK = 2;
var DEFAULT_LONG_FORM_WEEKDAYS = [5];
var DEFAULT_LONG_FORM_PER_WEEK = 1;
var DEFAULT_CADENCE_SLOT_HOUR = 9;
var DEFAULT_CADENCE_SLOT_MINUTE = 30;
var DEFAULT_LONG_FORM_HOUR = 11;
var DEFAULT_LONG_FORM_MINUTE = 0;
var DEFAULT_CADENCE_WINDOW_WEEKS = 4;
var LONG_VIDEOS_PER_MONTH = 3;
var SHORTS_PER_MONTH = 12;
var SHORT_DAYS = [1, 3, 5];
var IMAGE_DAYS = [2, 4, 6];
var LONG_VIDEO_DAYS = [4];
var GBP_SHORT_DAYS = [1];
var GBP_IMAGE_DAYS = [4];
var CHANNEL_CADENCE_V2 = {
  youtube: [
    { kind: "short", perWeek: 3, weekdays: SHORT_DAYS },
    { kind: "video", perWeek: 1, weekdays: LONG_VIDEO_DAYS, perMonth: LONG_VIDEOS_PER_MONTH }
  ],
  tiktok: [{ kind: "short", perWeek: 3, weekdays: SHORT_DAYS }],
  facebook: [
    { kind: "feed", perWeek: 3, weekdays: IMAGE_DAYS },
    { kind: "short", perWeek: 3, weekdays: SHORT_DAYS }
  ],
  instagram: [
    { kind: "feed", perWeek: 3, weekdays: IMAGE_DAYS },
    { kind: "short", perWeek: 3, weekdays: SHORT_DAYS }
  ],
  linkedin: [
    { kind: "feed", perWeek: 3, weekdays: IMAGE_DAYS },
    { kind: "short", perWeek: 3, weekdays: SHORT_DAYS }
  ],
  google_business: [
    { kind: "short", perWeek: 1, weekdays: GBP_SHORT_DAYS },
    { kind: "feed", perWeek: 1, weekdays: GBP_IMAGE_DAYS }
  ]
};
var CLIENT_IMAGE_DAYS = [2, 4, 6];
var CLIENT_GBP_DAYS = [2, 4];
var CHANNEL_CADENCE_CLIENT = {
  facebook: [{ kind: "feed", perWeek: 3, weekdays: CLIENT_IMAGE_DAYS }],
  instagram: [{ kind: "feed", perWeek: 3, weekdays: CLIENT_IMAGE_DAYS }],
  linkedin: [{ kind: "feed", perWeek: 3, weekdays: CLIENT_IMAGE_DAYS }],
  google_business: [{ kind: "feed", perWeek: 2, weekdays: CLIENT_GBP_DAYS }]
};
var SHORT_CARRIAGE = {
  youtube: "home",
  tiktok: "home",
  instagram: "home",
  facebook: "video",
  linkedin: "video",
  google_business: "cover"
};
var CADENCE_MONTH_WEEKS = 4;
function monthlyLaneTarget(lane) {
  var _a;
  if (lane.perMonth) return lane.perMonth;
  return Math.round(lane.perWeek * CADENCE_MONTH_WEEKS / Math.max(1, (_a = lane.everyWeeks) != null ? _a : 1));
}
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
var BUFFER_LABEL = "Buffer";
var NATIVE_AUTO_LABEL = "Native auto-publish";
var CHANNEL_OFF_LABEL = "Off";
var PAVILION_GBP_OFF_LABEL = "Off (awaiting Google verification)";
var NOT_MANAGED_LABEL = "Not managed";
function staffSurfaceOrg(workspaceId, clients) {
  const id = String(workspaceId || "").replace(/^www\./i, "").trim().toLowerCase();
  const client = findClientOrg(id, clients);
  if (client) return client.id;
  if (id === "auraflux" || id === "af") return "auraflux";
  if (id === "rcg" || id === "robertcgregory") return "rcg";
  if (id === "businessrocket" || id === "br" || id === "business-rocket") return "businessrocket";
  if (id === "pavilion" || id === "op") return "pavilion";
  return "pavilion";
}
var BUFFER_CUTOVER_DEFAULTS = {
  businessrocket: { tiktok: true, google_business: true },
  pavilion: { tiktok: true },
  auraflux: { tiktok: true, google_business: true },
  // PLAT-577: RCG TikTok goes through Buffer (PLAT-241 default carried over).
  rcg: { tiktok: true }
};
function bufferReady(state) {
  return (state == null ? void 0 : state.cutover) === true && (state == null ? void 0 : state.mapped) === true;
}
var NATIVE_CHANNELS = /* @__PURE__ */ new Set(["facebook", "instagram", "linkedin", "youtube"]);
function surface(mode, label, canConnect = false) {
  return {
    mode,
    label,
    applicable: mode === "buffer" || mode === "native",
    buffer: mode === "buffer",
    native: mode === "native",
    byHand: false,
    canConnect
  };
}
var BRAND_BUFFER_WORKSPACES = /* @__PURE__ */ new Set(["businessrocket", "br", "business-rocket", "pavilion", "op", "auraflux", "af", "rcg", "robertcgregory"]);
function cleanWorkspace(workspaceId) {
  return String(workspaceId || "").replace(/^www\./i, "").trim().toLowerCase();
}
function isKnownBufferWorkspace(workspaceId, client) {
  var _a;
  const id = cleanWorkspace(workspaceId);
  if (client) return Boolean((_a = client.bufferWorkspaces) == null ? void 0 : _a.includes(id));
  return BRAND_BUFFER_WORKSPACES.has(id);
}
function bufferOn(workspaceId, org, client, channel2, buffer) {
  if (buffer && typeof buffer.cutover === "boolean") return bufferReady(buffer);
  if (!isKnownBufferWorkspace(workspaceId, client)) return false;
  const defaults = client ? client.bufferDefaults : BUFFER_CUTOVER_DEFAULTS[org];
  return (defaults == null ? void 0 : defaults[channel2]) === true;
}
function channelSurface(workspaceId, channel2, buffer, clients) {
  const client = findClientOrg(workspaceId, clients);
  const org = staffSurfaceOrg(workspaceId, clients);
  const ch = String(channel2 || "").trim().toLowerCase();
  if (ch === "google_business" || ch === "gbp") {
    if (client == null ? void 0 : client.gbpNotManaged) return surface("not_managed", NOT_MANAGED_LABEL);
    if (!client && org === "pavilion" && isKnownBufferWorkspace(workspaceId, null) && !(buffer && bufferReady(buffer))) {
      return surface("off", PAVILION_GBP_OFF_LABEL);
    }
    return bufferOn(workspaceId, org, client, "google_business", buffer) ? surface("buffer", BUFFER_LABEL) : surface("off", CHANNEL_OFF_LABEL);
  }
  if (ch === "tiktok") {
    return bufferOn(workspaceId, org, client, "tiktok", buffer) ? surface("buffer", BUFFER_LABEL) : surface("off", CHANNEL_OFF_LABEL);
  }
  if (NATIVE_CHANNELS.has(ch)) return surface("native", NATIVE_AUTO_LABEL, true);
  return surface("off", CHANNEL_OFF_LABEL);
}

// src/video/shorts-pace.ts
var SHORT_SCRIPT_WORDS = { min: 70, max: 110 };
var SHORT_TARGET_SECONDS = { min: 30, max: 45 };
var SHORT_MIN_SECONDS = 25;
var SHORT_MAX_WORDS_PER_SECOND = 2.8;
var NATURAL_WORDS_PER_SECOND = 2.5;
var SHORT_MIN_SCENE_SECONDS = 1.5;
var SHORT_MAX_SECONDS = 60;
var SHORT_VOICE_CHARS = { min: 450, max: 650 };
function countScriptWords(text) {
  const t = String(text || "").trim();
  return t ? t.split(/\s+/).filter(Boolean).length : 0;
}
function estimateSpokenSeconds(wordsOrText, wordsPerSecond = NATURAL_WORDS_PER_SECOND) {
  const words = typeof wordsOrText === "number" ? wordsOrText : countScriptWords(wordsOrText);
  if (!Number.isFinite(words) || words <= 0 || wordsPerSecond <= 0) return 0;
  return Math.round(words / wordsPerSecond * 10) / 10;
}
var SHORT_SCRIPT_HOW_TO_PASS = `A Short's voiceover is ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} spoken words (about ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} seconds at the voice's natural speed), with scenes planned to fill that time. Rewrite or lengthen the script, then make the video again.`;
function shortScriptGate(script) {
  const text = String(script || "").trim();
  const words = countScriptWords(text);
  const estimatedSeconds = estimateSpokenSeconds(words);
  const problems = [];
  let needs = null;
  if (!words) {
    problems.push("The Short has no voiceover script.");
    needs = "lengthen";
  } else if (words < SHORT_SCRIPT_WORDS.min) {
    problems.push(
      `The script is ${words} words (about ${estimatedSeconds}s at a natural pace). A Short needs ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words so it runs ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max}s without rushing.`
    );
    needs = "lengthen";
  } else if (words > SHORT_SCRIPT_WORDS.max) {
    problems.push(
      `The script is ${words} words (about ${estimatedSeconds}s). A Short carries at most ${SHORT_SCRIPT_WORDS.max} words; more would have to be rushed or run past ${SHORT_TARGET_SECONDS.max}s.`
    );
    needs = "shorten";
  }
  if (!problems.length && estimatedSeconds < SHORT_MIN_SECONDS) {
    problems.push(`The script runs about ${estimatedSeconds}s; a Short runs ${SHORT_MIN_SECONDS}s or more.`);
    needs = "lengthen";
  }
  return { ok: problems.length === 0, words, chars: text.length, estimatedSeconds, needs, problems, howToPass: SHORT_SCRIPT_HOW_TO_PASS };
}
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
var round = (n, d = 2) => Math.round(n * 10 ** d) / 10 ** d;
function paceOverLimitText(wps, limit = SHORT_MAX_WORDS_PER_SECOND) {
  for (let d = 2; d <= 4; d++) {
    const text = wps.toFixed(d);
    if (Number(text) > limit) return { text, value: Number(text) };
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
  var _a, _b;
  const m = aiMeta || {};
  const obj = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : void 0;
  const post = obj(m.post);
  const candidates = [obj(m.storyboard), obj(post == null ? void 0 : post.storyboard), obj((_a = obj(post == null ? void 0 : post.visual)) == null ? void 0 : _a.storyboard), obj((_b = obj(m.visual)) == null ? void 0 : _b.storyboard)];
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
function shortScriptFits(script, step) {
  var _a;
  const w = countScriptWords(script);
  const min = Math.max(SHORT_SCRIPT_WORDS.min, (_a = step == null ? void 0 : step.minWords) != null ? _a : SHORT_SCRIPT_WORDS.min);
  return w >= Math.min(min, SHORT_SCRIPT_WORDS.max) && w <= SHORT_SCRIPT_WORDS.max;
}

// src/preflight/content-checks.ts
var ALL2 = ["post-text", "image", "video"];
var pass = (reason = "OK") => ({ pass: true, reason });
var skip = (reason) => ({ pass: true, skipped: true, reason });
var na = (reason) => ({ pass: true, notApplicable: true, reason });
var DEFAULT_NO_EMOJI_CHANNELS = ["linkedin", "google_business", "facebook"];
function channelOf(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function readerText(post) {
  const meta = post.aiMeta || {};
  return [post.caption, post.title, typeof meta.overlayText === "string" ? meta.overlayText : ""].filter(Boolean).join("\n");
}
function stripUrls(text) {
  return String(text || "").replace(/https?:\/\/\S+/g, " ");
}
function hashtagsIn(text) {
  return stripUrls(text).match(/[#＃][\p{L}\p{N}_]+/gu) || [];
}
function isHashtagLine(line) {
  const t = line.trim();
  return Boolean(t) && /^([#＃][\p{L}\p{N}_]+[\s,]*)+$/u.test(t);
}
function hashtagDuplicates(text) {
  const seen = /* @__PURE__ */ new Map();
  for (const tag of hashtagsIn(text)) {
    const k = tag.slice(1).toLowerCase();
    seen.set(k, (seen.get(k) || 0) + 1);
  }
  const repeated = [...seen.entries()].filter(([, n]) => n > 1).map(([k]) => `#${k}`);
  let blocks = 0;
  let inBlock = false;
  for (const line of String(text || "").split("\n")) {
    const tagLine = isHashtagLine(line);
    const trailing = !tagLine && /([#＃][\p{L}\p{N}_]+\s*){3,}$/u.test(line.trim());
    if (tagLine || trailing) {
      if (!inBlock) blocks += 1;
      inBlock = tagLine;
    } else if (line.trim()) inBlock = false;
  }
  return { repeated, blocks };
}
function dedupeHashtags(text) {
  const seen = /* @__PURE__ */ new Set();
  const lines = String(text || "").split("\n");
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
    if (!repeated.length && blocks <= 1) return pass();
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
function findBannedWords(text, words) {
  const hay = stripUrls(text);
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
function dropSentencesWith(text, has) {
  return String(text || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).map((s) => isHashtagLine(s) ? s.split(/\s+/).filter((t) => !has(t)).join(" ") : s).filter((s) => !has(s) || isHashtagLine(s)).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}
var bannedWordsCheck = {
  id: "text.banned-words",
  version: 1,
  title: "No banned words",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a;
    const words = (_a = input.brand) == null ? void 0 : _a.bannedWords;
    if (!(words == null ? void 0 : words.length)) return pass("No banned words for this brand.");
    const hits = findBannedWords(readerText(input.post), words);
    if (!hits.length) return pass();
    return {
      pass: false,
      measured: hits.map((h) => h.term).join(", "),
      limit: "none",
      reason: `Banned word${hits.length > 1 ? "s" : ""} in the post: ${hits.map((h) => `"${h.term}" ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "None of the brand's banned words (from its kit) appear in the caption, title, hashtags or on-image text.",
  manualFix: "Rewrite the sentence without the word (say what the feature does instead), and remove any hashtag that contains it.",
  ladder: [
    { label: "Rewrite the copy avoiding the banned words", directives: [{ kind: "text", set: { rewrite: "avoid-banned-words" } }], blocker: "missing-generator-option" },
    { label: "Drop every sentence and hashtag that uses a banned word", directives: [{ kind: "text", set: { dropBannedWordSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var EMOJI_RE = new RegExp("(?:\\p{Extended_Pictographic}|\\p{Regional_Indicator})(?:\uFE0F|\u200D(?:\\p{Extended_Pictographic})|[\\u{1F3FB}-\\u{1F3FF}])*", "gu");
function findEmoji(text) {
  return (String(text || "").match(EMOJI_RE) || []).filter((e) => !/^[©®™]$/.test(e));
}
function stripEmoji(text) {
  return String(text || "").replace(EMOJI_RE, (e) => /^[©®™]$/.test(e) ? e : "").replace(/️/g, "").replace(/[ \t]{2,}/g, " ").replace(/[ \t]+([.!?,])/g, "$1").replace(/[ \t]+\n/g, "\n").trim();
}
function noEmojiChannelsOf(input) {
  var _a, _b;
  return (_b = (_a = input.brand) == null ? void 0 : _a.noEmojiChannels) != null ? _b : DEFAULT_NO_EMOJI_CHANNELS;
}
var emojiPolicyCheck = {
  id: "text.emoji-policy",
  version: 1,
  title: "Emoji policy for the channel",
  appliesTo: { kinds: ALL2 },
  run(input) {
    const ch = channelOf(input.post);
    const banned = noEmojiChannelsOf(input).map((c) => socialChannelOf(c) || c.toLowerCase());
    if (!banned.includes(ch)) return pass(`Emoji are allowed on ${ch}.`);
    const found = findEmoji(readerText(input.post));
    if (!found.length) return pass();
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
function findComingSoonClaims(text, claims) {
  const hay = stripUrls(text);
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
    var _a;
    const claims = (_a = input.brand) == null ? void 0 : _a.comingSoonClaims;
    if (!(claims == null ? void 0 : claims.length)) return pass("Nothing is coming soon for this brand.");
    const hits = findComingSoonClaims(readerText(input.post), claims);
    if (!hits.length) return pass();
    return {
      pass: false,
      measured: hits.map((h) => h.feature).join(", "),
      limit: "only live features",
      reason: `The copy promotes ${hits.map((h) => `${h.feature} ("${h.excerpt}")`).join("; ")}, which the product facts list as coming soon.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "The copy only promises what the product does today. Features the product facts list as coming soon are not promoted.",
  manualFix: "Remove the sentence that promises the coming-soon feature, or name only the channels the product facts list as live.",
  ladder: [
    { label: "Rewrite the copy to name only live features", directives: [{ kind: "text", set: { rewrite: "live-features-only" } }], blocker: "missing-generator-option" },
    { label: "Drop every sentence that promotes a coming-soon feature", directives: [{ kind: "text", set: { dropComingSoonSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function imageOf(post) {
  var _a;
  return String(((_a = post.imageUrls) == null ? void 0 : _a[0]) || "").trim();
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
  var _a;
  const v = (_a = input.facts) == null ? void 0 : _a.imageVision;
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
    var _a, _b;
    if (!isImagePost(input.post)) return pass("Not an image post.");
    const ui = (_a = input.brand) == null ? void 0 : _a.currentUi;
    const retired = retiredUiMatch(input.post, ui);
    if (retired) return { pass: false, measured: "retired screen", limit: `current UI${(ui == null ? void 0 : ui.version) ? ` ${ui.version}` : ""}`, reason: `Outdated app screenshot: ${retired}.`, blocker: "missing-asset" };
    if (input.stage === "draft") return na("Images are checked at Approve.");
    const v = visionFor(input);
    if (!v) {
      if (((_b = input.brand) == null ? void 0 : _b.requireImageVision) && ui) {
        return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be checked against the current UI (the vision check did not run).", blocker: "unknown" };
      }
      return ui ? skip("Image not checked against the UI.") : na("No current-UI facts for this brand.");
    }
    if (!v.outdatedUi) return pass();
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
    var _a;
    if (!isImagePost(input.post)) return pass("Not an image post.");
    if (input.stage === "draft") return na("Images are checked at Approve.");
    const v = visionFor(input);
    if (!v) {
      if ((_a = input.brand) == null ? void 0 : _a.requireImageVision) {
        return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be compared with the caption (the vision check did not run).", blocker: "unknown" };
      }
      return skip("Image not compared with the caption.");
    }
    if (v.matchesCaption) return pass();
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
var notApplicable = (reason) => ({ pass: true, notApplicable: true, reason });
function writerHookOf(post) {
  const meta = post.aiMeta || {};
  const p = meta.post && typeof meta.post === "object" ? meta.post : null;
  return typeof (p == null ? void 0 : p.hook) === "string" ? p.hook.replace(/\s+/g, " ").trim() : "";
}
function proseLines(text) {
  return String(text || "").split("\n").map((l) => l.trim()).filter((l) => l && !isHashtagLine(l) && !/^https?:\/\/\S+$/.test(l));
}
function copySentences(text) {
  return String(text || "").split("\n").flatMap((line) => line.split(/\s*[•·▪●]\s*/)).flatMap((part) => part.split(new RegExp("(?<=[.!?\u2026])\\s+"))).map((x) => x.trim()).filter((x) => x && !isHashtagLine(x) && !/^https?:\/\/\S+$/.test(x));
}
function captionOpeningLine(post) {
  return proseLines(post.caption)[0] || "";
}
function openingSentence(post) {
  return copySentences(captionOpeningLine(post))[0] || "";
}
var cannedHookCheck = {
  id: "text.canned-hook",
  version: 1,
  title: "No canned opening line",
  appliesTo: { kinds: ALL2 },
  run(input) {
    const line = captionOpeningLine(input.post);
    if (!line) return notApplicable("No caption to check.");
    const hook = knownFillerHookIn(line);
    if (!hook) return pass();
    return {
      pass: false,
      measured: line.slice(0, 120),
      limit: "an opening the writer wrote for this post",
      reason: `The caption opens with a canned line ("${hook}") instead of the writer's hook for this post.`,
      blocker: "source-material"
    };
  },
  howToPass: 'The first line of the caption (the YouTube description on YouTube) is the hook written for this post, not one of the known filler lines ("The next Short starts from a brief, not a blank page.", "Here is the walkthrough.").',
  manualFix: "Replace the opening line with the post's own hook: name the viewer's problem or what they get, in their words.",
  ladder: [
    { label: "Put the writer's stored hook back as the opening", directives: [{ kind: "text", set: { restoreWriterHook: true } }], blocker: "source-material" },
    { label: "Ask the writer for a new hook in customer words", directives: [{ kind: "text", set: { rewrite: "customer-hook" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for Staff to write the opening", directives: [{ kind: "post", set: { hold: "customer-copy" } }], blocker: "source-material" }
  ]
};
var ABOUT_THE_POST = /^(here is|here's|here’s|this video|this short|the next short|in this video|in this short|welcome to)\b/i;
var STOPWORDS = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);
function copyStems(text, opts = {}) {
  return (stripUrls(text).toLowerCase().replace(/[’']s\b/g, "").match(/[\p{L}\p{N}]+/gu) || []).filter((w) => opts.keepStopwords || !STOPWORDS.has(w)).map((w) => {
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
    if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
    if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
    if (w.length > 3 && w.endsWith("es") && /(ch|sh|x|ss)es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    return w;
  });
}
function openingReference(post) {
  const vo = copySentences(voiceoverScriptOf(post.aiMeta)).slice(0, 2).join(" ");
  return [String(post.title || "").trim(), vo].filter(Boolean).join(" ");
}
function openingSubstanceProblems(post) {
  const sentence = openingSentence(post);
  const words = (sentence.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
  const problems = [];
  if (words < 5) problems.push(`${words} words (at least 5)`);
  const about = sentence.match(ABOUT_THE_POST);
  if (about) problems.push(`talks about the post ("${about[0]}")`);
  const ref = openingReference(post);
  if (ref) {
    const refStems = new Set(copyStems(ref));
    const shared = [...new Set(copyStems(sentence))].filter((w) => refStems.has(w));
    if (!shared.length) problems.push("shares no word with the title or the voiceover opening");
  }
  return { sentence, words, problems };
}
var openingSubstanceCheck = {
  id: "text.opening-substance",
  version: 1,
  title: "The opening sentence says something about the topic",
  appliesTo: { kinds: ALL2 },
  run(input) {
    if (!captionOpeningLine(input.post)) return notApplicable("No caption to check.");
    if (!writerHookOf(input.post) && !voiceoverScriptOf(input.post.aiMeta)) return notApplicable("Not a writer draft (no stored writer hook or voiceover); typed copy is not measured.");
    const r = openingSubstanceProblems(input.post);
    if (!r.problems.length) return pass();
    return {
      pass: false,
      measured: `"${r.sentence.slice(0, 120)}": ${r.problems.join("; ")}`,
      limit: "5+ words, about the topic (not the post), sharing a word with the title or voiceover",
      reason: `The opening sentence has no substance: ${r.problems.join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: `The first sentence has 5 or more words, talks about the viewer's problem or benefit (not "Here is", "This video", "The next Short", "In this video", "Welcome to"), and shares at least one word with the title or the first two voiceover sentences.`,
  manualFix: "Rewrite the first sentence so it names the topic of the title / voiceover in the viewer's words.",
  ladder: [
    { label: "Put the writer's stored hook back as the opening", directives: [{ kind: "text", set: { restoreWriterHook: true } }], blocker: "source-material" },
    { label: "Ask the writer for an opening on the topic, in customer words", directives: [{ kind: "text", set: { rewrite: "customer-opening" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for Staff to write the opening", directives: [{ kind: "post", set: { hold: "customer-copy" } }], blocker: "source-material" }
  ]
};
var CATALOG_COPY_MIN_WORDS = 8;
function longestRun(a, b) {
  let best = 0;
  const prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    let diag = 0;
    for (let j = 1; j <= b.length; j++) {
      const up = prev[j];
      prev[j] = a[i - 1] === b[j - 1] ? diag + 1 : 0;
      if (prev[j] > best) best = prev[j];
      diag = up;
    }
  }
  return best;
}
function kitViewerLinesOf(input) {
  var _a, _b;
  return { problems: [...((_a = input.brand) == null ? void 0 : _a.viewerProblems) || []], benefits: [...((_b = input.brand) == null ? void 0 : _b.viewerBenefits) || []] };
}
function findCatalogCopy(text, capabilities, kit = { problems: [], benefits: [] }) {
  const kitLines = [...kit.problems, ...kit.benefits];
  const viewerLines = new Set(kitLines.map((v) => copyStems(String(v), { keepStopwords: true }).join(" ")));
  const viewer = new Set(copyStems(kitLines.join(" ")));
  const hits = [];
  for (const sentence of copySentences(text)) {
    const raw = copyStems(sentence, { keepStopwords: true });
    if (raw.length < CATALOG_COPY_MIN_WORDS || viewerLines.has(raw.join(" "))) continue;
    const content = new Set(copyStems(sentence));
    for (const cap of capabilities) {
      let hit = null;
      for (const field of ["problem", "solution"]) {
        const line = cap[field];
        const run = longestRun(raw, copyStems(line, { keepStopwords: true }));
        const internal = [...new Set(copyStems(line))].filter((w) => !viewer.has(w) && content.has(w)).length;
        const words = Math.max(run, internal);
        if (words >= CATALOG_COPY_MIN_WORDS && (!hit || words > hit.words)) hit = { sentence, capabilityId: cap.id, field, words };
      }
      if (hit) {
        hits.push(hit);
        break;
      }
    }
  }
  return hits;
}
function postBrandCapabilities(input) {
  var _a;
  return capabilitiesForBrandKey(((_a = input.brand) == null ? void 0 : _a.brandKey) || input.post.workspaceId);
}
function rewriteCatalogCopy(text, capabilities, kit) {
  let out = String(text || "");
  let replaced = 0;
  const missing2 = [];
  for (const hit of findCatalogCopy(out, capabilities, kit)) {
    const cap = capabilities.find((c) => c.id === hit.capabilityId);
    const line = cap ? bestViewerLine(hit.field === "problem" ? kit.problems : kit.benefits, cap[hit.field]) : "";
    if (!line) {
      missing2.push(`the brand kit has no ${hit.field === "problem" ? "viewerProblems (icp.pains)" : "viewerBenefits (icp.desires)"}`);
      continue;
    }
    const at = out.indexOf(hit.sentence);
    if (at < 0) continue;
    out = out.slice(0, at) + line + out.slice(at + hit.sentence.length);
    replaced += 1;
  }
  return { text: out, replaced, missing: missing2 };
}
var catalogCopyCheck = {
  id: "text.catalog-copy",
  version: 1,
  title: "No internal catalog copy in the post",
  appliesTo: { kinds: ALL2 },
  run(input) {
    const caps = postBrandCapabilities(input);
    if (!caps.length) return notApplicable("No company-brand catalog for this post's brand.");
    const kit = kitViewerLinesOf(input);
    const hits = findCatalogCopy(readerText(input.post), caps, kit);
    if (!hits.length) return pass();
    if (!kit.problems.length && !kit.benefits.length) {
      return { pass: true, skipped: true, missingFact: true, reason: `Not measured: this brand's kit has no viewer lines (icp.pains / icp.desires), and the copy may repeat the catalog (${hits.map((h) => h.capabilityId).join(", ")}).` };
    }
    return {
      pass: false,
      measured: hits.map((h) => `${h.capabilityId} ${h.field} (${h.words} words)`).join("; "),
      limit: `fewer than ${CATALOG_COPY_MIN_WORDS} words from an internal catalog line`,
      reason: `The copy repeats the internal product catalog: ${hits.map((h) => `"${h.sentence.slice(0, 100)}" (${h.capabilityId} ${h.field})`).join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: `No sentence repeats ${CATALOG_COPY_MIN_WORDS} or more words of a capability's internal problem or solution line; the copy says what the viewer gets in their own words.`,
  manualFix: "Rewrite the sentence in the viewer's words (the capability's viewer problem / benefit), with no internal names such as job spec, plan tier or declared portals.",
  ladder: [
    { label: "Replace the copied sentences with the capability's viewer lines", directives: [{ kind: "text", set: { viewerCopy: true } }], blocker: "source-material" },
    { label: "Ask the writer to rewrite in customer words", directives: [{ kind: "text", set: { rewrite: "customer-language" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for Staff to rewrite it", directives: [{ kind: "post", set: { hold: "customer-copy" } }], blocker: "source-material" }
  ]
};
function withWriterHook(post) {
  const hook = writerHookOf(post);
  if (!hook || knownFillerHookIn(hook)) return null;
  const lines = String(post.caption || "").split("\n");
  let i = 0;
  let dropped = false;
  while (i < lines.length && (!lines[i].trim() || knownFillerHookIn(lines[i]))) {
    if (lines[i].trim()) dropped = true;
    i++;
  }
  let rest = lines.slice(i);
  if (!dropped) {
    const first = rest.findIndex((l) => l.trim());
    if (first < 0) return null;
    const sentence = copySentences(rest[first])[0] || "";
    if (copyStems(sentence, { keepStopwords: true }).join(" ") === copyStems(hook, { keepStopwords: true }).join(" ")) return null;
    const at = rest[first].indexOf(sentence);
    const left = at >= 0 ? rest[first].slice(at + sentence.length).replace(/^\s+/, "") : rest[first];
    rest = [...rest.slice(0, first), ...left ? [left] : [], ...rest.slice(first + 1)];
    while (rest.length && !rest[0].trim()) rest = rest.slice(1);
  }
  return [hook, ...rest].join("\n").trim();
}
var CONTENT_PREFLIGHT_CHECKS = [
  hashtagDuplicatesCheck,
  bannedWordsCheck,
  emojiPolicyCheck,
  productFactsCheck,
  currentUiCheck,
  imageMatchesCaptionCheck,
  cannedHookCheck,
  openingSubstanceCheck,
  catalogCopyCheck
];

// src/preflight/pace-checks.ts
var pass2 = (reason = "OK") => ({ pass: true, reason });
var skip2 = (reason) => ({ pass: true, skipped: true, reason });
var na2 = (reason) => ({ pass: true, notApplicable: true, reason });
var missing = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
function stampedVideoTiming(post) {
  var _a, _b;
  if (!String(post.videoUrl || "").trim()) return null;
  const m = post.aiMeta || {};
  const num = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null;
  const durationSec = num(m.videoDurationMs) != null ? num(m.videoDurationMs) / 1e3 : null;
  const script = typeof m.voiceoverScript === "string" && m.voiceoverScript.trim() ? m.voiceoverScript : voiceoverScriptOf(m);
  const words = (_a = num(m.voiceoverWords)) != null ? _a : countScriptWords(script) || null;
  const voiceoverSec = (_b = num(m.voiceoverSeconds)) != null ? _b : num(m.videoVoiceoverSeconds);
  const minSceneSec = num(m.videoMinSceneSec);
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
  var _a;
  if (!String(input.post.videoUrl || "").trim()) return { skip: "No video." };
  if (!socialPostIsShort(input.post)) return { skip: "Not a Short (long-form keeps its own 60 to 90 s rule)." };
  const t = (_a = input.facts) == null ? void 0 : _a.videoTiming;
  if (!t) return { skip: "Video timing not measured (no render stamp and ffmpeg could not read the file).", missing: true };
  return { verdict: shortPaceVerdict({ words: t.words, durationSec: t.durationSec, voiceoverSec: t.voiceoverSec, minSceneSec: t.minSceneSec }) };
}
var [LENGTHEN, MORE_SCENES, FRESH] = SHORT_SCRIPT_RETRY_STEPS;
var REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND = "script-out-of-band";
var scriptSet = (s) => ({ regenerate: "script", script: s.mode, minWords: s.minWords, maxWords: s.maxWords, voiceSpeed: "natural" });
var minDurationCheck = {
  id: "video.min-duration",
  // v2 (PLAT-932): requireFacts; missing video timing fails "not measured" at approve and publish.
  version: 2,
  requireFacts: true,
  title: `Short runs ${SHORT_MIN_SECONDS} s or more`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." || v.skip.startsWith("Not a Short") ? na2(v.skip) : v.missing ? missing(v.skip) : skip2(v.skip);
    const d = v.verdict.duration;
    if (!d) return missing("Video length not measured.");
    if (d.ok) return pass2();
    return { pass: false, measured: (_a = d.measured) != null ? _a : 0, limit: d.limit, reason: d.reason, blocker: "source-material" };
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
  // v2 (PLAT-932): requireFacts; missing video timing fails "not measured" at approve and publish.
  version: 2,
  requireFacts: true,
  title: `Voice pace ${SHORT_MAX_WORDS_PER_SECOND} words a second or slower`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." || v.skip.startsWith("Not a Short") ? na2(v.skip) : v.missing ? missing(v.skip) : skip2(v.skip);
    const p = v.verdict.pace;
    if (!p) return missing("Voiceover words or length not measured.");
    if (p.ok) return pass2();
    return { pass: false, measured: (_a = p.measured) != null ? _a : 0, limit: p.limit, reason: p.reason, blocker: "source-material" };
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
  // v2 (PLAT-932): requireFacts; missing video timing fails "not measured" at approve and publish.
  version: 2,
  requireFacts: true,
  title: `Every scene ${SHORT_MIN_SCENE_SECONDS} s or longer`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." || v.skip.startsWith("Not a Short") ? na2(v.skip) : v.missing ? missing(v.skip) : skip2(v.skip);
    const s = v.verdict.scene;
    if (!s) return missing("Scene lengths not measured.");
    if (s.ok) return pass2();
    return { pass: false, measured: (_a = s.measured) != null ? _a : 0, limit: s.limit, reason: s.reason, blocker: "source-material" };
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

// src/preflight/seo-checks.ts
var ALL3 = ["post-text", "image", "video"];
var pass3 = (reason = "OK") => ({ pass: true, reason });
function channelOf2(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function escapeRe2(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
var URL_RE = /https?:\/\/[^\s<>"']+/g;
var TAG_TOKEN_RE = /(^|[^\p{L}\p{N}_&])([#＃][\p{L}\p{N}_]+)/gu;
function proseOf(text) {
  return String(text || "").replace(URL_RE, " ").replace(TAG_TOKEN_RE, "$1 ");
}
function phraseRegex(phrase, flags = "giu") {
  return new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRe2(String(phrase).trim()).replace(/\s+/g, "\\s+")}(?![\\p{L}\\p{N}_])`, flags);
}
function countPhrase(text, phrase) {
  if (!String(phrase || "").trim()) return 0;
  return (text.match(phraseRegex(phrase)) || []).length;
}
function removeHashtags(text, drop) {
  let i = -1;
  return String(text || "").split(/(https?:\/\/\S+)/g).map(
    (part) => /^https?:\/\//.test(part) ? part : part.replace(TAG_TOKEN_RE, (all, pre, tag) => {
      i += 1;
      return drop(tag, i) ? pre : all;
    })
  ).join("").split("\n").map((l) => l.replace(/[ \t]{2,}/g, " ").replace(/[ \t]+$/g, "").replace(/^ (?=[#＃])/, "")).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
function hashtagRangeFor(input) {
  var _a, _b;
  const ch = channelOf2(input.post);
  const base = SOCIAL_HASHTAG_LIMITS[ch];
  if (!base) return null;
  const cap = (_b = (_a = input.brand) == null ? void 0 : _a.maxHashtags) == null ? void 0 : _b[ch];
  const max = typeof cap === "number" && Number.isFinite(cap) && cap >= 0 ? Math.min(base.max, cap) : base.max;
  return { min: Math.min(base.min, max), max };
}
function capHashtags(text, max, keep = []) {
  if (max <= 0) return removeHashtags(text, () => true);
  const deduped = dedupeHashtags(text);
  const tags = hashtagsIn(deduped);
  if (tags.length <= max) return deduped;
  const keepSet = new Set(keep.map((k) => k.replace(/^[#＃]/, "").toLowerCase()));
  const kept = /* @__PURE__ */ new Set();
  tags.forEach((t, i) => {
    if (kept.size < max && keepSet.has(t.slice(1).toLowerCase())) kept.add(i);
  });
  tags.forEach((_t, i) => {
    if (kept.size < max) kept.add(i);
  });
  return removeHashtags(deduped, (_t, i) => !kept.has(i));
}
var hashtagCountCheck = {
  id: "text.hashtag-count",
  version: 1,
  title: "Hashtag count for the channel",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const range = hashtagRangeFor(input);
    if (!range) return pass3("No hashtag range for this channel.");
    const n = hashtagsIn(input.post.caption).length;
    if (n >= range.min && n <= range.max) return pass3();
    const ch = channelOf2(input.post);
    const limit = range.max === 0 ? "0" : `${range.min}-${range.max}`;
    return {
      pass: false,
      measured: n,
      limit,
      reason: `${n} hashtag${n === 1 ? "" : "s"} on ${ch}; the limit is ${range.max === 0 ? "none" : `${range.min} to ${range.max}`}.`,
      blocker: n > range.max ? "channel-or-brand-rule" : "source-material"
    };
  },
  howToPass: "The final caption carries the channel's hashtag count: Instagram, LinkedIn, TikTok and YouTube (description) 3 to 5, Facebook 1 to 3, Google Business none, and never more than the brand's own cap.",
  manualFix: "Delete hashtags from the end of the block until the count fits, or add researched tags for the topic when it is under the minimum.",
  ladder: [
    { label: "Dedupe the hashtags and trim the block to the channel maximum in code (no new tags)", directives: [{ kind: "text", set: { capHashtags: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with the researched hashtags at the channel count", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var BANNED_HASHTAGS = ["fyp", "foryou", "foryoupage", "viral", "trending"];
function findBannedHashtags(text) {
  const banned = new Set(BANNED_HASHTAGS);
  return hashtagsIn(text).filter((t) => banned.has(t.slice(1).toLowerCase()));
}
var hashtagBannedCheck = {
  id: "text.hashtag-banned",
  version: 1,
  title: "No engagement-bait hashtags",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const hits = findBannedHashtags(input.post.caption);
    if (!hits.length) return pass3();
    return { pass: false, measured: hits.join(" "), limit: "none of #fyp #foryou #foryoupage #viral #trending", reason: `Banned hashtag${hits.length > 1 ? "s" : ""} in the caption: ${hits.join(" ")}.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "No #fyp, #foryou, #foryoupage, #viral or #trending (any case) on any channel.",
  manualFix: "Delete those hashtags; keep the researched topic tags.",
  ladder: [
    { label: "Drop the banned hashtags in code", directives: [{ kind: "text", set: { dropBannedHashtags: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with researched hashtags only", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function camelWords(tag) {
  return tag.replace(/^[#＃]/, "").match(new RegExp("\\p{Lu}+(?!\\p{Ll})|\\p{Lu}?\\p{Ll}+|\\p{N}+", "gu")) || [];
}
function findCompoundHashtags(text, brandNames = []) {
  const own = new Set(brandNames.map((n) => n.replace(/[\s#＃]+/g, "").toLowerCase()).filter(Boolean));
  return hashtagsIn(text).filter((t) => {
    const body = t.slice(1);
    if (own.has(body.toLowerCase())) return false;
    if (!new RegExp("\\p{Lu}", "u").test(body.slice(1))) return false;
    return camelWords(t).length >= 3;
  });
}
var hashtagCompoundCheck = {
  id: "text.hashtag-compound",
  version: 1,
  title: "No invented compound hashtags",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a;
    const hits = findCompoundHashtags(input.post.caption, (_a = input.brand) == null ? void 0 : _a.brandNames);
    if (!hits.length) return pass3();
    return { pass: false, measured: hits.join(" "), limit: "CamelCase hashtags of 2 words or fewer", reason: `Invented compound hashtag${hits.length > 1 ? "s" : ""}: ${hits.join(" ")} (3 or more words joined; nobody searches it).`, blocker: "source-material" };
  },
  howToPass: "No hashtag joins 3 or more CamelCase words into a tag nobody searches (#CreateVideoJob). Keep researched tags people follow.",
  manualFix: "Delete the compound hashtag; keep the researched tags.",
  ladder: [
    { label: "Drop the compound hashtags in code, keeping the researched tags", directives: [{ kind: "text", set: { dropCompoundHashtags: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with researched hashtags only", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function isYouTubeShort(post) {
  return channelOf2(post) === "youtube" && socialPostIsShort(post);
}
function hasShortsTag(text) {
  return hashtagsIn(text).some((t) => t.slice(1).toLowerCase() === "shorts");
}
function addShortsTag(text, max) {
  if (hasShortsTag(text)) return capHashtags(text, max, ["#Shorts"]);
  const lines = String(text || "").trim().split("\n");
  const last = lines.length - 1;
  if (last >= 0 && /^([#＃][\p{L}\p{N}_]+[\s,]*)+$/u.test(lines[last].trim())) lines[last] = `#Shorts ${lines[last].trim()}`;
  else lines.push("", "#Shorts");
  return capHashtags(lines.join("\n"), max, ["#Shorts"]);
}
var shortsHashtagCheck = {
  id: "youtube.shorts-hashtags",
  version: 1,
  title: "YouTube Short carries #Shorts",
  group: "Channel rules",
  appliesTo: { kinds: ALL3, channels: ["youtube"] },
  run(input) {
    if (!isYouTubeShort(input.post)) return pass3("Not a YouTube Short.");
    if (hasShortsTag(input.post.caption)) return pass3();
    return { pass: false, measured: "no #Shorts", limit: "#Shorts in the hashtags", reason: "The YouTube Short has no #Shorts hashtag.", blocker: "channel-or-brand-rule" };
  },
  howToPass: "A YouTube Short's hashtags include #Shorts (it counts toward the 3 to 5).",
  manualFix: "Add #Shorts to the hashtag block and drop the weakest tag if that makes more than 5.",
  ladder: [
    { label: "Add #Shorts to the hashtag block in code (trim to 5, keeping #Shorts)", directives: [{ kind: "text", set: { addShortsTag: true } }], blocker: "channel-or-brand-rule" },
    { label: "Rewrite the copy with #Shorts and researched hashtags", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var BRAND_NAMED_MIN = 1;
var BRAND_NAMED_MAX = 2;
function brandNameCount(post, names) {
  const text = proseOf([post.caption, post.title].filter(Boolean).join("\n"));
  const list = [...new Set(names.map((n) => String(n || "").trim()).filter(Boolean))].sort((a, b) => b.length - a.length);
  if (!list.length) return 0;
  const re = new RegExp(list.map((n) => phraseRegex(n, "giu").source).join("|"), "giu");
  return (text.match(re) || []).length;
}
var brandNamedCheck = {
  id: "text.brand-named",
  // v2 (PLAT-927 D1, Rob 12/5): no brandNames configured is NOT measured (fails at approve / publish).
  version: 2,
  title: "Copy names the brand once or twice",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a;
    const names = (((_a = input.brand) == null ? void 0 : _a.brandNames) || []).filter((n2) => String(n2 || "").trim());
    if (!names.length && input.stage === "draft") return { pass: true, notApplicable: true, reason: "No brand names configured yet (checked at Approve)." };
    if (!names.length) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: no brand names (brandNames) are configured for this brand." };
    const n = brandNameCount(input.post, names);
    if (n >= BRAND_NAMED_MIN && n <= BRAND_NAMED_MAX) return pass3();
    return {
      pass: false,
      measured: n,
      limit: `${BRAND_NAMED_MIN}-${BRAND_NAMED_MAX}`,
      reason: n ? `The copy names ${names[0]} ${n} times; the limit is ${BRAND_NAMED_MAX}.` : `The copy never names ${names[0]}; it needs ${BRAND_NAMED_MIN} or ${BRAND_NAMED_MAX} mentions.`,
      blocker: "source-material"
    };
  },
  howToPass: "The hook, body and title together name the brand (or an approved alias) once or twice. Hashtags and links do not count.",
  manualFix: "Name the brand once in the hook or body (plain words), and cut any third mention.",
  ladder: [
    { label: "Rewrite the copy naming the brand once or twice", directives: [{ kind: "text", set: { rewrite: "brand-named" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" },
    { label: "Hold the post for a person to name the brand", directives: [{ kind: "post", set: { hold: "brand-named" } }], blocker: "source-material" }
  ]
};
var PRIMARY_KEYWORD_CHANNELS = ["youtube", "tiktok", "instagram", "facebook"];
var PRIMARY_KEYWORD_WINDOW = 100;
function primaryKeywordsIn(caption, keywords) {
  const head = String(caption || "").trim().slice(0, PRIMARY_KEYWORD_WINDOW);
  return keywords.filter((k) => countPhrase(head, k) > 0);
}
function withStoredPostKeywords(aiMeta, kw) {
  const m = __spreadValues({}, aiMeta || {});
  const post = __spreadValues({}, m.post && typeof m.post === "object" ? m.post : {});
  Object.assign(post, { primaryKeyword: kw.primaryKeyword, secondaryKeywords: kw.secondaryKeywords, keywordSource: kw.keywordSource || "writer", keywordRationale: kw.keywordRationale || "" });
  m.post = post;
  return m;
}
function storedPostKeywords(aiMeta) {
  const m = aiMeta || {};
  const post = m.post && typeof m.post === "object" ? m.post : {};
  const src = typeof post.primaryKeyword === "string" && post.primaryKeyword.trim() ? post : m;
  const primary = typeof src.primaryKeyword === "string" ? src.primaryKeyword.trim() : "";
  if (!primary) return null;
  const secondary = Array.isArray(src.secondaryKeywords) ? src.secondaryKeywords.map((k) => String(k || "").trim()).filter(Boolean).slice(0, 3) : [];
  return __spreadValues(__spreadValues({
    primaryKeyword: primary,
    secondaryKeywords: secondary
  }, typeof src.keywordSource === "string" ? { keywordSource: src.keywordSource } : {}), typeof src.keywordRationale === "string" ? { keywordRationale: src.keywordRationale } : {});
}
var primaryKeywordCheck = {
  id: "text.primary-keyword",
  // v3 (Rob 12/5 9:48 PM): checks THIS post's researched primaryKeyword (writer), never a brand list.
  // No stored keyword = not measured = fail at approve / publish; the ladder asks the writer to research one.
  version: 3,
  title: "Primary keyword in the first 100 characters",
  appliesTo: { kinds: ALL3, channels: PRIMARY_KEYWORD_CHANNELS },
  run(input) {
    const kw = storedPostKeywords(input.post.aiMeta);
    if (!kw && input.stage === "draft") return { pass: true, notApplicable: true, reason: "No researched keyword yet (checked at Approve)." };
    if (!kw) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: this post has no researched primary keyword (the writer researches one)." };
    if (primaryKeywordsIn(input.post.caption, [kw.primaryKeyword]).length) return pass3();
    return {
      pass: false,
      measured: String(input.post.caption || "").trim().slice(0, PRIMARY_KEYWORD_WINDOW),
      limit: kw.primaryKeyword,
      reason: `The first ${PRIMARY_KEYWORD_WINDOW} characters of the caption do not carry this post's primary keyword ("${kw.primaryKeyword}").`,
      blocker: "source-material"
    };
  },
  howToPass: `The first ${PRIMARY_KEYWORD_WINDOW} characters of the caption or description (not the title) contain this post's primary keyword (researched by the writer from the topic, media, transcript and the brand's niche), word for word, in plain words.`,
  manualFix: "Run the writer again so it researches a primary keyword people search for and opens the caption with it.",
  ladder: [
    { label: "Writer researches a primary keyword and rewrites the opening with it", directives: [{ kind: "text", set: { rewrite: "keyword-research" } }], blocker: "missing-generator-option" },
    { label: "Writer researches a fresh keyword and writes fresh copy opening with it", directives: [{ kind: "text", set: { rewrite: "keyword-research-fresh" } }], blocker: "missing-generator-option" },
    { label: "Hold the post and alert Staff (keyword could not be worked in)", directives: [{ kind: "post", set: { hold: "primary-keyword" } }], blocker: "source-material" }
  ]
};
function findBannedPhrases(text, phrases) {
  const hay = String(text || "").replace(URL_RE, " ");
  return (phrases || []).filter((p) => countPhrase(hay, p) > 0);
}
var internalJargonCheck = {
  id: "text.internal-jargon",
  // v2 (PLAT-927 QA E): a brand whose live kit has no banned phrases is not measured (fails at approve).
  version: 2,
  title: "No internal jargon",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a, _b;
    const phrases = (_a = input.brand) == null ? void 0 : _a.bannedPhrases;
    if (!(phrases == null ? void 0 : phrases.length) && input.stage !== "draft" && (((_b = input.brand) == null ? void 0 : _b.kitMissing) || []).includes("bannedPhrases")) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: this brand's live kit lists no banned phrases (generation.bannedPhrases)." };
    if (!(phrases == null ? void 0 : phrases.length)) return pass3("No internal phrases listed for this brand.");
    const hits = findBannedPhrases([input.post.caption, input.post.title].filter(Boolean).join("\n"), phrases);
    if (!hits.length) return pass3();
    return { pass: false, measured: hits.join(", "), limit: "none", reason: `Internal phrase${hits.length > 1 ? "s" : ""} in the copy: ${hits.map((h) => `"${h}"`).join(", ")}.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "None of the brand's internal phrases (the kit's banned phrases) appear in the caption or title.",
  manualFix: "Say what the reader gets in plain words instead of the internal name.",
  ladder: [
    { label: "Rewrite the copy without the internal phrases (named to the writer)", directives: [{ kind: "text", set: { rewrite: "avoid-banned-phrases" } }], blocker: "missing-generator-option" },
    { label: "Drop every sentence that uses an internal phrase", directives: [{ kind: "text", set: { dropBannedPhraseSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function cleanUrl(u) {
  return u.replace(/[.,;:!?)\]]+$/, "");
}
function duplicateLinks(text) {
  const seen = /* @__PURE__ */ new Map();
  for (const raw of String(text || "").match(URL_RE) || []) {
    const u = cleanUrl(raw);
    seen.set(u, (seen.get(u) || 0) + 1);
  }
  return [...seen.entries()].filter(([, n]) => n > 1).map(([u]) => u);
}
function dedupeLinks(text) {
  const seen = /* @__PURE__ */ new Set();
  return String(text || "").replace(URL_RE, (raw) => {
    const u = cleanUrl(raw);
    if (seen.has(u)) return raw.slice(u.length);
    seen.add(u);
    return raw;
  }).split("\n").map((l) => l.replace(/[ \t]{2,}/g, " ").replace(/[ \t]+$/g, "")).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
var duplicateLinkCheck = {
  id: "text.duplicate-link",
  version: 1,
  title: "Each link once",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const dups = duplicateLinks(input.post.caption);
    if (!dups.length) return pass3();
    return { pass: false, measured: dups.join(" "), limit: "each URL once", reason: `The caption repeats ${dups.length > 1 ? "links" : "a link"}: ${dups.join(", ")}.`, blocker: "source-material" };
  },
  howToPass: "No URL appears more than once in the caption.",
  manualFix: "Delete the second copy of the link.",
  ladder: [
    { label: "Remove the repeated link in code", directives: [{ kind: "text", set: { dedupeLinks: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with one link", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function inlineBullets(text) {
  let n = 0;
  for (const line of String(text || "").split("\n")) {
    const at = line.indexOf("\u2022");
    if (at < 0) continue;
    const first = line.trimStart().startsWith("\u2022") ? 1 : 0;
    n += (line.match(/•/g) || []).length - first;
  }
  return n;
}
function bulletsOnLines(text) {
  return String(text || "").split("\n").map((line) => {
    const lead = line.trimStart().startsWith("\u2022");
    const parts = line.split("\u2022");
    const head = parts.shift() || "";
    if (!parts.length) return line;
    const out = lead ? [] : [head.replace(/[ \t]+$/g, "")];
    for (const p of parts) out.push(`\u2022 ${p.trim()}`);
    return out.filter((l, i) => i > 0 || l.trim()).join("\n");
  }).join("\n").trim();
}
var bulletsOnLinesCheck = {
  id: "text.bullets-on-lines",
  version: 1,
  title: "Each bullet on its own line",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const n = inlineBullets(input.post.caption);
    if (!n) return pass3();
    return { pass: false, measured: n, limit: 0, reason: `${n} bullet${n === 1 ? "" : "s"} ("\u2022") run on inside a line instead of starting their own line.`, blocker: "source-material" };
  },
  howToPass: 'When the caption uses "\u2022" bullets, each bullet starts its own line.',
  manualFix: 'Put a line break before each "\u2022".',
  ladder: [
    { label: "Put each bullet on its own line in code", directives: [{ kind: "text", set: { bulletsOnLines: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with one bullet per line", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var YOUTUBE_DESCRIPTION_MIN_WORDS = 200;
var YOUTUBE_LONG_MIN_TAGS = 10;
var YOUTUBE_LONG_MIN_SECONDS = 60;
var CHAPTER_LINE = /^\s*(\d{1,2}:)?\d{1,2}:\d{2}\s+\S/;
function descriptionWords(text) {
  const prose = String(text || "").split("\n").filter((l) => !CHAPTER_LINE.test(l)).join("\n");
  return proseOf(prose).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}
function hasChapterLines(text) {
  const lines = String(text || "").split("\n").filter((l) => CHAPTER_LINE.test(l));
  return lines.length >= 3 && /^\s*(0:)?0?0:00\s/.test(lines[0]);
}
function videoSecondsOf(input) {
  var _a, _b;
  const t = (_b = (_a = input.facts) == null ? void 0 : _a.videoTiming) == null ? void 0 : _b.durationSec;
  if (typeof t === "number" && Number.isFinite(t) && t > 0) return t;
  const ms = Number((input.post.aiMeta || {}).videoDurationMs);
  return Number.isFinite(ms) && ms > 0 ? ms / 1e3 : null;
}
function storedTags(post) {
  var _a;
  const meta = post.aiMeta || {};
  const raw = (_a = post.tags) != null ? _a : Array.isArray(meta.youtubeTags) ? meta.youtubeTags : Array.isArray(meta.tags) ? meta.tags : null;
  if (!raw || !raw.length) return null;
  return raw.map((t) => String(t || "").trim()).filter(Boolean);
}
function chapterBlockFor(post, seconds) {
  const m = post.aiMeta || {};
  const script = typeof m.voiceoverScript === "string" && m.voiceoverScript.trim() ? m.voiceoverScript : voiceoverScriptOf(m);
  const lines = script ? youtubeChapterLines(script, seconds) : null;
  return (lines == null ? void 0 : lines.length) ? lines.join("\n") : "";
}
var youtubeDescriptionCheck = {
  id: "youtube.description-length",
  // v2 (PLAT-927 D1): unknown length is not measured (fails); the 10-tag minimum fails with no tags stored.
  version: 2,
  title: "Long-form YouTube description, chapters and tags",
  group: "Channel rules",
  appliesTo: { kinds: ["video"], channels: ["youtube"] },
  run(input) {
    if (!String(input.post.videoUrl || "").trim()) return pass3("No video.");
    if (socialPostIsShort(input.post)) return pass3("A Short (exempt).");
    const seconds = videoSecondsOf(input);
    if (seconds === null && input.stage === "draft") return { pass: true, notApplicable: true, reason: "Video length not known yet (checked at Approve)." };
    if (seconds === null) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: the video length is unknown." };
    if (seconds < YOUTUBE_LONG_MIN_SECONDS) return pass3(`Under ${YOUTUBE_LONG_MIN_SECONDS} s.`);
    const words = descriptionWords(input.post.caption);
    const problems = [];
    if (words < YOUTUBE_DESCRIPTION_MIN_WORDS) problems.push(`the description is ${words} words, minimum ${YOUTUBE_DESCRIPTION_MIN_WORDS}`);
    if (!hasChapterLines(input.post.caption)) problems.push("the description has no chapter lines (3 or more timestamps from 0:00)");
    const tags = storedTags(input.post);
    if (tags && tags.length < YOUTUBE_LONG_MIN_TAGS || !tags && input.stage !== "draft") problems.push(`${tags ? tags.length : "no"} tags stored, minimum ${YOUTUBE_LONG_MIN_TAGS}`);
    if (!problems.length) return pass3();
    return {
      pass: false,
      measured: `${words} words${hasChapterLines(input.post.caption) ? ", chapters" : ", no chapters"}${tags ? `, ${tags.length} tags` : ""}`,
      limit: `${YOUTUBE_DESCRIPTION_MIN_WORDS} words, chapters, ${YOUTUBE_LONG_MIN_TAGS} tags`,
      reason: `Long-form YouTube video: ${problems.join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: `A long-form YouTube video (not a Short, ${YOUTUBE_LONG_MIN_SECONDS} s or more) has a description of ${YOUTUBE_DESCRIPTION_MIN_WORDS} words or more with chapter lines (timestamps from 0:00), and ${YOUTUBE_LONG_MIN_TAGS} or more stored tags (none stored fails). Shorts are exempt.`,
  manualFix: "Expand the description from the video script (what each part shows), paste the chapter lines, and add researched tags.",
  ladder: [
    { label: "Add chapter lines from the video script in code", directives: [{ kind: "text", set: { addChapters: true } }], blocker: "source-material" },
    { label: "Rewrite the description to 200+ words from the script", directives: [{ kind: "text", set: { rewrite: "youtube-description" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for a person to finish the description", directives: [{ kind: "post", set: { hold: "youtube-description" } }], blocker: "source-material" }
  ]
};
var SEO_PREFLIGHT_CHECKS = [
  hashtagCountCheck,
  hashtagBannedCheck,
  hashtagCompoundCheck,
  shortsHashtagCheck,
  brandNamedCheck,
  primaryKeywordCheck,
  internalJargonCheck,
  duplicateLinkCheck,
  bulletsOnLinesCheck,
  youtubeDescriptionCheck
];

export {
  isPageOrRouteLabel,
  capabilityTopic,
  capabilitiesForBrand,
  pageRouteCapabilityTitles,
  capabilitiesForBrandKey,
  bestViewerLine,
  capabilityBrandForWorkspace,
  findCapabilityByTopic,
  preferCapabilityOfferUrls,
  geoHashtagPolicyForBrand,
  isLocationHashtag,
  applyGeoHashtagPolicy,
  applyGeoHashtagsToCaption,
  isGbpChannel,
  stripGbpHashtags,
  gbpHashtagsLeft,
  gbpSendText,
  gbpHashtagMessage,
  brandNameForGeoPolicy,
  BLOG_CLUSTER_MIN_POSTS,
  BLOG_CLUSTER_MAX_POSTS,
  blogClusterLinkPlan,
  blogPostClusterRef,
  SOCIAL_POST_CONTRACT_VERSION,
  SOCIAL_VISUAL_TYPES,
  SOCIAL_ASPECT_RATIOS,
  SOCIAL_VIDEO_SHORTS_SCENE_MIN,
  SOCIAL_VIDEO_SHORTS_SCENE_MAX,
  SOCIAL_HASHTAGS_MIN,
  SOCIAL_HASHTAGS_MAX,
  SOCIAL_HASHTAG_LIMITS,
  socialHashtagLimits,
  WEAK_CTA_PATTERNS,
  validateSocialPostDraft,
  composeSocialPostText,
  BLOG_PILLARS,
  isBlogPillarId,
  productRequiresBlogPillar,
  blogPillarsForProduct,
  BLOG_TITLE_MAX,
  blogTitlePromisesBenefit,
  blogTargetPhraseBriefProblem,
  tidyBlogTitle,
  blogTitleReadsProblems,
  fitBlogTargetQuery,
  BLOG_WORDS_MIN,
  BLOG_WORDS_MAX,
  BLOG_INTERNAL_LINKS_MIN,
  blogInternalLinksMax,
  BLOG_EXTERNAL_LINKS_MAX,
  countWords,
  normalizeBlogPath,
  isBlogInternalTarget,
  validateBlogPostDraft,
  composeBlogMarkdown,
  composeBlogHtml,
  blogReadingMinutes,
  blogFaqJsonLd,
  HOUSE_STYLE_SYSTEM_LINES,
  assertMarketingWriteAllowed,
  SOCIAL_CADENCE_CONTRACT_VERSION,
  SOCIAL_CADENCE_SHORT_PACK,
  isShortPackRef,
  imagePostAllowedOnChannel,
  DEFAULT_SHORT_PACK_WEEKDAYS,
  DEFAULT_SHORT_PACKS_PER_WEEK,
  DEFAULT_FEED_WEEKDAYS,
  DEFAULT_FEED_PER_WEEK,
  DEFAULT_GBP_WEEKDAYS,
  DEFAULT_GBP_PER_WEEK,
  DEFAULT_LONG_FORM_WEEKDAYS,
  DEFAULT_LONG_FORM_PER_WEEK,
  DEFAULT_CADENCE_SLOT_HOUR,
  DEFAULT_CADENCE_SLOT_MINUTE,
  DEFAULT_LONG_FORM_HOUR,
  DEFAULT_LONG_FORM_MINUTE,
  DEFAULT_CADENCE_WINDOW_WEEKS,
  SHORTS_PER_MONTH,
  CHANNEL_CADENCE_V2,
  CHANNEL_CADENCE_CLIENT,
  SHORT_CARRIAGE,
  monthlyLaneTarget,
  socialSlotDayKey,
  socialChannelDayClash,
  socialChannelDaysTaken,
  channelSurface,
  SHORT_SCRIPT_WORDS,
  SHORT_TARGET_SECONDS,
  SHORT_MIN_SECONDS,
  SHORT_MAX_WORDS_PER_SECOND,
  NATURAL_WORDS_PER_SECOND,
  SHORT_MIN_SCENE_SECONDS,
  SHORT_MAX_SECONDS,
  SHORT_VOICE_CHARS,
  countScriptWords,
  estimateSpokenSeconds,
  SHORT_SCRIPT_HOW_TO_PASS,
  shortScriptGate,
  isShortVideo,
  paceOverLimitText,
  shortPaceVerdict,
  voiceoverScriptOf,
  SHORT_SCRIPT_RETRY_STEPS,
  shortScriptFits,
  DEFAULT_NO_EMOJI_CHANNELS,
  hashtagsIn,
  hashtagDuplicates,
  dedupeHashtags,
  hashtagDuplicatesCheck,
  findBannedWords,
  dropSentencesWith,
  bannedWordsCheck,
  findEmoji,
  stripEmoji,
  noEmojiChannelsOf,
  emojiPolicyCheck,
  findComingSoonClaims,
  productFactsCheck,
  retiredUiMatch,
  currentUiCheck,
  imageMatchesCaptionCheck,
  writerHookOf,
  copySentences,
  captionOpeningLine,
  cannedHookCheck,
  copyStems,
  openingSubstanceProblems,
  openingSubstanceCheck,
  CATALOG_COPY_MIN_WORDS,
  kitViewerLinesOf,
  findCatalogCopy,
  postBrandCapabilities,
  rewriteCatalogCopy,
  catalogCopyCheck,
  withWriterHook,
  CONTENT_PREFLIGHT_CHECKS,
  stampedVideoTiming,
  socialPostIsShort,
  REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND,
  minDurationCheck,
  voicePaceCheck,
  sceneReadableCheck,
  PACE_PREFLIGHT_CHECKS,
  removeHashtags,
  hashtagRangeFor,
  capHashtags,
  hashtagCountCheck,
  BANNED_HASHTAGS,
  findBannedHashtags,
  hashtagBannedCheck,
  camelWords,
  findCompoundHashtags,
  hashtagCompoundCheck,
  hasShortsTag,
  addShortsTag,
  shortsHashtagCheck,
  BRAND_NAMED_MIN,
  BRAND_NAMED_MAX,
  brandNameCount,
  brandNamedCheck,
  PRIMARY_KEYWORD_CHANNELS,
  PRIMARY_KEYWORD_WINDOW,
  primaryKeywordsIn,
  withStoredPostKeywords,
  storedPostKeywords,
  primaryKeywordCheck,
  findBannedPhrases,
  internalJargonCheck,
  duplicateLinks,
  dedupeLinks,
  duplicateLinkCheck,
  inlineBullets,
  bulletsOnLines,
  bulletsOnLinesCheck,
  YOUTUBE_DESCRIPTION_MIN_WORDS,
  YOUTUBE_LONG_MIN_TAGS,
  YOUTUBE_LONG_MIN_SECONDS,
  descriptionWords,
  hasChapterLines,
  videoSecondsOf,
  chapterBlockFor,
  youtubeDescriptionCheck,
  SEO_PREFLIGHT_CHECKS
};
