"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __knownSymbol = (name, symbol) => (symbol = Symbol[name]) ? symbol : /* @__PURE__ */ Symbol.for("Symbol." + name);
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};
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
var __forAwait = (obj, it, method) => (it = obj[__knownSymbol("asyncIterator")]) ? it.call(obj) : (obj = obj[__knownSymbol("iterator")](), it = {}, method = (key, fn) => (fn = obj[key]) && (it[key] = (arg) => new Promise((yes, no, done) => (arg = fn.call(obj, arg), done = arg.done, Promise.resolve(arg.value).then((value) => yes({ value, done }), no)))), method("next"), method("return"), it);

// src/server/index.ts
var server_exports = {};
__export(server_exports, {
  EMAIL_RE: () => EMAIL_RE,
  REPLY_CLASS_LABELS: () => REPLY_CLASS_LABELS,
  applySignatureHtml: () => applySignatureHtml,
  assembleThreads: () => assembleThreads,
  attachmentBytes: () => attachmentBytes,
  base64ToBytes: () => base64ToBytes,
  base64UrlToUtf8: () => base64UrlToUtf8,
  buildMime: () => buildMime,
  bytesToBase64: () => bytesToBase64,
  capGate: () => capGate,
  checkAttachments: () => checkAttachments,
  composeOutgoing: () => composeOutgoing,
  createGmailProvider: () => createGmailProvider,
  createImapProvider: () => createImapProvider,
  createOutboundLookup: () => createOutboundLookup,
  createOutboundMailboxDeps: () => createOutboundMailboxDeps,
  createSaplingGrammar: () => createSaplingGrammar,
  dedupeMessages: () => dedupeMessages,
  directionFor: () => directionFor,
  displayAddress: () => displayAddress,
  envelopeOf: () => envelopeOf,
  escapeHtml: () => escapeHtml,
  formatAddress: () => formatAddress,
  forwardBlock: () => forwardBlock,
  forwardSubject: () => forwardSubject,
  gateOutboundReply: () => gateOutboundReply,
  handleWorkspaceMail: () => handleWorkspaceMail,
  htmlToText: () => htmlToText,
  imapMessageId: () => imapMessageId,
  mapContextRow: () => mapContextRow,
  newMessageId: () => newMessageId,
  normalizeMessageId: () => normalizeMessageId,
  normalizeSubject: () => normalizeSubject,
  parseAddress: () => parseAddress,
  parseAddressList: () => parseAddressList,
  parseGmailMessage: () => parseGmailMessage,
  parseImapMessageId: () => parseImapMessageId,
  quoteForReply: () => quoteForReply,
  recordMessagesSend: () => recordMessagesSend,
  replyRecipients: () => replyRecipients,
  replySubject: () => replySubject,
  sanitizeComposeHtml: () => sanitizeComposeHtml,
  sanitizeEmailHtml: () => sanitizeEmailHtml,
  shortName: () => shortName,
  signatureHtml: () => signatureHtml,
  snippetOf: () => snippetOf,
  sortFolders: () => sortFolders,
  splitReferences: () => splitReferences,
  subjectThreadId: () => subjectThreadId,
  summarizeThread: () => summarizeThread,
  textToHtml: () => textToHtml,
  threadCounterparties: () => threadCounterparties,
  toBase64Url: () => toBase64Url,
  toChip: () => toChip,
  utf8ToBase64: () => utf8ToBase64,
  withVirtualFolders: () => withVirtualFolders
});
module.exports = __toCommonJS(server_exports);

// src/types.ts
var REPLY_CLASS_LABELS = {
  interested: "Interested",
  not_now: "Not now",
  not_interested: "Not interested",
  auto_reply: "Auto-reply",
  out_of_office: "Out of office",
  ooo: "Out of office",
  unsubscribe: "Unsubscribe",
  bounce: "Bounce",
  referral: "Referral",
  question: "Question",
  reply: "Reply",
  wrong_person: "Wrong person"
};

// src/mail-utils.ts
function bytesToBase64(bytes) {
  let binary = "";
  const chunk = 32768;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}
function base64ToBytes(b64) {
  const normalized = b64.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  const binary = atob(padded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}
function utf8ToBase64(text) {
  return bytesToBase64(new TextEncoder().encode(text));
}
function base64UrlToUtf8(data) {
  return new TextDecoder().decode(base64ToBytes(data));
}
function toBase64Url(text) {
  return utf8ToBase64(text).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function parseAddress(raw) {
  const s = String(raw != null ? raw : "").trim();
  if (!s) return null;
  const angle = s.match(/^(.*?)<\s*([^<>\s]+@[^<>\s]+)\s*>\s*$/);
  if (angle) {
    const name = angle[1].trim().replace(/^"(.*)"$/, "$1").trim();
    return __spreadProps(__spreadValues({}, name ? { name } : {}), { address: angle[2].toLowerCase() });
  }
  const bare = s.match(/([^\s<>",;]+@[^\s<>",;]+)/);
  return bare ? { address: bare[1].toLowerCase() } : null;
}
function parseAddressList(raw) {
  if (!raw) return [];
  const parts = [];
  for (const item of Array.isArray(raw) ? raw : [raw]) {
    let cur = "";
    let quoted = false;
    let angle = 0;
    for (const ch of String(item)) {
      if (ch === '"') quoted = !quoted;
      if (ch === "<") angle++;
      if (ch === ">") angle = Math.max(0, angle - 1);
      if ((ch === "," || ch === ";") && !quoted && angle === 0) {
        parts.push(cur);
        cur = "";
      } else cur += ch;
    }
    parts.push(cur);
  }
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const p of parts) {
    const a = parseAddress(p);
    if (a && !seen.has(a.address)) {
      seen.add(a.address);
      out.push(a);
    }
  }
  return out;
}
function encodeHeaderWord(text) {
  return /^[\x20-\x7e]*$/.test(text) ? text : `=?UTF-8?B?${utf8ToBase64(text)}?=`;
}
function formatAddress(a) {
  if (!a.name) return a.address;
  const name = /^[\x20-\x7e]*$/.test(a.name) ? `"${a.name.replace(/"/g, "")}"` : encodeHeaderWord(a.name);
  return `${name} <${a.address}>`;
}
function displayAddress(a) {
  if (!a) return "";
  return a.name ? `${a.name} <${a.address}>` : a.address;
}
function shortName(a) {
  if (!a) return "";
  return a.name || a.address.split("@")[0] || a.address;
}
function normalizeMessageId(id) {
  return String(id != null ? id : "").trim().replace(/^<|>$/g, "").toLowerCase();
}
function splitReferences(raw) {
  if (!raw) return [];
  const text = Array.isArray(raw) ? raw.join(" ") : String(raw);
  return (text.match(/<[^<>\s]+>/g) || []).map((s) => s.trim());
}
function normalizeSubject(subject) {
  let s = String(subject != null ? subject : "").trim();
  for (; ; ) {
    const next = s.replace(/^\s*(re|fw|fwd|aw|wg|sv|antw)\s*(\[\d+\])?\s*:\s*/i, "");
    if (next === s) break;
    s = next;
  }
  return s.replace(/\s+/g, " ").trim().toLowerCase();
}
function replySubject(subject) {
  const s = subject.trim() || "(no subject)";
  return /^re:/i.test(s) ? s : `Re: ${s}`;
}
function forwardSubject(subject) {
  const s = subject.trim() || "(no subject)";
  return /^fwd?:/i.test(s) ? s : `Fwd: ${s}`;
}
function newMessageId(fromAddress) {
  const domain = fromAddress.split("@")[1] || "localhost";
  const rand = Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 8);
  return `<${Date.now().toString(36)}.${rand}@${domain}>`;
}
function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function textToHtml(text) {
  return escapeHtml(text).split(/\r?\n/).map((line) => line || "<br>").map((line) => line === "<br>" ? "<div><br></div>" : `<div>${line}</div>`).join("");
}
function htmlToText(html) {
  return String(html != null ? html : "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|li|h[1-6]|tr|blockquote)>/gi, "\n").replace(/<li[^>]*>/gi, "\u2022 ").replace(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_m, href, label) => {
    const l = label.replace(/<[^>]+>/g, "").trim();
    return l && l !== href ? `${l} (${href})` : href;
  }).replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
function sanitizeEmailHtml(html) {
  return String(html != null ? html : "").replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "").replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, "").replace(/<(object|embed|form)[\s\S]*?>[\s\S]*?<\/\1>/gi, "").replace(/<(meta|link|base)\b[^>]*>/gi, "").replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "").replace(/(href|src)\s*=\s*(["'])\s*(javascript|vbscript|data:text\/html)[^"']*\2/gi, '$1="#"');
}
function sanitizeComposeHtml(html) {
  const allowed = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "a", "br", "p", "div", "span", "ul", "ol", "li", "blockquote", "h1", "h2", "h3", "pre", "code", "hr", "font", "img"]);
  return sanitizeEmailHtml(html).replace(/<\/?([a-z0-9]+)([^>]*)>/gi, (whole, tag, attrs) => {
    var _a, _b;
    const t = tag.toLowerCase();
    if (!allowed.has(t)) return "";
    if (whole.startsWith("</")) return `</${t}>`;
    const keep = [];
    for (const m of attrs.matchAll(/([a-z-]+)\s*=\s*("([^"]*)"|'([^']*)')/gi)) {
      const name = m[1].toLowerCase();
      const value = (_b = (_a = m[3]) != null ? _a : m[4]) != null ? _b : "";
      if (name === "href" && t === "a" || name === "src" && t === "img") {
        if (/^(https?:|mailto:|cid:)/i.test(value.trim())) keep.push(`${name}="${escapeHtml(value)}"`);
      } else if (name === "style" || name === "color" || name === "alt" || name === "title" || name === "target" && t === "a") {
        keep.push(`${name}="${escapeHtml(value)}"`);
      }
    }
    if (t === "a" && !keep.some((k) => k.startsWith("target="))) keep.push('target="_blank"');
    return `<${t}${keep.length ? " " + keep.join(" ") : ""}${t === "br" || t === "hr" || t === "img" ? " /" : ""}>`;
  });
}
function snippetOf(text, max = 140) {
  const s = String(text != null ? text : "").replace(/\s+/g, " ").trim();
  return s.length > max ? `${s.slice(0, max - 1)}\u2026` : s;
}
function signatureHtml(signature) {
  const s = String(signature != null ? signature : "").trim();
  if (!s) return "";
  return /<[a-z][\s\S]*>/i.test(s) ? sanitizeComposeHtml(s) : textToHtml(s);
}
function applySignatureHtml(bodyHtml, signature, include) {
  const sig = signatureHtml(signature);
  if (!include || !sig) return bodyHtml;
  const plainSig = htmlToText(sig);
  if (plainSig && htmlToText(bodyHtml).endsWith(plainSig)) return bodyHtml;
  return `${bodyHtml}<div><br></div><div class="hskrg-signature">-- <br>${sig}</div>`;
}
function formatQuoteDate(iso2) {
  const d = new Date(iso2);
  if (Number.isNaN(d.getTime())) return iso2;
  return d.toUTCString().replace(" GMT", " UTC");
}
function quoteForReply(m) {
  const body = m.html.trim() ? sanitizeEmailHtml(m.html) : textToHtml(m.text);
  return `<div class="hskrg-quote"><div>On ${escapeHtml(formatQuoteDate(m.date))}, ${escapeHtml(displayAddress(m.from))} wrote:</div><blockquote style="margin:0 0 0 .8ex;border-left:1px solid #ccc;padding-left:1ex">${body}</blockquote></div>`;
}
function forwardBlock(m) {
  const body = m.html.trim() ? sanitizeEmailHtml(m.html) : textToHtml(m.text);
  const lines = [
    "---------- Forwarded message ---------",
    `From: ${displayAddress(m.from)}`,
    `Date: ${formatQuoteDate(m.date)}`,
    `Subject: ${m.subject}`,
    `To: ${m.to.map(displayAddress).join(", ")}`,
    ...m.cc.length ? [`Cc: ${m.cc.map(displayAddress).join(", ")}`] : []
  ];
  return `<div class="hskrg-forward"><div>${lines.map(escapeHtml).join("<br>")}</div><br>${body}</div>`;
}
function replyRecipients(target, mailbox, mode, aliases = []) {
  if (mode === "forward") return { to: [], cc: [] };
  const ours = new Set([mailbox, ...aliases].map((a) => a.toLowerCase()));
  const notOurs = (a) => !ours.has(a.address.toLowerCase());
  const dedupe = (list, skip = /* @__PURE__ */ new Set()) => {
    const seen = new Set(skip);
    return list.filter((a) => {
      const k = a.address.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  };
  const to = target.direction === "out" || ours.has(target.from.address.toLowerCase()) ? target.to.filter(notOurs) : [target.from];
  if (mode === "reply") return { to: dedupe(to), cc: [] };
  const toList = dedupe(to);
  const cc = dedupe(
    [...target.to, ...target.cc].filter(notOurs),
    new Set(toList.map((a) => a.address.toLowerCase()))
  );
  return { to: toList, cc };
}
function directionFor(from, mailbox, aliases = []) {
  const a = ((from == null ? void 0 : from.address) || "").toLowerCase();
  return a && [mailbox, ...aliases].some((m) => m.toLowerCase() === a) ? "out" : "in";
}
function assembleThreads(messages, mailbox, aliases = []) {
  const parent = /* @__PURE__ */ new Map();
  const find = (i) => {
    let r = i;
    while (parent.get(r) !== void 0 && parent.get(r) !== r) r = parent.get(r);
    parent.set(i, r);
    return r;
  };
  const union = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent.set(ra, rb);
  };
  messages.forEach((_, i) => parent.set(i, i));
  const byThread = /* @__PURE__ */ new Map();
  messages.forEach((m, i) => {
    if (!m.threadId) return;
    const hit = byThread.get(m.threadId);
    if (hit !== void 0) union(i, hit);
    else byThread.set(m.threadId, i);
  });
  const byId = /* @__PURE__ */ new Map();
  messages.forEach((m, i) => {
    const id = normalizeMessageId(m.messageId);
    if (id) {
      const hit = byId.get(id);
      if (hit !== void 0) union(i, hit);
      else byId.set(id, i);
    }
  });
  messages.forEach((m, i) => {
    for (const ref of [m.inReplyTo, ...m.references]) {
      const hit = byId.get(normalizeMessageId(ref));
      if (hit !== void 0) union(i, hit);
    }
  });
  const ours = new Set([mailbox, ...aliases].map((a) => a.toLowerCase()));
  const counterparties = (m) => {
    const list = directionFor(m.from, mailbox, aliases) === "out" ? [...m.to, ...m.cc] : [m.from];
    return list.map((a) => a.address.toLowerCase()).filter((a) => a && !ours.has(a));
  };
  const bySubjectPeer = /* @__PURE__ */ new Map();
  messages.forEach((m, i) => {
    const subj = normalizeSubject(m.subject);
    if (!subj) return;
    for (const peer of counterparties(m)) {
      const key = `${subj}
${peer}`;
      const hit = bySubjectPeer.get(key);
      if (hit !== void 0) union(i, hit);
      else bySubjectPeer.set(key, i);
    }
  });
  const groups = /* @__PURE__ */ new Map();
  messages.forEach((m, i) => {
    var _a;
    const r = find(i);
    const g = (_a = groups.get(r)) != null ? _a : [];
    g.push(m);
    groups.set(r, g);
  });
  const time = (m) => {
    const t = Date.parse(m.date);
    return Number.isNaN(t) ? 0 : t;
  };
  const out = [...groups.values()].map((g) => g.sort((a, b) => time(a) - time(b)));
  out.sort((a, b) => time(b[b.length - 1]) - time(a[a.length - 1]));
  return out;
}
function dedupeMessages(messages) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const m of messages) {
    const key = normalizeMessageId(m.messageId) || `id:${m.id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(m);
  }
  return out;
}
function summarizeThread(thread) {
  var _a;
  const msgs = thread.messages;
  const last = msgs[msgs.length - 1];
  const participants = [];
  const seen = /* @__PURE__ */ new Set();
  for (const m of msgs) {
    if (!seen.has(m.from.address)) {
      seen.add(m.from.address);
      participants.push(m.from);
    }
  }
  return {
    id: thread.id,
    subject: thread.subject,
    snippet: (last == null ? void 0 : last.snippet) || snippetOf((last == null ? void 0 : last.text) || ""),
    date: (last == null ? void 0 : last.date) || "",
    from: (last == null ? void 0 : last.from) || { address: "" },
    participants,
    messageCount: msgs.length,
    unread: msgs.some((m) => m.unread),
    starred: msgs.some((m) => m.starred),
    hasAttachments: msgs.some((m) => m.attachments.length > 0),
    lastIsOurs: (last == null ? void 0 : last.direction) === "out",
    outbound: (_a = thread.outbound) != null ? _a : null
  };
}
function threadCounterparties(thread, mailbox, aliases = []) {
  const ours = new Set([mailbox, ...aliases].map((a) => a.toLowerCase()));
  const out = /* @__PURE__ */ new Set();
  for (const m of thread.messages) {
    for (const a of [m.from, ...m.to, ...m.cc]) {
      const addr = a.address.toLowerCase();
      if (addr && !ours.has(addr)) out.add(addr);
    }
  }
  return [...out];
}
var MAX_ATTACHMENT_BYTES = 18 * 1024 * 1024;
function attachmentBytes(dataBase64) {
  const clean = dataBase64.replace(/\s/g, "");
  return Math.floor(clean.length * 3 / 4) - (clean.endsWith("==") ? 2 : clean.endsWith("=") ? 1 : 0);
}
function checkAttachments(mail, maxBytes = MAX_ATTACHMENT_BYTES) {
  let total = 0;
  for (const a of mail.attachments) {
    if (!a.filename.trim() || !a.dataBase64) return "An attachment is empty.";
    total += attachmentBytes(a.dataBase64);
  }
  if (total > maxBytes) return `Attachments are ${Math.ceil(total / 1048576)} MB. The limit is ${Math.floor(maxBytes / 1048576)} MB.`;
  return null;
}
function wrap76(b64) {
  return b64.replace(/\s/g, "").replace(/(.{76})/g, "$1\r\n");
}
function boundary(tag) {
  return `hskrg_${tag}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}
function buildMime(mail, from, now = /* @__PURE__ */ new Date()) {
  var _a, _b, _c;
  const messageId = ((_a = mail.messageId) == null ? void 0 : _a.trim()) || newMessageId(from.address);
  const refs = [.../* @__PURE__ */ new Set([...(_b = mail.references) != null ? _b : [], ...mail.inReplyTo ? [mail.inReplyTo] : []])];
  const headers = [
    `From: ${formatAddress(from)}`,
    ...mail.to.length ? [`To: ${mail.to.map(formatAddress).join(", ")}`] : [],
    ...mail.cc.length ? [`Cc: ${mail.cc.map(formatAddress).join(", ")}`] : [],
    ...mail.bcc.length ? [`Bcc: ${mail.bcc.map(formatAddress).join(", ")}`] : [],
    `Subject: ${encodeHeaderWord(mail.subject)}`,
    `Date: ${now.toUTCString().replace("GMT", "+0000")}`,
    `Message-ID: ${messageId}`,
    ...mail.inReplyTo ? [`In-Reply-To: ${mail.inReplyTo}`] : [],
    ...refs.length ? [`References: ${refs.join(" ")}`] : [],
    ...Object.entries((_c = mail.headers) != null ? _c : {}).filter(([k, v]) => /^[A-Za-z0-9-]+$/.test(k) && !/[\r\n]/.test(v)).map(([k, v]) => `${k}: ${v}`),
    "MIME-Version: 1.0"
  ];
  const text = (mail.text || htmlToText(mail.html)).replace(/\r?\n/g, "\r\n");
  const html = mail.html || textToHtml(mail.text);
  const alt = boundary("alt");
  const altPart = [
    `Content-Type: multipart/alternative; boundary="${alt}"`,
    "",
    `--${alt}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    wrap76(utf8ToBase64(text)),
    `--${alt}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    wrap76(utf8ToBase64(`<!DOCTYPE html><html><body>${html}</body></html>`)),
    `--${alt}--`,
    ""
  ];
  if (!mail.attachments.length) return { raw: [...headers, ...altPart].join("\r\n"), messageId };
  const mixed = boundary("mix");
  const parts = [...headers, `Content-Type: multipart/mixed; boundary="${mixed}"`, "", `--${mixed}`, ...altPart];
  for (const file of mail.attachments) {
    const name = file.filename.replace(/["\r\n]/g, "").slice(0, 180);
    const encName = encodeHeaderWord(name);
    parts.push(
      `--${mixed}`,
      `Content-Type: ${file.mimeType || "application/octet-stream"}; name="${encName}"`,
      "Content-Transfer-Encoding: base64",
      `Content-Disposition: attachment; filename="${encName}"`,
      "",
      wrap76(file.dataBase64)
    );
  }
  parts.push(`--${mixed}--`, "");
  return { raw: parts.join("\r\n"), messageId };
}
function envelopeOf(mail, from) {
  return { from, to: [...new Set([...mail.to, ...mail.cc, ...mail.bcc].map((a) => a.address))] };
}
var EMAIL_RE = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;

// src/server/gmail.ts
var API = "https://gmail.googleapis.com/gmail/v1/users/me";
var SYSTEM = {
  INBOX: { kind: "inbox", name: "Inbox", order: 0 },
  STARRED: { kind: "starred", name: "Starred", order: 1 },
  IMPORTANT: { kind: "important", name: "Important", order: 2 },
  SENT: { kind: "sent", name: "Sent", order: 3 },
  DRAFT: { kind: "drafts", name: "Drafts", order: 4 },
  SPAM: { kind: "spam", name: "Spam", order: 5 },
  TRASH: { kind: "trash", name: "Trash", order: 6 }
};
function headerMap(part) {
  var _a, _b;
  const out = {};
  for (const h of (_a = part == null ? void 0 : part.headers) != null ? _a : []) if (h.name) out[h.name.toLowerCase()] = (_b = h.value) != null ? _b : "";
  return out;
}
function walkBodies(payload) {
  const texts = [];
  const htmls = [];
  const attachments = [];
  const walk = (p) => {
    var _a, _b, _c;
    const mt = (p.mimeType || "").toLowerCase();
    const filename = (p.filename || "").trim();
    if (((_a = p.body) == null ? void 0 : _a.attachmentId) && (filename || !mt.startsWith("text/"))) {
      attachments.push({
        id: p.body.attachmentId,
        filename: filename || (mt === "text/calendar" ? "invite.ics" : "attachment"),
        mimeType: p.mimeType || "application/octet-stream",
        size: p.body.size || 0
      });
    } else if (((_b = p.body) == null ? void 0 : _b.data) && !mt.startsWith("multipart/")) {
      if (mt === "text/html") htmls.push(base64UrlToUtf8(p.body.data));
      else if (mt === "text/plain" || !mt) texts.push(base64UrlToUtf8(p.body.data));
    }
    for (const c of (_c = p.parts) != null ? _c : []) walk(c);
  };
  if (payload) walk(payload);
  const text = texts.sort((a, b) => b.length - a.length)[0] || "";
  const html = htmls.sort((a, b) => b.length - a.length)[0] || "";
  return { text: text || (html ? htmlToText(html) : ""), html, attachments };
}
function isoDate(dateHeader, internalDate) {
  const fromHeader = Date.parse(dateHeader);
  if (!Number.isNaN(fromHeader)) return new Date(fromHeader).toISOString();
  const n = Number(internalDate);
  return n > 0 ? new Date(n).toISOString() : "";
}
function parseGmailMessage(m, mailbox, aliases = [], full = true) {
  var _a, _b;
  if (!m.id) return null;
  const h = headerMap(m.payload);
  const bodies = full ? walkBodies(m.payload) : { text: "", html: "", attachments: [] };
  const from = (_a = parseAddress(h.from || "")) != null ? _a : { address: "" };
  const labels = (_b = m.labelIds) != null ? _b : [];
  const sent = labels.includes("SENT");
  return {
    id: m.id,
    threadId: m.threadId || m.id,
    messageId: h["message-id"] || "",
    inReplyTo: h["in-reply-to"] || null,
    references: splitReferences(h.references),
    from,
    to: parseAddressList(h.to),
    cc: parseAddressList(h.cc),
    subject: h.subject || "(no subject)",
    date: isoDate(h.date || "", m.internalDate),
    snippet: m.snippet || snippetOf(bodies.text),
    text: bodies.text,
    html: bodies.html,
    unread: labels.includes("UNREAD"),
    starred: labels.includes("STARRED"),
    draft: labels.includes("DRAFT"),
    direction: sent ? "out" : directionFor(from, mailbox, aliases),
    attachments: bodies.attachments
  };
}
function createGmailProvider(opts) {
  var _a, _b, _c, _d;
  const address = opts.address.trim().toLowerCase();
  const aliases = ((_a = opts.aliases) != null ? _a : []).map((a) => a.toLowerCase());
  const doFetch = (_b = opts.fetch) != null ? _b : ((i, o) => fetch(i, o));
  const timeoutMs = (_c = opts.timeoutMs) != null ? _c : 15e3;
  const pageSize = Math.min(50, Math.max(5, (_d = opts.pageSize) != null ? _d : 25));
  async function call(path, init = {}) {
    var _b2;
    const token = await opts.getAccessToken();
    const _a2 = init, { json: json2 } = _a2, rest = __objRest(_a2, ["json"]);
    const res = await doFetch(`${API}${path}`, __spreadProps(__spreadValues({}, rest), {
      headers: __spreadValues(__spreadValues({
        Authorization: `Bearer ${token}`
      }, json2 !== void 0 ? { "Content-Type": "application/json" } : {}), rest.headers),
      body: json2 !== void 0 ? JSON.stringify(json2) : rest.body,
      signal: AbortSignal.timeout(timeoutMs)
    }));
    const text = await res.text();
    const data = text ? JSON.parse(text) : {};
    if (!res.ok) throw new Error(((_b2 = data.error) == null ? void 0 : _b2.message) || `Gmail ${res.status}`);
    return data;
  }
  async function threadRaw(threadId, format) {
    var _a2;
    const q = format === "full" ? "format=full" : "format=metadata&metadataHeaders=From&metadataHeaders=To&metadataHeaders=Cc&metadataHeaders=Subject&metadataHeaders=Date&metadataHeaders=Message-ID";
    const d = await call(`/threads/${encodeURIComponent(threadId)}?${q}`);
    return { id: d.id || threadId, messages: (_a2 = d.messages) != null ? _a2 : [] };
  }
  function toThread(id, messages, full) {
    var _a2;
    const parsed = messages.map((m) => parseGmailMessage(m, address, aliases, full)).filter((m) => Boolean(m));
    const sorted = assembleThreads(parsed.map((m) => __spreadProps(__spreadValues({}, m), { threadId: id })), address, aliases).flat();
    sorted.sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
    const subject = ((_a2 = sorted.find((m) => m.subject && m.subject !== "(no subject)")) == null ? void 0 : _a2.subject) || "(no subject)";
    return { id, subject, messages: sorted };
  }
  async function modifyThread(threadId, add, remove) {
    await call(`/threads/${encodeURIComponent(threadId)}/modify`, {
      method: "POST",
      json: { addLabelIds: add, removeLabelIds: remove }
    });
  }
  const from = __spreadValues({ address }, opts.displayName ? { name: opts.displayName } : {});
  async function resolveDraftId(id) {
    var _a2, _b2;
    if (!id) return null;
    const d = await call("/drafts?maxResults=100");
    const hit = ((_a2 = d.drafts) != null ? _a2 : []).find((x) => {
      var _a3;
      return x.id === id || ((_a3 = x.message) == null ? void 0 : _a3.id) === id;
    });
    return (_b2 = hit == null ? void 0 : hit.id) != null ? _b2 : null;
  }
  return {
    kind: "gmail",
    address,
    async listFolders() {
      var _a2;
      const d = await call("/labels");
      const labels = ((_a2 = d.labels) != null ? _a2 : []).filter((l) => l.id && l.name && (l.type === "user" || SYSTEM[l.id]));
      const folders = await Promise.all(
        labels.map(async (l) => {
          var _a3, _b2, _c2, _d2;
          let unread = 0;
          let total;
          try {
            const detail = await call(
              `/labels/${encodeURIComponent(l.id)}`
            );
            unread = (_b2 = (_a3 = detail.threadsUnread) != null ? _a3 : detail.messagesUnread) != null ? _b2 : 0;
            total = detail.threadsTotal;
          } catch (e) {
          }
          const sys = SYSTEM[l.id];
          return { id: l.id, name: (_c2 = sys == null ? void 0 : sys.name) != null ? _c2 : l.name, kind: (_d2 = sys == null ? void 0 : sys.kind) != null ? _d2 : "user", unread, total };
        })
      );
      return sortFolders(folders);
    },
    async listThreads(q) {
      var _a2, _b2, _c2, _d2;
      const params = new URLSearchParams({ maxResults: String(Math.min(pageSize, (_a2 = q.limit) != null ? _a2 : pageSize)) });
      if (q.folderId && q.folderId !== "ALL") params.set("labelIds", q.folderId);
      if ((_b2 = q.search) == null ? void 0 : _b2.trim()) params.set("q", q.search.trim());
      if (q.pageToken) params.set("pageToken", q.pageToken);
      const list = await call(`/threads?${params}`);
      const threads = await Promise.all(
        ((_c2 = list.threads) != null ? _c2 : []).map(async (t) => {
          try {
            const raw = await threadRaw(t.id, "metadata");
            return summarizeThread(toThread(raw.id, raw.messages, false));
          } catch (e) {
            return null;
          }
        })
      );
      return { threads: threads.filter((t) => Boolean(t)), nextPageToken: (_d2 = list.nextPageToken) != null ? _d2 : null };
    },
    async getThread(threadId) {
      const raw = await threadRaw(threadId, "full");
      return toThread(raw.id, raw.messages, true);
    },
    async getAttachment(messageId, attachmentId) {
      const msg = await call(`/messages/${encodeURIComponent(messageId)}?format=full`);
      const meta = walkBodies(msg.payload).attachments.find((a) => a.id === attachmentId);
      const d = await call(
        `/messages/${encodeURIComponent(messageId)}/attachments/${encodeURIComponent(attachmentId)}`
      );
      if (!d.data) throw new Error("Attachment is empty.");
      return { data: base64ToBytes(d.data), mimeType: (meta == null ? void 0 : meta.mimeType) || "application/octet-stream", filename: (meta == null ? void 0 : meta.filename) || "attachment" };
    },
    async send(mail) {
      var _a2;
      const { raw, messageId } = buildMime(mail, from);
      const d = await call("/messages/send", {
        method: "POST",
        json: __spreadValues({ raw: toBase64Url(raw) }, mail.threadId ? { threadId: mail.threadId } : {})
      });
      return { id: d.id || "", messageId, threadId: (_a2 = d.threadId) != null ? _a2 : null };
    },
    async saveDraft(mail, draftId) {
      const { raw } = buildMime(mail, from);
      const message = __spreadValues({ raw: toBase64Url(raw) }, mail.threadId ? { threadId: mail.threadId } : {});
      const existing = draftId ? await resolveDraftId(draftId) : null;
      const d = existing ? await call(`/drafts/${encodeURIComponent(existing)}`, { method: "PUT", json: { id: existing, message } }) : await call("/drafts", { method: "POST", json: { message } });
      return { draftId: d.id || existing || "" };
    },
    async deleteDraft(draftId) {
      const id = await resolveDraftId(draftId);
      if (id) await call(`/drafts/${encodeURIComponent(id)}`, { method: "DELETE" });
    },
    setRead: (threadId, read) => modifyThread(threadId, read ? [] : ["UNREAD"], read ? ["UNREAD"] : []),
    setStarred: (threadId, starred) => modifyThread(threadId, starred ? ["STARRED"] : [], starred ? [] : ["STARRED"]),
    archive: (threadId) => modifyThread(threadId, [], ["INBOX"]),
    moveToFolder: (threadId, folderId) => folderId === "INBOX" ? modifyThread(threadId, ["INBOX"], ["TRASH", "SPAM"]) : modifyThread(threadId, [folderId], ["INBOX"]),
    async trash(threadId) {
      await call(`/threads/${encodeURIComponent(threadId)}/trash`, { method: "POST" });
    },
    async createFolder(name) {
      const d = await call("/labels", {
        method: "POST",
        json: { name: name.trim(), labelListVisibility: "labelShow", messageListVisibility: "show" }
      });
      return { id: d.id || "", name: d.name || name.trim(), kind: "user", unread: 0 };
    }
  };
}
var KIND_ORDER = ["inbox", "virtual", "starred", "important", "sent", "drafts", "spam", "trash", "archive", "all"];
function sortFolders(folders) {
  const rank = (f) => f.kind === "user" ? 100 : KIND_ORDER.indexOf(f.kind);
  return [...folders].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}

// src/server/imap.ts
var SPECIAL = {
  "\\Inbox": "inbox",
  "\\Sent": "sent",
  "\\Drafts": "drafts",
  "\\Junk": "spam",
  "\\Trash": "trash",
  "\\Flagged": "starred",
  "\\Important": "important",
  "\\All": "all",
  "\\Archive": "archive"
};
var KIND_NAME = {
  inbox: "Inbox",
  starred: "Starred",
  important: "Important",
  sent: "Sent",
  drafts: "Drafts",
  spam: "Spam",
  trash: "Trash",
  archive: "Archive",
  all: "All mail",
  user: "",
  virtual: ""
};
function imapMessageId(path, uid) {
  return `${toBase64Url(path)}.${uid}`;
}
function parseImapMessageId(id) {
  const dot = id.lastIndexOf(".");
  if (dot <= 0) return null;
  const uid = Number(id.slice(dot + 1));
  if (!Number.isInteger(uid) || uid <= 0) return null;
  try {
    return { path: base64UrlToUtf8(id.slice(0, dot)), uid };
  } catch (e) {
    return null;
  }
}
function subjectThreadId(subject, peer) {
  return `s.${toBase64Url(JSON.stringify([normalizeSubject(subject), peer.toLowerCase()]))}`;
}
function parseThreadId(id) {
  if (id.startsWith("g.")) return /^\d+$/.test(id.slice(2)) ? { gm: id.slice(2) } : null;
  if (id.startsWith("s.")) {
    try {
      const [subject, peer] = JSON.parse(base64UrlToUtf8(id.slice(2)));
      return { subject: String(subject), peer: String(peer) };
    } catch (e) {
      return null;
    }
  }
  return null;
}
function addrs(list) {
  return (list != null ? list : []).filter((a) => a.address).map((a) => __spreadProps(__spreadValues({}, a.name ? { name: a.name } : {}), { address: String(a.address).toLowerCase() }));
}
function parsedAddrs(v) {
  const list = Array.isArray(v) ? v : v ? [v] : [];
  return addrs(list.flatMap((x) => {
    var _a;
    return (_a = x.value) != null ? _a : [];
  }));
}
function iso(d) {
  if (!d) return "";
  const t = d instanceof Date ? d.getTime() : Date.parse(d);
  return Number.isNaN(t) ? "" : new Date(t).toISOString();
}
function withTimeout(p, ms, what) {
  let timer;
  return Promise.race([
    p.finally(() => timer && clearTimeout(timer)),
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error(`Mailbox timed out (${what}). Try again.`)), ms);
    })
  ]);
}
var STARRED_ALIAS = "kind:starred";
var SYSTEM_KINDS = ["inbox", "starred", "important", "sent", "drafts", "spam", "trash", "archive"];
var GMAIL_PREFIX = String.raw`^\[(gmail|google mail)\]/`;
var NAME_FALLBACKS = [
  ["starred", new RegExp(`${GMAIL_PREFIX}starred$|^(starred|flagged)$`, "i")],
  ["important", new RegExp(`${GMAIL_PREFIX}important$`, "i")],
  ["sent", new RegExp(`${GMAIL_PREFIX}sent mail$|^(sent( items| mail| messages)?|inbox\\.sent)$`, "i")],
  ["drafts", new RegExp(`${GMAIL_PREFIX}drafts$|^(drafts?|inbox\\.drafts)$`, "i")],
  ["spam", new RegExp(`${GMAIL_PREFIX}spam$|^(spam|junk( e-?mail)?|inbox\\.(spam|junk))$`, "i")],
  ["trash", new RegExp(`${GMAIL_PREFIX}(trash|bin)$|^(trash|bin|deleted( items| messages)?|inbox\\.trash)$`, "i")],
  ["all", new RegExp(`${GMAIL_PREFIX}all mail$`, "i")],
  ["archive", /^archive$/i]
];
var GMAIL_DEFAULT_PATHS = [
  ["starred", "[Gmail]/Starred"],
  ["important", "[Gmail]/Important"],
  ["sent", "[Gmail]/Sent Mail"],
  ["drafts", "[Gmail]/Drafts"],
  ["spam", "[Gmail]/Spam"],
  ["trash", "[Gmail]/Trash"],
  ["all", "[Gmail]/All Mail"]
];
function hasFlag(f, flag) {
  const flags = f.flags;
  if (!flags) return false;
  const list = flags instanceof Set ? [...flags] : Array.isArray(flags) ? flags : [];
  return list.some((x) => String(x).toLowerCase() === flag.toLowerCase());
}
function folderKindOf(f) {
  var _a, _b;
  if (f.path.toUpperCase() === "INBOX") return "inbox";
  const special = f.specialUse ? (_b = SPECIAL[f.specialUse]) != null ? _b : SPECIAL[(_a = Object.keys(SPECIAL).find((k) => k.toLowerCase() === f.specialUse.toLowerCase())) != null ? _a : ""] : void 0;
  if (special) return special;
  for (const key of Object.keys(SPECIAL)) if (hasFlag(f, key)) return SPECIAL[key];
  for (const [kind, re] of NAME_FALLBACKS) if (re.test(f.path) || re.test(f.name || "")) return kind;
  return "user";
}
function createImapProvider(opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const address = opts.address.trim().toLowerCase();
  const aliases = ((_a = opts.aliases) != null ? _a : []).map((a) => a.toLowerCase());
  const window = Math.min(150, Math.max(10, (_c = (_b = opts.limits) == null ? void 0 : _b.window) != null ? _c : 60));
  const threadCap = Math.min(100, Math.max(5, (_e = (_d = opts.limits) == null ? void 0 : _d.threadMessages) != null ? _e : 40));
  const threadDays = (_g = (_f = opts.limits) == null ? void 0 : _f.threadDays) != null ? _g : 365;
  const timeoutMs = (_i = (_h = opts.limits) == null ? void 0 : _h.timeoutMs) != null ? _i : 25e3;
  const maxSource = (_k = (_j = opts.limits) == null ? void 0 : _j.maxSourceBytes) != null ? _k : 8 * 1024 * 1024;
  const now = (_l = opts.now) != null ? _l : (() => /* @__PURE__ */ new Date());
  const from = __spreadValues({ address }, opts.displayName ? { name: opts.displayName } : {});
  async function session(what, fn) {
    let client = null;
    const run = async () => {
      client = await opts.connect();
      const ctx = await sessionCtx(client);
      return fn(client, ctx);
    };
    try {
      return await withTimeout(run(), timeoutMs, what);
    } finally {
      const c = client;
      if (c) await c.logout().catch(() => null);
    }
  }
  async function sessionCtx(c) {
    var _a2;
    const caps = c.capabilities;
    const capGmail = caps ? caps.has("X-GM-EXT-1") : false;
    const gmail = (_a2 = opts.gmail) != null ? _a2 : capGmail;
    let listed = [];
    let listError = null;
    try {
      listed = await withTimeout(c.list(), 8e3, "folder list");
    } catch (err) {
      listError = err instanceof Error ? err.message : String(err);
    }
    const folders = listed.filter((f) => !hasFlag(f, "\\Noselect") && !hasFlag(f, "\\NonExistent"));
    const byKind = /* @__PURE__ */ new Map();
    for (const f of folders) {
      const kind = folderKindOf(f);
      if (kind && kind !== "user" && !byKind.has(kind)) byKind.set(kind, f.path);
    }
    if (!byKind.has("inbox")) byKind.set("inbox", "INBOX");
    for (const [kind, re] of NAME_FALLBACKS) {
      if (byKind.has(kind)) continue;
      const hit = folders.find((f) => re.test(f.path) || re.test(f.name));
      if (hit) byKind.set(kind, hit.path);
    }
    if (!folders.length && gmail) {
      for (const [kind, path] of GMAIL_DEFAULT_PATHS) if (!byKind.has(kind)) byKind.set(kind, path);
    }
    return { gmail, folders, byKind, listError };
  }
  async function inFolder(c, path, readOnly, fn) {
    const lock = await c.getMailboxLock(path, { readOnly });
    try {
      return await fn();
    } finally {
      lock.release();
    }
  }
  async function collect(it) {
    const out = [];
    try {
      for (var iter = __forAwait(it), more, temp, error; more = !(temp = await iter.next()).done; more = false) {
        const m = temp.value;
        out.push(m);
      }
    } catch (temp) {
      error = [temp];
    } finally {
      try {
        more && (temp = iter.return) && await temp.call(iter);
      } finally {
        if (error)
          throw error[0];
      }
    }
    return out;
  }
  function headerRefs(raw) {
    var _a2, _b2, _c2, _d2, _e2;
    if (!raw) return { references: [], inReplyTo: null };
    const text = new TextDecoder().decode(raw).replace(/\r?\n[ \t]+/g, " ");
    const refs = (_b2 = (_a2 = text.match(/^references:\s*(.*)$/im)) == null ? void 0 : _a2[1]) != null ? _b2 : "";
    const irt = (_d2 = (_c2 = text.match(/^in-reply-to:\s*(.*)$/im)) == null ? void 0 : _c2[1]) != null ? _d2 : "";
    return { references: splitReferences(refs), inReplyTo: (_e2 = splitReferences(irt)[0]) != null ? _e2 : null };
  }
  function envelopeMessage(path, m, gmail) {
    var _a2, _b2, _c2, _d2;
    const env = (_a2 = m.envelope) != null ? _a2 : {};
    const fromAddr = (_b2 = addrs(env.from)[0]) != null ? _b2 : { address: "" };
    const refs = headerRefs(m.headers);
    const flags = (_c2 = m.flags) != null ? _c2 : /* @__PURE__ */ new Set();
    const hasAttachment = JSON.stringify((_d2 = m.bodyStructure) != null ? _d2 : {}).includes('"attachment"');
    return {
      id: imapMessageId(path, m.uid),
      threadId: gmail && m.threadId ? `g.${m.threadId}` : "",
      messageId: env.messageId || "",
      inReplyTo: env.inReplyTo || refs.inReplyTo,
      references: refs.references,
      from: fromAddr,
      to: addrs(env.to),
      cc: addrs(env.cc),
      subject: env.subject || "(no subject)",
      date: iso(env.date) || iso(m.internalDate),
      snippet: "",
      text: "",
      html: "",
      unread: !flags.has("\\Seen"),
      starred: flags.has("\\Flagged"),
      draft: flags.has("\\Draft"),
      direction: directionFor(fromAddr, address, aliases),
      attachments: hasAttachment ? [{ id: "?", filename: "", mimeType: "", size: 0 }] : []
    };
  }
  async function fullMessage(path, m, gmail) {
    var _a2, _b2, _c2;
    const base = envelopeMessage(path, m, gmail);
    if (!m.source) return base;
    const p = await opts.parse(m.source);
    const html = typeof p.html === "string" ? p.html : "";
    const text = p.text || (html ? htmlToText(html) : "");
    const fromAddr = (_b2 = addrs((_a2 = p.from) == null ? void 0 : _a2.value)[0]) != null ? _b2 : base.from;
    return __spreadProps(__spreadValues({}, base), {
      messageId: p.messageId || base.messageId,
      inReplyTo: p.inReplyTo || base.inReplyTo,
      references: p.references ? splitReferences(p.references) : base.references,
      from: fromAddr,
      to: parsedAddrs(p.to).length ? parsedAddrs(p.to) : base.to,
      cc: parsedAddrs(p.cc).length ? parsedAddrs(p.cc) : base.cc,
      subject: p.subject || base.subject,
      date: iso(p.date) || base.date,
      snippet: snippetOf(text),
      text,
      html,
      direction: directionFor(fromAddr, address, aliases),
      attachments: ((_c2 = p.attachments) != null ? _c2 : []).map((a, i) => ({ a, i })).filter(({ a }) => !a.related || a.contentDisposition === "attachment").map(({ a, i }) => ({
        id: String(i),
        filename: a.filename || `attachment-${i + 1}`,
        mimeType: a.contentType || "application/octet-stream",
        size: a.size || 0
      }))
    });
  }
  const ENVELOPE_QUERY = (gmail, preview = false) => __spreadValues(__spreadValues({
    uid: true,
    flags: true,
    envelope: true,
    internalDate: true,
    bodyStructure: true,
    headers: ["references", "in-reply-to"]
  }, gmail ? { threadId: true } : {}), preview ? { source: { maxLength: 6e3 } } : {});
  function threadIdFor(m) {
    if (m.threadId) return m.threadId;
    const ours = /* @__PURE__ */ new Set([address, ...aliases]);
    const peers = (m.direction === "out" ? [...m.to, ...m.cc] : [m.from]).map((a) => a.address).filter((a) => a && !ours.has(a));
    return subjectThreadId(m.subject, peers[0] || m.from.address);
  }
  async function locate(c, ctx, threadId, kinds) {
    const t = parseThreadId(threadId);
    if (!t) throw new Error("Unknown conversation.");
    const out = [];
    if ("gm" in t) {
      const paths2 = (kinds != null ? kinds : ["all"]).map((k) => ctx.byKind.get(k)).filter((p) => Boolean(p));
      for (const path of paths2) {
        const uids = await inFolder(c, path, true, async () => await c.search({ threadId: t.gm }, { uid: true }) || []);
        if (uids.length) out.push({ path, uids });
      }
      return out;
    }
    const since = new Date(now().getTime() - threadDays * 864e5);
    const paths = (kinds != null ? kinds : ["inbox", "sent", "archive"]).map((k) => ctx.byKind.get(k)).filter((p) => Boolean(p));
    for (const path of [...new Set(paths)]) {
      const uids = await inFolder(c, path, true, async () => {
        const found = await c.search({ or: [{ from: t.peer }, { to: t.peer }, { cc: t.peer }], since }, { uid: true }) || [];
        if (!found.length) return [];
        const recent = found.sort((a, b) => b - a).slice(0, 400);
        const rows = await collect(c.fetch(recent, { uid: true, envelope: true }, { uid: true }));
        return rows.filter((r) => {
          var _a2;
          return normalizeSubject((_a2 = r.envelope) == null ? void 0 : _a2.subject) === t.subject;
        }).map((r) => r.uid);
      });
      if (uids.length) out.push({ path, uids });
    }
    return out;
  }
  async function flagThread(threadId, flag, on) {
    await session("update", async (c, ctx) => {
      const locs = await locate(c, ctx, threadId, ctx.gmail ? ["all"] : void 0);
      for (const { path, uids } of locs) {
        await inFolder(c, path, false, () => on ? c.messageFlagsAdd(uids, [flag], { uid: true }) : c.messageFlagsRemove(uids, [flag], { uid: true }));
      }
    });
  }
  async function ensureFolder(c, ctx, kind, fallbackName) {
    const hit = ctx.byKind.get(kind);
    if (hit) return hit;
    const created = await c.mailboxCreate(fallbackName);
    const path = (created == null ? void 0 : created.path) || fallbackName;
    ctx.byKind.set(kind, path);
    return path;
  }
  return {
    kind: "imap",
    address,
    async listFolders() {
      return session("folders", async (c, ctx) => {
        var _a2, _b2, _c2, _d2;
        const out = [];
        const seen = /* @__PURE__ */ new Set();
        for (const kind of SYSTEM_KINDS) {
          const path = ctx.byKind.get(kind);
          if (path) {
            seen.add(path);
            out.push({ id: path, name: KIND_NAME[kind], kind, unread: 0 });
          } else if (kind === "starred") {
            out.push({ id: STARRED_ALIAS, name: KIND_NAME.starred, kind: "starred", unread: 0 });
          }
        }
        for (const f of ctx.folders) {
          if (seen.has(f.path)) continue;
          const kind = (_a2 = folderKindOf(f)) != null ? _a2 : "user";
          if (kind !== "user") continue;
          seen.add(f.path);
          out.push({ id: f.path, name: f.name || f.path, kind: "user", unread: 0 });
        }
        for (const f of out) {
          if (f.id === STARRED_ALIAS || f.kind === "sent" || f.kind === "drafts" || f.kind === "trash") continue;
          try {
            const st = await withTimeout(c.status(f.id, { messages: true, unseen: true }), (_c2 = (_b2 = opts.limits) == null ? void 0 : _b2.statusTimeoutMs) != null ? _c2 : 4e3, "folder count");
            f.unread = (_d2 = st.unseen) != null ? _d2 : 0;
            f.total = st.messages;
          } catch (e) {
          }
        }
        if (ctx.listError) console.error(`[workspace-mail] folder list failed for ${address}: ${ctx.listError}`);
        return sortFolders(out);
      });
    },
    async listThreads(q) {
      return session("list", async (c, ctx) => {
        var _a2;
        const flaggedOnly = q.folderId === STARRED_ALIAS;
        const path = flaggedOnly || !q.folderId || q.folderId === "INBOX" ? ctx.byKind.get("inbox") : q.folderId;
        const offset = Math.max(0, Number(q.pageToken) || 0);
        const scan = Math.min(window, Math.max(10, ((_a2 = q.limit) != null ? _a2 : 25) * 2));
        const { rows, more } = await inFolder(c, path, true, async () => {
          var _a3, _b2;
          const search = (_a3 = q.search) == null ? void 0 : _a3.trim();
          let uids;
          if (search || flaggedOnly) {
            const text = search ? ctx.gmail ? { gmraw: search } : { or: [{ subject: search }, { from: search }, { to: search }, { body: search }] } : {};
            const found = await c.search(__spreadValues(__spreadValues({}, text), flaggedOnly ? { flagged: true } : {}), { uid: true }) || [];
            uids = found.sort((a, b) => b - a);
          } else {
            const exists = c.mailbox && typeof c.mailbox === "object" ? Number((_b2 = c.mailbox.exists) != null ? _b2 : 0) : 0;
            if (!exists) return { rows: [], more: false };
            const end = exists - offset;
            if (end < 1) return { rows: [], more: false };
            const start = Math.max(1, end - scan + 1);
            const got2 = await collect(c.fetch(`${start}:${end}`, ENVELOPE_QUERY(ctx.gmail, true)));
            return { rows: got2, more: start > 1 };
          }
          const page = uids.slice(offset, offset + scan);
          if (!page.length) return { rows: [], more: false };
          const got = await collect(c.fetch(page, ENVELOPE_QUERY(ctx.gmail, true), { uid: true }));
          return { rows: got, more: uids.length > offset + scan };
        });
        const messages = await Promise.all(rows.map(async (r) => {
          const m = envelopeMessage(path, r, ctx.gmail);
          if (r.source) {
            try {
              const p = await opts.parse(r.source);
              m.snippet = snippetOf(p.text || (typeof p.html === "string" ? htmlToText(p.html) : ""));
            } catch (e) {
            }
          }
          return m;
        }));
        const groups = assembleThreads(messages, address, aliases);
        const threads = groups.map((g) => {
          var _a3;
          const id = threadIdFor(g[g.length - 1]);
          return summarizeThread({ id, subject: ((_a3 = g.find((m) => m.subject !== "(no subject)")) == null ? void 0 : _a3.subject) || "(no subject)", messages: g });
        });
        return { threads, nextPageToken: more ? String(offset + scan) : null };
      });
    },
    async getThread(threadId) {
      return session("thread", async (c, ctx) => {
        var _a2;
        const locs = await locate(c, ctx, threadId, ctx.gmail ? ["all"] : void 0);
        const where = locs.length || !ctx.gmail ? locs : await locate(c, ctx, threadId, ["inbox", "sent"]);
        const messages = [];
        for (const { path, uids } of where) {
          const recent = uids.sort((a, b) => b - a).slice(0, threadCap);
          await inFolder(c, path, true, async () => {
            const rows = await collect(
              c.fetch(recent, __spreadProps(__spreadValues({}, ENVELOPE_QUERY(ctx.gmail)), { size: true, source: { maxLength: maxSource } }), { uid: true })
            );
            for (const r of rows) messages.push(await fullMessage(path, r, ctx.gmail));
          });
        }
        const unique = dedupeMessages(messages.sort((a, b) => Date.parse(a.date) - Date.parse(b.date))).map((m) => __spreadProps(__spreadValues({}, m), { threadId }));
        if (!unique.length) throw new Error("Conversation not found. It may have been moved or deleted.");
        const subject = ((_a2 = unique.find((m) => m.subject && m.subject !== "(no subject)")) == null ? void 0 : _a2.subject) || "(no subject)";
        return { id: threadId, subject, messages: unique };
      });
    },
    async getAttachment(messageId, attachmentId) {
      const loc = parseImapMessageId(messageId);
      if (!loc) throw new Error("Unknown message.");
      return session(
        "attachment",
        async (c) => inFolder(c, loc.path, true, async () => {
          var _a2, _b2;
          const rows = await collect(c.fetch([loc.uid], { uid: true, source: true }, { uid: true }));
          const src = (_a2 = rows[0]) == null ? void 0 : _a2.source;
          if (!src) throw new Error("Message not found.");
          const parsed = await opts.parse(src);
          const a = ((_b2 = parsed.attachments) != null ? _b2 : [])[Number(attachmentId)];
          if (!(a == null ? void 0 : a.content)) throw new Error("Attachment not found.");
          return { data: a.content, mimeType: a.contentType || "application/octet-stream", filename: a.filename || "attachment" };
        })
      );
    },
    async send(mail) {
      var _a2;
      const { raw, messageId } = buildMime(mail, from);
      await withTimeout(opts.smtpSend({ raw, envelope: envelopeOf(mail, address), messageId }), timeoutMs, "send");
      if (opts.appendSent) {
        await session("sent copy", async (c, ctx) => {
          const sent = await ensureFolder(c, ctx, "sent", "Sent");
          await c.append(sent, raw, ["\\Seen"]);
        }).catch(() => null);
      }
      return { id: messageId, messageId, threadId: (_a2 = mail.threadId) != null ? _a2 : null };
    },
    async saveDraft(mail, draftId) {
      const { raw } = buildMime(mail, from);
      return session("draft", async (c, ctx) => {
        const drafts = await ensureFolder(c, ctx, "drafts", "Drafts");
        const old = draftId ? parseImapMessageId(draftId) : null;
        if (old) await inFolder(c, old.path, false, () => c.messageDelete([old.uid], { uid: true })).catch(() => null);
        const res = await c.append(drafts, raw, ["\\Draft", "\\Seen"]);
        const uid = res && typeof res === "object" ? Number(res.uid) : 0;
        return { draftId: uid > 0 ? imapMessageId(drafts, uid) : "" };
      });
    },
    async deleteDraft(draftId) {
      const loc = parseImapMessageId(draftId);
      if (!loc) return;
      await session("draft", (c) => inFolder(c, loc.path, false, () => c.messageDelete([loc.uid], { uid: true })));
    },
    setRead: (threadId, read) => flagThread(threadId, "\\Seen", read),
    setStarred: (threadId, starred) => flagThread(threadId, "\\Flagged", starred),
    async archive(threadId) {
      await session("archive", async (c, ctx) => {
        const inbox = ctx.byKind.get("inbox");
        const locs = await locate(c, ctx, threadId, ["inbox"]);
        const dest = ctx.gmail && ctx.byKind.get("all") ? ctx.byKind.get("all") : await ensureFolder(c, ctx, "archive", "Archive");
        for (const { uids } of locs) await inFolder(c, inbox, false, () => c.messageMove(uids, dest, { uid: true }));
      });
    },
    async moveToFolder(threadId, folderId) {
      await session("move", async (c, ctx) => {
        if (ctx.gmail) {
          for (const { path, uids } of await locate(c, ctx, threadId, ["all"])) {
            await inFolder(c, path, false, () => c.messageCopy(uids, folderId, { uid: true }));
          }
          const inbox = ctx.byKind.get("inbox");
          const all = ctx.byKind.get("all");
          if (all && folderId !== inbox) {
            for (const { uids } of await locate(c, ctx, threadId, ["inbox"])) {
              await inFolder(c, inbox, false, () => c.messageMove(uids, all, { uid: true }));
            }
          }
          return;
        }
        for (const { path, uids } of await locate(c, ctx, threadId, ["inbox", "archive"])) {
          if (path !== folderId) await inFolder(c, path, false, () => c.messageMove(uids, folderId, { uid: true }));
        }
      });
    },
    async trash(threadId) {
      await session("trash", async (c, ctx) => {
        const trash = await ensureFolder(c, ctx, "trash", "Trash");
        const kinds = ctx.gmail ? ["inbox", "all"] : ["inbox", "sent", "archive"];
        for (const kind of kinds) {
          for (const { path, uids } of await locate(c, ctx, threadId, [kind])) {
            await inFolder(c, path, false, () => c.messageMove(uids, trash, { uid: true }));
          }
        }
      });
    },
    async createFolder(name) {
      const clean = name.trim().replace(/[\\"*%]/g, "").slice(0, 80);
      if (!clean) throw new Error("Folder name is required.");
      return session("create folder", async (c) => {
        const res = await c.mailboxCreate(clean);
        const path = (res == null ? void 0 : res.path) || clean;
        return { id: path, name: clean, kind: "user", unread: 0 };
      });
    }
  };
}

// src/server/outbound.ts
var SAFE = /^[a-z][a-z0-9_]*$/;
function createOutboundLookup(opts) {
  for (const t of Object.values(opts.tables)) if (!SAFE.test(t)) throw new Error(`Unsafe table name: ${t}`);
  const { prospects, enrollments, campaigns, messages } = opts.tables;
  const sql = `
    select p.email, p.first_name, p.last_name, p.company,
           e.id as enrollment_id, e.status as enrollment_status, e.campaign_id, c.name as campaign_name,
           (select m.step_index from ${messages} m
             where m.workspace_id = p.workspace_id and m.direction = 'out' and lower(m.to_email) = lower(p.email)
               and m.step_index is not null and (e.id is null or m.enrollment_id = e.id)
             order by m.created_at desc limit 1) as step_index,
           (select m.classification from ${messages} m
             where m.workspace_id = p.workspace_id and m.direction = 'in' and lower(m.from_email) = lower(p.email)
               and m.classification is not null
             order by m.created_at desc limit 1) as classification,
           (select coalesce(array_agg(m.id), '{}') from ${messages} m
             where m.workspace_id = p.workspace_id and m.direction = 'in' and lower(m.from_email) = lower(p.email)
               and not m.read) as unread_ids
      from ${prospects} p
      left join lateral (
        select e2.id, e2.status, e2.campaign_id from ${enrollments} e2
         where e2.prospect_id = p.id
         order by case e2.status when 'active' then 0 when 'paused' then 1 when 'replied' then 2 else 3 end,
                  e2.last_sent_at desc nulls last
         limit 1
      ) e on true
      left join ${campaigns} c on c.id = e.campaign_id
     where p.workspace_id = $1 and lower(p.email) = any($2::text[])`;
  async function many(emails) {
    var _a;
    const wanted = [...new Set(emails.map((e) => e.trim().toLowerCase()).filter((e) => e.includes("@")))].slice(0, 200);
    const out = /* @__PURE__ */ new Map();
    if (!wanted.length) return out;
    const res = await opts.query(sql, [opts.workspaceId, wanted]);
    for (const r of res.rows) {
      const email = String((_a = r.email) != null ? _a : "").toLowerCase();
      if (!email) continue;
      const ctx = mapContextRow(r);
      if (!ctx.campaignId && ctx.stepIndex == null && !ctx.classification) continue;
      const prev = out.get(email);
      if (!prev || !prev.campaignId && ctx.campaignId) out.set(email, ctx);
    }
    return out;
  }
  return {
    many,
    /** The first matching person in a thread (thread counterparties, in order). */
    async forThread(emails) {
      const found = await many(emails);
      for (const e of emails) {
        const hit = found.get(e.toLowerCase());
        if (hit) return hit;
      }
      return null;
    }
  };
}
function mapContextRow(r) {
  var _a;
  const name = [r.first_name, r.last_name].filter(Boolean).join(" ").trim();
  const step = r.step_index == null ? null : Number(r.step_index);
  return {
    prospectEmail: String((_a = r.email) != null ? _a : "").toLowerCase(),
    prospectName: name || null,
    company: r.company ? String(r.company) : null,
    campaignId: r.campaign_id ? String(r.campaign_id) : null,
    campaignName: r.campaign_name ? String(r.campaign_name) : null,
    enrollmentId: r.enrollment_id ? String(r.enrollment_id) : null,
    enrollmentStatus: r.enrollment_status ? String(r.enrollment_status) : null,
    stepIndex: step != null && Number.isFinite(step) ? step : null,
    classification: r.classification ? String(r.classification) : null,
    unreadInboundIds: Array.isArray(r.unread_ids) ? r.unread_ids.map(String) : []
  };
}
function toChip(ctx) {
  if (!ctx) return null;
  const _a = ctx, { unreadInboundIds: _drop } = _a, chip = __objRest(_a, ["unreadInboundIds"]);
  return chip;
}
async function capGate(h, recipients) {
  var _a;
  const mb = h.mailbox;
  if (mb.status && mb.status !== "active") return { ok: false, status: 409, error: `The brand mailbox ${mb.email} is ${mb.status}.` };
  const hard = h.capLimit(mb.email);
  const cap = Math.max(1, Math.min(hard, mb.dailyCap && mb.dailyCap > 0 ? Math.floor(mb.dailyCap) : hard));
  const sent = (_a = (await h.sentTodayByMailbox([mb.id])).get(mb.id)) != null ? _a : 0;
  if (sent + Math.max(1, recipients) > cap) {
    return { ok: false, status: 429, error: `Daily cap reached for ${mb.email} (${sent}/${cap}).` };
  }
  return { ok: true, remainingToday: cap - sent - Math.max(1, recipients) };
}
async function recordMessagesSend(h, input) {
  var _a;
  const body = (input.mail.text || htmlToText(input.mail.html)).slice(0, 2e4);
  const recipients = [...input.mail.to, ...input.mail.cc, ...input.mail.bcc];
  for (const [i, r] of recipients.entries()) {
    const isProspect = input.context && r.address.toLowerCase() === input.context.prospectEmail;
    await h.recordOutbound({
      workspaceId: h.workspaceId,
      campaignId: isProspect ? input.context.campaignId : null,
      enrollmentId: isProspect ? input.context.enrollmentId : null,
      mailboxId: h.mailbox.id,
      // One row per recipient; the unique key is (mailbox, message_id).
      messageId: i === 0 ? input.messageId : `${input.messageId.replace(/>$/, "")}.${i}>`,
      inReplyTo: (_a = input.mail.inReplyTo) != null ? _a : null,
      fromEmail: h.mailbox.email,
      toEmail: r.address,
      subject: input.mail.subject,
      body,
      stepIndex: null,
      variantIndex: null,
      source: "manual_gmail"
    });
  }
  if (input.replying && input.context) {
    if (input.context.enrollmentId) await h.setEnrollmentStatus(input.context.enrollmentId, "replied");
    for (const id of input.context.unreadInboundIds) await h.markRead(h.workspaceId, id, true);
  }
}
async function gateOutboundReply(mail, gate) {
  var _a;
  const text = mail.text || htmlToText(mail.html);
  const res = await gate({ subject: mail.subject, body: text });
  if (!res.ok) return { ok: false, error: res.reason, howToPass: (_a = res.howToPass) != null ? _a : [] };
  if (!res.repaired) return { ok: true, mail };
  const extra = res.body.startsWith(text) ? res.body.slice(text.length) : null;
  return {
    ok: true,
    mail: __spreadProps(__spreadValues({}, mail), {
      subject: res.subject,
      text: res.body,
      html: extra != null ? `${mail.html}${extra.trim() ? textToHtml(extra.replace(/^\n+/, "\n")) : ""}` : textToHtml(res.body)
    })
  };
}

// src/server/handler.ts
var MAX_RECIPIENTS = 20;
function str(v, max = 2e3) {
  return String(v != null ? v : "").slice(0, max);
}
function attachmentsFrom(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.slice(0, 20).map((a) => ({
    filename: str(a == null ? void 0 : a.filename, 200).trim(),
    mimeType: str(a == null ? void 0 : a.mimeType, 200).trim() || "application/octet-stream",
    dataBase64: str(a == null ? void 0 : a.dataBase64, 4e7).replace(/\s/g, "")
  })).filter((a) => a.filename && a.dataBase64);
}
function badAddress(list) {
  const bad = list.find((a) => !EMAIL_RE.test(a.address));
  return bad ? `"${bad.address}" is not a valid email address.` : null;
}
function json(status, body) {
  return { status, json: body };
}
function composeOutgoing(input) {
  var _a, _b;
  const own = applySignatureHtml(sanitizeComposeHtml(input.html), input.signature, input.includeSignature);
  const t = input.target;
  if (input.mode === "compose" || !t) {
    return {
      mail: { to: input.to, cc: input.cc, bcc: input.bcc, subject: input.subject.trim(), html: own, text: htmlToText(own), attachments: input.attachments },
      quote: ""
    };
  }
  if (input.mode === "forward") {
    return {
      mail: {
        to: input.to,
        cc: input.cc,
        bcc: input.bcc,
        subject: input.subject.trim() || forwardSubject(t.subject),
        html: own,
        text: htmlToText(own),
        attachments: input.attachments
      },
      quote: forwardBlock(t)
    };
  }
  const auto = replyRecipients(t, input.mailbox, input.mode, input.aliases);
  const refs = [...t.references, ...t.messageId ? [t.messageId] : []];
  return {
    mail: {
      to: input.to.length ? input.to : auto.to,
      cc: input.to.length ? input.cc : auto.cc,
      bcc: input.bcc,
      subject: input.subject.trim() || replySubject(t.subject),
      html: own,
      text: htmlToText(own),
      inReplyTo: t.messageId || null,
      references: [...new Set(refs)].slice(-20),
      threadId: (_b = (_a = input.thread) == null ? void 0 : _a.id) != null ? _b : null,
      attachments: input.attachments
    },
    quote: quoteForReply(t)
  };
}
function withQuote(mail, quote) {
  if (!quote) return mail;
  const html = `${mail.html}<div><br></div>${quote}`;
  return __spreadProps(__spreadValues({}, mail), { html, text: `${mail.text}

${htmlToText(quote)}` });
}
async function handleWorkspaceMail(deps, req) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
  const log = (_a = deps.log) != null ? _a : ((m, e) => console.error(`[workspace-mail] ${m}`, e instanceof Error ? e.message : e != null ? e : ""));
  const q = (_b = req.query) != null ? _b : {};
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const op = (req.method === "GET" ? q.op : str(body.op, 40)) || (req.method === "GET" ? "list" : "");
  const p = deps.provider;
  if (op === "status") {
    return json(200, {
      connected: Boolean(p),
      address: (_c = p == null ? void 0 : p.address) != null ? _c : null,
      kind: (_d = p == null ? void 0 : p.kind) != null ? _d : null,
      mailboxLabel: (_e = deps.mailboxLabel) != null ? _e : null,
      setupHint: p ? null : deps.setupHint || "No brand mailbox is connected yet.",
      canSaveSignature: Boolean((_f = deps.signature) == null ? void 0 : _f.save),
      grammar: Boolean(deps.grammar),
      outbound: Boolean(deps.outbound)
    });
  }
  if (op === "signature" && req.method === "GET") {
    return json(200, { signature: (_h = await ((_g = deps.signature) == null ? void 0 : _g.get().catch(() => ""))) != null ? _h : "" });
  }
  if (op === "signature" && req.method === "POST") {
    if (!((_i = deps.signature) == null ? void 0 : _i.save)) return json(400, { error: "This mailbox signature is set in Outbound > Mailboxes." });
    const sig = str(body.signature, 4e3);
    await deps.signature.save(sig);
    return json(200, { ok: true, signature: sig });
  }
  if (op === "grammar") {
    if (!deps.grammar) return json(503, { error: "Grammar check is not set up for this brand." });
    const text = str(body.text, 2e4);
    if (!text.trim()) return json(400, { error: "Nothing to check." });
    try {
      const r = await deps.grammar(text);
      return json(200, { ok: true, appliedText: r.appliedText, editCount: r.editCount });
    } catch (err) {
      log("grammar", err);
      return json(503, { error: err instanceof Error ? err.message : "Grammar check failed." });
    }
  }
  if (!p) return json(409, { error: deps.setupHint || "No brand mailbox is connected yet.", connected: false });
  try {
    if (req.method === "GET") {
      if (op === "folders") return json(200, { folders: await p.listFolders(), syncedAt: (/* @__PURE__ */ new Date()).toISOString() });
      if (op === "thread") {
        const id = str(q.id, 2e3);
        if (!id) return json(400, { error: "id is required." });
        const thread = await p.getThread(id);
        let outbound = null;
        if (deps.outbound) {
          try {
            outbound = toChip(await deps.outbound.forThread(threadCounterparties(thread, p.address, deps.aliases)));
          } catch (err) {
            log("outbound lookup", err);
          }
        }
        return json(200, { thread: __spreadProps(__spreadValues({}, thread), { outbound }) });
      }
      if (op === "attachment") {
        const a = await p.getAttachment(str(q.messageId, 2e3), str(q.attachmentId, 2e3));
        return { status: 200, binary: a };
      }
      const res = await p.listThreads({
        folderId: str(q.folder || "INBOX", 500),
        search: str(q.q, 300) || void 0,
        pageToken: q.page || null,
        limit: Math.min(50, Math.max(5, Number(q.limit) || 25))
      });
      if (((_j = deps.outbound) == null ? void 0 : _j.many) && res.threads.length) {
        try {
          const ours = /* @__PURE__ */ new Set([p.address, ...(_k = deps.aliases) != null ? _k : []]);
          const people = res.threads.flatMap((t) => t.participants.map((a) => a.address).filter((a) => !ours.has(a)));
          const found = await deps.outbound.many(people);
          for (const t of res.threads) {
            const hit = t.participants.map((a) => found.get(a.address)).find(Boolean);
            t.outbound = toChip(hit != null ? hit : null);
          }
        } catch (err) {
          log("outbound chips", err);
        }
      }
      return json(200, { threads: res.threads, nextPageToken: res.nextPageToken });
    }
    const threadId = str(body.threadId, 2e3);
    switch (op) {
      case "star":
        await p.setStarred(threadId, body.value !== false);
        return json(200, { ok: true });
      case "read":
        await p.setRead(threadId, body.value !== false);
        return json(200, { ok: true });
      case "archive":
        await p.archive(threadId);
        return json(200, { ok: true });
      case "trash":
        await p.trash(threadId);
        return json(200, { ok: true });
      case "move": {
        const folderId = str(body.folderId, 500);
        if (!folderId) return json(400, { error: "Pick a folder." });
        await p.moveToFolder(threadId, folderId);
        return json(200, { ok: true });
      }
      case "createFolder": {
        const name = str(body.name, 100).trim();
        if (!name) return json(400, { error: "Folder name is required." });
        return json(200, { ok: true, folder: await p.createFolder(name) });
      }
      case "deleteDraft":
        await p.deleteDraft(str(body.draftId, 2e3));
        return json(200, { ok: true });
      case "draft":
      case "send":
        return await sendOrDraft(deps, p, op, body, log);
      default:
        return json(400, { error: `Unknown action ${op || "(none)"}.` });
    }
  } catch (err) {
    log(`${req.method} ${op}`, err);
    return json(502, { error: err instanceof Error ? err.message : "Mailbox unavailable." });
  }
}
async function sendOrDraft(deps, p, op, body, log) {
  var _a, _b, _c, _d, _e, _f, _g;
  const modeRaw = str(body.mode, 20);
  const mode = (_a = ["compose", "reply", "replyAll", "forward"].find((m) => m === modeRaw)) != null ? _a : "compose";
  const to = parseAddressList(str(body.to, 5e3));
  const cc = parseAddressList(str(body.cc, 5e3));
  const bcc = parseAddressList(str(body.bcc, 5e3));
  const attachments = attachmentsFrom(body.attachments);
  const tooBig = checkAttachments({ attachments });
  if (tooBig) return json(413, { error: tooBig });
  let thread = null;
  let target = null;
  if (mode !== "compose") {
    const threadId = str(body.threadId, 2e3);
    if (!threadId) return json(400, { error: "threadId is required to reply or forward." });
    thread = await p.getThread(threadId);
    const want = str(body.messageId, 2e3);
    target = (_c = (_b = thread.messages.find((m) => m.id === want)) != null ? _b : [...thread.messages].reverse().find((m) => !m.draft)) != null ? _c : null;
    if (!target) return json(404, { error: "That message is no longer in the thread." });
  }
  const signature = body.includeSignature === false ? "" : (_e = await ((_d = deps.signature) == null ? void 0 : _d.get().catch(() => ""))) != null ? _e : "";
  const { mail, quote } = composeOutgoing({
    mode,
    mailbox: p.address,
    aliases: deps.aliases,
    thread,
    target,
    to,
    cc,
    bcc,
    subject: str(body.subject, 500),
    html: str(body.html, 4e5) || str(body.text, 2e5).replace(/\n/g, "<br>"),
    signature,
    includeSignature: body.includeSignature !== false,
    attachments
  });
  if (op === "draft") {
    const saved = await p.saveDraft(withQuote(mail, quote), str(body.draftId, 2e3) || null);
    return json(200, { ok: true, draftId: saved.draftId });
  }
  if (thread && p.sendsThroughMailbox && !p.sendsThroughMailbox(thread.id) && mode !== "forward") {
    const ownText2 = htmlToText(sanitizeComposeHtml(str(body.html, 4e5) || str(body.text, 2e5)));
    if (!ownText2.trim()) return json(400, { error: "Write a message first." });
    const sent2 = await p.send(__spreadProps(__spreadValues({}, mail), { threadId: thread.id }));
    const draftId2 = str(body.draftId, 2e3);
    if (draftId2) await p.deleteDraft(draftId2).catch((err) => log("delete draft after send", err));
    return json(200, { ok: true, id: sent2.id, messageId: sent2.messageId, threadId: thread.id, outbound: null });
  }
  const recipients = [...mail.to, ...mail.cc, ...mail.bcc];
  if (!mail.to.length) return json(400, { error: "Add at least one recipient." });
  if (recipients.length > MAX_RECIPIENTS) return json(400, { error: `At most ${MAX_RECIPIENTS} recipients per email.` });
  const bad = badAddress(recipients);
  if (bad) return json(400, { error: bad });
  if (!mail.subject) return json(400, { error: "Add a subject." });
  const ownText = htmlToText(sanitizeComposeHtml(str(body.html, 4e5) || str(body.text, 2e5)));
  if (mode !== "forward" && !ownText.trim() && !attachments.length) return json(400, { error: "Write a message first." });
  let context = null;
  if (deps.outbound) {
    try {
      const people = thread ? threadCounterparties(thread, p.address, deps.aliases) : recipients.map((r) => r.address);
      context = await deps.outbound.forThread(people);
    } catch (err) {
      log("outbound lookup", err);
    }
  }
  let outgoing = mail;
  if (context && ((_f = deps.outbound) == null ? void 0 : _f.gate) && recipients.some((r) => r.address === context.prospectEmail)) {
    const gated = await deps.outbound.gate(mail, context);
    if (!gated.ok) return json(422, { error: gated.error, howToPass: gated.howToPass, preflight: true });
    outgoing = gated.mail;
  }
  if (deps.sendGate) {
    const g = await deps.sendGate({ recipients, context });
    if (!g.ok) return json(g.status, { error: g.error });
  }
  const final = withQuote(outgoing, quote);
  const sent = await p.send(final);
  const draftId = str(body.draftId, 2e3);
  if (draftId) await p.deleteDraft(draftId).catch((err) => log("delete draft after send", err));
  if (deps.afterSend) {
    try {
      await deps.afterSend({ mail: final, messageId: sent.messageId, context, replying: mode === "reply" || mode === "replyAll" });
    } catch (err) {
      log("after send", err);
    }
  }
  return json(200, { ok: true, id: sent.id, messageId: sent.messageId, threadId: (_g = sent.threadId) != null ? _g : null, outbound: toChip(context) });
}

// src/server/grammar.ts
function createSaplingGrammar(opts) {
  var _a;
  const doFetch = (_a = opts.fetch) != null ? _a : ((i, o) => fetch(i, o));
  return async (text) => {
    var _a2, _b, _c, _d, _e, _f;
    const lead = (_b = (_a2 = text.match(/^\s*/)) == null ? void 0 : _a2[0]) != null ? _b : "";
    const tail = (_d = (_c = text.match(/\s*$/)) == null ? void 0 : _c[0]) != null ? _d : "";
    const core = text.trim();
    if (!core) return { appliedText: text, editCount: 0 };
    const res = await doFetch("https://api.sapling.ai/api/v1/edits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: opts.apiKey, text: core.slice(0, 2e4), session_id: (opts.sessionId || "hskrg-staff-mail").slice(0, 128), auto_apply: true }),
      signal: AbortSignal.timeout((_e = opts.timeoutMs) != null ? _e : 15e3)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.msg || data.error || `Grammar check failed (${res.status}).`);
    const edits = Array.isArray(data.edits) ? data.edits.length : 0;
    return { appliedText: `${lead}${(_f = data.applied_text) != null ? _f : core}${tail}`, editCount: edits };
  };
}

// src/server/mailbox-deps.ts
async function createOutboundMailboxDeps(rt, workspaceId) {
  var _a;
  const mailbox = await rt.mailbox(workspaceId);
  if (!mailbox || !mailbox.imapHost) {
    return {
      provider: null,
      setupHint: mailbox ? `The brand mailbox ${mailbox.email} has no IMAP host. Add it in Outbound, Mailboxes.` : "No brand mailbox is connected yet. Connect one in Outbound, Mailboxes (Google Workspace app password).",
      grammar: rt.grammar
    };
  }
  const lookup = createOutboundLookup({ workspaceId, tables: rt.tables, query: rt.query });
  const hooks = {
    workspaceId,
    mailbox: { id: mailbox.id, email: mailbox.email, status: mailbox.status, dailyCap: mailbox.dailyCap },
    sentTodayByMailbox: rt.store.sentTodayByMailbox,
    capLimit: rt.capLimit,
    recordOutbound: rt.store.recordOutbound,
    setEnrollmentStatus: rt.store.setEnrollmentStatus,
    markRead: rt.store.markRead
  };
  return {
    provider: rt.provider(mailbox),
    mailboxLabel: (_a = rt.mailboxLabel) != null ? _a : "brand mailbox",
    grammar: rt.grammar,
    signature: {
      get: async () => mailbox.signature,
      save: (signature) => rt.store.saveSignature(workspaceId, mailbox.id, signature.slice(0, 2e3))
    },
    sendGate: async ({ recipients }) => {
      const refused = rt.refuseSend ? await rt.refuseSend(workspaceId, mailbox.email) : null;
      if (refused) return { ok: false, status: 409, error: refused };
      return capGate(hooks, recipients.length);
    },
    outbound: {
      forThread: (emails) => lookup.forThread(emails),
      many: (emails) => lookup.many(emails),
      // A reply to a campaign prospect is outbound-originated mail: compliance footer, List-Unsubscribe,
      // brand kit banned terms, all through the same gate as every outbound send.
      gate: async (mail, ctx) => {
        const settings = await rt.store.loadSettings(workspaceId);
        if (!settings.postalAddress.trim() || !settings.senderCompany.trim()) {
          return {
            ok: false,
            error: "Set sender company and postal address in Outbound, Settings before replying to a campaign prospect. Nothing was sent.",
            howToPass: ["Outbound, Settings: fill in sender company and postal address."]
          };
        }
        const unsub = rt.unsubscribeUrl(workspaceId, ctx.prospectEmail);
        const footer = rt.complianceFooter({ senderCompany: settings.senderCompany, postalAddress: settings.postalAddress, unsubscribeUrl: unsub });
        const withFooter = __spreadProps(__spreadValues({}, mail), { text: `${mail.text.trim()}
${footer}`, html: `${mail.html}${textToHtml(footer)}` });
        const res = await gateOutboundReply(
          withFooter,
          (i) => {
            var _a2;
            return rt.sendGate({
              workspaceId,
              id: `messages:${workspaceId}:${ctx.prospectEmail}:${((_a2 = rt.now) != null ? _a2 : Date.now)()}`,
              subject: i.subject,
              body: i.body,
              fromName: mailbox.fromName,
              fromEmail: mailbox.email,
              to: ctx.prospectEmail,
              settings,
              unsubscribeUrl: unsub
            });
          }
        );
        return res.ok ? { ok: true, mail: __spreadProps(__spreadValues({}, res.mail), { headers: __spreadValues(__spreadValues({}, res.mail.headers), rt.listUnsubscribeHeaders(unsub)) }) } : res;
      }
    },
    afterSend: (input) => recordMessagesSend(hooks, input)
  };
}

// src/server/virtual.ts
var unavailable = (what) => Promise.reject(new Error(`${what} is not available for this folder.`));
function withVirtualFolders(base, sources) {
  for (const s of sources) if (!s.id.startsWith("v:")) throw new Error(`Virtual folder id must start with v: (${s.id})`);
  const owner = (threadId) => threadId ? sources.find((s) => threadId.startsWith(`${s.id}:`)) : void 0;
  const byFolder = (folderId) => sources.find((s) => s.id === folderId);
  return {
    kind: base.kind,
    address: base.address,
    async listFolders() {
      const real = await base.listFolders().catch((err) => {
        console.error(`[workspace-mail] mailbox folders failed: ${err instanceof Error ? err.message : err}`);
        return [{ id: "INBOX", name: "Inbox", kind: "inbox", unread: 0 }];
      });
      const virtual = await Promise.all(
        sources.map(async (s) => ({ id: s.id, name: s.name, kind: "virtual", unread: await s.unread().catch(() => 0) }))
      );
      const inbox = real.filter((f) => f.kind === "inbox");
      return [...inbox, ...virtual, ...real.filter((f) => f.kind !== "inbox")];
    },
    async listThreads(q) {
      var _a;
      const src = byFolder(q.folderId);
      if (!src) return base.listThreads(q);
      const offset = Math.max(0, Number(q.pageToken) || 0);
      const limit = (_a = q.limit) != null ? _a : 25;
      const res = await src.threads({ search: q.search, limit, offset });
      return { threads: res.threads.map((t) => summarizeThread(t)), nextPageToken: res.more ? String(offset + limit) : null };
    },
    getThread: (id) => owner(id) ? owner(id).thread(id) : base.getThread(id),
    getAttachment: (messageId, attachmentId) => base.getAttachment(messageId, attachmentId),
    send: (mail) => {
      const src = owner(mail.threadId);
      return src ? src.reply(mail.threadId, mail) : base.send(mail);
    },
    // Drafts always live in the mailbox; a member-thread draft keeps its text, not the thread link.
    saveDraft: (mail, draftId) => base.saveDraft(owner(mail.threadId) ? __spreadProps(__spreadValues({}, mail), { threadId: null }) : mail, draftId),
    deleteDraft: (id) => base.deleteDraft(id),
    setRead: (id, read) => owner(id) ? Promise.resolve() : base.setRead(id, read),
    setStarred: (id, starred) => owner(id) ? unavailable("Star") : base.setStarred(id, starred),
    archive: (id) => {
      const src = owner(id);
      if (!src) return base.archive(id);
      return src.archive ? src.archive(id) : unavailable("Archive");
    },
    moveToFolder: (id, folderId) => owner(id) || byFolder(folderId) ? unavailable("Move") : base.moveToFolder(id, folderId),
    trash: (id) => owner(id) ? unavailable("Trash") : base.trash(id),
    createFolder: (name) => base.createFolder(name),
    sendsThroughMailbox: (threadId) => !owner(threadId)
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  EMAIL_RE,
  REPLY_CLASS_LABELS,
  applySignatureHtml,
  assembleThreads,
  attachmentBytes,
  base64ToBytes,
  base64UrlToUtf8,
  buildMime,
  bytesToBase64,
  capGate,
  checkAttachments,
  composeOutgoing,
  createGmailProvider,
  createImapProvider,
  createOutboundLookup,
  createOutboundMailboxDeps,
  createSaplingGrammar,
  dedupeMessages,
  directionFor,
  displayAddress,
  envelopeOf,
  escapeHtml,
  formatAddress,
  forwardBlock,
  forwardSubject,
  gateOutboundReply,
  handleWorkspaceMail,
  htmlToText,
  imapMessageId,
  mapContextRow,
  newMessageId,
  normalizeMessageId,
  normalizeSubject,
  parseAddress,
  parseAddressList,
  parseGmailMessage,
  parseImapMessageId,
  quoteForReply,
  recordMessagesSend,
  replyRecipients,
  replySubject,
  sanitizeComposeHtml,
  sanitizeEmailHtml,
  shortName,
  signatureHtml,
  snippetOf,
  sortFolders,
  splitReferences,
  subjectThreadId,
  summarizeThread,
  textToHtml,
  threadCounterparties,
  toBase64Url,
  toChip,
  utf8ToBase64,
  withVirtualFolders
});
