import * as react_jsx_runtime from 'react/jsx-runtime';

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

/**
 * Why an item cannot pass on its own (Rob, 11/30). Every failing check and every ladder step that
 * did not fix it names one of these.
 */
type PreflightBlocker = 'source-material' | 'missing-asset' | 'channel-or-brand-rule' | 'account-or-connection' | 'missing-generator-option' | 'unknown';
/**
 * PLAT-650: a ladder step the engine skipped because the desk has no generator option for it (a
 * desk with no hooks still runs the code-only steps: truncate, convert format, re-slot, strip). A
 * skipped step is not a retry; it is recorded here as a missing generator option.
 */
type PreflightSkippedStep = {
    checkId: string;
    step: 1 | 2 | 3;
    label: string;
    reason: string;
    blocker: PreflightBlocker;
};
/** Rob's three parts, per failing check. */
type PreflightReviewItem = {
    checkId: string;
    version: number;
    title: string;
    /** 1. Why it failed: measured vs limit, in plain words. */
    whyFailed: string;
    measured: string | number | boolean | null;
    limit: string | number | null;
    /** 2. Why it cannot pass automatically: each retry, what it changed, why it still failed. */
    whyNotAutomatic: {
        blocker: PreflightBlocker;
        summary: string;
        retries: Array<{
            n: number;
            changed: string;
            stillFailed: string;
            blocker: PreflightBlocker;
        }>;
        /** PLAT-650: steps skipped for a missing generator option (not counted as retries). */
        skipped?: PreflightSkippedStep[];
    };
    /** 3. What it takes to pass: the exact criteria plus a suggested manual fix. */
    whatItTakes: {
        criteria: string;
        manualFix: string;
    };
};

/** Live publish checks for the Staff blog editor. */

type BlogRuleInput = {
    title: string;
    excerpt: string;
    bodyMarkdown: string;
    seoDescription?: string;
    targetQuery?: string;
    /** Comma-separated secondary phrases. At least two must appear in the body. */
    secondaryKeywords?: string;
    featuredImage?: string;
    siteHosts?: string[];
    /** Offer page URLs for this brand. Their paths (plus other posts) count as internal links. */
    offerUrls?: string[];
    /** One pillar id. Required only when `requirePillar` is set (Pavilion). */
    pillar?: string;
    requirePillar?: boolean;
};
type BlogEditorCheck = {
    id: 'title' | 'h1' | 'pillar' | 'table' | 'citations' | 'phrase' | 'secondary' | 'internal' | 'snippet' | 'opening' | 'headings' | 'faq' | 'length' | 'cta' | 'picture' | 'dashes';
    label: string;
    detail: string;
    ok: boolean;
    /** What the post has now, in plain words (PLAT-615: named in the Approve 400). */
    actual?: string;
    /** What the rule needs. */
    required?: string;
};
/** Green and red rows for the editor. Publish stays off until every row is green. */
declare function blogEditorChecks(post: BlogRuleInput): BlogEditorCheck[];
declare function blogPublishProblems(post: BlogRuleInput): string[];
/**
 * Writer / Fix-gaps content gate: every publish rule except pictures.
 * Pictures are attached after the draft body is written, then full blogPublishProblems applies.
 */
declare function blogContentPublishProblems(post: BlogRuleInput): string[];
/** True when every Staff publish checklist row is green (including table + pictures). */
declare function blogDraftIsPublishReady(post: BlogRuleInput): boolean;
type BlogReadinessGap = {
    id: BlogEditorCheck['id'];
    label: string;
    actual: string;
    required: string;
    detail: string;
};
/**
 * PLAT-615: the one readiness function. The on-page checklist, the Approve and schedule PATCH,
 * the Monday cron and Fill all call this with the same input, so they cannot disagree.
 * `failing` names each red row with its actual value next to the required one.
 */
declare function blogPublishReadiness(post: BlogRuleInput): {
    ready: boolean;
    failing: BlogReadinessGap[];
};
/** The Approve 400 text: which check failed, its actual value, and what it needs. */
declare function blogNotReadyMessage(failing: readonly BlogReadinessGap[]): string;
/** Merge the stored post under a request body, so a field the editor did not send (the header image) still counts. */
declare function blogRuleInputWithStored<T extends Partial<BlogRuleInput>>(sent: T, stored: Partial<BlogRuleInput> | null | undefined): T;
/**
 * PLAT-615 (Fix gaps misses internal links): add links to the site's own offer pages and posts
 * until the checklist's internal-link count reaches the floor. It counts with blogEditorChecks
 * itself, so a link it adds is a link the checklist counts. Never goes over the length cap,
 * never links the homepage or the call to action's page, and never touches the FAQ or the CTA.
 * `candidateUrls` are extra own-site URLs (other posts); only ones the checklist counts are used.
 */
declare function ensureBlogInternalLinkFloor(post: BlogRuleInput, candidateUrls?: readonly string[]): {
    bodyMarkdown: string;
    added: string[];
};

/**
 * Blog publish cadence: one post per ISO week (Tuesday 9:30 America/New_York), same idea as
 * social Mon/Wed/Fri slots but weekly. Taken weeks are hidden from the picker.
 *
 * PLAT-615: every slot is Eastern wall-clock time, whatever the runtime time zone is. Servers run
 * in UTC, so the old "local" math stored Fill slots at 09:30 UTC, which Staff showed as 4:30 AM.
 * Slot `value` strings ("YYYY-MM-DDTHH:mm", no zone) are Eastern wall-clock; turn them into an
 * instant with blogSlotIso / blogSlotInstant, never with `new Date(value)`.
 */
/** ISO weekday 1 = Monday … 7 = Sunday. Tuesday = weekly brand blog slot. */
declare const BLOG_POSTING_WEEKDAY = 2;
declare const BLOG_POSTING_HOUR = 9;
declare const BLOG_POSTING_MINUTE = 30;
/** Every brand blog slot is Eastern time (9:30 AM ET), on servers and in browsers. */
declare const BLOG_POSTING_TIME_ZONE = "America/New_York";
/** Rolling Fill window (weeks / Tuesday slots), same horizon idea as Social. */
declare const BLOG_FILL_WINDOW_WEEKS = 4;
type BlogCadencePost = {
    id: string;
    date: string;
    active?: boolean;
    scheduledAt?: string | null;
    /**
     * PLAT-656: a draft the release gate held (or that is otherwise off the schedule). It never
     * fills a slot, even if a stale scheduledAt is still on the row.
     */
    held?: boolean;
    /** Archived or removed rows never fill a slot. */
    archived?: boolean;
};
type BlogCadenceSlot = {
    /** Eastern wall-clock "YYYY-MM-DDT09:30" (what the picker and forms carry). */
    value: string;
    /** The same slot as an ISO instant (what the database stores). */
    iso: string;
    weekKey: string;
    dayKey: string;
    label: string;
};
/** Eastern wall clock of an instant as "YYYY-MM-DDTHH:mm" (slot values and form inputs). */
declare function toLocalInput(value: Date | string): string;
/**
 * Instant for a slot value. A string with a zone (ISO "…Z" or "+05:00") is that instant; a
 * zoneless "YYYY-MM-DD[THH:mm]" is Eastern wall-clock (a bare day means 9:30 that day).
 */
declare function blogSlotInstant(value: string | Date): Date;
/** ISO instant for a slot value (what Staff sends and servers store). Empty for bad input. */
declare function blogSlotIso(value: string | Date): string;
/**
 * Snap any stored schedule onto 9:30 AM Eastern of the same Eastern day. Repairs rows that Fill
 * saved at 09:30 UTC (4:30 AM ET) the next time they are saved.
 */
declare function normalizeBlogSlotIso(value: string | Date | null | undefined): string | null;
declare function dayKeyFromLocal(localValue: string): string;
/** ISO week key YYYY-Www for an Eastern calendar day. */
declare function blogWeekKey(from: Date | string): string;
/** "Tue, Dec 1 · 9:30 AM ET": every blog list, picker and status line uses this. */
declare function formatBlogSlotWhen(value: string | Date | null | undefined): string;
/** The slot for a stored schedule (snapped to 9:30 ET of its Eastern day), or null for bad input. */
declare function blogCadenceSlotAt(value: string | Date | null | undefined): BlogCadenceSlot | null;
/** Next Tuesday 9:30 ET (skips “now” if already past that slot). */
declare function nextBlogCadenceSlot(now?: Date): string;
/** Snap onto the next Tuesday 9:30 ET (or keep that Tuesday if it is still future). */
declare function snapToBlogCadenceSlot(localValue: string, now?: Date): string;
/** Next N Tuesday 9:30 ET slots (default 12 ≈ 12 weeks). */
declare function listBlogCadenceSlots(count?: number, now?: Date): BlogCadenceSlot[];
/**
 * Today's Tuesday 9:30 ET slot when today (Eastern) is a Tuesday, even if 9:30 has passed; else
 * null. PLAT-656: a post held at release and repaired the same day goes back onto this slot.
 */
declare function blogTodaySlot(now?: Date): BlogCadenceSlot | null;
/**
 * Weeks already claimed by a live post or a scheduled draft. PLAT-656: an unscheduled draft, a
 * held draft and an archived row never claim a week (only `active` or a set `scheduledAt` does).
 */
declare function occupiedBlogWeekKeys(posts: BlogCadencePost[], opts?: {
    excludeId?: string;
}): Set<string>;
declare function openBlogCadenceSlots(posts: BlogCadencePost[], opts?: {
    excludeId?: string;
    count?: number;
    now?: Date;
    keepLocal?: string;
    /**
     * PLAT-656: also offer today's Tuesday slot (first) when its week is open, even once 9:30 has
     * passed (Approve then publishes right away). Fill and the window count never pass this.
     */
    includeToday?: boolean;
}): BlogCadenceSlot[];
/** First open Tuesday slot in the Fill window, or null when every week is taken. Cron uses this. */
declare function nextOpenBlogSlot(posts: BlogCadencePost[], opts?: {
    count?: number;
    now?: Date;
}): BlogCadenceSlot | null;
/** Occupancy for the Fill board: required = window weeks, filled vs open in that window. */
declare function blogFillOccupancy(posts: BlogCadencePost[], opts?: {
    count?: number;
    now?: Date;
}): {
    required: number;
    filled: number;
    open: number;
    slots: BlogCadenceSlot[];
};
declare function pickBlogCadenceSlot(posts: BlogCadencePost[], opts?: {
    excludeId?: string;
    keepLocal?: string | null;
    now?: Date;
}): string;
declare function isBlogScheduled(post: BlogCadencePost, now?: Date): boolean;

/**
 * PLAT-618 P2: the blog preflight gate. Every blog desk (BR company blog, BR client workspaces,
 * Pavilion, hskrg.com, AuraFlux, RCG) runs its drafts through these checks before Approve,
 * Schedule and Publish.
 *
 * - The checks wrap the existing readiness rows (blogEditorChecks, PLAT-615) one check per row, so
 *   the Staff checklist, Approve and preflight can never disagree. Seed checks added on top:
 *   sibling and cluster links (PLAT-461), broken links, duplicate topic.
 * - Every check has a 3-step ladder, and each retry is different: deterministic code repairs first
 *   where one exists (link floor, strip the H1, replace dashes, unlink a dead link, trim the title),
 *   then the desk's existing Fix gaps repair, a targeted rewrite of the failing part, and a
 *   regenerate with stricter limits.
 * - Long work runs as a per-draft job with a lease (runBlogPreflightJob): one retry per step, saved
 *   on the same row each time, so a retry never adds a row or a slot, and no request has to hold a
 *   300-second connection.
 *
 * Framework-neutral, no Node-only imports: desks pass their store, their repair and their sink.
 */

type BlogLinkWarning = {
    url: string;
    status: number | string;
};
/** What the desk shows for a post: status, the three parts per failing check, and a running job. */
type BlogPreflightSummary = {
    status: 'passed' | 'needs_review' | 'running' | 'queued' | 'none';
    at?: string;
    retries: number;
    review: PreflightReviewItem[];
    howToPass: string[];
    override?: {
        by: string;
        at: string;
        reason: string;
    };
    /** True when the content changed since the record was made. */
    stale?: boolean;
    /** Links that did not answer but may be transient (5xx, timeout, DNS). Never a fail. */
    warnings?: BlogLinkWarning[];
};

type BlogPost = {
    id: string;
    slug: string;
    title: string;
    date: string;
    /** Set after a real edit of a post that was already published. */
    dateModified?: string;
    /** Last Staff save (ISO). Shown on list rows so you know what changed recently. */
    updatedAt?: string;
    category: string;
    excerpt: string;
    minutes: number;
    bodyMarkdown: string;
    /** HTML already on the live site, when the post is not stored as Markdown. */
    bodyHtml?: string;
    active: boolean;
    /**
     * Future Tuesday 9:30 slot (ISO). Inactive until due, then Staff release flips active.
     * Same idea as social scheduledAt, one open week at a time.
     */
    scheduledAt?: string | null;
    source?: string;
    featuredImage?: string;
    featuredImageAlt?: string;
    seoDescription?: string;
    /** Search phrase this draft was written to answer. */
    targetQuery?: string;
    /** Comma-separated secondary phrases that should appear in the body. */
    secondaryKeywords?: string;
    /** Exactly one content pillar, on brands that run a pillar strategy. */
    pillar?: string;
    /** Theme cluster this post belongs to, and its place in the set. */
    cluster?: BlogPostCluster;
    faq?: {
        question: string;
        answer: string;
    }[];
    /** PLAT-707: an archived row (an old import kept for its URL). It is not a draft to fix, approve or schedule. */
    archived?: boolean;
    /** Why this post cannot be approved yet. */
    problems?: string[];
    /** PLAT-618 P2: preflight status, and the needs-review record (why, why not automatic, how to pass). */
    preflight?: BlogPreflightSummary;
};
type BlogContentRun = {
    kind: 'seo-weekly' | 'blog-draft';
    week: string;
    status: 'ok' | 'skipped' | 'failed';
    summary: string;
    detail?: {
        targetQuery?: string;
        slug?: string;
    };
};
type BlogStaffPayload = {
    posts?: BlogPost[];
    runs?: BlogContentRun[];
    /** Planned theme sets, written hub first. */
    clusters?: BlogCluster[];
    error?: string;
};
/** Result of Fill open cadence slots (kit drafts onto open Tuesdays). */
type BlogFillCalendarResult = {
    filled: number;
    open: number;
    errors?: string[];
    note?: string;
};
/** Safe public screenshot / Canva / media-library pick for Staff Blog (same idea as Social gallery). */
type BlogGalleryItem = {
    id: string;
    url: string;
    label: string;
    group?: string;
};
/**
 * PLAT-657: what listGallery returns. A plain list still works; the object form adds a notice
 * (for example "Media library unavailable") that the picker shows beside the other items.
 */
type BlogGalleryList = BlogGalleryItem[] | {
    items: BlogGalleryItem[];
    notice?: string;
};
/** PLAT-657: the items and the optional source notice from either listGallery shape. */
declare function blogGalleryListParts(list: BlogGalleryList | null | undefined): {
    items: BlogGalleryItem[];
    notice?: string;
};

/** PLAT-618 P2: the preflight pill on a list row. Nothing for a post that has no record yet. */
declare function BlogPreflightBadge({ summary }: {
    summary?: BlogPreflightSummary;
}): react_jsx_runtime.JSX.Element | null;
/**
 * The needs-review card: per failing check, why it failed, why it cannot pass on its own (each
 * retry), and what it takes to pass. An owner can pass it with a written reason (audited).
 */
declare function BlogPreflightPanel({ summary, busy, onRun, onOverride, }: {
    summary?: BlogPreflightSummary;
    busy?: boolean;
    onRun?: () => void;
    onOverride?: (reason: string) => void;
}): react_jsx_runtime.JSX.Element | null;

/**
 * PLAT-615: a slug that is already used gets a numeric suffix instead of failing the save.
 * Fill and the weekly job call this with the brand's taken slugs, so a retry never 400s on
 * "Slug … is already used by another post".
 */
declare function uniqueBlogSlug(base: string, taken: Iterable<string>, maxLength?: number): string;
/** Hook for @hskrg/preflight (PLAT-618). Brands pass a gate; blog-staff calls it on every draft it is about to save as green or schedule. */
type BlogPreflightGate = (post: {
    title: string;
    excerpt: string;
    bodyMarkdown: string;
    seoDescription?: string;
    targetQuery?: string;
    secondaryKeywords?: string;
    featuredImage?: string;
}) => Promise<{
    ok: boolean;
    problems: string[];
}> | {
    ok: boolean;
    problems: string[];
};

/** Staff copy stays free of em and en dashes. */
declare function plainBlogCopy(value: string): string;
declare function slugifyBlogTitle(title: string): string;
/** Article HTML for the Staff review. Headings, lists, tables, callouts, links, and images. */
declare function blogPreviewHtml(markdown: string): string;
declare function blogPreviewHasImage(markdown: string, featuredImage?: string, html?: string): boolean;
type BlogReviewLink = {
    label: string;
    href: string;
};
type BlogReviewFacts = {
    searchPhrase: string;
    searchSnippet: string;
    images: string;
    onSite: BlogReviewLink[];
    offSite: BlogReviewLink[];
    demoInCopy: boolean;
};
/** Pull links out of Markdown and HTML so the review can list them in plain language. */
declare function blogReviewFacts(input: {
    markdown?: string;
    html?: string;
    featuredImage?: string;
    seoDescription?: string;
    excerpt?: string;
    targetQuery?: string;
    offerHref?: string;
    siteHosts?: string[];
}): BlogReviewFacts;

/** PLAT-662: where a post lives on the public site when a brand passes no postPath. */
declare const defaultBlogPostPath: (slug: string) => string;
/** PLAT-662: the slug help under the Slug field, using the brand's live post path. */
declare function blogSlugHelp(slug: string, postPath?: (slug: string) => string): string;
/** PLAT-662: the meta line under each list row: "category · date · <live path>". */
declare function blogPostRowMeta(post: BlogPost, postPath?: (slug: string) => string): string;
type BlogStaffProps = {
    /** Staff blog route. GET lists, POST creates, PATCH updates. */
    endpoint: string;
    fetcher?: typeof fetch;
    /** Replaces the default intro. */
    intro?: string;
    /** Extra line under the weekly autopilot, for a brand whose site rebuilds. */
    publishNote?: string;
    /** Banner the published article uses to promote the demo or the offer. */
    offer?: {
        label: string;
        href: string;
    };
    /** Hosts that count as links on your own site. */
    siteHosts?: string[];
    /** Offer page URLs for this brand. Their paths (plus other posts) count as internal links. */
    offerUrls?: string[];
    /** Staff can ask the server to draw a featured picture. */
    canMakeImage?: boolean;
    /**
     * Safe public gallery for this workspace (Canva / media library / site catalog).
     * Same idea as Social GalleryPicker: Rob picks, then Staff attaches.
     */
    listGallery?: () => Promise<BlogGalleryList>;
    /** Attach a gallery pick as the featured (header) image. */
    attachGalleryImage?: (postId: string, item: BlogGalleryItem) => Promise<void>;
    /** Staff can ask the writer to close every failing checklist gap. */
    canFixGaps?: boolean;
    /** Staff can ask the writer to draft one post from the brand kit (one-shot). */
    canWriteDraft?: boolean;
    /**
     * Kit-driven drafts for open Tuesday cadence slots (rolling window).
     * When omitted, Staff PATCHes `{ action: 'fillCalendar' }` on `endpoint`.
     */
    fillCalendar?: () => Promise<BlogFillCalendarResult>;
    /** Content pillars. When set, a post must belong to exactly one. */
    pillars?: readonly {
        id: string;
        name: string;
    }[];
    /** PLAT-618 P2: Staff can queue a preflight (PATCH { action: 'runPreflight', id }). */
    canRunPreflight?: boolean;
    /** PLAT-618 P2: an owner can pass a needs-review post with a written reason (PATCH { action: 'preflightOverride', id, reason }). */
    canOverridePreflight?: boolean;
    /**
     * PLAT-662: where a post opens on the live site, shown in each list row and the slug help.
     * Defaults to `/blog/<slug>`. CFJC passes `/guides/<slug>`, FCW `/<slug>/`.
     */
    postPath?: (slug: string) => string;
};

/** Exported for tests (PLAT-657). */
declare function BlogGalleryModal({ open, items, notice, loading, busy, currentUrl, onClose, onPick, }: {
    open: boolean;
    items: BlogGalleryItem[];
    /** PLAT-657: a source that could not load (e.g. "Media library unavailable"), shown beside the other items. */
    notice?: string;
    loading: boolean;
    busy: boolean;
    currentUrl?: string | null;
    onClose: () => void;
    onPick: (item: BlogGalleryItem) => void;
}): react_jsx_runtime.JSX.Element | null;
declare function BlogStaff({ endpoint, fetcher, intro, publishNote, offer, siteHosts, offerUrls, canMakeImage, listGallery, attachGalleryImage, canFixGaps, canRunPreflight, canOverridePreflight, canWriteDraft, fillCalendar, pillars, postPath, }: BlogStaffProps): react_jsx_runtime.JSX.Element;

/** Select only open Tuesday 9:30 slots. Weeks already used are hidden. */
declare function BlogCadenceSlotPicker({ value, onChange, posts, excludeId, }: {
    value: string;
    onChange: (localValue: string) => void;
    posts: BlogCadencePost[];
    excludeId?: string;
}): react_jsx_runtime.JSX.Element;

/**
 * Resolve Staff approve/publish into either immediate live or a future Tuesday slot.
 * Future slots stay inactive with scheduledAt set; due/past slots go live and clear the schedule.
 *
 * PLAT-615: a zoneless slot value ("2026-12-01T09:30", what Fill passes) is Eastern wall-clock,
 * not server-local, and every stored schedule is snapped to 9:30 AM Eastern of its Eastern day.
 */
declare function applyBlogScheduleIntent(opts: {
    wantActive: boolean;
    scheduledAt?: string | null;
    date: string;
    now?: Date;
}): {
    active: boolean;
    scheduledAt: string | null;
    date: string;
};

export { BLOG_FILL_WINDOW_WEEKS, BLOG_PILLARS, BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE, BLOG_POSTING_TIME_ZONE, BLOG_POSTING_WEEKDAY, type BlogCadencePost, type BlogCadenceSlot, BlogCadenceSlotPicker, type BlogContentRun, type BlogFillCalendarResult, type BlogGalleryItem, type BlogGalleryList, BlogGalleryModal, type BlogPost, BlogPreflightBadge, type BlogPreflightGate, BlogPreflightPanel, type BlogPreflightSummary, type BlogReadinessGap, BlogStaff, type BlogStaffPayload, type BlogStaffProps, applyBlogScheduleIntent, blogCadenceSlotAt, blogContentPublishProblems, blogDraftIsPublishReady, blogEditorChecks, blogFillOccupancy, blogGalleryListParts, blogNotReadyMessage, blogPostRowMeta, blogPreviewHasImage, blogPreviewHtml, blogPublishProblems, blogPublishReadiness, blogReviewFacts, blogRuleInputWithStored, blogSlotInstant, blogSlotIso, blogSlugHelp, blogTodaySlot, blogWeekKey, dayKeyFromLocal, defaultBlogPostPath, ensureBlogInternalLinkFloor, formatBlogSlotWhen, isBlogScheduled, listBlogCadenceSlots, nextBlogCadenceSlot, nextOpenBlogSlot, normalizeBlogSlotIso, occupiedBlogWeekKeys, openBlogCadenceSlots, pickBlogCadenceSlot, plainBlogCopy, slugifyBlogTitle, snapToBlogCadenceSlot, toLocalInput, uniqueBlogSlug };
