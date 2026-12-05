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
declare function orgRunsOutbound(orgId: MarketingOrgId): boolean;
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

export { type FleetScorecard, MARKETING_CHANNELS, MARKETING_ORG_IDS, MARKETING_ORG_LABELS, type MarketingActual, type MarketingChannel, type MarketingGoal, type MarketingKpiId, type MarketingOrgId, type OrgScorecard, SCORE_PERIODS, SOCIAL_VELOCITY_PLATFORMS, type ScorePeriod, type ScoreStatus, type ScorecardCell, type SocialPlatformPace, type SocialVelocityPlatform, buildFleetScorecard, buildOrgScorecard, defaultGoalsForOrg, mergeGoals, orgRunsAds, orgRunsOutbound, orgRunsSocial, scoreKpi, socialPlatformPace, velocityHealthPct, weeklySocialDeficit };
