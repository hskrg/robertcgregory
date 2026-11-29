import * as _hskrg_social from '@hskrg/social';
import { UnsplashOrientation, UnsplashResult as UnsplashResult$1, DeskLogInput, DeskStep } from '@hskrg/social';
export { UNSPLASH_NOT_CONFIGURED, UnsplashOrientation, unsplashCropUrl, unsplashErrorMessage, unsplashPhotoUrl, unsplashSearchUrl } from '@hskrg/social';
import { P as PoolProspect, D as DiscoveryRow, R as ReferralProgram, S as SpecialistCluster, E as ExpertSource, a as ExpertCandidate, b as ExpertBand, c as ExpertBucket, d as SourceReport } from './pool-contacts-Cneu4QIU.cjs';
export { C as COMPANY_PROGRAMS, e as COMPANY_STATUSES, f as CONTACT_CSV_HEADER, g as Candidate, h as ContactEntry, i as ContactLineError, j as ContactWrite, k as DecisionMaker, l as DiscoveryDeps, m as DiscoveryResult, n as EMAIL_STATUSES, o as EMAIL_VERIFICATION, p as EXPERT_PROGRAM, q as EmailCheckInput, r as EmailStatus, s as EmailVerification, t as ExpertTier, M as MAX_CONTACT_ROWS, u as PAYOUT_TIERS, v as PAYOUT_TIER_LABEL, w as POOL_CSV_COLUMNS, x as POOL_TYPES, y as POOL_WORKSPACE, z as PROSPECT_STATUSES, A as PayoutTier, B as PersistOutcome, F as PoolFilters, G as PoolType, H as ProspectStatus, Q as Query, I as ROB_VERIFY_POLICY, J as SPECIALIST_CLUSTERS, V as VOLUME_CLUSTERS, K as VerifierResult, L as VerifyPolicy, N as VolumeCluster, O as admitExperts, T as angleIsSafe, U as classifyContact, W as classifyEmail, X as clusterBucket, Y as clusterTier, Z as clustersForBand, _ as csvCell, $ as dedupeKey, a0 as discoverAndVerify, a1 as emailFormatOk, a2 as filterProspects, a3 as isPublicSourceUrl, a4 as isReady, a5 as isSuppressed, a6 as mapDecisionMaker, a7 as mergeSourceTags, a8 as missingEnvReason, a9 as normalizeEmail, aa as parseContactsCsv, ab as parseCsv, ac as payoutLeaks, ad as persistVerifyResults, ae as planSources, af as poolCounts, ag as poolCsvFiles, ah as prospectCsvRow, ai as prospectStatusFor, aj as rankExperts, ak as readEnvAny, al as resolveSourceTag, am as statusCounts, an as toCsv, ao as validateContact, ap as writeContact } from './pool-contacts-Cneu4QIU.cjs';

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
/** How each Accounts channel connects. TikTok rides the Pavilion Buffer login. */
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

export { BLOCKED_COUNTRIES, BLOCKED_DIRECTORIES, COMPANY_SOURCES, CONTACT_UA, type ClusterQuery, type ColdEmailInput, type CompanyCandidate, type CompanyCtx, type CompanyProgram, type CompanyReport, type CompanySource, DiscoveryRow, EDGAR_QUERIES, ExpertBand, ExpertBucket, ExpertCandidate, ExpertSource, type FetchJson, HEADCOUNT_FLOOR, type Importer, type ImporterCtx, MAX_VERIFY_ROWS, OPENALEX_QUERIES, ORCID_QUERIES, PHYSICAL_WORK_NAICS_PREFIXES, PoolProspect, ROB_CONTENT_SOURCES, ROB_DESK_RETURN, ROB_MEDIA_MAX_COVER_BYTES, ROB_MEDIA_MAX_IMAGE_BYTES, ROB_MEDIA_MAX_VIDEO_BYTES, ROB_MEDIA_PART_BYTES, ROB_MEDIA_PATH, ROB_META_ACCOUNT, ROB_OVERRIDE_NOTE_MIN, ROB_REFERRALS_APPROVER, ROB_REFERRALS_DISCLOSURE, ROB_REFERRALS_LABEL, ROB_REFERRALS_MAILBOX, ROB_REFERRALS_OWNER, ROB_REFERRALS_UGC_DISCLOSURE, ROB_REFERRALS_UGC_DISCLOSURE_SHORT, ROB_REFERRALS_VOICE_ID, ROB_REFERRALS_VOICE_NAME, ROB_REFERRALS_WARMUP_DAILY_CAP, ROB_REFERRALS_WARMUP_DAYS, ROB_REFERRALS_WORKSPACE, ROB_REFERRALS_WRITER_RULES, ROB_REFERRAL_ACCOUNT_ORDER, ROB_REFERRAL_ASSETS, ROB_REFERRAL_CHANNELS, ROB_REFERRAL_CONNECT, ROB_SHORT_MAX_SECONDS, ROB_SOURCE_LABEL, ROB_STATE_SECRET_ENV_NAMES, ReferralProgram, type RobCapPost, type RobCapState, type RobConnectState, type RobContentSource, type RobDeskPost, type RobEnvState, type RobImageCredit, type RobImageSpec, type RobMediaInfo, type RobMediaLabel, type RobNativeChannel, type RobPublishNowCheck, type RobQueueState, type RobReferralAccountRow, type RobReferralAssetId, type RobReferralChannel, type RobReferralFormat, type RobReferralYouTubeChoice, type RobScheduleCheck, type RobSourceFilter, type RobStateCheck, type RunOpts, SAM_KEY_ENVS, SAM_QUERIES, SPECIALIST_IMPORTERS, SourceReport, type SourcingResult, SpecialistCluster, UNCOVERED_SOURCES, UNSPLASH_UTM_SOURCE, type UnsplashResult, type Verdict, WESTERN_COUNTRIES, admitCompany, angleFor, checkRobConnectState, checkRobSchedule, coldEmailDecision, countsAsPublished, courtListenerRecap, describeRobMedia, edgarCounsel, edgarDeregistrations, errorCode, etParts, etToIso, etWeekRange, filterBySource, formatRobReferralsSection, inspectRobMedia, isRobReferralChannel, isRobUgcAsset, isRobUgcInviteUrl, isTitleCase, mapUnsplashResults, mp4Info, openCorporates, openalex, orcid, parseRobMediaName, partnerDisclosed, pickedPhoto, publicDirectories, readContentSource, readImageCredit, referralCopyProblems, referralCopyRules, referralDisclosed, referralDraftCaption, referralLink, referralVideoQuietHours, robAppCredentials, robAttachedMediaProblem, robCallbackUri, robCapState, robCapWarning, robConformTarget, robConnectConfigProblem, robConnectEnvReport, robConnectHostAllowed, robCoverProblem, robDeskUrl, robEnvState, robFillBlockedInput, robFillDeskInputs, robFillObjectId, robImageSpec, robLateBy, robLinkedInScopes, robMediaLabel, robMediaName, robMediaNameFromUrl, robMediaProblem, robPoolContactsDeskInput, robPostSource, robPublishNowCheck, robQueueState, robReferralAccountRows, robReferralSendsAuthorized, robReferralsCancelInput, robReferralsDeskInput, robReferralsWarmupDay, robRepublishWhy, robSendCapReason, robSourceCopyProblems, robStateSecret, robYouTubeScopes, runCompanyImporters, runExpertImporters, samApiKey, samFederal, samGov, signRobConnectState, sourcingResultLine, str, subjectIsAllowed, toDiscoveryRows, toPoolInput, ugcAssetForUrl, ugcDisclosed, unsplashUtm, verifyProgramFor, weeklyCapBlock, withPhotoCredit, withReferralDisclosure };
