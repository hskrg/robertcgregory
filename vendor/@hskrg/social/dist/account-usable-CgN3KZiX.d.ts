/** The four PLAT-529 columns on every social account table, in camelCase. */
type SocialAccountHealthColumns = {
    /** Last failure text (redacted, no tokens). */
    lastError: string | null;
    /** ISO time of the last failure. */
    lastErrorAt: string | null;
    /** ISO time of the last passing probe, refresh, connect or publish. */
    lastOkAt: string | null;
    /** HTTP status of the last failure, when there was one. */
    lastErrorHttp: number | null;
};
/**
 * Migration template for the four columns plus the alert dedupe table. Brands copy the output
 * into a migration file and Rob applies it. Idempotent. Never run from an agent session.
 * `table` is the brand's account table (social_integrations, pavilion_social_accounts,
 * af_social_accounts, staff_social_accounts, ...).
 */
declare function socialAccountHealthMigrationSql(table: string, opts?: {
    alertsTable?: string;
}): string;
/** `expiring` (PLAT-527): a reconnect reminder record, never a failure. */
/** PLAT-592: `paused` = a paused post has passed its day and is not publishing (never silent). */
type SocialFailureClass = 'auth' | 'transient' | 'publish' | 'wrong_page' | 'not_pinned' | 'expiring' | 'paused';
/** `skipped`: out of scope for this workspace (Rob Referrals LinkedIn is Rob's personal profile, not an org). */
type SocialAllowlistState = 'ok' | 'mismatch' | 'not_set' | 'not_connected' | 'skipped';
/** One brand + network connection, as a brand reports it (Fleet slice `socialConnections`). */
type SocialConnectionStatus = {
    /** Brand label, e.g. "Business Rocket". */
    brand: string;
    /** Brand/org id, e.g. businessrocket, fcw. */
    brandId?: string;
    network: string;
    workspaceId?: string;
    accountLabel?: string;
    /** Meta Page id or LinkedIn org urn the row publishes to. */
    accountRef?: string;
    connected: boolean;
    status?: string | null;
    health?: string | null;
    /** Open failure class, when one is open. */
    failingClass?: SocialFailureClass | null;
    /** first_failed_at of the open alert. */
    failingSince?: string | null;
    lastError?: string | null;
    lastErrorAt?: string | null;
    lastOkAt?: string | null;
    lastErrorHttp?: number | null;
    allowlist?: {
        state: SocialAllowlistState;
        expected?: string[];
        actual?: string;
        aliasOf?: string;
    } | null;
    /** PLAT-527 / PLAT-546 #4: open reconnect reminder deadline (ISO), LinkedIn / TikTok / Meta. */
    reconnectBy?: string | null;
    /** One-click Reconnect link for the reminder. */
    reconnectUrl?: string | null;
};
/** True when this connection should alert / show as failing. Degraded (transient) is not failing. */
declare function socialConnectionFailing(c: SocialConnectionStatus): boolean;
/** Tolerant parse of a slice's `socialConnections` array. Drops anything malformed. */
declare function parseSocialConnections(raw: unknown): SocialConnectionStatus[];
/** Dedupe key: brand:network:class, normalized (lowercase, no spaces). */
declare function socialAlertKey(brand: string, network: string, cls: SocialFailureClass): string;
type SocialAlertRecord = {
    key: string;
    brand: string;
    network: string;
    class: SocialFailureClass;
    workspaceId?: string;
    accountLabel?: string;
    firstFailedAt: string;
    lastFailedAt: string;
    lastError: string;
    failures: number;
};
/** Where a brand keeps open alerts (a table from socialAccountHealthMigrationSql, or memory in tests). */
type SocialAlertStore = {
    get: (key: string) => Promise<SocialAlertRecord | null>;
    put: (rec: SocialAlertRecord) => Promise<void>;
    remove: (key: string) => Promise<void>;
    list?: () => Promise<SocialAlertRecord[]>;
};
declare function memorySocialAlertStore(seed?: SocialAlertRecord[]): SocialAlertStore & {
    rows: Map<string, SocialAlertRecord>;
};
type SqlQuery = (text: string, params?: unknown[]) => Promise<{
    rows: Array<Record<string, unknown>>;
}>;
/** SocialAlertStore on the brand's own Postgres (table from socialAccountHealthMigrationSql). */
declare function sqlSocialAlertStore(query: SqlQuery, table?: string): SocialAlertStore;
type SocialAlertSend = (alert: {
    key: string;
    title: string;
    body: string;
    record: SocialAlertRecord;
}) => void | Promise<void>;
declare function socialNetworkLabel(network: string): string;
/**
 * Record a failure. The first failure for brand:network:class sends one alert; repeats only
 * bump the stored record (no re-alert) until resolveSocialAlert clears it. Returns whether an
 * alert was sent. Transient failures are stored but never alert (they retry next run).
 */
declare function raiseSocialAlert(input: {
    store: SocialAlertStore;
    send: SocialAlertSend;
    brand: string;
    network: string;
    class: SocialFailureClass;
    message: string;
    workspaceId?: string;
    accountLabel?: string;
    now?: number;
}): Promise<{
    alerted: boolean;
    record: SocialAlertRecord;
}>;
/** Clear open alerts for brand:network (all classes, or one) after a passing check. Returns cleared keys. */
declare function resolveSocialAlert(input: {
    store: SocialAlertStore;
    brand: string;
    network: string;
    classes?: SocialFailureClass[];
}): Promise<string[]>;
/** Structural copy of @hskrg/staff-app StaffNotification (no package dependency). */
type SocialStaffNotification = {
    id: string;
    source: 'social' | 'fleet';
    brand: string;
    severity: 'warning' | 'error';
    title: string;
    href: string;
    firstSeen: string | null;
    resolved: false;
};
/**
 * One Staff notification per failing connection. The id is stable (socialconn:<key>), and the
 * title holds no timestamps, so a PLAT-492 mute sticks until the error class changes. Feed the
 * SAME list to the banner, /staff/notifications and the mute API.
 */
declare function socialConnectionNotifications(opts: {
    href: string;
    connections: readonly SocialConnectionStatus[];
}): SocialStaffNotification[];
/**
 * PLAT-527 / PLAT-546 #4: a Staff notification for a connection with an open reconnect reminder
 * (`reconnectBy` set by the brand from its reminder records). The id carries the day bucket
 * (socialconn:<brand>:<network>:expiring:<n>d), so a Mute on the 14-day one does not hide the
 * 7-day one. The link is the one-click Reconnect URL. Null when nothing is due.
 */
declare function reconnectDueNotification(c: SocialConnectionStatus, href: string, now?: number): SocialStaffNotification | null;
/** Desk banner text for failing connections, e.g. "LinkedIn needs reconnect. Last error Nov 28 3:16 PM ET: ...". */
declare function socialConnectionsBannerText(connections: readonly SocialConnectionStatus[]): string | null;
/** "Last error <time ET>: <text>" for Staff Accounts. Null when there is no stored error. */
declare function lastErrorLine(c: Pick<SocialAccountHealthColumns, 'lastError' | 'lastErrorAt'> & {
    lastErrorHttp?: number | null;
}): string | null;
/** "Last OK <time ET>" for Staff Accounts, or "Last OK: never verified". */
declare function lastOkLine(c: Pick<SocialAccountHealthColumns, 'lastOkAt'>): string;
/**
 * Fleet setup rows (needsSetup on the social / blog blocks) as Staff notifications. Moved here
 * from Business Rocket so the banner, the page and the mute API share one id scheme
 * (fleet:<orgId>:<platform>:<permission>).
 */
declare function fleetSetupNotifications(orgs: readonly {
    orgId: string;
    label: string;
    social?: {
        needsSetup?: readonly {
            platform: string;
            permission: string;
            how: string;
        }[];
    } | null;
    blog?: {
        needsSetup?: readonly {
            platform: string;
            permission: string;
            how: string;
        }[];
    } | null;
}[], href?: string): SocialStaffNotification[];
/**
 * A cache that never throws away a slow load. The banner waits at most `timeoutMs`; if the
 * load is slower, the banner uses the last good value, and the load keeps going and fills the
 * cache for the next request. (BR's old banner cache dropped the slow result, so the banner and
 * the mute API never saw Fleet rows that /staff/notifications listed.)
 */
declare function createTimedCache<T>(opts: {
    load: () => Promise<T>;
    ttlMs: number;
    timeoutMs: number;
}): {
    /** Fresh value, or the last good value when the load is slower than timeoutMs. */
    get(now?: number): Promise<T | undefined>;
    /** Wait for the full load (no timeout). For the notifications page and the mute API. */
    full(now?: number): Promise<T | undefined>;
    /** Seed from a full build (the notifications page) so the banner matches it. */
    set(v: T, now?: number): void;
};
/**
 * Find the alert a mute request names. Looks in the fast list first (what the banner used),
 * then in the full list (what /staff/notifications shows), so Mute works on every listed row.
 */
declare function findNotificationForMute<N extends {
    id: string;
}>(opts: {
    id: string;
    fast: () => Promise<readonly N[]>;
    full: () => Promise<readonly N[]>;
}): Promise<N | null>;
/** "Nov 28 3:16 PM ET". */
declare function formatEt(iso: string | null | undefined): string;
/** PLAT-606: true when a later OK (probe, refresh or publish) supersedes the last error. */
declare function socialErrorSuperseded(c: Pick<SocialConnectionStatus, 'lastErrorAt' | 'lastOkAt'>): boolean;
/**
 * PLAT-606: "failing since <first failure>". The open alert's first_failed_at is the first failure;
 * with no alert the last error time is the best known, and it is labelled as such. A row failing
 * on the allowlist alone (wrong Page, no error and no alert yet) never says "since never".
 */
declare function failingSinceText(c: Pick<SocialConnectionStatus, 'failingSince' | 'lastErrorAt' | 'allowlist'>): string;
/** "## Social connections" section for the Fleet morning report: one line per brand + network. */
declare function formatSocialConnectionsSection(connections: readonly SocialConnectionStatus[], opts?: {
    missing?: string[];
}): string;
/**
 * The daily digest for Rob: only when something is failing (auth, publish, wrong Page). Null on
 * a clean day, so nothing is sent. Transient-only (degraded) days are not failing.
 */
declare function socialConnectionsDigest(connections: readonly SocialConnectionStatus[]): {
    subject: string;
    text: string;
} | null;
/** Business Rocket Facebook Page (Graph id). */
declare const BUSINESS_ROCKET_FACEBOOK_PAGE_ID = "710540378819368";
/** Flooring Clearance Warehouse Facebook Page (from BR meta-page-guard / FCW kit). */
declare const FCW_FACEBOOK_PAGE_ID = "111096942077668";
/**
 * Rob supplied these ids on 11/28 (PLAT-529). Never change them by calling a live API from an
 * agent; confirm with Rob first.
 */
declare const PAVILION_FACEBOOK_PAGE_ID = "61595750031480";
declare const AURAFLUX_FACEBOOK_PAGE_ID = "61596156366076";
declare const ROB_REFERRALS_FACEBOOK_PAGE_ID = "61596463282936";
/**
 * PLAT-606: New Pages Experience Pages have two ids for the same Page: the profile id Rob copied
 * from the address bar (615..., pinned above) and the classic Page id the Graph API returns for the
 * Page token (14...). Brands store the classic id, so a pin on the profile id alone raised a false
 * WRONG PAGE every day (AuraFlux saw 1458796920643434, Pavilion 1470708326116228, both posting OK).
 * The token-health pass re-checks each pair with the Graph API on every run
 * ({@link verifyMetaPageAlias}); a pair that turns out to be two different Pages is reported as a
 * wrong Page again, never silently accepted.
 */
declare const AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID = "1458796920643434";
declare const PAVILION_FACEBOOK_CLASSIC_PAGE_ID = "1470708326116228";
/** Pinned id -> other ids of the same Page (PLAT-606). Facebook only. */
declare const META_PAGE_ID_ALIASES: Readonly<Record<string, readonly string[]>>;
/**
 * PLAT-606: Rob Referrals YouTube (@robertcgregory). Read from the public channel page
 * (youtube.com/@robertcgregory canonical link /channel/UCDTFPlg5-_DneemxRCDuBmQ, title
 * "RobertCGregory") on 11/30; no credential was used.
 */
declare const ROB_REFERRALS_YOUTUBE_CHANNEL_ID = "UCDTFPlg5-_DneemxRCDuBmQ";
declare const PAVILION_LINKEDIN_ORG_URN = "urn:li:organization:146912470";
declare const AURAFLUX_LINKEDIN_ORG_URN = "urn:li:organization:146922266";
/** Business Rocket LinkedIn org (Rob, 11/28). BR may still pass its PLAT-526 constant as an override. */
declare const BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT = "urn:li:organization:110676170";
/**
 * Workspaces whose LinkedIn is a personal (member) profile, not a company Page, so there is no
 * org allowlist: the check reports `skipped`, never `mismatch` or `not_set`. Rob Referrals
 * posts as Rob's own profile (vanity gregoryrobertc).
 */
declare const PERSONAL_LINKEDIN_WORKSPACES: ReadonlySet<string>;
type SocialAllowlist = Record<string, Partial<Record<'facebook' | 'instagram' | 'linkedin' | 'youtube', string[]>>>;
/** Allowlist by brand workspace id. Empty arrays mean "not set". Brands may pass overrides. */
declare function defaultSocialAllowlist(overrides?: SocialAllowlist): SocialAllowlist;
/**
 * Compare a connected row's Page id / org urn to the allowlist. `not_set` (allowlist empty, for
 * example the BR LinkedIn urn before PLAT-526 pins it) is a warning, never a mismatch.
 */
declare function checkSocialAllowlist(input: {
    workspaceId: string;
    network: string;
    /** Page id or org urn the row publishes to. Empty when not connected. */
    accountRef?: string | null;
    allowlist?: SocialAllowlist;
    /** PLAT-606: pinned Facebook id -> other ids of the same Page. Default {@link META_PAGE_ID_ALIASES}. */
    aliases?: Readonly<Record<string, readonly string[]>>;
}): {
    state: SocialAllowlistState;
    expected: string[];
    actual: string;
    aliasOf?: string;
};
/**
 * PLAT-606: true when `ref` is the pinned Page / org / channel for this workspace, or a known alias
 * of it (New Pages Experience classic id). Use instead of `ref === SOME_PAGE_ID`.
 */
declare function isPinnedSocialRef(workspaceId: string, network: string, ref: string | null | undefined, allowlist?: SocialAllowlist): boolean;
/**
 * PLAT-541: alert label for a wrong-Page row. The brand alone for its own workspace ("Pavilion",
 * "AuraFlux", "Business Rocket"); "<Brand> <workspace>" only for another workspace on that brand's
 * desk (a client or tenant, e.g. "Business Rocket cfjc").
 */
declare function allowlistAlertBrand(brand: string, workspaceId: string | null | undefined): string;
/**
 * Daily allowlist pass over a brand's connected rows. A mismatch raises a `wrong_page` alert
 * (first time only, same dedupe); a match clears it. Run from an existing daily job.
 */
declare function runSocialAllowlistCheck(input: {
    brand: string;
    rows: readonly {
        workspaceId: string;
        network: string;
        accountRef?: string | null;
        accountLabel?: string;
    }[];
    allowlist?: SocialAllowlist;
    store?: SocialAlertStore;
    send?: SocialAlertSend;
    now?: number;
}): Promise<Array<{
    workspaceId: string;
    network: string;
    state: SocialAllowlistState;
    expected: string[];
    actual: string;
    aliasOf?: string;
    alerted: boolean;
}>>;
/**
 * Everything a brand publish queue needs from one failed network publish: whether it is a
 * definitive auth failure (PLAT-529 classifier), whether to retry, the http status and provider
 * code for the log line, and which account rows an auth failure may mark (Instagram never marks
 * the Facebook row).
 */
declare function publishFailureInfo(input: {
    network: string;
    error: unknown;
}): {
    auth: boolean;
    transient: boolean;
    httpStatus: number | null;
    providerCode: string | null;
    message: string;
    markPlatforms: string[];
};

/** One account row as any brand stores it (BR platform/status/health/meta; Pavilion/AF channel). */
type UsableAccountLike = {
    platform?: string | null;
    channel?: string | null;
    network?: string | null;
    status?: string | null;
    health?: string | null;
    connected?: boolean | null;
    workspaceId?: string | null;
    /** Pavilion / AF external id (Page id for Facebook, also for Instagram rows). */
    externalId?: string | null;
    /** Business Rocket external_account_id (Page id, or `pending_page`). */
    externalAccountId?: string | null;
    /** Admin directory rows: the Page id / org urn / channel id already resolved. */
    accountRef?: string | null;
    meta?: Record<string, unknown> | null;
};
type SocialAccountState = 'connected' | 'checking' | 'needs_reconnect' | 'expired' | 'wrong_page' | 'disconnected';
type SocialAccountUsability = {
    /** True when Fill may draft for it, the slot panel counts it and publish may use it. */
    usable: boolean;
    state: SocialAccountState;
    /** The words every surface shows ("Connected", "Needs reconnect", ...). */
    label: string;
    /** Why it is not usable (or the transient check note). Empty when connected. */
    reason: string;
};
type SocialAccountUsableOpts = {
    /** Workspace for the Page pin. Defaults to the row's workspaceId; no pin check without one. */
    workspaceId?: string | null;
    /** Network to judge (a BR `meta` row is judged as facebook, or instagram when asked). */
    network?: string | null;
    allowlist?: SocialAllowlist;
    /** PLAT-606: pinned Facebook id -> other ids of the same Page. Default {@link META_PAGE_ID_ALIASES}. */
    aliases?: Readonly<Record<string, readonly string[]>>;
};
/** The row's own network (`meta` -> facebook). */
declare function socialAccountNetwork(row: UsableAccountLike): string;
/**
 * Networks one row serves. A Business Rocket `meta` row with a linked Instagram business account
 * (meta.igUserId) serves Facebook and Instagram; every other row serves its own channel.
 */
declare function socialAccountChannels(row: UsableAccountLike): string[];
/** Page id (facebook), IG user id (instagram), org urn (linkedin) or the stored external id. */
declare function socialAccountRef(row: UsableAccountLike, network?: string | null): string;
/**
 * Connected and usable:
 * 1. A row marked not connected, disconnected or pending is `disconnected`.
 * 2. Status `error`, or health revoked / error, is `needs_reconnect`; health expired is `expired`.
 * 3. Health `degraded` (a transient failed check) stays usable as `checking`.
 * 4. A Page / org that is not this workspace's pinned one (or a known alias of it) is
 *    `wrong_page`. No pin set, no workspace, or no ref on the row is never a mismatch.
 */
declare function socialAccountUsability(row: UsableAccountLike | null | undefined, opts?: SocialAccountUsableOpts): SocialAccountUsability;
/** Shorthand: {@link socialAccountUsability}(...).usable. */
declare function socialAccountUsable(row: UsableAccountLike | null | undefined, opts?: SocialAccountUsableOpts): boolean;
/**
 * The networks a workspace can use now: every usable row's {@link socialAccountChannels}, each
 * judged for its own network (a `meta` row's Instagram is judged as Instagram).
 */
declare function usableSocialChannels(rows: readonly UsableAccountLike[], opts?: Omit<SocialAccountUsableOpts, 'network'>): string[];

export { socialConnectionNotifications as $, AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID as A, BUSINESS_ROCKET_FACEBOOK_PAGE_ID as B, formatSocialConnectionsSection as C, isPinnedSocialRef as D, lastErrorLine as E, FCW_FACEBOOK_PAGE_ID as F, lastOkLine as G, memorySocialAlertStore as H, parseSocialConnections as I, publishFailureInfo as J, raiseSocialAlert as K, reconnectDueNotification as L, META_PAGE_ID_ALIASES as M, resolveSocialAlert as N, runSocialAllowlistCheck as O, PAVILION_FACEBOOK_CLASSIC_PAGE_ID as P, socialAccountChannels as Q, ROB_REFERRALS_FACEBOOK_PAGE_ID as R, type SocialAccountUsableOpts as S, socialAccountHealthMigrationSql as T, type UsableAccountLike as U, socialAccountNetwork as V, socialAccountRef as W, socialAccountUsability as X, socialAccountUsable as Y, socialAlertKey as Z, socialConnectionFailing as _, type SocialAlertStore as a, socialConnectionsBannerText as a0, socialConnectionsDigest as a1, socialErrorSuperseded as a2, socialNetworkLabel as a3, sqlSocialAlertStore as a4, usableSocialChannels as a5, type SocialAlertSend as b, type SocialAlertRecord as c, type SocialStaffNotification as d, type SocialAllowlist as e, AURAFLUX_FACEBOOK_PAGE_ID as f, AURAFLUX_LINKEDIN_ORG_URN as g, BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT as h, PAVILION_FACEBOOK_PAGE_ID as i, PAVILION_LINKEDIN_ORG_URN as j, PERSONAL_LINKEDIN_WORKSPACES as k, ROB_REFERRALS_YOUTUBE_CHANNEL_ID as l, type SocialAccountHealthColumns as m, type SocialAccountState as n, type SocialAccountUsability as o, type SocialAllowlistState as p, type SocialConnectionStatus as q, type SocialFailureClass as r, allowlistAlertBrand as s, checkSocialAllowlist as t, createTimedCache as u, defaultSocialAllowlist as v, failingSinceText as w, findNotificationForMute as x, fleetSetupNotifications as y, formatEt as z };
