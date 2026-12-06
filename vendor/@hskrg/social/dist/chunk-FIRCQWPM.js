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

export {
  isCfjcWorkspace,
  isFcwWorkspace,
  draftNetworksForWorkspace,
  workspaceSocialChannels,
  coerceNetworksForWorkspace
};
