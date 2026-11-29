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
  HELP_TOPICS: () => HELP_TOPICS,
  HelpStaff: () => HelpStaff
});
module.exports = __toCommonJS(src_exports);

// src/staff.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var HELP_TOPICS = [
  {
    id: "social-write",
    title: "Post to social",
    steps: [
      "Social, then Write.",
      "Pick the channel, write the post, and set a time.",
      "Press Save draft, then Approve it in the Queue. Nothing goes out before that."
    ],
    open: "Write a post"
  },
  {
    id: "social-google",
    title: "How Google Business Profile posts go out",
    steps: [
      "Approved Google posts publish through Buffer on their post day.",
      "Social, then Accounts shows whether Buffer is on for Google Business.",
      "If Buffer published a post but the Queue still shows it as not posted, open it and Mark posted."
    ],
    open: "Open the Queue"
  },
  {
    id: "social-accounts",
    title: "Connect a social account",
    steps: ["Social, then Accounts.", "Press Connect next to the network and sign in as that brand."],
    open: "Open Accounts"
  },
  {
    id: "outbound",
    title: "Send cold email",
    steps: [
      "Outbound, then Mailboxes. A brand mailbox sends up to 30 a day.",
      "Prospects: import a small, trusted list.",
      "Campaigns: write the steps, enroll the list, start it. Replies show under Replies."
    ],
    open: "Open Outbound"
  },
  {
    id: "newsletter",
    title: "Edit a newsletter drip",
    steps: [
      "Newsletter, then pick a campaign.",
      "Edit the subject and body. The first email sends when someone opts in.",
      "Turn sending on, then Save campaign."
    ],
    open: "Open Newsletter"
  },
  {
    id: "seo",
    title: "Do SEO work",
    steps: [
      "SEO: connect Google, clear health issues, pull Search Console.",
      "Use Engine for briefs, audit fixes, and backlink wins that feed the Scorecard.",
      "Scorecard under Marketing only shows goals vs actuals."
    ],
    open: "Open SEO"
  },
  {
    id: "customers",
    title: "Find a customer",
    steps: [
      "Open Customers.",
      "Marketing clients open SEO, Social, and Brand for that site.",
      "Platform builds open their own site Staff. Launch starts a new build."
    ],
    open: "Open Customers"
  }
];
function HelpStaff({ links }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-2xl font-bold text-[#1A1A1A]", children: "Help" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-1 text-sm text-[#5A6070]", children: "How to do each Staff job." })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-4 sm:grid-cols-2", children: HELP_TOPICS.filter((topic) => links[topic.id]).map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rounded-xl border border-[var(--outbound-line,#e5e7eb)] bg-white p-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "font-bold text-[#1A1A1A]", children: topic.title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { className: "mt-2 list-decimal space-y-1 pl-5 text-sm text-[#5A6070]", children: topic.steps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: step }, step)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "a",
        {
          href: links[topic.id],
          className: "mt-3 inline-block text-sm font-semibold text-[var(--outbound-accent,#111827)] hover:underline",
          children: topic.open
        }
      )
    ] }, topic.id)) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  HELP_TOPICS,
  HelpStaff
});
