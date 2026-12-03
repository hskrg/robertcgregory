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
/** The instant whose blog-zone wall clock is y-m-d h:min (day overflow rolls like Date.UTC). */
declare function blogZonedInstant(year: number, month: number, day: number, hour: number, minute: number, timeZone?: string): Date;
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

export { BLOG_FILL_WINDOW_WEEKS, BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE, BLOG_POSTING_TIME_ZONE, BLOG_POSTING_WEEKDAY, type BlogCadencePost, type BlogCadenceSlot, type BlogPreflightGate, applyBlogScheduleIntent, blogCadenceSlotAt, blogFillOccupancy, blogSlotInstant, blogSlotIso, blogTodaySlot, blogWeekKey, blogZonedInstant, dayKeyFromLocal, formatBlogSlotWhen, isBlogScheduled, listBlogCadenceSlots, nextBlogCadenceSlot, nextOpenBlogSlot, normalizeBlogSlotIso, occupiedBlogWeekKeys, openBlogCadenceSlots, pickBlogCadenceSlot, snapToBlogCadenceSlot, toLocalInput, uniqueBlogSlug };
