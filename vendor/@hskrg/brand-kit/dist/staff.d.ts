import * as react_jsx_runtime from 'react/jsx-runtime';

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
    /**
     * PLAT-932 (social preflight text.brand-named): the brand name and approved aliases. The copy
     * names one of them once or twice. Empty = the check is off.
     */
    brandNames?: string[];
    /** PLAT-932 (text.internal-jargon): internal product phrases a caption never uses ("job wizard"). */
    bannedPhrases?: string[];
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
 * PLAT-555: the one Brand kit, saved to one target workspace.
 *
 * Every new Business Rocket client and every new Pavilion tenant gets its kit from the same
 * generator the brands use. A client kit is saved to that client's own workspace only, never to
 * class-brands (the student desk) or to a brand's own workspace. Pure and framework-neutral.
 */

type KitWorkspaceTarget = {
    id: string;
    label: string;
};

/** What a desk sends to its generate route: the typed direction and the chosen preset. */
type DirectionValue = {
    direction: GenerationDirection;
    presetId: string | null;
};
declare const EMPTY_DIRECTION: DirectionValue;
/**
 * The direction box every generator desk shows (Fill, blog draft, outbound draft, image, video).
 * Empty means "kit defaults only". Saved presets come from the kit; saving one calls `onSavePreset`.
 * Guards are not editable here: direction steers, it never waives a rule.
 */
declare function DirectionBox({ desk, value, onChange, profile, onSavePreset, onDeletePreset, showSourceMode, title, disabled, }: {
    desk: GenerationDesk;
    value: DirectionValue;
    onChange: (next: DirectionValue) => void;
    /** The active kit's generation fields (presets, CTA links). */
    profile?: BrandGenerationProfile | null;
    onSavePreset?: (preset: {
        name: string;
        desk: GenerationDesk | 'any';
        direction: GenerationDirection;
    }) => Promise<void> | void;
    onDeletePreset?: (presetId: string) => Promise<void> | void;
    /** Dual-source desks (Referrals / UGC, PLAT-495). */
    showSourceMode?: boolean;
    title?: string;
    disabled?: boolean;
}): react_jsx_runtime.JSX.Element;
/** Request body fields for a generate route. */
declare function directionBody(value: DirectionValue): {
    direction?: GenerationDirection;
    presetId?: string;
};
/**
 * Direction box bound to the workspace's active kit: loads its presets and CTA links,
 * and saves or deletes presets on that kit. Each brand passes its own routes.
 */
declare function KitDirectionBox({ desk, value, onChange, loadKit, savePresets, showSourceMode, title, disabled, }: {
    desk: GenerationDesk;
    value: DirectionValue;
    onChange: (next: DirectionValue) => void;
    /** The active (approved) kit, or null. */
    loadKit: () => Promise<{
        id: string;
        outputJson: {
            generation?: BrandGenerationProfile;
        } | null;
    } | null>;
    /** Replace the kit's presets; returns the saved kit. */
    savePresets?: (kitId: string, presets: GenerationDirectionPreset[]) => Promise<{
        id: string;
        outputJson: {
            generation?: BrandGenerationProfile;
        } | null;
    }>;
    showSourceMode?: boolean;
    title?: string;
    disabled?: boolean;
}): react_jsx_runtime.JSX.Element;

type BrandKitStaffStepRequest = {
    phase: 'followups' | 'strategy';
    kitId?: string;
    inputs: BrandKitInputs;
    followups?: BrandFollowup[];
    /** Public mode only: the visitor's email (lead capture). */
    email?: string;
};
/** Each app's routes behind the shared Brand kit screen. Errors are thrown with a readable message. */
interface BrandKitStaffApi {
    /** Not called in public mode. */
    list(): Promise<BrandKit[]>;
    step(req: BrandKitStaffStepRequest): Promise<{
        kit: BrandKit;
        warning?: string;
    }>;
    /** Absent in public mode: visitors cannot approve. */
    /** PLAT-618 P3: overrideReason is an owner's written reason to pass a kit that failed preflight. */
    approve?(kitId: string, overrideReason?: string): Promise<BrandKit>;
    /** Server download link for brand-guidelines.md. Without it the file is built in the browser. */
    exportUrl?(kitId: string): string;
    /** Server download link for the Word (.docx) kit (PLAT-555; the class-brands download). */
    exportDocxUrl?(kitId: string): string;
    /** Re-read the live site and overwrite kit color/font tokens. No AI regenerate. */
    refreshColors?(kitId: string): Promise<{
        kit: BrandKit;
        summary?: string;
    }>;
    /** OpenAI logo concepts from locked colors. */
    generateLogos?(kitId: string): Promise<{
        concepts: BrandLogoConcept[];
        kit: BrandKit;
    }>;
    /** Pasteable Canva brief + create URL. */
    canvaBrief?(kitId: string): Promise<{
        brief: string;
        createUrl: string;
    }>;
    /** Save the intake as a draft kit with no model call (new brand or tenant set up by hand). */
    create?(inputs: BrandKitInputs): Promise<BrandKit>;
    /** Copy a kit as a new draft (strategy, generation fields, presets). */
    clone?(kitId: string, opts?: {
        title?: string;
    }): Promise<BrandKit>;
    /** Field-level edit of the saved kit (voice, offers, proof, banned terms, visual, image sources, voice id, CTA links). */
    saveFields?(kitId: string, fields: BrandKitFieldPatch): Promise<BrandKit>;
    /** Replace the kit's named direction presets. */
    savePresets?(kitId: string, presets: GenerationDirectionPreset[]): Promise<BrandKit>;
}

/** Field-level edit of a saved kit, plus its named direction presets. */
declare function KitFields({ kit, busy, onSave, onSavePresets, }: {
    kit: BrandKit;
    busy: boolean;
    onSave: (fields: BrandKitFieldPatch) => void;
    onSavePresets?: (presets: GenerationDirectionPreset[]) => void;
}): react_jsx_runtime.JSX.Element;
/**
 * The one Brand kit screen: kit list, then intake, three questions, and the kit with Approve.
 * `publicMode` is the lead-magnet version: no list, no Approve, email before the full kit.
 */
declare function BrandKitStaff({ api, intro, initialKitId, knownInputs, onKitChange, publicMode, }: {
    api: BrandKitStaffApi;
    intro?: string;
    /** A kit id, or 'new' to open a new intake. */
    initialKitId?: string;
    /** What the app already knows about this brand. New kits start from it, and an empty workspace opens straight to it. */
    knownInputs?: BrandKitInputs;
    onKitChange?: (kitId: string | null) => void;
    publicMode?: boolean;
}): react_jsx_runtime.JSX.Element | null;
/**
 * PLAT-555: Brand kit for a new client (a new Business Rocket client or a new Pavilion tenant).
 * Pick the client's workspace, then the same Brand kit screen runs bound to that workspace only:
 * class-brands and brand workspaces are never offered and never saved to. Hand entry (Save draft,
 * no AI), Generate, logos, Canva brief, Word download and Approve all come from BrandKitStaff.
 */
declare function ClientBrandKitStaff({ targets, initialWorkspaceId, base, docx, knownInputsFor, intro, onWorkspaceChange, }: {
    /** The new clients or tenants Staff may set up (the app's own list). */
    targets: readonly KitWorkspaceTarget[];
    initialWorkspaceId?: string;
    /** Route prefix for the app's brand routes. Default '/api/staff/brand'. */
    base?: string;
    /** The app's export route serves ?format=docx. */
    docx?: boolean;
    /** Starter intake for a workspace (name and site), when the app has one. */
    knownInputsFor?: (workspaceId: string) => BrandKitInputs | undefined;
    intro?: string;
    onWorkspaceChange?: (workspaceId: string) => void;
}): react_jsx_runtime.JSX.Element;

export { BrandKitStaff, type BrandKitStaffApi, type BrandKitStaffStepRequest, ClientBrandKitStaff, DirectionBox, type DirectionValue, EMPTY_DIRECTION, KitDirectionBox, KitFields, directionBody };
