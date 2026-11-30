declare const ROB_CONTENT_SOURCES: readonly ["referral", "ugc"];
type RobContentSource = (typeof ROB_CONTENT_SOURCES)[number];
type RobSourceFilter = 'all' | RobContentSource;
declare const ROB_SOURCE_LABEL: Record<RobContentSource, string>;
declare function readContentSource(raw: unknown): RobContentSource | null;
/** True when the link is one of the saved creator invites, exactly as stored. */
declare function isRobUgcInviteUrl(url: string): boolean;
/** The asset id for a stored link, when it is a saved invite. */
declare function ugcAssetForUrl(url: string): string | undefined;
/**
 * Source of a post. The stored value wins. Posts saved before PLAT-495 have none: a creator
 * invite link (or a Fill UGC ref) reads as UGC, everything else as Referral.
 */
declare function robPostSource(p: {
    contentSource?: string | null;
    linkUrl?: string;
    sourceRef?: string;
}): RobContentSource;
declare function filterBySource<T extends {
    contentSource?: string | null;
    linkUrl?: string;
    sourceRef?: string;
}>(posts: readonly T[], filter: RobSourceFilter): T[];
/**
 * Copy rules by source (Approve, the publisher, Fill and the Write form use this).
 *
 * Referral: the matching partner disclosure, never the UGC lines on a micro1/Mercor post.
 * UGC: no referral disclosure unless a link is present. With a SideShift or Launchpoint invite,
 * the UGC disclosure (long or short), never the micro1/Mercor sentence, and the invite exactly
 * as stored. Both: no dashes, income claims or bonus amounts.
 */
declare function robSourceCopyProblems(text: string, opts: {
    source: RobContentSource;
    linkUrl?: string;
}): string[];

declare const POOL_TYPES: readonly ["company", "expert"];
type PoolType = (typeof POOL_TYPES)[number];
declare const COMPANY_PROGRAMS: readonly ["defunct_data", "enterprise_data", "video_data"];
declare const PAYOUT_TIERS: readonly ["3000", "1000", "500", "25_100"];
type PayoutTier = (typeof PAYOUT_TIERS)[number];
declare const PROSPECT_STATUSES: readonly ["sourced", "contact_mapped", "email_found", "verified", "suppressed", "skipped"];
type ProspectStatus = (typeof PROSPECT_STATUSES)[number];
declare const COMPANY_STATUSES: readonly ["active", "defunct", "unknown"];
declare const EMAIL_VERIFICATION: readonly ["none", "public_source", "mx_ok", "verified", "deduced", "invalid"];
type EmailVerification = (typeof EMAIL_VERIFICATION)[number];
/** Internal Staff label only. Never use in outreach templates. */
declare const PAYOUT_TIER_LABEL: Record<PayoutTier, string>;
type PoolProspect = {
    id: string;
    workspaceId: string;
    poolType: PoolType;
    program: string;
    skillCluster: string;
    payoutTier: PayoutTier;
    status: ProspectStatus;
    companyName: string;
    companyStatus: 'active' | 'defunct' | 'unknown';
    estimatedHeadcount: string;
    location: string;
    country: string;
    soleTrader: boolean;
    contactName: string;
    contactTitle: string;
    email: string | null;
    emailVerificationStatus: EmailVerification;
    emailSourceUrl: string;
    source: string;
    sourceUrl: string;
    sourceTag: string;
    sourceTags: string;
    outreachAngle: string;
    conspicuousPublicationSource: string;
    suppressionReason: string;
    createdAt: string;
    updatedAt: string;
};
type PoolFilters = {
    poolType?: PoolType | '';
    program?: string;
    skillCluster?: string;
    payoutTier?: string;
    status?: string;
    verification?: string;
    source?: string;
    country?: string;
};
/** The first tag is primary and stays. Later tags are added to the comma list once. */
declare function mergeSourceTags(existing: string, incoming: string): string;
/** source_tag is never overwritten once set. */
declare function resolveSourceTag(current: string, incoming: string): string;
declare function normalizeEmail(email: string | null | undefined): string | null;
declare function dedupeKey(p: {
    poolType: string;
    companyName: string;
    sourceUrl: string;
}): string;
/** Suppressed if the status says so or the address is on the suppression list. */
declare function isSuppressed(p: Pick<PoolProspect, 'status' | 'email'>, suppressed: ReadonlySet<string>): boolean;
/**
 * Ready (sendable): mirrors the prospect side of coldEmailDecision, so the Pool tab never shows a
 * row as ready that the sender would refuse (PLAT-537). Only 'verified' passes; public_source and
 * mx_ok used to show as ready here but the send gate always blocked them. Not suppressed or skipped,
 * not a UK sole trader, never DE/NL, and CA/AU need a logged conspicuous-publication source.
 */
declare function isReady(p: PoolProspect, suppressed: ReadonlySet<string>): boolean;
declare function filterProspects(rows: PoolProspect[], f: PoolFilters): PoolProspect[];
declare function poolCounts(rows: PoolProspect[], suppressed: ReadonlySet<string>): {
    total: number;
    ready: number;
    suppressed: number;
};
declare const POOL_CSV_COLUMNS: readonly ["company name", "status", "estimated headcount", "location", "key contact/title", "email", "email_verification_status", "source URL", "outreach angle", "skill_cluster", "payout_tier", "source_tags"];
declare function csvCell(v: string): string;
declare function prospectCsvRow(p: PoolProspect, suppressed: ReadonlySet<string>): string[];
declare function toCsv(rows: PoolProspect[], suppressed: ReadonlySet<string>): string;
/** defunct_data.csv, enterprise_data.csv, video_data.csv, experts-<cluster>.csv */
declare function poolCsvFiles(rows: PoolProspect[], suppressed: ReadonlySet<string>): {
    filename: string;
    csv: string;
}[];
declare const POOL_WORKSPACE = "rob-referrals";
/** Outreach templates must not mention tier or payout. Returns the offending terms. */
declare function payoutLeaks(copy: string): string[];

/**
 * Rob Referrals email discovery and verification. Pure logic, no network.
 * Callers inject MX and verifier results. Nothing here sends mail.
 * Verify policy (PLAT-537): Rob approved the free path (Nov 26, PLAT-289; Nov 28, PLAT-537): an address
 * shown on a public source URL that also passes the format and MX checks counts as verified. No paid
 * deliverability checker is wired; one can be plugged in later (deps.verify) only with Rob's yes.
 * Guessed or unsourced addresses are deduced and never upgrade.
 */
declare const EMAIL_STATUSES: readonly ["none", "public_source", "mx_ok", "verified", "deduced", "invalid"];
type EmailStatus = (typeof EMAIL_STATUSES)[number];
type ReferralProgram = 'defunct-company' | 'enterprise' | 'video-data' | 'expert';
type Candidate = {
    name: string;
    title: string;
};
type DecisionMaker = {
    contactName: string;
    contactTitle: string;
    reason: string;
};
/** Pick the decision-maker for a program. Experts are always the named specialist. */
declare function mapDecisionMaker(program: ReferralProgram, candidates: Candidate[], expert?: Candidate): DecisionMaker | null;
/** A public source must be an http(s) page someone can open; anything else counts as no source. */
declare function isPublicSourceUrl(u: string | null | undefined): boolean;
/** Free format check, the same one classifyEmail uses. */
declare const emailFormatOk: (email: string) => boolean;
/**
 * public_source_mx: public source URL + MX pass = verified (Rob's free rule, the default).
 * deliverability: verified only when a deliverability checker says deliverable (needs a paid
 * checker, so it is not used until Rob says yes).
 */
type VerifyPolicy = 'public_source_mx' | 'deliverability';
declare const ROB_VERIFY_POLICY: VerifyPolicy;
type VerifierResult = 'deliverable' | 'undeliverable' | 'unknown';
type EmailCheckInput = {
    email?: string | null;
    /** Public page or filing the address came from. Required for anything above deduced. */
    sourceUrl?: string | null;
    /** True when the address was built from a pattern such as first.last@domain. */
    guessed?: boolean;
    /** Injected MX result. */
    mxOk?: boolean;
    /** Result from a deliverability verifier, only when a key already exists in env. */
    verifier?: VerifierResult | null;
};
/** Status for one address. Guessed or unsourced addresses are deduced and never upgrade. */
declare function classifyEmail(input: EmailCheckInput, policy?: VerifyPolicy): EmailStatus;
type DiscoveryRow = {
    id: string;
    program: ReferralProgram;
    candidates?: Candidate[];
    expert?: Candidate;
    email?: string | null;
    sourceUrl?: string | null;
    guessed?: boolean;
};
type DiscoveryDeps = {
    hasMx: (email: string) => Promise<boolean>;
    /** Pluggable deliverability checker. None is wired: paid checkers need Rob's yes first. */
    verify?: ((email: string) => Promise<VerifierResult>) | null;
    policy?: VerifyPolicy;
};
type DiscoveryResult = DecisionMaker & {
    id: string;
    email: string | null;
    sourceUrl: string | null;
    status: EmailStatus;
};
/** Dry, auditable pass over rows. Reports who was mapped, the source, and the resulting status. */
declare function discoverAndVerify(rows: DiscoveryRow[], deps: DiscoveryDeps): Promise<DiscoveryResult[]>;

/**
 * Rob Referrals expert pool: skill clusters, internal payout tiers, bucket isolation, ranking.
 * Pure helpers, no DB, no network. payout_tier is an internal ranking field and never goes
 * into outreach copy or outreach_angle text.
 */
type ExpertTier = '3000' | '1000' | '500' | '25_100';
type ExpertBand = 'legal' | 'federal' | 'research';
type ExpertBucket = 'specialists' | 'volume';
declare const SPECIALIST_CLUSTERS: {
    readonly isda_derivatives: {
        readonly tier: "3000";
        readonly band: "legal";
    };
    readonly saas_contracts: {
        readonly tier: "3000";
        readonly band: "legal";
    };
    readonly investment_funds: {
        readonly tier: "3000";
        readonly band: "legal";
    };
    readonly general_counsel: {
        readonly tier: "3000";
        readonly band: "legal";
    };
    readonly in_house_counsel: {
        readonly tier: "3000";
        readonly band: "legal";
    };
    readonly transactional: {
        readonly tier: "3000";
        readonly band: "legal";
    };
    readonly federal_procurement: {
        readonly tier: "1000";
        readonly band: "federal";
    };
    readonly federal_hr_eeo: {
        readonly tier: "1000";
        readonly band: "federal";
    };
    readonly federal_labor: {
        readonly tier: "1000";
        readonly band: "federal";
    };
    readonly social_security_claims: {
        readonly tier: "1000";
        readonly band: "federal";
    };
    readonly military_operations: {
        readonly tier: "1000";
        readonly band: "federal";
    };
    readonly military_legal: {
        readonly tier: "1000";
        readonly band: "federal";
    };
    readonly intelligence_analyst: {
        readonly tier: "1000";
        readonly band: "federal";
    };
    readonly humint: {
        readonly tier: "1000";
        readonly band: "federal";
    };
    readonly combat_arms_targeting: {
        readonly tier: "1000";
        readonly band: "federal";
    };
    readonly humanitarian_aid: {
        readonly tier: "1000";
        readonly band: "federal";
    };
    readonly senior_researcher: {
        readonly tier: "1000";
        readonly band: "research";
    };
    readonly education_assessment: {
        readonly tier: "500";
        readonly band: "research";
    };
    readonly aerospace_cnc: {
        readonly tier: "500";
        readonly band: "research";
    };
    readonly autodesk_fusion_cam: {
        readonly tier: "500";
        readonly band: "research";
    };
};
/** Low-touch volume roles. Never mixed into specialist lists or the default cron budget. */
declare const VOLUME_CLUSTERS: {
    readonly ai_training_contributor_student: {
        readonly tier: "25_100";
    };
    readonly home_video_recorder: {
        readonly tier: "25_100";
    };
    readonly ai_product_tester: {
        readonly tier: "25_100";
    };
};
type SpecialistCluster = keyof typeof SPECIALIST_CLUSTERS;
type VolumeCluster = keyof typeof VOLUME_CLUSTERS;
declare function clusterBucket(cluster: string): ExpertBucket | null;
declare function clusterTier(cluster: string): ExpertTier | null;
declare function clustersForBand(band: ExpertBand | 'all'): SpecialistCluster[];
type ExpertCandidate = {
    skillCluster: string;
    payoutTier: ExpertTier;
    companyName: string;
    sourceUrl: string;
    sourceTag: string;
    outreachAngle?: string;
    [k: string]: unknown;
};
/** Sort by payout_tier descending, then skill_cluster, then name. Returns a new array. */
declare function rankExperts<T extends Pick<ExpertCandidate, 'skillCluster' | 'payoutTier' | 'companyName'>>(rows: T[]): T[];
/** Outreach angle text must never carry payout, bonus, or income language. */
declare function angleIsSafe(text: string): boolean;
/**
 * Gate rows for one bucket. Specialists never admit volume clusters and volume never admits
 * specialist clusters. Rows with an unknown cluster, a tier that disagrees with the cluster,
 * or an unsafe outreach angle are dropped. Volume requires an explicit opt-in.
 */
declare function admitExperts<T extends ExpertCandidate>(rows: T[], opts?: {
    bucket?: ExpertBucket;
    volumeOptIn?: boolean;
}): {
    kept: T[];
    dropped: {
        row: T;
        reason: string;
    }[];
};
type ExpertSource = {
    id: string;
    band: ExpertBand;
    /** Needs an env key. A list means any one of them (e.g. SAM_KEY_ENVS). Skipped with a note when none is set. */
    requiresEnv?: string | readonly string[];
    /** Login-gated or terms-restricted. Always skipped and reported. */
    blocked?: string;
};
/** The first non-empty value among the env names, in order, or '' when none is set. */
declare function readEnvAny(env: Record<string, string | undefined>, names: string | readonly string[]): string;
/** Skip reason when none of the env names is set, else null. */
declare function missingEnvReason(env: Record<string, string | undefined>, names: string | readonly string[]): string | null;
type SourceReport = {
    id: string;
    status: 'run' | 'skipped';
    reason?: string;
};
/** Decide which sources run. Missing optional keys and blocked sources are skipped, never thrown. */
declare function planSources(sources: ExpertSource[], band: ExpertBand | 'all', env: Record<string, string | undefined>): {
    run: ExpertSource[];
    reports: SourceReport[];
};

declare const MAX_CONTACT_ROWS = 200;
/** Program written on expert rows (same value the expert sourcing cron uses, PLAT-536). */
declare const EXPERT_PROGRAM = "expert";
type ContactEntry = {
    poolType: PoolType;
    program: string;
    companyName: string;
    skillCluster?: string;
    contactName?: string;
    contactTitle?: string;
    email: string;
    emailSourceUrl?: string;
    /** Where the prospect itself was found; defaults to the email source URL. */
    sourceUrl?: string;
    country?: string;
    soleTrader?: boolean;
    conspicuousPublicationSource?: string;
    /** Staff marks an address built from a pattern (first.last@). Always deduced, never sent. */
    guessed?: boolean;
};
type ContactLineError = {
    line: number;
    error: string;
};
declare const CONTACT_CSV_HEADER: string;
/** Minimal RFC 4180 reader: quoted fields, doubled quotes, commas and newlines inside quotes. */
declare function parseCsv(text: string): string[][];
/** Check one entry. Returns the cleaned entry or the reason it cannot be added. */
declare function validateContact(e: Partial<ContactEntry>): {
    ok: true;
    entry: ContactEntry;
} | {
    ok: false;
    error: string;
};
/** CSV paste with a header row (any column order; unknown columns are ignored). */
declare function parseContactsCsv(text: string): {
    entries: ContactEntry[];
    errors: ContactLineError[];
};
/** Status for a contact. MX runs only for sourced, unguessed, well-formed addresses. */
declare function classifyContact(e: ContactEntry, hasMx: (email: string) => Promise<boolean>): Promise<EmailStatus>;
/** Prospect status for an email status. Suppressed and skipped rows are never moved (in SQL). */
declare const prospectStatusFor: (s: EmailStatus) => "verified" | "email_found";
type Query = (text: string, params?: unknown[]) => Promise<{
    rows: Record<string, unknown>[];
}>;
type ContactWrite = {
    companyName: string;
    email: string;
    status: EmailStatus;
    id?: string;
    action?: 'updated' | 'inserted' | 'merged';
    error?: string;
};
/** Write one contact. A different email already on the same company and source URL is reported, not overwritten. */
declare function writeContact(q: Query, e: ContactEntry, status: EmailStatus, newId: string): Promise<ContactWrite>;
type PersistOutcome = {
    id: string;
    status?: EmailStatus;
    prospectStatus?: string;
    skipped?: string;
    error?: string;
};
declare function persistVerifyResults(q: Query, results: DiscoveryResult[]): Promise<PersistOutcome[]>;
/** Counts by status for the desk log line. Ids and counts only: no addresses in the log. */
declare function statusCounts(statuses: EmailStatus[]): Record<string, number>;

declare const ROB_KIT_FILE: Record<RobContentSource, string>;
type RobKit = {
    source: RobContentSource;
    file: string;
    /** 'disk' when read from ROB_REFERRALS_KITS_DIR, else the bundled copy. */
    from: 'disk' | 'bundled';
    title: string;
    sections: Record<string, string>;
    hooks: string[];
    ctas: string[];
    /** Long-form disclosure (LinkedIn and captions with room). */
    disclosure: string;
    /** Short form for TikTok and Shorts (UGC only; Referrals uses the same line everywhere). */
    disclosureShort: string;
};
/** `## Heading` sections, keyed by lowercase heading. */
declare function kitSections(markdown: string): Record<string, string>;
/** Parses and checks a kit. Throws with a plain message when the kit cannot drive Fill. */
declare function parseRobKit(source: RobContentSource, markdown: string, from?: RobKit['from']): RobKit;

export { classifyContact as $, POOL_WORKSPACE as A, PROSPECT_STATUSES as B, COMPANY_PROGRAMS as C, type DiscoveryRow as D, type ExpertSource as E, type PayoutTier as F, type PersistOutcome as G, type PoolFilters as H, type PoolType as I, type ProspectStatus as J, ROB_CONTENT_SOURCES as K, ROB_KIT_FILE as L, MAX_CONTACT_ROWS as M, ROB_SOURCE_LABEL as N, ROB_VERIFY_POLICY as O, type PoolProspect as P, type Query as Q, type ReferralProgram as R, type SpecialistCluster as S, type RobSourceFilter as T, SPECIALIST_CLUSTERS as U, VOLUME_CLUSTERS as V, type VerifierResult as W, type VerifyPolicy as X, type VolumeCluster as Y, admitExperts as Z, angleIsSafe as _, type ExpertCandidate as a, classifyEmail as a0, clusterBucket as a1, clusterTier as a2, clustersForBand as a3, csvCell as a4, dedupeKey as a5, discoverAndVerify as a6, emailFormatOk as a7, filterBySource as a8, filterProspects as a9, toCsv as aA, ugcAssetForUrl as aB, validateContact as aC, writeContact as aD, isPublicSourceUrl as aa, isReady as ab, isRobUgcInviteUrl as ac, isSuppressed as ad, kitSections as ae, mapDecisionMaker as af, mergeSourceTags as ag, missingEnvReason as ah, normalizeEmail as ai, parseContactsCsv as aj, parseCsv as ak, parseRobKit as al, payoutLeaks as am, persistVerifyResults as an, planSources as ao, poolCounts as ap, poolCsvFiles as aq, prospectCsvRow as ar, prospectStatusFor as as, rankExperts as at, readContentSource as au, readEnvAny as av, resolveSourceTag as aw, robPostSource as ax, robSourceCopyProblems as ay, statusCounts as az, type ExpertBand as b, type ExpertBucket as c, type SourceReport as d, type RobContentSource as e, type RobKit as f, COMPANY_STATUSES as g, CONTACT_CSV_HEADER as h, type Candidate as i, type ContactEntry as j, type ContactLineError as k, type ContactWrite as l, type DecisionMaker as m, type DiscoveryDeps as n, type DiscoveryResult as o, EMAIL_STATUSES as p, EMAIL_VERIFICATION as q, EXPERT_PROGRAM as r, type EmailCheckInput as s, type EmailStatus as t, type EmailVerification as u, type ExpertTier as v, PAYOUT_TIERS as w, PAYOUT_TIER_LABEL as x, POOL_CSV_COLUMNS as y, POOL_TYPES as z };
