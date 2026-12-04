"use client";

/**
 * RCG Marketing scorecard (PLAT-871 line 9): the shared @hskrg/marketing-ops-staff screen the other
 * brands use, for the one RCG org. End result only: I do the work on the SEO, Social and Blog desks.
 */
import { MarketingScorecardStaff } from "@hskrg/marketing-ops-staff/staff";

export const RCG_SCORECARD_INTRO = `My scorecard for robertcgregory.com: goals against what actually happened.
I do SEO on the SEO desk, posts on Social and the Blog. This page only reads the result.
A gray cell is a number I do not measure yet. RCG runs no ads.`;

export function RcgScorecard() {
  return <MarketingScorecardStaff endpoint="/api/staff/marketing/scorecard" intro={RCG_SCORECARD_INTRO} />;
}
