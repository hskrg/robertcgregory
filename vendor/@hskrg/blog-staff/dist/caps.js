// src/caps.ts
var DEMO_BLOG_SPEND_MESSAGE = "Demo workspaces do not generate blog drafts or images.";
var BLOG_CAP_UNCHECKED_MESSAGE = "Blog allowance could not be checked. Nothing was generated.";
function workspaceKey(value) {
  const host = value.split("/")[0].split(":")[0];
  return host.split(".")[0];
}
function isDemoBlogWorkspace(workspaceId, demoWorkspaces = []) {
  const raw = String(workspaceId || "").trim().toLowerCase();
  if (!raw) return false;
  const keys = [raw, raw.split(":")[0], workspaceKey(raw)];
  const named = demoWorkspaces.map((w) => String(w || "").trim().toLowerCase()).filter(Boolean);
  return keys.some(
    (key) => named.includes(key) || key.startsWith("demo-") || key.startsWith("hskrg-test")
  );
}
function demoBlogSpendBlock(workspaceId, demoWorkspaces = []) {
  return isDemoBlogWorkspace(workspaceId, demoWorkspaces) ? DEMO_BLOG_SPEND_MESSAGE : null;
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
export {
  BLOG_CAP_UNCHECKED_MESSAGE,
  DEMO_BLOG_SPEND_MESSAGE,
  blogCapAllows,
  blogCapBlockMessage,
  blogPostsCountedThisMonth,
  demoBlogSpendBlock,
  isDemoBlogWorkspace
};
