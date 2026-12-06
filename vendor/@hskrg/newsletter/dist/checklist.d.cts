import { W as WritingBrandRules, P as PreflightChecklistRow, a as PreflightRequirement, b as WritingHooks, c as PreflightCatalogEntry } from './preflight-registry-DsvYM5g2.cjs';
export { N as NEWSLETTER_PREFLIGHT_TARGET, n as newsletterBrandRules, d as newsletterPreflightRegistry } from './preflight-registry-DsvYM5g2.cjs';

/**
 * PLAT-862 phase 3: the newsletter preflight checklist on every nurture drip step (and issue copy),
 * "what this will need" before Fill writes it, and Fix the gaps. Browser-safe (@hskrg/newsletter/checklist).
 *
 * Built only from what the writer and preflight already use: newsletterPreflightRegistry (the same
 * registry the drip Approve and the send gate run, with the image checks) and newsletterBrandRules.
 * Copy is checked as a template, the way drip Approve checks it (the footer is added at send), so
 * recipient checks never show here.
 */

/** Every newsletter check as plain data (title, group, how to pass, manual fix, ladder labels). */
declare function newsletterPreflightCatalog(): PreflightCatalogEntry[];
type NewsletterCopy = {
    id?: string;
    subject: string;
    body: string;
    html?: string;
    fromName?: string;
};
/** The checklist for one drip step or issue, live (what Approve runs on the copy). */
declare function newsletterCopyChecklist(copy: NewsletterCopy, brand?: WritingBrandRules | null): Promise<PreflightChecklistRow[]>;
/** "What this will need" before Fill / Compose: every check in plain words, plus the brand's terms and voice. */
declare function newsletterCopyRequirements(brand?: WritingBrandRules | null): PreflightRequirement[];
/**
 * Fix the gaps on one drip step or issue: only the red checks, each down its ladder. Code repairs
 * (dashes, first person, merge-tag fallbacks, banned-term sentences, alt text) run anywhere; a server
 * passes hooks.rewrite (the drip writer). Never saves.
 */
declare function newsletterFixGaps(copy: NewsletterCopy, opts?: {
    brand?: WritingBrandRules | null;
    only?: readonly string[];
    hooks?: WritingHooks;
}): Promise<{
    changes: {
        html?: string | undefined;
        body?: string | undefined;
        subject?: string | undefined;
    };
    applied: string[];
    fixed: string[];
    remaining: {
        id: string;
        title: string;
        reason: string;
        howToPass: string;
    }[];
}>;

export { type NewsletterCopy, newsletterCopyChecklist, newsletterCopyRequirements, newsletterFixGaps, newsletterPreflightCatalog };
