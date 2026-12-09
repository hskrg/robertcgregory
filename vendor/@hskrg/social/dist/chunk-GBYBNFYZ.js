// src/production-switch.ts
var SOCIAL_PRODUCTION_ENV = "SOCIAL_PRODUCTION_ENABLED";
var SOCIAL_PAUSED_LOG = "social paused: SOCIAL_PRODUCTION_ENABLED not true";
var SOCIAL_PAUSED_BANNER = "Social production paused";
var SOCIAL_PAUSED_HTTP_STATUS = 423;
var SOCIAL_PAUSED_CODE = "social_paused";
function processEnv() {
  try {
    return typeof process !== "undefined" && process && process.env ? process.env : void 0;
  } catch (e) {
    return void 0;
  }
}
function isSocialProductionEnabled(env) {
  try {
    const source = env != null ? env : processEnv();
    return (source == null ? void 0 : source[SOCIAL_PRODUCTION_ENV]) === "true";
  } catch (e) {
    return false;
  }
}
var SocialProductionPausedError = class extends Error {
  constructor(where) {
    super(`${SOCIAL_PAUSED_LOG} (${where})`);
    this.code = SOCIAL_PAUSED_CODE;
    this.paused = true;
    this.name = "SocialProductionPausedError";
  }
};
function isSocialProductionPausedError(err) {
  return Boolean(err && typeof err === "object" && err.code === SOCIAL_PAUSED_CODE);
}
function logSocialPaused(where, log = console.info) {
  try {
    log(`${SOCIAL_PAUSED_LOG} (${where})`);
  } catch (e) {
  }
}
function socialProductionGate(where, opts = {}) {
  if (isSocialProductionEnabled(opts.env)) return true;
  logSocialPaused(where, opts.log);
  return false;
}
function assertSocialProductionEnabled(where, env) {
  if (!isSocialProductionEnabled(env)) throw new SocialProductionPausedError(where);
}
function socialProductionStatus(env) {
  const enabled = isSocialProductionEnabled(env);
  return { enabled, banner: enabled ? null : SOCIAL_PAUSED_BANNER, env: SOCIAL_PRODUCTION_ENV };
}
var SOCIAL_PUBLISH_PAUSED_ENV = "SOCIAL_PUBLISH_PAUSED";
var SOCIAL_PUBLISH_PAUSED_LOG = 'social publishing paused: SOCIAL_PUBLISH_PAUSED is not "false"';
var SOCIAL_PUBLISH_PAUSED_BANNER = "Social publishing paused";
var SOCIAL_PUBLISH_PAUSED_CODE = "social_publish_paused";
function isSocialPublishPaused(env) {
  try {
    const source = env != null ? env : processEnv();
    return (source == null ? void 0 : source[SOCIAL_PUBLISH_PAUSED_ENV]) !== "false";
  } catch (e) {
    return true;
  }
}
var SocialPublishPausedError = class extends Error {
  constructor(where) {
    super(`${SOCIAL_PUBLISH_PAUSED_LOG} (${where})`);
    this.code = SOCIAL_PUBLISH_PAUSED_CODE;
    this.paused = true;
    this.publishPaused = true;
    this.name = "SocialPublishPausedError";
  }
};
function isSocialPublishPausedError(err) {
  return Boolean(err && typeof err === "object" && err.code === SOCIAL_PUBLISH_PAUSED_CODE);
}
function socialPublishPauseGate(where, opts = {}) {
  var _a;
  if (!isSocialPublishPaused(opts.env)) return true;
  try {
    ;
    ((_a = opts.log) != null ? _a : console.info)(`${SOCIAL_PUBLISH_PAUSED_LOG} (${where})`);
  } catch (e) {
  }
  return false;
}
function assertSocialPublishNotPaused(where, env) {
  if (isSocialPublishPaused(env)) throw new SocialPublishPausedError(where);
}

export {
  SOCIAL_PRODUCTION_ENV,
  SOCIAL_PAUSED_LOG,
  SOCIAL_PAUSED_BANNER,
  SOCIAL_PAUSED_HTTP_STATUS,
  SOCIAL_PAUSED_CODE,
  isSocialProductionEnabled,
  SocialProductionPausedError,
  isSocialProductionPausedError,
  logSocialPaused,
  socialProductionGate,
  assertSocialProductionEnabled,
  socialProductionStatus,
  SOCIAL_PUBLISH_PAUSED_ENV,
  SOCIAL_PUBLISH_PAUSED_LOG,
  SOCIAL_PUBLISH_PAUSED_BANNER,
  SOCIAL_PUBLISH_PAUSED_CODE,
  isSocialPublishPaused,
  SocialPublishPausedError,
  isSocialPublishPausedError,
  socialPublishPauseGate,
  assertSocialPublishNotPaused
};
