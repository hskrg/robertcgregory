import * as react_jsx_runtime from 'react/jsx-runtime';
import { ReactNode } from 'react';
import { RequiredCadenceSlot, AssetOriginCounts, socialPostChecklist } from '@hskrg/social/checklist';

/** Read-only summary of scripts/gallery-capture manifest.json files (PLAT-407). No writes. */
type GalleryManifestItem = {
    file: string;
    captured: string;
    kind?: string;
    surface?: string;
};
type GalleryManifest = {
    brand: string;
    tenant?: string;
    generated?: string;
    items: GalleryManifestItem[];
};

declare const SOCIAL_VISUAL_TYPES: readonly ["image", "carousel", "infographic", "video", "gif"];
type SocialVisualType = (typeof SOCIAL_VISUAL_TYPES)[number];
/** 1.91:1 is the LinkedIn link preview (1200x627). 4:3 is the gated Google Business canvas (SOCIAL_GBP_4X3). */
declare const SOCIAL_ASPECT_RATIOS: readonly ["1:1", "4:5", "9:16", "16:9", "1.91:1", "4:3"];
type SocialAspectRatio = (typeof SOCIAL_ASPECT_RATIOS)[number];
type SocialVideoStoryboard = {
    hookVisual: string;
    bodyVisual: string;
    captions: string;
    voiceover: string;
    /** Multi-scene beat sheet for the FFmpeg compositor. Optional for legacy drafts. */
    beats?: SocialVideoBeatSheet;
};
declare const SOCIAL_VIDEO_SCENE_SOURCES: readonly ["canva_asset", "portal_clip", "ai_gallery", "site_ui"];
type SocialVideoSceneSource = (typeof SOCIAL_VIDEO_SCENE_SOURCES)[number];
declare const SOCIAL_VIDEO_CAMERA_MOTIONS: readonly ["zoom-in", "pan-left", "static-ui"];
type SocialVideoCameraMotion = (typeof SOCIAL_VIDEO_CAMERA_MOTIONS)[number];
declare const SOCIAL_VIDEO_TRANSITIONS: readonly ["smoothleft", "wiperight", "slideup", "fade", "concat"];
type SocialVideoTransition = (typeof SOCIAL_VIDEO_TRANSITIONS)[number];
type SocialVideoScene = {
    /** Scene length in seconds. Shorts: 2.5 to 4.2. */
    duration: number;
    source: SocialVideoSceneSource;
    /** Library / gallery asset id when not a live portal route. */
    assetId?: string;
    /** Staff route for portal_clip scenes (e.g. /staff/social/queue). */
    portalRoute?: string;
    cameraMotion: SocialVideoCameraMotion;
    transitionIn: SocialVideoTransition;
    captionHighlightWords?: string[];
};
type SocialVideoBeatSheet = {
    scenes: SocialVideoScene[];
};
/** `imagePrompt` is always required: it is the post image, or the cover frame when the type is video. */
type SocialVisualSpec = {
    type: SocialVisualType;
    aspectRatio: SocialAspectRatio;
    concept: string;
    overlayText: string;
    imagePrompt: string;
    videoPrompt?: string;
    storyboard?: SocialVideoStoryboard;
};
type SocialPostDraft = {
    hook: string;
    body: string;
    cta: string;
    visual: SocialVisualSpec;
    hashtags: string[];
};

type StaffPostStatus = 'draft' | 'scheduled' | 'publishing' | 'published' | 'failed' | 'cancelled' | 'removed';
type StaffChannel = {
    id: string;
    label: string;
    /** Format ids the channel accepts (feed, carousel, story, reel, video, short). */
    formats: string[];
    /** Platform API approved and app credentials present. */
    available: boolean;
    connected: boolean;
    supportsPrivate?: boolean;
    /** Published posts can be deleted through the API. */
    canDelete?: boolean;
    captionMax?: number;
    /** YouTube needs a title. */
    needsTitle?: boolean;
    /** Approved posts go up by hand (Google Business until API posting is approved). */
    byHand?: boolean;
    /** False when this client does not use the channel. Staff shows Not applicable. */
    applicable?: boolean;
};
type StaffPostAi = {
    post?: SocialPostDraft;
    imageError?: string | null;
    /** AI image generation failed; Queue shows "Image failed, try New image". */
    needsImage?: boolean;
    imageSourceUrl?: string | null;
    /** Staff confirmed the Fill suggestion or picked from the gallery. */
    galleryConfirmed?: boolean;
    [key: string]: unknown;
};
/** Safe public screenshot from the brand / client gallery catalog. */
type StaffGalleryItem = {
    id: string;
    url: string;
    alt: string;
    page: string;
    group: string;
    keywords?: string[];
};
/**
 * PLAT-657: what listGallery returns. A plain list still works; the object form adds a notice
 * (for example "Media library unavailable") that the picker shows beside the other items.
 */
type StaffGalleryList = StaffGalleryItem[] | {
    items: StaffGalleryItem[];
    notice?: string;
};
/** PLAT-657: the items and the optional source notice from either listGallery shape. */
declare function galleryListParts(list: StaffGalleryList | null | undefined): {
    items: StaffGalleryItem[];
    notice?: string;
};
/** PLAT-636: one live post on one network. */
type StaffLiveLink = {
    channel: string;
    label?: string;
    url: string;
};
type StaffPost = {
    id: string;
    channel: string;
    format: string;
    caption: string;
    title?: string;
    linkUrl?: string;
    imageUrls: string[];
    videoUrl?: string;
    visibility?: 'public' | 'private';
    scheduledAt: string | null;
    status: StaffPostStatus;
    externalUrl?: string;
    /**
     * PLAT-636: live links per network (a post that went to several networks, or a Buffer link next
     * to a direct one). Each shows as View live. Omit to use externalUrl.
     */
    liveLinks?: StaffLiveLink[];
    /** PLAT-508: platform id when the app knows it ('' = none). Undefined = unknown. */
    externalId?: string;
    /** PLAT-508: verifier state (verified, no_link, not_found, mismatch). Falls back to ai.verify.state. */
    verifyState?: string;
    lastError?: string;
    approvedBy?: string;
    publishedAt?: string | null;
    postedByHand?: boolean;
    /**
     * Still has to go up by hand, whatever its status (the Google part of a post that published elsewhere).
     * Omit to mean: scheduled on a by-hand channel. PLAT-637: when set, it decides alone (false = Buffer or
     * the API sends it, so no copy-and-post card).
     */
    byHandPending?: boolean;
    /** Stored media source tag (PLAT-387 ledger). AI posts keep syntheticMedia=true. */
    mediaSource?: 'gallery' | 'flippa' | 'video' | 'stock' | 'ai';
    ai?: StaffPostAi | null;
    /**
     * PLAT-862: the server found the stored preflight record was made for other content (its own
     * fingerprint check). The checklist then shows a live check. Omit when unknown: the record is trusted.
     */
    preflightStale?: boolean;
};
type YoutubeStaffSave = {
    title: string;
    hook: string;
    body: string;
    cta: string;
    chapters: Array<{
        at: string;
        label: string;
    }>;
    tags: string[];
    categoryId: string;
    visibility: 'public' | 'private';
    format: 'short' | 'video';
    thumbnailUrl: string;
    thumbnailBytes?: number;
    thumbnailWidth?: number;
    thumbnailHeight?: number;
    scheduledAt: string | null;
    scheduleChanged: boolean;
    durationSeconds?: number;
};
type YoutubeRegenerateField = 'title' | 'hook' | 'chapters' | 'tags';
type YoutubeRegenerateResult = {
    title?: string;
    hook?: string;
    chapters?: Array<{
        at: string;
        label: string;
    }>;
    tags?: string[];
};
type StaffPostInput = {
    id?: string;
    channel: string;
    format: string;
    caption: string;
    title?: string;
    linkUrl?: string;
    imageUrls: string[];
    videoUrl?: string;
    visibility?: 'public' | 'private';
    scheduledAt: string | null;
    /** App asset ids behind imageUrls, when the app stores media by id. */
    mediaAssetIds?: string[];
    ai?: StaffPostAi | null;
};
type StaffAiDraft = {
    caption: string;
    linkUrl: string;
    imageUrls: string[];
    mediaAssetIds?: string[];
    ai: StaffPostAi;
    warning?: string;
};
type PublishNowResult = {
    ok: boolean;
    error?: string;
    retryInMinutes?: number | null;
    /** What happened, when it is not an immediate send (for example queued for the next publisher run). */
    note?: string;
};
/**
 * Exact publish spec for one channel, format and media kind (PLAT-476). The brand server builds
 * these from @hskrg/social staffMediaSpecs (the CREATIVE_PRESETS registry) and returns them
 * from load(). Staff draws the publish preview from them; nothing here is a second size table.
 */
type StaffMediaSpec = {
    channel: string;
    format: string;
    kind: 'image' | 'video';
    label: string;
    width: number;
    height: number;
    accept: Array<{
        width: number;
        height: number;
    }>;
    safeZone: {
        top: number;
        bottom: number;
        left: number;
        right: number;
        note: string;
    };
    source: string;
    captionMax: number;
    /** Set when the networks in a joined channel cannot share one size. */
    error?: string;
};
/** Where an uploaded or picked image goes. The server conforms it to that channel's exact size. */
type StaffConformTarget = {
    channel: string;
    format: string;
    /** auto keeps, or scales a near miss; crop and pad are the operator's choice on a real mismatch. */
    mode?: 'auto' | 'crop' | 'pad';
    linkUrl?: string;
};
/** Stored image after the strict conform. `note` says what changed (empty when it already matched). */
type StaffConformedImage = {
    url: string;
    assetId?: string;
    note?: string;
    width?: number;
    height?: number;
};
/** Unsplash result for the Find image panel (PLAT-475). No key, no API URL. */
type StaffUnsplashResult = {
    id: string;
    thumb: string;
    width: number;
    height: number;
    alt: string;
    photographer: string;
    profileUrl: string;
    photoUrl: string;
};
/** Saved with the post in ai.imageCredit. */
type StaffImageCredit = {
    source: 'unsplash';
    photoId: string;
    photographer: string;
    profileUrl: string;
    photoUrl: string;
};
/** One Publish now / Republish now (or other Staff action) in ai.publishLog (PLAT-481). */
type StaffPublishLogEntry = {
    at: string;
    actor: string;
    action: string;
    reason?: string;
    result?: 'ok' | 'failed' | 'refused';
    detail?: string;
};
/**
 * What each Staff app implements. Required: load, saveDraft, approve. Optional functions turn
 * their buttons on (modules fit the build).
 */
/** Active approved kit used for AI Write / Fill on this workspace. */
type StaffBrandKitSummary = {
    title: string;
    brandName: string;
};
/** Required cadence occupancy for the Fill window (per platform × kind). */
type StaffCadenceRow = {
    channel: string;
    kind: 'feed' | 'short' | 'video';
    required: number;
    filled: number;
    open: number;
    /** Open cells skipped because the channel already posts that day. */
    blocked?: number;
    /** PLAT-631: no connected, healthy account for this channel, so it has no open slots. */
    notConnected?: boolean;
    /** PLAT-631: drafts on this channel dated in the past (Fill moves them to open days first). */
    pastDrafts?: number;
    /** PLAT-631: drafts on this channel with no date (Fill gives them open days first). */
    undatedDrafts?: number;
    /** PLAT-652: open slots Fill skipped and is waiting on (backed off until the reason changes). */
    fillSkipped?: number;
    /** PLAT-652: why, in one line (shown once under the panel, not logged every tick). */
    fillSkipNote?: string;
};
/** This month's target versus booked for one channel and format (PLAT-422). */
type StaffCadenceMonthRow = {
    channel: string;
    kind: 'feed' | 'short' | 'video';
    target: number;
    booked: number;
    gap: number;
    over: number;
};
type StaffCadenceSnapshot = {
    windowWeeks: number;
    rows: StaffCadenceRow[];
    /** YYYY-MM for `monthly`. Set by brands on the per channel cadence. */
    month?: string;
    monthly?: StaffCadenceMonthRow[];
};
/** Token health on a connected channel (Staff Accounts). Never includes secrets. */
/** `degraded` (PLAT-529): the last check could not reach the provider; still connected, retried next run. */
type SocialTokenHealth = 'ok' | 'expiring' | 'expired' | 'revoked' | 'error' | 'degraded';
/** One channel row on the Accounts tab. */
type SocialAccountRow = {
    channel: string;
    label: string;
    /** The platform API for this channel is approved. */
    available: boolean;
    /** Staff can start the sign-in flow now. */
    canConnect: boolean;
    /** False when this client does not use the channel. Shown as Not applicable. */
    applicable?: boolean;
    /** Connected (or errored) account, when there is one. */
    account?: {
        label: string;
        status: 'connected' | 'error';
        connectedBy?: string;
        lastError?: string;
        health?: SocialTokenHealth;
        /** ISO expiry, when known. */
        expiresAt?: string | null;
        /** ISO last health check. */
        lastCheckedAt?: string | null;
        /** Staff badge text (OK, Expires in N days, …). */
        healthLabel?: string;
        /** PLAT-529 columns: ISO time of the last failure, its HTTP status, and the last passing check. */
        lastErrorAt?: string | null;
        lastErrorHttp?: number | null;
        lastOkAt?: string | null;
        /** PLAT-546: replaces the expiry date text, e.g. "Never expires" for a Meta system-user token. */
        expiryNote?: string;
        /** PLAT-527: refresh-token expiry (TikTok, LinkedIn partner refresh), ISO. */
        refreshExpiresAt?: string | null;
        /** PLAT-527: true when a refresh token is stored (LinkedIn "Reconnect by" uses the refresh expiry). */
        hasRefreshToken?: boolean;
        /** PLAT-527: the brand's reconnect deadline, ISO (wins over the derived one). */
        reconnectBy?: string | null;
    } | null;
    /**
     * PLAT-546 item 7: Buffer owns this channel for this workspace. Accounts shows only the Buffer
     * connection; a leftover direct row is hidden (no badge, no Reconnect) and never counts toward
     * the reconnect banner. Brands set `account: null` too.
     */
    bufferOwned?: boolean;
    /** Posts for this channel go up by hand until it is connected. */
    byHand?: boolean;
    /** Short plain-language note shown under the channel name. */
    note?: string;
    /** Part of the Meta family (Facebook, Instagram). Shows the Meta token paste. */
    meta?: boolean;
};
/** A sign-in that returned several Pages or channels and needs one chosen. */
type SocialPendingPick = {
    id: string;
    channel: string;
    title: string;
    options: Array<{
        id: string;
        label: string;
        detail?: string;
    }>;
};
type SocialAccountsData = {
    accounts: SocialAccountRow[];
    pending: SocialPendingPick[];
    /** Longer how-to for the tab. Shown behind an info control, not on the page. */
    help?: string;
    /** True when any connected account is expired or revoked. Desk shows a red banner. */
    needsReconnect?: boolean;
    /** PLAT-529: one-line reason under the reconnect banner (socialConnectionsBannerText). */
    bannerDetail?: string | null;
};
type SocialInboxThread = {
    id: string;
    channel: string;
    subject: string;
    status: string;
    at?: string;
};
type SocialInboxData = {
    threads: SocialInboxThread[];
    /** Plain-language reason the inbox is empty. */
    emptyNote?: string;
    note?: string;
};
type SocialLibraryAsset = {
    id: string;
    name: string;
    url: string;
    kind?: 'image' | 'video';
    /** ISO time when the file was created or added to Library. */
    createdAt?: string;
};
type SocialLibraryData = {
    assets: SocialLibraryAsset[];
    /** File upload is available. Otherwise only registering a public link is. */
    canUpload?: boolean;
};
type SocialStaffApi = {
    load(): Promise<{
        workspaceId: string;
        channels: StaffChannel[];
        posts: StaffPost[];
        notice?: string;
        /** Focus brand kit for this workspace (copy, colors, CTAs). */
        brandKit?: StaffBrandKitSummary | null;
        /** Which Google Business Profile location to open for by-hand posts. */
        gbpLocationNote?: string;
        /** Slots open / filled against the brand cadence plan (next N weeks). */
        cadence?: StaffCadenceSnapshot | null;
        /** Monthly post cap for this workspace. Omit or null when unlimited. */
        usage?: {
            used: number;
            cap: number;
        } | null;
        /**
         * PLAT-861 soft voice caps: this month's voice characters vs the cap (the platform's
         * GET /api/staff/social/tts/cap). `canApprove` is true only for the owner.
         */
        voiceCap?: StaffVoiceCap | null;
        /** Exact publish specs per channel and format, for the publish preview (PLAT-476). */
        mediaSpecs?: StaffMediaSpec[];
        /**
         * PLAT-862: the brand's social preflight rules (the same SocialPreflightBrand the server's
         * preflight uses, JSON only). With them the checklist runs the brand checks live too; without
         * them those rows wait for the server's preflight.
         */
        preflightBrand?: StaffPreflightBrand | null;
        /**
         * PLAT-862 phase 9: the brand's own checks (outside the shared registry) as plain data, from
         * preflightCatalog(brandChecks) in @hskrg/preflight, so they show as checklist rows too.
         */
        preflightExtraChecks?: StaffPreflightCatalogEntry[];
    }>;
    /**
     * PLAT-861: Rob's "Approve over cap" (owner only): an extra voice allowance for this brand and
     * month (default +6,000 characters). Waiting renders go on within the hour.
     */
    approveVoiceOverage?(input: {
        chars?: number;
    }): Promise<{
        line?: string;
    } | void>;
    /** Create (no id) or update a draft. Returns the draft id. */
    saveDraft(input: StaffPostInput): Promise<{
        id: string;
    }>;
    /** Draft or failed post to scheduled. Edits apply first when given. */
    approve(id: string, edits?: {
        caption: string;
        scheduledAt: string;
    }): Promise<void>;
    /** Scheduled post: new text or time, stays scheduled. Defaults to approve with edits. */
    reschedule?(id: string, edits: {
        caption: string;
        scheduledAt: string;
    }): Promise<void>;
    /** Save a YouTube draft or scheduled post. Keeps the schedule unless scheduleChanged. */
    saveYoutube?(id: string, fields: YoutubeStaffSave): Promise<void>;
    /** Redraft one field from the voiceover. Does not save. */
    regenerateYoutube?(id: string, field: YoutubeRegenerateField, durationSeconds?: number): Promise<YoutubeRegenerateResult>;
    /** Undo the latest logged edit on this post. */
    revertYoutube?(id: string): Promise<void>;
    /** Keep a scheduled post on its day without letting the publisher take it. */
    pauseYoutube?(id: string, paused: boolean): Promise<void>;
    /** Move a scheduled post back to draft and clear its time. */
    unscheduleYoutube?(id: string): Promise<void>;
    cancel?(id: string): Promise<void>;
    /**
     * PLAT-597: a cancelled post back to Drafts (approval cleared). When set, Queue shows a Cancelled tab
     * with Restore to draft; desks without it never show cancelled posts.
     */
    restoreDraft?(id: string): Promise<void>;
    /** PLAT-597: a scheduled post back to Drafts (approval cleared, it will not publish until approved again). */
    backToDraft?(id: string): Promise<void>;
    /**
     * PLAT-597: Make video again on a scheduled video post. The desk moves it back to Drafts and starts a new
     * render, so the new video is reviewed and approved before it publishes. Same result shape as generateVideo.
     */
    remakeVideo?(id: string): Promise<{
        status?: string;
    } | void>;
    discard?(id: string): Promise<void>;
    /**
     * Republish now: a failed post, or a scheduled one whose time passed without publishing. Drafts
     * are approved first (Staff no longer offers this on a draft). Staff always asks for a reason
     * (PLAT-481); the app logs it in ai.publishLog.
     */
    publishNow?(id: string, opts?: {
        reason: string;
    }): Promise<PublishNowResult>;
    /** PLAT-618: run preflight again on a post (with the desk's retries). */
    runPreflight?(id: string): Promise<void>;
    /**
     * PLAT-862 "Fix the gaps for me" on the server: the brand route calls socialFixGaps
     * (@hskrg/social/server) with its preflight hooks (writer rewrite, image swap through the image
     * source mix, video re-render) and returns the changed fields. It must NOT save the post; its one
     * write is the click's attempts on the stored record's causes (PLAT-876 appendFixGapsCauses). Without
     * it, the desk runs the code repairs (hashtags, emoji, trims, banned-word sentences) in the browser.
     */
    fixGaps?(id: string, input: {
        post: StaffFixGapsPost;
        only: string[];
    }): Promise<StaffFixGapsResult>;
    removePublished?(id: string): Promise<void>;
    markPostedByHand?(id: string): Promise<void>;
    newImage?(id: string, source: 'ai' | 'site' | 'gallery' | 'confirm', galleryUrl?: string): Promise<void>;
    /** Safe public gallery for this workspace (Staff picks before Approve on image posts). */
    listGallery?(): Promise<StaffGalleryList>;
    /** Use Make video to turn the script into a video, then approve. Photos alone can't post to YouTube, TikTok or Reels. */
    generateVideo?(id: string): Promise<{
        durationMs?: number;
        stretched?: boolean;
        status?: 'generating' | 'ready';
    } | void>;
    aiWrite?(input: {
        topic: string;
        channel: string;
        directionId?: string;
        presetId?: string;
    }): Promise<StaffAiDraft>;
    /**
     * Kit-driven drafts for open cadence slots only (rolling window).
     * Pass `channel` to fill only that network (shorts still create the full pack).
     * `mediaKind`: image = feed stills; video = Shorts/Reels pack + YouTube long-form.
     * `sprint`: month-ahead chunked fill (source monthly-sprint).
     */
    fillCalendar?(input?: {
        /** PLAT-496: the direction box's saved direction / preset, when the brand passes them. */
        directionId?: string;
        presetId?: string;
        channel?: string;
        mediaKind?: 'image' | 'video';
        sprint?: boolean;
        cursor?: number;
        chunkSize?: number;
    }): Promise<{
        drafted: number;
        skipped?: number;
        note: string;
        cursor?: number;
        remaining?: number;
        done?: boolean;
        planned?: number;
        source?: string;
    }>;
    /** Rejects or throws on an invalid URL; the link stays as typed. */
    withUtm?(url: string, channel: string): string | Promise<string>;
    accounts?(): Promise<SocialAccountsData>;
    /** Where to send the browser to sign in to a channel. */
    connectUrl?(channel: string): string | Promise<string>;
    /** Choose one Page or channel from a pending sign-in. */
    pick?(pendingId: string, optionId: string): Promise<{
        connected: string[];
    }>;
    disconnect?(channel: string): Promise<void>;
    /** Paste a Meta Business token instead of signing in. */
    connectMetaToken?(token: string): Promise<{
        connected: string[];
        pendingId?: string;
        note?: string;
    }>;
    /**
     * Owning-brand Staff. Stores the Buffer API key in the server vault (encrypted).
     * Never echo the key. Cutover stays off until a channel flag is turned on.
     */
    saveBufferConnection?(input: {
        owner: 'businessrocket' | 'pavilion' | 'auraflux' | 'rcg';
        organizationId: string;
        apiKey: string;
        channels: Array<{
            workspaceId: string;
            channel: 'tiktok' | 'google_business' | 'facebook' | 'instagram';
            bufferChannelId: string;
        }>;
    }): Promise<{
        connected: boolean;
        note: string;
    }>;
    /** Public map only. Channel ids are not secrets. Flags are included. The key is not. */
    bufferMap?(): Promise<{
        logins: Array<{
            owner: string;
            organizationId: string;
            blockers: string[];
            /** From GET /api/staff/social/buffer: key stored, last good Buffer call, plain warnings. */
            keyStored?: boolean;
            keySource?: 'db' | 'env';
            lastOkAt?: string | null;
            warnings?: string[];
            channels: Array<{
                label: string;
                workspaceId: string;
                channel: string;
                bufferChannelId: string;
                cutover: boolean;
            }>;
        }>;
    }>;
    syncBufferMap?(): Promise<{
        note: string;
    }>;
    /**
     * Per-channel Buffer switch for the owning brand's Staff. `dryRun: true` saves nothing and lists
     * which Scheduled posts would go to Buffer and when. `dryRun: false` saves and logs who and when.
     */
    switchBufferChannel?(input: {
        owner: string;
        workspaceId: string;
        channel: string;
        on: boolean;
        dryRun: boolean;
    }): Promise<{
        preview: Array<{
            id: string;
            from: string;
            to: string;
            overdue: boolean;
        }>;
    }>;
    inbox?(): Promise<SocialInboxData>;
    syncInbox?(): Promise<{
        note?: string;
    }>;
    replyInbox?(threadId: string, body: string): Promise<{
        note?: string;
        nextThreadId?: string | null;
    }>;
    listLibrary?(): Promise<SocialLibraryData>;
    /** Read-only gallery manifests (scripts/gallery-capture) plus files inside the dedupe window. */
    listGalleryManifests?(): Promise<{
        manifests: GalleryManifest[];
        recentlyUsed?: string[];
    }>;
    addLibraryUrl?(input: {
        name: string;
        url: string;
    }): Promise<{
        note?: string;
    }>;
    uploadLibraryFile?(file: File): Promise<{
        note?: string;
    }>;
    /**
     * Upload an image for the Write composer. Returns a public URL (and optional asset id).
     * Prefer this over paste-only Image URLs when the brand has storage.
     */
    uploadPostImage?(file: File, target?: StaffConformTarget): Promise<StaffConformedImage>;
    /**
     * Conform an image that is already attached (for example a Fill draft) to the channel's exact
     * size and store the result. Throws a StaffConformError on a real mismatch in auto mode.
     */
    conformImage?(input: StaffConformTarget & {
        url: string;
    }): Promise<StaffConformedImage>;
    /**
     * PLAT-548 Add caption: burn the brand headline band onto a picked image (no AI or paid calls).
     * `preview` returns a PNG data URL and stores nothing. Without it the captioned copy is stored
     * (the original kept); with `postId` the server also swaps it into the post and records it, so
     * Approve passes. Wire it to addCaptionToSocialPost / addCaptionToImageUrl in @hskrg/social/ai.
     */
    addCaption?(input: {
        postId?: string;
        imageUrl: string;
        headline: string;
        channel: string;
        format: string;
        preview?: boolean;
    }): Promise<{
        url?: string;
        previewUrl?: string;
        overlayText: string;
    }>;
    /**
     * PLAT-556 Refit to platform canvas: re-render the post's still framed on the exact channel
     * canvas (nothing cropped). Draft, failed and scheduled; time, copy and status unchanged.
     * Wire it to refitSocialPostImage in @hskrg/social/ai.
     */
    refitImage?(postId: string): Promise<{
        note?: string;
    }>;
    /**
     * PLAT-556 Replace image: upload a file already at the channel's exact size and swap it in as
     * is (no recrop). Draft, failed and scheduled; time, copy and status unchanged. Wire it to the
     * brand upload (no conform crop) plus replaceSocialPostImage in @hskrg/social/ai.
     */
    replaceImage?(postId: string, file: File): Promise<{
        note?: string;
    }>;
    /** Find image (Unsplash, server-side key). Absent when the app has no route for it. */
    findImage?: {
        search(input: {
            query: string;
            channel: string;
            format: string;
        }): Promise<{
            results: StaffUnsplashResult[];
            label: string;
        }>;
        pick(input: {
            photoId: string;
            channel: string;
            format: string;
        }): Promise<StaffConformedImage & {
            credit: StaffImageCredit;
            detail?: string;
            warning?: string;
        }>;
    };
};
type QueueView = 'draft' | 'needs_review' | 'scheduled' | 'overdue' | 'failed' | 'published' | 'cancelled';
/** PLAT-862: JSON form of the brand's social preflight rules (SocialPreflightBrand). */
type StaffPreflightBrand = Record<string, unknown> & {
    name?: string;
};
/** PLAT-862: the post as the checklist and Fix the gaps read it (form values, not saved). */
type StaffFixGapsPost = {
    id: string;
    channel: string;
    format: string;
    caption: string;
    title?: string;
    linkUrl?: string;
    imageUrls: string[];
    videoUrl?: string;
    scheduledAt?: string | null;
    status?: string;
};
type StaffFixGapsResult = {
    /** Only the fields that changed. Never saved by the server. */
    changes: Partial<Pick<StaffFixGapsPost, 'caption' | 'title' | 'linkUrl' | 'imageUrls' | 'videoUrl' | 'scheduledAt' | 'format'>> & {
        ai?: Record<string, unknown>;
    };
    applied: string[];
    fixed: string[];
    remaining: Array<{
        id: string;
        title: string;
        reason: string;
        howToPass: string;
    }>;
    /** Why only part of the fix ran (e.g. the server fix was not available). */
    note?: string;
};
/** PLAT-861: the desk / calendar header's voice usage vs the soft cap. */
type StaffVoiceCap = {
    month: string;
    used: number;
    /** Base cap plus approved grants. */
    cap: number;
    baseCap: number;
    /** Hard safety ceiling (2x the cap). */
    ceiling: number;
    /** A render waiting for approval (no voice spent). */
    pending?: {
        need: number;
        projected: number;
        asks: number;
        at: string;
    } | null;
    /** Plain line (voiceCapLine). */
    line: string;
    canApprove?: boolean;
};
/** PLAT-862: one check as plain data (PreflightCatalogEntry in @hskrg/preflight). */
type StaffPreflightCatalogEntry = {
    id: string;
    version: number;
    title: string;
    group: 'Copy' | 'Media' | 'Channel rules' | 'Schedule' | 'Brand voice' | 'Compliance';
    howToPass: string;
    manualFix: string;
    kinds: readonly string[];
    channels?: readonly string[];
    ladder: readonly string[];
};

/** Image feed cadence: Mon / Wed / Fri (ISO 1/3/5). GBP is Tue / Thu (2/week) via brandCadencePlan. */
declare const SOCIAL_POSTING_WEEKDAYS: readonly [1, 3, 5];
declare const SOCIAL_POSTING_HOUR = 9;
declare const SOCIAL_POSTING_MINUTE = 30;
/** Shorts / Reels cadence: Mon / Wed / Fri 9:30 (3 packs per week → 3 per platform). */
declare const SOCIAL_SHORT_WEEKDAYS: readonly [1, 3, 5];
/** YouTube long-form: Friday 11:00 (1 per week). */
declare const SOCIAL_LONG_FORM_WEEKDAYS: readonly [5];
declare const SOCIAL_LONG_FORM_HOUR = 11;
declare const SOCIAL_LONG_FORM_MINUTE = 0;
type CadencePolicy = {
    weekdays: readonly number[];
    hour: number;
    minute: number;
};
/** Resolve posting days/time from Staff format (feed vs short vs long-form video). */
declare function cadencePolicyForFormat(format?: string | null): CadencePolicy;
/** Normalize format for occupancy (YouTube short vs long-form stay distinct). */
declare function normalizeCadenceFormat(format?: string | null): string;
/** `datetime-local` wants local wall time, not UTC. */
declare function toLocalInput(value: Date | string): string;
/** ISO weekday 1 = Monday … 7 = Sunday. */
declare function isoWeekday(d: Date): number;
/** Next Mon / Wed / Fri at 9:30 local (skips “now” if already past that day’s slot). */
declare function nextCadenceSlot(now?: Date, format?: string | null): string;
/** @deprecated Use nextCadenceSlot. Kept for older imports. */
declare function nextMorningSlot(now?: Date): string;
/**
 * Snap a datetime-local value onto the posting cadence for this format.
 * Same calendar day if it is already a cadence day; otherwise the next cadence day.
 */
declare function snapToCadenceSlot(localValue: string, now?: Date, format?: string | null): string;
type CadenceSlot = {
    value: string;
    dayKey: string;
    label: string;
};
/** YYYY-MM-DD from a datetime-local value. */
declare function dayKeyFromLocal(localValue: string): string;
/** Next N cadence slots for this format (default 12). */
declare function listCadenceSlots(count?: number, now?: Date, format?: string | null): CadenceSlot[];
type CadenceOccupyOpts = {
    excludeId?: string;
    channel?: string;
    /** Picks the cadence days and time. It does not change occupancy: any format holds the day. */
    format?: string | null;
};
/**
 * Cadence days (YYYY-MM-DD, New York) this channel already has a post on: PLAT-642 shared rule
 * (@hskrg/contracts socialChannelDaysTaken, the same one Approve uses), any format, plus drafts.
 */
declare function occupiedCadenceDayKeys(posts: StaffPost[], opts?: CadenceOccupyOpts): Set<string>;
/**
 * PLAT-642: would Approve refuse this slot ("That channel already has a post that day.")? The same
 * function reviewGrokApproval calls, so the picker cannot drift from Approve.
 */
declare function approveRefusesSlot(posts: StaffPost[], localValue: string, opts?: CadenceOccupyOpts): boolean;
/**
 * Open cadence slots for this channel. A day is open when Approve would accept it and no draft on
 * the channel holds it; keepLocal (the post's current day) may override a draft, never Approve.
 */
declare function openCadenceSlots(posts: StaffPost[], opts?: CadenceOccupyOpts & {
    count?: number;
    now?: Date;
    keepLocal?: string;
}): CadenceSlot[];
/**
 * PLAT-642 health check: slots the picker offers that Approve would refuse. Always empty unless
 * the picker and Approve drift apart again; tests and the desk assert it.
 */
declare function pickerApproveDrift(posts: StaffPost[], opts?: CadenceOccupyOpts & {
    count?: number;
    now?: Date;
    keepLocal?: string;
}): CadenceSlot[];
/** First open slot for this channel+format, or the kept slot when it is still listed. */
declare function pickCadenceSlot(posts: StaffPost[], opts?: CadenceOccupyOpts & {
    keepLocal?: string | null;
    now?: Date;
}): string;
declare function formatWhen(iso: string | null | undefined): string;
declare const QUEUE_VIEWS: Array<[QueueView, string]>;
/** PLAT-597: the Queue tabs this desk can use. Cancelled needs Restore to draft, or it is hidden. */
declare function queueViewsFor(api: {
    restoreDraft?: unknown;
}): Array<[QueueView, string]>;
/** PLAT-597: the desk flagged this video as made before the latest render fix (ai.videoRenderOutdated). */
declare function videoRenderOutdated(post: Pick<StaffPost, 'ai' | 'videoUrl'>): boolean;
/** Scheduled time passed and it has not published (PLAT-481). Still listed under Scheduled too. */
declare function isOverdue(post: Pick<StaffPost, 'status' | 'scheduledAt'>, now?: Date): boolean;
/** "2h 5m late" for an overdue post. */
declare function lateBy(scheduledAt: string, now?: Date): string;
declare function inView(post: StaffPost, view: QueueView, now?: Date): boolean;
/**
 * Republish now for a failed post or an overdue scheduled one (PLAT-481, same rule as the Rob
 * Referrals desk). A draft is approved first with Approve; it is never published from here.
 */
/** PLAT-508: the verifier state on a post (verifyState, or ai.verify.state, or any per-network state). */
declare function postVerifyState(post: Pick<StaffPost, 'verifyState' | 'ai'>): string;
/**
 * Republish now for any post that did not publish (PLAT-508): failed, overdue, "Published (no
 * link)" (no platform id and no link) or not live per the verifier. A published post with a real
 * platform id is only offered once the verifier says it is missing, so it is never sent twice.
 */
declare function publishNowLabel(post: Pick<StaffPost, 'status' | 'scheduledAt'> & Partial<Pick<StaffPost, 'externalId' | 'externalUrl' | 'verifyState' | 'postedByHand' | 'ai'>>, now?: Date): string | null;
/** History entries from ai.publishLog, newest first. */
declare function publishHistory(post: Pick<StaffPost, 'ai'>): StaffPublishLogEntry[];
declare function historyLine(e: StaffPublishLogEntry): string;
/** The registry spec for a channel, format and kind, from load().mediaSpecs. */
declare function mediaSpecFor(specs: readonly StaffMediaSpec[] | null | undefined, channel: string, format: string, kind: 'image' | 'video'): StaffMediaSpec | null;
/** Exact size check for the preview (measured in the browser from the stored file). */
declare function exactForSpec(spec: Pick<StaffMediaSpec, 'width' | 'height' | 'accept'>, width: number, height: number): boolean;
/**
 * A conform reject the operator can fix with Crop to fill or Pad to fit. Apps throw it from
 * uploadPostImage / conformImage / findImage.pick so Write can offer those buttons.
 */
declare class StaffConformError extends Error {
    readonly canCropOrPad: boolean;
    constructor(message: string, canCropOrPad: boolean);
}
declare function canCropOrPad(err: unknown): boolean;
/** The caption only changes when the operator ticks Add photo credit (same rule as @hskrg/social withPhotoCredit). */
declare function captionWithCredit(caption: string, credit: {
    photographer: string;
} | null | undefined, add: boolean): string;
/**
 * Image + text vs Video lanes for Queue Media kind.
 * Shorts, Reels, long-form, and video-pending AI drafts are video; feed/carousel/story are image.
 */
declare function postMediaKind(post: StaffPost): 'image' | 'video';
declare function postMatchesMediaKind(post: StaffPost, kind: 'image' | 'video'): boolean;
/** True while a live Make video run owns the post. Stale locks do not block the UI. */
declare function isVideoGeneratingBusy(post: StaffPost, now?: number): boolean;
/**
 * Error under Make video from the latest generate attempt only.
 * Drops known pre-fix strings still sitting on draft rows.
 */
declare function displayVideoError(post: StaffPost): string | null;
/**
 * After POST returns `generating`, poll Queue until a fresh mp4 lands or videoError is set.
 * Keeps Make video busy across reload when the DB lock is present.
 */
declare function pollUntilVideoReady(opts: {
    postId: string;
    startedAt: number;
    load: () => Promise<{
        posts: StaffPost[];
    }>;
    reload?: () => Promise<void>;
    timeoutMs?: number;
    intervalMs?: number;
}): Promise<{
    durationMs?: number;
    aspectRatio?: string | null;
    format?: string;
    videoForm?: string | null;
}>;
/** Draft/failed storyboard posts that still need Staff Generate video. */
declare function postNeedsVideoGenerate(post: StaffPost): boolean;
/**
 * One Generate video per Short pack (shared videoGroupId).
 * Prefer YouTube when present so sibling fan-out matches Staff Generate video.
 */
declare function postsNeedingVideoGenerate(posts: StaffPost[]): StaffPost[];
/** Next to go out first; posts with no time last. Published shows newest first. */
declare function sortForView(posts: StaffPost[], view: QueueView): StaffPost[];
declare function defaultView(posts: StaffPost[]): QueueView;
declare const EMPTY_VIEW: Record<QueueView, string>;
declare const FORMAT_LABEL: Record<string, string>;
/** Local calendar day key YYYY-MM-DD for grouping Queue rows. */
declare function postDateKey(post: StaffPost, view: QueueView): string;
declare function formatDateHeading(key: string): string;
/** Group sorted posts into date sections (preserves sort order within each day). */
declare function groupPostsByDate(posts: StaffPost[], view: QueueView): Array<{
    key: string;
    label: string;
    posts: StaffPost[];
}>;
/** Channels where a post can be live while the row says Failed; Mark posted applies (matches the store). */
declare const MARK_POSTED_CHANNELS: ReadonlySet<string>;
/** True when a failed row should offer Mark posted (the server also accepts scheduled and publishing). */
declare function canMarkFailedPosted(post: {
    status: string;
    channel: string;
}): boolean;
/** Deep link for when a by-hand channel must be posted outside Staff APIs. */
declare function byHandHint(channelId: string): {
    title: string;
    href: string;
    hrefLabel: string;
};
/** Length guide shown as a tooltip beside Generate video (details stay out of the notice). */
declare const VIDEO_LENGTH_HINT = "Shorts and Reels run 30 to 45 seconds at a natural pace (25 seconds at least, never sped up). YouTube long-form runs 60 to 90 seconds. Shorts scripts are 70 to 110 spoken words, long-form 140 to 220.";
/** Honest Staff copy after Generate video. Do not celebrate out-of-band cuts. Length details live in VIDEO_LENGTH_HINT. */
declare function videoReadyStaffMessage(out?: {
    durationMs?: number;
    stretched?: boolean;
    status?: string;
    aspectRatio?: string | null;
    format?: string | null;
    videoForm?: string | null;
} | null): string;
/** "Mondays, Wednesdays, and Fridays at 9:30 AM" from a cadence policy. */
declare function describeCadencePolicy(policy: CadencePolicy): string;
/** Per-week cadence lines taken from the workspace's own plan (data.cadence), never hard-coded days. */
declare function cadenceSummaryLines(cadence: {
    windowWeeks: number;
    rows: Array<{
        channel: string;
        kind: string;
        required: number;
    }>;
} | null | undefined, labelOf: (channel: string) => string): string[];
/**
 * PLAT-636: the View live links for a published post: liveLinks when the app gives them (one per
 * network), else externalUrl. Buffer pages and non-https values are dropped; duplicates collapse.
 */
declare function postLiveLinks(post: Pick<StaffPost, 'status' | 'channel' | 'externalUrl' | 'liveLinks'>): Array<{
    channel: string;
    label?: string;
    url: string;
}>;
/**
 * PLAT-637: show the copy-and-post-by-hand card? An explicit byHandPending decides alone (false when
 * Buffer or the API sends the network); omitted, a scheduled post on a by-hand channel shows it.
 */
declare function showsByHandCard(post: Pick<StaffPost, 'status' | 'byHandPending' | 'postedByHand'>, channel: {
    byHand?: boolean;
} | undefined): boolean;
/**
 * Sprint result (PLAT-631): the drafts the whole sprint placed, not the last chunk's "Filled 1 of 1"
 * line, then the last problems any chunk reported.
 */
declare function sprintSummary(drafted: number, skipped: number, notes: readonly string[]): string;
/**
 * PLAT-631: the right side of one Slots panel row. A channel with no connected, healthy account
 * says "not connected" (never "13 open"); past-dated and undated drafts are counted so a full row
 * with drafts stuck on Nov 23 or at "No date set" explains itself.
 */
declare function cadenceRowStatus(r: {
    required: number;
    filled: number;
    open: number;
    blocked?: number;
    notConnected?: boolean;
    pastDrafts?: number;
    undatedDrafts?: number;
    fillSkipped?: number;
}): string;

/** Short platform label for compact rows and calendar chips. */
declare function channelAbbrev(channelId: string): string;
/** Platform-tinted chip for calendar and summary. */
declare function channelChipClass(channelId: string): string;
declare function postSnippet(caption: string, max?: number): string;
type ChannelCount = {
    id: string;
    label: string;
    abbrev: string;
    count: number;
};
/** Scheduled / publishing totals for the Queue summary bar. */
declare function summarizeByChannel(posts: StaffPost[], labelOf: (channelId: string) => string): {
    total: number;
    byChannel: ChannelCount[];
};
/** Local wall-clock time for a chip, e.g. 9:30 AM. */
declare function formatChipTime(iso: string | null | undefined): string;
/** YYYY-MM-DD in local time. */
declare function localDayKey(d: Date): string;
declare function startOfLocalDay(d: Date): Date;
/** Calendar day for a post: scheduled, else published, else null. */
declare function postCalendarIso(post: StaffPost): string | null;
declare function postCalendarDayKey(post: StaffPost): string | null;

/**
 * PLAT-529: "Last error <time ET>: <text>" and "Last OK <time ET>" lines for Staff Accounts,
 * from the last_error / last_error_at / last_ok_at / last_error_http columns. Pure.
 */
/** "Nov 28 3:16 PM ET". */
declare function formatEtShort(iso: string | null | undefined): string;
/** "Last error Nov 28 3:16 PM ET (HTTP 401): LinkedIn 401 ...". Null when no error is stored. */
declare function accountLastErrorText(a: {
    lastError?: string | null;
    lastErrorAt?: string | null;
    lastErrorHttp?: number | null;
}): string | null;
/** "Last OK Nov 28 6:00 AM ET", or "Last OK: never verified" for a connected row with none. */
declare function accountLastOkText(a: {
    lastOkAt?: string | null;
}): string;
/** True when the last error is newer than the last OK (the Accounts row shows it in red). */
declare function accountErrorIsCurrent(a: {
    lastErrorAt?: string | null;
    lastOkAt?: string | null;
}): boolean;
/** "Jan 19, 2027" in ET. */
declare function formatDateEtShort(v: string | number | null | undefined): string;
/**
 * PLAT-527: the date a LinkedIn or TikTok connection must be reconnected by.
 * - `reconnectBy` from the brand wins.
 * - LinkedIn with no refresh token (our app has none): the access-token expiry.
 * - LinkedIn with a refresh token, and TikTok: the refresh-token expiry.
 */
declare function accountReconnectBy(channel: string, a: {
    reconnectBy?: string | null;
    expiresAt?: string | null;
    refreshExpiresAt?: string | null;
    hasRefreshToken?: boolean;
}): string | null;
/**
 * PLAT-527 display rule for the expiry part of a Staff Accounts row:
 * - Google (YouTube, Google Business): never an access-token expiry (it is 1 hour by design and
 *   refreshes on demand), so nothing past due is ever shown.
 * - LinkedIn and TikTok: "Reconnect by <date>" (or "Reconnect date not on file").
 * - Others (Meta): "Expires <date>" when a hard expiry is stored.
 */
declare function accountExpiryText(channel: string, a: {
    reconnectBy?: string | null;
    expiresAt?: string | null;
    refreshExpiresAt?: string | null;
    hasRefreshToken?: boolean;
}, now?: number): string | null;
/** "Last verified Nov 28 3:16 PM ET" (a real passing probe, refresh, connect or publish), or "Not verified yet". */
declare function accountVerifiedText(a: {
    lastOkAt?: string | null;
}): string;

/** Mirrors MediaSource in @hskrg/social ai/media-ledger (PLAT-387). */
declare const MEDIA_SOURCES: readonly ["gallery", "flippa", "video", "stock", "ai"];
type StaffMediaSource = (typeof MEDIA_SOURCES)[number];
declare const MEDIA_SOURCE_LABEL: Record<StaffMediaSource, string>;
declare const MEDIA_MIX_DAYS = 14;
type SourceHolder = {
    mediaSource?: string | null;
    ai?: StaffPost['ai'];
};
/** The stored source tag on a post (post.mediaSource, or post.ai.mediaSource), if valid. */
declare function postMediaSource(post: SourceHolder): StaffMediaSource | null;
type MediaMixRow = {
    source: StaffMediaSource;
    count: number;
    pct: number;
};
/**
 * Counts and % per source for items used in the last 14 days (`usedAt` on ledger-shaped rows, else
 * published or scheduled time). Items without a valid source tag are ignored.
 */
declare function mediaMix(items: Array<SourceHolder & {
    usedAt?: number | string | null;
    publishedAt?: string | null;
    scheduledAt?: string | null;
}>, now?: number): {
    total: number;
    rows: MediaMixRow[];
};
declare function MediaSourceBadge({ post }: {
    post: SourceHolder;
}): react_jsx_runtime.JSX.Element | null;
declare function MediaMixReadout({ posts, now }: {
    posts: StaffPost[];
    now?: number;
}): react_jsx_runtime.JSX.Element | null;

/**
 * One look for every brand Staff. Apps set --social-accent (and optionally --social-line,
 * --social-ink, --social-muted, --social-soft) in their globals; only colors change per brand.
 */
declare const ui: {
    readonly card: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-4";
    readonly input: "w-full rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-2 text-sm text-[var(--social-ink,#1a1a1a)]";
    readonly label: "block space-y-1 text-xs font-medium text-[var(--social-ink,#1a1a1a)]";
    readonly primary: "inline-flex items-center rounded-lg bg-[var(--social-accent,#0f172a)] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50";
    readonly secondary: "inline-flex items-center rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--social-ink,#1a1a1a)] hover:bg-[var(--social-soft,#f3f4f6)] disabled:opacity-50";
    readonly danger: "inline-flex items-center rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50";
    readonly muted: "text-[var(--social-muted,#5a6070)]";
    readonly ink: "text-[var(--social-ink,#1a1a1a)]";
    readonly pillOn: "rounded-full border border-[var(--social-accent,#0f172a)] bg-[var(--social-accent,#0f172a)] px-3 py-1 text-xs font-semibold text-white";
    readonly pillOff: "rounded-full border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-1 text-xs font-semibold text-[var(--social-ink,#1a1a1a)] hover:bg-[var(--social-soft,#f3f4f6)]";
    readonly notice: "sticky top-2 z-10 whitespace-pre-line rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800";
    readonly warning: "sticky top-2 z-10 whitespace-pre-line rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900";
    readonly error: "whitespace-pre-line rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900";
};
declare const STATUS_STYLE: Record<string, string>;

type SocialData = {
    workspaceId: string;
    channels: StaffChannel[];
    posts: StaffPost[];
    notice?: string;
    brandKit?: StaffBrandKitSummary | null;
    gbpLocationNote?: string;
    cadence?: StaffCadenceSnapshot | null;
    /** Monthly post cap. Omit when unlimited. */
    usage?: {
        used: number;
        cap: number;
    } | null;
    /** True when any connected account is expired or revoked. */
    needsReconnect?: boolean;
    /** True DB totals per queue bucket (draft / scheduled / failed / published). */
    statusCounts?: Partial<Record<'draft' | 'scheduled' | 'failed' | 'published' | 'cancelled', number>> | null;
    /** Exact publish specs per channel and format (PLAT-476). */
    mediaSpecs?: StaffMediaSpec[];
    /** PLAT-862: the brand's preflight rules for the live checklist. */
    preflightBrand?: StaffPreflightBrand | null;
    /** PLAT-862 phase 9: the brand's own checks for the checklist. */
    preflightExtraChecks?: StaffPreflightCatalogEntry[];
    /** PLAT-861: voice usage vs the soft cap (desk and calendar header). */
    voiceCap?: StaffVoiceCap | null;
};
type MsgTone = 'ok' | 'warn';
type SocialState = {
    api: SocialStaffApi;
    data: SocialData | null;
    /** True while the first load (or an explicit reload with no data yet) is in flight. */
    loading: boolean;
    loadError: string;
    busy: boolean;
    msg: string;
    /** `warn` renders the message as a warning instead of a success notice. */
    msgTone: MsgTone;
    setMsg: (msg: string, tone?: MsgTone) => void;
    reload: () => Promise<void>;
    /** Runs an action, reloads, and shows its message (or the error). */
    run: (fn: () => Promise<string | void>) => Promise<boolean>;
};
declare function useSocialStaff(api: SocialStaffApi): SocialState;

/** Images, link, and the AI visual spec under a post. */
declare function PostVisual({ imageUrls, videoUrl, linkUrl, ai, onNewImage, onGenerateVideo, }: {
    imageUrls: string[];
    videoUrl?: string;
    linkUrl?: string;
    ai?: StaffPostAi | null;
    onNewImage?: () => void;
    onGenerateVideo?: () => void;
}): react_jsx_runtime.JSX.Element;

/**
 * Per-platform publish preview (PLAT-476, Rob: "how does it look when published"). Ported from the
 * Rob Referrals desk for every brand Write form and Queue. Draws the stored file (the conformed file
 * that publishes) inside the channel frame at the registry size, measures its real pixels in the
 * browser, shades the unsafe zones, and cuts the caption at the channel limit. Ads-template safe
 * zones and HOUSE insets are labeled as such; no pixel is invented here.
 */
declare function PublishPreview(props: {
    spec: StaffMediaSpec | null | undefined;
    imageUrl?: string;
    videoUrl?: string;
    caption: string;
    /** Shown when the file is not the exact size and the app can conform a stored image. */
    onConform?: () => void;
    conformBusy?: boolean;
}): react_jsx_runtime.JSX.Element | null;

type FindImagePick = StaffConformedImage & {
    credit: StaffImageCredit;
    warning?: string;
};
/**
 * Find image (PLAT-475): search Unsplash on the server, pick a photo, and attach it at the
 * channel's exact size. Ported from the Rob Referrals desk for every brand Write form. The key
 * stays on the server; this component only sees results and the stored URL.
 */
declare function FindImage(props: {
    api: NonNullable<SocialStaffApi['findImage']>;
    channel: string;
    format: string;
    caption: string;
    disabled?: boolean;
    onPicked: (pick: FindImagePick) => void;
}): react_jsx_runtime.JSX.Element;

/**
 * Republish now (failed or overdue) with a required reason (PLAT-481). Drafts go through Approve
 * first. The app holds video in quiet hours and logs who, when and why in ai.publishLog. Shown in
 * the Queue card and the inspect drawer.
 */
declare function PublishNowControl({ post, state, channelLabel }: {
    post: StaffPost;
    state: SocialState;
    channelLabel: string;
}): react_jsx_runtime.JSX.Element | null;
/** The post's Publish now / Republish now history, newest first. */
declare function PostHistory({ post }: {
    post: StaffPost;
}): react_jsx_runtime.JSX.Element | null;

/** Approved posts for a by-hand channel (Google Business until API posting is approved). */
declare function ByHandPanel({ posts, busy, onMarkPosted, locationNote, }: {
    posts: StaffPost[];
    busy: boolean;
    onMarkPosted?: (id: string) => void;
    /** Which GBP location to open (brand/city). Shown above the steps. */
    locationNote?: string;
}): react_jsx_runtime.JSX.Element;

/**
 * Queue: Drafts, Scheduled, Overdue, Failed, Published. Drafts/Scheduled group by date with
 * channel cells. Overdue (PLAT-481) is a scheduled post whose time passed without publishing.
 */
declare function SocialQueue({ state, onEditAll, directionSlot, }: {
    state: SocialState;
    /** Opens the full Write form for a draft (channel, images, link). */
    onEditAll?: (post: StaffPost) => void;
    /** PLAT-496: the brand's direction box inside the Fill card. */
    directionSlot?: ReactNode;
}): react_jsx_runtime.JSX.Element;

type Props = {
    open: boolean;
    items: StaffGalleryItem[];
    /** PLAT-657: a source that could not load (e.g. "Media library unavailable"), shown beside the other items. */
    notice?: string;
    currentUrl?: string | null;
    busy?: boolean;
    loading?: boolean;
    onClose: () => void;
    onPick: (item: StaffGalleryItem) => void;
    ui: {
        muted: string;
        secondary: string;
        primary: string;
        card: string;
    };
};
/** Modal grid to pick a safe public screenshot before Approve. */
declare function GalleryPicker(props: Props): react_jsx_runtime.JSX.Element | null;
/** PLAT-657: one gallery source is unavailable; the rest of the gallery still shows below it. */
declare function GalleryNotice({ notice }: {
    notice: string;
}): react_jsx_runtime.JSX.Element;

/** Write: one post by hand, or draft post and image from the brand kit. Saves a draft. */
declare function SocialWrite({ state, post, onDone, directionSlot, }: {
    state: SocialState;
    /** Draft to edit in full; omit for a new post. */
    post?: StaffPost | null;
    onDone?: () => void;
    /** PLAT-496: the brand's direction box inside the Write card. */
    directionSlot?: ReactNode;
}): react_jsx_runtime.JSX.Element;

/**
 * PLAT-859: what the Social Calendar draws, as pure functions (the component only renders them).
 *
 * Open slots come from the SAME functions the month Fill uses (@hskrg/social/checklist re-exports
 * them): channelCadencePlan + planFillFromOpenSlots for the open cells, cadenceDayPlan for the
 * month's posting days and targets, monthPlanRows + summarizeMonthFill + planAssetOriginCounts for
 * Fill's plan numbers, assetOriginCounts for unique vs recycled assets already on the calendar.
 * No second source of truth.
 */

/** Lane type badge: image+text, Short, long video, or a reuse of the day's Short. */
type CalendarLane = 'img' | 'short' | 'long' | 'reuse';
type CalendarRender = 'queued' | 'rendering' | 'failed';
type CalendarPostChip = {
    type: 'post';
    dayKey: string;
    channel: string;
    lane: CalendarLane;
    post: StaffPost;
    /** Video chips only: the render state the post carries. */
    render: CalendarRender | null;
    held: boolean;
};
type CalendarOpenChip = {
    type: 'open';
    dayKey: string;
    channel: string;
    lane: CalendarLane;
    scheduledAt: string;
};
type CalendarChip = CalendarPostChip | CalendarOpenChip;
type CalendarHeaderRow = {
    channel: string;
    label: string;
    connected: boolean;
    /** Planned this month (cadenceDayPlan): image+text versus video (Shorts, reuses and long). */
    target: {
        image: number;
        video: number;
    };
    /** Published, publishing or scheduled this month. */
    actual: {
        image: number;
        video: number;
    };
    held: number;
    gap: number;
    /** Fill's numbers for what is still open (monthPlanRows -> summarizeMonthFill). */
    open: number;
    newAssets: number;
    reused: number;
};
type CalendarMonthPlan = {
    month: string;
    rows: CalendarHeaderRow[];
    /** Open chips by day key (cadence time zone). */
    open: CalendarOpenChip[];
    /** The Fill slots the open chips came from. */
    openSlots: RequiredCadenceSlot[];
    /** Assets / posts / reuse on the calendar this month. */
    ratio: {
        assets: number;
        posts: number;
        reuse: number;
    };
    assetsOnCalendar: AssetOriginCounts;
    assetsPlanned: AssetOriginCounts;
    /** Over-production: a day with more than one asset, or an asset on a day with no plan. */
    warnings: string[];
    /** No blog source is in the calendar's inputs, so the blog is not measured (never shown as 0). */
    blog: 'not measured';
};
type CalendarPlanInput = {
    posts: readonly StaffPost[];
    channels: readonly StaffChannel[];
    cadence?: StaffCadenceSnapshot | null;
    workspaceId?: string | null;
    /** YYYY-MM */
    month: string;
    now?: Date;
};
/**
 * A channel counts as connected only with a connected account the desk can use: connected,
 * available, applicable, and not flagged notConnected on the cadence rows (no healthy account).
 */
declare function calendarChannelConnected(channel: StaffChannel, cadence?: StaffCadenceSnapshot | null): boolean;
/** The lane badge for a post. */
declare function postLane(post: StaffPost): CalendarLane;
/** Render state from fields the post already carries (video chips only). */
declare function postRenderState(post: StaffPost, now?: number): CalendarRender | null;
/** Held for a fix: the pre-publish hold, a month-fill hold, or preflight waiting on review. */
declare function postHeld(post: StaffPost): boolean;
/** Fill's open slots for the month on the connected channels, exactly as the month Fill asks for them. */
declare function calendarOpenSlots(input: CalendarPlanInput): RequiredCadenceSlot[];
/** Every chip in the month: placed posts plus one dashed open chip per open channel slot. */
declare function calendarChips(input: CalendarPlanInput, slots?: RequiredCadenceSlot[]): CalendarChip[];
type CalendarFilter = {
    channel?: string;
    lane?: CalendarLane | '';
    status?: string;
};
/** Channel, type and status filters. Status 'open' keeps only open chips; 'held' only held posts. */
declare function filterCalendarChips(chips: readonly CalendarChip[], f: CalendarFilter): CalendarChip[];
/** Month header numbers per channel, plus the brand's asset ratio and over-production warnings. */
declare function calendarMonthPlan(input: CalendarPlanInput, slots?: RequiredCadenceSlot[]): CalendarMonthPlan;

/** PLAT-859: one chip, a placed post or a dashed open slot, with its type badge and render state. */
declare function CalendarChipView({ chip, onOpen }: {
    chip: CalendarChip;
    onOpen?: (id: string) => void;
}): react_jsx_runtime.JSX.Element;
/** PLAT-859: the month header strip, one row per channel. */
declare function CalendarMonthHeader({ plan }: {
    plan: CalendarMonthPlan;
}): react_jsx_runtime.JSX.Element;
/** PLAT-859: channel, type and status filters. */
declare function CalendarFilters({ channels, value, onChange, }: {
    channels: ReadonlyArray<{
        id: string;
        label: string;
    }>;
    value: CalendarFilter;
    onChange: (f: CalendarFilter) => void;
}): react_jsx_runtime.JSX.Element;
/**
 * Month / week calendar of draft, scheduled, and published posts, with Fill's open slots as dashed
 * chips (PLAT-859). Chip click opens the shared post inspect drawer. No drag to reschedule.
 */
declare function SocialCalendar({ state, onEditAll, now, }: {
    state: SocialState;
    onEditAll?: (post: StaffPost) => void;
    /** Tests pin the clock. */
    now?: Date;
}): react_jsx_runtime.JSX.Element;

/**
 * Side drawer for inspecting a scheduled / draft / published post.
 * Same actions as the expanded Queue cards (edit, reschedule, cancel, approve).
 */
declare function PostInspectDrawer({ post, state, open, onClose, onEditAll, }: {
    post: StaffPost | null;
    state: SocialState;
    open: boolean;
    onClose: () => void;
    onEditAll?: (post: StaffPost) => void;
}): react_jsx_runtime.JSX.Element | null;
/** Compact single-line scheduled row. */
declare function ScheduledPostRow({ post, channelLabel, onOpen, }: {
    post: StaffPost;
    channelLabel: string;
    onOpen: () => void;
}): react_jsx_runtime.JSX.Element;

/**
 * Select open cadence slots. PLAT-642: a day is open only when Approve accepts it (one post per
 * channel per day, any format, New York day: the shared @hskrg/contracts rule). Other platforms may
 * share the day. The cadence days and time still come from the format.
 */
declare function CadenceSlotPicker({ value, onChange, posts, channel, excludeId, byHand, format, }: {
    value: string;
    onChange: (localValue: string) => void;
    posts: StaffPost[];
    channel?: string;
    excludeId?: string;
    byHand?: boolean;
    /** Staff format: feed | short | reel | video (long-form). */
    format?: string | null;
}): react_jsx_runtime.JSX.Element;

type SocialDeskTab = 'queue' | 'write' | 'calendar' | 'library' | 'inbox' | 'accounts';
type SocialExtraTab = {
    id: string;
    label: string;
    render: (state: SocialState) => ReactNode;
};
/** Page header sentence shared by every brand Staff. */
declare const SOCIAL_DESK_SUBTITLE = "Write, approve, and schedule posts. Nothing posts until you approve it.";
/** Tabs the app's API can drive, in display order. Queue, Write, and Calendar need only the required methods. */
declare function socialDeskTabs(api: SocialStaffApi): SocialDeskTab[];
type SocialDeskProps = {
    api: SocialStaffApi;
    /** Ads is a link out, not a tab. Omit to hide it. */
    adsHref?: string;
    /**
     * PLAT-468 slice 9: Analytics is a link out to the app's analytics workspace (its own scoped
     * page with the Social preset), not a tab. Omit to hide it. Same-origin paths or http(s) only.
     */
    analyticsHref?: string;
    initialMessage?: string;
    /** Page title and sentence above the tabs. Default on; turn off when the app draws its own. */
    header?: boolean;
    /** Rendered between the header and the tabs (for example a pace banner). */
    banner?: ReactNode | ((state: SocialState) => ReactNode);
    /** Apps that add their own tab beside the standard ones. */
    extraTabs?: SocialExtraTab[];
    /**
     * Route-per-tab mode: the app mounts one SocialDesk per route and says which tab it is.
     * Tabs become links built by `hrefFor`.
     */
    tab?: SocialDeskTab;
    /**
     * Seed the local tab from the server (or a parent that already read `?tab=`).
     * SSR cannot read `window`, so without this `?tab=accounts` paints Queue first.
     */
    initialTab?: string;
    hrefFor?: (tab: SocialDeskTab, opts?: {
        edit?: string;
    }) => string;
    /** Client-side navigation for route mode (for example router.push). Falls back to a full load. */
    navigate?: (href: string) => void;
    /** Route mode: the draft that Write should open, from the page address. */
    editId?: string | null;
    /** Platform admin. Clients leave this off so setup notes stay in the tooltip. */
    admin?: boolean;
    /** PLAT-494: rendered at the top of the Library tab (for example the gallery run panel). */
    libraryHeader?: ReactNode;
    /** PLAT-496: the brand's direction box, rendered inside the Fill and Write cards. */
    directionSlot?: ReactNode;
};
/** A same-origin path or an absolute http(s) URL; anything else (javascript:, //host) is dropped. */
declare function safeLinkOut(href: string | null | undefined): string | null;
/**
 * The one Social screen for every brand Staff.
 * Tabs: Queue, Write, Calendar, Library, Inbox, Accounts. A tab appears only when the
 * app's SocialStaffApi implements what it needs. Analytics and Ads are links out. Theme comes from the
 * --social-accent, --social-line, --social-ink, --social-muted, and --social-soft CSS variables.
 */
declare function SocialDesk({ api, adsHref, analyticsHref, initialMessage, header, banner, extraTabs, tab: routeTab, initialTab, hrefFor, navigate, editId, admin, libraryHeader, directionSlot, }: SocialDeskProps): react_jsx_runtime.JSX.Element;

/** Notices above the tabs. A Queue load error stays on the Queue tab. */
declare function SocialNotice({ state }: {
    state: SocialState;
}): react_jsx_runtime.JSX.Element;

/** Kept for existing imports. `SocialDesk` is the one Social screen. */
declare function SocialStaff(props: SocialDeskProps): react_jsx_runtime.JSX.Element;

/**
 * Accounts: connect list, Page picker, Meta token paste, and token health.
 * Clients see the connect line and the buttons. Setup notes and the token paste are admin-only.
 * The Buffer key form shows when the brand Staff API provides saveBufferConnection, not only for role=admin.
 * Never show app ids, env names, or secrets to non-admins.
 */
declare function SocialAccounts({ state, admin }: {
    state: SocialState;
    admin?: boolean;
}): react_jsx_runtime.JSX.Element;

/**
 * Owning-brand Staff only (the adapter omits saveBufferConnection for client workspaces).
 * The key is cleared from the field once the save request is sent and is never rendered.
 * Failed saves keep the organization and channel ids and show a visible error.
 * Cutover stays off until a channel flag is turned on from Preview / Confirm below.
 */
type BufferMap = Awaited<ReturnType<NonNullable<SocialStaffApi['bufferMap']>>>;
declare function BufferConnectionPanel({ api, busy, map, onMapChange, }: {
    api: SocialStaffApi;
    busy: boolean;
    /** Same bufferMap payload the Accounts row buttons use. */
    map: BufferMap | null;
    onMapChange: (next: BufferMap | null) => void;
}): react_jsx_runtime.JSX.Element | null;

/** Comment threads and replies. Sync and Reply show only when the API implements them. */
declare function SocialInbox({ state }: {
    state: SocialState;
}): react_jsx_runtime.JSX.Element;

/** Images and videos for posts. Upload and Add link show only when the API implements them. */
declare function SocialLibrary({ state, header }: {
    state: SocialState; /** PLAT-494: optional panel above the Library. */
    header?: ReactNode;
}): react_jsx_runtime.JSX.Element;

/**
 * Small "i" control that holds an explainer so the page stays short.
 * Opens on hover and keyboard focus. Colors come from the --social-* CSS variables only.
 */
declare function Hint({ text, label }: {
    text: string;
    label?: string;
}): react_jsx_runtime.JSX.Element;

/** "You're 3 posts behind this week's goal. Fill open slots." */
declare function behindMessage(behind: number): string;
/** Weekly pace banner. Renders nothing when the workspace is on pace. */
declare function SocialBehindBanner({ behind }: {
    behind: number;
}): react_jsx_runtime.JSX.Element | null;
/** Red desk banner when any social account is expired or revoked. */
declare function SocialReconnectBanner({ needsReconnect, accountsHref, detail, }: {
    needsReconnect: boolean;
    /** Deep link to Accounts tab when the desk is route-per-tab. */
    accountsHref?: string;
    /** PLAT-529: which network and the last error (socialConnectionsBannerText from @hskrg/social). */
    detail?: string | null;
}): react_jsx_runtime.JSX.Element | null;

/**
 * PLAT-546 item 10: Admin desk Connections, "who's connected where". Mirrors the
 * ConnectionDirectory shape from @hskrg/social connection-directory.ts (this package does not
 * import @hskrg/social). Read-only: brand, network, account or Page, app key and client key NAME,
 * Google/LinkedIn identity (email or member urn), last verified and real expiry. Rows that died
 * together on one shared app and login show as ONE event at the top.
 */
type AdminConnectionRow = {
    brand: string;
    workspaceId: string;
    network: string;
    accountLabel: string;
    accountRef: string;
    appKey: string;
    clientKeyName: string;
    identity: string;
    connectedBy: string;
    connectedAt: string | null;
    status: string | null;
    health: string | null;
    lastVerifiedAt: string | null;
    expiresAt: string | null;
    expiryNote: string;
    lastError: string | null;
    lastErrorAt: string | null;
    lastErrorHttp: number | null;
    eventId?: string;
    /** PLAT-653: from @hskrg/social socialAccountUsability on the server (same rule as the desks). */
    usable?: boolean;
    state?: string;
    statusText?: string;
};
type AdminConnectionEvent = {
    id: string;
    network: string;
    clientKeyName: string;
    identity: string;
    at: string;
    lastAt: string;
    brands: string[];
    rows: Array<{
        brand: string;
        workspaceId: string;
        accountLabel: string;
    }>;
    cause: {
        brand: string;
        workspaceId: string;
        accountLabel: string;
        at: string;
    } | null;
    text: string;
};
type AdminConnectionsPayload = {
    generatedAt: string;
    rows: AdminConnectionRow[];
    events: AdminConnectionEvent[];
    sources: Array<{
        source: string;
        ok: boolean;
        rows: number;
        error?: string;
    }>;
};
/** Status cell text (pure, exported for tests). */
declare function connectionStatusText(r: Pick<AdminConnectionRow, 'status' | 'health' | 'eventId'> & {
    statusText?: string;
    usable?: boolean;
}): string;
/** Expiry cell text (pure). */
declare function connectionExpiryText(r: Pick<AdminConnectionRow, 'expiresAt' | 'expiryNote'>): string;
declare function AdminConnections({ data }: {
    data: AdminConnectionsPayload;
}): react_jsx_runtime.JSX.Element;

/**
 * Admin desk (PLAT-502): the desk activity log for every desk, the Staff-vs-platform discrepancy
 * queue and daily counts. Cross-brand (no brand filter) or one brand. Mirrors the shapes from
 * @hskrg/social desk-log; the app serves them at `apiPath` (GET with filters, POST actions).
 */
type AdminDeskEvent = {
    id: string;
    at: string;
    actor: string;
    brand: string;
    workspaceId: string;
    desk: string;
    action: string;
    outcome: 'ok' | 'verified' | 'unverified' | 'mismatch' | 'failed' | 'skipped' | 'info';
    objectId: string;
    channel: string;
    request: string;
    responseCode: number | null;
    platformPostId: string;
    platformUrl: string;
    error: string;
    meta: Record<string, unknown>;
    refEventId: string;
};
type AdminDeskDiscrepancy = {
    event: AdminDeskEvent;
    attempts: number;
    kind: 'unverified' | 'mismatch' | 'failed' | 'skipped';
};
type AdminDeskCount = {
    day: string;
    total: number;
} & Record<AdminDeskEvent['outcome'], number>;
type AdminDeskPayload = {
    events: AdminDeskEvent[];
    discrepancies: AdminDeskDiscrepancy[];
    counts: AdminDeskCount[];
    brands: string[];
    /** False when automatic rollback is off on this deploy (the manual button still works). */
    autoRollback?: boolean;
    /** PLAT-546: who is connected where (only when the brand route sends it). */
    connections?: AdminConnectionsPayload;
    error?: string;
};
type AdminDeskAction = {
    action: 'resolve' | 'retry' | 'rollback';
    eventId: string;
    note?: string;
};
/** Query string for the GET (pure, exported for tests). */
declare function adminDeskQuery(f: {
    brand?: string;
    desk?: string;
    outcome?: string;
    q?: string;
    event?: string;
}): string;
declare function AdminDesk(props: {
    apiPath: string;
    /** Fixed brand (per-brand Staff). Leave unset for the cross-brand view. */
    brand?: string;
    /** Opens this entry first (notification links use ?event=<id>). */
    focusEventId?: string;
    fetchImpl?: typeof fetch;
}): react_jsx_runtime.JSX.Element;

/** PLAT-563: a post the pre-publish check held for an operator fix (ai_meta.prePublishHold). */
type StaffPrePublishHold = {
    reason: string;
    fields: string[];
};
/** The stored hold, or null. Only draft and failed rows are still held: an approval releases it. */
declare function prePublishHoldOf(post: Pick<StaffPost, 'status' | 'ai'>): StaffPrePublishHold | null;
/** Badge text for the Queue card, e.g. "Held: fix title". */
declare function prePublishHoldBadge(hold: StaffPrePublishHold): string;
/** YouTube title counter for the editor: our 70 cap (YOUTUBE_TITLE_MAX in @hskrg/social). */
declare const STAFF_YOUTUBE_TITLE_MAX = 70;
declare function staffTitleCount(title: string): {
    length: number;
    over: boolean;
    label: string;
};

/** PLAT-902: the image check could not look at the image (model error, timeout, no key); ai_meta.imageReviewFlag. */
type StaffImageReviewFlag = {
    at: string;
    reason: string;
};
declare function imageReviewFlagFor(post: Pick<StaffPost, 'ai'> | null | undefined): StaffImageReviewFlag | null;
/** Queue card badge: "Image not checked: <reason>". Renders nothing without a flag. */
declare function ImageReviewBadge({ post }: {
    post: Pick<StaffPost, 'ai'>;
}): react_jsx_runtime.JSX.Element | null;

/**
 * PLAT-548 "Add caption": burn the brand headline band onto a picked image (Find image, upload,
 * gallery). Edit the headline (max 48), Preview, then Save. Saving stores a new captioned copy;
 * the original image is kept. No AI or paid calls.
 */
declare function AddCaption(props: {
    addCaption: NonNullable<SocialStaffApi['addCaption']>;
    imageUrl: string;
    channel: string;
    format: string;
    /** Saved post: the server swaps the image in place and records it. Omit in the Write composer. */
    postId?: string;
    suggested: string;
    disabled?: boolean;
    onSaved: (out: {
        url: string;
        overlayText: string;
        originalUrl: string;
    }) => void;
    onError?: (message: string) => void;
}): react_jsx_runtime.JSX.Element;

/**
 * PLAT-548 Add caption: the suggested on-screen headline and its limit. Mirrors postOverlayText in
 * @hskrg/social (this package has no runtime dependency on it); the server cleans it again.
 */
declare const STAFF_CAPTION_MAX = 48;
declare function suggestedCaption(overlayText?: string | null, fallback?: string | null): string;
/** Suggested caption for a saved post: the writer's overlay text, else the first line of the caption. */
declare function suggestedCaptionForPost(post: {
    caption?: string;
    ai?: {
        post?: {
            visual?: {
                overlayText?: string;
            };
            hook?: string;
        };
    } | null;
}): string;
/** True when the image post's first image already carries our caption (ai_meta.imageOverlay). */
declare function hasCaptionStamp(post: {
    imageUrls?: string[];
    ai?: Record<string, unknown> | null;
}): boolean;
/** PLAT-548: shown where the brand has not wired Add caption yet. Never blocks Approve. */
declare const STAFF_CAPTION_WARNING = "No on-screen caption: add one when Add caption is available.";
/**
 * Is this image post probably missing our on-screen caption? True when the first image has no
 * caption stamp and is not a generated AI image with the headline band (same rule as the server).
 */
declare function captionLikelyMissing(post: {
    status?: string;
    format?: string;
    videoUrl?: string;
    imageUrls?: string[];
    ai?: Record<string, unknown> | null;
}): boolean;

/** PLAT-556: still posts that Refit / Replace image apply to (not published, not video). */
declare function canRefitStill(p: Pick<StaffPost, 'status' | 'videoUrl' | 'imageUrls' | 'format'>): boolean;
/**
 * PLAT-556 "Refit to platform canvas" and "Replace image" on a Queue card. Only the image changes:
 * the scheduled time, copy, networks and status stay as they are, and nothing is published.
 */
declare function RefitControls(props: {
    post: StaffPost;
    refitImage?: SocialStaffApi['refitImage'];
    replaceImage?: SocialStaffApi['replaceImage'];
    disabled?: boolean;
    onDone: (note: string) => void;
    onError: (message: string) => void;
}): react_jsx_runtime.JSX.Element | null;

/**
 * PLAT-618: the Needs review panel on a Queue card. For each failing check: why it failed, why it
 * can't pass automatically (every retry, what it changed, why it still failed, the blocker) and
 * what it takes to pass. Every attempt is listed. Rob 12/7 (no overrides): nobody passes it by hand;
 * after its automatic fixes a system-fix card is filed and the post reruns once the fix ships.
 */
declare function PreflightReviewPanel(props: {
    post: StaffPost;
    busy?: boolean;
    onRunAgain?: () => Promise<void>;
}): react_jsx_runtime.JSX.Element | null;

/**
 * PLAT-876 Stage 2a: why each preflight failure happened, kept on the EXISTING record (social
 * ai_meta.preflight, RCG verify.publishGate.preflight, a job's record). No new table.
 *
 * One cause per check that failed in a run: the desk, brand and workspace, the item, the generator or
 * fill step that made the item (function + version + template / prompt id when known), the inputs
 * that mattered (counts and yes/no flags only, never copy or personal data), the check with its
 * measured value against the limit (from PreflightFailure), and every retry, re-check, Fix the gaps
 * and final-QA attempt: what changed and whether the check then passed. Attempts are appended across
 * runs (mergePreflightCauses); an earlier attempt is never overwritten.
 *
 * Built by buildPreflightRecord from the attempts it already has, so every engine that writes a
 * record writes its causes. It never changes a pass/fail decision.
 */

/** Who made the item. `fn` is the generator or fill step (e.g. draftAiPost, renderSocialVideo, laneReuse). */
type PreflightGenerator = {
    fn: string;
    pkg?: string;
    version?: string;
    /** Template, preset or kit id the generator used. */
    template?: string;
    /** preflightHash of the system prompt, when the generator reports it. */
    promptHash?: string;
    model?: string;
};
/** The inputs that mattered: allow-listed counts and flags, never text. */
type PreflightCauseInputs = Record<string, string | number | boolean | null>;
/** How an attempt happened: the first check, a ladder retry, a later re-check, Fix the gaps, the final QA loop. */
type PreflightCauseVia = 'create' | 'retry' | 'recheck' | 'fix-gaps' | 'final-qa';
type PreflightCauseStep = {
    via: PreflightCauseVia;
    /** Attempt or round number within its run (0 = the first check). */
    n: number;
    at: string;
    /** What this attempt changed, in plain words ("Step 2: Rewrite the opening"). */
    changed: string;
    /** Did the check pass after it? */
    passed: boolean;
    /** Measured value after the attempt (when it still failed). */
    measured?: string | number | boolean | null;
    /** Why it still failed or why the attempt could not run (200 characters, secrets stripped). */
    reason?: string;
};
type PreflightCause = {
    checkId: string;
    version: number;
    title: string;
    desk: string;
    brand: string;
    workspace: string;
    itemId: string;
    kind: PreflightKind;
    channel?: string;
    generator: PreflightGenerator | null;
    inputs: PreflightCauseInputs;
    /** The first failure (PreflightFailure measured vs limit). */
    measured: string | number | boolean | null;
    limit: string | number | null;
    reason: string;
    blocker: PreflightBlocker;
    /** When this check first failed on this item. */
    at: string;
    /** Every attempt on this check, oldest first. Appended, never overwritten. */
    attempts: PreflightCauseStep[];
};

/**
 * PLAT-618 @hskrg/preflight: the types every Staff preflight shares.
 *
 * A check is a pass test plus a plain-language "how to pass" and a three-step remediation ladder.
 * The runner runs checks; the retry engine applies ladder step N to each failing check on retry N,
 * asks the caller to regenerate with those directives, and checks again. After 3 failed retries the
 * item is needs_review with, per failing check: why it failed, why it cannot pass automatically,
 * and what it takes to pass.
 */

/**
 * What was produced. P1 covers social (post-text, image, video), P2 blog, P3 writing (email for
 * outbound, newsletter for drips and broadcasts, page for page copy) and the brand kit.
 */
type PreflightKind = 'post-text' | 'image' | 'video' | 'blog' | 'email' | 'newsletter' | 'page' | 'brand-kit';
/**
 * Why an item cannot pass on its own (Rob, 11/30). Every failing check and every ladder step that
 * did not fix it names one of these.
 */
type PreflightBlocker = 'source-material' | 'missing-asset' | 'channel-or-brand-rule' | 'account-or-connection' | 'missing-generator-option' | 'unknown';
/**
 * One machine-readable instruction for the generator, e.g. { kind: 'video', set: { kenBurns: 'off' } }.
 * `kind` names the part of the item it changes (video, image, text, link, schedule, post, thumbnail, publish,
 * email headers and footer, brand kit fields).
 */
type PreflightDirective = {
    kind: 'video' | 'image' | 'text' | 'link' | 'schedule' | 'post' | 'thumbnail' | 'publish' | 'email' | 'kit';
    set: Record<string, string | number | boolean>;
};
/** What the item is and where it goes. */
type PreflightTarget = {
    kind: PreflightKind;
    channel?: string;
};
/** One failing check in one attempt. */
type PreflightFailure = {
    checkId: string;
    version: number;
    title: string;
    measured: string | number | boolean | null;
    limit: string | number | null;
    reason: string;
    blocker: PreflightBlocker;
};
/** The ladder step one retry applied for one check. */
type PreflightStepApplied = {
    checkId: string;
    step: 1 | 2 | 3;
    label: string;
};
/** What the generator reports back for one directive it could not apply. */
type PreflightUnsupported = {
    directive: PreflightDirective;
    reason: string;
    blocker?: PreflightBlocker;
};
type PreflightAttempt = {
    /** 0 = the first check, 1..3 = retries. */
    n: number;
    at: string;
    directives: PreflightDirective[];
    steps: PreflightStepApplied[];
    failures: PreflightFailure[];
    /** Directives the generator could not apply, with why. */
    unsupported?: PreflightUnsupported[];
    /** The raw error when regenerate threw (secrets stripped). */
    error?: string;
};
/**
 * PLAT-650: a ladder step the engine skipped because the desk has no generator option for it (a
 * desk with no hooks still runs the code-only steps: truncate, convert format, re-slot, strip). A
 * skipped step is not a retry; it is recorded here as a missing generator option.
 */
type PreflightSkippedStep = {
    checkId: string;
    step: 1 | 2 | 3;
    label: string;
    reason: string;
    blocker: PreflightBlocker;
};
/** Rob's three parts, per failing check. */
type PreflightReviewItem = {
    checkId: string;
    version: number;
    title: string;
    /** 1. Why it failed: measured vs limit, in plain words. */
    whyFailed: string;
    measured: string | number | boolean | null;
    limit: string | number | null;
    /** 2. Why it cannot pass automatically: each retry, what it changed, why it still failed. */
    whyNotAutomatic: {
        blocker: PreflightBlocker;
        summary: string;
        retries: Array<{
            n: number;
            changed: string;
            stillFailed: string;
            blocker: PreflightBlocker;
        }>;
        /** PLAT-650: steps skipped for a missing generator option (not counted as retries). */
        skipped?: PreflightSkippedStep[];
    };
    /** 3. What it takes to pass: the exact criteria plus a suggested manual fix. */
    whatItTakes: {
        criteria: string;
        manualFix: string;
    };
};
type PreflightOverride = {
    by: string;
    at: string;
    reason: string;
    fingerprint: string;
};
type PreflightStatus = 'passed' | 'needs_review';
/** Stored on the item (social: ai_meta.preflight). */
type PreflightRecord = {
    schema: 1;
    status: PreflightStatus;
    target: PreflightTarget;
    /** Content fingerprint the record was made for. A changed item needs a new preflight. */
    fingerprint: string;
    /** id@version of every check that ran. */
    checks: string[];
    attempts: PreflightAttempt[];
    /** Per failing check (needs_review only). */
    review: PreflightReviewItem[];
    /** Plain "how to pass" lines for the failing checks (needs_review only). */
    howToPass: string[];
    at: string;
    /** An owner passed it from review with a written reason (audited). */
    override?: PreflightOverride;
    /** PLAT-650: ladder steps skipped for a missing generator option. */
    skipped?: PreflightSkippedStep[];
    /**
     * PLAT-927 D1: ids of the required checks that ran AND measured a pass. A gate compares it with
     * the registry's required checks for the target: any missing id = not passed. Absent on records
     * made before PLAT-927 (those never pass the social publish gate).
     */
    requiredPassed?: string[];
    /**
     * PLAT-876: why each check failed (generator, inputs, measured vs limit) and every retry, re-check,
     * Fix the gaps and final-QA attempt on it. Appended across runs; never used by a gate.
     */
    causes?: PreflightCause[];
};

/** PLAT-618: the post's stored preflight record (ai.preflight), or null. */
declare function preflightRecordOf(post: Pick<StaffPost, 'ai'>): PreflightRecord | null;
/** A draft or failed post whose preflight ended needs_review (Rob 12/7: a stored owner override changes nothing). */
declare function needsPreflightReview(post: Pick<StaffPost, 'ai' | 'status'>): boolean;
/**
 * PLAT-642: the Run preflight action on a card outside Needs review. A Failed post always gets it
 * ("Run preflight again" when it has a record, which may be stale after an edit), and an approved
 * (scheduled) post gets it when it has no record (approved before PLAT-618), since Republish now
 * and the publisher refuse a post without a passing record. Drafts need none: Approve runs it.
 * Needs review cards already have Run preflight again in their panel. Null = no button.
 */
declare function runPreflightLabel(post: Pick<StaffPost, 'ai' | 'status'>): 'Run preflight' | 'Run preflight again' | null;
declare function blockerLabel(b: string): string;
/** "video: supersample=8" style text for one attempt's directives. */
declare function directivesText(directives: PreflightRecord['attempts'][number]['directives']): string;

/** The post (or form values) as the checks read it. */
declare function toPreflightPost(p: StaffFixGapsPost & {
    ai?: unknown;
}): Parameters<typeof socialPostChecklist>[0]['post'];
/**
 * Fix the gaps for one post: the brand's server route when wired (writer, image swap, re-render),
 * else the code repairs here. Returns only what changed; the caller puts it in the form.
 */
declare function fixSocialGaps(api: Pick<SocialStaffApi, 'fixGaps'>, post: StaffFixGapsPost & {
    ai?: unknown;
}, only: string[], opts?: {
    brand?: StaffPreflightBrand | null;
    posts?: readonly StaffPost[];
}): Promise<StaffFixGapsResult>;
/** "Fixed 2 gaps: emoji stripped; repeated hashtags removed. 1 still needs you: …" */
declare function fixGapsMessage(r: StaffFixGapsResult): string;
/** The checklist on one saved post (Queue card, Calendar detail). */
declare function SocialPostChecklistPanel(props: {
    post: StaffPost;
    posts?: readonly StaffPost[];
    brand?: StaffPreflightBrand | null;
    /** PLAT-862 phase 9: the brand's own checks. */
    extraChecks?: readonly StaffPreflightCatalogEntry[];
    busy?: boolean;
    onRunAgain?: () => Promise<void>;
    /** Shown only while a row is red. Gets the red ids. */
    onFixGaps?: (only: string[]) => Promise<void>;
}): react_jsx_runtime.JSX.Element | null;
/** The checklist on the Write form, live as the user types. */
declare function SocialDraftChecklist(props: {
    draft: StaffFixGapsPost;
    posts?: readonly StaffPost[];
    brand?: StaffPreflightBrand | null;
    busy?: boolean;
    onFixGaps?: (only: string[]) => Promise<void>;
}): react_jsx_runtime.JSX.Element | null;
/** "What this will need" for the chosen channel and format, before generating. */
declare function SocialWriteRequirementsPanel(props: {
    channel: string;
    format: string;
    brand?: StaffPreflightBrand | null;
    workspaceName?: string;
}): react_jsx_runtime.JSX.Element;

/**
 * PLAT-861 soft voice caps: usage vs cap on the Queue and Calendar headers. At 80% it warns; over
 * the cap it says renders wait for Rob's approval; the "Approve over cap" button shows only for the
 * owner (canApprove) and only when the adapter wires approveVoiceOverage.
 */
declare function VoiceCapBar({ cap, approve, onDone, }: {
    cap?: StaffVoiceCap | null;
    approve?: (input: {
        chars?: number;
    }) => Promise<{
        line?: string;
    } | void>;
    onDone?: () => Promise<void> | void;
}): react_jsx_runtime.JSX.Element | null;

export { AddCaption, type AdminConnectionEvent, type AdminConnectionRow, AdminConnections, type AdminConnectionsPayload, AdminDesk, type AdminDeskAction, type AdminDeskCount, type AdminDeskDiscrepancy, type AdminDeskEvent, type AdminDeskPayload, BufferConnectionPanel, ByHandPanel, type CadenceOccupyOpts, type CadencePolicy, type CadenceSlot, CadenceSlotPicker, type CalendarChip, CalendarChipView, type CalendarFilter, CalendarFilters, type CalendarHeaderRow, type CalendarLane, CalendarMonthHeader, type CalendarMonthPlan, type CalendarOpenChip, type CalendarPostChip, type CalendarRender, type ChannelCount, EMPTY_VIEW, FORMAT_LABEL, FindImage, type FindImagePick, GalleryNotice, GalleryPicker, Hint, ImageReviewBadge, MARK_POSTED_CHANNELS, MEDIA_MIX_DAYS, MEDIA_SOURCES, MEDIA_SOURCE_LABEL, MediaMixReadout, type MediaMixRow, MediaSourceBadge, PostHistory, PostInspectDrawer, PostVisual, PreflightReviewPanel, PublishNowControl, type PublishNowResult, PublishPreview, QUEUE_VIEWS, type QueueView, RefitControls, SOCIAL_DESK_SUBTITLE, SOCIAL_LONG_FORM_HOUR, SOCIAL_LONG_FORM_MINUTE, SOCIAL_LONG_FORM_WEEKDAYS, SOCIAL_POSTING_HOUR, SOCIAL_POSTING_MINUTE, SOCIAL_POSTING_WEEKDAYS, SOCIAL_SHORT_WEEKDAYS, STAFF_CAPTION_MAX, STAFF_CAPTION_WARNING, STAFF_YOUTUBE_TITLE_MAX, STATUS_STYLE, ScheduledPostRow, type SocialAccountRow, SocialAccounts, type SocialAccountsData, SocialBehindBanner, SocialCalendar, type SocialData, SocialDesk, type SocialDeskProps, type SocialDeskTab, SocialDraftChecklist, type SocialExtraTab, SocialInbox, type SocialInboxData, type SocialInboxThread, SocialLibrary, type SocialLibraryAsset, type SocialLibraryData, SocialNotice, type SocialPendingPick, SocialPostChecklistPanel, SocialQueue, SocialReconnectBanner, SocialStaff, type SocialStaffApi, type SocialState, type SocialTokenHealth, SocialWrite, SocialWriteRequirementsPanel, type StaffAiDraft, type StaffBrandKitSummary, type StaffCadenceMonthRow, type StaffCadenceRow, type StaffCadenceSnapshot, type StaffChannel, StaffConformError, type StaffConformTarget, type StaffConformedImage, type StaffFixGapsPost, type StaffFixGapsResult, type StaffGalleryItem, type StaffGalleryList, type StaffImageCredit, type StaffImageReviewFlag, type StaffLiveLink, type StaffMediaSource, type StaffMediaSpec, type StaffPost, type StaffPostAi, type StaffPostInput, type StaffPostStatus, type StaffPrePublishHold, type StaffPreflightBrand, type StaffPreflightCatalogEntry, type StaffPublishLogEntry, type StaffUnsplashResult, type StaffVoiceCap, VIDEO_LENGTH_HINT, VoiceCapBar, type YoutubeRegenerateField, type YoutubeRegenerateResult, type YoutubeStaffSave, accountErrorIsCurrent, accountExpiryText, accountLastErrorText, accountLastOkText, accountReconnectBy, accountVerifiedText, adminDeskQuery, approveRefusesSlot, behindMessage, blockerLabel, byHandHint, cadencePolicyForFormat, cadenceRowStatus, cadenceSummaryLines, calendarChannelConnected, calendarChips, calendarMonthPlan, calendarOpenSlots, canCropOrPad, canMarkFailedPosted, canRefitStill, captionLikelyMissing, captionWithCredit, channelAbbrev, channelChipClass, connectionExpiryText, connectionStatusText, dayKeyFromLocal, defaultView, describeCadencePolicy, directivesText, displayVideoError, exactForSpec, filterCalendarChips, fixGapsMessage, fixSocialGaps, formatChipTime, formatDateEtShort, formatDateHeading, formatEtShort, formatWhen, galleryListParts, groupPostsByDate, hasCaptionStamp, historyLine, imageReviewFlagFor, inView, isOverdue, isVideoGeneratingBusy, isoWeekday, lateBy, listCadenceSlots, localDayKey, mediaMix, mediaSpecFor, needsPreflightReview, nextCadenceSlot, nextMorningSlot, normalizeCadenceFormat, occupiedCadenceDayKeys, openCadenceSlots, pickCadenceSlot, pickerApproveDrift, pollUntilVideoReady, postCalendarDayKey, postCalendarIso, postDateKey, postHeld, postLane, postLiveLinks, postMatchesMediaKind, postMediaKind, postMediaSource, postNeedsVideoGenerate, postRenderState, postSnippet, postVerifyState, postsNeedingVideoGenerate, prePublishHoldBadge, prePublishHoldOf, preflightRecordOf, publishHistory, publishNowLabel, queueViewsFor, runPreflightLabel, safeLinkOut, showsByHandCard, snapToCadenceSlot, socialDeskTabs, sortForView, sprintSummary, staffTitleCount, startOfLocalDay, suggestedCaption, suggestedCaptionForPost, summarizeByChannel, toLocalInput, toPreflightPost, ui, useSocialStaff, videoReadyStaffMessage, videoRenderOutdated };
