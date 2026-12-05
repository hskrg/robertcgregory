/**
 * One name for each Staff email product, shared by Staff UI, fleet report, and ops docs.
 * Do not invent a second label per brand.
 */
declare const STAFF_COMMS_LABELS: {
    /** Cold outreach (Focus touch 1 and follow-ups). */
    readonly outboundSequences: "Outbound sequences";
    /** Opt-in drips (welcome + follow-ups after a form signup). Replaces Newsletter / Drip. */
    readonly nurtureSequences: "Nurture sequences";
    /** Trigger-based flows (opened, clicked, replied, booked, purchased). */
    readonly automations: "Automations";
    /** One-off sends to a list. */
    readonly broadcasts: "Broadcasts";
    /** Live brand mailbox: inbox, threads, reply, one-off compose. */
    readonly messages: "Messages";
};
type StaffCommsLabelKey = keyof typeof STAFF_COMMS_LABELS;
/** Canonical Staff paths (new). Old paths redirect here. */
declare const STAFF_COMMS_PATHS: {
    readonly outboundSequences: "/staff/outbound-sequences";
    readonly nurtureSequences: "/staff/nurture-sequences";
    /** Brand mailbox inbox and one-off compose. */
    readonly messages: "/staff/messages";
    /** Legacy paths kept as aliases. */
    readonly outboundLegacy: "/staff/outbound";
    readonly newsletterLegacy: "/staff/newsletter";
};

/**
 * Staff notifications shared by every brand's Staff (PLAT-469, from the Business Rocket first
 * slice on PLAT-379). Items are derived from live state, so they clear when the alert, cron run
 * or gallery recovers. Each brand reads its own sources and renders the list and banner; this
 * file holds the shape, the builders and the banner text. Pure, no I/O.
 */
type StaffNotificationSource = 'seo' | 'cron' | 'social' | 'fleet' | 'gallery' | 'desk';
type StaffNotification = {
    id: string;
    source: StaffNotificationSource;
    brand: string;
    severity: 'warning' | 'error';
    title: string;
    /** Where Staff fixes it. */
    href: string;
    firstSeen: string | null;
    resolved: false;
};
/** Open SEO health alerts (bundle.health.alerts). `high` severity is an error. */
declare function seoAlertNotifications(opts: {
    workspaceId: string;
    brand: string;
    href: string;
    checkedAt?: string | null;
    alerts: readonly {
        key: string;
        title: string;
        severity?: string;
    }[];
}): StaffNotification[];
/**
 * Failed cron runs. Pass each job's latest run only: a job that has since succeeded is not
 * listed, so the item clears on the next good run.
 */
declare function cronFailureNotifications(opts: {
    brand: string;
    href: string;
    runs: readonly {
        job: string;
        lane?: string;
        ok: boolean;
        at: string | null;
        note?: string | null;
    }[];
}): StaffNotification[];
/** Social guardrail events from the last `days` (default 7). */
declare function socialGuardrailNotifications(opts: {
    workspaceId: string;
    brand: string;
    href: string;
    now?: number;
    days?: number;
    events: readonly {
        id: string;
        message: string;
        severity?: string;
        createdAt: string;
    }[];
}): StaffNotification[];
/** Gallery below the floor after the dedupe window (gallery-summary `low` lines, PLAT-407). */
declare function galleryLowNotifications(opts: {
    href: string;
    summaries: readonly {
        brand: string;
        low: readonly string[];
    }[];
}): StaffNotification[];
/**
 * Open desk log discrepancies (PLAT-502): failed or unverified desk actions, platform media or
 * caption mismatches and Fill skips. One item per object and kind, so a repeat keeps its id and
 * a PLAT-492 mute; the item clears when the object is Verified or the entry is resolved. `href`
 * links to the log entry (Retry, Resolve with a note, Roll back and republish).
 */
declare function deskDiscrepancyNotifications(opts: {
    hrefFor: (eventId: string) => string;
    items: readonly {
        kind: 'unverified' | 'mismatch' | 'failed' | 'skipped';
        attempts?: number;
        event: {
            id: string;
            at: string;
            brand: string;
            workspaceId: string;
            desk: string;
            action: string;
            objectId: string;
            channel: string;
            error: string;
            request: string;
        };
    }[];
}): StaffNotification[];
/**
 * Fleet morning report lines for open desk discrepancies (PLAT-502), muted ones left out by the
 * caller (applyStaffNotificationMutes). "Business Rocket: 2 not live, 1 mismatch, 1 skip".
 */
declare function deskMorningReportLines(items: readonly StaffNotification[]): string[];
/** Errors first, then newest first; one item per id. */
declare function sortStaffNotifications(items: readonly StaffNotification[]): StaffNotification[];
/** Banner line, e.g. "3 open alerts (SEO health, cron failures)". Null when there is nothing open. */
declare function staffAlertBannerText(items: readonly StaffNotification[]): string | null;

/**
 * Mute known Staff alerts (PLAT-492). A mute is tied to an alert id plus a fingerprint of the
 * alert's content, so the alert comes back on its own when the content changes (a different
 * error code, a new page in an SEO alert). A muted alert stays listed under Muted, does not
 * count in the banner, and does not ping. Each brand stores the mute records; this file holds
 * the shape, the fingerprint, the filter and the banner text. Pure, no I/O.
 */

type StaffNotificationMute = {
    /** StaffNotification.id the mute applies to. */
    id: string;
    /** staffNotificationFingerprint of the alert when it was muted. */
    fingerprint: string;
    /** Why it is muted (required). */
    note: string;
    mutedBy: string;
    mutedAt: string;
    /** Optional end of the mute (ISO). Null mutes until the alert changes. */
    until: string | null;
};
type MutedStaffNotification = StaffNotification & {
    mute: StaffNotificationMute;
};
/** Note length limits for a mute. */
declare const MUTE_NOTE_MIN = 3;
declare const MUTE_NOTE_MAX = 500;
/**
 * Content that defines "the same alert". Timestamps, long ids and long numbers are dropped so a
 * repeat of the same failure keeps its mute, while a different status or error code (up to 4
 * digits, for example 401 vs 403) or a different page changes the fingerprint.
 */
declare function normalizeAlertText(text: string): string;
/** Fingerprint of an alert's content: id, source, severity and normalized title. */
declare function staffNotificationFingerprint(n: Pick<StaffNotification, 'id' | 'source' | 'severity' | 'title'>): string;
/** True while the mute's until-date (if any) has not passed. */
declare function muteIsCurrent(mute: StaffNotificationMute, now?: number): boolean;
/** The mute that applies to this alert right now, or null (none, expired, or content changed). */
declare function activeMuteFor(n: StaffNotification, mutes: readonly StaffNotificationMute[], now?: number): StaffNotificationMute | null;
/**
 * Splits alerts into open and muted. `stale` lists mutes that no longer apply (the alert changed,
 * the until-date passed, or the alert is gone), so a brand can drop them: that is the auto-unmute.
 */
declare function applyStaffNotificationMutes(items: readonly StaffNotification[], mutes: readonly StaffNotificationMute[], now?: number): {
    open: StaffNotification[];
    muted: MutedStaffNotification[];
    stale: StaffNotificationMute[];
};
/** False when a current mute covers the alert, so chat and email pings skip it. */
declare function shouldPingStaffNotification(n: StaffNotification, mutes: readonly StaffNotificationMute[], now?: number): boolean;
/** Banner for the open (unmuted) alerts, e.g. "2 open alerts (SEO health) · 1 muted". Null when none are open. */
declare function staffAlertBannerWithMutes(items: readonly StaffNotification[], mutes: readonly StaffNotificationMute[], now?: number): {
    text: string | null;
    open: StaffNotification[];
    muted: MutedStaffNotification[];
    stale: StaffNotificationMute[];
};
/** Checks a mute request. Returns an error message, or null when it is valid. */
declare function validateMuteInput(input: {
    id?: unknown;
    note?: unknown;
    until?: unknown;
}, now?: number): string | null;
/** Builds the mute record for an alert from a validated request. */
declare function createStaffNotificationMute(opts: {
    item: StaffNotification;
    note: string;
    mutedBy: string;
    until?: string | null;
    now?: number;
}): StaffNotificationMute;

/**
 * PLAT-577 H1: the one holdco brand switcher list (HSKRG, Pavilion, Business Rocket, AuraFlux,
 * RCG). Every brand Staff shows the same list in the same order; only `current` changes.
 * Server-safe and pure: the caller passes HSKRG's origin (NEXT_PUBLIC_HSKRG_ORIGIN / HSKRG_ORIGIN).
 *
 * Shape matches the brands' local copies (business-rocket lib/staff/holdco-switcher.ts,
 * robertcgregory lib/staff/holdco.ts): { id, label, href, current }.
 *   - HSKRG opens hskrg.com/staff.
 *   - Every other brand opens through HSKRG's brand handoff (?product=…&view=home), which signs the
 *     warp into that brand's Staff. RCG's handoff (product=rcg) is PLAT-577 H2.
 *   - The current brand links to its own /staff.
 */
declare const HOLDCO_BRAND_IDS: readonly ["hskrg", "pavilion", "businessrocket", "auraflux", "rcg"];
type HoldcoBrandId = (typeof HOLDCO_BRAND_IDS)[number];
declare const HOLDCO_BRAND_LABELS: Readonly<Record<HoldcoBrandId, string>>;
type HoldcoBrandItem = {
    id: HoldcoBrandId;
    label: string;
    href: string;
    current: boolean;
};
declare const DEFAULT_HSKRG_ORIGIN = "https://hskrg.com";
declare function holdcoBrandSwitcherItems(current: HoldcoBrandId, opts?: {
    origin?: string | null;
}): HoldcoBrandItem[];

/**
 * Shell styles (PLAT-566). Plain CSS under .hsk-staff, driven by the --hsk-staff-* theme vars,
 * so every brand gets the same layout without scanning this package for Tailwind classes.
 * Server-safe string; the shell components render it once in a React 19 hoisted <style>.
 */
declare const STAFF_SHELL_STYLE_ID = "hskrg-staff-shell";
/**
 * The one Staff type scale (PLAT-873). Staff text is rem only, never below STAFF_TEXT_FLOOR_REM
 * (12px at 100%), and the whole desk scales from one knob: the root font size on Staff pages is
 * var(--staff-font-scale), default STAFF_FONT_SCALE_DEFAULT. A brand tunes it with
 * `:root { --staff-font-scale: 118%; }` in any stylesheet. The rule only matches while a .hsk-staff
 * element (or a [data-staff-scale] marker) is in the page, so public pages keep their own root size even after a client navigation
 * that leaves this stylesheet loaded. Scaling the root (not only text) keeps padding, chips, row
 * heights and rem widths in proportion with the text, the same as browser zoom.
 */
declare const STAFF_FONT_SCALE_VAR = "--staff-font-scale";
declare const STAFF_FONT_SCALE_DEFAULT = "112.5%";
declare const STAFF_TEXT_FLOOR_REM = 0.75;
declare const STAFF_TYPE_SCALE_STYLE_ID = "hskrg-staff-type-scale";
/**
 * The scale rule alone. It matches while the page holds the shared shell (.hsk-staff) or a
 * [data-staff-scale] marker. A brand whose Staff layout has its own chrome renders
 * <StaffTypeScale /> (from @hskrg/staff-app/home) once in that layout: the rule plus the marker.
 */
declare const STAFF_TYPE_SCALE_CSS = ":root:has(.hsk-staff,[data-staff-scale]){font-size:var(--staff-font-scale,112.5%)}";
declare const STAFF_SHELL_CSS = "\n:root:has(.hsk-staff,[data-staff-scale]){font-size:var(--staff-font-scale,112.5%)}\n.hsk-staff{--hsk-staff-dark:#0f172a;--hsk-staff-accent:#f5c542;--hsk-staff-warm:#f5f0e8;--hsk-staff-soft:#eef2f6;--hsk-staff-line:#e5e7eb;--hsk-staff-ink:#111827;--hsk-staff-muted:#4b5563;--hsk-staff-link:#00274d;min-height:100vh;display:flex;flex-direction:column;background:var(--hsk-staff-warm);color:var(--hsk-staff-ink);font-family:var(--hsk-staff-font,inherit);font-size:1rem}\n.hsk-staff *{box-sizing:border-box}\n.hsk-staff-bar{position:sticky;top:0;z-index:80;background:var(--hsk-staff-dark);color:#fff;box-shadow:0 4px 6px -1px rgb(0 0 0/.1),0 2px 4px -2px rgb(0 0 0/.1)}\n.hsk-staff-bar-in{max-width:72rem;min-width:0;margin:0 auto;min-height:3.5rem;padding:.5rem 1rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem .75rem}\n@media(min-width:640px){.hsk-staff-bar-in{padding:.5rem 1.5rem}}\n.hsk-staff-brands{display:inline-flex;flex-shrink:0;border:1px solid rgb(255 255 255/.3);border-radius:.375rem;padding:.125rem}\n.hsk-staff-brands button{border:0;background:transparent;color:rgb(255 255 255/.85);border-radius:.25rem;padding:.25rem .5rem;font:inherit;font-size:.75rem;font-weight:600;cursor:pointer}\n.hsk-staff-brands button:hover{background:rgb(255 255 255/.1)}\n.hsk-staff-brands button[aria-pressed=true]{background:#fff;color:var(--hsk-staff-dark)}\n.hsk-staff-who{flex:1 1 8rem;min-width:0;padding:.125rem .25rem}\n.hsk-staff-eyebrow{margin:0;font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:var(--hsk-staff-accent)}\n.hsk-staff-person{margin:0;font-size:.875rem;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.hsk-staff-links{display:flex;align-items:center;gap:.75rem}\n.hsk-staff-links a,.hsk-staff-links button{border:0;background:transparent;padding:0;font:inherit;font-size:.75rem;font-weight:600;color:rgb(255 255 255/.8);text-decoration:none;cursor:pointer}\n.hsk-staff-links a:hover,.hsk-staff-links button:hover{color:#fff}\n.hsk-staff-nav{position:relative;order:9999;flex-basis:100%;max-width:100%;display:flex;align-items:center;gap:.125rem;min-width:0}\n.hsk-staff-desks{display:flex;align-items:center;gap:.125rem;min-width:0;overflow-x:auto}\n.hsk-staff-tab{flex-shrink:0;display:inline-flex;align-items:center;gap:.25rem;border:0;background:transparent;border-radius:.375rem;padding:.375rem .625rem;font:inherit;font-size:.75rem;font-weight:600;line-height:1rem;color:rgb(255 255 255/.85);text-decoration:none;cursor:pointer;transition:background-color .15s}\n.hsk-staff-tab:hover{background:rgb(255 255 255/.1)}\n.hsk-staff-tab[aria-current=page],.hsk-staff-tab[data-open=true]{background:#fff;color:var(--hsk-staff-dark)}\n.hsk-staff-more{flex-shrink:0}\n.hsk-staff-menu{position:absolute;left:0;top:100%;z-index:50;margin-top:.25rem;width:100%;max-height:70vh;overflow-y:auto;display:grid;gap:.75rem;border:1px solid var(--hsk-staff-line);border-radius:.5rem;background:#fff;color:var(--hsk-staff-ink);padding:.75rem;box-shadow:0 10px 15px -3px rgb(0 0 0/.1),0 4px 6px -4px rgb(0 0 0/.1)}\n@media(min-width:640px){.hsk-staff-menu{width:36rem;grid-template-columns:repeat(3,minmax(0,1fr))}}\n.hsk-staff-menu-head{margin:0;padding:0 .5rem .25rem;font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--hsk-staff-muted)}\n.hsk-staff-menu-item{display:block;width:100%;border:0;background:transparent;border-radius:.375rem;padding:.375rem .5rem;text-align:left;font:inherit;font-size:.875rem;font-weight:600;color:inherit;cursor:pointer}\n.hsk-staff-menu-item:hover{background:var(--hsk-staff-warm)}\n.hsk-staff-menu-item[aria-current=page]{background:var(--hsk-staff-soft)}\n.hsk-staff-section{border-bottom:1px solid var(--hsk-staff-line);background:var(--hsk-staff-soft);color:var(--hsk-staff-ink)}\n.hsk-staff-section-in{max-width:72rem;margin:0 auto;padding:.5rem 1rem;display:flex;flex-wrap:wrap;align-items:center;gap:.5rem 1rem}\n@media(min-width:640px){.hsk-staff-section-in{padding:.5rem 1.5rem}}\n.hsk-staff-wide .hsk-staff-section-in,.hsk-staff-wide .hsk-staff-main-in{max-width:none}\n.hsk-staff-back{border:0;background:transparent;padding:0;font:inherit;font-size:.875rem;font-weight:600;color:var(--hsk-staff-link);cursor:pointer}\n.hsk-staff-back:hover{text-decoration:underline}\n.hsk-staff-pages{display:flex;flex-wrap:wrap;gap:.25rem}\n.hsk-staff-page{border:0;background:transparent;border-radius:.375rem;padding:.25rem .625rem;font:inherit;font-size:.75rem;font-weight:600;color:var(--hsk-staff-ink);cursor:pointer}\n.hsk-staff-page:hover{background:#fff}\n.hsk-staff-page[aria-current=page]{background:var(--hsk-staff-dark);color:#fff}\n.hsk-staff-editing{font-size:.75rem;color:var(--hsk-staff-muted)}\n.hsk-staff-main{flex:1;min-width:0}\n.hsk-staff-main-in{width:100%;min-width:0;max-width:72rem;margin:0 auto;padding:1.5rem 1rem}\n@media(min-width:640px){.hsk-staff-main-in{padding:1.5rem}}\n.hsk-staff-wide .hsk-staff-main-in{padding:1rem}\n@media(min-width:640px){.hsk-staff-wide .hsk-staff-main-in{padding:1.25rem 1.5rem}}\n.hsk-staff-home{display:flex;flex-direction:column;gap:2rem}\n.hsk-staff-home h1{margin:0;font-size:1.5rem;line-height:2rem;font-weight:700;color:var(--hsk-staff-ink)}\n.hsk-staff-lead{margin:.25rem 0 0;font-size:.875rem;color:var(--hsk-staff-muted);white-space:pre-line}\n.hsk-staff-groups{display:grid;gap:1rem}\n@media(min-width:640px){.hsk-staff-groups{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(min-width:1024px){.hsk-staff-groups{grid-template-columns:repeat(3,minmax(0,1fr))}}\n.hsk-staff-group{border:1px solid var(--hsk-staff-line);border-radius:.75rem;background:#fff;padding:1rem}\n.hsk-staff-group h2{margin:0;font-size:1rem;font-weight:700;color:var(--hsk-staff-ink)}\n.hsk-staff-group-blurb{margin:.125rem 0 0;font-size:.75rem;color:var(--hsk-staff-muted)}\n.hsk-staff-group ul{list-style:none;margin:.75rem 0 0;padding:0;display:flex;flex-direction:column;gap:.5rem}\n.hsk-staff-card{display:block;border-radius:.5rem;padding:.375rem .5rem;text-decoration:none}\n.hsk-staff-card:hover{background:var(--hsk-staff-soft)}\n.hsk-staff-card-label{font-size:.875rem;font-weight:600;color:var(--hsk-staff-link)}\n.hsk-staff-card-blurb{display:block;font-size:.75rem;color:var(--hsk-staff-muted);white-space:pre-line}\n.hsk-staff-owner{margin-left:.375rem;border-radius:9999px;background:var(--hsk-staff-soft);padding:0 .375rem;font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--hsk-staff-muted)}\n";

/**
 * Three apps. One change lives here. A brand or customer sees a Staff desk
 * when that module is checked on.
 *
 * Marketing site: the three company sites, plus Pavilion and Business Rocket customers.
 * AuraFlux customers do not get a marketing site.
 *
 * Customer portal: Pavilion customers, AuraFlux (brand and customers), and a
 * Business Rocket customer only when the portal module is on (the two active clients).
 */

declare const APPS: readonly [{
    readonly id: "staff";
    readonly label: "Staff";
}, {
    readonly id: "marketing";
    readonly label: "Marketing site";
}, {
    readonly id: "portal";
    readonly label: "Customer portal";
}];
type AppId = (typeof APPS)[number]['id'];
/** PLAT-577 H1: RCG (robertcgregory.com) is the 4th holdco brand: its own Staff, no customers or portal. */
type ProductId = 'hskrg' | 'pavilion' | 'businessrocket' | 'auraflux' | 'rcg';
type StaffDesk = {
    id: string;
    label: string;
    /** Null means the desk is always on the bar. */
    moduleId: string | null;
};
/**
 * Shared Staff bar, in order. Do not rename or reorder per brand.
 * Messages is the brand mailbox inbox and one-off compose (always on, every Staff account).
 * It is not the member/parent portal notes feature. Campaigns stay on Outbound sequences.
 */
declare const STAFF_BAR: readonly StaffDesk[];
/** Bar desks after Home. Brand shells already render Home themselves. */
declare const STAFF_BAR_DESKS: readonly StaffDesk[];
/**
 * Company site Blog desk. Every brand Staff shows this.
 * Jobs is the only desk that is AuraFlux only.
 */
declare const BLOG_DESK: StaffDesk;
/** AuraFlux-only desk. Other Staffs do not grow a second bar for this. */
declare const AURAFLUX_JOBS_DESK: StaffDesk;
declare function visibleStaffBar(enabled: readonly string[] | 'all', product?: ProductId): StaffDesk[];
declare function marketingSiteApplies(product: ProductId, customer: boolean): boolean;
declare function portalApplies(input: {
    product: ProductId;
    customer: boolean;
    portalModuleOn: boolean;
}): boolean;
type StaffHomeDesk = {
    id: string;
    label: string;
    blurb: string;
    href: string;
};
type StaffHomeGroup = {
    id: string;
    label: string;
    blurb: string;
    desks: StaffHomeDesk[];
};
/** Home cards and the More menu. Same on every brand Staff. */
declare const STAFF_HOME: readonly StaffHomeGroup[];
/** Shared Home. Ads on Pavilion and Business Rocket. Video jobs on AuraFlux only. */
declare function staffHome(product: ProductId): StaffHomeGroup[];

type StaffShellPage = {
    label: string;
    href: string;
};
type StaffShellDesk = {
    id: string;
    label: string;
    blurb: string;
    /** Pages shown as tabs under the bar. The first one is where the desk opens. */
    pages: StaffShellPage[];
    /** Extra paths that belong to this desk (client workspace copies, sub-routes), compiled. */
    also: readonly RegExp[];
    /** Only owners see this desk (bar, Home and More). */
    ownerOnly: boolean;
};
type StaffShellGroup = {
    id: string;
    label: string;
    blurb: string;
    desks: StaffShellDesk[];
};
/** A desk only this brand has. It goes in the Brand tools group and, with onBar, on the bar before Analytics/Help. */
type StaffShellBrandDesk = {
    id: string;
    label: string;
    blurb: string;
    pages: StaffShellPage[];
    onBar?: boolean;
    /** Bar entry is gated on this module (same as the shared bar desks). */
    moduleId?: string | null;
    ownerOnly?: boolean;
    /** Extra paths, as RegExp sources (strings stay serializable from a server component). */
    also?: readonly string[];
};
/** Theme tokens. Any CSS color, including a brand var such as `var(--br-navy-dark)`. */
type StaffShellTheme = {
    /** Bar background and active tab text. */
    dark: string;
    /** "Brand Staff" eyebrow on the bar. */
    accent: string;
    /** Page background. */
    warm: string;
    /** Section bar and selected More item. */
    soft: string;
    line: string;
    ink: string;
    muted: string;
    /** Link color on Home cards and the section bar. */
    link: string;
    /** Optional font stack. Inherits the page font when left out. */
    font?: string;
};
type StaffShellBrand = {
    /** Brand id, e.g. businessrocket, pavilion, auraflux, rcg. Used only for keys and the brand switcher. */
    id: string;
    /** Short name, e.g. "Business Rocket". */
    label: string;
    /** Bar eyebrow. Defaults to "<label> Staff". */
    staffLabel?: string;
    siteUrl: string;
    theme: StaffShellTheme;
    /** Shared desk ids this brand never shows (e.g. 'ads' on AuraFlux). */
    hiddenDesks?: readonly string[];
    /** Shared desk ids to keep. When set, every other shared desk is hidden (a small brand like RCG). */
    onlyDesks?: readonly string[];
    /** Brand-only desks, in order. */
    brandDesks?: readonly StaffShellBrandDesk[];
    /** Page tabs that replace a shared desk's single page. */
    pages?: Readonly<Record<string, readonly StaffShellPage[]>>;
    /** Extra paths per desk id, as RegExp sources, e.g. '^/staff/clients/[^/]+/seo'. */
    also?: Readonly<Record<string, readonly string[]>>;
    /** Label overrides per desk id. Keep these rare: the point is the same names everywhere. */
    labels?: Readonly<Record<string, string>>;
    /**
     * Card text overrides per desk id (Home cards and the More menu), PLAT-871. For a brand where the
     * shared wording is untrue: RCG has no customers, operator phone lines or affiliate program, so
     * its cards say what the desk is for that brand. Unlisted desks keep the shared text.
     */
    blurbs?: Readonly<Record<string, string>>;
    /**
     * Shared bar desks this brand keeps off the bar (PLAT-871). The desk stays on Home and in More.
     * RCG keeps Customers off the bar: it has no customers, so the desk is an empty state.
     */
    offBar?: readonly string[];
    /**
     * Bar order for the shared bar desks (PLAT-871). Listed ids come first, in this order; the rest
     * keep the shared order after them. Home stays first; the brand's own desks, Analytics and Help stay last.
     */
    barOrder?: readonly string[];
    /** Where the Analytics desk lives. Defaults to /staff/analytics. */
    analyticsHref?: string;
    /** Turn the Analytics desk off for this brand entirely (it is on for every brand by default). */
    analytics?: false;
};
type StaffViewer = {
    /**
     * Brand owner. Owners see the Analytics desk. The brand decides who is an owner
     * (its analytics grant, Superadmin role, etc.); the Analytics page still checks its own grant.
     */
    owner: boolean;
    /** Staff modules that are on. 'all' (default) shows every desk. */
    modules?: readonly string[] | 'all';
};
type StaffShellModel = {
    brand: StaffShellBrand;
    staffLabel: string;
    /** Bar, in order, starting with Home. */
    bar: StaffShellDesk[];
    /** Home cards and the More menu, in order. */
    groups: StaffShellGroup[];
    /** Every desk the viewer can reach (Home excluded). */
    desks: StaffShellDesk[];
};
declare const STAFF_HOME_HREF = "/staff";
declare const STAFF_ANALYTICS_HREF = "/staff/analytics";
/**
 * Owners-only Analytics desk. On the bar in every brand, after the brand's own bar desks and
 * before Help, and on Home under Marketing. Sections and metrics are the analytics-workspace
 * package's job (PLAT-567), not the shell's.
 */
declare const ANALYTICS_DESK: StaffDesk & {
    blurb: string;
    href: string;
};
/**
 * The one shell every brand renders. Bar order: Home, the shared bar desks the brand keeps
 * (Customers, Social, Messages, Outbound sequences, SEO), the brand's own bar desks,
 * Analytics (owners), Help.
 */
declare function buildStaffShell(brand: StaffShellBrand, viewer: StaffViewer): StaffShellModel;
declare function isExternalHref(href: string): boolean;
/**
 * Which desk and page the URL is on. Longest match wins, so a client SEO path stays on SEO
 * and /staff/social/analytics stays on Social. Returns null on Home and on unknown paths.
 */
declare function locateStaffDesk(model: StaffShellModel, pathname: string, search?: string): {
    desk: StaffShellDesk;
    page: StaffShellPage;
} | null;
/** Active desk id for the bar: 'home' on /staff, the located desk elsewhere, null when unknown. */
declare function activeStaffDeskId(model: StaffShellModel, pathname: string, search?: string): string | null;
/**
 * Links for the /staff/marketing scorecard page: every other Marketing desk the viewer can open,
 * Analytics included for owners. Pavilion's Marketing page had none (PLAT-566).
 */
declare function marketingDeskLinks(model: StaffShellModel): StaffShellDesk[];
/** CSS custom properties for the shell root. Server-safe; spread into a style prop. */
declare function staffShellThemeVars(theme: StaffShellTheme): Record<string, string>;
/**
 * Built-in brand profiles. Brands may import these and override theme or add pages/also.
 * Colors point at each brand's own CSS vars (with today's values as fallback), so a Pavilion
 * school keeps its school colors.
 */
declare const BUSINESS_ROCKET_STAFF: StaffShellBrand;
declare const PAVILION_STAFF: StaffShellBrand;
declare const AURAFLUX_STAFF: StaffShellBrand;
/**
 * PLAT-577 H1: RCG (robertcgregory.com), the 4th holdco brand. Owners only (every RCG Staff user is
 * an owner). Rob turns desks on and off with module ids; the shell hides a desk whose module is off.
 * Moved here from robertcgregory lib/staff/rcg-brand.ts (same shape). RCG keeps its own on/off list,
 * sign-in face and desk adapters; the rcg.* module ids are registered in contracts by C1.
 */
declare const RCG_MODULE_DESK: Readonly<Record<string, string>>;
/** RCG's accepted defaults (PLAT-577, 11/29). RCG Staff passes its own list to rcgStaffBrand. */
declare const RCG_DEFAULT_MODULES: readonly string[];
/** The RCG profile for a module list. Desks whose module is off leave the bar, Home and More. */
declare function rcgStaffBrand(modules?: readonly string[]): StaffShellBrand;
declare const RCG_STAFF: StaffShellBrand;
declare const STAFF_SHELL_BRANDS: {
    readonly businessrocket: StaffShellBrand;
    readonly pavilion: StaffShellBrand;
    readonly auraflux: StaffShellBrand;
    readonly rcg: StaffShellBrand;
};

export { ANALYTICS_DESK, APPS, AURAFLUX_JOBS_DESK, AURAFLUX_STAFF, type AppId, BLOG_DESK, BUSINESS_ROCKET_STAFF, DEFAULT_HSKRG_ORIGIN, HOLDCO_BRAND_IDS, HOLDCO_BRAND_LABELS, type HoldcoBrandId, type HoldcoBrandItem, MUTE_NOTE_MAX, MUTE_NOTE_MIN, type MutedStaffNotification, PAVILION_STAFF, type ProductId, RCG_DEFAULT_MODULES, RCG_MODULE_DESK, RCG_STAFF, STAFF_ANALYTICS_HREF, STAFF_BAR, STAFF_BAR_DESKS, STAFF_COMMS_LABELS, STAFF_COMMS_PATHS, STAFF_FONT_SCALE_DEFAULT, STAFF_FONT_SCALE_VAR, STAFF_HOME, STAFF_HOME_HREF, STAFF_SHELL_BRANDS, STAFF_SHELL_CSS, STAFF_SHELL_STYLE_ID, STAFF_TEXT_FLOOR_REM, STAFF_TYPE_SCALE_CSS, STAFF_TYPE_SCALE_STYLE_ID, type StaffCommsLabelKey, type StaffDesk, type StaffHomeDesk, type StaffHomeGroup, type StaffNotification, type StaffNotificationMute, type StaffNotificationSource, type StaffShellBrand, type StaffShellBrandDesk, type StaffShellDesk, type StaffShellGroup, type StaffShellModel, type StaffShellPage, type StaffShellTheme, type StaffViewer, activeMuteFor, activeStaffDeskId, applyStaffNotificationMutes, buildStaffShell, createStaffNotificationMute, cronFailureNotifications, deskDiscrepancyNotifications, deskMorningReportLines, galleryLowNotifications, holdcoBrandSwitcherItems, isExternalHref, locateStaffDesk, marketingDeskLinks, marketingSiteApplies, muteIsCurrent, normalizeAlertText, portalApplies, rcgStaffBrand, seoAlertNotifications, shouldPingStaffNotification, socialGuardrailNotifications, sortStaffNotifications, staffAlertBannerText, staffAlertBannerWithMutes, staffHome, staffNotificationFingerprint, staffShellThemeVars, validateMuteInput, visibleStaffBar };
