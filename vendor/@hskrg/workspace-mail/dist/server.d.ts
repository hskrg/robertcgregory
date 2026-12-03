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

/**
 * Pure mail helpers shared by the UI, the providers and the handler (no Node or React imports).
 */

declare function bytesToBase64(bytes: Uint8Array): string;
declare function base64ToBytes(b64: string): Uint8Array;
declare function utf8ToBase64(text: string): string;
declare function base64UrlToUtf8(data: string): string;
declare function toBase64Url(text: string): string;
/** Parse one `Name <a@b.c>` or bare `a@b.c`. */
declare function parseAddress(raw: string): MailAddress | null;
/** Split an address list on commas/semicolons that are not inside quotes or angle brackets. */
declare function parseAddressList(raw: string | string[] | null | undefined): MailAddress[];
declare function formatAddress(a: MailAddress): string;
declare function displayAddress(a: MailAddress | null | undefined): string;
declare function shortName(a: MailAddress | null | undefined): string;
declare function normalizeMessageId(id: string | null | undefined): string;
declare function splitReferences(raw: string | string[] | null | undefined): string[];
declare function normalizeSubject(subject: string | null | undefined): string;
declare function replySubject(subject: string): string;
declare function forwardSubject(subject: string): string;
declare function newMessageId(fromAddress: string): string;
declare function escapeHtml(s: string): string;
declare function textToHtml(text: string): string;
declare function htmlToText(html: string): string;
/** Strip active content from inbound HTML before it goes in the sandboxed reading iframe. */
declare function sanitizeEmailHtml(html: string): string;
/** Allow-list sanitizer for HTML the editor produces (what we send). */
declare function sanitizeComposeHtml(html: string): string;
declare function snippetOf(text: string, max?: number): string;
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
/** Mark direction from the mailbox address and aliases: ours = 'out'. */
declare function directionFor(from: MailAddress | null | undefined, mailbox: string, aliases?: string[]): 'in' | 'out';
/**
 * Group loose messages (inbox AND sent folder) into conversations. Links by Message-ID /
 * In-Reply-To / References first, then by normalized subject plus the outside counterparty,
 * so a reply we sent from another client still lands in the right conversation.
 * Returns groups of the input messages, each sorted oldest first; groups sorted newest first.
 */
declare function assembleThreads<T extends Assemblable>(messages: T[], mailbox: string, aliases?: string[]): T[][];
/** Merge copies of one message seen in several folders (INBOX + All Mail, Sent + All Mail). */
declare function dedupeMessages<T extends Pick<MailMessage, 'id' | 'messageId'>>(messages: T[]): T[];
declare function summarizeThread(thread: MailThread): MailThreadSummary;
/** Outside people in a thread (not the mailbox), for the outbound lookup. */
declare function threadCounterparties(thread: Pick<MailThread, 'messages'>, mailbox: string, aliases?: string[]): string[];
declare function attachmentBytes(dataBase64: string): number;
declare function checkAttachments(mail: Pick<OutgoingMail, 'attachments'>, maxBytes?: number): string | null;
/**
 * RFC 5322 message: multipart/alternative (text + html), wrapped in multipart/mixed when there are
 * attachments. Used by the Gmail provider (raw send / drafts) and the IMAP provider (SMTP raw send
 * and the Drafts/Sent append), so every mailbox sends exactly the same bytes.
 */
declare function buildMime(mail: OutgoingMail, from: MailAddress, now?: Date): {
    raw: string;
    messageId: string;
};
declare function envelopeOf(mail: Pick<OutgoingMail, 'to' | 'cc' | 'bcc'>, from: string): {
    from: string;
    to: string[];
};
declare const EMAIL_RE: RegExp;

type FetchLike$1 = (input: string, init?: RequestInit) => Promise<Response>;
type GmailProviderOptions = {
    address: string;
    displayName?: string;
    aliases?: string[];
    /** A fresh OAuth access token with gmail.modify (and gmail.labels) scope. */
    getAccessToken: () => Promise<string>;
    fetch?: FetchLike$1;
    timeoutMs?: number;
    /** Threads per page (max 50). */
    pageSize?: number;
};
type GPart = {
    partId?: string;
    mimeType?: string;
    filename?: string;
    headers?: {
        name?: string;
        value?: string;
    }[];
    body?: {
        data?: string;
        attachmentId?: string;
        size?: number;
    };
    parts?: GPart[];
};
type GMessage = {
    id?: string;
    threadId?: string;
    snippet?: string;
    labelIds?: string[];
    internalDate?: string;
    payload?: GPart;
};
declare function parseGmailMessage(m: GMessage, mailbox: string, aliases?: string[], full?: boolean): MailMessage | null;
declare function createGmailProvider(opts: GmailProviderOptions): MailProvider;
/** SHMS order: Inbox, (virtual folders), Starred, Important, Sent, Drafts, Spam, Trash, Archive, then custom folders A-Z. */
declare function sortFolders(folders: MailFolder[]): MailFolder[];

type Addr = {
    name?: string;
    address?: string;
};
type ImapEnvelope = {
    date?: Date | string;
    subject?: string;
    messageId?: string;
    inReplyTo?: string;
    from?: Addr[];
    to?: Addr[];
    cc?: Addr[];
};
type ImapFetched = {
    uid: number;
    seq?: number;
    flags?: Set<string>;
    envelope?: ImapEnvelope;
    threadId?: string;
    internalDate?: Date | string;
    size?: number;
    source?: Uint8Array;
    headers?: Uint8Array;
    bodyStructure?: {
        childNodes?: unknown[];
        disposition?: string;
        type?: string;
    };
};
type ImapListEntry = {
    path: string;
    name: string;
    specialUse?: string;
    flags?: Set<string>;
    delimiter?: string;
};
type ImapSearch = Record<string, unknown>;
interface ImapClientLike {
    capabilities?: Map<string, unknown> | Set<string>;
    mailbox?: {
        exists?: number;
        uidNext?: number;
        path?: string;
    } | false;
    list(): Promise<ImapListEntry[]>;
    status(path: string, query: {
        messages?: boolean;
        unseen?: boolean;
    }): Promise<{
        messages?: number;
        unseen?: number;
    }>;
    getMailboxLock(path: string, opts?: {
        readOnly?: boolean;
    }): Promise<{
        release: () => void;
    }>;
    fetch(range: string | number[], query: Record<string, unknown>, opts?: {
        uid?: boolean;
    }): AsyncIterable<ImapFetched>;
    search(query: ImapSearch, opts?: {
        uid?: boolean;
    }): Promise<number[] | false>;
    messageFlagsAdd(range: string | number[], flags: string[], opts?: {
        uid?: boolean;
    }): Promise<unknown>;
    messageFlagsRemove(range: string | number[], flags: string[], opts?: {
        uid?: boolean;
    }): Promise<unknown>;
    messageMove(range: string | number[], destination: string, opts?: {
        uid?: boolean;
    }): Promise<unknown>;
    messageCopy(range: string | number[], destination: string, opts?: {
        uid?: boolean;
    }): Promise<unknown>;
    messageDelete(range: string | number[], opts?: {
        uid?: boolean;
    }): Promise<unknown>;
    mailboxCreate(path: string): Promise<{
        path?: string;
    } | unknown>;
    append(path: string, content: string | Uint8Array, flags?: string[], date?: Date): Promise<{
        uid?: number;
    } | false | unknown>;
    logout(): Promise<unknown>;
}
type ParsedMailLike = {
    messageId?: string;
    inReplyTo?: string;
    references?: string | string[];
    subject?: string;
    date?: Date;
    from?: {
        value?: Addr[];
    };
    to?: {
        value?: Addr[];
    } | {
        value?: Addr[];
    }[];
    cc?: {
        value?: Addr[];
    } | {
        value?: Addr[];
    }[];
    text?: string;
    html?: string | false;
    attachments?: {
        filename?: string;
        contentType?: string;
        size?: number;
        content?: Uint8Array;
        contentDisposition?: string;
        related?: boolean;
    }[];
};
type ImapProviderOptions = {
    address: string;
    displayName?: string;
    aliases?: string[];
    /** Open and log in a fresh IMAP session (ImapFlow: new ImapFlow({...}); await client.connect()). */
    connect: () => Promise<ImapClientLike>;
    /** mailparser simpleParser. */
    parse: (source: Uint8Array) => Promise<ParsedMailLike>;
    /** Send raw RFC 5322 through the mailbox SMTP login (nodemailer: sendMail({ envelope, raw })). */
    smtpSend: (input: {
        raw: string;
        envelope: {
            from: string;
            to: string[];
        };
        messageId: string;
    }) => Promise<void>;
    /** Copy sent mail into the Sent folder. Gmail SMTP does this itself, so leave false for Gmail. */
    appendSent?: boolean;
    /** Gmail IMAP extensions (X-GM-THRID, X-GM-RAW). Detected from capabilities when omitted. */
    gmail?: boolean;
    limits?: {
        /** Messages scanned per folder page (default 60). */
        window?: number;
        /** Messages loaded in one thread (default 40). */
        threadMessages?: number;
        /** How far back a non-Gmail thread looks (default 365 days). */
        threadDays?: number;
        /** Whole-request timeout (default 25 s). */
        timeoutMs?: number;
        /** Skip bodies bigger than this (default 8 MB). */
        maxSourceBytes?: number;
        /** Per-folder STATUS (unread count) cap (default 4 s). */
        statusTimeoutMs?: number;
    };
    now?: () => Date;
};
/** Message id `<b64url(path)>.<uid>`; thread id `g.<X-GM-THRID>` or `s.<b64url(json [subject, peer])>`. */
declare function imapMessageId(path: string, uid: number): string;
declare function parseImapMessageId(id: string): {
    path: string;
    uid: number;
} | null;
declare function subjectThreadId(subject: string, peer: string): string;
declare function createImapProvider(opts: ImapProviderOptions): MailProvider;

type Row = Record<string, unknown>;
type SqlQuery = (text: string, params: unknown[]) => Promise<{
    rows: Row[];
}>;
type OutboundTables = {
    prospects: string;
    enrollments: string;
    campaigns: string;
    messages: string;
};
type OutboundContext = OutboundChip & {
    unreadInboundIds: string[];
};
/**
 * One query for a batch of addresses: the prospect, its most relevant enrollment (live first, then
 * newest send), the last campaign step we sent, and the latest inbound reply classification.
 */
declare function createOutboundLookup(opts: {
    query: SqlQuery;
    tables: OutboundTables;
    workspaceId: string;
}): {
    many: (emails: string[]) => Promise<Map<string, OutboundContext>>;
    /** The first matching person in a thread (thread counterparties, in order). */
    forThread(emails: string[]): Promise<OutboundContext | null>;
};
declare function mapContextRow(r: Row): OutboundContext;
/** The client-safe chip (drops row ids). */
declare function toChip(ctx: OutboundContext | null): OutboundChip | null;
type OutboundStoreHooks = {
    workspaceId: string;
    mailbox: {
        id: string;
        email: string;
        status?: string | null;
        dailyCap?: number | null;
    };
    /** store.sentTodayByMailbox */
    sentTodayByMailbox: (ids: string[]) => Promise<Map<string, number>>;
    /** The hard per-mailbox cap (contracts mailboxCapLimit). */
    capLimit: (email: string) => number;
    /** store.recordOutbound: the Sent log row that also counts toward the daily cap. */
    recordOutbound: (row: {
        workspaceId: string;
        campaignId: string | null;
        enrollmentId: string | null;
        mailboxId: string;
        messageId: string;
        inReplyTo: string | null;
        fromEmail: string;
        toEmail: string;
        subject: string;
        body: string;
        stepIndex: null;
        variantIndex: null;
        source: string;
    }) => Promise<void>;
    /** store.setEnrollmentStatus: 'replied' stops follow-ups (only from active/paused/draft). */
    setEnrollmentStatus: (id: string, status: 'replied') => Promise<void>;
    /** store.markRead */
    markRead: (workspaceId: string, id: string, read: boolean) => Promise<void>;
};
type SendGateResult = {
    ok: true;
    remainingToday: number;
} | {
    ok: false;
    status: number;
    error: string;
};
/** Daily cap: the same rule as Outbound and the old Messages compose (planBrandMessageSend). */
declare function capGate(h: Pick<OutboundStoreHooks, 'mailbox' | 'sentTodayByMailbox' | 'capLimit'>, recipients: number): Promise<SendGateResult>;
/**
 * After a successful send: one Sent log row per recipient (counts toward the cap, source manual_gmail
 * so campaign 'sent' counts stay campaign-only), then, when the thread is an outbound conversation,
 * the existing reply hooks: enrollment -> replied (stops follow-ups) and the prospect's inbound rows read.
 */
declare function recordMessagesSend(h: OutboundStoreHooks, input: {
    mail: OutgoingMail;
    messageId: string;
    context: OutboundContext | null;
    replying: boolean;
}): Promise<void>;
/** The slice of @hskrg/outbound gateOutboundSend's answer we need. */
type OutboundGateAnswer = {
    ok: true;
    subject: string;
    body: string;
    repaired: boolean;
} | {
    ok: false;
    reason: string;
    howToPass?: string[];
};
/**
 * Run the brand's outbound send gate (footer, unsubscribe, banned terms, recipient rules) on the
 * part of a reply that WE wrote, before the quote is attached. A repaired footer is appended to the
 * HTML as text. Returns the mail to send, or the refusal with how to pass.
 */
declare function gateOutboundReply(mail: OutgoingMail, gate: (input: {
    subject: string;
    body: string;
}) => Promise<OutboundGateAnswer>): Promise<{
    ok: true;
    mail: OutgoingMail;
} | {
    ok: false;
    error: string;
    howToPass: string[];
}>;

type WorkspaceMailDeps = {
    /** Null when no mailbox is connected yet; status explains how to connect. */
    provider: MailProvider | null;
    /** Shown when provider is null. */
    setupHint?: string;
    /** 'gmail' (Workspace OAuth) or 'imap' (app password), for the header line. */
    mailboxLabel?: string;
    signature?: {
        get: () => Promise<string>;
        save?: (signature: string) => Promise<void>;
    };
    grammar?: (text: string) => Promise<{
        appliedText: string;
        editCount: number;
    }>;
    /** Daily cap and mailbox status, before every send. */
    sendGate?: (input: {
        recipients: MailAddress[];
        context: OutboundContext | null;
    }) => Promise<SendGateResult>;
    outbound?: {
        /** Campaign / step / classification for the people in a thread. */
        forThread: (emails: string[]) => Promise<OutboundContext | null>;
        /** Batch version for the conversation list chips. */
        many?: (emails: string[]) => Promise<Map<string, OutboundContext>>;
        /** Preflight on outbound-originated mail (footer, unsubscribe, banned terms). */
        gate?: (mail: OutgoingMail, context: OutboundContext) => Promise<{
            ok: true;
            mail: OutgoingMail;
        } | {
            ok: false;
            error: string;
            howToPass: string[];
        }>;
    };
    /** After a successful send: Sent log, mark replied, mark read (existing outbound hooks). */
    afterSend?: (input: {
        mail: OutgoingMail;
        messageId: string;
        context: OutboundContext | null;
        replying: boolean;
    }) => Promise<void>;
    /** Extra mailbox aliases that count as "us". */
    aliases?: string[];
    log?: (msg: string, err?: unknown) => void;
};
type WorkspaceMailRequest = {
    method: 'GET' | 'POST';
    query?: Record<string, string | undefined>;
    body?: unknown;
};
type WorkspaceMailResponse = {
    status: number;
    json: Record<string, unknown>;
} | {
    status: number;
    binary: {
        data: Uint8Array;
        mimeType: string;
        filename: string;
    };
};
/** Compose the outgoing mail for compose / reply / reply all / forward (quote attached server-side). */
declare function composeOutgoing(input: {
    mode: 'compose' | 'reply' | 'replyAll' | 'forward';
    mailbox: string;
    aliases?: string[];
    thread: MailThread | null;
    target: MailMessage | null;
    to: MailAddress[];
    cc: MailAddress[];
    bcc: MailAddress[];
    subject: string;
    html: string;
    signature: string;
    includeSignature: boolean;
    attachments: OutgoingAttachment[];
}): {
    mail: OutgoingMail;
    quote: string;
};
declare function handleWorkspaceMail(deps: WorkspaceMailDeps, req: WorkspaceMailRequest): Promise<WorkspaceMailResponse>;

/**
 * Sapling grammar check (SHMS PTO Staff's "Check grammar"), shared so every brand can turn it on
 * with SAPLING_API_KEY. Server-only: the key never reaches the browser. Keeps the text's line
 * structure so the editor can write fixes back without losing formatting.
 */
type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;
declare function createSaplingGrammar(opts: {
    apiKey: string;
    sessionId?: string;
    fetch?: FetchLike;
    timeoutMs?: number;
}): (text: string) => Promise<{
    appliedText: string;
    editCount: number;
}>;

type OutboundBrandMailbox = {
    id: string;
    email: string;
    fromName: string;
    status: 'active' | 'paused' | 'error';
    dailyCap: number;
    signature: string;
    imapHost: string;
};
type OutboundMailboxRuntime<M extends OutboundBrandMailbox = OutboundBrandMailbox> = {
    /** Active brand mailbox (with secret), else the first, else null. */
    mailbox: (workspaceId: string) => Promise<M | null>;
    provider: (mailbox: M) => MailProvider;
    query: SqlQuery;
    /** The brand's outbound table names (prospects, enrollments, campaigns, messages). */
    tables: OutboundTables;
    /** Header line, for example 'Google Workspace, app password'. */
    mailboxLabel?: string;
    store: Pick<OutboundStoreHooks, 'sentTodayByMailbox' | 'recordOutbound' | 'setEnrollmentStatus' | 'markRead'> & {
        saveSignature: (workspaceId: string, mailboxId: string, signature: string) => Promise<void>;
        loadSettings: (workspaceId: string) => Promise<{
            senderCompany: string;
            postalAddress: string;
        }>;
    };
    capLimit: (email: string) => number;
    unsubscribeUrl: (workspaceId: string, email: string) => string;
    complianceFooter: (input: {
        senderCompany: string;
        postalAddress: string;
        unsubscribeUrl: string;
    }) => string;
    listUnsubscribeHeaders: (url: string) => Record<string, string>;
    /** @hskrg/outbound gateOutboundSend with the brand's writing rules, reduced to its answer. */
    sendGate: (input: {
        workspaceId: string;
        id: string;
        subject: string;
        body: string;
        fromName: string;
        fromEmail: string;
        to: string;
        settings: {
            senderCompany: string;
            postalAddress: string;
        };
        unsubscribeUrl: string;
    }) => Promise<OutboundGateAnswer>;
    grammar?: (text: string) => Promise<{
        appliedText: string;
        editCount: number;
    }>;
    /** Extra brand refusal before any send (AuraFlux: the live-send gate). Null = allowed. */
    refuseSend?: (workspaceId: string, mailboxEmail: string) => Promise<string | null>;
    now?: () => number;
};
declare function createOutboundMailboxDeps<M extends OutboundBrandMailbox>(rt: OutboundMailboxRuntime<M>, workspaceId: string): Promise<WorkspaceMailDeps>;

type VirtualFolderSource = {
    /** Folder id; must start with 'v:' (for example 'v:members'). */
    id: string;
    name: string;
    /** Unread = conversations waiting on us. */
    unread: () => Promise<number>;
    /** Newest first. Thread ids must start with `${id}:`. */
    threads: (q: {
        search?: string;
        limit: number;
        offset: number;
    }) => Promise<{
        threads: MailThread[];
        more: boolean;
    }>;
    thread: (threadId: string) => Promise<MailThread>;
    /** Post our reply into the conversation (the source notifies the other side). */
    reply: (threadId: string, mail: OutgoingMail) => Promise<SendResult>;
    /** Optional: close / resolve the conversation. */
    archive?: (threadId: string) => Promise<void>;
};
declare function withVirtualFolders(base: MailProvider, sources: VirtualFolderSource[]): MailProvider;

export { EMAIL_RE, type GmailProviderOptions, type ImapClientLike, type ImapEnvelope, type ImapFetched, type ImapListEntry, type ImapProviderOptions, type ListThreadsQuery, type ListThreadsResult, type MailAddress, type MailAttachmentMeta, type MailDirection, type MailFolder, type MailFolderKind, type MailMessage, type MailProvider, type MailThread, type MailThreadSummary, type OutboundBrandMailbox, type OutboundChip, type OutboundContext, type OutboundGateAnswer, type OutboundMailboxRuntime, type OutboundStoreHooks, type OutboundTables, type OutgoingAttachment, type OutgoingMail, type ParsedMailLike, REPLY_CLASS_LABELS, type ReplyMode, type SendGateResult, type SendResult, type SqlQuery, type VirtualFolderSource, type WorkspaceMailDeps, type WorkspaceMailRequest, type WorkspaceMailResponse, applySignatureHtml, assembleThreads, attachmentBytes, base64ToBytes, base64UrlToUtf8, buildMime, bytesToBase64, capGate, checkAttachments, composeOutgoing, createGmailProvider, createImapProvider, createOutboundLookup, createOutboundMailboxDeps, createSaplingGrammar, dedupeMessages, directionFor, displayAddress, envelopeOf, escapeHtml, formatAddress, forwardBlock, forwardSubject, gateOutboundReply, handleWorkspaceMail, htmlToText, imapMessageId, mapContextRow, newMessageId, normalizeMessageId, normalizeSubject, parseAddress, parseAddressList, parseGmailMessage, parseImapMessageId, quoteForReply, recordMessagesSend, replyRecipients, replySubject, sanitizeComposeHtml, sanitizeEmailHtml, shortName, signatureHtml, snippetOf, sortFolders, splitReferences, subjectThreadId, summarizeThread, textToHtml, threadCounterparties, toBase64Url, toChip, utf8ToBase64, withVirtualFolders };
