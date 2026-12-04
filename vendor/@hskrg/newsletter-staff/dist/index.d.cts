import * as react_jsx_runtime from 'react/jsx-runtime';

type WritingBannedHit = {
    term: string;
    excerpt: string;
};
/**
 * A banned wording as plain data, so a brand can send one spec to the server gate and to a desk's
 * live checklist. `source` is a RegExp source matched as a whole word (never inside a longer word);
 * `flags` may add "i". `replace` is the rewording for this shape ($1.. are the source's groups);
 * a pattern without it only finds.
 */
type WritingBanPattern = {
    term: string;
    source: string;
    flags?: string;
    replace?: string;
};
type WritingBrandRules = {
    /** Words or names that must never appear (brand kit generation.bannedTerms, house phrases). */
    bannedTerms?: readonly string[];
    /** 'i' = first person singular only (RCG). */
    voice?: 'i' | 'we';
    /** The brand's marketing ban finder (Pavilion: findBannedPavilionMarketingTerms). */
    marketingBan?: ((text: string) => WritingBannedHit[]) | null;
    /**
     * The brand's own rewording for a marketingBan hit that keeps the sentence's meaning (in code, no
     * writer). Returns the text unchanged where it has no rewording. When set, the marketing-ban repair
     * rewords first and drops only the sentences that still have a hit.
     */
    marketingBanRewrite?: ((text: string) => string) | null;
    /**
     * The fewest words a body may keep after a drop-sentences repair. Set to stop a repair from
     * passing an email that lost the sentence carrying its message: a drop that would leave fewer is
     * not applied and the item is held for a person. Off when not set (only an empty body is refused).
     */
    minWordsAfterDrop?: number;
    /**
     * PLAT-814: this brand never greets "Hi there,": a filled message with no first name opens with a
     * plain "Hello," instead. Off by default ("Hi there," is a normal greeting; a bare "there," never is).
     */
    requireFirstName?: boolean;
    /** Off for desks that do not follow the house dash rule. Default on. */
    dashes?: boolean;
    /**
     * P3b: hosts whose pictures count as confirmed (the brand gallery, its storage, its site). Set to
     * turn on image.gallery-confirmed for pictures in the copy; picture libraries are always allowed.
     */
    imageHosts?: readonly string[];
};

/** The brand's writing rules as the host passes them (kit banned terms, voice). JSON only. */
type NewsletterPreflightBrand = {
    bannedTerms?: string[];
    voice?: 'i' | 'we';
    imageHosts?: string[];
    /** Banned wordings as plain data (the gate's own patterns), so the live row uses the gate's matcher. */
    banPatterns?: WritingBanPattern[];
    /** The fewest words a body may keep after a drop repair (the gate's number). */
    minWordsAfterDrop?: number;
} | null | undefined;
declare function newsletterRulesFor(brand: NewsletterPreflightBrand): WritingBrandRules;
type StepCopy = {
    subject: string;
    body: string;
    bodyHtml?: string | null;
};
/** The live checklist on one drip step. */
declare function NewsletterStepChecklist(props: {
    step: StepCopy;
    brand?: NewsletterPreflightBrand;
    onFix: (patch: Partial<StepCopy>) => void;
    title?: string;
}): react_jsx_runtime.JSX.Element;
/** "What this will need" above the steps, before "Write emails for me". */
declare function NewsletterRequirements(props: {
    brand?: NewsletterPreflightBrand;
}): react_jsx_runtime.JSX.Element;

type NewsletterFetcher = (input: string, init?: RequestInit) => Promise<Response>;
/**
 * PLAT-871: the "Send test to me" row under one email. The address is shown, never posted: the
 * host decides where the test goes (the signed-in user's own address).
 */
declare function SelfTestRow({ index, email, mailReady, sending, disabled, note, onSend, }: {
    index: number;
    email: string;
    mailReady: boolean;
    sending: boolean;
    disabled: boolean;
    note?: {
        ok: boolean;
        text: string;
    };
    onSend: () => void;
}): react_jsx_runtime.JSX.Element;
declare function NewsletterStaff({ endpoint, fetcher, intro, analyticsHref, preflightBrand, initialTab, selfTest, activeSaveLabel, }: {
    endpoint: string;
    fetcher?: NewsletterFetcher;
    intro?: string;
    /**
     * PLAT-468 slice 9: the Analytics tab links to the host's analytics workspace (its own scoped
     * page, with the nurture preset). Omit it to hide the tab.
     */
    analyticsHref?: string;
    /** PLAT-862: the brand's writing rules (kit banned terms, voice) for the step checklist. */
    preflightBrand?: NewsletterPreflightBrand;
    /** PLAT-871: the tab the desk opens on (the host opens Campaigns right after it makes a sequence). */
    initialTab?: 'overview' | 'subscribers' | 'campaigns';
    /**
     * PLAT-871: "Send test to me". When set, every email shows a button that posts
     * { action: 'sendTestToMe', campaignId, stepIndex, subject, body } with the copy in the form.
     * The host sends it to the signed-in user's own address only (this `email` is shown, never
     * posted) and needs no subscriber. Omit it and nothing changes.
     */
    selfTest?: {
        email: string;
    };
    /** PLAT-871: the Save button's label while "Sending is on" is ticked, e.g. "Save as active". */
    activeSaveLabel?: string;
}): react_jsx_runtime.JSX.Element;

/** True for a same-origin path or an absolute http(s) URL. Anything else is dropped. */
declare function safeAnalyticsHref(href: string | null | undefined): string | null;
declare function NewsletterAnalyticsLink({ href, className }: {
    href: string;
    className?: string;
}): react_jsx_runtime.JSX.Element | null;

/** Match send-path wrap: plain → br; existing tags / bodyHtml kept; bare https linked. */
declare function bodyToEmailFragment(body: string, bodyHtml?: string | null): string;
/**
 * Full document for iframe srcDoc: inbox chrome + rendered creative/body.
 */
declare function buildEmailPreviewDocument(opts: {
    subject?: string;
    fromLabel?: string;
    toLabel?: string;
    body: string;
    bodyHtml?: string | null;
}): string;
type EmailHtmlPreviewProps = {
    subject?: string;
    fromLabel?: string;
    toLabel?: string;
    body: string;
    bodyHtml?: string | null;
    title?: string;
    minHeight?: number;
    className?: string;
    defaultOpen?: boolean;
};
/** Visual email preview: rendered HTML creative in an iframe, not plain text. */
declare function EmailHtmlPreview({ subject, fromLabel, toLabel, body, bodyHtml, title, minHeight, className, defaultOpen, }: EmailHtmlPreviewProps): react_jsx_runtime.JSX.Element;

export { EmailHtmlPreview, type EmailHtmlPreviewProps, NewsletterAnalyticsLink, type NewsletterFetcher, type NewsletterPreflightBrand, NewsletterRequirements, NewsletterStaff, NewsletterStepChecklist, SelfTestRow, bodyToEmailFragment, buildEmailPreviewDocument, newsletterRulesFor, safeAnalyticsHref };
