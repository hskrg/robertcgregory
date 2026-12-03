import { W as WritingBrandRules, P as PreflightChecklistRow, a as PreflightRequirement, b as WritingHooks, c as PreflightCatalogEntry } from './preflight-registry-DIXM9ADT.cjs';
export { O as OUTBOUND_PREFLIGHT_TARGET, o as outboundBrandRules, d as outboundPreflightRegistry } from './preflight-registry-DIXM9ADT.cjs';

/**
 * PLAT-862 phase 2: the outbound preflight checklist on every sequence step variant and Focus touch,
 * "what this will need" before Compose / Fill, and Fix the gaps. Browser-safe (@hskrg/outbound/checklist).
 *
 * Built only from what the generator and preflight already use: outboundPreflightRegistry (the same
 * registry preflightOutboundCopy and gateOutboundSend run) and outboundBrandRules. Copy is checked
 * the way Approve checks it (a template: the footer is added at send), so recipient checks never
 * show here.
 */

/** Every outbound check as plain data (title, group, how to pass, manual fix, ladder labels). */
declare function outboundPreflightCatalog(): PreflightCatalogEntry[];
type OutboundCopy = {
    id?: string;
    subject: string;
    body: string;
    fromName?: string;
};
/** The checklist for one step variant or Focus touch, live (what Approve and Start will run). */
declare function outboundCopyChecklist(copy: OutboundCopy, brand?: WritingBrandRules | null): Promise<PreflightChecklistRow[]>;
/** "What this will need" before Compose / Fill: every check, in plain words, plus the brand's banned terms. */
declare function outboundCopyRequirements(brand?: WritingBrandRules | null): PreflightRequirement[];
/**
 * Fix the gaps on one step variant or touch: only the red checks, each down its ladder. Code repairs
 * (dashes, first person, merge-tag fallbacks, banned-term sentences) run anywhere; a server passes
 * `hooks.rewrite` (the desk's Fill writer). Never saves.
 */
declare function outboundFixGaps(copy: OutboundCopy, opts?: {
    brand?: WritingBrandRules | null;
    only?: readonly string[];
    hooks?: WritingHooks;
}): Promise<{
    changes: {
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

export { type OutboundCopy, outboundCopyChecklist, outboundCopyRequirements, outboundFixGaps, outboundPreflightCatalog };
