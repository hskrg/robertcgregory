import * as react_jsx_runtime from 'react/jsx-runtime';

type HelpTopic = {
    id: string;
    title: string;
    steps: string[];
    open: string;
};
/** Same jobs on every brand Staff. Each app supplies the link for that desk. */
declare const HELP_TOPICS: HelpTopic[];
declare function HelpStaff({ links }: {
    links: Record<string, string>;
}): react_jsx_runtime.JSX.Element;

export { HELP_TOPICS, HelpStaff, type HelpTopic };
