'use client'
"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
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
  MailBody: () => MailBody,
  MailComposeChecklist: () => MailComposeChecklist,
  REPLY_CLASS_LABELS: () => REPLY_CLASS_LABELS,
  RichEditor: () => RichEditor,
  ThreadView: () => ThreadView,
  WorkspaceMailbox: () => WorkspaceMailbox,
  applyMailFix: () => applyMailFix,
  applySignatureHtml: () => applySignatureHtml,
  assembleThreads: () => assembleThreads,
  classificationLabel: () => classificationLabel,
  displayAddress: () => displayAddress,
  fileSize: () => fileSize,
  forwardBlock: () => forwardBlock,
  forwardSubject: () => forwardSubject,
  fullTime: () => fullTime,
  htmlToText: () => htmlToText,
  listTime: () => listTime,
  mailComposeChecklist: () => mailComposeChecklist,
  mailFixGaps: () => mailFixGaps,
  mailRules: () => mailRules,
  mailUi: () => ui,
  normalizeMessageId: () => normalizeMessageId,
  normalizeSubject: () => normalizeSubject,
  outboundChips: () => outboundChips,
  parseAddress: () => parseAddress,
  parseAddressList: () => parseAddressList,
  quoteForReply: () => quoteForReply,
  replyRecipients: () => replyRecipients,
  replySubject: () => replySubject,
  sanitizeComposeHtml: () => sanitizeComposeHtml,
  sanitizeEmailHtml: () => sanitizeEmailHtml,
  signatureHtml: () => signatureHtml,
  summarizeThread: () => summarizeThread,
  textToHtml: () => textToHtml
});
module.exports = __toCommonJS(src_exports);

// src/mailbox.tsx
var import_react5 = require("react");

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

// src/chips.ts
var TONE = {
  interested: "good",
  referral: "good",
  question: "good",
  reply: "muted",
  not_now: "warn",
  out_of_office: "muted",
  ooo: "muted",
  auto_reply: "muted",
  not_interested: "bad",
  unsubscribe: "bad",
  bounce: "bad",
  wrong_person: "warn"
};
var STATUS_LABEL = {
  active: "Follow-ups on",
  paused: "Follow-ups paused",
  replied: "Follow-ups stopped (replied)",
  bounced: "Bounced",
  unsubscribed: "Unsubscribed",
  finished: "Sequence finished",
  draft_pending_approval: "Waiting for approval"
};
function classificationLabel(cls) {
  var _a;
  if (!cls) return null;
  return (_a = REPLY_CLASS_LABELS[cls]) != null ? _a : cls.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}
function outboundChips(chip, opts = {}) {
  var _a, _b;
  if (!chip) return [];
  const out = [];
  if (chip.campaignName || chip.campaignId) out.push({ key: "campaign", label: chip.campaignName || "Campaign", tone: "campaign" });
  if (chip.stepIndex != null) out.push({ key: "step", label: `Step ${chip.stepIndex + 1}`, tone: "step" });
  const cls = classificationLabel(chip.classification);
  if (cls) out.push({ key: "class", label: cls, tone: (_a = TONE[chip.classification]) != null ? _a : "muted" });
  if (opts.withStatus && chip.enrollmentStatus) {
    out.push({ key: "status", label: (_b = STATUS_LABEL[chip.enrollmentStatus]) != null ? _b : chip.enrollmentStatus, tone: "muted" });
  }
  return out;
}

// src/editor.tsx
var import_react = require("react");

// src/ui.ts
var ui = {
  shell: "hskrg-mail space-y-3 text-[var(--mail-ink,var(--social-ink,#1a1a1a))]",
  card: "rounded-xl border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-surface,#ffffff)]",
  pane: "min-h-0 rounded-xl border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-surface,#ffffff)]",
  input: "w-full rounded-lg border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-surface,#ffffff)] px-3 py-2 text-sm text-[var(--mail-ink,var(--social-ink,#1a1a1a))] outline-none focus:border-[var(--mail-accent,var(--social-accent,#0f172a))]",
  bareInput: "min-w-0 flex-1 bg-transparent px-1 py-1.5 text-sm outline-none",
  primary: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--mail-accent,var(--social-accent,#0f172a))] px-3 py-1.5 text-sm font-semibold text-[var(--mail-on-accent,#ffffff)] hover:opacity-90 disabled:opacity-50",
  secondary: "inline-flex items-center gap-1.5 rounded-lg border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-surface,#ffffff)] px-3 py-1.5 text-sm font-semibold hover:bg-[var(--mail-soft,var(--social-soft,#f3f4f6))] disabled:opacity-50",
  small: "inline-flex items-center gap-1 rounded-md border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-surface,#ffffff)] px-2 py-1 text-xs font-semibold hover:bg-[var(--mail-soft,var(--social-soft,#f3f4f6))] disabled:opacity-50",
  tool: "inline-flex h-7 min-w-7 items-center justify-center rounded px-1.5 text-xs font-semibold hover:bg-[var(--mail-soft,var(--social-soft,#f3f4f6))]",
  link: "text-xs font-semibold text-[var(--mail-accent,var(--social-accent,#0f172a))] underline",
  muted: "text-[var(--mail-muted,var(--social-muted,#5a6070))]",
  folderOn: "flex w-full items-center justify-between gap-2 rounded-md bg-[var(--mail-accent-soft,var(--social-soft,#eef2f7))] px-2.5 py-1.5 text-left text-sm font-semibold text-[var(--mail-accent,var(--social-accent,#0f172a))]",
  folderOff: "flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-sm hover:bg-[var(--mail-soft,var(--social-soft,#f3f4f6))]",
  badgeOn: "min-w-5 shrink-0 rounded-full bg-[var(--mail-accent,var(--social-accent,#0f172a))] px-1.5 py-0.5 text-center text-xs font-bold tabular-nums text-[var(--mail-on-accent,#ffffff)]",
  badgeOff: "min-w-5 shrink-0 rounded-full bg-[var(--mail-accent-soft,var(--social-soft,#eef2f7))] px-1.5 py-0.5 text-center text-xs font-bold tabular-nums text-[var(--mail-accent,var(--social-accent,#0f172a))]",
  rowOn: "group flex w-full gap-2 border-b border-l-2 border-[var(--mail-line,var(--social-line,#e5e7eb))] border-l-[var(--mail-accent,var(--social-accent,#0f172a))] bg-[var(--mail-accent-soft,var(--social-soft,#eef2f7))] px-3 py-2.5 text-left",
  rowOff: "group flex w-full gap-2 border-b border-l-2 border-[var(--mail-line,var(--social-line,#e5e7eb))] border-l-transparent px-3 py-2.5 text-left hover:bg-[var(--mail-soft,var(--social-soft,#f3f4f6))]",
  notice: "whitespace-pre-line rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900",
  error: "whitespace-pre-line rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950",
  sectionLabel: "px-2.5 pb-1 pt-3 text-xs font-bold uppercase tracking-wide text-[var(--mail-muted,var(--social-muted,#5a6070))]",
  ourMessage: "rounded-lg border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-out-bg,var(--mail-soft,#f7f8fa))]",
  theirMessage: "rounded-lg border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-surface,#ffffff)]"
};
var CHIP_TONE = {
  campaign: "border-[var(--mail-accent,var(--social-accent,#0f172a))] text-[var(--mail-accent,var(--social-accent,#0f172a))] bg-[var(--mail-accent-soft,#eef2f7)]",
  step: "border-slate-300 text-slate-700 bg-slate-50",
  good: "border-emerald-300 text-emerald-800 bg-emerald-50",
  warn: "border-amber-300 text-amber-900 bg-amber-50",
  bad: "border-rose-300 text-rose-800 bg-rose-50",
  muted: "border-slate-200 text-slate-600 bg-white"
};
var chipClass = (tone) => {
  var _a;
  return `inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold leading-4 ${(_a = CHIP_TONE[tone]) != null ? _a : CHIP_TONE.muted}`;
};
function listTime(iso, now = /* @__PURE__ */ new Date()) {
  const d2 = new Date(iso);
  if (Number.isNaN(d2.getTime())) return "";
  if (d2.toDateString() === now.toDateString()) return d2.toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" });
  if (d2.getFullYear() === now.getFullYear()) return d2.toLocaleDateString(void 0, { month: "short", day: "numeric" });
  return d2.toLocaleDateString(void 0, { year: "2-digit", month: "numeric", day: "numeric" });
}
function fullTime(iso) {
  const d2 = new Date(iso);
  if (Number.isNaN(d2.getTime())) return iso;
  return d2.toLocaleString(void 0, { weekday: "short", month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
}
function fileSize(bytes) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

// src/in-page-dialog.ts
function open(kind, message, opts) {
  if (typeof document === "undefined" || !document.body) return Promise.resolve(null);
  return new Promise((resolve) => {
    var _a, _b, _c, _d;
    const prevFocus = document.activeElement;
    const overlay = document.createElement("div");
    overlay.setAttribute("data-inpage-dialog", kind);
    overlay.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.45)";
    const panel = document.createElement("div");
    panel.setAttribute("role", kind === "alert" ? "alertdialog" : "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.style.cssText = "width:100%;max-width:28rem;border-radius:12px;background:#fff;color:#1a1a1a;box-shadow:0 20px 50px rgba(0,0,0,.25);padding:20px;font:.875rem/1.5 system-ui,-apple-system,sans-serif";
    if (opts.title) {
      const h = document.createElement("p");
      h.textContent = opts.title;
      h.style.cssText = "margin:0 0 6px;font-weight:700;font-size:.9375rem";
      panel.appendChild(h);
    }
    const p = document.createElement("p");
    p.setAttribute("data-inpage-message", "");
    p.textContent = message;
    p.style.cssText = "margin:0 0 14px;white-space:pre-line";
    panel.appendChild(p);
    let input = null;
    if (kind === "prompt") {
      input = document.createElement(opts.multiline ? "textarea" : "input");
      input.value = (_a = opts.defaultValue) != null ? _a : "";
      if (opts.placeholder) input.placeholder = opts.placeholder;
      input.setAttribute("data-inpage-input", "");
      input.style.cssText = "box-sizing:border-box;width:100%;margin:0 0 14px;padding:8px 10px;border:1px solid #d1d5db;border-radius:8px;font:inherit";
      panel.appendChild(input);
    }
    const row = document.createElement("div");
    row.style.cssText = "display:flex;justify-content:flex-end;gap:8px";
    const btn = (label, primary) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.style.cssText = primary ? `padding:7px 14px;border-radius:8px;border:0;font:inherit;font-weight:600;color:#fff;cursor:pointer;background:${opts.danger ? "#b91c1c" : "var(--mail-accent,var(--social-accent,#0f172a))"}` : "padding:7px 14px;border-radius:8px;border:1px solid #d1d5db;background:#fff;font:inherit;font-weight:600;cursor:pointer";
      return b;
    };
    const cancel = kind === "alert" ? null : btn((_b = opts.cancelLabel) != null ? _b : "Cancel", false);
    const ok = btn((_c = opts.confirmLabel) != null ? _c : kind === "alert" ? "OK" : "Confirm", true);
    if (cancel) {
      cancel.setAttribute("data-inpage-cancel", "");
      row.appendChild(cancel);
    }
    ok.setAttribute("data-inpage-confirm", "");
    row.appendChild(ok);
    panel.appendChild(row);
    overlay.appendChild(panel);
    const min = (_d = opts.minLength) != null ? _d : 0;
    const sync = () => {
      if (input) ok.disabled = input.value.trim().length < min;
      ok.style.opacity = ok.disabled ? ".5" : "1";
    };
    sync();
    let done = false;
    const finish = (value) => {
      var _a2;
      if (done) return;
      done = true;
      document.removeEventListener("keydown", onKey, true);
      overlay.remove();
      (_a2 = prevFocus == null ? void 0 : prevFocus.focus) == null ? void 0 : _a2.call(prevFocus);
      resolve(value);
    };
    const accept = () => {
      if (ok.disabled) return;
      finish(kind === "prompt" ? input.value : "ok");
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        finish(kind === "alert" ? "ok" : null);
      } else if (e.key === "Enter" && !(input instanceof HTMLTextAreaElement && !e.metaKey && !e.ctrlKey)) {
        e.preventDefault();
        accept();
      }
    };
    input == null ? void 0 : input.addEventListener("input", sync);
    ok.addEventListener("click", accept);
    cancel == null ? void 0 : cancel.addEventListener("click", () => finish(null));
    overlay.addEventListener("mousedown", (e) => {
      if (e.target === overlay && kind !== "alert") finish(null);
    });
    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(overlay);
    (input != null ? input : ok).focus();
  });
}
function promptInPage(message, opts = {}) {
  return open("prompt", message, opts);
}

// src/editor.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var BLOCK = /^(DIV|P|LI|H1|H2|H3|BLOCKQUOTE|PRE|UL|OL|TD|TH|TR)$/;
function exec(cmd, value) {
  document.execCommand(cmd, false, value);
}
function RichEditor({ initialHtml = "", placeholder = "Write your message\u2026", minHeight = "12rem", onChange, handleRef, ariaLabel = "Message body" }) {
  const ref = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    if (ref.current && ref.current.innerHTML !== initialHtml) ref.current.innerHTML = initialHtml;
  }, []);
  (0, import_react.useImperativeHandle)(handleRef, () => ({
    getHtml: () => {
      var _a, _b;
      return (_b = (_a = ref.current) == null ? void 0 : _a.innerHTML) != null ? _b : "";
    },
    setHtml: (html) => {
      if (ref.current) ref.current.innerHTML = html;
      onChange == null ? void 0 : onChange(html);
    },
    insertHtml: (html) => {
      var _a, _b, _c;
      (_a = ref.current) == null ? void 0 : _a.focus();
      exec("insertHTML", html);
      onChange == null ? void 0 : onChange((_c = (_b = ref.current) == null ? void 0 : _b.innerHTML) != null ? _c : "");
    },
    focus: () => {
      var _a;
      return (_a = ref.current) == null ? void 0 : _a.focus();
    },
    textBlocks: () => {
      const root = ref.current;
      const blocks = [];
      if (root) {
        let current = null;
        let currentBlock = null;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          let el = n.parentElement;
          while (el && el !== root && !BLOCK.test(el.tagName)) el = el.parentElement;
          if (!current || el !== currentBlock) {
            current = { nodes: [] };
            currentBlock = el;
            blocks.push(current);
          }
          current.nodes.push(n);
        }
      }
      const lines = blocks.map((b) => b.nodes.map((n) => n.data).join(""));
      return {
        text: lines.join("\n"),
        apply: (next) => {
          var _a, _b;
          const out = next.split("\n");
          if (out.length !== lines.length) {
            if (ref.current) ref.current.innerText = next;
          } else {
            blocks.forEach((b, i) => {
              if (out[i] === lines[i]) return;
              if (b.nodes.length === 1) b.nodes[0].data = out[i];
              else {
                b.nodes[0].data = out[i];
                for (const extra of b.nodes.slice(1)) extra.data = "";
              }
            });
          }
          onChange == null ? void 0 : onChange((_b = (_a = ref.current) == null ? void 0 : _a.innerHTML) != null ? _b : "");
        }
      };
    }
  }));
  const tool = (label, title, run, extra = "") => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      type: "button",
      title,
      "aria-label": title,
      className: `${ui.tool} ${extra}`,
      onMouseDown: (e) => {
        var _a, _b;
        e.preventDefault();
        run();
        onChange == null ? void 0 : onChange((_b = (_a = ref.current) == null ? void 0 : _a.innerHTML) != null ? _b : "");
      },
      children: label
    }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rounded-lg border border-[var(--mail-line,var(--social-line,#e5e7eb))] bg-[var(--mail-surface,#ffffff)]", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-0.5 border-b border-[var(--mail-line,var(--social-line,#e5e7eb))] px-1.5 py-1", role: "toolbar", "aria-label": "Formatting", children: [
      tool("B", "Bold (Ctrl+B)", () => exec("bold"), "font-bold"),
      tool("I", "Italic (Ctrl+I)", () => exec("italic"), "italic"),
      tool("U", "Underline (Ctrl+U)", () => exec("underline"), "underline"),
      tool("S", "Strikethrough", () => exec("strikeThrough"), "line-through"),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mx-1 h-4 w-px bg-[var(--mail-line,#e5e7eb)]" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "select",
        {
          "aria-label": "Text size",
          className: "h-7 rounded border-0 bg-transparent px-1 text-xs",
          defaultValue: "",
          onChange: (e) => {
            var _a, _b;
            if (e.target.value) exec("fontSize", e.target.value);
            e.target.value = "";
            onChange == null ? void 0 : onChange((_b = (_a = ref.current) == null ? void 0 : _a.innerHTML) != null ? _b : "");
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "", children: "Size" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "2", children: "Small" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "3", children: "Normal" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "5", children: "Large" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "6", children: "Huge" })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: `${ui.tool} relative cursor-pointer`, title: "Text color", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "border-b-2 border-current", children: "A" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "color",
            "aria-label": "Text color",
            className: "absolute inset-0 cursor-pointer opacity-0",
            onChange: (e) => {
              var _a, _b;
              exec("foreColor", e.target.value);
              onChange == null ? void 0 : onChange((_b = (_a = ref.current) == null ? void 0 : _a.innerHTML) != null ? _b : "");
            }
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mx-1 h-4 w-px bg-[var(--mail-line,#e5e7eb)]" }),
      tool("\u2022", "Bulleted list", () => exec("insertUnorderedList")),
      tool("1.", "Numbered list", () => exec("insertOrderedList")),
      tool("\u275D", "Quote", () => exec("formatBlock", "blockquote")),
      tool("\u{1F517}", "Insert link", () => {
        const sel = window.getSelection();
        const range = sel && sel.rangeCount ? sel.getRangeAt(0).cloneRange() : null;
        void promptInPage("Link address (https://\u2026)", { placeholder: "https://", confirmLabel: "Add link" }).then((url) => {
          var _a, _b, _c;
          if (!url || !/^(https?:|mailto:)/i.test(url.trim())) return;
          (_a = ref.current) == null ? void 0 : _a.focus();
          if (range) {
            const s = window.getSelection();
            s == null ? void 0 : s.removeAllRanges();
            s == null ? void 0 : s.addRange(range);
          }
          exec("createLink", url.trim());
          onChange == null ? void 0 : onChange((_c = (_b = ref.current) == null ? void 0 : _b.innerHTML) != null ? _c : "");
        });
      }),
      tool("\u2A2F", "Clear formatting", () => exec("removeFormat")),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mx-1 h-4 w-px bg-[var(--mail-line,#e5e7eb)]" }),
      tool("\u21B6", "Undo", () => exec("undo")),
      tool("\u21B7", "Redo", () => exec("redo"))
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        ref,
        role: "textbox",
        "aria-multiline": "true",
        "aria-label": ariaLabel,
        contentEditable: true,
        suppressContentEditableWarning: true,
        "data-placeholder": placeholder,
        className: "hskrg-mail-editor max-h-[50vh] overflow-y-auto px-3 py-2 text-sm leading-relaxed outline-none empty:before:text-[var(--mail-muted,#5a6070)] empty:before:content-[attr(data-placeholder)] [&_blockquote]:ml-2 [&_blockquote]:border-l-2 [&_blockquote]:pl-2 [&_ol]:ml-5 [&_ol]:list-decimal [&_ul]:ml-5 [&_ul]:list-disc [&_a]:underline",
        style: { minHeight },
        onInput: () => {
          var _a, _b;
          return onChange == null ? void 0 : onChange((_b = (_a = ref.current) == null ? void 0 : _a.innerHTML) != null ? _b : "");
        },
        onPaste: (e) => {
          var _a, _b;
          const html = e.clipboardData.getData("text/html");
          if (!html) return;
          e.preventDefault();
          const clean = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style|meta|link|title)[\s\S]*?(<\/\1>|>)/gi, "").replace(/\s(class|id|on\w+)=("[^"]*"|'[^']*')/gi, "");
          exec("insertHTML", clean);
          onChange == null ? void 0 : onChange((_b = (_a = ref.current) == null ? void 0 : _a.innerHTML) != null ? _b : "");
        }
      }
    )
  ] });
}

// src/compose-checklist.tsx
var import_react3 = require("react");

// ../preflight/dist/ui.js
var import_react2 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var PREFLIGHT_GROUPS = ["Copy", "Media", "Channel rules", "Schedule", "Brand voice", "Compliance"];
function preflightChecklistSummary(rows) {
  const applicable = rows.filter((r) => r.state !== "not_applicable");
  const passed = applicable.filter((r) => r.state === "pass").length;
  const failed = applicable.filter((r) => r.state === "fail").length;
  const pending = applicable.filter((r) => r.state === "pending").length;
  const parts = [`${passed}/${applicable.length} passed`];
  if (failed) parts.push(`${failed} ${failed === 1 ? "needs" : "need"} fix`);
  if (pending) parts.push(`${pending} not checked yet`);
  return { total: applicable.length, passed, failed, pending, notApplicable: rows.length - applicable.length, line: parts.join(" \xB7 ") };
}
function groupPreflightRows(rows) {
  const rank = { fail: 0, pending: 1, pass: 2, not_applicable: 3 };
  return PREFLIGHT_GROUPS.map((group) => ({
    group,
    rows: rows.filter((r) => r.group === group).sort((a, b) => rank[a.state] - rank[b.state])
  })).filter((g) => g.rows.length);
}
function measuredVsLimit(row) {
  const m = row.measured;
  const l = row.limit;
  const has = (v) => v !== null && v !== void 0 && v !== "";
  if (!has(m) && !has(l)) return "";
  if (typeof m === "boolean") return has(l) ? `${m ? "yes" : "no"} (needs ${l})` : m ? "yes" : "no";
  if (typeof m === "number" && typeof l === "number") return `${m} / ${l}`;
  if (has(m) && has(l)) return `${m} (limit ${l})`;
  return has(m) ? `measured ${m}` : `limit ${l}`;
}
var t = {
  card: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-3 text-xs",
  ink: "text-[var(--social-ink,#1a1a1a)]",
  muted: "text-[var(--social-muted,#5a6070)]",
  soft: "bg-[var(--social-soft,#f8fafc)]",
  button: "inline-flex items-center rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--social-ink,#1a1a1a)] hover:bg-[var(--social-soft,#f3f4f6)] disabled:opacity-50"
};
var DOT = {
  pass: "bg-emerald-600",
  fail: "bg-red-600",
  pending: "bg-amber-400",
  not_applicable: "bg-gray-300"
};
var STATE_LABEL = {
  pass: "Pass",
  fail: "Needs fix",
  pending: "Not checked yet",
  not_applicable: "Skipped (does not apply)"
};
function Row({ row }) {
  const [open2, setOpen] = (0, import_react2.useState)(row.state === "fail");
  const mv = measuredVsLimit(row);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { className: "rounded-md border border-[var(--social-line,#e5e7eb)] bg-white", "data-preflight-check": row.id, "data-state": row.state, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "button",
      {
        type: "button",
        className: "flex w-full items-start gap-2 px-2 py-1.5 text-left",
        "aria-expanded": open2,
        onClick: () => setOpen((v) => !v),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": true, className: `mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-sm ${DOT[row.state]}` }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: `min-w-0 flex-1 ${t.ink}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-semibold", children: row.title }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: `ml-1 ${row.state === "fail" ? "text-red-700" : t.muted}`, children: [
              STATE_LABEL[row.state],
              mv ? ` \xB7 ${mv}` : ""
            ] })
          ] })
        ]
      }
    ),
    open2 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `space-y-1 border-t border-[var(--social-line,#e5e7eb)] px-2 py-1.5 ${t.ink}`, children: [
      row.state !== "pass" || row.source !== "record" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: row.state === "fail" ? "text-red-800" : t.muted, children: row.reason }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-semibold", children: "How to pass:" }),
        " ",
        row.howToPass
      ] }),
      row.state === "fail" && row.manualFix ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-semibold", children: "Suggested fix:" }),
        " ",
        row.manualFix
      ] }) : null,
      row.retries.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "font-semibold", children: "Automatic retries" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ol", { className: "ml-4 list-decimal space-y-0.5", children: row.retries.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
          "Retry ",
          r.n,
          ": ",
          r.changed,
          ".",
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: r.outcome === "fixed" ? "text-emerald-700" : r.outcome === "failed" ? "text-red-700" : t.muted, children: r.outcome === "fixed" ? "Fixed it." : r.outcome === "failed" ? `Still failed${r.reason ? `: ${r.reason}` : "."}` : `Skipped${r.reason ? `: ${r.reason}` : "."}` })
        ] }, `${r.n}-${i}`)) })
      ] }) : null,
      row.source === "live" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: t.muted, children: "Checked live here; preflight confirms it on save and Approve." }) : null
    ] }) : null
  ] });
}
function PreflightChecklist(props) {
  var _a;
  const summary = preflightChecklistSummary(props.rows);
  const [open2, setOpen] = (0, import_react2.useState)((_a = props.defaultOpen) != null ? _a : summary.failed > 0);
  const [running, setRunning] = (0, import_react2.useState)(false);
  const [fixing, setFixing] = (0, import_react2.useState)(false);
  const groups = groupPreflightRows(props.rows);
  const tone = summary.failed ? "text-red-800" : summary.pending ? "text-amber-900" : "text-emerald-800";
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: `${t.card} ${props.className || ""}`, "data-preflight-checklist": true, "aria-label": props.title || "Preflight checklist", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "flex min-w-0 flex-1 items-center gap-2 text-left", "aria-expanded": open2, onClick: () => setOpen((v) => !v), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": true, className: `inline-block text-xs ${t.muted}`, children: open2 ? "\u25BE" : "\u25B8" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `font-semibold ${t.ink}`, children: props.title || "Preflight checklist" }),
        props.badge ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rounded-full border border-[var(--social-line,#e5e7eb)] px-1.5 py-0.5 text-xs font-semibold tracking-wide", "data-preflight-badge": true, children: props.badge }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `font-semibold ${tone}`, "data-preflight-summary": true, children: summary.total ? summary.line : "No checks apply" })
      ] }),
      props.onFixGaps && summary.failed > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: t.button,
          disabled: props.busy || fixing,
          title: props.fixGapsTitle || "Closes every failing checklist gap and puts the fix in the form. Nothing is saved or published.",
          "data-preflight-fix-gaps": true,
          onClick: () => {
            var _a2;
            setFixing(true);
            Promise.resolve((_a2 = props.onFixGaps) == null ? void 0 : _a2.call(props)).finally(() => setFixing(false));
          },
          children: fixing ? "Fixing the gaps\u2026" : "Fix the gaps for me"
        }
      ) : null,
      props.onRunAgain ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: t.button,
          disabled: props.busy || running,
          onClick: () => {
            var _a2;
            setRunning(true);
            Promise.resolve((_a2 = props.onRunAgain) == null ? void 0 : _a2.call(props)).finally(() => setRunning(false));
          },
          children: running ? "Running\u2026" : "Run preflight"
        }
      ) : null
    ] }),
    props.note ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: `mt-1 ${t.muted}`, children: props.note }) : null,
    open2 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "mt-2 space-y-2", children: groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: `mb-1 text-xs font-semibold uppercase tracking-wide ${t.muted}`, children: [
        g.group,
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "normal-case tracking-normal", children: [
          "(",
          g.rows.filter((r) => r.state === "pass").length,
          "/",
          g.rows.filter((r) => r.state !== "not_applicable").length,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "space-y-1", children: g.rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Row, { row: r }, r.id)) })
    ] }, g.group)) }) : null
  ] });
}

// ../outbound/dist/chunk-T7OXK4ML.js
var __defProp2 = Object.defineProperty;
var __defProps2 = Object.defineProperties;
var __getOwnPropDescs2 = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols2 = Object.getOwnPropertySymbols;
var __hasOwnProp2 = Object.prototype.hasOwnProperty;
var __propIsEnum2 = Object.prototype.propertyIsEnumerable;
var __defNormalProp2 = (obj, key, value) => key in obj ? __defProp2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues2 = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp2.call(b, prop))
      __defNormalProp2(a, prop, b[prop]);
  if (__getOwnPropSymbols2)
    for (var prop of __getOwnPropSymbols2(b)) {
      if (__propIsEnum2.call(b, prop))
        __defNormalProp2(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps2 = (a, b) => __defProps2(a, __getOwnPropDescs2(b));
var PROGRAM_MODULE_CONTRACT_VERSION = "programs.v1";
var PROGRAM_MODULE_CAPABILITY = {
  catalog: "programs.catalog",
  rollingEnrollment: "programs.rolling_enrollment",
  expressCheckout: "programs.express_checkout",
  roster: "programs.roster"
};
var PROGRAM_MODULE_CONTRACTS = {
  "site.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [
      PROGRAM_MODULE_CAPABILITY.catalog,
      PROGRAM_MODULE_CAPABILITY.rollingEnrollment
    ]
  },
  "portal.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [PROGRAM_MODULE_CAPABILITY.expressCheckout]
  },
  "staff.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [PROGRAM_MODULE_CAPABILITY.roster]
  }
};
var MODULE_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MODULE_GROUPS = [
  "website",
  "portal",
  "staff",
  "commerce",
  "comms",
  "finance",
  "connect",
  "platform"
];
var PRODUCT_MODULE_IDS = [
  "site.home",
  "site.marketing_pages",
  "site.programs",
  "site.events",
  "site.fundraising",
  "site.retail",
  "site.membership_public",
  "site.signups",
  "site.surveys",
  "site.donate",
  "site.p2p",
  "site.custom_pages",
  "site.blog",
  "portal.family",
  "portal.membership",
  "portal.messages",
  "portal.community",
  "portal.raise",
  "portal.store_card",
  "portal.programs",
  "staff.membership",
  "staff.members",
  "staff.messages",
  "staff.community",
  "staff.events",
  "staff.signups",
  "staff.programs",
  "staff.cms",
  "staff.pages",
  "staff.brand",
  "staff.blog",
  "staff.comms",
  "staff.newsletter",
  "staff.retail",
  "staff.discounts",
  "staff.pos",
  "staff.finance",
  "staff.budget",
  "staff.expenses",
  "staff.timesheets",
  "staff.tax",
  "staff.check_in",
  "staff.directory_print",
  "staff.sms",
  "staff.help",
  "connect.legacyCms",
  "connect.square",
  "connect.square_ach",
  "connect.plaid",
  "connect.gmail",
  "connect.twilio",
  "platform.trial",
  "platform.fleet",
  "rcg.pool",
  "rcg.email_outbound",
  "rcg.roles",
  "rcg.community",
  "rcg.social_extras",
  "br.scheduling",
  "br.invoices",
  "br.crm_pipeline",
  "br.client_portal",
  "af.overview",
  "af.customers",
  "af.users",
  "af.support",
  "af.sms",
  "af.phone",
  "af.chat",
  "af.crm",
  "af.permissions",
  "af.site",
  "af.content",
  "af.jobs",
  "af.review",
  "af.generate",
  "af.canva"
];
var ALL = ["pavilion", "businessrocket", "auraflux"];
var PAVILION = ["pavilion"];
var PAVILION_BR = ["pavilion", "businessrocket"];
var BR = ["businessrocket"];
var AF = ["auraflux"];
var RCG = ["rcg"];
var MODULE_DEFINITIONS = [
  ["site.home", "Public home", "website", PAVILION_BR, "Visitor home and primary landing"],
  ["site.marketing_pages", "Marketing pages", "website", PAVILION_BR, "About, team, contact, legal"],
  ["site.programs", "Programs catalog", "website", PAVILION, "Enrichment and class catalog", ["website", "staff"], void 0, PROGRAM_MODULE_CONTRACTS["site.programs"]],
  ["site.events", "Events", "website", PAVILION_BR, "Public events and staff Events", ["website", "staff"]],
  ["site.fundraising", "Fundraising page", "website", PAVILION, "Public fundraising goals and sponsorships", ["website", "staff"]],
  ["site.retail", "Online store", "commerce", PAVILION, "Catalog, cart, and checkout", ["website", "staff"], ["connect.square"]],
  ["site.membership_public", "Public plans / join", "website", PAVILION_BR, "Public plans and add-ons checkout entry"],
  ["site.signups", "Public sign-up sheets", "website", PAVILION_BR, "Participant sign-up pages", ["website"], ["staff.signups"]],
  ["site.surveys", "Public surveys", "website", PAVILION_BR, "Survey forms and results", ["website", "staff"]],
  ["site.donate", "Donate", "commerce", PAVILION, "Flexible donation checkout", ["website", "portal"], ["connect.square"]],
  ["site.p2p", "Peer-to-peer fundraising", "commerce", PAVILION, "Campaign and personal share pages", ["website", "portal", "staff"], ["site.donate"]],
  ["site.custom_pages", "Custom pages builder", "website", PAVILION_BR, "Section canvas custom pages", ["website", "staff"], ["staff.pages"]],
  ["site.blog", "Public blog", "website", PAVILION_BR, "Public blog index and posts", ["website", "staff"]],
  ["portal.family", "Member portal hub", "portal", PAVILION_BR, "Signed-in home for members"],
  ["portal.membership", "Portal plans & add-ons", "portal", PAVILION_BR, "Plans, add-ons, tiers, and renewals", ["portal", "staff"], ["portal.family"]],
  ["portal.messages", "Portal inbox", "portal", PAVILION_BR, "Member inbox messages", ["portal", "staff"], ["portal.family"]],
  ["portal.community", "Community feed", "portal", PAVILION_BR, "Group activity feed", ["portal", "staff"], ["portal.family"]],
  ["portal.raise", "Portal raise / share links", "portal", PAVILION, "Family peer-to-peer share links", ["portal"], ["site.p2p", "portal.family"]],
  ["portal.store_card", "Store card / prepaid", "portal", PAVILION, "Digital store card load and spend", ["portal"], ["connect.square", "portal.family"]],
  ["portal.programs", "Portal program enroll", "portal", PAVILION, "Enroll and schedule from family login", ["portal"], ["site.programs", "portal.family"], PROGRAM_MODULE_CONTRACTS["portal.programs"]],
  ["staff.membership", "Staff plans & add-ons", "staff", PAVILION_BR, "Manage plans, add-ons, and invites"],
  ["staff.members", "Staff members lookup", "staff", PAVILION_BR, "Account search and act-as"],
  ["staff.messages", "Staff messages", "staff", PAVILION_BR, "Send portal inbox notes"],
  ["staff.community", "Staff community moderate", "staff", PAVILION_BR, "Pin and hide community posts", ["staff"], ["portal.community"]],
  ["staff.events", "Staff events", "staff", PAVILION_BR, "Create and manage events"],
  ["staff.signups", "Staff sign-up sheets", "staff", PAVILION_BR, "Shift and slot sheets"],
  ["staff.programs", "Staff programs", "staff", PAVILION, "Class roster, attendance, and curriculum", ["staff"], void 0, PROGRAM_MODULE_CONTRACTS["staff.programs"]],
  ["staff.cms", "Staff CMS / site settings", "staff", PAVILION_BR, "Page copy, navigation, and site settings", ["staff", "website"]],
  ["staff.pages", "Staff page sections", "staff", PAVILION_BR, "Live section canvas and page list"],
  ["staff.brand", "Staff brand", "staff", ALL, "Logo, colors, and fonts"],
  ["staff.blog", "Staff blog editor", "staff", PAVILION_BR, "Create and publish public posts", ["staff", "website"], ["site.blog"]],
  ["staff.comms", "Staff comms calendar", "comms", PAVILION_BR, "Communications calendar and campaigns"],
  ["staff.newsletter", "Nurture sequences", "comms", PAVILION_BR, "Opt-in welcome and follow-up emails", ["staff"], ["connect.gmail"]],
  ["staff.retail", "Staff retail", "commerce", PAVILION, "Stock, pickups, and retail operations", ["staff"], ["site.retail"]],
  ["staff.discounts", "Discount codes", "commerce", PAVILION_BR, "Named percentage discount codes"],
  ["staff.pos", "In-person POS", "commerce", PAVILION_BR, "Terminal and in-person sales", ["staff"], ["connect.square"]],
  ["staff.finance", "Staff payments", "finance", PAVILION_BR, "Payment list and refunds"],
  ["staff.budget", "Budget", "finance", PAVILION_BR, "Budget lines and bank sync", ["staff"], ["connect.plaid"]],
  ["staff.expenses", "Expenses", "finance", PAVILION_BR, "Reimbursements and expense queue"],
  ["staff.timesheets", "Timesheets", "staff", PAVILION_BR, "Contractor and team hours"],
  ["staff.tax", "Tax form helpers", "finance", PAVILION_BR, "Contractor W-9 and filing worksheets"],
  ["staff.check_in", "Tablet check-in", "staff", PAVILION_BR, "Door or appointment check-in kiosk"],
  ["staff.directory_print", "Printable directory", "staff", PAVILION_BR, "Printable contact directory"],
  ["staff.sms", "Mass SMS", "comms", PAVILION_BR, "Mass text messaging", ["staff"], ["connect.twilio"]],
  ["staff.help", "Staff help", "staff", ALL, "In-app help and knowledge base"],
  ["connect.legacyCms", "legacy CMS connector", "connect", PAVILION, "legacy CMS and members connector"],
  ["connect.square", "Square payments", "connect", PAVILION_BR, "Card checkout and point of sale"],
  ["connect.square_ach", "Square ACH", "connect", PAVILION_BR, "Bank account payment option", ["connect"], ["connect.square"]],
  ["connect.plaid", "Plaid bank sync", "connect", PAVILION_BR, "Bank feed for books"],
  ["connect.gmail", "Gmail send", "connect", ALL, "Workspace Gmail outreach"],
  ["connect.twilio", "Twilio SMS", "connect", PAVILION_BR, "SMS carrier"],
  ["platform.trial", "Shared-stack trial tenancy", "platform", PAVILION, "Host-to-organization trial tenancy"],
  ["platform.fleet", "Platform fleet console", "platform", PAVILION, "Owner console for tenants and health"],
  ["br.scheduling", "Scheduling", "staff", BR, "Appointments and availability", ["website", "portal", "staff"]],
  ["br.invoices", "Invoices", "finance", BR, "Client invoices and pay links", ["portal", "staff"], ["connect.square"]],
  ["br.crm_pipeline", "CRM pipeline", "staff", BR, "Leads and deal stages"],
  ["br.client_portal", "Client portal (legacy light)", "portal", BR, "Legacy light portal for older clients"],
  ["af.overview", "Overview", "staff", AF, "Superadmin overview on app.auraflux.co"],
  ["af.customers", "Customers", "staff", AF, "Accounts in the superadmin. Not a paying-customer list"],
  ["af.users", "All users", "staff", AF, "Users in the superadmin. None are paying customers yet"],
  ["af.support", "Support inbox", "staff", AF, "Superadmin support inbox"],
  ["af.sms", "SMS inbox", "comms", AF, "Superadmin SMS inbox"],
  ["af.phone", "Phone", "comms", AF, "Superadmin phone"],
  ["af.chat", "Chat inbox", "comms", AF, "Superadmin chat inbox"],
  ["af.crm", "CRM", "staff", AF, "Superadmin CRM"],
  ["af.permissions", "Permissions", "staff", AF, "Superadmin permissions"],
  ["af.site", "Site editor", "staff", AF, "Company site editor. Not a customer website builder"],
  ["af.content", "App content", "staff", AF, "App content in the superadmin"],
  ["af.jobs", "All jobs", "staff", AF, "Operator job list"],
  ["af.review", "Review queue", "staff", AF, "Review queue"],
  ["af.generate", "Generate video", "staff", AF, "Video generation"],
  ["af.canva", "Canva images", "staff", AF, "Canva image generation"],
  // PLAT-577: RCG brand Staff desks (owners only). Modules live in @hskrg/rcg.
  ["rcg.pool", "Expert pool", "staff", RCG, "Referral expert pool, imports and verification", ["staff"]],
  ["rcg.email_outbound", "Referral email outbound", "comms", RCG, "Referral email drafts, warmup cap and sends", ["staff"], ["rcg.pool"]],
  ["rcg.roles", "Roles", "staff", RCG, "Open roles and who to refer for them", ["staff"]],
  ["rcg.community", "Community queue", "comms", RCG, "By-hand community posting queue (forums, groups)", ["staff"]],
  ["rcg.social_extras", "Social caps and kits", "staff", RCG, "Referral social caps and Fill kits", ["staff"]]
];
function defaultSurfaces(group) {
  if (group === "website") return ["website"];
  if (group === "portal") return ["portal"];
  if (group === "connect") return ["connect"];
  if (group === "platform") return ["platform"];
  return ["staff"];
}
var MODULE_CATALOG = MODULE_DEFINITIONS.map(
  ([id, label, group, products, summary, surfaces, requires, contract]) => __spreadValues2(__spreadValues2({
    id,
    label,
    group,
    products: [...products],
    summary,
    surfaces: surfaces ? [...surfaces] : defaultSurfaces(group)
  }, requires ? { requires: [...requires] } : {}), contract ? { contract } : {})
);
var MODULE_PRESET_PAVILION_DEMO = {
  id: "pavilion-demo",
  label: "Pavilion demo",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "The Pavilion demo. Not a trial, and not a separate customer set."
};
var CUSTOMER_EXCLUDED_MODULES = ["connect.legacyCms", "platform.fleet"];
var MODULE_PRESET_PAVILION_CUSTOMER = {
  id: "pavilion-customer",
  label: "Pavilion customer",
  product: "pavilion",
  modules: MODULE_PRESET_PAVILION_DEMO.modules.filter(
    (id) => !CUSTOMER_EXCLUDED_MODULES.includes(id)
  ),
  notes: "New Pavilion customer. Everything in the demo except legacy CMS and the owner fleet console."
};
var MODULE_PRESET_DEDICATED_SCHOOL = {
  id: "dedicated-school",
  label: "Dedicated school",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Dedicated hosting for one school customer."
};
var MODULE_PRESET_BR_STARTER = {
  id: "br-starter",
  label: "Business Rocket starter",
  product: "businessrocket",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("businessrocket") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Starter features for a Business Rocket client. Not a trial."
};
var MODULE_PRESET_AF_STARTER = {
  id: "af-starter",
  label: "AuraFlux portal",
  product: "auraflux",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("auraflux") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Video production in the member portal. Not a website builder. Not a trial."
};
var MODULE_PRESET_FLIPPA_LEAD_SITE = {
  id: "flippa-lead-site",
  label: "Flippa: Local Lead Site",
  product: "businessrocket",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.custom_pages",
    "site.blog",
    "site.surveys",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.blog",
    "staff.help",
    "staff.members",
    "connect.gmail"
  ],
  notes: "App A1. Visitor site only. No member portal, trades, or school modules. Live deploy on a fresh domain."
};
var MODULE_PRESET_FLIPPA_TRADES_OS = {
  id: "flippa-trades-os",
  label: "Flippa: Field Service OS",
  product: "businessrocket",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.custom_pages",
    "site.surveys",
    "br.client_portal",
    "br.scheduling",
    "br.invoices",
    "br.crm_pipeline",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.members",
    "staff.finance",
    "staff.sms",
    "staff.check_in",
    "staff.help",
    "connect.square",
    "connect.gmail",
    "connect.twilio"
  ],
  notes: "App A2 (first Flippa listing). Site + client portal + Staff trades. No school family portal, programs, or P2P."
};
var MODULE_PRESET_FLIPPA_MEMBERSHIP = {
  id: "flippa-membership",
  label: "Flippa: Membership Portal",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.membership_public",
    "site.custom_pages",
    "portal.family",
    "portal.membership",
    "portal.messages",
    "staff.membership",
    "staff.members",
    "staff.messages",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A3. Membership site + family portal + Staff members. Club / association OS."
};
var MODULE_PRESET_FLIPPA_PROGRAMS = {
  id: "flippa-programs",
  label: "Flippa: Programs & Enrichment",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.programs",
    "site.custom_pages",
    "portal.family",
    "portal.programs",
    "staff.programs",
    "staff.timesheets",
    "staff.members",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A4. Programs catalog + portal enroll + Staff programs / timesheets."
};
var MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER = {
  id: "flippa-events-volunteer",
  label: "Flippa: Events & Volunteer",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.events",
    "site.signups",
    "site.custom_pages",
    "staff.events",
    "staff.signups",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.gmail"
  ],
  notes: "App A5. Events, public sign-up sheets, and Staff ops. Booster / nonprofit event desk."
};
var MODULE_PRESET_FLIPPA_RETAIL = {
  id: "flippa-retail",
  label: "Marketplace: Retail / Store",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.retail",
    "site.custom_pages",
    "portal.family",
    "portal.store_card",
    "staff.retail",
    "staff.pos",
    "staff.discounts",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A6. Online store, POS, discounts, and portal store card."
};
var MODULE_PRESET_FLIPPA_FUNDRAISING = {
  id: "flippa-fundraising",
  label: "Flippa: Fundraising",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.fundraising",
    "site.donate",
    "site.p2p",
    "site.custom_pages",
    "portal.family",
    "portal.raise",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.finance",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A7. Fundraising page, donate, P2P, and portal raise links."
};
var MODULE_PRESET_FLIPPA_SCHOOL_FULL = {
  id: "flippa-school-full",
  label: "Flippa: School / PTO Full Stack",
  product: "pavilion",
  modules: [...MODULE_PRESET_PAVILION_CUSTOMER.modules],
  notes: "App A8. Full pavilion-customer three surfaces (no legacy CMS, no fleet). Highest Flippa ask."
};
var MODULE_PRESET_CEDAR_GROVE = {
  id: "cedar-grove",
  label: "Cedar Grove (community portal)",
  product: "pavilion",
  modules: [...MODULE_PRESET_FLIPPA_SCHOOL_FULL.modules],
  brandPackSlug: "cedar-grove",
  notes: "Clones the Cedar Grove baseline: pages, copy, role cards, and modules. Your organization name replaces Cedar Grove."
};
var MODULE_PRESET_FIELDLANE = {
  id: "fieldlane",
  label: "Fieldlane (field service)",
  product: "businessrocket",
  modules: [...MODULE_PRESET_FLIPPA_TRADES_OS.modules],
  brandPackSlug: "fieldlane",
  notes: "Clones the Fieldlane baseline: pages, copy, role cards, and modules. Your business name replaces Fieldlane."
};
var LISTING_BASELINE_PRESETS = [
  MODULE_PRESET_CEDAR_GROVE,
  MODULE_PRESET_FIELDLANE
];
var FLIPPA_MARKETPLACE_PRESETS = [
  MODULE_PRESET_FLIPPA_LEAD_SITE,
  MODULE_PRESET_FLIPPA_TRADES_OS,
  MODULE_PRESET_FLIPPA_MEMBERSHIP,
  MODULE_PRESET_FLIPPA_PROGRAMS,
  MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER,
  MODULE_PRESET_FLIPPA_RETAIL,
  MODULE_PRESET_FLIPPA_FUNDRAISING,
  MODULE_PRESET_FLIPPA_SCHOOL_FULL
];
var MODULE_PRESETS = [
  MODULE_PRESET_PAVILION_DEMO,
  MODULE_PRESET_PAVILION_CUSTOMER,
  MODULE_PRESET_DEDICATED_SCHOOL,
  MODULE_PRESET_BR_STARTER,
  MODULE_PRESET_AF_STARTER,
  ...FLIPPA_MARKETPLACE_PRESETS,
  ...LISTING_BASELINE_PRESETS
];
var productSet = new Set(MODULE_PRODUCTS);
var moduleSet = new Set(PRODUCT_MODULE_IDS);
var groupSet = new Set(MODULE_GROUPS);
var BLOG_TITLE_BENEFIT_VERBS = ["Simplify", "Build", "Streamline", "Migrate"];
var BRIEF_IMPERATIVES = [
  "show",
  "demo",
  "demonstrate",
  "showcase",
  "teach",
  "highlight",
  "explain",
  "illustrate",
  "emphasize",
  "emphasise",
  "discuss",
  "describe",
  "educate"
];
var BRIEF_PAIN_LEADS = ["worrying", "struggling", "dealing", "inconvenient"];
var BRIEF_LEAD_RE = new RegExp(`^(?:${[...BRIEF_IMPERATIVES, ...BRIEF_PAIN_LEADS].join("|")})\\b`, "i");
var BENEFIT_VERB_RE = new RegExp(`^(?:${BLOG_TITLE_BENEFIT_VERBS.join("|")})\\b`);
var STORE_KEY = /* @__PURE__ */ Symbol.for("@hskrg/contracts/client-orgs");
function store() {
  const g = globalThis;
  let s = g[STORE_KEY];
  if (!s) {
    s = { config: { orgs: [], reservedDomainRoots: [] }, listeners: /* @__PURE__ */ new Set() };
    g[STORE_KEY] = s;
  }
  return s;
}
function cleanId(value) {
  return String(value || "").replace(/^www\./i, "").trim().toLowerCase();
}
function cleanProfile(p) {
  return __spreadProps2(__spreadValues2({}, p), {
    id: cleanId(p.id),
    aliases: (p.aliases || []).map(cleanId).filter(Boolean),
    aliasFragments: (p.aliasFragments || []).map(cleanId).filter(Boolean),
    bufferWorkspaces: (p.bufferWorkspaces || []).map(cleanId).filter(Boolean)
  });
}
function configuredClientOrgs() {
  return store().config.orgs;
}
function onClientOrgsChange(listener) {
  store().listeners.add(listener);
}
function resolveClientOrgs(clients) {
  return clients ? clients.map(cleanProfile) : configuredClientOrgs();
}
var GSC_STALE_DAYS = 4;
var GA4_STALE_DAYS = 2;
var ADS_STALE_DAYS = 2;
function def(label, unit, direction, desk, source, staleDays, window2) {
  return { label, unit, direction, desk, source, staleDays, window: window2 };
}
var KPI_METRICS = {
  "seo.health_open": def("Open SEO health issues", "count", "down", "seo", "internal", null, "snapshot"),
  "seo.money_urls_indexed_pct": def("Money URLs indexed", "pct", "up", "seo", "gsc", GSC_STALE_DAYS, "snapshot"),
  "seo.organic_clicks": def("Organic clicks", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
  "seo.organic_impressions": def("Organic impressions", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
  "seo.organic_sessions": def("Organic sessions", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.posts_published": def("Blog posts published", "count", "up", "seo", "internal", null, "day"),
  "seo.referring_domains": def("Referring domains", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.top10_keywords": def("Top 10 keywords", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.keyword_briefs": def("Keyword briefs", "count", "up", "seo", "internal", null, "day"),
  "seo.fixes_applied": def("SEO fixes applied", "count", "up", "seo", "internal", null, "day"),
  "seo.backlink_wins": def("Backlink wins", "count", "up", "seo", "internal", null, "day"),
  "social.posts_published": def("Social posts published", "count", "up", "social", "internal", null, "day"),
  "ads.leads": def("Ads leads", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "outbound.replies": def("Outbound replies", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.emails_sent": def("Outbound emails sent", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.calls_made": def("Outbound calls made", "count", "up", "outbound", "outbound", null, "day")
};
var EXTRA_METRICS = {
  "funnel.opt_ins": def("Opt-ins", "count", "up", "funnel", "crm", null, "day"),
  "funnel.opt_ins_week7": def("Opt-ins (7d)", "count", "up", "funnel", "crm", null, "week7"),
  // PLAT-823: the 7-day totals brands used to send in the day fields of the same names.
  "seo.posts_published_week7": def("Blog posts published (7d)", "count", "up", "seo", "internal", null, "week7"),
  "social.posts_published_week7": def("Social posts published (7d)", "count", "up", "social", "internal", null, "week7"),
  "seo.keyword_briefs_week7": def("Keyword briefs (7d)", "count", "up", "seo", "internal", null, "week7"),
  "seo.fixes_applied_week7": def("SEO fixes applied (7d)", "count", "up", "seo", "internal", null, "week7"),
  "ads.leads_week7": def("Ads leads (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "sales.orders": def("Paid orders", "count", "up", "sales", "crm", null, "day"),
  // PLAT-624: GA4 sessions by channel (AI assistants is its own channel) and AI assistant referrals.
  "seo.sessions": def("Site sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.key_events": def("Key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.ai_sessions": def("AI assistant sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.ai_key_events": def("AI assistant key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.pageviews_day": def("Blog pageviews", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.pageviews_week7": def("Blog pageviews (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.users_day": def("Blog users", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.users_week7": def("Blog users (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.avg_engagement_sec": def("Blog avg engagement", "seconds", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.engagement_rate": def("Blog engagement rate", "ratio", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.scroll90_pct": def("Blog 90% scroll", "pct", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.cta_clicks": def("Blog CTA clicks", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.conversions": def("Blog conversions", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.gsc_clicks": def("Blog search clicks", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.gsc_impressions": def("Blog search impressions", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.gsc_avg_position": def("Blog avg search position", "position", "down", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.posts_published_day": def("Blog posts published (day)", "count", "up", "blog", "internal", null, "day"),
  "outbound.target_per_weekday": def("Outbound weekday target", "count", "neutral", "outbound", "outbound", null, "day"),
  "outbound.sent_day": def("Outbound sequence sends", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.sent_week7": def("Outbound sequence sends (7d)", "count", "up", "outbound", "outbound", null, "week7"),
  "ads.spend": def("Ads spend", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.clicks": def("Ads clicks", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversions": def("Ads conversions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.impressions": def("Ads impressions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.daily_budget": def("Ads daily budget", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.pacing_pct": def("Ads budget pacing", "pct", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.ctr": def("Ads CTR", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpc": def("Ads CPC", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpm": def("Ads CPM", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversion_rate": def("Ads conversion rate", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpa": def("Ads CPA", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversion_value": def("Ads conversion value", "usd", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.roas": def("Ads ROAS", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.frequency": def("Ads frequency", "ratio", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.reach": def("Ads reach", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.spend_week7": def("Ads spend (7d)", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.clicks_week7": def("Ads clicks (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.conversions_week7": def("Ads conversions (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.meta_spend_week7": def("Meta Ads spend (7d)", "usd", "neutral", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "ads.meta_clicks_week7": def("Meta Ads clicks (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "ads.meta_leads_week7": def("Meta Ads leads (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "nurture.sends_day": def("Nurture sends", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.delivery_rate": def("Nurture delivery rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.hard_bounces": def("Nurture hard bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.soft_bounces": def("Nurture soft bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.unique_opens": def("Nurture unique opens", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.open_rate": def("Nurture open rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.unique_clicks": def("Nurture unique clicks", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.ctr": def("Nurture CTR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.ctor": def("Nurture CTOR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.conversions": def("Nurture conversions", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.conversion_rate": def("Nurture conversion rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.attributed_revenue": def("Nurture attributed revenue", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.revenue_per_recipient": def("Nurture revenue per recipient", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.median_optin_to_conversion_hours": def("Median opt-in to conversion", "hours", "down", "nurture", "nurture", null, "day"),
  "nurture.unsubscribe_rate": def("Nurture unsubscribe rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.spam_complaint_rate": def("Nurture spam complaint rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.sends_week7": def("Nurture sends (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.opens_week7": def("Nurture opens (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.clicks_week7": def("Nurture clicks (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "meta.page_views_week7": def("Facebook page views (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_unique_week7": def("Facebook unique viewers (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_engagements_week7": def("Facebook engagements (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_views_prior": def("Facebook page views (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.page_unique_prior": def("Facebook unique viewers (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.page_engagements_prior": def("Facebook engagements (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.ig_reach_week7": def("Instagram reach (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.ig_reach_prior": def("Instagram reach (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.ig_media": def("Instagram media posted", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.ig_engagement": def("Instagram engagement", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "social_desk.scheduled": def("Social scheduled", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.drafts": def("Social drafts", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.published_day": def("Social published (day)", "count", "up", "social", "internal", null, "day"),
  "social_desk.next7": def("Social queued next 7d", "count", "up", "social", "internal", null, "snapshot"),
  "social_desk.open_slots": def("Social open slots", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.awaiting_ok": def("Social awaiting approval", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.failed": def("Social failed posts", "count", "down", "social", "internal", null, "snapshot"),
  // PLAT-570 (PLAT-468 S13): YouTube and CRM leads, brand-level first.
  // Views and watch time are what the brand's slice already reads for its YouTube row (the digest's
  // social block); subscribers is the channel's lifetime count (YouTube Data API channels.list,
  // youtube.readonly) when a slice reports it. Watch time is not in the Data API: it is reported
  // only where the brand's existing YouTube pull already has it.
  "youtube.views_day": def("YouTube views", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_day": def("YouTube watch minutes", "count", "up", "social", "youtube", null, "day"),
  "youtube.views_week7": def("YouTube views (7d)", "count", "up", "social", "youtube", null, "week7"),
  "youtube.subscribers": def("YouTube subscribers", "count", "up", "social", "youtube", null, "snapshot"),
  // PLAT-570 (S13 part 2): the rest of the same YouTube row (BR's existing YouTube Analytics pull
  // already reads likes, comments and shares for the day and the 7 days). No new API call.
  "youtube.likes_day": def("YouTube likes", "count", "up", "social", "youtube", null, "day"),
  "youtube.comments_day": def("YouTube comments", "count", "up", "social", "youtube", null, "day"),
  "youtube.shares_day": def("YouTube shares", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_week7": def("YouTube watch minutes (7d)", "count", "up", "social", "youtube", null, "week7"),
  // New lead records in the brand's own CRM store that day (not opt-ins, not ad leads).
  "crm.leads_day": def("CRM leads", "count", "up", "funnel", "crm", null, "day")
};
var METRICS = __spreadValues2(__spreadValues2({}, KPI_METRICS), EXTRA_METRICS);
var METRIC_IDS = Object.keys(METRICS);
var BANNED_MARKETING_PHRASES = [
  "Delve",
  "Game-changer",
  "Unleash",
  "In today's fast-paced world",
  "Unlock your potential"
];
var HOUSE_STYLE_SYSTEM_LINES = [
  "Write like a sharp founder emailing a peer. Direct, conversational, specific. Not a corporate marketing department.",
  "Never use em dashes or en dashes.",
  "Never invent statistics, prices, case studies, awards, client names, guarantees, dates, quotes, or offers that are not in the brand facts or kit you were given.",
  `Banned words and phrases: ${BANNED_MARKETING_PHRASES.join(", ")}, and passive academic filler.`,
  "No keyword stuffing. Prefer semantic variety after the required search-phrase placements (when a search phrase applies)."
];
var BANNED_RE = new RegExp(
  `\\b(${BANNED_MARKETING_PHRASES.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi"
);
var BR_DEMO_URL = "https://homeservicesportal.com";
var PAV_DEMO_URL = "https://communityboardhq.com";
var BR_DEMO_LINE = `Here's an example of what your new website could look like: ${BR_DEMO_URL}`;
var PAV_DEMO_LINE = `Here's an example of what your new website could look like: ${PAV_DEMO_URL}`;
var BR_COLD_BODY = `Hi {{first_name|there}},

I noticed {{company|your shop}} has been growing. Congrats.

Scaling this fast usually means the team is stuck in group texts, repetitive ops, or manual follow-up.

Business Rocket gives NoVA trade shops Public, Client, and Staff surfaces so dispatch and customer updates stop living in messy threads. Your crew stays on high-value jobs instead of chasing texts.

${BR_DEMO_LINE}

Are dispatch and customer updates still living in group texts?

Best,
{{sender_name|Rob}}`;
var AF_COLD_BODY = `Hi {{first_name|there}},

AuraFlux Peaks turns viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}.

You can try it free for 7 days. No card. If it does not save your team time that week, you walk away.

Reply yes to this email and I will send you the sign-up. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

AuraFlux Peaks handles the clip and publish path. Try it on {{company|your channel}} free for 7 days. No card, no charge.

Reply yes if you want in. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY = `Hi {{first_name|there}},

We are opening a small set of free 7-day AuraFlux Peaks trials while we finish production testing. No card. No charge for those 7 days.

You get Peaks: turn viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}. If it clearly saves your team time that week, you keep going. If not, you walk away.

Reply yes to this email and I will send you the sign-up this week. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

We are not selling hard yet. We want a few real channels on AuraFlux Peaks free for 7 days so we can finish testing with live workflows. No card, no charge.

Reply yes if you want a free 7-day trial for {{company|your channel}}. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var OP_COLD_BODY = `Hi {{first_name|there}},

When a PTO or PTA board turns over, files, forms, and parent pages often scatter across personal drives and last year's tools.

Pavilion gives {{company|your school community}} a white-labeled site, member portal, and Staff workspace that stay with the school brand. History and sign-ups survive the June transition.

Whether you are launching a new board year or replacing a patchwork of tools, we keep parents and officers on one surface.

${PAV_DEMO_LINE}

Mind if I send a short PDF on how boards keep continuity without looking like an outside vendor?

Best,
{{sender_name|Rob}}`;
var BR_BACKLINK_BODY = `Hi {{first_name|there}},

I am with Business Rocket, helping {{client_brand|our brand}} with a small editorial exchange. {{company|Your site}} covers NoVA home services and local ops in a way that fits.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our local trade ops page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|NoVA trade ops case study}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var OP_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} reaches parents and school communities that care about board continuity and fundraiser ops.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Officer Continuity Playbook page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Officer Continuity Playbook}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var AF_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} covers clipping, streaming growth, or creator ops. That is a fit for a small editorial exchange around Peaks.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Peaks resource page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Peaks vs timeline editors}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var AF_DESIGN_PARTNER_STARTER_ID = "af-peaks-trial";
var OUTBOUND_COLD_STARTERS = {
  businessrocket: [
    {
      id: "br-ops-pdf",
      label: "Ops question (customer)",
      intent: "customer",
      variants: [
        {
          subject: "Ideas for {{company|your shop}}'s operations",
          body: BR_COLD_BODY
        },
        {
          subject: "Quick ops question for {{first_name|you}}",
          body: BR_COLD_BODY
        }
      ]
    },
    {
      id: "br-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: BR_BACKLINK_BODY
        },
        {
          subject: "Link swap idea for {{company|your page}}",
          body: BR_BACKLINK_BODY
        }
      ]
    }
  ],
  auraflux: [
    {
      id: "af-creator-trial",
      label: "Free 7-day Peaks trial (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7 days on {{company|your}} Peaks workflow",
          body: AF_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial for {{company|your channel}}",
          body: AF_COLD_BODY_B
        }
      ]
    },
    {
      // PLAT-714: campaign "Creators Peaks free trial Nov 2026" (cmp_j3MSKA2GKO0n). Id kept so that
      // campaign keeps working; same 7-day, free, no-card offer as af-creator-trial.
      id: AF_DESIGN_PARTNER_STARTER_ID,
      label: "Free 7-day Peaks trial, testing pitch (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7-day Peaks trial for {{company|your}} workflow",
          body: AF_DP_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial, no card, for {{company|your channel}}",
          body: AF_DP_COLD_BODY_B
        }
      ]
    },
    {
      id: "af-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: AF_BACKLINK_BODY
        },
        {
          subject: "Peaks resource cite for {{company|your page}}",
          body: AF_BACKLINK_BODY
        }
      ]
    }
  ],
  pavilion: [
    {
      id: "op-board-pdf",
      label: "Board continuity PDF ask (customer)",
      intent: "customer",
      variants: [
        {
          subject: "Continuity for {{company|your school}}'s board year",
          body: OP_COLD_BODY
        },
        {
          subject: "Keeping {{company|your school}}'s parent site with the board",
          body: OP_COLD_BODY
        }
      ]
    },
    {
      id: "op-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: OP_BACKLINK_BODY
        },
        {
          subject: "Continuity resource cite for {{company|your page}}",
          body: OP_BACKLINK_BODY
        }
      ]
    }
  ]
};
var PAV_FU_DEFAULT = `Hi {{first_name|there}},

I know running the parent board keeps you buried, so I will keep this brief.

Did you get a chance to look over the continuity note for {{company|your school}}? It covers how files, forms, and the parent site stay with the board when officers change.

If you have 60 seconds, is that something your board would want this term? A simple yes or no is fine.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_FU_ENGAGED = `Hi {{first_name|there}},

I will keep this even shorter.

Is board continuity still on the list for {{company|your school}} this year? I can send the short playbook if that would help the officers.

A one-word reply works.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_BYE = `Hi {{first_name|there}},

I have not heard back, so I am assuming your calendar is packed or the timing is not right for {{company|your school}} right now.

I am closing this thread so I do not clutter your inbox.

If things open up later and you want to revisit how we help parent groups keep board continuity, you can reach me here.

Thanks for everything you do for the local school community.

Best,
{{sender_name|Rob}}`;
var BR_FU_DEFAULT = `Hi {{first_name|there}},

Following up on my last note. I know you're likely on a job site right now.

Business Rocket keeps dispatch, job updates and customer messages in one place, so your crew isn't chasing group texts and customers get updates without having to call.

Worth a quick look? Reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_FU_ENGAGED = `Hi {{first_name|there}},

Circling back once on dispatch at {{company|your shop}}.

When job updates and customer messages live in one place, the office stops relaying texts and customers stop calling to ask where the crew is.

If that would help, reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_BYE = `Hi {{first_name|there}},

I'll stop checking in for now. It sounds like the timing isn't right.

If dispatch and customer updates start piling up in group texts again, reply here and I'll send a quick walkthrough of Business Rocket.

Take care out there,
{{sender_name|Rob}}`;
var AF_FU_DEFAULT = `Hey {{first_name|there}},

Quick bump. The free 7-day Peaks trial is still open for {{company|your channel}} this week.

No card up front. You try the clip and publish path. Keep going only if it earns its keep.

Reply yes and I will send it over. No site link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_FU_ENGAGED = `Hey {{first_name|there}},

Saw my last note may have landed mid-edit week.

Still happy to set {{company|your channel}} up with a free 7-day AuraFlux Peaks trial. No card. Reply yes and I set you up. No checkout or pricing page in this thread.

Peace,
{{sender_name|Rob}}`;
var AF_BYE = `Hey {{first_name|there}},

I am closing the free 7-day Peaks invite for {{company|your channel}} so I do not jam your notifications.

If timing opens up later and you want to try AuraFlux free for 7 days with no card, reply here and I will send it over.

Keep crushing the edits.

Best,
{{sender_name|Rob}}`;
var OUTBOUND_BRAND_SEQUENCES = {
  pavilion: {
    brand: "pavilion",
    label: "PTO board cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 8, endHour: 21, days: [1, 2, 3, 4, 5] },
    followUpDelayDays: 3,
    goodbyeDelayDays: 8,
    steps: [
      {
        id: "pav-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.pavilion[0].variants
      },
      {
        id: "pav-fu",
        delayDays: 3,
        variants: [
          { subject: "Quick question on continuity for {{company|your school}}", body: PAV_FU_DEFAULT },
          { subject: "One question on the continuity playbook", body: PAV_FU_ENGAGED }
        ]
      },
      {
        id: "pav-bye",
        delayDays: 8,
        variants: [{ subject: "Closing this loop on {{company|your school}}", body: PAV_BYE }]
      }
    ]
  },
  businessrocket: {
    brand: "businessrocket",
    label: "Trade shop cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 6, endHour: 18, days: [1, 2, 3, 4, 5, 6] },
    followUpDelayDays: 4,
    goodbyeDelayDays: 7,
    steps: [
      {
        id: "br-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.businessrocket[0].variants
      },
      {
        id: "br-fu",
        delayDays: 4,
        variants: [
          { subject: "Following up: dispatch at {{company|your shop}}", body: BR_FU_DEFAULT },
          { subject: "One place for dispatch and customer updates", body: BR_FU_ENGAGED }
        ]
      },
      {
        id: "br-bye",
        delayDays: 7,
        variants: [{ subject: "Closing the loop", body: BR_BYE }]
      }
    ]
  },
  auraflux: {
    brand: "auraflux",
    label: "Creator free-trial cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 13, endHour: 16, days: [1, 2, 3, 4] },
    followUpDelayDays: 2,
    goodbyeDelayDays: 5,
    steps: [
      {
        id: "af-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.auraflux[0].variants
      },
      {
        id: "af-fu",
        delayDays: 2,
        variants: [
          { subject: "Free 7-day trial still open for {{company|your channel}}", body: AF_FU_DEFAULT },
          { subject: "Your free Peaks trial is still open", body: AF_FU_ENGAGED }
        ]
      },
      {
        id: "af-bye",
        delayDays: 5,
        variants: [{ subject: "Closing the free trial invite for {{company|your channel}}", body: AF_BYE }]
      }
    ]
  }
};
var MARKETING_BRAND_ORG_IDS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MARKETING_BRAND_LABELS = {
  pavilion: "Pavilion",
  businessrocket: "Business Rocket",
  auraflux: "AuraFlux",
  rcg: "RCG"
};
function scorecardClients(clients) {
  return resolveClientOrgs(clients).filter((p) => p.scorecard !== false);
}
function marketingOrgIds(clients) {
  const ids = [...MARKETING_BRAND_ORG_IDS];
  for (const p of scorecardClients(clients)) if (!ids.includes(p.id)) ids.push(p.id);
  return ids;
}
function marketingOrgLabel(orgId, clients) {
  var _a;
  const brand = MARKETING_BRAND_LABELS[orgId];
  if (brand) return brand;
  return ((_a = resolveClientOrgs(clients).find((p) => p.id === orgId)) == null ? void 0 : _a.label) || orgId;
}
var MARKETING_ORG_IDS = marketingOrgIds();
var MARKETING_ORG_LABELS = __spreadValues2({}, MARKETING_BRAND_LABELS);
function syncMarketingOrgs() {
  const ids = MARKETING_ORG_IDS;
  ids.splice(0, ids.length, ...marketingOrgIds());
  for (const key of Object.keys(MARKETING_ORG_LABELS)) delete MARKETING_ORG_LABELS[key];
  for (const id of ids) MARKETING_ORG_LABELS[id] = marketingOrgLabel(id);
}
syncMarketingOrgs();
onClientOrgsChange(syncMarketingOrgs);
var ORDER_PRODUCTS = ["pavilion", "businessrocket"];
var labelPattern = new RegExp("^(?!-)[a-z0-9-]{1,63}(?<!-)$");
var ORDER_BILLING_EVENTS = [
  "payment_failed",
  "payment_recovered",
  "cancelled",
  "reactivated"
];
var productSet2 = new Set(ORDER_PRODUCTS);
var eventSet = new Set(ORDER_BILLING_EVENTS);
var AF_LONG_FORM_MIN_SECONDS = 20 * 60;
var AF_TWITCH_AVG_STREAM_MIN_SECONDS = 60 * 60;
var NOVA_PROSPECT_COUNTIES = ["Loudoun", "Fairfax", "Prince William"];
var MIDATLANTIC_PROSPECT_COUNTIES = [
  ...NOVA_PROSPECT_COUNTIES,
  "Arlington",
  "Alexandria",
  "Fauquier",
  "Stafford",
  "Spotsylvania",
  "Fredericksburg",
  "Hanover",
  "Henrico",
  "Chesterfield",
  "Richmond",
  "James City",
  "York",
  "Hampton",
  "Newport News",
  "Norfolk",
  "Virginia Beach",
  "Chesapeake",
  "Portsmouth",
  "Suffolk",
  "Montgomery",
  "Prince George",
  "Prince George's",
  "Howard",
  "Anne Arundel",
  "Baltimore",
  "Frederick",
  "Carroll",
  "Harford",
  "Charles",
  "Calvert",
  "St. Mary",
  "St. Mary's"
];
var SITE_BUILDER_LABEL = String.fromCharCode(119, 105, 120);
var PAVILION_JUNK_EMAIL = new RegExp(
  `@(mystore\\.com|example\\.(com|org)|email\\.com|sentry\\.io|${SITE_BUILDER_LABEL}press\\.com|godaddysites\\.com|squareup\\.com|parentsquare\\.com|google\\.com|googlemail\\.com|gstatic\\.com|${SITE_BUILDER_LABEL}\\.com|squarespace\\.com|canonical\\.com|wordpress\\.com)$`,
  "i"
);
var NOISE_DOMAINS = [
  "example.com",
  "example.org",
  "domain.com",
  "email.com",
  "yourdomain.com",
  "sentry.io",
  `sentry-next.${SITE_BUILDER_LABEL}press.com`,
  `${SITE_BUILDER_LABEL}press.com`,
  `${SITE_BUILDER_LABEL}.com`,
  "squarespace.com",
  "godaddy.com",
  "schoolmessenger.com",
  "finalsite.com",
  "edlio.com",
  "blackboard.com"
];
var SEO_FIX_CODE_CHANGE_ISSUE_IDS = [
  "css_broken",
  "js_broken",
  "page_has_broken_resource",
  "image_broken",
  "slow_page",
  "page_5xx",
  "crawl_blocked"
];
var CODE_CHANGE_SET = new Set(SEO_FIX_CODE_CHANGE_ISSUE_IDS);
var ENTERPRISE_ROLES = Object.freeze({
  CUSTOMER: "customer",
  STAFF: "staff",
  SUPERADMIN: "superadmin"
});
var ENTERPRISE_ROLE_LEVEL = Object.freeze({
  customer: 1,
  staff: 2,
  superadmin: 3
});
var BRAND_STAFF_ALLOWLIST_SOURCE = Object.freeze({
  pavilion: {
    summary: "Better Auth Staff session + StaffRoles / platform_owners; company domain @onpavilion.com (and holdco @hskrg.com for break-glass).",
    domains: ["onpavilion.com", "hskrg.com"],
    envHints: [],
    stores: ["staff_roles / StaffRoles", "platform_owners"]
  },
  businessrocket: {
    summary: "Portal Staff session + isStaffEmail: STAFF_EMAIL_DOMAINS (default businessrocket.ai) or @hskrg.com, then staff_roles.active (missing row still allowed for domain match).",
    domains: ["businessrocket.ai", "hskrg.com"],
    envHints: ["STAFF_EMAIL_DOMAINS"],
    stores: ["staff_roles"]
  },
  auraflux: {
    summary: "user_profiles.role staff|superadmin, or @auraflux.co / @hskrg.com, or AURAFLUX_STAFF_EMAILS; Superadmin emails forced to superadmin only.",
    domains: ["auraflux.co", "hskrg.com"],
    envHints: ["AURAFLUX_STAFF_EMAILS", "AURAFLUX_SUPERADMIN_EMAILS (overrides Superadmin list only)"],
    stores: ["user_profiles.role"]
  },
  rcg: {
    summary: "Owners only (PLAT-577): RCG_STAFF_OWNERS in robertcgregory lib/staff/rcg-brand.ts, Google sign-in; holdco operators land only when listed there.",
    domains: ["robertcgregory.com", "hskrg.com"],
    envHints: [],
    stores: ["RCG_STAFF_OWNERS (code list)"]
  }
});

// ../outbound/dist/chunk-YOSZBSB5.js
function directivesKey(directives) {
  const one = (d2) => `${d2.kind}{${Object.keys(d2.set).sort().map((k) => `${k}=${JSON.stringify(d2.set[k])}`).join(",")}}`;
  return [...new Set(directives.map(one))].sort().join(";");
}
function assertPreflightCheck(check) {
  var _a, _b, _c, _d, _e;
  const where = `Preflight check ${(check == null ? void 0 : check.id) || "(no id)"}`;
  if (!check || typeof check.id !== "string" || !/^[a-z0-9][a-z0-9.-]*$/.test(check.id)) throw new Error(`${where}: id must be lowercase dotted words.`);
  if (!Number.isInteger(check.version) || check.version < 1) throw new Error(`${where}: version must be a positive integer.`);
  if (!((_a = check.title) == null ? void 0 : _a.trim())) throw new Error(`${where}: needs a title.`);
  if (!((_b = check.howToPass) == null ? void 0 : _b.trim())) throw new Error(`${where}: needs a plain-language howToPass.`);
  if (!((_c = check.manualFix) == null ? void 0 : _c.trim())) throw new Error(`${where}: needs a suggested manualFix.`);
  if (!((_e = (_d = check.appliesTo) == null ? void 0 : _d.kinds) == null ? void 0 : _e.length)) throw new Error(`${where}: appliesTo.kinds is empty.`);
  if (typeof check.run !== "function") throw new Error(`${where}: run is not a function.`);
  if (!Array.isArray(check.ladder) || check.ladder.length !== 3) throw new Error(`${where}: the ladder needs exactly 3 steps.`);
  const keys = check.ladder.map((s, i) => {
    var _a2, _b2;
    if (!((_a2 = s.label) == null ? void 0 : _a2.trim())) throw new Error(`${where}: ladder step ${i + 1} needs a label.`);
    if (!((_b2 = s.directives) == null ? void 0 : _b2.length)) throw new Error(`${where}: ladder step ${i + 1} has no directives.`);
    return directivesKey(s.directives);
  });
  if (new Set(keys).size !== 3) throw new Error(`${where}: the 3 ladder steps must be different.`);
}
function preflightSourceApplies(check, source) {
  const list = check.appliesTo.sources;
  if (!(list == null ? void 0 : list.length)) return true;
  return Boolean(source) && list.includes(String(source));
}
function preflightSourceNotApplicableReason(source, label) {
  const words = label ? label(source) : String(source || "unknown source").replace(/-/g, " ");
  return `Not applicable: ${words}.`;
}
function createPreflightRegistry(checks = [], opts = {}) {
  const byId = /* @__PURE__ */ new Map();
  const scope = (check) => {
    var _a;
    if (!((_a = check.appliesTo.sources) == null ? void 0 : _a.length)) return check;
    if (!opts.sourceOf) throw new Error(`Preflight check ${check.id}: appliesTo.sources needs a registry with sourceOf.`);
    const sourceOf = opts.sourceOf;
    const run = check.run.bind(check);
    return __spreadProps(__spreadValues({}, check), {
      run: (input) => {
        const source = sourceOf(input);
        if (preflightSourceApplies(check, source)) return run(input);
        return { pass: true, notApplicable: true, reason: preflightSourceNotApplicableReason(source, opts.sourceLabel) };
      }
    });
  };
  const registry = {
    register(check) {
      assertPreflightCheck(check);
      if (check.appliesTo.sources && (!check.appliesTo.sources.length || check.appliesTo.sources.some((x) => !/^[a-z0-9][a-z0-9-]*$/.test(String(x))))) {
        throw new Error(`Preflight check ${check.id}: appliesTo.sources must be non-empty lowercase ids.`);
      }
      if (byId.has(check.id)) throw new Error(`Preflight check ${check.id} is already registered.`);
      byId.set(check.id, scope(check));
      return registry;
    },
    get: (id) => byId.get(id),
    all: () => [...byId.values()],
    forTarget(kind, channel) {
      const ch = String(channel || "").toLowerCase();
      return [...byId.values()].filter(
        (c) => {
          var _a;
          return c.appliesTo.kinds.includes(kind) && (!((_a = c.appliesTo.channels) == null ? void 0 : _a.length) || ch && c.appliesTo.channels.includes(ch));
        }
      );
    }
  };
  for (const c of checks) registry.register(c);
  return registry;
}
var K = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var IMAGE_PICKER_HOSTS = ["images.unsplash.com", "plus.unsplash.com", "*.canva.com", "*.r2.dev", "*.public.blob.vercel-storage.com"];
function hostOf(url) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch (e) {
    return "";
  }
}
function hostMatches(host, pattern) {
  const p = pattern.toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  if (!p) return false;
  if (p.startsWith("*.")) return host === p.slice(2) || host.endsWith(p.slice(1));
  return host === p || host === `www.${p}` || `www.${host}` === p;
}
function imageSourceProblem(url, hosts) {
  const u = String(url || "").trim();
  if (!u) return "no image URL";
  if (u.startsWith("/") && !u.startsWith("//")) return "";
  const host = hostOf(u);
  if (!host) return `"${u.slice(0, 80)}" is not a URL`;
  if (!/^https:/i.test(u)) return `${host} is not https`;
  if ([...hosts, ...IMAGE_PICKER_HOSTS].some((h) => hostMatches(host, h))) return "";
  return `${host} is not the brand gallery, the brand's own storage or site, or a picture library`;
}
function markdownPictures(markdown) {
  const out = [];
  const re = /!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
  let m;
  while (m = re.exec(String(markdown || ""))) out.push({ url: m[2], alt: m[1].trim() });
  return out;
}
function htmlPictures(html) {
  var _a, _b, _c;
  const out = [];
  const re = /<img\b[^>]*>/gi;
  let m;
  while (m = re.exec(String(html || ""))) {
    const tag = m[0];
    const src = ((_a = /\ssrc\s*=\s*["']([^"']+)["']/i.exec(tag)) == null ? void 0 : _a[1]) || "";
    const alt = ((_b = /\salt\s*=\s*["']([^"']*)["']/i.exec(tag)) == null ? void 0 : _b[1]) || "";
    const w = (_c = /\swidth\s*=\s*["']?(\d+)/i.exec(tag)) == null ? void 0 : _c[1];
    if (!src || w === "1") continue;
    out.push({ url: src, alt: alt.trim() });
  }
  return out;
}
var escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function setMarkdownPictureAlt(markdown, url, alt) {
  const clean = alt.replace(/[[\]\n]/g, " ").replace(/\s+/g, " ").trim();
  return String(markdown || "").replace(new RegExp(`!\\[[^\\]]*\\]\\((\\s*<?${escapeRe(url)}>?(?:\\s+"[^"]*")?\\s*)\\)`, "g"), (_m, rest) => `![${clean}](${rest})`);
}
function dropMarkdownPicture(markdown, url) {
  return String(markdown || "").replace(new RegExp(`[ \\t]*!\\[[^\\]]*\\]\\(\\s*<?${escapeRe(url)}>?(?:\\s+"[^"]*")?\\s*\\)[ \\t]*\\n?`, "g"), "").replace(/\n{3,}/g, "\n\n");
}
function setHtmlPictureAlt(html, url, alt) {
  const clean = alt.replace(/["<>]/g, "").replace(/\s+/g, " ").trim();
  return String(html || "").replace(/<img\b[^>]*>/gi, (tag) => {
    if (!new RegExp(`\\ssrc\\s*=\\s*["']${escapeRe(url)}["']`, "i").test(tag)) return tag;
    return /\salt\s*=/i.test(tag) ? tag.replace(/\salt\s*=\s*["'][^"']*["']/i, ` alt="${clean}"`) : tag.replace(/<img\b/i, `<img alt="${clean}"`);
  });
}
function dropHtmlPicture(html, url) {
  return String(html || "").replace(/<img\b[^>]*>/gi, (tag) => new RegExp(`\\ssrc\\s*=\\s*["']${escapeRe(url)}["']`, "i").test(tag) ? "" : tag);
}
function altTextFrom(...candidates) {
  for (const c of candidates) {
    const t2 = String(c || "").replace(/[#*_`>[\]()!]/g, " ").replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
    if (t2.length >= 3) return t2.length > 120 ? `${t2.slice(0, 117).replace(/\s+\S*$/, "")}...` : t2;
  }
  return "";
}
var imageDirective = (set) => ({ kind: "image", set });
var IMAGE_DIRECTIVE = {
  addCaption: imageDirective({ addCaption: true }),
  refitAddCaption: imageDirective({ refit: "canvas", addCaption: true }),
  generateAddCaption: imageDirective({ source: "generate", addCaption: true }),
  refitFramed: imageDirective({ refit: "framed" }),
  gallery: imageDirective({ source: "gallery" }),
  generateExact: imageDirective({ source: "generate", exactSize: true }),
  refitCanvas: imageDirective({ refit: "canvas" }),
  galleryExact: imageDirective({ source: "gallery", exactSize: true }),
  galleryReplace: imageDirective({ source: "gallery", replace: "unconfirmed" }),
  generateReplace: imageDirective({ source: "generate", exactSize: true, replace: "unconfirmed" }),
  dropUnconfirmed: imageDirective({ drop: "unconfirmed" })
};
var step = (label, directives, blocker) => ({ label, directives, blocker });
var IMAGE_CAPTION_LADDER = [
  step("Add the caption band to the image (alt text from the nearest heading on a blog or newsletter picture)", [IMAGE_DIRECTIVE.addCaption], "missing-generator-option"),
  step("Refit the image to the canvas, then add the caption", [IMAGE_DIRECTIVE.refitAddCaption], "missing-generator-option"),
  step("Make a new image with the caption", [IMAGE_DIRECTIVE.generateAddCaption], "missing-generator-option")
];
var IMAGE_FRAMED_LADDER = [
  step("Refit to the platform canvas, framed", [IMAGE_DIRECTIVE.refitFramed], "source-material"),
  step("Pick another gallery image", [IMAGE_DIRECTIVE.gallery], "missing-asset"),
  step("Make a new image at the exact channel size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
];
var IMAGE_SIZE_LADDER = [
  step("Refit the media to the channel canvas", [IMAGE_DIRECTIVE.refitCanvas], "source-material"),
  step("Pick another gallery image at the channel size", [IMAGE_DIRECTIVE.galleryExact], "missing-asset"),
  step("Make a new image at the exact size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
];
var IMAGE_GALLERY_LADDER = [
  step("Swap the image for a confirmed pick from the brand gallery", [IMAGE_DIRECTIVE.galleryReplace], "missing-asset"),
  step("Make a new image at the exact size (Staff-made images are confirmed)", [IMAGE_DIRECTIVE.generateReplace], "missing-generator-option"),
  step("Drop the unconfirmed image so a person picks one", [IMAGE_DIRECTIVE.dropUnconfirmed], "missing-asset")
];
var TAG = /\{\{\s*([a-zA-Z0-9_.]+)\s*(?:\|\s*([^{}]*?))?\s*\}\}/g;
function excerpt(text, index, len) {
  return text.slice(Math.max(0, index - 30), index + len + 30).replace(/\s+/g, " ").trim();
}
function renderOutreachFallbacks(text) {
  return String(text || "").replace(TAG, (_m, _k, fallback) => (fallback != null ? fallback : "").trim()).replace(/[ \t]{2,}/g, " ");
}
function splitOutreachFooter(body) {
  const src = String(body || "").replace(/\r/g, "");
  const lines = src.split("\n");
  for (let i = lines.length - 1; i >= 0; i--) {
    if (/^--\s*$/.test(lines[i])) return { core: lines.slice(0, i).join("\n").trimEnd(), footer: lines.slice(i).join("\n") };
  }
  return { core: src.trimEnd(), footer: "" };
}
var CLOSING = /^(best|best regards|best wishes|all the best|regards|kind regards|warm regards|warmly|thanks|thanks again|thank you|many thanks|cheers|peace|sincerely|yours|yours truly|talk soon|take care|take care out there|respectfully|with thanks|gratefully|onward)[,!.]?$/i;
function nameLike(line) {
  const l = line.trim();
  if (!l || l.length > 40 || /[.?!:;,@\d]$/.test(l) || /https?:|@|\d{3}/.test(l)) return false;
  const words = l.replace(/^[-–—]\s*/, "").split(/\s+/);
  return words.length >= 1 && words.length <= 4 && words.every((w) => new RegExp("^\\p{Lu}[\\p{L}'\u2019.-]*$", "u").test(w));
}
function sameName(line, sender) {
  const l = line.trim().replace(/^[-–—]\s*/, "").replace(/[,.]$/, "").toLowerCase();
  const s = sender.trim().toLowerCase();
  if (!l || !s || !/^[\p{L}'’. -]+$/u.test(l)) return false;
  const first = s.split(/\s+/)[0];
  return l === s || l === first || l.length >= 3 && first.startsWith(l) || l.startsWith(`${s} `);
}
function outreachSignerName(fromName, senderCompany) {
  const n = String(fromName || "").trim();
  if (!n || n.includes("@") || /^sender$/i.test(n)) return "";
  if (senderCompany && n.toLowerCase() === String(senderCompany).trim().toLowerCase()) return "";
  return n;
}
function hasOutreachSignOff(body, opts = {}) {
  const lines = splitOutreachFooter(body).core.split("\n").map((l) => l.trim()).filter(Boolean);
  const from = Math.max(0, lines.length - 6);
  for (let i = Math.max(from, 1); i < lines.length; i++) {
    const l = lines[i];
    if (/\{\{\s*sender_name\b/i.test(l) && l.replace(TAG, "").trim().length <= 3) return true;
    if (opts.senderName && l.length <= 40 && !/[.?!:]$/.test(l) && sameName(l, opts.senderName)) return true;
    const prev = lines[i - 1] || "";
    if (CLOSING.test(prev) && nameLike(l)) return true;
    if (new RegExp("^[-\u2013\u2014]\\s*\\p{Lu}", "u").test(l) && nameLike(l)) return true;
  }
  const last = lines.length > 1 ? lines[lines.length - 1] : "";
  return nameLike(last) && last.split(/\s+/).length <= 3 && !CLOSING.test(last);
}
function addOutreachSignOff(body, opts = {}) {
  const name = String(opts.senderName || "").trim();
  const line = opts.template ? name ? `{{sender_name|${name}}}` : "{{sender_name}}" : name;
  if (!line) return null;
  const { core, footer } = splitOutreachFooter(body);
  const signed = `${core}

Best,
${line}`;
  return footer ? `${signed}

${footer}` : signed;
}
var GREETING = "(?:hi|hello|hey|dear|good morning|good afternoon|good evening)";
var FIRST_NAME_TAG = "\\{\\{\\s*first_?name\\s*(?:\\|[^{}]*)?\\}\\}";
function firstLine(body) {
  const lines = String(body || "").replace(/\r/g, "").split("\n");
  const index = lines.findIndex((l) => l.trim());
  return { index, line: index >= 0 ? lines[index].trim() : "", lines };
}
function findPlaceholderOpener(subject, body, opts = {}) {
  const out = [];
  const s = String(subject || "").trim();
  const { line } = firstLine(body);
  if (/^there\s*[,:!\-–—]/i.test(line)) out.push(`The body opens with a bare "${line.slice(0, 24).trim()}": the first-name fallback with no greeting.`);
  else if (new RegExp(`^${GREETING}\\s+[,:!.]`, "i").test(line) || /^dear\s*[,:]/i.test(line)) out.push(`The greeting has no name ("${line.slice(0, 24).trim()}").`);
  else if (new RegExp(`^${GREETING}\\s+(?:first[_ ]?name|fname|name|friend|sir\\/madam|sir or madam|\\[[^\\]]*\\]|<[^>]*>)\\s*[,:!.]?\\s*$`, "i").test(line)) out.push(`The greeting is a placeholder ("${line.slice(0, 30).trim()}").`);
  else if (opts.requireFirstName && new RegExp(`^${GREETING}\\s+there\\b`, "i").test(line)) out.push(`The greeting is "${line.slice(0, 20).trim()}" but this brand greets by first name or with no name at all.`);
  if (/^there\s*[,:!\-–—]/i.test(s)) out.push(`The subject starts with the first-name fallback ("${s.slice(0, 40)}").`);
  else if (/^[,:\-–—]/.test(s)) out.push(`The subject starts with punctuation where a name was expected ("${s.slice(0, 40)}").`);
  return out;
}
function repairPlaceholderOpener(subject, body, opts = {}) {
  let s = String(subject || "");
  const lead = new RegExp(`^\\s*(?:there|${FIRST_NAME_TAG})\\s*[,:!\\-\u2013\u2014]+\\s*`, "i");
  if (lead.test(s) || /^\s*[,:\-–—]+\s*/.test(s)) {
    s = s.replace(lead, "").replace(/^\s*[,:\-–—]+\s*/, "");
    s = s.charAt(0).toUpperCase() + s.slice(1);
  }
  const { index, line, lines } = firstLine(body);
  if (index < 0) return { subject: s, body };
  let next = line;
  const plain = opts.requireFirstName ? "Hello," : "Hi there,";
  if (new RegExp(`^${FIRST_NAME_TAG}\\s*[,:!\\-\u2013\u2014]`, "i").test(line)) next = `Hi ${line}`;
  else if (/^there\s*[,:!\-–—]/i.test(line)) next = line.replace(/^there\s*[,:!\-–—]+\s*/i, `${plain} `).trim();
  else if (new RegExp(`^${GREETING}\\s+[,:!.]`, "i").test(line) || /^dear\s*[,:]/i.test(line)) next = line.replace(new RegExp(`^(?:${GREETING})\\s*[,:!.]+\\s*`, "i"), `${plain} `).trim();
  else if (new RegExp(`^${GREETING}\\s+(?:first[_ ]?name|fname|name|friend|sir\\/madam|sir or madam|\\[[^\\]]*\\]|<[^>]*>)\\s*[,:!.]?\\s*$`, "i").test(line)) next = plain;
  else if (opts.requireFirstName && new RegExp(`^${GREETING}\\s+there\\b`, "i").test(line)) next = line.replace(new RegExp(`^${GREETING}\\s+there\\b\\s*[,:!.]?\\s*`, "i"), "Hello, ").trim();
  if (next === line) return { subject: s, body };
  const copy = [...lines];
  const m = /^((?:Hi there|Hello),)\s+(\S.*)$/.exec(next);
  copy.splice(index, 1, ...m ? [m[1], "", m[2].charAt(0).toUpperCase() + m[2].slice(1)] : [next]);
  return { subject: s, body: copy.join("\n") };
}
var OUTREACH_PLACEHOLDER_PHRASES = ["our shop line", "your company name", "company name here", "your name here", "lorem ipsum"];
var PHONE_KEY = /phone|mobile|cell|sms|tel$|_tel|number/i;
function findPlaceholderValues(text) {
  var _a;
  const src = String(text || "");
  const hits = [];
  const add = (term, from, index, len) => {
    if (!hits.some((h) => h.term === term)) hits.push({ term, excerpt: excerpt(from, index, len) });
  };
  for (const m of src.matchAll(TAG)) {
    const digits = (m[2] || "").replace(/\D/g, "").length;
    if (PHONE_KEY.test(m[1]) && digits < 7) add(m[0], src, (_a = m.index) != null ? _a : 0, m[0].length);
  }
  const shown = src.replace(TAG, (_m, _k, fallback) => (fallback != null ? fallback : "").trim());
  for (const p of OUTREACH_PLACEHOLDER_PHRASES) {
    const at = shown.toLowerCase().indexOf(p);
    if (at >= 0) add(p, shown, at, p.length);
  }
  const patterns = [
    ["your's", /\byour['’]s\b/i],
    ["empty brackets", /\[\s*\](?!\()|\(\s*\)|\{\s*\}/],
    ["bracket placeholder", /\[[^\]\n]{1,40}\](?!\()|<\s*(?:first|last|full|company|your|name|insert)[^>\n]{0,30}>/i],
    ["undefined", new RegExp("\\bundefined\\b|\\bNaN\\b|(?<![\\w-])null(?![\\w-])")],
    ["dangling 's", /(?:^|\s)['’]s\b/]
  ];
  for (const [term, re] of patterns) {
    const m = re.exec(shown);
    if (m) add(term, shown, m.index, m[0].length);
  }
  return hits;
}
function repairPlaceholderValues(text) {
  return String(text || "").replace(/(\{\{\s*[a-zA-Z0-9_.]+\s*\|\s*)(your)(\s*\}\}['’]s)/gi, (_m, a, y, b) => `${a}${y} team${b}`).replace(/\b([Yy])our['’]s\b/g, "$1our").replace(/^(\s*(?:hi|hello|hey|dear)\s+)(?:\[\s*(?:first[ _]?name|name|fname)\s*\]|<\s*(?:first[ _]?name|name|fname)\s*>)/gim, "$1{{first_name|there}}").replace(/[ \t]*(?:\[\s*\](?!\()|\(\s*\))/g, "").replace(/[ \t]{2,}/g, " ");
}
var OUTREACH_SUBJECT_MAX = 78;
function shortenOutreachSubject(subject, max = OUTREACH_SUBJECT_MAX) {
  var _a;
  let s = String(subject || "").trim();
  for (let guard = 0; guard < 6 && renderOutreachFallbacks(s).trim().length > max; guard++) {
    let cut2 = -1;
    for (const m of s.matchAll(/\s+[\/|\-–—]\s+|[:,]\s+/g)) {
      const before = s.slice(0, m.index);
      if ((before.match(/\{\{/g) || []).length === (before.match(/\}\}/g) || []).length) cut2 = (_a = m.index) != null ? _a : -1;
    }
    if (cut2 < 12) return null;
    s = s.slice(0, cut2).trim();
  }
  return renderOutreachFallbacks(s).trim().length > max ? null : s;
}
var TRACKING = /\b(?:saw|noticed|see|seen|can see|looks like|know)\s+(?:that\s+)?you(?:['’]ve|\s+have|\s+had)?\s+(?:already\s+)?(?:checked|opened|read|clicked|viewed|looked\s+(?:at|over)|went\s+through|visited|peeked)\b/i;
function findTrackingClaims(text) {
  const src = String(text || "");
  const m = TRACKING.exec(src);
  return m ? [{ term: m[0], excerpt: excerpt(src, m.index, m[0].length) }] : [];
}
var ORG_LABELS = /* @__PURE__ */ new Set(["pto", "pta", "ptsa", "ptso", "llc", "inc", "corp", "ltd"]);
var DOUBLE_OK = /* @__PURE__ */ new Set(["that", "had", "very", "so", "no", "yes", "bye", "ha", "knock", "please", "really", "now", "blah", "is"]);
var WORD = /[\p{L}\p{N}][\p{L}\p{N}'’&]*/gu;
var ORG_TAG = /(\{\{\s*(?:company|organization|organisation|org|school|group)[a-z_]*\s*(?:\|[^{}]*)?\}\}(?:['’]s)?)([ \t]+)(PTO|PTA|PTSA|PTSO|LLC|Inc\.?|Corp\.?|Ltd\.?)(?![\p{L}\p{N}])/giu;
function wordKey(w) {
  return w.toLowerCase().replace(/['’]s$/, "");
}
function doubledPairs(line) {
  var _a, _b, _c, _d;
  const out = [];
  const words = [...line.matchAll(WORD)];
  for (let i = 1; i < words.length; i++) {
    const a = words[i - 1];
    const b = words[i];
    const between = line.slice(((_a = a.index) != null ? _a : 0) + a[0].length, (_b = b.index) != null ? _b : 0);
    if (!/^[ \t]+$/.test(between)) continue;
    const ka = wordKey(a[0]);
    const kb = wordKey(b[0]);
    if (ka.length < 2 || /^\d+$/.test(ka)) continue;
    const same = ka === kb && !DOUBLE_OK.has(ka);
    const labels = ORG_LABELS.has(ka) && ORG_LABELS.has(kb);
    if (same || labels) out.push({ index: (_c = a.index) != null ? _c : 0, end: ((_d = b.index) != null ? _d : 0) + b[0].length, first: a[0], second: b[0] });
  }
  return out;
}
function findDoubledWords(text) {
  var _a;
  const src = String(text || "");
  const hits = [];
  let offset = 0;
  for (const line of src.split("\n")) {
    for (const p of doubledPairs(line.replace(TAG, (m) => " ".repeat(m.length)))) hits.push({ term: `${p.first} ${p.second}`, excerpt: excerpt(src, offset + p.index, p.end - p.index) });
    offset += line.length + 1;
  }
  for (const m of src.matchAll(ORG_TAG)) hits.push({ term: `${m[1]} ${m[3]}`, excerpt: excerpt(src, (_a = m.index) != null ? _a : 0, m[0].length) });
  return hits;
}
function repairDoubledWords(text) {
  return String(text || "").split("\n").map((line) => {
    let out = line;
    for (let guard = 0; guard < 20; guard++) {
      const masked = out.replace(TAG, (m) => " ".repeat(m.length));
      const p = doubledPairs(masked)[0];
      if (!p) break;
      const firstEnd = p.index + p.first.length;
      out = out.slice(0, firstEnd) + out.slice(p.end);
    }
    return out;
  }).join("\n").replace(ORG_TAG, "$1");
}
function readableWritingText(text) {
  return String(text || "").replace(/<[^>]*>/g, " ").replace(/\bhttps?:\/\/[^\s<>"')\]]+/gi, " ").replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, " ").replace(/\{\{[^}]*\}\}/g, " ");
}
var BAN_EDGE = "[^\\p{L}\\p{N}]";
function banRegExp(p, global) {
  const flags = `${global ? "g" : ""}${/i/.test(p.flags || "") ? "i" : ""}u`;
  return new RegExp(`(^|${BAN_EDGE})(?:${p.source})(?=$|${BAN_EDGE})`, flags);
}
function writingBanFromPatterns(patterns) {
  const list = (patterns || []).filter((p) => p && p.term && p.source);
  const marketingBan = (text) => {
    const t2 = readableWritingText(text);
    const hits = [];
    const seen = /* @__PURE__ */ new Set();
    for (const p of list) {
      if (seen.has(p.term)) continue;
      const m = banRegExp(p, false).exec(t2);
      if (!m) continue;
      seen.add(p.term);
      const at = m.index + m[1].length;
      hits.push({ term: p.term, excerpt: t2.slice(Math.max(0, at - 30), at + m[0].length - m[1].length + 30).replace(/\s+/g, " ").trim() });
    }
    return hits;
  };
  const SKIP = /(<[^>]*>|\bhttps?:\/\/[^\s<>"')\]]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\{\{[^}]*\}\})/gi;
  const marketingBanRewrite = (text) => {
    const reword = list.filter((p) => typeof p.replace === "string");
    if (!reword.length) return String(text || "");
    return String(text || "").split(SKIP).map((part, i) => {
      if (i % 2) return part;
      let out = part;
      for (const p of reword) {
        const inner = new RegExp(`^(?:${p.source})$`, /i/.test(p.flags || "") ? "iu" : "u");
        out = out.replace(banRegExp(p, true), (whole, lead) => lead + whole.slice(lead.length).replace(inner, p.replace));
      }
      return out;
    }).join("").replace(/[ \t]{2,}/g, " ");
  };
  return { marketingBan, marketingBanRewrite };
}
var ESC = /[.*+?^${}()|[\]\\]/g;
function textOf(d2) {
  return [d2.subject, d2.body].filter(Boolean).join("\n");
}
function norm(s) {
  return String(s || "").replace(/\s+/g, " ").trim().toLowerCase();
}
function excerptAround(text, index, len) {
  const start = Math.max(0, index - 30);
  return text.slice(start, index + len + 30).replace(/\s+/g, " ").trim();
}
function findWritingTermHits(text, terms) {
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of terms || []) {
    const term = String(raw || "").trim();
    if (term.length < 3 || seen.has(term.toLowerCase())) continue;
    const re = new RegExp(`(^|[^\\p{L}\\p{N}-])(${term.replace(ESC, "\\$&").replace(/\s+/g, "\\s+")})(?=$|[^\\p{L}\\p{N}-])`, "iu");
    const m = re.exec(text);
    if (m) {
      seen.add(term.toLowerCase());
      hits.push({ term, excerpt: excerptAround(text, m.index + m[1].length, m[2].length) });
    }
  }
  return hits;
}
function voiceDontTerms(donts) {
  const out = [];
  for (const d2 of donts || []) {
    for (const m of String(d2 || "").matchAll(/["“”']([^"“”']{3,40})["“”']/g)) out.push(m[1].trim());
  }
  return [...new Set(out)];
}
var PLURAL = /\b(we|we're|we've|we'll|we'd|our|ours|ourselves|us)\b/gi;
var URLISH = /\]\([^)]*\)|https?:\/\/[^\s<>"')\]]+|\b[\w.-]+@[\w.-]+\.[a-z]{2,}\b/gi;
function maskUrls(text) {
  return String(text || "").replace(URLISH, (m) => " ".repeat(m.length));
}
function findFirstPersonPlural(text) {
  var _a;
  const hits = [];
  const src = String(text || "");
  for (const m of maskUrls(src).matchAll(PLURAL)) {
    if (m[0] === "US") continue;
    hits.push({ term: m[0], excerpt: excerptAround(src, (_a = m.index) != null ? _a : 0, m[0].length) });
  }
  return hits;
}
var SINGULAR = {
  "we're": "I'm",
  "we've": "I've",
  "we'll": "I'll",
  "we'd": "I'd",
  "we are": "I am",
  "we were": "I was",
  we: "I",
  our: "my",
  ours: "mine",
  ourselves: "myself",
  us: "me"
};
function toFirstPersonSingular(text) {
  var _a;
  const src = String(text || "");
  const parts = [];
  let last = 0;
  for (const m of src.matchAll(URLISH)) {
    parts.push(singularOf(src.slice(last, m.index)), m[0]);
    last = ((_a = m.index) != null ? _a : 0) + m[0].length;
  }
  parts.push(singularOf(src.slice(last)));
  return parts.join("");
}
function singularOf(text) {
  return String(text || "").replace(/\b(we are|we were|we're|we've|we'll|we'd|we|ourselves|ours|our|us)\b/gi, (word, _g, offset, all) => {
    var _a;
    if (word === "US") return word;
    const lower = word.toLowerCase().replace(/\s+/g, " ");
    const next = (_a = SINGULAR[lower]) != null ? _a : word;
    const startOfSentence = offset === 0 || /[.!?]\s*$|\n\s*$/.test(all.slice(Math.max(0, offset - 3), offset));
    if (next.startsWith("I")) return next;
    return startOfSentence || word[0] === word[0].toUpperCase() ? next[0].toUpperCase() + next.slice(1) : next;
  });
}
var DASH = /\s*[–—]\s*/g;
function replaceWritingDashes(text) {
  return String(text || "").replace(DASH, ", ");
}
function findUnresolvedMergeTags(text) {
  return [...new Set([...String(text || "").matchAll(/\{\{\s*[^{}]{1,60}\s*\}\}|\{[a-z_]{2,40}\}/gi)].map((m) => m[0]))];
}
function fillMergeTagFallbacks(text) {
  return String(text || "").replace(/\{\{\s*[a-z_.]+\s*\|\s*([^{}]*?)\s*\}\}/gi, "$1").replace(/\{\{\s*[^{}]{1,60}\s*\}\}|\{[a-z_]{2,40}\}/gi, "").replace(/[ \t]{2,}/g, " ").replace(/ ([,.!?])/g, "$1");
}
function dropSentences(text, match) {
  return String(text || "").split("\n").map((line) => {
    if (!line.trim()) return line;
    const parts = line.split(new RegExp("(?<=[.!?])\\s+"));
    const kept = parts.filter((p) => !match(p));
    return kept.length === parts.length ? line : kept.join(" ");
  }).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
function writingLinks(draft) {
  const out = /* @__PURE__ */ new Set();
  for (const m of String(draft.body || "").matchAll(/https?:\/\/[^\s<>"')\]]+/gi)) out.add(m[0].replace(/[.,;:!?]+$/, ""));
  for (const m of String(draft.html || "").matchAll(/href\s*=\s*"(https?:\/\/[^"]+)"/gi)) out.add(m[1]);
  return [...out];
}
function isGoneLink(status) {
  return status === 404 || status === 410;
}
function writingLinkWarnings(input) {
  var _a;
  const linked = new Set(writingLinks(input.draft));
  return (((_a = input.facts) == null ? void 0 : _a.brokenLinks) || []).filter((b) => linked.has(b.url) && !isGoneLink(b.status));
}
var d = (kind, set) => ({ kind, set });
var step2 = (label, directives, blocker) => ({ label, directives, blocker });
var WRITING_DIRECTIVE = {
  footer: d("email", { repair: "footer" }),
  headers: d("email", { repair: "unsubscribe-headers" }),
  rebuild: d("email", { repair: "rebuild-footer" }),
  refreshSettings: d("email", { refresh: "settings" }),
  refreshSender: d("email", { refresh: "sender" }),
  senderCompany: d("email", { senderFallback: "company" }),
  refreshSuppression: d("publish", { refresh: "suppression" }),
  skipRecipient: d("publish", { skipRecipient: true }),
  stopRecipient: d("publish", { stopRecipient: true }),
  holdSettings: d("publish", { hold: "settings" }),
  unlink: d("link", { repair: "unlink-gone" }),
  rewrite: (target) => d("text", { repair: "rewrite", target }),
  regenerate: d("text", { repair: "regenerate", strict: true }),
  drop: (target) => d("text", { repair: "drop-sentences", target }),
  dashes: d("text", { repair: "dashes" }),
  firstPerson: d("text", { repair: "first-person-singular" }),
  mergeFallbacks: d("text", { repair: "merge-fallbacks" }),
  opener: d("text", { repair: "opener" }),
  placeholderValues: d("text", { repair: "placeholder-values" }),
  doubledWords: d("text", { repair: "doubled-words" }),
  signOff: d("text", { repair: "sign-off" }),
  subjectLength: d("text", { repair: "subject-length" })
};
var pass2 = (reason = "Passed.") => ({ pass: true, reason });
function writingPreflightChecks(scope) {
  const appliesTo2 = __spreadValues({ kinds: scope.kinds }, scope.channels ? { channels: scope.channels } : {});
  return [
    {
      id: "writing.suppression",
      version: 1,
      title: "Recipient not suppressed",
      appliesTo: appliesTo2,
      run(i) {
        const r = i.recipient;
        if (!r) return { pass: true, skipped: true, reason: "No recipient at this stage." };
        if (r.suppressed) {
          const why = typeof r.suppressed === "string" ? r.suppressed : "suppressed";
          return { pass: false, measured: why, limit: "not suppressed", reason: `${r.email} is on the suppression list (${why}).`, blocker: "channel-or-brand-rule" };
        }
        if (r.consentRefusal) return { pass: false, measured: "no consent", limit: "consent on file", reason: `${r.email}: ${r.consentRefusal}`, blocker: "channel-or-brand-rule" };
        return pass2();
      },
      howToPass: "The recipient is not unsubscribed, bounced, complained or CRM-blocked, and has the consent basis this list needs.",
      manualFix: "Do not mail this address. If the suppression is wrong, the person has to opt in again.",
      ladder: [
        step2("Re-read the suppression list and CRM before deciding", [WRITING_DIRECTIVE.refreshSuppression], "channel-or-brand-rule"),
        step2("Skip this recipient and move on", [WRITING_DIRECTIVE.skipRecipient], "channel-or-brand-rule"),
        step2("Stop this recipient's sequence", [WRITING_DIRECTIVE.stopRecipient], "channel-or-brand-rule")
      ]
    },
    {
      id: "writing.unsubscribe",
      version: 1,
      title: "Unsubscribe link and header",
      appliesTo: appliesTo2,
      run(i) {
        var _a, _b;
        if (!((_a = i.compliance) == null ? void 0 : _a.requireFooter)) return pass2("Added at send.");
        const url = String(i.compliance.unsubscribeUrl || "").trim();
        if (!url) return { pass: false, measured: "none", limit: "a signed unsubscribe link", reason: "There is no unsubscribe link for this message (the unsubscribe secret is missing).", blocker: "missing-asset" };
        const inBody = i.draft.body.includes(url) || (i.draft.html || "").includes(url);
        const header = ((_b = Object.entries(i.draft.headers || {}).find(([k]) => k.toLowerCase() === "list-unsubscribe")) == null ? void 0 : _b[1]) || "";
        const missing = [!inBody && "the link in the body", !header.includes(url) && "the List-Unsubscribe header"].filter(Boolean);
        if (!missing.length) return pass2();
        return { pass: false, measured: `missing ${missing.join(" and ")}`, limit: "link in body and List-Unsubscribe header", reason: `The message is missing ${missing.join(" and ")}.`, blocker: "unknown" };
      },
      howToPass: "The body (or html) shows the signed unsubscribe link and the message carries List-Unsubscribe and List-Unsubscribe-Post (one-click).",
      manualFix: "Set the unsubscribe secret on the deploy, then send again; the desk adds the link and headers.",
      ladder: [
        step2("Append the compliance footer and the List-Unsubscribe headers in code", [WRITING_DIRECTIVE.footer, WRITING_DIRECTIVE.headers], "missing-asset"),
        step2("Rebuild the footer and headers (replace any old footer)", [WRITING_DIRECTIVE.rebuild], "missing-asset"),
        step2("Reload the unsubscribe link and settings, then rebuild", [WRITING_DIRECTIVE.refreshSettings, WRITING_DIRECTIVE.rebuild], "missing-asset")
      ]
    },
    {
      id: "writing.postal-address",
      version: 1,
      title: "Postal address in the footer",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        if (!((_a = i.compliance) == null ? void 0 : _a.requireFooter)) return pass2("Added at send.");
        const address = String(i.compliance.postalAddress || "").trim();
        if (!address) return { pass: false, measured: "none", limit: "a postal address", reason: "The workspace has no postal address, so the footer cannot carry one.", blocker: "missing-asset" };
        if (norm(i.draft.body).includes(norm(address)) || norm(i.draft.html || "").includes(norm(address))) return pass2();
        return { pass: false, measured: "not in the message", limit: address, reason: "The postal address is not in the message footer.", blocker: "unknown" };
      },
      howToPass: "The footer shows the sender's physical postal address (CAN-SPAM and CASL).",
      manualFix: "Enter the postal address in the desk settings, then send again.",
      ladder: [
        step2("Append the compliance footer in code", [WRITING_DIRECTIVE.footer], "missing-asset"),
        step2("Reload the postal address from the workspace settings", [WRITING_DIRECTIVE.refreshSettings], "missing-asset"),
        step2("Hold the send until the settings have a postal address", [WRITING_DIRECTIVE.holdSettings], "missing-asset")
      ]
    },
    {
      id: "writing.sender-name",
      version: 1,
      title: "Sender name",
      appliesTo: appliesTo2,
      run(i) {
        var _a, _b;
        const from = String(i.draft.fromName || ((_a = i.compliance) == null ? void 0 : _a.senderName) || "").trim();
        if (!from) return { pass: false, measured: "none", limit: "a person or brand name", reason: "The message has no sender name.", blocker: "missing-asset" };
        if (from.includes("@")) return { pass: false, measured: "an email address", limit: "a name, not an address", reason: "The sender name is an email address.", blocker: "missing-asset" };
        if (((_b = i.compliance) == null ? void 0 : _b.requireFooter) && !String(i.compliance.senderCompany || "").trim()) {
          return { pass: false, measured: "no company", limit: "sender company", reason: "The footer has no sender company name.", blocker: "missing-asset" };
        }
        return pass2();
      },
      howToPass: "The From name is a real person or brand name (not an email address), and the footer names the sending company.",
      manualFix: "Set the mailbox From name and the sender company in the desk settings.",
      ladder: [
        step2("Use the mailbox's From name", [WRITING_DIRECTIVE.refreshSender], "missing-asset"),
        step2("Use the brand's sender company as the From name", [WRITING_DIRECTIVE.senderCompany], "missing-asset"),
        step2("Hold the send until the settings have a sender", [WRITING_DIRECTIVE.holdSettings, WRITING_DIRECTIVE.refreshSender], "missing-asset")
      ]
    },
    {
      id: "writing.links",
      version: 1,
      title: "No gone links",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        const broken = (_a = i.facts) == null ? void 0 : _a.brokenLinks;
        if (!broken) return { pass: true, skipped: true, reason: "Links were not probed at this stage." };
        const linked = new Set(writingLinks(i.draft));
        const gone = broken.filter((b) => linked.has(b.url) && isGoneLink(b.status));
        if (!gone.length) {
          const warn = writingLinkWarnings(i);
          return { pass: true, measured: 0, limit: 0, reason: warn.length ? `No link is gone. ${warn.length} did not answer this time (warning only).` : "Every link answered." };
        }
        return {
          pass: false,
          measured: gone.length,
          limit: 0,
          reason: `${gone.length} link${gone.length === 1 ? " is" : "s are"} gone (404 or 410): ${gone.slice(0, 4).map((b) => `${b.url} (${b.status})`).join(", ")}.`,
          blocker: "source-material"
        };
      },
      howToPass: "No link answers 404 or 410 (the page is gone). A 5xx, a timeout or an unreachable host does not fail the check; it is a warning.",
      manualFix: "Replace each gone link with a live page, or remove it and keep the words.",
      ladder: [
        step2("Unlink the gone (404 or 410) links in code (keep the words)", [WRITING_DIRECTIVE.unlink], "source-material"),
        step2("Targeted rewrite of the sentences with gone links", [WRITING_DIRECTIVE.rewrite("links")], "source-material"),
        step2("Drop the sentences that carry a gone link", [WRITING_DIRECTIVE.drop("links")], "source-material")
      ]
    },
    {
      id: "writing.banned-terms",
      version: 1,
      title: "Brand kit banned terms and voice",
      appliesTo: appliesTo2,
      run(i) {
        var _a, _b, _c;
        const hits = findWritingTermHits(textOf(i.draft), (_a = i.brand) == null ? void 0 : _a.bannedTerms);
        if (!hits.length) return pass2(((_c = (_b = i.brand) == null ? void 0 : _b.bannedTerms) == null ? void 0 : _c.length) ? "No banned term." : "No banned terms for this brand.");
        return {
          pass: false,
          measured: hits.map((h) => h.term).join(", "),
          limit: "none",
          reason: `Banned term${hits.length > 1 ? "s" : ""} from the brand kit: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "No word or phrase on the brand kit's banned list, its quoted voice don'ts, or the house banned phrases appears in the subject or body.",
      manualFix: "Rewrite the sentence without the term.",
      ladder: [
        step2("Drop the sentences that use a banned term (code)", [WRITING_DIRECTIVE.drop("banned-terms")], "source-material"),
        step2("Targeted rewrite of those sentences without the terms", [WRITING_DIRECTIVE.rewrite("banned-terms")], "source-material"),
        step2("Regenerate the copy with the banned list as a hard rule", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    },
    {
      id: "writing.dashes",
      version: 1,
      title: "No em or en dashes",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        if (((_a = i.brand) == null ? void 0 : _a.dashes) === false) return pass2("Not a rule here.");
        const n = (textOf(i.draft).match(/[–—]/g) || []).length;
        return n ? { pass: false, measured: n, limit: 0, reason: `${n} em or en dash${n === 1 ? "" : "es"} in the copy (house voice rule).`, blocker: "source-material" } : pass2();
      },
      howToPass: "The subject and body have no em (\u2014) or en (\u2013) dashes.",
      manualFix: "Use a comma or a period instead.",
      ladder: [
        step2("Replace the dashes with commas in code", [WRITING_DIRECTIVE.dashes], "source-material"),
        step2("Targeted rewrite of the sentences with dashes", [WRITING_DIRECTIVE.rewrite("dashes")], "source-material"),
        step2("Drop the sentences that still have dashes", [WRITING_DIRECTIVE.drop("dashes")], "source-material")
      ]
    },
    {
      id: "writing.marketing-ban",
      version: 1,
      title: "Banned names (marketing ban)",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        if (!((_a = i.brand) == null ? void 0 : _a.marketingBan)) return pass2("No ban list for this brand.");
        const hits = i.brand.marketingBan([textOf(i.draft), i.draft.html || ""].join("\n"));
        if (!hits.length) return pass2();
        return {
          pass: false,
          measured: hits.map((h) => h.term).join(", "),
          limit: "none",
          reason: `Banned name${hits.length > 1 ? "s" : ""} in the copy: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "No name on the brand's banned-name list (the brand supplies it as marketingBan; the failure reason names each hit) appears anywhere in the subject, body or links.",
      manualFix: "Rewrite the sentence without the name.",
      ladder: [
        step2("Reword the banned wording in code where the brand has a rewording, else drop those sentences (code)", [WRITING_DIRECTIVE.drop("marketing-ban")], "source-material"),
        step2("Targeted rewrite avoiding the banned names", [WRITING_DIRECTIVE.rewrite("marketing-ban")], "source-material"),
        step2("Regenerate the copy with the ban list as a hard rule", [WRITING_DIRECTIVE.regenerate, WRITING_DIRECTIVE.drop("marketing-ban")], "source-material")
      ]
    },
    {
      id: "writing.merge-tags",
      version: 1,
      title: "No unfilled merge tags",
      appliesTo: appliesTo2,
      run(i) {
        if (i.stage !== "send") return pass2("Tags are filled at send.");
        const tags = findUnresolvedMergeTags(textOf(i.draft));
        return tags.length ? { pass: false, measured: tags.join(", "), limit: "none", reason: `Unfilled merge tag${tags.length > 1 ? "s" : ""}: ${tags.join(", ")}.`, blocker: "source-material" } : pass2();
      },
      howToPass: "Every {{tag}} is filled (or has a fallback) before the message is sent.",
      manualFix: "Give the tag a fallback ({{first_name|there}}) or fill the field on the contact.",
      ladder: [
        step2("Use each tag fallback, remove bare tags (code)", [WRITING_DIRECTIVE.mergeFallbacks], "source-material"),
        step2("Targeted rewrite of the sentences with tags", [WRITING_DIRECTIVE.rewrite("merge-tags")], "source-material"),
        step2("Drop the sentences that still have tags", [WRITING_DIRECTIVE.drop("merge-tags")], "source-material")
      ]
    },
    {
      id: "writing.first-person-singular",
      version: 1,
      title: "First person singular (I, never we/our/us)",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        if (((_a = i.brand) == null ? void 0 : _a.voice) !== "i") return pass2("Not a rule here.");
        const hits = findFirstPersonPlural(textOf(i.draft));
        if (!hits.length) return pass2();
        return {
          pass: false,
          measured: [...new Set(hits.map((h) => h.term.toLowerCase()))].join(", "),
          limit: "I, my, me",
          reason: `The copy says ${hits.slice(0, 3).map((h) => `"${h.excerpt}"`).join("; ")}. It must be first person singular.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "Copy is first person singular: I, my, me. Never we, our, ours, ourselves or us.",
      manualFix: "Rewrite each we/our/us as I/my/me.",
      ladder: [
        step2("Rewrite we/our/us as I/my/me in code", [WRITING_DIRECTIVE.firstPerson], "source-material"),
        step2("Targeted rewrite of those sentences in first person singular", [WRITING_DIRECTIVE.rewrite("voice")], "source-material"),
        step2("Drop the sentences that still say we, our or us", [WRITING_DIRECTIVE.drop("voice")], "source-material")
      ]
    }
  ];
}
function shownText(i, text) {
  return i.stage === "send" ? String(text || "") : renderOutreachFallbacks(text);
}
function hitList(hits) {
  return hits.slice(0, 4).map((h) => `${h.term} ("${h.excerpt}")`).join("; ");
}
function filledMessage(d2) {
  return !/\{\{[^{}]*\}\}/.test(`${d2.subject}
${d2.body}`);
}
function outreachCopyChecks(scope) {
  const appliesTo2 = __spreadValues({ kinds: scope.kinds }, scope.channels ? { channels: scope.channels } : {});
  return [
    {
      id: "writing.placeholder-opener",
      version: 1,
      title: "Opens like a person wrote it",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        const problems = findPlaceholderOpener(shownText(i, i.draft.subject), shownText(i, i.draft.body), { requireFirstName: i.stage === "send" && Boolean((_a = i.brand) == null ? void 0 : _a.requireFirstName) });
        if (!problems.length) return pass2();
        return { pass: false, measured: problems.length, limit: 0, reason: `${problems.join(" ")}${i.stage === "send" ? "" : " This is how it reads for a contact with no first name."}`, blocker: "source-material" };
      },
      howToPass: 'With no first name on the contact, the body still opens with a full greeting ("Hi there," or "Hello,"), never a bare "there,", and the subject does not start with the name tag or its fallback.',
      manualFix: 'Start the body with "Hi {{first_name|there}}," and take the name tag off the front of the subject.',
      ladder: [
        step2("Put a greeting in front of the bare fallback and take it off the front of the subject (code)", [WRITING_DIRECTIVE.opener], "source-material"),
        step2("Targeted rewrite of the greeting and the subject", [WRITING_DIRECTIVE.rewrite("opener")], "source-material"),
        step2("Regenerate the copy with an opener that needs no name", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    },
    {
      id: "writing.placeholder-values",
      version: 1,
      title: "No placeholder where a value belongs",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        const src = i.stage === "send" ? splitOutreachFooter(i.draft.body).core : i.draft.body;
        const hits = findPlaceholderValues(`${i.draft.subject}
${src}`);
        if (!hits.length) return pass2();
        return { pass: false, measured: hits.map((h) => h.term).join(", "), limit: "none", reason: `A placeholder shows where a value belongs: ${hitList(hits)}.`, blocker: "source-material" };
      },
      howToPass: `Nothing reads as a blank: no fallback phrase standing in for a value ("text me at our shop line"), no "your's", no empty or [bracketed] placeholders, no leftover code words, and a phone tag has a real number as its fallback.`,
      manualFix: "Fill the field (for example the sender phone) or rewrite the sentence so it does not need the value.",
      ladder: [
        step2(`Fix "your's", a bracketed name in the greeting and empty brackets (code)`, [WRITING_DIRECTIVE.placeholderValues], "missing-asset"),
        step2("Targeted rewrite of the sentences so they do not need the missing value", [WRITING_DIRECTIVE.rewrite("placeholder-values")], "missing-asset"),
        step2("Drop the sentences that carry a placeholder (code)", [WRITING_DIRECTIVE.drop("placeholder-values")], "missing-asset")
      ]
    },
    {
      id: "writing.tracking-claim",
      version: 1,
      title: 'No "saw you opened" claims',
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        const hits = findTrackingClaims(`${i.draft.subject}
${i.draft.body}`);
        if (!hits.length) return pass2();
        return { pass: false, measured: hits[0].term, limit: "none", reason: `The copy tells the reader we watched them: "${hits[0].excerpt}". Opens are not reliable and it reads as surveillance.`, blocker: "channel-or-brand-rule" };
      },
      howToPass: "The copy never says we saw the reader open, read, check or click a message.",
      manualFix: 'Delete the sentence, or say "Following up on my last note" instead.',
      ladder: [
        step2("Drop the sentence that claims an open or click (code)", [WRITING_DIRECTIVE.drop("tracking-claim")], "source-material"),
        step2("Targeted rewrite of that sentence as a plain follow-up", [WRITING_DIRECTIVE.rewrite("tracking-claim")], "source-material"),
        step2("Regenerate the copy with no tracking claim", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    },
    {
      id: "writing.doubled-words",
      version: 1,
      title: "No doubled words",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        const src = i.stage === "send" ? splitOutreachFooter(i.draft.body).core : i.draft.body;
        const hits = [...findDoubledWords(i.draft.subject), ...findDoubledWords(src)];
        if (!hits.length) return pass2();
        return { pass: false, measured: hits.map((h) => h.term).join(", "), limit: "none", reason: `A word or organization label is doubled: ${hitList(hits)}.`, blocker: "source-material" };
      },
      howToPass: 'No word is said twice in a row ("PTO PTO", "the the"), and no label such as PTO, PTA or LLC follows the company tag (the company name may already end in it).',
      manualFix: "Remove the repeated word, or the label after {{company}}.",
      ladder: [
        step2("Remove the repeated word or the label after the company tag (code)", [WRITING_DIRECTIVE.doubledWords], "source-material"),
        step2("Targeted rewrite of the line with the repeat", [WRITING_DIRECTIVE.rewrite("doubled-words")], "source-material"),
        step2("Regenerate the copy with the company name used exactly as given", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    },
    {
      id: "writing.sign-off",
      version: 1,
      title: "Signed by a person",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        var _a, _b;
        const signer = outreachSignerName(i.draft.fromName || ((_a = i.compliance) == null ? void 0 : _a.senderName), (_b = i.compliance) == null ? void 0 : _b.senderCompany);
        if (hasOutreachSignOff(i.draft.body, { senderName: signer })) return pass2();
        return {
          pass: false,
          measured: "no sign-off",
          limit: "the sender's name above the footer",
          reason: i.stage === "send" ? "The message ends without a name: the last thing the reader sees before the footer is the pitch." : "This step ends without a sign-off name, and the footer added at send is only the company and address.",
          blocker: signer || i.stage !== "send" ? "source-material" : "missing-asset"
        };
      },
      howToPass: `Every step ends with a closing and the sender's name on its own line ("Best," then {{sender_name}}), above the compliance footer.`,
      manualFix: "End the step with a closing line and {{sender_name|Your name}}, and set the mailbox From name.",
      ladder: [
        step2('Add "Best," and the sender name above the footer (code)', [WRITING_DIRECTIVE.signOff], "missing-asset"),
        step2("Targeted rewrite of the ending with a closing and the sender name", [WRITING_DIRECTIVE.rewrite("sign-off")], "missing-asset"),
        step2("Regenerate the copy ending with a closing and the sender name", [WRITING_DIRECTIVE.regenerate], "missing-asset")
      ]
    },
    {
      id: "writing.subject-length",
      version: 1,
      title: "Subject fits on one line",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        if (i.stage === "send") return pass2("Checked on the template; a long company name is not a fault.");
        const n = renderOutreachFallbacks(i.draft.subject).trim().length;
        if (n <= OUTREACH_SUBJECT_MAX) return pass2(n ? `${n} characters.` : "No subject: this step replies in the same thread.");
        return { pass: false, measured: n, limit: OUTREACH_SUBJECT_MAX, reason: `The subject is ${n} characters with every tag on its fallback; mail apps cut it off after about ${OUTREACH_SUBJECT_MAX}.`, blocker: "source-material" };
      },
      howToPass: `The subject is ${OUTREACH_SUBJECT_MAX} characters or fewer when every tag is on its fallback.`,
      manualFix: "Shorten the subject to one short phrase.",
      ladder: [
        step2("Cut the trailing clause of the subject (code)", [WRITING_DIRECTIVE.subjectLength], "source-material"),
        step2("Targeted rewrite of the subject as one short phrase", [WRITING_DIRECTIVE.rewrite("subject-length")], "source-material"),
        step2("Regenerate the copy with a short subject", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    }
  ];
}
function writingPictures(draft) {
  const seen = /* @__PURE__ */ new Set();
  return [...markdownPictures(draft.body), ...htmlPictures(draft.html || "")].filter((p) => seen.has(p.url) ? false : (seen.add(p.url), true));
}
function writingPreflightRegistry(scope, extra = []) {
  return createPreflightRegistry([...writingPreflightChecks(scope), ...extra]);
}
var unsupported = (directive, reason, blocker = "missing-generator-option") => ({ directive, reason, blocker });
function dropFor(target, input) {
  var _a;
  switch (target) {
    case "links": {
      const gone = (((_a = input.facts) == null ? void 0 : _a.brokenLinks) || []).filter((b) => isGoneLink(b.status)).map((b) => b.url);
      return (s) => gone.some((u) => s.includes(u));
    }
    case "banned-terms":
      return (s) => {
        var _a2;
        return findWritingTermHits(s, (_a2 = input.brand) == null ? void 0 : _a2.bannedTerms).length > 0;
      };
    case "marketing-ban":
      return (s) => {
        var _a2;
        return Boolean(((_a2 = input.brand) == null ? void 0 : _a2.marketingBan) && input.brand.marketingBan(s).length);
      };
    case "dashes":
      return (s) => /[–—]/.test(s);
    case "merge-tags":
      return (s) => findUnresolvedMergeTags(s).length > 0;
    case "voice":
      return (s) => findFirstPersonPlural(s).length > 0;
    case "placeholder-values":
      return (s) => findPlaceholderValues(s).length > 0;
    case "tracking-claim":
      return (s) => findTrackingClaims(s).length > 0;
    default:
      return () => false;
  }
}
function withoutFooter(body, footer) {
  const f = footer.trim();
  if (!f) return body;
  const at = body.lastIndexOf(f);
  return at >= 0 ? body.slice(0, at).trimEnd() : body;
}
async function applyWritingDirectives(input, directives, failures, hooks = {}, attempt = 1) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  let next = __spreadProps(__spreadValues({}, input), { draft: __spreadProps(__spreadValues({}, input.draft), { headers: __spreadValues({}, input.draft.headers || {}) }) });
  const out = [];
  const draft = () => next.draft;
  const setBody = (body) => next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, next.draft), { body }) });
  const writer = directives.filter((x) => x.kind === "text" && (x.set.repair === "rewrite" || x.set.repair === "regenerate"));
  if (writer.length) {
    const regenerate = writer.some((x) => x.set.repair === "regenerate");
    if (!hooks.rewrite) {
      for (const x of writer) out.push(unsupported(x, "This desk has no writer hook for a rewrite, so a person has to edit the copy."));
    } else {
      const res = await hooks.rewrite({
        draft: draft(),
        mode: regenerate ? "regenerate" : "rewrite",
        targets: writer.map((x) => String(x.set.target || "copy")),
        problems: failures.map((f) => f.reason),
        attempt
      });
      if (res) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, next.draft), { subject: res.subject, body: res.body }) });
      else for (const x of writer) out.push(unsupported(x, "The writer gave nothing back.", "unknown"));
    }
  }
  for (const x of directives) {
    const set = x.set;
    if (x.kind === "text") {
      if (set.repair === "dashes") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: replaceWritingDashes(draft().subject), body: replaceWritingDashes(draft().body) }) });
      else if (set.repair === "first-person-singular") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: toFirstPersonSingular(draft().subject), body: toFirstPersonSingular(draft().body) }) });
      else if (set.repair === "merge-fallbacks") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: fillMergeTagFallbacks(draft().subject), body: fillMergeTagFallbacks(draft().body) }) });
      else if (set.repair === "opener") {
        const fixed = repairPlaceholderOpener(draft().subject, draft().body, { requireFirstName: next.stage === "send" && Boolean((_a = next.brand) == null ? void 0 : _a.requireFirstName) });
        next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: fixed.subject, body: fixed.body }) });
      } else if (set.repair === "placeholder-values") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: repairPlaceholderValues(draft().subject), body: repairPlaceholderValues(draft().body) }) });
      else if (set.repair === "doubled-words") {
        const parts = next.stage === "send" ? splitOutreachFooter(draft().body) : { core: draft().body, footer: "" };
        const core = repairDoubledWords(parts.core);
        next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: repairDoubledWords(draft().subject), body: parts.footer ? `${core}

${parts.footer}` : core }) });
      } else if (set.repair === "subject-length") {
        const short = shortenOutreachSubject(draft().subject);
        if (short === null) out.push(unsupported(x, "No clause can be cut to make the subject fit, so a person has to shorten it.", "source-material"));
        else next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: short }) });
      } else if (set.repair === "sign-off") {
        const signer = outreachSignerName(draft().fromName || ((_b = next.compliance) == null ? void 0 : _b.senderName), (_c = next.compliance) == null ? void 0 : _c.senderCompany);
        const signed = hasOutreachSignOff(draft().body, { senderName: signer }) ? draft().body : addOutreachSignOff(draft().body, { senderName: signer, template: next.stage !== "send" && !(signer && filledMessage(draft())) });
        if (signed === null) out.push(unsupported(x, "The mailbox has no From name to sign with. Set it in the desk settings.", "missing-asset"));
        else setBody(signed);
      } else if (set.repair === "drop-sentences") {
        if (set.target === "marketing-ban" && ((_d = next.brand) == null ? void 0 : _d.marketingBanRewrite)) {
          const reword = next.brand.marketingBanRewrite;
          next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: reword(draft().subject), body: reword(draft().body) }) });
        }
        const match = dropFor(String(set.target || ""), next);
        const footer = hooks.footer && ((_e = next.compliance) == null ? void 0 : _e.requireFooter) ? hooks.footer(next).trim() : "";
        const head = footer ? withoutFooter(draft().body, footer) : draft().body;
        const kept = dropSentences(head, match);
        const min = Number((_f = next.brand) == null ? void 0 : _f.minWordsAfterDrop) || 0;
        const words = (t2) => readableWritingText(t2).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
        const thin = kept !== head && min > 0 && words(kept) < min;
        if (!kept.trim() && head.trim() || thin) out.push(unsupported(x, "Dropping those sentences would leave almost nothing, so a person has to rewrite it.", "source-material"));
        else setBody(footer && head !== draft().body ? `${kept}
${footer}` : kept);
        if (match(draft().subject)) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: dropSentences(draft().subject, match) || draft().subject }) });
      }
    } else if (x.kind === "image") {
      const pics = writingPictures(draft());
      if (set.addCaption) {
        let body = draft().body;
        let html = draft().html;
        const alt = altTextFrom(draft().subject, draft().title);
        for (const p of pics.filter((q) => q.alt.length < 3)) {
          body = setMarkdownPictureAlt(body, p.url, alt);
          if (html !== void 0) html = setHtmlPictureAlt(html, p.url, alt);
        }
        if (alt) next = __spreadProps(__spreadValues({}, next), { draft: __spreadValues(__spreadProps(__spreadValues({}, draft()), { body }), html !== void 0 ? { html } : {}) });
        else out.push(unsupported(x, "There is no subject to write alt text from.", "source-material"));
      } else if (set.drop === "unconfirmed") {
        const hosts = (_g = next.brand) == null ? void 0 : _g.imageHosts;
        const bad = hosts ? pics.filter((p) => imageSourceProblem(p.url, hosts)) : [];
        let body = draft().body;
        let html = draft().html;
        for (const p of bad) {
          body = dropMarkdownPicture(body, p.url);
          if (html !== void 0) html = dropHtmlPicture(html, p.url);
        }
        next = __spreadProps(__spreadValues({}, next), { draft: __spreadValues(__spreadProps(__spreadValues({}, draft()), { body }), html !== void 0 ? { html } : {}) });
      } else {
        out.push(unsupported(x, "This desk has no image picker or image maker, so a person replaces the picture from the gallery."));
      }
    } else if (x.kind === "link" && set.repair === "unlink-gone") {
      const gone = (((_h = next.facts) == null ? void 0 : _h.brokenLinks) || []).filter((b) => isGoneLink(b.status)).map((b) => b.url);
      let body = draft().body;
      for (const u of gone) body = body.split(u).join("").replace(/\(\s*\)/g, "");
      let html = draft().html;
      if (html) for (const u of gone) html = html.replace(new RegExp(`<a[^>]*href="${u.replace(ESC, "\\$&")}"[^>]*>([\\s\\S]*?)</a>`, "gi"), "$1");
      next = __spreadProps(__spreadValues({}, next), { draft: __spreadValues(__spreadProps(__spreadValues({}, draft()), { body: body.replace(/[ \t]{2,}/g, " ") }), html !== void 0 ? { html } : {}) });
    } else if (x.kind === "email") {
      if (set.repair === "footer" || set.repair === "rebuild-footer") {
        if (!hooks.footer) out.push(unsupported(x, "This desk has no footer builder."));
        else {
          const footer = hooks.footer(next).trim();
          const base = set.repair === "rebuild-footer" ? withoutFooter(draft().body, footer) : draft().body;
          if (footer && !base.includes(footer)) setBody(`${base.trimEnd()}

${footer}`);
          if (set.repair === "rebuild-footer" && hooks.headers) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { headers: __spreadValues(__spreadValues({}, draft().headers || {}), hooks.headers(next)) }) });
        }
      } else if (set.repair === "unsubscribe-headers") {
        if (!hooks.headers) out.push(unsupported(x, "This desk has no List-Unsubscribe header builder."));
        else next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { headers: __spreadValues(__spreadValues({}, draft().headers || {}), hooks.headers(next)) }) });
      } else if (set.refresh === "settings" || set.refresh === "sender") {
        const got = hooks.refresh ? await hooks.refresh(set.refresh, next).catch(() => null) : null;
        if (got) next = __spreadProps(__spreadValues(__spreadValues({}, next), got), { draft: __spreadValues(__spreadValues({}, next.draft), got.draft || {}), compliance: __spreadValues(__spreadValues({}, next.compliance || {}), got.compliance || {}) });
        else out.push(unsupported(x, `Reloading the ${set.refresh} gave nothing new.`, "missing-asset"));
      } else if (set.senderFallback === "company") {
        const company = String(((_i = next.compliance) == null ? void 0 : _i.senderCompany) || "").trim();
        if (company) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { fromName: company }) });
        else out.push(unsupported(x, "The workspace has no sender company either.", "missing-asset"));
      }
    } else if (x.kind === "publish") {
      if (set.refresh === "suppression") {
        const got = hooks.refresh ? await hooks.refresh("suppression", next).catch(() => null) : null;
        if (got == null ? void 0 : got.recipient) next = __spreadProps(__spreadValues({}, next), { recipient: got.recipient });
        else out.push(unsupported(x, "The suppression list still has this address.", "channel-or-brand-rule"));
      } else if (set.hold) {
        out.push(unsupported(x, "Held until the desk settings are complete; nothing in the copy can fix it.", "missing-asset"));
      } else {
        out.push(unsupported(x, "The send path skips this recipient; nothing in the copy can change that.", "channel-or-brand-rule"));
      }
    }
  }
  if (hooks.facts && JSON.stringify(writingLinks(draft())) !== JSON.stringify(writingLinks(input.draft))) {
    const facts = await hooks.facts(draft()).catch(() => null);
    if (facts) next = __spreadProps(__spreadValues({}, next), { facts });
  }
  return { input: next, unsupported: out };
}
var PREFLIGHT_GROUPS2 = ["Copy", "Media", "Channel rules", "Schedule", "Brand voice", "Compliance"];
var GROUP_BY_ID = {
  "text.banned-words": "Brand voice",
  "text.brand-fit": "Brand voice",
  "text.marketing-ban": "Brand voice",
  "text.emoji-policy": "Brand voice",
  "text.word-frequency": "Brand voice",
  "writing.banned-terms": "Brand voice",
  "writing.marketing-ban": "Brand voice",
  "writing.first-person-singular": "Brand voice",
  "writing.dashes": "Brand voice",
  "writing.suppression": "Compliance",
  "writing.unsubscribe": "Compliance",
  "writing.postal-address": "Compliance",
  "writing.sender-name": "Compliance",
  "link.valid-utm": "Channel rules",
  "post.code-fix-keeps-body": "Copy",
  "preflight.target-matches-post": "Media"
};
var GROUP_BY_PREFIX = [
  [/^(text|writing|copy|blog|email|newsletter|seo|page)\./, "Copy"],
  [/^(image|media|video|thumbnail|creative)\./, "Media"],
  [/^(channel|post|link|publish|format)\./, "Channel rules"],
  [/^(schedule|cadence|pacing|month)\./, "Schedule"],
  [/^(voice|brand|kit|tone)\./, "Brand voice"],
  [/^(claims|compliance|legal|consent|privacy)\./, "Compliance"]
];
function preflightGroupOf(check) {
  if (check.group && PREFLIGHT_GROUPS2.includes(check.group)) return check.group;
  if (GROUP_BY_ID[check.id]) return GROUP_BY_ID[check.id];
  for (const [re, g] of GROUP_BY_PREFIX) if (re.test(check.id)) return g;
  return null;
}
function preflightCatalog(registry) {
  const checks = Array.isArray(registry) ? registry : registry.all();
  return checks.map((c) => {
    var _a, _b, _c;
    return __spreadProps(__spreadValues(__spreadValues({
      id: c.id,
      version: c.version,
      title: c.title,
      group: (_a = preflightGroupOf(c)) != null ? _a : "Channel rules",
      howToPass: c.howToPass,
      manualFix: c.manualFix,
      kinds: [...c.appliesTo.kinds]
    }, ((_b = c.appliesTo.channels) == null ? void 0 : _b.length) ? { channels: [...c.appliesTo.channels] } : {}), ((_c = c.appliesTo.sources) == null ? void 0 : _c.length) ? { sources: [...c.appliesTo.sources] } : {}), {
      ladder: c.ladder.map((s) => s.label)
    });
  });
}
function catalogEntryApplies(entry, kind, channel) {
  var _a;
  const ch = String(channel || "").toLowerCase();
  return entry.kinds.includes(kind) && (!((_a = entry.channels) == null ? void 0 : _a.length) || Boolean(ch) && entry.channels.includes(ch));
}
function lastFailures(record) {
  const last = record.attempts[record.attempts.length - 1];
  return new Map(((last == null ? void 0 : last.failures) || []).map((f) => [f.checkId, f]));
}
function ranIds(record) {
  return new Set(record.checks.map((c) => c.replace(/@\d+$/, "")));
}
function preflightRetryHistory(record, checkId) {
  if (!record) return [];
  const out = [];
  for (const a of record.attempts) {
    if (a.n < 1) continue;
    for (const s of a.steps.filter((x) => x.checkId === checkId)) {
      const still = a.failures.find((f) => f.checkId === checkId);
      out.push(__spreadValues({ n: a.n, changed: s.label, outcome: still ? "failed" : "fixed" }, still ? { reason: still.reason } : {}));
    }
  }
  for (const s of record.skipped || []) {
    if (s.checkId === checkId) out.push({ n: s.step, changed: s.label, outcome: "skipped", reason: s.reason });
  }
  return out.sort((a, b) => a.n - b.n);
}
function buildPreflightChecklist(input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const record = input.record || null;
  const fresh = record && !input.recordStale ? record : null;
  const fails = record ? lastFailures(record) : /* @__PURE__ */ new Map();
  const ran = record ? ranIds(record) : /* @__PURE__ */ new Set();
  const rows = [];
  for (const e of input.catalog) {
    const applies = catalogEntryApplies(e, input.kind, input.channel);
    const base = {
      id: e.id,
      version: e.version,
      title: e.title,
      group: e.group,
      howToPass: e.howToPass,
      manualFix: e.manualFix,
      retries: preflightRetryHistory(record, e.id)
    };
    if (!applies) {
      if (input.includeNotApplicable) {
        rows.push(__spreadProps(__spreadValues({}, base), { state: "not_applicable", source: "none", measured: null, limit: null, reason: `Does not apply to this ${kindWords(input.kind)}${input.channel ? ` on ${input.channel}` : ""}.` }));
      }
      continue;
    }
    const f = fails.get(e.id);
    if (fresh && ran.has(e.id)) {
      rows.push(
        f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." })
      );
      continue;
    }
    const l = (_a = input.live) == null ? void 0 : _a[e.id];
    if (l && !l.skipped) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: l.pass ? "pass" : "fail", source: "live", measured: (_b = l.measured) != null ? _b : null, limit: (_c = l.limit) != null ? _c : null, reason: l.reason || (l.pass ? "OK" : `${e.title} failed.`) }));
      continue;
    }
    if (record && !fresh && f) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: "fail", source: "stale-record", measured: f.measured, limit: f.limit, reason: `Last preflight: ${f.reason} Run preflight again after your change.` }));
      continue;
    }
    rows.push(__spreadProps(__spreadValues({}, base), {
      state: "pending",
      source: "none",
      measured: (_d = l == null ? void 0 : l.measured) != null ? _d : null,
      limit: (_e = l == null ? void 0 : l.limit) != null ? _e : null,
      reason: (l == null ? void 0 : l.skipped) ? `Not measured yet: ${l.reason}` : "Not checked yet. Preflight runs it on save, Approve and Publish."
    }));
  }
  if (record && input.includeRecordOnly !== false) {
    const known = new Set(input.catalog.map((e) => e.id));
    for (const id of ran) {
      if (known.has(id)) continue;
      const f = fails.get(id);
      const review = record.review.find((r) => r.checkId === id);
      const version = Number((_f = record.checks.find((c) => c.replace(/@\d+$/, "") === id)) == null ? void 0 : _f.split("@")[1]) || 1;
      const title = (f == null ? void 0 : f.title) || (review == null ? void 0 : review.title) || id;
      const base = { id, version, title, group: (_g = preflightGroupOf({ id })) != null ? _g : "Brand voice", howToPass: (review == null ? void 0 : review.whatItTakes.criteria) || (f ? f.reason : "A brand rule; passed preflight."), manualFix: (review == null ? void 0 : review.whatItTakes.manualFix) || "", retries: preflightRetryHistory(record, id) };
      if (!fresh) rows.push(__spreadProps(__spreadValues({}, base), { state: f ? "fail" : "pending", source: f ? "stale-record" : "none", measured: (_h = f == null ? void 0 : f.measured) != null ? _h : null, limit: (_i = f == null ? void 0 : f.limit) != null ? _i : null, reason: f ? `Last preflight: ${f.reason} Run preflight again after your change.` : "Not checked yet. Preflight runs it on save, Approve and Publish." }));
      else rows.push(f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." }));
    }
  }
  return rows;
}
function kindWords(kind) {
  return kind === "post-text" ? "text post" : kind === "brand-kit" ? "brand kit" : kind;
}
async function evaluatePreflightChecks(registry, input, target) {
  const out = {};
  for (const c of registry.forTarget(target.kind, target.channel)) {
    try {
      out[c.id] = await c.run(input);
    } catch (err) {
      out[c.id] = { pass: false, reason: `The check itself errored: ${String(err instanceof Error ? err.message : err).slice(0, 200)}`, blocker: "unknown" };
    }
  }
  return out;
}
async function preflightFixGaps(opts) {
  var _a, _b, _c, _d, _e, _f;
  const supported = opts.supported || (() => true);
  let input = opts.input;
  const failing = async () => {
    const res = await evaluatePreflightChecks(opts.registry, input, opts.target(input));
    return Object.entries(res).filter(
      ([id, r]) => {
        var _a2, _b2;
        return !r.pass && !r.skipped && (!((_a2 = opts.only) == null ? void 0 : _a2.length) || opts.only.includes(id)) && !((_b2 = opts.skip) == null ? void 0 : _b2.includes(id));
      }
    );
  };
  let now = await failing();
  const start = new Set(now.map(([id]) => id));
  const next = /* @__PURE__ */ new Map();
  const applied = [];
  const causeAttempts = [];
  for (let round = 1; round <= ((_a = opts.rounds) != null ? _a : 3) && now.length; round++) {
    const directives = [];
    const failures = [];
    const tried = /* @__PURE__ */ new Map();
    for (const [id, r] of now) {
      const check = opts.registry.get(id);
      if (!check) continue;
      let k = (_b = next.get(id)) != null ? _b : 0;
      while (k < check.ladder.length) {
        const step3 = check.ladder[k++];
        if (step3.directives.every(supported)) {
          directives.push(...step3.directives);
          applied.push(step3.label);
          tried.set(id, `Step ${k}: ${step3.label}`);
          break;
        }
      }
      next.set(id, k);
      failures.push({ checkId: id, version: check.version, title: check.title, measured: (_c = r.measured) != null ? _c : null, limit: (_d = r.limit) != null ? _d : null, reason: r.reason, blocker: (_e = r.blocker) != null ? _e : check.ladder[0].blocker });
    }
    if (!directives.length) break;
    const out = await opts.apply(input, directives, failures, round);
    input = out.input;
    now = await failing();
    const at = (/* @__PURE__ */ new Date()).toISOString();
    const after = new Map(now);
    for (const f of failures) {
      if (!tried.has(f.checkId)) continue;
      const still2 = after.get(f.checkId);
      causeAttempts.push(__spreadValues({
        checkId: f.checkId,
        title: f.title,
        version: f.version,
        via: "fix-gaps",
        n: round,
        at,
        changed: tried.get(f.checkId),
        passed: !still2,
        failure: f
      }, still2 ? { measured: (_f = still2.measured) != null ? _f : null, reason: still2.reason } : {}));
    }
  }
  const still = new Set(now.map(([id]) => id));
  return {
    input,
    applied: [...new Set(applied)],
    fixed: [...start].filter((id) => !still.has(id)),
    remaining: now.map(([id, r]) => {
      var _a2, _b2;
      return { id, title: ((_a2 = opts.registry.get(id)) == null ? void 0 : _a2.title) || id, reason: r.reason, howToPass: ((_b2 = opts.registry.get(id)) == null ? void 0 : _b2.howToPass) || "" };
    }),
    causeAttempts
  };
}
function writingDirectiveSupported(d2, hooks = {}) {
  const s = d2.set;
  if (d2.kind === "text") return s.repair === "rewrite" || s.repair === "regenerate" ? Boolean(hooks.rewrite) : true;
  if (d2.kind === "image") return Boolean(s.addCaption || s.drop === "unconfirmed");
  if (d2.kind === "link") return s.repair === "unlink-gone";
  if (d2.kind === "email") {
    if (s.repair === "footer" || s.repair === "rebuild-footer") return Boolean(hooks.footer);
    if (s.repair === "unsubscribe-headers") return Boolean(hooks.headers);
    if (s.refresh) return Boolean(hooks.refresh);
    return s.senderFallback === "company";
  }
  return false;
}
async function writingFixGaps(opts) {
  var _a, _b;
  const hooks = opts.hooks || {};
  const out = await preflightFixGaps({
    registry: opts.registry,
    input: opts.input,
    target: () => opts.target,
    supported: (d2) => writingDirectiveSupported(d2, hooks),
    apply: (i, d2, f, n) => applyWritingDirectives(i, d2, f, hooks, n),
    only: opts.only,
    skip: ["writing.suppression"]
  });
  const before = opts.input.draft;
  const after = out.input.draft;
  const changes = {};
  for (const k of ["subject", "body", "fromName", "html"]) if (((_a = after[k]) != null ? _a : "") !== ((_b = before[k]) != null ? _b : "")) changes[k] = after[k];
  return __spreadProps(__spreadValues({}, out), { changes });
}
var STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);
var OUTBOUND_PREFLIGHT_TARGET = { kind: "email", channel: "outbound" };
var registryCache = null;
function outboundPreflightRegistry() {
  const scope = { kinds: ["email"], channels: ["outbound"] };
  registryCache != null ? registryCache : registryCache = writingPreflightRegistry(scope, outreachCopyChecks(scope));
  return registryCache;
}
function banRules(input) {
  var _a;
  if (!((_a = input.banPatterns) == null ? void 0 : _a.length)) return input.marketingBan ? { marketingBan: input.marketingBan } : {};
  const fromPatterns = writingBanFromPatterns(input.banPatterns);
  const own = input.marketingBan;
  return {
    marketingBan: own ? (text) => [...own(text), ...fromPatterns.marketingBan(text)] : fromPatterns.marketingBan,
    marketingBanRewrite: fromPatterns.marketingBanRewrite
  };
}
function outboundBrandRules(input) {
  var _a, _b, _c, _d;
  return __spreadValues(__spreadValues(__spreadValues(__spreadValues({
    bannedTerms: [.../* @__PURE__ */ new Set([...((_b = (_a = input.kit) == null ? void 0 : _a.generation) == null ? void 0 : _b.bannedTerms) || [], ...voiceDontTerms((_d = (_c = input.kit) == null ? void 0 : _c.voice) == null ? void 0 : _d.donts), ...input.avoidTerms || [], ...BANNED_MARKETING_PHRASES])]
  }, input.voice ? { voice: input.voice } : {}), banRules(input)), input.minWordsAfterDrop ? { minWordsAfterDrop: input.minWordsAfterDrop } : {}), input.requireFirstName ? { requireFirstName: true } : {});
}

// ../outbound/dist/checklist.js
var RECIPIENT_ONLY = ["writing.suppression"];
var catalog = null;
function outboundPreflightCatalog() {
  catalog != null ? catalog : catalog = preflightCatalog(outboundPreflightRegistry()).filter((e) => !RECIPIENT_ONLY.includes(e.id));
  return catalog;
}
function copyInput(copy, brand) {
  return __spreadValues({
    stage: "approve",
    draft: { id: copy.id || "draft", subject: copy.subject || "", body: copy.body || "", fromName: copy.fromName || "Sender" },
    compliance: { requireFooter: false }
  }, brand ? { brand } : {});
}
async function outboundCopyChecklist(copy, brand) {
  const live = await evaluatePreflightChecks(outboundPreflightRegistry(), copyInput(copy, brand), OUTBOUND_PREFLIGHT_TARGET);
  for (const id of RECIPIENT_ONLY) delete live[id];
  return buildPreflightChecklist({ catalog: outboundPreflightCatalog(), kind: "email", channel: "outbound", live });
}
async function outboundFixGaps(copy, opts = {}) {
  const out = await writingFixGaps({ registry: outboundPreflightRegistry(), input: copyInput(copy, opts.brand), target: OUTBOUND_PREFLIGHT_TARGET, hooks: opts.hooks, only: opts.only });
  return { changes: __spreadValues(__spreadValues({}, out.changes.subject !== void 0 ? { subject: out.changes.subject } : {}), out.changes.body !== void 0 ? { body: out.changes.body } : {}), applied: out.applied, fixed: out.fixed, remaining: out.remaining };
}

// src/mail-utils.ts
function bytesToBase64(bytes) {
  let binary = "";
  const chunk = 32768;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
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
    const t2 = tag.toLowerCase();
    if (!allowed.has(t2)) return "";
    if (whole.startsWith("</")) return `</${t2}>`;
    const keep = [];
    for (const m of attrs.matchAll(/([a-z-]+)\s*=\s*("([^"]*)"|'([^']*)')/gi)) {
      const name = m[1].toLowerCase();
      const value = (_b = (_a = m[3]) != null ? _a : m[4]) != null ? _b : "";
      if (name === "href" && t2 === "a" || name === "src" && t2 === "img") {
        if (/^(https?:|mailto:|cid:)/i.test(value.trim())) keep.push(`${name}="${escapeHtml(value)}"`);
      } else if (name === "style" || name === "color" || name === "alt" || name === "title" || name === "target" && t2 === "a") {
        keep.push(`${name}="${escapeHtml(value)}"`);
      }
    }
    if (t2 === "a" && !keep.some((k) => k.startsWith("target="))) keep.push('target="_blank"');
    return `<${t2}${keep.length ? " " + keep.join(" ") : ""}${t2 === "br" || t2 === "hr" || t2 === "img" ? " /" : ""}>`;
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
function formatQuoteDate(iso) {
  const d2 = new Date(iso);
  if (Number.isNaN(d2.getTime())) return iso;
  return d2.toUTCString().replace(" GMT", " UTC");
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
    const t2 = Date.parse(m.date);
    return Number.isNaN(t2) ? 0 : t2;
  };
  const out = [...groups.values()].map((g) => g.sort((a, b) => time(a) - time(b)));
  out.sort((a, b) => time(b[b.length - 1]) - time(a[a.length - 1]));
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
var MAX_ATTACHMENT_BYTES = 18 * 1024 * 1024;

// src/compose-checklist.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function mailRules(rules) {
  return rules || outboundBrandRules({});
}
function copyOf(d2, signature, fromName) {
  const text = htmlToText(d2.html || "").trim();
  const sig = String(signature || "").trim();
  return __spreadValues({ subject: d2.subject || "", body: sig ? `${text}

${sig}` : text }, fromName ? { fromName } : {});
}
async function mailComposeChecklist(d2, opts = {}) {
  return outboundCopyChecklist(copyOf(d2, opts.signature, opts.fromName), mailRules(opts.rules));
}
async function mailFixGaps(d2, only, opts = {}) {
  const out = await outboundFixGaps(copyOf(d2, "", opts.fromName), { brand: mailRules(opts.rules), only });
  const lines = [out.fixed.length ? `Fixed ${out.fixed.length} ${out.fixed.length === 1 ? "gap" : "gaps"}: ${out.applied.join("; ")}.` : "No gap could be fixed automatically."];
  if (out.remaining.length) lines.push(`${out.remaining.length} still ${out.remaining.length === 1 ? "needs" : "need"} you: ${out.remaining.map((r) => `${r.title} (${r.howToPass})`).join(" ")}`);
  lines.push("Only the draft text changed. Nothing is sent or saved; review it, then press Send yourself.");
  return __spreadProps(__spreadValues(__spreadValues({}, out.changes.subject !== void 0 ? { subject: out.changes.subject } : {}), out.changes.body !== void 0 ? { html: textToHtml(out.changes.body) } : {}), {
    message: lines.join("\n")
  });
}
function applyMailFix(compose, fix) {
  if (fix.subject === void 0 && fix.html === void 0) return compose;
  return __spreadProps(__spreadValues(__spreadValues({}, compose), fix.subject !== void 0 ? { subject: fix.subject } : {}), { dirty: true });
}
var TOKENS = { "--social-line": "var(--mail-line, #e5e7eb)", "--social-accent": "var(--mail-accent, #0f172a)" };
function MailComposeChecklist(props) {
  const [rows, setRows] = (0, import_react3.useState)(props.initialRows || null);
  const [msg, setMsg] = (0, import_react3.useState)("");
  const rules = (0, import_react3.useMemo)(() => mailRules(props.rules), [props.rules]);
  (0, import_react3.useEffect)(() => {
    let off = false;
    const timer = setTimeout(() => {
      mailComposeChecklist({ subject: props.subject, html: props.html }, { signature: props.signature, fromName: props.fromName, rules }).then((r) => !off && setRows(r)).catch(() => !off && setRows(null));
    }, 300);
    return () => {
      off = true;
      clearTimeout(timer);
    };
  }, [props.subject, props.html, props.signature, props.fromName, rules]);
  if (!rows || !props.subject.trim() && !htmlToText(props.html).trim()) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: TOKENS, "data-testid": "mail-preflight", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      PreflightChecklist,
      {
        rows,
        title: "Preflight checklist (live)",
        note: "Live as you type. Same copy checks as outbound email; the signature counts as sent.",
        onFixGaps: props.onFix ? async () => {
          const fix = await mailFixGaps({ subject: props.subject, html: props.html }, rows.filter((r) => r.state === "fail").map((r) => r.id), { fromName: props.fromName, rules });
          props.onFix(fix);
          setMsg(fix.message);
        } : void 0,
        fixGapsTitle: "Rewrites only the draft text. Never sends, schedules, or changes who it goes to."
      }
    ),
    msg ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "mt-1 whitespace-pre-line rounded-md border border-[var(--mail-line,#e5e7eb)] bg-white px-2 py-1 text-xs", role: "status", children: msg }) : null
  ] });
}

// src/thread-view.tsx
var import_react4 = require("react");
var import_jsx_runtime4 = require("react/jsx-runtime");
function MailBody({ text, html }) {
  const rich = html.trim();
  const plain = text.trim();
  if (rich) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "iframe",
      {
        title: "Email body",
        sandbox: "allow-popups allow-popups-to-escape-sandbox allow-same-origin",
        srcDoc: `<!DOCTYPE html><html><head><meta charset="utf-8" /><base target="_blank" /><style>html,body{margin:0;padding:0}body{font-family:system-ui,-apple-system,sans-serif;font-size:1rem;line-height:1.5;color:#1a1a1a;padding:2px;word-break:break-word}img{max-width:100%;height:auto}blockquote{margin:0 0 0 .8ex;border-left:1px solid #ccc;padding-left:1ex;color:#555}</style></head><body>${sanitizeEmailHtml(rich)}</body></html>`,
        className: "block w-full border-0 bg-transparent",
        style: { minHeight: "4rem", height: "8rem" },
        onLoad: (e) => {
          var _a, _b;
          const frame = e.currentTarget;
          try {
            const h = ((_b = (_a = frame.contentDocument) == null ? void 0 : _a.body) == null ? void 0 : _b.scrollHeight) || 0;
            if (h > 0) frame.style.height = `${Math.min(Math.max(h + 12, 48), 1600)}px`;
          } catch (e2) {
            frame.style.height = "24rem";
          }
        }
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "whitespace-pre-wrap break-words text-sm leading-relaxed", children: plain || "(No message body)" });
}
function ThreadView({ thread, mailbox, onReply, onAttachment, initiallyExpanded }) {
  const last = thread.messages[thread.messages.length - 1];
  const [open2, setOpen] = (0, import_react4.useState)(
    () => new Set(initiallyExpanded != null ? initiallyExpanded : [...thread.messages.filter((m) => m.unread).map((m) => m.id), ...last ? [last.id] : []])
  );
  const chips = outboundChips(thread.outbound, { withStatus: true });
  const allOpen = thread.messages.every((m) => open2.has(m.id));
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-3", "data-testid": "mail-thread", children: [
    chips.length ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center gap-1.5", "data-testid": "outbound-chips", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: `text-xs font-semibold ${ui.muted}`, children: "Outbound:" }),
      chips.map((c) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: chipClass(c.tone), children: c.label }, c.key))
    ] }) : null,
    thread.messages.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "button",
      {
        type: "button",
        className: ui.link,
        onClick: () => setOpen(allOpen ? new Set(last ? [last.id] : []) : new Set(thread.messages.map((m) => m.id))),
        children: allOpen ? "Collapse all" : `Expand all ${thread.messages.length}`
      }
    ) : null,
    thread.messages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      MessageCard,
      {
        m,
        mailbox,
        expanded: open2.has(m.id),
        onToggle: () => setOpen((prev) => {
          const next = new Set(prev);
          if (next.has(m.id)) next.delete(m.id);
          else next.add(m.id);
          return next;
        }),
        onReply,
        onAttachment
      },
      m.id
    ))
  ] });
}
function MessageCard({
  m,
  mailbox,
  expanded,
  onToggle,
  onReply,
  onAttachment
}) {
  const ours = m.direction === "out";
  const who = ours ? `You (${m.from.address || mailbox})` : displayAddress(m.from);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
    "article",
    {
      className: `${ours ? ui.ourMessage : ui.theirMessage} ${m.unread ? "ring-1 ring-[var(--mail-accent,var(--social-accent,#0f172a))]" : ""}`,
      "data-direction": m.direction,
      "data-testid": "mail-message",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { type: "button", className: "flex w-full items-start justify-between gap-3 px-3 py-2 text-left", onClick: onToggle, "aria-expanded": expanded, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "min-w-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: `truncate text-sm ${m.unread ? "font-bold" : "font-semibold"}`, children: [
              who,
              ours ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: `ml-2 ${chipClass("step")}`, children: m.draft ? "Draft" : "Sent" }) : null
            ] }),
            expanded ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: `truncate text-xs ${ui.muted}`, children: [
              "to ",
              m.to.map((a) => a.address === mailbox ? "me" : shortName(a)).join(", ") || "(no recipient)",
              m.cc.length ? `, cc ${m.cc.map(shortName).join(", ")}` : ""
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: `truncate text-xs ${ui.muted}`, children: m.snippet })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: `shrink-0 text-xs ${ui.muted}`, title: fullTime(m.date), children: [
            m.attachments.length ? "\u{1F4CE} " : "",
            expanded ? fullTime(m.date) : listTime(m.date)
          ] })
        ] }),
        expanded ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-3 px-3 pb-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(MailBody, { text: m.text || m.snippet, html: m.html }),
          m.attachments.length ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ul", { className: "flex flex-wrap gap-2", children: m.attachments.map((a) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { type: "button", className: ui.small, onClick: () => onAttachment == null ? void 0 : onAttachment(m, a.id, a.filename), children: [
            "\u{1F4CE} ",
            a.filename,
            a.size ? ` (${fileSize(a.size)})` : ""
          ] }) }, `${m.id}-${a.id}`)) }) : null,
          onReply && !m.draft ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: ui.small, onClick: () => onReply(m, "reply"), children: "Reply" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: ui.small, onClick: () => onReply(m, "replyAll"), children: "Reply all" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: ui.small, onClick: () => onReply(m, "forward"), children: "Forward" })
          ] }) : null
        ] }) : null
      ]
    }
  );
}

// src/mailbox.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var FOLDER_ICON = {
  inbox: "\u{1F4E5}",
  starred: "\u2605",
  important: "\u2757",
  sent: "\u27A4",
  drafts: "\u270E",
  spam: "\u26A0",
  trash: "\u{1F5D1}",
  archive: "\u{1F5C4}",
  all: "\u2709",
  user: "\u{1F3F7}",
  virtual: "\u{1F465}"
};
async function readJson(r) {
  return await r.json().catch(() => ({}));
}
async function filesToAttachments(files) {
  if (!(files == null ? void 0 : files.length)) return [];
  const out = [];
  for (const file of Array.from(files)) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    out.push({ filename: file.name, mimeType: file.type || "application/octet-stream", dataBase64: bytesToBase64(bytes), size: file.size });
  }
  return out;
}
var addrList = (list) => list.map(displayAddress).join(", ");
function WorkspaceMailbox({ endpoint, fetcher = (i, o) => fetch(i, o), title = "Messages", intro, maxAttachmentMb = 18 }) {
  var _a, _b, _c;
  const [status, setStatus] = (0, import_react5.useState)(null);
  const [folders, setFolders] = (0, import_react5.useState)([]);
  const [folderId, setFolderId] = (0, import_react5.useState)("INBOX");
  const [threads, setThreads] = (0, import_react5.useState)([]);
  const [nextPage, setNextPage] = (0, import_react5.useState)(null);
  const [search, setSearch] = (0, import_react5.useState)("");
  const [activeSearch, setActiveSearch] = (0, import_react5.useState)("");
  const [thread, setThread] = (0, import_react5.useState)(null);
  const [selectedId, setSelectedId] = (0, import_react5.useState)(null);
  const [compose, setCompose] = (0, import_react5.useState)(null);
  const [signature, setSignature] = (0, import_react5.useState)("");
  const [signatureOpen, setSignatureOpen] = (0, import_react5.useState)(false);
  const [newFolder, setNewFolder] = (0, import_react5.useState)("");
  const [busy, setBusy] = (0, import_react5.useState)(false);
  const [loadingList, setLoadingList] = (0, import_react5.useState)(false);
  const [notice, setNotice] = (0, import_react5.useState)("");
  const [error, setError] = (0, import_react5.useState)("");
  const [howToPass, setHowToPass] = (0, import_react5.useState)([]);
  const [grammarNote, setGrammarNote] = (0, import_react5.useState)("");
  const [draftHtml, setDraftHtml] = (0, import_react5.useState)("");
  const editorRef = (0, import_react5.useRef)(null);
  const sigEditorRef = (0, import_react5.useRef)(null);
  const fileRef = (0, import_react5.useRef)(null);
  const sep = endpoint.includes("?") ? "&" : "?";
  const url = (0, import_react5.useCallback)((qs) => `${endpoint}${sep}${qs}`, [endpoint, sep]);
  const post = (0, import_react5.useCallback)(
    async (body) => {
      const r = await fetcher(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d2 = await readJson(r);
      if (!r.ok) {
        const err = new Error(d2.error || `Request failed (${r.status})`);
        err.howToPass = d2.howToPass;
        throw err;
      }
      return d2;
    },
    [endpoint, fetcher]
  );
  const loadFolders = (0, import_react5.useCallback)(async () => {
    var _a2;
    const r = await fetcher(url("op=folders"));
    const d2 = await readJson(r);
    if (!r.ok) throw new Error(d2.error || "Folders unavailable.");
    setFolders((_a2 = d2.folders) != null ? _a2 : []);
  }, [fetcher, url]);
  const loadList = (0, import_react5.useCallback)(
    async (opts = {}) => {
      var _a2;
      setLoadingList(true);
      try {
        const qs = new URLSearchParams({ op: "list", folder: folderId });
        if (activeSearch) qs.set("q", activeSearch);
        if (opts.page) qs.set("page", opts.page);
        const r = await fetcher(url(qs.toString()));
        const d2 = await readJson(r);
        if (!r.ok) throw new Error(d2.error || "Mailbox unavailable.");
        setThreads((prev) => {
          var _a3, _b2;
          return opts.append ? [...prev, ...(_a3 = d2.threads) != null ? _a3 : []] : (_b2 = d2.threads) != null ? _b2 : [];
        });
        setNextPage((_a2 = d2.nextPageToken) != null ? _a2 : null);
      } finally {
        setLoadingList(false);
      }
    },
    [activeSearch, fetcher, folderId, url]
  );
  (0, import_react5.useEffect)(() => {
    let cancelled = false;
    (async () => {
      var _a2;
      try {
        const r = await fetcher(url("op=status"));
        const d2 = await readJson(r);
        if (cancelled) return;
        setStatus(d2);
        if (!d2.connected) return;
        const s = await readJson(await fetcher(url("op=signature")));
        if (!cancelled) setSignature(String((_a2 = s.signature) != null ? _a2 : ""));
        await loadFolders();
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Mailbox unavailable.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [endpoint]);
  (0, import_react5.useEffect)(() => {
    if (!(status == null ? void 0 : status.connected)) return;
    loadList().catch((e) => setError(e instanceof Error ? e.message : "Mailbox unavailable."));
  }, [status == null ? void 0 : status.connected, loadList]);
  const flash = (msg) => {
    setNotice(msg);
    setError("");
    setHowToPass([]);
  };
  const fail = (e) => {
    var _a2;
    setNotice("");
    setError(e instanceof Error ? e.message : "Something went wrong.");
    setHowToPass((_a2 = e == null ? void 0 : e.howToPass) != null ? _a2 : []);
  };
  async function run(fn) {
    setBusy(true);
    try {
      await fn();
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  }
  async function openThread(id) {
    setSelectedId(id);
    setCompose(null);
    setError("");
    await run(async () => {
      const r = await fetcher(url(`op=thread&id=${encodeURIComponent(id)}`));
      const d2 = await readJson(r);
      if (!r.ok || !d2.thread) throw new Error(d2.error || "Could not open the conversation.");
      setThread(d2.thread);
      const summary = threads.find((t2) => t2.id === id);
      if (summary == null ? void 0 : summary.unread) {
        setThreads((prev) => prev.map((t2) => t2.id === id ? __spreadProps(__spreadValues({}, t2), { unread: false }) : t2));
        setFolders((prev) => prev.map((f) => f.id === folderId && f.unread > 0 ? __spreadProps(__spreadValues({}, f), { unread: f.unread - 1 }) : f));
        post({ op: "read", threadId: id, value: true }).catch(() => null);
      }
    });
  }
  function startCompose(mode, target) {
    var _a2, _b2;
    setSignatureOpen(false);
    setGrammarNote("");
    setHowToPass([]);
    const base = {
      mode,
      threadId: mode === "compose" ? null : (_a2 = thread == null ? void 0 : thread.id) != null ? _a2 : null,
      messageId: (_b2 = target == null ? void 0 : target.id) != null ? _b2 : null,
      to: "",
      cc: "",
      bcc: "",
      showCcBcc: false,
      subject: "",
      initialHtml: "",
      quoteHtml: "",
      attachments: [],
      includeSignature: true,
      draftId: null,
      dirty: false,
      key: Date.now()
    };
    if (target && (status == null ? void 0 : status.address) && mode !== "compose") {
      if (mode === "forward") {
        base.subject = forwardSubject(target.subject);
        base.quoteHtml = forwardBlock(target);
      } else {
        const r = replyRecipients(target, status.address, mode);
        base.to = addrList(r.to);
        base.cc = addrList(r.cc);
        base.showCcBcc = r.cc.length > 0;
        base.subject = replySubject(target.subject);
        base.quoteHtml = quoteForReply(target);
      }
    }
    setCompose(base);
  }
  function editDraft(m) {
    setCompose({
      mode: "compose",
      threadId: null,
      messageId: null,
      to: addrList(m.to),
      cc: addrList(m.cc),
      bcc: "",
      showCcBcc: m.cc.length > 0,
      subject: m.subject === "(no subject)" ? "" : m.subject,
      initialHtml: m.html || m.text.replace(/\n/g, "<br>"),
      quoteHtml: "",
      attachments: [],
      includeSignature: false,
      draftId: m.id,
      dirty: false,
      key: Date.now()
    });
  }
  const composeBody = (0, import_react5.useCallback)(
    (c) => {
      var _a2, _b2;
      return {
        mode: c.mode,
        threadId: c.threadId,
        messageId: c.messageId,
        to: c.to,
        cc: c.cc,
        bcc: c.bcc,
        subject: c.subject,
        html: (_b2 = (_a2 = editorRef.current) == null ? void 0 : _a2.getHtml()) != null ? _b2 : "",
        attachments: c.attachments.map(({ filename, mimeType, dataBase64 }) => ({ filename, mimeType, dataBase64 })),
        includeSignature: c.includeSignature,
        draftId: c.draftId
      };
    },
    []
  );
  async function saveDraft(silent = false) {
    if (!compose) return;
    const c = compose;
    try {
      const d2 = await post(__spreadValues({ op: "draft" }, composeBody(c)));
      setCompose((prev) => prev && prev.key === c.key ? __spreadProps(__spreadValues({}, prev), { draftId: d2.draftId || prev.draftId, dirty: false }) : prev);
      if (!silent) flash("Draft saved.");
    } catch (e) {
      if (!silent) fail(e);
    }
  }
  (0, import_react5.useEffect)(() => {
    var _a2;
    setDraftHtml((_a2 = compose == null ? void 0 : compose.initialHtml) != null ? _a2 : "");
  }, [compose == null ? void 0 : compose.key]);
  const composeRef = (0, import_react5.useRef)(compose);
  composeRef.current = compose;
  (0, import_react5.useEffect)(() => {
    if (!compose) return;
    const t2 = setInterval(() => {
      var _a2;
      if ((_a2 = composeRef.current) == null ? void 0 : _a2.dirty) void saveDraft(true);
    }, 3e4);
    return () => clearInterval(t2);
  }, [compose == null ? void 0 : compose.key]);
  async function send() {
    if (!compose) return;
    const c = compose;
    await run(async () => {
      const d2 = await post(__spreadValues({ op: "send" }, composeBody(c)));
      setCompose(null);
      flash(c.mode === "forward" ? "Forwarded." : c.mode === "compose" ? "Email sent." : "Reply sent.");
      void d2;
      await Promise.all([loadList(), loadFolders()]);
      if (c.threadId && (thread == null ? void 0 : thread.id) === c.threadId) await openThread(c.threadId);
    });
  }
  async function discard() {
    if (!compose) return;
    const id = compose.draftId;
    setCompose(null);
    if (id) await post({ op: "deleteDraft", draftId: id }).catch(() => null);
  }
  async function checkGrammar() {
    var _a2, _b2;
    const blocks = (_a2 = editorRef.current) == null ? void 0 : _a2.textBlocks();
    if (!blocks || !blocks.text.trim()) {
      setGrammarNote("Nothing to check.");
      return;
    }
    setGrammarNote("Checking\u2026");
    try {
      const d2 = await post({ op: "grammar", text: blocks.text });
      const n = Number((_b2 = d2.editCount) != null ? _b2 : 0);
      if (n > 0 && typeof d2.appliedText === "string") blocks.apply(d2.appliedText);
      setCompose((prev) => prev ? __spreadProps(__spreadValues({}, prev), { dirty: true }) : prev);
      setGrammarNote(n === 0 ? "Looks good. No edits suggested." : `Applied ${n} edit${n === 1 ? "" : "s"}.`);
    } catch (e) {
      setGrammarNote("");
      fail(e);
    }
  }
  async function threadAction(op, extra = {}) {
    if (!thread) return;
    const id = thread.id;
    await run(async () => {
      await post(__spreadValues({ op, threadId: id }, extra));
      if (op === "star") {
        const value = extra.value !== false;
        setThreads((prev) => prev.map((t2) => t2.id === id ? __spreadProps(__spreadValues({}, t2), { starred: value }) : t2));
        setThread((prev) => prev ? __spreadProps(__spreadValues({}, prev), { messages: prev.messages.map((m) => __spreadProps(__spreadValues({}, m), { starred: value })) }) : prev);
        return;
      }
      if (op === "read") {
        setThreads((prev) => prev.map((t2) => t2.id === id ? __spreadProps(__spreadValues({}, t2), { unread: extra.value === false }) : t2));
        flash(extra.value === false ? "Marked unread." : "Marked read.");
        setThread(null);
        setSelectedId(null);
        await loadFolders();
        return;
      }
      setThread(null);
      setSelectedId(null);
      setThreads((prev) => prev.filter((t2) => t2.id !== id));
      flash(op === "archive" ? "Archived." : op === "trash" ? "Moved to Trash." : "Moved.");
      await loadFolders();
    });
  }
  async function toggleStarRow(t2) {
    setThreads((prev) => prev.map((x) => x.id === t2.id ? __spreadProps(__spreadValues({}, x), { starred: !t2.starred }) : x));
    try {
      await post({ op: "star", threadId: t2.id, value: !t2.starred });
    } catch (e) {
      setThreads((prev) => prev.map((x) => x.id === t2.id ? __spreadProps(__spreadValues({}, x), { starred: t2.starred }) : x));
      fail(e);
    }
  }
  async function downloadAttachment(m, attachmentId, filename) {
    await run(async () => {
      const r = await fetcher(url(`op=attachment&messageId=${encodeURIComponent(m.id)}&attachmentId=${encodeURIComponent(attachmentId)}`));
      if (!r.ok) throw new Error((await readJson(r)).error || "Could not download the attachment.");
      const blob = await r.blob();
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(href), 1e4);
    });
  }
  const sidebar = (0, import_react5.useMemo)(() => {
    const list = folders.length ? folders : [{ id: "INBOX", name: "Inbox", kind: "inbox", unread: 0 }];
    return { system: list.filter((f) => f.kind !== "user"), user: list.filter((f) => f.kind === "user") };
  }, [folders]);
  const activeFolder = folders.find((f) => f.id === folderId);
  const moveTargets = folders.filter((f) => !f.id.startsWith("v:") && !f.id.startsWith("kind:") && (f.kind === "user" || f.kind === "inbox" || f.kind === "spam"));
  const isVirtual = (id) => Boolean(id && id.startsWith("v:"));
  const threadStarred = Boolean(thread == null ? void 0 : thread.messages.some((m) => m.starred));
  const attachTotal = (_a = compose == null ? void 0 : compose.attachments.reduce((n, a) => n + a.size, 0)) != null ? _a : 0;
  function selectFolder(id) {
    setFolderId(id);
    setThread(null);
    setSelectedId(null);
    setCompose(null);
    setActiveSearch("");
    setSearch("");
  }
  const FolderButton = ({ f }) => {
    var _a2;
    const on = f.id === folderId;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: on ? ui.folderOn : ui.folderOff, onClick: () => selectFolder(f.id), "data-testid": `folder-${f.kind}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "flex min-w-0 items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { "aria-hidden": true, className: "w-4 text-center text-xs", children: (_a2 = FOLDER_ICON[f.kind]) != null ? _a2 : "\u{1F3F7}" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: `truncate ${f.unread > 0 ? "font-bold" : ""}`, children: f.name })
      ] }),
      f.unread > 0 && f.kind !== "sent" && f.kind !== "drafts" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: on ? ui.badgeOn : ui.badgeOff, children: f.unread > 999 ? "999+" : f.unread }) : null
    ] });
  };
  const composer = compose ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: `${ui.card} space-y-2 p-3`, "data-testid": "mail-composer", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-sm font-bold", children: compose.mode === "compose" ? compose.draftId ? "Draft" : "New email" : compose.mode === "forward" ? "Forward" : compose.mode === "replyAll" ? "Reply all" : "Reply" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: `text-xs ${ui.muted}`, children: [
        "From ",
        status == null ? void 0 : status.address
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-2 border-b border-[var(--mail-line,#e5e7eb)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: `w-12 text-xs ${ui.muted}`, children: "To" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        "input",
        {
          className: ui.bareInput,
          value: compose.to,
          placeholder: "name@example.com, \u2026",
          onChange: (e) => setCompose(__spreadProps(__spreadValues({}, compose), { to: e.target.value, dirty: true })),
          "aria-label": "To"
        }
      ),
      !compose.showCcBcc ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.link, onClick: () => setCompose(__spreadProps(__spreadValues({}, compose), { showCcBcc: true })), children: "Cc / Bcc" }) : null
    ] }),
    compose.showCcBcc ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-2 border-b border-[var(--mail-line,#e5e7eb)]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: `w-12 text-xs ${ui.muted}`, children: "Cc" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: ui.bareInput, value: compose.cc, onChange: (e) => setCompose(__spreadProps(__spreadValues({}, compose), { cc: e.target.value, dirty: true })), "aria-label": "Cc" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-2 border-b border-[var(--mail-line,#e5e7eb)]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: `w-12 text-xs ${ui.muted}`, children: "Bcc" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: ui.bareInput, value: compose.bcc, onChange: (e) => setCompose(__spreadProps(__spreadValues({}, compose), { bcc: e.target.value, dirty: true })), "aria-label": "Bcc" })
      ] })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-2 border-b border-[var(--mail-line,#e5e7eb)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: `w-12 text-xs ${ui.muted}`, children: "Subject" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: ui.bareInput, value: compose.subject, onChange: (e) => setCompose(__spreadProps(__spreadValues({}, compose), { subject: e.target.value, dirty: true })), "aria-label": "Subject" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      RichEditor,
      {
        handleRef: editorRef,
        initialHtml: compose.initialHtml,
        placeholder: compose.mode === "forward" ? "Add a note above the forwarded message\u2026" : "Write your message\u2026",
        onChange: (html) => {
          setDraftHtml(html);
          setCompose((prev) => prev && !prev.dirty ? __spreadProps(__spreadValues({}, prev), { dirty: true }) : prev);
        }
      },
      compose.key
    ),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      MailComposeChecklist,
      {
        subject: compose.subject,
        html: draftHtml,
        signature: compose.includeSignature ? signature : "",
        onFix: (fix) => {
          var _a2;
          if (fix.html !== void 0) {
            (_a2 = editorRef.current) == null ? void 0 : _a2.setHtml(fix.html);
            setDraftHtml(fix.html);
          }
          setCompose((prev) => prev ? applyMailFix(prev, fix) : prev);
        }
      },
      `pf-${compose.key}`
    ),
    compose.includeSignature && signature.trim() ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: `rounded-md border border-dashed border-[var(--mail-line,#e5e7eb)] px-3 py-2 text-xs ${ui.muted}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "mb-1 font-semibold", children: "Signature (added when sent)" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { dangerouslySetInnerHTML: { __html: signatureHtml(signature) } })
    ] }) : null,
    compose.quoteHtml ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("details", { className: "text-xs", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("summary", { className: `cursor-pointer ${ui.muted}`, children: compose.mode === "forward" ? "Forwarded message (included)" : "Quoted thread (included)" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "mt-2 max-h-60 overflow-auto rounded-md border border-[var(--mail-line,#e5e7eb)] p-2", dangerouslySetInnerHTML: { __html: compose.quoteHtml } })
    ] }) : null,
    compose.attachments.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ul", { className: "flex flex-wrap gap-2", children: compose.attachments.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { className: `${ui.small} cursor-default`, children: [
      "\u{1F4CE} ",
      a.filename,
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: ui.muted, children: [
        "(",
        fileSize(a.size),
        ")"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        "button",
        {
          type: "button",
          "aria-label": `Remove ${a.filename}`,
          className: "ml-1 font-bold",
          onClick: () => setCompose(__spreadProps(__spreadValues({}, compose), { attachments: compose.attachments.filter((_, j) => j !== i), dirty: true })),
          children: "\xD7"
        }
      )
    ] }, `${a.filename}-${i}`)) }) : null,
    attachTotal > maxAttachmentMb * 1048576 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "text-xs text-rose-700", children: [
      "Attachments are over ",
      maxAttachmentMb,
      " MB. Remove one before sending."
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.primary, disabled: busy || !compose.to.trim() || attachTotal > maxAttachmentMb * 1048576, onClick: () => void send(), "data-testid": "mail-send", children: busy ? "Sending\u2026" : "Send" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        "input",
        {
          ref: fileRef,
          type: "file",
          multiple: true,
          className: "sr-only",
          onChange: async (e) => {
            const picked = await filesToAttachments(e.target.files);
            e.target.value = "";
            setCompose((prev) => prev ? __spreadProps(__spreadValues({}, prev), { attachments: [...prev.attachments, ...picked], dirty: true }) : prev);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.secondary, onClick: () => {
        var _a2;
        return (_a2 = fileRef.current) == null ? void 0 : _a2.click();
      }, title: "Attach files (PDFs, images\u2026)", children: "\u{1F4CE} Attach" }),
      signature.trim() ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.secondary, onClick: () => {
        var _a2;
        return (_a2 = editorRef.current) == null ? void 0 : _a2.insertHtml(`<div><br></div>${signatureHtml(signature)}`);
      }, title: "Insert the signature at the cursor", children: "Insert signature" }) : null,
      (status == null ? void 0 : status.grammar) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.secondary, onClick: () => void checkGrammar(), children: "Check grammar" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.secondary, onClick: () => void saveDraft(), children: "Save draft" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: `flex items-center gap-1.5 text-xs ${ui.muted}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { type: "checkbox", checked: compose.includeSignature, onChange: (e) => setCompose(__spreadProps(__spreadValues({}, compose), { includeSignature: e.target.checked })) }),
        "Include signature"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: `${ui.link} ml-auto`, onClick: () => void discard(), children: "Discard" })
    ] }),
    grammarNote ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: `text-xs ${ui.muted}`, children: grammarNote }) : null,
    compose.draftId ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: `text-xs ${ui.muted}`, children: compose.dirty ? "Unsaved changes" : "Draft saved" }) : null
  ] }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: ui.shell, "data-testid": "workspace-mailbox", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h1", { className: "text-2xl font-bold", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: `mt-1 text-xs ${ui.muted}`, children: [
          intro ? `${intro} ` : "",
          (status == null ? void 0 : status.connected) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
            "Live mailbox ",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "font-semibold", children: status.address }),
            status.mailboxLabel ? ` (${status.mailboxLabel})` : "",
            ". Bold rows are unread."
          ] }) : null
        ] })
      ] }),
      (status == null ? void 0 : status.connected) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.primary, onClick: () => startCompose("compose"), "data-testid": "mail-new", children: "\u270E New email" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.secondary, onClick: () => setSignatureOpen((o) => !o), children: signatureOpen ? "Close signature" : "Email signature" })
      ] }) : null
    ] }),
    signatureOpen ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: `${ui.card} space-y-2 p-3`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: `text-xs ${ui.muted}`, children: "Added to new emails, replies and forwards when \u201CInclude signature\u201D is checked." }),
      (status == null ? void 0 : status.canSaveSignature) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RichEditor, { handleRef: sigEditorRef, initialHtml: signatureHtml(signature), minHeight: "5rem", ariaLabel: "Signature", placeholder: "Name, title, phone, website" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            type: "button",
            className: ui.primary,
            disabled: busy,
            onClick: () => void run(async () => {
              var _a2, _b2;
              const html = (_b2 = (_a2 = sigEditorRef.current) == null ? void 0 : _a2.getHtml()) != null ? _b2 : "";
              await post({ op: "signature", signature: html });
              setSignature(html);
              setSignatureOpen(false);
              flash("Signature saved.");
            }),
            children: "Save signature"
          }
        )
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rounded-md border border-[var(--mail-line,#e5e7eb)] p-2 text-sm", children: [
        signature.trim() ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { dangerouslySetInnerHTML: { __html: signatureHtml(signature) } }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: ui.muted, children: "No signature set." }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: `mt-2 text-xs ${ui.muted}`, children: "This mailbox signature is edited in Outbound, Mailboxes." })
      ] })
    ] }) : null,
    status && !status.connected ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: ui.error, children: status.setupHint || "No brand mailbox is connected yet." }) : null,
    notice ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: ui.notice, role: "status", children: notice }) : null,
    error ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: ui.error, role: "alert", children: [
      error,
      howToPass.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ul", { className: "mt-1 list-disc pl-5 text-xs", children: howToPass.map((h) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: h }, h)) }) : null
    ] }) : null,
    (status == null ? void 0 : status.connected) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "grid grid-cols-1 gap-3 lg:h-[min(78vh,48rem)] lg:grid-cols-[13rem_minmax(0,22rem)_minmax(0,1fr)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("aside", { className: `${ui.pane} flex flex-col ${selectedId || compose ? "hidden lg:flex" : "flex max-h-56 lg:max-h-none"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center justify-between gap-2 border-b border-[var(--mail-line,#e5e7eb)] px-2.5 py-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: `text-xs font-bold uppercase tracking-wide ${ui.muted}`, children: "Folders" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.link, disabled: busy, onClick: () => void run(async () => (await loadFolders(), await loadList(), flash("Mailbox synced."))), children: "Sync" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("nav", { className: "flex-1 space-y-0.5 overflow-y-auto p-1.5", "aria-label": "Mail folders", children: [
          sidebar.system.map((f) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(FolderButton, { f }, f.id)),
          sidebar.user.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: ui.sectionLabel, children: "Folders" }) : null,
          sidebar.user.map((f) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(FolderButton, { f }, f.id))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex gap-1.5 border-t border-[var(--mail-line,#e5e7eb)] p-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: `${ui.input} py-1 text-xs`, value: newFolder, placeholder: "New folder", onChange: (e) => setNewFolder(e.target.value) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              className: ui.small,
              disabled: busy || !newFolder.trim(),
              onClick: () => void run(async () => {
                await post({ op: "createFolder", name: newFolder });
                setNewFolder("");
                await loadFolders();
                flash("Folder created.");
              }),
              children: "Add"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: `${ui.pane} flex flex-col overflow-hidden ${selectedId || compose ? "hidden lg:flex" : "flex max-h-[70vh] lg:max-h-none"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "form",
          {
            className: "flex gap-1.5 border-b border-[var(--mail-line,#e5e7eb)] p-2",
            onSubmit: (e) => {
              e.preventDefault();
              setActiveSearch(search.trim());
              setThread(null);
              setSelectedId(null);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: `${ui.input} py-1 text-xs`, value: search, placeholder: `Search ${(_b = activeFolder == null ? void 0 : activeFolder.name) != null ? _b : "mail"}`, onChange: (e) => setSearch(e.target.value), "aria-label": "Search mail" }),
              activeSearch ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.small, onClick: () => (setSearch(""), setActiveSearch("")), children: "Clear" }) : null
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center justify-between px-3 py-1.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "text-xs font-bold", children: [
            (_c = activeFolder == null ? void 0 : activeFolder.name) != null ? _c : "Inbox",
            activeSearch ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: `font-normal ${ui.muted}`, children: [
              " \xB7 \u201C",
              activeSearch,
              "\u201D"
            ] }) : null
          ] }),
          loadingList ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: `text-xs ${ui.muted}`, children: "Loading\u2026" }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex-1 overflow-y-auto border-t border-[var(--mail-line,#e5e7eb)]", "data-testid": "mail-list", children: [
          !loadingList && threads.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: `p-3 text-sm ${ui.muted}`, children: "No conversations here." }) : null,
          threads.map((t2) => {
            const chips = outboundChips(t2.outbound);
            const who = t2.lastIsOurs && t2.participants.length > 1 ? `${t2.participants.filter((p) => p.address !== status.address).map(shortName).slice(0, 2).join(", ")}, me` : t2.lastIsOurs ? "me" : shortName(t2.from);
            return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: selectedId === t2.id ? ui.rowOn : ui.rowOff, "data-unread": t2.unread ? "1" : "0", children: [
              isVirtual(t2.id) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "mt-0.5 w-3.5 shrink-0", "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  "aria-label": t2.starred ? "Unstar" : "Star",
                  className: `mt-0.5 shrink-0 text-sm ${t2.starred ? "text-amber-500" : "text-slate-300 hover:text-amber-400"}`,
                  onClick: () => void toggleStarRow(t2),
                  children: t2.starred ? "\u2605" : "\u2606"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "min-w-0 flex-1 text-left", onClick: () => void openThread(t2.id), children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-baseline justify-between gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: `truncate text-sm ${t2.unread ? "font-bold" : "font-medium"}`, children: [
                    who,
                    t2.messageCount > 1 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: `ml-1 text-xs font-normal ${ui.muted}`, children: t2.messageCount }) : null
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: `shrink-0 text-xs ${t2.unread ? "font-bold" : ui.muted}`, children: listTime(t2.date) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: `truncate text-[0.8125rem] ${t2.unread ? "font-semibold" : ""}`, children: [
                  t2.hasAttachments ? "\u{1F4CE} " : "",
                  t2.subject
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: `line-clamp-1 text-xs ${ui.muted}`, children: t2.snippet }),
                chips.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "mt-1 flex flex-wrap gap-1", children: chips.map((c) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: chipClass(c.tone), children: c.label }, c.key)) }) : null
              ] })
            ] }, t2.id);
          }),
          nextPage ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "p-2 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.small, disabled: loadingList, onClick: () => void loadList({ append: true, page: nextPage }).catch(fail), children: "Load more" }) }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: `${ui.pane} flex flex-col overflow-hidden ${selectedId || compose ? "flex" : "hidden lg:flex"}`, children: compose && !compose.threadId ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "overflow-y-auto p-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: `${ui.link} mb-2 lg:hidden`, onClick: () => setCompose(null), children: "\u2190 Back" }),
        composer
      ] }) : !thread ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: `p-6 text-sm ${ui.muted}`, children: busy && selectedId ? "Opening\u2026" : "Select a conversation to read it, reply, forward or archive." }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "shrink-0 space-y-2 border-b border-[var(--mail-line,#e5e7eb)] px-4 py-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              className: `${ui.link} lg:hidden`,
              onClick: () => {
                setThread(null);
                setSelectedId(null);
                setCompose(null);
              },
              children: "\u2190 Back to list"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-base font-bold leading-snug", children: thread.subject }),
            isVirtual(thread.id) ? null : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", "aria-label": threadStarred ? "Unstar" : "Star", className: `text-lg ${threadStarred ? "text-amber-500" : "text-slate-300"}`, onClick: () => void threadAction("star", { value: !threadStarred }), children: threadStarred ? "\u2605" : "\u2606" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-wrap gap-1.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.small, onClick: () => startCompose("reply", [...thread.messages].reverse().find((m) => !m.draft)), children: "\u21A9 Reply" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.small, onClick: () => startCompose("replyAll", [...thread.messages].reverse().find((m) => !m.draft)), children: "\u21A9\u21A9 Reply all" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.small, onClick: () => startCompose("forward", [...thread.messages].reverse().find((m) => !m.draft)), children: "\u21AA Forward" }),
            isVirtual(thread.id) ? null : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.small, disabled: busy, onClick: () => void threadAction("archive"), children: "Archive" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.small, disabled: busy, onClick: () => void threadAction("read", { value: false }), children: "Mark unread" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.small, disabled: busy, onClick: () => void threadAction("trash"), children: "Trash" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                "select",
                {
                  defaultValue: "",
                  "aria-label": "Move to folder",
                  className: `${ui.small} pr-6`,
                  onChange: (e) => {
                    if (e.target.value) void threadAction("move", { folderId: e.target.value });
                    e.target.value = "";
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "", children: "Move to\u2026" }),
                    moveTargets.map((f) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: f.id, children: f.name }, f.id))
                  ]
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex-1 space-y-3 overflow-y-auto px-4 py-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            ThreadView,
            {
              thread,
              mailbox: status.address || "",
              onReply: (m, mode) => m.draft ? editDraft(m) : startCompose(mode, m),
              onAttachment: (m, id, name) => void downloadAttachment(m, id, name)
            },
            thread.id + thread.messages.length
          ),
          thread.messages.some((m) => m.draft) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ui.small, onClick: () => editDraft(thread.messages.filter((m) => m.draft).at(-1)), children: "\u270E Edit draft" }) : null,
          compose && compose.threadId === thread.id ? composer : null
        ] })
      ] }) })
    ] }) : null
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  MailBody,
  MailComposeChecklist,
  REPLY_CLASS_LABELS,
  RichEditor,
  ThreadView,
  WorkspaceMailbox,
  applyMailFix,
  applySignatureHtml,
  assembleThreads,
  classificationLabel,
  displayAddress,
  fileSize,
  forwardBlock,
  forwardSubject,
  fullTime,
  htmlToText,
  listTime,
  mailComposeChecklist,
  mailFixGaps,
  mailRules,
  mailUi,
  normalizeMessageId,
  normalizeSubject,
  outboundChips,
  parseAddress,
  parseAddressList,
  quoteForReply,
  replyRecipients,
  replySubject,
  sanitizeComposeHtml,
  sanitizeEmailHtml,
  signatureHtml,
  summarizeThread,
  textToHtml
});
