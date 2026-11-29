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

// src/staff-roles-emails.ts
var staff_roles_emails_exports = {};
__export(staff_roles_emails_exports, {
  ENTERPRISE_SUPERADMIN_EMAILS: () => ENTERPRISE_SUPERADMIN_EMAILS,
  isEnterpriseSuperadminEmail: () => isEnterpriseSuperadminEmail,
  isSuperadminEmail: () => isSuperadminEmail,
  normalizeEmail: () => normalizeEmail,
  parseEmailList: () => parseEmailList,
  parseSuperadminEmails: () => parseSuperadminEmails
});
module.exports = __toCommonJS(staff_roles_emails_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ENTERPRISE_SUPERADMIN_EMAILS,
  isEnterpriseSuperadminEmail,
  isSuperadminEmail,
  normalizeEmail,
  parseEmailList,
  parseSuperadminEmails
});
