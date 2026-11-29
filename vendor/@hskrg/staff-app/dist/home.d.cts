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

export { STAFF_HOME_LEAD, StaffHome, type StaffLinkComponent, StaffShellStyles };
