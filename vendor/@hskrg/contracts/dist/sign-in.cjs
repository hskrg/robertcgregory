"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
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

// src/sign-in.ts
var sign_in_exports = {};
__export(sign_in_exports, {
  FORGOT_PASSWORD_CONFIRMATION: () => FORGOT_PASSWORD_CONFIRMATION,
  SESSION_EXPIRED_MESSAGE: () => SESSION_EXPIRED_MESSAGE,
  SIGN_IN_CONTRACT: () => SIGN_IN_CONTRACT,
  SIGN_IN_FAILED_MESSAGE: () => SIGN_IN_FAILED_MESSAGE,
  SIGN_IN_SESSION_SECONDS: () => SIGN_IN_SESSION_SECONDS,
  landingAfterSignIn: () => landingAfterSignIn,
  loginPath: () => loginPath,
  safeReturnTo: () => safeReturnTo,
  signInHeading: () => signInHeading
});
module.exports = __toCommonJS(sign_in_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  FORGOT_PASSWORD_CONFIRMATION,
  SESSION_EXPIRED_MESSAGE,
  SIGN_IN_CONTRACT,
  SIGN_IN_FAILED_MESSAGE,
  SIGN_IN_SESSION_SECONDS,
  landingAfterSignIn,
  loginPath,
  safeReturnTo,
  signInHeading
});
