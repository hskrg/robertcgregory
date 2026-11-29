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
};
/** Messaging guardrails that flip with the active brand Staff. */
declare function BrandCheatSheet({ brand }: {
    brand: OutboundBrandId;
}): react_jsx_runtime.JSX.Element;
declare function FocusMode({ api, mailboxes, valueProp, lists, poolNow, workspaceId, onStatus, }: FocusModeProps): react_jsx_runtime.JSX.Element;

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

export { BrandCheatSheet, BrandMessages, type BrandMessagesProps, EmailHtmlPreview, type EmailHtmlPreviewProps, type FocusMailbox, FocusMode, type FocusModeProps, type OutboundFetcher, OutboundStaff, type OutboundStaffProps, bodyToEmailFragment, buildEmailPreviewDocument };
