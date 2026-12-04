import * as react_jsx_runtime from 'react/jsx-runtime';
import { ReactNode, ComponentType } from 'react';
import { StaffShellModel } from './index.cjs';

type StaffLinkComponent = ComponentType<{
    href: string;
    className?: string;
    children?: ReactNode;
}>;
/** The shell CSS, hoisted and deduped by React 19. Rendered by the Home and the chrome. */
declare function StaffShellStyles(): react_jsx_runtime.JSX.Element;
/**
 * The Staff type scale for a Staff layout that has its own chrome (PLAT-873). Render it once inside
 * the Staff layout, never in a root or public layout: while it is on the page the root font size is
 * var(--staff-font-scale, 112.5%). Layouts that render the shared shell do not need it.
 */
declare function StaffTypeScale(): react_jsx_runtime.JSX.Element;
declare const STAFF_HOME_LEAD = "What needs you first.\nEverything else is one click away below or under More.";
declare function StaffHome({ model, title, lead, needs, Link, }: {
    model: StaffShellModel;
    title?: string;
    lead?: ReactNode;
    /** Brand slot above the desk cards (Business Rocket's Needs-you panel, alerts). */
    needs?: ReactNode;
    /** next/link or any link component. Plain <a> by default. */
    Link?: StaffLinkComponent;
}): react_jsx_runtime.JSX.Element;

export { STAFF_HOME_LEAD, StaffHome, type StaffLinkComponent, StaffShellStyles, StaffTypeScale };
