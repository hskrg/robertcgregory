import * as react_jsx_runtime from 'react/jsx-runtime';
import { ReactNode } from 'react';

type StaffShellPage = {
    label: string;
    href: string;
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

type StaffBrandSwitchItem = {
    id: string;
    label: string;
    href: string;
    current: boolean;
};
type StaffShellChromeProps = {
    brand: StaffShellBrand;
    viewer: StaffViewer;
    pathname: string;
    search?: string;
    /** Email or name under the eyebrow. Null renders the signed-out bar (no desks). */
    person: string | null;
    /** Holdco brand switcher. Shown when it has more than one item. */
    brands?: readonly StaffBrandSwitchItem[];
    /** Soft navigation. Defaults to window.location.assign. */
    onNavigate?: (href: string) => void;
    /** Sign-out link (GET) ... */
    signOutHref?: string;
    /** ... or handler. */
    onSignOut?: () => void;
    /** Full-width content (Customers CRM). Defaults to on for /staff/customers. */
    wide?: boolean;
    /** Rendered between the section bar and the page (alert banner, chat alerts). */
    banner?: ReactNode;
    children?: ReactNode;
};
declare function StaffShellChrome({ brand, viewer, pathname, search, person, brands, onNavigate, signOutHref, onSignOut, wide, banner, children, }: StaffShellChromeProps): react_jsx_runtime.JSX.Element;

export { type StaffBrandSwitchItem, StaffShellChrome, type StaffShellChromeProps };
