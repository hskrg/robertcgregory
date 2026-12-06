import * as react_jsx_runtime from 'react/jsx-runtime';
import { Ref } from 'react';

type MailFetcher = (input: string, init?: RequestInit) => Promise<Response>;
type WorkspaceMailboxProps = {
    /** The brand's one Messages route (handleWorkspaceMail). */
    endpoint: string;
    fetcher?: MailFetcher;
    title?: string;
    /** One line under the title, for example "Business Rocket brand mailbox". */
    intro?: string;
    /** Max total attachment size in MB (the server enforces it too). */
    maxAttachmentMb?: number;
};
/**
 * The SHMS PTO Staff inbox for every brand (PLAT-851): folders with unread counts, conversation list
 * (bold unread, sender, subject, snippet, time, star, attachment and outbound chips), the full thread
 * with our own sent replies, and one rich editor for New email, Reply, Reply all and Forward
 * (signature, grammar check, attachments, drafts). Reads the mailbox live through `endpoint`.
 */
declare function WorkspaceMailbox({ endpoint, fetcher, title, intro, maxAttachmentMb }: WorkspaceMailboxProps): react_jsx_runtime.JSX.Element;

/**
 * @hskrg/workspace-mail shared types (PLAT-851).
 * One shape for every mailbox, whether it is read through the Gmail API (Workspace OAuth)
 * or over IMAP/SMTP with an app password. The UI only ever sees these types.
 */
type MailAddress = {
    name?: string;
    address: string;
};
type MailFolderKind = 'inbox' | 'starred' | 'important' | 'sent' | 'drafts' | 'spam' | 'trash' | 'archive' | 'all' | 'user'
/** A folder that is not in the mailbox (BR portal member messages). */
 | 'virtual';
type MailFolder = {
    /** Provider folder id: a Gmail label id (INBOX, SENT, Label_12) or an IMAP path (INBOX, [Gmail]/Sent Mail). */
    id: string;
    name: string;
    kind: MailFolderKind;
    unread: number;
    total?: number;
};
type MailAttachmentMeta = {
    /** Opaque id the provider understands in getAttachment. */
    id: string;
    filename: string;
    mimeType: string;
    size: number;
};
type MailDirection = 'in' | 'out';
type MailMessage = {
    /** Provider message id (Gmail message id, or `<folder>:<uid>` for IMAP). */
    id: string;
    threadId: string;
    /** RFC 5322 Message-ID, with angle brackets. */
    messageId: string;
    inReplyTo: string | null;
    references: string[];
    from: MailAddress;
    to: MailAddress[];
    cc: MailAddress[];
    subject: string;
    /** ISO 8601. */
    date: string;
    snippet: string;
    text: string;
    html: string;
    unread: boolean;
    starred: boolean;
    draft: boolean;
    /** 'out' when the mailbox (or one of its aliases) sent it: our own replies. */
    direction: MailDirection;
    attachments: MailAttachmentMeta[];
};
type OutboundChip = {
    campaignId: string | null;
    campaignName: string | null;
    enrollmentId: string | null;
    enrollmentStatus: string | null;
    /** Zero-based step of the last campaign send to this person. */
    stepIndex: number | null;
    /** Latest reply classification: interested, not_now, auto_reply, unsubscribe... */
    classification: string | null;
    prospectEmail: string;
    prospectName: string | null;
    company: string | null;
};
type MailThreadSummary = {
    id: string;
    subject: string;
    snippet: string;
    date: string;
    /** Sender of the newest message. */
    from: MailAddress;
    participants: MailAddress[];
    messageCount: number;
    unread: boolean;
    starred: boolean;
    hasAttachments: boolean;
    /** True when the newest message is ours (a sent reply). */
    lastIsOurs: boolean;
    outbound?: OutboundChip | null;
};
type MailThread = {
    id: string;
    subject: string;
    messages: MailMessage[];
    outbound?: OutboundChip | null;
};
type OutgoingAttachment = {
    filename: string;
    mimeType: string;
    /** Standard (not url-safe) base64. */
    dataBase64: string;
};
type OutgoingMail = {
    to: MailAddress[];
    cc: MailAddress[];
    bcc: MailAddress[];
    subject: string;
    text: string;
    html: string;
    inReplyTo?: string | null;
    references?: string[];
    /** Provider thread to keep the reply in (Gmail threadId). */
    threadId?: string | null;
    attachments: OutgoingAttachment[];
    /** Extra headers, for example List-Unsubscribe on outbound-originated mail. */
    headers?: Record<string, string>;
    /** Message-ID to use; generated when empty. */
    messageId?: string;
};
type ListThreadsQuery = {
    folderId: string;
    search?: string;
    /** Opaque cursor from the previous page. */
    pageToken?: string | null;
    limit?: number;
};
type ListThreadsResult = {
    threads: MailThreadSummary[];
    nextPageToken: string | null;
};
type SendResult = {
    id: string;
    messageId: string;
    threadId?: string | null;
};
/**
 * Every brand mailbox speaks this. Providers read LIVE on each call (no DB copy), with their own
 * limits and timeouts. Thread operations act on every message in the thread.
 */
interface MailProvider {
    readonly kind: 'gmail' | 'imap';
    /** The mailbox address, lowercase. */
    readonly address: string;
    listFolders(): Promise<MailFolder[]>;
    listThreads(query: ListThreadsQuery): Promise<ListThreadsResult>;
    /** The whole conversation, both directions: inbound mail AND our sent replies, oldest first. */
    getThread(threadId: string): Promise<MailThread>;
    getAttachment(messageId: string, attachmentId: string): Promise<{
        data: Uint8Array;
        mimeType: string;
        filename: string;
    }>;
    send(mail: OutgoingMail): Promise<SendResult>;
    saveDraft(mail: OutgoingMail, draftId?: string | null): Promise<{
        draftId: string;
    }>;
    deleteDraft(draftId: string): Promise<void>;
    setRead(threadId: string, read: boolean): Promise<void>;
    setStarred(threadId: string, starred: boolean): Promise<void>;
    archive(threadId: string): Promise<void>;
    moveToFolder(threadId: string, folderId: string): Promise<void>;
    trash(threadId: string): Promise<void>;
    createFolder(name: string): Promise<MailFolder>;
    /**
     * False when a reply in this thread does NOT go out through the mailbox (a virtual folder such as
     * BR portal member messages): no outbound gate, no daily cap, no Sent log, no quote appended.
     */
    sendsThroughMailbox?(threadId: string | null): boolean;
}
/** Human labels for reply classes (the outbound classifier's ids). */
declare const REPLY_CLASS_LABELS: Readonly<Record<string, string>>;

declare function MailBody({ text, html }: {
    text: string;
    html: string;
}): react_jsx_runtime.JSX.Element;
type ThreadViewProps = {
    thread: MailThread;
    mailbox: string;
    onReply?: (m: MailMessage, mode: 'reply' | 'replyAll' | 'forward') => void;
    onAttachment?: (m: MailMessage, attachmentId: string, filename: string) => void;
    /** Which messages start expanded; default: unread ones plus the newest. */
    initiallyExpanded?: string[];
};
/** One conversation, both directions: inbound mail and OUR sent replies ("You"), oldest first. */
declare function ThreadView({ thread, mailbox, onReply, onAttachment, initiallyExpanded }: ThreadViewProps): react_jsx_runtime.JSX.Element;

type RichEditorHandle = {
    getHtml: () => string;
    setHtml: (html: string) => void;
    insertHtml: (html: string) => void;
    focus: () => void;
    /** Text blocks for grammar check, and a way to write corrected text back without losing formatting. */
    textBlocks: () => {
        text: string;
        apply: (next: string) => void;
    };
};
type Props = {
    initialHtml?: string;
    placeholder?: string;
    minHeight?: string;
    onChange?: (html: string) => void;
    handleRef?: Ref<RichEditorHandle>;
    ariaLabel?: string;
};
/**
 * Rich text editor (contentEditable) with the toolbar people expect in a mailbox: bold, italic,
 * underline, strike, font size, text color, bullets, numbers, quote, link, clear formatting, undo.
 */
declare function RichEditor({ initialHtml, placeholder, minHeight, onChange, handleRef, ariaLabel }: Props): react_jsx_runtime.JSX.Element;

type WritingBannedHit = {
    term: string;
    excerpt: string;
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

/**
 * PLAT-862 (Rob 12/3, a requirement): the preflight checklist every producing desk shows on every
 * item, like the blog editor's "Before this can publish" card. Framework-neutral: this file turns a
 * check registry (the SAME registry the generators self-check against and preflight runs) plus the
 * item's stored record and/or a live run into rows; ./ui renders them.
 *
 * No rule text lives here: every row's words come from the registered check (title, howToPass,
 * manualFix, ladder labels) and every state from a real run (live or the stored record).
 */

/** The groups a checklist is laid out in, in this order. */
declare const PREFLIGHT_GROUPS: readonly ["Copy", "Media", "Channel rules", "Schedule", "Brand voice", "Compliance"];
type PreflightGroup = (typeof PREFLIGHT_GROUPS)[number];
/**
 * pass / fail, pending = applies but not measured yet (no record, changed since, or a fact that is
 * only measured later), not_applicable = skipped because it does not apply to this item.
 */
type PreflightRowState = 'pass' | 'fail' | 'pending' | 'not_applicable';
type PreflightRetryLine = {
    n: number;
    /** What the retry changed (the ladder step label). */
    changed: string;
    /** fixed = the check passed after this retry; failed = it still failed; skipped = no generator option. */
    outcome: 'fixed' | 'failed' | 'skipped';
    reason?: string;
};
type PreflightChecklistRow = {
    id: string;
    version: number;
    title: string;
    group: PreflightGroup;
    state: PreflightRowState;
    /** Where the state came from: this browser's live run, the stored preflight, or neither. */
    source: 'live' | 'record' | 'stale-record' | 'none';
    measured: string | number | boolean | null;
    limit: string | number | null;
    /** Plain words, measured against the limit (fail), or why it is not checked yet. */
    reason: string;
    howToPass: string;
    manualFix: string;
    retries: PreflightRetryLine[];
};

type MailDraftCopy = {
    subject: string;
    html: string;
};
type MailDraftFix = {
    subject?: string;
    html?: string;
    message: string;
};
/** The house writing rules (the outbound defaults) unless the host passes a brand's. */
declare function mailRules(rules?: WritingBrandRules | null): WritingBrandRules;
/** The checklist for the draft as the recipient will read it (the signature is added at send). */
declare function mailComposeChecklist(d: MailDraftCopy, opts?: {
    signature?: string;
    fromName?: string;
    rules?: WritingBrandRules | null;
}): Promise<PreflightChecklistRow[]>;
/**
 * Fix the gaps: only the failing checks, on the draft text alone. Returns new subject and body HTML
 * for the editor and a plain message. Pure text work: no network, no send, no schedule, no save.
 */
declare function mailFixGaps(d: MailDraftCopy, only: readonly string[], opts?: {
    fromName?: string;
    rules?: WritingBrandRules | null;
}): Promise<MailDraftFix>;
/** Put a fix into the compose state: the subject only (the body goes to the editor). Everything else is kept as is. */
declare function applyMailFix<C extends {
    subject: string;
    dirty?: boolean;
}>(compose: C, fix: Pick<MailDraftFix, 'subject' | 'html'>): C;
/** The live checklist under the editor. `onFix` gets new draft text only. */
declare function MailComposeChecklist(props: {
    subject: string;
    html: string;
    signature?: string;
    fromName?: string;
    rules?: WritingBrandRules | null;
    onFix?: (fix: MailDraftFix) => void;
    /** Rows to show before the first live check (tests, server render). */
    initialRows?: PreflightChecklistRow[];
}): react_jsx_runtime.JSX.Element | null;

type ChipView = {
    key: string;
    label: string;
    tone: 'campaign' | 'step' | 'good' | 'warn' | 'muted' | 'bad';
};
declare function classificationLabel(cls: string | null | undefined): string | null;
/** The chips a thread (or list row) shows for an outbound conversation, in order. */
declare function outboundChips(chip: OutboundChip | null | undefined, opts?: {
    withStatus?: boolean;
}): ChipView[];

declare const ui: {
    readonly shell: "hskrg-mail space-y-3 text-[var(--mail-ink,var(--social-ink,#1a1a1a))]";
    readonly card: "rounded-xl border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-surface,#ffffff)]";
    readonly pane: "min-h-0 rounded-xl border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-surface,#ffffff)]";
    readonly input: "w-full rounded-lg border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-surface,#ffffff)] px-3 py-2 text-sm text-[var(--mail-ink,var(--social-ink,#1a1a1a))] outline-none focus:border-[var(--mail-accent,var(--social-accent,#0f172a))]";
    readonly bareInput: "min-w-0 flex-1 bg-transparent px-1 py-1.5 text-sm outline-none";
    readonly primary: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--mail-accent,var(--social-accent,#0f172a))] px-3 py-1.5 text-sm font-semibold text-[var(--mail-on-accent,#ffffff)] hover:opacity-90 disabled:opacity-50";
    readonly secondary: "inline-flex items-center gap-1.5 rounded-lg border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-surface,#ffffff)] px-3 py-1.5 text-sm font-semibold hover:bg-[var(--mail-soft,var(--social-soft,#f3f4f6))] disabled:opacity-50";
    readonly small: "inline-flex items-center gap-1 rounded-md border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-surface,#ffffff)] px-2 py-1 text-xs font-semibold hover:bg-[var(--mail-soft,var(--social-soft,#f3f4f6))] disabled:opacity-50";
    readonly tool: "inline-flex h-7 min-w-7 items-center justify-center rounded px-1.5 text-xs font-semibold hover:bg-[var(--mail-soft,var(--social-soft,#f3f4f6))]";
    readonly link: "text-xs font-semibold text-[var(--mail-accent,var(--social-accent,#0f172a))] underline";
    readonly muted: "text-[var(--mail-muted,var(--social-muted,#5a6070))]";
    readonly folderOn: "flex w-full items-center justify-between gap-2 rounded-md bg-[var(--mail-accent-soft,var(--social-soft,#eef2f7))] px-2.5 py-1.5 text-left text-sm font-semibold text-[var(--mail-accent,var(--social-accent,#0f172a))]";
    readonly folderOff: "flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-sm hover:bg-[var(--mail-soft,var(--social-soft,#f3f4f6))]";
    readonly badgeOn: "min-w-5 shrink-0 rounded-full bg-[var(--mail-accent,var(--social-accent,#0f172a))] px-1.5 py-0.5 text-center text-xs font-bold tabular-nums text-[var(--mail-on-accent,#ffffff)]";
    readonly badgeOff: "min-w-5 shrink-0 rounded-full bg-[var(--mail-accent-soft,var(--social-soft,#eef2f7))] px-1.5 py-0.5 text-center text-xs font-bold tabular-nums text-[var(--mail-accent,var(--social-accent,#0f172a))]";
    readonly rowOn: "group flex w-full gap-2 border-b border-l-2 border-[var(--mail-line,var(--social-line,#e5e7eb))] border-l-[var(--mail-accent,var(--social-accent,#0f172a))] bg-[var(--mail-accent-soft,var(--social-soft,#eef2f7))] px-3 py-2.5 text-left";
    readonly rowOff: "group flex w-full gap-2 border-b border-l-2 border-[var(--mail-line,var(--social-line,#e5e7eb))] border-l-transparent px-3 py-2.5 text-left hover:bg-[var(--mail-soft,var(--social-soft,#f3f4f6))]";
    readonly notice: "whitespace-pre-line rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900";
    readonly error: "whitespace-pre-line rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950";
    readonly sectionLabel: "px-2.5 pb-1 pt-3 text-xs font-bold uppercase tracking-wide text-[var(--mail-muted,var(--social-muted,#5a6070))]";
    readonly ourMessage: "rounded-lg border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-out-bg,var(--mail-soft,#f7f8fa))]";
    readonly theirMessage: "rounded-lg border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-surface,#ffffff)]";
};
/** Short list time: 3:41 PM today, Dec 2 this year, 11/16/25 older. */
declare function listTime(iso: string, now?: Date): string;
declare function fullTime(iso: string): string;
declare function fileSize(bytes: number): string;

/**
 * Pure mail helpers shared by the UI, the providers and the handler (no Node or React imports).
 */

/** Parse one `Name <a@b.c>` or bare `a@b.c`. */
declare function parseAddress(raw: string): MailAddress | null;
/** Split an address list on commas/semicolons that are not inside quotes or angle brackets. */
declare function parseAddressList(raw: string | string[] | null | undefined): MailAddress[];
declare function displayAddress(a: MailAddress | null | undefined): string;
declare function normalizeMessageId(id: string | null | undefined): string;
declare function normalizeSubject(subject: string | null | undefined): string;
declare function replySubject(subject: string): string;
declare function forwardSubject(subject: string): string;
declare function textToHtml(text: string): string;
declare function htmlToText(html: string): string;
/** Strip active content from inbound HTML before it goes in the sandboxed reading iframe. */
declare function sanitizeEmailHtml(html: string): string;
/** Allow-list sanitizer for HTML the editor produces (what we send). */
declare function sanitizeComposeHtml(html: string): string;
/** Signature as HTML: plain-text signatures become lines; HTML signatures pass through sanitized. */
declare function signatureHtml(signature: string): string;
/** Append the signature once (never twice when the body already ends with it). */
declare function applySignatureHtml(bodyHtml: string, signature: string, include: boolean): string;
/** "On <date>, <who> wrote:" quote block of the message being replied to. */
declare function quoteForReply(m: Pick<MailMessage, 'from' | 'date' | 'html' | 'text'>): string;
declare function forwardBlock(m: Pick<MailMessage, 'from' | 'to' | 'cc' | 'date' | 'subject' | 'html' | 'text'>): string;
type ReplyMode = 'reply' | 'replyAll' | 'forward';
/** Who a reply goes to. Replying to our own sent message goes back to its recipients. */
declare function replyRecipients(target: Pick<MailMessage, 'from' | 'to' | 'cc' | 'direction'>, mailbox: string, mode: ReplyMode, aliases?: string[]): {
    to: MailAddress[];
    cc: MailAddress[];
};
type Assemblable = Pick<MailMessage, 'id' | 'messageId' | 'inReplyTo' | 'references' | 'subject' | 'from' | 'to' | 'cc' | 'date'> & {
    threadId?: string;
};
/**
 * Group loose messages (inbox AND sent folder) into conversations. Links by Message-ID /
 * In-Reply-To / References first, then by normalized subject plus the outside counterparty,
 * so a reply we sent from another client still lands in the right conversation.
 * Returns groups of the input messages, each sorted oldest first; groups sorted newest first.
 */
declare function assembleThreads<T extends Assemblable>(messages: T[], mailbox: string, aliases?: string[]): T[][];
declare function summarizeThread(thread: MailThread): MailThreadSummary;

export { type ChipView, type ListThreadsQuery, type ListThreadsResult, type MailAddress, type MailAttachmentMeta, MailBody, MailComposeChecklist, type MailDirection, type MailDraftCopy, type MailDraftFix, type MailFetcher, type MailFolder, type MailFolderKind, type MailMessage, type MailProvider, type MailThread, type MailThreadSummary, type OutboundChip, type OutgoingAttachment, type OutgoingMail, REPLY_CLASS_LABELS, RichEditor, type RichEditorHandle, type SendResult, ThreadView, type ThreadViewProps, WorkspaceMailbox, type WorkspaceMailboxProps, applyMailFix, applySignatureHtml, assembleThreads, classificationLabel, displayAddress, fileSize, forwardBlock, forwardSubject, fullTime, htmlToText, listTime, mailComposeChecklist, mailFixGaps, mailRules, ui as mailUi, normalizeMessageId, normalizeSubject, outboundChips, parseAddress, parseAddressList, quoteForReply, replyRecipients, replySubject, sanitizeComposeHtml, sanitizeEmailHtml, signatureHtml, summarizeThread, textToHtml };
