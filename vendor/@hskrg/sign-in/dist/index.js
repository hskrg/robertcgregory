'use client'

// src/sign-in-screen.tsx
import { SESSION_EXPIRED_MESSAGE, SIGN_IN_FAILED_MESSAGE } from "@hskrg/contracts/sign-in";
import { jsx, jsxs } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs(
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
        /* @__PURE__ */ jsxs(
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
              /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }, children: [
                brand.logoUrl ? /* @__PURE__ */ jsx("img", { src: brand.logoUrl, alt: "", width: 36, height: 36, style: { borderRadius: 8 } }) : null,
                /* @__PURE__ */ jsx("p", { style: { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: brand.accent }, children: brand.name })
              ] }),
              /* @__PURE__ */ jsx("h1", { style: { margin: "0 0 8px", fontSize: 28, lineHeight: 1.2 }, children: heading }),
              /* @__PURE__ */ jsx("p", { style: { margin: "0 0 20px", fontSize: 14, lineHeight: 1.5, color: brand.muted, whiteSpace: "pre-line" }, children: lede }),
              expired ? /* @__PURE__ */ jsx("p", { role: "status", style: { fontSize: 14, margin: "0 0 12px" }, children: SESSION_EXPIRED_MESSAGE }) : null,
              failed ? /* @__PURE__ */ jsx("p", { role: "alert", style: { fontSize: 14, margin: "0 0 12px" }, children: SIGN_IN_FAILED_MESSAGE }) : null,
              notice ? /* @__PURE__ */ jsx("p", { role: "status", style: { fontSize: 14, margin: "0 0 12px" }, children: notice }) : null,
              googleAction ? /* @__PURE__ */ jsxs("form", { method: "post", action: googleAction, style: { marginBottom: 16 }, children: [
                /* @__PURE__ */ jsx("input", { type: "hidden", name: "returnTo", value: returnTo }),
                /* @__PURE__ */ jsx(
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
              /* @__PURE__ */ jsxs("form", { method: "post", action, children: [
                /* @__PURE__ */ jsx("input", { type: "hidden", name: "returnTo", value: returnTo }),
                /* @__PURE__ */ jsxs("label", { style: { display: "block", fontSize: 14, fontWeight: 600, marginBottom: 12 }, children: [
                  "Email",
                  /* @__PURE__ */ jsx(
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
                /* @__PURE__ */ jsxs("label", { style: { display: "block", fontSize: 14, fontWeight: 600, marginBottom: 16 }, children: [
                  "Password",
                  /* @__PURE__ */ jsx(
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
                /* @__PURE__ */ jsx(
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
              /* @__PURE__ */ jsx("p", { style: { margin: "16px 0 0", fontSize: 14, textAlign: "center" }, children: /* @__PURE__ */ jsx("a", { href: forgotHref, style: { color: brand.ink }, children: "Forgot password?" }) })
            ]
          }
        ),
        plansHref ? /* @__PURE__ */ jsxs("p", { style: { marginTop: 20, fontSize: 13, color: brand.muted }, children: [
          "New here? ",
          /* @__PURE__ */ jsx("a", { href: plansHref, style: { color: brand.ink }, children: "See plans" })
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
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs2("section", { children: [
    /* @__PURE__ */ jsx2("h2", { style: { margin: "0 0 8px", fontSize: 18 }, children: "Sign-in methods" }),
    /* @__PURE__ */ jsxs2("p", { style: { margin: "0 0 16px", fontSize: 14 }, children: [
      "Google",
      googleLinked ? " is linked" : " is not linked",
      ". Password",
      hasPassword ? " is set" : " is not set",
      ". Keep at least one."
    ] }),
    googleLinked ? /* @__PURE__ */ jsx2("form", { method: "post", action: unlinkGoogleAction, children: /* @__PURE__ */ jsx2("button", { type: "submit", disabled: !canUnlinkGoogle, children: canUnlinkGoogle ? "Unlink Google" : "Unlink Google (set a password first)" }) }) : /* @__PURE__ */ jsxs2("form", { method: "post", action: linkGoogleAction, children: [
      /* @__PURE__ */ jsx2("input", { type: "hidden", name: "returnTo", value: returnTo }),
      /* @__PURE__ */ jsx2("button", { type: "submit", children: "Link Google" })
    ] }),
    /* @__PURE__ */ jsxs2("form", { method: "post", action: passwordAction, style: { marginTop: 16 }, children: [
      /* @__PURE__ */ jsx2("p", { style: { fontWeight: 600, fontSize: 14 }, children: hasPassword ? "Change password" : "Set a password" }),
      hasPassword ? /* @__PURE__ */ jsxs2("label", { style: label, children: [
        "Current password",
        /* @__PURE__ */ jsx2("input", { type: "password", name: "currentPassword", autoComplete: "current-password", required: true, minLength: 8, style: field })
      ] }) : null,
      /* @__PURE__ */ jsxs2("label", { style: label, children: [
        "New password",
        /* @__PURE__ */ jsx2("input", { type: "password", name: "newPassword", autoComplete: "new-password", required: true, minLength: 8, style: field })
      ] }),
      /* @__PURE__ */ jsx2("button", { type: "submit", children: hasPassword ? "Change password" : "Set a password" })
    ] }),
    saved ? /* @__PURE__ */ jsx2("p", { role: "status", children: saved }) : null,
    error ? /* @__PURE__ */ jsx2("p", { role: "alert", children: error }) : null
  ] });
}
export {
  SignInMethods,
  SignInScreen
};
