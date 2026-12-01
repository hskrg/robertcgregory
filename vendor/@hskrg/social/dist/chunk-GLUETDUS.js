import {
  isBannedPavilionMarketingSource
} from "./chunk-WPTYTXJM.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/ai/client-site-proof.ts
var CFJC_LIVE = "https://cashforjunkcarscalgary.ca";
var BR = "https://businessrocket.ai";
function shot(origin, file, alt, pagePath, keywords, workspaceIds) {
  return {
    url: `${origin}/gallery/clients/cfjc/${file}`,
    alt,
    page: `${origin}${pagePath}`,
    keywords,
    workspaceIds
  };
}
var CFJC_IDS = ["cashforjunkcarscalgary", "cfjc", "cash-for-junk-cars-calgary", "cashforjunkcars"];
var CFJC_LIVE_SHOTS = [
  shot(CFJC_LIVE, "cfjc-home.png", "Cash for Junk Cars Calgary homepage hero", "/", ["home", "quote", "cash", "junk car", "calgary"], CFJC_IDS),
  shot(
    CFJC_LIVE,
    "cfjc-cash-for-cars.png",
    "Cash for Cars service page",
    "/cash-for-cars",
    ["cash for cars", "sell", "tow"],
    CFJC_IDS
  ),
  shot(
    CFJC_LIVE,
    "cfjc-junk-car-removal.png",
    "Junk car removal service page",
    "/junk-car-removal",
    ["junk car removal", "pickup", "driveway"],
    CFJC_IDS
  ),
  shot(
    CFJC_LIVE,
    "cfjc-how-it-works.png",
    "How junk car removal works",
    "/how-it-works",
    ["how it works", "process", "steps"],
    CFJC_IDS
  ),
  shot(CFJC_LIVE, "cfjc-contact.png", "Contact and quote page", "/contact", ["contact", "quote", "call"], CFJC_IDS),
  shot(CFJC_LIVE, "cfjc-areas.png", "Calgary pickup areas", "/areas", ["areas", "zones", "calgary"], CFJC_IDS)
];
var CFJC_BR_PORTFOLIO = CFJC_LIVE_SHOTS.map((s) => __spreadProps(__spreadValues({}, s), {
  url: s.url.replace(CFJC_LIVE, BR),
  page: `${BR}/work`,
  workspaceIds: []
}));
var CLIENT_PORTFOLIO_MIRROR_URLS = CFJC_BR_PORTFOLIO.map((s) => s.url);
var CLIENT_SITE_PROOF_IMAGES = [...CFJC_LIVE_SHOTS];
function isClientSiteAssetUrl(url) {
  const clean = String(url || "").split("?")[0].toLowerCase();
  return /\/gallery\/clients\//.test(clean);
}
var CLIENT_SITE_PROOF_PATH = /\/gallery\/clients\/[a-z0-9._/-]+\.(jpe?g|png)$/i;
function bareHost(host) {
  return host.replace(/^www\./i, "").toLowerCase();
}
function workspaceKey(id) {
  return id.trim().toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function clientSiteProofForDomain(domain) {
  const host = bareHost(domain);
  return CLIENT_SITE_PROOF_IMAGES.filter((img2) => {
    try {
      return bareHost(new URL(img2.url).hostname) === host;
    } catch (e) {
      return false;
    }
  });
}
function clientSiteProofForWorkspace(workspaceId) {
  const key = workspaceKey(workspaceId);
  if (!key) return [];
  return CLIENT_SITE_PROOF_IMAGES.filter(
    (img2) => img2.workspaceIds.some((w) => {
      const wk = workspaceKey(w);
      return key === wk || key.includes(wk) || wk.includes(key);
    })
  );
}
function clientSiteProofPreferUrls(domainOrWorkspace, topic) {
  const byDomain = clientSiteProofForDomain(domainOrWorkspace);
  const list = byDomain.length ? byDomain : clientSiteProofForWorkspace(domainOrWorkspace);
  const t = topic.toLowerCase();
  const scored = list.map((img2, index) => {
    const hay = `${img2.alt} ${img2.keywords.join(" ")} ${img2.url} ${img2.page}`.toLowerCase();
    const hits = img2.keywords.filter((k) => t.includes(k.toLowerCase()) || hay.includes(k.toLowerCase())).length;
    const extra = t.split(/[^a-z0-9]+/).filter((w) => w.length > 3 && hay.includes(w)).length;
    return { url: img2.url, score: hits * 10 + extra, index };
  });
  return scored.sort((a, b) => b.score - a.score || a.index - b.index).map((s) => s.url);
}
function nextClientSiteProofImage(domainOrWorkspace, excludeUrls = [], keyOf) {
  const byDomain = clientSiteProofForDomain(domainOrWorkspace);
  const list = byDomain.length ? byDomain : clientSiteProofForWorkspace(domainOrWorkspace);
  if (!list.length) return null;
  const latest = excludeUrls.map((u) => u.trim()).filter(Boolean).at(-1);
  const latestKey = latest ? keyOf(latest) : "";
  const idx = latestKey ? list.findIndex((img2) => keyOf(img2.url) === latestKey) : -1;
  if (idx < 0) return list[0] || null;
  return list[(idx + 1) % list.length] || null;
}

// src/ai/feature-proof.ts
var FEATURE_PROOF_GROUPS = ["marketing_site", "member_portal", "client_staff"];
var PV = "https://www.onpavilion.com";
var AF = "https://auraflux.co";
function img(brand, origin, path, alt, keywords, page = `${origin}/`) {
  return { brand, url: `${origin}${path}`, alt, page, keywords };
}
function tagged(group, image) {
  return __spreadProps(__spreadValues({}, image), { group });
}
var CEDAR_GROVE_ASSETS = [
  { group: "marketing_site", slug: "home", alt: "Cedar Grove PTO demo site homepage with Join the PTO and the Member Portal button", keywords: ["marketing", "homepage", "visitor", "website"] },
  { group: "marketing_site", slug: "about", alt: "Cedar Grove PTO demo site About page", keywords: ["marketing", "about", "website"] },
  { group: "marketing_site", slug: "blog", alt: "Cedar Grove PTO demo site blog with recent posts", keywords: ["marketing", "blog", "news", "website"] },
  { group: "marketing_site", slug: "contact", alt: "Cedar Grove PTO demo site Contact page", keywords: ["marketing", "contact", "website"] },
  { group: "marketing_site", slug: "meetings", alt: "Cedar Grove PTO demo site meetings page", keywords: ["marketing", "meetings", "agenda", "website"] },
  { group: "marketing_site", slug: "minutes", alt: "Cedar Grove PTO demo site meeting minutes page", keywords: ["marketing", "minutes", "meetings", "website"] },
  { group: "marketing_site", slug: "volunteer", alt: "Cedar Grove PTO demo site volunteer sign up page", keywords: ["marketing", "volunteer", "sign up", "website"] },
  { group: "member_portal", slug: "portal-hub", alt: "Cedar Grove PTO member portal hub for families", keywords: ["member", "portal", "hub", "family"] },
  { group: "member_portal", slug: "portal-calendar", alt: "Cedar Grove PTO member portal calendar", keywords: ["member", "portal", "calendar", "events"] },
  { group: "member_portal", slug: "portal-help", alt: "Cedar Grove PTO member portal help", keywords: ["member", "portal", "help"] },
  { group: "client_staff", slug: "staff-home", alt: "Cedar Grove PTO Client Staff home with business name, tagline and brand colors", keywords: ["client staff", "staff home", "brand settings"] },
  { group: "client_staff", slug: "staff-programs", alt: "Cedar Grove PTO Client Staff programs", keywords: ["client staff", "programs", "enrichment"] },
  { group: "client_staff", slug: "staff-signups", alt: "Cedar Grove PTO Client Staff sign ups", keywords: ["client staff", "signups", "sign up", "volunteer"] },
  { group: "client_staff", slug: "staff-membership", alt: "Cedar Grove PTO Client Staff membership settings", keywords: ["client staff", "membership", "roster"] },
  { group: "client_staff", slug: "staff-pages", alt: "Cedar Grove PTO Client Staff website pages editor", keywords: ["client staff", "pages", "site", "website editor"] },
  { group: "client_staff", slug: "staff-messages", alt: "Cedar Grove PTO Client Staff messages inbox", keywords: ["client staff", "messages", "inbox", "parent"] },
  { group: "client_staff", slug: "staff-newsletter", alt: "Cedar Grove PTO Client Staff newsletter composer", keywords: ["client staff", "newsletter", "email"] },
  { group: "client_staff", slug: "staff-events", alt: "Cedar Grove PTO Client Staff events", keywords: ["client staff", "events", "calendar"] },
  { group: "client_staff", slug: "staff-members", alt: "Cedar Grove PTO Client Staff members list (names blurred)", keywords: ["client staff", "members", "families", "roster"] },
  { group: "client_staff", slug: "staff-volunteers", alt: "Cedar Grove PTO Client Staff volunteers", keywords: ["client staff", "volunteers", "volunteer"] },
  { group: "client_staff", slug: "staff-surveys", alt: "Cedar Grove PTO Client Staff surveys", keywords: ["client staff", "surveys", "feedback"] },
  { group: "client_staff", slug: "staff-content", alt: "Cedar Grove PTO Client Staff content desk", keywords: ["client staff", "content", "posts"] },
  { group: "client_staff", slug: "staff-brand", alt: "Cedar Grove PTO Client Staff brand settings", keywords: ["client staff", "brand", "logo", "colors"] },
  { group: "client_staff", slug: "staff-site", alt: "Cedar Grove PTO Client Staff site settings", keywords: ["client staff", "site", "settings"] },
  { group: "client_staff", slug: "staff-help", alt: "Cedar Grove PTO Client Staff help", keywords: ["client staff", "help"] }
];
var PAVILION_FEATURES = [
  img("pavilion", PV, "/gallery/features/staff-pavilion-home.png", "Pavilion Brand Staff home", [
    "brand staff",
    "staff home",
    "needs you"
  ]),
  img("pavilion", PV, "/gallery/features/staff-pavilion-social.png", "Pavilion Brand Staff Social queue", [
    "social",
    "queue",
    "fill",
    "approve"
  ]),
  img("pavilion", PV, "/gallery/features/staff-pavilion-customers.png", "Pavilion Brand Staff Customers", [
    "customers",
    "fleet",
    "org"
  ]),
  img("pavilion", PV, "/gallery/features/staff-pavilion-seo.png", "Pavilion Brand Staff SEO desk", [
    "seo",
    "search",
    "rankings"
  ]),
  // These six were captured in the Riverside demo workspace: every frame shows the
  // "Demo: Riverside Elementary PTO" banner. The alt says so, which keeps them out of
  // Pavilion marketing renders (isBannedPavilionMarketingSource) until they are recaptured.
  img("pavilion", PV, "/gallery/features/client-staff-home.png", "Client Staff home (Riverside demo capture)", [
    "client staff",
    "staff home",
    "day to day"
  ]),
  img("pavilion", PV, "/gallery/features/client-staff-messages.png", "Client Staff messages (Riverside demo capture)", [
    "messages",
    "inbox",
    "parent"
  ]),
  img("pavilion", PV, "/gallery/features/client-staff-memberships.png", "Client Staff memberships (Riverside demo capture)", [
    "membership",
    "roster"
  ]),
  img("pavilion", PV, "/gallery/features/client-staff-pages.png", "Client Staff pages (Riverside demo capture)", [
    "pages",
    "visitor",
    "site"
  ]),
  img("pavilion", PV, "/gallery/features/client-staff-programs.png", "Client Staff programs (Riverside demo capture)", [
    "programs",
    "enrichment"
  ]),
  img("pavilion", PV, "/gallery/features/member-hub.png", "Member portal hub (Riverside demo capture)", [
    "member",
    "portal",
    "hub",
    "family"
  ]),
  img("pavilion", PV, "/gallery/features/shms-staff-home.png", "SHMS Client Staff home", [
    "client staff",
    "school",
    "shms"
  ]),
  img("pavilion", PV, "/gallery/features/shms-staff-site.png", "SHMS Client Staff site settings", [
    "site",
    "settings",
    "pages"
  ]),
  // Reviewed 2026-11-25 (Rob allowed SHMS PTO footage with no student names or financial data):
  // events, faq and fundraising pass. The other shms-* captures show Cove card balances, prices,
  // students, Bank of America or Cove names and stay banned.
  img("pavilion", PV, "/gallery/features/shms-staff-events.png", "School PTO staff events", ["events", "calendar"]),
  img("pavilion", PV, "/gallery/features/shms-staff-faq.png", "School PTO staff FAQ", ["faq", "help", "membership"]),
  img("pavilion", PV, "/gallery/features/shms-staff-fundraising.png", "School PTO staff fundraising", [
    "fundraising",
    "volunteer"
  ]),
  img("pavilion", PV, "/gallery/features/shms-staff-help.png", "SHMS Client Staff help", ["help"]),
  img("pavilion", PV, "/gallery/features/shms-member-hub.png", "SHMS member portal hub", [
    "member",
    "portal",
    "hub"
  ]),
  img("pavilion", PV, "/gallery/features/shms-member-calendar.png", "SHMS member calendar", [
    "calendar",
    "member"
  ]),
  img("pavilion", PV, "/gallery/features/shms-member-store.png", "SHMS member store", ["store", "member"]),
  img("pavilion", PV, "/gallery/features/shms-member-help.png", "SHMS member help", ["help", "member"]),
  img("pavilion", PV, "/gallery/features/shms-member-surveys.png", "SHMS member surveys", [
    "surveys",
    "member"
  ]),
  ...CEDAR_GROVE_ASSETS.map(
    (a) => tagged(a.group, img("pavilion", PV, `/gallery/features/cedar-grove-${a.slug}-16x9.webp`, a.alt, a.keywords, "https://communityboardhq.com"))
  )
];
var FL = "https://businessrocket.ai";
var FIELDLANE_ASSETS = [
  { base: "public-home", alt: "Fieldlane Home Services homepage hero on homeservicesportal.com, with Book a visit and See services", keywords: ["marketing", "homepage", "visitor"], page: "https://homeservicesportal.com/" },
  { base: "public-services", alt: "Fieldlane services page showing HVAC, Plumbing, and Roofing on homeservicesportal.com", keywords: ["marketing", "services", "website"], page: "https://homeservicesportal.com/services" },
  { base: "public-book", alt: "Fieldlane Book a visit request form on homeservicesportal.com", keywords: ["book", "request", "website"], page: "https://homeservicesportal.com/contact/book" },
  { base: "client-portal", alt: "Fieldlane client member portal with jobs, estimates, and invoices", keywords: ["member", "portal", "jobs", "estimates", "invoices"], page: "https://homeservicesportal.com/" },
  { base: "staff-home", alt: "Fieldlane staff desk Home view for renaming the business and brand settings", keywords: ["client staff", "staff home", "brand settings"], page: "https://homeservicesportal.com/" },
  { base: "staff-jobs", alt: "Fieldlane staff desk Jobs view with the new-job form and scheduled work orders", keywords: ["client staff", "jobs", "work orders"], page: "https://homeservicesportal.com/" },
  { base: "staff-dispatch", alt: "Fieldlane staff desk Dispatch board with visit windows and technician assignment", keywords: ["client staff", "dispatch", "scheduling"], page: "https://homeservicesportal.com/" },
  { base: "integrations", alt: "Fieldlane staff Integrations page, cropped from the top, showing search settings plus Facebook and Instagram connections", keywords: ["client staff", "integrations", "facebook", "instagram"], page: "https://homeservicesportal.com/" },
  { base: "home-hero", alt: "Live Fieldlane homepage hero on homeservicesportal.com, with the headline and booking buttons", keywords: ["marketing", "homepage", "hero"], page: "https://homeservicesportal.com/" },
  { base: "home-trades-section", alt: "Fieldlane homepage local-crew section with the work van, company-stack pitch, and trades we handle", keywords: ["marketing", "homepage", "trades"], page: "https://homeservicesportal.com/" },
  { base: "services-page", alt: "Live Fieldlane services page on homeservicesportal.com with HVAC, Plumbing, and Roofing cards", keywords: ["marketing", "services", "website"], page: "https://homeservicesportal.com/services" },
  { base: "booking-form", alt: "Live Fieldlane Book a visit form on homeservicesportal.com", keywords: ["book", "request", "website"], page: "https://homeservicesportal.com/contact/book" }
];
var FIELDLANE_SITE_ASSETS = [
  { group: "marketing_site", base: "site-home", alt: "Fieldlane Home Services homepage with Book a visit and See services", keywords: ["marketing", "homepage", "visitor", "website"], page: "https://homeservicesportal.com/" },
  { group: "marketing_site", base: "site-how-it-works", alt: "Fieldlane How a visit works page: booking, visit, estimate and invoice steps", keywords: ["marketing", "how it works", "booking", "website"], page: "https://homeservicesportal.com/how-it-works" },
  { group: "member_portal", base: "site-portal-hub", alt: "Fieldlane client portal hub with visits, estimates, invoices, account and messages", keywords: ["member", "portal", "hub", "estimates", "invoices"], page: "https://homeservicesportal.com/" },
  { group: "member_portal", base: "site-portal-help", alt: "Fieldlane client portal Help with guides and support", keywords: ["member", "portal", "help"], page: "https://homeservicesportal.com/" },
  { group: "member_portal", base: "site-portal-section-jobs", alt: "Fieldlane client portal scrolled to scheduled jobs and estimates to approve", keywords: ["member", "portal", "jobs", "estimates"], page: "https://homeservicesportal.com/" },
  { group: "member_portal", base: "site-portal-section-invoices", alt: "Fieldlane client portal invoices with online payments note, My Account and Messages", keywords: ["member", "portal", "invoices", "payments"], page: "https://homeservicesportal.com/" },
  { group: "member_portal", base: "site-portal-section-messages", alt: "Fieldlane client portal My Account and Messages thread list", keywords: ["member", "portal", "messages", "account"], page: "https://homeservicesportal.com/" },
  { group: "client_staff", base: "site-staff-dispatch", alt: "Fieldlane Staff dispatch board with crew, job cards and unscheduled jobs", keywords: ["client staff", "dispatch", "scheduling", "crew"], page: "https://homeservicesportal.com/" },
  { group: "client_staff", base: "site-staff-estimates", alt: "Fieldlane Staff estimates desk with open estimates and Create invoice", keywords: ["client staff", "estimates", "quotes"], page: "https://homeservicesportal.com/" },
  { group: "client_staff", base: "site-staff-invoices", alt: "Fieldlane Staff invoices desk with open job invoices", keywords: ["client staff", "invoices", "billing"], page: "https://homeservicesportal.com/" },
  { group: "client_staff", base: "site-staff-jobs", alt: "Fieldlane Staff jobs list with status, schedule and tech assignment", keywords: ["client staff", "jobs", "work orders"], page: "https://homeservicesportal.com/" },
  { group: "client_staff", base: "site-staff-members", alt: "Fieldlane Staff members list with client accounts", keywords: ["client staff", "members", "clients"], page: "https://homeservicesportal.com/" },
  { group: "client_staff", base: "site-staff-messages", alt: "Fieldlane Staff messages inbox with chat threads and website form requests", keywords: ["client staff", "messages", "inbox"], page: "https://homeservicesportal.com/" },
  { group: "client_staff", base: "site-staff-pipeline", alt: "Fieldlane Staff pipeline board with Lead, Quoted and Won columns", keywords: ["client staff", "pipeline", "leads", "sales"], page: "https://homeservicesportal.com/" },
  { group: "client_staff", base: "site-staff-social", alt: "Fieldlane Staff social queue with fill open slots, scheduled posts and connected accounts", keywords: ["client staff", "social", "queue", "posts"], page: "https://homeservicesportal.com/" },
  { group: "client_staff", base: "site-staff-integrations", alt: "Fieldlane Staff integrations page for connecting accounts", keywords: ["client staff", "integrations", "accounts"], page: "https://homeservicesportal.com/" },
  { group: "client_staff", base: "site-staff-newsletter", alt: "Fieldlane Staff newsletter composer and send history", keywords: ["client staff", "newsletter", "email"], page: "https://homeservicesportal.com/" },
  { group: "client_staff", base: "site-staff-pages", alt: "Fieldlane Staff website pages editor", keywords: ["client staff", "pages", "website editor"], page: "https://homeservicesportal.com/" }
];
var FIELDLANE_RATIOS = ["16x9", "1x1", "4x5", "og"];
function fieldlaneVariant(url, ratio) {
  return url.replace(/-(16x9|1x1|4x5|og)\.webp$/, `-${ratio}.webp`);
}
var BUSINESSROCKET_FEATURES = [
  ...FIELDLANE_ASSETS.map(
    (a) => img("businessrocket", FL, `/gallery/fieldlane/${a.base}-16x9.webp`, a.alt, [...a.keywords], a.page)
  ),
  ...FIELDLANE_SITE_ASSETS.map(
    (a) => tagged(a.group, img("businessrocket", FL, `/gallery/fieldlane/${a.base}-16x9.webp`, a.alt, a.keywords, a.page))
  )
];
var AURAFLUX_FEATURES = [
  img("auraflux", AF, "/gallery/features/portal-01-home.png", "AuraFlux customer portal home with Peaks, Library, Analytics, Jobs, Review Queue and Channels cards", ["home", "hub", "portal", "dashboard", "af-home"]),
  img("auraflux", AF, "/gallery/features/portal-02-peaks.png", "AuraFlux Peaks source picker: YouTube, Twitch or Kick VODs with date, duration and sort filters", ["peaks", "vod", "highlights", "discovery", "twitch", "kick", "youtube", "af-peaks"]),
  img("auraflux", AF, "/gallery/features/portal-03-library-mine.png", "AuraFlux Library, Mine tab, before the first published Short", ["library", "shorts", "empty state", "af-library"]),
  img("auraflux", AF, "/gallery/features/portal-05-jobs-hub.png", "AuraFlux Jobs hub with in progress, needs attention, ready to review and completed counts plus API access", ["jobs", "production", "api", "status", "af-jobs"]),
  img("auraflux", AF, "/gallery/features/portal-06-wizard-templates.png", "AuraFlux Create a video wizard with templates such as TikTok Clutch, YouTube Deep Dive and Quick Guide", ["new job", "wizard", "templates", "spec", "af-jobs"]),
  img("auraflux", AF, "/gallery/features/portal-07-wizard-source.png", "AuraFlux job wizard from scratch: what are you making, source video picker and 9:16 output preview", ["new job", "wizard", "source video", "vod", "af-jobs"]),
  img("auraflux", AF, "/gallery/features/portal-08-wizard-format.png", "AuraFlux job wizard format, duration and where to publish: 9:16, 1:1 and 16:9 for Shorts, TikTok and Reels", ["format", "vertical", "9:16", "duration", "publish targets", "af-format"]),
  img("auraflux", AF, "/gallery/features/portal-09-wizard-tools.png", "AuraFlux job wizard production tools: captions, color grade, audio cleanup, effects and branded intro", ["edit", "captions", "effects", "audio", "branding", "af-edit"]),
  img("auraflux", AF, "/gallery/features/portal-10-wizard-publish.png", "AuraFlux job wizard publish settings with Review before publishing and optional title, description and tags", ["publish", "review gate", "metadata", "af-review"]),
  img("auraflux", AF, "/gallery/features/portal-11-jobs-active.png", "AuraFlux In Progress jobs list, empty state with Create a job", ["jobs", "in progress", "empty state", "af-jobs"]),
  img("auraflux", AF, "/gallery/features/portal-12-jobs-history.png", "AuraFlux job History, empty state before the first published job", ["jobs", "history", "empty state", "af-jobs"]),
  img("auraflux", AF, "/gallery/features/portal-13-review-queue.png", "AuraFlux Review Queue with a Short awaiting Approve and Schedule for YouTube and TikTok", ["review", "approve", "publish queue", "clip approval", "af-review"]),
  img("auraflux", AF, "/gallery/features/portal-14-review-item.png", "AuraFlux review detail with a quality score and per network publish copy for YouTube and TikTok (preview blurred)", ["review", "captions", "publish copy", "hashtags", "af-review"]),
  img("auraflux", AF, "/gallery/features/portal-15-schedule-month.png", "AuraFlux Schedule month view with the recommended Shorts to long form mix and a daily cadence plan", ["schedule", "calendar", "cadence", "creator calendar", "af-schedule"]),
  img("auraflux", AF, "/gallery/features/portal-16-schedule-upcoming.png", "AuraFlux Schedule, Upcoming tab, empty state", ["schedule", "upcoming", "publish queue", "af-schedule"]),
  img("auraflux", AF, "/gallery/features/portal-17-schedule-recurring.png", "AuraFlux Schedule assistant that drafts a 30 day publishing plan from templates and goals", ["schedule", "recurring", "assistant", "af-schedule"]),
  img("auraflux", AF, "/gallery/features/portal-18-schedule-history.png", "AuraFlux Schedule, History tab, empty state", ["schedule", "history", "af-schedule"]),
  img("auraflux", AF, "/gallery/features/portal-19-schedule-mine.png", "AuraFlux My Schedule with preferred publish slots for YouTube, TikTok and Instagram", ["schedule", "publish times", "youtube", "tiktok", "instagram", "af-schedule"]),
  img("auraflux", AF, "/gallery/features/portal-20-templates.png", "AuraFlux My Templates, empty state for reusable job configurations", ["templates", "recurring", "empty state", "af-templates"]),
  img("auraflux", AF, "/gallery/features/portal-21-analytics.png", "AuraFlux Analytics across YouTube, TikTok and Instagram with lifetime channel totals (values blurred)", ["analytics", "views", "engagement", "af-analytics"]),
  img("auraflux", AF, "/gallery/features/portal-23-billing.png", "AuraFlux Billing and Brands with VOD hours used, brand list and plan upgrade (prices blurred)", ["billing", "plan", "vod hours", "brands", "af-billing"]),
  img("auraflux", AF, "/gallery/features/portal-24-settings.png", "AuraFlux Settings hub with account, brand, source channels, social accounts, team and API health", ["settings", "integrations", "team", "api health", "af-settings"]),
  img("auraflux", AF, "/gallery/features/portal-25-settings-brand.png", "AuraFlux Brand settings for brand name, logo and intro and outro cards", ["brand", "logo", "intro", "outro", "af-brand"]),
  img("auraflux", AF, "/gallery/features/portal-26-settings-channels.png", "AuraFlux My Channels for Twitch, Kick and YouTube source channels", ["channels", "twitch", "kick", "youtube", "sources", "af-channels"]),
  img("auraflux", AF, "/gallery/features/portal-27-settings-social.png", "AuraFlux My Social Accounts to publish to YouTube, TikTok and Instagram with first party OAuth", ["social", "publish", "oauth", "youtube", "tiktok", "instagram", "af-social-accounts"]),
  img("auraflux", AF, "/gallery/features/portal-28-support.png", "AuraFlux Support with the Assist chat and documentation guides", ["support", "assist", "help", "docs", "af-support"])
];
function isMarketingSafePavilionProof(img2) {
  return !isBannedPavilionMarketingSource(`${img2.url} ${img2.alt} ${img2.keywords.join(" ")}`);
}
var FEATURE_PROOF_IMAGES = [
  ...PAVILION_FEATURES.filter(isMarketingSafePavilionProof),
  ...BUSINESSROCKET_FEATURES,
  ...AURAFLUX_FEATURES
];
var FEATURE_PROOF_PATH = /\/gallery\/(features\/[a-z0-9._-]+\.(jpe?g|png|webp)|clients\/[a-z0-9._/-]+\.(jpe?g|png)|demo\/br\/[a-z0-9._-]+\.(jpe?g|png)|fieldlane\/[a-z0-9._-]+\.webp)$/i;
function featureProofBrandForDomain(domain) {
  const host = domain.replace(/^www\./i, "").toLowerCase();
  if (host === "onpavilion.com" || host === "pavilion" || host.endsWith(".onpavilion.com")) return "pavilion";
  if (host === "businessrocket.ai" || host === "businessrocket" || host.endsWith(".businessrocket.ai")) {
    return "businessrocket";
  }
  if (host === "auraflux.co" || host === "auraflux" || host.endsWith(".auraflux.co")) return "auraflux";
  return null;
}
function featureProofForBrand(brand) {
  return FEATURE_PROOF_IMAGES.filter((i) => i.brand === brand).filter((i) => {
    if (brand !== "pavilion") return true;
    return isMarketingSafePavilionProof(i);
  });
}
function featureProofByGroup(brand, group) {
  return featureProofForBrand(brand).filter((i) => i.group === group);
}
function featureProofPreferUrls(brand, topic) {
  const t = topic.toLowerCase();
  const list = featureProofForBrand(brand);
  const scored = list.map((img2, index) => {
    const hay = `${img2.alt} ${img2.keywords.join(" ")} ${img2.url}`.toLowerCase();
    const hits = img2.keywords.filter((k) => t.includes(k.toLowerCase()) || hay.includes(k.toLowerCase())).length;
    const extra = t.split(/[^a-z0-9]+/).filter((w) => w.length > 3 && hay.includes(w)).length;
    return { url: img2.url, score: hits * 10 + extra, index };
  });
  return scored.sort((a, b) => b.score - a.score || a.index - b.index).map((s) => s.url);
}
function nextFeatureProofImage(brand, topic, excludeUrls = [], keyOf, blockedKeys = []) {
  const blocked = new Set(blockedKeys);
  const list = featureProofForBrand(brand).filter((i) => !blocked.has(keyOf(i.url)));
  if (!list.length) return null;
  const lastUsed = /* @__PURE__ */ new Map();
  excludeUrls.map((u) => u.trim()).filter(Boolean).forEach((u, n) => lastUsed.set(keyOf(u), n));
  const rank = new Map(featureProofPreferUrls(brand, topic).map((u, n) => [keyOf(u), n]));
  return [...list].sort((a, b) => {
    var _a, _b, _c, _d;
    const ua = (_a = lastUsed.get(keyOf(a.url))) != null ? _a : -1;
    const ub = (_b = lastUsed.get(keyOf(b.url))) != null ? _b : -1;
    return ua - ub || ((_c = rank.get(keyOf(a.url))) != null ? _c : 0) - ((_d = rank.get(keyOf(b.url))) != null ? _d : 0);
  })[0] || null;
}

// src/ai/gallery-catalog.ts
function sourceForGroup(group) {
  if (group === "brand_staff" || group === "client_staff" || group === "member") return "site_ui";
  if (group === "client_site" || group === "marketing_site") return "site_ui";
  if (group === "demo") return "ai_gallery";
  return "site_ui";
}
function enrichGalleryItem(base) {
  return __spreadProps(__spreadValues({}, base), {
    source: sourceForGroup(base.group),
    aspectRatio: "16:9",
    visualDescription: base.alt.slice(0, 160) || `${base.group} product screenshot`,
    tags: base.keywords.slice()
  });
}
function groupForFeature(img2) {
  if (img2.group === "member_portal") return "member";
  if (img2.group === "client_staff" || img2.group === "marketing_site") return img2.group;
  const hay = `${img2.alt} ${img2.keywords.join(" ")} ${img2.url}`.toLowerCase();
  if (/client staff|staff-(home|jobs|dispatch|estimates|invoices|pipeline|messages|members|access|board|brand|pages|content|site|nav|faq|membership|tiers|help|newsletter|social|payments)|shms-staff|membership|programs|pages|messages|events/.test(hay)) {
    return "client_staff";
  }
  if (/\b(member|portal|hub|family)\b/.test(hay) && !/staff/.test(hay)) return "member";
  if (/marketing|homepage|visitor|website|site page|public-(home|services|book)|home-(hero|trades)|services-page|booking-form/.test(hay)) {
    return "marketing_site";
  }
  if (/\/gallery\/demo\//.test(img2.url) || /demo\.businessrocket/.test(img2.page)) return "demo";
  if (/brand staff|staff-pavilion|staff-af|social queue|seo|outbound|blog|ads|scorecard/.test(hay)) {
    return "brand_staff";
  }
  return "marketing_site";
}
function idFromUrl(url) {
  try {
    const u = new URL(url);
    return u.pathname.replace(/^\/+|\/+$/g, "").replace(/\//g, "__") || "item";
  } catch (e) {
    return url.replace(/[^a-z0-9]+/gi, "_").slice(0, 80);
  }
}
function fromFeature(img2) {
  const group = groupForFeature(img2);
  return enrichGalleryItem({
    id: idFromUrl(img2.url),
    url: img2.url,
    alt: img2.alt,
    page: img2.page,
    group,
    keywords: img2.keywords.slice()
  });
}
function fromClient(img2) {
  return enrichGalleryItem({
    id: idFromUrl(img2.url),
    url: img2.url,
    alt: img2.alt,
    page: img2.page,
    group: "client_site",
    keywords: img2.keywords.slice()
  });
}
function galleryCatalogFor(input) {
  var _a, _b;
  const domain = (input.domain || "").replace(/^www\./i, "").toLowerCase();
  const workspaceId = (input.workspaceId || "").trim().toLowerCase();
  const brand = (_b = (_a = input.brand) != null ? _a : domain ? featureProofBrandForDomain(domain) : null) != null ? _b : workspaceId === "br" || workspaceId === "businessrocket" ? "businessrocket" : workspaceId === "pavilion" || workspaceId === "onpavilion" ? "pavilion" : workspaceId === "auraflux" || workspaceId === "af" ? "auraflux" : null;
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const push = (item) => {
    const key = item.url.split("?")[0].toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(item);
  };
  if (brand) {
    for (const img2 of featureProofForBrand(brand)) push(fromFeature(img2));
  }
  if (!brand) {
    if (domain) {
      for (const img2 of clientSiteProofForDomain(domain)) push(fromClient(img2));
    }
    if (workspaceId) {
      for (const img2 of clientSiteProofForWorkspace(workspaceId)) push(fromClient(img2));
    }
  }
  return brand ? out.filter((item) => item.group !== "client_site" && !isClientSiteAssetUrl(item.url)) : out;
}
function galleryItemByUrl(url, input) {
  const key = url.split("?")[0].toLowerCase();
  return galleryCatalogFor(input).find((i) => i.url.split("?")[0].toLowerCase() === key) || null;
}
function isGalleryUrlAllowed(url, input) {
  return Boolean(galleryItemByUrl(url, input));
}
function galleryGroups() {
  return ["brand_staff", "client_staff", "member", "marketing_site", "client_site", "demo"];
}
function galleryGroupLabel(group) {
  switch (group) {
    case "brand_staff":
      return "Brand Staff";
    case "client_staff":
      return "Client Staff";
    case "member":
      return "Member portal";
    case "marketing_site":
      return "Marketing site";
    case "client_site":
      return "Client site";
    case "demo":
      return "Demo";
    default:
      return group;
  }
}
function galleryCatalogSize() {
  return FEATURE_PROOF_IMAGES.length + CLIENT_SITE_PROOF_IMAGES.length;
}

export {
  CLIENT_PORTFOLIO_MIRROR_URLS,
  CLIENT_SITE_PROOF_IMAGES,
  isClientSiteAssetUrl,
  CLIENT_SITE_PROOF_PATH,
  clientSiteProofForDomain,
  clientSiteProofForWorkspace,
  clientSiteProofPreferUrls,
  nextClientSiteProofImage,
  FEATURE_PROOF_GROUPS,
  FIELDLANE_RATIOS,
  fieldlaneVariant,
  FEATURE_PROOF_IMAGES,
  FEATURE_PROOF_PATH,
  featureProofBrandForDomain,
  featureProofForBrand,
  featureProofByGroup,
  featureProofPreferUrls,
  nextFeatureProofImage,
  galleryCatalogFor,
  galleryItemByUrl,
  isGalleryUrlAllowed,
  galleryGroups,
  galleryGroupLabel,
  galleryCatalogSize
};
