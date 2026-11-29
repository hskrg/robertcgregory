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

export { BLOG_FILL_WINDOW_WEEKS, BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE, BLOG_POSTING_WEEKDAY, type BlogCadencePost, type BlogCadenceSlot, applyBlogScheduleIntent, blogFillOccupancy, blogWeekKey, dayKeyFromLocal, isBlogScheduled, listBlogCadenceSlots, nextBlogCadenceSlot, occupiedBlogWeekKeys, openBlogCadenceSlots, pickBlogCadenceSlot, snapToBlogCadenceSlot, toLocalInput };
