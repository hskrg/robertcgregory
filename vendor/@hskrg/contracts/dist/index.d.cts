export { FORGOT_PASSWORD_CONFIRMATION, SESSION_EXPIRED_MESSAGE, SIGN_IN_CONTRACT, SIGN_IN_FAILED_MESSAGE, SIGN_IN_SESSION_SECONDS, SafeReturnToOptions, SignInBrandId, SignInRole, landingAfterSignIn, loginPath, safeReturnTo, signInHeading } from './sign-in.cjs';
export { ENTERPRISE_SUPERADMIN_EMAILS, EnterpriseSuperadminEmail, isEnterpriseSuperadminEmail, isSuperadminEmail, normalizeEmail, parseEmailList, parseSuperadminEmails } from './staff-roles-emails.cjs';

/**
 * ads.v1: pure Staff Ads policy shared by every brand.
 * No provider calls, env, or persistence. Brand adapters own OAuth, tokens,
 * Marketing API / Google Ads transport, and Staff routes.
 */
declare const ADS_CONTRACT_VERSION: "ads.v1";
type AdsPlatform = 'meta' | 'google_ads';
type AdsCampaignLiveStatus = 'on' | 'off' | 'unknown';
/** Normalize provider status strings for Staff On/Off switches. */
declare function adsCampaignIsOn(platform: AdsPlatform, status: string): boolean;
declare function adsCampaignLiveStatus(platform: AdsPlatform, status: string): AdsCampaignLiveStatus;
/** Next status token to send when toggling On/Off. */
declare function adsToggleNextStatus(platform: AdsPlatform, currentlyOn: boolean): string;
declare function adsLeadCount(actions: Array<{
    action_type?: string;
    value?: string | number;
}> | null | undefined): number;
declare function adsCostPerLead(spend: number, leads: number): number | null;
type MetaLeadAdDraftInput = {
    campaignName: string;
    adSetName: string;
    adName: string;
    dailyBudget: number;
    latitude: number;
    longitude: number;
    radiusKm: number;
    ageMin: number;
    ageMax: number;
    websiteUrl: string;
    imageUrl: string;
    primaryText: string;
    headline: string;
    description?: string;
    ctaType?: string;
    formName?: string;
    privacyPolicyUrl?: string;
    introHeadline?: string;
    introDescription?: string;
    thankYouHeadline?: string;
    thankYouDescription?: string;
    pageId?: string;
    publish?: boolean;
};
type GoogleSearchAdDraftInput = {
    campaignName: string;
    adGroupName: string;
    adName?: string;
    dailyBudget: number;
    /** ISO 3166-1 alpha-2 country for language/geo fallback when no lat/lng. */
    countryCode?: string;
    latitude?: number;
    longitude?: number;
    /** Miles for Google proximity (Google uses miles; Meta uses km). */
    radiusMiles?: number;
    finalUrl: string;
    path1?: string;
    path2?: string;
    headlines: string[];
    descriptions: string[];
    keywords: string[];
    publish?: boolean;
};
type AdsDraftProblem = {
    field: string;
    message: string;
};
/** Validate Meta Instant Form lead draft before the Marketing API is called. */
declare function validateMetaLeadAdDraft(input: MetaLeadAdDraftInput): AdsDraftProblem[];
/** Validate Google Search RSA draft before the Google Ads API is called. */
declare function validateGoogleSearchAdDraft(input: GoogleSearchAdDraftInput): AdsDraftProblem[];
/** Micros from major currency units (e.g. 18.00 → 18_000_000). */
declare function adsDollarsToMicros(amount: number): number;
/** Cents from major currency units (e.g. 18.00 → 1800). */
declare function adsDollarsToCents(amount: number): number;

/**
 * buyer-editor.v1
 * Shared page, block, nav, and theme rules for a buyer-owned Next.js site.
 * Brands own the Staff UI and the database. This file owns validation.
 */
declare const BUYER_EDITOR_CONTRACT: "buyer-editor.v1";
declare const PAGE_TEMPLATES: readonly [{
    readonly id: "home";
    readonly label: "Home";
}, {
    readonly id: "service";
    readonly label: "Service";
}, {
    readonly id: "location";
    readonly label: "Location";
}, {
    readonly id: "bio";
    readonly label: "Bio / team";
}, {
    readonly id: "article";
    readonly label: "Article";
}, {
    readonly id: "landing";
    readonly label: "Landing page";
}, {
    readonly id: "contact";
    readonly label: "Contact";
}, {
    readonly id: "legal";
    readonly label: "Legal";
}];
type PageTemplateId = (typeof PAGE_TEMPLATES)[number]['id'];
declare const CORE_BLOCKS: readonly ["hero", "features", "pricing", "faq", "testimonials", "cta", "richText", "form"];
type CoreBlockId = (typeof CORE_BLOCKS)[number];
declare const NAV_ZONES: readonly ["header", "footer", "mobile"];
type NavZone = (typeof NAV_ZONES)[number];
type BuyerWarning = {
    level: 'block' | 'warn';
    message: string;
};
type BuyerSection = {
    id?: string;
    sectionType: string;
    data: Record<string, unknown>;
    sortOrder: number;
    active: boolean;
};
/** Safe http(s) or site-relative paths only. Blocks javascript:, data:, vbscript:, and other schemes. */
declare function isSafeHref(raw: unknown): boolean;
declare function sanitizeHref(raw: unknown, max?: number): {
    ok: true;
    href: string;
} | {
    ok: false;
    error: string;
};
declare const BUYER_THEME_COLOR_ALLOWLIST: readonly ["#00274d", "#1a6bb5", "#ff6600", "#1a1a1a", "#ffffff", "#f6f3ee", "#0f766e", "#14532d"];
declare const BUYER_FONT_SANS_ALLOWLIST: readonly ["Plus Jakarta Sans, system-ui, sans-serif", "Inter, system-ui, sans-serif", "Source Sans 3, system-ui, sans-serif", "IBM Plex Sans, system-ui, sans-serif", "system-ui, sans-serif"];
declare function isBuyerThemeColor(raw: unknown): boolean;
declare function isBuyerFontSans(raw: unknown): boolean;
declare function sanitizeTheme(raw: unknown): {
    ok: true;
    theme: {
        logoUrl: string;
        colorPrimary: string;
        colorDark: string;
        colorAccent: string;
        colorSoft: string;
        fontSans: string;
        space: string;
        radius: string;
    };
} | {
    ok: false;
    error: string;
};
declare function isPageTemplate(value: string): value is PageTemplateId;
declare function isCoreBlock(value: string): value is CoreBlockId;
declare function normalizeSlug(raw: string): string;
declare function slugError(slug: string, template: PageTemplateId): string | null;
declare function emptyBlock(type: CoreBlockId): Record<string, unknown>;
declare function starterSections(template: PageTemplateId): BuyerSection[];
declare function sanitizeBlock(type: string, raw: unknown): {
    ok: true;
    data: Record<string, unknown>;
} | {
    ok: false;
    error: string;
};
declare function contrastRatio(foreground: string, background: string): number | null;
declare function buyerWarnings(sections: BuyerSection[], theme?: {
    colorPrimary?: string;
    colorSoft?: string;
}): BuyerWarning[];
declare function hasBlockingWarning(warnings: BuyerWarning[]): boolean;

declare const PROGRAM_MODULE_CONTRACT_VERSION: "programs.v1";
declare const PROGRAM_MODULE_CAPABILITY: {
    readonly catalog: "programs.catalog";
    readonly rollingEnrollment: "programs.rolling_enrollment";
    readonly expressCheckout: "programs.express_checkout";
    readonly roster: "programs.roster";
};
type ProgramModuleCapability = (typeof PROGRAM_MODULE_CAPABILITY)[keyof typeof PROGRAM_MODULE_CAPABILITY];
type ProgramModuleContract = {
    version: typeof PROGRAM_MODULE_CONTRACT_VERSION;
    capabilities: ProgramModuleCapability[];
};
type RollingEnrollmentPolicy = {
    pricing: 'remaining_sessions';
    sessionCutoff: 'class_end';
    /** Customer-configured IANA timezone; HSKRG does not assume a school locale. */
    timeZone: string;
};
declare const PROGRAM_MODULE_CONTRACTS: {
    'site.programs': {
        version: "programs.v1";
        capabilities: ("programs.catalog" | "programs.rolling_enrollment")[];
    };
    'portal.programs': {
        version: "programs.v1";
        capabilities: "programs.express_checkout"[];
    };
    'staff.programs': {
        version: "programs.v1";
        capabilities: "programs.roster"[];
    };
};
type ProgramModuleContractId = keyof typeof PROGRAM_MODULE_CONTRACTS;
declare function programModuleContract(id: ProgramModuleContractId): ProgramModuleContract;

declare const HSKRG_CONTRACTS_VERSION: "1.0.0";
declare const MODULE_CATALOG_VERSION: "modules.v1";
/**
 * Holdco brands. 'rcg' (robertcgregory.com, PLAT-577) is a brand with its own brand Staff and no
 * customer website builds, so only its own rcg.* modules list it.
 */
declare const MODULE_PRODUCTS: readonly ["pavilion", "businessrocket", "auraflux", "rcg"];
type ModuleProduct = (typeof MODULE_PRODUCTS)[number];
declare const MODULE_SURFACES: readonly ["website", "portal", "staff", "connect", "platform"];
type ModuleSurface = (typeof MODULE_SURFACES)[number];
declare const MODULE_GROUPS: readonly ["website", "portal", "staff", "commerce", "comms", "finance", "connect", "platform"];
type ModuleGroup = (typeof MODULE_GROUPS)[number];
declare const PRODUCT_MODULE_IDS: readonly ["site.home", "site.marketing_pages", "site.programs", "site.events", "site.fundraising", "site.retail", "site.membership_public", "site.signups", "site.surveys", "site.donate", "site.p2p", "site.custom_pages", "site.blog", "portal.family", "portal.membership", "portal.messages", "portal.community", "portal.raise", "portal.store_card", "portal.programs", "staff.membership", "staff.members", "staff.messages", "staff.community", "staff.events", "staff.signups", "staff.programs", "staff.cms", "staff.pages", "staff.brand", "staff.blog", "staff.comms", "staff.newsletter", "staff.retail", "staff.discounts", "staff.pos", "staff.finance", "staff.budget", "staff.expenses", "staff.timesheets", "staff.tax", "staff.check_in", "staff.directory_print", "staff.sms", "staff.help", "connect.legacyCms", "connect.square", "connect.square_ach", "connect.plaid", "connect.gmail", "connect.twilio", "platform.trial", "platform.fleet", "rcg.pool", "rcg.email_outbound", "rcg.roles", "rcg.community", "rcg.social_extras", "br.scheduling", "br.invoices", "br.crm_pipeline", "br.client_portal", "af.overview", "af.customers", "af.users", "af.support", "af.sms", "af.phone", "af.chat", "af.crm", "af.permissions", "af.site", "af.content", "af.jobs", "af.review", "af.generate", "af.canva"];
type ProductModuleId = (typeof PRODUCT_MODULE_IDS)[number];
type ProductModuleDef = {
    id: ProductModuleId;
    label: string;
    group: ModuleGroup;
    surfaces: ModuleSurface[];
    products: ModuleProduct[];
    requires?: ProductModuleId[];
    summary: string;
    codeHints?: string[];
    contract?: ProgramModuleContract;
};
declare const MODULE_CATALOG: ProductModuleDef[];
declare const MODULE_GROUP_LABEL: Record<ModuleGroup, string>;
type ModulePreset = {
    id: string;
    label: string;
    product: ModuleProduct;
    modules: ProductModuleId[];
    notes?: string;
    /**
     * Listing-baseline brand pack this preset clones (pages, copy, role cards, modules) with the
     * customer's name swapped in. Intake passes it as `brandPack` so organizations.brand_pack_slug
     * is recorded on the tenant. Slug is the pack key, not a host.
     */
    brandPackSlug?: string;
};
declare const MODULE_PRESET_PAVILION_DEMO: ModulePreset;
/** Never provisioned onto a brand customer: legacy CMS is the original school customer only; fleet is the brand owner console. */
declare const CUSTOMER_EXCLUDED_MODULES: readonly ProductModuleId[];
declare const MODULE_PRESET_PAVILION_CUSTOMER: ModulePreset;
declare const MODULE_PRESET_DEDICATED_SCHOOL: ModulePreset;
declare const MODULE_PRESET_BR_STARTER: ModulePreset;
declare const MODULE_PRESET_AF_STARTER: ModulePreset;
/** Marketplace App SKUs: Flippa / IndieMaker live deploys. Engine retained; fresh niche domain only. */
declare const MODULE_PRESET_FLIPPA_LEAD_SITE: ModulePreset;
declare const MODULE_PRESET_FLIPPA_TRADES_OS: ModulePreset;
declare const MODULE_PRESET_FLIPPA_MEMBERSHIP: ModulePreset;
declare const MODULE_PRESET_FLIPPA_PROGRAMS: ModulePreset;
declare const MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER: ModulePreset;
declare const MODULE_PRESET_FLIPPA_RETAIL: ModulePreset;
declare const MODULE_PRESET_FLIPPA_FUNDRAISING: ModulePreset;
declare const MODULE_PRESET_FLIPPA_SCHOOL_FULL: ModulePreset;
/** Intake presets cloned from the listing-baseline packs (`listing-baseline-v1`). Not marketplace SKUs. */
declare const MODULE_PRESET_CEDAR_GROVE: ModulePreset;
declare const MODULE_PRESET_FIELDLANE: ModulePreset;
/** Intake presets that clone a listing-baseline pack. */
declare const LISTING_BASELINE_PRESETS: readonly ModulePreset[];
declare const FLIPPA_MARKETPLACE_PRESETS: readonly ModulePreset[];
declare function isMarketplaceAppPreset(id: string): boolean;
/** Private trial hosts use the same starter set as Pavilion customer builds. */
declare const MODULE_PRESET_PAVILION_TRIAL: ModulePreset;
declare const MODULE_PRESETS: ModulePreset[];
/** Brand pack a preset clones, or null when it has none or belongs to another brand. */
declare function brandPackForPreset(presetId: string | null | undefined, product?: ModuleProduct): string | null;
declare function modulesForProduct(product: ModuleProduct): ProductModuleDef[];
declare function moduleById(id: ProductModuleId): ProductModuleDef | undefined;
declare function isModuleEnabled(enabled: readonly ProductModuleId[] | Set<ProductModuleId>, id: ProductModuleId): boolean;
declare function sanitizeEnabledModules(enabled: ProductModuleId[]): ProductModuleId[];
declare function customerProvisionModules(enabled: ProductModuleId[]): ProductModuleId[];

/** 'none': the brand sells no customer builds (RCG). */
type CustomerDeliveryModel = 'website-suite' | 'video-workspace' | 'none';
/** AuraFlux customers never get Brand Lite, even with the full marketing add-on. */
type CustomerBrandLiteEntitlement = 'included' | 'none';
type CustomerMarketingEntitlement = {
    deliveryModel: CustomerDeliveryModel;
    brandLite: CustomerBrandLiteEntitlement;
    fullMarketing: 'paid-add-on';
};
declare const CUSTOMER_MARKETING_ENTITLEMENTS: Record<ModuleProduct, CustomerMarketingEntitlement>;
/** False for a brand with no customer builds (RCG): nothing may be provisioned for it. */
declare function sellsCustomerBuilds(product: ModuleProduct): boolean;
declare function supportsCustomerWebsiteBuild(product: ModuleProduct): boolean;
/** The add-on argument stays for callers; it never grants Brand Lite on its own. */
declare function customerBrandLiteIncluded(product: ModuleProduct, _fullMarketingAddOn: boolean): boolean;

type ContractValidationIssue = {
    path: string;
    message: string;
};
type ContractValidationResult<T> = {
    success: true;
    data: T;
} | {
    success: false;
    issues: ContractValidationIssue[];
};
declare class ContractValidationError extends TypeError {
    readonly issues: ContractValidationIssue[];
    constructor(contract: string, issues: ContractValidationIssue[]);
}
declare function safeParse<T>(parser: (value: unknown) => T, value: unknown): ContractValidationResult<T>;
declare function isRecord(value: unknown): value is Record<string, unknown>;

type BuildApiCatalogItem = Pick<ProductModuleDef, 'id' | 'label' | 'group'> & {
    contract: ProgramModuleContract | null;
};
type BuildApiResponse = {
    ok: true;
    contractVersion: typeof HSKRG_CONTRACTS_VERSION;
    catalogVersion: typeof MODULE_CATALOG_VERSION;
    host: string;
    product: ModuleProduct;
    surface: 'brand' | 'customer';
    channel: string;
    buildId: string | null;
    organizationId: string | null;
    organization: {
        id: string;
        name: string | null;
        slug: string | null;
        brandPackSlug: string | null;
    } | null;
    modules: ProductModuleId[];
    catalog: BuildApiCatalogItem[];
};
type ProvisionRequestPayload = {
    product: ModuleProduct;
    customerName: string;
    slug?: string;
    adminEmail: string;
    password?: string;
    firstName?: string;
    lastName?: string;
    adminTitle?: string;
    websiteUrl?: string;
    pitch: string;
    modulePresetId?: string;
    /** Brand pack to clone onto the tenant. Defaults to the preset's `brandPackSlug`. */
    brandPack?: string;
    modules: ProductModuleId[];
    /** Build without emailing the customer; Brand Staff sends the welcome after review. */
    deferWelcome?: boolean;
};
type ProvisionSuccessPayload = {
    ok: true;
    contractVersion: typeof HSKRG_CONTRACTS_VERSION;
    catalogVersion: typeof MODULE_CATALOG_VERSION;
    product: ModuleProduct;
    orgId: string;
    slug: string;
    tempHost: string;
    modules: ProductModuleId[];
    modulePresetId: string | null;
    liteBrand: {
        jobId: string;
        status: 'queued' | 'running' | 'succeeded' | 'failed';
        visualApplied: boolean;
        strategyKitId: string | null;
        sourceUrl: string | null;
    };
    warnings: string[];
    next: string;
};
type ProvisionCatalogPayload = {
    ok: true;
    contractVersion: typeof HSKRG_CONTRACTS_VERSION;
    catalogVersion: typeof MODULE_CATALOG_VERSION;
    product: ModuleProduct;
    customerWebsiteBuilds: boolean;
    customerMarketing: CustomerMarketingEntitlement;
    catalog: ProductModuleDef[];
    groups: Record<ModuleGroup, string>;
    presets: Array<{
        id: string;
        label: string;
        product: ModuleProduct;
        modules: ProductModuleId[];
        notes?: string;
        brandPackSlug?: string;
    }>;
    defaultPresetId: string | null;
    defaultModules: ProductModuleId[];
};
declare function parseProvisionRequest(value: unknown): ProvisionRequestPayload;
declare function safeParseProvisionRequest(value: unknown): ContractValidationResult<ProvisionRequestPayload>;
declare function parseBuildApiResponse(value: unknown): BuildApiResponse;
declare function safeParseBuildApiResponse(value: unknown): ContractValidationResult<BuildApiResponse>;

/**
 * Blog theme clusters: one hub (the pillar) plus supporting spokes. Shared by the weekly
 * writer, Staff, and each brand's related-articles block. This is not Pavilion's four
 * standing pillars (BLOG_PILLARS), which posts are still tagged with. Pure, no I/O.
 */
declare const BLOG_CLUSTER_MIN_POSTS = 4;
declare const BLOG_CLUSTER_MAX_POSTS = 6;
type BlogClusterRole = 'hub' | 'spoke';
type BlogClusterPost = {
    role: BlogClusterRole;
    /** Writing and publishing order. 1 is the hub; spoke N is position N + 1. */
    position: number;
    /** The search phrase or pain this post answers. */
    query: string;
    /** Where the query came from. Only Search Console ideas are marked planned. */
    source: 'search-console' | 'brand-kit' | 'checklist';
    angle: string;
    /** Hub: about 3 core keywords. Spoke: 3 to 5 long-tail keywords. */
    keywords: string[];
    /** Spokes: a quick win for the reader. */
    tip?: string;
    /** Hub: how the post leads readers to evaluate the offer. */
    conversionRole?: string;
    /** Set once the post is written. */
    slug?: string;
};
type BlogClusterLink = {
    from: number;
    to: number;
    kind: 'up' | 'across' | 'down';
};
type BlogCluster = {
    id: string;
    theme: string;
    createdAt: string;
    posts: BlogClusterPost[];
    links: BlogClusterLink[];
};
/** What one saved post remembers about its theme. */
type BlogPostCluster = {
    clusterId: string;
    theme: string;
    role: BlogClusterRole;
    position: number;
    total: number;
};
/** Spokes link up to the hub and across in sequence; the hub links down to every spoke. */
declare function blogClusterLinkPlan(total: number): BlogClusterLink[];
declare function blogPostClusterRef(cluster: BlogCluster, position: number): BlogPostCluster | undefined;
declare function blogClusterLabel(ref: BlogPostCluster): string;
type Clustered = {
    slug: string;
    cluster?: BlogPostCluster | null;
};
/**
 * Related articles: posts from the same theme first (in set order), then the caller's own
 * order (Pavilion keeps its same-category preference by sorting `posts` that way).
 */
declare function preferClusterSiblings<T extends Clustered>(posts: readonly T[], current: Clustered, limit: number): T[];

declare const BLOG_DRAFT_CONTRACT_VERSION: "blog-draft.v1";
type BlogDraftSection = {
    heading: string;
    body: string;
};
type BlogDraftFaq = {
    question: string;
    answer: string;
};
/**
 * Pavilion content pillars. Only Pavilion Brand Staff requires exactly one.
 * Business Rocket and AuraFlux do not use this vocabulary; pass requirePillar false.
 */
declare const BLOG_PILLARS: readonly [{
    readonly id: "strategic-leadership";
    readonly name: "Strategic Leadership & Stack Audits";
    readonly audience: "Board chairs, treasurers, tool consolidation";
    readonly focus: "Tech audits, financial continuity, Square merchant setups, eliminating tool sprawl.";
    readonly keywords: readonly ["PTO tech stack audit", "booster club treasurer handoff", "school non-profit merchant setup"];
}, {
    readonly id: "parent-experience";
    readonly name: "Parent Experience & Conversion";
    readonly audience: "Enrolled families, volunteer chairs";
    readonly focus: "Reducing app fatigue, mobile checkout optimization, family portals, shift signup conversion.";
    readonly keywords: readonly ["school parent app fatigue", "PTO mobile volunteer signup", "family portal user experience"];
}, {
    readonly id: "regional-authority";
    readonly name: "Regional & District Authority";
    readonly audience: "Hyper-local PTOs and regional groups";
    readonly focus: "District-specific compliance, regional community standards, localized multi-school coordination.";
    readonly keywords: readonly ["Fairfax County PTO technology guidelines", "regional booster club management"];
}, {
    readonly id: "tactical-how-to";
    readonly name: "Tactical How-To & Action Checklists";
    readonly audience: "Incoming committee chairs";
    readonly focus: "Step-by-step administrative guides, June officer handoff workflows, roster migration.";
    readonly keywords: readonly ["fall PTO dues checklist", "June PTO officer handoff guide", "migrating spreadsheets to portal"];
}];
type BlogPillarId = (typeof BLOG_PILLARS)[number]['id'];
declare function isBlogPillarId(value: unknown): value is BlogPillarId;
/** Pavilion is the only product that runs a fixed pillar strategy in shared contracts. */
declare function productRequiresBlogPillar(product: string): boolean;
/** Pillars to inject into the blog writer. Empty for BR/AF. */
declare function blogPillarsForProduct(product: string): readonly (typeof BLOG_PILLARS)[number][];
type BlogPostDraft = {
    title: string;
    /** Search snippet. */
    seoDescription: string;
    /** Card and listing summary. */
    excerpt: string;
    category: string;
    /** Exactly one content pillar, on brands that run a pillar strategy. */
    pillar?: BlogPillarId;
    /** The search query or topic the post answers. */
    targetQuery: string;
    /** Direct answer to the target query; the opening paragraph. */
    answer: string;
    sections: BlogDraftSection[];
    faq: BlogDraftFaq[];
    cta: {
        text: string;
        url: string;
    };
};
declare const BLOG_TITLE_MAX = 60;
/**
 * A title promises a clear, action-oriented benefit when it leads with the outcome
 * or an action verb (Simplify, Build, Migrate, Turn, and friends), a How or guide
 * framing, or a concrete without/number promise. A bare topic label does not.
 */
declare const BLOG_TITLE_BENEFIT_PATTERN: RegExp;
declare function blogTitlePromisesBenefit(title: string): boolean;
/**
 * PLAT-835: titles must read as English, and the target phrase must be a search query, never a
 * brief. Code never builds a title by gluing a verb in front of a phrase; a title that fails
 * goes back to the writer (up to 3 different retries), then the draft is held.
 */
declare const BLOG_TITLE_BENEFIT_VERBS: readonly ["Simplify", "Build", "Streamline", "Migrate"];
/** A search phrase this long is a sentence, not a query. */
declare const BLOG_TARGET_QUERY_MAX_WORDS = 12;
/**
 * Why a target phrase is a brief and not a search query, or null when it is a query.
 * Rejects a trailing period, a sentence break, an imperative content idea (Show, Demo, Demonstrate,
 * Showcase, Teach ...), a pain-point lead and anything over {@link BLOG_TARGET_QUERY_MAX_WORDS} words.
 */
declare function blogTargetPhraseBriefProblem(phrase: string): string | null;
/** Strip the cosmetic faults code may fix on its own: trailing period, doubled spaces. */
declare function tidyBlogTitle(title: string): string;
/** Everything wrong with how a title reads, as short plain sentences. Empty = it reads naturally. */
declare function blogTitleReadsProblems(title: string): string[];
/** The benefit verb a title leads with (Simplify, Build, Streamline, Migrate), or null. */
declare function blogTitleBenefitVerb(title: string): string | null;
/**
 * True when the title leads with the same benefit verb as more than 1 of the last 5 titles
 * (newest first). A title that does not lead with one never repeats.
 */
declare function blogTitleRepeatsVerbPattern(title: string, recentTitles: readonly string[]): string | null;
/**
 * A primary search phrase must fit inside the title (≤ {@link BLOG_TITLE_MAX}).
 * Longer phrases make "title contains phrase" and "title ≤ 60" impossible together.
 */
declare const BLOG_TARGET_QUERY_MAX = 60;
/** Trim an overlong search phrase at a word boundary so it can sit in the title. */
declare function fitBlogTargetQuery(phrase: string, maxLen?: number): string;
declare const BLOG_SEO_DESCRIPTION_MIN = 120;
declare const BLOG_SEO_DESCRIPTION_MAX = 155;
declare const BLOG_ANSWER_MAX_WORDS = 150;
declare const BLOG_SECTIONS_MIN = 5;
declare const BLOG_SECTIONS_MAX = 8;
/** Last H2 on every AI draft. */
declare const BLOG_CONCLUSION_HEADING = "Conclusion and next steps";
declare const BLOG_FAQ_MIN = 4;
declare const BLOG_FAQ_MAX = 5;
declare const BLOG_WORDS_MIN = 1200;
declare const BLOG_WORDS_MAX = 2500;
/** Exact repeats of the target query. Fewer than the minimum is too thin. More than the maximum reads as stuffing. */
declare const BLOG_QUERY_REPEAT_MIN = 3;
declare const BLOG_QUERY_REPEAT_MAX = 4;
declare const BLOG_INTERNAL_LINKS_MIN = 3;
/** Posts up to this many words keep the original internal link cap. */
declare const BLOG_INTERNAL_LINKS_SHORT_MAX = 5;
/** Posts over 1,000 words may link more, so long guides can reach product pages and related posts. */
declare const BLOG_INTERNAL_LINKS_LONG_MAX = 8;
/** Absolute internal link ceiling, for posts over 2,000 words. */
declare const BLOG_INTERNAL_LINKS_MAX = 10;
declare const BLOG_INTERNAL_LINKS_LONG_WORDS = 1000;
declare const BLOG_INTERNAL_LINKS_EXTRA_LONG_WORDS = 2000;
/**
 * Internal link cap by post length: at least 3 always, 5 up to 1,000 words,
 * 8 over 1,000 words, and 10 over 2,000 words.
 */
declare function blogInternalLinksMax(wordCount: number): number;
declare const BLOG_EXTERNAL_LINKS_MIN = 2;
declare const BLOG_EXTERNAL_LINKS_MAX = 3;
type BlogDraftProblem = {
    field: string;
    message: string;
};
declare function countWords(text: string): number;
/** Brand context for link counting: the brand's own hosts and its offer page URLs. */
type BlogLinkContext = {
    siteHosts?: string[];
    offerUrls?: string[];
};
/** Strip a trailing slash so /contact and /contact/ match the same offer. Root stays `/`. */
declare function normalizeBlogPath(path: string): string;
/** True when `path` is an offer page (trailing slash ignored). Root offer `/` matches only the homepage. */
declare function pathMatchesOffer(path: string, offer: string): boolean;
/**
 * Offer pages and other posts on the brand's own site count as internal links.
 * The call to action URL itself is excluded by the caller. With no brand
 * context, fall back to the original Pavilion paths.
 */
declare function isBlogInternalTarget(href: string, ctx?: BlogLinkContext): boolean;
declare function validateBlogPostDraft(draft: BlogPostDraft, ctx?: BlogLinkContext): BlogDraftProblem[];
/** Drop a leading `#` heading. The post title is rendered as the only H1. */
declare function stripLeadingBlogH1(markdown: string): string;
/** Markdown body in reading order: answer, sections, FAQ, call to action. */
declare function composeBlogMarkdown(draft: BlogPostDraft): string;
/** HTML body for CMSs that store HTML (WordPress), in the same order as the markdown. */
declare function composeBlogHtml(draft: BlogPostDraft): string;
/** Reading time at 220 words a minute, at least 2. */
declare function blogReadingMinutes(draft: BlogPostDraft): number;
/** FAQPage JSON-LD for the FAQ block (for answer engines; not a rich-result play). */
declare function blogFaqJsonLd(faq: BlogDraftFaq[]): Record<string, unknown> | null;

/**
 * Client org profiles (PLAT-524).
 *
 * This package ships no client or tenant names, so a standalone desk app can vendor it. The
 * HSKRG brands (Pavilion, Business Rocket, AuraFlux) are built in. Anything client-specific
 * (a client's workspace ids, which channels HSKRG runs for it, its scorecard targets, domains
 * a customer may never claim) is data the app owns and passes in:
 *
 * - per call: the optional trailing `clients` argument on the staff-surface and scorecard
 *   helpers, or `{ reservedDomainRoots }` on `normalizeCustomerDomain`; or
 * - once per runtime: `configureClientOrgs({ orgs, reservedDomainRoots })`. The registry sits on
 *   `globalThis`, so every bundled copy of this package (several @hskrg packages inline it) reads
 *   the same profiles. Import the module that calls it before the helpers run, on the server and
 *   in client components.
 *
 * With no profiles, a client workspace gets the generic customer rules: Buffer channels Off,
 * Ads off, default scorecard targets.
 */
/** Social channels whose publishing can move to Buffer. */
type BufferChannel = 'tiktok' | 'google_business';
/** Per-period scorecard targets, keyed `kpiId:period` (for example `seo.organic_clicks:weekly`). */
type ClientGoalTargets = Partial<Record<string, number>>;
type ClientOrgProfile = {
    /** Org id used on the scorecard and the staff surfaces (lowercase). */
    id: string;
    /** Display name. */
    label: string;
    /** Exact workspace ids (lowercase) that map to this org, besides `id`. */
    aliases?: readonly string[];
    /** Legacy slug fragments: a workspace id containing one of these maps to this org. */
    aliasFragments?: readonly string[];
    /**
     * Workspace ids (lowercase) whose Buffer defaults apply when the caller has not read the live
     * vault flag. Leave empty to require the live flag.
     */
    bufferWorkspaces?: readonly string[];
    /** Buffer cutover defaults per channel (used only for `bufferWorkspaces`). */
    bufferDefaults?: Partial<Record<BufferChannel, boolean>>;
    /** The client runs its own Google Business Profile ("Not managed"). */
    gbpNotManaged?: boolean;
    /** Google Ads may be connected or reconnected from Staff. */
    googleAdsConnect?: boolean;
    /** Meta Ads read is connected for this org. */
    metaAdsConnected?: boolean;
    /** Show this org on the marketing scorecard. Default true. */
    scorecard?: boolean;
    /** HSKRG runs Social Media Marketing for this org. Default true. */
    social?: boolean;
    /** Paid ads on the scorecard: true, false (default), or `{ endOn }` (UTC day, inclusive off). */
    ads?: boolean | {
        endOn: string;
    };
    /** Scorecard target overrides. */
    goalTargets?: ClientGoalTargets;
};
type ClientOrgConfig = {
    orgs?: readonly ClientOrgProfile[];
    /** Extra domain roots a customer can never claim as its primary domain. */
    reservedDomainRoots?: readonly string[];
};
/**
 * Set the client profiles for this runtime. Replaces any earlier call. Pass `{}` to clear.
 * Returns the previous config so tests can restore it.
 */
declare function configureClientOrgs(config: ClientOrgConfig): ClientOrgConfig;
/** The client profiles set with `configureClientOrgs` (empty by default). */
declare function configuredClientOrgs(): readonly ClientOrgProfile[];
/** Reserved customer-domain roots set with `configureClientOrgs` (empty by default). */
declare function configuredReservedDomainRoots(): readonly string[];
/** @internal Called when `configureClientOrgs` runs, in every bundled copy. */
declare function onClientOrgsChange(listener: () => void): void;
/** Explicit profiles win; otherwise the configured ones. */
declare function resolveClientOrgs(clients?: readonly ClientOrgProfile[] | null): readonly ClientOrgProfile[];
/** The client profile a workspace id belongs to, or null. */
declare function findClientOrg(workspaceId: string | null | undefined, clients?: readonly ClientOrgProfile[] | null): ClientOrgProfile | null;

/**
 * customer-crm.v1: lightweight Brand Staff CRM overlay for the Customers desk.
 * Lifecycle, MRR, next action, and activity notes. Not billing source of truth.
 */
declare const CUSTOMER_CRM_CONTRACT_VERSION: "customer-crm.v1";
declare const CUSTOMER_LIFECYCLE_STAGES: readonly ["lead", "onboarding", "active", "churned"];
type CustomerLifecycleStage = (typeof CUSTOMER_LIFECYCLE_STAGES)[number];
declare const CUSTOMER_LIFECYCLE_LABELS: Record<CustomerLifecycleStage, string>;
type CustomerCrmNote = {
    id: string;
    /** ISO timestamp */
    at: string;
    text: string;
};
type CustomerCrmRecord = {
    customerKey: string;
    lifecycleStage: CustomerLifecycleStage;
    /** Monthly revenue or deal value in cents. Null when unset. */
    mrrCents: number | null;
    primaryContactPhone: string;
    /** YYYY-MM-DD or null */
    nextActionDate: string | null;
    nextActionNote: string;
    /** Newest first */
    activityNotes: CustomerCrmNote[];
    updatedAt: string;
};
type CustomerCrmPatch = {
    lifecycleStage?: CustomerLifecycleStage;
    mrrCents?: number | null;
    primaryContactPhone?: string;
    nextActionDate?: string | null;
    nextActionNote?: string;
};
/** Shared DDL for Brand Staff CRM overlay (Postgres). */
declare const STAFF_CUSTOMER_CRM_SCHEMA_SQL = "\ncreate table if not exists staff_customer_crm (\n  customer_key text primary key,\n  lifecycle_stage text not null default 'lead'\n    check (lifecycle_stage in ('lead', 'onboarding', 'active', 'churned')),\n  mrr_cents integer,\n  primary_contact_phone text not null default '',\n  next_action_date date,\n  next_action_note text not null default '',\n  activity_notes jsonb not null default '[]'::jsonb,\n  updated_at timestamptz not null default now()\n);\n";
declare function isCustomerLifecycleStage(value: unknown): value is CustomerLifecycleStage;
/**
 * Map org provisioning / plan status onto CRM lifecycle.
 * Source of truth for Staff list + record when CRM has no churned override.
 */
declare function lifecycleFromProvisioningStatus(status: string | null | undefined): CustomerLifecycleStage;
/**
 * One lifecycle for Staff surfaces.
 * Provisioning status wins unless CRM explicitly marks churned.
 */
declare function resolveCustomerLifecycle(input: {
    plan?: string | null;
    badge?: string | null;
    crmLifecycle?: string | null;
}): CustomerLifecycleStage;
declare function emptyCustomerCrm(customerKey: string): CustomerCrmRecord;
declare function parseCustomerCrmNotes(raw: unknown): CustomerCrmNote[];
declare function normalizeCustomerCrmPatch(body: Record<string, unknown>): CustomerCrmPatch;
declare function prependCrmNote(notes: CustomerCrmNote[], text: string, id?: string): CustomerCrmNote[];

/**
 * Marketing Ops scorecard — goals vs actuals for every brand and BR marketing client.
 * SEO is live first. Social, Ads, and Outbound use the same shape (gray until wired).
 * Client rows, their channels and targets come from the client profiles (client-orgs.ts).
 */

declare const MARKETING_CHANNELS: readonly ["seo", "social", "ads", "outbound"];
type MarketingChannel = (typeof MARKETING_CHANNELS)[number];
declare const SCORE_PERIODS: readonly ["daily", "weekly", "monthly"];
type ScorePeriod = (typeof SCORE_PERIODS)[number];
declare const SCORE_STATUSES: readonly ["green", "yellow", "red", "gray"];
type ScoreStatus = (typeof SCORE_STATUSES)[number];
/** HSKRG brand rows on the CEO scorecard (built in). Client rows come from the client profiles. */
declare const MARKETING_BRAND_ORG_IDS: readonly ["pavilion", "businessrocket", "auraflux", "rcg"];
type MarketingBrandOrgId = (typeof MARKETING_BRAND_ORG_IDS)[number];
/** A brand, or a client org id from the client profiles (client-orgs.ts). */
type MarketingOrgId = MarketingBrandOrgId | (string & {});
/** Brand ids, then the scorecard client ids, for the given (or configured) client profiles. */
declare function marketingOrgIds(clients?: readonly ClientOrgProfile[] | null): MarketingOrgId[];
/** Display name for a scorecard org (falls back to the id). */
declare function marketingOrgLabel(orgId: MarketingOrgId, clients?: readonly ClientOrgProfile[] | null): string;
/**
 * Brand and configured client rows on the CEO scorecard. Kept in step with `configureClientOrgs`
 * (prefer `marketingOrgIds(clients)`).
 */
declare const MARKETING_ORG_IDS: readonly MarketingOrgId[];
/** Labels for MARKETING_ORG_IDS. Kept in step with `configureClientOrgs` (prefer `marketingOrgLabel`). */
declare const MARKETING_ORG_LABELS: Record<MarketingOrgId, string>;
type MarketingKpiId = 'seo.health_open' | 'seo.money_urls_indexed_pct' | 'seo.organic_clicks' | 'seo.organic_impressions' | 'seo.organic_sessions' | 'seo.posts_published' | 'seo.referring_domains' | 'seo.top10_keywords' | 'seo.keyword_briefs' | 'seo.fixes_applied' | 'seo.backlink_wins' | 'social.posts_published' | 'ads.leads' | 'outbound.replies' | 'outbound.emails_sent' | 'outbound.calls_made';
type MarketingGoal = {
    kpiId: MarketingKpiId;
    period: ScorePeriod;
    target: number;
    /** at_least = grow (clicks). at_most = shrink (open issues). */
    direction: 'at_least' | 'at_most';
    label: string;
    channel: MarketingChannel;
    /**
     * PLAT-830 option A: a code-default SEO traffic target that the scorecard replaces with the
     * trailing actual +20% when it has one. Never set on a target someone saved or a client profile set.
     */
    targetFrom?: 'trailing_plus_20';
};
type MarketingActual = {
    kpiId: MarketingKpiId;
    period: ScorePeriod;
    /** null means this org or period is not instrumented yet. */
    value: number | null;
    asOf: string;
    note?: string;
};
type ScorecardCell = {
    kpiId: MarketingKpiId;
    period: ScorePeriod;
    channel: MarketingChannel;
    label: string;
    target: number;
    direction: 'at_least' | 'at_most';
    actual: number | null;
    status: ScoreStatus;
    asOf: string | null;
    note?: string;
};
type OrgScorecard = {
    orgId: MarketingOrgId;
    label: string;
    generatedAt: string;
    cells: ScorecardCell[];
    /** Rollup: worst live status among non-gray cells. */
    overall: ScoreStatus;
    /** Percent of non-gray cells that are green (0 to 100). Null when nothing is wired. */
    velocityHealthPct: number | null;
};
type FleetScorecard = {
    generatedAt: string;
    orgs: OrgScorecard[];
};
/** Platforms shown on the CEO social velocity strip. */
declare const SOCIAL_VELOCITY_PLATFORMS: readonly ["linkedin", "facebook", "instagram", "youtube"];
type SocialVelocityPlatform = (typeof SOCIAL_VELOCITY_PLATFORMS)[number];
type SocialPlatformPace = {
    platform: SocialVelocityPlatform;
    actual: number;
    target: number;
    /** Positive = ahead of weekly target share; negative = behind. */
    deltaPct: number;
};
declare function scoreKpi(goal: Pick<MarketingGoal, 'target' | 'direction'>, actual: number | null): ScoreStatus;
/** Share of live cells that are green (velocity health). */
declare function velocityHealthPct(cells: ScorecardCell[]): number | null;
/**
 * True when it is past Wednesday 12:00 local and weekly social posts are under 40% of target.
 * Used for the Staff Social deficit banner.
 */
declare function weeklySocialDeficit(opts: {
    now?: Date;
    /** Local weekday: 0 Sun … 6 Sat. Defaults to `now.getDay()`. */
    weekday?: number;
    /** Local hour 0 to 23. Defaults to `now.getHours()`. */
    hour?: number;
    actual: number | null;
    target: number;
}): boolean;
/** Pace each platform against an even share of the weekly social post target. */
declare function socialPlatformPace(opts: {
    byPlatform: Partial<Record<SocialVelocityPlatform, number>>;
    weeklyTarget: number;
}): SocialPlatformPace[];
declare function buildOrgScorecard(opts: {
    orgId: MarketingOrgId;
    goals: MarketingGoal[];
    actuals: MarketingActual[];
    now?: Date;
}): OrgScorecard;
declare function buildFleetScorecard(opts: {
    orgs: {
        orgId: MarketingOrgId;
        goals: MarketingGoal[];
        actuals: MarketingActual[];
    }[];
    now?: Date;
}): FleetScorecard;
/**
 * Brand outbound email on the scorecard (PLAT-830): Business Rocket and Pavilion Focus, AuraFlux
 * outbound (20 a weekday) and RCG referral email. Not marketing clients.
 */
declare const OUTBOUND_SCORECARD_ORG_IDS: readonly MarketingBrandOrgId[];
declare function orgRunsOutbound(orgId: MarketingOrgId): boolean;
/** The outbound daily email target: the desk weekday target (one source, focusVelocityDefaults). */
declare function outboundEmailTarget(orgId: MarketingOrgId): number;
/**
 * PLAT-830: KPIs no brand or client has a data source for in the fleet facts. They show
 * "not measured" (gray) instead of red. RCG reports outbound replies from its referral email, so it keeps them.
 */
declare const NOT_MEASURED_KPIS: readonly MarketingKpiId[];
declare const NOT_MEASURED_NOTE = "Not measured: no data source yet, so not scored.";
declare function kpiMeasured(orgId: MarketingOrgId, kpiId: MarketingKpiId): boolean;
/** Option A: default SEO traffic targets follow the trailing actual +20%. */
declare const TRAILING_TARGET_LIFT = 1.2;
declare const TRAILING_TARGET_NOTE = "Target is the trailing actual +20% (no saved target).";
/**
 * PLAT-830 daily check: an org with no saved goals and any KPI under 10% of its target on each of
 * the last 14 days is flagged "targets unset". `days` are oldest first; null actuals don't count.
 */
declare const TARGETS_UNSET_DAYS = 14;
declare const TARGETS_UNSET_RATIO = 0.1;
declare function targetsUnsetCheck(opts: {
    savedGoalCount: number;
    goals: Pick<MarketingGoal, 'kpiId' | 'period' | 'target' | 'direction'>[];
    /** Per day, the actual for each `${kpiId}:${period}`. */
    days: Array<Partial<Record<string, number | null>>>;
}): {
    flagged: boolean;
    kpis: string[];
};
/** Social Media Marketing runs for brands and for clients unless the profile says `social: false`. */
declare function orgRunsSocial(orgId: MarketingOrgId, clients?: readonly ClientOrgProfile[] | null): boolean;
/**
 * Paid ads channel for the fleet scorecard / morning report.
 * Rob's company brands (Pavilion, Business Rocket, AuraFlux) have Ads off. A client runs ads
 * when its profile says `ads: true`, or `ads: { endOn }` before that UTC day (inclusive off).
 */
declare function orgRunsAds(orgId: MarketingOrgId, now?: Date, clients?: readonly ClientOrgProfile[] | null): boolean;
/** Default CEO goals. Override per org in Staff. Omit channels the org does not run. */
declare function defaultGoalsForOrg(orgId: MarketingOrgId, now?: Date, clients?: readonly ClientOrgProfile[] | null): MarketingGoal[];
declare function mergeGoals(defaults: MarketingGoal[], overrides: MarketingGoal[]): MarketingGoal[];

/**
 * Shared analytics metric vocabulary. MetricId is a superset of MarketingKpiId.
 * One definition per metric: label, unit, which direction is good, owning desk, data source,
 * how old a pull may be before it is stale, and the time window the value covers.
 */

type MetricUnit = 'count' | 'pct' | 'ratio' | 'usd' | 'seconds' | 'hours' | 'position';
type MetricDirection = 'up' | 'down' | 'neutral';
type MetricDesk = 'seo' | 'blog' | 'social' | 'ads' | 'outbound' | 'nurture' | 'funnel' | 'sales';
type MetricSource = 'gsc' | 'ga4' | 'ads' | 'meta' | 'internal' | 'outbound' | 'nurture' | 'crm' | 'youtube';
type MetricWindow = 'day' | 'week7' | 'prior7' | 'snapshot';
type MetricDef = {
    label: string;
    unit: MetricUnit;
    /** up = higher is better, down = lower is better, neutral = context only. */
    direction: MetricDirection;
    desk: MetricDesk;
    source: MetricSource;
    /** Pull older than this many days is stale. null = not pull-based. */
    staleDays: number | null;
    window: MetricWindow;
};
declare const GSC_STALE_DAYS = 4;
declare const GA4_STALE_DAYS = 2;
/** Google Ads / Meta Ads pull older than this is stale. */
declare const ADS_STALE_DAYS = 2;
/** Google Business Profile pull older than this is stale. */
declare const GBP_STALE_DAYS = 7;
declare const EXTRA_METRICS: {
    'funnel.opt_ins': MetricDef;
    'funnel.opt_ins_week7': MetricDef;
    'seo.posts_published_week7': MetricDef;
    'social.posts_published_week7': MetricDef;
    'seo.keyword_briefs_week7': MetricDef;
    'seo.fixes_applied_week7': MetricDef;
    'ads.leads_week7': MetricDef;
    'sales.orders': MetricDef;
    'seo.sessions': MetricDef;
    'seo.key_events': MetricDef;
    'seo.ai_sessions': MetricDef;
    'seo.ai_key_events': MetricDef;
    'blog.pageviews_day': MetricDef;
    'blog.pageviews_week7': MetricDef;
    'blog.users_day': MetricDef;
    'blog.users_week7': MetricDef;
    'blog.avg_engagement_sec': MetricDef;
    'blog.engagement_rate': MetricDef;
    'blog.scroll90_pct': MetricDef;
    'blog.cta_clicks': MetricDef;
    'blog.conversions': MetricDef;
    'blog.gsc_clicks': MetricDef;
    'blog.gsc_impressions': MetricDef;
    'blog.gsc_avg_position': MetricDef;
    'blog.posts_published_day': MetricDef;
    'outbound.target_per_weekday': MetricDef;
    'outbound.sent_day': MetricDef;
    'outbound.sent_week7': MetricDef;
    'ads.spend': MetricDef;
    'ads.clicks': MetricDef;
    'ads.conversions': MetricDef;
    'ads.impressions': MetricDef;
    'ads.daily_budget': MetricDef;
    'ads.pacing_pct': MetricDef;
    'ads.ctr': MetricDef;
    'ads.cpc': MetricDef;
    'ads.cpm': MetricDef;
    'ads.conversion_rate': MetricDef;
    'ads.cpa': MetricDef;
    'ads.conversion_value': MetricDef;
    'ads.roas': MetricDef;
    'ads.frequency': MetricDef;
    'ads.reach': MetricDef;
    'ads.spend_week7': MetricDef;
    'ads.clicks_week7': MetricDef;
    'ads.conversions_week7': MetricDef;
    'ads.meta_spend_week7': MetricDef;
    'ads.meta_clicks_week7': MetricDef;
    'ads.meta_leads_week7': MetricDef;
    'nurture.sends_day': MetricDef;
    'nurture.delivery_rate': MetricDef;
    'nurture.hard_bounces': MetricDef;
    'nurture.soft_bounces': MetricDef;
    'nurture.unique_opens': MetricDef;
    'nurture.open_rate': MetricDef;
    'nurture.unique_clicks': MetricDef;
    'nurture.ctr': MetricDef;
    'nurture.ctor': MetricDef;
    'nurture.conversions': MetricDef;
    'nurture.conversion_rate': MetricDef;
    'nurture.attributed_revenue': MetricDef;
    'nurture.revenue_per_recipient': MetricDef;
    'nurture.median_optin_to_conversion_hours': MetricDef;
    'nurture.unsubscribe_rate': MetricDef;
    'nurture.spam_complaint_rate': MetricDef;
    'nurture.sends_week7': MetricDef;
    'nurture.opens_week7': MetricDef;
    'nurture.clicks_week7': MetricDef;
    'meta.page_views_week7': MetricDef;
    'meta.page_unique_week7': MetricDef;
    'meta.page_engagements_week7': MetricDef;
    'meta.page_views_prior': MetricDef;
    'meta.page_unique_prior': MetricDef;
    'meta.page_engagements_prior': MetricDef;
    'meta.ig_reach_week7': MetricDef;
    'meta.ig_reach_prior': MetricDef;
    'meta.ig_media': MetricDef;
    'meta.ig_engagement': MetricDef;
    'social_desk.scheduled': MetricDef;
    'social_desk.drafts': MetricDef;
    'social_desk.published_day': MetricDef;
    'social_desk.next7': MetricDef;
    'social_desk.open_slots': MetricDef;
    'social_desk.awaiting_ok': MetricDef;
    'social_desk.failed': MetricDef;
    'youtube.views_day': MetricDef;
    'youtube.watch_minutes_day': MetricDef;
    'youtube.views_week7': MetricDef;
    'youtube.subscribers': MetricDef;
    'youtube.likes_day': MetricDef;
    'youtube.comments_day': MetricDef;
    'youtube.shares_day': MetricDef;
    'youtube.watch_minutes_week7': MetricDef;
    'crm.leads_day': MetricDef;
};
type MetricId = MarketingKpiId | keyof typeof EXTRA_METRICS;
declare const METRICS: Record<MetricId, MetricDef>;
declare const METRIC_IDS: MetricId[];
declare function isMetricId(v: unknown): v is MetricId;

/**
 * Fleet morning slice contract (single source for HSKRG, brand slices, and analytics).
 * Missing data stays null with a note or Needs setup, never 0.
 */
type FleetNeedsSetup = {
    platform: string;
    permission: string;
    how: string;
};
type FleetOutboundMailboxDay = {
    mailbox: string;
    domain: string;
    sent: number | null;
    delivered: number | null;
    deliveryRate: number | null;
    hardBounces: number | null;
    softBounces: number | null;
    bounceRate: number | null;
    bounceFlag?: 'ok' | 'flag' | 'auto_pause' | null;
    replies: number | null;
    replyRate: number | null;
    positive: number | null;
    negative: number | null;
    outOfOffice: number | null;
    unsubscribeReplies: number | null;
    unsubscribeRate: number | null;
    spamComplaintsNote?: string;
    domainHealth?: {
        spf: 'pass' | 'fail' | 'unknown' | null;
        dkim: 'pass' | 'fail' | 'unknown' | null;
        dmarc: 'pass' | 'fail' | 'unknown' | null;
        blocklistHit: boolean | null;
        note?: string;
    };
    paused?: boolean;
};
type FleetOutboundBlock = {
    /** Focus touch 1 weekday target for this brand. */
    targetPerWeekday: number | null;
    sentYesterday: number | null;
    sentWeek7: number | null;
    mailboxes: FleetOutboundMailboxDay[];
    needsSetup?: FleetNeedsSetup[];
    note?: string;
};
type FleetAdsCampaignRow = {
    name: string;
    cpa: number | null;
    spend: number | null;
    conversions: number | null;
};
type FleetAdsBlock = {
    /** Brands with ads off. */
    adsOff?: boolean;
    channel?: 'google' | 'meta' | null;
    spendToday: number | null;
    dailyBudget: number | null;
    pacingPct: number | null;
    pacingFlag?: 'under' | 'over' | 'ok' | null;
    impressions: number | null;
    clicks: number | null;
    ctr: number | null;
    cpc: number | null;
    cpm: number | null;
    conversions: number | null;
    conversionRate: number | null;
    cpa: number | null;
    conversionValue: number | null;
    roas: number | null;
    /** Meta only when connected. */
    frequency?: number | null;
    reach?: number | null;
    topByCpa?: FleetAdsCampaignRow | null;
    worstByCpa?: FleetAdsCampaignRow | null;
    spendWeek7?: number | null;
    clicksWeek7?: number | null;
    conversionsWeek7?: number | null;
    note?: string;
    attributionNote?: string;
    needsSetup?: FleetNeedsSetup[];
    /** Client Meta Ads read. Nulls stay null when the account is not connected. */
    metaSpend7?: number | null;
    metaClicks7?: number | null;
    metaLeads7?: number | null;
    metaNote?: string;
};
type FleetMetaOrganic = {
    status: 'live' | 'blocked' | 'not_connected' | 'not_applicable';
    pageLabel: string;
    igLabel: string;
    pageViews7: number | null;
    pageUnique7: number | null;
    pageEngagements7: number | null;
    pageViewsPrior: number | null;
    pageUniquePrior: number | null;
    pageEngagementsPrior: number | null;
    igReach7: number | null;
    igReachPrior: number | null;
    igMedia: number | null;
    igEngagement: number | null;
    note?: string;
};
type FleetSocialDesk = {
    scheduled: number | null;
    drafts: number | null;
    publishedYesterday: number | null;
    next7: number | null;
    openSlots: number | null;
    awaitingOk: number | null;
    failed: number | null;
    note?: string;
};
type FleetDeskHealthRow = {
    desk: string;
    connection: string;
    lastSync: string;
    error?: string;
};
type FleetNurtureStep = {
    stepIndex: number;
    label: string;
    entriesYesterday: number | null;
    entriesDayBefore: number | null;
    brokenTrigger?: boolean;
};
type FleetNurtureBlock = {
    /** ESP / in-app mailer name. */
    mailer: string;
    /** No opt-in form on this surface. */
    noOptIn?: boolean;
    /** Opt-in form exists but no nurture sequence yet. */
    noFlow?: boolean;
    optInForms?: {
        brand: string;
        where: string;
    }[];
    newOptInsYesterday: number | null;
    newOptInsBySource?: Record<string, number>;
    steps?: FleetNurtureStep[];
    sendsYesterday: number | null;
    deliveryRate: number | null;
    hardBounces: number | null;
    softBounces: number | null;
    uniqueOpens: number | null;
    openRate: number | null;
    openRateNote?: string;
    uniqueClicks: number | null;
    ctr: number | null;
    ctor: number | null;
    emailConversions: number | null;
    emailConversionRate: number | null;
    attributedRevenue: number | null;
    revenuePerRecipient: number | null;
    medianOptInToConversionHours: number | null;
    unsubscribeRate: number | null;
    spamComplaintRate: number | null;
    unsubFlag?: boolean;
    complaintFlag?: boolean;
    week7?: {
        sends: number | null;
        opens: number | null;
        clicks: number | null;
        optIns: number | null;
    };
    needsSetup?: FleetNeedsSetup[];
    note?: string;
};
type FleetSocialPlatformDay = {
    platform: string;
    yesterday: Record<string, number | null>;
    week7: Record<string, number | null>;
    note?: string;
    connected: boolean;
};
type FleetSocialBlock = {
    platforms: FleetSocialPlatformDay[];
    totalsYesterday?: Record<string, number | null>;
    totalsWeek7?: Record<string, number | null>;
    topPost?: {
        platform: string;
        title: string;
        url: string;
        engagement: number;
    } | null;
    socialToSite?: {
        platform: string;
        sessions: number | null;
        conversions: number | null;
    }[];
    needsSetup?: FleetNeedsSetup[];
};
type FleetBlogBlock = {
    pageviewsYesterday: number | null;
    pageviewsWeek7: number | null;
    usersYesterday: number | null;
    usersWeek7: number | null;
    spikeFlag?: 'up' | 'down' | null;
    sources?: Record<string, number | null>;
    avgEngagementSec?: number | null;
    engagementRate?: number | null;
    scroll90Pct?: number | null;
    ctaClicks?: number | null;
    conversions?: number | null;
    keyEvents?: string[];
    topByViews?: {
        title: string;
        url: string;
        views: number;
    } | null;
    topByConversions?: {
        title: string;
        url: string;
        conversions: number;
    } | null;
    gscBlog?: {
        clicks: number | null;
        impressions: number | null;
        avgPosition: number | null;
        note?: string;
    };
    postsPublishedYesterday?: number | null;
    nextScheduled?: {
        title: string;
        at: string;
        url?: string;
    } | null;
    needsSetup?: FleetNeedsSetup[];
};
type OrgDigest = {
    orgId: string;
    label: string;
    traffic: {
        clicks: number | null;
        impressions: number | null;
        sessions: number | null;
        note?: string;
        clicksWindow?: string;
        impressionsWindow?: string;
        sessionsWindow?: string;
        windowLabel?: string;
        ga4PropertyId?: string | null;
        /** @deprecated Prefer gscPullDate / ga4PullDate. Kept for older slices. */
        pullDate?: string | null;
        /** Neon / store timestamp for last Search Console metrics import. */
        gscPullDate?: string | null;
        /** Neon / store timestamp for last GA4 snapshot used by the scorecard. */
        ga4PullDate?: string | null;
        /** PLAT-624: all GA4 sessions / key events, last 7 days ending yesterday (@hskrg/seo ga4DigestTraffic). */
        siteSessions?: number | null;
        siteKeyEvents?: number | null;
        /** PLAT-624: sessions / key events from AI assistants (AI_ASSISTANT_SOURCES), same 7 days. */
        aiSessions?: number | null;
        aiKeyEvents?: number | null;
    };
    optInsYesterday: number | null;
    salesYesterday: {
        count: number | null;
        note?: string;
    };
    /**
     * Ads leads for yesterday ET (a `day` metric). PLAT-823: never a 7-day total here; null when the
     * brand has no real daily count. The 7-day total is `adsLeadsWeek7`.
     */
    adsLeads: number | null;
    adsLeadsNote?: string;
    /** PLAT-823: ads leads over the last 7 days (ads.leads_week7). Absent on older slices. */
    adsLeadsWeek7?: number | null;
    /** Ads spend/clicks/conversions when the org runs ads (a client with ads on). */
    adsMetrics?: {
        spend: number | null;
        clicks: number | null;
        conversions: number | null;
        note?: string;
    } | null;
    internal: {
        /** Blog posts published yesterday ET (seo.posts_published, a `day` metric). PLAT-823: not a weekly total. */
        blogPosts: number | null;
        /** Social posts published yesterday ET (social.posts_published, a `day` metric). PLAT-823: not a weekly total. */
        socialPosts: number | null;
        /** PLAT-823: the 7-day totals (seo.posts_published_week7, social.posts_published_week7). Absent on older slices. */
        blogPostsWeek7?: number | null;
        socialPostsWeek7?: number | null;
        /** PLAT-823: seoBriefs / seoFixes are day counts too (seo.keyword_briefs, seo.fixes_applied); 7-day totals here. */
        seoBriefsWeek7?: number | null;
        seoFixesWeek7?: number | null;
        seoBriefs: number | null;
        seoFixes: number | null;
        outboundEmails: number | null;
        outboundCalls: number | null;
        notes: string[];
    };
    external: {
        top10Keywords: number | null;
        referringDomains: number | null;
        healthOpen: number | null;
        notes: string[];
    };
    social?: FleetSocialBlock | null;
    blog?: FleetBlogBlock | null;
    /** Outbound sequences (Focus touch 1 + follow-ups). */
    outboundSequences?: FleetOutboundBlock | null;
    /** Ads detail (client Google Ads; brands Ads off). Extends the short adsMetrics line. */
    adsDetail?: FleetAdsBlock | null;
    /** Nurture sequences (opt-in drips). Not Broadcasts. */
    nurtureSequences?: FleetNurtureBlock | null;
    /** Live Graph pull. Missing connection is a status, never a zero. */
    metaOrganic?: FleetMetaOrganic | null;
    socialDesk?: FleetSocialDesk | null;
    deskHealth?: FleetDeskHealthRow[] | null;
    /** PLAT-570: the brand channel's lifetime subscriber count (YouTube Data API), when reported. */
    youtubeSubscribers?: number | null;
    /** PLAT-570: new lead records in the brand's own CRM store yesterday ET (not opt-ins, not ad leads). */
    crmLeadsYesterday?: number | null;
    errors?: string[];
};
type ParsedOrgDigest = {
    digest: OrgDigest | null;
    /** Dotted paths of fields that were unknown or had the wrong type. */
    droppedFields: string[];
};
/**
 * Parse a raw brand slice into an OrgDigest. Returns digest null only when orgId/label are missing.
 * Wrong-typed numerics become null (never 0) and are listed in droppedFields, as are unknown keys.
 */
declare function parseOrgDigest(raw: unknown): ParsedOrgDigest;

type MetricRow = {
    orgId: string;
    metricId: MetricId;
    day: string;
    /** null = not measured. Never coerced to 0. */
    value: number | null;
};
/**
 * PLAT-823: the digest fields that feed a `day` count metric. A slice must send a real count over
 * yesterday ET in these (never a 7-day total); the 7-day total goes in the matching `*Week7` field.
 * Brand contract tests read this list.
 */
declare const DAY_COUNT_FIELDS: ReadonlyArray<{
    path: string;
    metricId: MetricId;
    weekPath: string;
    weekMetricId: MetricId;
}>;
/**
 * PLAT-823 contract test helper. Given what a brand's data really holds for yesterday ET (`daily`)
 * and for the last 7 days (`week7`), says what is wrong with the digest the slice built:
 * a day field that is not the real daily count (the 7-day total stored as a daily fact), or a
 * week field that is missing or wrong. A day field of null (not measured) is allowed; never 0 for
 * unmeasured. Keys are the digest paths in {@link DAY_COUNT_FIELDS} ('internal.socialPosts', ...).
 * Run it against a fixture with posts on 7 different days and expect 1 yesterday, not 7.
 */
declare function dayCountContractProblems(digest: OrgDigest, expected: Record<string, {
    daily: number | null;
    week7: number | null;
}>): string[];
/** The [digest path, metric id] pairs flattenDigest reads (for brand contract tests). */
declare function flattenFieldMap(): ReadonlyArray<readonly [string, MetricId]>;
/**
 * Pure. One row per mapped OrgDigest numeric field that is present (number or explicit null).
 * Absent blocks emit no rows. null stays null, never 0. First path wins for a shared MetricId
 * unless it was null and a later path has a measured value.
 */
declare function flattenDigest(d: OrgDigest, day: string): MetricRow[];

/**
 * Fleet slice series mode: per-client daily facts (PLAT-468 slice 4, plan section 4, with PLAT-362).
 *
 * Request: the normal slice URL (GET {brand}/api/cron/fleet-morning-slice?start&end&weekStart, same
 * Bearer auth) plus `series=1&grain=client&days=N`. The series covers the N ET days ending on the
 * day that `start` opens (the same "yesterday ET" day as the digest), so days=1 is yesterday only.
 *
 * Response: a JSON array of FleetSliceSeriesRow, `{ brandId, clientId, day, metricId, value }[]`.
 * A slice that does not implement series mode answers with its normal digest object; HSKRG reads
 * that as "this brand does not report per-client series yet" and writes no client rows for it.
 *
 * Counting rule (no double count). HSKRG stores each row as a client-level fact (client_id set).
 * The brand total is the brand-level facts (client_id '', which come only from the normal digest)
 * plus every client row. So:
 *   - clientId is required; a row with clientId '' is dropped (brand-level facts never come from here).
 *   - a client row carries only that client's own activity, and the brand's digest must not
 *     already include it. If a brand's digest number already counts its clients, the brand must
 *     report the brand's own part in the digest once it adopts series mode.
 * Missing data stays null (never 0). Brands adopt this in PLAT-468 slices 5 to 7.
 */

declare const FLEET_SLICE_SERIES_DEFAULT_DAYS = 7;
declare const FLEET_SLICE_SERIES_MAX_DAYS = 31;
/** Upper bound on rows HSKRG accepts from one slice in one run. */
declare const FLEET_SLICE_SERIES_MAX_ROWS = 50000;
type FleetSliceSeriesGrain = 'client';
type FleetSliceSeriesRow = {
    brandId: string;
    /** The brand's client account id. Required: never '' (brand-level facts come from the digest). */
    clientId: string;
    /** YYYY-MM-DD, an ET day inside the requested window. */
    day: string;
    metricId: MetricId;
    /** null = not measured. Never coerced to 0. */
    value: number | null;
};
type FleetSliceSeriesRequest = {
    grain: FleetSliceSeriesGrain;
    days: number;
};
/** Query string HSKRG appends to the normal slice query: `series=1&grain=client&days=N`. */
declare function fleetSliceSeriesQuery(days?: number): string;
/** For brand slices: null when the request is a normal digest request. */
declare function parseFleetSliceSeriesRequest(sp: URLSearchParams): FleetSliceSeriesRequest | null;
/** The N days ending on `to` (inclusive), as YYYY-MM-DD. */
declare function fleetSliceSeriesWindow(to: string, days?: number): {
    from: string;
    to: string;
};
type ParsedFleetSliceSeries = {
    /** false: the slice answered with something other than a series array (not adopted yet). */
    reported: boolean;
    rows: FleetSliceSeriesRow[];
    droppedCount: number;
    /** First few reasons, as `rows[i].field: reason`. */
    dropped: string[];
};
type ParseFleetSliceSeriesOptions = {
    /** Brands this slice may report for (a slice can never write another brand's rows). */
    brandIds: readonly string[];
    from: string;
    to: string;
    maxRows?: number;
};
/**
 * Tolerant guard. Never throws on bad input. Keeps a row only when its brand is one this slice
 * owns, clientId is a non-empty tenant id, day is inside [from, to], the metric is in the
 * registry and value is a finite number or null. A repeated (brand, client, day, metric) keeps the
 * first row. Ids are trimmed and lowercased, as the fact writer stores them.
 */
declare function parseFleetSliceSeries(raw: unknown, opts: ParseFleetSliceSeriesOptions): ParsedFleetSliceSeries;

/**
 * marketing-house-style.v1: one house voice for every OpenAI marketing writer
 * (blog, social, drip, outbound, ads). Brand kits add voice dos/donts; this module
 * owns the shared bans and dash rules so prompts do not drift.
 */
declare const MARKETING_HOUSE_STYLE_VERSION: "marketing-house-style.v1";
/** Phrases the model must not use. Keep drip cleanCopy and tests in step. */
declare const BANNED_MARKETING_PHRASES: readonly ["Delve", "Game-changer", "Unleash", "In today's fast-paced world", "Unlock your potential"];
/**
 * Shared system lines for every marketing writer.
 * Surface-specific shape, length, and CTA rules stay in each writer.
 */
declare const HOUSE_STYLE_SYSTEM_LINES: readonly ["Write like a sharp founder emailing a peer. Direct, conversational, specific. Not a corporate marketing department.", "Never use em dashes or en dashes.", "Never invent statistics, prices, case studies, awards, client names, guarantees, dates, quotes, or offers that are not in the brand facts or kit you were given.", `Banned words and phrases: ${string}, and passive academic filler.`, "No keyword stuffing. Prefer semantic variety after the required search-phrase placements (when a search phrase applies)."];
/** Join house style lines for a system prompt (optionally with surface extras after). */
declare function houseStyleSystemBlock(extra?: readonly string[]): string;
/** Strip em/en dashes and banned filler from model output. */
declare function cleanMarketingCopy(text: string, max?: number): string;

/**
 * Managed App retainer for Flippa / customer orgs that keep hosting on HSKRG accounts.
 * Buyer gets site + portals + Client Staff. Engine and recovery keys stay with HSKRG.
 */
/** cms_site_settings key (string "true" / "false") and organizations.managed_hosting mirror. */
declare const MANAGED_HOSTING_SETTING_KEY: "managed_hosting";
type ManagedAppRetainerFeature = 'hosting_uptime' | 'product_updates' | 'backup_restore' | 'connector_triage' | 'light_content_ops';
/** Default included when managed_hosting is on. */
declare const MANAGED_APP_RETAINER_FEATURES: readonly ManagedAppRetainerFeature[];
declare const MANAGED_APP_RETAINER_LABELS: Record<ManagedAppRetainerFeature, string>;
/** Flippa A8 listing claims. Hard = safe to advertise. Soft = say "available after connect" only. */
type FlippaSchoolClaimTier = {
    /** Neon shared-stack desks proven without the legacy CMS. */
    hard: readonly string[];
    /** Need Square / Plaid / Gmail on a non-legacy org before hard-claiming. */
    soft: readonly string[];
    /** Never claim on Flippa A8. */
    never: readonly string[];
};
declare const FLIPPA_SCHOOL_CLAIM_TIERS: FlippaSchoolClaimTier;
declare function parseManagedHostingFlag(raw: unknown): boolean;

/**
 * Entitlement gate for OpenAI marketing writers.
 * Brand company Staff always may write. Customers are gated by product policy.
 */

type MarketingWriteSurface = 'blog' | 'social' | 'drip' | 'outbound' | 'ads' | 'seo-blog' | 'brand-kit';
type MarketingWriteActor = 'brand-staff' | 'customer-staff' | 'system';
type MarketingWriteGateInput = {
    product: ModuleProduct;
    actor: MarketingWriteActor;
    surface: MarketingWriteSurface;
    /** True when writing for a customer org (not the brand company site). */
    isCustomerOrg?: boolean;
    /** Customer paid the full marketing add-on. */
    fullMarketingAddOn?: boolean;
    /** Customer has an approved Brand Lite kit when Lite is required. */
    brandLiteApprovedKit?: boolean;
};
type MarketingWriteGateResult = {
    ok: true;
} | {
    ok: false;
    error: string;
};
/**
 * Refuse OpenAI marketing writes that violate Brand Lite / full-marketing policy.
 * Brand-company writing (isCustomerOrg false) always passes.
 */
declare function assertMarketingWriteAllowed(input: MarketingWriteGateInput): MarketingWriteGateResult;

/**
 * meta-ads-token.v1: pure assessment of a Meta token from a /debug_token
 * response. Canonical in @hskrg/contracts; brand Staff apps keep marked
 * identical copies until a published release is consumed (see
 * docs/CROSS-BRAND-REUSABLE-SOURCE.md). No provider calls live here: the
 * brand adapter owns the /debug_token transport and the live read probe.
 *
 * Context: ad accounts owned by a client's business cannot always be read
 * through the personal user token Staff gets from the Connect button. The
 * standard fix is partner assignment to the brand's business (see the board
 * wiki page HOME/meta-facebook-connection-standard). A token a client grants
 * the brand is the emergency fallback. Before Staff stores such a token we
 * prove it was generated for the brand's Meta app (when pinned), is valid,
 * is a system user or user token, and carries an ads permission.
 */
declare const META_ADS_TOKEN_CONTRACT_VERSION: "meta-ads-token.v1";
type MetaTokenKind = 'system_user' | 'user' | 'other';
type MetaTokenAssessment = {
    ok: boolean;
    kind: MetaTokenKind;
    /** Short human label for what the token is, safe to show in Staff. */
    kindLabel: string;
    problems: string[];
    neverExpires: boolean;
    /** ISO expiry when the token does expire, else null. */
    expiresAt: string | null;
};
declare function assessMetaAdsToken(json: unknown, expectedAppId: string): MetaTokenAssessment;

declare const MODULE_NAMING_VERSION: "naming.v1";
/**
 * Brands can share a module and still name it for their own audience.
 * Catalog labels are the neutral HSKRG names; each vertical overrides where its audience differs.
 */
declare const MODULE_VERTICALS: readonly ["school", "service", "video", "referral"];
type ModuleVertical = (typeof MODULE_VERTICALS)[number];
/** `hskrg` reads the neutral catalog names that fit every brand. */
type ModuleNamingScope = ModuleProduct | 'hskrg';
declare const PRODUCT_VERTICAL: Record<ModuleProduct, ModuleVertical>;
declare const VERTICAL_LABEL: Record<ModuleVertical, string>;
type VerticalAudience = {
    /** Who signs in to the member portal. */
    member: string;
    members: string;
    /** The organization a build belongs to. */
    org: string;
    /** The people running Staff for that organization. */
    team: string;
    portal: string;
};
declare const VERTICAL_AUDIENCE: Record<ModuleVertical | 'neutral', VerticalAudience>;
type Naming = {
    label: string;
    summary: string;
};
declare function verticalForScope(scope: ModuleNamingScope): ModuleVertical | null;
declare function moduleNaming(module: ProductModuleDef, scope: ModuleNamingScope): Naming;
declare function nameModulesFor(modules: readonly ProductModuleDef[], scope: ModuleNamingScope): ProductModuleDef[];
/** A brand's own modules under that brand's names. */
declare function namedModulesForProduct(product: ModuleProduct): ProductModuleDef[];
declare function namePresetsFor(presets: readonly ModulePreset[], scope: ModuleNamingScope): ModulePreset[];
declare function namedPresetsForProduct(product: ModuleProduct): ModulePreset[];
/** Words a vertical's module names must not use, so a brand never reads as the other. */
declare const VERTICAL_FORBIDDEN_WORDS: Record<ModuleVertical | 'neutral', RegExp>;

/** Brands whose paid checkout builds a customer website. AuraFlux sells a video workspace instead. */
declare const ORDER_PRODUCTS: readonly ["pavilion", "businessrocket"];
type OrderProduct = (typeof ORDER_PRODUCTS)[number];
/**
 * Setup stage of a paid order. Building is automatic; the rest follow Brand Staff clicks:
 * built (Staff customizes on the temp host), signed_off (customer approved the temp host),
 * domain (primary domain attached, waiting on DNS), live (login sent on the primary domain).
 * needs_review means the automatic build failed. welcomed is a legacy stage from before
 * sign-off existed and is treated like built.
 */
declare const ORDER_STAGES: readonly ["building", "built", "needs_review", "signed_off", "domain", "welcomed", "live", "removed"];
type OrderStage = (typeof ORDER_STAGES)[number];
declare const ORDER_ACTIONS: readonly ["retry", "preview-link", "sign-off", "set-domain", "check-domain", "hand-off", "resend-login", "remove-test"];
type OrderAction = (typeof ORDER_ACTIONS)[number];
type OrderActionState = {
    stage: OrderStage;
    billing: OrderBillingState;
    testMode: boolean;
    primaryDomain?: string | null;
};
/**
 * Why a Staff action is not allowed for an order right now, or null when it is.
 * The customer gets no login until hand-off, and hand-off needs sign-off plus a primary
 * domain. A Stripe test order may hand off on its temp host right after sign-off.
 */
declare function orderActionBlocked(action: OrderAction, order: OrderActionState): string | null;
type CustomerDomainResult = {
    ok: true;
    domain: string;
} | {
    ok: false;
    error: string;
};
/** Cleans what Staff typed (URL, trailing dot, case) into a bare customer hostname, or says why not. */
declare function normalizeCustomerDomain(input: string, opts?: {
    reservedDomainRoots?: readonly string[];
}): CustomerDomainResult;
/** The zone the customer's DNS lives in: example.org for www.example.org or example.co.uk. */
declare function registrableDomain(domain: string): string;
/** The www or apex twin that should redirect to the primary domain, or null for other subdomains. */
declare function companionDomain(domain: string): string | null;
type CustomerDnsRecord = {
    zone: string;
    type: 'A' | 'CNAME';
    name: string;
    value: string;
    proxied: false;
};
/** DNS-only records that point the primary domain (and its www/apex twin) at the customer site app. */
declare function customerDomainRecords(domain: string): CustomerDnsRecord[];
/** Billing state, tracked apart from the stage so a failed renewal never undoes setup. */
declare const ORDER_BILLING_STATES: readonly ["paid", "past_due", "cancelled"];
type OrderBillingState = (typeof ORDER_BILLING_STATES)[number];
declare const ORDER_BILLING_EVENTS: readonly ["payment_failed", "payment_recovered", "cancelled", "reactivated"];
type OrderBillingEvent = (typeof ORDER_BILLING_EVENTS)[number];
/** Days after a cancellation before the customer's org and data are removed. */
declare const ORDER_REMOVAL_DAYS = 30;
type PaidOrderIntake = {
    product: OrderProduct;
    stripeCheckoutSessionId: string;
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
    offerId?: string;
    customerName: string;
    adminEmail: string;
    firstName?: string;
    lastName?: string;
    websiteUrl?: string;
    modulePresetId?: string;
    /** Flippa / post-sale Managed App retainer: hosting stays on HSKRG accounts. */
    managedHostingAddOn?: boolean;
    amountCents?: number;
    currency?: string;
};
type PaidOrderBillingUpdate = {
    product: OrderProduct;
    event: OrderBillingEvent;
    occurredAt: string;
    stripeCheckoutSessionId?: string;
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
};
type PaidOrderState = {
    stage: OrderStage;
    billing: OrderBillingState;
    removeAfter: string | null;
};
/** Only a settled first payment builds a site. Unpaid or failed checkouts build nothing. */
declare function checkoutPaymentBuilds(paymentStatus: string | null | undefined): boolean;
declare function orderRemovalDate(cancelledAt: Date): Date;
/**
 * Applies a billing event. A failed renewal only flags the order for Staff;
 * a cancellation schedules removal; reactivating before removal clears it.
 * Removed orders do not change.
 */
declare function applyOrderBillingEvent(state: PaidOrderState, event: OrderBillingEvent, occurredAt: Date): PaidOrderState;
/**
 * Maps a Stripe event to an order billing event. The first invoice is the checkout itself,
 * so only renewals count as failures. Removal starts when the subscription actually ends.
 */
declare function orderBillingEventFromStripe(input: {
    type: string;
    subscriptionStatus?: string | null;
    billingReason?: string | null;
}): OrderBillingEvent | null;
/**
 * A Stripe test-mode checkout never bills and never sends a live cancel, so the 30-day
 * removal cannot start. Only these orders may be removed by Staff on demand.
 */
declare function orderFromTestCheckout(stripeCheckoutSessionId: string | null | undefined): boolean;
declare function orderDueForRemoval(state: PaidOrderState, now: Date): boolean;
/** Pitch for the brand kit job when the order came from checkout, not a sales call. */
declare function orderPitch(intake: Pick<PaidOrderIntake, 'product' | 'customerName' | 'websiteUrl'>): string;
declare function parsePaidOrderIntake(value: unknown): PaidOrderIntake;
declare function safeParsePaidOrderIntake(value: unknown): ContractValidationResult<PaidOrderIntake>;
declare function parsePaidOrderBillingUpdate(value: unknown): PaidOrderBillingUpdate;
declare function safeParsePaidOrderBillingUpdate(value: unknown): ContractValidationResult<PaidOrderBillingUpdate>;

/**
 * Internal package stamp for the brand sync proof.
 * No page imports this. It is not rendered.
 */
declare const HSKRG_PACKAGE_STAMP = "2026-11-18-sync-proof";

declare const OUTBOUND_CONTRACT_VERSION: "outbound.v1";
type OutboundProspect = {
    email: string;
    firstName?: string | null;
    lastName?: string | null;
    company?: string | null;
    title?: string | null;
    website?: string | null;
    city?: string | null;
    fields?: Record<string, string>;
};
/** Empty subject on a follow-up step means "reply in the same thread". */
type OutboundVariant = {
    subject: string;
    body: string;
};
type OutboundStep = {
    id: string;
    delayDays: number;
    variants: OutboundVariant[];
};
/** days: 0 = Sunday … 6 = Saturday, in the window's timezone. endHour is exclusive. */
type OutboundSendWindow = {
    timezone: string;
    startHour: number;
    endHour: number;
    days: number[];
};
type OutboundCampaignSettings = {
    window: OutboundSendWindow;
    mailboxIds: string[];
    stopOnReply: boolean;
    dailyLimit: number;
};
declare const OUTBOUND_REPLY_CLASSES: readonly ["interested", "not_now", "not_interested", "out_of_office", "unsubscribe", "bounce", "reply"];
type OutboundReplyClass = (typeof OUTBOUND_REPLY_CLASSES)[number];
type OutboundEnrollmentStatus = 'draft_pending_approval' | 'active' | 'paused' | 'replied' | 'bounced' | 'unsubscribed' | 'finished';
declare const OUTBOUND_RAMP: {
    readonly startPerDay: 5;
    readonly stepPerDay: 3;
    readonly maxPerMailbox: 50;
};
/** Brand mailboxes also carry customer and hand-off mail. Cap matches weekday cold volume (~50/day). */
declare const OUTBOUND_BRAND_DOMAINS: readonly ["onpavilion.com", "businessrocket.ai", "auraflux.co", "hskrg.com"];
declare const OUTBOUND_BRAND_DAILY_CAP = 50;
/** Suggested Mon–Fri send windows (America/New_York) so campaigns can stagger without exceeding the mailbox cap. */
declare const OUTBOUND_STAGGER_WINDOWS: readonly [{
    readonly label: "morning";
    readonly startHour: 8;
    readonly endHour: 11;
}, {
    readonly label: "midday";
    readonly startHour: 11;
    readonly endHour: 14;
}, {
    readonly label: "afternoon";
    readonly startHour: 14;
    readonly endHour: 17;
}];
declare const OUTBOUND_REQUIRED_DNS: readonly ["mx", "spf", "dkim", "dmarc"];
type OutboundRequiredDns = (typeof OUTBOUND_REQUIRED_DNS)[number];
declare function emailDomain(email: string): string;
declare function isBrandDomainEmail(email: string): boolean;
declare function mailboxCapLimit(email: string): number;
declare function clampMailboxDailyCap(email: string, requested: number): number;
declare const DEFAULT_SEND_WINDOW: OutboundSendWindow;
declare function hashSeed(input: string): number;
/** Resolve `{a|b|c}` spintax deterministically per seed. `{{merge}}` tags are left alone. */
declare function spin(text: string, seed: number): string;
/** `{{first_name}}` or `{{first_name|there}}` with fallback. Unknown keys read prospect.fields, then extra. */
declare function renderMerge(text: string, prospect: OutboundProspect, extra?: Record<string, string>): string;
declare function pickVariantIndex(count: number, seed: number): number;
declare function renderStep(step: OutboundStep, prospect: OutboundProspect, extra: Record<string, string>, seedKey: string, opts?: {
    preferredVariantIndex?: number | null;
}): {
    variantIndex: number;
    subject: string;
    body: string;
};
/** Max touches per campaign (cold + follow-ups + goodbye). */
declare const OUTBOUND_MAX_STEPS = 4;
/** Engagement on the prior outbound message (open pixel / click wrap). */
type OutboundEngagementKind = 'none' | 'opened' | 'clicked';
/**
 * Variant index for follow-ups: last variant is the CTA-shift (opened/clicked, no reply).
 * Variant 0 stays the default "did you see this" path (including 0-open subject change).
 */
declare function pickEngagedVariantIndex(step: OutboundStep, engagement: OutboundEngagementKind): number;
/**
 * Extra days to wait before sending a follow-up when the prior message had zero opens.
 * Cold sat through the step delay already; this adds breathing room + new subject path.
 */
declare const OUTBOUND_NO_OPEN_EXTRA_DAYS = 5;
/** True when we should bump next_at instead of sending (0 opens, still inside the wait). */
declare function shouldDeferNoOpenFollowUp(input: {
    stepIndex: number;
    engagement: OutboundEngagementKind;
    daysSincePriorSend: number;
    noOpenExtraDays?: number;
}): boolean;
/** Event-driven next-touch clock (exact hours/days from the signal). */
type OutboundLastSignal = 'CLICKED' | 'OPENED' | 'ZERO_OPENS' | 'STILL_SILENT';
/** Brand goodbye waits (days after last unanswered FU). */
declare const OUTBOUND_GOODBYE_DAYS: {
    readonly pavilion: 8;
    readonly businessrocket: 7;
    readonly auraflux: 5;
};
/**
 * Exact interval shift matrix for post-deploy validation and engines.
 * CLICKED → +24h · OPENED → +36h · ZERO_OPENS → +5d · STILL_SILENT → brand goodbye days.
 */
declare function calculateNextTouchWindow(lastSignal: OutboundLastSignal, currentBrand: keyof typeof OUTBOUND_GOODBYE_DAYS, now?: Date): Date;
/** Enrollment waiting on Focus Mode Send & Next for touch 1. */
declare const OUTBOUND_DRAFT_PENDING_STATUS: "draft_pending_approval";
/** Reach rollup: METRO_TOTAL = crawlOk + deducedActive + pendingEmailResolve. */
type OutboundReachRegion = {
    region: string;
    crawlOk: number;
    deducedActive: number;
    pendingEmailResolve: number;
    metroTotal: number;
};
declare function buildReachRegion(input: {
    region: string;
    crawlOk: number;
    deducedActive: number;
    pendingEmailResolve: number;
}): OutboundReachRegion;
/** Templates that still contain unresolved `{{tags}}` or spintax after rendering. */
declare function unresolvedTags(text: string): string[];
declare function daysBetween(fromYmd: string, toYmd: string): number;
/** New mailboxes ramp from a few sends a day up to their cap. */
declare function rampDailyCap(input: {
    dailyCap: number;
    rampStartedOn: string;
    today: string;
}): number;
declare function localParts(now: Date, timeZone: string): {
    weekday: number;
    hour: number;
    ymd: string;
};
declare function inSendWindow(now: Date, window: OutboundSendWindow): boolean;
type MailboxCandidate = {
    id: string;
    sentToday: number;
    cap: number;
    lastSentAtMs: number | null;
};
/** Rotation: least-loaded mailbox under its cap that has waited at least minGapMs since its last send. */
declare function pickMailbox(candidates: MailboxCandidate[], nowMs: number, minGapMs: number): string | null;
/** Drop quoted history so classification reads only the new reply. */
declare function stripQuoted(text: string): string;
/** True when headers/body look like a hard bounce / DSN failure. */
declare function isBounceNotice(input: {
    from: string;
    subject: string;
    text: string;
}): boolean;
/** Hard vs soft from DSN status codes in the bounce body. Unknown when the DSN has no clear code. */
type BounceKind = 'hard' | 'soft' | 'unknown';
declare function classifyBounceKind(text: string): BounceKind;
/** Flag mailboxes over this bounce rate; auto-pause at or above AUTO_PAUSE. */
declare const OUTBOUND_BOUNCE_FLAG_RATE = 0.02;
declare const OUTBOUND_BOUNCE_AUTO_PAUSE_RATE = 0.05;
declare function outboundBounceAction(bounceRate: number): 'ok' | 'flag' | 'auto_pause';
/** Pull likely failed recipients from a bounce body (Final-Recipient lines first). */
declare function extractBounceRecipients(text: string, exclude?: string[]): string[];
/** Message-IDs referenced by a DSN (Original-Message-ID / Message-ID lines in the body). */
declare function extractBounceOriginalMessageIds(text: string): string[];
type InboundMailKind = 'human' | 'bounce' | 'deferred' | 'auto' | 'address_change' | 'ooo';
type InboundMailInspection = {
    kind: InboundMailKind;
    replyClass: OutboundReplyClass;
    /** A person wrote back. Auto-replies and DSNs never count. */
    countsAsReply: boolean;
    /** Hard fail: suppress this address on every sequence in this brand database. */
    suppress: boolean;
    /** Stop further steps now (mailbox or tenant does not exist). */
    pauseImmediately: boolean;
    finalRecipient: string;
    action: string;
    status: string;
    diagnostic: string;
    reasonLine: string;
    suggestedEmail: string;
    /** Other extracted addresses staff can one-click into Suggested. */
    suggestedAlternatives: string[];
    oooUntil: string;
    reviewType: string;
};
type InboundMailInput = {
    from?: string;
    subject?: string;
    text?: string;
    contentType?: string;
    headers?: Record<string, string | undefined>;
};
/** Strip HTML to plain text for inbound classification when text/plain is empty or truncated. */
declare function inboundBodyText(input: {
    text?: string | null;
    html?: string | null;
}): string;
/** True when the body announces a new mailbox even if the address is missing or truncated. */
declare function isAddressChangePhrase(text: string): boolean;
/**
 * Decode mailto/%20 encodings and trim so chip candidates are real addresses.
 */
declare function normalizeSuggestedEmail(raw: string): string;
/** Every usable replacement address in the body, in appearance order. */
declare function extractSuggestedEmails(text: string, avoid?: string[]): string[];
type SuggestedEmailPick = {
    suggestedEmail: string;
    alternatives: string[];
};
/**
 * Rank address-change candidates:
 * 1) board/info/office/pta/pto/contact/hello/admin on a new domain (prefer "goes to all")
 * 2) role addresses like president@
 * 3) first extracted address
 */
declare function rankSuggestedEmails(text: string, avoid?: string[]): SuggestedEmailPick;
/** Replacement address from an auto-reply or bounce. Skips the dead mailbox and our own domains. */
declare function extractSuggestedEmail(text: string, avoid?: string[]): string;
declare function extractOooUntil(text: string): string;
/**
 * One inbound message for the outbound desk.
 * Hard failures suppress. A 4.x.x delay is deferred. Auto-replies never count as a person.
 */
declare function inspectInboundMail(input: InboundMailInput): InboundMailInspection;
declare function classifyReply(input: {
    from: string;
    subject: string;
    text: string;
}): OutboundReplyClass;
/** What a reply does to the enrollment. null = keep sending (out of office). */
declare function enrollmentStatusForReply(cls: OutboundReplyClass, stopOnReply: boolean): OutboundEnrollmentStatus | null;
/** Any human reply stops automated email. An out-of-office notice does not. */
declare function suppressesAddress(cls: OutboundReplyClass): boolean;
/** CAN-SPAM: sender identity, a valid postal address, and a working opt-out on every message. */
declare function complianceFooter(input: {
    senderCompany: string;
    postalAddress: string;
    unsubscribeUrl: string;
}): string;
declare function campaignActivationProblems(input: {
    steps: OutboundStep[];
    mailboxCount: number;
    postalAddress: string;
    senderCompany: string;
    window: OutboundSendWindow;
    /**
     * Failed sender DNS checks per mailbox.
     * Brand Google Workspace domains never block Start (SPF/DKIM/DMARC are assumed set).
     * Separate sending domains still hard-block on failed checks.
     */
    mailboxDns?: Array<{
        email: string;
        failed: OutboundRequiredDns[];
    }>;
}): string[];
declare function isValidEmail(email: string): boolean;
declare function parseCsv(text: string): string[][];
declare function parseProspectCsv(text: string): {
    prospects: OutboundProspect[];
    skipped: number;
    error: string | null;
};
/** Focus Mode (human-in-the-loop). Zero auto-dial. Zero auto-blast from this surface. */
declare const OUTBOUND_CALL_OUTCOMES: readonly ["answered_scheduled", "left_voicemail", "no_answer", "bad_info"];
type OutboundCallOutcome = (typeof OUTBOUND_CALL_OUTCOMES)[number];
declare const OUTBOUND_CALL_OUTCOME_LABELS: Record<OutboundCallOutcome, string>;
/** Local wall-clock hours when a human may click-to-call (inclusive start, exclusive end). */
declare const OUTBOUND_CALL_HOURS: {
    readonly startHour: 8;
    readonly endHour: 18;
};
/** Shared Focus email target for every brand Staff (mailbox hard cap stays OUTBOUND_BRAND_DAILY_CAP). */
declare const OUTBOUND_FOCUS_EMAIL_TARGET = 20;
declare const OUTBOUND_FOCUS_VELOCITY_DEFAULTS: {
    readonly emailsPerDay: 20;
    readonly callsPerDay: 40;
};
/** Brand Focus daily targets. All brands share the same 20 email Focus target. */
declare const OUTBOUND_FOCUS_VELOCITY_BY_BRAND: {
    readonly auraflux: {
        readonly emailsPerDay: 20;
        readonly callsPerDay: 40;
    };
    readonly pavilion: {
        readonly emailsPerDay: 20;
        readonly callsPerDay: 40;
    };
    readonly businessrocket: {
        readonly emailsPerDay: 20;
        readonly callsPerDay: 40;
    };
};
declare function focusVelocityDefaults(brand?: string | null): {
    emailsPerDay: number;
    callsPerDay: number;
};
declare const OUTBOUND_UNDO_BUFFER_MS = 4000;
type OutboundFocusEnrollment = {
    campaignId: string;
    campaignName: string;
    status: string;
};
type OutboundFocusLead = {
    id: string;
    email: string;
    name: string;
    title: string | null;
    company: string | null;
    phone: string | null;
    website: string | null;
    city: string | null;
    timezone: string;
    listName: string;
    /** Lower sorts first in Focus. Nulls go after numbered rows. */
    sortKey: number | null;
    fields: Record<string, string>;
    lastActivityAt: string | null;
    lastActivityKind: 'email' | 'call' | null;
    /** Campaign enrollment waiting on Focus Send, or already active after first touch. */
    enrollment?: OutboundFocusEnrollment | null;
};
type OutboundFocusVelocity = {
    emailsSent: number;
    callsMade: number;
    emailTarget: number;
    callTarget: number;
    asOf: string;
};
declare function prospectPhone(fields: Record<string, string> | null | undefined): string | null;
declare function prospectTimezone(fields: Record<string, string> | null | undefined, city: string | null | undefined, fallback?: string): string;
declare function formatLocalClock(now: Date, timeZone: string): string;
/** True when the lead's local hour is inside call hours (8:00 inclusive to 18:00 exclusive). */
declare function isCallableLocalHour(now: Date, timeZone: string, hours?: {
    startHour: number;
    endHour: number;
}): boolean;
/** Sort key: leads currently in call hours first, then earlier local hour (catch morning queue). */
declare function focusQueueSortKey(now: Date, timeZone: string): number;
/** Brand Staff Focus Mode. Each Staff host is already one brand. No cross-brand mega-uploader. */
declare const OUTBOUND_BRAND_IDS: readonly ["auraflux", "pavilion", "businessrocket"];
type OutboundBrandId = (typeof OUTBOUND_BRAND_IDS)[number];
declare const OUTBOUND_INTENTS: readonly ["customer", "partnership", "backlink"];
type OutboundIntent = (typeof OUTBOUND_INTENTS)[number];
declare const OUTBOUND_INTENT_LABELS: Record<OutboundIntent, string>;
/** Map Staff workspace ids (and short aliases) onto the three company brands. */
declare function resolveOutboundBrand(workspaceId: string): OutboundBrandId | null;
declare const OUTBOUND_BRAND_LABELS: Record<OutboundBrandId, string>;
/** Static brand voice injected into every Focus AI draft. */
declare function brandContextForPrompt(brand: OutboundBrandId): string;
declare function brandCheatSheet(brand: OutboundBrandId): string[];
/**
 * Short cold-email starters per brand Staff Outbound.
 * Interest-based CTAs (PDF / short video / brief chat). Plain text. Merge: {{first_name}}, {{company}}.
 * Mailbox signature is appended at send time. Do not invent stats.
 */
type OutboundColdStarter = {
    id: string;
    label: string;
    intent: OutboundIntent;
    /** Step-1 variants (usually two subject lines, same body idea). */
    variants: OutboundVariant[];
};
/** Verified public sample sites (Flippa demo builds, not clients). Apex hosts only. */
declare const BR_DEMO_URL = "https://homeservicesportal.com";
declare const PAV_DEMO_URL = "https://communityboardhq.com";
declare const BR_DEMO_LINE = "Here's an example of what your new website could look like: https://homeservicesportal.com";
declare const PAV_DEMO_LINE = "Here's an example of what your new website could look like: https://communityboardhq.com";
/** PLAT-714: starter of the campaign "Creators Peaks free trial Nov 2026" (7 days, free, no card like every AF trial). */
declare const AF_DESIGN_PARTNER_STARTER_ID = "af-peaks-trial";
/** PLAT-714: the public AuraFlux trial length in days (free, no card). */
declare const AF_TRIAL_DAYS = 7;
declare const OUTBOUND_COLD_STARTERS: Record<OutboundBrandId, OutboundColdStarter[]>;
declare function coldStartersForBrand(brand: OutboundBrandId): OutboundColdStarter[];
declare function coldStartersForIntent(brand: OutboundBrandId, intent: OutboundIntent): OutboundColdStarter[];
declare function coldStarterById(brand: OutboundBrandId, starterId: string): OutboundColdStarter | null;
/**
 * Full brand sequence: cold + follow-up + goodbye (Rule of 3).
 * Follow-up variants: [0] default / 0-open subject change, [1] opened-or-clicked CTA shift.
 */
type OutboundBrandSequence = {
    brand: OutboundBrandId;
    label: string;
    /** Preferred Staff send window for this audience. */
    window: OutboundSendWindow;
    /** Days after cold before follow-up is due (before no-open defer). */
    followUpDelayDays: number;
    /** Days after follow-up before goodbye. */
    goodbyeDelayDays: number;
    steps: OutboundStep[];
};
declare const OUTBOUND_BRAND_SEQUENCES: Record<OutboundBrandId, OutboundBrandSequence>;
declare function brandSequenceFor(brand: OutboundBrandId): OutboundBrandSequence;
/** Steps to paste into a new campaign (cold starter variants override step 0 when provided). */
declare function brandSequenceSteps(brand: OutboundBrandId, starterId?: string | null): OutboundStep[];
/** Extra prompt lines for Brand × Intent. */
declare function brandIntentPrompt(brand: OutboundBrandId, intent: OutboundIntent): string;
/** Field keys reps should see / fill for this brand × intent (stored on prospect.fields). */
declare function brandIntentFieldKeys(brand: OutboundBrandId, intent: OutboundIntent): string[];
/** Business Rocket geo guard: true when lead looks inside NoVA. */
declare function isNovaLocalLead(input: {
    city?: string | null;
    fields?: Record<string, string> | null;
}): boolean;
declare function brandListPrefix(brand: OutboundBrandId): string;
declare function suggestedListName(brand: OutboundBrandId, intent: OutboundIntent): string;
/** Compiled / imported candidates. Not enrolled or Focus-defaulted. */
declare function poolListName(brand: OutboundBrandId): string;
/** Curated list you pick for Focus + campaign weekday runs. */
declare function outboundListName(brand: OutboundBrandId): string;
/** True when the list is a brand outbound (curated) list. */
declare function isOutboundListName(listName: string): boolean;
/** True when the list is a brand pool (review) list. */
declare function isPoolListName(listName: string): boolean;
/** Staff Load from sources / Fetch more result shapes. Brand adapters return these. */
type OutboundSourceLoadResult = {
    loaded: number;
    skipped: number;
    listName: string;
};
type OutboundSourceFetchResult = {
    fetched: number;
    withEmail: number;
    listName: string;
    note: string;
    /** Per-source counts when the brand adapter runs more than one source (AuraFlux). */
    bySource?: Record<string, Record<string, number>>;
};
/**
 * Brand-owned source adapter contract (implemented in each brand Staff app).
 * HSKRG owns this interface and the desk copy; brands own ProPublica / OSM / YouTube / etc.
 */
type OutboundSourceAdapter = {
    brand: OutboundBrandId;
    loadPool: (workspaceId: string, opts?: {
        limit?: number;
    }) => Promise<OutboundSourceLoadResult>;
    fetchMore: (workspaceId: string, opts?: {
        limit?: number;
        source?: string;
    }) => Promise<OutboundSourceFetchResult>;
};
type OutboundSourceDeskCopy = {
    title: string;
    body: string;
    loadLabel: string;
    fetchLabel: string;
};
/** Desk blurb for Load from sources. One model; per-brand wording and data source. */
declare function outboundSourceDeskCopy(brand: OutboundBrandId | null, poolName: string): OutboundSourceDeskCopy;

/** Partnerships and Affiliates Staff contract (partnerships.v1). */
declare const PARTNERSHIPS_CONTRACT_VERSION: "partnerships.v1";
declare const PARTNERSHIP_BRANDS: readonly ["pavilion", "businessrocket", "auraflux"];
type PartnershipBrandId = (typeof PARTNERSHIP_BRANDS)[number];
declare const PARTNERSHIP_BRAND_LABEL: Record<PartnershipBrandId, string>;
declare const PARTNERSHIP_TYPES: readonly ["affiliate", "sponsorship_outbound", "sponsorship_inbound", "brand_collab"];
type PartnershipType = (typeof PARTNERSHIP_TYPES)[number];
declare const PARTNERSHIP_STAGES: readonly ["applied", "approved", "active", "paused", "declined"];
type PartnershipStage = (typeof PARTNERSHIP_STAGES)[number];
declare const PARTNERSHIP_COMMISSION_TYPES: readonly ["percentage", "flat_recurring", "flat_one_time"];
type PartnershipCommissionType = (typeof PARTNERSHIP_COMMISSION_TYPES)[number];
/** Public affiliate portal payout preference. */
declare const AFFILIATE_PAYOUT_PREFERENCES: readonly ["ach", "paypal"];
type AffiliatePayoutPreference = (typeof AFFILIATE_PAYOUT_PREFERENCES)[number];
declare const AFFILIATE_PAYOUT_STATUSES: readonly ["pending", "processing", "paid"];
type AffiliatePayoutStatus = (typeof AFFILIATE_PAYOUT_STATUSES)[number];
declare const AFFILIATE_EVENT_KINDS: readonly ["click", "conversion"];
type AffiliateEventKind = (typeof AFFILIATE_EVENT_KINDS)[number];
declare const AFFILIATE_EVENT_STATUSES: readonly ["pending", "converted"];
type AffiliateEventStatus = (typeof AFFILIATE_EVENT_STATUSES)[number];
/** Outbound Partner Discovery prospect statuses. */
declare const PARTNER_PROSPECT_STATUSES: readonly ["identified", "contacted", "negotiating", "converted"];
type PartnerProspectStatus = (typeof PARTNER_PROSPECT_STATUSES)[number];
type PartnershipNote = {
    id: string;
    at: string;
    text: string;
    by?: string | null;
};
type PartnershipPayout = {
    id: string;
    at: string;
    amount: number;
    method?: string | null;
    note?: string | null;
    status?: AffiliatePayoutStatus | null;
};
type Partnership = {
    id: string;
    brandId: PartnershipBrandId;
    type: PartnershipType;
    partnerName: string;
    contactEmail: string;
    contactName: string;
    stage: PartnershipStage;
    affiliateCode: string | null;
    affiliateLink: string | null;
    commissionType: PartnershipCommissionType | null;
    commissionRate: number | null;
    payoutMethod: string | null;
    payoutPreference: AffiliatePayoutPreference | null;
    achRouting: string | null;
    achAccount: string | null;
    achAccountName: string | null;
    paypalEmail: string | null;
    websiteUrl: string | null;
    audience: string | null;
    /** True when a portal password is set. Never expose the hash. */
    hasPortalLogin: boolean;
    totalReferrals: number;
    totalRevenueGenerated: number;
    totalPayoutsDue: number;
    clicks: number;
    conversions: number;
    notes: PartnershipNote[];
    payouts: PartnershipPayout[];
    createdAt: string;
    updatedAt: string;
};
type AffiliateEvent = {
    id: string;
    partnershipId: string;
    brandId: PartnershipBrandId;
    kind: AffiliateEventKind;
    landingPage: string;
    status: AffiliateEventStatus;
    commissionEarned: number;
    campaign: string | null;
    createdAt: string;
};
type AffiliatePortalOverview = {
    clicks: number;
    conversions: number;
    earnings: number;
    payoutDue: number;
};
type AffiliateCompTier = {
    id: string;
    title: string;
    rule: string;
    detail?: string;
};
type PartnerProspect = {
    id: string;
    brandId: PartnershipBrandId;
    prospectName: string;
    channelUrl: string;
    contactEmail: string;
    status: PartnerProspectStatus;
    notes: string;
    convertedPartnershipId: string | null;
    createdAt: string;
    updatedAt: string;
};
/** Default public referral origins per brand. */
declare const AFFILIATE_BRAND_ORIGIN: Record<PartnershipBrandId, string>;
/** Comp plan copy shown in the affiliate portal Comp Plan tab. */
declare const AFFILIATE_COMP_PLANS: Record<PartnershipBrandId, AffiliateCompTier[]>;
/** Signup default stage. Override per deploy with AFFILIATE_DEFAULT_STAGE. */
declare const AFFILIATE_DEFAULT_STAGE: PartnershipStage;
type PartnershipOverview = {
    activeAffiliates: number;
    totalReferredRevenue: number;
    outstandingPayouts: number;
};
declare function isPartnershipBrandId(v: unknown): v is PartnershipBrandId;
declare function isPartnershipType(v: unknown): v is PartnershipType;
declare function isPartnershipStage(v: unknown): v is PartnershipStage;
declare function isPartnershipCommissionType(v: unknown): v is PartnershipCommissionType;
declare function isAffiliatePayoutPreference(v: unknown): v is AffiliatePayoutPreference;
declare function isAffiliatePayoutStatus(v: unknown): v is AffiliatePayoutStatus;
declare function isAffiliateEventKind(v: unknown): v is AffiliateEventKind;
declare function isAffiliateEventStatus(v: unknown): v is AffiliateEventStatus;
declare function isPartnerProspectStatus(v: unknown): v is PartnerProspectStatus;
declare function partnershipOverview(rows: Partnership[]): PartnershipOverview;
declare function affiliatePortalOverview(row: Partnership): AffiliatePortalOverview;
declare function buildAffiliateReferralLink(brandId: PartnershipBrandId, code: string, opts?: {
    origin?: string;
    campaign?: string;
    path?: string;
}): string;
declare function partnerProspectStatusLabel(status: PartnerProspectStatus): string;
declare function formatCommission(type: PartnershipCommissionType | null | undefined, rate: number | null | undefined): string;
declare function stageLabel(stage: PartnershipStage): string;

declare const PROSPECTS_CONTRACT_VERSION: "prospects.v1";
declare const PROSPECT_SOURCES: readonly ["nces-ccd", "osm", "google-places", "youtube", "kick", "twitch", "propublica"];
type ProspectSource = (typeof PROSPECT_SOURCES)[number];
/** Business Rocket service trades searched on Google Places / directories. */
declare const BR_TRADE_QUERIES: readonly ["HVAC", "plumber", "electrician", "roofer", "roofing contractor", "landscaper", "painter", "general contractor"];
/**
 * Mid-Atlantic metro query tails for Places Text Search (GMB-listed service companies).
 * NoVA first, then neighboring VA/MD/DC counties for 1000+/mo fill.
 */
declare const BR_PLACES_METROS: readonly [{
    readonly label: "Loudoun VA";
    readonly query: "Loudoun County VA";
    readonly county: "Loudoun";
    readonly state: "VA";
}, {
    readonly label: "Fairfax VA";
    readonly query: "Fairfax County VA";
    readonly county: "Fairfax";
    readonly state: "VA";
}, {
    readonly label: "Prince William VA";
    readonly query: "Prince William County VA";
    readonly county: "Prince William";
    readonly state: "VA";
}, {
    readonly label: "Arlington VA";
    readonly query: "Arlington VA";
    readonly county: "Arlington";
    readonly state: "VA";
}, {
    readonly label: "Alexandria VA";
    readonly query: "Alexandria VA";
    readonly county: "Alexandria";
    readonly state: "VA";
}, {
    readonly label: "Falls Church VA";
    readonly query: "Falls Church VA";
    readonly county: "Falls Church";
    readonly state: "VA";
}, {
    readonly label: "Fairfax City VA";
    readonly query: "Fairfax City VA";
    readonly county: "Fairfax City";
    readonly state: "VA";
}, {
    readonly label: "Fauquier VA";
    readonly query: "Fauquier County VA";
    readonly county: "Fauquier";
    readonly state: "VA";
}, {
    readonly label: "Stafford VA";
    readonly query: "Stafford County VA";
    readonly county: "Stafford";
    readonly state: "VA";
}, {
    readonly label: "Spotsylvania VA";
    readonly query: "Spotsylvania County VA";
    readonly county: "Spotsylvania";
    readonly state: "VA";
}, {
    readonly label: "Fredericksburg VA";
    readonly query: "Fredericksburg VA";
    readonly county: "Fredericksburg";
    readonly state: "VA";
}, {
    readonly label: "Richmond VA";
    readonly query: "Richmond VA";
    readonly county: "Richmond";
    readonly state: "VA";
}, {
    readonly label: "Henrico VA";
    readonly query: "Henrico County VA";
    readonly county: "Henrico";
    readonly state: "VA";
}, {
    readonly label: "Chesterfield VA";
    readonly query: "Chesterfield County VA";
    readonly county: "Chesterfield";
    readonly state: "VA";
}, {
    readonly label: "Virginia Beach VA";
    readonly query: "Virginia Beach VA";
    readonly county: "Virginia Beach";
    readonly state: "VA";
}, {
    readonly label: "Norfolk VA";
    readonly query: "Norfolk VA";
    readonly county: "Norfolk";
    readonly state: "VA";
}, {
    readonly label: "Chesapeake VA";
    readonly query: "Chesapeake VA";
    readonly county: "Chesapeake";
    readonly state: "VA";
}, {
    readonly label: "Montgomery MD";
    readonly query: "Montgomery County MD";
    readonly county: "Montgomery";
    readonly state: "MD";
}, {
    readonly label: "Prince Georges MD";
    readonly query: "Prince George's County MD";
    readonly county: "Prince George's";
    readonly state: "MD";
}, {
    readonly label: "Howard MD";
    readonly query: "Howard County MD";
    readonly county: "Howard";
    readonly state: "MD";
}, {
    readonly label: "Anne Arundel MD";
    readonly query: "Anne Arundel County MD";
    readonly county: "Anne Arundel";
    readonly state: "MD";
}, {
    readonly label: "Baltimore MD";
    readonly query: "Baltimore MD";
    readonly county: "Baltimore";
    readonly state: "MD";
}, {
    readonly label: "Baltimore County MD";
    readonly query: "Baltimore County MD";
    readonly county: "Baltimore County";
    readonly state: "MD";
}, {
    readonly label: "Frederick MD";
    readonly query: "Frederick County MD";
    readonly county: "Frederick";
    readonly state: "MD";
}, {
    readonly label: "Washington DC";
    readonly query: "Washington DC";
    readonly county: "District of Columbia";
    readonly state: "DC";
}];
/** Monthly Staff fill target across brands (Rob, 2026-10-30). */
declare const OUTBOUND_MONTHLY_PROSPECT_TARGET = 1000;
/**
 * Places API (New) Text Search is billable (Enterprise SKU). Rob banned agent/Staff
 * use after unexpected Oct 2026 charges. Opt in only with ALLOW_PLACES_BILLABLE=1.
 */
declare const PLACES_API_BILLABLE_DISABLED = "Places API is disabled (Rob, 2026-10-30). Do not call Places Text Search. Set ALLOW_PLACES_BILLABLE=1 only after an explicit cost approval.";
/** Throws unless ALLOW_PLACES_BILLABLE=1. Call before any places.googleapis.com request. */
declare function assertPlacesBillableAllowed(): void;
declare function placesBillableAllowed(): boolean;
declare const PROSPECT_BRANDS: readonly ["pavilion", "businessrocket", "auraflux"];
type ProspectBrand = (typeof PROSPECT_BRANDS)[number];
/**
 * AuraFlux cold-list subscriber/follower bands.
 * Willingness-to-pay heuristic against Creator ($299/mo) and Agency ($999/mo).
 * Plans meter VOD hours, not subs; bands are list filters only.
 */
declare const AF_RISING_SUBS_MIN = 10000;
declare const AF_RISING_SUBS_MAX = 25000;
declare const AF_CREATOR_SUBS_MIN = 25000;
declare const AF_CREATOR_SUBS_MAX = 250000;
declare const AF_AGENCY_SUBS_MIN = 250000;
declare const AF_AGENCY_SUBS_MAX = 1000000;
/**
 * Kick-only lower rising floor for ASMR, Just Chatting, and Pools / Hot Tubs & Bikinis.
 * Other Kick categories keep AF_RISING_SUBS_MIN. Twitch/YouTube unchanged.
 */
declare const AF_KICK_SOFT_CATEGORY_SUBS_MIN = 2500;
type AfAudienceBand = 'rising' | 'creator' | 'agency';
declare function afSubscriberBand(band?: AfAudienceBand): {
    min: number;
    max: number;
};
declare function inAfSubscriberBand(count: number, band?: AfAudienceBand): boolean;
/** Normalize Kick category name/slug for soft-floor matching. */
declare function normalizeAfKickCategoryKey(category: string | null | undefined): string;
/** True for ASMR, Just Chatting, and Pools / Hot Tubs & Bikinis (and short "Pools"). */
declare function isAfKickSoftFloorCategory(category: string | null | undefined): boolean;
/** Rising floor for a Kick category (2.5k soft cats, else 10k). */
declare function afKickSubscriberFloor(category?: string | null): number;
/**
 * Map Kick followers to an audience band, applying the soft-category rising floor when allowed.
 */
declare function afKickBandForFollowers(count: number, category?: string | null): AfAudienceBand | null;
declare function inAfKickPoolBands(count: number, category?: string | null, bands?: readonly AfAudienceBand[]): boolean;
/**
 * AuraFlux long-form filters. AuraFlux turns long streams, VODs, and podcasts into clips,
 * so cold lists keep creators who already publish long-form. Stored as fields.long_form.
 */
type LongFormFlag = 'yes' | 'no';
/** An upload counts as long-form above 20 minutes. */
declare const AF_LONG_FORM_MIN_SECONDS: number;
/** YouTube needs at least this many long uploads, or a matching playlist. */
declare const AF_YOUTUBE_LONG_UPLOADS_MIN = 3;
/** Playlist freshness window for YouTube. */
declare const AF_LONG_FORM_WINDOW_DAYS = 90;
/** Twitch streams must average over one hour when duration data exists. */
declare const AF_TWITCH_AVG_STREAM_MIN_SECONDS: number;
/** Playlist titles that signal podcast, VOD, or full-stream archives. */
declare const AF_LONG_FORM_PLAYLIST_PATTERN: RegExp;
declare function longFormFlag(value: boolean): LongFormFlag;
/** Seconds from an ISO 8601 duration such as PT1H2M3S (YouTube). Invalid input is 0. */
declare function parseIsoDurationSeconds(iso: string | null | undefined): number;
/** Seconds from a Twitch Helix duration such as 3h21m10s. Invalid input is 0. */
declare function parseTwitchDurationSeconds(raw: string | null | undefined): number;
type YoutubeLongFormInput = {
    /** Recent uploads with duration in seconds. */
    uploads: Array<{
        durationSeconds: number;
    }>;
    /** Channel playlists with title and last change (ISO string or ms). */
    playlists?: Array<{
        title: string;
        updatedAt?: string | number | null;
    }>;
    now?: number;
};
/**
 * YouTube: at least 3 uploads over 20 minutes, or a podcast / VOD / full-stream playlist
 * created or updated in the last 90 days.
 */
declare function isYoutubeLongForm(input: YoutubeLongFormInput): boolean;
type TwitchLongFormInput = {
    hasVods: boolean;
    hasHighlights: boolean;
    /** Average archive length in seconds. Null or undefined when unknown. */
    avgStreamSeconds?: number | null;
};
/** Twitch: VODs or highlights exist, and streams average over 1 hour when that is known. */
declare function isTwitchLongForm(input: TwitchLongFormInput): boolean;
/** Mean of positive durations in seconds, or null when none. */
declare function averageSeconds(durations: number[]): number | null;
/** Kick: past broadcasts (VODs) exist. */
declare function isKickLongForm(input: {
    hasVods: boolean;
}): boolean;
/** Pavilion / BR NoVA counties for list geo filters. */
declare const NOVA_PROSPECT_COUNTIES: readonly ["Loudoun", "Fairfax", "Prince William"];
type NovaProspectCounty = (typeof NOVA_PROSPECT_COUNTIES)[number];
/** Cities commonly tagged on VA filings / OSM for the three NoVA counties. */
declare const NOVA_PROSPECT_CITY_HINT: RegExp;
declare function isNovaProspectPlace(input: {
    city?: string | null;
    county?: string | null;
    state?: string | null;
}): boolean;
/** Mid-Atlantic expansion for Pavilion / BR open-data lists (NoVA + rest of VA + MD + DC). */
declare const MIDATLANTIC_PROSPECT_STATES: readonly ["VA", "VIRGINIA", "MD", "MARYLAND", "DC", "DISTRICT OF COLUMBIA"];
/** Extra VA / MD / DC counties beyond the three NoVA counties. */
declare const MIDATLANTIC_PROSPECT_COUNTIES: readonly ["Loudoun", "Fairfax", "Prince William", "Arlington", "Alexandria", "Fauquier", "Stafford", "Spotsylvania", "Fredericksburg", "Hanover", "Henrico", "Chesterfield", "Richmond", "James City", "York", "Hampton", "Newport News", "Norfolk", "Virginia Beach", "Chesapeake", "Portsmouth", "Suffolk", "Montgomery", "Prince George", "Prince George's", "Howard", "Anne Arundel", "Baltimore", "Frederick", "Carroll", "Harford", "Charles", "Calvert", "St. Mary", "St. Mary's"];
/** City hints for Mid-Atlantic filings / OSM (includes NoVA). */
declare const MIDATLANTIC_PROSPECT_CITY_HINT: RegExp;
/** School / district inboxes we never pick for Pavilion parent-org outreach. */
declare const PAVILION_SCHOOL_INBOX_LOCAL: RegExp;
/** All 50 states + DC: Pavilion outbound sourcing is nationwide. */
declare const US_PROSPECT_STATES: readonly ["AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY"];
/** Parse a comma list of state codes (or "all"/"us") into valid US state codes; empty means all. */
declare function parseProspectStates(raw: string | null | undefined): string[];
type ProspectPlace = {
    city?: string | null;
    county?: string | null;
    state?: string | null;
};
/**
 * Local-first rank for sorting: 0 = local (Mid-Atlantic), 1 = everywhere else.
 * Geography is a ranking preference only; never use it to drop a prospect.
 */
declare function prospectLocalRank(input: ProspectPlace): 0 | 1;
/** Tag for CSV fields / UI: 'local' or 'national'. */
declare function prospectGeoTag(input: ProspectPlace): 'local' | 'national';
/** Stable sort, local first. Does not remove anything. */
declare function sortLocalFirst<T>(items: T[], place: (item: T) => ProspectPlace): T[];
/** Local-place check. Use for ranking/tagging only, not as a hard exclude. */
declare function isMidAtlanticProspectPlace(input: {
    city?: string | null;
    county?: string | null;
    state?: string | null;
}): boolean;
/** Prefer parent-group local parts; reject school admin inboxes. */
declare const PAVILION_PARENT_EMAIL_PREFER: RegExp;
/**
 * Pavilion preferred officer locals on the org domain.
 * Prefer these; fall back to PAVILION_ROLE_EMAIL_LOCAL when officers are missing.
 * Also matches freemail patterns like preslegacypto@gmail.com / tres.schoolpto@….
 */
declare const PAVILION_OFFICER_EMAIL_LOCAL: RegExp;
/** Role / board inboxes acceptable when president@ / treasurer@ are not on the site. */
declare const PAVILION_ROLE_EMAIL_LOCAL: RegExp;
/** Template / platform junk never used as a parent-org inbox. */
declare const PAVILION_JUNK_EMAIL: RegExp;
/** Minimum Form 990 total revenue for Pavilion parent-org lists. */
declare const PAVILION_NONPROFIT_REVENUE_MIN = 50000;
declare function looksLikeParentOrgName(name: string): boolean;
/** Where the email came from. Every sourced email keeps its provenance URL. */
type ProspectEmailOrigin = 'listed' | 'site' | 'description';
type SourcedProspect = {
    brand: ProspectBrand;
    source: ProspectSource;
    sourceId: string;
    company: string;
    email: string;
    emailOrigin: ProspectEmailOrigin;
    emailSourceUrl: string;
    website?: string | null;
    city?: string | null;
    state?: string | null;
    phone?: string | null;
    firstName?: string | null;
    segment?: string | null;
    fields?: Record<string, string>;
};
/** Turns "jane [at] school [dot] org" style obfuscation back into an address. */
declare function deobfuscateEmails(text: string): string;
/** Unique, lowercased, plausible contact emails found in HTML or plain text. */
declare function extractEmails(text: string): string[];
/** Placeholder inboxes that must never enter Focus or a send. */
declare function isPlaceholderEmail(email: string | null | undefined): boolean;
/** True when the address is real enough to queue (not empty, not a placeholder). */
declare function isContactableEmail(email: string | null | undefined): boolean;
/** Normalize a phone-ish string to digits (and leading +). Empty → null. */
declare function normalizePhone(raw: string | null | undefined): string | null;
/** Unique phones from HTML (tel: links first, then digit patterns). */
declare function extractPhones(text: string): string[];
/** Best single phone from a list, or null. */
declare function pickContactPhone(phones: string[]): string | null;
/** Copy a source phone onto prospect.fields so Focus dial works. */
declare function applyPhoneToFields(fields: Record<string, string>, phone: string | null | undefined): Record<string, string>;
/** Bare host without www, or null for anything that is not an http(s) URL. */
declare function siteHost(url: string | null | undefined): string | null;
/** https URL for a website field, or null. Drops tracking params and fragments. */
declare function normalizeWebsite(url: string | null | undefined): string | null;
type PickEmailOptions = {
    /** Host of the prospect's own website; same-domain addresses rank first. */
    host?: string | null;
    /** Local-part pattern that marks the right inbox (e.g. PTO for schools). */
    prefer?: RegExp;
    /** Only accept addresses matching `prefer`. */
    requirePreferred?: boolean;
    /** Accept gmail/yahoo/etc. addresses. Off by default for businesses. */
    allowFreemail?: boolean;
    /** Drop addresses whose local part matches (e.g. school principal inboxes). */
    reject?: RegExp;
};
/** Best single contact address for a prospect, or null when none qualifies. */
declare function pickContactEmail(emails: string[], opts?: PickEmailOptions): string | null;
/**
 * Org domains worth mailing: the site host plus non-freemail domains that appear in
 * president@ / treasurer@ addresses on the page.
 */
declare function discoverOrgDomains(emails: string[], siteHostName?: string | null): string[];
/**
 * Pavilion parent-org pick: prefer president@ / treasurer@ on the org domain,
 * then role inboxes (pto@, info@, board@, …). Never school admin inboxes.
 */
declare function pickPavilionParentEmail(emails: string[], host?: string | null): string | null;
/** Pages worth fetching after the homepage, most useful first. */
declare function rankContactLinks(links: Array<{
    href: string;
    text: string;
}>, baseUrl: string, hint?: RegExp, max?: number): string[];
/** Anchor hrefs and their visible text, for rankContactLinks. */
declare function extractLinks(html: string): Array<{
    href: string;
    text: string;
}>;
/**
 * Link-in-bio aggregators used on creator channels.
 * AuraFlux resolves these; they are never treated as the creator's own site.
 */
declare const LINK_IN_BIO_HOST: RegExp;
declare function isLinkInBioHost(host: string | null | undefined): boolean;
/** mailto: targets from HTML anchors (query string stripped). */
declare function extractMailtoEmails(html: string): string[];
/**
 * High-precision freemail matches for YouTube bios and Linktree cards.
 * Does not invent addresses; only extracts published strings.
 */
declare function extractFreemailContacts(text: string): string[];
/** Same-origin child pages worth a depth-2 trade/PTO crawl. */
declare const DEEP_CRAWL_PATH_HINT: RegExp;
/**
 * Absolute same-host URLs from HTML that match contact/about/services hints.
 * Caps results so Staff fetch stays light.
 */
declare function discoverDeepContactUrls(html: string, baseUrl: string, { max, hint }?: {
    max?: number;
    hint?: RegExp;
}): string[];
/** NoVA / Mid-Atlantic OSM bbox (south,west,north,east) for offline Overpass scripts. */
declare const BR_OSM_BBOX_NOVA = "38.5,-77.8,39.3,-76.8";
/** Minimal robots.txt check for one user agent group plus `*`. */
declare function robotsAllows(robotsTxt: string, path: string, agent?: string): boolean;
/**
 * CSV that Outbound's prospect import (parseProspectCsv) reads directly.
 * Extra columns land in prospect custom fields for merge tags.
 */
declare function toOutboundCsv(prospects: SourcedProspect[]): string;

/**
 * SEO engine contracts. Plain data shapes shared by the pure modules in `@hskrg/seo`
 * and every brand Staff surface. No secrets, no provider tokens.
 */
declare const SEO_ENGINE_CONTRACT_VERSION: "seo-engine.v1";
type SeoCannibalizationSeverity = 'low' | 'medium' | 'high';
type SeoCannibalizationPage = {
    url: string;
    clicks: number;
    impressions: number;
    position: number;
};
type SeoCannibalizationHit = {
    query: string;
    pages: SeoCannibalizationPage[];
    severity: SeoCannibalizationSeverity;
};
type SeoKeywordIntent = 'informational' | 'commercial' | 'transactional' | 'navigational' | 'local';
type SeoKeywordCluster = {
    id: string;
    label: string;
    intent: SeoKeywordIntent;
    keywords: string[];
    mappedUrl?: string;
    /** True when no existing page is mapped to this cluster. */
    gap: boolean;
};
type SeoSerpFeatureFlags = {
    query: string;
    aiOverview: boolean;
    featuredSnippet: boolean;
    peopleAlsoAsk: boolean;
    localPack: boolean;
    /** ISO 8601 timestamp. */
    capturedAt: string;
};
type SeoGeoCheck = {
    id: string;
    pass: boolean;
    detail: string;
};
type SeoGeoScore = {
    /** 0 to 100. */
    score: number;
    checks: SeoGeoCheck[];
    summary: string;
};
type SeoFixTicketStatus = 'open' | 'approved' | 'dismissed' | 'applied';
type SeoFixTicketSource = 'site-audit' | 'gsc';
/**
 * Approval gate for Engine fix tickets (Rob 2026-11-14).
 * seo_only: Grok may Approve and apply (or hand apply to Cursor) without waiting on Rob.
 * code_change: CSS, JS, layout, broken assets, server/performance. Still needs Rob Approve.
 */
type SeoFixApplyKind = 'seo_only' | 'code_change';
/** Issue ids that need site code / asset / server work (not meta/content SEO). */
declare const SEO_FIX_CODE_CHANGE_ISSUE_IDS: readonly ["css_broken", "js_broken", "page_has_broken_resource", "image_broken", "slow_page", "page_5xx", "crawl_blocked"];
declare function classifySeoFixApplyKind(issueId: string): SeoFixApplyKind;
type SeoFixTicket = {
    id: string;
    issueId: string;
    url: string;
    title: string;
    proposedFix: string;
    status: SeoFixTicketStatus;
    /** ISO 8601 timestamp. */
    createdAt: string;
    source: SeoFixTicketSource;
    /** Outbound href that redirects (links_to_redirect). */
    href?: string;
    /** Final URL after redirect hops. */
    finalUrl?: string;
};
type SeoContentBrief = {
    primaryKeyword: string;
    secondaryKeywords: string[];
    competitorHeaders: string[];
    targetWordCount: number;
    entities: string[];
    outline: string[];
    notes: string;
};
type SeoBacklinkAlertKind = 'new' | 'lost' | 'toxic' | 'competitor_surge';
type SeoBacklinkAlert = {
    kind: SeoBacklinkAlertKind;
    domain: string;
    url?: string;
    score?: number;
    note: string;
    /** ISO 8601 timestamp. */
    at: string;
};
type SeoInternalLinkSuggestion = {
    fromUrl: string;
    toUrl: string;
    anchor: string;
    reason: string;
};
type SeoTaskRoi = {
    taskId: string;
    effortHours?: number;
    trafficDelta?: number;
    note: string;
};
type SeoClientReport = {
    workspaceId: string;
    /** Human label, for example `2026-09` or `Last 28 days`. */
    period: string;
    gsc: {
        clicks: number;
        impressions: number;
        ctr: number;
    };
    ranks?: {
        gained: number;
        lost: number;
    };
    auditsOpen: number;
    citationsNote?: string;
    /** ISO 8601 timestamp. */
    generatedAt: string;
};

declare const SITE_AUDIT_CONTRACT_VERSION: "site-audit.v1";
type SiteAuditSeverity = 'error' | 'warning' | 'notice';
type SiteAuditCategory = 'http' | 'redirects' | 'links' | 'resources' | 'indexability' | 'content' | 'performance' | 'social' | 'structured-data' | 'site';
type SiteAuditIssueDefinition = {
    id: string;
    label: string;
    severity: SiteAuditSeverity;
    category: SiteAuditCategory;
    fix: string;
};
declare const SITE_AUDIT_ISSUES: readonly [{
    readonly id: "page_4xx";
    readonly label: "4XX page";
    readonly severity: "error";
    readonly category: "http";
    readonly fix: "Restore the page or 301 it to the closest live page, then update internal links.";
}, {
    readonly id: "crawl_blocked";
    readonly label: "Blocked for crawler (401/403/429/202 CAPTCHA)";
    readonly severity: "warning";
    readonly category: "http";
    readonly fix: "The page answered 401/403/429 or a host CAPTCHA challenge (HTTP 202, e.g. SiteGround Anti-Bot) to the audit crawler. That is not the real page. Do not treat on-page findings from the challenge HTML as SEO tickets. Fix bot protection / IP allowlist, or crawl from a path that is not challenged.";
}, {
    readonly id: "page_5xx";
    readonly label: "5XX page";
    readonly severity: "error";
    readonly category: "http";
    readonly fix: "Check server logs for the failing template or plugin.";
}, {
    readonly id: "image_broken";
    readonly label: "Image broken";
    readonly severity: "error";
    readonly category: "resources";
    readonly fix: "Replace or remove image URLs that return 4XX/5XX.";
}, {
    readonly id: "css_broken";
    readonly label: "CSS broken";
    readonly severity: "error";
    readonly category: "resources";
    readonly fix: "Fix or remove stylesheet URLs that fail to load.";
}, {
    readonly id: "js_broken";
    readonly label: "JavaScript broken";
    readonly severity: "error";
    readonly category: "resources";
    readonly fix: "Fix or remove script URLs that fail to load.";
}, {
    readonly id: "page_has_broken_resource";
    readonly label: "Page has broken image, CSS or JS";
    readonly severity: "error";
    readonly category: "resources";
    readonly fix: "Open the page and replace the failing image, stylesheet or script.";
}, {
    readonly id: "page_links_broken";
    readonly label: "Page has links to broken page";
    readonly severity: "error";
    readonly category: "links";
    readonly fix: "Update or remove links that point to 4XX/5XX URLs.";
}, {
    readonly id: "canonical_to_4xx";
    readonly label: "Canonical points to 4XX";
    readonly severity: "error";
    readonly category: "indexability";
    readonly fix: "Point the canonical at a live 200 URL.";
}, {
    readonly id: "duplicate_without_canonical";
    readonly label: "Duplicate pages without canonical";
    readonly severity: "error";
    readonly category: "indexability";
    readonly fix: "Add a self-referencing canonical or merge the duplicate into one page.";
}, {
    readonly id: "schema_validation_error";
    readonly label: "Structured data has schema.org validation error";
    readonly severity: "error";
    readonly category: "structured-data";
    readonly fix: "Fix the JSON-LD so required properties validate.";
}, {
    readonly id: "title_missing";
    readonly label: "Title tag missing or empty";
    readonly severity: "error";
    readonly category: "content";
    readonly fix: "Add a unique, descriptive <title>.";
}, {
    readonly id: "multiple_titles";
    readonly label: "Multiple title tags";
    readonly severity: "error";
    readonly category: "content";
    readonly fix: "Keep one <title>; usually two SEO plugins or a theme are both writing one.";
}, {
    readonly id: "https_to_http_links";
    readonly label: "HTTPS page has internal links to HTTP";
    readonly severity: "error";
    readonly category: "links";
    readonly fix: "Change internal links to https://.";
}, {
    readonly id: "orphan_page";
    readonly label: "Orphan page (has no incoming internal links)";
    readonly severity: "error";
    readonly category: "links";
    readonly fix: "Link to the page from a relevant hub, or remove it from the sitemap.";
}, {
    readonly id: "redirect_3xx";
    readonly label: "3XX redirect";
    readonly severity: "warning";
    readonly category: "redirects";
    readonly fix: "Confirm the redirect is intended and link to the final URL instead.";
}, {
    readonly id: "redirect_chain";
    readonly label: "Redirect chain";
    readonly severity: "warning";
    readonly category: "redirects";
    readonly fix: "Redirect straight to the final URL in one hop.";
}, {
    readonly id: "links_to_redirect";
    readonly label: "Page has links to redirect";
    readonly severity: "warning";
    readonly category: "links";
    readonly fix: "Update internal links to the redirect target.";
}, {
    readonly id: "canonical_to_redirect";
    readonly label: "Canonical points to redirect";
    readonly severity: "warning";
    readonly category: "indexability";
    readonly fix: "Point the canonical at the final 200 URL.";
}, {
    readonly id: "noindex_page";
    readonly label: "Noindex page";
    readonly severity: "warning";
    readonly category: "indexability";
    readonly fix: "Confirm the page should stay out of Google; otherwise remove noindex.";
}, {
    readonly id: "meta_description_missing";
    readonly label: "Meta description tag missing or empty";
    readonly severity: "warning";
    readonly category: "content";
    readonly fix: "Write a unique 110 to 160 character description.";
}, {
    readonly id: "h1_missing";
    readonly label: "H1 tag missing or empty";
    readonly severity: "warning";
    readonly category: "content";
    readonly fix: "Add one H1 that states the page topic.";
}, {
    readonly id: "duplicate_title";
    readonly label: "Duplicate title";
    readonly severity: "warning";
    readonly category: "content";
    readonly fix: "Give each page its own title.";
}, {
    readonly id: "duplicate_description";
    readonly label: "Duplicate meta description";
    readonly severity: "warning";
    readonly category: "content";
    readonly fix: "Give each page its own description.";
}, {
    readonly id: "slow_page";
    readonly label: "Slow page";
    readonly severity: "warning";
    readonly category: "performance";
    readonly fix: "Reduce server time, image weight and render-blocking scripts.";
}, {
    readonly id: "low_word_count";
    readonly label: "Low word count";
    readonly severity: "warning";
    readonly category: "content";
    readonly fix: "Expand with answer-first copy, or merge into a stronger hub page.";
}, {
    readonly id: "missing_alt";
    readonly label: "Missing alt text";
    readonly severity: "warning";
    readonly category: "content";
    readonly fix: "Add descriptive alt text to content images.";
}, {
    readonly id: "robots_txt_missing";
    readonly label: "robots.txt not found";
    readonly severity: "warning";
    readonly category: "site";
    readonly fix: "Serve /robots.txt with a Sitemap: line.";
}, {
    readonly id: "sitemap_missing";
    readonly label: "Sitemap not found";
    readonly severity: "warning";
    readonly category: "site";
    readonly fix: "Publish /sitemap.xml and reference it in robots.txt.";
}, {
    readonly id: "external_4xx";
    readonly label: "External 4XX";
    readonly severity: "warning";
    readonly category: "links";
    readonly fix: "Update or remove outbound links that return 4XX.";
}, {
    readonly id: "external_5xx";
    readonly label: "External 5XX";
    readonly severity: "warning";
    readonly category: "links";
    readonly fix: "Recheck later; remove the link if the site stays down.";
}, {
    readonly id: "noindex_follow";
    readonly label: "Noindex follow page";
    readonly severity: "notice";
    readonly category: "indexability";
    readonly fix: "Fine for utility pages; confirm it is intended.";
}, {
    readonly id: "title_too_long";
    readonly label: "Title too long";
    readonly severity: "warning";
    readonly category: "content";
    readonly fix: "Keep titles under about 60 characters.";
}, {
    readonly id: "title_too_short";
    readonly label: "Title too short";
    readonly severity: "notice";
    readonly category: "content";
    readonly fix: "Use a more descriptive title (30+ characters).";
}, {
    readonly id: "meta_description_too_long";
    readonly label: "Meta description too long";
    readonly severity: "warning";
    readonly category: "content";
    readonly fix: "Trim to about 160 characters.";
}, {
    readonly id: "meta_description_too_short";
    readonly label: "Meta description too short";
    readonly severity: "notice";
    readonly category: "content";
    readonly fix: "Expand to 110 to 160 characters.";
}, {
    readonly id: "multiple_h1";
    readonly label: "Multiple H1 tags";
    readonly severity: "notice";
    readonly category: "content";
    readonly fix: "Keep one H1 and demote the rest to H2.";
}, {
    readonly id: "og_missing";
    readonly label: "Open Graph tags missing";
    readonly severity: "notice";
    readonly category: "social";
    readonly fix: "Add og:title, og:description, og:image and og:url.";
}, {
    readonly id: "og_incomplete";
    readonly label: "Open Graph tags incomplete";
    readonly severity: "notice";
    readonly category: "social";
    readonly fix: "Fill in the missing og:title, og:description, og:image or og:url.";
}, {
    readonly id: "single_internal_link";
    readonly label: "Only one dofollow incoming internal link";
    readonly severity: "warning";
    readonly category: "links";
    readonly fix: "Add contextual links from related pages.";
}, {
    readonly id: "url_too_many_params";
    readonly label: "More than three parameters in URL";
    readonly severity: "notice";
    readonly category: "links";
    readonly fix: "Link to clean URLs; canonicalize filtered variants.";
}, {
    readonly id: "http_to_https";
    readonly label: "HTTP to HTTPS redirect";
    readonly severity: "notice";
    readonly category: "redirects";
    readonly fix: "Link to https:// directly.";
}, {
    readonly id: "external_3xx";
    readonly label: "External 3XX redirect";
    readonly severity: "notice";
    readonly category: "links";
    readonly fix: "Update outbound links to their final URL.";
}, {
    readonly id: "not_in_sitemap";
    readonly label: "Indexable page not in sitemap";
    readonly severity: "notice";
    readonly category: "site";
    readonly fix: "Add indexable pages to the sitemap.";
}, {
    readonly id: "canonical_missing";
    readonly label: "Canonical tag missing";
    readonly severity: "warning";
    readonly category: "indexability";
    readonly fix: "Add a self-referencing canonical to every indexable page.";
}, {
    readonly id: "schema_validation_warning";
    readonly label: "Structured data has schema.org validation warnings";
    readonly severity: "notice";
    readonly category: "structured-data";
    readonly fix: "Add the recommended properties (for example image on Article).";
}, {
    readonly id: "schema_rich_result_error";
    readonly label: "Structured data has Google rich results validation error";
    readonly severity: "warning";
    readonly category: "structured-data";
    readonly fix: "Add the properties Google needs for this rich result type (for example uploadDate and thumbnailUrl on VideoObject).";
}];
type SiteAuditIssueId = (typeof SITE_AUDIT_ISSUES)[number]['id'];
type SiteAuditThresholds = {
    titleMax: number;
    titleMin: number;
    descriptionMax: number;
    descriptionMin: number;
    lowWordCount: number;
    slowPageMs: number;
    maxUrlParams: number;
};
declare const DEFAULT_SITE_AUDIT_THRESHOLDS: SiteAuditThresholds;
type SiteAuditPage = {
    url: string;
    statusCode: number;
    isHtml: boolean;
    title?: string | null;
    titleCount?: number | null;
    description?: string | null;
    h1Count?: number | null;
    wordCount?: number | null;
    canonical?: string | null;
    noindex?: boolean;
    nofollow?: boolean;
    inSitemap?: boolean | null;
    loadMs?: number | null;
    missingAlt?: boolean;
    og?: {
        title: boolean;
        description: boolean;
        image: boolean;
        url: boolean;
    } | null;
    schemaErrors?: boolean;
    /**
     * From a schema validator pass. 'rich-result' means only missing fields Google wants for a rich result;
     * 'warning' means recommended fields only.
     */
    schemaSeverity?: 'error' | 'rich-result' | 'warning' | null;
    linksToRedirects?: boolean;
    brokenResource?: boolean;
    brokenLinks?: boolean;
    inboundInternalLinks?: number | null;
    duplicateTitle?: boolean;
    duplicateDescription?: boolean;
    duplicateContent?: boolean;
    canonicalToBroken?: boolean;
    canonicalToRedirect?: boolean;
    redirectChain?: boolean;
    httpsToHttpLinks?: boolean;
    orphan?: boolean;
};
type SiteAuditResource = {
    url: string;
    type: 'image' | 'stylesheet' | 'script' | 'other';
    statusCode: number | null;
    broken: boolean;
};
type SiteAuditLink = {
    from: string;
    to: string;
    internal: boolean;
    statusCode: number | null;
    broken: boolean;
};
type SiteAuditCrawl = {
    domain: string;
    crawledAt: string;
    provider: 'dataforseo' | 'first-party';
    pages: SiteAuditPage[];
    resources: SiteAuditResource[];
    links: SiteAuditLink[];
    site?: {
        robotsTxt?: boolean | null;
        sitemap?: boolean | null;
    };
};
type SiteAuditIssueRow = {
    id: SiteAuditIssueId;
    label: string;
    severity: SiteAuditSeverity;
    category: SiteAuditCategory;
    fix: string;
    affected: number;
    change: number | null;
    sampleUrls: string[];
    /** Optional per-URL redirect evidence (page url, outbound href, final after hops). */
    sampleDetails?: {
        url: string;
        href?: string;
        finalUrl?: string;
    }[];
};
type SiteAuditOverview = {
    contractVersion: typeof SITE_AUDIT_CONTRACT_VERSION;
    domain: string;
    crawledAt: string;
    provider: SiteAuditCrawl['provider'];
    pagesCrawled: number;
    htmlPages: number;
    healthScore: number;
    totals: Record<SiteAuditSeverity, number>;
    issues: SiteAuditIssueRow[];
};
type BuildSiteAuditOptions = {
    previous?: SiteAuditOverview | null;
    thresholds?: Partial<SiteAuditThresholds>;
    sampleLimit?: number;
};
declare function buildSiteAuditOverview(crawl: SiteAuditCrawl, options?: BuildSiteAuditOptions): SiteAuditOverview;
type DataForSeoOnPageInput = {
    domain: string;
    crawledAt: string;
    summary: unknown;
    pages: unknown[];
    resources?: unknown[];
    links?: unknown[];
    nonIndexable?: unknown[];
    /** Raw `/on_page/microdata` result per page URL. */
    microdata?: Record<string, unknown>;
    /** Direct fetch results; a definitive answer overrides the crawler's domain checks, which fail on bot-blocking hosts. */
    siteProbe?: {
        robotsTxt?: boolean | null;
        sitemap?: boolean | null;
    };
};
declare function classifyDataForSeoMicrodata(result: unknown): SiteAuditPage['schemaSeverity'];
declare function siteAuditCrawlFromDataForSeo(input: DataForSeoOnPageInput): SiteAuditCrawl;

/**
 * social-cadence.v1 — required posting cadence per brand (slots open / filled).
 * Fill drafts only open cells in a rolling window. Short packs repurpose one
 * creative across YouTube + TikTok + Instagram.
 */
declare const SOCIAL_CADENCE_CONTRACT_VERSION: "social-cadence.v1";
declare const SOCIAL_CADENCE_KINDS: readonly ["feed", "short", "video"];
type SocialCadenceKind = (typeof SOCIAL_CADENCE_KINDS)[number];
/** One short pack occupies every short-capable channel that day. */
declare const SOCIAL_CADENCE_SHORT_PACK: "pack:shorts";
type SocialCadenceShortPack = typeof SOCIAL_CADENCE_SHORT_PACK;
type SocialCadenceChannelRef = readonly string[] | SocialCadenceShortPack;
type SocialCadenceLane = {
    kind: SocialCadenceKind;
    channels: SocialCadenceChannelRef;
    /** ISO weekdays: 1 = Monday … 7 = Sunday. */
    weekdays: readonly number[];
    hour: number;
    minute: number;
    /** Target posts (or packs) per ISO week. */
    perWeek: number;
    /**
     * Post only every Nth ISO week (TikTok long form is every 2 weeks). Weeks are counted from
     * ISO week 1, so the same weeks are picked on every run. Omit for weekly.
     */
    everyWeeks?: number;
    /**
     * PLAT-861: at most this many posts a calendar month (Rob 12/3: 3 long videos a month). The lane
     * runs on the first N occurrences of its weekday in each month (1st, 2nd, 3rd Thursday), so every
     * run picks the same days. Omit for no monthly cap.
     */
    perMonth?: number;
};
type SocialCadencePlan = {
    version: typeof SOCIAL_CADENCE_CONTRACT_VERSION;
    /** Brand product key: pavilion | businessrocket | auraflux */
    product: string;
    lanes: readonly SocialCadenceLane[];
};
type SocialCadenceProblem = {
    field: string;
    message: string;
};
declare function isShortPackRef(channels: SocialCadenceChannelRef): channels is SocialCadenceShortPack;
declare function validateSocialCadencePlan(plan: SocialCadencePlan): SocialCadenceProblem[];
/** YouTube and TikTok take video only: no image (feed) posts. */
declare const VIDEO_ONLY_CHANNELS: readonly ["youtube", "tiktok"];
declare function imagePostAllowedOnChannel(channel: string): boolean;
/**
 * Default cadence:
 * - 3 short packs/week (Mon/Wed/Fri)
 * - 1 YouTube long Fri
 * - 3 feed/week Mon/Wed/Fri (Meta / LinkedIn / IG)
 * - 2 GBP/week Tue/Thu (1 to 2 is the sweet spot; do not match feed 3×)
 */
declare const DEFAULT_SHORT_PACK_WEEKDAYS: readonly [1, 3, 5];
declare const DEFAULT_SHORT_PACKS_PER_WEEK = 3;
declare const DEFAULT_FEED_WEEKDAYS: readonly [1, 3, 5];
declare const DEFAULT_FEED_PER_WEEK = 3;
/** Google Business Profile: Tue / Thu (2 posts/week). */
declare const DEFAULT_GBP_WEEKDAYS: readonly [2, 4];
declare const DEFAULT_GBP_PER_WEEK = 2;
declare const DEFAULT_LONG_FORM_WEEKDAYS: readonly [5];
declare const DEFAULT_LONG_FORM_PER_WEEK = 1;
declare const DEFAULT_CADENCE_SLOT_HOUR = 9;
declare const DEFAULT_CADENCE_SLOT_MINUTE = 30;
declare const DEFAULT_LONG_FORM_HOUR = 11;
declare const DEFAULT_LONG_FORM_MINUTE = 0;
declare const DEFAULT_CADENCE_WINDOW_WEEKS = 4;
/**
 * Per channel cadence, per brand (AF, BR, Pavilion, RCG). Monthly targets are 4 ISO weeks.
 *
 * PLAT-861, Rob's final plan (12/3), the BY-DAY model: "each day you post you are posting one
 * render of image+text or video to all video platforms and all image+text platforms".
 *   - Video days Mon / Wed / Fri (12 Shorts a month): one Short render the same day to TikTok,
 *     YouTube Shorts, Instagram Reels, Facebook video and LinkedIn video.
 *   - Image+text days Tue / Thu / Sat (about 13 a month): one image and caption the same day to
 *     Facebook, Instagram and LinkedIn.
 *   - Long videos: 3 a month on the first 3 Thursdays, YouTube ONLY (no TikTok long).
 *   - Google Business, 2 posts a week: Mon (that day's Short cover, plus the Short in the profile's
 *     videos) and Thu (that day's image). Every Short also goes to the profile's videos
 *     (runGbpProfileVideos), with or without a GBP post.
 * Posts a month (AF, BR with GBP): TikTok 12, YouTube 15, Instagram 25, Facebook 25, LinkedIn 25,
 * GBP 8, about 110. Clients use {@link CHANNEL_CADENCE_CLIENT}.
 */
type ChannelCadenceRow = {
    kind: SocialCadenceKind;
    perWeek: number;
    weekdays: readonly number[];
    everyWeeks?: number;
    /** PLAT-861: monthly cap (first N of the weekday each month). */
    perMonth?: number;
};
/** PLAT-861: long videos each brand makes a month (Rob 12/3 final numbers), YouTube only. */
declare const LONG_VIDEOS_PER_MONTH = 3;
/** PLAT-861: distinct Shorts each brand makes a month. */
declare const SHORTS_PER_MONTH = 12;
/** PLAT-861: video days (one Short render, every video platform the same day). */
declare const SHORT_DAYS: readonly [1, 3, 5];
/** PLAT-861: image+text days (one image and caption, every image+text platform the same day). */
declare const IMAGE_DAYS: readonly [2, 4, 6];
/** PLAT-861: long video day, YouTube only (the first LONG_VIDEOS_PER_MONTH Thursdays). */
declare const LONG_VIDEO_DAYS: readonly [4];
/** PLAT-861 (Rob 12/3): Google Business gets 2 posts a week. */
declare const GBP_POSTS_PER_WEEK = 2;
/** PLAT-861: GBP's video day (Mon: the Short's cover) and image day (Thu: that day's image). */
declare const GBP_SHORT_DAYS: readonly [1];
declare const GBP_IMAGE_DAYS: readonly [4];
declare const CHANNEL_CADENCE_V2: Readonly<Record<string, readonly ChannelCadenceRow[]>>;
/**
 * PLAT-861 (Rob 12/3 final: "the clients are only for the channels they are wired for"): client
 * workspaces with no video post image+text only, on the image days, on the channels they are wired
 * for, one image a day on every wired channel. The Facebook client (Facebook only while only
 * Facebook is wired): 3 a week, Tue / Thu / Sat (Instagram and LinkedIn the same days if wired).
 * The GBP-only client: 2 a week, Tue / Thu.
 */
declare const CLIENT_IMAGE_DAYS: readonly [2, 4, 6];
declare const CLIENT_GBP_DAYS: readonly [2, 4];
declare const CHANNEL_CADENCE_CLIENT: Readonly<Record<string, readonly ChannelCadenceRow[]>>;
/**
 * Rob's 11/26 per channel cadence (before PLAT-861), kept so older behaviour stays testable:
 * YouTube 12 + 4, TikTok 16 + 2, Facebook 12 + 4, Instagram 12 + 8, LinkedIn 12 + 4, GBP 8 + 4.
 */
declare const CHANNEL_CADENCE_1126: Readonly<Record<string, readonly ChannelCadenceRow[]>>;
/**
 * PLAT-861: how each video platform carries the day's Short (all the same day).
 * - 'home': the pack makes it there (YouTube Shorts, TikTok, Instagram Reels).
 * - 'video': the same render as a native video post (Facebook, LinkedIn).
 * - 'cover': the Short's cover still and copy as a post on GBP's video day (Mon); every Short also
 *   goes to the profile's media (Google Business: the API takes no video in a post).
 */
declare const SHORT_CARRIAGE: Readonly<Record<string, 'home' | 'video' | 'cover'>>;
/** PLAT-861: what a posting day carries. */
type CadenceDayKind = 'short' | 'image' | 'long';
/**
 * PLAT-861 by-day model: the one shared asset each ISO weekday carries ('short' or 'image'; a day
 * with only a long video is 'long'). Brands: Mon / Wed / Fri Short, Tue / Thu / Sat image. The
 * YouTube-only long video (first 3 Thursdays) rides alongside the day's image and is not counted.
 */
declare function cadenceDayKinds(table: Readonly<Record<string, readonly ChannelCadenceRow[]>>): Record<number, CadenceDayKind | null>;
/** PLAT-861: weekdays where a table plans both a Short and an image (two shared assets; must be empty). */
declare function cadenceDayConflicts(table: Readonly<Record<string, readonly ChannelCadenceRow[]>>): Array<{
    weekday: number;
    kinds: CadenceDayKind[];
}>;
/** Weeks per cadence month. Rob's monthly numbers are 4 ISO weeks. */
declare const CADENCE_MONTH_WEEKS = 4;
/** Monthly target for one lane: perWeek over 4 weeks, divided by everyWeeks (or perMonth when set). */
declare function monthlyLaneTarget(lane: {
    perWeek: number;
    everyWeeks?: number;
    perMonth?: number;
}): number;

/**
 * PLAT-642: the one "is this post day open?" rule. The Staff slot picker ("Post day (open slots
 * only)"), the Approve / reschedule check (grok-bot reviewGrokApproval: "That channel already has
 * a post that day.") and the preflight check schedule.one-per-channel-per-day all call this, so a
 * picker can never offer a day Approve refuses.
 *
 * The rule (Rob's per channel cadence, CHANNEL_CADENCE_V2, PLAT-422): one post per channel per
 * day, any format. A YouTube Short and a YouTube video on the same day clash (V2 puts long-form
 * YouTube on Thursday for this reason). The day is the America/New_York calendar day of the
 * instant, whatever the viewer's browser time zone. The post's own row never counts. Scheduled,
 * publishing and published rows hold the day; the picker may also count drafts (stricter only).
 */
declare const SOCIAL_DAY_SLOT_TIME_ZONE = "America/New_York";
/** Rows that hold a channel's day for Approve. */
declare const SOCIAL_DAY_SLOT_STATUSES: readonly ["scheduled", "publishing", "published"];
declare const SOCIAL_DAY_SLOT_RULE = "One post per channel per day, any format (a YouTube Short and a YouTube video share the limit), on the New York calendar day. The post itself never counts.";
type SocialDaySlotRow = {
    id: string;
    channel: string;
    status: string;
    scheduledAt?: string | Date | null;
    format?: string | null;
};
/** YYYY-MM-DD of the instant in the slot time zone; '' when the value is not a time. */
declare function socialSlotDayKey(at: string | Date | null | undefined, timeZone?: string): string;
/** Networks a channel id covers ('meta+instagram' covers facebook and instagram). */
declare function socialSlotNetworks(channel: string | null | undefined): string[];
/** Do two channel ids share a network (meta and facebook are the same network)? */
declare function socialSlotChannelsOverlap(a: string | null | undefined, b: string | null | undefined): boolean;
type SocialDaySlotOpts = {
    /** Extra statuses that hold the day (the picker passes 'draft'). Never fewer than the Approve set. */
    alsoStatuses?: readonly string[];
    timeZone?: string;
};
/**
 * The row that already holds this channel's day, or null when the day is open for the candidate.
 * `candidate.id` is excluded (a Failed post being re-approved does not block itself).
 */
declare function socialChannelDayClash<T extends SocialDaySlotRow>(rows: readonly T[], candidate: {
    id?: string | null;
    channel: string;
    scheduledAt: string | Date | null | undefined;
}, opts?: SocialDaySlotOpts): T | null;
/** Days (YYYY-MM-DD, slot time zone) this channel already has a post on, for the candidate. */
declare function socialChannelDaysTaken(rows: readonly SocialDaySlotRow[], candidate: {
    id?: string | null;
    channel: string;
}, opts?: SocialDaySlotOpts): Set<string>;

declare const SOCIAL_POST_CONTRACT_VERSION: "social-post.v1";
declare const SOCIAL_VISUAL_TYPES: readonly ["image", "carousel", "infographic", "video", "gif"];
type SocialVisualType = (typeof SOCIAL_VISUAL_TYPES)[number];
/** 1.91:1 is the LinkedIn link preview (1200x627). 4:3 is the gated Google Business canvas (SOCIAL_GBP_4X3). */
declare const SOCIAL_ASPECT_RATIOS: readonly ["1:1", "4:5", "9:16", "16:9", "1.91:1", "4:3"];
type SocialAspectRatio = (typeof SOCIAL_ASPECT_RATIOS)[number];
type SocialVideoStoryboard = {
    hookVisual: string;
    bodyVisual: string;
    captions: string;
    voiceover: string;
    /** Multi-scene beat sheet for the FFmpeg compositor. Optional for legacy drafts. */
    beats?: SocialVideoBeatSheet;
};
declare const SOCIAL_VIDEO_SCENE_SOURCES: readonly ["canva_asset", "portal_clip", "ai_gallery", "site_ui"];
type SocialVideoSceneSource = (typeof SOCIAL_VIDEO_SCENE_SOURCES)[number];
declare const SOCIAL_VIDEO_CAMERA_MOTIONS: readonly ["zoom-in", "pan-left", "static-ui"];
type SocialVideoCameraMotion = (typeof SOCIAL_VIDEO_CAMERA_MOTIONS)[number];
declare const SOCIAL_VIDEO_TRANSITIONS: readonly ["smoothleft", "wiperight", "slideup", "fade", "concat"];
type SocialVideoTransition = (typeof SOCIAL_VIDEO_TRANSITIONS)[number];
type SocialVideoScene = {
    /** Scene length in seconds. Shorts: 2.5 to 4.2. */
    duration: number;
    source: SocialVideoSceneSource;
    /** Library / gallery asset id when not a live portal route. */
    assetId?: string;
    /** Staff route for portal_clip scenes (e.g. /staff/social/queue). */
    portalRoute?: string;
    cameraMotion: SocialVideoCameraMotion;
    transitionIn: SocialVideoTransition;
    captionHighlightWords?: string[];
};
type SocialVideoBeatSheet = {
    scenes: SocialVideoScene[];
};
/** Shorts: 8 to 12 scenes, 2.5 to 4.2s each. */
declare const SOCIAL_VIDEO_SHORTS_SCENE_MIN = 8;
declare const SOCIAL_VIDEO_SHORTS_SCENE_MAX = 12;
declare const SOCIAL_VIDEO_SHORTS_DURATION_MIN = 2.5;
declare const SOCIAL_VIDEO_SHORTS_DURATION_MAX = 4.2;
/** Long-form: never more than 12s continuous portal_clip without B-roll. */
declare const SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS = 12;
/** `imagePrompt` is always required: it is the post image, or the cover frame when the type is video. */
type SocialVisualSpec = {
    type: SocialVisualType;
    aspectRatio: SocialAspectRatio;
    concept: string;
    overlayText: string;
    imagePrompt: string;
    videoPrompt?: string;
    storyboard?: SocialVideoStoryboard;
};
type SocialPostDraft = {
    hook: string;
    body: string;
    cta: string;
    visual: SocialVisualSpec;
    hashtags: string[];
};
declare const SOCIAL_HOOK_MAX = 120;
declare const SOCIAL_HASHTAGS_MIN = 3;
declare const SOCIAL_HASHTAGS_MAX = 5;
/**
 * PLAT-932: the one per-channel hashtag table (writer and preflight text.hashtag-count read it).
 * YouTube counts the description's hashtags. Google Business takes none.
 */
declare const SOCIAL_HASHTAG_LIMITS: Readonly<Record<string, {
    min: number;
    max: number;
}>>;
/** The hashtag range for a channel (by key or a network label such as "Facebook Page"). Default 3 to 5. */
declare function socialHashtagLimits(channel?: string | null): {
    min: number;
    max: number;
};
declare const WEAK_CTA_PATTERNS: readonly RegExp[];
type SocialPostProblem = {
    field: string;
    message: string;
};
/** opts.channel (PLAT-932): check the hashtag count against that channel's range (Facebook 1 to 3). */
declare function validateSocialPostDraft(draft: SocialPostDraft, opts?: {
    channel?: string | null;
}): SocialPostProblem[];
/** Validate multi-scene beat sheet pacing and asset rotation. */
declare function validateSocialVideoBeatSheet(beats: SocialVideoBeatSheet, aspectRatio?: SocialAspectRatio): SocialPostProblem[];
/** Caption text in posting order: hook, body, call to action, hashtags. */
declare function composeSocialPostText(draft: SocialPostDraft): string;

/**
 * Server-safe dry-run / unit guard. Lives in contracts (no React) so login
 * pages can call it from RSC without pulling @hskrg/sign-in's 'use client' bundle.
 */
declare function assertGoogleButtonParity(opts: {
    googleAction: string | null | undefined;
    providerRegistered: boolean;
    host?: string;
}): void;
/** True when a login page may safely pass googleAction to SignInScreen. */
declare function googleButtonAllowed(opts: {
    providerRegistered: boolean;
    hostAllowed: boolean;
}): boolean;

/**
 * Enterprise Staff role model (staff-roles.v1).
 *
 * One definition for Pavilion, Business Rocket, and AuraFlux Brand Staff.
 *
 * - **Staff**: signed-in user on that brand's staff allowlist. Sees job-related
 *   Staff desks (Outbound, Social, Video, Blog, Newsletter, SEO, SMS, …).
 * - **Superadmin**: only Robert's own accounts. Holdco / cross-brand,
 *   user and role management, billing settings.
 * - **Customer**: never sees Brand Staff desks.
 *
 * Email allowlists live in `staff-roles-emails.ts`. Prefer importing emails from
 * `@hskrg/contracts/staff-roles-emails` in server code so login client chunks
 * do not ship the list when they only need `@hskrg/contracts/sign-in`.
 */

declare const STAFF_ROLES_CONTRACT: "staff-roles.v1";
/** Platform roles shared across brand Brand Staff (not Client Staff desk roles). */
type EnterpriseStaffRole = 'customer' | 'staff' | 'superadmin';
declare const ENTERPRISE_ROLES: Readonly<{
    CUSTOMER: "customer";
    STAFF: "staff";
    SUPERADMIN: "superadmin";
}>;
/** Higher number may access everything a lower number may. */
declare const ENTERPRISE_ROLE_LEVEL: Readonly<Record<EnterpriseStaffRole, number>>;
type BrandStaffProduct = 'pavilion' | 'businessrocket' | 'auraflux' | 'rcg';
/**
 * Where each brand resolves its Staff allowlist (adapters own the IO).
 * Shared package only documents the contract so brands cannot invent a second meaning.
 */
declare const BRAND_STAFF_ALLOWLIST_SOURCE: Readonly<Record<BrandStaffProduct, {
    summary: string;
    domains: readonly string[];
    envHints: readonly string[];
    stores: readonly string[];
}>>;
declare function emailMatchesStaffDomains(email: string | null | undefined, domains: readonly string[]): boolean;
/**
 * AuraFlux Staff allowlist (pure): Superadmin emails count as Staff for desk access;
 * domain + optional env extras grant Staff; never promotes a random customer email.
 */
declare function isAurafluxStaffAllowlistedEmail(email: string | null | undefined, opts?: {
    staffEmailsEnv?: string | null;
    superadminEmailsEnv?: string | null;
}): boolean;
declare function normalizeEnterpriseRole(raw: string | null | undefined): EnterpriseStaffRole;
declare function enterpriseRoleAtLeast(role: string | null | undefined, min: EnterpriseStaffRole): boolean;
/**
 * Resolve effective Brand Staff role from email + stored role.
 * Demotes anyone who is not on the Superadmin list even if the DB still says superadmin.
 */
declare function resolveEnterpriseStaffRole(input: {
    email: string | null | undefined;
    storedRole?: string | null;
    brand: BrandStaffProduct;
    staffEmailsEnv?: string | null;
    superadminEmailsEnv?: string | null;
    /** When true, treat brand allowlist / stored staff as Staff. */
    onBrandStaffAllowlist?: boolean;
}): EnterpriseStaffRole;

/**
 * One status policy for Staff screens, rollups, and the Fleet report.
 *
 * Nobody posts by hand anymore (2026-11-24). Every Social channel is one of:
 * - Buffer: Buffer publishes approved posts (cutover on for that brand and channel)
 * - Native auto-publish: our own adapters publish (Facebook, Instagram, LinkedIn, YouTube)
 * - Off: not published (for example Pavilion GBP until Google verifies it)
 * - Not managed: the client runs it (a client profile with `gbpNotManaged`)
 *
 * Brand ads are off. A client profile with `googleAdsConnect` can Connect/Reconnect Google Ads
 * (passkey may still appear; account picker first). Client profiles: see client-orgs.ts.
 */

declare const BUFFER_LABEL = "Buffer";
declare const NATIVE_AUTO_LABEL = "Native auto-publish";
declare const CHANNEL_OFF_LABEL = "Off";
declare const PAVILION_GBP_OFF_LABEL = "Off (awaiting Google verification)";
declare const NOT_MANAGED_LABEL = "Not managed";
declare const ADS_OFF_LABEL = "Ads off";
declare const ADS_PASSKEY_BLOCKED_LABEL = "Blocked: passkey reconnect needed";
/** @deprecated Kept so older imports compile. Nothing is by hand; GBP reads Buffer, Off, or Not managed. */
declare const GBP_BY_HAND_LABEL = "Buffer";
/** @deprecated A client that runs its own GBP is Not managed. */
declare const GBP_NOT_APPLICABLE_LABEL = "Not managed";
/** @deprecated TikTok is Buffer or Off. */
declare const TIKTOK_ON_HOLD_LABEL = "Off";
/** @deprecated TikTok is Buffer or Off. */
declare const TIKTOK_AUTO_LABEL = "Buffer";
declare const BUFFER_READY_LABEL = "Buffer";
/** The HSKRG brands, built in. Client orgs come from `configureClientOrgs` or the `clients` argument. */
declare const STAFF_SURFACE_BRANDS: readonly ["businessrocket", "pavilion", "auraflux", "rcg"];
type StaffSurfaceBrand = (typeof STAFF_SURFACE_BRANDS)[number];
/** A brand, or a client org id from the client profiles. */
type StaffSurfaceOrg = StaffSurfaceBrand | (string & {});
/** Map a Staff workspace id onto the org the surface rules use. Unknown ids fall back to pavilion. */
declare function staffSurfaceOrg(workspaceId: string | null | undefined, clients?: readonly ClientOrgProfile[] | null): StaffSurfaceOrg;
/**
 * Buffer cutover per brand and channel, as set in PLAT-241 (73be186). Used when a caller has not
 * read the live vault flag. A live flag (`buffer` argument below) always wins. Client defaults
 * live on the client profile (`bufferDefaults`).
 */
declare const BUFFER_CUTOVER_DEFAULTS: Readonly<Record<string, Partial<Record<BufferChannel, boolean>>>>;
/** Live Buffer state for one channel, read from the vault (`loadBufferConnectionPublic`). */
type BufferSurfaceState = {
    cutover: boolean;
    mapped: boolean;
};
/** Cutover on and a Buffer channel id mapped: Buffer owns publishing. */
declare function bufferReady(state?: Partial<BufferSurfaceState> | null): boolean;
type ChannelPublishMode = 'buffer' | 'native' | 'off' | 'not_managed';
type ChannelSurface = {
    mode: ChannelPublishMode;
    label: string;
    /** True when someone at HSKRG publishes this channel (Buffer or native). */
    applicable: boolean;
    buffer: boolean;
    native: boolean;
    /** @deprecated Always false. Kept so older callers compile. */
    byHand: false;
    canConnect: boolean;
};
/** The one answer for "how does this channel publish?" Never by hand. */
declare function channelSurface(workspaceId: string | null | undefined, channel: string, buffer?: Partial<BufferSurfaceState> | null, clients?: readonly ClientOrgProfile[] | null): ChannelSurface;
declare function gbpSurface(workspaceId: string | null | undefined, buffer?: Partial<BufferSurfaceState> | null, clients?: readonly ClientOrgProfile[] | null): ChannelSurface;
declare function googleAdsSurface(workspaceId: string | null | undefined, clients?: readonly ClientOrgProfile[] | null): {
    label: typeof ADS_OFF_LABEL | typeof ADS_PASSKEY_BLOCKED_LABEL;
    canConnect: boolean;
    connected: false;
};
declare function metaAdsSurface(workspaceId: string | null | undefined, clients?: readonly ClientOrgProfile[] | null): {
    label: 'Connected' | typeof ADS_OFF_LABEL;
    canConnect: false;
    connected: boolean;
};
declare function tiktokSurface(workspaceId: string | null | undefined, buffer?: Partial<BufferSurfaceState> | null, clients?: readonly ClientOrgProfile[] | null): ChannelSurface;

export { ADS_CONTRACT_VERSION, ADS_OFF_LABEL, ADS_PASSKEY_BLOCKED_LABEL, ADS_STALE_DAYS, AFFILIATE_BRAND_ORIGIN, AFFILIATE_COMP_PLANS, AFFILIATE_DEFAULT_STAGE, AFFILIATE_EVENT_KINDS, AFFILIATE_EVENT_STATUSES, AFFILIATE_PAYOUT_PREFERENCES, AFFILIATE_PAYOUT_STATUSES, AF_AGENCY_SUBS_MAX, AF_AGENCY_SUBS_MIN, AF_CREATOR_SUBS_MAX, AF_CREATOR_SUBS_MIN, AF_DESIGN_PARTNER_STARTER_ID, AF_KICK_SOFT_CATEGORY_SUBS_MIN, AF_LONG_FORM_MIN_SECONDS, AF_LONG_FORM_PLAYLIST_PATTERN, AF_LONG_FORM_WINDOW_DAYS, AF_RISING_SUBS_MAX, AF_RISING_SUBS_MIN, AF_TRIAL_DAYS, AF_TWITCH_AVG_STREAM_MIN_SECONDS, AF_YOUTUBE_LONG_UPLOADS_MIN, type AdsCampaignLiveStatus, type AdsDraftProblem, type AdsPlatform, type AfAudienceBand, type AffiliateCompTier, type AffiliateEvent, type AffiliateEventKind, type AffiliateEventStatus, type AffiliatePayoutPreference, type AffiliatePayoutStatus, type AffiliatePortalOverview, BANNED_MARKETING_PHRASES, BLOG_ANSWER_MAX_WORDS, BLOG_CLUSTER_MAX_POSTS, BLOG_CLUSTER_MIN_POSTS, BLOG_CONCLUSION_HEADING, BLOG_DRAFT_CONTRACT_VERSION, BLOG_EXTERNAL_LINKS_MAX, BLOG_EXTERNAL_LINKS_MIN, BLOG_FAQ_MAX, BLOG_FAQ_MIN, BLOG_INTERNAL_LINKS_EXTRA_LONG_WORDS, BLOG_INTERNAL_LINKS_LONG_MAX, BLOG_INTERNAL_LINKS_LONG_WORDS, BLOG_INTERNAL_LINKS_MAX, BLOG_INTERNAL_LINKS_MIN, BLOG_INTERNAL_LINKS_SHORT_MAX, BLOG_PILLARS, BLOG_QUERY_REPEAT_MAX, BLOG_QUERY_REPEAT_MIN, BLOG_SECTIONS_MAX, BLOG_SECTIONS_MIN, BLOG_SEO_DESCRIPTION_MAX, BLOG_SEO_DESCRIPTION_MIN, BLOG_TARGET_QUERY_MAX, BLOG_TARGET_QUERY_MAX_WORDS, BLOG_TITLE_BENEFIT_PATTERN, BLOG_TITLE_BENEFIT_VERBS, BLOG_TITLE_MAX, BLOG_WORDS_MAX, BLOG_WORDS_MIN, BRAND_STAFF_ALLOWLIST_SOURCE, BR_DEMO_LINE, BR_DEMO_URL, BR_OSM_BBOX_NOVA, BR_PLACES_METROS, BR_TRADE_QUERIES, BUFFER_CUTOVER_DEFAULTS, BUFFER_LABEL, BUFFER_READY_LABEL, BUYER_EDITOR_CONTRACT, BUYER_FONT_SANS_ALLOWLIST, BUYER_THEME_COLOR_ALLOWLIST, type BlogCluster, type BlogClusterLink, type BlogClusterPost, type BlogClusterRole, type BlogDraftFaq, type BlogDraftProblem, type BlogDraftSection, type BlogLinkContext, type BlogPillarId, type BlogPostCluster, type BlogPostDraft, type BounceKind, type BrandStaffProduct, type BufferChannel, type BufferSurfaceState, type BuildApiCatalogItem, type BuildApiResponse, type BuildSiteAuditOptions, type BuyerSection, type BuyerWarning, CADENCE_MONTH_WEEKS, CHANNEL_CADENCE_1126, CHANNEL_CADENCE_CLIENT, CHANNEL_CADENCE_V2, CHANNEL_OFF_LABEL, CLIENT_GBP_DAYS, CLIENT_IMAGE_DAYS, CORE_BLOCKS, CUSTOMER_CRM_CONTRACT_VERSION, CUSTOMER_EXCLUDED_MODULES, CUSTOMER_LIFECYCLE_LABELS, CUSTOMER_LIFECYCLE_STAGES, CUSTOMER_MARKETING_ENTITLEMENTS, type CadenceDayKind, type ChannelCadenceRow, type ChannelPublishMode, type ChannelSurface, type ClientGoalTargets, type ClientOrgConfig, type ClientOrgProfile, ContractValidationError, type ContractValidationIssue, type ContractValidationResult, type CoreBlockId, type CustomerBrandLiteEntitlement, type CustomerCrmNote, type CustomerCrmPatch, type CustomerCrmRecord, type CustomerDeliveryModel, type CustomerDnsRecord, type CustomerDomainResult, type CustomerLifecycleStage, type CustomerMarketingEntitlement, DAY_COUNT_FIELDS, DEEP_CRAWL_PATH_HINT, DEFAULT_CADENCE_SLOT_HOUR, DEFAULT_CADENCE_SLOT_MINUTE, DEFAULT_CADENCE_WINDOW_WEEKS, DEFAULT_FEED_PER_WEEK, DEFAULT_FEED_WEEKDAYS, DEFAULT_GBP_PER_WEEK, DEFAULT_GBP_WEEKDAYS, DEFAULT_LONG_FORM_HOUR, DEFAULT_LONG_FORM_MINUTE, DEFAULT_LONG_FORM_PER_WEEK, DEFAULT_LONG_FORM_WEEKDAYS, DEFAULT_SEND_WINDOW, DEFAULT_SHORT_PACKS_PER_WEEK, DEFAULT_SHORT_PACK_WEEKDAYS, DEFAULT_SITE_AUDIT_THRESHOLDS, type DataForSeoOnPageInput, ENTERPRISE_ROLES, ENTERPRISE_ROLE_LEVEL, type EnterpriseStaffRole, FLEET_SLICE_SERIES_DEFAULT_DAYS, FLEET_SLICE_SERIES_MAX_DAYS, FLEET_SLICE_SERIES_MAX_ROWS, FLIPPA_MARKETPLACE_PRESETS, FLIPPA_SCHOOL_CLAIM_TIERS, type FleetAdsBlock, type FleetAdsCampaignRow, type FleetBlogBlock, type FleetDeskHealthRow, type FleetMetaOrganic, type FleetNeedsSetup, type FleetNurtureBlock, type FleetNurtureStep, type FleetOutboundBlock, type FleetOutboundMailboxDay, type FleetScorecard, type FleetSliceSeriesGrain, type FleetSliceSeriesRequest, type FleetSliceSeriesRow, type FleetSocialBlock, type FleetSocialDesk, type FleetSocialPlatformDay, type FlippaSchoolClaimTier, GA4_STALE_DAYS, GBP_BY_HAND_LABEL, GBP_IMAGE_DAYS, GBP_NOT_APPLICABLE_LABEL, GBP_POSTS_PER_WEEK, GBP_SHORT_DAYS, GBP_STALE_DAYS, GSC_STALE_DAYS, type GoogleSearchAdDraftInput, HOUSE_STYLE_SYSTEM_LINES, HSKRG_CONTRACTS_VERSION, HSKRG_PACKAGE_STAMP, IMAGE_DAYS, type InboundMailInput, type InboundMailInspection, type InboundMailKind, LINK_IN_BIO_HOST, LISTING_BASELINE_PRESETS, LONG_VIDEOS_PER_MONTH, LONG_VIDEO_DAYS, type LongFormFlag, MANAGED_APP_RETAINER_FEATURES, MANAGED_APP_RETAINER_LABELS, MANAGED_HOSTING_SETTING_KEY, MARKETING_BRAND_ORG_IDS, MARKETING_CHANNELS, MARKETING_HOUSE_STYLE_VERSION, MARKETING_ORG_IDS, MARKETING_ORG_LABELS, META_ADS_TOKEN_CONTRACT_VERSION, METRICS, METRIC_IDS, MIDATLANTIC_PROSPECT_CITY_HINT, MIDATLANTIC_PROSPECT_COUNTIES, MIDATLANTIC_PROSPECT_STATES, MODULE_CATALOG, MODULE_CATALOG_VERSION, MODULE_GROUPS, MODULE_GROUP_LABEL, MODULE_NAMING_VERSION, MODULE_PRESETS, MODULE_PRESET_AF_STARTER, MODULE_PRESET_BR_STARTER, MODULE_PRESET_CEDAR_GROVE, MODULE_PRESET_DEDICATED_SCHOOL, MODULE_PRESET_FIELDLANE, MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER, MODULE_PRESET_FLIPPA_FUNDRAISING, MODULE_PRESET_FLIPPA_LEAD_SITE, MODULE_PRESET_FLIPPA_MEMBERSHIP, MODULE_PRESET_FLIPPA_PROGRAMS, MODULE_PRESET_FLIPPA_RETAIL, MODULE_PRESET_FLIPPA_SCHOOL_FULL, MODULE_PRESET_FLIPPA_TRADES_OS, MODULE_PRESET_PAVILION_CUSTOMER, MODULE_PRESET_PAVILION_DEMO, MODULE_PRESET_PAVILION_TRIAL, MODULE_PRODUCTS, MODULE_SURFACES, MODULE_VERTICALS, type MailboxCandidate, type ManagedAppRetainerFeature, type MarketingActual, type MarketingBrandOrgId, type MarketingChannel, type MarketingGoal, type MarketingKpiId, type MarketingOrgId, type MarketingWriteActor, type MarketingWriteGateInput, type MarketingWriteGateResult, type MarketingWriteSurface, type MetaLeadAdDraftInput, type MetaTokenAssessment, type MetaTokenKind, type MetricDef, type MetricDesk, type MetricDirection, type MetricId, type MetricRow, type MetricSource, type MetricUnit, type MetricWindow, type ModuleGroup, type ModuleNamingScope, type ModulePreset, type ModuleProduct, type ModuleSurface, type ModuleVertical, NATIVE_AUTO_LABEL, NAV_ZONES, NOT_MANAGED_LABEL, NOT_MEASURED_KPIS, NOT_MEASURED_NOTE, NOVA_PROSPECT_CITY_HINT, NOVA_PROSPECT_COUNTIES, type NavZone, type NovaProspectCounty, ORDER_ACTIONS, ORDER_BILLING_EVENTS, ORDER_BILLING_STATES, ORDER_PRODUCTS, ORDER_REMOVAL_DAYS, ORDER_STAGES, OUTBOUND_BOUNCE_AUTO_PAUSE_RATE, OUTBOUND_BOUNCE_FLAG_RATE, OUTBOUND_BRAND_DAILY_CAP, OUTBOUND_BRAND_DOMAINS, OUTBOUND_BRAND_IDS, OUTBOUND_BRAND_LABELS, OUTBOUND_BRAND_SEQUENCES, OUTBOUND_CALL_HOURS, OUTBOUND_CALL_OUTCOMES, OUTBOUND_CALL_OUTCOME_LABELS, OUTBOUND_COLD_STARTERS, OUTBOUND_CONTRACT_VERSION, OUTBOUND_DRAFT_PENDING_STATUS, OUTBOUND_FOCUS_EMAIL_TARGET, OUTBOUND_FOCUS_VELOCITY_BY_BRAND, OUTBOUND_FOCUS_VELOCITY_DEFAULTS, OUTBOUND_GOODBYE_DAYS, OUTBOUND_INTENTS, OUTBOUND_INTENT_LABELS, OUTBOUND_MAX_STEPS, OUTBOUND_MONTHLY_PROSPECT_TARGET, OUTBOUND_NO_OPEN_EXTRA_DAYS, OUTBOUND_RAMP, OUTBOUND_REPLY_CLASSES, OUTBOUND_REQUIRED_DNS, OUTBOUND_SCORECARD_ORG_IDS, OUTBOUND_STAGGER_WINDOWS, OUTBOUND_UNDO_BUFFER_MS, type OrderAction, type OrderActionState, type OrderBillingEvent, type OrderBillingState, type OrderProduct, type OrderStage, type OrgDigest, type OrgScorecard, type OutboundBrandId, type OutboundBrandSequence, type OutboundCallOutcome, type OutboundCampaignSettings, type OutboundColdStarter, type OutboundEngagementKind, type OutboundEnrollmentStatus, type OutboundFocusEnrollment, type OutboundFocusLead, type OutboundFocusVelocity, type OutboundIntent, type OutboundLastSignal, type OutboundProspect, type OutboundReachRegion, type OutboundReplyClass, type OutboundRequiredDns, type OutboundSendWindow, type OutboundSourceAdapter, type OutboundSourceDeskCopy, type OutboundSourceFetchResult, type OutboundSourceLoadResult, type OutboundStep, type OutboundVariant, PAGE_TEMPLATES, PARTNERSHIPS_CONTRACT_VERSION, PARTNERSHIP_BRANDS, PARTNERSHIP_BRAND_LABEL, PARTNERSHIP_COMMISSION_TYPES, PARTNERSHIP_STAGES, PARTNERSHIP_TYPES, PARTNER_PROSPECT_STATUSES, PAVILION_GBP_OFF_LABEL, PAVILION_JUNK_EMAIL, PAVILION_NONPROFIT_REVENUE_MIN, PAVILION_OFFICER_EMAIL_LOCAL, PAVILION_PARENT_EMAIL_PREFER, PAVILION_ROLE_EMAIL_LOCAL, PAVILION_SCHOOL_INBOX_LOCAL, PAV_DEMO_LINE, PAV_DEMO_URL, PLACES_API_BILLABLE_DISABLED, PRODUCT_MODULE_IDS, PRODUCT_VERTICAL, PROGRAM_MODULE_CAPABILITY, PROGRAM_MODULE_CONTRACTS, PROGRAM_MODULE_CONTRACT_VERSION, PROSPECTS_CONTRACT_VERSION, PROSPECT_BRANDS, PROSPECT_SOURCES, type PageTemplateId, type PaidOrderBillingUpdate, type PaidOrderIntake, type PaidOrderState, type ParseFleetSliceSeriesOptions, type ParsedFleetSliceSeries, type ParsedOrgDigest, type PartnerProspect, type PartnerProspectStatus, type Partnership, type PartnershipBrandId, type PartnershipCommissionType, type PartnershipNote, type PartnershipOverview, type PartnershipPayout, type PartnershipStage, type PartnershipType, type PickEmailOptions, type ProductModuleDef, type ProductModuleId, type ProgramModuleCapability, type ProgramModuleContract, type ProgramModuleContractId, type ProspectBrand, type ProspectEmailOrigin, type ProspectSource, type ProvisionCatalogPayload, type ProvisionRequestPayload, type ProvisionSuccessPayload, type RollingEnrollmentPolicy, SCORE_PERIODS, SCORE_STATUSES, SEO_ENGINE_CONTRACT_VERSION, SEO_FIX_CODE_CHANGE_ISSUE_IDS, SHORTS_PER_MONTH, SHORT_CARRIAGE, SHORT_DAYS, SITE_AUDIT_CONTRACT_VERSION, SITE_AUDIT_ISSUES, SOCIAL_ASPECT_RATIOS, SOCIAL_CADENCE_CONTRACT_VERSION, SOCIAL_CADENCE_KINDS, SOCIAL_CADENCE_SHORT_PACK, SOCIAL_DAY_SLOT_RULE, SOCIAL_DAY_SLOT_STATUSES, SOCIAL_DAY_SLOT_TIME_ZONE, SOCIAL_HASHTAGS_MAX, SOCIAL_HASHTAGS_MIN, SOCIAL_HASHTAG_LIMITS, SOCIAL_HOOK_MAX, SOCIAL_POST_CONTRACT_VERSION, SOCIAL_VELOCITY_PLATFORMS, SOCIAL_VIDEO_CAMERA_MOTIONS, SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS, SOCIAL_VIDEO_SCENE_SOURCES, SOCIAL_VIDEO_SHORTS_DURATION_MAX, SOCIAL_VIDEO_SHORTS_DURATION_MIN, SOCIAL_VIDEO_SHORTS_SCENE_MAX, SOCIAL_VIDEO_SHORTS_SCENE_MIN, SOCIAL_VIDEO_TRANSITIONS, SOCIAL_VISUAL_TYPES, STAFF_CUSTOMER_CRM_SCHEMA_SQL, STAFF_ROLES_CONTRACT, STAFF_SURFACE_BRANDS, type ScorePeriod, type ScoreStatus, type ScorecardCell, type SeoBacklinkAlert, type SeoBacklinkAlertKind, type SeoCannibalizationHit, type SeoCannibalizationPage, type SeoCannibalizationSeverity, type SeoClientReport, type SeoContentBrief, type SeoFixApplyKind, type SeoFixTicket, type SeoFixTicketSource, type SeoFixTicketStatus, type SeoGeoCheck, type SeoGeoScore, type SeoInternalLinkSuggestion, type SeoKeywordCluster, type SeoKeywordIntent, type SeoSerpFeatureFlags, type SeoTaskRoi, type SiteAuditCategory, type SiteAuditCrawl, type SiteAuditIssueDefinition, type SiteAuditIssueId, type SiteAuditIssueRow, type SiteAuditLink, type SiteAuditOverview, type SiteAuditPage, type SiteAuditResource, type SiteAuditSeverity, type SiteAuditThresholds, type SocialAspectRatio, type SocialCadenceChannelRef, type SocialCadenceKind, type SocialCadenceLane, type SocialCadencePlan, type SocialCadenceProblem, type SocialCadenceShortPack, type SocialDaySlotOpts, type SocialDaySlotRow, type SocialPlatformPace, type SocialPostDraft, type SocialPostProblem, type SocialVelocityPlatform, type SocialVideoBeatSheet, type SocialVideoCameraMotion, type SocialVideoScene, type SocialVideoSceneSource, type SocialVideoStoryboard, type SocialVideoTransition, type SocialVisualSpec, type SocialVisualType, type SourcedProspect, type StaffSurfaceBrand, type StaffSurfaceOrg, type SuggestedEmailPick, TARGETS_UNSET_DAYS, TARGETS_UNSET_RATIO, TIKTOK_AUTO_LABEL, TIKTOK_ON_HOLD_LABEL, TRAILING_TARGET_LIFT, TRAILING_TARGET_NOTE, type TwitchLongFormInput, US_PROSPECT_STATES, VERTICAL_AUDIENCE, VERTICAL_FORBIDDEN_WORDS, VERTICAL_LABEL, VIDEO_ONLY_CHANNELS, type VerticalAudience, WEAK_CTA_PATTERNS, type YoutubeLongFormInput, adsCampaignIsOn, adsCampaignLiveStatus, adsCostPerLead, adsDollarsToCents, adsDollarsToMicros, adsLeadCount, adsToggleNextStatus, afKickBandForFollowers, afKickSubscriberFloor, afSubscriberBand, affiliatePortalOverview, applyOrderBillingEvent, applyPhoneToFields, assertGoogleButtonParity, assertMarketingWriteAllowed, assertPlacesBillableAllowed, assessMetaAdsToken, averageSeconds, blogClusterLabel, blogClusterLinkPlan, blogFaqJsonLd, blogInternalLinksMax, blogPillarsForProduct, blogPostClusterRef, blogReadingMinutes, blogTargetPhraseBriefProblem, blogTitleBenefitVerb, blogTitlePromisesBenefit, blogTitleReadsProblems, blogTitleRepeatsVerbPattern, brandCheatSheet, brandContextForPrompt, brandIntentFieldKeys, brandIntentPrompt, brandListPrefix, brandPackForPreset, brandSequenceFor, brandSequenceSteps, bufferReady, buildAffiliateReferralLink, buildFleetScorecard, buildOrgScorecard, buildReachRegion, buildSiteAuditOverview, buyerWarnings, cadenceDayConflicts, cadenceDayKinds, calculateNextTouchWindow, campaignActivationProblems, channelSurface, checkoutPaymentBuilds, clampMailboxDailyCap, classifyBounceKind, classifyDataForSeoMicrodata, classifyReply, classifySeoFixApplyKind, cleanMarketingCopy, coldStarterById, coldStartersForBrand, coldStartersForIntent, companionDomain, complianceFooter, composeBlogHtml, composeBlogMarkdown, composeSocialPostText, configureClientOrgs, configuredClientOrgs, configuredReservedDomainRoots, contrastRatio, countWords, customerBrandLiteIncluded, customerDomainRecords, customerProvisionModules, dayCountContractProblems, daysBetween, defaultGoalsForOrg, deobfuscateEmails, discoverDeepContactUrls, discoverOrgDomains, emailDomain, emailMatchesStaffDomains, emptyBlock, emptyCustomerCrm, enrollmentStatusForReply, enterpriseRoleAtLeast, extractBounceOriginalMessageIds, extractBounceRecipients, extractEmails, extractFreemailContacts, extractLinks, extractMailtoEmails, extractOooUntil, extractPhones, extractSuggestedEmail, extractSuggestedEmails, findClientOrg, fitBlogTargetQuery, flattenDigest, flattenFieldMap, fleetSliceSeriesQuery, fleetSliceSeriesWindow, focusQueueSortKey, focusVelocityDefaults, formatCommission, formatLocalClock, gbpSurface, googleAdsSurface, googleButtonAllowed, hasBlockingWarning, hashSeed, houseStyleSystemBlock, imagePostAllowedOnChannel, inAfKickPoolBands, inAfSubscriberBand, inSendWindow, inboundBodyText, inspectInboundMail, isAddressChangePhrase, isAfKickSoftFloorCategory, isAffiliateEventKind, isAffiliateEventStatus, isAffiliatePayoutPreference, isAffiliatePayoutStatus, isAurafluxStaffAllowlistedEmail, isBlogInternalTarget, isBlogPillarId, isBounceNotice, isBrandDomainEmail, isBuyerFontSans, isBuyerThemeColor, isCallableLocalHour, isContactableEmail, isCoreBlock, isCustomerLifecycleStage, isKickLongForm, isLinkInBioHost, isMarketplaceAppPreset, isMetricId, isMidAtlanticProspectPlace, isModuleEnabled, isNovaLocalLead, isNovaProspectPlace, isOutboundListName, isPageTemplate, isPartnerProspectStatus, isPartnershipBrandId, isPartnershipCommissionType, isPartnershipStage, isPartnershipType, isPlaceholderEmail, isPoolListName, isRecord, isSafeHref, isShortPackRef, isTwitchLongForm, isValidEmail, isYoutubeLongForm, kpiMeasured, lifecycleFromProvisioningStatus, localParts, longFormFlag, looksLikeParentOrgName, mailboxCapLimit, marketingOrgIds, marketingOrgLabel, mergeGoals, metaAdsSurface, moduleById, moduleNaming, modulesForProduct, monthlyLaneTarget, nameModulesFor, namePresetsFor, namedModulesForProduct, namedPresetsForProduct, normalizeAfKickCategoryKey, normalizeBlogPath, normalizeCustomerCrmPatch, normalizeCustomerDomain, normalizeEnterpriseRole, normalizePhone, normalizeSlug, normalizeSuggestedEmail, normalizeWebsite, onClientOrgsChange, orderActionBlocked, orderBillingEventFromStripe, orderDueForRemoval, orderFromTestCheckout, orderPitch, orderRemovalDate, orgRunsAds, orgRunsOutbound, orgRunsSocial, outboundBounceAction, outboundEmailTarget, outboundListName, outboundSourceDeskCopy, parseBuildApiResponse, parseCsv, parseCustomerCrmNotes, parseFleetSliceSeries, parseFleetSliceSeriesRequest, parseIsoDurationSeconds, parseManagedHostingFlag, parseOrgDigest, parsePaidOrderBillingUpdate, parsePaidOrderIntake, parseProspectCsv, parseProspectStates, parseProvisionRequest, parseTwitchDurationSeconds, partnerProspectStatusLabel, partnershipOverview, pathMatchesOffer, pickContactEmail, pickContactPhone, pickEngagedVariantIndex, pickMailbox, pickPavilionParentEmail, pickVariantIndex, placesBillableAllowed, poolListName, preferClusterSiblings, prependCrmNote, productRequiresBlogPillar, programModuleContract, prospectGeoTag, prospectLocalRank, prospectPhone, prospectTimezone, rampDailyCap, rankContactLinks, rankSuggestedEmails, registrableDomain, renderMerge, renderStep, resolveClientOrgs, resolveCustomerLifecycle, resolveEnterpriseStaffRole, resolveOutboundBrand, robotsAllows, safeParse, safeParseBuildApiResponse, safeParsePaidOrderBillingUpdate, safeParsePaidOrderIntake, safeParseProvisionRequest, sanitizeBlock, sanitizeEnabledModules, sanitizeHref, sanitizeTheme, scoreKpi, sellsCustomerBuilds, shouldDeferNoOpenFollowUp, siteAuditCrawlFromDataForSeo, siteHost, slugError, socialChannelDayClash, socialChannelDaysTaken, socialHashtagLimits, socialPlatformPace, socialSlotChannelsOverlap, socialSlotDayKey, socialSlotNetworks, sortLocalFirst, spin, staffSurfaceOrg, stageLabel, starterSections, stripLeadingBlogH1, stripQuoted, suggestedListName, supportsCustomerWebsiteBuild, suppressesAddress, targetsUnsetCheck, tidyBlogTitle, tiktokSurface, toOutboundCsv, unresolvedTags, validateBlogPostDraft, validateGoogleSearchAdDraft, validateMetaLeadAdDraft, validateSocialCadencePlan, validateSocialPostDraft, validateSocialVideoBeatSheet, velocityHealthPct, verticalForScope, weeklySocialDeficit };
