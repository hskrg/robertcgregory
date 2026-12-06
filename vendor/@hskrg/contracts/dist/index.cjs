"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  ADS_CONTRACT_VERSION: () => ADS_CONTRACT_VERSION,
  ADS_OFF_LABEL: () => ADS_OFF_LABEL,
  ADS_PASSKEY_BLOCKED_LABEL: () => ADS_PASSKEY_BLOCKED_LABEL,
  ADS_STALE_DAYS: () => ADS_STALE_DAYS,
  AFFILIATE_BRAND_ORIGIN: () => AFFILIATE_BRAND_ORIGIN,
  AFFILIATE_COMP_PLANS: () => AFFILIATE_COMP_PLANS,
  AFFILIATE_DEFAULT_STAGE: () => AFFILIATE_DEFAULT_STAGE,
  AFFILIATE_EVENT_KINDS: () => AFFILIATE_EVENT_KINDS,
  AFFILIATE_EVENT_STATUSES: () => AFFILIATE_EVENT_STATUSES,
  AFFILIATE_PAYOUT_PREFERENCES: () => AFFILIATE_PAYOUT_PREFERENCES,
  AFFILIATE_PAYOUT_STATUSES: () => AFFILIATE_PAYOUT_STATUSES,
  AF_AGENCY_SUBS_MAX: () => AF_AGENCY_SUBS_MAX,
  AF_AGENCY_SUBS_MIN: () => AF_AGENCY_SUBS_MIN,
  AF_CREATOR_SUBS_MAX: () => AF_CREATOR_SUBS_MAX,
  AF_CREATOR_SUBS_MIN: () => AF_CREATOR_SUBS_MIN,
  AF_DESIGN_PARTNER_STARTER_ID: () => AF_DESIGN_PARTNER_STARTER_ID,
  AF_KICK_SOFT_CATEGORY_SUBS_MIN: () => AF_KICK_SOFT_CATEGORY_SUBS_MIN,
  AF_LONG_FORM_MIN_SECONDS: () => AF_LONG_FORM_MIN_SECONDS,
  AF_LONG_FORM_PLAYLIST_PATTERN: () => AF_LONG_FORM_PLAYLIST_PATTERN,
  AF_LONG_FORM_WINDOW_DAYS: () => AF_LONG_FORM_WINDOW_DAYS,
  AF_RISING_SUBS_MAX: () => AF_RISING_SUBS_MAX,
  AF_RISING_SUBS_MIN: () => AF_RISING_SUBS_MIN,
  AF_TRIAL_DAYS: () => AF_TRIAL_DAYS,
  AF_TWITCH_AVG_STREAM_MIN_SECONDS: () => AF_TWITCH_AVG_STREAM_MIN_SECONDS,
  AF_YOUTUBE_LONG_UPLOADS_MIN: () => AF_YOUTUBE_LONG_UPLOADS_MIN,
  BANNED_MARKETING_PHRASES: () => BANNED_MARKETING_PHRASES,
  BLOG_ANSWER_MAX_WORDS: () => BLOG_ANSWER_MAX_WORDS,
  BLOG_CLUSTER_MAX_POSTS: () => BLOG_CLUSTER_MAX_POSTS,
  BLOG_CLUSTER_MIN_POSTS: () => BLOG_CLUSTER_MIN_POSTS,
  BLOG_CONCLUSION_HEADING: () => BLOG_CONCLUSION_HEADING,
  BLOG_DRAFT_CONTRACT_VERSION: () => BLOG_DRAFT_CONTRACT_VERSION,
  BLOG_EXTERNAL_LINKS_MAX: () => BLOG_EXTERNAL_LINKS_MAX,
  BLOG_EXTERNAL_LINKS_MIN: () => BLOG_EXTERNAL_LINKS_MIN,
  BLOG_FAQ_MAX: () => BLOG_FAQ_MAX,
  BLOG_FAQ_MIN: () => BLOG_FAQ_MIN,
  BLOG_INTERNAL_LINKS_EXTRA_LONG_WORDS: () => BLOG_INTERNAL_LINKS_EXTRA_LONG_WORDS,
  BLOG_INTERNAL_LINKS_LONG_MAX: () => BLOG_INTERNAL_LINKS_LONG_MAX,
  BLOG_INTERNAL_LINKS_LONG_WORDS: () => BLOG_INTERNAL_LINKS_LONG_WORDS,
  BLOG_INTERNAL_LINKS_MAX: () => BLOG_INTERNAL_LINKS_MAX,
  BLOG_INTERNAL_LINKS_MIN: () => BLOG_INTERNAL_LINKS_MIN,
  BLOG_INTERNAL_LINKS_SHORT_MAX: () => BLOG_INTERNAL_LINKS_SHORT_MAX,
  BLOG_PILLARS: () => BLOG_PILLARS,
  BLOG_QUERY_REPEAT_MAX: () => BLOG_QUERY_REPEAT_MAX,
  BLOG_QUERY_REPEAT_MIN: () => BLOG_QUERY_REPEAT_MIN,
  BLOG_SECTIONS_MAX: () => BLOG_SECTIONS_MAX,
  BLOG_SECTIONS_MIN: () => BLOG_SECTIONS_MIN,
  BLOG_SEO_DESCRIPTION_MAX: () => BLOG_SEO_DESCRIPTION_MAX,
  BLOG_SEO_DESCRIPTION_MIN: () => BLOG_SEO_DESCRIPTION_MIN,
  BLOG_TARGET_QUERY_MAX: () => BLOG_TARGET_QUERY_MAX,
  BLOG_TARGET_QUERY_MAX_WORDS: () => BLOG_TARGET_QUERY_MAX_WORDS,
  BLOG_TITLE_BENEFIT_PATTERN: () => BLOG_TITLE_BENEFIT_PATTERN,
  BLOG_TITLE_BENEFIT_VERBS: () => BLOG_TITLE_BENEFIT_VERBS,
  BLOG_TITLE_MAX: () => BLOG_TITLE_MAX,
  BLOG_WORDS_MAX: () => BLOG_WORDS_MAX,
  BLOG_WORDS_MIN: () => BLOG_WORDS_MIN,
  BRAND_STAFF_ALLOWLIST_SOURCE: () => BRAND_STAFF_ALLOWLIST_SOURCE,
  BR_DEMO_LINE: () => BR_DEMO_LINE,
  BR_DEMO_URL: () => BR_DEMO_URL,
  BR_OSM_BBOX_NOVA: () => BR_OSM_BBOX_NOVA,
  BR_PLACES_METROS: () => BR_PLACES_METROS,
  BR_TRADE_QUERIES: () => BR_TRADE_QUERIES,
  BUFFER_CUTOVER_DEFAULTS: () => BUFFER_CUTOVER_DEFAULTS,
  BUFFER_LABEL: () => BUFFER_LABEL,
  BUFFER_READY_LABEL: () => BUFFER_READY_LABEL,
  BUYER_EDITOR_CONTRACT: () => BUYER_EDITOR_CONTRACT,
  BUYER_FONT_SANS_ALLOWLIST: () => BUYER_FONT_SANS_ALLOWLIST,
  BUYER_THEME_COLOR_ALLOWLIST: () => BUYER_THEME_COLOR_ALLOWLIST,
  CADENCE_MONTH_WEEKS: () => CADENCE_MONTH_WEEKS,
  CHANNEL_CADENCE_1126: () => CHANNEL_CADENCE_1126,
  CHANNEL_CADENCE_CLIENT: () => CHANNEL_CADENCE_CLIENT,
  CHANNEL_CADENCE_V2: () => CHANNEL_CADENCE_V2,
  CHANNEL_OFF_LABEL: () => CHANNEL_OFF_LABEL,
  CLIENT_GBP_DAYS: () => CLIENT_GBP_DAYS,
  CLIENT_IMAGE_DAYS: () => CLIENT_IMAGE_DAYS,
  CORE_BLOCKS: () => CORE_BLOCKS,
  CUSTOMER_CRM_CONTRACT_VERSION: () => CUSTOMER_CRM_CONTRACT_VERSION,
  CUSTOMER_EXCLUDED_MODULES: () => CUSTOMER_EXCLUDED_MODULES,
  CUSTOMER_LIFECYCLE_LABELS: () => CUSTOMER_LIFECYCLE_LABELS,
  CUSTOMER_LIFECYCLE_STAGES: () => CUSTOMER_LIFECYCLE_STAGES,
  CUSTOMER_MARKETING_ENTITLEMENTS: () => CUSTOMER_MARKETING_ENTITLEMENTS,
  ContractValidationError: () => ContractValidationError,
  DAY_COUNT_FIELDS: () => DAY_COUNT_FIELDS,
  DEEP_CRAWL_PATH_HINT: () => DEEP_CRAWL_PATH_HINT,
  DEFAULT_CADENCE_SLOT_HOUR: () => DEFAULT_CADENCE_SLOT_HOUR,
  DEFAULT_CADENCE_SLOT_MINUTE: () => DEFAULT_CADENCE_SLOT_MINUTE,
  DEFAULT_CADENCE_WINDOW_WEEKS: () => DEFAULT_CADENCE_WINDOW_WEEKS,
  DEFAULT_FEED_PER_WEEK: () => DEFAULT_FEED_PER_WEEK,
  DEFAULT_FEED_WEEKDAYS: () => DEFAULT_FEED_WEEKDAYS,
  DEFAULT_GBP_PER_WEEK: () => DEFAULT_GBP_PER_WEEK,
  DEFAULT_GBP_WEEKDAYS: () => DEFAULT_GBP_WEEKDAYS,
  DEFAULT_LONG_FORM_HOUR: () => DEFAULT_LONG_FORM_HOUR,
  DEFAULT_LONG_FORM_MINUTE: () => DEFAULT_LONG_FORM_MINUTE,
  DEFAULT_LONG_FORM_PER_WEEK: () => DEFAULT_LONG_FORM_PER_WEEK,
  DEFAULT_LONG_FORM_WEEKDAYS: () => DEFAULT_LONG_FORM_WEEKDAYS,
  DEFAULT_SEND_WINDOW: () => DEFAULT_SEND_WINDOW,
  DEFAULT_SHORT_PACKS_PER_WEEK: () => DEFAULT_SHORT_PACKS_PER_WEEK,
  DEFAULT_SHORT_PACK_WEEKDAYS: () => DEFAULT_SHORT_PACK_WEEKDAYS,
  DEFAULT_SITE_AUDIT_THRESHOLDS: () => DEFAULT_SITE_AUDIT_THRESHOLDS,
  ENTERPRISE_ROLES: () => ENTERPRISE_ROLES,
  ENTERPRISE_ROLE_LEVEL: () => ENTERPRISE_ROLE_LEVEL,
  ENTERPRISE_SUPERADMIN_EMAILS: () => ENTERPRISE_SUPERADMIN_EMAILS,
  FLEET_SLICE_SERIES_DEFAULT_DAYS: () => FLEET_SLICE_SERIES_DEFAULT_DAYS,
  FLEET_SLICE_SERIES_MAX_DAYS: () => FLEET_SLICE_SERIES_MAX_DAYS,
  FLEET_SLICE_SERIES_MAX_ROWS: () => FLEET_SLICE_SERIES_MAX_ROWS,
  FLIPPA_MARKETPLACE_PRESETS: () => FLIPPA_MARKETPLACE_PRESETS,
  FLIPPA_SCHOOL_CLAIM_TIERS: () => FLIPPA_SCHOOL_CLAIM_TIERS,
  FORGOT_PASSWORD_CONFIRMATION: () => FORGOT_PASSWORD_CONFIRMATION,
  GA4_STALE_DAYS: () => GA4_STALE_DAYS,
  GBP_BY_HAND_LABEL: () => GBP_BY_HAND_LABEL,
  GBP_IMAGE_DAYS: () => GBP_IMAGE_DAYS,
  GBP_NOT_APPLICABLE_LABEL: () => GBP_NOT_APPLICABLE_LABEL,
  GBP_POSTS_PER_WEEK: () => GBP_POSTS_PER_WEEK,
  GBP_SHORT_DAYS: () => GBP_SHORT_DAYS,
  GBP_STALE_DAYS: () => GBP_STALE_DAYS,
  GSC_STALE_DAYS: () => GSC_STALE_DAYS,
  HOUSE_STYLE_SYSTEM_LINES: () => HOUSE_STYLE_SYSTEM_LINES,
  HSKRG_CONTRACTS_VERSION: () => HSKRG_CONTRACTS_VERSION,
  HSKRG_PACKAGE_STAMP: () => HSKRG_PACKAGE_STAMP,
  IMAGE_DAYS: () => IMAGE_DAYS,
  LINK_IN_BIO_HOST: () => LINK_IN_BIO_HOST,
  LISTING_BASELINE_PRESETS: () => LISTING_BASELINE_PRESETS,
  LONG_VIDEOS_PER_MONTH: () => LONG_VIDEOS_PER_MONTH,
  LONG_VIDEO_DAYS: () => LONG_VIDEO_DAYS,
  MANAGED_APP_RETAINER_FEATURES: () => MANAGED_APP_RETAINER_FEATURES,
  MANAGED_APP_RETAINER_LABELS: () => MANAGED_APP_RETAINER_LABELS,
  MANAGED_HOSTING_SETTING_KEY: () => MANAGED_HOSTING_SETTING_KEY,
  MARKETING_BRAND_ORG_IDS: () => MARKETING_BRAND_ORG_IDS,
  MARKETING_CHANNELS: () => MARKETING_CHANNELS,
  MARKETING_HOUSE_STYLE_VERSION: () => MARKETING_HOUSE_STYLE_VERSION,
  MARKETING_ORG_IDS: () => MARKETING_ORG_IDS,
  MARKETING_ORG_LABELS: () => MARKETING_ORG_LABELS,
  META_ADS_TOKEN_CONTRACT_VERSION: () => META_ADS_TOKEN_CONTRACT_VERSION,
  METRICS: () => METRICS,
  METRIC_IDS: () => METRIC_IDS,
  MIDATLANTIC_PROSPECT_CITY_HINT: () => MIDATLANTIC_PROSPECT_CITY_HINT,
  MIDATLANTIC_PROSPECT_COUNTIES: () => MIDATLANTIC_PROSPECT_COUNTIES,
  MIDATLANTIC_PROSPECT_STATES: () => MIDATLANTIC_PROSPECT_STATES,
  MODULE_CATALOG: () => MODULE_CATALOG,
  MODULE_CATALOG_VERSION: () => MODULE_CATALOG_VERSION,
  MODULE_GROUPS: () => MODULE_GROUPS,
  MODULE_GROUP_LABEL: () => MODULE_GROUP_LABEL,
  MODULE_NAMING_VERSION: () => MODULE_NAMING_VERSION,
  MODULE_PRESETS: () => MODULE_PRESETS,
  MODULE_PRESET_AF_STARTER: () => MODULE_PRESET_AF_STARTER,
  MODULE_PRESET_BR_STARTER: () => MODULE_PRESET_BR_STARTER,
  MODULE_PRESET_CEDAR_GROVE: () => MODULE_PRESET_CEDAR_GROVE,
  MODULE_PRESET_DEDICATED_SCHOOL: () => MODULE_PRESET_DEDICATED_SCHOOL,
  MODULE_PRESET_FIELDLANE: () => MODULE_PRESET_FIELDLANE,
  MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER: () => MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER,
  MODULE_PRESET_FLIPPA_FUNDRAISING: () => MODULE_PRESET_FLIPPA_FUNDRAISING,
  MODULE_PRESET_FLIPPA_LEAD_SITE: () => MODULE_PRESET_FLIPPA_LEAD_SITE,
  MODULE_PRESET_FLIPPA_MEMBERSHIP: () => MODULE_PRESET_FLIPPA_MEMBERSHIP,
  MODULE_PRESET_FLIPPA_PROGRAMS: () => MODULE_PRESET_FLIPPA_PROGRAMS,
  MODULE_PRESET_FLIPPA_RETAIL: () => MODULE_PRESET_FLIPPA_RETAIL,
  MODULE_PRESET_FLIPPA_SCHOOL_FULL: () => MODULE_PRESET_FLIPPA_SCHOOL_FULL,
  MODULE_PRESET_FLIPPA_TRADES_OS: () => MODULE_PRESET_FLIPPA_TRADES_OS,
  MODULE_PRESET_PAVILION_CUSTOMER: () => MODULE_PRESET_PAVILION_CUSTOMER,
  MODULE_PRESET_PAVILION_DEMO: () => MODULE_PRESET_PAVILION_DEMO,
  MODULE_PRESET_PAVILION_TRIAL: () => MODULE_PRESET_PAVILION_TRIAL,
  MODULE_PRODUCTS: () => MODULE_PRODUCTS,
  MODULE_SURFACES: () => MODULE_SURFACES,
  MODULE_VERTICALS: () => MODULE_VERTICALS,
  NATIVE_AUTO_LABEL: () => NATIVE_AUTO_LABEL,
  NAV_ZONES: () => NAV_ZONES,
  NOT_MANAGED_LABEL: () => NOT_MANAGED_LABEL,
  NOT_MEASURED_KPIS: () => NOT_MEASURED_KPIS,
  NOT_MEASURED_NOTE: () => NOT_MEASURED_NOTE,
  NOVA_PROSPECT_CITY_HINT: () => NOVA_PROSPECT_CITY_HINT,
  NOVA_PROSPECT_COUNTIES: () => NOVA_PROSPECT_COUNTIES,
  ORDER_ACTIONS: () => ORDER_ACTIONS,
  ORDER_BILLING_EVENTS: () => ORDER_BILLING_EVENTS,
  ORDER_BILLING_STATES: () => ORDER_BILLING_STATES,
  ORDER_PRODUCTS: () => ORDER_PRODUCTS,
  ORDER_REMOVAL_DAYS: () => ORDER_REMOVAL_DAYS,
  ORDER_STAGES: () => ORDER_STAGES,
  OUTBOUND_BOUNCE_AUTO_PAUSE_RATE: () => OUTBOUND_BOUNCE_AUTO_PAUSE_RATE,
  OUTBOUND_BOUNCE_FLAG_RATE: () => OUTBOUND_BOUNCE_FLAG_RATE,
  OUTBOUND_BRAND_DAILY_CAP: () => OUTBOUND_BRAND_DAILY_CAP,
  OUTBOUND_BRAND_DOMAINS: () => OUTBOUND_BRAND_DOMAINS,
  OUTBOUND_BRAND_IDS: () => OUTBOUND_BRAND_IDS,
  OUTBOUND_BRAND_LABELS: () => OUTBOUND_BRAND_LABELS,
  OUTBOUND_BRAND_SEQUENCES: () => OUTBOUND_BRAND_SEQUENCES,
  OUTBOUND_CALL_HOURS: () => OUTBOUND_CALL_HOURS,
  OUTBOUND_CALL_OUTCOMES: () => OUTBOUND_CALL_OUTCOMES,
  OUTBOUND_CALL_OUTCOME_LABELS: () => OUTBOUND_CALL_OUTCOME_LABELS,
  OUTBOUND_COLD_STARTERS: () => OUTBOUND_COLD_STARTERS,
  OUTBOUND_CONTRACT_VERSION: () => OUTBOUND_CONTRACT_VERSION,
  OUTBOUND_DRAFT_PENDING_STATUS: () => OUTBOUND_DRAFT_PENDING_STATUS,
  OUTBOUND_FOCUS_EMAIL_TARGET: () => OUTBOUND_FOCUS_EMAIL_TARGET,
  OUTBOUND_FOCUS_VELOCITY_BY_BRAND: () => OUTBOUND_FOCUS_VELOCITY_BY_BRAND,
  OUTBOUND_FOCUS_VELOCITY_DEFAULTS: () => OUTBOUND_FOCUS_VELOCITY_DEFAULTS,
  OUTBOUND_GOODBYE_DAYS: () => OUTBOUND_GOODBYE_DAYS,
  OUTBOUND_INTENTS: () => OUTBOUND_INTENTS,
  OUTBOUND_INTENT_LABELS: () => OUTBOUND_INTENT_LABELS,
  OUTBOUND_MAX_STEPS: () => OUTBOUND_MAX_STEPS,
  OUTBOUND_MONTHLY_PROSPECT_TARGET: () => OUTBOUND_MONTHLY_PROSPECT_TARGET,
  OUTBOUND_NO_OPEN_EXTRA_DAYS: () => OUTBOUND_NO_OPEN_EXTRA_DAYS,
  OUTBOUND_RAMP: () => OUTBOUND_RAMP,
  OUTBOUND_REPLY_CLASSES: () => OUTBOUND_REPLY_CLASSES,
  OUTBOUND_REQUIRED_DNS: () => OUTBOUND_REQUIRED_DNS,
  OUTBOUND_SCORECARD_ORG_IDS: () => OUTBOUND_SCORECARD_ORG_IDS,
  OUTBOUND_STAGGER_WINDOWS: () => OUTBOUND_STAGGER_WINDOWS,
  OUTBOUND_UNDO_BUFFER_MS: () => OUTBOUND_UNDO_BUFFER_MS,
  PAGE_TEMPLATES: () => PAGE_TEMPLATES,
  PARTNERSHIPS_CONTRACT_VERSION: () => PARTNERSHIPS_CONTRACT_VERSION,
  PARTNERSHIP_BRANDS: () => PARTNERSHIP_BRANDS,
  PARTNERSHIP_BRAND_LABEL: () => PARTNERSHIP_BRAND_LABEL,
  PARTNERSHIP_COMMISSION_TYPES: () => PARTNERSHIP_COMMISSION_TYPES,
  PARTNERSHIP_STAGES: () => PARTNERSHIP_STAGES,
  PARTNERSHIP_TYPES: () => PARTNERSHIP_TYPES,
  PARTNER_PROSPECT_STATUSES: () => PARTNER_PROSPECT_STATUSES,
  PAVILION_GBP_OFF_LABEL: () => PAVILION_GBP_OFF_LABEL,
  PAVILION_JUNK_EMAIL: () => PAVILION_JUNK_EMAIL,
  PAVILION_NONPROFIT_REVENUE_MIN: () => PAVILION_NONPROFIT_REVENUE_MIN,
  PAVILION_OFFICER_EMAIL_LOCAL: () => PAVILION_OFFICER_EMAIL_LOCAL,
  PAVILION_PARENT_EMAIL_PREFER: () => PAVILION_PARENT_EMAIL_PREFER,
  PAVILION_ROLE_EMAIL_LOCAL: () => PAVILION_ROLE_EMAIL_LOCAL,
  PAVILION_SCHOOL_INBOX_LOCAL: () => PAVILION_SCHOOL_INBOX_LOCAL,
  PAV_DEMO_LINE: () => PAV_DEMO_LINE,
  PAV_DEMO_URL: () => PAV_DEMO_URL,
  PLACES_API_BILLABLE_DISABLED: () => PLACES_API_BILLABLE_DISABLED,
  PRODUCT_MODULE_IDS: () => PRODUCT_MODULE_IDS,
  PRODUCT_VERTICAL: () => PRODUCT_VERTICAL,
  PROGRAM_MODULE_CAPABILITY: () => PROGRAM_MODULE_CAPABILITY,
  PROGRAM_MODULE_CONTRACTS: () => PROGRAM_MODULE_CONTRACTS,
  PROGRAM_MODULE_CONTRACT_VERSION: () => PROGRAM_MODULE_CONTRACT_VERSION,
  PROSPECTS_CONTRACT_VERSION: () => PROSPECTS_CONTRACT_VERSION,
  PROSPECT_BRANDS: () => PROSPECT_BRANDS,
  PROSPECT_SOURCES: () => PROSPECT_SOURCES,
  SCORE_PERIODS: () => SCORE_PERIODS,
  SCORE_STATUSES: () => SCORE_STATUSES,
  SEO_ENGINE_CONTRACT_VERSION: () => SEO_ENGINE_CONTRACT_VERSION,
  SEO_FIX_CODE_CHANGE_ISSUE_IDS: () => SEO_FIX_CODE_CHANGE_ISSUE_IDS,
  SESSION_EXPIRED_MESSAGE: () => SESSION_EXPIRED_MESSAGE,
  SHORTS_PER_MONTH: () => SHORTS_PER_MONTH,
  SHORT_CARRIAGE: () => SHORT_CARRIAGE,
  SHORT_DAYS: () => SHORT_DAYS,
  SIGN_IN_CONTRACT: () => SIGN_IN_CONTRACT,
  SIGN_IN_FAILED_MESSAGE: () => SIGN_IN_FAILED_MESSAGE,
  SIGN_IN_SESSION_SECONDS: () => SIGN_IN_SESSION_SECONDS,
  SITE_AUDIT_CONTRACT_VERSION: () => SITE_AUDIT_CONTRACT_VERSION,
  SITE_AUDIT_ISSUES: () => SITE_AUDIT_ISSUES,
  SOCIAL_ASPECT_RATIOS: () => SOCIAL_ASPECT_RATIOS,
  SOCIAL_CADENCE_CONTRACT_VERSION: () => SOCIAL_CADENCE_CONTRACT_VERSION,
  SOCIAL_CADENCE_KINDS: () => SOCIAL_CADENCE_KINDS,
  SOCIAL_CADENCE_SHORT_PACK: () => SOCIAL_CADENCE_SHORT_PACK,
  SOCIAL_DAY_SLOT_RULE: () => SOCIAL_DAY_SLOT_RULE,
  SOCIAL_DAY_SLOT_STATUSES: () => SOCIAL_DAY_SLOT_STATUSES,
  SOCIAL_DAY_SLOT_TIME_ZONE: () => SOCIAL_DAY_SLOT_TIME_ZONE,
  SOCIAL_HASHTAGS_MAX: () => SOCIAL_HASHTAGS_MAX,
  SOCIAL_HASHTAGS_MIN: () => SOCIAL_HASHTAGS_MIN,
  SOCIAL_HASHTAG_LIMITS: () => SOCIAL_HASHTAG_LIMITS,
  SOCIAL_HOOK_MAX: () => SOCIAL_HOOK_MAX,
  SOCIAL_POST_CONTRACT_VERSION: () => SOCIAL_POST_CONTRACT_VERSION,
  SOCIAL_VELOCITY_PLATFORMS: () => SOCIAL_VELOCITY_PLATFORMS,
  SOCIAL_VIDEO_CAMERA_MOTIONS: () => SOCIAL_VIDEO_CAMERA_MOTIONS,
  SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS: () => SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS,
  SOCIAL_VIDEO_SCENE_SOURCES: () => SOCIAL_VIDEO_SCENE_SOURCES,
  SOCIAL_VIDEO_SHORTS_DURATION_MAX: () => SOCIAL_VIDEO_SHORTS_DURATION_MAX,
  SOCIAL_VIDEO_SHORTS_DURATION_MIN: () => SOCIAL_VIDEO_SHORTS_DURATION_MIN,
  SOCIAL_VIDEO_SHORTS_SCENE_MAX: () => SOCIAL_VIDEO_SHORTS_SCENE_MAX,
  SOCIAL_VIDEO_SHORTS_SCENE_MIN: () => SOCIAL_VIDEO_SHORTS_SCENE_MIN,
  SOCIAL_VIDEO_TRANSITIONS: () => SOCIAL_VIDEO_TRANSITIONS,
  SOCIAL_VISUAL_TYPES: () => SOCIAL_VISUAL_TYPES,
  STAFF_CUSTOMER_CRM_SCHEMA_SQL: () => STAFF_CUSTOMER_CRM_SCHEMA_SQL,
  STAFF_ROLES_CONTRACT: () => STAFF_ROLES_CONTRACT,
  STAFF_SURFACE_BRANDS: () => STAFF_SURFACE_BRANDS,
  TARGETS_UNSET_DAYS: () => TARGETS_UNSET_DAYS,
  TARGETS_UNSET_RATIO: () => TARGETS_UNSET_RATIO,
  TIKTOK_AUTO_LABEL: () => TIKTOK_AUTO_LABEL,
  TIKTOK_ON_HOLD_LABEL: () => TIKTOK_ON_HOLD_LABEL,
  TRAILING_TARGET_LIFT: () => TRAILING_TARGET_LIFT,
  TRAILING_TARGET_NOTE: () => TRAILING_TARGET_NOTE,
  US_PROSPECT_STATES: () => US_PROSPECT_STATES,
  VERTICAL_AUDIENCE: () => VERTICAL_AUDIENCE,
  VERTICAL_FORBIDDEN_WORDS: () => VERTICAL_FORBIDDEN_WORDS,
  VERTICAL_LABEL: () => VERTICAL_LABEL,
  VIDEO_ONLY_CHANNELS: () => VIDEO_ONLY_CHANNELS,
  WEAK_CTA_PATTERNS: () => WEAK_CTA_PATTERNS,
  adsCampaignIsOn: () => adsCampaignIsOn,
  adsCampaignLiveStatus: () => adsCampaignLiveStatus,
  adsCostPerLead: () => adsCostPerLead,
  adsDollarsToCents: () => adsDollarsToCents,
  adsDollarsToMicros: () => adsDollarsToMicros,
  adsLeadCount: () => adsLeadCount,
  adsToggleNextStatus: () => adsToggleNextStatus,
  afKickBandForFollowers: () => afKickBandForFollowers,
  afKickSubscriberFloor: () => afKickSubscriberFloor,
  afSubscriberBand: () => afSubscriberBand,
  affiliatePortalOverview: () => affiliatePortalOverview,
  applyOrderBillingEvent: () => applyOrderBillingEvent,
  applyPhoneToFields: () => applyPhoneToFields,
  assertGoogleButtonParity: () => assertGoogleButtonParity,
  assertMarketingWriteAllowed: () => assertMarketingWriteAllowed,
  assertPlacesBillableAllowed: () => assertPlacesBillableAllowed,
  assessMetaAdsToken: () => assessMetaAdsToken,
  averageSeconds: () => averageSeconds,
  blogClusterLabel: () => blogClusterLabel,
  blogClusterLinkPlan: () => blogClusterLinkPlan,
  blogFaqJsonLd: () => blogFaqJsonLd,
  blogInternalLinksMax: () => blogInternalLinksMax,
  blogPillarsForProduct: () => blogPillarsForProduct,
  blogPostClusterRef: () => blogPostClusterRef,
  blogReadingMinutes: () => blogReadingMinutes,
  blogTargetPhraseBriefProblem: () => blogTargetPhraseBriefProblem,
  blogTitleBenefitVerb: () => blogTitleBenefitVerb,
  blogTitlePromisesBenefit: () => blogTitlePromisesBenefit,
  blogTitleReadsProblems: () => blogTitleReadsProblems,
  blogTitleRepeatsVerbPattern: () => blogTitleRepeatsVerbPattern,
  brandCheatSheet: () => brandCheatSheet,
  brandContextForPrompt: () => brandContextForPrompt,
  brandIntentFieldKeys: () => brandIntentFieldKeys,
  brandIntentPrompt: () => brandIntentPrompt,
  brandListPrefix: () => brandListPrefix,
  brandPackForPreset: () => brandPackForPreset,
  brandSequenceFor: () => brandSequenceFor,
  brandSequenceSteps: () => brandSequenceSteps,
  bufferReady: () => bufferReady,
  buildAffiliateReferralLink: () => buildAffiliateReferralLink,
  buildFleetScorecard: () => buildFleetScorecard,
  buildOrgScorecard: () => buildOrgScorecard,
  buildReachRegion: () => buildReachRegion,
  buildSiteAuditOverview: () => buildSiteAuditOverview,
  buyerWarnings: () => buyerWarnings,
  cadenceDayConflicts: () => cadenceDayConflicts,
  cadenceDayKinds: () => cadenceDayKinds,
  calculateNextTouchWindow: () => calculateNextTouchWindow,
  campaignActivationProblems: () => campaignActivationProblems,
  channelSurface: () => channelSurface,
  checkoutPaymentBuilds: () => checkoutPaymentBuilds,
  clampMailboxDailyCap: () => clampMailboxDailyCap,
  classifyBounceKind: () => classifyBounceKind,
  classifyDataForSeoMicrodata: () => classifyDataForSeoMicrodata,
  classifyReply: () => classifyReply,
  classifySeoFixApplyKind: () => classifySeoFixApplyKind,
  cleanMarketingCopy: () => cleanMarketingCopy,
  coldStarterById: () => coldStarterById,
  coldStartersForBrand: () => coldStartersForBrand,
  coldStartersForIntent: () => coldStartersForIntent,
  companionDomain: () => companionDomain,
  complianceFooter: () => complianceFooter,
  composeBlogHtml: () => composeBlogHtml,
  composeBlogMarkdown: () => composeBlogMarkdown,
  composeSocialPostText: () => composeSocialPostText,
  configureClientOrgs: () => configureClientOrgs,
  configuredClientOrgs: () => configuredClientOrgs,
  configuredReservedDomainRoots: () => configuredReservedDomainRoots,
  contrastRatio: () => contrastRatio,
  countWords: () => countWords,
  customerBrandLiteIncluded: () => customerBrandLiteIncluded,
  customerDomainRecords: () => customerDomainRecords,
  customerProvisionModules: () => customerProvisionModules,
  dayCountContractProblems: () => dayCountContractProblems,
  daysBetween: () => daysBetween,
  defaultGoalsForOrg: () => defaultGoalsForOrg,
  deobfuscateEmails: () => deobfuscateEmails,
  discoverDeepContactUrls: () => discoverDeepContactUrls,
  discoverOrgDomains: () => discoverOrgDomains,
  emailDomain: () => emailDomain,
  emailMatchesStaffDomains: () => emailMatchesStaffDomains,
  emptyBlock: () => emptyBlock,
  emptyCustomerCrm: () => emptyCustomerCrm,
  enrollmentStatusForReply: () => enrollmentStatusForReply,
  enterpriseRoleAtLeast: () => enterpriseRoleAtLeast,
  extractBounceOriginalMessageIds: () => extractBounceOriginalMessageIds,
  extractBounceRecipients: () => extractBounceRecipients,
  extractEmails: () => extractEmails,
  extractFreemailContacts: () => extractFreemailContacts,
  extractLinks: () => extractLinks,
  extractMailtoEmails: () => extractMailtoEmails,
  extractOooUntil: () => extractOooUntil,
  extractPhones: () => extractPhones,
  extractSuggestedEmail: () => extractSuggestedEmail,
  extractSuggestedEmails: () => extractSuggestedEmails,
  findClientOrg: () => findClientOrg,
  fitBlogTargetQuery: () => fitBlogTargetQuery,
  flattenDigest: () => flattenDigest,
  flattenFieldMap: () => flattenFieldMap,
  fleetSliceSeriesQuery: () => fleetSliceSeriesQuery,
  fleetSliceSeriesWindow: () => fleetSliceSeriesWindow,
  focusQueueSortKey: () => focusQueueSortKey,
  focusVelocityDefaults: () => focusVelocityDefaults,
  formatCommission: () => formatCommission,
  formatLocalClock: () => formatLocalClock,
  gbpSurface: () => gbpSurface,
  googleAdsSurface: () => googleAdsSurface,
  googleButtonAllowed: () => googleButtonAllowed,
  hasBlockingWarning: () => hasBlockingWarning,
  hashSeed: () => hashSeed,
  houseStyleSystemBlock: () => houseStyleSystemBlock,
  imagePostAllowedOnChannel: () => imagePostAllowedOnChannel,
  inAfKickPoolBands: () => inAfKickPoolBands,
  inAfSubscriberBand: () => inAfSubscriberBand,
  inSendWindow: () => inSendWindow,
  inboundBodyText: () => inboundBodyText,
  inspectInboundMail: () => inspectInboundMail,
  isAddressChangePhrase: () => isAddressChangePhrase,
  isAfKickSoftFloorCategory: () => isAfKickSoftFloorCategory,
  isAffiliateEventKind: () => isAffiliateEventKind,
  isAffiliateEventStatus: () => isAffiliateEventStatus,
  isAffiliatePayoutPreference: () => isAffiliatePayoutPreference,
  isAffiliatePayoutStatus: () => isAffiliatePayoutStatus,
  isAurafluxStaffAllowlistedEmail: () => isAurafluxStaffAllowlistedEmail,
  isBlogInternalTarget: () => isBlogInternalTarget,
  isBlogPillarId: () => isBlogPillarId,
  isBounceNotice: () => isBounceNotice,
  isBrandDomainEmail: () => isBrandDomainEmail,
  isBuyerFontSans: () => isBuyerFontSans,
  isBuyerThemeColor: () => isBuyerThemeColor,
  isCallableLocalHour: () => isCallableLocalHour,
  isContactableEmail: () => isContactableEmail,
  isCoreBlock: () => isCoreBlock,
  isCustomerLifecycleStage: () => isCustomerLifecycleStage,
  isEnterpriseSuperadminEmail: () => isEnterpriseSuperadminEmail,
  isKickLongForm: () => isKickLongForm,
  isLinkInBioHost: () => isLinkInBioHost,
  isMarketplaceAppPreset: () => isMarketplaceAppPreset,
  isMetricId: () => isMetricId,
  isMidAtlanticProspectPlace: () => isMidAtlanticProspectPlace,
  isModuleEnabled: () => isModuleEnabled,
  isNovaLocalLead: () => isNovaLocalLead,
  isNovaProspectPlace: () => isNovaProspectPlace,
  isOutboundListName: () => isOutboundListName,
  isPageTemplate: () => isPageTemplate,
  isPartnerProspectStatus: () => isPartnerProspectStatus,
  isPartnershipBrandId: () => isPartnershipBrandId,
  isPartnershipCommissionType: () => isPartnershipCommissionType,
  isPartnershipStage: () => isPartnershipStage,
  isPartnershipType: () => isPartnershipType,
  isPlaceholderEmail: () => isPlaceholderEmail,
  isPoolListName: () => isPoolListName,
  isRecord: () => isRecord,
  isSafeHref: () => isSafeHref,
  isShortPackRef: () => isShortPackRef,
  isSuperadminEmail: () => isSuperadminEmail,
  isTwitchLongForm: () => isTwitchLongForm,
  isValidEmail: () => isValidEmail,
  isYoutubeLongForm: () => isYoutubeLongForm,
  kpiMeasured: () => kpiMeasured,
  landingAfterSignIn: () => landingAfterSignIn,
  lifecycleFromProvisioningStatus: () => lifecycleFromProvisioningStatus,
  localParts: () => localParts,
  loginPath: () => loginPath,
  longFormFlag: () => longFormFlag,
  looksLikeParentOrgName: () => looksLikeParentOrgName,
  mailboxCapLimit: () => mailboxCapLimit,
  marketingOrgIds: () => marketingOrgIds,
  marketingOrgLabel: () => marketingOrgLabel,
  mergeGoals: () => mergeGoals,
  metaAdsSurface: () => metaAdsSurface,
  moduleById: () => moduleById,
  moduleNaming: () => moduleNaming,
  modulesForProduct: () => modulesForProduct,
  monthlyLaneTarget: () => monthlyLaneTarget,
  nameModulesFor: () => nameModulesFor,
  namePresetsFor: () => namePresetsFor,
  namedModulesForProduct: () => namedModulesForProduct,
  namedPresetsForProduct: () => namedPresetsForProduct,
  normalizeAfKickCategoryKey: () => normalizeAfKickCategoryKey,
  normalizeBlogPath: () => normalizeBlogPath,
  normalizeCustomerCrmPatch: () => normalizeCustomerCrmPatch,
  normalizeCustomerDomain: () => normalizeCustomerDomain,
  normalizeEmail: () => normalizeEmail,
  normalizeEnterpriseRole: () => normalizeEnterpriseRole,
  normalizePhone: () => normalizePhone,
  normalizeSlug: () => normalizeSlug,
  normalizeSuggestedEmail: () => normalizeSuggestedEmail,
  normalizeWebsite: () => normalizeWebsite,
  onClientOrgsChange: () => onClientOrgsChange,
  orderActionBlocked: () => orderActionBlocked,
  orderBillingEventFromStripe: () => orderBillingEventFromStripe,
  orderDueForRemoval: () => orderDueForRemoval,
  orderFromTestCheckout: () => orderFromTestCheckout,
  orderPitch: () => orderPitch,
  orderRemovalDate: () => orderRemovalDate,
  orgRunsAds: () => orgRunsAds,
  orgRunsOutbound: () => orgRunsOutbound,
  orgRunsSocial: () => orgRunsSocial,
  outboundBounceAction: () => outboundBounceAction,
  outboundEmailTarget: () => outboundEmailTarget,
  outboundListName: () => outboundListName,
  outboundSourceDeskCopy: () => outboundSourceDeskCopy,
  parseBuildApiResponse: () => parseBuildApiResponse,
  parseCsv: () => parseCsv,
  parseCustomerCrmNotes: () => parseCustomerCrmNotes,
  parseEmailList: () => parseEmailList,
  parseFleetSliceSeries: () => parseFleetSliceSeries,
  parseFleetSliceSeriesRequest: () => parseFleetSliceSeriesRequest,
  parseIsoDurationSeconds: () => parseIsoDurationSeconds,
  parseManagedHostingFlag: () => parseManagedHostingFlag,
  parseOrgDigest: () => parseOrgDigest,
  parsePaidOrderBillingUpdate: () => parsePaidOrderBillingUpdate,
  parsePaidOrderIntake: () => parsePaidOrderIntake,
  parseProspectCsv: () => parseProspectCsv,
  parseProspectStates: () => parseProspectStates,
  parseProvisionRequest: () => parseProvisionRequest,
  parseSuperadminEmails: () => parseSuperadminEmails,
  parseTwitchDurationSeconds: () => parseTwitchDurationSeconds,
  partnerProspectStatusLabel: () => partnerProspectStatusLabel,
  partnershipOverview: () => partnershipOverview,
  pathMatchesOffer: () => pathMatchesOffer,
  pickContactEmail: () => pickContactEmail,
  pickContactPhone: () => pickContactPhone,
  pickEngagedVariantIndex: () => pickEngagedVariantIndex,
  pickMailbox: () => pickMailbox,
  pickPavilionParentEmail: () => pickPavilionParentEmail,
  pickVariantIndex: () => pickVariantIndex,
  placesBillableAllowed: () => placesBillableAllowed,
  poolListName: () => poolListName,
  preferClusterSiblings: () => preferClusterSiblings,
  prependCrmNote: () => prependCrmNote,
  productRequiresBlogPillar: () => productRequiresBlogPillar,
  programModuleContract: () => programModuleContract,
  prospectGeoTag: () => prospectGeoTag,
  prospectLocalRank: () => prospectLocalRank,
  prospectPhone: () => prospectPhone,
  prospectTimezone: () => prospectTimezone,
  rampDailyCap: () => rampDailyCap,
  rankContactLinks: () => rankContactLinks,
  rankSuggestedEmails: () => rankSuggestedEmails,
  registrableDomain: () => registrableDomain,
  renderMerge: () => renderMerge,
  renderStep: () => renderStep,
  resolveClientOrgs: () => resolveClientOrgs,
  resolveCustomerLifecycle: () => resolveCustomerLifecycle,
  resolveEnterpriseStaffRole: () => resolveEnterpriseStaffRole,
  resolveOutboundBrand: () => resolveOutboundBrand,
  robotsAllows: () => robotsAllows,
  safeParse: () => safeParse,
  safeParseBuildApiResponse: () => safeParseBuildApiResponse,
  safeParsePaidOrderBillingUpdate: () => safeParsePaidOrderBillingUpdate,
  safeParsePaidOrderIntake: () => safeParsePaidOrderIntake,
  safeParseProvisionRequest: () => safeParseProvisionRequest,
  safeReturnTo: () => safeReturnTo,
  sanitizeBlock: () => sanitizeBlock,
  sanitizeEnabledModules: () => sanitizeEnabledModules,
  sanitizeHref: () => sanitizeHref,
  sanitizeTheme: () => sanitizeTheme,
  scoreKpi: () => scoreKpi,
  sellsCustomerBuilds: () => sellsCustomerBuilds,
  shouldDeferNoOpenFollowUp: () => shouldDeferNoOpenFollowUp,
  signInHeading: () => signInHeading,
  siteAuditCrawlFromDataForSeo: () => siteAuditCrawlFromDataForSeo,
  siteHost: () => siteHost,
  slugError: () => slugError,
  socialChannelDayClash: () => socialChannelDayClash,
  socialChannelDaysTaken: () => socialChannelDaysTaken,
  socialHashtagLimits: () => socialHashtagLimits,
  socialPlatformPace: () => socialPlatformPace,
  socialSlotChannelsOverlap: () => socialSlotChannelsOverlap,
  socialSlotDayKey: () => socialSlotDayKey,
  socialSlotNetworks: () => socialSlotNetworks,
  sortLocalFirst: () => sortLocalFirst,
  spin: () => spin,
  staffSurfaceOrg: () => staffSurfaceOrg,
  stageLabel: () => stageLabel,
  starterSections: () => starterSections,
  stripLeadingBlogH1: () => stripLeadingBlogH1,
  stripQuoted: () => stripQuoted,
  suggestedListName: () => suggestedListName,
  supportsCustomerWebsiteBuild: () => supportsCustomerWebsiteBuild,
  suppressesAddress: () => suppressesAddress,
  targetsUnsetCheck: () => targetsUnsetCheck,
  tidyBlogTitle: () => tidyBlogTitle,
  tiktokSurface: () => tiktokSurface,
  toOutboundCsv: () => toOutboundCsv,
  unresolvedTags: () => unresolvedTags,
  validateBlogPostDraft: () => validateBlogPostDraft,
  validateGoogleSearchAdDraft: () => validateGoogleSearchAdDraft,
  validateMetaLeadAdDraft: () => validateMetaLeadAdDraft,
  validateSocialCadencePlan: () => validateSocialCadencePlan,
  validateSocialPostDraft: () => validateSocialPostDraft,
  validateSocialVideoBeatSheet: () => validateSocialVideoBeatSheet,
  velocityHealthPct: () => velocityHealthPct,
  verticalForScope: () => verticalForScope,
  weeklySocialDeficit: () => weeklySocialDeficit
});
module.exports = __toCommonJS(index_exports);

// src/ads.ts
var ADS_CONTRACT_VERSION = "ads.v1";
function adsCampaignIsOn(platform, status) {
  const s = String(status || "").trim().toLowerCase();
  if (!s) return false;
  if (platform === "meta") return s === "active" || s === "enabled";
  return s === "enabled";
}
function adsCampaignLiveStatus(platform, status) {
  const s = String(status || "").trim().toLowerCase();
  if (!s) return "unknown";
  if (adsCampaignIsOn(platform, status)) return "on";
  if (platform === "meta" && (s === "paused" || s === "archived" || s === "deleted")) return "off";
  if (platform === "google_ads" && (s === "paused" || s === "removed")) return "off";
  return "unknown";
}
function adsToggleNextStatus(platform, currentlyOn) {
  if (platform === "meta") return currentlyOn ? "PAUSED" : "ACTIVE";
  return currentlyOn ? "PAUSED" : "ENABLED";
}
function adsLeadCount(actions) {
  let n = 0;
  for (const a of actions || []) {
    const t = String(a.action_type || "");
    if (/lead/i.test(t) || t === "onsite_conversion.lead_grouped" || t === "offsite_conversion.fb_pixel_lead") {
      n += Number(a.value || 0);
    }
  }
  return n;
}
function adsCostPerLead(spend, leads) {
  if (!Number.isFinite(spend) || spend < 0) return null;
  if (!Number.isFinite(leads) || leads <= 0) return null;
  return spend / leads;
}
function reqUrl(field, value, problems) {
  const v = String(value || "").trim();
  if (!v) {
    problems.push({ field, message: `${field} is required.` });
    return;
  }
  try {
    const u = new URL(v);
    if (u.protocol !== "http:" && u.protocol !== "https:") {
      problems.push({ field, message: `${field} must be an http(s) URL.` });
    }
  } catch (e) {
    problems.push({ field, message: `${field} must be a valid URL.` });
  }
}
function validateMetaLeadAdDraft(input) {
  const problems = [];
  if (!String(input.campaignName || "").trim()) {
    problems.push({ field: "campaignName", message: "Campaign name is required." });
  }
  if (!String(input.adSetName || "").trim()) {
    problems.push({ field: "adSetName", message: "Ad set name is required." });
  }
  if (!String(input.adName || "").trim()) {
    problems.push({ field: "adName", message: "Ad name is required." });
  }
  if (!Number.isFinite(input.dailyBudget) || input.dailyBudget < 1) {
    problems.push({ field: "dailyBudget", message: "Daily budget must be at least 1." });
  }
  if (!Number.isFinite(input.latitude) || !Number.isFinite(input.longitude)) {
    problems.push({ field: "geo", message: "Latitude and longitude are required." });
  }
  if (!Number.isFinite(input.radiusKm) || input.radiusKm < 1 || input.radiusKm > 80) {
    problems.push({ field: "radiusKm", message: "Radius must be 1 to 80 km." });
  }
  if (!Number.isFinite(input.ageMin) || !Number.isFinite(input.ageMax) || input.ageMin < 18 || input.ageMax > 65) {
    problems.push({ field: "age", message: "Age range must be 18 to 65." });
  }
  if (input.ageMin > input.ageMax) {
    problems.push({ field: "age", message: "Age min cannot be greater than age max." });
  }
  reqUrl("websiteUrl", input.websiteUrl, problems);
  reqUrl("imageUrl", input.imageUrl, problems);
  if (!String(input.primaryText || "").trim()) {
    problems.push({ field: "primaryText", message: "Primary text is required." });
  }
  if (!String(input.headline || "").trim()) {
    problems.push({ field: "headline", message: "Headline is required." });
  }
  if (String(input.headline || "").length > 40) {
    problems.push({ field: "headline", message: "Headline must be 40 characters or fewer." });
  }
  return problems;
}
function validateGoogleSearchAdDraft(input) {
  const problems = [];
  if (!String(input.campaignName || "").trim()) {
    problems.push({ field: "campaignName", message: "Campaign name is required." });
  }
  if (!String(input.adGroupName || "").trim()) {
    problems.push({ field: "adGroupName", message: "Ad group name is required." });
  }
  if (!Number.isFinite(input.dailyBudget) || input.dailyBudget < 1) {
    problems.push({ field: "dailyBudget", message: "Daily budget must be at least 1." });
  }
  reqUrl("finalUrl", input.finalUrl, problems);
  const headlines = (input.headlines || []).map((h) => String(h || "").trim()).filter(Boolean);
  const descriptions = (input.descriptions || []).map((d) => String(d || "").trim()).filter(Boolean);
  const keywords = (input.keywords || []).map((k) => String(k || "").trim()).filter(Boolean);
  if (headlines.length < 3) {
    problems.push({ field: "headlines", message: "Provide at least 3 headlines (Google RSA minimum)." });
  }
  if (headlines.length > 15) {
    problems.push({ field: "headlines", message: "At most 15 headlines." });
  }
  for (const h of headlines) {
    if (h.length > 30) {
      problems.push({ field: "headlines", message: `Headline over 30 characters: "${h.slice(0, 24)}\u2026"` });
      break;
    }
  }
  if (descriptions.length < 2) {
    problems.push({ field: "descriptions", message: "Provide at least 2 descriptions." });
  }
  if (descriptions.length > 4) {
    problems.push({ field: "descriptions", message: "At most 4 descriptions." });
  }
  for (const d of descriptions) {
    if (d.length > 90) {
      problems.push({ field: "descriptions", message: `Description over 90 characters: "${d.slice(0, 24)}\u2026"` });
      break;
    }
  }
  if (keywords.length < 1) {
    problems.push({ field: "keywords", message: "Provide at least one keyword." });
  }
  if (input.path1 && String(input.path1).length > 15) {
    problems.push({ field: "path1", message: "Path 1 must be 15 characters or fewer." });
  }
  if (input.path2 && String(input.path2).length > 15) {
    problems.push({ field: "path2", message: "Path 2 must be 15 characters or fewer." });
  }
  const hasGeo = Number.isFinite(input.latitude) && Number.isFinite(input.longitude) || Boolean(String(input.countryCode || "").trim());
  if (!hasGeo) {
    problems.push({
      field: "geo",
      message: "Provide latitude/longitude (proximity) or a country code."
    });
  }
  return problems;
}
function adsDollarsToMicros(amount) {
  return Math.max(1e4, Math.round(Number(amount || 0) * 1e6));
}
function adsDollarsToCents(amount) {
  return Math.max(100, Math.round(Number(amount || 0) * 100));
}

// src/buyer-editor.ts
var BUYER_EDITOR_CONTRACT = "buyer-editor.v1";
var PAGE_TEMPLATES = [
  { id: "home", label: "Home" },
  { id: "service", label: "Service" },
  { id: "location", label: "Location" },
  { id: "bio", label: "Bio / team" },
  { id: "article", label: "Article" },
  { id: "landing", label: "Landing page" },
  { id: "contact", label: "Contact" },
  { id: "legal", label: "Legal" }
];
var CORE_BLOCKS = [
  "hero",
  "features",
  "pricing",
  "faq",
  "testimonials",
  "cta",
  "richText",
  "form"
];
var NAV_ZONES = ["header", "footer", "mobile"];
var RESERVED = /* @__PURE__ */ new Set([
  "home",
  "contact",
  "about",
  "about-us",
  "login",
  "staff",
  "api",
  "p",
  "membership",
  "events",
  "programs",
  "volunteer",
  "board",
  "fundraising",
  "newsletter",
  "meetings",
  "privacy",
  "terms",
  "cove",
  "store",
  "perch",
  "member-portal"
]);
function isSafeHref(raw) {
  const value = String(raw != null ? raw : "").trim();
  if (!value) return true;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  if (value.startsWith("#") || value.startsWith("?")) return true;
  let parsed;
  try {
    parsed = new URL(value);
  } catch (e) {
    return false;
  }
  return parsed.protocol === "http:" || parsed.protocol === "https:";
}
function sanitizeHref(raw, max = 300) {
  const href = String(raw != null ? raw : "").trim().slice(0, max);
  if (!isSafeHref(href)) return { ok: false, error: "Links must be http(s) or a path on this site." };
  return { ok: true, href };
}
var BUYER_THEME_COLOR_ALLOWLIST = [
  "#00274d",
  "#1a6bb5",
  "#ff6600",
  "#1a1a1a",
  "#ffffff",
  "#f6f3ee",
  "#0f766e",
  "#14532d"
];
var BUYER_FONT_SANS_ALLOWLIST = [
  "Plus Jakarta Sans, system-ui, sans-serif",
  "Inter, system-ui, sans-serif",
  "Source Sans 3, system-ui, sans-serif",
  "IBM Plex Sans, system-ui, sans-serif",
  "system-ui, sans-serif"
];
var HEX_COLOR = /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/;
function isBuyerThemeColor(raw) {
  const value = String(raw != null ? raw : "").trim();
  if (!value) return true;
  if (HEX_COLOR.test(value)) return true;
  const lower = value.toLowerCase();
  return BUYER_THEME_COLOR_ALLOWLIST.some((row) => row.toLowerCase() === lower);
}
function isBuyerFontSans(raw) {
  const value = String(raw != null ? raw : "").trim();
  if (!value) return true;
  return BUYER_FONT_SANS_ALLOWLIST.includes(value);
}
function sanitizeTheme(raw) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const data = raw && typeof raw === "object" ? raw : {};
  const logo = sanitizeHref(data.logoUrl, 500);
  if (!logo.ok && String((_a = data.logoUrl) != null ? _a : "").trim()) {
    return { ok: false, error: logo.error };
  }
  const colors = {
    colorPrimary: String((_b = data.colorPrimary) != null ? _b : "").trim().slice(0, 20),
    colorDark: String((_c = data.colorDark) != null ? _c : "").trim().slice(0, 20),
    colorAccent: String((_d = data.colorAccent) != null ? _d : "").trim().slice(0, 20),
    colorSoft: String((_e = data.colorSoft) != null ? _e : "").trim().slice(0, 20)
  };
  for (const [key, value] of Object.entries(colors)) {
    if (value && !isBuyerThemeColor(value)) {
      return { ok: false, error: `${key} must be a hex color or an allowed brand color.` };
    }
  }
  const fontSans = String((_f = data.fontSans) != null ? _f : "").trim().slice(0, 120);
  if (fontSans && !isBuyerFontSans(fontSans)) {
    return { ok: false, error: "fontSans must be one of the allowed font stacks." };
  }
  const space = String((_g = data.space) != null ? _g : "md");
  const radius = String((_h = data.radius) != null ? _h : "md");
  if (!["sm", "md", "lg"].includes(space)) return { ok: false, error: "Spacing must be sm, md, or lg." };
  if (!["square", "md", "pill"].includes(radius)) return { ok: false, error: "Button shape must be square, md, or pill." };
  return {
    ok: true,
    theme: __spreadProps(__spreadValues({
      logoUrl: logo.ok ? logo.href : ""
    }, colors), {
      fontSans,
      space,
      radius
    })
  };
}
function isPageTemplate(value) {
  return PAGE_TEMPLATES.some((row) => row.id === value);
}
function isCoreBlock(value) {
  return CORE_BLOCKS.includes(value);
}
function normalizeSlug(raw) {
  return String(raw || "").trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}
function slugError(slug, template) {
  const clean = normalizeSlug(slug);
  if (!clean) return "Enter a slug.";
  if (template === "home") return clean === "home" ? null : "Home uses the slug home.";
  if (template === "contact") return clean === "contact" ? null : "Contact uses the slug contact.";
  if (RESERVED.has(clean)) return "That slug is already a site route.";
  return null;
}
function text(value, max = 4e3) {
  return String(value != null ? value : "").slice(0, max);
}
function rows(value, map) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 12).map((row) => map(row && typeof row === "object" ? row : {}));
}
function emptyBlock(type) {
  switch (type) {
    case "hero":
      return { eyebrow: "", title: "", body: "", ctaLabel: "", ctaHref: "", imageUrl: "", imageAlt: "" };
    case "features":
      return { title: "", items: [{ title: "", body: "" }] };
    case "pricing":
      return { title: "", plans: [{ name: "", price: "", body: "", ctaLabel: "", ctaHref: "" }] };
    case "faq":
      return { title: "Frequently asked questions", items: [{ question: "", answer: "" }] };
    case "testimonials":
      return { title: "", items: [{ quote: "", name: "", role: "" }] };
    case "cta":
      return { title: "", body: "", label: "", href: "" };
    case "richText":
      return { title: "", body: "" };
    case "form":
      return { title: "", body: "", mailto: "", formKey: "contact" };
    default:
      return {};
  }
}
function starterSections(template) {
  const pick2 = (types) => types.map((sectionType, sortOrder) => ({
    sectionType,
    data: emptyBlock(sectionType),
    sortOrder,
    active: true
  }));
  switch (template) {
    case "home":
      return pick2(["hero", "features", "testimonials", "cta"]);
    case "service":
      return pick2(["hero", "features", "faq", "cta"]);
    case "location":
      return pick2(["hero", "richText", "faq", "cta"]);
    case "bio":
      return pick2(["hero", "features", "cta"]);
    case "article":
      return pick2(["hero", "richText"]);
    case "landing":
      return pick2(["hero", "features", "pricing", "cta", "form"]);
    case "contact":
      return pick2(["hero", "form"]);
    case "legal":
      return pick2(["richText"]);
    default:
      return pick2(["hero", "richText"]);
  }
}
function requireHref(raw, max = 300) {
  return sanitizeHref(raw, max);
}
function requireMediaUrl(raw, max = 500) {
  return sanitizeHref(raw, max);
}
function sanitizeBlock(type, raw) {
  var _a, _b;
  const data = raw && typeof raw === "object" ? raw : {};
  if (!isCoreBlock(type)) {
    if (typeof raw === "object" && raw) {
      for (const key of ["href", "ctaHref", "url", "pdfUrl", "linkHref"]) {
        if (key in data && String((_a = data[key]) != null ? _a : "").trim()) {
          const link = requireHref(data[key], 500);
          if (!link.ok) return link;
          data[key] = link.href;
        }
      }
      if (Array.isArray(data.items)) {
        for (const row of data.items) {
          if (!row || typeof row !== "object") continue;
          const item = row;
          for (const key of ["href", "ctaHref", "url", "pdfUrl"]) {
            if (key in item && String((_b = item[key]) != null ? _b : "").trim()) {
              const link = requireHref(item[key], 500);
              if (!link.ok) return link;
              item[key] = link.href;
            }
          }
        }
      }
      return { ok: true, data };
    }
    return { ok: false, error: "Unknown block." };
  }
  switch (type) {
    case "hero": {
      const ctaHref = requireHref(data.ctaHref);
      if (!ctaHref.ok) return ctaHref;
      const imageUrl = requireMediaUrl(data.imageUrl);
      if (!imageUrl.ok) return imageUrl;
      return {
        ok: true,
        data: {
          eyebrow: text(data.eyebrow, 80),
          title: text(data.title, 160),
          body: text(data.body, 800),
          ctaLabel: text(data.ctaLabel, 40),
          ctaHref: ctaHref.href,
          imageUrl: imageUrl.href,
          imageAlt: text(data.imageAlt, 180)
        }
      };
    }
    case "features":
      return {
        ok: true,
        data: {
          title: text(data.title, 160),
          items: rows(data.items, (row) => ({ title: text(row.title, 80), body: text(row.body, 400) }))
        }
      };
    case "pricing": {
      const plans = [];
      for (const row of rows(data.plans, (plan) => plan)) {
        const ctaHref = requireHref(row.ctaHref);
        if (!ctaHref.ok) return ctaHref;
        plans.push({
          name: text(row.name, 60),
          price: text(row.price, 40),
          body: text(row.body, 400),
          ctaLabel: text(row.ctaLabel, 40),
          ctaHref: ctaHref.href
        });
      }
      return { ok: true, data: { title: text(data.title, 160), plans } };
    }
    case "faq":
      return {
        ok: true,
        data: {
          title: text(data.title, 160),
          items: rows(data.items, (row) => ({
            question: text(row.question, 180),
            answer: text(row.answer, 800)
          }))
        }
      };
    case "testimonials":
      return {
        ok: true,
        data: {
          title: text(data.title, 160),
          items: rows(data.items, (row) => ({
            quote: text(row.quote, 400),
            name: text(row.name, 80),
            role: text(row.role, 80)
          }))
        }
      };
    case "cta": {
      const href = requireHref(data.href);
      if (!href.ok) return href;
      return {
        ok: true,
        data: {
          title: text(data.title, 160),
          body: text(data.body, 400),
          label: text(data.label, 40),
          href: href.href
        }
      };
    }
    case "richText":
      return { ok: true, data: { title: text(data.title, 160), body: text(data.body, 8e3) } };
    case "form":
      return {
        ok: true,
        data: {
          title: text(data.title, 160),
          body: text(data.body, 400),
          mailto: text(data.mailto, 120),
          formKey: text(data.formKey, 40) || "contact"
        }
      };
    default:
      return { ok: false, error: "Unknown block." };
  }
}
function channel(hex) {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!match) return null;
  const n = parseInt(match[1], 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255].map((c) => {
    const x = c / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
}
function contrastRatio(foreground, background) {
  const fg = channel(foreground);
  const bg = channel(background);
  if (!fg || !bg) return null;
  const lum = (rgb) => 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  const hi = Math.max(lum(fg), lum(bg));
  const lo = Math.min(lum(fg), lum(bg));
  return (hi + 0.05) / (lo + 0.05);
}
function buyerWarnings(sections, theme) {
  const warnings = [];
  let heroes = 0;
  sections.forEach((section, index) => {
    if (!section.active) return;
    const data = section.data || {};
    if (section.sectionType === "hero") {
      heroes += 1;
      if (text(data.imageUrl) && !text(data.imageAlt)) {
        warnings.push({ level: "block", message: `Block ${index + 1}: add alt text for the hero image.` });
      }
    }
    if (section.sectionType === "features" || section.sectionType === "faq") {
      const items = Array.isArray(data.items) ? data.items : [];
      if (!items.length) warnings.push({ level: "warn", message: `Block ${index + 1}: add at least one item.` });
    }
  });
  if (heroes > 1) warnings.push({ level: "warn", message: "This page has more than one hero. Keep a single H1." });
  const ratio = contrastRatio((theme == null ? void 0 : theme.colorPrimary) || "", (theme == null ? void 0 : theme.colorSoft) || "");
  if (ratio != null && ratio < 4.5) {
    warnings.push({ level: "warn", message: "Primary and soft colors are low contrast. Check the theme panel." });
  }
  return warnings;
}
function hasBlockingWarning(warnings) {
  return warnings.some((row) => row.level === "block");
}

// src/programs.ts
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
function programModuleContract(id) {
  return PROGRAM_MODULE_CONTRACTS[id];
}

// src/catalog.ts
var HSKRG_CONTRACTS_VERSION = "1.0.0";
var MODULE_CATALOG_VERSION = "modules.v1";
var MODULE_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MODULE_SURFACES = ["website", "portal", "staff", "connect", "platform"];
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
var PAVILION = ["pavilion"];
var PAVILION_BR = ["pavilion", "businessrocket"];
var BR = ["businessrocket"];
var AF = ["auraflux"];
var RCG = ["rcg"];
var MODULE_DEFINITIONS = [
  ["site.home", "Public home", "website", PAVILION_BR, "Visitor home and primary landing"],
  ["site.marketing_pages", "Marketing pages", "website", PAVILION_BR, "About, team, contact, legal"],
  ["site.programs", "Programs catalog", "website", PAVILION, "Enrichment and class catalog", ["website", "staff"], void 0, PROGRAM_MODULE_CONTRACTS["site.programs"]],
  ["site.events", "Events", "website", PAVILION_BR, "Public events and staff Events", ["website", "staff"]],
  ["site.fundraising", "Fundraising page", "website", PAVILION, "Public fundraising goals and sponsorships", ["website", "staff"]],
  ["site.retail", "Online store", "commerce", PAVILION, "Catalog, cart, and checkout", ["website", "staff"], ["connect.square"]],
  ["site.membership_public", "Public plans / join", "website", PAVILION_BR, "Public plans and add-ons checkout entry"],
  ["site.signups", "Public sign-up sheets", "website", PAVILION_BR, "Participant sign-up pages", ["website"], ["staff.signups"]],
  ["site.surveys", "Public surveys", "website", PAVILION_BR, "Survey forms and results", ["website", "staff"]],
  ["site.donate", "Donate", "commerce", PAVILION, "Flexible donation checkout", ["website", "portal"], ["connect.square"]],
  ["site.p2p", "Peer-to-peer fundraising", "commerce", PAVILION, "Campaign and personal share pages", ["website", "portal", "staff"], ["site.donate"]],
  ["site.custom_pages", "Custom pages builder", "website", PAVILION_BR, "Section canvas custom pages", ["website", "staff"], ["staff.pages"]],
  ["site.blog", "Public blog", "website", PAVILION_BR, "Public blog index and posts", ["website", "staff"]],
  ["portal.family", "Member portal hub", "portal", PAVILION_BR, "Signed-in home for members"],
  ["portal.membership", "Portal plans & add-ons", "portal", PAVILION_BR, "Plans, add-ons, tiers, and renewals", ["portal", "staff"], ["portal.family"]],
  ["portal.messages", "Portal inbox", "portal", PAVILION_BR, "Member inbox messages", ["portal", "staff"], ["portal.family"]],
  ["portal.community", "Community feed", "portal", PAVILION_BR, "Group activity feed", ["portal", "staff"], ["portal.family"]],
  ["portal.raise", "Portal raise / share links", "portal", PAVILION, "Family peer-to-peer share links", ["portal"], ["site.p2p", "portal.family"]],
  ["portal.store_card", "Store card / prepaid", "portal", PAVILION, "Digital store card load and spend", ["portal"], ["connect.square", "portal.family"]],
  ["portal.programs", "Portal program enroll", "portal", PAVILION, "Enroll and schedule from family login", ["portal"], ["site.programs", "portal.family"], PROGRAM_MODULE_CONTRACTS["portal.programs"]],
  ["staff.membership", "Staff plans & add-ons", "staff", PAVILION_BR, "Manage plans, add-ons, and invites"],
  ["staff.members", "Staff members lookup", "staff", PAVILION_BR, "Account search and act-as"],
  ["staff.messages", "Staff messages", "staff", PAVILION_BR, "Send portal inbox notes"],
  ["staff.community", "Staff community moderate", "staff", PAVILION_BR, "Pin and hide community posts", ["staff"], ["portal.community"]],
  ["staff.events", "Staff events", "staff", PAVILION_BR, "Create and manage events"],
  ["staff.signups", "Staff sign-up sheets", "staff", PAVILION_BR, "Shift and slot sheets"],
  ["staff.programs", "Staff programs", "staff", PAVILION, "Class roster, attendance, and curriculum", ["staff"], void 0, PROGRAM_MODULE_CONTRACTS["staff.programs"]],
  ["staff.cms", "Staff CMS / site settings", "staff", PAVILION_BR, "Page copy, navigation, and site settings", ["staff", "website"]],
  ["staff.pages", "Staff page sections", "staff", PAVILION_BR, "Live section canvas and page list"],
  ["staff.brand", "Staff brand", "staff", ALL, "Logo, colors, and fonts"],
  ["staff.blog", "Staff blog editor", "staff", PAVILION_BR, "Create and publish public posts", ["staff", "website"], ["site.blog"]],
  ["staff.comms", "Staff comms calendar", "comms", PAVILION_BR, "Communications calendar and campaigns"],
  ["staff.newsletter", "Nurture sequences", "comms", PAVILION_BR, "Opt-in welcome and follow-up emails", ["staff"], ["connect.gmail"]],
  ["staff.retail", "Staff retail", "commerce", PAVILION, "Stock, pickups, and retail operations", ["staff"], ["site.retail"]],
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
  ["connect.legacyCms", "legacy CMS connector", "connect", PAVILION, "legacy CMS and members connector"],
  ["connect.square", "Square payments", "connect", PAVILION_BR, "Card checkout and point of sale"],
  ["connect.square_ach", "Square ACH", "connect", PAVILION_BR, "Bank account payment option", ["connect"], ["connect.square"]],
  ["connect.plaid", "Plaid bank sync", "connect", PAVILION_BR, "Bank feed for books"],
  ["connect.gmail", "Gmail send", "connect", ALL, "Workspace Gmail outreach"],
  ["connect.twilio", "Twilio SMS", "connect", PAVILION_BR, "SMS carrier"],
  ["platform.trial", "Shared-stack trial tenancy", "platform", PAVILION, "Host-to-organization trial tenancy"],
  ["platform.fleet", "Platform fleet console", "platform", PAVILION, "Owner console for tenants and health"],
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
  ([id, label, group, products, summary, surfaces, requires, contract]) => __spreadValues(__spreadValues({
    id,
    label,
    group,
    products: [...products],
    summary,
    surfaces: surfaces ? [...surfaces] : defaultSurfaces(group)
  }, requires ? { requires: [...requires] } : {}), contract ? { contract } : {})
);
var MODULE_GROUP_LABEL = {
  website: "Website",
  portal: "Portal",
  staff: "Staff",
  commerce: "Commerce",
  comms: "Communications",
  finance: "Finance",
  connect: "Connectors",
  platform: "Platform"
};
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
function isMarketplaceAppPreset(id) {
  return id.startsWith("flippa-");
}
var MODULE_PRESET_PAVILION_TRIAL = MODULE_PRESET_PAVILION_CUSTOMER;
var MODULE_PRESETS = [
  MODULE_PRESET_PAVILION_DEMO,
  MODULE_PRESET_PAVILION_CUSTOMER,
  MODULE_PRESET_DEDICATED_SCHOOL,
  MODULE_PRESET_BR_STARTER,
  MODULE_PRESET_AF_STARTER,
  ...FLIPPA_MARKETPLACE_PRESETS,
  ...LISTING_BASELINE_PRESETS
];
function brandPackForPreset(presetId, product) {
  const preset = MODULE_PRESETS.find(({ id }) => id === presetId);
  if (!(preset == null ? void 0 : preset.brandPackSlug)) return null;
  if (product && preset.product !== product) return null;
  return preset.brandPackSlug;
}
function modulesForProduct(product) {
  return MODULE_CATALOG.filter((module2) => module2.products.includes(product));
}
function moduleById(id) {
  return MODULE_CATALOG.find((module2) => module2.id === id);
}
function isModuleEnabled(enabled, id) {
  return enabled instanceof Set ? enabled.has(id) : enabled.includes(id);
}
function sanitizeEnabledModules(enabled) {
  var _a;
  const set = new Set(enabled);
  let changed = true;
  while (changed) {
    changed = false;
    for (const id of [...set]) {
      const definition = moduleById(id);
      if ((_a = definition == null ? void 0 : definition.requires) == null ? void 0 : _a.some((required) => !set.has(required))) {
        set.delete(id);
        changed = true;
      }
    }
  }
  return PRODUCT_MODULE_IDS.filter((id) => set.has(id));
}
function customerProvisionModules(enabled) {
  return sanitizeEnabledModules(enabled.filter((id) => !CUSTOMER_EXCLUDED_MODULES.includes(id)));
}

// src/marketing-entitlements.ts
var CUSTOMER_MARKETING_ENTITLEMENTS = {
  pavilion: {
    deliveryModel: "website-suite",
    brandLite: "included",
    fullMarketing: "paid-add-on"
  },
  businessrocket: {
    deliveryModel: "website-suite",
    brandLite: "included",
    fullMarketing: "paid-add-on"
  },
  auraflux: {
    deliveryModel: "video-workspace",
    brandLite: "none",
    fullMarketing: "paid-add-on"
  },
  // PLAT-577: RCG is a brand with its own Staff and no customer builds.
  rcg: {
    deliveryModel: "none",
    brandLite: "none",
    fullMarketing: "paid-add-on"
  }
};
function sellsCustomerBuilds(product) {
  return CUSTOMER_MARKETING_ENTITLEMENTS[product].deliveryModel !== "none";
}
function supportsCustomerWebsiteBuild(product) {
  return CUSTOMER_MARKETING_ENTITLEMENTS[product].deliveryModel === "website-suite";
}
function customerBrandLiteIncluded(product, _fullMarketingAddOn) {
  return CUSTOMER_MARKETING_ENTITLEMENTS[product].brandLite === "included";
}

// src/validation.ts
var ContractValidationError = class extends TypeError {
  constructor(contract, issues) {
    super(`${contract} validation failed: ${issues.map(({ path, message }) => `${path} ${message}`).join("; ")}`);
    this.name = "ContractValidationError";
    this.issues = issues;
  }
};
function safeParse(parser, value) {
  try {
    return { success: true, data: parser(value) };
  } catch (error) {
    if (error instanceof ContractValidationError) {
      return { success: false, issues: error.issues };
    }
    throw error;
  }
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// src/api.ts
var productSet = new Set(MODULE_PRODUCTS);
var moduleSet = new Set(PRODUCT_MODULE_IDS);
var groupSet = new Set(MODULE_GROUPS);
function issue(issues, path, message) {
  issues.push({ path, message });
}
function stringValue(record, key, issues, options = {}) {
  const value = record[key];
  if (value == null || value === "") {
    if (options.required) issue(issues, key, "is required");
    return void 0;
  }
  if (typeof value !== "string") {
    issue(issues, key, "must be a string");
    return void 0;
  }
  const normalized = value.trim();
  if (options.required && !normalized) issue(issues, key, "is required");
  if (options.min && normalized.length < options.min) {
    issue(issues, key, `must contain at least ${options.min} characters`);
  }
  return normalized;
}
function productValue(value, path, issues) {
  if (typeof value !== "string" || !productSet.has(value)) {
    issue(issues, path, `must be one of ${MODULE_PRODUCTS.join(", ")}`);
    return void 0;
  }
  return value;
}
function modulesValue(value, path, issues) {
  if (!Array.isArray(value)) {
    issue(issues, path, "must be an array");
    return [];
  }
  const modules = [];
  value.forEach((entry, index) => {
    if (typeof entry !== "string" || !moduleSet.has(entry)) {
      issue(issues, `${path}[${index}]`, "must be a known product module id");
    } else {
      modules.push(entry);
    }
  });
  return modules;
}
function parseProvisionRequest(value) {
  var _a;
  const issues = [];
  if (!isRecord(value)) {
    throw new ContractValidationError("ProvisionRequestPayload", [
      { path: "$", message: "must be an object" }
    ]);
  }
  const product = productValue(value.product, "product", issues);
  if (product && !sellsCustomerBuilds(product)) issue(issues, "product", `${product} has no customer builds`);
  const customerName = stringValue(value, "customerName", issues, { required: true });
  const adminEmail = stringValue(value, "adminEmail", issues, { required: true });
  const pitch = stringValue(value, "pitch", issues, { required: true, min: 12 });
  if (adminEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail)) {
    issue(issues, "adminEmail", "must be a valid email address");
  }
  const modules = modulesValue((_a = value.modules) != null ? _a : [], "modules", issues);
  const slug = stringValue(value, "slug", issues);
  const password = stringValue(value, "password", issues);
  const firstName = stringValue(value, "firstName", issues);
  const lastName = stringValue(value, "lastName", issues);
  const adminTitle = stringValue(value, "adminTitle", issues);
  const websiteUrl = stringValue(value, "websiteUrl", issues);
  const modulePresetId = stringValue(value, "modulePresetId", issues);
  const brandPack = stringValue(value, "brandPack", issues);
  if (brandPack && !/^[a-z0-9][a-z0-9-]{1,59}$/i.test(brandPack)) {
    issue(issues, "brandPack", "must be a brand pack slug");
  }
  if (value.deferWelcome != null && typeof value.deferWelcome !== "boolean") {
    issue(issues, "deferWelcome", "must be a boolean");
  }
  if (issues.length || !product || !customerName || !adminEmail || !pitch) {
    throw new ContractValidationError("ProvisionRequestPayload", issues);
  }
  return __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
    product,
    customerName,
    adminEmail: adminEmail.toLowerCase(),
    pitch,
    modules
  }, slug ? { slug } : {}), password ? { password } : {}), firstName ? { firstName } : {}), lastName ? { lastName } : {}), adminTitle ? { adminTitle } : {}), websiteUrl ? { websiteUrl } : {}), modulePresetId ? { modulePresetId } : {}), brandPack ? { brandPack: brandPack.toLowerCase() } : {}), value.deferWelcome === true ? { deferWelcome: true } : {});
}
function safeParseProvisionRequest(value) {
  return safeParse(parseProvisionRequest, value);
}
function parseBuildApiResponse(value) {
  const issues = [];
  if (!isRecord(value)) {
    throw new ContractValidationError("BuildApiResponse", [
      { path: "$", message: "must be an object" }
    ]);
  }
  if (value.ok !== true) issue(issues, "ok", "must be true");
  if (value.contractVersion !== HSKRG_CONTRACTS_VERSION) {
    issue(issues, "contractVersion", `must be ${HSKRG_CONTRACTS_VERSION}`);
  }
  if (value.catalogVersion !== MODULE_CATALOG_VERSION) {
    issue(issues, "catalogVersion", `must be ${MODULE_CATALOG_VERSION}`);
  }
  const product = productValue(value.product, "product", issues);
  const host = stringValue(value, "host", issues, { required: true });
  const channel2 = stringValue(value, "channel", issues, { required: true });
  if (value.surface !== "brand" && value.surface !== "customer") {
    issue(issues, "surface", "must be brand or customer");
  }
  const modules = modulesValue(value.modules, "modules", issues);
  if (!Array.isArray(value.catalog)) {
    issue(issues, "catalog", "must be an array");
  } else {
    value.catalog.forEach((entry, index) => {
      if (!isRecord(entry)) {
        issue(issues, `catalog[${index}]`, "must be an object");
        return;
      }
      if (!moduleSet.has(String(entry.id))) issue(issues, `catalog[${index}].id`, "is unknown");
      if (typeof entry.label !== "string") issue(issues, `catalog[${index}].label`, "must be a string");
      if (!groupSet.has(String(entry.group))) issue(issues, `catalog[${index}].group`, "is unknown");
    });
  }
  if (issues.length || !product || !host || !channel2) {
    throw new ContractValidationError("BuildApiResponse", issues);
  }
  return value;
}
function safeParseBuildApiResponse(value) {
  return safeParse(parseBuildApiResponse, value);
}

// src/blog-cluster.ts
var BLOG_CLUSTER_MIN_POSTS = 4;
var BLOG_CLUSTER_MAX_POSTS = 6;
function blogClusterLinkPlan(total) {
  const links = [];
  for (let position = 2; position <= total; position++) {
    links.push({ from: position, to: 1, kind: "up" });
    if (position < total) links.push({ from: position, to: position + 1, kind: "across" });
    links.push({ from: 1, to: position, kind: "down" });
  }
  return links;
}
function blogPostClusterRef(cluster, position) {
  const post = cluster.posts.find((p) => p.position === position);
  return post ? { clusterId: cluster.id, theme: cluster.theme, role: post.role, position, total: cluster.posts.length } : void 0;
}
function blogClusterLabel(ref) {
  return `Theme: ${ref.theme} \xB7 ${ref.role === "hub" ? "Hub" : `Spoke ${ref.position - 1}`} (${ref.position} of ${ref.total})`;
}
function preferClusterSiblings(posts, current, limit) {
  var _a;
  const others = posts.filter((p) => p.slug !== current.slug);
  const id = (_a = current.cluster) == null ? void 0 : _a.clusterId;
  const siblings = id ? others.filter((p) => {
    var _a2;
    return ((_a2 = p.cluster) == null ? void 0 : _a2.clusterId) === id;
  }).sort((a, b) => a.cluster.position - b.cluster.position) : [];
  return [...siblings, ...others.filter((p) => !siblings.includes(p))].slice(0, Math.max(0, limit));
}

// src/social-post.ts
var SOCIAL_POST_CONTRACT_VERSION = "social-post.v1";
var SOCIAL_VISUAL_TYPES = ["image", "carousel", "infographic", "video", "gif"];
var SOCIAL_ASPECT_RATIOS = ["1:1", "4:5", "9:16", "16:9", "1.91:1", "4:3"];
var SOCIAL_VIDEO_SCENE_SOURCES = [
  "canva_asset",
  "portal_clip",
  "ai_gallery",
  "site_ui"
];
var SOCIAL_VIDEO_CAMERA_MOTIONS = ["zoom-in", "pan-left", "static-ui"];
var SOCIAL_VIDEO_TRANSITIONS = [
  "smoothleft",
  "wiperight",
  "slideup",
  "fade",
  "concat"
];
var SOCIAL_VIDEO_SHORTS_SCENE_MIN = 8;
var SOCIAL_VIDEO_SHORTS_SCENE_MAX = 12;
var SOCIAL_VIDEO_SHORTS_DURATION_MIN = 2.5;
var SOCIAL_VIDEO_SHORTS_DURATION_MAX = 4.2;
var SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS = 12;
var SOCIAL_HOOK_MAX = 120;
var SOCIAL_HASHTAGS_MIN = 3;
var SOCIAL_HASHTAGS_MAX = 5;
var SOCIAL_HASHTAG_LIMITS = {
  instagram: { min: 3, max: 5 },
  facebook: { min: 1, max: 3 },
  linkedin: { min: 3, max: 5 },
  tiktok: { min: 3, max: 5 },
  youtube: { min: 3, max: 5 },
  google_business: { min: 0, max: 0 }
};
function socialHashtagLimits(channel2) {
  const n = String(channel2 || "").trim().toLowerCase();
  if (SOCIAL_HASHTAG_LIMITS[n]) return SOCIAL_HASHTAG_LIMITS[n];
  if (n.includes("google")) return SOCIAL_HASHTAG_LIMITS.google_business;
  for (const key of ["instagram", "facebook", "linkedin", "tiktok", "youtube"]) if (n.includes(key)) return SOCIAL_HASHTAG_LIMITS[key];
  return { min: SOCIAL_HASHTAGS_MIN, max: SOCIAL_HASHTAGS_MAX };
}
var WEAK_CTA_PATTERNS = [
  /what do you think/i,
  /hope this helps/i,
  /let us know in the comments/i,
  /\bto learn more\b/i,
  /^\s*learn more\.?\s*$/i,
  /\bvisit (our|the) (site|website)\b/i,
  /\bcheck (us|it) out\b/i,
  /\b(discover|explore)\b/i,
  /\bfind out more\b/i
];
var DASH = /[\u2013\u2014]/;
function validateSocialPostDraft(draft, opts = {}) {
  const problems = [];
  const need = (field, value) => {
    if (typeof value !== "string" || !value.trim()) problems.push({ field, message: "required" });
  };
  need("hook", draft.hook);
  need("body", draft.body);
  need("cta", draft.cta);
  if (draft.hook && draft.hook.trim().length > SOCIAL_HOOK_MAX) {
    problems.push({ field: "hook", message: `over ${SOCIAL_HOOK_MAX} characters` });
  }
  if (draft.cta && WEAK_CTA_PATTERNS.some((p) => p.test(draft.cta))) {
    problems.push({ field: "cta", message: "weak call to action; ask for one specific action" });
  }
  const v = draft.visual;
  if (!v) {
    problems.push({ field: "visual", message: "required" });
  } else {
    if (!SOCIAL_VISUAL_TYPES.includes(v.type)) problems.push({ field: "visual.type", message: "unknown type" });
    if (!SOCIAL_ASPECT_RATIOS.includes(v.aspectRatio)) {
      problems.push({ field: "visual.aspectRatio", message: "unknown aspect ratio" });
    }
    need("visual.concept", v.concept);
    need("visual.overlayText", v.overlayText);
    need("visual.imagePrompt", v.imagePrompt);
    if (v.type === "video") {
      need("visual.videoPrompt", v.videoPrompt);
      if (!v.storyboard) problems.push({ field: "visual.storyboard", message: "required for video" });
      else if (v.storyboard.beats) {
        problems.push(
          ...validateSocialVideoBeatSheet(v.storyboard.beats, v.aspectRatio).map((p) => ({
            field: `visual.storyboard.beats.${p.field}`,
            message: p.message
          }))
        );
      }
    }
  }
  const tags = Array.isArray(draft.hashtags) ? draft.hashtags : [];
  const range = opts.channel ? socialHashtagLimits(opts.channel) : { min: SOCIAL_HASHTAGS_MIN, max: SOCIAL_HASHTAGS_MAX };
  if (tags.length < range.min || tags.length > range.max) {
    problems.push({ field: "hashtags", message: `need ${range.min} to ${range.max}` });
  }
  if (tags.some((t) => !/^#[\p{L}\p{N}_]+$/u.test(t))) {
    problems.push({ field: "hashtags", message: "each must be # plus letters or numbers, no spaces" });
  }
  const text3 = [draft.hook, draft.body, draft.cta, v == null ? void 0 : v.overlayText].filter(Boolean).join("\n");
  if (DASH.test(text3)) problems.push({ field: "copy", message: "no em or en dashes" });
  return problems;
}
function validateSocialVideoBeatSheet(beats, aspectRatio = "9:16") {
  var _a, _b, _c, _d;
  const problems = [];
  const scenes = Array.isArray(beats == null ? void 0 : beats.scenes) ? beats.scenes : [];
  if (!scenes.length) {
    problems.push({ field: "scenes", message: "required" });
    return problems;
  }
  const isShorts = aspectRatio === "9:16";
  if (isShorts) {
    if (scenes.length < SOCIAL_VIDEO_SHORTS_SCENE_MIN || scenes.length > SOCIAL_VIDEO_SHORTS_SCENE_MAX) {
      problems.push({
        field: "scenes",
        message: `need ${SOCIAL_VIDEO_SHORTS_SCENE_MIN} to ${SOCIAL_VIDEO_SHORTS_SCENE_MAX} scenes for Shorts`
      });
    }
  }
  let portalRun = 0;
  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    const prefix = `scenes[${i}]`;
    if (!SOCIAL_VIDEO_SCENE_SOURCES.includes(scene.source)) {
      problems.push({ field: `${prefix}.source`, message: "unknown source" });
    }
    if (!SOCIAL_VIDEO_CAMERA_MOTIONS.includes(scene.cameraMotion)) {
      problems.push({ field: `${prefix}.cameraMotion`, message: "unknown camera motion" });
    }
    if (!SOCIAL_VIDEO_TRANSITIONS.includes(scene.transitionIn)) {
      problems.push({ field: `${prefix}.transitionIn`, message: "unknown transition" });
    }
    if (!Number.isFinite(scene.duration) || scene.duration <= 0) {
      problems.push({ field: `${prefix}.duration`, message: "must be a positive number" });
    } else if (isShorts) {
      if (scene.duration < SOCIAL_VIDEO_SHORTS_DURATION_MIN || scene.duration > SOCIAL_VIDEO_SHORTS_DURATION_MAX) {
        problems.push({
          field: `${prefix}.duration`,
          message: `Shorts scenes must be ${SOCIAL_VIDEO_SHORTS_DURATION_MIN} to ${SOCIAL_VIDEO_SHORTS_DURATION_MAX}s`
        });
      }
    }
    if (scene.source === "portal_clip" && !((_a = scene.portalRoute) == null ? void 0 : _a.trim()) && !((_b = scene.assetId) == null ? void 0 : _b.trim())) {
      problems.push({ field: `${prefix}`, message: "portal_clip needs portalRoute or assetId" });
    }
    if (scene.source !== "portal_clip" && !((_c = scene.assetId) == null ? void 0 : _c.trim()) && !((_d = scene.portalRoute) == null ? void 0 : _d.trim())) {
    }
    if (i > 0 && scenes[i - 1].source === scene.source) {
      problems.push({
        field: `${prefix}.source`,
        message: "never place two assets of the same source back-to-back"
      });
    }
    if (scene.source === "portal_clip") {
      portalRun += scene.duration;
      if (portalRun > SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS + 1e-6) {
        problems.push({
          field: `${prefix}.duration`,
          message: `portal_clip run exceeds ${SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS}s without B-roll`
        });
      }
    } else {
      portalRun = 0;
    }
  }
  return problems;
}
function composeSocialPostText(draft) {
  return [draft.hook, draft.body, draft.cta, draft.hashtags.join(" ")].map((part) => part.trim()).filter(Boolean).join("\n\n");
}

// src/blog-draft.ts
var BLOG_DRAFT_CONTRACT_VERSION = "blog-draft.v1";
var BLOG_PILLARS = [
  {
    id: "strategic-leadership",
    name: "Strategic Leadership & Stack Audits",
    audience: "Board chairs, treasurers, tool consolidation",
    focus: "Tech audits, financial continuity, Square merchant setups, eliminating tool sprawl.",
    keywords: ["PTO tech stack audit", "booster club treasurer handoff", "school non-profit merchant setup"]
  },
  {
    id: "parent-experience",
    name: "Parent Experience & Conversion",
    audience: "Enrolled families, volunteer chairs",
    focus: "Reducing app fatigue, mobile checkout optimization, family portals, shift signup conversion.",
    keywords: ["school parent app fatigue", "PTO mobile volunteer signup", "family portal user experience"]
  },
  {
    id: "regional-authority",
    name: "Regional & District Authority",
    audience: "Hyper-local PTOs and regional groups",
    focus: "District-specific compliance, regional community standards, localized multi-school coordination.",
    keywords: ["Fairfax County PTO technology guidelines", "regional booster club management"]
  },
  {
    id: "tactical-how-to",
    name: "Tactical How-To & Action Checklists",
    audience: "Incoming committee chairs",
    focus: "Step-by-step administrative guides, June officer handoff workflows, roster migration.",
    keywords: ["fall PTO dues checklist", "June PTO officer handoff guide", "migrating spreadsheets to portal"]
  }
];
function isBlogPillarId(value) {
  return typeof value === "string" && BLOG_PILLARS.some((pillar) => pillar.id === value);
}
function productRequiresBlogPillar(product) {
  return product === "pavilion";
}
function blogPillarsForProduct(product) {
  return productRequiresBlogPillar(product) ? BLOG_PILLARS : [];
}
var BLOG_TITLE_MAX = 60;
var BLOG_TITLE_BENEFIT_PATTERN = /\b(how|guide to|checklist|playbook|step by step|turn|turns|turning|simplify|simplifies|simplifying|streamline|streamlines|build|builds|building|grow|grows|growing|boost|boosts|fix|fixes|fixing|run|runs|running|manage|manages|managing|migrat\w+|move|moves|moving|switch|switches|get|gets|getting|start|starts|starting|stop|stops|cut|cuts|fill|fills|filling|win|wins|save|saves|saving|plan|plans|planning|launch|set up|setup|organize|organizes|recruit|recruits|keep|keeps|keeping|make|makes|making|create|creates|ditch|replace|replaces|bring|brings|sell|sells|book|books|booking|raise|raises|collect|collects|track|tracks|end|ends|eliminate|eliminates|eliminating|reduce|reduces|reducing|avoid|avoids|avoiding|without)\b/i;
function blogTitlePromisesBenefit(title) {
  return BLOG_TITLE_BENEFIT_PATTERN.test(title.trim());
}
var BLOG_TITLE_BENEFIT_VERBS = ["Simplify", "Build", "Streamline", "Migrate"];
var BRIEF_IMPERATIVES = [
  "show",
  "demo",
  "demonstrate",
  "showcase",
  "teach",
  "highlight",
  "explain",
  "illustrate",
  "emphasize",
  "emphasise",
  "discuss",
  "describe",
  "educate"
];
var BRIEF_PAIN_LEADS = ["worrying", "struggling", "dealing", "inconvenient"];
var BRIEF_LEAD_RE = new RegExp(`^(?:${[...BRIEF_IMPERATIVES, ...BRIEF_PAIN_LEADS].join("|")})\\b`, "i");
var BENEFIT_VERB_RE = new RegExp(`^(?:${BLOG_TITLE_BENEFIT_VERBS.join("|")})\\b`);
var SENTENCE_BREAK_RE = /[.!?]\s+\S/;
var ABBREVIATION_RE = /\b(?:vs|etc|inc|ltd|co|no|st|mr|mrs|dr|e\.g|i\.e)\.(?=\s)/gi;
var TITLE_MINOR_WORDS = /* @__PURE__ */ new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "but",
  "nor",
  "for",
  "of",
  "in",
  "on",
  "at",
  "to",
  "by",
  "with",
  "from",
  "as",
  "vs",
  "via",
  "per",
  "is",
  "are",
  "your",
  "you",
  "my",
  "our",
  "it",
  "its"
]);
var BLOG_TARGET_QUERY_MAX_WORDS = 12;
function withoutAbbreviations(text3) {
  return text3.replace(ABBREVIATION_RE, (m) => m.replace(".", ""));
}
function blogTargetPhraseBriefProblem(phrase) {
  const text3 = phrase.replace(/\s+/g, " ").trim();
  if (!text3) return null;
  if (/[.]$/.test(text3)) return "the phrase ends with a period, so it is a sentence from a brief, not a search query";
  if (SENTENCE_BREAK_RE.test(withoutAbbreviations(text3))) return "the phrase has a sentence break, so it is a brief, not a search query";
  if (BRIEF_LEAD_RE.test(text3)) {
    return `the phrase starts with "${text3.split(" ")[0]}", a content idea or pain point from a brief, not a search query`;
  }
  if (text3.split(" ").length > BLOG_TARGET_QUERY_MAX_WORDS) {
    return `the phrase is over ${BLOG_TARGET_QUERY_MAX_WORDS} words, so it is a sentence, not a search query`;
  }
  return null;
}
function tidyBlogTitle(title) {
  return title.replace(/\s+/g, " ").trim().replace(/[.\s]+$/g, "");
}
function wordsOf(title) {
  return title.split(/\s+/).filter(Boolean);
}
function inconsistentTitleCase(title) {
  const words = wordsOf(title).slice(1);
  const kind = (raw) => {
    const w = raw.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
    if (w.length < 2 || TITLE_MINOR_WORDS.has(w.toLowerCase())) return "skip";
    if (w === w.toUpperCase()) return "skip";
    if (/^[A-Z]/.test(w)) return "cap";
    return /^[a-z]/.test(w) ? "low" : "skip";
  };
  const kinds = words.map(kind).filter((k) => k !== "skip");
  const firstCap = kinds.indexOf("cap");
  const lastCap = kinds.lastIndexOf("cap");
  if (firstCap === -1 || kinds.filter((k) => k === "cap").length < 3) return false;
  return kinds.slice(firstCap, lastCap + 1).includes("low");
}
function blogTitleReadsProblems(title) {
  const text3 = title.replace(/\s+/g, " ").trim();
  if (!text3) return [];
  const problems = [];
  const first = wordsOf(text3);
  if (BENEFIT_VERB_RE.test(text3) && first.length > 1) {
    const next = first[1].replace(/^[^A-Za-z]+/, "");
    if (/^[a-z]/.test(next) || BRIEF_LEAD_RE.test(next)) {
      problems.push(`"${first[0]} ${first[1]}" glues a verb onto a fragment (${/^[a-z]/.test(next) ? "a lowercase phrase" : "an imperative or pain point from a brief"})`);
    }
  }
  if (/\.$/.test(text3)) problems.push("the title ends with a period");
  if (SENTENCE_BREAK_RE.test(withoutAbbreviations(text3))) problems.push("the title has a sentence break in the middle");
  if (inconsistentTitleCase(text3)) problems.push("the title mixes Title Case and lowercase words");
  return problems;
}
function blogTitleBenefitVerb(title) {
  var _a;
  const first = title.trim().split(/\s+/)[0] || "";
  return (_a = BLOG_TITLE_BENEFIT_VERBS.find((v) => v.toLowerCase() === first.toLowerCase())) != null ? _a : null;
}
function blogTitleRepeatsVerbPattern(title, recentTitles) {
  const verb = blogTitleBenefitVerb(title);
  if (!verb) return null;
  const same = recentTitles.slice(0, 5).filter((t) => blogTitleBenefitVerb(t) === verb).length;
  return same > 1 ? verb : null;
}
var BLOG_TARGET_QUERY_MAX = BLOG_TITLE_MAX;
function fitBlogTargetQuery(phrase, maxLen = BLOG_TARGET_QUERY_MAX) {
  const clean = phrase.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const clipped = clean.slice(0, maxLen + 1);
  const at = clipped.lastIndexOf(" ");
  const shortened = (at > 12 ? clipped.slice(0, at) : clean.slice(0, maxLen)).trim();
  return shortened.replace(/[,:;.-]+$/g, "").trim() || clean.slice(0, maxLen).trim();
}
var BLOG_SEO_DESCRIPTION_MIN = 120;
var BLOG_SEO_DESCRIPTION_MAX = 155;
var BLOG_ANSWER_MAX_WORDS = 150;
var BLOG_SECTIONS_MIN = 5;
var BLOG_SECTIONS_MAX = 8;
var BLOG_CONCLUSION_HEADING = "Conclusion and next steps";
var BLOG_FAQ_MIN = 4;
var BLOG_FAQ_MAX = 5;
var BLOG_WORDS_MIN = 1200;
var BLOG_WORDS_MAX = 2500;
var BLOG_QUERY_REPEAT_MIN = 3;
var BLOG_QUERY_REPEAT_MAX = 4;
var BLOG_INTERNAL_LINKS_MIN = 3;
var BLOG_INTERNAL_LINKS_SHORT_MAX = 5;
var BLOG_INTERNAL_LINKS_LONG_MAX = 8;
var BLOG_INTERNAL_LINKS_MAX = 10;
var BLOG_INTERNAL_LINKS_LONG_WORDS = 1e3;
var BLOG_INTERNAL_LINKS_EXTRA_LONG_WORDS = 2e3;
function blogInternalLinksMax(wordCount) {
  if (wordCount > BLOG_INTERNAL_LINKS_EXTRA_LONG_WORDS) return BLOG_INTERNAL_LINKS_MAX;
  if (wordCount > BLOG_INTERNAL_LINKS_LONG_WORDS) return BLOG_INTERNAL_LINKS_LONG_MAX;
  return BLOG_INTERNAL_LINKS_SHORT_MAX;
}
var BLOG_EXTERNAL_LINKS_MIN = 2;
var BLOG_EXTERNAL_LINKS_MAX = 3;
var DASH2 = /[\u2013\u2014]/;
function countWords(text3) {
  return text3.trim() ? text3.trim().split(/\s+/).length : 0;
}
function blogLinkHosts(ctx) {
  const hosts = /* @__PURE__ */ new Set();
  for (const host of (ctx == null ? void 0 : ctx.siteHosts) || []) hosts.add(host.replace(/^www\./, "").toLowerCase());
  for (const url of (ctx == null ? void 0 : ctx.offerUrls) || []) {
    try {
      hosts.add(new URL(url).hostname.replace(/^www\./, "").toLowerCase());
    } catch (e) {
    }
  }
  return hosts;
}
function blogLinkPath(href, hosts) {
  if (href.startsWith("/")) return href.split(/[?#]/)[0];
  try {
    const url = new URL(href);
    if (!hosts.has(url.hostname.replace(/^www\./, "").toLowerCase())) return null;
    return url.pathname;
  } catch (e) {
    return null;
  }
}
function normalizeBlogPath(path) {
  if (!path) return path;
  const trimmed = path.split(/[?#]/)[0];
  if (trimmed.length > 1 && /\/+$/.test(trimmed)) return trimmed.replace(/\/+$/, "") || "/";
  return trimmed;
}
function blogOfferPaths(ctx) {
  const paths = [];
  for (const url of (ctx == null ? void 0 : ctx.offerUrls) || []) {
    if (url.startsWith("/")) paths.push(normalizeBlogPath(url));
    else {
      try {
        paths.push(normalizeBlogPath(new URL(url).pathname));
      } catch (e) {
      }
    }
  }
  return paths.filter(Boolean);
}
function pathMatchesOffer(path, offer) {
  const p = normalizeBlogPath(path);
  const o = normalizeBlogPath(offer);
  if (o === "/") return p === "/";
  return p === o || p.startsWith(`${o}/`);
}
function isBlogInternalTarget(href, ctx) {
  const path = blogLinkPath(href, blogLinkHosts(ctx));
  if (!path) return false;
  const normalized = normalizeBlogPath(path);
  if (normalized === "/blog" || normalized.startsWith("/blog/")) return true;
  const offers = blogOfferPaths(ctx);
  if (offers.length) return offers.some((offer) => pathMatchesOffer(normalized, offer));
  return pathMatchesOffer(normalized, "/pricing") || pathMatchesOffer(normalized, "/product") || pathMatchesOffer(normalized, "/solutions/pto-pta");
}
function validateBlogPostDraft(draft, ctx) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const problems = [];
  const need = (field, value) => {
    if (typeof value !== "string" || !value.trim()) problems.push({ field, message: "required" });
  };
  need("title", draft.title);
  need("seoDescription", draft.seoDescription);
  need("excerpt", draft.excerpt);
  need("category", draft.category);
  need("targetQuery", draft.targetQuery);
  need("answer", draft.answer);
  need("cta.text", (_a = draft.cta) == null ? void 0 : _a.text);
  need("cta.url", (_b = draft.cta) == null ? void 0 : _b.url);
  if (draft.title && draft.title.trim().length > BLOG_TITLE_MAX) {
    problems.push({ field: "title", message: `over ${BLOG_TITLE_MAX} characters` });
  }
  if (draft.title && /^(why choose|best |top \d+|is )\b/i.test(draft.title.trim())) {
    problems.push({ field: "title", message: "do not start with Why choose, Best, Top, or Is" });
  }
  if (draft.title && /\balternative\b/i.test(draft.title)) {
    problems.push({ field: "title", message: "state the benefit; do not use a formulaic Alternative title" });
  }
  if (draft.title && ((_c = draft.targetQuery) == null ? void 0 : _c.trim()) && !draft.title.toLowerCase().includes(draft.targetQuery.trim().toLowerCase())) {
    problems.push({ field: "title", message: "title must contain the primary search phrase" });
  }
  if (draft.title && !blogTitlePromisesBenefit(draft.title)) {
    problems.push({
      field: "title",
      message: "title must promise a clear, action-oriented benefit (lead with the outcome or a verb like Simplify, Build, or Migrate)"
    });
  }
  for (const why of blogTitleReadsProblems(draft.title || "")) {
    problems.push({ field: "title", message: `title must read as natural English: ${why}` });
  }
  if (draft.pillar !== void 0 && !isBlogPillarId(draft.pillar)) {
    problems.push({ field: "pillar", message: "assign exactly one content pillar" });
  }
  const desc = ((_d = draft.seoDescription) == null ? void 0 : _d.trim()) || "";
  if (desc && (desc.length < BLOG_SEO_DESCRIPTION_MIN || desc.length > BLOG_SEO_DESCRIPTION_MAX)) {
    problems.push({
      field: "seoDescription",
      message: `${BLOG_SEO_DESCRIPTION_MIN} to ${BLOG_SEO_DESCRIPTION_MAX} characters`
    });
  }
  if (draft.answer && countWords(draft.answer) > BLOG_ANSWER_MAX_WORDS) {
    problems.push({ field: "answer", message: `answer the query in ${BLOG_ANSWER_MAX_WORDS} words or fewer` });
  }
  if (draft.answer && /^#(?!#)[ \t]+\S/.test(draft.answer.trimStart())) {
    problems.push({ field: "body", message: "body must not start with an H1 heading; the title is the H1" });
  }
  const sections = Array.isArray(draft.sections) ? draft.sections : [];
  if (sections.length < BLOG_SECTIONS_MIN || sections.length > BLOG_SECTIONS_MAX) {
    problems.push({ field: "sections", message: `need ${BLOG_SECTIONS_MIN} to ${BLOG_SECTIONS_MAX}` });
  }
  sections.forEach((s, i) => {
    need(`sections[${i}].heading`, s == null ? void 0 : s.heading);
    need(`sections[${i}].body`, s == null ? void 0 : s.body);
  });
  if (sections.some((s) => {
    var _a2;
    return (_a2 = s == null ? void 0 : s.heading) == null ? void 0 : _a2.trim().endsWith("?");
  })) {
    problems.push({ field: "sections", message: "headings state the solution; do not phrase them as questions" });
  }
  const bodies = sections.map((s) => (s == null ? void 0 : s.body) || "").join("\n");
  const conclusion = ((_f = (_e = sections[sections.length - 1]) == null ? void 0 : _e.heading) == null ? void 0 : _f.trim()) || "";
  if (sections.length >= BLOG_SECTIONS_MIN && !/^\s*>\s+\S/m.test(bodies)) {
    problems.push({ field: "sections", message: "one section needs a blockquote" });
  }
  if (sections.length >= BLOG_SECTIONS_MIN && conclusion.toLowerCase() !== BLOG_CONCLUSION_HEADING.toLowerCase()) {
    problems.push({ field: "sections", message: `last heading is ${BLOG_CONCLUSION_HEADING}` });
  }
  const faq = Array.isArray(draft.faq) ? draft.faq : [];
  if (faq.length < BLOG_FAQ_MIN || faq.length > BLOG_FAQ_MAX) {
    problems.push({ field: "faq", message: `need ${BLOG_FAQ_MIN} to ${BLOG_FAQ_MAX}` });
  }
  faq.forEach((f, i) => {
    need(`faq[${i}].question`, f == null ? void 0 : f.question);
    need(`faq[${i}].answer`, f == null ? void 0 : f.answer);
  });
  if (((_g = draft.cta) == null ? void 0 : _g.text) && WEAK_CTA_PATTERNS.some((p) => p.test(draft.cta.text))) {
    problems.push({ field: "cta.text", message: "weak call to action; ask for one specific action" });
  }
  if (((_h = draft.cta) == null ? void 0 : _h.url) && !/^https:\/\//.test(draft.cta.url.trim())) {
    problems.push({ field: "cta.url", message: "must be an https URL" });
  }
  const body = blogBodyText(draft);
  const words = countWords(body);
  if (words < BLOG_WORDS_MIN || words > BLOG_WORDS_MAX) {
    problems.push({ field: "body", message: `${BLOG_WORDS_MIN} to ${BLOG_WORDS_MAX} words (has ${words})` });
  }
  if ((_i = draft.targetQuery) == null ? void 0 : _i.trim()) {
    const phrase = draft.targetQuery.trim().toLowerCase();
    if (!draft.answer.toLowerCase().includes(phrase)) {
      problems.push({ field: "answer", message: "use the primary search phrase in the introduction" });
    }
    if (!(draft.seoDescription || "").toLowerCase().includes(phrase)) {
      problems.push({ field: "seoDescription", message: "use the primary search phrase in the search snippet" });
    }
  }
  const all = [draft.title, draft.seoDescription, draft.excerpt, body, (_j = draft.cta) == null ? void 0 : _j.text].filter(Boolean).join("\n");
  if (DASH2.test(all)) problems.push({ field: "copy", message: "no em or en dashes" });
  const linked = [...sections, ...faq].map((part) => ("body" in part ? part.body : part.answer) || "").join("\n");
  const hrefs = [...linked.replace(/!\[[^\]]*\]\([^)\s]+\)/g, "").matchAll(/\]\(([^)\s]+)\)/g)].map((match) => match[1]);
  const ctaUrl = ((_l = (_k = draft.cta) == null ? void 0 : _k.url) == null ? void 0 : _l.trim()) || "";
  const ownHosts = blogLinkHosts(ctx);
  const ctaPath = ctaUrl ? normalizeBlogPath(blogLinkPath(ctaUrl, ownHosts) || "") : null;
  const internal = hrefs.filter((href) => {
    if (href === ctaUrl) return false;
    const path = blogLinkPath(href, ownHosts);
    if (ctaPath && path && normalizeBlogPath(path) === ctaPath) return false;
    return isBlogInternalTarget(href, ctx);
  });
  const external = hrefs.filter((href) => {
    if (!href.startsWith("https://") || href === ctaUrl) return false;
    try {
      return !ownHosts.has(new URL(href).hostname.replace(/^www\./, "").toLowerCase());
    } catch (e) {
      return false;
    }
  });
  const internalMax = blogInternalLinksMax(words);
  if (internal.length < BLOG_INTERNAL_LINKS_MIN || internal.length > internalMax) {
    problems.push({
      field: "links",
      message: `link ${BLOG_INTERNAL_LINKS_MIN} to ${internalMax} pages on this site (offer pages or other posts) for a ${words}-word post (has ${internal.length})`
    });
  }
  if (external.length < BLOG_EXTERNAL_LINKS_MIN || external.length > BLOG_EXTERNAL_LINKS_MAX) {
    problems.push({
      field: "links",
      message: `cite ${BLOG_EXTERNAL_LINKS_MIN} to ${BLOG_EXTERNAL_LINKS_MAX} outside sources (has ${external.length})`
    });
  }
  return problems;
}
function blogBodyText(draft) {
  return [
    draft.answer,
    ...(draft.sections || []).flatMap((s) => [s == null ? void 0 : s.heading, s == null ? void 0 : s.body]),
    ...(draft.faq || []).flatMap((f) => [f == null ? void 0 : f.question, f == null ? void 0 : f.answer])
  ].filter((part) => typeof part === "string" && Boolean(part.trim())).join("\n");
}
function stripLeadingBlogH1(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const first = lines.findIndex((line) => line.trim());
  if (first === -1 || !/^#(?!#)[ \t]+\S/.test(lines[first].trim())) return markdown;
  lines.splice(first, 1);
  return lines.join("\n").replace(/^\n+/, "");
}
function composeBlogMarkdown(draft) {
  const parts = [stripLeadingBlogH1(draft.answer.trim())];
  for (const s of draft.sections) parts.push(`## ${s.heading.trim()}`, s.body.trim());
  if (draft.faq.length) {
    parts.push("## Frequently asked questions");
    for (const f of draft.faq) parts.push(`### ${f.question.trim()}`, f.answer.trim());
  }
  parts.push(`**[${draft.cta.text.trim()}](${draft.cta.url.trim()})**`);
  return parts.join("\n\n");
}
var escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var inlineHtml = (s) => escapeHtml(s.trim()).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
function blockHtml(body) {
  const out = [];
  for (const chunk of body.trim().split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    let para = [];
    let items = [];
    const flush = () => {
      if (para.length) out.push(`<p>${para.map(inlineHtml).join(" ")}</p>`);
      if (items.length) out.push(`<ul>${items.map((i) => `<li>${inlineHtml(i)}</li>`).join("")}</ul>`);
      para = [];
      items = [];
    };
    for (const line of lines) {
      const bullet = /^[-*]\s+(.*)$/.exec(line);
      if (bullet) {
        if (para.length) flush();
        items.push(bullet[1]);
      } else {
        if (items.length) flush();
        para.push(line);
      }
    }
    flush();
  }
  return out.join("\n");
}
function composeBlogHtml(draft) {
  const parts = [`<p>${inlineHtml(stripLeadingBlogH1(draft.answer))}</p>`];
  for (const s of draft.sections) parts.push(`<h2>${inlineHtml(s.heading)}</h2>`, blockHtml(s.body));
  if (draft.faq.length) {
    parts.push("<h2>Frequently asked questions</h2>");
    for (const f of draft.faq) parts.push(`<h3>${inlineHtml(f.question)}</h3>`, blockHtml(f.answer));
  }
  parts.push(`<p><strong><a href="${escapeHtml(draft.cta.url.trim())}">${inlineHtml(draft.cta.text)}</a></strong></p>`);
  return parts.join("\n");
}
function blogReadingMinutes(draft) {
  return Math.max(2, Math.round(countWords(blogBodyText(draft)) / 220));
}
function blogFaqJsonLd(faq) {
  const items = faq.filter((f) => {
    var _a, _b;
    return ((_a = f.question) == null ? void 0 : _a.trim()) && ((_b = f.answer) == null ? void 0 : _b.trim());
  });
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: f.answer.trim() }
    }))
  };
}

// src/client-orgs.ts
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
  return __spreadProps(__spreadValues({}, p), {
    id: cleanId(p.id),
    aliases: (p.aliases || []).map(cleanId).filter(Boolean),
    aliasFragments: (p.aliasFragments || []).map(cleanId).filter(Boolean),
    bufferWorkspaces: (p.bufferWorkspaces || []).map(cleanId).filter(Boolean)
  });
}
function configureClientOrgs(config) {
  const s = store();
  const previous = { orgs: [...s.config.orgs], reservedDomainRoots: [...s.config.reservedDomainRoots] };
  s.config = {
    orgs: (config.orgs || []).map(cleanProfile).filter((p) => p.id),
    reservedDomainRoots: (config.reservedDomainRoots || []).map(cleanId).filter(Boolean)
  };
  for (const listener of s.listeners) listener();
  return previous;
}
function configuredClientOrgs() {
  return store().config.orgs;
}
function configuredReservedDomainRoots() {
  return store().config.reservedDomainRoots;
}
function onClientOrgsChange(listener) {
  store().listeners.add(listener);
}
function resolveClientOrgs(clients) {
  return clients ? clients.map(cleanProfile) : configuredClientOrgs();
}
function findClientOrg(workspaceId, clients) {
  var _a, _b;
  const id = cleanId(String(workspaceId || ""));
  if (!id) return null;
  const list = resolveClientOrgs(clients);
  for (const p of list) {
    if (p.id === id || ((_a = p.aliases) == null ? void 0 : _a.includes(id))) return p;
  }
  for (const p of list) {
    if ((_b = p.aliasFragments) == null ? void 0 : _b.some((frag) => id.includes(frag))) return p;
  }
  return null;
}

// src/customer-crm.ts
var CUSTOMER_CRM_CONTRACT_VERSION = "customer-crm.v1";
var CUSTOMER_LIFECYCLE_STAGES = ["lead", "onboarding", "active", "churned"];
var CUSTOMER_LIFECYCLE_LABELS = {
  lead: "Lead",
  onboarding: "Onboarding",
  active: "Active",
  churned: "Churned"
};
var STAFF_CUSTOMER_CRM_SCHEMA_SQL = `
create table if not exists staff_customer_crm (
  customer_key text primary key,
  lifecycle_stage text not null default 'lead'
    check (lifecycle_stage in ('lead', 'onboarding', 'active', 'churned')),
  mrr_cents integer,
  primary_contact_phone text not null default '',
  next_action_date date,
  next_action_note text not null default '',
  activity_notes jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);
`;
function isCustomerLifecycleStage(value) {
  return typeof value === "string" && CUSTOMER_LIFECYCLE_STAGES.includes(value);
}
function lifecycleFromProvisioningStatus(status) {
  const raw = String(status || "").trim().toLowerCase();
  if (!raw) return "lead";
  if (raw === "churned" || raw === "cancelled" || raw === "canceled" || raw === "closed" || raw === "inactive") {
    return "churned";
  }
  if (raw === "active" || raw === "live" || raw === "production") return "active";
  if (raw === "onboarding" || raw === "trial" || raw === "locked" || raw === "building" || raw === "provisioning" || raw === "signed_off" || raw === "domain" || raw === "welcomed" || raw === "built" || raw === "needs_review") {
    return "onboarding";
  }
  if (raw === "demo" || raw === "platform") return "active";
  if (raw === "lead" || raw === "prospect" || raw === "inquiry") return "lead";
  return "lead";
}
function resolveCustomerLifecycle(input) {
  if (input.crmLifecycle === "churned") return "churned";
  const planish = String(input.plan || "").trim();
  if (planish) return lifecycleFromProvisioningStatus(planish);
  const badge = String(input.badge || "").trim().toLowerCase();
  if (badge === "active" || badge === "onboarding" || badge === "trial" || badge === "locked" || badge === "lead" || badge === "demo" || badge === "platform" || badge === "churned") {
    return lifecycleFromProvisioningStatus(badge);
  }
  if (isCustomerLifecycleStage(input.crmLifecycle)) return input.crmLifecycle;
  return "lead";
}
function emptyCustomerCrm(customerKey) {
  return {
    customerKey,
    lifecycleStage: "lead",
    mrrCents: null,
    primaryContactPhone: "",
    nextActionDate: null,
    nextActionNote: "",
    activityNotes: [],
    updatedAt: (/* @__PURE__ */ new Date(0)).toISOString()
  };
}
function parseCustomerCrmNotes(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const row of raw) {
    if (!row || typeof row !== "object") continue;
    const r = row;
    const id = String(r.id || "").trim();
    const at = String(r.at || "").trim();
    const text3 = String(r.text || "").trim();
    if (!id || !at || !text3) continue;
    out.push({ id, at, text: text3.slice(0, 2e3) });
  }
  return out;
}
function normalizeCustomerCrmPatch(body) {
  const patch = {};
  if (body.lifecycleStage !== void 0) {
    const stage = String(body.lifecycleStage || "");
    if (isCustomerLifecycleStage(stage)) patch.lifecycleStage = stage;
  }
  if (body.mrrCents !== void 0) {
    if (body.mrrCents === null || body.mrrCents === "") patch.mrrCents = null;
    else {
      const n = Math.round(Number(body.mrrCents));
      patch.mrrCents = Number.isFinite(n) && n >= 0 ? n : null;
    }
  }
  if (body.mrr !== void 0 && body.mrrCents === void 0) {
    if (body.mrr === null || body.mrr === "") patch.mrrCents = null;
    else {
      const dollars = Number(body.mrr);
      patch.mrrCents = Number.isFinite(dollars) && dollars >= 0 ? Math.round(dollars * 100) : null;
    }
  }
  if (body.primaryContactPhone !== void 0) {
    patch.primaryContactPhone = String(body.primaryContactPhone || "").trim().slice(0, 64);
  }
  if (body.nextActionDate !== void 0) {
    const d = body.nextActionDate === null || body.nextActionDate === "" ? null : String(body.nextActionDate).trim().slice(0, 10);
    patch.nextActionDate = d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null;
  }
  if (body.nextActionNote !== void 0) {
    patch.nextActionNote = String(body.nextActionNote || "").trim().slice(0, 500);
  }
  return patch;
}
function prependCrmNote(notes, text3, id = `n_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`) {
  const cleaned = text3.trim().slice(0, 2e3);
  if (!cleaned) return notes;
  return [{ id, at: (/* @__PURE__ */ new Date()).toISOString(), text: cleaned }, ...notes].slice(0, 100);
}

// src/fleet-slice.ts
var TOP_KEYS = /* @__PURE__ */ new Set([
  "orgId",
  "label",
  "traffic",
  "optInsYesterday",
  "salesYesterday",
  "adsLeads",
  "adsLeadsNote",
  "adsLeadsWeek7",
  "adsMetrics",
  "internal",
  "external",
  "social",
  "blog",
  "outboundSequences",
  "adsDetail",
  "nurtureSequences",
  "metaOrganic",
  "socialDesk",
  "deskHealth",
  "errors",
  "youtubeSubscribers",
  "crmLeadsYesterday"
]);
var TRAFFIC_KEYS = [
  "clicks",
  "impressions",
  "sessions",
  "note",
  "clicksWindow",
  "impressionsWindow",
  "sessionsWindow",
  "windowLabel",
  "ga4PropertyId",
  "pullDate",
  "gscPullDate",
  "ga4PullDate",
  "siteSessions",
  "siteKeyEvents",
  "aiSessions",
  "aiKeyEvents"
];
var TRAFFIC_OPTIONAL_NUM = ["siteSessions", "siteKeyEvents", "aiSessions", "aiKeyEvents"];
var INTERNAL_NUM = ["blogPosts", "socialPosts", "blogPostsWeek7", "socialPostsWeek7", "seoBriefsWeek7", "seoFixesWeek7", "seoBriefs", "seoFixes", "outboundEmails", "outboundCalls"];
var EXTERNAL_NUM = ["top10Keywords", "referringDomains", "healthOpen"];
var BLOCK_KEYS = [
  "social",
  "blog",
  "outboundSequences",
  "adsDetail",
  "nurtureSequences",
  "metaOrganic",
  "socialDesk"
];
function isObj(v) {
  return !!v && typeof v === "object" && !Array.isArray(v);
}
function isNum(v) {
  return typeof v === "number" && Number.isFinite(v);
}
function parseOrgDigest(raw) {
  var _a, _b;
  const dropped = [];
  if (!isObj(raw)) return { digest: null, droppedFields: ["<root>"] };
  if (!raw.orgId || !raw.label) return { digest: null, droppedFields: ["orgId/label"] };
  for (const k of Object.keys(raw)) if (!TOP_KEYS.has(k)) dropped.push(k);
  const num2 = (path, v) => {
    if (v == null) return null;
    if (isNum(v)) return v;
    dropped.push(path);
    return null;
  };
  const str2 = (path, v) => {
    if (v == null) return void 0;
    if (typeof v === "string") return v;
    dropped.push(path);
    return void 0;
  };
  const strNull = (path, v) => {
    var _a2;
    return (_a2 = str2(path, v)) != null ? _a2 : null;
  };
  const strArr = (path, v) => {
    if (v == null) return [];
    if (Array.isArray(v) && v.every((x) => typeof x === "string")) return v;
    dropped.push(path);
    return [];
  };
  const section = (path, v) => {
    if (v == null) return {};
    if (isObj(v)) return v;
    dropped.push(path);
    return {};
  };
  const t = section("traffic", raw.traffic);
  for (const k of Object.keys(t)) if (!TRAFFIC_KEYS.includes(k)) dropped.push(`traffic.${k}`);
  const gscPullDate = strNull("traffic.gscPullDate", t.gscPullDate);
  const ga4PullDate = strNull("traffic.ga4PullDate", t.ga4PullDate);
  const pullDate = (_b = (_a = strNull("traffic.pullDate", t.pullDate)) != null ? _a : gscPullDate) != null ? _b : ga4PullDate;
  const sales = section("salesYesterday", raw.salesYesterday);
  const am = raw.adsMetrics == null ? null : section("adsMetrics", raw.adsMetrics);
  const internal = section("internal", raw.internal);
  const external = section("external", raw.external);
  const digest = {
    orgId: String(raw.orgId),
    label: String(raw.label),
    traffic: {
      clicks: num2("traffic.clicks", t.clicks),
      impressions: num2("traffic.impressions", t.impressions),
      sessions: num2("traffic.sessions", t.sessions),
      note: str2("traffic.note", t.note),
      clicksWindow: str2("traffic.clicksWindow", t.clicksWindow),
      impressionsWindow: str2("traffic.impressionsWindow", t.impressionsWindow),
      sessionsWindow: str2("traffic.sessionsWindow", t.sessionsWindow),
      windowLabel: str2("traffic.windowLabel", t.windowLabel),
      ga4PropertyId: strNull("traffic.ga4PropertyId", t.ga4PropertyId),
      pullDate,
      gscPullDate,
      ga4PullDate
    },
    optInsYesterday: num2("optInsYesterday", raw.optInsYesterday),
    salesYesterday: { count: num2("salesYesterday.count", sales.count), note: str2("salesYesterday.note", sales.note) },
    adsLeads: num2("adsLeads", raw.adsLeads),
    adsLeadsNote: str2("adsLeadsNote", raw.adsLeadsNote),
    adsMetrics: am ? {
      spend: num2("adsMetrics.spend", am.spend),
      clicks: num2("adsMetrics.clicks", am.clicks),
      conversions: num2("adsMetrics.conversions", am.conversions),
      note: str2("adsMetrics.note", am.note)
    } : null,
    internal: {
      blogPosts: num2("internal.blogPosts", internal.blogPosts),
      socialPosts: num2("internal.socialPosts", internal.socialPosts),
      seoBriefs: num2("internal.seoBriefs", internal.seoBriefs),
      seoFixes: num2("internal.seoFixes", internal.seoFixes),
      outboundEmails: num2("internal.outboundEmails", internal.outboundEmails),
      outboundCalls: num2("internal.outboundCalls", internal.outboundCalls),
      notes: strArr("internal.notes", internal.notes)
    },
    external: {
      top10Keywords: num2("external.top10Keywords", external.top10Keywords),
      referringDomains: num2("external.referringDomains", external.referringDomains),
      healthOpen: num2("external.healthOpen", external.healthOpen),
      notes: strArr("external.notes", external.notes)
    },
    errors: strArr("errors", raw.errors)
  };
  for (const k of TRAFFIC_OPTIONAL_NUM) if (t[k] !== void 0) digest.traffic[k] = num2(`traffic.${k}`, t[k]);
  if (raw.youtubeSubscribers !== void 0) digest.youtubeSubscribers = num2("youtubeSubscribers", raw.youtubeSubscribers);
  if (raw.crmLeadsYesterday !== void 0) digest.crmLeadsYesterday = num2("crmLeadsYesterday", raw.crmLeadsYesterday);
  if (raw.adsLeadsWeek7 !== void 0) digest.adsLeadsWeek7 = num2("adsLeadsWeek7", raw.adsLeadsWeek7);
  if (internal.blogPostsWeek7 !== void 0) digest.internal.blogPostsWeek7 = num2("internal.blogPostsWeek7", internal.blogPostsWeek7);
  if (internal.socialPostsWeek7 !== void 0) digest.internal.socialPostsWeek7 = num2("internal.socialPostsWeek7", internal.socialPostsWeek7);
  if (internal.seoBriefsWeek7 !== void 0) digest.internal.seoBriefsWeek7 = num2("internal.seoBriefsWeek7", internal.seoBriefsWeek7);
  if (internal.seoFixesWeek7 !== void 0) digest.internal.seoFixesWeek7 = num2("internal.seoFixesWeek7", internal.seoFixesWeek7);
  for (const k of Object.keys(internal)) if (![...INTERNAL_NUM, "notes"].includes(k)) dropped.push(`internal.${k}`);
  for (const k of Object.keys(external)) if (![...EXTERNAL_NUM, "notes"].includes(k)) dropped.push(`external.${k}`);
  const out = digest;
  for (const k of BLOCK_KEYS) {
    const v = raw[k];
    if (v == null) out[k] = null;
    else if (isObj(v)) out[k] = v;
    else {
      dropped.push(k);
      out[k] = null;
    }
  }
  if (Array.isArray(raw.deskHealth)) digest.deskHealth = raw.deskHealth;
  else {
    if (raw.deskHealth != null) dropped.push("deskHealth");
    digest.deskHealth = null;
  }
  return { digest, droppedFields: dropped };
}
var DAY_COUNT_FIELDS = [
  { path: "internal.blogPosts", metricId: "seo.posts_published", weekPath: "internal.blogPostsWeek7", weekMetricId: "seo.posts_published_week7" },
  { path: "internal.socialPosts", metricId: "social.posts_published", weekPath: "internal.socialPostsWeek7", weekMetricId: "social.posts_published_week7" },
  { path: "internal.seoBriefs", metricId: "seo.keyword_briefs", weekPath: "internal.seoBriefsWeek7", weekMetricId: "seo.keyword_briefs_week7" },
  { path: "internal.seoFixes", metricId: "seo.fixes_applied", weekPath: "internal.seoFixesWeek7", weekMetricId: "seo.fixes_applied_week7" },
  { path: "adsLeads", metricId: "ads.leads", weekPath: "adsLeadsWeek7", weekMetricId: "ads.leads_week7" }
];
var FLATTEN_MAP = [
  ["traffic.clicks", "seo.organic_clicks"],
  ["traffic.impressions", "seo.organic_impressions"],
  ["traffic.sessions", "seo.organic_sessions"],
  ["traffic.siteSessions", "seo.sessions"],
  ["traffic.siteKeyEvents", "seo.key_events"],
  ["traffic.aiSessions", "seo.ai_sessions"],
  ["traffic.aiKeyEvents", "seo.ai_key_events"],
  ["optInsYesterday", "funnel.opt_ins"],
  ["salesYesterday.count", "sales.orders"],
  ["adsLeads", "ads.leads"],
  ["adsMetrics.spend", "ads.spend"],
  ["adsMetrics.clicks", "ads.clicks"],
  ["adsMetrics.conversions", "ads.conversions"],
  ["internal.blogPosts", "seo.posts_published"],
  ["internal.socialPosts", "social.posts_published"],
  // PLAT-823: the 7-day totals the brands used to put in the two day fields above.
  ["internal.blogPostsWeek7", "seo.posts_published_week7"],
  ["internal.socialPostsWeek7", "social.posts_published_week7"],
  ["internal.seoBriefsWeek7", "seo.keyword_briefs_week7"],
  ["internal.seoFixesWeek7", "seo.fixes_applied_week7"],
  ["adsLeadsWeek7", "ads.leads_week7"],
  ["internal.seoBriefs", "seo.keyword_briefs"],
  ["internal.seoFixes", "seo.fixes_applied"],
  ["internal.outboundEmails", "outbound.emails_sent"],
  ["internal.outboundCalls", "outbound.calls_made"],
  ["external.top10Keywords", "seo.top10_keywords"],
  ["external.referringDomains", "seo.referring_domains"],
  ["external.healthOpen", "seo.health_open"],
  ["blog.pageviewsYesterday", "blog.pageviews_day"],
  ["blog.pageviewsWeek7", "blog.pageviews_week7"],
  ["blog.usersYesterday", "blog.users_day"],
  ["blog.usersWeek7", "blog.users_week7"],
  ["blog.avgEngagementSec", "blog.avg_engagement_sec"],
  ["blog.engagementRate", "blog.engagement_rate"],
  ["blog.scroll90Pct", "blog.scroll90_pct"],
  ["blog.ctaClicks", "blog.cta_clicks"],
  ["blog.conversions", "blog.conversions"],
  ["blog.gscBlog.clicks", "blog.gsc_clicks"],
  ["blog.gscBlog.impressions", "blog.gsc_impressions"],
  ["blog.gscBlog.avgPosition", "blog.gsc_avg_position"],
  ["blog.postsPublishedYesterday", "blog.posts_published_day"],
  ["outboundSequences.targetPerWeekday", "outbound.target_per_weekday"],
  ["outboundSequences.sentYesterday", "outbound.sent_day"],
  ["outboundSequences.sentWeek7", "outbound.sent_week7"],
  ["adsDetail.spendToday", "ads.spend"],
  ["adsDetail.dailyBudget", "ads.daily_budget"],
  ["adsDetail.pacingPct", "ads.pacing_pct"],
  ["adsDetail.impressions", "ads.impressions"],
  ["adsDetail.clicks", "ads.clicks"],
  ["adsDetail.ctr", "ads.ctr"],
  ["adsDetail.cpc", "ads.cpc"],
  ["adsDetail.cpm", "ads.cpm"],
  ["adsDetail.conversions", "ads.conversions"],
  ["adsDetail.conversionRate", "ads.conversion_rate"],
  ["adsDetail.cpa", "ads.cpa"],
  ["adsDetail.conversionValue", "ads.conversion_value"],
  ["adsDetail.roas", "ads.roas"],
  ["adsDetail.frequency", "ads.frequency"],
  ["adsDetail.reach", "ads.reach"],
  ["adsDetail.spendWeek7", "ads.spend_week7"],
  ["adsDetail.clicksWeek7", "ads.clicks_week7"],
  ["adsDetail.conversionsWeek7", "ads.conversions_week7"],
  ["adsDetail.metaSpend7", "ads.meta_spend_week7"],
  ["adsDetail.metaClicks7", "ads.meta_clicks_week7"],
  ["adsDetail.metaLeads7", "ads.meta_leads_week7"],
  ["nurtureSequences.newOptInsYesterday", "funnel.opt_ins"],
  ["nurtureSequences.sendsYesterday", "nurture.sends_day"],
  ["nurtureSequences.deliveryRate", "nurture.delivery_rate"],
  ["nurtureSequences.hardBounces", "nurture.hard_bounces"],
  ["nurtureSequences.softBounces", "nurture.soft_bounces"],
  ["nurtureSequences.uniqueOpens", "nurture.unique_opens"],
  ["nurtureSequences.openRate", "nurture.open_rate"],
  ["nurtureSequences.uniqueClicks", "nurture.unique_clicks"],
  ["nurtureSequences.ctr", "nurture.ctr"],
  ["nurtureSequences.ctor", "nurture.ctor"],
  ["nurtureSequences.emailConversions", "nurture.conversions"],
  ["nurtureSequences.emailConversionRate", "nurture.conversion_rate"],
  ["nurtureSequences.attributedRevenue", "nurture.attributed_revenue"],
  ["nurtureSequences.revenuePerRecipient", "nurture.revenue_per_recipient"],
  ["nurtureSequences.medianOptInToConversionHours", "nurture.median_optin_to_conversion_hours"],
  ["nurtureSequences.unsubscribeRate", "nurture.unsubscribe_rate"],
  ["nurtureSequences.spamComplaintRate", "nurture.spam_complaint_rate"],
  ["nurtureSequences.week7.sends", "nurture.sends_week7"],
  ["nurtureSequences.week7.opens", "nurture.opens_week7"],
  ["nurtureSequences.week7.clicks", "nurture.clicks_week7"],
  ["nurtureSequences.week7.optIns", "funnel.opt_ins_week7"],
  ["metaOrganic.pageViews7", "meta.page_views_week7"],
  ["metaOrganic.pageUnique7", "meta.page_unique_week7"],
  ["metaOrganic.pageEngagements7", "meta.page_engagements_week7"],
  ["metaOrganic.pageViewsPrior", "meta.page_views_prior"],
  ["metaOrganic.pageUniquePrior", "meta.page_unique_prior"],
  ["metaOrganic.pageEngagementsPrior", "meta.page_engagements_prior"],
  ["metaOrganic.igReach7", "meta.ig_reach_week7"],
  ["metaOrganic.igReachPrior", "meta.ig_reach_prior"],
  ["metaOrganic.igMedia", "meta.ig_media"],
  ["metaOrganic.igEngagement", "meta.ig_engagement"],
  ["socialDesk.scheduled", "social_desk.scheduled"],
  ["socialDesk.drafts", "social_desk.drafts"],
  ["socialDesk.publishedYesterday", "social_desk.published_day"],
  ["socialDesk.next7", "social_desk.next7"],
  ["socialDesk.openSlots", "social_desk.open_slots"],
  ["socialDesk.awaitingOk", "social_desk.awaiting_ok"],
  ["socialDesk.failed", "social_desk.failed"],
  // PLAT-570
  ["youtubeSubscribers", "youtube.subscribers"],
  ["crmLeadsYesterday", "crm.leads_day"]
];
function digestValue(d, path) {
  let cur = d;
  for (const key of path.split(".")) {
    if (cur == null || typeof cur !== "object") return void 0;
    cur = cur[key];
  }
  return typeof cur === "number" || cur === null ? cur : void 0;
}
function dayCountContractProblems(digest, expected) {
  const problems = [];
  for (const field of DAY_COUNT_FIELDS) {
    const want = expected[field.path];
    if (!want) continue;
    const day = digestValue(digest, field.path);
    const week = digestValue(digest, field.weekPath);
    if (day !== want.daily) {
      problems.push(`${field.path} (${field.metricId}, window day) is ${String(day)} but yesterday's real count is ${String(want.daily)}`);
    }
    if (want.daily !== want.week7 && day === want.week7 && want.week7 != null) {
      problems.push(`${field.path} carries the 7-day total ${want.week7} in a day field`);
    }
    if (week !== want.week7) {
      problems.push(`${field.weekPath} (${field.weekMetricId}) is ${String(week)} but the 7-day count is ${String(want.week7)}`);
    }
  }
  return problems;
}
function flattenFieldMap() {
  return FLATTEN_MAP;
}
var YOUTUBE_ROW_MAP = [
  ["yesterday", "views", "youtube.views_day"],
  ["yesterday", "minutesWatched", "youtube.watch_minutes_day"],
  ["week7", "views", "youtube.views_week7"],
  // PLAT-570 (S13 part 2): likes, comments, shares and 7-day watch time from the same row.
  ["yesterday", "likes", "youtube.likes_day"],
  ["yesterday", "comments", "youtube.comments_day"],
  ["yesterday", "shares", "youtube.shares_day"],
  ["week7", "minutesWatched", "youtube.watch_minutes_week7"]
];
function pick(root, path) {
  let cur = root;
  for (const seg of path.split(".")) {
    if (!isObj(cur)) return void 0;
    cur = cur[seg];
  }
  return cur;
}
function flattenDigest(d, day) {
  const byId = /* @__PURE__ */ new Map();
  for (const [path, metricId] of FLATTEN_MAP) {
    const v = pick(d, path);
    if (v === void 0) continue;
    const value = isNum(v) ? v : null;
    const prev = byId.get(metricId);
    if (prev && (prev.value !== null || value === null)) continue;
    byId.set(metricId, { orgId: d.orgId, metricId, day, value });
  }
  const platforms = isObj(d.social) && Array.isArray(d.social.platforms) ? d.social.platforms : [];
  const yt = platforms.find((p) => isObj(p) && p.platform === "youtube" && p.connected === true);
  if (yt) {
    for (const [window, key, metricId] of YOUTUBE_ROW_MAP) {
      const bucket = isObj(yt[window]) ? yt[window] : {};
      if (!(key in bucket)) continue;
      const v = bucket[key];
      byId.set(metricId, { orgId: d.orgId, metricId, day, value: isNum(v) ? v : null });
    }
  }
  return [...byId.values()];
}

// src/metrics.ts
var GSC_STALE_DAYS = 4;
var GA4_STALE_DAYS = 2;
var ADS_STALE_DAYS = 2;
var GBP_STALE_DAYS = 7;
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
  // PLAT-823: the 7-day totals brands used to send in the day fields of the same names.
  "seo.posts_published_week7": def("Blog posts published (7d)", "count", "up", "seo", "internal", null, "week7"),
  "social.posts_published_week7": def("Social posts published (7d)", "count", "up", "social", "internal", null, "week7"),
  "seo.keyword_briefs_week7": def("Keyword briefs (7d)", "count", "up", "seo", "internal", null, "week7"),
  "seo.fixes_applied_week7": def("SEO fixes applied (7d)", "count", "up", "seo", "internal", null, "week7"),
  "ads.leads_week7": def("Ads leads (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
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
var METRICS = __spreadValues(__spreadValues({}, KPI_METRICS), EXTRA_METRICS);
var METRIC_IDS = Object.keys(METRICS);
function isMetricId(v) {
  return typeof v === "string" && Object.prototype.hasOwnProperty.call(METRICS, v);
}

// src/fleet-slice-series.ts
var FLEET_SLICE_SERIES_DEFAULT_DAYS = 7;
var FLEET_SLICE_SERIES_MAX_DAYS = 31;
var FLEET_SLICE_SERIES_MAX_ROWS = 5e4;
function clampDays(n) {
  if (!Number.isFinite(n)) return FLEET_SLICE_SERIES_DEFAULT_DAYS;
  return Math.min(FLEET_SLICE_SERIES_MAX_DAYS, Math.max(1, Math.trunc(n)));
}
function fleetSliceSeriesQuery(days = FLEET_SLICE_SERIES_DEFAULT_DAYS) {
  return `series=1&grain=client&days=${clampDays(days)}`;
}
function parseFleetSliceSeriesRequest(sp) {
  if (sp.get("series") !== "1" || sp.get("grain") !== "client") return null;
  const raw = sp.get("days");
  return { grain: "client", days: raw == null || raw === "" ? FLEET_SLICE_SERIES_DEFAULT_DAYS : clampDays(Number(raw)) };
}
var YMD = /^\d{4}-\d{2}-\d{2}$/;
var TENANT_ID = /^[a-z0-9][a-z0-9_-]{0,63}$/;
function validYmd(v) {
  if (!YMD.test(v)) return false;
  const d = /* @__PURE__ */ new Date(`${v}T00:00:00Z`);
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === v;
}
function fleetSliceSeriesWindow(to, days = FLEET_SLICE_SERIES_DEFAULT_DAYS) {
  if (!validYmd(to)) throw new Error(`fleetSliceSeriesWindow: invalid day ${to}`);
  const from = new Date(Date.parse(`${to}T00:00:00Z`) - (clampDays(days) - 1) * 864e5).toISOString().slice(0, 10);
  return { from, to };
}
var MAX_REASONS = 20;
function parseFleetSliceSeries(raw, opts) {
  var _a;
  if (!Array.isArray(raw)) return { reported: false, rows: [], droppedCount: 0, dropped: [] };
  const allowed = new Set(opts.brandIds.map((b) => b.trim().toLowerCase()));
  const maxRows = (_a = opts.maxRows) != null ? _a : FLEET_SLICE_SERIES_MAX_ROWS;
  const rows2 = [];
  const seen = /* @__PURE__ */ new Set();
  const dropped = [];
  let droppedCount = 0;
  const drop = (i, why) => {
    droppedCount++;
    if (dropped.length < MAX_REASONS) dropped.push(`rows[${i}].${why}`);
  };
  raw.forEach((r, i) => {
    if (!r || typeof r !== "object" || Array.isArray(r)) return drop(i, "<row>: not an object");
    const o = r;
    const brandId = typeof o.brandId === "string" ? o.brandId.trim().toLowerCase() : "";
    const clientId = typeof o.clientId === "string" ? o.clientId.trim().toLowerCase() : "";
    const day = typeof o.day === "string" ? o.day.trim() : "";
    if (!allowed.has(brandId)) return drop(i, "brandId: not a brand this slice reports for");
    if (clientId === "") return drop(i, "clientId: required (brand-level facts come from the digest)");
    if (!TENANT_ID.test(clientId)) return drop(i, "clientId: invalid id");
    if (!validYmd(day) || day < opts.from || day > opts.to) return drop(i, "day: outside the requested window");
    if (!isMetricId(o.metricId)) return drop(i, "metricId: not in the metric registry");
    const v = o.value;
    if (!(v === null || typeof v === "number" && Number.isFinite(v))) return drop(i, "value: not a finite number or null");
    const key = `${brandId}\0${clientId}\0${day}\0${o.metricId}`;
    if (seen.has(key)) return drop(i, "<row>: duplicate (brand, client, day, metric)");
    if (rows2.length >= maxRows) return drop(i, "<row>: over the row limit");
    seen.add(key);
    rows2.push({ brandId, clientId, day, metricId: o.metricId, value: v });
  });
  return { reported: true, rows: rows2, droppedCount, dropped };
}

// src/house-style.ts
var MARKETING_HOUSE_STYLE_VERSION = "marketing-house-style.v1";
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
function houseStyleSystemBlock(extra = []) {
  return [...HOUSE_STYLE_SYSTEM_LINES, ...extra].join(" ");
}
var BANNED_RE = new RegExp(
  `\\b(${BANNED_MARKETING_PHRASES.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi"
);
function cleanMarketingCopy(text3, max = 8e3) {
  return String(text3 || "").replace(/[\u2013\u2014]/g, "-").replace(/\s*[\u2013\u2014]\s*/g, ", ").replace(BANNED_RE, "").replace(/\bIn today's fast-paced world[,.]?\s*/gi, "").replace(/[ \t]{2,}/g, " ").trim().slice(0, max);
}

// src/managed-app.ts
var MANAGED_HOSTING_SETTING_KEY = "managed_hosting";
var MANAGED_APP_RETAINER_FEATURES = [
  "hosting_uptime",
  "product_updates",
  "backup_restore",
  "connector_triage",
  "light_content_ops"
];
var MANAGED_APP_RETAINER_LABELS = {
  hosting_uptime: "Hosting and uptime on HSKRG Vercel / Neon accounts",
  product_updates: "Product ships land on the buyer org without a code handoff",
  backup_restore: "Org Neon / CMS backup and restore playbook",
  connector_triage: "Square, Gmail, and Plaid reconnect and webhook triage",
  light_content_ops: "Optional hours for page copy, season rollover, signup sheets, newsletter send after approve"
};
var FLIPPA_SCHOOL_CLAIM_TIERS = {
  hard: [
    "Visitor marketing site (home, programs, events, membership, fundraising, custom pages)",
    "Family member portal (household, students, enroll links, membership status)",
    "Client Staff: Programs, Events, Sign-up sheets, Volunteers, Memberships, Members, Messages",
    "Client Staff CMS: Pages, Brand, Nav, FAQ, Board, Site settings, Blog",
    "Better Auth Staff and member login (no legacy CMS Members)",
    "Neon CMS and Neon CRM (no legacy CMS Collections)"
  ],
  soft: [
    "Retail store and POS (after Square OAuth)",
    "Payments and refunds (after Square OAuth)",
    "Newsletter send (after Gmail connect)",
    "Budget and bank sync (after Plaid connect)"
  ],
  never: [
    "The original school customer's live domain or live school roster",
    "legacy CMS, legacy CMS Members, legacy CMS Stores, or legacy CMS Events",
    "HSKRG / Pavilion brand domains or monorepo source",
    "Brand Staff SEO / SMM / Ads fleet (sell separately)",
    "connect.legacyCms or platform.fleet modules"
  ]
};
function parseManagedHostingFlag(raw) {
  if (raw === true || raw === 1) return true;
  const s = String(raw != null ? raw : "").trim().toLowerCase();
  return s === "1" || s === "true" || s === "yes" || s === "on";
}

// src/outbound.ts
var OUTBOUND_CONTRACT_VERSION = "outbound.v1";
var OUTBOUND_REPLY_CLASSES = [
  "interested",
  "not_now",
  "not_interested",
  "out_of_office",
  "unsubscribe",
  "bounce",
  "reply"
];
var OUTBOUND_RAMP = { startPerDay: 5, stepPerDay: 3, maxPerMailbox: 50 };
var OUTBOUND_BRAND_DOMAINS = ["onpavilion.com", "businessrocket.ai", "auraflux.co", "hskrg.com"];
var OUTBOUND_BRAND_DAILY_CAP = 50;
var OUTBOUND_STAGGER_WINDOWS = [
  { label: "morning", startHour: 8, endHour: 11 },
  { label: "midday", startHour: 11, endHour: 14 },
  { label: "afternoon", startHour: 14, endHour: 17 }
];
var OUTBOUND_REQUIRED_DNS = ["mx", "spf", "dkim", "dmarc"];
function emailDomain(email) {
  var _a;
  return ((_a = email.split("@")[1]) != null ? _a : "").trim().toLowerCase();
}
function isBrandDomainEmail(email) {
  return OUTBOUND_BRAND_DOMAINS.includes(emailDomain(email));
}
function mailboxCapLimit(email) {
  return isBrandDomainEmail(email) ? OUTBOUND_BRAND_DAILY_CAP : OUTBOUND_RAMP.maxPerMailbox;
}
function clampMailboxDailyCap(email, requested) {
  const n = Number.isFinite(requested) ? Math.floor(requested) : OUTBOUND_BRAND_DAILY_CAP;
  return Math.max(1, Math.min(mailboxCapLimit(email), n));
}
var DEFAULT_SEND_WINDOW = {
  timezone: "America/New_York",
  startHour: 9,
  endHour: 17,
  days: [1, 2, 3, 4, 5]
};
function hashSeed(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function spin(text3, seed) {
  let n = 0;
  return text3.replace(new RegExp("(?<!\\{)\\{(?!\\{)([^{}]*\\|[^{}]*)\\}(?!\\})", "g"), (_m, body) => {
    var _a;
    const options = body.split("|");
    const pick2 = (_a = options[hashSeed(`${seed}:${n++}`) % options.length]) != null ? _a : "";
    return pick2;
  });
}
var MERGE_KEYS = {
  first_name: "firstName",
  last_name: "lastName",
  company: "company",
  title: "title",
  website: "website",
  city: "city",
  email: "email"
};
function renderMerge(text3, prospect, extra = {}) {
  return text3.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*(?:\|\s*([^}]*?))?\s*\}\}/g, (_m, rawKey, fallback) => {
    var _a, _b;
    const key = rawKey.toLowerCase();
    const field = MERGE_KEYS[key];
    const fromProspect = field ? prospect[field] : (_a = prospect.fields) == null ? void 0 : _a[key];
    const value = typeof fromProspect === "string" ? fromProspect.trim() : "";
    if (value) return value;
    const fromExtra = (_b = extra[key]) == null ? void 0 : _b.trim();
    if (fromExtra) return fromExtra;
    return (fallback != null ? fallback : "").trim();
  });
}
function pickVariantIndex(count, seed) {
  if (count <= 1) return 0;
  return seed % count;
}
function renderStep(step, prospect, extra, seedKey, opts) {
  var _a;
  const seed = hashSeed(seedKey);
  const preferred = opts == null ? void 0 : opts.preferredVariantIndex;
  const variantIndex = preferred != null && preferred >= 0 && preferred < step.variants.length ? preferred : pickVariantIndex(step.variants.length, seed);
  const variant = (_a = step.variants[variantIndex]) != null ? _a : { subject: "", body: "" };
  return {
    variantIndex,
    subject: renderMerge(spin(variant.subject, seed), prospect, extra).trim(),
    body: renderMerge(spin(variant.body, seed + 1), prospect, extra).trim()
  };
}
var OUTBOUND_MAX_STEPS = 4;
function pickEngagedVariantIndex(step, engagement) {
  if (step.variants.length <= 1) return 0;
  if (engagement === "opened" || engagement === "clicked") return step.variants.length - 1;
  return 0;
}
var OUTBOUND_NO_OPEN_EXTRA_DAYS = 5;
function shouldDeferNoOpenFollowUp(input) {
  var _a;
  if (input.stepIndex < 1) return false;
  if (input.engagement !== "none") return false;
  const need = (_a = input.noOpenExtraDays) != null ? _a : OUTBOUND_NO_OPEN_EXTRA_DAYS;
  return input.daysSincePriorSend < need;
}
var OUTBOUND_GOODBYE_DAYS = {
  pavilion: 8,
  businessrocket: 7,
  auraflux: 5
};
function calculateNextTouchWindow(lastSignal, currentBrand, now = /* @__PURE__ */ new Date()) {
  var _a;
  const ms = 60 * 60 * 1e3;
  switch (lastSignal) {
    case "CLICKED":
      return new Date(now.getTime() + 24 * ms);
    case "OPENED":
      return new Date(now.getTime() + 36 * ms);
    case "ZERO_OPENS":
      return new Date(now.getTime() + OUTBOUND_NO_OPEN_EXTRA_DAYS * 24 * ms);
    case "STILL_SILENT":
      return new Date(now.getTime() + ((_a = OUTBOUND_GOODBYE_DAYS[currentBrand]) != null ? _a : 7) * 24 * ms);
    default:
      return new Date(now.getTime() + 7 * 24 * ms);
  }
}
var OUTBOUND_DRAFT_PENDING_STATUS = "draft_pending_approval";
function buildReachRegion(input) {
  const crawlOk = Math.max(0, input.crawlOk | 0);
  const deducedActive = Math.max(0, input.deducedActive | 0);
  const pendingEmailResolve = Math.max(0, input.pendingEmailResolve | 0);
  return {
    region: input.region,
    crawlOk,
    deducedActive,
    pendingEmailResolve,
    metroTotal: crawlOk + deducedActive + pendingEmailResolve
  };
}
function unresolvedTags(text3) {
  return [...text3.matchAll(new RegExp("\\{\\{[^}]*\\}\\}|(?<!\\{)\\{[^{}]*\\|[^{}]*\\}", "g"))].map((m) => m[0]);
}
function ymdToUtc(ymd) {
  const [y, m, d] = ymd.split("-").map(Number);
  return Date.UTC(y != null ? y : 1970, (m != null ? m : 1) - 1, d != null ? d : 1);
}
function daysBetween(fromYmd, toYmd) {
  return Math.floor((ymdToUtc(toYmd) - ymdToUtc(fromYmd)) / 864e5);
}
function rampDailyCap(input) {
  const cap = Math.max(0, Math.min(input.dailyCap, OUTBOUND_RAMP.maxPerMailbox));
  const days = Math.max(0, daysBetween(input.rampStartedOn, input.today));
  return Math.min(cap, OUTBOUND_RAMP.startPerDay + OUTBOUND_RAMP.stepPerDay * days);
}
var WEEKDAY = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
function localParts(now, timeZone) {
  var _a;
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(now);
  const get = (type) => {
    var _a2, _b;
    return (_b = (_a2 = parts.find((p) => p.type === type)) == null ? void 0 : _a2.value) != null ? _b : "";
  };
  return {
    weekday: (_a = WEEKDAY[get("weekday")]) != null ? _a : 0,
    hour: Number(get("hour")) % 24,
    ymd: `${get("year")}-${get("month")}-${get("day")}`
  };
}
function inSendWindow(now, window) {
  const { weekday, hour } = localParts(now, window.timezone);
  return window.days.includes(weekday) && hour >= window.startHour && hour < window.endHour;
}
function pickMailbox(candidates, nowMs, minGapMs) {
  var _a, _b;
  const eligible = candidates.filter(
    (c) => c.cap > 0 && c.sentToday < c.cap && (c.lastSentAtMs === null || nowMs - c.lastSentAtMs >= minGapMs)
  );
  eligible.sort((a, b) => {
    var _a2, _b2;
    return a.sentToday / a.cap - b.sentToday / b.cap || ((_a2 = a.lastSentAtMs) != null ? _a2 : 0) - ((_b2 = b.lastSentAtMs) != null ? _b2 : 0);
  });
  return (_b = (_a = eligible[0]) == null ? void 0 : _a.id) != null ? _b : null;
}
function stripQuoted(text3) {
  const lines = text3.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  for (const line of lines) {
    if (/^On .+wrote:\s*$/i.test(line.trim()) || /^-{2,}\s*Original Message/i.test(line.trim())) break;
    if (/^From:\s/i.test(line.trim()) && out.length > 0) break;
    if (line.trim().startsWith(">")) continue;
    out.push(line);
  }
  return out.join("\n").trim();
}
var RULES = [
  ["unsubscribe", /\b(unsubscribe|remove me|take me off|stop emailing|stop contacting|opt[ -]?out|do not (email|contact))\b/i],
  ["not_interested", /\b(not interested|no thanks|no thank you|not a fit|we('re| are) all set|not for us|please don'?t)\b/i],
  ["not_now", /\b(not right now|maybe later|next (quarter|year|month)|reach (back )?out in|circle back|check back|bad time)\b/i],
  ["interested", /\b(interested|let'?s (talk|chat|connect)|book|schedule|call me|a call|demo|send (me )?(more|info|details)|sounds good|pricing|how much|tell me more|yes)\b/i]
];
var BOUNCE_FROM = /mailer-daemon|postmaster|mail-daemon|mail delivery subsystem|noreply-dmarc|bounce[@.]/i;
var BOUNCE_SUBJECT = /undeliverable|delivery status notification|delivery has failed|mail delivery (failed|subsystem)|returned mail|address not found|user unknown|mailbox (not found|unavailable)|no such user|dns error|domain.*couldn'?t be found|failure notice|non[- ]delivery/i;
var BOUNCE_BODY = /\b(address not found|user unknown|mailbox (does )?not exist|no such user|recipient rejected|550\s*5\.\d\.\d|5\.1\.1|5\.1\.2|5\.4\.4|dns type ['"]?mx['"]?|had no relevant answers|domain .* couldn'?t be found|unable to receive mail)\b/i;
function isBounceNotice(input) {
  const from = String(input.from || "").toLowerCase();
  const subject = String(input.subject || "").toLowerCase();
  const text3 = String(input.text || "");
  if (BOUNCE_FROM.test(from) || BOUNCE_SUBJECT.test(subject)) return true;
  if (BOUNCE_BODY.test(text3) && (BOUNCE_SUBJECT.test(subject) || BOUNCE_FROM.test(from) || /delivery status|undeliver/i.test(subject))) {
    return true;
  }
  if (/550\s*5\.[0-9]\.[0-9]/.test(text3) && /address|recipient|mailbox|user|domain/i.test(text3)) return true;
  return false;
}
function classifyBounceKind(text3) {
  const raw = String(text3 || "");
  if (/\bstatus:\s*4\.\d\.\d\b/i.test(raw) || /\b(450|451|452)\s+4\./i.test(raw) || /\b4\.\d\.\d\b/.test(raw) && /temporary|try again|deferred|greylist/i.test(raw)) {
    return "soft";
  }
  if (/\bstatus:\s*5\.\d\.\d\b/i.test(raw) || /\b(550|551|552|553|554)\b/.test(raw) || /\b5\.\d\.\d\b/.test(raw) || BOUNCE_BODY.test(raw)) {
    return "hard";
  }
  return "unknown";
}
var OUTBOUND_BOUNCE_FLAG_RATE = 0.02;
var OUTBOUND_BOUNCE_AUTO_PAUSE_RATE = 0.05;
function outboundBounceAction(bounceRate) {
  if (!Number.isFinite(bounceRate) || bounceRate < 0) return "ok";
  if (bounceRate >= OUTBOUND_BOUNCE_AUTO_PAUSE_RATE) return "auto_pause";
  if (bounceRate >= OUTBOUND_BOUNCE_FLAG_RATE) return "flag";
  return "ok";
}
var EMAIL_IN_TEXT = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;
function looksLikeFailedRecipient(addr, excludeSet) {
  const e = addr.trim().toLowerCase();
  if (!e.includes("@") || excludeSet.has(e)) return false;
  if (/mailer-daemon|postmaster|noreply|no-reply/i.test(e)) return false;
  const [local, host] = e.split("@");
  if (!local || !host) return false;
  if (/^(auraflux\.co|onpavilion\.com|businessrocket\.ai|hskrg\.com)$/i.test(host)) return false;
  if (/^[a-z0-9]{6,}\.[a-f0-9]{8,}$/i.test(local)) return false;
  return true;
}
function extractBounceRecipients(text3, exclude = []) {
  var _a;
  const raw = String(text3 || "");
  const excludeSet = new Set(exclude.map((e) => e.trim().toLowerCase()).filter(Boolean));
  const fromFinal = [];
  for (const m of raw.matchAll(/final-recipient:\s*(?:rfc822\s*;\s*)?([^\s;,<>]+)/gi)) {
    const addr = String(m[1] || "").replace(/[<>]/g, "").trim().toLowerCase();
    if (looksLikeFailedRecipient(addr, excludeSet)) fromFinal.push(addr);
  }
  for (const m of raw.matchAll(/x-failed-recipients:\s*([^\n]+)/gi)) {
    for (const part of String(m[1] || "").split(/[,;\s]+/)) {
      const addr = part.replace(/[<>]/g, "").trim().toLowerCase();
      if (looksLikeFailedRecipient(addr, excludeSet)) fromFinal.push(addr);
    }
  }
  if (fromFinal.length) return [...new Set(fromFinal)].slice(0, 20);
  const fromBody = [...new Set(((_a = raw.match(EMAIL_IN_TEXT)) != null ? _a : []).map((e) => e.toLowerCase()))].filter(
    (e) => looksLikeFailedRecipient(e, excludeSet)
  );
  return fromBody.slice(0, 20);
}
function extractBounceOriginalMessageIds(text3) {
  const raw = String(text3 || "");
  const ids = [];
  for (const m of raw.matchAll(/(?:original-)?message-id:\s*<?([^>\s]+)>?/gi)) {
    const id = String(m[1] || "").trim();
    if (id.includes("@")) ids.push(id.startsWith("<") ? id : `<${id}>`);
  }
  return [...new Set(ids)].slice(0, 10);
}
function headerValue(headers, name) {
  if (!headers) return "";
  const want = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === want && value) return String(value).trim();
  }
  return "";
}
function dsnField(blob, name) {
  var _a;
  const match = blob.match(new RegExp(`(?:^|\\n)\\s*${name}\\s*:\\s*(.+)`, "i"));
  return ((_a = match == null ? void 0 : match[1]) != null ? _a : "").replace(/\s+/g, " ").trim();
}
function brandDomain(email) {
  var _a;
  const host = ((_a = email.split("@")[1]) != null ? _a : "").toLowerCase();
  return /^(auraflux\.co|onpavilion\.com|businessrocket\.ai|hskrg\.com)$/i.test(host);
}
function inboundBodyText(input) {
  var _a, _b;
  const plain = String((_a = input.text) != null ? _a : "").trim();
  const html = String((_b = input.html) != null ? _b : "");
  if (!html.trim()) return plain;
  const stripped = html.replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "\n").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n))).replace(/\s+/g, " ").trim();
  if (!stripped) return plain;
  if (!plain) return stripped;
  if (extractSuggestedEmail(stripped) && !extractSuggestedEmail(plain)) return stripped;
  return stripped.length > plain.length ? stripped : plain;
}
function isAddressChangePhrase(text3) {
  return /\b(migrating our emails?|new email is|now reachable at|has moved to|please use|update your contacts|no longer (using|monitor)|please contact)\b/i.test(
    text3
  );
}
var EMAIL_TOKEN = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;
var BOARDISH_LOCAL = /^(board|info|office|pta|pto|contact|hello|admin)$/i;
var ROLE_LOCAL = /^(president|chair|treasurer|secretary|vp|vicepresident|vice-president)$/i;
var GOES_TO_ALL = /\bgoes to all\b/i;
function normalizeSuggestedEmail(raw) {
  let s = String(raw || "").trim();
  if (!s) return "";
  try {
    s = decodeURIComponent(s.replace(/\+/g, "%20"));
  } catch (e) {
  }
  s = s.trim().replace(/^mailto:/i, "").split("?")[0].trim();
  s = s.replace(/^[^a-zA-Z0-9]+/, "").replace(/[^a-zA-Z0-9._+-]+$/g, "");
  return s.trim().toLowerCase();
}
function isUsableSuggestedEmail(email, skip) {
  const addr = normalizeSuggestedEmail(email);
  if (!addr.includes("@") || skip.has(addr)) return false;
  if (brandDomain(addr) || BOUNCE_FROM.test(addr)) return false;
  if (/@(?:www\.)/i.test(addr)) return false;
  if (/%[0-9a-f]{2}/i.test(addr) || /\s/.test(addr)) return false;
  return true;
}
function extractSuggestedEmails(text3, avoid = []) {
  var _a;
  const skip = new Set(
    avoid.map((item) => normalizeSuggestedEmail(item)).filter(Boolean)
  );
  const found = [];
  const seen = /* @__PURE__ */ new Set();
  for (const match of text3.matchAll(EMAIL_TOKEN)) {
    const addr = normalizeSuggestedEmail((_a = match[0]) != null ? _a : "");
    if (!isUsableSuggestedEmail(addr, skip) || seen.has(addr)) continue;
    seen.add(addr);
    found.push(addr);
  }
  return found;
}
function rankSuggestedEmails(text3, avoid = []) {
  var _a, _b, _c;
  const skip = new Set(
    avoid.map((item) => normalizeSuggestedEmail(item)).filter(Boolean)
  );
  const directed = [
    /update your contacts to\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /please contact\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /contact\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})\s+instead/i,
    /(?:please use|reach (?:us|me) at|write to)\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /migrating our emails? to\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /new email is\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /now reachable at\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /has moved to\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i,
    /please use\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i
  ];
  const directedHits = [];
  for (const pattern of directed) {
    const found = normalizeSuggestedEmail(((_a = text3.match(pattern)) == null ? void 0 : _a[1]) || "");
    if (found && isUsableSuggestedEmail(found, skip) && !directedHits.includes(found)) {
      directedHits.push(found);
    }
  }
  const all = extractSuggestedEmails(text3, avoid);
  const candidates = [.../* @__PURE__ */ new Set([...directedHits, ...all])];
  if (!candidates.length) return { suggestedEmail: "", alternatives: [] };
  const scored = candidates.map((addr, index) => {
    var _a2, _b2;
    const local = (_a2 = addr.split("@")[0]) != null ? _a2 : "";
    const domain = (_b2 = addr.split("@")[1]) != null ? _b2 : "";
    const nearGoesToAll = (() => {
      const idx = text3.toLowerCase().indexOf(addr);
      if (idx < 0) return false;
      const window = text3.slice(Math.max(0, idx - 80), idx + addr.length + 80);
      return GOES_TO_ALL.test(window);
    })();
    const boardish = BOARDISH_LOCAL.test(local) ? 1 : 0;
    const role = ROLE_LOCAL.test(local) ? 1 : 0;
    const oldDomains = [...skip].map((e) => {
      var _a3;
      return (_a3 = e.split("@")[1]) != null ? _a3 : "";
    }).filter(Boolean);
    const newDomain = domain && !oldDomains.includes(domain) ? 1 : 0;
    let score = 0;
    if (boardish && newDomain) score += 300;
    else if (boardish) score += 200;
    if (nearGoesToAll && boardish) score += 50;
    if (role) score += 100;
    if (directedHits.includes(addr)) score += 25;
    score += Math.max(0, 20 - index);
    return { addr, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const suggestedEmail = (_c = (_b = scored[0]) == null ? void 0 : _b.addr) != null ? _c : "";
  const alternatives = scored.map((s) => s.addr).filter((addr) => addr !== suggestedEmail);
  return { suggestedEmail, alternatives };
}
function extractSuggestedEmail(text3, avoid = []) {
  return rankSuggestedEmails(text3, avoid).suggestedEmail;
}
function extractOooUntil(text3) {
  var _a;
  const match = text3.match(
    /\b(?:until|back on|return(?:ing)? on|returning)\s+([A-Za-z]{3,9}\.?\s+\d{1,2}(?:,\s*\d{4})?|\d{4}-\d{2}-\d{2})/i
  );
  return ((_a = match == null ? void 0 : match[1]) != null ? _a : "").replace(/\s+/g, " ").trim();
}
function mailboxGone(diagnostic) {
  return /no mail-enabled subscriptions|mailbox (is )?unavailable|user unknown|does not exist|no such user|address not found|tenant (has no|does not have)/i.test(
    diagnostic
  );
}
function inspectInboundMail(input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const from = String((_a = input.from) != null ? _a : "").trim();
  const subject = String((_b = input.subject) != null ? _b : "").trim();
  const text3 = String((_c = input.text) != null ? _c : "").trim();
  const blob = `${subject}
${text3}`;
  const headers = (_d = input.headers) != null ? _d : {};
  const contentType = `${(_e = input.contentType) != null ? _e : ""} ${headerValue(headers, "content-type")}`.toLowerCase();
  const autoSubmitted = headerValue(headers, "auto-submitted").toLowerCase();
  const precedence = headerValue(headers, "precedence").toLowerCase();
  const hasAutoHeader = autoSubmitted !== "" && autoSubmitted !== "no" || headerValue(headers, "x-autoreply") !== "" || headerValue(headers, "x-autorespond") !== "" || headerValue(headers, "x-auto-response-suppress") !== "" || /^(auto_reply|bulk|junk)$/.test(precedence);
  const autoSubject = /^(automatic reply|auto:|out of office|autoreply|please update your contacts)\b/i.test(subject);
  const autoBody = /\b(no longer (using|monitor\w*) this email|no-longer-monitored|has left|out of (the )?office|automatic reply|auto-?reply|migrating our emails?|new email is|now reachable at|has moved to|please use)\b/i.test(
    text3
  );
  const fromDaemon = BOUNCE_FROM.test(from);
  const action = dsnField(blob, "Action").toLowerCase();
  const statusLine = dsnField(blob, "Status");
  const statusCode = (_i = (_h = (_f = statusLine.match(/\b([45]\.\d{1,3}\.\d{1,3})\b/)) == null ? void 0 : _f[1]) != null ? _h : (_g = blob.match(/\b([45]\.\d{1,3}\.\d{1,3})\b/)) == null ? void 0 : _g[1]) != null ? _i : "";
  const diagnostic = dsnField(blob, "Diagnostic-Code") || dsnField(blob, "Diagnostic");
  const finalRaw = dsnField(blob, "Final-Recipient") || dsnField(blob, "Original-Recipient");
  const finalRecipient = ((_j = finalRaw.split(";").pop()) != null ? _j : finalRaw).replace(/[<>]/g, "").trim().toLowerCase();
  const isDsn = fromDaemon || contentType.includes("multipart/report") || contentType.includes("delivery-status") || Boolean(action || statusCode || diagnostic) && (fromDaemon || BOUNCE_SUBJECT.test(subject));
  const gone = mailboxGone(`${diagnostic}
${text3}
${subject}`);
  const hard = action.startsWith("fail") || statusCode.startsWith("5.") || gone || /\bfailure\b/i.test(subject) && isDsn;
  const soft = !hard && (action.startsWith("delay") || statusCode.startsWith("4."));
  const pauseImmediately = hard || soft && gone;
  const pick2 = rankSuggestedEmails(blob, [finalRecipient, from]);
  const suggestedEmail = pick2.suggestedEmail;
  const suggestedAlternatives = pick2.alternatives;
  const oooUntil = extractOooUntil(blob);
  const reasonLine = isDsn ? (diagnostic || text3.split("\n").map((line) => line.trim()).find(Boolean) || subject).slice(0, 4e3) : (text3.replace(/\s+/g, " ").trim() || subject).slice(0, 4e3);
  const base = {
    finalRecipient,
    action,
    status: statusCode || statusLine,
    diagnostic,
    reasonLine,
    suggestedEmail,
    suggestedAlternatives,
    oooUntil,
    pauseImmediately
  };
  if (isDsn && (hard || isBounceNotice({ from, subject, text: text3 }))) {
    return __spreadProps(__spreadValues({}, base), {
      kind: "bounce",
      replyClass: "bounce",
      countsAsReply: false,
      suppress: true,
      pauseImmediately: true,
      reviewType: "Bounced"
    });
  }
  if (isDsn && soft) {
    return __spreadProps(__spreadValues({}, base), {
      kind: "deferred",
      replyClass: "out_of_office",
      countsAsReply: false,
      suppress: false,
      reviewType: "Deferred"
    });
  }
  if (hasAutoHeader || autoSubject || autoBody) {
    const addressChange = Boolean(suggestedEmail) || isAddressChangePhrase(blob);
    return __spreadProps(__spreadValues({}, base), {
      kind: addressChange ? "address_change" : oooUntil ? "ooo" : "auto",
      replyClass: "out_of_office",
      countsAsReply: false,
      suppress: false,
      pauseImmediately: false,
      reviewType: addressChange ? "Address change" : oooUntil ? `Out of office until ${oooUntil}` : "Auto-reply"
    });
  }
  const body = stripQuoted(text3);
  let replyClass = "reply";
  for (const [cls, re] of RULES) {
    if (re.test(body)) {
      replyClass = cls;
      break;
    }
  }
  return __spreadProps(__spreadValues({}, base), {
    kind: "human",
    replyClass,
    countsAsReply: true,
    suppress: suppressesAddress(replyClass),
    pauseImmediately: false,
    reviewType: ""
  });
}
function classifyReply(input) {
  return inspectInboundMail(input).replyClass;
}
function enrollmentStatusForReply(cls, stopOnReply) {
  if (cls === "bounce") return "bounced";
  if (cls === "unsubscribe") return "unsubscribed";
  if (cls === "out_of_office") return null;
  return stopOnReply ? "replied" : null;
}
function suppressesAddress(cls) {
  return cls !== "out_of_office";
}
function complianceFooter(input) {
  return [
    "",
    "--",
    input.senderCompany.trim(),
    input.postalAddress.trim(),
    `Not a fit? Unsubscribe here: ${input.unsubscribeUrl}`
  ].join("\n");
}
function campaignActivationProblems(input) {
  var _a;
  const problems = [];
  if (input.steps.length === 0) problems.push("Add at least one step.");
  input.steps.forEach((step, i) => {
    if (step.variants.length === 0) problems.push(`Step ${i + 1} has no message.`);
    step.variants.forEach((v, j) => {
      if (i === 0 && !v.subject.trim()) problems.push(`Step 1 variant ${j + 1} needs a subject.`);
      if (!v.body.trim()) problems.push(`Step ${i + 1} variant ${j + 1} needs a body.`);
    });
    if (i > 0 && step.delayDays < 1) problems.push(`Step ${i + 1} must wait at least 1 day.`);
  });
  if (input.steps.length > OUTBOUND_MAX_STEPS) {
    problems.push(`Keep the sequence to ${OUTBOUND_MAX_STEPS} touches max (cold + follow-ups + goodbye).`);
  }
  if (input.mailboxCount === 0) problems.push("Pick at least one sending mailbox.");
  if (!input.postalAddress.trim()) problems.push("Add a postal address in Settings (required by CAN-SPAM).");
  if (!input.senderCompany.trim()) problems.push("Add the sender company name in Settings.");
  for (const m of (_a = input.mailboxDns) != null ? _a : []) {
    if (!m.failed.length) continue;
    if (isBrandDomainEmail(m.email)) continue;
    problems.push(`${m.email}: fix ${m.failed.map((c) => c.toUpperCase()).join(", ")} in DNS before sending.`);
  }
  const w = input.window;
  if (w.days.length === 0 || w.startHour >= w.endHour) problems.push("Send window needs at least one day and a start before the end.");
  return problems;
}
var EMAIL_RE = /^[^\s@<>()",;]+@[^\s@<>()",;]+\.[a-z]{2,}$/i;
function isValidEmail(email) {
  return EMAIL_RE.test(email.trim());
}
var HEADER_ALIASES = {
  email: "email",
  "e-mail": "email",
  "email address": "email",
  "work email": "email",
  "deduced pto email": "email",
  "deduced email": "email",
  "first name": "firstName",
  firstname: "firstName",
  first_name: "firstName",
  "last name": "lastName",
  lastname: "lastName",
  last_name: "lastName",
  company: "company",
  "company name": "company",
  organization: "company",
  organisation: "company",
  "organization name": "company",
  title: "title",
  "job title": "title",
  website: "website",
  url: "website",
  domain: "website",
  "school website": "website",
  city: "city"
};
function parseCsv(text3) {
  const rows2 = [];
  let row = [];
  let cell = "";
  let quoted = false;
  const src = text3.replace(/^\uFEFF/, "");
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cell += ch;
      }
      continue;
    }
    if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i++;
      row.push(cell);
      if (row.some((c) => c.trim() !== "")) rows2.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c.trim() !== "")) rows2.push(row);
  return rows2;
}
function parseProspectCsv(text3) {
  const rows2 = parseCsv(text3);
  const header = rows2[0];
  if (!header) return { prospects: [], skipped: 0, error: "The file is empty." };
  const keys = header.map((h) => {
    const norm = h.trim().toLowerCase();
    return { norm, field: HEADER_ALIASES[norm] };
  });
  if (!keys.some((k) => k.field === "email")) return { prospects: [], skipped: 0, error: "No email column found." };
  const seen = /* @__PURE__ */ new Set();
  const prospects = [];
  let skipped = 0;
  for (const cells of rows2.slice(1)) {
    const p = { email: "", fields: {} };
    keys.forEach((k, i) => {
      var _a;
      const value = ((_a = cells[i]) != null ? _a : "").trim();
      if (!value) return;
      if (k.field === "fields" || !k.field) {
        const fieldKey = k.norm.replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
        if (fieldKey) p.fields[fieldKey] = value;
      } else if (k.field === "email") {
        p.email = value.toLowerCase();
      } else {
        ;
        p[k.field] = value;
      }
    });
    if (!isValidEmail(p.email) || seen.has(p.email)) {
      skipped++;
      continue;
    }
    seen.add(p.email);
    prospects.push(p);
  }
  return { prospects, skipped, error: null };
}
var OUTBOUND_CALL_OUTCOMES = [
  "answered_scheduled",
  "left_voicemail",
  "no_answer",
  "bad_info"
];
var OUTBOUND_CALL_OUTCOME_LABELS = {
  answered_scheduled: "Answered + Scheduled",
  left_voicemail: "Left Voicemail",
  no_answer: "No Answer",
  bad_info: "Bad Info"
};
var OUTBOUND_CALL_HOURS = { startHour: 8, endHour: 18 };
var OUTBOUND_FOCUS_EMAIL_TARGET = 20;
var OUTBOUND_FOCUS_VELOCITY_DEFAULTS = {
  emailsPerDay: OUTBOUND_FOCUS_EMAIL_TARGET,
  callsPerDay: 40
};
var OUTBOUND_FOCUS_VELOCITY_BY_BRAND = {
  auraflux: { emailsPerDay: OUTBOUND_FOCUS_EMAIL_TARGET, callsPerDay: 40 },
  pavilion: { emailsPerDay: OUTBOUND_FOCUS_EMAIL_TARGET, callsPerDay: 40 },
  businessrocket: { emailsPerDay: OUTBOUND_FOCUS_EMAIL_TARGET, callsPerDay: 40 }
};
function focusVelocityDefaults(brand) {
  const key = String(brand || "").trim().toLowerCase();
  if (key === "auraflux" || key === "af") return OUTBOUND_FOCUS_VELOCITY_BY_BRAND.auraflux;
  if (key === "pavilion" || key === "op" || key === "onpavilion") {
    return OUTBOUND_FOCUS_VELOCITY_BY_BRAND.pavilion;
  }
  if (key === "businessrocket" || key === "br") {
    return OUTBOUND_FOCUS_VELOCITY_BY_BRAND.businessrocket;
  }
  return OUTBOUND_FOCUS_VELOCITY_DEFAULTS;
}
var OUTBOUND_UNDO_BUFFER_MS = 4e3;
function prospectPhone(fields) {
  var _a;
  if (!fields) return null;
  for (const key of ["phone", "mobile", "phone_number", "cell", "work_phone"]) {
    const v = (_a = fields[key]) == null ? void 0 : _a.trim();
    if (v) return v;
  }
  return null;
}
function prospectTimezone(fields, city, fallback = DEFAULT_SEND_WINDOW.timezone) {
  var _a, _b;
  const fromFields = ((_a = fields == null ? void 0 : fields.timezone) == null ? void 0 : _a.trim()) || ((_b = fields == null ? void 0 : fields.tz) == null ? void 0 : _b.trim());
  if (fromFields) {
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: fromFields });
      return fromFields;
    } catch (e) {
    }
  }
  const c = (city || "").toLowerCase();
  if (/los angeles|san diego|san francisco|seattle|portland|phoenix|denver|las vegas/.test(c)) {
    return "America/Los_Angeles";
  }
  if (/chicago|dallas|houston|austin|minneapolis|milwaukee/.test(c)) return "America/Chicago";
  if (/toronto|montreal|ottawa/.test(c)) return "America/Toronto";
  if (/london|manchester/.test(c)) return "Europe/London";
  return fallback;
}
function formatLocalClock(now, timeZone) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
      hourCycle: "h12",
      timeZoneName: "short"
    }).format(now);
  } catch (e) {
    return formatLocalClock(now, DEFAULT_SEND_WINDOW.timezone);
  }
}
function isCallableLocalHour(now, timeZone, hours = OUTBOUND_CALL_HOURS) {
  const { hour } = localParts(now, timeZone);
  return hour >= hours.startHour && hour < hours.endHour;
}
function focusQueueSortKey(now, timeZone) {
  const { hour } = localParts(now, timeZone);
  const inWindow = hour >= OUTBOUND_CALL_HOURS.startHour && hour < OUTBOUND_CALL_HOURS.endHour ? 0 : 1;
  return inWindow * 100 + hour;
}
var OUTBOUND_BRAND_IDS = ["auraflux", "pavilion", "businessrocket"];
var OUTBOUND_INTENTS = ["customer", "partnership", "backlink"];
var OUTBOUND_INTENT_LABELS = {
  customer: "Customer",
  partnership: "Partnership",
  backlink: "Backlink"
};
function resolveOutboundBrand(workspaceId) {
  const id = workspaceId.trim().toLowerCase();
  if (id === "auraflux" || id === "af") return "auraflux";
  if (id === "pavilion" || id === "op" || id === "onpavilion") return "pavilion";
  if (id === "businessrocket" || id === "br" || id === "business-rocket") return "businessrocket";
  return null;
}
var OUTBOUND_BRAND_LABELS = {
  auraflux: "AuraFlux",
  pavilion: "Pavilion",
  businessrocket: "Business Rocket"
};
function brandContextForPrompt(brand) {
  switch (brand) {
    case "auraflux":
      return [
        "Brand: AuraFlux (creator / video operators).",
        "Focus on streamers and video operators, live engagement, clipping VODs, Peaks from viewer spikes, and cutting editor seat costs.",
        "Target the operator, not only the on-camera talent."
      ].join(" ");
    case "pavilion":
      return [
        "Brand: Pavilion (K-12 PTO / PTA / Boosters).",
        "Focus on school volunteer boards, annual leadership continuity, parent-facing white-label sites, and zero vendor branding on the school surface.",
        "Use collaborative community language. No corporate sales jargon.",
        `Customer emails keep this exact line and URL: ${PAV_DEMO_LINE}`
      ].join(" ");
    case "businessrocket":
      return [
        "Brand: Business Rocket (NoVA local trades).",
        "Focus on Northern Virginia HVAC, plumbing, and roofing shop owners.",
        "Eliminate messy group-text dispatch. Stress Public + Client + Staff surfaces for field teams.",
        "Keep copy hyper-direct and local.",
        `Customer emails keep this exact line and URL: ${BR_DEMO_LINE}`
      ].join(" ");
  }
}
function brandCheatSheet(brand) {
  switch (brand) {
    case "auraflux":
      return [
        "Say Viewer Peaks, not manual scrubbing.",
        "Mention automated multi-platform publishing.",
        "Target the operator, not just the talent."
      ];
    case "pavilion":
      return [
        "Do not look like an external vendor. Stress white-labeled school brand.",
        "Emphasize saving history for next year board.",
        "Highlight the flat $2,000 launch model.",
        `Customer emails keep the exact demo line: ${PAV_DEMO_LINE}`
      ];
    case "businessrocket":
      return [
        "Keep it hyper-local to Northern Virginia.",
        "Mention the 3-surface framework: Public, Client, Staff.",
        "Target operational text clutter.",
        `Customer emails keep the exact demo line: ${BR_DEMO_LINE}`
      ];
  }
}
var BR_DEMO_URL = "https://homeservicesportal.com";
var PAV_DEMO_URL = "https://communityboardhq.com";
var BR_DEMO_LINE = `Here's an example of what your new website could look like: ${BR_DEMO_URL}`;
var PAV_DEMO_LINE = `Here's an example of what your new website could look like: ${PAV_DEMO_URL}`;
var BR_COLD_BODY = `Hi {{first_name|there}},

I noticed {{company|your shop}} has been growing. Congrats.

Scaling this fast usually means the team is stuck in group texts, repetitive ops, or manual follow-up.

Business Rocket gives NoVA trade shops Public, Client, and Staff surfaces so dispatch and customer updates stop living in messy threads. Your crew stays on high-value jobs instead of chasing texts.

${BR_DEMO_LINE}

Are dispatch and customer updates still living in group texts?

Best,
{{sender_name|Rob}}`;
var AF_COLD_BODY = `Hi {{first_name|there}},

AuraFlux Peaks turns viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}.

You can try it free for 7 days. No card. If it does not save your team time that week, you walk away.

Reply yes to this email and I will send you the sign-up. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

AuraFlux Peaks handles the clip and publish path. Try it on {{company|your channel}} free for 7 days. No card, no charge.

Reply yes if you want in. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY = `Hi {{first_name|there}},

We are opening a small set of free 7-day AuraFlux Peaks trials while we finish production testing. No card. No charge for those 7 days.

You get Peaks: turn viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}. If it clearly saves your team time that week, you keep going. If not, you walk away.

Reply yes to this email and I will send you the sign-up this week. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

We are not selling hard yet. We want a few real channels on AuraFlux Peaks free for 7 days so we can finish testing with live workflows. No card, no charge.

Reply yes if you want a free 7-day trial for {{company|your channel}}. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var OP_COLD_BODY = `Hi {{first_name|there}},

When a PTO or PTA board turns over, files, forms, and parent pages often scatter across personal drives and last year's tools.

Pavilion gives {{company|your school community}} a white-labeled site, member portal, and Staff workspace that stay with the school brand. History and sign-ups survive the June transition.

Whether you are launching a new board year or replacing a patchwork of tools, we keep parents and officers on one surface.

${PAV_DEMO_LINE}

Mind if I send a short PDF on how boards keep continuity without looking like an outside vendor?

Best,
{{sender_name|Rob}}`;
var BACKLINK_EXCHANGE_FIELDS = [
  "link_from_url",
  "link_to_url",
  "offer_url",
  "offer_title",
  "client_brand"
];
var BR_BACKLINK_BODY = `Hi {{first_name|there}},

I am with Business Rocket, helping {{client_brand|our brand}} with a small editorial exchange. {{company|Your site}} covers NoVA home services and local ops in a way that fits.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our local trade ops page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|NoVA trade ops case study}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var OP_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} reaches parents and school communities that care about board continuity and fundraiser ops.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Officer Continuity Playbook page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Officer Continuity Playbook}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var AF_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} covers clipping, streaming growth, or creator ops. That is a fit for a small editorial exchange around Peaks.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Peaks resource page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Peaks vs timeline editors}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var BACKLINK_FU_BODY = `Hi {{first_name|there}},

Quick bump on the editorial exchange.

We still want a cite from {{link_from_url|your page}} to {{link_to_url|our page}}, and we will reciprocate at {{offer_url|our offer page}}.

Reply yes if you want the exact anchors. A no is fine too.

Best,
{{sender_name|Rob}}`;
var BACKLINK_BYE_BODY = `Hi {{first_name|there}},

Closing the loop on the link exchange so I do not keep pinging your inbox.

If timing opens later for {{link_to_url|our page}} and {{offer_url|our offer}}, reply here.

Best,
{{sender_name|Rob}}`;
var AF_DESIGN_PARTNER_STARTER_ID = "af-peaks-trial";
var AF_TRIAL_DAYS = 7;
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
          subject: "Continuity for {{company|your school}}'s board year",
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
function coldStartersForBrand(brand) {
  var _a;
  return (_a = OUTBOUND_COLD_STARTERS[brand]) != null ? _a : [];
}
function coldStartersForIntent(brand, intent) {
  return coldStartersForBrand(brand).filter((s) => s.intent === intent);
}
function coldStarterById(brand, starterId) {
  var _a;
  return (_a = coldStartersForBrand(brand).find((s) => s.id === starterId)) != null ? _a : null;
}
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

Following up on my last note. I know you're likely on a job site right now.

Business Rocket keeps dispatch, job updates and customer messages in one place, so your crew isn't chasing group texts and customers get updates without having to call.

Worth a quick look? Reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_FU_ENGAGED = `Hi {{first_name|there}},

Circling back once on dispatch at {{company|your shop}}.

When job updates and customer messages live in one place, the office stops relaying texts and customers stop calling to ask where the crew is.

If that would help, reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_BYE = `Hi {{first_name|there}},

I'll stop checking in for now. It sounds like the timing isn't right.

If dispatch and customer updates start piling up in group texts again, reply here and I'll send a quick walkthrough of Business Rocket.

Take care out there,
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
var AF_DP_FU_DEFAULT = `Hey {{first_name|there}},

Quick bump. I am keeping a free 7-day Peaks trial open for {{company|your channel}} this week.

No card up front. You try the clip and publish path. We only keep going if it earns its keep.

Reply yes and I will turn it on. No site link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_DP_FU_ENGAGED = `Hey {{first_name|there}},

Saw my last note may have landed mid-edit week.

Still offering {{company|your channel}} a free 7-day AuraFlux Peaks trial while we finish testing. No card. Reply yes and I set you up. No checkout or pricing page in this thread.

Peace,
{{sender_name|Rob}}`;
var AF_DP_BYE = `Hey {{first_name|there}},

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
          { subject: "Following up: dispatch at {{company|your shop}}", body: BR_FU_DEFAULT },
          { subject: "One place for dispatch and customer updates", body: BR_FU_ENGAGED }
        ]
      },
      {
        id: "br-bye",
        delayDays: 7,
        variants: [{ subject: "Closing the loop", body: BR_BYE }]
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
function brandSequenceFor(brand) {
  return OUTBOUND_BRAND_SEQUENCES[brand];
}
function brandSequenceSteps(brand, starterId) {
  const seq = brandSequenceFor(brand);
  const starter = starterId ? coldStarterById(brand, starterId) : coldStartersForBrand(brand)[0];
  const steps = seq.steps.map((s) => ({
    id: s.id,
    delayDays: s.delayDays,
    variants: s.variants.map((v) => ({ subject: v.subject, body: v.body }))
  }));
  if (starter && steps[0]) {
    steps[0] = __spreadProps(__spreadValues({}, steps[0]), {
      delayDays: 0,
      variants: starter.variants.map((v) => ({ subject: v.subject, body: v.body }))
    });
  }
  if (brand === "auraflux" && (starter == null ? void 0 : starter.id) === AF_DESIGN_PARTNER_STARTER_ID) {
    if (steps[1]) {
      steps[1] = __spreadProps(__spreadValues({}, steps[1]), {
        variants: [
          { subject: "Still holding a free 7-day trial for {{company|your channel}}", body: AF_DP_FU_DEFAULT },
          { subject: "Free 7-day trial still open", body: AF_DP_FU_ENGAGED }
        ]
      });
    }
    if (steps[2]) {
      steps[2] = __spreadProps(__spreadValues({}, steps[2]), {
        variants: [{ subject: "Closing the free trial for {{company|your channel}}", body: AF_DP_BYE }]
      });
    }
  }
  if ((starter == null ? void 0 : starter.intent) === "backlink") {
    if (steps[1]) {
      steps[1] = {
        id: `${brand}-backlink-fu`,
        delayDays: seq.followUpDelayDays,
        variants: [
          { subject: "Quick bump on the editorial exchange", body: BACKLINK_FU_BODY },
          { subject: "Still open to a cite swap?", body: BACKLINK_FU_BODY }
        ]
      };
    }
    if (steps[2]) {
      steps[2] = {
        id: `${brand}-backlink-bye`,
        delayDays: seq.goodbyeDelayDays,
        variants: [{ subject: "Closing the link exchange loop", body: BACKLINK_BYE_BODY }]
      };
    }
  }
  return steps.slice(0, OUTBOUND_MAX_STEPS);
}
function brandIntentPrompt(brand, intent) {
  if (brand === "auraflux") {
    if (intent === "customer") {
      return "Customer pitch: free 7-day AuraFlux Peaks trial. No card. Any trial length you mention is 7 days. CTA must be reply-yes only. Never link to auraflux.co/pricing, checkout, or any paid page. Rob sends the sign-up after they reply.";
    }
    if (intent === "partnership") {
      return "Partnership pitch: complementary creator tools (StreamElements, OBS, Discord bots). Offer integration value when a creator goes live and Peaks should clip automatically.";
    }
    return [
      "Backlink exchange: creator, clipping, or streaming-growth blogs.",
      "Want: cite from their page (link_from_url) to our Peaks resource (link_to_url).",
      "Offer: reciprocal cite at offer_url (Peaks vs timeline editors). Reply-yes for exact anchors.",
      "No pricing or checkout links. Quality editors only."
    ].join(" ");
  }
  if (brand === "pavilion") {
    if (intent === "customer") {
      return `Customer pitch: PTO/PTA/Booster officers. Continuity when the board changes in June. Files and history stay with the school brand. Keep this exact line before the closing CTA (cold) or sign-off (follow-up), unchanged: "${PAV_DEMO_LINE}". It is a sample site, not a client; do not call it a client, customer, or case study.`;
    }
    if (intent === "partnership") {
      return "Partnership pitch: local school vendors (uniforms, playgrounds, youth sports). Offer a co-marketing playbook for PTO vendor logistics.";
    }
    return [
      "Backlink exchange: parenting or education blogs that cover fundraisers or board ops.",
      "Want: cite from their page (link_from_url) to our Officer Continuity Playbook page (link_to_url).",
      "Offer: reciprocal cite at offer_url (Officer Continuity Playbook). Reply-yes for exact anchors."
    ].join(" ");
  }
  if (intent === "customer") {
    return `Customer pitch: NoVA trade owners. Get dispatch out of group texts onto a real Staff board. Punchy, field-real language. Keep this exact line before the closing CTA (cold) or sign-off (follow-up), unchanged: "${BR_DEMO_LINE}". It is a sample site, not a client; do not call it a client, customer, or case study.`;
  }
  if (intent === "partnership") {
    return "Partnership pitch: property managers, inspectors, GCs. White-labeled client portal for dispatch and tracking for their crews.";
  }
  return [
    "Backlink exchange: NoVA home-service or local business editors.",
    "Want: cite from their page (link_from_url) to our page (link_to_url).",
    "Offer: reciprocal cite at offer_url (local trade ops case study).",
    "When client_brand is set, send as Business Rocket helping that client (agency voice). No client mailbox required.",
    "Reply-yes for exact anchors. Quality only, not volume."
  ].join(" ");
}
function brandIntentFieldKeys(brand, intent) {
  if (intent === "backlink") return [...BACKLINK_EXCHANGE_FIELDS];
  if (brand === "auraflux") {
    if (intent === "customer") return ["stream_platforms"];
    if (intent === "partnership") return ["complementary_creator_tool"];
    return ["competitor_clipping_tool"];
  }
  if (brand === "pavilion") {
    if (intent === "customer") return ["school_district", "active_officer_role"];
    if (intent === "partnership") return ["local_vendor_type"];
    return ["parenting_or_edu_blog_url"];
  }
  if (intent === "customer") return ["trade_type", "current_ops_bottleneck"];
  if (intent === "partnership") return ["partner_type"];
  return ["nova_directory_url"];
}
var NOVA_HINT = /\b(loudoun|fairfax|prince william|arlington|alexandria|reston|herndon|leesburg|ashburn|manassas|vienna|mclean|tysons|sterling|chantilly|centreville|woodbridge|springfield|annandale|falls church|nova|northern virginia|dulles)\b/i;
function isNovaLocalLead(input) {
  var _a, _b, _c, _d, _e;
  const blob = [
    input.city || "",
    ((_a = input.fields) == null ? void 0 : _a.county) || "",
    ((_b = input.fields) == null ? void 0 : _b.region) || "",
    ((_c = input.fields) == null ? void 0 : _c.metro) || "",
    ((_d = input.fields) == null ? void 0 : _d.geo) || "",
    ((_e = input.fields) == null ? void 0 : _e.location) || ""
  ].join(" ");
  return NOVA_HINT.test(blob);
}
function brandListPrefix(brand) {
  return brand === "auraflux" ? "AF" : brand === "pavilion" ? "Pavilion" : "BR";
}
function suggestedListName(brand, intent) {
  return `${brandListPrefix(brand)}-${intent}`;
}
function poolListName(brand) {
  return `${brandListPrefix(brand)}-pool`;
}
function outboundListName(brand) {
  return `${brandListPrefix(brand)}-outbound`;
}
function isOutboundListName(listName) {
  return /-(outbound)$/i.test(listName.trim());
}
function isPoolListName(listName) {
  return /-(pool)$/i.test(listName.trim());
}
function outboundSourceDeskCopy(brand, poolName) {
  if (brand === "pavilion") {
    return {
      title: "Load from sources",
      body: `Sync saved ProPublica PTA/PTO rows into ${poolName}.
Fetch more pulls up to 25 live NoVA parent orgs and crawls Parents/PTO pages for email and phone.
When crawl finds nothing, Staff MX-checks the school domain then stores a deduced pattern (Gmail or pto@school) tagged deduced.
Deduced addresses stay pool and Focus only until crawl confirms. Queue for tomorrow skips them.
Approve campaign copy first, check who goes, then Queue for tomorrow.
Skip leaves them in the pool. Remove drops them from the pool and source table.`,
      loadLabel: "Load from sources",
      fetchLabel: "Fetch more (25)"
    };
  }
  if (brand === "businessrocket") {
    return {
      title: "Load from sources",
      body: `Sync saved service companies (HVAC, plumbing, roofing, electrical) into ${poolName}.
Fetch more prefers Google Business / Places listings only when ALLOW_PLACES_BILLABLE=1; otherwise OSM.
Each hit gets a depth-2 site crawl (mailto, contact/about/services). No deduced pattern emails.
Approve campaign copy first, check who goes, then Queue for tomorrow.
Skip leaves them in the pool. Remove drops them from the pool and source table.`,
      loadLabel: "Load from sources",
      fetchLabel: "Fetch more (25)"
    };
  }
  if (brand === "auraflux") {
    return {
      title: "Load from sources",
      body: `Sync saved creator rows (YouTube, Kick, Twitch; real email, phone first) into ${poolName}.
Pick a source, then Fetch more pulls up to 25 creators in the Creator band. Only long-form creators are kept: VODs or long streams, podcasts, or full-stream playlists.
Email comes from the public bio, then Linktree/Beacons/Bento, then the creator site. No deduced pattern emails.
Approve campaign copy first, check who goes, then Queue for tomorrow.
Skip leaves them in the pool. Remove drops them from the pool and source table.`,
      loadLabel: "Load from sources",
      fetchLabel: "Fetch more (25)"
    };
  }
  return {
    title: "Load from sources",
    body: `Sync saved source rows into ${poolName}.
Fetch more pulls a live batch for this brand when a source adapter is configured.
Approve campaign copy first, then Queue for tomorrow.`,
    loadLabel: "Load from sources",
    fetchLabel: "Fetch more (25)"
  };
}

// src/marketing-scorecard.ts
var MARKETING_CHANNELS = ["seo", "social", "ads", "outbound"];
var SCORE_PERIODS = ["daily", "weekly", "monthly"];
var SCORE_STATUSES = ["green", "yellow", "red", "gray"];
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
function marketingOrgLabel(orgId, clients) {
  var _a;
  const brand = MARKETING_BRAND_LABELS[orgId];
  if (brand) return brand;
  return ((_a = resolveClientOrgs(clients).find((p) => p.id === orgId)) == null ? void 0 : _a.label) || orgId;
}
var MARKETING_ORG_IDS = marketingOrgIds();
var MARKETING_ORG_LABELS = __spreadValues({}, MARKETING_BRAND_LABELS);
function syncMarketingOrgs() {
  const ids = MARKETING_ORG_IDS;
  ids.splice(0, ids.length, ...marketingOrgIds());
  for (const key of Object.keys(MARKETING_ORG_LABELS)) delete MARKETING_ORG_LABELS[key];
  for (const id of ids) MARKETING_ORG_LABELS[id] = marketingOrgLabel(id);
}
syncMarketingOrgs();
onClientOrgsChange(syncMarketingOrgs);
var SOCIAL_VELOCITY_PLATFORMS = ["linkedin", "facebook", "instagram", "youtube"];
var YELLOW_RATIO = 0.8;
function scoreKpi(goal, actual) {
  if (actual == null || !Number.isFinite(actual)) return "gray";
  const target = goal.target;
  if (goal.direction === "at_most") {
    if (actual <= target) return "green";
    if (actual <= target + Math.max(1, Math.ceil(target * 0.5)) || actual <= target + 2) return "yellow";
    return "red";
  }
  if (target <= 0) return actual >= 0 ? "green" : "red";
  if (actual >= target) return "green";
  if (actual >= target * YELLOW_RATIO) return "yellow";
  return "red";
}
function overallStatus(cells) {
  const live = cells.filter((c) => c.status !== "gray");
  if (!live.length) return "gray";
  if (live.some((c) => c.status === "red")) return "red";
  if (live.some((c) => c.status === "yellow")) return "yellow";
  return "green";
}
function velocityHealthPct(cells) {
  const live = cells.filter((c) => c.status !== "gray");
  if (!live.length) return null;
  const green = live.filter((c) => c.status === "green").length;
  return Math.round(100 * green / live.length);
}
function weeklySocialDeficit(opts) {
  var _a, _b, _c;
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const weekday = (_b = opts.weekday) != null ? _b : now.getDay();
  const hour = (_c = opts.hour) != null ? _c : now.getHours();
  const pastWedNoon = weekday > 3 || weekday === 3 && hour >= 12;
  if (!pastWedNoon) return false;
  if (opts.actual == null || !Number.isFinite(opts.actual) || opts.target <= 0) return false;
  return opts.actual / opts.target < 0.4;
}
function socialPlatformPace(opts) {
  const share = opts.weeklyTarget > 0 ? opts.weeklyTarget / SOCIAL_VELOCITY_PLATFORMS.length : 0;
  return SOCIAL_VELOCITY_PLATFORMS.map((platform) => {
    var _a;
    const actual = (_a = opts.byPlatform[platform]) != null ? _a : 0;
    const target = Math.max(1, Math.round(share)) || 1;
    const deltaPct = share <= 0 ? 0 : Math.round((actual - share) / share * 100);
    return { platform, actual, target, deltaPct };
  });
}
function buildOrgScorecard(opts) {
  var _a;
  const generatedAt = ((_a = opts.now) != null ? _a : /* @__PURE__ */ new Date()).toISOString();
  const byKey = new Map(opts.actuals.map((a) => [`${a.kpiId}:${a.period}`, a]));
  const cells = opts.goals.map((goal) => {
    var _a2, _b, _c;
    const hit = byKey.get(`${goal.kpiId}:${goal.period}`);
    const actual = (_a2 = hit == null ? void 0 : hit.value) != null ? _a2 : null;
    if (!kpiMeasured(opts.orgId, goal.kpiId)) {
      return {
        kpiId: goal.kpiId,
        period: goal.period,
        channel: goal.channel,
        label: goal.label,
        target: goal.target,
        direction: goal.direction,
        actual,
        status: "gray",
        asOf: (_b = hit == null ? void 0 : hit.asOf) != null ? _b : null,
        note: NOT_MEASURED_NOTE
      };
    }
    const target = trailingTarget(goal, actual);
    const notes = [hit == null ? void 0 : hit.note, target !== goal.target ? TRAILING_TARGET_NOTE : ""].filter(Boolean);
    return __spreadValues({
      kpiId: goal.kpiId,
      period: goal.period,
      channel: goal.channel,
      label: goal.label,
      target,
      direction: goal.direction,
      actual,
      status: scoreKpi({ target, direction: goal.direction }, actual),
      asOf: (_c = hit == null ? void 0 : hit.asOf) != null ? _c : null
    }, notes.length ? { note: notes.join(" \xB7 ") } : {});
  });
  return {
    orgId: opts.orgId,
    label: marketingOrgLabel(opts.orgId),
    generatedAt,
    cells,
    overall: overallStatus(cells),
    velocityHealthPct: velocityHealthPct(cells)
  };
}
function buildFleetScorecard(opts) {
  var _a;
  const generatedAt = ((_a = opts.now) != null ? _a : /* @__PURE__ */ new Date()).toISOString();
  return {
    generatedAt,
    orgs: opts.orgs.map(
      (row) => buildOrgScorecard({
        orgId: row.orgId,
        goals: row.goals,
        actuals: row.actuals,
        now: opts.now
      })
    )
  };
}
var OUTBOUND_SCORECARD_ORG_IDS = ["businessrocket", "pavilion", "auraflux", "rcg"];
function orgRunsOutbound(orgId) {
  return OUTBOUND_SCORECARD_ORG_IDS.includes(String(orgId));
}
function outboundEmailTarget(orgId) {
  return focusVelocityDefaults(String(orgId)).emailsPerDay;
}
var NOT_MEASURED_KPIS = ["seo.money_urls_indexed_pct", "seo.backlink_wins", "outbound.replies"];
var NOT_MEASURED_NOTE = "Not measured: no data source yet, so not scored.";
function kpiMeasured(orgId, kpiId) {
  if (kpiId === "outbound.replies" && orgId === "rcg") return true;
  return !NOT_MEASURED_KPIS.includes(kpiId);
}
var TRAILING_TARGET_LIFT = 1.2;
var TRAILING_TARGET_NOTE = "Target is the trailing actual +20% (no saved target).";
function trailingTarget(goal, actual) {
  if (goal.targetFrom !== "trailing_plus_20") return goal.target;
  if (actual == null || !Number.isFinite(actual) || actual <= 0) return goal.target;
  return Math.max(1, Math.ceil(actual * TRAILING_TARGET_LIFT));
}
var TARGETS_UNSET_DAYS = 14;
var TARGETS_UNSET_RATIO = 0.1;
function targetsUnsetCheck(opts) {
  if (opts.savedGoalCount > 0) return { flagged: false, kpis: [] };
  const recent = opts.days.slice(-TARGETS_UNSET_DAYS);
  if (recent.length < TARGETS_UNSET_DAYS) return { flagged: false, kpis: [] };
  const kpis = [];
  for (const g of opts.goals) {
    if (g.direction !== "at_least" || g.target <= 0) continue;
    const key = `${g.kpiId}:${g.period}`;
    const low = recent.every((d) => {
      const v = d[key];
      return typeof v === "number" && Number.isFinite(v) && v < g.target * TARGETS_UNSET_RATIO;
    });
    if (low) kpis.push(key);
  }
  return { flagged: kpis.length > 0, kpis };
}
function clientProfile(orgId, clients) {
  return resolveClientOrgs(clients).find((p) => p.id === orgId) || null;
}
function orgRunsSocial(orgId, clients) {
  var _a;
  return ((_a = clientProfile(orgId, clients)) == null ? void 0 : _a.social) !== false;
}
function orgRunsAds(orgId, now = /* @__PURE__ */ new Date(), clients) {
  var _a;
  const ads = (_a = clientProfile(orgId, clients)) == null ? void 0 : _a.ads;
  if (ads === true) return true;
  if (ads && typeof ads === "object") return now.toISOString().slice(0, 10) < ads.endOn;
  return false;
}
var BRAND_TARGETS = {
  "seo.organic_clicks:weekly": { pavilion: 400, businessrocket: 200, auraflux: 150 },
  "seo.organic_impressions:weekly": { pavilion: 8e3, businessrocket: 4e3, auraflux: 3e3 },
  "seo.organic_sessions:weekly": { pavilion: 350, businessrocket: 180, auraflux: 120 },
  "seo.referring_domains:monthly": { businessrocket: 80 }
};
function defaultGoalsForOrg(orgId, now = /* @__PURE__ */ new Date(), clients) {
  const client = clientProfile(orgId, clients);
  const t = (key, fallback) => {
    var _a, _b, _c, _d;
    return (_d = (_c = (_a = client == null ? void 0 : client.goalTargets) == null ? void 0 : _a[key]) != null ? _c : (_b = BRAND_TARGETS[key]) == null ? void 0 : _b[orgId]) != null ? _d : fallback;
  };
  const trailing = (key) => {
    var _a;
    return ((_a = client == null ? void 0 : client.goalTargets) == null ? void 0 : _a[key]) != null ? {} : { targetFrom: "trailing_plus_20" };
  };
  const seoDaily = [
    {
      kpiId: "seo.health_open",
      period: "daily",
      target: 0,
      direction: "at_most",
      label: "Open Google health issues",
      channel: "seo"
    }
  ];
  const seoWeekly = [
    __spreadValues({
      kpiId: "seo.organic_clicks",
      period: "weekly",
      target: t("seo.organic_clicks:weekly", 120),
      direction: "at_least",
      label: "Organic clicks per week",
      channel: "seo"
    }, trailing("seo.organic_clicks:weekly")),
    __spreadValues({
      kpiId: "seo.organic_impressions",
      period: "weekly",
      target: t("seo.organic_impressions:weekly", 2500),
      direction: "at_least",
      label: "Organic impressions per week",
      channel: "seo"
    }, trailing("seo.organic_impressions:weekly")),
    __spreadValues({
      kpiId: "seo.organic_sessions",
      period: "weekly",
      target: t("seo.organic_sessions:weekly", 100),
      direction: "at_least",
      label: "Organic sessions per week (GA4)",
      channel: "seo"
    }, trailing("seo.organic_sessions:weekly")),
    {
      kpiId: "seo.money_urls_indexed_pct",
      period: "weekly",
      target: 100,
      direction: "at_least",
      label: "Money URLs indexed %",
      channel: "seo"
    },
    {
      kpiId: "seo.posts_published",
      period: "weekly",
      target: 1,
      direction: "at_least",
      label: "Posts published this week",
      channel: "seo"
    },
    {
      kpiId: "seo.top10_keywords",
      period: "weekly",
      target: t("seo.top10_keywords:weekly", 25),
      direction: "at_least",
      label: "Keywords in top 10",
      channel: "seo"
    },
    {
      kpiId: "seo.keyword_briefs",
      period: "weekly",
      target: 2,
      direction: "at_least",
      label: "Keyword briefs staged for editor",
      channel: "seo"
    },
    {
      kpiId: "seo.fixes_applied",
      period: "weekly",
      target: 3,
      direction: "at_least",
      label: "Audit fixes marked applied",
      channel: "seo"
    }
  ];
  const seoMonthly = [
    {
      kpiId: "seo.referring_domains",
      period: "monthly",
      target: t("seo.referring_domains:monthly", 50),
      direction: "at_least",
      label: "Referring domains",
      channel: "seo"
    },
    {
      kpiId: "seo.backlink_wins",
      period: "monthly",
      target: t("seo.backlink_wins:monthly", 4),
      direction: "at_least",
      label: "Backlink wins logged (white-hat)",
      channel: "seo"
    },
    {
      kpiId: "seo.posts_published",
      period: "monthly",
      target: 4,
      direction: "at_least",
      label: "Posts published this month",
      channel: "seo"
    }
  ];
  const social = orgRunsSocial(orgId, clients) ? [
    {
      kpiId: "social.posts_published",
      period: "weekly",
      target: t("social.posts_published:weekly", 5),
      direction: "at_least",
      label: "Social posts published this week",
      channel: "social"
    },
    {
      kpiId: "social.posts_published",
      period: "monthly",
      target: t("social.posts_published:monthly", 20),
      direction: "at_least",
      label: "Social posts published this month",
      channel: "social"
    }
  ] : [];
  const ads = orgRunsAds(orgId, now, clients) ? [
    {
      kpiId: "ads.leads",
      period: "weekly",
      target: t("ads.leads:weekly", 3),
      direction: "at_least",
      label: "Paid leads",
      channel: "ads"
    }
  ] : [];
  const outbound = orgRunsOutbound(orgId) ? [
    {
      kpiId: "outbound.replies",
      period: "weekly",
      target: 3,
      direction: "at_least",
      label: "Outbound replies",
      channel: "outbound"
    },
    {
      kpiId: "outbound.emails_sent",
      period: "daily",
      target: outboundEmailTarget(orgId),
      direction: "at_least",
      label: "Outbound emails sent",
      channel: "outbound"
    }
  ] : [];
  return [...seoDaily, ...seoWeekly, ...seoMonthly, ...social, ...ads, ...outbound];
}
function mergeGoals(defaults, overrides) {
  const map = new Map(defaults.map((g) => [`${g.kpiId}:${g.period}`, g]));
  const allowed = new Set(map.keys());
  for (const g of overrides) {
    const key = `${g.kpiId}:${g.period}`;
    if (!allowed.has(key)) continue;
    const base = map.get(key);
    if (base.targetFrom && g.target === base.target) continue;
    const _a = g, { targetFrom: _drop } = _a, saved = __objRest(_a, ["targetFrom"]);
    map.set(key, saved);
  }
  return [...map.values()];
}

// src/marketing-write-gate.ts
var FULL_MARKETING_SURFACES = /* @__PURE__ */ new Set([
  "social",
  "outbound",
  "ads",
  "seo-blog"
]);
function assertMarketingWriteAllowed(input) {
  if (!input.isCustomerOrg) return { ok: true };
  const product = input.product;
  const entitlement = CUSTOMER_MARKETING_ENTITLEMENTS[product];
  if (entitlement.brandLite === "none") {
    return {
      ok: false,
      error: "AuraFlux customers do not get Brand Lite or site marketing writers. Use the video product modules only."
    };
  }
  if (!customerBrandLiteIncluded(product, Boolean(input.fullMarketingAddOn))) {
    return { ok: false, error: "Brand Lite is not entitled for this customer." };
  }
  if (input.surface === "brand-kit" || input.surface === "blog" || input.surface === "drip") {
    if (input.brandLiteApprovedKit === false) {
      return {
        ok: false,
        error: "Approve a Brand Lite kit for this customer before generating marketing copy."
      };
    }
    return { ok: true };
  }
  if (FULL_MARKETING_SURFACES.has(input.surface) && !input.fullMarketingAddOn) {
    return {
      ok: false,
      error: "Full marketing add-on is required for this customer desk."
    };
  }
  if (input.brandLiteApprovedKit === false) {
    return {
      ok: false,
      error: "Approve a Brand Lite kit for this customer before generating marketing copy."
    };
  }
  return { ok: true };
}

// src/meta-ads-token.ts
var META_ADS_TOKEN_CONTRACT_VERSION = "meta-ads-token.v1";
function debugData(json) {
  if (!json || typeof json !== "object") return null;
  const data = json.data;
  if (!data || typeof data !== "object") return null;
  return data;
}
function assessMetaAdsToken(json, expectedAppId) {
  var _a;
  const base = {
    ok: false,
    kind: "other",
    kindLabel: "Unknown token",
    problems: [],
    neverExpires: false,
    expiresAt: null
  };
  const data = debugData(json);
  if (!data) {
    return __spreadProps(__spreadValues({}, base), { problems: ["Meta did not recognize that token. Paste the full token the client generated, with no spaces."] });
  }
  if ((_a = data.error) == null ? void 0 : _a.message) {
    return __spreadProps(__spreadValues({}, base), { problems: [`Meta rejected that token: ${data.error.message}`] });
  }
  if (!data.is_valid) {
    return __spreadProps(__spreadValues({}, base), { problems: ["That token is not valid. It may have been revoked or pasted incompletely. Generate a fresh one and paste it again."] });
  }
  const appId = String(data.app_id || "");
  if (expectedAppId && appId && appId !== expectedAppId) {
    return __spreadProps(__spreadValues({}, base), {
      problems: [
        `That token was generated for a different app (${data.application || appId}), not the brand Meta app (${expectedAppId}). When generating the token, the client must pick the brand Meta app (${expectedAppId}).`
      ]
    });
  }
  const type = String(data.type || "").toUpperCase();
  const kind = type === "SYSTEM_USER" ? "system_user" : type === "USER" ? "user" : "other";
  const kindLabel = kind === "system_user" ? "Client system user token" : kind === "user" ? "Facebook user token" : `${type || "Unknown"} token`;
  const problems = [];
  if (kind === "other") {
    problems.push(
      `That is a ${type || "unknown"}-type token. Ads reads need a system user token (best) or a user token generated for the brand Meta app with ads access.`
    );
  }
  const scopes = Array.isArray(data.scopes) ? data.scopes.map((s) => String(s)) : [];
  if (scopes.length && !scopes.includes("ads_read") && !scopes.includes("ads_management")) {
    problems.push(
      "That token does not include ads_read. Regenerate it and select ads_read (add ads_management only if the client wants Staff to change campaigns)."
    );
  }
  const expiresRaw = typeof data.expires_at === "number" ? data.expires_at : null;
  const neverExpires = expiresRaw === 0;
  const expiresAt = expiresRaw && expiresRaw > 0 ? new Date(expiresRaw * 1e3).toISOString() : null;
  return {
    ok: problems.length === 0,
    kind,
    kindLabel,
    problems,
    neverExpires,
    expiresAt
  };
}

// src/naming.ts
var MODULE_NAMING_VERSION = "naming.v1";
var MODULE_VERTICALS = ["school", "service", "video", "referral"];
var PRODUCT_VERTICAL = {
  pavilion: "school",
  businessrocket: "service",
  auraflux: "video",
  rcg: "referral"
};
var VERTICAL_LABEL = {
  school: "School brand",
  service: "Service brand",
  video: "Video brand",
  referral: "Referral brand"
};
var VERTICAL_AUDIENCE = {
  neutral: { member: "member", members: "members", org: "organization", team: "team", portal: "Member portal" },
  school: { member: "family", members: "families", org: "school", team: "board and volunteers", portal: "Family portal" },
  service: { member: "customer", members: "customers", org: "business", team: "team", portal: "Customer portal" },
  video: { member: "creator", members: "creators", org: "channel", team: "team", portal: "Creator portal" },
  referral: { member: "contact", members: "contacts", org: "brand", team: "owners", portal: "Contact portal" }
};
var VERTICAL_MODULE_NAMING = {
  "site.home": {
    school: { label: "School home", summary: "Home page families and the community land on" },
    service: { label: "Business home", summary: "Home page customers land on, with booking calls to action" }
  },
  "site.marketing_pages": {
    school: { label: "PTO info pages", summary: "About, board, contact, volunteer, legal" },
    service: { label: "Company pages", summary: "About, team, service area, contact, legal" }
  },
  "site.events": {
    school: { label: "School events", summary: "Family nights, fundraisers, and meetings" },
    service: { label: "Workshops and events", summary: "Open houses, workshops, and seasonal promos" }
  },
  "site.retail": {
    school: { label: "School store", summary: "Spirit wear catalog, cart, and checkout" }
  },
  "site.membership_public": {
    school: { label: "PTO membership", summary: "Join the PTO and add extras at checkout" },
    service: { label: "Service plans", summary: "Maintenance plans and add-ons customers buy online" }
  },
  "site.signups": {
    school: { label: "Volunteer sign-ups", summary: "Volunteer and event sign-up pages" },
    service: { label: "Booking sign-ups", summary: "Appointment and time-slot sign-up pages" }
  },
  "site.surveys": {
    school: { label: "Family surveys", summary: "Survey families and see results" },
    service: { label: "Customer surveys", summary: "Feedback forms and results" }
  },
  "site.blog": {
    school: { label: "PTO blog", summary: "News and stories for families" },
    service: { label: "Company blog", summary: "Tips, news, and local service posts" }
  },
  "portal.family": {
    school: { label: "Family portal", summary: "Signed-in home for parents and their students" },
    service: { label: "Customer portal", summary: "Signed-in home for customers: jobs, estimates, invoices" }
  },
  "portal.membership": {
    school: { label: "Membership and add-ons", summary: "Families join, renew, and add extras" },
    service: { label: "Plans and add-ons", summary: "Customers manage service plans and renewals" }
  },
  "portal.messages": {
    school: { label: "Family inbox", summary: "Messages from the PTO to parents" },
    service: { label: "Customer inbox", summary: "Messages between your office and customers" }
  },
  "portal.community": {
    school: { label: "Community feed", summary: "Grade, class, and committee posts" },
    service: { label: "Customer updates", summary: "Announcements and updates for customers" }
  },
  "staff.membership": {
    school: { label: "Membership admin", summary: "Manage PTO membership, add-ons, and invites" },
    service: { label: "Plans admin", summary: "Manage service plans, add-ons, and invites" }
  },
  "staff.members": {
    school: { label: "Family lookup", summary: "Find a family, see students, act as them for support" },
    service: { label: "Customer lookup", summary: "Find a customer, see their history, act as them for support" }
  },
  "staff.messages": {
    school: { label: "Message families", summary: "Send notes to family inboxes" },
    service: { label: "Message customers", summary: "Send notes to customer inboxes" }
  },
  "staff.community": {
    school: { label: "Community moderation", summary: "Pin and hide family posts" },
    service: { label: "Updates moderation", summary: "Pin and hide customer posts" }
  },
  "staff.events": {
    school: { label: "School events admin", summary: "Create and manage family events" },
    service: { label: "Events admin", summary: "Create and manage workshops and promos" }
  },
  "staff.signups": {
    school: { label: "Volunteer sheets", summary: "Volunteer and shift sheets" },
    service: { label: "Shift and appointment sheets", summary: "Crew shifts and appointment slots" }
  },
  "staff.comms": {
    school: { label: "Comms calendar", summary: "School-year communications plan" },
    service: { label: "Marketing calendar", summary: "Campaigns and customer communications plan" }
  },
  "staff.newsletter": {
    school: { label: "Broadcasts", summary: "One-off family newsletter sends to a list" },
    service: { label: "Nurture sequences", summary: "Opt-in welcome and follow-ups for customers" }
  },
  "staff.pos": {
    school: { label: "Event-day POS", summary: "Card sales at events and pickups" },
    service: { label: "Field payments", summary: "Take card payments on site" }
  },
  "staff.budget": {
    school: { label: "PTO budget", summary: "Budget lines vs actuals with bank sync for the treasurer" },
    service: { label: "Budget", summary: "Budget lines vs actuals with bank sync" }
  },
  "staff.expenses": {
    school: { label: "Reimbursements", summary: "Volunteer reimbursement requests and approvals" },
    service: { label: "Expenses", summary: "Team expense and reimbursement queue" }
  },
  "staff.timesheets": {
    school: { label: "Instructor timesheets", summary: "Enrichment instructor and contractor hours" },
    service: { label: "Crew timesheets", summary: "Technician and contractor hours" }
  },
  "staff.tax": {
    school: { label: "W-9 / 990 helpers", summary: "Contractor W-9s and the PTO 990 worksheet" },
    service: { label: "W-9 helpers", summary: "Contractor W-9 worksheets" }
  },
  "staff.check_in": {
    school: { label: "Event check-in", summary: "Tablet check-in at the door" },
    service: { label: "Appointment check-in", summary: "Tablet check-in for walk-ins and appointments" }
  },
  "staff.directory_print": {
    school: { label: "Family directory", summary: "Printable family and student directory" },
    service: { label: "Customer directory", summary: "Printable customer contact list" }
  },
  "staff.sms": {
    school: { label: "Text families", summary: "Mass text messages to families" },
    service: { label: "Text customers", summary: "Appointment reminders and mass texts" }
  }
};
var VERTICAL_PRESET_NAMING = {
  "pavilion-customer": { label: "Pavilion school", summary: "New Pavilion school. Everything in the demo except legacy CMS and the owner fleet console." },
  "br-starter": { label: "Business Rocket starter", summary: "Starter features for a Business Rocket client. Not a trial." },
  "flippa-lead-site": {
    label: "Marketplace: Local Lead Site",
    summary: "Visitor site App for Flippa. No member portal or trades."
  },
  "flippa-trades-os": {
    label: "Marketplace: Field Service OS",
    summary: "Site + client portal + Staff trades. First Flippa App listing."
  },
  "flippa-membership": {
    label: "Marketplace: Membership Portal",
    summary: "Membership site + family portal + Staff members."
  },
  "flippa-programs": {
    label: "Marketplace: Programs & Enrichment",
    summary: "Programs catalog + portal enroll + Staff programs."
  },
  "flippa-events-volunteer": {
    label: "Marketplace: Events & Volunteer",
    summary: "Events, sign-up sheets, and Staff ops."
  },
  "flippa-retail": {
    label: "Marketplace: Retail / Store",
    summary: "Store, POS, discounts, and portal store card."
  },
  "flippa-fundraising": {
    label: "Marketplace: Fundraising",
    summary: "Fundraising, donate, P2P, and portal raise."
  },
  "cedar-grove": {
    label: "Cedar Grove (community portal)",
    summary: "Clone of the Cedar Grove baseline with your organization name. Full Pavilion customer surfaces."
  },
  fieldlane: {
    label: "Fieldlane (field service)",
    summary: "Clone of the Fieldlane baseline with your business name. Site, client portal, and Staff trades."
  },
  "flippa-school-full": {
    label: "Marketplace: School / PTO Full Stack",
    summary: "Full Pavilion customer surfaces for Flippa. No legacy CMS."
  }
};
function verticalForScope(scope) {
  return scope === "hskrg" ? null : PRODUCT_VERTICAL[scope];
}
function moduleNaming(module2, scope) {
  var _a;
  const vertical = verticalForScope(scope);
  const named = vertical ? (_a = VERTICAL_MODULE_NAMING[module2.id]) == null ? void 0 : _a[vertical] : void 0;
  return named != null ? named : { label: module2.label, summary: module2.summary };
}
function nameModulesFor(modules, scope) {
  return modules.map((module2) => __spreadValues(__spreadValues({}, module2), moduleNaming(module2, scope)));
}
function namedModulesForProduct(product) {
  return nameModulesFor(modulesForProduct(product), product);
}
function namePresetsFor(presets, scope) {
  if (scope === "hskrg") return [...presets];
  return presets.map((preset) => {
    const named = VERTICAL_PRESET_NAMING[preset.id];
    return named && preset.product === scope ? __spreadProps(__spreadValues({}, preset), { label: named.label, notes: named.summary }) : preset;
  });
}
function namedPresetsForProduct(product) {
  return namePresetsFor(
    MODULE_PRESETS.filter((preset) => preset.product === product),
    product
  );
}
var VERTICAL_FORBIDDEN_WORDS = {
  neutral: /\b(famil(y|ies)|parents?|students?|PTO|school|grade|customers?|clients?)\b/i,
  school: /\b(customers?|clients?|crew|technicians?|jobs?|invoices?)\b/i,
  service: /\b(famil(y|ies)|parents?|students?|PTO|school|grade|volunteers?|board|990)\b/i,
  video: /\b(famil(y|ies)|parents?|students?|PTO|school)\b/i,
  referral: /\b(famil(y|ies)|parents?|students?|PTO|school|grade)\b/i
};

// src/orders.ts
var ORDER_PRODUCTS = ["pavilion", "businessrocket"];
var ORDER_STAGES = [
  "building",
  "built",
  "needs_review",
  "signed_off",
  "domain",
  "welcomed",
  "live",
  "removed"
];
var ORDER_ACTIONS = [
  "retry",
  "preview-link",
  "sign-off",
  "set-domain",
  "check-domain",
  "hand-off",
  "resend-login",
  "remove-test"
];
var CUSTOMIZING = ["built", "welcomed"];
var PRE_HANDOFF = ["built", "welcomed", "signed_off", "domain"];
function orderActionBlocked(action, order) {
  if (order.stage === "removed") return "This order was removed.";
  switch (action) {
    case "retry":
      return order.stage === "needs_review" || order.stage === "building" ? null : "Only a failed or stuck build can be retried.";
    case "remove-test":
      if (!order.testMode) return "Only test-mode orders can be removed here. Live orders are removed 30 days after a cancel.";
      return order.stage === "building" ? "Wait for the build to finish, then remove it." : null;
    case "preview-link":
      return PRE_HANDOFF.includes(order.stage) ? null : "Preview links are for sites that are not handed off yet.";
    case "sign-off":
      return CUSTOMIZING.includes(order.stage) ? null : "Sign-off comes after the build and before the domain.";
    case "set-domain":
      return order.stage === "signed_off" || order.stage === "domain" ? null : "Mark the customer sign-off on the temp site first.";
    case "check-domain":
      return order.stage === "domain" && order.primaryDomain ? null : "Set the primary domain first.";
    case "hand-off":
      if (order.billing === "cancelled") {
        return "This customer cancelled. Reactivate the subscription before handing off.";
      }
      if (order.stage === "domain" && order.primaryDomain) return null;
      if (order.stage === "signed_off" && order.testMode) return null;
      return order.stage === "signed_off" ? "Set the primary domain and wait for it to resolve before handing off." : "Hand-off needs customer sign-off and a resolving primary domain.";
    case "resend-login":
      return order.stage === "live" ? null : "The customer gets a login only at hand-off.";
  }
}
var BRAND_DOMAIN_ROOTS = ["onpavilion.com", "businessrocket.ai", "auraflux.co", "vercel.app"];
var BRAND_EXACT_HOSTS = /* @__PURE__ */ new Set(["hskrg.com", "www.hskrg.com", "platform.hskrg.com", "builds.hskrg.com"]);
var MULTI_PART_SUFFIXES = /* @__PURE__ */ new Set([
  "co.uk",
  "org.uk",
  "ac.uk",
  "gov.uk",
  "me.uk",
  "com.au",
  "org.au",
  "net.au",
  "edu.au",
  "co.nz",
  "org.nz",
  "co.za",
  "com.br",
  "com.mx",
  "co.jp",
  "co.in",
  "k12.ca.us"
]);
var labelPattern = new RegExp("^(?!-)[a-z0-9-]{1,63}(?<!-)$");
function normalizeCustomerDomain(input, opts = {}) {
  var _a;
  let host = input.trim().toLowerCase();
  host = host.replace(/^[a-z][a-z0-9+.-]*:\/\//, "");
  host = host.split(/[/?#]/)[0] || "";
  host = host.replace(/:\d+$/, "").replace(/\.$/, "");
  if (!host) return { ok: false, error: "Enter the customer domain, like example.org." };
  if (/\s|@/.test(host)) return { ok: false, error: "A domain has no spaces or @." };
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.includes(":")) {
    return { ok: false, error: "Enter a domain name, not an IP address." };
  }
  const labels = host.split(".");
  if (labels.length < 2 || host.length > 253 || !labels.every((label) => labelPattern.test(label))) {
    return { ok: false, error: "That is not a valid domain name." };
  }
  const tld = labels[labels.length - 1];
  if (!/^(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/.test(tld)) {
    return { ok: false, error: "That is not a valid domain name." };
  }
  if (MULTI_PART_SUFFIXES.has(host)) return { ok: false, error: "That is a public suffix, not a domain." };
  const roots = [...BRAND_DOMAIN_ROOTS, ...(_a = opts.reservedDomainRoots) != null ? _a : configuredReservedDomainRoots()];
  if (BRAND_EXACT_HOSTS.has(host) || roots.some((root) => host === root || host.endsWith(`.${root}`))) {
    return { ok: false, error: "That is one of our own domains. Enter the customer domain." };
  }
  return { ok: true, domain: host };
}
function registrableDomain(domain) {
  const labels = domain.split(".");
  const lastTwo = labels.slice(-2).join(".");
  const lastThree = labels.slice(-3).join(".");
  if (MULTI_PART_SUFFIXES.has(lastThree) && labels.length >= 4) return labels.slice(-4).join(".");
  if (MULTI_PART_SUFFIXES.has(lastTwo) && labels.length >= 3) return lastThree;
  return lastTwo;
}
function companionDomain(domain) {
  const zone = registrableDomain(domain);
  if (domain === zone) return `www.${zone}`;
  if (domain === `www.${zone}`) return zone;
  return null;
}
function customerDomainRecords(domain) {
  const zone = registrableDomain(domain);
  const record = (host) => host === zone ? { zone, type: "A", name: "@", value: "76.76.21.21", proxied: false } : { zone, type: "CNAME", name: host.slice(0, -(zone.length + 1)), value: "cname.vercel-dns.com", proxied: false };
  const twin = companionDomain(domain);
  return twin ? [record(domain), record(twin)] : [record(domain)];
}
var ORDER_BILLING_STATES = ["paid", "past_due", "cancelled"];
var ORDER_BILLING_EVENTS = [
  "payment_failed",
  "payment_recovered",
  "cancelled",
  "reactivated"
];
var ORDER_REMOVAL_DAYS = 30;
function checkoutPaymentBuilds(paymentStatus) {
  return paymentStatus === "paid" || paymentStatus === "no_payment_required";
}
function orderRemovalDate(cancelledAt) {
  return new Date(cancelledAt.getTime() + ORDER_REMOVAL_DAYS * 24 * 60 * 60 * 1e3);
}
function applyOrderBillingEvent(state, event, occurredAt) {
  if (state.stage === "removed") return state;
  switch (event) {
    case "payment_failed":
      return state.billing === "cancelled" ? state : __spreadProps(__spreadValues({}, state), { billing: "past_due" });
    case "payment_recovered":
      return state.billing === "past_due" ? __spreadProps(__spreadValues({}, state), { billing: "paid" }) : state;
    case "cancelled":
      if (state.billing === "cancelled") return state;
      return __spreadProps(__spreadValues({}, state), {
        billing: "cancelled",
        removeAfter: orderRemovalDate(occurredAt).toISOString()
      });
    case "reactivated":
      return __spreadProps(__spreadValues({}, state), { billing: "paid", removeAfter: null });
  }
}
function orderBillingEventFromStripe(input) {
  const firstInvoice = input.billingReason === "subscription_create";
  switch (input.type) {
    case "customer.subscription.deleted":
      return "cancelled";
    case "invoice.payment_failed":
      return firstInvoice ? null : "payment_failed";
    case "invoice.paid":
      return firstInvoice ? null : "payment_recovered";
    case "customer.subscription.updated":
      if (input.subscriptionStatus === "past_due" || input.subscriptionStatus === "unpaid") return "payment_failed";
      if (input.subscriptionStatus === "active") return "payment_recovered";
      return null;
    default:
      return null;
  }
}
function orderFromTestCheckout(stripeCheckoutSessionId) {
  return typeof stripeCheckoutSessionId === "string" && stripeCheckoutSessionId.startsWith("cs_test_");
}
function orderDueForRemoval(state, now) {
  if (state.stage === "removed" || state.billing !== "cancelled" || !state.removeAfter) return false;
  return new Date(state.removeAfter).getTime() <= now.getTime();
}
function orderPitch(intake) {
  const kind = intake.product === "businessrocket" ? "service business" : "school parent organization";
  const site = intake.websiteUrl ? ` Current website: ${intake.websiteUrl}.` : "";
  return `${intake.customerName} is a ${kind} that bought online at checkout.${site}`;
}
var productSet2 = new Set(ORDER_PRODUCTS);
var eventSet = new Set(ORDER_BILLING_EVENTS);
var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function text2(record, key, issues, required = false) {
  const value = record[key];
  if (value == null || value === "") {
    if (required) issues.push({ path: key, message: "is required" });
    return void 0;
  }
  if (typeof value !== "string") {
    issues.push({ path: key, message: "must be a string" });
    return void 0;
  }
  const trimmed = value.trim();
  if (required && !trimmed) issues.push({ path: key, message: "is required" });
  return trimmed || void 0;
}
function orderProduct(value, issues) {
  if (typeof value !== "string" || !productSet2.has(value)) {
    issues.push({ path: "product", message: `must be one of ${ORDER_PRODUCTS.join(", ")}` });
    return void 0;
  }
  return value;
}
function optional(key, value) {
  return value ? { [key]: value } : {};
}
function parsePaidOrderIntake(value) {
  var _a;
  if (!isRecord(value)) {
    throw new ContractValidationError("PaidOrderIntake", [{ path: "$", message: "must be an object" }]);
  }
  const issues = [];
  const product = orderProduct(value.product, issues);
  const stripeCheckoutSessionId = text2(value, "stripeCheckoutSessionId", issues, true);
  const customerName = text2(value, "customerName", issues, true);
  const adminEmail = text2(value, "adminEmail", issues, true);
  if (adminEmail && !emailPattern.test(adminEmail)) {
    issues.push({ path: "adminEmail", message: "must be a valid email address" });
  }
  let amountCents;
  if (value.amountCents != null) {
    if (typeof value.amountCents !== "number" || !Number.isInteger(value.amountCents) || value.amountCents < 0) {
      issues.push({ path: "amountCents", message: "must be a whole number of cents" });
    } else {
      amountCents = value.amountCents;
    }
  }
  const fields = {
    stripeCustomerId: text2(value, "stripeCustomerId", issues),
    stripeSubscriptionId: text2(value, "stripeSubscriptionId", issues),
    offerId: text2(value, "offerId", issues),
    firstName: text2(value, "firstName", issues),
    lastName: text2(value, "lastName", issues),
    websiteUrl: text2(value, "websiteUrl", issues),
    modulePresetId: text2(value, "modulePresetId", issues),
    currency: text2(value, "currency", issues)
  };
  let managedHostingAddOn;
  if (value.managedHostingAddOn != null) {
    if (typeof value.managedHostingAddOn !== "boolean") {
      issues.push({ path: "managedHostingAddOn", message: "must be a boolean" });
    } else {
      managedHostingAddOn = value.managedHostingAddOn;
    }
  }
  if (issues.length || !product || !stripeCheckoutSessionId || !customerName || !adminEmail) {
    throw new ContractValidationError("PaidOrderIntake", issues);
  }
  return __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
    product,
    stripeCheckoutSessionId,
    customerName,
    adminEmail: adminEmail.toLowerCase()
  }, optional("stripeCustomerId", fields.stripeCustomerId)), optional("stripeSubscriptionId", fields.stripeSubscriptionId)), optional("offerId", fields.offerId)), optional("firstName", fields.firstName)), optional("lastName", fields.lastName)), optional("websiteUrl", fields.websiteUrl)), optional("modulePresetId", fields.modulePresetId)), optional("currency", (_a = fields.currency) == null ? void 0 : _a.toUpperCase())), managedHostingAddOn != null ? { managedHostingAddOn } : {}), amountCents != null ? { amountCents } : {});
}
function safeParsePaidOrderIntake(value) {
  return safeParse(parsePaidOrderIntake, value);
}
function parsePaidOrderBillingUpdate(value) {
  if (!isRecord(value)) {
    throw new ContractValidationError("PaidOrderBillingUpdate", [{ path: "$", message: "must be an object" }]);
  }
  const issues = [];
  const product = orderProduct(value.product, issues);
  const event = typeof value.event === "string" && eventSet.has(value.event) ? value.event : void 0;
  if (!event) issues.push({ path: "event", message: `must be one of ${ORDER_BILLING_EVENTS.join(", ")}` });
  const occurredAt = text2(value, "occurredAt", issues, true);
  if (occurredAt && Number.isNaN(Date.parse(occurredAt))) {
    issues.push({ path: "occurredAt", message: "must be an ISO date" });
  }
  const stripeCheckoutSessionId = text2(value, "stripeCheckoutSessionId", issues);
  const stripeCustomerId = text2(value, "stripeCustomerId", issues);
  const stripeSubscriptionId = text2(value, "stripeSubscriptionId", issues);
  if (!stripeCheckoutSessionId && !stripeCustomerId && !stripeSubscriptionId) {
    issues.push({ path: "$", message: "needs a Stripe checkout session, customer, or subscription id" });
  }
  if (issues.length || !product || !event || !occurredAt) {
    throw new ContractValidationError("PaidOrderBillingUpdate", issues);
  }
  return __spreadValues(__spreadValues(__spreadValues({
    product,
    event,
    occurredAt: new Date(occurredAt).toISOString()
  }, optional("stripeCheckoutSessionId", stripeCheckoutSessionId)), optional("stripeCustomerId", stripeCustomerId)), optional("stripeSubscriptionId", stripeSubscriptionId));
}
function safeParsePaidOrderBillingUpdate(value) {
  return safeParse(parsePaidOrderBillingUpdate, value);
}

// src/package-stamp.ts
var HSKRG_PACKAGE_STAMP = "2026-11-18-sync-proof";

// src/partnerships.ts
var PARTNERSHIPS_CONTRACT_VERSION = "partnerships.v1";
var PARTNERSHIP_BRANDS = ["pavilion", "businessrocket", "auraflux"];
var PARTNERSHIP_BRAND_LABEL = {
  pavilion: "Pavilion",
  businessrocket: "Business Rocket",
  auraflux: "AuraFlux"
};
var PARTNERSHIP_TYPES = [
  "affiliate",
  "sponsorship_outbound",
  "sponsorship_inbound",
  "brand_collab"
];
var PARTNERSHIP_STAGES = ["applied", "approved", "active", "paused", "declined"];
var PARTNERSHIP_COMMISSION_TYPES = ["percentage", "flat_recurring", "flat_one_time"];
var AFFILIATE_PAYOUT_PREFERENCES = ["ach", "paypal"];
var AFFILIATE_PAYOUT_STATUSES = ["pending", "processing", "paid"];
var AFFILIATE_EVENT_KINDS = ["click", "conversion"];
var AFFILIATE_EVENT_STATUSES = ["pending", "converted"];
var PARTNER_PROSPECT_STATUSES = [
  "identified",
  "contacted",
  "negotiating",
  "converted"
];
var AFFILIATE_BRAND_ORIGIN = {
  pavilion: "https://www.onpavilion.com",
  businessrocket: "https://businessrocket.ai",
  auraflux: "https://auraflux.co"
};
var AFFILIATE_COMP_PLANS = {
  pavilion: [
    {
      id: "standard",
      title: "Standard",
      rule: "20% recurring monthly on Care and Growth plans",
      detail: "Paid when the referred school stays active. Payouts monthly."
    },
    {
      id: "build",
      title: "Build bonus",
      rule: "$200 flat for each completed one-time build",
      detail: "Credits after kickoff when the school goes live."
    }
  ],
  businessrocket: [
    {
      id: "standard",
      title: "Standard",
      rule: "20% recurring monthly on Agency and Growth plans",
      detail: "Recurring while the referred client stays billed."
    },
    {
      id: "website",
      title: "Website project",
      rule: "10% of the one-time Website project fee",
      detail: "Paid after the customer signs and pays the build invoice."
    }
  ],
  auraflux: [
    {
      id: "agency",
      title: "Agency",
      rule: "20% recurring monthly on Agency plans",
      detail: "Recurring while the referred operator stays on Agency."
    },
    {
      id: "creator",
      title: "Creator",
      rule: "15% recurring monthly on Creator plans",
      detail: "Recurring while the referred creator stays billed."
    }
  ]
};
var AFFILIATE_DEFAULT_STAGE = "applied";
function isPartnershipBrandId(v) {
  return typeof v === "string" && PARTNERSHIP_BRANDS.includes(v);
}
function isPartnershipType(v) {
  return typeof v === "string" && PARTNERSHIP_TYPES.includes(v);
}
function isPartnershipStage(v) {
  return typeof v === "string" && PARTNERSHIP_STAGES.includes(v);
}
function isPartnershipCommissionType(v) {
  return typeof v === "string" && PARTNERSHIP_COMMISSION_TYPES.includes(v);
}
function isAffiliatePayoutPreference(v) {
  return typeof v === "string" && AFFILIATE_PAYOUT_PREFERENCES.includes(v);
}
function isAffiliatePayoutStatus(v) {
  return typeof v === "string" && AFFILIATE_PAYOUT_STATUSES.includes(v);
}
function isAffiliateEventKind(v) {
  return typeof v === "string" && AFFILIATE_EVENT_KINDS.includes(v);
}
function isAffiliateEventStatus(v) {
  return typeof v === "string" && AFFILIATE_EVENT_STATUSES.includes(v);
}
function isPartnerProspectStatus(v) {
  return typeof v === "string" && PARTNER_PROSPECT_STATUSES.includes(v);
}
function partnershipOverview(rows2) {
  const affiliates = rows2.filter((r) => r.type === "affiliate");
  return {
    activeAffiliates: affiliates.filter((r) => r.stage === "active").length,
    totalReferredRevenue: affiliates.reduce((sum, r) => sum + (Number(r.totalRevenueGenerated) || 0), 0),
    outstandingPayouts: affiliates.reduce((sum, r) => sum + (Number(r.totalPayoutsDue) || 0), 0)
  };
}
function affiliatePortalOverview(row) {
  const paid = row.payouts.filter((p) => (p.status || "paid") === "paid").reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  const earnings = Math.max(0, Number(row.totalRevenueGenerated) || 0);
  return {
    clicks: Number(row.clicks) || 0,
    conversions: Number(row.conversions) || 0,
    earnings,
    payoutDue: Math.max(0, Number(row.totalPayoutsDue) || Math.max(0, earnings - paid))
  };
}
function buildAffiliateReferralLink(brandId, code, opts = {}) {
  var _a, _b;
  const origin = (opts.origin || AFFILIATE_BRAND_ORIGIN[brandId] || "").replace(/\/$/, "");
  const path = ((_a = opts.path) == null ? void 0 : _a.startsWith("/")) ? opts.path : opts.path ? `/${opts.path}` : "/";
  const url = new URL(`${origin}${path}`);
  url.searchParams.set("ref", code.trim());
  if ((_b = opts.campaign) == null ? void 0 : _b.trim()) url.searchParams.set("utm_campaign", opts.campaign.trim());
  url.searchParams.set("utm_source", "affiliate");
  url.searchParams.set("utm_medium", "referral");
  return url.toString();
}
function partnerProspectStatusLabel(status) {
  switch (status) {
    case "identified":
      return "Identified";
    case "contacted":
      return "Contacted";
    case "negotiating":
      return "Negotiating";
    case "converted":
      return "Converted";
    default:
      return status;
  }
}
function formatCommission(type, rate) {
  if (type == null || rate == null || !Number.isFinite(rate)) return "-";
  if (type === "percentage") return `${rate}%`;
  if (type === "flat_recurring") return `$${rate}/mo`;
  return `$${rate}`;
}
function stageLabel(stage) {
  switch (stage) {
    case "applied":
      return "Applied";
    case "approved":
      return "Approved";
    case "active":
      return "Active";
    case "paused":
      return "Paused";
    case "declined":
      return "Declined";
    default:
      return stage;
  }
}

// src/prospects.ts
var PROSPECTS_CONTRACT_VERSION = "prospects.v1";
var PROSPECT_SOURCES = [
  "nces-ccd",
  "osm",
  "google-places",
  "youtube",
  "kick",
  "twitch",
  "propublica"
];
var BR_TRADE_QUERIES = [
  "HVAC",
  "plumber",
  "electrician",
  "roofer",
  "roofing contractor",
  "landscaper",
  "painter",
  "general contractor"
];
var BR_PLACES_METROS = [
  { label: "Loudoun VA", query: "Loudoun County VA", county: "Loudoun", state: "VA" },
  { label: "Fairfax VA", query: "Fairfax County VA", county: "Fairfax", state: "VA" },
  { label: "Prince William VA", query: "Prince William County VA", county: "Prince William", state: "VA" },
  { label: "Arlington VA", query: "Arlington VA", county: "Arlington", state: "VA" },
  { label: "Alexandria VA", query: "Alexandria VA", county: "Alexandria", state: "VA" },
  { label: "Falls Church VA", query: "Falls Church VA", county: "Falls Church", state: "VA" },
  { label: "Fairfax City VA", query: "Fairfax City VA", county: "Fairfax City", state: "VA" },
  { label: "Fauquier VA", query: "Fauquier County VA", county: "Fauquier", state: "VA" },
  { label: "Stafford VA", query: "Stafford County VA", county: "Stafford", state: "VA" },
  { label: "Spotsylvania VA", query: "Spotsylvania County VA", county: "Spotsylvania", state: "VA" },
  { label: "Fredericksburg VA", query: "Fredericksburg VA", county: "Fredericksburg", state: "VA" },
  { label: "Richmond VA", query: "Richmond VA", county: "Richmond", state: "VA" },
  { label: "Henrico VA", query: "Henrico County VA", county: "Henrico", state: "VA" },
  { label: "Chesterfield VA", query: "Chesterfield County VA", county: "Chesterfield", state: "VA" },
  { label: "Virginia Beach VA", query: "Virginia Beach VA", county: "Virginia Beach", state: "VA" },
  { label: "Norfolk VA", query: "Norfolk VA", county: "Norfolk", state: "VA" },
  { label: "Chesapeake VA", query: "Chesapeake VA", county: "Chesapeake", state: "VA" },
  { label: "Montgomery MD", query: "Montgomery County MD", county: "Montgomery", state: "MD" },
  { label: "Prince Georges MD", query: "Prince George's County MD", county: "Prince George's", state: "MD" },
  { label: "Howard MD", query: "Howard County MD", county: "Howard", state: "MD" },
  { label: "Anne Arundel MD", query: "Anne Arundel County MD", county: "Anne Arundel", state: "MD" },
  { label: "Baltimore MD", query: "Baltimore MD", county: "Baltimore", state: "MD" },
  { label: "Baltimore County MD", query: "Baltimore County MD", county: "Baltimore County", state: "MD" },
  { label: "Frederick MD", query: "Frederick County MD", county: "Frederick", state: "MD" },
  { label: "Washington DC", query: "Washington DC", county: "District of Columbia", state: "DC" }
];
var OUTBOUND_MONTHLY_PROSPECT_TARGET = 1e3;
var PLACES_API_BILLABLE_DISABLED = "Places API is disabled (Rob, 2026-10-30). Do not call Places Text Search. Set ALLOW_PLACES_BILLABLE=1 only after an explicit cost approval.";
function assertPlacesBillableAllowed() {
  var _a;
  if (((_a = process.env.ALLOW_PLACES_BILLABLE) == null ? void 0 : _a.trim()) === "1") return;
  throw new Error(PLACES_API_BILLABLE_DISABLED);
}
function placesBillableAllowed() {
  var _a;
  return ((_a = process.env.ALLOW_PLACES_BILLABLE) == null ? void 0 : _a.trim()) === "1";
}
var PROSPECT_BRANDS = ["pavilion", "businessrocket", "auraflux"];
var AF_RISING_SUBS_MIN = 1e4;
var AF_RISING_SUBS_MAX = 25e3;
var AF_CREATOR_SUBS_MIN = 25e3;
var AF_CREATOR_SUBS_MAX = 25e4;
var AF_AGENCY_SUBS_MIN = 25e4;
var AF_AGENCY_SUBS_MAX = 1e6;
var AF_KICK_SOFT_CATEGORY_SUBS_MIN = 2500;
function afSubscriberBand(band = "creator") {
  if (band === "agency") return { min: AF_AGENCY_SUBS_MIN, max: AF_AGENCY_SUBS_MAX };
  if (band === "rising") return { min: AF_RISING_SUBS_MIN, max: AF_RISING_SUBS_MAX };
  return { min: AF_CREATOR_SUBS_MIN, max: AF_CREATOR_SUBS_MAX };
}
function inAfSubscriberBand(count, band = "creator") {
  const { min, max } = afSubscriberBand(band);
  return Number.isFinite(count) && count >= min && count <= max;
}
function normalizeAfKickCategoryKey(category) {
  return String(category || "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}
function isAfKickSoftFloorCategory(category) {
  const key = normalizeAfKickCategoryKey(category);
  if (!key) return false;
  if (key === "asmr" || key.startsWith("asmr-")) return true;
  if (key === "just-chatting" || key.startsWith("just-chatting")) return true;
  if (key === "pools") return true;
  if (key.startsWith("pools-") && (key.includes("hot-tub") || key.includes("bikini"))) return true;
  return false;
}
function afKickSubscriberFloor(category) {
  return isAfKickSoftFloorCategory(category) ? AF_KICK_SOFT_CATEGORY_SUBS_MIN : AF_RISING_SUBS_MIN;
}
function afKickBandForFollowers(count, category) {
  if (!Number.isFinite(count) || count <= 0) return null;
  if (count >= AF_AGENCY_SUBS_MIN && count <= AF_AGENCY_SUBS_MAX) return "agency";
  if (count >= AF_CREATOR_SUBS_MIN && count <= AF_CREATOR_SUBS_MAX) return "creator";
  const risingMin = afKickSubscriberFloor(category);
  if (count >= risingMin && count <= AF_RISING_SUBS_MAX) return "rising";
  return null;
}
function inAfKickPoolBands(count, category, bands = ["rising", "creator"]) {
  const band = afKickBandForFollowers(count, category);
  return Boolean(band && bands.includes(band));
}
var AF_LONG_FORM_MIN_SECONDS = 20 * 60;
var AF_YOUTUBE_LONG_UPLOADS_MIN = 3;
var AF_LONG_FORM_WINDOW_DAYS = 90;
var AF_TWITCH_AVG_STREAM_MIN_SECONDS = 60 * 60;
var AF_LONG_FORM_PLAYLIST_PATTERN = /\b(podcasts?|vods?|full[\s-]?(?:streams?|episodes?|shows?|livestreams?)|stream[\s-]?(?:archive|vods?|replays?)|livestream(?:s|\s+archive)?)\b/i;
function longFormFlag(value) {
  return value ? "yes" : "no";
}
function parseIsoDurationSeconds(iso) {
  const m = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/i.exec((iso || "").trim());
  if (!m) return 0;
  const [d, h, min, s] = [m[1], m[2], m[3], m[4]].map((v) => Number(v || 0));
  return d * 86400 + h * 3600 + min * 60 + s;
}
function parseTwitchDurationSeconds(raw) {
  const m = /^(?:(\d+)d)?(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i.exec((raw || "").trim());
  if (!m) return 0;
  const [d, h, min, s] = [m[1], m[2], m[3], m[4]].map((v) => Number(v || 0));
  return d * 86400 + h * 3600 + min * 60 + s;
}
function isYoutubeLongForm(input) {
  var _a, _b;
  const long = input.uploads.filter((u) => u.durationSeconds > AF_LONG_FORM_MIN_SECONDS).length;
  if (long >= AF_YOUTUBE_LONG_UPLOADS_MIN) return true;
  const now = (_a = input.now) != null ? _a : Date.now();
  const cutoff = now - AF_LONG_FORM_WINDOW_DAYS * 864e5;
  return ((_b = input.playlists) != null ? _b : []).some((p) => {
    if (!AF_LONG_FORM_PLAYLIST_PATTERN.test(p.title || "")) return false;
    const at = p.updatedAt == null ? NaN : new Date(p.updatedAt).getTime();
    return Number.isFinite(at) && at >= cutoff;
  });
}
function isTwitchLongForm(input) {
  if (!input.hasVods && !input.hasHighlights) return false;
  const avg = input.avgStreamSeconds;
  if (avg == null || !Number.isFinite(avg) || avg <= 0) return true;
  return avg > AF_TWITCH_AVG_STREAM_MIN_SECONDS;
}
function averageSeconds(durations) {
  const ok = durations.filter((d) => Number.isFinite(d) && d > 0);
  return ok.length ? ok.reduce((a, b) => a + b, 0) / ok.length : null;
}
function isKickLongForm(input) {
  return input.hasVods;
}
var NOVA_PROSPECT_COUNTIES = ["Loudoun", "Fairfax", "Prince William"];
var NOVA_PROSPECT_CITY_HINT = /\b(loudoun|leesburg|ashburn|sterling|purcellville|middleburg|round hill|south riding|brambleton|aldie|fairfax|falls church|vienna|mclean|tysons|herndon|reston|centreville|chantilly|burke|springfield|annandale|lorton|great falls|clifton|prince william|manassas|woodbridge|dale city|dumfries|quantico|haymarket|gainesville|bristow|nokesville|occobuan|triangle|independent hill)\b/i;
function isNovaProspectPlace(input) {
  const state = (input.state || "").trim().toUpperCase();
  if (state && state !== "VA" && state !== "VIRGINIA") return false;
  const blob = `${input.city || ""} ${input.county || ""}`;
  if (NOVA_PROSPECT_CITY_HINT.test(blob)) return true;
  const county = (input.county || "").trim().toLowerCase();
  return NOVA_PROSPECT_COUNTIES.some((c) => county.includes(c.toLowerCase()));
}
var MIDATLANTIC_PROSPECT_STATES = ["VA", "VIRGINIA", "MD", "MARYLAND", "DC", "DISTRICT OF COLUMBIA"];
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
var MIDATLANTIC_PROSPECT_CITY_HINT = /\b(loudoun|leesburg|ashburn|sterling|purcellville|middleburg|round hill|south riding|brambleton|aldie|fairfax|falls church|vienna|mclean|tysons|herndon|reston|centreville|chantilly|burke|springfield|annandale|lorton|great falls|clifton|prince william|manassas|woodbridge|dale city|dumfries|quantico|haymarket|gainesville|bristow|nokesville|occobuan|triangle|independent hill|arlington|alexandria|warrenton|stafford|fredericksburg|spotsylvania|richmond|henrico|chesterfield|mechanicsville|midlothian|short pump|williamsburg|yorktown|hampton|newport news|norfolk|virginia beach|chesapeake|portsmouth|suffolk|bethesda|rockville|silver spring|gaithersburg|germantown|potomac|chevy chase|college park|greenbelt|hyattsville|bowie|laurel|columbia|ellicott city|annapolis|baltimore|towson|catonsville|frederick|washington)\b/i;
var PAVILION_SCHOOL_INBOX_LOCAL = /^(principal|superintendent|attendance|registrar|counselor|guidance|nurse|teacher|faculty|staff|webmaster|tech|itsupport|helpdesk)$/i;
var US_PROSPECT_STATES = [
  "AL",
  "AK",
  "AZ",
  "AR",
  "CA",
  "CO",
  "CT",
  "DE",
  "DC",
  "FL",
  "GA",
  "HI",
  "ID",
  "IL",
  "IN",
  "IA",
  "KS",
  "KY",
  "LA",
  "ME",
  "MD",
  "MA",
  "MI",
  "MN",
  "MS",
  "MO",
  "MT",
  "NE",
  "NV",
  "NH",
  "NJ",
  "NM",
  "NY",
  "NC",
  "ND",
  "OH",
  "OK",
  "OR",
  "PA",
  "RI",
  "SC",
  "SD",
  "TN",
  "TX",
  "UT",
  "VT",
  "VA",
  "WA",
  "WV",
  "WI",
  "WY"
];
function parseProspectStates(raw) {
  const parts = String(raw || "").split(",").map((s) => s.trim().toUpperCase()).filter(Boolean);
  if (!parts.length || parts.includes("ALL") || parts.includes("US")) return [...US_PROSPECT_STATES];
  return parts.filter((s) => US_PROSPECT_STATES.includes(s));
}
function prospectLocalRank(input) {
  return isMidAtlanticProspectPlace(input) ? 0 : 1;
}
function prospectGeoTag(input) {
  return prospectLocalRank(input) === 0 ? "local" : "national";
}
function sortLocalFirst(items, place) {
  return items.map((item, i) => ({ item, i, r: prospectLocalRank(place(item)) })).sort((a, b) => a.r - b.r || a.i - b.i).map((x) => x.item);
}
function isMidAtlanticProspectPlace(input) {
  const state = (input.state || "").trim().toUpperCase();
  if (state && !MIDATLANTIC_PROSPECT_STATES.includes(state)) return false;
  if (state === "DC" || state === "DISTRICT OF COLUMBIA") return true;
  const blob = `${input.city || ""} ${input.county || ""}`;
  if (MIDATLANTIC_PROSPECT_CITY_HINT.test(blob)) return true;
  if (isNovaProspectPlace(input)) return true;
  const county = (input.county || "").trim().toLowerCase();
  if (!county) {
    return false;
  }
  return MIDATLANTIC_PROSPECT_COUNTIES.some((c) => county.includes(c.toLowerCase()));
}
var PAVILION_PARENT_EMAIL_PREFER = /pto|pta|ptsa|ptc|ptg|ptf|booster|parent|board|membership|president|treasurer|secretary|volunteer/i;
var PAVILION_OFFICER_EMAIL_LOCAL = /^(president|treasurer|pres|tres)([._-]?[a-z0-9]*)?$/i;
var PAVILION_ROLE_EMAIL_LOCAL = /^(president|treasurer|pres|tres|info|pto|pta|ptsa|board|contact|office|membership|volunteer|secretary|hello)([._-]?[a-z0-9]*)?$/i;
var SITE_BUILDER_LABEL = String.fromCharCode(119, 105, 120);
var PAVILION_JUNK_EMAIL = new RegExp(
  `@(mystore\\.com|example\\.(com|org)|email\\.com|sentry\\.io|${SITE_BUILDER_LABEL}press\\.com|godaddysites\\.com|squareup\\.com|parentsquare\\.com|google\\.com|googlemail\\.com|gstatic\\.com|${SITE_BUILDER_LABEL}\\.com|squarespace\\.com|canonical\\.com|wordpress\\.com)$`,
  "i"
);
var PAVILION_NONPROFIT_REVENUE_MIN = 5e4;
var PARENT_ORG_NAME = /\b(p\.?t\.?o\.?|p\.?t\.?a\.?|p\.?t\.?s\.?a\.?|boosters?|parent[\s-]?teacher|parents?\s+(and|&)\s+teachers?)\b/i;
function looksLikeParentOrgName(name) {
  return PARENT_ORG_NAME.test(name);
}
var EMAIL_IN_TEXT2 = /[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,24}/gi;
var VALID_EMAIL = /^[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,24}$/;
var ASSET_TLDS = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "gif", "webp", "svg", "avif", "css", "js", "ico", "bmp", "tif", "tiff", "mp4", "webm"]);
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
var NOISE_LOCAL = /^(no-?reply|do-?not-?reply|donotreply|mailer-daemon|postmaster|abuse|privacy|legal|dmca|webmaster|hostmaster|unsubscribe|bounce[s]?|user|username|name|email|your-?email|test)$/;
function deobfuscateEmails(text3) {
  return text3.replace(/&#64;|&#x40;/gi, "@").replace(/&#46;|&#x2e;/gi, ".").replace(/\s*[[({]\s*at\s*[\])}]\s*/gi, "@").replace(/\s*[[({]\s*dot\s*[\])}]\s*/gi, ".");
}
function isNoise(email) {
  const [local, domain] = email.split("@");
  if (!local || !domain) return true;
  const tld = domain.split(".").pop() || "";
  if (ASSET_TLDS.has(tld)) return true;
  if (/@\d+x\./.test(email) || /^\d+x$/.test(local)) return true;
  if (NOISE_LOCAL.test(local)) return true;
  if (/^[0-9a-f]{16,}$/.test(local)) return true;
  return NOISE_DOMAINS.some((d) => domain === d || domain.endsWith(`.${d}`));
}
function extractEmails(text3) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  const src = deobfuscateEmails(text3).replace(/mailto:/gi, " ");
  for (const match of src.matchAll(EMAIL_IN_TEXT2)) {
    const email = match[0].toLowerCase().replace(/^[._%+-]+/, "").replace(/[.]+$/, "");
    if (!VALID_EMAIL.test(email) || isNoise(email) || seen.has(email)) continue;
    seen.add(email);
    out.push(email);
  }
  return out;
}
function isPlaceholderEmail(email) {
  const e = (email || "").trim().toLowerCase();
  if (!e) return false;
  if (/@source\.pending$/i.test(e)) return true;
  if (/@mysite\.com$/i.test(e)) return true;
  if (/@example\.(?:com|org|net)$/i.test(e)) return true;
  if (/^example@/i.test(e)) return true;
  return false;
}
function isContactableEmail(email) {
  const e = (email || "").trim().toLowerCase();
  if (!e || !VALID_EMAIL.test(e)) return false;
  return !isPlaceholderEmail(e);
}
var TEL_HREF = /(?:tel|sms):([^\s"'<>]{7,40})/gi;
var PHONE_IN_TEXT = /(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}\b/g;
function normalizePhone(raw) {
  let s = (raw || "").trim();
  if (!s) return null;
  try {
    s = decodeURIComponent(s);
  } catch (e) {
  }
  const digits = s.replace(/[^0-9+]/g, "").replace(/(?!^)\+/g, "");
  const only = digits.replace(/\D/g, "");
  if (only.length < 10 || only.length > 15) return null;
  if (digits.startsWith("+")) return `+${only}`;
  if (only.length === 11 && only.startsWith("1")) return `+${only}`;
  if (only.length === 10) return `+1${only}`;
  return only;
}
function extractPhones(text3) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  const push = (raw) => {
    const n = normalizePhone(raw);
    if (!n || seen.has(n)) return;
    seen.add(n);
    out.push(n);
  };
  for (const m of text3.matchAll(TEL_HREF)) push(m[1] || m[0]);
  for (const m of text3.matchAll(PHONE_IN_TEXT)) push(m[0]);
  return out;
}
function pickContactPhone(phones) {
  return phones[0] || null;
}
function applyPhoneToFields(fields, phone) {
  const n = normalizePhone(phone);
  if (!n) return fields;
  if (!fields.phone) fields.phone = n;
  return fields;
}
function siteHost(url) {
  const href = normalizeWebsite(url);
  if (!href) return null;
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch (e) {
    return null;
  }
}
function normalizeWebsite(url) {
  const raw = (url || "").trim();
  if (!raw) return null;
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw.replace(/^\/+/, "")}`;
  let parsed;
  try {
    parsed = new URL(withScheme);
  } catch (e) {
    return null;
  }
  if (!["http:", "https:"].includes(parsed.protocol) || !parsed.hostname.includes(".")) return null;
  parsed.hash = "";
  for (const key of [...parsed.searchParams.keys()]) {
    if (/^(utm_|fbclid|gclid|mc_)/i.test(key)) parsed.searchParams.delete(key);
  }
  return parsed.toString().replace(/\/$/, "");
}
function sameSite(emailDomain2, host) {
  if (!host) return false;
  return emailDomain2 === host || emailDomain2.endsWith(`.${host}`) || host.endsWith(`.${emailDomain2}`);
}
var ROLE_LOCAL2 = /^(info|contact|hello|office|admin|sales|service|support|team|inquiries|enquiries|booking|bookings|appointments|help)$/;
var FREEMAIL = /^(gmail|yahoo|outlook|hotmail|aol|icloud|me|msn|live|comcast|verizon|protonmail|proton)\./;
function pickContactEmail(emails, opts = {}) {
  var _a, _b, _c;
  let best = null;
  for (const email of emails) {
    const [local, domain] = email.split("@");
    if (!local || !domain) continue;
    if (!isContactableEmail(email)) continue;
    if ((_a = opts.reject) == null ? void 0 : _a.test(local)) continue;
    const preferred = opts.prefer ? opts.prefer.test(local) || opts.prefer.test(email) : false;
    if (opts.requirePreferred && !preferred) continue;
    const free = FREEMAIL.test(domain);
    if (free && !opts.allowFreemail && !preferred) continue;
    let score = 0;
    if (preferred) score += 100;
    if (sameSite(domain, (_b = opts.host) != null ? _b : null)) score += 40;
    if (ROLE_LOCAL2.test(local)) score += 20;
    if (free) score -= 10;
    if (!best || score > best.score) best = { email, score };
  }
  return (_c = best == null ? void 0 : best.email) != null ? _c : null;
}
function discoverOrgDomains(emails, siteHostName) {
  const out = [];
  const push = (d) => {
    const domain = (d || "").trim().toLowerCase().replace(/^www\./, "");
    if (!domain || FREEMAIL.test(domain) || out.includes(domain)) return;
    out.push(domain);
  };
  push(siteHostName);
  for (const email of emails) {
    const [local, domain] = email.toLowerCase().split("@");
    if (!local || !domain) continue;
    if (PAVILION_OFFICER_EMAIL_LOCAL.test(local)) push(domain);
  }
  return out;
}
function pickPavilionParentEmail(emails, host) {
  var _a, _b;
  const domains = new Set(discoverOrgDomains(emails, host));
  const scoreOne = (email, officerOnly) => {
    const [local, domain] = email.toLowerCase().split("@");
    if (!local || !domain) return null;
    if (PAVILION_SCHOOL_INBOX_LOCAL.test(local)) return null;
    if (PAVILION_JUNK_EMAIL.test(email.toLowerCase())) return null;
    const officerLike = PAVILION_OFFICER_EMAIL_LOCAL.test(local) || /^(pres|president|tres|treasurer)/i.test(local);
    const roleLike = PAVILION_ROLE_EMAIL_LOCAL.test(local) || PAVILION_PARENT_EMAIL_PREFER.test(local) || officerLike;
    if (officerOnly) {
      if (!officerLike) return null;
    } else if (!roleLike) {
      return null;
    }
    let score = officerOnly ? 100 : 60;
    if (host && sameSite(domain, host)) score += 40;
    else if (domains.has(domain)) score += 20;
    else if (!host && !domains.size) score += 0;
    else if (FREEMAIL.test(domain)) score -= 10;
    else return null;
    if (/^president$/i.test(local)) score += 5;
    else if (/^pres/i.test(local)) score += 4;
    if (/^treasurer$/i.test(local)) score += 3;
    else if (/^tres/i.test(local)) score += 2;
    if (FREEMAIL.test(domain)) score -= 15;
    return score;
  };
  let bestOfficer = null;
  let bestRole = null;
  for (const email of emails) {
    const officerScore = scoreOne(email, true);
    if (officerScore != null && (!bestOfficer || officerScore > bestOfficer.score)) {
      bestOfficer = { email: email.toLowerCase(), score: officerScore };
    }
    const roleScore = scoreOne(email, false);
    if (roleScore != null && (!bestRole || roleScore > bestRole.score)) {
      bestRole = { email: email.toLowerCase(), score: roleScore };
    }
  }
  return (_b = (_a = bestOfficer == null ? void 0 : bestOfficer.email) != null ? _a : bestRole == null ? void 0 : bestRole.email) != null ? _b : null;
}
function rankContactLinks(links, baseUrl, hint = /contact|about|team|staff/i, max = 4) {
  var _a;
  let base;
  try {
    base = new URL(baseUrl);
  } catch (e) {
    return [];
  }
  const host = base.hostname.replace(/^www\./, "");
  const scored = /* @__PURE__ */ new Map();
  for (const link of links) {
    let url;
    try {
      url = new URL(link.href, base);
    } catch (e) {
      continue;
    }
    if (!["http:", "https:"].includes(url.protocol)) continue;
    if (url.hostname.replace(/^www\./, "") !== host) continue;
    if (/\.(pdf|jpe?g|png|gif|zip|docx?|xlsx?|pptx?)$/i.test(url.pathname)) continue;
    url.hash = "";
    const key = url.toString();
    if (key === base.toString()) continue;
    const haystack = `${link.text} ${url.pathname}`;
    if (!hint.test(haystack)) continue;
    const score = (hint.test(link.text) ? 2 : 0) + (hint.test(url.pathname) ? 1 : 0);
    scored.set(key, Math.max((_a = scored.get(key)) != null ? _a : 0, score));
  }
  return [...scored.entries()].sort((a, b) => b[1] - a[1] || a[0].length - b[0].length).slice(0, max).map(([href]) => href);
}
function extractLinks(html) {
  var _a, _b, _c;
  const out = [];
  const re = /<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>([\s\S]*?)<\/a>/gi;
  for (const m of html.matchAll(re)) {
    const href = ((_c = (_b = (_a = m[1]) != null ? _a : m[2]) != null ? _b : m[3]) != null ? _c : "").trim();
    if (!href || /^(javascript|tel):/i.test(href)) continue;
    const text3 = (m[4] || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    out.push({ href, text: text3 });
  }
  return out;
}
var LINK_IN_BIO_HOST = /(^|\.)(linktr\.ee|linktree\.com|beacons\.ai|bento\.me|bio\.site|carrd\.co|stan\.store)$/i;
function isLinkInBioHost(host) {
  if (!host) return false;
  return LINK_IN_BIO_HOST.test(String(host).replace(/^www\./i, "").toLowerCase());
}
function extractMailtoEmails(html) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const m of String(html || "").matchAll(/href\s*=\s*["']?\s*mailto:([^"'?\s>]+)/gi)) {
    const email = decodeURIComponent(m[1] || "").trim().toLowerCase().split("?")[0];
    if (!email || !VALID_EMAIL.test(email) || isNoise(email) || seen.has(email)) continue;
    seen.add(email);
    out.push(email);
  }
  return out;
}
function extractFreemailContacts(text3) {
  if (!text3) return [];
  const re = /[a-zA-Z0-9._%+-]+@(?:gmail\.com|yahoo\.com|outlook\.com|hotmail\.com|icloud\.com|proton\.me|protonmail\.com)\b/gi;
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const m of String(text3).matchAll(re)) {
    const email = m[0].toLowerCase();
    if (!VALID_EMAIL.test(email) || isNoise(email) || seen.has(email)) continue;
    seen.add(email);
    out.push(email);
  }
  return out;
}
var DEEP_CRAWL_PATH_HINT = /contact|about|service|estimate|location|quote|pto|pta|parents|board|team|officers/i;
function discoverDeepContactUrls(html, baseUrl, { max = 3, hint = DEEP_CRAWL_PATH_HINT } = {}) {
  var _a;
  const start = normalizeWebsite(baseUrl);
  if (!start) return [];
  let origin = "";
  let host = "";
  try {
    const u = new URL(start);
    origin = u.origin;
    host = u.hostname.replace(/^www\./i, "");
  } catch (e) {
    return [];
  }
  const scored = /* @__PURE__ */ new Map();
  for (const link of extractLinks(html)) {
    let abs = null;
    try {
      abs = normalizeWebsite(new URL(link.href, start).href);
    } catch (e) {
      continue;
    }
    if (!abs) continue;
    try {
      const u = new URL(abs);
      if (u.hostname.replace(/^www\./i, "") !== host) continue;
      if (u.origin !== origin && u.hostname.replace(/^www\./i, "") !== host) continue;
    } catch (e) {
      continue;
    }
    const hay = `${link.text} ${abs}`;
    if (!hint.test(hay)) continue;
    let score = hint.test(link.text) ? 2 : 0;
    if (hint.test(abs)) score += 1;
    scored.set(abs, Math.max((_a = scored.get(abs)) != null ? _a : 0, score));
  }
  return [...scored.entries()].sort((a, b) => b[1] - a[1] || a[0].length - b[0].length).slice(0, max).map(([href]) => href);
}
var BR_OSM_BBOX_NOVA = "38.5,-77.8,39.3,-76.8";
function robotsAllows(robotsTxt, path, agent = "hskrg-prospects") {
  var _a;
  const groups = [];
  let current = null;
  let lastWasAgent = false;
  for (const rawLine of robotsTxt.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*/, "").trim();
    const idx = line.indexOf(":");
    if (idx < 0) continue;
    const key = line.slice(0, idx).trim().toLowerCase();
    const value = line.slice(idx + 1).trim();
    if (key === "user-agent") {
      if (!current || !lastWasAgent) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(value.toLowerCase());
      lastWasAgent = true;
    } else if ((key === "allow" || key === "disallow") && current) {
      if (value) current.rules.push({ allow: key === "allow", path: value });
      lastWasAgent = false;
    } else {
      lastWasAgent = false;
    }
  }
  const me = agent.toLowerCase();
  const group = (_a = groups.find((g) => g.agents.some((a) => a !== "*" && me.includes(a)))) != null ? _a : groups.find((g) => g.agents.includes("*"));
  if (!group) return true;
  let match = null;
  for (const rule of group.rules) {
    const pattern = rule.path.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$");
    if (!new RegExp(`^${pattern}`).test(path)) continue;
    const len = rule.path.length;
    if (!match || len > match.len || len === match.len && rule.allow) match = { allow: rule.allow, len };
  }
  return match ? match.allow : true;
}
function csvCell(value) {
  const v = value != null ? value : "";
  return /[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}
var BASE_COLUMNS = ["Email", "First Name", "Company", "Website", "City"];
var EXTRA_COLUMNS = ["State", "Phone", "Segment", "Source", "Source ID", "Email Origin", "Email Source URL"];
function toOutboundCsv(prospects) {
  const fieldKeys = [...new Set(prospects.flatMap((p) => {
    var _a;
    return Object.keys((_a = p.fields) != null ? _a : {});
  }))].sort();
  const header = [...BASE_COLUMNS, ...EXTRA_COLUMNS, ...fieldKeys];
  const seen = /* @__PURE__ */ new Set();
  const lines = [header.map(csvCell).join(",")];
  for (const p of prospects) {
    const email = p.email.trim().toLowerCase();
    if (!VALID_EMAIL.test(email) || seen.has(email)) continue;
    seen.add(email);
    const row = [
      email,
      p.firstName,
      p.company,
      p.website,
      p.city,
      p.state,
      p.phone,
      p.segment,
      p.source,
      p.sourceId,
      p.emailOrigin,
      p.emailSourceUrl,
      ...fieldKeys.map((k) => {
        var _a, _b;
        return (_b = (_a = p.fields) == null ? void 0 : _a[k]) != null ? _b : "";
      })
    ];
    lines.push(row.map((v) => csvCell(v != null ? v : "")).join(","));
  }
  return `${lines.join("\n")}
`;
}

// src/seo-engine.ts
var SEO_ENGINE_CONTRACT_VERSION = "seo-engine.v1";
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
function classifySeoFixApplyKind(issueId) {
  return CODE_CHANGE_SET.has(String(issueId || "")) ? "code_change" : "seo_only";
}

// src/seo-site-audit.ts
var SITE_AUDIT_CONTRACT_VERSION = "site-audit.v1";
var SITE_AUDIT_ISSUES = [
  { id: "page_4xx", label: "4XX page", severity: "error", category: "http", fix: "Restore the page or 301 it to the closest live page, then update internal links." },
  { id: "crawl_blocked", label: "Blocked for crawler (401/403/429/202 CAPTCHA)", severity: "warning", category: "http", fix: "The page answered 401/403/429 or a host CAPTCHA challenge (HTTP 202, e.g. SiteGround Anti-Bot) to the audit crawler. That is not the real page. Do not treat on-page findings from the challenge HTML as SEO tickets. Fix bot protection / IP allowlist, or crawl from a path that is not challenged." },
  { id: "page_5xx", label: "5XX page", severity: "error", category: "http", fix: "Check server logs for the failing template or plugin." },
  { id: "image_broken", label: "Image broken", severity: "error", category: "resources", fix: "Replace or remove image URLs that return 4XX/5XX." },
  { id: "css_broken", label: "CSS broken", severity: "error", category: "resources", fix: "Fix or remove stylesheet URLs that fail to load." },
  { id: "js_broken", label: "JavaScript broken", severity: "error", category: "resources", fix: "Fix or remove script URLs that fail to load." },
  { id: "page_has_broken_resource", label: "Page has broken image, CSS or JS", severity: "error", category: "resources", fix: "Open the page and replace the failing image, stylesheet or script." },
  { id: "page_links_broken", label: "Page has links to broken page", severity: "error", category: "links", fix: "Update or remove links that point to 4XX/5XX URLs." },
  { id: "canonical_to_4xx", label: "Canonical points to 4XX", severity: "error", category: "indexability", fix: "Point the canonical at a live 200 URL." },
  { id: "duplicate_without_canonical", label: "Duplicate pages without canonical", severity: "error", category: "indexability", fix: "Add a self-referencing canonical or merge the duplicate into one page." },
  { id: "schema_validation_error", label: "Structured data has schema.org validation error", severity: "error", category: "structured-data", fix: "Fix the JSON-LD so required properties validate." },
  { id: "title_missing", label: "Title tag missing or empty", severity: "error", category: "content", fix: "Add a unique, descriptive <title>." },
  { id: "multiple_titles", label: "Multiple title tags", severity: "error", category: "content", fix: "Keep one <title>; usually two SEO plugins or a theme are both writing one." },
  { id: "https_to_http_links", label: "HTTPS page has internal links to HTTP", severity: "error", category: "links", fix: "Change internal links to https://." },
  { id: "orphan_page", label: "Orphan page (has no incoming internal links)", severity: "error", category: "links", fix: "Link to the page from a relevant hub, or remove it from the sitemap." },
  { id: "redirect_3xx", label: "3XX redirect", severity: "warning", category: "redirects", fix: "Confirm the redirect is intended and link to the final URL instead." },
  { id: "redirect_chain", label: "Redirect chain", severity: "warning", category: "redirects", fix: "Redirect straight to the final URL in one hop." },
  { id: "links_to_redirect", label: "Page has links to redirect", severity: "warning", category: "links", fix: "Update internal links to the redirect target." },
  { id: "canonical_to_redirect", label: "Canonical points to redirect", severity: "warning", category: "indexability", fix: "Point the canonical at the final 200 URL." },
  { id: "noindex_page", label: "Noindex page", severity: "warning", category: "indexability", fix: "Confirm the page should stay out of Google; otherwise remove noindex." },
  { id: "meta_description_missing", label: "Meta description tag missing or empty", severity: "warning", category: "content", fix: "Write a unique 110 to 160 character description." },
  { id: "h1_missing", label: "H1 tag missing or empty", severity: "warning", category: "content", fix: "Add one H1 that states the page topic." },
  { id: "duplicate_title", label: "Duplicate title", severity: "warning", category: "content", fix: "Give each page its own title." },
  { id: "duplicate_description", label: "Duplicate meta description", severity: "warning", category: "content", fix: "Give each page its own description." },
  { id: "slow_page", label: "Slow page", severity: "warning", category: "performance", fix: "Reduce server time, image weight and render-blocking scripts." },
  { id: "low_word_count", label: "Low word count", severity: "warning", category: "content", fix: "Expand with answer-first copy, or merge into a stronger hub page." },
  { id: "missing_alt", label: "Missing alt text", severity: "warning", category: "content", fix: "Add descriptive alt text to content images." },
  { id: "robots_txt_missing", label: "robots.txt not found", severity: "warning", category: "site", fix: "Serve /robots.txt with a Sitemap: line." },
  { id: "sitemap_missing", label: "Sitemap not found", severity: "warning", category: "site", fix: "Publish /sitemap.xml and reference it in robots.txt." },
  { id: "external_4xx", label: "External 4XX", severity: "warning", category: "links", fix: "Update or remove outbound links that return 4XX." },
  { id: "external_5xx", label: "External 5XX", severity: "warning", category: "links", fix: "Recheck later; remove the link if the site stays down." },
  { id: "noindex_follow", label: "Noindex follow page", severity: "notice", category: "indexability", fix: "Fine for utility pages; confirm it is intended." },
  // Warning (not notice): free-crawl Engine tickets only open for error/warning by default.
  { id: "title_too_long", label: "Title too long", severity: "warning", category: "content", fix: "Keep titles under about 60 characters." },
  { id: "title_too_short", label: "Title too short", severity: "notice", category: "content", fix: "Use a more descriptive title (30+ characters)." },
  { id: "meta_description_too_long", label: "Meta description too long", severity: "warning", category: "content", fix: "Trim to about 160 characters." },
  { id: "meta_description_too_short", label: "Meta description too short", severity: "notice", category: "content", fix: "Expand to 110 to 160 characters." },
  { id: "multiple_h1", label: "Multiple H1 tags", severity: "notice", category: "content", fix: "Keep one H1 and demote the rest to H2." },
  { id: "og_missing", label: "Open Graph tags missing", severity: "notice", category: "social", fix: "Add og:title, og:description, og:image and og:url." },
  { id: "og_incomplete", label: "Open Graph tags incomplete", severity: "notice", category: "social", fix: "Fill in the missing og:title, og:description, og:image or og:url." },
  { id: "single_internal_link", label: "Only one dofollow incoming internal link", severity: "warning", category: "links", fix: "Add contextual links from related pages." },
  { id: "url_too_many_params", label: "More than three parameters in URL", severity: "notice", category: "links", fix: "Link to clean URLs; canonicalize filtered variants." },
  { id: "http_to_https", label: "HTTP to HTTPS redirect", severity: "notice", category: "redirects", fix: "Link to https:// directly." },
  { id: "external_3xx", label: "External 3XX redirect", severity: "notice", category: "links", fix: "Update outbound links to their final URL." },
  { id: "not_in_sitemap", label: "Indexable page not in sitemap", severity: "notice", category: "site", fix: "Add indexable pages to the sitemap." },
  { id: "canonical_missing", label: "Canonical tag missing", severity: "warning", category: "indexability", fix: "Add a self-referencing canonical to every indexable page." },
  { id: "schema_validation_warning", label: "Structured data has schema.org validation warnings", severity: "notice", category: "structured-data", fix: "Add the recommended properties (for example image on Article)." },
  { id: "schema_rich_result_error", label: "Structured data has Google rich results validation error", severity: "warning", category: "structured-data", fix: "Add the properties Google needs for this rich result type (for example uploadDate and thumbnailUrl on VideoObject)." }
];
var DEFAULT_SITE_AUDIT_THRESHOLDS = {
  titleMax: 60,
  titleMin: 30,
  descriptionMax: 160,
  descriptionMin: 110,
  lowWordCount: 100,
  slowPageMs: 3e3,
  maxUrlParams: 3
};
var SEVERITY_ORDER = { error: 0, warning: 1, notice: 2 };
var BLOCKED_STATUS = /* @__PURE__ */ new Set([401, 403, 429, 202]);
function queryParamCount(url) {
  const q = url.indexOf("?");
  if (q < 0) return 0;
  return url.slice(q + 1).split("#")[0].split("&").filter(Boolean).length;
}
function pageIssueIds(page, t, sitemapKnown) {
  var _a, _b, _c, _d;
  const out = [];
  const s = page.statusCode;
  if (BLOCKED_STATUS.has(s)) return ["crawl_blocked"];
  if (s >= 400 && s < 500) out.push("page_4xx");
  if (s >= 500) out.push("page_5xx");
  if (s >= 300 && s < 400) {
    out.push(page.url.startsWith("http://") ? "http_to_https" : "redirect_3xx");
    if (page.redirectChain) out.push("redirect_chain");
  }
  if (queryParamCount(page.url) > t.maxUrlParams) out.push("url_too_many_params");
  if (!page.isHtml || s < 200 || s >= 300) return out;
  const title = ((_a = page.title) != null ? _a : "").trim();
  if (!title) out.push("title_missing");
  else if (title.length > t.titleMax) out.push("title_too_long");
  else if (title.length < t.titleMin) out.push("title_too_short");
  if (((_b = page.titleCount) != null ? _b : 1) > 1) out.push("multiple_titles");
  const description = ((_c = page.description) != null ? _c : "").trim();
  if (!description) out.push("meta_description_missing");
  else if (description.length > t.descriptionMax) out.push("meta_description_too_long");
  else if (description.length < t.descriptionMin) out.push("meta_description_too_short");
  const h1 = (_d = page.h1Count) != null ? _d : 0;
  if (h1 === 0) out.push("h1_missing");
  if (h1 > 1) out.push("multiple_h1");
  if (page.noindex) out.push("noindex_page");
  if (page.noindex && !page.nofollow) out.push("noindex_follow");
  if (!page.noindex && !page.canonical) out.push("canonical_missing");
  if (page.duplicateContent && !page.canonical) out.push("duplicate_without_canonical");
  if (page.duplicateTitle) out.push("duplicate_title");
  if (page.duplicateDescription) out.push("duplicate_description");
  if (page.canonicalToBroken) out.push("canonical_to_4xx");
  if (page.canonicalToRedirect) out.push("canonical_to_redirect");
  if (page.schemaErrors) {
    out.push(
      page.schemaSeverity === "warning" ? "schema_validation_warning" : page.schemaSeverity === "rich-result" ? "schema_rich_result_error" : "schema_validation_error"
    );
  }
  if (page.brokenResource) out.push("page_has_broken_resource");
  if (page.brokenLinks) out.push("page_links_broken");
  if (page.linksToRedirects) out.push("links_to_redirect");
  if (page.httpsToHttpLinks) out.push("https_to_http_links");
  if (page.orphan) out.push("orphan_page");
  if (page.missingAlt) out.push("missing_alt");
  if (page.loadMs != null && page.loadMs > t.slowPageMs) out.push("slow_page");
  if (page.wordCount != null && page.wordCount < t.lowWordCount && !page.noindex) out.push("low_word_count");
  if (page.inboundInternalLinks === 1) out.push("single_internal_link");
  if (sitemapKnown && page.inSitemap === false && !page.noindex) out.push("not_in_sitemap");
  const og = page.og;
  if (og) {
    const present = [og.title, og.description, og.image, og.url].filter(Boolean).length;
    if (present === 0) out.push("og_missing");
    else if (present < 4) out.push("og_incomplete");
  }
  return [...new Set(out)];
}
function buildSiteAuditOverview(crawl, options = {}) {
  var _a, _b, _c, _d, _e, _f, _g;
  const t = __spreadValues(__spreadValues({}, DEFAULT_SITE_AUDIT_THRESHOLDS), options.thresholds);
  const sampleLimit = (_a = options.sampleLimit) != null ? _a : 25;
  const affected = /* @__PURE__ */ new Map();
  const add = (id, url) => {
    const list = affected.get(id);
    if (list) list.push(url);
    else affected.set(id, [url]);
  };
  const sitemapKnown = ((_b = crawl.site) == null ? void 0 : _b.sitemap) === true && crawl.pages.some((p) => p.inSitemap === true);
  const errorIds = new Set(SITE_AUDIT_ISSUES.filter((i) => i.severity === "error").map((i) => i.id));
  const isHtmlOk = (p) => p.isHtml && p.statusCode >= 200 && p.statusCode < 300;
  const htmlPages = crawl.pages.filter(isHtmlOk).length;
  let auditedPages = 0;
  let pagesWithErrors = 0;
  for (const page of crawl.pages) {
    const ids = pageIssueIds(page, t, sitemapKnown);
    for (const id of ids) add(id, page.url);
    if (BLOCKED_STATUS.has(page.statusCode) || !isHtmlOk(page) && page.statusCode < 400) continue;
    auditedPages += 1;
    if (ids.some((id) => errorIds.has(id))) pagesWithErrors += 1;
  }
  for (const r of crawl.resources) {
    if (!r.broken) continue;
    if (r.type === "image") add("image_broken", r.url);
    else if (r.type === "stylesheet") add("css_broken", r.url);
    else if (r.type === "script") add("js_broken", r.url);
  }
  for (const link of crawl.links) {
    if (link.internal || link.statusCode == null) continue;
    if (link.statusCode >= 500) add("external_5xx", link.to);
    else if (link.statusCode >= 400) add("external_4xx", link.to);
    else if (link.statusCode >= 300) add("external_3xx", link.to);
  }
  const origin = `https://${crawl.domain}/`;
  if (((_c = crawl.site) == null ? void 0 : _c.robotsTxt) === false) add("robots_txt_missing", `${origin}robots.txt`);
  if (((_d = crawl.site) == null ? void 0 : _d.sitemap) === false) add("sitemap_missing", `${origin}sitemap.xml`);
  const previous = new Map(((_f = (_e = options.previous) == null ? void 0 : _e.issues) != null ? _f : []).map((i) => [i.id, i.affected]));
  const issues = [];
  for (const def2 of SITE_AUDIT_ISSUES) {
    const urls = [...new Set((_g = affected.get(def2.id)) != null ? _g : [])];
    const prev = previous.get(def2.id);
    if (!urls.length && !prev) continue;
    issues.push({
      id: def2.id,
      label: def2.label,
      severity: def2.severity,
      category: def2.category,
      fix: def2.fix,
      affected: urls.length,
      change: options.previous ? urls.length - (prev != null ? prev : 0) : null,
      sampleUrls: urls.slice(0, sampleLimit)
    });
  }
  issues.sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity] || b.affected - a.affected);
  const totals = { error: 0, warning: 0, notice: 0 };
  for (const i of issues) if (i.affected > 0) totals[i.severity] += 1;
  return {
    contractVersion: SITE_AUDIT_CONTRACT_VERSION,
    domain: crawl.domain,
    crawledAt: crawl.crawledAt,
    provider: crawl.provider,
    pagesCrawled: crawl.pages.length,
    htmlPages,
    healthScore: auditedPages ? Math.round(100 * (auditedPages - pagesWithErrors) / auditedPages) : 0,
    totals,
    issues
  };
}
function rec(value) {
  return value && typeof value === "object" ? value : {};
}
function bool(value) {
  return value === true;
}
function num(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}
function str(value) {
  return typeof value === "string" ? value : null;
}
function resourceType(value) {
  if (value === "image") return "image";
  if (value === "stylesheet") return "stylesheet";
  if (value === "script") return "script";
  return "other";
}
function isRealBrokenStatus(status) {
  return status != null && status >= 400 && !BLOCKED_STATUS.has(status);
}
var IMAGE_RIGHTS_FIELDS = /* @__PURE__ */ new Set(["license", "creator", "creditText", "copyrightNotice"]);
function classifyDataForSeoMicrodata(result) {
  var _a, _b, _c;
  const r = rec(result);
  const counts = { error: 0, richResult: 0, warning: 0 };
  const walk = (node, listPositionsUnique = false, imageRightsMet = false) => {
    var _a2;
    const n = rec(node);
    const test = rec(n.test_results);
    const level = str(test.level);
    const message = (_a2 = str(test.message)) != null ? _a2 : "";
    const knownFalsePositive = n.name === "query-input" && message.includes("shouldn't be as object") || n.name === "itemListElement" && listPositionsUnique && message.includes("unique values") || imageRightsMet && typeof n.name === "string" && (IMAGE_RIGHTS_FIELDS.has(n.name) || n.name === "acquireLicensePage") && message.startsWith("missing field");
    if (knownFalsePositive) {
    } else if (level === "error" || level === "fatal") {
      if (message.startsWith("missing field")) counts.richResult += 1;
      else counts.error += 1;
    } else if (level === "warning") counts.warning += 1;
    if (Array.isArray(n.fields)) {
      const positions = n.fields.map(rec).filter((f) => f.name === "itemListElement").map((f) => {
        var _a3;
        return Array.isArray(f.fields) ? (_a3 = f.fields.map(rec).find((g) => g.name === "position")) == null ? void 0 : _a3.value : void 0;
      });
      const unique = positions.length > 0 && positions.every((p) => p != null) && new Set(positions.map(String)).size === positions.length;
      const isImage = Array.isArray(n.types) && n.types.includes("ImageObject");
      const rightsMet = isImage && n.fields.map(rec).some((f) => typeof f.name === "string" && IMAGE_RIGHTS_FIELDS.has(f.name) && f.value != null && f.value !== "");
      n.fields.forEach((f) => walk(f, unique, rightsMet));
    }
    if (n.inspection_info) walk(n.inspection_info);
  };
  if (Array.isArray(r.items)) r.items.forEach((item) => walk(item));
  else {
    const summary = rec(r.test_summary);
    counts.error = ((_a = num(summary.fatal)) != null ? _a : 0) + ((_b = num(summary.error)) != null ? _b : 0);
    counts.warning = (_c = num(summary.warning)) != null ? _c : 0;
  }
  if (counts.error) return "error";
  if (counts.richResult) return "rich-result";
  if (counts.warning) return "warning";
  return null;
}
function siteAuditCrawlFromDataForSeo(input) {
  var _a, _b, _c, _d, _e;
  const noindex = /* @__PURE__ */ new Map();
  for (const item of (_a = input.nonIndexable) != null ? _a : []) {
    const r = rec(item);
    const url = str(r.url);
    if (url) noindex.set(url, (_b = str(r.reason)) != null ? _b : "");
  }
  const pagesWithBrokenLinks = input.links ? new Set(
    input.links.map(rec).filter((l) => l.direction === "internal" && isRealBrokenStatus(num(l.page_to_status_code))).map((l) => {
      var _a2;
      return (_a2 = str(l.link_from)) != null ? _a2 : "";
    })
  ) : null;
  const resources = ((_c = input.resources) != null ? _c : []).map((item) => {
    var _a2;
    const r = rec(item);
    const status = num(r.status_code);
    return {
      url: (_a2 = str(r.url)) != null ? _a2 : "",
      type: resourceType(r.resource_type),
      statusCode: status,
      broken: status == null ? bool(rec(r.checks).is_broken) : isRealBrokenStatus(status)
    };
  });
  const anyBrokenResource = input.resources ? resources.some((r) => r.broken) : true;
  const pages = input.pages.map((item) => {
    var _a2, _b2, _c2;
    const p = rec(item);
    const meta = rec(p.meta);
    const checks = rec(p.checks);
    const timing = rec(p.page_timing);
    const social = rec(meta.social_media_tags);
    const htags = rec(meta.htags);
    const url = (_a2 = str(p.url)) != null ? _a2 : "";
    const h1 = Array.isArray(htags.h1) ? htags.h1.filter((h) => typeof h === "string" && h.trim()).length : 0;
    const loadCandidates = [num(timing.time_to_interactive), num(timing.duration_time)].filter(
      (n) => n != null
    );
    const reason = noindex.get(url);
    const metaNoindex = reason != null && reason !== "robots_txt";
    const validated = (_b2 = input.microdata) == null ? void 0 : _b2[url];
    const schemaSeverity = validated ? classifyDataForSeoMicrodata(validated) : null;
    return {
      url,
      statusCode: (_c2 = num(p.status_code)) != null ? _c2 : 0,
      isHtml: p.resource_type === "html",
      title: str(meta.title),
      titleCount: bool(checks.duplicate_title_tag) ? 2 : 1,
      description: str(meta.description),
      h1Count: h1,
      wordCount: num(rec(meta.content).plain_text_word_count),
      canonical: str(meta.canonical),
      noindex: metaNoindex,
      nofollow: metaNoindex && meta.follow === false,
      inSitemap: typeof checks.from_sitemap === "boolean" ? checks.from_sitemap : null,
      loadMs: loadCandidates.length ? Math.max(...loadCandidates) : null,
      missingAlt: bool(checks.no_image_alt),
      og: {
        title: Boolean(social["og:title"]),
        description: Boolean(social["og:description"]),
        image: Boolean(social["og:image"]),
        url: Boolean(social["og:url"])
      },
      // A validated page whose only messages are known false positives classifies as null: no schema issue.
      schemaErrors: bool(checks.has_micromarkup_errors) && (!validated || schemaSeverity != null),
      schemaSeverity,
      linksToRedirects: bool(checks.has_links_to_redirects),
      brokenResource: anyBrokenResource && bool(p.broken_resources),
      brokenLinks: pagesWithBrokenLinks ? pagesWithBrokenLinks.has(url) : bool(p.broken_links),
      inboundInternalLinks: num(meta.inbound_links_count),
      duplicateTitle: bool(p.duplicate_title),
      duplicateDescription: bool(p.duplicate_description),
      duplicateContent: bool(p.duplicate_content),
      canonicalToBroken: bool(checks.canonical_to_broken),
      canonicalToRedirect: bool(checks.canonical_to_redirect),
      redirectChain: bool(checks.redirect_chain),
      httpsToHttpLinks: bool(checks.https_to_http_links),
      orphan: bool(checks.is_orphan_page)
    };
  });
  const links = ((_d = input.links) != null ? _d : []).map((item) => {
    var _a2, _b2;
    const l = rec(item);
    const status = num(l.page_to_status_code);
    return {
      from: (_a2 = str(l.link_from)) != null ? _a2 : "",
      to: (_b2 = str(l.link_to)) != null ? _b2 : "",
      internal: l.direction === "internal",
      statusCode: status,
      broken: isRealBrokenStatus(status)
    };
  });
  const domainChecks = rec(rec(rec(input.summary).domain_info).checks);
  const probe = (_e = input.siteProbe) != null ? _e : {};
  const siteCheck = (probed, crawled) => typeof probed === "boolean" ? probed : typeof crawled === "boolean" ? crawled : null;
  return {
    domain: input.domain,
    crawledAt: input.crawledAt,
    provider: "dataforseo",
    pages,
    resources,
    links,
    site: {
      robotsTxt: siteCheck(probe.robotsTxt, domainChecks.robots_txt),
      sitemap: siteCheck(probe.sitemap, domainChecks.sitemap)
    }
  };
}

// src/social-cadence.ts
var SOCIAL_CADENCE_CONTRACT_VERSION = "social-cadence.v1";
var SOCIAL_CADENCE_KINDS = ["feed", "short", "video"];
var SOCIAL_CADENCE_SHORT_PACK = "pack:shorts";
var DASH3 = /[\u2013\u2014]/;
function isShortPackRef(channels) {
  return channels === SOCIAL_CADENCE_SHORT_PACK;
}
function validateSocialCadencePlan(plan) {
  var _a, _b;
  const problems = [];
  if (plan.version !== SOCIAL_CADENCE_CONTRACT_VERSION) {
    problems.push({ field: "version", message: `expected ${SOCIAL_CADENCE_CONTRACT_VERSION}` });
  }
  if (!((_a = plan.product) == null ? void 0 : _a.trim())) problems.push({ field: "product", message: "required" });
  if (!Array.isArray(plan.lanes) || plan.lanes.length === 0) {
    problems.push({ field: "lanes", message: "at least one lane required" });
  }
  (_b = plan.lanes) == null ? void 0 : _b.forEach((lane, i) => {
    const p = `lanes[${i}]`;
    if (!SOCIAL_CADENCE_KINDS.includes(lane.kind)) {
      problems.push({ field: `${p}.kind`, message: "unknown kind" });
    }
    if (lane.channels !== SOCIAL_CADENCE_SHORT_PACK) {
      if (!Array.isArray(lane.channels) || lane.channels.length === 0) {
        problems.push({ field: `${p}.channels`, message: "channel list or pack:shorts required" });
      }
    } else if (lane.kind !== "short") {
      problems.push({ field: `${p}.channels`, message: "pack:shorts only valid for short kind" });
    }
    if (!Array.isArray(lane.weekdays) || lane.weekdays.length === 0) {
      problems.push({ field: `${p}.weekdays`, message: "required" });
    } else {
      for (const d of lane.weekdays) {
        if (!Number.isInteger(d) || d < 1 || d > 7) {
          problems.push({ field: `${p}.weekdays`, message: "ISO weekday must be 1 to 7" });
          break;
        }
      }
    }
    if (!Number.isInteger(lane.hour) || lane.hour < 0 || lane.hour > 23) {
      problems.push({ field: `${p}.hour`, message: "0 to 23" });
    }
    if (!Number.isInteger(lane.minute) || lane.minute < 0 || lane.minute > 59) {
      problems.push({ field: `${p}.minute`, message: "0 to 59" });
    }
    if (!Number.isInteger(lane.perWeek) || lane.perWeek < 1 || lane.perWeek > 7) {
      problems.push({ field: `${p}.perWeek`, message: "1 to 7" });
    }
    if (Array.isArray(lane.weekdays) && lane.weekdays.length > 0 && lane.perWeek > lane.weekdays.length) {
      problems.push({ field: `${p}.perWeek`, message: "cannot exceed weekday count" });
    }
    if (lane.everyWeeks !== void 0 && (!Number.isInteger(lane.everyWeeks) || lane.everyWeeks < 1 || lane.everyWeeks > 4)) {
      problems.push({ field: `${p}.everyWeeks`, message: "1 to 4" });
    }
    if (lane.perMonth !== void 0 && (!Number.isInteger(lane.perMonth) || lane.perMonth < 1 || lane.perMonth > 4)) {
      problems.push({ field: `${p}.perMonth`, message: "1 to 4 (the first N of its weekday each month)" });
    }
    if (lane.kind === "feed" && Array.isArray(lane.channels)) {
      const videoOnly = lane.channels.filter((c) => VIDEO_ONLY_CHANNELS.includes(c));
      if (videoOnly.length) {
        problems.push({ field: `${p}.channels`, message: `image posts are never scheduled on ${videoOnly.join(", ")}` });
      }
    }
    const blob = JSON.stringify(lane);
    if (DASH3.test(blob)) {
      problems.push({ field: p, message: "no em or en dashes" });
    }
  });
  problems.push(...sameDayCollisions(plan));
  return problems;
}
var VIDEO_ONLY_CHANNELS = ["youtube", "tiktok"];
function imagePostAllowedOnChannel(channel2) {
  return !VIDEO_ONLY_CHANNELS.includes(String(channel2).trim().toLowerCase());
}
function sameDayCollisions(plan) {
  var _a;
  const used = /* @__PURE__ */ new Map();
  const problems = [];
  (_a = plan.lanes) == null ? void 0 : _a.forEach((lane, i) => {
    if (!Array.isArray(lane.channels) || !Array.isArray(lane.weekdays)) return;
    for (const channel2 of lane.channels) {
      for (const day of lane.weekdays.slice(0, lane.perWeek)) {
        const key = `${channel2}|${day}`;
        const prior = used.get(key);
        if (prior !== void 0 && prior !== i) {
          problems.push({ field: `lanes[${i}].weekdays`, message: `${channel2} already posts on weekday ${day} (lanes[${prior}]); one post per channel per day` });
        } else used.set(key, i);
      }
    }
  });
  return problems;
}
var DEFAULT_SHORT_PACK_WEEKDAYS = [1, 3, 5];
var DEFAULT_SHORT_PACKS_PER_WEEK = 3;
var DEFAULT_FEED_WEEKDAYS = [1, 3, 5];
var DEFAULT_FEED_PER_WEEK = 3;
var DEFAULT_GBP_WEEKDAYS = [2, 4];
var DEFAULT_GBP_PER_WEEK = 2;
var DEFAULT_LONG_FORM_WEEKDAYS = [5];
var DEFAULT_LONG_FORM_PER_WEEK = 1;
var DEFAULT_CADENCE_SLOT_HOUR = 9;
var DEFAULT_CADENCE_SLOT_MINUTE = 30;
var DEFAULT_LONG_FORM_HOUR = 11;
var DEFAULT_LONG_FORM_MINUTE = 0;
var DEFAULT_CADENCE_WINDOW_WEEKS = 4;
var LONG_VIDEOS_PER_MONTH = 3;
var SHORTS_PER_MONTH = 12;
var SHORT_DAYS = [1, 3, 5];
var IMAGE_DAYS = [2, 4, 6];
var LONG_VIDEO_DAYS = [4];
var GBP_POSTS_PER_WEEK = 2;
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
var CLIENT_IMAGE_DAYS = [2, 4, 6];
var CLIENT_GBP_DAYS = [2, 4];
var CHANNEL_CADENCE_CLIENT = {
  facebook: [{ kind: "feed", perWeek: 3, weekdays: CLIENT_IMAGE_DAYS }],
  instagram: [{ kind: "feed", perWeek: 3, weekdays: CLIENT_IMAGE_DAYS }],
  linkedin: [{ kind: "feed", perWeek: 3, weekdays: CLIENT_IMAGE_DAYS }],
  google_business: [{ kind: "feed", perWeek: 2, weekdays: CLIENT_GBP_DAYS }]
};
var CHANNEL_CADENCE_1126 = {
  youtube: [
    { kind: "short", perWeek: 3, weekdays: [1, 3, 5] },
    { kind: "video", perWeek: 1, weekdays: [4] }
  ],
  tiktok: [
    { kind: "short", perWeek: 4, weekdays: [1, 2, 4, 5] },
    { kind: "video", perWeek: 1, weekdays: [6], everyWeeks: 2 }
  ],
  facebook: [
    { kind: "feed", perWeek: 3, weekdays: [1, 3, 5] },
    { kind: "short", perWeek: 1, weekdays: [2] }
  ],
  instagram: [
    { kind: "feed", perWeek: 3, weekdays: [1, 3, 5] },
    { kind: "short", perWeek: 2, weekdays: [2, 4] }
  ],
  linkedin: [
    { kind: "feed", perWeek: 3, weekdays: [1, 3, 5] },
    { kind: "short", perWeek: 1, weekdays: [4] }
  ],
  google_business: [
    { kind: "feed", perWeek: 2, weekdays: [2, 4] },
    { kind: "short", perWeek: 1, weekdays: [5] }
  ]
};
var SHORT_CARRIAGE = {
  youtube: "home",
  tiktok: "home",
  instagram: "home",
  facebook: "video",
  linkedin: "video",
  google_business: "cover"
};
var DAY_KIND = { short: "short", feed: "image", video: "long" };
function cadenceDayKinds(table) {
  const out = { 1: null, 2: null, 3: null, 4: null, 5: null, 6: null, 7: null };
  for (const rows2 of Object.values(table)) {
    for (const r of rows2) for (const d of r.weekdays.slice(0, r.perWeek)) {
      const k = DAY_KIND[r.kind];
      if (!out[d] || out[d] === "long") out[d] = k === "long" && out[d] ? out[d] : k;
    }
  }
  return out;
}
function cadenceDayConflicts(table) {
  const byDay = /* @__PURE__ */ new Map();
  for (const rows2 of Object.values(table)) {
    for (const r of rows2) {
      if (r.kind === "video") continue;
      for (const d of r.weekdays.slice(0, r.perWeek)) byDay.set(d, (byDay.get(d) || /* @__PURE__ */ new Set()).add(DAY_KIND[r.kind]));
    }
  }
  return [...byDay.entries()].filter(([, k]) => k.size > 1).map(([weekday, k]) => ({ weekday, kinds: [...k] }));
}
var CADENCE_MONTH_WEEKS = 4;
function monthlyLaneTarget(lane) {
  var _a;
  if (lane.perMonth) return lane.perMonth;
  return Math.round(lane.perWeek * CADENCE_MONTH_WEEKS / Math.max(1, (_a = lane.everyWeeks) != null ? _a : 1));
}

// src/social-day-slot.ts
var SOCIAL_DAY_SLOT_TIME_ZONE = "America/New_York";
var SOCIAL_DAY_SLOT_STATUSES = ["scheduled", "publishing", "published"];
var SOCIAL_DAY_SLOT_RULE = "One post per channel per day, any format (a YouTube Short and a YouTube video share the limit), on the New York calendar day. The post itself never counts.";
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
  for (const row of rows2) {
    if (candidate.id && row.id === candidate.id) continue;
    if (!holds.has(String(row.status || ""))) continue;
    if (!socialSlotChannelsOverlap(row.channel, candidate.channel)) continue;
    if (socialSlotDayKey(row.scheduledAt, tz) === day) return row;
  }
  return null;
}
function socialChannelDaysTaken(rows2, candidate, opts) {
  const tz = (opts == null ? void 0 : opts.timeZone) || SOCIAL_DAY_SLOT_TIME_ZONE;
  const holds = /* @__PURE__ */ new Set([...SOCIAL_DAY_SLOT_STATUSES, ...(opts == null ? void 0 : opts.alsoStatuses) || []]);
  const out = /* @__PURE__ */ new Set();
  for (const row of rows2) {
    if (candidate.id && row.id === candidate.id) continue;
    if (!holds.has(String(row.status || ""))) continue;
    if (!socialSlotChannelsOverlap(row.channel, candidate.channel)) continue;
    const day = socialSlotDayKey(row.scheduledAt, tz);
    if (day) out.add(day);
  }
  return out;
}

// src/sign-in.ts
var SIGN_IN_CONTRACT = "sign-in.v1";
var SIGN_IN_SESSION_SECONDS = 60 * 60 * 24 * 14;
var FORGOT_PASSWORD_CONFIRMATION = "If that email has an account, we sent a link to set a new password.";
var SESSION_EXPIRED_MESSAGE = "Your session expired. Sign in again to continue.";
var SIGN_IN_FAILED_MESSAGE = "Could not sign in. Check the email and password.";
var SIGN_IN_ROLE_LEVEL = Object.freeze({
  customer: 1,
  staff: 2,
  superadmin: 3
});
function signInHeading(_brand, audience) {
  if (audience === "customer") return "Sign in to your school";
  return "Sign in";
}
var CONTROL_OR_BACKSLASH = /[\u0000-\u001F\u007F\\]/;
var ENCODED_SLASH_START = /^\/(%2f|%5c)/i;
var RESOLVE_ORIGIN = "https://return-to.invalid";
function safeReturnTo(raw, fallback = "/", opts = {}) {
  const value = String(raw != null ? raw : "").replace(/^ +| +$/g, "");
  if (!value || CONTROL_OR_BACKSLASH.test(value)) return fallback;
  if (value.startsWith("//")) return fallback;
  let origin = RESOLVE_ORIGIN;
  if (opts.allowedOrigin) {
    try {
      origin = new URL(opts.allowedOrigin).origin;
    } catch (e) {
      return fallback;
    }
  }
  const absolute = /^https?:\/\//i.test(value);
  if (!(value.startsWith("/") || absolute && opts.allowedOrigin)) return fallback;
  let decoded;
  try {
    decoded = decodeURIComponent(value);
  } catch (e) {
    return fallback;
  }
  if (CONTROL_OR_BACKSLASH.test(decoded)) return fallback;
  let parsed;
  try {
    parsed = new URL(value, origin);
  } catch (e) {
    return fallback;
  }
  if (parsed.origin !== origin || parsed.username || parsed.password) return fallback;
  const path = parsed.pathname + parsed.search + parsed.hash;
  if (!path.startsWith("/") || path[1] === "/" || path[1] === "\\") return fallback;
  if (ENCODED_SLASH_START.test(path)) return fallback;
  return path;
}
function loginPath(returnTo, expired = false) {
  const params = new URLSearchParams();
  params.set("returnTo", safeReturnTo(returnTo, "/"));
  if (expired) params.set("expired", "1");
  return `/login?${params.toString()}`;
}
function landingAfterSignIn(role, returnTo) {
  const level = SIGN_IN_ROLE_LEVEL[role] || 1;
  const dest = safeReturnTo(returnTo, level >= 2 ? "/staff" : "/");
  if (level < 2 && (dest === "/staff" || dest.startsWith("/staff/") || dest.startsWith("/staff?"))) {
    return "/";
  }
  return dest;
}

// src/google-button-parity.ts
function assertGoogleButtonParity(opts) {
  const action = typeof opts.googleAction === "string" ? opts.googleAction.trim() : "";
  if (!action) return;
  if (opts.providerRegistered) return;
  const where = opts.host ? ` on ${opts.host}` : "";
  throw new Error(
    `Google sign-in button would render${where} but the Google social provider is not registered. Hide googleAction or set GOOGLE_CLIENT_ID/SECRET (or SEO_GOOGLE_*).`
  );
}
function googleButtonAllowed(opts) {
  return Boolean(opts.providerRegistered && opts.hostAllowed);
}

// src/staff-roles-emails.ts
var ENTERPRISE_SUPERADMIN_EMAILS = Object.freeze([
  "robert@onpavilion.com",
  "robert@businessrocket.ai",
  "robert@auraflux.co",
  "robert@hskrg.com"
]);
function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}
function isEnterpriseSuperadminEmail(email) {
  const e = normalizeEmail(email);
  if (!e) return false;
  return ENTERPRISE_SUPERADMIN_EMAILS.includes(e);
}
function parseEmailList(raw) {
  return String(raw || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
}
function parseSuperadminEmails(raw) {
  const fromEnv = parseEmailList(raw);
  const base = [...ENTERPRISE_SUPERADMIN_EMAILS];
  if (!fromEnv.length) return base;
  return [.../* @__PURE__ */ new Set([...base, ...fromEnv])];
}
function isSuperadminEmail(email, envRaw) {
  const e = normalizeEmail(email);
  if (!e) return false;
  if (isEnterpriseSuperadminEmail(e)) return true;
  return parseSuperadminEmails(envRaw).includes(e);
}

// src/staff-roles.ts
var STAFF_ROLES_CONTRACT = "staff-roles.v1";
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
function emailMatchesStaffDomains(email, domains) {
  const e = normalizeEmail(email);
  if (!e.includes("@")) return false;
  return domains.some((d) => e.endsWith(`@${String(d).trim().toLowerCase()}`));
}
function isAurafluxStaffAllowlistedEmail(email, opts) {
  const e = normalizeEmail(email);
  if (!e) return false;
  if (isSuperadminEmail(e, opts == null ? void 0 : opts.superadminEmailsEnv)) return true;
  if (emailMatchesStaffDomains(e, BRAND_STAFF_ALLOWLIST_SOURCE.auraflux.domains)) return true;
  return parseEmailList(opts == null ? void 0 : opts.staffEmailsEnv).includes(e);
}
function normalizeEnterpriseRole(raw) {
  const r = String(raw || "").trim().toLowerCase();
  if (r === "superadmin") return "superadmin";
  if (r === "staff" || r === "admin") return "staff";
  return "customer";
}
function enterpriseRoleAtLeast(role, min) {
  const have = ENTERPRISE_ROLE_LEVEL[normalizeEnterpriseRole(role)] || 0;
  const need = ENTERPRISE_ROLE_LEVEL[min] || 99;
  return have >= need;
}
function resolveEnterpriseStaffRole(input) {
  const email = normalizeEmail(input.email);
  if (isSuperadminEmail(email, input.superadminEmailsEnv)) return "superadmin";
  const stored = normalizeEnterpriseRole(input.storedRole);
  if (stored === "superadmin") {
    if (input.brand === "auraflux") {
      return isAurafluxStaffAllowlistedEmail(email, {
        staffEmailsEnv: input.staffEmailsEnv,
        superadminEmailsEnv: input.superadminEmailsEnv
      }) ? "staff" : "customer";
    }
    if (input.onBrandStaffAllowlist) return "staff";
    return "customer";
  }
  if (input.brand === "auraflux") {
    return isAurafluxStaffAllowlistedEmail(email, {
      staffEmailsEnv: input.staffEmailsEnv,
      superadminEmailsEnv: input.superadminEmailsEnv
    }) ? "staff" : "customer";
  }
  if (stored === "staff") return "staff";
  if (input.onBrandStaffAllowlist) return "staff";
  return "customer";
}

// src/staff-surface.ts
var BUFFER_LABEL = "Buffer";
var NATIVE_AUTO_LABEL = "Native auto-publish";
var CHANNEL_OFF_LABEL = "Off";
var PAVILION_GBP_OFF_LABEL = "Off (awaiting Google verification)";
var NOT_MANAGED_LABEL = "Not managed";
var ADS_OFF_LABEL = "Ads off";
var ADS_PASSKEY_BLOCKED_LABEL = "Blocked: passkey reconnect needed";
var GBP_BY_HAND_LABEL = BUFFER_LABEL;
var GBP_NOT_APPLICABLE_LABEL = NOT_MANAGED_LABEL;
var TIKTOK_ON_HOLD_LABEL = CHANNEL_OFF_LABEL;
var TIKTOK_AUTO_LABEL = BUFFER_LABEL;
var BUFFER_READY_LABEL = BUFFER_LABEL;
var STAFF_SURFACE_BRANDS = ["businessrocket", "pavilion", "auraflux", "rcg"];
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
  var _a;
  const id = cleanWorkspace(workspaceId);
  if (client) return Boolean((_a = client.bufferWorkspaces) == null ? void 0 : _a.includes(id));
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
  const ch = String(channel2 || "").trim().toLowerCase();
  if (ch === "google_business" || ch === "gbp") {
    if (client == null ? void 0 : client.gbpNotManaged) return surface("not_managed", NOT_MANAGED_LABEL);
    if (!client && org === "pavilion" && isKnownBufferWorkspace(workspaceId, null) && !(buffer && bufferReady(buffer))) {
      return surface("off", PAVILION_GBP_OFF_LABEL);
    }
    return bufferOn(workspaceId, org, client, "google_business", buffer) ? surface("buffer", BUFFER_LABEL) : surface("off", CHANNEL_OFF_LABEL);
  }
  if (ch === "tiktok") {
    return bufferOn(workspaceId, org, client, "tiktok", buffer) ? surface("buffer", BUFFER_LABEL) : surface("off", CHANNEL_OFF_LABEL);
  }
  if (NATIVE_CHANNELS.has(ch)) return surface("native", NATIVE_AUTO_LABEL, true);
  return surface("off", CHANNEL_OFF_LABEL);
}
function gbpSurface(workspaceId, buffer, clients) {
  return channelSurface(workspaceId, "google_business", buffer, clients);
}
function googleAdsSurface(workspaceId, clients) {
  var _a;
  if ((_a = findClientOrg(workspaceId, clients)) == null ? void 0 : _a.googleAdsConnect) {
    return { label: ADS_PASSKEY_BLOCKED_LABEL, canConnect: true, connected: false };
  }
  return { label: ADS_OFF_LABEL, canConnect: false, connected: false };
}
function metaAdsSurface(workspaceId, clients) {
  var _a;
  if ((_a = findClientOrg(workspaceId, clients)) == null ? void 0 : _a.metaAdsConnected) {
    return { label: "Connected", canConnect: false, connected: true };
  }
  return { label: ADS_OFF_LABEL, canConnect: false, connected: false };
}
function tiktokSurface(workspaceId, buffer, clients) {
  return channelSurface(workspaceId, "tiktok", buffer, clients);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ADS_CONTRACT_VERSION,
  ADS_OFF_LABEL,
  ADS_PASSKEY_BLOCKED_LABEL,
  ADS_STALE_DAYS,
  AFFILIATE_BRAND_ORIGIN,
  AFFILIATE_COMP_PLANS,
  AFFILIATE_DEFAULT_STAGE,
  AFFILIATE_EVENT_KINDS,
  AFFILIATE_EVENT_STATUSES,
  AFFILIATE_PAYOUT_PREFERENCES,
  AFFILIATE_PAYOUT_STATUSES,
  AF_AGENCY_SUBS_MAX,
  AF_AGENCY_SUBS_MIN,
  AF_CREATOR_SUBS_MAX,
  AF_CREATOR_SUBS_MIN,
  AF_DESIGN_PARTNER_STARTER_ID,
  AF_KICK_SOFT_CATEGORY_SUBS_MIN,
  AF_LONG_FORM_MIN_SECONDS,
  AF_LONG_FORM_PLAYLIST_PATTERN,
  AF_LONG_FORM_WINDOW_DAYS,
  AF_RISING_SUBS_MAX,
  AF_RISING_SUBS_MIN,
  AF_TRIAL_DAYS,
  AF_TWITCH_AVG_STREAM_MIN_SECONDS,
  AF_YOUTUBE_LONG_UPLOADS_MIN,
  BANNED_MARKETING_PHRASES,
  BLOG_ANSWER_MAX_WORDS,
  BLOG_CLUSTER_MAX_POSTS,
  BLOG_CLUSTER_MIN_POSTS,
  BLOG_CONCLUSION_HEADING,
  BLOG_DRAFT_CONTRACT_VERSION,
  BLOG_EXTERNAL_LINKS_MAX,
  BLOG_EXTERNAL_LINKS_MIN,
  BLOG_FAQ_MAX,
  BLOG_FAQ_MIN,
  BLOG_INTERNAL_LINKS_EXTRA_LONG_WORDS,
  BLOG_INTERNAL_LINKS_LONG_MAX,
  BLOG_INTERNAL_LINKS_LONG_WORDS,
  BLOG_INTERNAL_LINKS_MAX,
  BLOG_INTERNAL_LINKS_MIN,
  BLOG_INTERNAL_LINKS_SHORT_MAX,
  BLOG_PILLARS,
  BLOG_QUERY_REPEAT_MAX,
  BLOG_QUERY_REPEAT_MIN,
  BLOG_SECTIONS_MAX,
  BLOG_SECTIONS_MIN,
  BLOG_SEO_DESCRIPTION_MAX,
  BLOG_SEO_DESCRIPTION_MIN,
  BLOG_TARGET_QUERY_MAX,
  BLOG_TARGET_QUERY_MAX_WORDS,
  BLOG_TITLE_BENEFIT_PATTERN,
  BLOG_TITLE_BENEFIT_VERBS,
  BLOG_TITLE_MAX,
  BLOG_WORDS_MAX,
  BLOG_WORDS_MIN,
  BRAND_STAFF_ALLOWLIST_SOURCE,
  BR_DEMO_LINE,
  BR_DEMO_URL,
  BR_OSM_BBOX_NOVA,
  BR_PLACES_METROS,
  BR_TRADE_QUERIES,
  BUFFER_CUTOVER_DEFAULTS,
  BUFFER_LABEL,
  BUFFER_READY_LABEL,
  BUYER_EDITOR_CONTRACT,
  BUYER_FONT_SANS_ALLOWLIST,
  BUYER_THEME_COLOR_ALLOWLIST,
  CADENCE_MONTH_WEEKS,
  CHANNEL_CADENCE_1126,
  CHANNEL_CADENCE_CLIENT,
  CHANNEL_CADENCE_V2,
  CHANNEL_OFF_LABEL,
  CLIENT_GBP_DAYS,
  CLIENT_IMAGE_DAYS,
  CORE_BLOCKS,
  CUSTOMER_CRM_CONTRACT_VERSION,
  CUSTOMER_EXCLUDED_MODULES,
  CUSTOMER_LIFECYCLE_LABELS,
  CUSTOMER_LIFECYCLE_STAGES,
  CUSTOMER_MARKETING_ENTITLEMENTS,
  ContractValidationError,
  DAY_COUNT_FIELDS,
  DEEP_CRAWL_PATH_HINT,
  DEFAULT_CADENCE_SLOT_HOUR,
  DEFAULT_CADENCE_SLOT_MINUTE,
  DEFAULT_CADENCE_WINDOW_WEEKS,
  DEFAULT_FEED_PER_WEEK,
  DEFAULT_FEED_WEEKDAYS,
  DEFAULT_GBP_PER_WEEK,
  DEFAULT_GBP_WEEKDAYS,
  DEFAULT_LONG_FORM_HOUR,
  DEFAULT_LONG_FORM_MINUTE,
  DEFAULT_LONG_FORM_PER_WEEK,
  DEFAULT_LONG_FORM_WEEKDAYS,
  DEFAULT_SEND_WINDOW,
  DEFAULT_SHORT_PACKS_PER_WEEK,
  DEFAULT_SHORT_PACK_WEEKDAYS,
  DEFAULT_SITE_AUDIT_THRESHOLDS,
  ENTERPRISE_ROLES,
  ENTERPRISE_ROLE_LEVEL,
  ENTERPRISE_SUPERADMIN_EMAILS,
  FLEET_SLICE_SERIES_DEFAULT_DAYS,
  FLEET_SLICE_SERIES_MAX_DAYS,
  FLEET_SLICE_SERIES_MAX_ROWS,
  FLIPPA_MARKETPLACE_PRESETS,
  FLIPPA_SCHOOL_CLAIM_TIERS,
  FORGOT_PASSWORD_CONFIRMATION,
  GA4_STALE_DAYS,
  GBP_BY_HAND_LABEL,
  GBP_IMAGE_DAYS,
  GBP_NOT_APPLICABLE_LABEL,
  GBP_POSTS_PER_WEEK,
  GBP_SHORT_DAYS,
  GBP_STALE_DAYS,
  GSC_STALE_DAYS,
  HOUSE_STYLE_SYSTEM_LINES,
  HSKRG_CONTRACTS_VERSION,
  HSKRG_PACKAGE_STAMP,
  IMAGE_DAYS,
  LINK_IN_BIO_HOST,
  LISTING_BASELINE_PRESETS,
  LONG_VIDEOS_PER_MONTH,
  LONG_VIDEO_DAYS,
  MANAGED_APP_RETAINER_FEATURES,
  MANAGED_APP_RETAINER_LABELS,
  MANAGED_HOSTING_SETTING_KEY,
  MARKETING_BRAND_ORG_IDS,
  MARKETING_CHANNELS,
  MARKETING_HOUSE_STYLE_VERSION,
  MARKETING_ORG_IDS,
  MARKETING_ORG_LABELS,
  META_ADS_TOKEN_CONTRACT_VERSION,
  METRICS,
  METRIC_IDS,
  MIDATLANTIC_PROSPECT_CITY_HINT,
  MIDATLANTIC_PROSPECT_COUNTIES,
  MIDATLANTIC_PROSPECT_STATES,
  MODULE_CATALOG,
  MODULE_CATALOG_VERSION,
  MODULE_GROUPS,
  MODULE_GROUP_LABEL,
  MODULE_NAMING_VERSION,
  MODULE_PRESETS,
  MODULE_PRESET_AF_STARTER,
  MODULE_PRESET_BR_STARTER,
  MODULE_PRESET_CEDAR_GROVE,
  MODULE_PRESET_DEDICATED_SCHOOL,
  MODULE_PRESET_FIELDLANE,
  MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER,
  MODULE_PRESET_FLIPPA_FUNDRAISING,
  MODULE_PRESET_FLIPPA_LEAD_SITE,
  MODULE_PRESET_FLIPPA_MEMBERSHIP,
  MODULE_PRESET_FLIPPA_PROGRAMS,
  MODULE_PRESET_FLIPPA_RETAIL,
  MODULE_PRESET_FLIPPA_SCHOOL_FULL,
  MODULE_PRESET_FLIPPA_TRADES_OS,
  MODULE_PRESET_PAVILION_CUSTOMER,
  MODULE_PRESET_PAVILION_DEMO,
  MODULE_PRESET_PAVILION_TRIAL,
  MODULE_PRODUCTS,
  MODULE_SURFACES,
  MODULE_VERTICALS,
  NATIVE_AUTO_LABEL,
  NAV_ZONES,
  NOT_MANAGED_LABEL,
  NOT_MEASURED_KPIS,
  NOT_MEASURED_NOTE,
  NOVA_PROSPECT_CITY_HINT,
  NOVA_PROSPECT_COUNTIES,
  ORDER_ACTIONS,
  ORDER_BILLING_EVENTS,
  ORDER_BILLING_STATES,
  ORDER_PRODUCTS,
  ORDER_REMOVAL_DAYS,
  ORDER_STAGES,
  OUTBOUND_BOUNCE_AUTO_PAUSE_RATE,
  OUTBOUND_BOUNCE_FLAG_RATE,
  OUTBOUND_BRAND_DAILY_CAP,
  OUTBOUND_BRAND_DOMAINS,
  OUTBOUND_BRAND_IDS,
  OUTBOUND_BRAND_LABELS,
  OUTBOUND_BRAND_SEQUENCES,
  OUTBOUND_CALL_HOURS,
  OUTBOUND_CALL_OUTCOMES,
  OUTBOUND_CALL_OUTCOME_LABELS,
  OUTBOUND_COLD_STARTERS,
  OUTBOUND_CONTRACT_VERSION,
  OUTBOUND_DRAFT_PENDING_STATUS,
  OUTBOUND_FOCUS_EMAIL_TARGET,
  OUTBOUND_FOCUS_VELOCITY_BY_BRAND,
  OUTBOUND_FOCUS_VELOCITY_DEFAULTS,
  OUTBOUND_GOODBYE_DAYS,
  OUTBOUND_INTENTS,
  OUTBOUND_INTENT_LABELS,
  OUTBOUND_MAX_STEPS,
  OUTBOUND_MONTHLY_PROSPECT_TARGET,
  OUTBOUND_NO_OPEN_EXTRA_DAYS,
  OUTBOUND_RAMP,
  OUTBOUND_REPLY_CLASSES,
  OUTBOUND_REQUIRED_DNS,
  OUTBOUND_SCORECARD_ORG_IDS,
  OUTBOUND_STAGGER_WINDOWS,
  OUTBOUND_UNDO_BUFFER_MS,
  PAGE_TEMPLATES,
  PARTNERSHIPS_CONTRACT_VERSION,
  PARTNERSHIP_BRANDS,
  PARTNERSHIP_BRAND_LABEL,
  PARTNERSHIP_COMMISSION_TYPES,
  PARTNERSHIP_STAGES,
  PARTNERSHIP_TYPES,
  PARTNER_PROSPECT_STATUSES,
  PAVILION_GBP_OFF_LABEL,
  PAVILION_JUNK_EMAIL,
  PAVILION_NONPROFIT_REVENUE_MIN,
  PAVILION_OFFICER_EMAIL_LOCAL,
  PAVILION_PARENT_EMAIL_PREFER,
  PAVILION_ROLE_EMAIL_LOCAL,
  PAVILION_SCHOOL_INBOX_LOCAL,
  PAV_DEMO_LINE,
  PAV_DEMO_URL,
  PLACES_API_BILLABLE_DISABLED,
  PRODUCT_MODULE_IDS,
  PRODUCT_VERTICAL,
  PROGRAM_MODULE_CAPABILITY,
  PROGRAM_MODULE_CONTRACTS,
  PROGRAM_MODULE_CONTRACT_VERSION,
  PROSPECTS_CONTRACT_VERSION,
  PROSPECT_BRANDS,
  PROSPECT_SOURCES,
  SCORE_PERIODS,
  SCORE_STATUSES,
  SEO_ENGINE_CONTRACT_VERSION,
  SEO_FIX_CODE_CHANGE_ISSUE_IDS,
  SESSION_EXPIRED_MESSAGE,
  SHORTS_PER_MONTH,
  SHORT_CARRIAGE,
  SHORT_DAYS,
  SIGN_IN_CONTRACT,
  SIGN_IN_FAILED_MESSAGE,
  SIGN_IN_SESSION_SECONDS,
  SITE_AUDIT_CONTRACT_VERSION,
  SITE_AUDIT_ISSUES,
  SOCIAL_ASPECT_RATIOS,
  SOCIAL_CADENCE_CONTRACT_VERSION,
  SOCIAL_CADENCE_KINDS,
  SOCIAL_CADENCE_SHORT_PACK,
  SOCIAL_DAY_SLOT_RULE,
  SOCIAL_DAY_SLOT_STATUSES,
  SOCIAL_DAY_SLOT_TIME_ZONE,
  SOCIAL_HASHTAGS_MAX,
  SOCIAL_HASHTAGS_MIN,
  SOCIAL_HASHTAG_LIMITS,
  SOCIAL_HOOK_MAX,
  SOCIAL_POST_CONTRACT_VERSION,
  SOCIAL_VELOCITY_PLATFORMS,
  SOCIAL_VIDEO_CAMERA_MOTIONS,
  SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS,
  SOCIAL_VIDEO_SCENE_SOURCES,
  SOCIAL_VIDEO_SHORTS_DURATION_MAX,
  SOCIAL_VIDEO_SHORTS_DURATION_MIN,
  SOCIAL_VIDEO_SHORTS_SCENE_MAX,
  SOCIAL_VIDEO_SHORTS_SCENE_MIN,
  SOCIAL_VIDEO_TRANSITIONS,
  SOCIAL_VISUAL_TYPES,
  STAFF_CUSTOMER_CRM_SCHEMA_SQL,
  STAFF_ROLES_CONTRACT,
  STAFF_SURFACE_BRANDS,
  TARGETS_UNSET_DAYS,
  TARGETS_UNSET_RATIO,
  TIKTOK_AUTO_LABEL,
  TIKTOK_ON_HOLD_LABEL,
  TRAILING_TARGET_LIFT,
  TRAILING_TARGET_NOTE,
  US_PROSPECT_STATES,
  VERTICAL_AUDIENCE,
  VERTICAL_FORBIDDEN_WORDS,
  VERTICAL_LABEL,
  VIDEO_ONLY_CHANNELS,
  WEAK_CTA_PATTERNS,
  adsCampaignIsOn,
  adsCampaignLiveStatus,
  adsCostPerLead,
  adsDollarsToCents,
  adsDollarsToMicros,
  adsLeadCount,
  adsToggleNextStatus,
  afKickBandForFollowers,
  afKickSubscriberFloor,
  afSubscriberBand,
  affiliatePortalOverview,
  applyOrderBillingEvent,
  applyPhoneToFields,
  assertGoogleButtonParity,
  assertMarketingWriteAllowed,
  assertPlacesBillableAllowed,
  assessMetaAdsToken,
  averageSeconds,
  blogClusterLabel,
  blogClusterLinkPlan,
  blogFaqJsonLd,
  blogInternalLinksMax,
  blogPillarsForProduct,
  blogPostClusterRef,
  blogReadingMinutes,
  blogTargetPhraseBriefProblem,
  blogTitleBenefitVerb,
  blogTitlePromisesBenefit,
  blogTitleReadsProblems,
  blogTitleRepeatsVerbPattern,
  brandCheatSheet,
  brandContextForPrompt,
  brandIntentFieldKeys,
  brandIntentPrompt,
  brandListPrefix,
  brandPackForPreset,
  brandSequenceFor,
  brandSequenceSteps,
  bufferReady,
  buildAffiliateReferralLink,
  buildFleetScorecard,
  buildOrgScorecard,
  buildReachRegion,
  buildSiteAuditOverview,
  buyerWarnings,
  cadenceDayConflicts,
  cadenceDayKinds,
  calculateNextTouchWindow,
  campaignActivationProblems,
  channelSurface,
  checkoutPaymentBuilds,
  clampMailboxDailyCap,
  classifyBounceKind,
  classifyDataForSeoMicrodata,
  classifyReply,
  classifySeoFixApplyKind,
  cleanMarketingCopy,
  coldStarterById,
  coldStartersForBrand,
  coldStartersForIntent,
  companionDomain,
  complianceFooter,
  composeBlogHtml,
  composeBlogMarkdown,
  composeSocialPostText,
  configureClientOrgs,
  configuredClientOrgs,
  configuredReservedDomainRoots,
  contrastRatio,
  countWords,
  customerBrandLiteIncluded,
  customerDomainRecords,
  customerProvisionModules,
  dayCountContractProblems,
  daysBetween,
  defaultGoalsForOrg,
  deobfuscateEmails,
  discoverDeepContactUrls,
  discoverOrgDomains,
  emailDomain,
  emailMatchesStaffDomains,
  emptyBlock,
  emptyCustomerCrm,
  enrollmentStatusForReply,
  enterpriseRoleAtLeast,
  extractBounceOriginalMessageIds,
  extractBounceRecipients,
  extractEmails,
  extractFreemailContacts,
  extractLinks,
  extractMailtoEmails,
  extractOooUntil,
  extractPhones,
  extractSuggestedEmail,
  extractSuggestedEmails,
  findClientOrg,
  fitBlogTargetQuery,
  flattenDigest,
  flattenFieldMap,
  fleetSliceSeriesQuery,
  fleetSliceSeriesWindow,
  focusQueueSortKey,
  focusVelocityDefaults,
  formatCommission,
  formatLocalClock,
  gbpSurface,
  googleAdsSurface,
  googleButtonAllowed,
  hasBlockingWarning,
  hashSeed,
  houseStyleSystemBlock,
  imagePostAllowedOnChannel,
  inAfKickPoolBands,
  inAfSubscriberBand,
  inSendWindow,
  inboundBodyText,
  inspectInboundMail,
  isAddressChangePhrase,
  isAfKickSoftFloorCategory,
  isAffiliateEventKind,
  isAffiliateEventStatus,
  isAffiliatePayoutPreference,
  isAffiliatePayoutStatus,
  isAurafluxStaffAllowlistedEmail,
  isBlogInternalTarget,
  isBlogPillarId,
  isBounceNotice,
  isBrandDomainEmail,
  isBuyerFontSans,
  isBuyerThemeColor,
  isCallableLocalHour,
  isContactableEmail,
  isCoreBlock,
  isCustomerLifecycleStage,
  isEnterpriseSuperadminEmail,
  isKickLongForm,
  isLinkInBioHost,
  isMarketplaceAppPreset,
  isMetricId,
  isMidAtlanticProspectPlace,
  isModuleEnabled,
  isNovaLocalLead,
  isNovaProspectPlace,
  isOutboundListName,
  isPageTemplate,
  isPartnerProspectStatus,
  isPartnershipBrandId,
  isPartnershipCommissionType,
  isPartnershipStage,
  isPartnershipType,
  isPlaceholderEmail,
  isPoolListName,
  isRecord,
  isSafeHref,
  isShortPackRef,
  isSuperadminEmail,
  isTwitchLongForm,
  isValidEmail,
  isYoutubeLongForm,
  kpiMeasured,
  landingAfterSignIn,
  lifecycleFromProvisioningStatus,
  localParts,
  loginPath,
  longFormFlag,
  looksLikeParentOrgName,
  mailboxCapLimit,
  marketingOrgIds,
  marketingOrgLabel,
  mergeGoals,
  metaAdsSurface,
  moduleById,
  moduleNaming,
  modulesForProduct,
  monthlyLaneTarget,
  nameModulesFor,
  namePresetsFor,
  namedModulesForProduct,
  namedPresetsForProduct,
  normalizeAfKickCategoryKey,
  normalizeBlogPath,
  normalizeCustomerCrmPatch,
  normalizeCustomerDomain,
  normalizeEmail,
  normalizeEnterpriseRole,
  normalizePhone,
  normalizeSlug,
  normalizeSuggestedEmail,
  normalizeWebsite,
  onClientOrgsChange,
  orderActionBlocked,
  orderBillingEventFromStripe,
  orderDueForRemoval,
  orderFromTestCheckout,
  orderPitch,
  orderRemovalDate,
  orgRunsAds,
  orgRunsOutbound,
  orgRunsSocial,
  outboundBounceAction,
  outboundEmailTarget,
  outboundListName,
  outboundSourceDeskCopy,
  parseBuildApiResponse,
  parseCsv,
  parseCustomerCrmNotes,
  parseEmailList,
  parseFleetSliceSeries,
  parseFleetSliceSeriesRequest,
  parseIsoDurationSeconds,
  parseManagedHostingFlag,
  parseOrgDigest,
  parsePaidOrderBillingUpdate,
  parsePaidOrderIntake,
  parseProspectCsv,
  parseProspectStates,
  parseProvisionRequest,
  parseSuperadminEmails,
  parseTwitchDurationSeconds,
  partnerProspectStatusLabel,
  partnershipOverview,
  pathMatchesOffer,
  pickContactEmail,
  pickContactPhone,
  pickEngagedVariantIndex,
  pickMailbox,
  pickPavilionParentEmail,
  pickVariantIndex,
  placesBillableAllowed,
  poolListName,
  preferClusterSiblings,
  prependCrmNote,
  productRequiresBlogPillar,
  programModuleContract,
  prospectGeoTag,
  prospectLocalRank,
  prospectPhone,
  prospectTimezone,
  rampDailyCap,
  rankContactLinks,
  rankSuggestedEmails,
  registrableDomain,
  renderMerge,
  renderStep,
  resolveClientOrgs,
  resolveCustomerLifecycle,
  resolveEnterpriseStaffRole,
  resolveOutboundBrand,
  robotsAllows,
  safeParse,
  safeParseBuildApiResponse,
  safeParsePaidOrderBillingUpdate,
  safeParsePaidOrderIntake,
  safeParseProvisionRequest,
  safeReturnTo,
  sanitizeBlock,
  sanitizeEnabledModules,
  sanitizeHref,
  sanitizeTheme,
  scoreKpi,
  sellsCustomerBuilds,
  shouldDeferNoOpenFollowUp,
  signInHeading,
  siteAuditCrawlFromDataForSeo,
  siteHost,
  slugError,
  socialChannelDayClash,
  socialChannelDaysTaken,
  socialHashtagLimits,
  socialPlatformPace,
  socialSlotChannelsOverlap,
  socialSlotDayKey,
  socialSlotNetworks,
  sortLocalFirst,
  spin,
  staffSurfaceOrg,
  stageLabel,
  starterSections,
  stripLeadingBlogH1,
  stripQuoted,
  suggestedListName,
  supportsCustomerWebsiteBuild,
  suppressesAddress,
  targetsUnsetCheck,
  tidyBlogTitle,
  tiktokSurface,
  toOutboundCsv,
  unresolvedTags,
  validateBlogPostDraft,
  validateGoogleSearchAdDraft,
  validateMetaLeadAdDraft,
  validateSocialCadencePlan,
  validateSocialPostDraft,
  validateSocialVideoBeatSheet,
  velocityHealthPct,
  verticalForScope,
  weeklySocialDeficit
});
