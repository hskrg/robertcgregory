import { o as SocialPreflightPost, aJ as PreflightCauseAttemptInput, b3 as PreflightKind, aQ as PreflightChecklistRow, n as PreflightRecord, bb as PreflightRequirement, bK as SocialPreflightBrand, bM as SocialPreflightSibling, bN as SocialPreflightStage, bL as SocialPreflightFacts, aH as PreflightCatalogEntry } from './checks-BGJ5mekC.cjs';
import { g as ChannelSpec, S as SocialGeneratorHooks, h as ChannelSpecBrand } from './image-pool-DlH2MFsR.cjs';
export { c as AssetOriginCounts, a4 as LANE_REUSE_RULES, ag as MonthFillPost, ai as MonthFillRow, aW as assetOriginCounts, c7 as monthPlanRows, cf as planAssetOriginCounts, cM as resolveChannelSpec, cT as socialAssetKey, d3 as summarizeMonthFill } from './image-pool-DlH2MFsR.cjs';
export { o as CadenceDayPlanRow, C as CadencePostLike, R as RequiredCadenceSlot, H as SOCIAL_CADENCE_TIME_ZONE, T as cadenceDayPlan, Y as channelCadencePlan, ak as dayKeyInTimeZone, a5 as planFillFromOpenSlots, al as zonedWallTime } from './cadence-plan-acX3JFKH.cjs';
import './compositor-s6K3Jcsn.cjs';

/**
 * PLAT-862: the social preflight checklist the desks show on every post (Queue, Write, Calendar
 * detail; image and video posts) and the "what this will need" view before generating.
 *
 * Built only from what the generator and preflight already use: the social check registry
 * (socialPreflightRegistry, so a new check such as the PLAT-860 pacing checks shows up here the day
 * it is registered), the post's stored preflight record, and the channel spec (resolveChannelSpec,
 * the same spec channelSpecPrompt hands the writer). Browser-safe: the @hskrg/social/checklist entry.
 */

/** Every social check as plain data (title, group, how to pass, manual fix, ladder labels). */
declare function socialPreflightCatalog(): PreflightCatalogEntry[];
/**
 * Checks whose rule comes from the brand (an omitted brand rule turns them off). On a desk that has
 * not passed its brand rules, a live pass on these means nothing, so they stay "not checked yet"
 * until the server's preflight (which has the brand rules) runs them.
 */
declare const SOCIAL_BRAND_RULE_CHECKS: readonly string[];
/**
 * Desks show same-origin media paths (Business Rocket: /api/social/media/...). The browser's origin
 * makes them the public https URL the server publishes, so the live URL checks read them right.
 */
declare function withAbsoluteMedia(post: SocialPreflightPost, origin?: string | null): SocialPreflightPost;
type SocialPostChecklist = {
    kind: PreflightKind;
    channel: string;
    rows: PreflightChecklistRow[];
    record: PreflightRecord | null;
    /** The record was made for different content (or a different check set). */
    recordStale: boolean;
    /** One plain line for under the summary, or ''. */
    note: string;
    /** PLAT-860/861: the asset is new (unique) or reused (recycled). Null when the post does not say. */
    assetOrigin: 'unique' | 'recycled' | null;
};
/** The post's asset origin from ai_meta (assetOrigin / recycledFrom), or null when it does not say. */
declare function socialAssetOrigin(post: Pick<SocialPreflightPost, 'aiMeta'>): 'unique' | 'recycled' | null;
/**
 * The checklist for one post. State: the stored record when it was made for this exact content, else
 * a live run in the browser (stage approve: what Approve will run), else not checked yet.
 */
declare function socialPostChecklist(input: {
    post: SocialPreflightPost;
    /** The brand's preflight rules when the desk has them. Without them brand-rule checks stay pending. */
    brand?: SocialPreflightBrand | null;
    siblings?: readonly SocialPreflightSibling[];
    /** Run the checks live here (default true for drafts, failed and scheduled posts). */
    live?: boolean;
    stage?: SocialPreflightStage;
    /**
     * The server says the stored record was made for other content. Desks map posts differently from
     * the server (same-origin media paths, combined channels), so a fingerprint made here does not
     * match theirs: by default the record is trusted (Approve's gate checks it again on the server).
     */
    stale?: boolean;
    /** PLAT-862 phase 9: the brand's own checks as plain data (RCG first person, AF viral flag...). */
    extraCatalog?: readonly PreflightCatalogEntry[];
    /** Compare fingerprints here (only when the desk post is exactly the server's post). */
    checkFingerprint?: boolean;
    /** The page origin, for same-origin media paths. */
    origin?: string | null;
}): Promise<SocialPostChecklist>;
/**
 * The channel spec as grouped plain-words requirements: the same values channelSpecPrompt gives the
 * writer and checkAgainstChannelSpec self-checks against, laid out for people.
 */
declare function channelSpecRequirements(spec: ChannelSpec): PreflightRequirement[];
/** The checks that will run on a post for this channel and format (all "not checked yet"). */
declare function socialChecksFor(channel: string, format: string, brand?: SocialPreflightBrand | null): PreflightChecklistRow[];
/**
 * "What this will need" before generating: the channel spec as requirements (from the brand's spec
 * when the desk has it, else the channel defaults) plus the checks that will run.
 */
declare function socialWriteRequirements(input: {
    channel: string;
    format?: string;
    brand?: ChannelSpecBrand | null;
    workspaceName?: string;
}): {
    channel: string;
    spec: ChannelSpec;
    requirements: PreflightRequirement[];
    checks: PreflightChecklistRow[];
    brandRules: boolean;
};
type SocialFixGapsResult = {
    /** The post with the fixes applied. NOT saved: the desk puts it in the form for the user to approve. */
    post: SocialPreflightPost;
    /** Plain lines of what changed ("repeated hashtags removed (one block kept)"). */
    applied: string[];
    /** Checks that were failing and pass now. */
    fixed: string[];
    /** Checks still failing, with why and how to pass. */
    remaining: Array<{
        id: string;
        title: string;
        reason: string;
        howToPass: string;
    }>;
    /** Changed fields only (caption, title, linkUrl, imageUrls, videoUrl, scheduledAt, format, aiMeta). */
    changes: Partial<SocialPreflightPost>;
    /**
     * PLAT-876: per check per round, the step tried and whether the check passed after it. A server
     * that stores the post appends them to its record (appendPreflightCauseAttempts).
     */
    causeAttempts: PreflightCauseAttemptInput[];
};
/**
 * PLAT-862 "Fix the gaps for me" (the blog's Fix gaps, for social): only the FAILING checks, each
 * walked down its own registered ladder (step 1, then 2, then 3; a step needing a generator the desk
 * did not give is skipped), re-checking after every round. Deterministic code repairs (hashtags,
 * emoji, trims, banned-word sentences, title cut, UTM, re-slot) run everywhere, even in the browser;
 * a server passes `hooks` for the writer rewrite, an image swap through the image-source mix and a
 * video re-render. Never saves or publishes: the caller shows the result for the user to approve.
 *
 * PLAT-876 S3: any desk (shared desk store, Business Rocket, RCG) passes its FULL hook set here:
 * rewriteText (the writer) and renderVideo (the render worker) as well as the image hooks; see
 * SocialGeneratorHooks for the contract. A video fail re-renders on the recorded voice (no new voice);
 * a script rewrite (one voice call) runs only on a ladder's 'script outside its word band' step and at
 * most ONCE per run, like preflightSocialPost. At most 3 rounds.
 */
declare function socialFixGaps(input: {
    post: SocialPreflightPost;
    brand?: SocialPreflightBrand | null;
    siblings?: readonly SocialPreflightSibling[];
    hooks?: SocialGeneratorHooks;
    /** Limit to these check ids (the red rows the desk showed). Default every failing check. */
    only?: readonly string[];
    stage?: SocialPreflightStage;
    /** The page origin, for same-origin media paths (browser). */
    origin?: string | null;
    /** PLAT-876 S3: measured facts for the post as it is now (else the render stamp is read). */
    facts?: SocialPreflightFacts;
}): Promise<SocialFixGapsResult>;

export { ChannelSpec, ChannelSpecBrand, SOCIAL_BRAND_RULE_CHECKS, type SocialFixGapsResult, type SocialPostChecklist, channelSpecRequirements, socialAssetOrigin, socialChecksFor, socialFixGaps, socialPostChecklist, socialPreflightCatalog, socialWriteRequirements, withAbsoluteMedia };
