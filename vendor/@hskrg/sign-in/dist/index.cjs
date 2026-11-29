'use client'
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

// src/index.ts
var src_exports = {};
__export(src_exports, {
  SignInMethods: () => SignInMethods,
  SignInScreen: () => SignInScreen
});
module.exports = __toCommonJS(src_exports);

// src/sign-in-screen.tsx
var import_sign_in = require("@hskrg/contracts/sign-in");
var import_jsx_runtime = require("react/jsx-runtime");
function SignInScreen({
  brand,
  heading,
  lede,
  action,
  googleAction,
  forgotHref,
  plansHref,
  returnTo,
  expired = false,
  failed = false,
  notice
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "main",
    {
      id: "main-content",
      style: {
        minHeight: "100vh",
        background: brand.canvas,
        color: brand.ink,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 16px",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "section",
          {
            style: {
              width: "100%",
              maxWidth: 420,
              background: brand.card,
              border: `1px solid ${brand.border}`,
              borderRadius: 16,
              padding: 28,
              boxShadow: "0 12px 40px rgba(0,0,0,0.08)"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }, children: [
                brand.logoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: brand.logoUrl, alt: "", width: 36, height: 36, style: { borderRadius: 8 } }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: brand.accent }, children: brand.name })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { style: { margin: "0 0 8px", fontSize: 28, lineHeight: 1.2 }, children: heading }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { margin: "0 0 20px", fontSize: 14, lineHeight: 1.5, color: brand.muted, whiteSpace: "pre-line" }, children: lede }),
              expired ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { role: "status", style: { fontSize: 14, margin: "0 0 12px" }, children: import_sign_in.SESSION_EXPIRED_MESSAGE }) : null,
              failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { role: "alert", style: { fontSize: 14, margin: "0 0 12px" }, children: import_sign_in.SIGN_IN_FAILED_MESSAGE }) : null,
              notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { role: "status", style: { fontSize: 14, margin: "0 0 12px" }, children: notice }) : null,
              googleAction ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", { method: "post", action: googleAction, style: { marginBottom: 16 }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "hidden", name: "returnTo", value: returnTo }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    type: "submit",
                    style: {
                      width: "100%",
                      minHeight: 44,
                      borderRadius: 12,
                      border: `1px solid ${brand.border}`,
                      background: brand.card,
                      color: brand.ink,
                      fontWeight: 600,
                      cursor: "pointer"
                    },
                    children: "Continue with Google"
                  }
                )
              ] }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", { method: "post", action, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "hidden", name: "returnTo", value: returnTo }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { style: { display: "block", fontSize: 14, fontWeight: 600, marginBottom: 12 }, children: [
                  "Email",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "input",
                    {
                      type: "email",
                      name: "email",
                      autoComplete: "username",
                      required: true,
                      style: fieldStyle(brand)
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { style: { display: "block", fontSize: 14, fontWeight: 600, marginBottom: 16 }, children: [
                  "Password",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "input",
                    {
                      type: "password",
                      name: "password",
                      autoComplete: "current-password",
                      required: true,
                      minLength: 8,
                      style: fieldStyle(brand)
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    type: "submit",
                    style: {
                      width: "100%",
                      minHeight: 44,
                      borderRadius: 12,
                      border: "none",
                      background: brand.accent,
                      color: "#fff",
                      fontWeight: 700,
                      cursor: "pointer"
                    },
                    children: "Sign in"
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { margin: "16px 0 0", fontSize: 14, textAlign: "center" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: forgotHref, style: { color: brand.ink }, children: "Forgot password?" }) })
            ]
          }
        ),
        plansHref ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { marginTop: 20, fontSize: 13, color: brand.muted }, children: [
          "New here? ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: plansHref, style: { color: brand.ink }, children: "See plans" })
        ] }) : null
      ]
    }
  );
}
function fieldStyle(brand) {
  return {
    display: "block",
    width: "100%",
    marginTop: 6,
    boxSizing: "border-box",
    minHeight: 44,
    borderRadius: 10,
    border: `1px solid ${brand.border}`,
    padding: "10px 12px",
    fontSize: 16,
    background: brand.canvas,
    color: brand.ink
  };
}

// src/sign-in-methods.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function SignInMethods({
  googleLinked,
  hasPassword,
  linkGoogleAction,
  unlinkGoogleAction,
  passwordAction,
  returnTo = "/account",
  saved,
  error
}) {
  const canUnlinkGoogle = googleLinked && hasPassword;
  const label = { display: "block", fontSize: 14, fontWeight: 600, marginBottom: 12 };
  const field = {
    display: "block",
    width: "100%",
    marginTop: 6,
    boxSizing: "border-box",
    minHeight: 40,
    borderRadius: 8,
    border: "1px solid #d0d4dc",
    padding: "8px 10px",
    fontSize: 16
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { style: { margin: "0 0 8px", fontSize: 18 }, children: "Sign-in methods" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { style: { margin: "0 0 16px", fontSize: 14 }, children: [
      "Google",
      googleLinked ? " is linked" : " is not linked",
      ". Password",
      hasPassword ? " is set" : " is not set",
      ". Keep at least one."
    ] }),
    googleLinked ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("form", { method: "post", action: unlinkGoogleAction, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "submit", disabled: !canUnlinkGoogle, children: canUnlinkGoogle ? "Unlink Google" : "Unlink Google (set a password first)" }) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("form", { method: "post", action: linkGoogleAction, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "hidden", name: "returnTo", value: returnTo }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "submit", children: "Link Google" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("form", { method: "post", action: passwordAction, style: { marginTop: 16 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { fontWeight: 600, fontSize: 14 }, children: hasPassword ? "Change password" : "Set a password" }),
      hasPassword ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { style: label, children: [
        "Current password",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "password", name: "currentPassword", autoComplete: "current-password", required: true, minLength: 8, style: field })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { style: label, children: [
        "New password",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "password", name: "newPassword", autoComplete: "new-password", required: true, minLength: 8, style: field })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "submit", children: hasPassword ? "Change password" : "Set a password" })
    ] }),
    saved ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { role: "status", children: saved }) : null,
    error ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { role: "alert", children: error }) : null
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SignInMethods,
  SignInScreen
});
