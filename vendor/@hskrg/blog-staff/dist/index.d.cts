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
    /** Why this post cannot be approved yet. */
    problems?: string[];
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
    listGallery?: () => Promise<BlogGalleryItem[]>;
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
};

declare function BlogStaff({ endpoint, fetcher, intro, publishNote, offer, siteHosts, offerUrls, canMakeImage, listGallery, attachGalleryImage, canFixGaps, canWriteDraft, fillCalendar, pillars, }: BlogStaffProps): react_jsx_runtime.JSX.Element;

/**
 * Blog publish cadence: one post per ISO week (Tuesday 9:30 local), same idea as
 * social Mon/Wed/Fri slots but weekly. Taken weeks are hidden from the picker.
 */
/** ISO weekday 1 = Monday … 7 = Sunday. Tuesday = weekly brand blog slot. */
declare const BLOG_POSTING_WEEKDAY = 2;
declare const BLOG_POSTING_HOUR = 9;
declare const BLOG_POSTING_MINUTE = 30;
/** Rolling Fill window (weeks / Tuesday slots), same horizon idea as Social. */
declare const BLOG_FILL_WINDOW_WEEKS = 4;
type BlogCadencePost = {
    id: string;
    date: string;
    active?: boolean;
    scheduledAt?: string | null;
};
type BlogCadenceSlot = {
    value: string;
    weekKey: string;
    dayKey: string;
    label: string;
};
declare function toLocalInput(value: Date | string): string;
declare function dayKeyFromLocal(localValue: string): string;
/** ISO week key YYYY-Www for a local calendar day. */
declare function blogWeekKey(from: Date | string): string;
/** Next Tuesday 9:30 local (skips “now” if already past that slot). */
declare function nextBlogCadenceSlot(now?: Date): string;
/** Snap onto the next Tuesday 9:30 (or keep that Tuesday if it is still future). */
declare function snapToBlogCadenceSlot(localValue: string, now?: Date): string;
/** Next N Tuesday 9:30 slots (default 12 ≈ 12 weeks). */
declare function listBlogCadenceSlots(count?: number, now?: Date): BlogCadenceSlot[];
/** Weeks already claimed by a live post or a scheduled draft. */
declare function occupiedBlogWeekKeys(posts: BlogCadencePost[], opts?: {
    excludeId?: string;
}): Set<string>;
declare function openBlogCadenceSlots(posts: BlogCadencePost[], opts?: {
    excludeId?: string;
    count?: number;
    now?: Date;
    keepLocal?: string;
}): BlogCadenceSlot[];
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

export { BLOG_FILL_WINDOW_WEEKS, BLOG_PILLARS, BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE, BLOG_POSTING_WEEKDAY, type BlogCadencePost, type BlogCadenceSlot, BlogCadenceSlotPicker, type BlogContentRun, type BlogFillCalendarResult, type BlogGalleryItem, type BlogPost, BlogStaff, type BlogStaffPayload, type BlogStaffProps, applyBlogScheduleIntent, blogContentPublishProblems, blogDraftIsPublishReady, blogEditorChecks, blogFillOccupancy, blogPreviewHasImage, blogPreviewHtml, blogPublishProblems, blogReviewFacts, blogWeekKey, dayKeyFromLocal, isBlogScheduled, listBlogCadenceSlots, nextBlogCadenceSlot, occupiedBlogWeekKeys, openBlogCadenceSlots, pickBlogCadenceSlot, plainBlogCopy, slugifyBlogTitle, snapToBlogCadenceSlot, toLocalInput };
