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
function isPageOrRouteLabel(title, surface) {
  const raw = title.replace(/\s+/g, " ").trim();
  const t = norm(raw);
  if (!t || raw.length > 60) return false;
  const words = t.split(" ").filter(Boolean);
  if (words.length > 6) return false;
  const s = norm(surface || "");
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
    solution: "Business Rocket builds a branded marketing site on their domain with clear offers and conversion paths.",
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
    id: "br-client-staff-home",
    brand: "businessrocket",
    title: "Client Staff home",
    problem: "Boards and ops teams do not know which workspace to open first across mail, families, and the site.",
    solution: "One Staff desk for inbox, membership, programs, payments, the website, and help docs.",
    offerPath: "/contact",
    visualHint: "Staff desk with coffee and a notebook, large monitor facing away from the camera, keyboard in soft focus, no screen glow toward the lens",
    surface: "Client Staff"
  },
  {
    id: "br-staff-messages",
    brand: "businessrocket",
    title: "Portal messages desk",
    problem: "Parent or customer questions sit in personal inboxes the team never sees together.",
    solution: "Messages in Client Staff send notes to one person or a cohort and land in the portal inbox.",
    offerPath: "/contact",
    visualHint: "Office worker typing on a keyboard, phone face-down beside a closed laptop, warm office light, no screen facing the camera",
    surface: "Client Staff Messages"
  },
  {
    id: "br-staff-memberships",
    brand: "businessrocket",
    title: "Membership roster",
    problem: "Teams chase who paid or joined across spreadsheets and lose follow-up.",
    solution: "Membership roster inside Client Staff with lookup, tiers, and outreach from one desk.",
    offerPath: "/contact",
    visualHint: "Hands sorting printed roster sheets on a desk next to a closed laptop, pen and coffee mug, no screen facing the camera",
    surface: "Client Staff Memberships"
  },
  {
    id: "br-staff-pages",
    brand: "businessrocket",
    title: "Visitor page builder",
    problem: "Volunteer boards cannot update visitor pages without waiting on a developer.",
    solution: "Compose visitor pages in Staff with drag sections for hero, text, and calls to action.",
    offerPath: "/contact",
    visualHint: "Hands on a keyboard and notebook at a desk, monitor turned away from the camera, soft natural light",
    surface: "Client Staff Pages"
  },
  {
    id: "br-staff-programs",
    brand: "businessrocket",
    title: "Programs and attendance",
    problem: "Class rosters and attendance live in separate spreadsheets that drift from the public catalog.",
    solution: "Programs workspace for catalog, roster, attendance, and class nights in Client Staff.",
    offerPath: "/contact",
    visualHint: "Shop or classroom desk with a printed calendar, closed laptop, and tool or hard hat, no screen facing the camera",
    surface: "Client Staff Programs"
  },
  {
    id: "br-staff-events",
    brand: "businessrocket",
    title: "Events desk",
    problem: "Event pages go stale while registration lives somewhere else.",
    solution: "Create, edit, and cancel events in Client Staff so the public site and check-in stay aligned.",
    offerPath: "/contact",
    visualHint: "Event planning desk with printed invites and a tablet lying face-down, person reviewing paper, warm indoor light",
    surface: "Client Staff Events"
  },
  {
    id: "br-managed-seo",
    brand: "businessrocket",
    title: "Managed SEO desk",
    problem: "Search problems stay buried until rankings slip for weeks.",
    solution: "Business Rocket runs SEO from Staff with Search Console health and Approve site-fix tickets.",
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

export {
  isPageOrRouteLabel,
  capabilityTopic,
  capabilitiesForBrand,
  pageRouteCapabilityTitles,
  capabilityBrandForWorkspace,
  findCapabilityByTopic,
  preferCapabilityOfferUrls
};
