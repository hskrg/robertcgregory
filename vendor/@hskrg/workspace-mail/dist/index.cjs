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
  REPLY_CLASS_LABELS: () => REPLY_CLASS_LABELS,
  RichEditor: () => RichEditor,
  ThreadView: () => ThreadView,
  WorkspaceMailbox: () => WorkspaceMailbox,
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
var import_react3 = require("react");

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
  badgeOn: "min-w-5 shrink-0 rounded-full bg-[var(--mail-accent,var(--social-accent,#0f172a))] px-1.5 py-0.5 text-center text-[10px] font-bold tabular-nums text-[var(--mail-on-accent,#ffffff)]",
  badgeOff: "min-w-5 shrink-0 rounded-full bg-[var(--mail-accent-soft,var(--social-soft,#eef2f7))] px-1.5 py-0.5 text-center text-[10px] font-bold tabular-nums text-[var(--mail-accent,var(--social-accent,#0f172a))]",
  rowOn: "group flex w-full gap-2 border-b border-l-2 border-[var(--mail-line,var(--social-line,#e5e7eb))] border-l-[var(--mail-accent,var(--social-accent,#0f172a))] bg-[var(--mail-accent-soft,var(--social-soft,#eef2f7))] px-3 py-2.5 text-left",
  rowOff: "group flex w-full gap-2 border-b border-l-2 border-[var(--mail-line,var(--social-line,#e5e7eb))] border-l-transparent px-3 py-2.5 text-left hover:bg-[var(--mail-soft,var(--social-soft,#f3f4f6))]",
  notice: "whitespace-pre-line rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900",
  error: "whitespace-pre-line rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950",
  sectionLabel: "px-2.5 pb-1 pt-3 text-[10px] font-bold uppercase tracking-wide text-[var(--mail-muted,var(--social-muted,#5a6070))]",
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
  return `inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold leading-4 ${(_a = CHIP_TONE[tone]) != null ? _a : CHIP_TONE.muted}`;
};
function listTime(iso, now = /* @__PURE__ */ new Date()) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  if (d.toDateString() === now.toDateString()) return d.toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" });
  if (d.getFullYear() === now.getFullYear()) return d.toLocaleDateString(void 0, { month: "short", day: "numeric" });
  return d.toLocaleDateString(void 0, { year: "2-digit", month: "numeric", day: "numeric" });
}
function fullTime(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(void 0, { weekday: "short", month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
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
    panel.style.cssText = "width:100%;max-width:28rem;border-radius:12px;background:#fff;color:#1a1a1a;box-shadow:0 20px 50px rgba(0,0,0,.25);padding:20px;font:14px/1.5 system-ui,-apple-system,sans-serif";
    if (opts.title) {
      const h = document.createElement("p");
      h.textContent = opts.title;
      h.style.cssText = "margin:0 0 6px;font-weight:700;font-size:15px";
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
function formatQuoteDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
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

// src/thread-view.tsx
var import_react2 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
function MailBody({ text, html }) {
  const rich = html.trim();
  const plain = text.trim();
  if (rich) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "iframe",
      {
        title: "Email body",
        sandbox: "allow-popups allow-popups-to-escape-sandbox allow-same-origin",
        srcDoc: `<!DOCTYPE html><html><head><meta charset="utf-8" /><base target="_blank" /><style>html,body{margin:0;padding:0}body{font-family:system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.5;color:#1a1a1a;padding:2px;word-break:break-word}img{max-width:100%;height:auto}blockquote{margin:0 0 0 .8ex;border-left:1px solid #ccc;padding-left:1ex;color:#555}</style></head><body>${sanitizeEmailHtml(rich)}</body></html>`,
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
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "whitespace-pre-wrap break-words text-sm leading-relaxed", children: plain || "(No message body)" });
}
function ThreadView({ thread, mailbox, onReply, onAttachment, initiallyExpanded }) {
  const last = thread.messages[thread.messages.length - 1];
  const [open2, setOpen] = (0, import_react2.useState)(
    () => new Set(initiallyExpanded != null ? initiallyExpanded : [...thread.messages.filter((m) => m.unread).map((m) => m.id), ...last ? [last.id] : []])
  );
  const chips = outboundChips(thread.outbound, { withStatus: true });
  const allOpen = thread.messages.every((m) => open2.has(m.id));
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-3", "data-testid": "mail-thread", children: [
    chips.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-1.5", "data-testid": "outbound-chips", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `text-[11px] font-semibold ${ui.muted}`, children: "Outbound:" }),
      chips.map((c) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: chipClass(c.tone), children: c.label }, c.key))
    ] }) : null,
    thread.messages.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "button",
      {
        type: "button",
        className: ui.link,
        onClick: () => setOpen(allOpen ? new Set(last ? [last.id] : []) : new Set(thread.messages.map((m) => m.id))),
        children: allOpen ? "Collapse all" : `Expand all ${thread.messages.length}`
      }
    ) : null,
    thread.messages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "article",
    {
      className: `${ours ? ui.ourMessage : ui.theirMessage} ${m.unread ? "ring-1 ring-[var(--mail-accent,var(--social-accent,#0f172a))]" : ""}`,
      "data-direction": m.direction,
      "data-testid": "mail-message",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "flex w-full items-start justify-between gap-3 px-3 py-2 text-left", onClick: onToggle, "aria-expanded": expanded, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "min-w-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: `truncate text-sm ${m.unread ? "font-bold" : "font-semibold"}`, children: [
              who,
              ours ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `ml-2 ${chipClass("step")}`, children: m.draft ? "Draft" : "Sent" }) : null
            ] }),
            expanded ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: `truncate text-[11px] ${ui.muted}`, children: [
              "to ",
              m.to.map((a) => a.address === mailbox ? "me" : shortName(a)).join(", ") || "(no recipient)",
              m.cc.length ? `, cc ${m.cc.map(shortName).join(", ")}` : ""
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: `truncate text-xs ${ui.muted}`, children: m.snippet })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: `shrink-0 text-[11px] ${ui.muted}`, title: fullTime(m.date), children: [
            m.attachments.length ? "\u{1F4CE} " : "",
            expanded ? fullTime(m.date) : listTime(m.date)
          ] })
        ] }),
        expanded ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-3 px-3 pb-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(MailBody, { text: m.text || m.snippet, html: m.html }),
          m.attachments.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "flex flex-wrap gap-2", children: m.attachments.map((a) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: ui.small, onClick: () => onAttachment == null ? void 0 : onAttachment(m, a.id, a.filename), children: [
            "\u{1F4CE} ",
            a.filename,
            a.size ? ` (${fileSize(a.size)})` : ""
          ] }) }, `${m.id}-${a.id}`)) }) : null,
          onReply && !m.draft ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: ui.small, onClick: () => onReply(m, "reply"), children: "Reply" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: ui.small, onClick: () => onReply(m, "replyAll"), children: "Reply all" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: ui.small, onClick: () => onReply(m, "forward"), children: "Forward" })
          ] }) : null
        ] }) : null
      ]
    }
  );
}

// src/mailbox.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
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
  const [status, setStatus] = (0, import_react3.useState)(null);
  const [folders, setFolders] = (0, import_react3.useState)([]);
  const [folderId, setFolderId] = (0, import_react3.useState)("INBOX");
  const [threads, setThreads] = (0, import_react3.useState)([]);
  const [nextPage, setNextPage] = (0, import_react3.useState)(null);
  const [search, setSearch] = (0, import_react3.useState)("");
  const [activeSearch, setActiveSearch] = (0, import_react3.useState)("");
  const [thread, setThread] = (0, import_react3.useState)(null);
  const [selectedId, setSelectedId] = (0, import_react3.useState)(null);
  const [compose, setCompose] = (0, import_react3.useState)(null);
  const [signature, setSignature] = (0, import_react3.useState)("");
  const [signatureOpen, setSignatureOpen] = (0, import_react3.useState)(false);
  const [newFolder, setNewFolder] = (0, import_react3.useState)("");
  const [busy, setBusy] = (0, import_react3.useState)(false);
  const [loadingList, setLoadingList] = (0, import_react3.useState)(false);
  const [notice, setNotice] = (0, import_react3.useState)("");
  const [error, setError] = (0, import_react3.useState)("");
  const [howToPass, setHowToPass] = (0, import_react3.useState)([]);
  const [grammarNote, setGrammarNote] = (0, import_react3.useState)("");
  const editorRef = (0, import_react3.useRef)(null);
  const sigEditorRef = (0, import_react3.useRef)(null);
  const fileRef = (0, import_react3.useRef)(null);
  const sep = endpoint.includes("?") ? "&" : "?";
  const url = (0, import_react3.useCallback)((qs) => `${endpoint}${sep}${qs}`, [endpoint, sep]);
  const post = (0, import_react3.useCallback)(
    async (body) => {
      const r = await fetcher(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d = await readJson(r);
      if (!r.ok) {
        const err = new Error(d.error || `Request failed (${r.status})`);
        err.howToPass = d.howToPass;
        throw err;
      }
      return d;
    },
    [endpoint, fetcher]
  );
  const loadFolders = (0, import_react3.useCallback)(async () => {
    var _a2;
    const r = await fetcher(url("op=folders"));
    const d = await readJson(r);
    if (!r.ok) throw new Error(d.error || "Folders unavailable.");
    setFolders((_a2 = d.folders) != null ? _a2 : []);
  }, [fetcher, url]);
  const loadList = (0, import_react3.useCallback)(
    async (opts = {}) => {
      var _a2;
      setLoadingList(true);
      try {
        const qs = new URLSearchParams({ op: "list", folder: folderId });
        if (activeSearch) qs.set("q", activeSearch);
        if (opts.page) qs.set("page", opts.page);
        const r = await fetcher(url(qs.toString()));
        const d = await readJson(r);
        if (!r.ok) throw new Error(d.error || "Mailbox unavailable.");
        setThreads((prev) => {
          var _a3, _b2;
          return opts.append ? [...prev, ...(_a3 = d.threads) != null ? _a3 : []] : (_b2 = d.threads) != null ? _b2 : [];
        });
        setNextPage((_a2 = d.nextPageToken) != null ? _a2 : null);
      } finally {
        setLoadingList(false);
      }
    },
    [activeSearch, fetcher, folderId, url]
  );
  (0, import_react3.useEffect)(() => {
    let cancelled = false;
    (async () => {
      var _a2;
      try {
        const r = await fetcher(url("op=status"));
        const d = await readJson(r);
        if (cancelled) return;
        setStatus(d);
        if (!d.connected) return;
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
  (0, import_react3.useEffect)(() => {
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
      const d = await readJson(r);
      if (!r.ok || !d.thread) throw new Error(d.error || "Could not open the conversation.");
      setThread(d.thread);
      const summary = threads.find((t) => t.id === id);
      if (summary == null ? void 0 : summary.unread) {
        setThreads((prev) => prev.map((t) => t.id === id ? __spreadProps(__spreadValues({}, t), { unread: false }) : t));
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
  const composeBody = (0, import_react3.useCallback)(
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
      const d = await post(__spreadValues({ op: "draft" }, composeBody(c)));
      setCompose((prev) => prev && prev.key === c.key ? __spreadProps(__spreadValues({}, prev), { draftId: d.draftId || prev.draftId, dirty: false }) : prev);
      if (!silent) flash("Draft saved.");
    } catch (e) {
      if (!silent) fail(e);
    }
  }
  const composeRef = (0, import_react3.useRef)(compose);
  composeRef.current = compose;
  (0, import_react3.useEffect)(() => {
    if (!compose) return;
    const t = setInterval(() => {
      var _a2;
      if ((_a2 = composeRef.current) == null ? void 0 : _a2.dirty) void saveDraft(true);
    }, 3e4);
    return () => clearInterval(t);
  }, [compose == null ? void 0 : compose.key]);
  async function send() {
    if (!compose) return;
    const c = compose;
    await run(async () => {
      const d = await post(__spreadValues({ op: "send" }, composeBody(c)));
      setCompose(null);
      flash(c.mode === "forward" ? "Forwarded." : c.mode === "compose" ? "Email sent." : "Reply sent.");
      void d;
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
      const d = await post({ op: "grammar", text: blocks.text });
      const n = Number((_b2 = d.editCount) != null ? _b2 : 0);
      if (n > 0 && typeof d.appliedText === "string") blocks.apply(d.appliedText);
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
        setThreads((prev) => prev.map((t) => t.id === id ? __spreadProps(__spreadValues({}, t), { starred: value }) : t));
        setThread((prev) => prev ? __spreadProps(__spreadValues({}, prev), { messages: prev.messages.map((m) => __spreadProps(__spreadValues({}, m), { starred: value })) }) : prev);
        return;
      }
      if (op === "read") {
        setThreads((prev) => prev.map((t) => t.id === id ? __spreadProps(__spreadValues({}, t), { unread: extra.value === false }) : t));
        flash(extra.value === false ? "Marked unread." : "Marked read.");
        setThread(null);
        setSelectedId(null);
        await loadFolders();
        return;
      }
      setThread(null);
      setSelectedId(null);
      setThreads((prev) => prev.filter((t) => t.id !== id));
      flash(op === "archive" ? "Archived." : op === "trash" ? "Moved to Trash." : "Moved.");
      await loadFolders();
    });
  }
  async function toggleStarRow(t) {
    setThreads((prev) => prev.map((x) => x.id === t.id ? __spreadProps(__spreadValues({}, x), { starred: !t.starred }) : x));
    try {
      await post({ op: "star", threadId: t.id, value: !t.starred });
    } catch (e) {
      setThreads((prev) => prev.map((x) => x.id === t.id ? __spreadProps(__spreadValues({}, x), { starred: t.starred }) : x));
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
  const sidebar = (0, import_react3.useMemo)(() => {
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
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: on ? ui.folderOn : ui.folderOff, onClick: () => selectFolder(f.id), "data-testid": `folder-${f.kind}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "flex min-w-0 items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { "aria-hidden": true, className: "w-4 text-center text-xs", children: (_a2 = FOLDER_ICON[f.kind]) != null ? _a2 : "\u{1F3F7}" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `truncate ${f.unread > 0 ? "font-bold" : ""}`, children: f.name })
      ] }),
      f.unread > 0 && f.kind !== "sent" && f.kind !== "drafts" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: on ? ui.badgeOn : ui.badgeOff, children: f.unread > 999 ? "999+" : f.unread }) : null
    ] });
  };
  const composer = compose ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: `${ui.card} space-y-2 p-3`, "data-testid": "mail-composer", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-sm font-bold", children: compose.mode === "compose" ? compose.draftId ? "Draft" : "New email" : compose.mode === "forward" ? "Forward" : compose.mode === "replyAll" ? "Reply all" : "Reply" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: `text-[11px] ${ui.muted}`, children: [
        "From ",
        status == null ? void 0 : status.address
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2 border-b border-[var(--mail-line,#e5e7eb)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `w-12 text-xs ${ui.muted}`, children: "To" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "input",
        {
          className: ui.bareInput,
          value: compose.to,
          placeholder: "name@example.com, \u2026",
          onChange: (e) => setCompose(__spreadProps(__spreadValues({}, compose), { to: e.target.value, dirty: true })),
          "aria-label": "To"
        }
      ),
      !compose.showCcBcc ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.link, onClick: () => setCompose(__spreadProps(__spreadValues({}, compose), { showCcBcc: true })), children: "Cc / Bcc" }) : null
    ] }),
    compose.showCcBcc ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2 border-b border-[var(--mail-line,#e5e7eb)]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `w-12 text-xs ${ui.muted}`, children: "Cc" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { className: ui.bareInput, value: compose.cc, onChange: (e) => setCompose(__spreadProps(__spreadValues({}, compose), { cc: e.target.value, dirty: true })), "aria-label": "Cc" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2 border-b border-[var(--mail-line,#e5e7eb)]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `w-12 text-xs ${ui.muted}`, children: "Bcc" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { className: ui.bareInput, value: compose.bcc, onChange: (e) => setCompose(__spreadProps(__spreadValues({}, compose), { bcc: e.target.value, dirty: true })), "aria-label": "Bcc" })
      ] })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2 border-b border-[var(--mail-line,#e5e7eb)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `w-12 text-xs ${ui.muted}`, children: "Subject" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { className: ui.bareInput, value: compose.subject, onChange: (e) => setCompose(__spreadProps(__spreadValues({}, compose), { subject: e.target.value, dirty: true })), "aria-label": "Subject" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      RichEditor,
      {
        handleRef: editorRef,
        initialHtml: compose.initialHtml,
        placeholder: compose.mode === "forward" ? "Add a note above the forwarded message\u2026" : "Write your message\u2026",
        onChange: () => setCompose((prev) => prev && !prev.dirty ? __spreadProps(__spreadValues({}, prev), { dirty: true }) : prev)
      },
      compose.key
    ),
    compose.includeSignature && signature.trim() ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: `rounded-md border border-dashed border-[var(--mail-line,#e5e7eb)] px-3 py-2 text-xs ${ui.muted}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "mb-1 font-semibold", children: "Signature (added when sent)" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { dangerouslySetInnerHTML: { __html: signatureHtml(signature) } })
    ] }) : null,
    compose.quoteHtml ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("details", { className: "text-xs", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("summary", { className: `cursor-pointer ${ui.muted}`, children: compose.mode === "forward" ? "Forwarded message (included)" : "Quoted thread (included)" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "mt-2 max-h-60 overflow-auto rounded-md border border-[var(--mail-line,#e5e7eb)] p-2", dangerouslySetInnerHTML: { __html: compose.quoteHtml } })
    ] }) : null,
    compose.attachments.length ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ul", { className: "flex flex-wrap gap-2", children: compose.attachments.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("li", { className: `${ui.small} cursor-default`, children: [
      "\u{1F4CE} ",
      a.filename,
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: ui.muted, children: [
        "(",
        fileSize(a.size),
        ")"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
    attachTotal > maxAttachmentMb * 1048576 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "text-xs text-rose-700", children: [
      "Attachments are over ",
      maxAttachmentMb,
      " MB. Remove one before sending."
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.primary, disabled: busy || !compose.to.trim() || attachTotal > maxAttachmentMb * 1048576, onClick: () => void send(), "data-testid": "mail-send", children: busy ? "Sending\u2026" : "Send" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.secondary, onClick: () => {
        var _a2;
        return (_a2 = fileRef.current) == null ? void 0 : _a2.click();
      }, title: "Attach files (PDFs, images\u2026)", children: "\u{1F4CE} Attach" }),
      signature.trim() ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.secondary, onClick: () => {
        var _a2;
        return (_a2 = editorRef.current) == null ? void 0 : _a2.insertHtml(`<div><br></div>${signatureHtml(signature)}`);
      }, title: "Insert the signature at the cursor", children: "Insert signature" }) : null,
      (status == null ? void 0 : status.grammar) ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.secondary, onClick: () => void checkGrammar(), children: "Check grammar" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.secondary, onClick: () => void saveDraft(), children: "Save draft" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: `flex items-center gap-1.5 text-xs ${ui.muted}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "checkbox", checked: compose.includeSignature, onChange: (e) => setCompose(__spreadProps(__spreadValues({}, compose), { includeSignature: e.target.checked })) }),
        "Include signature"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: `${ui.link} ml-auto`, onClick: () => void discard(), children: "Discard" })
    ] }),
    grammarNote ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: `text-xs ${ui.muted}`, children: grammarNote }) : null,
    compose.draftId ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: `text-[11px] ${ui.muted}`, children: compose.dirty ? "Unsaved changes" : "Draft saved" }) : null
  ] }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: ui.shell, "data-testid": "workspace-mailbox", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h1", { className: "text-2xl font-bold", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: `mt-1 text-xs ${ui.muted}`, children: [
          intro ? `${intro} ` : "",
          (status == null ? void 0 : status.connected) ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
            "Live mailbox ",
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "font-semibold", children: status.address }),
            status.mailboxLabel ? ` (${status.mailboxLabel})` : "",
            ". Bold rows are unread."
          ] }) : null
        ] })
      ] }),
      (status == null ? void 0 : status.connected) ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.primary, onClick: () => startCompose("compose"), "data-testid": "mail-new", children: "\u270E New email" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.secondary, onClick: () => setSignatureOpen((o) => !o), children: signatureOpen ? "Close signature" : "Email signature" })
      ] }) : null
    ] }),
    signatureOpen ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: `${ui.card} space-y-2 p-3`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: `text-xs ${ui.muted}`, children: "Added to new emails, replies and forwards when \u201CInclude signature\u201D is checked." }),
      (status == null ? void 0 : status.canSaveSignature) ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(RichEditor, { handleRef: sigEditorRef, initialHtml: signatureHtml(signature), minHeight: "5rem", ariaLabel: "Signature", placeholder: "Name, title, phone, website" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "rounded-md border border-[var(--mail-line,#e5e7eb)] p-2 text-sm", children: [
        signature.trim() ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { dangerouslySetInnerHTML: { __html: signatureHtml(signature) } }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: ui.muted, children: "No signature set." }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: `mt-2 text-xs ${ui.muted}`, children: "This mailbox signature is edited in Outbound, Mailboxes." })
      ] })
    ] }) : null,
    status && !status.connected ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: ui.error, children: status.setupHint || "No brand mailbox is connected yet." }) : null,
    notice ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: ui.notice, role: "status", children: notice }) : null,
    error ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: ui.error, role: "alert", children: [
      error,
      howToPass.length ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ul", { className: "mt-1 list-disc pl-5 text-xs", children: howToPass.map((h) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("li", { children: h }, h)) }) : null
    ] }) : null,
    (status == null ? void 0 : status.connected) ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "grid grid-cols-1 gap-3 lg:h-[min(78vh,48rem)] lg:grid-cols-[13rem_minmax(0,22rem)_minmax(0,1fr)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("aside", { className: `${ui.pane} flex flex-col ${selectedId || compose ? "hidden lg:flex" : "flex max-h-56 lg:max-h-none"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center justify-between gap-2 border-b border-[var(--mail-line,#e5e7eb)] px-2.5 py-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: `text-[11px] font-bold uppercase tracking-wide ${ui.muted}`, children: "Folders" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.link, disabled: busy, onClick: () => void run(async () => (await loadFolders(), await loadList(), flash("Mailbox synced."))), children: "Sync" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("nav", { className: "flex-1 space-y-0.5 overflow-y-auto p-1.5", "aria-label": "Mail folders", children: [
          sidebar.system.map((f) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(FolderButton, { f }, f.id)),
          sidebar.user.length ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: ui.sectionLabel, children: "Folders" }) : null,
          sidebar.user.map((f) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(FolderButton, { f }, f.id))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex gap-1.5 border-t border-[var(--mail-line,#e5e7eb)] p-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { className: `${ui.input} py-1 text-xs`, value: newFolder, placeholder: "New folder", onChange: (e) => setNewFolder(e.target.value) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: `${ui.pane} flex flex-col overflow-hidden ${selectedId || compose ? "hidden lg:flex" : "flex max-h-[70vh] lg:max-h-none"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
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
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { className: `${ui.input} py-1 text-xs`, value: search, placeholder: `Search ${(_b = activeFolder == null ? void 0 : activeFolder.name) != null ? _b : "mail"}`, onChange: (e) => setSearch(e.target.value), "aria-label": "Search mail" }),
              activeSearch ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.small, onClick: () => (setSearch(""), setActiveSearch("")), children: "Clear" }) : null
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center justify-between px-3 py-1.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "text-xs font-bold", children: [
            (_c = activeFolder == null ? void 0 : activeFolder.name) != null ? _c : "Inbox",
            activeSearch ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: `font-normal ${ui.muted}`, children: [
              " \xB7 \u201C",
              activeSearch,
              "\u201D"
            ] }) : null
          ] }),
          loadingList ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `text-[11px] ${ui.muted}`, children: "Loading\u2026" }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex-1 overflow-y-auto border-t border-[var(--mail-line,#e5e7eb)]", "data-testid": "mail-list", children: [
          !loadingList && threads.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: `p-3 text-sm ${ui.muted}`, children: "No conversations here." }) : null,
          threads.map((t) => {
            const chips = outboundChips(t.outbound);
            const who = t.lastIsOurs && t.participants.length > 1 ? `${t.participants.filter((p) => p.address !== status.address).map(shortName).slice(0, 2).join(", ")}, me` : t.lastIsOurs ? "me" : shortName(t.from);
            return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: selectedId === t.id ? ui.rowOn : ui.rowOff, "data-unread": t.unread ? "1" : "0", children: [
              isVirtual(t.id) ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "mt-0.5 w-3.5 shrink-0", "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "button",
                {
                  type: "button",
                  "aria-label": t.starred ? "Unstar" : "Star",
                  className: `mt-0.5 shrink-0 text-sm ${t.starred ? "text-amber-500" : "text-slate-300 hover:text-amber-400"}`,
                  onClick: () => void toggleStarRow(t),
                  children: t.starred ? "\u2605" : "\u2606"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "min-w-0 flex-1 text-left", onClick: () => void openThread(t.id), children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-baseline justify-between gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: `truncate text-sm ${t.unread ? "font-bold" : "font-medium"}`, children: [
                    who,
                    t.messageCount > 1 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `ml-1 text-[11px] font-normal ${ui.muted}`, children: t.messageCount }) : null
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `shrink-0 text-[11px] ${t.unread ? "font-bold" : ui.muted}`, children: listTime(t.date) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: `truncate text-[13px] ${t.unread ? "font-semibold" : ""}`, children: [
                  t.hasAttachments ? "\u{1F4CE} " : "",
                  t.subject
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: `line-clamp-1 text-xs ${ui.muted}`, children: t.snippet }),
                chips.length ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "mt-1 flex flex-wrap gap-1", children: chips.map((c) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: chipClass(c.tone), children: c.label }, c.key)) }) : null
              ] })
            ] }, t.id);
          }),
          nextPage ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "p-2 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.small, disabled: loadingList, onClick: () => void loadList({ append: true, page: nextPage }).catch(fail), children: "Load more" }) }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: `${ui.pane} flex flex-col overflow-hidden ${selectedId || compose ? "flex" : "hidden lg:flex"}`, children: compose && !compose.threadId ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "overflow-y-auto p-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: `${ui.link} mb-2 lg:hidden`, onClick: () => setCompose(null), children: "\u2190 Back" }),
        composer
      ] }) : !thread ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: `p-6 text-sm ${ui.muted}`, children: busy && selectedId ? "Opening\u2026" : "Select a conversation to read it, reply, forward or archive." }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "shrink-0 space-y-2 border-b border-[var(--mail-line,#e5e7eb)] px-4 py-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-base font-bold leading-snug", children: thread.subject }),
            isVirtual(thread.id) ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", "aria-label": threadStarred ? "Unstar" : "Star", className: `text-lg ${threadStarred ? "text-amber-500" : "text-slate-300"}`, onClick: () => void threadAction("star", { value: !threadStarred }), children: threadStarred ? "\u2605" : "\u2606" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-wrap gap-1.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.small, onClick: () => startCompose("reply", [...thread.messages].reverse().find((m) => !m.draft)), children: "\u21A9 Reply" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.small, onClick: () => startCompose("replyAll", [...thread.messages].reverse().find((m) => !m.draft)), children: "\u21A9\u21A9 Reply all" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.small, onClick: () => startCompose("forward", [...thread.messages].reverse().find((m) => !m.draft)), children: "\u21AA Forward" }),
            isVirtual(thread.id) ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.small, disabled: busy, onClick: () => void threadAction("archive"), children: "Archive" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.small, disabled: busy, onClick: () => void threadAction("read", { value: false }), children: "Mark unread" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.small, disabled: busy, onClick: () => void threadAction("trash"), children: "Trash" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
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
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "", children: "Move to\u2026" }),
                    moveTargets.map((f) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: f.id, children: f.name }, f.id))
                  ]
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex-1 space-y-3 overflow-y-auto px-4 py-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            ThreadView,
            {
              thread,
              mailbox: status.address || "",
              onReply: (m, mode) => m.draft ? editDraft(m) : startCompose(mode, m),
              onAttachment: (m, id, name) => void downloadAttachment(m, id, name)
            },
            thread.id + thread.messages.length
          ),
          thread.messages.some((m) => m.draft) ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: ui.small, onClick: () => editDraft(thread.messages.filter((m) => m.draft).at(-1)), children: "\u270E Edit draft" }) : null,
          compose && compose.threadId === thread.id ? composer : null
        ] })
      ] }) })
    ] }) : null
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  MailBody,
  REPLY_CLASS_LABELS,
  RichEditor,
  ThreadView,
  WorkspaceMailbox,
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
