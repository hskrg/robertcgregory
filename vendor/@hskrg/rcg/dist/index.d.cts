import { P as PoolProspect, D as DiscoveryRow, R as ReferralProgram, S as SpecialistCluster, E as ExpertSource, a as ExpertCandidate, b as ExpertBand, c as ExpertBucket, d as SourceReport, e as RobContentSource, f as RobKit } from './rob-kits-B89QfBei.cjs';
export { C as COMPANY_PROGRAMS, g as COMPANY_STATUSES, h as CONTACT_CSV_HEADER, i as Candidate, j as ContactEntry, k as ContactLineError, l as ContactWrite, m as DecisionMaker, n as DiscoveryDeps, o as DiscoveryResult, p as EMAIL_STATUSES, q as EMAIL_VERIFICATION, r as EXPERT_PROGRAM, s as EmailCheckInput, t as EmailStatus, u as EmailVerification, v as ExpertTier, M as MAX_CONTACT_ROWS, w as PAYOUT_TIERS, x as PAYOUT_TIER_LABEL, y as POOL_CSV_COLUMNS, z as POOL_TYPES, A as POOL_WORKSPACE, B as PROSPECT_STATUSES, F as PayoutTier, G as PersistOutcome, H as PoolFilters, I as PoolType, J as ProspectStatus, Q as Query, K as ROB_CONTENT_SOURCES, L as ROB_KIT_FILE, N as ROB_SOURCE_LABEL, O as ROB_VERIFY_POLICY, T as RobSourceFilter, U as SPECIALIST_CLUSTERS, V as VOLUME_CLUSTERS, W as VerifierResult, X as VerifyPolicy, Y as VolumeCluster, Z as admitExperts, _ as angleIsSafe, $ as classifyContact, a0 as classifyEmail, a1 as clusterBucket, a2 as clusterTier, a3 as clustersForBand, a4 as csvCell, a5 as dedupeKey, a6 as discoverAndVerify, a7 as emailFormatOk, a8 as filterBySource, a9 as filterProspects, aa as isPublicSourceUrl, ab as isReady, ac as isRobUgcInviteUrl, ad as isSuppressed, ae as kitSections, af as mapDecisionMaker, ag as mergeSourceTags, ah as missingEnvReason, ai as normalizeEmail, aj as parseContactsCsv, ak as parseCsv, al as parseRobKit, am as payoutLeaks, an as persistVerifyResults, ao as planSources, ap as poolCounts, aq as poolCsvFiles, ar as prospectCsvRow, as as prospectStatusFor, at as rankExperts, au as readContentSource, av as readEnvAny, aw as resolveSourceTag, ax as robPostSource, ay as robSourceCopyProblems, az as statusCounts, aA as toCsv, aB as ugcAssetForUrl, aC as validateContact, aD as writeContact } from './rob-kits-B89QfBei.cjs';
import * as _hskrg_social from '@hskrg/social';
import { UnsplashOrientation, UnsplashResult as UnsplashResult$1, DeskLogInput, DeskStep, SocialCredentials, SocialPost } from '@hskrg/social';
export { UNSPLASH_NOT_CONFIGURED, UnsplashOrientation, unsplashCropUrl, unsplashErrorMessage, unsplashPhotoUrl, unsplashSearchUrl } from '@hskrg/social';

/**
 * Rob Referrals workspace on HSKRG Staff only.
 * Not a brand. Stays out of Pavilion, Business Rocket, and AuraFlux
 * settings, reports, and sending reputation.
 */
declare const ROB_REFERRALS_WORKSPACE = "rob-referrals";
declare const ROB_REFERRALS_LABEL = "Rob Referrals";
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
    readonly weeklyCap: 3;
    readonly shortsCap: null;
    readonly longCap: null;
    readonly onAccounts: true;
}, {
    readonly key: "instagram";
    readonly label: "Instagram";
    readonly weeklyCap: 3;
    readonly shortsCap: null;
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
/** How each Accounts channel connects. TikTok goes through RCG's own Buffer login. */
declare const ROB_REFERRAL_CONNECT: Record<string, {
    via: 'buffer' | 'native';
    handle: string;
}>;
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

/** Wall-clock parts of an instant in New York. */
declare function etParts(instant: Date): {
    date: string;
    time: string;
};
/**
 * UTC instant for a New York date and time. Null when the input is malformed or the time does
 * not exist (the hour skipped when clocks move forward). A repeated hour takes the first one.
 */
declare function etToIso(date: string, time: string): string | null;
/** Monday 00:00 to the next Monday 00:00, New York, around the chosen instant. */
declare function etWeekRange(iso: string): {
    start: string;
    end: string;
};
type RobScheduleCheck = {
    ok: true;
    scheduledAt: string;
} | {
    ok: false;
    error: string;
};
declare function checkRobSchedule(opts: {
    date: string;
    time: string;
    format: string;
    now?: Date;
}): RobScheduleCheck;

/**
 * Rob Referrals weekly caps count PUBLISHED posts only (PLAT-481, Rob: "published is what
 * matters"). A post counts when its published time falls in the New York week. Held, approved
 * but unpublished, publishing, failed and cancelled posts do not count. Scheduling past the
 * cap is a warning; the publisher refuses at send time unless an override is recorded. Pure.
 */

type RobCapPost = {
    id?: string;
    network: string;
    format: RobReferralFormat | string;
    status: string;
    scheduledAt: string;
    publishedAt: string | null;
    /** PLAT-502: platform permalink and verifier state, when known. */
    externalId?: string;
    externalUrl?: string;
    verifyState?: string;
};
/**
 * PLAT-502: a published row counts toward a cap only when it is really out: the verifier has not
 * found it missing, and it has a permalink or a native platform id ("Published (no link)" and a
 * bare Buffer handoff never count).
 */
declare function countsAsPublished(p: RobCapPost): boolean;
type RobCapState = {
    label: string;
    cap: number;
    published: number;
    scheduled: number;
    /** Published already fills the cap (or the YouTube Shorts / long sub-cap). */
    atCap: boolean;
    /** Published plus scheduled would go past the cap. */
    overWithScheduled: boolean;
    /** "LinkedIn: 2 published, 2 scheduled this week, cap 3" */
    summary: string;
};
/** Published and scheduled counts for one channel and format in the New York week around `at`. */
declare function robCapState(opts: {
    network: string;
    format: string;
    at: string;
    posts: readonly RobCapPost[];
    /** Leave the post being edited out of the scheduled count. */
    excludeId?: string;
}): RobCapState | null;
/** Scheduling (create, edit, approve) never blocks on the cap; it warns. */
declare function robCapWarning(state: RobCapState | null): string | null;
/** Send-time check: refuse when published already fills the cap and no override was recorded. */
declare function robSendCapReason(state: RobCapState | null, override: boolean): string | null;
declare const ROB_OVERRIDE_NOTE_MIN = 10;
type RobPublishNowCheck = {
    ok: true;
    override: boolean;
    rollbackFirst?: boolean;
} | {
    ok: false;
    error: string;
    capReached?: boolean;
};
/**
 * PLAT-508: why a Rob desk post did not publish, or null. Same rule as @hskrg/social
 * republishEligibility: failed, overdue, published with no platform id and no link
 * ("Published (no link)"), or not live per the verifier. A published post with a native platform id
 * or a Buffer id is offered only once the verifier says it is missing (Buffer may have sent it).
 */
declare function robRepublishWhy(p: RobCapPost, now?: Date): 'failed' | 'overdue' | 'no_link' | 'not_live' | null;
/**
 * Publish now / Republish now (Staff). Only a failed post or an overdue unpublished one. It needs
 * a reason, an approved post, no video in quiet hours, and room under the published cap unless
 * Override cap carries a note of at least 10 characters. Override never bypasses quiet hours or
 * approval.
 */
declare function robPublishNowCheck(opts: {
    post: RobCapPost & {
        approvedBy: string;
    };
    reason: string;
    overrideNote?: string;
    now?: Date;
    capState: RobCapState | null;
}): RobPublishNowCheck;
type RobQueueState = 'held' | 'scheduled' | 'overdue' | 'publishing' | 'published' | 'failed' | 'cancelled';
/** Queue label for a post: Overdue is a scheduled post whose time passed without publishing. */
declare function robQueueState(p: Pick<RobCapPost, 'status' | 'scheduledAt'>, now?: Date): RobQueueState;
/** "2h 5m late" for an overdue post. */
declare function robLateBy(scheduledAt: string, now?: Date): string;

/** Rob desk media limits. No imports, so the browser form can use them. */
declare const ROB_MEDIA_PATH = "/api/rob-media/";
declare const ROB_MEDIA_PART_BYTES = 3500000;
declare const ROB_MEDIA_MAX_VIDEO_BYTES = 200000000;
/** LinkedIn photo posts: 5 MB (creative-specs linkedin-image, LinkedIn photo help). Was 8 MB, an uncited number. */
declare const ROB_MEDIA_MAX_IMAGE_BYTES: number;
/** YouTube rejects custom thumbnails over 2 MB. */
declare const ROB_MEDIA_MAX_COVER_BYTES = 2000000;
declare const ROB_SHORT_MAX_SECONDS = 60;
type RobMediaLabel = {
    video: boolean;
    detail: string;
};
/** What a media URL is, read from the file name. Uploaded files also carry size and length. */
declare function robMediaLabel(url: string): RobMediaLabel;

type RobMediaInfo = {
    kind: 'image' | 'video';
    mime: 'image/png' | 'image/jpeg' | 'video/mp4';
    width: number;
    height: number;
    /** 0 for images. */
    durationMs: number;
    bytes: number;
    /** Video only: sample (pixel) aspect ratio from the pasp box, 1 when square or not set. */
    sar?: number;
    /** Video only: coded width and height, before the pixel aspect ratio. */
    codedWidth?: number;
    codedHeight?: number;
};
/**
 * Duration and size of an MP4. Null when the bytes are not a readable MP4 video.
 * The track header holds the displayed size after the pixel aspect ratio, so a 1080x1920 file
 * with a sample aspect ratio like 2080:2079 reads 1080.52 there. When the displayed size is within
 * one pixel of the coded size, the coded size is used, so rounding never fails a size rule.
 */
declare function mp4Info(buf: Buffer): {
    width: number;
    height: number;
    durationMs: number;
    sar: number;
    codedWidth?: number;
    codedHeight?: number;
} | null;
declare function inspectRobMedia(buf: Buffer): RobMediaInfo | null;
/**
 * Exact target for the Rob desk's main file or cover (PLAT-476). The stored file is conformed to
 * this, so what Staff previews is what the network gets.
 */
declare function robConformTarget(network: string, format: string, role: 'media' | 'cover'): _hskrg_social.ConformTarget | null;
/** The main file of a draft. Returns a message for Staff, or null when it passes. */
declare function robMediaProblem(network: string, format: string, info: RobMediaInfo): string | null;
declare function robCoverProblem(format: string, info: RobMediaInfo): string | null;
declare function robMediaName(id: string, info: RobMediaInfo): string;
declare function parseRobMediaName(name: string): RobMediaInfo | null;
/** The stored name inside one of our media URLs, or null for any other URL. */
declare function robMediaNameFromUrl(url: string): string | null;
declare function describeRobMedia(info: RobMediaInfo): string;
/**
 * Approve and schedule gate (PLAT-476): every attached file must meet its channel's exact spec,
 * read from what was stored. Returns the first problem, or null. Video in the Rob desk is
 * required for TikTok and YouTube.
 */
declare function robAttachedMediaProblem(post: {
    network: string;
    format: string;
    mediaUrls: string[];
    coverUrl?: string;
}): string | null;

/**
 * Rob Referrals "Find image" (PLAT-475): Unsplash search and pick for the social Write form, run
 * server-side with UNSPLASH_ACCESS_KEY. The key never reaches the client, a log line or an error
 * message. Crops come from Unsplash's own image service (imgix parameters on the photo's raw URL),
 * so the stored file is exactly the channel size and the usual media checks still run on it. Pure.
 */

/** utm_source Unsplash asks apps to use on photographer and photo links. */
declare const UNSPLASH_UTM_SOURCE = "hskrg_staff";
type RobImageSpec = {
    role: 'media' | 'cover';
    width: number;
    height: number;
    orientation: UnsplashOrientation;
    label: string;
};
/**
 * Size for the picked image by channel and format. Image posts get the media file; videos get
 * a cover. Instagram is 4:5 by default with 1:1 available.
 */
declare function robImageSpec(network: string, format: string, opts?: {
    instagramSquare?: boolean;
}): RobImageSpec | null;
declare function unsplashUtm(url: string): string;
/** What the client sees for one result. No key, no API URL that needs the key. */
type UnsplashResult = UnsplashResult$1;
declare function mapUnsplashResults(json: unknown): UnsplashResult[];
declare function pickedPhoto(json: unknown): {
    raw: string;
    downloadLocation: string;
    result: UnsplashResult;
} | null;
/** Saved with the post (PLAT-475): who took the photo and where it came from. */
type RobImageCredit = {
    source: 'unsplash';
    photoId: string;
    photographer: string;
    profileUrl: string;
    photoUrl: string;
};
declare function readImageCredit(value: unknown): RobImageCredit | null;
/** The caption only changes when the operator ticks Add photo credit. */
declare function withPhotoCredit(caption: string, credit: RobImageCredit | null, add: boolean): string;

/**
 * Maps selected Pool tab rows onto the dry discovery/verify route input. Display-only:
 * nothing here sends mail or writes the pool.
 */

declare const MAX_VERIFY_ROWS = 50;
/** Program for the mapper, or null when the pool row's program is not one the mapper knows. */
declare function verifyProgramFor(p: Pick<PoolProspect, 'poolType' | 'program'>): ReferralProgram | null;
declare function toDiscoveryRows(prospects: PoolProspect[]): {
    rows: DiscoveryRow[];
    skipped: PoolProspect[];
};

/**
 * Rob Referrals desk steps for the desk activity log (PLAT-502 slice 3, PLAT-506). Pure: builds
 * the event input; the route writes it with recordDeskEvent (lib/ops/desk-log). Drafted,
 * approved, scheduled, sent (Buffer handoff), failed and skipped (cap hold, with its reason).
 * Failed and skipped open an Admin desk discrepancy and a morning report line until resolved.
 */

type RobDeskPost = {
    id: string;
    network: string;
    scheduledAt?: string | null;
    externalId?: string;
};
declare function robReferralsDeskInput(step: DeskStep, post: RobDeskPost, opts: {
    actor: string;
    request?: string;
    reason?: string;
    of?: 'drafted' | 'approved' | 'scheduled' | 'published' | 'sent';
    meta?: Record<string, unknown>;
}): DeskLogInput;
/** A Staff cancel is a deliberate step, logged as a note (not a problem, so it does not notify). */
declare function robReferralsCancelInput(post: RobDeskPost, opts: {
    actor: string;
    note?: string;
}): DeskLogInput;
/** Desk log object for Fill on one channel; skips and the next clean run share it, so a clean run closes the skip. */
declare function robFillObjectId(network: string): string;
/**
 * Fill run events for the desk log (PLAT-495, requested by PLAT-506): one fill_skip per skipped
 * slot with its reason, so no skip is silent, and one fill/ok per channel that drafted cleanly.
 * The ok event uses the same object as that channel's skips, so it closes the open skip item.
 */
declare function robFillDeskInputs(opts: {
    actor: string;
    mode: string;
    networks: readonly string[];
    drafted: readonly {
        network: string;
        source: string;
    }[];
    skipped: readonly {
        slot: {
            network: string;
            format: string;
            scheduledAt: string;
        };
        reason: string;
    }[];
}): DeskLogInput[];
/** A Fill run that could not start (no connected channel, or a kit that will not load). Never silent. */
declare function robFillBlockedInput(opts: {
    actor: string;
    mode: string;
    reason: string;
}): DeskLogInput;
/**
 * Pool contact writes (PLAT-537): one audit note per Staff add or Verify persist. Row ids and status
 * counts only, never the addresses. A note, so it does not open a discrepancy.
 */
declare function robPoolContactsDeskInput(opts: {
    actor: string;
    kind: 'add' | 'verify';
    counts: Record<string, number>;
    ids: readonly string[];
    errors: number;
}): DeskLogInput;

type RobNativeChannel = 'linkedin' | 'youtube';
declare const ROB_DESK_RETURN = "/staff?view=referrals";
/** HSKRG hosts only. localhost is allowed outside production for dev. */
declare function robConnectHostAllowed(host: string, env?: Record<string, string | undefined>): boolean;
/**
 * Env names that can sign connect state, in priority order. The first two are the original names.
 * The last two are the same server-only secrets the Google Business Profile connect already signs with,
 * so a deploy that has them (but not the first two) can still connect LinkedIn and YouTube.
 * Signing and verifying both go through robStateSecret(), so they always agree.
 */
declare const ROB_STATE_SECRET_ENV_NAMES: readonly ["STAFF_TOKEN_SECRET", "ACCOUNT_SESSION_SECRET", "HSKRG_GBP_CONNECT_SECRET", "CRON_SECRET"];
declare function robStateSecret(env?: Record<string, string | undefined>): string;
/** `missing` = not set at all. `empty` = set but blank after trim. `present` = has a value. */
type RobEnvState = 'missing' | 'empty' | 'present';
declare function robEnvState(name: string, env?: Record<string, string | undefined>): RobEnvState;
/** Name-and-state booleans only. Never values, never lengths. */
declare function robConnectEnvReport(env?: Record<string, string | undefined>): {
    vars: Record<string, boolean>;
    stateSecretPresent: boolean;
};
/**
 * Why a connect start cannot proceed, or null when it can. Names the exact variable and whether it is
 * missing or empty. Never includes a value.
 */
declare function robConnectConfigProblem(channel: RobNativeChannel, env?: Record<string, string | undefined>): string | null;
declare function robCallbackUri(channel: RobNativeChannel, origin: string): string;
/**
 * PLAT-546: the shared hskrgco permission set, the same one every brand's LinkedIn connect asks
 * for. Asking for a different set (the old personal-only r_basicprofile + w_member_social) made
 * LinkedIn log out every brand's token on this app. Rob Referrals still posts as Rob (the member
 * urn from /v2/me); only the request is shared. Never OpenID.
 */
declare function robLinkedInScopes(): readonly string[];
declare function robYouTubeScopes(env?: Record<string, string | undefined>): string[];
declare function robAppCredentials(channel: RobNativeChannel, env?: NodeJS.ProcessEnv): {
    clientId: string;
    clientSecret: string;
} | null;
type RobConnectState = {
    kind: 'rob-native';
    channel: RobNativeChannel;
    workspace: string;
    email: string;
    host: string;
    returnPath: string;
};
declare function signRobConnectState(input: {
    channel: RobNativeChannel;
    email: string;
    host: string;
    returnPath?: string | null;
}, secret: string, now?: number): string;
type RobStateCheck = {
    ok: true;
    state: RobConnectState;
} | {
    ok: false;
    reason: 'signed_out' | 'invalid_state' | 'wrong_host' | 'wrong_user';
};
/** Callback guard: signed in, signed + unexpired state, same host that started it, same staff member. */
declare function checkRobConnectState(opts: {
    token: string | null | undefined;
    channel: RobNativeChannel;
    host: string;
    sessionEmail: string | null;
    secret: string;
    now?: number;
}): RobStateCheck;
declare function robDeskUrl(origin: string, returnPath: string, params: Record<string, string>): URL;

type FetchJson = (url: string, init?: {
    headers?: Record<string, string>;
}) => Promise<unknown | null>;
type ImporterCtx = {
    fetchJson: FetchJson;
    env: Record<string, string | undefined>;
    /** Max rows per query. */
    perQuery: number;
};
type Importer = {
    source: ExpertSource;
    run: (ctx: ImporterCtx) => Promise<ExpertCandidate[]>;
};
declare const CONTACT_UA = "hskrg-rob-referrals/1.0 (+https://hskrg.com; ops@hskrg.com)";
type ClusterQuery = {
    cluster: SpecialistCluster;
    q: string;
};
/** Neutral, factual angle text. No payout, bonus, or income language. */
declare function angleFor(cluster: string): string;
declare const str: (v: unknown) => string;
/**
 * SAM.gov key names, read in this order. Vercel prod stores Rob's SAM.gov key as SAM_GOV_API_KEY
 * (PLAT-288); SAM_API_KEY is the older name and still works as a fallback (PLAT-536).
 */
declare const SAM_KEY_ENVS: readonly ["SAM_GOV_API_KEY", "SAM_API_KEY"];
declare const samApiKey: (env: Record<string, string | undefined>) => string;

declare const SPECIALIST_IMPORTERS: Importer[];
type RunOpts = {
    band?: ExpertBand | 'all';
    bucket?: ExpertBucket;
    /** Volume stays off unless this is true. No volume importers exist yet. */
    volumeOptIn?: boolean;
    limit?: number;
    perQuery?: number;
    env: Record<string, string | undefined>;
    fetchJson: FetchJson;
};
declare function runExpertImporters(opts: RunOpts): Promise<{
    rows: ExpertCandidate[];
    reports: SourceReport[];
    dropped: number;
}>;

/**
 * Company pool rules for the three Rob Referrals programs. Pure: no network, no DB.
 * Headcount floors: defunct and enterprise 30+, video 3+. Defunct needs a closed entity,
 * enterprise and video need an active one. Never DE or NL (cold-email rule). UK sole traders
 * are dropped. A known headcount under the floor drops the row. An unknown headcount is kept and
 * flagged "unverified": the public registries used here do not publish headcount.
 */

type CompanyProgram = 'defunct_data' | 'enterprise_data' | 'video_data';
declare const HEADCOUNT_FLOOR: Record<CompanyProgram, number>;
type CompanyCandidate = {
    program: CompanyProgram;
    companyName: string;
    status: 'active' | 'defunct' | 'unknown';
    /** Employee count when the source states one. */
    headcount?: number | null;
    location?: string;
    country?: string;
    soleTrader?: boolean;
    naics?: string;
    contactName?: string;
    contactTitle?: string;
    sourceUrl: string;
    sourceTag: string;
};
/** Never cold-emailed. Matches coldEmailDecision. */
declare const BLOCKED_COUNTRIES: readonly ["DE", "NL"];
/** Enterprise region: US and Western markets. */
declare const WESTERN_COUNTRIES: readonly ["US", "CA", "GB", "IE", "AU", "NZ", "FR", "ES", "IT", "PT", "BE", "AT", "CH", "LU", "SE", "NO", "DK", "FI", "IS"];
/** Video program: hands-on physical work (NAICS 2-digit sectors). */
declare const PHYSICAL_WORK_NAICS_PREFIXES: readonly ["23", "31", "32", "33", "42", "44", "45", "48", "49", "56", "62", "72", "81"];
type Verdict = {
    ok: true;
} | {
    ok: false;
    reason: string;
};
declare function admitCompany(c: CompanyCandidate): Verdict;
/** Row for upsertPoolProspect. Stays status "sourced" with no email; discovery is a later step. */
declare function toPoolInput(c: CompanyCandidate): {
    poolType: "company";
    program: CompanyProgram;
    companyName: string;
    companyStatus: "unknown" | "active" | "defunct";
    estimatedHeadcount: string;
    location: string;
    country: string;
    soleTrader: boolean;
    contactName: string;
    contactTitle: string;
    status: PoolProspect["status"];
    source: string;
    sourceUrl: string;
    sourceTag: string;
    outreachAngle: string;
};

/** Company pool importers: OpenCorporates, SEC EDGAR, SAM.gov, CourtListener RECAP. Network is injected. */

type CompanyCtx = {
    fetchJson: FetchJson;
    env: Record<string, string | undefined>;
    perQuery: number;
};
type CompanySource = {
    id: string;
    programs: CompanyProgram[];
    /** Env var whose absence skips the source. A list means any one of them. */
    requiresEnv?: string | readonly string[];
    run: (ctx: CompanyCtx) => Promise<CompanyCandidate[]>;
};
declare const openCorporates: CompanySource;
declare const edgarDeregistrations: CompanySource;
declare const SAM_QUERIES: {
    program: CompanyProgram;
    naics: string;
}[];
declare const samGov: CompanySource;
declare const courtListenerRecap: CompanySource;
declare const COMPANY_SOURCES: CompanySource[];

type CompanyReport = {
    id: string;
    status: 'ran' | 'skipped';
    reason?: string;
    rows?: number;
};
/** Listed so the dry run says what is not covered. No bulk dump is configured for these. */
declare const UNCOVERED_SOURCES: {
    id: string;
    reason: string;
}[];
declare function runCompanyImporters(opts: CompanyCtx & {
    program?: CompanyProgram | 'all';
    limit?: number;
}): Promise<{
    rows: CompanyCandidate[];
    dropped: {
        name: string;
        reason: string;
    }[];
    reports: CompanyReport[];
}>;

declare const EDGAR_QUERIES: ClusterQuery[];
declare const edgarCounsel: Importer;

declare const OPENALEX_QUERIES: ClusterQuery[];
declare const openalex: Importer;

declare const ORCID_QUERIES: ClusterQuery[];
declare const orcid: Importer;

/**
 * Rosters we do not pull. Each is reported as skipped. A source moves out of this list only
 * once a documented public API or bulk download that allows bulk use is confirmed.
 */
declare const BLOCKED_DIRECTORIES: ExpertSource[];
declare const publicDirectories: Importer[];

/** Needs a SAM.gov key (SAM_GOV_API_KEY, falling back to SAM_API_KEY). Skipped with a note when missing. */
declare const samFederal: Importer;

/**
 * One-line result log for the Rob Referrals source crons (PLAT-536), so prod counts can be read
 * from Vercel runtime logs. Counts and source ids only: no rows, names, emails or keys.
 */
type SourcingResult = {
    ok: boolean;
    upserted?: number;
    dropped?: number;
    reports?: {
        id: string;
        status: string;
        reason?: string;
    }[];
    error?: string;
};
declare function sourcingResultLine(cron: string, r: SourcingResult): string;
/** Postgres error code (e.g. 42883) or the error name, for the log line. Never the message text. */
declare function errorCode(err: unknown): string;

/**
 * The platform's staff_social_posts row as the RCG desk logic sees it (same shape as platform
 * lib/social-schedule/store SocialPostRow, PLAT-577 R5). Structural, so the platform's own type
 * passes straight in.
 */
type RobSocialNetwork = 'facebook' | 'instagram' | 'linkedin' | 'tiktok' | 'youtube' | 'google_business';
type RobSocialFormat = 'feed' | 'carousel' | 'story' | 'image' | 'short' | 'long';
type RobSocialPostStatus = 'scheduled' | 'publishing' | 'published' | 'failed' | 'held' | 'cancelled';
type RobSocialPostRow = {
    id: string;
    ownerScope: string;
    accountKey: string;
    network: RobSocialNetwork;
    format: RobSocialFormat;
    caption: string;
    linkUrl: string;
    mediaUrls: string[];
    scheduledAt: string;
    timeZone: string;
    status: RobSocialPostStatus;
    holdReason: string;
    externalId: string;
    lastError: string;
    attempts: number;
    sourceRef: string;
    publishedAt: string | null;
    approvedBy: string;
    approvedAt: string | null;
    reviewNote: string;
    coverUrl?: string;
    capHold?: string;
    capOverrideNote?: string;
    imageCredit?: string;
    contentSource?: string;
    externalUrl?: string;
    verifyState?: string;
    verifyRollbacks?: number;
};

/**
 * Bundled copies of the Rob Referrals Fill kits (PLAT-495), as Grok posted them on the card on
 * 2026-11-27. The source files live at robertcgregory-brand/kits/referrals-kit.md and ugc-kit.md;
 * set ROB_REFERRALS_KITS_DIR to read them from disk instead (local runs only).
 */
declare const ROB_REFERRALS_KIT_MARKDOWN = "# Rob Referrals kit\n\nFor Fill on the Rob Referrals desk when the content source is Referrals. This is Rob Gregory's personal referral content, not Business Rocket, Pavilion, or AuraFlux. Fill loads this kit and writes held drafts only. Approve is still a separate step.\n\n## Purpose and audience\n\nHelp small-company owners, brokers, and independent experts understand real AI-data and freelance project work, then follow a referral link if it fits. Audience: operators of small teams, owners winding a company down, and people looking for short-term, usually remote contract work training or evaluating AI systems.\n\n## Voice and tone\n\nRob Gregory, Founder. 10+ years at GoDaddy and Media Temple, including VP of Customer Support. He now runs HSKRG and Business Rocket, and he also does AI training work himself, a few hours a day. Warm, direct, and honest. Speak to the work and the search, not to a payday. Do not pose as micro1, Mercor, or any hiring team. He cannot influence hiring or program decisions.\n\n## Content pillars and topics\n\nUse only offers and facts already in the referral assets, the company-post pack, and the pool programs. Do not invent a program, a price, a country list, or a result.\n\n1. Video data: companies with 3 or more employees can record approved footage of normal work, in English, and are paid per approved hour.\n2. Defunct company data: companies with 30 or more employees that have closed or are winding down (including retiring owners and brokers). Data agreements to help train AI. No payment terms are stated in the source, so none are claimed.\n3. Enterprise data: use only the facts already written in the company-post pack.\n4. Expert / freelance AI-training roles (micro1 jobs and role links, Mercor): short-term, usually remote project work. Some projects start with an AI interview. Some pay per task instead of hourly. Quote listed pay only after checking the live listing. The site is background, not a job board. Do not tell people to apply at robertcgregory.com.\n\nPool payout tiers are internal Staff labels only. They never go into a caption.\n\n## Hook patterns\n\nHook under 120 characters, first line of the caption, and first 3 seconds of a video. Lead with a human situation, then the useful fact.\n\n- Most small companies already have what AI labs cannot fake.\n- When a company winds down, years of work usually get boxed, shredded, or ignored.\n- Looking for work can wear you down.\n- When the search feels endless, slow down.\n\n## Caption structure\n\nLinkedIn (personal): hook, narrative body (350 to 500 words), one direct CTA, 3 to 5 hashtags, then the disclosure. Optional 2 to 6 word Title Case overlay on the 1080x1080 image, not part of the caption. Hook under 120 characters. Caption under 3,000 characters.\n\nTikTok: short caption, the referral link, disclosure, then 3 to 5 hashtags. No burned-in captions on the video.\n\nYouTube Shorts: Title Case title. Caption is hook, one or two short paragraphs, link, disclosure, hashtags. Spoken hook in the first 2 to 3 seconds. End on the RG crest end card. Do not burn the URL into the card.\n\nYouTube long (at most one a week): Title Case title, 16:9 video, 16:9 thumbnail, same disclosure and link rules. Captions stay in the post, not burned in.\n\nFacebook, Instagram, and Google Business are not connected on this desk today. If they are added later, use the same disclosure and link rules, the strict platform size for that channel, and never put hashtags on a Google Business post.\n\n## CTA and link rules\n\nOne clear CTA. Prefer \"Message me for the details\" or \"Read the listing before you apply.\" Avoid weak lines such as \"learn more\" or \"check us out.\"\n\nUse only the saved non-UGC referral assets (micro1 role, jobs, company, sub-affiliate, and Mercor). The link must match the program named in the caption. Tracking parameters are allowed on these referral links. Never swap in a SideShift or Launchpoint invite in Referrals mode.\n\n## Disclosure rules\n\nEvery Referrals draft carries a referral disclosure that matches the link.\n\n- micro1 / Mercor default: \"I'm an independent micro1/Mercor referral partner and may earn a referral bonus.\"\n- Long-form LinkedIn alternate already accepted: \"I share this through a referral link and may earn a referral bonus.\"\n- Say, when it is true: he does not work for the program, cannot influence their decisions, and the person's pay is the same either way.\n- Never name a bonus amount. Never use the UGC disclosure lines on a micro1 or Mercor post.\n\n## Media rules\n\nStrict per-platform specs (PLAT-476). Staff conforms the file to the target.\n\n- LinkedIn image: PNG or JPG, exactly 1080x1080, within the LinkedIn size limit.\n- TikTok and YouTube Short: MP4, exactly 1080x1920, square pixels, under 60 seconds. House length for a starter short is about 12 to 20 seconds when the script is that short; a longer explain can run up to just under 60 seconds. Cover 1080x1920.\n- YouTube long: 1920x1080 (1280x720 also accepted). Thumbnail 1920x1080 (1280x720 accepted), 2 MB or less.\n- Safe areas: on 9:16, keep logo, headline, and end-card type out of the top 12.5%, bottom 34%, left 11%, and right 28%. Feed stills keep a 4% inset. Logo or crest sits in the lower-left of the safe box, about 10% of width, with clear space at least half the mark height. End card is the last 2 to 3 seconds: RG crest on navy #1A2744, \"Rob Gregory\" in cream, \"Founder\" in gold, and robertcgregory.com. No brand logos for Business Rocket, Pavilion, AuraFlux, GoDaddy, or Media Temple.\n- Colors: navy #1A2744, cream #F7F4EE, gold #B8956A. Headlines in Title Case. Type: Playfair Display for headlines.\n- Source priority: on-topic referral gallery or company-post stills first; Unsplash is allowed when the photo matches the topic, with a credit line (Photo by [name] on Unsplash); AI stills only as a fallback and flagged as AI. No cross-brand reuse. Images must match the caption.\n- Narration, when not filmed by Rob: ElevenLabs voice \"Rob-HSKRG\". No burned-in captions.\n\n## Production checklist\n\n1. Script: hook, body, CTA, matching disclosure, ASCII hyphens only.\n2. Shot list: on-topic still or b-roll; blur any dollar figures; no other people's names or private UI.\n3. Edit: exact frame size, safe areas, RG end card, voice Rob-HSKRG, no burned captions.\n4. Captions: platform caption pasted as written, link and disclosure last.\n5. Cover: Title Case, correct size, under the byte cap.\n\n## QA checks before Approve\n\nMedia to the platform spec, including safe areas. Disclosure matches the link. No invented stats or offers. Link is a saved referral asset and is valid. Time is in the future, America/New_York, and not in the video quiet hours (11 PM to 3 AM ET) for video. Caption matches the media. Overlay and YouTube title are Title Case. Published-only weekly caps count this draft together with UGC on the same channels. Image and video count together.\n\n## Banned content\n\nIncome claims or promises. Named bonus amounts. Posing as micro1 or as a hiring team. Em dashes and en dashes. Hashtags on Google Business. Burned-in captions. Invented stats, pay, or results. Telling people to apply at robertcgregory.com. Pool payout tiers in copy. Crypto or betting creatives. Off-topic stock. Reused images on the same account inside the dedupe window.\n";
declare const ROB_UGC_KIT_MARKDOWN = "# UGC kit\n\nFor Fill on the Rob Referrals desk when the content source is UGC. Same connected channels and same slots as Referrals. Only the content changes. Fill loads this kit and writes held drafts only. Approve is still a separate step.\n\n## Purpose and audience\n\nDocument Rob's own attempt at paid creator (UGC) work, and share a clear, honest picture of how those apps and briefs actually work. Audience: people looking for side gigs or freelance work, the same pool as the expert referrals. This is a creator journal and a portfolio of clips, not a promise of acceptances or payouts.\n\n## Voice and tone\n\nRob Gregory, Founder. 10+ years at GoDaddy and Media Temple, including VP of Customer Support. Comfortable on camera. Shoots on his phone in UHD (4K) at 60 frames per second. Honest and specific. He is documenting the attempt. Results are not in yet, so do not invent them. If he later has results, say what actually happened, not what he hoped would happen.\n\n## Content pillars and topics\n\nUse only facts already in the approved UGC series and in the live listing or brief being discussed. Campaign structures stay in general terms. A specific listed term is something he saw on a listing, not a typical or promised result.\n\n1. How the apps work: boards where brands post paid campaigns and creators apply. Joining can be free. Each campaign has its own contract. Free accounts may have a daily application cap. Pay structures seen: flat fee for a set number of videos; base fee plus a view bonus; per-post pay after a view minimum.\n2. How to read a brief: flat fee vs pay that starts only after views; real monthly video volume; who owns the posting accounts; warm-up periods; non-competes. Skip crypto and betting campaigns.\n3. Screen-record AI-tool deals: some briefs want a product demo, not a studio ad. Pay often starts after a view threshold (a listing commonly used 1,000 views). Views often count in a short window (commonly the first 14 days, unless the deal says otherwise). Each video generally pays once, from its best-performing platform. Some deals weight views by country. There is usually no base pay if the video stays under the threshold.\n4. Portfolio clips: process, setup, and craft (phone, UHD 60, on-camera or screen recording). No referral link required.\n\nDo not add income projections, acceptance odds, or a claim that a popular tool will hit a view threshold.\n\n## Hook patterns\n\nHook under 120 characters, and in the first 2 to 3 seconds of a video.\n\n- I just started applying to paid UGC gigs. Here is how these apps actually work.\n- A high number on a UGC listing is not the same as a good campaign.\n- Some paid UGC deals want a screen recording of an AI tool, not a studio ad.\n\n## Caption structure\n\nLinkedIn: hook, body (350 to 500 words), CTA, 3 to 5 hashtags, then disclosure only if a link is present. Optional Title Case overlay of 2 to 6 words on the 1080x1080 image. Hook under 120 characters. Caption under 3,000 characters.\n\nTikTok: short caption, links if any, disclosure only if a link is present, then 3 to 5 hashtags.\n\nYouTube Shorts: Title Case title. Short caption with the same link and disclosure rule. Spoken hook in the first 2 to 3 seconds. End on the RG crest end card.\n\nYouTube long (if used): Title Case title, 16:9, matching thumbnail, same disclosure rule.\n\nFacebook, Instagram, and Google Business are not connected on this desk today. If they are added later, use the same rules and never put hashtags on a Google Business post.\n\n## CTA and link rules\n\nCTA is practical: \"Open the brief and read the contract.\" \"Read the deal before you sign.\" Do not tell people they will get accepted or paid.\n\nLinks are optional in UGC mode. When a link is used, pick only the saved UGC invite assets (SideShift creator invite, Launchpoint creator invite for iOS) and use those URLs exactly as stored. Do not add tracking parameters. Do not append a micro1 or Mercor link. The SideShift referred-person offer (25% off the first month) may be stated only when the SideShift link is in the post, and only as the listed term, not as a typical result.\n\n## Disclosure rules\n\nNo referral disclosure unless a link is present.\n\nWhen a SideShift or Launchpoint invite is in the post, use the UGC disclosure, never the micro1/Mercor partner line.\n\n- Long form (LinkedIn, and any caption that has room): \"Disclosure: These are referral links. If you join through them, I may earn a bonus.\"\n- Short form (TikTok and Shorts): \"Disclosure: referral links, I may earn a bonus if you join.\"\n\nAdd, when it is true: he does not work for SideShift or Launchpoint, and he cannot influence whether a brand accepts the person. Never name a bonus amount he would earn.\n\n## Media rules\n\nSame strict platform sizes as the Referrals kit (PLAT-476): LinkedIn 1080x1080; TikTok and Shorts 1080x1920 MP4, square pixels, under 60 seconds; YouTube long 1920x1080 or 1280x720; matching covers. Same 9:16 safe areas, 4% feed inset, and RG end card.\n\nSource priority:\n\n1. Rob's own footage, shot at UHD 60, on camera or as a screen recording.\n2. Portfolio clips that already follow these specs.\n3. On-topic stills (desk, phone on a tripod, laptop with a blurred explore or brief page). Unsplash is allowed when the photo matches the topic, with credit (Photo by [name] on Unsplash).\n\nBlur dollar figures, payout screens, and other people's names. Do not highlight crypto or betting campaigns on screen. Do not show view counts as if they were Rob's results. Do not film Staff internals, publish actions, billing, or account settings. Caption must match the picture.\n\nNarration, when not filmed by Rob: ElevenLabs voice \"Rob-HSKRG\". No burned-in captions. Navy #1A2744, cream #F7F4EE, gold #B8956A. Title Case for overlays and YouTube titles.\n\n## Production checklist\n\n1. Script: hook, honest status (applied, waiting, no results yet unless real results exist), CTA, disclosure only if a link is present.\n2. Shot list: UHD 60 phone footage and/or a blurred brief or tool screen; no payout UI.\n3. Edit: exact frame size, safe areas, RG end card, voice Rob-HSKRG or live voice, no burned captions.\n4. Captions: platform caption, invite URLs left unchanged, disclosure only with a link.\n5. Cover: Title Case, correct size.\n\n## QA checks before Approve\n\nMedia to the platform spec, including safe areas, and UGC video shot or conformed from UHD 60 source. If a link is present, the UGC disclosure is present and matches that link. If no link is present, there is no referral disclosure. No invented stats, acceptances, or payouts. Time is in the future, America/New_York, and not in the video quiet hours for video. Caption matches the media. Overlay and YouTube title are Title Case. Published-only weekly caps count this draft together with Referrals on the same channels.\n\n## Banned content\n\nIncome claims or \"make $X a month.\" Named bonus amounts Rob would earn. The micro1/Mercor disclosure on a UGC post. Disclosure with no link. Invented results or odds. Em dashes and en dashes. Hashtags on Google Business. Burned-in captions. Crypto or betting creatives. Unblurred dollar figures. Off-topic images. Publishing, billing, or settings screens. Telling people to apply at robertcgregory.com.\n";

type CompanyPost = {
    n: number;
    title: string;
    overlay: string;
    caption: string;
    hook: string;
};
/** Parses `## Post N: Title`, `**Overlay headline:** X`, and the first fenced caption in each section. */
declare function parseCompanyPosts(markdown: string): CompanyPost[];
declare function companyPostProblems(post: CompanyPost): string[];
declare function companyPostSchedule(index: number, from?: Date): string;

/**
 * Bundled copy of company-posts.md so Vercel ships it (a runtime readFile of a .md path is not
 * traced into the function). Regenerate after editing the markdown:
 *   python3 - <<< see the commit that added this file, or copy the .md body between the backticks.
 */
declare const COMPANY_POSTS_MARKDOWN = "# Company LinkedIn Posts (Rob Referrals)\n\nDrafts for Rob Gregory's personal LinkedIn, written to the HSKRG LinkedIn narrative spec.\nThese are held drafts only. They have not been posted or scheduled.\n\nEach paste-ready caption is hook, body, CTA, hashtags, then the referral disclosure.\nThe Title Case line is an optional 2 to 6 word image overlay, not part of the caption.\n\n## Post 1: Video Data Collection Partner\n\n**Overlay headline:** The Work You Already Do\n\n**Offer facts used:** Companies with 3 or more employees, global, English. The company records approved footage of normal employee work and is paid per approved hour.\n\n**Counts:** hook 86 characters (limit 120). Body 455 words, 2395 characters (limits 350 to 500 words, 2400 characters). Caption 2760 characters (limit 3000). Words before micro1: 352 (77%).\n\n```\nMost small companies already have what AI labs cannot fake. They just never record it.\n\nPicture an owner of a small company. The team is three people, or eight, or twenty.\n\nThe owner is not sitting above the work. They are in it. They cover a shift when someone calls out, take the customer who will only speak with them, and stay late to fix the thing that cannot wait until morning.\n\nThe work itself is skilled, even when it looks ordinary. A technician finishing a job the way they have done it for years. A coordinator, a cook, a clerk, or a warehouse lead moving through a task they could almost do asleep.\n\nThat knowledge lives in people and in motion. It does not live in a slide deck.\n\nThen the day ends. The invoice goes out, or the ticket is closed, and the work disappears. Tomorrow the team will do it again, and that too will vanish.\n\nNothing is wrong with that pattern. It is how most small companies have always run.\n\nWhat gets missed is how much of what the company knows sits in that disappearing day. Owners are trained to treat that as the cost of doing business. If it is not on the invoice, it is just effort.\n\nThe common habit is to wait for a real AI project. A new tool, a future hire, or a data program a small company does not have the staff to run. Meanwhile the most honest record of the work is already happening on the floor, in English, in companies all over the world, and almost nobody is recording it.\n\nThat is the habit worth dropping. Everyday work is not too small to matter.\n\nTeams that train AI systems need to see real people doing real jobs. They cannot invent that footage in a studio and call it the truth. They need approved recordings of normal work, done by the people who already know how to do it.\n\nI spent more than 10 years at GoDaddy and Media Temple, including as VP of Customer Support. I now run HSKRG and Business Rocket, and I also do AI training work myself, a few hours a day.\n\nmicro1 partners with companies that have 3 or more employees, in any country, when the work can be recorded in English.\n\n\u2022 The company records approved footage of normal employee work\n\u2022 The company is paid for each approved hour\n\u2022 The footage is of work the team already does\n\nThe lesson is simple. A workday can have more than one honest use, and the owner should be the one who decides whether that use fits.\n\nIf you run a team of 3 or more, when was the last time you thought of a normal shift as something worth recording, not just completing?\n\nMessage me for the details.\n\n#SmallBusiness #ArtificialIntelligence #Operations #Leadership #Entrepreneurship\n\nDisclosure: I share this through a referral link and may earn a referral bonus if your company joins. I do not work for micro1 and cannot influence their decisions.\n```\n\n## Post 2: Defunct Company Data\n\n**Overlay headline:** The Files Left Behind\n\n**Offer facts used:** Companies with 30 or more employees that have closed or are winding down (retiring owners, brokers). 9 countries, English. Data agreements to help train AI. No payment terms stated, so none are claimed.\n\n**Counts:** hook 81 characters (limit 120). Body 433 words, 2381 characters (limits 350 to 500 words, 2400 characters). Caption 2747 characters (limit 3000). Words before micro1: 338 (78%).\n\n```\nWhen a company winds down, years of work usually get boxed, shredded, or ignored.\n\nPicture an owner who has decided it is time to close, or to retire. The company has had 30 or more people.\n\nFor years there were payrolls, customers, vendors, and a way of doing things that only that company understood. Now the rooms are quieter. The equipment will be sold or stored, and the sign comes down.\n\nWhat often remains is the paper and the files. Shared drives that nobody has opened in months, and boxes in a back room with names only a few people still recognize.\n\nTo the owner, those files can feel like a leftover problem. One more thing to dispose of at the worst possible time.\n\nBrokers see the same scene. They are there to help with the sale, the wind-down, or the handover. The usual playbook is about the assets people can see: property and equipment.\n\nThe records of how the company actually operated are treated as storage, or as a shredding job, or as something to lock away and forget.\n\nThat habit is understandable. Closing a business is heavy. The last thing a tired owner wants is another project built out of old folders.\n\nSo the default becomes silence. Shred what you must, store what you cannot shred yet, and do not look too hard at what those years of work might still be for.\n\nTreating all of that as trash is a habit, not a law. The documents, workflows, and decisions in those files only exist because people showed up for years.\n\nHere is the reframe. A company that has closed, or is winding down, may still have historical business data that can help train AI systems. That does not mean opening the doors and handing over everything.\n\nIt means considering a formal data agreement, if the owner or broker decides it is appropriate.\n\nI spent more than 10 years at GoDaddy and Media Temple, including as VP of Customer Support. I now run HSKRG and Business Rocket, and I also do AI training work myself, a few hours a day.\n\nmicro1 works with owners and brokers on data agreements for companies with 30 or more employees that have closed or are winding down. The work is in English, across 9 countries.\n\n\u2022 30 or more employees\n\u2022 Closed, or in the process of winding down\n\u2022 English-language records, in 9 countries\n\nThe lesson is that the last chapter of a company still deserves careful choices.\n\nIf you are an owner planning an exit, or a broker sitting with one, what do you usually do with the files that are left when the work finally stops?\n\nMessage me for the details.\n\n#SuccessionPlanning #BusinessExit #ArtificialIntelligence #Leadership #BusinessBrokers\n\nDisclosure: I share this through a referral link and may earn a referral bonus if your company joins. I do not work for micro1 and cannot influence their decisions.\n```\n\n## Post 3: Enterprise Data\n\n**Overlay headline:** The Records You Already Hold\n\n**Offer facts used:** Companies with 30 or more employees in the US and Western markets. Operational data agreements for AI training. No payment terms stated, so none are claimed.\n\n**Counts:** hook 89 characters (limit 120). Body 435 words, 2341 characters (limits 350 to 500 words, 2400 characters). Caption 2704 characters (limit 3000). Words before micro1: 335 (77%).\n\n```\nYears of operational data often sit unused because leaders never give it a real decision.\n\nPicture an operations lead, a data lead, or a partnerships lead at a company with 30 or more people. The business has been running long enough that the work has a memory.\n\nThere are documents, workflows, and records built by the people who have kept the place going. Some of it sits in official systems. A lot of it lives in shared drives, inboxes, and folders that were named in a hurry and never renamed.\n\nMost of that material was created to get a job done, not to sit in a catalog. It is messy and uneven, and it is also a true record of how the company operates.\n\nThe usual treatment is to leave it alone. If the company needs a file, someone goes and finds it. If not, it sits.\n\nLeaders have reasons for that. Operational data can be sensitive, and nobody wants to be the person who shared the wrong thing.\n\nSo the safe habit becomes a kind of freeze. Keep it inside. Do not consider any use beyond the original task, and wait for a future program with a bigger team and a perfect dataset, a program that often never arrives.\n\nThe cost of that habit is not dramatic, which is why it lasts. The files are still there, and the company still runs.\n\nWhat never happens is a real decision. Not a reckless yes, and not a thoughtful no. Just a quiet default that years of work will remain unused, not because someone chose that, but because no one asked the question.\n\nThe reframe is this. You do not have to treat internal data as a junk drawer, or treat every conversation about it as a risk. There is room for a defined data agreement, reviewed by the people responsible for the company.\n\nI spent more than 10 years at GoDaddy and Media Temple, including as VP of Customer Support. I now run HSKRG and Business Rocket, and I also do AI training work myself, a few hours a day.\n\nmicro1 partners with companies of 30 or more employees in the US and Western markets on operational data agreements that help train AI. It is a conversation about data the company already holds.\n\n\u2022 30 or more employees\n\u2022 Companies in the US and Western markets\n\u2022 Operational data agreements for AI training\n\nThe lesson is that unused data is still a decision, even when it does not feel like one.\n\nIf you lead operations, data, or partnerships at a company like this, when was the last time your team made a deliberate choice about the records you already hold?\n\nMessage me for the details.\n\n#DataStrategy #ArtificialIntelligence #Operations #Leadership #Partnerships\n\nDisclosure: I share this through a referral link and may earn a referral bonus if your company joins. I do not work for micro1 and cannot influence their decisions.\n```\n\n## QA Checklist\n\n| Check | Post 1 | Post 2 | Post 3 |\n|---|---|---|---|\n| Hook characters (under 120) | 86 | 81 | 89 |\n| Body words (350 to 500, aim 400) | 455 | 433 | 435 |\n| Body characters (under 2400) | 2395 | 2381 | 2341 |\n| Full caption characters (under 3000) | 2760 | 2747 | 2704 |\n| Words before micro1 (~70%) | 352 (77%) | 338 (78%) | 335 (77%) |\n| micro1 named once in body | Yes | Yes | Yes |\n| Em dash, en dash, or spaced hyphen | None | None | None |\n| Emojis (0 to 2) | 0 | 0 | 0 |\n| Bullet list (at most one, 2 to 4 items) | 1 list, 3 items | 1 list, 3 items | 1 list, 3 items |\n| Hashtags (3 to 5, no geo) | 5 | 5 | 5 |\n| Payment or bonus amounts | Paid per approved hour only, no rate | None claimed | None claimed |\n\nNo post or send was made from this file.\n";

type RobFillMode = RobContentSource | 'mix';
declare const ROB_FILL_MAX_WEEKS = 4;
declare const ROB_FILL_DEFAULT_WEEKS = 2;
declare const ROB_FILL_DEFAULT_UGC_PERCENT = 50;
/** House cadence per connected channel. Each lane fills at most its cap per week. */
declare const ROB_FILL_LANES: readonly {
    network: string;
    format: RobReferralFormat;
    /** ISO weekday, 1 = Monday. */
    weekdays: readonly number[];
    /** HH:MM America/New_York. Every video time is outside 11 PM to 3 AM ET. */
    time: string;
}[];
type RobFillExistingPost = RobCapPost & {
    caption?: string;
    sourceRef?: string;
    contentSource?: string;
    linkUrl?: string;
};
type RobFillSlot = {
    network: string;
    format: RobReferralFormat;
    scheduledAt: string;
    date: string;
};
type RobFillDraft = RobFillSlot & {
    source: RobContentSource;
    topic: string;
    title: string;
    caption: string;
    linkUrl: string;
    asset: string;
    sourceRef: string;
    holdReason: string;
    capWarning: string | null;
};
/**
 * Open slots on the given channels for the next `weeks` New York weeks (this week first).
 * A slot is open when no live post (any source) sits on that channel lane on that ET day, and the
 * week still has cap room after everything already queued there.
 */
declare function planRobFillSlots(opts: {
    networks: readonly string[];
    posts: readonly RobFillExistingPost[];
    weeks?: number;
    now?: Date;
}): RobFillSlot[];
/**
 * Source for each slot in order. Mix spreads UGC evenly at the chosen share (0 to 100 percent):
 * slot i is UGC when that keeps the running UGC count at floor((i + 1) * share), so Referrals lead.
 */
declare function assignFillSources(count: number, mode: RobFillMode, ugcPercent?: number): RobContentSource[];
type Topic = {
    key: string;
    title: string;
    /** Index into the kit's hook patterns. */
    hook: number;
    /** Index into the kit's CTA lines; unset rotates. */
    cta?: number;
    body: string;
    /** Saved link asset, or null for a no-link UGC post. */
    asset: RobReferralAssetId | null;
    hashtags: string;
    /** Company-post pack number to use on LinkedIn when it is not on the Queue yet. */
    companyPost?: number;
};
/** Referral topics: only facts already in the referral assets, the company-post pack and the pool programs. */
declare const ROB_REFERRAL_TOPICS: readonly Topic[];
/** UGC topics: the creator series pillars and portfolio clips. Links only where the kit allows them. */
declare const ROB_UGC_TOPICS: readonly Topic[];
/** Builds one caption from the kit and the topic. The disclosure follows the link rule for the source. */
declare function robFillCaption(opts: {
    source: RobContentSource;
    network: string;
    format: RobReferralFormat;
    topic: Topic;
    kit: RobKit;
    link: string;
    ctaIndex: number;
}): string;
/**
 * Fill: plans open slots, picks the source per slot, and builds held drafts from the matching kit.
 * Every draft passes the source copy rules before it is returned; one that does not is skipped
 * with the reason.
 */
declare function robFill(opts: {
    mode: RobFillMode;
    ugcPercent?: number;
    weeks?: number;
    now?: Date;
    networks: readonly string[];
    posts: readonly RobFillExistingPost[];
    kits: Partial<Record<RobContentSource, RobKit>>;
    companyPosts?: readonly CompanyPost[];
}): {
    drafts: RobFillDraft[];
    skipped: {
        slot: RobFillSlot;
        reason: string;
    }[];
};
/** Tries per slot for Fill media before the slot is flagged (PLAT-616 / PLAT-631). */
declare const ROB_FILL_MEDIA_TRIES = 3;
/** Media a maker attached to one Fill draft. `voiceId` is the narration voice of a video. */
type RobFillMedia = {
    mediaUrls: string[];
    coverUrl?: string;
    voiceId?: string;
};
/**
 * Makes the media for one Fill draft (image, or video narrated in Rob's voice). `attempt` is 1 to
 * ROB_FILL_MEDIA_TRIES and `lastProblem` is what the previous try got wrong, so each try can differ.
 */
type RobFillMediaMaker = (draft: RobFillDraft, attempt: number, lastProblem: string) => Promise<RobFillMedia>;
/** What a Fill draft is still missing, or null when its media is complete. */
declare function robFillMediaProblem(draft: Pick<RobFillDraft, 'network' | 'format'>, media: RobFillMedia | null): string | null;
/**
 * PLAT-631: Fill never leaves a draft without its media. Each draft gets up to
 * ROB_FILL_MEDIA_TRIES tries from the media maker; a draft that is still missing its image, video
 * or Rob's voice after them is not written but flagged with the remaining failure and what each
 * try got. With no maker (RCG cannot make media yet) every slot is flagged at once, by name.
 */
declare function completeRobFillMedia(drafts: readonly RobFillDraft[], maker: RobFillMediaMaker | null, opts?: {
    tries?: number;
}): Promise<{
    ready: (RobFillDraft & {
        media: RobFillMedia;
    })[];
    flagged: {
        slot: RobFillSlot;
        reason: string;
    }[];
}>;
/**
 * Slot panel rows for the RCG Queue (PLAT-631), in the shared desk's shape: per channel and lane,
 * the cadence cells in the Fill window, how many are filled (a post that day, or the week's cap is
 * used), and how many Fill would still plan.
 */
declare function robFillWindowRows(opts: {
    networks: readonly string[];
    posts: readonly RobFillExistingPost[];
    weeks?: number;
    now?: Date;
}): {
    windowWeeks: number;
    rows: {
        channel: string;
        kind: 'feed' | 'short' | 'video';
        required: number;
        filled: number;
        open: number;
    }[];
};

/**
 * Rob Referrals native publish after approve (LinkedIn personal profile, YouTube).
 * TikTok is not handled here: it goes through the RCG Buffer handoff (PLAT-612).
 * Dependencies are injected so the gate order is testable without a database or network.
 */

/** Facebook and Instagram publish through the Rob Referrals Page connection (PLAT-465). */
declare const ROB_NATIVE_NETWORKS: readonly ["linkedin", "youtube", "facebook", "instagram"];
type RobNativeNetwork = (typeof ROB_NATIVE_NETWORKS)[number];
declare function isRobNativeNetwork(network: string): network is RobNativeNetwork;
type RobNativeDeps = {
    /** Fresh credentials (refreshed if needed), or null when the account is not connected. */
    loadCreds: (network: RobNativeNetwork) => Promise<SocialCredentials | null>;
    /** Atomically move an approved scheduled row to publishing. False when another run owns it. */
    claim: (id: string) => Promise<boolean>;
    publish: (post: SocialPost, creds: SocialCredentials) => Promise<{
        externalId: string;
        url?: string;
    }>;
    /** PLAT-502: the permalink is stored when the platform returned one. */
    markPublished: (id: string, externalId: string, url?: string) => Promise<void>;
    markFailed: (id: string, message: string) => Promise<void>;
    /**
     * PLAT-563: the pre-publish check flagged the post. Hold it (back to held, approval cleared) with
     * the reason and notify Staff. Nothing is sent. Optional: without it the post only waits.
     */
    hold?: (row: RobSocialPostRow, reason: string) => Promise<void>;
    /**
     * PLAT-533: called once per send after the row is marked (structured log line, account
     * last_error / last_ok_at, first-failure alert). Optional; a throw here never changes the result.
     */
    onOutcome?: (outcome: RobNativeOutcome) => Promise<void> | void;
};
type RobNativeOutcome = {
    ok: true;
    row: RobSocialPostRow;
    creds: SocialCredentials;
    externalId: string;
} | {
    ok: false;
    row: RobSocialPostRow;
    creds: SocialCredentials;
    error: unknown;
    message: string;
};
type RobNativePublishResult = {
    handled: false;
} | {
    handled: true;
    published: true;
    externalId: string;
} | {
    handled: true;
    published: false;
    reason: string;
};
declare function robNativePost(row: RobSocialPostRow): SocialPost;
/** Runs only for an approved (scheduled, approvedBy set) LinkedIn or YouTube row with clean copy. */
declare function publishApprovedRobPost(row: RobSocialPostRow, deps: RobNativeDeps): Promise<RobNativePublishResult>;

export { BLOCKED_COUNTRIES, BLOCKED_DIRECTORIES, COMPANY_POSTS_MARKDOWN, COMPANY_SOURCES, CONTACT_UA, type ClusterQuery, type ColdEmailInput, type CompanyCandidate, type CompanyCtx, type CompanyPost, type CompanyProgram, type CompanyReport, type CompanySource, DiscoveryRow, EDGAR_QUERIES, ExpertBand, ExpertBucket, ExpertCandidate, ExpertSource, type FetchJson, HEADCOUNT_FLOOR, type Importer, type ImporterCtx, MAX_VERIFY_ROWS, OPENALEX_QUERIES, ORCID_QUERIES, PHYSICAL_WORK_NAICS_PREFIXES, PoolProspect, ROB_BUFFER_OWNER, ROB_DESK_RETURN, ROB_FILL_DEFAULT_UGC_PERCENT, ROB_FILL_DEFAULT_WEEKS, ROB_FILL_LANES, ROB_FILL_MAX_WEEKS, ROB_FILL_MEDIA_TRIES, ROB_MEDIA_MAX_COVER_BYTES, ROB_MEDIA_MAX_IMAGE_BYTES, ROB_MEDIA_MAX_VIDEO_BYTES, ROB_MEDIA_PART_BYTES, ROB_MEDIA_PATH, ROB_META_ACCOUNT, ROB_NATIVE_NETWORKS, ROB_OVERRIDE_NOTE_MIN, ROB_REFERRALS_APPROVER, ROB_REFERRALS_DISCLOSURE, ROB_REFERRALS_KIT_MARKDOWN, ROB_REFERRALS_LABEL, ROB_REFERRALS_MAILBOX, ROB_REFERRALS_OWNER, ROB_REFERRALS_UGC_DISCLOSURE, ROB_REFERRALS_UGC_DISCLOSURE_SHORT, ROB_REFERRALS_VOICE_ID, ROB_REFERRALS_VOICE_NAME, ROB_REFERRALS_WARMUP_DAILY_CAP, ROB_REFERRALS_WARMUP_DAYS, ROB_REFERRALS_WORKSPACE, ROB_REFERRALS_WRITER_RULES, ROB_REFERRAL_ACCOUNT_ORDER, ROB_REFERRAL_ASSETS, ROB_REFERRAL_CHANNELS, ROB_REFERRAL_CONNECT, ROB_REFERRAL_FORMATS, ROB_REFERRAL_TOPICS, ROB_SHORT_MAX_SECONDS, ROB_STATE_SECRET_ENV_NAMES, ROB_UGC_KIT_MARKDOWN, ROB_UGC_TOPICS, ReferralProgram, type RobCapPost, type RobCapState, type RobConnectState, RobContentSource, type RobDeskPost, type RobEnvState, type RobFillDraft, type RobFillExistingPost, type RobFillMedia, type RobFillMediaMaker, type RobFillMode, type RobFillSlot, type RobImageCredit, type RobImageSpec, RobKit, type RobMediaInfo, type RobMediaLabel, type RobNativeChannel, type RobNativeDeps, type RobNativeNetwork, type RobNativeOutcome, type RobNativePublishResult, type RobPublishNowCheck, type RobQueueState, type RobReferralAccountRow, type RobReferralAssetId, type RobReferralChannel, type RobReferralFormat, type RobReferralYouTubeChoice, type RobScheduleCheck, type RobSocialFormat, type RobSocialNetwork, type RobSocialPostRow, type RobSocialPostStatus, type RobStateCheck, type RunOpts, SAM_KEY_ENVS, SAM_QUERIES, SPECIALIST_IMPORTERS, SourceReport, type SourcingResult, SpecialistCluster, UNCOVERED_SOURCES, UNSPLASH_UTM_SOURCE, type UnsplashResult, type Verdict, WESTERN_COUNTRIES, admitCompany, angleFor, assignFillSources, checkRobConnectState, checkRobSchedule, coldEmailDecision, companyPostProblems, companyPostSchedule, completeRobFillMedia, countsAsPublished, courtListenerRecap, describeRobMedia, edgarCounsel, edgarDeregistrations, errorCode, etParts, etToIso, etWeekRange, formatRobReferralsSection, inspectRobMedia, isRobNativeNetwork, isRobReferralChannel, isRobUgcAsset, isTitleCase, mapUnsplashResults, mp4Info, openCorporates, openalex, orcid, parseCompanyPosts, parseRobMediaName, partnerDisclosed, pickedPhoto, planRobFillSlots, publicDirectories, publishApprovedRobPost, readImageCredit, referralCopyProblems, referralCopyRules, referralDisclosed, referralDraftCaption, referralLink, referralVideoQuietHours, robAppCredentials, robAttachedMediaProblem, robCallbackUri, robCapState, robCapWarning, robConformTarget, robConnectConfigProblem, robConnectEnvReport, robConnectHostAllowed, robCoverProblem, robDeskUrl, robEnvState, robFill, robFillBlockedInput, robFillCaption, robFillDeskInputs, robFillMediaProblem, robFillObjectId, robFillWindowRows, robFormatProblem, robFormatsFor, robImageSpec, robLateBy, robLinkedInScopes, robMediaLabel, robMediaName, robMediaNameFromUrl, robMediaProblem, robNativePost, robPoolContactsDeskInput, robPublishNowCheck, robQueueState, robReferralAccountRows, robReferralSendsAuthorized, robReferralsCancelInput, robReferralsDeskInput, robReferralsWarmupDay, robRepublishWhy, robSendCapReason, robStateSecret, robYouTubeScopes, runCompanyImporters, runExpertImporters, samApiKey, samFederal, samGov, signRobConnectState, sourcingResultLine, str, subjectIsAllowed, toDiscoveryRows, toPoolInput, ugcDisclosed, unsplashUtm, verifyProgramFor, weeklyCapBlock, withPhotoCredit, withReferralDisclosure };
