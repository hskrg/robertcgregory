/**
 * Rob Referrals workspace on HSKRG Staff only.
 * Not a brand. Stays out of Pavilion, Business Rocket, and AuraFlux
 * settings, reports, and sending reputation.
 */
declare const ROB_REFERRALS_WORKSPACE = "rob-referrals";
declare const ROB_REFERRALS_LABEL = "RCG";
declare const ROB_REFERRALS_DISCLOSURE = "I'm an independent micro1/Mercor referral partner and may earn a referral bonus.";
declare const ROB_REFERRALS_MAILBOX = "rob@robertcgregory.com";
declare const ROB_REFERRALS_VOICE_NAME = "Rob-HSKRG";
declare const ROB_REFERRALS_VOICE_ID = "FuTer9FwKXtQWNVaEkED";
/** True when the caption carries the micro1/Mercor partner line or its LinkedIn alternate. */
declare function partnerDisclosed(text: string): boolean;
/** True when the caption carries the UGC creator invite disclosure, long or short form. */
declare function ugcDisclosed(text: string): boolean;
/** Disclosure carried by the SideShift and Launchpoint UGC series, written into each caption. */
declare const ROB_REFERRALS_UGC_DISCLOSURE = "Disclosure: These are referral links. If you join through them, I may earn a bonus.";
/** Shorter line used on the TikTok and YouTube Shorts captions for the same UGC series. */
declare const ROB_REFERRALS_UGC_DISCLOSURE_SHORT = "Disclosure: referral links, I may earn a bonus if you join.";
/**
 * PLAT-538: disclosure for the programs that are not micro1/Mercor or UGC (Alignerr, Turing, Outlier).
 * The micro1/Mercor partner line would not be true for them.
 */
declare const ROB_REFERRALS_PROGRAM_DISCLOSURE = "Disclosure: this is my referral link, and I may earn a referral bonus if you join through it.";
declare function referralDisclosed(text: string): boolean;
/** Owner and brand for the Rob Referrals desk. Not Pavilion, Business Rocket, or AuraFlux. */
declare const ROB_REFERRALS_OWNER: {
    readonly name: "Rob Gregory";
    readonly brand: "robertcgregory.com";
    readonly url: "https://robertcgregory.com";
    readonly crest: "RG";
    readonly colors: {
        readonly navy: "#1A2744";
        readonly cream: "#F7F4EE";
        readonly gold: "#B8956A";
    };
};
/** Writer rules shown on the desk. LinkedIn long-form follows linkedInNarrativeCopyLines in @hskrg/social/ai. */
declare const ROB_REFERRALS_WRITER_RULES: readonly ["Every post carries a referral disclosure. micro1/Mercor posts carry the independent referral partner line.", "Never name a bonus amount. No income claims.", "No em dashes or en dashes.", "Headlines and overlay text use Title Case.", "Narration voice Rob-HSKRG (FuTer9FwKXtQWNVaEkED).", "Video ends on the RG crest end card.", "No burned-in captions. Captions ride in the post, not the video.", "LinkedIn: 350 to 500 word narrative, hook under 120 characters."];
declare const ROB_REFERRALS_APPROVER = "grok-bot";
/** First two weeks after the mailbox is ready to send. */
declare const ROB_REFERRALS_WARMUP_DAYS = 14;
declare const ROB_REFERRALS_WARMUP_DAILY_CAP = 5;
/**
 * Days since mailbox warmup started (ROB_REFERRALS_WARMUP_START, YYYY-MM-DD, set once SPF, DKIM, and
 * DMARC are confirmed for rob@robertcgregory.com). Null until it is set, which keeps every send a draft.
 */
declare function robReferralsWarmupDay(now?: Date, env?: Record<string, string | undefined>): number | null;
/** Every Rob Referrals post and email carries the disclosure. Appends it when it is missing. */
declare function withReferralDisclosure(text: string): string;
/**
 * The caption a draft is saved with. "Keep caption as written" never changes a character.
 * UGC invite links never get the micro1/Mercor sentence: it would not be true for them,
 * so a missing disclosure is reported by referralCopyProblems instead.
 */
declare function referralDraftCaption(text: string, opts: {
    keepCaption: boolean;
    asset?: string;
}): string;
declare const ROB_REFERRAL_ASSETS: {
    readonly 'micro1-role': {
        readonly label: "micro1 role";
        readonly url: "https://jobs.micro1.ai/post/{id}?referralCode=8ef87e30-6cbf-4df5-ad94-b5a63b84d097";
    };
    readonly 'micro1-jobs': {
        readonly label: "micro1 jobs";
        readonly url: "https://refer.micro1.ai/referral/jobs?referralCode=8ef87e30-6cbf-4df5-ad94-b5a63b84d097";
    };
    readonly 'micro1-company': {
        readonly label: "micro1 company";
        readonly url: "https://company.micro1.ai/register/?referralCode=8ef87e30-6cbf-4df5-ad94-b5a63b84d097";
    };
    readonly 'micro1-affiliate': {
        readonly label: "micro1 sub-affiliate invite";
        readonly url: "https://refer.micro1.ai/register/?affiliateCode=8ef87e30-6cbf-4df5-ad94-b5a63b84d097";
    };
    readonly mercor: {
        readonly label: "Mercor";
        readonly url: "https://t.mercor.com/29trS";
    };
    readonly 'sideshift-creator': {
        readonly label: "SideShift creator invite";
        readonly url: "https://app.sideshift.app/r/ROBERTGREGORYLLTYE5";
    };
    readonly 'launchpoint-creator-ios': {
        readonly label: "Launchpoint creator invite (iOS)";
        readonly url: "https://launchpoint.sh/ios?code=ROBERTB7AQ23";
    };
};
type RobReferralAssetId = keyof typeof ROB_REFERRAL_ASSETS;
declare function isRobUgcAsset(asset: string): boolean;
declare const ROB_REFERRAL_CHANNELS: readonly [{
    readonly key: "linkedin";
    readonly label: "LinkedIn (personal)";
    readonly weeklyCap: 3;
    readonly shortsCap: null;
    readonly longCap: null;
    readonly onAccounts: true;
}, {
    readonly key: "facebook";
    readonly label: "Facebook";
    readonly weeklyCap: 4;
    readonly shortsCap: 1;
    readonly longCap: null;
    readonly onAccounts: true;
}, {
    readonly key: "instagram";
    readonly label: "Instagram";
    readonly weeklyCap: 5;
    readonly shortsCap: 2;
    readonly longCap: null;
    readonly onAccounts: true;
}, {
    readonly key: "tiktok";
    readonly label: "TikTok";
    readonly weeklyCap: 3;
    readonly shortsCap: null;
    readonly longCap: null;
    readonly onAccounts: true;
}, {
    readonly key: "youtube";
    readonly label: "YouTube (Rob Gregory)";
    readonly weeklyCap: 4;
    readonly shortsCap: 3;
    readonly longCap: 1;
    readonly onAccounts: true;
}];
/**
 * Buffer login (owner) for RCG's Buffer channels. PLAT-612 (Rob 11/30): RCG has its own Buffer
 * account (env BUFFER_API_KEY_RCG) and no longer rides the Pavilion login.
 */
declare const ROB_BUFFER_OWNER: "rcg";
/**
 * How each Accounts channel connects. PLAT-559 (Rob 12/1): TikTok, Facebook and Instagram all go
 * through RCG's own Buffer login. There is no direct Meta connection for RCG and no by-hand card.
 */
/**
 * PLAT-663 (Rob 12/1): no guessed Buffer handles. TikTok, Facebook and Instagram show the name the
 * "Refresh RCG Buffer map" read from the Buffer API (live.handle), or ROB_BUFFER_NOT_MAPPED.
 * YouTube and LinkedIn keep plain labels until their own connect returns the channel / member name.
 */
declare const ROB_REFERRAL_CONNECT: Record<string, {
    via: 'buffer' | 'native';
    handle: string;
}>;
/** PLAT-663: what an RCG Buffer channel shows when the map has no Buffer name for it yet. */
declare const ROB_BUFFER_NOT_MAPPED = "not mapped yet (Refresh RCG Buffer map)";
/**
 * PLAT-663: the Buffer channel names stored with the RCG Buffer map, by network. Takes the stored
 * channels (raw jsonb or the parsed view); only mapped rob-referrals slots with a name count.
 */
declare function robBufferChannelNames(channels: unknown): Partial<Record<string, string>>;
/** PLAT-663: the Accounts handle for an RCG Buffer channel: its Buffer name, or "not mapped yet". */
declare function robBufferHandle(name: string | null | undefined): string;
/** PLAT-559: the RCG channels that publish through RCG's Buffer login. */
declare const ROB_BUFFER_NETWORKS: readonly ["tiktok", "facebook", "instagram"];
type RobBufferNetwork = (typeof ROB_BUFFER_NETWORKS)[number];
declare function isRobBufferNetwork(network: string): network is RobBufferNetwork;
/**
 * PLAT-559: what RCG shows while a Buffer channel is not linked yet. It never offers a by-hand
 * post: the fix is to connect the channel in Buffer (RCG login) and refresh the map.
 */
declare function robBufferConnectPrompt(network: string): string;
/** OAuth account key for the Rob Referrals Facebook Page (stored as owner rob-referrals, key "meta"). */
declare const ROB_META_ACCOUNT = "rob-referrals";
/** Accounts tab order, matching the Business Rocket list style (native first, then Buffer). */
declare const ROB_REFERRAL_ACCOUNT_ORDER: readonly ["youtube", "linkedin", "facebook", "instagram", "tiktok"];
type RobReferralYouTubeChoice = {
    id: string;
    title: string;
    handle: string;
};
type RobReferralAccountRow = {
    key: string;
    label: string;
    via: 'buffer' | 'native';
    handle: string;
    connected: boolean;
    flagOn: boolean;
    note: string;
    action: 'connect' | 'buffer';
    pending?: RobReferralYouTubeChoice[];
    /** PLAT-533: "Last error <time ET> (HTTP n): <text>" (null when there was none). */
    lastErrorText?: string | null;
    /** PLAT-533: "Last OK <time ET>" or "Last OK: never verified". */
    lastOkText?: string;
    /** PLAT-533: the last error is newer than the last OK (shown in red). */
    lastErrorCurrent?: boolean;
};
/**
 * Always returns YouTube, LinkedIn, Facebook, Instagram and TikTok.
 * If the API omits `connect`, the list still renders so Accounts is not blank.
 */
declare function robReferralAccountRows(connect?: Array<Partial<RobReferralAccountRow> & {
    key?: string;
    pending?: RobReferralYouTubeChoice[];
}> | null): RobReferralAccountRow[];
type RobReferralChannel = (typeof ROB_REFERRAL_CHANNELS)[number]['key'];
type RobReferralFormat = 'image' | 'short' | 'long';
/**
 * PLAT-601: the formats each Rob Referrals channel can publish. LinkedIn (personal) and Facebook
 * take a text + image post (feed) only: the shared LinkedIn publisher has no Shorts format, so a
 * "short" LinkedIn row is held at send with "LinkedIn does not support short posts. Use feed."
 * Write, Fill and Fix and edit only offer these.
 */
declare const ROB_REFERRAL_FORMATS: Record<RobReferralChannel, readonly RobReferralFormat[]>;
declare function robFormatsFor(network: string): readonly RobReferralFormat[];
/** Why this channel cannot take this format (for Write, Edit and Fill), or null. */
declare function robFormatProblem(network: string, format: string): string | null;
declare function isRobReferralChannel(raw: string): raw is RobReferralChannel;
declare function robReferralSendsAuthorized(): boolean;
/** True from 11:00 PM through 2:59 AM America/New_York. Overnight cron owns that window. */
declare function referralVideoQuietHours(now?: Date): boolean;
/**
 * Copy rules for a Rob Referrals caption. `ugc` (or a caption naming SideShift or Launchpoint)
 * asks for a referral disclosure, not the micro1/Mercor partner line.
 */
declare function referralCopyProblems(text: string, opts?: {
    ugc?: boolean;
}): string[];
/** The copy rules every Rob Referrals caption follows, apart from the disclosure (PLAT-495). */
declare function referralCopyRules(text: string): string[];
/** Title Case for overlay text and headlines. Minor words stay lowercase unless first or last. */
declare function isTitleCase(text: string): boolean;
declare function subjectIsAllowed(subject: string): boolean;
declare function referralLink(opts: {
    asset: RobReferralAssetId;
    channel: string;
    roleId?: string;
}): string;
declare function weeklyCapBlock(opts: {
    network: string;
    format: RobReferralFormat;
    existing: {
        network: string;
        format: RobReferralFormat;
    }[];
}): string | null;
type ColdEmailInput = {
    country: string;
    soleTrader?: boolean;
    b2bWorkRelated?: boolean;
    bulk?: boolean;
    subject: string;
    body: string;
    conspicuousPublicationSource?: string;
    scrapedAddress?: boolean;
    replied?: boolean;
    optedOut?: boolean;
    /** Days since warmup started. Null until the mailbox DNS is ready. */
    warmupDay: number | null;
    sendsToday: number;
    authorized: boolean;
    postalAddress: string;
    /** Must be 'verified' to send. Missing, deduced, guessed, or any other status blocks the send. */
    emailVerificationStatus?: string | null;
    /** Opt-out, reply, or bounce suppression on the prospect or address. */
    suppressed?: boolean;
    /** True when the address was guessed from a pattern (first.last@domain). Never sendable. */
    deducedAddress?: boolean;
};
declare function coldEmailDecision(input: ColdEmailInput): {
    ok: true;
} | {
    ok: false;
    reason: string;
};
declare function formatRobReferralsSection(input: {
    postsPublished: number | null;
    clicks: {
        asset: string;
        channel: string;
        n: number;
    }[];
    sent: number | null;
    replies: number | null;
    bounces: number | null;
    optOuts: number | null;
}): string;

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

/** PLAT-538: 'creator' holds UGC creators (SideShift, Launchpoint). Needs db/rcg_referral_programs.sql. */
declare const POOL_TYPES: readonly ["company", "expert", "creator"];
type PoolType = (typeof POOL_TYPES)[number];
declare const COMPANY_PROGRAMS: readonly ["defunct_data", "enterprise_data", "video_data"];
/** PLAT-538: program values on expert rows. 'expert' is micro1 (the value the sourcing cron writes). */
declare const EXPERT_PROGRAMS: readonly ["expert", "mercor", "alignerr", "turing", "outlier"];
/** PLAT-538: program values on creator rows. */
declare const CREATOR_PROGRAMS: readonly ["sideshift", "launchpoint"];
/** UGC creator invites are for these countries. CA and AU also need a published business address. */
declare const CREATOR_COUNTRIES: readonly ["US", "CA", "AU"];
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
/** Countries the sender will email (coldEmailDecision). Anything else, or no country, is refused. */
declare const POOL_SEND_COUNTRIES: readonly ["US", "IE", "IN", "CA", "AU", "GB", "FR", "SG"];
type PoolNotReadyKey = 'suppressed' | 'skipped' | 'no_contact_name' | 'no_email' | 'guessed' | 'invalid' | 'no_email_source' | 'not_verified' | 'no_country' | 'country_blocked' | 'country_outside_list' | 'uk_sole_trader' | 'no_publication_source' | 'creator_country' | 'no_source';
type PoolNotReady = {
    key: PoolNotReadyKey;
    label: string;
};
/**
 * Pool preflight (PLAT-875): every reason a pool row cannot be emailed yet, in plain words, or an
 * empty list when it is ready. A row is never dropped for a missing field; it stays in the pool and
 * says what it lacks. The address and country rules are the prospect side of coldEmailDecision
 * (verified only, never guessed, the country list, an empty country refused); on top of those a row
 * needs a named contact and a recorded source.
 */
declare function poolReadiness(p: PoolProspect, suppressed: ReadonlySet<string>): PoolNotReady[];
/** Count of rows per not-ready reason, most common first (a row with two reasons counts in both). */
declare function poolNotReadyCounts(rows: PoolProspect[], suppressed: ReadonlySet<string>): {
    key: PoolNotReadyKey;
    label: string;
    n: number;
}[];
/**
 * Ready (sendable): mirrors the prospect side of coldEmailDecision, so the Pool tab never shows a
 * row as ready that the sender would refuse (PLAT-537). Only 'verified' passes; public_source and
 * mx_ok used to show as ready here but the send gate always blocked them. Not suppressed or skipped,
 * not a UK sole trader, never DE/NL, and CA/AU need a logged conspicuous-publication source.
 * PLAT-875: a row with no country is not ready (the sender refuses it), nor is one outside the send
 * list; poolReadiness gives the reason. A missing contact name or source is reported by
 * poolReadiness but does not change this flag, which stays the sender's view.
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
/**
 * defunct_data.csv, enterprise_data.csv, video_data.csv, experts-<cluster>.csv (micro1 experts), then
 * one file per other program that has rows (PLAT-538): mercor.csv, alignerr.csv, sideshift.csv, ...
 */
declare function poolCsvFiles(rows: PoolProspect[], suppressed: ReadonlySet<string>): {
    filename: string;
    csv: string;
}[];
declare const POOL_WORKSPACE = "rob-referrals";
/** Outreach templates must not mention tier or payout. Returns the offending terms. */
declare function payoutLeaks(copy: string): string[];

/**
 * Rob Referrals program catalog (PLAT-538). Each pool maps to exactly one program, and each program
 * to one referral link (a saved ROB_REFERRAL_ASSETS entry, a per-job link Rob supplies, or "pending"
 * until Rob supplies it), its robertcgregory.com/go slug when one exists, its copy kit, its
 * disclosure and a starter email sequence (touch 1 plus follow-ups, days between).
 *
 * Pure and browser safe. Nothing here sends mail. Links are never guessed: a program with no saved
 * link renders no link and says why. Copy is in Rob's own voice (first person singular, never
 * "we/our/us"), carries a disclosure, and never states a bonus amount, income or a job outcome.
 */

declare const ROB_PROGRAM_IDS: readonly ["micro1-experts", "micro1-companies", "mercor", "sideshift", "launchpoint", "alignerr", "turing", "outlier"];
type RobProgramId = (typeof ROB_PROGRAM_IDS)[number];
/** asset: one saved link. per_job: Rob supplies a link per job (Alignerr, Turing). pending: no link saved yet. */
type RobProgramLinkMode = 'asset' | 'per_job' | 'pending';
type RobSequenceTouch = {
    /** Days after touch 1 (touch 1 is day 0). */
    day: number;
    /** Empty on follow-ups: they go out as a reply in the same thread ("Re: ..."). */
    subject: string;
    /** Placeholders: {greeting}, {company}, {job}, {link}. The disclosure is added after the body. */
    body: string;
};
type RobProgram = {
    id: RobProgramId;
    label: string;
    poolType: PoolType;
    /** staff_referral_prospects.program values in this pool. The first one is written on new rows. */
    values: readonly string[];
    /** The saved referral asset (null for per-job programs and Outlier). */
    asset: RobReferralAssetId | null;
    linkMode: RobProgramLinkMode;
    /** Why the link is pending or how per-job links work. Empty when the saved link is live. */
    linkNote: string;
    /** robertcgregory.com/go/<slug>, only where the public site has one. */
    goSlug: string | null;
    /** The Fill kit whose voice, hooks and disclosure rules this pool's copy follows. */
    kit: RobContentSource;
    disclosure: string;
    sequence: {
        name: string;
        touches: readonly RobSequenceTouch[];
    };
    /** Sourcing and sending rules shown on the Programs panel. */
    rules: readonly string[];
};
/** The sourcing rules every pool follows (Rob approved, 11/28). */
declare const ROB_SOURCING_RULES: readonly ["Only addresses the person or company published themselves, with the page URL and date recorded.", "Never guess or permute an address, never buy a list, never pull from Reddit threads or logged-in pages.", "Free checks only: format plus MX. Verified = public source URL plus an MX pass."];
declare const ROB_PROGRAMS: readonly RobProgram[];
declare function robProgram(id: string): RobProgram | null;
declare function isRobProgramId(id: string): id is RobProgramId;
/** The program a pool row belongs to (exactly one), or null for a row whose program value is unknown. */
declare function programForProspect(p: Pick<PoolProspect, 'poolType' | 'program'>): RobProgram | null;
/** Filters, where `program` may be a catalog id (micro1-companies) or a raw program value (video_data). */
declare function filterProspectsByProgram(rows: PoolProspect[], f: PoolFilters): PoolProspect[];
declare const ROB_GO_ORIGIN = "https://robertcgregory.com";
declare function programGoUrl(p: RobProgram): string | null;
/** A per-job referral link Rob supplied (Alignerr, Turing). Stored in staff_referral_job_links. */
type RobJobLink = {
    id: string;
    program: string;
    jobTitle: string;
    url: string;
    note: string;
    active: boolean;
    createdBy: string;
    createdAt: string;
};
declare const MAX_JOB_TITLE = 120;
/** Check a per-job link before it is saved. The URL is taken exactly as Rob pasted it: never built or guessed. */
declare function validateJobLink(input: {
    program?: unknown;
    jobTitle?: unknown;
    url?: unknown;
    note?: unknown;
}): {
    ok: true;
    value: {
        program: RobProgramId;
        jobTitle: string;
        url: string;
        note: string;
    };
} | {
    ok: false;
    error: string;
};
type RobProgramLink = {
    url: string | null;
    problem: string | null;
};
/**
 * The link a draft for this program uses. Saved assets get the email tracking parameters (UGC invites
 * stay exactly as written); per-job programs need one of Rob's job links; pending programs have none.
 */
declare function programLink(p: RobProgram, opts?: {
    jobLink?: Pick<RobJobLink, 'url' | 'program' | 'active'> | null;
}): RobProgramLink;
/** The saved asset URL as stored (no tracking parameters), for display. */
declare function programAssetUrl(p: RobProgram): string | null;
/** "Hi Ana," from the contact name when it looks like a person's first name, else "Hi,". */
declare function greetingFor(contactName: string): string;
type RenderedTouch = {
    stepIndex: number;
    delayDays: number;
    subject: string;
    body: string;
};
/**
 * Fills a program's sequence for one row. The body ends with the program's disclosure, so the sender
 * never appends the micro1/Mercor line to a program it is not true for. Throws when there is no link:
 * a draft without its referral link is never written.
 */
declare function renderProgramSequence(p: RobProgram, input: {
    contactName?: string;
    companyName?: string;
    jobTitle?: string;
    link: string | null;
}): RenderedTouch[];
/** Copy problems for a program touch: the referral rules plus Rob's first-person-singular voice. */
declare function programCopyProblems(text: string): string[];
/** Problems in a program's own starter sequence (catalog check; empty means every touch passes). */
declare function programSequenceProblems(p: RobProgram): string[];
type RobOutboundEvent = {
    email: string | null;
    kind: string;
};
type RobProgramStats = {
    id: RobProgramId;
    label: string;
    poolType: PoolType;
    linkMode: RobProgramLinkMode;
    assetUrl: string | null;
    goUrl: string | null;
    linkNote: string;
    kit: RobContentSource;
    sequence: string;
    /** Active per-job links (per_job programs only). */
    jobLinks: number;
    poolSize: number;
    verified: number;
    ready: number;
    suppressed: number;
    sent: number;
    replies: number;
    optOuts: number;
};
/**
 * The Programs panel: per pool, its link and copy kit, pool size, verified, ready, and the outbound
 * log's sent, replies and opt-outs (joined to the pool by address). Rows whose program is unknown are
 * counted under `unmapped`.
 */
declare function robProgramStats(input: {
    prospects: PoolProspect[];
    suppressed: ReadonlySet<string>;
    outbound: RobOutboundEvent[];
    jobLinks: Pick<RobJobLink, 'program' | 'active'>[];
}): {
    programs: RobProgramStats[];
    unmapped: number;
};
/** Program values a row may be moved to: same pool type only (an expert never becomes a company). */
declare function assignableProgramValues(poolType: PoolType): string[];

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
/**
 * One sourced expert (PLAT-875). The person goes in contactName; companyName is the organization
 * they work at ('' when the source does not say). Before PLAT-875 the person's name was written to
 * companyName and no row had a contact name or a country.
 */
type ExpertCandidate = {
    skillCluster: string;
    payoutTier: ExpertTier;
    /** The organization (university, firm, agency), or '' when unknown. Never the person. */
    companyName: string;
    /** The named person. Rows without one are not experts and are dropped by the runner. */
    contactName?: string;
    role?: string;
    /** ISO 3166-1 alpha-2, upper case, or '' when the source does not say. */
    country?: string;
    /** An address the person published. Never built from a pattern. */
    email?: string;
    /** The public page that shows the address (what Verify checks). */
    emailSourceUrl?: string;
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
    requirePerson?: boolean;
}): {
    kept: T[];
    dropped: {
        row: T;
        reason: string;
    }[];
};
type ExpertSource = {
    id: string;
    /** One band, or several when the source serves more than one (ORCID). */
    band: ExpertBand | readonly ExpertBand[];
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
    /** Rows the source returned this run (before the admit rules). */
    rows?: number;
    /** Requests made, and how many came back with no usable answer (HTTP error, rate limit, timeout). */
    requests?: number;
    failed?: number;
};
declare const sourceHasBand: (s: Pick<ExpertSource, "band">, band: ExpertBand | "all") => boolean;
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

export { ROB_BUFFER_OWNER as $, type EmailVerification as A, type ExpertTier as B, COMPANY_PROGRAMS as C, type DiscoveryRow as D, type ExpertSource as E, MAX_JOB_TITLE as F, PAYOUT_TIERS as G, PAYOUT_TIER_LABEL as H, POOL_CSV_COLUMNS as I, POOL_SEND_COUNTRIES as J, POOL_TYPES as K, POOL_WORKSPACE as L, MAX_CONTACT_ROWS as M, PROSPECT_STATUSES as N, type PayoutTier as O, type PoolProspect as P, type PersistOutcome as Q, type RobReferralFormat as R, type SpecialistCluster as S, type PoolFilters as T, type PoolNotReady as U, type PoolNotReadyKey as V, type PoolType as W, type ProspectStatus as X, type Query as Y, ROB_BUFFER_NETWORKS as Z, ROB_BUFFER_NOT_MAPPED as _, type ReferralProgram as a, formatRobReferralsSection as a$, ROB_CONTENT_SOURCES as a0, ROB_GO_ORIGIN as a1, ROB_KIT_FILE as a2, ROB_META_ACCOUNT as a3, ROB_PROGRAMS as a4, ROB_PROGRAM_IDS as a5, ROB_REFERRALS_APPROVER as a6, ROB_REFERRALS_DISCLOSURE as a7, ROB_REFERRALS_LABEL as a8, ROB_REFERRALS_MAILBOX as a9, type RobProgramStats as aA, type RobReferralAccountRow as aB, type RobReferralChannel as aC, type RobReferralYouTubeChoice as aD, type RobSequenceTouch as aE, type RobSourceFilter as aF, SPECIALIST_CLUSTERS as aG, VOLUME_CLUSTERS as aH, type VerifierResult as aI, type VerifyPolicy as aJ, type VolumeCluster as aK, admitExperts as aL, angleIsSafe as aM, assignableProgramValues as aN, classifyContact as aO, classifyEmail as aP, clusterBucket as aQ, clusterTier as aR, clustersForBand as aS, coldEmailDecision as aT, csvCell as aU, dedupeKey as aV, discoverAndVerify as aW, emailFormatOk as aX, filterBySource as aY, filterProspects as aZ, filterProspectsByProgram as a_, ROB_REFERRALS_OWNER as aa, ROB_REFERRALS_PROGRAM_DISCLOSURE as ab, ROB_REFERRALS_UGC_DISCLOSURE as ac, ROB_REFERRALS_UGC_DISCLOSURE_SHORT as ad, ROB_REFERRALS_VOICE_ID as ae, ROB_REFERRALS_VOICE_NAME as af, ROB_REFERRALS_WARMUP_DAILY_CAP as ag, ROB_REFERRALS_WARMUP_DAYS as ah, ROB_REFERRALS_WORKSPACE as ai, ROB_REFERRALS_WRITER_RULES as aj, ROB_REFERRAL_ACCOUNT_ORDER as ak, ROB_REFERRAL_ASSETS as al, ROB_REFERRAL_CHANNELS as am, ROB_REFERRAL_CONNECT as an, ROB_REFERRAL_FORMATS as ao, ROB_SOURCE_LABEL as ap, ROB_SOURCING_RULES as aq, ROB_VERIFY_POLICY as ar, type RenderedTouch as as, type RobBufferNetwork as at, type RobJobLink as au, type RobOutboundEvent as av, type RobProgram as aw, type RobProgramId as ax, type RobProgramLink as ay, type RobProgramLinkMode as az, type ExpertBand as b, validateContact as b$, greetingFor as b0, isPublicSourceUrl as b1, isReady as b2, isRobBufferNetwork as b3, isRobProgramId as b4, isRobReferralChannel as b5, isRobUgcAsset as b6, isRobUgcInviteUrl as b7, isSuppressed as b8, isTitleCase as b9, readEnvAny as bA, referralCopyProblems as bB, referralCopyRules as bC, referralDisclosed as bD, referralDraftCaption as bE, referralLink as bF, referralVideoQuietHours as bG, renderProgramSequence as bH, resolveSourceTag as bI, robBufferChannelNames as bJ, robBufferConnectPrompt as bK, robBufferHandle as bL, robFormatProblem as bM, robFormatsFor as bN, robPostSource as bO, robProgram as bP, robProgramStats as bQ, robReferralAccountRows as bR, robReferralSendsAuthorized as bS, robReferralsWarmupDay as bT, robSourceCopyProblems as bU, sourceHasBand as bV, statusCounts as bW, subjectIsAllowed as bX, toCsv as bY, ugcAssetForUrl as bZ, ugcDisclosed as b_, kitSections as ba, mapDecisionMaker as bb, mergeSourceTags as bc, missingEnvReason as bd, normalizeEmail as be, parseContactsCsv as bf, parseCsv as bg, parseRobKit as bh, partnerDisclosed as bi, payoutLeaks as bj, persistVerifyResults as bk, planSources as bl, poolCounts as bm, poolCsvFiles as bn, poolNotReadyCounts as bo, poolReadiness as bp, programAssetUrl as bq, programCopyProblems as br, programForProspect as bs, programGoUrl as bt, programLink as bu, programSequenceProblems as bv, prospectCsvRow as bw, prospectStatusFor as bx, rankExperts as by, readContentSource as bz, type ExpertCandidate as c, validateJobLink as c0, weeklyCapBlock as c1, withReferralDisclosure as c2, writeContact as c3, type ExpertBucket as d, type SourceReport as e, type RobReferralAssetId as f, type RobContentSource as g, type RobKit as h, COMPANY_STATUSES as i, CONTACT_CSV_HEADER as j, CREATOR_COUNTRIES as k, CREATOR_PROGRAMS as l, type Candidate as m, type ColdEmailInput as n, type ContactEntry as o, type ContactLineError as p, type ContactWrite as q, type DecisionMaker as r, type DiscoveryDeps as s, type DiscoveryResult as t, EMAIL_STATUSES as u, EMAIL_VERIFICATION as v, EXPERT_PROGRAM as w, EXPERT_PROGRAMS as x, type EmailCheckInput as y, type EmailStatus as z };
