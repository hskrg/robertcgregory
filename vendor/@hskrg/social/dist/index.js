import {
  AF_TIKTOK_SKIP_IDS,
  AVERAGE_HASH_MAX_DISTANCE,
  BUFFER_ACCOUNTS,
  BUFFER_FREE_15_MIN_REQUESTS,
  BUFFER_FREE_CHANNEL_CAP,
  BUFFER_FREE_DAILY_REQUESTS,
  BUFFER_FREE_LIFETIME_PER_NETWORK,
  BUFFER_FREE_QUEUE_CAP,
  BUFFER_FREE_USER_CAP,
  BUFFER_MAX_SEND_ATTEMPTS,
  BUFFER_OWNER_WORKSPACE,
  BUFFER_POLL_INTERVAL_MS,
  BUFFER_POLL_STATUSES,
  BUFFER_RETRY_BASE_MS,
  CAPTION_MATCH_MIN,
  DESK_LOG_ACTIONS,
  DESK_LOG_DESKS,
  DESK_LOG_OUTCOMES,
  DESK_LOG_PROBLEM_OUTCOMES,
  DESK_STEPS,
  IMAGE_VISION_MODEL,
  LIVE_LINK_GRACE_MINUTES,
  META_GRAPH_VERSION,
  META_INSTAGRAM_DM_SCOPES,
  META_INSTAGRAM_WEBHOOK_FIELDS,
  META_MESSENGER_SCOPES,
  META_MESSENGER_WEBHOOK_FIELDS,
  META_PUBLISH_SCOPES,
  PUBLISH_LOG_MAX,
  PUBLISH_REASON_MIN,
  SOCIAL_AUTO_FIX_MAX,
  SOCIAL_BANNED_BRANDING,
  SOCIAL_PAST_DUE_CATCH_UP_CHANNELS,
  SOCIAL_PAST_DUE_CHANNELS,
  SOCIAL_PAST_DUE_GRACE_MINUTES,
  SOCIAL_PAST_DUE_GRACE_MS,
  SOCIAL_PAST_DUE_HORIZON_DAYS,
  SOCIAL_PAST_DUE_REASON,
  SOCIAL_UNVERIFIED_CODE,
  VERIFY_BACKFILL_DAYS,
  VERIFY_DEFAULT_WINDOW_HOURS,
  VERIFY_GRACE_MINUTES,
  VERIFY_ON_OPEN_MIN_INTERVAL_MS,
  VERIFY_ON_OPEN_WAIT_MS,
  VERIFY_ROLLBACK_CAP,
  allowedDemoScreenshots,
  appClientKeyName,
  applyBufferCreateResult,
  applyBufferPollNodes,
  applyBufferPollStatus,
  applyRollback,
  assertBufferAccountsFitFree,
  assessPublishedPost,
  averageHash,
  averageHashDistance,
  bannedBrandingHits,
  bannedNamesFor,
  brandPublishNowCheck,
  bufferAccount,
  bufferConnectionSteps,
  bufferCutoverKey,
  bufferCutoverOn,
  bufferDueAtForSend,
  bufferFleetCounts,
  bufferFleetReportLines,
  bufferHandoffLabel,
  bufferMediaProblem,
  bufferOwnerForWorkspace,
  bufferOwnsChannel,
  bufferPilotPreview,
  bufferPollRequestsPerDay,
  bufferQueueRoom,
  bufferRetryDelayMs,
  bufferRollback,
  bufferSentLinkState,
  bufferSlot,
  bufferWorkspaceChannel,
  buildBufferCreateInput,
  buildConnectionDirectory,
  buildDeskEvent,
  canManageBufferConnection,
  captionOverlap,
  claimBufferSend,
  classifyBufferRemote,
  connectionDirectoryRow,
  connectionExpiry,
  connectionInvalidated,
  connectionInvalidationEvents,
  dedupeGbpIdenticalText,
  demoScreenshotRuleLines,
  deskCheckRecord,
  deskChecklistRows,
  deskDailyCounts,
  deskEventLabel,
  deskLogSchemaSql,
  deskStep,
  duplicateHashtags,
  exchangeMetaCode,
  facebookAdapter,
  filterDeskEvents,
  galleryCaptureHealth,
  gateBeforeSocialSend,
  geminiImageVisionProbe,
  imageCaptionApproveProblem,
  imageEvidenceOf,
  imageVisionPrompt,
  imageVisionReviewFlag,
  instagramAdapter,
  isBufferChannelKind,
  isBufferOwner,
  isFalsePublished,
  isOverduePost,
  lateBy,
  listMetaPages,
  liveLinkOverdue,
  loggedSchedulerStore,
  lookupBufferPost,
  lookupFacebookPost,
  lookupInstagramMedia,
  lookupYouTubeVideo,
  mediaProblems,
  metaOAuthUrl,
  metaPagesFromToken,
  nextOpenDailySlots,
  normalizeBufferWorkspace,
  normalizeCaption,
  observePublishedPost,
  openDeskDiscrepancies,
  parseConnectionDirectoryRows,
  parseImageVisionAnswer,
  peopleRuleLine,
  planBufferSwitchDryRun,
  planFalsePublishedRollback,
  planLiveLinkBackfill,
  planPastDueCatchUp,
  planPastDueReslots,
  platformPostProof,
  platformPostUrl,
  postBoardActivityCard,
  readPublishLog,
  redactDeskMeta,
  redactDeskSecrets,
  republishDuplicateGuard,
  republishEligibility,
  resetVerifyOnDeskOpen,
  runPublishVerifier,
  safeConnectionIdentity,
  selectBufferSends,
  socialAutoFixCount,
  socialPastDueChannel,
  socialPastDueLogEntry,
  socialPastDueSlot,
  socialPostPastDue,
  socialRowPublishVerdict,
  socialVideoQuietHours,
  squashName,
  storedLiveLink,
  toCatchUpQueuePost,
  verifyOnDeskOpen,
  verifyTarget,
  visibleBufferChannels,
  withPlatformPostUrl,
  withPublishLog,
  withoutBufferOwnedConnections,
  withoutBufferOwnedRows
} from "./chunk-BKAZCHYY.js";
import {
  AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID,
  AURAFLUX_FACEBOOK_PAGE_ID,
  AURAFLUX_LINKEDIN_ORG_URN,
  BUSINESS_ROCKET_FACEBOOK_PAGE_ID,
  BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT,
  FCW_FACEBOOK_PAGE_ID,
  META_AUTH_ERROR_CODES,
  META_AUTH_SUBCODES,
  META_PAGE_ID_ALIASES,
  NON_REFRESHABLE_EXPIRING_MS,
  PAVILION_FACEBOOK_CLASSIC_PAGE_ID,
  PAVILION_FACEBOOK_PAGE_ID,
  PAVILION_LINKEDIN_ORG_URN,
  PERSONAL_LINKEDIN_WORKSPACES,
  ROB_REFERRALS_FACEBOOK_PAGE_ID,
  ROB_REFERRALS_YOUTUBE_CHANNEL_ID,
  SOCIAL_APP_REGISTRY,
  SocialPublishError,
  accountNeedsReconnect,
  allowlistAlertBrand,
  authFailureAccountPlatforms,
  authFailureMarksAccount,
  backfillAppKeySql,
  bearer,
  checkSocialAllowlist,
  codeForStatus,
  createTimedCache,
  defaultAppKeyForChannel,
  defaultAppScopeForWorkspace,
  defaultSocialAllowlist,
  errorText,
  expectProvider,
  expiringWindowMs,
  failingSinceText,
  fetchMediaBytes,
  findNotificationForMute,
  fleetSetupNotifications,
  formatEt,
  formatSocialConnectionsSection,
  healthFromExpiresAt,
  isMetaAuthErrorCode,
  isPinnedSocialRef,
  isPublishAuthFailure,
  lastErrorLine,
  lastOkLine,
  memorySocialAlertStore,
  metaErrorCodeOf,
  normalizeSocialError,
  parseSocialConnections,
  publishFailureInfo,
  raiseSocialAlert,
  reconnectDueNotification,
  requestJson,
  resolveAppCredentials,
  resolveSocialAlert,
  resolveSocialContext,
  runSocialAllowlistCheck,
  socialAccountChannels,
  socialAccountHealthMigrationSql,
  socialAccountNetwork,
  socialAccountRef,
  socialAccountUsability,
  socialAccountUsable,
  socialAlertKey,
  socialConnectionFailing,
  socialConnectionNotifications,
  socialConnectionsBannerText,
  socialConnectionsDigest,
  socialErrorSuperseded,
  socialNetworkLabel,
  sqlSocialAlertStore,
  tokenHealthAlterSql,
  tokenHealthBadge,
  usableSocialChannels
} from "./chunk-7CYA2744.js";
import {
  IMAGE_FACTS_STAMP_KEY,
  imageFactsStampMeta,
  imageFactsStampProblem,
  measuredOnStoredBytes,
  stampedImageFacts
} from "./chunk-RN6R7RKA.js";
import {
  SOCIAL_NETWORK_VERSION_KEYS,
  clearSocialNetworkVersions,
  socialNetworkVersionMeta,
  stampSocialNetworkVersion,
  withSocialNetworkVersion
} from "./chunk-O4BYRAGT.js";
import {
  SOCIAL_PUBLISH_HISTORY_MAX,
  SOCIAL_PUBLISH_REQUIRED_RESULTS,
  appendPublishHistory,
  clearPublishApproval,
  fetchMediaContent,
  normalizeGateMediaUrl,
  noteSocialVersionChange,
  publishBlockText,
  publishPassCovers,
  readPublishApproval,
  readPublishHistory,
  readPublishResults,
  recordPublishApproval,
  recordPublishResult,
  socialPublishGate,
  socialPublishGateVerified,
  socialRequiredChecksProblem,
  socialSendHash,
  socialVersionContentBound,
  socialVersionHash,
  withMediaContentHashes
} from "./chunk-YB2RZV4I.js";
import {
  CHANNEL_SPEC_SHORT_PACE,
  CHANNEL_SPEC_VOICE_ID,
  DAY_REPEAT_TOPIC_CHECK,
  DEFAULT_IMAGE_MIX_MAX_SHARE,
  DEFAULT_IMAGE_MIX_WEIGHTS,
  GBP_PROFILE_VIDEO_MAX_ATTEMPTS,
  GENERIC_POOL_WORDS,
  HARD_REMAKE_GUARD,
  IMAGE_MIX_SOURCES,
  IMAGE_PROVENANCE_META,
  LANE_REUSE_RULES,
  MONTH_FILL_SPEC_FIELDS,
  PREFLIGHT_SPEC_FIELDS,
  RECYCLE_MAX_SHARE,
  RECYCLE_MIN_DAYS,
  RECYCLE_WINDOW_DAYS,
  RELEVANCE_FLOOR_SOURCES,
  UNSPLASH_NOT_CONFIGURED,
  assetOriginCounts,
  assetOriginLine,
  assetOriginOf,
  attachLaneReuseCovers,
  avoidIdeasDirection,
  buildIdeaPool,
  buildImagePool,
  cadenceLaneMakerProblems,
  channelCanvas,
  channelImageSourceMix,
  channelSpecHasField,
  channelSpecPrompt,
  checkAgainstChannelSpec,
  cleanIdeaText,
  compactDirectionLines,
  dayIdeasOnOtherChannels,
  dayTopicRepeatAcrossChannels,
  emptyMixCounts,
  finishRenderedPosts,
  forbiddenMixSourcesForSpec,
  freshIdeaPool,
  gbpProfileVideosDue,
  ideaCapacityLines,
  ideaCapacityPreflightEvent,
  ideaKey,
  ideaPoolCapacity,
  imageCapacityLines,
  imageCapacityPreflightEvent,
  imageMixCandidates,
  imageMixRuleFor,
  imageMixSourceOf,
  imagePoolCapacity,
  imageProvenanceOf,
  imageSourceKey,
  imageSourceKeysOf,
  imageSourceMixLines,
  imageSourceMixRows,
  imageSourceOrder,
  imageSourcesUsedOnChannel,
  isGenericImageQuery,
  isVideoPost,
  laneDayKey,
  laneFormat,
  laneReuseDraft,
  laneSlotsInWindow,
  laneWeekKey,
  mapUnsplashResults,
  mixCountsLine,
  mixSourceOfPool,
  monthIdeasToAvoid,
  monthPlanRows,
  monthRepeatOnPlatform,
  monthWordAllowance,
  monthWordBudget,
  pickTopicAvoiding,
  pickedUnsplashPhoto,
  planAssetOriginCounts,
  planIdeasForSlots,
  planImagesForSlots,
  planRecycle,
  planShortLaneReuse,
  poolAspectFit,
  poolContentWords,
  poolImageFromGallery,
  poolImageFromSite,
  poolImageMeta,
  poolImagesFromUnsplash,
  poolRelevance,
  poolRelevanceProblem,
  poolStem,
  poolWords,
  postEngagement,
  postImageMixSource,
  preflightHoldReason,
  rankImagePool,
  rankStillsForChannel,
  readImageCredit,
  recycleEligibility,
  recycledPoolImages,
  renderMonthFill,
  renderMonthFillPreflightPlan,
  renderMonthWordBudget,
  resolveChannelSpec,
  runGbpProfileVideos,
  runMonthFill,
  shapeCopyToSpec,
  socialAssetKey,
  socialContentHash,
  socialIdeaKey,
  socialIdeaText,
  specAllowsAiImages,
  specGaps,
  specProblemsAsAvoid,
  summarizeMonthFill,
  unsplashCropUrl,
  unsplashErrorMessage,
  unsplashImageSpec,
  unsplashOrientation,
  unsplashPhotoUrl,
  unsplashPick,
  unsplashPoolSearch,
  unsplashQueryForPost,
  unsplashSearch,
  unsplashSearchUrl,
  unsplashUtm,
  withImageProvenance,
  withPhotoCredit,
  wordUsed
} from "./chunk-FX3O4BQU.js";
import {
  coerceNetworksForWorkspace,
  draftNetworksForWorkspace,
  isCfjcWorkspace,
  isFcwWorkspace,
  workspaceSocialChannels
} from "./chunk-FIRCQWPM.js";
import {
  SOCIAL_PAUSED_BANNER,
  SOCIAL_PAUSED_CODE,
  SOCIAL_PAUSED_HTTP_STATUS,
  SOCIAL_PAUSED_LOG,
  SOCIAL_PRODUCTION_ENV,
  SOCIAL_PUBLISH_PAUSED_BANNER,
  SOCIAL_PUBLISH_PAUSED_CODE,
  SOCIAL_PUBLISH_PAUSED_ENV,
  SOCIAL_PUBLISH_PAUSED_LOG,
  SocialProductionPausedError,
  SocialPublishPausedError,
  assertSocialProductionEnabled,
  assertSocialPublishNotPaused,
  isSocialProductionEnabled,
  isSocialProductionPausedError,
  isSocialPublishPaused,
  isSocialPublishPausedError,
  logSocialPaused,
  socialProductionGate,
  socialProductionStatus,
  socialPublishPauseGate
} from "./chunk-GBYBNFYZ.js";
import {
  AF_RENDER_SOURCES,
  AF_VIDEO_PREFLIGHT_CHECKS,
  DUPLICATE_CAPTION_STATUSES,
  FEED_DISPLAY_WIDTH_PX,
  FEED_IMAGE_REQUIRED_CHANNELS,
  FEED_REUSE_CHANNELS,
  PALETTE_MAX_DELTA_E,
  PALETTE_MAX_OFF_SHARE,
  PALETTE_MIN_SHARE,
  RENDER_SOURCES,
  SCREENSHOT_MIN_FEED_TEXT_PX,
  SOCIAL_PACKAGE_VERSION,
  SOCIAL_PREFLIGHT_CHECKS,
  SOCIAL_SOURCE_EVENT,
  SOCIAL_SOURCE_TYPES,
  SOCIAL_SPEC_CHECK_IDS,
  SOCIAL_SPEC_CUTOFF,
  SOCIAL_SPEC_CUTOFF_LABEL,
  SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF,
  SOCIAL_VIDEO_RENDER_VERSION,
  SPEC_PREFLIGHT_CHECKS,
  SYSTEM_FIX_CHECKS,
  VISUAL_PREFLIGHT_CHECKS,
  YOUTUBE_PLATFORM_TITLE_MAX,
  YOUTUBE_THUMBNAIL_MAX_BYTES,
  YOUTUBE_THUMBNAIL_MIN_WIDTH,
  adaptFeedCopy,
  afAvSyncCheck,
  afCaptionsSafeCheck,
  afCropUpscaleCheck,
  afFeaturesCheck,
  afResolutionCheck,
  afVideoStandardScope,
  aiImageRecorded,
  announceNeedsReview,
  announcePreflightOverride,
  appendFixGapsCauses,
  applySocialDirectives,
  brandFitCheck,
  brandPaletteCheck,
  captionRequiredCheck,
  captionTitleLine,
  channelAllowedCheck,
  channelAspectCheck,
  channelPolicyCheck,
  codeFixKeepsBodyCheck,
  createdBeforeSpecCutoff,
  currentSocialRenderVersion,
  deltaE,
  dropBannedSentences,
  duplicateCaptionCheck,
  duplicateCaptionIds,
  estimateTextLineHeightPx,
  expectedFeedPreflight,
  feedReuseRule,
  feedSlotKey,
  feedTextHeightPx,
  fitYouTubeThumbnail,
  flagUnverifiedPublish,
  formatMediaMisfit,
  framedStillCheck,
  galleryConfirmedCheck,
  gbpAspectCheck,
  gbpButtonLinkCheck,
  gbpHashtagReason,
  hexToRgb,
  imageColorStats,
  imageRequiredForFeedCheck,
  instagramFeedWidthCheck,
  instagramFramingCheck,
  instagramLinkInBioCheck,
  isMediaContentType,
  isScreenshotImage,
  isUnapprovedVideoUrl,
  isUploadedVideo,
  legacyUploadScope,
  linkUtmCheck,
  linkedinLengthCheck,
  linkedinSizeCheck,
  marketingBanCheck,
  newPostRuleScope,
  nextFreeDay,
  normalizeQueuedCaption,
  onePerDayCheck,
  ownerUploadSourceStamp,
  paceRetimeRefusal,
  paletteProblem,
  parseSocialSourceStamp,
  planFeedPacks,
  platformRenderSourceMeta,
  postPaceVerdict,
  postScriptWords,
  prePublishCheck,
  preflightCardSink,
  preflightSocialPost,
  publicFetchCheck,
  publicPathCheck,
  publishNoDuplicateCheck,
  publishPlatformIdCheck,
  readSocialPrePublishHold,
  recordPredatesSpecCutoff,
  remediateYouTubeThumbnail,
  renderVersionCheck,
  renderedByDesk,
  republishNoDuplicateRefusal,
  revoiceRefusal,
  revoiceWordBand,
  rgbToHex,
  screenshotReadableCheck,
  setPreflightCardSink,
  shakeCheck,
  sharedVideoCheck,
  socialCauseGenerator,
  socialCauseInputs,
  socialCausePart,
  socialCodeFixBodyProblem,
  socialDeclaredMediaKind,
  socialDirectiveSupport,
  socialFixFieldFor,
  socialHoldReason,
  socialPostSource,
  socialPrePublishHold,
  socialPreflightCheckSet,
  socialPreflightFingerprint,
  socialPreflightGate,
  socialPreflightKind,
  socialPreflightRecordOf,
  socialPreflightRegistry,
  socialPreflightResults,
  socialPreflightSource,
  socialRenderVersionOf,
  socialSourceLabel,
  socialVideoRenderOutdated,
  socialVoicePresence,
  sourceStampBoundTo,
  stripHashtags,
  targetMatchesPostCheck,
  thumbnailContentType,
  thumbnailSizeCheck,
  truncateAtWord,
  voicePresentCheck,
  withCaptionTitleLine,
  withPreflightRecord,
  withResearchedContentType,
  withSocialSourceStamp,
  youtubeCaptionTitleProblem,
  youtubeThumbnailForUpload,
  youtubeThumbnailRequiredCheck,
  youtubeTitleCheck,
  youtubeTitleCount,
  youtubeTitleFromCaption
} from "./chunk-67UJ4XWG.js";
import {
  VIDEO_FILE_BOUND_STAMPS,
  VIDEO_SHAKE_MAX_PX,
  rebindVideoFileStamps,
  rebindVideoFileStampsSql,
  videoShakeFor,
  videoShakeMessage
} from "./chunk-ZNYEEUKC.js";
import {
  BANNED_HASHTAGS,
  BRAND_NAMED_MAX,
  BRAND_NAMED_MIN,
  CATALOG_COPY_MIN_WORDS,
  CHANNEL_CADENCE_V2,
  CONTENT_PREFLIGHT_CHECKS,
  DEFAULT_NO_EMOJI_CHANNELS,
  FLEET_BRAND_FIT,
  IMAGE_OVERLAY_MESSAGE,
  IMAGE_OVERLAY_WARNING,
  LONG_SCRIPT_WORDS,
  LONG_TARGET_SECONDS,
  NATURAL_WORDS_PER_SECOND,
  OVERLAY_TEXT_MAX,
  PACE_CONTENT_BANDS,
  PACE_FORMAT_BANDS,
  PACE_HOOK_MAX_WPS,
  PACE_HOOK_SECONDS,
  PACE_PREFLIGHT_CHECKS,
  PRIMARY_KEYWORD_CHANNELS,
  PRIMARY_KEYWORD_WINDOW,
  REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND,
  SEO_PREFLIGHT_CHECKS,
  SHORT_MAX_SECONDS,
  SHORT_MAX_WORDS_PER_SECOND,
  SHORT_MIN_SCENE_SECONDS,
  SHORT_MIN_SECONDS,
  SHORT_SCRIPT_HOW_TO_PASS,
  SHORT_SCRIPT_RETRY_STEPS,
  SHORT_SCRIPT_WORDS,
  SHORT_TARGET_SECONDS,
  SHORT_VOICE_CHARS,
  SOCIAL_CONTENT_TYPES,
  YOUTUBE_DESCRIPTION_MIN_WORDS,
  YOUTUBE_LONG_MIN_SECONDS,
  YOUTUBE_LONG_MIN_TAGS,
  addShortsTag,
  applyGeoHashtagPolicy,
  applyGeoHashtagsToCaption,
  bannedWordsCheck,
  brandNameCount,
  brandNameForGeoPolicy,
  brandNamedCheck,
  brokenCopyCheck,
  brokenCopyProblems,
  bulletsOnLines,
  bulletsOnLinesCheck,
  camelWords,
  cannedHookCheck,
  capHashtags,
  captionOpeningLine,
  catalogCopyCheck,
  channelSurface,
  chapterBlockFor,
  contentTypeOfMeta,
  copySentences,
  copyStems,
  countScriptWords,
  currentUiCheck,
  dedupeHashtags,
  dedupeLinks,
  descriptionWords,
  dropOffBrandSentences,
  dropSentencesWith,
  duplicateLinkCheck,
  duplicateLinks,
  emojiPolicyCheck,
  estimateSpokenSeconds,
  findBannedHashtags,
  findBannedPhrases,
  findBannedWords,
  findCatalogCopy,
  findComingSoonClaims,
  findCompoundHashtags,
  findEmoji,
  findOffBrandTerms,
  fleetBrandKeyOf,
  gbpHashtagMessage,
  gbpHashtagsLeft,
  gbpSendText,
  geoHashtagPolicyForBrand,
  hasChapterLines,
  hasShortsTag,
  hashtagBannedCheck,
  hashtagCompoundCheck,
  hashtagCountCheck,
  hashtagDuplicates,
  hashtagDuplicatesCheck,
  hashtagRangeFor,
  hashtagsIn,
  imageMatchesCaptionCheck,
  imageNoBannedNamesCheck,
  imageNoPeopleCheck,
  imageOverlayFromMeta,
  inlineBullets,
  internalJargonCheck,
  isGbpChannel,
  isLocationHashtag,
  isShortVideo,
  isTextImagePost,
  kitViewerLinesOf,
  longScriptGateFor,
  longScriptRetrySteps,
  minDurationCheck,
  noEmojiChannelsOf,
  openingIsQuestion,
  openingQuestionCheck,
  openingSubstanceCheck,
  openingSubstanceProblems,
  otherBrandLineCheck,
  otherBrandProfilesFor,
  paceOverLimitText,
  pageRouteCapabilityTitles,
  postBrandCapabilities,
  postOverlayText,
  postPaceBand,
  primaryKeywordCheck,
  primaryKeywordsIn,
  productFactsCheck,
  removeHashtags,
  retiredUiMatch,
  rewriteCatalogCopy,
  sceneReadableCheck,
  screenshotInFrameCheck,
  scriptWordTarget,
  shortPaceVerdict,
  shortScriptFits,
  shortScriptGate,
  shortScriptGateFor,
  shortsHashtagCheck,
  socialChannelDayClash,
  socialContentTypeOf,
  socialPostIsShort,
  socialPostPaceBand,
  socialPostScriptWordTarget,
  stampedPaceSplit,
  stampedVideoTiming,
  storedContentType,
  storedPostKeywords,
  stripEmoji,
  stripGbpHashtags,
  videoSecondsOf,
  viewerLineAsSentence,
  voicePaceBand,
  voicePaceCheck,
  voicePaceHookMax,
  voicePaceVerdict,
  voiceoverScriptOf,
  withStoredPostKeywords,
  withWriterHook,
  writerHookOf,
  youtubeDescriptionCheck
} from "./chunk-WJXYSOJV.js";
import {
  PAVILION_APPROVED_SHMS_CAPTURE_RE,
  PAVILION_DEMO_CAPTURE_RE,
  PAVILION_INTERNAL_CAPTURE_RE,
  PAVILION_MARKETING_BANNED_RE,
  PAVILION_MARKETING_BANNED_TERMS,
  findBannedPavilionMarketingTerms,
  isBannedPavilionMarketingSource,
  isPavilionDemoTenantHost
} from "./chunk-WPTYTXJM.js";
import {
  AF_AV_SYNC_TOLERANCE_SEC,
  AF_END_CARD_SEC,
  AF_EXPECTED_VERTICAL,
  AF_LOUDNORM,
  AF_MAX_UPSCALE_RATIO,
  AF_NAME_BAR_BOTTOM_SHARE,
  AF_NAME_BAR_MAX_SHARE,
  AF_OUTPUT_CHECK_IDS,
  AF_PIPELINE_CHECK_IDS,
  AF_PLATFORM_UI_BOTTOM_SHARE,
  AF_UPSCALE_SLACK,
  AF_VIDEO_OUTPUT_CHECKS,
  AF_VIDEO_OUTPUT_SOURCE,
  CONFORM_PRESET_IDS,
  CREATIVE_OUTPUT_SAR,
  CREATIVE_PRESETS,
  DEMO_SOCIAL_WORKSPACES,
  FEED_SAFE_ZONE,
  FIT_PNG_KEY,
  GBP_SQUARE_SAFE_ZONE,
  GEMINI_QA_DEFAULT_MODEL,
  IMAGE_CAPTION_LADDER,
  IMAGE_CHECK_IDS,
  IMAGE_DIRECTIVE,
  IMAGE_FRAMED_LADDER,
  IMAGE_GALLERY_LADDER,
  IMAGE_PICKER_HOSTS,
  IMAGE_SIZE_LADDER,
  KNOWN_FILLER_HOOKS,
  MODEL_QA_DEFAULT_TRIES,
  MODEL_QA_MAX_OUTPUT_TOKENS,
  MODEL_QA_NOT_A_FALSE_POSITIVE,
  MODEL_QA_TIMEOUT_MS,
  OTHER_BRAND_RUN_MIN,
  OUTREACH_CHECK_IDS,
  OUTREACH_PLACEHOLDER_PHRASES,
  OUTREACH_SUBJECT_MAX,
  OVERLAY_PNG_KEY,
  PREFLIGHT_BLOCKER_LABEL,
  PREFLIGHT_CAUSE_ATTEMPTS_MAX,
  PREFLIGHT_CAUSE_MAX,
  PREFLIGHT_GROUPS,
  PREFLIGHT_MAX_RETRIES,
  PREFLIGHT_OVERRIDE_REASON_MIN,
  SHORT_FORM_SAFE_ZONE,
  SOCIAL_CHANNEL_RULES,
  SOCIAL_MAX_ATTEMPTS,
  STILL_CROPPED_MESSAGE,
  STILL_UNVERIFIED_MESSAGE,
  UNPUBLISHED_SOCIAL_WORKSPACES,
  WRITING_DIRECTIVE,
  WRITING_JOBS_SQL,
  WRITING_JOBS_TABLE,
  WRITING_RECIPIENT_CHECKS,
  YOUTUBE_CATEGORY_SCIENCE_TECH,
  YOUTUBE_DRAFT_MIN_WORDS,
  YOUTUBE_DRAFT_TAGS,
  YOUTUBE_INTERNAL_PAGE_NAMES,
  YOUTUBE_STAFF_NAV_SECTION_LABELS,
  YOUTUBE_TITLE_MAX,
  addOutreachSignOff,
  altTextFrom,
  announcePreflight,
  appendOutreachSignature,
  appendPreflightCauseAttempts,
  applyWritingDirectives,
  approveCreativeProblems,
  askHookCaller,
  assertPreflightCheck,
  brandDisplayName,
  bufferCreativeProblem,
  buildPreflightChecklist,
  buildPreflightRecord,
  catalogEntryApplies,
  catalogRequirements,
  checkAvSync,
  checkCaptionsSafeZone,
  checkCropUpscale,
  checkFeaturesDelivered,
  checkOutputResolution,
  checklistReadinessProblems,
  coerceModelQaResult,
  conformImageBytes,
  conformImageForChannel,
  conformPlan,
  conformTargetFor,
  createModelQaCache,
  createPreflightRegistry,
  creativeCheckMessage,
  creativePresetFor,
  describeMeasured,
  directivesKey,
  draftYoutubeSeo,
  dropHtmlPicture,
  dropMarkdownPicture,
  dropSentences,
  evaluatePreflightChecks,
  ffmpegConformArgs,
  ffmpegConformFilter,
  fillMergeTagFallbacks,
  findDoubledWords,
  findFirstPersonPlural,
  findOtherBrandLines,
  findPlaceholderOpener,
  findPlaceholderValues,
  findTrackingClaims,
  findUnresolvedMergeTags,
  findWritingTermHits,
  findYoutubeInternalPageName,
  formatPreflightCauseLine,
  galleryPickConfirmed,
  gbp4x3Enabled,
  geminiGenerateCaller,
  geminiQaApiKey,
  groupPreflightRows,
  hasOutreachSignOff,
  htmlPictures,
  imageCaptionCheck,
  imageExactSizeCheck,
  imageFramedStillCheck,
  imageGalleryConfirmedCheck,
  imagePreflightChecks,
  imageSizeFromBytes,
  imageSourceProblem,
  isDemoSocialWorkspace,
  isForcedHandPostChannel,
  isGoneLink,
  isScreenshotStill,
  knownFillerHookIn,
  logoBox,
  markdownPictures,
  measuredVsLimit,
  memoryWritingJobsDb,
  mergePreflightCauses,
  modelQaCacheKey,
  modelQaFalsePositiveBody,
  modelQaFalsePositiveCodes,
  modelQaJson,
  modelQaResult,
  modelQaTries,
  newPreflightJob,
  nextDirectives,
  otherBrandStems,
  otherBrandUnits,
  outreachCopyChecks,
  outreachSignerName,
  overridePreflight,
  parseModelQaBooleans,
  pictureSubject,
  preflightCatalog,
  preflightCausesFromAttempts,
  preflightChecklistSummary,
  preflightFixGaps,
  preflightGate,
  preflightGeneratorKey,
  preflightGroupOf,
  preflightHash,
  preflightJobWaiting,
  preflightNow,
  preflightRetryHistory,
  preflightSourceApplies,
  preflightSourceNotApplicableReason,
  preflightSummary,
  previousForCauses,
  probeImage,
  probeImages,
  probeRemoteMedia,
  probeWritingImages,
  probeWritingLinks,
  publishCreativeProblems,
  queuePreflightJob,
  queueWritingJob,
  readPngText,
  readPreflightCauses,
  readPreflightJob,
  readPreflightRecord,
  readStillFit,
  readWritingJob,
  readableWritingText,
  renderOutreachFallbacks,
  renderPreflightMarkdown,
  repairDoubledWords,
  repairPlaceholderOpener,
  repairPlaceholderValues,
  replaceWritingDashes,
  reviewItemLines,
  runModelQaTries,
  runPreflight,
  runPreflightJob,
  runPreflightWithRetries,
  runWritingJobs,
  safeBox,
  safeCauseInputs,
  safeCauseMeasured,
  safePreflightText,
  setHtmlPictureAlt,
  setMarkdownPictureAlt,
  sha256Hex,
  shortenOutreachSubject,
  socialChannelOf,
  socialRetryDelayMinutes,
  splitOutreachFooter,
  staffMediaSpecs,
  staffNetworks,
  stepPreflightJob,
  stillFramingProblem,
  strictSizeProblem,
  summarizePreflightCauses,
  sweepPreflightJobs,
  sweepWritingJobs,
  toFirstPersonSingular,
  unitCarriesLine,
  validateCreative,
  validateSocialPost,
  voiceDontTerms,
  waitingWritingJobs,
  whyFailedText,
  withModelQaTimeout,
  withPngText,
  withSocialUtm,
  writingBanFromPatterns,
  writingCauseInputs,
  writingDirectiveSupported,
  writingFixGaps,
  writingImageChecks,
  writingImageSubjects,
  writingJobsReady,
  writingLinkWarnings,
  writingLinks,
  writingOrigin,
  writingPictures,
  writingPreflightChecks,
  writingPreflightFingerprint,
  writingPreflightRegistry,
  writingRewriteLines,
  youtubeCategoryId,
  youtubeChapterLines,
  youtubeSeoFromAiMeta,
  youtubeTags,
  youtubeTagsDraft,
  youtubeTitle,
  youtubeTitleBlocked
} from "./chunk-SMVIFKLY.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/types.ts
var SOCIAL_CONTRACT_VERSION = "social.v1";
var SOCIAL_CHANNELS = ["facebook", "instagram", "youtube", "tiktok", "google_business", "linkedin"];
var SOCIAL_FORMATS = ["feed", "carousel", "story", "reel", "video", "short"];

// src/board-alert.ts
var TEST_WORKSPACE = /^(org_8485de84b0094b65|post_qa_revoke_|hskrg-test|demo)/i;
function normalizeAlertSlug(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}
function isTestAlertWorkspace(workspaceId) {
  const raw = String(workspaceId || "").trim();
  return TEST_WORKSPACE.test(raw) || TEST_WORKSPACE.test(raw.replace(/[^a-zA-Z0-9_]/g, ""));
}
function stableAlertFingerprint(fingerprint, workspaceId) {
  const slug = String(workspaceId || "").trim();
  let fp = String(fingerprint || "").trim().toLowerCase();
  if (slug) {
    const lower = slug.toLowerCase();
    fp = fp.split(lower).join(normalizeAlertSlug(slug));
  }
  return fp;
}
var BOARD_ALERT_SOURCE_LABEL = "source:cron";
var boardAlertSink = null;
function setBoardAlertSink(sink) {
  boardAlertSink = sink;
}
function staffLinkOf(description) {
  var _a;
  return ((_a = String(description || "").match(/Staff:\s*(https?:\/\/\S+)/)) == null ? void 0 : _a[1]) || "";
}
function boardAlertSinkInput(input, source = "social") {
  return {
    brand: normalizeAlertSlug(input.workspaceId) || normalizeAlertSlug(input.org),
    brandLabel: input.org,
    id: stableAlertFingerprint(input.fingerprint, input.workspaceId),
    source,
    severity: "error",
    title: input.title.replace(/^\[agent-blocker\]\s*/i, "").slice(0, 180),
    href: staffLinkOf(input.description)
  };
}
async function fileBoardAlert(input, fetchImpl = fetch) {
  var _a;
  const key = ((_a = process.env.HSKRG_AGENT_API_KEY) == null ? void 0 : _a.trim()) || "";
  if (isTestAlertWorkspace(input.workspaceId)) return "skipped";
  if (boardAlertSink) {
    try {
      await boardAlertSink(boardAlertSinkInput(input));
    } catch (err) {
      console.error(input.logTag, "board sink failed", err instanceof Error ? err.message : "failed");
      return "skipped";
    }
    return "commented";
  }
  if (!key) {
    console.error(input.logTag, input.org, input.workspaceId, input.title);
    return "skipped";
  }
  return postBoardActivityCard({
    org: input.org,
    fingerprint: stableAlertFingerprint(input.fingerprint, input.workspaceId),
    title: input.title,
    description: input.description,
    labels: [...input.labels, BOARD_ALERT_SOURCE_LABEL],
    logTag: input.logTag,
    apiKey: key,
    fetchImpl
  });
}

// src/alerts.ts
function safeSocialAlertText(text) {
  return text.replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key)=([^&\s]+)/gi, "$1=[redacted]").slice(0, 1500);
}
function reportSocialStaffAlert(input) {
  const title = safeSocialAlertText(input.title).slice(0, 140);
  const body = safeSocialAlertText(input.body);
  void fileBoardAlert({
    org: input.org,
    workspaceId: input.workspaceId,
    title: `[agent-blocker] ${title}`,
    description: `${body.trim()}

Staff: ${input.staffUrl}`,
    fingerprint: input.fingerprint,
    labels: ["agent-blocker", "smm"],
    logTag: "[social-alert]"
  });
}
function normalizeAlertFingerprint(fp) {
  return fp.trim().toLowerCase().split(":").map((seg) => seg.replace(/[-_\s]+/g, "")).join(":");
}

// src/video-stats.ts
var LABELS = {
  youtube: "YouTube",
  instagram: "Instagram",
  tiktok: "TikTok"
};
var ZEROS = { views: 0, likes: 0, comments: 0, shares: 0 };
function count(value) {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}
var PAGE_ROUTE_TITLES = new Set(pageRouteCapabilityTitles().map((title) => title.toLowerCase()));
function isHiddenAnalyticsPost(text) {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  if (!t) return false;
  if (/test post/i.test(t)) return true;
  if (/app review api test/i.test(t)) return true;
  if (/safe to ignore or delete/i.test(t) && /instagram_content_publish/i.test(t)) return true;
  if (PAGE_ROUTE_TITLES.has(t.toLowerCase())) return true;
  return false;
}
function isGonePostError(message) {
  const text = String(message || "");
  return /Unsupported get request/i.test(text) || /Object with ID\s+'[^']+'\s+does not exist/i.test(text) || /does not exist(?:,|\.|$)/i.test(text) || /cannot be loaded due to missing permissions/i.test(text) || /This post is no longer available/i.test(text);
}
function plainError(status, body) {
  var _a, _b;
  const clipped = body.replace(/Bearer\s+\S+/gi, "").slice(0, 180);
  let msg = "";
  try {
    const json = JSON.parse(body);
    msg = typeof json.error === "object" && (((_a = json.error) == null ? void 0 : _a.error_user_msg) || ((_b = json.error) == null ? void 0 : _b.message)) || (typeof json.error === "string" ? json.error : "") || json.message || "";
    msg = String(msg || "");
  } catch (e) {
  }
  const combined = `${msg} ${clipped}`;
  if (isGonePostError(combined)) {
    return "This post is no longer available";
  }
  if (/#\s*10\b|does not have permission|permission for this action|OAuthException/i.test(combined)) {
    return "Instagram video stats aren't available for this account";
  }
  if (msg) return msg.slice(0, 180);
  return clipped.trim() || `Stats request failed (${status}).`;
}
function row(input, extra = {}) {
  var _a;
  const name = ((_a = input.label) == null ? void 0 : _a.trim()) || input.externalId;
  return __spreadValues(__spreadValues({
    network: LABELS[input.network],
    externalId: input.externalId,
    name
  }, ZEROS), extra);
}
async function readOne(input, fetchImpl) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const token = ((_a = input.accessToken) == null ? void 0 : _a.trim()) || "";
  if (!token) return row(input, { error: `${LABELS[input.network]} is not connected.` });
  const id = encodeURIComponent(input.externalId);
  try {
    if (input.network === "youtube") {
      const res2 = await fetchImpl(
        `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const text2 = await res2.text();
      if (!res2.ok) return row(input, { error: plainError(res2.status, text2) });
      const data2 = JSON.parse(text2);
      const stats = (_c = (_b = data2.items) == null ? void 0 : _b[0]) == null ? void 0 : _c.statistics;
      if (!stats) return row(input, { error: "YouTube returned no statistics for this video." });
      return row(input, {
        views: count(stats.viewCount),
        likes: count(stats.likeCount),
        comments: count(stats.commentCount),
        shares: 0
      });
    }
    if (input.network === "instagram") {
      const res2 = await fetchImpl(
        `https://graph.facebook.com/${META_GRAPH_VERSION}/${id}/insights?metric=views,likes,comments,shares`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const text2 = await res2.text();
      if (!res2.ok) return row(input, { error: plainError(res2.status, text2) });
      const data2 = JSON.parse(text2);
      const metrics = new Map((data2.data || []).map((m) => {
        var _a2, _b2;
        return [m.name, count((_b2 = (_a2 = m.values) == null ? void 0 : _a2[0]) == null ? void 0 : _b2.value)];
      }));
      if (!metrics.size) return row(input, { error: "Instagram returned no insights for this video." });
      return row(input, {
        views: (_d = metrics.get("views")) != null ? _d : 0,
        likes: (_e = metrics.get("likes")) != null ? _e : 0,
        comments: (_f = metrics.get("comments")) != null ? _f : 0,
        shares: (_g = metrics.get("shares")) != null ? _g : 0
      });
    }
    const res = await fetchImpl(
      "https://open.tiktokapis.com/v2/video/query/?fields=id,view_count,like_count,comment_count,share_count",
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ filters: { video_ids: [input.externalId] } })
      }
    );
    const text = await res.text();
    if (!res.ok) return row(input, { error: plainError(res.status, text) });
    const data = JSON.parse(text);
    if (((_h = data.error) == null ? void 0 : _h.message) && data.error.code && data.error.code !== "ok") {
      return row(input, { error: String(data.error.message).slice(0, 180) });
    }
    const video = (_j = (_i = data.data) == null ? void 0 : _i.videos) == null ? void 0 : _j[0];
    if (!video) return row(input, { error: "TikTok returned no video query result." });
    return row(input, {
      views: count(video.view_count),
      likes: count(video.like_count),
      comments: count(video.comment_count),
      shares: count(video.share_count)
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Stats request failed.";
    return row(input, { error: message.replace(/Bearer\s+\S+/gi, "").slice(0, 180) || "Stats request failed." });
  }
}
async function readPerVideoStats(input) {
  var _a;
  if (input.demo || isDemoSocialWorkspace(input.workspaceId)) {
    return { videos: [], error: "Demo sessions do not load live stats." };
  }
  const fetchImpl = (_a = input.fetchImpl) != null ? _a : fetch;
  const videos = [];
  for (const video of input.videos) {
    if (video.network !== "youtube" && video.network !== "instagram" && video.network !== "tiktok") continue;
    if (!video.externalId.trim()) continue;
    if (isHiddenAnalyticsPost(video.label)) continue;
    const row2 = await readOne(video, fetchImpl);
    if (isGonePostError(row2.error) || isHiddenAnalyticsPost(row2.name)) continue;
    videos.push(row2);
  }
  return { videos };
}

// src/oauth-state.ts
import { createHmac, timingSafeEqual } from "crypto";
var OAUTH_STATE_TTL_MS = 15 * 60 * 1e3;
function safeReturnPath(raw, fallback = "/staff") {
  const path = typeof raw === "string" ? raw.trim() : "";
  if (!path.startsWith("/") || path.startsWith("//")) return fallback;
  const lower = path.toLowerCase();
  if (lower.includes("\\") || lower.includes("://") || lower.includes("%5c") || lower.includes("%2f%2f")) return fallback;
  if (path.includes("\n") || path.includes("\r")) return fallback;
  return path;
}
function signState(payload, secret, now = Date.now(), ttlMs = OAUTH_STATE_TTL_MS) {
  const key = secret.trim();
  if (!key) throw new Error("OAuth state secret is not set.");
  const body = __spreadProps(__spreadValues({}, payload), { exp: now + ttlMs });
  const data = Buffer.from(JSON.stringify(body)).toString("base64url");
  const sig = createHmac("sha256", key).update(data).digest("base64url");
  return `${data}.${sig}`;
}
function verifyState(token, secret, now = Date.now()) {
  const key = secret.trim();
  if (!token || !key || !token.includes(".")) return null;
  const dot = token.indexOf(".");
  const data = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!data || !sig || sig.includes(".")) return null;
  const expected = createHmac("sha256", key).update(data).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    if (typeof parsed.exp !== "number" || parsed.exp < now) return null;
    return parsed;
  } catch (e) {
    return null;
  }
}

// src/grok-approver.ts
var GROK_APPROVER = "grok-bot";
var GROK_BRANDS = ["pavilion", "businessrocket", "auraflux", "fcw", "cfjc"];
function cadenceWeeklyCap(channel) {
  const rows = CHANNEL_CADENCE_V2[channel] || [];
  return rows.reduce((n, row2) => n + row2.perWeek, 0);
}
var GROK_WEEKLY_CAP = {
  facebook: cadenceWeeklyCap("facebook") || 3,
  instagram: cadenceWeeklyCap("instagram") || 3,
  linkedin: cadenceWeeklyCap("linkedin") || 3,
  tiktok: cadenceWeeklyCap("tiktok") || 3,
  youtube: cadenceWeeklyCap("youtube") || 4,
  google_business: cadenceWeeklyCap("google_business") || 2
};
var IMAGE_SAME_CHANNEL_DAYS = 90;
var YOUTUBE_SHORT_CAP = 3;
var YOUTUBE_LONG_CAP = 1;
var OCCUPIES = /* @__PURE__ */ new Set(["scheduled", "publishing", "published"]);
var HOLDS_MEDIA = /* @__PURE__ */ new Set(["approved", "scheduled", "publishing", "published", "partial"]);
var DAY_MS = 24 * 60 * 60 * 1e3;
var SHORT_CHANNELS = /* @__PURE__ */ new Set(["instagram", "tiktok", "youtube"]);
function nyParts(iso3) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date(iso3));
  const pick = (type) => {
    var _a;
    return Number(((_a = parts.find((part) => part.type === type)) == null ? void 0 : _a.value) || 0);
  };
  return { year: pick("year"), month: pick("month"), day: pick("day") };
}
function grokIsoWeek(iso3) {
  const { year, month, day } = nyParts(iso3);
  const date = new Date(Date.UTC(year, month - 1, day));
  const weekday = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - weekday);
  const start = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date.getTime() - start.getTime()) / 864e5 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}
function grokDayKey(iso3) {
  const { year, month, day } = nyParts(iso3);
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
function differenceHash(gray, width, height) {
  if (width < 9 || height < 8 || gray.length < width * height) return "";
  let bits = "";
  const cellW = Math.floor(width / 9);
  const cellH = Math.floor(height / 8);
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const left = gray[y * cellH * width + x * cellW] || 0;
      const right = gray[y * cellH * width + (x + 1) * cellW] || 0;
      bits += left > right ? "1" : "0";
    }
  }
  return bits;
}
function grokBrandForWorkspace(workspaceId) {
  const id = workspaceId.toLowerCase();
  if (id === "pavilion" || id === "auraflux") return id;
  if (id.includes("flooring") || id === "fcw") return "fcw";
  if (id.includes("junk") || id === "cfjc" || id.includes("cashforjunk")) return "cfjc";
  return "businessrocket";
}
function grokByHand(brand, channel) {
  const surface = channelSurface(brand, channel);
  if (surface.mode === "not_managed") return { byHand: false, error: "Google Business is not used for this brand." };
  if (surface.mode === "off") return { byHand: false, error: `${channel === "google_business" ? "Google Business" : "TikTok"} is off for this brand (${surface.label}).` };
  return { byHand: false };
}
function occupies(row2) {
  return OCCUPIES.has(row2.status);
}
function isShort(row2) {
  return row2.format === "short" || row2.format === "reel";
}
function channelName(channel) {
  return channel === "google_business" ? "Google Business" : channel === "linkedin" ? "LinkedIn" : channel === "tiktok" ? "TikTok" : channel === "youtube" ? "YouTube" : channel.charAt(0).toUpperCase() + channel.slice(1);
}
function mediaKey(value) {
  return (value || "").split("?")[0].trim();
}
function reviewGrokApproval(candidate, queue, reviewedAt = (/* @__PURE__ */ new Date()).toISOString()) {
  const others = queue.filter((row2) => row2.id !== candidate.id && row2.status !== "cancelled" && row2.status !== "removed");
  const week = grokIsoWeek(candidate.scheduledAt);
  const sameChannel = others.filter((row2) => row2.channel === candidate.channel && occupies(row2));
  const weekRows = sameChannel.filter((row2) => grokIsoWeek(row2.scheduledAt) === week);
  const dayTaken = Boolean(socialChannelDayClash(others, candidate));
  let cap = GROK_WEEKLY_CAP[candidate.channel];
  if (candidate.channel === "youtube") {
    const shorts = weekRows.filter(isShort).length + (isShort(candidate) ? 1 : 0);
    const longs = weekRows.filter((row2) => !isShort(row2)).length + (isShort(candidate) ? 0 : 1);
    if (isShort(candidate) && shorts > YOUTUBE_SHORT_CAP) cap = YOUTUBE_SHORT_CAP - 1;
    if (!isShort(candidate) && longs > YOUTUBE_LONG_CAP) cap = YOUTUBE_LONG_CAP - 1;
  }
  const weekUsed = weekRows.length;
  const remaining = { week: Math.max(0, GROK_WEEKLY_CAP[candidate.channel] - weekUsed - 1), dayFree: !dayTaken };
  const block = (note) => ({
    ok: false,
    approver: GROK_APPROVER,
    reviewedAt,
    note,
    next: "block",
    block: note,
    remaining
  });
  const image = mediaKey(candidate.imageHash);
  if (image && !isShort(candidate) && candidate.format !== "video") {
    const atMs = Date.parse(candidate.scheduledAt);
    const month = grokDayKey(candidate.scheduledAt).slice(0, 7);
    const clash = others.find((row2) => {
      if (row2.channel !== candidate.channel || !HOLDS_MEDIA.has(row2.status) || mediaKey(row2.imageHash) !== image) return false;
      const ms2 = Date.parse(row2.scheduledAt);
      if (!Number.isFinite(ms2) || !Number.isFinite(atMs)) return true;
      return Math.abs(atMs - ms2) < IMAGE_SAME_CHANNEL_DAYS * DAY_MS || grokDayKey(row2.scheduledAt).slice(0, 7) === month;
    });
    if (clash) {
      return block(
        `This image is already on ${channelName(candidate.channel)} (${grokDayKey(clash.scheduledAt)}). The same image can run on ${channelName(candidate.channel)} again after ${IMAGE_SAME_CHANNEL_DAYS} days; other channels may use it now.`
      );
    }
  }
  const video = mediaKey(candidate.videoKey);
  if (video && SHORT_CHANNELS.has(candidate.channel) && (isShort(candidate) || candidate.channel !== "youtube")) {
    const prior = others.filter(
      (row2) => HOLDS_MEDIA.has(row2.status) && mediaKey(row2.videoKey) === video && SHORT_CHANNELS.has(row2.channel) && (isShort(row2) || row2.channel !== "youtube")
    );
    if (prior.some((row2) => row2.channel === candidate.channel)) {
      return block("This video is already on this channel.");
    }
    if (prior.some((row2) => grokIsoWeek(row2.scheduledAt) !== week)) {
      return block("This video can only be reused in the same week, on Instagram, TikTok, or YouTube Shorts.");
    }
  }
  if (dayTaken) return block("That channel already has a post that day.");
  if (weekUsed + 1 > cap) return block("That channel is at its weekly cap.");
  const hand = grokByHand(candidate.brand, candidate.channel);
  if (hand.error) return block(hand.error);
  return {
    ok: true,
    approver: GROK_APPROVER,
    reviewedAt,
    note: "Approved to schedule.",
    next: "schedule",
    remaining
  };
}
function planGrokPublish(review, opts) {
  if (!opts.dryRun) {
    return { dryRun: true, action: "blocked", published: false, reason: "Publishing requires dryRun in this planner." };
  }
  if (!review.ok) return { dryRun: true, action: "blocked", published: false, reason: review.block || review.note };
  if (review.next === "by_hand") {
    return { dryRun: true, action: "queued_by_hand", published: false, reason: review.note };
  }
  if (!opts.connected) {
    return { dryRun: true, action: "blocked", published: false, reason: "The channel is not connected." };
  }
  return { dryRun: true, action: "would_publish", published: false, reason: "Dry run. The post would publish on its scheduled time." };
}
function fleetReportLines(counts) {
  const lines = [
    `Duplicates blocked: ${counts.duplicatesBlocked}`,
    `Approvals by grok-bot: ${counts.grokApprovals}`,
    `Auto-published: ${counts.autoPublished}`
  ];
  if (counts.buffer) {
    lines.push(
      `Buffer pending handoff: ${counts.buffer.pendingHandoff}`,
      `Buffer queued: ${counts.buffer.queued}`,
      `Buffer published: ${counts.buffer.published}`,
      `Buffer failed: ${counts.buffer.failed}`
    );
  }
  return lines;
}
var MAINWP_HOST = "staging2.businessrocket.ai";
var POST_TYPES = /* @__PURE__ */ new Set(["post", "page"]);
function planSeoApply(input) {
  if (input.before === input.after) return { ok: false, error: "The fix does not change the page." };
  if (input.surface === "next") {
    return { ok: true, apply: "pull_request", revert: { restore: input.before } };
  }
  let host = "";
  try {
    host = new URL(input.host || "").hostname;
  } catch (e) {
    host = "";
  }
  if (host !== MAINWP_HOST) {
    return { ok: false, error: "MainWP writes stay on staging2.businessrocket.ai." };
  }
  if (!POST_TYPES.has(input.postType || "")) {
    return { ok: false, error: "MainWP posts/pages edit is only for posts and pages." };
  }
  return { ok: true, apply: "mainwp", revert: { restore: input.before } };
}
function defaultOutboundAuto() {
  return { enabled: false };
}
function outboundAutoMayEnable(stats) {
  if (stats.windowDays < 14) return { ok: false, reason: "Auto needs 14 days of sending history." };
  if (!(stats.bounceRate < 0.02)) return { ok: false, reason: "Bounce rate must stay under 2%." };
  if (!(stats.complaintRate < 1e-3)) return { ok: false, reason: "Complaint rate must stay under 0.1%." };
  return { ok: true, reason: "Auto may be turned on." };
}
function reviewOutboundStep(input) {
  if (input.reviewedBy !== GROK_APPROVER) {
    return { maySend: false, approver: null, note: "This step needs a grok-bot review." };
  }
  if (input.replied) return { maySend: false, approver: GROK_APPROVER, note: "Replied contacts are not emailed again." };
  if (input.deducedAddress) return { maySend: false, approver: GROK_APPROVER, note: "Deduced addresses are not used." };
  if (/[—–]/.test(`${input.subject}
${input.body}`)) {
    return { maySend: false, approver: GROK_APPROVER, note: "Subjects and bodies cannot use em or en dashes." };
  }
  const letters = input.subject.replace(/[^A-Za-z]/g, "");
  if (letters && letters === letters.toLowerCase()) {
    return { maySend: false, approver: GROK_APPROVER, note: "The subject cannot be all lowercase." };
  }
  if (input.brand === "pavilion" && !input.usesBrandPostalAddress) {
    return { maySend: false, approver: GROK_APPROVER, note: `${brandDisplayName("pavilion")} mail uses the PTO address only.` };
  }
  if (!input.autoEnabled) return { maySend: false, approver: GROK_APPROVER, note: "Outbound Auto is off." };
  const gate = outboundAutoMayEnable(input);
  if (!gate.ok) return { maySend: false, approver: GROK_APPROVER, note: gate.reason };
  return { maySend: true, approver: GROK_APPROVER, note: "Reviewed. Auto may send this step." };
}

// src/youtube-staff.ts
var CHAPTER_LINE = /^(\d{1,2}:\d{2}(?::\d{2})?)\s+(\S.*)$/;
var PAIN_TITLE = /^(stop|tired of|are you|discover|demonstrate|showcase|educate|transform|see how|show how|difficulty|lack of|struggling|fragmented)\b/i;
var DASH = /[—–]/;
var THUMB_MAX_BYTES = 2 * 1024 * 1024;
function clean(value) {
  return value.replace(/\s+/g, " ").trim();
}
function norm(value) {
  return clean(value).toLowerCase().replace(/[.?!]+$/g, "");
}
function copiesBrief(text, brief) {
  const a = norm(text);
  const b = norm(brief);
  if (!a || !b) return false;
  if (a === b) return true;
  return a.length >= 24 && (b.startsWith(a) || a.startsWith(b));
}
function findInternalName(text) {
  return findYoutubeInternalPageName(text);
}
function hasInternalName(text) {
  return Boolean(findInternalName(text));
}
function internalNameMessage(fieldLabel, matched) {
  return `${fieldLabel} uses the internal page name "${matched}". Rewrite that phrase as what the viewer sees.`;
}
var PAVILION_ONLY = ["families", "family", "parents", "parent", "pto"];
function findPavilionOnlyWord(text) {
  for (const word of PAVILION_ONLY) {
    if (new RegExp(`\\b${word}\\b`, "i").test(text)) return word;
  }
  return null;
}
function youtubeBrandKind(workspaceId) {
  const id = String(workspaceId || "").toLowerCase();
  if (!id) return "other";
  if (id === "pavilion" || id.startsWith("pavilion") || id === "op") return "pavilion";
  if (id === "br" || id === "businessrocket" || id.includes("businessrocket")) return "businessrocket";
  if (id === "auraflux" || id.includes("auraflux") || id === "af") return "auraflux";
  return "other";
}
function hasDash(text) {
  return DASH.test(text);
}
function parseYoutubeDescription(text) {
  const chapters = [];
  const prose = [];
  let cta = "";
  for (const raw of text.replace(/\r/g, "").split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    if (/^https:\/\//i.test(line)) continue;
    const chapter = line.match(CHAPTER_LINE);
    if ((chapter == null ? void 0 : chapter[1]) && chapter[2]) {
      chapters.push({ at: chapter[1], label: chapter[2].trim() });
      continue;
    }
    if (/^get the details at\b/i.test(line)) {
      cta = line;
      continue;
    }
    prose.push(line);
  }
  return {
    hook: prose.slice(0, 2).join("\n"),
    body: prose.slice(2).join("\n"),
    cta,
    chapters
  };
}
function composeYoutubeDescription(parts) {
  const blocks = [parts.hook.trim(), parts.body.trim(), parts.cta.trim()].filter(Boolean);
  const chapters = parts.chapters.map((chapter) => `${chapter.at.trim()} ${chapter.label.trim()}`.trim()).filter((line) => line.length > 3);
  return [...blocks, ...chapters].join("\n\n");
}
function stampToSeconds(at) {
  const text = at.trim();
  const hms = text.match(/^(\d+):(\d{2}):(\d{2})$/);
  if (hms) return Number(hms[1]) * 3600 + Number(hms[2]) * 60 + Number(hms[3]);
  const ms2 = text.match(/^(\d{1,2}):(\d{2})$/);
  if (!ms2) return null;
  return Number(ms2[1]) * 60 + Number(ms2[2]);
}
function chapterProblems(chapters, format, durationSeconds) {
  var _a;
  if (format === "short") {
    return chapters.length ? "Shorts do not use chapters. Remove them, or switch this post to a video." : null;
  }
  const duration = durationSeconds && durationSeconds > 0 ? durationSeconds : 0;
  if (!chapters.length) {
    return duration >= 60 ? "Add at least 3 chapters, starting at 0:00." : null;
  }
  const times = [];
  for (const chapter of chapters) {
    if (!chapter.label.trim()) return "Each chapter needs a label.";
    if (findInternalName(chapter.label)) {
      return internalNameMessage("A chapter label", findInternalName(chapter.label));
    }
    if (hasDash(chapter.label)) return "Write chapter labels in plain words. Do not use a long dash.";
    const at = stampToSeconds(chapter.at);
    if (at === null) return "Use a timestamp like 0:00.";
    times.push(at);
  }
  if (times[0] !== 0) return "The first chapter must be 0:00.";
  for (let i = 1; i < times.length; i += 1) {
    if (times[i] - times[i - 1] < 10) return "Leave at least 10 seconds between chapters.";
  }
  if (chapters.length < 3) return "Add at least 3 chapters, starting at 0:00.";
  const last = (_a = times[times.length - 1]) != null ? _a : 0;
  if (duration >= 60 && last > duration - 10) {
    return "The last chapter must be at least 10 seconds before the video ends.";
  }
  return null;
}
function tagList(tags) {
  const out = [];
  for (const tag of tags) {
    const text = tag.replace(/^#+/, "").trim();
    if (text && !out.some((have) => have.toLowerCase() === text.toLowerCase())) out.push(text);
  }
  return out.slice(0, 15);
}
function youtubeStaffProblems(fields, context) {
  const problems = [];
  const title = clean(fields.title);
  const brand = youtubeBrandKind(context.workspaceId);
  if (!title) problems.push({ field: "title", message: "Add a title." });
  else if (title.length > 70) problems.push({ field: "title", message: "Shorten the title to 70 characters or fewer." });
  else if (/[.?!]$/.test(title)) {
    problems.push({ field: "title", message: "End the title on a word, not a period or question mark." });
  } else if (PAIN_TITLE.test(title)) {
    problems.push({
      field: "title",
      message: "Rewrite the title as a plain offer. Do not open with Stop, Tired of, Discover, or a pain phrase."
    });
  } else if (context.topic && copiesBrief(title, context.topic) || context.brief && copiesBrief(title, context.brief)) {
    problems.push({ field: "title", message: "This title copies the topic. Write what the viewer gets instead." });
  } else if (findInternalName(title)) {
    problems.push({ field: "title", message: internalNameMessage("Title", findInternalName(title)) });
  } else if (hasDash(title)) {
    problems.push({ field: "title", message: "Write the title in plain sentences. Do not use a long dash." });
  } else {
    const blocked = youtubeTitleBlocked(title, context);
    if (blocked) problems.push({ field: "title", message: blocked });
  }
  const hook = fields.hook.trim();
  if (!hook) {
    problems.push({ field: "hook", message: "Add a hook. The first two lines are what people read under the title." });
  } else if (hasDash(hook)) {
    problems.push({ field: "hook", message: "Write the hook in plain sentences. Do not use a long dash." });
  } else if (findInternalName(hook)) {
    problems.push({ field: "hook", message: internalNameMessage("Hook", findInternalName(hook)) });
  } else if (context.topic && copiesBrief(hook.split("\n")[0] || hook, context.topic) || context.brief && copiesBrief(hook.split("\n")[0] || hook, context.brief)) {
    problems.push({ field: "hook", message: "The hook copies the topic. Say what the viewer gets." });
  }
  if (hasDash(fields.body)) {
    problems.push({ field: "body", message: "Write the description in plain sentences. Do not use a long dash." });
  } else if (findInternalName(fields.body)) {
    problems.push({ field: "body", message: internalNameMessage("Description", findInternalName(fields.body)) });
  }
  if (hasDash(fields.cta)) {
    problems.push({ field: "cta", message: "Write the call to action in plain sentences. Do not use a long dash." });
  } else if (findInternalName(fields.cta)) {
    problems.push({ field: "cta", message: internalNameMessage("Call to action", findInternalName(fields.cta)) });
  }
  if (brand === "businessrocket" || brand === "auraflux") {
    for (const [field, value] of [
      ["title", title],
      ["hook", hook],
      ["body", fields.body],
      ["cta", fields.cta]
    ]) {
      const word = findPavilionOnlyWord(value);
      if (!word) continue;
      problems.push({
        field,
        message: `${field === "title" ? "Title" : field === "hook" ? "Hook" : field === "body" ? "Description" : "Call to action"} uses the ${brandDisplayName("pavilion")} word "${word}". Rewrite it for ${brand === "businessrocket" ? "trades customers" : "creators"} (try customers, clients, or viewers).`
      });
      break;
    }
  }
  const chapterMessage = chapterProblems(fields.chapters, fields.format, context.durationSeconds);
  if (chapterMessage) problems.push({ field: "chapters", message: chapterMessage });
  const tags = tagList(fields.tags);
  if (!tags.length) problems.push({ field: "tags", message: "Add at least one tag." });
  else if (tags.length > 15) problems.push({ field: "tags", message: "Use 15 tags or fewer." });
  else if (tags.some((tag) => tag.length > 30)) {
    problems.push({ field: "tags", message: "Each tag must be 30 characters or fewer." });
  } else if (tags.some((tag) => hasInternalName(tag))) {
    problems.push({ field: "tags", message: "A tag uses an internal page name. Write what the viewer would search." });
  } else if (tags.some((tag) => hasDash(tag))) {
    problems.push({ field: "tags", message: "Write tags in plain words. Do not use a long dash." });
  }
  const thumb = fields.thumbnailUrl.trim();
  if (!thumb) {
    problems.push({ field: "thumbnail", message: "Add a thumbnail. Pick a frame from the video or upload an image." });
  } else if (!thumb.startsWith("https://")) {
    problems.push({ field: "thumbnail", message: "The thumbnail must be a public https image." });
  } else if ((fields.thumbnailBytes || 0) > THUMB_MAX_BYTES) {
    problems.push({ field: "thumbnail", message: "The thumbnail must be under 2 MB." });
  } else if (fields.thumbnailWidth && fields.thumbnailHeight && (fields.thumbnailWidth < 1280 || fields.thumbnailHeight < 720)) {
    problems.push({ field: "thumbnail", message: "Use an image at least 1280 by 720 so it stays sharp on YouTube." });
  }
  if (fields.categoryId && !/^\d{1,2}$/.test(fields.categoryId.trim())) {
    problems.push({ field: "category", message: "Pick a YouTube category." });
  }
  return problems;
}
function youtubeVoiceoverFromMeta(meta) {
  const post = meta && typeof meta.post === "object" && meta.post ? meta.post : null;
  const visual = post && typeof post.visual === "object" && post.visual ? post.visual : null;
  const board = visual && typeof visual.storyboard === "object" && visual.storyboard ? visual.storyboard : null;
  const voice = board && typeof board.voiceover === "string" ? board.voiceover.trim() : "";
  if (voice) return voice;
  return meta && typeof meta.voiceover === "string" ? meta.voiceover.trim() : "";
}
function youtubeContextFromMeta(meta) {
  const post = meta && typeof meta.post === "object" && meta.post ? meta.post : null;
  const topic = typeof (meta == null ? void 0 : meta.topic) === "string" && meta.topic || (post && typeof post.topic === "string" ? post.topic : "") || "";
  const brief = typeof (meta == null ? void 0 : meta.brief) === "string" && meta.brief || (post && typeof post.brief === "string" ? post.brief : "") || "";
  const ms2 = meta && typeof meta.videoDurationMs === "number" ? meta.videoDurationMs : 0;
  const seconds = meta && typeof meta.durationSeconds === "number" ? meta.durationSeconds : 0;
  return {
    topic: topic.trim(),
    brief: brief.trim(),
    durationSeconds: ms2 > 0 ? Math.round(ms2 / 1e3) : seconds > 0 ? Math.round(seconds) : 0
  };
}
function tagsFromSpokenTitle(title) {
  var _a;
  const left = ((_a = title.split("|")[0]) == null ? void 0 : _a.trim()) || title;
  const tags = tagList([left, ...left.split(/\s+/).filter((word) => word.length > 3 && !/^(with|from|your|this|that|into|and|the|for)$/i.test(word))]);
  return tags.slice(0, 5);
}
function regenerateYoutubeField(field, input) {
  var _a;
  const voiceover = input.voiceover.trim();
  if (!voiceover) return { error: "This post has no voiceover to draft from." };
  const format = input.format === "short" ? "short" : "video";
  const duration = input.durationSeconds && input.durationSeconds >= 60 ? input.durationSeconds : format === "video" ? 90 : 0;
  const drafted = draftYoutubeSeo({
    voiceover,
    format,
    brandUrl: input.brandUrl,
    topic: input.topic,
    brief: input.brief,
    avoidTitles: input.avoidTitles,
    durationSeconds: duration,
    title: "",
    hook: input.hook
  });
  if (field === "title") {
    if (!drafted.title) return { error: drafted.reason || "Could not draft a title from the voiceover." };
    return { title: drafted.title };
  }
  if (field === "hook") {
    const hook = parseYoutubeDescription(drafted.description).hook.trim();
    if (!hook) return { error: "Could not draft a hook from the voiceover." };
    return { hook };
  }
  if (field === "tags") return { tags: ((_a = drafted.tags) == null ? void 0 : _a.length) ? drafted.tags : tagsFromSpokenTitle(drafted.title) };
  const lines = youtubeChapterLines(voiceover, duration);
  if (!(lines == null ? void 0 : lines.length)) return { error: "This video is too short for chapters, or the voiceover has too little to split." };
  const chapters = lines.map((line) => {
    const match = line.match(CHAPTER_LINE);
    return (match == null ? void 0 : match[1]) && match[2] ? { at: match[1], label: match[2].trim() } : null;
  }).filter((chapter) => Boolean(chapter));
  return { chapters };
}
function asChapters(value) {
  if (!Array.isArray(value)) return [];
  return value.map((row2) => {
    if (!row2 || typeof row2 !== "object") return null;
    const at = "at" in row2 && typeof row2.at === "string" ? row2.at : "";
    const label2 = "label" in row2 && typeof row2.label === "string" ? row2.label : "";
    return at || label2 ? { at, label: label2 } : null;
  }).filter((chapter) => Boolean(chapter));
}
function asTags(value) {
  if (!Array.isArray(value)) return [];
  return value.map((tag) => String(tag));
}
function readYoutubeStaffState(input) {
  const meta = input.aiMeta || {};
  const parsed = parseYoutubeDescription(input.caption || "");
  const structured = typeof meta.youtubeHook === "string";
  const post = meta.post && typeof meta.post === "object" ? meta.post : null;
  const tags = asTags(meta.youtubeTags).length ? asTags(meta.youtubeTags) : asTags(post == null ? void 0 : post.hashtags);
  const cover = typeof meta.coverUrl === "string" ? meta.coverUrl : "";
  const category = typeof meta.youtubeCategoryId === "string" ? meta.youtubeCategoryId : "28";
  const format = input.format === "short" || input.format === "reel" ? "short" : "video";
  return {
    title: (input.title || (typeof meta.title === "string" ? meta.title : "")).trim(),
    hook: structured ? String(meta.youtubeHook) : parsed.hook,
    body: structured && typeof meta.youtubeBody === "string" ? meta.youtubeBody : parsed.body,
    cta: structured && typeof meta.youtubeCta === "string" ? meta.youtubeCta : parsed.cta,
    chapters: structured ? asChapters(meta.youtubeChapters) : parsed.chapters,
    tags: tagList(tags.map((tag) => tag.replace(/^#+/, ""))),
    categoryId: /^\d{1,2}$/.test(category) ? category : "28",
    visibility: input.visibility === "private" || meta.visibility === "private" ? "private" : "public",
    format,
    thumbnailUrl: cover.trim(),
    scheduledAt: input.scheduledAt || null
  };
}
function logValue(field, fields, scheduledAt) {
  if (field === "chapters") return JSON.stringify(fields.chapters);
  if (field === "tags") return fields.tags.join("\n");
  if (field === "category") return fields.categoryId;
  if (field === "privacy") return fields.visibility;
  if (field === "thumbnail") return fields.thumbnailUrl;
  if (field === "format") return fields.format;
  if (field === "schedule") return scheduledAt || "";
  if (field === "title") return fields.title;
  if (field === "hook") return fields.hook;
  if (field === "body") return fields.body;
  if (field === "cta") return fields.cta;
  return "";
}
function readLog(meta) {
  if (!Array.isArray(meta.youtubeLog)) return [];
  return meta.youtubeLog.filter((row2) => {
    if (!row2 || typeof row2 !== "object") return false;
    const entry = row2;
    return typeof entry.field === "string" && typeof entry.old === "string" && typeof entry.next === "string";
  });
}
function withHashtags(meta, tags) {
  const post = meta.post && typeof meta.post === "object" ? __spreadValues({}, meta.post) : null;
  if (post) post.hashtags = tags;
  return __spreadProps(__spreadValues(__spreadValues({}, meta), post ? { post } : {}), {
    youtubeTags: tags
  });
}
function baseMeta(meta, fields, scheduledAt) {
  const tags = tagList(fields.tags);
  return withHashtags(
    __spreadValues(__spreadProps(__spreadValues({}, meta), {
      youtubeHook: fields.hook.trim(),
      youtubeBody: fields.body.trim(),
      youtubeCta: fields.cta.trim(),
      youtubeChapters: fields.chapters,
      youtubeCategoryId: fields.categoryId.trim() || "28",
      coverUrl: fields.thumbnailUrl.trim(),
      visibility: fields.visibility,
      staffFormat: fields.format,
      title: fields.title.trim()
    }), meta.videoDurationMs || !fields.durationSeconds ? {} : { videoDurationMs: Math.round(fields.durationSeconds * 1e3) }),
    tags
  );
}
function applyYoutubeStaffEdit(current, fields, actor, now = (/* @__PURE__ */ new Date()).toISOString(), queuedTitles = []) {
  const meta = __spreadValues({}, current.aiMeta || {});
  const before = readYoutubeStaffState(current);
  const context = youtubeContextFromMeta(meta);
  const nextSchedule = fields.scheduleChanged ? fields.scheduledAt : before.scheduledAt;
  const next = __spreadProps(__spreadValues({}, fields), {
    title: clean(fields.title),
    tags: tagList(fields.tags),
    categoryId: fields.categoryId.trim() || "28",
    format: fields.format === "short" ? "short" : "video",
    visibility: fields.visibility === "private" ? "private" : "public",
    thumbnailUrl: fields.thumbnailUrl.trim(),
    scheduledAt: nextSchedule
  });
  const problems = youtubeStaffProblems(next, {
    topic: context.topic,
    brief: context.brief,
    queuedTitles,
    durationSeconds: Math.max(context.durationSeconds, fields.durationSeconds || 0)
  });
  const caption = composeYoutubeDescription(next);
  const changes = [];
  const track = ["title", "hook", "body", "cta", "chapters", "tags", "category", "privacy", "thumbnail", "format"];
  for (const field of track) {
    const oldValue = logValue(field, before, before.scheduledAt);
    const nextValue = logValue(field, next, nextSchedule);
    if (oldValue !== nextValue) changes.push({ at: now, by: actor, field, old: oldValue, next: nextValue });
  }
  if ((before.scheduledAt || "") !== (nextSchedule || "")) {
    changes.push({
      at: now,
      by: actor,
      field: "schedule",
      old: before.scheduledAt || "",
      next: nextSchedule || ""
    });
  }
  const log = [...readLog(meta), ...changes].slice(-40);
  return {
    problems,
    caption,
    title: next.title,
    format: next.format,
    visibility: next.visibility,
    scheduledAt: nextSchedule,
    status: "keep",
    aiMeta: __spreadProps(__spreadValues({}, baseMeta(meta, next, nextSchedule)), { youtubeLog: log })
  };
}
function pauseYoutubeStaff(meta, paused, actor, now = (/* @__PURE__ */ new Date()).toISOString()) {
  const current = __spreadValues({}, meta || {});
  const oldValue = current.youtubePaused === true ? "true" : "false";
  const nextValue = paused ? "true" : "false";
  const log = readLog(current);
  if (oldValue !== nextValue) {
    log.push({ at: now, by: actor, field: "paused", old: oldValue, next: nextValue });
  }
  return __spreadProps(__spreadValues({}, current), { youtubePaused: paused, youtubeLog: log.slice(-40) });
}
function shortDay(iso3) {
  const t = Date.parse(iso3);
  if (!Number.isFinite(t)) return "";
  return new Date(t).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/New_York", timeZoneName: "short" });
}
function youtubePauseNotice(meta, scheduledAt, now = Date.now()) {
  const m = meta || {};
  if (m.youtubePaused !== true && m.youtubePaused !== "true") {
    return { paused: false, overdue: false, pausedBy: "", pausedAt: "", message: "" };
  }
  const entry = [...readLog(m)].reverse().find((e) => e.field === "paused" && e.next === "true");
  const pausedBy = (entry == null ? void 0 : entry.by) || "";
  const pausedAt = (entry == null ? void 0 : entry.at) || "";
  const due = scheduledAt ? Date.parse(scheduledAt) : NaN;
  const overdue = Number.isFinite(due) && due <= now;
  const who = pausedBy ? ` by ${pausedBy}` : "";
  const when = pausedAt ? ` on ${shortDay(pausedAt)}` : "";
  const day = scheduledAt && Number.isFinite(due) ? shortDay(scheduledAt) : "";
  const message = overdue ? `Paused${who}${when}. It was due ${day} and has not published. It will not publish until someone clicks Resume.` : `Paused${who}${when}. It will not publish${day ? ` on ${day}` : ""} until someone clicks Resume.`;
  return { paused: true, overdue, pausedBy, pausedAt, message };
}
function fieldsFromLogValue(fields, field, value) {
  const next = __spreadProps(__spreadValues({}, fields), { chapters: fields.chapters.map((chapter) => __spreadValues({}, chapter)), tags: [...fields.tags] });
  if (field === "title") next.title = value;
  if (field === "hook") next.hook = value;
  if (field === "body") next.body = value;
  if (field === "cta") next.cta = value;
  if (field === "chapters") {
    try {
      next.chapters = asChapters(JSON.parse(value));
    } catch (e) {
      next.chapters = [];
    }
  }
  if (field === "tags") next.tags = tagList(value.split("\n"));
  if (field === "category") next.categoryId = value || "28";
  if (field === "privacy") next.visibility = value === "private" ? "private" : "public";
  if (field === "thumbnail") next.thumbnailUrl = value;
  if (field === "format") next.format = value === "short" ? "short" : "video";
  if (field === "schedule") next.scheduledAt = value || null;
  return next;
}
function revertYoutubeStaff(current, actor, now = (/* @__PURE__ */ new Date()).toISOString()) {
  const meta = __spreadValues({}, current.aiMeta || {});
  const log = readLog(meta);
  const last = log[log.length - 1];
  if (!last) return { error: "Nothing to undo." };
  const before = readYoutubeStaffState(current);
  let next = fieldsFromLogValue(before, last.field, last.old);
  let status = "keep";
  if (last.field === "paused") {
    const paused = last.old === "true";
    const reverted2 = {
      at: now,
      by: actor,
      field: "paused",
      old: last.next,
      next: last.old
    };
    return {
      problems: [],
      caption: current.caption || "",
      title: before.title,
      format: before.format,
      visibility: before.visibility,
      scheduledAt: before.scheduledAt,
      status: "keep",
      aiMeta: __spreadProps(__spreadValues({}, meta), { youtubePaused: paused, youtubeLog: [...log, reverted2].slice(-40) })
    };
  }
  if (last.field === "schedule") {
    next = __spreadProps(__spreadValues({}, next), { scheduledAt: last.old || null });
    if (!last.old) status = "draft";
    else if (current.status === "draft") status = "scheduled";
  }
  const caption = composeYoutubeDescription(next);
  const reverted = {
    at: now,
    by: actor,
    field: last.field,
    old: last.next,
    next: last.old
  };
  return {
    problems: [],
    caption,
    title: next.title,
    format: next.format,
    visibility: next.visibility,
    scheduledAt: next.scheduledAt,
    status,
    aiMeta: __spreadProps(__spreadValues({}, baseMeta(meta, next, next.scheduledAt)), { youtubeLog: [...log, reverted].slice(-40) })
  };
}

// src/paused-alerts.ts
function pausedOverdueLines(rows, now = Date.now()) {
  const out = [];
  for (const r of rows) {
    const n = youtubePauseNotice(r.aiMeta, r.scheduledAt, now);
    if (n.paused && n.overdue) out.push({ id: r.id, workspaceId: r.workspaceId, message: n.message });
  }
  return out;
}
async function alertPausedOverduePosts(input) {
  var _a, _b;
  const now = (_a = input.now) != null ? _a : Date.now();
  const overdue = pausedOverdueLines(input.rows, now);
  if (!input.store) return { overdue, alerted: false, cleared: false };
  if (!overdue.length) {
    const cleared = await resolveSocialAlert({ store: input.store, brand: input.brand, network: "youtube", classes: ["paused"] });
    return { overdue, alerted: false, cleared: cleared.length > 0 };
  }
  const message = overdue.map((o) => `${o.id}: ${o.message}`).join(" ").slice(0, 500);
  const r = await raiseSocialAlert({
    store: input.store,
    send: input.send,
    brand: input.brand,
    network: "youtube",
    class: "paused",
    message,
    workspaceId: (_b = input.workspaceId) != null ? _b : overdue[0].workspaceId,
    now
  });
  return { overdue, alerted: r.alerted, cleared: false };
}

// src/adapters/google-business.ts
var GOOGLE_BUSINESS_SCOPES = ["https://www.googleapis.com/auth/business.manage"];
var POSTS = "https://mybusiness.googleapis.com/v4";
var ACCOUNTS = "https://mybusinessaccountmanagement.googleapis.com/v1/accounts";
var LOCATIONS_READ = "name,title";
var GBP_API_ACCESS_MESSAGE = "Google Business Profile API access is not approved on this Cloud project yet (quota 0). Sign in and submit Application for Basic API Access at https://support.google.com/business/workflow/16726127 (include Cloud project number). Wait until Account Management quota shows about 300 QPM, then Connect once. Do not retry Connect until then.";
function isGbpApiAccessDenied(message) {
  const m = message.toLowerCase();
  return m.includes("quota exceeded") || m.includes("resource_exhausted") || m.includes("requests per minute") || m.includes("mybusinessaccountmanagement") && m.includes("quota") || m.includes("mybusinessbusinessinformation") && m.includes("quota");
}
var gbpApiClassify = (status, body) => {
  const message = errorText(body) || `HTTP ${status}`;
  if (status === 429 || isGbpApiAccessDenied(message)) {
    return { code: "config", message: GBP_API_ACCESS_MESSAGE };
  }
  return null;
};
function bareAccountId(name) {
  return name.replace(/^accounts\//, "");
}
function bareLocationId(name) {
  const parts = name.split("/");
  const locIdx = parts.indexOf("locations");
  if (locIdx >= 0 && parts[locIdx + 1]) return parts[locIdx + 1];
  return name.replace(/^locations\//, "");
}
async function listAllAccounts(accessToken, ctx) {
  const accounts = [];
  let pageToken;
  do {
    const q = new URLSearchParams({ pageSize: "100" });
    if (pageToken) q.set("pageToken", pageToken);
    const { data } = await requestJson(ctx, "Google Business accounts", `${ACCOUNTS}?${q}`, { headers: bearer(accessToken) }, gbpApiClassify);
    for (const a of data.accounts || []) accounts.push(a);
    pageToken = data.nextPageToken || void 0;
  } while (pageToken);
  return accounts;
}
async function listAllLocationsForAccount(accessToken, accountName, ctx) {
  const locations = [];
  let pageToken;
  do {
    const q = new URLSearchParams({ readMask: LOCATIONS_READ, pageSize: "100" });
    if (pageToken) q.set("pageToken", pageToken);
    const { data } = await requestJson(
      ctx,
      "Google Business locations",
      `https://mybusinessbusinessinformation.googleapis.com/v1/${accountName}/locations?${q}`,
      { headers: bearer(accessToken) },
      gbpApiClassify
    );
    for (const loc of data.locations || []) locations.push(loc);
    pageToken = data.nextPageToken || void 0;
  } while (pageToken);
  return locations;
}
async function listGoogleBusinessLocations(accessToken, context) {
  const ctx = resolveSocialContext(context);
  const accounts = await listAllAccounts(accessToken, ctx);
  const out = [];
  for (const account of accounts) {
    if (!account.name) continue;
    const accountId = bareAccountId(account.name);
    const locations = await listAllLocationsForAccount(accessToken, account.name, ctx);
    for (const loc of locations) {
      if (!loc.name) continue;
      out.push({
        accountId,
        locationId: bareLocationId(loc.name),
        title: String(loc.title || loc.name)
      });
    }
  }
  return out;
}
var GBP_LOCAL_POST_VIDEO = false;
function googleBusinessLocalPostBody(opts) {
  const video = opts.localPostVideo && opts.videoUrl ? opts.videoUrl : "";
  return __spreadValues(__spreadValues({
    languageCode: "en-US",
    topicType: "STANDARD",
    summary: opts.caption
  }, opts.linkUrl ? { callToAction: { actionType: "LEARN_MORE", url: opts.linkUrl } } : {}), video ? { media: [{ mediaFormat: "VIDEO", sourceUrl: video }] } : opts.imageUrl ? { media: [{ mediaFormat: "PHOTO", sourceUrl: opts.imageUrl }] } : {});
}
async function uploadGoogleBusinessLocationVideo(accessToken, location, videoUrl, context) {
  assertSocialPublishNotPaused("uploadGoogleBusinessLocationVideo");
  const ctx = resolveSocialContext(context);
  if (!/^https:\/\//i.test(String(videoUrl || ""))) throw new SocialPublishError("validation", "Google Business video must be a public https URL.");
  const { data } = await requestJson(
    ctx,
    "Google Business video",
    `${POSTS}/accounts/${encodeURIComponent(location.accountId)}/locations/${encodeURIComponent(location.locationId)}/media`,
    {
      method: "POST",
      headers: bearer(accessToken, { "Content-Type": "application/json; charset=UTF-8" }),
      body: JSON.stringify({ mediaFormat: "VIDEO", locationAssociation: { category: "ADDITIONAL" }, sourceUrl: videoUrl })
    },
    gbpApiClassify
  );
  if (!(data == null ? void 0 : data.name)) throw new SocialPublishError("platform", "Google Business accepted the video but returned no media id.");
  return { name: data.name, googleUrl: data.googleUrl || void 0 };
}
async function createLocalPost(accessToken, location, body, ctx) {
  const { data } = await requestJson(
    ctx,
    "Google Business post",
    `${POSTS}/accounts/${encodeURIComponent(location.accountId)}/locations/${encodeURIComponent(location.locationId)}/localPosts`,
    {
      method: "POST",
      headers: bearer(accessToken, { "Content-Type": "application/json; charset=UTF-8" }),
      body: JSON.stringify(body)
    }
  );
  if (!(data == null ? void 0 : data.name)) throw new SocialPublishError("platform", "Google Business accepted the post but returned no id.");
  return { externalId: data.name, url: data.searchUrl || void 0 };
}
async function broadcastGoogleBusinessPost(opts, context) {
  assertSocialProductionEnabled("broadcastGoogleBusinessPost");
  assertSocialPublishNotPaused("broadcastGoogleBusinessPost");
  if (!publishPassCovers(opts.pass, { text: opts.caption, mediaUrl: opts.imageUrl || "" }) || opts.pass.channel !== "google_business") {
    const error = "Blocked before send (gate.pass): this Google Business post has no publish-gate pass for its exact caption and image.";
    return { ok: [], failed: opts.locations.map((l) => ({ locationId: l.locationId, title: l.title, error })) };
  }
  const ctx = resolveSocialContext(context);
  const gbp = gbpSendText(opts.caption);
  if (!gbp.ok) {
    const error = gbpHashtagMessage(gbp.tags);
    return { ok: [], failed: opts.locations.map((l) => ({ locationId: l.locationId, title: l.title, error })) };
  }
  const body = googleBusinessLocalPostBody({
    caption: gbp.text,
    linkUrl: opts.linkUrl,
    imageUrl: opts.imageUrl
  });
  const ok = [];
  const failed = [];
  for (const location of opts.locations) {
    try {
      const published = await createLocalPost(opts.accessToken, location, body, ctx);
      ok.push({
        locationId: location.locationId,
        title: location.title,
        externalId: published.externalId,
        url: published.url
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error("[gbp-broadcast] location failed", location.locationId, location.title, message);
      failed.push({ locationId: location.locationId, title: location.title, error: message });
    }
  }
  return { ok, failed };
}
var googleBusinessAdapter = {
  channel: "google_business",
  async publish(post, creds, ctx) {
    const c = expectProvider(creds, "google_business");
    const gbp = gbpSendText(post.caption);
    if (!gbp.ok) throw new SocialPublishError("validation", gbpHashtagMessage(gbp.tags));
    const location = { accountId: c.accountId, locationId: c.locationId, title: "" };
    const published = await createLocalPost(
      c.accessToken,
      location,
      googleBusinessLocalPostBody({
        caption: gbp.text,
        linkUrl: post.linkUrl,
        imageUrl: post.imageUrls[0]
      }),
      resolveSocialContext(ctx)
    );
    return { externalId: published.externalId, url: published.url, visibility: "public" };
  },
  async remove(externalId, creds, ctx) {
    const c = expectProvider(creds, "google_business");
    const name = externalId.replace(/^\/+/, "");
    await requestJson(ctx, "Google Business delete", `${POSTS}/${name}`, {
      method: "DELETE",
      headers: bearer(c.accessToken)
    });
  }
};

// src/adapters/tiktok.ts
var API = "https://open.tiktokapis.com/v2";
var TIKTOK_SCOPES = ["video.upload", "video.publish"];
var AUTH_CODES = /* @__PURE__ */ new Set(["access_token_invalid", "scope_not_authorized", "scope_permission_missed", "invalid_grant", "invalid_client"]);
var tiktokClassify = (status, body) => {
  const b = body;
  if (!b || typeof b !== "object") return null;
  if (typeof b.error === "string") {
    const message2 = b.error_description || b.error;
    return { code: AUTH_CODES.has(b.error) ? "auth" : "platform", message: message2 };
  }
  const err = b.error;
  if (!(err == null ? void 0 : err.code) || err.code === "ok") return null;
  const message = err.message || err.code;
  if (AUTH_CODES.has(err.code)) return { code: "auth", message };
  if (err.code === "rate_limit_exceeded") return { code: "rate_limit", message };
  if (err.code === "internal_error" || status >= 500) return { code: "transient", message };
  return { code: "platform", message: `${err.code}: ${message}` };
};
function jsonPost(token, body) {
  return {
    method: "POST",
    headers: bearer(token, { "Content-Type": "application/json; charset=UTF-8" }),
    body: JSON.stringify(body)
  };
}
function tiktokOAuthUrl(app, opts) {
  const params = new URLSearchParams({
    client_key: app.clientKey,
    redirect_uri: opts.redirectUri,
    response_type: "code",
    scope: TIKTOK_SCOPES.join(","),
    state: opts.state,
    code_challenge: opts.codeChallenge,
    code_challenge_method: "S256"
  });
  return `https://www.tiktok.com/v2/auth/authorize/?${params}`;
}
async function tokenRequest(ctx, label2, params) {
  var _a;
  const { data } = await requestJson(
    ctx,
    label2,
    `${API}/oauth/token/`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "Cache-Control": "no-cache" },
      body: new URLSearchParams(params)
    },
    tiktokClassify
  );
  const t = (_a = data == null ? void 0 : data.data) != null ? _a : data;
  if (!(t == null ? void 0 : t.access_token)) throw new SocialPublishError("auth", `${label2}: no access token returned.`);
  return {
    accessToken: t.access_token,
    refreshToken: t.refresh_token || void 0,
    expiresIn: t.expires_in,
    refreshExpiresIn: t.refresh_expires_in,
    openId: t.open_id || void 0,
    scope: t.scope || void 0
  };
}
async function exchangeTikTokCode(app, opts, context) {
  return tokenRequest(resolveSocialContext(context), "TikTok token exchange", {
    client_key: app.clientKey,
    client_secret: app.clientSecret,
    code: opts.code,
    grant_type: "authorization_code",
    redirect_uri: opts.redirectUri,
    code_verifier: opts.codeVerifier
  });
}
async function refreshTikTokAccessToken(app, refreshToken, context) {
  return tokenRequest(resolveSocialContext(context), "TikTok token refresh", {
    client_key: app.clientKey,
    client_secret: app.clientSecret,
    grant_type: "refresh_token",
    refresh_token: refreshToken
  });
}
async function tiktokCreatorInfo(accessToken, context) {
  var _a;
  const ctx = resolveSocialContext(context);
  const { data } = await requestJson(
    ctx,
    "TikTok creator info",
    `${API}/post/publish/creator_info/query/`,
    jsonPost(accessToken, {}),
    tiktokClassify
  );
  return (_a = data == null ? void 0 : data.data) != null ? _a : {};
}
var TIKTOK_CHUNK_BYTES = 10 * 1024 * 1024;
var TIKTOK_SINGLE_CHUNK_MAX = 64 * 1024 * 1024;
function tiktokChunkPlan(size) {
  if (size <= TIKTOK_SINGLE_CHUNK_MAX) return { chunkSize: size, ranges: [[0, size - 1]] };
  const count2 = Math.floor(size / TIKTOK_CHUNK_BYTES);
  const ranges = [];
  for (let i = 0; i < count2; i++) {
    const start = i * TIKTOK_CHUNK_BYTES;
    ranges.push([start, i === count2 - 1 ? size - 1 : start + TIKTOK_CHUNK_BYTES - 1]);
  }
  return { chunkSize: TIKTOK_CHUNK_BYTES, ranges };
}
var tiktokAdapter = {
  channel: "tiktok",
  async publish(post, creds, ctx) {
    var _a, _b, _c, _d, _e, _f, _g;
    const c = expectProvider(creds, "tiktok");
    const creator = await tiktokCreatorInfo(c.accessToken, ctx);
    const options = (_a = creator.privacy_level_options) != null ? _a : [];
    const privacyLevel = post.visibility !== "private" && options.includes("PUBLIC_TO_EVERYONE") ? "PUBLIC_TO_EVERYONE" : "SELF_ONLY";
    const bytes = await fetchMediaBytes(ctx, "TikTok", String(post.videoUrl));
    const plan = tiktokChunkPlan(bytes.byteLength);
    const { data: init } = await requestJson(
      ctx,
      "TikTok upload init",
      `${API}/post/publish/video/init/`,
      jsonPost(c.accessToken, {
        post_info: __spreadValues({
          title: post.caption.slice(0, 2200),
          privacy_level: privacyLevel,
          disable_comment: Boolean(creator.comment_disabled),
          disable_duet: Boolean(creator.duet_disabled),
          disable_stitch: Boolean(creator.stitch_disabled)
        }, post.syntheticMedia === true ? { is_aigc: true } : {}),
        source_info: {
          source: "FILE_UPLOAD",
          video_size: bytes.byteLength,
          chunk_size: plan.chunkSize,
          total_chunk_count: plan.ranges.length
        }
      }),
      tiktokClassify
    );
    const publishId = (_b = init == null ? void 0 : init.data) == null ? void 0 : _b.publish_id;
    const uploadUrl = (_c = init == null ? void 0 : init.data) == null ? void 0 : _c.upload_url;
    if (!publishId || !uploadUrl) throw new SocialPublishError("platform", "TikTok did not return an upload URL.");
    for (const [start, end] of plan.ranges) {
      await requestJson(ctx, "TikTok upload", uploadUrl, {
        method: "PUT",
        headers: {
          "Content-Type": "video/mp4",
          "Content-Range": `bytes ${start}-${end}/${bytes.byteLength}`
        },
        body: bytes.slice(start, end + 1)
      });
    }
    for (let i = 0; i < 40; i++) {
      const { data } = await requestJson(ctx, "TikTok status", `${API}/post/publish/status/fetch/`, jsonPost(c.accessToken, { publish_id: publishId }), tiktokClassify);
      const status = (_d = data == null ? void 0 : data.data) == null ? void 0 : _d.status;
      if (status === "FAILED") {
        throw new SocialPublishError("platform", `TikTok publish failed: ${((_e = data == null ? void 0 : data.data) == null ? void 0 : _e.fail_reason) || "unknown reason"}.`);
      }
      if (status === "PUBLISH_COMPLETE") {
        const postId = (_g = (_f = data == null ? void 0 : data.data) == null ? void 0 : _f.publicaly_available_post_id) == null ? void 0 : _g[0];
        const visibility = privacyLevel === "SELF_ONLY" ? "private" : "public";
        if (postId && creator.creator_username) {
          return {
            externalId: String(postId),
            url: `https://www.tiktok.com/@${creator.creator_username}/video/${postId}`,
            visibility
          };
        }
        return { externalId: publishId, visibility };
      }
      await ctx.sleep(5e3);
    }
    throw new SocialPublishError("platform", "TikTok is still processing the upload. Check the TikTok app before retrying.");
  }
};

// src/adapters/youtube.ts
var API2 = "https://www.googleapis.com/youtube/v3";
var UPLOAD = "https://www.googleapis.com/upload/youtube/v3/videos";
var YOUTUBE_SCOPES = [
  "https://www.googleapis.com/auth/youtube.upload",
  "https://www.googleapis.com/auth/youtube.readonly",
  "openid",
  "https://www.googleapis.com/auth/userinfo.email",
  "https://www.googleapis.com/auth/userinfo.profile"
];
var YOUTUBE_ANALYTICS_SCOPE = "https://www.googleapis.com/auth/yt-analytics.readonly";
function youtubeAnalyticsScopeRequested(env = process.env) {
  return /^(1|true|yes|on)$/i.test(String(env.YOUTUBE_REQUEST_ANALYTICS_SCOPE || "").trim());
}
function youtubeConnectScopes(env = process.env) {
  return youtubeAnalyticsScopeRequested(env) ? [...YOUTUBE_SCOPES, YOUTUBE_ANALYTICS_SCOPE] : [...YOUTUBE_SCOPES];
}
function hasYouTubeAnalyticsScope(scope) {
  return /yt-analytics\.readonly|youtube\.analytics/i.test(String(scope || ""));
}
var GOOGLE_REVOKE = "https://oauth2.googleapis.com/revoke";
async function revokeGoogleToken(token, fetchImpl = fetch) {
  const value = String(token || "").trim();
  if (!value) return { ok: true, status: 0, alreadyInvalid: true };
  const res = await fetchImpl(GOOGLE_REVOKE, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ token: value }).toString()
  });
  if (res.ok) return { ok: true, status: res.status, alreadyInvalid: false };
  const text = await res.text().catch(() => "");
  const alreadyInvalid = res.status === 400 && /invalid_token/i.test(text);
  let body = {};
  try {
    body = JSON.parse(text);
  } catch (e) {
  }
  const str = (v) => typeof v === "string" && v ? v.split(value).join("[redacted]").slice(0, 300) : void 0;
  return __spreadValues(__spreadValues(__spreadValues({
    ok: alreadyInvalid,
    status: res.status,
    alreadyInvalid
  }, str(body.error) ? { error: str(body.error) } : {}), str(body.error_description) ? { errorDescription: str(body.error_description) } : {}), str(body.error_subtype) ? { errorSubtype: str(body.error_subtype) } : {});
}
async function listYouTubeChannels(accessToken, context) {
  const ctx = resolveSocialContext(context);
  const { data } = await requestJson(ctx, "YouTube channels", `${API2}/channels?part=snippet&mine=true&maxResults=50`, { headers: bearer(accessToken) });
  return (data.items || []).filter((c) => c.id).map((c) => {
    var _a, _b;
    return {
      id: String(c.id),
      title: String(((_a = c.snippet) == null ? void 0 : _a.title) || c.id),
      handle: String(((_b = c.snippet) == null ? void 0 : _b.customUrl) || "")
    };
  });
}
function youtubeDescription(post) {
  const caption = post.caption.replace(/[<>]/g, "").trim();
  const shorts = post.format === "short" || post.format === "reel";
  const withTag = shorts && !/#shorts/i.test(caption) ? `${caption}
#Shorts` : caption;
  return withTag.slice(0, 5e3);
}
async function prepareYouTubeThumbnail(ctx, imageUrl) {
  const resolved = resolveSocialContext(ctx);
  let image;
  try {
    image = await fetchMediaBytes(resolved, "YouTube thumbnail", imageUrl);
  } catch (err) {
    const why = err instanceof Error ? err.message : "it could not be downloaded";
    return { thumb: null, warning: `Published without the custom thumbnail: ${why.replace(/\.$/, "")}. Set it in YouTube Studio.` };
  }
  return youtubeThumbnailForUpload(image, { url: imageUrl });
}
async function setYouTubeThumbnail(ctx, accessToken, videoId, thumb) {
  const resolved = resolveSocialContext(ctx);
  await requestJson(
    resolved,
    "YouTube thumbnail",
    `${UPLOAD.replace("/videos", "/thumbnails/set")}?videoId=${encodeURIComponent(videoId)}&uploadType=media`,
    {
      method: "POST",
      headers: bearer(accessToken, { "Content-Type": thumb.contentType }),
      body: thumb.bytes
    }
  );
}
async function assertTokenChannel(ctx, accessToken, channelId) {
  if (!channelId) {
    throw new SocialPublishError("config", "YouTube channel is not saved for this workspace. Connect it in Staff, Social.");
  }
  const channels = await listYouTubeChannels(accessToken, ctx);
  const only = channels.length === 1 ? channels[0] : null;
  if (!only || only.id !== channelId) {
    throw new SocialPublishError(
      "config",
      "The connected Google account does not match the saved YouTube channel. Reconnect and pick that channel."
    );
  }
}
var youtubeAdapter = {
  channel: "youtube",
  async publish(post, creds, ctx) {
    var _a;
    const c = expectProvider(creds, "youtube");
    await assertTokenChannel(ctx, c.accessToken, c.channelId);
    const visibility = post.visibility === "private" ? "private" : "public";
    const still = (post.thumbnailUrl || "").trim();
    const prepared = still ? await prepareYouTubeThumbnail(ctx, still) : null;
    const thumb = (_a = prepared == null ? void 0 : prepared.thumb) != null ? _a : null;
    const warnings = (prepared == null ? void 0 : prepared.warning) ? [prepared.warning] : [];
    const notes = [];
    const bytes = await fetchMediaBytes(ctx, "YouTube", String(post.videoUrl));
    const tags = youtubeTags(post.tags, post.caption);
    const metadata = {
      snippet: __spreadProps(__spreadValues({
        title: youtubeTitle(post),
        description: youtubeDescription(post)
      }, tags.length ? { tags } : {}), {
        categoryId: youtubeCategoryId(post.categoryId),
        defaultLanguage: "en",
        defaultAudioLanguage: "en"
      }),
      status: __spreadValues({
        privacyStatus: visibility,
        selfDeclaredMadeForKids: false
      }, typeof post.syntheticMedia === "boolean" ? { containsSyntheticMedia: post.syntheticMedia } : {})
    };
    const init = await requestJson(ctx, "YouTube upload init", `${UPLOAD}?uploadType=resumable&part=snippet,status`, {
      method: "POST",
      headers: bearer(c.accessToken, {
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Type": "video/*",
        "X-Upload-Content-Length": String(bytes.byteLength)
      }),
      body: JSON.stringify(metadata)
    });
    const uploadUrl = init.headers.get("location");
    if (!uploadUrl) throw new SocialPublishError("transient", "YouTube did not return an upload URL.");
    let data;
    try {
      const uploaded = await requestJson(ctx, "YouTube upload", uploadUrl, {
        method: "PUT",
        headers: bearer(c.accessToken, { "Content-Type": "video/*" }),
        body: bytes
      });
      data = uploaded.data;
    } catch (e) {
      throw new SocialPublishError("platform", "Check YouTube Studio before retrying");
    }
    if (!(data == null ? void 0 : data.id)) throw new SocialPublishError("platform", "Check YouTube Studio before retrying");
    if (thumb) {
      try {
        await setYouTubeThumbnail(ctx, c.accessToken, data.id, thumb);
        if (thumb.note) notes.push(thumb.note);
      } catch (err) {
        const message = err instanceof Error ? err.message : "thumbnails.set failed.";
        warnings.push(`Published without the custom thumbnail: YouTube refused it (${message.replace(/\.$/, "")}). Set it in YouTube Studio.`);
      }
    }
    return __spreadValues(__spreadValues({ externalId: data.id, url: `https://youtu.be/${data.id}`, visibility }, warnings.length ? { warnings } : {}), notes.length ? { notes } : {});
  }
  // No remove(): videos.delete needs the broad `youtube` scope, which this client no longer requests.
  // removeSocialPost() then fails with a config error telling the user to delete it in YouTube Studio.
};

// src/adapters/linkedin.ts
var LINKEDIN_API_VERSION = "202610";
var LINKEDIN_SCOPES = ["openid", "profile", "email", "w_member_social"];
var LINKEDIN_PERSONAL_SCOPES = ["r_basicprofile", "w_member_social"];
var LINKEDIN_ORG_SCOPES = [
  "r_basicprofile",
  "rw_organization_admin",
  "w_organization_social",
  "r_organization_social"
];
var LINKEDIN_HSKRGCO_SCOPES = [
  "r_basicprofile",
  "w_member_social",
  "rw_organization_admin",
  "w_organization_social",
  "r_organization_social"
];
var LINKEDIN_HSKRGCO_SCOPE_PARAM = LINKEDIN_HSKRGCO_SCOPES.join(" ");
function linkedinScopeDrift(granted) {
  const list = (Array.isArray(granted) ? granted : String(granted || "").split(/[\s,]+/)).map((s) => String(s).trim()).filter(Boolean);
  const want = new Set(LINKEDIN_HSKRGCO_SCOPES);
  const have = new Set(list);
  const missing = [...want].filter((s) => !have.has(s));
  const extra = [...have].filter((s) => !want.has(s));
  return { granted: list, missing, extra, matches: list.length > 0 && missing.length === 0 && extra.length === 0 };
}
function linkedinScopeLogText(granted) {
  const d = linkedinScopeDrift(granted);
  if (!d.granted.length) return "LinkedIn returned no scope list";
  if (d.matches) return `scope ok (${d.granted.join(" ")})`;
  const parts = [d.missing.length ? `missing ${d.missing.join(" ")}` : "", d.extra.length ? `extra ${d.extra.join(" ")}` : ""];
  return `scope differs from the shared hskrgco set: ${parts.filter(Boolean).join("; ")} (granted ${d.granted.join(" ")})`;
}
var POST_ROLES = /* @__PURE__ */ new Set(["ADMINISTRATOR", "CONTENT_ADMIN", "CONTENT_ADMINISTRATOR", "DIRECT_SPONSORED_CONTENT_POSTER"]);
var AUTH = "https://www.linkedin.com/oauth/v2/authorization";
var TOKEN = "https://www.linkedin.com/oauth/v2/accessToken";
var API3 = "https://api.linkedin.com/rest";
function linkedinOAuthUrl(app, opts) {
  var _a;
  const params = new URLSearchParams({
    response_type: "code",
    client_id: app.clientId,
    redirect_uri: opts.redirectUri,
    state: opts.state,
    // PLAT-546: the shared hskrgco set unless a caller (a tenant's own LinkedIn app) passes its own.
    scope: (((_a = opts.scopes) == null ? void 0 : _a.length) ? opts.scopes : LINKEDIN_HSKRGCO_SCOPES).join(" ")
  });
  return `${AUTH}?${params}`;
}
function toTokens(body) {
  const accessToken = String(body.access_token || "");
  if (!accessToken) {
    throw new SocialPublishError("auth", body.error_description || "LinkedIn did not return an access token.");
  }
  return __spreadProps(__spreadValues({
    accessToken,
    refreshToken: body.refresh_token || void 0,
    expiresIn: body.expires_in
  }, typeof body.refresh_token_expires_in === "number" ? { refreshTokenExpiresIn: body.refresh_token_expires_in } : {}), {
    scope: body.scope
  });
}
async function tokenRequest2(app, fields, context) {
  const ctx = resolveSocialContext(context);
  const { data } = await requestJson(ctx, "LinkedIn token", TOKEN, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(__spreadValues({
      client_id: app.clientId,
      client_secret: app.clientSecret
    }, fields))
  });
  return toTokens(data || {});
}
function exchangeLinkedInCode(app, opts, context) {
  return tokenRequest2(app, { grant_type: "authorization_code", code: opts.code, redirect_uri: opts.redirectUri }, context);
}
function refreshLinkedInAccessToken(app, refreshToken, context) {
  return tokenRequest2(app, { grant_type: "refresh_token", refresh_token: refreshToken }, context);
}
function liHeaders(token, extra = {}) {
  return bearer(token, __spreadValues({
    "X-Restli-Protocol-Version": "2.0.0",
    "LinkedIn-Version": LINKEDIN_API_VERSION
  }, extra));
}
function orgId(urn) {
  const id = urn.split(":").pop() || "";
  if (!/^\d+$/.test(id)) throw new SocialPublishError("validation", "LinkedIn organization id is missing.");
  return id;
}
async function listLinkedInOrganizations(accessToken, context) {
  const ctx = resolveSocialContext(context);
  const { data } = await requestJson(
    ctx,
    "LinkedIn pages",
    `${API3}/organizationAcls?q=roleAssignee&state=APPROVED&count=100`,
    { headers: liHeaders(accessToken) }
  );
  const urns = [
    ...new Set(
      (data.elements || []).filter((row2) => row2.state === "APPROVED" && row2.organization && POST_ROLES.has(String(row2.role))).map((row2) => String(row2.organization))
    )
  ];
  const out = [];
  for (const organizationUrn of urns) {
    const { data: org } = await requestJson(
      ctx,
      "LinkedIn page",
      `${API3}/organizations/${orgId(organizationUrn)}`,
      { headers: liHeaders(accessToken) }
    );
    out.push({ organizationUrn, name: org.localizedName || org.vanityName || organizationUrn });
  }
  return out;
}
function localizedGiven(value) {
  if (!(value == null ? void 0 : value.localized)) return "";
  return String(Object.values(value.localized)[0] || "").trim();
}
function linkedinMemberName(data) {
  const parts = [data.localizedFirstName, data.localizedLastName].map((p) => String(p || "").trim()).filter(Boolean);
  if (parts.length) return parts.join(" ");
  const fromLocalized = [localizedGiven(data.firstName), localizedGiven(data.lastName)].filter(Boolean).join(" ").trim();
  return fromLocalized || String(data.localizedName || "").trim() || String(data.vanityName || "").trim() || "LinkedIn";
}
function personUrn(id) {
  const raw = id.trim();
  return raw.startsWith("urn:li:person:") ? raw : `urn:li:person:${raw}`;
}
async function linkedinMember(accessToken, context) {
  const ctx = resolveSocialContext(context);
  const { data } = await requestJson(
    ctx,
    "LinkedIn member",
    "https://api.linkedin.com/v2/me?projection=(id,localizedFirstName,localizedLastName,vanityName)",
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );
  const id = String(data.id || "").trim();
  if (!id) throw new SocialPublishError("auth", "LinkedIn did not return the member id.");
  return { organizationUrn: personUrn(id), name: linkedinMemberName(data) };
}
async function linkedinBrandPageOptions(accessToken, context) {
  const orgs = await listLinkedInOrganizations(accessToken, context);
  return orgs.map((o) => ({ id: o.organizationUrn, label: o.name }));
}
function linkedinCommentaryWithLink(caption, linkUrl) {
  const text = String(caption || "").trimEnd();
  const link = String(linkUrl || "").trim();
  if (!link) return text;
  const bare2 = link.replace(/[?#].*$/, "");
  if (text.includes(link) || bare2 && text.includes(bare2)) return text;
  return text ? `${text}

${link}` : link;
}
function linkedinPostShape(post) {
  var _a;
  if ((_a = post.imageUrls) == null ? void 0 : _a.some((u) => String(u || "").trim())) return "image";
  if (String(post.linkUrl || "").trim()) return "article";
  return "text";
}
function articleTitle(post) {
  const line = post.caption.split("\n").map((part) => part.trim()).find(Boolean) || "";
  try {
    return (line || new URL(post.linkUrl || "").hostname).slice(0, 200);
  } catch (e) {
    return line.slice(0, 200) || "Update";
  }
}
function linkedinErrorClassifier(owner) {
  return (status, body) => {
    if (status >= 200 && status < 300) return null;
    const b = body && typeof body === "object" ? body : {};
    const code = typeof b.code === "string" && b.code ? b.code : b.serviceErrorCode != null ? String(b.serviceErrorCode) : "";
    const text = errorText(body) || `HTTP ${status}`;
    let hint = "";
    if (status === 401) hint = " LinkedIn rejected the connected token (revoked, expired or replaced). Reconnect LinkedIn for this brand.";
    else if (status === 403) hint = ` The connected login cannot post as ${owner || "this account"} (needs w_organization_social or w_member_social and a Page admin role). Reconnect LinkedIn as a Page admin.`;
    return { code: codeForStatus(status), message: `${status}${code ? ` ${code}` : ""}: ${text}.${hint}`.replace(/\.\./g, ".") };
  };
}
function linkedinOwnerUrn(author) {
  const owner = String(author || "").trim();
  if (!/^urn:li:(person|organization):[A-Za-z0-9_-]+$/.test(owner)) {
    throw new SocialPublishError("config", "LinkedIn is connected without a member or Page urn. Reconnect LinkedIn.");
  }
  return owner;
}
async function uploadImage(token, owner, url, ctx) {
  var _a, _b;
  const classify = linkedinErrorClassifier(owner);
  const { data } = await requestJson(
    ctx,
    "LinkedIn image",
    `${API3}/images?action=initializeUpload`,
    {
      method: "POST",
      headers: liHeaders(token, { "Content-Type": "application/json" }),
      body: JSON.stringify({ initializeUploadRequest: { owner } })
    },
    classify
  );
  const uploadUrl = (_a = data.value) == null ? void 0 : _a.uploadUrl;
  const image = (_b = data.value) == null ? void 0 : _b.image;
  if (!uploadUrl || !image) throw new SocialPublishError("platform", "LinkedIn did not return an image upload.");
  const bytes = await fetchMediaBytes(ctx, "LinkedIn image", url);
  await requestJson(ctx, "LinkedIn image upload", uploadUrl, {
    method: "PUT",
    headers: liHeaders(token, { "Content-Type": "application/octet-stream" }),
    body: bytes
  }, classify);
  return image;
}
function linkedinVideoScopeMissing(author, granted) {
  const list = (Array.isArray(granted) ? granted : String(granted || "").split(/[\s,]+/)).map((x) => String(x).trim()).filter(Boolean);
  if (!list.length) return "";
  const need = String(author || "").startsWith("urn:li:person:") ? "w_member_social" : "w_organization_social";
  return list.includes(need) ? "" : need;
}
var LINKEDIN_VIDEO_POLL = { attempts: 30, delayMs: 5e3 };
async function uploadLinkedInVideo(token, owner, url, context, poll = LINKEDIN_VIDEO_POLL) {
  var _a, _b, _c, _d, _e;
  const ctx = resolveSocialContext(context);
  const classify = linkedinErrorClassifier(owner);
  const bytes = await fetchMediaBytes(ctx, "LinkedIn video", url);
  const { data } = await requestJson(
    ctx,
    "LinkedIn video",
    `${API3}/videos?action=initializeUpload`,
    {
      method: "POST",
      headers: liHeaders(token, { "Content-Type": "application/json" }),
      body: JSON.stringify({ initializeUploadRequest: { owner, fileSizeBytes: bytes.byteLength, uploadCaptions: false, uploadThumbnail: false } })
    },
    classify
  );
  const video = (_a = data == null ? void 0 : data.value) == null ? void 0 : _a.video;
  const parts = ((_b = data == null ? void 0 : data.value) == null ? void 0 : _b.uploadInstructions) || [];
  if (!video || !parts.length) throw new SocialPublishError("platform", "LinkedIn did not return a video upload.");
  const etags = [];
  for (const [i, part] of parts.entries()) {
    const first = Number((_c = part.firstByte) != null ? _c : 0);
    const last = Number((_d = part.lastByte) != null ? _d : bytes.byteLength - 1);
    if (!part.uploadUrl || !Number.isFinite(first) || !Number.isFinite(last) || last < first) {
      throw new SocialPublishError("platform", `LinkedIn video upload part ${i + 1} has no URL or byte range.`);
    }
    const { headers } = await requestJson(
      ctx,
      `LinkedIn video part ${i + 1}/${parts.length}`,
      part.uploadUrl,
      { method: "PUT", headers: bearer(token, { "Content-Type": "application/octet-stream" }), body: bytes.slice(first, last + 1) },
      classify
    );
    const etag = headers.get("etag") || "";
    if (!etag) throw new SocialPublishError("platform", `LinkedIn video part ${i + 1} returned no ETag.`);
    etags.push(etag);
  }
  await requestJson(
    ctx,
    "LinkedIn video finalize",
    `${API3}/videos?action=finalizeUpload`,
    {
      method: "POST",
      headers: liHeaders(token, { "Content-Type": "application/json" }),
      body: JSON.stringify({ finalizeUploadRequest: { video, uploadToken: ((_e = data.value) == null ? void 0 : _e.uploadToken) || "", uploadedPartIds: etags } })
    },
    classify
  );
  for (let i = 0; i < poll.attempts; i++) {
    const { data: v } = await requestJson(
      ctx,
      "LinkedIn video status",
      `${API3}/videos/${encodeURIComponent(video)}`,
      { headers: liHeaders(token) },
      classify
    );
    const status = String((v == null ? void 0 : v.status) || "");
    if (status === "AVAILABLE") return video;
    if (status === "PROCESSING_FAILED") {
      throw new SocialPublishError("validation", `LinkedIn could not process the video: ${(v == null ? void 0 : v.processingFailureReason) || "no reason given"}.`);
    }
    if (i < poll.attempts - 1) await ctx.sleep(poll.delayMs);
  }
  return video;
}
function videoTitle(post) {
  const t = String(post.title || "").trim() || post.caption.split("\n").map((x) => x.trim()).find(Boolean) || "";
  return t.slice(0, 200);
}
function videoCover(post) {
  var _a;
  return String(post.thumbnailUrl || "").trim() || String(((_a = post.imageUrls) == null ? void 0 : _a.find((u) => String(u || "").trim())) || "");
}
var linkedinAdapter = {
  channel: "linkedin",
  async publish(post, creds, ctx) {
    const c = expectProvider(creds, "linkedin");
    const author = c.organizationUrn;
    if (!author.startsWith("urn:li:person:") && !author.startsWith("urn:li:organization:")) {
      throw new SocialPublishError("config", "LinkedIn is connected without a member.");
    }
    const warnings = [];
    let videoUrn = "";
    let image = post.imageUrls[0];
    if (post.videoUrl) {
      try {
        videoUrn = await uploadLinkedInVideo(c.accessToken, linkedinOwnerUrn(author), post.videoUrl, ctx);
      } catch (err) {
        const cover = videoCover(post);
        if (!(err instanceof SocialPublishError) || err.status !== 403 || !cover) throw err;
        image = cover;
        warnings.push(`LinkedIn refused the video upload (${err.message}). Posted the cover still with the link instead. Reconnect LinkedIn (needs ${author.startsWith("urn:li:person:") ? "w_member_social" : "w_organization_social"}) to post native video.`);
      }
    }
    const imageUrn = !videoUrn && image ? await uploadImage(c.accessToken, linkedinOwnerUrn(author), image, ctx) : "";
    const body = {
      author,
      commentary: post.caption,
      visibility: "PUBLIC",
      distribution: { feedDistribution: "MAIN_FEED", targetEntities: [], thirdPartyDistributionChannels: [] },
      lifecycleState: "PUBLISHED",
      isReshareDisabledByAuthor: false
    };
    if (videoUrn) {
      body.commentary = linkedinCommentaryWithLink(post.caption, post.linkUrl);
      body.content = { media: { id: videoUrn, title: videoTitle(post) } };
    } else if (imageUrn) {
      body.commentary = linkedinCommentaryWithLink(post.caption, post.linkUrl);
      body.content = { media: { id: imageUrn } };
    } else if (post.linkUrl) {
      body.content = {
        article: {
          source: post.linkUrl,
          title: articleTitle(post),
          description: post.caption.slice(0, 300)
        }
      };
    }
    const { headers } = await requestJson(ctx, "LinkedIn post", `${API3}/posts`, {
      method: "POST",
      headers: liHeaders(c.accessToken, { "Content-Type": "application/json" }),
      body: JSON.stringify(body)
    }, linkedinErrorClassifier(author));
    const externalId = headers.get("x-restli-id") || "";
    if (!externalId) throw new SocialPublishError("platform", "LinkedIn accepted the post but returned no id.");
    return __spreadValues(__spreadValues({
      externalId,
      url: `https://www.linkedin.com/feed/update/${encodeURIComponent(externalId)}`,
      visibility: "public"
    }, warnings.length ? { warnings } : {}), videoUrn ? { notes: [`native video ${videoUrn}`] } : {});
  },
  async remove(externalId, creds, ctx) {
    const c = expectProvider(creds, "linkedin");
    await requestJson(ctx, "LinkedIn delete", `${API3}/posts/${encodeURIComponent(externalId)}`, {
      method: "DELETE",
      headers: __spreadProps(__spreadValues({}, liHeaders(c.accessToken)), { "X-RestLi-Method": "DELETE" })
    });
  }
};

// src/scheduler.ts
var DEFAULT_SOCIAL_ADAPTERS = {
  facebook: facebookAdapter,
  instagram: instagramAdapter,
  youtube: youtubeAdapter,
  tiktok: tiktokAdapter,
  google_business: googleBusinessAdapter,
  linkedin: linkedinAdapter
};
function adapterFor(channel, adapters) {
  var _a, _b;
  const adapter = adapters[channel];
  if (!adapter) {
    const label2 = (_b = (_a = SOCIAL_CHANNEL_RULES[channel]) == null ? void 0 : _a.label) != null ? _b : channel;
    throw new SocialPublishError("config", `${label2} publishing is not available yet.`);
  }
  return adapter;
}
function withPublishUtm(post) {
  var _a, _b;
  if (!((_a = post.linkUrl) == null ? void 0 : _a.trim())) return post;
  try {
    const u = new URL(post.linkUrl);
    if (u.searchParams.has("utm_source")) return post;
  } catch (e) {
    return post;
  }
  return __spreadProps(__spreadValues({}, post), {
    linkUrl: withSocialUtm(post.linkUrl, {
      channel: post.channel,
      campaign: ((_b = post.topic) == null ? void 0 : _b.trim()) || "social",
      content: post.format
    })
  });
}
async function publishSocialPost(post, creds, opts = {}) {
  var _a, _b;
  assertSocialProductionEnabled("publishSocialPost");
  assertSocialPublishNotPaused("publishSocialPost");
  const reuse = opts.verifiedPass && opts.verifiedPass.contentVerified && opts.verifiedPass.versionHash === socialVersionHash(post);
  const gate = reuse ? opts.verifiedPass : await socialPublishGateVerified({ post, required: opts.requiredResults, mediaFetch: opts.mediaFetch });
  if (!gate.ok) throw new SocialPublishError("validation", publishBlockText(gate));
  const problems = validateSocialPost(post);
  if (problems.length) throw new SocialPublishError("validation", problems.join(" "));
  if (opts.creativeCheck !== false) {
    const creative = await publishCreativeProblems(post, (_a = opts.probeFetch) != null ? _a : fetch);
    if (creative.errors.length) {
      throw new SocialPublishError("validation", creative.errors.map((e) => e.message).join(" "));
    }
  }
  const adapters = (_b = opts.adapters) != null ? _b : DEFAULT_SOCIAL_ADAPTERS;
  try {
    const adapter = adapterFor(post.channel, adapters);
    const expected = SOCIAL_CHANNEL_RULES[post.channel].provider;
    if (creds.provider !== expected) {
      throw new SocialPublishError("config", `${SOCIAL_CHANNEL_RULES[post.channel].label} needs ${expected} credentials.`);
    }
    return await adapter.publish(withPublishUtm(post), creds, resolveSocialContext(opts));
  } catch (err) {
    throw normalizeSocialError(err);
  }
}
async function removeSocialPost(channel, externalId, creds, opts = {}) {
  var _a;
  const adapters = (_a = opts.adapters) != null ? _a : DEFAULT_SOCIAL_ADAPTERS;
  try {
    const adapter = adapterFor(channel, adapters);
    if (!adapter.remove) {
      throw new SocialPublishError("config", `${SOCIAL_CHANNEL_RULES[channel].label} posts cannot be deleted through the API. Delete it in the app.`);
    }
    await adapter.remove(externalId, creds, resolveSocialContext(opts));
  } catch (err) {
    throw normalizeSocialError(err);
  }
}
function brandFitHoldReason(post, rules) {
  if (!(rules == null ? void 0 : rules.brandKey)) return null;
  const hits = findOffBrandTerms([post.caption, post.title].filter(Boolean).join("\n"), rules);
  if (!hits.length) return null;
  return `Brand fit: the copy uses another brand's terms (${hits.map((h) => `${h.brand}: "${h.term}"`).join(", ")}). Rewrite it for this brand before it publishes.`;
}
var SOCIAL_RUN_BUDGET_MS = 18e4;
async function runDueSocialPosts(store, opts = {}) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
  const now = (_a = opts.now) != null ? _a : Date.now;
  const started = now();
  const budget = (_b = opts.budgetMs) != null ? _b : SOCIAL_RUN_BUDGET_MS;
  if (!socialProductionGate("publish run")) return { claimed: 0, published: [], failed: [], paused: true };
  let pastDue;
  if (store.reslotPastDue) {
    pastDue = await store.reslotPastDue({ now: new Date(now()), graceMs: SOCIAL_PAST_DUE_GRACE_MS }).catch((err) => ({
      reslotted: [],
      held: [],
      error: err instanceof Error ? err.message.slice(0, 300) : "reslot failed"
    }));
  }
  if (!socialPublishPauseGate("publish run")) return __spreadValues({ claimed: 0, published: [], failed: [], publishPaused: true }, pastDue ? { pastDue } : {});
  const due = await store.claimDue((_c = opts.limit) != null ? _c : 10);
  const summary = __spreadValues({ claimed: due.length, published: [], failed: [] }, pastDue ? { pastDue } : {});
  const alerted = /* @__PURE__ */ new Set();
  const holdWithAlert = async (id, failure2, reason, check) => {
    var _a2, _b2;
    if (opts.onHeld) {
      await opts.onHeld({ id, reason, check: check != null ? check : (_a2 = /\(([a-z.\-]+)\)/.exec(reason)) == null ? void 0 : _a2[1] });
      alerted.add(id);
    }
    await store.markFailed(id, failure2);
    ((_b2 = summary.held) != null ? _b2 : summary.held = []).push({ id, reason });
  };
  for (const [index, claimed] of due.entries()) {
    let post = claimed;
    if (index > 0 && now() - started >= budget || opts.deadlineAt && Date.now() >= opts.deadlineAt) {
      const rest = due.slice(index);
      summary.released = [];
      for (const left of rest) {
        if (store.release) await store.release(left.id);
        summary.released.push(left.id);
      }
      break;
    }
    if (post.scheduledAt && socialPastDueChannel(post.channel) && socialPostPastDue(post.scheduledAt, now())) {
      if (store.release) await store.release(post.id);
      const pd = (_d = summary.pastDue) != null ? _d : summary.pastDue = { reslotted: [], held: [] };
      ((_e = pd.notSent) != null ? _e : pd.notSent = []).push(post.id);
      continue;
    }
    const fix = (_f = opts.sendGateFix) == null ? void 0 : _f.call(opts, post);
    const sent = await gateBeforeSocialSend(__spreadProps(__spreadValues({
      load: async () => post
    }, fix || {}), {
      requiredResults: opts.requiredResults,
      mediaFetch: opts.mediaFetch,
      now: () => new Date(now()),
      deadlineAt: opts.deadlineAt,
      alert: async (info) => {
        if (!opts.onHeld) return;
        await opts.onHeld({ id: post.id, reason: info.reason, check: info.check });
        alerted.add(post.id);
      },
      hold: async (reason, block) => {
        var _a2;
        const failure2 = {
          message: reason,
          code: "validation",
          retryInMinutes: null,
          hold: { reason, flags: [{ field: block.check.startsWith("media") ? "media" : "caption", message: reason }], stage: "publish", at: new Date(now()).toISOString() },
          gateBlock: block
        };
        await store.markFailed(post.id, failure2);
        ((_a2 = summary.held) != null ? _a2 : summary.held = []).push({ id: post.id, reason });
      }
    }));
    if (!sent.ok) {
      if ("deferred" in sent && sent.deferred) {
        if (store.release) await store.release(post.id);
        ((_g = summary.released) != null ? _g : summary.released = []).push(post.id);
      }
      continue;
    }
    const gate = sent.pass;
    if (fix) post = __spreadValues(__spreadValues({}, post), sent.post);
    const check = prePublishCheck(post, { stage: "publish" });
    if (!check.ok) {
      const failure2 = {
        message: check.reason,
        code: "validation",
        retryInMinutes: null,
        hold: socialPrePublishHold(check, "publish", new Date(now()))
      };
      await holdWithAlert(post.id, failure2, check.reason);
      continue;
    }
    const offBrand = brandFitHoldReason(post, (_h = opts.brandFit) == null ? void 0 : _h.call(opts, post));
    if (offBrand) {
      const failure2 = {
        message: offBrand,
        code: "validation",
        retryInMinutes: null,
        hold: { reason: offBrand, flags: [{ field: "caption", message: offBrand }], stage: "publish", at: new Date(now()).toISOString() }
      };
      await holdWithAlert(post.id, failure2, offBrand);
      continue;
    }
    const mediaHold = opts.mediaCheck ? await opts.mediaCheck(post).catch(() => null) : null;
    if (mediaHold) {
      const failure2 = {
        message: mediaHold,
        code: "validation",
        retryInMinutes: null,
        hold: { reason: mediaHold, flags: [{ field: "media", message: mediaHold }], stage: "publish", at: new Date(now()).toISOString() }
      };
      await holdWithAlert(post.id, failure2, mediaHold);
      continue;
    }
    try {
      const creds = await store.resolveCredentials(post);
      if (!creds) {
        const label2 = (_j = (_i = SOCIAL_CHANNEL_RULES[post.channel]) == null ? void 0 : _i.label) != null ? _j : post.channel;
        throw new SocialPublishError("config", `Connect ${label2} in Staff, Social, then retry.`);
      }
      const result2 = await publishSocialPost(post, creds, __spreadProps(__spreadValues({}, opts), { verifiedPass: gate }));
      const proof = platformPostProof(result2);
      if (!proof.ok) {
        const message = `Not verified: ${proof.reason} Check the channel before sending again.`;
        await store.markFailed(post.id, { message, code: "platform", retryInMinutes: null, unverified: true });
        ((_k = summary.unverified) != null ? _k : summary.unverified = []).push({ id: post.id, reason: message });
        summary.failed.push({ id: post.id, code: "platform", error: message, retryInMinutes: null });
        continue;
      }
      await store.markPublished(post.id, withPlatformPostUrl(post.channel, result2));
      summary.published.push(post.id);
      for (const warning of (_l = result2.warnings) != null ? _l : []) ((_m = summary.warnings) != null ? _m : summary.warnings = []).push({ id: post.id, warning });
    } catch (err) {
      const e = normalizeSocialError(err);
      const failure2 = {
        message: e.message,
        code: e.code,
        retryInMinutes: socialRetryDelayMinutes(post.attempts, e.retryable),
        externalId: e.externalId
      };
      await store.markFailed(post.id, failure2);
      summary.failed.push({ id: post.id, code: e.code, error: e.message, retryInMinutes: failure2.retryInMinutes });
    }
  }
  if ((_n = summary.held) == null ? void 0 : _n.length) {
    if (opts.onHeld) {
      for (const h of summary.held) if (!alerted.has(h.id)) await opts.onHeld({ id: h.id, reason: h.reason, check: (_o = /\(([a-z.\-]+)\)/.exec(h.reason)) == null ? void 0 : _o[1] });
    } else if (!store.heldAlerts) {
      throw new SocialPublishError("config", `runDueSocialPosts held ${summary.held.length} post(s) but no Staff alert is wired (set store.heldAlerts for createSocialStore stores, or pass onHeld).`);
    }
  }
  return summary;
}

// src/adapters/google.ts
var TOKEN_URL = "https://oauth2.googleapis.com/token";
var GOOGLE_IDENTITY_SCOPES = [
  "openid",
  "https://www.googleapis.com/auth/userinfo.email"
];
var googleTokenClassify = (status, body) => {
  const err = body == null ? void 0 : body.error;
  if (typeof err !== "string") return null;
  const b = body;
  const description = typeof b.error_description === "string" ? b.error_description : "";
  const subtype = typeof b.error_subtype === "string" && b.error_subtype ? ` (subtype ${b.error_subtype})` : "";
  const message = description ? `${description} [${err}]${subtype}` : `${err}${subtype}`;
  if (err === "invalid_grant" || err === "invalid_client" || err === "unauthorized_client") return { code: "auth", message };
  return { code: status >= 500 ? "transient" : "platform", message };
};
function googlePrompt(consent) {
  return consent ? "select_account consent" : "select_account";
}
function googleConsentNeeded(input) {
  return Boolean(input.forceConsent) || !input.storedRefreshToken;
}
function reuseGoogleRefreshToken(input) {
  if (input.returned) return input.returned;
  const who = String(input.googleAccount || "").trim().toLowerCase();
  if (!who) return null;
  const hit = input.stored.find((s) => s.refreshToken && String(s.googleAccount || "").trim().toLowerCase() === who);
  return (hit == null ? void 0 : hit.refreshToken) || null;
}
var GoogleConsentRequiredError = class extends Error {
  constructor(message = "Google did not return a refresh token for this account. Asking Google for consent once.") {
    super(message);
    this.consentRequired = true;
    this.name = "GoogleConsentRequiredError";
  }
};
function isGoogleConsentRequired(err) {
  return Boolean(err && typeof err === "object" && err.consentRequired === true);
}
function googleOAuthUrl(app, opts) {
  var _a;
  const scopes = [.../* @__PURE__ */ new Set([...GOOGLE_IDENTITY_SCOPES, ...opts.scopes])];
  const params = new URLSearchParams({
    client_id: app.clientId,
    redirect_uri: opts.redirectUri,
    response_type: "code",
    scope: scopes.join(" "),
    access_type: "offline",
    include_granted_scopes: "true",
    prompt: googlePrompt((_a = opts.consent) != null ? _a : true),
    state: opts.state
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
}
async function fetchGoogleUserEmail(accessToken) {
  const res = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
    headers: { authorization: `Bearer ${accessToken}` }
  });
  if (!res.ok) return "";
  const json = await res.json().catch(() => ({}));
  return String(json.email || "").trim().toLowerCase();
}
function toTokens2(t) {
  return {
    accessToken: String(t.access_token || ""),
    refreshToken: t.refresh_token || void 0,
    expiresIn: typeof t.expires_in === "number" ? t.expires_in : void 0,
    scope: t.scope || void 0
  };
}
async function exchangeGoogleCode(app, opts, context) {
  const ctx = resolveSocialContext(context);
  const { data } = await requestJson(
    ctx,
    "Google token exchange",
    TOKEN_URL,
    {
      method: "POST",
      body: new URLSearchParams({
        code: opts.code,
        client_id: app.clientId,
        client_secret: app.clientSecret,
        redirect_uri: opts.redirectUri,
        grant_type: "authorization_code"
      })
    },
    googleTokenClassify
  );
  return toTokens2(data);
}
async function refreshGoogleAccessToken(app, refreshToken, context) {
  const ctx = resolveSocialContext(context);
  const { data } = await requestJson(
    ctx,
    "Google token refresh",
    TOKEN_URL,
    {
      method: "POST",
      body: new URLSearchParams({
        client_id: app.clientId,
        client_secret: app.clientSecret,
        refresh_token: refreshToken,
        grant_type: "refresh_token"
      })
    },
    googleTokenClassify
  );
  return toTokens2(data);
}

// src/social-log.ts
var SOCIAL_LOG_BODY_MAX = 300;
var FAILURE_OUTCOMES = /* @__PURE__ */ new Set(["failed", "auth", "transient", "degraded", "revoked"]);
function isSocialLogFailure(outcome) {
  return FAILURE_OUTCOMES.has(outcome);
}
var SECRET_KEYS = "access_token|refresh_token|id_token|input_token|fb_exchange_token|client_secret|appsecret_proof|app_secret|api_key|apikey|token|password|secret|signature";
var QUERY_SECRET_KEYS = `${SECRET_KEYS}|code|sig|key`;
function redactSecrets(text, secrets = []) {
  let out = String(text != null ? text : "");
  for (const s of secrets) {
    const v = String(s || "").trim();
    if (v.length >= 6) out = out.split(v).join("[redacted]");
  }
  return out.replace(/\b(Bearer|OAuth|Basic)\s+[A-Za-z0-9._~+/=|-]+/gi, "$1 [redacted]").replace(new RegExp(`([?&#\\s,;]|^)(${QUERY_SECRET_KEYS})=([^&\\s"',;]+)`, "gi"), "$1$2=[redacted]").replace(
    new RegExp(`((?:%3F|%26|%23|%20|[?&#\\s,;=]|^)(?:${QUERY_SECRET_KEYS}))%3D((?:(?!%26|%23|%3B)[^&\\s"',;])+)`, "gi"),
    "$1%3D[redacted]"
  ).replace(
    new RegExp(`("(?:${SECRET_KEYS}|accessToken|refreshToken|pageAccessToken|userAccessToken|clientSecret)"\\s*:\\s*)"[^"]*"`, "gi"),
    '$1"[redacted]"'
  ).replace(/EAA[A-Za-z0-9]{20,}/g, "[redacted]").replace(/\b(?:act|rft)\.[A-Za-z0-9!*._~-]{20,}/g, "[redacted]").replace(/ya29\.[A-Za-z0-9._-]{10,}/g, "[redacted]").replace(/\b1\/\/[A-Za-z0-9._-]{10,}/g, "[redacted]").replace(/\b1%2F%2F[A-Za-z0-9._-]{10,}/gi, "[redacted]").replace(/\bAQ[A-Za-z0-9_-]{40,}/g, "[redacted]").replace(/\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g, "[redacted]").replace(/\b\d{8,20}\|[A-Za-z0-9_-]{16,}/g, "[redacted]");
}
function redactProviderBody(body, secrets = [], max = SOCIAL_LOG_BODY_MAX) {
  if (body == null || body === "") return "";
  let text;
  if (typeof body === "string") text = body;
  else if (body instanceof Error) text = body.message;
  else {
    try {
      text = JSON.stringify(body);
    } catch (e) {
      text = String(body);
    }
  }
  const clean2 = redactSecrets(text.replace(/\s+/g, " ").trim(), secrets);
  return clean2.length > max ? clean2.slice(0, max) : clean2;
}
function socialLogLine(entry, opts = {}) {
  var _a, _b;
  const secrets = (_a = opts.secrets) != null ? _a : [];
  const s = (v) => v == null ? void 0 : redactSecrets(String(v), secrets).slice(0, 200);
  const line = {
    tag: "social.event",
    at: new Date((_b = opts.now) != null ? _b : Date.now()).toISOString(),
    event: entry.event,
    brand: s(entry.brand) || "",
    network: s(entry.network) || "",
    outcome: entry.outcome
  };
  if (entry.workspace) line.workspace = s(entry.workspace);
  if (entry.accountLabel) line.accountLabel = s(entry.accountLabel);
  if (entry.accountUrn) line.accountUrn = s(entry.accountUrn);
  if (entry.pageId) line.pageId = s(entry.pageId);
  if (entry.httpStatus != null && Number.isFinite(Number(entry.httpStatus))) line.httpStatus = Number(entry.httpStatus);
  if (entry.providerCode != null && entry.providerCode !== "") {
    line.providerCode = redactSecrets(String(entry.providerCode), secrets).slice(0, 80);
  }
  const body = redactProviderBody(entry.providerBody, secrets);
  if (body) line.providerBody = body;
  if (entry.postId) line.postId = s(entry.postId);
  if (entry.attempt != null && Number.isFinite(entry.attempt)) line.attempt = entry.attempt;
  if (entry.message) line.message = redactProviderBody(entry.message, secrets);
  return line;
}
var consoleSink = {
  info: (line) => console.info(line),
  error: (line) => console.error(line)
};
function logSocialEvent(entry, opts = {}) {
  var _a;
  const line = socialLogLine(entry, opts);
  try {
    const text = JSON.stringify(line);
    const sink = (_a = opts.sink) != null ? _a : consoleSink;
    if (isSocialLogFailure(line.outcome)) sink.error(text);
    else sink.info(text);
  } catch (e) {
  }
  return line;
}

// src/token-probe.ts
var DEFAULT_TIMEOUT_MS = 15e3;
var META_TRANSIENT_CODES = /* @__PURE__ */ new Set([1, 2, 4, 17, 32, 341, 613]);
var TIKTOK_AUTH_CODES = /* @__PURE__ */ new Set(["access_token_invalid", "invalid_grant", "token_expired"]);
var TIKTOK_TRANSIENT_CODES = /* @__PURE__ */ new Set(["rate_limit_exceeded", "internal_error", "server_error"]);
var LABELS2 = {
  linkedin: "LinkedIn",
  facebook: "Facebook",
  instagram: "Instagram",
  meta: "Meta",
  youtube: "YouTube",
  google_business: "Google Business",
  tiktok: "TikTok"
};
function labelFor(network) {
  return LABELS2[network] || network;
}
async function call(network, url, init, opts, secrets) {
  var _a, _b;
  const fetchImpl = (_a = opts.fetch) != null ? _a : ((input, i) => globalThis.fetch(input, i));
  let res;
  try {
    res = await fetchImpl(url, __spreadProps(__spreadValues({}, init), { signal: AbortSignal.timeout((_b = opts.timeoutMs) != null ? _b : DEFAULT_TIMEOUT_MS) }));
  } catch (err) {
    const name = err instanceof Error ? err.name : "";
    const what = name === "TimeoutError" || name === "AbortError" ? "timed out" : "network error";
    return result(network, "transient", {
      message: `${labelFor(network)} check ${what}: ${redactSecrets(err instanceof Error ? err.message : String(err), secrets).slice(0, 160)}`
    });
  }
  const text = await res.text().catch(() => "");
  let body = null;
  if (text) {
    try {
      body = JSON.parse(text);
    } catch (e) {
      body = text;
    }
  }
  return { status: res.status, body, text };
}
function isResult(v) {
  return v.outcome !== void 0;
}
function result(network, outcome, fields = {}) {
  var _a, _b, _c, _d, _e, _f;
  return __spreadValues(__spreadValues(__spreadValues({
    network,
    outcome,
    httpStatus: (_a = fields.httpStatus) != null ? _a : null,
    providerCode: (_b = fields.providerCode) != null ? _b : null,
    providerSubcode: (_c = fields.providerSubcode) != null ? _c : null,
    providerBody: (_d = fields.providerBody) != null ? _d : "",
    message: (_e = fields.message) != null ? _e : "",
    expiresAt: (_f = fields.expiresAt) != null ? _f : null
  }, fields.scopes ? { scopes: fields.scopes } : {}), fields.orgUrns ? { orgUrns: fields.orgUrns } : {}), fields.tokens ? { tokens: fields.tokens } : {});
}
function probeOutcomeForStatus(status) {
  if (status === 401) return "auth";
  if (status === 429 || status >= 500) return "transient";
  return "unknown";
}
function failure(network, outcome, raw, code, detail, secrets, extra = {}) {
  var _a;
  const reason = redactSecrets(detail || `HTTP ${raw.status}`, secrets).replace(/\s+/g, " ").trim().slice(0, 240);
  const tail = outcome === "auth" ? " Reconnect." : outcome === "transient" ? " Will retry next run." : "";
  return result(network, outcome, __spreadValues({
    httpStatus: raw.status,
    providerCode: code,
    providerBody: redactProviderBody((_a = raw.body) != null ? _a : raw.text, secrets),
    message: `${labelFor(network)} ${raw.status}${code ? ` ${code}` : ""}: ${reason}.${tail}`.replace(/\.\./g, ".")
  }, extra));
}
var LINKEDIN_AUTH_CODES = /^(REVOKED_ACCESS_TOKEN|EXPIRED_ACCESS_TOKEN|INVALID_ACCESS_TOKEN|AUTHENTICATION_FAILED|65600|65601|65602)$/;
function linkedinBody(raw) {
  return raw.body && typeof raw.body === "object" ? raw.body : {};
}
function linkedinCode(b) {
  return b.code ? String(b.code) : b.serviceErrorCode != null ? String(b.serviceErrorCode) : null;
}
async function probeLinkedInToken(opts) {
  const network = "linkedin";
  const secrets = [opts.accessToken];
  if (!opts.accessToken) return result(network, "auth", { message: "LinkedIn: no access token stored. Reconnect." });
  const org = opts.kind === "org";
  const url = org ? "https://api.linkedin.com/v2/organizationAcls?q=roleAssignee&state=APPROVED&count=100" : "https://api.linkedin.com/v2/me?projection=(id)";
  const raw = await call(network, url, {
    method: "GET",
    headers: { Authorization: `Bearer ${opts.accessToken}`, "X-Restli-Protocol-Version": "2.0.0" }
  }, opts, secrets);
  if (isResult(raw)) return raw;
  const b = linkedinBody(raw);
  if (raw.status >= 200 && raw.status < 300) {
    const orgUrns = org ? [...new Set((b.elements || []).filter((e) => e.organization && (!e.state || e.state === "APPROVED")).map((e) => String(e.organization)))] : void 0;
    const owner = String(opts.ownerUrn || "").trim();
    if (owner.startsWith("urn:li:organization:") || owner.startsWith("urn:li:person:")) {
      const image = await probeLinkedInImageUpload(__spreadProps(__spreadValues({}, opts), { ownerUrn: owner }));
      if (image.outcome !== "ok") return orgUrns ? __spreadProps(__spreadValues({}, image), { orgUrns }) : image;
    }
    return result(network, "ok", __spreadValues({ httpStatus: raw.status }, orgUrns ? { orgUrns } : {}));
  }
  const code = linkedinCode(b);
  let outcome = probeOutcomeForStatus(raw.status);
  if (LINKEDIN_AUTH_CODES.test(code || "")) outcome = "auth";
  return failure(network, outcome, raw, code, b.message || "", secrets);
}
async function introspectLinkedInToken(opts) {
  var _a, _b;
  const secrets = [opts.accessToken, opts.app.clientSecret];
  const blank = (message, httpStatus = null) => ({ state: "unknown", scopes: [], httpStatus, expiresAt: null, message });
  if (!opts.accessToken || !((_a = opts.app) == null ? void 0 : _a.clientId) || !((_b = opts.app) == null ? void 0 : _b.clientSecret)) return blank("LinkedIn introspection skipped: no token or app credentials.");
  const raw = await call("linkedin", "https://www.linkedin.com/oauth/v2/introspectToken", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: opts.app.clientId, client_secret: opts.app.clientSecret, token: opts.accessToken }).toString()
  }, opts, secrets);
  if (isResult(raw)) return blank(raw.message);
  if (raw.status < 200 || raw.status >= 300) return blank(`LinkedIn introspection HTTP ${raw.status}.`, raw.status);
  const b = raw.body && typeof raw.body === "object" ? raw.body : {};
  const scopes = String(b.scope || "").split(/[\s,]+/).map((x) => x.trim()).filter(Boolean);
  const expiresAt = typeof b.expires_at === "number" && b.expires_at > 0 ? new Date(b.expires_at * 1e3).toISOString() : null;
  const status = String(b.status || "").toLowerCase();
  if (status === "revoked" || status === "expired") {
    return { state: status, scopes, httpStatus: raw.status, expiresAt, message: `LinkedIn says this token is ${status}.` };
  }
  if (b.active === true) return { state: "active", scopes, httpStatus: raw.status, expiresAt, message: "" };
  return { state: "unknown", scopes, httpStatus: raw.status, expiresAt, message: "LinkedIn introspection gave no definitive status." };
}
var LINKEDIN_SCOPE_DRIFT_CODE = "SCOPE_DRIFT";
function linkedinScopeDriftFields(drift) {
  const parts = [drift.missing.length ? `missing ${drift.missing.join(" ")}` : "", drift.extra.length ? `extra ${drift.extra.join(" ")}` : ""].filter(Boolean);
  return {
    providerCode: LINKEDIN_SCOPE_DRIFT_CODE,
    message: `LinkedIn token works but its permission set differs from the shared hskrgco set (${parts.join("; ")}). Some connect path asks for a different set, so each connect there or here revokes the other tokens on the app (PLAT-546). Reconnect this account once from Staff (shared set) and find the connect path that asked for the other set.`
  };
}
function linkedinMissingPostingScopes(kind, scopes) {
  const need = kind === "member" ? ["r_basicprofile", "w_member_social"] : ["w_organization_social"];
  const have = new Set(scopes);
  return need.filter((s) => !have.has(s));
}
async function probeLinkedInTokenWithIntrospection(opts) {
  var _a;
  if (opts.app && opts.accessToken) {
    const intro = await introspectLinkedInToken(__spreadProps(__spreadValues({}, opts), { app: opts.app }));
    if (intro.state === "revoked" || intro.state === "expired") {
      const cause = intro.state === "revoked" ? " A connect on the same LinkedIn app with a different permission set, or a sign-out on LinkedIn, revokes older tokens (PLAT-546)." : "";
      return result("linkedin", "auth", {
        httpStatus: intro.httpStatus,
        providerCode: intro.state.toUpperCase(),
        message: `LinkedIn token ${intro.state} (introspection).${cause} Reconnect.`,
        expiresAt: intro.expiresAt,
        scopes: intro.scopes
      });
    }
    if (intro.state === "active") {
      const missing = linkedinMissingPostingScopes(opts.kind === "member" ? "member" : "org", intro.scopes);
      if (intro.scopes.length && missing.length) {
        return result("linkedin", "unknown", {
          httpStatus: intro.httpStatus,
          providerCode: "MISSING_SCOPE",
          message: `LinkedIn token is active but lacks ${missing.join(", ")} (granted: ${intro.scopes.join(" ")}). Posts will fail until a reconnect with the shared hskrgco permission set.`,
          expiresAt: intro.expiresAt,
          scopes: intro.scopes
        });
      }
      const probe = await probeLinkedInToken(opts);
      const merged = __spreadValues(__spreadProps(__spreadValues({}, probe), { expiresAt: (_a = probe.expiresAt) != null ? _a : intro.expiresAt }), intro.scopes.length ? { scopes: intro.scopes } : {});
      if (merged.outcome === "ok" && opts.sharedApp && intro.scopes.length) {
        const drift = linkedinScopeDrift(intro.scopes);
        if (!drift.matches) return result("linkedin", "unknown", __spreadValues(__spreadProps(__spreadValues({}, linkedinScopeDriftFields(drift)), { httpStatus: merged.httpStatus, expiresAt: merged.expiresAt, scopes: intro.scopes }), merged.orgUrns ? { orgUrns: merged.orgUrns } : {}));
      }
      return merged;
    }
  }
  return probeLinkedInToken(opts);
}
async function verifyMetaPageAlias(opts) {
  const pinned = String(opts.pinned || "").trim();
  const actual = String(opts.actual || "").trim();
  const base = { pinned, actual, pinnedPage: null, actualPage: null };
  if (!opts.accessToken || !pinned || !actual) return __spreadProps(__spreadValues({}, base), { state: "unresolved", message: "Page alias check skipped: no token or id." });
  if (pinned === actual) return __spreadProps(__spreadValues({}, base), { state: "same", message: "" });
  const secrets = [opts.accessToken];
  const look = async (id) => {
    var _a;
    if (!/^\d+$/.test(id)) return `id ${id} is not numeric`;
    const url = `https://graph.facebook.com/${opts.graphVersion || META_GRAPH_VERSION}/${id}?fields=id,name`;
    const raw = await call("facebook", url, { method: "GET", headers: { Authorization: `Bearer ${opts.accessToken}` } }, opts, secrets);
    if (isResult(raw)) return raw.message;
    const b = raw.body && typeof raw.body === "object" ? raw.body : {};
    if (raw.status >= 200 && raw.status < 300 && b.id) return { id: String(b.id), name: String(b.name || "") };
    return redactSecrets(`HTTP ${raw.status}${((_a = b.error) == null ? void 0 : _a.message) ? `: ${b.error.message}` : ""}`, secrets).slice(0, 200);
  };
  const [p, a] = [await look(pinned), await look(actual)];
  const pinnedPage = typeof p === "string" ? null : p;
  const actualPage = typeof a === "string" ? null : a;
  if (!pinnedPage || !actualPage) {
    const why = [typeof p === "string" ? `${pinned}: ${p}` : "", typeof a === "string" ? `${actual}: ${a}` : ""].filter(Boolean).join("; ");
    return { pinned, actual, pinnedPage, actualPage, state: "unresolved", message: `Page alias check could not resolve ${why}.` };
  }
  if (pinnedPage.id === actualPage.id || pinnedPage.id === actual || actualPage.id === pinned) {
    return { pinned, actual, pinnedPage, actualPage, state: "same", message: `${actual} and ${pinned} are the same Page (${actualPage.name || pinnedPage.name}).` };
  }
  return {
    pinned,
    actual,
    pinnedPage,
    actualPage,
    state: "different",
    message: `WRONG PAGE: connected Page ${actual} (${actualPage.name}) is not the pinned Page ${pinned} (${pinnedPage.name}). Reconnect and pick the pinned Page.`
  };
}
async function probeLinkedInImageUpload(opts) {
  var _a, _b, _c;
  const network = "linkedin";
  const secrets = [opts.accessToken];
  if (!opts.accessToken) return result(network, "auth", { message: "LinkedIn: no access token stored. Reconnect." });
  const raw = await call(network, "https://api.linkedin.com/rest/images?action=initializeUpload", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${opts.accessToken}`,
      "X-Restli-Protocol-Version": "2.0.0",
      "LinkedIn-Version": LINKEDIN_API_VERSION,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ initializeUploadRequest: { owner: opts.ownerUrn } })
  }, opts, secrets);
  if (isResult(raw)) return __spreadProps(__spreadValues({}, raw), { message: raw.message.replace(/^LinkedIn check/, "LinkedIn image upload check") });
  const b = linkedinBody(raw);
  if (raw.status >= 200 && raw.status < 300) {
    if (((_a = b.value) == null ? void 0 : _a.uploadUrl) && ((_b = b.value) == null ? void 0 : _b.image)) return result(network, "ok", { httpStatus: raw.status });
    return result(network, "unknown", {
      httpStatus: raw.status,
      providerBody: redactProviderBody((_c = raw.body) != null ? _c : raw.text, secrets),
      message: "LinkedIn image upload check: LinkedIn answered without an upload url."
    });
  }
  const code = linkedinCode(b);
  let outcome = probeOutcomeForStatus(raw.status);
  if (raw.status === 403 || LINKEDIN_AUTH_CODES.test(code || "")) outcome = "auth";
  const detail = b.message || "";
  const hint = raw.status === 403 ? ` The token cannot upload images as ${opts.ownerUrn} (needs w_organization_social or w_member_social and a Page admin role)` : raw.status === 401 ? " LinkedIn rejected the stored token for the image step" : "";
  const r = failure(network, outcome, raw, code, `${detail || `HTTP ${raw.status}`}.${hint}`, secrets);
  return __spreadProps(__spreadValues({}, r), { message: `LinkedIn image upload check: ${r.message}` });
}
async function probeMetaToken(opts) {
  const network = opts.network || "facebook";
  if (!opts.accessToken) return result(network, "auth", { message: `${labelFor(network)}: no access token stored. Reconnect.` });
  const creds = opts.app ? { clientId: opts.app.appId, clientSecret: opts.app.appSecret } : opts.appKey ? resolveAppCredentials(opts.appKey, opts.env) : null;
  if (!creds) return result(network, "config", { message: "Meta app credentials are not configured on this deploy." });
  const appToken = `${creds.clientId}|${creds.clientSecret}`;
  const secrets = [opts.accessToken, appToken, creds.clientSecret];
  const v = opts.graphVersion || META_GRAPH_VERSION;
  const url = `https://graph.facebook.com/${v}/debug_token?input_token=${encodeURIComponent(opts.accessToken)}&access_token=${encodeURIComponent(appToken)}`;
  const raw = await call(network, url, { method: "GET" }, opts, secrets);
  if (isResult(raw)) return raw;
  const body = raw.body && typeof raw.body === "object" ? raw.body : {};
  const describe = (e) => [(e == null ? void 0 : e.error_subcode) != null ? `subcode ${e.error_subcode}` : "", (e == null ? void 0 : e.message) || ""].filter(Boolean).join(". ");
  if (raw.status < 200 || raw.status >= 300 || body.error) {
    const e = body.error;
    const code = (e == null ? void 0 : e.code) != null ? String(e.code) : null;
    let outcome = probeOutcomeForStatus(raw.status);
    if ((e == null ? void 0 : e.is_transient) || (e == null ? void 0 : e.code) != null && META_TRANSIENT_CODES.has(Number(e.code))) outcome = "transient";
    else if (outcome === "auth" || isMetaAuthErrorCode(e == null ? void 0 : e.code)) outcome = "config";
    return failure(network, outcome, raw, code ? `code ${code}` : null, describe(e) || "Meta token check failed", secrets);
  }
  const data = body.data;
  if (!data || data.is_valid !== true) {
    const e = data == null ? void 0 : data.error;
    const code = (e == null ? void 0 : e.code) != null ? String(e.code) : null;
    return failure(network, "auth", raw, code ? `code ${code}` : null, describe(e) || "Meta says this token is no longer valid", secrets);
  }
  const expiresAt = data.expires_at ? new Date(data.expires_at * 1e3).toISOString() : null;
  return result(network, "ok", { httpStatus: raw.status, expiresAt, scopes: Array.isArray(data.scopes) ? data.scopes : void 0 });
}
async function checkMetaPageToken(opts) {
  const probe = await probeMetaToken({ appKey: opts.appKey, accessToken: opts.accessToken, fetch: opts.fetch, env: opts.env });
  const health = probeHealth(probe, opts.now);
  return { health, expiresAt: probe.expiresAt, lastError: probe.outcome === "ok" ? "" : probe.message };
}
var GOOGLE_INVALID_GRANT_HINT = "If this repeats about 7 days after each connect, the Google Cloud project for this client is in Testing: publish it (Google Auth Platform > Audience > Publish app). Otherwise check myaccount.google.com/permissions for a removed grant.";
async function probeGoogleToken(opts) {
  var _a, _b, _c;
  const network = opts.network || "youtube";
  const secrets = [opts.refreshToken || "", opts.accessToken || "", ((_a = opts.app) == null ? void 0 : _a.clientSecret) || ""].filter(Boolean);
  if (opts.refreshToken) {
    if (!opts.app) return result(network, "config", { message: "Google app credentials are not configured on this deploy." });
    const raw2 = await call(network, "https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: opts.app.clientId,
        client_secret: opts.app.clientSecret,
        refresh_token: opts.refreshToken,
        grant_type: "refresh_token"
      }).toString()
    }, opts, secrets);
    if (isResult(raw2)) return raw2;
    const b2 = raw2.body && typeof raw2.body === "object" ? raw2.body : {};
    if (raw2.status >= 200 && raw2.status < 300 && b2.access_token) {
      const now = (_b = opts.now) != null ? _b : Date.now();
      return result(network, "ok", {
        httpStatus: raw2.status,
        expiresAt: b2.expires_in ? new Date(now + b2.expires_in * 1e3).toISOString() : null,
        scopes: b2.scope ? b2.scope.split(/\s+/).filter(Boolean) : void 0,
        tokens: { accessToken: b2.access_token, refreshToken: b2.refresh_token, expiresIn: b2.expires_in }
      });
    }
    const code2 = b2.error ? String(b2.error) : null;
    let outcome2 = probeOutcomeForStatus(raw2.status);
    if (code2 === "invalid_grant") outcome2 = "auth";
    else if (code2 === "invalid_client" || code2 === "unauthorized_client") outcome2 = "config";
    else if (outcome2 === "auth") outcome2 = "unknown";
    const detail = [b2.error_description, b2.error_subtype ? `subtype ${b2.error_subtype}` : ""].filter(Boolean).join("; ");
    const out = failure(network, outcome2, raw2, code2, detail || "Google token refresh failed", secrets, { providerSubcode: b2.error_subtype || null });
    if (code2 === "invalid_grant") out.message = `${out.message} ${GOOGLE_INVALID_GRANT_HINT}`;
    return out;
  }
  if (!opts.accessToken) return result(network, "auth", { message: `${labelFor(network)}: no token stored. Reconnect.` });
  const raw = await call(network, `https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(opts.accessToken)}`, { method: "GET" }, opts, secrets);
  if (isResult(raw)) return raw;
  const b = raw.body && typeof raw.body === "object" ? raw.body : {};
  if (raw.status >= 200 && raw.status < 300 && !b.error) {
    const sec = Number(b.expires_in);
    const now = (_c = opts.now) != null ? _c : Date.now();
    return result(network, "ok", {
      httpStatus: raw.status,
      expiresAt: Number.isFinite(sec) && sec > 0 ? new Date(now + sec * 1e3).toISOString() : null,
      scopes: b.scope ? b.scope.split(/\s+/).filter(Boolean) : void 0
    });
  }
  const code = b.error ? String(b.error) : null;
  let outcome = probeOutcomeForStatus(raw.status);
  if (raw.status === 400 && (code === "invalid_token" || code === "invalid_request")) outcome = "auth";
  return failure(network, outcome, raw, code, b.error_description || "Google token check failed", secrets);
}
async function probeTikTokToken(opts) {
  var _a, _b;
  const network = "tiktok";
  const secrets = [opts.accessToken];
  if (!opts.accessToken) return result(network, "auth", { message: "TikTok: no access token stored. Reconnect." });
  const raw = await call(network, "https://open.tiktokapis.com/v2/post/publish/creator_info/query/", {
    method: "POST",
    headers: { Authorization: `Bearer ${opts.accessToken}`, "Content-Type": "application/json; charset=UTF-8" },
    body: "{}"
  }, opts, secrets);
  if (isResult(raw)) return raw;
  const b = raw.body && typeof raw.body === "object" ? raw.body : {};
  const code = ((_a = b.error) == null ? void 0 : _a.code) ? String(b.error.code) : null;
  if (raw.status >= 200 && raw.status < 300 && (!code || code === "ok")) return result(network, "ok", { httpStatus: raw.status });
  let outcome = probeOutcomeForStatus(raw.status);
  if (code && TIKTOK_AUTH_CODES.has(code)) outcome = "auth";
  else if (code && TIKTOK_TRANSIENT_CODES.has(code)) outcome = "transient";
  return failure(network, outcome, raw, code, ((_b = b.error) == null ? void 0 : _b.message) || "", secrets);
}
async function probeSocialToken(input) {
  const n = String(input.network || "").toLowerCase();
  const common = { fetch: input.fetch, timeoutMs: input.timeoutMs, now: input.now };
  if (n === "facebook" || n === "instagram" || n === "meta") {
    return probeMetaToken(__spreadProps(__spreadValues({}, common), { network: n === "meta" ? "facebook" : n, accessToken: input.accessToken || "", appKey: input.appKey, app: input.metaApp, env: input.env }));
  }
  if (n === "linkedin") {
    const app = input.linkedinApp !== void 0 ? input.linkedinApp : input.appKey ? resolveAppCredentials(input.appKey, input.env) : null;
    return probeLinkedInTokenWithIntrospection(__spreadProps(__spreadValues({}, common), {
      accessToken: input.accessToken || "",
      kind: input.linkedinKind,
      ownerUrn: input.linkedinOwnerUrn,
      app: app ? { clientId: app.clientId, clientSecret: app.clientSecret } : null,
      // PLAT-546: only the shared hskrgco app (linkedin_main) must carry exactly the shared set; a
      // tenant's own LinkedIn app may ask for its own.
      sharedApp: input.appKey === "linkedin_main"
    }));
  }
  if (n === "youtube" || n === "google_business" || n === "gbp") {
    const app = input.googleApp || (input.appKey ? (() => {
      const c = resolveAppCredentials(input.appKey, input.env);
      return c ? { clientId: c.clientId, clientSecret: c.clientSecret } : void 0;
    })() : void 0);
    return probeGoogleToken(__spreadProps(__spreadValues({}, common), { network: n === "youtube" ? "youtube" : "google_business", refreshToken: input.refreshToken, accessToken: input.accessToken, app }));
  }
  if (n === "tiktok") return probeTikTokToken(__spreadProps(__spreadValues({}, common), { accessToken: input.accessToken || "" }));
  return result(n, "unknown", { message: `No token probe for ${n}.` });
}
function probeHealth(probe, now = Date.now()) {
  if (probe.outcome === "auth") return "revoked";
  if (probe.outcome !== "ok") return "degraded";
  if (probe.network === "youtube" || probe.network === "google_business") return "ok";
  return healthFromExpiresAt(probe.expiresAt, now, { windowMs: expiringWindowMs({ network: probe.network }) });
}
function applyProbeResult(prev, probe, now = Date.now()) {
  const at = new Date(now).toISOString();
  const prevStatus = String(prev.status || "connected");
  const prevHealth = String(prev.health || "ok");
  const wasBad = prevStatus === "error" || ["revoked", "error", "expired", "degraded"].includes(prevHealth);
  if (probe.outcome === "ok") {
    return {
      status: "connected",
      health: probeHealth(probe, now),
      lastError: null,
      lastErrorAt: null,
      lastErrorHttp: null,
      lastOkAt: at,
      recovered: wasBad,
      newlyRevoked: false,
      outcome: "ok"
    };
  }
  const lastError = (probe.message || `${labelFor(probe.network)} check failed.`).slice(0, 500);
  if (probe.outcome === "auth") {
    return {
      status: "error",
      health: "revoked",
      lastError,
      lastErrorAt: at,
      lastErrorHttp: probe.httpStatus,
      lastOkAt: null,
      recovered: false,
      newlyRevoked: prevHealth !== "revoked" || prevStatus !== "error",
      outcome: "auth"
    };
  }
  const keep = prevStatus === "error";
  return {
    status: prevStatus,
    health: keep ? ["revoked", "error", "expired"].includes(prevHealth) ? prevHealth : "error" : "degraded",
    lastError,
    lastErrorAt: at,
    lastErrorHttp: probe.httpStatus,
    lastOkAt: null,
    recovered: false,
    newlyRevoked: false,
    outcome: probe.outcome
  };
}

// src/refresh-lock.ts
var REFRESH_MARGIN_MS = {
  tiktok: 15 * 6e4,
  youtube: 5 * 6e4,
  google_business: 5 * 6e4,
  google: 5 * 6e4,
  linkedin: 10 * 6e4
};
var DEFAULT_MARGIN_MS = 2 * 6e4;
function refreshMarginMs(network) {
  var _a;
  return (_a = REFRESH_MARGIN_MS[String(network || "").toLowerCase()]) != null ? _a : DEFAULT_MARGIN_MS;
}
function toMs(v) {
  if (v == null || v === "") return NaN;
  if (typeof v === "number") return v;
  if (v instanceof Date) return v.getTime();
  const n = Number(v);
  if (Number.isFinite(n) && String(v).trim() !== "" && /^\d+$/.test(String(v).trim())) return n;
  return Date.parse(String(v));
}
function accessTokenFresh(network, expiresAt, now = Date.now()) {
  const t = toMs(expiresAt);
  return Number.isFinite(t) && t - refreshMarginMs(network) > now;
}
function expiryIsoFromSeconds(seconds, now = Date.now()) {
  const s = Number(seconds);
  return Number.isFinite(s) && s > 0 ? new Date(now + s * 1e3).toISOString() : null;
}
function expiryMsFromSeconds(seconds, now = Date.now()) {
  const s = Number(seconds);
  return Number.isFinite(s) && s > 0 ? now + s * 1e3 : void 0;
}
function dropUndefined(o) {
  for (const k of Object.keys(o)) if (o[k] === void 0) delete o[k];
  return o;
}
function tokenBlobFromGrant(grant, now = Date.now()) {
  var _a;
  return dropUndefined({
    accessToken: grant.accessToken,
    refreshToken: grant.refreshToken || void 0,
    expiresAt: expiryMsFromSeconds(grant.expiresIn, now),
    refreshExpiresAt: expiryMsFromSeconds((_a = grant.refreshExpiresIn) != null ? _a : grant.refreshTokenExpiresIn, now),
    scope: grant.scope || void 0,
    openId: grant.openId || void 0
  });
}
function mergeRefreshedCreds(prev, grant, now = Date.now()) {
  var _a;
  const refreshExpiresAt = expiryMsFromSeconds((_a = grant.refreshExpiresIn) != null ? _a : grant.refreshTokenExpiresIn, now);
  const expiresAt = expiryMsFromSeconds(grant.expiresIn, now);
  const prevRefresh = typeof prev.refreshToken === "string" ? prev.refreshToken : void 0;
  return dropUndefined(__spreadProps(__spreadValues({}, prev), {
    accessToken: grant.accessToken,
    refreshToken: grant.refreshToken || prevRefresh,
    expiresAt: expiresAt != null ? expiresAt : prev.expiresAt,
    refreshExpiresAt: refreshExpiresAt != null ? refreshExpiresAt : prev.refreshExpiresAt,
    scope: grant.scope || prev.scope,
    openId: grant.openId || prev.openId
  }));
}
function blobExpiryIso(v) {
  const t = toMs(v);
  return Number.isFinite(t) && t > 0 ? new Date(t).toISOString() : null;
}
function memoryRefreshLease(now = Date.now) {
  const held = /* @__PURE__ */ new Map();
  return {
    held,
    async acquire(key, ttlMs) {
      const until = held.get(key);
      if (until && until > now()) return false;
      held.set(key, now() + ttlMs);
      return true;
    },
    async release(key) {
      held.delete(key);
    }
  };
}
var inflight = /* @__PURE__ */ new Map();
function refreshLocksInFlight() {
  return inflight.size;
}
var defaultSleep = (ms2) => new Promise((resolve) => setTimeout(resolve, ms2));
async function runLocked(opts) {
  var _a, _b, _c, _d, _e;
  const sleep = (_a = opts.sleep) != null ? _a : defaultSleep;
  const now = (_b = opts.now) != null ? _b : Date.now;
  const ttl = (_c = opts.leaseTtlMs) != null ? _c : 6e4;
  let leased = false;
  if (opts.lease) {
    leased = await opts.lease.acquire(opts.key, ttl);
    if (!leased) {
      const deadline = now() + ((_d = opts.waitMs) != null ? _d : 2e4);
      while (!leased && now() < deadline) {
        await sleep((_e = opts.pollMs) != null ? _e : 500);
        const b = await opts.read();
        if (!b) return { blob: null, refreshed: false, reused: true };
        if (opts.isFresh(b)) return { blob: b, refreshed: false, reused: true };
        leased = await opts.lease.acquire(opts.key, ttl);
      }
      if (!leased) {
        throw new SocialPublishError("transient", "Another token refresh for this account is still running. Try again in a moment.");
      }
    }
  }
  try {
    const current = await opts.read();
    if (!current) return { blob: null, refreshed: false, reused: false };
    if (opts.isFresh(current)) return { blob: current, refreshed: false, reused: true };
    const next = await opts.refresh(current);
    await opts.save(next, current);
    return { blob: next, refreshed: true, reused: false };
  } finally {
    if (leased && opts.lease) await opts.lease.release(opts.key).catch(() => void 0);
  }
}
async function refreshAccountLocked(opts) {
  const running = inflight.get(opts.key);
  if (running) {
    const r = await running;
    return { blob: r.blob, refreshed: false, reused: true };
  }
  const p = runLocked(opts).finally(() => {
    inflight.delete(opts.key);
  });
  inflight.set(opts.key, p);
  return p;
}
async function runWithConcurrency(items, fn, opts = {}) {
  var _a, _b, _c, _d;
  const limit = Math.max(1, Math.floor((_a = opts.concurrency) != null ? _a : 3));
  const jitter = Math.max(0, (_b = opts.jitterMs) != null ? _b : 0);
  const sleep = (_c = opts.sleep) != null ? _c : defaultSleep;
  const random = (_d = opts.random) != null ? _d : Math.random;
  const out = new Array(items.length);
  let next = 0;
  async function worker() {
    for (; ; ) {
      const i = next++;
      if (i >= items.length) return;
      if (jitter > 0) await sleep(Math.floor(random() * jitter));
      out[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return out;
}

// src/reconnect-reminders.ts
var DAY_MS2 = 24 * 60 * 60 * 1e3;
var RECONNECT_REMINDER_OFFSETS = {
  linkedin: { access: [14, 7, 2], refresh: [30, 7] },
  tiktok: { refresh: [14, 3] },
  /** PLAT-546 #4: a Meta token with an expiry date (0 / none = never, no reminder). */
  meta: { access: [14, 7, 2] }
};
function iso(v) {
  if (v == null || v === "") return null;
  const t = typeof v === "number" ? v : v instanceof Date ? v.getTime() : /^\d+$/.test(String(v)) ? Number(v) : Date.parse(String(v));
  return Number.isFinite(t) && t > 0 ? new Date(t).toISOString() : null;
}
function reconnectDeadline(input) {
  const network = String(input.network || "").toLowerCase();
  if (network === "linkedin") {
    if (!input.hasRefreshToken) {
      const by2 = iso(input.accessExpiresAt);
      return by2 ? { network, by: by2, basis: "access", offsets: RECONNECT_REMINDER_OFFSETS.linkedin.access } : null;
    }
    const by = iso(input.refreshExpiresAt);
    return by ? { network, by, basis: "refresh", offsets: RECONNECT_REMINDER_OFFSETS.linkedin.refresh } : null;
  }
  if (network === "facebook" || network === "instagram" || network === "meta") {
    const by = iso(input.accessExpiresAt);
    return by ? { network, by, basis: "access", offsets: RECONNECT_REMINDER_OFFSETS.meta.access } : null;
  }
  if (network === "tiktok") {
    const by = iso(input.refreshExpiresAt);
    return by && input.hasRefreshToken !== false ? { network, by, basis: "refresh", offsets: RECONNECT_REMINDER_OFFSETS.tiktok.refresh } : null;
  }
  return null;
}
function daysLeft(by, now = Date.now()) {
  return Math.ceil((Date.parse(by) - now) / DAY_MS2);
}
function reconnectReminderDue(deadline, now = Date.now()) {
  const left = Date.parse(deadline.by) - now;
  if (!(left > 0)) return null;
  const reached = deadline.offsets.filter((d) => left <= d * DAY_MS2);
  return reached.length ? Math.min(...reached) : null;
}
function formatDateEt(v) {
  const t = Date.parse(v);
  if (!Number.isFinite(t)) return "";
  return new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", year: "numeric" }).format(new Date(t));
}
function reconnectByLine(deadline) {
  return (deadline == null ? void 0 : deadline.by) ? `Reconnect by ${formatDateEt(deadline.by)}` : null;
}
var REMINDER_PREFIX = "reconnect";
var NET_SUFFIX = ":reconnect";
function reminderNetwork(network) {
  return `${network}${NET_SUFFIX}`;
}
function reconnectReminderKey(brand, network, deadline, offsetDays) {
  const base = socialAlertKey(brand, network, "expiring");
  return `${REMINDER_PREFIX}:${base}:${deadline.by.slice(0, 10)}:${offsetDays}d`;
}
function parseReconnectReminderKey(key) {
  const m = /^reconnect:(.+):(\d{4}-\d{2}-\d{2}):(\d+)d$/.exec(String(key || ""));
  return m ? { base: m[1], day: m[2], offsetDays: Number(m[3]) } : null;
}
function reconnectReminderText(input) {
  const net = socialNetworkLabel(input.network);
  const left = Math.max(0, daysLeft(input.deadline.by, input.now));
  const why = input.deadline.basis === "access" ? `${net} access ends` : `${net} sign-in (refresh token) ends`;
  const who = input.accountLabel ? ` (${input.accountLabel})` : "";
  return `Reconnect ${input.brand} ${net}${who} by ${formatDateEt(input.deadline.by)}: ${why} in ${left} day${left === 1 ? "" : "s"}.`;
}
async function syncReconnectReminder(input) {
  var _a, _b;
  const now = (_a = input.now) != null ? _a : Date.now();
  const cleared = await clearReconnectReminders({
    store: input.store,
    brand: input.brand,
    network: input.network,
    keepDay: (_b = input.deadline) == null ? void 0 : _b.by.slice(0, 10)
  });
  if (!input.deadline) return { sent: false, offsetDays: null, key: null, cleared };
  const offset = reconnectReminderDue(input.deadline, now);
  if (offset == null) return { sent: false, offsetDays: null, key: null, cleared };
  const key = reconnectReminderKey(input.brand, input.network, input.deadline, offset);
  if (await input.store.get(key)) return { sent: false, offsetDays: offset, key, cleared };
  const at = new Date(now).toISOString();
  const body = reconnectReminderText({ brand: input.brand, network: input.network, deadline: input.deadline, accountLabel: input.accountLabel, now });
  const record = {
    key,
    brand: input.brand,
    network: reminderNetwork(input.network),
    class: "expiring",
    workspaceId: input.workspaceId,
    accountLabel: input.accountLabel,
    firstFailedAt: at,
    lastFailedAt: at,
    lastError: body,
    failures: 1
  };
  await input.store.put(record);
  const title = `${input.brand} ${socialNetworkLabel(input.network)}: reconnect by ${formatDateEt(input.deadline.by)}`;
  await input.send({ key, title, body: `${body}
Reconnect: ${input.reconnectUrl}
Sent ${formatEt(at)}.`, reconnectUrl: input.reconnectUrl, offsetDays: offset, deadline: input.deadline, record });
  return { sent: true, offsetDays: offset, key, cleared };
}
async function clearReconnectReminders(input) {
  if (!input.store.list) return [];
  const base = socialAlertKey(input.brand, input.network, "expiring");
  const rows = await input.store.list().catch(() => []);
  const out = [];
  for (const r of rows) {
    const p = parseReconnectReminderKey(r.key);
    if (!p || p.base !== base) continue;
    if (input.keepDay && p.day === input.keepDay) continue;
    await input.store.remove(r.key);
    out.push(r.key);
  }
  return out;
}
function reconnectReminderNotifications(opts) {
  var _a;
  const now = (_a = opts.now) != null ? _a : Date.now();
  const best = /* @__PURE__ */ new Map();
  for (const r of opts.records) {
    const p = parseReconnectReminderKey(r.key);
    if (!p || r.class !== "expiring") continue;
    if (Date.parse(`${p.day}T23:59:59Z`) < now) continue;
    const prev = best.get(p.base);
    if (!prev || p.offsetDays < prev.p.offsetDays) best.set(p.base, { r, p });
  }
  return [...best.values()].map(({ r, p }) => {
    const network = r.network.endsWith(NET_SUFFIX) ? r.network.slice(0, -NET_SUFFIX.length) : r.network;
    return {
      id: `socialconn:${p.base}:${p.offsetDays}d`,
      source: "social",
      brand: r.brand,
      severity: p.offsetDays <= 3 ? "error" : "warning",
      title: `Social ${socialNetworkLabel(network)}: reconnect by ${formatDateEt(`${p.day}T12:00:00Z`)}. Click to reconnect.`,
      href: opts.href({ brand: r.brand, network, workspaceId: r.workspaceId }),
      firstSeen: r.firstFailedAt,
      resolved: false
    };
  });
}
function reconnectReminderDeskEvent(input) {
  return {
    actor: "system:token-health",
    brand: input.brand,
    workspaceId: input.workspaceId,
    desk: "connections",
    action: "reminder",
    outcome: "info",
    objectId: `${input.workspaceId}:${input.network}`,
    channel: input.network,
    request: reconnectReminderText(__spreadProps(__spreadValues({}, input), { now: input.now })),
    responseCode: null,
    platformPostId: "",
    platformUrl: input.reconnectUrl,
    error: "",
    meta: { reconnectBy: input.deadline.by, basis: input.deadline.basis, offsetDays: input.offsetDays, reconnectUrl: input.reconnectUrl, accountLabel: input.accountLabel || "" }
  };
}
function reconnectByFromRecords(records, brand, network) {
  const base = socialAlertKey(brand, network, "expiring");
  let day = null;
  for (const r of records) {
    const p = parseReconnectReminderKey(r.key);
    if (p && p.base === base && (!day || p.day < day)) day = p.day;
  }
  return day ? `${day}T12:00:00.000Z` : null;
}

// src/token-health-cron.ts
async function checkRowPageAlias(row2, probe, deps) {
  if (deps.pageAliasCheck === false || probe.outcome !== "ok") return { probe, check: null };
  if (row2.channel !== "facebook" || !row2.accessToken || !row2.accountRef) return { probe, check: null };
  const allow = checkSocialAllowlist({ workspaceId: row2.workspaceId, network: "facebook", accountRef: row2.accountRef, allowlist: deps.allowlist });
  const pinned = allow.state === "ok" ? allow.aliasOf : allow.state === "mismatch" ? allow.expected[0] : void 0;
  if (!pinned) return { probe, check: null };
  let check;
  try {
    check = await verifyMetaPageAlias({ fetch: deps.fetch, accessToken: row2.accessToken, pinned, actual: allow.actual });
  } catch (err) {
    check = { state: "unresolved", pinned, actual: allow.actual, pinnedPage: null, actualPage: null, message: err instanceof Error ? err.message.slice(0, 200) : "Page alias check failed." };
  }
  if (check.state === "different" && allow.state === "ok") {
    return { probe: __spreadProps(__spreadValues({}, probe), { outcome: "unknown", providerCode: "WRONG_PAGE", message: check.message }), check };
  }
  const note = check.state === "same" && allow.state === "mismatch" ? `${check.message} Add ${allow.actual} to META_PAGE_ID_ALIASES in @hskrg/social to clear the wrong-Page alert.` : check.message;
  return { probe: note ? __spreadProps(__spreadValues({}, probe), { message: [probe.message, `Page alias: ${note}`].filter(Boolean).join(" ") }) : probe, check };
}
var DAY_MS3 = 24 * 60 * 60 * 1e3;
function asAppKey(raw, product, channel, env) {
  const key = String(raw || "").trim();
  if (key && resolveAppCredentials(key, env)) return key;
  return defaultAppKeyForChannel(product, channel);
}
function bare(network, outcome, message, extra = {}) {
  return __spreadValues({ network, outcome, httpStatus: null, providerCode: null, providerBody: "", message, expiresAt: null }, extra);
}
function refreshFailureProbe(network, r) {
  var _a, _b;
  const err = String(r.error || "Refresh failed.");
  let outcome;
  if (r.code === "auth" || /\binvalid_grant\b/.test(err)) outcome = "auth";
  else if (r.code === "transient" || r.code === "rate_limit") outcome = "transient";
  else if (r.httpStatus) outcome = probeOutcomeForStatus(r.httpStatus);
  else if (r.code === "config") outcome = "config";
  else outcome = "unknown";
  return bare(network, outcome, err.slice(0, 500), { httpStatus: (_a = r.httpStatus) != null ? _a : null, providerCode: (_b = r.code) != null ? _b : null });
}
function logOutcome(patch) {
  if (patch.outcome === "ok") return patch.recovered ? "recovered" : "ok";
  if (patch.outcome === "auth") return "revoked";
  if (patch.outcome === "transient") return "transient";
  return "degraded";
}
var isMeta = (c) => c === "facebook" || c === "instagram" || c === "meta";
var isGoogle = (c) => c === "youtube" || c === "google_business";
function linkedinImageCheckOwner(row2, deps) {
  var _a, _b;
  if (row2.channel !== "linkedin") return void 0;
  if (deps.linkedinImageCheck === false) return void 0;
  const env = (_a = deps.env) != null ? _a : typeof process !== "undefined" ? process.env : {};
  if (String((_b = env.SOCIAL_LINKEDIN_IMAGE_CHECK) != null ? _b : "").trim() === "0") return void 0;
  const ref = String(row2.accountRef || "").trim();
  return ref.startsWith("urn:li:organization:") || ref.startsWith("urn:li:person:") ? ref : void 0;
}
async function probeRow(row2, deps, appKey, now) {
  var _a, _b, _c, _d, _e, _f, _g;
  const channel = row2.channel;
  if (row2.probe) return { probe: await row2.probe(), refreshed: false };
  const common = { fetch: deps.fetch, now, env: deps.env, appKey };
  if (isMeta(channel)) {
    if (!row2.accessToken) return { probe: bare(channel, "auth", "No access token stored. Reconnect."), refreshed: false };
    return { probe: await probeSocialToken(__spreadProps(__spreadValues({}, common), { network: channel, accessToken: row2.accessToken })), refreshed: false };
  }
  let refreshed = false;
  const exp = row2.expiresAt ? Date.parse(row2.expiresAt) : NaN;
  const dueSoon = !Number.isFinite(exp) || exp - now <= ((_a = deps.refreshWithinMs) != null ? _a : DAY_MS3);
  if (row2.refreshIfNeeded && (dueSoon || isGoogle(channel))) {
    const r = await row2.refreshIfNeeded();
    if (r.error) return { probe: refreshFailureProbe(channel, r), refreshed: false };
    refreshed = (_c = r.refreshed) != null ? _c : r.expiresAt != null && r.expiresAt !== ((_b = row2.expiresAt) != null ? _b : null);
    if (refreshed) {
      if (r.accessToken && !isGoogle(channel)) {
        const p = await probeSocialToken(__spreadProps(__spreadValues({}, common), { network: channel, accessToken: r.accessToken, linkedinKind: (_d = row2.linkedinKind) != null ? _d : "org", linkedinOwnerUrn: linkedinImageCheckOwner(row2, deps) }));
        return { probe: p, refreshed, fresh: r };
      }
      return { probe: bare(channel, "ok", "", { expiresAt: (_e = r.expiresAt) != null ? _e : null }), refreshed, fresh: r };
    }
  }
  if (isGoogle(channel) && !row2.refreshIfNeeded && row2.refreshToken) {
    const p = await probeSocialToken(__spreadProps(__spreadValues({}, common), { network: channel, refreshToken: row2.refreshToken }));
    return { probe: p, refreshed: p.outcome === "ok" };
  }
  if (row2.accessToken) {
    const p = await probeSocialToken(__spreadProps(__spreadValues({}, common), { network: channel, accessToken: row2.accessToken, linkedinKind: (_f = row2.linkedinKind) != null ? _f : "org", linkedinOwnerUrn: linkedinImageCheckOwner(row2, deps) }));
    return { probe: p, refreshed };
  }
  const health = healthFromExpiresAt(row2.expiresAt, now);
  if (health === "expired") return { probe: bare(channel, "auth", "Access token expired and there is no way to refresh it. Reconnect."), refreshed };
  return { probe: bare(channel, "unknown", "Not verified: no token was passed to the health check.", { expiresAt: (_g = row2.expiresAt) != null ? _g : null }), refreshed };
}
async function runTokenHealthCron(deps) {
  var _a, _b, _c, _d;
  const now = (_b = (_a = deps.now) == null ? void 0 : _a.call(deps)) != null ? _b : Date.now();
  const summary = { checked: 0, refreshed: 0, revoked: 0, errors: 0, degraded: 0, recovered: 0, ok: 0, reminders: 0 };
  const rows = await deps.listAccounts();
  await runWithConcurrency(
    rows,
    async (row2) => {
      var _a2, _b2, _c2, _d2, _e, _f, _g, _h, _i, _j, _k;
      summary.checked += 1;
      const appKey = asAppKey(row2.appKey, deps.product, row2.channel, deps.env);
      let probe;
      let refreshed = false;
      let fresh;
      const handed = [];
      const watched = row2.refreshIfNeeded ? __spreadProps(__spreadValues({}, row2), {
        refreshIfNeeded: async () => {
          const r = await row2.refreshIfNeeded();
          handed.push(r == null ? void 0 : r.accessToken, r == null ? void 0 : r.refreshToken);
          return r;
        }
      }) : row2;
      try {
        ;
        ({ probe, refreshed, fresh } = await probeRow(watched, deps, appKey, now));
      } catch (err) {
        probe = bare(row2.channel, "unknown", err instanceof Error ? err.message.slice(0, 300) : "Token health check failed.");
      }
      const alias = await checkRowPageAlias(__spreadProps(__spreadValues({}, row2), { accessToken: row2.accessToken }), probe, deps);
      probe = alias.probe;
      if (alias.check) ((_a2 = summary.pageAliases) != null ? _a2 : summary.pageAliases = []).push(__spreadProps(__spreadValues({}, alias.check), { workspaceId: row2.workspaceId }));
      if (refreshed) summary.refreshed += 1;
      const patch = applyProbeResult({ status: row2.status, health: row2.health }, probe, now);
      const unverified = probe.outcome === "unknown" && /^Not verified/.test(probe.message);
      const window = { windowMs: expiringWindowMs({ network: row2.channel, hasRefreshToken: Boolean(row2.refreshToken) }) };
      const health = unverified && patch.status !== "error" ? healthFromExpiresAt(row2.expiresAt, now, window) : patch.health;
      if (patch.outcome === "ok") summary.ok += 1;
      else if (patch.outcome === "auth") summary.revoked += 1;
      else if (!unverified) {
        summary.degraded += 1;
        summary.errors += 1;
      }
      if (patch.recovered) summary.recovered += 1;
      try {
        await deps.updateHealth({
          id: row2.id,
          health,
          expiresAt: (_c2 = (_b2 = probe.expiresAt) != null ? _b2 : row2.expiresAt) != null ? _c2 : null,
          lastError: unverified ? "" : (_d2 = patch.lastError) != null ? _d2 : "",
          status: patch.status,
          lastErrorAt: unverified ? null : patch.lastErrorAt,
          lastErrorHttp: patch.lastErrorHttp,
          lastOkAt: patch.lastOkAt,
          outcome: patch.outcome,
          recovered: patch.recovered
        });
      } catch (err) {
        console.error("[social.token-health] update failed", row2.id, err instanceof Error ? err.message : "failed");
      }
      logSocialEvent(
        __spreadProps(__spreadValues({
          event: "token_health",
          brand: deps.product,
          network: row2.channel,
          workspace: row2.workspaceId,
          accountLabel: row2.accountLabel
        }, ((_e = row2.accountRef) == null ? void 0 : _e.startsWith("urn:")) ? { accountUrn: row2.accountRef } : row2.accountRef ? { pageId: row2.accountRef } : {}), {
          httpStatus: probe.httpStatus,
          providerCode: probe.providerCode,
          providerBody: probe.providerBody,
          outcome: unverified ? "skipped" : logOutcome(patch),
          message: probe.message
        }),
        // Stored and freshly refreshed tokens (PLAT-528 follow-up).
        { secrets: [row2.accessToken, row2.refreshToken, fresh == null ? void 0 : fresh.accessToken, fresh == null ? void 0 : fresh.refreshToken, ...handed], sink: deps.logSink, now }
      );
      if (deps.onResult) {
        try {
          await deps.onResult(row2, patch, probe);
        } catch (err) {
          console.error("[social.token-health] onResult failed", err instanceof Error ? err.message : "failed");
        }
      }
      if (((_f = deps.reminders) == null ? void 0 : _f.store) && patch.outcome !== "auth") {
        try {
          const deadline = reconnectDeadline({
            network: row2.channel,
            accessExpiresAt: (_i = (_h = (_g = probe.expiresAt) != null ? _g : fresh == null ? void 0 : fresh.expiresAt) != null ? _h : row2.expiresAt) != null ? _i : null,
            refreshExpiresAt: (_k = (_j = fresh == null ? void 0 : fresh.refreshExpiresAt) != null ? _j : row2.refreshExpiresAt) != null ? _k : null,
            hasRefreshToken: Boolean((fresh == null ? void 0 : fresh.refreshToken) || row2.refreshToken)
          });
          const r = await syncReconnectReminder({
            store: deps.reminders.store,
            send: deps.reminders.send,
            brand: deps.reminders.brand(row2),
            network: row2.channel,
            deadline,
            reconnectUrl: deps.reminders.reconnectUrl(row2),
            workspaceId: row2.workspaceId,
            accountLabel: row2.accountLabel,
            now
          });
          if (r.sent) summary.reminders += 1;
        } catch (err) {
          console.error("[social.token-health] reminder failed", err instanceof Error ? err.message : "failed");
        }
      }
    },
    { concurrency: (_c = deps.concurrency) != null ? _c : 3, jitterMs: (_d = deps.jitterMs) != null ? _d : 400, sleep: deps.sleep, random: deps.random }
  );
  return summary;
}

// src/buffer/connection.ts
var BUFFER_ENV_KEYS = {
  businessrocket: "BUFFER_API_KEY_BR",
  pavilion: "BUFFER_API_KEY_PAVILION",
  auraflux: "BUFFER_API_KEY_AURAFLUX",
  rcg: "BUFFER_API_KEY_RCG"
};
function bufferKeyMissingMessage(owner) {
  if (owner === "rcg") return `RCG Buffer key not stored. Set ${BUFFER_ENV_KEYS.rcg} or save the key in Staff.`;
  return `No Buffer key is stored for ${owner}.`;
}
var BUFFER_CONNECTIONS_SCHEMA_SQL = `
create table if not exists buffer_connections (
  owner text primary key,
  organization_id text not null default '',
  secret_enc text not null default '',
  channels jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);
`;
var BUFFER_CONNECTION_ADD_LAST_OK_SQL = "alter table buffer_connections add column if not exists last_ok_at timestamptz";
var BUFFER_CONNECTION_ADD_KEY_SOURCE_SQL = "alter table buffer_connections add column if not exists key_source text not null default ''";
var BUFFER_CONNECTION_PUBLIC_SQL = "select owner, organization_id, channels, updated_at, last_ok_at, (secret_enc <> '' or key_source = 'env') as connected, case when secret_enc <> '' then 'db' when key_source = 'env' then 'env' else '' end as key_source from buffer_connections";
var BUFFER_CONNECTION_UPSERT_SQL = "insert into buffer_connections (owner, organization_id, secret_enc, channels, updated_at, key_source) values ($1, $2, $3, $4::jsonb, now(), 'db') on conflict (owner) do update set organization_id = excluded.organization_id, secret_enc = excluded.secret_enc, channels = excluded.channels, updated_at = now(), key_source = 'db'";
var BUFFER_CONNECTION_MAP_ONLY_UPSERT_SQL = "insert into buffer_connections (owner, organization_id, channels, updated_at, key_source) values ($1, $2, $3::jsonb, now(), 'env') on conflict (owner) do update set organization_id = excluded.organization_id, channels = excluded.channels, updated_at = now(), key_source = 'env'";
var BUFFER_CONNECTION_SECRET_SQL = "select secret_enc from buffer_connections where owner = $1 limit 1";
function parseBufferConnectionPublic(row2) {
  if (!row2 || typeof row2.owner !== "string") return null;
  const owner = row2.owner;
  if (!BUFFER_ACCOUNTS.some((a) => a.owner === owner)) return null;
  const channelsRaw = Array.isArray(row2.channels) ? row2.channels : [];
  const channels = [];
  for (const raw of channelsRaw) {
    if (!raw || typeof raw !== "object") continue;
    const item = raw;
    const channel = isBufferChannelKind(item.channel) ? item.channel : null;
    if (!channel || typeof item.workspaceId !== "string" || typeof item.bufferChannelId !== "string") continue;
    const slot = bufferSlot(item.workspaceId, channel);
    if (!slot || bufferOwnerForWorkspace(slot.workspaceId, slot.channel) !== owner) continue;
    channels.push(__spreadValues(__spreadValues(__spreadProps(__spreadValues({
      workspaceId: normalizeBufferWorkspace(item.workspaceId),
      channel,
      bufferChannelId: item.bufferChannelId,
      label: typeof item.label === "string" && item.label ? item.label : (slot == null ? void 0 : slot.label) || channel
    }, typeof item.name === "string" && item.name.trim() ? { name: item.name.trim() } : {}), {
      // PLAT-487 (Rob 11/27): the per-channel cutover flag is retired. A mapped channel on a login
      // with a stored key is sending; the stored flag is kept in the row but no longer read.
      // PLAT-612: a mapped-only slot (RCG Facebook / Instagram) is never sending.
      cutover: Boolean(item.bufferChannelId) && !slot.mappedOnly
    }), typeof item.switchedBy === "string" && item.switchedBy ? { switchedBy: item.switchedBy } : {}), typeof item.switchedAt === "string" && item.switchedAt ? { switchedAt: item.switchedAt } : {}));
  }
  return __spreadProps(__spreadValues(__spreadValues({
    owner,
    organizationId: typeof row2.organization_id === "string" ? row2.organization_id : "",
    connected: row2.connected === true || row2.connected === "t" || row2.key_source === "env"
  }, row2.key_source === "db" || row2.key_source === "env" ? { keySource: row2.key_source } : {}), row2.last_ok_at ? { lastOkAt: new Date(row2.last_ok_at).toISOString() } : {}), {
    channels
  });
}
async function ensureBufferConnectionsTable(query) {
  await query(BUFFER_CONNECTIONS_SCHEMA_SQL);
  await query(BUFFER_CONNECTION_ADD_LAST_OK_SQL);
  await query(BUFFER_CONNECTION_ADD_KEY_SOURCE_SQL);
}
async function markBufferLastOk(query, owner, nowIso) {
  await ensureBufferConnectionsTable(query);
  await query("update buffer_connections set last_ok_at = $2::timestamptz where owner = $1", [owner, nowIso]);
}
function bufferWarnings(view, owner) {
  const out = [];
  const planned = bufferAccount(owner).channels;
  if (!(view == null ? void 0 : view.connected)) {
    for (const c of ((view == null ? void 0 : view.channels) || []).filter((row2) => row2.cutover)) {
      out.push(`${c.label} is linked but no Buffer key is stored. Posts will not go out.`);
    }
    out.push(bufferKeyMissingMessage(owner));
    return out;
  }
  for (const slot of planned) {
    const row2 = view.channels.find((c) => c.workspaceId === slot.workspaceId && c.channel === slot.channel);
    if (!(row2 == null ? void 0 : row2.bufferChannelId)) out.push(`${slot.label} has no Buffer channel mapped.`);
  }
  return out;
}
function readBufferEnvKey(owner, envKeyName, env = {}, opts = {}) {
  const value = (env[envKeyName] || "").trim();
  if (value) return value;
  const msg = `Buffer: ${envKeyName} is not set on this project, so the ${owner} key cannot sync from env. Set it here or store the key in Staff Accounts.`;
  if (opts.strict) throw new Error(msg);
  (opts.log || console.error)(msg);
  return null;
}
function peekBufferEnvKey(owner, env = process.env) {
  const value = (env[BUFFER_ENV_KEYS[owner]] || "").trim();
  return value || null;
}
function applyBufferEnvKeyFallback(view, owner, env = process.env) {
  if (view == null ? void 0 : view.connected) return __spreadProps(__spreadValues({}, view), { keySource: view.keySource || "db" });
  if (!peekBufferEnvKey(owner, env)) return view;
  if (view) return __spreadProps(__spreadValues({}, view), { connected: true, keySource: "env" });
  return { owner, organizationId: "", connected: true, keySource: "env", channels: [] };
}
async function loadBufferConnectionPublicWithEnv(query, owner, env = process.env) {
  const view = await loadBufferConnectionPublic(query, owner);
  return applyBufferEnvKeyFallback(view, owner, env);
}
async function resolveBufferApiKey(input) {
  const enc = await loadBufferSecretEnc(input.query, input.owner);
  if (enc) {
    try {
      const apiKey = input.decrypt(enc).trim();
      if (apiKey) return { apiKey, source: "db" };
    } catch (e) {
    }
  }
  const fromEnv = peekBufferEnvKey(input.owner, input.env || process.env);
  if (fromEnv) return { apiKey: fromEnv, source: "env" };
  return { apiKey: null, source: null };
}
async function loadBufferConnectionPublic(query, owner) {
  await ensureBufferConnectionsTable(query);
  const result2 = await query(`${BUFFER_CONNECTION_PUBLIC_SQL} where owner = $1 limit 1`, [owner]);
  return parseBufferConnectionPublic(result2.rows[0]);
}
async function preservedBufferCutover(query, owner) {
  const prior = await loadBufferConnectionPublic(query, owner).catch(() => null);
  const on = /* @__PURE__ */ new Map();
  for (const row2 of (prior == null ? void 0 : prior.channels) || []) {
    if (row2.cutover && row2.bufferChannelId) on.set(`${row2.workspaceId}:${row2.channel}`, row2.bufferChannelId);
  }
  return (workspaceId, channel, bufferChannelId) => Boolean(bufferChannelId) && on.get(`${workspaceId}:${channel}`) === bufferChannelId;
}
async function saveBufferConnectionVault(input) {
  const planned = planBufferConnectionSave({
    viewerWorkspace: input.viewerWorkspace,
    owner: input.owner,
    organizationId: input.organizationId,
    apiKey: input.apiKey,
    channels: input.channels
  });
  if (!planned.ok) return planned;
  if (publicViewHasSecret(planned.publicView, planned.secret)) {
    return { ok: false, error: "Refusing to store a view that would leak the key." };
  }
  const secretEnc = input.encrypt(planned.secret);
  if (!secretEnc || secretEnc === planned.secret) {
    return { ok: false, error: "Could not encrypt the Buffer key." };
  }
  await ensureBufferConnectionsTable(input.query);
  const keep = await preservedBufferCutover(input.query, input.owner);
  const channelsJson = JSON.stringify(
    planned.publicView.channels.map((c) => __spreadProps(__spreadValues({
      workspaceId: c.workspaceId,
      channel: c.channel,
      bufferChannelId: c.bufferChannelId,
      label: c.label
    }, c.name ? { name: c.name } : {}), {
      cutover: keep(c.workspaceId, c.channel, c.bufferChannelId)
    }))
  );
  await input.query(BUFFER_CONNECTION_UPSERT_SQL, [
    planned.publicView.owner,
    planned.publicView.organizationId,
    secretEnc,
    channelsJson
  ]);
  const stored = await loadBufferConnectionPublic(input.query, input.owner);
  if (!(stored == null ? void 0 : stored.connected)) {
    return { ok: false, error: "Buffer key was not stored." };
  }
  return {
    ok: true,
    publicView: stored,
    note: "Buffer key saved on the server. Flags on unchanged channels are kept; new channels start off."
  };
}
async function storeBufferMapFromEnv(input) {
  const planned = matchDiscoveredSave(input);
  if (!planned.ok) return planned;
  let secretEnc = "";
  if (input.encrypt) {
    try {
      secretEnc = input.encrypt(planned.secret);
    } catch (e) {
      secretEnc = "";
    }
    if (secretEnc && secretEnc === planned.secret) return { ok: false, error: "Could not encrypt the Buffer key." };
  }
  await ensureBufferConnectionsTable(input.query);
  const keep = await preservedBufferCutover(input.query, input.owner);
  const channels = planned.channels.map((row2) => __spreadProps(__spreadValues({}, row2), {
    cutover: keep(row2.workspaceId, row2.channel, row2.bufferChannelId)
  }));
  if (secretEnc) {
    await input.query(BUFFER_CONNECTION_UPSERT_SQL, [
      input.owner,
      planned.organizationId,
      secretEnc,
      JSON.stringify(channels)
    ]);
  } else {
    await input.query(BUFFER_CONNECTION_MAP_ONLY_UPSERT_SQL, [input.owner, planned.organizationId, JSON.stringify(channels)]);
  }
  const stored = await loadBufferConnectionPublic(input.query, input.owner);
  if (!(stored == null ? void 0 : stored.connected)) return { ok: false, error: "Buffer map was not stored." };
  return { ok: true };
}
function matchDiscoveredSave(input) {
  var _a;
  const organizationId = input.organizationId.trim();
  const apiKey = input.apiKey.trim();
  if (!organizationId) return { ok: false, error: "Organization id is required." };
  if (apiKey.length < MIN_KEY_LENGTH) return { ok: false, error: "API key is too short." };
  const planned = bufferAccount(input.owner).channels;
  if (input.channels.length !== planned.length) return { ok: false, error: "Buffer map does not match this login." };
  const channels = [];
  for (const slot of planned) {
    const row2 = input.channels.find(
      (item) => normalizeBufferWorkspace(item.workspaceId) === slot.workspaceId && item.channel === slot.channel
    );
    if (!(row2 == null ? void 0 : row2.bufferChannelId.trim())) return { ok: false, error: `${slot.label} is not mapped.` };
    channels.push(__spreadProps(__spreadValues({
      workspaceId: slot.workspaceId,
      channel: slot.channel,
      label: slot.label,
      bufferChannelId: row2.bufferChannelId.trim()
    }, ((_a = row2.name) == null ? void 0 : _a.trim()) ? { name: row2.name.trim() } : {}), {
      cutover: false
    }));
  }
  return { ok: true, secret: apiKey, organizationId, channels };
}
async function loadBufferSecretEnc(query, owner) {
  var _a;
  await ensureBufferConnectionsTable(query);
  const result2 = await query(BUFFER_CONNECTION_SECRET_SQL, [owner]);
  const enc = (_a = result2.rows[0]) == null ? void 0 : _a.secret_enc;
  return typeof enc === "string" && enc ? enc : null;
}
var MIN_KEY_LENGTH = 20;
function planBufferConnectionSave(input) {
  var _a, _b;
  if (!BUFFER_ACCOUNTS.some((a) => a.owner === input.owner)) return { ok: false, error: "Unknown Buffer login." };
  if (!canManageBufferConnection(input.viewerWorkspace, input.owner)) {
    return { ok: false, error: "This workspace cannot store that Buffer key." };
  }
  const organizationId = input.organizationId.trim();
  if (!organizationId) return { ok: false, error: "Organization id is required." };
  const apiKey = input.apiKey.trim();
  if (apiKey.length < MIN_KEY_LENGTH) return { ok: false, error: "API key is too short." };
  const account = bufferAccount(input.owner);
  if (input.channels.length > account.channels.length) {
    return { ok: false, error: `${account.login} only maps ${account.channels.length} channels on Free.` };
  }
  const seen = /* @__PURE__ */ new Set();
  const channels = [];
  for (const row2 of input.channels) {
    const slot = bufferSlot(row2.workspaceId, row2.channel);
    if (!slot || bufferAccount(input.owner).channels.every((c) => c.workspaceId !== slot.workspaceId || c.channel !== slot.channel)) {
      return { ok: false, error: "That channel is not on this Buffer login." };
    }
    const key = `${slot.workspaceId}:${slot.channel}`;
    if (seen.has(key)) return { ok: false, error: "Duplicate channel mapping." };
    if (!row2.bufferChannelId.trim()) return { ok: false, error: "Buffer channel id is missing." };
    seen.add(key);
    channels.push(__spreadProps(__spreadValues({
      workspaceId: slot.workspaceId,
      channel: slot.channel,
      label: slot.label,
      bufferChannelId: row2.bufferChannelId.trim()
    }, ((_a = row2.name) == null ? void 0 : _a.trim()) ? { name: row2.name.trim() } : {}), {
      cutover: ((_b = input.cutover) == null ? void 0 : _b[key]) === true
    }));
  }
  return {
    ok: true,
    secret: apiKey,
    publicView: {
      owner: input.owner,
      organizationId,
      connected: true,
      channels
    }
  };
}
function bufferConnectionForViewer(view, viewerWorkspace) {
  const allowed = new Set(visibleBufferChannels(view.owner, viewerWorkspace).map((c) => `${c.workspaceId}:${c.channel}`));
  return {
    owner: view.owner,
    organizationId: canManageBufferConnection(viewerWorkspace, view.owner) ? view.organizationId : "",
    connected: view.connected,
    channels: view.channels.filter((c) => allowed.has(`${normalizeBufferWorkspace(c.workspaceId)}:${c.channel}`))
  };
}
function publicViewHasSecret(view, secret) {
  if (!secret) return false;
  return JSON.stringify(view).includes(secret);
}
async function setBufferCutoverFlags(input) {
  if (!BUFFER_ACCOUNTS.some((a) => a.owner === input.owner)) {
    return { ok: false, error: "Unknown Buffer login." };
  }
  const stored = await loadBufferConnectionPublic(input.query, input.owner);
  if (!(stored == null ? void 0 : stored.connected)) return { ok: false, error: "Buffer key is not stored for this login." };
  if (!stored.channels.length) return { ok: false, error: "Buffer channels are not mapped yet." };
  const planned = new Set(
    bufferAccount(input.owner).channels.map((c) => `${c.workspaceId}:${c.channel}`)
  );
  const channels = stored.channels.map((row2) => {
    const key = `${normalizeBufferWorkspace(row2.workspaceId)}:${row2.channel}`;
    if (!planned.has(key)) return row2;
    if (!(key in input.cutover)) return row2;
    const next2 = input.cutover[key] === true;
    if (next2 === row2.cutover) return row2;
    return __spreadProps(__spreadValues({}, row2), {
      cutover: next2,
      switchedBy: input.actor || "staff",
      switchedAt: input.nowIso || (/* @__PURE__ */ new Date()).toISOString()
    });
  });
  await ensureBufferConnectionsTable(input.query);
  await input.query(
    `update buffer_connections set channels = $2::jsonb, updated_at = now() where owner = $1`,
    [input.owner, JSON.stringify(channels)]
  );
  const next = await loadBufferConnectionPublic(input.query, input.owner);
  if (!next) return { ok: false, error: "Could not reload Buffer connection." };
  return { ok: true, publicView: next };
}

// src/buffer/client.ts
var BUFFER_API_URL = "https://api.buffer.com";
var CREATE_QUERY = `mutation CreatePost($input: CreatePostInput!) {
  createPost(input: $input) {
    ... on PostActionSuccess { post { id dueAt } }
    ... on MutationError { message }
  }
}`;
var POLL_QUERY = `query Posts($input: PostsInput!, $first: Int!) {
  posts(first: $first, input: $input) {
    edges { node { id status dueAt channelId } }
  }
}`;
function redactBufferSecret(text, secret) {
  if (!secret) return text.slice(0, 300);
  return text.split(secret).join("[redacted]").slice(0, 300);
}
function retryAfterMs(headers) {
  const raw = (headers == null ? void 0 : headers.get("retry-after")) || (headers == null ? void 0 : headers.get("Retry-After"));
  if (!raw) return void 0;
  const seconds = Number(raw);
  if (Number.isFinite(seconds) && seconds >= 0) return seconds * 1e3;
  const when = Date.parse(raw);
  if (Number.isFinite(when)) return Math.max(0, when - Date.now());
  return void 0;
}
async function postGraphql(args) {
  let response;
  try {
    response = await args.fetchImpl(BUFFER_API_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${args.apiKey}`
      },
      body: JSON.stringify({ query: args.query, variables: args.variables })
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Buffer request failed";
    return { ok: false, error: redactBufferSecret(message, args.apiKey), retryable: true, status: 0 };
  }
  const status = response.status;
  let payload;
  try {
    payload = await response.json();
  } catch (e) {
    let text = "";
    try {
      text = await response.text();
    } catch (e2) {
      text = "";
    }
    return {
      ok: false,
      error: redactBufferSecret(text || `Buffer returned ${status}`, args.apiKey),
      retryable: status === 429 || status >= 500 || status === 0,
      retryAfterMs: retryAfterMs(response.headers),
      status
    };
  }
  if (status === 429 || status >= 500) {
    return {
      ok: false,
      error: redactBufferSecret(`Buffer returned ${status}`, args.apiKey),
      retryable: true,
      retryAfterMs: retryAfterMs(response.headers),
      status
    };
  }
  if (status >= 400) {
    return { ok: false, error: `Buffer rejected the request (${status}).`, retryable: false, status };
  }
  return { ok: true, data: payload };
}
var bufferGraphql = postGraphql;
var ORGS_QUERY = `query GetOrganizations {
  account { organizations { id name } }
}`;
var CHANNELS_QUERY = `query GetChannels($organizationId: OrganizationId!) {
  channels(input: { organizationId: $organizationId }) {
    id
    name
    displayName
    service
  }
}`;
var POST_QUERY = `query Post($id: PostId!) {
  post(input: { id: $id }) {
    id
    status
    schedulingType
    dueAt
    error { message }
  }
}`;
async function bufferListOrganizations(args) {
  var _a, _b;
  const sent = await postGraphql({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, query: ORGS_QUERY, variables: {} });
  if (!sent.ok) return { ok: false, error: sent.error };
  const root = sent.data;
  const organizations = (((_b = (_a = root.data) == null ? void 0 : _a.account) == null ? void 0 : _b.organizations) || []).map((org) => ({ id: String(org.id || ""), name: String(org.name || "") })).filter((org) => org.id);
  return { ok: true, organizations };
}
async function bufferListChannels(args) {
  var _a;
  const sent = await postGraphql({
    fetchImpl: args.fetchImpl,
    apiKey: args.apiKey,
    query: CHANNELS_QUERY,
    variables: { organizationId: args.organizationId }
  });
  if (!sent.ok) return { ok: false, error: sent.error };
  const root = sent.data;
  const channels = (((_a = root.data) == null ? void 0 : _a.channels) || []).map((row2) => ({
    id: String(row2.id || ""),
    name: String(row2.name || ""),
    displayName: String(row2.displayName || ""),
    service: String(row2.service || "")
  }));
  return { ok: true, channels: channels.filter((row2) => row2.id) };
}
async function bufferReadPost(args) {
  var _a, _b, _c, _d;
  const sent = await postGraphql({
    fetchImpl: args.fetchImpl,
    apiKey: args.apiKey,
    query: POST_QUERY,
    variables: { id: args.id }
  });
  if (!sent.ok) return { ok: false, error: sent.error, retryable: sent.retryable };
  const root = sent.data;
  const message = (_b = (_a = root.errors) == null ? void 0 : _a[0]) == null ? void 0 : _b.message;
  if (message) return { ok: false, error: redactBufferSecret(message, args.apiKey), retryable: false };
  const post = (_c = root.data) == null ? void 0 : _c.post;
  if (!(post == null ? void 0 : post.id)) return { ok: false, error: "Buffer did not return that post.", retryable: false };
  return {
    ok: true,
    post: {
      id: post.id,
      status: String(post.status || ""),
      schedulingType: String(post.schedulingType || ""),
      error: String(((_d = post.error) == null ? void 0 : _d.message) || "")
    }
  };
}
var POST_LINK_QUERY = `query PostLink($id: PostId!) {
  post(input: { id: $id }) {
    id
    status
    externalLink
  }
}`;
async function bufferReadPostLink(args) {
  var _a, _b, _c;
  try {
    const sent = await postGraphql({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, query: POST_LINK_QUERY, variables: { id: args.id } });
    if (!sent.ok) return "";
    const root = sent.data;
    if ((_a = root.errors) == null ? void 0 : _a.length) return "";
    const link = String(((_c = (_b = root.data) == null ? void 0 : _b.post) == null ? void 0 : _c.externalLink) || "").trim();
    return /^https:\/\//i.test(link) ? link : "";
  } catch (e) {
    return "";
  }
}
async function bufferCreatePost(args) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
  assertSocialProductionEnabled("bufferCreatePost");
  assertSocialPublishNotPaused("bufferCreatePost");
  const mediaUrl = ((_b = (_a = args.input.asset) == null ? void 0 : _a.video) == null ? void 0 : _b.url) || ((_d = (_c = args.input.asset) == null ? void 0 : _c.image) == null ? void 0 : _d.url) || "";
  if (!publishPassCovers(args.pass, { text: args.input.text, mediaUrl })) {
    return { ok: false, error: "Blocked before send (gate.pass): this Buffer payload has no publish-gate pass for its exact text and media.", retryable: false };
  }
  const variables = {
    input: __spreadValues({
      text: args.input.text,
      channelId: args.input.channelId,
      schedulingType: "automatic",
      mode: "customScheduled",
      dueAt: args.input.dueAt,
      assets: [args.input.asset]
    }, args.input.metadata ? { metadata: args.input.metadata } : {})
  };
  const sent = await postGraphql({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, query: CREATE_QUERY, variables });
  if (!sent.ok) return sent;
  const root = sent.data;
  const message = ((_f = (_e = root.data) == null ? void 0 : _e.createPost) == null ? void 0 : _f.message) || ((_h = (_g = root.errors) == null ? void 0 : _g[0]) == null ? void 0 : _h.message);
  if (message) return { ok: false, error: redactBufferSecret(message, args.apiKey), retryable: false };
  const id = (_k = (_j = (_i = root.data) == null ? void 0 : _i.createPost) == null ? void 0 : _j.post) == null ? void 0 : _k.id;
  if (!id) return { ok: false, error: "Buffer did not return a post id.", retryable: false };
  return { ok: true, id };
}
function bufferPollVariables(organizationId, channelIds, status) {
  return {
    first: 20,
    input: {
      organizationId,
      filter: { status: [status], channelIds }
    }
  };
}
function bufferPollPlan(connections) {
  const calls = [];
  for (const connection of connections) {
    if (!connection.organizationId || connection.channelIds.length === 0) continue;
    for (const status of BUFFER_POLL_STATUSES) {
      calls.push({
        owner: connection.owner,
        query: POLL_QUERY,
        variables: bufferPollVariables(connection.organizationId, connection.channelIds, status)
      });
    }
  }
  return calls;
}
function bufferPollNodes(payload) {
  var _a, _b;
  const root = payload;
  const edges = ((_b = (_a = root.data) == null ? void 0 : _a.posts) == null ? void 0 : _b.edges) || [];
  return edges.map((edge) => {
    var _a2, _b2;
    return { id: ((_a2 = edge.node) == null ? void 0 : _a2.id) || "", status: (_b2 = edge.node) == null ? void 0 : _b2.status };
  }).filter((node) => node.id);
}
function bufferRequestHasSecret(body, secret) {
  return Boolean(secret) && body.includes(secret);
}

// src/buffer/discover.ts
function serviceKind(service) {
  const value = service.trim().toLowerCase().replace(/[\s_-]/g, "");
  if (value === "tiktok") return "tiktok";
  if (value === "googlebusiness" || value === "googlebusinessprofile") return "google_business";
  if (value === "facebook") return "facebook";
  if (value === "instagram") return "instagram";
  return null;
}
function looksLikeCfjc(channel) {
  const hay = `${channel.name} ${channel.displayName}`.toLowerCase();
  return /junk|calgary|cfjc/.test(hay);
}
function looksLikePavilionTikTok(channel) {
  const hay = `${channel.name} ${channel.displayName}`.toLowerCase();
  return /pavilion55|pavilion/.test(hay) && !/robertcgregory|rob\s*gregory/.test(hay);
}
function looksLikeRobReferralsTikTok(channel) {
  const hay = `${channel.name} ${channel.displayName}`.toLowerCase();
  return /robertcgregory|rob\s*gregory/.test(hay);
}
function bufferChannelName(channel) {
  const username = channel.name.trim().replace(/^@+/, "");
  const display = channel.displayName.trim();
  const kind = serviceKind(channel.service);
  if ((kind === "tiktok" || kind === "instagram") && username) return `@${username}`;
  return display || username;
}
function matchDiscoveredChannels(owner, found) {
  const planned = bufferAccount(owner).channels;
  const blockers = [];
  const usable = found.filter((row2) => row2.id.trim() && serviceKind(row2.service));
  const orgs = [...new Set(usable.map((row2) => row2.organizationId).filter(Boolean))];
  if (orgs.length > 1) {
    blockers.push(`${owner} channels span more than one Buffer organization.`);
  }
  const organizationId = orgs[0] || "";
  const taken = /* @__PURE__ */ new Set();
  const channels = [];
  for (const slot of planned) {
    const candidates = usable.filter((row2) => serviceKind(row2.service) === slot.channel && !taken.has(row2.id));
    let pick;
    if (slot.workspaceId === "cfjc") {
      pick = candidates.find(looksLikeCfjc);
      if (!pick) blockers.push(`CFJC Google Business was not found on the ${brandDisplayName("businessrocket")} login.`);
    } else if (slot.workspaceId === "rob-referrals" && slot.channel === "tiktok") {
      pick = candidates.find(looksLikeRobReferralsTikTok) || (candidates.length === 1 ? candidates[0] : void 0);
      if (!pick) blockers.push("RCG TikTok (@robertcgregory) was not found on the RCG login.");
    } else if (slot.workspaceId === "pavilion" && slot.channel === "tiktok" && owner === "pavilion") {
      pick = candidates.find(looksLikePavilionTikTok) || (candidates.length === 1 ? candidates[0] : void 0);
      if (!pick) blockers.push(`${brandDisplayName("pavilion")} TikTok needs a matching pavilion55 channel.`);
    } else if (slot.channel === "google_business" && owner === "businessrocket") {
      const own = candidates.filter((row2) => !looksLikeCfjc(row2));
      if (own.length !== 1) blockers.push("BR Google Business could not be told apart from the other Google profile.");
      else pick = own[0];
    } else if (candidates.length !== 1) {
      blockers.push(`${slot.label} needs exactly one ${slot.channel} channel on this login. Found ${candidates.length}.`);
    } else {
      pick = candidates[0];
    }
    if (!pick) continue;
    taken.add(pick.id);
    channels.push(__spreadValues({
      workspaceId: slot.workspaceId,
      channel: slot.channel,
      bufferChannelId: pick.id
    }, bufferChannelName(pick) ? { name: bufferChannelName(pick) } : {}));
  }
  if (channels.length !== planned.length) {
    blockers.push(`${owner} map is incomplete (${channels.length} of ${planned.length}).`);
  }
  return {
    organizationId: channels.length === planned.length ? organizationId : "",
    channels: channels.length === planned.length ? channels : [],
    blockers
  };
}
async function pullBufferLogin(args) {
  const orgs = await bufferListOrganizations({ fetchImpl: args.fetchImpl, apiKey: args.apiKey });
  if (!orgs.ok) return { organizationId: "", channels: [], blockers: [orgs.error] };
  if (orgs.organizations.length === 0) {
    return { organizationId: "", channels: [], blockers: [`${args.owner} login returned no Buffer organization.`] };
  }
  const found = [];
  for (const org of orgs.organizations) {
    const listed = await bufferListChannels({
      fetchImpl: args.fetchImpl,
      apiKey: args.apiKey,
      organizationId: org.id
    });
    if (!listed.ok) return { organizationId: "", channels: [], blockers: [listed.error] };
    for (const channel of listed.channels) {
      found.push(__spreadProps(__spreadValues({}, channel), { organizationId: org.id }));
    }
  }
  return matchDiscoveredChannels(args.owner, found);
}

// src/buffer/handoff.ts
async function handoffApprovedBufferPost(args) {
  var _a, _b, _c, _d, _e, _f;
  if (!socialProductionGate("buffer handoff")) return { sent: false, reason: SOCIAL_PAUSED_LOG, deferred: true, paused: true };
  if (!socialPublishPauseGate("buffer handoff")) return { sent: false, reason: SOCIAL_PUBLISH_PAUSED_LOG, deferred: true, paused: true, publishPaused: true };
  const post = args.post;
  const kind = isBufferChannelKind(post.channel) ? post.channel : null;
  const slot = kind ? bufferSlot(post.workspaceId, kind) : null;
  if (!kind || !slot) {
    return { sent: false, reason: "This channel is not on a Buffer login." };
  }
  if (socialPastDueChannel(kind) && socialPostPastDue(post.scheduledAt)) {
    return { sent: false, reason: `Not handed to Buffer: ${SOCIAL_PAST_DUE_REASON}. It moves to its next open slot first.`, deferred: true, pastDue: true };
  }
  if (slot.mappedOnly) return { sent: false, reason: slot.mappedOnly };
  if (kind !== "tiktok" && kind !== "google_business" && kind !== "facebook" && kind !== "instagram") {
    return { sent: false, reason: "This channel does not send through Buffer." };
  }
  const workspace = normalizeBufferWorkspace(post.workspaceId);
  if (workspace === "pavilion" && kind === "google_business") {
    return { sent: false, reason: `${brandDisplayName("pavilion")} Google Business is off (awaiting Google verification).` };
  }
  const mapped = (_a = args.connection) == null ? void 0 : _a.channels.find((row2) => row2.workspaceId === workspace && row2.channel === kind);
  if (!((_b = args.connection) == null ? void 0 : _b.connected)) {
    const owner = bufferOwnerForWorkspace(workspace, kind);
    return { sent: false, reason: owner === "rcg" ? bufferKeyMissingMessage(owner) : "No Buffer key is stored for this login." };
  }
  if (!(mapped == null ? void 0 : mapped.bufferChannelId)) return { sent: false, reason: "This channel is not linked on Buffer." };
  if (post.bufferPostId) return { sent: false, reason: "Buffer already has this post." };
  if (args.waitingOnChannel >= BUFFER_FREE_QUEUE_CAP) {
    return { sent: false, reason: "Outside the 10 waiting posts for this channel." };
  }
  const queuePost = {
    id: post.id,
    workspaceId: post.workspaceId,
    channel: kind,
    scheduledAt: post.scheduledAt,
    approvedBy: "grok-bot",
    qaPassed: true,
    handoff: "pending_handoff",
    mediaUrl: post.mediaUrl,
    mediaKind: post.mediaKind,
    text: post.text,
    attempts: 0,
    retryable: false,
    inFlight: false
  };
  const built = buildBufferCreateInput(queuePost, mapped.bufferChannelId);
  if (!built.ok) return { sent: false, reason: built.error };
  const creative = await bufferCreativeProblem(__spreadProps(__spreadValues({}, queuePost), { channel: kind }), (_c = args.probeFetch) != null ? _c : fetch);
  if (creative) return { sent: false, reason: creative };
  if (!args.apiKey.trim()) return { sent: false, reason: "Buffer key is not stored." };
  const gatePost = __spreadProps(__spreadValues({ id: post.id }, post.gate || { channel: kind, caption: "", imageUrls: [] }), { channel: kind });
  let blocked = null;
  const sent = await gateBeforeSocialSend(__spreadProps(__spreadValues({
    load: async () => gatePost
  }, args.sendGate || {}), {
    send: () => ({ text: built.input.text, mediaUrl: post.mediaUrl }),
    requiredResults: args.requiredResults,
    mediaFetch: args.mediaFetch,
    alert: async (info, block) => {
      var _a2, _b2;
      blocked = block;
      if ((_a2 = args.sendGate) == null ? void 0 : _a2.alert) return args.sendGate.alert(info, block);
      try {
        await ((_b2 = args.onBlocked) == null ? void 0 : _b2.call(args, block));
      } catch (e) {
      }
    },
    hold: async (reason, block) => {
      var _a2;
      blocked = block;
      if ((_a2 = args.sendGate) == null ? void 0 : _a2.hold) await args.sendGate.hold(reason, block);
    }
  }));
  if (!sent.ok) {
    if ("deferred" in sent && sent.deferred) return { sent: false, reason: sent.reason, deferred: true };
    return __spreadValues(__spreadValues({ sent: false, reason: sent.reason }, blocked ? { blocked } : {}), ((_d = args.sendGate) == null ? void 0 : _d.hold) ? { held: true } : {});
  }
  const gate = sent.pass;
  const created = await bufferCreatePost({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, input: built.input, pass: gate });
  if (!created.ok) {
    const limited = created.status === 429;
    const wait = limited && typeof created.retryAfterMs === "number" && Number.isFinite(created.retryAfterMs) ? { retryAfterMs: Math.max(0, created.retryAfterMs) } : {};
    await args.saveMeta(__spreadValues({ bufferStatus: "failed", bufferError: created.error }, limited ? __spreadValues({ rateLimited: true }, wait) : {}));
    return __spreadValues({ sent: false, reason: created.error }, limited ? __spreadValues({ rateLimited: true }, wait) : {});
  }
  const remote = await bufferReadPost({
    fetchImpl: args.fetchImpl,
    apiKey: args.apiKey,
    organizationId: ((_e = args.connection) == null ? void 0 : _e.organizationId) || "",
    id: created.id
  });
  const classified = remote.ok ? classifyBufferRemote(remote.post) : classifyBufferRemote({ status: "scheduled", schedulingType: "automatic" });
  await args.saveMeta({
    bufferPostId: created.id,
    bufferChannelId: mapped.bufferChannelId,
    bufferStatus: classified.handoff,
    bufferError: classified.error
  });
  if (classified.notifyMe) {
    (_f = args.onNotifyMe) == null ? void 0 : _f.call(args, classified.error);
    return { sent: false, reason: classified.error };
  }
  return { sent: true, bufferPostId: created.id, status: "queued" };
}
async function pollBufferPost(args) {
  const remote = await bufferReadPost({
    fetchImpl: args.fetchImpl,
    apiKey: args.apiKey,
    organizationId: "",
    id: args.id
  });
  if (!remote.ok) return { ok: false, error: remote.error };
  const classified = classifyBufferRemote(remote.post);
  const handoff = classified.handoff === "published" || classified.handoff === "failed" ? classified.handoff : "queued";
  return {
    ok: true,
    update: { id: args.id, handoff, error: classified.error, notifyMe: classified.notifyMe }
  };
}
async function pollBufferPostWithLink(args) {
  const polled = await pollBufferPost({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, id: args.id }).catch((err) => ({
    ok: false,
    error: err instanceof Error ? err.message : String(err)
  }));
  if (!polled.ok) return polled;
  const u = polled.update;
  if (u.handoff !== "published") return { ok: true, handoff: u.handoff === "failed" ? "failed" : "queued", error: u.error, notifyMe: u.notifyMe };
  const url = await bufferReadPostLink({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, id: args.id });
  return {
    ok: true,
    handoff: "published",
    error: u.error,
    notifyMe: u.notifyMe,
    link: bufferSentLinkState({ link: url, firstSentAt: args.firstSentAt, now: args.now })
  };
}

// src/buffer/surface.ts
async function loadBufferSurfaceStates(query, owner) {
  try {
    const view = await loadBufferConnectionPublic(query, owner);
    const out = {};
    for (const row2 of (view == null ? void 0 : view.channels) || []) {
      out[`${row2.workspaceId}:${row2.channel}`] = {
        cutover: Boolean((view == null ? void 0 : view.connected) && row2.cutover),
        mapped: Boolean(row2.bufferChannelId)
      };
    }
    return out;
  } catch (e) {
    return {};
  }
}
function bufferDeskRow(workspaceId, channel, state, lastSync = "buffer") {
  const desk = channel === "tiktok" ? "Social TikTok" : "Google Business";
  const surface = channelSurface(workspaceId, channel, state || null);
  if (surface.mode === "not_managed" || surface.mode === "off" && surface.label !== "Off") {
    return { desk, connection: surface.label, lastSync: "none" };
  }
  if (!state) {
    return { desk, connection: surface.mode === "buffer" ? "Buffer on" : "Off", lastSync, error: "Live Buffer flag not read; showing the default." };
  }
  if (!state.mapped) return { desk, connection: "Buffer off (not mapped)", lastSync };
  return { desk, connection: state.cutover ? "Buffer on" : "Buffer off", lastSync };
}

// src/buffer/sync.ts
var DELETE_MUTATION = `mutation DeletePost($input: DeletePostInput!) {
  deletePost(input: $input) {
    ... on DeletePostSuccess { id }
    ... on VoidMutationError { message }
  }
}`;
var EDIT_MUTATION = `mutation EditPost($input: EditPostInput!) {
  editPost(input: $input) {
    ... on PostActionSuccess { post { id dueAt status } }
    ... on MutationError { message }
  }
}`;
var LIST_QUERY = `query ReconcilePosts($input: PostsInput!, $first: Int!, $after: String) {
  posts(first: $first, after: $after, input: $input) {
    edges { node { id status dueAt sentAt channelId externalLink schedulingType error { message } } }
    pageInfo { hasNextPage endCursor }
  }
}`;
function looksGone(message) {
  return /not\s*found|does not exist|no post|could not find|unknown post/i.test(message);
}
async function bufferDeletePost(args) {
  var _a, _b, _c, _d, _e, _f;
  const sent = await bufferGraphql({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, query: DELETE_MUTATION, variables: { input: { id: args.id } } });
  if (!sent.ok) return { ok: false, error: sent.error, retryable: sent.retryable };
  const root = sent.data;
  const message = ((_b = (_a = root.data) == null ? void 0 : _a.deletePost) == null ? void 0 : _b.message) || ((_d = (_c = root.errors) == null ? void 0 : _c[0]) == null ? void 0 : _d.message) || "";
  if (message) {
    const error = redactBufferSecret(message, args.apiKey);
    if (looksGone(message)) return { ok: true, gone: true };
    return { ok: false, error, retryable: false };
  }
  if (!((_f = (_e = root.data) == null ? void 0 : _e.deletePost) == null ? void 0 : _f.id)) return { ok: false, error: "Buffer did not confirm the delete.", retryable: true };
  return { ok: true };
}
async function bufferEditPost(args) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
  assertSocialProductionEnabled("bufferEditPost");
  assertSocialPublishNotPaused("bufferEditPost");
  if (typeof args.input.text === "string" || args.input.asset) {
    const mediaUrl = ((_b = (_a = args.input.asset) == null ? void 0 : _a.video) == null ? void 0 : _b.url) || ((_d = (_c = args.input.asset) == null ? void 0 : _c.image) == null ? void 0 : _d.url) || "";
    if (typeof args.input.text !== "string" || !publishPassCovers(args.pass, { text: args.input.text, mediaUrl })) {
      return { ok: false, error: "Blocked before send (gate.pass): a Buffer text or media edit needs a publish-gate pass for the full new payload.", retryable: false };
    }
  }
  const input = { id: args.input.id };
  if (args.input.dueAt) {
    input.dueAt = args.input.dueAt;
    input.schedulingType = "automatic";
    input.mode = "customScheduled";
  }
  if (typeof args.input.text === "string") input.text = args.input.text;
  if (args.input.asset) input.assets = [args.input.asset];
  const sent = await bufferGraphql({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, query: EDIT_MUTATION, variables: { input } });
  if (!sent.ok) return { ok: false, error: sent.error, retryable: sent.retryable };
  const root = sent.data;
  const message = ((_f = (_e = root.data) == null ? void 0 : _e.editPost) == null ? void 0 : _f.message) || ((_h = (_g = root.errors) == null ? void 0 : _g[0]) == null ? void 0 : _h.message) || "";
  if (message) return { ok: false, error: redactBufferSecret(message, args.apiKey), retryable: false, gone: looksGone(message) };
  if (!((_k = (_j = (_i = root.data) == null ? void 0 : _i.editPost) == null ? void 0 : _j.post) == null ? void 0 : _k.id)) return { ok: false, error: "Buffer did not confirm the edit.", retryable: true };
  return { ok: true, dueAt: String(root.data.editPost.post.dueAt || "") };
}
var BUFFER_LIST_PAGE_SIZE = 50;
var BUFFER_LIST_MAX_PAGES = 6;
async function bufferListPosts(args) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const posts = [];
  const maxPages = (_a = args.maxPages) != null ? _a : BUFFER_LIST_MAX_PAGES;
  let after = null;
  let requests = 0;
  for (let page = 0; page < maxPages; page += 1) {
    const filter = { status: args.statuses, channelIds: args.channelIds };
    if (args.dueAfter) filter.dueAt = { start: args.dueAfter };
    const sent = await bufferGraphql({
      fetchImpl: args.fetchImpl,
      apiKey: args.apiKey,
      query: LIST_QUERY,
      variables: {
        first: (_b = args.pageSize) != null ? _b : BUFFER_LIST_PAGE_SIZE,
        after,
        input: { organizationId: args.organizationId, filter, sort: [{ field: "dueAt", direction: "desc" }] }
      }
    });
    requests += 1;
    if (!sent.ok) return { ok: false, error: sent.error, requests };
    const root = sent.data;
    const message = (_d = (_c = root.errors) == null ? void 0 : _c[0]) == null ? void 0 : _d.message;
    if (message) return { ok: false, error: redactBufferSecret(message, args.apiKey), requests };
    for (const edge of ((_f = (_e = root.data) == null ? void 0 : _e.posts) == null ? void 0 : _f.edges) || []) {
      const n = edge.node;
      if (!(n == null ? void 0 : n.id)) continue;
      posts.push({
        id: String(n.id),
        status: String(n.status || ""),
        dueAt: String(n.dueAt || ""),
        sentAt: String(n.sentAt || ""),
        channelId: String(n.channelId || ""),
        externalLink: String(n.externalLink || ""),
        schedulingType: String(n.schedulingType || ""),
        error: String(((_g = n.error) == null ? void 0 : _g.message) || "")
      });
    }
    const info = (_i = (_h = root.data) == null ? void 0 : _h.posts) == null ? void 0 : _i.pageInfo;
    if (!(info == null ? void 0 : info.hasNextPage) || !info.endCursor) return { ok: true, posts, truncated: false, requests };
    after = info.endCursor;
  }
  return { ok: true, posts, truncated: true, requests };
}
var BUFFER_SENDING_STATUSES = ["scheduled", "publishing"];
var DONE_STATUSES = /* @__PURE__ */ new Set(["published", "partial"]);
function sameInstant(a, b) {
  const x = Date.parse(a);
  const y = Date.parse(b);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return a === b;
  return Math.abs(x - y) < 6e4;
}
function norm2(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}
function planBufferSync(before, after) {
  const id = String((before == null ? void 0 : before.bufferPostId) || "").trim();
  if (!before || !id) return { action: "none", reason: "Not handed to Buffer." };
  if (DONE_STATUSES.has(before.status)) return { action: "none", reason: "Already published." };
  if (!after) return { action: "withdraw", bufferPostId: id, reason: "Post deleted." };
  if (after.bufferPostId && after.bufferPostId !== id) return { action: "none", reason: "Handed to Buffer again under a new id." };
  if (DONE_STATUSES.has(after.status)) return { action: "none", reason: "Published." };
  if (!BUFFER_SENDING_STATUSES.includes(after.status)) {
    return { action: "withdraw", bufferPostId: id, reason: `Post is now ${after.status}.` };
  }
  const content = [];
  if (norm2(after.text) && norm2(after.text) !== norm2(before.text)) content.push("text");
  if (after.mediaUrl !== void 0 && (after.mediaUrl || "") !== (before.mediaUrl || "")) content.push("media");
  if (content.length) {
    return { action: "withdraw", bufferPostId: id, reason: `Changed ${content.join(", ")} after the hand-off; withdrawn until preflight and approval pass on the new version.` };
  }
  const edit = { action: "edit", bufferPostId: id, reason: "" };
  if (after.scheduledAt && !sameInstant(before.scheduledAt, after.scheduledAt)) edit.dueAt = after.scheduledAt;
  if (!edit.dueAt) return { action: "none", reason: "No change Buffer needs." };
  edit.reason = "Changed time.";
  return edit;
}
async function executeBufferSync(args) {
  var _a;
  const plan = args.plan;
  if (plan.action === "none") return { outcome: "none", reason: plan.reason };
  const id = plan.bufferPostId;
  try {
    if (!args.apiKey.trim()) {
      const error = "Buffer key is not stored, so the Buffer post could not be changed.";
      return plan.action === "withdraw" ? { outcome: "withdraw_failed", bufferPostId: id, reason: plan.reason, error } : { outcome: "edit_failed", bufferPostId: id, reason: plan.reason, error };
    }
    const remote = await bufferReadPost({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, organizationId: "", id });
    if (remote.ok && (remote.post.status === "sent" || remote.post.status === "sending")) {
      const link = remote.post.status === "sent" ? await bufferReadPostLink({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, id }) : "";
      return { outcome: "already_sent", bufferPostId: id, reason: plan.reason, link, sentAt: "" };
    }
    if (!remote.ok && looksGone(remote.error)) {
      return { outcome: "withdrawn", bufferPostId: id, reason: plan.reason, gone: true };
    }
    const nowMs = ((_a = args.now) != null ? _a : /* @__PURE__ */ new Date()).getTime();
    const pastDue = plan.action === "edit" && plan.dueAt && Date.parse(plan.dueAt) <= nowMs + 6e4;
    if (plan.action === "withdraw" || pastDue) {
      const reason = pastDue ? `${plan.reason} New time has passed; withdrawn for the catch-up to hand over again.` : plan.reason;
      const del = await bufferDeletePost({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, id });
      if (del.ok) return __spreadValues({ outcome: "withdrawn", bufferPostId: id, reason }, del.gone ? { gone: true } : {});
      return { outcome: "withdraw_failed", bufferPostId: id, reason, error: del.error };
    }
    const edited = await bufferEditPost({
      fetchImpl: args.fetchImpl,
      apiKey: args.apiKey,
      input: __spreadValues(__spreadValues(__spreadValues({ id }, plan.dueAt ? { dueAt: plan.dueAt } : {}), plan.text ? { text: plan.text } : {}), plan.asset ? { asset: plan.asset } : {})
    });
    if (edited.ok) return __spreadValues({ outcome: "edited", bufferPostId: id, reason: plan.reason }, edited.dueAt ? { dueAt: edited.dueAt } : {});
    return { outcome: "edit_failed", bufferPostId: id, reason: plan.reason, error: edited.error };
  } catch (err) {
    const error = redactBufferSecret(err instanceof Error ? err.message : String(err), args.apiKey);
    return plan.action === "withdraw" ? { outcome: "withdraw_failed", bufferPostId: id, reason: plan.reason, error } : { outcome: "edit_failed", bufferPostId: id, reason: plan.reason, error };
  }
}
function bufferSyncMetaPatch(outcome, meta = {}, now = /* @__PURE__ */ new Date()) {
  const at = now.toISOString();
  const prior = Array.isArray(meta == null ? void 0 : meta.bufferWithdrawnIds) ? meta.bufferWithdrawnIds.map(String) : [];
  switch (outcome.outcome) {
    case "none":
      return null;
    case "withdrawn":
      return {
        bufferPostId: "",
        bufferStatus: "withdrawn",
        bufferError: "",
        bufferWithdrawnAt: at,
        bufferWithdrawnIds: Array.from(/* @__PURE__ */ new Set([...prior, outcome.bufferPostId]))
      };
    case "withdraw_failed":
      return { bufferStatus: "withdraw_failed", bufferError: `Could not withdraw the Buffer post: ${outcome.error}`.slice(0, 500), bufferSyncAt: at };
    case "edited":
      return __spreadValues({ bufferStatus: "queued", bufferError: "", bufferSyncAt: at }, outcome.dueAt ? { bufferDueAt: outcome.dueAt } : {});
    case "edit_failed":
      return { bufferStatus: "edit_failed", bufferError: `Could not update the Buffer post: ${outcome.error}`.slice(0, 500), bufferSyncAt: at };
    case "already_sent":
      return __spreadValues({ bufferStatus: "published", bufferError: "", bufferSyncAt: at }, outcome.link ? { bufferLink: outcome.link } : {});
  }
}
function bufferIdsOfMeta(meta) {
  const current = /* @__PURE__ */ new Set();
  const m = meta || {};
  if (typeof m.bufferPostId === "string" && m.bufferPostId.trim()) current.add(m.bufferPostId.trim());
  if (m.bufferPostIds && typeof m.bufferPostIds === "object") {
    for (const v of Object.values(m.bufferPostIds)) if (typeof v === "string" && v.trim()) current.add(v.trim());
  }
  const withdrawn = Array.isArray(m.bufferWithdrawnIds) ? m.bufferWithdrawnIds.map(String).filter((id) => id && !current.has(id)) : [];
  return { current: [...current], withdrawn };
}
async function syncBufferAfterChange(args) {
  const plan = planBufferSync(args.before, args.after);
  const outcome = await executeBufferSync({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, plan, now: args.now });
  return { plan, outcome, metaPatch: bufferSyncMetaPatch(outcome, args.meta, args.now) };
}

// src/buffer/reconcile.ts
var BUFFER_RECONCILE_CHECK = { id: "buffer.reconcile", version: 1 };
var BUFFER_RECONCILE_STALE_HOURS = 26;
var BUFFER_RECONCILE_SENT_LOOKBACK_DAYS = 14;
function bufferReconcileRowFromMeta(row2) {
  const ids = bufferIdsOfMeta(row2.aiMeta);
  const _a = row2, { aiMeta: _meta } = _a, rest = __objRest(_a, ["aiMeta"]);
  void _meta;
  return __spreadProps(__spreadValues({}, rest), { bufferPostIds: ids.current, withdrawnBufferIds: ids.withdrawn });
}
function bufferReconcileRowClass(status) {
  const s = String(status || "").toLowerCase();
  if (s === "scheduled" || s === "publishing") return "sending";
  if (s === "published" || s === "partial") return "published";
  if (s === "cancelled" || s === "canceled" || s === "removed" || s === "deleted" || s === "draft" || s === "archived") return "withdrawn";
  if (s === "failed") return "failed";
  return "other";
}
function sameInstant2(a, b) {
  const x = Date.parse(a);
  const y = Date.parse(b);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return a === b;
  return Math.abs(x - y) < 6e4;
}
function short(iso3) {
  const t = Date.parse(iso3);
  return Number.isFinite(t) ? new Date(t).toISOString().slice(0, 16).replace("T", " ") + "Z" : iso3 || "?";
}
function planBufferReconcile(input) {
  var _a, _b;
  const now = (_a = input.now) != null ? _a : /* @__PURE__ */ new Date();
  const out = [];
  const current = /* @__PURE__ */ new Map();
  const withdrawn = /* @__PURE__ */ new Map();
  for (const row2 of input.rows) {
    for (const id of row2.bufferPostIds) current.set(id, row2);
    for (const id of row2.withdrawnBufferIds || []) if (!current.has(id)) withdrawn.set(id, row2);
  }
  const seen = /* @__PURE__ */ new Set();
  for (const post of input.remote) {
    seen.add(post.id);
    const row2 = current.get(post.id);
    const old = row2 ? null : withdrawn.get(post.id);
    const base = __spreadValues({
      bufferPostId: post.id,
      bufferStatus: post.status,
      bufferDueAt: post.dueAt
    }, row2 || old ? { rowId: (row2 || old).id, workspaceId: (row2 || old).workspaceId, channel: (row2 || old).channel, rowStatus: (row2 || old).status, rowScheduledAt: (row2 || old).scheduledAt } : {});
    if (post.status === "sent") {
      const link = /^https:\/\//i.test(post.externalLink) ? post.externalLink : "";
      if (old) {
        out.push(__spreadProps(__spreadValues({}, base), { kind: "withdrawn_but_sent", action: "flag", link, sentAt: post.sentAt, detail: `Buffer sent ${post.id} (${link || "no link"}) although ${old.id} had withdrawn it. Check for a duplicate.` }));
      } else if (!row2) {
        out.push(__spreadProps(__spreadValues({}, base), { kind: "sent_orphan", action: "flag", link, sentAt: post.sentAt, detail: `Buffer sent ${post.id} on ${short(post.sentAt || post.dueAt)} (${link || "no link"}) and no post row has it.` }));
      } else if (bufferReconcileRowClass(row2.status) !== "published") {
        if (link) {
          out.push(__spreadProps(__spreadValues({}, base), { kind: "sent_not_published", action: "mark_published", link, sentAt: post.sentAt, detail: `Buffer sent ${post.id} on ${short(post.sentAt || post.dueAt)}; ${row2.id} is ${row2.status}. Mark published with ${link}.` }));
        } else {
          out.push(__spreadProps(__spreadValues({}, base), { kind: "sent_no_link", action: "flag", sentAt: post.sentAt, detail: `Buffer sent ${post.id} but gave no live link; ${row2.id} is ${row2.status}. Check the channel (publish.platform-id).` }));
        }
      }
      continue;
    }
    if (post.status === "scheduled" || post.status === "needs_approval" || post.status === "draft") {
      if (old) {
        out.push(__spreadProps(__spreadValues({}, base), { kind: "queued_withdrawn_id", action: "delete_in_buffer", detail: `Buffer still holds ${post.id} for ${short(post.dueAt)}, which ${old.id} withdrew. Delete it in Buffer.` }));
        continue;
      }
      if (!row2) {
        out.push(__spreadProps(__spreadValues({}, base), { kind: "queued_orphan", action: "flag", detail: `Buffer holds ${post.id} for ${short(post.dueAt)} and no post row has it. Check it in Buffer.` }));
        continue;
      }
      const cls = bufferReconcileRowClass(row2.status);
      if (cls === "withdrawn") {
        out.push(__spreadProps(__spreadValues({}, base), { kind: "queued_but_withdrawn", action: "delete_in_buffer", detail: `${row2.id} is ${row2.status} but Buffer will still send ${post.id} on ${short(post.dueAt)}. Delete it in Buffer.` }));
      } else if (cls === "published") {
        out.push(__spreadProps(__spreadValues({}, base), { kind: "queued_but_published", action: "flag", detail: `${row2.id} is ${row2.status} but Buffer will send ${post.id} again on ${short(post.dueAt)}. Check for a duplicate.` }));
      } else if (cls === "failed") {
        out.push(__spreadProps(__spreadValues({}, base), { kind: "queued_but_failed", action: "flag", detail: `${row2.id} is failed but Buffer will send ${post.id} on ${short(post.dueAt)}.` }));
      } else if (cls === "sending" && row2.scheduledAt && post.dueAt && !sameInstant2(row2.scheduledAt, post.dueAt)) {
        const future = Date.parse(row2.scheduledAt) > now.getTime() + 6e4;
        out.push(__spreadProps(__spreadValues({}, base), {
          kind: "due_mismatch",
          action: future ? "edit_due" : "flag",
          detail: `${row2.id} is scheduled for ${short(row2.scheduledAt)} but Buffer has ${post.id} at ${short(post.dueAt)}.${future ? " Move Buffer to the row time." : " Row time has passed; check it."}`
        }));
      }
      continue;
    }
    if (post.status === "error") {
      if (row2 && bufferReconcileRowClass(row2.status) === "sending") {
        out.push(__spreadProps(__spreadValues({}, base), { kind: "error_not_failed", action: "mark_failed", error: post.error || "Buffer reported an error.", detail: `Buffer could not send ${post.id}: ${post.error || "error"}. Mark ${row2.id} failed.` }));
      }
      continue;
    }
  }
  if (input.listComplete !== false) {
    for (const row2 of input.rows) {
      if (bufferReconcileRowClass(row2.status) !== "sending") continue;
      const due = Date.parse(row2.scheduledAt);
      if (!Number.isFinite(due) || due <= now.getTime()) continue;
      for (const id of row2.bufferPostIds) {
        if (seen.has(id)) continue;
        out.push({
          kind: "missing_in_buffer",
          action: "flag",
          bufferPostId: id,
          rowId: row2.id,
          workspaceId: row2.workspaceId,
          channel: row2.channel,
          rowStatus: row2.status,
          rowScheduledAt: row2.scheduledAt,
          detail: `${row2.id} is scheduled for ${short(row2.scheduledAt)} with Buffer id ${id}, but Buffer does not list it. It will not go out.`
        });
      }
    }
  }
  const staleHours = (_b = input.staleHours) != null ? _b : BUFFER_RECONCILE_STALE_HOURS;
  const lastOk = input.lastOkAt ? Date.parse(input.lastOkAt) : NaN;
  if (!Number.isFinite(lastOk) || now.getTime() - lastOk > staleHours * 36e5) {
    out.push({
      kind: "stale_poll",
      action: "flag",
      detail: Number.isFinite(lastOk) ? `Last good Buffer call was ${short(input.lastOkAt)}, more than ${staleHours} hours ago. The Buffer poll is not running.` : "No good Buffer call was ever recorded (last_ok_at is empty). The Buffer poll is not running."
    });
  }
  return out;
}
function countActions(findings) {
  const c = { mark_published: 0, delete_in_buffer: 0, edit_due: 0, mark_failed: 0, flag: 0 };
  for (const f of findings) c[f.action] += 1;
  return c;
}
async function runBufferReconcile(args) {
  var _a, _b, _c, _d, _e, _f;
  const now = (_a = args.now) != null ? _a : /* @__PURE__ */ new Date();
  const report = {
    check: BUFFER_RECONCILE_CHECK,
    owner: args.owner,
    dryRun: args.dryRun,
    at: now.toISOString(),
    listed: { scheduled: 0, sent: 0, error: 0, truncated: false, requests: 0 },
    rows: args.rows.length,
    findings: [],
    applied: [],
    counts: countActions([])
  };
  if (!args.apiKey.trim() || !args.organizationId || !args.channelIds.length) {
    report.error = !args.apiKey.trim() ? "No Buffer key for this login." : "No Buffer organization or mapped channel for this login.";
    return report;
  }
  const live = await bufferListChannels({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, organizationId: args.organizationId });
  report.listed.requests += 1;
  const missingChannels = live.ok ? args.channelIds.filter((id) => !live.channels.some((c) => c.id === id)) : [];
  const channelIds = live.ok ? args.channelIds.filter((id) => live.channels.some((c) => c.id === id)) : args.channelIds;
  const channelFindings = missingChannels.map((id) => ({
    kind: "channel_not_in_buffer",
    action: "flag",
    detail: `Mapped Buffer channel ${id} is not on the ${args.owner} Buffer login any more (disconnected). Re-link it or remove it from the map; posts handed to it cannot go out.`
  }));
  if (!channelIds.length) {
    report.error = "No mapped channel is on the Buffer login.";
    report.findings = channelFindings;
    report.counts = countActions(report.findings);
    return report;
  }
  const since = new Date(now.getTime() - ((_b = args.sentLookbackDays) != null ? _b : BUFFER_RECONCILE_SENT_LOOKBACK_DAYS) * 864e5).toISOString();
  const common = { fetchImpl: args.fetchImpl, apiKey: args.apiKey, organizationId: args.organizationId, channelIds };
  const queued = await bufferListPosts(__spreadProps(__spreadValues({}, common), { statuses: ["scheduled", "needs_approval", "draft"] }));
  const sent = queued.ok ? await bufferListPosts(__spreadProps(__spreadValues({}, common), { statuses: ["sent"], dueAfter: since })) : null;
  const errored = queued.ok && (sent == null ? void 0 : sent.ok) ? await bufferListPosts(__spreadProps(__spreadValues({}, common), { statuses: ["error"], dueAfter: since })) : null;
  report.listed.requests += queued.requests + ((sent == null ? void 0 : sent.requests) || 0) + ((errored == null ? void 0 : errored.requests) || 0);
  const failed = !queued.ok ? queued : sent && !sent.ok ? sent : errored && !errored.ok ? errored : null;
  if (failed && !failed.ok) {
    report.error = `Buffer list failed: ${failed.error}`;
    return report;
  }
  const q = queued.ok ? queued.posts : [];
  const s = sent && sent.ok ? sent.posts : [];
  const e = errored && errored.ok ? errored.posts : [];
  report.listed = { scheduled: q.length, sent: s.length, error: e.length, truncated: Boolean(queued.ok && queued.truncated), requests: report.listed.requests };
  if (!args.dryRun) await ((_d = (_c = args.apply) == null ? void 0 : _c.markOk) == null ? void 0 : _d.call(_c).catch(() => void 0));
  report.findings = [
    ...channelFindings,
    ...planBufferReconcile({
      remote: [...q, ...s, ...e],
      rows: args.rows,
      now,
      lastOkAt: args.lastOkAt,
      listComplete: !(queued.ok && queued.truncated)
    })
  ];
  report.counts = countActions(report.findings);
  if (args.dryRun) return report;
  for (const f of report.findings) {
    try {
      if (f.action === "delete_in_buffer" && f.bufferPostId) {
        const del = await bufferDeletePost({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, id: f.bufferPostId });
        if (del.ok && f.rowId && f.workspaceId && f.kind === "queued_but_withdrawn") {
          await ((_f = (_e = args.apply) == null ? void 0 : _e.saveMeta) == null ? void 0 : _f.call(_e, f.rowId, f.workspaceId, { bufferPostId: "", bufferStatus: "withdrawn", bufferError: "", bufferWithdrawnAt: now.toISOString(), bufferWithdrawnIds: [f.bufferPostId] }));
        }
        report.applied.push({ finding: f, ok: del.ok, note: del.ok ? del.gone ? "already gone" : "deleted in Buffer" : del.error });
      } else if (f.action === "edit_due" && f.bufferPostId && f.rowScheduledAt) {
        const ed = await bufferEditPost({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, input: { id: f.bufferPostId, dueAt: f.rowScheduledAt } });
        report.applied.push({ finding: f, ok: ed.ok, note: ed.ok ? `moved to ${f.rowScheduledAt}` : ed.error });
      } else if (f.action === "mark_published" && f.rowId && f.link && args.apply) {
        await args.apply.markPublished(__spreadProps(__spreadValues({}, f), { rowId: f.rowId, link: f.link }));
        report.applied.push({ finding: f, ok: true, note: "row marked published" });
      } else if (f.action === "mark_failed" && f.rowId && args.apply) {
        await args.apply.markFailed(__spreadProps(__spreadValues({}, f), { rowId: f.rowId, error: f.error || "Buffer reported an error." }));
        report.applied.push({ finding: f, ok: true, note: "row marked failed" });
      }
    } catch (err) {
      report.applied.push({ finding: f, ok: false, note: err instanceof Error ? err.message.slice(0, 200) : "failed" });
    }
  }
  return report;
}
function bufferReconcileReportLines(report) {
  const lines = [
    `${report.check.id}@${report.check.version} ${report.owner}${report.dryRun ? " (dry run: nothing changed)" : ""} at ${report.at}`,
    `Buffer listed: ${report.listed.scheduled} queued, ${report.listed.sent} sent (14 days), ${report.listed.error} error${report.listed.truncated ? " (queue list cut off)" : ""}; ${report.rows} rows with a Buffer id.`
  ];
  if (report.error) lines.push(`Error: ${report.error}`);
  const c = report.counts;
  lines.push(
    `${report.dryRun ? "Would" : "Did"}: mark published ${c.mark_published}, delete in Buffer ${c.delete_in_buffer}, move in Buffer ${c.edit_due}, mark failed ${c.mark_failed}; flags ${c.flag}.`
  );
  for (const f of report.findings) lines.push(`- [${f.action}] ${f.kind}: ${f.detail}`);
  for (const a of report.applied.filter((x) => !x.ok)) lines.push(`! ${a.finding.kind} ${a.finding.bufferPostId || ""}: ${a.note}`);
  return lines;
}
function bufferReconcileAlert(report) {
  if (!report.findings.length && !report.error) return null;
  const day = report.at.slice(0, 10);
  return {
    title: `Buffer reconcile ${report.owner}: ${report.findings.length} mismatch${report.findings.length === 1 ? "" : "es"}${report.error ? " (error)" : ""}`,
    body: `${bufferReconcileReportLines(report).join("\n")}

Check: ${report.check.id}@${report.check.version}.`,
    fingerprint: `buffer-reconcile:${report.owner}:${day}`
  };
}

// src/publish-guard.ts
var PUBLISH_PLATFORM_ID_CHECK = { id: "publish.platform-id", version: 1 };
function guardPublishedTransition(input) {
  var _a;
  if (input.nextStatus !== "published") return null;
  const check = `${PUBLISH_PLATFORM_ID_CHECK.id}@${PUBLISH_PLATFORM_ID_CHECK.version}`;
  const networks = input.networks.length ? [...input.networks] : [];
  if (!networks.length) {
    const reason = "Not verified: the post has no network, so nothing can prove it went out.";
    return { status: "failed", error: [input.error, reason].filter(Boolean).join("; "), missing: [], proof: { ok: false, reason, check } };
  }
  const verdict = socialRowPublishVerdict({ networks, externalPostIds: input.externalPostIds || {}, liveLinks: input.liveLinks || {} });
  if (verdict.state === "published") {
    return { status: "published", error: (_a = input.error) != null ? _a : null, missing: [], proof: { ok: true, reason: "", check } };
  }
  const someLive = verdict.missing.length < networks.length;
  const error = [input.error, verdict.reason].filter((x) => x && String(x).trim()).join("; ");
  return { status: someLive ? "partial" : "failed", error, missing: verdict.missing, proof: { ok: false, reason: verdict.reason, check } };
}

// src/auto-fill.ts
var AUTO_FILL_DEFAULT_ON = true;
var AUTO_FILL_ACTOR = "auto-fill";
var AUTO_FILL_MIN_HOURS_BETWEEN = 20;
var AUTO_FILL_NEXT_MONTH_LEAD_DAYS = 7;
function autoFillEnabled(setting) {
  if (setting === false || setting === 0) return false;
  if (typeof setting === "string" && /^(false|off|0|no|disabled)$/i.test(setting.trim())) return false;
  return AUTO_FILL_DEFAULT_ON;
}
function ymdInZone(at, timeZone) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(at);
  const n = (t) => {
    var _a;
    return Number((_a = parts.find((p) => p.type === t)) == null ? void 0 : _a.value);
  };
  return { y: n("year"), m: n("month"), d: n("day") };
}
var pad = (n) => String(n).padStart(2, "0");
var lastDay = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
function autoFillThrough(now, timeZone = "America/New_York", leadDays = AUTO_FILL_NEXT_MONTH_LEAD_DAYS) {
  const { y, m, d } = ymdInZone(now, timeZone);
  const end = lastDay(y, m);
  if (end - d >= leadDays) return `${y}-${pad(m)}-${pad(end)}`;
  const ny = m === 12 ? y + 1 : y;
  const nm = m === 12 ? 1 : m + 1;
  return `${ny}-${pad(nm)}-${pad(lastDay(ny, nm))}`;
}
function autoFillAction(input) {
  var _a;
  if (!autoFillEnabled(input.setting)) return { action: "idle", reason: "Auto-fill is turned off for this desk." };
  if (input.running) return { action: "step", jobId: input.running.id, reason: "A fill is running; ran its next step." };
  if (input.openSlots === null) return { action: "idle", reason: "Open slots could not be counted; nothing started." };
  if (input.openSlots <= 0) return { action: "idle", reason: "No open slots." };
  const minHours = (_a = input.minHoursBetween) != null ? _a : AUTO_FILL_MIN_HOURS_BETWEEN;
  const last = input.lastAutoStartedAt ? Date.parse(input.lastAutoStartedAt) : NaN;
  if (Number.isFinite(last) && input.now.getTime() - last < minHours * 36e5) {
    const hours = Math.max(1, Math.ceil((last + minHours * 36e5 - input.now.getTime()) / 36e5));
    return { action: "idle", reason: `${input.openSlots} open slot${input.openSlots === 1 ? "" : "s"}; the last auto-fill started under ${minHours} hours ago. Next try in about ${hours} hour${hours === 1 ? "" : "s"}.` };
  }
  return {
    action: "start",
    through: autoFillThrough(input.now, input.timeZone),
    reason: `${input.openSlots} open slot${input.openSlots === 1 ? "" : "s"}; started a fill.`
  };
}
function autoFillHeldAlert(input) {
  const held = input.rows.filter((r) => r.outcome === "held");
  const errors = input.rows.filter((r) => r.outcome === "error");
  if (!held.length && !errors.length) return null;
  const label2 = input.labelFor || ((id) => id);
  const byChannel = /* @__PURE__ */ new Map();
  for (const r of [...held, ...errors]) {
    const c = byChannel.get(r.channel) || { held: 0, errors: 0, checks: /* @__PURE__ */ new Map(), errorNote: "" };
    if (r.outcome === "held") c.held += 1;
    else {
      c.errors += 1;
      if (!c.errorNote && r.reason) c.errorNote = r.reason.replace(/\s+/g, " ").slice(0, 160);
    }
    for (const id of r.failedChecks || []) c.checks.set(id, (c.checks.get(id) || 0) + 1);
    byChannel.set(r.channel, c);
  }
  const lines = [...byChannel.entries()].sort((a, b) => b[1].held + b[1].errors - (a[1].held + a[1].errors)).map(([channel, c]) => {
    const parts = [];
    if (c.held) {
      const rules = [...c.checks.entries()].sort((a, b) => b[1] - a[1]).map(([id, n]) => `${label2(id)} (${n})`);
      parts.push(`${c.held} draft${c.held === 1 ? "" : "s"} failed preflight and stay${c.held === 1 ? "s" : ""} a draft${rules.length ? `: ${rules.join(", ")}` : ""}`);
    }
    if (c.errors) parts.push(`${c.errors} could not be drafted${c.errorNote ? ` (${c.errorNote})` : ""}`);
    return `${channel}: ${parts.join("; ")}.`;
  });
  const total = held.length + errors.length;
  return {
    title: `${input.brandLabel}: auto-fill left ${total} slot${total === 1 ? "" : "s"} unscheduled`,
    lines,
    held: held.length,
    errors: errors.length
  };
}

// src/cancel-sweep.ts
var SWEEP_DUE_SOON_DAYS = 7;
var DAY_MS4 = 864e5;
var GOING_OUT = /* @__PURE__ */ new Set(["scheduled", "publishing"]);
function ms(at) {
  if (!at) return NaN;
  return at instanceof Date ? at.getTime() : Date.parse(String(at));
}
function label(p) {
  var _a;
  const topic = typeof ((_a = p.aiMeta) == null ? void 0 : _a.topic) === "string" ? p.aiMeta.topic : "";
  const hook = String(p.caption || "").split("\n").find((l) => l.trim()) || "";
  return (String(p.title || "").trim() || topic.trim() || hook.trim() || "(no title)").replace(/\s+/g, " ").slice(0, 90);
}
function sweepDueSoon(toCancel, opts = {}) {
  var _a;
  const now = (opts.now || /* @__PURE__ */ new Date()).getTime();
  const until = now + ((_a = opts.days) != null ? _a : SWEEP_DUE_SOON_DAYS) * DAY_MS4;
  const tz = opts.timeZone || "America/New_York";
  const fmt = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" });
  return toCancel.map((p) => ({ p, t: ms(p.scheduledAt) })).filter(({ p, t }) => GOING_OUT.has(String(p.status || "").toLowerCase()) && Number.isFinite(t) && t >= now && t <= until).sort((a, b) => a.t - b.t || a.p.id.localeCompare(b.p.id)).map(({ p, t }) => ({ id: p.id, brand: String(p.brand || "").trim(), channel: p.channel, status: String(p.status), scheduledAt: new Date(t).toISOString(), when: `${fmt.format(new Date(t))} ET`, what: label(p) }));
}
function sweepApprovalToken(rows) {
  if (!rows.length) return "";
  return preflightHash(rows.map((r) => `${r.id}|${r.scheduledAt}|${r.status}`).join("\n"));
}
function renderSweepDueSoon(rows, opts = {}) {
  var _a;
  const days = (_a = opts.days) != null ? _a : SWEEP_DUE_SOON_DAYS;
  const total = opts.total === void 0 ? "" : ` (of ${opts.total} this sweep would cancel)`;
  if (!rows.length) return `No post this sweep would cancel is due in the next ${days} days${total}.`;
  return [
    `${rows.length} post${rows.length === 1 ? "" : "s"} this sweep would cancel ${rows.length === 1 ? "is" : "are"} due in the next ${days} days${total}:`,
    ...rows.map((r) => `- ${r.when}: ${r.brand ? `${r.brand}, ` : ""}${r.channel}, ${r.status}: "${r.what}" (${r.id})`),
    `Nothing is cancelled until Rob says yes to this list. Approval token: ${sweepApprovalToken(rows)}`
  ].join("\n");
}
function sweepCommitGate(input) {
  var _a, _b, _c;
  const dueSoon = sweepDueSoon(input.toCancel, input);
  if (!dueSoon.length) return { ok: true, dueSoon, reason: "Nothing this sweep cancels is due soon." };
  const token = sweepApprovalToken(dueSoon);
  const report = renderSweepDueSoon(dueSoon, { days: input.days, total: input.toCancel.length });
  const by = String(((_a = input.approval) == null ? void 0 : _a.by) || "").trim();
  const given = String(((_b = input.approval) == null ? void 0 : _b.token) || "").trim();
  if (!by || !given) return { ok: false, dueSoon, token, report, reason: `Refused: ${dueSoon.length} post${dueSoon.length === 1 ? "" : "s"} due in the next ${(_c = input.days) != null ? _c : SWEEP_DUE_SOON_DAYS} days would be cancelled and Rob has not said yes to the list.` };
  if (given !== token) return { ok: false, dueSoon, token, report, reason: "Refused: the list of posts due soon changed since it was approved. Show the new list and get a new yes." };
  return { ok: true, dueSoon, reason: `Approved by ${by} for this list of ${dueSoon.length}.` };
}
function assertSweepMayCommit(input) {
  const gate = sweepCommitGate(input);
  if (!gate.ok) throw new Error(`${gate.reason}
${gate.report}`);
  return gate.dueSoon;
}

// src/render-queue.ts
import { randomUUID } from "crypto";
var RENDER_JOB_TABLE = "hskrg_social_render_jobs";
var RENDER_LEASE_MS = 8 * 6e4;
var RENDER_MAX_ATTEMPTS = 4;
var RENDER_BACKOFF_MS = [2 * 6e4, 8 * 6e4, 30 * 6e4];
function renderGroupKey(post) {
  const g = (post.aiMeta || {}).videoGroupId;
  return typeof g === "string" && g.trim() ? g.trim() : `post:${post.id}`;
}
function renderBackoffMs(attempts) {
  const i = Math.max(0, Math.min(RENDER_BACKOFF_MS.length - 1, attempts - 1));
  return RENDER_BACKOFF_MS[i];
}
var VOICE_CHARS_SHORT = Math.round((SHORT_VOICE_CHARS.min + SHORT_VOICE_CHARS.max) / 2);
var VOICE_CHARS_LONG = 4200;
function estimateVoiceChars(kind, script) {
  const n = String(script || "").trim().length;
  if (n > 0) return kind === "short" ? Math.max(n, SHORT_VOICE_CHARS.min) : n;
  return kind === "long" ? VOICE_CHARS_LONG : VOICE_CHARS_SHORT;
}
function newRenderJob(input, now = /* @__PURE__ */ new Date()) {
  var _a, _b;
  const at = now.toISOString();
  const postIds = [...new Set([input.postId, ...input.postIds || []].filter(Boolean))];
  return {
    id: `rj_${randomUUID()}`,
    brand: input.brand,
    workspaceId: input.workspaceId,
    postId: input.postId,
    postIds,
    groupKey: input.groupKey || `post:${input.postId}`,
    kind: input.kind,
    status: "queued",
    attempts: 0,
    maxAttempts: Math.max(1, Math.min(8, Math.floor((_a = input.maxAttempts) != null ? _a : RENDER_MAX_ATTEMPTS))),
    runAfter: at,
    leaseToken: null,
    leaseUntil: null,
    lastError: null,
    voiceChars: Math.max(0, Math.floor((_b = input.voiceChars) != null ? _b : estimateVoiceChars(input.kind))),
    result: null,
    createdAt: at,
    updatedAt: at,
    finishedAt: null
  };
}
function renderJobClaimable(job, now) {
  if (job.status === "queued") return Date.parse(job.runAfter) <= now.getTime();
  if (job.status === "running") return !job.leaseUntil || Date.parse(job.leaseUntil) <= now.getTime();
  return false;
}
function memoryRenderQueueStore(seed = []) {
  const jobs = seed.map((j) => __spreadValues({}, j));
  const live = (j) => j.status === "queued" || j.status === "running";
  return {
    jobs,
    async enqueue(job) {
      const same = jobs.find((j) => live(j) && j.brand === job.brand && j.workspaceId === job.workspaceId && j.groupKey === job.groupKey);
      if (same) {
        same.postIds = [.../* @__PURE__ */ new Set([...same.postIds, ...job.postIds])];
        return { job: __spreadValues({}, same), created: false };
      }
      jobs.push(__spreadValues({}, job));
      return { job: __spreadValues({}, job), created: true };
    },
    async claim({ brand, workspaceId, token, now, leaseMs }) {
      const due = jobs.filter((j) => (!brand || j.brand === brand) && (!workspaceId || j.workspaceId === workspaceId) && renderJobClaimable(j, now)).sort((a, b) => a.runAfter.localeCompare(b.runAfter) || a.createdAt.localeCompare(b.createdAt))[0];
      if (!due) return null;
      due.status = "running";
      due.attempts += 1;
      due.leaseToken = token;
      due.leaseUntil = new Date(now.getTime() + leaseMs).toISOString();
      due.updatedAt = now.toISOString();
      return __spreadValues({}, due);
    },
    async finish(id, token, patch) {
      const j = jobs.find((x) => x.id === id);
      if (!j || j.leaseToken !== token) return false;
      const _a = patch, { refundAttempt } = _a, fields = __objRest(_a, ["refundAttempt"]);
      Object.assign(j, fields, { leaseToken: null, leaseUntil: null, updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
      if (refundAttempt) j.attempts = Math.max(0, j.attempts - 1);
      return true;
    },
    async list({ brand, workspaceId, since }) {
      return jobs.filter((j) => (!brand || j.brand === brand) && (!workspaceId || j.workspaceId === workspaceId) && (!since || Date.parse(j.createdAt) >= since.getTime())).map((j) => __spreadValues({}, j));
    },
    async cancel(id) {
      const j = jobs.find((x) => x.id === id);
      if (!j || !live(j)) return false;
      j.status = "canceled";
      j.leaseToken = null;
      j.leaseUntil = null;
      return true;
    },
    async requeue(id, { runAfter, reason, now }) {
      const j = jobs.find((x) => x.id === id);
      if (!j || j.status !== "failed") return false;
      if (jobs.some((o) => o !== j && live(o) && o.brand === j.brand && o.workspaceId === j.workspaceId && o.groupKey === j.groupKey)) return false;
      j.result = __spreadProps(__spreadValues({}, j.result || {}), { requeued: { at: now.toISOString(), reason, previousError: j.lastError, previousAttempts: j.attempts } });
      Object.assign(j, { status: "queued", attempts: 0, runAfter, finishedAt: null, leaseToken: null, leaseUntil: null, updatedAt: now.toISOString() });
      return true;
    }
  };
}
var PRE_TTS_GATE_PREFIX = "Pre-TTS gate";
async function preTtsScriptGate(job, deps) {
  if (job.kind !== "short" && job.kind !== "long" || !deps.script) return null;
  const long = job.kind === "long";
  const first = await deps.script(job);
  if (first == null) return null;
  const target = deps.wordTarget ? await deps.wordTarget(job).catch(() => null) : null;
  const check = (t) => long ? longScriptGateFor(t, target) : shortScriptGateFor(t, target);
  let script = String(first);
  let gate = check(script);
  const tries = [];
  if (gate.ok) return { ok: true, script, gate, tries };
  if (deps.lengthenScript) {
    const longRange = target != null ? target : (() => {
      const d = scriptWordTarget({ form: "long" });
      return { min: d.min, max: d.max };
    })();
    const steps = long ? longScriptRetrySteps(longRange, gate.needs) : target ? SHORT_SCRIPT_RETRY_STEPS.map((x) => __spreadProps(__spreadValues({}, x), { minWords: target.min, maxWords: target.max })) : SHORT_SCRIPT_RETRY_STEPS;
    for (const step of steps) {
      let next = null;
      let error2;
      try {
        next = await deps.lengthenScript(job, gate, step);
      } catch (err) {
        error2 = err instanceof Error ? err.message.slice(0, 200) : "rewrite failed";
      }
      if (next != null && String(next).trim()) {
        script = String(next);
        gate = check(script);
      }
      tries.push(__spreadValues({ step: step.step, label: step.label, words: gate.words, ok: gate.ok }, error2 ? { error: error2 } : {}));
      if (gate.ok) return { ok: true, script, gate, tries };
    }
  }
  const tried = tries.length ? ` Tried: ${tries.map((t) => `${t.step}. ${t.label} (${t.words} words${t.error ? `, ${t.error}` : ""})`).join("; ")}.` : "";
  const error = `${PRE_TTS_GATE_PREFIX}: ${gate.problems.join(" ")}${tried} How to pass: ${gate.howToPass} No voice credits were spent.`;
  return { ok: false, script, gate, tries, error };
}
async function workRenderQueue(deps) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const clock = deps.now || (() => /* @__PURE__ */ new Date());
  const started = clock().getTime();
  const budget = (_a = deps.budgetMs) != null ? _a : 2e5;
  const maxJobs = Math.max(1, Math.floor((_b = deps.maxJobs) != null ? _b : 3));
  const leaseMs = (_c = deps.leaseMs) != null ? _c : RENDER_LEASE_MS;
  const log = deps.log || (() => void 0);
  const out = { claimed: 0, done: 0, retried: 0, failed: 0, gated: 0, rows: [] };
  if (!socialProductionGate("render queue", { log })) return __spreadProps(__spreadValues({}, out), { paused: true });
  while (out.claimed < maxJobs && clock().getTime() - started < budget) {
    const token = randomUUID();
    const job = await deps.store.claim({ brand: deps.brand, workspaceId: deps.workspaceId, token, now: clock(), leaseMs });
    if (!job) break;
    out.claimed += 1;
    let gated = null;
    try {
      gated = await preTtsScriptGate(job, deps);
    } catch (err) {
      gated = null;
      log(`render ${job.id} ${job.brand} ${job.postId}: pre-TTS gate could not read the script (${err instanceof Error ? err.message : "error"}); rendering`);
    }
    if (gated && !gated.ok) {
      const error2 = String(gated.error || PRE_TTS_GATE_PREFIX).slice(0, 1e3);
      await deps.store.finish(job.id, token, { status: "failed", lastError: error2, runAfter: job.runAfter, result: { gate: { words: gated.gate.words, estimatedSeconds: gated.gate.estimatedSeconds, tries: gated.tries }, voiceChars: 0 }, finishedAt: clock().toISOString(), postIds: job.postIds });
      await Promise.resolve((_d = deps.onGiveUp) == null ? void 0 : _d.call(deps, job, error2)).catch(() => void 0);
      out.failed += 1;
      out.gated += 1;
      out.rows.push({ jobId: job.id, postId: job.postId, status: "failed", attempts: job.attempts, error: error2 });
      log(`render ${job.id} ${job.brand} ${job.postId}: held at the pre-TTS gate (${gated.gate.words} words, about ${gated.gate.estimatedSeconds}s); no voice spent`);
      continue;
    }
    if ((gated == null ? void 0 : gated.ok) && gated.tries.length) log(`render ${job.id} ${job.brand} ${job.postId}: script rewritten to ${gated.gate.words} words before TTS (${gated.tries.length} tr${gated.tries.length === 1 ? "y" : "ies"})`);
    let outcome;
    try {
      outcome = await deps.render(job);
    } catch (err) {
      outcome = { ok: false, error: err instanceof Error ? err.message : "render failed" };
    }
    const now = clock();
    if (outcome.ok) {
      const postIds = [.../* @__PURE__ */ new Set([...((_e = outcome.postIds) == null ? void 0 : _e.length) ? outcome.postIds : job.postIds, ...job.postIds])];
      let note;
      if (deps.afterRender) {
        try {
          const r = await deps.afterRender(__spreadProps(__spreadValues({}, job), { postIds }), outcome);
          if (r) note = r.note || `${(_f = r.scheduled) != null ? _f : 0} scheduled, ${(_g = r.held) != null ? _g : 0} held`;
        } catch (err) {
          note = `preflight after render failed: ${err instanceof Error ? err.message : "error"}`;
        }
      }
      await deps.store.finish(job.id, token, {
        status: "done",
        lastError: null,
        runAfter: job.runAfter,
        result: { videoUrl: outcome.videoUrl || null, voiceChars: (_h = outcome.voiceChars) != null ? _h : job.voiceChars, note: note || null },
        finishedAt: now.toISOString(),
        postIds
      });
      out.done += 1;
      out.rows.push(__spreadValues({ jobId: job.id, postId: job.postId, status: "done", attempts: job.attempts }, note ? { note } : {}));
      log(`render ${job.id} ${job.brand} ${job.postId}: done (try ${job.attempts})${note ? `, ${note}` : ""}`);
      continue;
    }
    const error = String(outcome.error || "Make video failed.").slice(0, 500);
    const hard = /Staff screens cannot be used|Only the Rob-HSKRG voice|Pre-render validation failed|voice cap|over its monthly voice|voice safety ceiling|Pre-TTS gate|Short cut is only|Short voiceover is too|Long-form voiceover is too (short|long)|voice pace/i.test(error);
    if (!hard && job.attempts < job.maxAttempts) {
      const runAfter = new Date(now.getTime() + renderBackoffMs(job.attempts)).toISOString();
      await deps.store.finish(job.id, token, { status: "queued", lastError: error, runAfter, result: null, finishedAt: null, postIds: job.postIds });
      out.retried += 1;
      out.rows.push({ jobId: job.id, postId: job.postId, status: "queued", attempts: job.attempts, error });
      log(`render ${job.id} ${job.brand} ${job.postId}: try ${job.attempts} failed (${error}); again after ${runAfter}`);
      continue;
    }
    await deps.store.finish(job.id, token, { status: "failed", lastError: error, runAfter: job.runAfter, result: null, finishedAt: now.toISOString(), postIds: job.postIds });
    await Promise.resolve((_i = deps.onGiveUp) == null ? void 0 : _i.call(deps, job, error)).catch(() => void 0);
    out.failed += 1;
    out.rows.push({ jobId: job.id, postId: job.postId, status: "failed", attempts: job.attempts, error });
    log(`render ${job.id} ${job.brand} ${job.postId}: failed for good after ${job.attempts} tr${job.attempts === 1 ? "y" : "ies"} (${error})`);
  }
  return out;
}
async function requeueFailedRenderJobs(input) {
  var _a, _b;
  const out = { requeued: [], skipped: [] };
  if (!input.store.requeue) throw new Error("This render queue store cannot requeue failed jobs.");
  const now = (input.now || (() => /* @__PURE__ */ new Date()))();
  const max = Math.max(1, Math.floor((_a = input.max) != null ? _a : 25));
  const jobs = (await input.store.list({ brand: input.brand, workspaceId: input.workspaceId, since: input.since })).filter((j) => j.status === "failed");
  for (const job of jobs) {
    if (out.requeued.length >= max) {
      out.skipped.push({ jobId: job.id, why: `over the cap of ${max} a pass` });
      continue;
    }
    if (input.errorPattern && !input.errorPattern.test(String(job.lastError || ""))) {
      out.skipped.push({ jobId: job.id, why: "error does not match" });
      continue;
    }
    if (input.stillHeld && !await input.stillHeld(job).catch(() => false)) {
      out.skipped.push({ jobId: job.id, why: "post is no longer held" });
      continue;
    }
    const ok = await input.store.requeue(job.id, { runAfter: now.toISOString(), reason: input.reason.slice(0, 200), now });
    if (ok) {
      out.requeued.push(job.id);
      (_b = input.log) == null ? void 0 : _b.call(input, `render ${job.id} ${job.brand} ${job.postId}: requeued (${input.reason.slice(0, 120)}); was failed after ${job.attempts} tries (${String(job.lastError || "").slice(0, 120)})`);
    } else out.skipped.push({ jobId: job.id, why: "no longer failed" });
  }
  return out;
}
function renderQueueProgress(jobs, now = /* @__PURE__ */ new Date(), minutesPerRender = 3) {
  var _a, _b, _c;
  const p = { queued: 0, running: 0, done: 0, failed: 0, canceled: 0, waitingRetry: 0, pendingVoiceChars: 0, spentVoiceChars: 0, etaMinutes: 0, lastErrors: [], byBrand: {} };
  for (const j of jobs) {
    const b = (_a = p.byBrand)[_b = j.brand] || (_a[_b] = { queued: 0, running: 0, done: 0, failed: 0, pendingVoiceChars: 0, spentVoiceChars: 0 });
    if (j.status === "canceled") {
      p.canceled += 1;
      continue;
    }
    p[j.status] += 1;
    b[j.status] += 1;
    if (j.status === "queued" || j.status === "running") {
      p.pendingVoiceChars += j.voiceChars;
      b.pendingVoiceChars += j.voiceChars;
      if (j.status === "queued" && Date.parse(j.runAfter) > now.getTime()) p.waitingRetry += 1;
    }
    if (j.status === "done") {
      const spent = Number((_c = (j.result || {}).voiceChars) != null ? _c : j.voiceChars) || 0;
      p.spentVoiceChars += spent;
      b.spentVoiceChars += spent;
    }
    if (j.lastError && (j.status === "failed" || j.status === "queued")) p.lastErrors.push({ jobId: j.id, postId: j.postId, error: j.lastError, attempts: j.attempts });
  }
  p.etaMinutes = (p.queued + p.running) * minutesPerRender;
  p.lastErrors = p.lastErrors.slice(-5);
  return p;
}
function renderQueueLine(p) {
  const parts = [`${p.queued} queued`, `${p.running} rendering`, `${p.done} done`, `${p.failed} failed`];
  const retry = p.waitingRetry ? `, ${p.waitingRetry} waiting to retry` : "";
  const eta = p.queued + p.running ? `, about ${p.etaMinutes} min left` : "";
  return `Video renders: ${parts.join(", ")}${retry}${eta}. Voice: ${p.pendingVoiceChars.toLocaleString("en-US")} characters to go.`;
}
var ELEVENLABS_MONTHLY_CREDITS = 121e3;
function daysInMonth(month) {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}
function voiceForecast(input) {
  var _a;
  const credits = (_a = input.credits) != null ? _a : ELEVENLABS_MONTHLY_CREDITS;
  const total = daysInMonth(input.month);
  const day = Math.max(1, Math.min(total, Math.floor(input.day)));
  const brands = [.../* @__PURE__ */ new Set([...Object.keys(input.used), ...Object.keys(input.queued || {})])].sort();
  const rows = brands.map((brand) => {
    var _a2;
    const usedChars = Math.max(0, Math.round(input.used[brand] || 0));
    const queuedChars = Math.max(0, Math.round(((_a2 = input.queued) == null ? void 0 : _a2[brand]) || 0));
    const runRate = usedChars / day * (total - day);
    const estimateChars = Math.round(usedChars + Math.max(runRate, queuedChars));
    return { brand, usedChars, queuedChars, estimateChars, share: credits ? estimateChars / credits : 0 };
  });
  const totalEstimate = rows.reduce((t, r) => t + r.estimateChars, 0);
  const over = totalEstimate > credits;
  const per = rows.map((r) => `${r.brand} ${r.estimateChars.toLocaleString("en-US")}`).join(", ");
  const line = `ElevenLabs ${input.month}: about ${totalEstimate.toLocaleString("en-US")} of ${credits.toLocaleString("en-US")} credits by month end${per ? ` (${per})` : ""}${over ? ". Over the plan: slow the render queue." : "."}`;
  return { month: input.month, credits, rows, totalEstimate, over, line };
}
var COLS = "id, brand, workspace_id, post_id, post_ids, group_key, kind, status, attempts, max_attempts, run_after, lease_token, lease_until, last_error, voice_chars, result, created_at, updated_at, finished_at";
function iso2(v) {
  if (v == null) return null;
  const d = v instanceof Date ? v : new Date(String(v));
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}
function rowToJob(r) {
  const ids = Array.isArray(r.post_ids) ? r.post_ids.map(String) : typeof r.post_ids === "string" ? JSON.parse(r.post_ids) : [];
  const result2 = r.result == null ? null : typeof r.result === "string" ? JSON.parse(r.result) : r.result;
  return {
    id: String(r.id),
    brand: String(r.brand),
    workspaceId: String(r.workspace_id),
    postId: String(r.post_id),
    postIds: ids,
    groupKey: String(r.group_key),
    kind: String(r.kind) === "long" ? "long" : "short",
    status: String(r.status),
    attempts: Number(r.attempts) || 0,
    maxAttempts: Number(r.max_attempts) || RENDER_MAX_ATTEMPTS,
    runAfter: iso2(r.run_after) || (/* @__PURE__ */ new Date(0)).toISOString(),
    leaseToken: r.lease_token == null ? null : String(r.lease_token),
    leaseUntil: iso2(r.lease_until),
    lastError: r.last_error == null ? null : String(r.last_error),
    voiceChars: Number(r.voice_chars) || 0,
    result: result2,
    createdAt: iso2(r.created_at) || (/* @__PURE__ */ new Date(0)).toISOString(),
    updatedAt: iso2(r.updated_at) || (/* @__PURE__ */ new Date(0)).toISOString(),
    finishedAt: iso2(r.finished_at)
  };
}
function pgRenderQueueStore(query, table = RENDER_JOB_TABLE) {
  if (!/^[a-z][a-z0-9_]*$/.test(table)) throw new Error("Invalid render job table name");
  const t = table;
  return {
    async enqueue(job) {
      const ins = await query(
        `insert into ${t} (id, brand, workspace_id, post_id, post_ids, group_key, kind, status, attempts, max_attempts, run_after, voice_chars, created_at, updated_at)
         values ($1, $2, $3, $4, $5::jsonb, $6, $7, 'queued', 0, $8, $9::timestamptz, $10, now(), now())
         on conflict do nothing
         returning ${COLS}`,
        [job.id, job.brand, job.workspaceId, job.postId, JSON.stringify(job.postIds), job.groupKey, job.kind, job.maxAttempts, job.runAfter, job.voiceChars]
      );
      if (ins.rows[0]) return { job: rowToJob(ins.rows[0]), created: true };
      const upd = await query(
        `update ${t} set post_ids = (select coalesce(jsonb_agg(distinct v), '[]'::jsonb) from jsonb_array_elements(post_ids || $4::jsonb) v), updated_at = now()
         where brand = $1 and workspace_id = $2 and group_key = $3 and status in ('queued', 'running')
         returning ${COLS}`,
        [job.brand, job.workspaceId, job.groupKey, JSON.stringify(job.postIds)]
      );
      if (!upd.rows[0]) throw new Error("Render job could not be queued.");
      return { job: rowToJob(upd.rows[0]), created: false };
    },
    async claim({ brand, workspaceId, token, now, leaseMs }) {
      const res = await query(
        `update ${t} set status = 'running', attempts = attempts + 1, lease_token = $1, lease_until = $2::timestamptz + ($3 || ' milliseconds')::interval, updated_at = $2::timestamptz
         where id = (
           select id from ${t}
           where ($4::text is null or brand = $4) and ($5::text is null or workspace_id = $5)
             and ((status = 'queued' and run_after <= $2::timestamptz) or (status = 'running' and (lease_until is null or lease_until <= $2::timestamptz)))
           order by run_after, created_at
           limit 1
           for update skip locked
         )
         returning ${COLS}`,
        [token, now.toISOString(), String(Math.floor(leaseMs)), brand || null, workspaceId || null]
      );
      return res.rows[0] ? rowToJob(res.rows[0]) : null;
    },
    async finish(id, token, patch) {
      var _a;
      const res = await query(
        `update ${t} set status = $3, last_error = $4, run_after = $5::timestamptz, result = $6::jsonb, finished_at = $7::timestamptz, post_ids = $8::jsonb,
           attempts = case when $9::boolean then greatest(0, attempts - 1) else attempts end,
           lease_token = null, lease_until = null, updated_at = now()
         where id = $1 and lease_token = $2`,
        [id, token, patch.status, patch.lastError, patch.runAfter, patch.result == null ? null : JSON.stringify(patch.result), patch.finishedAt, JSON.stringify(patch.postIds), Boolean(patch.refundAttempt)]
      );
      return ((_a = res.rowCount) != null ? _a : 0) > 0;
    },
    async list({ brand, workspaceId, since }) {
      const res = await query(
        `select ${COLS} from ${t} where ($1::text is null or brand = $1) and ($2::text is null or workspace_id = $2) and ($3::timestamptz is null or created_at >= $3::timestamptz) order by created_at desc limit 500`,
        [brand || null, workspaceId || null, since ? since.toISOString() : null]
      );
      return res.rows.map(rowToJob);
    },
    async cancel(id) {
      var _a;
      const res = await query(`update ${t} set status = 'canceled', lease_token = null, lease_until = null, updated_at = now() where id = $1 and status in ('queued', 'running')`, [id]);
      return ((_a = res.rowCount) != null ? _a : 0) > 0;
    },
    async requeue(id, { runAfter, reason, now }) {
      var _a;
      const res = await query(
        `update ${t} set status = 'queued', attempts = 0, run_after = $2::timestamptz, finished_at = null, lease_token = null, lease_until = null,
           result = coalesce(result, '{}'::jsonb) || jsonb_build_object('requeued', jsonb_build_object('at', $3::text, 'reason', $4::text, 'previousError', last_error, 'previousAttempts', attempts)),
           updated_at = now()
         where id = $1 and status = 'failed'
           and not exists (select 1 from ${t} o where o.brand = ${t}.brand and o.workspace_id = ${t}.workspace_id and o.group_key = ${t}.group_key and o.status in ('queued', 'running'))`,
        [id, runAfter, now.toISOString(), reason]
      );
      return ((_a = res.rowCount) != null ? _a : 0) > 0;
    }
  };
}
async function renderQueueTableReady(query, table = RENDER_JOB_TABLE) {
  var _a;
  const res = await query(`select to_regclass($1) is not null as ok`, [table]).catch(() => ({ rows: [] }));
  return Boolean((_a = res.rows[0]) == null ? void 0 : _a.ok);
}

// src/site-image-crawl.ts
var SKIP = /(logo|icon|favicon|avatar|sprite|badge|placeholder|spinner|loader|pixel|tracking|opengraph-image|twitter-image|gravatar|emoji)/i;
var RASTER = /\.(jpe?g|png|webp)$/i;
function sitemapLocs(xml) {
  const locs = [...String(xml || "").matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1].replace(/&amp;/g, "&"));
  const isIndex = /<sitemapindex[\s>]/i.test(xml);
  return isIndex ? { pages: [], sitemaps: locs } : { pages: locs, sitemaps: [] };
}
function decode(s) {
  return s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}
function attr(tag, name) {
  var _a, _b, _c;
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return m ? decode((_c = (_b = (_a = m[1]) != null ? _a : m[2]) != null ? _b : m[3]) != null ? _c : "") : "";
}
function bareHost(h) {
  return h.toLowerCase().replace(/^www\./, "");
}
function unwrapImageUrl(url) {
  try {
    const u = new URL(url);
    if (u.pathname === "/_next/image" && u.searchParams.get("url")) {
      const inner = new URL(u.searchParams.get("url"), u.origin);
      return `${inner.origin}${inner.pathname}`;
    }
    return `${u.origin}${u.pathname}`;
  } catch (e) {
    return "";
  }
}
function largestFromSrcset(srcset) {
  var _a;
  const parts = srcset.split(/,\s+(?=\S)/).map((p) => p.trim().split(/\s+/)).filter((p) => p[0]).map(([u, d]) => ({ u, w: parseFloat(String(d || "1").replace(/[wx]$/, "")) || 1 }));
  parts.sort((a, b) => b.w - a.w);
  return ((_a = parts[0]) == null ? void 0 : _a.u) || "";
}
function extractPageImages(html, pageUrl) {
  let base;
  try {
    base = new URL(pageUrl);
  } catch (e) {
    return [];
  }
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (raw, alt) => {
    if (!raw || raw.startsWith("data:")) return;
    let abs;
    try {
      abs = new URL(raw, base);
    } catch (e) {
      return;
    }
    const url = unwrapImageUrl(abs.toString());
    if (!url) return;
    const u = new URL(url);
    if (bareHost(u.hostname) !== bareHost(base.hostname)) return;
    if (!RASTER.test(u.pathname)) return;
    if (SKIP.test(`${u.pathname} ${alt}`)) return;
    const key = url.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ url: url.replace(/^http:/, "https:"), alt: alt.trim().slice(0, 200), page: `${base.origin}${base.pathname}` });
  };
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    const alt = attr(tag, "alt");
    const srcset = attr(tag, "srcset") || attr(tag, "data-srcset");
    add(largestFromSrcset(srcset) || attr(tag, "data-src") || attr(tag, "src"), alt);
  }
  if (out.length) return out;
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = m[0];
    if (/^og:image$/i.test(attr(tag, "property")) || /^og:image$/i.test(attr(tag, "name"))) add(attr(tag, "content"), attr(tag, "alt") || "");
  }
  return out;
}
var UA = "Mozilla/5.0 (compatible; HSKRG-SiteImages/1.0)";
async function getText(f, url) {
  try {
    const res = await f(url, { headers: { "User-Agent": UA, Accept: "text/html,application/xml" }, signal: AbortSignal.timeout(12e3) });
    if (!res.ok) return "";
    return await res.text();
  } catch (e) {
    return "";
  }
}
async function probeImageSize(f, url) {
  try {
    const res = await f(url, { headers: { "User-Agent": UA, Range: "bytes=0-65535" }, signal: AbortSignal.timeout(12e3) });
    if (!res.ok) return null;
    const buf = new Uint8Array(await res.arrayBuffer()).subarray(0, 65536);
    const s = imageSizeFromBytes(buf);
    return s ? { width: s.width, height: s.height } : null;
  } catch (e) {
    return null;
  }
}
async function crawlSiteImages(input) {
  var _a, _b;
  const f = input.fetchImpl || fetch;
  const origin = new URL(input.origin).origin;
  const maxPages = (_a = input.maxPages) != null ? _a : 40;
  const crawledAt = (input.now || /* @__PURE__ */ new Date()).toISOString();
  const pages = [];
  const queue = [`${origin}/sitemap.xml`];
  for (let i = 0; i < queue.length && i < 10 && pages.length < maxPages; i++) {
    const locs = sitemapLocs(await getText(f, queue[i]));
    for (const p of locs.pages) if (!pages.includes(p) && pages.length < maxPages) pages.push(p);
    for (const s of locs.sitemaps) if (!queue.includes(s)) queue.push(s);
  }
  if (!pages.length) pages.push(`${origin}/`);
  const byUrl = /* @__PURE__ */ new Map();
  for (const p of pages) {
    for (const img of extractPageImages(await getText(f, p), p)) {
      const prev = byUrl.get(img.url.toLowerCase());
      if (!prev || !prev.alt && img.alt) byUrl.set(img.url.toLowerCase(), prev ? __spreadProps(__spreadValues({}, prev), { alt: img.alt }) : img);
    }
  }
  const minSide = (_b = input.minSide) != null ? _b : 600;
  const images = [];
  for (const img of byUrl.values()) {
    if (input.probe) {
      const size = await probeImageSize(f, img.url);
      if (!size || Math.min(size.width, size.height) < minSide) continue;
      images.push(__spreadProps(__spreadValues(__spreadValues({}, img), size), { crawledAt }));
    } else images.push(__spreadProps(__spreadValues({}, img), { crawledAt }));
  }
  return { origin, crawledAt, pages: pages.length, images };
}

// src/own-media.ts
function ownStorageMediaFetch(deps) {
  return async (url, init) => {
    var _a;
    let key = null;
    try {
      key = deps.ownKeyOf(url);
    } catch (e) {
      key = null;
    }
    if (key) {
      const bytes = await deps.readOwn(key).catch(() => null);
      if (bytes && bytes.byteLength) {
        const copy = new Uint8Array(bytes.byteLength);
        copy.set(bytes);
        return { ok: true, status: 200, arrayBuffer: async () => copy.buffer };
      }
    }
    const f = (_a = deps.fetchImpl) != null ? _a : globalThis.fetch;
    return f(url, init);
  };
}
var POST_OWN_STAMP_KEYS = ["primaryKeyword", "secondaryKeywords", "keywordSource", "keywordRationale", "contentType", "contentTypeSource"];
var isObj = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);
var hasValue = (v) => v == null ? false : typeof v === "string" ? v.trim().length > 0 : Array.isArray(v) ? v.length > 0 : true;
function postOwnStamps(post) {
  const own = isObj(post) ? post : {};
  const out = {};
  for (const k of POST_OWN_STAMP_KEYS) if (hasValue(own[k])) out[k] = own[k];
  if (hasValue(own.primaryKeyword) && !("secondaryKeywords" in out)) out.secondaryKeywords = [];
  return out;
}
function packSiblingPost(masterDraft, siblingPost) {
  return __spreadValues(__spreadValues({}, masterDraft), postOwnStamps(siblingPost));
}

// src/preflight/image-hooks.ts
function imageRetryHooks(deps) {
  const tried = /* @__PURE__ */ new Set();
  let attempt = 0;
  const run = async (post, source, exactSize) => {
    attempt += 1;
    for (const k of imageSourceKeysOf(post)) tried.add(k);
    const blocked = deps.blockedSources ? await deps.blockedSources(post).catch(() => []) : [];
    const got = await deps.pick(post, { source, exclude: [.../* @__PURE__ */ new Set([...blocked, ...tried])], attempt });
    if (!got.ok) throw new Error(`${source === "gallery" ? "Gallery pick" : "New image"}: ${got.error}`);
    let next = __spreadProps(__spreadValues({}, post), { imageUrls: [got.url], aiMeta: __spreadProps(__spreadValues(__spreadValues({}, post.aiMeta || {}), got.meta), { needsImage: false, imageError: null }) });
    for (const k of imageSourceKeysOf(next)) tried.add(k);
    if (exactSize && deps.size) {
      const sized = await deps.size(next);
      if (!sized.ok) throw new Error(`Sizing the new image: ${sized.error}`);
      next = __spreadProps(__spreadValues({}, next), { imageUrls: [sized.url], aiMeta: sized.meta });
    }
    return { imageUrls: next.imageUrls, aiMeta: next.aiMeta };
  };
  return __spreadValues({
    pickGalleryImage: (post, o) => run(post, "gallery", o.exactSize !== false),
    generateImage: (post, o) => run(post, "new", o.exactSize !== false)
  }, deps.size ? {
    async refitImage(post) {
      const sized = await deps.size(post);
      if (!sized.ok) throw new Error(`Refit: ${sized.error}`);
      return { imageUrls: [sized.url], aiMeta: sized.meta };
    }
  } : {});
}

// src/google-revoke.ts
var HSKRG_YOUTUBE_GOOGLE_PROJECT = "aurafluxprod";
var HSKRG_YOUTUBE_CLIENT_DEPLOYS = ["businessrocket", "pavilion", "auraflux", "hskrg"];
function otherYouTubeClientDeploys(self) {
  return HSKRG_YOUTUBE_CLIENT_DEPLOYS.filter((d) => d !== self);
}
function parseGoogleOAuthError(body) {
  let b = body;
  if (typeof b === "string") {
    try {
      b = JSON.parse(b);
    } catch (e) {
      return null;
    }
  }
  if (!b || typeof b !== "object") return null;
  const o = b;
  if (typeof o.error !== "string" || !o.error) return null;
  return {
    error: o.error,
    errorDescription: typeof o.error_description === "string" ? o.error_description : "",
    errorSubtype: typeof o.error_subtype === "string" ? o.error_subtype : ""
  };
}
function googleOAuthErrorText(e, secrets = []) {
  const parts = [e.error];
  const tail = [e.errorDescription, e.errorSubtype ? `(subtype ${e.errorSubtype})` : ""].filter(Boolean).join(" ");
  const text = tail ? `${parts[0]}: ${tail}` : parts[0];
  return redactSecrets(text, secrets).slice(0, 500);
}
var norm3 = (s) => String(s || "").trim().toLowerCase();
function sameProject(a, b) {
  const pa = norm3(a.project);
  const pb = norm3(b.project);
  return !pa || !pb || pa === pb;
}
function planGoogleRevoke(input) {
  const target = input.target;
  const others = input.others.filter((o) => o.id !== target.id && sameProject(target, o));
  const account = norm3(target.googleAccount);
  const keep = "Google access was kept; only this connection was removed here.";
  if (account) {
    const shared = others.filter((o) => !norm3(o.googleAccount) || norm3(o.googleAccount) === account);
    if (shared.length) {
      return {
        revoke: false,
        reason: "shared_account",
        sharedWith: shared,
        message: `Not revoked at Google: ${shared.length} other connection${shared.length === 1 ? "" : "s"} on the same Google Cloud project may use ${account}. ${keep}`
      };
    }
  } else if (others.length) {
    return {
      revoke: false,
      reason: "unknown_account",
      sharedWith: others,
      message: `Not revoked at Google: the Google account for this connection is unknown and other connections use the same Google Cloud project. ${keep}`
    };
  }
  const unseen = [...new Set((input.unseenDeploys || []).filter(Boolean))];
  if (unseen.length) {
    return {
      revoke: false,
      reason: "unseen_deploys",
      sharedWith: [],
      message: `Not revoked at Google: ${unseen.join(", ")} use the same Google Cloud project and their connections cannot be checked from here. ${keep} To remove access everywhere, use myaccount.google.com/permissions.`
    };
  }
  return { revoke: true, reason: "no_other_grant", sharedWith: [], message: "No other connection shares this Google grant; revoked at Google." };
}
async function revokeGoogleGrantScoped(input) {
  const plan = planGoogleRevoke({ target: input.target, others: input.others, unseenDeploys: input.unseenDeploys });
  if (!plan.revoke) return { plan, revoked: false, skipped: true, status: 0, lastError: null };
  try {
    const res = await revokeGoogleToken(input.token, input.fetch);
    const err = res.ok ? null : res.error ? googleOAuthErrorText({ error: res.error, errorDescription: res.errorDescription || "", errorSubtype: res.errorSubtype || "" }, [input.token]) : `Google revoke answered HTTP ${res.status}.`;
    return { plan, revoked: res.ok, skipped: false, status: res.status, lastError: err };
  } catch (e) {
    const msg = redactSecrets(e instanceof Error ? e.message : String(e), [input.token]).slice(0, 300);
    return { plan, revoked: false, skipped: false, status: -1, lastError: `Google revoke failed: ${msg}` };
  }
}

// src/voice-cap.ts
var VOICE_CAP_WARN_SHARE = 0.8;
var VOICE_CAP_CEILING_MULTIPLE = 2;
var VOICE_CAP_DEFAULT_GRANT = 6e3;
var VOICE_USD_PER_CHAR = 3e-4;
function voiceUsd(chars) {
  return Math.round(Math.max(0, chars) * VOICE_USD_PER_CHAR * 1e4) / 1e4;
}
function grantedChars(grants) {
  return (grants || []).reduce((n, g) => n + Math.max(0, Math.floor(Number(g.chars) || 0)), 0);
}
function effectiveVoiceCap(baseCap, grants) {
  const ceiling = Math.floor(baseCap * VOICE_CAP_CEILING_MULTIPLE);
  return { cap: Math.min(ceiling, baseCap + grantedChars(grants)), ceiling };
}
function voiceCapDecision(input) {
  var _a;
  const used = Math.max(0, Math.floor(input.used));
  const need = Math.max(0, Math.floor(input.need));
  const { cap, ceiling } = effectiveVoiceCap(input.baseCap, input.grants);
  const usdCeiling = input.usdCap * VOICE_CAP_CEILING_MULTIPLE;
  const usdCap = Math.min(usdCeiling, input.usdCap + voiceUsd(grantedChars(input.grants)));
  const usedUsd = (_a = input.usedUsd) != null ? _a : voiceUsd(used);
  const projected = used + need;
  const projectedUsd = usedUsd + Math.max(0.01, voiceUsd(need));
  const warnAt = cap * VOICE_CAP_WARN_SHARE;
  const crossesWarn = used < warnAt && projected >= warnAt;
  let state = "ok";
  if (projected > ceiling || projectedUsd > usdCeiling) state = "ceiling";
  else if (projected > cap || projectedUsd > usdCap) state = "awaiting_approval";
  else if (projected >= warnAt) state = "warn";
  return { state, cap, baseCap: input.baseCap, ceiling, used, need, projected, usdCap, usdCeiling, usedUsd, projectedUsd, crossesWarn };
}
function recordOverageRequest(prior, input) {
  const d = input.decision;
  return {
    brand: input.brand,
    workspace: input.workspace,
    month: input.month,
    used: d.used,
    need: d.need,
    projected: d.projected,
    cap: d.cap,
    at: input.at || (/* @__PURE__ */ new Date()).toISOString(),
    asks: (prior && prior.month === input.month ? prior.asks : 0) + 1
  };
}
function approvalGrant(input) {
  var _a;
  const { cap, ceiling } = effectiveVoiceCap(input.baseCap, input.grants);
  const shortBy = input.request ? Math.max(0, input.request.projected - cap) : 0;
  const wanted = Math.max(Math.floor((_a = input.chars) != null ? _a : VOICE_CAP_DEFAULT_GRANT), shortBy);
  const room = ceiling - cap;
  const chars = Math.min(wanted, room);
  if (chars <= 0) return null;
  return __spreadValues({ chars, by: input.by, at: input.at || (/* @__PURE__ */ new Date()).toISOString() }, input.note ? { note: input.note } : {});
}
var VOICE_AWAITING_APPROVAL = /awaiting rob'?s approval|voice cap reached/i;
var VOICE_SAFETY_CEILING = /voice safety ceiling/i;
function voiceAwaitingMessage(d, brand, month) {
  return `Voice cap reached for ${brand} ${month} (${d.used.toLocaleString("en-US")} used, this render needs ${d.need.toLocaleString("en-US")}, ${d.projected.toLocaleString("en-US")} of ${d.cap.toLocaleString("en-US")}): awaiting Rob's approval. The render waits; no voice was spent.`;
}
function voiceCeilingMessage(d, brand, month) {
  return `Voice safety ceiling reached for ${brand} ${month} (${d.projected.toLocaleString("en-US")} would pass the hard ceiling of ${d.ceiling.toLocaleString("en-US")}, 2x the cap). Hard stop: nothing was synthesized.`;
}
function voiceCapLine(s) {
  const pct = s.cap ? Math.round(s.used / s.cap * 100) : 0;
  const extra = s.cap > s.baseCap ? ` (cap ${s.baseCap.toLocaleString("en-US")} + ${(s.cap - s.baseCap).toLocaleString("en-US")} approved)` : "";
  const wait = s.pending ? ` Over the cap: a render needs ${s.pending.need.toLocaleString("en-US")} more, awaiting Rob's approval.` : pct >= VOICE_CAP_WARN_SHARE * 100 ? " Near the cap." : "";
  return `Voice ${s.month}: ${s.used.toLocaleString("en-US")} of ${s.cap.toLocaleString("en-US")} characters (${pct}%)${extra}.${wait}`;
}
var VOICE_PARK_RECHECK_MS = 60 * 60 * 1e3;
function renderJobAwaitingApproval(job) {
  return job.status === "queued" && Boolean(job.result && job.result.awaitingApproval);
}
function parkAwaitingApprovalStore(store, opts = {}) {
  const parked = /* @__PURE__ */ new Set();
  const clock = opts.now || (() => /* @__PURE__ */ new Date());
  return __spreadProps(__spreadValues({}, store), {
    parked,
    enqueue: (job) => store.enqueue(job),
    claim: (input) => store.claim(input),
    list: (input) => store.list(input),
    cancel: (id) => store.cancel(id),
    async finish(id, token, patch) {
      var _a, _b;
      const error = String(patch.lastError || "");
      const waits = (patch.status === "failed" || patch.status === "queued") && VOICE_AWAITING_APPROVAL.test(error) && !VOICE_SAFETY_CEILING.test(error);
      if (!waits) return store.finish(id, token, patch);
      const at = patch.finishedAt ? new Date(patch.finishedAt) : clock();
      const runAfter = new Date(at.getTime() + ((_a = opts.recheckMs) != null ? _a : VOICE_PARK_RECHECK_MS)).toISOString();
      parked.add(id);
      (_b = opts.log) == null ? void 0 : _b.call(opts, `render ${id}: awaiting Rob's approval (voice cap); asks again after ${runAfter}`);
      return store.finish(id, token, __spreadProps(__spreadValues({}, patch), { status: "queued", runAfter, finishedAt: null, refundAttempt: true, result: { awaitingApproval: { at: at.toISOString(), error: error.slice(0, 300) } } }));
    }
  });
}
export {
  AF_AV_SYNC_TOLERANCE_SEC,
  AF_END_CARD_SEC,
  AF_EXPECTED_VERTICAL,
  AF_LOUDNORM,
  AF_MAX_UPSCALE_RATIO,
  AF_NAME_BAR_BOTTOM_SHARE,
  AF_NAME_BAR_MAX_SHARE,
  AF_OUTPUT_CHECK_IDS,
  AF_PIPELINE_CHECK_IDS,
  AF_PLATFORM_UI_BOTTOM_SHARE,
  AF_RENDER_SOURCES,
  AF_TIKTOK_SKIP_IDS,
  AF_UPSCALE_SLACK,
  AF_VIDEO_OUTPUT_CHECKS,
  AF_VIDEO_OUTPUT_SOURCE,
  AF_VIDEO_PREFLIGHT_CHECKS,
  AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID,
  AURAFLUX_FACEBOOK_PAGE_ID,
  AURAFLUX_LINKEDIN_ORG_URN,
  AUTO_FILL_ACTOR,
  AUTO_FILL_DEFAULT_ON,
  AUTO_FILL_MIN_HOURS_BETWEEN,
  AUTO_FILL_NEXT_MONTH_LEAD_DAYS,
  AVERAGE_HASH_MAX_DISTANCE,
  BANNED_HASHTAGS,
  BOARD_ALERT_SOURCE_LABEL,
  BRAND_NAMED_MAX,
  BRAND_NAMED_MIN,
  BUFFER_ACCOUNTS,
  BUFFER_API_URL,
  BUFFER_CONNECTIONS_SCHEMA_SQL,
  BUFFER_CONNECTION_ADD_KEY_SOURCE_SQL,
  BUFFER_CONNECTION_ADD_LAST_OK_SQL,
  BUFFER_CONNECTION_MAP_ONLY_UPSERT_SQL,
  BUFFER_CONNECTION_PUBLIC_SQL,
  BUFFER_CONNECTION_SECRET_SQL,
  BUFFER_CONNECTION_UPSERT_SQL,
  BUFFER_ENV_KEYS,
  BUFFER_FREE_15_MIN_REQUESTS,
  BUFFER_FREE_CHANNEL_CAP,
  BUFFER_FREE_DAILY_REQUESTS,
  BUFFER_FREE_LIFETIME_PER_NETWORK,
  BUFFER_FREE_QUEUE_CAP,
  BUFFER_FREE_USER_CAP,
  BUFFER_LIST_MAX_PAGES,
  BUFFER_LIST_PAGE_SIZE,
  BUFFER_MAX_SEND_ATTEMPTS,
  BUFFER_OWNER_WORKSPACE,
  BUFFER_POLL_INTERVAL_MS,
  BUFFER_POLL_STATUSES,
  BUFFER_RECONCILE_CHECK,
  BUFFER_RECONCILE_SENT_LOOKBACK_DAYS,
  BUFFER_RECONCILE_STALE_HOURS,
  BUFFER_RETRY_BASE_MS,
  BUFFER_SENDING_STATUSES,
  BUSINESS_ROCKET_FACEBOOK_PAGE_ID,
  BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT,
  CAPTION_MATCH_MIN,
  CATALOG_COPY_MIN_WORDS,
  CHANNEL_SPEC_SHORT_PACE,
  CHANNEL_SPEC_VOICE_ID,
  CONFORM_PRESET_IDS,
  CONTENT_PREFLIGHT_CHECKS,
  CREATIVE_OUTPUT_SAR,
  CREATIVE_PRESETS,
  DAY_REPEAT_TOPIC_CHECK,
  DEFAULT_IMAGE_MIX_MAX_SHARE,
  DEFAULT_IMAGE_MIX_WEIGHTS,
  DEFAULT_NO_EMOJI_CHANNELS,
  DEFAULT_SOCIAL_ADAPTERS,
  DEMO_SOCIAL_WORKSPACES,
  DESK_LOG_ACTIONS,
  DESK_LOG_DESKS,
  DESK_LOG_OUTCOMES,
  DESK_LOG_PROBLEM_OUTCOMES,
  DESK_STEPS,
  DUPLICATE_CAPTION_STATUSES,
  ELEVENLABS_MONTHLY_CREDITS,
  FCW_FACEBOOK_PAGE_ID,
  FEED_DISPLAY_WIDTH_PX,
  FEED_IMAGE_REQUIRED_CHANNELS,
  FEED_REUSE_CHANNELS,
  FEED_SAFE_ZONE,
  FIT_PNG_KEY,
  FLEET_BRAND_FIT,
  GBP_API_ACCESS_MESSAGE,
  GBP_LOCAL_POST_VIDEO,
  GBP_PROFILE_VIDEO_MAX_ATTEMPTS,
  GBP_SQUARE_SAFE_ZONE,
  GEMINI_QA_DEFAULT_MODEL,
  GENERIC_POOL_WORDS,
  GOOGLE_BUSINESS_SCOPES,
  GOOGLE_IDENTITY_SCOPES,
  GOOGLE_INVALID_GRANT_HINT,
  GROK_APPROVER,
  GROK_BRANDS,
  GROK_WEEKLY_CAP,
  GoogleConsentRequiredError,
  HARD_REMAKE_GUARD,
  HSKRG_YOUTUBE_CLIENT_DEPLOYS,
  HSKRG_YOUTUBE_GOOGLE_PROJECT,
  IMAGE_CAPTION_LADDER,
  IMAGE_CHECK_IDS,
  IMAGE_DIRECTIVE,
  IMAGE_FACTS_STAMP_KEY,
  IMAGE_FRAMED_LADDER,
  IMAGE_GALLERY_LADDER,
  IMAGE_MIX_SOURCES,
  IMAGE_OVERLAY_MESSAGE,
  IMAGE_OVERLAY_WARNING,
  IMAGE_PICKER_HOSTS,
  IMAGE_PROVENANCE_META,
  IMAGE_SAME_CHANNEL_DAYS,
  IMAGE_SIZE_LADDER,
  IMAGE_VISION_MODEL,
  KNOWN_FILLER_HOOKS,
  LANE_REUSE_RULES,
  LINKEDIN_API_VERSION,
  LINKEDIN_HSKRGCO_SCOPES,
  LINKEDIN_HSKRGCO_SCOPE_PARAM,
  LINKEDIN_ORG_SCOPES,
  LINKEDIN_PERSONAL_SCOPES,
  LINKEDIN_SCOPES,
  LINKEDIN_SCOPE_DRIFT_CODE,
  LINKEDIN_VIDEO_POLL,
  LIVE_LINK_GRACE_MINUTES,
  LONG_SCRIPT_WORDS,
  LONG_TARGET_SECONDS,
  META_AUTH_ERROR_CODES,
  META_AUTH_SUBCODES,
  META_GRAPH_VERSION,
  META_INSTAGRAM_DM_SCOPES,
  META_INSTAGRAM_WEBHOOK_FIELDS,
  META_MESSENGER_SCOPES,
  META_MESSENGER_WEBHOOK_FIELDS,
  META_PAGE_ID_ALIASES,
  META_PUBLISH_SCOPES,
  MODEL_QA_DEFAULT_TRIES,
  MODEL_QA_MAX_OUTPUT_TOKENS,
  MODEL_QA_NOT_A_FALSE_POSITIVE,
  MODEL_QA_TIMEOUT_MS,
  MONTH_FILL_SPEC_FIELDS,
  NATURAL_WORDS_PER_SECOND,
  NON_REFRESHABLE_EXPIRING_MS,
  OAUTH_STATE_TTL_MS,
  OTHER_BRAND_RUN_MIN,
  OUTREACH_CHECK_IDS,
  OUTREACH_PLACEHOLDER_PHRASES,
  OUTREACH_SUBJECT_MAX,
  OVERLAY_PNG_KEY,
  OVERLAY_TEXT_MAX,
  PACE_CONTENT_BANDS,
  PACE_FORMAT_BANDS,
  PACE_HOOK_MAX_WPS,
  PACE_HOOK_SECONDS,
  PACE_PREFLIGHT_CHECKS,
  PALETTE_MAX_DELTA_E,
  PALETTE_MAX_OFF_SHARE,
  PALETTE_MIN_SHARE,
  PAVILION_APPROVED_SHMS_CAPTURE_RE,
  PAVILION_DEMO_CAPTURE_RE,
  PAVILION_FACEBOOK_CLASSIC_PAGE_ID,
  PAVILION_FACEBOOK_PAGE_ID,
  PAVILION_INTERNAL_CAPTURE_RE,
  PAVILION_LINKEDIN_ORG_URN,
  PAVILION_MARKETING_BANNED_RE,
  PAVILION_MARKETING_BANNED_TERMS,
  PERSONAL_LINKEDIN_WORKSPACES,
  POST_OWN_STAMP_KEYS,
  PREFLIGHT_BLOCKER_LABEL,
  PREFLIGHT_CAUSE_ATTEMPTS_MAX,
  PREFLIGHT_CAUSE_MAX,
  PREFLIGHT_GROUPS,
  PREFLIGHT_MAX_RETRIES,
  PREFLIGHT_OVERRIDE_REASON_MIN,
  PREFLIGHT_SPEC_FIELDS,
  PRE_TTS_GATE_PREFIX,
  PRIMARY_KEYWORD_CHANNELS,
  PRIMARY_KEYWORD_WINDOW,
  PUBLISH_LOG_MAX,
  PUBLISH_PLATFORM_ID_CHECK,
  PUBLISH_REASON_MIN,
  RECONNECT_REMINDER_OFFSETS,
  RECYCLE_MAX_SHARE,
  RECYCLE_MIN_DAYS,
  RECYCLE_WINDOW_DAYS,
  REFRESH_MARGIN_MS,
  RELEVANCE_FLOOR_SOURCES,
  RENDER_BACKOFF_MS,
  RENDER_JOB_TABLE,
  RENDER_LEASE_MS,
  RENDER_MAX_ATTEMPTS,
  RENDER_SOURCES,
  REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND,
  ROB_REFERRALS_FACEBOOK_PAGE_ID,
  ROB_REFERRALS_YOUTUBE_CHANNEL_ID,
  SCREENSHOT_MIN_FEED_TEXT_PX,
  SEO_PREFLIGHT_CHECKS,
  SHORT_FORM_SAFE_ZONE,
  SHORT_MAX_SECONDS,
  SHORT_MAX_WORDS_PER_SECOND,
  SHORT_MIN_SCENE_SECONDS,
  SHORT_MIN_SECONDS,
  SHORT_SCRIPT_HOW_TO_PASS,
  SHORT_SCRIPT_RETRY_STEPS,
  SHORT_SCRIPT_WORDS,
  SHORT_TARGET_SECONDS,
  SHORT_VOICE_CHARS,
  SOCIAL_APP_REGISTRY,
  SOCIAL_AUTO_FIX_MAX,
  SOCIAL_BANNED_BRANDING,
  SOCIAL_CHANNELS,
  SOCIAL_CHANNEL_RULES,
  SOCIAL_CONTENT_TYPES,
  SOCIAL_CONTRACT_VERSION,
  SOCIAL_FORMATS,
  SOCIAL_LOG_BODY_MAX,
  SOCIAL_MAX_ATTEMPTS,
  SOCIAL_NETWORK_VERSION_KEYS,
  SOCIAL_PACKAGE_VERSION,
  SOCIAL_PAST_DUE_CATCH_UP_CHANNELS,
  SOCIAL_PAST_DUE_CHANNELS,
  SOCIAL_PAST_DUE_GRACE_MINUTES,
  SOCIAL_PAST_DUE_GRACE_MS,
  SOCIAL_PAST_DUE_HORIZON_DAYS,
  SOCIAL_PAST_DUE_REASON,
  SOCIAL_PAUSED_BANNER,
  SOCIAL_PAUSED_CODE,
  SOCIAL_PAUSED_HTTP_STATUS,
  SOCIAL_PAUSED_LOG,
  SOCIAL_PREFLIGHT_CHECKS,
  SOCIAL_PRODUCTION_ENV,
  SOCIAL_PUBLISH_HISTORY_MAX,
  SOCIAL_PUBLISH_PAUSED_BANNER,
  SOCIAL_PUBLISH_PAUSED_CODE,
  SOCIAL_PUBLISH_PAUSED_ENV,
  SOCIAL_PUBLISH_PAUSED_LOG,
  SOCIAL_PUBLISH_REQUIRED_RESULTS,
  SOCIAL_RUN_BUDGET_MS,
  SOCIAL_SOURCE_EVENT,
  SOCIAL_SOURCE_TYPES,
  SOCIAL_SPEC_CHECK_IDS,
  SOCIAL_SPEC_CUTOFF,
  SOCIAL_SPEC_CUTOFF_LABEL,
  SOCIAL_UNVERIFIED_CODE,
  SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF,
  SOCIAL_VIDEO_RENDER_VERSION,
  SPEC_PREFLIGHT_CHECKS,
  STILL_CROPPED_MESSAGE,
  STILL_UNVERIFIED_MESSAGE,
  SWEEP_DUE_SOON_DAYS,
  SYSTEM_FIX_CHECKS,
  SocialProductionPausedError,
  SocialPublishError,
  SocialPublishPausedError,
  TIKTOK_CHUNK_BYTES,
  TIKTOK_SCOPES,
  UNPUBLISHED_SOCIAL_WORKSPACES,
  UNSPLASH_NOT_CONFIGURED,
  VERIFY_BACKFILL_DAYS,
  VERIFY_DEFAULT_WINDOW_HOURS,
  VERIFY_GRACE_MINUTES,
  VERIFY_ON_OPEN_MIN_INTERVAL_MS,
  VERIFY_ON_OPEN_WAIT_MS,
  VERIFY_ROLLBACK_CAP,
  VIDEO_FILE_BOUND_STAMPS,
  VIDEO_SHAKE_MAX_PX,
  VISUAL_PREFLIGHT_CHECKS,
  VOICE_AWAITING_APPROVAL,
  VOICE_CAP_CEILING_MULTIPLE,
  VOICE_CAP_DEFAULT_GRANT,
  VOICE_CAP_WARN_SHARE,
  VOICE_CHARS_LONG,
  VOICE_CHARS_SHORT,
  VOICE_PARK_RECHECK_MS,
  VOICE_SAFETY_CEILING,
  VOICE_USD_PER_CHAR,
  WRITING_DIRECTIVE,
  WRITING_JOBS_SQL,
  WRITING_JOBS_TABLE,
  WRITING_RECIPIENT_CHECKS,
  YOUTUBE_ANALYTICS_SCOPE,
  YOUTUBE_CATEGORY_SCIENCE_TECH,
  YOUTUBE_DESCRIPTION_MIN_WORDS,
  YOUTUBE_DRAFT_MIN_WORDS,
  YOUTUBE_DRAFT_TAGS,
  YOUTUBE_INTERNAL_PAGE_NAMES,
  YOUTUBE_LONG_CAP,
  YOUTUBE_LONG_MIN_SECONDS,
  YOUTUBE_LONG_MIN_TAGS,
  YOUTUBE_PLATFORM_TITLE_MAX,
  YOUTUBE_SCOPES,
  YOUTUBE_SHORT_CAP,
  YOUTUBE_STAFF_NAV_SECTION_LABELS,
  YOUTUBE_THUMBNAIL_MAX_BYTES,
  YOUTUBE_THUMBNAIL_MIN_WIDTH,
  YOUTUBE_TITLE_MAX,
  accessTokenFresh,
  accountNeedsReconnect,
  adaptFeedCopy,
  addOutreachSignOff,
  addShortsTag,
  afAvSyncCheck,
  afCaptionsSafeCheck,
  afCropUpscaleCheck,
  afFeaturesCheck,
  afResolutionCheck,
  afVideoStandardScope,
  aiImageRecorded,
  alertPausedOverduePosts,
  allowedDemoScreenshots,
  allowlistAlertBrand,
  altTextFrom,
  announceNeedsReview,
  announcePreflight,
  announcePreflightOverride,
  appClientKeyName,
  appendFixGapsCauses,
  appendOutreachSignature,
  appendPreflightCauseAttempts,
  appendPublishHistory,
  applyBufferCreateResult,
  applyBufferEnvKeyFallback,
  applyBufferPollNodes,
  applyBufferPollStatus,
  applyGeoHashtagPolicy,
  applyGeoHashtagsToCaption,
  applyProbeResult,
  applyRollback,
  applySocialDirectives,
  applyWritingDirectives,
  applyYoutubeStaffEdit,
  approvalGrant,
  approveCreativeProblems,
  askHookCaller,
  assertBufferAccountsFitFree,
  assertPreflightCheck,
  assertSocialProductionEnabled,
  assertSocialPublishNotPaused,
  assertSweepMayCommit,
  assessPublishedPost,
  assetOriginCounts,
  assetOriginLine,
  assetOriginOf,
  attachLaneReuseCovers,
  authFailureAccountPlatforms,
  authFailureMarksAccount,
  autoFillAction,
  autoFillEnabled,
  autoFillHeldAlert,
  autoFillThrough,
  averageHash,
  averageHashDistance,
  avoidIdeasDirection,
  backfillAppKeySql,
  bannedBrandingHits,
  bannedNamesFor,
  bannedWordsCheck,
  bearer,
  blobExpiryIso,
  boardAlertSinkInput,
  brandFitCheck,
  brandFitHoldReason,
  brandNameCount,
  brandNameForGeoPolicy,
  brandNamedCheck,
  brandPaletteCheck,
  brandPublishNowCheck,
  broadcastGoogleBusinessPost,
  brokenCopyCheck,
  brokenCopyProblems,
  bufferAccount,
  bufferChannelName,
  bufferConnectionForViewer,
  bufferConnectionSteps,
  bufferCreatePost,
  bufferCreativeProblem,
  bufferCutoverKey,
  bufferCutoverOn,
  bufferDeletePost,
  bufferDeskRow,
  bufferDueAtForSend,
  bufferEditPost,
  bufferFleetCounts,
  bufferFleetReportLines,
  bufferGraphql,
  bufferHandoffLabel,
  bufferIdsOfMeta,
  bufferKeyMissingMessage,
  bufferListChannels,
  bufferListOrganizations,
  bufferListPosts,
  bufferMediaProblem,
  bufferOwnerForWorkspace,
  bufferOwnsChannel,
  bufferPilotPreview,
  bufferPollNodes,
  bufferPollPlan,
  bufferPollRequestsPerDay,
  bufferPollVariables,
  bufferQueueRoom,
  bufferReadPost,
  bufferReadPostLink,
  bufferReconcileAlert,
  bufferReconcileReportLines,
  bufferReconcileRowClass,
  bufferReconcileRowFromMeta,
  bufferRequestHasSecret,
  bufferRetryDelayMs,
  bufferRollback,
  bufferSentLinkState,
  bufferSlot,
  bufferSyncMetaPatch,
  bufferWarnings,
  bufferWorkspaceChannel,
  buildBufferCreateInput,
  buildConnectionDirectory,
  buildDeskEvent,
  buildIdeaPool,
  buildImagePool,
  buildPreflightChecklist,
  buildPreflightRecord,
  bulletsOnLines,
  bulletsOnLinesCheck,
  cadenceLaneMakerProblems,
  cadenceWeeklyCap,
  camelWords,
  canManageBufferConnection,
  cannedHookCheck,
  capHashtags,
  captionOpeningLine,
  captionOverlap,
  captionRequiredCheck,
  captionTitleLine,
  catalogCopyCheck,
  catalogEntryApplies,
  catalogRequirements,
  channelAllowedCheck,
  channelAspectCheck,
  channelCanvas,
  channelImageSourceMix,
  channelPolicyCheck,
  channelSpecHasField,
  channelSpecPrompt,
  chapterBlockFor,
  checkAgainstChannelSpec,
  checkAvSync,
  checkCaptionsSafeZone,
  checkCropUpscale,
  checkFeaturesDelivered,
  checkMetaPageToken,
  checkOutputResolution,
  checkRowPageAlias,
  checkSocialAllowlist,
  checklistReadinessProblems,
  claimBufferSend,
  classifyBufferRemote,
  cleanIdeaText,
  clearPublishApproval,
  clearReconnectReminders,
  clearSocialNetworkVersions,
  codeFixKeepsBodyCheck,
  codeForStatus,
  coerceModelQaResult,
  coerceNetworksForWorkspace,
  compactDirectionLines,
  composeYoutubeDescription,
  conformImageBytes,
  conformImageForChannel,
  conformPlan,
  conformTargetFor,
  connectionDirectoryRow,
  connectionExpiry,
  connectionInvalidated,
  connectionInvalidationEvents,
  contentTypeOfMeta,
  copySentences,
  copyStems,
  countScriptWords,
  crawlSiteImages,
  createModelQaCache,
  createPreflightRegistry,
  createTimedCache,
  createdBeforeSpecCutoff,
  creativeCheckMessage,
  creativePresetFor,
  currentSocialRenderVersion,
  currentUiCheck,
  dayIdeasOnOtherChannels,
  dayTopicRepeatAcrossChannels,
  daysLeft,
  dedupeGbpIdenticalText,
  dedupeHashtags,
  dedupeLinks,
  defaultAppKeyForChannel,
  defaultAppScopeForWorkspace,
  defaultOutboundAuto,
  defaultSocialAllowlist,
  deltaE,
  demoScreenshotRuleLines,
  describeMeasured,
  descriptionWords,
  deskCheckRecord,
  deskChecklistRows,
  deskDailyCounts,
  deskEventLabel,
  deskLogSchemaSql,
  deskStep,
  differenceHash,
  directivesKey,
  draftNetworksForWorkspace,
  draftYoutubeSeo,
  dropBannedSentences,
  dropHtmlPicture,
  dropMarkdownPicture,
  dropOffBrandSentences,
  dropSentences,
  dropSentencesWith,
  duplicateCaptionCheck,
  duplicateCaptionIds,
  duplicateHashtags,
  duplicateLinkCheck,
  duplicateLinks,
  effectiveVoiceCap,
  emojiPolicyCheck,
  emptyMixCounts,
  ensureBufferConnectionsTable,
  errorText,
  estimateSpokenSeconds,
  estimateTextLineHeightPx,
  estimateVoiceChars,
  evaluatePreflightChecks,
  exchangeGoogleCode,
  exchangeLinkedInCode,
  exchangeMetaCode,
  exchangeTikTokCode,
  executeBufferSync,
  expectProvider,
  expectedFeedPreflight,
  expiringWindowMs,
  expiryIsoFromSeconds,
  expiryMsFromSeconds,
  extractPageImages,
  facebookAdapter,
  failingSinceText,
  feedReuseRule,
  feedSlotKey,
  feedTextHeightPx,
  fetchGoogleUserEmail,
  fetchMediaBytes,
  fetchMediaContent,
  ffmpegConformArgs,
  ffmpegConformFilter,
  fileBoardAlert,
  fillMergeTagFallbacks,
  filterDeskEvents,
  findBannedHashtags,
  findBannedPavilionMarketingTerms,
  findBannedPhrases,
  findBannedWords,
  findCatalogCopy,
  findComingSoonClaims,
  findCompoundHashtags,
  findDoubledWords,
  findEmoji,
  findFirstPersonPlural,
  findNotificationForMute,
  findOffBrandTerms,
  findOtherBrandLines,
  findPlaceholderOpener,
  findPlaceholderValues,
  findTrackingClaims,
  findUnresolvedMergeTags,
  findWritingTermHits,
  findYoutubeInternalPageName,
  finishRenderedPosts,
  fitYouTubeThumbnail,
  flagUnverifiedPublish,
  fleetBrandKeyOf,
  fleetReportLines,
  fleetSetupNotifications,
  forbiddenMixSourcesForSpec,
  formatDateEt,
  formatEt,
  formatMediaMisfit,
  formatPreflightCauseLine,
  formatSocialConnectionsSection,
  framedStillCheck,
  freshIdeaPool,
  galleryCaptureHealth,
  galleryConfirmedCheck,
  galleryPickConfirmed,
  gateBeforeSocialSend,
  gbp4x3Enabled,
  gbpAspectCheck,
  gbpButtonLinkCheck,
  gbpHashtagMessage,
  gbpHashtagReason,
  gbpHashtagsLeft,
  gbpProfileVideosDue,
  gbpSendText,
  geminiGenerateCaller,
  geminiImageVisionProbe,
  geminiQaApiKey,
  geoHashtagPolicyForBrand,
  googleBusinessAdapter,
  googleBusinessLocalPostBody,
  googleConsentNeeded,
  googleOAuthErrorText,
  googleOAuthUrl,
  googlePrompt,
  googleTokenClassify,
  grantedChars,
  grokBrandForWorkspace,
  grokByHand,
  grokDayKey,
  grokIsoWeek,
  groupPreflightRows,
  guardPublishedTransition,
  handoffApprovedBufferPost,
  hasChapterLines,
  hasOutreachSignOff,
  hasShortsTag,
  hasYouTubeAnalyticsScope,
  hashtagBannedCheck,
  hashtagCompoundCheck,
  hashtagCountCheck,
  hashtagDuplicates,
  hashtagDuplicatesCheck,
  hashtagRangeFor,
  hashtagsIn,
  healthFromExpiresAt,
  hexToRgb,
  htmlPictures,
  ideaCapacityLines,
  ideaCapacityPreflightEvent,
  ideaKey,
  ideaPoolCapacity,
  imageCapacityLines,
  imageCapacityPreflightEvent,
  imageCaptionApproveProblem,
  imageCaptionCheck,
  imageColorStats,
  imageEvidenceOf,
  imageExactSizeCheck,
  imageFactsStampMeta,
  imageFactsStampProblem,
  imageFramedStillCheck,
  imageGalleryConfirmedCheck,
  imageMatchesCaptionCheck,
  imageMixCandidates,
  imageMixRuleFor,
  imageMixSourceOf,
  imageNoBannedNamesCheck,
  imageNoPeopleCheck,
  imageOverlayFromMeta,
  imagePoolCapacity,
  imagePreflightChecks,
  imageProvenanceOf,
  imageRequiredForFeedCheck,
  imageRetryHooks,
  imageSizeFromBytes,
  imageSourceKey,
  imageSourceKeysOf,
  imageSourceMixLines,
  imageSourceMixRows,
  imageSourceOrder,
  imageSourceProblem,
  imageSourcesUsedOnChannel,
  imageVisionPrompt,
  imageVisionReviewFlag,
  inlineBullets,
  instagramAdapter,
  instagramFeedWidthCheck,
  instagramFramingCheck,
  instagramLinkInBioCheck,
  internalJargonCheck,
  introspectLinkedInToken,
  isBannedPavilionMarketingSource,
  isBufferChannelKind,
  isBufferOwner,
  isCfjcWorkspace,
  isDemoSocialWorkspace,
  isFalsePublished,
  isFcwWorkspace,
  isForcedHandPostChannel,
  isGbpApiAccessDenied,
  isGbpChannel,
  isGenericImageQuery,
  isGoneLink,
  isGonePostError,
  isGoogleConsentRequired,
  isHiddenAnalyticsPost,
  isLocationHashtag,
  isMediaContentType,
  isMetaAuthErrorCode,
  isOverduePost,
  isPavilionDemoTenantHost,
  isPinnedSocialRef,
  isPublishAuthFailure,
  isScreenshotImage,
  isScreenshotStill,
  isShortVideo,
  isSocialLogFailure,
  isSocialProductionEnabled,
  isSocialProductionPausedError,
  isSocialPublishPaused,
  isSocialPublishPausedError,
  isTestAlertWorkspace,
  isTextImagePost,
  isUnapprovedVideoUrl,
  isUploadedVideo,
  isVideoPost,
  kitViewerLinesOf,
  knownFillerHookIn,
  laneDayKey,
  laneFormat,
  laneReuseDraft,
  laneSlotsInWindow,
  laneWeekKey,
  lastErrorLine,
  lastOkLine,
  lateBy,
  legacyUploadScope,
  linkUtmCheck,
  linkedinAdapter,
  linkedinBrandPageOptions,
  linkedinCommentaryWithLink,
  linkedinErrorClassifier,
  linkedinImageCheckOwner,
  linkedinLengthCheck,
  linkedinMember,
  linkedinMissingPostingScopes,
  linkedinOAuthUrl,
  linkedinPostShape,
  linkedinScopeDrift,
  linkedinScopeLogText,
  linkedinSizeCheck,
  linkedinVideoScopeMissing,
  listGoogleBusinessLocations,
  listLinkedInOrganizations,
  listMetaPages,
  listYouTubeChannels,
  liveLinkOverdue,
  loadBufferConnectionPublic,
  loadBufferConnectionPublicWithEnv,
  loadBufferSecretEnc,
  loadBufferSurfaceStates,
  logSocialEvent,
  logSocialPaused,
  loggedSchedulerStore,
  logoBox,
  longScriptGateFor,
  longScriptRetrySteps,
  lookupBufferPost,
  lookupFacebookPost,
  lookupInstagramMedia,
  lookupYouTubeVideo,
  mapUnsplashResults,
  markBufferLastOk,
  markdownPictures,
  marketingBanCheck,
  matchDiscoveredChannels,
  measuredOnStoredBytes,
  measuredVsLimit,
  mediaProblems,
  memoryRefreshLease,
  memoryRenderQueueStore,
  memorySocialAlertStore,
  memoryWritingJobsDb,
  mergePreflightCauses,
  mergeRefreshedCreds,
  metaErrorCodeOf,
  metaOAuthUrl,
  metaPagesFromToken,
  minDurationCheck,
  mixCountsLine,
  mixSourceOfPool,
  modelQaCacheKey,
  modelQaFalsePositiveBody,
  modelQaFalsePositiveCodes,
  modelQaJson,
  modelQaResult,
  modelQaTries,
  monthIdeasToAvoid,
  monthPlanRows,
  monthRepeatOnPlatform,
  monthWordAllowance,
  monthWordBudget,
  newPostRuleScope,
  newPreflightJob,
  newRenderJob,
  nextDirectives,
  nextFreeDay,
  nextOpenDailySlots,
  noEmojiChannelsOf,
  normalizeAlertFingerprint,
  normalizeAlertSlug,
  normalizeBufferWorkspace,
  normalizeCaption,
  normalizeGateMediaUrl,
  normalizeQueuedCaption,
  normalizeSocialError,
  noteSocialVersionChange,
  observePublishedPost,
  onePerDayCheck,
  openDeskDiscrepancies,
  openingIsQuestion,
  openingQuestionCheck,
  openingSubstanceCheck,
  openingSubstanceProblems,
  otherBrandLineCheck,
  otherBrandProfilesFor,
  otherBrandStems,
  otherBrandUnits,
  otherYouTubeClientDeploys,
  outboundAutoMayEnable,
  outreachCopyChecks,
  outreachSignerName,
  overridePreflight,
  ownStorageMediaFetch,
  ownerUploadSourceStamp,
  paceOverLimitText,
  paceRetimeRefusal,
  packSiblingPost,
  paletteProblem,
  parkAwaitingApprovalStore,
  parseBufferConnectionPublic,
  parseConnectionDirectoryRows,
  parseGoogleOAuthError,
  parseImageVisionAnswer,
  parseModelQaBooleans,
  parseReconnectReminderKey,
  parseSocialConnections,
  parseSocialSourceStamp,
  parseYoutubeDescription,
  pauseYoutubeStaff,
  pausedOverdueLines,
  peekBufferEnvKey,
  peopleRuleLine,
  pgRenderQueueStore,
  pickTopicAvoiding,
  pickedUnsplashPhoto,
  pictureSubject,
  planAssetOriginCounts,
  planBufferConnectionSave,
  planBufferReconcile,
  planBufferSwitchDryRun,
  planBufferSync,
  planFalsePublishedRollback,
  planFeedPacks,
  planGoogleRevoke,
  planGrokPublish,
  planIdeasForSlots,
  planImagesForSlots,
  planLiveLinkBackfill,
  planPastDueCatchUp,
  planPastDueReslots,
  planRecycle,
  planSeoApply,
  planShortLaneReuse,
  platformPostProof,
  platformPostUrl,
  platformRenderSourceMeta,
  pollBufferPost,
  pollBufferPostWithLink,
  poolAspectFit,
  poolContentWords,
  poolImageFromGallery,
  poolImageFromSite,
  poolImageMeta,
  poolImagesFromUnsplash,
  poolRelevance,
  poolRelevanceProblem,
  poolStem,
  poolWords,
  postBrandCapabilities,
  postEngagement,
  postImageMixSource,
  postOverlayText,
  postOwnStamps,
  postPaceBand,
  postPaceVerdict,
  postScriptWords,
  prePublishCheck,
  preTtsScriptGate,
  preflightCardSink,
  preflightCatalog,
  preflightCausesFromAttempts,
  preflightChecklistSummary,
  preflightFixGaps,
  preflightGate,
  preflightGeneratorKey,
  preflightGroupOf,
  preflightHash,
  preflightHoldReason,
  preflightJobWaiting,
  preflightNow,
  preflightRetryHistory,
  preflightSocialPost,
  preflightSourceApplies,
  preflightSourceNotApplicableReason,
  preflightSummary,
  preservedBufferCutover,
  previousForCauses,
  primaryKeywordCheck,
  primaryKeywordsIn,
  probeGoogleToken,
  probeHealth,
  probeImage,
  probeImageSize,
  probeImages,
  probeLinkedInImageUpload,
  probeLinkedInToken,
  probeLinkedInTokenWithIntrospection,
  probeMetaToken,
  probeOutcomeForStatus,
  probeRemoteMedia,
  probeSocialToken,
  probeTikTokToken,
  probeWritingImages,
  probeWritingLinks,
  productFactsCheck,
  publicFetchCheck,
  publicPathCheck,
  publicViewHasSecret,
  publishBlockText,
  publishCreativeProblems,
  publishFailureInfo,
  publishNoDuplicateCheck,
  publishPassCovers,
  publishPlatformIdCheck,
  publishSocialPost,
  pullBufferLogin,
  queuePreflightJob,
  queueWritingJob,
  raiseSocialAlert,
  rankImagePool,
  rankStillsForChannel,
  readBufferEnvKey,
  readImageCredit,
  readPerVideoStats,
  readPngText,
  readPreflightCauses,
  readPreflightJob,
  readPreflightRecord,
  readPublishApproval,
  readPublishHistory,
  readPublishLog,
  readPublishResults,
  readSocialPrePublishHold,
  readStillFit,
  readWritingJob,
  readYoutubeStaffState,
  readableWritingText,
  rebindVideoFileStamps,
  rebindVideoFileStampsSql,
  reconnectByFromRecords,
  reconnectByLine,
  reconnectDeadline,
  reconnectDueNotification,
  reconnectReminderDeskEvent,
  reconnectReminderDue,
  reconnectReminderKey,
  reconnectReminderNotifications,
  reconnectReminderText,
  recordOverageRequest,
  recordPredatesSpecCutoff,
  recordPublishApproval,
  recordPublishResult,
  recycleEligibility,
  recycledPoolImages,
  redactBufferSecret,
  redactDeskMeta,
  redactDeskSecrets,
  redactProviderBody,
  redactSecrets,
  refreshAccountLocked,
  refreshFailureProbe,
  refreshGoogleAccessToken,
  refreshLinkedInAccessToken,
  refreshLocksInFlight,
  refreshMarginMs,
  refreshTikTokAccessToken,
  regenerateYoutubeField,
  remediateYouTubeThumbnail,
  reminderNetwork,
  removeHashtags,
  removeSocialPost,
  renderBackoffMs,
  renderGroupKey,
  renderJobAwaitingApproval,
  renderJobClaimable,
  renderMonthFill,
  renderMonthFillPreflightPlan,
  renderMonthWordBudget,
  renderOutreachFallbacks,
  renderPreflightMarkdown,
  renderQueueLine,
  renderQueueProgress,
  renderQueueTableReady,
  renderSweepDueSoon,
  renderVersionCheck,
  renderedByDesk,
  repairDoubledWords,
  repairPlaceholderOpener,
  repairPlaceholderValues,
  replaceWritingDashes,
  reportSocialStaffAlert,
  republishDuplicateGuard,
  republishEligibility,
  republishNoDuplicateRefusal,
  requestJson,
  requeueFailedRenderJobs,
  resetVerifyOnDeskOpen,
  resolveAppCredentials,
  resolveBufferApiKey,
  resolveChannelSpec,
  resolveSocialAlert,
  resolveSocialContext,
  retiredUiMatch,
  reuseGoogleRefreshToken,
  revertYoutubeStaff,
  reviewGrokApproval,
  reviewItemLines,
  reviewOutboundStep,
  revoiceRefusal,
  revoiceWordBand,
  revokeGoogleGrantScoped,
  revokeGoogleToken,
  rewriteCatalogCopy,
  rgbToHex,
  runBufferReconcile,
  runDueSocialPosts,
  runGbpProfileVideos,
  runModelQaTries,
  runMonthFill,
  runPreflight,
  runPreflightJob,
  runPreflightWithRetries,
  runPublishVerifier,
  runSocialAllowlistCheck,
  runTokenHealthCron,
  runWithConcurrency,
  runWritingJobs,
  safeBox,
  safeCauseInputs,
  safeCauseMeasured,
  safeConnectionIdentity,
  safePreflightText,
  safeReturnPath,
  safeSocialAlertText,
  saveBufferConnectionVault,
  sceneReadableCheck,
  screenshotInFrameCheck,
  screenshotReadableCheck,
  scriptWordTarget,
  selectBufferSends,
  setBoardAlertSink,
  setBufferCutoverFlags,
  setHtmlPictureAlt,
  setMarkdownPictureAlt,
  setPreflightCardSink,
  sha256Hex,
  shakeCheck,
  shapeCopyToSpec,
  sharedVideoCheck,
  shortPaceVerdict,
  shortScriptFits,
  shortScriptGate,
  shortScriptGateFor,
  shortenOutreachSubject,
  shortsHashtagCheck,
  signState,
  sitemapLocs,
  socialAccountChannels,
  socialAccountHealthMigrationSql,
  socialAccountNetwork,
  socialAccountRef,
  socialAccountUsability,
  socialAccountUsable,
  socialAlertKey,
  socialAssetKey,
  socialAutoFixCount,
  socialCauseGenerator,
  socialCauseInputs,
  socialCausePart,
  socialChannelOf,
  socialCodeFixBodyProblem,
  socialConnectionFailing,
  socialConnectionNotifications,
  socialConnectionsBannerText,
  socialConnectionsDigest,
  socialContentHash,
  socialContentTypeOf,
  socialDeclaredMediaKind,
  socialDirectiveSupport,
  socialErrorSuperseded,
  socialFixFieldFor,
  socialHoldReason,
  socialIdeaKey,
  socialIdeaText,
  socialLogLine,
  socialNetworkLabel,
  socialNetworkVersionMeta,
  socialPastDueChannel,
  socialPastDueLogEntry,
  socialPastDueSlot,
  socialPostIsShort,
  socialPostPaceBand,
  socialPostPastDue,
  socialPostScriptWordTarget,
  socialPostSource,
  socialPrePublishHold,
  socialPreflightCheckSet,
  socialPreflightFingerprint,
  socialPreflightGate,
  socialPreflightKind,
  socialPreflightRecordOf,
  socialPreflightRegistry,
  socialPreflightResults,
  socialPreflightSource,
  socialProductionGate,
  socialProductionStatus,
  socialPublishGate,
  socialPublishGateVerified,
  socialPublishPauseGate,
  socialRenderVersionOf,
  socialRequiredChecksProblem,
  socialRetryDelayMinutes,
  socialRowPublishVerdict,
  socialSendHash,
  socialSourceLabel,
  socialVersionContentBound,
  socialVersionHash,
  socialVideoQuietHours,
  socialVideoRenderOutdated,
  socialVoicePresence,
  sourceStampBoundTo,
  specAllowsAiImages,
  specGaps,
  specProblemsAsAvoid,
  splitOutreachFooter,
  sqlSocialAlertStore,
  squashName,
  stableAlertFingerprint,
  staffMediaSpecs,
  staffNetworks,
  stampSocialNetworkVersion,
  stampToSeconds,
  stampedImageFacts,
  stampedPaceSplit,
  stampedVideoTiming,
  stepPreflightJob,
  stillFramingProblem,
  storeBufferMapFromEnv,
  storedContentType,
  storedLiveLink,
  storedPostKeywords,
  strictSizeProblem,
  stripEmoji,
  stripGbpHashtags,
  stripHashtags,
  summarizeMonthFill,
  summarizePreflightCauses,
  sweepApprovalToken,
  sweepCommitGate,
  sweepDueSoon,
  sweepPreflightJobs,
  sweepWritingJobs,
  syncBufferAfterChange,
  syncReconnectReminder,
  targetMatchesPostCheck,
  thumbnailContentType,
  thumbnailSizeCheck,
  tiktokAdapter,
  tiktokChunkPlan,
  tiktokCreatorInfo,
  tiktokOAuthUrl,
  toCatchUpQueuePost,
  toFirstPersonSingular,
  tokenBlobFromGrant,
  tokenHealthAlterSql,
  tokenHealthBadge,
  truncateAtWord,
  unitCarriesLine,
  unsplashCropUrl,
  unsplashErrorMessage,
  unsplashImageSpec,
  unsplashOrientation,
  unsplashPhotoUrl,
  unsplashPick,
  unsplashPoolSearch,
  unsplashQueryForPost,
  unsplashSearch,
  unsplashSearchUrl,
  unsplashUtm,
  unwrapImageUrl,
  uploadGoogleBusinessLocationVideo,
  uploadLinkedInVideo,
  usableSocialChannels,
  validateCreative,
  validateSocialPost,
  verifyMetaPageAlias,
  verifyOnDeskOpen,
  verifyState,
  verifyTarget,
  videoSecondsOf,
  videoShakeFor,
  videoShakeMessage,
  viewerLineAsSentence,
  visibleBufferChannels,
  voiceAwaitingMessage,
  voiceCapDecision,
  voiceCapLine,
  voiceCeilingMessage,
  voiceDontTerms,
  voiceForecast,
  voicePaceBand,
  voicePaceCheck,
  voicePaceHookMax,
  voicePaceVerdict,
  voicePresentCheck,
  voiceUsd,
  voiceoverScriptOf,
  waitingWritingJobs,
  whyFailedText,
  withCaptionTitleLine,
  withImageProvenance,
  withMediaContentHashes,
  withModelQaTimeout,
  withPhotoCredit,
  withPlatformPostUrl,
  withPngText,
  withPreflightRecord,
  withPublishLog,
  withResearchedContentType,
  withSocialNetworkVersion,
  withSocialSourceStamp,
  withSocialUtm,
  withStoredPostKeywords,
  withWriterHook,
  withoutBufferOwnedConnections,
  withoutBufferOwnedRows,
  wordUsed,
  workRenderQueue,
  workspaceSocialChannels,
  writerHookOf,
  writingBanFromPatterns,
  writingCauseInputs,
  writingDirectiveSupported,
  writingFixGaps,
  writingImageChecks,
  writingImageSubjects,
  writingJobsReady,
  writingLinkWarnings,
  writingLinks,
  writingOrigin,
  writingPictures,
  writingPreflightChecks,
  writingPreflightFingerprint,
  writingPreflightRegistry,
  writingRewriteLines,
  youtubeAdapter,
  youtubeAnalyticsScopeRequested,
  youtubeCaptionTitleProblem,
  youtubeCategoryId,
  youtubeChapterLines,
  youtubeConnectScopes,
  youtubeContextFromMeta,
  youtubeDescriptionCheck,
  youtubePauseNotice,
  youtubeSeoFromAiMeta,
  youtubeStaffProblems,
  youtubeTags,
  youtubeTagsDraft,
  youtubeThumbnailForUpload,
  youtubeThumbnailRequiredCheck,
  youtubeTitle,
  youtubeTitleBlocked,
  youtubeTitleCheck,
  youtubeTitleCount,
  youtubeTitleFromCaption,
  youtubeVoiceoverFromMeta
};
