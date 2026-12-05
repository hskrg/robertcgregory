import * as react_jsx_runtime from 'react/jsx-runtime';
import { ReactNode } from 'react';

type OutboundFetcher = (input: string, init?: RequestInit) => Promise<Response>;
type OutboundStaffProps = {
    /** Brand route, for example /api/staff/outbound or a full AuraFlux API URL. */
    endpoint: string;
    fetcher?: OutboundFetcher;
    intro?: string;
    databaseLabel?: string;
    mailboxHint?: string;
    /** Plain-text signature field hint. Brand adapters override Pavilion defaults. */
    signaturePlaceholder?: string;
    /**
     * Optional Partner Discovery panel (Affiliate / partnership prospects).
     * When set, a Partners tab appears under Outbound.
     */
    partnersPanel?: ReactNode;
    /** Deep link used when partnersPanel is omitted. */
    partnersHref?: string;
};
declare function OutboundStaff({ endpoint, fetcher, intro, databaseLabel, mailboxHint, signaturePlaceholder, partnersPanel, partnersHref, }: OutboundStaffProps): react_jsx_runtime.JSX.Element;

type BrandMessagesProps = {
    /** Brand mail route, for example /api/staff/workspace/mail. Must read and send as the brand mailbox. */
    endpoint: string;
    fetcher?: (input: string, init?: RequestInit) => Promise<Response>;
};
/** Brand Staff Messages: inbox list, thread view, reply, and compose-to-any-address from the brand mailbox. */
declare function BrandMessages({ endpoint, fetcher }: BrandMessagesProps): react_jsx_runtime.JSX.Element;

/** Brand Staff Focus Mode. Each Staff host is already one brand. No cross-brand mega-uploader. */
declare const OUTBOUND_BRAND_IDS: readonly ["auraflux", "pavilion", "businessrocket"];
type OutboundBrandId = (typeof OUTBOUND_BRAND_IDS)[number];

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

/** The brand's writing rules as the desk gets them (load: preflightBrand). JSON only. */
type OutboundPreflightBrand = {
    bannedTerms?: string[];
    voice?: 'i' | 'we';
    /** Banned wordings as plain data (the gate's own patterns), so the live row uses the gate's matcher. */
    banPatterns?: WritingBanPattern[];
    /** The fewest words a body may keep after a drop repair (the gate's number). */
    minWordsAfterDrop?: number;
} | null | undefined;
/** The rules the checks run with: the brand's when the desk sends them, else the house rules. */
declare function outboundRulesFor(brand: OutboundPreflightBrand, workspaceId?: string): WritingBrandRules;
type OutboundFix = {
    subject?: string;
    body?: string;
    message: string;
};
/** Fix the gaps on one variant: only the red ids. Returns the new copy (not saved) and a message. */
declare function fixOutboundGaps(copy: {
    subject: string;
    body: string;
    fromName?: string;
}, only: string[], brand: OutboundPreflightBrand, workspaceId?: string): Promise<OutboundFix>;
/** The live checklist on one step variant. */
declare function OutboundCopyChecklist(props: {
    subject: string;
    body: string;
    brand?: OutboundPreflightBrand;
    workspaceId?: string;
    title?: string;
    disabled?: boolean;
    /** PLAT-814: the mailbox From name (Focus), so Fix the gaps signs a touch with the name itself. */
    fromName?: string;
    /** Gets the fixed copy; the editor puts it in the form (never saved here). */
    onFix?: (fix: OutboundFix) => void;
}): react_jsx_runtime.JSX.Element | null;
/** "What this will need" for a step, before Compose / Fill writes it. */
declare function OutboundRequirements(props: {
    brand?: OutboundPreflightBrand;
    workspaceId?: string;
    defaultOpen?: boolean;
}): react_jsx_runtime.JSX.Element;

type Client = {
    get(path: string): Promise<Response>;
    post<T>(path: string, body: unknown): Promise<T>;
};
type FocusMailbox = {
    id: string;
    email: string;
    fromName: string;
    status: string;
};
type FocusModeProps = {
    api: Client;
    mailboxes: FocusMailbox[];
    valueProp?: string;
    lists: {
        name: string;
        count: number;
    }[];
    /** Live AF-pool contactable count (same source as Prospects row + fill summary). */
    poolNow?: number | null;
    /** Staff workspace id. Resolves brand for cheat sheet and AI context. */
    workspaceId?: string;
    onStatus: (msg: string) => void;
    /** PLAT-862: the brand's writing rules for the touch checklist. */
    preflightBrand?: OutboundPreflightBrand;
};
/** Messaging guardrails that flip with the active brand Staff. */
declare function BrandCheatSheet({ brand }: {
    brand: OutboundBrandId;
}): react_jsx_runtime.JSX.Element;
declare function FocusMode({ api, mailboxes, valueProp, lists, poolNow, workspaceId, onStatus, preflightBrand, }: FocusModeProps): react_jsx_runtime.JSX.Element;

/** Match send-path wrap: plain → br; existing tags kept; bare https linked. */
declare function bodyToEmailFragment(body: string, bodyHtml?: string | null): string;
/**
 * Full document for iframe srcDoc: inbox chrome + rendered creative/body.
 * Mirrors how outbound HTML mail is delivered (not a plain-text dump).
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

/**
 * The SMTP / preflight From display name.
 *
 * mailbox.fromName wins when it is a real person or brand name. If it is
 * missing or looks like an email, sends fall back to Settings "Sender
 * company" (the legal footer entity). That company field is not the From
 * name and must not be overwritten to change how a message is addressed.
 */
declare const OUTBOUND_FROM_NAME_MAX = 120;
type OutboundFromNameResult = {
    ok: true;
    value: string;
} | {
    ok: false;
    error: string;
};
declare function validateOutboundFromName(raw: unknown): OutboundFromNameResult;
/** mailbox.fromName first; otherwise Sender company. Empty if both are missing. */
declare function outboundFromDisplayName(fromName: string | null | undefined, senderCompany?: string | null): string;
type MailboxFromNameSave = {
    ok: true;
    value: string;
    body: {
        action: 'updateMailbox';
        mailboxId: string;
        fromName: string;
        reason: string;
    };
} | {
    ok: false;
    error: string;
};
declare function mailboxFromNameSaveBody(mailboxId: string, fromName: string): MailboxFromNameSave;

export { BrandCheatSheet, BrandMessages, type BrandMessagesProps, EmailHtmlPreview, type EmailHtmlPreviewProps, type FocusMailbox, FocusMode, type FocusModeProps, type MailboxFromNameSave, OUTBOUND_FROM_NAME_MAX, OutboundCopyChecklist, type OutboundFetcher, type OutboundFromNameResult, type OutboundPreflightBrand, OutboundRequirements, OutboundStaff, type OutboundStaffProps, bodyToEmailFragment, buildEmailPreviewDocument, fixOutboundGaps, mailboxFromNameSaveBody, outboundFromDisplayName, outboundRulesFor, validateOutboundFromName };
