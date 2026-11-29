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
declare const BLOG_INTERNAL_LINKS_MIN = 3;
/**
 * Internal link cap by post length: at least 3 always, 5 up to 1,000 words,
 * 8 over 1,000 words, and 10 over 2,000 words.
 */
declare function blogInternalLinksMax(wordCount: number): number;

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
/** Remove a top-level `#` heading at the very top of the body. The Title field is the only H1. */
declare function stripLeadingBlogH1(markdown: string): string;
type BlogEditorCheck = {
    id: 'title' | 'h1' | 'pillar' | 'table' | 'citations' | 'phrase' | 'secondary' | 'internal' | 'snippet' | 'opening' | 'headings' | 'faq' | 'length' | 'cta' | 'picture' | 'dashes';
    label: string;
    detail: string;
    ok: boolean;
};
/** Opening is every word from the top of the body until the first H2. The title field is the H1. */
declare function blogOpeningText(markdown: string): string;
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

export { BLOG_INTERNAL_LINKS_MIN, BLOG_PILLARS, type BlogEditorCheck, type BlogRuleInput, blogContentPublishProblems, blogDraftIsPublishReady, blogEditorChecks, blogInternalLinksMax, blogOpeningText, blogPublishProblems, stripLeadingBlogH1 };
