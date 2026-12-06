import { s as SocialErrorCode, t as SocialProvider, u as SocialCredentials, R as ResolvedSocialContext, w as SocialContext, x as SocialChannel, y as SocialFormat, z as SocialAdapter, A as SocialPost, C as BufferSurfaceState } from './types-CRNs4QyS.cjs';
export { G as GoogleBusinessCredentials, L as LinkedInCredentials, E as MetaCredentials, F as SOCIAL_CHANNELS, H as SOCIAL_CONTRACT_VERSION, I as SOCIAL_FORMATS, k as SocialFetch, J as SocialPublishResult, K as SocialVisibility, T as TikTokCredentials, Y as YouTubeCredentials } from './types-CRNs4QyS.cjs';
import { Y as YoutubeTitleContext, D as DeskLogInput, B as BufferOwner, a as BufferChannelKind, b as BufferCutoverFlags, c as BufferQueuePost, d as BufferFetch, e as BufferSentLinkState, f as BufferListedPost } from './verify-run-CJbrrb9S.cjs';
export { A as AVERAGE_HASH_MAX_DISTANCE, g as BUFFER_ACCOUNTS, h as BUFFER_API_URL, i as BUFFER_FREE_15_MIN_REQUESTS, j as BUFFER_FREE_CHANNEL_CAP, k as BUFFER_FREE_DAILY_REQUESTS, l as BUFFER_FREE_LIFETIME_PER_NETWORK, m as BUFFER_FREE_QUEUE_CAP, n as BUFFER_FREE_USER_CAP, o as BUFFER_LIST_MAX_PAGES, p as BUFFER_LIST_PAGE_SIZE, q as BUFFER_MAX_SEND_ATTEMPTS, r as BUFFER_OWNER_WORKSPACE, s as BUFFER_POLL_INTERVAL_MS, t as BUFFER_POLL_STATUSES, u as BUFFER_RETRY_BASE_MS, v as BUFFER_SENDING_STATUSES, w as BrandFitHit, x as BrandFitRules, y as BufferAccountPlan, z as BufferChannelSlot, C as BufferCreateInput, E as BufferEditInput, F as BufferHandoffState, G as BufferMutationResult, H as BufferRemotePost, I as BufferSyncOutcome, J as BufferSyncPlan, K as BufferSyncRow, L as CAPTION_MATCH_MIN, M as ConnectionDirectory, N as ConnectionDirectoryRow, O as ConnectionInvalidationEvent, P as ConnectionSourceStatus, Q as DEFAULT_SOCIAL_ADAPTERS, R as DEMO_SOCIAL_WORKSPACES, S as DESK_LOG_ACTIONS, T as DESK_LOG_DESKS, U as DESK_LOG_OUTCOMES, V as DESK_LOG_PROBLEM_OUTCOMES, W as DESK_STEPS, X as DeskDailyCount, Z as DeskDiscrepancy, _ as DeskLogAction, $ as DeskLogDesk, a0 as DeskLogEvent, a1 as DeskLogFilter, a2 as DeskLogOutcome, a3 as DeskLogWriter, a4 as DeskStep, a5 as DeskStepInput, a6 as DeskWrite, a7 as DueSocialPost, a8 as FLEET_BRAND_FIT, a9 as FleetBrandFit, aa as LIVE_LINK_GRACE_MINUTES, ab as LiveLinkBackfillPlan, ac as LiveLinkBackfillRow, ad as PUBLISH_LOG_MAX, ae as PUBLISH_REASON_MIN, af as PlatformObservation, ag as PlatformPostProof, ah as PreflightCardSink, ai as PreflightSocialPostOptions, aj as PreflightSocialPostResult, ak as PublishLogEntry, al as PublishNowCheck, am as PublishNowKind, an as RepublishDuplicateGuard, ao as RepublishLiveCopy, ap as RepublishWhy, aq as RollbackPlan, ar as RowPublishVerdict, as as SOCIAL_CHANNEL_RULES, at as SOCIAL_MAX_ATTEMPTS, au as SOCIAL_RUN_BUDGET_MS, av as SOCIAL_UNVERIFIED_CODE, aw as SocialAdapterMap, ax as SocialChannelRule, ay as SocialCheckStage, az as SocialFailure, aA as SocialFixField, aB as SocialMediaNeed, aC as SocialPrePublishFlag, aD as SocialPrePublishHold, aE as SocialPrePublishResult, aF as SocialPreflightNotify, aG as SocialRunOptions, aH as SocialRunSummary, aI as SocialSchedulerStore, aJ as UNPUBLISHED_SOCIAL_WORKSPACES, aK as VERIFY_BACKFILL_DAYS, aL as VERIFY_DEFAULT_WINDOW_HOURS, aM as VERIFY_GRACE_MINUTES, aN as VERIFY_ON_OPEN_MIN_INTERVAL_MS, aO as VERIFY_ON_OPEN_WAIT_MS, aP as VERIFY_ROLLBACK_CAP, aQ as VerifiablePost, aR as VerifierStore, aS as VerifierSummary, aT as VerifyLookupCreds, aU as VerifyMedia, aV as VerifyOnOpenResult, aW as VerifyResult, aX as VerifyState, aY as YOUTUBE_CATEGORY_SCIENCE_TECH, aZ as YOUTUBE_INTERNAL_PAGE_NAMES, a_ as YOUTUBE_PLATFORM_TITLE_MAX, a$ as YOUTUBE_STAFF_NAV_SECTION_LABELS, b0 as YOUTUBE_TITLE_MAX, b1 as YoutubeSeoDraftInput, b2 as announceNeedsReview, b3 as announcePreflightOverride, b4 as appClientKeyName, b5 as applyBufferCreateResult, b6 as applyBufferPollNodes, b7 as applyBufferPollStatus, b8 as applyRollback, b9 as assertBufferAccountsFitFree, ba as assessPublishedPost, bb as averageHash, bc as averageHashDistance, bd as brandFitHoldReason, be as brandPublishNowCheck, bf as bufferAccount, bg as bufferConnectionSteps, bh as bufferCreatePost, bi as bufferCutoverKey, bj as bufferCutoverOn, bk as bufferDeletePost, bl as bufferEditPost, bm as bufferFleetCounts, bn as bufferFleetReportLines, bo as bufferGraphql, bp as bufferHandoffLabel, bq as bufferIdsOfMeta, br as bufferListChannels, bs as bufferListOrganizations, bt as bufferListPosts, bu as bufferMediaProblem, bv as bufferOwnerForWorkspace, bw as bufferOwnsChannel, bx as bufferPilotPreview, by as bufferPollNodes, bz as bufferPollPlan, bA as bufferPollRequestsPerDay, bB as bufferPollVariables, bC as bufferQueueRoom, bD as bufferReadPost, bE as bufferReadPostLink, bF as bufferRequestHasSecret, bG as bufferRetryDelayMs, bH as bufferRollback, bI as bufferSentLinkState, bJ as bufferSlot, bK as bufferSyncMetaPatch, bL as bufferWorkspaceChannel, bM as buildBufferCreateInput, bN as buildConnectionDirectory, bO as buildDeskEvent, bP as canManageBufferConnection, bQ as captionOverlap, bR as captionTitleLine, bS as claimBufferSend, bT as classifyBufferRemote, bU as connectionDirectoryRow, bV as connectionExpiry, bW as connectionInvalidated, bX as connectionInvalidationEvents, bY as deskDailyCounts, bZ as deskEventLabel, b_ as deskLogSchemaSql, b$ as deskStep, c0 as draftYoutubeSeo, c1 as dropOffBrandSentences, c2 as duplicateHashtags, c3 as executeBufferSync, c4 as filterDeskEvents, c5 as findOffBrandTerms, c6 as findYoutubeInternalPageName, c7 as flagUnverifiedPublish, c8 as fleetBrandKeyOf, c9 as galleryCaptureHealth, ca as isBufferChannelKind, cb as isBufferOwner, cc as isDemoSocialWorkspace, cd as isFalsePublished, ce as isForcedHandPostChannel, cf as isOverduePost, cg as lateBy, ch as liveLinkOverdue, ci as loggedSchedulerStore, cj as lookupBufferPost, ck as lookupFacebookPost, cl as lookupInstagramMedia, cm as lookupYouTubeVideo, cn as mediaProblems, co as normalizeBufferWorkspace, cp as normalizeCaption, cq as observePublishedPost, cr as openDeskDiscrepancies, cs as parseConnectionDirectoryRows, ct as planBufferSync, cu as planFalsePublishedRollback, cv as planLiveLinkBackfill, cw as platformPostProof, cx as platformPostUrl, cy as prePublishCheck, cz as preflightCardSink, cA as preflightSocialPost, cB as publishSocialPost, cC as readPublishLog, cD as readSocialPrePublishHold, cE as redactBufferSecret, cF as redactDeskMeta, cG as redactDeskSecrets, cH as removeSocialPost, cI as replaceYoutubeDescriptionHook, cJ as republishDuplicateGuard, cK as republishEligibility, cL as resetVerifyOnDeskOpen, cM as runDueSocialPosts, cN as runPublishVerifier, cO as safeConnectionIdentity, cP as selectBufferSends, cQ as setPreflightCardSink, cR as socialFixFieldFor, cS as socialHoldReason, cT as socialPrePublishHold, cU as socialPreflightCheckSet, cV as socialPreflightFingerprint, cW as socialPreflightGate, cX as socialPreflightRecordOf, cY as socialRetryDelayMinutes, cZ as socialRowPublishVerdict, c_ as socialVideoQuietHours, c$ as storedLiveLink, d0 as syncBufferAfterChange, d1 as validateSocialPost, d2 as verifyOnDeskOpen, d3 as verifyTarget, d4 as visibleBufferChannels, d5 as withCaptionTitleLine, d6 as withPlatformPostUrl, d7 as withPreflightRecord, d8 as withPublishLog, d9 as withSocialUtm, da as withoutBufferOwnedConnections, db as withoutBufferOwnedRows, dc as youtubeCaptionTitleProblem, dd as youtubeCategoryId, de as youtubeChapterLines, df as youtubeSeoFromAiMeta, dg as youtubeTags, dh as youtubeTitle, di as youtubeTitleBlocked, dj as youtubeTitleCount } from './verify-run-CJbrrb9S.cjs';
export { S as StoredVideoShake, V as VIDEO_SHAKE_MAX_PX, v as videoShakeFor, a as videoShakeMessage } from './video-shake-policy-BOwY-KgN.cjs';
import { a as SocialAlertStore, b as SocialAlertSend, c as SocialAlertRecord, d as SocialStaffNotification, e as SocialAllowlist } from './account-usable-CgN3KZiX.cjs';
export { A as AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID, f as AURAFLUX_FACEBOOK_PAGE_ID, g as AURAFLUX_LINKEDIN_ORG_URN, B as BUSINESS_ROCKET_FACEBOOK_PAGE_ID, h as BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT, F as FCW_FACEBOOK_PAGE_ID, M as META_PAGE_ID_ALIASES, P as PAVILION_FACEBOOK_CLASSIC_PAGE_ID, i as PAVILION_FACEBOOK_PAGE_ID, j as PAVILION_LINKEDIN_ORG_URN, k as PERSONAL_LINKEDIN_WORKSPACES, R as ROB_REFERRALS_FACEBOOK_PAGE_ID, l as ROB_REFERRALS_YOUTUBE_CHANNEL_ID, m as SocialAccountHealthColumns, n as SocialAccountState, o as SocialAccountUsability, S as SocialAccountUsableOpts, p as SocialAllowlistState, q as SocialConnectionStatus, r as SocialFailureClass, U as UsableAccountLike, s as allowlistAlertBrand, t as checkSocialAllowlist, u as createTimedCache, v as defaultSocialAllowlist, w as failingSinceText, x as findNotificationForMute, y as fleetSetupNotifications, z as formatEt, C as formatSocialConnectionsSection, D as isPinnedSocialRef, E as lastErrorLine, G as lastOkLine, H as memorySocialAlertStore, I as parseSocialConnections, J as publishFailureInfo, K as raiseSocialAlert, L as reconnectDueNotification, N as resolveSocialAlert, O as runSocialAllowlistCheck, Q as socialAccountChannels, T as socialAccountHealthMigrationSql, V as socialAccountNetwork, W as socialAccountRef, X as socialAccountUsability, Y as socialAccountUsable, Z as socialAlertKey, _ as socialConnectionFailing, $ as socialConnectionNotifications, a0 as socialConnectionsBannerText, a1 as socialConnectionsDigest, a2 as socialErrorSuperseded, a3 as socialNetworkLabel, a4 as sqlSocialAlertStore, a5 as usableSocialChannels } from './account-usable-CgN3KZiX.cjs';
export { A as ApplyGeoHashtagOpts, G as GeoHashtagMode, a as GeoHashtagPolicy, b as applyGeoHashtagPolicy, c as applyGeoHashtagsToCaption, d as brandNameForGeoPolicy, e as gbpHashtagMessage, f as gbpHashtagsLeft, h as gbpSendText, g as geoHashtagPolicyForBrand, j as isGbpChannel, i as isLocationHashtag, s as stripGbpHashtags } from './geo-hashtags-CGeGh7qV.cjs';
import { b as ShortScriptGate, S as ShortScriptRetryStep } from './media-conform-US6B17Rg.cjs';
export { C as CONFORM_PRESET_IDS, c as CREATIVE_OUTPUT_SAR, d as CREATIVE_PRESETS, e as ConformMode, f as ConformPlan, g as ConformTarget, h as ConformTargetResult, i as ConformedImage, j as CreativeAspect, k as CreativeCheck, l as CreativeIssue, m as CreativeMedia, n as CreativeOverlay, o as CreativePreset, F as FEED_SAFE_ZONE, G as GBP_SQUARE_SAFE_ZONE, M as MeasuredMedia, N as NATURAL_WORDS_PER_SECOND, P as ProbedMedia, R as Rect, p as SHORT_FORM_SAFE_ZONE, q as SHORT_MAX_SECONDS, r as SHORT_MAX_WORDS_PER_SECOND, s as SHORT_MIN_SCENE_SECONDS, t as SHORT_MIN_SECONDS, u as SHORT_SCRIPT_HOW_TO_PASS, v as SHORT_SCRIPT_RETRY_STEPS, w as SHORT_SCRIPT_WORDS, x as SHORT_TARGET_SECONDS, y as SHORT_VOICE_CHARS, z as SafeZone, a as SharpLike, A as ShortPaceInput, B as ShortPaceVerdict, D as StaffMediaSpec, E as approveCreativeProblems, H as bufferCreativeProblem, I as conformImageBytes, J as conformImageForChannel, K as conformPlan, L as conformTargetFor, O as countScriptWords, Q as creativeCheckMessage, T as creativePresetFor, U as describeMeasured, V as estimateSpokenSeconds, W as ffmpegConformArgs, X as ffmpegConformFilter, Y as gbp4x3Enabled, Z as isShortVideo, _ as logoBox, $ as paceOverLimitText, a0 as probeRemoteMedia, a1 as publishCreativeProblems, a2 as safeBox, a3 as shortPaceVerdict, a4 as shortScriptFits, a5 as shortScriptGate, a6 as socialChannelOf, a7 as staffMediaSpecs, a8 as staffNetworks, a9 as strictSizeProblem, aa as validateCreative, ab as voiceoverScriptOf } from './media-conform-US6B17Rg.cjs';
import { S as SocialGeneratorHooks } from './apply-rKNBazXH.cjs';
export { F as FittedThumbnail, R as RemediatedThumbnail, a as SocialApplyResult, T as ThumbnailSharpLike, U as UploadReadyThumbnail, Y as YOUTUBE_THUMBNAIL_MAX_BYTES, b as YOUTUBE_THUMBNAIL_MIN_WIDTH, c as YouTubeThumbnailStep, d as applySocialDirectives, e as dropBannedSentences, f as fitYouTubeThumbnail, g as formatMediaMisfit, n as nextFreeDay, p as postScriptWords, r as remediateYouTubeThumbnail, h as revoiceRefusal, s as socialCodeFixBodyProblem, i as socialDirectiveSupport, j as stripHashtags, t as thumbnailContentType, k as truncateAtWord, y as youtubeThumbnailForUpload, l as youtubeTitleFromCaption } from './apply-rKNBazXH.cjs';
import { S as SocialCurrentUi, a as SocialImageVision, b as SocialPreflightPost, c as PreflightCheck, d as SocialPreflightInput } from './image-pool-C_IpEX7H.cjs';
export { A as AF_AV_SYNC_TOLERANCE_SEC, e as AF_END_CARD_SEC, f as AF_EXPECTED_VERTICAL, g as AF_LOUDNORM, h as AF_MAX_UPSCALE_RATIO, i as AF_NAME_BAR_BOTTOM_SHARE, j as AF_NAME_BAR_MAX_SHARE, k as AF_OUTPUT_CHECK_IDS, l as AF_PIPELINE_CHECK_IDS, m as AF_PLATFORM_UI_BOTTOM_SHARE, n as AF_UPSCALE_SLACK, o as AF_VIDEO_OUTPUT_CHECKS, p as AF_VIDEO_OUTPUT_SOURCE, q as AdaptedFeedCopy, r as AfCaptionFacts, s as AfCaptionPlacement, t as AfCropPanel, u as AfFeatureSummary, v as AfOutputResult, w as AfOutputSeverity, x as AfOutputSize, y as AfStreamDurations, z as AssetOrigin, B as AssetOriginCounts, C as BuildPreflightChecklistInput, D as CHANNEL_SPEC_SHORT_PACE, E as CHANNEL_SPEC_VOICE_ID, F as CONTENT_PREFLIGHT_CHECKS, G as ChannelSpec, H as ChannelSpecBrand, I as ChannelSpecCheck, J as ChannelSpecImageSource, K as ChannelSpecMedia, L as ChannelSpecProblem, M as ChannelSpecPublish, N as ChannelSpecRepetition, O as ChannelSpecText, Q as ChannelSpecVoice, R as ComingSoonClaim, T as DAY_REPEAT_TOPIC_CHECK, U as DEFAULT_IMAGE_MIX_MAX_SHARE, V as DEFAULT_IMAGE_MIX_WEIGHTS, W as DEFAULT_NO_EMOJI_CHANNELS, X as DayTopicRepeat, Y as FEED_IMAGE_REQUIRED_CHANNELS, Z as FEED_REUSE_CHANNELS, _ as FIT_PNG_KEY, $ as FeedLinkMode, a0 as FeedPack, a1 as FeedPreflightExpectation, a2 as FeedReuseRule, a3 as FeedSlotLike, a4 as GBP_PROFILE_VIDEO_MAX_ATTEMPTS, a5 as GENERIC_POOL_WORDS, a6 as GbpProfileVideoDue, a7 as GbpProfileVideoMeta, a8 as HARD_REMAKE_GUARD, a9 as IMAGE_CAPTION_LADDER, aa as IMAGE_CHECK_IDS, ab as IMAGE_DIRECTIVE, ac as IMAGE_FRAMED_LADDER, ad as IMAGE_GALLERY_LADDER, ae as IMAGE_MIX_SOURCES, af as IMAGE_PICKER_HOSTS, ag as IMAGE_SIZE_LADDER, ah as IdeaCapacityRow, ai as IdeaCatalogItem, aj as IdeaKitLike, ak as IdeaPoolSources, al as IdeaSlot, am as IdeaSource, an as ImageCapacityRow, ao as ImageCheckOptions, ap as ImageCredit, aq as ImageMixCounts, ar as ImageMixPolicy, as as ImageMixRule, at as ImageMixSource, au as ImagePlanMix, av as ImagePoolKind, aw as ImagePoolSources, ax as ImageSlot, ay as ImageSlotPick, az as ImageSourceMixRow, aA as ImageSourceOrder, aB as ImageSourceUse, aC as LANE_REUSE_RULES, aD as LaneMakerProblem, aE as LaneReuseLeftover, aF as LaneReuseMode, aG as LaneReusePick, aH as LaneSlotLike, aI as MONTH_FILL_SPEC_FIELDS, aJ as MixCandidate, aK as MixPickNote, aL as MonthFeedReuseDeps, aM as MonthFillChannelSummary, aN as MonthFillDetail, aO as MonthFillPost, aP as MonthFillPreflightRecord, aQ as MonthFillRow, aR as MonthFillRunDeps, aS as MonthFillStore, aT as MonthRecycleDeps, aU as MonthRepeat, aV as MonthWordBudgetRow, aW as MonthWordRule, aX as OUTREACH_CHECK_IDS, aY as OUTREACH_PLACEHOLDER_PHRASES, aZ as OUTREACH_SUBJECT_MAX, a_ as OVERLAY_PNG_KEY, a$ as OutreachHit, b0 as PACE_PREFLIGHT_CHECKS, b1 as PREFLIGHT_BLOCKER_LABEL, b2 as PREFLIGHT_GROUPS, b3 as PREFLIGHT_MAX_RETRIES, b4 as PREFLIGHT_OVERRIDE_REASON_MIN, b5 as PREFLIGHT_SPEC_FIELDS, b6 as PoolIdea, P as PoolImage, b7 as PoolImageSource, b8 as PreflightApply, b9 as PreflightAttempt, ba as PreflightBlocker, bb as PreflightCardEvent, bc as PreflightCardSinkFn, bd as PreflightCatalogEntry, be as PreflightCheckResult, bf as PreflightChecklistRow, bg as PreflightChecklistSummary, bh as PreflightDirective, bi as PreflightFailure, bj as PreflightFixGapsOutcome, bk as PreflightGate, bl as PreflightGroup, bm as PreflightImageFacts, bn as PreflightImageSubject, bo as PreflightItemNotify, bp as PreflightJob, bq as PreflightJobOptions, br as PreflightJobResult, bs as PreflightJobStore, bt as PreflightKind, bu as PreflightLadderStep, bv as PreflightOverride, bw as PreflightPicture, bx as PreflightRecord, by as PreflightRegenerate, bz as PreflightRegenerateResult, bA as PreflightRegistry, bB as PreflightRequirement, bC as PreflightRetryLine, bD as PreflightRetryOptions, bE as PreflightRetryResult, bF as PreflightReviewItem, bG as PreflightRowState, bH as PreflightRunResult, bI as PreflightSkippedStep, bJ as PreflightStatus, bK as PreflightStepApplied, bL as PreflightStepOptions, bM as PreflightStepResult, bN as PreflightSummary, bO as PreflightTarget, bP as PreflightUnsupported, bQ as RECYCLE_MAX_SHARE, bR as RECYCLE_MIN_DAYS, bS as RECYCLE_WINDOW_DAYS, bT as RELEVANCE_FLOOR_SOURCES, bU as REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND, bV as RankImagePoolOpts, bW as RankedPoolImage, bX as RecycleOpts, bY as RecyclePick, bZ as SOCIAL_PREFLIGHT_CHECKS, b_ as STILL_CROPPED_MESSAGE, b$ as STILL_UNVERIFIED_MESSAGE, c0 as SocialCheck, c1 as SocialPreflightBrand, c2 as SocialPreflightFacts, c3 as SocialPreflightSibling, c4 as SocialPreflightStage, c5 as SocialVideoTiming, c6 as StillFitMark, c7 as UNSPLASH_NOT_CONFIGURED, c8 as UnsplashCallError, c9 as UnsplashImageSpec, ca as UnsplashOrientation, cb as UnsplashResult, cc as UnsplashSpecResult, cd as WRITING_DIRECTIVE, ce as WRITING_JOBS_SQL, cf as WRITING_JOBS_TABLE, cg as WRITING_RECIPIENT_CHECKS, ch as WritingBanPattern, ci as WritingBannedHit, cj as WritingBrandRules, ck as WritingCheckScope, cl as WritingCompliance, cm as WritingDraft, cn as WritingFacts, co as WritingHooks, cp as WritingJobItem, cq as WritingJobRunOptions, cr as WritingJobsDb, cs as WritingLinkStatus, ct as WritingPreflightInput, cu as WritingQueueResult, cv as WritingRecipient, cw as WritingRewriteRequest, cx as WritingStage, cy as adaptFeedCopy, cz as addOutreachSignOff, cA as aiImageRecorded, cB as altTextFrom, cC as announcePreflight, cD as appendOutreachSignature, cE as applyWritingDirectives, cF as assertPreflightCheck, cG as assetOriginCounts, cH as assetOriginLine, cI as assetOriginOf, cJ as attachLaneReuseCovers, cK as avoidIdeasDirection, cL as bannedWordsCheck, cM as brandFitCheck, cN as buildIdeaPool, cO as buildImagePool, cP as buildPreflightChecklist, cQ as buildPreflightRecord, cR as cadenceLaneMakerProblems, cS as captionRequiredCheck, cT as catalogEntryApplies, cU as catalogRequirements, cV as channelAllowedCheck, cW as channelAspectCheck, cX as channelCanvas, cY as channelImageSourceMix, cZ as channelPolicyCheck, c_ as channelSpecHasField, c$ as channelSpecPrompt, d0 as checkAgainstChannelSpec, d1 as checkAvSync, d2 as checkCaptionsSafeZone, d3 as checkCropUpscale, d4 as checkFeaturesDelivered, d5 as checkOutputResolution, d6 as checklistReadinessProblems, d7 as cleanIdeaText, d8 as codeFixKeepsBodyCheck, d9 as compactDirectionLines, da as createPreflightRegistry, db as currentUiCheck, dc as dayIdeasOnOtherChannels, dd as dayTopicRepeatAcrossChannels, de as dedupeHashtags, df as directivesKey, dg as dropHtmlPicture, dh as dropMarkdownPicture, di as dropSentences, dj as dropSentencesWith, dk as emojiPolicyCheck, dl as emptyMixCounts, dm as evaluatePreflightChecks, dn as expectedFeedPreflight, dp as feedReuseRule, dq as feedSlotKey, dr as fillMergeTagFallbacks, ds as findBannedWords, dt as findComingSoonClaims, du as findDoubledWords, dv as findEmoji, dw as findFirstPersonPlural, dx as findPlaceholderOpener, dy as findPlaceholderValues, dz as findTrackingClaims, dA as findUnresolvedMergeTags, dB as findWritingTermHits, dC as finishRenderedPosts, dD as forbiddenMixSourcesForSpec, dE as framedStillCheck, dF as freshIdeaPool, dG as galleryConfirmedCheck, dH as galleryPickConfirmed, dI as gbpHashtagReason, dJ as gbpProfileVideosDue, dK as groupPreflightRows, dL as hasOutreachSignOff, dM as hashtagDuplicates, dN as hashtagDuplicatesCheck, dO as hashtagsIn, dP as htmlPictures, dQ as ideaCapacityLines, dR as ideaCapacityPreflightEvent, dS as ideaKey, dT as ideaPoolCapacity, dU as imageCapacityLines, dV as imageCapacityPreflightEvent, dW as imageCaptionCheck, dX as imageExactSizeCheck, dY as imageFramedStillCheck, dZ as imageGalleryConfirmedCheck, d_ as imageMatchesCaptionCheck, d$ as imageMixCandidates, e0 as imageMixRuleFor, e1 as imageMixSourceOf, e2 as imagePoolCapacity, e3 as imagePreflightChecks, e4 as imageRequiredForFeedCheck, e5 as imageSizeFromBytes, e6 as imageSourceKey, e7 as imageSourceKeysOf, e8 as imageSourceMixLines, e9 as imageSourceMixRows, ea as imageSourceOrder, eb as imageSourceProblem, ec as imageSourcesUsedOnChannel, ed as instagramFramingCheck, ee as isGenericImageQuery, ef as isGoneLink, eg as isMediaContentType, eh as isScreenshotStill, ei as isUnapprovedVideoUrl, ej as isVideoPost, ek as laneDayKey, el as laneFormat, em as laneReuseDraft, en as laneSlotsInWindow, eo as laneWeekKey, ep as linkUtmCheck, eq as mapUnsplashResults, er as markdownPictures, es as marketingBanCheck, et as measuredVsLimit, eu as memoryWritingJobsDb, ev as minDurationCheck, ew as mixCountsLine, ex as mixSourceOfPool, ey as monthIdeasToAvoid, ez as monthPlanRows, eA as monthRepeatOnPlatform, eB as monthWordAllowance, eC as monthWordBudget, eD as newPreflightJob, eE as nextDirectives, eF as noEmojiChannelsOf, eG as onePerDayCheck, eH as outreachCopyChecks, eI as outreachSignerName, eJ as overridePreflight, eK as pickTopicAvoiding, eL as pickedUnsplashPhoto, eM as pictureSubject, eN as planAssetOriginCounts, eO as planFeedPacks, eP as planIdeasForSlots, eQ as planImagesForSlots, eR as planRecycle, eS as planShortLaneReuse, eT as poolAspectFit, eU as poolContentWords, eV as poolImageFromGallery, eW as poolImageFromSite, eX as poolImageMeta, eY as poolImagesFromUnsplash, eZ as poolRelevance, e_ as poolRelevanceProblem, e$ as poolStem, f0 as poolWords, f1 as postEngagement, f2 as postImageMixSource, f3 as preflightCatalog, f4 as preflightChecklistSummary, f5 as preflightFixGaps, f6 as preflightGate, f7 as preflightGroupOf, f8 as preflightHash, f9 as preflightHoldReason, fa as preflightJobWaiting, fb as preflightNow, fc as preflightRetryHistory, fd as preflightSummary, fe as probeImage, ff as probeImages, fg as probeWritingImages, fh as probeWritingLinks, fi as productFactsCheck, fj as publicFetchCheck, fk as publicPathCheck, fl as publishNoDuplicateCheck, fm as publishPlatformIdCheck, fn as queuePreflightJob, fo as queueWritingJob, fp as rankImagePool, fq as rankStillsForChannel, fr as readImageCredit, fs as readPngText, ft as readPreflightJob, fu as readPreflightRecord, fv as readStillFit, fw as readWritingJob, fx as readableWritingText, fy as recycleEligibility, fz as recycledPoolImages, fA as renderMonthFill, fB as renderMonthFillPreflightPlan, fC as renderMonthWordBudget, fD as renderOutreachFallbacks, fE as renderPreflightMarkdown, fF as renderVersionCheck, fG as repairDoubledWords, fH as repairPlaceholderOpener, fI as repairPlaceholderValues, fJ as replaceWritingDashes, fK as republishNoDuplicateRefusal, fL as resolveChannelSpec, fM as retiredUiMatch, fN as reviewItemLines, fO as runGbpProfileVideos, fP as runMonthFill, fQ as runPreflight, fR as runPreflightJob, fS as runPreflightWithRetries, fT as runWritingJobs, fU as safePreflightText, fV as sceneReadableCheck, fW as setHtmlPictureAlt, fX as setMarkdownPictureAlt, fY as shakeCheck, fZ as shapeCopyToSpec, f_ as sharedVideoCheck, f$ as shortenOutreachSubject, g0 as socialAssetKey, g1 as socialContentHash, g2 as socialDeclaredMediaKind, g3 as socialIdeaKey, g4 as socialIdeaText, g5 as socialPostIsShort, g6 as socialPreflightKind, g7 as socialPreflightRegistry, g8 as specAllowsAiImages, g9 as specGaps, ga as specProblemsAsAvoid, gb as splitOutreachFooter, gc as stampedVideoTiming, gd as stepPreflightJob, ge as stillFramingProblem, gf as stripEmoji, gg as summarizeMonthFill, gh as sweepPreflightJobs, gi as sweepWritingJobs, gj as targetMatchesPostCheck, gk as thumbnailSizeCheck, gl as toFirstPersonSingular, gm as unsplashCropUrl, gn as unsplashErrorMessage, go as unsplashImageSpec, gp as unsplashOrientation, gq as unsplashPhotoUrl, gr as unsplashPick, gs as unsplashPoolSearch, gt as unsplashQueryForPost, gu as unsplashSearch, gv as unsplashSearchUrl, gw as unsplashUtm, gx as voiceDontTerms, gy as voicePaceCheck, gz as waitingWritingJobs, gA as whyFailedText, gB as withPhotoCredit, gC as withPngText, gD as wordUsed, gE as writingBanFromPatterns, gF as writingDirectiveSupported, gG as writingFixGaps, gH as writingImageChecks, gI as writingImageSubjects, gJ as writingJobsReady, gK as writingLinkWarnings, gL as writingLinks, gM as writingOrigin, gN as writingPictures, gO as writingPreflightChecks, gP as writingPreflightFingerprint, gQ as writingPreflightRegistry, gR as writingRewriteLines, gS as youtubeTitleCheck } from './image-pool-C_IpEX7H.cjs';
export { B as BannedTermHit, P as PAVILION_APPROVED_SHMS_CAPTURE_RE, a as PAVILION_DEMO_CAPTURE_RE, b as PAVILION_INTERNAL_CAPTURE_RE, c as PAVILION_MARKETING_BANNED_RE, d as PAVILION_MARKETING_BANNED_TERMS, f as findBannedPavilionMarketingTerms, i as isBannedPavilionMarketingSource, e as isPavilionDemoTenantHost } from './pavilion-marketing-ban-DV4uHMdz.cjs';
import './compositor-DAUvi7xl.cjs';

type SocialStaffAlert = {
    org: string;
    workspaceId: string;
    staffUrl: string;
    title: string;
    body: string;
    fingerprint: string;
};
/** Drop bearer tokens and query secrets before a board body is stored. */
declare function safeSocialAlertText(text: string): string;
/** One board alert for generate, publish, and voice-cap failures. Never logs the board key. */
declare function reportSocialStaffAlert(input: SocialStaffAlert): void;
/** Collapse slug variants (cash-for-junk-cars-calgary vs cashforjunkcarscalgary) to one stable marker. */
declare function normalizeAlertFingerprint(fp: string): string;

type VideoStatNetwork = 'youtube' | 'instagram' | 'tiktok';
type VideoStatRequest = {
    network: VideoStatNetwork;
    externalId: string;
    /** Omitted when the channel is not connected. Never logged. */
    accessToken?: string | null;
    label?: string;
};
type VideoStatRow = {
    network: string;
    externalId: string;
    name: string;
    views: number;
    likes: number;
    comments: number;
    shares: number;
    error?: string;
};
/**
 * Seed rows and staff-surface names that are not brand content.
 * Page and route names (Pavilion `pv-client-staff` "School Client Staff",
 * AuraFlux `af-home` "Customer video home") were used as Fill topics and then
 * as the video title. Those rows are not published videos to report.
 */
declare function isHiddenAnalyticsPost(text: string | null | undefined): boolean;
/** True when Meta/TikTok say the object is gone or unreadable. */
declare function isGonePostError(message: string | null | undefined): boolean;
/**
 * Per-video stats from YouTube statistics, Instagram insights, and TikTok video query.
 * Missing tokens return zeros and a plain error. Demo sessions do not call the networks.
 */
declare function readPerVideoStats(input: {
    workspaceId?: string | null;
    demo?: boolean;
    videos: VideoStatRequest[];
    fetchImpl?: typeof fetch;
}): Promise<{
    videos: VideoStatRow[];
    error?: string;
}>;

/** Staff OAuth state lives for 15 minutes. */
declare const OAUTH_STATE_TTL_MS: number;
/**
 * Same-origin Staff path only.
 * Rejects absolute URLs, protocol-relative paths, and backslashes.
 */
declare function safeReturnPath(raw: string | null | undefined, fallback?: string): string;
declare function signState(payload: Record<string, unknown>, secret: string, now?: number, ttlMs?: number): string;
declare function verifyState<T extends Record<string, unknown>>(token: string | null | undefined, secret: string, now?: number): (T & {
    exp: number;
}) | null;

declare class SocialPublishError extends Error {
    readonly code: SocialErrorCode;
    readonly retryable: boolean;
    readonly status?: number;
    /** Set when the video is already on YouTube and a later step failed. */
    readonly externalId?: string;
    /** PLAT-529: Meta Graph error code when Meta answered with one (190, 2207027, ...). */
    metaCode?: number;
    constructor(code: SocialErrorCode, message: string, status?: number, externalId?: string);
}
declare function codeForStatus(status: number): SocialErrorCode;
declare function normalizeSocialError(err: unknown): SocialPublishError;
declare function resolveSocialContext(ctx?: SocialContext): ResolvedSocialContext;
declare function expectProvider<P extends SocialProvider>(creds: SocialCredentials, provider: P): Extract<SocialCredentials, {
    provider: P;
}>;
declare function errorText(body: unknown): string;
type ErrorClassifier = (status: number, body: unknown) => {
    code: SocialErrorCode;
    message: string;
    metaCode?: number;
} | null;
declare function requestJson<T>(ctx: ResolvedSocialContext, label: string, url: string, init?: RequestInit, classify?: ErrorClassifier): Promise<{
    data: T;
    headers: Headers;
    status: number;
}>;
declare function fetchMediaBytes(ctx: ResolvedSocialContext, label: string, url: string): Promise<ArrayBuffer>;
declare function bearer(token: string, extra?: Record<string, string>): Record<string, string>;

/**
 * PLAT-548: text+image posts carry our own on-screen caption (the headline band). The composer
 * marks each PNG it makes with a tEXt chunk (`hskrg:overlay`), and the draft meta records it
 * (ai_meta.imageOverlay). Approve reads either one, so no OCR is needed. No Node imports: the
 * root entry uses it.
 */

/** Readable on a phone: at most this many characters in the burned headline. */
declare const OVERLAY_TEXT_MAX = 48;
/** Stored with the draft (ai_meta.imageOverlay). `url` ties it to the image it was burned into. */
type ImageOverlayStamp = {
    text: string;
    url: string;
};
/**
 * The headline to burn into a text+image post: the writer's overlayText, else the first words of
 * the hook. At most OVERLAY_TEXT_MAX characters, never cut mid-word, no trailing punctuation.
 */
declare function postOverlayText(overlayText: string | null | undefined, fallback?: string | null): string;
/** A text+image post (single image or carousel): images, no video. */
declare function isTextImagePost(post: {
    imageUrls?: readonly string[] | null;
    videoUrl?: string | null;
    format?: string | null;
}): boolean;
/**
 * What the stored draft says about the first image's overlay: true (ours, with text), or null
 * when unknown (then Approve reads the PNG marker). An operator confirm counts as true.
 */
declare function imageOverlayFromMeta(aiMeta: Record<string, unknown> | null | undefined, imageUrl: string | null | undefined): boolean | null;
declare const IMAGE_OVERLAY_MESSAGE = "Image has no on-screen caption text. Use New image (site or gallery) so the headline band is added, or pick an image that already shows the caption.";
/** Shown (not blocking) where the brand has not wired Add caption yet (requireImageCaption off). */
declare const IMAGE_OVERLAY_WARNING = "No on-screen caption: add one when Add caption is available.";

/** Recorded approver for Social, Video, SEO, and Outbound reviews. */
declare const GROK_APPROVER = "grok-bot";
declare const GROK_BRANDS: readonly ["pavilion", "businessrocket", "auraflux", "fcw", "cfjc"];
type GrokBrand = (typeof GROK_BRANDS)[number];
/**
 * Most posts one channel may hold in a week: Rob's per channel cadence (CHANNEL_CADENCE_V2, 11/26),
 * every lane added up (image and video together; an every-other-week lane counts in the week it
 * runs). PLAT-836: the old fixed caps (Facebook, Instagram, LinkedIn and TikTok 3, Google Business 2)
 * were below the cadence the month fill plans (Facebook 4, Instagram 5, LinkedIn 4, TikTok 5,
 * Google Business 3), so Approve refused cadence slots as "at its weekly cap".
 */
declare function cadenceWeeklyCap(channel: string): number;
/** Shared weekly cap. Image and video posts count together. */
declare const GROK_WEEKLY_CAP: Record<SocialChannel, number>;
/**
 * Rob 12/3: image+text comes back on the same platform only after 90 days, and may be used on other
 * platforms any time (the month fill's imageSourcesUsedOnChannel uses the same number).
 */
declare const IMAGE_SAME_CHANNEL_DAYS = 90;
declare const YOUTUBE_SHORT_CAP = 3;
declare const YOUTUBE_LONG_CAP = 1;
type GrokQueuedPost = {
    id: string;
    channel: SocialChannel;
    status: string;
    scheduledAt: string;
    format: SocialFormat | string;
    imageHash?: string;
    videoKey?: string;
};
type GrokCandidate = GrokQueuedPost & {
    brand: GrokBrand;
};
type GrokReview = {
    ok: boolean;
    approver: typeof GROK_APPROVER;
    reviewedAt: string;
    note: string;
    /** 'by_hand' is never returned anymore; kept in the type so older callers compile. */
    next: 'schedule' | 'by_hand' | 'block';
    block?: string;
    remaining: {
        week: number;
        dayFree: boolean;
    };
};
/** ISO week for a timestamp, using the America/New_York civil date. */
declare function grokIsoWeek(iso: string): string;
declare function grokDayKey(iso: string): string;
/** 8x8 difference hash. `gray` is row-major, one byte per pixel. */
declare function differenceHash(gray: Uint8Array, width: number, height: number): string;
declare function grokBrandForWorkspace(workspaceId: string): GrokBrand;
/**
 * Nothing is by hand anymore. A channel publishes through Buffer or natively, is Off, or is not
 * managed by us (FCW GBP). Off and not managed block approval with a reason. `byHand` stays in the
 * return type, always false, so older callers compile.
 */
declare function grokByHand(brand: GrokBrand, channel: SocialChannel): {
    byHand: false;
    error?: string;
};
declare function reviewGrokApproval(candidate: GrokCandidate, queue: readonly GrokQueuedPost[], reviewedAt?: string): GrokReview;
type GrokPublishPlan = {
    dryRun: true;
    action: 'queued_by_hand' | 'would_publish' | 'blocked';
    published: false;
    reason: string;
};
/** Plans the publish step. dryRun is required and this function never calls a network. */
declare function planGrokPublish(review: GrokReview, opts: {
    dryRun: true;
    connected: boolean;
}): GrokPublishPlan;
declare function fleetReportLines(counts: {
    duplicatesBlocked: number;
    grokApprovals: number;
    autoPublished: number;
    buffer?: {
        pendingHandoff: number;
        queued: number;
        published: number;
        failed: number;
    };
}): string[];
declare function planSeoApply(input: {
    surface: 'mainwp' | 'next';
    host?: string;
    postType?: string;
    before: string;
    after: string;
}): {
    ok: boolean;
    error?: string;
    apply?: 'mainwp' | 'pull_request';
    revert?: {
        restore: string;
    };
};
declare function defaultOutboundAuto(): {
    enabled: false;
};
declare function outboundAutoMayEnable(stats: {
    bounceRate: number;
    complaintRate: number;
    windowDays: number;
}): {
    ok: boolean;
    reason: string;
};
declare function reviewOutboundStep(input: {
    reviewedBy: string | null;
    autoEnabled: boolean;
    bounceRate: number;
    complaintRate: number;
    windowDays: number;
    replied: boolean;
    deducedAddress: boolean;
    subject: string;
    body: string;
    brand: GrokBrand;
    usesBrandPostalAddress: boolean;
}): {
    maySend: boolean;
    approver: typeof GROK_APPROVER | null;
    note: string;
};

/**
 * Staff self-edit for a queued YouTube post.
 * Live field messages live in @hskrg/social-staff (youtube-rules.ts). Keep the two in step.
 */

type YoutubeChapter = {
    at: string;
    label: string;
};
type YoutubeStaffFields = {
    title: string;
    hook: string;
    body: string;
    cta: string;
    chapters: YoutubeChapter[];
    tags: string[];
    categoryId: string;
    visibility: 'public' | 'private';
    format: 'short' | 'video';
    thumbnailUrl: string;
    thumbnailBytes?: number;
    thumbnailWidth?: number;
    thumbnailHeight?: number;
    scheduledAt: string | null;
    /** False when staff did not move the time picker. */
    scheduleChanged?: boolean;
    /** Seconds known from the video file. Used for chapter rules. */
    durationSeconds?: number;
};
type YoutubeFieldProblem = {
    field: string;
    message: string;
};
type YoutubeEditLogEntry = {
    at: string;
    by: string;
    field: string;
    old: string;
    next: string;
};
/** Split a stored description into the fields staff edit. Structural lines stay out of the hook. */
declare function parseYoutubeDescription(text: string): {
    hook: string;
    body: string;
    cta: string;
    chapters: YoutubeChapter[];
};
declare function composeYoutubeDescription(parts: {
    hook: string;
    body: string;
    cta: string;
    chapters: YoutubeChapter[];
}): string;
declare function stampToSeconds(at: string): number | null;
/** Plain-English problems for the fields staff are editing. Empty means the edit can save. */
declare function youtubeStaffProblems(fields: YoutubeStaffFields, context: YoutubeTitleContext & {
    durationSeconds?: number;
    workspaceId?: string | null;
}): YoutubeFieldProblem[];
declare function youtubeVoiceoverFromMeta(meta: Record<string, unknown> | null | undefined): string;
declare function youtubeContextFromMeta(meta: Record<string, unknown> | null | undefined): {
    topic: string;
    brief: string;
    durationSeconds: number;
};
declare function regenerateYoutubeField(field: 'title' | 'hook' | 'chapters' | 'tags', input: {
    voiceover: string;
    format: string;
    brandUrl: string;
    topic?: string;
    brief?: string;
    avoidTitles?: string[];
    durationSeconds?: number;
}): {
    title?: string;
    hook?: string;
    chapters?: YoutubeChapter[];
    tags?: string[];
    error?: string;
};
/** Fields currently stored on the post, preferring the structured edit over a fresh parse. */
declare function readYoutubeStaffState(input: {
    title?: string;
    caption?: string;
    format?: string;
    visibility?: string;
    scheduledAt?: string | null;
    aiMeta?: Record<string, unknown> | null;
}): YoutubeStaffFields;
type YoutubeStaffWrite = {
    problems: YoutubeFieldProblem[];
    caption: string;
    title: string;
    format: 'short' | 'video';
    visibility: 'public' | 'private';
    scheduledAt: string | null;
    status: 'keep' | 'draft' | 'scheduled';
    aiMeta: Record<string, unknown>;
};
/** Apply a staff edit. Schedule stays unless scheduleChanged is set. Does not publish. */
declare function applyYoutubeStaffEdit(current: {
    title?: string;
    caption?: string;
    format?: string;
    visibility?: string;
    scheduledAt?: string | null;
    aiMeta?: Record<string, unknown> | null;
}, fields: YoutubeStaffFields, actor: string, now?: string, queuedTitles?: string[]): YoutubeStaffWrite;
declare function pauseYoutubeStaff(meta: Record<string, unknown> | null | undefined, paused: boolean, actor: string, now?: string): Record<string, unknown>;
/** PLAT-592: why a YouTube post is paused, who paused it and whether it has missed its day. */
type YoutubePauseNotice = {
    paused: boolean;
    /** Paused and its scheduled time has passed: it will never go out until someone resumes it. */
    overdue: boolean;
    pausedBy: string;
    pausedAt: string;
    /** One plain line for the post card, the channel row and the alert. Empty when not paused. */
    message: string;
};
/**
 * PLAT-592: a paused YouTube post is never silent. The pause comes only from the Staff Pause
 * button (youtubeLog field 'paused'); no quota, auth or channel guard sets it. The claim skips a
 * paused row, so past its day it would sit as Overdue with no error. This names who paused it and
 * when, and says it will not publish until Resume.
 */
declare function youtubePauseNotice(meta: Record<string, unknown> | null | undefined, scheduledAt: string | null | undefined, now?: number): YoutubePauseNotice;
/** Undo the latest log row. Returns an error when the log is empty. */
declare function revertYoutubeStaff(current: {
    title?: string;
    caption?: string;
    format?: string;
    visibility?: string;
    scheduledAt?: string | null;
    status?: string;
    aiMeta?: Record<string, unknown> | null;
}, actor: string, now?: string): YoutubeStaffWrite | {
    error: string;
};

/**
 * PLAT-592: a paused YouTube post is never silent. The claim skips rows with
 * ai_meta.youtubePaused (set only by the Staff Pause button), so past its day such a post would
 * sit as Overdue with no error and no alert. Brands call this from their publish tick with the
 * paused rows past their day (store.listPausedOverdueSocialPosts): it raises one deduped alert per
 * brand through the existing alert path (raiseSocialAlert, class `paused`) naming each post, who
 * paused it and when, and clears it once no paused post is past its day.
 */

type PausedOverdueRow = {
    id: string;
    workspaceId: string;
    channel: string;
    scheduledAt: string | null;
    aiMeta?: Record<string, unknown> | null;
};
type PausedOverdueSummary = {
    overdue: Array<{
        id: string;
        workspaceId: string;
        message: string;
    }>;
    alerted: boolean;
    cleared: boolean;
};
/** The lines for each paused post past its day (pure). */
declare function pausedOverdueLines(rows: readonly PausedOverdueRow[], now?: number): PausedOverdueSummary['overdue'];
declare function alertPausedOverduePosts(input: {
    rows: readonly PausedOverdueRow[];
    brand: string;
    store: SocialAlertStore | null;
    send: SocialAlertSend;
    workspaceId?: string;
    now?: number;
}): Promise<PausedOverdueSummary>;

/**
 * Per-client social network policy (workspace channel matrix).
 * The caller passes the brand's channel list. Tenants:
 * - CFJC = google_business only
 * - FCW = facebook + instagram. Google Business is not applicable (client-managed).
 * - other tenants = facebook, instagram, linkedin, google_business
 */

declare function isCfjcWorkspace(workspaceId: string): boolean;
declare function isFcwWorkspace(workspaceId: string): boolean;
/** Networks AI / Fill may draft for this workspace. Null = use brand defaults. */
declare function draftNetworksForWorkspace(workspaceId: string): SocialChannel[] | null;
/**
 * Channels for a workspace: the brand's own list when the caller passes one,
 * else tenant matrix (CFJC / FCW / default tenant).
 */
declare function workspaceSocialChannels(workspaceId: string, channels?: readonly SocialChannel[]): readonly SocialChannel[];
/** Rewrite drafts onto the forced allowlist when the workspace has one. */
declare function coerceNetworksForWorkspace(workspaceId: string, networks: string[] | null | undefined, channels?: readonly SocialChannel[]): SocialChannel[];

/**
 * PLAT-527 item 9: v21.0 is retired by Meta on Jan 21, 2027. v24.0 (released Oct 8, 2025) is
 * inside Meta's two-year support window well past that date. Every Graph call in @hskrg/social
 * (publish, verify, video stats, token probe, OAuth dialog) and the brands read this one constant.
 */
declare const META_GRAPH_VERSION = "v24.0";
/** Facebook rejects the whole login if one scope is not on the app. These are approved on the brand Meta apps. */
declare const META_PUBLISH_SCOPES: readonly ["pages_show_list", "pages_read_engagement", "pages_manage_posts", "business_management", "read_insights", "instagram_basic", "instagram_content_publish", "instagram_manage_insights"];
/** Not requested on Connect until the Meta app has these permissions and webhooks. */
declare const META_MESSENGER_SCOPES: readonly ["pages_messaging", "pages_manage_metadata"];
declare const META_INSTAGRAM_DM_SCOPES: readonly ["instagram_manage_messages"];
declare const META_MESSENGER_WEBHOOK_FIELDS: readonly ["messages", "messaging_postbacks"];
declare const META_INSTAGRAM_WEBHOOK_FIELDS: readonly ["messages", "messaging_postbacks", "messaging_seen"];
type MetaApp = {
    appId: string;
    appSecret: string;
};
type MetaPageChoice = {
    id: string;
    name: string;
    accessToken: string;
    igUserId: string;
    igUsername: string;
};
declare function metaOAuthUrl(app: Pick<MetaApp, 'appId'>, opts: {
    redirectUri: string;
    state: string;
    scopes?: readonly string[];
    configId?: string;
}): string;
/** Code to long-lived user token. Page tokens derived from it do not expire. */
declare function exchangeMetaCode(app: MetaApp, opts: {
    code: string;
    redirectUri: string;
}, context?: SocialContext): Promise<string>;
/**
 * Pages for a Staff reconnect.
 * /me/accounts is the personal-role list. A Page owned by the business portfolio
 * is often missing there, or present with no access_token, after Facebook Login for Business.
 * Those Pages come from assigned Pages, the portfolio's owned and client Pages, or the
 * Page ids on the token.
 */
declare function listMetaPages(userAccessToken: string, context?: SocialContext): Promise<MetaPageChoice[]>;
/** Business-settings path: a System User token lists its Pages; a Page token's /me is the Page itself. */
declare function metaPagesFromToken(token: string, context?: SocialContext): Promise<MetaPageChoice[]>;
declare const facebookAdapter: SocialAdapter;
declare const instagramAdapter: SocialAdapter;

type GoogleApp = {
    clientId: string;
    clientSecret: string;
};
type GoogleTokens = {
    accessToken: string;
    refreshToken?: string;
    expiresIn?: number;
    scope?: string;
};
/**
 * Always requested with YouTube / GBP so Staff can label the connection from Google's
 * returned identity (not the Staff session that started OAuth).
 */
declare const GOOGLE_IDENTITY_SCOPES: readonly ["openid", "https://www.googleapis.com/auth/userinfo.email"];
/** Google returns `invalid_grant` when a refresh token is revoked or expired: reconnect, do not retry. */
declare const googleTokenClassify: ErrorClassifier;
/**
 * PLAT-546 #3 / PLAT-527: Google keeps at most 100 live refresh tokens per account per client and
 * silently kills the oldest, and `prompt=consent` mints a new one on every connect. Connect paths
 * pass `consent: false` (prompt=select_account) when this deploy already holds a refresh token
 * for the client, reuse that stored token when Google returns none for the same account
 * (reuseGoogleRefreshToken), and retry with consent only when nothing can be reused.
 */
declare function googlePrompt(consent: boolean): string;
/** True when the connect must ask for consent: forced, or no stored refresh token for the client. */
declare function googleConsentNeeded(input: {
    forceConsent?: boolean;
    storedRefreshToken?: string | null | boolean;
}): boolean;
/**
 * The refresh token to save after a connect: Google's new one, else a stored one for the SAME
 * Google account on this client (a select_account connect of an existing grant returns none, and
 * the stored token is still that grant's). Null means retry the connect with consent.
 */
declare function reuseGoogleRefreshToken(input: {
    returned?: string | null;
    googleAccount?: string | null;
    stored: ReadonlyArray<{
        googleAccount?: string | null;
        refreshToken?: string | null;
    }>;
}): string | null;
/** Thrown by a connect callback when Google returned no refresh token and none can be reused. */
declare class GoogleConsentRequiredError extends Error {
    readonly consentRequired = true;
    constructor(message?: string);
}
declare function isGoogleConsentRequired(err: unknown): boolean;
declare function googleOAuthUrl(app: Pick<GoogleApp, 'clientId'>, opts: {
    redirectUri: string;
    state: string;
    scopes: readonly string[];
    /** Default true (old callers). Pass googleConsentNeeded(...) to stop minting a token per connect. */
    consent?: boolean;
}): string;
/** Email for the Google account that consented. Empty when the token lacks userinfo. */
declare function fetchGoogleUserEmail(accessToken: string): Promise<string>;
declare function exchangeGoogleCode(app: GoogleApp, opts: {
    code: string;
    redirectUri: string;
}, context?: SocialContext): Promise<GoogleTokens>;
declare function refreshGoogleAccessToken(app: GoogleApp, refreshToken: string, context?: SocialContext): Promise<GoogleTokens>;

/**
 * The scopes declared on the shared "AuraFlux Web" OAuth consent screen (Cloud project
 * aurafluxprod). Every YouTube connect path requests exactly this list, so Google sees one
 * consistent request while the app goes through verification. Requesting anything else (for
 * example yt-analytics.readonly) keeps the unverified-app screen and the 100-user cap in place.
 */
declare const YOUTUBE_SCOPES: readonly ["https://www.googleapis.com/auth/youtube.upload", "https://www.googleapis.com/auth/youtube.readonly", "openid", "https://www.googleapis.com/auth/userinfo.email", "https://www.googleapis.com/auth/userinfo.profile"];
/** Not declared on the consent screen yet. Requested only when YOUTUBE_REQUEST_ANALYTICS_SCOPE is on. */
declare const YOUTUBE_ANALYTICS_SCOPE = "https://www.googleapis.com/auth/yt-analytics.readonly";
/** True only when YOUTUBE_REQUEST_ANALYTICS_SCOPE is 1, true, yes, or on. Default off. */
declare function youtubeAnalyticsScopeRequested(env?: Record<string, string | undefined>): boolean;
/** The scopes a YouTube connect URL should request right now. Analytics stays off unless flagged on. */
declare function youtubeConnectScopes(env?: Record<string, string | undefined>): string[];
/** True when a stored token's scope string includes YouTube Analytics. Reports degrade cleanly without it. */
declare function hasYouTubeAnalyticsScope(scope: string | null | undefined): boolean;
/**
 * Revoke a Google OAuth token (refresh or access) at Google. Revoking either one ends the grant.
 * Returns ok when Google accepts it, or when the token is already invalid (HTTP 400 invalid_token),
 * so disconnect can still delete our stored copy. Never logs the token.
 */
declare function revokeGoogleToken(token: string | null | undefined, fetchImpl?: typeof fetch): Promise<{
    ok: boolean;
    status: number;
    alreadyInvalid: boolean;
    /** PLAT-527: Google's error, error_description and error_subtype on a refusal. Never a token. */
    error?: string;
    errorDescription?: string;
    errorSubtype?: string;
}>;
type YouTubeChannel = {
    id: string;
    title: string;
    handle: string;
};
declare function listYouTubeChannels(accessToken: string, context?: SocialContext): Promise<YouTubeChannel[]>;
declare const youtubeAdapter: SocialAdapter;

/** Scopes the shared app passed audit with (2026-09-28). */
declare const TIKTOK_SCOPES: readonly ["video.upload", "video.publish"];
type TikTokApp = {
    clientKey: string;
    clientSecret: string;
};
type TikTokTokens = {
    accessToken: string;
    refreshToken?: string;
    expiresIn?: number;
    refreshExpiresIn?: number;
    openId?: string;
    scope?: string;
};
declare function tiktokOAuthUrl(app: Pick<TikTokApp, 'clientKey'>, opts: {
    redirectUri: string;
    state: string;
    codeChallenge: string;
}): string;
declare function exchangeTikTokCode(app: TikTokApp, opts: {
    code: string;
    redirectUri: string;
    codeVerifier: string;
}, context?: SocialContext): Promise<TikTokTokens>;
declare function refreshTikTokAccessToken(app: TikTokApp, refreshToken: string, context?: SocialContext): Promise<TikTokTokens>;
type CreatorInfo = {
    creator_username?: string;
    privacy_level_options?: string[];
    comment_disabled?: boolean;
    duet_disabled?: boolean;
    stitch_disabled?: boolean;
};
declare function tiktokCreatorInfo(accessToken: string, context?: SocialContext): Promise<CreatorInfo>;
declare const TIKTOK_CHUNK_BYTES: number;
/** TikTok chunk rules: one chunk up to 64 MB; otherwise floor(size / chunk) chunks and the last one takes the remainder. */
declare function tiktokChunkPlan(size: number): {
    chunkSize: number;
    ranges: Array<[number, number]>;
};
declare const tiktokAdapter: SocialAdapter;

declare const GOOGLE_BUSINESS_SCOPES: readonly ["https://www.googleapis.com/auth/business.manage"];
/** Google returns 429 / RESOURCE_EXHAUSTED with quota 0 when Basic API Access is not approved. */
declare const GBP_API_ACCESS_MESSAGE = "Google Business Profile API access is not approved on this Cloud project yet (quota 0). Sign in and submit Application for Basic API Access at https://support.google.com/business/workflow/16726127 (include Cloud project number). Wait until Account Management quota shows about 300 QPM, then Connect once. Do not retry Connect until then.";
declare function isGbpApiAccessDenied(message: string): boolean;
type GoogleBusinessLocation = {
    accountId: string;
    locationId: string;
    title: string;
};
type GoogleBusinessBroadcastResult = {
    ok: Array<{
        locationId: string;
        title: string;
        externalId: string;
        url?: string;
    }>;
    failed: Array<{
        locationId: string;
        title: string;
        error: string;
    }>;
};
/** Every location the signed-in Google account manages. Ids are the bare numbers after `accounts/` and `locations/`. */
declare function listGoogleBusinessLocations(accessToken: string, context?: SocialContext): Promise<GoogleBusinessLocation[]>;
/**
 * PLAT-861: VIDEO inside a localPost is not documented (LocalPost.media: "sourceUrl is the only
 * supported data field for a LocalPost MediaItem"; third-party publishers report What's New posts
 * take no video). Off until a test against a test location shows Google accepts it (Rob's OK
 * first). Location media (the profile's photos and videos) does take VIDEO: see
 * uploadGoogleBusinessLocationVideo.
 */
declare const GBP_LOCAL_POST_VIDEO = false;
declare function googleBusinessLocalPostBody(opts: {
    caption: string;
    linkUrl?: string;
    imageUrl?: string;
    /** PLAT-861: only with `localPostVideo` (the unverified path); otherwise ignored. */
    videoUrl?: string;
    localPostVideo?: boolean;
}): {
    media?: {
        mediaFormat: string;
        sourceUrl: string;
    }[] | undefined;
    callToAction?: {
        actionType: string;
        url: string;
    } | undefined;
    languageCode: string;
    topicType: string;
    summary: string;
};
type GoogleBusinessMediaItem = {
    name: string;
    googleUrl?: string;
};
/**
 * PLAT-861: upload a Short to the location's photos and videos (Business Profile API v4
 * accounts.locations.media.create, mediaFormat VIDEO, upload from a public URL, category
 * ADDITIONAL). Google fetches the file; it shows on the profile after Google processes it.
 */
declare function uploadGoogleBusinessLocationVideo(accessToken: string, location: Pick<GoogleBusinessLocation, 'accountId' | 'locationId'>, videoUrl: string, context?: SocialContext): Promise<GoogleBusinessMediaItem>;
/**
 * Sequential localPosts across every location. One at a time; a failure at one storefront
 * does not stop the rest.
 */
declare function broadcastGoogleBusinessPost(opts: {
    accessToken: string;
    locations: GoogleBusinessLocation[];
    caption: string;
    linkUrl?: string;
    imageUrl?: string;
}, context?: SocialContext): Promise<GoogleBusinessBroadcastResult>;
declare const googleBusinessAdapter: SocialAdapter;

/** Marketing API version in YYYYMM. Latest documented gateway is 202610. */
declare const LINKEDIN_API_VERSION = "202610";
/**
 * @deprecated PLAT-546: never use on the shared hskrgco app; use {@link LINKEDIN_HSKRGCO_SCOPES}.
 * Sign In + Share on LinkedIn (personal).
 * Do not mix these with {@link LINKEDIN_ORG_SCOPES}. LinkedIn often rejects a single
 * authorize request that combines OpenID/Share with Community Management scopes, even
 * when both product scope lists appear on the Auth tab.
 */
declare const LINKEDIN_SCOPES: readonly ["openid", "profile", "email", "w_member_social"];
/**
 * @deprecated PLAT-546: never use on the shared hskrgco app; use {@link LINKEDIN_HSKRGCO_SCOPES}.
 * Personal profile Share on LinkedIn, without Sign In with LinkedIn (OpenID).
 * Use this when the LinkedIn app grants r_basicprofile and w_member_social but not
 * openid/profile/email. Member id comes from GET https://api.linkedin.com/v2/me.
 * Do not mix with {@link LINKEDIN_ORG_SCOPES} (Company Page).
 */
declare const LINKEDIN_PERSONAL_SCOPES: readonly ["r_basicprofile", "w_member_social"];
/**
 * @deprecated PLAT-546: never use on the shared hskrgco app; use {@link LINKEDIN_HSKRGCO_SCOPES}.
 * Company Page list + post (Community Management API only).
 * Use a LinkedIn app that has Community Management approved. Prefer that product alone
 * on the app; Share on LinkedIn / Sign In OpenID on the same app commonly break org OAuth.
 */
declare const LINKEDIN_ORG_SCOPES: readonly ["r_basicprofile", "rw_organization_admin", "w_organization_social", "r_organization_social"];
/**
 * PLAT-546: the ONE permission set for every connect on the shared hskrgco LinkedIn app
 * (Business Rocket, Pavilion, AuraFlux Staff and Rob Referrals all use it with Rob's one login).
 * LinkedIn kills every older token for that member on that app when a connect asks for a
 * different set of permissions, so brands asking for Company Page scopes and Rob Referrals asking
 * for personal ones logged each other out. Every connect now asks for exactly this list. Rob
 * Referrals still posts as the person and the brands as their Page; only the request is shared.
 */
declare const LINKEDIN_HSKRGCO_SCOPES: readonly ["r_basicprofile", "w_member_social", "rw_organization_admin", "w_organization_social", "r_organization_social"];
/** The `scope` query value every hskrgco authorize URL carries (space-separated, fixed order). */
declare const LINKEDIN_HSKRGCO_SCOPE_PARAM: string;
/**
 * Compare the `scope` LinkedIn returned on the token response with the shared set, so a connect
 * log line shows a future mismatch (LinkedIn returns comma- or space-separated lists).
 */
declare function linkedinScopeDrift(granted: string | readonly string[] | null | undefined): {
    granted: string[];
    missing: string[];
    extra: string[];
    matches: boolean;
};
/** One short phrase for a connect log line: "scope ok" or "scope differs: missing x; extra y". */
declare function linkedinScopeLogText(granted: string | readonly string[] | null | undefined): string;
type LinkedInApp = {
    clientId: string;
    clientSecret: string;
};
type LinkedInTokens = {
    accessToken: string;
    refreshToken?: string;
    expiresIn?: number;
    /** PLAT-527: refresh_token_expires_in (seconds), sent only to apps with programmatic refresh. */
    refreshTokenExpiresIn?: number;
    scope?: string;
};
type LinkedInOrganization = {
    organizationUrn: string;
    name: string;
};
declare function linkedinOAuthUrl(app: Pick<LinkedInApp, 'clientId'>, opts: {
    redirectUri: string;
    state: string;
    scopes?: readonly string[];
}): string;
declare function exchangeLinkedInCode(app: LinkedInApp, opts: {
    code: string;
    redirectUri: string;
}, context?: SocialContext): Promise<LinkedInTokens>;
/** Programmatic refresh is only returned for apps LinkedIn has enabled. Otherwise the member reconnects. */
declare function refreshLinkedInAccessToken(app: LinkedInApp, refreshToken: string, context?: SocialContext): Promise<LinkedInTokens>;
/** Company Pages this member can post to. Names come from Organization Lookup. */
declare function listLinkedInOrganizations(accessToken: string, context?: SocialContext): Promise<LinkedInOrganization[]>;
/** Member id from r_basicprofile (GET /v2/me). Posts use urn:li:person:{id}. */
declare function linkedinMember(accessToken: string, context?: SocialContext): Promise<LinkedInOrganization>;
/** Company Page choices for Brand Staff. Never includes the personal profile. */
declare function linkedinBrandPageOptions(accessToken: string, context?: SocialContext): Promise<Array<{
    id: string;
    label: string;
}>>;
/**
 * PLAT-638: the commentary of a LinkedIn image post that also has a link. The link is appended on
 * its own line (once) so the post stays a native image and the link is still clickable.
 */
declare function linkedinCommentaryWithLink(caption: string, linkUrl?: string | null): string;
/** PLAT-638: the LinkedIn post body shape for a post: 'image' (native media), 'article' (link card) or 'text'. */
declare function linkedinPostShape(post: Pick<SocialPost, 'imageUrls' | 'linkUrl'>): 'image' | 'article' | 'text';
/**
 * PLAT-592: LinkedIn failures keep LinkedIn's own code next to its text, so the post and the alert
 * show the real API error ("401 AUTHENTICATION_FAILED: Could not authenticate"), and a dead token
 * says so instead of looking like an image problem.
 */
declare function linkedinErrorClassifier(owner?: string): ErrorClassifier;
/**
 * PLAT-861: the scope a connection needs to post (and upload video) as its author: a Page
 * (urn:li:organization) needs w_organization_social, a person (RCG / Rob Referrals) w_member_social.
 * Returns the missing scope, or '' when the granted list covers it. An empty granted list is
 * unknown (stored connections often keep only the requested set), so it returns ''.
 */
declare function linkedinVideoScopeMissing(author: string, granted: string | readonly string[] | null | undefined): string;
/** PLAT-861: how long publish waits for LinkedIn to process an uploaded video (then posts anyway). */
declare const LINKEDIN_VIDEO_POLL: {
    readonly attempts: 30;
    readonly delayMs: 5000;
};
/**
 * PLAT-861: native LinkedIn video (Videos API): initializeUpload, PUT each part (ETag per part),
 * finalizeUpload, then wait for status AVAILABLE. Returns the urn:li:video for content.media.id.
 * Owner is the post author (a Page or the member).
 */
declare function uploadLinkedInVideo(token: string, owner: string, url: string, context?: SocialContext, poll?: {
    attempts: number;
    delayMs: number;
}): Promise<string>;
declare const linkedinAdapter: SocialAdapter;

/**
 * Social OAuth app registry and token health.
 * Rows store app_key labels only; secrets stay in env on each deploy.
 */
type SocialAppKey = 'meta_pavilion_staff' | 'meta_br_smm' | 'meta_auraflux' | 'tiktok_main' | 'google_youtube' | 'google_business' | 'linkedin_main';
type SocialAppScope = 'internal_brand' | 'customer_saas';
/**
 * `degraded` (PLAT-529): the last check could not reach the provider (5xx, 429, timeout,
 * network) or got an answer that is not a definitive auth failure. The row stays connected and
 * is re-checked next run. Only a definitive auth failure sets `revoked`.
 */
type TokenHealth = 'ok' | 'expiring' | 'expired' | 'revoked' | 'error' | 'degraded';
type SocialAppEnvMap = {
    id?: string;
    secret?: string;
    /** TikTok uses client key/secret names. */
    key?: string;
    keySecret?: string;
};
/** Maps each app_key to the env var names that hold its client credentials. */
declare const SOCIAL_APP_REGISTRY: Record<SocialAppKey, SocialAppEnvMap>;
type BrandSocialProduct = 'pavilion' | 'businessrocket' | 'auraflux';
/** Default app_key for a channel on a brand deploy (backfill + new connects). */
declare function defaultAppKeyForChannel(product: BrandSocialProduct, channel: string): SocialAppKey;
declare function defaultAppScopeForWorkspace(workspaceId: string, product: BrandSocialProduct): SocialAppScope;
/** Read client id/secret for an app_key from process.env. Never logs values. */
declare function resolveAppCredentials(appKey: SocialAppKey, env?: NodeJS.ProcessEnv): {
    clientId: string;
    clientSecret: string;
} | null;
/**
 * PLAT-546 #4: a token that cannot be refreshed (LinkedIn without a refresh token, a Meta token
 * with an expiry date) is "expiring" 14 days ahead, not 24 hours, so Staff warns in time.
 */
declare const NON_REFRESHABLE_EXPIRING_MS: number;
/** The "expiring" window for a row: 14 days when it cannot be refreshed, else 24 hours. */
declare function expiringWindowMs(input: {
    network: string;
    hasRefreshToken?: boolean;
}): number;
/** Derive health from an expiry instant. Does not mark revoked (that is auth-driven). */
declare function healthFromExpiresAt(expiresAt: Date | string | number | null | undefined, now?: number, opts?: {
    windowMs?: number;
}): Exclude<TokenHealth, 'revoked' | 'error' | 'degraded'>;
/** Human badge for Staff Accounts. Never includes app ids or env names. */
declare function tokenHealthBadge(health: TokenHealth | string | null | undefined, expiresAt?: Date | string | number | null, now?: number, opts?: {
    refreshable?: boolean;
}): {
    label: string;
    tone: 'ok' | 'warn' | 'bad';
};
declare function accountNeedsReconnect(health: TokenHealth | string | null | undefined): boolean;
/**
 * Meta Graph error codes that mean the page/user token is dead (PLAT-529: 190, 102 and 10 only).
 * Not the 200-299 permission family, and never a text match on the message: 2207027 (media not
 * ready), 100 (bad parameter) and 368 (blocked action) are not auth.
 */
declare const META_AUTH_ERROR_CODES: ReadonlySet<number>;
/** Meta subcodes that come with code 190 and name why the token died. Informational only. */
declare const META_AUTH_SUBCODES: Readonly<Record<number, string>>;
declare function isMetaAuthErrorCode(code: unknown): boolean;
/**
 * True only when a publish failure means the token is dead and the account must reconnect.
 * - A Meta error code, when present, decides on its own: 190/102/10 are auth, anything else is not.
 * - HTTP 401 is auth (LinkedIn, Google, TikTok, Meta).
 * - HTTP 403 alone is not auth (LinkedIn permission or missing scope, Meta 200-family): the
 *   token still works, so the row must not flip to Connect.
 * - A SocialPublishError code 'auth' with no HTTP status (Google invalid_grant, TikTok
 *   access_token_invalid) is auth.
 * - Never a text match on the message.
 */
declare function isPublishAuthFailure(opts: {
    code?: string | null;
    httpStatus?: number | null;
    metaCode?: unknown;
    /** Kept for old callers; ignored (no text matching). */
    message?: string | null;
}): boolean;
/** Meta error code from a SocialPublishError or a Graph error body (structured fields only). */
declare function metaErrorCodeOf(err: unknown): number | null;
/**
 * Which account rows an auth failure on `network` may mark. Instagram maps to the instagram row
 * only and never flips the Facebook (meta) row: the IG token can fail while the Page token is
 * fine. Facebook maps to its own row (`meta` or `facebook`, whichever the brand stores).
 */
declare function authFailureAccountPlatforms(network: string): string[];
/** True when an auth failure on `failedNetwork` may mark the row stored as `accountPlatform`. */
declare function authFailureMarksAccount(failedNetwork: string, accountPlatform: string): boolean;
type TokenHealthCheckResult = {
    health: TokenHealth;
    expiresAt: string | null;
    lastError: string;
};
/** Alter statements per accounts table. Labels only; never secrets. */
declare function tokenHealthAlterSql(table: 'pavilion_social_accounts' | 'af_social_accounts' | 'social_integrations'): string;
/**
 * Backfill empty app_key from the brand's current deploy apps.
 * `channelColumn` is `channel` (Pavilion/AF) or `platform` (Business Rocket).
 */
declare function backfillAppKeySql(table: string, product: BrandSocialProduct, channelColumn?: 'channel' | 'platform'): string;

/**
 * PLAT-529 (PLAT-527 items 2-3, PLAT-528 item 3): real token-health probes, one small API call
 * per provider, so Staff "OK" means the provider answered, not that a stored date is in the future.
 *
 * - LinkedIn: GET /v2/me (member tokens; r_basicprofile, PLAT-592: /v2/userinfo needs openid, which
 *   the shared hskrgco scope set no longer asks for) or /v2/organizationAcls (org posting tokens).
 *   PLAT-592: with the posting owner urn, also POST /rest/images?action=initializeUpload as that
 *   owner (the first call a LinkedIn image post makes). It creates an unused image asset, is free
 *   and publishes nothing, and it is the only check that proves the image step will authenticate.
 * - Meta: debug_token with the app token of the row's app_key.
 * - Google (YouTube, GBP): refresh with the stored refresh token (that is the probe), or
 *   tokeninfo when there is no refresh token.
 * - TikTok: creator_info.
 *
 * Outcomes: `ok`, `auth` (definitive: the token is dead, reconnect), `transient` (5xx, 429,
 * timeout, network: retry next run), `unknown` (an answer that is not a definitive auth failure,
 * for example a LinkedIn 403 scope problem) and `config` (this deploy's app credentials are
 * missing or rejected). Only `auth` may set status='error'. `fetch` is injectable; tests use
 * fakes only. Tokens never appear in a result, message or log line.
 */

type TokenProbeOutcome = 'ok' | 'auth' | 'transient' | 'unknown' | 'config';
type TokenProbeResult = {
    network: string;
    outcome: TokenProbeOutcome;
    httpStatus: number | null;
    /** Provider error code (Meta 190, LinkedIn REVOKED_ACCESS_TOKEN, Google invalid_grant). */
    providerCode: string | null;
    /** Google error_subtype when Google sends one (invalid_rapt, ...). */
    providerSubcode?: string | null;
    /** First 300 chars of the provider answer, redacted. */
    providerBody: string;
    /** Plain-language reason (redacted). Empty on ok. */
    message: string;
    /** Hard expiry when the provider reports one (Meta expires_at, Google expires_in). */
    expiresAt: string | null;
    /** Granted scopes when the provider lists them (Meta debug_token, Google tokeninfo). */
    scopes?: string[];
    /** LinkedIn organizationAcls probe: org urns this token can post as. */
    orgUrns?: string[];
    /** Google refresh probe: the new tokens. The caller must save them; never log them. */
    tokens?: {
        accessToken: string;
        refreshToken?: string;
        expiresIn?: number;
    };
};
type FetchLike$1 = typeof fetch;
type ProbeCommon = {
    fetch?: FetchLike$1;
    /** Default 15 s. */
    timeoutMs?: number;
    now?: number;
};
/** HTTP status alone: 401 auth, 429 / 5xx transient, anything else not definitive. */
declare function probeOutcomeForStatus(status: number): TokenProbeOutcome;
/**
 * LinkedIn probe. `kind: 'org'` (company Page posting tokens) calls organizationAcls and returns
 * the org urns the token can post as; `member` calls /v2/me (r_basicprofile). A 403 on these
 * read calls is a scope or role problem, not a dead token, so it is `unknown`, never `auth`.
 *
 * PLAT-592: pass `ownerUrn` (the urn the brand posts as) and a passing read check is followed by
 * {@link probeLinkedInImageUpload} for that owner, so the health check fails the same way an
 * image post would ("LinkedIn image: Could not authenticate" on Nov 27 while nothing warned).
 */
declare function probeLinkedInToken(opts: ProbeCommon & {
    accessToken: string;
    kind?: 'member' | 'org';
    ownerUrn?: string;
}): Promise<TokenProbeResult>;
/** PLAT-606: what one LinkedIn token introspection says about a stored token. */
type LinkedInIntrospection = {
    /** active: LinkedIn says the token works; revoked / expired: definitive; unknown: no usable answer. */
    state: 'active' | 'revoked' | 'expired' | 'unknown';
    scopes: string[];
    httpStatus: number | null;
    expiresAt: string | null;
    message: string;
};
/**
 * PLAT-606: LinkedIn token introspection (POST /oauth/v2/introspectToken with the app's client id
 * and secret). It is the only call that says a token was REVOKED, which is what happens to every
 * older token for Rob's login on the shared hskrgco app when a connect asks for a different
 * permission set (PLAT-546 B1): on Nov 29 the RCG token went dead and the old /v2/userinfo probe
 * only saw a 403 ("Not enough permissions to access: userinfo.GET.NO_VERSION"), which never alerts.
 *
 * Only `status: revoked | expired` is definitive. Any other answer (the app does not own the
 * token, a 4xx/5xx, a network error, active:false with no status) is `unknown`, so a wrong app
 * key can never cause a false disconnect (PLAT-527). The token and the secret are never returned.
 */
declare function introspectLinkedInToken(opts: ProbeCommon & {
    accessToken: string;
    app: {
        clientId: string;
        clientSecret: string;
    };
}): Promise<LinkedInIntrospection>;
/** PLAT-546: providerCode and message for a shared-app LinkedIn token outside the shared scope set. */
declare const LINKEDIN_SCOPE_DRIFT_CODE = "SCOPE_DRIFT";
/** PLAT-606: scopes a LinkedIn token needs to post: member (Rob Referrals) or org (brand Page). */
declare function linkedinMissingPostingScopes(kind: 'member' | 'org', scopes: readonly string[]): string[];
/**
 * PLAT-606: introspection first (when the app credentials are known), then the usual read probe.
 * A revoked or expired token is `auth` straight away with a message that names the likely cause.
 * An active token missing a posting scope is `unknown` (degraded, never a disconnect) with the
 * missing scope named. Anything else falls through to {@link probeLinkedInToken}.
 */
declare function probeLinkedInTokenWithIntrospection(opts: ProbeCommon & {
    accessToken: string;
    kind?: 'member' | 'org';
    ownerUrn?: string;
    app?: {
        clientId: string;
        clientSecret: string;
    } | null;
    /** PLAT-546: the app is the shared hskrgco app (app key linkedin_main): check for scope drift. */
    sharedApp?: boolean;
}): Promise<TokenProbeResult>;
type MetaPageAliasCheck = {
    /** same: the pinned id resolves to the connected Page; different: another Page; unresolved: no answer. */
    state: 'same' | 'different' | 'unresolved';
    pinned: string;
    actual: string;
    /** Page id and name the Graph API returned for each id, when it answered. */
    pinnedPage: {
        id: string;
        name: string;
    } | null;
    actualPage: {
        id: string;
        name: string;
    } | null;
    message: string;
};
/**
 * PLAT-606: is the pinned Facebook id (a New Pages Experience profile id, 615...) the same Page
 * as the connected one (classic Page id, 14...)? GET /{id}?fields=id,name for both with the
 * connected Page token; the same `id` back means the same Page. Read-only, two Graph calls, never
 * publishes. Any error is `unresolved` (the daily allowlist check then stays as it was).
 */
declare function verifyMetaPageAlias(opts: ProbeCommon & {
    accessToken: string;
    pinned: string;
    actual: string;
    graphVersion?: string;
}): Promise<MetaPageAliasCheck>;
/**
 * PLAT-592: the LinkedIn image step without publishing. POST /rest/images?action=initializeUpload
 * with the stored token as `ownerUrn` (the org Page for brands, the person for Rob Referrals),
 * exactly as the adapter does before an image post. LinkedIn creates an unused image asset (free,
 * never shown anywhere) and nothing is uploaded or posted.
 *
 * 401 is `auth` (the token is dead: reconnect). 403 is also `auth` here, unlike the read probes:
 * the token cannot upload images as this owner (missing w_organization_social / w_member_social,
 * or the member is no longer a Page admin), so every image post will fail until someone
 * reconnects with the right login. The message carries LinkedIn's own code and text.
 */
declare function probeLinkedInImageUpload(opts: ProbeCommon & {
    accessToken: string;
    ownerUrn: string;
}): Promise<TokenProbeResult>;
/**
 * Meta probe with debug_token. The Page/user token is judged by `data` (is_valid, data.error).
 * A top-level `error` is about the request or the app token, never proof the Page token is dead,
 * so it is `transient` or `config`, not `auth`.
 */
declare function probeMetaToken(opts: ProbeCommon & {
    accessToken: string;
    appKey?: SocialAppKey;
    /** Explicit app (wins over appKey). */
    app?: {
        appId: string;
        appSecret: string;
    };
    env?: NodeJS.ProcessEnv;
    /** facebook or instagram (label only). Default facebook. */
    network?: string;
    graphVersion?: string;
}): Promise<TokenProbeResult>;
/**
 * Old Meta check shape (Pavilion, AF, BR token-health code). Now built on probeMetaToken: a
 * transient Meta error is `degraded` (stays connected), never `error`.
 */
declare function checkMetaPageToken(opts: {
    appKey: SocialAppKey;
    accessToken: string;
    fetch?: typeof fetch;
    env?: NodeJS.ProcessEnv;
    now?: number;
}): Promise<TokenHealthCheckResult>;
/**
 * PLAT-546: appended to every Google invalid_grant probe message. A refresh token that dies about
 * 7 days after each connect means the Cloud project is still in Testing; one that dies after a
 * Disconnect or many reconnects is a revoke or Google's 100-tokens-per-account-per-client cap.
 */
declare const GOOGLE_INVALID_GRANT_HINT = "If this repeats about 7 days after each connect, the Google Cloud project for this client is in Testing: publish it (Google Auth Platform > Audience > Publish app). Otherwise check myaccount.google.com/permissions for a removed grant.";
/**
 * Google probe (YouTube, GBP). With a refresh token and app, a refresh is the probe and the new
 * tokens come back in `tokens` (save them). invalid_grant is `auth` and keeps Google's
 * error_description and error_subtype (redacted). invalid_client / unauthorized_client are this
 * deploy's app problem (`config`). Without a refresh token, tokeninfo checks the access token.
 */
declare function probeGoogleToken(opts: ProbeCommon & {
    network?: 'youtube' | 'google_business';
    refreshToken?: string;
    accessToken?: string;
    app?: {
        clientId: string;
        clientSecret: string;
    };
}): Promise<TokenProbeResult>;
declare function probeTikTokToken(opts: ProbeCommon & {
    accessToken: string;
}): Promise<TokenProbeResult>;
type SocialProbeInput = ProbeCommon & {
    network: string;
    accessToken?: string;
    refreshToken?: string;
    appKey?: SocialAppKey;
    env?: NodeJS.ProcessEnv;
    /** Google OAuth client (YouTube / GBP refresh). */
    googleApp?: {
        clientId: string;
        clientSecret: string;
    };
    /** Meta app (wins over appKey). */
    metaApp?: {
        appId: string;
        appSecret: string;
    };
    /** LinkedIn token type. Default 'org' when the row posts as a company Page. */
    linkedinKind?: 'member' | 'org';
    /** PLAT-592: LinkedIn urn the row posts as. Set: the image-upload step is checked too. */
    linkedinOwnerUrn?: string;
    /**
     * PLAT-606: LinkedIn app for token introspection (wins over appKey). null turns introspection
     * off; undefined resolves the app from appKey + env.
     */
    linkedinApp?: {
        clientId: string;
        clientSecret: string;
    } | null;
};
/** Probe one account by network. Unknown networks are `unknown` (never auth). */
declare function probeSocialToken(input: SocialProbeInput): Promise<TokenProbeResult>;
/** Health for a probe result. Google access tokens are 1 hour by design, so an ok Google probe is ok. */
declare function probeHealth(probe: TokenProbeResult, now?: number): TokenHealth;
type AccountHealthState = {
    status?: string | null;
    health?: string | null;
};
/** Update for the account row after a probe. Maps onto last_error / last_error_at / last_ok_at / last_error_http. */
type AccountHealthPatch = {
    /** 'connected' or 'error'. A transient result never changes the status. */
    status: string;
    health: TokenHealth;
    /** Set on a failure. On ok, null means leave last_error as it was (history). */
    lastError: string | null;
    lastErrorAt: string | null;
    lastErrorHttp: number | null;
    /** Set on ok. */
    lastOkAt: string | null;
    /** True when an ok probe brought back a row that was marked error/revoked/degraded. */
    recovered: boolean;
    /** True when this probe newly marked the row revoked. */
    newlyRevoked: boolean;
    outcome: TokenProbeOutcome;
};
/**
 * Apply a probe result to the stored row (pure).
 * - ok: status connected (restores a row wrongly marked error), last_ok_at now.
 * - auth: status error, health revoked, last_error + time + http.
 * - transient / unknown / config: status unchanged, health degraded (a row already in error keeps
 *   its health), last_error + time + http. Re-checked next run.
 */
declare function applyProbeResult(prev: AccountHealthState, probe: TokenProbeResult, now?: number): AccountHealthPatch;

/**
 * PLAT-529 (PLAT-528 item 1): one structured JSON log line for every social connect,
 * token-health check and publish attempt, so a failure can be rebuilt from Vercel logs.
 *
 * Never logs a token or secret. Provider bodies are cut to 300 characters and scrubbed of
 * anything token-like (access/refresh tokens, Bearer values, appsecret_proof, OAuth codes,
 * client secrets, Meta/Google/LinkedIn token shapes, JWTs). Emails are kept: they tell Staff
 * which login connected and are not credentials. Failures go to console.error, everything else
 * to console.info.
 */
type SocialLogEvent = 'connect' | 'token_health' | 'publish';
type SocialLogOutcome = 'ok' | 'failed' | 'auth' | 'transient' | 'degraded' | 'revoked' | 'recovered' | 'skipped';
type SocialLogEntry = {
    event: SocialLogEvent;
    /** Brand or product id: businessrocket, pavilion, auraflux, hskrg (Rob Referrals). */
    brand: string;
    /** facebook, instagram, linkedin, youtube, google_business, tiktok. */
    network: string;
    workspace?: string;
    accountLabel?: string;
    /** LinkedIn org/member urn. */
    accountUrn?: string;
    /** Meta Page id, IG user id, YouTube channel id. */
    pageId?: string;
    httpStatus?: number | null;
    /** Provider error code (Meta 190, LinkedIn serviceErrorCode, Google invalid_grant, TikTok code). */
    providerCode?: string | number | null;
    /** Raw provider answer. Redacted and cut to 300 characters before it is logged. */
    providerBody?: unknown;
    postId?: string;
    attempt?: number;
    outcome: SocialLogOutcome;
    /** Short plain-language note (redacted like providerBody). */
    message?: string;
};
/** The exact JSON object written to the log. Every string field is redacted. */
type SocialLogLine = Omit<SocialLogEntry, 'providerBody' | 'providerCode'> & {
    tag: 'social.event';
    at: string;
    providerCode?: string | null;
    providerBody?: string;
};
declare const SOCIAL_LOG_BODY_MAX = 300;
/** True for outcomes that log at error level. */
declare function isSocialLogFailure(outcome: SocialLogOutcome): boolean;
/**
 * Remove anything token-like from free text. Exact `secrets` (the tokens the caller holds) are
 * replaced first, so even an unusual token shape never reaches the log.
 */
declare function redactSecrets(text: string, secrets?: readonly (string | null | undefined)[]): string;
/** Provider body as text: JSON-stringified when it is an object, then redacted and cut to 300 chars. */
declare function redactProviderBody(body: unknown, secrets?: readonly (string | null | undefined)[], max?: number): string;
/** Build the log object (pure). `secrets` are scrubbed from every string field. */
declare function socialLogLine(entry: SocialLogEntry, opts?: {
    secrets?: readonly (string | null | undefined)[];
    now?: number;
}): SocialLogLine;
type SocialLogSink = {
    info: (line: string) => void;
    error: (line: string) => void;
};
/**
 * Write one JSON line: console.error for failures, console.info otherwise. Never throws.
 * Returns the object that was logged (for tests and for storing next to the row).
 */
declare function logSocialEvent(entry: SocialLogEntry, opts?: {
    secrets?: readonly (string | null | undefined)[];
    sink?: SocialLogSink;
    now?: number;
}): SocialLogLine;

/**
 * PLAT-527 item 7: reconnect reminders before a connection dies on a known date.
 *
 * - LinkedIn without a refresh token (our app has no programmatic refresh): the 60-day access
 *   token is the hard limit. Remind 14, 7 and 2 days before it expires.
 * - LinkedIn with a refresh token: remind 30 and 7 days before the refresh token expires.
 * - TikTok: the refresh token lasts 180 days (Nov 5, 2026 rules). Remind 14 and 3 days before.
 *
 * Reminders run inside the existing token-health jobs (no new cron). Each offset is sent once per
 * deadline through the PLAT-529 alert store (dedupe on the key), to the brand's Admin desk
 * Connections log, and shows as a Staff notification with a one-click Reconnect link until the
 * account is reconnected (a new deadline clears the old reminders). Pure helpers plus the alert
 * store interface; no tokens anywhere.
 */

/** Days before the deadline at which a reminder goes out. */
declare const RECONNECT_REMINDER_OFFSETS: {
    readonly linkedin: {
        readonly access: readonly [14, 7, 2];
        readonly refresh: readonly [30, 7];
    };
    readonly tiktok: {
        readonly refresh: readonly [14, 3];
    };
    /** PLAT-546 #4: a Meta token with an expiry date (0 / none = never, no reminder). */
    readonly meta: {
        readonly access: readonly [14, 7, 2];
    };
};
type ReconnectBasis = 'access' | 'refresh';
type ReconnectDeadline = {
    network: string;
    /** ISO time the connection stops working unless someone reconnects. */
    by: string;
    basis: ReconnectBasis;
    /** Offsets (days) that apply to this deadline. */
    offsets: readonly number[];
};
/**
 * The date a LinkedIn or TikTok connection must be reconnected by, or null when there is no
 * hard date (Google, Meta, or an unknown expiry).
 */
declare function reconnectDeadline(input: {
    network: string;
    /** Access token expiry (ISO or epoch ms). */
    accessExpiresAt?: unknown;
    /** Refresh token expiry (ISO or epoch ms). */
    refreshExpiresAt?: unknown;
    hasRefreshToken?: boolean;
}): ReconnectDeadline | null;
/** Whole days left before the deadline (rounded up), or a negative number once it has passed. */
declare function daysLeft(by: string, now?: number): number;
/**
 * The reminder offset due now: the smallest offset the deadline is inside of. 20 days left with
 * offsets [30, 7] is 30; 6 days left is 7. Null when no offset is reached yet, or the deadline
 * has passed (then the probe and the auth alert take over).
 */
declare function reconnectReminderDue(deadline: ReconnectDeadline, now?: number): number | null;
/** "Jan 19, 2027" in ET. */
declare function formatDateEt(v: string): string;
/** "Reconnect by Jan 19, 2027" for Staff Accounts. */
declare function reconnectByLine(deadline: Pick<ReconnectDeadline, 'by'> | null | undefined): string | null;
/** The alert-store network for reminder records (kept apart from real failure alerts). */
declare function reminderNetwork(network: string): string;
/** Dedupe key: one per brand + network + deadline day + offset. */
declare function reconnectReminderKey(brand: string, network: string, deadline: Pick<ReconnectDeadline, 'by'>, offsetDays: number): string;
/** Parse a reminder key back (null for any other alert key). */
declare function parseReconnectReminderKey(key: string): {
    base: string;
    day: string;
    offsetDays: number;
} | null;
declare function reconnectReminderText(input: {
    brand: string;
    network: string;
    deadline: ReconnectDeadline;
    accountLabel?: string;
    now?: number;
}): string;
type ReconnectReminderSend = (reminder: {
    key: string;
    title: string;
    body: string;
    reconnectUrl: string;
    offsetDays: number;
    deadline: ReconnectDeadline;
    record: SocialAlertRecord;
}) => void | Promise<void>;
/**
 * Run the reminder for one account: clears this network's reminders for an older deadline (a
 * reconnect moved it), then sends the due offset once. Returns whether a reminder was sent.
 */
declare function syncReconnectReminder(input: {
    store: SocialAlertStore;
    send: ReconnectReminderSend;
    brand: string;
    network: string;
    deadline: ReconnectDeadline | null;
    reconnectUrl: string;
    workspaceId?: string;
    accountLabel?: string;
    now?: number;
}): Promise<{
    sent: boolean;
    offsetDays: number | null;
    key: string | null;
    cleared: string[];
}>;
/**
 * Remove this brand + network's reminder records (all, or all but the ones for `keepDay`).
 * Call it on a successful connect too, so the Staff notification goes away at once.
 */
declare function clearReconnectReminders(input: {
    store: SocialAlertStore;
    brand: string;
    network: string;
    keepDay?: string;
}): Promise<string[]>;
/**
 * Staff notifications for open reminders (from the alert store's list), one per brand + network
 * (the newest offset), with a stable id per offset so a Mute on the 14-day reminder does not hide
 * the 7-day one. `href` gives the one-click Reconnect link. Past deadlines are dropped.
 */
declare function reconnectReminderNotifications(opts: {
    records: readonly SocialAlertRecord[];
    href: (r: {
        brand: string;
        network: string;
        workspaceId?: string;
    }) => string;
    now?: number;
}): SocialStaffNotification[];
/** The Admin desk Connections log entry for a sent reminder (desk 'connections'). */
declare function reconnectReminderDeskEvent(input: {
    brand: string;
    network: string;
    workspaceId: string;
    deadline: ReconnectDeadline;
    offsetDays: number;
    reconnectUrl: string;
    accountLabel?: string;
    now?: number;
}): DeskLogInput;
/**
 * The open reminder's deadline for brand + network (ISO, noon UTC of the deadline day), from the
 * alert store's records. Brands put it on SocialConnectionStatus.reconnectBy for the Fleet report.
 */
declare function reconnectByFromRecords(records: readonly SocialAlertRecord[], brand: string, network: string): string | null;

/**
 * Shared token-health pass for brand crons (every 6 hours).
 * Brands supply list/update/refresh hooks; this module never reads brand DBs directly.
 *
 * PLAT-529: every row gets a real probe (token-probe.ts) when the brand passes the token, a
 * transient failure never marks a row error (health 'degraded', retried next run), a definitive
 * auth failure marks it revoked, and a passing probe restores a row that was marked error.
 * Brands should list `error` rows too (not only `connected`), so a stale failure can recover.
 * Every check writes one structured log line (social-log.ts) with no token in it.
 */

type TokenHealthRefreshResult = {
    expiresAt: string | null;
    error?: string;
    /** HTTP status of the failed refresh, when known. */
    httpStatus?: number | null;
    /** SocialPublishError code of the failed refresh ('auth', 'transient', ...). */
    code?: string | null;
    /** True when a refresh really happened (the provider answered with a new token). */
    refreshed?: boolean;
    /** The new access token, so the follow-up probe tests the fresh token. Never logged. */
    accessToken?: string;
    /** PLAT-527: the rotated refresh token, so it is scrubbed from the log line too. Never logged. */
    refreshToken?: string;
    /** PLAT-527: refresh-token expiry after the refresh (TikTok / LinkedIn), for reminders. */
    refreshExpiresAt?: string | null;
};
type TokenHealthAccountRow = {
    id: string;
    workspaceId: string;
    channel: string;
    appKey: string;
    /** Decrypted page/user access token (probe input). Never logged. */
    accessToken?: string;
    /** Decrypted refresh token (Google probe). Never logged. */
    refreshToken?: string;
    /** Current expires_at ISO, if known. */
    expiresAt?: string | null;
    /** PLAT-527: refresh-token expiry ISO (TikTok refresh_expires_in, LinkedIn refresh_token_expires_in). */
    refreshExpiresAt?: string | null;
    /** Stored status ('connected' | 'error'). Lets a passing probe report a recovery. */
    status?: string | null;
    /** Stored health. */
    health?: string | null;
    /** For log lines and alerts. */
    accountLabel?: string;
    /** LinkedIn urn or Meta Page id (log lines and allowlist check). */
    accountRef?: string;
    /** LinkedIn token type. Default 'org'. */
    linkedinKind?: 'member' | 'org';
    /** Refresh callback for Google / TikTok / LinkedIn. Returns new expiry ISO or null. */
    refreshIfNeeded?: () => Promise<TokenHealthRefreshResult>;
    /** Custom probe (wins over the built-in one). */
    probe?: () => Promise<TokenProbeResult>;
};
type TokenHealthUpdate = {
    id: string;
    health: TokenHealth;
    expiresAt: string | null;
    /** '' on ok (old callers clear or keep meta.lastError on ''). */
    lastError: string;
    /** PLAT-529 columns. A transient result keeps the stored status. */
    status?: string;
    lastErrorAt?: string | null;
    lastErrorHttp?: number | null;
    lastOkAt?: string | null;
    outcome?: TokenProbeOutcome;
    recovered?: boolean;
};
type TokenHealthCronDeps = {
    product: BrandSocialProduct;
    listAccounts: () => Promise<TokenHealthAccountRow[]>;
    updateHealth: (input: TokenHealthUpdate) => Promise<void>;
    /** Called after each row is updated (alerts, Fleet). Errors are swallowed. */
    onResult?: (row: TokenHealthAccountRow, patch: AccountHealthPatch, probe: TokenProbeResult) => void | Promise<void>;
    fetch?: typeof fetch;
    now?: () => number;
    /** Only refresh tokens that expire within this window (default 24h). */
    refreshWithinMs?: number;
    env?: NodeJS.ProcessEnv;
    /** Log sink (tests). Default console. */
    logSink?: SocialLogSink;
    /** PLAT-527 item 5: rows checked at once (default 3) with a random 0..jitterMs start delay (default 400). */
    concurrency?: number;
    jitterMs?: number;
    sleep?: (ms: number) => Promise<void>;
    random?: () => number;
    /**
     * PLAT-592: LinkedIn rows whose accountRef is the posting urn also get the image-upload check
     * (initializeUpload as that owner; free, publishes nothing). Default on. Off with false here or
     * SOCIAL_LINKEDIN_IMAGE_CHECK=0 on the deploy.
     */
    linkedinImageCheck?: boolean;
    /**
     * PLAT-606: Facebook rows connected to an alias of the pinned Page (or to an unpinned id) get
     * {@link verifyMetaPageAlias} with their own Page token after a passing probe (two read-only
     * Graph calls). An alias that turns out to be another Page makes the row degraded with a WRONG
     * PAGE last error (never a disconnect). Default on; off with false.
     */
    pageAliasCheck?: boolean;
    /** Allowlist for the Page alias check. Default defaultSocialAllowlist(). */
    allowlist?: SocialAllowlist;
    /**
     * PLAT-527 item 7: reconnect reminders (LinkedIn 14/7/2 days before access expiry with no
     * refresh token, or 30/7 before refresh expiry; TikTok 14/3 before refresh expiry), run in the
     * same job. Deduped per offset in the PLAT-529 alert store.
     */
    reminders?: {
        store: SocialAlertStore | null;
        send: ReconnectReminderSend;
        /** Brand label for the alert key and text (e.g. "Business Rocket"). */
        brand: (row: TokenHealthAccountRow) => string;
        /** One-click Reconnect link for the row. */
        reconnectUrl: (row: TokenHealthAccountRow) => string;
    };
};
type TokenHealthCronSummary = {
    checked: number;
    refreshed: number;
    revoked: number;
    /** Rows that could not be verified this run (degraded). Kept for old callers. */
    errors: number;
    degraded: number;
    recovered: number;
    ok: number;
    /** Reconnect reminders sent this run. */
    reminders: number;
    /** PLAT-606: Facebook Page alias checks this run (same / different / unresolved). */
    pageAliases?: Array<MetaPageAliasCheck & {
        workspaceId: string;
    }>;
};
/**
 * PLAT-606: the Page alias check for one Facebook row after its probe. Returns the probe to record
 * (a different Page turns an ok probe into `unknown` with a WRONG PAGE message) and the check.
 */
declare function checkRowPageAlias(row: Pick<TokenHealthAccountRow, 'channel' | 'workspaceId' | 'accountRef' | 'accessToken'>, probe: TokenProbeResult, deps: Pick<TokenHealthCronDeps, 'fetch' | 'allowlist' | 'pageAliasCheck'>): Promise<{
    probe: TokenProbeResult;
    check: MetaPageAliasCheck | null;
}>;
/** A failed refresh hook as a probe result. invalid_grant (Google's documented code) is auth. */
declare function refreshFailureProbe(network: string, r: TokenHealthRefreshResult): TokenProbeResult;
/** PLAT-592: the urn a LinkedIn row posts as, when the image-upload check should run for it. */
declare function linkedinImageCheckOwner(row: Pick<TokenHealthAccountRow, 'channel' | 'accountRef'>, deps: Pick<TokenHealthCronDeps, 'linkedinImageCheck' | 'env'>): string | undefined;
/** Run one token-health pass. Safe to call from Vercel / Render cron handlers. */
declare function runTokenHealthCron(deps: TokenHealthCronDeps): Promise<TokenHealthCronSummary>;

type BufferChannelMapping = {
    workspaceId: string;
    channel: BufferChannelKind;
    bufferChannelId: string;
    /**
     * PLAT-663: the channel's name as Buffer lists it (display name, or @username for TikTok and
     * Instagram), saved by the map refresh. Display only: posting routes by bufferChannelId.
     */
    name?: string;
};
type BufferKeySource = 'db' | 'env';
/** Env names on the project that runs the login. Never log the values. */
declare const BUFFER_ENV_KEYS: Record<BufferOwner, string>;
/**
 * The plain "no key" line for one login. RCG names itself so its Staff never reads it as the
 * Pavilion login it used to ride (PLAT-612).
 */
declare function bufferKeyMissingMessage(owner: BufferOwner): string;
type BufferConnectionPublic = {
    owner: BufferOwner;
    organizationId: string;
    connected: boolean;
    /** Where the usable key comes from. Absent when no key is available. */
    keySource?: BufferKeySource;
    /** ISO time of the last successful read-only Buffer call (health check), if any. */
    lastOkAt?: string;
    channels: Array<BufferChannelMapping & {
        label: string;
        cutover: boolean;
        switchedBy?: string;
        switchedAt?: string;
    }>;
};
type BufferSecretVault = {
    put(owner: BufferOwner, secretEnc: string): Promise<void>;
    get(owner: BufferOwner): Promise<string | null>;
};
/** Install once per brand DB. secret_enc is never listed in public selects. */
declare const BUFFER_CONNECTIONS_SCHEMA_SQL = "\ncreate table if not exists buffer_connections (\n  owner text primary key,\n  organization_id text not null default '',\n  secret_enc text not null default '',\n  channels jsonb not null default '[]'::jsonb,\n  updated_at timestamptz not null default now()\n);\n";
/** Public read never selects the secret column. Upsert binds it as $3. */
declare const BUFFER_CONNECTION_ADD_LAST_OK_SQL = "alter table buffer_connections add column if not exists last_ok_at timestamptz";
/**
 * PLAT-612: 'env' marks a row whose map was stored from the server env key (BUFFER_API_KEY_<OWNER>)
 * without storing the key itself. Such a row counts as connected; the key is read from env at send time.
 */
declare const BUFFER_CONNECTION_ADD_KEY_SOURCE_SQL = "alter table buffer_connections add column if not exists key_source text not null default ''";
declare const BUFFER_CONNECTION_PUBLIC_SQL = "select owner, organization_id, channels, updated_at, last_ok_at, (secret_enc <> '' or key_source = 'env') as connected, case when secret_enc <> '' then 'db' when key_source = 'env' then 'env' else '' end as key_source from buffer_connections";
declare const BUFFER_CONNECTION_UPSERT_SQL = "insert into buffer_connections (owner, organization_id, secret_enc, channels, updated_at, key_source) values ($1, $2, $3, $4::jsonb, now(), 'db') on conflict (owner) do update set organization_id = excluded.organization_id, secret_enc = excluded.secret_enc, channels = excluded.channels, updated_at = now(), key_source = 'db'";
/**
 * PLAT-612: map-only upsert for a login whose key lives in env. Never writes or reads secret_enc:
 * a new row gets '' and an existing Staff-saved key is left untouched (it still wins at send time).
 */
declare const BUFFER_CONNECTION_MAP_ONLY_UPSERT_SQL = "insert into buffer_connections (owner, organization_id, channels, updated_at, key_source) values ($1, $2, $3::jsonb, now(), 'env') on conflict (owner) do update set organization_id = excluded.organization_id, channels = excluded.channels, updated_at = now(), key_source = 'env'";
declare const BUFFER_CONNECTION_SECRET_SQL = "select secret_enc from buffer_connections where owner = $1 limit 1";
type SqlQuery$1 = (text: string, params?: unknown[]) => Promise<{
    rows: Array<Record<string, unknown>>;
}>;
declare function parseBufferConnectionPublic(row: Record<string, unknown> | null | undefined): BufferConnectionPublic | null;
/** Ensures the vault table exists, then returns the public row (no secret). */
declare function ensureBufferConnectionsTable(query: SqlQuery$1): Promise<void>;
/** Records a successful read-only Buffer call. Touches nothing else. */
declare function markBufferLastOk(query: SqlQuery$1, owner: BufferOwner, nowIso: string): Promise<void>;
/**
 * Plain-language problems for one login. Used by Staff Accounts and the health check.
 * A flag that is ON with no stored key is the headline warning: posts would fail or skip.
 */
declare function bufferWarnings(view: BufferConnectionPublic | null, owner: BufferOwner): string[];
/**
 * Reads the env key for a login. Logs which variable is missing (name only, never a value)
 * and returns null. Pass `strict` to throw instead so a deploy fails loudly.
 */
declare function readBufferEnvKey(owner: BufferOwner, envKeyName: string, env?: Record<string, string | undefined>, opts?: {
    strict?: boolean;
    log?: (msg: string) => void;
}): string | null;
/** Returns the env key when set. Never logs a value. Missing is silent. */
declare function peekBufferEnvKey(owner: BufferOwner, env?: Record<string, string | undefined>): string | null;
/**
 * DB row wins. If no stored key, fall back to BUFFER_API_KEY_<OWNER> on this process.
 * A Staff save still overrides the env key. Never log the value.
 */
declare function applyBufferEnvKeyFallback(view: BufferConnectionPublic | null, owner: BufferOwner, env?: Record<string, string | undefined>): BufferConnectionPublic | null;
declare function loadBufferConnectionPublicWithEnv(query: SqlQuery$1, owner: BufferOwner, env?: Record<string, string | undefined>): Promise<BufferConnectionPublic | null>;
/**
 * Resolve the API key for one login: decrypt the DB row when present, otherwise
 * use the env var. Saving in Staff writes the DB row, so that key wins.
 * Never log the returned value.
 */
declare function resolveBufferApiKey(input: {
    query: SqlQuery$1;
    owner: BufferOwner;
    decrypt: (secretEnc: string) => string;
    env?: Record<string, string | undefined>;
}): Promise<{
    apiKey: string;
    source: BufferKeySource;
} | {
    apiKey: null;
    source: null;
}>;
declare function loadBufferConnectionPublic(query: SqlQuery$1, owner: BufferOwner): Promise<BufferConnectionPublic | null>;
/**
 * Cutover flags that survive a re-save. A channel keeps its flag only when the same Buffer channel
 * id is mapped again; a new or changed mapping starts off. Re-saving a login (for example to add
 * the Rob Referrals TikTok slot) used to reset every flag on that login to off.
 */
declare function preservedBufferCutover(query: SqlQuery$1, owner: BufferOwner): Promise<(workspaceId: string, channel: string, bufferChannelId: string) => boolean>;
/**
 * Encrypts the Buffer API key into secret_enc and stores channel maps. Flags on an unchanged
 * mapping are kept; new or changed mappings start with cutover off.
 * Never returns the plaintext key or secret_enc.
 */
declare function saveBufferConnectionVault(input: {
    query: SqlQuery$1;
    encrypt: (plain: string) => string;
    viewerWorkspace: string;
    owner: BufferOwner;
    organizationId: string;
    apiKey: string;
    channels: BufferChannelMapping[];
}): Promise<{
    ok: true;
    publicView: BufferConnectionPublic;
    note: string;
} | {
    ok: false;
    error: string;
}>;
/**
 * Server sync only. Stores the discovered channel ids (and organization id) for a login whose key
 * is in env. Flags on unchanged channel ids are kept; new ids start off. The plaintext key is not returned.
 *
 * PLAT-612: without `encrypt` the key is NOT stored: the row is marked key_source 'env' (counts as
 * connected) and the key is read from BUFFER_API_KEY_<OWNER> at send time. With `encrypt` the
 * key is stored encrypted as before; if encryption is unavailable on this deploy (no
 * ACCOUNT_SESSION_SECRET / STAFF_TOKEN_SECRET in production) it falls back to the map-only save
 * instead of failing the sync.
 */
declare function storeBufferMapFromEnv(input: {
    query: SqlQuery$1;
    encrypt?: (plain: string) => string;
    owner: BufferOwner;
    organizationId: string;
    apiKey: string;
    channels: BufferChannelMapping[];
}): Promise<{
    ok: true;
} | {
    ok: false;
    error: string;
}>;
/** Server-only. Decrypts secret_enc for Buffer API calls. Never log the result. */
declare function loadBufferSecretEnc(query: SqlQuery$1, owner: BufferOwner): Promise<string | null>;
declare function planBufferConnectionSave(input: {
    viewerWorkspace: string;
    owner: BufferOwner;
    organizationId: string;
    apiKey: string;
    channels: BufferChannelMapping[];
    cutover?: Record<string, boolean>;
}): {
    ok: true;
    publicView: BufferConnectionPublic;
    secret: string;
} | {
    ok: false;
    error: string;
};
declare function bufferConnectionForViewer(view: BufferConnectionPublic, viewerWorkspace: string): BufferConnectionPublic;
declare function publicViewHasSecret(view: unknown, secret: string): boolean;
/**
 * Turn cutover on or off for mapped channels on one login.
 * Does not touch secret_enc. Unknown keys are ignored.
 */
declare function setBufferCutoverFlags(input: {
    query: SqlQuery$1;
    owner: BufferOwner;
    cutover: Record<string, boolean>;
    /** Who switched it. Recorded with the time on each channel that changes. */
    actor?: string;
    nowIso?: string;
}): Promise<{
    ok: true;
    publicView: BufferConnectionPublic;
} | {
    ok: false;
    error: string;
}>;

/**
 * AF TikTok drafts held while the unaudited native app was the only path.
 * Empty once AuraFlux TikTok is mapped on Buffer and cutover is on.
 * spo_ZWkiIw3hwNum is re-queued via Buffer after that cutover.
 */
declare const AF_TIKTOK_SKIP_IDS: readonly [];
type PastDueCatchUpPost = {
    id: string;
    workspaceId: string;
    channel: 'tiktok' | 'google_business';
    scheduledAt: string;
    text: string;
    mediaUrl: string;
    mediaKind: 'image' | 'video';
    bufferPostId?: string;
    approvedBy?: string;
    qaPassed?: boolean;
};
type PastDueCatchUpDecision = 
/** Overdue post moved to the channel's next open slot, then handed to Buffer for that time. */
{
    id: string;
    action: 'reschedule_buffer';
    post: PastDueCatchUpPost;
    newScheduledAt: string;
}
/** Channel switch is off or no open slot yet. Post stays Scheduled; never Failed for being late. */
 | {
    id: string;
    action: 'hold';
    reason: string;
}
/** Real content problem. Staff sees the reason; the post is not silently failed. */
 | {
    id: string;
    action: 'needs_fix';
    reason: string;
} | {
    id: string;
    action: 'cancel';
    reason: 'duplicate';
} | {
    id: string;
    action: 'skip';
    reason: string;
};
/**
 * Keep the earliest scheduled GBP post per brand + identical caption.
 * Later duplicates are cancelled with reason "duplicate".
 */
declare function dedupeGbpIdenticalText(posts: PastDueCatchUpPost[]): {
    keep: PastDueCatchUpPost[];
    cancel: Array<{
        id: string;
        reason: 'duplicate';
    }>;
};
/** When scheduled time is past, Buffer needs a dueAt slightly ahead of now (rejects equal-to-now). */
declare function bufferDueAtForSend(scheduledAt: string, nowIso: string): string;
/**
 * Decide what to do with overdue Scheduled TikTok / GBP rows.
 * Buffer is the only publish path. Overdue posts are never sent as a burst (no now+90s send)
 * and never marked Failed for being late: they take the channel's next open slots in order.
 * Does not call Buffer.
 */
declare function planPastDueCatchUp(opts: {
    posts: PastDueCatchUpPost[];
    nowIso: string;
    flags: BufferCutoverFlags;
    /** Future open slot times (ISO) per `bufferCutoverKey(workspace, channel)`. */
    openSlots: Record<string, string[]>;
    skipIds?: readonly string[];
}): PastDueCatchUpDecision[];
/**
 * Next open daily slots for one channel: one per day at `timeUtc` (HH:MM), skipping days that
 * already hold a scheduled post on the channel. Only future times are returned.
 */
declare function nextOpenDailySlots(opts: {
    nowIso: string;
    takenIso: string[];
    count: number;
    timeUtc?: string;
}): string[];
/**
 * Dry run for the Staff switch: what turning `channelKey` on would hand to Buffer, and when.
 * Future posts keep their time; overdue ones take the next open slots. Does not call Buffer.
 */
declare function planBufferSwitchDryRun(opts: {
    posts: PastDueCatchUpPost[];
    nowIso: string;
    channelKey: string;
    openSlots: Record<string, string[]>;
}): Array<{
    id: string;
    from: string;
    to: string;
    overdue: boolean;
}>;
declare function toCatchUpQueuePost(post: PastDueCatchUpPost): BufferQueuePost;

type BufferDiscoveredChannel = {
    id: string;
    name: string;
    displayName: string;
    service: string;
    organizationId: string;
};
type BufferMatchResult = {
    organizationId: string;
    channels: BufferChannelMapping[];
    blockers: string[];
};
/**
 * PLAT-663: the name Staff shows for a Buffer channel. TikTok and Instagram show the @username
 * (Buffer's `name`); other services show the display name. Falls back to whichever is set.
 */
declare function bufferChannelName(channel: Pick<BufferDiscoveredChannel, 'name' | 'displayName' | 'service'>): string;
/**
 * Match a login's live channels onto the planned slots.
 * Business Rocket's two Google profiles are split by name.
 * Pavilion's TikTok is matched by handle (pavilion55), never @robertcgregory, which is on the RCG login.
 * Anything else is a blocker, not a guess.
 */
declare function matchDiscoveredChannels(owner: BufferOwner, found: BufferDiscoveredChannel[]): BufferMatchResult;
/** Read-only. Lists organizations and channels for one login. Does not create a post. */
declare function pullBufferLogin(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
    owner: BufferOwner;
}): Promise<BufferMatchResult>;

type BufferHandoffPost = {
    id: string;
    workspaceId: string;
    channel: string;
    scheduledAt: string;
    text: string;
    mediaUrl: string;
    mediaKind: 'image' | 'video';
    bufferPostId?: string;
};
type BufferHandoffResult = {
    sent: false;
    reason: string;
} | {
    sent: true;
    bufferPostId: string;
    status: 'queued';
};
/**
 * Shared approve handoff. Returns before any Buffer call when the channel flag is off
 * or the post already has a Buffer id. Create uses automatic + customScheduled.
 */
declare function handoffApprovedBufferPost(args: {
    fetchImpl: BufferFetch;
    /** Media probe for the creative validator (HEAD / ranged GET). Defaults to global fetch. */
    probeFetch?: typeof fetch;
    post: BufferHandoffPost;
    connection: BufferConnectionPublic | null;
    waitingOnChannel: number;
    apiKey: string;
    saveMeta: (patch: {
        bufferPostId?: string;
        bufferChannelId?: string;
        bufferStatus: string;
        bufferError: string;
    }) => Promise<void>;
    onNotifyMe?: (message: string) => void;
}): Promise<BufferHandoffResult>;
type BufferPollUpdate = {
    id: string;
    handoff: 'published' | 'failed' | 'queued';
    error: string;
    notifyMe: boolean;
};
/** Classify one stored Buffer post. Does not create a post. */
declare function pollBufferPost(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
    id: string;
}): Promise<{
    ok: true;
    update: BufferPollUpdate;
} | {
    ok: false;
    error: string;
}>;
/**
 * PLAT-636: poll one stored Buffer post and, when Buffer says sent, read its live link back.
 * published + live: save the link and mark Published. published + waiting: keep it on the poll list
 * (store firstSentAt). published + unverified: no link 30 minutes after it was first seen sent, so
 * it is Not verified and flagged. Never throws; a failed read is { ok: false }.
 */
declare function pollBufferPostWithLink(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
    id: string;
    /** When this post was first seen sent with no link (stored on the row), if ever. */
    firstSentAt?: string | null;
    now?: Date;
}): Promise<{
    ok: false;
    error: string;
} | {
    ok: true;
    handoff: 'queued' | 'failed';
    error: string;
    notifyMe: boolean;
} | {
    ok: true;
    handoff: 'published';
    error: string;
    notifyMe: boolean;
    link: BufferSentLinkState;
}>;

type SqlQuery = (text: string, params?: unknown[]) => Promise<{
    rows: Array<Record<string, unknown>>;
}>;
/** Live Buffer state per `workspaceId:channel` for one login. Empty when the vault is unreachable. */
declare function loadBufferSurfaceStates(query: SqlQuery, owner: BufferOwner): Promise<Record<string, BufferSurfaceState>>;
type BufferDeskRow = {
    desk: string;
    connection: string;
    lastSync: string;
    error?: string;
};
/**
 * Fleet desk-health row for GBP or TikTok. The connection string carries the live flag so the
 * holdco report can show it: "Buffer on", "Buffer off", "Buffer off (not mapped)",
 * "Off (awaiting Google verification)", or "Not managed". Never "By hand".
 */
declare function bufferDeskRow(workspaceId: string, channel: 'google_business' | 'tiktok', state: BufferSurfaceState | undefined, lastSync?: string): BufferDeskRow;

/**
 * PLAT-832: buffer.reconcile@1. A daily job per Buffer login that lists what Buffer holds (queued,
 * sent, error) for each mapped channel and compares it with our post rows.
 *
 * - Buffer sent, row not published: mark it published with the live link (Pavilion TikToks that went
 *   out 11/30 and 12/2 were recorded as cancelled). Sent with no link: flag it (publish.platform-id).
 * - Buffer queued, row cancelled / draft / deleted, or the id was withdrawn: delete it in Buffer
 *   (BR TikToks cancelled 11/24 still queued for 12/14-12/18).
 * - Buffer queued, no row at all: flag only (it may have been made in Buffer by hand).
 * - Buffer queued at a different time from the scheduled row: move Buffer to the row's time.
 * - Buffer error, row not failed: mark it failed with Buffer's message.
 * - Row scheduled with a Buffer id that Buffer no longer lists: flag.
 * - Buffer queued while the row is published or failed: flag (a person decides).
 * - last_ok_at older than 26 hours before the run: flag (the poll is not running).
 *
 * planBufferReconcile is pure. runBufferReconcile lists from Buffer (reads only) and, unless dryRun,
 * applies: Buffer deletes / edits here, row writes through the brand's callbacks. Dry run makes no
 * Buffer write and calls no callback.
 */

declare const BUFFER_RECONCILE_CHECK: {
    readonly id: "buffer.reconcile";
    readonly version: 1;
};
declare const BUFFER_RECONCILE_STALE_HOURS = 26;
declare const BUFFER_RECONCILE_SENT_LOOKBACK_DAYS = 14;
type BufferReconcileRow = {
    id: string;
    workspaceId: string;
    channel: string;
    status: string;
    scheduledAt: string;
    /** Buffer ids the row currently owns (ai_meta.bufferPostId, BR ai_meta.bufferPostIds). */
    bufferPostIds: string[];
    /** Buffer ids this row withdrew earlier (ai_meta.bufferWithdrawnIds). */
    withdrawnBufferIds?: string[];
    externalUrl?: string;
};
/** Build a reconcile row from a stored row's ai_meta. */
declare function bufferReconcileRowFromMeta(row: Omit<BufferReconcileRow, 'bufferPostIds' | 'withdrawnBufferIds'> & {
    aiMeta: Record<string, unknown> | null | undefined;
}): BufferReconcileRow;
type RowClass = 'sending' | 'published' | 'withdrawn' | 'failed' | 'other';
declare function bufferReconcileRowClass(status: string): RowClass;
type BufferReconcileAction = 'mark_published' | 'delete_in_buffer' | 'edit_due' | 'mark_failed' | 'flag';
type BufferReconcileFinding = {
    kind: 'sent_not_published' | 'sent_no_link' | 'sent_orphan' | 'withdrawn_but_sent' | 'queued_but_withdrawn' | 'queued_withdrawn_id' | 'queued_orphan' | 'queued_but_published' | 'queued_but_failed' | 'due_mismatch' | 'error_not_failed' | 'missing_in_buffer' | 'stale_poll' | 'channel_not_in_buffer';
    action: BufferReconcileAction;
    bufferPostId?: string;
    rowId?: string;
    workspaceId?: string;
    channel?: string;
    rowStatus?: string;
    bufferStatus?: string;
    bufferDueAt?: string;
    rowScheduledAt?: string;
    link?: string;
    sentAt?: string;
    error?: string;
    detail: string;
};
/**
 * Pure: compare Buffer's posts with the rows. `listComplete` false (the scheduled list was cut off)
 * turns off missing_in_buffer, which needs the whole queue.
 */
declare function planBufferReconcile(input: {
    remote: BufferListedPost[];
    rows: BufferReconcileRow[];
    now?: Date;
    lastOkAt?: string | null;
    staleHours?: number;
    listComplete?: boolean;
}): BufferReconcileFinding[];
type BufferReconcileApply = {
    /** Row went out through Buffer: published with this live link (single-channel rows), or merge it (BR). */
    markPublished: (finding: BufferReconcileFinding & {
        rowId: string;
        link: string;
    }) => Promise<void>;
    markFailed: (finding: BufferReconcileFinding & {
        rowId: string;
        error: string;
    }) => Promise<void>;
    /** ai_meta merge after a Buffer write (withdrawn / moved). */
    saveMeta?: (rowId: string, workspaceId: string, patch: Record<string, unknown>) => Promise<void>;
    /** Called after a good Buffer read (records buffer_connections.last_ok_at). */
    markOk?: () => Promise<void>;
};
type BufferReconcileReport = {
    check: typeof BUFFER_RECONCILE_CHECK;
    owner: BufferOwner;
    dryRun: boolean;
    at: string;
    listed: {
        scheduled: number;
        sent: number;
        error: number;
        truncated: boolean;
        requests: number;
    };
    rows: number;
    findings: BufferReconcileFinding[];
    applied: Array<{
        finding: BufferReconcileFinding;
        ok: boolean;
        note: string;
    }>;
    error?: string;
    /** Would / did change counts, by action. */
    counts: Record<BufferReconcileAction, number>;
};
/**
 * List Buffer (scheduled/needs_approval/draft, sent in the last 14 days, error), compare with the
 * rows, and apply unless dryRun. Never throws; a Buffer list failure is report.error.
 */
declare function runBufferReconcile(args: {
    owner: BufferOwner;
    fetchImpl: BufferFetch;
    apiKey: string;
    organizationId: string;
    channelIds: string[];
    rows: BufferReconcileRow[];
    lastOkAt?: string | null;
    dryRun: boolean;
    apply?: BufferReconcileApply;
    now?: Date;
    sentLookbackDays?: number;
}): Promise<BufferReconcileReport>;
/** Plain lines for a dry-run printout, the board card and the cron log. */
declare function bufferReconcileReportLines(report: BufferReconcileReport): string[];
/** The board alert for a run with any finding (or error), one rolling card per login per UTC day. */
declare function bufferReconcileAlert(report: BufferReconcileReport): {
    title: string;
    body: string;
    fingerprint: string;
} | null;

declare const PUBLISH_PLATFORM_ID_CHECK: {
    readonly id: "publish.platform-id";
    readonly version: 1;
};
type PublishTransitionGuard = {
    status: 'published' | 'partial' | 'failed';
    error: string | null;
    missing: string[];
    proof: {
        ok: boolean;
        reason: string;
        check: string;
    };
};
/**
 * The status a write that asks for `published` may really set. Returns null when the write is not
 * a move to published. `liveLinks` are Buffer / platform links per network (BR ai_meta.liveLinks).
 */
declare function guardPublishedTransition(input: {
    nextStatus: string | null | undefined;
    networks: readonly string[];
    externalPostIds?: Record<string, string | null | undefined> | null;
    liveLinks?: Record<string, string | null | undefined> | null;
    error?: string | null;
}): PublishTransitionGuard | null;

/**
 * PLAT-908: auto-fill is ON by default.
 *
 * Rob (12/4): the system manages postings, not a person. Every desk (each brand and each managed
 * client workspace) runs a scheduled job that fills every open cadence slot. The fill itself is
 * the existing month fill (runMonthFill): it drafts, runs preflight, approves and schedules what
 * passes, and leaves what fails as a draft. This file is only the shared rule the brands' jobs
 * follow, so all three decide the same way:
 *
 *   - when to start a fill, when to run the next step of one, and when to do nothing;
 *   - how far ahead to fill;
 *   - what Staff is told about the drafts that failed preflight (never silently dropped).
 *
 * Pure. No network, no store. The manual Fill button is unchanged and uses the same job.
 */
/** Auto-fill is on unless a desk turns it off. */
declare const AUTO_FILL_DEFAULT_ON = true;
/** Who a job started by the schedule is recorded as. */
declare const AUTO_FILL_ACTOR = "auto-fill";
/** A new auto-fill starts at most this often per desk, so a slot that cannot be filled is not retried all day. */
declare const AUTO_FILL_MIN_HOURS_BETWEEN = 20;
/** From this many days before month end, the fill also covers next month. */
declare const AUTO_FILL_NEXT_MONTH_LEAD_DAYS = 7;
/** Only an explicit off turns auto-fill off; unset, empty and unknown values mean on. */
declare function autoFillEnabled(setting: unknown): boolean;
/**
 * The last day (YYYY-MM-DD) an auto-fill covers: the end of this month, or the end of next month
 * once this month has `leadDays` or fewer days left, so the first days of a month are never empty.
 */
declare function autoFillThrough(now: Date, timeZone?: string, leadDays?: number): string;
type AutoFillInput = {
    /** The desk's stored setting (see autoFillEnabled). */
    setting?: unknown;
    /** A fill job that is still running for this desk (manual or automatic), if any. */
    running: {
        id: string;
    } | null;
    /** Open cadence slots in the fill window; null when they could not be counted. */
    openSlots: number | null;
    /** When the last auto-fill for this desk was started (ISO), if ever. */
    lastAutoStartedAt?: string | null;
    now: Date;
    timeZone?: string;
    minHoursBetween?: number;
};
type AutoFillAction = {
    action: 'step';
    jobId: string;
    reason: string;
} | {
    action: 'start';
    through: string;
    reason: string;
} | {
    action: 'idle';
    reason: string;
};
/** What the scheduled job does for one desk on this run. */
declare function autoFillAction(input: AutoFillInput): AutoFillAction;
/** A fill row as the job stores it (only the fields the alert reads). */
type AutoFillRow = {
    channel: string;
    outcome?: string;
    failedChecks?: readonly string[];
    reason?: string;
    day?: string;
};
type AutoFillHeldAlert = {
    title: string;
    lines: string[];
    held: number;
    errors: number;
};
/**
 * The Staff alert for a finished auto-fill: one line per channel with the drafts that failed
 * preflight (they stay drafts, are not scheduled, and are not cancelled) and the rules they
 * failed. null when every post passed.
 */
declare function autoFillHeldAlert(input: {
    brandLabel: string;
    rows: readonly AutoFillRow[];
    labelFor?: (checkId: string) => string;
}): AutoFillHeldAlert | null;

/**
 * PLAT-902: the shared vision check behind image.matches-caption, for every social desk.
 *
 * RCG LinkedIn, 12/4: a gym photo went out on "The Work You Already Do". The image was the right
 * size, so every other check passed; image.matches-caption exists, but it skips when no desk gives
 * it a vision answer, and only AuraFlux had a probe. This is that probe as shared code (the AuraFlux
 * one, without the AuraFlux wording), so any desk can wire it, plus the Approve rule in one place:
 *
 *   - the image does not show what the caption says: held, with the reason;
 *   - the look did not happen (model error or timeout, no key, unreadable image): NOT blocked.
 *     Approve still works and the post is flagged for review (Rob 12/4: fail open).
 *
 * A desk wires the probe into the shared store (createSocialStore probeImageVision). A desk with
 * its own Approve path (RCG) calls imageCaptionApproveProblem and imageVisionReviewFlag. No key is read here unless the caller passes none (GEMINI_API_KEY).
 */

declare const IMAGE_VISION_MODEL = "gemini-2.5-flash";
type ImageVisionPost = {
    imageUrls?: readonly string[] | null;
    videoUrl?: string | null;
    caption?: string | null;
};
declare function imageVisionPrompt(post: Pick<ImageVisionPost, 'caption'>, opts: {
    brandLabel: string;
    currentUi?: SocialCurrentUi | null;
}): string;
declare function parseImageVisionAnswer(text: unknown): {
    screenshot?: unknown;
    outdatedUi: boolean;
    outdatedReason?: unknown;
    matchesCaption: boolean;
    mismatchReason?: unknown;
} | null;
type FetchLike = (url: string, init?: Record<string, unknown>) => Promise<{
    ok: boolean;
    headers: {
        get(name: string): string | null;
    };
    arrayBuffer(): Promise<ArrayBuffer>;
    json(): Promise<unknown>;
}>;
type ImageVisionProbeDeps = {
    /** How the brand is named to the model ("Business Rocket", "robertcgregory.com"). */
    brandLabel: string;
    /** Default: GEMINI_API_KEY. Empty and no `ask`: the probe answers null (not checked). */
    apiKey?: string;
    fetchImpl?: FetchLike;
    /** Tests, or another model: answer the prompt for the image. */
    ask?(input: {
        url: string;
        prompt: string;
    }): Promise<string | null>;
    model?: string;
    log?(line: string): void;
};
/**
 * A vision probe for SocialFactProbes.probeImageVision. Looks at the post's first image with the
 * caption; null when it could not look. Answers are cached per image, caption and UI version for
 * the life of the process, so Approve and the pre-send check of the same content look once.
 */
declare function geminiImageVisionProbe(deps: ImageVisionProbeDeps): (post: ImageVisionPost, brand?: {
    currentUi?: SocialCurrentUi | null;
} | null) => Promise<SocialImageVision | null>;
/**
 * The Approve rule, for a desk with its own Approve path: '' when the post may be approved, else
 * why it is held. Only a look that RAN and found a mismatch holds a post.
 *
 * Rob, 12/4: the check fails open. When the look could not run (the model errored or timed out, no
 * key, an unreadable image) Approve still works; imageVisionReviewFlag gives the note the post is
 * flagged with so a person looks at the image. A post with no image (text only, or a video) has
 * nothing to compare.
 */
declare function imageCaptionApproveProblem(post: ImageVisionPost, vision: SocialImageVision | null | undefined): string;
/**
 * The review flag for an image post whose look did not happen ('' when it ran, or when there is no
 * image to compare). The post is not blocked; the flag is stored on it and shown to Staff.
 */
declare function imageVisionReviewFlag(post: ImageVisionPost, vision: SocialImageVision | null | undefined): string;

declare const SWEEP_DUE_SOON_DAYS = 7;
type SweepPost = {
    id: string;
    channel: string;
    status: string;
    scheduledAt?: string | Date | null;
    title?: string | null;
    caption?: string | null;
    /** Brand or client the post belongs to (for a sweep across desks). */
    brand?: string | null;
    aiMeta?: Record<string, unknown> | null;
};
type SweepDueRow = {
    id: string;
    brand: string;
    channel: string;
    status: string;
    scheduledAt: string;
    when: string;
    what: string;
};
/** The posts in `toCancel` that are still going out within `days` of `now`, soonest first. */
declare function sweepDueSoon(toCancel: readonly SweepPost[], opts?: {
    now?: Date;
    days?: number;
    timeZone?: string;
}): SweepDueRow[];
/** A fingerprint of exactly this due-soon list ('' when it is empty). Changes when the list does. */
declare function sweepApprovalToken(rows: readonly SweepDueRow[]): string;
/** The report a dry run prints and Rob reads: one line per post due soon, then how to say yes. */
declare function renderSweepDueSoon(rows: readonly SweepDueRow[], opts?: {
    days?: number;
    total?: number;
}): string;
type SweepApproval = {
    by: string;
    token: string;
};
type SweepGate = {
    ok: true;
    dueSoon: SweepDueRow[];
    reason: string;
} | {
    ok: false;
    dueSoon: SweepDueRow[];
    token: string;
    reason: string;
    report: string;
};
/**
 * May this sweep commit? Yes when nothing it cancels is due soon, or when `approval` names who said
 * yes and carries the token of this exact list. A dry run alone is never enough.
 */
declare function sweepCommitGate(input: {
    toCancel: readonly SweepPost[];
    approval?: SweepApproval | null;
    now?: Date;
    days?: number;
    timeZone?: string;
}): SweepGate;
/** sweepCommitGate that throws: call it first in any function that cancels in bulk. */
declare function assertSweepMayCommit(input: Parameters<typeof sweepCommitGate>[0]): SweepDueRow[];

/**
 * PLAT-903: what was checked, and what image the post carried, kept on the post.
 *
 * After the 12/4 gym photo there was no record of which checks had run on that post, where its
 * image came from, who it was credited to, or what search found it. Two pieces, shared by every
 * desk:
 *
 *   1. imageEvidenceOf: the image's source, source URL, credit and search query, read from the
 *      post's own meta. The shared store saves it next to every preflight record (ai_meta.
 *      preflightImage), so the record names the image it judged.
 *   2. DeskCheckRecord: the stored record for a desk that has its own Approve rules instead of the
 *      shared store (RCG): every check with its result and reason, pass or hold, plus the same
 *      image evidence. deskChecklistRows turns it into the rows Staff shows.
 */
type ImageEvidence = {
    /** Where the image came from: gallery, site, unsplash, ai, recycled, screenshot, upload... */
    source: string;
    /** The still the image was made from (the gallery file, the stock photo), when known. */
    sourceUrl: string;
    /** Who it is credited to (a stock photo's photographer and link), when there is a credit. */
    credit: {
        photographer?: string;
        photoUrl?: string;
        profileUrl?: string;
        photoId?: string;
        recycledFrom?: string;
        model?: string;
    } | null;
    /** The search that found it (stock photos), when known. */
    query: string;
};
/**
 * The image evidence in a post's meta (ai_meta on the shared desks; { imageCredit } on RCG, where
 * the credit is a JSON string). null when the meta says nothing about an image.
 */
declare function imageEvidenceOf(meta: Record<string, unknown> | null | undefined): ImageEvidence | null;
type DeskCheck = {
    id: string;
    title: string;
    pass: boolean;
    reason: string;
    skipped?: boolean;
};
type DeskCheckRecord = {
    version: 1;
    desk: string;
    stage: 'approve';
    at: string;
    by: string;
    status: 'passed' | 'held';
    checks: DeskCheck[];
    /** The first failing check's reason ('' when passed). */
    heldReason: string;
    image: ImageEvidence | null;
};
/** Build the stored record from a desk's own check list. */
declare function deskCheckRecord(input: {
    desk: string;
    by: string;
    at?: Date;
    checks: readonly DeskCheck[];
    image?: ImageEvidence | null;
}): DeskCheckRecord;
type DeskChecklistRow = {
    id: string;
    title: string;
    state: 'pass' | 'fail' | 'skipped';
    detail: string;
};
/** The checklist rows Staff shows for a stored desk record: each check, then the image it judged. */
declare function deskChecklistRows(record: DeskCheckRecord | null | undefined): DeskChecklistRow[];

declare const RENDER_JOB_TABLE = "hskrg_social_render_jobs";
/** A Short render takes 1 to 4 minutes; the lease outlives one function call (300 s max). */
declare const RENDER_LEASE_MS: number;
declare const RENDER_MAX_ATTEMPTS = 4;
/** Backoff after a failed try: 2 minutes, 8 minutes, then 30 minutes. */
declare const RENDER_BACKOFF_MS: readonly [number, number, number];
type RenderJobKind = 'short' | 'long';
type RenderJobStatus = 'queued' | 'running' | 'done' | 'failed' | 'canceled';
type RenderJob = {
    id: string;
    brand: string;
    workspaceId: string;
    /** The draft whose Make video runs (the pack master). */
    postId: string;
    /** Every draft that takes this file (pack siblings and lane reuse), master first. */
    postIds: string[];
    /** videoGroupId of the pack, or `post:<id>` for a lone video. One live job per group. */
    groupKey: string;
    kind: RenderJobKind;
    status: RenderJobStatus;
    attempts: number;
    maxAttempts: number;
    /** Not before this time (backoff). */
    runAfter: string;
    leaseToken: string | null;
    leaseUntil: string | null;
    lastError: string | null;
    /** Estimated voiceover characters (ElevenLabs credits) this render spends. */
    voiceChars: number;
    result: Record<string, unknown> | null;
    createdAt: string;
    updatedAt: string;
    finishedAt: string | null;
};
type RenderJobInput = {
    brand: string;
    workspaceId: string;
    postId: string;
    postIds?: readonly string[];
    groupKey?: string;
    kind: RenderJobKind;
    voiceChars?: number;
    maxAttempts?: number;
};
interface RenderQueueStore {
    /**
     * Add a job, or return the live one (queued or running) for the same brand, workspace and group:
     * a second fill run never renders the same pack twice. New postIds are merged onto the live job.
     */
    enqueue(job: RenderJob): Promise<{
        job: RenderJob;
        created: boolean;
    }>;
    /** Take the lease on the oldest due job (queued and due, or running with an expired lease). */
    claim(input: {
        brand?: string;
        workspaceId?: string;
        token: string;
        now: Date;
        leaseMs: number;
    }): Promise<RenderJob | null>;
    /**
     * Save the result and release the lease (token must match). PLAT-861: `refundAttempt` gives back
     * the attempt the claim counted (a render parked for Rob's voice approval never ran, so its
     * hourly re-asks must not use up its retries).
     */
    finish(id: string, token: string, patch: RenderFinishPatch): Promise<boolean>;
    list(input: {
        brand?: string;
        workspaceId?: string;
        since?: Date;
    }): Promise<RenderJob[]>;
    cancel(id: string): Promise<boolean>;
}
type RenderFinishPatch = Pick<RenderJob, 'status' | 'lastError' | 'runAfter' | 'result' | 'finishedAt' | 'postIds'> & {
    /** PLAT-861: give back the attempt this claim counted (attempts never go below 0). */
    refundAttempt?: boolean;
};
/** Groups a post renders under: its videoGroupId, else the post itself. */
declare function renderGroupKey(post: {
    id: string;
    aiMeta?: Record<string, unknown> | null;
}): string;
/** Backoff before try `attempts + 1` (attempts already made, 1-based). */
declare function renderBackoffMs(attempts: number): number;
/**
 * Voiceover characters one render spends (ElevenLabs bills 1 credit a character on the models we
 * use). The script when it is known, else the house averages: a Short about 550 (PLAT-860: 70 to
 * 110 words at a natural pace is about 450 to 650 characters), a long video about 4,200 (PLAT-811
 * ledger, Nov 2026).
 */
declare const VOICE_CHARS_SHORT: number;
declare const VOICE_CHARS_LONG = 4200;
declare function estimateVoiceChars(kind: RenderJobKind, script?: string | null): number;
declare function newRenderJob(input: RenderJobInput, now?: Date): RenderJob;
/** Is the job claimable at `now`? (queued and due, or running with its lease run out) */
declare function renderJobClaimable(job: RenderJob, now: Date): boolean;
/** In-memory store (tests, local runs). Same rules as the Postgres store. */
declare function memoryRenderQueueStore(seed?: RenderJob[]): RenderQueueStore & {
    jobs: RenderJob[];
};
type RenderOutcome = {
    ok: boolean;
    error?: string;
    /** Drafts that now carry the file (master and siblings); default job.postIds. */
    postIds?: readonly string[];
    /** The rendered file, for the record. */
    videoUrl?: string;
    /** Real voiceover characters spent, when the brand knows them. */
    voiceChars?: number;
};
type WorkRenderQueueDeps = {
    store: RenderQueueStore;
    brand?: string;
    workspaceId?: string;
    /** The brand's Make video for job.postId; puts the file on the pack siblings too. */
    render(job: RenderJob): Promise<RenderOutcome>;
    /**
     * After a render: cover stills for lane-reuse posts, then preflight with the 3 different retries
     * and approve only a pass (finishRenderedPosts). An error here never fails the render.
     */
    afterRender?(job: RenderJob, outcome: RenderOutcome): Promise<{
        scheduled?: number;
        held?: number;
        note?: string;
    } | void>;
    /** When a job fails for good: hold its drafts with the reason (the brand's store). */
    onGiveUp?(job: RenderJob, error: string): Promise<void>;
    /**
     * PLAT-860 pre-TTS gate: the voiceover script job.postId's render will speak. When given, a Short
     * whose script fails the length rule (70 to 110 words, about 30 to 45 s at a natural pace) is
     * never rendered, so no voice credits are spent on it. null / undefined = unknown (no gate).
     */
    script?(job: RenderJob): Promise<string | null | undefined>;
    /**
     * PLAT-860: rewrite or lengthen a failing Short script (and save it on the draft), one of three
     * different steps (SHORT_SCRIPT_RETRY_STEPS). Returns the new script, or null when it could not.
     * Without it a failing script is held straight away with how to pass.
     */
    lengthenScript?(job: RenderJob, gate: ShortScriptGate, step: ShortScriptRetryStep): Promise<string | null | undefined>;
    /** Stop taking new jobs once this much time has passed (default 200 s of a 300 s function). */
    budgetMs?: number;
    /** Most jobs one call takes (default 3). */
    maxJobs?: number;
    leaseMs?: number;
    now?: () => Date;
    log?(line: string): void;
};
type WorkRenderQueueResult = {
    claimed: number;
    done: number;
    retried: number;
    failed: number;
    /** PLAT-860: Shorts held at the pre-TTS gate (no render, no voice spent). */
    gated: number;
    rows: Array<{
        jobId: string;
        postId: string;
        status: RenderJobStatus;
        attempts: number;
        error?: string;
        note?: string;
    }>;
};
type PreTtsGateResult = {
    ok: boolean;
    /** The script that passed (or the last one tried). */
    script: string;
    gate: ShortScriptGate;
    /** The retry steps that ran, in order, with what each produced. */
    tries: Array<{
        step: number;
        label: string;
        words: number;
        ok: boolean;
        error?: string;
    }>;
    /** Hold reason with how to pass (when !ok). */
    error?: string;
};
/** Marks a pre-TTS hold (a hard failure: retrying the render would fail the same way). */
declare const PRE_TTS_GATE_PREFIX = "Pre-TTS gate";
/**
 * PLAT-860: check a Short's script before any TTS. A failing script gets up to three different
 * rewrites (lengthen, more scenes, fresh angle); still failing, it is held with how to pass.
 */
declare function preTtsScriptGate(job: RenderJob, deps: Pick<WorkRenderQueueDeps, 'script' | 'lengthenScript'>): Promise<PreTtsGateResult | null>;
/**
 * One worker pass: claim, render, finish. Small steps: a job is claimed only while the budget
 * allows another render, so a call never runs past its function limit with a job half saved (and
 * if it does die, the lease runs out and the next pass takes the job again).
 */
declare function workRenderQueue(deps: WorkRenderQueueDeps): Promise<WorkRenderQueueResult>;
type RenderQueueProgress = {
    queued: number;
    running: number;
    done: number;
    failed: number;
    canceled: number;
    /** Jobs waiting on a backoff (queued, not due yet). */
    waitingRetry: number;
    /** Voiceover characters the queued and running jobs will spend. */
    pendingVoiceChars: number;
    /** Voiceover characters done jobs spent. */
    spentVoiceChars: number;
    /** Rough minutes left at about 3 minutes a render, one worker. */
    etaMinutes: number;
    lastErrors: Array<{
        jobId: string;
        postId: string;
        error: string;
        attempts: number;
    }>;
    byBrand: Record<string, {
        queued: number;
        running: number;
        done: number;
        failed: number;
        pendingVoiceChars: number;
        spentVoiceChars: number;
    }>;
};
/** Staff Social's render line: what is waiting, running, done and failed, and the voice it costs. */
declare function renderQueueProgress(jobs: readonly RenderJob[], now?: Date, minutesPerRender?: number): RenderQueueProgress;
/** One line for Staff Social and the fill log. */
declare function renderQueueLine(p: RenderQueueProgress): string;
/** The ElevenLabs plan: 121,000 credits a month (PLAT-811), shared by every brand and AF customers. */
declare const ELEVENLABS_MONTHLY_CREDITS = 121000;
type VoiceForecastRow = {
    brand: string;
    /** Characters used so far this month (PLAT-811 ledger, source brand_social). */
    usedChars: number;
    /** Characters the queued renders will still spend. */
    queuedChars: number;
    /** Month-end estimate: run rate of what was used outside the queue plus the queue. */
    estimateChars: number;
    /** Share of the monthly credits. */
    share: number;
};
type VoiceForecast = {
    month: string;
    credits: number;
    rows: VoiceForecastRow[];
    totalEstimate: number;
    /** The estimate over the credits (the renders should be spread or cut). */
    over: boolean;
    line: string;
};
/**
 * Monthly ElevenLabs estimate per brand: what each brand used so far, run forward at its daily
 * rate for the rest of the month, plus what its render queue will still spend. Over the credits,
 * the line says so (the queue is the place to slow down: renders wait, posts do not go without).
 */
declare function voiceForecast(input: {
    month: string;
    /** Day of month today (1-based, New York). */
    day: number;
    used: Readonly<Record<string, number>>;
    queued?: Readonly<Record<string, number>>;
    credits?: number;
}): VoiceForecast;
type Query = (text: string, params?: unknown[]) => Promise<{
    rows: Array<Record<string, unknown>>;
    rowCount?: number | null;
}>;
/**
 * Postgres store over hskrg_social_render_jobs (the table from
 * migrations/plat-845-social-render-jobs.sql; this code never creates or alters it). Claim uses
 * FOR UPDATE SKIP LOCKED, so two workers never take the same job.
 */
declare function pgRenderQueueStore(query: Query, table?: string): RenderQueueStore;
/** Is the render job table there? (a brand keeps rendering inline until the migration has run) */
declare function renderQueueTableReady(query: Query, table?: string): Promise<boolean>;

/**
 * PLAT-833b: where an image came from, carried with the image when another post reuses it.
 *
 * image.gallery-confirmed (@hskrg/preflight galleryPickConfirmed) passes an image whose
 * ai_meta.imageSourceUrl is the https gallery still (or screenshot page) it was built from, or that
 * has galleryConfirmed: true. The PLAT-833 repair and the month fill's "feed pack image" step copied
 * only the image URL onto Facebook/LinkedIn posts, so a same-day Instagram image built from a gallery
 * still arrived with no provenance and failed as "the Fill suggestion was never confirmed". The size
 * step then padded it (no source still) instead of refitting it from the gallery file.
 *
 * Any path that puts one post's image on another post copies these fields with it.
 */
declare const IMAGE_PROVENANCE_META: readonly ["imageSource", "imageSourceUrl", "imageOriginalUrl", "imageAlt", "imageModel", "galleryUrl", "galleryConfirmed", "galleryConfirmedAt", "screenshot", "syntheticMedia", "imageMixSource"];
/** The provenance fields of an image's post meta (only the ones that are set). */
declare function imageProvenanceOf(meta: Record<string, unknown> | null | undefined): Record<string, unknown>;
/**
 * `target` meta with the image provenance of `source` (the post the image came from). Stale
 * provenance on the target (an earlier image's source, needsImage, imageError) is replaced, so the
 * checks read the image the post now carries. `imageUrl` is that image (kept as imageOriginalUrl
 * when the source has none).
 */
declare function withImageProvenance(target: Record<string, unknown> | null | undefined, source: Record<string, unknown> | null | undefined, imageUrl?: string): Record<string, unknown>;

type CrawledSiteImage = {
    url: string;
    alt: string;
    page: string;
    width?: number;
    height?: number;
};
type SiteImageCache = {
    origin: string;
    crawledAt: string;
    pages: number;
    images: Array<CrawledSiteImage & {
        crawledAt: string;
    }>;
};
/** <loc> entries of a sitemap or sitemap index (pages and nested sitemaps). */
declare function sitemapLocs(xml: string): {
    pages: string[];
    sitemaps: string[];
};
/** The real file behind a Next.js /_next/image?url=... wrapper (same origin), else the URL as is. */
declare function unwrapImageUrl(url: string): string;
/** Same-site raster photos on one page: <img> (src, data-src, the largest srcset entry), else og:image. */
declare function extractPageImages(html: string, pageUrl: string): CrawledSiteImage[];
type Fetch = typeof fetch;
/** Width and height from the first bytes of the image (a GET; the body is cancelled after 64 KB). */
declare function probeImageSize(f: Fetch, url: string): Promise<{
    width: number;
    height: number;
} | null>;
/**
 * Crawl a public site once: /sitemap.xml (and nested sitemaps), else the home page; up to
 * `maxPages` pages; every same-site raster photo with the page it was on. With `probe` each photo's
 * size is read and images under `minSide` px (short side) are dropped.
 */
declare function crawlSiteImages(input: {
    origin: string;
    fetchImpl?: Fetch;
    maxPages?: number;
    probe?: boolean;
    minSide?: number;
    now?: Date;
}): Promise<SiteImageCache>;

/**
 * PLAT-597 / PLAT-618: render version stamp for Staff Social videos (moved from AuraFlux
 * lib/services/staff_social/render_version.js so every desk shares one rule).
 *
 * Every video our desk renders gets ai_meta.videoRenderVersion. When a render fix ships, bump
 * SOCIAL_VIDEO_RENDER_VERSION (or set the SOCIAL_VIDEO_RENDER_VERSION env): every post whose video
 * was made before it fails preflight check video.render-version until it is made again.
 *
 * Version history:
 *   1  renders before PLAT-545 (no stamp).
 *   2  PLAT-545 smooth Ken Burns renders.
 * Videos with no stamp count as version 2 only when ai_meta.videoGeneratedAt is at or after
 * SOCIAL_VIDEO_RENDER_CUTOFF (default the 2026-11-29 AuraFlux vendor sync). Videos we did not
 * render (uploads, Peaks clips) are never flagged.
 */
declare const SOCIAL_VIDEO_RENDER_VERSION = 2;
declare const SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF = "2026-11-29T23:22:27.000Z";
type Env = Record<string, string | undefined>;
declare function currentSocialRenderVersion(env?: Env): number;
/** Did our desk render this video (as opposed to an upload or a Peaks clip)? */
declare function renderedByDesk(meta: Record<string, unknown> | null | undefined): boolean;
/** The render version of a post's video (1 when unknown). */
declare function socialRenderVersionOf(meta: Record<string, unknown> | null | undefined, env?: Env): number;
/** True when this post's video is one we rendered before the current render version. */
declare function socialVideoRenderOutdated(post: {
    videoUrl?: string | null;
    aiMeta?: Record<string, unknown> | null;
}, env?: Env): boolean;

type ImageRetryPick = (post: SocialPreflightPost, opts: {
    source: 'gallery' | 'new';
    exclude: readonly string[];
    attempt: number;
}) => Promise<{
    ok: true;
    url: string;
    meta: Record<string, unknown>;
} | {
    ok: false;
    error: string;
}>;
type ImageRetryDeps = {
    pick: ImageRetryPick;
    /** Image source keys the post's channel may not use at its slot (imageSourcesUsedOnChannel). */
    blockedSources?(post: SocialPreflightPost): Promise<readonly string[]>;
    /** The picked image sized to the channel canvas (stored); omit when pick already sizes. */
    size?(post: SocialPreflightPost): Promise<{
        ok: true;
        url: string;
        meta: Record<string, unknown>;
    } | {
        ok: false;
        error: string;
    }>;
};
declare function imageRetryHooks(deps: ImageRetryDeps): Pick<SocialGeneratorHooks, 'pickGalleryImage' | 'generateImage' | 'refitImage'>;

/**
 * PLAT-866: brand Shorts pass the AuraFlux customer-production video standard. The checks are the
 * shared ones in @hskrg/preflight (video-output.ts, AF thresholds copied exactly); this file reads
 * the facts a brand render stamps on the post and holds a violating draft at Approve with the
 * reason and how to pass.
 *
 * Stage 'approve' only, and only for posts not yet scheduled: stage 'publish' stays at the official
 * hard caps, so posts already scheduled are never failed by this standard.
 *
 * Facts (ai_meta, stamped by the render): videoWidth / videoHeight, videoCaptionsBurned +
 * videoCaptionPlacement { vertical, bottomShare } (+ videoNameBarShare), videoFeatureSummary,
 * videoCrops [{ srcW, srcH, slotW, slotH }], videoStreamDurations { v, a }. A fact that was not
 * stamped skips (except as AF itself decides, e.g. burned captions with no placement fail).
 *
 * Resolution rollout: Staff's brand renderer encodes Shorts at 720x1280 (video/layout.ts), so the
 * AF 1080x1920 rule would hold every new brand Short. It holds only when
 * SOCIAL_AF_RESOLUTION_GATE=hold; otherwise it reports and skips (PLAT-866 decision needed).
 */

type Check = PreflightCheck<SocialPreflightInput>;
/** Why this post is outside the AF standard's scope, or null when it applies. */
declare function afVideoStandardScope(input: SocialPreflightInput): string | null;
declare const afResolutionCheck: Check;
declare const afCaptionsSafeCheck: Check;
declare const afFeaturesCheck: Check;
declare const afCropUpscaleCheck: Check;
declare const afAvSyncCheck: Check;
declare const AF_VIDEO_PREFLIGHT_CHECKS: readonly Check[];

/**
 * Shared board alert filer for cron and staff reporters (PLAT-319, PLAT-321).
 * One open card per fingerprint: comment when it exists, create only when none does.
 * Mirrored in @hskrg/newsletter (no cross-package import). Keep the two in step.
 */
type BoardAlertInput = {
    org: string;
    workspaceId: string;
    title: string;
    description: string;
    fingerprint: string;
    labels: string[];
    logTag: string;
};
/** Lowercase and strip non-alphanumerics so `a-b-c` and `abc` collapse to one key. */
declare function normalizeAlertSlug(value: string): string;
/** Test and QA tenants never file board cards. */
declare function isTestAlertWorkspace(workspaceId: string): boolean;
/** Stable fingerprint: lowercase, and the workspace slug segment normalized when it appears. */
declare function stableAlertFingerprint(fingerprint: string, workspaceId: string): string;
declare const BOARD_ALERT_SOURCE_LABEL = "source:cron";
/**
 * PLAT-525: one alert as @hskrg/board-notify's createBoardAlertSink takes it (its BoardAlert shape,
 * declared here so this package does not import board-notify).
 */
type BoardAlertSinkInput = {
    brand: string;
    brandLabel?: string;
    id: string;
    source: string;
    severity: 'error' | 'warning' | 'info';
    title: string;
    href: string;
    desk?: string;
};
type BoardAlertSink = (alert: BoardAlertSinkInput) => unknown;
/**
 * PLAT-525: route board alerts to the brand's "Notifications: <Brand>" card. Call once at server
 * start with `createBoardAlertSink({ staffOrigin })` from @hskrg/board-notify; pass null to clear.
 * With no sink set, fileBoardAlert keeps filing one card per fingerprint (today's behaviour).
 */
declare function setBoardAlertSink(sink: BoardAlertSink | null): void;
/** The sink line for one filed alert. Exported for tests. */
declare function boardAlertSinkInput(input: BoardAlertInput, source?: string): BoardAlertSinkInput;
/** Fire-and-forget. Never throws. A failed lookup logs and skips so a bad day cannot flood the board. */
declare function fileBoardAlert(input: BoardAlertInput, fetchImpl?: typeof fetch): Promise<'created' | 'commented' | 'skipped'>;

/**
 * How long before access-token expiry a refresh is due, per network.
 * - TikTok access tokens last 2 hours: refresh 15 minutes before the window ends.
 * - Google access tokens last 1 hour: 5 minutes.
 * - LinkedIn (programmatic refresh, partner apps only): 10 minutes.
 */
declare const REFRESH_MARGIN_MS: Readonly<Record<string, number>>;
declare function refreshMarginMs(network: string): number;
/** True while the access token is still outside its refresh window. Unknown expiry is not fresh. */
declare function accessTokenFresh(network: string, expiresAt: unknown, now?: number): boolean;
/** ISO instant `seconds` from now, or null. */
declare function expiryIsoFromSeconds(seconds: unknown, now?: number): string | null;
/** Epoch ms `seconds` from now, or undefined. */
declare function expiryMsFromSeconds(seconds: unknown, now?: number): number | undefined;
/** What a provider token endpoint hands back (Google, LinkedIn, TikTok adapters). */
type ProviderTokenGrant = {
    accessToken: string;
    refreshToken?: string;
    expiresIn?: number;
    /** TikTok refresh_expires_in (seconds). */
    refreshExpiresIn?: number;
    /** LinkedIn refresh_token_expires_in (seconds). */
    refreshTokenExpiresIn?: number;
    scope?: string;
    openId?: string;
};
/** The token fields every brand stores in its encrypted credentials blob (epoch ms expiries). */
type StoredTokenFields = {
    accessToken: string;
    refreshToken?: string;
    /** Access token expiry, epoch ms. */
    expiresAt?: number;
    /** Refresh token expiry, epoch ms (TikTok 180 days, LinkedIn 365 days for partner apps). */
    refreshExpiresAt?: number;
    scope?: string;
    openId?: string;
};
/** Token fields for a brand-new connect (first grant). Keeps every field the provider sent. */
declare function tokenBlobFromGrant(grant: ProviderTokenGrant, now?: number): StoredTokenFields;
/**
 * The full blob after a refresh: every stored field is kept (provider, channel ids, kind, ...),
 * the access token and its expiry are replaced, and the refresh token is the rotated one when the
 * provider sent one (TikTok always does), else the old one. A refresh expiry the provider did not
 * resend is kept.
 */
declare function mergeRefreshedCreds<B extends Record<string, unknown>>(prev: B, grant: ProviderTokenGrant, now?: number): B & StoredTokenFields;
/** ISO of a blob's epoch-ms field, or null. */
declare function blobExpiryIso(v: unknown): string | null;
/** A cross-instance lease (one row per account in the brand's DB). */
type RefreshLease = {
    /** True when this caller now holds the lease for `ttlMs`. Must be atomic. */
    acquire: (key: string, ttlMs: number) => Promise<boolean>;
    release: (key: string) => Promise<void>;
};
/** In-memory lease (tests, and brands with a single long-running process). */
declare function memoryRefreshLease(now?: () => number): RefreshLease & {
    held: Map<string, number>;
};
type RefreshLockedResult<B> = {
    /** The credentials to use (fresh from this refresh, or the ones another caller saved). */
    blob: B | null;
    /** True when THIS call made the token request. */
    refreshed: boolean;
    /** True when another caller's refresh (or an already fresh blob) was used. */
    reused: boolean;
};
type RefreshLockedOptions<B> = {
    /** Account key (row id). */
    key: string;
    /** Re-read the stored credentials (decrypted). Null when the account is gone. */
    read: () => Promise<B | null>;
    /** True when the stored blob needs no refresh (another caller already refreshed it). */
    isFresh: (blob: B) => boolean;
    /** Call the provider and return the FULL next blob (see mergeRefreshedCreds). */
    refresh: (blob: B) => Promise<B>;
    /** Save the full next blob in one write. */
    save: (next: B, prev: B) => Promise<void>;
    lease?: RefreshLease;
    /** Lease time-to-live (default 60 s, longer than any token call). */
    leaseTtlMs?: number;
    /** How long a caller without the lease waits for the other refresh (default 20 s). */
    waitMs?: number;
    pollMs?: number;
    sleep?: (ms: number) => Promise<void>;
    now?: () => number;
};
/** Test hook: how many refreshes are running in this process. */
declare function refreshLocksInFlight(): number;
/**
 * Refresh one account's credentials under the per-account lock (see the file header). Concurrent
 * calls for the same key in this process share one refresh: the later callers get the same blob
 * with `reused: true` and make no token request.
 */
declare function refreshAccountLocked<B>(opts: RefreshLockedOptions<B>): Promise<RefreshLockedResult<B>>;
/**
 * Run `fn` over `items` with at most `concurrency` at once (default 3) and a random delay of
 * 0..jitterMs before each item, so a job does not hit one provider with every row at once.
 */
declare function runWithConcurrency<T, R>(items: readonly T[], fn: (item: T, index: number) => Promise<R>, opts?: {
    concurrency?: number;
    jitterMs?: number;
    sleep?: (ms: number) => Promise<void>;
    random?: () => number;
}): Promise<R[]>;

/** The Cloud project of the shared "AuraFlux Web" YouTube client. */
declare const HSKRG_YOUTUBE_GOOGLE_PROJECT = "aurafluxprod";
/** Every HSKRG deploy that holds YouTube grants on the shared YouTube client (one project). */
declare const HSKRG_YOUTUBE_CLIENT_DEPLOYS: readonly ["businessrocket", "pavilion", "auraflux", "hskrg"];
/** The other deploys that share the YouTube client's project with `self`. */
declare function otherYouTubeClientDeploys(self: string): string[];
type GoogleOAuthError = {
    error: string;
    errorDescription: string;
    errorSubtype: string;
};
/** Google's { error, error_description, error_subtype } from a token / revoke answer, or null. */
declare function parseGoogleOAuthError(body: unknown): GoogleOAuthError | null;
/**
 * One line for last_error: "invalid_grant: Token has been expired or revoked. (subtype invalid_rapt)".
 * Redacted with `secrets` and the shape rules, so no token can end up stored or alerted.
 */
declare function googleOAuthErrorText(e: GoogleOAuthError, secrets?: readonly (string | null | undefined)[]): string;
/** One stored Google grant (a YouTube, GBP or SEO connection). No token here. */
type GoogleGrantRef = {
    id: string;
    /** Brand / deploy (businessrocket, pavilion, auraflux, hskrg). */
    brand?: string;
    /** youtube, google_business, seo, member_youtube, ... */
    surface?: string;
    workspaceId?: string;
    /** The Google account (email) that consented. Unknown when the connect did not record it. */
    googleAccount?: string | null;
    /** Cloud project of the OAuth client the grant was minted with. Unknown = assume shared. */
    project?: string | null;
};
type GoogleRevokeReason = 'no_other_grant' | 'shared_account' | 'unknown_account' | 'unseen_deploys';
type GoogleRevokePlan = {
    revoke: boolean;
    reason: GoogleRevokeReason;
    /** The connections that share (or may share) the grant. */
    sharedWith: GoogleGrantRef[];
    /** Plain text for the log line and the Staff message. */
    message: string;
};
/**
 * Decide whether Disconnect may call Google revoke for `target` (pure).
 * - Another connection on the same project with the same Google account: skip (shared_account).
 * - The target's account is unknown and any other connection is on the same project: skip.
 * - Other deploys share the project and their rows were not checked (`unseenDeploys`): skip.
 * - Otherwise revoke (no_other_grant).
 */
declare function planGoogleRevoke(input: {
    target: GoogleGrantRef;
    others: readonly GoogleGrantRef[];
    /** Deploys on the same project whose connections this deploy cannot read. */
    unseenDeploys?: readonly string[];
}): GoogleRevokePlan;
type ScopedRevokeResult = {
    plan: GoogleRevokePlan;
    /** True when Google confirmed the revoke (or the token was already invalid). */
    revoked: boolean;
    /** True when the plan skipped the revoke call. */
    skipped: boolean;
    /** HTTP status of the revoke call (0 when skipped). */
    status: number;
    /** Google's error (no tokens) when the revoke call failed, for last_error. */
    lastError: string | null;
};
/**
 * Plan, then (only when allowed) call Google revoke for the target's token. Never throws for a
 * Google answer; never logs or returns a token.
 */
declare function revokeGoogleGrantScoped(input: {
    target: GoogleGrantRef;
    /** Refresh token (preferred) or access token of the target. */
    token: string | null | undefined;
    others: readonly GoogleGrantRef[];
    unseenDeploys?: readonly string[];
    fetch?: typeof fetch;
}): Promise<ScopedRevokeResult>;

/**
 * Soft voice caps (PLAT-861, Rob 12/3: "we should make this soft caps rob's approval just in case
 * especially now that we are doing this right with scheduling and awareness").
 *
 * The brand social voice cap (SOCIAL_TTS_MONTHLY_CHAR_CAP characters and the
 * SOCIAL_ELEVENLABS_MONTHLY_USD_CAP dollars, per brand workspace per New York month) is SOFT:
 * - under the cap: unchanged;
 * - at 80% of the cap: a heads-up (board comment, desk header);
 * - a render that would go over the cap is NOT refused and NOT pushed to next month: it waits for
 *   Rob's approval (`awaiting_approval`, no voice spent) and an overage request is recorded;
 * - Rob approves an extra allowance for that brand and month (recorded with who and when), and the
 *   waiting renders go on;
 * - an absolute SAFETY CEILING of 2x the cap (characters and dollars) still hard-stops, so a
 *   runaway loop can never spend more than twice the plan, whatever was approved.
 * Pure: the platform TTS ledger (usage.ts) and the brands' render queues use it.
 */

/** Heads-up share of the cap. */
declare const VOICE_CAP_WARN_SHARE = 0.8;
/** The hard safety ceiling, as a multiple of the base cap. */
declare const VOICE_CAP_CEILING_MULTIPLE = 2;
/** Extra characters one approval grants when Rob does not say how many. */
declare const VOICE_CAP_DEFAULT_GRANT = 6000;
/** ElevenLabs price used for the dollar cap. */
declare const VOICE_USD_PER_CHAR = 0.0003;
type VoiceCapGrant = {
    chars: number;
    by: string;
    at: string;
    note?: string;
};
type VoiceOverageRequest = {
    brand: string;
    workspace: string;
    month: string;
    /** Characters spent this month when the render asked. */
    used: number;
    /** Characters this render needs. */
    need: number;
    /** used + need. */
    projected: number;
    /** The cap in force when it asked (base + grants). */
    cap: number;
    at: string;
    /** How many renders asked while waiting (the latest numbers are kept). */
    asks: number;
};
type VoiceCapState = 'ok' | 'warn' | 'awaiting_approval' | 'ceiling';
type VoiceCapDecision = {
    state: VoiceCapState;
    /** Base cap plus approved grants, never above the ceiling. */
    cap: number;
    baseCap: number;
    ceiling: number;
    used: number;
    need: number;
    projected: number;
    usdCap: number;
    usdCeiling: number;
    usedUsd: number;
    projectedUsd: number;
    /** This render takes usage across 80% of the cap (post the heads-up once). */
    crossesWarn: boolean;
};
declare function voiceUsd(chars: number): number;
declare function grantedChars(grants: readonly VoiceCapGrant[] | null | undefined): number;
/** The cap in force: base plus grants, clamped to the ceiling. */
declare function effectiveVoiceCap(baseCap: number, grants?: readonly VoiceCapGrant[] | null): {
    cap: number;
    ceiling: number;
};
/**
 * What a render of `need` characters may do. Characters and dollars both count: the dollar cap
 * scales with the grants the same way (an approval of N characters adds N x the per-char price).
 */
declare function voiceCapDecision(input: {
    used: number;
    usedUsd?: number;
    need: number;
    baseCap: number;
    usdCap: number;
    grants?: readonly VoiceCapGrant[] | null;
}): VoiceCapDecision;
/** Record (or refresh) the overage request: one per brand workspace and month, latest numbers kept. */
declare function recordOverageRequest(prior: VoiceOverageRequest | null | undefined, input: {
    brand: string;
    workspace: string;
    month: string;
    decision: VoiceCapDecision;
    at?: string;
}): VoiceOverageRequest;
/**
 * Rob's approval: a grant of `chars` (default VOICE_CAP_DEFAULT_GRANT, and at least what the
 * waiting request needs), clamped so base + grants never pass the ceiling. Returns the grant, or
 * null when the ceiling leaves no room.
 */
declare function approvalGrant(input: {
    baseCap: number;
    grants?: readonly VoiceCapGrant[] | null;
    request?: VoiceOverageRequest | null;
    chars?: number;
    by: string;
    at?: string;
    note?: string;
}): VoiceCapGrant | null;
/** The TTS error a waiting render carries (the render queue parks on it). */
declare const VOICE_AWAITING_APPROVAL: RegExp;
/** The TTS error past the safety ceiling (a hard stop: never parked, never retried). */
declare const VOICE_SAFETY_CEILING: RegExp;
declare function voiceAwaitingMessage(d: Pick<VoiceCapDecision, 'used' | 'need' | 'projected' | 'cap'>, brand: string, month: string): string;
declare function voiceCeilingMessage(d: Pick<VoiceCapDecision, 'projected' | 'ceiling'>, brand: string, month: string): string;
/** One line for the desk and calendar header. */
declare function voiceCapLine(s: {
    used: number;
    cap: number;
    baseCap: number;
    ceiling: number;
    pending?: VoiceOverageRequest | null;
    month: string;
}): string;
/** How long a parked render waits before it asks again (an approval lets it through on the next ask). */
declare const VOICE_PARK_RECHECK_MS: number;
/** A render job that is waiting for Rob's approval (queued, parked, result.awaitingApproval). */
declare function renderJobAwaitingApproval(job: Pick<RenderJob, 'status' | 'result'>): boolean;
/**
 * The render queue store for soft voice caps: a render the TTS answered "awaiting Rob's approval"
 * is written back as queued (`awaiting_approval`: result.awaitingApproval, no voice spent) and asks
 * again after VOICE_PARK_RECHECK_MS, instead of failing or waiting for next month. Each park gives
 * back the attempt its claim counted (refundAttempt), so waiting never uses up retries. `parked` collects
 * the job ids so the worker's onGiveUp skips them (their drafts are not held). The safety ceiling
 * is not parked: it fails for good.
 */
declare function parkAwaitingApprovalStore(store: RenderQueueStore, opts?: {
    now?: () => Date;
    recheckMs?: number;
    log?: (line: string) => void;
}): RenderQueueStore & {
    parked: Set<string>;
};

export { AF_TIKTOK_SKIP_IDS, AF_VIDEO_PREFLIGHT_CHECKS, AUTO_FILL_ACTOR, AUTO_FILL_DEFAULT_ON, AUTO_FILL_MIN_HOURS_BETWEEN, AUTO_FILL_NEXT_MONTH_LEAD_DAYS, type AccountHealthPatch, type AccountHealthState, type AutoFillAction, type AutoFillHeldAlert, type AutoFillInput, type AutoFillRow, BOARD_ALERT_SOURCE_LABEL, BUFFER_CONNECTIONS_SCHEMA_SQL, BUFFER_CONNECTION_ADD_KEY_SOURCE_SQL, BUFFER_CONNECTION_ADD_LAST_OK_SQL, BUFFER_CONNECTION_MAP_ONLY_UPSERT_SQL, BUFFER_CONNECTION_PUBLIC_SQL, BUFFER_CONNECTION_SECRET_SQL, BUFFER_CONNECTION_UPSERT_SQL, BUFFER_ENV_KEYS, BUFFER_RECONCILE_CHECK, BUFFER_RECONCILE_SENT_LOOKBACK_DAYS, BUFFER_RECONCILE_STALE_HOURS, type BoardAlertInput, type BoardAlertSink, type BoardAlertSinkInput, type BrandSocialProduct, BufferChannelKind, type BufferChannelMapping, type BufferConnectionPublic, BufferCutoverFlags, type BufferDeskRow, type BufferDiscoveredChannel, BufferFetch, type BufferHandoffPost, type BufferHandoffResult, type BufferKeySource, BufferListedPost, type BufferMatchResult, BufferOwner, type BufferPollUpdate, BufferQueuePost, type BufferReconcileAction, type BufferReconcileApply, type BufferReconcileFinding, type BufferReconcileReport, type BufferReconcileRow, type BufferSecretVault, BufferSentLinkState, type CrawledSiteImage, type DeskCheck, type DeskCheckRecord, type DeskChecklistRow, DeskLogInput, ELEVENLABS_MONTHLY_CREDITS, type ErrorClassifier, GBP_API_ACCESS_MESSAGE, GBP_LOCAL_POST_VIDEO, GOOGLE_BUSINESS_SCOPES, GOOGLE_IDENTITY_SCOPES, GOOGLE_INVALID_GRANT_HINT, GROK_APPROVER, GROK_BRANDS, GROK_WEEKLY_CAP, type GoogleApp, type GoogleBusinessBroadcastResult, type GoogleBusinessLocation, type GoogleBusinessMediaItem, GoogleConsentRequiredError, type GoogleGrantRef, type GoogleOAuthError, type GoogleRevokePlan, type GoogleRevokeReason, type GoogleTokens, type GrokBrand, type GrokCandidate, type GrokPublishPlan, type GrokQueuedPost, type GrokReview, HSKRG_YOUTUBE_CLIENT_DEPLOYS, HSKRG_YOUTUBE_GOOGLE_PROJECT, IMAGE_OVERLAY_MESSAGE, IMAGE_OVERLAY_WARNING, IMAGE_PROVENANCE_META, IMAGE_SAME_CHANNEL_DAYS, IMAGE_VISION_MODEL, type ImageEvidence, type ImageOverlayStamp, type ImageRetryDeps, type ImageRetryPick, type ImageVisionPost, type ImageVisionProbeDeps, LINKEDIN_API_VERSION, LINKEDIN_HSKRGCO_SCOPES, LINKEDIN_HSKRGCO_SCOPE_PARAM, LINKEDIN_ORG_SCOPES, LINKEDIN_PERSONAL_SCOPES, LINKEDIN_SCOPES, LINKEDIN_SCOPE_DRIFT_CODE, LINKEDIN_VIDEO_POLL, type LinkedInApp, type LinkedInIntrospection, type LinkedInOrganization, type LinkedInTokens, META_AUTH_ERROR_CODES, META_AUTH_SUBCODES, META_GRAPH_VERSION, META_INSTAGRAM_DM_SCOPES, META_INSTAGRAM_WEBHOOK_FIELDS, META_MESSENGER_SCOPES, META_MESSENGER_WEBHOOK_FIELDS, META_PUBLISH_SCOPES, type MetaApp, type MetaPageAliasCheck, type MetaPageChoice, NON_REFRESHABLE_EXPIRING_MS, OAUTH_STATE_TTL_MS, OVERLAY_TEXT_MAX, PRE_TTS_GATE_PREFIX, PUBLISH_PLATFORM_ID_CHECK, type PastDueCatchUpDecision, type PastDueCatchUpPost, type PausedOverdueRow, type PausedOverdueSummary, type PreTtsGateResult, PreflightCheck, type ProbeCommon, type ProviderTokenGrant, type PublishTransitionGuard, RECONNECT_REMINDER_OFFSETS, REFRESH_MARGIN_MS, RENDER_BACKOFF_MS, RENDER_JOB_TABLE, RENDER_LEASE_MS, RENDER_MAX_ATTEMPTS, type ReconnectBasis, type ReconnectDeadline, type ReconnectReminderSend, type RefreshLease, type RefreshLockedOptions, type RefreshLockedResult, type RenderFinishPatch, type RenderJob, type RenderJobInput, type RenderJobKind, type RenderJobStatus, type RenderOutcome, type RenderQueueProgress, type RenderQueueStore, ResolvedSocialContext, type RowClass, SOCIAL_APP_REGISTRY, SOCIAL_LOG_BODY_MAX, SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF, SOCIAL_VIDEO_RENDER_VERSION, SWEEP_DUE_SOON_DAYS, type ScopedRevokeResult, ShortScriptGate, ShortScriptRetryStep, type SiteImageCache, SocialAdapter, SocialAlertRecord, SocialAlertSend, SocialAlertStore, SocialAllowlist, type SocialAppEnvMap, type SocialAppKey, type SocialAppScope, SocialChannel, SocialContext, SocialCredentials, SocialCurrentUi, SocialErrorCode, SocialFormat, SocialGeneratorHooks, SocialImageVision, type SocialLogEntry, type SocialLogEvent, type SocialLogLine, type SocialLogOutcome, type SocialLogSink, SocialPost, SocialPreflightInput, SocialPreflightPost, type SocialProbeInput, SocialProvider, SocialPublishError, type SocialStaffAlert, SocialStaffNotification, type StoredTokenFields, type SweepApproval, type SweepDueRow, type SweepGate, type SweepPost, TIKTOK_CHUNK_BYTES, TIKTOK_SCOPES, type TikTokApp, type TikTokTokens, type TokenHealth, type TokenHealthAccountRow, type TokenHealthCheckResult, type TokenHealthCronDeps, type TokenHealthCronSummary, type TokenHealthRefreshResult, type TokenHealthUpdate, type TokenProbeOutcome, type TokenProbeResult, VOICE_AWAITING_APPROVAL, VOICE_CAP_CEILING_MULTIPLE, VOICE_CAP_DEFAULT_GRANT, VOICE_CAP_WARN_SHARE, VOICE_CHARS_LONG, VOICE_CHARS_SHORT, VOICE_PARK_RECHECK_MS, VOICE_SAFETY_CEILING, VOICE_USD_PER_CHAR, type VideoStatNetwork, type VideoStatRequest, type VideoStatRow, type VoiceCapDecision, type VoiceCapGrant, type VoiceCapState, type VoiceForecast, type VoiceForecastRow, type VoiceOverageRequest, type WorkRenderQueueDeps, type WorkRenderQueueResult, YOUTUBE_ANALYTICS_SCOPE, YOUTUBE_LONG_CAP, YOUTUBE_SCOPES, YOUTUBE_SHORT_CAP, type YouTubeChannel, type YoutubeChapter, type YoutubeEditLogEntry, type YoutubeFieldProblem, type YoutubePauseNotice, type YoutubeStaffFields, type YoutubeStaffWrite, YoutubeTitleContext, accessTokenFresh, accountNeedsReconnect, afAvSyncCheck, afCaptionsSafeCheck, afCropUpscaleCheck, afFeaturesCheck, afResolutionCheck, afVideoStandardScope, alertPausedOverduePosts, applyBufferEnvKeyFallback, applyProbeResult, applyYoutubeStaffEdit, approvalGrant, assertSweepMayCommit, authFailureAccountPlatforms, authFailureMarksAccount, autoFillAction, autoFillEnabled, autoFillHeldAlert, autoFillThrough, backfillAppKeySql, bearer, blobExpiryIso, boardAlertSinkInput, broadcastGoogleBusinessPost, bufferChannelName, bufferConnectionForViewer, bufferDeskRow, bufferDueAtForSend, bufferKeyMissingMessage, bufferReconcileAlert, bufferReconcileReportLines, bufferReconcileRowClass, bufferReconcileRowFromMeta, bufferWarnings, cadenceWeeklyCap, checkMetaPageToken, checkRowPageAlias, clearReconnectReminders, codeForStatus, coerceNetworksForWorkspace, composeYoutubeDescription, crawlSiteImages, currentSocialRenderVersion, daysLeft, dedupeGbpIdenticalText, defaultAppKeyForChannel, defaultAppScopeForWorkspace, defaultOutboundAuto, deskCheckRecord, deskChecklistRows, differenceHash, draftNetworksForWorkspace, effectiveVoiceCap, ensureBufferConnectionsTable, errorText, estimateVoiceChars, exchangeGoogleCode, exchangeLinkedInCode, exchangeMetaCode, exchangeTikTokCode, expectProvider, expiringWindowMs, expiryIsoFromSeconds, expiryMsFromSeconds, extractPageImages, facebookAdapter, fetchGoogleUserEmail, fetchMediaBytes, fileBoardAlert, fleetReportLines, formatDateEt, geminiImageVisionProbe, googleBusinessAdapter, googleBusinessLocalPostBody, googleConsentNeeded, googleOAuthErrorText, googleOAuthUrl, googlePrompt, googleTokenClassify, grantedChars, grokBrandForWorkspace, grokByHand, grokDayKey, grokIsoWeek, guardPublishedTransition, handoffApprovedBufferPost, hasYouTubeAnalyticsScope, healthFromExpiresAt, imageCaptionApproveProblem, imageEvidenceOf, imageOverlayFromMeta, imageProvenanceOf, imageRetryHooks, imageVisionPrompt, imageVisionReviewFlag, instagramAdapter, introspectLinkedInToken, isCfjcWorkspace, isFcwWorkspace, isGbpApiAccessDenied, isGonePostError, isGoogleConsentRequired, isHiddenAnalyticsPost, isMetaAuthErrorCode, isPublishAuthFailure, isSocialLogFailure, isTestAlertWorkspace, isTextImagePost, linkedinAdapter, linkedinBrandPageOptions, linkedinCommentaryWithLink, linkedinErrorClassifier, linkedinImageCheckOwner, linkedinMember, linkedinMissingPostingScopes, linkedinOAuthUrl, linkedinPostShape, linkedinScopeDrift, linkedinScopeLogText, linkedinVideoScopeMissing, listGoogleBusinessLocations, listLinkedInOrganizations, listMetaPages, listYouTubeChannels, loadBufferConnectionPublic, loadBufferConnectionPublicWithEnv, loadBufferSecretEnc, loadBufferSurfaceStates, logSocialEvent, markBufferLastOk, matchDiscoveredChannels, memoryRefreshLease, memoryRenderQueueStore, mergeRefreshedCreds, metaErrorCodeOf, metaOAuthUrl, metaPagesFromToken, newRenderJob, nextOpenDailySlots, normalizeAlertFingerprint, normalizeAlertSlug, normalizeSocialError, otherYouTubeClientDeploys, outboundAutoMayEnable, parkAwaitingApprovalStore, parseBufferConnectionPublic, parseGoogleOAuthError, parseImageVisionAnswer, parseReconnectReminderKey, parseYoutubeDescription, pauseYoutubeStaff, pausedOverdueLines, peekBufferEnvKey, pgRenderQueueStore, planBufferConnectionSave, planBufferReconcile, planBufferSwitchDryRun, planGoogleRevoke, planGrokPublish, planPastDueCatchUp, planSeoApply, pollBufferPost, pollBufferPostWithLink, postOverlayText, preTtsScriptGate, preservedBufferCutover, probeGoogleToken, probeHealth, probeImageSize, probeLinkedInImageUpload, probeLinkedInToken, probeLinkedInTokenWithIntrospection, probeMetaToken, probeOutcomeForStatus, probeSocialToken, probeTikTokToken, publicViewHasSecret, pullBufferLogin, readBufferEnvKey, readPerVideoStats, readYoutubeStaffState, reconnectByFromRecords, reconnectByLine, reconnectDeadline, reconnectReminderDeskEvent, reconnectReminderDue, reconnectReminderKey, reconnectReminderNotifications, reconnectReminderText, recordOverageRequest, redactProviderBody, redactSecrets, refreshAccountLocked, refreshFailureProbe, refreshGoogleAccessToken, refreshLinkedInAccessToken, refreshLocksInFlight, refreshMarginMs, refreshTikTokAccessToken, regenerateYoutubeField, reminderNetwork, renderBackoffMs, renderGroupKey, renderJobAwaitingApproval, renderJobClaimable, renderQueueLine, renderQueueProgress, renderQueueTableReady, renderSweepDueSoon, renderedByDesk, reportSocialStaffAlert, requestJson, resolveAppCredentials, resolveBufferApiKey, resolveSocialContext, reuseGoogleRefreshToken, revertYoutubeStaff, reviewGrokApproval, reviewOutboundStep, revokeGoogleGrantScoped, revokeGoogleToken, runBufferReconcile, runTokenHealthCron, runWithConcurrency, safeReturnPath, safeSocialAlertText, saveBufferConnectionVault, setBoardAlertSink, setBufferCutoverFlags, signState, sitemapLocs, socialLogLine, socialRenderVersionOf, socialVideoRenderOutdated, stableAlertFingerprint, stampToSeconds, storeBufferMapFromEnv, sweepApprovalToken, sweepCommitGate, sweepDueSoon, syncReconnectReminder, tiktokAdapter, tiktokChunkPlan, tiktokCreatorInfo, tiktokOAuthUrl, toCatchUpQueuePost, tokenBlobFromGrant, tokenHealthAlterSql, tokenHealthBadge, unwrapImageUrl, uploadGoogleBusinessLocationVideo, uploadLinkedInVideo, verifyMetaPageAlias, verifyState, voiceAwaitingMessage, voiceCapDecision, voiceCapLine, voiceCeilingMessage, voiceForecast, voiceUsd, withImageProvenance, workRenderQueue, workspaceSocialChannels, youtubeAdapter, youtubeAnalyticsScopeRequested, youtubeConnectScopes, youtubeContextFromMeta, youtubePauseNotice, youtubeStaffProblems, youtubeVoiceoverFromMeta };
