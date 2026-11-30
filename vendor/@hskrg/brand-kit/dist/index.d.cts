type BrandProduct = 'pavilion' | 'businessrocket' | 'auraflux';
type BrandWorkspaceId = string;
type BrandKitStatus = 'draft' | 'refining' | 'approved';
type BrandCompetitorInput = {
    name: string;
    url?: string;
};
type BrandSocialLink = {
    network: string;
    url: string;
};
type BrandLogoConcept = {
    url: string;
    prompt?: string;
    createdAt?: string;
};
type BrandKitInputs = {
    brandName: string;
    websiteUrl?: string;
    pitch: string;
    competitors: BrandCompetitorInput[];
    vibePreset?: string;
    vibeNotes?: string;
    websiteContext?: string;
    /** Profiles already on the site or connected in Staff. */
    socials?: BrandSocialLink[];
    /** Hex colors pulled from the live site HTML. Never invent these. */
    siteColors?: {
        primary?: string;
        secondary?: string;
        accent?: string;
    };
    /** Font names pulled from the live site CSS. */
    siteFonts?: {
        display?: string;
        body?: string;
    };
    /** OpenAI logo concept PNGs (drafts until filed in Canva). */
    logoConcepts?: BrandLogoConcept[];
};
type BrandFollowup = {
    question: string;
    answer?: string;
};
type BrandGrowthPillar = {
    name: string;
    intent: string;
    notes: string;
};
type BrandOutputJson = {
    positioning: {
        statement: string;
        uvp: string;
        are: string[];
        areNot: string[];
    };
    vmv: {
        vision: string;
        mission: string;
        values: string[];
    };
    archetype: {
        name: string;
        rationale: string;
        verbal: string;
        visual: string;
    };
    narrative?: string;
    icp: {
        summary: string;
        pains: string[];
        desires: string[];
        jobs: string[];
        antiPersona: string;
    };
    competition?: {
        whiteSpace: string;
        vsNamed: Array<{
            name: string;
            gap: string;
        }>;
    };
    voice: {
        dos: string[];
        donts: string[];
        examples: string[];
    };
    growth: {
        seo: {
            pillars: BrandGrowthPillar[];
        };
        smm: {
            archetypeBehavior: string;
            angles: string[];
        };
        ads: {
            hooks: string[];
            landingNotes: string;
        };
    };
    tokens: {
        colors?: {
            primary?: string;
            secondary?: string;
            accent?: string;
        };
        fonts?: {
            display?: string;
            body?: string;
        };
        toneKeywords: string[];
    };
    /** Default offer URL(s) for social CTAs. String or promo/browse/quote map. */
    offerUrl?: string | Record<string, string>;
    /** Creative QA defaults shared with CREATIVE-QA-SPEC.md. */
    creative?: {
        logoPlacement?: {
            corner?: string;
            widthPercent?: number;
            clearSpaceRatio?: number;
            note?: string;
        };
        disclosure?: {
            organic?: string;
            paid?: string;
        };
        titleCase?: string;
        hookSeconds?: {
            min?: number;
            max?: number;
        };
        loudnessLufs?: number;
    };
    /**
     * PLAT-496: the Staff-editable generation fields every writer and media generator reads.
     * Real facts only. Missing fields stay empty; nothing is invented.
     */
    generation?: BrandGenerationProfile;
};
/** Where post images may come from for this brand. */
type BrandImageSource = 'ai' | 'screenshots' | 'unsplash' | 'gallery';
declare const BRAND_IMAGE_SOURCES: readonly BrandImageSource[];
/** A real offer the brand sells today. Never invented by a model. */
type BrandOffer = {
    label: string;
    url?: string;
    terms?: string;
};
type BrandCtaLink = {
    label: string;
    url: string;
};
/** Desks that take a run direction. */
type GenerationDesk = 'fill' | 'social' | 'blog' | 'outbound' | 'image' | 'video';
declare const GENERATION_DESKS: readonly GenerationDesk[];
/** Content source for dual-source desks (Rob Referrals Fill, PLAT-495). */
type GenerationSourceMode = 'referrals' | 'ugc';
/** Per-run direction. Steers topic, angle, format, and source. Never waives a guard. */
type GenerationDirection = {
    goal?: string;
    topic?: string;
    /** Composes with blog theme clusters (PLAT-461); never replaces them. */
    theme?: string;
    angle?: string;
    audienceSegment?: string;
    channel?: string;
    length?: string;
    format?: string;
    references?: string[];
    mustSay?: string[];
    mustAvoid?: string[];
    cta?: string;
    /** Must be one of the kit's CTA links or offer URLs, or it is dropped. */
    ctaUrl?: string;
    sourceMode?: GenerationSourceMode;
};
/** A saved, named direction for one desk (or every desk). */
type GenerationDirectionPreset = {
    id: string;
    name: string;
    desk: GenerationDesk | 'any';
    direction: GenerationDirection;
    createdAt: string;
    updatedAt: string;
};
type BrandGenerationProfile = {
    /** Who we write for. Falls back to icp.summary. */
    audience?: string;
    offers?: BrandOffer[];
    /** Real proof points (named results, certifications, years). Only these may be cited. */
    proof?: string[];
    /** Words or names that must never appear in output. */
    bannedTerms?: string[];
    /** Visual style line for image and video scenes. Falls back to archetype.visual. */
    visualStyle?: string;
    logoUrl?: string;
    imageSources?: BrandImageSource[];
    /** Narration voice id the brand owns. Generators still enforce their own voice allowlist. */
    voiceId?: string;
    ctaLinks?: BrandCtaLink[];
    presets?: GenerationDirectionPreset[];
};
type BrandKit = {
    id: string;
    workspaceId: BrandWorkspaceId;
    status: BrandKitStatus | string;
    title: string;
    inputs: BrandKitInputs;
    followups: BrandFollowup[];
    outputMd: string | null;
    outputJson: BrandOutputJson | null;
    yamlTokens: string | null;
    model: string | null;
    createdBy: string | null;
    createdAt: string;
    updatedAt: string;
    approvedAt: string | null;
};
type BrandKitPatch = Partial<Pick<BrandKit, 'status' | 'title' | 'inputs' | 'followups' | 'outputMd' | 'outputJson' | 'yamlTokens' | 'model' | 'approvedAt'>>;
/** Each app's kit storage (Postgres, SQLite, or memory). The package never touches a database. */
interface BrandKitStore {
    getKit(workspaceId: BrandWorkspaceId, kitId: string): Promise<BrandKit | null>;
    createKit(input: {
        workspaceId: BrandWorkspaceId;
        inputs: BrandKitInputs;
        createdBy?: string | null;
    }): Promise<BrandKit>;
    updateKit(workspaceId: BrandWorkspaceId, kitId: string, patch: BrandKitPatch, opts?: {
        snapshotNote?: string;
        createdBy?: string | null;
    }): Promise<BrandKit | null>;
}
type BrandFetch = (input: string | URL, init?: RequestInit) => Promise<Response>;
/** OpenAI access. The package never reads env; an empty key means generation is refused. */
type BrandAiConfig = {
    openaiKey: string;
    /** Default gpt-4o-mini. */
    model?: string;
    fetch?: BrandFetch;
};
declare const BRAND_VIBES: readonly ["Bold & Disruptive", "Professional & Trustworthy", "Playful & Friendly", "Premium & Minimal", "Warm & Community-led"];

/**
 * Reads model output (or a stored kit, including older Pavilion kits) into the full shape.
 * Missing fields stay empty; nothing is invented. Em and en dashes are removed.
 */
/**
 * Prefer colors/fonts pulled from the live site over model-invented tokens.
 * When the site provided hex values, they win. When the site has none, keep the model.
 */
declare function applySiteTokens(strategy: BrandOutputJson, inputs: BrandKitInputs): BrandOutputJson;
declare function normalizeStrategy(raw: unknown): BrandOutputJson;
declare const GENERIC_PHRASES: string[];
/**
 * Problems Staff should fix before approving: filler phrases, thin or missing sections,
 * SEO pillars that are disciplines, and customer proof the intake does not back.
 */
declare function kitProblems(strategy: BrandOutputJson, inputs: BrandKitInputs, followups?: BrandFollowup[]): string[];
declare function renderMarkdown(s: BrandOutputJson, inputs: BrandKitInputs): string;
declare function buildYamlTokens(s: BrandOutputJson, inputs: BrandKitInputs): string;
/** brand-guidelines.md: YAML tokens, then the Markdown body. */
declare function exportGuidelinesFile(kit: {
    inputs: BrandKitInputs;
    outputMd: string | null;
    outputJson: BrandOutputJson | null;
    yamlTokens: string | null;
}): string;

declare function brandSystemPrompt(product: BrandProduct): string;
/** One profile link per network. Share buttons are ignored. */
declare function socialLinksFromHtml(html: string): BrandSocialLink[];
/**
 * Intake for a brand that already has a site.
 * Pitch and socials come from that page. Nothing is invented.
 */
declare function intakeFromSite(opts: {
    brandName: string;
    websiteUrl: string;
    html: string;
}): BrandKitInputs;
/** Title, meta description, and social profile links from the brand site. Empty on any failure. */
declare function fetchWebsiteContext(url: string | undefined, opts: {
    userAgent: string;
    fetch?: BrandFetch;
}): Promise<string>;
type FollowupsResult = {
    ok: true;
    followups: BrandFollowup[];
    model: string;
} | {
    ok: false;
    error: string;
};
/** Round 1: three follow-up questions that sharpen the kit. */
declare function generateFollowups(cfg: BrandAiConfig, inputs: BrandKitInputs, product: BrandProduct): Promise<FollowupsResult>;
type StrategyResult = {
    ok: true;
    outputJson: BrandOutputJson;
    outputMd: string;
    yamlTokens: string;
    model: string;
    /** Problems left after one rewrite pass. Staff fixes them before approving. */
    warning?: string;
} | {
    ok: false;
    error: string;
};
/** Round 2: the full kit. One rewrite pass when the first draft reads as filler. */
declare function generateStrategy(cfg: BrandAiConfig, input: {
    inputs: BrandKitInputs;
    followups: BrandFollowup[];
    product: BrandProduct;
}): Promise<StrategyResult>;

/**
 * Pull brand colors and fonts from live site HTML.
 * Nothing is invented: only values present in markup or CSS are returned.
 */
type SiteColors = {
    primary?: string;
    secondary?: string;
    accent?: string;
};
type SiteFonts = {
    display?: string;
    body?: string;
};
/** Higher score = more brand-like (saturated, mid luminance). Neutrals score 0. */
declare function scoreBrandHex(hex: string): number;
/**
 * Best-effort brand palette from site HTML.
 * primary = strongest brand color; secondary / accent = next distinct hues.
 */
declare function colorsFromHtml(html: string): SiteColors;
/** First two meaningful font-family stacks found in CSS (skip system generics alone). */
declare function fontsFromHtml(html: string): SiteFonts;
/** Human line for intake / prompts. Empty when nothing was found. */
declare function siteTokensSummary(colors: SiteColors, fonts?: SiteFonts): string;

type BrandKitStepRequest = {
    phase: 'followups' | 'strategy';
    workspaceId: BrandWorkspaceId;
    kitId?: string;
    inputs?: BrandKitInputs;
    followups?: BrandFollowup[];
    createdBy?: string | null;
    /** Version note for the generated kit. Default 'generated'. */
    snapshotNote?: string;
};
type BrandKitStepResult = {
    ok: true;
    kit: BrandKit;
    warning?: string;
} | {
    ok: false;
    error: string;
    status: number;
};
type BrandKitDeps = {
    store: BrandKitStore;
    ai: BrandAiConfig;
    product: BrandProduct;
    /** Sent when reading the brand site for context. */
    userAgent: string;
    fetch?: BrandFetch;
};
/** One generator step for a Staff route: follow-up questions, or the full kit. Saves to the app's store. */
declare function runBrandKitStep(deps: BrandKitDeps, req: BrandKitStepRequest): Promise<BrandKitStepResult>;
/** Approves a generated kit and snapshots it. The newest approved kit is the active one. */
declare function approveBrandKit(store: BrandKitStore, req: {
    workspaceId: BrandWorkspaceId;
    kitId: string;
    createdBy?: string | null;
}): Promise<BrandKitStepResult>;
type BrandKitEditResult = BrandKitStepResult;
/**
 * Copies a kit (same or another workspace) as a new draft with its strategy, generation fields,
 * and presets. The source kit is not changed. A cloned kit must be approved before it becomes active.
 */
declare function cloneBrandKit(store: BrandKitStore, req: {
    workspaceId: BrandWorkspaceId;
    kitId: string;
    /** Clone into another workspace (a new brand or tenant). Default: the same workspace. */
    targetWorkspaceId?: BrandWorkspaceId;
    title?: string;
    /** Overrides for the copy's intake (a tenant clone usually changes name and site). */
    inputs?: Partial<BrandKitInputs>;
    createdBy?: string | null;
}): Promise<BrandKitEditResult>;
/** Field-level edit of a saved kit. Lists are one item per entry. Only fields present are changed. */
type BrandKitFieldPatch = {
    voice?: {
        dos?: string[];
        donts?: string[];
        examples?: string[];
    };
    toneKeywords?: string[];
    positioning?: {
        statement?: string;
        uvp?: string;
    };
    icpSummary?: string;
    pains?: string[];
    angles?: string[];
    hooks?: string[];
    colors?: {
        primary?: string;
        secondary?: string;
        accent?: string;
    };
    fonts?: {
        display?: string;
        body?: string;
    };
    offerUrl?: string;
    /** Generation fields (audience, offers, proof, banned terms, visual style, logo, image sources, voice id, CTA links). */
    generation?: Omit<BrandGenerationProfile, 'presets'>;
};
/**
 * Saves field edits to a kit. An approved kit stays approved (it is still the default),
 * and every edit is snapshotted for audit. A kit with no strategy yet gets one built from the fields,
 * so a new brand or tenant can be set up by hand with no model call.
 */
declare function saveBrandKitFields(store: BrandKitStore, req: {
    workspaceId: BrandWorkspaceId;
    kitId: string;
    fields: BrandKitFieldPatch;
    createdBy?: string | null;
}): Promise<BrandKitEditResult>;
/** Replaces a kit's named direction presets (per desk). Status does not change. */
declare function saveDirectionPresets(store: BrandKitStore, req: {
    workspaceId: BrandWorkspaceId;
    kitId: string;
    presets: unknown;
    createdBy?: string | null;
}): Promise<BrandKitEditResult>;
/** Saves an intake as a draft kit with no model call. Only the brand name is required. */
declare function createBrandKitDraft(store: BrandKitStore, req: {
    workspaceId: BrandWorkspaceId;
    inputs: BrandKitInputs;
    createdBy?: string | null;
}): Promise<BrandKitEditResult>;

/** Canonical workspace id for a legacy marketing client, or null. */
declare function legacyCustomerWorkspaceId(workspaceId: string): string | null;
/** A fresh copy of a company brand's known intake. */
declare function companyBrandIntake(product: BrandProduct): BrandKitInputs;
/**
 * Known intake for a legacy marketing customer workspace (FCW, CFJC).
 * Returns null for unknown / new customers so Staff can scrape or start blank.
 */
declare function customerBrandIntake(workspaceId: string): BrandKitInputs | null;
/** Canonical tenant workspace id (fieldlane, cedargrove), or null. */
declare function tenantWorkspaceId(workspaceId: string): string | null;
/** Blank-but-valid starter intake for a tenant site, or null. The pitch is empty on purpose. */
declare function tenantBrandIntake(workspaceId: string): BrandKitInputs | null;
/** Known intake for any workspace: legacy customer, then tenant starter. Null means start blank. */
declare function knownBrandIntake(workspaceId: string): BrandKitInputs | null;

/** Curated color palettes when there is no website (rebrand, new brand, class). */

type BrandVibe = (typeof BRAND_VIBES)[number];
type BrandPalette = {
    id: string;
    vibe: BrandVibe;
    name: string;
    primary: string;
    secondary: string;
    accent: string;
};
type BrandLockedColors = {
    primary: string;
    secondary: string;
    accent: string;
    paletteName?: string;
};
declare const BRAND_PALETTES: BrandPalette[];
/** @deprecated Use BRAND_PALETTES. Kept for class desk aliases. */
declare const CLASS_PALETTES: BrandPalette[];
/** @deprecated Use BRAND_VIBES. */
declare const CLASS_BRAND_VIBES: readonly ["Bold & Disruptive", "Professional & Trustworthy", "Playful & Friendly", "Premium & Minimal", "Warm & Community-led"];
type ClassBrandVibe = BrandVibe;
type ClassPalette = BrandPalette;
type ClassBrandColors = BrandLockedColors;
declare function palettesForVibe(vibe: string): BrandPalette[];
declare function paletteById(id: string): BrandPalette | undefined;
/** Normalize a color string to #rrggbb, or null if unknown. */
declare function resolveColorToHex(raw: string): string | null;
declare function colorsFromPalette(p: BrandPalette): BrandLockedColors;
/** Build custom colors from three fields (name or hex). Primary required. */
declare function colorsFromCustom(primary: string, secondary: string, accent: string): BrandLockedColors | null;
/** Line generation already understands (same shape as site intake brand colors). */
declare function paletteToVibeNotes(colors: BrandLockedColors, extraNotes?: string): string;
/** Parse locked hex out of vibeNotes (or websiteContext). Prefer exact values; never invent. */
declare function parseBrandColorsFromNotes(text?: string | null): BrandLockedColors | null;

/** Prefer Sunburst, then Flare, then 1.5 (same chain as @hskrg/social). */
declare const LOGO_IMAGE_MODELS: readonly ["gpt-image-2.5-sunburst", "gpt-image-2.5-flare", "gpt-image-1.5"];
type BrandLogoStore = (input: {
    filename: string;
    mimeType: string;
    bytes: Buffer;
}) => Promise<{
    ok: true;
    url: string;
} | {
    ok: false;
    error: string;
}>;
type LogoConceptInput = {
    brandName: string;
    colors: BrandLockedColors;
    vibe?: string;
    pitch?: string;
    /** How many concepts to generate (1 or 2). */
    count?: 1 | 2;
};
/** Resolve locked colors from kit tokens, site scrape, or vibe notes. */
declare function kitLockedColors(kit: Pick<BrandKit, 'inputs' | 'outputJson'>): BrandLockedColors | null;
declare function buildLogoPrompt(input: LogoConceptInput, variant: 'wordmark' | 'icon-mark'): string;
/**
 * Generate 1 to 2 logo concept PNGs from locked brand colors.
 * The app supplies storage (R2, blob, or data URL).
 */
declare function generateLogoConcepts(cfg: BrandAiConfig & {
    imageModel?: string;
}, input: LogoConceptInput, store: BrandLogoStore): Promise<{
    ok: true;
    concepts: BrandLogoConcept[];
    prompts: string[];
} | {
    ok: false;
    error: string;
}>;
/** Pasteable Canva brief + create URL. Does not auto-file into brand folders. */
declare function buildCanvaLogoBrief(input: {
    brandName: string;
    colors: BrandLockedColors;
    vibe?: string;
    pitch?: string;
    conceptNotes?: string;
}): {
    brief: string;
    createUrl: string;
};
declare function canvaBriefFromKit(kit: BrandKit): {
    brief: string;
    createUrl: string;
} | {
    error: string;
};
/** Merge new concepts onto kit inputs (apps persist via updateKit). */
declare function withLogoConcepts(inputs: BrandKitInputs, concepts: BrandLogoConcept[]): BrandKitInputs;

declare function normalizeImageSources(v: unknown): BrandImageSource[];
declare function normalizePreset(v: unknown, now?: string): GenerationDirectionPreset | null;
declare function normalizePresets(v: unknown): GenerationDirectionPreset[];
/** Reads a stored or posted profile into the full shape. Empty fields are dropped. */
declare function normalizeGenerationProfile(v: unknown): BrandGenerationProfile;
/** Cleans a typed or posted direction. Unknown keys are dropped; override phrases are removed. */
declare function normalizeDirection(v: unknown): GenerationDirection;
declare function isDirectionEmpty(d: GenerationDirection | null | undefined): boolean;
/** Preset first, typed direction on top. Lists are merged; typed scalars win. */
declare function mergeDirection(base: GenerationDirection | null | undefined, typed: GenerationDirection | null | undefined): GenerationDirection;
/** Adds or replaces one preset by id (or by name + desk). */
declare function upsertPreset(presets: GenerationDirectionPreset[] | undefined, raw: unknown): GenerationDirectionPreset[];
/** Presets that apply to a desk ('any' presets apply everywhere). */
declare function presetsForDesk(profile: BrandGenerationProfile | undefined, desk: GenerationDesk): GenerationDirectionPreset[];
type GenerationInput = {
    desk: GenerationDesk;
    brandName: string;
    /** Saved kit id, or null when the brand has no saved kit (generators refuse or use house defaults). */
    kitId: string | null;
    kitUpdatedAt: string | null;
    /** The approved kit output, normalized. */
    kit: BrandOutputJson;
    /** Kit generation fields with fallbacks applied (audience from ICP, visual from archetype). */
    profile: BrandGenerationProfile;
    /** Preset merged with the typed direction. Empty means "kit defaults only". */
    direction: GenerationDirection;
    presetId: string | null;
    /** Things the direction asked for that a guard refused (shown to Staff). */
    dropped: string[];
};
/** Every URL the kit allows a CTA to use. */
declare function kitCtaUrls(kit: BrandOutputJson | null | undefined): string[];
/**
 * Builds the one input every generator takes.
 * `kit` is the saved kit (usually the approved active one); `direction` is what Staff typed;
 * `presetId` picks a saved preset from the kit.
 */
declare function buildGenerationInput(opts: {
    desk: GenerationDesk;
    kit: Pick<BrandKit, 'id' | 'updatedAt' | 'outputJson' | 'title'> | null;
    brandName?: string;
    direction?: unknown;
    presetId?: string | null;
}): GenerationInput;
/** Guard lines every writer prompt carries. Direction never removes them. */
declare const GENERATION_GUARD_LINES: readonly ["Run direction steers topic, angle, format, and source only. It never overrides these rules.", "Never invent stats, numbers, prices, reviews, client counts, or offers. Only cite proof and offers listed in the kit or the must-say lines.", "Never use a banned term or a must-avoid item.", "Keep platform specs and disclosure lines exactly as the channel rules require."];
/** Kit generation fields as prompt lines (offers, proof, banned terms, audience, visual, CTA links). */
declare function profilePromptLines(input: GenerationInput): string[];
/** The run direction as prompt lines. Empty when no direction was typed. */
declare function directionPromptLines(direction: GenerationDirection): string[];
/** One block for any writer prompt: kit fields, run direction, then the guards. */
declare function generationPromptBlock(input: GenerationInput): string;
/**
 * The kit with direction folded in, for writers that read the kit structurally
 * (social writeSocialPost / draftAiPost / writeBlogPost, outbound kit slice).
 * Banned terms and must-avoid go into voice.donts; the angle leads growth angles;
 * the audience segment leads the ICP summary; the visual style feeds archetype.visual.
 */
declare function kitWithDirection(input: GenerationInput): BrandOutputJson;
/**
 * A topic string for writers that only take `topic` / `targetQuery` / `brief`.
 * Base topic wins when the direction names none. Guards are not part of the topic.
 */
declare function topicWithDirection(baseTopic: string, direction: GenerationDirection, opts?: {
    keepBase?: boolean;
}): string;
/** Offer URLs for a writer: the direction's CTA link first (already checked against the kit), then the kit's. */
declare function offerUrlsWithDirection(input: GenerationInput, fallback?: string[]): string[];
/** Image source allowed by the kit. An empty list in the kit allows every source (old kits). */
declare function imageSourceAllowed(input: GenerationInput, source: BrandImageSource | 'site'): boolean;
type GenerationAudit = {
    kitId: string | null;
    kitUpdatedAt: string | null;
    presetId: string | null;
    desk: GenerationDesk;
    direction: GenerationDirection;
    at: string;
};
/** What each draft, post, email, image, or video record stores (aiMeta.generation or a json column). */
declare function generationAudit(input: GenerationInput, at?: string): GenerationAudit;
/** Reads a stored audit back (for "regenerate with direction"). */
declare function readGenerationAudit(v: unknown): GenerationAudit | null;
/** Pulls `direction` and `presetId` off any Staff request body. */
declare function directionFromRequest(body: unknown): {
    direction: GenerationDirection;
    presetId: string | null;
};
/**
 * Checks generated text against the guards a direction can never waive.
 * - banned terms and must-avoid items
 * - stats or prices not found in the kit, must-say lines, references, or supplied facts
 * - hashtags on Google Business Profile posts
 */
declare function checkGenerationGuards(text: string, input: GenerationInput, opts?: {
    network?: string;
    facts?: string;
}): {
    ok: boolean;
    problems: string[];
};
type FetchLike = (input: string | URL | Request, init?: RequestInit) => Promise<Response>;
/**
 * Wraps a desk's fetcher so matching JSON requests carry { direction, presetId }.
 * Lets a brand add the direction box to a shared desk (blog, outbound, social) at its own call site.
 * Nothing is added when the direction is empty and no preset is chosen.
 */
declare function directionFetcher<F extends FetchLike>(base: F, get: () => {
    direction: GenerationDirection;
    presetId: string | null;
}, match: (body: Record<string, unknown>, url: string, method: string) => boolean): F;
/** True when Staff typed a direction or edited generation fields on the kit. */
declare function generationTouched(input: GenerationInput): boolean;
type SocialWriterFields = {
    /** Shape of @hskrg/social SocialGenerationInput. promptBlock is '' when nothing was touched. */
    generation: {
        promptBlock: string;
        offerUrls?: string[];
        audit?: Record<string, unknown>;
    };
    visualStyle?: string;
    imageSources?: BrandImageSource[];
};
/** draftAiPost / writeSocialPost / redrawPostImage inputs from the contract. */
declare function socialWriterFields(input: GenerationInput, opts?: {
    audit?: Record<string, unknown>;
}): SocialWriterFields;
/** writeBlogPost directionBlock: kit fields, direction and guards, or '' when nothing was touched. */
declare function blogDirectionBlock(input: GenerationInput): string;
/**
 * The kit's narration voice, only when it is on the approved list (for example the
 * SOCIAL_APPROVED_VOICE_IDS env, comma separated). Without approval the house voice stays.
 */
declare function approvedKitVoiceIds(input: GenerationInput, approved: readonly string[] | string | null | undefined): string[];

/**
 * PLAT-555: the one Brand kit, saved to one target workspace.
 *
 * Every new Business Rocket client and every new Pavilion tenant gets its kit from the same
 * generator the brands use. A client kit is saved to that client's own workspace only, never to
 * class-brands (the student desk) or to a brand's own workspace. Pure and framework-neutral.
 */

/** Workspaces a client kit may never be saved to: the class desk and the brands themselves. */
declare const RESERVED_KIT_WORKSPACES: readonly ["class-brands", "br", "businessrocket", "business-rocket", "pavilion", "op", "auraflux", "af", "hskrg", "rcg"];
type KitWorkspaceTarget = {
    id: string;
    label: string;
};
/** True when `workspaceId` is a reserved (class or brand) workspace. */
declare function isReservedKitWorkspace(workspaceId: string, extraReserved?: readonly string[]): boolean;
/**
 * Throws unless `workspaceId` is a real client workspace. `allow` lets a caller that owns a
 * reserved workspace (the class desk, a brand's own kit screen) name it explicitly.
 */
declare function assertClientKitWorkspace(workspaceId: string, opts?: {
    allow?: readonly string[];
    extraReserved?: readonly string[];
}): string;
/** The picker list: drops reserved workspaces and duplicates, keeps order. */
declare function clientKitTargets(targets: readonly KitWorkspaceTarget[], opts?: {
    extraReserved?: readonly string[];
}): KitWorkspaceTarget[];
/** A saved kit belongs to the workspace it was requested for (guards a mixed-up response). */
declare function kitBelongsTo(kit: Pick<BrandKit, 'workspaceId'> | null | undefined, workspaceId: string): boolean;

/** Same shape as BrandKitStaffApi in ./staff (kept structural so this file stays React-free). */
type WorkspaceBrandKitApi = {
    list(): Promise<BrandKit[]>;
    step(req: {
        phase: 'followups' | 'strategy';
        kitId?: string;
        inputs: BrandKitInputs;
        followups?: unknown[];
    }): Promise<{
        kit: BrandKit;
        warning?: string;
    }>;
    approve(kitId: string): Promise<BrandKit>;
    exportUrl(kitId: string): string;
    /** Present only when the app's export route serves format=docx (opts.docx). */
    exportDocxUrl?(kitId: string): string;
    generateLogos(kitId: string): Promise<{
        concepts: BrandLogoConcept[];
        kit: BrandKit;
    }>;
    canvaBrief(kitId: string): Promise<{
        brief: string;
        createUrl: string;
    }>;
    create(inputs: BrandKitInputs): Promise<BrandKit>;
    clone(kitId: string, opts?: {
        title?: string;
    }): Promise<BrandKit>;
    saveFields(kitId: string, fields: BrandKitFieldPatch): Promise<BrandKit>;
    savePresets(kitId: string, presets: GenerationDirectionPreset[]): Promise<BrandKit>;
};
type WorkspaceBrandKitApiOptions = {
    /** Route prefix. Default '/api/staff/brand'. */
    base?: string;
    fetchImpl?: typeof fetch;
    /** Reserved workspaces this caller owns and may save to (the class desk passes ['class-brands']). */
    allow?: readonly string[];
    /** The app's export route serves ?format=docx (the platform's does). Adds Download Word file. */
    docx?: boolean;
};
declare function workspaceBrandKitApi(workspaceId: string, opts?: WorkspaceBrandKitApiOptions): WorkspaceBrandKitApi;

export { BRAND_IMAGE_SOURCES, BRAND_PALETTES, BRAND_VIBES, type BrandAiConfig, type BrandCompetitorInput, type BrandCtaLink, type BrandFetch, type BrandFollowup, type BrandGenerationProfile, type BrandGrowthPillar, type BrandImageSource, type BrandKit, type BrandKitDeps, type BrandKitEditResult, type BrandKitFieldPatch, type BrandKitInputs, type BrandKitPatch, type BrandKitStatus, type BrandKitStepRequest, type BrandKitStepResult, type BrandKitStore, type BrandLockedColors, type BrandLogoConcept, type BrandLogoStore, type BrandOffer, type BrandOutputJson, type BrandPalette, type BrandProduct, type BrandSocialLink, type BrandVibe, type BrandWorkspaceId, CLASS_BRAND_VIBES, CLASS_PALETTES, type ClassBrandColors, type ClassBrandVibe, type ClassPalette, type FollowupsResult, GENERATION_DESKS, GENERATION_GUARD_LINES, GENERIC_PHRASES, type GenerationAudit, type GenerationDesk, type GenerationDirection, type GenerationDirectionPreset, type GenerationInput, type GenerationSourceMode, type KitWorkspaceTarget, LOGO_IMAGE_MODELS, type LogoConceptInput, RESERVED_KIT_WORKSPACES, type SiteColors, type SiteFonts, type SocialWriterFields, type StrategyResult, type WorkspaceBrandKitApi, type WorkspaceBrandKitApiOptions, applySiteTokens, approveBrandKit, approvedKitVoiceIds, assertClientKitWorkspace, blogDirectionBlock, brandSystemPrompt, buildCanvaLogoBrief, buildGenerationInput, buildLogoPrompt, buildYamlTokens, canvaBriefFromKit, checkGenerationGuards, clientKitTargets, cloneBrandKit, colorsFromCustom, colorsFromHtml, colorsFromPalette, companyBrandIntake, createBrandKitDraft, customerBrandIntake, directionFetcher, directionFromRequest, directionPromptLines, exportGuidelinesFile, fetchWebsiteContext, fontsFromHtml, generateFollowups, generateLogoConcepts, generateStrategy, generationAudit, generationPromptBlock, generationTouched, imageSourceAllowed, intakeFromSite, isDirectionEmpty, isReservedKitWorkspace, kitBelongsTo, kitCtaUrls, kitLockedColors, kitProblems, kitWithDirection, knownBrandIntake, legacyCustomerWorkspaceId, mergeDirection, normalizeDirection, normalizeGenerationProfile, normalizeImageSources, normalizePreset, normalizePresets, normalizeStrategy, offerUrlsWithDirection, paletteById, paletteToVibeNotes, palettesForVibe, parseBrandColorsFromNotes, presetsForDesk, profilePromptLines, readGenerationAudit, renderMarkdown, resolveColorToHex, runBrandKitStep, saveBrandKitFields, saveDirectionPresets, scoreBrandHex, siteTokensSummary, socialLinksFromHtml, socialWriterFields, tenantBrandIntake, tenantWorkspaceId, topicWithDirection, upsertPreset, withLogoConcepts, workspaceBrandKitApi };
