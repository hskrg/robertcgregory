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
function safeReturnTo(raw, fallback = "/") {
  const value = String(raw || "").trim();
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\") || value.includes("://")) {
    return fallback;
  }
  return value;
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

export {
  SIGN_IN_CONTRACT,
  SIGN_IN_SESSION_SECONDS,
  FORGOT_PASSWORD_CONFIRMATION,
  SESSION_EXPIRED_MESSAGE,
  SIGN_IN_FAILED_MESSAGE,
  signInHeading,
  safeReturnTo,
  loginPath,
  landingAfterSignIn
};
