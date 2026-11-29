// src/staff-roles-emails.ts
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

export {
  ENTERPRISE_SUPERADMIN_EMAILS,
  normalizeEmail,
  isEnterpriseSuperadminEmail,
  parseEmailList,
  parseSuperadminEmails,
  isSuperadminEmail
};
