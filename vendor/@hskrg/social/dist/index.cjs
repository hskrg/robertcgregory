"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  AF_TIKTOK_SKIP_IDS: () => AF_TIKTOK_SKIP_IDS,
  AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID: () => AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID,
  AURAFLUX_FACEBOOK_PAGE_ID: () => AURAFLUX_FACEBOOK_PAGE_ID,
  AURAFLUX_LINKEDIN_ORG_URN: () => AURAFLUX_LINKEDIN_ORG_URN,
  AVERAGE_HASH_MAX_DISTANCE: () => AVERAGE_HASH_MAX_DISTANCE,
  BOARD_ALERT_SOURCE_LABEL: () => BOARD_ALERT_SOURCE_LABEL,
  BUFFER_ACCOUNTS: () => BUFFER_ACCOUNTS,
  BUFFER_API_URL: () => BUFFER_API_URL,
  BUFFER_CONNECTIONS_SCHEMA_SQL: () => BUFFER_CONNECTIONS_SCHEMA_SQL,
  BUFFER_CONNECTION_ADD_KEY_SOURCE_SQL: () => BUFFER_CONNECTION_ADD_KEY_SOURCE_SQL,
  BUFFER_CONNECTION_ADD_LAST_OK_SQL: () => BUFFER_CONNECTION_ADD_LAST_OK_SQL,
  BUFFER_CONNECTION_MAP_ONLY_UPSERT_SQL: () => BUFFER_CONNECTION_MAP_ONLY_UPSERT_SQL,
  BUFFER_CONNECTION_PUBLIC_SQL: () => BUFFER_CONNECTION_PUBLIC_SQL,
  BUFFER_CONNECTION_SECRET_SQL: () => BUFFER_CONNECTION_SECRET_SQL,
  BUFFER_CONNECTION_UPSERT_SQL: () => BUFFER_CONNECTION_UPSERT_SQL,
  BUFFER_ENV_KEYS: () => BUFFER_ENV_KEYS,
  BUFFER_FREE_15_MIN_REQUESTS: () => BUFFER_FREE_15_MIN_REQUESTS,
  BUFFER_FREE_CHANNEL_CAP: () => BUFFER_FREE_CHANNEL_CAP,
  BUFFER_FREE_DAILY_REQUESTS: () => BUFFER_FREE_DAILY_REQUESTS,
  BUFFER_FREE_LIFETIME_PER_NETWORK: () => BUFFER_FREE_LIFETIME_PER_NETWORK,
  BUFFER_FREE_QUEUE_CAP: () => BUFFER_FREE_QUEUE_CAP,
  BUFFER_FREE_USER_CAP: () => BUFFER_FREE_USER_CAP,
  BUFFER_LIST_MAX_PAGES: () => BUFFER_LIST_MAX_PAGES,
  BUFFER_LIST_PAGE_SIZE: () => BUFFER_LIST_PAGE_SIZE,
  BUFFER_MAX_SEND_ATTEMPTS: () => BUFFER_MAX_SEND_ATTEMPTS,
  BUFFER_OWNER_WORKSPACE: () => BUFFER_OWNER_WORKSPACE,
  BUFFER_POLL_INTERVAL_MS: () => BUFFER_POLL_INTERVAL_MS,
  BUFFER_POLL_STATUSES: () => BUFFER_POLL_STATUSES,
  BUFFER_RECONCILE_CHECK: () => BUFFER_RECONCILE_CHECK,
  BUFFER_RECONCILE_SENT_LOOKBACK_DAYS: () => BUFFER_RECONCILE_SENT_LOOKBACK_DAYS,
  BUFFER_RECONCILE_STALE_HOURS: () => BUFFER_RECONCILE_STALE_HOURS,
  BUFFER_RETRY_BASE_MS: () => BUFFER_RETRY_BASE_MS,
  BUFFER_SENDING_STATUSES: () => BUFFER_SENDING_STATUSES,
  BUSINESS_ROCKET_FACEBOOK_PAGE_ID: () => BUSINESS_ROCKET_FACEBOOK_PAGE_ID,
  BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT: () => BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT,
  CAPTION_MATCH_MIN: () => CAPTION_MATCH_MIN,
  CHANNEL_SPEC_SHORT_PACE: () => CHANNEL_SPEC_SHORT_PACE,
  CHANNEL_SPEC_VOICE_ID: () => CHANNEL_SPEC_VOICE_ID,
  CONFORM_PRESET_IDS: () => CONFORM_PRESET_IDS,
  CONTENT_PREFLIGHT_CHECKS: () => CONTENT_PREFLIGHT_CHECKS,
  CREATIVE_OUTPUT_SAR: () => CREATIVE_OUTPUT_SAR,
  CREATIVE_PRESETS: () => CREATIVE_PRESETS,
  DEFAULT_IMAGE_MIX_MAX_SHARE: () => DEFAULT_IMAGE_MIX_MAX_SHARE,
  DEFAULT_IMAGE_MIX_WEIGHTS: () => DEFAULT_IMAGE_MIX_WEIGHTS,
  DEFAULT_NO_EMOJI_CHANNELS: () => DEFAULT_NO_EMOJI_CHANNELS,
  DEFAULT_SOCIAL_ADAPTERS: () => DEFAULT_SOCIAL_ADAPTERS,
  DEMO_SOCIAL_WORKSPACES: () => DEMO_SOCIAL_WORKSPACES,
  DESK_LOG_ACTIONS: () => DESK_LOG_ACTIONS,
  DESK_LOG_DESKS: () => DESK_LOG_DESKS,
  DESK_LOG_OUTCOMES: () => DESK_LOG_OUTCOMES,
  DESK_LOG_PROBLEM_OUTCOMES: () => DESK_LOG_PROBLEM_OUTCOMES,
  DESK_STEPS: () => DESK_STEPS,
  ELEVENLABS_MONTHLY_CREDITS: () => ELEVENLABS_MONTHLY_CREDITS,
  FCW_FACEBOOK_PAGE_ID: () => FCW_FACEBOOK_PAGE_ID,
  FEED_IMAGE_REQUIRED_CHANNELS: () => FEED_IMAGE_REQUIRED_CHANNELS,
  FEED_REUSE_CHANNELS: () => FEED_REUSE_CHANNELS,
  FEED_SAFE_ZONE: () => FEED_SAFE_ZONE,
  FIT_PNG_KEY: () => FIT_PNG_KEY,
  FLEET_BRAND_FIT: () => FLEET_BRAND_FIT,
  GBP_API_ACCESS_MESSAGE: () => GBP_API_ACCESS_MESSAGE,
  GBP_LOCAL_POST_VIDEO: () => GBP_LOCAL_POST_VIDEO,
  GBP_PROFILE_VIDEO_MAX_ATTEMPTS: () => GBP_PROFILE_VIDEO_MAX_ATTEMPTS,
  GBP_SQUARE_SAFE_ZONE: () => GBP_SQUARE_SAFE_ZONE,
  GOOGLE_BUSINESS_SCOPES: () => GOOGLE_BUSINESS_SCOPES,
  GOOGLE_IDENTITY_SCOPES: () => GOOGLE_IDENTITY_SCOPES,
  GOOGLE_INVALID_GRANT_HINT: () => GOOGLE_INVALID_GRANT_HINT,
  GROK_APPROVER: () => GROK_APPROVER,
  GROK_BRANDS: () => GROK_BRANDS,
  GROK_WEEKLY_CAP: () => GROK_WEEKLY_CAP,
  GoogleConsentRequiredError: () => GoogleConsentRequiredError,
  HARD_REMAKE_GUARD: () => HARD_REMAKE_GUARD,
  HSKRG_YOUTUBE_CLIENT_DEPLOYS: () => HSKRG_YOUTUBE_CLIENT_DEPLOYS,
  HSKRG_YOUTUBE_GOOGLE_PROJECT: () => HSKRG_YOUTUBE_GOOGLE_PROJECT,
  IMAGE_CAPTION_LADDER: () => IMAGE_CAPTION_LADDER,
  IMAGE_CHECK_IDS: () => IMAGE_CHECK_IDS,
  IMAGE_DIRECTIVE: () => IMAGE_DIRECTIVE,
  IMAGE_FRAMED_LADDER: () => IMAGE_FRAMED_LADDER,
  IMAGE_GALLERY_LADDER: () => IMAGE_GALLERY_LADDER,
  IMAGE_MIX_SOURCES: () => IMAGE_MIX_SOURCES,
  IMAGE_OVERLAY_MESSAGE: () => IMAGE_OVERLAY_MESSAGE,
  IMAGE_OVERLAY_WARNING: () => IMAGE_OVERLAY_WARNING,
  IMAGE_PICKER_HOSTS: () => IMAGE_PICKER_HOSTS,
  IMAGE_PROVENANCE_META: () => IMAGE_PROVENANCE_META,
  IMAGE_SAME_CHANNEL_DAYS: () => IMAGE_SAME_CHANNEL_DAYS,
  IMAGE_SIZE_LADDER: () => IMAGE_SIZE_LADDER,
  LANE_REUSE_RULES: () => LANE_REUSE_RULES,
  LINKEDIN_API_VERSION: () => LINKEDIN_API_VERSION,
  LINKEDIN_HSKRGCO_SCOPES: () => LINKEDIN_HSKRGCO_SCOPES,
  LINKEDIN_HSKRGCO_SCOPE_PARAM: () => LINKEDIN_HSKRGCO_SCOPE_PARAM,
  LINKEDIN_ORG_SCOPES: () => LINKEDIN_ORG_SCOPES,
  LINKEDIN_PERSONAL_SCOPES: () => LINKEDIN_PERSONAL_SCOPES,
  LINKEDIN_SCOPES: () => LINKEDIN_SCOPES,
  LINKEDIN_SCOPE_DRIFT_CODE: () => LINKEDIN_SCOPE_DRIFT_CODE,
  LINKEDIN_VIDEO_POLL: () => LINKEDIN_VIDEO_POLL,
  LIVE_LINK_GRACE_MINUTES: () => LIVE_LINK_GRACE_MINUTES,
  META_AUTH_ERROR_CODES: () => META_AUTH_ERROR_CODES,
  META_AUTH_SUBCODES: () => META_AUTH_SUBCODES,
  META_GRAPH_VERSION: () => META_GRAPH_VERSION,
  META_INSTAGRAM_DM_SCOPES: () => META_INSTAGRAM_DM_SCOPES,
  META_INSTAGRAM_WEBHOOK_FIELDS: () => META_INSTAGRAM_WEBHOOK_FIELDS,
  META_MESSENGER_SCOPES: () => META_MESSENGER_SCOPES,
  META_MESSENGER_WEBHOOK_FIELDS: () => META_MESSENGER_WEBHOOK_FIELDS,
  META_PAGE_ID_ALIASES: () => META_PAGE_ID_ALIASES,
  META_PUBLISH_SCOPES: () => META_PUBLISH_SCOPES,
  MONTH_FILL_SPEC_FIELDS: () => MONTH_FILL_SPEC_FIELDS,
  NATURAL_WORDS_PER_SECOND: () => NATURAL_WORDS_PER_SECOND,
  NON_REFRESHABLE_EXPIRING_MS: () => NON_REFRESHABLE_EXPIRING_MS,
  OAUTH_STATE_TTL_MS: () => OAUTH_STATE_TTL_MS,
  OVERLAY_PNG_KEY: () => OVERLAY_PNG_KEY,
  OVERLAY_TEXT_MAX: () => OVERLAY_TEXT_MAX,
  PACE_PREFLIGHT_CHECKS: () => PACE_PREFLIGHT_CHECKS,
  PAVILION_APPROVED_SHMS_CAPTURE_RE: () => PAVILION_APPROVED_SHMS_CAPTURE_RE,
  PAVILION_DEMO_CAPTURE_RE: () => PAVILION_DEMO_CAPTURE_RE,
  PAVILION_FACEBOOK_CLASSIC_PAGE_ID: () => PAVILION_FACEBOOK_CLASSIC_PAGE_ID,
  PAVILION_FACEBOOK_PAGE_ID: () => PAVILION_FACEBOOK_PAGE_ID,
  PAVILION_INTERNAL_CAPTURE_RE: () => PAVILION_INTERNAL_CAPTURE_RE,
  PAVILION_LINKEDIN_ORG_URN: () => PAVILION_LINKEDIN_ORG_URN,
  PAVILION_MARKETING_BANNED_RE: () => PAVILION_MARKETING_BANNED_RE,
  PAVILION_MARKETING_BANNED_TERMS: () => PAVILION_MARKETING_BANNED_TERMS,
  PERSONAL_LINKEDIN_WORKSPACES: () => PERSONAL_LINKEDIN_WORKSPACES,
  PREFLIGHT_BLOCKER_LABEL: () => PREFLIGHT_BLOCKER_LABEL,
  PREFLIGHT_GROUPS: () => PREFLIGHT_GROUPS,
  PREFLIGHT_MAX_RETRIES: () => PREFLIGHT_MAX_RETRIES,
  PREFLIGHT_OVERRIDE_REASON_MIN: () => PREFLIGHT_OVERRIDE_REASON_MIN,
  PREFLIGHT_SPEC_FIELDS: () => PREFLIGHT_SPEC_FIELDS,
  PRE_TTS_GATE_PREFIX: () => PRE_TTS_GATE_PREFIX,
  PUBLISH_LOG_MAX: () => PUBLISH_LOG_MAX,
  PUBLISH_PLATFORM_ID_CHECK: () => PUBLISH_PLATFORM_ID_CHECK,
  PUBLISH_REASON_MIN: () => PUBLISH_REASON_MIN,
  RECONNECT_REMINDER_OFFSETS: () => RECONNECT_REMINDER_OFFSETS,
  RECYCLE_MAX_SHARE: () => RECYCLE_MAX_SHARE,
  RECYCLE_MIN_DAYS: () => RECYCLE_MIN_DAYS,
  RECYCLE_WINDOW_DAYS: () => RECYCLE_WINDOW_DAYS,
  REFRESH_MARGIN_MS: () => REFRESH_MARGIN_MS,
  RENDER_BACKOFF_MS: () => RENDER_BACKOFF_MS,
  RENDER_JOB_TABLE: () => RENDER_JOB_TABLE,
  RENDER_LEASE_MS: () => RENDER_LEASE_MS,
  RENDER_MAX_ATTEMPTS: () => RENDER_MAX_ATTEMPTS,
  REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND: () => REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND,
  ROB_REFERRALS_FACEBOOK_PAGE_ID: () => ROB_REFERRALS_FACEBOOK_PAGE_ID,
  ROB_REFERRALS_YOUTUBE_CHANNEL_ID: () => ROB_REFERRALS_YOUTUBE_CHANNEL_ID,
  SHORT_FORM_SAFE_ZONE: () => SHORT_FORM_SAFE_ZONE,
  SHORT_MAX_SECONDS: () => SHORT_MAX_SECONDS,
  SHORT_MAX_WORDS_PER_SECOND: () => SHORT_MAX_WORDS_PER_SECOND,
  SHORT_MIN_SCENE_SECONDS: () => SHORT_MIN_SCENE_SECONDS,
  SHORT_MIN_SECONDS: () => SHORT_MIN_SECONDS,
  SHORT_SCRIPT_HOW_TO_PASS: () => SHORT_SCRIPT_HOW_TO_PASS,
  SHORT_SCRIPT_RETRY_STEPS: () => SHORT_SCRIPT_RETRY_STEPS,
  SHORT_SCRIPT_WORDS: () => SHORT_SCRIPT_WORDS,
  SHORT_TARGET_SECONDS: () => SHORT_TARGET_SECONDS,
  SHORT_VOICE_CHARS: () => SHORT_VOICE_CHARS,
  SOCIAL_APP_REGISTRY: () => SOCIAL_APP_REGISTRY,
  SOCIAL_CHANNELS: () => SOCIAL_CHANNELS,
  SOCIAL_CHANNEL_RULES: () => SOCIAL_CHANNEL_RULES,
  SOCIAL_CONTRACT_VERSION: () => SOCIAL_CONTRACT_VERSION,
  SOCIAL_FORMATS: () => SOCIAL_FORMATS,
  SOCIAL_LOG_BODY_MAX: () => SOCIAL_LOG_BODY_MAX,
  SOCIAL_MAX_ATTEMPTS: () => SOCIAL_MAX_ATTEMPTS,
  SOCIAL_PREFLIGHT_CHECKS: () => SOCIAL_PREFLIGHT_CHECKS,
  SOCIAL_RUN_BUDGET_MS: () => SOCIAL_RUN_BUDGET_MS,
  SOCIAL_UNVERIFIED_CODE: () => SOCIAL_UNVERIFIED_CODE,
  SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF: () => SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF,
  SOCIAL_VIDEO_RENDER_VERSION: () => SOCIAL_VIDEO_RENDER_VERSION,
  STILL_CROPPED_MESSAGE: () => STILL_CROPPED_MESSAGE,
  STILL_UNVERIFIED_MESSAGE: () => STILL_UNVERIFIED_MESSAGE,
  SocialPublishError: () => SocialPublishError,
  TIKTOK_CHUNK_BYTES: () => TIKTOK_CHUNK_BYTES,
  TIKTOK_SCOPES: () => TIKTOK_SCOPES,
  UNPUBLISHED_SOCIAL_WORKSPACES: () => UNPUBLISHED_SOCIAL_WORKSPACES,
  UNSPLASH_NOT_CONFIGURED: () => UNSPLASH_NOT_CONFIGURED,
  VERIFY_BACKFILL_DAYS: () => VERIFY_BACKFILL_DAYS,
  VERIFY_DEFAULT_WINDOW_HOURS: () => VERIFY_DEFAULT_WINDOW_HOURS,
  VERIFY_GRACE_MINUTES: () => VERIFY_GRACE_MINUTES,
  VERIFY_ON_OPEN_MIN_INTERVAL_MS: () => VERIFY_ON_OPEN_MIN_INTERVAL_MS,
  VERIFY_ON_OPEN_WAIT_MS: () => VERIFY_ON_OPEN_WAIT_MS,
  VERIFY_ROLLBACK_CAP: () => VERIFY_ROLLBACK_CAP,
  VIDEO_SHAKE_MAX_PX: () => VIDEO_SHAKE_MAX_PX,
  VOICE_AWAITING_APPROVAL: () => VOICE_AWAITING_APPROVAL,
  VOICE_CAP_CEILING_MULTIPLE: () => VOICE_CAP_CEILING_MULTIPLE,
  VOICE_CAP_DEFAULT_GRANT: () => VOICE_CAP_DEFAULT_GRANT,
  VOICE_CAP_WARN_SHARE: () => VOICE_CAP_WARN_SHARE,
  VOICE_CHARS_LONG: () => VOICE_CHARS_LONG,
  VOICE_CHARS_SHORT: () => VOICE_CHARS_SHORT,
  VOICE_PARK_RECHECK_MS: () => VOICE_PARK_RECHECK_MS,
  VOICE_SAFETY_CEILING: () => VOICE_SAFETY_CEILING,
  VOICE_USD_PER_CHAR: () => VOICE_USD_PER_CHAR,
  WRITING_DIRECTIVE: () => WRITING_DIRECTIVE,
  WRITING_JOBS_SQL: () => WRITING_JOBS_SQL,
  WRITING_JOBS_TABLE: () => WRITING_JOBS_TABLE,
  WRITING_RECIPIENT_CHECKS: () => WRITING_RECIPIENT_CHECKS,
  YOUTUBE_ANALYTICS_SCOPE: () => YOUTUBE_ANALYTICS_SCOPE,
  YOUTUBE_CATEGORY_SCIENCE_TECH: () => YOUTUBE_CATEGORY_SCIENCE_TECH,
  YOUTUBE_INTERNAL_PAGE_NAMES: () => YOUTUBE_INTERNAL_PAGE_NAMES,
  YOUTUBE_LONG_CAP: () => YOUTUBE_LONG_CAP,
  YOUTUBE_PLATFORM_TITLE_MAX: () => YOUTUBE_PLATFORM_TITLE_MAX,
  YOUTUBE_SCOPES: () => YOUTUBE_SCOPES,
  YOUTUBE_SHORT_CAP: () => YOUTUBE_SHORT_CAP,
  YOUTUBE_STAFF_NAV_SECTION_LABELS: () => YOUTUBE_STAFF_NAV_SECTION_LABELS,
  YOUTUBE_THUMBNAIL_MAX_BYTES: () => YOUTUBE_THUMBNAIL_MAX_BYTES,
  YOUTUBE_THUMBNAIL_MIN_WIDTH: () => YOUTUBE_THUMBNAIL_MIN_WIDTH,
  YOUTUBE_TITLE_MAX: () => YOUTUBE_TITLE_MAX,
  accessTokenFresh: () => accessTokenFresh,
  accountNeedsReconnect: () => accountNeedsReconnect,
  adaptFeedCopy: () => adaptFeedCopy,
  aiImageRecorded: () => aiImageRecorded,
  alertPausedOverduePosts: () => alertPausedOverduePosts,
  allowlistAlertBrand: () => allowlistAlertBrand,
  altTextFrom: () => altTextFrom,
  announceNeedsReview: () => announceNeedsReview,
  announcePreflight: () => announcePreflight,
  announcePreflightOverride: () => announcePreflightOverride,
  appClientKeyName: () => appClientKeyName,
  applyBufferCreateResult: () => applyBufferCreateResult,
  applyBufferEnvKeyFallback: () => applyBufferEnvKeyFallback,
  applyBufferPollNodes: () => applyBufferPollNodes,
  applyBufferPollStatus: () => applyBufferPollStatus,
  applyGeoHashtagPolicy: () => applyGeoHashtagPolicy,
  applyGeoHashtagsToCaption: () => applyGeoHashtagsToCaption,
  applyProbeResult: () => applyProbeResult,
  applyRollback: () => applyRollback,
  applySocialDirectives: () => applySocialDirectives,
  applyWritingDirectives: () => applyWritingDirectives,
  applyYoutubeStaffEdit: () => applyYoutubeStaffEdit,
  approvalGrant: () => approvalGrant,
  approveCreativeProblems: () => approveCreativeProblems,
  assertBufferAccountsFitFree: () => assertBufferAccountsFitFree,
  assertPreflightCheck: () => assertPreflightCheck,
  assessPublishedPost: () => assessPublishedPost,
  assetOriginCounts: () => assetOriginCounts,
  assetOriginLine: () => assetOriginLine,
  assetOriginOf: () => assetOriginOf,
  attachLaneReuseCovers: () => attachLaneReuseCovers,
  authFailureAccountPlatforms: () => authFailureAccountPlatforms,
  authFailureMarksAccount: () => authFailureMarksAccount,
  averageHash: () => averageHash,
  averageHashDistance: () => averageHashDistance,
  avoidIdeasDirection: () => avoidIdeasDirection,
  backfillAppKeySql: () => backfillAppKeySql,
  bannedWordsCheck: () => bannedWordsCheck,
  bearer: () => bearer,
  blobExpiryIso: () => blobExpiryIso,
  boardAlertSinkInput: () => boardAlertSinkInput,
  brandFitCheck: () => brandFitCheck,
  brandFitHoldReason: () => brandFitHoldReason,
  brandNameForGeoPolicy: () => brandNameForGeoPolicy,
  brandPublishNowCheck: () => brandPublishNowCheck,
  broadcastGoogleBusinessPost: () => broadcastGoogleBusinessPost,
  bufferAccount: () => bufferAccount,
  bufferChannelName: () => bufferChannelName,
  bufferConnectionForViewer: () => bufferConnectionForViewer,
  bufferConnectionSteps: () => bufferConnectionSteps,
  bufferCreatePost: () => bufferCreatePost,
  bufferCreativeProblem: () => bufferCreativeProblem,
  bufferCutoverKey: () => bufferCutoverKey,
  bufferCutoverOn: () => bufferCutoverOn,
  bufferDeletePost: () => bufferDeletePost,
  bufferDeskRow: () => bufferDeskRow,
  bufferDueAtForSend: () => bufferDueAtForSend,
  bufferEditPost: () => bufferEditPost,
  bufferFleetCounts: () => bufferFleetCounts,
  bufferFleetReportLines: () => bufferFleetReportLines,
  bufferGraphql: () => bufferGraphql,
  bufferHandoffLabel: () => bufferHandoffLabel,
  bufferIdsOfMeta: () => bufferIdsOfMeta,
  bufferKeyMissingMessage: () => bufferKeyMissingMessage,
  bufferListChannels: () => bufferListChannels,
  bufferListOrganizations: () => bufferListOrganizations,
  bufferListPosts: () => bufferListPosts,
  bufferMediaProblem: () => bufferMediaProblem,
  bufferOwnerForWorkspace: () => bufferOwnerForWorkspace,
  bufferOwnsChannel: () => bufferOwnsChannel,
  bufferPilotPreview: () => bufferPilotPreview,
  bufferPollNodes: () => bufferPollNodes,
  bufferPollPlan: () => bufferPollPlan,
  bufferPollRequestsPerDay: () => bufferPollRequestsPerDay,
  bufferPollVariables: () => bufferPollVariables,
  bufferQueueRoom: () => bufferQueueRoom,
  bufferReadPost: () => bufferReadPost,
  bufferReadPostLink: () => bufferReadPostLink,
  bufferReconcileAlert: () => bufferReconcileAlert,
  bufferReconcileReportLines: () => bufferReconcileReportLines,
  bufferReconcileRowClass: () => bufferReconcileRowClass,
  bufferReconcileRowFromMeta: () => bufferReconcileRowFromMeta,
  bufferRequestHasSecret: () => bufferRequestHasSecret,
  bufferRetryDelayMs: () => bufferRetryDelayMs,
  bufferRollback: () => bufferRollback,
  bufferSentLinkState: () => bufferSentLinkState,
  bufferSlot: () => bufferSlot,
  bufferSyncMetaPatch: () => bufferSyncMetaPatch,
  bufferWarnings: () => bufferWarnings,
  bufferWorkspaceChannel: () => bufferWorkspaceChannel,
  buildBufferCreateInput: () => buildBufferCreateInput,
  buildConnectionDirectory: () => buildConnectionDirectory,
  buildDeskEvent: () => buildDeskEvent,
  buildIdeaPool: () => buildIdeaPool,
  buildImagePool: () => buildImagePool,
  buildPreflightChecklist: () => buildPreflightChecklist,
  buildPreflightRecord: () => buildPreflightRecord,
  cadenceLaneMakerProblems: () => cadenceLaneMakerProblems,
  cadenceWeeklyCap: () => cadenceWeeklyCap,
  canManageBufferConnection: () => canManageBufferConnection,
  captionOverlap: () => captionOverlap,
  captionRequiredCheck: () => captionRequiredCheck,
  captionTitleLine: () => captionTitleLine,
  catalogEntryApplies: () => catalogEntryApplies,
  catalogRequirements: () => catalogRequirements,
  channelAllowedCheck: () => channelAllowedCheck,
  channelAspectCheck: () => channelAspectCheck,
  channelCanvas: () => channelCanvas,
  channelImageSourceMix: () => channelImageSourceMix,
  channelPolicyCheck: () => channelPolicyCheck,
  channelSpecHasField: () => channelSpecHasField,
  channelSpecPrompt: () => channelSpecPrompt,
  checkAgainstChannelSpec: () => checkAgainstChannelSpec,
  checkMetaPageToken: () => checkMetaPageToken,
  checkRowPageAlias: () => checkRowPageAlias,
  checkSocialAllowlist: () => checkSocialAllowlist,
  checklistReadinessProblems: () => checklistReadinessProblems,
  claimBufferSend: () => claimBufferSend,
  classifyBufferRemote: () => classifyBufferRemote,
  cleanIdeaText: () => cleanIdeaText,
  clearReconnectReminders: () => clearReconnectReminders,
  codeFixKeepsBodyCheck: () => codeFixKeepsBodyCheck,
  codeForStatus: () => codeForStatus,
  coerceNetworksForWorkspace: () => coerceNetworksForWorkspace,
  compactDirectionLines: () => compactDirectionLines,
  composeYoutubeDescription: () => composeYoutubeDescription,
  conformImageBytes: () => conformImageBytes,
  conformImageForChannel: () => conformImageForChannel,
  conformPlan: () => conformPlan,
  conformTargetFor: () => conformTargetFor,
  connectionDirectoryRow: () => connectionDirectoryRow,
  connectionExpiry: () => connectionExpiry,
  connectionInvalidated: () => connectionInvalidated,
  connectionInvalidationEvents: () => connectionInvalidationEvents,
  countScriptWords: () => countScriptWords,
  crawlSiteImages: () => crawlSiteImages,
  createPreflightRegistry: () => createPreflightRegistry,
  createTimedCache: () => createTimedCache,
  creativeCheckMessage: () => creativeCheckMessage,
  creativePresetFor: () => creativePresetFor,
  currentSocialRenderVersion: () => currentSocialRenderVersion,
  currentUiCheck: () => currentUiCheck,
  daysLeft: () => daysLeft,
  dedupeGbpIdenticalText: () => dedupeGbpIdenticalText,
  dedupeHashtags: () => dedupeHashtags,
  defaultAppKeyForChannel: () => defaultAppKeyForChannel,
  defaultAppScopeForWorkspace: () => defaultAppScopeForWorkspace,
  defaultOutboundAuto: () => defaultOutboundAuto,
  defaultSocialAllowlist: () => defaultSocialAllowlist,
  describeMeasured: () => describeMeasured,
  deskDailyCounts: () => deskDailyCounts,
  deskEventLabel: () => deskEventLabel,
  deskLogSchemaSql: () => deskLogSchemaSql,
  deskStep: () => deskStep,
  differenceHash: () => differenceHash,
  directivesKey: () => directivesKey,
  draftNetworksForWorkspace: () => draftNetworksForWorkspace,
  draftYoutubeSeo: () => draftYoutubeSeo,
  dropBannedSentences: () => dropBannedSentences,
  dropHtmlPicture: () => dropHtmlPicture,
  dropMarkdownPicture: () => dropMarkdownPicture,
  dropOffBrandSentences: () => dropOffBrandSentences,
  dropSentences: () => dropSentences,
  dropSentencesWith: () => dropSentencesWith,
  duplicateHashtags: () => duplicateHashtags,
  effectiveVoiceCap: () => effectiveVoiceCap,
  emojiPolicyCheck: () => emojiPolicyCheck,
  emptyMixCounts: () => emptyMixCounts,
  ensureBufferConnectionsTable: () => ensureBufferConnectionsTable,
  errorText: () => errorText,
  estimateSpokenSeconds: () => estimateSpokenSeconds,
  estimateVoiceChars: () => estimateVoiceChars,
  evaluatePreflightChecks: () => evaluatePreflightChecks,
  exchangeGoogleCode: () => exchangeGoogleCode,
  exchangeLinkedInCode: () => exchangeLinkedInCode,
  exchangeMetaCode: () => exchangeMetaCode,
  exchangeTikTokCode: () => exchangeTikTokCode,
  executeBufferSync: () => executeBufferSync,
  expectProvider: () => expectProvider,
  expectedFeedPreflight: () => expectedFeedPreflight,
  expiringWindowMs: () => expiringWindowMs,
  expiryIsoFromSeconds: () => expiryIsoFromSeconds,
  expiryMsFromSeconds: () => expiryMsFromSeconds,
  extractPageImages: () => extractPageImages,
  facebookAdapter: () => facebookAdapter,
  failingSinceText: () => failingSinceText,
  feedReuseRule: () => feedReuseRule,
  feedSlotKey: () => feedSlotKey,
  fetchGoogleUserEmail: () => fetchGoogleUserEmail,
  fetchMediaBytes: () => fetchMediaBytes,
  ffmpegConformArgs: () => ffmpegConformArgs,
  ffmpegConformFilter: () => ffmpegConformFilter,
  fileBoardAlert: () => fileBoardAlert,
  fillMergeTagFallbacks: () => fillMergeTagFallbacks,
  filterDeskEvents: () => filterDeskEvents,
  findBannedPavilionMarketingTerms: () => findBannedPavilionMarketingTerms,
  findBannedWords: () => findBannedWords,
  findComingSoonClaims: () => findComingSoonClaims,
  findEmoji: () => findEmoji,
  findFirstPersonPlural: () => findFirstPersonPlural,
  findNotificationForMute: () => findNotificationForMute,
  findOffBrandTerms: () => findOffBrandTerms,
  findUnresolvedMergeTags: () => findUnresolvedMergeTags,
  findWritingTermHits: () => findWritingTermHits,
  findYoutubeInternalPageName: () => findYoutubeInternalPageName,
  finishRenderedPosts: () => finishRenderedPosts,
  fitYouTubeThumbnail: () => fitYouTubeThumbnail,
  flagUnverifiedPublish: () => flagUnverifiedPublish,
  fleetBrandKeyOf: () => fleetBrandKeyOf,
  fleetReportLines: () => fleetReportLines,
  fleetSetupNotifications: () => fleetSetupNotifications,
  forbiddenMixSourcesForSpec: () => forbiddenMixSourcesForSpec,
  formatDateEt: () => formatDateEt,
  formatEt: () => formatEt,
  formatMediaMisfit: () => formatMediaMisfit,
  formatSocialConnectionsSection: () => formatSocialConnectionsSection,
  framedStillCheck: () => framedStillCheck,
  freshIdeaPool: () => freshIdeaPool,
  galleryConfirmedCheck: () => galleryConfirmedCheck,
  galleryPickConfirmed: () => galleryPickConfirmed,
  gbp4x3Enabled: () => gbp4x3Enabled,
  gbpHashtagMessage: () => gbpHashtagMessage,
  gbpHashtagReason: () => gbpHashtagReason,
  gbpHashtagsLeft: () => gbpHashtagsLeft,
  gbpProfileVideosDue: () => gbpProfileVideosDue,
  gbpSendText: () => gbpSendText,
  geoHashtagPolicyForBrand: () => geoHashtagPolicyForBrand,
  googleBusinessAdapter: () => googleBusinessAdapter,
  googleBusinessLocalPostBody: () => googleBusinessLocalPostBody,
  googleConsentNeeded: () => googleConsentNeeded,
  googleOAuthErrorText: () => googleOAuthErrorText,
  googleOAuthUrl: () => googleOAuthUrl,
  googlePrompt: () => googlePrompt,
  googleTokenClassify: () => googleTokenClassify,
  grantedChars: () => grantedChars,
  grokBrandForWorkspace: () => grokBrandForWorkspace,
  grokByHand: () => grokByHand,
  grokDayKey: () => grokDayKey,
  grokIsoWeek: () => grokIsoWeek,
  groupPreflightRows: () => groupPreflightRows,
  guardPublishedTransition: () => guardPublishedTransition,
  handoffApprovedBufferPost: () => handoffApprovedBufferPost,
  hasYouTubeAnalyticsScope: () => hasYouTubeAnalyticsScope,
  hashtagDuplicates: () => hashtagDuplicates,
  hashtagDuplicatesCheck: () => hashtagDuplicatesCheck,
  hashtagsIn: () => hashtagsIn,
  healthFromExpiresAt: () => healthFromExpiresAt,
  htmlPictures: () => htmlPictures,
  ideaCapacityLines: () => ideaCapacityLines,
  ideaCapacityPreflightEvent: () => ideaCapacityPreflightEvent,
  ideaKey: () => ideaKey,
  ideaPoolCapacity: () => ideaPoolCapacity,
  imageCapacityLines: () => imageCapacityLines,
  imageCapacityPreflightEvent: () => imageCapacityPreflightEvent,
  imageCaptionCheck: () => imageCaptionCheck,
  imageExactSizeCheck: () => imageExactSizeCheck,
  imageFramedStillCheck: () => imageFramedStillCheck,
  imageGalleryConfirmedCheck: () => imageGalleryConfirmedCheck,
  imageMatchesCaptionCheck: () => imageMatchesCaptionCheck,
  imageMixCandidates: () => imageMixCandidates,
  imageMixRuleFor: () => imageMixRuleFor,
  imageMixSourceOf: () => imageMixSourceOf,
  imageOverlayFromMeta: () => imageOverlayFromMeta,
  imagePoolCapacity: () => imagePoolCapacity,
  imagePreflightChecks: () => imagePreflightChecks,
  imageProvenanceOf: () => imageProvenanceOf,
  imageRequiredForFeedCheck: () => imageRequiredForFeedCheck,
  imageRetryHooks: () => imageRetryHooks,
  imageSizeFromBytes: () => imageSizeFromBytes,
  imageSourceKey: () => imageSourceKey,
  imageSourceKeysOf: () => imageSourceKeysOf,
  imageSourceMixLines: () => imageSourceMixLines,
  imageSourceMixRows: () => imageSourceMixRows,
  imageSourceOrder: () => imageSourceOrder,
  imageSourceProblem: () => imageSourceProblem,
  imageSourcesUsedOnChannel: () => imageSourcesUsedOnChannel,
  instagramAdapter: () => instagramAdapter,
  instagramFramingCheck: () => instagramFramingCheck,
  introspectLinkedInToken: () => introspectLinkedInToken,
  isBannedPavilionMarketingSource: () => isBannedPavilionMarketingSource,
  isBufferChannelKind: () => isBufferChannelKind,
  isBufferOwner: () => isBufferOwner,
  isCfjcWorkspace: () => isCfjcWorkspace,
  isDemoSocialWorkspace: () => isDemoSocialWorkspace,
  isFalsePublished: () => isFalsePublished,
  isFcwWorkspace: () => isFcwWorkspace,
  isForcedHandPostChannel: () => isForcedHandPostChannel,
  isGbpApiAccessDenied: () => isGbpApiAccessDenied,
  isGbpChannel: () => isGbpChannel,
  isGoneLink: () => isGoneLink,
  isGonePostError: () => isGonePostError,
  isGoogleConsentRequired: () => isGoogleConsentRequired,
  isHiddenAnalyticsPost: () => isHiddenAnalyticsPost,
  isLocationHashtag: () => isLocationHashtag,
  isMediaContentType: () => isMediaContentType,
  isMetaAuthErrorCode: () => isMetaAuthErrorCode,
  isOverduePost: () => isOverduePost,
  isPavilionDemoTenantHost: () => isPavilionDemoTenantHost,
  isPinnedSocialRef: () => isPinnedSocialRef,
  isPublishAuthFailure: () => isPublishAuthFailure,
  isScreenshotStill: () => isScreenshotStill,
  isShortVideo: () => isShortVideo,
  isSocialLogFailure: () => isSocialLogFailure,
  isTestAlertWorkspace: () => isTestAlertWorkspace,
  isTextImagePost: () => isTextImagePost,
  isUnapprovedVideoUrl: () => isUnapprovedVideoUrl,
  isVideoPost: () => isVideoPost2,
  laneDayKey: () => laneDayKey,
  laneFormat: () => laneFormat,
  laneReuseDraft: () => laneReuseDraft,
  laneSlotsInWindow: () => laneSlotsInWindow,
  laneWeekKey: () => laneWeekKey,
  lastErrorLine: () => lastErrorLine,
  lastOkLine: () => lastOkLine,
  lateBy: () => lateBy,
  linkUtmCheck: () => linkUtmCheck,
  linkedinAdapter: () => linkedinAdapter,
  linkedinBrandPageOptions: () => linkedinBrandPageOptions,
  linkedinCommentaryWithLink: () => linkedinCommentaryWithLink,
  linkedinErrorClassifier: () => linkedinErrorClassifier,
  linkedinImageCheckOwner: () => linkedinImageCheckOwner,
  linkedinMember: () => linkedinMember,
  linkedinMissingPostingScopes: () => linkedinMissingPostingScopes,
  linkedinOAuthUrl: () => linkedinOAuthUrl,
  linkedinPostShape: () => linkedinPostShape,
  linkedinScopeDrift: () => linkedinScopeDrift,
  linkedinScopeLogText: () => linkedinScopeLogText,
  linkedinVideoScopeMissing: () => linkedinVideoScopeMissing,
  listGoogleBusinessLocations: () => listGoogleBusinessLocations,
  listLinkedInOrganizations: () => listLinkedInOrganizations,
  listMetaPages: () => listMetaPages,
  listYouTubeChannels: () => listYouTubeChannels,
  liveLinkOverdue: () => liveLinkOverdue,
  loadBufferConnectionPublic: () => loadBufferConnectionPublic,
  loadBufferConnectionPublicWithEnv: () => loadBufferConnectionPublicWithEnv,
  loadBufferSecretEnc: () => loadBufferSecretEnc,
  loadBufferSurfaceStates: () => loadBufferSurfaceStates,
  logSocialEvent: () => logSocialEvent,
  loggedSchedulerStore: () => loggedSchedulerStore,
  logoBox: () => logoBox,
  lookupBufferPost: () => lookupBufferPost,
  lookupFacebookPost: () => lookupFacebookPost,
  lookupInstagramMedia: () => lookupInstagramMedia,
  lookupYouTubeVideo: () => lookupYouTubeVideo,
  mapUnsplashResults: () => mapUnsplashResults,
  markBufferLastOk: () => markBufferLastOk,
  markdownPictures: () => markdownPictures,
  marketingBanCheck: () => marketingBanCheck,
  matchDiscoveredChannels: () => matchDiscoveredChannels,
  measuredVsLimit: () => measuredVsLimit,
  mediaProblems: () => mediaProblems,
  memoryRefreshLease: () => memoryRefreshLease,
  memoryRenderQueueStore: () => memoryRenderQueueStore,
  memorySocialAlertStore: () => memorySocialAlertStore,
  memoryWritingJobsDb: () => memoryWritingJobsDb,
  mergeRefreshedCreds: () => mergeRefreshedCreds,
  metaErrorCodeOf: () => metaErrorCodeOf,
  metaOAuthUrl: () => metaOAuthUrl,
  metaPagesFromToken: () => metaPagesFromToken,
  minDurationCheck: () => minDurationCheck,
  mixCountsLine: () => mixCountsLine,
  mixSourceOfPool: () => mixSourceOfPool,
  monthIdeasToAvoid: () => monthIdeasToAvoid,
  monthPlanRows: () => monthPlanRows,
  monthRepeatOnPlatform: () => monthRepeatOnPlatform,
  monthWordAllowance: () => monthWordAllowance,
  monthWordBudget: () => monthWordBudget,
  newPreflightJob: () => newPreflightJob,
  newRenderJob: () => newRenderJob,
  nextDirectives: () => nextDirectives,
  nextFreeDay: () => nextFreeDay,
  nextOpenDailySlots: () => nextOpenDailySlots,
  noEmojiChannelsOf: () => noEmojiChannelsOf,
  normalizeAlertFingerprint: () => normalizeAlertFingerprint,
  normalizeAlertSlug: () => normalizeAlertSlug,
  normalizeBufferWorkspace: () => normalizeBufferWorkspace,
  normalizeCaption: () => normalizeCaption,
  normalizeSocialError: () => normalizeSocialError,
  observePublishedPost: () => observePublishedPost,
  onePerDayCheck: () => onePerDayCheck,
  openDeskDiscrepancies: () => openDeskDiscrepancies,
  otherYouTubeClientDeploys: () => otherYouTubeClientDeploys,
  outboundAutoMayEnable: () => outboundAutoMayEnable,
  overridePreflight: () => overridePreflight,
  paceOverLimitText: () => paceOverLimitText,
  parkAwaitingApprovalStore: () => parkAwaitingApprovalStore,
  parseBufferConnectionPublic: () => parseBufferConnectionPublic,
  parseConnectionDirectoryRows: () => parseConnectionDirectoryRows,
  parseGoogleOAuthError: () => parseGoogleOAuthError,
  parseReconnectReminderKey: () => parseReconnectReminderKey,
  parseSocialConnections: () => parseSocialConnections,
  parseYoutubeDescription: () => parseYoutubeDescription,
  pauseYoutubeStaff: () => pauseYoutubeStaff,
  pausedOverdueLines: () => pausedOverdueLines,
  peekBufferEnvKey: () => peekBufferEnvKey,
  pgRenderQueueStore: () => pgRenderQueueStore,
  pickTopicAvoiding: () => pickTopicAvoiding,
  pickedUnsplashPhoto: () => pickedUnsplashPhoto,
  pictureSubject: () => pictureSubject,
  planAssetOriginCounts: () => planAssetOriginCounts,
  planBufferConnectionSave: () => planBufferConnectionSave,
  planBufferReconcile: () => planBufferReconcile,
  planBufferSwitchDryRun: () => planBufferSwitchDryRun,
  planBufferSync: () => planBufferSync,
  planFalsePublishedRollback: () => planFalsePublishedRollback,
  planFeedPacks: () => planFeedPacks,
  planGoogleRevoke: () => planGoogleRevoke,
  planGrokPublish: () => planGrokPublish,
  planIdeasForSlots: () => planIdeasForSlots,
  planImagesForSlots: () => planImagesForSlots,
  planLiveLinkBackfill: () => planLiveLinkBackfill,
  planPastDueCatchUp: () => planPastDueCatchUp,
  planRecycle: () => planRecycle,
  planSeoApply: () => planSeoApply,
  planShortLaneReuse: () => planShortLaneReuse,
  platformPostProof: () => platformPostProof,
  platformPostUrl: () => platformPostUrl,
  pollBufferPost: () => pollBufferPost,
  pollBufferPostWithLink: () => pollBufferPostWithLink,
  poolAspectFit: () => poolAspectFit,
  poolImageFromGallery: () => poolImageFromGallery,
  poolImageFromSite: () => poolImageFromSite,
  poolImageMeta: () => poolImageMeta,
  poolImagesFromUnsplash: () => poolImagesFromUnsplash,
  poolRelevance: () => poolRelevance,
  poolWords: () => poolWords,
  postEngagement: () => postEngagement,
  postImageMixSource: () => postImageMixSource,
  postOverlayText: () => postOverlayText,
  postScriptWords: () => postScriptWords,
  prePublishCheck: () => prePublishCheck,
  preTtsScriptGate: () => preTtsScriptGate,
  preflightCardSink: () => preflightCardSink,
  preflightCatalog: () => preflightCatalog,
  preflightChecklistSummary: () => preflightChecklistSummary,
  preflightFixGaps: () => preflightFixGaps,
  preflightGate: () => preflightGate,
  preflightGroupOf: () => preflightGroupOf,
  preflightHash: () => preflightHash,
  preflightHoldReason: () => preflightHoldReason,
  preflightJobWaiting: () => preflightJobWaiting,
  preflightNow: () => preflightNow,
  preflightRetryHistory: () => preflightRetryHistory,
  preflightSocialPost: () => preflightSocialPost,
  preflightSummary: () => preflightSummary,
  preservedBufferCutover: () => preservedBufferCutover,
  probeGoogleToken: () => probeGoogleToken,
  probeHealth: () => probeHealth,
  probeImage: () => probeImage,
  probeImageSize: () => probeImageSize,
  probeImages: () => probeImages,
  probeLinkedInImageUpload: () => probeLinkedInImageUpload,
  probeLinkedInToken: () => probeLinkedInToken,
  probeLinkedInTokenWithIntrospection: () => probeLinkedInTokenWithIntrospection,
  probeMetaToken: () => probeMetaToken,
  probeOutcomeForStatus: () => probeOutcomeForStatus,
  probeRemoteMedia: () => probeRemoteMedia,
  probeSocialToken: () => probeSocialToken,
  probeTikTokToken: () => probeTikTokToken,
  probeWritingImages: () => probeWritingImages,
  probeWritingLinks: () => probeWritingLinks,
  productFactsCheck: () => productFactsCheck,
  publicFetchCheck: () => publicFetchCheck,
  publicPathCheck: () => publicPathCheck,
  publicViewHasSecret: () => publicViewHasSecret,
  publishCreativeProblems: () => publishCreativeProblems,
  publishFailureInfo: () => publishFailureInfo,
  publishNoDuplicateCheck: () => publishNoDuplicateCheck,
  publishPlatformIdCheck: () => publishPlatformIdCheck,
  publishSocialPost: () => publishSocialPost,
  pullBufferLogin: () => pullBufferLogin,
  queuePreflightJob: () => queuePreflightJob,
  queueWritingJob: () => queueWritingJob,
  raiseSocialAlert: () => raiseSocialAlert,
  rankImagePool: () => rankImagePool,
  rankStillsForChannel: () => rankStillsForChannel,
  readBufferEnvKey: () => readBufferEnvKey,
  readImageCredit: () => readImageCredit,
  readPerVideoStats: () => readPerVideoStats,
  readPngText: () => readPngText,
  readPreflightJob: () => readPreflightJob,
  readPreflightRecord: () => readPreflightRecord,
  readPublishLog: () => readPublishLog,
  readSocialPrePublishHold: () => readSocialPrePublishHold,
  readStillFit: () => readStillFit,
  readWritingJob: () => readWritingJob,
  readYoutubeStaffState: () => readYoutubeStaffState,
  readableWritingText: () => readableWritingText,
  reconnectByFromRecords: () => reconnectByFromRecords,
  reconnectByLine: () => reconnectByLine,
  reconnectDeadline: () => reconnectDeadline,
  reconnectDueNotification: () => reconnectDueNotification,
  reconnectReminderDeskEvent: () => reconnectReminderDeskEvent,
  reconnectReminderDue: () => reconnectReminderDue,
  reconnectReminderKey: () => reconnectReminderKey,
  reconnectReminderNotifications: () => reconnectReminderNotifications,
  reconnectReminderText: () => reconnectReminderText,
  recordOverageRequest: () => recordOverageRequest,
  recycleEligibility: () => recycleEligibility,
  recycledPoolImages: () => recycledPoolImages,
  redactBufferSecret: () => redactBufferSecret,
  redactDeskMeta: () => redactDeskMeta,
  redactDeskSecrets: () => redactDeskSecrets,
  redactProviderBody: () => redactProviderBody,
  redactSecrets: () => redactSecrets,
  refreshAccountLocked: () => refreshAccountLocked,
  refreshFailureProbe: () => refreshFailureProbe,
  refreshGoogleAccessToken: () => refreshGoogleAccessToken,
  refreshLinkedInAccessToken: () => refreshLinkedInAccessToken,
  refreshLocksInFlight: () => refreshLocksInFlight,
  refreshMarginMs: () => refreshMarginMs,
  refreshTikTokAccessToken: () => refreshTikTokAccessToken,
  regenerateYoutubeField: () => regenerateYoutubeField,
  remediateYouTubeThumbnail: () => remediateYouTubeThumbnail,
  reminderNetwork: () => reminderNetwork,
  removeSocialPost: () => removeSocialPost,
  renderBackoffMs: () => renderBackoffMs,
  renderGroupKey: () => renderGroupKey,
  renderJobAwaitingApproval: () => renderJobAwaitingApproval,
  renderJobClaimable: () => renderJobClaimable,
  renderMonthFill: () => renderMonthFill,
  renderMonthFillPreflightPlan: () => renderMonthFillPreflightPlan,
  renderMonthWordBudget: () => renderMonthWordBudget,
  renderPreflightMarkdown: () => renderPreflightMarkdown,
  renderQueueLine: () => renderQueueLine,
  renderQueueProgress: () => renderQueueProgress,
  renderQueueTableReady: () => renderQueueTableReady,
  renderVersionCheck: () => renderVersionCheck,
  renderedByDesk: () => renderedByDesk,
  replaceWritingDashes: () => replaceWritingDashes,
  replaceYoutubeDescriptionHook: () => replaceYoutubeDescriptionHook,
  reportSocialStaffAlert: () => reportSocialStaffAlert,
  republishDuplicateGuard: () => republishDuplicateGuard,
  republishEligibility: () => republishEligibility,
  republishNoDuplicateRefusal: () => republishNoDuplicateRefusal,
  requestJson: () => requestJson,
  resetVerifyOnDeskOpen: () => resetVerifyOnDeskOpen,
  resolveAppCredentials: () => resolveAppCredentials,
  resolveBufferApiKey: () => resolveBufferApiKey,
  resolveChannelSpec: () => resolveChannelSpec,
  resolveSocialAlert: () => resolveSocialAlert,
  resolveSocialContext: () => resolveSocialContext,
  retiredUiMatch: () => retiredUiMatch,
  reuseGoogleRefreshToken: () => reuseGoogleRefreshToken,
  revertYoutubeStaff: () => revertYoutubeStaff,
  reviewGrokApproval: () => reviewGrokApproval,
  reviewItemLines: () => reviewItemLines,
  reviewOutboundStep: () => reviewOutboundStep,
  revoiceRefusal: () => revoiceRefusal,
  revokeGoogleGrantScoped: () => revokeGoogleGrantScoped,
  revokeGoogleToken: () => revokeGoogleToken,
  runBufferReconcile: () => runBufferReconcile,
  runDueSocialPosts: () => runDueSocialPosts,
  runGbpProfileVideos: () => runGbpProfileVideos,
  runMonthFill: () => runMonthFill,
  runPreflight: () => runPreflight,
  runPreflightJob: () => runPreflightJob,
  runPreflightWithRetries: () => runPreflightWithRetries,
  runPublishVerifier: () => runPublishVerifier,
  runSocialAllowlistCheck: () => runSocialAllowlistCheck,
  runTokenHealthCron: () => runTokenHealthCron,
  runWithConcurrency: () => runWithConcurrency,
  runWritingJobs: () => runWritingJobs,
  safeBox: () => safeBox,
  safeConnectionIdentity: () => safeConnectionIdentity,
  safePreflightText: () => safePreflightText,
  safeReturnPath: () => safeReturnPath,
  safeSocialAlertText: () => safeSocialAlertText,
  saveBufferConnectionVault: () => saveBufferConnectionVault,
  sceneReadableCheck: () => sceneReadableCheck,
  selectBufferSends: () => selectBufferSends,
  setBoardAlertSink: () => setBoardAlertSink,
  setBufferCutoverFlags: () => setBufferCutoverFlags,
  setHtmlPictureAlt: () => setHtmlPictureAlt,
  setMarkdownPictureAlt: () => setMarkdownPictureAlt,
  setPreflightCardSink: () => setPreflightCardSink,
  shakeCheck: () => shakeCheck,
  shapeCopyToSpec: () => shapeCopyToSpec,
  sharedVideoCheck: () => sharedVideoCheck,
  shortPaceVerdict: () => shortPaceVerdict,
  shortScriptFits: () => shortScriptFits,
  shortScriptGate: () => shortScriptGate,
  signState: () => signState,
  sitemapLocs: () => sitemapLocs,
  socialAccountChannels: () => socialAccountChannels,
  socialAccountHealthMigrationSql: () => socialAccountHealthMigrationSql,
  socialAccountNetwork: () => socialAccountNetwork,
  socialAccountRef: () => socialAccountRef,
  socialAccountUsability: () => socialAccountUsability,
  socialAccountUsable: () => socialAccountUsable,
  socialAlertKey: () => socialAlertKey,
  socialAssetKey: () => socialAssetKey,
  socialChannelOf: () => socialChannelOf,
  socialCodeFixBodyProblem: () => socialCodeFixBodyProblem,
  socialConnectionFailing: () => socialConnectionFailing,
  socialConnectionNotifications: () => socialConnectionNotifications,
  socialConnectionsBannerText: () => socialConnectionsBannerText,
  socialConnectionsDigest: () => socialConnectionsDigest,
  socialContentHash: () => socialContentHash,
  socialDeclaredMediaKind: () => socialDeclaredMediaKind,
  socialDirectiveSupport: () => socialDirectiveSupport,
  socialErrorSuperseded: () => socialErrorSuperseded,
  socialFixFieldFor: () => socialFixFieldFor,
  socialHoldReason: () => socialHoldReason,
  socialIdeaKey: () => socialIdeaKey,
  socialIdeaText: () => socialIdeaText,
  socialLogLine: () => socialLogLine,
  socialNetworkLabel: () => socialNetworkLabel,
  socialPostIsShort: () => socialPostIsShort,
  socialPrePublishHold: () => socialPrePublishHold,
  socialPreflightCheckSet: () => socialPreflightCheckSet,
  socialPreflightFingerprint: () => socialPreflightFingerprint,
  socialPreflightGate: () => socialPreflightGate,
  socialPreflightKind: () => socialPreflightKind,
  socialPreflightRecordOf: () => socialPreflightRecordOf,
  socialPreflightRegistry: () => socialPreflightRegistry,
  socialRenderVersionOf: () => socialRenderVersionOf,
  socialRetryDelayMinutes: () => socialRetryDelayMinutes,
  socialRowPublishVerdict: () => socialRowPublishVerdict,
  socialVideoQuietHours: () => socialVideoQuietHours,
  socialVideoRenderOutdated: () => socialVideoRenderOutdated,
  specAllowsAiImages: () => specAllowsAiImages,
  specGaps: () => specGaps,
  specProblemsAsAvoid: () => specProblemsAsAvoid,
  sqlSocialAlertStore: () => sqlSocialAlertStore,
  stableAlertFingerprint: () => stableAlertFingerprint,
  staffMediaSpecs: () => staffMediaSpecs,
  staffNetworks: () => staffNetworks,
  stampToSeconds: () => stampToSeconds,
  stampedVideoTiming: () => stampedVideoTiming,
  stepPreflightJob: () => stepPreflightJob,
  stillFramingProblem: () => stillFramingProblem,
  storeBufferMapFromEnv: () => storeBufferMapFromEnv,
  storedLiveLink: () => storedLiveLink,
  strictSizeProblem: () => strictSizeProblem,
  stripEmoji: () => stripEmoji,
  stripGbpHashtags: () => stripGbpHashtags,
  stripHashtags: () => stripHashtags,
  summarizeMonthFill: () => summarizeMonthFill,
  sweepPreflightJobs: () => sweepPreflightJobs,
  sweepWritingJobs: () => sweepWritingJobs,
  syncBufferAfterChange: () => syncBufferAfterChange,
  syncReconnectReminder: () => syncReconnectReminder,
  targetMatchesPostCheck: () => targetMatchesPostCheck,
  thumbnailContentType: () => thumbnailContentType,
  thumbnailSizeCheck: () => thumbnailSizeCheck,
  tiktokAdapter: () => tiktokAdapter,
  tiktokChunkPlan: () => tiktokChunkPlan,
  tiktokCreatorInfo: () => tiktokCreatorInfo,
  tiktokOAuthUrl: () => tiktokOAuthUrl,
  toCatchUpQueuePost: () => toCatchUpQueuePost,
  toFirstPersonSingular: () => toFirstPersonSingular,
  tokenBlobFromGrant: () => tokenBlobFromGrant,
  tokenHealthAlterSql: () => tokenHealthAlterSql,
  tokenHealthBadge: () => tokenHealthBadge,
  truncateAtWord: () => truncateAtWord,
  unsplashCropUrl: () => unsplashCropUrl,
  unsplashErrorMessage: () => unsplashErrorMessage,
  unsplashImageSpec: () => unsplashImageSpec,
  unsplashOrientation: () => unsplashOrientation,
  unsplashPhotoUrl: () => unsplashPhotoUrl,
  unsplashPick: () => unsplashPick,
  unsplashPoolSearch: () => unsplashPoolSearch,
  unsplashQueryForPost: () => unsplashQueryForPost,
  unsplashSearch: () => unsplashSearch,
  unsplashSearchUrl: () => unsplashSearchUrl,
  unsplashUtm: () => unsplashUtm,
  unwrapImageUrl: () => unwrapImageUrl,
  uploadGoogleBusinessLocationVideo: () => uploadGoogleBusinessLocationVideo,
  uploadLinkedInVideo: () => uploadLinkedInVideo,
  usableSocialChannels: () => usableSocialChannels,
  validateCreative: () => validateCreative,
  validateSocialPost: () => validateSocialPost,
  verifyMetaPageAlias: () => verifyMetaPageAlias,
  verifyOnDeskOpen: () => verifyOnDeskOpen,
  verifyState: () => verifyState,
  verifyTarget: () => verifyTarget,
  videoShakeFor: () => videoShakeFor,
  videoShakeMessage: () => videoShakeMessage,
  visibleBufferChannels: () => visibleBufferChannels,
  voiceAwaitingMessage: () => voiceAwaitingMessage,
  voiceCapDecision: () => voiceCapDecision,
  voiceCapLine: () => voiceCapLine,
  voiceCeilingMessage: () => voiceCeilingMessage,
  voiceDontTerms: () => voiceDontTerms,
  voiceForecast: () => voiceForecast,
  voicePaceCheck: () => voicePaceCheck,
  voiceUsd: () => voiceUsd,
  voiceoverScriptOf: () => voiceoverScriptOf,
  waitingWritingJobs: () => waitingWritingJobs,
  whyFailedText: () => whyFailedText,
  withCaptionTitleLine: () => withCaptionTitleLine,
  withImageProvenance: () => withImageProvenance,
  withPhotoCredit: () => withPhotoCredit,
  withPlatformPostUrl: () => withPlatformPostUrl,
  withPngText: () => withPngText,
  withPreflightRecord: () => withPreflightRecord,
  withPublishLog: () => withPublishLog,
  withSocialUtm: () => withSocialUtm,
  withoutBufferOwnedConnections: () => withoutBufferOwnedConnections,
  withoutBufferOwnedRows: () => withoutBufferOwnedRows,
  wordUsed: () => wordUsed,
  workRenderQueue: () => workRenderQueue,
  workspaceSocialChannels: () => workspaceSocialChannels,
  writingBanFromPatterns: () => writingBanFromPatterns,
  writingDirectiveSupported: () => writingDirectiveSupported,
  writingFixGaps: () => writingFixGaps,
  writingImageChecks: () => writingImageChecks,
  writingImageSubjects: () => writingImageSubjects,
  writingJobsReady: () => writingJobsReady,
  writingLinkWarnings: () => writingLinkWarnings,
  writingLinks: () => writingLinks,
  writingOrigin: () => writingOrigin,
  writingPictures: () => writingPictures,
  writingPreflightChecks: () => writingPreflightChecks,
  writingPreflightFingerprint: () => writingPreflightFingerprint,
  writingPreflightRegistry: () => writingPreflightRegistry,
  writingRewriteLines: () => writingRewriteLines,
  youtubeAdapter: () => youtubeAdapter,
  youtubeAnalyticsScopeRequested: () => youtubeAnalyticsScopeRequested,
  youtubeCaptionTitleProblem: () => youtubeCaptionTitleProblem,
  youtubeCategoryId: () => youtubeCategoryId,
  youtubeChapterLines: () => youtubeChapterLines,
  youtubeConnectScopes: () => youtubeConnectScopes,
  youtubeContextFromMeta: () => youtubeContextFromMeta,
  youtubePauseNotice: () => youtubePauseNotice,
  youtubeSeoFromAiMeta: () => youtubeSeoFromAiMeta,
  youtubeStaffProblems: () => youtubeStaffProblems,
  youtubeTags: () => youtubeTags,
  youtubeThumbnailForUpload: () => youtubeThumbnailForUpload,
  youtubeTitle: () => youtubeTitle,
  youtubeTitleBlocked: () => youtubeTitleBlocked,
  youtubeTitleCheck: () => youtubeTitleCheck,
  youtubeTitleCount: () => youtubeTitleCount,
  youtubeTitleFromCaption: () => youtubeTitleFromCaption,
  youtubeVoiceoverFromMeta: () => youtubeVoiceoverFromMeta
});
module.exports = __toCommonJS(src_exports);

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
    const lower2 = slug.toLowerCase();
    fp = fp.split(lower2).join(normalizeAlertSlug(slug));
  }
  return fp;
}
var BOARD_ALERT_SOURCE_LABEL = "source:cron";
var boardAlertSink = null;
function setBoardAlertSink(sink) {
  boardAlertSink = sink;
}
function staffLinkOf(description) {
  var _a2;
  return ((_a2 = String(description || "").match(/Staff:\s*(https?:\/\/\S+)/)) == null ? void 0 : _a2[1]) || "";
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
  var _a2;
  const key = ((_a2 = process.env.HSKRG_AGENT_API_KEY) == null ? void 0 : _a2.trim()) || "";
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
  const base = (process.env.HSKRG_WORK_URL || "https://hskrg-work.vercel.app").replace(/\/$/, "");
  const headers = {
    Authorization: `Bearer ${key}`,
    "x-org-id": input.org,
    "Content-Type": "application/json"
  };
  const fingerprint = stableAlertFingerprint(input.fingerprint, input.workspaceId);
  const mark = `<!-- board-activity:${fingerprint} -->`;
  try {
    const q = encodeURIComponent(`board-activity:${fingerprint}`);
    const res = await fetchImpl(`${base}/api/issues?includeDone=false&q=${q}`, { headers });
    if (!res.ok) {
      console.error(input.logTag, "board lookup failed", res.status);
      return "skipped";
    }
    const json = await res.json().catch(() => null);
    const issues = json == null ? void 0 : json.issues;
    if (!Array.isArray(issues)) {
      console.error(input.logTag, "board lookup unreadable");
      return "skipped";
    }
    const hit = issues.find((i) => i.status !== "done" && (i.description || "").includes(mark));
    if (hit) {
      const c = await fetchImpl(`${base}/api/issues/${hit.id}/comments`, {
        method: "POST",
        headers,
        body: JSON.stringify({ body: `### Repeat (${(/* @__PURE__ */ new Date()).toISOString().slice(0, 16)}Z)

${input.description}` })
      });
      if (!c.ok) console.error(input.logTag, "board comment failed", c.status);
      return "commented";
    }
    const created = await fetchImpl(`${base}/api/issues`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        title: input.title.slice(0, 180),
        description: `${input.description}

${mark}`,
        status: "open",
        labels: Array.from(/* @__PURE__ */ new Set([...input.labels, BOARD_ALERT_SOURCE_LABEL]))
      })
    });
    if (!created.ok) console.error(input.logTag, "board create failed", created.status);
    return "created";
  } catch (err) {
    console.error(input.logTag, "board post failed", err instanceof Error ? err.message : "failed");
    return "skipped";
  }
}

// src/alerts.ts
function safeSocialAlertText(text2) {
  return text2.replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key)=([^&\s]+)/gi, "$1=[redacted]").slice(0, 1500);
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

// src/ai/capabilities.ts
var norm = (s) => s.trim().toLowerCase().replace(/\s+/g, " ");
var SCREEN_WORDS = /* @__PURE__ */ new Set([
  "home",
  "page",
  "pages",
  "route",
  "routes",
  "staff",
  "inbox",
  "desk",
  "dashboard",
  "settings"
]);
var SCREEN_FILLER = /* @__PURE__ */ new Set([
  "a",
  "the",
  "client",
  "school",
  "customer",
  "parent",
  "portal",
  "video",
  "site",
  "app",
  "member",
  "messages",
  "message",
  "managed",
  "social",
  "seo",
  "events",
  "event"
]);
function isPageOrRouteLabel(title, surface2) {
  const raw = title.replace(/\s+/g, " ").trim();
  const t = norm(raw);
  if (!t || raw.length > 60) return false;
  const words3 = t.split(" ").filter(Boolean);
  if (words3.length > 6) return false;
  const s = norm(surface2 || "");
  if (s && (t === s || s.endsWith(` ${t}`) || s.startsWith(`${t} `))) return true;
  const screen = words3.filter((w) => SCREEN_WORDS.has(w));
  const content = words3.filter((w) => !SCREEN_WORDS.has(w) && !SCREEN_FILLER.has(w));
  return screen.length > 0 && content.length === 0;
}
var BUSINESSROCKET = [
  {
    id: "br-marketing-site",
    brand: "businessrocket",
    title: "Customer marketing website",
    problem: "Trade businesses lose leads on a static brochure site that cannot take jobs or show live status.",
    solution: "Business Rocket builds a branded marketing site on their domain with clear offers and conversion paths.",
    offerPath: "/contact",
    visualHint: "Trade contractor at a desk with paper plans and a closed laptop, hard hat and coffee nearby, no screen facing the camera, natural office light",
    surface: "Marketing site"
    // PLAT-631 item 5: no proof image here. The old one was a Cash for Junk Cars (client) screenshot.
  },
  {
    id: "br-client-portal",
    brand: "businessrocket",
    title: "Client member portal",
    problem: "Customers chase job updates by phone and email because they have no place to see status and billing.",
    solution: "A client portal on their host for plans, billing, reports, and support in one login.",
    offerPath: "/contact",
    visualHint: "Over-the-shoulder of a contractor at a desk, monitor angled away so only the dark bezel edge shows, paperwork in focus, natural office light",
    surface: "Member / client portal"
  },
  {
    id: "br-client-staff-home",
    brand: "businessrocket",
    title: "Client Staff home",
    problem: "Boards and ops teams do not know which workspace to open first across mail, families, and the site.",
    solution: "One Staff desk for inbox, membership, programs, payments, the website, and help docs.",
    offerPath: "/contact",
    visualHint: "Staff desk with coffee and a notebook, large monitor facing away from the camera, keyboard in soft focus, no screen glow toward the lens",
    surface: "Client Staff"
  },
  {
    id: "br-staff-messages",
    brand: "businessrocket",
    title: "Portal messages desk",
    problem: "Parent or customer questions sit in personal inboxes the team never sees together.",
    solution: "Messages in Client Staff send notes to one person or a cohort and land in the portal inbox.",
    offerPath: "/contact",
    visualHint: "Office worker typing on a keyboard, phone face-down beside a closed laptop, warm office light, no screen facing the camera",
    surface: "Client Staff Messages"
  },
  {
    id: "br-staff-memberships",
    brand: "businessrocket",
    title: "Membership roster",
    problem: "Teams chase who paid or joined across spreadsheets and lose follow-up.",
    solution: "Membership roster inside Client Staff with lookup, tiers, and outreach from one desk.",
    offerPath: "/contact",
    visualHint: "Hands sorting printed roster sheets on a desk next to a closed laptop, pen and coffee mug, no screen facing the camera",
    surface: "Client Staff Memberships"
  },
  {
    id: "br-staff-pages",
    brand: "businessrocket",
    title: "Visitor page builder",
    problem: "Volunteer boards cannot update visitor pages without waiting on a developer.",
    solution: "Compose visitor pages in Staff with drag sections for hero, text, and calls to action.",
    offerPath: "/contact",
    visualHint: "Hands on a keyboard and notebook at a desk, monitor turned away from the camera, soft natural light",
    surface: "Client Staff Pages"
  },
  {
    id: "br-staff-programs",
    brand: "businessrocket",
    title: "Programs and attendance",
    problem: "Class rosters and attendance live in separate spreadsheets that drift from the public catalog.",
    solution: "Programs workspace for catalog, roster, attendance, and class nights in Client Staff.",
    offerPath: "/contact",
    visualHint: "Shop or classroom desk with a printed calendar, closed laptop, and tool or hard hat, no screen facing the camera",
    surface: "Client Staff Programs"
  },
  {
    id: "br-staff-events",
    brand: "businessrocket",
    title: "Events desk",
    problem: "Event pages go stale while registration lives somewhere else.",
    solution: "Create, edit, and cancel events in Client Staff so the public site and check-in stay aligned.",
    offerPath: "/contact",
    visualHint: "Event planning desk with printed invites and a tablet lying face-down, person reviewing paper, warm indoor light",
    surface: "Client Staff Events"
  },
  {
    id: "br-managed-seo",
    brand: "businessrocket",
    title: "Managed SEO desk",
    problem: "Search problems stay buried until rankings slip for weeks.",
    solution: "Business Rocket runs SEO from Staff with Search Console health and Approve site-fix tickets.",
    offerPath: "/contact",
    visualHint: "Marketing desk with a printed chart printout and open notebook, closed laptop to the side, no screen facing the camera",
    surface: "Brand Staff SEO",
    proofImageUrl: "https://www.onpavilion.com/gallery/demo/br/demo-br-staff-seo.png"
  },
  {
    id: "br-managed-social",
    brand: "businessrocket",
    title: "Managed social queue",
    problem: "Posts go live without review or sit as empty cadence slots.",
    solution: "Staff Social Fill drafts from the brand kit, then Approve before anything publishes.",
    offerPath: "/contact",
    visualHint: "Phone face-down and closed laptop on a clean desk with a notebook, brand-colored sticky notes without text, soft daylight",
    surface: "Brand Staff Social",
    proofImageUrl: "https://www.onpavilion.com/gallery/demo/br/demo-br-staff-social.png"
  }
];
var PAVILION = [
  {
    id: "pv-member-hub",
    brand: "pavilion",
    title: "Family member hub",
    problem: "Parents bounce between calendar apps, payment links, and Facebook for school life.",
    solution: "One member hub for account, students, calendar, store, surveys, and help.",
    offerPath: "/contact",
    visualHint: "Parent at a kitchen table reviewing school papers, tablet face-down beside a coffee mug, warm home light",
    surface: "Member portal",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/member-hub.png"
  },
  {
    id: "pv-client-staff",
    brand: "pavilion",
    title: "School Client Staff",
    problem: "Board volunteers do not know which Staff workspace to open first.",
    solution: "One Staff desk for inbox, membership, programs, payments, the website, and help docs.",
    offerPath: "/contact",
    visualHint: "School office desk with folders and a closed laptop, monitor angled away from the camera, soft daylight",
    surface: "Client Staff",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-home.png"
  },
  {
    id: "pv-memberships",
    brand: "pavilion",
    title: "PTO membership roster",
    problem: "PTO boards chase rosters across spreadsheets and lose who paid or joined.",
    solution: "Membership roster with email and WhatsApp groups inside Client Staff.",
    offerPath: "/contact",
    visualHint: "Volunteer sorting membership cards and a printed list on a desk, laptop closed, no screen facing the camera",
    surface: "Client Staff Memberships",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-memberships.png"
  },
  {
    id: "pv-programs",
    brand: "pavilion",
    title: "Enrichment programs",
    problem: "Enrichment rosters and attendance live in separate spreadsheets.",
    solution: "Programs workspace for roster, attendance, and class nights in Staff.",
    offerPath: "/contact",
    visualHint: "After-school table with craft supplies and a closed laptop, printed schedule nearby, no screen facing the camera",
    surface: "Client Staff Programs",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-programs.png"
  },
  {
    id: "pv-pages",
    brand: "pavilion",
    title: "School site pages",
    problem: "Volunteer boards cannot update visitor pages without a developer.",
    solution: "Compose visitor pages in Staff with modules gated per org.",
    offerPath: "/contact",
    visualHint: "Hands writing on a notepad at a school office desk, closed laptop beside them, no screen facing the camera",
    surface: "Client Staff Pages",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-pages.png"
  },
  {
    id: "pv-messages",
    brand: "pavilion",
    title: "Parent portal inbox",
    problem: "Parent questions sit in personal inboxes the board never sees.",
    solution: "Portal inbox so staff reply from the school Staff surface.",
    offerPath: "/contact",
    visualHint: "Staff desk with an open notebook and closed laptop, headset nearby, monitor facing away from the camera",
    surface: "Client Staff Messages",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-messages.png"
  }
];
var AURAFLUX = [
  {
    id: "af-home",
    brand: "auraflux",
    title: "Customer video home",
    problem: "Video operators open five tabs to see what to produce next.",
    solution: "Hub for Peaks, Library, Jobs, Review, Channels, Billing, and Settings.",
    offerPath: "/pricing",
    visualHint: "Dark creative desk with headphones and a closed laptop, soft practical light, no screen facing the camera",
    surface: "app.auraflux.co home",
    proofImageUrl: "https://auraflux.co/gallery/features/portal-01-home.png"
  },
  {
    id: "af-peaks",
    brand: "auraflux",
    title: "Peaks discovery",
    problem: "Teams guess what clips to cut without a trend or VOD discovery layer.",
    solution: "Peaks discovery so jobs start from what audiences are already watching.",
    offerPath: "/pricing",
    visualHint: "Creator desk with dual monitors angled away so screens are not visible, headphones and notebook in focus",
    surface: "Peaks",
    proofImageUrl: "https://auraflux.co/gallery/features/portal-02-peaks.png"
  },
  {
    id: "af-jobs",
    brand: "auraflux",
    title: "Create video job",
    problem: "Video briefs are Slack threads with no spec, so portals run the wrong steps.",
    solution: "New job wizard that bakes plan tier and declared portals into the job spec.",
    offerPath: "/pricing",
    visualHint: "Over-the-shoulder of an operator at a desk, laptop lid partially closed so the screen is hidden, notes beside the keyboard",
    surface: "My Jobs"
  },
  {
    id: "af-review",
    brand: "auraflux",
    title: "Review queue",
    problem: "Finished renders publish without a human gate on brand quality.",
    solution: "Review queue to approve staging outputs before publish.",
    offerPath: "/pricing",
    visualHint: "Review desk with headphones and a large display angled away from the camera, soft practical light",
    surface: "Review"
  },
  {
    id: "af-channels",
    brand: "auraflux",
    title: "Source channels",
    problem: "Clip sourcing has no connected Twitch, Kick, or YouTube source.",
    solution: "Connect source channels so Peaks and jobs pull from the right streams.",
    offerPath: "/pricing",
    visualHint: "Settings desk with sticky notes and a closed laptop, cables neatly coiled, no screen facing the camera",
    surface: "Settings Channels"
  }
];
var BY_BRAND = {
  businessrocket: BUSINESSROCKET,
  pavilion: PAVILION,
  auraflux: AURAFLUX
};
function pageRouteCapabilityTitles() {
  const titles = [];
  for (const caps of Object.values(BY_BRAND)) {
    for (const cap of caps) {
      if (isPageOrRouteLabel(cap.title, cap.surface)) titles.push(cap.title.trim());
    }
  }
  return titles;
}

// src/http.ts
var SocialPublishError = class extends Error {
  constructor(code, message, status, externalId) {
    super(message);
    this.name = "SocialPublishError";
    this.code = code;
    this.retryable = code === "rate_limit" || code === "transient";
    this.status = status;
    this.externalId = externalId;
  }
};
function codeForStatus(status) {
  if (status === 401 || status === 403) return "auth";
  if (status === 429) return "rate_limit";
  if (status >= 500) return "transient";
  return "platform";
}
function normalizeSocialError(err) {
  if (err instanceof SocialPublishError) return err;
  const message = err instanceof Error ? err.message : String(err);
  return new SocialPublishError("transient", message || "Unknown publish error.");
}
function resolveSocialContext(ctx) {
  var _a2, _b;
  return {
    fetch: (_a2 = ctx == null ? void 0 : ctx.fetch) != null ? _a2 : ((input, init) => globalThis.fetch(input, init)),
    sleep: (_b = ctx == null ? void 0 : ctx.sleep) != null ? _b : ((ms2) => new Promise((resolve) => setTimeout(resolve, ms2)))
  };
}
function expectProvider(creds, provider) {
  if (creds.provider !== provider) {
    throw new SocialPublishError("config", `Expected ${provider} credentials, got ${creds.provider}.`);
  }
  return creds;
}
function errorText(body) {
  if (!body) return "";
  if (typeof body === "string") return body.slice(0, 300);
  if (typeof body !== "object") return "";
  const b = body;
  const err = b.error;
  if (err && typeof err === "object") {
    const e = err;
    if (typeof e.message === "string" && e.message) return e.message;
    if (typeof e.status === "string" && e.status) return e.status;
  }
  if (typeof b.error_description === "string" && b.error_description) return b.error_description;
  if (typeof err === "string" && err) return err;
  if (typeof b.message === "string" && b.message) return b.message;
  return "";
}
async function requestJson(ctx, label, url, init = {}, classify) {
  let res;
  try {
    res = await ctx.fetch(url, init);
  } catch (err) {
    throw new SocialPublishError("transient", `${label}: ${err instanceof Error ? err.message : String(err)}`);
  }
  const text2 = await res.text().catch(() => "");
  let body = null;
  if (text2) {
    try {
      body = JSON.parse(text2);
    } catch (e) {
      body = text2;
    }
  }
  const custom = classify == null ? void 0 : classify(res.status, body);
  if (custom) {
    const e = new SocialPublishError(custom.code, `${label}: ${custom.message}`, res.status);
    if (custom.metaCode != null && Number.isFinite(custom.metaCode)) e.metaCode = custom.metaCode;
    throw e;
  }
  if (!res.ok) {
    throw new SocialPublishError(codeForStatus(res.status), `${label}: ${errorText(body) || `HTTP ${res.status}`}`, res.status);
  }
  return { data: body, headers: res.headers, status: res.status };
}
async function fetchMediaBytes(ctx, label, url) {
  let res;
  try {
    res = await ctx.fetch(url);
  } catch (err) {
    throw new SocialPublishError("transient", `${label}: media download failed: ${err instanceof Error ? err.message : String(err)}`);
  }
  if (!res.ok) {
    const code = res.status >= 500 ? "transient" : "validation";
    throw new SocialPublishError(code, `${label}: media download returned HTTP ${res.status}.`, res.status);
  }
  const bytes = await res.arrayBuffer();
  if (!bytes.byteLength) throw new SocialPublishError("validation", `${label}: media file is empty.`);
  return bytes;
}
function bearer(token, extra = {}) {
  return __spreadValues({ Authorization: `Bearer ${token}` }, extra);
}

// src/adapters/meta.ts
var META_GRAPH_VERSION = "v24.0";
var GRAPH = `https://graph.facebook.com/${META_GRAPH_VERSION}`;
var META_PUBLISH_SCOPES = [
  "pages_show_list",
  "pages_read_engagement",
  "pages_manage_posts",
  "business_management",
  "read_insights",
  "instagram_basic",
  "instagram_content_publish",
  "instagram_manage_insights"
];
var META_MESSENGER_SCOPES = ["pages_messaging", "pages_manage_metadata"];
var META_INSTAGRAM_DM_SCOPES = ["instagram_manage_messages"];
var META_MESSENGER_WEBHOOK_FIELDS = ["messages", "messaging_postbacks"];
var META_INSTAGRAM_WEBHOOK_FIELDS = ["messages", "messaging_postbacks", "messaging_seen"];
var metaClassify = (status, body) => {
  const err = body == null ? void 0 : body.error;
  if (!err || typeof err !== "object") return null;
  const message = err.message || `HTTP ${status}`;
  const code = Number(err.code);
  const metaCode = Number.isFinite(code) ? code : void 0;
  if (code === 190 || code === 102 || code === 10) return { code: "auth", message, metaCode };
  if ([4, 17, 32, 613].includes(code)) return { code: "rate_limit", message, metaCode };
  if (err.is_transient || code === 1 || code === 2) return { code: "transient", message, metaCode };
  return { code: status >= 500 ? "transient" : "platform", message, metaCode };
};
async function graph(ctx, method, path, params) {
  const url = new URL(`${GRAPH}${path}`);
  let body;
  if (method === "POST") body = new URLSearchParams(params);
  else for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const { data } = await requestJson(ctx, `Meta ${method} ${path}`, url.toString(), { method, body }, metaClassify);
  return data;
}
function metaOAuthUrl(app, opts) {
  var _a2;
  const u = new URL(`https://www.facebook.com/${META_GRAPH_VERSION}/dialog/oauth`);
  u.searchParams.set("client_id", app.appId);
  u.searchParams.set("redirect_uri", opts.redirectUri);
  u.searchParams.set("state", opts.state);
  u.searchParams.set("response_type", "code");
  const configId = (opts.configId || process.env.META_OAUTH_CONFIG_ID || "").trim();
  if (configId && !/[<>]/.test(configId)) {
    u.searchParams.set("config_id", configId);
    u.searchParams.set("override_default_response_type", "true");
    return u.toString();
  }
  const scopes = ((_a2 = opts.scopes) == null ? void 0 : _a2.length) ? opts.scopes : META_PUBLISH_SCOPES;
  u.searchParams.set("scope", scopes.join(","));
  u.searchParams.set("auth_type", "rerequest");
  return u.toString();
}
async function exchangeMetaCode(app, opts, context) {
  const ctx = resolveSocialContext(context);
  const short2 = await graph(ctx, "GET", "/oauth/access_token", {
    client_id: app.appId,
    client_secret: app.appSecret,
    redirect_uri: opts.redirectUri,
    code: opts.code
  });
  const long = await graph(ctx, "GET", "/oauth/access_token", {
    grant_type: "fb_exchange_token",
    client_id: app.appId,
    client_secret: app.appSecret,
    fb_exchange_token: short2.access_token
  });
  return long.access_token;
}
function toChoice(p, fallbackToken = "") {
  var _a2, _b;
  return {
    id: String(p.id),
    name: String(p.name || p.id),
    accessToken: String(p.access_token || fallbackToken),
    igUserId: String(((_a2 = p.instagram_business_account) == null ? void 0 : _a2.id) || ""),
    igUsername: String(((_b = p.instagram_business_account) == null ? void 0 : _b.username) || "")
  };
}
var PAGE_FIELDS = "id,name,access_token,instagram_business_account{id,username}";
async function pageEdge(ctx, path, userAccessToken) {
  const json = await graph(ctx, "GET", path, {
    fields: PAGE_FIELDS,
    limit: "100",
    access_token: userAccessToken
  });
  return json.data || [];
}
async function hydratePage(ctx, row2, userAccessToken) {
  if (!row2.id) return null;
  if (row2.access_token) return toChoice(row2);
  try {
    const full = await graph(ctx, "GET", `/${row2.id}`, {
      fields: PAGE_FIELDS,
      access_token: userAccessToken
    });
    if (!full.access_token) return null;
    return toChoice(__spreadProps(__spreadValues(__spreadValues({}, row2), full), { id: full.id || row2.id }));
  } catch (e) {
    return null;
  }
}
async function collectPages(ctx, rows, userAccessToken, seen) {
  const out = [];
  for (const row2 of rows) {
    if (!row2.id || seen.has(row2.id)) continue;
    const page = await hydratePage(ctx, row2, userAccessToken);
    if (!page) continue;
    seen.add(page.id);
    out.push(page);
  }
  return out;
}
async function listMetaPages(userAccessToken, context) {
  var _a2, _b;
  const ctx = resolveSocialContext(context);
  const seen = /* @__PURE__ */ new Set();
  let direct = [];
  let directError = null;
  try {
    direct = await pageEdge(ctx, "/me/accounts", userAccessToken);
  } catch (err) {
    directError = err;
  }
  const fromAccounts = await collectPages(ctx, direct, userAccessToken, seen);
  if (fromAccounts.length) return fromAccounts;
  const assigned = await pageEdge(ctx, "/me/assigned_pages", userAccessToken).catch(() => []);
  const fromAssigned = await collectPages(ctx, assigned, userAccessToken, seen);
  if (fromAssigned.length) return fromAssigned;
  const businesses = await graph(ctx, "GET", "/me/businesses", {
    fields: "id",
    limit: "50",
    access_token: userAccessToken
  }).catch(() => ({ data: [] }));
  const fromBusiness = [];
  for (const biz of businesses.data || []) {
    if (!biz.id) continue;
    for (const edge of ["owned_pages", "client_pages"]) {
      const rows = await pageEdge(ctx, `/${biz.id}/${edge}`, userAccessToken).catch(() => []);
      fromBusiness.push(...await collectPages(ctx, rows, userAccessToken, seen));
    }
  }
  if (fromBusiness.length) return fromBusiness;
  const inspected = await graph(ctx, "GET", "/debug_token", {
    input_token: userAccessToken,
    access_token: userAccessToken
  }).catch(() => null);
  const ids = [];
  for (const scope of ((_a2 = inspected == null ? void 0 : inspected.data) == null ? void 0 : _a2.granular_scopes) || []) {
    if (!((_b = scope.scope) == null ? void 0 : _b.startsWith("pages_"))) continue;
    for (const id of scope.target_ids || []) {
      if (id && !ids.includes(id)) ids.push(id);
    }
  }
  const fromToken = await collectPages(
    ctx,
    ids.map((id) => ({ id })),
    userAccessToken,
    seen
  );
  if (fromToken.length) return fromToken;
  if (directError) throw directError;
  return [];
}
async function metaPagesFromToken(token, context) {
  const ctx = resolveSocialContext(context);
  const pages = await listMetaPages(token, ctx).catch(() => []);
  if (pages.length) return pages;
  const me = await graph(ctx, "GET", "/me", {
    fields: "id,name,instagram_business_account{id,username}",
    access_token: token
  }).catch(() => null);
  if (!(me == null ? void 0 : me.id)) {
    throw new SocialPublishError(
      "auth",
      "That token did not return any Facebook Pages. Assign the Page to the system user with full control, then generate the token again."
    );
  }
  return [toChoice(me, token)];
}
function facebookMessage(post) {
  if (!post.linkUrl || post.imageUrls.length === 0 || post.caption.includes(post.linkUrl)) return post.caption;
  return `${post.caption}

${post.linkUrl}`;
}
var facebookAdapter = {
  channel: "facebook",
  async publish(post, creds, ctx) {
    const c = expectProvider(creds, "meta");
    if (post.videoUrl) {
      throw new SocialPublishError("platform", "Facebook video is not supported yet. Use Reels on Instagram or YouTube instead.");
    }
    const token = c.pageAccessToken;
    const priv = post.visibility === "private";
    const visibility = priv ? "private" : "public";
    const message = facebookMessage(post);
    const done = (id) => ({ externalId: id, url: `https://www.facebook.com/${id}`, visibility });
    if (post.imageUrls.length === 0) {
      const out2 = await graph(ctx, "POST", `/${c.pageId}/feed`, __spreadProps(__spreadValues(__spreadValues({
        message
      }, post.linkUrl ? { link: post.linkUrl } : {}), priv ? { published: "false" } : {}), {
        access_token: token
      }));
      return done(out2.id);
    }
    if (post.imageUrls.length === 1 && !priv) {
      const out2 = await graph(ctx, "POST", `/${c.pageId}/photos`, {
        url: post.imageUrls[0],
        message,
        published: "true",
        access_token: token
      });
      return done(out2.post_id || out2.id);
    }
    const params = __spreadValues({ message, access_token: token }, priv ? { published: "false" } : {});
    for (const [i, url] of post.imageUrls.entries()) {
      const photo = await graph(ctx, "POST", `/${c.pageId}/photos`, {
        url,
        published: "false",
        access_token: token
      });
      params[`attached_media[${i}]`] = JSON.stringify({ media_fbid: photo.id });
    }
    const out = await graph(ctx, "POST", `/${c.pageId}/feed`, params);
    return done(out.id);
  },
  async remove(externalId, creds, ctx) {
    const c = expectProvider(creds, "meta");
    await graph(ctx, "DELETE", `/${externalId}`, { access_token: c.pageAccessToken });
  }
};
async function waitForContainer(ctx, id, token, video) {
  const attempts = video ? 50 : 20;
  const intervalMs = video ? 5e3 : 3e3;
  for (let i = 0; i < attempts; i++) {
    const s = await graph(ctx, "GET", `/${id}`, {
      fields: "status_code,status",
      access_token: token
    });
    if (s.status_code === "FINISHED" || s.status_code === "PUBLISHED") return;
    if (s.status_code === "ERROR" || s.status_code === "EXPIRED") {
      throw new SocialPublishError("platform", `Instagram container ${s.status_code}: ${s.status || ""}`.trim());
    }
    await ctx.sleep(intervalMs);
  }
  throw new SocialPublishError("transient", "Instagram container did not finish processing in time.");
}
var instagramAdapter = {
  channel: "instagram",
  async publish(post, creds, ctx) {
    var _a2;
    const c = expectProvider(creds, "meta");
    if (!c.igUserId) {
      throw new SocialPublishError(
        "config",
        "This Facebook Page has no Instagram business account linked. Link it in Meta Business Suite, then reconnect."
      );
    }
    const ig = c.igUserId;
    const token = c.pageAccessToken;
    const video = ((_a2 = post.videoUrl) == null ? void 0 : _a2.trim()) || "";
    let containerId;
    if (post.format === "story") {
      const c1 = await graph(ctx, "POST", `/${ig}/media`, __spreadProps(__spreadValues({
        media_type: "STORIES"
      }, video ? { video_url: video } : { image_url: post.imageUrls[0] }), {
        access_token: token
      }));
      containerId = c1.id;
    } else if (post.format === "reel") {
      const c1 = await graph(ctx, "POST", `/${ig}/media`, {
        media_type: "REELS",
        video_url: video,
        caption: post.caption,
        share_to_feed: "true",
        access_token: token
      });
      containerId = c1.id;
    } else if (post.imageUrls.length === 1) {
      const c1 = await graph(ctx, "POST", `/${ig}/media`, {
        image_url: post.imageUrls[0],
        caption: post.caption,
        access_token: token
      });
      containerId = c1.id;
    } else {
      const children = [];
      for (const url of post.imageUrls.slice(0, 10)) {
        const child = await graph(ctx, "POST", `/${ig}/media`, {
          image_url: url,
          is_carousel_item: "true",
          access_token: token
        });
        children.push(child.id);
      }
      for (const id of children) await waitForContainer(ctx, id, token, false);
      const parent = await graph(ctx, "POST", `/${ig}/media`, {
        media_type: "CAROUSEL",
        children: children.join(","),
        caption: post.caption,
        access_token: token
      });
      containerId = parent.id;
    }
    await waitForContainer(ctx, containerId, token, Boolean(video));
    const published = await graph(ctx, "POST", `/${ig}/media_publish`, {
      creation_id: containerId,
      access_token: token
    });
    const meta = await graph(ctx, "GET", `/${published.id}`, {
      fields: "permalink",
      access_token: token
    }).catch(() => null);
    return { externalId: published.id, url: (meta == null ? void 0 : meta.permalink) || void 0, visibility: "public" };
  }
};

// src/policy.ts
var SOCIAL_CHANNEL_RULES = {
  facebook: {
    label: "Facebook",
    provider: "meta",
    formats: ["feed", "carousel"],
    captionMax: 63206,
    maxImages: 10,
    media: "none",
    supportsPrivate: true,
    canDelete: true,
    available: true
  },
  instagram: {
    label: "Instagram",
    provider: "meta",
    formats: ["feed", "carousel", "story", "reel"],
    captionMax: 2200,
    maxImages: 10,
    media: "image_or_video",
    supportsPrivate: false,
    canDelete: false,
    available: true
  },
  youtube: {
    label: "YouTube",
    provider: "youtube",
    formats: ["video", "short"],
    captionMax: 5e3,
    titleMax: 100,
    maxImages: 0,
    media: "video",
    supportsPrivate: true,
    canDelete: true,
    available: true
  },
  tiktok: {
    label: "TikTok",
    provider: "tiktok",
    formats: ["video"],
    captionMax: 2200,
    maxImages: 0,
    media: "video",
    supportsPrivate: true,
    canDelete: false,
    available: true
  },
  google_business: {
    label: "Google Business Profile",
    provider: "google_business",
    formats: ["feed"],
    captionMax: 1500,
    maxImages: 1,
    media: "none",
    supportsPrivate: false,
    canDelete: true,
    available: true
  },
  linkedin: {
    label: "LinkedIn",
    provider: "linkedin",
    formats: ["feed"],
    captionMax: 3e3,
    maxImages: 1,
    media: "none",
    supportsPrivate: false,
    canDelete: true,
    available: true
  }
};
function isForcedHandPostChannel(handPost, channel) {
  return handPost.includes(channel);
}
function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch (e) {
    return false;
  }
}
var YOUTUBE_TITLE_MAX = 70;
var YOUTUBE_CATEGORY_SCIENCE_TECH = "28";
function youtubeTitle(post) {
  return (post.title || "").replace(/[<>]/g, "").trim().slice(0, SOCIAL_CHANNEL_RULES.youtube.titleMax);
}
var YOUTUBE_TAG_BUDGET = 495;
function youtubeTags(tags, caption = "") {
  var _a2, _b;
  const fromCaption = (_b = (_a2 = caption.match(/#([\p{L}\p{N}_]+)/gu)) == null ? void 0 : _a2.map((tag) => tag.slice(1))) != null ? _b : [];
  const out = [];
  let total = 0;
  for (const raw of [...tags || [], ...fromCaption]) {
    let tag = String(raw || "").replace(/^#+/, "").replace(/[<>,"]/g, "").replace(/\s+/g, " ").trim();
    if (!tag || tag.includes("@")) continue;
    if (tag.length > 100) tag = tag.slice(0, 100);
    if (out.some((existing) => existing.toLowerCase() === tag.toLowerCase())) continue;
    const cost = tag.length + (tag.includes(" ") ? 2 : 0) + 1;
    if (total + cost > YOUTUBE_TAG_BUDGET) break;
    out.push(tag);
    total += cost;
    if (out.length >= 30) break;
  }
  return out;
}
function youtubeCategoryId(categoryId) {
  const id = String(categoryId || "").trim();
  return /^\d{1,2}$/.test(id) ? id : YOUTUBE_CATEGORY_SCIENCE_TECH;
}
var DANGLING_TITLE_WORD = /^(a|an|the|and|or|for|with|to|in|of|on|at|by|from|your|our|into|onto)$/i;
var PAIN_TITLE = /^(stop|tired of|are you|discover|demonstrate|showcase|educate|transform|see how|show how|difficulty|lack of|struggling|fragmented)\b/i;
var YOUTUBE_INTERNAL_PAGE_NAMES = [
  "school client staff",
  "client staff home",
  "client staff",
  "family member hub",
  "member hub",
  "customer video home",
  "create video job",
  "peaks discovery",
  "staff workspace",
  "client member portal",
  "customer marketing website",
  "pto membership roster",
  // Staff home section labels (multi-word; safe for substring match)
  "day to day",
  "staff home",
  "programs & events",
  "comms & marketing",
  "the store"
];
var YOUTUBE_STAFF_NAV_SECTION_LABELS = [
  "day to day",
  "families",
  "programs",
  "programs & events",
  "money",
  "the store",
  "comms & marketing",
  "website",
  "site",
  "help",
  "staff home"
];
function findYoutubeInternalPageName(text2) {
  const lower2 = String(text2 || "").toLowerCase();
  const direct = YOUTUBE_INTERNAL_PAGE_NAMES.find((name) => lower2.includes(name));
  if (direct) return direct;
  const hits = [];
  for (const label of YOUTUBE_STAFF_NAV_SECTION_LABELS) {
    if (label.includes(" ")) {
      if (lower2.includes(label)) hits.push(label);
    } else if (new RegExp(`\\b${label}\\b`, "i").test(text2)) {
      hits.push(label);
    }
  }
  const unique = [...new Set(hits)];
  const multi = unique.filter((h) => h.includes(" "));
  const short2 = unique.filter((h) => !h.includes(" "));
  if (multi.length >= 1 && short2.length >= 2) return unique.slice(0, 3).join(", ");
  if (short2.length >= 4) return unique.slice(0, 3).join(", ");
  return null;
}
function normTitle(value) {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}
function sameBrief(title, brief) {
  const a = normTitle(title).replace(/[.?!]+$/g, "");
  const b = normTitle(brief).replace(/[.?!]+$/g, "");
  if (!a || !b) return false;
  if (a === b) return true;
  return a.length >= 24 && (b.startsWith(a) || a.startsWith(b));
}
function youtubeTitleBlocked(title, context) {
  const text2 = title.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
  if (!text2) return null;
  if (text2.length > YOUTUBE_TITLE_MAX) return "YouTube title is over 70 characters.";
  if (/[.?!]$/.test(text2) || PAIN_TITLE.test(text2)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.topic) && sameBrief(text2, context.topic)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.brief) && sameBrief(text2, context.brief)) return "YouTube title repeats the topic brief.";
  if (findYoutubeInternalPageName(text2)) {
    return "YouTube title uses an internal page name.";
  }
  const key = normTitle(text2);
  if (((context == null ? void 0 : context.queuedTitles) || []).some((other) => normTitle(other) === key)) {
    return "YouTube title duplicates another queued video.";
  }
  return null;
}
function fitYoutubeTitle(raw) {
  let text2 = raw.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
  if (text2.length <= YOUTUBE_TITLE_MAX) return text2;
  const branded = text2.match(/^(.*?)\s+\|\s+\S.*$/);
  if (branded && branded[1].length >= 12 && branded[1].length <= YOUTUBE_TITLE_MAX) return branded[1];
  for (const mark of [" | ", " With ", " for ", " in ", " and "]) {
    const at = text2.lastIndexOf(mark);
    if (at >= 12) {
      const left = text2.slice(0, at).trim();
      if (left.length >= 12 && left.length <= YOUTUBE_TITLE_MAX) return left;
    }
  }
  const words3 = text2.split(" ");
  while (words3.length > 3 && words3.join(" ").length > YOUTUBE_TITLE_MAX) words3.pop();
  while (words3.length > 3 && DANGLING_TITLE_WORD.test(words3[words3.length - 1] || "")) words3.pop();
  return words3.join(" ");
}
function scriptSentences(text2) {
  return text2.replace(/#[\p{L}\p{N}_]+/gu, "").replace(/\s+/g, " ").split(new RegExp("(?<=[.!?])\\s+")).map((s) => s.trim()).filter((s) => s.length > 0);
}
function stamp(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function chapterLabel(text2) {
  const words3 = text2.replace(/[<>]/g, "").split(/\s+/).filter(Boolean).slice(0, 8);
  return words3.join(" ").replace(/[.!?]+$/, "").slice(0, 48).trim();
}
function youtubeChapterLines(script, durationSeconds) {
  if (!Number.isFinite(durationSeconds) || durationSeconds < 60) return null;
  const source = script.replace(/\s+/g, " ").trim();
  if (!source) return null;
  const sentences = scriptSentences(source);
  const units = sentences.length >= 3 ? sentences : chunkWords(source, 3);
  if (units.length < 3) return null;
  const weights = units.map((u) => u.split(/\s+/).filter(Boolean).length || 1);
  const total = weights.reduce((a, b) => a + b, 0);
  let t = 0;
  const raw = units.map((unit, i) => {
    const at = t;
    t += weights[i] / total * durationSeconds;
    return [at, chapterLabel(unit)];
  });
  const kept = [[0, raw[0][1]]];
  for (let i = 1; i < raw.length; i++) {
    const last = kept[kept.length - 1];
    if (raw[i][0] - last[0] >= 10) kept.push([raw[i][0], raw[i][1]]);
    else last[1] = chapterLabel(`${last[1]} ${raw[i][1]}`);
  }
  while (kept.length > 3 && durationSeconds - kept[kept.length - 1][0] < 10) {
    const dropped = kept.pop();
    if (dropped) kept[kept.length - 1][1] = chapterLabel(`${kept[kept.length - 1][1]} ${dropped[1]}`);
  }
  if (kept.length < 3) return null;
  if (durationSeconds - kept[kept.length - 1][0] < 10) return null;
  return kept.map(([at, label]) => `${stamp(at)} ${label}`);
}
function chunkWords(text2, n) {
  const words3 = text2.split(/\s+/).filter(Boolean);
  if (words3.length < n) return [];
  const size = Math.ceil(words3.length / n);
  const out = [];
  for (let i = 0; i < n; i++) {
    const slice = words3.slice(i * size, (i + 1) * size);
    if (slice.length) out.push(slice.join(" "));
  }
  return out;
}
var VIEWER_OFFERS = [
  {
    when: (text2) => /rosters and payments/.test(text2) || /pto membership/.test(text2),
    long: "PTO Rosters and Payments in One Place",
    short: "PTO Rosters and Payments in One Place",
    hook: ["Rosters and payments stay together for the PTO.", "The board can see who joined and who paid."]
  },
  {
    when: (text2) => /children's information/.test(text2) || /children’s information/.test(text2),
    long: "Kids, Calendar, and Surveys in One Place",
    short: "Kids, Calendar, and Surveys in One Place",
    hook: ["Account, children, calendar, shop, and surveys stay together.", "Parents stop opening a different app for each one."]
  },
  {
    when: (text2) => /school calendar/.test(text2) && /shop/.test(text2),
    long: "School Calendar and Shop in One Place",
    short: "School Calendar and Shop in One Place",
    hook: ["School activities, the calendar, and the shop stay in one parent place.", "One account covers what the school needs next."]
  },
  {
    when: (text2) => /calendars and payments/.test(text2),
    long: "Calendars and Payments in One Place",
    short: "Calendars and Payments in One Place",
    hook: ["School calendars and payments stay in one parent place.", "Families see what is due without a second login."]
  },
  {
    when: (text2) => /which staff workspace/.test(text2) || /client staff home/.test(text2) && /pavilion|school/.test(text2),
    long: "Board Volunteers Stop Hunting Across Apps",
    short: "Know Where to Start on Staff",
    hook: [
      "Unsure which Staff tool to open first?",
      "Pavilion puts the school day in one clear place."
    ]
  },
  {
    when: (text2) => /field service/.test(text2) && /dispatch/.test(text2),
    long: "Field Service CRM With Real-Time Dispatch",
    short: "Real-Time Dispatch for Field Service",
    hook: ["Dispatch updates land while the crew is still on the job.", "The office and the field see the same status."]
  },
  {
    when: (text2) => /dispatch delays/.test(text2) || /dispatch/.test(text2) && /staff portal/.test(text2),
    long: "Field Service CRM With Real-Time Dispatch",
    short: "Real-Time Dispatch for Field Service",
    hook: ["Dispatch updates land while the crew is still on the job.", "The office and the field see the same status."]
  },
  {
    when: (text2) => /enhances customer engagement/.test(text2) || /improves customer experience/.test(text2),
    long: "A Client Portal Customers Actually Use",
    short: "A Client Portal Customers Want to Open",
    hook: ["Customers get a portal they will actually use.", "Job updates and requests stay in one place."]
  },
  {
    when: (text2) => /outdated technology/.test(text2) || /operational tool/.test(text2) && !/static website/.test(text2),
    long: "A Website That Runs the Daily Work",
    short: "A Website That Runs the Daily Work",
    hook: ["The website does the daily work, not just the brochure.", "Leads get a next step instead of a dead page."]
  },
  {
    when: (text2) => /static website/.test(text2) && /losing/.test(text2) && !/marketing site|powerful marketing/.test(text2),
    long: "Replace a Static Site With a Working One",
    short: "Replace a Static Site With a Working One",
    hook: ["A working site answers leads while the team is on a job.", "Customers and the office share one live conversation."]
  },
  {
    when: (text2) => /job updates/.test(text2) && (/real-time job/.test(text2) || /job statuses/.test(text2)),
    long: "Real-Time Job Status for Customers",
    short: "Real-Time Job Status for Customers",
    hook: ["Customers see job status as it changes.", "They open one portal instead of calling the office."]
  },
  {
    when: (text2) => /quotes, scheduling/.test(text2),
    long: "Quotes, Scheduling, and a Customer Portal",
    short: "Quotes, Scheduling, and a Customer Portal",
    hook: ["Quotes, scheduling, and the customer portal share one system.", "A static page cannot do that work."]
  },
  {
    when: (text2) => /client communications/.test(text2) || /disconnected systems/.test(text2) && !/daily operations|client families|quotes, scheduling/.test(text2),
    long: "Client Messages and Job Status in One Place",
    short: "Client Messages and Job Status Together",
    hook: ["Client messages and job status live in one place.", "Nothing sits in a second inbox the crew never sees."]
  },
  {
    when: (text2) => /communication gaps/.test(text2) || /service requests/.test(text2),
    long: "A Client Portal With Live Job Status",
    short: "Live Job Status Customers Can See",
    hook: ["Customers see job status and can send a service request.", "A missed call does not have to become a lost lead."]
  },
  {
    when: (text2) => /marketing site/.test(text2) || /powerful marketing/.test(text2),
    long: "A Service Website That Brings in Clients",
    short: "A Marketing Site That Brings in Clients",
    hook: ["The site is built to bring in the next client.", "It does more than sit there looking finished."]
  },
  {
    when: (text2) => /left in the dark/.test(text2) || /real-time visibility/.test(text2),
    long: "Live Job Tracking Your Customers Can Open",
    short: "Live Job Tracking Customers Can Open",
    hook: ["Customers open the job and see where it stands.", "They are not left waiting for a callback."]
  },
  {
    when: (text2) => /fragmented/.test(text2) || /integrated solution/.test(text2),
    long: "One Connected System for Field Service",
    short: "One Connected System for Field Service",
    hook: ["Leads, jobs, and follow-up stay in one connected system.", "Work does not fall between separate tools."]
  },
  {
    when: (text2) => /client families/.test(text2) || /daily operations/.test(text2),
    long: "Daily Jobs and Customers in One Desk",
    short: "Daily Jobs and Customers in One Desk",
    hook: ["Jobs and the customers you serve stay in one desk.", "The office sees the same work the field sees."]
  },
  {
    when: (text2) => /\bstatic site\b/.test(text2) && !/static website/.test(text2),
    long: "One System for the Site and the Jobs",
    short: "One System for the Site and the Jobs",
    hook: ["The site and the jobs run in one system.", "Leads do not die on a page that cannot reply."]
  },
  {
    when: (text2) => /job wizard/.test(text2) || /plan tiers/.test(text2) || /job spec/.test(text2),
    long: "A Clear Brief for the Next Short",
    short: "A Clear Brief for the Next Short",
    hook: ["The next Short starts from a brief, not a blank page.", "The plan and the job stay on one path."]
  },
  {
    when: (text2) => /multiple tabs/.test(text2) || /library, jobs/.test(text2),
    long: "Peaks, Jobs, and Channels in One Creator Hub",
    short: "Peaks, Jobs, and Channels in One Hub",
    hook: ["Peaks, jobs, and channels stay in one creator hub.", "You stop keeping a tab open for each step."]
  },
  {
    when: (text2) => /watching in real time/.test(text2) || /watching in real-time/.test(text2) || /guess which clips/.test(text2),
    long: "See What Viewers Are Watching Live",
    short: "See What Viewers Are Watching Live",
    hook: ["See what viewers are watching while you are still live.", "Post that moment instead of guessing later."]
  },
  {
    when: (text2) => /audience loves/.test(text2) || /clips your audience/.test(text2),
    long: "Find the Live Moments Viewers Love",
    short: "See Which Live Moments Get Rewatched",
    hook: ["See which live moments people watch again.", "Those are the clips worth posting."]
  },
  {
    when: (text2) => /unforgettable peak/.test(text2) || /capture peak moments live/.test(text2) || /capture those unforgettable/.test(text2),
    long: "Catch the Peak While You Are Live",
    short: "Catch the Peak While You Are Live",
    hook: ["Catch the peak moment while the stream is still live.", "Turn that moment into something people can share."]
  },
  {
    when: (text2) => /live viewer engagement/.test(text2) || /auraflux makes it easy/.test(text2),
    long: "Turn Live Engagement Into a Short",
    short: "Turn Live Engagement Into a Short",
    hook: ["Live engagement becomes a Short people can share.", "You do not wait until the stream is over to start."]
  },
  {
    when: (text2) => /editing takes forever/.test(text2) || /miss those peak/.test(text2) || /audience hooked/.test(text2),
    long: "Share the Peak Before the Edit Drags On",
    short: "Share the Peak Before Editing Drags",
    hook: ["Share the peak before a long edit gets in the way.", "The moment is still the moment people came for."]
  },
  {
    when: (text2) => /viral shorts/.test(text2) || /live streams/.test(text2) && /shorts/.test(text2),
    long: "Turn Live Streams Into Shorts You Can Post",
    short: "Turn a Live Stream Into a Postable Short",
    hook: ["The best minutes of a live stream become a Short you can post.", "You are not hunting through the whole recording."]
  }
];
function youtubeBrandName(brandUrl) {
  const host = brandUrl.toLowerCase();
  if (host.includes("businessrocket")) return "Business Rocket";
  if (host.includes("auraflux")) return "AuraFlux";
  if (host.includes("pavilion") || host.includes("onpavilion")) return "Pavilion";
  return "";
}
function titled(core, brand, format) {
  const clean2 = core.replace(/\s+/g, " ").trim();
  if (format === "short" || !brand) return fitYoutubeTitle(clean2);
  const full = `${clean2} | ${brand}`;
  return full.length <= YOUTUBE_TITLE_MAX ? full : fitYoutubeTitle(clean2);
}
function fallbackOffers(brand) {
  const row2 = (long, short2, hook) => ({
    when: () => true,
    long,
    short: short2,
    hook
  });
  if (brand === "Business Rocket") {
    return [
      row2("Field Service Software That Keeps Jobs Moving", "Software That Keeps Field Jobs Moving", [
        "Quotes, jobs, and follow-up stay in one system.",
        "The crew and the office see the same work."
      ]),
      row2("One Desk for Quotes, Jobs, and Follow-Up", "Quotes, Jobs, and Follow-Up Together", [
        "Quotes, jobs, and follow-up share one desk.",
        "Nothing waits in a tool the crew does not open."
      ])
    ];
  }
  if (brand === "AuraFlux") {
    return [
      row2("Post the Best Minute of a Live Stream", "Post the Best Minute of a Live Stream", [
        "The best minute of a live stream is ready to post.",
        "You do not scrub the whole recording to find it."
      ]),
      row2("A Shorter Cut of the Live Stream", "A Shorter Cut of What Just Went Live", [
        "A shorter cut of the live stream is ready to share.",
        "The moment people stayed for is the moment you post."
      ])
    ];
  }
  return [
    row2("One Place for the School Week", "One Place for the School Week", [
      "The school week stays in one place for parents.",
      "Dates, payments, and updates are on the same page."
    ]),
    row2("School News and Payments Together", "School News and Payments Together", [
      "School news and payments stay together.",
      "Parents see what is next without another login."
    ])
  ];
}
function viewerTitle(spoken, format, brand, context) {
  const text2 = spoken.toLowerCase();
  const pool = [...VIEWER_OFFERS.filter((offer) => offer.when(text2)), ...fallbackOffers(brand)];
  for (const offer of pool) {
    const cores = format === "short" ? [offer.short, offer.long] : [offer.long, offer.short];
    for (const core of cores) {
      const title = titled(core, brand, format);
      if (!youtubeTitleBlocked(title, context)) return { title, hook: offer.hook };
    }
  }
  const lastResorts = [
    "A Walkthrough Worth Watching",
    "Parents See the Week in One Place",
    "Payments and Dates on One Page",
    "The Week Without Another Login",
    "Dates and Payments on One Page",
    "See the Week Before It Starts"
  ];
  for (const core of lastResorts) {
    const title = titled(core, brand, format);
    if (!youtubeTitleBlocked(title, context)) {
      return {
        title,
        hook: ["Here is the walkthrough.", "The work is on one page."]
      };
    }
  }
  const spare = titled("See What Is Due This Week", brand, format);
  return {
    title: spare,
    hook: ["Here is the walkthrough.", "The work is on one page."]
  };
}
function replaceYoutubeDescriptionHook(description, hook1, hook2) {
  const lines = description.replace(/\r\n/g, "\n").split("\n");
  const prose = [];
  const kept = [];
  let pastProse = false;
  for (const line of lines) {
    const trim = line.trim();
    const structural = /^\d+:\d{2}\s+\S/.test(trim) || /^https?:\/\//.test(trim) || /^get the details at /i.test(trim) || /^#\S/.test(trim);
    if (structural) pastProse = true;
    if (pastProse) kept.push(line);
    else prose.push(line);
  }
  const rest = scriptSentences(prose.join(" ").trim()).slice(2).join(" ");
  const parts = [hook1, hook2];
  if (rest) parts.push("", rest);
  const tail = kept.join("\n").trim();
  if (tail) parts.push("", tail);
  return parts.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
function draftYoutubeSeo(input) {
  const categoryId = youtubeCategoryId(input.categoryId);
  const format = input.format === "short" || input.format === "reel" ? "short" : "video";
  const topic = (input.topic || "").trim();
  const brief = (input.brief || "").trim();
  const context = {
    topic,
    brief,
    queuedTitles: input.avoidTitles
  };
  const supplied = (input.title || "").trim();
  const fitted = supplied ? fitYoutubeTitle(supplied) : "";
  const usable = Boolean(fitted) && !youtubeTitleBlocked(fitted, context);
  const spoken = (input.voiceover || "").trim() || (input.caption || "").trim();
  const picked = usable ? null : viewerTitle(spoken, format, youtubeBrandName(input.brandUrl), context);
  const title = picked ? picked.title : fitted;
  const script = (input.voiceover || input.caption || "").trim();
  const chapters = format === "short" ? null : youtubeChapterLines(script, input.durationSeconds || 0);
  const base = youtubeDescriptionDraft({
    caption: input.caption || "",
    topic: "",
    voiceover: input.voiceover || "",
    brandUrl: input.brandUrl,
    chapters
  });
  const description = picked ? replaceYoutubeDescriptionHook(base, picked.hook[0], picked.hook[1]) : base;
  return { title, description, categoryId };
}
function youtubeDescriptionDraft(input) {
  const brandUrl = input.brandUrl.trim();
  const existing = input.caption.trim();
  const source = input.voiceover.trim() || existing;
  const lines = scriptSentences(source);
  const hook1 = lines[0] || input.topic.trim() || "See the site, the portal, and the staff desk.";
  const hook2 = lines[1] || "The walkthrough covers the marketing site, the customer portal, and the staff desk.";
  const cta = `Get the details at ${brandUrl}`;
  if (!existing) {
    return [hook1, hook2, "", brandUrl, ...input.chapters ? ["", ...input.chapters] : [], "", cta].join("\n");
  }
  const parts = [existing];
  if (brandUrl && !existing.includes(brandUrl)) parts.push("", brandUrl);
  if (input.chapters && !/[0-9]+:[0-9]{2}/.test(existing)) parts.push("", ...input.chapters);
  if (!existing.toLowerCase().includes("get the details")) parts.push("", cta);
  return parts.join("\n");
}
function youtubeSeoFromAiMeta(aiMeta) {
  if (!aiMeta || typeof aiMeta !== "object") return {};
  const draft = aiMeta.post && typeof aiMeta.post === "object" ? aiMeta.post : null;
  const tags = Array.isArray(draft == null ? void 0 : draft.hashtags) ? draft.hashtags.map((tag) => String(tag)) : [];
  const cover = typeof aiMeta.coverUrl === "string" ? aiMeta.coverUrl.trim() : "";
  const categoryId = typeof aiMeta.youtubeCategoryId === "string" ? aiMeta.youtubeCategoryId.trim() : "";
  return __spreadValues(__spreadValues(__spreadValues({}, tags.length ? { tags } : {}), categoryId ? { categoryId } : {}), cover.startsWith("https://") ? { thumbnailUrl: cover } : {});
}
function validateSocialPost(post) {
  var _a2, _b;
  const rule = SOCIAL_CHANNEL_RULES[post.channel];
  if (!rule) return [`Unknown channel ${String(post.channel)}.`];
  const problems = [];
  const images = (_a2 = post.imageUrls) != null ? _a2 : [];
  const video = ((_b = post.videoUrl) == null ? void 0 : _b.trim()) || "";
  if (!rule.available) problems.push(`${rule.label} publishing is not available yet.`);
  if (!rule.formats.includes(post.format)) {
    problems.push(`${rule.label} does not support ${post.format} posts. Use ${rule.formats.join(", ")}.`);
  }
  if (post.caption.length > rule.captionMax) {
    problems.push(`${rule.label} captions are limited to ${rule.captionMax} characters.`);
  }
  const coverBesideVideo = rule.media === "video" && Boolean(video);
  if (!coverBesideVideo && images.length > rule.maxImages) {
    problems.push(
      rule.maxImages === 0 ? `${rule.label} posts take a video, not images.` : `${rule.label} takes at most ${rule.maxImages} image${rule.maxImages === 1 ? "" : "s"}.`
    );
  }
  for (const url of [...images, ...video ? [video] : [], ...post.linkUrl ? [post.linkUrl] : []]) {
    if (!isHttpsUrl(url)) problems.push(`${url} is not a public https URL.`);
  }
  if (rule.media === "video" && !video) problems.push(`${rule.label} needs a video.`);
  if (rule.media === "image_or_video" && !video && images.length === 0) {
    problems.push(`${rule.label} needs an image or a video.`);
  }
  if (post.format === "carousel" && images.length < 2) problems.push("A carousel needs at least 2 images.");
  if (post.format === "reel" && !video) problems.push("A reel needs a video.");
  if (post.format === "story" && images.length + (video ? 1 : 0) !== 1) {
    problems.push("A story takes exactly one image or one video.");
  }
  if (post.channel === "instagram" && video && post.format !== "reel" && post.format !== "story") {
    problems.push("Instagram videos post as a reel or a story.");
  }
  if (post.channel === "youtube" && !youtubeTitle(post)) problems.push("YouTube needs a title.");
  if (post.channel === "youtube" && post.title) {
    const reason = youtubeTitleBlocked(post.title, {
      topic: post.topic,
      brief: post.brief,
      queuedTitles: post.queuedTitles
    });
    if (reason) problems.push(reason);
  }
  if (post.channel === "youtube" && !post.caption.trim()) problems.push("YouTube needs a description.");
  if (post.channel === "youtube" && post.format !== "short" && post.format !== "reel" && !post.thumbnailUrl) {
    problems.push("YouTube needs a thumbnail.");
  }
  if (post.channel === "youtube" && post.thumbnailUrl && !isHttpsUrl(post.thumbnailUrl)) {
    problems.push("YouTube thumbnail must be a public https URL.");
  }
  if (post.channel === "google_business" && !post.caption.trim()) {
    problems.push("Google Business Profile posts need text.");
  }
  if (post.channel === "facebook" && !post.caption.trim() && images.length === 0 && !post.linkUrl) {
    problems.push("Facebook posts need text, a link, or an image.");
  }
  if (post.channel === "linkedin" && !post.caption.trim()) problems.push("LinkedIn posts need text.");
  if (post.visibility === "private" && !rule.supportsPrivate) {
    problems.push(`${rule.label} has no private posts. Publish publicly and delete it afterwards.`);
  }
  return problems;
}
var DEMO_SOCIAL_WORKSPACES = ["fieldlane", "cedar-grove", "riverside", "northline"];
var UNPUBLISHED_SOCIAL_WORKSPACES = ["riverside", "northline"];
function isDemoSocialWorkspace(workspaceId) {
  const key = String(workspaceId || "").trim().toLowerCase();
  if (!key) return false;
  return DEMO_SOCIAL_WORKSPACES.includes(key) || key.startsWith("demo-") || key.startsWith("hskrg-test");
}
var SOCIAL_MAX_ATTEMPTS = 3;
var RETRY_DELAYS_MINUTES = [10, 30, 90];
function socialRetryDelayMinutes(attempts, retryable) {
  var _a2;
  if (!retryable || attempts >= SOCIAL_MAX_ATTEMPTS) return null;
  return (_a2 = RETRY_DELAYS_MINUTES[Math.max(0, attempts - 1)]) != null ? _a2 : RETRY_DELAYS_MINUTES[RETRY_DELAYS_MINUTES.length - 1];
}
function withSocialUtm(url, opts) {
  let u;
  try {
    u = new URL(url);
  } catch (e) {
    return url;
  }
  u.searchParams.set("utm_source", opts.channel);
  u.searchParams.set("utm_medium", "social");
  u.searchParams.set("utm_campaign", opts.campaign);
  if (opts.content) u.searchParams.set("utm_content", opts.content);
  return u.toString();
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
function isHiddenAnalyticsPost(text2) {
  const t = String(text2 || "").replace(/\s+/g, " ").trim();
  if (!t) return false;
  if (/test post/i.test(t)) return true;
  if (/app review api test/i.test(t)) return true;
  if (/safe to ignore or delete/i.test(t) && /instagram_content_publish/i.test(t)) return true;
  if (PAGE_ROUTE_TITLES.has(t.toLowerCase())) return true;
  return false;
}
function isGonePostError(message) {
  const text2 = String(message || "");
  return /Unsupported get request/i.test(text2) || /Object with ID\s+'[^']+'\s+does not exist/i.test(text2) || /does not exist(?:,|\.|$)/i.test(text2) || /cannot be loaded due to missing permissions/i.test(text2) || /This post is no longer available/i.test(text2);
}
function plainError(status, body) {
  var _a2, _b;
  const clipped = body.replace(/Bearer\s+\S+/gi, "").slice(0, 180);
  let msg = "";
  try {
    const json = JSON.parse(body);
    msg = typeof json.error === "object" && (((_a2 = json.error) == null ? void 0 : _a2.error_user_msg) || ((_b = json.error) == null ? void 0 : _b.message)) || (typeof json.error === "string" ? json.error : "") || json.message || "";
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
  var _a2;
  const name = ((_a2 = input.label) == null ? void 0 : _a2.trim()) || input.externalId;
  return __spreadValues(__spreadValues({
    network: LABELS[input.network],
    externalId: input.externalId,
    name
  }, ZEROS), extra);
}
async function readOne(input, fetchImpl) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const token = ((_a2 = input.accessToken) == null ? void 0 : _a2.trim()) || "";
  if (!token) return row(input, { error: `${LABELS[input.network]} is not connected.` });
  const id = encodeURIComponent(input.externalId);
  try {
    if (input.network === "youtube") {
      const res2 = await fetchImpl(
        `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const text3 = await res2.text();
      if (!res2.ok) return row(input, { error: plainError(res2.status, text3) });
      const data2 = JSON.parse(text3);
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
      const text3 = await res2.text();
      if (!res2.ok) return row(input, { error: plainError(res2.status, text3) });
      const data2 = JSON.parse(text3);
      const metrics = new Map((data2.data || []).map((m) => {
        var _a3, _b2;
        return [m.name, count((_b2 = (_a3 = m.values) == null ? void 0 : _a3[0]) == null ? void 0 : _b2.value)];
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
    const text2 = await res.text();
    if (!res.ok) return row(input, { error: plainError(res.status, text2) });
    const data = JSON.parse(text2);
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
  var _a2;
  if (input.demo || isDemoSocialWorkspace(input.workspaceId)) {
    return { videos: [], error: "Demo sessions do not load live stats." };
  }
  const fetchImpl = (_a2 = input.fetchImpl) != null ? _a2 : fetch;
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
var import_node_crypto = require("crypto");
var OAUTH_STATE_TTL_MS = 15 * 60 * 1e3;
function safeReturnPath(raw, fallback = "/staff") {
  const path = typeof raw === "string" ? raw.trim() : "";
  if (!path.startsWith("/") || path.startsWith("//")) return fallback;
  const lower2 = path.toLowerCase();
  if (lower2.includes("\\") || lower2.includes("://") || lower2.includes("%5c") || lower2.includes("%2f%2f")) return fallback;
  if (path.includes("\n") || path.includes("\r")) return fallback;
  return path;
}
function signState(payload, secret, now = Date.now(), ttlMs = OAUTH_STATE_TTL_MS) {
  const key = secret.trim();
  if (!key) throw new Error("OAuth state secret is not set.");
  const body = __spreadProps(__spreadValues({}, payload), { exp: now + ttlMs });
  const data = Buffer.from(JSON.stringify(body)).toString("base64url");
  const sig = (0, import_node_crypto.createHmac)("sha256", key).update(data).digest("base64url");
  return `${data}.${sig}`;
}
function verifyState(token, secret, now = Date.now()) {
  const key = secret.trim();
  if (!token || !key || !token.includes(".")) return null;
  const dot = token.indexOf(".");
  const data = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!data || !sig || sig.includes(".")) return null;
  const expected = (0, import_node_crypto.createHmac)("sha256", key).update(data).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !(0, import_node_crypto.timingSafeEqual)(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    if (typeof parsed.exp !== "number" || parsed.exp < now) return null;
    return parsed;
  } catch (e) {
    return null;
  }
}

// src/geo-hashtags.ts
var TAG_RE = /^#[\p{L}\p{N}_]+$/u;
function normalizeHashtag(raw) {
  const cleaned = String(raw || "").trim().replace(/^#+/, "").replace(/[\s-]+/g, "").replace(/[^\p{L}\p{N}_]/gu, "");
  if (!cleaned) return null;
  const tag = `#${cleaned}`;
  return TAG_RE.test(tag) ? tag : null;
}
var LOCATION_STEMS = [
  "calgary",
  "ashburn",
  "virginia",
  "northernvirginia",
  "nova",
  "alberta",
  "toronto",
  "ottawa",
  "vancouver",
  "montreal",
  "edmonton",
  "texas",
  "florida",
  "california",
  "newyork",
  "nyc",
  "maryland",
  "washington",
  "district"
];
function geoHashtagPolicyForBrand(brandName) {
  const brand = brandName.toLowerCase();
  if (brand.includes("junk") || brand.includes("cfjc") || brand.includes("cash for") || brand.includes("flooring") || brand.includes("fcw")) {
    return { mode: "calgary", allowedStems: ["calgary"] };
  }
  if (brand.includes("pavilion") || brand.includes("business rocket") || brand.includes("businessrocket") || brand.includes("auraflux") || brand === "br" || brand.includes("aura flux")) {
    return { mode: "none", allowedStems: [] };
  }
  return { mode: "open", allowedStems: [] };
}
function isLocationHashtag(tag) {
  const original = String(tag || "").replace(/^#/, "");
  const raw = original.toLowerCase();
  if (!raw) return false;
  if (LOCATION_STEMS.some((stem) => raw.includes(stem))) return true;
  if (original.length >= 5 && /[A-Za-z]{3,}(VA|AB|ON|BC|TX|FL|CA|NY|MD|DC|NC|SC|GA|IL|OH|PA|NJ|WA|OR|AZ|CO|NV)$/.test(original)) {
    return true;
  }
  return false;
}
function serviceAreaStems(serviceArea) {
  const words3 = String(serviceArea || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length >= 3);
  const joined = words3.join("");
  return [...words3, ...joined ? [joined] : []];
}
function applyGeoHashtagPolicy(tags, opts) {
  const net = (opts.network || "").toLowerCase();
  if (net.includes("google")) return [];
  const policy = geoHashtagPolicyForBrand(opts.brandName);
  const localOk = Boolean(opts.local) && Boolean(String(opts.serviceArea || "").trim());
  const localStems = localOk ? serviceAreaStems(opts.serviceArea) : [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of tags) {
    const tag = normalizeHashtag(raw);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    if (isLocationHashtag(tag)) {
      if (policy.mode === "open") {
      } else if (policy.mode === "calgary") {
        const body = tag.replace(/^#/, "").toLowerCase();
        if (!policy.allowedStems.some((stem) => body.includes(stem))) continue;
      } else if (policy.mode === "none") {
        if (!localOk) continue;
        const body = tag.replace(/^#/, "").toLowerCase();
        if (!localStems.some((stem) => body.includes(stem))) continue;
      }
    }
    seen.add(key);
    out.push(tag);
  }
  return out;
}
function applyGeoHashtagsToCaption(text2, opts) {
  if (isGbpChannel(opts.network)) return { text: stripGbpHashtags(String(text2 || ""), "google_business"), hashtags: [] };
  const sourceTags = opts.hashtags && opts.hashtags.length ? opts.hashtags : Array.from(String(text2 || "").match(/#[\p{L}\p{N}_]+/gu) || []);
  const hashtags = applyGeoHashtagPolicy(sourceTags, opts);
  const keep = new Set(hashtags.map((t) => t.toLowerCase()));
  let next = String(text2 || "").replace(/#[\p{L}\p{N}_]+/gu, (tag) => keep.has(tag.toLowerCase()) ? tag : "");
  next = next.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
  if (hashtags.length && !/#[\p{L}\p{N}_]/u.test(next)) {
    next = `${next}

${hashtags.join(" ")}`.trim();
  }
  return { text: next, hashtags };
}
function isGbpChannel(channel) {
  return String(channel || "").toLowerCase().includes("google");
}
var URL_TOKEN = /\bhttps?:\/\/[^\s<>"]+|\bwww\.[^\s<>"]+/giu;
function outsideUrls(text2, fn) {
  var _a2;
  let out = "";
  let at = 0;
  for (const m of text2.matchAll(URL_TOKEN)) {
    out += fn(text2.slice(at, m.index)) + m[0];
    at = ((_a2 = m.index) != null ? _a2 : 0) + m[0].length;
  }
  return out + fn(text2.slice(at));
}
var GBP_HASHTAG = new RegExp("(?<![\\p{L}\\p{N}_&])[#\uFF03](?=[\\p{L}\\p{N}_]*\\p{L})[\\p{L}\\p{N}_]+", "gu");
function stripGbpHashtags(text2, channel) {
  const src = String(text2 != null ? text2 : "");
  if (!isGbpChannel(channel)) return src;
  return outsideUrls(src, (part) => part.replace(GBP_HASHTAG, "")).replace(/\(\s*\)/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
}
function gbpHashtagsLeft(text2) {
  const found = [];
  outsideUrls(String(text2 != null ? text2 : ""), (part) => {
    for (const m of part.matchAll(new RegExp("[#\uFF03][\\p{L}\\p{N}_]*\\p{L}[\\p{L}\\p{N}_]*", "gu"))) found.push(m[0]);
    return part;
  });
  return found;
}
function gbpSendText(text2) {
  const next = stripGbpHashtags(text2, "google_business");
  const tags = gbpHashtagsLeft(next);
  return tags.length ? { ok: false, text: next, tags } : { ok: true, text: next };
}
function gbpHashtagMessage(tags) {
  return `Google Business Profile posts cannot carry hashtags. Remove ${tags.join(" ")} from the caption.`;
}
function brandNameForGeoPolicy(workspaceOrBrand) {
  const id = workspaceOrBrand.toLowerCase();
  if (id === "pavilion" || id.includes("pavilion")) return "Pavilion";
  if (id === "auraflux" || id.includes("auraflux") || id.includes("aura flux")) return "AuraFlux";
  if (id === "br" || id === "businessrocket" || id.includes("business rocket")) return "Business Rocket";
  if (id.includes("flooring") || id === "fcw") return "Flooring Clearance Warehouse";
  if (id.includes("junk") || id === "cfjc" || id.includes("cashforjunk") || id.includes("cash for")) {
    return "Cash for Junk Cars Calgary";
  }
  return workspaceOrBrand;
}

// ../preflight/dist/index.js
var PREFLIGHT_BLOCKER_LABEL = {
  "source-material": "source material",
  "missing-asset": "missing asset",
  "channel-or-brand-rule": "a channel or brand rule",
  "account-or-connection": "an account or connection problem",
  "missing-generator-option": "a missing generator option",
  unknown: "an unknown cause"
};
function directivesKey(directives) {
  const one = (d2) => `${d2.kind}{${Object.keys(d2.set).sort().map((k) => `${k}=${JSON.stringify(d2.set[k])}`).join(",")}}`;
  return [...new Set(directives.map(one))].sort().join(";");
}
function assertPreflightCheck(check) {
  var _a2, _b, _c, _d, _e;
  const where = `Preflight check ${(check == null ? void 0 : check.id) || "(no id)"}`;
  if (!check || typeof check.id !== "string" || !/^[a-z0-9][a-z0-9.-]*$/.test(check.id)) throw new Error(`${where}: id must be lowercase dotted words.`);
  if (!Number.isInteger(check.version) || check.version < 1) throw new Error(`${where}: version must be a positive integer.`);
  if (!((_a2 = check.title) == null ? void 0 : _a2.trim())) throw new Error(`${where}: needs a title.`);
  if (!((_b = check.howToPass) == null ? void 0 : _b.trim())) throw new Error(`${where}: needs a plain-language howToPass.`);
  if (!((_c = check.manualFix) == null ? void 0 : _c.trim())) throw new Error(`${where}: needs a suggested manualFix.`);
  if (!((_e = (_d = check.appliesTo) == null ? void 0 : _d.kinds) == null ? void 0 : _e.length)) throw new Error(`${where}: appliesTo.kinds is empty.`);
  if (typeof check.run !== "function") throw new Error(`${where}: run is not a function.`);
  if (!Array.isArray(check.ladder) || check.ladder.length !== 3) throw new Error(`${where}: the ladder needs exactly 3 steps.`);
  const keys = check.ladder.map((s, i) => {
    var _a3, _b2;
    if (!((_a3 = s.label) == null ? void 0 : _a3.trim())) throw new Error(`${where}: ladder step ${i + 1} needs a label.`);
    if (!((_b2 = s.directives) == null ? void 0 : _b2.length)) throw new Error(`${where}: ladder step ${i + 1} has no directives.`);
    return directivesKey(s.directives);
  });
  if (new Set(keys).size !== 3) throw new Error(`${where}: the 3 ladder steps must be different.`);
}
function createPreflightRegistry(checks = []) {
  const byId = /* @__PURE__ */ new Map();
  const registry2 = {
    register(check) {
      assertPreflightCheck(check);
      if (byId.has(check.id)) throw new Error(`Preflight check ${check.id} is already registered.`);
      byId.set(check.id, check);
      return registry2;
    },
    get: (id) => byId.get(id),
    all: () => [...byId.values()],
    forTarget(kind, channel) {
      const ch2 = String(channel || "").toLowerCase();
      return [...byId.values()].filter(
        (c) => {
          var _a2;
          return c.appliesTo.kinds.includes(kind) && (!((_a2 = c.appliesTo.channels) == null ? void 0 : _a2.length) || ch2 && c.appliesTo.channels.includes(ch2));
        }
      );
    }
  };
  for (const c of checks) registry2.register(c);
  return registry2;
}
var PREFLIGHT_MAX_RETRIES = 3;
function safePreflightText(text2, max = 500) {
  return String(text2 || "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").slice(0, max);
}
async function runPreflight(registry2, input, target) {
  const checks = registry2.forTarget(target.kind, target.channel);
  const failures = [];
  for (const check of checks) {
    const f = await runOne(check, input);
    if (f) failures.push(f);
  }
  return { pass: failures.length === 0, checks: checks.map((c) => `${c.id}@${c.version}`), failures };
}
async function runOne(check, input) {
  var _a2, _b, _c;
  try {
    const r = await check.run(input);
    if (r.pass || r.skipped) return null;
    return {
      checkId: check.id,
      version: check.version,
      title: check.title,
      measured: (_a2 = r.measured) != null ? _a2 : null,
      limit: (_b = r.limit) != null ? _b : null,
      reason: r.reason || `${check.title} failed.`,
      blocker: (_c = r.blocker) != null ? _c : check.ladder[0].blocker
    };
  } catch (err) {
    return {
      checkId: check.id,
      version: check.version,
      title: check.title,
      measured: null,
      limit: null,
      reason: `The check itself errored: ${safePreflightText(err instanceof Error ? err.message : String(err), 300)}`,
      blocker: "unknown"
    };
  }
}
function nextDirectives(registry2, failures, n, tried, usedSteps, skip22) {
  var _a2, _b;
  for (let bump = 0; bump < PREFLIGHT_MAX_RETRIES; bump++) {
    const steps = [];
    const directives = [];
    const skipped = [];
    for (const f of failures) {
      const check = registry2.get(f.checkId);
      if (!check) continue;
      const floor = ((_a2 = usedSteps.get(f.checkId)) != null ? _a2 : 0) + 1;
      let idx = Math.max(n, floor) + bump;
      while (idx <= 3 && skip22) {
        const why = skip22(f.checkId, idx, check.ladder[idx - 1]);
        if (!why) break;
        skipped.push({ checkId: f.checkId, step: idx, label: check.ladder[idx - 1].label, reason: why.reason, blocker: (_b = why.blocker) != null ? _b : "missing-generator-option" });
        idx++;
      }
      if (idx > 3) continue;
      const step3 = check.ladder[idx - 1];
      steps.push({ checkId: f.checkId, step: idx, label: step3.label });
      directives.push(...step3.directives);
    }
    if (!directives.length) return skipped.length ? { directives, steps, key: "", skipped } : null;
    const key = directivesKey(directives);
    if (!tried.has(key)) return { directives, steps, key, skipped };
  }
  return null;
}
async function runPreflightWithRetries(opts) {
  var _a2, _b, _c, _d;
  const now = (_a2 = opts.now) != null ? _a2 : (() => /* @__PURE__ */ new Date());
  const max = Math.min((_b = opts.maxRetries) != null ? _b : PREFLIGHT_MAX_RETRIES, PREFLIGHT_MAX_RETRIES);
  let input = opts.input;
  let run = await runPreflight(opts.registry, input, opts.target);
  const attempts = [{ n: 0, at: now().toISOString(), directives: [], steps: [], failures: run.failures }];
  const tried = /* @__PURE__ */ new Set();
  const usedSteps = /* @__PURE__ */ new Map();
  const skipped = /* @__PURE__ */ new Map();
  const skip22 = opts.regenerate && opts.supports ? (_checkId, _step, ladderStep) => {
    var _a3;
    const why = ladderStep.directives.map((d2) => opts.supports(d2, input));
    if (why.some((w) => !w)) return null;
    return { directive: ladderStep.directives[0], reason: why.map((w) => w.reason).join(" "), blocker: (_a3 = why[0].blocker) != null ? _a3 : "missing-generator-option" };
  } : void 0;
  for (let n = 1; n <= max && !run.pass && opts.regenerate; n++) {
    const pick3 = nextDirectives(opts.registry, run.failures, n, tried, usedSteps, skip22);
    if (!pick3) break;
    for (const s of pick3.skipped) {
      skipped.set(`${s.checkId}:${s.step}`, s);
      usedSteps.set(s.checkId, Math.max((_c = usedSteps.get(s.checkId)) != null ? _c : 0, s.step));
    }
    if (!pick3.directives.length) break;
    tried.add(pick3.key);
    for (const s of pick3.steps) usedSteps.set(s.checkId, s.step);
    const attempt = { n, at: now().toISOString(), directives: pick3.directives, steps: pick3.steps, failures: [] };
    try {
      const out = await opts.regenerate(pick3.directives, run.failures, { attempt: n, input, steps: pick3.steps });
      input = out.input;
      if ((_d = out.unsupported) == null ? void 0 : _d.length) {
        attempt.unsupported = out.unsupported.map((u) => __spreadProps(__spreadValues({}, u), { reason: safePreflightText(u.reason, 300) }));
      }
      run = await runPreflight(opts.registry, input, opts.target);
    } catch (err) {
      attempt.error = safePreflightText(err instanceof Error ? err.message : String(err));
    }
    attempt.failures = run.failures;
    attempts.push(attempt);
  }
  const fingerprint = opts.fingerprint ? opts.fingerprint(input) : "";
  const record = buildPreflightRecord({
    registry: opts.registry,
    target: opts.target,
    attempts,
    checks: run.checks,
    pass: run.pass,
    fingerprint,
    at: now(),
    skipped: [...skipped.values()]
  });
  return { record, input };
}
function plainValue(v) {
  if (v === null || v === void 0 || v === "") return "";
  return typeof v === "number" ? String(Math.round(v * 100) / 100) : String(v);
}
function whyFailedText(f) {
  const m = plainValue(f.measured);
  const l = plainValue(f.limit);
  const reason = f.reason.trim();
  if (!m && !l) return reason;
  if (m && reason.includes(m) || l && reason.includes(l)) return reason;
  return `${reason} (measured ${m || "unknown"}, limit ${l || "unknown"}).`;
}
function reviewItem(registry2, last, attempts, allSkipped = []) {
  var _a2, _b, _c, _d, _e, _f;
  const check = registry2.get(last.checkId);
  const retries = [];
  for (const a of attempts) {
    if (a.n === 0) continue;
    const step3 = a.steps.find((s) => s.checkId === last.checkId);
    const stillFailing = a.failures.find((f) => f.checkId === last.checkId);
    const unsupported2 = (a.unsupported || []).filter((u) => {
      var _a3;
      return !step3 || ((_a3 = check == null ? void 0 : check.ladder[step3.step - 1]) == null ? void 0 : _a3.directives.some((d2) => directivesKey([d2]) === directivesKey([u.directive])));
    });
    let blocker2 = (_a2 = stillFailing == null ? void 0 : stillFailing.blocker) != null ? _a2 : last.blocker;
    let stillFailed;
    if (a.error) {
      blocker2 = "unknown";
      stillFailed = `The retry errored: ${a.error}`;
    } else if (unsupported2.length) {
      blocker2 = (_b = unsupported2[0].blocker) != null ? _b : "missing-generator-option";
      stillFailed = unsupported2.map((u) => u.reason).join(" ");
    } else if (stillFailing) {
      blocker2 = step3 ? stillFailing.blocker !== last.blocker ? stillFailing.blocker : (_d = (_c = check == null ? void 0 : check.ladder[step3.step - 1]) == null ? void 0 : _c.blocker) != null ? _d : stillFailing.blocker : stillFailing.blocker;
      stillFailed = whyFailedText(stillFailing);
    } else {
      stillFailed = "Passed on this retry, but a later retry for another check brought it back.";
    }
    retries.push({ n: a.n, changed: step3 ? `Step ${step3.step}: ${step3.label}` : "Nothing for this check (another check was being fixed).", stillFailed, blocker: blocker2 });
  }
  const skipped = allSkipped.filter((s) => s.checkId === last.checkId).sort((a, b) => a.step - b.step);
  const blocker = retries.length ? retries[retries.length - 1].blocker : skipped.length ? skipped[skipped.length - 1].blocker : last.blocker;
  const skippedText = skipped.length ? ` Skipped for a missing generator option: ${skipped.map((s) => `step ${s.step} (${s.label})`).join(", ")}.` : "";
  const summary = retries.length ? `${retries.length} automatic ${retries.length === 1 ? "retry" : "retries"} did not fix it.${skippedText} The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.` : skipped.length ? `No automatic retry could run: every remaining step needs a generator option this desk does not have.${skippedText} The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.` : `No automatic retry was available here (the generator was not called). The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.`;
  return {
    checkId: last.checkId,
    version: last.version,
    title: last.title,
    whyFailed: whyFailedText(last),
    measured: last.measured,
    limit: last.limit,
    whyNotAutomatic: __spreadValues({ blocker, summary, retries }, skipped.length ? { skipped } : {}),
    whatItTakes: { criteria: (_e = check == null ? void 0 : check.howToPass) != null ? _e : last.reason, manualFix: (_f = check == null ? void 0 : check.manualFix) != null ? _f : "" }
  };
}
function buildPreflightRecord(opts) {
  var _a2, _b;
  const last = opts.attempts[opts.attempts.length - 1];
  const review = opts.pass ? [] : last.failures.map((f) => reviewItem(opts.registry, f, opts.attempts, opts.skipped));
  return __spreadValues({
    schema: 1,
    status: opts.pass ? "passed" : "needs_review",
    target: opts.target,
    fingerprint: opts.fingerprint,
    checks: opts.checks,
    attempts: opts.attempts,
    review,
    howToPass: review.map((r) => `${r.title}: ${r.whatItTakes.criteria}`),
    at: ((_a2 = opts.at) != null ? _a2 : /* @__PURE__ */ new Date()).toISOString()
  }, ((_b = opts.skipped) == null ? void 0 : _b.length) ? { skipped: [...opts.skipped] } : {});
}
var PREFLIGHT_OVERRIDE_REASON_MIN = 10;
function preflightHash(text2) {
  let h = 2166136261;
  for (let i = 0; i < text2.length; i++) {
    h ^= text2.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}
function readPreflightRecord(raw) {
  if (!raw || typeof raw !== "object") return null;
  const r = raw;
  if (r.schema !== 1 || r.status !== "passed" && r.status !== "needs_review") return null;
  const arr = (v) => Array.isArray(v) ? v : [];
  const o = r.override && typeof r.override === "object" ? r.override : null;
  return __spreadValues(__spreadValues({
    schema: 1,
    status: r.status,
    target: r.target && typeof r.target === "object" ? r.target : { kind: "post-text" },
    fingerprint: String(r.fingerprint || ""),
    checks: arr(r.checks).map(String),
    attempts: arr(r.attempts),
    review: arr(r.review),
    howToPass: arr(r.howToPass).map(String),
    at: String(r.at || "")
  }, Array.isArray(r.skipped) && r.skipped.length ? { skipped: r.skipped } : {}), o && typeof o.reason === "string" && typeof o.by === "string" ? { override: { by: o.by, at: String(o.at || ""), reason: o.reason, fingerprint: String(o.fingerprint || "") } } : {});
}
function preflightGate(record, fingerprint) {
  if (!record) return { ok: false, reason: "No preflight record. Run preflight before approving or publishing.", stale: true };
  if (record.fingerprint && fingerprint && record.fingerprint !== fingerprint) {
    return { ok: false, reason: "The post changed after its preflight ran. Run preflight again.", stale: true };
  }
  if (record.status === "passed") return { ok: true, via: "passed" };
  if (record.override && record.override.reason.trim().length >= PREFLIGHT_OVERRIDE_REASON_MIN && (!fingerprint || !record.override.fingerprint || record.override.fingerprint === fingerprint)) {
    return { ok: true, via: "override" };
  }
  const failed = record.review.map((r) => r.checkId).join(", ") || "a check";
  return { ok: false, reason: `Preflight failed (${failed}) after ${Math.max(0, record.attempts.length - 1)} retries and needs review. ${record.howToPass.join(" ")}`.trim() };
}
function overridePreflight(record, input) {
  var _a2;
  const reason = String(input.reason || "").trim();
  const by = String(input.by || "").trim();
  if (!by) throw new Error("An override needs the owner who made it.");
  if (reason.length < PREFLIGHT_OVERRIDE_REASON_MIN) throw new Error(`Write why this can pass review (at least ${PREFLIGHT_OVERRIDE_REASON_MIN} characters).`);
  if (record.status === "passed") throw new Error("This item already passed preflight; there is nothing to override.");
  return __spreadProps(__spreadValues({}, record), { override: { by, reason: reason.slice(0, 1e3), at: ((_a2 = input.at) != null ? _a2 : /* @__PURE__ */ new Date()).toISOString(), fingerprint: input.fingerprint } });
}
function reviewItemLines(item) {
  return [
    `${item.title} (${item.checkId} v${item.version})`,
    `Why it failed: ${item.whyFailed}`,
    `Why it can't pass automatically: ${item.whyNotAutomatic.summary}`,
    ...item.whyNotAutomatic.retries.map((r) => {
      var _a2;
      return `  Retry ${r.n}: ${r.changed}. Still failed: ${r.stillFailed} (blocker: ${(_a2 = PREFLIGHT_BLOCKER_LABEL[r.blocker]) != null ? _a2 : r.blocker})`;
    }),
    `What it takes to pass: ${item.whatItTakes.criteria}`,
    ...item.whatItTakes.manualFix ? [`Suggested manual fix: ${item.whatItTakes.manualFix}`] : []
  ];
}
function renderPreflightMarkdown(record, item) {
  var _a2;
  const lines = [
    `Preflight needs review: **${item.title || item.id}**${item.brand ? ` (${item.brand}${item.desk ? `, ${item.desk}` : ""})` : ""}.`,
    "",
    item.url ? `Item: ${item.url} (post id ${item.id})` : `Item: post id ${item.id}`,
    `Target: ${record.target.kind}${record.target.channel ? ` on ${record.target.channel}` : ""}. Attempts: ${record.attempts.length} (1 check + ${Math.max(0, record.attempts.length - 1)} retries).`,
    ""
  ];
  for (const r of record.review) {
    lines.push(`### ${r.title} (${r.checkId} v${r.version})`, "");
    lines.push(`**1. Why it failed:** ${r.whyFailed}`, "");
    lines.push(`**2. Why it can't pass automatically:** ${r.whyNotAutomatic.summary}`);
    for (const t of r.whyNotAutomatic.retries) {
      lines.push(`- Retry ${t.n}: ${t.changed}. Still failed: ${t.stillFailed} Blocker: ${(_a2 = PREFLIGHT_BLOCKER_LABEL[t.blocker]) != null ? _a2 : t.blocker}.`);
    }
    lines.push("", `**3. What it takes to pass:** ${r.whatItTakes.criteria}`);
    if (r.whatItTakes.manualFix) lines.push(`Suggested manual fix: ${r.whatItTakes.manualFix}`);
    lines.push("");
  }
  return lines.join("\n").trim();
}
function readPreflightJob(raw) {
  if (!raw || typeof raw !== "object") return null;
  const j = raw;
  if (j.schema !== 1 || typeof j.key !== "string" || j.status !== "queued" && j.status !== "running") return null;
  return __spreadValues(__spreadProps(__spreadValues({
    schema: 1,
    key: j.key,
    stage: String(j.stage || "draft"),
    status: j.status,
    startedAt: String(j.startedAt || "")
  }, j.leaseUntil ? { leaseUntil: String(j.leaseUntil) } : {}), {
    attempts: Array.isArray(j.attempts) ? j.attempts : [],
    tried: Array.isArray(j.tried) ? j.tried.map(String) : [],
    usedSteps: j.usedSteps && typeof j.usedSteps === "object" ? j.usedSteps : {},
    checks: Array.isArray(j.checks) ? j.checks.map(String) : []
  }), j.reason ? { reason: String(j.reason) } : {});
}
function newPreflightJob(itemId, opts = {}) {
  var _a2, _b;
  const at = ((_a2 = opts.now) != null ? _a2 : /* @__PURE__ */ new Date()).toISOString();
  return __spreadValues({
    schema: 1,
    key: `${itemId}@${at}`,
    stage: (_b = opts.stage) != null ? _b : "draft",
    status: "queued",
    startedAt: at,
    attempts: [],
    tried: [],
    usedSteps: {},
    checks: []
  }, opts.reason ? { reason: opts.reason } : {});
}
function preflightJobWaiting(job, now = /* @__PURE__ */ new Date()) {
  const j = readPreflightJob(job);
  if (!j) return false;
  return !j.leaseUntil || new Date(j.leaseUntil).getTime() <= now.getTime();
}
async function stepPreflightJob(opts) {
  var _a2, _b;
  const now = (_a2 = opts.now) != null ? _a2 : (() => /* @__PURE__ */ new Date());
  const job = __spreadProps(__spreadValues({}, opts.job), { status: "running", attempts: [...opts.job.attempts], tried: [...opts.job.tried], usedSteps: __spreadValues({}, opts.job.usedSteps) });
  let input = opts.input;
  const finish = (pass32) => ({
    job,
    input,
    record: buildPreflightRecord({ registry: opts.registry, target: opts.target, attempts: job.attempts, checks: job.checks, pass: pass32, fingerprint: opts.fingerprint(input), at: now() })
  });
  if (!job.attempts.length) {
    const run = await runPreflight(opts.registry, input, opts.target);
    job.checks = run.checks;
    job.attempts.push({ n: 0, at: now().toISOString(), directives: [], steps: [], failures: run.failures });
    return run.pass ? finish(true) : { job, input, record: null };
  }
  const last = job.attempts[job.attempts.length - 1];
  const max = Math.min((_b = opts.maxRetries) != null ? _b : PREFLIGHT_MAX_RETRIES, PREFLIGHT_MAX_RETRIES);
  if (!last.failures.length) return finish(true);
  const n = job.attempts.length;
  if (n > max) return finish(false);
  const pick3 = nextDirectives(opts.registry, last.failures, n, new Set(job.tried), new Map(Object.entries(job.usedSteps)));
  if (!pick3) return finish(false);
  job.tried.push(pick3.key);
  for (const s of pick3.steps) job.usedSteps[s.checkId] = s.step;
  const attempt = { n, at: now().toISOString(), directives: pick3.directives, steps: pick3.steps, failures: last.failures };
  try {
    const applied = await opts.apply(input, pick3.directives, last.failures, n);
    input = applied.input;
    if (applied.unsupported.length) attempt.unsupported = applied.unsupported.map((u) => __spreadProps(__spreadValues({}, u), { reason: safePreflightText(u.reason, 300) }));
    if (opts.refresh) input = await opts.refresh(input).catch(() => input);
    const run = await runPreflight(opts.registry, input, opts.target);
    job.checks = run.checks;
    attempt.failures = run.failures;
  } catch (err) {
    attempt.error = safePreflightText(err instanceof Error ? err.message : String(err));
  }
  job.attempts.push(attempt);
  if (!attempt.failures.length) return finish(true);
  if (job.attempts.length > max) return finish(false);
  return { job, input, record: null };
}
async function preflightNow(opts) {
  var _a2;
  let job = newPreflightJob(opts.itemId, { stage: opts.stage, now: (_a2 = opts.now) == null ? void 0 : _a2.call(opts) });
  let input = opts.input;
  for (let i = 0; i <= PREFLIGHT_MAX_RETRIES + 1; i++) {
    const out = await stepPreflightJob(__spreadProps(__spreadValues({}, opts), { job, input, maxRetries: opts.retry === false ? 0 : opts.maxRetries }));
    job = out.job;
    input = out.input;
    if (out.record) return { record: out.record, input };
  }
  throw new Error("Preflight did not finish.");
}
async function announcePreflight(notify, item, e) {
  if (!(notify == null ? void 0 : notify.sink)) return;
  const body = e.event === "failed" ? renderPreflightMarkdown(e.record, { id: item.id, title: item.title, url: notify.itemUrl, brand: notify.brandLabel || notify.brand, desk: notify.desk }) : e.event === "passed" ? "Preflight passed." : "";
  try {
    await notify.sink(__spreadValues(__spreadValues({
      brand: notify.brand,
      brandLabel: notify.brandLabel,
      desk: notify.desk,
      itemId: item.id,
      itemTitle: String(item.title || item.id).replace(/\s+/g, " ").slice(0, 80),
      itemUrl: notify.itemUrl || "",
      checkIds: e.record.review.map((r) => r.checkId),
      body,
      event: e.event
    }, e.by ? { by: e.by } : {}), e.reason ? { reason: e.reason } : {}));
  } catch (err) {
    console.error("[preflight] board card failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
  }
}
async function queuePreflightJob(store2, id, opts = {}) {
  var _a2;
  const loaded = await store2.load(id);
  if (!loaded) return null;
  const running = readPreflightJob(loaded.job);
  const now = (_a2 = opts.now) != null ? _a2 : /* @__PURE__ */ new Date();
  if (running && running.leaseUntil && new Date(running.leaseUntil).getTime() > now.getTime()) return running;
  const job = newPreflightJob(id, __spreadProps(__spreadValues({}, opts), { now }));
  await store2.save(id, { input: loaded.input, changed: false, job });
  return job;
}
async function runPreflightJob(id, opts) {
  var _a2, _b, _c;
  const now = (_a2 = opts.now) != null ? _a2 : (() => /* @__PURE__ */ new Date());
  const started = now().getTime();
  const budget = (_b = opts.budgetMs) != null ? _b : 2e5;
  const leaseMs = (_c = opts.leaseMs) != null ? _c : 28e4;
  let steps = 0;
  for (; ; ) {
    const loaded = await opts.store.load(id);
    if (!loaded) return { id, status: "missing", retries: 0, note: "The item is gone." };
    let job = readPreflightJob(loaded.job);
    if (!job) {
      const r = readPreflightRecord(loaded.record);
      return { id, status: r ? r.status : "idle", retries: r ? Math.max(0, r.attempts.length - 1) : 0, note: r ? `Preflight ${r.status}.` : "No preflight queued." };
    }
    const t = now().getTime();
    if (steps === 0 && job.leaseUntil && new Date(job.leaseUntil).getTime() > t) {
      return { id, status: "busy", retries: Math.max(0, job.attempts.length - 1), note: "Another worker is running this preflight." };
    }
    if (steps > 0 && t - started >= budget) {
      await opts.store.save(id, { input: loaded.input, changed: false, job: __spreadProps(__spreadValues({}, job), { status: "queued", leaseUntil: void 0 }) });
      return { id, status: "pending", retries: Math.max(0, job.attempts.length - 1), note: "Paused between retries; the next sweep resumes it." };
    }
    job = __spreadProps(__spreadValues({}, job), { status: "running", leaseUntil: new Date(t + leaseMs).toISOString() });
    await opts.store.save(id, { input: loaded.input, changed: false, job });
    const out = await stepPreflightJob(__spreadProps(__spreadValues({}, opts), { job, input: loaded.input }));
    steps += 1;
    const changed = opts.fingerprint(out.input) !== opts.fingerprint(loaded.input);
    if (!out.record) {
      await opts.store.save(id, { input: out.input, changed, job: __spreadProps(__spreadValues({}, out.job), { leaseUntil: void 0 }) });
      continue;
    }
    const record = out.record;
    await opts.store.save(id, { input: out.input, changed, job: null, record });
    const prior = readPreflightRecord(loaded.record);
    const item = { id, title: loaded.title || id };
    if (record.status === "needs_review") {
      await announcePreflight(opts.notify, item, { event: "failed", record });
      return { id, status: "needs_review", retries: Math.max(0, record.attempts.length - 1), note: `Needs review: ${record.review.map((r) => r.checkId).join(", ")}.` };
    }
    if ((prior == null ? void 0 : prior.status) === "needs_review") await announcePreflight(opts.notify, item, { event: "passed", record: prior, reason: "Passed preflight after a change." });
    if (opts.onPassed) {
      try {
        await opts.onPassed(out.input, record);
      } catch (err) {
        console.error("[preflight] auto-proceed failed", id, err instanceof Error ? err.message.slice(0, 200) : err);
      }
    }
    return { id, status: "passed", retries: Math.max(0, record.attempts.length - 1), note: "Preflight passed." };
  }
}
async function sweepPreflightJobs(ids, opts) {
  var _a2, _b;
  const now = (_a2 = opts.now) != null ? _a2 : (() => /* @__PURE__ */ new Date());
  const started = now().getTime();
  const budget = (_b = opts.budgetMs) != null ? _b : 2e5;
  const out = [];
  for (const id of ids) {
    const left = budget - (now().getTime() - started);
    if (left <= 0) break;
    out.push(await runPreflightJob(id, __spreadProps(__spreadValues({}, opts), { budgetMs: left })));
  }
  return out;
}
function preflightSummary(record, job, fingerprint) {
  const j = readPreflightJob(job);
  const r = readPreflightRecord(record);
  if (j) return { status: j.status, at: j.startedAt, retries: Math.max(0, j.attempts.length - 1), review: [], howToPass: [] };
  if (!r) return { status: "none", retries: 0, review: [], howToPass: [] };
  const stale = Boolean(fingerprint && r.fingerprint && r.fingerprint !== fingerprint);
  return __spreadValues(__spreadValues({
    status: r.status,
    at: r.at,
    retries: Math.max(0, r.attempts.length - 1),
    review: r.review,
    howToPass: r.howToPass
  }, r.override ? { override: { by: r.override.by, at: r.override.at, reason: r.override.reason } } : {}), stale ? { stale } : {});
}
var OVERLAY_PNG_KEY = "hskrg:overlay";
var FIT_PNG_KEY = "hskrg:fit";
var PNG_SIG = [137, 80, 78, 71, 13, 10, 26, 10];
var crcTable = null;
function crc32(bytes) {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c2 = n;
      for (let k = 0; k < 8; k++) c2 = c2 & 1 ? 3988292384 ^ c2 >>> 1 : c2 >>> 1;
      crcTable[n] = c2 >>> 0;
    }
  }
  let c = 4294967295;
  for (const b of bytes) c = crcTable[(c ^ b) & 255] ^ c >>> 8;
  return (c ^ 4294967295) >>> 0;
}
function isPng(buf) {
  return buf.length >= 8 && PNG_SIG.every((b, i) => buf[i] === b);
}
function latin1(text2) {
  const safe = text2.replace(/[^\x20-\x7e]/g, (ch2) => `\\u${ch2.charCodeAt(0).toString(16).padStart(4, "0")}`);
  return Uint8Array.from(safe, (ch2) => ch2.charCodeAt(0));
}
function withPngText(png, key, value) {
  if (!isPng(png)) return png;
  const ihdrLen = png[8] << 24 | png[9] << 16 | png[10] << 8 | png[11];
  const afterIhdr = 8 + 12 + ihdrLen;
  const data = new Uint8Array([...latin1(key), 0, ...latin1(value)]);
  const type = Uint8Array.from("tEXt", (c) => c.charCodeAt(0));
  const chunk = new Uint8Array(12 + data.length);
  const view = new DataView(chunk.buffer);
  view.setUint32(0, data.length);
  chunk.set(type, 4);
  chunk.set(data, 8);
  view.setUint32(8 + data.length, crc32(new Uint8Array([...type, ...data])));
  const out = new Uint8Array(png.length + chunk.length);
  out.set(png.subarray(0, afterIhdr), 0);
  out.set(chunk, afterIhdr);
  out.set(png.subarray(afterIhdr), afterIhdr + chunk.length);
  return out;
}
function readPngText(png, key) {
  if (!isPng(png)) return null;
  let at = 8;
  while (at + 8 <= png.length) {
    const len = (png[at] << 24 | png[at + 1] << 16 | png[at + 2] << 8 | png[at + 3]) >>> 0;
    const type = String.fromCharCode(png[at + 4], png[at + 5], png[at + 6], png[at + 7]);
    if (type === "IDAT" || type === "IEND") return null;
    if (type === "tEXt" && at + 8 + len <= png.length) {
      const body = png.subarray(at + 8, at + 8 + len);
      const zero = body.indexOf(0);
      if (zero > 0 && String.fromCharCode(...body.subarray(0, zero)) === key) {
        return String.fromCharCode(...body.subarray(zero + 1)).replace(/\\u([0-9a-f]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
      }
    }
    at += 12 + len;
  }
  return null;
}
function readStillFit(png) {
  const raw = readPngText(png, FIT_PNG_KEY);
  if (!raw) return null;
  try {
    const j = JSON.parse(raw);
    return { fit: String(j.fit || ""), ratio: j.ratio, screenshot: j.screenshot === true };
  } catch (e) {
    return null;
  }
}
function isScreenshotStill(aiMeta) {
  const meta = aiMeta && typeof aiMeta === "object" ? aiMeta : {};
  return meta.screenshot === true || meta.imageSource === "site" || meta.imageSource === "gallery";
}
var STILL_CROPPED_MESSAGE = "Screenshot is cover-cropped, so part of the page is cut off at the edges. Use Refit to platform canvas (framed on the brand background, nothing cropped) or Replace image.";
var STILL_UNVERIFIED_MESSAGE = "Screenshot has no framing record, so it may be cover-cropped (cut off at the edges). Use Refit to platform canvas or Replace image.";
function stillFramingProblem(input) {
  const meta = input.aiMeta && typeof input.aiMeta === "object" ? input.aiMeta : {};
  const fitRec = meta.imageFit;
  if (fitRec && fitRec.url && fitRec.url === input.imageUrl) return null;
  if (input.mark) return input.mark.screenshot && input.mark.fit === "cover" ? STILL_CROPPED_MESSAGE : null;
  return isScreenshotStill(meta) ? STILL_UNVERIFIED_MESSAGE : null;
}
function imageSizeFromBytes(buf) {
  const u8 = buf;
  const be16 = (i) => u8[i] << 8 | u8[i + 1];
  const be32 = (i) => (u8[i] << 24 >>> 0) + (u8[i + 1] << 16 | u8[i + 2] << 8 | u8[i + 3]);
  const le16 = (i) => u8[i] | u8[i + 1] << 8;
  if (u8.length >= 24 && u8[0] === 137 && u8[1] === 80 && u8[2] === 78 && u8[3] === 71) {
    return { width: be32(16), height: be32(20), mime: "image/png" };
  }
  if (u8.length >= 10 && u8[0] === 71 && u8[1] === 73 && u8[2] === 70) {
    return { width: le16(6), height: le16(8), mime: "image/gif" };
  }
  if (u8.length >= 30 && u8[0] === 82 && u8[1] === 73 && u8[2] === 70 && u8[3] === 70 && u8[8] === 87 && u8[9] === 69) {
    const chunk = String.fromCharCode(u8[12], u8[13], u8[14], u8[15]);
    if (chunk === "VP8X") return { width: 1 + (u8[24] | u8[25] << 8 | u8[26] << 16), height: 1 + (u8[27] | u8[28] << 8 | u8[29] << 16), mime: "image/webp" };
    if (chunk === "VP8 ") return { width: le16(26) & 16383, height: le16(28) & 16383, mime: "image/webp" };
    if (chunk === "VP8L") {
      const b = (i) => u8[21 + i];
      return { width: 1 + ((b(1) & 63) << 8 | b(0)), height: 1 + ((b(3) & 15) << 10 | b(2) << 2 | (b(1) & 192) >> 6), mime: "image/webp" };
    }
    return null;
  }
  if (u8.length >= 4 && u8[0] === 255 && u8[1] === 216) {
    let i = 2;
    while (i + 9 < u8.length) {
      if (u8[i] !== 255) {
        i += 1;
        continue;
      }
      const marker = u8[i + 1];
      if (marker === 216 || marker === 1 || marker >= 208 && marker <= 215) {
        i += 2;
        continue;
      }
      const len = be16(i + 2);
      const sof = marker >= 192 && marker <= 207 && marker !== 196 && marker !== 200 && marker !== 204;
      if (sof) return { width: be16(i + 7), height: be16(i + 5), mime: "image/jpeg" };
      i += 2 + len;
    }
    return null;
  }
  return null;
}
function galleryPickConfirmed(meta) {
  const m = meta && typeof meta === "object" ? meta : {};
  if (m.galleryConfirmed === true) return true;
  const attached = typeof m.imageSourceUrl === "string" ? m.imageSourceUrl.trim() : "";
  return attached.startsWith("https://");
}
var IMAGE_PICKER_HOSTS = ["images.unsplash.com", "plus.unsplash.com", "*.canva.com", "*.r2.dev", "*.public.blob.vercel-storage.com"];
function hostOf(url) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch (e) {
    return "";
  }
}
function hostMatches(host, pattern) {
  const p = pattern.toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  if (!p) return false;
  if (p.startsWith("*.")) return host === p.slice(2) || host.endsWith(p.slice(1));
  return host === p || host === `www.${p}` || `www.${host}` === p;
}
function imageSourceProblem(url, hosts) {
  const u = String(url || "").trim();
  if (!u) return "no image URL";
  if (u.startsWith("/") && !u.startsWith("//")) return "";
  const host = hostOf(u);
  if (!host) return `"${u.slice(0, 80)}" is not a URL`;
  if (!/^https:/i.test(u)) return `${host} is not https`;
  if ([...hosts, ...IMAGE_PICKER_HOSTS].some((h) => hostMatches(host, h))) return "";
  return `${host} is not the brand gallery, the brand's own storage or site, or a picture library`;
}
async function probeImage(url, opts = {}) {
  var _a2, _b;
  const f = (_a2 = opts.fetch) != null ? _a2 : typeof fetch === "function" ? fetch : null;
  if (!f) return {};
  const abs = url.startsWith("/") && !url.startsWith("//") && opts.origin ? `${opts.origin.replace(/\/$/, "")}${url}` : url;
  if (!/^https?:\/\//i.test(abs)) return {};
  const ctl = typeof AbortController === "function" ? new AbortController() : null;
  const timer = ctl ? setTimeout(() => ctl.abort(), (_b = opts.timeoutMs) != null ? _b : 8e3) : null;
  try {
    const res = await f(abs, __spreadValues({ headers: { Range: "bytes=0-65535" }, redirect: "follow" }, ctl ? { signal: ctl.signal } : {}));
    if (!res.ok) return { status: res.status };
    const body = new Uint8Array(await res.arrayBuffer());
    const size = imageSizeFromBytes(body);
    const png = isPng(body);
    return __spreadProps(__spreadValues({
      status: res.status
    }, size ? { width: size.width, height: size.height, mime: size.mime } : {}), {
      overlay: png ? Boolean(readPngText(body, OVERLAY_PNG_KEY)) : null,
      fit: png ? readStillFit(body) : null
    });
  } catch (e) {
    return { status: 0 };
  } finally {
    if (timer) clearTimeout(timer);
  }
}
async function probeImages(urls, opts = {}) {
  var _a2, _b;
  const list = [...new Set(urls.map((u) => String(u || "").trim()).filter(Boolean))].slice(0, (_a2 = opts.max) != null ? _a2 : 12);
  const out = {};
  const queue = [...list];
  const workers = Array.from({ length: Math.min((_b = opts.concurrency) != null ? _b : 4, queue.length) }, async () => {
    while (queue.length) {
      const u = queue.shift();
      out[u] = await probeImage(u, opts);
    }
  });
  await Promise.all(workers);
  return out;
}
function markdownPictures(markdown) {
  const out = [];
  const re = /!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
  let m;
  while (m = re.exec(String(markdown || ""))) out.push({ url: m[2], alt: m[1].trim() });
  return out;
}
function htmlPictures(html) {
  var _a2, _b, _c;
  const out = [];
  const re = /<img\b[^>]*>/gi;
  let m;
  while (m = re.exec(String(html || ""))) {
    const tag = m[0];
    const src = ((_a2 = /\ssrc\s*=\s*["']([^"']+)["']/i.exec(tag)) == null ? void 0 : _a2[1]) || "";
    const alt = ((_b = /\salt\s*=\s*["']([^"']*)["']/i.exec(tag)) == null ? void 0 : _b[1]) || "";
    const w = (_c = /\swidth\s*=\s*["']?(\d+)/i.exec(tag)) == null ? void 0 : _c[1];
    if (!src || w === "1") continue;
    out.push({ url: src, alt: alt.trim() });
  }
  return out;
}
var escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function setMarkdownPictureAlt(markdown, url, alt) {
  const clean2 = alt.replace(/[[\]\n]/g, " ").replace(/\s+/g, " ").trim();
  return String(markdown || "").replace(new RegExp(`!\\[[^\\]]*\\]\\((\\s*<?${escapeRe(url)}>?(?:\\s+"[^"]*")?\\s*)\\)`, "g"), (_m, rest) => `![${clean2}](${rest})`);
}
function dropMarkdownPicture(markdown, url) {
  return String(markdown || "").replace(new RegExp(`[ \\t]*!\\[[^\\]]*\\]\\(\\s*<?${escapeRe(url)}>?(?:\\s+"[^"]*")?\\s*\\)[ \\t]*\\n?`, "g"), "").replace(/\n{3,}/g, "\n\n");
}
function setHtmlPictureAlt(html, url, alt) {
  const clean2 = alt.replace(/["<>]/g, "").replace(/\s+/g, " ").trim();
  return String(html || "").replace(/<img\b[^>]*>/gi, (tag) => {
    if (!new RegExp(`\\ssrc\\s*=\\s*["']${escapeRe(url)}["']`, "i").test(tag)) return tag;
    return /\salt\s*=/i.test(tag) ? tag.replace(/\salt\s*=\s*["'][^"']*["']/i, ` alt="${clean2}"`) : tag.replace(/<img\b/i, `<img alt="${clean2}"`);
  });
}
function dropHtmlPicture(html, url) {
  return String(html || "").replace(/<img\b[^>]*>/gi, (tag) => new RegExp(`\\ssrc\\s*=\\s*["']${escapeRe(url)}["']`, "i").test(tag) ? "" : tag);
}
function altTextFrom(...candidates) {
  for (const c of candidates) {
    const t = String(c || "").replace(/[#*_`>[\]()!]/g, " ").replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
    if (t.length >= 3) return t.length > 120 ? `${t.slice(0, 117).replace(/\s+\S*$/, "")}...` : t;
  }
  return "";
}
var pass = (reason) => ({ pass: true, reason });
var skip = (reason) => ({ pass: true, skipped: true, reason });
function fold(verdicts, none, unmeasured, fail) {
  if (!verdicts.length) return pass(none);
  const bad = verdicts.filter((v) => typeof v.problem === "string" && v.problem !== "");
  if (bad.length) return __spreadValues({ pass: false }, fail(bad));
  if (verdicts.every((v) => v.problem === null || v.problem === void 0)) return skip(unmeasured);
  return pass("Passed.");
}
var joinReasons = (bad) => bad.length === 1 ? String(bad[0].problem) : bad.map((b) => `${b.subject.label}: ${b.problem}`).join(" ");
var imageDirective = (set) => ({ kind: "image", set });
var IMAGE_DIRECTIVE = {
  addCaption: imageDirective({ addCaption: true }),
  refitAddCaption: imageDirective({ refit: "canvas", addCaption: true }),
  generateAddCaption: imageDirective({ source: "generate", addCaption: true }),
  refitFramed: imageDirective({ refit: "framed" }),
  gallery: imageDirective({ source: "gallery" }),
  generateExact: imageDirective({ source: "generate", exactSize: true }),
  refitCanvas: imageDirective({ refit: "canvas" }),
  galleryExact: imageDirective({ source: "gallery", exactSize: true }),
  galleryReplace: imageDirective({ source: "gallery", replace: "unconfirmed" }),
  generateReplace: imageDirective({ source: "generate", exactSize: true, replace: "unconfirmed" }),
  dropUnconfirmed: imageDirective({ drop: "unconfirmed" })
};
var step = (label, directives, blocker) => ({ label, directives, blocker });
var IMAGE_CAPTION_LADDER = [
  step("Add the caption band to the image (alt text from the nearest heading on a blog or newsletter picture)", [IMAGE_DIRECTIVE.addCaption], "missing-generator-option"),
  step("Refit the image to the canvas, then add the caption", [IMAGE_DIRECTIVE.refitAddCaption], "missing-generator-option"),
  step("Make a new image with the caption", [IMAGE_DIRECTIVE.generateAddCaption], "missing-generator-option")
];
var IMAGE_FRAMED_LADDER = [
  step("Refit to the platform canvas, framed", [IMAGE_DIRECTIVE.refitFramed], "source-material"),
  step("Pick another gallery image", [IMAGE_DIRECTIVE.gallery], "missing-asset"),
  step("Make a new image at the exact channel size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
];
var IMAGE_SIZE_LADDER = [
  step("Refit the media to the channel canvas", [IMAGE_DIRECTIVE.refitCanvas], "source-material"),
  step("Pick another gallery image at the channel size", [IMAGE_DIRECTIVE.galleryExact], "missing-asset"),
  step("Make a new image at the exact size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
];
var IMAGE_GALLERY_LADDER = [
  step("Swap the image for a confirmed pick from the brand gallery", [IMAGE_DIRECTIVE.galleryReplace], "missing-asset"),
  step("Make a new image at the exact size (Staff-made images are confirmed)", [IMAGE_DIRECTIVE.generateReplace], "missing-generator-option"),
  step("Drop the unconfirmed image so a person picks one", [IMAGE_DIRECTIVE.dropUnconfirmed], "missing-asset")
];
var appliesTo = (o) => __spreadValues({ kinds: o.kinds }, o.channels ? { channels: o.channels } : {});
function imageCaptionCheck(o) {
  return {
    id: "image.caption-required",
    version: 1,
    title: "Caption on the image",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.caption === "overlay" || s.caption === "alt");
      if (!subjects.length) return pass("Not required here.");
      const verdicts = subjects.map((s) => {
        if (s.caption === "alt") return { subject: s, problem: String(s.alt || "").trim().length >= 3 ? "" : `The ${s.label} has no alt text (its caption for readers and search).` };
        if (s.overlay === null || s.overlay === void 0) return { subject: s, problem: null };
        return { subject: s, problem: s.overlay ? "" : `The ${s.label} has no on-screen caption.` };
      });
      return fold(verdicts, "Not required here.", "Could not read the image marker.", (bad) => ({
        measured: bad.length === 1 ? bad[0].subject.caption === "alt" ? "no alt text" : "no caption" : `${bad.length} images without a caption`,
        limit: bad.every((b) => b.subject.caption === "alt") ? "alt text" : "caption band",
        reason: joinReasons(bad),
        blocker: "missing-asset"
      }));
    },
    howToPass: "Every image that needs a caption has one: the first image of a text+image social post carries our on-screen caption band, and every blog or newsletter picture has alt text of 3 or more characters.",
    manualFix: "Use Add caption on a social post (or pick a gallery image and add the caption to it); on a blog or newsletter picture, write its alt text.",
    ladder: IMAGE_CAPTION_LADDER
  };
}
function imageFramedStillCheck(o) {
  return {
    id: "image.framed-still",
    version: 1,
    title: "Screenshot stills framed, not cropped",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.framed);
      return fold(
        subjects.map((s) => ({ subject: s, problem: s.stillProblem })),
        "Not required here.",
        "Framing not measured.",
        (bad) => ({ measured: "cover-cropped", limit: "framed", reason: joinReasons(bad), blocker: "source-material" })
      );
    },
    howToPass: "A screenshot still is framed on the brand background with nothing cropped.",
    manualFix: "Use Refit to platform canvas (framed) or Replace image.",
    ladder: IMAGE_FRAMED_LADDER
  };
}
function imageExactSizeCheck(o) {
  return {
    id: "image.exact-size",
    version: 1,
    title: "Exact image size and aspect",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.size && s.size.width > 0 && s.size.height > 0);
      const verdicts = subjects.map((s) => {
        if (!s.measured || !(s.measured.width > 0)) return { subject: s, problem: null };
        const ok = s.measured.width === s.size.width && s.measured.height === s.size.height;
        return { subject: s, problem: ok ? "" : `The ${s.label} is ${s.measured.width}x${s.measured.height}; it needs exactly ${s.size.width}x${s.size.height}.` };
      });
      return fold(verdicts, "No image here has a target size.", "Image size not measured.", (bad) => ({
        measured: bad.map((b) => `${b.subject.measured.width}x${b.subject.measured.height}`).join(", "),
        limit: bad.map((b) => `${b.subject.size.width}x${b.subject.size.height}`).join(", "),
        reason: joinReasons(bad),
        blocker: "source-material"
      }));
    },
    howToPass: "Each image is exactly the size its slot needs (for example a blog header 1200x630, LinkedIn 1200x627, Instagram 1080x1350), so nothing is stretched or cropped.",
    manualFix: "Refit the image to the slot canvas, or pick a gallery image already at that size.",
    ladder: IMAGE_SIZE_LADDER
  };
}
function imageGalleryConfirmedCheck(o) {
  return {
    id: "image.gallery-confirmed",
    version: 1,
    title: "Image confirmed from the gallery",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.gallery);
      const verdicts = subjects.map((s) => {
        if (s.confirmed === null || s.confirmed === void 0) return { subject: s, problem: null };
        return { subject: s, problem: s.confirmed ? "" : `The ${s.label} is not confirmed from the gallery${s.confirmProblem ? ` (${s.confirmProblem})` : ""}.` };
      });
      return fold(verdicts, "Not required here.", "Image source not known.", (bad) => ({
        measured: bad.length === 1 ? "unconfirmed" : `${bad.length} unconfirmed images`,
        limit: "gallery pick or confirmed source",
        reason: joinReasons(bad),
        blocker: "missing-asset"
      }));
    },
    howToPass: "Every image was picked from the brand gallery or its Fill suggestion was confirmed by a person, or it comes from a source the desk confirms (the brand's own storage or site, or its picture library), never a file hot-linked from another site.",
    manualFix: "Open the item and use Gallery (or Confirm on the suggested image); on a blog or newsletter, replace the picture with one from the gallery.",
    ladder: IMAGE_GALLERY_LADDER
  };
}
function imagePreflightChecks(o) {
  return [imageCaptionCheck(o), imageFramedStillCheck(o), imageExactSizeCheck(o), imageGalleryConfirmedCheck(o)];
}
var IMAGE_CHECK_IDS = ["image.caption-required", "image.framed-still", "image.exact-size", "image.gallery-confirmed"];
function pictureSubject(pic, facts, rules) {
  var _a2, _b, _c;
  const probed = Boolean(facts && facts.status && facts.status >= 200 && facts.status < 400);
  const problem = rules.hosts ? imageSourceProblem(pic.url, rules.hosts) : "";
  return __spreadValues(__spreadValues(__spreadValues(__spreadValues({
    url: pic.url,
    label: pic.label
  }, rules.caption ? { caption: rules.caption, alt: pic.alt, overlay: (_a2 = facts == null ? void 0 : facts.overlay) != null ? _a2 : null } : {}), rules.framed ? {
    framed: true,
    stillProblem: probed ? (_c = stillFramingProblem({ aiMeta: rules.meta, imageUrl: pic.url, mark: (_b = facts == null ? void 0 : facts.fit) != null ? _b : null })) != null ? _c : "" : null
  } : {}), rules.size ? { size: rules.size, measured: probed && (facts == null ? void 0 : facts.width) && (facts == null ? void 0 : facts.height) ? { width: facts.width, height: facts.height } : null } : {}), rules.hosts ? __spreadValues({ gallery: true, confirmed: !problem }, problem ? { confirmProblem: problem } : {}) : {});
}
function readableWritingText(text2) {
  return String(text2 || "").replace(/<[^>]*>/g, " ").replace(/\bhttps?:\/\/[^\s<>"')\]]+/gi, " ").replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, " ").replace(/\{\{[^}]*\}\}/g, " ");
}
var BAN_EDGE = "[^\\p{L}\\p{N}]";
function banRegExp(p, global) {
  const flags = `${global ? "g" : ""}${/i/.test(p.flags || "") ? "i" : ""}u`;
  return new RegExp(`(^|${BAN_EDGE})(?:${p.source})(?=$|${BAN_EDGE})`, flags);
}
function writingBanFromPatterns(patterns) {
  const list = (patterns || []).filter((p) => p && p.term && p.source);
  const marketingBan = (text2) => {
    const t = readableWritingText(text2);
    const hits = [];
    const seen = /* @__PURE__ */ new Set();
    for (const p of list) {
      if (seen.has(p.term)) continue;
      const m = banRegExp(p, false).exec(t);
      if (!m) continue;
      seen.add(p.term);
      const at = m.index + m[1].length;
      hits.push({ term: p.term, excerpt: t.slice(Math.max(0, at - 30), at + m[0].length - m[1].length + 30).replace(/\s+/g, " ").trim() });
    }
    return hits;
  };
  const SKIP2 = /(<[^>]*>|\bhttps?:\/\/[^\s<>"')\]]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\{\{[^}]*\}\})/gi;
  const marketingBanRewrite = (text2) => {
    const reword = list.filter((p) => typeof p.replace === "string");
    if (!reword.length) return String(text2 || "");
    return String(text2 || "").split(SKIP2).map((part, i) => {
      if (i % 2) return part;
      let out = part;
      for (const p of reword) {
        const inner = new RegExp(`^(?:${p.source})$`, /i/.test(p.flags || "") ? "iu" : "u");
        out = out.replace(banRegExp(p, true), (whole, lead) => lead + whole.slice(lead.length).replace(inner, p.replace));
      }
      return out;
    }).join("").replace(/[ \t]{2,}/g, " ");
  };
  return { marketingBan, marketingBanRewrite };
}
var ESC = /[.*+?^${}()|[\]\\]/g;
function textOf(d2) {
  return [d2.subject, d2.body].filter(Boolean).join("\n");
}
function norm2(s) {
  return String(s || "").replace(/\s+/g, " ").trim().toLowerCase();
}
function excerptAround(text2, index, len) {
  const start = Math.max(0, index - 30);
  return text2.slice(start, index + len + 30).replace(/\s+/g, " ").trim();
}
function findWritingTermHits(text2, terms) {
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of terms || []) {
    const term = String(raw || "").trim();
    if (term.length < 3 || seen.has(term.toLowerCase())) continue;
    const re = new RegExp(`(^|[^\\p{L}\\p{N}-])(${term.replace(ESC, "\\$&").replace(/\s+/g, "\\s+")})(?=$|[^\\p{L}\\p{N}-])`, "iu");
    const m = re.exec(text2);
    if (m) {
      seen.add(term.toLowerCase());
      hits.push({ term, excerpt: excerptAround(text2, m.index + m[1].length, m[2].length) });
    }
  }
  return hits;
}
function voiceDontTerms(donts) {
  const out = [];
  for (const d2 of donts || []) {
    for (const m of String(d2 || "").matchAll(/["“”']([^"“”']{3,40})["“”']/g)) out.push(m[1].trim());
  }
  return [...new Set(out)];
}
var PLURAL = /\b(we|we're|we've|we'll|we'd|our|ours|ourselves|us)\b/gi;
var URLISH = /\]\([^)]*\)|https?:\/\/[^\s<>"')\]]+|\b[\w.-]+@[\w.-]+\.[a-z]{2,}\b/gi;
function maskUrls(text2) {
  return String(text2 || "").replace(URLISH, (m) => " ".repeat(m.length));
}
function findFirstPersonPlural(text2) {
  var _a2;
  const hits = [];
  const src = String(text2 || "");
  for (const m of maskUrls(src).matchAll(PLURAL)) {
    if (m[0] === "US") continue;
    hits.push({ term: m[0], excerpt: excerptAround(src, (_a2 = m.index) != null ? _a2 : 0, m[0].length) });
  }
  return hits;
}
var SINGULAR = {
  "we're": "I'm",
  "we've": "I've",
  "we'll": "I'll",
  "we'd": "I'd",
  "we are": "I am",
  "we were": "I was",
  we: "I",
  our: "my",
  ours: "mine",
  ourselves: "myself",
  us: "me"
};
function toFirstPersonSingular(text2) {
  var _a2;
  const src = String(text2 || "");
  const parts = [];
  let last = 0;
  for (const m of src.matchAll(URLISH)) {
    parts.push(singularOf(src.slice(last, m.index)), m[0]);
    last = ((_a2 = m.index) != null ? _a2 : 0) + m[0].length;
  }
  parts.push(singularOf(src.slice(last)));
  return parts.join("");
}
function singularOf(text2) {
  return String(text2 || "").replace(/\b(we are|we were|we're|we've|we'll|we'd|we|ourselves|ours|our|us)\b/gi, (word, _g, offset, all) => {
    var _a2;
    if (word === "US") return word;
    const lower2 = word.toLowerCase().replace(/\s+/g, " ");
    const next = (_a2 = SINGULAR[lower2]) != null ? _a2 : word;
    const startOfSentence = offset === 0 || /[.!?]\s*$|\n\s*$/.test(all.slice(Math.max(0, offset - 3), offset));
    if (next.startsWith("I")) return next;
    return startOfSentence || word[0] === word[0].toUpperCase() ? next[0].toUpperCase() + next.slice(1) : next;
  });
}
var DASH = /\s*[–—]\s*/g;
function replaceWritingDashes(text2) {
  return String(text2 || "").replace(DASH, ", ");
}
function findUnresolvedMergeTags(text2) {
  return [...new Set([...String(text2 || "").matchAll(/\{\{\s*[^{}]{1,60}\s*\}\}|\{[a-z_]{2,40}\}/gi)].map((m) => m[0]))];
}
function fillMergeTagFallbacks(text2) {
  return String(text2 || "").replace(/\{\{\s*[a-z_.]+\s*\|\s*([^{}]*?)\s*\}\}/gi, "$1").replace(/\{\{\s*[^{}]{1,60}\s*\}\}|\{[a-z_]{2,40}\}/gi, "").replace(/[ \t]{2,}/g, " ").replace(/ ([,.!?])/g, "$1");
}
function dropSentences(text2, match) {
  return String(text2 || "").split("\n").map((line) => {
    if (!line.trim()) return line;
    const parts = line.split(new RegExp("(?<=[.!?])\\s+"));
    const kept = parts.filter((p) => !match(p));
    return kept.length === parts.length ? line : kept.join(" ");
  }).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
function writingLinks(draft) {
  const out = /* @__PURE__ */ new Set();
  for (const m of String(draft.body || "").matchAll(/https?:\/\/[^\s<>"')\]]+/gi)) out.add(m[0].replace(/[.,;:!?]+$/, ""));
  for (const m of String(draft.html || "").matchAll(/href\s*=\s*"(https?:\/\/[^"]+)"/gi)) out.add(m[1]);
  return [...out];
}
function isGoneLink(status) {
  return status === 404 || status === 410;
}
function probeable(url, skip22) {
  if (/unsubscribe|\/unsub|\/track\/|\/t\/c\/|\{\{|%7B%7B/i.test(url)) return false;
  return !skip22.some((s) => s && url.startsWith(s));
}
async function probeWritingLinks(draft, opts = {}) {
  var _a2, _b, _c;
  const f = (_a2 = opts.fetch) != null ? _a2 : typeof fetch === "function" ? fetch : null;
  if (!f) return {};
  const links = writingLinks(draft).filter((u) => probeable(u, opts.skip || [])).slice(0, (_b = opts.max) != null ? _b : 15);
  const broken = [];
  const timeout = (_c = opts.timeoutMs) != null ? _c : 6e3;
  for (const url of links) {
    const go = async (method) => {
      const ctl = typeof AbortController === "function" ? new AbortController() : null;
      const timer = ctl ? setTimeout(() => ctl.abort(), timeout) : null;
      try {
        return (await f(url, __spreadValues({ method, redirect: "follow" }, ctl ? { signal: ctl.signal } : {}))).status;
      } finally {
        if (timer) clearTimeout(timer);
      }
    };
    try {
      let status = await go("HEAD");
      if (status === 405 || status === 501 || status === 400) status = await go("GET");
      if (status === 404 || status === 410 || status >= 500) broken.push({ url, status });
    } catch (err) {
      broken.push({ url, status: err instanceof Error && err.name === "AbortError" ? "timeout" : "unreachable" });
    }
  }
  return { brokenLinks: broken };
}
function writingLinkWarnings(input) {
  var _a2;
  const linked = new Set(writingLinks(input.draft));
  return (((_a2 = input.facts) == null ? void 0 : _a2.brokenLinks) || []).filter((b) => linked.has(b.url) && !isGoneLink(b.status));
}
var d = (kind, set) => ({ kind, set });
var step2 = (label, directives, blocker) => ({ label, directives, blocker });
var WRITING_DIRECTIVE = {
  footer: d("email", { repair: "footer" }),
  headers: d("email", { repair: "unsubscribe-headers" }),
  rebuild: d("email", { repair: "rebuild-footer" }),
  refreshSettings: d("email", { refresh: "settings" }),
  refreshSender: d("email", { refresh: "sender" }),
  senderCompany: d("email", { senderFallback: "company" }),
  refreshSuppression: d("publish", { refresh: "suppression" }),
  skipRecipient: d("publish", { skipRecipient: true }),
  stopRecipient: d("publish", { stopRecipient: true }),
  holdSettings: d("publish", { hold: "settings" }),
  unlink: d("link", { repair: "unlink-gone" }),
  rewrite: (target) => d("text", { repair: "rewrite", target }),
  regenerate: d("text", { repair: "regenerate", strict: true }),
  drop: (target) => d("text", { repair: "drop-sentences", target }),
  dashes: d("text", { repair: "dashes" }),
  firstPerson: d("text", { repair: "first-person-singular" }),
  mergeFallbacks: d("text", { repair: "merge-fallbacks" })
};
var pass2 = (reason = "Passed.") => ({ pass: true, reason });
var WRITING_RECIPIENT_CHECKS = ["writing.suppression"];
function writingPreflightChecks(scope) {
  const appliesTo2 = __spreadValues({ kinds: scope.kinds }, scope.channels ? { channels: scope.channels } : {});
  return [
    {
      id: "writing.suppression",
      version: 1,
      title: "Recipient not suppressed",
      appliesTo: appliesTo2,
      run(i) {
        const r = i.recipient;
        if (!r) return { pass: true, skipped: true, reason: "No recipient at this stage." };
        if (r.suppressed) {
          const why = typeof r.suppressed === "string" ? r.suppressed : "suppressed";
          return { pass: false, measured: why, limit: "not suppressed", reason: `${r.email} is on the suppression list (${why}).`, blocker: "channel-or-brand-rule" };
        }
        if (r.consentRefusal) return { pass: false, measured: "no consent", limit: "consent on file", reason: `${r.email}: ${r.consentRefusal}`, blocker: "channel-or-brand-rule" };
        return pass2();
      },
      howToPass: "The recipient is not unsubscribed, bounced, complained or CRM-blocked, and has the consent basis this list needs.",
      manualFix: "Do not mail this address. If the suppression is wrong, the person has to opt in again.",
      ladder: [
        step2("Re-read the suppression list and CRM before deciding", [WRITING_DIRECTIVE.refreshSuppression], "channel-or-brand-rule"),
        step2("Skip this recipient and move on", [WRITING_DIRECTIVE.skipRecipient], "channel-or-brand-rule"),
        step2("Stop this recipient's sequence", [WRITING_DIRECTIVE.stopRecipient], "channel-or-brand-rule")
      ]
    },
    {
      id: "writing.unsubscribe",
      version: 1,
      title: "Unsubscribe link and header",
      appliesTo: appliesTo2,
      run(i) {
        var _a2, _b;
        if (!((_a2 = i.compliance) == null ? void 0 : _a2.requireFooter)) return pass2("Added at send.");
        const url = String(i.compliance.unsubscribeUrl || "").trim();
        if (!url) return { pass: false, measured: "none", limit: "a signed unsubscribe link", reason: "There is no unsubscribe link for this message (the unsubscribe secret is missing).", blocker: "missing-asset" };
        const inBody = i.draft.body.includes(url) || (i.draft.html || "").includes(url);
        const header = ((_b = Object.entries(i.draft.headers || {}).find(([k]) => k.toLowerCase() === "list-unsubscribe")) == null ? void 0 : _b[1]) || "";
        const missing = [!inBody && "the link in the body", !header.includes(url) && "the List-Unsubscribe header"].filter(Boolean);
        if (!missing.length) return pass2();
        return { pass: false, measured: `missing ${missing.join(" and ")}`, limit: "link in body and List-Unsubscribe header", reason: `The message is missing ${missing.join(" and ")}.`, blocker: "unknown" };
      },
      howToPass: "The body (or html) shows the signed unsubscribe link and the message carries List-Unsubscribe and List-Unsubscribe-Post (one-click).",
      manualFix: "Set the unsubscribe secret on the deploy, then send again; the desk adds the link and headers.",
      ladder: [
        step2("Append the compliance footer and the List-Unsubscribe headers in code", [WRITING_DIRECTIVE.footer, WRITING_DIRECTIVE.headers], "missing-asset"),
        step2("Rebuild the footer and headers (replace any old footer)", [WRITING_DIRECTIVE.rebuild], "missing-asset"),
        step2("Reload the unsubscribe link and settings, then rebuild", [WRITING_DIRECTIVE.refreshSettings, WRITING_DIRECTIVE.rebuild], "missing-asset")
      ]
    },
    {
      id: "writing.postal-address",
      version: 1,
      title: "Postal address in the footer",
      appliesTo: appliesTo2,
      run(i) {
        var _a2;
        if (!((_a2 = i.compliance) == null ? void 0 : _a2.requireFooter)) return pass2("Added at send.");
        const address = String(i.compliance.postalAddress || "").trim();
        if (!address) return { pass: false, measured: "none", limit: "a postal address", reason: "The workspace has no postal address, so the footer cannot carry one.", blocker: "missing-asset" };
        if (norm2(i.draft.body).includes(norm2(address)) || norm2(i.draft.html || "").includes(norm2(address))) return pass2();
        return { pass: false, measured: "not in the message", limit: address, reason: "The postal address is not in the message footer.", blocker: "unknown" };
      },
      howToPass: "The footer shows the sender's physical postal address (CAN-SPAM and CASL).",
      manualFix: "Enter the postal address in the desk settings, then send again.",
      ladder: [
        step2("Append the compliance footer in code", [WRITING_DIRECTIVE.footer], "missing-asset"),
        step2("Reload the postal address from the workspace settings", [WRITING_DIRECTIVE.refreshSettings], "missing-asset"),
        step2("Hold the send until the settings have a postal address", [WRITING_DIRECTIVE.holdSettings], "missing-asset")
      ]
    },
    {
      id: "writing.sender-name",
      version: 1,
      title: "Sender name",
      appliesTo: appliesTo2,
      run(i) {
        var _a2, _b;
        const from = String(i.draft.fromName || ((_a2 = i.compliance) == null ? void 0 : _a2.senderName) || "").trim();
        if (!from) return { pass: false, measured: "none", limit: "a person or brand name", reason: "The message has no sender name.", blocker: "missing-asset" };
        if (from.includes("@")) return { pass: false, measured: from, limit: "a name, not an address", reason: `The sender name is an email address (${from}).`, blocker: "missing-asset" };
        if (((_b = i.compliance) == null ? void 0 : _b.requireFooter) && !String(i.compliance.senderCompany || "").trim()) {
          return { pass: false, measured: "no company", limit: "sender company", reason: "The footer has no sender company name.", blocker: "missing-asset" };
        }
        return pass2();
      },
      howToPass: "The From name is a real person or brand name (not an email address), and the footer names the sending company.",
      manualFix: "Set the mailbox From name and the sender company in the desk settings.",
      ladder: [
        step2("Use the mailbox's From name", [WRITING_DIRECTIVE.refreshSender], "missing-asset"),
        step2("Use the brand's sender company as the From name", [WRITING_DIRECTIVE.senderCompany], "missing-asset"),
        step2("Hold the send until the settings have a sender", [WRITING_DIRECTIVE.holdSettings, WRITING_DIRECTIVE.refreshSender], "missing-asset")
      ]
    },
    {
      id: "writing.links",
      version: 1,
      title: "No gone links",
      appliesTo: appliesTo2,
      run(i) {
        var _a2;
        const broken = (_a2 = i.facts) == null ? void 0 : _a2.brokenLinks;
        if (!broken) return { pass: true, skipped: true, reason: "Links were not probed at this stage." };
        const linked = new Set(writingLinks(i.draft));
        const gone = broken.filter((b) => linked.has(b.url) && isGoneLink(b.status));
        if (!gone.length) {
          const warn = writingLinkWarnings(i);
          return { pass: true, measured: 0, limit: 0, reason: warn.length ? `No link is gone. ${warn.length} did not answer this time (warning only).` : "Every link answered." };
        }
        return {
          pass: false,
          measured: gone.length,
          limit: 0,
          reason: `${gone.length} link${gone.length === 1 ? " is" : "s are"} gone (404 or 410): ${gone.slice(0, 4).map((b) => `${b.url} (${b.status})`).join(", ")}.`,
          blocker: "source-material"
        };
      },
      howToPass: "No link answers 404 or 410 (the page is gone). A 5xx, a timeout or an unreachable host does not fail the check; it is a warning.",
      manualFix: "Replace each gone link with a live page, or remove it and keep the words.",
      ladder: [
        step2("Unlink the gone (404 or 410) links in code (keep the words)", [WRITING_DIRECTIVE.unlink], "source-material"),
        step2("Targeted rewrite of the sentences with gone links", [WRITING_DIRECTIVE.rewrite("links")], "source-material"),
        step2("Drop the sentences that carry a gone link", [WRITING_DIRECTIVE.drop("links")], "source-material")
      ]
    },
    {
      id: "writing.banned-terms",
      version: 1,
      title: "Brand kit banned terms and voice",
      appliesTo: appliesTo2,
      run(i) {
        var _a2, _b, _c;
        const hits = findWritingTermHits(textOf(i.draft), (_a2 = i.brand) == null ? void 0 : _a2.bannedTerms);
        if (!hits.length) return pass2(((_c = (_b = i.brand) == null ? void 0 : _b.bannedTerms) == null ? void 0 : _c.length) ? "No banned term." : "No banned terms for this brand.");
        return {
          pass: false,
          measured: hits.map((h) => h.term).join(", "),
          limit: "none",
          reason: `Banned term${hits.length > 1 ? "s" : ""} from the brand kit: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "No word or phrase on the brand kit's banned list, its quoted voice don'ts, or the house banned phrases appears in the subject or body.",
      manualFix: "Rewrite the sentence without the term.",
      ladder: [
        step2("Drop the sentences that use a banned term (code)", [WRITING_DIRECTIVE.drop("banned-terms")], "source-material"),
        step2("Targeted rewrite of those sentences without the terms", [WRITING_DIRECTIVE.rewrite("banned-terms")], "source-material"),
        step2("Regenerate the copy with the banned list as a hard rule", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    },
    {
      id: "writing.dashes",
      version: 1,
      title: "No em or en dashes",
      appliesTo: appliesTo2,
      run(i) {
        var _a2;
        if (((_a2 = i.brand) == null ? void 0 : _a2.dashes) === false) return pass2("Not a rule here.");
        const n = (textOf(i.draft).match(/[–—]/g) || []).length;
        return n ? { pass: false, measured: n, limit: 0, reason: `${n} em or en dash${n === 1 ? "" : "es"} in the copy (house voice rule).`, blocker: "source-material" } : pass2();
      },
      howToPass: "The subject and body have no em (\u2014) or en (\u2013) dashes.",
      manualFix: "Use a comma or a period instead.",
      ladder: [
        step2("Replace the dashes with commas in code", [WRITING_DIRECTIVE.dashes], "source-material"),
        step2("Targeted rewrite of the sentences with dashes", [WRITING_DIRECTIVE.rewrite("dashes")], "source-material"),
        step2("Drop the sentences that still have dashes", [WRITING_DIRECTIVE.drop("dashes")], "source-material")
      ]
    },
    {
      id: "writing.marketing-ban",
      version: 1,
      title: "Banned names (marketing ban)",
      appliesTo: appliesTo2,
      run(i) {
        var _a2;
        if (!((_a2 = i.brand) == null ? void 0 : _a2.marketingBan)) return pass2("No ban list for this brand.");
        const hits = i.brand.marketingBan([textOf(i.draft), i.draft.html || ""].join("\n"));
        if (!hits.length) return pass2();
        return {
          pass: false,
          measured: hits.map((h) => h.term).join(", "),
          limit: "none",
          reason: `Banned name${hits.length > 1 ? "s" : ""} in the copy: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "No name on the brand's banned-name list (the brand supplies it as marketingBan; the failure reason names each hit) appears anywhere in the subject, body or links.",
      manualFix: "Rewrite the sentence without the name.",
      ladder: [
        step2("Reword the banned wording in code where the brand has a rewording, else drop those sentences (code)", [WRITING_DIRECTIVE.drop("marketing-ban")], "source-material"),
        step2("Targeted rewrite avoiding the banned names", [WRITING_DIRECTIVE.rewrite("marketing-ban")], "source-material"),
        step2("Regenerate the copy with the ban list as a hard rule", [WRITING_DIRECTIVE.regenerate, WRITING_DIRECTIVE.drop("marketing-ban")], "source-material")
      ]
    },
    {
      id: "writing.merge-tags",
      version: 1,
      title: "No unfilled merge tags",
      appliesTo: appliesTo2,
      run(i) {
        if (i.stage !== "send") return pass2("Tags are filled at send.");
        const tags = findUnresolvedMergeTags(textOf(i.draft));
        return tags.length ? { pass: false, measured: tags.join(", "), limit: "none", reason: `Unfilled merge tag${tags.length > 1 ? "s" : ""}: ${tags.join(", ")}.`, blocker: "source-material" } : pass2();
      },
      howToPass: "Every {{tag}} is filled (or has a fallback) before the message is sent.",
      manualFix: "Give the tag a fallback ({{first_name|there}}) or fill the field on the contact.",
      ladder: [
        step2("Use each tag fallback, remove bare tags (code)", [WRITING_DIRECTIVE.mergeFallbacks], "source-material"),
        step2("Targeted rewrite of the sentences with tags", [WRITING_DIRECTIVE.rewrite("merge-tags")], "source-material"),
        step2("Drop the sentences that still have tags", [WRITING_DIRECTIVE.drop("merge-tags")], "source-material")
      ]
    },
    {
      id: "writing.first-person-singular",
      version: 1,
      title: "First person singular (I, never we/our/us)",
      appliesTo: appliesTo2,
      run(i) {
        var _a2;
        if (((_a2 = i.brand) == null ? void 0 : _a2.voice) !== "i") return pass2("Not a rule here.");
        const hits = findFirstPersonPlural(textOf(i.draft));
        if (!hits.length) return pass2();
        return {
          pass: false,
          measured: [...new Set(hits.map((h) => h.term.toLowerCase()))].join(", "),
          limit: "I, my, me",
          reason: `The copy says ${hits.slice(0, 3).map((h) => `"${h.excerpt}"`).join("; ")}. It must be first person singular.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "Copy is first person singular: I, my, me. Never we, our, ours, ourselves or us.",
      manualFix: "Rewrite each we/our/us as I/my/me.",
      ladder: [
        step2("Rewrite we/our/us as I/my/me in code", [WRITING_DIRECTIVE.firstPerson], "source-material"),
        step2("Targeted rewrite of those sentences in first person singular", [WRITING_DIRECTIVE.rewrite("voice")], "source-material"),
        step2("Drop the sentences that still say we, our or us", [WRITING_DIRECTIVE.drop("voice")], "source-material")
      ]
    }
  ];
}
function writingPictures(draft) {
  const seen = /* @__PURE__ */ new Set();
  return [...markdownPictures(draft.body), ...htmlPictures(draft.html || "")].filter((p) => seen.has(p.url) ? false : (seen.add(p.url), true));
}
function writingImageSubjects(input) {
  if (input.stage === "send") return [];
  return writingPictures(input.draft).map(
    (p, i, all) => {
      var _a2, _b, _c, _d;
      return pictureSubject(__spreadProps(__spreadValues({}, p), { label: all.length > 1 ? `picture ${i + 1}` : "picture" }), (_b = (_a2 = input.facts) == null ? void 0 : _a2.images) == null ? void 0 : _b[p.url], {
        caption: "alt",
        framed: true,
        hosts: (_d = (_c = input.brand) == null ? void 0 : _c.imageHosts) != null ? _d : null
      });
    }
  );
}
function writingImageChecks(scope) {
  return imagePreflightChecks(__spreadProps(__spreadValues({ kinds: scope.kinds }, scope.channels ? { channels: scope.channels } : {}), { subjects: writingImageSubjects }));
}
async function probeWritingImages(draft, opts = {}) {
  const urls = writingPictures(draft).map((p) => p.url);
  return urls.length ? probeImages(urls, opts) : {};
}
function writingPreflightRegistry(scope, extra = []) {
  return createPreflightRegistry([...writingPreflightChecks(scope), ...extra]);
}
function writingPreflightFingerprint(draft) {
  return preflightHash(JSON.stringify([String(draft.subject || "").trim(), String(draft.body || "").trim(), String(draft.html || "").trim(), String(draft.fromName || "").trim()]));
}
var unsupported = (directive, reason, blocker = "missing-generator-option") => ({ directive, reason, blocker });
function dropFor(target, input) {
  var _a2;
  switch (target) {
    case "links": {
      const gone = (((_a2 = input.facts) == null ? void 0 : _a2.brokenLinks) || []).filter((b) => isGoneLink(b.status)).map((b) => b.url);
      return (s) => gone.some((u) => s.includes(u));
    }
    case "banned-terms":
      return (s) => {
        var _a3;
        return findWritingTermHits(s, (_a3 = input.brand) == null ? void 0 : _a3.bannedTerms).length > 0;
      };
    case "marketing-ban":
      return (s) => {
        var _a3;
        return Boolean(((_a3 = input.brand) == null ? void 0 : _a3.marketingBan) && input.brand.marketingBan(s).length);
      };
    case "dashes":
      return (s) => /[–—]/.test(s);
    case "merge-tags":
      return (s) => findUnresolvedMergeTags(s).length > 0;
    case "voice":
      return (s) => findFirstPersonPlural(s).length > 0;
    default:
      return () => false;
  }
}
function withoutFooter(body, footer) {
  const f = footer.trim();
  if (!f) return body;
  const at = body.lastIndexOf(f);
  return at >= 0 ? body.slice(0, at).trimEnd() : body;
}
async function applyWritingDirectives(input, directives, failures, hooks = {}, attempt = 1) {
  var _a2, _b, _c, _d, _e, _f;
  let next = __spreadProps(__spreadValues({}, input), { draft: __spreadProps(__spreadValues({}, input.draft), { headers: __spreadValues({}, input.draft.headers || {}) }) });
  const out = [];
  const draft = () => next.draft;
  const setBody = (body) => next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, next.draft), { body }) });
  const writer = directives.filter((x) => x.kind === "text" && (x.set.repair === "rewrite" || x.set.repair === "regenerate"));
  if (writer.length) {
    const regenerate = writer.some((x) => x.set.repair === "regenerate");
    if (!hooks.rewrite) {
      for (const x of writer) out.push(unsupported(x, "This desk has no writer hook for a rewrite, so a person has to edit the copy."));
    } else {
      const res = await hooks.rewrite({
        draft: draft(),
        mode: regenerate ? "regenerate" : "rewrite",
        targets: writer.map((x) => String(x.set.target || "copy")),
        problems: failures.map((f) => f.reason),
        attempt
      });
      if (res) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, next.draft), { subject: res.subject, body: res.body }) });
      else for (const x of writer) out.push(unsupported(x, "The writer gave nothing back.", "unknown"));
    }
  }
  for (const x of directives) {
    const set = x.set;
    if (x.kind === "text") {
      if (set.repair === "dashes") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: replaceWritingDashes(draft().subject), body: replaceWritingDashes(draft().body) }) });
      else if (set.repair === "first-person-singular") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: toFirstPersonSingular(draft().subject), body: toFirstPersonSingular(draft().body) }) });
      else if (set.repair === "merge-fallbacks") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: fillMergeTagFallbacks(draft().subject), body: fillMergeTagFallbacks(draft().body) }) });
      else if (set.repair === "drop-sentences") {
        if (set.target === "marketing-ban" && ((_a2 = next.brand) == null ? void 0 : _a2.marketingBanRewrite)) {
          const reword = next.brand.marketingBanRewrite;
          next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: reword(draft().subject), body: reword(draft().body) }) });
        }
        const match = dropFor(String(set.target || ""), next);
        const footer = hooks.footer && ((_b = next.compliance) == null ? void 0 : _b.requireFooter) ? hooks.footer(next).trim() : "";
        const head = footer ? withoutFooter(draft().body, footer) : draft().body;
        const kept = dropSentences(head, match);
        const min = Number((_c = next.brand) == null ? void 0 : _c.minWordsAfterDrop) || 0;
        const words3 = (t) => readableWritingText(t).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
        const thin = kept !== head && min > 0 && words3(kept) < min;
        if (!kept.trim() && head.trim() || thin) out.push(unsupported(x, "Dropping those sentences would leave almost nothing, so a person has to rewrite it.", "source-material"));
        else setBody(footer && head !== draft().body ? `${kept}
${footer}` : kept);
        if (match(draft().subject)) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: dropSentences(draft().subject, match) || draft().subject }) });
      }
    } else if (x.kind === "image") {
      const pics = writingPictures(draft());
      if (set.addCaption) {
        let body = draft().body;
        let html = draft().html;
        const alt = altTextFrom(draft().subject, draft().title);
        for (const p of pics.filter((q) => q.alt.length < 3)) {
          body = setMarkdownPictureAlt(body, p.url, alt);
          if (html !== void 0) html = setHtmlPictureAlt(html, p.url, alt);
        }
        if (alt) next = __spreadProps(__spreadValues({}, next), { draft: __spreadValues(__spreadProps(__spreadValues({}, draft()), { body }), html !== void 0 ? { html } : {}) });
        else out.push(unsupported(x, "There is no subject to write alt text from.", "source-material"));
      } else if (set.drop === "unconfirmed") {
        const hosts = (_d = next.brand) == null ? void 0 : _d.imageHosts;
        const bad = hosts ? pics.filter((p) => imageSourceProblem(p.url, hosts)) : [];
        let body = draft().body;
        let html = draft().html;
        for (const p of bad) {
          body = dropMarkdownPicture(body, p.url);
          if (html !== void 0) html = dropHtmlPicture(html, p.url);
        }
        next = __spreadProps(__spreadValues({}, next), { draft: __spreadValues(__spreadProps(__spreadValues({}, draft()), { body }), html !== void 0 ? { html } : {}) });
      } else {
        out.push(unsupported(x, "This desk has no image picker or image maker, so a person replaces the picture from the gallery."));
      }
    } else if (x.kind === "link" && set.repair === "unlink-gone") {
      const gone = (((_e = next.facts) == null ? void 0 : _e.brokenLinks) || []).filter((b) => isGoneLink(b.status)).map((b) => b.url);
      let body = draft().body;
      for (const u of gone) body = body.split(u).join("").replace(/\(\s*\)/g, "");
      let html = draft().html;
      if (html) for (const u of gone) html = html.replace(new RegExp(`<a[^>]*href="${u.replace(ESC, "\\$&")}"[^>]*>([\\s\\S]*?)</a>`, "gi"), "$1");
      next = __spreadProps(__spreadValues({}, next), { draft: __spreadValues(__spreadProps(__spreadValues({}, draft()), { body: body.replace(/[ \t]{2,}/g, " ") }), html !== void 0 ? { html } : {}) });
    } else if (x.kind === "email") {
      if (set.repair === "footer" || set.repair === "rebuild-footer") {
        if (!hooks.footer) out.push(unsupported(x, "This desk has no footer builder."));
        else {
          const footer = hooks.footer(next).trim();
          const base = set.repair === "rebuild-footer" ? withoutFooter(draft().body, footer) : draft().body;
          if (footer && !base.includes(footer)) setBody(`${base.trimEnd()}

${footer}`);
          if (set.repair === "rebuild-footer" && hooks.headers) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { headers: __spreadValues(__spreadValues({}, draft().headers || {}), hooks.headers(next)) }) });
        }
      } else if (set.repair === "unsubscribe-headers") {
        if (!hooks.headers) out.push(unsupported(x, "This desk has no List-Unsubscribe header builder."));
        else next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { headers: __spreadValues(__spreadValues({}, draft().headers || {}), hooks.headers(next)) }) });
      } else if (set.refresh === "settings" || set.refresh === "sender") {
        const got = hooks.refresh ? await hooks.refresh(set.refresh, next).catch(() => null) : null;
        if (got) next = __spreadProps(__spreadValues(__spreadValues({}, next), got), { draft: __spreadValues(__spreadValues({}, next.draft), got.draft || {}), compliance: __spreadValues(__spreadValues({}, next.compliance || {}), got.compliance || {}) });
        else out.push(unsupported(x, `Reloading the ${set.refresh} gave nothing new.`, "missing-asset"));
      } else if (set.senderFallback === "company") {
        const company = String(((_f = next.compliance) == null ? void 0 : _f.senderCompany) || "").trim();
        if (company) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { fromName: company }) });
        else out.push(unsupported(x, "The workspace has no sender company either.", "missing-asset"));
      }
    } else if (x.kind === "publish") {
      if (set.refresh === "suppression") {
        const got = hooks.refresh ? await hooks.refresh("suppression", next).catch(() => null) : null;
        if (got == null ? void 0 : got.recipient) next = __spreadProps(__spreadValues({}, next), { recipient: got.recipient });
        else out.push(unsupported(x, "The suppression list still has this address.", "channel-or-brand-rule"));
      } else if (set.hold) {
        out.push(unsupported(x, "Held until the desk settings are complete; nothing in the copy can fix it.", "missing-asset"));
      } else {
        out.push(unsupported(x, "The send path skips this recipient; nothing in the copy can change that.", "channel-or-brand-rule"));
      }
    }
  }
  if (hooks.facts && JSON.stringify(writingLinks(draft())) !== JSON.stringify(writingLinks(input.draft))) {
    const facts = await hooks.facts(draft()).catch(() => null);
    if (facts) next = __spreadProps(__spreadValues({}, next), { facts });
  }
  return { input: next, unsupported: out };
}
var WRITING_JOBS_TABLE = "staff_preflight_jobs";
var WRITING_JOBS_SQL = `create table if not exists staff_preflight_jobs (
  id text primary key,
  desk text not null,
  title text not null default '',
  origin text not null default '',
  draft jsonb not null,
  job jsonb,
  record jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists staff_preflight_jobs_waiting on staff_preflight_jobs (desk, updated_at) where job is not null;`;
var readyCache = /* @__PURE__ */ new WeakMap();
async function writingJobsReady(db) {
  var _a2;
  const hit = readyCache.get(db);
  if (hit && Date.now() - hit.at < 3e5) return hit.ok;
  let ok = false;
  try {
    const r = await db.query(`select to_regclass('public.${WRITING_JOBS_TABLE}') is not null as ok`);
    ok = Boolean((_a2 = r.rows[0]) == null ? void 0 : _a2.ok);
  } catch (e) {
    ok = false;
  }
  readyCache.set(db, { at: Date.now(), ok });
  return ok;
}
function writingOrigin(draft) {
  return preflightHash(JSON.stringify([String(draft.subject || "").trim(), String(draft.body || "").trim(), String(draft.html || "").trim()]));
}
function parseJson(v) {
  if (typeof v !== "string") return v != null ? v : null;
  try {
    return JSON.parse(v);
  } catch (e) {
    return null;
  }
}
async function loadRow(db, id) {
  const r = await db.query(`select id, desk, title, origin, draft, job, record from ${WRITING_JOBS_TABLE} where id = $1`, [id]);
  const row2 = r.rows[0];
  if (!row2) return null;
  return {
    id: String(row2.id),
    desk: String(row2.desk),
    title: String(row2.title || ""),
    origin: String(row2.origin || ""),
    draft: parseJson(row2.draft),
    job: parseJson(row2.job),
    record: parseJson(row2.record)
  };
}
async function queueWritingJob(db, item, opts = {}) {
  var _a2;
  if (!await writingJobsReady(db)) return { id: item.id, queued: false, why: "not-ready" };
  const now = (_a2 = opts.now) != null ? _a2 : /* @__PURE__ */ new Date();
  const origin = writingOrigin(item.draft);
  const prior = await loadRow(db, item.id);
  if (prior) {
    const running = readPreflightJob(prior.job);
    if (running && running.leaseUntil && new Date(running.leaseUntil).getTime() > now.getTime()) return { id: item.id, queued: false, why: "running" };
    if (running && prior.origin === origin) return { id: item.id, queued: false, why: "running" };
    const rec = readPreflightRecord(prior.record);
    if (!running && rec && prior.origin === origin) return { id: item.id, queued: false, why: rec.status === "passed" ? "same-copy-passed" : "same-copy-reviewed" };
  }
  const job = newPreflightJob(item.id, { stage: "approve", reason: opts.reason, now });
  await db.query(
    `insert into ${WRITING_JOBS_TABLE} (id, desk, title, origin, draft, job, record, updated_at)
     values ($1, $2, $3, $4, $5::jsonb, $6::jsonb, null, now())
     on conflict (id) do update set desk = excluded.desk, title = excluded.title, origin = excluded.origin,
       draft = excluded.draft, job = excluded.job, record = null, updated_at = now()`,
    [item.id, item.desk, item.title.slice(0, 200), origin, JSON.stringify(item.draft), JSON.stringify(job)]
  );
  return { id: item.id, queued: true, why: "queued" };
}
async function waitingWritingJobs(db, desk, opts = {}) {
  var _a2, _b;
  if (!await writingJobsReady(db)) return [];
  const now = ((_a2 = opts.now) != null ? _a2 : /* @__PURE__ */ new Date()).toISOString();
  const r = await db.query(
    `select id from ${WRITING_JOBS_TABLE}
      where desk = $1 and job is not null
        and (job->>'leaseUntil' is null or (job->>'leaseUntil')::timestamptz <= $2::timestamptz)
      order by updated_at asc limit $3`,
    [desk, now, (_b = opts.limit) != null ? _b : 50]
  );
  return r.rows.map((x) => String(x.id));
}
async function readWritingJob(db, id) {
  if (!await writingJobsReady(db)) return null;
  const row2 = await loadRow(db, id);
  return row2 ? { draft: row2.draft, job: readPreflightJob(row2.job), record: readPreflightRecord(row2.record), origin: row2.origin } : null;
}
function storeFor(db, brand) {
  return {
    load: async (id) => {
      const row2 = await loadRow(db, id);
      if (!row2) return null;
      return {
        input: { stage: "approve", draft: row2.draft, compliance: { requireFooter: false }, brand },
        job: row2.job,
        record: row2.record,
        title: row2.title
      };
    },
    save: async (id, u) => {
      await db.query(
        `update ${WRITING_JOBS_TABLE} set draft = $2::jsonb, job = $3::jsonb, record = coalesce($4::jsonb, record), updated_at = now() where id = $1`,
        [id, JSON.stringify(u.input.draft), u.job ? JSON.stringify(u.job) : null, u.record ? JSON.stringify(u.record) : null]
      );
    }
  };
}
async function runWritingJobs(db, ids, opts) {
  var _a2, _b;
  if (!ids.length || !await writingJobsReady(db)) return [];
  const now = (_a2 = opts.now) != null ? _a2 : (() => /* @__PURE__ */ new Date());
  const started = now().getTime();
  const budget = (_b = opts.budgetMs) != null ? _b : 2e5;
  const hooks = __spreadValues({ rewrite: opts.rewrite }, opts.fetch ? { facts: (d2) => probeWritingLinks(d2, { fetch: opts.fetch }) } : {});
  const out = [];
  for (const id of ids) {
    const left = budget - (now().getTime() - started);
    if (left <= 0) break;
    try {
      const row2 = await loadRow(db, id);
      const origin = (row2 == null ? void 0 : row2.origin) || "";
      const result3 = await runPreflightJob(id, {
        store: storeFor(db, opts.brand),
        registry: opts.registry,
        target: opts.target,
        apply: (i, d2, f, n) => applyWritingDirectives(i, d2, f, hooks, n),
        fingerprint: (i) => writingPreflightFingerprint(i.draft),
        refresh: opts.fetch ? async (i) => __spreadProps(__spreadValues({}, i), { facts: await probeWritingLinks(i.draft, { fetch: opts.fetch }) }) : void 0,
        notify: typeof opts.notify === "function" ? opts.notify(id) : opts.notify,
        onPassed: opts.writeBack ? async (input) => {
          const wrote = await opts.writeBack(id, input.draft, origin);
          if (!wrote) console.info("[preflight] writer job passed, desk copy changed since; not written back", id);
        } : void 0,
        budgetMs: left,
        leaseMs: opts.leaseMs,
        now
      });
      out.push(result3);
    } catch (err) {
      console.error("[preflight] writer job failed", id, err instanceof Error ? err.message.slice(0, 200) : err);
      out.push({ id, status: "pending", retries: 0, note: "The run errored; the next sweep tries again." });
    }
  }
  return out;
}
async function sweepWritingJobs(db, desk, opts) {
  var _a2;
  const ids = await waitingWritingJobs(db, desk, { now: (_a2 = opts.now) == null ? void 0 : _a2.call(opts) });
  return { waiting: ids.length, results: await runWritingJobs(db, ids, opts) };
}
function writingRewriteLines(req) {
  const head = req.mode === "regenerate" ? "Preflight retry: write this email again from scratch with the same purpose, and fix every problem below." : "Preflight retry: keep this email as close to the seed as you can, and change only what fixes the problems below.";
  return [
    head,
    ...req.problems.slice(0, 8).map((p) => `Problem: ${p}`),
    "Keep every {{merge_tag}} exactly as written. Never use em or en dashes. Never add a link that is not in the seed."
  ];
}
function memoryWritingJobsDb(opts = {}) {
  const rows = /* @__PURE__ */ new Map();
  let tick = 0;
  const parse = (v) => typeof v === "string" ? JSON.parse(v) : v;
  const leaseOf = (job) => job && typeof job === "object" ? job.leaseUntil : void 0;
  return {
    rows,
    async query(text2, params = []) {
      const sql = text2.replace(/\s+/g, " ").trim();
      if (sql.startsWith("select to_regclass")) return { rows: [{ ok: opts.ready !== false }] };
      if (sql.startsWith("select id, desk, title, origin, draft, job, record")) {
        const r = rows.get(String(params[0]));
        return { rows: r ? [__spreadValues({}, r)] : [] };
      }
      if (sql.startsWith(`insert into ${WRITING_JOBS_TABLE}`)) {
        const [id, desk, title, origin, draft, job] = params;
        rows.set(id, { id, desk, title, origin, draft: parse(draft), job: parse(job), record: null, updated_at: ++tick });
        return { rows: [] };
      }
      if (sql.startsWith(`update ${WRITING_JOBS_TABLE} set draft`)) {
        const r = rows.get(String(params[0]));
        if (!r) return { rows: [] };
        r.draft = parse(params[1]);
        r.job = params[2] === null ? null : parse(params[2]);
        if (params[3] !== null) r.record = parse(params[3]);
        r.updated_at = ++tick;
        return { rows: [] };
      }
      if (sql.startsWith(`select id from ${WRITING_JOBS_TABLE}`)) {
        const now = Date.parse(String(params[1]));
        return {
          rows: [...rows.values()].filter((r) => r.desk === params[0] && r.job && (!leaseOf(r.job) || Date.parse(String(leaseOf(r.job))) <= now)).sort((a, b) => Number(a.updated_at) - Number(b.updated_at)).slice(0, Number(params[2]) || 50).map((r) => ({ id: r.id }))
        };
      }
      throw new Error(`memoryWritingJobsDb: unexpected statement: ${sql.slice(0, 80)}`);
    }
  };
}
var PREFLIGHT_GROUPS = ["Copy", "Media", "Channel rules", "Schedule", "Brand voice", "Compliance"];
var GROUP_BY_ID = {
  "text.banned-words": "Brand voice",
  "text.brand-fit": "Brand voice",
  "text.marketing-ban": "Brand voice",
  "text.emoji-policy": "Brand voice",
  "text.word-frequency": "Brand voice",
  "writing.banned-terms": "Brand voice",
  "writing.marketing-ban": "Brand voice",
  "writing.first-person-singular": "Brand voice",
  "writing.dashes": "Brand voice",
  "writing.suppression": "Compliance",
  "writing.unsubscribe": "Compliance",
  "writing.postal-address": "Compliance",
  "writing.sender-name": "Compliance",
  "link.valid-utm": "Channel rules",
  "post.code-fix-keeps-body": "Copy",
  "preflight.target-matches-post": "Media"
};
var GROUP_BY_PREFIX = [
  [/^(text|writing|copy|blog|email|newsletter|seo|page)\./, "Copy"],
  [/^(image|media|video|thumbnail|creative)\./, "Media"],
  [/^(channel|post|link|publish|format)\./, "Channel rules"],
  [/^(schedule|cadence|pacing|month)\./, "Schedule"],
  [/^(voice|brand|kit|tone)\./, "Brand voice"],
  [/^(claims|compliance|legal|consent|privacy)\./, "Compliance"]
];
function preflightGroupOf(check) {
  if (check.group && PREFLIGHT_GROUPS.includes(check.group)) return check.group;
  if (GROUP_BY_ID[check.id]) return GROUP_BY_ID[check.id];
  for (const [re, g] of GROUP_BY_PREFIX) if (re.test(check.id)) return g;
  return null;
}
function preflightCatalog(registry2) {
  const checks = Array.isArray(registry2) ? registry2 : registry2.all();
  return checks.map((c) => {
    var _a2, _b;
    return __spreadProps(__spreadValues({
      id: c.id,
      version: c.version,
      title: c.title,
      group: (_a2 = preflightGroupOf(c)) != null ? _a2 : "Channel rules",
      howToPass: c.howToPass,
      manualFix: c.manualFix,
      kinds: [...c.appliesTo.kinds]
    }, ((_b = c.appliesTo.channels) == null ? void 0 : _b.length) ? { channels: [...c.appliesTo.channels] } : {}), {
      ladder: c.ladder.map((s) => s.label)
    });
  });
}
function catalogEntryApplies(entry, kind, channel) {
  var _a2;
  const ch2 = String(channel || "").toLowerCase();
  return entry.kinds.includes(kind) && (!((_a2 = entry.channels) == null ? void 0 : _a2.length) || Boolean(ch2) && entry.channels.includes(ch2));
}
function lastFailures(record) {
  const last = record.attempts[record.attempts.length - 1];
  return new Map(((last == null ? void 0 : last.failures) || []).map((f) => [f.checkId, f]));
}
function ranIds(record) {
  return new Set(record.checks.map((c) => c.replace(/@\d+$/, "")));
}
function preflightRetryHistory(record, checkId) {
  if (!record) return [];
  const out = [];
  for (const a of record.attempts) {
    if (a.n < 1) continue;
    for (const s of a.steps.filter((x) => x.checkId === checkId)) {
      const still = a.failures.find((f) => f.checkId === checkId);
      out.push(__spreadValues({ n: a.n, changed: s.label, outcome: still ? "failed" : "fixed" }, still ? { reason: still.reason } : {}));
    }
  }
  for (const s of record.skipped || []) {
    if (s.checkId === checkId) out.push({ n: s.step, changed: s.label, outcome: "skipped", reason: s.reason });
  }
  return out.sort((a, b) => a.n - b.n);
}
function buildPreflightChecklist(input) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i;
  const record = input.record || null;
  const fresh = record && !input.recordStale ? record : null;
  const fails = record ? lastFailures(record) : /* @__PURE__ */ new Map();
  const ran = record ? ranIds(record) : /* @__PURE__ */ new Set();
  const rows = [];
  for (const e of input.catalog) {
    const applies = catalogEntryApplies(e, input.kind, input.channel);
    const base = {
      id: e.id,
      version: e.version,
      title: e.title,
      group: e.group,
      howToPass: e.howToPass,
      manualFix: e.manualFix,
      retries: preflightRetryHistory(record, e.id)
    };
    if (!applies) {
      if (input.includeNotApplicable) {
        rows.push(__spreadProps(__spreadValues({}, base), { state: "not_applicable", source: "none", measured: null, limit: null, reason: `Does not apply to this ${kindWords(input.kind)}${input.channel ? ` on ${input.channel}` : ""}.` }));
      }
      continue;
    }
    const f = fails.get(e.id);
    if (fresh && ran.has(e.id) && !((record == null ? void 0 : record.override) && f)) {
      rows.push(
        f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." })
      );
      continue;
    }
    if (fresh && f && (record == null ? void 0 : record.override)) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: f.measured, limit: f.limit, reason: `Passed by an owner: ${record.override.reason}` }));
      continue;
    }
    const l = (_a2 = input.live) == null ? void 0 : _a2[e.id];
    if (l && !l.skipped) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: l.pass ? "pass" : "fail", source: "live", measured: (_b = l.measured) != null ? _b : null, limit: (_c = l.limit) != null ? _c : null, reason: l.reason || (l.pass ? "OK" : `${e.title} failed.`) }));
      continue;
    }
    if (record && !fresh && f) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: "fail", source: "stale-record", measured: f.measured, limit: f.limit, reason: `Last preflight: ${f.reason} Run preflight again after your change.` }));
      continue;
    }
    rows.push(__spreadProps(__spreadValues({}, base), {
      state: "pending",
      source: "none",
      measured: (_d = l == null ? void 0 : l.measured) != null ? _d : null,
      limit: (_e = l == null ? void 0 : l.limit) != null ? _e : null,
      reason: (l == null ? void 0 : l.skipped) ? `Not measured yet: ${l.reason}` : "Not checked yet. Preflight runs it on save, Approve and Publish."
    }));
  }
  if (record && input.includeRecordOnly !== false) {
    const known = new Set(input.catalog.map((e) => e.id));
    for (const id of ran) {
      if (known.has(id)) continue;
      const f = fails.get(id);
      const review = record.review.find((r) => r.checkId === id);
      const version = Number((_f = record.checks.find((c) => c.replace(/@\d+$/, "") === id)) == null ? void 0 : _f.split("@")[1]) || 1;
      const title = (f == null ? void 0 : f.title) || (review == null ? void 0 : review.title) || id;
      const base = { id, version, title, group: (_g = preflightGroupOf({ id })) != null ? _g : "Brand voice", howToPass: (review == null ? void 0 : review.whatItTakes.criteria) || (f ? f.reason : "A brand rule; passed preflight."), manualFix: (review == null ? void 0 : review.whatItTakes.manualFix) || "", retries: preflightRetryHistory(record, id) };
      if (!fresh) rows.push(__spreadProps(__spreadValues({}, base), { state: f ? "fail" : "pending", source: f ? "stale-record" : "none", measured: (_h = f == null ? void 0 : f.measured) != null ? _h : null, limit: (_i = f == null ? void 0 : f.limit) != null ? _i : null, reason: f ? `Last preflight: ${f.reason} Run preflight again after your change.` : "Not checked yet. Preflight runs it on save, Approve and Publish." }));
      else if (f && record.override) rows.push(__spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: f.measured, limit: f.limit, reason: `Passed by an owner: ${record.override.reason}` }));
      else rows.push(f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." }));
    }
  }
  return rows;
}
function kindWords(kind) {
  return kind === "post-text" ? "text post" : kind === "brand-kit" ? "brand kit" : kind;
}
function preflightChecklistSummary(rows) {
  const applicable = rows.filter((r) => r.state !== "not_applicable");
  const passed = applicable.filter((r) => r.state === "pass").length;
  const failed = applicable.filter((r) => r.state === "fail").length;
  const pending = applicable.filter((r) => r.state === "pending").length;
  const parts = [`${passed}/${applicable.length} passed`];
  if (failed) parts.push(`${failed} ${failed === 1 ? "needs" : "need"} fix`);
  if (pending) parts.push(`${pending} not checked yet`);
  return { total: applicable.length, passed, failed, pending, notApplicable: rows.length - applicable.length, line: parts.join(" \xB7 ") };
}
function groupPreflightRows(rows) {
  const rank = { fail: 0, pending: 1, pass: 2, not_applicable: 3 };
  return PREFLIGHT_GROUPS.map((group) => ({
    group,
    rows: rows.filter((r) => r.group === group).sort((a, b) => rank[a.state] - rank[b.state])
  })).filter((g) => g.rows.length);
}
async function evaluatePreflightChecks(registry2, input, target) {
  const out = {};
  for (const c of registry2.forTarget(target.kind, target.channel)) {
    try {
      out[c.id] = await c.run(input);
    } catch (err) {
      out[c.id] = { pass: false, reason: `The check itself errored: ${String(err instanceof Error ? err.message : err).slice(0, 200)}`, blocker: "unknown" };
    }
  }
  return out;
}
function measuredVsLimit(row2) {
  const m = row2.measured;
  const l = row2.limit;
  const has = (v) => v !== null && v !== void 0 && v !== "";
  if (!has(m) && !has(l)) return "";
  if (typeof m === "boolean") return has(l) ? `${m ? "yes" : "no"} (needs ${l})` : m ? "yes" : "no";
  if (typeof m === "number" && typeof l === "number") return `${m} / ${l}`;
  if (has(m) && has(l)) return `${m} (limit ${l})`;
  return has(m) ? `measured ${m}` : `limit ${l}`;
}
function checklistReadinessProblems(checks) {
  const out = [];
  for (const c of checks) {
    const where = c.id || "(no id)";
    const title = String(c.title || "").trim();
    const how = String(c.howToPass || "").trim();
    if (!title) out.push(`${where}: no title.`);
    else if (title.length > 70) out.push(`${where}: title is ${title.length} characters (70 or fewer reads on a desk).`);
    if (how.length < 12) out.push(`${where}: howToPass is missing or too short to tell someone how to pass.`);
    if (!String(c.manualFix || "").trim()) out.push(`${where}: no manualFix.`);
    if (!preflightGroupOf(c)) out.push(`${where}: no checklist group (set group or use a known id prefix).`);
    for (const [field, text2] of [["title", title], ["howToPass", how]]) {
      if (/\b[a-z]+\.[a-z]+-[a-z-]+\b/.test(text2)) out.push(`${where}: ${field} names a check id; say it in plain words.`);
      if (/\b[a-z]+[A-Z][a-zA-Z]*\(|\$\{|\bundefined\b|\bnull\b/.test(text2)) out.push(`${where}: ${field} has code in it; say it in plain words.`);
    }
  }
  return out;
}
function catalogRequirements(catalog, kind, channel) {
  const rows = catalog.filter((e) => catalogEntryApplies(e, kind, channel));
  return PREFLIGHT_GROUPS.flatMap((g) => rows.filter((e) => e.group === g).map((e) => ({ group: g, text: `${e.title}: ${e.howToPass}` })));
}
async function preflightFixGaps(opts) {
  var _a2, _b, _c, _d, _e;
  const supported = opts.supported || (() => true);
  let input = opts.input;
  const failing = async () => {
    const res = await evaluatePreflightChecks(opts.registry, input, opts.target(input));
    return Object.entries(res).filter(
      ([id, r]) => {
        var _a3, _b2;
        return !r.pass && !r.skipped && (!((_a3 = opts.only) == null ? void 0 : _a3.length) || opts.only.includes(id)) && !((_b2 = opts.skip) == null ? void 0 : _b2.includes(id));
      }
    );
  };
  let now = await failing();
  const start = new Set(now.map(([id]) => id));
  const next = /* @__PURE__ */ new Map();
  const applied = [];
  for (let round2 = 1; round2 <= ((_a2 = opts.rounds) != null ? _a2 : 3) && now.length; round2++) {
    const directives = [];
    const failures = [];
    for (const [id, r] of now) {
      const check = opts.registry.get(id);
      if (!check) continue;
      let k = (_b = next.get(id)) != null ? _b : 0;
      while (k < check.ladder.length) {
        const step3 = check.ladder[k++];
        if (step3.directives.every(supported)) {
          directives.push(...step3.directives);
          applied.push(step3.label);
          break;
        }
      }
      next.set(id, k);
      failures.push({ checkId: id, version: check.version, title: check.title, measured: (_c = r.measured) != null ? _c : null, limit: (_d = r.limit) != null ? _d : null, reason: r.reason, blocker: (_e = r.blocker) != null ? _e : check.ladder[0].blocker });
    }
    if (!directives.length) break;
    const out = await opts.apply(input, directives, failures, round2);
    input = out.input;
    now = await failing();
  }
  const still = new Set(now.map(([id]) => id));
  return {
    input,
    applied: [...new Set(applied)],
    fixed: [...start].filter((id) => !still.has(id)),
    remaining: now.map(([id, r]) => {
      var _a3, _b2;
      return { id, title: ((_a3 = opts.registry.get(id)) == null ? void 0 : _a3.title) || id, reason: r.reason, howToPass: ((_b2 = opts.registry.get(id)) == null ? void 0 : _b2.howToPass) || "" };
    })
  };
}
function writingDirectiveSupported(d2, hooks = {}) {
  const s = d2.set;
  if (d2.kind === "text") return s.repair === "rewrite" || s.repair === "regenerate" ? Boolean(hooks.rewrite) : true;
  if (d2.kind === "image") return Boolean(s.addCaption || s.drop === "unconfirmed");
  if (d2.kind === "link") return s.repair === "unlink-gone";
  if (d2.kind === "email") {
    if (s.repair === "footer" || s.repair === "rebuild-footer") return Boolean(hooks.footer);
    if (s.repair === "unsubscribe-headers") return Boolean(hooks.headers);
    if (s.refresh) return Boolean(hooks.refresh);
    return s.senderFallback === "company";
  }
  return false;
}
async function writingFixGaps(opts) {
  var _a2, _b;
  const hooks = opts.hooks || {};
  const out = await preflightFixGaps({
    registry: opts.registry,
    input: opts.input,
    target: () => opts.target,
    supported: (d2) => writingDirectiveSupported(d2, hooks),
    apply: (i, d2, f, n) => applyWritingDirectives(i, d2, f, hooks, n),
    only: opts.only,
    skip: ["writing.suppression"]
  });
  const before = opts.input.draft;
  const after = out.input.draft;
  const changes = {};
  for (const k of ["subject", "body", "fromName", "html"]) if (((_a2 = after[k]) != null ? _a2 : "") !== ((_b = before[k]) != null ? _b : "")) changes[k] = after[k];
  return __spreadProps(__spreadValues({}, out), { changes });
}

// src/image-overlay.ts
var OVERLAY_TEXT_MAX = 48;
function postOverlayText(overlayText, fallback) {
  const pick3 = (raw) => {
    const text2 = String(raw || "").replace(/https?:\/\/\S+/g, "").replace(/#[\p{L}\p{N}_]+/gu, "").replace(/\s+/g, " ").trim();
    if (!text2) return "";
    const first = text2.split(new RegExp("(?<=[.!?])\\s"))[0] || text2;
    if (first.length <= OVERLAY_TEXT_MAX) return first.replace(/[.,;:]+$/, "");
    const words3 = first.split(" ");
    let out = "";
    for (const w of words3) {
      if ((out ? `${out} ${w}` : w).length > OVERLAY_TEXT_MAX) break;
      out = out ? `${out} ${w}` : w;
    }
    return (out || first.slice(0, OVERLAY_TEXT_MAX)).replace(/[.,;:!?-]+$/, "");
  };
  return pick3(overlayText) || pick3(fallback);
}
function isTextImagePost(post) {
  const fmt = String(post.format || "");
  if (String(post.videoUrl || "").trim()) return false;
  if (["video", "short", "reel", "long"].includes(fmt)) return false;
  return (post.imageUrls || []).some((u) => String(u || "").trim());
}
function imageOverlayFromMeta(aiMeta, imageUrl) {
  var _a2, _b;
  const meta = aiMeta && typeof aiMeta === "object" ? aiMeta : {};
  if (meta.imageOverlayConfirmed === true) return true;
  const url = String(imageUrl || "").trim();
  const stamp2 = meta.imageOverlay;
  if (stamp2 && typeof stamp2 === "object" && stamp2.text && url && stamp2.url === url) return true;
  const post = meta.post;
  if (meta.imageSource === "ai" && ((_a2 = post == null ? void 0 : post.visual) == null ? void 0 : _a2.type) !== "video" && String(((_b = post == null ? void 0 : post.visual) == null ? void 0 : _b.overlayText) || "").trim()) return true;
  return null;
}
var IMAGE_OVERLAY_MESSAGE = "Image has no on-screen caption text. Use New image (site or gallery) so the headline band is added, or pick an image that already shows the caption.";
var IMAGE_OVERLAY_WARNING = "No on-screen caption: add one when Add caption is available.";

// src/video-shake-policy.ts
var VIDEO_SHAKE_MAX_PX = 0.5;
function videoShakeMessage(shake) {
  return `Video looks shaky (frame jitter ${shake.score.toFixed(2)} px, limit ${VIDEO_SHAKE_MAX_PX}). Generate the video again.`;
}
function videoShakeFor(aiMeta, videoUrl) {
  const raw = aiMeta && typeof aiMeta === "object" ? aiMeta.videoShake : null;
  if (!raw || typeof raw !== "object") return null;
  const s = raw;
  if (typeof s.score !== "number" || !Number.isFinite(s.score)) return null;
  const url = String(videoUrl || "").trim();
  if (!url || String(s.videoUrl || "") !== url) return null;
  return {
    method: "frame-shift-v1",
    score: s.score,
    p95: typeof s.p95 === "number" ? s.p95 : s.score,
    pairs: typeof s.pairs === "number" ? s.pairs : 0,
    shaky: s.score > VIDEO_SHAKE_MAX_PX,
    at: typeof s.at === "string" ? s.at : void 0,
    videoUrl: url
  };
}

// src/pre-publish.ts
function socialFixFieldFor(message) {
  const m = message.toLowerCase();
  if (m.includes("youtube title") || m === "youtube needs a title.") return "title";
  if (m.includes("thumbnail")) return "thumbnail";
  if (m.includes("publishing is not available")) return "channel";
  if (m.includes("does not support") || m.includes("post as a reel")) return "format";
  if (m.includes("private posts")) return "visibility";
  if (m.includes("not a public https url")) return "media";
  if (m.includes("needs a video") || m.includes("needs an image") || m.includes("take a video") || m.includes("at most") || m.includes("carousel") || m.includes("reel needs") || m.includes("story takes")) {
    return "media";
  }
  return "caption";
}
var MEDIA_FIELDS = ["media", "thumbnail"];
function socialHoldReason(flags, post) {
  if (!flags.length) return "";
  const parts = flags.map((f) => {
    if (f.message === "YouTube title is over 70 characters.") {
      const n = ((post == null ? void 0 : post.title) || "").replace(/\s+/g, " ").trim().length;
      return `YouTube title is over ${YOUTUBE_TITLE_MAX} characters${n ? ` (${n})` : ""}. Shorten the title.`;
    }
    return f.message;
  });
  return `Held: ${parts.join(" ")}`;
}
function prePublishCheck(post, opts = {}) {
  var _a2, _b, _c;
  const stage = (_a2 = opts.stage) != null ? _a2 : "publish";
  const link = ((_b = post.linkUrl) == null ? void 0 : _b.trim()) || "";
  let flags = validateSocialPost(post).map((message) => ({
    field: link && message === `${post.linkUrl} is not a public https URL.` ? "link" : socialFixFieldFor(message),
    message
  }));
  if (stage !== "publish") flags = flags.filter((f) => !MEDIA_FIELDS.includes(f.field));
  if (post.videoUrl && ((_c = post.videoShake) == null ? void 0 : _c.shaky)) flags.push({ field: "media", message: videoShakeMessage(post.videoShake) });
  if (post.imageOverlay === false && isTextImagePost(post)) flags.push({ field: "media", message: IMAGE_OVERLAY_MESSAGE });
  if (post.stillProblem && isTextImagePost(post)) flags.push({ field: "media", message: post.stillProblem });
  if (post.channel === "google_business") {
    const gbp = gbpSendText(post.caption);
    if (!gbp.ok) flags.push({ field: "caption", message: gbpHashtagMessage(gbp.tags) });
  }
  return { ok: flags.length === 0, flags, reason: socialHoldReason(flags, post) };
}
function socialPrePublishHold(result3, stage, at = /* @__PURE__ */ new Date()) {
  return { reason: result3.reason, flags: result3.flags, stage, at: at.toISOString() };
}
function readSocialPrePublishHold(aiMeta) {
  const raw = aiMeta && typeof aiMeta === "object" ? aiMeta.prePublishHold : null;
  if (!raw || typeof raw !== "object") return null;
  const h = raw;
  if (typeof h.reason !== "string" || !h.reason) return null;
  const flags = Array.isArray(h.flags) ? h.flags.filter((f) => Boolean(f) && typeof f === "object").map((f) => ({ field: String(f.field || "caption"), message: String(f.message || "") })) : [];
  const stage = h.stage === "draft" || h.stage === "approve" ? h.stage : "publish";
  return { reason: h.reason, flags, stage, at: typeof h.at === "string" ? h.at : "" };
}
function youtubeTitleCount(title) {
  const length = title.replace(/\s+/g, " ").trim().length;
  return { length, max: YOUTUBE_TITLE_MAX, over: length > YOUTUBE_TITLE_MAX, label: `${length} / ${YOUTUBE_TITLE_MAX}` };
}
function captionTitleLine(caption) {
  return caption.split("\n").map((l) => l.trim()).find(Boolean) || "";
}
function withCaptionTitleLine(caption, title) {
  const next = title.replace(/\s+/g, " ").trim();
  const lines = caption.split("\n");
  const at = lines.findIndex((l) => l.trim());
  if (at < 0) return next;
  lines[at] = next;
  return lines.join("\n");
}
var _a;
var YOUTUBE_PLATFORM_TITLE_MAX = (_a = SOCIAL_CHANNEL_RULES.youtube.titleMax) != null ? _a : 100;
function youtubeCaptionTitleProblem(caption, context) {
  const title = captionTitleLine(caption);
  if (!title) return "YouTube needs a title. The first line of the caption is the YouTube title.";
  const blocked = youtubeTitleBlocked(title, context);
  if (!blocked) return null;
  if (blocked === "YouTube title is over 70 characters.") {
    return `YouTube title is over ${YOUTUBE_TITLE_MAX} characters (${youtubeTitleCount(title).length}). Shorten the first line of the caption.`;
  }
  return `${blocked} The first line of the caption is the YouTube title.`;
}

// ../contracts/dist/chunk-N3ETBM74.js
var __defProp2 = Object.defineProperty;
var __defProps2 = Object.defineProperties;
var __getOwnPropDescs2 = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols2 = Object.getOwnPropertySymbols;
var __hasOwnProp2 = Object.prototype.hasOwnProperty;
var __propIsEnum2 = Object.prototype.propertyIsEnumerable;
var __defNormalProp2 = (obj, key, value) => key in obj ? __defProp2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues2 = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp2.call(b, prop))
      __defNormalProp2(a, prop, b[prop]);
  if (__getOwnPropSymbols2)
    for (var prop of __getOwnPropSymbols2(b)) {
      if (__propIsEnum2.call(b, prop))
        __defNormalProp2(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps2 = (a, b) => __defProps2(a, __getOwnPropDescs2(b));

// ../contracts/dist/index.js
var PROGRAM_MODULE_CONTRACT_VERSION = "programs.v1";
var PROGRAM_MODULE_CAPABILITY = {
  catalog: "programs.catalog",
  rollingEnrollment: "programs.rolling_enrollment",
  expressCheckout: "programs.express_checkout",
  roster: "programs.roster"
};
var PROGRAM_MODULE_CONTRACTS = {
  "site.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [
      PROGRAM_MODULE_CAPABILITY.catalog,
      PROGRAM_MODULE_CAPABILITY.rollingEnrollment
    ]
  },
  "portal.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [PROGRAM_MODULE_CAPABILITY.expressCheckout]
  },
  "staff.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [PROGRAM_MODULE_CAPABILITY.roster]
  }
};
var MODULE_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MODULE_GROUPS = [
  "website",
  "portal",
  "staff",
  "commerce",
  "comms",
  "finance",
  "connect",
  "platform"
];
var PRODUCT_MODULE_IDS = [
  "site.home",
  "site.marketing_pages",
  "site.programs",
  "site.events",
  "site.fundraising",
  "site.retail",
  "site.membership_public",
  "site.signups",
  "site.surveys",
  "site.donate",
  "site.p2p",
  "site.custom_pages",
  "site.blog",
  "portal.family",
  "portal.membership",
  "portal.messages",
  "portal.community",
  "portal.raise",
  "portal.store_card",
  "portal.programs",
  "staff.membership",
  "staff.members",
  "staff.messages",
  "staff.community",
  "staff.events",
  "staff.signups",
  "staff.programs",
  "staff.cms",
  "staff.pages",
  "staff.brand",
  "staff.blog",
  "staff.comms",
  "staff.newsletter",
  "staff.retail",
  "staff.discounts",
  "staff.pos",
  "staff.finance",
  "staff.budget",
  "staff.expenses",
  "staff.timesheets",
  "staff.tax",
  "staff.check_in",
  "staff.directory_print",
  "staff.sms",
  "staff.help",
  "connect.legacyCms",
  "connect.square",
  "connect.square_ach",
  "connect.plaid",
  "connect.gmail",
  "connect.twilio",
  "platform.trial",
  "platform.fleet",
  "rcg.pool",
  "rcg.email_outbound",
  "rcg.roles",
  "rcg.community",
  "rcg.social_extras",
  "br.scheduling",
  "br.invoices",
  "br.crm_pipeline",
  "br.client_portal",
  "af.overview",
  "af.customers",
  "af.users",
  "af.support",
  "af.sms",
  "af.phone",
  "af.chat",
  "af.crm",
  "af.permissions",
  "af.site",
  "af.content",
  "af.jobs",
  "af.review",
  "af.generate",
  "af.canva"
];
var ALL = ["pavilion", "businessrocket", "auraflux"];
var PAVILION2 = ["pavilion"];
var PAVILION_BR = ["pavilion", "businessrocket"];
var BR = ["businessrocket"];
var AF = ["auraflux"];
var RCG = ["rcg"];
var MODULE_DEFINITIONS = [
  ["site.home", "Public home", "website", PAVILION_BR, "Visitor home and primary landing"],
  ["site.marketing_pages", "Marketing pages", "website", PAVILION_BR, "About, team, contact, legal"],
  ["site.programs", "Programs catalog", "website", PAVILION2, "Enrichment and class catalog", ["website", "staff"], void 0, PROGRAM_MODULE_CONTRACTS["site.programs"]],
  ["site.events", "Events", "website", PAVILION_BR, "Public events and staff Events", ["website", "staff"]],
  ["site.fundraising", "Fundraising page", "website", PAVILION2, "Public fundraising goals and sponsorships", ["website", "staff"]],
  ["site.retail", "Online store", "commerce", PAVILION2, "Catalog, cart, and checkout", ["website", "staff"], ["connect.square"]],
  ["site.membership_public", "Public plans / join", "website", PAVILION_BR, "Public plans and add-ons checkout entry"],
  ["site.signups", "Public sign-up sheets", "website", PAVILION_BR, "Participant sign-up pages", ["website"], ["staff.signups"]],
  ["site.surveys", "Public surveys", "website", PAVILION_BR, "Survey forms and results", ["website", "staff"]],
  ["site.donate", "Donate", "commerce", PAVILION2, "Flexible donation checkout", ["website", "portal"], ["connect.square"]],
  ["site.p2p", "Peer-to-peer fundraising", "commerce", PAVILION2, "Campaign and personal share pages", ["website", "portal", "staff"], ["site.donate"]],
  ["site.custom_pages", "Custom pages builder", "website", PAVILION_BR, "Section canvas custom pages", ["website", "staff"], ["staff.pages"]],
  ["site.blog", "Public blog", "website", PAVILION_BR, "Public blog index and posts", ["website", "staff"]],
  ["portal.family", "Member portal hub", "portal", PAVILION_BR, "Signed-in home for members"],
  ["portal.membership", "Portal plans & add-ons", "portal", PAVILION_BR, "Plans, add-ons, tiers, and renewals", ["portal", "staff"], ["portal.family"]],
  ["portal.messages", "Portal inbox", "portal", PAVILION_BR, "Member inbox messages", ["portal", "staff"], ["portal.family"]],
  ["portal.community", "Community feed", "portal", PAVILION_BR, "Group activity feed", ["portal", "staff"], ["portal.family"]],
  ["portal.raise", "Portal raise / share links", "portal", PAVILION2, "Family peer-to-peer share links", ["portal"], ["site.p2p", "portal.family"]],
  ["portal.store_card", "Store card / prepaid", "portal", PAVILION2, "Digital store card load and spend", ["portal"], ["connect.square", "portal.family"]],
  ["portal.programs", "Portal program enroll", "portal", PAVILION2, "Enroll and schedule from family login", ["portal"], ["site.programs", "portal.family"], PROGRAM_MODULE_CONTRACTS["portal.programs"]],
  ["staff.membership", "Staff plans & add-ons", "staff", PAVILION_BR, "Manage plans, add-ons, and invites"],
  ["staff.members", "Staff members lookup", "staff", PAVILION_BR, "Account search and act-as"],
  ["staff.messages", "Staff messages", "staff", PAVILION_BR, "Send portal inbox notes"],
  ["staff.community", "Staff community moderate", "staff", PAVILION_BR, "Pin and hide community posts", ["staff"], ["portal.community"]],
  ["staff.events", "Staff events", "staff", PAVILION_BR, "Create and manage events"],
  ["staff.signups", "Staff sign-up sheets", "staff", PAVILION_BR, "Shift and slot sheets"],
  ["staff.programs", "Staff programs", "staff", PAVILION2, "Class roster, attendance, and curriculum", ["staff"], void 0, PROGRAM_MODULE_CONTRACTS["staff.programs"]],
  ["staff.cms", "Staff CMS / site settings", "staff", PAVILION_BR, "Page copy, navigation, and site settings", ["staff", "website"]],
  ["staff.pages", "Staff page sections", "staff", PAVILION_BR, "Live section canvas and page list"],
  ["staff.brand", "Staff brand", "staff", ALL, "Logo, colors, and fonts"],
  ["staff.blog", "Staff blog editor", "staff", PAVILION_BR, "Create and publish public posts", ["staff", "website"], ["site.blog"]],
  ["staff.comms", "Staff comms calendar", "comms", PAVILION_BR, "Communications calendar and campaigns"],
  ["staff.newsletter", "Nurture sequences", "comms", PAVILION_BR, "Opt-in welcome and follow-up emails", ["staff"], ["connect.gmail"]],
  ["staff.retail", "Staff retail", "commerce", PAVILION2, "Stock, pickups, and retail operations", ["staff"], ["site.retail"]],
  ["staff.discounts", "Discount codes", "commerce", PAVILION_BR, "Named percentage discount codes"],
  ["staff.pos", "In-person POS", "commerce", PAVILION_BR, "Terminal and in-person sales", ["staff"], ["connect.square"]],
  ["staff.finance", "Staff payments", "finance", PAVILION_BR, "Payment list and refunds"],
  ["staff.budget", "Budget", "finance", PAVILION_BR, "Budget lines and bank sync", ["staff"], ["connect.plaid"]],
  ["staff.expenses", "Expenses", "finance", PAVILION_BR, "Reimbursements and expense queue"],
  ["staff.timesheets", "Timesheets", "staff", PAVILION_BR, "Contractor and team hours"],
  ["staff.tax", "Tax form helpers", "finance", PAVILION_BR, "Contractor W-9 and filing worksheets"],
  ["staff.check_in", "Tablet check-in", "staff", PAVILION_BR, "Door or appointment check-in kiosk"],
  ["staff.directory_print", "Printable directory", "staff", PAVILION_BR, "Printable contact directory"],
  ["staff.sms", "Mass SMS", "comms", PAVILION_BR, "Mass text messaging", ["staff"], ["connect.twilio"]],
  ["staff.help", "Staff help", "staff", ALL, "In-app help and knowledge base"],
  ["connect.legacyCms", "legacy CMS connector", "connect", PAVILION2, "legacy CMS and members connector"],
  ["connect.square", "Square payments", "connect", PAVILION_BR, "Card checkout and point of sale"],
  ["connect.square_ach", "Square ACH", "connect", PAVILION_BR, "Bank account payment option", ["connect"], ["connect.square"]],
  ["connect.plaid", "Plaid bank sync", "connect", PAVILION_BR, "Bank feed for books"],
  ["connect.gmail", "Gmail send", "connect", ALL, "Workspace Gmail outreach"],
  ["connect.twilio", "Twilio SMS", "connect", PAVILION_BR, "SMS carrier"],
  ["platform.trial", "Shared-stack trial tenancy", "platform", PAVILION2, "Host-to-organization trial tenancy"],
  ["platform.fleet", "Platform fleet console", "platform", PAVILION2, "Owner console for tenants and health"],
  ["br.scheduling", "Scheduling", "staff", BR, "Appointments and availability", ["website", "portal", "staff"]],
  ["br.invoices", "Invoices", "finance", BR, "Client invoices and pay links", ["portal", "staff"], ["connect.square"]],
  ["br.crm_pipeline", "CRM pipeline", "staff", BR, "Leads and deal stages"],
  ["br.client_portal", "Client portal (legacy light)", "portal", BR, "Legacy light portal for older clients"],
  ["af.overview", "Overview", "staff", AF, "Superadmin overview on app.auraflux.co"],
  ["af.customers", "Customers", "staff", AF, "Accounts in the superadmin. Not a paying-customer list"],
  ["af.users", "All users", "staff", AF, "Users in the superadmin. None are paying customers yet"],
  ["af.support", "Support inbox", "staff", AF, "Superadmin support inbox"],
  ["af.sms", "SMS inbox", "comms", AF, "Superadmin SMS inbox"],
  ["af.phone", "Phone", "comms", AF, "Superadmin phone"],
  ["af.chat", "Chat inbox", "comms", AF, "Superadmin chat inbox"],
  ["af.crm", "CRM", "staff", AF, "Superadmin CRM"],
  ["af.permissions", "Permissions", "staff", AF, "Superadmin permissions"],
  ["af.site", "Site editor", "staff", AF, "Company site editor. Not a customer website builder"],
  ["af.content", "App content", "staff", AF, "App content in the superadmin"],
  ["af.jobs", "All jobs", "staff", AF, "Operator job list"],
  ["af.review", "Review queue", "staff", AF, "Review queue"],
  ["af.generate", "Generate video", "staff", AF, "Video generation"],
  ["af.canva", "Canva images", "staff", AF, "Canva image generation"],
  // PLAT-577: RCG brand Staff desks (owners only). Modules live in @hskrg/rcg.
  ["rcg.pool", "Expert pool", "staff", RCG, "Referral expert pool, imports and verification", ["staff"]],
  ["rcg.email_outbound", "Referral email outbound", "comms", RCG, "Referral email drafts, warmup cap and sends", ["staff"], ["rcg.pool"]],
  ["rcg.roles", "Roles", "staff", RCG, "Open roles and who to refer for them", ["staff"]],
  ["rcg.community", "Community queue", "comms", RCG, "By-hand community posting queue (forums, groups)", ["staff"]],
  ["rcg.social_extras", "Social caps and kits", "staff", RCG, "Referral social caps and Fill kits", ["staff"]]
];
function defaultSurfaces(group) {
  if (group === "website") return ["website"];
  if (group === "portal") return ["portal"];
  if (group === "connect") return ["connect"];
  if (group === "platform") return ["platform"];
  return ["staff"];
}
var MODULE_CATALOG = MODULE_DEFINITIONS.map(
  ([id, label, group, products, summary, surfaces, requires, contract]) => __spreadValues2(__spreadValues2({
    id,
    label,
    group,
    products: [...products],
    summary,
    surfaces: surfaces ? [...surfaces] : defaultSurfaces(group)
  }, requires ? { requires: [...requires] } : {}), contract ? { contract } : {})
);
var MODULE_PRESET_PAVILION_DEMO = {
  id: "pavilion-demo",
  label: "Pavilion demo",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "The Pavilion demo. Not a trial, and not a separate customer set."
};
var CUSTOMER_EXCLUDED_MODULES = ["connect.legacyCms", "platform.fleet"];
var MODULE_PRESET_PAVILION_CUSTOMER = {
  id: "pavilion-customer",
  label: "Pavilion customer",
  product: "pavilion",
  modules: MODULE_PRESET_PAVILION_DEMO.modules.filter(
    (id) => !CUSTOMER_EXCLUDED_MODULES.includes(id)
  ),
  notes: "New Pavilion customer. Everything in the demo except legacy CMS and the owner fleet console."
};
var MODULE_PRESET_DEDICATED_SCHOOL = {
  id: "dedicated-school",
  label: "Dedicated school",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Dedicated hosting for one school customer."
};
var MODULE_PRESET_BR_STARTER = {
  id: "br-starter",
  label: "Business Rocket starter",
  product: "businessrocket",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("businessrocket") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Starter features for a Business Rocket client. Not a trial."
};
var MODULE_PRESET_AF_STARTER = {
  id: "af-starter",
  label: "AuraFlux portal",
  product: "auraflux",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("auraflux") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Video production in the member portal. Not a website builder. Not a trial."
};
var MODULE_PRESET_FLIPPA_LEAD_SITE = {
  id: "flippa-lead-site",
  label: "Flippa: Local Lead Site",
  product: "businessrocket",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.custom_pages",
    "site.blog",
    "site.surveys",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.blog",
    "staff.help",
    "staff.members",
    "connect.gmail"
  ],
  notes: "App A1. Visitor site only. No member portal, trades, or school modules. Live deploy on a fresh domain."
};
var MODULE_PRESET_FLIPPA_TRADES_OS = {
  id: "flippa-trades-os",
  label: "Flippa: Field Service OS",
  product: "businessrocket",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.custom_pages",
    "site.surveys",
    "br.client_portal",
    "br.scheduling",
    "br.invoices",
    "br.crm_pipeline",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.members",
    "staff.finance",
    "staff.sms",
    "staff.check_in",
    "staff.help",
    "connect.square",
    "connect.gmail",
    "connect.twilio"
  ],
  notes: "App A2 (first Flippa listing). Site + client portal + Staff trades. No school family portal, programs, or P2P."
};
var MODULE_PRESET_FLIPPA_MEMBERSHIP = {
  id: "flippa-membership",
  label: "Flippa: Membership Portal",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.membership_public",
    "site.custom_pages",
    "portal.family",
    "portal.membership",
    "portal.messages",
    "staff.membership",
    "staff.members",
    "staff.messages",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A3. Membership site + family portal + Staff members. Club / association OS."
};
var MODULE_PRESET_FLIPPA_PROGRAMS = {
  id: "flippa-programs",
  label: "Flippa: Programs & Enrichment",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.programs",
    "site.custom_pages",
    "portal.family",
    "portal.programs",
    "staff.programs",
    "staff.timesheets",
    "staff.members",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A4. Programs catalog + portal enroll + Staff programs / timesheets."
};
var MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER = {
  id: "flippa-events-volunteer",
  label: "Flippa: Events & Volunteer",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.events",
    "site.signups",
    "site.custom_pages",
    "staff.events",
    "staff.signups",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.gmail"
  ],
  notes: "App A5. Events, public sign-up sheets, and Staff ops. Booster / nonprofit event desk."
};
var MODULE_PRESET_FLIPPA_RETAIL = {
  id: "flippa-retail",
  label: "Marketplace: Retail / Store",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.retail",
    "site.custom_pages",
    "portal.family",
    "portal.store_card",
    "staff.retail",
    "staff.pos",
    "staff.discounts",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A6. Online store, POS, discounts, and portal store card."
};
var MODULE_PRESET_FLIPPA_FUNDRAISING = {
  id: "flippa-fundraising",
  label: "Flippa: Fundraising",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.fundraising",
    "site.donate",
    "site.p2p",
    "site.custom_pages",
    "portal.family",
    "portal.raise",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.finance",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A7. Fundraising page, donate, P2P, and portal raise links."
};
var MODULE_PRESET_FLIPPA_SCHOOL_FULL = {
  id: "flippa-school-full",
  label: "Flippa: School / PTO Full Stack",
  product: "pavilion",
  modules: [...MODULE_PRESET_PAVILION_CUSTOMER.modules],
  notes: "App A8. Full pavilion-customer three surfaces (no legacy CMS, no fleet). Highest Flippa ask."
};
var MODULE_PRESET_CEDAR_GROVE = {
  id: "cedar-grove",
  label: "Cedar Grove (community portal)",
  product: "pavilion",
  modules: [...MODULE_PRESET_FLIPPA_SCHOOL_FULL.modules],
  brandPackSlug: "cedar-grove",
  notes: "Clones the Cedar Grove baseline: pages, copy, role cards, and modules. Your organization name replaces Cedar Grove."
};
var MODULE_PRESET_FIELDLANE = {
  id: "fieldlane",
  label: "Fieldlane (field service)",
  product: "businessrocket",
  modules: [...MODULE_PRESET_FLIPPA_TRADES_OS.modules],
  brandPackSlug: "fieldlane",
  notes: "Clones the Fieldlane baseline: pages, copy, role cards, and modules. Your business name replaces Fieldlane."
};
var LISTING_BASELINE_PRESETS = [
  MODULE_PRESET_CEDAR_GROVE,
  MODULE_PRESET_FIELDLANE
];
var FLIPPA_MARKETPLACE_PRESETS = [
  MODULE_PRESET_FLIPPA_LEAD_SITE,
  MODULE_PRESET_FLIPPA_TRADES_OS,
  MODULE_PRESET_FLIPPA_MEMBERSHIP,
  MODULE_PRESET_FLIPPA_PROGRAMS,
  MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER,
  MODULE_PRESET_FLIPPA_RETAIL,
  MODULE_PRESET_FLIPPA_FUNDRAISING,
  MODULE_PRESET_FLIPPA_SCHOOL_FULL
];
var MODULE_PRESETS = [
  MODULE_PRESET_PAVILION_DEMO,
  MODULE_PRESET_PAVILION_CUSTOMER,
  MODULE_PRESET_DEDICATED_SCHOOL,
  MODULE_PRESET_BR_STARTER,
  MODULE_PRESET_AF_STARTER,
  ...FLIPPA_MARKETPLACE_PRESETS,
  ...LISTING_BASELINE_PRESETS
];
var productSet = new Set(MODULE_PRODUCTS);
var moduleSet = new Set(PRODUCT_MODULE_IDS);
var groupSet = new Set(MODULE_GROUPS);
var SOCIAL_HASHTAGS_MAX = 5;
var STORE_KEY = /* @__PURE__ */ Symbol.for("@hskrg/contracts/client-orgs");
function store() {
  const g = globalThis;
  let s = g[STORE_KEY];
  if (!s) {
    s = { config: { orgs: [], reservedDomainRoots: [] }, listeners: /* @__PURE__ */ new Set() };
    g[STORE_KEY] = s;
  }
  return s;
}
function cleanId(value) {
  return String(value || "").replace(/^www\./i, "").trim().toLowerCase();
}
function cleanProfile(p) {
  return __spreadProps2(__spreadValues2({}, p), {
    id: cleanId(p.id),
    aliases: (p.aliases || []).map(cleanId).filter(Boolean),
    aliasFragments: (p.aliasFragments || []).map(cleanId).filter(Boolean),
    bufferWorkspaces: (p.bufferWorkspaces || []).map(cleanId).filter(Boolean)
  });
}
function configuredClientOrgs() {
  return store().config.orgs;
}
function onClientOrgsChange(listener) {
  store().listeners.add(listener);
}
function resolveClientOrgs(clients) {
  return clients ? clients.map(cleanProfile) : configuredClientOrgs();
}
function findClientOrg(workspaceId, clients) {
  var _a2, _b;
  const id = cleanId(String(workspaceId || ""));
  if (!id) return null;
  const list = resolveClientOrgs(clients);
  for (const p of list) {
    if (p.id === id || ((_a2 = p.aliases) == null ? void 0 : _a2.includes(id))) return p;
  }
  for (const p of list) {
    if ((_b = p.aliasFragments) == null ? void 0 : _b.some((frag) => id.includes(frag))) return p;
  }
  return null;
}
var GSC_STALE_DAYS = 4;
var GA4_STALE_DAYS = 2;
var ADS_STALE_DAYS = 2;
function def(label, unit, direction, desk, source, staleDays, window) {
  return { label, unit, direction, desk, source, staleDays, window };
}
var KPI_METRICS = {
  "seo.health_open": def("Open SEO health issues", "count", "down", "seo", "internal", null, "snapshot"),
  "seo.money_urls_indexed_pct": def("Money URLs indexed", "pct", "up", "seo", "gsc", GSC_STALE_DAYS, "snapshot"),
  "seo.organic_clicks": def("Organic clicks", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
  "seo.organic_impressions": def("Organic impressions", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
  "seo.organic_sessions": def("Organic sessions", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.posts_published": def("Blog posts published", "count", "up", "seo", "internal", null, "day"),
  "seo.referring_domains": def("Referring domains", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.top10_keywords": def("Top 10 keywords", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.keyword_briefs": def("Keyword briefs", "count", "up", "seo", "internal", null, "day"),
  "seo.fixes_applied": def("SEO fixes applied", "count", "up", "seo", "internal", null, "day"),
  "seo.backlink_wins": def("Backlink wins", "count", "up", "seo", "internal", null, "day"),
  "social.posts_published": def("Social posts published", "count", "up", "social", "internal", null, "day"),
  "ads.leads": def("Ads leads", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "outbound.replies": def("Outbound replies", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.emails_sent": def("Outbound emails sent", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.calls_made": def("Outbound calls made", "count", "up", "outbound", "outbound", null, "day")
};
var EXTRA_METRICS = {
  "funnel.opt_ins": def("Opt-ins", "count", "up", "funnel", "crm", null, "day"),
  "funnel.opt_ins_week7": def("Opt-ins (7d)", "count", "up", "funnel", "crm", null, "week7"),
  "sales.orders": def("Paid orders", "count", "up", "sales", "crm", null, "day"),
  // PLAT-624: GA4 sessions by channel (AI assistants is its own channel) and AI assistant referrals.
  "seo.sessions": def("Site sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.key_events": def("Key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.ai_sessions": def("AI assistant sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.ai_key_events": def("AI assistant key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.pageviews_day": def("Blog pageviews", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.pageviews_week7": def("Blog pageviews (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.users_day": def("Blog users", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.users_week7": def("Blog users (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.avg_engagement_sec": def("Blog avg engagement", "seconds", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.engagement_rate": def("Blog engagement rate", "ratio", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.scroll90_pct": def("Blog 90% scroll", "pct", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.cta_clicks": def("Blog CTA clicks", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.conversions": def("Blog conversions", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.gsc_clicks": def("Blog search clicks", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.gsc_impressions": def("Blog search impressions", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.gsc_avg_position": def("Blog avg search position", "position", "down", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.posts_published_day": def("Blog posts published (day)", "count", "up", "blog", "internal", null, "day"),
  "outbound.target_per_weekday": def("Outbound weekday target", "count", "neutral", "outbound", "outbound", null, "day"),
  "outbound.sent_day": def("Outbound sequence sends", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.sent_week7": def("Outbound sequence sends (7d)", "count", "up", "outbound", "outbound", null, "week7"),
  "ads.spend": def("Ads spend", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.clicks": def("Ads clicks", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversions": def("Ads conversions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.impressions": def("Ads impressions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.daily_budget": def("Ads daily budget", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.pacing_pct": def("Ads budget pacing", "pct", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.ctr": def("Ads CTR", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpc": def("Ads CPC", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpm": def("Ads CPM", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversion_rate": def("Ads conversion rate", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpa": def("Ads CPA", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversion_value": def("Ads conversion value", "usd", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.roas": def("Ads ROAS", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.frequency": def("Ads frequency", "ratio", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.reach": def("Ads reach", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.spend_week7": def("Ads spend (7d)", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.clicks_week7": def("Ads clicks (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.conversions_week7": def("Ads conversions (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.meta_spend_week7": def("Meta Ads spend (7d)", "usd", "neutral", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "ads.meta_clicks_week7": def("Meta Ads clicks (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "ads.meta_leads_week7": def("Meta Ads leads (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "nurture.sends_day": def("Nurture sends", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.delivery_rate": def("Nurture delivery rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.hard_bounces": def("Nurture hard bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.soft_bounces": def("Nurture soft bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.unique_opens": def("Nurture unique opens", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.open_rate": def("Nurture open rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.unique_clicks": def("Nurture unique clicks", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.ctr": def("Nurture CTR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.ctor": def("Nurture CTOR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.conversions": def("Nurture conversions", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.conversion_rate": def("Nurture conversion rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.attributed_revenue": def("Nurture attributed revenue", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.revenue_per_recipient": def("Nurture revenue per recipient", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.median_optin_to_conversion_hours": def("Median opt-in to conversion", "hours", "down", "nurture", "nurture", null, "day"),
  "nurture.unsubscribe_rate": def("Nurture unsubscribe rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.spam_complaint_rate": def("Nurture spam complaint rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.sends_week7": def("Nurture sends (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.opens_week7": def("Nurture opens (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.clicks_week7": def("Nurture clicks (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "meta.page_views_week7": def("Facebook page views (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_unique_week7": def("Facebook unique viewers (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_engagements_week7": def("Facebook engagements (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_views_prior": def("Facebook page views (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.page_unique_prior": def("Facebook unique viewers (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.page_engagements_prior": def("Facebook engagements (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.ig_reach_week7": def("Instagram reach (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.ig_reach_prior": def("Instagram reach (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.ig_media": def("Instagram media posted", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.ig_engagement": def("Instagram engagement", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "social_desk.scheduled": def("Social scheduled", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.drafts": def("Social drafts", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.published_day": def("Social published (day)", "count", "up", "social", "internal", null, "day"),
  "social_desk.next7": def("Social queued next 7d", "count", "up", "social", "internal", null, "snapshot"),
  "social_desk.open_slots": def("Social open slots", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.awaiting_ok": def("Social awaiting approval", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.failed": def("Social failed posts", "count", "down", "social", "internal", null, "snapshot"),
  // PLAT-570 (PLAT-468 S13): YouTube and CRM leads, brand-level first.
  // Views and watch time are what the brand's slice already reads for its YouTube row (the digest's
  // social block); subscribers is the channel's lifetime count (YouTube Data API channels.list,
  // youtube.readonly) when a slice reports it. Watch time is not in the Data API: it is reported
  // only where the brand's existing YouTube pull already has it.
  "youtube.views_day": def("YouTube views", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_day": def("YouTube watch minutes", "count", "up", "social", "youtube", null, "day"),
  "youtube.views_week7": def("YouTube views (7d)", "count", "up", "social", "youtube", null, "week7"),
  "youtube.subscribers": def("YouTube subscribers", "count", "up", "social", "youtube", null, "snapshot"),
  // PLAT-570 (S13 part 2): the rest of the same YouTube row (BR's existing YouTube Analytics pull
  // already reads likes, comments and shares for the day and the 7 days). No new API call.
  "youtube.likes_day": def("YouTube likes", "count", "up", "social", "youtube", null, "day"),
  "youtube.comments_day": def("YouTube comments", "count", "up", "social", "youtube", null, "day"),
  "youtube.shares_day": def("YouTube shares", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_week7": def("YouTube watch minutes (7d)", "count", "up", "social", "youtube", null, "week7"),
  // New lead records in the brand's own CRM store that day (not opt-ins, not ad leads).
  "crm.leads_day": def("CRM leads", "count", "up", "funnel", "crm", null, "day")
};
var METRICS = __spreadValues2(__spreadValues2({}, KPI_METRICS), EXTRA_METRICS);
var METRIC_IDS = Object.keys(METRICS);
var BANNED_MARKETING_PHRASES = [
  "Delve",
  "Game-changer",
  "Unleash",
  "In today's fast-paced world",
  "Unlock your potential"
];
var HOUSE_STYLE_SYSTEM_LINES = [
  "Write like a sharp founder emailing a peer. Direct, conversational, specific. Not a corporate marketing department.",
  "Never use em dashes or en dashes.",
  "Never invent statistics, prices, case studies, awards, client names, guarantees, dates, quotes, or offers that are not in the brand facts or kit you were given.",
  `Banned words and phrases: ${BANNED_MARKETING_PHRASES.join(", ")}, and passive academic filler.`,
  "No keyword stuffing. Prefer semantic variety after the required search-phrase placements (when a search phrase applies)."
];
var BANNED_RE = new RegExp(
  `\\b(${BANNED_MARKETING_PHRASES.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi"
);
var MARKETING_BRAND_ORG_IDS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MARKETING_BRAND_LABELS = {
  pavilion: "Pavilion",
  businessrocket: "Business Rocket",
  auraflux: "AuraFlux",
  rcg: "RCG"
};
function scorecardClients(clients) {
  return resolveClientOrgs(clients).filter((p) => p.scorecard !== false);
}
function marketingOrgIds(clients) {
  const ids = [...MARKETING_BRAND_ORG_IDS];
  for (const p of scorecardClients(clients)) if (!ids.includes(p.id)) ids.push(p.id);
  return ids;
}
function marketingOrgLabel(orgId2, clients) {
  var _a2;
  const brand = MARKETING_BRAND_LABELS[orgId2];
  if (brand) return brand;
  return ((_a2 = resolveClientOrgs(clients).find((p) => p.id === orgId2)) == null ? void 0 : _a2.label) || orgId2;
}
var MARKETING_ORG_IDS = marketingOrgIds();
var MARKETING_ORG_LABELS = __spreadValues2({}, MARKETING_BRAND_LABELS);
function syncMarketingOrgs() {
  const ids = MARKETING_ORG_IDS;
  ids.splice(0, ids.length, ...marketingOrgIds());
  for (const key of Object.keys(MARKETING_ORG_LABELS)) delete MARKETING_ORG_LABELS[key];
  for (const id of ids) MARKETING_ORG_LABELS[id] = marketingOrgLabel(id);
}
syncMarketingOrgs();
onClientOrgsChange(syncMarketingOrgs);
var ORDER_PRODUCTS = ["pavilion", "businessrocket"];
var labelPattern = new RegExp("^(?!-)[a-z0-9-]{1,63}(?<!-)$");
var ORDER_BILLING_EVENTS = [
  "payment_failed",
  "payment_recovered",
  "cancelled",
  "reactivated"
];
var productSet2 = new Set(ORDER_PRODUCTS);
var eventSet = new Set(ORDER_BILLING_EVENTS);
var BR_DEMO_URL = "https://homeservicesportal.com";
var PAV_DEMO_URL = "https://communityboardhq.com";
var BR_DEMO_LINE = `Here's an example of what your new website could look like: ${BR_DEMO_URL}`;
var PAV_DEMO_LINE = `Here's an example of what your new website could look like: ${PAV_DEMO_URL}`;
var BR_COLD_BODY = `Hi {{first_name|there}},

I noticed {{company|your shop}} has been growing. Congrats.

Scaling this fast usually means the team is stuck in group texts, repetitive ops, or manual follow-up.

Business Rocket gives NoVA trade shops Public, Client, and Staff surfaces so dispatch and customer updates stop living in messy threads. Your crew stays on high-value jobs instead of chasing texts.

${BR_DEMO_LINE}

Are dispatch and customer updates still living in group texts?`;
var AF_COLD_BODY = `Hi {{first_name|there}},

AuraFlux Peaks turns viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}.

You can try it free for 7 days. No card. If it does not save your team time that week, you walk away.

Reply yes to this email and I will send you the sign-up. No links to click.`;
var AF_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

AuraFlux Peaks handles the clip and publish path. Try it on {{company|your channel}} free for 7 days. No card, no charge.

Reply yes if you want in. No checkout link in this note.`;
var AF_DP_COLD_BODY = `Hi {{first_name|there}},

We are opening a small set of free 7-day AuraFlux Peaks trials while we finish production testing. No card. No charge for those 7 days.

You get Peaks: turn viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}. If it clearly saves your team time that week, you keep going. If not, you walk away.

Reply yes to this email and I will send you the sign-up this week. No links to click.`;
var AF_DP_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

We are not selling hard yet. We want a few real channels on AuraFlux Peaks free for 7 days so we can finish testing with live workflows. No card, no charge.

Reply yes if you want a free 7-day trial for {{company|your channel}}. No checkout link in this note.`;
var OP_COLD_BODY = `Hi {{first_name|there}},

When a PTO or PTA board turns over, files, forms, and parent pages often scatter across personal drives and last year's tools.

Pavilion gives {{company|your school community}} a white-labeled site, member portal, and Staff workspace that stay with the school brand. History and sign-ups survive the June transition.

Whether you are launching a new board year or replacing a patchwork of tools, we keep parents and officers on one surface.

${PAV_DEMO_LINE}

Mind if I send a short PDF on how boards keep continuity without looking like an outside vendor?`;
var BR_BACKLINK_BODY = `Hi {{first_name|there}},

I am with Business Rocket, helping {{client_brand|our brand}} with a small editorial exchange. {{company|Your site}} covers NoVA home services and local ops in a way that fits.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our local trade ops page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|NoVA trade ops case study}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.`;
var OP_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} reaches parents and school communities that care about board continuity and fundraiser ops.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Officer Continuity Playbook page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Officer Continuity Playbook}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.`;
var AF_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} covers clipping, streaming growth, or creator ops. That is a fit for a small editorial exchange around Peaks.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Peaks resource page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Peaks vs timeline editors}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.`;
var AF_DESIGN_PARTNER_STARTER_ID = "af-peaks-trial";
var OUTBOUND_COLD_STARTERS = {
  businessrocket: [
    {
      id: "br-ops-pdf",
      label: "Ops question (customer)",
      intent: "customer",
      variants: [
        {
          subject: "Ideas for {{company|your shop}}'s operations",
          body: BR_COLD_BODY
        },
        {
          subject: "Quick ops question for {{first_name|you}}",
          body: BR_COLD_BODY
        }
      ]
    },
    {
      id: "br-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: BR_BACKLINK_BODY
        },
        {
          subject: "Link swap idea for {{company|your page}}",
          body: BR_BACKLINK_BODY
        }
      ]
    }
  ],
  auraflux: [
    {
      id: "af-creator-trial",
      label: "Free 7-day Peaks trial (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7 days on {{company|your}} Peaks workflow",
          body: AF_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial for {{company|your channel}}",
          body: AF_COLD_BODY_B
        }
      ]
    },
    {
      // PLAT-714: campaign "Creators Peaks free trial Nov 2026" (cmp_j3MSKA2GKO0n). Id kept so that
      // campaign keeps working; same 7-day, free, no-card offer as af-creator-trial.
      id: AF_DESIGN_PARTNER_STARTER_ID,
      label: "Free 7-day Peaks trial, testing pitch (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7-day Peaks trial for {{company|your}} workflow",
          body: AF_DP_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial, no card, for {{company|your channel}}",
          body: AF_DP_COLD_BODY_B
        }
      ]
    },
    {
      id: "af-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: AF_BACKLINK_BODY
        },
        {
          subject: "Peaks resource cite for {{company|your page}}",
          body: AF_BACKLINK_BODY
        }
      ]
    }
  ],
  pavilion: [
    {
      id: "op-board-pdf",
      label: "Board continuity PDF ask (customer)",
      intent: "customer",
      variants: [
        {
          subject: "Continuity for {{company|your}}'s board year",
          body: OP_COLD_BODY
        },
        {
          subject: "Keeping {{company|your school}}'s parent site with the board",
          body: OP_COLD_BODY
        }
      ]
    },
    {
      id: "op-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: OP_BACKLINK_BODY
        },
        {
          subject: "Continuity resource cite for {{company|your page}}",
          body: OP_BACKLINK_BODY
        }
      ]
    }
  ]
};
var PAV_FU_DEFAULT = `Hi {{first_name|there}},

I know running the parent board keeps you buried, so I will keep this brief.

Did you get a chance to look over the continuity note for {{company|your school}}? It covers how files, forms, and the parent site stay with the board when officers change.

If you have 60 seconds, is that something your board would want this term? A simple yes or no is fine.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_FU_ENGAGED = `Hi {{first_name|there}},

I will keep this even shorter.

Is board continuity still on the list for {{company|your school}} this year? I can send the short playbook if that would help the officers.

A one-word reply works.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_BYE = `Hi {{first_name|there}},

I have not heard back, so I am assuming your calendar is packed or the timing is not right for {{company|your school}} right now.

I am closing this thread so I do not clutter your inbox.

If things open up later and you want to revisit how we help parent groups keep board continuity, you can reach me here.

Thanks for everything you do for the local school community.

Best,
{{sender_name|Rob}}`;
var BR_FU_DEFAULT = `Hi {{first_name|there}},

Just following up on my last note. I know you are likely on a job site or managing the crew right now.

We help local {{trade_type|trade}} shops fill schedule gaps with higher-margin commercial work without living in group texts.

If you are looking to take on more work this winter, what is the best number to text?

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_FU_ENGAGED = `Hi {{first_name|there}},

Saw you checked my last note.

Text me a thumbs up at {{sender_phone|our shop line}} if you want more commercial contracts this winter. No calendar link.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_BYE = `{{first_name|there}},

I am assuming you are booked solid right now, so I will stop checking in.

If your pipeline slows later this winter and you want a steadier stream of local commercial leads, drop me a line here.

Take care out there.

Cheers,
{{sender_name|Rob}}`;
var AF_FU_DEFAULT = `Hey {{first_name|there}},

Quick bump. The free 7-day Peaks trial is still open for {{company|your channel}} this week.

No card up front. You try the clip and publish path. Keep going only if it earns its keep.

Reply yes and I will send it over. No site link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_FU_ENGAGED = `Hey {{first_name|there}},

Saw my last note may have landed mid-edit week.

Still happy to set {{company|your channel}} up with a free 7-day AuraFlux Peaks trial. No card. Reply yes and I set you up. No checkout or pricing page in this thread.

Peace,
{{sender_name|Rob}}`;
var AF_BYE = `Hey {{first_name|there}},

I am closing the free 7-day Peaks invite for {{company|your channel}} so I do not jam your notifications.

If timing opens up later and you want to try AuraFlux free for 7 days with no card, reply here and I will send it over.

Keep crushing the edits.

Best,
{{sender_name|Rob}}`;
var OUTBOUND_BRAND_SEQUENCES = {
  pavilion: {
    brand: "pavilion",
    label: "PTO board cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 8, endHour: 21, days: [1, 2, 3, 4, 5] },
    followUpDelayDays: 3,
    goodbyeDelayDays: 8,
    steps: [
      {
        id: "pav-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.pavilion[0].variants
      },
      {
        id: "pav-fu",
        delayDays: 3,
        variants: [
          { subject: "Quick question on continuity for {{company|your school}}", body: PAV_FU_DEFAULT },
          { subject: "One question on the continuity playbook", body: PAV_FU_ENGAGED }
        ]
      },
      {
        id: "pav-bye",
        delayDays: 8,
        variants: [{ subject: "Closing this loop on {{company|your school}}", body: PAV_BYE }]
      }
    ]
  },
  businessrocket: {
    brand: "businessrocket",
    label: "Trade shop cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 6, endHour: 18, days: [1, 2, 3, 4, 5, 6] },
    followUpDelayDays: 4,
    goodbyeDelayDays: 7,
    steps: [
      {
        id: "br-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.businessrocket[0].variants
      },
      {
        id: "br-fu",
        delayDays: 4,
        variants: [
          { subject: "Quick question re: your field crew", body: BR_FU_DEFAULT },
          { subject: "Text me if you want more winter work", body: BR_FU_ENGAGED }
        ]
      },
      {
        id: "br-bye",
        delayDays: 7,
        variants: [{ subject: "Permissions, moving on", body: BR_BYE }]
      }
    ]
  },
  auraflux: {
    brand: "auraflux",
    label: "Creator free-trial cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 13, endHour: 16, days: [1, 2, 3, 4] },
    followUpDelayDays: 2,
    goodbyeDelayDays: 5,
    steps: [
      {
        id: "af-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.auraflux[0].variants
      },
      {
        id: "af-fu",
        delayDays: 2,
        variants: [
          { subject: "Free 7-day trial still open for {{company|your channel}}", body: AF_FU_DEFAULT },
          { subject: "Your free Peaks trial is still open", body: AF_FU_ENGAGED }
        ]
      },
      {
        id: "af-bye",
        delayDays: 5,
        variants: [{ subject: "Closing the free trial invite for {{company|your channel}}", body: AF_BYE }]
      }
    ]
  }
};
var AF_LONG_FORM_MIN_SECONDS = 20 * 60;
var AF_TWITCH_AVG_STREAM_MIN_SECONDS = 60 * 60;
var NOVA_PROSPECT_COUNTIES = ["Loudoun", "Fairfax", "Prince William"];
var MIDATLANTIC_PROSPECT_COUNTIES = [
  ...NOVA_PROSPECT_COUNTIES,
  "Arlington",
  "Alexandria",
  "Fauquier",
  "Stafford",
  "Spotsylvania",
  "Fredericksburg",
  "Hanover",
  "Henrico",
  "Chesterfield",
  "Richmond",
  "James City",
  "York",
  "Hampton",
  "Newport News",
  "Norfolk",
  "Virginia Beach",
  "Chesapeake",
  "Portsmouth",
  "Suffolk",
  "Montgomery",
  "Prince George",
  "Prince George's",
  "Howard",
  "Anne Arundel",
  "Baltimore",
  "Frederick",
  "Carroll",
  "Harford",
  "Charles",
  "Calvert",
  "St. Mary",
  "St. Mary's"
];
var SITE_BUILDER_LABEL = String.fromCharCode(119, 105, 120);
var PAVILION_JUNK_EMAIL = new RegExp(
  `@(mystore\\.com|example\\.(com|org)|email\\.com|sentry\\.io|${SITE_BUILDER_LABEL}press\\.com|godaddysites\\.com|squareup\\.com|parentsquare\\.com|google\\.com|googlemail\\.com|gstatic\\.com|${SITE_BUILDER_LABEL}\\.com|squarespace\\.com|canonical\\.com|wordpress\\.com)$`,
  "i"
);
var NOISE_DOMAINS = [
  "example.com",
  "example.org",
  "domain.com",
  "email.com",
  "yourdomain.com",
  "sentry.io",
  `sentry-next.${SITE_BUILDER_LABEL}press.com`,
  `${SITE_BUILDER_LABEL}press.com`,
  `${SITE_BUILDER_LABEL}.com`,
  "squarespace.com",
  "godaddy.com",
  "schoolmessenger.com",
  "finalsite.com",
  "edlio.com",
  "blackboard.com"
];
var SEO_FIX_CODE_CHANGE_ISSUE_IDS = [
  "css_broken",
  "js_broken",
  "page_has_broken_resource",
  "image_broken",
  "slow_page",
  "page_5xx",
  "crawl_blocked"
];
var CODE_CHANGE_SET = new Set(SEO_FIX_CODE_CHANGE_ISSUE_IDS);
var LONG_VIDEOS_PER_MONTH = 3;
var SHORT_DAYS = [1, 3, 5];
var IMAGE_DAYS = [2, 4, 6];
var LONG_VIDEO_DAYS = [4];
var GBP_SHORT_DAYS = [1];
var GBP_IMAGE_DAYS = [4];
var CHANNEL_CADENCE_V2 = {
  youtube: [
    { kind: "short", perWeek: 3, weekdays: SHORT_DAYS },
    { kind: "video", perWeek: 1, weekdays: LONG_VIDEO_DAYS, perMonth: LONG_VIDEOS_PER_MONTH }
  ],
  tiktok: [{ kind: "short", perWeek: 3, weekdays: SHORT_DAYS }],
  facebook: [
    { kind: "feed", perWeek: 3, weekdays: IMAGE_DAYS },
    { kind: "short", perWeek: 3, weekdays: SHORT_DAYS }
  ],
  instagram: [
    { kind: "feed", perWeek: 3, weekdays: IMAGE_DAYS },
    { kind: "short", perWeek: 3, weekdays: SHORT_DAYS }
  ],
  linkedin: [
    { kind: "feed", perWeek: 3, weekdays: IMAGE_DAYS },
    { kind: "short", perWeek: 3, weekdays: SHORT_DAYS }
  ],
  google_business: [
    { kind: "short", perWeek: 1, weekdays: GBP_SHORT_DAYS },
    { kind: "feed", perWeek: 1, weekdays: GBP_IMAGE_DAYS }
  ]
};
var SOCIAL_DAY_SLOT_TIME_ZONE = "America/New_York";
var SOCIAL_DAY_SLOT_STATUSES = ["scheduled", "publishing", "published"];
function socialSlotDayKey(at, timeZone = SOCIAL_DAY_SLOT_TIME_ZONE) {
  if (at === null || at === void 0 || at === "") return "";
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "";
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
  } catch (e) {
    return new Date(t).toISOString().slice(0, 10);
  }
}
function networkOf(value) {
  const n = value.trim().toLowerCase();
  if (n === "meta" || n === "facebook") return "facebook";
  if (n === "gbp" || n === "google_business" || n === "google-business") return "google_business";
  return n;
}
function socialSlotNetworks(channel2) {
  return String(channel2 || "").split("+").map(networkOf).filter(Boolean);
}
function socialSlotChannelsOverlap(a, b) {
  const left = socialSlotNetworks(a);
  if (!left.length) return false;
  const right = new Set(socialSlotNetworks(b));
  return left.some((n) => right.has(n));
}
function socialChannelDayClash(rows2, candidate, opts) {
  const tz = (opts == null ? void 0 : opts.timeZone) || SOCIAL_DAY_SLOT_TIME_ZONE;
  const day = socialSlotDayKey(candidate.scheduledAt, tz);
  if (!day) return null;
  const holds = /* @__PURE__ */ new Set([...SOCIAL_DAY_SLOT_STATUSES, ...(opts == null ? void 0 : opts.alsoStatuses) || []]);
  for (const row2 of rows2) {
    if (candidate.id && row2.id === candidate.id) continue;
    if (!holds.has(String(row2.status || ""))) continue;
    if (!socialSlotChannelsOverlap(row2.channel, candidate.channel)) continue;
    if (socialSlotDayKey(row2.scheduledAt, tz) === day) return row2;
  }
  return null;
}
function socialChannelDaysTaken(rows2, candidate, opts) {
  const tz = (opts == null ? void 0 : opts.timeZone) || SOCIAL_DAY_SLOT_TIME_ZONE;
  const holds = /* @__PURE__ */ new Set([...SOCIAL_DAY_SLOT_STATUSES, ...(opts == null ? void 0 : opts.alsoStatuses) || []]);
  const out = /* @__PURE__ */ new Set();
  for (const row2 of rows2) {
    if (candidate.id && row2.id === candidate.id) continue;
    if (!holds.has(String(row2.status || ""))) continue;
    if (!socialSlotChannelsOverlap(row2.channel, candidate.channel)) continue;
    const day = socialSlotDayKey(row2.scheduledAt, tz);
    if (day) out.add(day);
  }
  return out;
}
var ENTERPRISE_ROLES = Object.freeze({
  CUSTOMER: "customer",
  STAFF: "staff",
  SUPERADMIN: "superadmin"
});
var ENTERPRISE_ROLE_LEVEL = Object.freeze({
  customer: 1,
  staff: 2,
  superadmin: 3
});
var BRAND_STAFF_ALLOWLIST_SOURCE = Object.freeze({
  pavilion: {
    summary: "Better Auth Staff session + StaffRoles / platform_owners; company domain @onpavilion.com (and holdco @hskrg.com for break-glass).",
    domains: ["onpavilion.com", "hskrg.com"],
    envHints: [],
    stores: ["staff_roles / StaffRoles", "platform_owners"]
  },
  businessrocket: {
    summary: "Portal Staff session + isStaffEmail: STAFF_EMAIL_DOMAINS (default businessrocket.ai) or @hskrg.com, then staff_roles.active (missing row still allowed for domain match).",
    domains: ["businessrocket.ai", "hskrg.com"],
    envHints: ["STAFF_EMAIL_DOMAINS"],
    stores: ["staff_roles"]
  },
  auraflux: {
    summary: "user_profiles.role staff|superadmin, or @auraflux.co / @hskrg.com, or AURAFLUX_STAFF_EMAILS; Superadmin emails forced to superadmin only.",
    domains: ["auraflux.co", "hskrg.com"],
    envHints: ["AURAFLUX_STAFF_EMAILS", "AURAFLUX_SUPERADMIN_EMAILS (overrides Superadmin list only)"],
    stores: ["user_profiles.role"]
  },
  rcg: {
    summary: "Owners only (PLAT-577): RCG_STAFF_OWNERS in robertcgregory lib/staff/rcg-brand.ts, Google sign-in; holdco operators land only when listed there.",
    domains: ["robertcgregory.com", "hskrg.com"],
    envHints: [],
    stores: ["RCG_STAFF_OWNERS (code list)"]
  }
});
var BUFFER_LABEL = "Buffer";
var NATIVE_AUTO_LABEL = "Native auto-publish";
var CHANNEL_OFF_LABEL = "Off";
var PAVILION_GBP_OFF_LABEL = "Off (awaiting Google verification)";
var NOT_MANAGED_LABEL = "Not managed";
function staffSurfaceOrg(workspaceId, clients) {
  const id = String(workspaceId || "").replace(/^www\./i, "").trim().toLowerCase();
  const client = findClientOrg(id, clients);
  if (client) return client.id;
  if (id === "auraflux" || id === "af") return "auraflux";
  if (id === "rcg" || id === "robertcgregory") return "rcg";
  if (id === "businessrocket" || id === "br" || id === "business-rocket") return "businessrocket";
  if (id === "pavilion" || id === "op") return "pavilion";
  return "pavilion";
}
var BUFFER_CUTOVER_DEFAULTS = {
  businessrocket: { tiktok: true, google_business: true },
  pavilion: { tiktok: true },
  auraflux: { tiktok: true, google_business: true },
  // PLAT-577: RCG TikTok goes through Buffer (PLAT-241 default carried over).
  rcg: { tiktok: true }
};
function bufferReady(state) {
  return (state == null ? void 0 : state.cutover) === true && (state == null ? void 0 : state.mapped) === true;
}
var NATIVE_CHANNELS = /* @__PURE__ */ new Set(["facebook", "instagram", "linkedin", "youtube"]);
function surface(mode, label, canConnect = false) {
  return {
    mode,
    label,
    applicable: mode === "buffer" || mode === "native",
    buffer: mode === "buffer",
    native: mode === "native",
    byHand: false,
    canConnect
  };
}
var BRAND_BUFFER_WORKSPACES = /* @__PURE__ */ new Set(["businessrocket", "br", "business-rocket", "pavilion", "op", "auraflux", "af", "rcg", "robertcgregory"]);
function cleanWorkspace(workspaceId) {
  return String(workspaceId || "").replace(/^www\./i, "").trim().toLowerCase();
}
function isKnownBufferWorkspace(workspaceId, client) {
  var _a2;
  const id = cleanWorkspace(workspaceId);
  if (client) return Boolean((_a2 = client.bufferWorkspaces) == null ? void 0 : _a2.includes(id));
  return BRAND_BUFFER_WORKSPACES.has(id);
}
function bufferOn(workspaceId, org, client, channel2, buffer) {
  if (buffer && typeof buffer.cutover === "boolean") return bufferReady(buffer);
  if (!isKnownBufferWorkspace(workspaceId, client)) return false;
  const defaults = client ? client.bufferDefaults : BUFFER_CUTOVER_DEFAULTS[org];
  return (defaults == null ? void 0 : defaults[channel2]) === true;
}
function channelSurface(workspaceId, channel2, buffer, clients) {
  const client = findClientOrg(workspaceId, clients);
  const org = staffSurfaceOrg(workspaceId, clients);
  const ch2 = String(channel2 || "").trim().toLowerCase();
  if (ch2 === "google_business" || ch2 === "gbp") {
    if (client == null ? void 0 : client.gbpNotManaged) return surface("not_managed", NOT_MANAGED_LABEL);
    if (!client && org === "pavilion" && isKnownBufferWorkspace(workspaceId, null) && !(buffer && bufferReady(buffer))) {
      return surface("off", PAVILION_GBP_OFF_LABEL);
    }
    return bufferOn(workspaceId, org, client, "google_business", buffer) ? surface("buffer", BUFFER_LABEL) : surface("off", CHANNEL_OFF_LABEL);
  }
  if (ch2 === "tiktok") {
    return bufferOn(workspaceId, org, client, "tiktok", buffer) ? surface("buffer", BUFFER_LABEL) : surface("off", CHANNEL_OFF_LABEL);
  }
  if (NATIVE_CHANNELS.has(ch2)) return surface("native", NATIVE_AUTO_LABEL, true);
  return surface("off", CHANNEL_OFF_LABEL);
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
function nyParts(iso4) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date(iso4));
  const pick3 = (type) => {
    var _a2;
    return Number(((_a2 = parts.find((part) => part.type === type)) == null ? void 0 : _a2.value) || 0);
  };
  return { year: pick3("year"), month: pick3("month"), day: pick3("day") };
}
function grokIsoWeek(iso4) {
  const { year, month, day } = nyParts(iso4);
  const date = new Date(Date.UTC(year, month - 1, day));
  const weekday = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - weekday);
  const start = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date.getTime() - start.getTime()) / 864e5 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}
function grokDayKey(iso4) {
  const { year, month, day } = nyParts(iso4);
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
  const surface2 = channelSurface(brand, channel);
  if (surface2.mode === "not_managed") return { byHand: false, error: "Google Business is not used for this brand." };
  if (surface2.mode === "off") return { byHand: false, error: `${channel === "google_business" ? "Google Business" : "TikTok"} is off for this brand (${surface2.label}).` };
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
    const atMs2 = Date.parse(candidate.scheduledAt);
    const month = grokDayKey(candidate.scheduledAt).slice(0, 7);
    const clash = others.find((row2) => {
      if (row2.channel !== candidate.channel || !HOLDS_MEDIA.has(row2.status) || mediaKey(row2.imageHash) !== image) return false;
      const ms2 = Date.parse(row2.scheduledAt);
      if (!Number.isFinite(ms2) || !Number.isFinite(atMs2)) return true;
      return Math.abs(atMs2 - ms2) < IMAGE_SAME_CHANNEL_DAYS * DAY_MS || grokDayKey(row2.scheduledAt).slice(0, 7) === month;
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
    return { maySend: false, approver: GROK_APPROVER, note: "Pavilion mail uses the PTO address only." };
  }
  if (!input.autoEnabled) return { maySend: false, approver: GROK_APPROVER, note: "Outbound Auto is off." };
  const gate = outboundAutoMayEnable(input);
  if (!gate.ok) return { maySend: false, approver: GROK_APPROVER, note: gate.reason };
  return { maySend: true, approver: GROK_APPROVER, note: "Reviewed. Auto may send this step." };
}

// src/youtube-staff.ts
var CHAPTER_LINE = /^(\d{1,2}:\d{2}(?::\d{2})?)\s+(\S.*)$/;
var PAIN_TITLE2 = /^(stop|tired of|are you|discover|demonstrate|showcase|educate|transform|see how|show how|difficulty|lack of|struggling|fragmented)\b/i;
var DASH2 = /[—–]/;
var THUMB_MAX_BYTES = 2 * 1024 * 1024;
function clean(value) {
  return value.replace(/\s+/g, " ").trim();
}
function norm3(value) {
  return clean(value).toLowerCase().replace(/[.?!]+$/g, "");
}
function copiesBrief(text2, brief) {
  const a = norm3(text2);
  const b = norm3(brief);
  if (!a || !b) return false;
  if (a === b) return true;
  return a.length >= 24 && (b.startsWith(a) || a.startsWith(b));
}
function findInternalName(text2) {
  return findYoutubeInternalPageName(text2);
}
function hasInternalName(text2) {
  return Boolean(findInternalName(text2));
}
function internalNameMessage(fieldLabel, matched) {
  return `${fieldLabel} uses the internal page name "${matched}". Rewrite that phrase as what the viewer sees.`;
}
var PAVILION_ONLY = ["families", "family", "parents", "parent", "pto"];
function findPavilionOnlyWord(text2) {
  for (const word of PAVILION_ONLY) {
    if (new RegExp(`\\b${word}\\b`, "i").test(text2)) return word;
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
function hasDash(text2) {
  return DASH2.test(text2);
}
function parseYoutubeDescription(text2) {
  const chapters = [];
  const prose = [];
  let cta = "";
  for (const raw of text2.replace(/\r/g, "").split("\n")) {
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
  const text2 = at.trim();
  const hms = text2.match(/^(\d+):(\d{2}):(\d{2})$/);
  if (hms) return Number(hms[1]) * 3600 + Number(hms[2]) * 60 + Number(hms[3]);
  const ms2 = text2.match(/^(\d{1,2}):(\d{2})$/);
  if (!ms2) return null;
  return Number(ms2[1]) * 60 + Number(ms2[2]);
}
function chapterProblems(chapters, format, durationSeconds) {
  var _a2;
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
  const last = (_a2 = times[times.length - 1]) != null ? _a2 : 0;
  if (duration >= 60 && last > duration - 10) {
    return "The last chapter must be at least 10 seconds before the video ends.";
  }
  return null;
}
function tagList(tags) {
  const out = [];
  for (const tag of tags) {
    const text2 = tag.replace(/^#+/, "").trim();
    if (text2 && !out.some((have) => have.toLowerCase() === text2.toLowerCase())) out.push(text2);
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
  } else if (PAIN_TITLE2.test(title)) {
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
        message: `${field === "title" ? "Title" : field === "hook" ? "Hook" : field === "body" ? "Description" : "Call to action"} uses the Pavilion word "${word}". Rewrite it for ${brand === "businessrocket" ? "trades customers" : "creators"} (try customers, clients, or viewers).`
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
  var _a2;
  const left = ((_a2 = title.split("|")[0]) == null ? void 0 : _a2.trim()) || title;
  const tags = tagList([left, ...left.split(/\s+/).filter((word) => word.length > 3 && !/^(with|from|your|this|that|into|and|the|for)$/i.test(word))]);
  return tags.slice(0, 5);
}
function regenerateYoutubeField(field, input) {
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
    title: ""
  });
  if (field === "title") {
    if (!drafted.title) return { error: "Could not draft a title from the voiceover." };
    return { title: drafted.title };
  }
  if (field === "hook") {
    const hook = parseYoutubeDescription(drafted.description).hook.trim();
    if (!hook) return { error: "Could not draft a hook from the voiceover." };
    return { hook };
  }
  if (field === "tags") return { tags: tagsFromSpokenTitle(drafted.title) };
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
    const label = "label" in row2 && typeof row2.label === "string" ? row2.label : "";
    return at || label ? { at, label } : null;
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
function shortDay(iso4) {
  const t = Date.parse(iso4);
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

// src/token-health.ts
var SOCIAL_APP_REGISTRY = {
  meta_pavilion_staff: { id: "META_STAFF_APP_ID", secret: "META_STAFF_APP_SECRET" },
  meta_br_smm: { id: "META_APP_ID", secret: "META_APP_SECRET" },
  meta_auraflux: { id: "META_APP_ID", secret: "META_APP_SECRET" },
  tiktok_main: { key: "TIKTOK_CLIENT_KEY", keySecret: "TIKTOK_CLIENT_SECRET" },
  google_youtube: { id: "YOUTUBE_CLIENT_ID", secret: "YOUTUBE_CLIENT_SECRET" },
  google_business: { id: "GOOGLE_BUSINESS_CLIENT_ID", secret: "GOOGLE_BUSINESS_CLIENT_SECRET" },
  linkedin_main: { id: "LINKEDIN_CLIENT_ID", secret: "LINKEDIN_CLIENT_SECRET" }
};
function defaultAppKeyForChannel(product, channel) {
  if (channel === "facebook" || channel === "instagram") {
    if (product === "pavilion") return "meta_pavilion_staff";
    if (product === "businessrocket") return "meta_br_smm";
    return "meta_auraflux";
  }
  if (channel === "tiktok") return "tiktok_main";
  if (channel === "youtube") return "google_youtube";
  if (channel === "google_business") return "google_business";
  if (channel === "linkedin") return "linkedin_main";
  return product === "pavilion" ? "meta_pavilion_staff" : product === "businessrocket" ? "meta_br_smm" : "meta_auraflux";
}
function defaultAppScopeForWorkspace(workspaceId, product) {
  const brand = workspaceId === product || workspaceId === "br" || workspaceId === "hskrg";
  return brand ? "internal_brand" : "customer_saas";
}
function resolveAppCredentials(appKey, env = process.env) {
  var _a2, _b, _c, _d, _e, _f;
  const row2 = SOCIAL_APP_REGISTRY[appKey];
  if (!row2) return null;
  if (row2.key && row2.keySecret) {
    const clientId2 = ((_a2 = env[row2.key]) == null ? void 0 : _a2.trim()) || "";
    const clientSecret2 = ((_b = env[row2.keySecret]) == null ? void 0 : _b.trim()) || "";
    return clientId2 && clientSecret2 ? { clientId: clientId2, clientSecret: clientSecret2 } : null;
  }
  const idName = row2.id;
  const secretName = row2.secret;
  if (!idName || !secretName) return null;
  let clientId = ((_c = env[idName]) == null ? void 0 : _c.trim()) || "";
  let clientSecret = ((_d = env[secretName]) == null ? void 0 : _d.trim()) || "";
  if (appKey === "meta_pavilion_staff" && (!clientId || !clientSecret)) {
    clientId = ((_e = env.META_APP_ID) == null ? void 0 : _e.trim()) || clientId;
    clientSecret = ((_f = env.META_APP_SECRET) == null ? void 0 : _f.trim()) || clientSecret;
  }
  return clientId && clientSecret ? { clientId, clientSecret } : null;
}
var EXPIRING_MS = 24 * 60 * 60 * 1e3;
var NON_REFRESHABLE_EXPIRING_MS = 14 * 24 * 60 * 60 * 1e3;
function expiringWindowMs(input) {
  const n = String(input.network || "").toLowerCase();
  if (n === "facebook" || n === "instagram" || n === "meta") return NON_REFRESHABLE_EXPIRING_MS;
  if (n === "linkedin" && !input.hasRefreshToken) return NON_REFRESHABLE_EXPIRING_MS;
  return EXPIRING_MS;
}
function healthFromExpiresAt(expiresAt, now = Date.now(), opts = {}) {
  var _a2;
  if (!expiresAt) return "ok";
  const t = typeof expiresAt === "number" ? expiresAt : Date.parse(String(expiresAt));
  if (!Number.isFinite(t)) return "ok";
  if (t <= now) return "expired";
  if (t - now <= ((_a2 = opts.windowMs) != null ? _a2 : EXPIRING_MS)) return "expiring";
  return "ok";
}
function tokenHealthBadge(health, expiresAt, now = Date.now(), opts) {
  const h = health || "ok";
  if (h === "revoked") return { label: "Needs reconnect", tone: "bad" };
  if (h === "error") return { label: "Needs reconnect", tone: "bad" };
  if (h === "degraded") return { label: "Check failed, retrying", tone: "warn" };
  if (h === "expired") {
    if (opts == null ? void 0 : opts.refreshable) return { label: "Needs reconnect", tone: "bad" };
    return { label: "Expired", tone: "bad" };
  }
  if (h === "expiring") {
    if (opts == null ? void 0 : opts.refreshable) return { label: "OK", tone: "ok" };
    const t = expiresAt ? typeof expiresAt === "number" ? expiresAt : Date.parse(String(expiresAt)) : NaN;
    if (Number.isFinite(t) && t > now) {
      const days = Math.max(1, Math.ceil((t - now) / (24 * 60 * 60 * 1e3)));
      return { label: `Expires in ${days} day${days === 1 ? "" : "s"}`, tone: "warn" };
    }
    return { label: "Expires soon", tone: "warn" };
  }
  return { label: "OK", tone: "ok" };
}
function accountNeedsReconnect(health) {
  return health === "expired" || health === "revoked" || health === "error";
}
var META_AUTH_ERROR_CODES = /* @__PURE__ */ new Set([190, 102, 10]);
var META_AUTH_SUBCODES = {
  458: "App not installed",
  459: "User checkpointed",
  460: "Password changed",
  463: "Token expired",
  464: "Unconfirmed user",
  467: "Invalid access token"
};
function isMetaAuthErrorCode(code) {
  if (code == null || code === "") return false;
  const n = typeof code === "number" ? code : Number(code);
  if (!Number.isFinite(n)) return false;
  return META_AUTH_ERROR_CODES.has(n);
}
function isPublishAuthFailure(opts) {
  var _a2;
  if (opts.metaCode != null && opts.metaCode !== "" && Number.isFinite(Number(opts.metaCode))) {
    return isMetaAuthErrorCode(opts.metaCode);
  }
  const status = (_a2 = opts.httpStatus) != null ? _a2 : 0;
  if (status === 401) return true;
  if (status && status !== 401) return false;
  return opts.code === "auth";
}
function metaErrorCodeOf(err) {
  var _a2, _b, _c;
  if (!err || typeof err !== "object") return null;
  const e = err;
  for (const v of [e.metaCode, (_a2 = e.error) == null ? void 0 : _a2.code, (_c = (_b = e.body) == null ? void 0 : _b.error) == null ? void 0 : _c.code]) {
    if (v == null || v === "") continue;
    const n = Number(v);
    if (Number.isFinite(n)) return n;
  }
  return null;
}
function authFailureAccountPlatforms(network) {
  const key = String(network || "").trim().toLowerCase();
  if (key === "meta" || key === "facebook") return ["meta", "facebook"];
  if (key === "instagram") return ["instagram"];
  if (key === "gbp" || key === "google_business") return ["google_business"];
  return key ? [key] : [];
}
function authFailureMarksAccount(failedNetwork, accountPlatform) {
  return authFailureAccountPlatforms(failedNetwork).includes(String(accountPlatform || "").trim().toLowerCase());
}
function tokenHealthAlterSql(table) {
  const expires = table === "social_integrations" ? "" : `alter table ${table} add column if not exists expires_at timestamptz;`;
  return `
alter table ${table} add column if not exists app_key text not null default '';
alter table ${table} add column if not exists app_scope text not null default 'internal_brand';
${expires}
alter table ${table} add column if not exists last_checked_at timestamptz;
alter table ${table} add column if not exists health text not null default 'ok';
`.trim();
}
function backfillAppKeySql(table, product, channelColumn = "channel") {
  const meta = defaultAppKeyForChannel(product, "facebook");
  const col = channelColumn;
  return `
update ${table} set app_key = case
  when ${col} in ('facebook','instagram') then '${meta}'
  when ${col} = 'tiktok' then 'tiktok_main'
  when ${col} = 'youtube' then 'google_youtube'
  when ${col} = 'google_business' then 'google_business'
  when ${col} = 'linkedin' then 'linkedin_main'
  else '${meta}'
end
where coalesce(app_key, '') = '';
`.trim();
}

// src/social-connections.ts
function socialAccountHealthMigrationSql(table, opts = {}) {
  var _a2;
  if (!/^[a-z][a-z0-9_]*$/.test(table)) throw new Error("Invalid social account table name");
  const alerts = (_a2 = opts.alertsTable) != null ? _a2 : "social_connection_alerts";
  if (!/^[a-z][a-z0-9_]*$/.test(alerts)) throw new Error("Invalid alerts table name");
  return `
-- PLAT-529: last error / last OK on every social account row (columns, not meta jsonb).
alter table ${table} add column if not exists last_error text;
alter table ${table} add column if not exists last_error_at timestamptz;
alter table ${table} add column if not exists last_ok_at timestamptz;
alter table ${table} add column if not exists last_error_http int;
alter table ${table} add column if not exists health text not null default 'ok';

-- PLAT-529: one open alert per brand:network:class. A repeat does not re-alert; recovery deletes it.
create table if not exists ${alerts} (
  key text primary key,
  brand text not null,
  network text not null,
  class text not null,
  workspace_id text not null default '',
  account_label text not null default '',
  first_failed_at timestamptz not null default now(),
  last_failed_at timestamptz not null default now(),
  last_error text not null default '',
  failures int not null default 1
);
`.trim();
}
function socialConnectionFailing(c) {
  var _a2;
  if (((_a2 = c.allowlist) == null ? void 0 : _a2.state) === "mismatch") return true;
  if (c.status === "error" || c.health === "revoked" || c.health === "expired" || c.health === "error") return true;
  if (c.failingClass && c.failingClass !== "transient" && c.failingClass !== "not_pinned" && c.failingClass !== "expiring") {
    if ((c.failingClass === "auth" || c.failingClass === "wrong_page") && alertSupersededByOk(c)) return false;
    return true;
  }
  return false;
}
function alertSupersededByOk(c) {
  var _a2, _b;
  const ok = c.lastOkAt ? Date.parse(c.lastOkAt) : NaN;
  const since = c.failingSince ? Date.parse(c.failingSince) : NaN;
  const err = c.lastErrorAt ? Date.parse(c.lastErrorAt) : NaN;
  if (!Number.isFinite(ok) || !Number.isFinite(since) || ok <= since) return false;
  if (Number.isFinite(err) && err >= ok) return false;
  if (c.failingClass === "wrong_page" && ((_a2 = c.allowlist) == null ? void 0 : _a2.state) !== "ok" && ((_b = c.allowlist) == null ? void 0 : _b.state) !== "not_set") return false;
  return true;
}
function parseSocialConnections(raw) {
  var _a2, _b, _c, _d, _e, _f;
  if (!Array.isArray(raw)) return [];
  const str = (v) => typeof v === "string" ? v : v == null ? null : String(v);
  const out = [];
  for (const r of raw) {
    if (!r || typeof r !== "object") continue;
    const o = r;
    if (typeof o.brand !== "string" || typeof o.network !== "string") continue;
    const allow = o.allowlist && typeof o.allowlist === "object" ? o.allowlist : null;
    out.push({
      brand: o.brand,
      brandId: (_a2 = str(o.brandId)) != null ? _a2 : void 0,
      network: o.network,
      workspaceId: (_b = str(o.workspaceId)) != null ? _b : void 0,
      accountLabel: (_c = str(o.accountLabel)) != null ? _c : void 0,
      accountRef: (_d = str(o.accountRef)) != null ? _d : void 0,
      connected: o.connected === true,
      status: str(o.status),
      health: str(o.health),
      failingClass: (_e = str(o.failingClass)) != null ? _e : null,
      failingSince: str(o.failingSince),
      lastError: str(o.lastError),
      lastErrorAt: str(o.lastErrorAt),
      lastOkAt: str(o.lastOkAt),
      lastErrorHttp: typeof o.lastErrorHttp === "number" ? o.lastErrorHttp : null,
      reconnectBy: str(o.reconnectBy),
      reconnectUrl: str(o.reconnectUrl),
      allowlist: allow && typeof allow.state === "string" ? __spreadValues({
        state: allow.state,
        expected: Array.isArray(allow.expected) ? allow.expected.map(String) : void 0,
        actual: (_f = str(allow.actual)) != null ? _f : void 0
      }, str(allow.aliasOf) ? { aliasOf: str(allow.aliasOf) } : {}) : null
    });
  }
  return out;
}
function socialAlertKey(brand, network, cls) {
  const n = (s) => String(s || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
  return `${n(brand)}:${n(network)}:${cls}`;
}
function memorySocialAlertStore(seed = []) {
  const rows = new Map(seed.map((r) => [r.key, r]));
  return {
    rows,
    get: async (k) => {
      var _a2;
      return (_a2 = rows.get(k)) != null ? _a2 : null;
    },
    put: async (r) => void rows.set(r.key, r),
    remove: async (k) => void rows.delete(k),
    list: async () => [...rows.values()]
  };
}
function sqlSocialAlertStore(query, table = "social_connection_alerts") {
  if (!/^[a-z][a-z0-9_]*$/.test(table)) throw new Error("Invalid alerts table name");
  const iso4 = (v) => v instanceof Date ? v.toISOString() : String(v || "");
  const toRec = (r) => ({
    key: String(r.key),
    brand: String(r.brand),
    network: String(r.network),
    class: String(r.class),
    workspaceId: String(r.workspace_id || ""),
    accountLabel: String(r.account_label || ""),
    firstFailedAt: iso4(r.first_failed_at),
    lastFailedAt: iso4(r.last_failed_at),
    lastError: String(r.last_error || ""),
    failures: Number(r.failures || 1)
  });
  return {
    async get(key) {
      const res = await query(`select * from ${table} where key = $1`, [key]);
      return res.rows[0] ? toRec(res.rows[0]) : null;
    },
    async put(r) {
      await query(
        `insert into ${table} (key, brand, network, class, workspace_id, account_label, first_failed_at, last_failed_at, last_error, failures)
         values ($1, $2, $3, $4, $5, $6, $7::timestamptz, $8::timestamptz, $9, $10)
         on conflict (key) do update set last_failed_at = excluded.last_failed_at, last_error = excluded.last_error,
           failures = excluded.failures, account_label = excluded.account_label`,
        [r.key, r.brand, r.network, r.class, r.workspaceId || "", r.accountLabel || "", r.firstFailedAt, r.lastFailedAt, r.lastError.slice(0, 500), r.failures]
      );
    },
    async remove(key) {
      await query(`delete from ${table} where key = $1`, [key]);
    },
    async list() {
      const res = await query(`select * from ${table} order by first_failed_at asc`);
      return res.rows.map(toRec);
    }
  };
}
var CLASS_TEXT = {
  auth: "needs reconnect (auth failure)",
  transient: "check failing (provider unreachable)",
  publish: "publish failing",
  wrong_page: "connected to the wrong Page",
  not_pinned: "Page id not pinned",
  expiring: "reconnect due soon",
  paused: "has a paused post past its day (not publishing)"
};
var NETWORK_LABELS = {
  facebook: "Facebook",
  meta: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  google_business: "Google Business",
  tiktok: "TikTok"
};
function socialNetworkLabel(network) {
  return NETWORK_LABELS[network] || network;
}
async function raiseSocialAlert(input) {
  var _a2;
  const key = socialAlertKey(input.brand, input.network, input.class);
  const at = new Date((_a2 = input.now) != null ? _a2 : Date.now()).toISOString();
  const existing = await input.store.get(key);
  const message = String(input.message || "").slice(0, 500);
  if (existing) {
    const record2 = __spreadProps(__spreadValues({}, existing), { lastFailedAt: at, lastError: message || existing.lastError, failures: existing.failures + 1 });
    await input.store.put(record2);
    return { alerted: false, record: record2 };
  }
  const record = {
    key,
    brand: input.brand,
    network: input.network,
    class: input.class,
    workspaceId: input.workspaceId,
    accountLabel: input.accountLabel,
    firstFailedAt: at,
    lastFailedAt: at,
    lastError: message,
    failures: 1
  };
  await input.store.put(record);
  if (input.class === "transient") return { alerted: false, record };
  const title = `${input.brand} ${socialNetworkLabel(input.network)} ${CLASS_TEXT[input.class]}`;
  const body = [
    `${title}.`,
    input.accountLabel ? `Account: ${input.accountLabel}.` : "",
    message ? `Error: ${message}` : "",
    `First seen ${formatEt(at)}.`
  ].filter(Boolean).join("\n");
  await input.send({ key, title, body, record });
  return { alerted: true, record };
}
async function resolveSocialAlert(input) {
  var _a2;
  const classes = (_a2 = input.classes) != null ? _a2 : ["auth", "transient", "publish", "wrong_page", "not_pinned"];
  const cleared = [];
  for (const c of classes) {
    const key = socialAlertKey(input.brand, input.network, c);
    if (await input.store.get(key)) {
      await input.store.remove(key);
      cleared.push(key);
    }
  }
  return cleared;
}
var clip = (s, n) => s.length > n ? `${s.slice(0, n - 1).trimEnd()}\u2026` : s;
function socialConnectionNotifications(opts) {
  var _a2, _b, _c, _d, _e;
  const out = [];
  for (const c of opts.connections) {
    const due = !socialConnectionFailing(c) ? reconnectDueNotification(c, opts.href) : null;
    if (due) out.push(due);
    if (!socialConnectionFailing(c)) continue;
    const cls = ((_a2 = c.allowlist) == null ? void 0 : _a2.state) === "mismatch" ? "wrong_page" : c.failingClass && c.failingClass !== "transient" && c.failingClass !== "expiring" ? c.failingClass : "auth";
    const net = socialNetworkLabel(c.network);
    const err = c.lastError ? `: ${c.lastError.replace(/\s+/g, " ")}` : "";
    const what = cls === "wrong_page" ? `connected to ${((_b = c.allowlist) == null ? void 0 : _b.actual) || "another Page"}, expected ${(((_c = c.allowlist) == null ? void 0 : _c.expected) || []).join(" or ") || "the brand Page"}` : CLASS_TEXT[cls];
    out.push({
      id: `socialconn:${socialAlertKey(c.brand, c.network, cls)}`,
      source: "social",
      brand: c.brand,
      severity: "error",
      title: clip(`Social ${net} ${what}${cls === "wrong_page" ? "" : err}`, 220),
      href: opts.href,
      firstSeen: (_e = (_d = c.failingSince) != null ? _d : c.lastErrorAt) != null ? _e : null,
      resolved: false
    });
  }
  return out;
}
var REMINDER_BUCKETS = [2, 3, 7, 14, 30];
function reconnectDueNotification(c, href, now = Date.now()) {
  if (!c.reconnectBy) return null;
  const t = Date.parse(c.reconnectBy);
  if (!Number.isFinite(t) || t <= now) return null;
  const left = Math.ceil((t - now) / 864e5);
  const bucket = REMINDER_BUCKETS.find((d2) => left <= d2);
  if (!bucket) return null;
  const day = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" }).format(new Date(t));
  return {
    id: `socialconn:${socialAlertKey(c.brand, c.network, "expiring")}:${bucket}d`,
    source: "social",
    brand: c.brand,
    severity: left <= 3 ? "error" : "warning",
    title: `Social ${socialNetworkLabel(c.network)}: reconnect by ${day} (${left} day${left === 1 ? "" : "s"} left). Click to reconnect.`,
    href: c.reconnectUrl || href,
    firstSeen: null,
    resolved: false
  };
}
function socialConnectionsBannerText(connections) {
  const bad = connections.filter(socialConnectionFailing);
  if (!bad.length) return null;
  const names = [...new Set(bad.map((c) => socialNetworkLabel(c.network)))];
  const first = bad[0];
  const tail = first.lastErrorAt ? ` Last error ${formatEt(first.lastErrorAt)}${first.lastError ? `: ${clip(first.lastError, 160)}` : ""}` : "";
  return `${names.join(", ")} ${bad.length === 1 ? "needs" : "need"} attention.${tail}`;
}
function lastErrorLine(c) {
  if (!c.lastErrorAt && !c.lastError) return null;
  const when = c.lastErrorAt ? formatEt(c.lastErrorAt) : "time unknown";
  const http = c.lastErrorHttp ? ` (HTTP ${c.lastErrorHttp})` : "";
  return `Last error ${when}${http}${c.lastError ? `: ${clip(c.lastError, 300)}` : ""}`;
}
function lastOkLine(c) {
  return c.lastOkAt ? `Last OK ${formatEt(c.lastOkAt)}` : "Last OK: never verified";
}
function fleetSetupNotifications(orgs, href = "/staff/diagnostics") {
  var _a2, _b, _c, _d;
  const out = [];
  for (const o of orgs) {
    for (const n of [...(_b = (_a2 = o.social) == null ? void 0 : _a2.needsSetup) != null ? _b : [], ...(_d = (_c = o.blog) == null ? void 0 : _c.needsSetup) != null ? _d : []]) {
      out.push({
        id: `fleet:${o.orgId}:${n.platform}:${n.permission}`,
        source: "fleet",
        brand: o.label,
        severity: "warning",
        title: `Fleet report setup: ${n.platform} needs ${n.permission}. ${n.how}`.slice(0, 220),
        href,
        firstSeen: null,
        resolved: false
      });
    }
  }
  return out;
}
function createTimedCache(opts) {
  let value = null;
  let inflight2 = null;
  const start = (now) => {
    if (!inflight2) {
      inflight2 = opts.load().then((v) => {
        value = { at: now, v };
        return v;
      }).catch(() => value == null ? void 0 : value.v).finally(() => {
        inflight2 = null;
      });
    }
    return inflight2;
  };
  return {
    /** Fresh value, or the last good value when the load is slower than timeoutMs. */
    async get(now = Date.now()) {
      if (value && now - value.at < opts.ttlMs) return value.v;
      const p = start(now);
      let timer;
      const timeout = new Promise((resolve) => {
        var _a2;
        timer = setTimeout(() => resolve(void 0), opts.timeoutMs);
        (_a2 = timer.unref) == null ? void 0 : _a2.call(timer);
      });
      const v = await Promise.race([p, timeout]);
      if (timer) clearTimeout(timer);
      return v != null ? v : value == null ? void 0 : value.v;
    },
    /** Wait for the full load (no timeout). For the notifications page and the mute API. */
    async full(now = Date.now()) {
      if (value && now - value.at < opts.ttlMs) return value.v;
      return start(now);
    },
    /** Seed from a full build (the notifications page) so the banner matches it. */
    set(v, now = Date.now()) {
      value = { at: now, v };
    }
  };
}
async function findNotificationForMute(opts) {
  var _a2;
  const fast = await opts.fast().catch(() => []);
  const hit = fast.find((n) => n.id === opts.id);
  if (hit) return hit;
  const full = await opts.full().catch(() => []);
  return (_a2 = full.find((n) => n.id === opts.id)) != null ? _a2 : null;
}
var ET = "America/New_York";
function formatEt(iso4) {
  if (!iso4) return "never";
  const t = Date.parse(iso4);
  if (!Number.isFinite(t)) return "unknown";
  const s = new Intl.DateTimeFormat("en-US", {
    timeZone: ET,
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(t));
  return `${s.replace(",", "")} ET`;
}
function socialErrorSuperseded(c) {
  const err = c.lastErrorAt ? Date.parse(c.lastErrorAt) : NaN;
  const ok = c.lastOkAt ? Date.parse(c.lastOkAt) : NaN;
  return Number.isFinite(err) && Number.isFinite(ok) && ok > err;
}
function failingSinceText(c) {
  var _a2;
  if (c.failingSince && Number.isFinite(Date.parse(c.failingSince))) return `failing since ${formatEt(c.failingSince)}`;
  if (c.lastErrorAt && Number.isFinite(Date.parse(c.lastErrorAt))) return `failing (first failure not recorded; last failure ${formatEt(c.lastErrorAt)})`;
  if (((_a2 = c.allowlist) == null ? void 0 : _a2.state) === "mismatch") return "failing (wrong Page found by the daily check; no alert recorded yet)";
  return "failing (first failure time not recorded)";
}
function connectionLine(c) {
  var _a2, _b, _c;
  const net = socialNetworkLabel(c.network);
  const who = c.accountLabel ? ` (${c.accountLabel})` : "";
  const parts = [];
  if (!c.connected && !socialConnectionFailing(c)) parts.push("not connected");
  else if (socialConnectionFailing(c)) parts.push(failingSinceText(c));
  else if (c.health === "degraded") parts.push("connected, last check could not reach the provider (retrying)");
  else parts.push("connected");
  if (((_a2 = c.allowlist) == null ? void 0 : _a2.state) === "mismatch") parts.push(`WRONG PAGE: ${c.allowlist.actual || "?"} (expected ${(c.allowlist.expected || []).join(" or ") || "?"})`);
  if (((_b = c.allowlist) == null ? void 0 : _b.state) === "not_set") parts.push("Page id not pinned (allowlist not set)");
  if (((_c = c.allowlist) == null ? void 0 : _c.state) === "ok" && c.allowlist.aliasOf) parts.push(`Page id ${c.allowlist.actual} is the same Page as pinned ${c.allowlist.aliasOf}`);
  if (c.reconnectBy) {
    const left = Math.ceil((Date.parse(c.reconnectBy) - Date.now()) / 864e5);
    const day = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" }).format(new Date(c.reconnectBy));
    parts.push(`RECONNECT BY ${day}${Number.isFinite(left) ? ` (${Math.max(0, left)} day${left === 1 ? "" : "s"})` : ""}${c.reconnectUrl ? `: ${c.reconnectUrl}` : ""}`);
  }
  const stale = !socialConnectionFailing(c) && socialErrorSuperseded(c);
  if (!stale && (c.lastErrorAt || c.lastError)) parts.push(`last error ${formatEt(c.lastErrorAt)}${c.lastErrorHttp ? ` HTTP ${c.lastErrorHttp}` : ""}${c.lastError ? `: ${clip(c.lastError.replace(/\s+/g, " "), 200)}` : ""}`);
  parts.push(`last OK ${formatEt(c.lastOkAt)}`);
  return `- ${c.brand} ${net}${who}: ${parts.join(" \xB7 ")}`;
}
function formatSocialConnectionsSection(connections, opts = {}) {
  var _a2;
  const lines = ["## Social connections"];
  const sorted = [...connections].sort(
    (a, b) => Number(socialConnectionFailing(b)) - Number(socialConnectionFailing(a)) || a.brand.localeCompare(b.brand) || a.network.localeCompare(b.network)
  );
  if (!sorted.length) lines.push("- No brand reported social connections yet.");
  for (const c of sorted) lines.push(connectionLine(c));
  for (const m of (_a2 = opts.missing) != null ? _a2 : []) lines.push(`- ${m}: did not report social connections (brand not on @hskrg/social 1.4 yet, or slice failed)`);
  return lines.join("\n");
}
function socialConnectionsDigest(connections) {
  const bad = connections.filter(socialConnectionFailing);
  if (!bad.length) return null;
  const subject = `Social connections failing: ${bad.length} (${[...new Set(bad.map((c) => `${c.brand} ${socialNetworkLabel(c.network)}`))].slice(0, 4).join(", ")})`;
  const text2 = [
    `${bad.length} social connection${bad.length === 1 ? " is" : "s are"} failing. Fix in each brand's Staff > Social > Accounts.`,
    "",
    ...bad.map(connectionLine),
    "",
    "Sent once a day by the Fleet morning report job, only when something is failing."
  ].join("\n");
  return { subject, text: text2 };
}
var BUSINESS_ROCKET_FACEBOOK_PAGE_ID = "710540378819368";
var FCW_FACEBOOK_PAGE_ID = "111096942077668";
var PAVILION_FACEBOOK_PAGE_ID = "61595750031480";
var AURAFLUX_FACEBOOK_PAGE_ID = "61596156366076";
var ROB_REFERRALS_FACEBOOK_PAGE_ID = "61596463282936";
var AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID = "1458796920643434";
var PAVILION_FACEBOOK_CLASSIC_PAGE_ID = "1470708326116228";
var META_PAGE_ID_ALIASES = {
  [AURAFLUX_FACEBOOK_PAGE_ID]: [AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID],
  [PAVILION_FACEBOOK_PAGE_ID]: [PAVILION_FACEBOOK_CLASSIC_PAGE_ID]
};
var ROB_REFERRALS_YOUTUBE_CHANNEL_ID = "UCDTFPlg5-_DneemxRCDuBmQ";
var PAVILION_LINKEDIN_ORG_URN = "urn:li:organization:146912470";
var AURAFLUX_LINKEDIN_ORG_URN = "urn:li:organization:146922266";
var BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT = "urn:li:organization:110676170";
var PERSONAL_LINKEDIN_WORKSPACES = /* @__PURE__ */ new Set(["rob-referrals"]);
function defaultSocialAllowlist(overrides = {}) {
  const ids = (...v) => v.map((x) => x.trim()).filter(Boolean);
  const base = {
    br: { facebook: ids(BUSINESS_ROCKET_FACEBOOK_PAGE_ID), linkedin: ids(BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT) },
    flooringclearancewarehouse: { facebook: ids(FCW_FACEBOOK_PAGE_ID) },
    pavilion: { facebook: ids(PAVILION_FACEBOOK_PAGE_ID), linkedin: ids(PAVILION_LINKEDIN_ORG_URN) },
    auraflux: { facebook: ids(AURAFLUX_FACEBOOK_PAGE_ID), linkedin: ids(AURAFLUX_LINKEDIN_ORG_URN) },
    "rob-referrals": { facebook: ids(ROB_REFERRALS_FACEBOOK_PAGE_ID), youtube: ids(ROB_REFERRALS_YOUTUBE_CHANNEL_ID) }
  };
  for (const [ws, nets] of Object.entries(overrides)) {
    base[ws] = __spreadValues({}, base[ws] || {});
    for (const [net, list] of Object.entries(nets)) {
      const next = ids(...list || []);
      if (next.length) base[ws][net] = next;
    }
  }
  return base;
}
function normalizeRef(network, ref) {
  const v = String(ref || "").trim();
  if (network === "linkedin" && /^\d+$/.test(v)) return `urn:li:organization:${v}`;
  return v;
}
function checkSocialAllowlist(input) {
  var _a2, _b, _c;
  const list = (_a2 = input.allowlist) != null ? _a2 : defaultSocialAllowlist();
  const net = input.network === "meta" ? "facebook" : input.network;
  const expected = (((_b = list[input.workspaceId]) == null ? void 0 : _b[net]) || []).map((x) => normalizeRef(net, x));
  const actual = normalizeRef(net, input.accountRef || "");
  if (net === "linkedin" && PERSONAL_LINKEDIN_WORKSPACES.has(input.workspaceId)) {
    return { state: "skipped", expected: [], actual };
  }
  if (!actual) return { state: "not_connected", expected, actual: "" };
  if (!expected.length) return { state: "not_set", expected, actual };
  if (expected.includes(actual)) return { state: "ok", expected, actual };
  if (net === "facebook") {
    const aliases = (_c = input.aliases) != null ? _c : META_PAGE_ID_ALIASES;
    const aliasOf = expected.find((id) => (aliases[id] || []).some((a) => String(a).trim() === actual));
    if (aliasOf) return { state: "ok", expected, actual, aliasOf };
  }
  return { state: "mismatch", expected, actual };
}
function isPinnedSocialRef(workspaceId, network, ref, allowlist) {
  return checkSocialAllowlist({ workspaceId, network, accountRef: ref, allowlist }).state === "ok";
}
function squash(s) {
  return String(s || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function allowlistAlertBrand(brand, workspaceId) {
  const ws = String(workspaceId || "").trim();
  const own = !ws || ws === "br" || ws === "op" || ws === "af" || squash(brand).includes(squash(ws)) || squash(ws).includes(squash(brand));
  return own ? brand : `${brand} ${ws}`;
}
function legacyAllowlistAlertBrand(brand, workspaceId) {
  const ws = String(workspaceId || "");
  return `${brand}${ws && ws !== "br" ? ` ${ws}` : ""}`;
}
async function runSocialAllowlistCheck(input) {
  const out = [];
  for (const r of input.rows) {
    const res = checkSocialAllowlist({ workspaceId: r.workspaceId, network: r.network, accountRef: r.accountRef, allowlist: input.allowlist });
    let alerted = false;
    const brand = allowlistAlertBrand(input.brand, r.workspaceId);
    const legacy = legacyAllowlistAlertBrand(input.brand, r.workspaceId);
    const legacyOpen = legacy !== brand && input.store ? Boolean(await input.store.get(socialAlertKey(legacy, r.network, "wrong_page"))) : false;
    const alertBrand = legacyOpen ? legacy : brand;
    if (input.store && input.send) {
      if (res.state === "mismatch") {
        alerted = (await raiseSocialAlert({
          store: input.store,
          send: input.send,
          brand: alertBrand,
          network: r.network,
          class: "wrong_page",
          message: `Connected to ${res.actual}${r.accountLabel ? ` (${r.accountLabel})` : ""}; allowed: ${res.expected.join(", ")}.`,
          workspaceId: r.workspaceId,
          accountLabel: r.accountLabel,
          now: input.now
        })).alerted;
      } else if (res.state === "ok") {
        await resolveSocialAlert({ store: input.store, brand: alertBrand, network: r.network, classes: ["wrong_page"] });
      }
    }
    out.push(__spreadProps(__spreadValues({ workspaceId: r.workspaceId, network: r.network }, res), { alerted }));
  }
  return out;
}
function publishFailureInfo(input) {
  var _a2, _b;
  const err = input.error;
  const pub = err instanceof SocialPublishError ? err : null;
  const message = err instanceof Error ? err.message : String(err != null ? err : "");
  const metaCode = metaErrorCodeOf(err);
  const httpStatus = (_a2 = pub == null ? void 0 : pub.status) != null ? _a2 : null;
  const auth = isPublishAuthFailure({ code: pub == null ? void 0 : pub.code, httpStatus, metaCode });
  const transient = !auth && (pub ? pub.retryable : false);
  return {
    auth,
    transient,
    httpStatus,
    providerCode: metaCode != null ? String(metaCode) : (_b = pub == null ? void 0 : pub.code) != null ? _b : null,
    message,
    markPlatforms: auth ? authFailureAccountPlatforms(input.network) : []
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
  var _a2, _b;
  const now = (_a2 = input.now) != null ? _a2 : Date.now();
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

// src/client-networks.ts
var CFJC_IDS = /* @__PURE__ */ new Set([
  "cashforjunkcarscalgary",
  "cash-for-junk-cars-calgary",
  "cfjc"
]);
var FCW_IDS = /* @__PURE__ */ new Set([
  "flooringclearancewarehouse",
  "flooring-clearance-warehouse",
  "fcw"
]);
var DEFAULT_TENANT_CHANNELS = [
  "facebook",
  "instagram",
  "linkedin",
  "google_business"
];
function isCfjcWorkspace(workspaceId) {
  const key = workspaceId.replace(/^www\./i, "").toLowerCase();
  if (CFJC_IDS.has(key)) return true;
  return key.includes("cashforjunk") || key.includes("cash-for-junk");
}
function isFcwWorkspace(workspaceId) {
  const key = workspaceId.replace(/^www\./i, "").toLowerCase();
  if (FCW_IDS.has(key)) return true;
  return key.includes("flooringclearance") || key.includes("flooring-clearance");
}
function draftNetworksForWorkspace(workspaceId) {
  if (isCfjcWorkspace(workspaceId)) return ["google_business"];
  if (isFcwWorkspace(workspaceId)) return ["facebook", "instagram"];
  return null;
}
function workspaceSocialChannels(workspaceId, channels) {
  const forced = draftNetworksForWorkspace(workspaceId);
  if (forced) return forced;
  if (channels && channels.length) return channels;
  return DEFAULT_TENANT_CHANNELS;
}
function coerceNetworksForWorkspace(workspaceId, networks, channels) {
  const forced = draftNetworksForWorkspace(workspaceId);
  if (forced) return [...forced];
  const allowed = new Set(workspaceSocialChannels(workspaceId, channels));
  const list = (networks || []).map((n) => n === "meta" ? "facebook" : n).filter((n) => allowed.has(n));
  return list.length ? list : [...allowed].slice(0, 1);
}

// src/creative-specs.ts
var CREATIVE_OUTPUT_SAR = "1:1";
var MB = 1024 * 1024;
var GB = 1024 * MB;
var SHORT_FORM_SAFE_ZONE = {
  top: 0.125,
  bottom: 0.34,
  left: 0.11,
  right: 0.28,
  note: "Ads-template figures (TikTok In-Feed, Meta Reels). Organic help publishes no pixels."
};
var FEED_SAFE_ZONE = { top: 0.04, bottom: 0.04, left: 0.04, right: 0.04, note: "HOUSE edge inset." };
var GBP_SQUARE_SAFE_ZONE = {
  top: 0.125,
  bottom: 0.125,
  left: 0.04,
  right: 0.04,
  note: "HOUSE centered 4:3 box (a 1:1 to 4:3 center crop removes 12.5% top and bottom). Live crop unconfirmed."
};
var HOUSE_SHORT = { minDurationSec: 25, maxDurationSec: 62 };
var HOUSE_LONG = { minDurationSec: 55, maxDurationSec: 95 };
var VERTICAL_720_FALLBACK = { width: 720, height: 1280, note: "720x1280 OOM fallback (video/layout.ts)" };
var CREATIVE_PRESETS = [
  {
    id: "tiktok-video",
    label: "TikTok video",
    channel: "tiktok",
    formats: ["short", "reel"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://developers.tiktok.com/docs/en/content-posting-api-media-transfer-guide
    mimes: ["video/mp4", "video/quicktime", "video/webm"],
    caps: { maxBytes: 4 * GB, minWidth: 360, minHeight: 360, maxSide: 4096, minFps: 23, maxFps: 60, maxDurationSec: 600 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "TikTok Content Posting API media guide. 1080x1920 is the usual full-screen target, not a cited organic rule."
  },
  {
    id: "instagram-reel",
    label: "Instagram Reel",
    channel: "instagram",
    formats: ["reel", "short"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    // https://help.instagram.com/1038071743007909 (min 30 fps, min 720 px)
    mimes: ["video/mp4", "video/quicktime"],
    caps: { maxBytes: 300 * MB, minWidth: 720, maxWidth: 1920, minFps: 23, maxFps: 60, minDurationSec: 3, maxDurationSec: 900 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "Instagram Graph API Reels: MP4/MOV, 3s to 15 min, 300 MB, max width 1920."
  },
  {
    id: "instagram-story-video",
    label: "Instagram Story video",
    channel: "instagram",
    formats: ["story"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    mimes: ["video/mp4", "video/quicktime"],
    caps: { maxBytes: 100 * MB, maxWidth: 1920, minDurationSec: 3, maxDurationSec: 60 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "Instagram Graph API Stories video: 3 to 60s, 100 MB, max width 1920."
  },
  {
    id: "instagram-story-image",
    label: "Instagram Story image",
    channel: "instagram",
    formats: ["story"],
    kind: "image",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    mimes: ["image/jpeg"],
    caps: { maxBytes: 8 * MB },
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "Instagram Graph API Stories image: JPEG, 8 MB, 9:16 recommended."
  },
  {
    id: "instagram-feed",
    label: "Instagram feed image",
    channel: "instagram",
    formats: ["feed", "carousel"],
    kind: "image",
    width: 1080,
    height: 1350,
    aspect: "4:5",
    // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
    // JPEG, 8 MB, aspect 4:5 to 1.91:1, width 320 to 1440. PNG is accepted at publish (platform
    // transcodes) but the API documents JPEG, so approve asks for JPEG on new renders.
    mimes: ["image/jpeg", "image/png"],
    caps: { maxBytes: 8 * MB, minWidth: 320, maxWidth: 1440 },
    safeZone: FEED_SAFE_ZONE,
    source: "Instagram Graph API image: JPEG, 8 MB, 4:5 to 1.91:1, width 320 to 1440."
  },
  {
    id: "youtube-short",
    label: "YouTube Short",
    channel: "youtube",
    formats: ["short"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    accept: [VERTICAL_720_FALLBACK],
    // https://support.google.com/youtube/answer/15424877 (up to 3 min), /10059070 (1080p app cap)
    mimes: ["video/mp4", "video/quicktime", "video/webm"],
    caps: { maxDurationSec: 180 },
    house: HOUSE_SHORT,
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "YouTube Shorts: square or vertical, up to 3 min. Shorts player safe pixels are unknown."
  },
  {
    id: "youtube-long",
    label: "YouTube video",
    channel: "youtube",
    formats: ["video", "feed"],
    kind: "video",
    width: 1920,
    height: 1080,
    aspect: "16:9",
    accept: [{ width: 1280, height: 720, note: "1280x720 RAM fallback (official 720p size)" }],
    // https://support.google.com/youtube/answer/6375112 (16:9, 1920x1080 and 1280x720 listed)
    mimes: ["video/mp4", "video/quicktime", "video/webm"],
    caps: {},
    house: HOUSE_LONG,
    safeZone: FEED_SAFE_ZONE,
    source: "YouTube upload: 16:9, 1920x1080 recommended, 1280x720 listed. Max duration not limiting here."
  },
  {
    id: "youtube-thumbnail",
    label: "YouTube thumbnail",
    channel: "youtube",
    // Selected with `thumbnail: true`, not by format.
    formats: ["video"],
    kind: "image",
    width: 1920,
    height: 1080,
    aspect: "16:9",
    accept: [
      { width: 1280, height: 720, note: "official minimum 1280x720 for the Staff check" },
      { width: 1600, height: 900, note: "current 16:9 canvas" }
    ],
    // https://support.google.com/youtube/answer/72431 (JPG/PNG, 50 MB desktop, min width 640)
    // HOUSE: Staff keeps a 2 MB cap (youtube-staff.ts) until storage allows more.
    mimes: ["image/jpeg", "image/png"],
    // Official minimum width 640. The 1280x720 floor is the existing HOUSE Staff check (youtube-staff.ts).
    caps: { maxBytes: 2 * MB, minWidth: 640 },
    safeZone: FEED_SAFE_ZONE,
    source: "YouTube thumbnail: JPG/PNG, 50 MB official, 2 MB HOUSE Staff cap, min width 640 (HOUSE 1280x720)."
  },
  {
    id: "facebook-feed",
    label: "Facebook feed image",
    channel: "facebook",
    formats: ["feed", "carousel"],
    kind: "image",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    accept: [
      { width: 1080, height: 1350, note: "4:5 option (Meta Feed ads recommend 4:5)" },
      { width: 1440, height: 1800, note: "4:5 option at the ads-guide size" }
    ],
    // https://developers.facebook.com/docs/graph-api/reference/page/photos/ (10 MB; PNG under 1 MB recommended)
    mimes: ["image/jpeg", "image/png", "image/gif", "image/bmp", "image/tiff"],
    caps: { maxBytes: 10 * MB },
    safeZone: FEED_SAFE_ZONE,
    source: "Facebook Page photos: JPEG/PNG/GIF/BMP/TIFF, 10 MB. No organic aspect rule; 1:1 and 4:5 both valid."
  },
  {
    id: "linkedin-image",
    label: "LinkedIn image",
    channel: "linkedin",
    formats: ["feed"],
    kind: "image",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    accept: [{ width: 1080, height: 1350, note: "4:5 option" }],
    // https://www.linkedin.com/help/linkedin/answer/a527229 (5 MB, min 552x276, aspect 3:1 to 4:5)
    mimes: ["image/jpeg", "image/png", "image/gif"],
    caps: { maxBytes: 5 * MB, minWidth: 552, minHeight: 276 },
    safeZone: FEED_SAFE_ZONE,
    source: "LinkedIn photo post: 5 MB, min 552x276, aspect 3:1 to 4:5."
  },
  {
    id: "linkedin-link",
    label: "LinkedIn link preview",
    channel: "linkedin",
    formats: ["feed"],
    kind: "image",
    width: 1200,
    height: 627,
    aspect: "1.91:1",
    // https://www.linkedin.com/help/linkedin/answer/a563309 and /a521928 (1.91:1, 1200x627, 5 MB)
    mimes: ["image/jpeg", "image/png"],
    caps: { maxBytes: 5 * MB, minWidth: 200 },
    safeZone: FEED_SAFE_ZONE,
    source: "LinkedIn link preview: 1.91:1 at 1200x627, 5 MB. Used when the post has a linkUrl."
  },
  {
    id: "gbp-photo",
    label: "Google Business photo",
    channel: "google_business",
    formats: ["feed"],
    kind: "image",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    // https://support.google.com/business/answer/6103862 (JPG/PNG, 10 KB to 5 MB, rec 720x720, min 250x250)
    // The posts API publishes no post aspect. A 4:3 crop is observed by third parties, not official.
    mimes: ["image/jpeg", "image/png"],
    // Official hard minimum is 250x250; 720x720 is Google's recommendation (the preset target covers it).
    caps: { maxBytes: 5 * MB, minBytes: 10 * 1024, minWidth: 250, minHeight: 250 },
    safeZone: GBP_SQUARE_SAFE_ZONE,
    source: "Google Business photos: JPG/PNG, 10 KB to 5 MB, min 250x250, 720x720 recommended."
  },
  {
    id: "gbp-photo-4x3",
    label: "Google Business photo (4:3)",
    channel: "google_business",
    formats: ["feed"],
    kind: "image",
    width: 1200,
    height: 900,
    aspect: "4:3",
    // Same official file rules as gbp-photo. 4:3 is the default (SOCIAL_GBP_4X3=0 falls back to 1:1); a 1:1 post letterboxed live.
    mimes: ["image/jpeg", "image/png"],
    caps: { maxBytes: 5 * MB, minBytes: 10 * 1024, minWidth: 250, minHeight: 250 },
    safeZone: FEED_SAFE_ZONE,
    source: "Google Business photos file rules; 4:3 canvas is the default."
  },
  // PLAT-476: listed so Staff can name these types. No official numbers were cited yet, so caps are
  // empty and verified is false. Fill them in only from the platform's own page.
  {
    id: "linkedin-video",
    label: "LinkedIn video (unverified)",
    channel: "linkedin",
    formats: ["video"],
    kind: "video",
    width: 1080,
    height: 1080,
    aspect: "1:1",
    mimes: ["video/mp4"],
    caps: {},
    safeZone: FEED_SAFE_ZONE,
    source: "UNVERIFIED: no LinkedIn page cited yet. 1080x1080 is the HOUSE render target.",
    rendererWired: false,
    verified: false
  },
  {
    id: "facebook-reel",
    label: "Facebook Reel (unverified)",
    channel: "facebook",
    formats: ["reel", "short"],
    kind: "video",
    width: 1080,
    height: 1920,
    aspect: "9:16",
    mimes: ["video/mp4"],
    caps: {},
    safeZone: SHORT_FORM_SAFE_ZONE,
    source: "UNVERIFIED: no Facebook Reels publishing page cited yet. 1080x1920 is the HOUSE 9:16 target.",
    rendererWired: false,
    verified: false
  },
  {
    id: "gbp-video",
    label: "Google Business video (unverified)",
    channel: "google_business",
    formats: ["video"],
    kind: "video",
    width: 1920,
    height: 1080,
    aspect: "16:9",
    mimes: ["video/mp4"],
    caps: {},
    safeZone: FEED_SAFE_ZONE,
    source: "UNVERIFIED: no Google Business video page cited yet. 16:9 1920x1080 is the HOUSE target.",
    rendererWired: false,
    verified: false
  }
];
function gbp4x3Enabled(env = process.env) {
  return !/^(0|false|no|off)$/i.test(String(env.SOCIAL_GBP_4X3 || "").trim());
}
function creativePresetFor(input) {
  const byId = (id) => CREATIVE_PRESETS.find((p) => p.id === id) || null;
  const fmt = String(input.format || "feed");
  if (input.thumbnail) return input.channel === "youtube" ? byId("youtube-thumbnail") : null;
  if (input.channel === "linkedin" && input.kind === "image") {
    return input.linkUrl ? byId("linkedin-link") : byId("linkedin-image");
  }
  if (input.channel === "google_business") {
    if (input.kind !== "image") return null;
    return gbp4x3Enabled(input.env) ? byId("gbp-photo-4x3") : byId("gbp-photo");
  }
  if (input.channel === "youtube") {
    if (input.kind !== "video") return null;
    return fmt === "short" ? byId("youtube-short") : byId("youtube-long");
  }
  if (input.channel === "instagram") {
    if (fmt === "story") return input.kind === "video" ? byId("instagram-story-video") : byId("instagram-story-image");
    if (input.kind === "video") return byId("instagram-reel");
    return byId("instagram-feed");
  }
  if (input.channel === "tiktok") return input.kind === "video" ? byId("tiktok-video") : null;
  if (input.channel === "facebook") return input.kind === "image" ? byId("facebook-feed") : null;
  return null;
}
function safeBox(preset, width, height) {
  const z = preset.safeZone;
  const x = Math.round(width * z.left);
  const y = Math.round(height * z.top);
  return { x, y, w: Math.round(width * (1 - z.left - z.right)), h: Math.round(height * (1 - z.top - z.bottom)) };
}
function logoBox(preset, width, height, markAspect = 1) {
  const box = safeBox(preset, width, height);
  const w = Math.round(width * 0.1);
  const h = Math.round(w / Math.max(0.2, markAspect));
  const clear = Math.round(h * 0.5);
  return { x: box.x + clear, y: box.y + box.h - h - clear, w, h };
}
var ASPECT_TOLERANCE = 0.02;
function within(inner, outer) {
  return inner.x >= outer.x && inner.y >= outer.y && inner.x + inner.w <= outer.x + outer.w && inner.y + inner.h <= outer.y + outer.h;
}
function mb(n) {
  return n >= MB ? `${Math.round(n / MB * 10) / 10} MB` : `${Math.round(n / 1024)} KB`;
}
function validateCreative(input) {
  var _a2, _b, _c;
  const { media, stage } = input;
  const preset = creativePresetFor(__spreadProps(__spreadValues({}, input), { kind: media.kind }));
  const errors = [];
  const warnings = [];
  const unchecked = [];
  let fallback;
  if (!preset) {
    return { ok: true, preset: null, errors, warnings, unchecked: ["preset"] };
  }
  const presetIssue = (issue) => (stage === "approve" ? errors : warnings).push(issue);
  const strict = stage === "approve" && input.strict === true && preset.verified !== false;
  const aspectIssue = (issue) => (stage === "approve" && (strict || preset.rendererWired !== false) ? errors : warnings).push(issue);
  const cap = preset.caps;
  if (media.mime) {
    const mime = media.mime.toLowerCase().split(";")[0].trim();
    if (!preset.mimes.includes(mime)) {
      errors.push({ field: "mime", code: "type_not_allowed", message: `${preset.label} needs ${preset.mimes.join(", ")} (got ${mime}).` });
    } else if (stage === "approve" && media.newRender && preset.id === "instagram-feed" && mime !== "image/jpeg") {
      warnings.push({ field: "mime", code: "prefer_jpeg", message: "Instagram documents JPEG. PNG is accepted after transcode." });
    }
  } else unchecked.push("mime");
  if (typeof media.bytes === "number") {
    if (cap.maxBytes && media.bytes > cap.maxBytes) {
      if (preset.id === "youtube-thumbnail") {
        warnings.push({ field: "bytes", code: "recompress_on_upload", message: `${preset.label} is ${mb(media.bytes)}. It is recompressed under ${mb(cap.maxBytes)} at upload.` });
      } else {
        errors.push({ field: "bytes", code: "too_large", message: `${preset.label} is ${mb(media.bytes)}. The limit is ${mb(cap.maxBytes)}.` });
      }
    }
    if (cap.minBytes && media.bytes < cap.minBytes) {
      errors.push({ field: "bytes", code: "too_small", message: `${preset.label} is ${mb(media.bytes)}. The minimum is ${mb(cap.minBytes)}.` });
    }
    if (preset.id === "facebook-feed" && media.mime === "image/png" && media.bytes > MB) {
      warnings.push({ field: "bytes", code: "png_over_1mb", message: "Meta recommends PNG under 1 MB or it may look pixelated." });
    }
  } else unchecked.push("bytes");
  if (typeof media.width === "number" && typeof media.height === "number" && media.width > 0 && media.height > 0) {
    const { width: w, height: h } = media;
    if (cap.minWidth && w < cap.minWidth) errors.push({ field: "width", code: "below_min", message: `${preset.label} is ${w}px wide. The minimum is ${cap.minWidth}px.` });
    if (cap.minHeight && h < cap.minHeight) errors.push({ field: "height", code: "below_min", message: `${preset.label} is ${h}px tall. The minimum is ${cap.minHeight}px.` });
    if (cap.maxWidth && w > cap.maxWidth) errors.push({ field: "width", code: "above_max", message: `${preset.label} is ${w}px wide. The maximum is ${cap.maxWidth}px.` });
    if (cap.maxSide && Math.max(w, h) > cap.maxSide) errors.push({ field: "width", code: "above_max", message: `${preset.label} is ${w}x${h}. The maximum side is ${cap.maxSide}px.` });
    const exact = w === preset.width && h === preset.height;
    const alt = (preset.accept || []).find((a) => a.width === w && a.height === h);
    if (alt) fallback = alt.note;
    if (!exact && !alt) {
      const want = preset.width / preset.height;
      const got = w / h;
      if (Math.abs(got - want) / want > ASPECT_TOLERANCE) {
        aspectIssue({ field: "aspect", code: "wrong_aspect", message: `${preset.label} needs ${preset.aspect} (${preset.width}x${preset.height}). This is ${w}x${h}.` });
      } else {
        if (strict) {
          errors.push({
            field: "width",
            code: "not_exact_size",
            message: `${preset.label} must be exactly ${preset.width}x${preset.height}. This is ${w}x${h}. Use Conform in Write or upload it again so Staff conforms it.`
          });
        } else {
          warnings.push({ field: "width", code: "wrong_size", message: `${preset.label} renders at ${preset.width}x${preset.height}. This is ${w}x${h}.` });
        }
      }
    }
  } else unchecked.push("pixels");
  if (media.kind === "video") {
    if (typeof media.durationSec === "number") {
      const d2 = media.durationSec;
      if (cap.maxDurationSec && d2 > cap.maxDurationSec) errors.push({ field: "duration", code: "above_platform_cap", message: `${preset.label} is ${d2.toFixed(1)}s. The platform limit is ${cap.maxDurationSec}s.` });
      if (cap.minDurationSec && d2 < cap.minDurationSec) errors.push({ field: "duration", code: "below_platform_min", message: `${preset.label} is ${d2.toFixed(1)}s. The platform minimum is ${cap.minDurationSec}s.` });
      if (preset.house && (d2 < preset.house.minDurationSec || d2 > preset.house.maxDurationSec)) {
        presetIssue({ field: "duration", code: "outside_house_band", message: `${preset.label} is ${d2.toFixed(1)}s. The house band is ${preset.house.minDurationSec} to ${preset.house.maxDurationSec}s.` });
      }
    } else unchecked.push("duration");
    if (typeof media.fps === "number") {
      if (cap.minFps && media.fps < cap.minFps || cap.maxFps && media.fps > cap.maxFps) {
        errors.push({ field: "fps", code: "fps_out_of_range", message: `${preset.label} is ${media.fps} fps. Allowed is ${(_a2 = cap.minFps) != null ? _a2 : 1} to ${(_b = cap.maxFps) != null ? _b : 120} fps.` });
      }
    }
    if (media.burnedCaptions === true) presetIssue({ field: "captions", code: "burned_captions", message: "Burned-in captions are not allowed. Re-render without captions." });
    if (media.newRender && media.hasEndCard === false) presetIssue({ field: "end_card", code: "missing_end_card", message: "A new render needs the brand end card in the last 2 to 3 seconds." });
    if (media.newRender && media.hasEndCard === void 0) unchecked.push("end_card");
  }
  if (((_c = media.overlays) == null ? void 0 : _c.length) && typeof media.width === "number" && typeof media.height === "number") {
    const box = safeBox(preset, media.width, media.height);
    for (const o of media.overlays) {
      if (o.kind === "logo" && media.historical) continue;
      if (!within(o, box)) {
        presetIssue({
          field: "safe_zone",
          code: `${o.kind}_outside_safe_box`,
          message: `The ${o.kind.replace("_", " ")} sits outside the safe area for ${preset.label} (${preset.safeZone.note}).`
        });
      }
    }
  }
  return { ok: errors.length === 0, preset, errors, warnings, fallback, unchecked };
}
function creativeCheckMessage(check) {
  return check.errors.map((e) => e.message).join(" ");
}
async function probeRemoteMedia(url, kind, fetchImpl = fetch) {
  try {
    const signal = AbortSignal.timeout(5e3);
    if (kind === "video") {
      const res2 = await fetchImpl(url, { method: "HEAD", signal });
      if (!res2.ok) return {};
      const len2 = Number(res2.headers.get("content-length") || 0);
      return { mime: res2.headers.get("content-type") || void 0, bytes: len2 > 0 ? len2 : void 0 };
    }
    const res = await fetchImpl(url, { headers: { range: "bytes=0-65535" }, signal });
    if (!res.ok && res.status !== 206) return {};
    const buf = new Uint8Array(await res.arrayBuffer());
    const size = imageSizeFromBytes(buf);
    const range = res.headers.get("content-range") || "";
    const total = Number(range.split("/")[1] || 0);
    const len = res.status === 206 ? total : Number(res.headers.get("content-length") || buf.length);
    return {
      mime: (size == null ? void 0 : size.mime) || res.headers.get("content-type") || void 0,
      bytes: len > 0 ? len : void 0,
      width: size == null ? void 0 : size.width,
      height: size == null ? void 0 : size.height
    };
  } catch (e) {
    return {};
  }
}
async function publishCreativeProblems(post, fetchImpl = fetch) {
  const errors = [];
  const warnings = [];
  const run = async (url, kind, thumbnail = false) => {
    if (!/^https:\/\//i.test(url)) return;
    const probed = await probeRemoteMedia(url, kind, fetchImpl);
    const check = validateCreative({
      channel: post.channel,
      format: post.format,
      linkUrl: post.linkUrl,
      thumbnail,
      stage: "publish",
      media: __spreadValues({ kind, url }, probed)
    });
    if (thumbnail) warnings.push(...check.errors);
    else errors.push(...check.errors);
    warnings.push(...check.warnings);
  };
  if (post.videoUrl) await run(post.videoUrl, "video");
  for (const url of (post.imageUrls || []).slice(0, 10)) await run(url, "image");
  if (post.thumbnailUrl) await run(post.thumbnailUrl, "image", true);
  return { errors, warnings };
}
async function bufferCreativeProblem(post, fetchImpl = fetch) {
  const res = await publishCreativeProblems(
    {
      channel: post.channel,
      format: post.channel === "tiktok" ? "short" : post.channel === "instagram" && post.mediaKind === "video" ? "reel" : "feed",
      imageUrls: post.mediaKind === "image" ? [post.mediaUrl] : [],
      videoUrl: post.mediaKind === "video" ? post.mediaUrl : null
    },
    fetchImpl
  );
  return res.errors.length ? res.errors.map((e) => e.message).join(" ") : null;
}
var ASPECT_SIZES = {
  "9:16": { width: 1080, height: 1920 },
  "16:9": { width: 1920, height: 1080 },
  "1:1": { width: 1080, height: 1080 },
  "4:5": { width: 1080, height: 1350 }
};
async function approveCreativeProblems(row2, fetchImpl = fetch, opts = {}) {
  const errors = [];
  const warnings = [];
  const strict = opts.strict === true;
  const channel = String(row2.channel);
  const format = String(row2.format || (row2.videoUrl ? channel === "youtube" ? "video" : "short" : "feed"));
  const meta = row2.aiMeta || {};
  const push = (c) => {
    errors.push(...c.errors);
    warnings.push(...c.warnings);
  };
  if (row2.videoUrl && /^https:\/\//i.test(row2.videoUrl)) {
    const probed = await probeRemoteMedia(row2.videoUrl, "video", fetchImpl);
    const aspect2 = typeof meta.videoAspectRatio === "string" ? meta.videoAspectRatio : "";
    const storedW = Number(meta.videoWidth || 0);
    const storedH = Number(meta.videoHeight || 0);
    const dims = storedW > 0 && storedH > 0 ? { width: storedW, height: storedH } : probed.width && probed.height ? { width: probed.width, height: probed.height } : ASPECT_SIZES[aspect2];
    const durationMs = Number(meta.videoDurationMs || 0);
    const fmt = channel === "youtube" && aspect2 === "16:9" ? "video" : format;
    push(
      validateCreative({
        channel,
        format: fmt,
        stage: "approve",
        strict,
        media: __spreadProps(__spreadValues(__spreadValues({
          kind: "video"
        }, probed), dims || {}), {
          durationSec: durationMs > 0 ? durationMs / 1e3 : void 0,
          // Our renderer never burns captions (renderSocialVideo passes empty captions).
          burnedCaptions: typeof meta.videoCaptionsBurned === "boolean" ? meta.videoCaptionsBurned : void 0,
          hasEndCard: typeof meta.videoEndCard === "boolean" ? meta.videoEndCard : void 0,
          newRender: meta.videoEndCard !== void 0
        })
      })
    );
  }
  for (const url of (row2.imageUrls || []).slice(0, 10)) {
    if (!/^https:\/\//i.test(url)) continue;
    if (row2.videoUrl) break;
    const probed = await probeRemoteMedia(url, "image", fetchImpl);
    push(validateCreative({ channel, format, linkUrl: row2.linkUrl, stage: "approve", strict, media: __spreadValues({ kind: "image", url }, probed) }));
  }
  if (row2.thumbnailUrl && channel === "youtube" && format === "video" && /^https:\/\//i.test(row2.thumbnailUrl)) {
    const probed = await probeRemoteMedia(row2.thumbnailUrl, "image", fetchImpl);
    push(validateCreative({ channel, format, thumbnail: true, stage: "approve", strict, media: __spreadValues({ kind: "image" }, probed) }));
  }
  return { errors, warnings };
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
async function tokenRequest(ctx, label, params) {
  var _a2;
  const { data } = await requestJson(
    ctx,
    label,
    `${API}/oauth/token/`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "Cache-Control": "no-cache" },
      body: new URLSearchParams(params)
    },
    tiktokClassify
  );
  const t = (_a2 = data == null ? void 0 : data.data) != null ? _a2 : data;
  if (!(t == null ? void 0 : t.access_token)) throw new SocialPublishError("auth", `${label}: no access token returned.`);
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
  var _a2;
  const ctx = resolveSocialContext(context);
  const { data } = await requestJson(
    ctx,
    "TikTok creator info",
    `${API}/post/publish/creator_info/query/`,
    jsonPost(accessToken, {}),
    tiktokClassify
  );
  return (_a2 = data == null ? void 0 : data.data) != null ? _a2 : {};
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
    var _a2, _b, _c, _d, _e, _f, _g;
    const c = expectProvider(creds, "tiktok");
    const creator = await tiktokCreatorInfo(c.accessToken, ctx);
    const options = (_a2 = creator.privacy_level_options) != null ? _a2 : [];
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

// src/youtube-thumbnail.ts
var YOUTUBE_THUMBNAIL_MAX_BYTES = 2 * 1024 * 1024;
var BOXES = [
  { width: 1920, height: 1080 },
  { width: 1280, height: 720 }
];
var QUALITIES = [88, 80, 72, 64, 56, 48];
function mb2(n) {
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
function thumbnailContentType(bytes, url = "") {
  var _a2;
  const sniffed = (_a2 = imageSizeFromBytes(bytes)) == null ? void 0 : _a2.mime;
  if (sniffed === "image/png") return "image/png";
  if (sniffed === "image/jpeg") return "image/jpeg";
  return /\.png(\?|$)/i.test(url) ? "image/png" : "image/jpeg";
}
async function loadSharp() {
  var _a2;
  try {
    const mod = await import("sharp");
    return ((_a2 = mod.default) != null ? _a2 : mod) || null;
  } catch (e) {
    return null;
  }
}
async function fitYouTubeThumbnail(input, opts = {}) {
  var _a2;
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const maxBytes = (_a2 = opts.maxBytes) != null ? _a2 : YOUTUBE_THUMBNAIL_MAX_BYTES;
  if (bytes.byteLength <= maxBytes) {
    return { bytes, contentType: thumbnailContentType(bytes, opts.url), note: "" };
  }
  const sharp = opts.sharp === void 0 ? await loadSharp() : opts.sharp;
  if (!sharp) {
    throw new Error(`YouTube thumbnail is ${mb2(bytes.byteLength)}. The limit is ${mb2(maxBytes)}, and no image encoder is available to shrink it.`);
  }
  const source = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let smallest = bytes.byteLength;
  for (const box of BOXES) {
    for (const quality of QUALITIES) {
      const out = await sharp(source, { failOn: "none" }).rotate().resize({ width: box.width, height: box.height, fit: "inside", withoutEnlargement: true }).jpeg({ quality, mozjpeg: true }).toBuffer();
      smallest = Math.min(smallest, out.byteLength);
      if (out.byteLength <= maxBytes) {
        return {
          bytes: new Uint8Array(out.buffer, out.byteOffset, out.byteLength),
          contentType: "image/jpeg",
          note: `Thumbnail was ${mb2(bytes.byteLength)}; sent as a ${mb2(out.byteLength)} JPEG (quality ${quality}, within ${box.width}x${box.height}).`
        };
      }
    }
  }
  throw new Error(`YouTube thumbnail is ${mb2(bytes.byteLength)} and could not be brought under ${mb2(maxBytes)} (best ${mb2(smallest)}).`);
}
var YOUTUBE_THUMBNAIL_MIN_WIDTH = 1280;
function ladderPlan(step3, src) {
  const hd = { width: YOUTUBE_THUMBNAIL_MIN_WIDTH, height: 720 };
  if (step3 === 1) {
    const box = src ? { width: src.width, height: src.height } : { width: 3840, height: 2160 };
    return [85, 78].map((quality) => ({ box, fit: "inside", quality }));
  }
  if (step3 === 2) return [82, 75].map((quality) => ({ box: hd, fit: "cover", quality }));
  return [
    ...[65, 55, 45, 35].map((quality) => ({ box: hd, fit: "cover", quality })),
    ...[50, 35].map((quality) => ({ box: { width: 960, height: 540 }, fit: "cover", quality }))
  ];
}
async function remediateYouTubeThumbnail(input, step3, opts = {}) {
  var _a2, _b, _c;
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const maxBytes = (_a2 = opts.maxBytes) != null ? _a2 : YOUTUBE_THUMBNAIL_MAX_BYTES;
  const sharp = opts.sharp === void 0 ? await loadSharp() : opts.sharp;
  if (!sharp) throw new Error("No image encoder (sharp) is available on this host to re-encode the thumbnail.");
  const src = imageSizeFromBytes(bytes);
  const source = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let best = null;
  for (const enc2 of ladderPlan(step3, src)) {
    const out2 = await sharp(source, { failOn: "none" }).rotate().resize({ width: enc2.box.width, height: enc2.box.height, fit: enc2.fit, withoutEnlargement: true, position: "centre" }).jpeg({ quality: enc2.quality, mozjpeg: true }).toBuffer();
    if (!best || out2.byteLength < best.out.byteLength) best = { out: out2, enc: enc2 };
    if (out2.byteLength <= maxBytes) {
      best = { out: out2, enc: enc2 };
      break;
    }
  }
  const { out, enc } = best;
  const size = imageSizeFromBytes(out);
  const width = (_b = size == null ? void 0 : size.width) != null ? _b : src ? Math.min(src.width, enc.box.width) : enc.box.width;
  const height = (_c = size == null ? void 0 : size.height) != null ? _c : src ? Math.min(src.height, enc.box.height) : enc.box.height;
  const fits = out.byteLength <= maxBytes;
  const what = step3 === 1 ? "Re-encoded" : step3 === 2 ? "Resized and re-encoded" : "Aggressively re-encoded";
  const small = width < YOUTUBE_THUMBNAIL_MIN_WIDTH ? ` (under the ${YOUTUBE_THUMBNAIL_MIN_WIDTH} px width YouTube recommends)` : "";
  const note = `${what} the thumbnail: ${mb2(bytes.byteLength)} to ${mb2(out.byteLength)} JPEG, quality ${enc.quality}, ${width}x${height}${small}${fits ? "" : `, still over ${mb2(maxBytes)}`}.`;
  return { bytes: new Uint8Array(out.buffer, out.byteOffset, out.byteLength), contentType: "image/jpeg", fits, width, height, note };
}
async function youtubeThumbnailForUpload(input, opts = {}) {
  var _a2;
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const maxBytes = (_a2 = opts.maxBytes) != null ? _a2 : YOUTUBE_THUMBNAIL_MAX_BYTES;
  if (bytes.byteLength <= maxBytes) {
    return { thumb: { bytes, contentType: thumbnailContentType(bytes, opts.url), note: "" } };
  }
  const sharp = opts.sharp === void 0 ? await loadSharp() : opts.sharp;
  const skipped = (why) => `Published without the custom thumbnail: it is ${mb2(bytes.byteLength)} (limit ${mb2(maxBytes)}) and ${why} Set a smaller thumbnail in YouTube Studio.`;
  if (!sharp) return { thumb: null, warning: skipped("no image encoder (sharp) was available to shrink it.") };
  let smallest = bytes.byteLength;
  for (const step3 of [1, 2, 3]) {
    try {
      const out = await remediateYouTubeThumbnail(bytes, step3, { maxBytes, sharp });
      smallest = Math.min(smallest, out.bytes.byteLength);
      if (out.fits) return { thumb: { bytes: out.bytes, contentType: "image/jpeg", note: out.note } };
    } catch (err) {
      const why = err instanceof Error ? err.message : String(err);
      return { thumb: null, warning: skipped(`it could not be re-encoded (${why.replace(/\.$/, "")}).`) };
    }
  }
  return { thumb: null, warning: skipped(`recompress, resize and aggressive re-encode could not get it under (best ${mb2(smallest)}).`) };
}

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
  const text2 = await res.text().catch(() => "");
  const alreadyInvalid = res.status === 400 && /invalid_token/i.test(text2);
  let body = {};
  try {
    body = JSON.parse(text2);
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
    var _a2, _b;
    return {
      id: String(c.id),
      title: String(((_a2 = c.snippet) == null ? void 0 : _a2.title) || c.id),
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
    var _a2;
    const c = expectProvider(creds, "youtube");
    await assertTokenChannel(ctx, c.accessToken, c.channelId);
    const visibility = post.visibility === "private" ? "private" : "public";
    const still = (post.thumbnailUrl || "").trim();
    const prepared = still ? await prepareYouTubeThumbnail(ctx, still) : null;
    const thumb = (_a2 = prepared == null ? void 0 : prepared.thumb) != null ? _a2 : null;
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
  const d2 = linkedinScopeDrift(granted);
  if (!d2.granted.length) return "LinkedIn returned no scope list";
  if (d2.matches) return `scope ok (${d2.granted.join(" ")})`;
  const parts = [d2.missing.length ? `missing ${d2.missing.join(" ")}` : "", d2.extra.length ? `extra ${d2.extra.join(" ")}` : ""];
  return `scope differs from the shared hskrgco set: ${parts.filter(Boolean).join("; ")} (granted ${d2.granted.join(" ")})`;
}
var POST_ROLES = /* @__PURE__ */ new Set(["ADMINISTRATOR", "CONTENT_ADMIN", "CONTENT_ADMINISTRATOR", "DIRECT_SPONSORED_CONTENT_POSTER"]);
var AUTH = "https://www.linkedin.com/oauth/v2/authorization";
var TOKEN = "https://www.linkedin.com/oauth/v2/accessToken";
var API3 = "https://api.linkedin.com/rest";
function linkedinOAuthUrl(app, opts) {
  var _a2;
  const params = new URLSearchParams({
    response_type: "code",
    client_id: app.clientId,
    redirect_uri: opts.redirectUri,
    state: opts.state,
    // PLAT-546: the shared hskrgco set unless a caller (a tenant's own LinkedIn app) passes its own.
    scope: (((_a2 = opts.scopes) == null ? void 0 : _a2.length) ? opts.scopes : LINKEDIN_HSKRGCO_SCOPES).join(" ")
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
  const text2 = String(caption || "").trimEnd();
  const link = String(linkUrl || "").trim();
  if (!link) return text2;
  const bare2 = link.replace(/[?#].*$/, "");
  if (text2.includes(link) || bare2 && text2.includes(bare2)) return text2;
  return text2 ? `${text2}

${link}` : link;
}
function linkedinPostShape(post) {
  var _a2;
  if ((_a2 = post.imageUrls) == null ? void 0 : _a2.some((u) => String(u || "").trim())) return "image";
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
    const text2 = errorText(body) || `HTTP ${status}`;
    let hint = "";
    if (status === 401) hint = " LinkedIn rejected the connected token (revoked, expired or replaced). Reconnect LinkedIn for this brand.";
    else if (status === 403) hint = ` The connected login cannot post as ${owner || "this account"} (needs w_organization_social or w_member_social and a Page admin role). Reconnect LinkedIn as a Page admin.`;
    return { code: codeForStatus(status), message: `${status}${code ? ` ${code}` : ""}: ${text2}.${hint}`.replace(/\.\./g, ".") };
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
  var _a2, _b;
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
  const uploadUrl = (_a2 = data.value) == null ? void 0 : _a2.uploadUrl;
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
  var _a2, _b, _c, _d, _e;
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
  const video = (_a2 = data == null ? void 0 : data.value) == null ? void 0 : _a2.video;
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
  var _a2;
  return String(post.thumbnailUrl || "").trim() || String(((_a2 = post.imageUrls) == null ? void 0 : _a2.find((u) => String(u || "").trim())) || "");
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

// src/brand-fit.ts
var FLEET_BRAND_FIT = {
  pavilion: {
    label: "Pavilion",
    names: ["Pavilion", "onpavilion", "onpavilion.com"],
    terms: [
      "PTO",
      "PTOs",
      "PTA",
      "PTAs",
      "booster club",
      "booster clubs",
      "class roster",
      "class rosters",
      "room parent",
      "room parents",
      "school families",
      "school organization",
      "school organizations",
      "parent volunteers",
      "school year"
    ]
  },
  businessrocket: {
    label: "Business Rocket",
    names: ["Business Rocket", "businessrocket", "businessrocket.ai"],
    terms: ["trade contractor", "trade contractors", "home service contractors", "job tracking", "staff dispatch", "dispatch board", "service calls"]
  },
  auraflux: {
    label: "AuraFlux",
    names: ["AuraFlux", "auraflux.co"],
    terms: ["streamer", "streamers", "live viewers", "Twitch", "Kick streamers", "stream clips", "your stream", "livestream peaks"]
  }
};
function fleetBrandKeyOf(id) {
  const k = String(id || "").trim().toLowerCase();
  if (!k) return null;
  if (k === "br" || k === "businessrocket" || k === "business-rocket") return "businessrocket";
  if (k === "pavilion" || k === "onpavilion") return "pavilion";
  if (k === "auraflux" || k === "af") return "auraflux";
  return null;
}
function escape(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function termRe(term) {
  return new RegExp(`(^|[^\\p{L}\\p{N}])(${escape(term).replace(/\s+/g, "\\s+")})(?=$|[^\\p{L}\\p{N}])`, "iu");
}
function excerptAround2(text2, index, len) {
  const start = Math.max(0, index - 30);
  const end = Math.min(text2.length, index + len + 30);
  return `${start > 0 ? "..." : ""}${text2.slice(start, end).replace(/\s+/g, " ").trim()}${end < text2.length ? "..." : ""}`;
}
function findOffBrandTerms(text2, rules) {
  const key = String(rules.brandKey || "").trim().toLowerCase();
  const own = FLEET_BRAND_FIT[key];
  if (!own) return [];
  const hay = String(text2 || "");
  if (!hay.trim()) return [];
  const allowed = new Set([...own.names, ...own.terms, ...rules.ownTerms || []].map((t) => t.toLowerCase()));
  const others = [
    ...Object.entries(FLEET_BRAND_FIT).filter(([k]) => k !== key).map(([, b]) => ({ brand: b.label, terms: [...b.names, ...b.terms] })),
    ...rules.otherBrands || []
  ];
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  for (const other of others) {
    for (const term of other.terms) {
      const t = String(term || "").trim();
      if (!t || allowed.has(t.toLowerCase()) || seen.has(t.toLowerCase())) continue;
      const m = termRe(t).exec(hay);
      if (!m) continue;
      seen.add(t.toLowerCase());
      hits.push({ brand: other.brand, term: t, excerpt: excerptAround2(hay, m.index + m[1].length, m[2].length) });
    }
  }
  return hits;
}
function dropOffBrandSentences(text2, rules) {
  return String(text2 || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).filter((s) => !findOffBrandTerms(s, rules).length).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}

// src/publish-proof.ts
var SOCIAL_UNVERIFIED_CODE = "unverified";
var PLACEHOLDERS = /* @__PURE__ */ new Set(["", "manual", "manual_pending", "manual-pending", "pending", "gbp_manual_pending", "null", "undefined"]);
function isPlatformUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && !/(^|\.)buffer\.com$/i.test(u.hostname);
  } catch (e) {
    return false;
  }
}
function platformPostProof(result3) {
  var _a2, _b;
  const id = String((_a2 = result3 == null ? void 0 : result3.externalId) != null ? _a2 : "").trim();
  const url = String((_b = result3 == null ? void 0 : result3.url) != null ? _b : "").trim();
  const idOk = Boolean(id) && !PLACEHOLDERS.has(id.toLowerCase()) && !/^buffer[:_]/i.test(id);
  const urlOk = Boolean(url) && isPlatformUrl(url);
  if (idOk || urlOk) return { ok: true, externalId: idOk ? id : "", url: urlOk ? url : "" };
  if (/^buffer[:_]/i.test(id)) return { ok: false, reason: "Buffer took the post, but no platform post id or live link came back." };
  if (id && PLACEHOLDERS.has(id.toLowerCase())) return { ok: false, reason: `The publish step stored a placeholder ("${id}") instead of the platform post id.` };
  return { ok: false, reason: "The platform returned no post id or live link, so the post cannot be confirmed live." };
}
function socialRowPublishVerdict(input) {
  var _a2, _b;
  const ids = input.externalPostIds || {};
  const links = input.liveLinks || {};
  const waiting = new Set(input.waiting || []);
  const missing = [];
  let anyWaiting = false;
  for (const n of input.networks) {
    const proof = platformPostProof({ externalId: (_a2 = ids[n]) != null ? _a2 : "", url: (_b = links[n]) != null ? _b : "" });
    if (proof.ok) continue;
    if (waiting.has(n)) anyWaiting = true;
    missing.push(n);
  }
  if (!missing.length) return { state: "published", missing, reason: "" };
  if (anyWaiting && missing.every((n) => waiting.has(n))) return { state: "pending", missing, reason: `Waiting on ${missing.join(", ")}.` };
  return {
    state: "unverified",
    missing,
    reason: `Not verified: no platform post id or live link for ${missing.join(", ")}. Staff does not mark it Published until the platform confirms it.`
  };
}
var LIVE_LINK_GRACE_MINUTES = 30;
function networkOf2(channel) {
  const c = String(channel || "").trim().toLowerCase();
  if (c === "meta" || c === "facebook_page") return "facebook";
  if (c === "gbp" || c === "google") return "google_business";
  return c;
}
function platformPostUrl(channel, externalId) {
  const id = String(externalId != null ? externalId : "").trim();
  if (!id) return "";
  if (/^https:\/\//i.test(id)) return isPlatformUrl(id) ? id : "";
  if (PLACEHOLDERS.has(id.toLowerCase()) || /^buffer[:_]/i.test(id) || /^manual/i.test(id)) return "";
  switch (networkOf2(channel)) {
    case "facebook":
      return /^[0-9]+(_[0-9]+)?$/.test(id) ? `https://www.facebook.com/${id}` : "";
    case "linkedin":
      return /^urn:li:(share|ugcPost|activity):[0-9A-Za-z_-]+$/.test(id) ? `https://www.linkedin.com/feed/update/${encodeURIComponent(id)}` : "";
    case "youtube":
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? `https://youtu.be/${id}` : "";
    default:
      return "";
  }
}
function withPlatformPostUrl(channel, result3) {
  var _a2;
  const url = String((_a2 = result3.url) != null ? _a2 : "").trim();
  if (url && isPlatformUrl(url)) return result3;
  const built = platformPostUrl(channel, result3.externalId);
  return built ? __spreadProps(__spreadValues({}, result3), { url: built }) : result3;
}
function storedLiveLink(channel, stored) {
  var _a2;
  const url = String((_a2 = stored.externalUrl) != null ? _a2 : "").trim();
  if (url && isPlatformUrl(url)) return url;
  return platformPostUrl(channel, stored.externalId);
}
function liveLinkOverdue(since, now = /* @__PURE__ */ new Date(), graceMinutes = LIVE_LINK_GRACE_MINUTES) {
  if (!since) return false;
  const t = typeof since === "string" ? Date.parse(since) : since.getTime();
  if (!Number.isFinite(t)) return false;
  return now.getTime() - t >= graceMinutes * 6e4;
}
function bufferSentLinkState(opts) {
  var _a2, _b;
  const now = (_a2 = opts.now) != null ? _a2 : /* @__PURE__ */ new Date();
  const link = String((_b = opts.link) != null ? _b : "").trim();
  if (link && isPlatformUrl(link)) return { state: "live", url: link };
  const first = opts.firstSentAt && Number.isFinite(Date.parse(opts.firstSentAt)) ? opts.firstSentAt : now.toISOString();
  if (!liveLinkOverdue(first, now)) return { state: "waiting", firstSentAt: first };
  return {
    state: "unverified",
    firstSentAt: first,
    reason: `Not verified: Buffer says the post was sent, but no live link came back within ${LIVE_LINK_GRACE_MINUTES} minutes. Open the channel to check it is live before sending again.`
  };
}
function planLiveLinkBackfill(rows) {
  const plan = { set: [], needsLookup: [], alreadyLinked: 0 };
  for (const r of rows) {
    if (r.status !== "published") continue;
    if (String(r.externalUrl || "").trim() && isPlatformUrl(String(r.externalUrl).trim())) {
      plan.alreadyLinked += 1;
      continue;
    }
    const url = platformPostUrl(r.channel, r.externalId);
    if (url) plan.set.push({ id: r.id, channel: r.channel, url });
    else plan.needsLookup.push({ id: r.id, channel: r.channel, externalId: r.externalId });
  }
  return plan;
}
var NETWORK_LABEL = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  tiktok: "TikTok",
  google_business: "Google Business"
};
function networkLabel(network) {
  return NETWORK_LABEL[network] || (network === "post" ? "the platform" : network);
}
function pick(map, keys) {
  if (!map) return "";
  for (const k of keys) {
    const v = map[k];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}
function republishDuplicateGuard(input) {
  const live = [];
  const unknown = [];
  const send = [];
  for (const raw of input.networks) {
    const network = networkOf2(raw);
    const keys = [.../* @__PURE__ */ new Set([raw, network, network === "facebook" ? "meta" : network])];
    const storedId = pick(input.externalPostIds, keys);
    const externalId = /^manual/i.test(storedId) ? "" : storedId;
    const link = pick(input.liveLinks, keys);
    const proof = platformPostProof({ externalId, url: link || (/^https:\/\//i.test(externalId) ? externalId : "") });
    if (proof.ok) {
      live.push({ network, externalId: proof.externalId, url: proof.url || platformPostUrl(network, proof.externalId) });
      continue;
    }
    const startedAt = pick(input.inflight, keys);
    if (startedAt) {
      unknown.push({ network, startedAt });
      continue;
    }
    send.push(raw);
  }
  let reason = "";
  if (unknown.length) {
    reason = `Republish refused: ${unknown.map((u) => `a ${networkLabel(u.network)} upload started at ${u.startedAt} and its result was never saved`).join("; ")}, so it may already be live. Sending again could post it twice. Open the channel first; if the post is there, record its link instead of republishing.`;
  } else if (!send.length && live.length) {
    reason = `Republish refused: this post is already live on ${live.map((l) => `${networkLabel(l.network)}${l.url ? ` (${l.url})` : ""}`).join(" and ")}. Sending it again would post it twice. Open the live link to check it.`;
  }
  return { ok: !reason, live, unknown, send, reason };
}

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
  var _a2, _b;
  const adapter = adapters[channel];
  if (!adapter) {
    const label = (_b = (_a2 = SOCIAL_CHANNEL_RULES[channel]) == null ? void 0 : _a2.label) != null ? _b : channel;
    throw new SocialPublishError("config", `${label} publishing is not available yet.`);
  }
  return adapter;
}
function withPublishUtm(post) {
  var _a2, _b;
  if (!((_a2 = post.linkUrl) == null ? void 0 : _a2.trim())) return post;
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
  var _a2, _b;
  const problems = validateSocialPost(post);
  if (problems.length) throw new SocialPublishError("validation", problems.join(" "));
  if (opts.creativeCheck !== false) {
    const creative = await publishCreativeProblems(post, (_a2 = opts.probeFetch) != null ? _a2 : fetch);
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
  var _a2;
  const adapters = (_a2 = opts.adapters) != null ? _a2 : DEFAULT_SOCIAL_ADAPTERS;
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
async function runDueSocialPosts(store2, opts = {}) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const now = (_a2 = opts.now) != null ? _a2 : Date.now;
  const started = now();
  const budget = (_b = opts.budgetMs) != null ? _b : SOCIAL_RUN_BUDGET_MS;
  const due = await store2.claimDue((_c = opts.limit) != null ? _c : 10);
  const summary = { claimed: due.length, published: [], failed: [] };
  for (const [index, post] of due.entries()) {
    if (index > 0 && now() - started >= budget) {
      const rest = due.slice(index);
      summary.released = [];
      for (const left of rest) {
        if (store2.release) await store2.release(left.id);
        summary.released.push(left.id);
      }
      break;
    }
    const check = prePublishCheck(post, { stage: "publish" });
    if (!check.ok) {
      const failure2 = {
        message: check.reason,
        code: "validation",
        retryInMinutes: null,
        hold: socialPrePublishHold(check, "publish", new Date(now()))
      };
      await store2.markFailed(post.id, failure2);
      ((_d = summary.held) != null ? _d : summary.held = []).push({ id: post.id, reason: check.reason });
      continue;
    }
    const offBrand = brandFitHoldReason(post, (_e = opts.brandFit) == null ? void 0 : _e.call(opts, post));
    if (offBrand) {
      const failure2 = {
        message: offBrand,
        code: "validation",
        retryInMinutes: null,
        hold: { reason: offBrand, flags: [{ field: "caption", message: offBrand }], stage: "publish", at: new Date(now()).toISOString() }
      };
      await store2.markFailed(post.id, failure2);
      ((_f = summary.held) != null ? _f : summary.held = []).push({ id: post.id, reason: offBrand });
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
      await store2.markFailed(post.id, failure2);
      ((_g = summary.held) != null ? _g : summary.held = []).push({ id: post.id, reason: mediaHold });
      continue;
    }
    try {
      const creds = await store2.resolveCredentials(post);
      if (!creds) {
        const label = (_i = (_h = SOCIAL_CHANNEL_RULES[post.channel]) == null ? void 0 : _h.label) != null ? _i : post.channel;
        throw new SocialPublishError("config", `Connect ${label} in Staff, Social, then retry.`);
      }
      const result3 = await publishSocialPost(post, creds, opts);
      const proof = platformPostProof(result3);
      if (!proof.ok) {
        const message = `Not verified: ${proof.reason} Check the channel before sending again.`;
        await store2.markFailed(post.id, { message, code: "platform", retryInMinutes: null, unverified: true });
        ((_j = summary.unverified) != null ? _j : summary.unverified = []).push({ id: post.id, reason: message });
        summary.failed.push({ id: post.id, code: "platform", error: message, retryInMinutes: null });
        continue;
      }
      await store2.markPublished(post.id, withPlatformPostUrl(post.channel, result3));
      summary.published.push(post.id);
      for (const warning of (_k = result3.warnings) != null ? _k : []) ((_l = summary.warnings) != null ? _l : summary.warnings = []).push({ id: post.id, warning });
    } catch (err) {
      const e = normalizeSocialError(err);
      const failure2 = {
        message: e.message,
        code: e.code,
        retryInMinutes: socialRetryDelayMinutes(post.attempts, e.retryable),
        externalId: e.externalId
      };
      await store2.markFailed(post.id, failure2);
      summary.failed.push({ id: post.id, code: e.code, error: e.message, retryInMinutes: failure2.retryInMinutes });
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
  var _a2;
  const scopes = [.../* @__PURE__ */ new Set([...GOOGLE_IDENTITY_SCOPES, ...opts.scopes])];
  const params = new URLSearchParams({
    client_id: app.clientId,
    redirect_uri: opts.redirectUri,
    response_type: "code",
    scope: scopes.join(" "),
    access_type: "offline",
    include_granted_scopes: "true",
    prompt: googlePrompt((_a2 = opts.consent) != null ? _a2 : true),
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
function redactSecrets(text2, secrets = []) {
  let out = String(text2 != null ? text2 : "");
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
  let text2;
  if (typeof body === "string") text2 = body;
  else if (body instanceof Error) text2 = body.message;
  else {
    try {
      text2 = JSON.stringify(body);
    } catch (e) {
      text2 = String(body);
    }
  }
  const clean2 = redactSecrets(text2.replace(/\s+/g, " ").trim(), secrets);
  return clean2.length > max ? clean2.slice(0, max) : clean2;
}
function socialLogLine(entry, opts = {}) {
  var _a2, _b;
  const secrets = (_a2 = opts.secrets) != null ? _a2 : [];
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
  var _a2;
  const line = socialLogLine(entry, opts);
  try {
    const text2 = JSON.stringify(line);
    const sink = (_a2 = opts.sink) != null ? _a2 : consoleSink;
    if (isSocialLogFailure(line.outcome)) sink.error(text2);
    else sink.info(text2);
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
  var _a2, _b;
  const fetchImpl = (_a2 = opts.fetch) != null ? _a2 : ((input, i) => globalThis.fetch(input, i));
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
  const text2 = await res.text().catch(() => "");
  let body = null;
  if (text2) {
    try {
      body = JSON.parse(text2);
    } catch (e) {
      body = text2;
    }
  }
  return { status: res.status, body, text: text2 };
}
function isResult(v) {
  return v.outcome !== void 0;
}
function result(network, outcome, fields = {}) {
  var _a2, _b, _c, _d, _e, _f;
  return __spreadValues(__spreadValues(__spreadValues({
    network,
    outcome,
    httpStatus: (_a2 = fields.httpStatus) != null ? _a2 : null,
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
  var _a2;
  const reason = redactSecrets(detail || `HTTP ${raw.status}`, secrets).replace(/\s+/g, " ").trim().slice(0, 240);
  const tail = outcome === "auth" ? " Reconnect." : outcome === "transient" ? " Will retry next run." : "";
  return result(network, outcome, __spreadValues({
    httpStatus: raw.status,
    providerCode: code,
    providerBody: redactProviderBody((_a2 = raw.body) != null ? _a2 : raw.text, secrets),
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
  var _a2, _b;
  const secrets = [opts.accessToken, opts.app.clientSecret];
  const blank = (message, httpStatus = null) => ({ state: "unknown", scopes: [], httpStatus, expiresAt: null, message });
  if (!opts.accessToken || !((_a2 = opts.app) == null ? void 0 : _a2.clientId) || !((_b = opts.app) == null ? void 0 : _b.clientSecret)) return blank("LinkedIn introspection skipped: no token or app credentials.");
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
  var _a2;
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
      const merged = __spreadValues(__spreadProps(__spreadValues({}, probe), { expiresAt: (_a2 = probe.expiresAt) != null ? _a2 : intro.expiresAt }), intro.scopes.length ? { scopes: intro.scopes } : {});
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
    var _a2;
    if (!/^\d+$/.test(id)) return `id ${id} is not numeric`;
    const url = `https://graph.facebook.com/${opts.graphVersion || META_GRAPH_VERSION}/${id}?fields=id,name`;
    const raw = await call("facebook", url, { method: "GET", headers: { Authorization: `Bearer ${opts.accessToken}` } }, opts, secrets);
    if (isResult(raw)) return raw.message;
    const b = raw.body && typeof raw.body === "object" ? raw.body : {};
    if (raw.status >= 200 && raw.status < 300 && b.id) return { id: String(b.id), name: String(b.name || "") };
    return redactSecrets(`HTTP ${raw.status}${((_a2 = b.error) == null ? void 0 : _a2.message) ? `: ${b.error.message}` : ""}`, secrets).slice(0, 200);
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
  var _a2, _b, _c;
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
    if (((_a2 = b.value) == null ? void 0 : _a2.uploadUrl) && ((_b = b.value) == null ? void 0 : _b.image)) return result(network, "ok", { httpStatus: raw.status });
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
  var _a2, _b, _c;
  const network = opts.network || "youtube";
  const secrets = [opts.refreshToken || "", opts.accessToken || "", ((_a2 = opts.app) == null ? void 0 : _a2.clientSecret) || ""].filter(Boolean);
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
  var _a2, _b;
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
  const code = ((_a2 = b.error) == null ? void 0 : _a2.code) ? String(b.error.code) : null;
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
  var _a2;
  return (_a2 = REFRESH_MARGIN_MS[String(network || "").toLowerCase()]) != null ? _a2 : DEFAULT_MARGIN_MS;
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
  var _a2;
  return dropUndefined({
    accessToken: grant.accessToken,
    refreshToken: grant.refreshToken || void 0,
    expiresAt: expiryMsFromSeconds(grant.expiresIn, now),
    refreshExpiresAt: expiryMsFromSeconds((_a2 = grant.refreshExpiresIn) != null ? _a2 : grant.refreshTokenExpiresIn, now),
    scope: grant.scope || void 0,
    openId: grant.openId || void 0
  });
}
function mergeRefreshedCreds(prev, grant, now = Date.now()) {
  var _a2;
  const refreshExpiresAt = expiryMsFromSeconds((_a2 = grant.refreshExpiresIn) != null ? _a2 : grant.refreshTokenExpiresIn, now);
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
  var _a2, _b, _c, _d, _e;
  const sleep = (_a2 = opts.sleep) != null ? _a2 : defaultSleep;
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
  var _a2, _b, _c, _d;
  const limit = Math.max(1, Math.floor((_a2 = opts.concurrency) != null ? _a2 : 3));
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
  const reached = deadline.offsets.filter((d2) => left <= d2 * DAY_MS2);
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
  var _a2, _b;
  const now = (_a2 = input.now) != null ? _a2 : Date.now();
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
  var _a2;
  const now = (_a2 = opts.now) != null ? _a2 : Date.now();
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
  var _a2, _b;
  const err = String(r.error || "Refresh failed.");
  let outcome;
  if (r.code === "auth" || /\binvalid_grant\b/.test(err)) outcome = "auth";
  else if (r.code === "transient" || r.code === "rate_limit") outcome = "transient";
  else if (r.httpStatus) outcome = probeOutcomeForStatus(r.httpStatus);
  else if (r.code === "config") outcome = "config";
  else outcome = "unknown";
  return bare(network, outcome, err.slice(0, 500), { httpStatus: (_a2 = r.httpStatus) != null ? _a2 : null, providerCode: (_b = r.code) != null ? _b : null });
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
  var _a2, _b;
  if (row2.channel !== "linkedin") return void 0;
  if (deps.linkedinImageCheck === false) return void 0;
  const env = (_a2 = deps.env) != null ? _a2 : typeof process !== "undefined" ? process.env : {};
  if (String((_b = env.SOCIAL_LINKEDIN_IMAGE_CHECK) != null ? _b : "").trim() === "0") return void 0;
  const ref = String(row2.accountRef || "").trim();
  return ref.startsWith("urn:li:organization:") || ref.startsWith("urn:li:person:") ? ref : void 0;
}
async function probeRow(row2, deps, appKey, now) {
  var _a2, _b, _c, _d, _e, _f, _g;
  const channel = row2.channel;
  if (row2.probe) return { probe: await row2.probe(), refreshed: false };
  const common = { fetch: deps.fetch, now, env: deps.env, appKey };
  if (isMeta(channel)) {
    if (!row2.accessToken) return { probe: bare(channel, "auth", "No access token stored. Reconnect."), refreshed: false };
    return { probe: await probeSocialToken(__spreadProps(__spreadValues({}, common), { network: channel, accessToken: row2.accessToken })), refreshed: false };
  }
  let refreshed = false;
  const exp = row2.expiresAt ? Date.parse(row2.expiresAt) : NaN;
  const dueSoon = !Number.isFinite(exp) || exp - now <= ((_a2 = deps.refreshWithinMs) != null ? _a2 : DAY_MS3);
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
  var _a2, _b, _c, _d;
  const now = (_b = (_a2 = deps.now) == null ? void 0 : _a2.call(deps)) != null ? _b : Date.now();
  const summary = { checked: 0, refreshed: 0, revoked: 0, errors: 0, degraded: 0, recovered: 0, ok: 0, reminders: 0 };
  const rows = await deps.listAccounts();
  await runWithConcurrency(
    rows,
    async (row2) => {
      var _a3, _b2, _c2, _d2, _e, _f, _g, _h, _i, _j, _k;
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
      if (alias.check) ((_a3 = summary.pageAliases) != null ? _a3 : summary.pageAliases = []).push(__spreadProps(__spreadValues({}, alias.check), { workspaceId: row2.workspaceId }));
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

// src/buffer/model.ts
var BUFFER_FREE_CHANNEL_CAP = 3;
var BUFFER_FREE_QUEUE_CAP = 10;
var BUFFER_FREE_USER_CAP = 1;
var BUFFER_FREE_LIFETIME_PER_NETWORK = 8;
var BUFFER_FREE_DAILY_REQUESTS = 600;
var BUFFER_FREE_15_MIN_REQUESTS = 150;
var BUFFER_POLL_INTERVAL_MS = 30 * 60 * 1e3;
var BUFFER_POLL_STATUSES = ["scheduled", "sent", "error"];
var BUFFER_MAX_SEND_ATTEMPTS = 4;
var BUFFER_RETRY_BASE_MS = 15 * 60 * 1e3;
var BUFFER_ACCOUNTS = [
  {
    owner: "businessrocket",
    login: "Business Rocket Buffer",
    channels: [
      { workspaceId: "businessrocket", channel: "tiktok", label: "BR TikTok" },
      { workspaceId: "businessrocket", channel: "google_business", label: "BR GBP" },
      { workspaceId: "cfjc", channel: "google_business", label: "CFJC GBP" }
    ]
  },
  {
    owner: "pavilion",
    login: "Pavilion Buffer",
    channels: [
      { workspaceId: "pavilion", channel: "tiktok", label: "Pavilion TikTok" },
      { workspaceId: "pavilion", channel: "google_business", label: "Pavilion GBP" }
    ]
  },
  {
    owner: "auraflux",
    login: "AuraFlux Buffer",
    channels: [
      { workspaceId: "auraflux", channel: "google_business", label: "AuraFlux GBP" },
      { workspaceId: "auraflux", channel: "tiktok", label: "AuraFlux TikTok" }
    ]
  },
  {
    owner: "rcg",
    login: "RCG Buffer",
    // RCG Buffer org (Free, 3 channels): TikTok @robertcgregory, Facebook "Rob Gregory", Instagram
    // @robertcgregory10. No LinkedIn on Buffer: RCG LinkedIn stays on its direct LinkedIn path.
    // PLAT-559 (Rob 12/1): RCG Facebook and Instagram publish through this login too, like TikTok.
    // There is no direct Meta connection for RCG and no by-hand card while Buffer is connected.
    channels: [
      { workspaceId: "rob-referrals", channel: "tiktok", label: "RCG TikTok" },
      { workspaceId: "rob-referrals", channel: "facebook", label: "RCG Facebook" },
      { workspaceId: "rob-referrals", channel: "instagram", label: "RCG Instagram" }
    ]
  }
];
var BUFFER_OWNER_WORKSPACE = {
  businessrocket: "businessrocket",
  pavilion: "pavilion",
  auraflux: "auraflux",
  rcg: "rob-referrals"
};
function isBufferChannelKind(value) {
  return value === "tiktok" || value === "google_business" || value === "facebook" || value === "instagram";
}
function isBufferOwner(value) {
  return typeof value === "string" && BUFFER_ACCOUNTS.some((a) => a.owner === value);
}
function bufferAccount(owner) {
  const found = BUFFER_ACCOUNTS.find((a) => a.owner === owner);
  if (!found) throw new Error(`Unknown Buffer owner ${owner}`);
  return found;
}
function normalizeBufferWorkspace(workspaceId) {
  const id = workspaceId.trim().toLowerCase();
  if (id === "br" || id === "businessrocket" || id === "business-rocket") return "businessrocket";
  if (id === "op" || id === "pavilion") return "pavilion";
  if (id === "af" || id === "auraflux") return "auraflux";
  if (id === "cfjc" || id === "cashforjunkcarscalgary" || id === "cash-for-junk-cars-calgary") return "cfjc";
  if (id === "fcw" || id === "flooringclearance" || id === "flooring-clearance") return "fcw";
  if (id === "rob-referrals" || id === "robreferrals" || id === "rob_referrals" || id === "rcg") return "rob-referrals";
  return id;
}
function bufferCutoverKey(workspaceId, channel) {
  return `${normalizeBufferWorkspace(workspaceId)}:${channel}`;
}
function bufferSlot(workspaceId, channel) {
  const workspace = normalizeBufferWorkspace(workspaceId);
  for (const account of BUFFER_ACCOUNTS) {
    const slot = account.channels.find((c) => c.workspaceId === workspace && c.channel === channel);
    if (slot) return slot;
  }
  return null;
}
function bufferOwnerForWorkspace(workspaceId, channel) {
  const workspace = normalizeBufferWorkspace(workspaceId);
  for (const account of BUFFER_ACCOUNTS) {
    if (account.channels.some((c) => c.workspaceId === workspace && c.channel === channel)) return account.owner;
  }
  return null;
}
function canManageBufferConnection(viewerWorkspace, owner) {
  const home = BUFFER_OWNER_WORKSPACE[owner];
  return Boolean(home) && normalizeBufferWorkspace(viewerWorkspace) === home;
}
function visibleBufferChannels(owner, viewerWorkspace) {
  const account = bufferAccount(owner);
  const viewer = normalizeBufferWorkspace(viewerWorkspace);
  if (canManageBufferConnection(viewer, owner)) return account.channels;
  if (owner === "businessrocket" && viewer === "cfjc") {
    return account.channels.filter((c) => c.workspaceId === "cfjc");
  }
  return [];
}
function assertBufferAccountsFitFree() {
  for (const account of BUFFER_ACCOUNTS) {
    if (account.channels.length > BUFFER_FREE_CHANNEL_CAP) {
      throw new Error(`${account.login} has ${account.channels.length} channels. Free allows ${BUFFER_FREE_CHANNEL_CAP}.`);
    }
    if (BUFFER_FREE_USER_CAP !== 1) {
      throw new Error("Free Buffer is documented as 1 user. CFJC isolation depends on that.");
    }
  }
}
function bufferCutoverOn(flags, workspaceId, channel) {
  const slot = bufferSlot(workspaceId, channel);
  if (!slot || slot.mappedOnly) return false;
  return (flags == null ? void 0 : flags[bufferCutoverKey(workspaceId, channel)]) === true;
}
function bufferPollRequestsPerDay(logins = BUFFER_ACCOUNTS.length) {
  const pollsPerDay = Math.floor(24 * 60 * 60 * 1e3 / BUFFER_POLL_INTERVAL_MS);
  return logins * BUFFER_POLL_STATUSES.length * pollsPerDay;
}
function bufferHandoffLabel(state) {
  if (state === "pending_handoff") return "Pending handoff";
  if (state === "queued") return "Queued in Buffer";
  if (state === "published") return "Published";
  if (state === "failed") return "Buffer failed";
  return null;
}
function bufferFleetCounts(states) {
  const counts = { pendingHandoff: 0, queued: 0, published: 0, failed: 0 };
  for (const state of states) {
    if (state === "pending_handoff") counts.pendingHandoff += 1;
    else if (state === "queued") counts.queued += 1;
    else if (state === "published") counts.published += 1;
    else if (state === "failed") counts.failed += 1;
  }
  return counts;
}
function bufferFleetReportLines(counts) {
  return [
    `Buffer pending handoff: ${counts.pendingHandoff}`,
    `Buffer queued: ${counts.queued}`,
    `Buffer published: ${counts.published}`,
    `Buffer failed: ${counts.failed}`
  ];
}
function bufferRollback() {
  const cutover = {};
  for (const account of BUFFER_ACCOUNTS) {
    for (const slot of account.channels) cutover[bufferCutoverKey(slot.workspaceId, slot.channel)] = false;
  }
  return {
    cutover,
    steps: [
      "Turn every Buffer cutover flag off. Those channels are then off; native channels keep publishing.",
      "Leave posts already queued in Buffer so a slot is not missed. Do not send them again from Staff.",
      "Cancel a waiting Buffer post in Buffer only when that queue is wrong. Staff updates the row after a poll.",
      "Do not delete posts Buffer already sent."
    ]
  };
}
function bufferConnectionSteps() {
  return [
    "Create four Free Buffer logins: Business Rocket, Pavilion, AuraFlux, and RCG. Do not buy a plan.",
    "On Business Rocket connect only BR TikTok, BR Google Business, and CFJC Google Business. The Google user must be a Manager of the CFJC profile. Do not invite CFJC as a Buffer user.",
    "On Pavilion connect Pavilion TikTok and Pavilion Google Business.",
    "On RCG connect RCG TikTok (@robertcgregory). Its key is BUFFER_API_KEY_RCG. Remove @robertcgregory from the Pavilion login.",
    "On AuraFlux connect AuraFlux Google Business and AuraFlux TikTok (@auafluxco). Move TikTok off the unaudited native app.",
    "Do not connect Flooring Clearance Google Business.",
    "A TikTok Business account is not required. Turn off Enable Notifications by default on each TikTok channel so Buffer does not store a Notify Me reminder.",
    "In Settings, then API, create one key per login. Put each key in the server vault. Do not paste a key into chat, git, or a ticket.",
    "Leave cutover off until a channel is checked. Existing scheduled posts stay where they are."
  ];
}
function bufferChannelKind(channel) {
  const c = String(channel || "").trim().toLowerCase();
  if (c === "tiktok") return "tiktok";
  if (c === "google_business" || c === "gbp" || c === "google_business_profile") return "google_business";
  return null;
}
function bufferOwnsChannel(workspaceId, channel, opts = {}) {
  const kind = bufferChannelKind(channel);
  if (!kind) return false;
  if (opts.alwaysBuffer) {
    for (const c of opts.alwaysBuffer) if (bufferChannelKind(c) === kind) return true;
  }
  return bufferSlot(workspaceId, kind) != null;
}
function withoutBufferOwnedRows(rows, keyOf, opts = {}) {
  return rows.filter((row2) => {
    const k = keyOf(row2);
    return !bufferOwnsChannel(k.workspaceId, k.channel, opts);
  });
}

// src/account-usable.ts
function lower(v) {
  return String(v != null ? v : "").trim().toLowerCase();
}
function normalNetwork(n) {
  const v = lower(n);
  return v === "meta" ? "facebook" : v;
}
function socialAccountNetwork(row2) {
  return normalNetwork(String(row2.network || row2.channel || row2.platform || ""));
}
function socialAccountChannels(row2) {
  var _a2;
  const own = lower(row2.platform || row2.channel || row2.network);
  if (!own) return [];
  if (own === "meta") {
    const ig = String((_a2 = (row2.meta || {}).igUserId) != null ? _a2 : "").trim();
    return ig ? ["facebook", "instagram"] : ["facebook"];
  }
  return [normalNetwork(own)];
}
function socialAccountRef(row2, network) {
  const net = normalNetwork(network || socialAccountNetwork(row2));
  const meta = row2.meta || {};
  const pick3 = (...v) => {
    var _a2;
    return String((_a2 = v.find((x) => String(x != null ? x : "").trim() && !/^pending/i.test(String(x)))) != null ? _a2 : "").trim();
  };
  if (net === "facebook") return pick3(meta.pageId, row2.accountRef, row2.externalAccountId, row2.externalId);
  if (net === "instagram") return pick3(meta.igUserId, row2.accountRef);
  if (net === "linkedin") return pick3(meta.organizationUrn, row2.accountRef, row2.externalAccountId, row2.externalId);
  return pick3(row2.accountRef, row2.externalAccountId, row2.externalId);
}
var LABEL = {
  connected: "Connected",
  checking: "Check failed, retrying",
  needs_reconnect: "Needs reconnect",
  expired: "Expired",
  wrong_page: "Wrong Page",
  disconnected: "Not connected"
};
function result2(state, reason = "") {
  return { usable: state === "connected" || state === "checking", state, label: LABEL[state], reason };
}
function socialAccountUsability(row2, opts = {}) {
  var _a2, _b, _c, _d, _e, _f;
  if (!row2) return result2("disconnected");
  if (row2.connected === false) return result2("disconnected");
  const status = lower((_a2 = row2.status) != null ? _a2 : row2.connected ? "connected" : "");
  const ext = String((_c = (_b = row2.externalAccountId) != null ? _b : row2.externalId) != null ? _c : "");
  if (/^pending/i.test(ext)) return result2("disconnected", "Signed in; waiting for a Page pick.");
  const health = lower(row2.health);
  if (status === "error") return result2(health === "expired" ? "expired" : "needs_reconnect", "The last check failed. Reconnect.");
  if (status !== "connected") return result2("disconnected");
  if (health === "expired") return result2("expired", "The token expired. Reconnect.");
  if (accountNeedsReconnect(health)) return result2("needs_reconnect", "The token no longer works. Reconnect.");
  const ws = String((_e = (_d = opts.workspaceId) != null ? _d : row2.workspaceId) != null ? _e : "").trim();
  const network = normalNetwork(opts.network || socialAccountNetwork(row2));
  if (ws && (network === "facebook" || network === "linkedin" || network === "youtube")) {
    const ref = socialAccountRef(row2, network);
    if (ref) {
      const pin = checkSocialAllowlist({ workspaceId: ws, network, accountRef: ref, allowlist: opts.allowlist, aliases: (_f = opts.aliases) != null ? _f : META_PAGE_ID_ALIASES });
      if (pin.state === "mismatch") {
        return result2("wrong_page", `Connected to ${ref}, not the pinned ${pin.expected.join(" or ")}. Reconnect and pick the right Page.`);
      }
    }
  }
  if (health === "degraded") return result2("checking", "A check failed; it is retried on the next run.");
  return result2("connected");
}
function socialAccountUsable(row2, opts = {}) {
  return socialAccountUsability(row2, opts).usable;
}
function usableSocialChannels(rows, opts = {}) {
  const out = /* @__PURE__ */ new Set();
  for (const row2 of rows) {
    for (const network of socialAccountChannels(row2)) {
      if (socialAccountUsable(row2, __spreadProps(__spreadValues({}, opts), { network }))) out.add(network);
    }
  }
  return [...out];
}

// src/connection-directory.ts
function appClientKeyName(appKey) {
  const m = SOCIAL_APP_REGISTRY[String(appKey || "")];
  if (!m) return "";
  return m.id || m.key || "";
}
var TOKEN_SHAPES = [/^EAA/i, /^ya29\./, /^1\/\//, /^AQ[A-Za-z0-9_-]{20,}/, /^(act|rft)\.[A-Za-z0-9]{20,}/, /^eyJ[A-Za-z0-9_-]+\./];
function safeConnectionIdentity(raw) {
  const v = String(raw != null ? raw : "").trim();
  if (!v || v.length > 120 || /\s/.test(v)) return "";
  if (TOKEN_SHAPES.some((re) => re.test(v))) return "";
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return v.toLowerCase();
  if (/^urn:li:(person|member|organization):[A-Za-z0-9_-]{1,60}$/.test(v)) return v;
  if (/^[A-Za-z0-9_.:-]{1,64}$/.test(v)) return v;
  return "";
}
var GOOGLE = /* @__PURE__ */ new Set(["youtube", "google_business", "gbp"]);
function connectionExpiry(input) {
  const n = String(input.network || "").toLowerCase();
  if (input.neverExpires) return { expiresAt: null, expiryNote: "Never expires" };
  if ((GOOGLE.has(n) || n === "tiktok") && input.refreshable) return { expiresAt: null, expiryNote: "Refreshes automatically" };
  const t = input.expiresAt ? Date.parse(input.expiresAt) : NaN;
  if (Number.isFinite(t)) {
    if (GOOGLE.has(n)) return { expiresAt: null, expiryNote: "No refresh token: reconnect when it stops" };
    return { expiresAt: new Date(t).toISOString(), expiryNote: `Reconnect by ${formatEt(new Date(t).toISOString())}` };
  }
  return { expiresAt: null, expiryNote: "No expiry on file" };
}
var iso2 = (v) => {
  if (v == null || v === "") return null;
  const t = v instanceof Date ? v.getTime() : Date.parse(String(v));
  return Number.isFinite(t) ? new Date(t).toISOString() : null;
};
function connectionDirectoryRow(input) {
  const str = (v, max = 200) => String(v != null ? v : "").trim().slice(0, max);
  const http = input.lastErrorHttp == null || input.lastErrorHttp === "" ? null : Number(input.lastErrorHttp);
  const appKey = str(input.appKey, 60);
  return {
    brand: str(input.brand, 80),
    workspaceId: str(input.workspaceId, 80),
    network: str(input.network, 40).toLowerCase(),
    accountLabel: str(input.accountLabel, 160),
    accountRef: safeConnectionIdentity(input.accountRef),
    appKey,
    clientKeyName: str(input.clientKeyName, 60) || appClientKeyName(appKey),
    identity: safeConnectionIdentity(input.identity),
    connectedBy: safeConnectionIdentity(input.connectedBy),
    connectedAt: iso2(input.connectedAt),
    status: input.status == null ? null : str(input.status, 30),
    health: input.health == null ? null : str(input.health, 30),
    lastVerifiedAt: iso2(input.lastVerifiedAt),
    expiresAt: iso2(input.expiresAt),
    expiryNote: str(input.expiryNote, 120),
    lastError: input.lastError == null || input.lastError === "" ? null : str(input.lastError, 300),
    lastErrorAt: iso2(input.lastErrorAt),
    lastErrorHttp: http != null && Number.isFinite(http) ? Math.trunc(http) : null
  };
}
function parseConnectionDirectoryRows(raw) {
  const list = Array.isArray(raw) ? raw : raw && typeof raw === "object" && Array.isArray(raw.rows) ? raw.rows : [];
  return list.filter((r) => Boolean(r) && typeof r === "object" && !Array.isArray(r)).map((r) => connectionDirectoryRow(r)).filter((r) => r.brand && r.network);
}
function connectionInvalidated(r) {
  return r.health === "revoked" || r.status === "error";
}
var DEFAULT_WINDOW_MS = 3 * 60 * 60 * 1e3;
var CAUSE_AFTER_MS = 15 * 60 * 1e3;
function groupKey(r) {
  return `${r.network === "facebook" || r.network === "instagram" ? "meta" : r.network}|${r.clientKeyName || r.appKey || "?"}`;
}
function sameLogin(a, b) {
  return !a || !b || a === b;
}
function eventText(e) {
  const net = socialNetworkLabel(e.network);
  const app = e.clientKeyName ? ` (${e.clientKeyName})` : "";
  const n = e.rows.length;
  const who = e.rows.map((r) => r.accountLabel ? `${r.brand} ${r.accountLabel}` : r.brand).join(", ");
  const head = `${net}${app}: ${n} connection${n === 1 ? "" : "s"} stopped working around ${formatEt(e.at)}: ${who}.`;
  if (!e.cause) return n > 1 ? `${head} One shared app and login, so treat this as one event and reconnect each once.` : head;
  const why = e.network === "linkedin" ? " LinkedIn logs out every older token on one app and login when a connect asks for different permissions." : "";
  return `${head} Likely cause: a new ${net} connect in ${e.cause.brand}${e.cause.accountLabel ? ` (${e.cause.accountLabel})` : ""} at ${formatEt(e.cause.at)}.${why}`;
}
function connectionInvalidationEvents(rows, opts = {}) {
  var _a2;
  const windowMs = (_a2 = opts.windowMs) != null ? _a2 : DEFAULT_WINDOW_MS;
  const failing = rows.filter((r) => connectionInvalidated(r) && r.lastErrorAt);
  const byKey = /* @__PURE__ */ new Map();
  for (const r of failing) {
    const k = groupKey(r);
    byKey.set(k, [...byKey.get(k) || [], r]);
  }
  const events = [];
  for (const [k, list] of byKey) {
    const sorted = [...list].sort((a, b) => Date.parse(a.lastErrorAt) - Date.parse(b.lastErrorAt));
    let cluster = [];
    const flush = () => {
      if (!cluster.length) return;
      const at = cluster[0].lastErrorAt;
      const lastAt = cluster[cluster.length - 1].lastErrorAt;
      const identities = [...new Set(cluster.map((r) => r.identity).filter(Boolean))];
      const identity = identities.length === 1 ? identities[0] : "";
      const failingWs = new Set(cluster.map((r) => `${r.workspaceId}|${r.network}`));
      const t0 = Date.parse(at);
      const cause = rows.filter((r) => groupKey(r) === k && !connectionInvalidated(r) && r.connectedAt).filter((r) => !failingWs.has(`${r.workspaceId}|${r.network}`)).filter((r) => !cluster.every((c) => c.workspaceId === r.workspaceId)).filter((r) => sameLogin(identity, r.identity)).filter((r) => {
        const t = Date.parse(r.connectedAt);
        return t >= t0 - windowMs && t <= t0 + CAUSE_AFTER_MS;
      }).sort((a, b) => Date.parse(b.connectedAt) - Date.parse(a.connectedAt))[0] || null;
      const base = {
        network: cluster[0].network === "instagram" ? "facebook" : cluster[0].network,
        clientKeyName: cluster[0].clientKeyName,
        identity,
        at,
        lastAt,
        brands: [...new Set(cluster.map((r) => r.brand))],
        rows: cluster.map((r) => ({ brand: r.brand, workspaceId: r.workspaceId, accountLabel: r.accountLabel })),
        cause: cause ? { brand: cause.brand, workspaceId: cause.workspaceId, accountLabel: cause.accountLabel, at: cause.connectedAt } : null
      };
      events.push(__spreadProps(__spreadValues({}, base), { id: `conn:${k}:${at}`, text: eventText(base) }));
      cluster = [];
    };
    for (const r of sorted) {
      if (cluster.length && Date.parse(r.lastErrorAt) - Date.parse(cluster[cluster.length - 1].lastErrorAt) > windowMs) flush();
      cluster.push(r);
    }
    flush();
  }
  return events.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
}
function withoutBufferOwnedConnections(rows, opts = {}) {
  return rows.filter((r) => !bufferOwnsChannel(r.workspaceId, r.network, opts));
}
function buildConnectionDirectory(rows, opts = {}) {
  var _a2, _b;
  const clean2 = withoutBufferOwnedConnections(rows).map((r) => {
    const u = socialAccountUsability({ status: r.status, health: r.health, workspaceId: r.workspaceId, network: r.network, accountRef: r.accountRef });
    return __spreadProps(__spreadValues({}, r), { usable: u.usable, state: u.state, statusText: u.label });
  });
  const events = connectionInvalidationEvents(clean2, { windowMs: opts.windowMs });
  for (const e of events) {
    for (const er of e.rows) {
      const key = e.id.slice("conn:".length, e.id.lastIndexOf(`:${e.at}`));
      const row2 = clean2.find((r) => r.workspaceId === er.workspaceId && r.brand === er.brand && groupKey(r) === key && connectionInvalidated(r));
      if (row2) row2.eventId = e.id;
    }
  }
  clean2.sort((a, b) => a.brand.localeCompare(b.brand) || a.workspaceId.localeCompare(b.workspaceId) || a.network.localeCompare(b.network));
  return { generatedAt: new Date((_a2 = opts.now) != null ? _a2 : Date.now()).toISOString(), rows: clean2, events, sources: (_b = opts.sources) != null ? _b : [] };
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
  const result3 = await query(`${BUFFER_CONNECTION_PUBLIC_SQL} where owner = $1 limit 1`, [owner]);
  return parseBufferConnectionPublic(result3.rows[0]);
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
  var _a2;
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
    }, ((_a2 = row2.name) == null ? void 0 : _a2.trim()) ? { name: row2.name.trim() } : {}), {
      cutover: false
    }));
  }
  return { ok: true, secret: apiKey, organizationId, channels };
}
async function loadBufferSecretEnc(query, owner) {
  var _a2;
  await ensureBufferConnectionsTable(query);
  const result3 = await query(BUFFER_CONNECTION_SECRET_SQL, [owner]);
  const enc = (_a2 = result3.rows[0]) == null ? void 0 : _a2.secret_enc;
  return typeof enc === "string" && enc ? enc : null;
}
var MIN_KEY_LENGTH = 20;
function planBufferConnectionSave(input) {
  var _a2, _b;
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
    }, ((_a2 = row2.name) == null ? void 0 : _a2.trim()) ? { name: row2.name.trim() } : {}), {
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
function redactBufferSecret(text2, secret) {
  if (!secret) return text2.slice(0, 300);
  return text2.split(secret).join("[redacted]").slice(0, 300);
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
    let text2 = "";
    try {
      text2 = await response.text();
    } catch (e2) {
      text2 = "";
    }
    return {
      ok: false,
      error: redactBufferSecret(text2 || `Buffer returned ${status}`, args.apiKey),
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
  var _a2, _b;
  const sent = await postGraphql({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, query: ORGS_QUERY, variables: {} });
  if (!sent.ok) return { ok: false, error: sent.error };
  const root = sent.data;
  const organizations = (((_b = (_a2 = root.data) == null ? void 0 : _a2.account) == null ? void 0 : _b.organizations) || []).map((org) => ({ id: String(org.id || ""), name: String(org.name || "") })).filter((org) => org.id);
  return { ok: true, organizations };
}
async function bufferListChannels(args) {
  var _a2;
  const sent = await postGraphql({
    fetchImpl: args.fetchImpl,
    apiKey: args.apiKey,
    query: CHANNELS_QUERY,
    variables: { organizationId: args.organizationId }
  });
  if (!sent.ok) return { ok: false, error: sent.error };
  const root = sent.data;
  const channels = (((_a2 = root.data) == null ? void 0 : _a2.channels) || []).map((row2) => ({
    id: String(row2.id || ""),
    name: String(row2.name || ""),
    displayName: String(row2.displayName || ""),
    service: String(row2.service || "")
  }));
  return { ok: true, channels: channels.filter((row2) => row2.id) };
}
async function bufferReadPost(args) {
  var _a2, _b, _c, _d;
  const sent = await postGraphql({
    fetchImpl: args.fetchImpl,
    apiKey: args.apiKey,
    query: POST_QUERY,
    variables: { id: args.id }
  });
  if (!sent.ok) return { ok: false, error: sent.error, retryable: sent.retryable };
  const root = sent.data;
  const message = (_b = (_a2 = root.errors) == null ? void 0 : _a2[0]) == null ? void 0 : _b.message;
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
  var _a2, _b, _c;
  try {
    const sent = await postGraphql({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, query: POST_LINK_QUERY, variables: { id: args.id } });
    if (!sent.ok) return "";
    const root = sent.data;
    if ((_a2 = root.errors) == null ? void 0 : _a2.length) return "";
    const link = String(((_c = (_b = root.data) == null ? void 0 : _b.post) == null ? void 0 : _c.externalLink) || "").trim();
    return /^https:\/\//i.test(link) ? link : "";
  } catch (e) {
    return "";
  }
}
async function bufferCreatePost(args) {
  var _a2, _b, _c, _d, _e, _f, _g;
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
  const message = ((_b = (_a2 = root.data) == null ? void 0 : _a2.createPost) == null ? void 0 : _b.message) || ((_d = (_c = root.errors) == null ? void 0 : _c[0]) == null ? void 0 : _d.message);
  if (message) return { ok: false, error: redactBufferSecret(message, args.apiKey), retryable: false };
  const id = (_g = (_f = (_e = root.data) == null ? void 0 : _e.createPost) == null ? void 0 : _f.post) == null ? void 0 : _g.id;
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
  var _a2, _b;
  const root = payload;
  const edges = ((_b = (_a2 = root.data) == null ? void 0 : _a2.posts) == null ? void 0 : _b.edges) || [];
  return edges.map((edge) => {
    var _a3, _b2;
    return { id: ((_a3 = edge.node) == null ? void 0 : _a3.id) || "", status: (_b2 = edge.node) == null ? void 0 : _b2.status };
  }).filter((node) => node.id);
}
function bufferRequestHasSecret(body, secret) {
  return Boolean(secret) && body.includes(secret);
}

// src/buffer/queue.ts
var SIGNED_PARAMS = ["x-amz-algorithm", "x-amz-signature", "x-amz-expires", "x-amz-credential", "signature", "expires"];
function bufferMediaProblem(post) {
  let url;
  try {
    url = new URL(post.mediaUrl);
  } catch (e) {
    return "Media URL is not a URL.";
  }
  if (url.protocol !== "https:") return "Media URL must be public https. Signed and local URLs expire before Buffer fetches them.";
  if (url.hostname === "localhost" || url.hostname.endsWith(".local")) return "Media URL must be a public host.";
  for (const key of url.searchParams.keys()) {
    if (SIGNED_PARAMS.includes(key.toLowerCase())) return "Media URL looks signed or expiring. Buffer fetches the file at publish time.";
  }
  const path = url.pathname.toLowerCase();
  if (post.channel === "google_business") {
    if (post.mediaKind !== "image") return "Google Business accepts one image. Video is not sent.";
    if (path.endsWith(".webp") || path.endsWith(".gif")) return "Google Business image must be JPG or PNG.";
  }
  if (post.channel === "facebook" || post.channel === "instagram") {
    const label = post.channel === "facebook" ? "Facebook" : "Instagram";
    if (post.mediaKind === "image" && !/\.(jpe?g|png)$/.test(path)) return `${label} image URL must be JPG or PNG.`;
    if (post.mediaKind === "video" && !/\.(mp4|mov)$/.test(path)) return `${label} video URL must be MP4 or MOV.`;
  }
  if (post.channel === "tiktok") {
    if (post.mediaKind !== "video") return "TikTok needs one video.";
    if (!path.endsWith(".mp4") && !path.endsWith(".mov") && !path.endsWith(".webm")) {
      return "TikTok video URL must be MP4, MOV, or WEBM.";
    }
  }
  return null;
}
function bufferRetryDelayMs(attempts) {
  const n = Math.max(1, attempts);
  return Math.min(BUFFER_RETRY_BASE_MS * 2 ** (n - 1), 6 * 60 * 60 * 1e3);
}
function retryReady(post, nowMs) {
  if (post.handoff !== "failed" || !post.retryable) return false;
  if (post.bufferPostId) return false;
  if (post.attempts >= BUFFER_MAX_SEND_ATTEMPTS) return false;
  if (!post.lastAttemptAt) return true;
  const last = Date.parse(post.lastAttemptAt);
  if (!Number.isFinite(last)) return true;
  return nowMs - last >= bufferRetryDelayMs(post.attempts);
}
function channelKey(post) {
  return bufferCutoverKey(post.workspaceId, post.channel);
}
function selectBufferSends(posts, flags, nowIso) {
  const nowMs = Date.parse(nowIso);
  const queued = /* @__PURE__ */ new Map();
  for (const post of posts) {
    if (post.handoff !== "queued") continue;
    const key = channelKey(post);
    queued.set(key, (queued.get(key) || 0) + 1);
  }
  const eligible = posts.filter((post) => {
    if (!bufferCutoverOn(flags, post.workspaceId, post.channel)) return false;
    if (!bufferSlot(post.workspaceId, post.channel)) return false;
    if (post.approvedBy !== "grok-bot" || !post.qaPassed) return false;
    if (post.bufferPostId || post.inFlight) return false;
    if (!post.text.trim()) return false;
    const due = Date.parse(post.scheduledAt);
    if (!Number.isFinite(due)) return false;
    if (bufferMediaProblem(post)) return false;
    if (post.handoff === "pending_handoff") return true;
    return retryReady(post, nowMs);
  }).sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt) || a.id.localeCompare(b.id));
  const taken = /* @__PURE__ */ new Map();
  const out = [];
  for (const post of eligible) {
    const key = channelKey(post);
    const waiting = (queued.get(key) || 0) + (taken.get(key) || 0);
    if (waiting >= BUFFER_FREE_QUEUE_CAP) continue;
    taken.set(key, (taken.get(key) || 0) + 1);
    out.push(post);
  }
  return out;
}
function claimBufferSend(post) {
  if (post.bufferPostId) return { ok: false, reason: "duplicate" };
  if (post.inFlight) return { ok: false, reason: "in_flight" };
  return { ok: true, post: __spreadProps(__spreadValues({}, post), { inFlight: true }) };
}
function applyBufferCreateResult(post, result3, nowIso) {
  if (post.bufferPostId) return post;
  if (result3.ok) {
    return __spreadProps(__spreadValues({}, post), {
      inFlight: false,
      bufferPostId: result3.id,
      handoff: "queued",
      attempts: post.attempts + 1,
      lastAttemptAt: nowIso,
      retryable: false
    });
  }
  return __spreadProps(__spreadValues({}, post), {
    inFlight: false,
    handoff: "failed",
    attempts: post.attempts + 1,
    lastAttemptAt: nowIso,
    retryable: result3.retryable
  });
}
function classifyBufferRemote(remote) {
  if ((remote.schedulingType || "").toLowerCase() === "notification") {
    return {
      handoff: "failed",
      notifyMe: true,
      error: "Buffer stored a Notify Me reminder instead of an automatic post."
    };
  }
  if (remote.status === "sent") return { handoff: "published", error: "", notifyMe: false };
  if (remote.status === "error") {
    return { handoff: "failed", error: remote.error || "Buffer reported an error.", notifyMe: false };
  }
  return { handoff: "queued", error: "", notifyMe: false };
}
function applyBufferPollStatus(post, remoteStatus) {
  if (remoteStatus === "scheduled") return __spreadProps(__spreadValues({}, post), { handoff: "queued" });
  if (remoteStatus === "sent") return __spreadProps(__spreadValues({}, post), { handoff: "published", inFlight: false, retryable: false });
  if (remoteStatus === "error") return __spreadProps(__spreadValues({}, post), { handoff: "failed", inFlight: false, retryable: false });
  return post;
}
function applyBufferPollNodes(posts, nodes) {
  const byId = new Map(nodes.filter((n) => n.id).map((n) => [n.id, n.status || ""]));
  return posts.map((post) => {
    if (!post.bufferPostId || !byId.has(post.bufferPostId)) return post;
    return applyBufferPollStatus(post, byId.get(post.bufferPostId) || "");
  });
}
function buildBufferCreateInput(post, channelId, nowIso = (/* @__PURE__ */ new Date()).toISOString()) {
  const mediaError = bufferMediaProblem(post);
  if (mediaError) return { ok: false, error: mediaError };
  if (!channelId.trim()) return { ok: false, error: "Buffer channel id is missing." };
  if (!post.text.trim()) return { ok: false, error: "Post text is empty." };
  const asset = post.mediaKind === "video" ? { video: { url: post.mediaUrl } } : { image: { url: post.mediaUrl } };
  const dueMs = Date.parse(post.scheduledAt);
  const nowMs = Date.parse(nowIso);
  if (Number.isFinite(dueMs) && Number.isFinite(nowMs) && dueMs <= nowMs + 6e4) {
    return { ok: false, error: "Scheduled time has passed. Reschedule to the next open slot first." };
  }
  const dueAt = post.scheduledAt;
  let text2 = post.text;
  if (isGbpChannel(post.channel)) {
    const gbp = gbpSendText(post.text);
    if (!gbp.ok) return { ok: false, error: gbpHashtagMessage(gbp.tags) };
    text2 = gbp.text;
  }
  return {
    ok: true,
    input: __spreadValues(__spreadValues(__spreadValues({
      text: text2,
      channelId,
      dueAt,
      asset
    }, post.channel === "google_business" ? { metadata: { google: { type: "whats_new" } } } : {}), post.channel === "instagram" ? { metadata: { instagram: { type: post.mediaKind === "video" ? "reel" : "post", shouldShareToFeed: true } } } : {}), post.channel === "facebook" ? { metadata: { facebook: { type: post.mediaKind === "video" ? "reel" : "post", annotations: [] } } } : {})
  };
}
function bufferPilotPreview(posts, nowIso) {
  const flags = {
    "businessrocket:tiktok": true,
    "businessrocket:google_business": true
  };
  const chosen = selectBufferSends(posts, flags, nowIso);
  const chosenIds = new Set(chosen.map((post) => post.id));
  const nowMs = Date.parse(nowIso);
  const pastDueHeld = posts.filter((post) => {
    if (normalizeBufferWorkspace(post.workspaceId) !== "businessrocket") return false;
    if (post.channel !== "tiktok" && post.channel !== "google_business") return false;
    if (post.bufferPostId || !post.qaPassed) return false;
    if (chosenIds.has(post.id)) return false;
    const due = Date.parse(post.scheduledAt);
    return Number.isFinite(due) && due <= nowMs;
  }).sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt) || a.id.localeCompare(b.id));
  return {
    tiktok: chosen.filter((post) => post.channel === "tiktok"),
    google_business: chosen.filter((post) => post.channel === "google_business"),
    pastDueHeld
  };
}
function bufferQueueRoom(posts, workspaceId, channel) {
  const key = bufferCutoverKey(workspaceId, channel);
  const waiting = posts.filter((p) => p.handoff === "queued" && channelKey(p) === key).length;
  return Math.max(0, BUFFER_FREE_QUEUE_CAP - waiting);
}
function bufferWorkspaceChannel(workspaceId, channel) {
  return `${normalizeBufferWorkspace(workspaceId)}:${channel}`;
}

// src/buffer/catch-up.ts
var AF_TIKTOK_SKIP_IDS = Object.freeze([]);
function normCaption(text2) {
  return text2.replace(/\s+/g, " ").trim().toLowerCase();
}
function isPavilionWorkspace(workspaceId) {
  const id = normalizeBufferWorkspace(workspaceId);
  return id === "pavilion" || id === "op";
}
function dedupeGbpIdenticalText(posts) {
  const gbp = posts.filter((p) => p.channel === "google_business").slice().sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt) || a.id.localeCompare(b.id));
  const seen = /* @__PURE__ */ new Map();
  const keep = [];
  const cancel = [];
  for (const post of gbp) {
    const key = `${normalizeBufferWorkspace(post.workspaceId)}::${normCaption(post.text)}`;
    if (!normCaption(post.text)) {
      keep.push(post);
      continue;
    }
    if (seen.has(key)) {
      cancel.push({ id: post.id, reason: "duplicate" });
      continue;
    }
    seen.set(key, post.id);
    keep.push(post);
  }
  const nonGbp = posts.filter((p) => p.channel !== "google_business");
  return { keep: [...keep, ...nonGbp], cancel };
}
function bufferDueAtForSend(scheduledAt, nowIso) {
  const due = Date.parse(scheduledAt);
  const now = Date.parse(nowIso);
  if (!Number.isFinite(due) || !Number.isFinite(now)) return scheduledAt || nowIso;
  return due <= now ? new Date(now + 9e4).toISOString() : scheduledAt;
}
function planPastDueCatchUp(opts) {
  const nowMs = Date.parse(opts.nowIso);
  const skip5 = new Set(opts.skipIds || AF_TIKTOK_SKIP_IDS);
  const due = opts.posts.filter((post) => {
    if (skip5.has(post.id)) return false;
    if (post.bufferPostId) return false;
    const at = Date.parse(post.scheduledAt);
    return Number.isFinite(at) && at <= nowMs;
  });
  const { keep, cancel } = dedupeGbpIdenticalText(due);
  const out = cancel.map((row2) => ({
    id: row2.id,
    action: "cancel",
    reason: "duplicate"
  }));
  for (const id of skip5) {
    if (opts.posts.some((p) => p.id === id)) {
      out.push({ id, action: "skip", reason: "Unaudited TikTok app. Do not auto-publish." });
    }
  }
  const slots = /* @__PURE__ */ new Map();
  const nextSlot = (key) => {
    var _a2;
    let list = slots.get(key);
    if (!list) {
      list = (opts.openSlots[key] || []).filter((iso4) => Date.parse(iso4) > nowMs).sort((a, b) => Date.parse(a) - Date.parse(b));
      slots.set(key, list);
    }
    return (_a2 = list.shift()) != null ? _a2 : null;
  };
  const ordered = keep.slice().sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt) || a.id.localeCompare(b.id));
  for (const post of ordered) {
    if (isPavilionWorkspace(post.workspaceId) && post.channel === "google_business") {
      out.push({ id: post.id, action: "hold", reason: "Pavilion GBP stays off until Google verifies it." });
      continue;
    }
    const mediaError = bufferMediaProblem({
      channel: post.channel,
      mediaUrl: post.mediaUrl,
      mediaKind: post.mediaKind
    });
    if (mediaError) {
      out.push({ id: post.id, action: "needs_fix", reason: mediaError });
      continue;
    }
    if (!post.text.trim()) {
      out.push({ id: post.id, action: "needs_fix", reason: "Post text is empty." });
      continue;
    }
    if (!bufferCutoverOn(opts.flags, post.workspaceId, post.channel)) {
      out.push({ id: post.id, action: "hold", reason: "Waiting for the Buffer switch on this channel." });
      continue;
    }
    const slot = nextSlot(bufferCutoverKey(post.workspaceId, post.channel));
    if (!slot) {
      out.push({ id: post.id, action: "hold", reason: "No open slot on this channel yet." });
      continue;
    }
    out.push({ id: post.id, action: "reschedule_buffer", post, newScheduledAt: slot });
  }
  return out;
}
function nextOpenDailySlots(opts) {
  const [hh, mm] = (opts.timeUtc || "14:30").split(":").map((n) => Number(n) || 0);
  const nowMs = Date.parse(opts.nowIso);
  const takenDays = new Set(
    opts.takenIso.filter((iso4) => Date.parse(iso4) > nowMs).map((iso4) => iso4.slice(0, 10))
  );
  const out = [];
  const day = new Date(nowMs);
  day.setUTCHours(hh, mm, 0, 0);
  for (let i = 0; out.length < opts.count && i < 400; i += 1) {
    const at = new Date(day.getTime() + i * 864e5);
    if (at.getTime() <= nowMs + 6e4) continue;
    if (takenDays.has(at.toISOString().slice(0, 10))) continue;
    out.push(at.toISOString());
  }
  return out;
}
function planBufferSwitchDryRun(opts) {
  const nowMs = Date.parse(opts.nowIso);
  const mine = opts.posts.filter(
    (p) => !p.bufferPostId && bufferCutoverKey(p.workspaceId, p.channel) === opts.channelKey
  );
  const rows = [];
  const late = planPastDueCatchUp({
    posts: mine,
    nowIso: opts.nowIso,
    flags: { [opts.channelKey]: true },
    openSlots: opts.openSlots
  });
  for (const d2 of late) {
    if (d2.action === "reschedule_buffer") rows.push({ id: d2.id, from: d2.post.scheduledAt, to: d2.newScheduledAt, overdue: true });
  }
  for (const p of mine) {
    const at = Date.parse(p.scheduledAt);
    if (Number.isFinite(at) && at > nowMs && !bufferMediaProblem(p) && p.text.trim()) {
      rows.push({ id: p.id, from: p.scheduledAt, to: p.scheduledAt, overdue: false });
    }
  }
  return rows.sort((a, b) => Date.parse(a.to) - Date.parse(b.to) || a.id.localeCompare(b.id));
}
function toCatchUpQueuePost(post) {
  return {
    id: post.id,
    workspaceId: post.workspaceId,
    channel: post.channel,
    scheduledAt: post.scheduledAt,
    approvedBy: post.approvedBy || "grok-bot",
    qaPassed: post.qaPassed !== false,
    handoff: "pending_handoff",
    mediaUrl: post.mediaUrl,
    mediaKind: post.mediaKind,
    text: post.text,
    attempts: 0,
    retryable: false,
    inFlight: false
  };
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
    let pick3;
    if (slot.workspaceId === "cfjc") {
      pick3 = candidates.find(looksLikeCfjc);
      if (!pick3) blockers.push("CFJC Google Business was not found on the Business Rocket login.");
    } else if (slot.workspaceId === "rob-referrals" && slot.channel === "tiktok") {
      pick3 = candidates.find(looksLikeRobReferralsTikTok) || (candidates.length === 1 ? candidates[0] : void 0);
      if (!pick3) blockers.push("RCG TikTok (@robertcgregory) was not found on the RCG login.");
    } else if (slot.workspaceId === "pavilion" && slot.channel === "tiktok" && owner === "pavilion") {
      pick3 = candidates.find(looksLikePavilionTikTok) || (candidates.length === 1 ? candidates[0] : void 0);
      if (!pick3) blockers.push("Pavilion TikTok needs a matching pavilion55 channel.");
    } else if (slot.channel === "google_business" && owner === "businessrocket") {
      const own = candidates.filter((row2) => !looksLikeCfjc(row2));
      if (own.length !== 1) blockers.push("BR Google Business could not be told apart from the other Google profile.");
      else pick3 = own[0];
    } else if (candidates.length !== 1) {
      blockers.push(`${slot.label} needs exactly one ${slot.channel} channel on this login. Found ${candidates.length}.`);
    } else {
      pick3 = candidates[0];
    }
    if (!pick3) continue;
    taken.add(pick3.id);
    channels.push(__spreadValues({
      workspaceId: slot.workspaceId,
      channel: slot.channel,
      bufferChannelId: pick3.id
    }, bufferChannelName(pick3) ? { name: bufferChannelName(pick3) } : {}));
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
  var _a2, _b, _c, _d, _e;
  const post = args.post;
  const kind = isBufferChannelKind(post.channel) ? post.channel : null;
  const slot = kind ? bufferSlot(post.workspaceId, kind) : null;
  if (!kind || !slot) {
    return { sent: false, reason: "This channel is not on a Buffer login." };
  }
  if (slot.mappedOnly) return { sent: false, reason: slot.mappedOnly };
  if (kind !== "tiktok" && kind !== "google_business" && kind !== "facebook" && kind !== "instagram") {
    return { sent: false, reason: "This channel does not send through Buffer." };
  }
  const workspace = normalizeBufferWorkspace(post.workspaceId);
  if (workspace === "pavilion" && kind === "google_business") {
    return { sent: false, reason: "Pavilion Google Business is off (awaiting Google verification)." };
  }
  const mapped = (_a2 = args.connection) == null ? void 0 : _a2.channels.find((row2) => row2.workspaceId === workspace && row2.channel === kind);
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
  const created = await bufferCreatePost({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, input: built.input });
  if (!created.ok) {
    await args.saveMeta({ bufferStatus: "failed", bufferError: created.error });
    return { sent: false, reason: created.error };
  }
  const remote = await bufferReadPost({
    fetchImpl: args.fetchImpl,
    apiKey: args.apiKey,
    organizationId: ((_d = args.connection) == null ? void 0 : _d.organizationId) || "",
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
    (_e = args.onNotifyMe) == null ? void 0 : _e.call(args, classified.error);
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
  const surface2 = channelSurface(workspaceId, channel, state || null);
  if (surface2.mode === "not_managed" || surface2.mode === "off" && surface2.label !== "Off") {
    return { desk, connection: surface2.label, lastSync: "none" };
  }
  if (!state) {
    return { desk, connection: surface2.mode === "buffer" ? "Buffer on" : "Off", lastSync, error: "Live Buffer flag not read; showing the default." };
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
  var _a2, _b, _c, _d, _e, _f;
  const sent = await bufferGraphql({ fetchImpl: args.fetchImpl, apiKey: args.apiKey, query: DELETE_MUTATION, variables: { input: { id: args.id } } });
  if (!sent.ok) return { ok: false, error: sent.error, retryable: sent.retryable };
  const root = sent.data;
  const message = ((_b = (_a2 = root.data) == null ? void 0 : _a2.deletePost) == null ? void 0 : _b.message) || ((_d = (_c = root.errors) == null ? void 0 : _c[0]) == null ? void 0 : _d.message) || "";
  if (message) {
    const error = redactBufferSecret(message, args.apiKey);
    if (looksGone(message)) return { ok: true, gone: true };
    return { ok: false, error, retryable: false };
  }
  if (!((_f = (_e = root.data) == null ? void 0 : _e.deletePost) == null ? void 0 : _f.id)) return { ok: false, error: "Buffer did not confirm the delete.", retryable: true };
  return { ok: true };
}
async function bufferEditPost(args) {
  var _a2, _b, _c, _d, _e, _f, _g;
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
  const message = ((_b = (_a2 = root.data) == null ? void 0 : _a2.editPost) == null ? void 0 : _b.message) || ((_d = (_c = root.errors) == null ? void 0 : _c[0]) == null ? void 0 : _d.message) || "";
  if (message) return { ok: false, error: redactBufferSecret(message, args.apiKey), retryable: false, gone: looksGone(message) };
  if (!((_g = (_f = (_e = root.data) == null ? void 0 : _e.editPost) == null ? void 0 : _f.post) == null ? void 0 : _g.id)) return { ok: false, error: "Buffer did not confirm the edit.", retryable: true };
  return { ok: true, dueAt: String(root.data.editPost.post.dueAt || "") };
}
var BUFFER_LIST_PAGE_SIZE = 50;
var BUFFER_LIST_MAX_PAGES = 6;
async function bufferListPosts(args) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i;
  const posts = [];
  const maxPages = (_a2 = args.maxPages) != null ? _a2 : BUFFER_LIST_MAX_PAGES;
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
function norm4(text2) {
  return String(text2 || "").replace(/\s+/g, " ").trim();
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
  const edit = { action: "edit", bufferPostId: id, reason: "" };
  const why = [];
  if (after.scheduledAt && !sameInstant(before.scheduledAt, after.scheduledAt)) {
    edit.dueAt = after.scheduledAt;
    why.push("time");
  }
  if (norm4(after.text) && norm4(after.text) !== norm4(before.text)) {
    edit.text = after.text;
    why.push("text");
  }
  if (after.mediaUrl && after.mediaUrl !== before.mediaUrl) {
    edit.asset = after.mediaKind === "video" ? { video: { url: after.mediaUrl } } : { image: { url: after.mediaUrl } };
    why.push("media");
  }
  if (!why.length) return { action: "none", reason: "No change Buffer needs." };
  edit.reason = `Changed ${why.join(", ")}.`;
  return edit;
}
async function executeBufferSync(args) {
  var _a2;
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
    const nowMs = ((_a2 = args.now) != null ? _a2 : /* @__PURE__ */ new Date()).getTime();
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
  const _a2 = row2, { aiMeta: _meta } = _a2, rest = __objRest(_a2, ["aiMeta"]);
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
function short(iso4) {
  const t = Date.parse(iso4);
  return Number.isFinite(t) ? new Date(t).toISOString().slice(0, 16).replace("T", " ") + "Z" : iso4 || "?";
}
function planBufferReconcile(input) {
  var _a2, _b;
  const now = (_a2 = input.now) != null ? _a2 : /* @__PURE__ */ new Date();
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
  var _a2, _b, _c, _d, _e, _f;
  const now = (_a2 = args.now) != null ? _a2 : /* @__PURE__ */ new Date();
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
  var _a2;
  if (input.nextStatus !== "published") return null;
  const check = `${PUBLISH_PLATFORM_ID_CHECK.id}@${PUBLISH_PLATFORM_ID_CHECK.version}`;
  const networks = input.networks.length ? [...input.networks] : [];
  if (!networks.length) {
    const reason = "Not verified: the post has no network, so nothing can prove it went out.";
    return { status: "failed", error: [input.error, reason].filter(Boolean).join("; "), missing: [], proof: { ok: false, reason, check } };
  }
  const verdict = socialRowPublishVerdict({ networks, externalPostIds: input.externalPostIds || {}, liveLinks: input.liveLinks || {} });
  if (verdict.state === "published") {
    return { status: "published", error: (_a2 = input.error) != null ? _a2 : null, missing: [], proof: { ok: true, reason: "", check } };
  }
  const someLive = verdict.missing.length < networks.length;
  const error = [input.error, verdict.reason].filter((x) => x && String(x).trim()).join("; ");
  return { status: someLive ? "partial" : "failed", error, missing: verdict.missing, proof: { ok: false, reason: verdict.reason, check } };
}

// src/media-conform.ts
var NEAR = 0.02;
function describeMeasured(m) {
  const sar = m.sar && Math.abs(m.sar - 1) > 1e-6 ? m.sar : 1;
  const coded = m.codedWidth && m.codedHeight ? `${m.codedWidth}x${m.codedHeight}` : `${m.width}x${m.height}`;
  if (m.kind === "image") return `${m.width}x${m.height}`;
  return sar === 1 ? `${coded} (SAR 1:1)` : `coded ${coded}, SAR ${sar.toFixed(4)}, display ${m.width}x${m.height}`;
}
function aspectLabel(w, h) {
  const g = (a, b) => b ? g(b, a % b) : a;
  const d2 = g(w, h);
  return `${w / d2}:${h / d2}`;
}
function exactSizes(t) {
  return [{ width: t.width, height: t.height }, ...t.accept || []];
}
function conformPlan(m, t, mode = "auto") {
  if (m.kind !== t.kind) {
    return { action: "reject", reason: `${t.label} needs ${t.kind === "video" ? "a video" : "an image"}.`, canCropOrPad: false };
  }
  const squarePixels = m.kind === "image" || !m.sar || Math.abs(m.sar - 1) < 1e-6;
  const codedW = m.codedWidth || m.width;
  const codedH = m.codedHeight || m.height;
  const exact = exactSizes(t).some((s) => s.width === codedW && s.height === codedH);
  if (exact && squarePixels) return { action: "keep" };
  const ratio = m.width / m.height;
  const want = t.width / t.height;
  const off = Math.abs(ratio - want) / want;
  if (off <= NEAR) {
    return { action: "scale", note: `Scaled ${describeMeasured(m)} to ${t.width}x${t.height}${squarePixels ? "" : ", SAR 1:1"}.` };
  }
  if (mode === "crop") return { action: "crop", note: `Cropped ${describeMeasured(m)} to fill ${t.width}x${t.height}.` };
  if (mode === "pad") return { action: "pad", note: `Padded ${describeMeasured(m)} to fit ${t.width}x${t.height}.` };
  return {
    action: "reject",
    reason: `${t.label} must be exactly ${t.width}x${t.height} (${aspectLabel(t.width, t.height)}, square pixels). This file is ${describeMeasured(m)}. Choose Crop to fill or Pad to fit, or upload a file at that size.`,
    canCropOrPad: true
  };
}
function ffmpegConformFilter(action, t) {
  const { width: w, height: h } = t;
  if (action === "pad") {
    return `scale=${w}:${h}:force_original_aspect_ratio=decrease,pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1`;
  }
  if (action === "crop") return `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},setsar=1`;
  return `scale=${w}:${h},setsar=1`;
}
function ffmpegConformArgs(input, output, action, t) {
  return [
    "-hide_banner",
    "-loglevel",
    "error",
    "-y",
    "-i",
    input,
    "-vf",
    ffmpegConformFilter(action, t),
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-crf",
    "20",
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "aac",
    "-b:a",
    "128k",
    "-movflags",
    "+faststart",
    output
  ];
}
function socialChannelOf(network) {
  const n = String(network || "").trim().toLowerCase();
  if (n === "meta" || n === "facebook") return "facebook";
  if (n === "gbp" || n === "google_business" || n === "google-business") return "google_business";
  if (n === "instagram" || n === "linkedin" || n === "youtube" || n === "tiktok") return n;
  return null;
}
function staffNetworks(channelId) {
  return String(channelId || "").split("+").map((s) => s.trim()).filter(Boolean);
}
function presetsFor(input) {
  const out = [];
  for (const network of staffNetworks(input.channel)) {
    const channel = socialChannelOf(network);
    if (!channel) continue;
    const preset = creativePresetFor({ channel, format: input.format, kind: input.kind, linkUrl: input.linkUrl, env: input.env });
    if (preset && preset.verified !== false && !out.includes(preset)) out.push(preset);
  }
  return out;
}
function conformTargetFor(input) {
  const presets = presetsFor(input);
  if (!presets.length) return { ok: true, target: null, presets };
  const sizes = (p) => exactSizes(p);
  const key = (s) => `${s.width}x${s.height}`;
  let shared = sizes(presets[0]);
  for (const p of presets.slice(1)) {
    const keys = new Set(sizes(p).map(key));
    shared = shared.filter((s) => keys.has(key(s)));
  }
  if (!shared.length) {
    const each = presets.map((p) => `${p.label} ${p.width}x${p.height}`).join(", ");
    return {
      ok: false,
      presets,
      error: `These channels need different exact sizes (${each}). Split the post into one per channel so each file can match.`
    };
  }
  const preferred = presets.map((p) => ({ width: p.width, height: p.height })).find((s) => shared.some((x) => key(x) === key(s))) || shared[0];
  const label = presets.length === 1 ? presets[0].label : presets.map((p) => p.label).join(" + ");
  return {
    ok: true,
    presets,
    target: {
      kind: input.kind,
      width: preferred.width,
      height: preferred.height,
      label,
      accept: shared.filter((s) => key(s) !== key(preferred))
    }
  };
}
function strictSizeProblem(measured, target) {
  if (!target) return null;
  if (exactSizes(target).some((s) => s.width === measured.width && s.height === measured.height)) return null;
  return `${target.label} must be exactly ${target.width}x${target.height}. The attached file is ${measured.width}x${measured.height}. Use Conform in Write or upload it again so Staff conforms it.`;
}
async function conformImageBytes(sharp, bytes, action, t, png = false, padColor) {
  const hex = /^#[0-9a-f]{6}$/i.test(padColor || "") ? padColor : "#000000";
  const background = { r: parseInt(hex.slice(1, 3), 16), g: parseInt(hex.slice(3, 5), 16), b: parseInt(hex.slice(5, 7), 16), alpha: 1 };
  const img = sharp(bytes, { failOn: "error" }).rotate().resize({
    width: t.width,
    height: t.height,
    // A near miss crops at most 2% rather than stretching.
    fit: action === "pad" ? "contain" : "cover",
    position: "attention",
    background
  });
  return png ? img.png().toBuffer() : img.jpeg({ quality: 90, mozjpeg: true }).toBuffer();
}
async function conformImageForChannel(input) {
  const size = imageSizeFromBytes(input.bytes);
  if (!size) return { ok: false, error: "That file is not a PNG, JPEG, WebP or GIF image.", canCropOrPad: false };
  const resolved = conformTargetFor({ channel: input.channel, format: input.format, kind: "image", linkUrl: input.linkUrl, env: input.env });
  if (!resolved.ok) return { ok: false, error: resolved.error, canCropOrPad: false };
  const target = resolved.target;
  if (!target) return { ok: true, bytes: input.bytes, mime: size.mime, width: size.width, height: size.height, note: "", target: null };
  const plan = conformPlan({ kind: "image", width: size.width, height: size.height }, target, input.mode || "auto");
  if (plan.action === "reject") return { ok: false, error: plan.reason, canCropOrPad: plan.canCropOrPad };
  if (plan.action === "keep" && (size.mime === "image/png" || size.mime === "image/jpeg")) {
    return { ok: true, bytes: input.bytes, mime: size.mime, width: size.width, height: size.height, note: "", target };
  }
  const action = plan.action === "keep" ? "scale" : plan.action;
  const png = size.mime === "image/png";
  const bytes = await conformImageBytes(input.sharp, input.bytes, action, target, png, input.padColor);
  const note = plan.action === "keep" ? `Re-encoded ${size.mime.replace("image/", "").toUpperCase()} as JPEG.` : plan.note;
  return { ok: true, bytes, mime: png ? "image/png" : "image/jpeg", width: target.width, height: target.height, note, target };
}
function captionMaxFor(channel) {
  const limits = staffNetworks(channel).map((n) => socialChannelOf(n)).filter((c) => Boolean(c)).map((c) => SOCIAL_CHANNEL_RULES[c].captionMax);
  return limits.length ? Math.min(...limits) : 0;
}
function mergedSafeZone(presets) {
  if (presets.length === 1) return presets[0].safeZone;
  const z = presets.map((p) => p.safeZone);
  return {
    top: Math.max(...z.map((s) => s.top)),
    bottom: Math.max(...z.map((s) => s.bottom)),
    left: Math.max(...z.map((s) => s.left)),
    right: Math.max(...z.map((s) => s.right)),
    note: [...new Set(z.map((s) => s.note))].join(" ")
  };
}
function staffMediaSpecs(channels, opts = {}) {
  const out = [];
  for (const c of channels) {
    for (const format of c.formats) {
      for (const kind of ["image", "video"]) {
        const resolved = conformTargetFor({ channel: c.id, format, kind, env: opts.env });
        if (!resolved.presets.length) continue;
        const base = {
          channel: c.id,
          format,
          kind,
          safeZone: mergedSafeZone(resolved.presets),
          source: [...new Set(resolved.presets.map((p) => p.source))].join(" "),
          captionMax: captionMaxFor(c.id)
        };
        if (!resolved.ok) {
          const p = resolved.presets[0];
          out.push(__spreadProps(__spreadValues({}, base), { label: resolved.presets.map((x) => x.label).join(" + "), width: p.width, height: p.height, accept: [], error: resolved.error }));
        } else if (resolved.target) {
          const t = resolved.target;
          out.push(__spreadProps(__spreadValues({}, base), { label: t.label, width: t.width, height: t.height, accept: [...t.accept || []] }));
        }
      }
    }
  }
  return out;
}
var CONFORM_PRESET_IDS = CREATIVE_PRESETS.filter((p) => p.verified !== false).map((p) => p.id);

// src/unsplash.ts
var UNSPLASH_NOT_CONFIGURED = "Unsplash is not configured in this environment.";
function unsplashOrientation(width, height) {
  const r = width / height;
  if (r > 1.15) return "landscape";
  if (r < 0.87) return "portrait";
  return "squarish";
}
function unsplashImageSpec(input) {
  const fmt = String(input.format || "feed");
  if (fmt === "short" || fmt === "reel" || fmt === "video") {
    return { ok: false, error: "Find image is for image posts. Video posts get their frames from Make video." };
  }
  const resolved = conformTargetFor({ channel: input.channel, format: fmt, kind: "image", linkUrl: input.linkUrl });
  if (!resolved.ok) return { ok: false, error: resolved.error };
  const t = resolved.target;
  if (!t) return { ok: false, error: "Find image works for channels with an image size in the spec registry." };
  return {
    ok: true,
    spec: {
      role: "media",
      width: t.width,
      height: t.height,
      orientation: unsplashOrientation(t.width, t.height),
      label: `${t.label} ${t.width}x${t.height}`
    }
  };
}
function unsplashUtm(url, utmSource) {
  if (!url) return "";
  const u = new URL(url);
  u.searchParams.set("utm_source", utmSource);
  u.searchParams.set("utm_medium", "referral");
  return u.toString();
}
function unsplashSearchUrl(query, orientation, page = 1) {
  const q = new URLSearchParams({
    query: query.trim().slice(0, 100),
    per_page: "18",
    page: String(Math.max(1, Math.min(10, page))),
    orientation,
    content_filter: "high"
  });
  return `https://api.unsplash.com/search/photos?${q}`;
}
function unsplashCropUrl(rawUrl, spec) {
  const u = new URL(rawUrl);
  u.searchParams.set("w", String(spec.width));
  u.searchParams.set("h", String(spec.height));
  u.searchParams.set("fit", "crop");
  u.searchParams.set("crop", "entropy");
  u.searchParams.set("fm", "jpg");
  u.searchParams.set("q", "85");
  return u.toString();
}
function mapUnsplashResults(json, utmSource) {
  var _a2;
  const rows = (_a2 = json == null ? void 0 : json.results) != null ? _a2 : [];
  return rows.filter((r) => {
    var _a3, _b;
    return r.id && ((_a3 = r.urls) == null ? void 0 : _a3.raw) && ((_b = r.links) == null ? void 0 : _b.download_location);
  }).map((r) => {
    var _a3, _b, _c, _d, _e, _f;
    return {
      id: String(r.id),
      thumb: ((_a3 = r.urls) == null ? void 0 : _a3.small) || ((_b = r.urls) == null ? void 0 : _b.thumb) || "",
      width: Number(r.width) || 0,
      height: Number(r.height) || 0,
      alt: String(r.alt_description || r.description || "").trim(),
      photographer: String(((_c = r.user) == null ? void 0 : _c.name) || "Unknown").trim(),
      profileUrl: unsplashUtm(((_e = (_d = r.user) == null ? void 0 : _d.links) == null ? void 0 : _e.html) || "https://unsplash.com", utmSource),
      photoUrl: unsplashUtm(((_f = r.links) == null ? void 0 : _f.html) || `https://unsplash.com/photos/${r.id}`, utmSource)
    };
  });
}
function unsplashPhotoUrl(id) {
  return /^[A-Za-z0-9_-]{6,40}$/.test(id) ? `https://api.unsplash.com/photos/${id}` : null;
}
function pickedUnsplashPhoto(json, utmSource) {
  var _a2, _b;
  const r = json;
  const [result3] = mapUnsplashResults({ results: r ? [r] : [] }, utmSource);
  if (!result3 || !((_a2 = r == null ? void 0 : r.urls) == null ? void 0 : _a2.raw) || !((_b = r.links) == null ? void 0 : _b.download_location)) return null;
  return { raw: r.urls.raw, downloadLocation: r.links.download_location, result: result3 };
}
function unsplashErrorMessage(status) {
  if (status === 401) return UNSPLASH_NOT_CONFIGURED;
  if (status === 403 || status === 429) return "Unsplash says the hourly limit is used up. Try again in a little while.";
  return `Unsplash did not answer (HTTP ${status}). Try again.`;
}
function readImageCredit(value) {
  if (!value || typeof value !== "object") return null;
  const v = value;
  if (v.source !== "unsplash" || typeof v.photoId !== "string" || !/^[A-Za-z0-9_-]{6,40}$/.test(v.photoId)) return null;
  const str = (k) => typeof v[k] === "string" ? String(v[k]).slice(0, 300) : "";
  const safeUrl2 = (u) => /^https:\/\/unsplash\.com\//.test(u) ? u : "";
  return {
    source: "unsplash",
    photoId: v.photoId,
    photographer: str("photographer") || "Unknown",
    profileUrl: safeUrl2(str("profileUrl")),
    photoUrl: safeUrl2(str("photoUrl"))
  };
}
function withPhotoCredit(caption, credit, add) {
  if (!add || !credit) return caption;
  const line = `Photo: ${credit.photographer} on Unsplash`;
  return caption.includes(line) ? caption : `${caption.trimEnd()}

${line}`;
}
async function unsplashSearch(input) {
  const key = String(input.key || "").trim();
  if (!key) return { ok: false, status: 503, error: UNSPLASH_NOT_CONFIGURED };
  const query = String(input.query || "").trim();
  if (!query) return { ok: false, status: 400, error: "Type what the photo should show." };
  const f = input.fetchImpl || fetch;
  try {
    const res = await f(unsplashSearchUrl(query, input.spec.orientation, Number(input.page) || 1), {
      headers: { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" },
      signal: AbortSignal.timeout(1e4)
    });
    if (!res.ok) return { ok: false, status: res.status === 401 ? 503 : 502, error: unsplashErrorMessage(res.status) };
    return { ok: true, results: mapUnsplashResults(await res.json(), input.utmSource) };
  } catch (e) {
    return { ok: false, status: 502, error: "Find image failed. Try again." };
  }
}
async function unsplashPick(input) {
  var _a2;
  const key = String(input.key || "").trim();
  if (!key) return { ok: false, status: 503, error: UNSPLASH_NOT_CONFIGURED };
  const url = unsplashPhotoUrl(String(input.photoId || ""));
  if (!url) return { ok: false, status: 400, error: "Pick a photo from the results." };
  const f = input.fetchImpl || fetch;
  const auth = { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" };
  try {
    const meta = await f(url, { headers: auth, signal: AbortSignal.timeout(1e4) });
    if (!meta.ok) return { ok: false, status: meta.status === 401 ? 503 : 502, error: unsplashErrorMessage(meta.status) };
    const photo = pickedUnsplashPhoto(await meta.json(), input.utmSource);
    if (!photo) return { ok: false, status: 502, error: "Unsplash did not return that photo. Pick another." };
    const tracked = await f(photo.downloadLocation, { headers: auth, signal: AbortSignal.timeout(1e4) }).catch(() => null);
    const trackedOk = Boolean(tracked == null ? void 0 : tracked.ok);
    (_a2 = input.onTracked) == null ? void 0 : _a2.call(input, { photoId: photo.result.id, ok: trackedOk });
    const image = await f(unsplashCropUrl(photo.raw, input.spec), { signal: AbortSignal.timeout(2e4) });
    if (!image.ok) return { ok: false, status: 502, error: "Could not download the photo from Unsplash. Try again." };
    const bytes = Buffer.from(await image.arrayBuffer());
    const credit = {
      source: "unsplash",
      photoId: photo.result.id,
      photographer: photo.result.photographer,
      profileUrl: photo.result.profileUrl,
      photoUrl: photo.result.photoUrl
    };
    return __spreadValues({
      ok: true,
      bytes,
      credit
    }, trackedOk ? {} : { warning: "Unsplash did not confirm the download count for this photo. The image was still attached." });
  } catch (e) {
    return { ok: false, status: 502, error: "Find image failed. Try again." };
  }
}

// src/preflight/content-checks.ts
var ALL2 = ["post-text", "image", "video"];
var pass3 = (reason = "OK") => ({ pass: true, reason });
var skip2 = (reason) => ({ pass: true, skipped: true, reason });
var DEFAULT_NO_EMOJI_CHANNELS = ["linkedin", "google_business", "facebook"];
function channelOf(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function readerText(post) {
  const meta = post.aiMeta || {};
  return [post.caption, post.title, typeof meta.overlayText === "string" ? meta.overlayText : ""].filter(Boolean).join("\n");
}
function stripUrls(text2) {
  return String(text2 || "").replace(/https?:\/\/\S+/g, " ");
}
function hashtagsIn(text2) {
  return stripUrls(text2).match(/[#＃][\p{L}\p{N}_]+/gu) || [];
}
function isHashtagLine(line) {
  const t = line.trim();
  return Boolean(t) && /^([#＃][\p{L}\p{N}_]+[\s,]*)+$/u.test(t);
}
function hashtagDuplicates(text2) {
  const seen = /* @__PURE__ */ new Map();
  for (const tag of hashtagsIn(text2)) {
    const k = tag.slice(1).toLowerCase();
    seen.set(k, (seen.get(k) || 0) + 1);
  }
  const repeated = [...seen.entries()].filter(([, n]) => n > 1).map(([k]) => `#${k}`);
  let blocks = 0;
  let inBlock = false;
  for (const line of String(text2 || "").split("\n")) {
    const tagLine = isHashtagLine(line);
    const trailing = !tagLine && /([#＃][\p{L}\p{N}_]+\s*){3,}$/u.test(line.trim());
    if (tagLine || trailing) {
      if (!inBlock) blocks += 1;
      inBlock = tagLine;
    } else if (line.trim()) inBlock = false;
  }
  return { repeated, blocks };
}
function dedupeHashtags(text2) {
  const seen = /* @__PURE__ */ new Set();
  const lines = String(text2 || "").split("\n");
  const blockTags = [];
  const out = [];
  for (const line of lines) {
    if (isHashtagLine(line)) {
      for (const tag of hashtagsIn(line)) blockTags.push(tag);
      continue;
    }
    const parts = line.split(/(https?:\/\/\S+)/g);
    const kept = parts.map((part) => {
      if (/^https?:\/\//.test(part)) return part;
      const m = part.match(/((?:\s*[#＃][\p{L}\p{N}_]+){3,})\s*$/u);
      let body2 = part;
      if (m) {
        for (const tag of hashtagsIn(m[1])) blockTags.push(tag);
        body2 = part.slice(0, part.length - m[0].length);
      }
      return body2.replace(/(^|\s)([#＃][\p{L}\p{N}_]+)/gu, (all, pre, tag) => {
        const k = tag.slice(1).toLowerCase();
        if (seen.has(k)) return pre;
        seen.add(k);
        return all;
      });
    }).join("");
    out.push(kept.replace(/[ \t]{2,}/g, " ").replace(/[ \t]+$/g, ""));
  }
  const block = [];
  for (const tag of blockTags) {
    const k = tag.slice(1).toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    block.push(tag);
  }
  let body = out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  if (block.length) body = `${body}

${block.join(" ")}`;
  return body.trim();
}
var hashtagDuplicatesCheck = {
  id: "text.hashtag-duplicates",
  version: 1,
  title: "No repeated hashtags or hashtag block",
  appliesTo: { kinds: ALL2 },
  run(input) {
    const { repeated, blocks } = hashtagDuplicates(input.post.caption);
    if (!repeated.length && blocks <= 1) return pass3();
    const parts = [];
    if (repeated.length) parts.push(`${repeated.join(" ")} used more than once`);
    if (blocks > 1) parts.push(`${blocks} hashtag blocks`);
    return { pass: false, measured: parts.join("; "), limit: "each hashtag once, one block", reason: `The caption repeats hashtags: ${parts.join("; ")}.`, blocker: "source-material" };
  },
  howToPass: "Each hashtag appears once, and the caption has at most one hashtag block (at the end).",
  manualFix: "Delete the repeated hashtags so one block of unique hashtags is left at the end of the caption.",
  ladder: [
    { label: "Remove repeated hashtags in code and fold them into one block", directives: [{ kind: "text", set: { dedupeHashtags: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with one hashtag block", directives: [{ kind: "text", set: { rewrite: "hashtags-once" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function escapeRe2(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function termRegex(term) {
  const t = String(term || "").trim();
  const caps = t.length > 1 && t === t.toUpperCase() && /[A-Z]/.test(t);
  return new RegExp(`(?<![\\p{L}\\p{N}_#\uFF03])${escapeRe2(t)}(?![\\p{L}\\p{N}_])`, caps ? "gu" : "giu");
}
function findBannedWords(text2, words3) {
  const hay = stripUrls(text2);
  const out = [];
  for (const w of words3 || []) {
    if (!String(w || "").trim()) continue;
    const re = termRegex(w);
    const m = re.exec(hay);
    const caps = w === w.toUpperCase();
    const tagHit = !caps ? hashtagsIn(hay).find((t) => t.slice(1).toLowerCase().includes(w.toLowerCase())) : void 0;
    if (m) out.push({ term: w, excerpt: hay.slice(Math.max(0, m.index - 25), m.index + w.length + 25).replace(/\s+/g, " ").trim() });
    else if (tagHit) out.push({ term: w, excerpt: tagHit });
  }
  return out;
}
function dropSentencesWith(text2, has) {
  return String(text2 || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).map((s) => isHashtagLine(s) ? s.split(/\s+/).filter((t) => !has(t)).join(" ") : s).filter((s) => !has(s) || isHashtagLine(s)).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}
var bannedWordsCheck = {
  id: "text.banned-words",
  version: 1,
  title: "No banned words",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    const words3 = (_a2 = input.brand) == null ? void 0 : _a2.bannedWords;
    if (!(words3 == null ? void 0 : words3.length)) return pass3("No banned words for this brand.");
    const hits = findBannedWords(readerText(input.post), words3);
    if (!hits.length) return pass3();
    return {
      pass: false,
      measured: hits.map((h) => h.term).join(", "),
      limit: "none",
      reason: `Banned word${hits.length > 1 ? "s" : ""} in the post: ${hits.map((h) => `"${h.term}" ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "None of the brand's banned words (for AuraFlux: viral, AI) appear in the caption, title, hashtags or on-image text.",
  manualFix: "Rewrite the sentence without the word (say what the feature does instead), and remove any hashtag that contains it.",
  ladder: [
    { label: "Rewrite the copy avoiding the banned words", directives: [{ kind: "text", set: { rewrite: "avoid-banned-words" } }], blocker: "missing-generator-option" },
    { label: "Drop every sentence and hashtag that uses a banned word", directives: [{ kind: "text", set: { dropBannedWordSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var EMOJI_RE = new RegExp("(?:\\p{Extended_Pictographic}|\\p{Regional_Indicator})(?:\uFE0F|\u200D(?:\\p{Extended_Pictographic})|[\\u{1F3FB}-\\u{1F3FF}])*", "gu");
function findEmoji(text2) {
  return (String(text2 || "").match(EMOJI_RE) || []).filter((e) => !/^[©®™]$/.test(e));
}
function stripEmoji(text2) {
  return String(text2 || "").replace(EMOJI_RE, (e) => /^[©®™]$/.test(e) ? e : "").replace(/️/g, "").replace(/[ \t]{2,}/g, " ").replace(/[ \t]+([.!?,])/g, "$1").replace(/[ \t]+\n/g, "\n").trim();
}
function noEmojiChannelsOf(input) {
  var _a2, _b;
  return (_b = (_a2 = input.brand) == null ? void 0 : _a2.noEmojiChannels) != null ? _b : DEFAULT_NO_EMOJI_CHANNELS;
}
var emojiPolicyCheck = {
  id: "text.emoji-policy",
  version: 1,
  title: "Emoji policy for the channel",
  appliesTo: { kinds: ALL2 },
  run(input) {
    const ch2 = channelOf(input.post);
    const banned = noEmojiChannelsOf(input).map((c) => socialChannelOf(c) || c.toLowerCase());
    if (!banned.includes(ch2)) return pass3(`Emoji are allowed on ${ch2}.`);
    const found = findEmoji(readerText(input.post));
    if (!found.length) return pass3();
    return { pass: false, measured: found.join(" "), limit: "no emoji", reason: `${found.length} emoji (${found.slice(0, 6).join(" ")}) on ${ch2}, where this brand posts no emoji.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "No emoji in the caption or title on channels the brand keeps emoji-free (LinkedIn, Google Business and Facebook unless the brand rules say otherwise).",
  manualFix: "Delete the emoji from the caption and title.",
  ladder: [
    { label: "Strip the emoji in code", directives: [{ kind: "text", set: { stripEmoji: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with no emoji", directives: [{ kind: "text", set: { rewrite: "no-emoji" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function findComingSoonClaims(text2, claims) {
  const hay = stripUrls(text2);
  const out = [];
  for (const c of claims || []) {
    for (const src of c.patterns) {
      let re;
      try {
        re = new RegExp(src, "iu");
      } catch (e) {
        continue;
      }
      const m = re.exec(hay);
      if (m) {
        out.push({ feature: c.feature, excerpt: hay.slice(Math.max(0, m.index - 25), m.index + m[0].length + 25).replace(/\s+/g, " ").trim() });
        break;
      }
    }
  }
  return out;
}
var productFactsCheck = {
  id: "claims.product-facts",
  version: 1,
  title: "Claims match the product facts (nothing coming soon promoted as live)",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    const claims = (_a2 = input.brand) == null ? void 0 : _a2.comingSoonClaims;
    if (!(claims == null ? void 0 : claims.length)) return pass3("Nothing is coming soon for this brand.");
    const hits = findComingSoonClaims(readerText(input.post), claims);
    if (!hits.length) return pass3();
    return {
      pass: false,
      measured: hits.map((h) => h.feature).join(", "),
      limit: "only live features",
      reason: `The copy promotes ${hits.map((h) => `${h.feature} ("${h.excerpt}")`).join("; ")}, which the product facts list as coming soon.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "The copy only promises what the product does today. Features the product facts list as coming soon (for AuraFlux: Instagram and Reels publishing) are not promoted.",
  manualFix: "Remove the sentence that promises the coming-soon feature, or name only the live channels (YouTube and TikTok on AuraFlux).",
  ladder: [
    { label: "Rewrite the copy to name only live features", directives: [{ kind: "text", set: { rewrite: "live-features-only" } }], blocker: "missing-generator-option" },
    { label: "Drop every sentence that promotes a coming-soon feature", directives: [{ kind: "text", set: { dropComingSoonSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function imageOf(post) {
  var _a2;
  return String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
}
function retiredUiMatch(post, ui) {
  if (!ui) return "";
  const meta = post.aiMeta || {};
  const urls = [imageOf(post), typeof meta.imageSourceUrl === "string" ? meta.imageSourceUrl : "", typeof meta.galleryUrl === "string" ? meta.galleryUrl : ""].map((u) => String(u || "").split("?")[0].toLowerCase()).filter(Boolean);
  for (const f of ui.retiredFiles || []) {
    const needle = String(f || "").toLowerCase();
    if (needle && urls.some((u) => u.includes(needle))) return `the image comes from ${needle}, a gallery still of a retired screen`;
  }
  const alt = [meta.imageAlt, meta.galleryAlt, meta.imageCaption].filter((v) => typeof v === "string").join(" ").toLowerCase();
  for (const r of ui.retired) {
    if (r && alt.includes(r.toLowerCase())) return `the image is described as "${r}", which is a retired screen`;
  }
  return "";
}
function visionFor(input) {
  var _a2;
  const v = (_a2 = input.facts) == null ? void 0 : _a2.imageVision;
  if (!v) return v;
  return v.url && v.url.split("?")[0] !== imageOf(input.post).split("?")[0] ? void 0 : v;
}
function isImagePost(post) {
  return Boolean(imageOf(post)) && !post.videoUrl;
}
var currentUiCheck = {
  id: "image.current-ui",
  version: 1,
  title: "App screenshots show the current UI",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2, _b;
    if (!isImagePost(input.post)) return pass3("Not an image post.");
    const ui = (_a2 = input.brand) == null ? void 0 : _a2.currentUi;
    const retired = retiredUiMatch(input.post, ui);
    if (retired) return { pass: false, measured: "retired screen", limit: `current UI${(ui == null ? void 0 : ui.version) ? ` ${ui.version}` : ""}`, reason: `Outdated app screenshot: ${retired}.`, blocker: "missing-asset" };
    if (input.stage === "draft") return skip2("Images are checked at Approve.");
    const v = visionFor(input);
    if (!v) {
      if (((_b = input.brand) == null ? void 0 : _b.requireImageVision) && ui) {
        return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be checked against the current UI (the vision check did not run).", blocker: "unknown" };
      }
      return skip2("Image not checked against the UI.");
    }
    if (!v.outdatedUi) return pass3();
    return { pass: false, measured: "outdated UI", limit: `current UI${(ui == null ? void 0 : ui.version) ? ` ${ui.version}` : ""}`, reason: `Outdated app screenshot: ${v.outdatedReason || "it shows screens that are no longer in the app"}.`, blocker: "missing-asset" };
  },
  howToPass: 'Any app screenshot in the image shows the app as it is today (current navigation, no retired screens or buttons such as the old "Create a video" wizard, "Start production" or the old Help/Assist header).',
  manualFix: "Replace the image with a current gallery still (or take a new screenshot of the current app), then preflight again.",
  ladder: [
    { label: "Pick another gallery image that shows the current UI", directives: [{ kind: "image", set: { source: "gallery", avoid: "outdated-ui" } }], blocker: "missing-asset" },
    { label: "Make a new image (no app screenshot)", directives: [{ kind: "image", set: { source: "generate" } }], blocker: "missing-generator-option" },
    { label: "Pick a gallery image at the exact channel size, current UI only", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "outdated-ui" } }], blocker: "missing-asset" }
  ]
};
var imageMatchesCaptionCheck = {
  id: "image.matches-caption",
  version: 1,
  title: "The image matches the caption's claims",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2;
    if (!isImagePost(input.post)) return pass3("Not an image post.");
    if (input.stage === "draft") return skip2("Images are checked at Approve.");
    const v = visionFor(input);
    if (!v) {
      if ((_a2 = input.brand) == null ? void 0 : _a2.requireImageVision) {
        return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be compared with the caption (the vision check did not run).", blocker: "unknown" };
      }
      return skip2("Image not compared with the caption.");
    }
    if (v.matchesCaption) return pass3();
    return { pass: false, measured: "mismatch", limit: "image shows what the caption says", reason: `The image does not match the caption: ${v.mismatchReason || "it shows something the caption does not describe"}.`, blocker: "source-material" };
  },
  howToPass: "The image shows the feature or moment the caption talks about (a caption about Shorts from live streams shows that flow, not an unrelated screen).",
  manualFix: "Pick a gallery image of the feature the caption names, or rewrite the caption to describe the image.",
  ladder: [
    { label: "Pick a gallery image that matches the caption", directives: [{ kind: "image", set: { source: "gallery", avoid: "caption-mismatch" } }], blocker: "missing-asset" },
    { label: "Rewrite the caption to describe what the image shows", directives: [{ kind: "text", set: { rewrite: "match-image" } }], blocker: "missing-generator-option" },
    { label: "Make a new image for the caption", directives: [{ kind: "image", set: { source: "generate" } }], blocker: "missing-generator-option" }
  ]
};
var CONTENT_PREFLIGHT_CHECKS = [
  hashtagDuplicatesCheck,
  bannedWordsCheck,
  emojiPolicyCheck,
  productFactsCheck,
  currentUiCheck,
  imageMatchesCaptionCheck
];

// src/pavilion-marketing-ban.ts
var PAVILION_MARKETING_BANNED_TERMS = [
  "Stone Hill",
  "SHMS",
  "shmspto.org",
  "shmspto",
  "Spring Hill",
  "Panthers",
  "The Cove",
  "Bank of America",
  "Riverside",
  "The Perch",
  "Fairhaven",
  "Cove Digital Card"
];
var ESCAPE = /[.*+?^${}()|[\]\\]/g;
function termPattern(term) {
  return term.replace(ESCAPE, "\\$&").replace(/\s+/g, "\\s+");
}
var PAVILION_MARKETING_BANNED_RE = new RegExp(
  PAVILION_MARKETING_BANNED_TERMS.map(termPattern).join("|"),
  "i"
);
var PAVILION_DEMO_CAPTURE_RE = /\/gallery\/features\/(?:client-staff-[a-z-]+|member-hub)\.png/i;
var PAVILION_INTERNAL_CAPTURE_RE = /\/gallery\/features\/staff-pavilion-(?:home|social|customers|seo)\.png/i;
var PAVILION_APPROVED_SHMS_CAPTURE_RE = /\/gallery\/features\/shms-staff-(?:events|faq|fundraising)\.png/gi;
function findBannedPavilionMarketingTerms(text2) {
  const raw = String(text2 || "").replace(PAVILION_APPROVED_SHMS_CAPTURE_RE, " ");
  if (!raw.trim()) return [];
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  const demo = PAVILION_DEMO_CAPTURE_RE.exec(raw);
  if (demo) {
    seen.add("riverside");
    hits.push({ term: "Riverside", excerpt: demo[0] });
  }
  const internal = PAVILION_INTERNAL_CAPTURE_RE.exec(raw);
  if (internal) {
    seen.add("shms");
    hits.push({ term: "SHMS", excerpt: internal[0] });
  }
  for (const term of PAVILION_MARKETING_BANNED_TERMS) {
    const re = new RegExp(termPattern(term), "ig");
    const match = re.exec(raw);
    if (!match) continue;
    const key = term.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const start = Math.max(0, match.index - 24);
    const excerpt = raw.slice(start, match.index + match[0].length + 24).replace(/\s+/g, " ").trim();
    hits.push({ term, excerpt });
  }
  return hits;
}
function isBannedPavilionMarketingSource(text2) {
  return findBannedPavilionMarketingTerms(text2).length > 0;
}
function isPavilionDemoTenantHost(urlOrHost) {
  const raw = String(urlOrHost || "").trim().toLowerCase();
  if (!raw) return false;
  try {
    const host = raw.includes("://") ? new URL(raw).hostname : raw.split("/")[0];
    return host === "demo.onpavilion.com";
  } catch (e) {
    return /(?:^|\.)demo\.onpavilion\.com(?:[:/]|$)/i.test(raw);
  }
}

// src/video/shorts-pace.ts
var SHORT_SCRIPT_WORDS = { min: 70, max: 110 };
var SHORT_TARGET_SECONDS = { min: 30, max: 45 };
var SHORT_MIN_SECONDS = 25;
var SHORT_MAX_WORDS_PER_SECOND = 2.8;
var NATURAL_WORDS_PER_SECOND = 2.5;
var SHORT_MIN_SCENE_SECONDS = 1.5;
var SHORT_MAX_SECONDS = 60;
var SHORT_VOICE_CHARS = { min: 450, max: 650 };
function countScriptWords(text2) {
  const t = String(text2 || "").trim();
  return t ? t.split(/\s+/).filter(Boolean).length : 0;
}
function estimateSpokenSeconds(wordsOrText, wordsPerSecond = NATURAL_WORDS_PER_SECOND) {
  const words3 = typeof wordsOrText === "number" ? wordsOrText : countScriptWords(wordsOrText);
  if (!Number.isFinite(words3) || words3 <= 0 || wordsPerSecond <= 0) return 0;
  return Math.round(words3 / wordsPerSecond * 10) / 10;
}
var SHORT_SCRIPT_HOW_TO_PASS = `A Short's voiceover is ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} spoken words (about ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} seconds at the voice's natural speed), with scenes planned to fill that time. Rewrite or lengthen the script, then make the video again.`;
function shortScriptGate(script) {
  const text2 = String(script || "").trim();
  const words3 = countScriptWords(text2);
  const estimatedSeconds = estimateSpokenSeconds(words3);
  const problems = [];
  let needs = null;
  if (!words3) {
    problems.push("The Short has no voiceover script.");
    needs = "lengthen";
  } else if (words3 < SHORT_SCRIPT_WORDS.min) {
    problems.push(
      `The script is ${words3} words (about ${estimatedSeconds}s at a natural pace). A Short needs ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words so it runs ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max}s without rushing.`
    );
    needs = "lengthen";
  } else if (words3 > SHORT_SCRIPT_WORDS.max) {
    problems.push(
      `The script is ${words3} words (about ${estimatedSeconds}s). A Short carries at most ${SHORT_SCRIPT_WORDS.max} words; more would have to be rushed or run past ${SHORT_TARGET_SECONDS.max}s.`
    );
    needs = "shorten";
  }
  if (!problems.length && estimatedSeconds < SHORT_MIN_SECONDS) {
    problems.push(`The script runs about ${estimatedSeconds}s; a Short runs ${SHORT_MIN_SECONDS}s or more.`);
    needs = "lengthen";
  }
  return { ok: problems.length === 0, words: words3, chars: text2.length, estimatedSeconds, needs, problems, howToPass: SHORT_SCRIPT_HOW_TO_PASS };
}
function isShortVideo(input) {
  if (input.aspectRatio === "9:16") return true;
  if (input.aspectRatio === "16:9") return false;
  if (input.videoForm === "short") return true;
  if (input.videoForm === "long") return false;
  const f = String(input.format || "").toLowerCase();
  if (f === "short" || f === "reel" || f === "story") return true;
  if (f === "long") return false;
  if (f === "video") return String(input.channel || "").toLowerCase() !== "youtube";
  return false;
}
var round = (n, d2 = 2) => Math.round(n * 10 ** d2) / 10 ** d2;
function paceOverLimitText(wps, limit = SHORT_MAX_WORDS_PER_SECOND) {
  for (let d2 = 2; d2 <= 4; d2++) {
    const text2 = wps.toFixed(d2);
    if (Number(text2) > limit) return { text: text2, value: Number(text2) };
  }
  return { text: `just over ${limit}`, value: Math.ceil(wps * 1e4) / 1e4 };
}
function shortPaceVerdict(input) {
  const dur = typeof input.durationSec === "number" && Number.isFinite(input.durationSec) && input.durationSec > 0 ? input.durationSec : null;
  const vo = typeof input.voiceoverSec === "number" && Number.isFinite(input.voiceoverSec) && input.voiceoverSec > 0 ? input.voiceoverSec : null;
  const words3 = typeof input.words === "number" && Number.isFinite(input.words) && input.words > 0 ? input.words : null;
  const scene = typeof input.minSceneSec === "number" && Number.isFinite(input.minSceneSec) && input.minSceneSec > 0 ? input.minSceneSec : null;
  const out = { duration: null, pace: null, scene: null };
  if (dur != null) {
    const ok = dur >= SHORT_MIN_SECONDS;
    out.duration = { ok, measured: round(dur, 1), limit: SHORT_MIN_SECONDS, reason: ok ? "OK" : `The Short is ${dur.toFixed(1)}s; a Short runs ${SHORT_MIN_SECONDS}s or more (aim ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max}s).` };
  }
  const spoken = vo != null ? vo : dur;
  if (words3 != null && spoken != null) {
    const wps = words3 / spoken;
    const ok = wps <= SHORT_MAX_WORDS_PER_SECOND;
    const over = ok ? null : paceOverLimitText(wps);
    out.pace = {
      ok,
      measured: over ? over.value : Math.min(round(wps), SHORT_MAX_WORDS_PER_SECOND),
      limit: SHORT_MAX_WORDS_PER_SECOND,
      reason: over ? `The voice speaks ${words3} words in ${spoken.toFixed(2)}s (${over.text} words a second); the limit is ${SHORT_MAX_WORDS_PER_SECOND}.` : "OK"
    };
  }
  if (scene != null) {
    const ok = scene >= SHORT_MIN_SCENE_SECONDS;
    out.scene = { ok, measured: round(scene), limit: SHORT_MIN_SCENE_SECONDS, reason: ok ? "OK" : `A scene lasts only ${scene.toFixed(2)}s; every scene stays on screen ${SHORT_MIN_SCENE_SECONDS}s or more.` };
  }
  return out;
}
function voiceoverScriptOf(aiMeta) {
  var _a2, _b;
  const m = aiMeta || {};
  const obj = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : void 0;
  const post = obj(m.post);
  const candidates = [obj(m.storyboard), obj(post == null ? void 0 : post.storyboard), obj((_a2 = obj(post == null ? void 0 : post.visual)) == null ? void 0 : _a2.storyboard), obj((_b = obj(m.visual)) == null ? void 0 : _b.storyboard)];
  for (const sb of candidates) {
    const vo = typeof (sb == null ? void 0 : sb.voiceover) === "string" ? sb.voiceover.trim() : "";
    if (vo) return vo;
  }
  return typeof m.voiceover === "string" ? m.voiceover.trim() : "";
}
var SHORT_SCRIPT_RETRY_STEPS = [
  { step: 1, label: "Lengthen the script to 85 to 100 words (same idea, more detail and a fuller example)", mode: "lengthen", minWords: 85, maxWords: 100 },
  { step: 2, label: "Plan more scenes and write 90 to 110 words to fill them, natural voice speed", mode: "more-scenes", minWords: 90, maxWords: 110 },
  { step: 3, label: "Rewrite the script from a fresh angle at 80 to 100 words", mode: "fresh-angle", minWords: 80, maxWords: 100 }
];
function shortScriptFits(script, step3) {
  var _a2;
  const w = countScriptWords(script);
  const min = Math.max(SHORT_SCRIPT_WORDS.min, (_a2 = step3 == null ? void 0 : step3.minWords) != null ? _a2 : SHORT_SCRIPT_WORDS.min);
  return w >= Math.min(min, SHORT_SCRIPT_WORDS.max) && w <= SHORT_SCRIPT_WORDS.max;
}

// src/preflight/apply.ts
async function fetchThumbnail(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(2e4) });
  if (!res.ok) throw new Error(`Thumbnail could not be read (HTTP ${res.status}).`);
  return new Uint8Array(await res.arrayBuffer());
}
function truncateAtWord(text2, max) {
  const t = String(text2 || "").replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max + 1);
  const at = cut.lastIndexOf(" ");
  const base = (at > max * 0.5 ? cut.slice(0, at) : t.slice(0, max)).trim();
  return base.replace(/[\s,;:\-–—|/]+$/, "").trim();
}
function youtubeTitleFromCaption(caption, max = 70) {
  var _a2;
  const first = String(caption || "").split("\n").map((l) => l.trim()).find((l) => stripHashtags(l)) || "";
  const line = stripHashtags(first);
  const sentence = ((_a2 = line.match(/^.+?[.!?…](?=\s|$)/u)) == null ? void 0 : _a2[0]) || line;
  return truncateAtWord(sentence, max).replace(/[\s.!?…]+$/u, "").trim();
}
function socialCodeFixBodyProblem(channel, before, after, opts = {}) {
  const ch2 = socialChannelOf(channel) || channel;
  const rule = SOCIAL_CHANNEL_RULES[ch2];
  const label = (rule == null ? void 0 : rule.label) || channel;
  const b = String(before || "");
  const a = String(after || "");
  const tags = (t) => new Set((stripHashtagsOff(t).match(/[#＃][\p{L}\p{N}_]+/gu) || []).map((x) => x.slice(1).toLowerCase()));
  const overMax = Boolean((rule == null ? void 0 : rule.captionMax) && b.length > rule.captionMax);
  if (ch2 !== "google_business" && !opts.allowSentenceDrops && !overMax) {
    const kept = tags(a);
    const dropped = [...tags(b)].filter((t) => !kept.has(t));
    if (dropped.length) return `The code fix dropped hashtags ${dropped.map((t) => `#${t}`).join(" ")}, and ${label} allows hashtags.`;
  }
  if (a.length >= b.length || opts.allowSentenceDrops) return null;
  const base = ch2 === "google_business" ? stripHashtags(b) : b;
  const max = rule == null ? void 0 : rule.captionMax;
  if (max && base.length > max) {
    if (a.length >= max - 40) return null;
    return `The code fix cut the body to ${a.length} characters; ${label} only needs it at ${max} or fewer.`;
  }
  if (a === base) return null;
  return `The code fix shortened the body from ${b.length} to ${a.length} characters, and it was within ${label}'s limit${max ? ` of ${max}` : ""}.`;
}
function stripHashtagsOff(text2) {
  return String(text2 || "").split(/(https?:\/\/\S+)/g).filter((part) => !/^https?:\/\//.test(part)).join(" ");
}
function stripHashtags(text2) {
  return String(text2 || "").split(/(https?:\/\/\S+)/g).map((part) => /^https?:\/\//.test(part) ? part : part.replace(/(^|\s)[#＃][\p{L}\p{N}_]+/gu, "$1")).join("").replace(/[ \t]{2,}/g, " ").replace(/[ \t]+\n/g, "\n").trim();
}
function dropBannedSentences(text2) {
  return String(text2 || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).filter((s) => !findBannedPavilionMarketingTerms(s).length).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}
function nextFreeDay(post, siblings, startDays, timeZone = "America/New_York", notBefore = Number.NEGATIVE_INFINITY) {
  const t = Date.parse(String(post.scheduledAt || ""));
  if (!Number.isFinite(t)) return null;
  const ch2 = socialChannelOf(post.channel) || post.channel;
  const rows = siblings.map((s) => __spreadProps(__spreadValues({}, s), { channel: socialChannelOf(s.channel) || s.channel }));
  const taken = socialChannelDaysTaken(rows, { id: post.id, channel: ch2 }, { timeZone });
  for (let d2 = startDays; d2 < startDays + 60; d2++) {
    const next = t + d2 * 864e5;
    if (next <= notBefore) continue;
    if (!taken.has(socialSlotDayKey(new Date(next), timeZone))) return new Date(next).toISOString();
  }
  return null;
}
function postScriptWords(post) {
  const m = post.aiMeta || {};
  const script = typeof m.voiceoverScript === "string" && m.voiceoverScript.trim() ? m.voiceoverScript : voiceoverScriptOf(m);
  return countScriptWords(script) || (Number(m.voiceoverWords) > 0 ? Number(m.voiceoverWords) : 0);
}
function revoiceRefusal(d2, post) {
  if (d2.kind !== "video" || d2.set.revoice !== "script-out-of-band") return null;
  const words3 = postScriptWords(post);
  if (!words3 || words3 < SHORT_SCRIPT_WORDS.min || words3 > SHORT_SCRIPT_WORDS.max) return null;
  return {
    directive: d2,
    reason: `The script is ${words3} words, inside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max}, so the words are not the problem: no rewrite and no new voice call.`,
    blocker: "source-material"
  };
}
function socialDirectiveSupport(d2, hooks = {}, post) {
  const s = d2.set;
  if (post) {
    const refused = revoiceRefusal(d2, post);
    if (refused) return refused;
  }
  const need = (has, what) => has ? null : nohook(d2, what);
  switch (d2.kind) {
    case "text":
      if (s.titleTruncate === "word" || s.stripHashtags || s.trimToChannelMax || s.dropOffBrandSentences || s.dropBannedSentences || s.restoreBody) return null;
      if (s.dedupeHashtags || s.stripEmoji || s.dropBannedWordSentences || s.dropComingSoonSentences) return null;
      return need(hooks.rewriteText, "copy rewrite (Write with limits)");
    case "link":
    case "schedule":
      return null;
    case "post":
      return null;
    case "video":
      if (s.promote || s.reupload) return need(hooks.promoteMedia, s.reupload ? "media re-upload" : "move-to-approved-path");
      if (s.uniqueFile) return need(hooks.copyVideo, "copy-video-to-its-own-file");
      return need(hooks.renderVideo, "Make video");
    case "image":
      if (s.source === "gallery") return need(hooks.pickGalleryImage, "gallery pick");
      if (s.source === "generate") return need(hooks.generateImage, "new image");
      if (s.addCaption) return need(hooks.addCaption, "Add caption");
      if (s.refit) return need(hooks.refitImage, "Refit to platform canvas");
      return null;
    case "publish":
      if (s.hold) return null;
      return need(hooks.readBackPublish, s.readBack === "channel-search" ? "channel search" : "publish read-back");
    case "thumbnail":
      return need(hooks.fixThumbnail || hooks.storeThumbnail, "thumbnail store (storeThumbnail) for the recompress / resize ladder");
    default:
      return null;
  }
}
var VIDEO_FILE = /\.(mp4|mov|m4v|webm)(\?|#|$)/i;
var VIDEO_FORMATS = /* @__PURE__ */ new Set(["video", "short", "reel", "story"]);
function formatMediaMisfit(post, format) {
  var _a2;
  const ch2 = socialChannelOf(post.channel) || post.channel;
  const label = ((_a2 = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _a2.label) || String(post.channel);
  if (VIDEO_FORMATS.has(format)) return "";
  const hasVideo = Boolean(String(post.videoUrl || "").trim()) || (post.imageUrls || []).some((u) => VIDEO_FILE.test(String(u)));
  if (hasVideo) return `The attached video does not fit a ${label} ${format} post (text and an image). Attach an image instead, then run preflight again.`;
  return "";
}
var nohook = (directive, what) => ({
  directive,
  reason: `This desk has no ${what} option wired for preflight retries.`,
  blocker: "missing-generator-option"
});
async function applySocialDirectives(input, directives, hooks = {}, opts = {}) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w;
  let post = __spreadProps(__spreadValues({}, input.post), { imageUrls: [...input.post.imageUrls || []] });
  const unsupported2 = [];
  const applied = [];
  const facts = {};
  const merge = (p) => {
    if (p) post = __spreadProps(__spreadValues(__spreadValues({}, post), p), { imageUrls: p.imageUrls ? [...p.imageUrls] : post.imageUrls });
  };
  const ch2 = socialChannelOf(post.channel) || post.channel;
  const videoSet = {};
  const videoDirs = [];
  for (const d2 of directives) {
    const s = d2.set;
    if (d2.kind === "text") {
      if (s.titleTruncate === "word") {
        const max = Number(s.titleMax) || 70;
        if (post.title) {
          post.title = truncateAtWord(post.title, max);
          applied.push("title truncated at a word boundary");
        } else {
          const derived = youtubeTitleFromCaption(post.caption, max);
          if (!derived) {
            unsupported2.push({ directive: d2, reason: "The post has no title and no caption sentence to take one from. Add a title.", blocker: "source-material" });
            continue;
          }
          post.title = derived;
          applied.push("title set from the caption's first sentence (caption unchanged)");
        }
      } else if (s.restoreBody) {
        const stored = (_a2 = input.facts) == null ? void 0 : _a2.storedBody;
        if (typeof stored !== "string") {
          unsupported2.push({ directive: d2, reason: "The desk did not pass the stored body.", blocker: "channel-or-brand-rule" });
          continue;
        }
        post.caption = stored;
        applied.push("stored body put back");
      } else if (s.stripHashtags || s.trimToChannelMax) {
        let next = post.caption;
        if (s.stripHashtags && ch2 === "google_business") next = stripHashtags(next);
        const max = (_b = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _b.captionMax;
        if (s.trimToChannelMax && max && next.length > max) next = truncateAtWord(next, max);
        if (next === post.caption) {
          unsupported2.push({
            directive: d2,
            reason: `Nothing to strip or trim: ${((_c = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _c.label) || ch2} allows hashtags and the caption is within its limit.`,
            blocker: "channel-or-brand-rule"
          });
          continue;
        }
        const problem = socialCodeFixBodyProblem(ch2, post.caption, next);
        if (problem) {
          unsupported2.push({ directive: d2, reason: problem, blocker: "channel-or-brand-rule" });
          continue;
        }
        post.caption = next;
        applied.push(ch2 === "google_business" && s.stripHashtags ? "hashtags stripped (Google Business)" : `caption trimmed to the ${max}-character limit`);
      } else if (s.dropOffBrandSentences) {
        const rules = { brandKey: (_d = input.brand) == null ? void 0 : _d.brandKey, ownTerms: (_e = input.brand) == null ? void 0 : _e.brandOwnTerms, otherBrands: (_f = input.brand) == null ? void 0 : _f.brandOtherBrands };
        post.caption = dropOffBrandSentences(post.caption, rules);
        facts.sentenceDropApplied = true;
        if (post.title && findOffBrandTerms(post.title, rules).length) post.title = "";
        applied.push("sentences with another brand's terms dropped");
      } else if (s.dedupeHashtags) {
        const next = dedupeHashtags(post.caption);
        if (next === post.caption) {
          unsupported2.push({ directive: d2, reason: "No repeated hashtag to remove in code.", blocker: "source-material" });
          continue;
        }
        post.caption = next;
        applied.push("repeated hashtags removed (one block kept)");
      } else if (s.stripEmoji) {
        const before = post.caption;
        post.caption = stripEmoji(post.caption);
        if (post.title && findEmoji(post.title).length) post.title = stripEmoji(post.title);
        if (post.caption === before) {
          unsupported2.push({ directive: d2, reason: "No emoji to strip in the caption.", blocker: "source-material" });
          continue;
        }
        facts.sentenceDropApplied = true;
        applied.push("emoji stripped");
      } else if (s.dropBannedWordSentences) {
        const words3 = ((_g = input.brand) == null ? void 0 : _g.bannedWords) || [];
        const has = (t) => findBannedWords(t, words3).length > 0;
        post.caption = dropSentencesWith(post.caption, has);
        if (post.title && has(post.title)) post.title = "";
        facts.sentenceDropApplied = true;
        applied.push("sentences and hashtags with banned words dropped");
      } else if (s.dropComingSoonSentences) {
        const claims = ((_h = input.brand) == null ? void 0 : _h.comingSoonClaims) || [];
        const has = (t) => findComingSoonClaims(t, claims).length > 0;
        post.caption = dropSentencesWith(post.caption, has);
        if (post.title && has(post.title)) post.title = "";
        facts.sentenceDropApplied = true;
        applied.push("sentences promoting coming-soon features dropped");
      } else if (s.dropBannedSentences) {
        post.caption = dropBannedSentences(post.caption);
        facts.sentenceDropApplied = true;
        if (post.title && findBannedPavilionMarketingTerms(post.title).length) post.title = "";
        applied.push("sentences with banned names dropped");
      } else if (hooks.rewriteText) {
        const text2 = `${post.caption}
${post.title || ""}`;
        const avoidTerms = s.rewrite === "avoid-banned-terms" ? findBannedPavilionMarketingTerms(text2).map((h) => h.term) : s.rewrite === "avoid-banned-words" ? findBannedWords(text2, (_i = input.brand) == null ? void 0 : _i.bannedWords).map((h) => h.term) : s.rewrite === "live-features-only" ? findComingSoonClaims(text2, (_j = input.brand) == null ? void 0 : _j.comingSoonClaims).map((h) => h.feature) : s.rewrite === "brand-fit" || s.rewrite === "brand-fresh" ? findOffBrandTerms(text2, { brandKey: (_k = input.brand) == null ? void 0 : _k.brandKey, ownTerms: (_l = input.brand) == null ? void 0 : _l.brandOwnTerms, otherBrands: (_m = input.brand) == null ? void 0 : _m.brandOtherBrands }).map((h) => h.term) : void 0;
        merge(
          await hooks.rewriteText(post, {
            field: s.field === "title" ? "title" : s.field === "caption" ? "caption" : void 0,
            titleMax: typeof s.titleMax === "number" ? s.titleMax : void 0,
            titleTemplate: typeof s.titleTemplate === "string" ? s.titleTemplate : void 0,
            rewrite: typeof s.rewrite === "string" ? s.rewrite : void 0,
            avoidTerms
          })
        );
        applied.push("copy regenerated");
      } else unsupported2.push(nohook(d2, "copy rewrite (Write with limits)"));
    } else if (d2.kind === "link") {
      const link = String(post.linkUrl || "").trim();
      if (s.drop) {
        post.linkUrl = "";
        applied.push("link dropped");
        continue;
      }
      let target = link;
      if (s.replace === "brand-home") {
        if (!((_n = input.brand) == null ? void 0 : _n.homeUrl)) {
          unsupported2.push({ directive: d2, reason: "No brand home page is set for this desk.", blocker: "missing-asset" });
          continue;
        }
        target = input.brand.homeUrl;
      }
      if (s.addUtm && target) {
        target = withSocialUtm(target, { channel: ch2, campaign: ((_o = input.brand) == null ? void 0 : _o.utmCampaign) || "staff", content: post.id });
      }
      post.linkUrl = target;
      applied.push("link tagged");
    } else if (d2.kind === "schedule") {
      const tz = ((_p = input.brand) == null ? void 0 : _p.timeZone) || "America/New_York";
      if (s.clear) {
        post.scheduledAt = null;
        applied.push("time cleared");
      } else {
        const at = nextFreeDay(post, input.siblings || [], s.shift === "next-free-week" ? 7 : 1, tz, opts.now);
        if (!at) unsupported2.push({ directive: d2, reason: "No free day for this channel in the next 60 days.", blocker: "channel-or-brand-rule" });
        else {
          post.scheduledAt = at;
          applied.push(`moved to ${at.slice(0, 10)}`);
        }
      }
    } else if (d2.kind === "post") {
      if (s.format === "channel-default") {
        if (hooks.conformFormat) {
          const r = await hooks.conformFormat(post);
          if (r && "unsupported" in r && typeof r.unsupported === "string") {
            unsupported2.push({ directive: d2, reason: r.unsupported, blocker: (_q = r.blocker) != null ? _q : "missing-asset" });
            continue;
          }
          merge(r);
          applied.push("format converted");
        } else {
          const fmt = (_s = (_r = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _r.formats) == null ? void 0 : _s[0];
          if ((_u = (_t = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _t.formats) == null ? void 0 : _u.includes(post.format)) {
            unsupported2.push({ directive: d2, reason: `The post is already in a format ${SOCIAL_CHANNEL_RULES[ch2].label} takes, so a format change cannot fix it.`, blocker: "channel-or-brand-rule" });
            continue;
          }
          const misfit = fmt && fmt !== post.format ? formatMediaMisfit(post, fmt) : "";
          if (misfit) unsupported2.push({ directive: d2, reason: misfit, blocker: "missing-asset" });
          else if (fmt && fmt !== post.format) {
            post.format = fmt;
            applied.push(`format converted to ${fmt}`);
          } else unsupported2.push({ directive: d2, reason: "The post is already in the channel default format.", blocker: "channel-or-brand-rule" });
        }
      } else if (hooks.retarget) merge(await hooks.retarget(post, String(s.retarget || s.hold || "")));
      else unsupported2.push({ directive: d2, reason: "Moving a post to another channel needs an operator (a channel or brand rule).", blocker: "channel-or-brand-rule" });
    } else if (d2.kind === "video") {
      if (s.promote || s.reupload) {
        if (hooks.promoteMedia) merge(await hooks.promoteMedia(post, s.reupload ? "reupload" : "approved"));
        else unsupported2.push(nohook(d2, s.reupload ? "media re-upload" : "move-to-approved-path"));
      } else if (s.uniqueFile) {
        if (hooks.copyVideo) merge(await hooks.copyVideo(post));
        else unsupported2.push(nohook(d2, "copy-video-to-its-own-file"));
      } else {
        const refused = revoiceRefusal(d2, post);
        if (refused) {
          unsupported2.push(refused);
          continue;
        }
        Object.assign(videoSet, s);
        videoDirs.push(d2);
      }
    } else if (d2.kind === "image") {
      if (s.source === "gallery") {
        if (hooks.pickGalleryImage) merge(await hooks.pickGalleryImage(post, { exactSize: s.exactSize === true, avoid: typeof s.avoid === "string" ? s.avoid : void 0 }));
        else unsupported2.push(nohook(d2, "gallery pick"));
      } else if (s.source === "generate") {
        if (hooks.generateImage) merge(await hooks.generateImage(post, { exactSize: s.exactSize === true, addCaption: s.addCaption === true }));
        else unsupported2.push({ directive: d2, reason: "Generating a new image is off for this desk.", blocker: "missing-generator-option" });
      } else if (s.addCaption) {
        if (s.refit && hooks.refitImage) merge(await hooks.refitImage(post, "canvas"));
        if (hooks.addCaption) merge(await hooks.addCaption(post, { refit: s.refit === "canvas" }));
        else unsupported2.push(nohook(d2, "Add caption"));
      } else if (s.refit) {
        if (hooks.refitImage) merge(await hooks.refitImage(post, s.refit === "framed" ? "framed" : "canvas"));
        else unsupported2.push(nohook(d2, "Refit to platform canvas"));
      } else if (s.drop === "unconfirmed") {
        unsupported2.push({ directive: d2, reason: "A person confirms the suggested image or picks one from the gallery (Confirm or Gallery on the post).", blocker: "missing-asset" });
      } else unsupported2.push(nohook(d2, `image ${JSON.stringify(s)}`));
    } else if (d2.kind === "publish") {
      if (s.hold) {
        unsupported2.push({ directive: d2, reason: "Held as Not verified: a person checks the channel (sending again could post twice).", blocker: "account-or-connection" });
      } else if (hooks.readBackPublish) {
        const patch = await hooks.readBackPublish(post, s.readBack === "channel-search" ? "channel-search" : "platform");
        merge(patch);
        const proof = (_v = patch == null ? void 0 : patch.aiMeta) == null ? void 0 : _v.publishProof;
        if (proof) facts.publishProof = proof;
        applied.push(s.readBack === "channel-search" ? "searched the channel for the post" : "read the post back from the platform");
      } else unsupported2.push(nohook(d2, s.readBack === "channel-search" ? "channel search" : "publish read-back"));
    } else if (d2.kind === "thumbnail") {
      const step3 = [1, 2, 3].includes(Number(s.step)) ? Number(s.step) : null;
      const thumbUrl = typeof ((_w = post.aiMeta) == null ? void 0 : _w.thumbnailUrl) === "string" ? String(post.aiMeta.thumbnailUrl) : "";
      if (hooks.fixThumbnail) {
        merge(
          await hooks.fixThumbnail(post, {
            step: step3 != null ? step3 : void 0,
            quality: typeof s.quality === "number" ? s.quality : void 0,
            resize: typeof s.resize === "string" ? s.resize : void 0,
            source: typeof s.source === "string" ? s.source : void 0,
            aggressive: s.aggressive === true
          })
        );
        applied.push(`thumbnail fixed by the desk (step ${step3 != null ? step3 : "?"})`);
      } else if (!hooks.storeThumbnail || !step3) {
        unsupported2.push(nohook(d2, "thumbnail store (storeThumbnail) for the recompress / resize ladder"));
      } else if (!thumbUrl) {
        unsupported2.push({ directive: d2, reason: "The post has no thumbnail URL to re-encode.", blocker: "missing-asset" });
      } else {
        const src = hooks.loadThumbnail ? await hooks.loadThumbnail(post, thumbUrl) : await fetchThumbnail(thumbUrl);
        let out;
        try {
          out = await remediateYouTubeThumbnail(src, step3, { sharp: hooks.thumbnailEncoder });
        } catch (err) {
          unsupported2.push({ directive: d2, reason: err instanceof Error ? err.message : "Thumbnail re-encode failed.", blocker: "missing-generator-option" });
          continue;
        }
        merge(await hooks.storeThumbnail(post, { bytes: out.bytes, contentType: out.contentType, note: out.note }));
        facts.thumbnailBytes = out.bytes.byteLength;
        applied.push(out.note);
      }
    }
  }
  if (videoDirs.length) {
    if (!hooks.renderVideo) {
      for (const d2 of videoDirs) unsupported2.push(nohook(d2, "Make video"));
    } else {
      const motion = {};
      if (typeof videoSet.supersample === "number") motion.supersample = videoSet.supersample;
      if (videoSet.kenBurns === "off") motion.mode = "gentle";
      if (videoSet.motion === "static") motion.mode = "static";
      const scriptMode = String(videoSet.script || "");
      const modes = ["lengthen", "more-scenes", "fresh-angle", "pauses"];
      const mode = modes.find((m) => m === scriptMode);
      const script = mode ? { mode, minWords: Number(videoSet.minWords) || 70, maxWords: Number(videoSet.maxWords) || 110 } : void 0;
      merge(
        await hooks.renderVideo(post, __spreadValues(__spreadValues(__spreadValues(__spreadValues({
          motion: Object.keys(motion).length ? motion : void 0,
          seed: videoSet.seed ? `${post.id}:${Date.now()}` : void 0,
          freshScript: videoSet.regenerate === "script"
        }, script ? { script } : {}), videoSet.voiceSpeed === "natural" ? { voiceSpeed: "natural" } : {}), videoSet.scenes === "fewer" || videoSet.scenes === "more" ? { scenes: videoSet.scenes } : {}), (videoSet.retime === "pauses" || videoSet.retime === "slower") && videoSet.regenerate !== "script" ? { retime: videoSet.retime } : {}))
      );
      applied.push("video made again");
    }
  }
  return { post, unsupported: unsupported2, applied, facts: Object.keys(facts).length ? facts : void 0 };
}

// src/render-version.ts
var SOCIAL_VIDEO_RENDER_VERSION = 2;
var SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF = "2026-11-29T23:22:27.000Z";
var envOf = () => typeof process !== "undefined" && process.env ? process.env : {};
function currentSocialRenderVersion(env = envOf()) {
  const n = Number(env.SOCIAL_VIDEO_RENDER_VERSION);
  return Number.isInteger(n) && n > 0 ? n : SOCIAL_VIDEO_RENDER_VERSION;
}
function cutoffMs(env) {
  const t = Date.parse(String(env.SOCIAL_VIDEO_RENDER_CUTOFF || SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF));
  return Number.isFinite(t) ? t : Date.parse(SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF);
}
function renderedByDesk(meta) {
  return Boolean(meta && (meta.videoCompositor || meta.videoGeneratedAt || meta.videoRenderVersion != null || meta.videoBeatManifest));
}
function socialRenderVersionOf(meta, env = envOf()) {
  const v = Number(meta == null ? void 0 : meta.videoRenderVersion);
  if (Number.isInteger(v) && v > 0) return v;
  const at = Date.parse(String((meta == null ? void 0 : meta.videoGeneratedAt) || ""));
  if (Number.isFinite(at)) return at >= cutoffMs(env) ? 2 : 1;
  return 1;
}
function socialVideoRenderOutdated(post, env = envOf()) {
  if (!(post == null ? void 0 : post.videoUrl)) return false;
  const meta = post.aiMeta && typeof post.aiMeta === "object" ? post.aiMeta : {};
  if (!renderedByDesk(meta)) return false;
  return socialRenderVersionOf(meta, env) < currentSocialRenderVersion(env);
}

// src/video/retention.ts
var UNAPPROVED_VIDEO_PREFIX = "staff-video/unapproved/";
var UNAPPROVED_VIDEO_RETENTION_MS = 14 * 24 * 60 * 60 * 1e3;
function videoObjectKey(url) {
  const raw = String(url || "").trim();
  if (!raw) return null;
  let path = raw;
  try {
    path = decodeURIComponent(new URL(raw).pathname);
  } catch (e) {
    try {
      path = decodeURIComponent(raw);
    } catch (e2) {
      path = raw;
    }
  }
  const at = path.indexOf("staff-video/");
  if (at < 0) return null;
  const key = path.slice(at).split("?")[0];
  if (key.includes("..")) return null;
  if (!/^staff-video\/(unapproved|approved)\/[a-zA-Z0-9._/-]+$/.test(key)) return null;
  return key;
}

// src/preflight/pace-checks.ts
var pass4 = (reason = "OK") => ({ pass: true, reason });
var skip3 = (reason) => ({ pass: true, skipped: true, reason });
function stampedVideoTiming(post) {
  var _a2, _b;
  if (!String(post.videoUrl || "").trim()) return null;
  const m = post.aiMeta || {};
  const num = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null;
  const durationSec = num(m.videoDurationMs) != null ? num(m.videoDurationMs) / 1e3 : null;
  const script = typeof m.voiceoverScript === "string" && m.voiceoverScript.trim() ? m.voiceoverScript : voiceoverScriptOf(m);
  const words3 = (_a2 = num(m.voiceoverWords)) != null ? _a2 : countScriptWords(script) || null;
  const voiceoverSec = (_b = num(m.voiceoverSeconds)) != null ? _b : num(m.videoVoiceoverSeconds);
  const minSceneSec = num(m.videoMinSceneSec);
  if (durationSec == null && voiceoverSec == null && minSceneSec == null) return null;
  return { durationSec, voiceoverSec, words: words3, minSceneSec };
}
function socialPostIsShort(post) {
  const m = post.aiMeta || {};
  const w = Number(m.videoWidth);
  const h = Number(m.videoHeight);
  if (w > 0 && h > 0) return h > w;
  const aspect2 = typeof m.aspectRatio === "string" ? m.aspectRatio : void 0;
  const form = typeof m.videoForm === "string" ? m.videoForm : void 0;
  return isShortVideo({ aspectRatio: aspect2, videoForm: form, format: post.format, channel: post.channel });
}
function verdictFor(input) {
  var _a2;
  if (!String(input.post.videoUrl || "").trim()) return { skip: "No video." };
  if (!socialPostIsShort(input.post)) return { skip: "Not a Short (long-form keeps its own 60 to 90 s rule)." };
  const t = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming;
  if (!t) return { skip: "Video timing not measured (no render stamp and ffmpeg could not read the file)." };
  return { verdict: shortPaceVerdict({ words: t.words, durationSec: t.durationSec, voiceoverSec: t.voiceoverSec, minSceneSec: t.minSceneSec }) };
}
var [LENGTHEN, MORE_SCENES, FRESH] = SHORT_SCRIPT_RETRY_STEPS;
var REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND = "script-out-of-band";
var scriptSet = (s) => ({ regenerate: "script", script: s.mode, minWords: s.minWords, maxWords: s.maxWords, voiceSpeed: "natural" });
var minDurationCheck = {
  id: "video.min-duration",
  version: 1,
  title: `Short runs ${SHORT_MIN_SECONDS} s or more`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." ? pass4(v.skip) : skip3(v.skip);
    const d2 = v.verdict.duration;
    if (!d2) return skip3("Video length not measured.");
    if (d2.ok) return pass4();
    return { pass: false, measured: (_a2 = d2.measured) != null ? _a2 : 0, limit: d2.limit, reason: d2.reason, blocker: "source-material" };
  },
  howToPass: `The Short runs ${SHORT_MIN_SECONDS} seconds or more, measured on the rendered video (aim ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} s): a ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} word script read at the voice's natural speed, with scenes planned to fill the time.`,
  manualFix: `Rewrite the voiceover to ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words (same idea, a concrete example), then Make video again. Never speed the voice up or pad with silence.`,
  ladder: [
    { label: LENGTHEN.label, directives: [{ kind: "video", set: scriptSet(LENGTHEN) }], blocker: "source-material" },
    { label: MORE_SCENES.label, directives: [{ kind: "video", set: __spreadProps(__spreadValues({}, scriptSet(MORE_SCENES)), { scenes: "more" }) }], blocker: "source-material" },
    { label: FRESH.label, directives: [{ kind: "video", set: scriptSet(FRESH) }], blocker: "source-material" }
  ]
};
var voicePaceCheck = {
  id: "video.voice-pace",
  version: 1,
  title: `Voice pace ${SHORT_MAX_WORDS_PER_SECOND} words a second or slower`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." ? pass4(v.skip) : skip3(v.skip);
    const p = v.verdict.pace;
    if (!p) return skip3("Voiceover words or length not measured.");
    if (p.ok) return pass4();
    return { pass: false, measured: (_a2 = p.measured) != null ? _a2 : 0, limit: p.limit, reason: p.reason, blocker: "source-material" };
  },
  howToPass: `The voice speaks ${SHORT_MAX_WORDS_PER_SECOND} words a second or slower over the measured voiceover: natural voice speed (1.0, no speed-up) and a script that fits the time.`,
  manualFix: `Make video again: the same voice is re-timed with wider pauses (no new voice call). Rewrite the script only when it is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words.`,
  ladder: [
    { label: "Re-time the same voice with wider pauses (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", retime: "pauses", voiceSpeed: "natural" } }], blocker: "source-material" },
    { label: "Re-time the same voice: wider pauses and playback up to 3% slower (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", retime: "slower", voiceSpeed: "natural" } }], blocker: "source-material" },
    {
      label: `Only when the script is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words: rewrite it in short sentences (75 to 90 words) and voice it once`,
      directives: [{ kind: "video", set: { regenerate: "script", script: "pauses", minWords: 75, maxWords: 90, voiceSpeed: "natural", revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND } }],
      blocker: "source-material"
    }
  ]
};
var sceneReadableCheck = {
  id: "video.scene-readable",
  version: 1,
  title: `Every scene ${SHORT_MIN_SCENE_SECONDS} s or longer`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." ? pass4(v.skip) : skip3(v.skip);
    const s = v.verdict.scene;
    if (!s) return skip3("Scene lengths not measured.");
    if (s.ok) return pass4();
    return { pass: false, measured: (_a2 = s.measured) != null ? _a2 : 0, limit: s.limit, reason: s.reason, blocker: "source-material" };
  },
  howToPass: `No scene of the Short is on screen for less than ${SHORT_MIN_SCENE_SECONDS} seconds, so each one can be read.`,
  manualFix: `Make video again with fewer scenes on the same voice (no new voice call). Lengthen the script only when it is under ${SHORT_SCRIPT_WORDS.min} words.`,
  ladder: [
    { label: "Make the video again with fewer, longer scenes on the same voice (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", scenes: "fewer" } }], blocker: "source-material" },
    { label: "Merge short scenes into their neighbours and re-time the same voice (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", scenes: "fewer", retime: "slower" } }], blocker: "source-material" },
    {
      label: `Only when the script is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words: ${LENGTHEN.label.charAt(0).toLowerCase()}${LENGTHEN.label.slice(1)}, voiced once`,
      directives: [{ kind: "video", set: __spreadProps(__spreadValues({}, scriptSet(LENGTHEN)), { revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND }) }],
      blocker: "source-material"
    }
  ]
};
var PACE_PREFLIGHT_CHECKS = [minDurationCheck, voicePaceCheck, sceneReadableCheck];

// src/preflight/checks.ts
var ALL3 = ["post-text", "image", "video"];
var MEDIA = ["image", "video"];
var pass5 = (reason = "OK") => ({ pass: true, reason });
var skip4 = (reason) => ({ pass: true, skipped: true, reason });
function channelOf2(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function isVideoPost(post) {
  var _a2;
  return Boolean((_a2 = post.videoUrl) == null ? void 0 : _a2.trim()) || ["video", "short", "reel"].includes(String(post.format));
}
var FEED_IMAGE_REQUIRED_CHANNELS = ["facebook", "instagram", "linkedin", "google_business"];
function hasMedia(post) {
  return Boolean(String(post.videoUrl || "").trim()) || (post.imageUrls || []).some((u) => String(u || "").trim());
}
function isFeedFormat(format) {
  const f = String(format || "feed").toLowerCase();
  return f === "feed" || f === "carousel" || f === "";
}
function socialDeclaredMediaKind(post, brand = {}) {
  var _a2;
  if (["video", "short", "reel", "long"].includes(String(post.format || "").toLowerCase())) return "video";
  const ch2 = channelOf2(post);
  const textOk = (brand.textOnlyChannels || []).map((c) => c.toLowerCase()).includes(ch2);
  if (textOk) return "post-text";
  if (((_a2 = post.aiMeta) == null ? void 0 : _a2.needsImage) === true) return "image";
  const required = (brand.imageRequiredChannels || FEED_IMAGE_REQUIRED_CHANNELS).map((c) => c.toLowerCase());
  if (isFeedFormat(post.format) && required.includes(ch2)) return "image";
  return "post-text";
}
function socialPreflightKind(post, stage, brand = {}) {
  var _a2;
  if (stage === "draft") return "post-text";
  if (isVideoPost(post)) return "video";
  if ((_a2 = post.imageUrls) == null ? void 0 : _a2.length) return "image";
  if (socialDeclaredMediaKind(post, brand) === "image") return "image";
  return "post-text";
}
function dayIn(iso4, timeZone) {
  const t = Date.parse(iso4);
  if (!Number.isFinite(t)) return "";
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
  } catch (e) {
    return new Date(t).toISOString().slice(0, 10);
  }
}
function asSocialPost(post) {
  const meta = post.aiMeta || {};
  return {
    channel: channelOf2(post),
    format: String(post.format || "feed"),
    caption: String(post.caption || ""),
    title: post.title || void 0,
    linkUrl: post.linkUrl || void 0,
    imageUrls: [...post.imageUrls || []],
    videoUrl: post.videoUrl || void 0,
    thumbnailUrl: typeof meta.thumbnailUrl === "string" ? meta.thumbnailUrl : void 0
  };
}
function youtubeTitleOf(input) {
  var _a2;
  const t = input.post.title || (((_a2 = input.brand) == null ? void 0 : _a2.captionTitle) ? captionTitleLine(input.post.caption) : "");
  return String(t || "").replace(/\s+/g, " ").trim();
}
var channelPolicyCheck = {
  id: "post.channel-policy",
  version: 1,
  title: "Channel publishing rules",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const stage = input.stage === "draft" ? "draft" : "publish";
    const flags = prePublishCheck(asSocialPost(input.post), { stage }).flags.filter(
      (f) => f.message !== "YouTube title is over 70 characters." && !/is not a public https URL/.test(f.message)
    );
    if (!flags.length) return pass5();
    return { pass: false, measured: flags.length, limit: 0, reason: flags.map((f) => f.message).join(" "), blocker: "channel-or-brand-rule" };
  },
  howToPass: "The post meets every publishing rule for its channel and format (media type and count, format, visibility, caption length, no hashtags on Google Business).",
  manualFix: "Open the post, fix the field named in the reason (caption, format or media), then preflight again.",
  ladder: [
    { label: "Rewrite the copy with the channel rules in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "channel-or-brand-rule" },
    { label: "Strip hashtags and trim the caption to the channel maximum", directives: [{ kind: "text", set: { stripHashtags: true, trimToChannelMax: true } }], blocker: "channel-or-brand-rule" },
    { label: "Switch to the channel default format", directives: [{ kind: "post", set: { format: "channel-default" } }], blocker: "channel-or-brand-rule" }
  ]
};
var youtubeTitleCheck = {
  id: "text.youtube-title-length",
  version: 1,
  title: "YouTube title length",
  appliesTo: { kinds: ALL3, channels: ["youtube"] },
  run(input) {
    const title = youtubeTitleOf(input);
    if (!title) return { pass: false, measured: 0, limit: YOUTUBE_TITLE_MAX, reason: "YouTube needs a title.", blocker: "source-material" };
    if (title.length <= YOUTUBE_TITLE_MAX) return pass5();
    return { pass: false, measured: title.length, limit: YOUTUBE_TITLE_MAX, reason: `YouTube title is ${title.length} characters, limit ${YOUTUBE_TITLE_MAX}.` };
  },
  howToPass: `A YouTube title of 1 to ${YOUTUBE_TITLE_MAX} characters.`,
  manualFix: `Edit the title to ${YOUTUBE_TITLE_MAX} characters or fewer, keeping the main keyword first.`,
  ladder: [
    { label: `Regenerate the title with a hard ${YOUTUBE_TITLE_MAX}-character limit in the prompt`, directives: [{ kind: "text", set: { field: "title", titleMax: YOUTUBE_TITLE_MAX } }], blocker: "missing-generator-option" },
    { label: "Use the shorter title template", directives: [{ kind: "text", set: { field: "title", titleTemplate: "short" } }], blocker: "missing-generator-option" },
    { label: "Truncate at a word boundary", directives: [{ kind: "text", set: { field: "title", titleTruncate: "word", titleMax: YOUTUBE_TITLE_MAX } }], blocker: "source-material" }
  ]
};
var linkUtmCheck = {
  id: "link.valid-utm",
  version: 1,
  title: "Link valid with UTM",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const link = String(input.post.linkUrl || "").trim();
    if (!link) return pass5("No link.");
    let u;
    try {
      u = new URL(link);
    } catch (e) {
      return { pass: false, measured: link, limit: "https URL", reason: `The link "${link}" is not a valid URL.`, blocker: "source-material" };
    }
    if (u.protocol !== "https:" || /^(localhost|127\.|10\.|192\.168\.)/.test(u.hostname)) {
      return { pass: false, measured: link, limit: "public https URL", reason: `The link ${link} is not a public https URL.`, blocker: "source-material" };
    }
    if (((_a2 = input.brand) == null ? void 0 : _a2.requireUtm) === true && !u.searchParams.get("utm_source")) {
      return { pass: false, measured: "no utm_source", limit: "utm_source, utm_medium, utm_campaign", reason: "The link has no UTM tags, so clicks are not attributed to this channel.", blocker: "source-material" };
    }
    return pass5();
  },
  howToPass: "Any link is a valid public https URL (UTM tags are added at publish when missing; desks that require them up front need utm_source, utm_medium and utm_campaign).",
  manualFix: "Replace the link with the public page URL and add ?utm_source=<channel>&utm_medium=social&utm_campaign=<campaign>.",
  ladder: [
    { label: "Add UTM tags to the link", directives: [{ kind: "link", set: { addUtm: true } }], blocker: "source-material" },
    { label: "Use the brand home page with UTM tags", directives: [{ kind: "link", set: { replace: "brand-home", addUtm: true } }], blocker: "missing-asset" },
    { label: "Drop the link", directives: [{ kind: "link", set: { drop: true } }], blocker: "channel-or-brand-rule" }
  ]
};
var marketingBanCheck = {
  id: "text.marketing-ban",
  version: 1,
  title: "Banned names (Pavilion marketing ban)",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    if (((_a2 = input.brand) == null ? void 0 : _a2.marketingBan) !== "pavilion") return pass5("No ban list for this brand.");
    const p = input.post;
    const meta = p.aiMeta || {};
    const hay = [p.caption, p.title, p.linkUrl, ...p.imageUrls || [], p.videoUrl, meta.imageSourceUrl, meta.overlayText].filter(Boolean).join("\n");
    const hits = findBannedPavilionMarketingTerms(String(hay));
    if (!hits.length) return pass5();
    return {
      pass: false,
      measured: hits.map((h) => h.term).join(", "),
      limit: "none",
      reason: `Banned name${hits.length > 1 ? "s" : ""} in the post: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "No name from the brand's banned list (customer and demo names) anywhere in the caption, title, link, image or video source.",
  manualFix: "Rewrite the sentence without the name and pick a gallery image that is not a demo or internal capture.",
  ladder: [
    { label: "Rewrite the copy avoiding the banned names", directives: [{ kind: "text", set: { rewrite: "avoid-banned-terms" } }], blocker: "source-material" },
    { label: "Pick another gallery image (no demo or internal captures)", directives: [{ kind: "image", set: { source: "gallery", avoid: "banned-captures" } }], blocker: "missing-asset" },
    { label: "Drop every sentence that names a banned term", directives: [{ kind: "text", set: { dropBannedSentences: true } }], blocker: "source-material" }
  ]
};
var channelAllowedCheck = {
  id: "channel.allowed-for-brand",
  version: 1,
  title: "Channel allowed for this brand",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const allowed = (_a2 = input.brand) == null ? void 0 : _a2.allowedChannels;
    if (!(allowed == null ? void 0 : allowed.length)) return pass5("Every channel allowed.");
    const ch2 = channelOf2(input.post);
    const ok = allowed.some((a) => (socialChannelOf(a) || a.toLowerCase()) === ch2);
    if (ok) return pass5();
    return { pass: false, measured: ch2, limit: allowed.join(", "), reason: `This brand does not post to ${ch2}.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "The post goes to a channel this brand posts to.",
  manualFix: "Cancel this post, or move its copy to a channel the brand uses.",
  ladder: [
    { label: "Move the post to an allowed channel with the same format", directives: [{ kind: "post", set: { retarget: "same-format" } }], blocker: "channel-or-brand-rule" },
    { label: "Move the post to the brand's primary channel", directives: [{ kind: "post", set: { retarget: "brand-primary" } }], blocker: "channel-or-brand-rule" },
    { label: "Hold the post as by-hand only", directives: [{ kind: "post", set: { hold: "by-hand" } }], blocker: "channel-or-brand-rule" }
  ]
};
var onePerDayCheck = {
  id: "schedule.one-per-channel-per-day",
  version: 1,
  title: "One post per channel per day",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const at = input.post.scheduledAt;
    if (!at) return pass5("Not scheduled yet.");
    const tz = ((_a2 = input.brand) == null ? void 0 : _a2.timeZone) || "America/New_York";
    const day = dayIn(at, tz);
    const ch2 = channelOf2(input.post);
    const fmt = String(input.post.format || "");
    const clash = (input.siblings || []).filter(
      (s) => Boolean(socialChannelDayClash([s], { id: input.post.id, channel: ch2, scheduledAt: at }, { timeZone: tz }))
    );
    if (!clash.length) return pass5();
    return { pass: false, measured: clash.length + 1, limit: 1, reason: `${clash.length + 1} ${ch2}${fmt ? ` ${fmt}` : ""} posts on ${day}, limit 1 per channel per day.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "No other scheduled or published post on this channel on the same day (brand time zone).",
  manualFix: "Move this post to an open day on the calendar.",
  ladder: [
    { label: "Move to the next free day", directives: [{ kind: "schedule", set: { shift: "next-free-day" } }], blocker: "channel-or-brand-rule" },
    { label: "Move to the same weekday next week (or the next free day after it)", directives: [{ kind: "schedule", set: { shift: "next-free-week" } }], blocker: "channel-or-brand-rule" },
    { label: "Clear the time so it waits for a slot", directives: [{ kind: "schedule", set: { clear: true } }], blocker: "channel-or-brand-rule" }
  ]
};
function isUnapprovedVideoUrl(url) {
  const key = videoObjectKey(url);
  return Boolean(key && key.startsWith(UNAPPROVED_VIDEO_PREFIX));
}
var publicPathCheck = {
  id: "media.public-path",
  version: 2,
  title: "Media on a public, readable path",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2, _b;
    const urls = [input.post.videoUrl, ...input.post.imageUrls || []].map((u) => String(u || "").trim()).filter(Boolean);
    if (!urls.length) return pass5("No media.");
    for (const url of urls) {
      if (!/^https:\/\//i.test(url)) return { pass: false, measured: url, limit: "https URL", reason: `Media ${url} is not on a public https URL.`, blocker: "missing-asset" };
      const unapproved = isUnapprovedVideoUrl(url);
      if (input.stage === "publish" && unapproved) {
        return { pass: false, measured: url, limit: "staff-video/approved/", reason: "The video still sits under staff-video/unapproved/, which only Staff can read; the platform would get a 401.", blocker: "missing-asset" };
      }
      const status = (_b = (_a2 = input.facts) == null ? void 0 : _a2.mediaStatus) == null ? void 0 : _b[url];
      if (input.stage !== "publish" && unapproved && (status === 401 || status === 403)) continue;
      if (typeof status === "number" && (status < 200 || status >= 400)) {
        return { pass: false, measured: status, limit: "2xx", reason: `Media ${url} answers HTTP ${status}, so the platform cannot fetch it.`, blocker: status === 401 || status === 403 ? "account-or-connection" : "missing-asset" };
      }
    }
    return pass5();
  },
  howToPass: "Every image and video URL is public https and answers 200. A draft render under staff-video/unapproved/ may answer 401 before Approve (Approve moves it to staff-video/approved/); at publish it must be on the approved path and answer 200.",
  manualFix: "Approve the post again (it moves the video to the approved path), or re-upload the file from the Library.",
  ladder: [
    { label: "Move the media to the approved public path", directives: [{ kind: "video", set: { promote: "approved" } }], blocker: "missing-asset" },
    { label: "Re-upload the media to public storage", directives: [{ kind: "video", set: { reupload: "public" } }], blocker: "missing-asset" },
    { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" }
  ]
};
function isMediaContentType(contentType, kind = "any") {
  const t = String(contentType || "").split(";")[0].trim().toLowerCase();
  if (!t) return false;
  if (kind === "image") return t.startsWith("image/");
  if (kind === "video") return t.startsWith("video/") || t === "application/octet-stream";
  return t.startsWith("image/") || t.startsWith("video/") || t === "application/octet-stream";
}
var publicFetchCheck = {
  id: "media.public-fetch",
  version: 1,
  title: "Media fetchable anonymously",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2, _b;
    const video = String(input.post.videoUrl || "").trim();
    const urls = [video, ...input.post.imageUrls || []].map((u) => String(u || "").trim()).filter(Boolean);
    if (!urls.length) return pass5("No media.");
    const status = (_a2 = input.facts) == null ? void 0 : _a2.mediaStatus;
    if (!status) return skip4("Media not fetched.");
    const types = ((_b = input.facts) == null ? void 0 : _b.mediaContentType) || {};
    let measured = 0;
    for (const url of urls) {
      const code = status[url];
      if (typeof code !== "number") continue;
      measured += 1;
      const unapproved = isUnapprovedVideoUrl(url);
      if (input.stage !== "publish" && unapproved && (code === 401 || code === 403)) continue;
      if (code !== 200 && code !== 206) {
        return { pass: false, measured: code, limit: "200 or 206", reason: `Media ${url.slice(0, 160)} answers HTTP ${code} to an anonymous fetch, so Buffer and the networks cannot read it.`, blocker: code === 401 || code === 403 ? "account-or-connection" : "missing-asset" };
      }
      const kind = url === video ? "video" : "image";
      const type = types[url];
      if (type && !isMediaContentType(type, kind)) {
        return { pass: false, measured: type || "(none)", limit: `${kind}/*`, reason: `Media ${url.slice(0, 160)} answers ${type || "no Content-Type"}, not ${kind}/*; the platform would reject it.`, blocker: "missing-asset" };
      }
    }
    return measured ? pass5() : skip4("Media could not be reached (network); re-checked before send.");
  },
  howToPass: "Every image and video URL answers an anonymous GET with 200 or 206 and an image/* or video/* Content-Type (no sign-in, no JSON error body).",
  manualFix: "Approve the render so the public copy exists (staff-video/approved/), or re-upload the file to public storage from the Library.",
  ladder: [
    { label: "Move the media to the approved public path", directives: [{ kind: "video", set: { promote: "approved" } }], blocker: "missing-asset" },
    { label: "Re-upload the media to public storage", directives: [{ kind: "video", set: { reupload: "public" } }], blocker: "missing-asset" },
    { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" }
  ]
};
var imageRequiredForFeedCheck = {
  id: "image.required-for-feed",
  version: 1,
  title: "Feed post carries an image",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    if (input.stage === "draft") return skip4("Media is added after the draft.");
    if (hasMedia(input.post)) return pass5();
    if (socialDeclaredMediaKind(input.post, input.brand) !== "image") return pass5("Text-only is allowed here.");
    const ch2 = channelOf2(input.post);
    const flagged = ((_a2 = input.post.aiMeta) == null ? void 0 : _a2.needsImage) === true;
    return {
      pass: false,
      measured: "no image or video",
      limit: "one image or video",
      reason: `${ch2} feed post has no image or video${flagged ? " (ai_meta.needsImage is set: the image step failed)" : ""}; it would publish text-only.`,
      blocker: "missing-asset"
    };
  },
  howToPass: "The post carries an image (a gallery still, a site screenshot or a new image) or a video. Text-only is allowed only on channels the brand lists in textOnlyChannels.",
  manualFix: "Pick a gallery image on the post (or New image), then preflight again.",
  ladder: [
    { label: "Attach a gallery still at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true } }], blocker: "missing-asset" },
    { label: "Attach a different gallery still (one not used on this channel)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "used-on-channel" } }], blocker: "missing-asset" },
    { label: "Make a new image for the post", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
};
var targetMatchesPostCheck = {
  id: "preflight.target-matches-post",
  version: 1,
  title: "Preflight kind matches the post",
  appliesTo: { kinds: ALL3 },
  run(input) {
    if (input.stage === "draft") return skip4("Media is added after the draft.");
    const declared = socialDeclaredMediaKind(input.post, input.brand);
    const carried = String(input.post.videoUrl || "").trim() ? "video" : (input.post.imageUrls || []).some((u) => String(u || "").trim()) ? "image" : "post-text";
    if (declared === "post-text" || declared === carried) return pass5();
    if (declared === "image" && carried === "video") return pass5();
    return { pass: false, measured: carried, limit: declared, reason: `The post is a ${declared} post but carries ${carried === "post-text" ? "text only" : `a ${carried}`}.`, blocker: "missing-asset" };
  },
  howToPass: "A video post carries its video; an image post carries its image.",
  manualFix: "Attach the missing image or Make video on the post, then preflight again.",
  ladder: [
    { label: "Attach a gallery still at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true } }], blocker: "missing-asset" },
    { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" },
    { label: "Make a new image for the post", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
};
var sharedVideoCheck = {
  id: "video.not-shared-same-channel",
  version: 1,
  title: "No video file shared by two posts on one channel",
  appliesTo: { kinds: ["video"] },
  run(input) {
    const url = String(input.post.videoUrl || "").trim();
    if (!url) return pass5("No video.");
    const ch2 = channelOf2(input.post);
    const twins = (input.siblings || []).filter(
      (s) => s.id !== input.post.id && s.status !== "cancelled" && (socialChannelOf(s.channel) || s.channel) === ch2 && String(s.videoUrl || "").trim() === url
    );
    if (!twins.length) return pass5();
    return { pass: false, measured: twins.length + 1, limit: 1, reason: `${twins.length + 1} ${ch2} posts use the same video file (${twins.map((t) => t.id).join(", ")} and this one).`, blocker: "source-material" };
  },
  howToPass: "Each post on a channel has its own video file.",
  manualFix: "Make video again on this post so it gets its own render, or cancel the duplicate.",
  ladder: [
    { label: "Copy the render to a file of its own", directives: [{ kind: "video", set: { uniqueFile: "copy" } }], blocker: "missing-generator-option" },
    { label: "Render again with a new scene order", directives: [{ kind: "video", set: { rerender: "unique", seed: "post" } }], blocker: "source-material" },
    { label: "Write a fresh script and make the video again", directives: [{ kind: "video", set: { regenerate: "script" } }], blocker: "source-material" }
  ]
};
var shakeCheck = {
  id: "video.shake",
  version: 1,
  title: "Video shake",
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    if (!input.post.videoUrl) return pass5("No video.");
    const s = (_a2 = input.facts) == null ? void 0 : _a2.videoShake;
    if (!s || !Number.isFinite(s.score)) return skip4("Shake not measured (no ffmpeg or the file could not be read).");
    if (s.score <= VIDEO_SHAKE_MAX_PX) return pass5();
    return { pass: false, measured: Math.round(s.score * 100) / 100, limit: VIDEO_SHAKE_MAX_PX, reason: `Frame jitter ${s.score.toFixed(2)} px, limit ${VIDEO_SHAKE_MAX_PX} px.`, blocker: "source-material" };
  },
  howToPass: `Frame jitter of ${VIDEO_SHAKE_MAX_PX} px or less, measured on the rendered file.`,
  manualFix: "Make video again with static framed stills, or replace a shaky source clip in the scene list.",
  ladder: [
    { label: "Supersample the Ken Burns move 8x", directives: [{ kind: "video", set: { supersample: 8 } }], blocker: "source-material" },
    { label: "Drop the zoom and pan: gentle cuts between stills", directives: [{ kind: "video", set: { kenBurns: "off" } }], blocker: "source-material" },
    { label: "Static framed stills", directives: [{ kind: "video", set: { motion: "static" } }], blocker: "source-material" }
  ]
};
var renderVersionCheck = {
  id: "video.render-version",
  version: 1,
  title: "Render version current",
  appliesTo: { kinds: ["video"] },
  run(input) {
    if (!socialVideoRenderOutdated({ videoUrl: input.post.videoUrl, aiMeta: input.post.aiMeta }, input.env)) return pass5();
    const have = socialRenderVersionOf(input.post.aiMeta, input.env);
    const want = currentSocialRenderVersion(input.env);
    return { pass: false, measured: have, limit: want, reason: `Video made with render version ${have}; the current version is ${want} (made before the latest render fix).`, blocker: "missing-asset" };
  },
  howToPass: "The video was made with the current render version.",
  manualFix: "Make video again.",
  ladder: [
    { label: "Make the video again with the current renderer", directives: [{ kind: "video", set: { rerender: "current" } }], blocker: "missing-asset" },
    { label: "Make it again with gentle cuts (no zoom or pan)", directives: [{ kind: "video", set: { rerender: "current", kenBurns: "off" } }], blocker: "missing-asset" },
    { label: "Make it again from static framed stills", directives: [{ kind: "video", set: { rerender: "current", motion: "static" } }], blocker: "missing-asset" }
  ]
};
function firstStill(post) {
  var _a2;
  return isTextImagePost(post) ? String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim() : "";
}
var captionRequiredCheck = imageCaptionCheck({
  kinds: ["image"],
  subjects: (input) => {
    var _a2, _b;
    const url = firstStill(input.post);
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireImageCaption) || !url) return [];
    return [{ url, label: "image", caption: "overlay", overlay: (_b = input.facts) == null ? void 0 : _b.imageOverlay }];
  }
});
var framedStillCheck = imageFramedStillCheck({
  kinds: ["image"],
  subjects: (input) => {
    var _a2, _b;
    const url = firstStill(input.post);
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireFramedStills) || !url) return [];
    return [{ url, label: "image", framed: true, stillProblem: (_b = input.facts) == null ? void 0 : _b.stillProblem }];
  }
});
function aiImageRecorded(meta) {
  var _a2;
  const m = meta || {};
  if (String(m.imageSource || "") !== "ai") return false;
  if (!(typeof m.imageModel === "string" && m.imageModel.trim())) return false;
  const post = m.post && typeof m.post === "object" ? m.post : null;
  const prompt = typeof m.imagePrompt === "string" ? m.imagePrompt : typeof ((_a2 = post == null ? void 0 : post.visual) == null ? void 0 : _a2.imagePrompt) === "string" ? post.visual.imagePrompt : "";
  return Boolean(prompt.trim());
}
var galleryConfirmedCheck = imageGalleryConfirmedCheck({
  kinds: ["image"],
  subjects: (input) => {
    var _a2, _b;
    const url = firstStill(input.post);
    const meta = input.post.aiMeta || {};
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireGalleryConfirmed) || !url || !meta.post || typeof meta.post !== "object" || Array.isArray(meta.post)) return [];
    const ok = galleryPickConfirmed(meta) || ((_b = input.brand) == null ? void 0 : _b.confirmAiImages) === true && aiImageRecorded(meta);
    return [__spreadValues({ url, label: "image", gallery: true, confirmed: ok }, ok ? {} : { confirmProblem: "the Fill suggestion was never confirmed" })];
  }
});
var channelAspectCheck = {
  id: "media.channel-aspect",
  version: 1,
  title: "Exact channel size and aspect",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2;
    const errs = (_a2 = input.facts) == null ? void 0 : _a2.creativeErrors;
    if (!errs) return skip4("Media size not measured.");
    if (!errs.length) return pass5();
    return { pass: false, measured: errs.length, limit: 0, reason: errs.map((e) => e.message).join(" "), blocker: "source-material" };
  },
  howToPass: "Each file is the exact size and aspect the channel needs (for example LinkedIn 1200x627, Instagram 1080x1350, Shorts 1080x1920) and within its file and duration caps.",
  manualFix: "Use Refit to platform canvas, or pick a gallery image already at the channel size.",
  ladder: IMAGE_SIZE_LADDER
};
var thumbnailSizeCheck = {
  id: "media.youtube-thumbnail-size",
  // v2 (PLAT-618, Grok 11/30 22:44): recompress, then resize, then aggressive recompress + resize.
  version: 2,
  title: "YouTube thumbnail 2 MB or less",
  appliesTo: { kinds: ["video"], channels: ["youtube"] },
  run(input) {
    var _a2;
    const bytes = (_a2 = input.facts) == null ? void 0 : _a2.thumbnailBytes;
    if (bytes === null || bytes === void 0) return skip4("No thumbnail, or its size could not be read.");
    if (bytes <= YOUTUBE_THUMBNAIL_MAX_BYTES) return pass5();
    const mb3 = (n) => `${(n / 1024 / 1024).toFixed(2)} MB`;
    return { pass: false, measured: mb3(bytes), limit: "2 MB", reason: `The thumbnail is ${mb3(bytes)}, YouTube's limit is 2 MB.`, blocker: "source-material" };
  },
  howToPass: "The custom thumbnail is 2 MB or less (JPEG or PNG, 16:9, ideally 1280x720).",
  manualFix: "Re-export the thumbnail as a 1280x720 JPEG at quality 80 or lower (usually well under 1 MB), or pick a simpler cover frame.",
  ladder: [
    {
      label: "Recompress the thumbnail as JPEG (quality 85, then 78), same size",
      directives: [{ kind: "thumbnail", set: { step: 1, recompress: "jpeg", quality: 85 } }],
      blocker: "missing-generator-option"
    },
    {
      label: "Resize to 1280x720 (16:9) at JPEG quality 82, then 75",
      directives: [{ kind: "thumbnail", set: { step: 2, resize: "1280x720", aspect: "16:9", quality: 82 } }],
      blocker: "missing-generator-option"
    },
    {
      label: "Aggressive: 1280x720 at JPEG quality 65 down to 35, then 960x540 as a last resort",
      directives: [{ kind: "thumbnail", set: { step: 3, resize: "1280x720", aspect: "16:9", quality: 35, aggressive: true } }],
      blocker: "source-material"
    }
  ]
};
function readerText2(post) {
  const meta = post.aiMeta || {};
  return [post.caption, post.title, typeof meta.overlayText === "string" ? meta.overlayText : "", typeof meta.title === "string" ? meta.title : ""].filter(Boolean).join("\n");
}
var brandFitCheck = {
  id: "text.brand-fit",
  version: 1,
  title: "Copy fits this brand (no other brand's names or audience)",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const b = input.brand;
    const key = String((b == null ? void 0 : b.brandKey) || "").toLowerCase();
    if (!key || !FLEET_BRAND_FIT[key]) return pass5("No brand-fit rules for this desk.");
    const hits = findOffBrandTerms(readerText2(input.post), { brandKey: key, ownTerms: b == null ? void 0 : b.brandOwnTerms, otherBrands: b == null ? void 0 : b.brandOtherBrands });
    if (!hits.length) return pass5();
    const label = FLEET_BRAND_FIT[key].label;
    return {
      pass: false,
      measured: hits.map((h) => `${h.term} (${h.brand})`).join(", "),
      limit: `${label} terms only`,
      reason: `This is a ${label} post, but it uses ${hits.map((h) => `${h.brand}'s "${h.term}" ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "The caption, title and on-image text speak to this brand's own audience and never name or target another fleet brand (for example no PTO or class-roster copy on Business Rocket, no contractor copy on Pavilion).",
  manualFix: "Rewrite the post from this brand's own brief, or cancel it and write a new one. Check the image too: it must come from this brand's gallery.",
  ladder: [
    { label: "Rewrite the copy for this brand, avoiding the other brand's terms", directives: [{ kind: "text", set: { rewrite: "brand-fit" } }], blocker: "source-material" },
    { label: "Drop every sentence that uses another brand's name or term", directives: [{ kind: "text", set: { dropOffBrandSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from this brand's own brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var instagramFramingCheck = {
  id: "image.instagram-framing",
  version: 1,
  title: "Instagram image framed, nothing clipped",
  appliesTo: { kinds: ["image"], channels: ["instagram"] },
  run(input) {
    var _a2;
    if (!isTextImagePost(input.post)) return pass5("Not an image post.");
    const p = (_a2 = input.facts) == null ? void 0 : _a2.instagramFraming;
    if (p === null || p === void 0) return skip4("Framing not measured.");
    if (!p) return pass5();
    return { pass: false, measured: "clipped", limit: "framed on the 1080x1350 canvas", reason: p, blocker: "source-material" };
  },
  howToPass: "A Staff screenshot on Instagram is framed whole on the 1080x1350 (4:5) brand canvas, so no edge of the screen is cut off.",
  manualFix: "Use Refit to platform canvas (framed) on the post, or pick a gallery image already framed at 1080x1350.",
  ladder: [
    { label: "Refit the still to the Instagram canvas, framed (whole screenshot on the brand background)", directives: [{ kind: "image", set: { refit: "framed" } }], blocker: "source-material" },
    { label: "Pick another gallery image already framed at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "cover-cropped" } }], blocker: "missing-asset" },
    { label: "Make a new framed still at exactly 1080x1350", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
};
var publishPlatformIdCheck = {
  id: "publish.platform-id",
  version: 1,
  title: "Published only with a platform post id",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const proof = (_a2 = input.facts) == null ? void 0 : _a2.publishProof;
    if (!proof) return skip4("Not published yet.");
    if (proof.ok) return pass5();
    return { pass: false, measured: "no post id or link", limit: "platform post id or live URL", reason: proof.reason || "The platform returned no post id.", blocker: "account-or-connection" };
  },
  howToPass: "The publish response (direct, or Buffer's sent post) carries the platform's own post id or a live link, and Staff stores it on the post.",
  manualFix: "Open the channel and look for the post. If it is live, use Mark posted with its link; if it is not, fix the account and publish again (never twice: check the channel first).",
  ladder: [
    { label: "Read the post back from the platform or Buffer to get its id and link", directives: [{ kind: "publish", set: { readBack: "platform" } }], blocker: "account-or-connection" },
    { label: "Search the channel's recent posts for this caption and time", directives: [{ kind: "publish", set: { readBack: "channel-search" } }], blocker: "account-or-connection" },
    { label: "Hold the post as Not verified for a person to check the channel (no second send)", directives: [{ kind: "publish", set: { hold: "unverified" } }], blocker: "account-or-connection" }
  ]
};
var publishNoDuplicateCheck = {
  id: "publish.no-duplicate",
  version: 1,
  title: "Republish never sends a post that is already live",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const guard = (_a2 = input.facts) == null ? void 0 : _a2.republishGuard;
    if (!guard) return skip4("Not a republish.");
    if (guard.ok) return pass5();
    return {
      pass: false,
      measured: "live copy or upload in doubt",
      limit: "no platform id, live link or unsaved upload on the networks to send",
      reason: guard.reason || "This post already has a live copy on the platform.",
      blocker: "account-or-connection"
    };
  },
  howToPass: "Republish only a network with no platform post id, no live link and no upload in doubt. When the post is already live, record its link on the post (Mark posted, or the repair script) instead of sending it again.",
  manualFix: "Open the live link (or the channel) and confirm the post. If it is live, record its link so Staff shows Published. Only if the platform has no copy, clear the stale id with a person and then republish.",
  ladder: [
    { label: "Read the post back from the platform or Buffer to get its id and link", directives: [{ kind: "publish", set: { readBack: "platform" } }], blocker: "account-or-connection" },
    { label: "Search the channel's recent posts for this caption and time", directives: [{ kind: "publish", set: { readBack: "channel-search" } }], blocker: "account-or-connection" },
    { label: "Hold the post for a person to record the live link (no second send)", directives: [{ kind: "publish", set: { hold: "live-copy" } }], blocker: "account-or-connection" }
  ]
};
function republishNoDuplicateRefusal(guard) {
  if (!guard || guard.ok) return null;
  const c = publishNoDuplicateCheck;
  return `Preflight ${c.id} v${c.version}: ${guard.reason || "This post already has a live copy."} How to pass: ${c.howToPass}`;
}
var codeFixKeepsBodyCheck = {
  id: "post.code-fix-keeps-body",
  version: 1,
  title: "A code fix keeps the post's body",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2, _b;
    const before = (_a2 = input.facts) == null ? void 0 : _a2.storedBody;
    if (typeof before !== "string") return skip4("No stored body given.");
    const problem = socialCodeFixBodyProblem(String(input.post.channel || ""), before, String(input.post.caption || ""), {
      allowSentenceDrops: ((_b = input.facts) == null ? void 0 : _b.sentenceDropApplied) === true
    });
    if (!problem) return pass5();
    return { pass: false, measured: String(input.post.caption || "").length, limit: before.length, reason: problem, blocker: "channel-or-brand-rule" };
  },
  howToPass: "The body is as long as it was, or cut only to the channel's caption limit; hashtags stay on every channel except Google Business. A YouTube title fix changes only the title.",
  manualFix: "Open the post, put the body back as it was (the post event has the before text), set the title in its own box, then preflight again.",
  ladder: [
    { label: "Put the stored body back (keep the title fix)", directives: [{ kind: "text", set: { restoreBody: true } }], blocker: "channel-or-brand-rule" },
    { label: "Rewrite the copy with the channel rules in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for a person to restore the body", directives: [{ kind: "post", set: { hold: "body-restore" } }], blocker: "channel-or-brand-rule" }
  ]
};
function gbpHashtagReason(caption) {
  const r = gbpSendText(caption);
  return r.ok ? null : gbpHashtagMessage(r.tags);
}
var SOCIAL_PREFLIGHT_CHECKS = [
  channelAllowedCheck,
  channelPolicyCheck,
  youtubeTitleCheck,
  linkUtmCheck,
  marketingBanCheck,
  brandFitCheck,
  onePerDayCheck,
  publicPathCheck,
  publicFetchCheck,
  imageRequiredForFeedCheck,
  targetMatchesPostCheck,
  sharedVideoCheck,
  renderVersionCheck,
  shakeCheck,
  captionRequiredCheck,
  framedStillCheck,
  galleryConfirmedCheck,
  instagramFramingCheck,
  channelAspectCheck,
  thumbnailSizeCheck,
  publishPlatformIdCheck,
  publishNoDuplicateCheck,
  codeFixKeepsBodyCheck,
  // PLAT-771: hashtags, banned words, emoji, product-fact claims, current UI, image vs caption.
  ...CONTENT_PREFLIGHT_CHECKS,
  // PLAT-860: Shorts run 25 s or more, at 2.8 words a second or slower, with readable scenes.
  ...PACE_PREFLIGHT_CHECKS
];
var registry = null;
function socialPreflightRegistry() {
  if (!registry) registry = createPreflightRegistry(SOCIAL_PREFLIGHT_CHECKS);
  return registry;
}

// src/image-provenance.ts
var IMAGE_PROVENANCE_META = [
  "imageSource",
  "imageSourceUrl",
  "imageOriginalUrl",
  "imageAlt",
  "imageModel",
  "galleryUrl",
  "galleryConfirmed",
  "galleryConfirmedAt",
  "screenshot",
  "syntheticMedia",
  // PLAT-836 source mix: own | unsplash | ai | recycled travels with the image.
  "imageMixSource"
];
function imageProvenanceOf(meta) {
  const out = {};
  const m = meta && typeof meta === "object" ? meta : {};
  for (const k of IMAGE_PROVENANCE_META) if (m[k] !== void 0 && m[k] !== null && m[k] !== "") out[k] = m[k];
  return out;
}
function withImageProvenance(target, source, imageUrl) {
  const next = __spreadValues({}, target || {});
  for (const k of IMAGE_PROVENANCE_META) delete next[k];
  Object.assign(next, imageProvenanceOf(source));
  if (imageUrl && !next.imageOriginalUrl) next.imageOriginalUrl = imageUrl;
  next.needsImage = false;
  next.imageError = null;
  return next;
}

// src/ai/cadence-tz.ts
var SOCIAL_CADENCE_TIME_ZONE = "America/New_York";
var WEEKDAY_SUN0 = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6
};
function zonedParts(date, timeZone = SOCIAL_CADENCE_TIME_ZONE) {
  var _a2;
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(date);
  const get = (type) => {
    var _a3, _b;
    return (_b = (_a3 = parts.find((p) => p.type === type)) == null ? void 0 : _a3.value) != null ? _b : "";
  };
  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    hour: Number(get("hour")) % 24,
    minute: Number(get("minute")) % 60,
    weekdaySun0: (_a2 = WEEKDAY_SUN0[get("weekday")]) != null ? _a2 : 0
  };
}
function dayKeyInTimeZone(date, timeZone = SOCIAL_CADENCE_TIME_ZONE) {
  const p = zonedParts(date, timeZone);
  const pad = (n) => String(n).padStart(2, "0");
  return `${p.year}-${pad(p.month)}-${pad(p.day)}`;
}

// src/ai/fill-backoff.ts
var FILL_SKIP_BACKOFF_MS = 24 * 60 * 60 * 1e3;
function fillSlotKey(slot) {
  let day = slot.dayKey || "";
  if (!day && slot.scheduledAt) {
    const d2 = slot.scheduledAt instanceof Date ? slot.scheduledAt : new Date(slot.scheduledAt);
    if (!Number.isNaN(d2.getTime())) day = dayKeyInTimeZone(d2, SOCIAL_CADENCE_TIME_ZONE);
  }
  return `${day}|${[...slot.channels].map(String).join("+")}|${slot.kind || "feed"}`;
}

// src/feed-reuse.ts
var FEED_REUSE_CHANNELS = ["instagram", "facebook", "linkedin", "google_business", "x", "twitter"];
var MASTER_ORDER = ["instagram", "facebook", "linkedin", "google_business", "x", "twitter"];
var LINK_MODE = { instagram: "bio", google_business: "button" };
var MAX_TAGS = { instagram: SOCIAL_HASHTAGS_MAX, facebook: 3, linkedin: 3, google_business: 0, x: 2, twitter: 2 };
var X_MAX_CHARS = 280;
function channelKey2(channel) {
  const c = String(channel || "").trim().toLowerCase();
  return socialChannelOf(c) || c;
}
function feedReuseRule(channel, opts = {}) {
  var _a2, _b, _c, _d;
  const ch2 = channelKey2(channel);
  const noEmoji = ((_a2 = opts.noEmojiChannels) != null ? _a2 : DEFAULT_NO_EMOJI_CHANNELS).map(channelKey2);
  const known = SOCIAL_CHANNEL_RULES[ch2];
  const target = known ? conformTargetFor({ channel: ch2, format: "feed", kind: "image", linkUrl: (_b = opts.linkUrl) != null ? _b : null, env: opts.env }) : null;
  const size = target && target.ok && target.target ? { width: target.target.width, height: target.target.height, label: target.target.label } : null;
  return {
    channel: ch2,
    label: (known == null ? void 0 : known.label) || (ch2 === "x" || ch2 === "twitter" ? "X" : ch2),
    emoji: !noEmoji.includes(ch2),
    maxHashtags: (_c = MAX_TAGS[ch2]) != null ? _c : SOCIAL_HASHTAGS_MAX,
    maxChars: ch2 === "x" || ch2 === "twitter" ? X_MAX_CHARS : (_d = known == null ? void 0 : known.captionMax) != null ? _d : 2200,
    link: LINK_MODE[ch2] || "inline",
    size
  };
}
var URL_RE = /https?:\/\/\S+/g;
function isTagLine(line) {
  const t = line.trim();
  return Boolean(t) && /^([#＃][\p{L}\p{N}_]+[\s,]*)+$/u.test(t);
}
function cutProse(text2, max) {
  if (text2.length <= max) return text2;
  const head = text2.slice(0, Math.max(0, max - 1));
  const sentence = Math.max(head.lastIndexOf(". "), head.lastIndexOf("! "), head.lastIndexOf("? "), head.lastIndexOf("\n"));
  if (sentence > max * 0.5) return head.slice(0, sentence + 1).trim();
  const word = head.lastIndexOf(" ");
  return `${head.slice(0, word > 0 ? word : head.length).trim()}\u2026`;
}
function adaptFeedCopy(text2, channel, opts = {}) {
  const rule = feedReuseRule(channel, opts);
  const changes = [];
  let out = String(text2 || "").replace(/\r\n/g, "\n").trim();
  if (!rule.emoji && findEmoji(out).length) {
    out = stripEmoji(out);
    changes.push("emoji removed");
  }
  const urls = out.match(URL_RE) || [];
  if (rule.link === "bio") {
    if (urls.length) {
      out = out.replace(URL_RE, "").replace(/[ \t]+\n/g, "\n").replace(/[ \t]{2,}/g, " ");
      changes.push("link moved to bio");
    }
    if ((urls.length || opts.linkUrl) && !/link in (our |the )?bio/i.test(out)) {
      const lines = out.split("\n");
      const tagAt = lines.length && isTagLine(lines[lines.length - 1]) ? lines.length - 1 : lines.length;
      lines.splice(tagAt, 0, "Link in bio.");
      out = lines.join("\n");
    }
  } else if (rule.link === "button" && urls.length && opts.linkUrl) {
    out = out.replace(URL_RE, "").replace(/[ \t]+\n/g, "\n").replace(/[ \t]{2,}/g, " ");
    changes.push("link moved to the button");
  }
  if (rule.maxHashtags === 0) {
    const before = hashtagsIn(out).length;
    out = stripGbpHashtags(out, "google_business").replace(/(^|\n)[ \t]*[#＃][\p{L}\p{N}_]+[ \t]*(?=\n|$)/gu, "$1");
    if (before) changes.push("hashtags removed");
  } else {
    const deduped = dedupeHashtags(out);
    if (deduped !== out) changes.push("hashtags deduped");
    out = deduped;
    const lines = out.split("\n");
    const last = lines.length - 1;
    if (last >= 0 && isTagLine(lines[last])) {
      const inline = hashtagsIn(lines.slice(0, last).join("\n")).length;
      const block = hashtagsIn(lines[last]);
      const keep = Math.max(0, rule.maxHashtags - inline);
      if (block.length > keep) {
        changes.push(`hashtags ${inline + block.length} to ${inline + keep}`);
        lines[last] = block.slice(0, keep).join(" ");
      }
      out = lines.join("\n");
    }
  }
  out = out.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (out.length > rule.maxChars) {
    const lines = out.split("\n");
    const block = lines.length > 1 && isTagLine(lines[lines.length - 1]) ? lines.pop() : "";
    const room = rule.maxChars - (block ? block.length + 2 : 0);
    out = [cutProse(lines.join("\n").trim(), Math.max(20, room)), block].filter(Boolean).join("\n\n");
    if (out.length > rule.maxChars) out = cutProse(out, rule.maxChars);
    changes.push(`cut to ${rule.maxChars} characters`);
  }
  return { text: out, changes, rule };
}
function dayOf(slot) {
  if (slot.dayKey) return slot.dayKey;
  return fillSlotKey({ channels: slot.channels, scheduledAt: slot.scheduledAt, kind: "feed" }).split("|")[0];
}
function dayNumber(day) {
  const t = Date.parse(`${day}T12:00:00Z`);
  return Number.isFinite(t) ? Math.round(t / 864e5) : NaN;
}
function feedSlotKey(slot) {
  return fillSlotKey({ channels: slot.channels, scheduledAt: slot.scheduledAt, dayKey: slot.dayKey, kind: "feed" });
}
function planFeedPacks(slots, opts = {}) {
  var _a2, _b;
  const maxDays = Math.max(0, (_a2 = opts.maxDaysApart) != null ? _a2 : 0);
  const allowed = new Set(((_b = opts.channels) != null ? _b : FEED_REUSE_CHANNELS).map(channelKey2));
  const feed = slots.filter((s) => (s.kind || "feed") === "feed" && s.channels.length === 1).slice().sort((a, b) => dayOf(a).localeCompare(dayOf(b)) || String(a.channels[0]).localeCompare(String(b.channels[0])));
  const groups = [];
  for (const s of feed) {
    const ch2 = channelKey2(s.channels[0]);
    const day = dayNumber(dayOf(s));
    const shareable = allowed.has(ch2);
    let best = null;
    let bestGap = Infinity;
    if (shareable) {
      for (const g of groups) {
        if (!g.shareable || g.channels.has(ch2)) continue;
        if (s.week && g.week && s.week !== g.week) continue;
        const gap = Math.abs(day - g.day);
        if (!(gap <= maxDays) || gap >= bestGap) continue;
        best = g;
        bestGap = gap;
      }
    }
    if (best) {
      best.members.push(s);
      best.channels.add(ch2);
    } else groups.push({ day, week: s.week, members: [s], channels: /* @__PURE__ */ new Set([ch2]), shareable });
  }
  return groups.map((g) => {
    const rank = (m) => {
      const i = MASTER_ORDER.indexOf(channelKey2(m.channels[0]));
      return i < 0 ? MASTER_ORDER.length : i;
    };
    const master = g.members.slice().sort((a, b) => rank(a) - rank(b) || dayOf(a).localeCompare(dayOf(b)))[0];
    const siblings = g.members.filter((m) => m !== master);
    return { id: `feed:${feedSlotKey(master)}`, master, siblings };
  });
}
function expectedFeedPreflight(channel, opts = {}) {
  const rule = feedReuseRule(channel, opts);
  const out = [
    { checkId: "post.channel-policy", expect: "pass", how: `caption cut to ${rule.maxChars} characters${rule.maxHashtags === 0 ? ", no hashtags" : ""}` },
    { checkId: "text.hashtag-duplicates", expect: "pass", how: rule.maxHashtags ? `one block, each tag once, at most ${rule.maxHashtags}` : "no hashtags" },
    { checkId: "text.emoji-policy", expect: "pass", how: rule.emoji ? "emoji allowed" : "emoji removed" },
    {
      checkId: "media.channel-aspect",
      expect: "pass",
      how: rule.size ? `${rule.size.width}x${rule.size.height}: kept when the master already is, else refit or padded from it` : "no registry size; master kept"
    },
    { checkId: "month.repeat", expect: "pass", how: "checked before the draft is made: same image or idea already on this channel this month is not reused" }
  ];
  if (opts.bannedWords && opts.bannedWords.length) out.push({ checkId: "text.banned-words", expect: "decided at --apply", how: `the copy is checked for ${opts.bannedWords.join(", ")}` });
  if (opts.vision !== false) {
    out.push({ checkId: "image.current-ui", expect: "decided at --apply", how: "Gemini vision on the reused image (once per image; a fail holds every placement of it)" });
    out.push({ checkId: "image.matches-caption", expect: "decided at --apply", how: "Gemini vision on each placement copy" });
  }
  return out;
}

// src/channel-spec.ts
var CHANNEL_SPEC_VOICE_ID = "FuTer9FwKXtQWNVaEkED";
var CHANNEL_SPEC_SHORT_PACE = {
  scriptWords: __spreadValues({}, SHORT_SCRIPT_WORDS),
  targetSeconds: __spreadValues({}, SHORT_TARGET_SECONDS),
  minSeconds: SHORT_MIN_SECONDS,
  maxWordsPerSecond: SHORT_MAX_WORDS_PER_SECOND,
  minSceneSeconds: SHORT_MIN_SCENE_SECONDS,
  speed: 1
};
var VIDEO_FORMATS2 = /* @__PURE__ */ new Set(["short", "reel", "video"]);
var YOUTUBE_THUMBNAIL_MAX_BYTES2 = 2 * 1024 * 1024;
var DEFAULT_NO_EMOJI = ["linkedin", "google_business", "facebook"];
function ch(c) {
  return String(c || "").trim().toLowerCase();
}
function aspectOf(size) {
  if (!size) return null;
  const g = (a, b) => b ? g(b, a % b) : a;
  const d2 = g(size.width, size.height);
  const w = size.width / d2;
  const h = size.height / d2;
  return w > 50 || h > 50 ? `${(size.width / size.height).toFixed(2)}:1` : `${w}:${h}`;
}
function resolveChannelSpec(brand, input) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
  const channel = ch(input.channel);
  const rule = SOCIAL_CHANNEL_RULES[channel];
  const format = ch(input.format || "") || (channel === "youtube" || channel === "tiktok" ? "short" : "feed");
  const video = VIDEO_FORMATS2.has(format) || channel === "tiktok" || channel === "youtube";
  const feed = feedReuseRule(channel, { noEmojiChannels: (_a2 = brand.noEmojiChannels) != null ? _a2 : DEFAULT_NO_EMOJI, linkUrl: (_b = input.linkUrl) != null ? _b : null, env: input.env });
  const target = conformTargetFor({ channel, format: video ? format : "feed", kind: video ? "video" : "image", linkUrl: (_c = input.linkUrl) != null ? _c : null, env: input.env });
  const t = target.ok && target.target ? target.target : null;
  const size = t ? { width: t.width, height: t.height, label: t.label } : null;
  const textOnly = (brand.textOnlyChannels || []).map(ch);
  const imageRequired = ((_d = brand.imageRequiredChannels) != null ? _d : FEED_IMAGE_REQUIRED_CHANNELS).map(ch).filter((c) => !textOnly.includes(c));
  const kind = video ? "video" : imageRequired.includes(channel) ? "image" : (rule == null ? void 0 : rule.media) === "video" ? "video" : "none";
  const at = input.at || (/* @__PURE__ */ new Date()).toISOString();
  const probe = { id: "spec:probe", channel, status: "draft", format, scheduledAt: at, caption: "", imageUrls: [], videoUrl: video ? "spec:probe" : "", aiMeta: video ? { needsVideo: true } : {} };
  const posts = input.posts || [];
  const avoidIdeas = posts.length ? monthIdeasToAvoid(probe, posts, { timeZone: brand.timeZone }) : [];
  const avoidAssets = posts.length ? assetsOnChannel(probe, posts, brand.timeZone) : [];
  const noEmoji = ((_e = brand.noEmojiChannels) != null ? _e : DEFAULT_NO_EMOJI).map(ch);
  const maxHashtags = (_g = (_f = brand.maxHashtags) == null ? void 0 : _f[channel]) != null ? _g : feed.maxHashtags;
  return {
    brand: brand.name,
    brandKey: (_h = brand.brandKey) != null ? _h : null,
    channel,
    format,
    media: {
      kind,
      size,
      aspect: aspectOf(size),
      maxWidth: channel === "instagram" && !video ? 1440 : null,
      thumbnailRequired: channel === "youtube" && format !== "short" && format !== "reel",
      thumbnailMaxBytes: channel === "youtube" ? YOUTUBE_THUMBNAIL_MAX_BYTES2 : null,
      // A brand that needs confirmed gallery picks can not use AI scenes (image.gallery-confirmed).
      // PLAT-836: a brand that counts recorded AI images as confirmed (confirmAiImages) keeps ai.
      allowedSources: (((_i = brand.imageSources) == null ? void 0 : _i.length) ? [...brand.imageSources] : ["gallery", "screenshots"]).filter((x) => !(brand.requireGalleryConfirmed && !brand.confirmAiImages && x === "ai")),
      bannedSources: brand.bannedSources || [],
      publicHttps: true,
      captionBand: Boolean(brand.requireImageCaption),
      framedStills: Boolean(brand.requireFramedStills) || channel === "instagram",
      galleryConfirmed: Boolean(brand.requireGalleryConfirmed),
      currentUiOnly: Boolean(brand.currentUi),
      matchCaption: true,
      ownVideoFile: true,
      maxShakePx: VIDEO_SHAKE_MAX_PX
    },
    text: {
      maxChars: channel === "youtube" ? (_j = rule == null ? void 0 : rule.captionMax) != null ? _j : 5e3 : feed.maxChars,
      titleMax: channel === "youtube" ? (_k = rule == null ? void 0 : rule.titleMax) != null ? _k : 70 : null,
      titleRequired: channel === "youtube",
      descriptionRequired: channel === "youtube",
      maxHashtags,
      hashtagsOnce: true,
      oneHashtagBlock: true,
      emoji: !noEmoji.includes(channel),
      link: feed.link,
      utmRequired: Boolean(brand.requireUtm),
      bannedWords: [...brand.bannedWords || []],
      brandWords: (brand.wordRules || []).map((r) => ({ word: r.word, maxPerPost: 1, maxShare: r.maxShare, prompt: r.prompt, avoid: [...r.avoid || []] })),
      marketingBan: (_l = brand.marketingBan) != null ? _l : null,
      brandKey: (_m = brand.brandKey) != null ? _m : null,
      otherBrands: brand.brandOtherBrands || [],
      productFacts: [...brand.productFacts || []],
      comingSoon: (brand.comingSoonClaims || []).map((c) => c.feature).filter(Boolean),
      notOffered: [...brand.notOffered || []],
      keepBodyOnFix: true
    },
    voice: { voiceIds: [CHANNEL_SPEC_VOICE_ID, ...(brand.voiceIds || []).filter((v) => v && v !== CHANNEL_SPEC_VOICE_ID)], renderVersion: SOCIAL_VIDEO_RENDER_VERSION, shortPace: CHANNEL_SPEC_SHORT_PACE },
    repetition: {
      avoidIdeas,
      avoidAssets,
      ideaWindow: "month",
      videoAllTime: true,
      recycleMinDays: RECYCLE_MIN_DAYS,
      onePerChannelPerDay: true,
      timeZone: brand.timeZone || "America/New_York"
    },
    publish: { allowed: !brand.allowedChannels || brand.allowedChannels.map(ch).includes(channel), proofRequired: true, noDuplicate: true },
    preflightBrand: brand
  };
}
function assetsOnChannel(probe, posts, timeZone) {
  var _a2;
  const out = /* @__PURE__ */ new Set();
  for (const p of posts) {
    if (ch(p.channel) !== probe.channel) continue;
    const url = String(p.videoUrl || ((_a2 = p.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
    if (!url) continue;
    const r = monthRepeatOnPlatform(__spreadProps(__spreadValues({}, probe), { imageUrls: p.imageUrls, videoUrl: p.videoUrl || probe.videoUrl, aiMeta: p.aiMeta }), [p], { timeZone });
    if (r.repeat && r.kind === "asset") out.add(String((p.aiMeta || {}).imageOriginalUrl || url));
  }
  return [...out];
}
function channelSpecPrompt(spec, opts = {}) {
  var _a2;
  const label = spec.channel === "linkedin" ? "LinkedIn" : spec.channel === "tiktok" ? "TikTok" : spec.channel === "youtube" ? "YouTube" : spec.channel === "google_business" ? "Google Business" : spec.channel.charAt(0).toUpperCase() + spec.channel.slice(1);
  const t = spec.text;
  const m = spec.media;
  const mustSay = [
    `${label} rules (hard requirements): at most ${t.maxChars} characters${t.titleMax ? `, a title of at most ${t.titleMax} characters` : ""}.`,
    t.maxHashtags ? `At most ${t.maxHashtags} hashtags, each once, in one block at the end.` : "No hashtags.",
    t.emoji ? "Emoji allowed, sparingly." : "No emoji.",
    t.link === "bio" ? 'Links do not click here: say "link in bio", no URL in the copy.' : t.link === "button" ? "The link goes on the button, not in the copy." : "One link, in the copy."
  ];
  if (m.kind === "image") mustSay.push(`${label} needs an image${m.size ? ` at exactly ${m.size.width}x${m.size.height}` : ""}: describe a picture that shows what the caption says.`);
  if (m.kind === "video") mustSay.push(`A ${m.size ? `${m.size.width}x${m.size.height} ` : ""}video, voiced by Rob-HSKRG only.`);
  if (m.kind === "video" && !(m.size && m.size.width > m.size.height)) {
    const p = spec.voice.shortPace;
    mustSay.push(`Shorts: a ${p.scriptWords.min} to ${p.scriptWords.max} word voiceover (${p.targetSeconds.min} to ${p.targetSeconds.max} s at natural voice speed, never sped up), scenes planned to fill the time, each on screen ${p.minSceneSeconds} s or more.`);
  }
  if (m.kind !== "video" && !m.allowedSources.includes("ai")) mustSay.push(`${label} images: ${imageSourceWords(m.allowedSources)} only, never an AI-made picture.`);
  if (m.thumbnailRequired) mustSay.push("A custom 16:9 thumbnail (1280x720, 2 MB or less) is attached.");
  if (t.productFacts.length) mustSay.push(`Only claim these product facts: ${t.productFacts.slice(0, 8).join("; ")}.`);
  for (const w of t.brandWords) mustSay.push(w.prompt);
  const mustAvoid = [
    ...t.bannedWords.map((w) => `"${w}"`),
    ...t.brandWords.flatMap((w) => w.avoid.map((a) => `"${a}"`)),
    ...t.comingSoon.map((c) => `Promoting "${c}" (not offered yet)`),
    ...t.notOffered.map((c) => `Claiming ${c} (not offered)`),
    ...m.bannedSources.map((b) => b.reason)
  ];
  const words3 = mustAvoid.length ? [`Never use or claim: ${mustAvoid.join(", ")}`] : [];
  const ideas = spec.repetition.avoidIdeas.slice(0, (_a2 = opts.maxIdeas) != null ? _a2 : 12);
  if (ideas.length) words3.push(`Ideas already used on ${label}, write about a different idea: ${ideas.join(" | ")}`);
  return { mustSay: compactDirectionLines(mustSay), mustAvoid: compactDirectionLines(words3) };
}
function imageSourceWords(sources) {
  const words3 = sources.filter((x) => x !== "ai").map((x) => x === "gallery" ? "a gallery still" : "a site screenshot");
  return words3.length ? words3.join(" or ") : "no image";
}
function specAllowsAiImages(spec) {
  return spec.media.allowedSources.includes("ai");
}
function compactDirectionLines(lines, maxChars = 390) {
  const out = [];
  for (const raw of lines) {
    const line = raw.trim().slice(0, maxChars);
    if (!line) continue;
    const last = out[out.length - 1];
    if (last && last.length + 1 + line.length <= maxChars) out[out.length - 1] = `${last} ${line}`;
    else out.push(line);
  }
  return out;
}
async function checkAgainstChannelSpec(spec, post, opts = {}) {
  var _a2, _b;
  const problems = [];
  const add = (checkId, message) => problems.push({ checkId, field: PREFLIGHT_SPEC_FIELDS[checkId] || MONTH_FILL_SPEC_FIELDS[checkId] || "spec", message });
  const meta = post.aiMeta || {};
  const image = String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
  const video = String(post.videoUrl || "").trim();
  const needsVideo2 = meta.needsVideo === true || meta.videoPending === true;
  if (spec.media.kind === "image" && !image && !video) add("media.required", `${spec.channel} needs an image or a video.`);
  if (spec.media.kind === "video" && !video && !needsVideo2) add("media.required", `${spec.channel} needs a video.`);
  if (spec.media.thumbnailRequired && video && !(typeof meta.thumbnailUrl === "string" && meta.thumbnailUrl.trim())) add("media.thumbnail-required", "YouTube needs a thumbnail.");
  for (const url of [image, video].filter(Boolean)) {
    if (!/^https:\/\//i.test(url) || /^https:\/\/(localhost|127\.|0\.0\.0\.0)/i.test(url)) add("media.public-path", `Media must be a public https URL: ${url.slice(0, 120)}.`);
  }
  if (image && opts.imageSize && spec.media.size) {
    const problem = strictSizeProblem(opts.imageSize, __spreadValues({}, spec.media.size));
    if (problem) add("media.channel-aspect", problem);
  }
  if (image && opts.imageSize && spec.media.maxWidth && opts.imageSize.width > spec.media.maxWidth) add("media.channel-aspect", `${spec.channel} image is ${opts.imageSize.width}px wide; the maximum is ${spec.media.maxWidth}px.`);
  const sourceText = [image, String(meta.imageSourceUrl || ""), String(meta.imageOriginalUrl || ""), String(meta.imageAlt || "")].join("\n");
  for (const b of spec.media.bannedSources) if (b.pattern.test(sourceText)) add("media.allowed-source", b.reason);
  if (image && meta.imageSource === "ai" && !spec.media.allowedSources.includes("ai")) add("media.allowed-source", `${spec.brand} posts do not use AI images on ${spec.channel}; use a gallery still or a site screenshot.`);
  const voice = String(meta.videoVoice || "").trim();
  if (video && voice && voice !== "platform:elevenlabs" && !spec.voice.voiceIds.includes(voice) && /^[A-Za-z0-9]{16,}$/.test(voice)) add("video.voice", "Only the Rob-HSKRG voice is allowed.");
  if ((video || needsVideo2) && spec.media.kind === "video" && socialPostIsShort(post)) {
    const script = voiceoverScriptOf(meta);
    const gate = script ? shortScriptGate(script) : null;
    if (gate && !gate.ok) add("video.min-duration", gate.problems.join(" "));
  }
  const text2 = `${post.caption || ""}
${post.title || ""}`;
  for (const w of spec.text.brandWords) {
    const hits = text2.toLowerCase().split(w.word.toLowerCase()).length - 1;
    if (hits > 1 && wordUsed(text2, w.word)) add("text.word-frequency", `"${w.word}" is used ${hits} times; at most once a post.`);
    for (const a of w.avoid) if (wordUsed(text2, a)) add("text.word-frequency", `"${a}" is not allowed (${w.prompt}).`);
  }
  for (const n of spec.text.notOffered) if (n && text2.toLowerCase().includes(n.toLowerCase())) add("claims.product-facts", `Claims "${n}", which is not offered.`);
  if ((_b = opts.posts) == null ? void 0 : _b.length) {
    const r = monthRepeatOnPlatform(__spreadProps(__spreadValues({}, post), { status: "draft" }), opts.posts.filter((p) => p.id !== post.id), { timeZone: spec.repetition.timeZone });
    if (r.repeat) add(`month.repeat-${r.kind}`, r.reason);
  }
  const kind = socialPreflightKind(post, "approve", spec.preflightBrand);
  const run = await runPreflight(socialPreflightRegistry(), { post, stage: "approve", brand: __spreadProps(__spreadValues({}, spec.preflightBrand), { requireImageVision: false }), siblings: opts.siblings, facts: opts.facts }, { kind, channel: spec.channel });
  for (const f of run.failures) if (!problems.some((p) => p.checkId === f.checkId)) add(f.checkId, f.reason);
  return { ok: problems.length === 0, problems };
}
function shapeCopyToSpec(spec, text2, opts = {}) {
  var _a2;
  if (spec.media.kind === "video" || spec.channel === "youtube" || spec.channel === "tiktok") return { text: text2, changes: [] };
  const noEmoji = spec.text.emoji ? [] : [spec.channel];
  const out = adaptFeedCopy(text2, spec.channel, { noEmojiChannels: noEmoji, linkUrl: (_a2 = opts.linkUrl) != null ? _a2 : null });
  return { text: out.text, changes: out.changes };
}
function specProblemsAsAvoid(check) {
  return check.problems.map((p) => `Previous try failed ${p.checkId}: ${p.message}`.slice(0, 240));
}
var PREFLIGHT_SPEC_FIELDS = {
  "channel.allowed-for-brand": "publish.allowed",
  "post.channel-policy": "media.kind, media.thumbnailRequired, text.maxChars, text.titleRequired, text.descriptionRequired",
  "text.youtube-title-length": "text.titleMax",
  "link.valid-utm": "text.link, text.utmRequired",
  "text.marketing-ban": "text.marketingBan",
  "text.brand-fit": "text.brandKey, text.otherBrands",
  "schedule.one-per-channel-per-day": "repetition.onePerChannelPerDay",
  "media.public-path": "media.publicHttps",
  "media.public-fetch": "media.publicHttps",
  "image.required-for-feed": "media.kind",
  "preflight.target-matches-post": "media.kind",
  "video.not-shared-same-channel": "media.ownVideoFile",
  "video.render-version": "voice.renderVersion",
  "video.shake": "media.maxShakePx",
  "image.caption-required": "media.captionBand",
  "image.framed-still": "media.framedStills",
  "image.gallery-confirmed": "media.galleryConfirmed",
  "image.instagram-framing": "media.framedStills",
  "media.channel-aspect": "media.size, media.aspect, media.maxWidth",
  "media.youtube-thumbnail-size": "media.thumbnailMaxBytes",
  "publish.platform-id": "publish.proofRequired",
  "publish.no-duplicate": "publish.noDuplicate",
  "post.code-fix-keeps-body": "text.keepBodyOnFix",
  "text.hashtag-duplicates": "text.maxHashtags, text.hashtagsOnce, text.oneHashtagBlock",
  "text.banned-words": "text.bannedWords",
  "text.emoji-policy": "text.emoji",
  "claims.product-facts": "text.productFacts, text.comingSoon, text.notOffered",
  "image.current-ui": "media.currentUiOnly, media.allowedSources",
  "image.matches-caption": "media.matchCaption",
  "video.min-duration": "voice.shortPace.minSeconds, voice.shortPace.scriptWords",
  "video.voice-pace": "voice.shortPace.maxWordsPerSecond, voice.shortPace.speed",
  "video.scene-readable": "voice.shortPace.minSceneSeconds"
};
var MONTH_FILL_SPEC_FIELDS = {
  "month.repeat-idea": "repetition.avoidIdeas",
  "month.repeat-asset": "repetition.avoidAssets",
  "month.repeat-content": "repetition.avoidIdeas",
  "text.word-frequency": "text.brandWords",
  "media.required": "media.kind",
  "media.thumbnail-required": "media.thumbnailRequired",
  "media.allowed-source": "media.allowedSources, media.bannedSources",
  "video.voice": "voice.voiceIds",
  "video.hard-guard": "media.bannedSources, voice.voiceIds"
};
function channelSpecHasField(spec, path) {
  return path.split(",").map((s) => s.trim()).filter(Boolean).every((p) => {
    let cur = spec;
    for (const k of p.split(".")) {
      if (!cur || typeof cur !== "object" || !(k in cur)) return false;
      cur = cur[k];
    }
    return true;
  });
}
function specGaps(failedChecks, selfCheck) {
  if (!selfCheck || !selfCheck.ok) return [];
  return failedChecks.filter((c) => c && c !== "preflight.missing");
}

// src/idea-pool.ts
var MIN_IDEA = 8;
var MAX_IDEA = 160;
function cleanIdeaText(t) {
  let v = String(t != null ? t : "").replace(/\s+/g, " ").trim().replace(/^["'“”‘’]+|["'“”‘’]+$/g, "").trim();
  v = v.replace(/^simplify\s+/i, "").replace(/\.\s*simplify\s+/i, ": ");
  v = v.replace(/[.!]+$/, "").trim();
  if (!v) return "";
  v = v.charAt(0).toUpperCase() + v.slice(1);
  return v.length >= MIN_IDEA && v.length <= MAX_IDEA ? v : "";
}
var PRODUCT_TEMPLATES = [
  (n) => `How to choose the right ${n} for your home`,
  (n) => `${n}: what to check before you buy`,
  (n) => `${n} care: simple habits that make it last`,
  (n) => `Where ${n} works best, room by room`,
  (n) => `${n}: the questions customers ask us most`
];
var SERVICE_TEMPLATES = [
  (n) => `How ${n} works, step by step`,
  (n) => `${n}: what to have ready before you call`,
  (n) => `${n}: the questions customers ask us most`,
  (n) => `${n}: common mistakes to avoid`
];
var SEASONAL = {
  "01": ["New year, new {n} plans: where to start", "January deals on {n}: what to look for", "Winter and {n}: what the cold changes"],
  "02": ["Planning {n} before the spring rush", "Winter wear and {n}: what to check now"],
  "03": ["Spring planning for {n}: start here", "Spring cleaning and your {n}"],
  "04": ["Spring {n} projects that pay off", "Getting ahead of the busy season for {n}"],
  "05": ["Summer-ready {n}: what to sort out now", "Long weekend {n} projects"],
  "06": ["Summer {n}: what works in the heat", "Quick summer {n} wins"],
  "07": ["Mid-summer {n} check-up", "Summer {n} projects before school starts"],
  "08": ["Back-to-school season and your {n}", "End-of-summer {n} deals"],
  "09": ["Fall {n} plans before the cold sets in", "Fall checklist for {n}"],
  "10": ["Before winter: {n} projects to finish now", "Fall weather and {n}: what to know"],
  "11": ["Getting {n} done before the holidays", "Winter prep for {n}"],
  "12": ["Holiday season and your {n} plans", "Year-end {n} projects to finish before January", "Winter weather and {n}: what the cold changes", "Planning {n} for the new year"]
};
var LOCAL_TEMPLATES = [
  (n, c) => `${capFirst(n)} in ${c}: what locals ask us most`,
  (n, c) => `Shopping local for ${n} in ${c}`,
  (n, c) => `${c} weather and your ${n}`
];
function capFirst(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function ideaKey(text2) {
  return socialContentHash(text2);
}
function buildIdeaPool(src) {
  var _a2, _b, _c, _d, _e;
  const groups = { kit: [], catalog: [], compare: [], seasonal: [], local: [], blog: [], capability: [], fact: [] };
  const kit = src.kit || {};
  const kitLists = [(_b = (_a2 = kit.growth) == null ? void 0 : _a2.smm) == null ? void 0 : _b.angles, (_d = (_c = kit.growth) == null ? void 0 : _c.ads) == null ? void 0 : _d.hooks, (_e = kit.icp) == null ? void 0 : _e.pains].map((l) => (l || []).map(cleanIdeaText).filter(Boolean));
  for (let i = 0; kitLists.some((l) => i < l.length); i++) for (const l of kitLists) if (l[i]) groups.kit.push(l[i]);
  const items = (src.catalog || []).map((c) => __spreadProps(__spreadValues({}, c), { name: String(c.name || "").trim() })).filter((c) => c.name);
  const perItem = items.map((c) => {
    const lower2 = c.name;
    const templates = c.kind === "service" ? SERVICE_TEMPLATES : PRODUCT_TEMPLATES;
    return [...c.angles || [], ...templates.map((t) => t(lower2))].map(cleanIdeaText).filter(Boolean);
  });
  for (let i = 0; perItem.some((l) => i < l.length); i++) for (const l of perItem) if (l[i]) groups.catalog.push(l[i]);
  const products = items.filter((c) => c.kind !== "service");
  for (let i = 0; i < products.length; i++)
    for (let j = i + 1; j < products.length; j++) {
      const v = cleanIdeaText(`${products[i].name} or ${products[j].name}: which fits your space`);
      if (v) groups.compare.push(v);
    }
  const noun = String(src.noun || "").trim();
  const mm = String(src.month || "").slice(5, 7);
  if (noun && SEASONAL[mm]) for (const t of SEASONAL[mm]) groups.seasonal.push(cleanIdeaText(t.replace(/\{n\}/g, noun)));
  const city = String(src.city || "").trim();
  if (noun && city) for (const t of LOCAL_TEMPLATES) groups.local.push(cleanIdeaText(t(noun, city)));
  for (const b of src.blogTitles || []) groups.blog.push(cleanIdeaText(b));
  for (const c of src.capabilities || []) {
    groups.capability.push(cleanIdeaText(c.problem));
    if (c.solution) groups.capability.push(cleanIdeaText(`${c.title}: ${c.solution}`));
  }
  for (const f of src.facts || []) groups.fact.push(cleanIdeaText(f));
  const order = ["kit", "catalog", "seasonal", "local", "blog", "compare", "capability", "fact"];
  const lists = order.map((s) => ({ s, l: groups[s].filter(Boolean) }));
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (let i = 0; lists.some((x) => i < x.l.length); i++) {
    for (const { s, l } of lists) {
      const t = l[i];
      if (!t) continue;
      const k = ideaKey(t);
      if (!k || seen.has(k)) continue;
      seen.add(k);
      out.push({ text: t, source: s });
    }
  }
  return out;
}
var DEAD = /* @__PURE__ */ new Set(["canceled", "cancelled", "failed", "deleted", "rejected", "archived"]);
var DAY_MS4 = 864e5;
function monthKey(at, timeZone) {
  if (!at) return "";
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "";
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit" }).format(new Date(t)).slice(0, 7);
}
function atMs(p) {
  const at = String(p.status) === "published" && p.publishedAt ? p.publishedAt : p.scheduledAt;
  if (!at) return NaN;
  return at instanceof Date ? at.getTime() : Date.parse(String(at));
}
function topicKey(p) {
  const meta = p.aiMeta || {};
  const topic = typeof meta.topic === "string" ? meta.topic : "";
  const hook = String(p.caption || p.title || "").split("\n").find((l) => l.trim()) || "";
  const basis = topic || hook;
  return basis ? socialContentHash(basis) : "";
}
function channelUses(posts, timeZone) {
  var _a2;
  const out = /* @__PURE__ */ new Map();
  for (const p of posts) {
    if (DEAD.has(String(p.status || "").toLowerCase())) continue;
    const k = topicKey(p);
    if (!k) continue;
    const ch2 = String(p.channel || "");
    const u = out.get(ch2) || { month: /* @__PURE__ */ new Map(), last: /* @__PURE__ */ new Map(), video: /* @__PURE__ */ new Set() };
    out.set(ch2, u);
    const t = atMs(p);
    const m = monthKey(Number.isFinite(t) ? new Date(t) : null, timeZone);
    if (m) {
      const s = u.month.get(m) || /* @__PURE__ */ new Set();
      s.add(k);
      u.month.set(m, s);
    }
    if (Number.isFinite(t)) u.last.set(k, Math.max((_a2 = u.last.get(k)) != null ? _a2 : -Infinity, t));
    if (isVideoPost2(p)) u.video.add(k);
  }
  return out;
}
function planIdeasForSlots(opts) {
  var _a2;
  const tz = opts.timeZone || "America/New_York";
  const recentMs = ((_a2 = opts.recentDays) != null ? _a2 : 90) * DAY_MS4;
  const pool = opts.pool.map((p) => typeof p === "string" ? cleanIdeaText(p) || String(p).trim() : p.text).filter(Boolean).map((text2) => ({ text: text2, key: ideaKey(text2) })).filter((p) => p.key);
  const avoid = new Set((opts.avoid || []).map(ideaKey).filter(Boolean));
  const uses = channelUses(opts.posts, tz);
  const planned = /* @__PURE__ */ new Map();
  const ideas = [];
  let shortfall = 0;
  for (const slot of opts.slots) {
    const at = slot.scheduledAt instanceof Date ? slot.scheduledAt.getTime() : Date.parse(String(slot.scheduledAt));
    const month = monthKey(Number.isFinite(at) ? new Date(at) : null, tz);
    const channels = slot.channels.map(String);
    const blocked = (k) => avoid.has(k) || channels.some((c) => {
      var _a3, _b;
      const u = uses.get(c);
      if ((_a3 = u == null ? void 0 : u.month.get(month)) == null ? void 0 : _a3.has(k)) return true;
      if (slot.video && (u == null ? void 0 : u.video.has(k))) return true;
      return Boolean((_b = planned.get(`${c}|${month}`)) == null ? void 0 : _b.has(k));
    });
    const lastUse = (k) => Math.max(-Infinity, ...channels.map((c) => {
      var _a3, _b;
      return (_b = (_a3 = uses.get(c)) == null ? void 0 : _a3.last.get(k)) != null ? _b : -Infinity;
    }));
    const open = pool.filter((p) => !blocked(p.key));
    const fresh = open.find((p) => !Number.isFinite(lastUse(p.key)) || at - lastUse(p.key) >= recentMs);
    const fallback = fresh ? void 0 : [...open].sort((a, b) => lastUse(a.key) - lastUse(b.key))[0];
    const pick3 = fresh || fallback;
    if (!pick3) {
      ideas.push("");
      shortfall += 1;
      continue;
    }
    for (const c of channels) {
      const key = `${c}|${month}`;
      const s = planned.get(key) || /* @__PURE__ */ new Set();
      s.add(pick3.key);
      planned.set(key, s);
    }
    ideas.push(pick3.text);
  }
  return { ideas, shortfall };
}
function ideaPoolCapacity(opts) {
  var _a2;
  const tz = opts.timeZone || "America/New_York";
  const recentMs = ((_a2 = opts.recentDays) != null ? _a2 : 90) * DAY_MS4;
  const keys = [...new Set(opts.pool.map((p) => ideaKey(typeof p === "string" ? p : p.text)).filter(Boolean))];
  const uses = channelUses(opts.posts, tz);
  const groups = /* @__PURE__ */ new Map();
  for (const s of opts.slots) {
    const month = monthKey(s.scheduledAt instanceof Date ? s.scheduledAt : String(s.scheduledAt), tz);
    for (const c of s.channels.map(String)) {
      const g = groups.get(`${c}|${month}`) || { channel: c, month, slots: [] };
      g.slots.push(__spreadProps(__spreadValues({}, s), { channels: [c] }));
      groups.set(`${c}|${month}`, g);
    }
  }
  const rows = [];
  for (const g of groups.values()) {
    const u = uses.get(g.channel);
    const usedMonth = (u == null ? void 0 : u.month.get(g.month)) || /* @__PURE__ */ new Set();
    const available = keys.filter((k) => !usedMonth.has(k));
    const firstAt = Math.min(...g.slots.map((s) => Date.parse(String(s.scheduledAt instanceof Date ? s.scheduledAt.toISOString() : s.scheduledAt))));
    const fresh = available.filter((k) => {
      const last = u == null ? void 0 : u.last.get(k);
      return last === void 0 || firstAt - last >= recentMs;
    });
    const plan = planIdeasForSlots({ pool: opts.pool, posts: opts.posts, slots: g.slots, timeZone: tz, recentDays: opts.recentDays });
    rows.push({ channel: g.channel, month: g.month, open: g.slots.length, available: available.length, fresh: fresh.length, shortfall: plan.shortfall });
  }
  return rows.sort((a, b) => a.month.localeCompare(b.month) || a.channel.localeCompare(b.channel));
}
function ideaCapacityLines(rows) {
  return rows.map((r) => `${r.channel} ${r.month}: ${r.open} open, ${r.available} ideas (${r.fresh} not used in 90 days), short ${r.shortfall}`);
}
function ideaCapacityPreflightEvent(input) {
  const short2 = input.rows.filter((r) => r.shortfall > 0);
  if (!short2.length) return null;
  const month = short2[0].month;
  const label = input.brandLabel || input.brand;
  return __spreadProps(__spreadValues({
    brand: input.brand
  }, input.brandLabel ? { brandLabel: input.brandLabel } : {}), {
    desk: "Social",
    itemId: `idea-capacity:${month}`,
    itemTitle: `${label} idea pool is short for ${month}`,
    itemUrl: input.itemUrl || "",
    checkIds: ["month.idea-capacity"],
    body: [
      `Why it failed: the idea pool cannot fill every open slot without repeating an idea on its channel this month (month.repeat-idea holds).`,
      ...short2.map((r) => `- ${r.channel} ${r.month}: ${r.open} open slot(s), ${r.available} unused idea(s), short ${r.shortfall}.`),
      `What it takes to pass: add products or services to the brand's idea catalog, publish blog posts, or add social angles, ad hooks or pains to the brand kit. Then run the fill again.`
    ].join("\n"),
    event: "failed"
  });
}

// src/image-source-mix.ts
var IMAGE_MIX_SOURCES = ["own", "unsplash", "ai", "recycled"];
var DEFAULT_IMAGE_MIX_MAX_SHARE = 0.5;
var DEFAULT_IMAGE_MIX_WEIGHTS = { own: 1, unsplash: 1, ai: 1, recycled: 0.5 };
function imageMixRuleFor(policy, channel) {
  var _a2, _b, _c;
  const base = policy || {};
  const ch2 = ((_a2 = base.channels) == null ? void 0 : _a2[String(channel || "").toLowerCase()]) || {};
  const forbidden = [.../* @__PURE__ */ new Set([...base.forbidden || [], ...ch2.forbidden || []])];
  return __spreadValues(__spreadValues({
    maxShare: clampShare((_c = (_b = ch2.maxShare) != null ? _b : base.maxShare) != null ? _c : DEFAULT_IMAGE_MIX_MAX_SHARE),
    weights: __spreadValues(__spreadValues(__spreadValues({}, DEFAULT_IMAGE_MIX_WEIGHTS), base.weights || {}), ch2.weights || {})
  }, ch2.allowed || base.allowed ? { allowed: ch2.allowed || base.allowed } : {}), forbidden.length ? { forbidden } : {});
}
function clampShare(n) {
  return Number.isFinite(n) ? Math.min(1, Math.max(0.05, n)) : DEFAULT_IMAGE_MIX_MAX_SHARE;
}
function mixSourceOfPool(source) {
  if (source === "unsplash") return "unsplash";
  if (source === "recycled") return "recycled";
  return "own";
}
var MIX = new Set(IMAGE_MIX_SOURCES);
var OWN_SOURCES = /* @__PURE__ */ new Set(["gallery", "screenshot", "screenshots", "site", "wp", "wordpress", "library", "staff_screenshot", "client_site", "feature_proof", "portal"]);
function imageMixSourceOf(meta) {
  const m = meta || {};
  const explicit = String(m.imageMixSource || "");
  if (MIX.has(explicit)) return explicit;
  const pool = m.imagePool && typeof m.imagePool === "object" ? m.imagePool : null;
  if (typeof m.recycledFrom === "string" && m.recycledFrom || m.recycledImageFrom && typeof m.recycledImageFrom === "object" || (pool == null ? void 0 : pool.source) === "recycled") return "recycled";
  const src = String(m.imageSource || "").toLowerCase();
  const credit = m.imageCredit && typeof m.imageCredit === "object" ? m.imageCredit : null;
  if (src === "unsplash" || (credit == null ? void 0 : credit.source) === "unsplash" || (pool == null ? void 0 : pool.source) === "unsplash") return "unsplash";
  if (src === "ai" || m.syntheticMedia === true) return "ai";
  if (OWN_SOURCES.has(src) || (pool == null ? void 0 : pool.source) || m.galleryUrl || m.imageSourceUrl || m.screenshot === true) return "own";
  return null;
}
function postImageMixSource(post) {
  if (isVideoPost2(post)) return null;
  const hasImage = (post.imageUrls || []).some((u) => String(u || "").trim()) || Boolean((post.aiMeta || {}).imageSourceUrl);
  return hasImage ? imageMixSourceOf(post.aiMeta) : null;
}
var DEAD2 = /* @__PURE__ */ new Set(["canceled", "cancelled", "failed", "deleted", "rejected", "archived"]);
function monthKey2(at, tz) {
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at || ""));
  if (!Number.isFinite(t)) return "";
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit" }).format(new Date(t)).slice(0, 7);
}
function postTime(p) {
  return String(p.status || "") === "published" && p.publishedAt ? p.publishedAt : p.scheduledAt;
}
function emptyMixCounts() {
  return { own: 0, unsplash: 0, ai: 0, recycled: 0 };
}
function channelImageSourceMix(posts, opts) {
  const tz = opts.timeZone || "America/New_York";
  const channel = String(opts.channel || "").toLowerCase();
  const month = monthKey2(opts.at, tz);
  const skip5 = new Set(opts.excludeIds || []);
  const counts = emptyMixCounts();
  let unknown = 0;
  for (const p of posts) {
    if (skip5.has(p.id) || String(p.channel || "").toLowerCase() !== channel || DEAD2.has(String(p.status || "").toLowerCase())) continue;
    if (!month || monthKey2(postTime(p), tz) !== month) continue;
    if (isVideoPost2(p)) continue;
    const s = postImageMixSource(p);
    if (s) counts[s] += 1;
    else if ((p.imageUrls || []).some((u) => String(u || "").trim())) unknown += 1;
  }
  return { month, counts, total: IMAGE_MIX_SOURCES.reduce((n, s) => n + counts[s], 0), unknown };
}
function imageSourceOrder(input) {
  var _a2;
  const rule = input.rule || {};
  const maxShare = clampShare((_a2 = rule.maxShare) != null ? _a2 : DEFAULT_IMAGE_MIX_MAX_SHARE);
  const weights = __spreadValues(__spreadValues({}, DEFAULT_IMAGE_MIX_WEIGHTS), rule.weights || {});
  const forbidden = /* @__PURE__ */ new Set([...rule.forbidden || [], ...input.forbidden || []]);
  const allowedOnly = rule.allowed ? new Set(rule.allowed) : null;
  const avail = new Set(input.available);
  const skipped = [];
  const usable = [];
  for (const s of IMAGE_MIX_SOURCES) {
    if (forbidden.has(s)) skipped.push({ source: s, reason: "spec-forbidden on this channel" });
    else if (allowedOnly && !allowedOnly.has(s)) skipped.push({ source: s, reason: "not in the brand mix for this channel" });
    else if (!avail.has(s)) skipped.push({ source: s, reason: "not available here" });
    else if (!(weights[s] > 0)) skipped.push({ source: s, reason: "weight 0 in the brand mix" });
    else usable.push(s);
  }
  const counts = input.counts;
  const total = IMAGE_MIX_SOURCES.reduce((n, s) => n + (counts[s] || 0), 0);
  const wsum = usable.reduce((n, s) => n + weights[s], 0) || 1;
  const score = (s) => {
    const target = weights[s] / wsum;
    const after = ((counts[s] || 0) + 1) / (total + 1);
    return { over: usable.length > 1 && after > maxShare + 1e-9, deficit: (counts[s] || 0) - target * (total + 1), target };
  };
  const order = [...usable].sort((a, b) => {
    const A = score(a);
    const B = score(b);
    if (A.over !== B.over) return A.over ? 1 : -1;
    if (Math.abs(A.deficit - B.deficit) > 1e-9) return A.deficit - B.deficit;
    return IMAGE_MIX_SOURCES.indexOf(a) - IMAGE_MIX_SOURCES.indexOf(b);
  });
  return { order, counts, total, skipped, maxShare };
}
function forbiddenMixSourcesForSpec(input) {
  if (input.allowAi === false) return ["ai"];
  if (input.allowedSources && !input.allowedSources.includes("ai")) return ["ai"];
  return [];
}
async function imageMixCandidates(opts) {
  var _a2, _b;
  const forbidden = [...opts.forbidden || [], ...opts.allowAi === false ? ["ai"] : []];
  const byMix = (s) => opts.pool.filter((p) => mixSourceOfPool(p.source) === s);
  const available = [];
  if (byMix("own").length) available.push("own");
  if (byMix("recycled").length) available.push("recycled");
  if (opts.unsplash || byMix("unsplash").length) available.push("unsplash");
  if (opts.ai) available.push("ai");
  const mix = channelImageSourceMix(opts.posts, { channel: opts.channel, at: opts.at, timeZone: opts.timeZone, excludeIds: opts.excludeIds });
  const order = imageSourceOrder({ counts: mix.counts, available, rule: opts.rule, forbidden });
  const notes = order.skipped.map((s) => ({ source: s.source, reason: s.source === "ai" && s.reason === "not available here" ? "no AI image maker is wired" : s.source === "own" && s.reason === "not available here" ? "no own stills in the pool" : s.source === "recycled" && s.reason === "not available here" ? "no past stills to recycle" : s.source === "unsplash" && s.reason === "not available here" ? "Unsplash is not configured" : s.reason }));
  const per = Math.max(1, (_a2 = opts.perSource) != null ? _a2 : 3);
  const need = Math.max(1, (_b = opts.need) != null ? _b : 3);
  const candidates = [];
  const rankOpts = __spreadProps(__spreadValues({}, opts), { allowAi: forbidden.includes("ai") ? false : opts.allowAi });
  for (const s of order.order) {
    if (s === "ai") {
      candidates.push({ source: "ai", image: null });
      continue;
    }
    let items = byMix(s);
    if (s === "unsplash" && opts.unsplash && candidates.length < need) {
      const found = await opts.unsplash().catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "search failed" }));
      if (found.ok) items = [...items, ...found.images];
      else notes.push({ source: "unsplash", reason: `search failed: ${found.error}` });
      if (found.ok && !found.images.length) notes.push({ source: "unsplash", reason: "the search found no photo for this idea" });
    }
    const ranked = rankImagePool(items, rankOpts);
    if (!ranked.length) {
      if (items.length) notes.push({ source: s, reason: `no ${s} still is free on ${opts.channel} (all used this month or within 90 days, or already tried)` });
      continue;
    }
    for (const image of ranked.slice(0, per)) candidates.push({ source: s, image });
  }
  return { order, candidates, notes };
}
function mixCountsLine(counts) {
  const parts = IMAGE_MIX_SOURCES.filter((s) => (counts[s] || 0) > 0).map((s) => `${s} ${counts[s]}`);
  return parts.length ? parts.join(", ") : "none";
}
function imageSourceMixRows(posts, opts = {}) {
  var _a2;
  const tz = opts.timeZone || "America/New_York";
  const maxShare = clampShare((_a2 = opts.maxShare) != null ? _a2 : DEFAULT_IMAGE_MIX_MAX_SHARE);
  const groups = /* @__PURE__ */ new Map();
  for (const p of posts) {
    const channel = String(p.channel || "").toLowerCase();
    if (opts.channels && !opts.channels.includes(channel)) continue;
    const at = postTime(p);
    const month = monthKey2(at, tz);
    if (!month || opts.months && !opts.months.includes(month)) continue;
    if (!groups.has(`${channel}|${month}`)) groups.set(`${channel}|${month}`, { channel, month, at });
  }
  const rows = [];
  for (const g of groups.values()) {
    const m = channelImageSourceMix(posts, { channel: g.channel, at: g.at, timeZone: tz });
    if (!m.total && !m.unknown) continue;
    let topSource = null;
    for (const s of IMAGE_MIX_SOURCES) if (!topSource || m.counts[s] > m.counts[topSource]) topSource = s;
    const topShare = m.total ? m.counts[topSource] / m.total : 0;
    rows.push({ channel: g.channel, month: g.month, counts: m.counts, total: m.total, unknown: m.unknown, topShare: Math.round(topShare * 100) / 100, topSource: m.total ? topSource : null, overShare: m.total >= 3 && topShare > maxShare + 1e-9 });
  }
  return rows.sort((a, b) => a.month.localeCompare(b.month) || a.channel.localeCompare(b.channel));
}
function imageSourceMixLines(rows) {
  return rows.map((r) => `${r.channel} ${r.month}: ${mixCountsLine(r.counts)}${r.unknown ? `, no provenance ${r.unknown}` : ""}${r.topSource ? ` (top ${r.topSource} ${Math.round(r.topShare * 100)}%${r.overShare ? ", above the mix cap" : ""})` : ""}`);
}

// src/image-pool.ts
var STOP = new Set(
  "the and for with your you our from that this what when where how why are was were will can into about just than then them they their have has had not but all any its it\u2019s it's out who more most what\u2019s here there one two get got new best tips need know before after day days week month year make made use using some also each every very much many over under only".split(" ")
);
function poolWords(text2) {
  const out = [];
  for (const raw of String(text2 != null ? text2 : "").toLowerCase().split(/[^a-z0-9]+/)) {
    if (raw.length < 3 || STOP.has(raw)) continue;
    out.push(raw.length > 4 && raw.endsWith("s") && !raw.endsWith("ss") ? raw.slice(0, -1) : raw);
  }
  return out;
}
function words(list) {
  return [...new Set(list.flatMap(poolWords))];
}
function pathWords(url) {
  var _a2;
  try {
    const p = new URL(url).pathname;
    return poolWords(((_a2 = p.split("/").pop()) == null ? void 0 : _a2.replace(/\.[a-z0-9]+$/i, "")) || "");
  } catch (e) {
    return [];
  }
}
function https(url) {
  const u = String(url || "").trim();
  return /^https:\/\//i.test(u) ? u : "";
}
function poolImageFromGallery(item) {
  const url = https(item.url);
  if (!url) return null;
  const group = String(item.group || "");
  const screen = group === "brand_staff" || group === "client_staff" || group === "member";
  const site = group === "marketing_site" || group === "client_site";
  const source = screen ? "staff_screenshot" : site ? "site" : "gallery";
  const alt = String(item.alt || "").trim();
  return __spreadProps(__spreadValues({
    url,
    alt,
    source,
    keywords: words([alt, ...item.keywords || [], ...pathWords(url)])
  }, item.page ? { page: item.page } : {}), {
    hasOwnText: true,
    provenance: __spreadProps(__spreadValues({
      imageSource: "gallery",
      imageSourceUrl: url,
      galleryUrl: url,
      galleryConfirmed: true,
      screenshot: screen || site
    }, alt ? { imageAlt: alt } : {}), {
      imagePool: { source, group: group || null }
    })
  });
}
function poolImageFromSite(img) {
  const url = https(img.url);
  if (!url) return null;
  const alt = String(img.alt || "").trim();
  return __spreadProps(__spreadValues(__spreadValues({
    url,
    alt,
    source: "site",
    keywords: words([alt, ...pathWords(url), ...pathWords(img.page || "")])
  }, img.page ? { page: img.page } : {}), img.width && img.height ? { width: img.width, height: img.height } : {}), {
    provenance: __spreadProps(__spreadValues({
      imageSource: "gallery",
      imageSourceUrl: url,
      galleryUrl: url,
      galleryConfirmed: true,
      syntheticMedia: false
    }, alt ? { imageAlt: alt } : {}), {
      imagePool: { source: "site", page: img.page || null, crawledAt: img.crawledAt || null }
    })
  });
}
var DEAD3 = /* @__PURE__ */ new Set(["canceled", "cancelled", "failed", "deleted", "rejected", "archived"]);
function recycledPoolImages(posts) {
  var _a2;
  const rows = posts.filter((p) => !isVideoPost2(p) && !DEAD3.has(String(p.status || "").toLowerCase()) && String(p.status || "") !== "draft").map((p) => {
    const m = p.aiMeta || {};
    const url = https(m.imageSourceUrl) || https(m.galleryUrl) || https(m.imageOriginalUrl);
    const at = String(p.status) === "published" && p.publishedAt ? p.publishedAt : p.scheduledAt;
    const ms2 = at ? Date.parse(at instanceof Date ? at.toISOString() : String(at)) : NaN;
    return { p, m, url, ms: ms2, at: Number.isFinite(ms2) ? new Date(ms2).toISOString() : null };
  }).filter((r) => r.url).sort((a, b) => (Number.isFinite(b.ms) ? b.ms : 0) - (Number.isFinite(a.ms) ? a.ms : 0));
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const r of rows) {
    const key = imageSourceKey(r.url);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const alt = String(r.m.imageAlt || "").trim();
    const prov = imageProvenanceOf(r.m);
    out.push({
      url: r.url,
      alt,
      source: "recycled",
      keywords: words([alt, typeof r.m.topic === "string" ? r.m.topic : "", ...pathWords(r.url)]),
      hasOwnText: r.m.screenshot === true,
      provenance: __spreadProps(__spreadValues({}, prov), {
        imageSourceUrl: r.url,
        recycledImageFrom: { postId: r.p.id, channel: r.p.channel, at: r.at },
        imagePool: { source: "recycled", originalSource: (_a2 = prov.imageSource) != null ? _a2 : null }
      }),
      recycledFrom: { postId: r.p.id, channel: r.p.channel, at: r.at }
    });
  }
  return out;
}
function unsplashQueryForPost(input) {
  const topic = poolWords(input.topic).filter((w) => !/^\d+$/.test(w)).slice(0, 4);
  const industry = poolWords(input.industry);
  const city = poolWords(input.city);
  const all = [.../* @__PURE__ */ new Set([...industry, ...topic.filter((w) => !industry.includes(w)), ...city])];
  return all.slice(0, 8).join(" ");
}
function poolImagesFromUnsplash(json, input) {
  var _a2, _b, _c;
  const raw = ((_a2 = json == null ? void 0 : json.results) != null ? _a2 : []).filter((r) => {
    var _a3, _b2;
    return r.id && ((_a3 = r.urls) == null ? void 0 : _a3.raw) && ((_b2 = r.links) == null ? void 0 : _b2.download_location);
  });
  const byId = new Map(raw.map((r) => [String(r.id), r]));
  const out = [];
  for (const r of mapUnsplashResults({ results: raw }, input.utmSource)) {
    const api = byId.get(r.id);
    const rawUrl = String(((_b = api == null ? void 0 : api.urls) == null ? void 0 : _b.raw) || "");
    const url = https(rawUrl.split("?")[0]);
    if (!url) continue;
    const credit = { source: "unsplash", photoId: r.id, photographer: r.photographer, profileUrl: r.profileUrl, photoUrl: r.photoUrl };
    out.push(__spreadProps(__spreadValues({
      url,
      alt: r.alt,
      source: "unsplash",
      keywords: words([r.alt, input.query])
    }, r.width && r.height ? { width: r.width, height: r.height } : {}), {
      provenance: __spreadProps(__spreadValues({
        imageSource: "unsplash",
        imageSourceUrl: url,
        syntheticMedia: false
      }, r.alt ? { imageAlt: r.alt } : {}), {
        imageCredit: credit,
        imagePool: { source: "unsplash", query: input.query }
      }),
      unsplash: { photoId: r.id, downloadLocation: String(((_c = api == null ? void 0 : api.links) == null ? void 0 : _c.download_location) || ""), raw: rawUrl, query: input.query }
    }));
  }
  return out;
}
async function unsplashPoolSearch(input) {
  const key = String(input.key || "").trim();
  const query = String(input.query || "").trim();
  if (!key) return { ok: false, error: "Unsplash is not configured in this environment." };
  if (!query) return { ok: false, error: "No Unsplash query for this post." };
  try {
    const res = await (input.fetchImpl || fetch)(unsplashSearchUrl(query, input.orientation, input.page || 1), {
      headers: { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" },
      signal: AbortSignal.timeout(1e4)
    });
    if (!res.ok) return { ok: false, error: `Unsplash did not answer (HTTP ${res.status}).` };
    return { ok: true, images: poolImagesFromUnsplash(await res.json(), { utmSource: input.utmSource, query }) };
  } catch (e) {
    return { ok: false, error: "Unsplash search failed." };
  }
}
function buildImagePool(src) {
  var _a2;
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const banned = src.bannedSources || [];
  const push = (img) => {
    if (!img) return;
    const key = imageSourceKey(img.url);
    if (!key || seen.has(key)) return;
    const hay = `${img.url}
${img.alt}
${img.page || ""}`;
    if (banned.some((b) => b.pattern.test(hay))) return;
    seen.add(key);
    out.push(img);
  };
  for (const s of src.sitePhotos || []) push(poolImageFromSite(s));
  for (const g of src.gallery || []) {
    const img = poolImageFromGallery(g);
    if (img && src.kind === "client" && img.source === "staff_screenshot") continue;
    push(img);
  }
  if ((_a2 = src.recycle) != null ? _a2 : src.kind === "client") for (const r of recycledPoolImages(src.posts || [])) push(r);
  for (const u of src.unsplash || []) push(u);
  return out;
}
function channelCanvas(channel) {
  const r = conformTargetFor({ channel, format: "feed", kind: "image" });
  return r.ok && r.target ? { width: r.target.width, height: r.target.height } : null;
}
function poolAspectFit(img, canvas) {
  if (!canvas) return 1;
  if (!img.width || !img.height) return 0.5;
  const ratio = Math.abs(Math.log(img.width / img.height / (canvas.width / canvas.height)));
  const aspect2 = Math.max(0, 1 - ratio);
  const scale = Math.min(img.width / canvas.width, img.height / canvas.height);
  return Math.round((aspect2 * 0.7 + Math.min(1, scale) * 0.3) * 100) / 100;
}
function poolRelevance(img, topic) {
  const want = new Set(poolWords(topic));
  if (!want.size) return 0;
  return new Set(img.keywords.filter((k) => want.has(k))).size;
}
var TIER = { site: 0, gallery: 1, staff_screenshot: 2, recycled: 3, unsplash: 4 };
function rankImagePool(pool, opts) {
  var _a2;
  const channel = String(opts.channel || "").toLowerCase();
  const use = imageSourcesUsedOnChannel(opts.posts, { channel, at: opts.at, timeZone: opts.timeZone, minDays: (_a2 = opts.minDays) != null ? _a2 : RECYCLE_MIN_DAYS, excludeIds: opts.excludeIds });
  const exclude = new Set((opts.exclude || []).map((u) => imageSourceKey(u) || String(u).toLowerCase()).filter(Boolean));
  const canvas = channelCanvas(channel);
  const banned = opts.bannedSources || [];
  const seen = /* @__PURE__ */ new Set();
  const ranked = [];
  pool.forEach((img, i) => {
    const key = imageSourceKey(img.url);
    if (!key || seen.has(key) || use.blocked.has(key) || exclude.has(key)) return;
    if (opts.allowAi === false && String(img.provenance.imageSource || "") === "ai") return;
    const hay = `${img.url}
${img.alt}
${img.page || ""}`;
    if (banned.some((b) => b.pattern.test(hay))) return;
    seen.add(key);
    const u = use.onChannel.get(key);
    ranked.push(__spreadProps(__spreadValues({}, img), {
      i,
      rank: {
        unused: !u,
        lastUsedAt: u && u.lastMs ? new Date(u.lastMs).toISOString() : null,
        relevance: poolRelevance(img, opts.topic),
        fit: poolAspectFit(img, canvas),
        channelsThisMonth: use.monthAnyChannel.get(key) || 0
      }
    }));
  });
  ranked.sort((a, b) => {
    if (a.rank.unused !== b.rank.unused) return a.rank.unused ? -1 : 1;
    if (!a.rank.unused) {
      const la = a.rank.lastUsedAt ? Date.parse(a.rank.lastUsedAt) : 0;
      const lb = b.rank.lastUsedAt ? Date.parse(b.rank.lastUsedAt) : 0;
      if (la !== lb) return la - lb;
    }
    if (a.rank.relevance !== b.rank.relevance) return b.rank.relevance - a.rank.relevance;
    if (TIER[a.source] !== TIER[b.source]) return TIER[a.source] - TIER[b.source];
    if (a.rank.fit !== b.rank.fit) return b.rank.fit - a.rank.fit;
    if (a.rank.channelsThisMonth !== b.rank.channelsThisMonth) return a.rank.channelsThisMonth - b.rank.channelsThisMonth;
    return a.i - b.i;
  });
  return ranked.map((_b) => {
    var _c = _b, { i: _i } = _c, r = __objRest(_c, ["i"]);
    return r;
  });
}
function poolImageMeta(img, at = /* @__PURE__ */ new Date()) {
  return __spreadProps(__spreadValues({}, img.provenance), {
    imageSourceUrl: img.url,
    // PLAT-836 source mix: the post records which source its image came from.
    imageMixSource: mixSourceOfPool(img.source),
    galleryConfirmedAt: at.toISOString(),
    needsImage: false,
    imageError: null
  });
}
function planImagesForSlots(opts) {
  const planned = [];
  const picks = [];
  let shortfall = 0;
  opts.slots.forEach((slot, n) => {
    var _a2, _b, _c;
    const posts = [...opts.posts, ...planned];
    const rankOpts = {
      channel: slot.channel,
      at: slot.scheduledAt,
      posts,
      topic: slot.topic,
      timeZone: opts.timeZone,
      minDays: opts.minDays,
      allowAi: (_a2 = opts.allowAi) == null ? void 0 : _a2.call(opts, slot.channel),
      bannedSources: opts.bannedSources
    };
    let image = null;
    let source;
    if (opts.mix) {
      const m = opts.mix;
      const forbidden = [...((_b = m.forbidden) == null ? void 0 : _b.call(m, slot.channel)) || [], ...rankOpts.allowAi === false ? ["ai"] : []];
      const has = (s) => opts.pool.some((p) => mixSourceOfPool(p.source) === s);
      const available = ["own", "recycled"].filter(has);
      if (m.stock || has("unsplash")) available.push("unsplash");
      if ((_c = m.ai) == null ? void 0 : _c.call(m, slot.channel)) available.push("ai");
      const counts = channelImageSourceMix(posts, { channel: slot.channel, at: slot.scheduledAt, timeZone: opts.timeZone }).counts;
      const order = imageSourceOrder({ counts, available, rule: imageMixRuleFor(m.policy, slot.channel), forbidden });
      for (const s of order.order) {
        if (s === "ai") {
          source = "ai";
          break;
        }
        const [best] = rankImagePool(
          opts.pool.filter((p) => mixSourceOfPool(p.source) === s),
          __spreadProps(__spreadValues({}, rankOpts), { allowAi: forbidden.includes("ai") ? false : rankOpts.allowAi })
        );
        if (best) {
          image = best;
          source = s;
          break;
        }
        if (s === "unsplash" && m.stock) {
          source = "unsplash";
          break;
        }
      }
    } else {
      image = rankImagePool(opts.pool, rankOpts)[0] || null;
    }
    if (!image && !source) shortfall += 1;
    else
      planned.push({
        id: `image-plan-${n}`,
        channel: slot.channel,
        status: "draft",
        scheduledAt: slot.scheduledAt,
        imageUrls: image ? [image.url] : [`plan:${n}`],
        aiMeta: __spreadValues(__spreadValues({}, image ? { imageSourceUrl: image.url } : {}), source ? { imageMixSource: source } : image ? { imageMixSource: mixSourceOfPool(image.source) } : {})
      });
    picks.push(__spreadValues({ slot, image }, source ? { source } : {}));
  });
  return { picks, shortfall };
}
function monthOfSlot(at, tz) {
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "";
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit" }).format(new Date(t)).slice(0, 7);
}
function imagePoolCapacity(opts) {
  var _a2;
  const tz = opts.timeZone || "America/New_York";
  const own = opts.pool.filter((p) => p.source !== "unsplash");
  const groups = /* @__PURE__ */ new Map();
  for (const s of opts.slots) {
    const month = monthOfSlot(s.scheduledAt, tz);
    const k = `${s.channel}|${month}`;
    const g = groups.get(k) || { channel: String(s.channel), month, slots: [] };
    g.slots.push(s);
    groups.set(k, g);
  }
  const rows = [];
  for (const g of groups.values()) {
    const first = [...g.slots].sort((a, b) => Date.parse(String(a.scheduledAt instanceof Date ? a.scheduledAt.toISOString() : a.scheduledAt)) - Date.parse(String(b.scheduledAt instanceof Date ? b.scheduledAt.toISOString() : b.scheduledAt)))[0];
    const avail = rankImagePool(own, { channel: g.channel, at: first.scheduledAt, posts: opts.posts, timeZone: tz, minDays: opts.minDays, allowAi: (_a2 = opts.allowAi) == null ? void 0 : _a2.call(opts, g.channel), bannedSources: opts.bannedSources });
    const bySource = {};
    for (const a of avail) bySource[a.source] = (bySource[a.source] || 0) + 1;
    const plan = planImagesForSlots({ pool: own, posts: opts.posts, slots: g.slots, timeZone: tz, minDays: opts.minDays, allowAi: opts.allowAi, bannedSources: opts.bannedSources });
    const stock = Boolean(opts.stock);
    let mixRow = {};
    let mixShort = null;
    if (opts.mix) {
      const mixed = planImagesForSlots({ pool: opts.pool, posts: opts.posts, slots: g.slots, timeZone: tz, minDays: opts.minDays, allowAi: opts.allowAi, bannedSources: opts.bannedSources, mix: __spreadValues({ stock }, opts.mix) });
      const plannedMix = { own: 0, unsplash: 0, ai: 0, recycled: 0 };
      for (const p of mixed.picks) if (p.source) plannedMix[p.source] += 1;
      mixRow = { mix: channelImageSourceMix(opts.posts, { channel: g.channel, at: first.scheduledAt, timeZone: tz }).counts, plannedMix };
      mixShort = mixed.shortfall;
    }
    rows.push(__spreadValues({
      channel: g.channel,
      month: g.month,
      open: g.slots.length,
      available: avail.length,
      fresh: avail.filter((a) => a.rank.unused).length,
      bySource,
      ownShortfall: plan.shortfall,
      stock,
      shortfall: mixShort != null ? mixShort : stock ? 0 : plan.shortfall
    }, mixRow));
  }
  return rows.sort((a, b) => a.month.localeCompare(b.month) || a.channel.localeCompare(b.channel));
}
function imageCapacityLines(rows) {
  return rows.map((r) => {
    const by = Object.entries(r.bySource).map(([s, n]) => `${s} ${n}`).join(", ");
    const mix = r.mix && r.plannedMix ? `; source mix so far ${mixCountsLine(r.mix)}, planned ${mixCountsLine(r.plannedMix)}` : "";
    return `${r.channel} ${r.month}: ${r.open} open, ${r.available} stills (${r.fresh} never used there${by ? `; ${by}` : ""}), own short ${r.ownShortfall}, Unsplash ${r.stock ? "on" : "off"}, short ${r.shortfall}${mix}`;
  });
}
function imageCapacityPreflightEvent(input) {
  const short2 = input.rows.filter((r) => r.shortfall > 0);
  if (!short2.length) return null;
  const month = short2[0].month;
  const label = input.brandLabel || input.brand;
  return __spreadProps(__spreadValues({
    brand: input.brand
  }, input.brandLabel ? { brandLabel: input.brandLabel } : {}), {
    desk: "Social",
    itemId: `image-capacity:${month}`,
    itemTitle: `${label} image pool is short for ${month}`,
    itemUrl: input.itemUrl || "",
    checkIds: ["month.image-capacity"],
    body: [
      `Why it failed: the image pool cannot give every open image+text slot a still its channel has not had this month or in the last 90 days (month.repeat-asset holds).`,
      ...short2.map((r) => `- ${r.channel} ${r.month}: ${r.open} open slot(s), ${r.available} free still(s), short ${r.shortfall}.`),
      `What it takes to pass: set UNSPLASH_ACCESS_KEY on the deploy that runs the fill, re-crawl the site photos, or add stills to the gallery. Then run the fill again.`
    ].join("\n"),
    event: "failed"
  });
}

// src/lane-reuse.ts
var LANE_REUSE_RULES = {
  facebook: { kinds: ["short"], mode: "video" },
  linkedin: { kinds: ["short"], mode: "video" },
  google_business: { kinds: ["short"], mode: "cover" },
  tiktok: { kinds: ["video"], mode: "video", long: true }
};
var DEAD4 = /* @__PURE__ */ new Set(["cancelled", "canceled", "deleted", "archived", "rejected"]);
var SHORT_HOMES = /* @__PURE__ */ new Set(["youtube", "tiktok", "instagram"]);
var DAY = 864e5;
function ms(v) {
  if (!v) return NaN;
  return v instanceof Date ? v.getTime() : Date.parse(String(v));
}
function laneDayKey(at, timeZone = "America/New_York") {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms(at)));
}
function laneWeekKey(at, timeZone = "America/New_York") {
  const d2 = new Date(ms(at));
  const ymd = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(d2);
  const local = /* @__PURE__ */ new Date(`${ymd}T12:00:00Z`);
  const dow = (local.getUTCDay() + 6) % 7;
  local.setUTCDate(local.getUTCDate() - dow);
  return local.toISOString().slice(0, 10);
}
function groupOf(p) {
  const g = (p.aiMeta || {}).videoGroupId;
  if (typeof g === "string" && g.trim()) return g.trim();
  const k = p.videoUrl ? socialAssetKey(p) : "";
  return k ? `asset:${k}` : "";
}
function isShort2(p) {
  return /^(short|reel)$/i.test(String(p.format || "")) || isVideoPost2(p) && !/^video$/i.test(String(p.format || ""));
}
function isLong(p) {
  return /^video$/i.test(String(p.format || ""));
}
function usedOn(posts, channel) {
  const out = /* @__PURE__ */ new Set();
  for (const p of posts) {
    if (p.channel !== channel || DEAD4.has(String(p.status || ""))) continue;
    const g = groupOf(p);
    if (g) out.add(g);
    if (p.videoUrl) out.add(`asset:${socialAssetKey(p)}`);
    const reuse = (p.aiMeta || {}).laneReuse;
    if (reuse == null ? void 0 : reuse.groupKey) out.add(reuse.groupKey);
  }
  return out;
}
function planShortLaneReuse(input) {
  const tz = input.timeZone || "America/New_York";
  const posts = input.posts.filter((p) => !DEAD4.has(String(p.status || "")));
  const picks = [];
  const leftover = [];
  const planned = /* @__PURE__ */ new Map();
  const taken = (channel) => {
    if (!planned.has(channel)) planned.set(channel, usedOn(posts, channel));
    return planned.get(channel);
  };
  const sorted = [...input.slots].sort((a, b) => ms(a.scheduledAt) - ms(b.scheduledAt));
  for (const slot of sorted) {
    for (const channel of slot.channels) {
      const rule = LANE_REUSE_RULES[channel];
      if (!rule || !rule.kinds.includes(slot.kind)) {
        leftover.push({ slot, channel, reason: `no reuse rule for ${channel} ${slot.kind === "video" ? "long video" : "short"}` });
        continue;
      }
      const week = laneWeekKey(slot.scheduledAt, tz);
      const at = ms(slot.scheduledAt);
      const used = taken(channel);
      const repeatsOnChannel = (p) => monthRepeatOnPlatform(__spreadProps(__spreadValues({}, p), { id: `lane:${p.id}`, channel, status: "draft", scheduledAt: slot.scheduledAt, format: laneFormat(channel, rule.mode) }), posts, { timeZone: tz }).repeat;
      const free = (p) => {
        const g = groupOf(p);
        return Boolean(g) && !used.has(g) && !(p.videoUrl && used.has(`asset:${socialAssetKey(p)}`)) && !repeatsOnChannel(p);
      };
      const sameWeek = (p) => laneWeekKey(p.scheduledAt || p.publishedAt || /* @__PURE__ */ new Date(0), tz) === week;
      const byNearest = (a, b) => Math.abs(ms(a.scheduledAt) - at) - Math.abs(ms(b.scheduledAt) - at) || ms(a.scheduledAt) - ms(b.scheduledAt);
      const shorts = posts.filter((p) => SHORT_HOMES.has(p.channel) && isShort2(p) && groupOf(p));
      let master;
      let why = "";
      if (rule.long) {
        master = posts.filter((p) => isLong(p) && groupOf(p) && sameWeek(p) && free(p)).sort(byNearest)[0];
        why = "that week's long video";
        const month = new Date(at).toISOString().slice(0, 7);
        if (!master) {
          master = posts.filter((p) => isLong(p) && groupOf(p) && String(isoOf(p.scheduledAt) || "").slice(0, 7) === month && free(p)).sort(byNearest)[0];
          why = "a long video from this month that never ran on TikTok";
        }
        if (!master) {
          master = shorts.filter((p) => String(isoOf(p.scheduledAt) || "").slice(0, 7) === month && free(p)).sort(byNearest)[0];
          why = "a Short from this month that never ran on TikTok";
        }
      } else {
        const byWeek = input.match === "week";
        const day = laneDayKey(slot.scheduledAt, tz);
        const pool = shorts.filter((p) => (byWeek ? sameWeek(p) : laneDayKey(p.scheduledAt || p.publishedAt || /* @__PURE__ */ new Date(0), tz) === day) && free(p));
        master = pool.sort((a, b) => Number(b.channel === "youtube") - Number(a.channel === "youtube") || byNearest(a, b))[0];
        why = byWeek ? "that week's Short" : "that day's Short";
        if (!master && (input.spillDays || 0) > 0) {
          master = shorts.filter((p) => Math.abs(ms(p.scheduledAt) - at) <= (input.spillDays || 0) * DAY && free(p)).sort(byNearest)[0];
          why = `a Short within ${input.spillDays} days`;
        }
      }
      if (!master) {
        leftover.push({
          slot,
          channel,
          reason: rule.long ? `no long video that week and no Short this month that is new to ${channel}` : input.match === "week" ? `no Short that week that is new to ${channel} (a video never runs twice on one platform)` : `no Short that day that is new to ${channel} (one asset a day; a video never runs twice on one platform)`
        });
        continue;
      }
      const groupKey2 = groupOf(master);
      used.add(groupKey2);
      picks.push({ slot, channel, mode: rule.mode, master, groupKey: groupKey2, why });
    }
  }
  return { picks, leftover };
}
function laneFormat(channel, mode) {
  if (channel === "tiktok") return "video";
  void mode;
  return "feed";
}
var COVER_DROP = /* @__PURE__ */ new Set(["videoForm", "beatSheet", "voiceId", "renderVersion", "renderHash"]);
function laneSlotsInWindow(slots, now, through) {
  const start = now.getTime();
  const end = Date.parse(`${through}T23:59:59-05:00`);
  return slots.filter((s) => {
    const t = ms(s.scheduledAt);
    return Number.isFinite(t) && t > start && t <= end;
  });
}
function isoOf(v) {
  if (!v) return null;
  return v instanceof Date ? v.toISOString() : String(v);
}
function laneReuseDraft(pick3, opts = {}) {
  var _a2, _b;
  const m = pick3.master;
  const mm = m.aiMeta || {};
  const cover = String(mm.coverUrl || mm.thumbnailUrl || mm.posterUrl || "");
  const scheduledAt = pick3.slot.scheduledAt instanceof Date ? pick3.slot.scheduledAt.toISOString() : String(pick3.slot.scheduledAt);
  const carried = {};
  for (const k of ["topic", "source", "generation", "videoForm", "beatSheet", "voiceId", "renderVersion", "renderHash", "coverUrl", "thumbnailUrl"]) {
    if (pick3.mode === "cover" && COVER_DROP.has(k)) continue;
    if (mm[k] !== void 0 && mm[k] !== null) carried[k] = mm[k];
  }
  const laneReuse = { masterId: m.id, masterChannel: m.channel, groupKey: pick3.groupKey, mode: pick3.mode, why: pick3.why };
  if (pick3.mode === "cover") {
    return {
      channel: pick3.channel,
      format: "feed",
      caption: (_a2 = opts.caption) != null ? _a2 : String(m.caption || ""),
      title: String(m.title || ""),
      linkUrl: String(m.linkUrl || ""),
      imageUrls: cover ? [cover] : [],
      videoUrl: "",
      visibility: "public",
      scheduledAt,
      aiMeta: __spreadProps(__spreadValues({}, carried), {
        laneReuse: __spreadProps(__spreadValues({}, laneReuse), { awaitingCover: !cover }),
        imageSource: "video-cover",
        imageOriginalUrl: cover || void 0
      })
    };
  }
  const group = typeof mm.videoGroupId === "string" && mm.videoGroupId ? mm.videoGroupId : "";
  return {
    channel: pick3.channel,
    format: laneFormat(pick3.channel, pick3.mode),
    caption: (_b = opts.caption) != null ? _b : String(m.caption || ""),
    title: String(m.title || ""),
    linkUrl: String(m.linkUrl || ""),
    imageUrls: [],
    videoUrl: String(m.videoUrl || ""),
    visibility: "public",
    scheduledAt,
    aiMeta: __spreadProps(__spreadValues(__spreadValues(__spreadValues({}, carried), group ? { videoGroupId: group } : {}), m.videoUrl ? {} : { needsVideo: true }), {
      laneReuse
    })
  };
}
function cadenceLaneMakerProblems(input) {
  const reusedKey = new Set((input.reused || []).map((r) => `${r.channel}|${ms(r.slot.scheduledAt)}`));
  const open = /* @__PURE__ */ new Map();
  for (const slot of input.slots) {
    for (const channel of slot.channels) {
      if (input.hasMaker(slot, channel)) continue;
      if (reusedKey.has(`${channel}|${ms(slot.scheduledAt)}`)) continue;
      const k = `${channel}|${slot.kind}`;
      open.set(k, (open.get(k) || 0) + 1);
    }
  }
  return [...open.entries()].map(([k, n]) => {
    const [channel, kind] = k.split("|");
    const lane = `${channel} ${kind === "video" ? "long video" : kind}`;
    return { channel, kind, open: n, message: `social.cadence-lane-has-maker: ${lane} has ${n} planned slot(s) and no maker on this brand (no video maker and no Short to reuse). Turn the lane off or add a maker.` };
  });
}
async function attachLaneReuseCovers(store2, workspaceId, postIds, coverOf) {
  const out = [];
  if (!store2.updateSocialPost) return out;
  for (const id of postIds) {
    const p = await store2.getSocialPost(workspaceId, id);
    const lr = ((p == null ? void 0 : p.aiMeta) || {}).laneReuse;
    if (!p || !lr || lr.mode !== "cover" || (p.imageUrls || []).some((u) => String(u || "").trim())) continue;
    const master = lr.masterId ? await store2.getSocialPost(workspaceId, lr.masterId) : null;
    if (!master) continue;
    const mm = master.aiMeta || {};
    const cover = (coverOf ? await coverOf(master).catch(() => null) : null) || String(mm.coverUrl || mm.thumbnailUrl || mm.posterUrl || "");
    if (!cover) continue;
    const ok = await store2.updateSocialPost(workspaceId, id, __spreadProps(__spreadValues({}, p), { imageUrls: [cover], aiMeta: __spreadProps(__spreadValues({}, p.aiMeta || {}), { imageOriginalUrl: cover, imageSource: "video-cover", laneReuse: __spreadProps(__spreadValues({}, lr), { awaitingCover: false }) }) })).catch(() => false);
    if (ok) out.push(id);
  }
  return out;
}
var GBP_PROFILE_VIDEO_MAX_ATTEMPTS = 3;
function profileMeta(p) {
  const v = (p.aiMeta || {}).gbpProfileVideo;
  return v && typeof v === "object" ? v : null;
}
function gbpProfileVideosDue(input) {
  const now = (input.now || /* @__PURE__ */ new Date()).getTime();
  const done = /* @__PURE__ */ new Set();
  const tries = /* @__PURE__ */ new Map();
  for (const p of input.posts) {
    const m = profileMeta(p);
    const g = groupOf(p);
    if (!m || !g) continue;
    if (m.mediaName) done.add(g);
    tries.set(g, Math.max(tries.get(g) || 0, Number(m.attempts) || 0));
  }
  const live = (p) => {
    const st = String(p.status || "");
    if (st === "published") return true;
    return (st === "scheduled" || st === "publishing") && ms(p.scheduledAt) <= now;
  };
  const best = /* @__PURE__ */ new Map();
  for (const p of input.posts) {
    if (DEAD4.has(String(p.status || "")) || !SHORT_HOMES.has(p.channel) || !isShort2(p) || !live(p)) continue;
    if (!/^https:\/\//i.test(String(p.videoUrl || ""))) continue;
    const g = groupOf(p);
    if (!g || done.has(g) || (tries.get(g) || 0) >= GBP_PROFILE_VIDEO_MAX_ATTEMPTS) continue;
    const cur = best.get(g);
    if (!cur || Number(p.channel === "youtube") > Number(cur.channel === "youtube") || cur.channel !== "youtube" && ms(p.scheduledAt) < ms(cur.scheduledAt)) best.set(g, p);
  }
  return [...best.entries()].map(([groupKey2, master]) => ({ master, groupKey: groupKey2, videoUrl: String(master.videoUrl) })).sort((a, b) => ms(a.master.scheduledAt) - ms(b.master.scheduledAt));
}
async function runGbpProfileVideos(deps) {
  var _a2;
  const log = deps.log || (() => void 0);
  const due = gbpProfileVideosDue({ posts: deps.posts, now: deps.now }).slice(0, Math.max(0, (_a2 = deps.max) != null ? _a2 : 4));
  const uploaded = [];
  const failed = [];
  for (const d2 of due) {
    const prior = profileMeta(d2.master);
    try {
      const media = await deps.upload(d2.videoUrl);
      await deps.mark(d2.master.id, { videoUrl: d2.videoUrl, mediaName: media.name, uploadedAt: (deps.now || /* @__PURE__ */ new Date()).toISOString(), attempts: (Number(prior == null ? void 0 : prior.attempts) || 0) + 1 });
      uploaded.push(d2.master.id);
      log(`gbp profile video ${d2.master.id}: uploaded (${media.name})`);
    } catch (err) {
      const error = err instanceof Error ? err.message : String(err);
      await deps.mark(d2.master.id, { videoUrl: d2.videoUrl, error, attempts: (Number(prior == null ? void 0 : prior.attempts) || 0) + 1 }).catch(() => void 0);
      failed.push({ id: d2.master.id, error });
      log(`gbp profile video ${d2.master.id}: failed (${error})`);
    }
  }
  return { uploaded, failed };
}

// src/fill-month.ts
var LIVE = /* @__PURE__ */ new Set(["scheduled", "publishing", "published", "partial"]);
function keyOfUrl(url) {
  const u = String(url || "").trim();
  if (!u) return "";
  return u.split("?")[0].replace("/staff-video/unapproved/", "/staff-video/approved/").replace(/staff-video%2Funapproved%2F/i, "staff-video%2Fapproved%2F").toLowerCase();
}
function socialAssetKey(post) {
  var _a2;
  const meta = post.aiMeta || {};
  if (post.videoUrl) return `video:${keyOfUrl(post.videoUrl)}`;
  const group = typeof meta.videoGroupId === "string" ? meta.videoGroupId : "";
  if (group) return `pack:${group}`;
  const pack = meta.feedPack && typeof meta.feedPack === "object" ? meta.feedPack : null;
  const src = keyOfUrl(pack == null ? void 0 : pack.assetUrl) || keyOfUrl(meta.imageSourceUrl) || keyOfUrl(meta.imageOriginalUrl) || keyOfUrl((_a2 = post.imageUrls) == null ? void 0 : _a2[0]);
  return src ? `image:${src}` : "";
}
function imageSourceKey(url) {
  return keyOfUrl(url).replace(/^https?:\/\//, "").replace(/^www\./, "");
}
function imageSourceKeysOf(post) {
  var _a2;
  const meta = post.aiMeta || {};
  const pack = meta.feedPack && typeof meta.feedPack === "object" ? meta.feedPack : null;
  const keys = [pack == null ? void 0 : pack.assetUrl, meta.imageSourceUrl, meta.imageOriginalUrl, meta.galleryUrl, (_a2 = post.imageUrls) == null ? void 0 : _a2[0]].map(imageSourceKey).filter(Boolean);
  return [...new Set(keys)];
}
var IMAGE_TAKEN = /* @__PURE__ */ new Set(["draft", "approved", "scheduled", "publishing", "published", "partial"]);
function imageSourcesUsedOnChannel(posts, opts) {
  var _a2, _b, _c;
  const tz = opts.timeZone || "America/New_York";
  const minDays = (_a2 = opts.minDays) != null ? _a2 : RECYCLE_MIN_DAYS;
  const channel = String(opts.channel || "").toLowerCase();
  const atMs2 = opts.at ? opts.at instanceof Date ? opts.at.getTime() : Date.parse(String(opts.at)) : Date.now();
  const month = monthOf(Number.isFinite(atMs2) ? new Date(atMs2) : null, tz);
  const day = Number.isFinite(atMs2) ? new Date(atMs2).toISOString().slice(0, 10) : "";
  const skip5 = new Set(opts.excludeIds || []);
  const blocked = /* @__PURE__ */ new Set();
  const onChannel = /* @__PURE__ */ new Map();
  const monthAnyChannel = /* @__PURE__ */ new Map();
  for (const p of posts) {
    if (skip5.has(p.id) || isVideoPost2(p)) continue;
    const status = String(p.status || "draft");
    const keys = imageSourceKeysOf(p);
    if (!keys.length) continue;
    const ms2 = runAtMs(p);
    const sameChannel = String(p.channel || "").toLowerCase() === channel;
    if (IMAGE_TAKEN.has(status)) {
      const sameMonth = Boolean(month) && monthOf(Number.isFinite(ms2) ? new Date(ms2) : null, tz) === month;
      if (sameMonth) for (const k of keys) monthAnyChannel.set(k, (monthAnyChannel.get(k) || 0) + 1);
      if (!sameChannel) continue;
      for (const k of keys) {
        const cur = onChannel.get(k);
        const when = Number.isFinite(ms2) ? ms2 : 0;
        onChannel.set(k, { lastMs: Math.max((_b = cur == null ? void 0 : cur.lastMs) != null ? _b : 0, when), count: ((_c = cur == null ? void 0 : cur.count) != null ? _c : 0) + 1 });
      }
      const near = !Number.isFinite(ms2) || !Number.isFinite(atMs2) || Math.abs(atMs2 - ms2) < minDays * DAY_MS5;
      if (sameMonth || near) for (const k of keys) blocked.add(k);
      continue;
    }
    const cancel = (p.aiMeta || {}).monthFillCancel;
    if (sameChannel && status === "cancelled" && cancel && typeof cancel === "object" && day && Number.isFinite(ms2) && new Date(ms2).toISOString().slice(0, 10) === day) {
      for (const k of keys) blocked.add(k);
    }
  }
  return { blocked, onChannel, monthAnyChannel };
}
function rankStillsForChannel(items, opts) {
  const use = imageSourcesUsedOnChannel(opts.posts, opts);
  const exclude = new Set((opts.exclude || []).map(imageSourceKey).filter(Boolean));
  const seen = /* @__PURE__ */ new Set();
  const ranked = [];
  items.forEach((item, i) => {
    const key = imageSourceKey(item.url);
    if (!key || seen.has(key) || use.blocked.has(key) || exclude.has(key) || opts.banned && opts.banned(item)) return;
    seen.add(key);
    ranked.push({ item, i, key });
  });
  ranked.sort((a, b) => {
    const ua = use.onChannel.get(a.key);
    const ub = use.onChannel.get(b.key);
    if (!ua !== !ub) return ua ? 1 : -1;
    if (ua && ub && ua.lastMs !== ub.lastMs) return ua.lastMs - ub.lastMs;
    const ma = use.monthAnyChannel.get(a.key) || 0;
    const mb3 = use.monthAnyChannel.get(b.key) || 0;
    if (ma !== mb3) return ma - mb3;
    return a.i - b.i;
  });
  return ranked.map((r) => r.item);
}
function socialContentHash(text2) {
  const norm6 = String(text2 || "").toLowerCase().replace(/https?:\/\/\S+/g, " ").replace(/[#＃][\p{L}\p{N}_]+/gu, " ").replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 400);
  return norm6 ? preflightHash(norm6) : "";
}
function socialIdeaKey(post) {
  const meta = post.aiMeta || {};
  const topic = typeof meta.topic === "string" ? meta.topic : "";
  const hook = String(post.caption || post.title || "").split("\n").find((l) => l.trim()) || "";
  const basis = topic || hook;
  return basis ? socialContentHash(basis) : "";
}
function socialIdeaText(post) {
  const meta = post.aiMeta || {};
  const topic = typeof meta.topic === "string" ? meta.topic.trim() : "";
  const hook = String(post.caption || post.title || "").split("\n").find((l) => l.trim()) || "";
  return (topic || hook.trim()).replace(/\s+/g, " ").slice(0, 160);
}
function monthIdeasToAvoid(candidate, existing, opts = {}) {
  var _a2;
  const tz = opts.timeZone || "America/New_York";
  const month = monthOf(candidate.scheduledAt, tz);
  const video = isVideoPost2(candidate);
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  const newestFirst = [...existing].sort((a, b) => (Number.isFinite(runAtMs(b)) ? runAtMs(b) : 0) - (Number.isFinite(runAtMs(a)) ? runAtMs(a) : 0));
  for (const p of newestFirst) {
    if (p.id === candidate.id || p.channel !== candidate.channel || !LIVE.has(String(p.status || ""))) continue;
    const at = runAtMs(p);
    const sameMonth = Boolean(month) && monthOf(Number.isFinite(at) ? new Date(at) : null, tz) === month;
    if (!sameMonth && !(video && isVideoPost2(p))) continue;
    const key = socialIdeaKey(p);
    const text2 = socialIdeaText(p);
    if (!key || !text2 || seen.has(key)) continue;
    seen.add(key);
    out.push({ text: text2, at: Number.isFinite(at) ? at : 0 });
  }
  return out.sort((a, b) => b.at - a.at).slice(0, (_a2 = opts.limit) != null ? _a2 : 60).map((o) => o.text);
}
function pickTopicAvoiding(topics, avoid, taken = /* @__PURE__ */ new Set()) {
  const bad = new Set(avoid.map((a) => socialContentHash(a)).filter(Boolean));
  for (const t of topics) {
    const k = socialContentHash(t);
    if (!k || bad.has(k) || taken.has(k)) continue;
    taken.add(k);
    return t;
  }
  return "";
}
function freshIdeaPool(sources) {
  const out = [];
  const add = (t) => {
    const v = String(t || "").replace(/\s+/g, " ").trim().replace(/[.!]+$/, "");
    if (v.length >= 8 && v.length <= 160 && !out.some((o) => socialContentHash(o) === socialContentHash(v))) out.push(v);
  };
  for (const c of sources.capabilities || []) {
    add(c.problem);
    if (c.solution) add(`${c.title}: ${c.solution}`);
    if (c.surface) add(`${c.title} in ${c.surface}, step by step`);
  }
  for (const f of sources.features || []) add(`What ${f} changes for a busy week`);
  for (const f of sources.productFacts || []) add(f);
  for (const b of sources.blogTitles || []) add(b);
  for (const pk of sources.peaks || []) add(pk);
  return out;
}
function avoidIdeasDirection(avoidByChannel, opts = {}) {
  var _a2, _b;
  const maxChars = (_a2 = opts.maxChars) != null ? _a2 : 390;
  const lines = [];
  for (const [channel, ideas] of Object.entries(avoidByChannel).sort()) {
    const head = `Ideas already used on ${channel}, write about a different idea:`;
    let line = head;
    for (const idea of ideas) {
      const piece = ` ${idea.replace(/[;\n]+/g, ",").trim()} |`;
      if (line.length + piece.length > maxChars) {
        if (line !== head) lines.push(line.replace(/ \|$/, ""));
        line = head;
        if (line.length + piece.length > maxChars) continue;
      }
      line += piece;
    }
    if (line !== head) lines.push(line.replace(/ \|$/, ""));
  }
  return lines.slice(0, (_b = opts.maxLines) != null ? _b : 8);
}
function monthOf(at, timeZone) {
  if (!at) return "";
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "";
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit" }).format(new Date(t)).slice(0, 7);
}
var RECYCLE_MIN_DAYS = 90;
var RECYCLE_MAX_SHARE = 0.25;
var DAY_MS5 = 24 * 3600 * 1e3;
function isVideoPost2(post) {
  const m = post.aiMeta || {};
  if (post.videoUrl) return true;
  if (typeof m.videoGroupId === "string" && m.videoGroupId) return true;
  if (m.needsVideo === true || m.videoPending === true) return true;
  return /^(short|reel|video)$/i.test(String(post.format || ""));
}
function runAtMs(p) {
  const at = String(p.status) === "published" && p.publishedAt ? p.publishedAt : p.scheduledAt;
  if (!at) return NaN;
  return at instanceof Date ? at.getTime() : Date.parse(String(at));
}
function dayOf2(ms2) {
  return Number.isFinite(ms2) ? new Date(ms2).toISOString().slice(0, 10) : "unknown date";
}
function monthRepeatOnPlatform(candidate, existing, opts = {}) {
  var _a2;
  const tz = opts.timeZone || "America/New_York";
  const minDays = (_a2 = opts.minDays) != null ? _a2 : RECYCLE_MIN_DAYS;
  const month = monthOf(candidate.scheduledAt, tz);
  const asset = socialAssetKey(candidate);
  const content = socialContentHash(candidate.caption);
  const idea = socialIdeaKey(candidate);
  const video = isVideoPost2(candidate);
  const candMs = candidate.scheduledAt ? candidate.scheduledAt instanceof Date ? candidate.scheduledAt.getTime() : Date.parse(String(candidate.scheduledAt)) : NaN;
  for (const p of existing) {
    if (p.id === candidate.id || p.channel !== candidate.channel) continue;
    if (!LIVE.has(String(p.status || ""))) continue;
    const atMs2 = runAtMs(p);
    const sameMonth = Boolean(month) && monthOf(Number.isFinite(atMs2) ? new Date(atMs2) : null, tz) === month;
    const sameAsset = Boolean(asset) && socialAssetKey(p) === asset;
    const sameCopy = Boolean(content) && socialContentHash(p.caption) === content;
    const sameIdea = Boolean(idea) && socialIdeaKey(p) === idea;
    if (video && (isVideoPost2(p) || sameAsset)) {
      const when = `on ${dayOf2(atMs2)}`;
      if (sameAsset) return { repeat: true, kind: "asset", otherId: p.id, reason: `the same ${asset.split(":")[0]} already ran on ${p.channel} ${when} (${p.id}); a video never runs twice on one platform` };
      if (sameCopy) return { repeat: true, kind: "content", otherId: p.id, reason: `the same copy already ran on ${p.channel} ${when} (${p.id}); a video never runs twice on one platform` };
      if (sameIdea) return { repeat: true, kind: "idea", otherId: p.id, reason: `the same idea ${sameMonth ? "is already" : "already ran"} on ${p.channel} ${sameMonth ? "this month" : when} (${p.id}); a video never runs twice on one platform` };
      continue;
    }
    if (sameMonth) {
      if (sameAsset) return { repeat: true, kind: "asset", otherId: p.id, reason: `the same ${asset.split(":")[0]} is already on ${p.channel} this month (${p.id})` };
      if (sameCopy) return { repeat: true, kind: "content", otherId: p.id, reason: `the same copy is already on ${p.channel} this month (${p.id})` };
      if (sameIdea) return { repeat: true, kind: "idea", otherId: p.id, reason: `the same idea is already on ${p.channel} this month (${p.id})` };
      continue;
    }
    if (!video && (sameAsset || sameCopy) && Number.isFinite(atMs2) && Number.isFinite(candMs)) {
      const days = Math.abs(candMs - atMs2) / DAY_MS5;
      if (days < minDays) {
        const what = sameAsset ? `the same ${asset.split(":")[0]}` : "the same copy";
        return { repeat: true, kind: sameAsset ? "asset" : "content", otherId: p.id, reason: `${what} ran on ${p.channel} ${Math.floor(days)} days away (${dayOf2(atMs2)}, ${p.id}); image+text comes back on a platform only after ${minDays} days` };
      }
    }
  }
  return { repeat: false };
}
function postEngagement(post) {
  const m = post.aiMeta || {};
  const num = (v) => typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() && Number.isFinite(Number(v)) ? Number(v) : null;
  const direct = num(m.engagement);
  if (direct !== null) return direct;
  for (const key of ["engagement", "metrics", "insights"]) {
    const o = m[key];
    if (!o || typeof o !== "object") continue;
    const r = o;
    for (const k of ["score", "engagement", "total"]) if (num(r[k]) !== null) return num(r[k]);
    const parts = ["likes", "reactions", "comments", "shares", "saves", "clicks"].map((k) => num(r[k])).filter((v) => v !== null);
    if (parts.length) return parts.reduce((a, b) => a + b, 0);
  }
  return null;
}
var RECYCLE_WINDOW_DAYS = 90;
function assetOriginOf(p) {
  const m = p.aiMeta || {};
  const from = typeof m.recycledFrom === "string" && m.recycledFrom ? m.recycledFrom : "";
  if (m.assetOrigin === "recycled" || from) return __spreadValues({ assetOrigin: "recycled" }, from ? { recycledFrom: from } : {});
  return { assetOrigin: "unique" };
}
function recycleEligibility(input) {
  var _a2;
  const days = (_a2 = input.days) != null ? _a2 : RECYCLE_WINDOW_DAYS;
  const at = input.at instanceof Date ? input.at.getTime() : Date.parse(String(input.at));
  const c = input.candidate;
  const live = input.posts.filter((p) => LIVE.has(String(p.status || "")));
  const oldest = Math.min(...live.map(runAtMs).filter(Number.isFinite));
  if (!Number.isFinite(oldest) || at - oldest < days * DAY_MS5) return { ok: false, reason: `before day ${days}: no collateral ${days} days old yet` };
  if (String(c.status || "") !== "published") return { ok: false, reason: "only published collateral is recycled" };
  const root = assetOriginOf(c).recycledFrom || c.id;
  const family = live.filter((p) => p.id === root || assetOriginOf(p).recycledFrom === root || p.id === c.id);
  const first = Math.min(...family.map(runAtMs).filter(Number.isFinite));
  if (!Number.isFinite(first) || at - first < days * DAY_MS5) return { ok: false, reason: `first ran less than ${days} days ago` };
  if (isVideoPost2(c)) {
    const key = socialAssetKey(c);
    const group = String((c.aiMeta || {}).videoGroupId || "");
    const ran = live.some((p) => p.channel === input.channel && (key && socialAssetKey(p) === key || group && String((p.aiMeta || {}).videoGroupId || "") === group));
    return ran ? { ok: false, reason: `video already ran on ${input.channel} (videos never repeat on one platform)` } : { ok: true };
  }
  const keys = [socialAssetKey(c), socialContentHash(c.caption)].filter(Boolean);
  const last = Math.max(
    -Infinity,
    ...live.filter((p) => p.channel === input.channel && [socialAssetKey(p), socialContentHash(p.caption)].some((k) => k && keys.includes(k))).map(runAtMs).filter(Number.isFinite)
  );
  if (at - last < days * DAY_MS5) return { ok: false, reason: `image+text ran on ${input.channel} ${Math.floor((at - last) / DAY_MS5)} days ago (needs ${days})` };
  return { ok: true };
}
function assetOriginCounts(posts, month, timeZone = "America/New_York") {
  const out = { short: { unique: 0, recycled: 0 }, image: { unique: 0, recycled: 0 }, long: { unique: 0, recycled: 0 } };
  const seen = /* @__PURE__ */ new Set();
  for (const p of posts) {
    if (["cancelled", "canceled", "deleted", "archived", "rejected"].includes(String(p.status || ""))) continue;
    const t = Date.parse(String(isoOf2(p.scheduledAt) || isoOf2(p.publishedAt) || ""));
    if (!Number.isFinite(t) || monthOf(new Date(t), timeZone) !== month) continue;
    const m = p.aiMeta || {};
    const lane = m.laneReuse;
    const pack = m.feedPack;
    const type = /^video$/i.test(String(p.format || "")) ? "long" : isVideoPost2(p) || lane ? "short" : "image";
    const key = typeof m.videoGroupId === "string" && m.videoGroupId ? `g:${m.videoGroupId}` : (lane == null ? void 0 : lane.masterId) ? `m:${lane.masterId}` : (pack == null ? void 0 : pack.id) ? `f:${pack.id}` : `p:${p.id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out[type][assetOriginOf(p).assetOrigin] += 1;
  }
  return out;
}
function planAssetOriginCounts(rows) {
  const out = { short: { unique: 0, recycled: 0 }, image: { unique: 0, recycled: 0 }, long: { unique: 0, recycled: 0 } };
  for (const r of rows) {
    if (!r.slot || !r.assetType) continue;
    if (r.recycled) out[r.assetType].recycled += 1;
    else if (r.newAsset) out[r.assetType].unique += 1;
  }
  return out;
}
function assetOriginLine(c) {
  const part = (k, label) => `${label} ${c[k].unique} unique / ${c[k].recycled} recycled`;
  return `assets: ${part("short", "Shorts")}; ${part("image", "image+text")}; ${part("long", "long videos")}`;
}
function planRecycle(slots, posts, opts = {}) {
  var _a2, _b, _c, _d, _e;
  const tz = opts.timeZone || "America/New_York";
  const minDays = (_a2 = opts.minDays) != null ? _a2 : RECYCLE_MIN_DAYS;
  const engagement = opts.engagement || postEngagement;
  const live = posts.filter((p) => LIVE.has(String(p.status || "")));
  const slotMs = (s) => s.scheduledAt instanceof Date ? s.scheduledAt.getTime() : Date.parse(String(s.scheduledAt));
  const groups = /* @__PURE__ */ new Map();
  for (const s of slots) {
    if ((s.kind || "feed") !== "feed" || s.channels.length !== 1 || !Number.isFinite(slotMs(s))) continue;
    const k = `${s.channels[0]}|${monthOf(new Date(slotMs(s)), tz)}`;
    const g = groups.get(k) || [];
    g.push(s);
    groups.set(k, g);
  }
  const picks = [];
  const lastRun = /* @__PURE__ */ new Map();
  const keysOf = (p) => [socialAssetKey(p), socialContentHash(p.caption)].filter(Boolean).map((k) => `${p.channel}|${k}`);
  for (const p of live) {
    const t = runAtMs(p);
    if (!Number.isFinite(t)) continue;
    for (const k of keysOf(p)) lastRun.set(k, Math.max((_b = lastRun.get(k)) != null ? _b : -Infinity, t));
  }
  const rootOf = (p) => {
    const r = (p.aiMeta || {}).recycledFrom;
    return typeof r === "string" && r ? r : p.id;
  };
  for (const [key, group] of [...groups.entries()].sort()) {
    const [channel, month] = key.split("|");
    const share = (_e = (_d = (_c = opts.maxShareByChannel) == null ? void 0 : _c[channel]) != null ? _d : opts.maxShare) != null ? _e : RECYCLE_MAX_SHARE;
    const feedLive = live.filter((p) => p.channel === channel && !isVideoPost2(p) && monthOf(Number.isFinite(runAtMs(p)) ? new Date(runAtMs(p)) : null, tz) === month);
    const already = feedLive.filter((p) => typeof (p.aiMeta || {}).recycledFrom === "string").length;
    let left = monthWordAllowance(feedLive.length + group.length, { maxShare: share }) - already;
    if (left <= 0) continue;
    const candidates = live.filter((p) => {
      var _a3;
      return p.channel === channel && String(p.status) === "published" && !isVideoPost2(p) && String(((_a3 = p.imageUrls) == null ? void 0 : _a3[0]) || "").trim();
    }).map((p) => ({ p, e: engagement(p), root: rootOf(p) })).sort((a, b) => {
      var _a3, _b2;
      return ((_a3 = b.e) != null ? _a3 : -Infinity) - ((_b2 = a.e) != null ? _b2 : -Infinity) || runAtMs(a.p) - runAtMs(b.p);
    });
    const usedRoots = /* @__PURE__ */ new Set();
    const sorted = [...group].sort((a, b) => slotMs(a) - slotMs(b));
    const step3 = Math.max(1, Math.floor(sorted.length / left));
    for (let i = 0; i < sorted.length && left > 0; i += step3) {
      const slot = sorted[i];
      const at = slotMs(slot);
      const hit = candidates.find((c) => {
        if (usedRoots.has(c.root)) return false;
        const last2 = Math.max(...keysOf(c.p).map((k) => {
          var _a3;
          return (_a3 = lastRun.get(k)) != null ? _a3 : -Infinity;
        }));
        return at - last2 >= minDays * DAY_MS5;
      });
      if (!hit) continue;
      const last = Math.max(...keysOf(hit.p).map((k) => {
        var _a3;
        return (_a3 = lastRun.get(k)) != null ? _a3 : -Infinity;
      }));
      usedRoots.add(hit.root);
      for (const k of keysOf(hit.p)) lastRun.set(k, at);
      picks.push({ slot, slotKey: feedSlotKey(slot), channel, original: hit.p, originalId: hit.root, lastRunAt: new Date(last).toISOString(), daysSince: Math.floor((at - last) / DAY_MS5), engagement: hit.e });
      left -= 1;
    }
  }
  return picks;
}
function summarizeMonthFill(rows) {
  var _a2, _b;
  const out = {};
  for (const r of rows) {
    const b = out[_a2 = r.brand] || (out[_a2] = {});
    const c = b[_b = r.channel] || (b[_b] = { slots: 0, generated: 0, newAssets: 0, reused: 0, recycled: 0, passed: 0, held: 0, errors: 0, reasons: [], _r: {} });
    if (r.slot) c.slots += 1;
    if (r.generated) c.generated += 1;
    if (r.newAsset) c.newAssets += 1;
    if (r.reused) c.reused += 1;
    if (r.recycled) c.recycled += 1;
    if (r.outcome === "scheduled") c.passed += 1;
    if (r.outcome === "held") c.held += 1;
    if (r.outcome === "error") c.errors += 1;
    if (r.outcome === "queued") c.queued = (c.queued || 0) + 1;
    if (r.imageSource) (c.imageSources || (c.imageSources = {}))[r.imageSource] = ((c.imageSources || {})[r.imageSource] || 0) + 1;
    for (const id of r.failedChecks || []) c._r[id] = (c._r[id] || 0) + 1;
  }
  const clean2 = {};
  for (const [brand, chans] of Object.entries(out)) {
    clean2[brand] = {};
    for (const [ch2, c] of Object.entries(chans)) {
      const _c = c, { _r } = _c, rest = __objRest(_c, ["_r"]);
      clean2[brand][ch2] = __spreadProps(__spreadValues({}, rest), { reasons: Object.entries(_r).sort((a, b) => b[1] - a[1]).map(([checkId, n]) => ({ checkId, n })) });
    }
  }
  return clean2;
}
function renderMonthFill(rows, opts) {
  const sum = summarizeMonthFill(rows);
  const lines = [opts.title || (opts.applied ? "Month fill (applied):" : "Month fill plan (dry run, nothing written):")];
  for (const [brand, chans] of Object.entries(sum)) {
    lines.push(`${brand}:`);
    const t = { slots: 0, newAssets: 0, reused: 0, recycled: 0, passed: 0, held: 0, errors: 0 };
    for (const [ch2, c] of Object.entries(chans).sort()) {
      const top = c.reasons.slice(0, 4).map((r) => `${r.checkId} x${r.n}`).join(", ");
      t.slots += c.slots;
      t.newAssets += c.newAssets;
      t.reused += c.reused;
      t.recycled += c.recycled;
      t.passed += c.passed;
      t.held += c.held;
      t.errors += c.errors;
      lines.push(
        opts.applied ? `  ${ch2.padEnd(16)} slots ${c.slots}  generated ${c.generated}  new assets ${c.newAssets}  reused ${c.reused}  passed ${c.passed}  held ${c.held}  errors ${c.errors}  recycled ${c.recycled}${c.queued ? `  render queued ${c.queued}` : ""}${c.imageSources ? `  images: ${mixCountsLine(c.imageSources)}` : ""}${top ? `  top: ${top}` : ""}` : `  ${ch2.padEnd(16)} open slots ${c.slots}  new assets ${c.newAssets}  reused placements ${c.reused}  recycled ${c.recycled}`
      );
    }
    lines.push(
      opts.applied ? `  ${"TOTAL".padEnd(16)} slots ${t.slots}  new assets ${t.newAssets}  reused ${t.reused}  passed ${t.passed}  held ${t.held}  errors ${t.errors}  recycled ${t.recycled}` : `  ${"TOTAL".padEnd(16)} open slots ${t.slots}  new assets ${t.newAssets}  reused placements ${t.reused}  recycled ${t.recycled}`
    );
  }
  if (rows.some((r) => r.assetType)) lines.push(`  ${assetOriginLine(planAssetOriginCounts(rows))}`);
  return lines.join("\n");
}
function monthPlanRows(brand, slots, opts = {}) {
  const rows = [];
  const feedRole = /* @__PURE__ */ new Map();
  const recycled = opts.recycledSlotKeys || /* @__PURE__ */ new Set();
  const isRecycled = (s) => recycled.size > 0 && (s.kind || "feed") === "feed" && Boolean(s.scheduledAt) && s.channels.length === 1 && recycled.has(feedSlotKey(s));
  if (opts.feedReuse) {
    const feed = slots.filter((s) => (s.kind || "feed") === "feed" && s.scheduledAt && s.channels.length === 1 && !isRecycled(s));
    for (const p of planFeedPacks(feed, { maxDaysApart: opts.maxDaysApart })) {
      feedRole.set(feedSlotKey(p.master), "master");
      for (const sib of p.siblings) feedRole.set(feedSlotKey(sib), "reuse");
    }
  }
  const shortDays = /* @__PURE__ */ new Set();
  for (const s of slots) {
    s.channels.forEach((channel, i) => {
      let reused = Boolean(s.pack) && i > 0;
      if (!s.pack && (s.kind === "short" || s.kind === "video") && s.dayKey) {
        const key = `${s.dayKey}|${s.kind}`;
        reused = shortDays.has(key);
        shortDays.add(key);
      }
      if (opts.feedReuse && (s.kind || "feed") === "feed" && s.scheduledAt && s.channels.length === 1) {
        reused = feedRole.get(feedSlotKey(s)) === "reuse";
      }
      const assetType = s.kind === "short" ? "short" : s.kind === "video" ? "long" : "image";
      if (isRecycled(s)) {
        rows.push({ brand, channel, slot: true, newAsset: false, reused: false, recycled: true, outcome: "planned", assetType });
        return;
      }
      rows.push({ brand, channel, slot: true, newAsset: !reused, reused, outcome: "planned", assetType });
    });
  }
  return rows;
}
function renderMonthFillPreflightPlan(rows, opts = {}) {
  const lines = ["  expected preflight (each placement is preflighted on its own at --apply):"];
  const by = /* @__PURE__ */ new Map();
  for (const r of rows) {
    if (!r.slot) continue;
    const c = by.get(r.channel) || { n: 0, reused: 0 };
    c.n += 1;
    if (r.reused) c.reused += 1;
    by.set(r.channel, c);
  }
  for (const [ch2, c] of [...by.entries()].sort()) {
    const exp = expectedFeedPreflight(ch2, opts);
    const pass6 = exp.filter((e) => e.expect === "pass" && e.checkId !== "month.repeat").map((e) => `${e.checkId} (${e.how})`);
    const later = exp.filter((e) => e.expect !== "pass").map((e) => e.checkId);
    const rule = feedReuseRule(ch2, opts);
    const feed = rule.channel !== "youtube" && rule.channel !== "tiktok";
    lines.push(
      feed ? `    ${ch2.padEnd(16)} ${c.n} placement(s), ${c.reused} reused: expected pass on ${pass6.join("; ")}; decided at --apply: ${later.join(", ") || "none"}` : `    ${ch2.padEnd(16)} ${c.n} placement(s), ${c.reused} reused: the Short pack's checks (video.render-version, video.shake, media.channel-aspect 9:16, text.*) run per placement at --apply`
    );
  }
  if (opts.waiting) {
    let passed = 0;
    let failed = 0;
    let none = 0;
    const reasons = {};
    for (const p of opts.waiting) {
      const rec = (p.aiMeta || {}).preflight;
      if (!rec || !rec.status) none += 1;
      else if (rec.status === "passed") passed += 1;
      else {
        failed += 1;
        for (const r of rec.review || []) if (r && r.checkId) reasons[r.checkId] = (reasons[r.checkId] || 0) + 1;
      }
    }
    const top = Object.entries(reasons).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, n]) => `${k} x${n}`).join(", ");
    lines.push(`    drafts already waiting: ${opts.waiting.length}; stored preflight: passed ${passed}, failed ${failed}${top ? ` (${top})` : ""}, not run yet ${none} (all are preflighted again at --apply)`);
  }
  return lines.join("\n");
}
function wordUsed(text2, word) {
  const w = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^\\p{L}\\p{N}_])${w}($|[^\\p{L}\\p{N}_])`, "iu").test(String(text2 || ""));
}
function monthWordAllowance(total, rule) {
  return Math.max(0, Math.round(total * rule.maxShare));
}
function monthWordBudget(posts, planned, rule, opts = {}) {
  const tz = opts.timeZone || "America/New_York";
  const rows = /* @__PURE__ */ new Map();
  const row2 = (channel, month) => {
    const k = `${channel}|${month}`;
    let r = rows.get(k);
    if (!r) rows.set(k, r = { channel, month, live: 0, planned: 0, used: 0, allowed: 0, left: 0 });
    return r;
  };
  for (const p of posts) {
    if (!LIVE.has(String(p.status || ""))) continue;
    const month = monthOf(String(p.status) === "published" && p.publishedAt ? p.publishedAt : p.scheduledAt, tz);
    if (!month) continue;
    const r = row2(p.channel, month);
    r.live += 1;
    if (wordUsed(`${p.caption || ""}
${p.title || ""}`, rule.word)) r.used += 1;
  }
  for (const s of planned) {
    const month = monthOf(s.scheduledAt, tz);
    if (month) row2(s.channel, month).planned += 1;
  }
  for (const r of rows.values()) {
    r.allowed = monthWordAllowance(r.live + r.planned, rule);
    r.left = Math.max(0, r.allowed - r.used);
  }
  return [...rows.values()].sort((a, b) => a.month.localeCompare(b.month) || a.channel.localeCompare(b.channel));
}
function renderMonthWordBudget(rows, rule) {
  const lines = [`  "${rule.word}" per channel per month (at most about ${Math.round(1 / rule.maxShare)} posts in 1 use it; ${rule.prompt}):`];
  for (const r of rows) lines.push(`    ${r.month} ${r.channel.padEnd(16)} posts ${r.live + r.planned} (${r.live} live + ${r.planned} planned)  allowed ${r.allowed}  used ${r.used}  left ${r.left}`);
  return lines.join("\n");
}
function preflightHoldReason(record) {
  if (!record) return "Preflight did not run.";
  const items = (record.review || []).map((r) => {
    var _a2, _b;
    const title = String(r.title || r.checkId || "Check").trim();
    const why = String(r.whyFailed || "").trim();
    const how2 = String(((_a2 = r.whatItTakes) == null ? void 0 : _a2.criteria) || "").trim();
    const fix = String(((_b = r.whatItTakes) == null ? void 0 : _b.manualFix) || "").trim();
    return `Failed ${title} (${r.checkId})${why ? `: ${why.replace(/\.?$/, ".")}` : "."}${how2 ? ` To pass: ${how2.replace(/\.?$/, ".")}` : ""}${fix ? ` Fix: ${fix.replace(/\.?$/, ".")}` : ""}`;
  });
  if (items.length) return items.join(" ");
  const how = (record.howToPass || []).join(" ").trim();
  return how ? `Preflight failed. To pass: ${how}` : "Preflight failed.";
}
function feedPackOf(p) {
  const v = (p.aiMeta || {}).feedPack;
  return v && typeof v === "object" ? v : null;
}
var FEED_MASTER_META = ["topic", "source", "generation", ...IMAGE_PROVENANCE_META, "imageOverlay", "mediaUse", "proofAsset", "contract", "staffFormat", "post", "model", "creatorPeak"];
async function reuseFeedPacks(deps, packs, before, log) {
  var _a2;
  const fr = deps.feedReuse;
  const { store: store2, workspaceId } = deps;
  const all = await store2.listSocialPosts(workspaceId, 2e3);
  const live = all.filter((p) => LIVE.has(String(p.status || "")));
  const made = [];
  const leftover = [];
  const conformErrors = /* @__PURE__ */ new Map();
  const sized = /* @__PURE__ */ new Set();
  const slotOfPost = (p) => feedSlotKey({ channels: [p.channel], scheduledAt: isoOf2(p.scheduledAt) || "", kind: "feed" });
  for (const pack of packs) {
    if (!pack.siblings.length) continue;
    const masterKey = feedSlotKey(pack.master);
    const master = all.find((p) => !before.has(p.id) && String(p.status) === "draft" && !p.videoUrl && p.scheduledAt && slotOfPost(p) === masterKey);
    const masterImage = ((_a2 = master == null ? void 0 : master.imageUrls) == null ? void 0 : _a2[0]) || "";
    if (!master || !masterImage) {
      log(`feed pack ${pack.id}: no master image drafted, ${pack.siblings.length} slot(s) filled fresh`);
      leftover.push(...pack.siblings);
      continue;
    }
    const mm = master.aiMeta || {};
    const assetUrl = String(mm.imageOriginalUrl || mm.imageSourceUrl || masterImage);
    const topic = typeof mm.topic === "string" ? mm.topic : "";
    const placed = [];
    for (const slot of pack.siblings) {
      const channel = String(slot.channels[0]);
      const scheduledAt = slot.scheduledAt instanceof Date ? slot.scheduledAt.toISOString() : String(slot.scheduledAt);
      let copy = master.caption || "";
      if (fr.writeCopy) {
        const written = await fr.writeCopy({ channel, topic, master, slot }).catch((err) => {
          log(`feed pack ${pack.id}: ${channel} writer failed (${err instanceof Error ? err.message : "error"}), master copy adapted`);
          return null;
        });
        if (written && written.trim()) copy = written;
      }
      const adapted = adaptFeedCopy(copy, channel, { noEmojiChannels: fr.noEmojiChannels, linkUrl: master.linkUrl || null });
      const carried = {};
      for (const k of FEED_MASTER_META) if (mm[k] !== void 0 && mm[k] !== null) carried[k] = mm[k];
      if (!carried.imageOriginalUrl) carried.imageOriginalUrl = masterImage;
      const feedPack = { id: pack.id, role: "reuse", masterId: master.id, masterChannel: master.channel, assetUrl, copyChanges: adapted.changes, copyWriter: copy === master.caption ? "adapted" : "rewritten" };
      const aiMeta = __spreadProps(__spreadValues({}, carried), { week: slot.week || mm.week, staffFormat: "feed", feedPack });
      const candidate = { id: `pending:${channel}:${scheduledAt}`, channel, status: "draft", scheduledAt, caption: adapted.text, imageUrls: [masterImage], aiMeta };
      const repeat = monthRepeatOnPlatform(candidate, [...live, ...made], { timeZone: deps.timeZone });
      if (repeat.repeat) {
        log(`feed pack ${pack.id}: not reused on ${channel} (${repeat.reason}); slot filled fresh`);
        leftover.push(slot);
        continue;
      }
      const created = await fr.createDraft({ channel, format: "feed", caption: adapted.text, title: "", linkUrl: String(master.linkUrl || ""), imageUrls: [masterImage], videoUrl: "", visibility: "public", scheduledAt, aiMeta }).catch((err) => {
        log(`feed pack ${pack.id}: ${channel} draft failed (${err instanceof Error ? err.message : "error"})`);
        return null;
      });
      if (!created) {
        leftover.push(slot);
        continue;
      }
      made.push(__spreadProps(__spreadValues({}, candidate), { id: created.id, status: "scheduled" }));
      placed.push(channel);
      const fit = await fr.conformImage(created.id).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "sizing failed" }));
      if (!fit.ok) conformErrors.set(created.id, fit.error || "The image could not be sized for the channel.");
      else sized.add(created.id);
    }
    await store2.setSocialPostAiMeta(workspaceId, master.id, __spreadProps(__spreadValues({}, mm), { feedPack: { id: pack.id, role: "master", assetUrl, channels: [master.channel, ...placed] } })).catch(() => void 0);
    log(`feed pack ${pack.id}: ${master.channel} image reused on ${placed.join(", ") || "no other channel"}`);
  }
  return { leftover, conformErrors, sized };
}
async function recycleFeedSlots(deps, slots, log) {
  var _a2, _b, _c;
  const rc = deps.recycle;
  const createDraft = rc.createDraft || ((_a2 = deps.feedReuse) == null ? void 0 : _a2.createDraft);
  const ids = /* @__PURE__ */ new Set();
  const slotKeys = [];
  if (!createDraft) {
    log("recycle: no createDraft wired, skipped");
    return { slotKeys, ids };
  }
  const all = await deps.store.listSocialPosts(deps.workspaceId, 2e3);
  const picks = planRecycle(slots, all, __spreadProps(__spreadValues({}, rc), { timeZone: rc.timeZone || deps.timeZone }));
  for (const pick3 of picks) {
    const o = pick3.original;
    const scheduledAt = pick3.slot.scheduledAt instanceof Date ? pick3.slot.scheduledAt.toISOString() : String(pick3.slot.scheduledAt);
    let copy = o.caption || "";
    let refreshed = false;
    if (rc.refreshCopy) {
      const out = await rc.refreshCopy({ channel: pick3.channel, original: o, slot: pick3.slot }).catch((err) => {
        log(`recycle ${o.id} on ${pick3.channel}: copy refresh failed (${err instanceof Error ? err.message : "error"}), original copy kept`);
        return null;
      });
      if (out && out.trim()) {
        copy = out;
        refreshed = true;
      }
    }
    const adapted = adaptFeedCopy(copy, pick3.channel, { noEmojiChannels: (_c = rc.noEmojiChannels) != null ? _c : (_b = deps.feedReuse) == null ? void 0 : _b.noEmojiChannels, linkUrl: o.linkUrl || null });
    const om = o.aiMeta || {};
    const carried = {};
    for (const k of FEED_MASTER_META) if (om[k] !== void 0 && om[k] !== null) carried[k] = om[k];
    const aiMeta = __spreadProps(__spreadValues({}, carried), {
      week: pick3.slot.week || om.week,
      staffFormat: "feed",
      recycledFrom: pick3.originalId,
      assetOrigin: "recycled",
      recycle: { sourceId: o.id, lastRunAt: pick3.lastRunAt, daysSince: pick3.daysSince, engagement: pick3.engagement, copy: refreshed ? "refreshed" : "original", copyChanges: adapted.changes }
    });
    const created = await createDraft({ channel: pick3.channel, format: "feed", caption: adapted.text, title: o.title || "", linkUrl: String(o.linkUrl || ""), imageUrls: [...o.imageUrls || []], videoUrl: "", visibility: "public", scheduledAt, aiMeta }).catch((err) => {
      log(`recycle ${o.id} on ${pick3.channel}: draft failed (${err instanceof Error ? err.message : "error"})`);
      return null;
    });
    if (!created) continue;
    ids.add(created.id);
    slotKeys.push(pick3.slotKey);
    log(`recycle: ${pick3.channel} ${scheduledAt.slice(0, 10)} reuses ${pick3.originalId} (last ran ${pick3.lastRunAt.slice(0, 10)}, ${pick3.daysSince} days)`);
  }
  return { slotKeys, ids };
}
function needsVideo(p) {
  const m = p.aiMeta || {};
  return !p.videoUrl && (m.needsVideo === true || m.videoPending === true);
}
function isoOf2(v) {
  if (!v) return null;
  return v instanceof Date ? v.toISOString() : String(v);
}
async function enforceWordRules(deps, p, all, fresh, scheduledNow, log) {
  const tz = deps.timeZone || "America/New_York";
  const month = monthOf(p.scheduledAt, tz);
  if (!month) return null;
  for (const rule of deps.wordRules || []) {
    const text2 = `${p.caption || ""}
${p.title || ""}`;
    if (!wordUsed(text2, rule.word)) continue;
    const inMonth = (x) => x.channel === p.channel && monthOf(String(x.status) === "published" && x.publishedAt ? x.publishedAt : x.scheduledAt, tz) === month;
    const live = all.filter((x) => x.id !== p.id && LIVE.has(String(x.status || "")) && !scheduledNow.some((s) => s.id === x.id) && inMonth(x));
    const total = live.length + fresh.filter((x) => inMonth(x)).length;
    const used = [...live, ...scheduledNow.filter(inMonth)].filter((x) => wordUsed(`${x.caption || ""}
${x.title || ""}`, rule.word)).length;
    const allowed = monthWordAllowance(total, rule);
    if (used < allowed) continue;
    const has = (s) => wordUsed(s, rule.word);
    const caption = dropSentencesWith(p.caption || "", has);
    const title = p.title && has(p.title) ? "" : p.title || "";
    if (deps.store.updateSocialPost && caption.trim() && !has(caption)) {
      const full = await deps.store.getSocialPost(deps.workspaceId, p.id) || p;
      const ok = await deps.store.updateSocialPost(deps.workspaceId, p.id, __spreadProps(__spreadValues({}, full), { caption, title })).catch(() => false);
      if (ok) {
        p.caption = caption;
        p.title = title;
        log(`${p.id} ${p.channel}: "${rule.word}" dropped (${used} of ${allowed} allowed on ${p.channel} in ${month} already)`);
        continue;
      }
    }
    return { reason: `"${rule.word}" is already in ${used} of the ${total} ${p.channel} posts for ${month} (about ${allowed} allowed: ${rule.prompt}). Rewrite without it.` };
  }
  return null;
}
function isFeedImagePost(p) {
  var _a2;
  if (isVideoPost2(p)) return false;
  if (!String(((_a2 = p.imageUrls) == null ? void 0 : _a2[0]) || "").trim()) return false;
  const f = String(p.format || "feed").toLowerCase();
  return f === "" || f === "feed";
}
var REPEAT_CHECK = /^month\.repeat-/;
var HARD_REMAKE_GUARD = /Staff screens cannot be used|Only the Rob-HSKRG voice|Pre-render validation failed/i;
var REMAKE_FAIL_CHECKS = /* @__PURE__ */ new Set(["video.hard-guard", "video.render-version"]);
function missingRequiredImage(p, channels) {
  if (!channels.includes(String(p.channel || "").toLowerCase())) return false;
  if (String(p.videoUrl || "").trim() || isVideoPost2(p)) return false;
  const f = String(p.format || "feed").toLowerCase();
  if (f !== "" && f !== "feed" && f !== "carousel") return false;
  return !(p.imageUrls || []).some((u) => String(u || "").trim());
}
function channelLabel(channel) {
  const c = String(channel || "");
  return c === "linkedin" ? "LinkedIn" : c === "tiktok" ? "TikTok" : c === "youtube" ? "YouTube" : c.charAt(0).toUpperCase() + c.slice(1);
}
async function runMonthFill(deps) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const { store: store2, workspaceId, brand } = deps;
  const log = deps.log || (() => void 0);
  const before = new Set((await store2.listSocialPosts(workspaceId, 2e3)).map((p) => p.id));
  const finishing = deps.finishOnly ? new Set(deps.finishOnly) : null;
  let poolCache;
  const poolTexts = async () => {
    if (poolCache !== void 0) return poolCache;
    if (!deps.ideaPool) return poolCache = null;
    const raw = await deps.ideaPool().catch((err) => {
      log(`ideas: pool failed (${err instanceof Error ? err.message : "error"}); the desk's own topics are used`);
      return null;
    });
    return poolCache = raw ? raw.map((p) => typeof p === "string" ? p : p.text).filter(Boolean) : null;
  };
  const rules = deps.wordRules || [];
  const wordAvoid = [...new Set(rules.flatMap((r) => [...r.avoid || []]))];
  const guidance = rules.length ? { prompts: rules.map((r) => r.prompt), mustAvoid: wordAvoid } : void 0;
  const channelRulesFor = (posts, avoidIdeas, problems) => {
    if (!deps.spec) return void 0;
    const out = {};
    const channels = /* @__PURE__ */ new Set([...posts.map((p) => String(p.channel)), ...Object.keys(avoidIdeas || {}), "instagram", "facebook", "linkedin", "google_business", "youtube", "tiktok"]);
    const allowed = deps.spec.allowedChannels;
    for (const c of channels) {
      if (allowed && !allowed.includes(c)) continue;
      const spec = resolveChannelSpec(deps.spec, { channel: c, posts: posts.filter((p) => LIVE.has(String(p.status || ""))), at: `${deps.through.slice(0, 7)}-15T15:00:00Z` });
      const rules2 = channelSpecPrompt(spec);
      out[c] = { mustSay: rules2.mustSay, mustAvoid: [...rules2.mustAvoid, ...(problems == null ? void 0 : problems[c]) || []] };
    }
    return out;
  };
  const fillAll = async (mediaKind, skipSlotKeys, avoidIdeas, extra = {}) => {
    var _a3, _b2, _c2, _d2;
    const ideaPool = await poolTexts();
    let cursor;
    const total = { drafted: 0, skipped: 0 };
    const ideaLines = avoidIdeas ? avoidIdeasDirection(avoidIdeas, { maxLines: Math.max(1, 12 - wordAvoid.length) }) : [];
    const g = ideaLines.length ? { prompts: (guidance == null ? void 0 : guidance.prompts) || [], mustAvoid: [...wordAvoid, ...ideaLines] } : guidance;
    const channelRules = deps.spec ? channelRulesFor(await store2.listSocialPosts(workspaceId, 2e3), avoidIdeas, extra.problems) : void 0;
    for (let i = 0; i < ((_a3 = deps.maxChunks) != null ? _a3 : 40); i++) {
      const out = await deps.fill(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
        mediaKind,
        sprint: true,
        through: deps.through,
        cursor
      }, skipSlotKeys && skipSlotKeys.length ? { skipSlotKeys } : {}), g ? { guidance: g } : {}), avoidIdeas ? { avoidIdeas } : {}), channelRules ? { channelRules } : {}), extra.freshIdeas ? { freshIdeas: true } : {}), ideaPool ? { ideaPool } : {}), extra.attempt && extra.attempt > 1 ? { attempt: extra.attempt } : {}));
      total.drafted += (_b2 = out.drafted) != null ? _b2 : 0;
      total.skipped += (_c2 = out.skipped) != null ? _c2 : 0;
      const tag = avoidIdeas ? " (re-draft)" : extra.attempt && extra.attempt > 1 ? ` (retry ${extra.attempt})` : "";
      log(`fill ${mediaKind}${tag} chunk ${i + 1}: ${(_d2 = out.drafted) != null ? _d2 : 0} drafted${out.note ? ` (${out.note})` : ""}`);
      if (out.done !== false || typeof out.cursor !== "number" || out.cursor === cursor) break;
      cursor = out.cursor;
    }
    return total;
  };
  if (deps.ideaPool && !finishing) {
    const pool = await poolTexts() || [];
    const slots = deps.ideaSlots ? await deps.ideaSlots() : deps.feedReuse ? (await deps.feedReuse.slots()).map((s) => ({ channels: s.channels, scheduledAt: s.scheduledAt })) : [];
    const rows = ideaPoolCapacity({ pool, posts: await store2.listSocialPosts(workspaceId, 2e3), slots, timeZone: deps.timeZone });
    for (const line of ideaCapacityLines(rows)) log(`ideas: ${line}`);
    if (rows.some((r) => r.shortfall > 0)) {
      log(`ideas: pool short of the open slots (month.idea-capacity)`);
      await Promise.resolve((_a2 = deps.onIdeaShortfall) == null ? void 0 : _a2.call(deps, rows)).catch(() => void 0);
    }
  }
  if (deps.imageCapacity) {
    const rows = await deps.imageCapacity().catch((err) => {
      log(`images: capacity check failed (${err instanceof Error ? err.message : "error"})`);
      return [];
    });
    for (const line of imageCapacityLines(rows)) log(`images: ${line}`);
    if (rows.some((r) => r.shortfall > 0)) {
      log(`images: pool short of the open slots (month.image-capacity)`);
      await Promise.resolve((_b = deps.onImageShortfall) == null ? void 0 : _b.call(deps, rows)).catch(() => void 0);
    }
  }
  const coverWaits = /* @__PURE__ */ new Map();
  const placeLaneReuse = async () => {
    var _a3;
    const lr = deps.laneReuse;
    if (!lr) return;
    const planned = await lr.slots().catch((err) => {
      log(`lane reuse: slots failed (${err instanceof Error ? err.message : "error"})`);
      return [];
    });
    const slots = laneSlotsInWindow(planned, deps.now || /* @__PURE__ */ new Date(), deps.through);
    if (planned.length > slots.length) log(`lane reuse: ${planned.length - slots.length} lane slot(s) outside this run's window left for their own run`);
    if (!slots.length) return;
    const posts = await store2.listSocialPosts(workspaceId, 2e3);
    const plan = planShortLaneReuse({ slots, posts, timeZone: deps.timeZone, spillDays: lr.spillDays, match: lr.match });
    for (const pick3 of plan.picks) {
      let copy = String(pick3.master.caption || "");
      if (lr.writeCopy) {
        const written = await lr.writeCopy({ channel: pick3.channel, master: pick3.master }).catch(() => null);
        if (written && written.trim()) copy = written;
      }
      const adapted = adaptFeedCopy(copy, pick3.channel, { noEmojiChannels: lr.noEmojiChannels, linkUrl: pick3.master.linkUrl || null });
      const input = laneReuseDraft(pick3, { caption: adapted.text });
      const made = await lr.createDraft(input).catch((err) => {
        log(`lane reuse ${pick3.channel} ${String(input.scheduledAt).slice(0, 10)}: draft failed (${err instanceof Error ? err.message : "error"})`);
        return null;
      });
      if (!made) continue;
      if (pick3.mode === "cover" && !input.imageUrls.length) coverWaits.set(pick3.groupKey, [...coverWaits.get(pick3.groupKey) || [], made.id]);
      log(`lane reuse ${pick3.channel} ${String(input.scheduledAt).slice(0, 10)}: ${pick3.why} from ${pick3.master.id} (${pick3.mode === "cover" ? "cover still" : "video"})`);
    }
    for (const l of plan.leftover) log(`lane reuse ${l.channel} ${(_a3 = isoOf2(l.slot.scheduledAt)) == null ? void 0 : _a3.slice(0, 10)}: open (${l.reason})`);
  };
  if (!finishing) {
    await fillAll("video");
    await placeLaneReuse();
  }
  let lastImage = { drafted: 0, skipped: 0 };
  let conformErrors = /* @__PURE__ */ new Map();
  let alreadySized = /* @__PURE__ */ new Set();
  let recycledKeys = [];
  const recycledIds = /* @__PURE__ */ new Set();
  const feedSlots = !finishing && (deps.recycle || deps.feedReuse) ? await (((_c = deps.recycle) == null ? void 0 : _c.slots) || ((_d = deps.feedReuse) == null ? void 0 : _d.slots) || (async () => []))() : [];
  if (deps.recycle && !finishing) {
    const out = await recycleFeedSlots(deps, feedSlots, log);
    recycledKeys = out.slotKeys;
    for (const id of out.ids) recycledIds.add(id);
    log(`recycle: ${recycledIds.size} old image+text post(s) mixed in`);
  }
  if (finishing) {
  } else if (deps.feedReuse) {
    const taken = new Set(recycledKeys);
    const open = deps.recycle && !deps.recycle.slots ? feedSlots : await deps.feedReuse.slots();
    const packs = planFeedPacks(open.filter((s) => !taken.has(feedSlotKey(s))), { maxDaysApart: deps.feedReuse.maxDaysApart });
    const skip5 = packs.flatMap((p) => p.siblings.map(feedSlotKey));
    log(`feed reuse: ${packs.length} pack(s), ${skip5.length} placement(s) reuse a master image`);
    lastImage = await fillAll("image", [...skip5, ...recycledKeys]);
    const out = await reuseFeedPacks(deps, packs, before, log);
    conformErrors = out.conformErrors;
    alreadySized = out.sized;
    if (out.leftover.length) lastImage = await fillAll("image", recycledKeys);
  } else lastImage = await fillAll("image", recycledKeys.length ? recycledKeys : void 0);
  const maxRetry = Math.max(0, Math.min(2, Math.floor((_e = deps.retryRefusedSlots) != null ? _e : 2)));
  for (let r = 0; r < maxRetry && lastImage.skipped > 0; r++) {
    const attempt = r + 2;
    log(`retry ${attempt}: ${lastImage.skipped} refused image slot(s) tried again with other stills`);
    lastImage = await fillAll("image", recycledKeys.length ? recycledKeys : void 0, void 0, { freshIdeas: true, attempt });
    if (!lastImage.drafted) break;
  }
  let all = await store2.listSocialPosts(workspaceId, 2e3);
  if (!finishing) {
    const byId = new Map(all.map((p) => [p.id, p]));
    for (const p of all) {
      if (before.has(p.id) || String(p.status) !== "draft" || (p.aiMeta || {}).assetOrigin) continue;
      const m = p.aiMeta || {};
      const masterId = ((_f = m.laneReuse) == null ? void 0 : _f.masterId) || ((_g = m.feedPack) == null ? void 0 : _g.masterId);
      const master = masterId ? byId.get(masterId) : void 0;
      const origin = assetOriginOf(master || p);
      const meta = __spreadValues(__spreadProps(__spreadValues({}, m), { assetOrigin: origin.assetOrigin }), origin.recycledFrom ? { recycledFrom: origin.recycledFrom } : {});
      await store2.setSocialPostAiMeta(workspaceId, p.id, meta).catch(() => void 0);
      p.aiMeta = meta;
    }
  }
  const nowMs = (deps.now || /* @__PURE__ */ new Date()).getTime();
  const endMs = Date.parse(`${deps.through}T23:59:59-05:00`);
  const inWindow = (p) => {
    const t = Date.parse(String(isoOf2(p.scheduledAt) || ""));
    return Number.isFinite(t) && t > nowMs && t <= endMs;
  };
  const waiting = new Set(
    deps.includeWaitingDrafts ? all.filter((p) => before.has(p.id) && String(p.status) === "draft" && inWindow(p)).map((p) => p.id) : []
  );
  const byTime = (a, b) => String(isoOf2(a.scheduledAt)).localeCompare(String(isoOf2(b.scheduledAt)));
  const fresh = (finishing ? all.filter((p) => String(p.status) === "draft" && finishing.has(p.id)) : all.filter((p) => String(p.status) === "draft" && (!before.has(p.id) || waiting.has(p.id)))).sort(byTime);
  const pending = new Set(fresh.map((p) => p.id));
  const rendered = /* @__PURE__ */ new Set();
  const reused = /* @__PURE__ */ new Set();
  const videoErrors = /* @__PURE__ */ new Map();
  const queuedIds = /* @__PURE__ */ new Map();
  const queuedGroups = /* @__PURE__ */ new Map();
  const laneOf = (p) => (p.aiMeta || {}).laneReuse ? 1 : 0;
  const renderFor = async (unordered) => {
    if (finishing) return;
    const list = [...unordered].sort((a, b) => laneOf(a) - laneOf(b));
    const priorLive = all.filter((x) => !pending.has(x.id));
    const groupErrors = /* @__PURE__ */ new Map();
    for (const p of list) {
      const outdated = waiting.has(p.id) && socialVideoRenderOutdated({ videoUrl: p.videoUrl, aiMeta: p.aiMeta });
      if (!needsVideo(p) && !outdated || !(deps.renderVideo || deps.enqueueRender)) continue;
      if (monthRepeatOnPlatform(p, priorLive, { timeZone: deps.timeZone }).repeat) continue;
      const group = String((p.aiMeta || {}).videoGroupId || "");
      if (group && rendered.has(group)) {
        reused.add(p.id);
        continue;
      }
      if (group && groupErrors.has(group)) {
        videoErrors.set(p.id, groupErrors.get(group));
        continue;
      }
      if (deps.enqueueRender) {
        const key = group || `post:${p.id}`;
        if (queuedGroups.has(key)) {
          queuedIds.set(p.id, queuedGroups.get(key));
          continue;
        }
        const covers = new Set(group ? coverWaits.get(group) || [] : []);
        const siblings = group ? all.filter((x) => x.id !== p.id && String(x.status) === "draft" && (String((x.aiMeta || {}).videoGroupId || "") === group && !x.videoUrl || covers.has(x.id))) : [];
        const q = await deps.enqueueRender(p, siblings).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "queue failed", jobId: void 0 }));
        if (!q.ok) {
          const error = `Render could not be queued: ${q.error || "queue failed"}`;
          videoErrors.set(p.id, error);
          if (group) groupErrors.set(group, error);
          continue;
        }
        const jobId = q.jobId || "queued";
        queuedGroups.set(key, jobId);
        queuedIds.set(p.id, jobId);
        for (const s of siblings) queuedIds.set(s.id, jobId);
        log(`${p.id} ${p.channel}: render queued (${jobId}${siblings.length ? `, ${siblings.length} sibling(s) take the file` : ""})`);
        continue;
      }
      if (!deps.renderVideo) continue;
      const made = await deps.renderVideo(p.id).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "render failed" }));
      if (!made.ok) {
        const error = made.error || "Make video failed.";
        videoErrors.set(p.id, error);
        if (group) groupErrors.set(group, error);
      } else if (group) rendered.add(group);
    }
  };
  await renderFor(fresh);
  for (const [groupKey2, ids] of coverWaits) {
    const jobId = queuedGroups.get(groupKey2);
    if (jobId) for (const id of ids) queuedIds.set(id, jobId);
  }
  all = await store2.listSocialPosts(workspaceId, 2e3);
  const conform = deps.conformFeedImage || ((_h = deps.feedReuse) == null ? void 0 : _h.conformImage);
  const clampTries = (n) => Math.max(0, Math.min(3, Math.floor(n != null ? n : 0)));
  const maxRepeatRedraft = clampTries(deps.redraftRepeats);
  const maxRemakeRedraft = clampTries(deps.redraftFailedRemakes);
  const maxRedraft = finishing ? 0 : Math.max(maxRepeatRedraft, maxRemakeRedraft);
  const textOnly = new Set((((_i = deps.spec) == null ? void 0 : _i.textOnlyChannels) || []).map((c) => c.toLowerCase()));
  const imageRequired = ((_l = (_k = deps.imageRequiredChannels) != null ? _k : (_j = deps.spec) == null ? void 0 : _j.imageRequiredChannels) != null ? _l : FEED_IMAGE_REQUIRED_CHANNELS).map((c) => c.toLowerCase()).filter((c) => !textOnly.has(c));
  const scheduledNow = [];
  const handled = [...fresh];
  const specProblems = /* @__PURE__ */ new Map();
  const blockedSourcesFor = (p) => {
    const others = [...all.filter((x) => x.id !== p.id && !scheduledNow.some((s) => s.id === x.id)), ...scheduledNow];
    return [...imageSourcesUsedOnChannel(others, { channel: p.channel, at: isoOf2(p.scheduledAt), timeZone: deps.timeZone }).blocked];
  };
  const aiAllowedOn = (p) => deps.spec ? resolveChannelSpec(deps.spec, { channel: p.channel, format: String(p.format || ""), linkUrl: p.linkUrl || null }).media.allowedSources.includes("ai") : void 0;
  const giveRequiredImage = async (p) => {
    var _a3;
    const pack = feedPackOf(p);
    if ((pack == null ? void 0 : pack.id) && store2.updateSocialPost) {
      const mate = all.find(
        (x) => {
          var _a4, _b2;
          return x.id !== p.id && ((_a4 = feedPackOf(x)) == null ? void 0 : _a4.id) === pack.id && !x.videoUrl && String(((_b2 = x.imageUrls) == null ? void 0 : _b2[0]) || "").trim() && ["draft", "scheduled"].includes(String(x.status));
        }
      );
      const url = String(((_a3 = mate == null ? void 0 : mate.imageUrls) == null ? void 0 : _a3[0]) || "");
      if (url) {
        const full = await store2.getSocialPost(workspaceId, p.id) || p;
        const meta = __spreadProps(__spreadValues({}, withImageProvenance(full.aiMeta, mate.aiMeta, url)), { imageOriginalUrl: String((mate.aiMeta || {}).imageOriginalUrl || url), imageFromPackMaster: mate.id });
        const ok = await store2.updateSocialPost(workspaceId, p.id, __spreadProps(__spreadValues({}, full), { imageUrls: [url], aiMeta: meta })).catch(() => false);
        if (ok) return { ok: true, how: `feed pack image from ${mate.id}` };
      }
    }
    if (!deps.ensureImage) return { ok: false, error: "no feed pack image and no image maker is wired." };
    const out = await deps.ensureImage(p, { excludeSources: blockedSourcesFor(p), allowAi: aiAllowedOn(p) }).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "image failed" }));
    return out.ok ? { ok: true, how: "image made for the post" } : { ok: false, error: out.error };
  };
  const processDraft = async (draft, extra = {}) => {
    const row2 = await processDraftInner(draft, extra);
    const after = await store2.getSocialPost(workspaceId, draft.id).catch(() => null) || draft;
    const source = postImageMixSource(after);
    if (source) row2.imageSource = source;
    return row2;
  };
  const processDraftInner = async (draft, extra = {}) => {
    var _a3;
    let p = await store2.getSocialPost(workspaceId, draft.id) || draft;
    const pack = feedPackOf(p);
    const feedReused = (pack == null ? void 0 : pack.role) === "reuse";
    const isReused = reused.has(p.id) || feedReused;
    const isRecycled = recycledIds.has(p.id);
    const row2 = __spreadValues(__spreadValues(__spreadValues({
      brand,
      channel: p.channel,
      id: p.id,
      scheduledAt: isoOf2(p.scheduledAt),
      slot: true,
      generated: !waiting.has(p.id) && !isRecycled,
      newAsset: !waiting.has(p.id) && !isReused && !isRecycled,
      reused: isReused
    }, isRecycled ? { recycled: true } : {}), (pack == null ? void 0 : pack.id) ? { feedPackId: pack.id } : {}), extra);
    const hold = async (reason, checks) => {
      row2.outcome = "held";
      row2.reason = `${reason}${row2.redraftAttempt ? ` (re-draft ${row2.redraftAttempt} of ${maxRedraft})` : ""}`.slice(0, 500);
      row2.failedChecks = checks;
      await store2.setSocialPostAiMeta(workspaceId, p.id, __spreadProps(__spreadValues({}, p.aiMeta || {}), { monthFillHold: { reason: row2.reason, checks, at: (/* @__PURE__ */ new Date()).toISOString() } })).catch(() => void 0);
      return row2;
    };
    try {
      if (queuedIds.has(p.id)) {
        const jobId = queuedIds.get(p.id);
        row2.outcome = "queued";
        row2.reason = `Video render queued (${jobId}); preflight runs when the render is done.`;
        await store2.setSocialPostAiMeta(workspaceId, p.id, __spreadProps(__spreadValues({}, p.aiMeta || {}), { renderQueued: { jobId, at: (/* @__PURE__ */ new Date()).toISOString() } })).catch(() => void 0);
        return row2;
      }
      if (conformErrors.has(p.id)) return await hold(`The reused image could not be sized for ${p.channel}: ${conformErrors.get(p.id)} Use Refit to platform canvas on the post.`, ["media.channel-aspect"]);
      if (videoErrors.has(p.id)) {
        const error = videoErrors.get(p.id) || "";
        return await hold(`Make video failed: ${error}`, HARD_REMAKE_GUARD.test(error) ? ["video.make", "video.hard-guard"] : ["video.make"]);
      }
      const overWord = rules.length ? await enforceWordRules(deps, p, all, handled, scheduledNow, log) : null;
      if (overWord) return await hold(overWord.reason, ["text.word-frequency"]);
      const swapImage = async (reason) => {
        if (!deps.ensureImage || !isFeedImagePost(p) || isRecycled || feedReused) return false;
        const exclude = [...blockedSourcesFor(p), ...imageSourceKeysOf(p)];
        const out = await deps.ensureImage(p, { excludeSources: exclude, replace: true, reason, allowAi: aiAllowedOn(p) }).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "image failed" }));
        if (!out.ok) {
          log(`${p.id} ${p.channel}: no other image could replace it (${reason}): ${out.error || "none"}`);
          return false;
        }
        const before2 = imageSourceKeysOf(p).join("|");
        all = await store2.listSocialPosts(workspaceId, 2e3);
        p = await store2.getSocialPost(workspaceId, p.id) || p;
        if (imageSourceKeysOf(p).join("|") === before2) return false;
        alreadySized.delete(p.id);
        log(`${p.id} ${p.channel}: image replaced (${reason})`);
        return true;
      };
      const repeatNow = () => monthRepeatOnPlatform(p, [...all.filter((x) => x.id !== p.id && !pending.has(x.id)), ...scheduledNow], { timeZone: deps.timeZone });
      let repeat = repeatNow();
      if (repeat.repeat && repeat.kind === "asset" && await swapImage("the image is already on this channel")) repeat = repeatNow();
      if (!repeat.repeat && aiAllowedOn(p) === false && String((p.aiMeta || {}).imageSource || "") === "ai" && String(((_a3 = p.imageUrls) == null ? void 0 : _a3[0]) || "").trim()) {
        await swapImage(`no AI images on ${p.channel}: a gallery still or a site screenshot`);
        repeat = repeatNow();
      }
      if (repeat.repeat) return await hold(`Not scheduled: ${repeat.reason}. Each asset and idea goes on a platform once a month.`, [`month.repeat-${repeat.kind}`]);
      if (missingRequiredImage(p, imageRequired)) {
        const got = await giveRequiredImage(p);
        p = await store2.getSocialPost(workspaceId, p.id) || p;
        if (!got.ok || missingRequiredImage(p, imageRequired)) {
          return await hold(`${channelLabel(p.channel)} needs an image or a video, and none could be added: ${got.error || "no image was made."} Add an image (gallery or New image) on the post.`, ["media.required"]);
        }
        log(`${p.id} ${p.channel}: image added (${got.how})`);
      }
      const spec = deps.spec ? resolveChannelSpec(deps.spec, { channel: p.channel, format: String(p.format || ""), linkUrl: p.linkUrl || null }) : null;
      if ((spec == null ? void 0 : spec.media.thumbnailRequired) && String(p.videoUrl || "").trim() && !String((p.aiMeta || {}).thumbnailUrl || "").trim() && deps.makeThumbnail) {
        const th = await deps.makeThumbnail(p).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "thumbnail failed" }));
        p = await store2.getSocialPost(workspaceId, p.id) || p;
        if (!th.ok) return await hold(`YouTube needs a thumbnail, and none could be made: ${th.error || "no frame."}`, ["media.thumbnail-required"]);
        log(`${p.id} ${p.channel}: thumbnail attached`);
      }
      if (conform && isFeedImagePost(p) && !alreadySized.has(p.id)) {
        const sized = await conform(p.id).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "sizing failed", action: void 0 }));
        if (!sized.ok) return await hold(`The image could not be sized for ${p.channel}: ${sized.error || "sizing failed."} Use Refit to platform canvas on the post.`, ["media.channel-aspect"]);
        if (sized.action && sized.action !== "keep") {
          log(`${p.id} ${p.channel}: image sized for the channel (${sized.action})`);
          p = await store2.getSocialPost(workspaceId, p.id) || p;
        }
      }
      let selfCheck = null;
      if (spec && store2.updateSocialPost) {
        const shaped = shapeCopyToSpec(spec, String(p.caption || ""), { linkUrl: p.linkUrl || null });
        if (shaped.changes.length && shaped.text.trim() && shaped.text !== p.caption) {
          const full = await store2.getSocialPost(workspaceId, p.id) || p;
          if (await store2.updateSocialPost(workspaceId, p.id, __spreadProps(__spreadValues({}, full), { caption: shaped.text })).catch(() => false)) {
            p = await store2.getSocialPost(workspaceId, p.id) || __spreadProps(__spreadValues({}, p), { caption: shaped.text });
            log(`${p.id} ${p.channel}: copy shaped to the spec (${shaped.changes.join(", ")})`);
          }
        }
      }
      if (spec) {
        const others = all.filter((x) => x.id !== p.id && !pending.has(x.id) && LIVE.has(String(x.status || "")));
        selfCheck = await checkAgainstChannelSpec(spec, __spreadProps(__spreadValues({}, p), { caption: String(p.caption || ""), format: String(p.format || "feed"), imageUrls: [...p.imageUrls || []], videoUrl: p.videoUrl || "", linkUrl: p.linkUrl || "", title: p.title || "" }), { posts: [...others, ...scheduledNow] });
        if (!selfCheck.ok) {
          specProblems.set(p.id, specProblemsAsAvoid(selfCheck));
          return await hold(`Did not meet the ${p.channel} spec: ${selfCheck.problems.map((x) => x.message).join(" ")}`, ["spec.self-check", ...new Set(selfCheck.problems.map((x) => x.checkId))]);
        }
      }
      let pf = await store2.runSocialPreflight(workspaceId, p.id, { stage: "approve", hooks: deps.hooks ? deps.hooks() : void 0 });
      let record = pf == null ? void 0 : pf.record;
      if (record && record.status !== "passed" && conform && isFeedImagePost(p) && (record.review || []).some((r) => r.checkId === "media.channel-aspect")) {
        const again = await conform(p.id).catch(() => ({ ok: false, action: void 0 }));
        if (again.ok && again.action && again.action !== "keep") {
          log(`${p.id} ${p.channel}: image sized again after a preflight retry (${again.action})`);
          pf = await store2.runSocialPreflight(workspaceId, p.id, { stage: "approve", hooks: deps.hooks ? deps.hooks() : void 0 });
          record = pf == null ? void 0 : pf.record;
        }
      }
      if (!record || record.status !== "passed") {
        p = await store2.getSocialPost(workspaceId, p.id) || p;
        const failed = record ? (record.review || []).map((r) => r.checkId) : ["preflight.missing"];
        const gaps = specGaps(failed, selfCheck);
        if (gaps.length) {
          row2.specGaps = gaps;
          log(`spec gap ${p.id} ${p.channel}: preflight failed ${gaps.join(", ")} after the spec self-check passed`);
        }
        return await hold(preflightHoldReason(record), failed);
      }
      const current = await store2.getSocialPost(workspaceId, p.id) || p;
      const extraProblem = deps.approveProblem ? deps.approveProblem(current) : "";
      if (extraProblem) return await hold(extraProblem, ["approve.guard"]);
      const ok = await store2.approveSocialPost(workspaceId, p.id, deps.approver || "grok-bot");
      if (!ok) throw new Error("Approve did not change the post.");
      if (deps.handoff) {
        const after = await store2.getSocialPost(workspaceId, p.id) || current;
        const sent = await deps.handoff(after);
        if (sent && sent.held) {
          row2.outcome = "held";
          row2.reason = sent.reason;
          row2.failedChecks = ["send-gate"];
          return row2;
        }
      }
      row2.outcome = "scheduled";
      scheduledNow.push(__spreadProps(__spreadValues({}, current), { status: "scheduled" }));
    } catch (err) {
      row2.outcome = "error";
      row2.reason = err instanceof Error ? err.message.slice(0, 300) : "failed";
      row2.failedChecks = /^Cannot approve/.test(row2.reason) ? ["approve.refused"] : [];
    }
    return row2;
  };
  const details = [];
  for (const draft of fresh) details.push(await processDraft(draft));
  const triedIdeas = /* @__PURE__ */ new Map();
  const isRepeatHold = (r) => (r.failedChecks || []).some((c) => REPEAT_CHECK.test(c));
  const isRemakeHold = (r) => (r.failedChecks || []).some((c) => REMAKE_FAIL_CHECKS.has(c));
  const isSpecHold = (r) => (r.failedChecks || []).includes("spec.self-check");
  for (let attempt = 1; attempt <= maxRedraft && store2.cancelSocialPost; attempt++) {
    const held = details.filter(
      (r) => r.outcome === "held" && !r.recycled && !(r.failedChecks || []).includes("month.redraft-none") && (attempt <= maxRepeatRedraft && (isRepeatHold(r) || isSpecHold(r)) || attempt <= maxRemakeRedraft && isRemakeHold(r))
    );
    if (!held.length) break;
    all = await store2.listSocialPosts(workspaceId, 2e3);
    const avoid = {};
    const problems = {};
    const freed = [];
    for (const r of held) {
      const p = all.find((x) => x.id === r.id);
      if (!p || String(p.status) !== "draft") continue;
      const at = isoOf2(p.scheduledAt) || "";
      const slotKey = `${p.channel}|${at}`;
      const tried = triedIdeas.get(slotKey) || [];
      const own = socialIdeaText(p);
      if (own && !tried.includes(own)) tried.push(own);
      triedIdeas.set(slotKey, tried);
      const used = monthIdeasToAvoid(p, [...all.filter((x) => x.id !== p.id && !pending.has(x.id)), ...scheduledNow], { timeZone: deps.timeZone });
      const heldIds = new Set(held.map((h) => h.id));
      const drafted = all.filter((x) => x.id !== p.id && pending.has(x.id) && !heldIds.has(x.id) && x.channel === p.channel && String(x.status) === "draft").map(socialIdeaText).filter(Boolean);
      avoid[p.channel] = [.../* @__PURE__ */ new Set([...avoid[p.channel] || [], ...tried, ...used, ...drafted])];
      if (specProblems.has(p.id)) problems[p.channel] = [.../* @__PURE__ */ new Set([...problems[p.channel] || [], ...specProblems.get(p.id)])].slice(0, 6);
      await store2.setSocialPostAiMeta(workspaceId, p.id, __spreadProps(__spreadValues({}, p.aiMeta || {}), {
        monthFillCancel: { reason: r.reason || "", checks: r.failedChecks || [], attempt, at: (/* @__PURE__ */ new Date()).toISOString(), by: "month-fill", redraft: true }
      })).catch(() => void 0);
      const cancelled = await store2.cancelSocialPost(workspaceId, p.id).catch(() => false);
      if (!cancelled) continue;
      freed.push({ row: r, channel: p.channel, at, video: isVideoPost2(p) });
    }
    if (!freed.length) break;
    log(`re-draft ${attempt}: ${freed.length} held repeat(s) freed (${freed.map((f) => `${f.channel} ${f.at.slice(0, 10)}`).join(", ")})`);
    const known = new Set(all.map((p) => p.id));
    const extra = { problems, freshIdeas: true };
    if (freed.some((f) => f.video)) await fillAll("video", void 0, avoid, extra);
    if (freed.some((f) => !f.video)) await fillAll("image", void 0, avoid, extra);
    all = await store2.listSocialPosts(workspaceId, 2e3);
    const redrafts = all.filter((p) => !known.has(p.id) && String(p.status) === "draft").sort(byTime);
    for (const p of redrafts) pending.add(p.id);
    handled.push(...redrafts);
    await renderFor(redrafts);
    all = await store2.listSocialPosts(workspaceId, 2e3);
    const matched = /* @__PURE__ */ new Set();
    for (const d2 of redrafts) {
      const at = isoOf2(d2.scheduledAt) || "";
      const f = freed.find((x) => !matched.has(x.row) && x.channel === d2.channel && Date.parse(x.at) === Date.parse(at)) || freed.find((x) => !matched.has(x.row) && x.channel === d2.channel && x.at.slice(0, 10) === at.slice(0, 10));
      const row2 = await processDraft(d2, f ? { redraftOf: f.row.id, redraftAttempt: attempt } : { redraftAttempt: attempt });
      if (f) {
        matched.add(f.row);
        details[details.indexOf(f.row)] = row2;
      } else details.push(row2);
    }
    for (const f of freed) {
      if (matched.has(f.row)) continue;
      if (!(f.row.failedChecks || []).includes("month.redraft-none")) f.row.failedChecks = [...f.row.failedChecks || [], "month.redraft-none"];
      f.row.reason = `${f.row.reason || ""} Re-draft ${attempt}: no fresh idea was drafted for this slot, so the repeat is cancelled and the slot is open.`.trim().slice(0, 500);
    }
  }
  if (details.length) {
    const touched = details.filter((d2) => d2.scheduledAt);
    const months = [...new Set(touched.map((d2) => new Intl.DateTimeFormat("en-CA", { timeZone: deps.timeZone || "America/New_York", year: "numeric", month: "2-digit" }).format(new Date(String(d2.scheduledAt))).slice(0, 7)))];
    const channels = [...new Set(touched.map((d2) => String(d2.channel).toLowerCase()))];
    const latest = await store2.listSocialPosts(workspaceId, 2e3).catch(() => []);
    for (const line of imageSourceMixLines(imageSourceMixRows(latest, { timeZone: deps.timeZone, channels, months }))) log(`image sources: ${line}`);
  }
  return details;
}
async function finishRenderedPosts(deps, postIds) {
  return runMonthFill(__spreadProps(__spreadValues({}, deps), { finishOnly: postIds, enqueueRender: void 0, renderVideo: void 0, laneReuse: void 0, recycle: void 0, feedReuse: void 0, ideaPool: void 0 }));
}

// src/render-queue.ts
var import_node_crypto2 = require("crypto");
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
  var _a2, _b;
  const at = now.toISOString();
  const postIds = [...new Set([input.postId, ...input.postIds || []].filter(Boolean))];
  return {
    id: `rj_${(0, import_node_crypto2.randomUUID)()}`,
    brand: input.brand,
    workspaceId: input.workspaceId,
    postId: input.postId,
    postIds,
    groupKey: input.groupKey || `post:${input.postId}`,
    kind: input.kind,
    status: "queued",
    attempts: 0,
    maxAttempts: Math.max(1, Math.min(8, Math.floor((_a2 = input.maxAttempts) != null ? _a2 : RENDER_MAX_ATTEMPTS))),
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
      const _a2 = patch, { refundAttempt } = _a2, fields = __objRest(_a2, ["refundAttempt"]);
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
    }
  };
}
var PRE_TTS_GATE_PREFIX = "Pre-TTS gate";
async function preTtsScriptGate(job, deps) {
  if (job.kind !== "short" || !deps.script) return null;
  const first = await deps.script(job);
  if (first == null) return null;
  let script = String(first);
  let gate = shortScriptGate(script);
  const tries = [];
  if (gate.ok) return { ok: true, script, gate, tries };
  if (deps.lengthenScript) {
    for (const step3 of SHORT_SCRIPT_RETRY_STEPS) {
      let next = null;
      let error2;
      try {
        next = await deps.lengthenScript(job, gate, step3);
      } catch (err) {
        error2 = err instanceof Error ? err.message.slice(0, 200) : "rewrite failed";
      }
      if (next != null && String(next).trim()) {
        script = String(next);
        gate = shortScriptGate(script);
      }
      tries.push(__spreadValues({ step: step3.step, label: step3.label, words: gate.words, ok: gate.ok }, error2 ? { error: error2 } : {}));
      if (gate.ok) return { ok: true, script, gate, tries };
    }
  }
  const tried = tries.length ? ` Tried: ${tries.map((t) => `${t.step}. ${t.label} (${t.words} words${t.error ? `, ${t.error}` : ""})`).join("; ")}.` : "";
  const error = `${PRE_TTS_GATE_PREFIX}: ${gate.problems.join(" ")}${tried} How to pass: ${gate.howToPass} No voice credits were spent.`;
  return { ok: false, script, gate, tries, error };
}
async function workRenderQueue(deps) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i;
  const clock = deps.now || (() => /* @__PURE__ */ new Date());
  const started = clock().getTime();
  const budget = (_a2 = deps.budgetMs) != null ? _a2 : 2e5;
  const maxJobs = Math.max(1, Math.floor((_b = deps.maxJobs) != null ? _b : 3));
  const leaseMs = (_c = deps.leaseMs) != null ? _c : RENDER_LEASE_MS;
  const log = deps.log || (() => void 0);
  const out = { claimed: 0, done: 0, retried: 0, failed: 0, gated: 0, rows: [] };
  while (out.claimed < maxJobs && clock().getTime() - started < budget) {
    const token = (0, import_node_crypto2.randomUUID)();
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
    const hard = /Staff screens cannot be used|Only the Rob-HSKRG voice|Pre-render validation failed|voice cap|over its monthly voice|voice safety ceiling|Pre-TTS gate|Short cut is only|Short voiceover is too|Long-form voiceover is too short|voice pace/i.test(error);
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
function renderQueueProgress(jobs, now = /* @__PURE__ */ new Date(), minutesPerRender = 3) {
  var _a2, _b, _c;
  const p = { queued: 0, running: 0, done: 0, failed: 0, canceled: 0, waitingRetry: 0, pendingVoiceChars: 0, spentVoiceChars: 0, etaMinutes: 0, lastErrors: [], byBrand: {} };
  for (const j of jobs) {
    const b = (_a2 = p.byBrand)[_b = j.brand] || (_a2[_b] = { queued: 0, running: 0, done: 0, failed: 0, pendingVoiceChars: 0, spentVoiceChars: 0 });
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
  var _a2;
  const credits = (_a2 = input.credits) != null ? _a2 : ELEVENLABS_MONTHLY_CREDITS;
  const total = daysInMonth(input.month);
  const day = Math.max(1, Math.min(total, Math.floor(input.day)));
  const brands = [.../* @__PURE__ */ new Set([...Object.keys(input.used), ...Object.keys(input.queued || {})])].sort();
  const rows = brands.map((brand) => {
    var _a3;
    const usedChars = Math.max(0, Math.round(input.used[brand] || 0));
    const queuedChars = Math.max(0, Math.round(((_a3 = input.queued) == null ? void 0 : _a3[brand]) || 0));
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
function iso3(v) {
  if (v == null) return null;
  const d2 = v instanceof Date ? v : new Date(String(v));
  return Number.isNaN(d2.getTime()) ? null : d2.toISOString();
}
function rowToJob(r) {
  const ids = Array.isArray(r.post_ids) ? r.post_ids.map(String) : typeof r.post_ids === "string" ? JSON.parse(r.post_ids) : [];
  const result3 = r.result == null ? null : typeof r.result === "string" ? JSON.parse(r.result) : r.result;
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
    runAfter: iso3(r.run_after) || (/* @__PURE__ */ new Date(0)).toISOString(),
    leaseToken: r.lease_token == null ? null : String(r.lease_token),
    leaseUntil: iso3(r.lease_until),
    lastError: r.last_error == null ? null : String(r.last_error),
    voiceChars: Number(r.voice_chars) || 0,
    result: result3,
    createdAt: iso3(r.created_at) || (/* @__PURE__ */ new Date(0)).toISOString(),
    updatedAt: iso3(r.updated_at) || (/* @__PURE__ */ new Date(0)).toISOString(),
    finishedAt: iso3(r.finished_at)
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
      var _a2;
      const res = await query(
        `update ${t} set status = $3, last_error = $4, run_after = $5::timestamptz, result = $6::jsonb, finished_at = $7::timestamptz, post_ids = $8::jsonb,
           attempts = case when $9::boolean then greatest(0, attempts - 1) else attempts end,
           lease_token = null, lease_until = null, updated_at = now()
         where id = $1 and lease_token = $2`,
        [id, token, patch.status, patch.lastError, patch.runAfter, patch.result == null ? null : JSON.stringify(patch.result), patch.finishedAt, JSON.stringify(patch.postIds), Boolean(patch.refundAttempt)]
      );
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    },
    async list({ brand, workspaceId, since }) {
      const res = await query(
        `select ${COLS} from ${t} where ($1::text is null or brand = $1) and ($2::text is null or workspace_id = $2) and ($3::timestamptz is null or created_at >= $3::timestamptz) order by created_at desc limit 500`,
        [brand || null, workspaceId || null, since ? since.toISOString() : null]
      );
      return res.rows.map(rowToJob);
    },
    async cancel(id) {
      var _a2;
      const res = await query(`update ${t} set status = 'canceled', lease_token = null, lease_until = null, updated_at = now() where id = $1 and status in ('queued', 'running')`, [id]);
      return ((_a2 = res.rowCount) != null ? _a2 : 0) > 0;
    }
  };
}
async function renderQueueTableReady(query, table = RENDER_JOB_TABLE) {
  var _a2;
  const res = await query(`select to_regclass($1) is not null as ok`, [table]).catch(() => ({ rows: [] }));
  return Boolean((_a2 = res.rows[0]) == null ? void 0 : _a2.ok);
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
  var _a2, _b, _c;
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return m ? decode((_c = (_b = (_a2 = m[1]) != null ? _a2 : m[2]) != null ? _b : m[3]) != null ? _c : "") : "";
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
  var _a2;
  const parts = srcset.split(/,\s+(?=\S)/).map((p) => p.trim().split(/\s+/)).filter((p) => p[0]).map(([u, d2]) => ({ u, w: parseFloat(String(d2 || "1").replace(/[wx]$/, "")) || 1 }));
  parts.sort((a, b) => b.w - a.w);
  return ((_a2 = parts[0]) == null ? void 0 : _a2.u) || "";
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
  var _a2, _b;
  const f = input.fetchImpl || fetch;
  const origin = new URL(input.origin).origin;
  const maxPages = (_a2 = input.maxPages) != null ? _a2 : 40;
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

// src/publish-now.ts
var PUBLISH_REASON_MIN = 3;
var PUBLISH_LOG_MAX = 50;
function etHour(now) {
  const h = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", hourCycle: "h23" }).format(now);
  return Number(h) % 24;
}
function socialVideoQuietHours(now = /* @__PURE__ */ new Date()) {
  const h = etHour(now);
  return h >= 23 || h < 3;
}
function isOverduePost(p, now = /* @__PURE__ */ new Date()) {
  if (p.status !== "scheduled" || !p.scheduledAt) return false;
  const t = Date.parse(p.scheduledAt);
  return Number.isFinite(t) && t <= now.getTime();
}
function lateBy(scheduledAt, now = /* @__PURE__ */ new Date()) {
  const mins = Math.max(0, Math.round((now.getTime() - Date.parse(scheduledAt)) / 6e4));
  if (mins < 60) return `${mins}m late`;
  const h = Math.floor(mins / 60);
  if (h < 48) return `${h}h ${mins % 60}m late`;
  return `${Math.floor(h / 24)}d late`;
}
var NOT_LIVE_STATES = /* @__PURE__ */ new Set(["no_link", "not_found"]);
function realPlatformId(id) {
  const v = String(id || "").trim();
  return Boolean(v) && v !== "manual" && !v.startsWith("manual:");
}
function republishEligibility(p, now = /* @__PURE__ */ new Date()) {
  var _a2;
  const status = String(p.status || "");
  if (status === "failed") return { eligible: true, why: "failed", rollbackFirst: false };
  if (isOverduePost({ status, scheduledAt: (_a2 = p.scheduledAt) != null ? _a2 : null }, now)) return { eligible: true, why: "overdue", rollbackFirst: false };
  if (status !== "published" && status !== "partial") return { eligible: false };
  if (NOT_LIVE_STATES.has(String(p.verifyState || ""))) return { eligible: true, why: "not_live", rollbackFirst: true };
  if (p.verifyState === "verified" || p.verifyState === "mismatch" || p.postedByHand) return { eligible: false };
  if (p.externalId !== void 0 && !realPlatformId(p.externalId) && !String(p.externalUrl || "").trim()) {
    return { eligible: true, why: "no_link", rollbackFirst: true };
  }
  return { eligible: false };
}
function brandPublishNowCheck(input) {
  var _a2, _b, _c, _d;
  const now = (_a2 = input.now) != null ? _a2 : /* @__PURE__ */ new Date();
  if (input.preflight && !input.preflight.ok) {
    return { ok: false, error: `Preflight: ${input.preflight.reason}` };
  }
  const dup = republishNoDuplicateRefusal(input.duplicate);
  if (dup) return { ok: false, error: dup };
  const status = String(input.status || "");
  if (input.byHand) {
    return { ok: false, byHand: true, error: "This channel posts through Buffer or by hand. Use Mark as posted, or Retry the handoff." };
  }
  const elig = republishEligibility(input, now);
  if (elig.eligible && elig.rollbackFirst) {
    if (input.approvedBy !== void 0 && !String(input.approvedBy || "").trim()) {
      return { ok: false, error: "Approve this post first, then publish it." };
    }
    const reason2 = String(input.reason || "").trim().slice(0, 500);
    if (reason2.length < PUBLISH_REASON_MIN) return { ok: false, error: "Add a short reason for publishing now." };
    if (input.isVideo && socialVideoQuietHours(now)) {
      return { ok: false, error: "Video does not go out from 11 PM to 3 AM Eastern. Try again after 3 AM." };
    }
    return { ok: true, kind: "republish_now", reason: reason2, why: elig.why, rollbackFirst: true };
  }
  const overdue = isOverduePost({ status, scheduledAt: (_b = input.scheduledAt) != null ? _b : null }, now);
  if ((status === "failed" || overdue) && (input.externalId !== void 0 || input.externalUrl !== void 0)) {
    const single = republishNoDuplicateRefusal(
      republishDuplicateGuard({
        networks: ["post"],
        externalPostIds: { post: String((_c = input.externalId) != null ? _c : "") },
        liveLinks: { post: String((_d = input.externalUrl) != null ? _d : "") }
      })
    );
    if (single) return { ok: false, error: single };
  }
  if (status === "draft") return { ok: false, error: "Approve this post first. Publish now is for a failed post or one whose time has passed without publishing." };
  if (status === "scheduled" && !overdue) {
    return { ok: false, error: "This post is scheduled and not due yet. It publishes at its time, or reschedule it." };
  }
  if (status !== "failed" && !overdue) {
    return { ok: false, error: "Republish now is for a post that did not publish: failed, overdue, published with no link, or not live on the platform." };
  }
  if (input.approvedBy !== void 0 && !String(input.approvedBy || "").trim()) {
    return { ok: false, error: "Approve this post first, then publish it." };
  }
  const reason = String(input.reason || "").trim().slice(0, 500);
  if (reason.length < PUBLISH_REASON_MIN) return { ok: false, error: "Add a short reason for publishing now." };
  if (input.isVideo && socialVideoQuietHours(now)) {
    return { ok: false, error: "Video does not go out from 11 PM to 3 AM Eastern. Try again after 3 AM." };
  }
  return { ok: true, kind: "republish_now", reason };
}
function readPublishLog(meta) {
  const raw = meta && Array.isArray(meta.publishLog) ? meta.publishLog : [];
  return raw.filter((e) => Boolean(e) && typeof e === "object").map((e) => __spreadValues(__spreadValues(__spreadValues({
    at: String(e.at || ""),
    actor: String(e.actor || ""),
    action: String(e.action || "")
  }, typeof e.reason === "string" ? { reason: e.reason } : {}), e.result === "ok" || e.result === "failed" || e.result === "refused" ? { result: e.result } : {}), typeof e.detail === "string" ? { detail: e.detail } : {})).filter((e) => e.at && e.action);
}
function withPublishLog(meta, entry) {
  const base = __spreadValues({}, meta || {});
  const next = __spreadValues(__spreadValues(__spreadValues({
    at: entry.at || (/* @__PURE__ */ new Date()).toISOString(),
    actor: String(entry.actor || "").slice(0, 200),
    action: entry.action
  }, entry.reason ? { reason: String(entry.reason).slice(0, 500) } : {}), entry.result ? { result: entry.result } : {}), entry.detail ? { detail: String(entry.detail).slice(0, 500) } : {});
  base.publishLog = [...readPublishLog(base), next].slice(-PUBLISH_LOG_MAX);
  return base;
}

// src/preflight/run.ts
var checkSet = null;
function socialPreflightCheckSet() {
  if (!checkSet) checkSet = socialPreflightRegistry().all().map((c) => `${c.id}@${c.version}`).sort().join(",");
  return checkSet;
}
function socialPreflightFingerprint(post, stage) {
  const media = (u) => String(u || "").trim().replace("/staff-video/unapproved/", "/staff-video/approved/").replace(/([/=])staff-video%2Funapproved%2F/i, "$1staff-video%2Fapproved%2F");
  return preflightHash(
    JSON.stringify([
      stage === "draft" ? "draft" : "final",
      socialPreflightCheckSet(),
      String(post.channel || ""),
      String(post.format || ""),
      String(post.caption || "").trim(),
      String(post.title || "").trim(),
      String(post.linkUrl || "").trim(),
      (post.imageUrls || []).map(media),
      media(post.videoUrl),
      String(post.scheduledAt || "").slice(0, 10)
    ])
  );
}
var cardSink = null;
function setPreflightCardSink(sink) {
  cardSink = sink;
}
function preflightCardSink() {
  return cardSink;
}
async function preflightSocialPost(opts) {
  var _a2;
  const base = {
    post: opts.post,
    stage: opts.stage,
    brand: opts.brand,
    siblings: opts.siblings,
    facts: opts.facts,
    env: opts.env
  };
  const target = { kind: socialPreflightKind(opts.post, opts.stage, opts.brand), channel: String(opts.post.channel || "").toLowerCase() };
  let revoices = 0;
  const out = await runPreflightWithRetries({
    registry: socialPreflightRegistry(),
    input: base,
    target,
    now: opts.now,
    fingerprint: (i) => socialPreflightFingerprint(i.post, opts.stage),
    supports: (d2, i) => socialDirectiveSupport(d2, opts.hooks, i.post),
    regenerate: opts.retry === false ? void 0 : async (directives, _failures, ctx) => {
      const isRevoice = (d2) => d2.kind === "video" && d2.set.regenerate === "script";
      const capped = revoices >= 1 ? directives.filter(isRevoice) : [];
      const run = capped.length ? directives.filter((d2) => !isRevoice(d2)) : directives;
      const r = await applySocialDirectives(ctx.input, run, opts.hooks, { now: (opts.now ? opts.now() : /* @__PURE__ */ new Date()).getTime() });
      if (run.some(isRevoice) && !(r.unsupported || []).some((u) => isRevoice(u.directive))) revoices += 1;
      const unsupported2 = [
        ...r.unsupported || [],
        ...capped.map((directive) => ({ directive, reason: "This preflight run already re-voiced the video once; a second rewrite is not made (one voice call per fix).", blocker: "source-material" }))
      ];
      let gathered = opts.gatherFacts ? await opts.gatherFacts(r.post) : ctx.input.facts;
      if (!opts.gatherFacts && r.post !== ctx.input.post && run.some((d2) => d2.kind === "video")) {
        const videoTiming = stampedVideoTiming(r.post);
        if (videoTiming) gathered = __spreadProps(__spreadValues({}, gathered || {}), { videoTiming });
      }
      const facts = r.facts ? __spreadValues(__spreadValues({}, gathered || {}), r.facts) : gathered;
      return { input: __spreadProps(__spreadValues({}, ctx.input), { post: r.post, facts }), unsupported: unsupported2.length ? unsupported2 : void 0 };
    }
  });
  const record = out.record;
  const changed = JSON.stringify(out.input.post) !== JSON.stringify(opts.post);
  if (record.status === "needs_review" && opts.notify) await announceNeedsReview(record, out.input.post, opts.notify);
  else if (record.status === "passed" && opts.notify) {
    const prev = readPreflightRecord((_a2 = opts.post.aiMeta) == null ? void 0 : _a2.preflight);
    if ((prev == null ? void 0 : prev.status) === "needs_review") await announce(opts.notify, out.input.post, { event: "passed", checkIds: prev.review.map((r) => r.checkId), body: "Preflight passed.", reason: "Passed preflight after a change." });
  }
  return { record, post: out.input.post, changed };
}
function itemTitle(post) {
  const t = String(post.title || "").trim() || String(post.caption || "").split("\n").find((l) => l.trim()) || post.id;
  return t.replace(/\s+/g, " ").slice(0, 80);
}
async function announce(notify, post, e) {
  const sink = notify.sink === void 0 ? cardSink : notify.sink;
  if (!sink) return;
  try {
    await sink(__spreadValues({
      brand: notify.brand,
      brandLabel: notify.brandLabel,
      desk: notify.desk || "Social",
      itemId: post.id,
      itemTitle: itemTitle(post),
      itemUrl: notify.itemUrl || ""
    }, e));
  } catch (err) {
    console.error("[preflight] board card failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
  }
}
async function announceNeedsReview(record, post, notify) {
  const body = renderPreflightMarkdown(record, { id: post.id, title: itemTitle(post), url: notify.itemUrl, brand: notify.brandLabel || notify.brand, desk: notify.desk || "Social" });
  await announce(notify, post, { event: "failed", checkIds: record.review.map((r) => r.checkId), body });
}
async function announcePreflightOverride(record, post, notify) {
  if (!record.override) return;
  await announce(notify, post, {
    event: "overridden",
    checkIds: record.review.map((r) => r.checkId),
    body: "",
    by: record.override.by,
    reason: record.override.reason
  });
}
function socialPreflightRecordOf(aiMeta) {
  return readPreflightRecord(aiMeta == null ? void 0 : aiMeta.preflight);
}
function socialPreflightGate(post) {
  const record = socialPreflightRecordOf(post.aiMeta);
  return preflightGate(record, socialPreflightFingerprint(post, "approve"));
}
function withPreflightRecord(aiMeta, record) {
  return __spreadProps(__spreadValues({}, aiMeta || {}), { preflight: record });
}
async function flagUnverifiedPublish(opts) {
  var _a2;
  const registry2 = createPreflightRegistry([publishPlatformIdCheck]);
  const input = { post: opts.post, stage: "publish", facts: { publishProof: { ok: false, reason: opts.reason } } };
  const out = await runPreflightWithRetries({
    registry: registry2,
    input,
    target: { kind: socialPreflightKind(opts.post, "publish"), channel: String(opts.post.channel || "").toLowerCase() },
    now: opts.now,
    fingerprint: (i) => socialPreflightFingerprint(i.post, "publish"),
    regenerate: async (directives, _failures, ctx) => {
      const r = await applySocialDirectives(ctx.input, directives, opts.hooks);
      const facts = __spreadValues(__spreadValues({}, ctx.input.facts || {}), r.facts || {});
      return { input: __spreadProps(__spreadValues({}, ctx.input), { post: r.post, facts }), unsupported: r.unsupported };
    }
  });
  const proof = ((_a2 = out.input.facts) == null ? void 0 : _a2.publishProof) || { ok: false, reason: opts.reason };
  if (out.record.status === "needs_review" && opts.notify) await announceNeedsReview(out.record, out.input.post, opts.notify);
  return { record: out.record, post: out.input.post, changed: JSON.stringify(out.input.post) !== JSON.stringify(opts.post), proof };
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

// src/desk-log.ts
var DESK_LOG_DESKS = ["social", "blog", "seo", "outbound", "gallery", "fill", "referrals", "admin", "connections"];
var DESK_LOG_ACTIONS = [
  "fill",
  "fill_skip",
  "draft",
  "approve",
  "schedule",
  "publish_attempt",
  "platform_response",
  "retry",
  "failure",
  "blog_publish",
  "seo_change",
  "outbound_send",
  "outbound_draft",
  "gallery_capture",
  "verify",
  "rollback",
  "republish",
  "resolve",
  "note",
  "reminder",
  "disconnect"
];
var DESK_LOG_OUTCOMES = ["ok", "verified", "unverified", "mismatch", "failed", "skipped", "info"];
var DESK_LOG_PROBLEM_OUTCOMES = ["unverified", "mismatch", "failed", "skipped"];
var MAX_TEXT = 1e3;
var MAX_META = 4e3;
function redactDeskSecrets(text2) {
  return String(text2 != null ? text2 : "").replace(/\b(bearer|basic)\s+[A-Za-z0-9._~+/=-]{8,}/gi, "$1 [redacted]").replace(
    /([?&;\s"'{,]|^)((?:access_|refresh_|id_|page_)?token|api[_-]?key|apikey|key|client_secret|secret|password|passwd|authorization|signature)(["']?\s*[:=]\s*["']?)([^\s"'&,}]+)/gi,
    "$1$2$3[redacted]"
  ).replace(/([?&])(code|sig|state)=([^&\s"']+)/gi, "$1$2=[redacted]").replace(/\bEAA[A-Za-z0-9]{20,}\b/g, "[redacted]").replace(/\bAIza[0-9A-Za-z_-]{20,}/g, "[redacted]").replace(/\bya29\.[A-Za-z0-9._-]{10,}/g, "[redacted]").replace(/\b(sk|pk|rk)_(live|test)_[A-Za-z0-9]{8,}\b/g, "[redacted]").replace(/\bsk-[A-Za-z0-9_-]{16,}\b/g, "[redacted]").replace(/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{6,}\b/g, "[redacted]").replace(/\b[a-f0-9]{40,}\b/gi, "[redacted]").replace(/\b[A-Za-z0-9+/]{48,}={0,2}/g, "[redacted]");
}
var SECRET_KEY = /token|secret|password|passwd|api[_-]?key|apikey|authorization|cookie|signature|creds|credential/i;
function redactDeskMeta(meta, depth = 0) {
  if (!meta || typeof meta !== "object" || Array.isArray(meta) || depth > 4) return {};
  const out = {};
  for (const [k, v] of Object.entries(meta)) {
    if (SECRET_KEY.test(k)) continue;
    out[k] = redactValue(v, depth + 1);
  }
  return out;
}
function redactValue(v, depth) {
  if (typeof v === "string") return redactDeskSecrets(v).slice(0, MAX_TEXT);
  if (typeof v === "number" || typeof v === "boolean" || v === null) return v;
  if (Array.isArray(v)) return v.slice(0, 50).map((x) => redactValue(x, depth + 1));
  if (typeof v === "object") return redactDeskMeta(v, depth);
  return void 0;
}
function text(v, max = MAX_TEXT) {
  return redactDeskSecrets(String(v != null ? v : "")).slice(0, max);
}
function pick2(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}
var seq = 0;
function defaultId(at) {
  seq = (seq + 1) % 1e6;
  return `dle_${Date.parse(at).toString(36)}_${seq.toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
function buildDeskEvent(input, now = /* @__PURE__ */ new Date()) {
  var _a2, _b, _c;
  const objectId = String((_a2 = input.objectId) != null ? _a2 : "").trim();
  if (!objectId) throw new Error("Desk log event needs an object id.");
  const at = input.at && Number.isFinite(Date.parse(input.at)) ? new Date(input.at).toISOString() : now.toISOString();
  let meta = redactDeskMeta((_b = input.meta) != null ? _b : {});
  if (JSON.stringify(meta).length > MAX_META) meta = { truncated: true };
  const code = input.responseCode;
  return {
    id: ((_c = input.id) == null ? void 0 : _c.trim()) || defaultId(at),
    at,
    actor: text(input.actor || "system", 200),
    brand: text(input.brand, 120),
    workspaceId: text(input.workspaceId, 120),
    desk: pick2(input.desk, DESK_LOG_DESKS, "admin"),
    action: pick2(input.action, DESK_LOG_ACTIONS, "note"),
    outcome: pick2(input.outcome, DESK_LOG_OUTCOMES, "info"),
    objectId: text(objectId, 200),
    channel: text(input.channel, 60),
    request: text(input.request, 500),
    responseCode: typeof code === "number" && Number.isFinite(code) ? Math.trunc(code) : null,
    platformPostId: text(input.platformPostId, 200),
    platformUrl: safeUrl(input.platformUrl),
    error: text(input.error),
    meta,
    refEventId: text(input.refEventId, 200)
  };
}
function safeUrl(v) {
  const s = String(v != null ? v : "").trim();
  if (!/^https?:\/\//i.test(s)) return "";
  return redactDeskSecrets(s).slice(0, 500);
}
function deskLogSchemaSql(table = "staff_desk_events") {
  if (!/^[a-z][a-z0-9_]*$/.test(table)) throw new Error("Invalid desk log table name");
  return `create table if not exists ${table} (
  id text primary key,
  at timestamptz not null default now(),
  actor text not null default '',
  brand text not null default '',
  workspace_id text not null default '',
  desk text not null,
  action text not null,
  outcome text not null,
  object_id text not null,
  channel text not null default '',
  request text not null default '',
  response_code int,
  platform_post_id text not null default '',
  platform_url text not null default '',
  error text not null default '',
  meta jsonb not null default '{}'::jsonb,
  ref_event_id text not null default ''
);
create index if not exists ${table}_at_idx on ${table} (at desc);
create index if not exists ${table}_object_idx on ${table} (workspace_id, object_id, at desc);
create index if not exists ${table}_outcome_idx on ${table} (outcome, at desc);`;
}
function deskEventLabel(e) {
  const what = e.action.replace(/_/g, " ");
  const where = e.channel ? `${e.channel} ` : e.desk === "social" ? "" : `${e.desk} `;
  return `${where}${what}: ${e.outcome}`.replace(/^\w/, (c) => c.toUpperCase());
}
var NON_VERIFIED_DESKS = ["blog", "seo", "outbound", "gallery", "fill"];
var DESK_STEPS = ["drafted", "approved", "scheduled", "published", "sent", "failed", "skipped"];
var STEP_ACTION = {
  blog: { drafted: "draft", approved: "approve", scheduled: "schedule", published: "blog_publish", sent: "blog_publish" },
  seo: { drafted: "draft", approved: "approve", scheduled: "schedule", published: "seo_change", sent: "seo_change" },
  outbound: { drafted: "outbound_draft", approved: "approve", scheduled: "schedule", published: "outbound_send", sent: "outbound_send" },
  gallery: { drafted: "draft", approved: "approve", scheduled: "schedule", published: "gallery_capture", sent: "gallery_capture" },
  fill: { drafted: "fill", approved: "approve", scheduled: "schedule", published: "fill", sent: "fill" },
  social: { drafted: "draft", approved: "approve", scheduled: "schedule", published: "publish_attempt", sent: "publish_attempt" },
  referrals: { drafted: "draft", approved: "approve", scheduled: "schedule", published: "publish_attempt", sent: "publish_attempt" },
  admin: {},
  connections: {}
};
function deskStep(desk, step3, input) {
  var _b, _c, _d, _e;
  const _a2 = input, { of, reason } = _a2, rest = __objRest(_a2, ["of", "reason"]);
  const map = (_b = STEP_ACTION[desk]) != null ? _b : {};
  const problem = step3 === "failed" || step3 === "skipped";
  const base = problem ? of || (desk === "outbound" ? "sent" : "published") : step3;
  const action = problem && desk === "fill" && step3 === "skipped" ? "fill_skip" : (_c = map[base]) != null ? _c : problem ? "failure" : "note";
  const outcome = problem ? step3 : step3 === "approved" || step3 === "scheduled" ? "info" : "ok";
  const why = String((_d = reason != null ? reason : input.error) != null ? _d : "").trim();
  return __spreadProps(__spreadValues({}, rest), {
    desk,
    action,
    outcome,
    error: problem ? why || "No reason given" : rest.error,
    meta: __spreadProps(__spreadValues({}, (_e = rest.meta) != null ? _e : {}), { step: step3, clears: action })
  });
}
function openDeskDiscrepancies(events) {
  var _a2;
  const byObject = /* @__PURE__ */ new Map();
  for (const e of events) {
    const key = `${e.workspaceId}|${e.objectId}`;
    const list = byObject.get(key);
    if (list) list.push(e);
    else byObject.set(key, [e]);
  }
  const out = [];
  for (const list of byObject.values()) {
    list.sort((a, b) => Date.parse(a.at) - Date.parse(b.at) || a.id.localeCompare(b.id));
    let open = null;
    let attempts = 0;
    for (const e of list) {
      if (e.action === "resolve" || e.outcome === "verified") {
        open = null;
        attempts = 0;
      } else if (DESK_LOG_PROBLEM_OUTCOMES.includes(e.outcome)) {
        open = e;
        attempts += 1;
      } else if (e.outcome === "ok" && (e.action === "blog_publish" || e.action === "seo_change" || e.action === "outbound_send" || e.action === "gallery_capture" || e.action === "fill" || e.action === ((_a2 = e.meta) == null ? void 0 : _a2.clears) && NON_VERIFIED_DESKS.includes(e.desk))) {
        open = null;
        attempts = 0;
      }
    }
    if (open) out.push({ event: open, attempts, kind: open.outcome });
  }
  return out.sort((a, b) => Date.parse(b.event.at) - Date.parse(a.event.at));
}
function deskDailyCounts(events, timeZone = "America/New_York") {
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
  const map = /* @__PURE__ */ new Map();
  for (const e of events) {
    const t = Date.parse(e.at);
    if (!Number.isFinite(t)) continue;
    const day = fmt.format(new Date(t));
    let row2 = map.get(day);
    if (!row2) {
      row2 = { day, total: 0, ok: 0, verified: 0, unverified: 0, mismatch: 0, failed: 0, skipped: 0, info: 0 };
      map.set(day, row2);
    }
    row2.total += 1;
    row2[e.outcome] += 1;
  }
  return [...map.values()].sort((a, b) => b.day.localeCompare(a.day));
}
function filterDeskEvents(events, f) {
  var _a2;
  const q = (_a2 = f.q) == null ? void 0 : _a2.trim().toLowerCase();
  const since = f.sinceIso ? Date.parse(f.sinceIso) : NaN;
  return events.filter(
    (e) => (!f.workspaceId || e.workspaceId === f.workspaceId) && (!f.brand || e.brand === f.brand) && (!f.desk || e.desk === f.desk) && (!f.outcome || e.outcome === f.outcome) && (!f.objectId || e.objectId === f.objectId) && (!Number.isFinite(since) || Date.parse(e.at) >= since) && (!q || [e.objectId, e.request, e.error, e.platformUrl, e.channel, e.actor].some((s) => s.toLowerCase().includes(q)))
  );
}

// src/verify.ts
var HASHTAG = /#[\p{L}\p{N}_]+/gu;
function normalizeCaption(text2) {
  return String(text2 || "").replace(/https?:\/\/\S+/g, " ").replace(HASHTAG, " ").replace(/[​-‍﻿]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim().toLowerCase();
}
function duplicateHashtags(text2) {
  var _a2;
  const seen = /* @__PURE__ */ new Map();
  for (const m of String(text2 || "").matchAll(HASHTAG)) {
    const k = m[0].toLowerCase();
    seen.set(k, ((_a2 = seen.get(k)) != null ? _a2 : 0) + 1);
  }
  return [...seen.entries()].filter(([, n]) => n > 1).map(([k]) => k);
}
function words2(s) {
  return s.split(" ").filter(Boolean);
}
function captionOverlap(approved, live) {
  const a = words2(normalizeCaption(approved));
  if (!a.length) return 1;
  const b = new Set(words2(normalizeCaption(live)));
  return a.filter((w) => b.has(w)).length / a.length;
}
var CAPTION_MATCH_MIN = 0.85;
function aspect(m) {
  return m.width && m.height ? m.width / m.height : null;
}
function mediaProblems(approved, live) {
  if (!approved.length || !live) return [];
  if (!live.length) return ["The platform shows no media, but the approved post has media."];
  const out = [];
  const n = Math.min(approved.length, live.length);
  for (let i = 0; i < n; i++) {
    const a = approved[i];
    const b = live[i];
    if (a.hash && b.hash) {
      if (!sameMediaHash(a.hash, b.hash)) out.push(`Media ${i + 1} on the platform is not the approved image.`);
      continue;
    }
    const ra = aspect(a);
    const rb = aspect(b);
    if (ra && rb && Math.abs(ra - rb) / ra > 0.02) {
      out.push(`Media ${i + 1} on the platform is ${b.width}x${b.height}, approved ${a.width}x${a.height}.`);
    }
  }
  if (live.length < approved.length) out.push(`The platform shows ${live.length} of ${approved.length} approved media.`);
  return out;
}
function averageHash(gray8x8) {
  if (gray8x8.length !== 64) throw new Error("averageHash needs 64 grayscale values (8x8).");
  let sum = 0;
  for (let i = 0; i < 64; i++) sum += gray8x8[i];
  const mean = sum / 64;
  let hex = "";
  for (let i = 0; i < 64; i += 4) {
    let nibble = 0;
    for (let j = 0; j < 4; j++) nibble = nibble << 1 | (gray8x8[i + j] > mean ? 1 : 0);
    hex += nibble.toString(16);
  }
  return `ahash:${hex}`;
}
function averageHashDistance(a, b) {
  var _a2, _b;
  const x = (_a2 = /^ahash:([0-9a-f]{16})$/.exec(a)) == null ? void 0 : _a2[1];
  const y = (_b = /^ahash:([0-9a-f]{16})$/.exec(b)) == null ? void 0 : _b[1];
  if (!x || !y) return 64;
  let d2 = 0;
  for (let i = 0; i < 16; i++) {
    let v = parseInt(x[i], 16) ^ parseInt(y[i], 16);
    while (v) {
      d2 += v & 1;
      v >>= 1;
    }
  }
  return d2;
}
var AVERAGE_HASH_MAX_DISTANCE = 10;
function sameMediaHash(a, b) {
  if (a.startsWith("ahash:") && b.startsWith("ahash:")) return averageHashDistance(a, b) <= AVERAGE_HASH_MAX_DISTANCE;
  return a === b;
}
function assessPublishedPost(post, observed) {
  const permalink = (observed == null ? void 0 : observed.permalink) || "";
  if (!post.externalId && !post.externalUrl) {
    return {
      state: "no_link",
      reasons: ["Staff marked this published, but there is no platform id or link to check. Published (no link) is not success."],
      permalink: "",
      observed
    };
  }
  if (!observed) {
    return { state: "unverifiable", reasons: ["No lookup is available for this channel."], permalink: "", observed };
  }
  if (observed.error && !observed.found && !isNotFoundCode(observed.code)) {
    return { state: "unverifiable", reasons: [observed.error], permalink: "", observed };
  }
  if (observed.processing) {
    return { state: "pending", reasons: ["The platform is still processing this post."], permalink, observed };
  }
  if (!observed.found) {
    const why = observed.bufferStatus ? `Buffer status is "${observed.bufferStatus}"; the post never went out.` : "The platform says this post does not exist.";
    return { state: "not_found", reasons: [why], permalink: "", observed };
  }
  const reasons = [];
  if (!permalink) reasons.push("The platform returned no permalink.");
  if (observed.caption !== void 0) {
    const dups = duplicateHashtags(observed.caption);
    if (dups.length) reasons.push(`Hashtags appear twice on the platform: ${dups.slice(0, 6).join(" ")}.`);
    const overlap = captionOverlap(post.caption, observed.caption);
    if (overlap < CAPTION_MATCH_MIN) reasons.push(`The caption on the platform differs from the approved caption (${Math.round(overlap * 100)}% match).`);
  }
  reasons.push(...mediaProblems(post.media, observed.media));
  return { state: reasons.length ? "mismatch" : "verified", reasons, permalink, observed };
}
function isNotFoundCode(code) {
  return code === 404 || code === 410 || code === 100;
}
function isFalsePublished(result3) {
  return result3.state === "no_link" || result3.state === "not_found";
}
var VERIFY_ROLLBACK_CAP = 3;
function nyDay(iso4) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(
    typeof iso4 === "string" ? new Date(iso4) : iso4
  );
}
function planFalsePublishedRollback(opts) {
  var _a2, _b, _c;
  const now = (_a2 = opts.now) != null ? _a2 : /* @__PURE__ */ new Date();
  const attempt = (opts.post.rollbacks || 0) + 1;
  if (attempt > ((_b = opts.cap) != null ? _b : VERIFY_ROLLBACK_CAP)) return { action: "cap_reached", attempt };
  const lead = Math.max(0, Math.min(30, (_c = opts.leadMinutes) != null ? _c : 5));
  const soon = new Date(now.getTime() + lead * 6e4).toISOString();
  const sameDay = opts.post.scheduledAt ? nyDay(opts.post.scheduledAt) === nyDay(now) : false;
  if (sameDay || !opts.nextOpenSlot) return { action: "republish_now", scheduledAt: soon, attempt };
  return { action: "next_open_slot", scheduledAt: opts.nextOpenSlot, attempt };
}
async function getJson(fetchImpl, url, headers = {}) {
  try {
    const res = await fetchImpl(url, { headers });
    const body = await res.json().catch(() => ({}));
    return { status: res.status, body, error: "" };
  } catch (err) {
    return { status: 0, body: {}, error: err instanceof Error ? err.message : String(err) };
  }
}
function graphError(body) {
  const e = body.error;
  return e ? { code: typeof e.code === "number" ? e.code : null, message: String(e.message || "Graph API error") } : null;
}
async function lookupFacebookPost(id, token, fetchImpl = fetch) {
  const url = `https://graph.facebook.com/${META_GRAPH_VERSION}/${encodeURIComponent(id)}?fields=permalink_url,message,full_picture,is_published`;
  const r = await getJson(fetchImpl, url, { Authorization: `Bearer ${token}` });
  const err = graphError(r.body);
  if (r.status === 0) return { found: false, code: null, error: r.error || "Network error" };
  if (err) return { found: false, code: err.code === 100 || r.status === 404 ? 404 : r.status, error: err.message };
  return {
    found: r.body.is_published !== false,
    permalink: String(r.body.permalink_url || ""),
    caption: String(r.body.message || ""),
    media: r.body.full_picture ? [{ url: String(r.body.full_picture), kind: "image" }] : [],
    code: r.status
  };
}
async function lookupInstagramMedia(id, token, fetchImpl = fetch) {
  const url = `https://graph.facebook.com/${META_GRAPH_VERSION}/${encodeURIComponent(id)}?fields=permalink,caption,media_type,media_url,thumbnail_url`;
  const r = await getJson(fetchImpl, url, { Authorization: `Bearer ${token}` });
  const err = graphError(r.body);
  if (r.status === 0) return { found: false, code: null, error: r.error || "Network error" };
  if (err) return { found: false, code: err.code === 100 || r.status === 404 ? 404 : r.status, error: err.message };
  const type = String(r.body.media_type || "");
  const mediaUrl = String(r.body.media_url || r.body.thumbnail_url || "");
  return {
    found: true,
    permalink: String(r.body.permalink || ""),
    caption: String(r.body.caption || ""),
    media: mediaUrl ? [{ url: mediaUrl, kind: type === "VIDEO" || type === "REELS" ? "video" : "image" }] : [],
    code: r.status
  };
}
async function lookupYouTubeVideo(id, creds, fetchImpl = fetch) {
  var _a2, _b, _c, _d;
  const key = creds.apiKey ? `&key=${encodeURIComponent(creds.apiKey)}` : "";
  const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,status,processingDetails&id=${encodeURIComponent(id)}${key}`;
  const r = await getJson(fetchImpl, url, creds.accessToken ? { Authorization: `Bearer ${creds.accessToken}` } : {});
  if (r.status === 0) return { found: false, code: null, error: r.error || "Network error" };
  if (r.status >= 400) return { found: false, code: r.status, error: `YouTube returned ${r.status}.` };
  const item = (_a2 = r.body.items) == null ? void 0 : _a2[0];
  if (!item) return { found: false, code: 404 };
  const upload = String(((_b = item.status) == null ? void 0 : _b.uploadStatus) || "");
  if (upload === "rejected" || upload === "failed" || upload === "deleted") return { found: false, code: 410, error: `YouTube upload status is ${upload}.` };
  return {
    found: true,
    processing: upload === "uploaded",
    permalink: `https://www.youtube.com/watch?v=${id}`,
    caption: `${String(((_c = item.snippet) == null ? void 0 : _c.title) || "")}
${String(((_d = item.snippet) == null ? void 0 : _d.description) || "")}`,
    code: r.status
  };
}
async function lookupBufferPost(id, lookup) {
  const r = await lookup(id).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : String(err) }));
  if (!r.ok) return { found: false, code: null, error: r.error };
  const status = r.status.toLowerCase();
  if (status === "sent" && !r.error) return { found: true, permalink: r.externalUrl || "", bufferStatus: r.status, code: 200 };
  if (status === "sending" || status === "scheduled" || status === "buffer" || status === "draft" || status === "needs_approval") {
    return { found: false, processing: true, bufferStatus: r.status, code: 200 };
  }
  return { found: false, bufferStatus: r.status, code: 404, error: r.error || void 0 };
}
function verifyTarget(post) {
  const raw = String(post.externalId || "").trim();
  if (raw.startsWith("buffer:")) return { id: raw.slice(7), viaBuffer: true };
  if (raw) return { id: raw, viaBuffer: false };
  const yt = /(?:youtu\.be\/|[?&]v=|\/shorts\/)([A-Za-z0-9_-]{6,})/.exec(post.externalUrl || "");
  if (yt && post.channel === "youtube") return { id: yt[1], viaBuffer: false };
  return null;
}
async function observePublishedPost(post, creds, fetchImpl = fetch) {
  const target = verifyTarget(post);
  if (!target || !creds) return null;
  if (target.viaBuffer || creds.provider === "buffer") {
    return creds.provider === "buffer" ? lookupBufferPost(target.id, creds.lookup) : null;
  }
  if (creds.provider === "meta") {
    if (post.channel === "instagram") return lookupInstagramMedia(target.id, creds.pageAccessToken, fetchImpl);
    if (post.channel === "facebook") return lookupFacebookPost(target.id, creds.pageAccessToken, fetchImpl);
    return null;
  }
  if (creds.provider === "youtube" && post.channel === "youtube") return lookupYouTubeVideo(target.id, creds, fetchImpl);
  return null;
}

// src/verify-run.ts
var VERIFY_DEFAULT_WINDOW_HOURS = 48;
var VERIFY_BACKFILL_DAYS = 14;
var VERIFY_GRACE_MINUTES = 10;
function outcomeFor(result3) {
  if (result3.state === "verified") return "verified";
  if (result3.state === "mismatch") return "mismatch";
  if (result3.state === "no_link" || result3.state === "not_found") return "unverified";
  return "info";
}
async function runPublishVerifier(opts) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const now = (_a2 = opts.now) != null ? _a2 : /* @__PURE__ */ new Date();
  const hours = opts.backfill ? VERIFY_BACKFILL_DAYS * 24 : (_b = opts.windowHours) != null ? _b : VERIFY_DEFAULT_WINDOW_HOURS;
  const sinceIso = new Date(now.getTime() - hours * 36e5).toISOString();
  const untilIso = new Date(now.getTime() - VERIFY_GRACE_MINUTES * 6e4).toISOString();
  const posts = await opts.store.listForVerify({ sinceIso, untilIso, limit: (_c = opts.limit) != null ? _c : 50 });
  const sum = {
    checked: 0,
    verified: 0,
    mismatch: 0,
    falsePublished: 0,
    rolledBack: 0,
    capReached: 0,
    pending: 0,
    unverifiable: 0,
    events: []
  };
  let current = null;
  const write = async (input) => {
    var _a3;
    const e = buildDeskEvent(__spreadProps(__spreadValues({ actor: "system:verifier", brand: (current == null ? void 0 : current.brand) || opts.brand }, input), { desk: (_a3 = input.desk) != null ? _a3 : "social" }), now);
    await opts.log.append(e);
    sum.events.push(e);
    if (opts.notify && ["unverified", "mismatch", "failed"].includes(e.outcome)) await opts.notify(e);
    return e;
  };
  for (const post of posts) {
    current = post;
    sum.checked += 1;
    const creds = await opts.store.credsFor(post).catch(() => null);
    let observed = await observePublishedPost(post, creds, (_d = opts.fetch) != null ? _d : fetch);
    if (observed && opts.store.enrichObservation) observed = await opts.store.enrichObservation(observed).catch(() => observed);
    const result3 = assessPublishedPost(post, observed);
    await opts.store.saveVerify(post, result3);
    if (result3.state === "pending") {
      sum.pending += 1;
      continue;
    }
    if (result3.state === "unverifiable") sum.unverifiable += 1;
    if (result3.state === "verified") sum.verified += 1;
    if (result3.state === "mismatch") sum.mismatch += 1;
    const falsePublished = isFalsePublished(result3);
    if (falsePublished) sum.falsePublished += 1;
    if (post.lastVerifyState === result3.state && !falsePublished) continue;
    const verifyEvent = await write({
      action: "verify",
      outcome: outcomeFor(result3),
      workspaceId: post.workspaceId,
      objectId: post.id,
      channel: post.channel,
      request: `Verify ${post.channel} post scheduled ${(_e = post.scheduledAt) != null ? _e : "unknown"}`,
      responseCode: (_f = observed == null ? void 0 : observed.code) != null ? _f : null,
      platformPostId: post.externalId,
      platformUrl: result3.permalink || post.externalUrl,
      error: result3.state === "verified" ? "" : result3.reasons.join(" "),
      meta: {
        state: result3.state,
        reasons: result3.reasons,
        bufferStatus: (_g = observed == null ? void 0 : observed.bufferStatus) != null ? _g : "",
        observedCaption: (_i = (_h = observed == null ? void 0 : observed.caption) == null ? void 0 : _h.slice(0, 600)) != null ? _i : "",
        observedMedia: (_j = observed == null ? void 0 : observed.media) != null ? _j : []
      }
    });
    if (!falsePublished) continue;
    const plan = planFalsePublishedRollback({
      post,
      now,
      nextOpenSlot: await opts.store.nextOpenSlot(post).catch(() => null)
    });
    if (plan.action === "cap_reached") {
      sum.capReached += 1;
      await write({
        action: "rollback",
        outcome: "failed",
        workspaceId: post.workspaceId,
        objectId: post.id,
        channel: post.channel,
        request: "Automatic rollback and republish",
        error: `Stopped after ${plan.attempt - 1} automatic rollbacks. Check the channel, then use Roll back and republish or Resolve.`,
        meta: { plan },
        refEventId: verifyEvent.id
      });
      continue;
    }
    if (!opts.autoRollback) {
      await write({
        action: "note",
        outcome: "info",
        workspaceId: post.workspaceId,
        objectId: post.id,
        channel: post.channel,
        request: "Automatic rollback is off on this deploy; Roll back and republish is available on this entry.",
        meta: { plan },
        refEventId: verifyEvent.id
      });
      continue;
    }
    await applyRollback({ post, plan, store: opts.store, write, refEventId: verifyEvent.id, actor: "system:verifier" });
    sum.rolledBack += 1;
  }
  return sum;
}
async function applyRollback(opts) {
  var _a2, _b, _c;
  const { post, plan } = opts;
  const ok = await opts.store.rollbackToApproved(post, { scheduledAt: plan.scheduledAt, attempt: plan.attempt });
  await opts.write({
    actor: opts.actor,
    action: "rollback",
    outcome: ok ? "info" : "failed",
    workspaceId: post.workspaceId,
    objectId: post.id,
    channel: post.channel,
    request: "Roll back to Approved (not published): cleared published time, external id and link",
    error: ok ? "" : "The row is no longer published, so nothing was rolled back.",
    platformPostId: post.externalId,
    platformUrl: post.externalUrl,
    meta: { attempt: plan.attempt, previousPublishedAt: post.publishedAt, note: (_a2 = opts.note) != null ? _a2 : "" },
    refEventId: (_b = opts.refEventId) != null ? _b : ""
  });
  if (!ok) return false;
  await opts.write({
    actor: opts.actor,
    action: "republish",
    outcome: "info",
    workspaceId: post.workspaceId,
    objectId: post.id,
    channel: post.channel,
    request: plan.action === "republish_now" ? `Republish now (scheduled earlier today, New York): queued for ${plan.scheduledAt}` : `Republish at the next open slot: ${plan.scheduledAt}`,
    meta: { attempt: plan.attempt, scheduledAt: plan.scheduledAt, rule: plan.action },
    refEventId: (_c = opts.refEventId) != null ? _c : ""
  });
  return true;
}
function loggedSchedulerStore(store2, log, ctx) {
  const claimed = /* @__PURE__ */ new Map();
  const write = async (input) => {
    var _a2, _b, _c;
    const p = claimed.get(input.objectId);
    const brand = p && ((_a2 = ctx.brandFor) == null ? void 0 : _a2.call(ctx, p)) || ctx.brand;
    try {
      await log.append(buildDeskEvent(__spreadProps(__spreadValues({ actor: "system:scheduler", brand }, input), { desk: (_c = (_b = input.desk) != null ? _b : ctx.desk) != null ? _c : "social" })));
    } catch (e) {
    }
  };
  const ws = (id) => {
    const p = claimed.get(id);
    return p && ctx.workspaceFor ? ctx.workspaceFor(p) : "";
  };
  return {
    async claimDue(limit) {
      var _a2, _b, _c, _d;
      const due = await store2.claimDue(limit);
      for (const p of due) {
        claimed.set(p.id, p);
        await write({
          action: "publish_attempt",
          outcome: "info",
          workspaceId: (_b = (_a2 = ctx.workspaceFor) == null ? void 0 : _a2.call(ctx, p)) != null ? _b : "",
          objectId: p.id,
          channel: p.channel,
          request: `Publish ${p.channel} ${(_c = p.format) != null ? _c : ""} (attempt ${p.attempts})`.replace(/\s+/g, " "),
          meta: { attempt: p.attempts, media: ((_d = p.imageUrls) != null ? _d : []).length + (p.videoUrl ? 1 : 0) }
        });
      }
      return due;
    },
    resolveCredentials: (post) => store2.resolveCredentials(post),
    async markPublished(id, result3) {
      var _a2, _b, _c, _d;
      await store2.markPublished(id, result3);
      const p = claimed.get(id);
      await write({
        action: "platform_response",
        outcome: "ok",
        workspaceId: ws(id),
        objectId: id,
        channel: (_a2 = p == null ? void 0 : p.channel) != null ? _a2 : "",
        request: "Platform accepted the post (not Verified until the verifier finds it live)",
        responseCode: 200,
        platformPostId: result3.externalId,
        platformUrl: (_b = result3.url) != null ? _b : "",
        meta: __spreadValues(__spreadValues({
          visibility: result3.visibility
        }, ((_c = result3.warnings) == null ? void 0 : _c.length) ? { warnings: result3.warnings } : {}), ((_d = result3.notes) == null ? void 0 : _d.length) ? { notes: result3.notes } : {})
      });
    },
    async markFailed(id, failure2) {
      var _a2, _b;
      await store2.markFailed(id, failure2);
      const p = claimed.get(id);
      await write({
        action: failure2.retryInMinutes === null ? "failure" : "retry",
        outcome: "failed",
        workspaceId: ws(id),
        objectId: id,
        channel: (_a2 = p == null ? void 0 : p.channel) != null ? _a2 : "",
        request: failure2.hold ? "Held for an operator fix by the pre-publish check (nothing was sent)" : failure2.retryInMinutes === null ? "Publish failed" : `Publish failed; retry in ${failure2.retryInMinutes} minutes`,
        error: failure2.message,
        platformPostId: (_b = failure2.externalId) != null ? _b : "",
        meta: __spreadValues({ code: failure2.code, retryInMinutes: failure2.retryInMinutes }, failure2.hold ? { held: true, fields: failure2.hold.flags.map((f) => f.field) } : {})
      });
    },
    release: store2.release ? async (id) => {
      var _a2;
      await store2.release(id);
      const p = claimed.get(id);
      await write({
        action: "note",
        outcome: "info",
        workspaceId: ws(id),
        objectId: id,
        channel: (_a2 = p == null ? void 0 : p.channel) != null ? _a2 : "",
        request: "Run time budget reached; post released back to scheduled for the next run"
      });
    } : void 0
  };
}
var VERIFY_ON_OPEN_MIN_INTERVAL_MS = 5 * 6e4;
var VERIFY_ON_OPEN_WAIT_MS = 2e4;
var TIMED_OUT = /* @__PURE__ */ Symbol("timed-out");
var openRuns = /* @__PURE__ */ new Map();
async function verifyOnDeskOpen(key, run, opts = {}) {
  var _a2, _b;
  const now = (_a2 = opts.now) != null ? _a2 : Date.now();
  const prev = openRuns.get(key);
  if (prev == null ? void 0 : prev.running) return { ran: false, skipped: "running", result: null, timedOut: false };
  if (!opts.backfill && prev && now - prev.at < ((_b = opts.minIntervalMs) != null ? _b : VERIFY_ON_OPEN_MIN_INTERVAL_MS)) {
    return { ran: false, skipped: "recent", result: null, timedOut: false };
  }
  const state = { at: now, running: null };
  openRuns.set(key, state);
  let error;
  const running = Promise.resolve().then(run).catch((err) => {
    error = err instanceof Error ? err.message : String(err);
    return null;
  }).finally(() => {
    state.running = null;
  });
  state.running = running;
  let timer;
  const timeout = new Promise((resolve) => {
    var _a3;
    timer = setTimeout(() => resolve(TIMED_OUT), (_a3 = opts.waitMs) != null ? _a3 : VERIFY_ON_OPEN_WAIT_MS);
  });
  const out = await Promise.race([running, timeout]);
  if (timer) clearTimeout(timer);
  if (out === TIMED_OUT) return { ran: true, result: null, timedOut: true };
  return __spreadValues({ ran: true, result: out != null ? out : null, timedOut: false }, error ? { error } : {});
}
function resetVerifyOnDeskOpen() {
  openRuns.clear();
}

// src/google-revoke.ts
var HSKRG_YOUTUBE_GOOGLE_PROJECT = "aurafluxprod";
var HSKRG_YOUTUBE_CLIENT_DEPLOYS = ["businessrocket", "pavilion", "auraflux", "hskrg"];
function otherYouTubeClientDeploys(self) {
  return HSKRG_YOUTUBE_CLIENT_DEPLOYS.filter((d2) => d2 !== self);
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
  const text2 = tail ? `${parts[0]}: ${tail}` : parts[0];
  return redactSecrets(text2, secrets).slice(0, 500);
}
var norm5 = (s) => String(s || "").trim().toLowerCase();
function sameProject(a, b) {
  const pa = norm5(a.project);
  const pb = norm5(b.project);
  return !pa || !pb || pa === pb;
}
function planGoogleRevoke(input) {
  const target = input.target;
  const others = input.others.filter((o) => o.id !== target.id && sameProject(target, o));
  const account = norm5(target.googleAccount);
  const keep = "Google access was kept; only this connection was removed here.";
  if (account) {
    const shared = others.filter((o) => !norm5(o.googleAccount) || norm5(o.googleAccount) === account);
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
  var _a2;
  const used = Math.max(0, Math.floor(input.used));
  const need = Math.max(0, Math.floor(input.need));
  const { cap, ceiling } = effectiveVoiceCap(input.baseCap, input.grants);
  const usdCeiling = input.usdCap * VOICE_CAP_CEILING_MULTIPLE;
  const usdCap = Math.min(usdCeiling, input.usdCap + voiceUsd(grantedChars(input.grants)));
  const usedUsd = (_a2 = input.usedUsd) != null ? _a2 : voiceUsd(used);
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
  const d2 = input.decision;
  return {
    brand: input.brand,
    workspace: input.workspace,
    month: input.month,
    used: d2.used,
    need: d2.need,
    projected: d2.projected,
    cap: d2.cap,
    at: input.at || (/* @__PURE__ */ new Date()).toISOString(),
    asks: (prior && prior.month === input.month ? prior.asks : 0) + 1
  };
}
function approvalGrant(input) {
  var _a2;
  const { cap, ceiling } = effectiveVoiceCap(input.baseCap, input.grants);
  const shortBy = input.request ? Math.max(0, input.request.projected - cap) : 0;
  const wanted = Math.max(Math.floor((_a2 = input.chars) != null ? _a2 : VOICE_CAP_DEFAULT_GRANT), shortBy);
  const room = ceiling - cap;
  const chars = Math.min(wanted, room);
  if (chars <= 0) return null;
  return __spreadValues({ chars, by: input.by, at: input.at || (/* @__PURE__ */ new Date()).toISOString() }, input.note ? { note: input.note } : {});
}
var VOICE_AWAITING_APPROVAL = /awaiting rob'?s approval|voice cap reached/i;
var VOICE_SAFETY_CEILING = /voice safety ceiling/i;
function voiceAwaitingMessage(d2, brand, month) {
  return `Voice cap reached for ${brand} ${month} (${d2.used.toLocaleString("en-US")} used, this render needs ${d2.need.toLocaleString("en-US")}, ${d2.projected.toLocaleString("en-US")} of ${d2.cap.toLocaleString("en-US")}): awaiting Rob's approval. The render waits; no voice was spent.`;
}
function voiceCeilingMessage(d2, brand, month) {
  return `Voice safety ceiling reached for ${brand} ${month} (${d2.projected.toLocaleString("en-US")} would pass the hard ceiling of ${d2.ceiling.toLocaleString("en-US")}, 2x the cap). Hard stop: nothing was synthesized.`;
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
function parkAwaitingApprovalStore(store2, opts = {}) {
  const parked = /* @__PURE__ */ new Set();
  const clock = opts.now || (() => /* @__PURE__ */ new Date());
  return __spreadProps(__spreadValues({}, store2), {
    parked,
    enqueue: (job) => store2.enqueue(job),
    claim: (input) => store2.claim(input),
    list: (input) => store2.list(input),
    cancel: (id) => store2.cancel(id),
    async finish(id, token, patch) {
      var _a2, _b;
      const error = String(patch.lastError || "");
      const waits = (patch.status === "failed" || patch.status === "queued") && VOICE_AWAITING_APPROVAL.test(error) && !VOICE_SAFETY_CEILING.test(error);
      if (!waits) return store2.finish(id, token, patch);
      const at = patch.finishedAt ? new Date(patch.finishedAt) : clock();
      const runAfter = new Date(at.getTime() + ((_a2 = opts.recheckMs) != null ? _a2 : VOICE_PARK_RECHECK_MS)).toISOString();
      parked.add(id);
      (_b = opts.log) == null ? void 0 : _b.call(opts, `render ${id}: awaiting Rob's approval (voice cap); asks again after ${runAfter}`);
      return store2.finish(id, token, __spreadProps(__spreadValues({}, patch), { status: "queued", runAfter, finishedAt: null, refundAttempt: true, result: { awaitingApproval: { at: at.toISOString(), error: error.slice(0, 300) } } }));
    }
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AF_TIKTOK_SKIP_IDS,
  AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID,
  AURAFLUX_FACEBOOK_PAGE_ID,
  AURAFLUX_LINKEDIN_ORG_URN,
  AVERAGE_HASH_MAX_DISTANCE,
  BOARD_ALERT_SOURCE_LABEL,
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
  CHANNEL_SPEC_SHORT_PACE,
  CHANNEL_SPEC_VOICE_ID,
  CONFORM_PRESET_IDS,
  CONTENT_PREFLIGHT_CHECKS,
  CREATIVE_OUTPUT_SAR,
  CREATIVE_PRESETS,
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
  ELEVENLABS_MONTHLY_CREDITS,
  FCW_FACEBOOK_PAGE_ID,
  FEED_IMAGE_REQUIRED_CHANNELS,
  FEED_REUSE_CHANNELS,
  FEED_SAFE_ZONE,
  FIT_PNG_KEY,
  FLEET_BRAND_FIT,
  GBP_API_ACCESS_MESSAGE,
  GBP_LOCAL_POST_VIDEO,
  GBP_PROFILE_VIDEO_MAX_ATTEMPTS,
  GBP_SQUARE_SAFE_ZONE,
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
  IMAGE_FRAMED_LADDER,
  IMAGE_GALLERY_LADDER,
  IMAGE_MIX_SOURCES,
  IMAGE_OVERLAY_MESSAGE,
  IMAGE_OVERLAY_WARNING,
  IMAGE_PICKER_HOSTS,
  IMAGE_PROVENANCE_META,
  IMAGE_SAME_CHANNEL_DAYS,
  IMAGE_SIZE_LADDER,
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
  META_AUTH_ERROR_CODES,
  META_AUTH_SUBCODES,
  META_GRAPH_VERSION,
  META_INSTAGRAM_DM_SCOPES,
  META_INSTAGRAM_WEBHOOK_FIELDS,
  META_MESSENGER_SCOPES,
  META_MESSENGER_WEBHOOK_FIELDS,
  META_PAGE_ID_ALIASES,
  META_PUBLISH_SCOPES,
  MONTH_FILL_SPEC_FIELDS,
  NATURAL_WORDS_PER_SECOND,
  NON_REFRESHABLE_EXPIRING_MS,
  OAUTH_STATE_TTL_MS,
  OVERLAY_PNG_KEY,
  OVERLAY_TEXT_MAX,
  PACE_PREFLIGHT_CHECKS,
  PAVILION_APPROVED_SHMS_CAPTURE_RE,
  PAVILION_DEMO_CAPTURE_RE,
  PAVILION_FACEBOOK_CLASSIC_PAGE_ID,
  PAVILION_FACEBOOK_PAGE_ID,
  PAVILION_INTERNAL_CAPTURE_RE,
  PAVILION_LINKEDIN_ORG_URN,
  PAVILION_MARKETING_BANNED_RE,
  PAVILION_MARKETING_BANNED_TERMS,
  PERSONAL_LINKEDIN_WORKSPACES,
  PREFLIGHT_BLOCKER_LABEL,
  PREFLIGHT_GROUPS,
  PREFLIGHT_MAX_RETRIES,
  PREFLIGHT_OVERRIDE_REASON_MIN,
  PREFLIGHT_SPEC_FIELDS,
  PRE_TTS_GATE_PREFIX,
  PUBLISH_LOG_MAX,
  PUBLISH_PLATFORM_ID_CHECK,
  PUBLISH_REASON_MIN,
  RECONNECT_REMINDER_OFFSETS,
  RECYCLE_MAX_SHARE,
  RECYCLE_MIN_DAYS,
  RECYCLE_WINDOW_DAYS,
  REFRESH_MARGIN_MS,
  RENDER_BACKOFF_MS,
  RENDER_JOB_TABLE,
  RENDER_LEASE_MS,
  RENDER_MAX_ATTEMPTS,
  REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND,
  ROB_REFERRALS_FACEBOOK_PAGE_ID,
  ROB_REFERRALS_YOUTUBE_CHANNEL_ID,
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
  SOCIAL_CHANNELS,
  SOCIAL_CHANNEL_RULES,
  SOCIAL_CONTRACT_VERSION,
  SOCIAL_FORMATS,
  SOCIAL_LOG_BODY_MAX,
  SOCIAL_MAX_ATTEMPTS,
  SOCIAL_PREFLIGHT_CHECKS,
  SOCIAL_RUN_BUDGET_MS,
  SOCIAL_UNVERIFIED_CODE,
  SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF,
  SOCIAL_VIDEO_RENDER_VERSION,
  STILL_CROPPED_MESSAGE,
  STILL_UNVERIFIED_MESSAGE,
  SocialPublishError,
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
  VIDEO_SHAKE_MAX_PX,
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
  YOUTUBE_INTERNAL_PAGE_NAMES,
  YOUTUBE_LONG_CAP,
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
  aiImageRecorded,
  alertPausedOverduePosts,
  allowlistAlertBrand,
  altTextFrom,
  announceNeedsReview,
  announcePreflight,
  announcePreflightOverride,
  appClientKeyName,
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
  assertBufferAccountsFitFree,
  assertPreflightCheck,
  assessPublishedPost,
  assetOriginCounts,
  assetOriginLine,
  assetOriginOf,
  attachLaneReuseCovers,
  authFailureAccountPlatforms,
  authFailureMarksAccount,
  averageHash,
  averageHashDistance,
  avoidIdeasDirection,
  backfillAppKeySql,
  bannedWordsCheck,
  bearer,
  blobExpiryIso,
  boardAlertSinkInput,
  brandFitCheck,
  brandFitHoldReason,
  brandNameForGeoPolicy,
  brandPublishNowCheck,
  broadcastGoogleBusinessPost,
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
  cadenceLaneMakerProblems,
  cadenceWeeklyCap,
  canManageBufferConnection,
  captionOverlap,
  captionRequiredCheck,
  captionTitleLine,
  catalogEntryApplies,
  catalogRequirements,
  channelAllowedCheck,
  channelAspectCheck,
  channelCanvas,
  channelImageSourceMix,
  channelPolicyCheck,
  channelSpecHasField,
  channelSpecPrompt,
  checkAgainstChannelSpec,
  checkMetaPageToken,
  checkRowPageAlias,
  checkSocialAllowlist,
  checklistReadinessProblems,
  claimBufferSend,
  classifyBufferRemote,
  cleanIdeaText,
  clearReconnectReminders,
  codeFixKeepsBodyCheck,
  codeForStatus,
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
  countScriptWords,
  crawlSiteImages,
  createPreflightRegistry,
  createTimedCache,
  creativeCheckMessage,
  creativePresetFor,
  currentSocialRenderVersion,
  currentUiCheck,
  daysLeft,
  dedupeGbpIdenticalText,
  dedupeHashtags,
  defaultAppKeyForChannel,
  defaultAppScopeForWorkspace,
  defaultOutboundAuto,
  defaultSocialAllowlist,
  describeMeasured,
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
  duplicateHashtags,
  effectiveVoiceCap,
  emojiPolicyCheck,
  emptyMixCounts,
  ensureBufferConnectionsTable,
  errorText,
  estimateSpokenSeconds,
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
  fetchGoogleUserEmail,
  fetchMediaBytes,
  ffmpegConformArgs,
  ffmpegConformFilter,
  fileBoardAlert,
  fillMergeTagFallbacks,
  filterDeskEvents,
  findBannedPavilionMarketingTerms,
  findBannedWords,
  findComingSoonClaims,
  findEmoji,
  findFirstPersonPlural,
  findNotificationForMute,
  findOffBrandTerms,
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
  formatSocialConnectionsSection,
  framedStillCheck,
  freshIdeaPool,
  galleryConfirmedCheck,
  galleryPickConfirmed,
  gbp4x3Enabled,
  gbpHashtagMessage,
  gbpHashtagReason,
  gbpHashtagsLeft,
  gbpProfileVideosDue,
  gbpSendText,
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
  hasYouTubeAnalyticsScope,
  hashtagDuplicates,
  hashtagDuplicatesCheck,
  hashtagsIn,
  healthFromExpiresAt,
  htmlPictures,
  ideaCapacityLines,
  ideaCapacityPreflightEvent,
  ideaKey,
  ideaPoolCapacity,
  imageCapacityLines,
  imageCapacityPreflightEvent,
  imageCaptionCheck,
  imageExactSizeCheck,
  imageFramedStillCheck,
  imageGalleryConfirmedCheck,
  imageMatchesCaptionCheck,
  imageMixCandidates,
  imageMixRuleFor,
  imageMixSourceOf,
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
  instagramAdapter,
  instagramFramingCheck,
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
  isScreenshotStill,
  isShortVideo,
  isSocialLogFailure,
  isTestAlertWorkspace,
  isTextImagePost,
  isUnapprovedVideoUrl,
  isVideoPost,
  laneDayKey,
  laneFormat,
  laneReuseDraft,
  laneSlotsInWindow,
  laneWeekKey,
  lastErrorLine,
  lastOkLine,
  lateBy,
  linkUtmCheck,
  linkedinAdapter,
  linkedinBrandPageOptions,
  linkedinCommentaryWithLink,
  linkedinErrorClassifier,
  linkedinImageCheckOwner,
  linkedinMember,
  linkedinMissingPostingScopes,
  linkedinOAuthUrl,
  linkedinPostShape,
  linkedinScopeDrift,
  linkedinScopeLogText,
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
  loggedSchedulerStore,
  logoBox,
  lookupBufferPost,
  lookupFacebookPost,
  lookupInstagramMedia,
  lookupYouTubeVideo,
  mapUnsplashResults,
  markBufferLastOk,
  markdownPictures,
  marketingBanCheck,
  matchDiscoveredChannels,
  measuredVsLimit,
  mediaProblems,
  memoryRefreshLease,
  memoryRenderQueueStore,
  memorySocialAlertStore,
  memoryWritingJobsDb,
  mergeRefreshedCreds,
  metaErrorCodeOf,
  metaOAuthUrl,
  metaPagesFromToken,
  minDurationCheck,
  mixCountsLine,
  mixSourceOfPool,
  monthIdeasToAvoid,
  monthPlanRows,
  monthRepeatOnPlatform,
  monthWordAllowance,
  monthWordBudget,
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
  normalizeSocialError,
  observePublishedPost,
  onePerDayCheck,
  openDeskDiscrepancies,
  otherYouTubeClientDeploys,
  outboundAutoMayEnable,
  overridePreflight,
  paceOverLimitText,
  parkAwaitingApprovalStore,
  parseBufferConnectionPublic,
  parseConnectionDirectoryRows,
  parseGoogleOAuthError,
  parseReconnectReminderKey,
  parseSocialConnections,
  parseYoutubeDescription,
  pauseYoutubeStaff,
  pausedOverdueLines,
  peekBufferEnvKey,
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
  planRecycle,
  planSeoApply,
  planShortLaneReuse,
  platformPostProof,
  platformPostUrl,
  pollBufferPost,
  pollBufferPostWithLink,
  poolAspectFit,
  poolImageFromGallery,
  poolImageFromSite,
  poolImageMeta,
  poolImagesFromUnsplash,
  poolRelevance,
  poolWords,
  postEngagement,
  postImageMixSource,
  postOverlayText,
  postScriptWords,
  prePublishCheck,
  preTtsScriptGate,
  preflightCardSink,
  preflightCatalog,
  preflightChecklistSummary,
  preflightFixGaps,
  preflightGate,
  preflightGroupOf,
  preflightHash,
  preflightHoldReason,
  preflightJobWaiting,
  preflightNow,
  preflightRetryHistory,
  preflightSocialPost,
  preflightSummary,
  preservedBufferCutover,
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
  publishCreativeProblems,
  publishFailureInfo,
  publishNoDuplicateCheck,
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
  readPreflightJob,
  readPreflightRecord,
  readPublishLog,
  readSocialPrePublishHold,
  readStillFit,
  readWritingJob,
  readYoutubeStaffState,
  readableWritingText,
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
  removeSocialPost,
  renderBackoffMs,
  renderGroupKey,
  renderJobAwaitingApproval,
  renderJobClaimable,
  renderMonthFill,
  renderMonthFillPreflightPlan,
  renderMonthWordBudget,
  renderPreflightMarkdown,
  renderQueueLine,
  renderQueueProgress,
  renderQueueTableReady,
  renderVersionCheck,
  renderedByDesk,
  replaceWritingDashes,
  replaceYoutubeDescriptionHook,
  reportSocialStaffAlert,
  republishDuplicateGuard,
  republishEligibility,
  republishNoDuplicateRefusal,
  requestJson,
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
  revokeGoogleGrantScoped,
  revokeGoogleToken,
  runBufferReconcile,
  runDueSocialPosts,
  runGbpProfileVideos,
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
  safeConnectionIdentity,
  safePreflightText,
  safeReturnPath,
  safeSocialAlertText,
  saveBufferConnectionVault,
  sceneReadableCheck,
  selectBufferSends,
  setBoardAlertSink,
  setBufferCutoverFlags,
  setHtmlPictureAlt,
  setMarkdownPictureAlt,
  setPreflightCardSink,
  shakeCheck,
  shapeCopyToSpec,
  sharedVideoCheck,
  shortPaceVerdict,
  shortScriptFits,
  shortScriptGate,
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
  socialChannelOf,
  socialCodeFixBodyProblem,
  socialConnectionFailing,
  socialConnectionNotifications,
  socialConnectionsBannerText,
  socialConnectionsDigest,
  socialContentHash,
  socialDeclaredMediaKind,
  socialDirectiveSupport,
  socialErrorSuperseded,
  socialFixFieldFor,
  socialHoldReason,
  socialIdeaKey,
  socialIdeaText,
  socialLogLine,
  socialNetworkLabel,
  socialPostIsShort,
  socialPrePublishHold,
  socialPreflightCheckSet,
  socialPreflightFingerprint,
  socialPreflightGate,
  socialPreflightKind,
  socialPreflightRecordOf,
  socialPreflightRegistry,
  socialRenderVersionOf,
  socialRetryDelayMinutes,
  socialRowPublishVerdict,
  socialVideoQuietHours,
  socialVideoRenderOutdated,
  specAllowsAiImages,
  specGaps,
  specProblemsAsAvoid,
  sqlSocialAlertStore,
  stableAlertFingerprint,
  staffMediaSpecs,
  staffNetworks,
  stampToSeconds,
  stampedVideoTiming,
  stepPreflightJob,
  stillFramingProblem,
  storeBufferMapFromEnv,
  storedLiveLink,
  strictSizeProblem,
  stripEmoji,
  stripGbpHashtags,
  stripHashtags,
  summarizeMonthFill,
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
  videoShakeFor,
  videoShakeMessage,
  visibleBufferChannels,
  voiceAwaitingMessage,
  voiceCapDecision,
  voiceCapLine,
  voiceCeilingMessage,
  voiceDontTerms,
  voiceForecast,
  voicePaceCheck,
  voiceUsd,
  voiceoverScriptOf,
  waitingWritingJobs,
  whyFailedText,
  withCaptionTitleLine,
  withImageProvenance,
  withPhotoCredit,
  withPlatformPostUrl,
  withPngText,
  withPreflightRecord,
  withPublishLog,
  withSocialUtm,
  withoutBufferOwnedConnections,
  withoutBufferOwnedRows,
  wordUsed,
  workRenderQueue,
  workspaceSocialChannels,
  writingBanFromPatterns,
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
  youtubePauseNotice,
  youtubeSeoFromAiMeta,
  youtubeStaffProblems,
  youtubeTags,
  youtubeThumbnailForUpload,
  youtubeTitle,
  youtubeTitleBlocked,
  youtubeTitleCheck,
  youtubeTitleCount,
  youtubeTitleFromCaption,
  youtubeVoiceoverFromMeta
});
