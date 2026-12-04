import * as react_jsx_runtime from 'react/jsx-runtime';

type MarketingScorecardFetcher = (input: string, init?: RequestInit) => Promise<Response>;
type MarketingScorecardStaffProps = {
    /** Brand route, for example /api/staff/marketing/scorecard */
    endpoint: string;
    fetcher?: MarketingScorecardFetcher;
    intro?: string;
};
declare function MarketingScorecardStaff({ endpoint, fetcher, intro, }: MarketingScorecardStaffProps): react_jsx_runtime.JSX.Element;

export { type MarketingScorecardFetcher, MarketingScorecardStaff, type MarketingScorecardStaffProps };
