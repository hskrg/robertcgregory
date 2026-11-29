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

// src/caps.ts
var caps_exports = {};
__export(caps_exports, {
  BLOG_CAP_UNCHECKED_MESSAGE: () => BLOG_CAP_UNCHECKED_MESSAGE,
  DEMO_BLOG_SPEND_MESSAGE: () => DEMO_BLOG_SPEND_MESSAGE,
  DEMO_BLOG_WORKSPACES: () => DEMO_BLOG_WORKSPACES,
  blogCapAllows: () => blogCapAllows,
  blogCapBlockMessage: () => blogCapBlockMessage,
  blogPostsCountedThisMonth: () => blogPostsCountedThisMonth,
  demoBlogSpendBlock: () => demoBlogSpendBlock,
  isDemoBlogWorkspace: () => isDemoBlogWorkspace
});
module.exports = __toCommonJS(caps_exports);
var DEMO_BLOG_WORKSPACES = ["fieldlane", "cedar-grove", "riverside", "northline"];
var DEMO_BLOG_SPEND_MESSAGE = "Demo workspaces do not generate blog drafts or images.";
var BLOG_CAP_UNCHECKED_MESSAGE = "Blog allowance could not be checked. Nothing was generated.";
function workspaceKey(value) {
  const host = value.split("/")[0].split(":")[0];
  return host.split(".")[0];
}
function isDemoBlogWorkspace(workspaceId) {
  const raw = String(workspaceId || "").trim().toLowerCase();
  if (!raw) return false;
  const keys = [raw, raw.split(":")[0], workspaceKey(raw)];
  return keys.some(
    (key) => DEMO_BLOG_WORKSPACES.includes(key) || key.startsWith("demo-") || key.startsWith("hskrg-test")
  );
}
function demoBlogSpendBlock(workspaceId) {
  return isDemoBlogWorkspace(workspaceId) ? DEMO_BLOG_SPEND_MESSAGE : null;
}
function blogCapBlockMessage(cap, used) {
  return `This plan includes ${cap} blog posts a month. ${used} used.`;
}
function blogCapAllows(cap, used, adding = 1) {
  if (cap == null) return null;
  const next = Math.max(0, used) + Math.max(0, adding);
  if (next > cap) return blogCapBlockMessage(cap, Math.max(0, used));
  return null;
}
function monthKey(now) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit"
  }).format(now).slice(0, 7);
}
function stampMonth(value) {
  const raw = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw.slice(0, 7);
  if (!raw) return "";
  const when = new Date(raw);
  if (Number.isNaN(when.getTime())) return raw.slice(0, 7);
  return monthKey(when);
}
function countsTowardBlogCap(post) {
  if (post.active) return true;
  if (post.scheduledAt) return true;
  return post.publishStatus === "publishing" || post.publishStatus === "published" || post.publishStatus === "publish_failed";
}
function blogPostsCountedThisMonth(posts, now = /* @__PURE__ */ new Date()) {
  const month = monthKey(now);
  return posts.filter((post) => {
    if (!countsTowardBlogCap(post)) return false;
    const when = stampMonth(post.scheduledAt || post.date);
    return when === month;
  }).length;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BLOG_CAP_UNCHECKED_MESSAGE,
  DEMO_BLOG_SPEND_MESSAGE,
  DEMO_BLOG_WORKSPACES,
  blogCapAllows,
  blogCapBlockMessage,
  blogPostsCountedThisMonth,
  demoBlogSpendBlock,
  isDemoBlogWorkspace
});
