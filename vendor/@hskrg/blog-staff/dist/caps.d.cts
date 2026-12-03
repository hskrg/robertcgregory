/**
 * Pure blog plan caps and the demo spend guard.
 * Cap numbers are not stored here. Callers pass the cap from Pavilion
 * `br-service-plans` (`blogMonthlyCap`). Null means unlimited.
 *
 * PLAT-687: the package ships no brand's demo workspace ids. A brand with named demo or listing
 * workspaces passes them as `demoWorkspaces` (Pavilion passes its own list). Ids that start with
 * `demo-` or `hskrg-test` are always demo.
 */
declare const DEMO_BLOG_SPEND_MESSAGE = "Demo workspaces do not generate blog drafts or images.";
declare const BLOG_CAP_UNCHECKED_MESSAGE = "Blog allowance could not be checked. Nothing was generated.";
type BlogCapPost = {
    date?: string | null;
    scheduledAt?: string | null;
    active?: boolean;
    publishStatus?: string | null;
};
/** Demo and fixture workspaces never call paid blog writers or image APIs. `demoWorkspaces` is the brand's own list (default none). */
declare function isDemoBlogWorkspace(workspaceId: string | null | undefined, demoWorkspaces?: readonly string[]): boolean;
/** Plain message when this workspace must not spend. Null when a real writer may run. */
declare function demoBlogSpendBlock(workspaceId: string | null | undefined, demoWorkspaces?: readonly string[]): string | null;
declare function blogCapBlockMessage(cap: number, used: number): string;
/** Null cap is unlimited. A number, including 0, is the plan limit. */
declare function blogCapAllows(cap: number | null | undefined, used: number, adding?: number): string | null;
/** Published, scheduled, or already pushed posts in the current America/New_York month. */
declare function blogPostsCountedThisMonth(posts: readonly BlogCapPost[], now?: Date): number;

export { BLOG_CAP_UNCHECKED_MESSAGE, type BlogCapPost, DEMO_BLOG_SPEND_MESSAGE, blogCapAllows, blogCapBlockMessage, blogPostsCountedThisMonth, demoBlogSpendBlock, isDemoBlogWorkspace };
